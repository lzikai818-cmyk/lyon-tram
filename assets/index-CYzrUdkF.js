(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const su="181",L0=0,sd=1,D0=2,Bh=1,zh=2,ci=3,vi=0,Kt=1,In=2,xi=0,Yr=1,jc=2,ad=3,od=4,I0=5,er=100,N0=101,U0=102,O0=103,F0=104,B0=200,z0=201,k0=202,G0=203,Kc=204,Zc=205,H0=206,V0=207,W0=208,X0=209,Y0=210,q0=211,$0=212,j0=213,K0=214,Jc=0,Qc=1,el=2,is=3,tl=4,nl=5,il=6,rl=7,Do=0,Z0=1,J0=2,Ii=0,Q0=1,em=2,tm=3,kh=4,nm=5,im=6,rm=7,Gh=300,rs=301,ss=302,sl=303,al=304,Io=306,Ut=1e3,Wt=1001,ol=1002,fn=1003,sm=1004,Sa=1005,ln=1006,jo=1007,Li=1008,Jn=1009,Hh=1010,Vh=1011,Js=1012,au=1013,or=1014,Vn=1015,ms=1016,ou=1017,cu=1018,Qs=1020,Wh=35902,Xh=35899,Yh=1021,qh=1022,On=1023,ea=1026,ta=1027,lu=1028,uu=1029,du=1030,fu=1031,hu=1033,to=33776,no=33777,io=33778,ro=33779,cl=35840,ll=35841,ul=35842,dl=35843,fl=36196,hl=37492,pl=37496,ml=37808,xl=37809,gl=37810,_l=37811,vl=37812,Sl=37813,Ml=37814,bl=37815,yl=37816,El=37817,Tl=37818,Al=37819,wl=37820,Cl=37821,Rl=36492,Pl=36494,Ll=36495,Dl=36283,Il=36284,Nl=36285,Ul=36286,am=3200,om=3201,No=0,cm=1,di="",Ot="srgb",as="srgb-linear",uo="linear",ct="srgb",vr=7680,cd=519,lm=512,um=513,dm=514,$h=515,fm=516,hm=517,pm=518,mm=519,ld=35044,ud="300 es",Wn=2e3,fo=2001;function jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xm(){const n=na("canvas");return n.style.display="block",n}const dd={};function fd(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ye(...n){const e="THREE."+n.shift();console.warn(e,...n)}function bt(...n){const e="THREE."+n.shift();console.error(e,...n)}function ia(...n){const e=n.join(" ");e in dd||(dd[e]=!0,Ye(...n))}function gm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}class xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hd=1234567;const Ws=Math.PI/180,ra=180/Math.PI;function gs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function pu(n,e){return(n%e+e)%e}function _m(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vm(n,e,t){return n!==e?(t-n)/(e-n):0}function Xs(n,e,t){return(1-t)*n+t*e}function Sm(n,e,t,i){return Xs(n,e,1-Math.exp(-t*i))}function Mm(n,e=1){return e-Math.abs(pu(n,e*2)-e)}function bm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ym(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Em(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Tm(n,e){return n+Math.random()*(e-n)}function Am(n){return n*(.5-Math.random())}function wm(n){n!==void 0&&(hd=n);let e=hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cm(n){return n*Ws}function Rm(n){return n*ra}function Pm(n){return(n&n-1)===0&&n!==0}function Lm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Im(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),d=a((e+i)/2),u=s((e-i)/2),h=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*d,c*u,c*h,o*l);break;case"YZY":n.set(c*h,o*d,c*u,o*l);break;case"ZXZ":n.set(c*u,c*h,o*d,o*l);break;case"XZX":n.set(o*d,c*m,c*p,o*l);break;case"YXY":n.set(c*p,o*d,c*m,o*l);break;case"ZYZ":n.set(c*m,c*p,o*d,o*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xn={DEG2RAD:Ws,RAD2DEG:ra,generateUUID:gs,clamp:et,euclideanModulo:pu,mapLinear:_m,inverseLerp:vm,lerp:Xs,damp:Sm,pingpong:Mm,smoothstep:bm,smootherstep:ym,randInt:Em,randFloat:Tm,randFloatSpread:Am,seededRandom:wm,degToRad:Cm,radToDeg:Rm,isPowerOfTwo:Pm,ceilPowerOfTwo:Lm,floorPowerOfTwo:Dm,setQuaternionFromProperEuler:Im,normalize:$t,denormalize:zr};class $e{constructor(e=0,t=0){$e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _s{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],d=i[r+2],u=i[r+3],h=s[a+0],p=s[a+1],m=s[a+2],_=s[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o>=1){e[t+0]=h,e[t+1]=p,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==h||l!==p||d!==m){let x=c*h+l*p+d*m+u*_;x<0&&(h=-h,p=-p,m=-m,_=-_,x=-x);let f=1-o;if(x<.9995){const M=Math.acos(x),b=Math.sin(M);f=Math.sin(f*M)/b,o=Math.sin(o*M)/b,c=c*f+h*o,l=l*f+p*o,d=d*f+m*o,u=u*f+_*o}else{c=c*f+h*o,l=l*f+p*o,d=d*f+m*o,u=u*f+_*o;const M=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=M,l*=M,d*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],u=s[a],h=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+d*u+c*p-l*h,e[t+1]=c*m+d*h+l*u-o*p,e[t+2]=l*m+d*p+o*h-c*u,e[t+3]=d*m-o*u-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),u=o(s/2),h=c(i/2),p=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=h*d*u+l*p*m,this._y=l*p*u-h*d*m,this._z=l*d*m+h*p*u,this._w=l*d*u-h*p*m;break;case"YXZ":this._x=h*d*u+l*p*m,this._y=l*p*u-h*d*m,this._z=l*d*m-h*p*u,this._w=l*d*u+h*p*m;break;case"ZXY":this._x=h*d*u-l*p*m,this._y=l*p*u+h*d*m,this._z=l*d*m+h*p*u,this._w=l*d*u-h*p*m;break;case"ZYX":this._x=h*d*u-l*p*m,this._y=l*p*u+h*d*m,this._z=l*d*m-h*p*u,this._w=l*d*u+h*p*m;break;case"YZX":this._x=h*d*u+l*p*m,this._y=l*p*u+h*d*m,this._z=l*d*m-h*p*u,this._w=l*d*u-h*p*m;break;case"XZY":this._x=h*d*u-l*p*m,this._y=l*p*u-h*d*m,this._z=l*d*m+h*p*u,this._w=l*d*u+h*p*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-i*l,this._z=s*d+a*l+i*c-r*o,this._w=a*d-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),d=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*d,this.y=i+c*d+o*l-s*u,this.z=r+c*u+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ko.copy(this).projectOnVector(e),this.sub(Ko)}reflect(e){return this.sub(Ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new G,pd=new _s;class Ke{constructor(e,t,i,r,s,a,o,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],h=i[2],p=i[5],m=i[8],_=r[0],x=r[3],f=r[6],M=r[1],b=r[4],T=r[7],w=r[2],y=r[5],R=r[8];return s[0]=a*_+o*M+c*w,s[3]=a*x+o*b+c*y,s[6]=a*f+o*T+c*R,s[1]=l*_+d*M+u*w,s[4]=l*x+d*b+u*y,s[7]=l*f+d*T+u*R,s[2]=h*_+p*M+m*w,s[5]=h*x+p*b+m*y,s[8]=h*f+p*T+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*s*d+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,h=o*c-d*s,p=l*s-a*c,m=t*u+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=u*_,e[1]=(r*l-d*i)*_,e[2]=(o*i-r*a)*_,e[3]=h*_,e[4]=(d*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Zo=new Ke,md=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){const n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(r.r=qr(r.r),r.g=qr(r.g),r.b=qr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?uo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ia("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ia("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:e,whitePoint:i,transfer:uo,toXYZ:md,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:md,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),n}const st=Nm();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Sr;class Um{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sr===void 0&&(Sr=na("canvas")),Sr.width=e.width,Sr.height=e.height;const r=Sr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=na("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=gi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gi(t[i]/255)*255):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Om=0;class mu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Jo(r[a].image)):s.push(Jo(r[a]))}else s=Jo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Um.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let Fm=0;const Qo=new G;class Gt extends xs{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,i=Wt,r=Wt,s=ln,a=Li,o=On,c=Jn,l=Gt.DEFAULT_ANISOTROPY,d=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=gs(),this.name="",this.source=new mu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ut:e.x=e.x-Math.floor(e.x);break;case Wt:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ut:e.y=e.y-Math.floor(e.y);break;case Wt:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Gh;Gt.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,i=0,r=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],d=c[4],u=c[8],h=c[1],p=c[5],m=c[9],_=c[2],x=c[6],f=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(m-x)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(m+x)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,T=(p+1)/2,w=(f+1)/2,y=(d+h)/4,R=(u+_)/4,L=(m+x)/4;return b>T&&b>w?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=y/i,s=R/i):T>w?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=y/r,s=L/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=R/s,r=L/s),this.set(i,r,s,t),this}let M=Math.sqrt((x-m)*(x-m)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(u-_)/M,this.z=(h-d)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bm extends xs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Gt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new mu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cr extends Bm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Kh extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zm extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(s,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),ba.subVectors(this.max,bs),Mr.subVectors(e.a,bs),br.subVectors(e.b,bs),yr.subVectors(e.c,bs),yi.subVectors(br,Mr),Ei.subVectors(yr,br),Gi.subVectors(Mr,yr);let t=[0,-yi.z,yi.y,0,-Ei.z,Ei.y,0,-Gi.z,Gi.y,yi.z,0,-yi.x,Ei.z,0,-Ei.x,Gi.z,0,-Gi.x,-yi.y,yi.x,0,-Ei.y,Ei.x,0,-Gi.y,Gi.x,0];return!ec(t,Mr,br,yr,ba)||(t=[1,0,0,0,1,0,0,0,1],!ec(t,Mr,br,yr,ba))?!1:(ya.crossVectors(yi,Ei),t=[ya.x,ya.y,ya.z],ec(t,Mr,br,yr,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ti=[new G,new G,new G,new G,new G,new G,new G,new G],wn=new G,Ma=new pr,Mr=new G,br=new G,yr=new G,yi=new G,Ei=new G,Gi=new G,bs=new G,ba=new G,ya=new G,Hi=new G;function ec(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Hi.fromArray(n,s);const o=r.x*Math.abs(Hi.x)+r.y*Math.abs(Hi.y)+r.z*Math.abs(Hi.z),c=e.dot(Hi),l=t.dot(Hi),d=i.dot(Hi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const km=new pr,ys=new G,tc=new G;class mr{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):km.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ys,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(tc)),this.expandByPoint(ys.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ni=new G,nc=new G,Ea=new G,Ti=new G,ic=new G,Ta=new G,rc=new G;class xu{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){nc.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(nc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),o=Ti.dot(this.direction),c=-Ti.dot(Ea),l=Ti.lengthSq(),d=Math.abs(1-a*a);let u,h,p,m;if(d>0)if(u=a*c-o,h=a*o-c,m=s*d,u>=0)if(h>=-m)if(h<=m){const _=1/d;u*=_,h*=_,p=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h=-s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+h*(h+2*c)+l);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nc).addScaledVector(Ea,h),p}intersectSphere(e,t){ni.subVectors(e.center,this.origin);const i=ni.dot(this.direction),r=ni.dot(ni)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),d>=0?(s=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,i,r,s){ic.subVectors(t,e),Ta.subVectors(i,e),rc.crossVectors(ic,Ta);let a=this.direction.dot(rc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,e);const c=o*this.direction.dot(Ta.crossVectors(Ti,Ta));if(c<0)return null;const l=o*this.direction.dot(ic.cross(Ti));if(l<0||c+l>a)return null;const d=-o*Ti.dot(rc);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,i,r,s,a,o,c,l,d,u,h,p,m,_,x){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,d,u,h,p,m,_,x)}set(e,t,i,r,s,a,o,c,l,d,u,h,p,m,_,x){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=m,f[11]=_,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=a*d,p=a*u,m=o*d,_=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=h-_*l,t[9]=-o*c,t[2]=_-h*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*d,p=c*u,m=l*d,_=l*u;t[0]=h+_*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-m,t[6]=_+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*d,p=c*u,m=l*d,_=l*u;t[0]=h-_*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*d,t[9]=_-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*d,p=a*u,m=o*d,_=o*u;t[0]=c*d,t[4]=m*l-p,t[8]=h*l+_,t[1]=c*u,t[5]=_*l+h,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*d,t[4]=_-h*u,t[8]=m*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*u+m,t[10]=h-_*u}else if(e.order==="XZY"){const h=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=h*u+_,t[5]=a*d,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*d,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gm,e,Hm)}lookAt(e,t,i){const r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Ai.crossVectors(i,sn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Ai.crossVectors(i,sn)),Ai.normalize(),Aa.crossVectors(sn,Ai),r[0]=Ai.x,r[4]=Aa.x,r[8]=sn.x,r[1]=Ai.y,r[5]=Aa.y,r[9]=sn.y,r[2]=Ai.z,r[6]=Aa.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],h=i[9],p=i[13],m=i[2],_=i[6],x=i[10],f=i[14],M=i[3],b=i[7],T=i[11],w=i[15],y=r[0],R=r[4],L=r[8],g=r[12],v=r[1],P=r[5],I=r[9],B=r[13],H=r[2],U=r[6],K=r[10],le=r[14],j=r[3],re=r[7],ue=r[11],Me=r[15];return s[0]=a*y+o*v+c*H+l*j,s[4]=a*R+o*P+c*U+l*re,s[8]=a*L+o*I+c*K+l*ue,s[12]=a*g+o*B+c*le+l*Me,s[1]=d*y+u*v+h*H+p*j,s[5]=d*R+u*P+h*U+p*re,s[9]=d*L+u*I+h*K+p*ue,s[13]=d*g+u*B+h*le+p*Me,s[2]=m*y+_*v+x*H+f*j,s[6]=m*R+_*P+x*U+f*re,s[10]=m*L+_*I+x*K+f*ue,s[14]=m*g+_*B+x*le+f*Me,s[3]=M*y+b*v+T*H+w*j,s[7]=M*R+b*P+T*U+w*re,s[11]=M*L+b*I+T*K+w*ue,s[15]=M*g+b*B+T*le+w*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],h=e[10],p=e[14],m=e[3],_=e[7],x=e[11],f=e[15];return m*(+s*c*u-r*l*u-s*o*h+i*l*h+r*o*p-i*c*p)+_*(+t*c*p-t*l*h+s*a*h-r*a*p+r*l*d-s*c*d)+x*(+t*l*u-t*o*p-s*a*u+i*a*p+s*o*d-i*l*d)+f*(-r*o*d-t*c*u+t*o*h+r*a*u-i*a*h+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],h=e[10],p=e[11],m=e[12],_=e[13],x=e[14],f=e[15],M=u*x*l-_*h*l+_*c*p-o*x*p-u*c*f+o*h*f,b=m*h*l-d*x*l-m*c*p+a*x*p+d*c*f-a*h*f,T=d*_*l-m*u*l+m*o*p-a*_*p-d*o*f+a*u*f,w=m*u*c-d*_*c-m*o*h+a*_*h+d*o*x-a*u*x,y=t*M+i*b+r*T+s*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/y;return e[0]=M*R,e[1]=(_*h*s-u*x*s-_*r*p+i*x*p+u*r*f-i*h*f)*R,e[2]=(o*x*s-_*c*s+_*r*l-i*x*l-o*r*f+i*c*f)*R,e[3]=(u*c*s-o*h*s-u*r*l+i*h*l+o*r*p-i*c*p)*R,e[4]=b*R,e[5]=(d*x*s-m*h*s+m*r*p-t*x*p-d*r*f+t*h*f)*R,e[6]=(m*c*s-a*x*s-m*r*l+t*x*l+a*r*f-t*c*f)*R,e[7]=(a*h*s-d*c*s+d*r*l-t*h*l-a*r*p+t*c*p)*R,e[8]=T*R,e[9]=(m*u*s-d*_*s-m*i*p+t*_*p+d*i*f-t*u*f)*R,e[10]=(a*_*s-m*o*s+m*i*l-t*_*l-a*i*f+t*o*f)*R,e[11]=(d*o*s-a*u*s-d*i*l+t*u*l+a*i*p-t*o*p)*R,e[12]=w*R,e[13]=(d*_*r-m*u*r+m*i*h-t*_*h-d*i*x+t*u*x)*R,e[14]=(m*o*r-a*_*r-m*i*c+t*_*c+a*i*x-t*o*x)*R,e[15]=(a*u*r-d*o*r+d*i*c-t*u*c-a*i*h+t*o*h)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,u=o+o,h=s*l,p=s*d,m=s*u,_=a*d,x=a*u,f=o*u,M=c*l,b=c*d,T=c*u,w=i.x,y=i.y,R=i.z;return r[0]=(1-(_+f))*w,r[1]=(p+T)*w,r[2]=(m-b)*w,r[3]=0,r[4]=(p-T)*y,r[5]=(1-(h+f))*y,r[6]=(x+M)*y,r[7]=0,r[8]=(m+b)*R,r[9]=(x-M)*R,r[10]=(1-(h+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Er.set(r[0],r[1],r[2]).length();const a=Er.set(r[4],r[5],r[6]).length(),o=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Cn.copy(this);const l=1/s,d=1/a,u=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=d,Cn.elements[5]*=d,Cn.elements[6]*=d,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Wn,c=!1){const l=this.elements,d=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let m,_;if(c)m=s/(a-s),_=a*s/(a-s);else if(o===Wn)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===fo)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Wn,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,_;if(c)m=1/(a-s),_=a/(a-s);else if(o===Wn)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===fo)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Er=new G,Cn=new ft,Gm=new G(0,0,0),Hm=new G(1,1,1),Ai=new G,Aa=new G,sn=new G,gd=new ft,_d=new _s;class An{constructor(e=0,t=0,i=0,r=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],u=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vm=0;const vd=new G,Tr=new _s,ii=new ft,wa=new G,Es=new G,Wm=new G,Xm=new _s,Sd=new G(1,0,0),Md=new G(0,1,0),bd=new G(0,0,1),yd={type:"added"},Ym={type:"removed"},Ar={type:"childadded",child:null},sc={type:"childremoved",child:null};class pt extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new G,t=new An,i=new _s,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ke}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wa.copy(e):wa.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Es,wa,this.up):ii.lookAt(wa,Es,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(ii),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}pt.DEFAULT_UP=new G(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new G,ri=new G,ac=new G,si=new G,wr=new G,Cr=new G,Ed=new G,oc=new G,cc=new G,lc=new G,uc=new St,dc=new St,fc=new St;class Nn{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Rn.subVectors(e,t),r.cross(Rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Rn.subVectors(r,t),ri.subVectors(i,t),ac.subVectors(e,t);const a=Rn.dot(Rn),o=Rn.dot(ri),c=Rn.dot(ac),l=ri.dot(ri),d=ri.dot(ac),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const h=1/u,p=(l*c-o*d)*h,m=(a*d-o*c)*h;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,i),fc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(uc,s.x),a.addScaledVector(dc,s.y),a.addScaledVector(fc,s.z),a}static isFrontFacing(e,t,i,r){return Rn.subVectors(i,t),ri.subVectors(e,t),Rn.cross(ri).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Rn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Nn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;wr.subVectors(r,i),Cr.subVectors(s,i),oc.subVectors(e,i);const c=wr.dot(oc),l=Cr.dot(oc);if(c<=0&&l<=0)return t.copy(i);cc.subVectors(e,r);const d=wr.dot(cc),u=Cr.dot(cc);if(d>=0&&u<=d)return t.copy(r);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(wr,a);lc.subVectors(e,s);const p=wr.dot(lc),m=Cr.dot(lc);if(m>=0&&p<=m)return t.copy(s);const _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Cr,o);const x=d*m-p*u;if(x<=0&&u-d>=0&&p-m>=0)return Ed.subVectors(s,r),o=(u-d)/(u-d+(p-m)),t.copy(r).addScaledVector(Ed,o);const f=1/(x+_+h);return a=_*f,o=h*f,t.copy(i).addScaledVector(wr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function hc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Pe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=pu(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=hc(a,s,e+1/3),this.g=hc(a,s,e),this.b=hc(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Ot){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const i=Jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return st.workingToColorSpace(Vt.copy(this),e),Math.round(et(Vt.r*255,0,255))*65536+Math.round(et(Vt.g*255,0,255))*256+Math.round(et(Vt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Vt.copy(this),t);const i=Vt.r,r=Vt.g,s=Vt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ot){st.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,i=Vt.g,r=Vt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ca);const i=Xs(wi.h,Ca.h,t),r=Xs(wi.s,Ca.s,t),s=Xs(wi.l,Ca.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Pe;Pe.NAMES=Jh;let qm=0;class Mi extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Yr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Zc,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kc&&(i.blendSrc=this.blendSrc),this.blendDst!==Zc&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class fi extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new G,Ra=new $e;let $m=0;class Ct{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ld,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zr(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zr(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zr(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ld&&(e.usage=this.usage),e}}class Qh extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ep extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}}let jm=0;const mn=new ft,pc=new pt,Rr=new G,an=new pr,Ts=new pr,It=new G;class Et extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jh(e)?ep:Qh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];an.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(an.min,Ts.min),an.expandByPoint(It),It.addVectors(an.max,Ts.max),an.expandByPoint(It)):(an.expandByPoint(Ts.min),an.expandByPoint(Ts.max))}an.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(It));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)It.fromBufferAttribute(o,l),c&&(Rr.fromBufferAttribute(e,l),It.add(Rr)),r=Math.max(r,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new G,c[L]=new G;const l=new G,d=new G,u=new G,h=new $e,p=new $e,m=new $e,_=new G,x=new G;function f(L,g,v){l.fromBufferAttribute(i,L),d.fromBufferAttribute(i,g),u.fromBufferAttribute(i,v),h.fromBufferAttribute(s,L),p.fromBufferAttribute(s,g),m.fromBufferAttribute(s,v),d.sub(l),u.sub(l),p.sub(h),m.sub(h);const P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(P),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(P),o[L].add(_),o[g].add(_),o[v].add(_),c[L].add(x),c[g].add(x),c[v].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,g=M.length;L<g;++L){const v=M[L],P=v.start,I=v.count;for(let B=P,H=P+I;B<H;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const b=new G,T=new G,w=new G,y=new G;function R(L){w.fromBufferAttribute(r,L),y.copy(w);const g=o[L];b.copy(g),b.sub(w.multiplyScalar(w.dot(g))).normalize(),T.crossVectors(y,g);const P=T.dot(c[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,P)}for(let L=0,g=M.length;L<g;++L){const v=M[L],P=v.start,I=v.count;for(let B=P,H=P+I;B<H;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new G,s=new G,a=new G,o=new G,c=new G,l=new G,d=new G,u=new G;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),_=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),o.add(d),c.add(d),l.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d);let p=0,m=0;for(let _=0,x=c.length;_<x;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*d;for(let f=0;f<d;f++)h[m++]=l[p++]}return new Ct(h,d,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,u=l.length;d<u;d++){const h=l[d],p=e(h,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const p=l[u];d.push(p.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],u=s[l];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Td=new ft,Vi=new xu,Pa=new mr,Ad=new G,La=new G,Da=new G,Ia=new G,mc=new G,Na=new G,wd=new G,Ua=new G;class ht extends pt{constructor(e=new Et,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Na.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],u=s[c];d!==0&&(mc.fromBufferAttribute(u,e),a?Na.addScaledVector(mc,d):Na.addScaledVector(mc.sub(t),d))}t.add(Na)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),!(Pa.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Pa,Ad)===null||Vi.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Td.copy(s).invert(),Vi.copy(e.ray).applyMatrix4(Td),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const x=h[m],f=a[x.materialIndex],M=Math.max(x.start,p.start),b=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let T=M,w=b;T<w;T+=3){const y=o.getX(T),R=o.getX(T+1),L=o.getX(T+2);r=Oa(this,f,e,i,l,d,u,y,R,L),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let x=m,f=_;x<f;x+=3){const M=o.getX(x),b=o.getX(x+1),T=o.getX(x+2);r=Oa(this,a,e,i,l,d,u,M,b,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const x=h[m],f=a[x.materialIndex],M=Math.max(x.start,p.start),b=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let T=M,w=b;T<w;T+=3){const y=T,R=T+1,L=T+2;r=Oa(this,f,e,i,l,d,u,y,R,L),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let x=m,f=_;x<f;x+=3){const M=x,b=x+1,T=x+2;r=Oa(this,a,e,i,l,d,u,M,b,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}}function Km(n,e,t,i,r,s,a,o){let c;if(e.side===Kt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===vi,o),c===null)return null;Ua.copy(o),Ua.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ua);return l<t.near||l>t.far?null:{distance:l,point:Ua.clone(),object:n}}function Oa(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,La),n.getVertexPosition(c,Da),n.getVertexPosition(l,Ia);const d=Km(n,e,t,i,La,Da,Ia,wd);if(d){const u=new G;Nn.getBarycoord(wd,La,Da,Ia,u),r&&(d.uv=Nn.getInterpolatedAttribute(r,o,c,l,u,new $e)),s&&(d.uv1=Nn.getInterpolatedAttribute(s,o,c,l,u,new $e)),a&&(d.normal=Nn.getInterpolatedAttribute(a,o,c,l,u,new G),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new G,materialIndex:0};Nn.getNormal(La,Da,Ia,h.normal),d.face=h,d.barycoord=u}return d}class mt extends Et{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],u=[];let h=0,p=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(u,2));function m(_,x,f,M,b,T,w,y,R,L,g){const v=T/R,P=w/L,I=T/2,B=w/2,H=y/2,U=R+1,K=L+1;let le=0,j=0;const re=new G;for(let ue=0;ue<K;ue++){const Me=ue*P-B;for(let De=0;De<U;De++){const Oe=De*v-I;re[_]=Oe*M,re[x]=Me*b,re[f]=H,l.push(re.x,re.y,re.z),re[_]=0,re[x]=0,re[f]=y>0?1:-1,d.push(re.x,re.y,re.z),u.push(De/R),u.push(1-ue/L),le+=1}}for(let ue=0;ue<L;ue++)for(let Me=0;Me<R;Me++){const De=h+Me+U*ue,Oe=h+Me+U*(ue+1),Ve=h+(Me+1)+U*(ue+1),xe=h+(Me+1)+U*ue;c.push(De,Oe,xe),c.push(Oe,Ve,xe),j+=6}o.addGroup(p,j,g),p+=j,h+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=os(n[t]);for(const r in i)e[r]=i[r]}return e}function Zm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Jm={clone:os,merge:jt};var Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class np extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new G,Cd=new $e,Rd=new $e;class xn extends np{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Rd),t.subVectors(Rd,Cd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ws*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Pr=-90,Lr=1;class tx extends pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new xn(Pr,Lr,e,t);r.layers=this.layers,this.add(r);const s=new xn(Pr,Lr,e,t);s.layers=this.layers,this.add(s);const a=new xn(Pr,Lr,e,t);a.layers=this.layers,this.add(a);const o=new xn(Pr,Lr,e,t);o.layers=this.layers,this.add(o);const c=new xn(Pr,Lr,e,t);c.layers=this.layers,this.add(c);const l=new xn(Pr,Lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class ip extends Gt{constructor(e=[],t=rs,i,r,s,a,o,c,l,d){super(e,t,i,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nx extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ip(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mt(5,5,5),s=new Qn({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:xi});s.uniforms.tEquirect.value=t;const a=new ht(r,s),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=ln),new tx(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class un extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ix={type:"move"};class xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const x=t.getJointPose(_,i),f=this._getHandJoint(l,_);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&h>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class gu{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=i}clone(){return new gu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rx extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rp extends Gt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=fn,d=fn,u,h){super(null,a,o,c,l,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pd extends Ct{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Dr=new ft,Ld=new ft,Fa=[],Dd=new pr,sx=new ft,As=new ht,ws=new mr;class $r extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,sx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Dd.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Dd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),ws.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(i),e.ray.intersectsSphere(ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Dr),Ld.multiplyMatrices(i,Dr),As.matrixWorld=Ld,As.raycast(e,Fa);for(let a=0,o=Fa.length;a<o;a++){const c=Fa[a];c.instanceId=s,c.object=this,t.push(c)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new rp(new Float32Array(r*this.count),r,this.count,lu,Vn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gc=new G,ax=new G,ox=new Ke;class Ji{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=gc.subVectors(i,t).cross(ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(gc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ox.getNormalMatrix(e),r=this.coplanarPoint(gc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new mr,cx=new $e(.5,.5),Ba=new G;class _u{constructor(e=new Ji,t=new Ji,i=new Ji,r=new Ji,s=new Ji,a=new Ji){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],u=s[5],h=s[6],p=s[7],m=s[8],_=s[9],x=s[10],f=s[11],M=s[12],b=s[13],T=s[14],w=s[15];if(r[0].setComponents(l-a,p-d,f-m,w-M).normalize(),r[1].setComponents(l+a,p+d,f+m,w+M).normalize(),r[2].setComponents(l+o,p+u,f+_,w+b).normalize(),r[3].setComponents(l-o,p-u,f-_,w-b).normalize(),i)r[4].setComponents(c,h,x,T).normalize(),r[5].setComponents(l-c,p-h,f-x,w-T).normalize();else if(r[4].setComponents(l-c,p-h,f-x,w-T).normalize(),t===Wn)r[5].setComponents(l+c,p+h,f+x,w+T).normalize();else if(t===fo)r[5].setComponents(c,h,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);const t=cx.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sp extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ho=new G,po=new G,Id=new ft,Cs=new xu,za=new mr,_c=new G,Nd=new G;class lx extends pt{constructor(e=new Et,t=new sp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ho.fromBufferAttribute(t,r-1),po.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ho.distanceTo(po);e.setAttribute("lineDistance",new ut(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(r),za.radius+=s,e.ray.intersectsSphere(za)===!1)return;Id.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Id);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=p,x=m-1;_<x;_+=l){const f=d.getX(_),M=d.getX(_+1),b=ka(this,e,Cs,c,f,M,_);b&&t.push(b)}if(this.isLineLoop){const _=d.getX(m-1),x=d.getX(p),f=ka(this,e,Cs,c,_,x,m-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=p,x=m-1;_<x;_+=l){const f=ka(this,e,Cs,c,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=ka(this,e,Cs,c,m-1,p,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ka(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(ho.fromBufferAttribute(o,r),po.fromBufferAttribute(o,s),t.distanceSqToSegment(ho,po,_c,Nd)>i)return;_c.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(_c);if(!(l<e.near||l>e.far))return{distance:l,point:Nd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Ud=new G,Od=new G;class ux extends lx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Ud.fromBufferAttribute(t,r),Od.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ud.distanceTo(Od);e.setAttribute("lineDistance",new ut(i,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ol extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fd=new ft,Fl=new xu,Ga=new mr,Ha=new G;class Bd extends pt{constructor(e=new Et,t=new Ol){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),Ga.radius+=s,e.ray.intersectsSphere(Ga)===!1)return;Fd.copy(r).invert(),Fl.copy(e.ray).applyMatrix4(Fd);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=h,_=p;m<_;m++){const x=l.getX(m);Ha.fromBufferAttribute(u,x),zd(Ha,x,c,r,e,t,this)}}else{const h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=h,_=p;m<_;m++)Ha.fromBufferAttribute(u,m),zd(Ha,m,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function zd(n,e,t,i,r,s,a){const o=Fl.distanceSqToPoint(n);if(o<t){const c=new G;Fl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Uo extends Gt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ap extends Gt{constructor(e,t,i=or,r,s,a,o=fn,c=fn,l,d=ea,u=1){if(d!==ea&&d!==ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,r,s,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class op extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vu extends Et{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],d=t/2,u=Math.PI/2*e,h=t,p=2*u+h,m=i*2+s,_=r+1,x=new G,f=new G;for(let M=0;M<=m;M++){let b=0,T=0,w=0,y=0;if(M<=i){const g=M/i,v=g*Math.PI/2;T=-d-e*Math.cos(v),w=e*Math.sin(v),y=-e*Math.cos(v),b=g*u}else if(M<=i+s){const g=(M-i)/s;T=-d+g*t,w=e,y=0,b=u+g*h}else{const g=(M-i-s)/i,v=g*Math.PI/2;T=d+e*Math.sin(v),w=e*Math.cos(v),y=e*Math.sin(v),b=u+h+g*u}const R=Math.max(0,Math.min(1,b/p));let L=0;M===0?L=.5/r:M===m&&(L=-.5/r);for(let g=0;g<=r;g++){const v=g/r,P=v*Math.PI*2,I=Math.sin(P),B=Math.cos(P);f.x=-w*B,f.y=T,f.z=w*I,o.push(f.x,f.y,f.z),x.set(-w*B,y,w*I),x.normalize(),c.push(x.x,x.y,x.z),l.push(v+L,R)}if(M>0){const g=(M-1)*_;for(let v=0;v<r;v++){const P=g+v,I=g+v+1,B=M*_+v,H=M*_+v+1;a.push(P,I,B),a.push(I,H,B)}}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Oo extends Et{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new G,d=new $e;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mi extends Et{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const d=[],u=[],h=[],p=[];let m=0;const _=[],x=i/2;let f=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(p,2));function M(){const T=new G,w=new G;let y=0;const R=(t-e)/i;for(let L=0;L<=s;L++){const g=[],v=L/s,P=v*(t-e)+e;for(let I=0;I<=r;I++){const B=I/r,H=B*c+o,U=Math.sin(H),K=Math.cos(H);w.x=P*U,w.y=-v*i+x,w.z=P*K,u.push(w.x,w.y,w.z),T.set(U,R,K).normalize(),h.push(T.x,T.y,T.z),p.push(B,1-v),g.push(m++)}_.push(g)}for(let L=0;L<r;L++)for(let g=0;g<s;g++){const v=_[g][L],P=_[g+1][L],I=_[g+1][L+1],B=_[g][L+1];(e>0||g!==0)&&(d.push(v,P,B),y+=3),(t>0||g!==s-1)&&(d.push(P,I,B),y+=3)}l.addGroup(f,y,0),f+=y}function b(T){const w=m,y=new $e,R=new G;let L=0;const g=T===!0?e:t,v=T===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,x*v,0),h.push(0,v,0),p.push(.5,.5),m++;const P=m;for(let I=0;I<=r;I++){const H=I/r*c+o,U=Math.cos(H),K=Math.sin(H);R.x=g*K,R.y=x*v,R.z=g*U,u.push(R.x,R.y,R.z),h.push(0,v,0),y.x=U*.5+.5,y.y=K*.5*v+.5,p.push(y.x,y.y),m++}for(let I=0;I<r;I++){const B=w+I,H=P+I;T===!0?d.push(H,H+1,B):d.push(H+1,H,B),L+=3}l.addGroup(f,L,T===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fo extends mi{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Fo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Su extends Et{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),l(i),d(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const b=new G,T=new G,w=new G;for(let y=0;y<t.length;y+=3)p(t[y+0],b),p(t[y+1],T),p(t[y+2],w),c(b,T,w,M)}function c(M,b,T,w){const y=w+1,R=[];for(let L=0;L<=y;L++){R[L]=[];const g=M.clone().lerp(T,L/y),v=b.clone().lerp(T,L/y),P=y-L;for(let I=0;I<=P;I++)I===0&&L===y?R[L][I]=g:R[L][I]=g.clone().lerp(v,I/P)}for(let L=0;L<y;L++)for(let g=0;g<2*(y-L)-1;g++){const v=Math.floor(g/2);g%2===0?(h(R[L][v+1]),h(R[L+1][v]),h(R[L][v])):(h(R[L][v+1]),h(R[L+1][v+1]),h(R[L+1][v]))}}function l(M){const b=new G;for(let T=0;T<s.length;T+=3)b.x=s[T+0],b.y=s[T+1],b.z=s[T+2],b.normalize().multiplyScalar(M),s[T+0]=b.x,s[T+1]=b.y,s[T+2]=b.z}function d(){const M=new G;for(let b=0;b<s.length;b+=3){M.x=s[b+0],M.y=s[b+1],M.z=s[b+2];const T=x(M)/2/Math.PI+.5,w=f(M)/Math.PI+.5;a.push(T,1-w)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){const b=a[M+0],T=a[M+2],w=a[M+4],y=Math.max(b,T,w),R=Math.min(b,T,w);y>.9&&R<.1&&(b<.2&&(a[M+0]+=1),T<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function p(M,b){const T=M*3;b.x=e[T+0],b.y=e[T+1],b.z=e[T+2]}function m(){const M=new G,b=new G,T=new G,w=new G,y=new $e,R=new $e,L=new $e;for(let g=0,v=0;g<s.length;g+=9,v+=6){M.set(s[g+0],s[g+1],s[g+2]),b.set(s[g+3],s[g+4],s[g+5]),T.set(s[g+6],s[g+7],s[g+8]),y.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),L.set(a[v+4],a[v+5]),w.copy(M).add(b).add(T).divideScalar(3);const P=x(w);_(y,v+0,M,P),_(R,v+2,b,P),_(L,v+4,T,P)}}function _(M,b,T,w){w<0&&M.x===1&&(a[b]=M.x-1),T.x===0&&T.z===0&&(a[b]=w/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Su(e.vertices,e.indices,e.radius,e.details)}}class Mu extends Su{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mu(e.radius,e.detail)}}class Mn extends Et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,u=e/o,h=t/c,p=[],m=[],_=[],x=[];for(let f=0;f<d;f++){const M=f*h-a;for(let b=0;b<l;b++){const T=b*u-s;m.push(T,-M,0),_.push(0,0,1),x.push(b/o),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){const b=M+l*f,T=M+l*(f+1),w=M+1+l*(f+1),y=M+1+l*f;p.push(b,T,y),p.push(T,w,y)}this.setIndex(p),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class bu extends Et{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],l=[],d=[];let u=e;const h=(t-e)/r,p=new G,m=new $e;for(let _=0;_<=r;_++){for(let x=0;x<=i;x++){const f=s+x/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,d.push(m.x,m.y)}u+=h}for(let _=0;_<r;_++){const x=_*(i+1);for(let f=0;f<i;f++){const M=f+x,b=M,T=M+i+1,w=M+i+2,y=M+1;o.push(b,T,y),o.push(T,w,y)}}this.setIndex(o),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class fa extends Et{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const d=[],u=new G,h=new G,p=[],m=[],_=[],x=[];for(let f=0;f<=i;f++){const M=[],b=f/i;let T=0;f===0&&a===0?T=.5/t:f===i&&c===Math.PI&&(T=-.5/t);for(let w=0;w<=t;w++){const y=w/t;u.x=-e*Math.cos(r+y*s)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(r+y*s)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),x.push(y+T,1-b),M.push(l++)}d.push(M)}for(let f=0;f<i;f++)for(let M=0;M<t;M++){const b=d[f][M+1],T=d[f][M],w=d[f+1][M],y=d[f+1][M+1];(f!==0||a>0)&&p.push(b,T,y),(f!==i-1||c<Math.PI)&&p.push(T,w,y)}this.setIndex(p),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Kn extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dx extends Mi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fx extends Mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hx extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class px extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class mx{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){const p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const xx=new mx;class yu{constructor(e){this.manager=e!==void 0?e:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}yu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ir=new WeakMap;class gx extends yu{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=vc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Ir.get(a);u===void 0&&(u=[],Ir.set(a,u)),u.push({onLoad:t,onError:r})}return a}const o=na("img");function c(){d(),t&&t(this);const u=Ir.get(this)||[];for(let h=0;h<u.length;h++){const p=u[h];p.onLoad&&p.onLoad(this)}Ir.delete(this),s.manager.itemEnd(e)}function l(u){d(),r&&r(u),vc.remove(`image:${e}`);const h=Ir.get(this)||[];for(let p=0;p<h.length;p++){const m=h[p];m.onError&&m.onError(u)}Ir.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vc.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class cp extends yu{constructor(e){super(e)}load(e,t,i,r){const s=new Gt,a=new gx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Eu extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _x extends Eu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Sc=new ft,kd=new G,Gd=new G;class vx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _u,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),Gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gd),t.updateMatrixWorld(),Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lp extends np{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Sx extends vx{constructor(){super(new lp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hd extends Eu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Sx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Mx extends Eu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class bx extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class yx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Vd(n,e,t,i){const r=Ex(i);switch(t){case Yh:return n*e;case lu:return n*e/r.components*r.byteLength;case uu:return n*e/r.components*r.byteLength;case du:return n*e*2/r.components*r.byteLength;case fu:return n*e*2/r.components*r.byteLength;case qh:return n*e*3/r.components*r.byteLength;case On:return n*e*4/r.components*r.byteLength;case hu:return n*e*4/r.components*r.byteLength;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case io:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:case dl:return Math.max(n,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(n,8)*Math.max(e,8)/2;case fl:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Pl:case Ll:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dl:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nl:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(n){switch(n){case Jn:case Hh:return{byteLength:1,components:1};case Js:case Vh:case ms:return{byteLength:2,components:1};case ou:case cu:return{byteLength:2,components:4};case or:case au:case Vn:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:su}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=su);function up(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Tx(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,d);else{u.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<u.length;p++){const m=u[h],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,u[h]=_)}u.length=h+1;for(let p=0,m=u.length;p<m;p++){const _=u[p];n.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wx=`#ifdef USE_ALPHAHASH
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
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zx=`#ifdef USE_IRIDESCENCE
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
#endif`,kx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#endif`,_g=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,Eg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Tg=`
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,N_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,k_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,W_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,q_=`#define PHONG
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
}`,$_=`#define PHONG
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
}`,j_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,J_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Ax,alphahash_pars_fragment:wx,alphamap_fragment:Cx,alphamap_pars_fragment:Rx,alphatest_fragment:Px,alphatest_pars_fragment:Lx,aomap_fragment:Dx,aomap_pars_fragment:Ix,batching_pars_vertex:Nx,batching_vertex:Ux,begin_vertex:Ox,beginnormal_vertex:Fx,bsdfs:Bx,iridescence_fragment:zx,bumpmap_pars_fragment:kx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Vx,clipping_planes_vertex:Wx,color_fragment:Xx,color_pars_fragment:Yx,color_pars_vertex:qx,color_vertex:$x,common:jx,cube_uv_reflection_fragment:Kx,defaultnormal_vertex:Zx,displacementmap_pars_vertex:Jx,displacementmap_vertex:Qx,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:rg,envmap_common_pars_fragment:sg,envmap_pars_fragment:ag,envmap_pars_vertex:og,envmap_physical_pars_fragment:_g,envmap_vertex:cg,fog_vertex:lg,fog_pars_vertex:ug,fog_fragment:dg,fog_pars_fragment:fg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:xg,lights_pars_begin:gg,lights_toon_fragment:vg,lights_toon_pars_fragment:Sg,lights_phong_fragment:Mg,lights_phong_pars_fragment:bg,lights_physical_fragment:yg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Tg,lights_fragment_maps:Ag,lights_fragment_end:wg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Lg,map_fragment:Dg,map_pars_fragment:Ig,map_particle_fragment:Ng,map_particle_pars_fragment:Ug,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Bg,morphcolor_vertex:zg,morphnormal_vertex:kg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Hg,normal_fragment_begin:Vg,normal_fragment_maps:Wg,normal_pars_fragment:Xg,normal_pars_vertex:Yg,normal_vertex:qg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:Qg,packing:e_,premultiplied_alpha_fragment:t_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:r_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:c_,shadowmap_vertex:l_,shadowmask_pars_fragment:u_,skinbase_vertex:d_,skinning_pars_vertex:f_,skinning_vertex:h_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:x_,tonemapping_fragment:g_,tonemapping_pars_fragment:__,transmission_fragment:v_,transmission_pars_fragment:S_,uv_pars_fragment:M_,uv_pars_vertex:b_,uv_vertex:y_,worldpos_vertex:E_,background_vert:T_,background_frag:A_,backgroundCube_vert:w_,backgroundCube_frag:C_,cube_vert:R_,cube_frag:P_,depth_vert:L_,depth_frag:D_,distanceRGBA_vert:I_,distanceRGBA_frag:N_,equirect_vert:U_,equirect_frag:O_,linedashed_vert:F_,linedashed_frag:B_,meshbasic_vert:z_,meshbasic_frag:k_,meshlambert_vert:G_,meshlambert_frag:H_,meshmatcap_vert:V_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:Y_,meshphong_vert:q_,meshphong_frag:$_,meshphysical_vert:j_,meshphysical_frag:K_,meshtoon_vert:Z_,meshtoon_frag:J_,points_vert:Q_,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:rv},be={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Gn={basic:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:jt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:jt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:jt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:jt([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:jt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:jt([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:jt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:jt([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:jt([be.common,be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:jt([be.lights,be.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Gn.physical={uniforms:jt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Va={r:0,b:0,g:0},Xi=new An,sv=new ft;function av(n,e,t,i,r,s,a){const o=new Pe(0);let c=s===!0?0:1,l,d,u=null,h=0,p=null;function m(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?t:e).get(T)),T}function _(b){let T=!1;const w=m(b);w===null?f(o,c):w&&w.isColor&&(f(w,1),T=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,T){const w=m(T);w&&(w.isCubeTexture||w.mapping===Io)?(d===void 0&&(d=new ht(new mt(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:os(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(y,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Xi.copy(T.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Xi)),d.material.toneMapped=st.getTransfer(w.colorSpace)!==ct,(u!==w||h!==w.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,u=w,h=w.version,p=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ht(new Mn(2,2),new Qn({name:"BackgroundMaterial",uniforms:os(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=st.getTransfer(w.colorSpace)!==ct,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,h=w.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,T){b.getRGB(Va,tp(n)),i.buffers.color.setClear(Va.r,Va.g,Va.b,T,a)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),c=T,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:_,addToRenderList:x,dispose:M}}function ov(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(v,P,I,B,H){let U=!1;const K=u(B,I,P);s!==K&&(s=K,l(s.object)),U=p(v,B,I,H),U&&m(v,B,I,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,T(v,P,I,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function d(v){return n.deleteVertexArray(v)}function u(v,P,I){const B=I.wireframe===!0;let H=i[v.id];H===void 0&&(H={},i[v.id]=H);let U=H[P.id];U===void 0&&(U={},H[P.id]=U);let K=U[B];return K===void 0&&(K=h(c()),U[B]=K),K}function h(v){const P=[],I=[],B=[];for(let H=0;H<t;H++)P[H]=0,I[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,P,I,B){const H=s.attributes,U=P.attributes;let K=0;const le=I.getAttributes();for(const j in le)if(le[j].location>=0){const ue=H[j];let Me=U[j];if(Me===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Me=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Me=v.instanceColor)),ue===void 0||ue.attribute!==Me||Me&&ue.data!==Me.data)return!0;K++}return s.attributesNum!==K||s.index!==B}function m(v,P,I,B){const H={},U=P.attributes;let K=0;const le=I.getAttributes();for(const j in le)if(le[j].location>=0){let ue=U[j];ue===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor));const Me={};Me.attribute=ue,ue&&ue.data&&(Me.data=ue.data),H[j]=Me,K++}s.attributes=H,s.attributesNum=K,s.index=B}function _(){const v=s.newAttributes;for(let P=0,I=v.length;P<I;P++)v[P]=0}function x(v){f(v,0)}function f(v,P){const I=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;I[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),H[v]!==P&&(n.vertexAttribDivisor(v,P),H[v]=P)}function M(){const v=s.newAttributes,P=s.enabledAttributes;for(let I=0,B=P.length;I<B;I++)P[I]!==v[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function b(v,P,I,B,H,U,K){K===!0?n.vertexAttribIPointer(v,P,I,H,U):n.vertexAttribPointer(v,P,I,B,H,U)}function T(v,P,I,B){_();const H=B.attributes,U=I.getAttributes(),K=P.defaultAttributeValues;for(const le in U){const j=U[le];if(j.location>=0){let re=H[le];if(re===void 0&&(le==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),le==="instanceColor"&&v.instanceColor&&(re=v.instanceColor)),re!==void 0){const ue=re.normalized,Me=re.itemSize,De=e.get(re);if(De===void 0)continue;const Oe=De.buffer,Ve=De.type,xe=De.bytesPerElement,W=Ve===n.INT||Ve===n.UNSIGNED_INT||re.gpuType===au;if(re.isInterleavedBufferAttribute){const q=re.data,V=q.stride,ee=re.offset;if(q.isInstancedInterleavedBuffer){for(let $=0;$<j.locationSize;$++)f(j.location+$,q.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let $=0;$<j.locationSize;$++)x(j.location+$);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let $=0;$<j.locationSize;$++)b(j.location+$,Me/j.locationSize,Ve,ue,V*xe,(ee+Me/j.locationSize*$)*xe,W)}else{if(re.isInstancedBufferAttribute){for(let q=0;q<j.locationSize;q++)f(j.location+q,re.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let q=0;q<j.locationSize;q++)x(j.location+q);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let q=0;q<j.locationSize;q++)b(j.location+q,Me/j.locationSize,Ve,ue,Me*xe,Me/j.locationSize*q*xe,W)}}else if(K!==void 0){const ue=K[le];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(j.location,ue);break;case 3:n.vertexAttrib3fv(j.location,ue);break;case 4:n.vertexAttrib4fv(j.location,ue);break;default:n.vertexAttrib1fv(j.location,ue)}}}}M()}function w(){L();for(const v in i){const P=i[v];for(const I in P){const B=P[I];for(const H in B)d(B[H].object),delete B[H];delete P[I]}delete i[v]}}function y(v){if(i[v.id]===void 0)return;const P=i[v.id];for(const I in P){const B=P[I];for(const H in B)d(B[H].object),delete B[H];delete P[I]}delete i[v.id]}function R(v){for(const P in i){const I=i[P];if(I[v.id]===void 0)continue;const B=I[v.id];for(const H in B)d(B[H].object),delete B[H];delete I[v.id]}}function L(){g(),a=!0,s!==r&&(s=r,l(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:g,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function cv(n,e,t){let i;function r(l){i=l}function s(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let p=0;for(let m=0;m<u;m++)p+=d[m];t.update(p,i,1)}function c(l,d,u,h){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)a(l[m],d[m],h[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,d,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=d[_]*h[_];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function lv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==On&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Jn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Vn&&!L)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Ye("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:w,maxSamples:y}}function uv(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ji,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||i!==0||r;return r=h,i=u.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const m=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,f=n.get(u);if(!r||m===null||m.length===0||s&&!x)s?d(null):l();else{const M=s?0:i,b=M*4;let T=f.clippingState||null;c.value=T,T=d(m,h,b,p);for(let w=0;w!==b;++w)T[w]=t[w];f.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,m){const _=u!==null?u.length:0;let x=null;if(_!==0){if(x=c.value,m!==!0||x===null){const f=p+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<f)&&(x=new Float32Array(f));for(let b=0,T=p;b!==_;++b,T+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(x,T),x[T+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function dv(n){let e=new WeakMap;function t(a,o){return o===sl?a.mapping=rs:o===al&&(a.mapping=ss),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===sl||o===al)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new nx(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Di=4,Wd=[.125,.215,.35,.446,.526,.582],tr=20,fv=256,Rs=new lp,Xd=new Pe;let Mc=null,bc=0,yc=0,Ec=!1;const hv=new G;class Yd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=hv}=s;Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Mc,bc,yc),this._renderer.xr.enabled=Ec,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:ms,format:On,colorSpace:as,depthBuffer:!1},r=qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=pv(s)),this._blurMaterial=xv(s,e,t),this._ggxMaterial=mv(s,e,t)}return r}_compileMaterial(e){const t=new ht(new Et,e);this._renderer.compile(t,Rs)}_sceneToCubeUV(e,t,i,r,s){const c=new xn(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Xd),u.toneMapping=Ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new mt,new fi({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,x=_.material;let f=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,f=!0):(x.color.copy(Xd),f=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[b],s.y,s.z)):T===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[b]));const w=this._cubeSize;Nr(r,T*w,b>2?w:0,w,w),u.setRenderTarget(r),f&&u.render(_,c),u.render(e,c)}u.toneMapping=p,u.autoClear=h,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===rs||e.mapping===ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Nr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Rs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const c=a.uniforms,l=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-d*d),h=.05+l*.95,p=u*h,{_lodMax:m}=this,_=this._sizeLods[i],x=3*_*(i>m-Di?i-m+Di:0),f=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=m-t,Nr(s,x,f,3*_,2*_),r.setRenderTarget(s),r.render(o,Rs),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-i,Nr(e,x,f,3*_,2*_),r.setRenderTarget(e),r.render(o,Rs)}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&bt("blur direction must be either latitudinal or longitudinal!");const d=3,u=this._lodMeshes[r];u.material=l;const h=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*tr-1),_=s/m,x=isFinite(s)?1+Math.floor(d*_):tr;x>tr&&Ye(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${tr}`);const f=[];let M=0;for(let R=0;R<tr;++R){const L=R/_,g=Math.exp(-L*L/2);f.push(g),R===0?M+=g:R<x&&(M+=2*g)}for(let R=0;R<f.length;R++)f[R]=f[R]/M;h.envMap.value=e.texture,h.samples.value=x,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:b}=this;h.dTheta.value=m,h.mipInt.value=b-i;const T=this._sizeLods[r],w=3*T*(r>b-Di?r-b+Di:0),y=4*(this._cubeSize-T);Nr(t,w,y,3*T,2*T),c.setRenderTarget(t),c.render(u,Rs)}}function pv(n){const e=[],t=[],i=[];let r=n;const s=n-Di+1+Wd.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>n-Di?c=Wd[a-n+Di-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,m=6,_=3,x=2,f=1,M=new Float32Array(_*m*p),b=new Float32Array(x*m*p),T=new Float32Array(f*m*p);for(let y=0;y<p;y++){const R=y%3*2/3-1,L=y>2?0:-1,g=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];M.set(g,_*m*y),b.set(h,x*m*y);const v=[y,y,y,y,y,y];T.set(v,f*m*y)}const w=new Et;w.setAttribute("position",new Ct(M,_)),w.setAttribute("uv",new Ct(b,x)),w.setAttribute("faceIndex",new Ct(T,f)),i.push(new ht(w,null)),r>Di&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function qd(n,e,t){const i=new cr(n,e,t);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function mv(n,e,t){return new Qn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:fv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bo(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function xv(n,e,t){const i=new Float32Array(tr),r=new G(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function $d(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function jd(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}function gv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===sl||c===al,d=c===rs||c===ss;if(l||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Yd(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new Yd(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function _v(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ia("WebGLRenderer: "+i+" extension not supported."),r}}}function vv(n,e,t,i){const r={},s=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function l(u){const h=[],p=u.index,m=u.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let b=0,T=M.length;b<T;b+=3){const w=M[b+0],y=M[b+1],R=M[b+2];h.push(w,y,y,R,R,w)}}else if(m!==void 0){const M=m.array;_=m.version;for(let b=0,T=M.length/3-1;b<T;b+=3){const w=b+0,y=b+1,R=b+2;h.push(w,y,y,R,R,w)}}else return;const x=new(jh(h)?ep:Qh)(h,1);x.version=_;const f=s.get(u);f&&e.remove(f),s.set(u,x)}function d(u){const h=s.get(u);if(h){const p=u.index;p!==null&&h.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Sv(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,p){n.drawElements(i,p,s,h*a),t.update(p,i,1)}function l(h,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,h*a,m),t.update(p,i,m))}function d(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,m);let x=0;for(let f=0;f<m;f++)x+=p[f];t.update(x,i,1)}function u(h,p,m,_){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<h.length;f++)l(h[f]/a,p[f],_[f]);else{x.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,_,0,m);let f=0;for(let M=0;M<m;M++)f+=p[M]*_[M];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Mv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:bt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function bv(n,e,t){const i=new WeakMap,r=new St;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let g=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",g)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let T=o.attributes.position.count*b,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const y=new Float32Array(T*w*4*u),R=new Kh(y,T,w,u);R.type=Vn,R.needsUpdate=!0;const L=b*4;for(let v=0;v<u;v++){const P=x[v],I=f[v],B=M[v],H=T*w*4*v;for(let U=0;U<P.count;U++){const K=U*L;p===!0&&(r.fromBufferAttribute(P,U),y[H+K+0]=r.x,y[H+K+1]=r.y,y[H+K+2]=r.z,y[H+K+3]=0),m===!0&&(r.fromBufferAttribute(I,U),y[H+K+4]=r.x,y[H+K+5]=r.y,y[H+K+6]=r.z,y[H+K+7]=0),_===!0&&(r.fromBufferAttribute(B,U),y[H+K+8]=r.x,y[H+K+9]=r.y,y[H+K+10]=r.z,y[H+K+11]=B.itemSize===4?r.w:1)}}h={count:u,texture:R,size:new $e(T,w)},i.set(o,h),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function yv(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return u}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const dp=new Gt,Kd=new ap(1,1),fp=new Kh,hp=new zm,pp=new ip,Zd=[],Jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function vs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Zd[r];if(s===void 0&&(s=new Float32Array(r),Zd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zo(n,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ev(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function Cv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;tf.set(i),n.uniformMatrix2fv(this.addr,!1,tf),Dt(t,i)}}function Rv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;ef.set(i),n.uniformMatrix3fv(this.addr,!1,ef),Dt(t,i)}}function Pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),Dt(t,i)}}function Lv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function Uv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function Fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function zv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Kd.compareFunction=$h,s=Kd):s=dp,t.setTexture2D(e||s,r)}function kv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hp,r)}function Gv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||pp,r)}function Hv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fp,r)}function Vv(n){switch(n){case 5126:return Ev;case 35664:return Tv;case 35665:return Av;case 35666:return wv;case 35674:return Cv;case 35675:return Rv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Iv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Ov;case 36295:return Fv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Wv(n,e){n.uniform1fv(this.addr,e)}function Xv(n,e){const t=vs(e,this.size,2);n.uniform2fv(this.addr,t)}function Yv(n,e){const t=vs(e,this.size,3);n.uniform3fv(this.addr,t)}function qv(n,e){const t=vs(e,this.size,4);n.uniform4fv(this.addr,t)}function $v(n,e){const t=vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jv(n,e){const t=vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kv(n,e){const t=vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zv(n,e){n.uniform1iv(this.addr,e)}function Jv(n,e){n.uniform2iv(this.addr,e)}function Qv(n,e){n.uniform3iv(this.addr,e)}function eS(n,e){n.uniform4iv(this.addr,e)}function tS(n,e){n.uniform1uiv(this.addr,e)}function nS(n,e){n.uniform2uiv(this.addr,e)}function iS(n,e){n.uniform3uiv(this.addr,e)}function rS(n,e){n.uniform4uiv(this.addr,e)}function sS(n,e,t){const i=this.cache,r=e.length,s=zo(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||dp,s[a])}function aS(n,e,t){const i=this.cache,r=e.length,s=zo(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||hp,s[a])}function oS(n,e,t){const i=this.cache,r=e.length,s=zo(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||pp,s[a])}function cS(n,e,t){const i=this.cache,r=e.length,s=zo(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||fp,s[a])}function lS(n){switch(n){case 5126:return Wv;case 35664:return Xv;case 35665:return Yv;case 35666:return qv;case 35674:return $v;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return eS;case 5125:return tS;case 36294:return nS;case 36295:return iS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return aS;case 35680:case 36300:case 36308:case 36293:return oS;case 36289:case 36303:case 36311:case 36292:return cS}}class uS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vv(t.type)}}class dS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lS(t.type)}}class fS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Tc=/(\w+)(\])?(\[|\.)?/g;function nf(n,e){n.seq.push(e),n.map[e.id]=e}function hS(n,e,t){const i=n.name,r=i.length;for(Tc.lastIndex=0;;){const s=Tc.exec(i),a=Tc.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){nf(t,l===void 0?new uS(o,n,e):new dS(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new fS(o),nf(t,u)),t=u}}}class so{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);hS(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function rf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const pS=37297;let mS=0;function xS(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const sf=new Ke;function gS(n){st._getMatrix(sf,st.workingColorSpace,n);const e=`mat3( ${sf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case uo:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function af(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+xS(n.getShaderSource(e),o)}else return s}function _S(n,e){const t=gS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vS(n,e){let t;switch(e){case Q0:t="Linear";break;case em:t="Reinhard";break;case tm:t="Cineon";break;case kh:t="ACESFilmic";break;case im:t="AgX";break;case rm:t="Neutral";break;case nm:t="Custom";break;default:Ye("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wa=new G;function SS(){st.getLuminanceCoefficients(Wa);const n=Wa.x.toFixed(4),e=Wa.y.toFixed(4),t=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function bS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ns(n){return n!==""}function of(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ES=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(n){return n.replace(ES,AS)}const TS=new Map;function AS(n,e){let t=Ze[e];if(t===void 0){const i=TS.get(e);if(i!==void 0)t=Ze[i],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bl(t)}const wS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(n){return n.replace(wS,CS)}function CS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function uf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function RS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function PS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case ss:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ss&&(e="ENVMAP_MODE_REFRACTION"),e}function DS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Do:e="ENVMAP_BLENDING_MULTIPLY";break;case Z0:e="ENVMAP_BLENDING_MIX";break;case J0:e="ENVMAP_BLENDING_ADD";break}return e}function IS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function NS(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=RS(t),l=PS(t),d=LS(t),u=DS(t),h=IS(t),p=MS(t),m=bS(s),_=r.createProgram();let x,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ns).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ns).join(`
`),f.length>0&&(f+=`
`)):(x=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),f=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ii?vS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,_S("linearToOutputTexel",t.outputColorSpace),SS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),a=Bl(a),a=of(a,t),a=cf(a,t),o=Bl(o),o=of(o,t),o=cf(o,t),a=lf(a),o=lf(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=M+x+a,T=M+f+o,w=rf(r,r.VERTEX_SHADER,b),y=rf(r,r.FRAGMENT_SHADER,T);r.attachShader(_,w),r.attachShader(_,y),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",B=r.getShaderInfoLog(w)||"",H=r.getShaderInfoLog(y)||"",U=I.trim(),K=B.trim(),le=H.trim();let j=!0,re=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,y);else{const ue=af(r,w,"vertex"),Me=af(r,y,"fragment");bt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+ue+`
`+Me)}else U!==""?Ye("WebGLProgram: Program Info Log:",U):(K===""||le==="")&&(re=!1);re&&(P.diagnostics={runnable:j,programLog:U,vertexShader:{log:K,prefix:x},fragmentShader:{log:le,prefix:f}})}r.deleteShader(w),r.deleteShader(y),L=new so(r,_),g=yS(r,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let g;this.getAttributes=function(){return g===void 0&&R(this),g};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,pS)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=y,this}let US=0;class OS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new FS(e),t.set(e,i)),i}}class FS{constructor(e){this.id=US++,this.code=e,this.usedTimes=0}}function BS(n,e,t,i,r,s,a){const o=new Zh,c=new OS,l=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,v,P,I,B){const H=I.fog,U=B.geometry,K=g.isMeshStandardMaterial?I.environment:null,le=(g.isMeshStandardMaterial?t:e).get(g.envMap||K),j=le&&le.mapping===Io?le.image.height:null,re=m[g.type];g.precision!==null&&(p=r.getMaxPrecision(g.precision),p!==g.precision&&Ye("WebGLProgram.getParameters:",g.precision,"not supported, using",p,"instead."));const ue=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Me=ue!==void 0?ue.length:0;let De=0;U.morphAttributes.position!==void 0&&(De=1),U.morphAttributes.normal!==void 0&&(De=2),U.morphAttributes.color!==void 0&&(De=3);let Oe,Ve,xe,W;if(re){const Ge=Gn[re];Oe=Ge.vertexShader,Ve=Ge.fragmentShader}else Oe=g.vertexShader,Ve=g.fragmentShader,c.update(g),xe=c.getVertexShaderID(g),W=c.getFragmentShaderID(g);const q=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),ee=B.isInstancedMesh===!0,$=B.isBatchedMesh===!0,se=!!g.map,Le=!!g.matcap,ae=!!le,we=!!g.aoMap,C=!!g.lightMap,ve=!!g.bumpMap,Se=!!g.normalMap,Ie=!!g.displacementMap,de=!!g.emissiveMap,je=!!g.metalnessMap,ye=!!g.roughnessMap,te=g.anisotropy>0,A=g.clearcoat>0,S=g.dispersion>0,O=g.iridescence>0,ne=g.sheen>0,ie=g.transmission>0,Y=te&&!!g.anisotropyMap,ge=A&&!!g.clearcoatMap,me=A&&!!g.clearcoatNormalMap,Ne=A&&!!g.clearcoatRoughnessMap,Ae=O&&!!g.iridescenceMap,oe=O&&!!g.iridescenceThicknessMap,fe=ne&&!!g.sheenColorMap,Fe=ne&&!!g.sheenRoughnessMap,Ue=!!g.specularMap,Ee=!!g.specularColorMap,ke=!!g.specularIntensityMap,D=ie&&!!g.transmissionMap,_e=ie&&!!g.thicknessMap,z=!!g.gradientMap,Z=!!g.alphaMap,N=g.alphaTest>0,X=!!g.alphaHash,ce=!!g.extensions;let he=Ii;g.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(he=n.toneMapping);const We={shaderID:re,shaderType:g.type,shaderName:g.name,vertexShader:Oe,fragmentShader:Ve,defines:g.defines,customVertexShaderID:xe,customFragmentShaderID:W,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:p,batching:$,batchingColor:$&&B._colorsTexture!==null,instancing:ee,instancingColor:ee&&B.instanceColor!==null,instancingMorph:ee&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:as,alphaToCoverage:!!g.alphaToCoverage,map:se,matcap:Le,envMap:ae,envMapMode:ae&&le.mapping,envMapCubeUVHeight:j,aoMap:we,lightMap:C,bumpMap:ve,normalMap:Se,displacementMap:h&&Ie,emissiveMap:de,normalMapObjectSpace:Se&&g.normalMapType===cm,normalMapTangentSpace:Se&&g.normalMapType===No,metalnessMap:je,roughnessMap:ye,anisotropy:te,anisotropyMap:Y,clearcoat:A,clearcoatMap:ge,clearcoatNormalMap:me,clearcoatRoughnessMap:Ne,dispersion:S,iridescence:O,iridescenceMap:Ae,iridescenceThicknessMap:oe,sheen:ne,sheenColorMap:fe,sheenRoughnessMap:Fe,specularMap:Ue,specularColorMap:Ee,specularIntensityMap:ke,transmission:ie,transmissionMap:D,thicknessMap:_e,gradientMap:z,opaque:g.transparent===!1&&g.blending===Yr&&g.alphaToCoverage===!1,alphaMap:Z,alphaTest:N,alphaHash:X,combine:g.combine,mapUv:se&&_(g.map.channel),aoMapUv:we&&_(g.aoMap.channel),lightMapUv:C&&_(g.lightMap.channel),bumpMapUv:ve&&_(g.bumpMap.channel),normalMapUv:Se&&_(g.normalMap.channel),displacementMapUv:Ie&&_(g.displacementMap.channel),emissiveMapUv:de&&_(g.emissiveMap.channel),metalnessMapUv:je&&_(g.metalnessMap.channel),roughnessMapUv:ye&&_(g.roughnessMap.channel),anisotropyMapUv:Y&&_(g.anisotropyMap.channel),clearcoatMapUv:ge&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:me&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(g.sheenRoughnessMap.channel),specularMapUv:Ue&&_(g.specularMap.channel),specularColorMapUv:Ee&&_(g.specularColorMap.channel),specularIntensityMapUv:ke&&_(g.specularIntensityMap.channel),transmissionMapUv:D&&_(g.transmissionMap.channel),thicknessMapUv:_e&&_(g.thicknessMap.channel),alphaMapUv:Z&&_(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Se||te),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(se||Z),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:V,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:De,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:se&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===ct,decodeVideoTextureEmissive:de&&g.emissiveMap.isVideoTexture===!0&&st.getTransfer(g.emissiveMap.colorSpace)===ct,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===In,flipSided:g.side===Kt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ce&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&g.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function f(g){const v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(const P in g.defines)v.push(P),v.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(M(v,g),b(v,g),v.push(n.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function M(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function b(g,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),g.push(o.mask)}function T(g){const v=m[g.type];let P;if(v){const I=Gn[v];P=Jm.clone(I.uniforms)}else P=g.uniforms;return P}function w(g,v){let P;for(let I=0,B=d.length;I<B;I++){const H=d[I];if(H.cacheKey===v){P=H,++P.usedTimes;break}}return P===void 0&&(P=new NS(n,v,g,s),d.push(P)),P}function y(g){if(--g.usedTimes===0){const v=d.indexOf(g);d[v]=d[d.length-1],d.pop(),g.destroy()}}function R(g){c.remove(g)}function L(){c.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:T,acquireProgram:w,releaseProgram:y,releaseShaderCache:R,programs:d,dispose:L}}function zS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function kS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ff(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,h,p,m,_,x){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:x},n[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=_,f.group=x),e++,f}function o(u,h,p,m,_,x){const f=a(u,h,p,m,_,x);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(u,h,p,m,_,x){const f=a(u,h,p,m,_,x);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(u,h){t.length>1&&t.sort(u||kS),i.length>1&&i.sort(h||df),r.length>1&&r.sort(h||df)}function d(){for(let u=e,h=n.length;u<h;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:d,sort:l}}function GS(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ff,n.set(i,[a])):r>=s.length?(a=new ff,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function HS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Pe};break;case"SpotLight":t={position:new G,direction:new G,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function VS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let WS=0;function XS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function YS(n){const e=new HS,t=VS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);const r=new G,s=new ft,a=new ft;function o(l){let d=0,u=0,h=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let p=0,m=0,_=0,x=0,f=0,M=0,b=0,T=0,w=0,y=0,R=0;l.sort(XS);for(let g=0,v=l.length;g<v;g++){const P=l[g],I=P.color,B=P.intensity,H=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=I.r*B,u+=I.g*B,h+=I.b*B;else if(P.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(P.sh.coefficients[K],B);R++}else if(P.isDirectionalLight){const K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const le=P.shadow,j=t.get(P);j.shadowIntensity=le.intensity,j.shadowBias=le.bias,j.shadowNormalBias=le.normalBias,j.shadowRadius=le.radius,j.shadowMapSize=le.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=P.shadow.matrix,M++}i.directional[p]=K,p++}else if(P.isSpotLight){const K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(I).multiplyScalar(B),K.distance=H,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[_]=K;const le=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,le.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[_]=le.matrix,P.castShadow){const j=t.get(P);j.shadowIntensity=le.intensity,j.shadowBias=le.bias,j.shadowNormalBias=le.normalBias,j.shadowRadius=le.radius,j.shadowMapSize=le.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=U,T++}_++}else if(P.isRectAreaLight){const K=e.get(P);K.color.copy(I).multiplyScalar(B),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=K,x++}else if(P.isPointLight){const K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){const le=P.shadow,j=t.get(P);j.shadowIntensity=le.intensity,j.shadowBias=le.bias,j.shadowNormalBias=le.normalBias,j.shadowRadius=le.radius,j.shadowMapSize=le.mapSize,j.shadowCameraNear=le.camera.near,j.shadowCameraFar=le.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=P.shadow.matrix,b++}i.point[m]=K,m++}else if(P.isHemisphereLight){const K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(B),K.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[f]=K,f++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const L=i.hash;(L.directionalLength!==p||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==x||L.hemiLength!==f||L.numDirectionalShadows!==M||L.numPointShadows!==b||L.numSpotShadows!==T||L.numSpotMaps!==w||L.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=x,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+w-y,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=R,L.directionalLength=p,L.pointLength=m,L.spotLength=_,L.rectAreaLength=x,L.hemiLength=f,L.numDirectionalShadows=M,L.numPointShadows=b,L.numSpotShadows=T,L.numSpotMaps=w,L.numLightProbes=R,i.version=WS++)}function c(l,d){let u=0,h=0,p=0,m=0,_=0;const x=d.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const b=l[f];if(b.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),u++}else if(b.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),p++}else if(b.isRectAreaLight){const T=i.rectArea[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),a.identity(),s.copy(b.matrixWorld),s.premultiply(x),a.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),h++}else if(b.isHemisphereLight){const T=i.hemi[_];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),_++}}}return{setup:o,setupView:c,state:i}}function hf(n){const e=new YS(n),t=[],i=[];function r(d){l.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function qS(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new hf(n),e.set(r,[o])):s>=a.length?(o=new hf(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const $S=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jS=`uniform sampler2D shadow_pass;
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
}`;function KS(n,e,t){let i=new _u;const r=new $e,s=new $e,a=new St,o=new hx({depthPacking:om}),c=new px,l={},d=t.maxTextureSize,u={[vi]:Kt,[Kt]:vi,[In]:In},h=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:$S,fragmentShader:jS}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new Et;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ht(m,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let f=this.type;this.render=function(y,R,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;const g=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(xi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const B=f!==ci&&this.type===ci,H=f===ci&&this.type!==ci;for(let U=0,K=y.length;U<K;U++){const le=y[U],j=le.shadow;if(j===void 0){Ye("WebGLShadowMap:",le,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const re=j.getFrameExtents();if(r.multiply(re),s.copy(j.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/re.x),r.x=s.x*re.x,j.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/re.y),r.y=s.y*re.y,j.mapSize.y=s.y)),j.map===null||B===!0||H===!0){const Me=this.type!==ci?{minFilter:fn,magFilter:fn}:{};j.map!==null&&j.map.dispose(),j.map=new cr(r.x,r.y,Me),j.map.texture.name=le.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const ue=j.getViewportCount();for(let Me=0;Me<ue;Me++){const De=j.getViewport(Me);a.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),I.viewport(a),j.updateMatrices(le,Me),i=j.getFrustum(),T(R,L,j.camera,le,this.type)}j.isPointLightShadow!==!0&&this.type===ci&&M(j,L),j.needsUpdate=!1}f=this.type,x.needsUpdate=!1,n.setRenderTarget(g,v,P)};function M(y,R){const L=e.update(_);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new cr(r.x,r.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(R,null,L,h,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(R,null,L,p,_,null)}function b(y,R,L,g){let v=null;const P=L.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)v=P;else if(v=L.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=v.uuid,B=R.uuid;let H=l[I];H===void 0&&(H={},l[I]=H);let U=H[B];U===void 0&&(U=v.clone(),H[B]=U,R.addEventListener("dispose",w)),v=U}if(v.visible=R.visible,v.wireframe=R.wireframe,g===ci?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=n.properties.get(v);I.light=L}return v}function T(y,R,L,g,v){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===ci)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,y.matrixWorld);const B=e.update(y),H=y.material;if(Array.isArray(H)){const U=B.groups;for(let K=0,le=U.length;K<le;K++){const j=U[K],re=H[j.materialIndex];if(re&&re.visible){const ue=b(y,re,g,v);y.onBeforeShadow(n,y,R,L,B,ue,j),n.renderBufferDirect(L,null,B,ue,y,j),y.onAfterShadow(n,y,R,L,B,ue,j)}}}else if(H.visible){const U=b(y,H,g,v);y.onBeforeShadow(n,y,R,L,B,U,null),n.renderBufferDirect(L,null,B,U,y,null),y.onAfterShadow(n,y,R,L,B,U,null)}}const I=y.children;for(let B=0,H=I.length;B<H;B++)T(I[B],R,L,g,v)}function w(y){y.target.removeEventListener("dispose",w);for(const L in l){const g=l[L],v=y.target.uuid;v in g&&(g[v].dispose(),delete g[v])}}}const ZS={[Jc]:Qc,[el]:il,[tl]:rl,[is]:nl,[Qc]:Jc,[il]:el,[rl]:tl,[nl]:is};function JS(n,e){function t(){let D=!1;const _e=new St;let z=null;const Z=new St(0,0,0,0);return{setMask:function(N){z!==N&&!D&&(n.colorMask(N,N,N,N),z=N)},setLocked:function(N){D=N},setClear:function(N,X,ce,he,We){We===!0&&(N*=he,X*=he,ce*=he),_e.set(N,X,ce,he),Z.equals(_e)===!1&&(n.clearColor(N,X,ce,he),Z.copy(_e))},reset:function(){D=!1,z=null,Z.set(-1,0,0,0)}}}function i(){let D=!1,_e=!1,z=null,Z=null,N=null;return{setReversed:function(X){if(_e!==X){const ce=e.get("EXT_clip_control");X?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),_e=X;const he=N;N=null,this.setClear(he)}},getReversed:function(){return _e},setTest:function(X){X?q(n.DEPTH_TEST):V(n.DEPTH_TEST)},setMask:function(X){z!==X&&!D&&(n.depthMask(X),z=X)},setFunc:function(X){if(_e&&(X=ZS[X]),Z!==X){switch(X){case Jc:n.depthFunc(n.NEVER);break;case Qc:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case tl:n.depthFunc(n.EQUAL);break;case nl:n.depthFunc(n.GEQUAL);break;case il:n.depthFunc(n.GREATER);break;case rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=X}},setLocked:function(X){D=X},setClear:function(X){N!==X&&(_e&&(X=1-X),n.clearDepth(X),N=X)},reset:function(){D=!1,z=null,Z=null,N=null,_e=!1}}}function r(){let D=!1,_e=null,z=null,Z=null,N=null,X=null,ce=null,he=null,We=null;return{setTest:function(Ge){D||(Ge?q(n.STENCIL_TEST):V(n.STENCIL_TEST))},setMask:function(Ge){_e!==Ge&&!D&&(n.stencilMask(Ge),_e=Ge)},setFunc:function(Ge,it,Tt){(z!==Ge||Z!==it||N!==Tt)&&(n.stencilFunc(Ge,it,Tt),z=Ge,Z=it,N=Tt)},setOp:function(Ge,it,Tt){(X!==Ge||ce!==it||he!==Tt)&&(n.stencilOp(Ge,it,Tt),X=Ge,ce=it,he=Tt)},setLocked:function(Ge){D=Ge},setClear:function(Ge){We!==Ge&&(n.clearStencil(Ge),We=Ge)},reset:function(){D=!1,_e=null,z=null,Z=null,N=null,X=null,ce=null,he=null,We=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let d={},u={},h=new WeakMap,p=[],m=null,_=!1,x=null,f=null,M=null,b=null,T=null,w=null,y=null,R=new Pe(0,0,0),L=0,g=!1,v=null,P=null,I=null,B=null,H=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,le=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=le>=1):j.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=le>=2);let re=null,ue={};const Me=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),Oe=new St().fromArray(Me),Ve=new St().fromArray(De);function xe(D,_e,z,Z){const N=new Uint8Array(4),X=n.createTexture();n.bindTexture(D,X),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<z;ce++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,N):n.texImage2D(_e+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,N);return X}const W={};W[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(n.DEPTH_TEST),a.setFunc(is),ve(!1),Se(sd),q(n.CULL_FACE),we(xi);function q(D){d[D]!==!0&&(n.enable(D),d[D]=!0)}function V(D){d[D]!==!1&&(n.disable(D),d[D]=!1)}function ee(D,_e){return u[D]!==_e?(n.bindFramebuffer(D,_e),u[D]=_e,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_e),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function $(D,_e){let z=p,Z=!1;if(D){z=h.get(_e),z===void 0&&(z=[],h.set(_e,z));const N=D.textures;if(z.length!==N.length||z[0]!==n.COLOR_ATTACHMENT0){for(let X=0,ce=N.length;X<ce;X++)z[X]=n.COLOR_ATTACHMENT0+X;z.length=N.length,Z=!0}}else z[0]!==n.BACK&&(z[0]=n.BACK,Z=!0);Z&&n.drawBuffers(z)}function se(D){return m!==D?(n.useProgram(D),m=D,!0):!1}const Le={[er]:n.FUNC_ADD,[N0]:n.FUNC_SUBTRACT,[U0]:n.FUNC_REVERSE_SUBTRACT};Le[O0]=n.MIN,Le[F0]=n.MAX;const ae={[B0]:n.ZERO,[z0]:n.ONE,[k0]:n.SRC_COLOR,[Kc]:n.SRC_ALPHA,[Y0]:n.SRC_ALPHA_SATURATE,[W0]:n.DST_COLOR,[H0]:n.DST_ALPHA,[G0]:n.ONE_MINUS_SRC_COLOR,[Zc]:n.ONE_MINUS_SRC_ALPHA,[X0]:n.ONE_MINUS_DST_COLOR,[V0]:n.ONE_MINUS_DST_ALPHA,[q0]:n.CONSTANT_COLOR,[$0]:n.ONE_MINUS_CONSTANT_COLOR,[j0]:n.CONSTANT_ALPHA,[K0]:n.ONE_MINUS_CONSTANT_ALPHA};function we(D,_e,z,Z,N,X,ce,he,We,Ge){if(D===xi){_===!0&&(V(n.BLEND),_=!1);return}if(_===!1&&(q(n.BLEND),_=!0),D!==I0){if(D!==x||Ge!==g){if((f!==er||T!==er)&&(n.blendEquation(n.FUNC_ADD),f=er,T=er),Ge)switch(D){case Yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.ONE,n.ONE);break;case ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case od:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:bt("WebGLState: Invalid blending: ",D);break}else switch(D){case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ad:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case od:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",D);break}M=null,b=null,w=null,y=null,R.set(0,0,0),L=0,x=D,g=Ge}return}N=N||_e,X=X||z,ce=ce||Z,(_e!==f||N!==T)&&(n.blendEquationSeparate(Le[_e],Le[N]),f=_e,T=N),(z!==M||Z!==b||X!==w||ce!==y)&&(n.blendFuncSeparate(ae[z],ae[Z],ae[X],ae[ce]),M=z,b=Z,w=X,y=ce),(he.equals(R)===!1||We!==L)&&(n.blendColor(he.r,he.g,he.b,We),R.copy(he),L=We),x=D,g=!1}function C(D,_e){D.side===In?V(n.CULL_FACE):q(n.CULL_FACE);let z=D.side===Kt;_e&&(z=!z),ve(z),D.blending===Yr&&D.transparent===!1?we(xi):we(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const Z=D.stencilWrite;o.setTest(Z),Z&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):V(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function Se(D){D!==L0?(q(n.CULL_FACE),D!==P&&(D===sd?n.cullFace(n.BACK):D===D0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):V(n.CULL_FACE),P=D}function Ie(D){D!==I&&(K&&n.lineWidth(D),I=D)}function de(D,_e,z){D?(q(n.POLYGON_OFFSET_FILL),(B!==_e||H!==z)&&(n.polygonOffset(_e,z),B=_e,H=z)):V(n.POLYGON_OFFSET_FILL)}function je(D){D?q(n.SCISSOR_TEST):V(n.SCISSOR_TEST)}function ye(D){D===void 0&&(D=n.TEXTURE0+U-1),re!==D&&(n.activeTexture(D),re=D)}function te(D,_e,z){z===void 0&&(re===null?z=n.TEXTURE0+U-1:z=re);let Z=ue[z];Z===void 0&&(Z={type:void 0,texture:void 0},ue[z]=Z),(Z.type!==D||Z.texture!==_e)&&(re!==z&&(n.activeTexture(z),re=z),n.bindTexture(D,_e||W[D]),Z.type=D,Z.texture=_e)}function A(){const D=ue[re];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function ne(){try{n.texSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function ie(){try{n.texSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function me(){try{n.texStorage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Ne(){try{n.texStorage3D(...arguments)}catch(D){D("WebGLState:",D)}}function Ae(){try{n.texImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function oe(){try{n.texImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function fe(D){Oe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Oe.copy(D))}function Fe(D){Ve.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ve.copy(D))}function Ue(D,_e){let z=l.get(_e);z===void 0&&(z=new WeakMap,l.set(_e,z));let Z=z.get(D);Z===void 0&&(Z=n.getUniformBlockIndex(_e,D.name),z.set(D,Z))}function Ee(D,_e){const Z=l.get(_e).get(D);c.get(_e)!==Z&&(n.uniformBlockBinding(_e,Z,D.__bindingPointIndex),c.set(_e,Z))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},re=null,ue={},u={},h=new WeakMap,p=[],m=null,_=!1,x=null,f=null,M=null,b=null,T=null,w=null,y=null,R=new Pe(0,0,0),L=0,g=!1,v=null,P=null,I=null,B=null,H=null,Oe.set(0,0,n.canvas.width,n.canvas.height),Ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:q,disable:V,bindFramebuffer:ee,drawBuffers:$,useProgram:se,setBlending:we,setMaterial:C,setFlipSided:ve,setCullFace:Se,setLineWidth:Ie,setPolygonOffset:de,setScissorTest:je,activeTexture:ye,bindTexture:te,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:Ae,texImage3D:oe,updateUBOMapping:Ue,uniformBlockBinding:Ee,texStorage2D:me,texStorage3D:Ne,texSubImage2D:ne,texSubImage3D:ie,compressedTexSubImage2D:Y,compressedTexSubImage3D:ge,scissor:fe,viewport:Fe,reset:ke}}function QS(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,d=new WeakMap;let u;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return p?new OffscreenCanvas(A,S):na("canvas")}function _(A,S,O){let ne=1;const ie=te(A);if((ie.width>O||ie.height>O)&&(ne=O/Math.max(ie.width,ie.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(ne*ie.width),ge=Math.floor(ne*ie.height);u===void 0&&(u=m(Y,ge));const me=S?m(Y,ge):u;return me.width=Y,me.height=ge,me.getContext("2d").drawImage(A,0,0,Y,ge),Ye("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Y+"x"+ge+")."),me}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function x(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,S,O,ne,ie=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=S;if(S===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),S===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){const ge=ie?uo:st.getTransfer(ne);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=ge===ct?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function T(A,S){let O;return A?S===null||S===or||S===Qs?O=n.DEPTH24_STENCIL8:S===Vn?O=n.DEPTH32F_STENCIL8:S===Js&&(O=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===or||S===Qs?O=n.DEPTH_COMPONENT24:S===Vn?O=n.DEPTH_COMPONENT32F:S===Js&&(O=n.DEPTH_COMPONENT16),O}function w(A,S){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==fn&&A.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function y(A){const S=A.target;S.removeEventListener("dispose",y),L(S),S.isVideoTexture&&d.delete(S)}function R(A){const S=A.target;S.removeEventListener("dispose",R),v(S)}function L(A){const S=i.get(A);if(S.__webglInit===void 0)return;const O=A.source,ne=h.get(O);if(ne){const ie=ne[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&g(A),Object.keys(ne).length===0&&h.delete(O)}i.remove(A)}function g(A){const S=i.get(A);n.deleteTexture(S.__webglTexture);const O=A.source,ne=h.get(O);delete ne[S.__cacheKey],a.memory.textures--}function v(A){const S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let ie=0;ie<S.__webglFramebuffer[ne].length;ie++)n.deleteFramebuffer(S.__webglFramebuffer[ne][ie]);else n.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[ne]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=A.textures;for(let ne=0,ie=O.length;ne<ie;ne++){const Y=i.get(O[ne]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(O[ne])}i.remove(A)}let P=0;function I(){P=0}function B(){const A=P;return A>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function H(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function U(A,S){const O=i.get(A);if(A.isVideoTexture&&je(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const ne=A.image;if(ne===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,A,S);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+S)}function K(A,S){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){W(O,A,S);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+S)}function le(A,S){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){W(O,A,S);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+S)}function j(A,S){const O=i.get(A);if(A.version>0&&O.__version!==A.version){q(O,A,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+S)}const re={[Ut]:n.REPEAT,[Wt]:n.CLAMP_TO_EDGE,[ol]:n.MIRRORED_REPEAT},ue={[fn]:n.NEAREST,[sm]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[jo]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},Me={[lm]:n.NEVER,[mm]:n.ALWAYS,[um]:n.LESS,[$h]:n.LEQUAL,[dm]:n.EQUAL,[pm]:n.GEQUAL,[fm]:n.GREATER,[hm]:n.NOTEQUAL};function De(A,S){if(S.type===Vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ln||S.magFilter===jo||S.magFilter===Sa||S.magFilter===Li||S.minFilter===ln||S.minFilter===jo||S.minFilter===Sa||S.minFilter===Li)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,re[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,re[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,re[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ue[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ue[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==Sa&&S.minFilter!==Li||S.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Oe(A,S){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",y));const ne=S.source;let ie=h.get(ne);ie===void 0&&(ie={},h.set(ne,ie));const Y=H(S);if(Y!==A.__cacheKey){ie[Y]===void 0&&(ie[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ie[Y].usedTimes++;const ge=ie[A.__cacheKey];ge!==void 0&&(ie[A.__cacheKey].usedTimes--,ge.usedTimes===0&&g(S)),A.__cacheKey=Y,A.__webglTexture=ie[Y].texture}return O}function Ve(A,S,O){return Math.floor(Math.floor(A/O)/S)}function xe(A,S,O,ne){const Y=A.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,O,ne,S.data);else{Y.sort((oe,fe)=>oe.start-fe.start);let ge=0;for(let oe=1;oe<Y.length;oe++){const fe=Y[ge],Fe=Y[oe],Ue=fe.start+fe.count,Ee=Ve(Fe.start,S.width,4),ke=Ve(fe.start,S.width,4);Fe.start<=Ue+1&&Ee===ke&&Ve(Fe.start+Fe.count-1,S.width,4)===Ee?fe.count=Math.max(fe.count,Fe.start+Fe.count-fe.start):(++ge,Y[ge]=Fe)}Y.length=ge+1;const me=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let oe=0,fe=Y.length;oe<fe;oe++){const Fe=Y[oe],Ue=Math.floor(Fe.start/4),Ee=Math.ceil(Fe.count/4),ke=Ue%S.width,D=Math.floor(Ue/S.width),_e=Ee,z=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,ke,D,_e,z,O,ne,S.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function W(A,S,O){let ne=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=n.TEXTURE_3D);const ie=Oe(A,S),Y=S.source;t.bindTexture(ne,A.__webglTexture,n.TEXTURE0+O);const ge=i.get(Y);if(Y.version!==ge.__version||ie===!0){t.activeTexture(n.TEXTURE0+O);const me=st.getPrimaries(st.workingColorSpace),Ne=S.colorSpace===di?null:st.getPrimaries(S.colorSpace),Ae=S.colorSpace===di||me===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let oe=_(S.image,!1,r.maxTextureSize);oe=ye(S,oe);const fe=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type);let Ue=b(S.internalFormat,fe,Fe,S.colorSpace,S.isVideoTexture);De(ne,S);let Ee;const ke=S.mipmaps,D=S.isVideoTexture!==!0,_e=ge.__version===void 0||ie===!0,z=Y.dataReady,Z=w(S,oe);if(S.isDepthTexture)Ue=T(S.format===ta,S.type),_e&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ue,oe.width,oe.height,0,fe,Fe,null));else if(S.isDataTexture)if(ke.length>0){D&&_e&&t.texStorage2D(n.TEXTURE_2D,Z,Ue,ke[0].width,ke[0].height);for(let N=0,X=ke.length;N<X;N++)Ee=ke[N],D?z&&t.texSubImage2D(n.TEXTURE_2D,N,0,0,Ee.width,Ee.height,fe,Fe,Ee.data):t.texImage2D(n.TEXTURE_2D,N,Ue,Ee.width,Ee.height,0,fe,Fe,Ee.data);S.generateMipmaps=!1}else D?(_e&&t.texStorage2D(n.TEXTURE_2D,Z,Ue,oe.width,oe.height),z&&xe(S,oe,fe,Fe)):t.texImage2D(n.TEXTURE_2D,0,Ue,oe.width,oe.height,0,fe,Fe,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Z,Ue,ke[0].width,ke[0].height,oe.depth);for(let N=0,X=ke.length;N<X;N++)if(Ee=ke[N],S.format!==On)if(fe!==null)if(D){if(z)if(S.layerUpdates.size>0){const ce=Vd(Ee.width,Ee.height,S.format,S.type);for(const he of S.layerUpdates){const We=Ee.data.subarray(he*ce/Ee.data.BYTES_PER_ELEMENT,(he+1)*ce/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,N,0,0,he,Ee.width,Ee.height,1,fe,We)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,N,0,0,0,Ee.width,Ee.height,oe.depth,fe,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,N,Ue,Ee.width,Ee.height,oe.depth,0,Ee.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,N,0,0,0,Ee.width,Ee.height,oe.depth,fe,Fe,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,N,Ue,Ee.width,Ee.height,oe.depth,0,fe,Fe,Ee.data)}else{D&&_e&&t.texStorage2D(n.TEXTURE_2D,Z,Ue,ke[0].width,ke[0].height);for(let N=0,X=ke.length;N<X;N++)Ee=ke[N],S.format!==On?fe!==null?D?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,N,0,0,Ee.width,Ee.height,fe,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,N,Ue,Ee.width,Ee.height,0,Ee.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?z&&t.texSubImage2D(n.TEXTURE_2D,N,0,0,Ee.width,Ee.height,fe,Fe,Ee.data):t.texImage2D(n.TEXTURE_2D,N,Ue,Ee.width,Ee.height,0,fe,Fe,Ee.data)}else if(S.isDataArrayTexture)if(D){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Z,Ue,oe.width,oe.height,oe.depth),z)if(S.layerUpdates.size>0){const N=Vd(oe.width,oe.height,S.format,S.type);for(const X of S.layerUpdates){const ce=oe.data.subarray(X*N/oe.data.BYTES_PER_ELEMENT,(X+1)*N/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,X,oe.width,oe.height,1,fe,Fe,ce)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,fe,Fe,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,fe,Fe,oe.data);else if(S.isData3DTexture)D?(_e&&t.texStorage3D(n.TEXTURE_3D,Z,Ue,oe.width,oe.height,oe.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,fe,Fe,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,fe,Fe,oe.data);else if(S.isFramebufferTexture){if(_e)if(D)t.texStorage2D(n.TEXTURE_2D,Z,Ue,oe.width,oe.height);else{let N=oe.width,X=oe.height;for(let ce=0;ce<Z;ce++)t.texImage2D(n.TEXTURE_2D,ce,Ue,N,X,0,fe,Fe,null),N>>=1,X>>=1}}else if(ke.length>0){if(D&&_e){const N=te(ke[0]);t.texStorage2D(n.TEXTURE_2D,Z,Ue,N.width,N.height)}for(let N=0,X=ke.length;N<X;N++)Ee=ke[N],D?z&&t.texSubImage2D(n.TEXTURE_2D,N,0,0,fe,Fe,Ee):t.texImage2D(n.TEXTURE_2D,N,Ue,fe,Fe,Ee);S.generateMipmaps=!1}else if(D){if(_e){const N=te(oe);t.texStorage2D(n.TEXTURE_2D,Z,Ue,N.width,N.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Fe,oe)}else t.texImage2D(n.TEXTURE_2D,0,Ue,fe,Fe,oe);x(S)&&f(ne),ge.__version=Y.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function q(A,S,O){if(S.image.length!==6)return;const ne=Oe(A,S),ie=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);const Y=i.get(ie);if(ie.version!==Y.__version||ne===!0){t.activeTexture(n.TEXTURE0+O);const ge=st.getPrimaries(st.workingColorSpace),me=S.colorSpace===di?null:st.getPrimaries(S.colorSpace),Ne=S.colorSpace===di||ge===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,fe=[];for(let X=0;X<6;X++)!Ae&&!oe?fe[X]=_(S.image[X],!0,r.maxCubemapSize):fe[X]=oe?S.image[X].image:S.image[X],fe[X]=ye(S,fe[X]);const Fe=fe[0],Ue=s.convert(S.format,S.colorSpace),Ee=s.convert(S.type),ke=b(S.internalFormat,Ue,Ee,S.colorSpace),D=S.isVideoTexture!==!0,_e=Y.__version===void 0||ne===!0,z=ie.dataReady;let Z=w(S,Fe);De(n.TEXTURE_CUBE_MAP,S);let N;if(Ae){D&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Z,ke,Fe.width,Fe.height);for(let X=0;X<6;X++){N=fe[X].mipmaps;for(let ce=0;ce<N.length;ce++){const he=N[ce];S.format!==On?Ue!==null?D?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce,0,0,he.width,he.height,Ue,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce,ke,he.width,he.height,0,he.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce,0,0,he.width,he.height,Ue,Ee,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce,ke,he.width,he.height,0,Ue,Ee,he.data)}}}else{if(N=S.mipmaps,D&&_e){N.length>0&&Z++;const X=te(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Z,ke,X.width,X.height)}for(let X=0;X<6;X++)if(oe){D?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,fe[X].width,fe[X].height,Ue,Ee,fe[X].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ke,fe[X].width,fe[X].height,0,Ue,Ee,fe[X].data);for(let ce=0;ce<N.length;ce++){const We=N[ce].image[X].image;D?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce+1,0,0,We.width,We.height,Ue,Ee,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce+1,ke,We.width,We.height,0,Ue,Ee,We.data)}}else{D?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ue,Ee,fe[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ke,Ue,Ee,fe[X]);for(let ce=0;ce<N.length;ce++){const he=N[ce];D?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce+1,0,0,Ue,Ee,he.image[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ce+1,ke,Ue,Ee,he.image[X])}}}x(S)&&f(n.TEXTURE_CUBE_MAP),Y.__version=ie.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function V(A,S,O,ne,ie,Y){const ge=s.convert(O.format,O.colorSpace),me=s.convert(O.type),Ne=b(O.internalFormat,ge,me,O.colorSpace),Ae=i.get(S),oe=i.get(O);if(oe.__renderTarget=S,!Ae.__hasExternalTextures){const fe=Math.max(1,S.width>>Y),Fe=Math.max(1,S.height>>Y);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Y,Ne,fe,Fe,S.depth,0,ge,me,null):t.texImage2D(ie,Y,Ne,fe,Fe,0,ge,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),de(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ie,oe.__webglTexture,0,Ie(S)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ie,oe.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(A,S,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){const ne=S.depthTexture,ie=ne&&ne.isDepthTexture?ne.type:null,Y=T(S.stencilBuffer,ie),ge=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=Ie(S);de(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,Y,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,A)}else{const ne=S.textures;for(let ie=0;ie<ne.length;ie++){const Y=ne[ie],ge=s.convert(Y.format,Y.colorSpace),me=s.convert(Y.type),Ne=b(Y.internalFormat,ge,me,Y.colorSpace),Ae=Ie(S);O&&de(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Ne,S.width,S.height):de(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,Ne,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(S.depthTexture);ne.__renderTarget=S,(!ne.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);const ie=ne.__webglTexture,Y=Ie(S);if(S.depthTexture.format===ea)de(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(S.depthTexture.format===ta)de(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function se(A){const S=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const ne=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){const ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",ie)};ne.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=ne}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const ne=A.texture.mipmaps;ne&&ne.length>0?$(S.__webglFramebuffer[0],A):$(S.__webglFramebuffer,A)}else if(O){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=n.createRenderbuffer(),ee(S.__webglDepthbuffer[ne],A,!1);else{const ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Y)}}else{const ne=A.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ee(S.__webglDepthbuffer,A,!1);else{const ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(A,S,O){const ne=i.get(A);S!==void 0&&V(ne.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&se(A)}function ae(A){const S=A.texture,O=i.get(A),ne=i.get(S);A.addEventListener("dispose",R);const ie=A.textures,Y=A.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=S.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[me]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)O.__webglFramebuffer[me][Ne]=n.createFramebuffer()}else O.__webglFramebuffer[me]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)O.__webglFramebuffer[me]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ge)for(let me=0,Ne=ie.length;me<Ne;me++){const Ae=i.get(ie[me]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){const Ne=ie[me];O.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[me]);const Ae=s.convert(Ne.format,Ne.colorSpace),oe=s.convert(Ne.type),fe=b(Ne.internalFormat,Ae,oe,Ne.colorSpace,A.isXRRenderTarget===!0),Fe=Ie(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,fe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,O.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),De(n.TEXTURE_CUBE_MAP,S);for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)V(O.__webglFramebuffer[me][Ne],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne);else V(O.__webglFramebuffer[me],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);x(S)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let me=0,Ne=ie.length;me<Ne;me++){const Ae=ie[me],oe=i.get(Ae);let fe=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,oe.__webglTexture),De(fe,Ae),V(O.__webglFramebuffer,A,Ae,n.COLOR_ATTACHMENT0+me,fe,0),x(Ae)&&f(fe)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(me=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,ne.__webglTexture),De(me,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)V(O.__webglFramebuffer[Ne],A,S,n.COLOR_ATTACHMENT0,me,Ne);else V(O.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,me,0);x(S)&&f(me),t.unbindTexture()}A.depthBuffer&&se(A)}function we(A){const S=A.textures;for(let O=0,ne=S.length;O<ne;O++){const ie=S[O];if(x(ie)){const Y=M(A),ge=i.get(ie).__webglTexture;t.bindTexture(Y,ge),f(Y),t.unbindTexture()}}}const C=[],ve=[];function Se(A){if(A.samples>0){if(de(A)===!1){const S=A.textures,O=A.width,ne=A.height;let ie=n.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(A),me=S.length>1;if(me)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);const Ne=A.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ae]);const oe=i.get(S[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,O,ne,0,0,O,ne,ie,n.NEAREST),c===!0&&(C.length=0,ve.length=0,C.push(n.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.resolveDepthBuffer===!1&&(C.push(Y),ve.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,C))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ae]);const oe=i.get(S[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ie(A){return Math.min(r.maxSamples,A.samples)}function de(A){const S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function je(A){const S=a.render.frame;d.get(A)!==S&&(d.set(A,S),A.update())}function ye(A,S){const O=A.colorSpace,ne=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==as&&O!==di&&(st.getTransfer(O)===ct?(ne!==On||ie!==Jn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",O)),S}function te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=K,this.setTexture3D=le,this.setTextureCube=j,this.rebindTextures=Le,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=V,this.useMultisampledRTT=de}function eM(n,e){function t(i,r=di){let s;const a=st.getTransfer(r);if(i===Jn)return n.UNSIGNED_BYTE;if(i===ou)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hh)return n.BYTE;if(i===Vh)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===au)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===ms)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===qh)return n.RGB;if(i===On)return n.RGBA;if(i===ea)return n.DEPTH_COMPONENT;if(i===ta)return n.DEPTH_STENCIL;if(i===lu)return n.RED;if(i===uu)return n.RED_INTEGER;if(i===du)return n.RG;if(i===fu)return n.RG_INTEGER;if(i===hu)return n.RGBA_INTEGER;if(i===to||i===no||i===io||i===ro)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===ll||i===ul||i===dl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===hl||i===pl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fl||i===hl)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ml||i===xl||i===gl||i===_l||i===vl||i===Sl||i===Ml||i===bl||i===yl||i===El||i===Tl||i===Al||i===wl||i===Cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ml)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_l)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ml)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Pl||i===Ll)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Rl)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dl||i===Il||i===Nl||i===Ul)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Dl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`;class iM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new op(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qn({vertexShader:tM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rM extends xs{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",x=new iM,f={},M=t.getContextAttributes();let b=null,T=null;const w=[],y=[],R=new $e;let L=null;const g=new xn;g.viewport=new St;const v=new xn;v.viewport=new St;const P=[g,v],I=new bx;let B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let q=w[W];return q===void 0&&(q=new xc,w[W]=q),q.getTargetRaySpace()},this.getControllerGrip=function(W){let q=w[W];return q===void 0&&(q=new xc,w[W]=q),q.getGripSpace()},this.getHand=function(W){let q=w[W];return q===void 0&&(q=new xc,w[W]=q),q.getHandSpace()};function U(W){const q=y.indexOf(W.inputSource);if(q===-1)return;const V=w[q];V!==void 0&&(V.update(W.inputSource,W.frame,l||a),V.dispatchEvent({type:W.type,data:W.inputSource}))}function K(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",le);for(let W=0;W<w.length;W++){const q=y[W];q!==null&&(y[W]=null,w[W].disconnect(q))}B=null,H=null,x.reset();for(const W in f)delete f[W];e.setRenderTarget(b),p=null,h=null,u=null,r=null,T=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",K),r.addEventListener("inputsourceschange",le),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,ee=null,$=null;M.depth&&($=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=M.stencil?ta:ea,ee=M.stencil?Qs:or);const se={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(se),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new cr(h.textureWidth,h.textureHeight,{format:On,type:Jn,depthTexture:new ap(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const V={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,V),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new cr(p.framebufferWidth,p.framebufferHeight,{format:On,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function le(W){for(let q=0;q<W.removed.length;q++){const V=W.removed[q],ee=y.indexOf(V);ee>=0&&(y[ee]=null,w[ee].disconnect(V))}for(let q=0;q<W.added.length;q++){const V=W.added[q];let ee=y.indexOf(V);if(ee===-1){for(let se=0;se<w.length;se++)if(se>=y.length){y.push(V),ee=se;break}else if(y[se]===null){y[se]=V,ee=se;break}if(ee===-1)break}const $=w[ee];$&&$.connect(V)}}const j=new G,re=new G;function ue(W,q,V){j.setFromMatrixPosition(q.matrixWorld),re.setFromMatrixPosition(V.matrixWorld);const ee=j.distanceTo(re),$=q.projectionMatrix.elements,se=V.projectionMatrix.elements,Le=$[14]/($[10]-1),ae=$[14]/($[10]+1),we=($[9]+1)/$[5],C=($[9]-1)/$[5],ve=($[8]-1)/$[0],Se=(se[8]+1)/se[0],Ie=Le*ve,de=Le*Se,je=ee/(-ve+Se),ye=je*-ve;if(q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ye),W.translateZ(je),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),$[10]===-1)W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const te=Le+je,A=ae+je,S=Ie-ye,O=de+(ee-ye),ne=we*ae/A*te,ie=C*ae/A*te;W.projectionMatrix.makePerspective(S,O,ne,ie,te,A),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Me(W,q){q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let q=W.near,V=W.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(V=x.depthFar)),I.near=v.near=g.near=q,I.far=v.far=g.far=V,(B!==I.near||H!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,H=I.far),I.layers.mask=W.layers.mask|6,g.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;const ee=W.parent,$=I.cameras;Me(I,ee);for(let se=0;se<$.length;se++)Me($[se],ee);$.length===2?ue(I,g,v):I.projectionMatrix.copy(g.projectionMatrix),De(W,I,ee)};function De(W,q,V){V===null?W.matrix.copy(q.matrixWorld):(W.matrix.copy(V.matrixWorld),W.matrix.invert(),W.matrix.multiply(q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ra*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(W){c=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(W){return f[W]};let Oe=null;function Ve(W,q){if(d=q.getViewerPose(l||a),m=q,d!==null){const V=d.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let ee=!1;V.length!==I.cameras.length&&(I.cameras.length=0,ee=!0);for(let ae=0;ae<V.length;ae++){const we=V[ae];let C=null;if(p!==null)C=p.getViewport(we);else{const Se=u.getViewSubImage(h,we);C=Se.viewport,ae===0&&(e.setRenderTargetTextures(T,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(T))}let ve=P[ae];ve===void 0&&(ve=new xn,ve.layers.enable(ae),ve.viewport=new St,P[ae]=ve),ve.matrix.fromArray(we.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(we.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(C.x,C.y,C.width,C.height),ae===0&&(I.matrix.copy(ve.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ee===!0&&I.cameras.push(ve)}const $=r.enabledFeatures;if($&&$.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const ae=u.getDepthInformation(V[0]);ae&&ae.isValid&&ae.texture&&x.init(ae,r.renderState)}if($&&$.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let ae=0;ae<V.length;ae++){const we=V[ae].camera;if(we){let C=f[we];C||(C=new op,f[we]=C);const ve=u.getCameraImage(we);C.sourceTexture=ve}}}}for(let V=0;V<w.length;V++){const ee=y[V],$=w[V];ee!==null&&$!==void 0&&$.update(ee,q,l||a)}Oe&&Oe(W,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),m=null}const xe=new up;xe.setAnimationLoop(Ve),this.setAnimationLoop=function(W){Oe=W},this.dispose=function(){}}}const Yi=new An,sM=new ft;function aM(n,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function i(x,f){f.color.getRGB(x.fogColor.value,tp(n)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function r(x,f,M,b,T){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(x,f):f.isMeshToonMaterial?(s(x,f),u(x,f)):f.isMeshPhongMaterial?(s(x,f),d(x,f)):f.isMeshStandardMaterial?(s(x,f),h(x,f),f.isMeshPhysicalMaterial&&p(x,f,T)):f.isMeshMatcapMaterial?(s(x,f),m(x,f)):f.isMeshDepthMaterial?s(x,f):f.isMeshDistanceMaterial?(s(x,f),_(x,f)):f.isMeshNormalMaterial?s(x,f):f.isLineBasicMaterial?(a(x,f),f.isLineDashedMaterial&&o(x,f)):f.isPointsMaterial?c(x,f,M,b):f.isSpriteMaterial?l(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Kt&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Kt&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);const M=e.get(f),b=M.envMap,T=M.envMapRotation;b&&(x.envMap.value=b,Yi.copy(T),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),x.envMapRotation.value.setFromMatrix4(sM.makeRotationFromEuler(Yi)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function a(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function o(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,M,b){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*M,x.scale.value=b*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function l(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function d(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function u(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function h(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function p(x,f,M){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,f){f.matcap&&(x.matcap.value=f.matcap)}function _(x,f){const M=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function oM(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){const T=b.program;i.uniformBlockBinding(M,T)}function l(M,b){let T=r[M.id];T===void 0&&(m(M),T=d(M),r[M.id]=T,M.addEventListener("dispose",x));const w=b.program;i.updateUBOMapping(M,w);const y=e.render.frame;s[M.id]!==y&&(h(M),s[M.id]=y)}function d(M){const b=u();M.__bindingPointIndex=b;const T=n.createBuffer(),w=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,T),T}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const b=r[M.id],T=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let y=0,R=T.length;y<R;y++){const L=Array.isArray(T[y])?T[y]:[T[y]];for(let g=0,v=L.length;g<v;g++){const P=L[g];if(p(P,y,g,w)===!0){const I=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let U=0;U<B.length;U++){const K=B[U],le=_(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,I+H,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,H),H+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,b,T,w){const y=M.value,R=b+"_"+T;if(w[R]===void 0)return typeof y=="number"||typeof y=="boolean"?w[R]=y:w[R]=y.clone(),!0;{const L=w[R];if(typeof y=="number"||typeof y=="boolean"){if(L!==y)return w[R]=y,!0}else if(L.equals(y)===!1)return L.copy(y),!0}return!1}function m(M){const b=M.uniforms;let T=0;const w=16;for(let R=0,L=b.length;R<L;R++){const g=Array.isArray(b[R])?b[R]:[b[R]];for(let v=0,P=g.length;v<P;v++){const I=g[v],B=Array.isArray(I.value)?I.value:[I.value];for(let H=0,U=B.length;H<U;H++){const K=B[H],le=_(K),j=T%w,re=j%le.boundary,ue=j+re;T+=re,ue!==0&&w-ue<le.storage&&(T+=w-ue),I.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=T,T+=le.storage}}}const y=T%w;return y>0&&(T+=w-y),M.__size=T,M.__cache={},this}function _(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ye("WebGLRenderer: Unsupported uniform value type.",M),b}function x(M){const b=M.target;b.removeEventListener("dispose",x);const T=a.indexOf(b.__bindingPointIndex);a.splice(T,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:f}}const cM=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let ai=null;function lM(){return ai===null&&(ai=new rp(cM,32,32,du,ms),ai.minFilter=ln,ai.magFilter=ln,ai.wrapS=Wt,ai.wrapT=Wt,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}class uM{constructor(e={}){const{canvas:t=xm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const m=new Set([hu,fu,uu]),_=new Set([Jn,or,Js,Qs,ou,cu]),x=new Uint32Array(4),f=new Int32Array(4);let M=null,b=null;const T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1;this._outputColorSpace=Ot;let L=0,g=0,v=null,P=-1,I=null;const B=new St,H=new St;let U=null;const K=new Pe(0);let le=0,j=t.width,re=t.height,ue=1,Me=null,De=null;const Oe=new St(0,0,j,re),Ve=new St(0,0,j,re);let xe=!1;const W=new _u;let q=!1,V=!1;const ee=new ft,$=new G,se=new St,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function we(){return v===null?ue:1}let C=i;function ve(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${su}`),t.addEventListener("webglcontextlost",N,!1),t.addEventListener("webglcontextrestored",X,!1),t.addEventListener("webglcontextcreationerror",ce,!1),C===null){const F="webgl2";if(C=ve(F,E),C===null)throw ve(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw E("WebGLRenderer: "+E.message),E}let Se,Ie,de,je,ye,te,A,S,O,ne,ie,Y,ge,me,Ne,Ae,oe,fe,Fe,Ue,Ee,ke,D,_e;function z(){Se=new _v(C),Se.init(),ke=new eM(C,Se),Ie=new lv(C,Se,e,ke),de=new JS(C,Se),Ie.reversedDepthBuffer&&h&&de.buffers.depth.setReversed(!0),je=new Mv(C),ye=new zS,te=new QS(C,Se,de,ye,Ie,ke,je),A=new dv(y),S=new gv(y),O=new Tx(C),D=new ov(C,O),ne=new vv(C,O,je,D),ie=new yv(C,ne,O,je),Fe=new bv(C,Ie,te),Ae=new uv(ye),Y=new BS(y,A,S,Se,Ie,D,Ae),ge=new aM(y,ye),me=new GS,Ne=new qS(Se),fe=new av(y,A,S,de,ie,p,c),oe=new KS(y,ie,Ie),_e=new oM(C,je,Ie,de),Ue=new cv(C,Se,je),Ee=new Sv(C,Se,je),je.programs=Y.programs,y.capabilities=Ie,y.extensions=Se,y.properties=ye,y.renderLists=me,y.shadowMap=oe,y.state=de,y.info=je}z();const Z=new rM(y,C);this.xr=Z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=Se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(E){E!==void 0&&(ue=E,this.setSize(j,re,!1))},this.getSize=function(E){return E.set(j,re)},this.setSize=function(E,F,J=!0){if(Z.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}j=E,re=F,t.width=Math.floor(E*ue),t.height=Math.floor(F*ue),J===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(j*ue,re*ue).floor()},this.setDrawingBufferSize=function(E,F,J){j=E,re=F,ue=J,t.width=Math.floor(E*J),t.height=Math.floor(F*J),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(B)},this.getViewport=function(E){return E.copy(Oe)},this.setViewport=function(E,F,J,Q){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,F,J,Q),de.viewport(B.copy(Oe).multiplyScalar(ue).round())},this.getScissor=function(E){return E.copy(Ve)},this.setScissor=function(E,F,J,Q){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,F,J,Q),de.scissor(H.copy(Ve).multiplyScalar(ue).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){de.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Me=E},this.setTransparentSort=function(E){De=E},this.getClearColor=function(E){return E.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,J=!0){let Q=0;if(E){let k=!1;if(v!==null){const pe=v.texture.format;k=m.has(pe)}if(k){const pe=v.texture.type,Te=_.has(pe),Re=fe.getClearColor(),Ce=fe.getClearAlpha(),He=Re.r,Xe=Re.g,Be=Re.b;Te?(x[0]=He,x[1]=Xe,x[2]=Be,x[3]=Ce,C.clearBufferuiv(C.COLOR,0,x)):(f[0]=He,f[1]=Xe,f[2]=Be,f[3]=Ce,C.clearBufferiv(C.COLOR,0,f))}else Q|=C.COLOR_BUFFER_BIT}F&&(Q|=C.DEPTH_BUFFER_BIT),J&&(Q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",N,!1),t.removeEventListener("webglcontextrestored",X,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),fe.dispose(),me.dispose(),Ne.dispose(),ye.dispose(),A.dispose(),S.dispose(),ie.dispose(),D.dispose(),_e.dispose(),Y.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",xa),Z.removeEventListener("sessionend",ga),hn.stop()};function N(E){E.preventDefault(),fd("WebGLRenderer: Context Lost."),R=!0}function X(){fd("WebGLRenderer: Context Restored."),R=!1;const E=je.autoReset,F=oe.enabled,J=oe.autoUpdate,Q=oe.needsUpdate,k=oe.type;z(),je.autoReset=E,oe.enabled=F,oe.autoUpdate=J,oe.needsUpdate=Q,oe.type=k}function ce(E){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){const F=E.target;F.removeEventListener("dispose",he),We(F)}function We(E){Ge(E),ye.remove(E)}function Ge(E){const F=ye.get(E).programs;F!==void 0&&(F.forEach(function(J){Y.releaseProgram(J)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,J,Q,k,pe){F===null&&(F=Le);const Te=k.isMesh&&k.matrixWorld.determinant()<0,Re=T0(E,F,J,Q,k);de.setMaterial(Q,Te);let Ce=J.index,He=1;if(Q.wireframe===!0){if(Ce=ne.getWireframeAttribute(J),Ce===void 0)return;He=2}const Xe=J.drawRange,Be=J.attributes.position;let Qe=Xe.start*He,ot=(Xe.start+Xe.count)*He;pe!==null&&(Qe=Math.max(Qe,pe.start*He),ot=Math.min(ot,(pe.start+pe.count)*He)),Ce!==null?(Qe=Math.max(Qe,0),ot=Math.min(ot,Ce.count)):Be!=null&&(Qe=Math.max(Qe,0),ot=Math.min(ot,Be.count));const _t=ot-Qe;if(_t<0||_t===1/0)return;D.setup(k,Q,Re,J,Ce);let vt,lt=Ue;if(Ce!==null&&(vt=O.get(Ce),lt=Ee,lt.setIndex(vt)),k.isMesh)Q.wireframe===!0?(de.setLineWidth(Q.wireframeLinewidth*we()),lt.setMode(C.LINES)):lt.setMode(C.TRIANGLES);else if(k.isLine){let ze=Q.linewidth;ze===void 0&&(ze=1),de.setLineWidth(ze*we()),k.isLineSegments?lt.setMode(C.LINES):k.isLineLoop?lt.setMode(C.LINE_LOOP):lt.setMode(C.LINE_STRIP)}else k.isPoints?lt.setMode(C.POINTS):k.isSprite&&lt.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ia("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))lt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ze=k._multiDrawStarts,xt=k._multiDrawCounts,rt=k._multiDrawCount,nn=Ce?O.get(Ce).bytesPerElement:1,_r=ye.get(Q).currentProgram.getUniforms();for(let rn=0;rn<rt;rn++)_r.setValue(C,"_gl_DrawID",rn),lt.render(ze[rn]/nn,xt[rn])}else if(k.isInstancedMesh)lt.renderInstances(Qe,_t,k.count);else if(J.isInstancedBufferGeometry){const ze=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,xt=Math.min(J.instanceCount,ze);lt.renderInstances(Qe,_t,xt)}else lt.render(Qe,_t)};function it(E,F,J){E.transparent===!0&&E.side===In&&E.forceSinglePass===!1?(E.side=Kt,E.needsUpdate=!0,va(E,F,J),E.side=vi,E.needsUpdate=!0,va(E,F,J),E.side=In):va(E,F,J)}this.compile=function(E,F,J=null){J===null&&(J=E),b=Ne.get(J),b.init(F),w.push(b),J.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),E!==J&&E.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights();const Q=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const pe=k.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){const Re=pe[Te];it(Re,J,k),Q.add(Re)}else it(pe,J,k),Q.add(pe)}),b=w.pop(),Q},this.compileAsync=function(E,F,J=null){const Q=this.compile(E,F,J);return new Promise(k=>{function pe(){if(Q.forEach(function(Te){ye.get(Te).currentProgram.isReady()&&Q.delete(Te)}),Q.size===0){k(E);return}setTimeout(pe,10)}Se.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Tt=null;function zi(E){Tt&&Tt(E)}function xa(){hn.stop()}function ga(){hn.start()}const hn=new up;hn.setAnimationLoop(zi),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(E){Tt=E,Z.setAnimationLoop(E),E===null?hn.stop():hn.start()},Z.addEventListener("sessionstart",xa),Z.addEventListener("sessionend",ga),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,F,v),b=Ne.get(E,w.length),b.init(F),w.push(b),ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),W.setFromProjectionMatrix(ee,Wn,F.reversedDepth),V=this.localClippingEnabled,q=Ae.init(this.clippingPlanes,V),M=me.get(E,T.length),M.init(),T.push(M),Z.enabled===!0&&Z.isPresenting===!0){const pe=y.xr.getDepthSensingMesh();pe!==null&&bi(pe,F,-1/0,y.sortObjects)}bi(E,F,0,y.sortObjects),M.finish(),y.sortObjects===!0&&M.sort(Me,De),ae=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ae&&fe.addToRenderList(M,E),this.info.render.frame++,q===!0&&Ae.beginShadows();const J=b.state.shadowsArray;oe.render(J,E,F),q===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=M.opaque,k=M.transmissive;if(b.setupLights(),F.isArrayCamera){const pe=F.cameras;if(k.length>0)for(let Te=0,Re=pe.length;Te<Re;Te++){const Ce=pe[Te];td(Q,k,E,Ce)}ae&&fe.render(E);for(let Te=0,Re=pe.length;Te<Re;Te++){const Ce=pe[Te];ed(M,E,Ce,Ce.viewport)}}else k.length>0&&td(Q,k,E,F),ae&&fe.render(E),ed(M,E,F);v!==null&&g===0&&(te.updateMultisampleRenderTarget(v),te.updateRenderTargetMipmap(v)),E.isScene===!0&&E.onAfterRender(y,E,F),D.resetDefaultState(),P=-1,I=null,w.pop(),w.length>0?(b=w[w.length-1],q===!0&&Ae.setGlobalState(y.clippingPlanes,b.state.camera)):b=null,T.pop(),T.length>0?M=T[T.length-1]:M=null};function bi(E,F,J,Q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||W.intersectsSprite(E)){Q&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ee);const Te=ie.update(E),Re=E.material;Re.visible&&M.push(E,Te,Re,J,se.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||W.intersectsObject(E))){const Te=ie.update(E),Re=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),se.copy(Te.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(ee)),Array.isArray(Re)){const Ce=Te.groups;for(let He=0,Xe=Ce.length;He<Xe;He++){const Be=Ce[He],Qe=Re[Be.materialIndex];Qe&&Qe.visible&&M.push(E,Te,Qe,J,se.z,Be)}}else Re.visible&&M.push(E,Te,Re,J,se.z,null)}}const pe=E.children;for(let Te=0,Re=pe.length;Te<Re;Te++)bi(pe[Te],F,J,Q)}function ed(E,F,J,Q){const{opaque:k,transmissive:pe,transparent:Te}=E;b.setupLightsView(J),q===!0&&Ae.setGlobalState(y.clippingPlanes,J),Q&&de.viewport(B.copy(Q)),k.length>0&&_a(k,F,J),pe.length>0&&_a(pe,F,J),Te.length>0&&_a(Te,F,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function td(E,F,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[Q.id]===void 0&&(b.state.transmissionRenderTarget[Q.id]=new cr(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?ms:Jn,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const pe=b.state.transmissionRenderTarget[Q.id],Te=Q.viewport||B;pe.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);const Re=y.getRenderTarget(),Ce=y.getActiveCubeFace(),He=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(K),le=y.getClearAlpha(),le<1&&y.setClearColor(16777215,.5),y.clear(),ae&&fe.render(J);const Xe=y.toneMapping;y.toneMapping=Ii;const Be=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),q===!0&&Ae.setGlobalState(y.clippingPlanes,Q),_a(E,J,Q),te.updateMultisampleRenderTarget(pe),te.updateRenderTargetMipmap(pe),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ot=0,_t=F.length;ot<_t;ot++){const vt=F[ot],{object:lt,geometry:ze,material:xt,group:rt}=vt;if(xt.side===In&&lt.layers.test(Q.layers)){const nn=xt.side;xt.side=Kt,xt.needsUpdate=!0,nd(lt,J,Q,ze,xt,rt),xt.side=nn,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(te.updateMultisampleRenderTarget(pe),te.updateRenderTargetMipmap(pe))}y.setRenderTarget(Re,Ce,He),y.setClearColor(K,le),Be!==void 0&&(Q.viewport=Be),y.toneMapping=Xe}function _a(E,F,J){const Q=F.isScene===!0?F.overrideMaterial:null;for(let k=0,pe=E.length;k<pe;k++){const Te=E[k],{object:Re,geometry:Ce,group:He}=Te;let Xe=Te.material;Xe.allowOverride===!0&&Q!==null&&(Xe=Q),Re.layers.test(J.layers)&&nd(Re,F,J,Ce,Xe,He)}}function nd(E,F,J,Q,k,pe){E.onBeforeRender(y,F,J,Q,k,pe),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,F,J,Q,E,pe),k.transparent===!0&&k.side===In&&k.forceSinglePass===!1?(k.side=Kt,k.needsUpdate=!0,y.renderBufferDirect(J,F,Q,k,E,pe),k.side=vi,k.needsUpdate=!0,y.renderBufferDirect(J,F,Q,k,E,pe),k.side=In):y.renderBufferDirect(J,F,Q,k,E,pe),E.onAfterRender(y,F,J,Q,k,pe)}function va(E,F,J){F.isScene!==!0&&(F=Le);const Q=ye.get(E),k=b.state.lights,pe=b.state.shadowsArray,Te=k.state.version,Re=Y.getParameters(E,k.state,pe,F,J),Ce=Y.getProgramCacheKey(Re);let He=Q.programs;Q.environment=E.isMeshStandardMaterial?F.environment:null,Q.fog=F.fog,Q.envMap=(E.isMeshStandardMaterial?S:A).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",he),He=new Map,Q.programs=He);let Xe=He.get(Ce);if(Xe!==void 0){if(Q.currentProgram===Xe&&Q.lightsStateVersion===Te)return rd(E,Re),Xe}else Re.uniforms=Y.getUniforms(E),E.onBeforeCompile(Re,y),Xe=Y.acquireProgram(Re,Ce),He.set(Ce,Xe),Q.uniforms=Re.uniforms;const Be=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=Ae.uniform),rd(E,Re),Q.needsLights=w0(E),Q.lightsStateVersion=Te,Q.needsLights&&(Be.ambientLightColor.value=k.state.ambient,Be.lightProbe.value=k.state.probe,Be.directionalLights.value=k.state.directional,Be.directionalLightShadows.value=k.state.directionalShadow,Be.spotLights.value=k.state.spot,Be.spotLightShadows.value=k.state.spotShadow,Be.rectAreaLights.value=k.state.rectArea,Be.ltc_1.value=k.state.rectAreaLTC1,Be.ltc_2.value=k.state.rectAreaLTC2,Be.pointLights.value=k.state.point,Be.pointLightShadows.value=k.state.pointShadow,Be.hemisphereLights.value=k.state.hemi,Be.directionalShadowMap.value=k.state.directionalShadowMap,Be.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Be.spotShadowMap.value=k.state.spotShadowMap,Be.spotLightMatrix.value=k.state.spotLightMatrix,Be.spotLightMap.value=k.state.spotLightMap,Be.pointShadowMap.value=k.state.pointShadowMap,Be.pointShadowMatrix.value=k.state.pointShadowMatrix),Q.currentProgram=Xe,Q.uniformsList=null,Xe}function id(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=so.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function rd(E,F){const J=ye.get(E);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function T0(E,F,J,Q,k){F.isScene!==!0&&(F=Le),te.resetTextureUnits();const pe=F.fog,Te=Q.isMeshStandardMaterial?F.environment:null,Re=v===null?y.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:as,Ce=(Q.isMeshStandardMaterial?S:A).get(Q.envMap||Te),He=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Xe=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Be=!!J.morphAttributes.position,Qe=!!J.morphAttributes.normal,ot=!!J.morphAttributes.color;let _t=Ii;Q.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(_t=y.toneMapping);const vt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,lt=vt!==void 0?vt.length:0,ze=ye.get(Q),xt=b.state.lights;if(q===!0&&(V===!0||E!==I)){const Yt=E===I&&Q.id===P;Ae.setState(Q,E,Yt)}let rt=!1;Q.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==xt.state.version||ze.outputColorSpace!==Re||k.isBatchedMesh&&ze.batching===!1||!k.isBatchedMesh&&ze.batching===!0||k.isBatchedMesh&&ze.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ze.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ze.instancing===!1||!k.isInstancedMesh&&ze.instancing===!0||k.isSkinnedMesh&&ze.skinning===!1||!k.isSkinnedMesh&&ze.skinning===!0||k.isInstancedMesh&&ze.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ze.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ze.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ze.instancingMorph===!1&&k.morphTexture!==null||ze.envMap!==Ce||Q.fog===!0&&ze.fog!==pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Ae.numPlanes||ze.numIntersection!==Ae.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==Xe||ze.morphTargets!==Be||ze.morphNormals!==Qe||ze.morphColors!==ot||ze.toneMapping!==_t||ze.morphTargetsCount!==lt)&&(rt=!0):(rt=!0,ze.__version=Q.version);let nn=ze.currentProgram;rt===!0&&(nn=va(Q,F,k));let _r=!1,rn=!1,Ms=!1;const gt=nn.getUniforms(),Zt=ze.uniforms;if(de.useProgram(nn.program)&&(_r=!0,rn=!0,Ms=!0),Q.id!==P&&(P=Q.id,rn=!0),_r||I!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(C,"projectionMatrix",E.projectionMatrix),gt.setValue(C,"viewMatrix",E.matrixWorldInverse);const Jt=gt.map.cameraPosition;Jt!==void 0&&Jt.setValue(C,$.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&gt.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&gt.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,rn=!0,Ms=!0)}if(k.isSkinnedMesh){gt.setOptional(C,k,"bindMatrix"),gt.setOptional(C,k,"bindMatrixInverse");const Yt=k.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),gt.setValue(C,"boneTexture",Yt.boneTexture,te))}k.isBatchedMesh&&(gt.setOptional(C,k,"batchingTexture"),gt.setValue(C,"batchingTexture",k._matricesTexture,te),gt.setOptional(C,k,"batchingIdTexture"),gt.setValue(C,"batchingIdTexture",k._indirectTexture,te),gt.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&gt.setValue(C,"batchingColorTexture",k._colorsTexture,te));const pn=J.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Fe.update(k,J,nn),(rn||ze.receiveShadow!==k.receiveShadow)&&(ze.receiveShadow=k.receiveShadow,gt.setValue(C,"receiveShadow",k.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Zt.envMap.value=Ce,Zt.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&F.environment!==null&&(Zt.envMapIntensity.value=F.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=lM()),rn&&(gt.setValue(C,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&A0(Zt,Ms),pe&&Q.fog===!0&&ge.refreshFogUniforms(Zt,pe),ge.refreshMaterialUniforms(Zt,Q,ue,re,b.state.transmissionRenderTarget[E.id]),so.upload(C,id(ze),Zt,te)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(so.upload(C,id(ze),Zt,te),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&gt.setValue(C,"center",k.center),gt.setValue(C,"modelViewMatrix",k.modelViewMatrix),gt.setValue(C,"normalMatrix",k.normalMatrix),gt.setValue(C,"modelMatrix",k.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Yt=Q.uniformsGroups;for(let Jt=0,$o=Yt.length;Jt<$o;Jt++){const ki=Yt[Jt];_e.update(ki,nn),_e.bind(ki,nn)}}return nn}function A0(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function w0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return g},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(E,F,J){const Q=ye.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ye.get(E.texture).__webglTexture=F,ye.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const J=ye.get(E);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0};const C0=C.createFramebuffer();this.setRenderTarget=function(E,F=0,J=0){v=E,L=F,g=J;let Q=!0,k=null,pe=!1,Te=!1;if(E){const Ce=ye.get(E);if(Ce.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(C.FRAMEBUFFER,null),Q=!1;else if(Ce.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(Ce.__hasExternalTextures)te.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Be=E.depthTexture;if(Ce.__boundDepthTexture!==Be){if(Be!==null&&ye.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}const He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Te=!0);const Xe=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?k=Xe[F][J]:k=Xe[F],pe=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?k=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[J]:k=Xe,B.copy(E.viewport),H.copy(E.scissor),U=E.scissorTest}else B.copy(Oe).multiplyScalar(ue).floor(),H.copy(Ve).multiplyScalar(ue).floor(),U=xe;if(J!==0&&(k=C0),de.bindFramebuffer(C.FRAMEBUFFER,k)&&Q&&de.drawBuffers(E,k),de.viewport(B),de.scissor(H),de.setScissorTest(U),pe){const Ce=ye.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ce.__webglTexture,J)}else if(Te){const Ce=F;for(let He=0;He<E.textures.length;He++){const Xe=ye.get(E.textures[He]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+He,Xe.__webglTexture,J,Ce)}}else if(E!==null&&J!==0){const Ce=ye.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ce.__webglTexture,J)}P=-1},this.readRenderTargetPixels=function(E,F,J,Q,k,pe,Te,Re=0){if(!(E&&E.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){de.bindFramebuffer(C.FRAMEBUFFER,Ce);try{const He=E.textures[Re],Xe=He.format,Be=He.type;if(!Ie.textureFormatReadable(Xe)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Be)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Q&&J>=0&&J<=E.height-k&&(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Re),C.readPixels(F,J,Q,k,ke.convert(Xe),ke.convert(Be),pe))}finally{const He=v!==null?ye.get(v).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,F,J,Q,k,pe,Te,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce)if(F>=0&&F<=E.width-Q&&J>=0&&J<=E.height-k){de.bindFramebuffer(C.FRAMEBUFFER,Ce);const He=E.textures[Re],Xe=He.format,Be=He.type;if(!Ie.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.bufferData(C.PIXEL_PACK_BUFFER,pe.byteLength,C.STREAM_READ),E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Re),C.readPixels(F,J,Q,k,ke.convert(Xe),ke.convert(Be),0);const ot=v!==null?ye.get(v).__webglFramebuffer:null;de.bindFramebuffer(C.FRAMEBUFFER,ot);const _t=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await gm(C,_t,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,pe),C.deleteBuffer(Qe),C.deleteSync(_t),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,J=0){const Q=Math.pow(2,-J),k=Math.floor(E.image.width*Q),pe=Math.floor(E.image.height*Q),Te=F!==null?F.x:0,Re=F!==null?F.y:0;te.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,J,0,0,Te,Re,k,pe),de.unbindTexture()};const R0=C.createFramebuffer(),P0=C.createFramebuffer();this.copyTextureToTexture=function(E,F,J=null,Q=null,k=0,pe=null){pe===null&&(k!==0?(ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=k,k=0):pe=0);let Te,Re,Ce,He,Xe,Be,Qe,ot,_t;const vt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(J!==null)Te=J.max.x-J.min.x,Re=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,He=J.min.x,Xe=J.min.y,Be=J.isBox3?J.min.z:0;else{const pn=Math.pow(2,-k);Te=Math.floor(vt.width*pn),Re=Math.floor(vt.height*pn),E.isDataArrayTexture?Ce=vt.depth:E.isData3DTexture?Ce=Math.floor(vt.depth*pn):Ce=1,He=0,Xe=0,Be=0}Q!==null?(Qe=Q.x,ot=Q.y,_t=Q.z):(Qe=0,ot=0,_t=0);const lt=ke.convert(F.format),ze=ke.convert(F.type);let xt;F.isData3DTexture?(te.setTexture3D(F,0),xt=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(te.setTexture2DArray(F,0),xt=C.TEXTURE_2D_ARRAY):(te.setTexture2D(F,0),xt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const rt=C.getParameter(C.UNPACK_ROW_LENGTH),nn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),_r=C.getParameter(C.UNPACK_SKIP_PIXELS),rn=C.getParameter(C.UNPACK_SKIP_ROWS),Ms=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,vt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,vt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,He),C.pixelStorei(C.UNPACK_SKIP_ROWS,Xe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Be);const gt=E.isDataArrayTexture||E.isData3DTexture,Zt=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const pn=ye.get(E),Yt=ye.get(F),Jt=ye.get(pn.__renderTarget),$o=ye.get(Yt.__renderTarget);de.bindFramebuffer(C.READ_FRAMEBUFFER,Jt.__webglFramebuffer),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,$o.__webglFramebuffer);for(let ki=0;ki<Ce;ki++)gt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,k,Be+ki),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(F).__webglTexture,pe,_t+ki)),C.blitFramebuffer(He,Xe,Te,Re,Qe,ot,Te,Re,C.DEPTH_BUFFER_BIT,C.NEAREST);de.bindFramebuffer(C.READ_FRAMEBUFFER,null),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||ye.has(E)){const pn=ye.get(E),Yt=ye.get(F);de.bindFramebuffer(C.READ_FRAMEBUFFER,R0),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,P0);for(let Jt=0;Jt<Ce;Jt++)gt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pn.__webglTexture,k,Be+Jt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pn.__webglTexture,k),Zt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,pe,_t+Jt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yt.__webglTexture,pe),k!==0?C.blitFramebuffer(He,Xe,Te,Re,Qe,ot,Te,Re,C.COLOR_BUFFER_BIT,C.NEAREST):Zt?C.copyTexSubImage3D(xt,pe,Qe,ot,_t+Jt,He,Xe,Te,Re):C.copyTexSubImage2D(xt,pe,Qe,ot,He,Xe,Te,Re);de.bindFramebuffer(C.READ_FRAMEBUFFER,null),de.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Zt?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(xt,pe,Qe,ot,_t,Te,Re,Ce,lt,ze,vt.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(xt,pe,Qe,ot,_t,Te,Re,Ce,lt,vt.data):C.texSubImage3D(xt,pe,Qe,ot,_t,Te,Re,Ce,lt,ze,vt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,pe,Qe,ot,Te,Re,lt,ze,vt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,pe,Qe,ot,vt.width,vt.height,lt,vt.data):C.texSubImage2D(C.TEXTURE_2D,pe,Qe,ot,Te,Re,lt,ze,vt);C.pixelStorei(C.UNPACK_ROW_LENGTH,rt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,nn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,_r),C.pixelStorei(C.UNPACK_SKIP_ROWS,rn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ms),pe===0&&F.generateMipmaps&&C.generateMipmap(xt),de.unbindTexture()},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){L=0,g=0,v=null,de.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}function lr(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,c=new Et;let l=0;for(let d=0;d<n.length;++d){const u=n[d];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,d),l+=p}}if(t){let d=0;const u=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+d);d+=n[h].attributes.position.count}c.setIndex(u)}for(const d in s){const u=pf(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<u;++h){const p=[];for(let _=0;_<a[d].length;++_)p.push(a[d][_][h]);const m=pf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(m)}}return c}function pf(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const d=n[l];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}const a=new e(s),o=new Ct(a,t,i);let c=0;for(let l=0;l<n.length;++l){const d=n[l];if(d.isInterleavedBufferAttribute){const u=c/t;for(let h=0,p=d.count;h<p;h++)for(let m=0;m<t;m++){const _=d.getComponent(h,m);o.setComponent(h+u,m,_)}}else a.set(d.array,c);c+=d.count*t}return r!==void 0&&(o.gpuType=r),o}const mf=15329774,qi=12567500,dM=8081331,fM=2765640,hM=6054250,pM=1708576,Si=Object.freeze({classic:Object.freeze({id:"classic",name:"经典 TCL",body:"#E9E9EE",skirt:"#BFC3CC",accent:"#7B4FB3",accentEmissive:"#000000",accentEmissiveIntensity:0,decal:null}),nightpurple:Object.freeze({id:"nightpurple",name:"夜行紫",body:"#3B2A5C",skirt:"#BFC3CC",accent:"#9A6BE0",accentEmissive:"#DDE8FF",accentEmissiveIntensity:.22,decal:null}),lights:Object.freeze({id:"lights",name:"灯光节",body:"#1F2A44",skirt:"#BFC3CC",accent:"#FFC94A",accentEmissive:"#000000",accentEmissiveIntensity:0,decal:"lights",stripeFrom:"#FFC94A",stripeTo:"#F08A24",dots:"#FFC94A",decalEmissiveIntensity:.4}),retro:Object.freeze({id:"retro",name:"复古奶油红",body:"#EADBC4",skirt:"#BFC3CC",accent:"#C9A23A",accentEmissive:"#000000",accentEmissiveIntensity:0,decal:"retro",lower:"#7A2E3A",pinstripe:"#C9A23A",decalEmissiveIntensity:0})}),mM=Object.freeze(Object.keys(Si)),xM=14543103,gM=.5,Qt=22,Nt=2.4,_M=51;function mp(n){return n>=0?1:-1}function Ur(n,e={}){return new Kn({color:n,roughness:.72,metalness:.18,...e})}function xp(n,e,t,i,r,s){const a=new mt(n,e,t);return a.translate(i,r,s),a}function Or(n,e,t,i){const r=n.map(([o,c,l,d,u,h])=>xp(o,c,l,d,u,h)),s=lr(r,!1);r.forEach(o=>o.dispose());const a=new ht(s,e);return a.name=t,a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function vM(){const n=new un;n.name="tram";const e=Ur(mf),t=Ur(qi,{metalness:.28}),i=Ur(dM,{metalness:.08,roughness:.55}),r=Ur(fM,{metalness:.4,roughness:.25,transparent:!0,opacity:.88}),s=Ur(hM,{metalness:.35,roughness:.6}),a=Ur(pM),o=1.6,c=[-7.5,-4.5,-1.5,1.5,4.5,7.5],l=[-6,0,6],d=[-7.2,0,7.2],u=3.2,h=3.08,p=[[Nt-.08,2.15,Qt-.6,0,1.82,0],[Nt-.2,1.9,o,0,1.7,Qt/2-.15],[Nt-.2,1.9,o,0,1.7,-10.85]],m=[[Nt,.45,Qt,0,.55,0],[Nt-.3,.16,Qt-1.2,0,2.98,0],[.16,.7,.16,0,h+.35,u],[.12,.12,1.6,0,h+.78,u]],_=[[.95,.38,.08,0,2.85,Qt/2+.62],[.55,.08,Qt-1.6,0,3.1,0],[1.4,.06,.12,0,h+.88,u]];for(const ae of l)_.push([.06,2,.12,Nt/2+.01,1.7,ae-.85],[.06,2,.12,Nt/2+.01,1.7,ae+.85],[.06,2,.12,-1.21,1.7,ae-.85],[.06,2,.12,-1.21,1.7,ae+.85]);const x=[[Nt-.7,1.15,.12,0,2.05,Qt/2+.66]];for(const ae of c)x.push([.08,.95,2.2,Nt/2-.02,2.05,ae],[.08,.95,2.2,-1.18,2.05,ae]);const f=[];for(const ae of d)f.push([Nt+.15,.35,2.2,0,.28,ae],[.28,.55,.55,Nt/2-.15,.28,ae-.6],[.28,.55,.55,Nt/2-.15,.28,ae+.6],[.28,.55,.55,-1.05,.28,ae-.6],[.28,.55,.55,-1.05,.28,ae+.6]);const M=[[.82,.26,.06,0,2.85,Qt/2+.68]],b=p.length+m.length+_.length+x.length+f.length+M.length;Or(p,e,"tram-body",n),Or(m,t,"tram-gray",n),Or(_,i,"tram-purple",n),Or(x,r,"tram-windows",n),Or(f,s,"tram-under",n),Or(M,a,"tram-screen",n);let T=0;n.traverse(ae=>{ae.isMesh&&(T+=1)});const w=new Kn({color:16777215,vertexColors:!0,roughness:.5,metalness:.1,emissive:16756800,emissiveIntensity:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),y=(Nt-.08)/2,R=Qt/2-.15+o/2,L=Qt-.6;function g(ae,we,C,ve,Se,Ie,de,je=de){const ye=xp(ae,we,C,ve,Se,Ie),te=ye.getAttribute("position"),A=new Pe(de),S=new Pe(je),O=new Pe,ne=new Float32Array(te.count*3);for(let ie=0;ie<te.count;ie+=1){const Y=Xn.clamp(.5-te.getZ(ie)/Qt,0,1);O.copy(A).lerp(S,Y),ne[ie*3]=O.r,ne[ie*3+1]=O.g,ne[ie*3+2]=O.b}return ye.setAttribute("color",new Ct(ne,3)),ye}function v(ae,we){const C=lr(ae,!1);ae.forEach(Se=>Se.dispose());const ve=new ht(C,w);return ve.name=we,ve.visible=!1,ve.castShadow=!1,ve.receiveShadow=!0,n.add(ve),ve}const P=Si.lights,I=[];for(const ae of[-1,1]){I.push(g(.02,.13,L,ae*(y+.012),1.32,0,P.stripeFrom,P.stripeTo));for(const we of c)for(const C of[-.75,0,.75])I.push(g(.025,.07,.07,ae*(y+.015),1.5,we+C,P.dots))}for(const ae of[-1,1])I.push(g(Nt-.22,.13,.02,0,1.32,ae*(R+.012),P.stripeFrom,P.stripeTo));const B=Si.retro,H=[];for(const ae of[-1,1])H.push(g(.02,.6,L,ae*(y+.012),1.06,0,B.lower)),H.push(g(.02,.44,Qt-.1,ae*(Nt/2+.012),.55,0,B.lower)),H.push(g(.026,.045,L,ae*(y+.016),1.4,0,B.pinstripe));for(const ae of[-1,1])H.push(g(Nt-.22,.6,.02,0,1.06,ae*(R+.012),B.lower)),H.push(g(Nt-.2,.045,.026,0,1.4,ae*(R+.016),B.pinstripe));const U={lights:v(I,"tram-livery-decal-lights"),retro:v(H,"tram-livery-decal-retro")},K=[-6.3,-2.1,2.1,6.3],j=K.length*2*2;function re(ae,we){const C=ae.getAttribute("position").count,ve=new Pe(we),Se=new Float32Array(C*3);for(let Ie=0;Ie<C;Ie+=1)Se[Ie*3]=ve.r,Se[Ie*3+1]=ve.g,Se[Ie*3+2]=ve.b;return ae.setAttribute("color",new Ct(Se,3)),ae}const ue=re(new mt(.055,1.72,.56),mf),Me=re(new mt(.008,1.58,.012),qi);Me.translate(.032,0,0);const De=re(new mt(.009,.13,.018),qi);De.translate(.034,.02,-.17);const Oe=re(new mt(.009,.13,.018),qi);Oe.translate(.034,.02,.17);const Ve=re(new mt(.008,1.58,.012),qi);Ve.translate(-.032,0,0);const xe=re(new mt(.009,.13,.018),qi);xe.translate(-.034,.02,-.17);const W=re(new mt(.009,.13,.018),qi);W.translate(-.034,.02,.17);const q=lr([ue,Me,De,Oe,Ve,xe,W],!1);ue.dispose(),Me.dispose(),De.dispose(),Oe.dispose(),Ve.dispose(),xe.dispose(),W.dispose();const V=new Kn({color:16777215,vertexColors:!0,roughness:.48,metalness:.22,emissive:0,emissiveIntensity:.35}),ee=new $r(q,V,j);ee.name="tram-animated-doors",ee.frustumCulled=!1,ee.castShadow=!0,ee.receiveShadow=!0;const $=new pt,se=[];for(const ae of[-1,1])for(const we of K)for(const C of[-1,1])se.push({side:ae,centerZ:we,leaf:C});function Le(ae,we=1,C=!1){const ve=Xn.clamp(ae,0,1);se.forEach((Se,Ie)=>{const de=Se.side===we?ve:0,je=Math.min(1,de/.2)*.1,ye=Math.max(0,(de-.2)/.8)*.38;$.position.set(Se.side*(Nt/2+.025+je),1.7,Se.centerZ+Se.leaf*(.29+ye)),$.scale.set(1,1,1),$.rotation.set(0,0,0),$.updateMatrix(),ee.setMatrixAt(Ie,$.matrix)}),ee.instanceMatrix.needsUpdate=!0,V.emissive.set(C?16756768:0)}return Le(0,1,!1),n.add(ee),n.userData.setDoorAnimation=Le,n.userData.liveryMaterials={body:e,skirt:t,accent:i,window:r,door:V,decal:w},n.userData.liveryDecals=U,n.userData.livery="classic",n.userData.time="dusk",n.userData.doorPanelCount=j,n.userData.sourcePartCount=b,n.userData.meshCount=T,n.userData.doorMeshCount=1,n.position.set(0,0,0),n}function gp(n,e="classic"){const t=Si[e]??Si.classic,i=n?.userData?.liveryMaterials;if(!i)return null;i.body.color.set(t.body),i.skirt.color.set(t.skirt),i.accent.color.set(t.accent),i.accent.emissive.set(t.accentEmissive),i.accent.emissiveIntensity=t.accentEmissiveIntensity,i.door.color.set(t.id==="classic"?16777215:t.body),i.decal.emissiveIntensity=t.decalEmissiveIntensity??0;const r=n.userData.liveryDecals??{};for(const[s,a]of Object.entries(r))a.visible=t.decal===s;return n.userData.livery=t.id,t}function _p(n,e="dusk"){const t=n?.userData?.liveryMaterials;if(!t)return null;const i=e==="night";return t.window.emissive.set(i?xM:0),t.window.emissiveIntensity=i?gM:1,n.userData.time=i?"night":"dusk",n.userData.time}function SM(n){let e=0;const t=new Set(Object.values(n?.userData?.liveryDecals??{}));return n?.traverse(i=>{i.isMesh&&!t.has(i)&&(e+=1)}),{meshCount:n?.userData.meshCount??e,sourcePartCount:n?.userData.sourcePartCount??_M,doorMeshCount:n?.userData.doorMeshCount??0,totalMeshCount:e,childCount:n?.children.length??0,livery:n?.userData.livery??"classic",decalMeshCount:Object.keys(n?.userData.liveryDecals??{}).length,visibleDecals:Object.entries(n?.userData.liveryDecals??{}).filter(([,i])=>i.visible).map(([i])=>i)}}const MM=9080729,bM=13617340,yM=9080729,xf=8081331,EM=15391684,mo=0,ko=920,Go=mo-100,vp=Object.freeze([0,125,250,385,520,665,675,800]),tn=[{id:"charpennes",name:"Charpennes",z:0,position:0,stopTarget:0,platformLength:28,scheduledArrival:0},{id:"le-tonkin",name:"Le Tonkin",z:250,position:250,stopTarget:250,platformLength:28,scheduledArrival:55},{id:"la-doua",name:"La Doua – Gaston Berger",z:520,position:520,stopTarget:520,platformLength:28,scheduledArrival:115},{id:"croix-luizet",name:"Croix-Luizet",z:800,position:800,stopTarget:800,platformLength:28,scheduledArrival:175}];function Us(n,e={}){return new Kn({color:n,roughness:.85,metalness:.05,...e})}function en(n,e,t,i,r,s,a,o,c=!0){const l=new ht(new mt(n,e,t),i);return l.position.set(r,s,a),c&&(l.castShadow=!0,l.receiveShadow=!0),o.add(l),l}function TM(n){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");t.fillStyle="#7B4FB3",t.fillRect(0,0,e.width,e.height),t.fillStyle="#E9E9EE",t.textAlign="center",t.textBaseline="middle";const i=e.width-36;let r=48;do t.font=`bold ${r}px "Segoe UI", "PingFang SC", sans-serif`,r-=1;while(t.measureText(n).width>i&&r>22);t.fillText(n,e.width/2,e.height/2);const s=new Uo(e);return s.colorSpace=Ot,s.needsUpdate=!0,s}const AM="#9A6BE0",Xa=.6,gf=150;function wM(n){const e=new un;e.name=`station-${n.name}`,e.position.z=n.z;const t=Us(bM,{roughness:.9}),i=Us(yM,{metalness:.25,roughness:.55}),r=Us(xf,{roughness:.5}),s=Us(EM);en(3.6,.35,28,t,4.3,.18,0,e),en(.12,2.4,.12,i,5.4,1.4,-6,e),en(.12,2.4,.12,i,5.4,1.4,6,e),en(.12,2.4,.12,i,3.6,1.4,-6,e),en(.12,2.4,.12,i,3.6,1.4,6,e),en(2.2,.1,13,i,4.5,2.65,0,e),en(2,.06,.12,r,4.5,2.72,-6.4,e),en(2,.06,.12,r,4.5,2.72,6.4,e),en(.7,.12,3.2,s,5.1,.62,0,e),en(.12,.5,.12,i,5.1,.35,-1.4,e),en(.12,.5,.12,i,5.1,.35,1.4,e);const a=TM(n.name),o=new Kn({map:a,roughness:.55,metalness:.05,emissive:new Pe(AM),emissiveMap:a,emissiveIntensity:0});e.userData.signMaterial=o,e.userData.stationZ=n.z,en(.12,3.2,.12,r,5.7,1.7,-11,e);const c=new ht(new Mn(3.4,1.05),o);c.position.set(5.7,3,-11),c.rotation.y=-Math.PI/2,c.castShadow=!0,e.add(c);const l=new ht(new Mn(3.4,1.05),new Kn({color:xf,roughness:.55}));return l.position.set(5.72,3,-11),l.rotation.y=Math.PI/2,e.add(l),e}function CM(){const n=new un;n.name="track";const e=Go-20,t=ko+20,i=t-e,r=(e+t)/2,s=Us(MM,{metalness:.55,roughness:.35}),a=1.435;en(.12,.12,i,s,a/2,.12,r,n),en(.12,.12,i,s,-a/2,.12,r,n);const o=[];for(const c of tn){const l=wM(c);o.push({z:c.z,name:c.name,material:l.userData.signMaterial}),n.add(l)}return n.userData.signMaterials=o,n}function _f({distance:n=null,doorsOpen:e=!1,stopped:t=!1,sinceDeparture:i=1/0,time:r=0,motion:s=!0}={}){if(e||t&&n!=null&&Math.abs(n)<=2)return Xa;if(i<1)return Xa*(1-i);if(n==null||n<-2||n>gf)return 0;const a=1-Math.max(0,n)/gf,o=Xa*Math.min(1,a);if(!s)return o;const c=.75+.25*(.5+.5*Math.cos(r/1.5*Math.PI*2));return o*c}const $i=14,Os=14,zl=2.04,vf=.68,RM=.048,PM=.952,Fs=18.7,kl=1.736,Sf=.55,LM=.04,DM=.96;function Mf({width:n,height:e,roofHeight:t,roofInset:i,topUMin:r,topUMax:s}){if(e<=0||t<=0||t>=e||i<0||i>=n/2)throw new RangeError("Invalid facade geometry.");const a=n/2,o=e/2-t,c=1-t/e,l=r??i/n,d=s??1-i/n,u=new Et,h=new Float32Array([-a,-e/2,0,a,-e/2,0,a,o,0,-a,-e/2,0,a,o,0,-a,o,0,-a,o,0,a,o,0,a-i,e/2,0,-a,o,0,a-i,e/2,0,-a+i,e/2,0]),p=new Float32Array([0,0,1,0,1,c,0,0,1,c,0,c,0,c,1,c,d,1,0,c,d,1,l,1]);return u.setAttribute("position",new Ct(h,3)),u.setAttribute("uv",new Ct(p,2)),u.computeVertexNormals(),u.computeBoundingBox(),u.computeBoundingSphere(),u}const Ac=""+new URL("grass_trackbed_512-nxIFzZLQ.jpg",import.meta.url).href,bf=""+new URL("facade_lowpoly_1024-tRG_hPDw.png",import.meta.url).href,yf=""+new URL("foliage_lowpoly_512-DjFEgVIL.jpg",import.meta.url).href,Ef=""+new URL("snow_ground_512-DltjY07K.jpg",import.meta.url).href,Tf=""+new URL("sidewalk_snow_512-d5CAVbwW.jpg",import.meta.url).href,Af=""+new URL("facade_tall_768x1024-DgClOcui.png",import.meta.url).href,IM=""+new URL("plane_bark_512-be0zFZzO.jpg",import.meta.url).href,wf=""+new URL("canopy_snow_512-DQiKYcP8.jpg",import.meta.url).href,Cf=""+new URL("canopy_snow_edge_512x128-CKpBq9He.png",import.meta.url).href,Hr=Go-20,Ys=ko+20,oi=Ys-Hr,Ps=(Hr+Ys)/2,Rf=2,NM=1-zl/Os,UM=1-kl/Fs,Pf=1,OM=48,FM=7.4,Lf=16,Df=4.5,If=2.7,wc=2.2,Ya=13,Cc=.4,Rc=6,BM=16,zM=18,kM=32,GM=28,Nf=13946820,Uf=12170408,Of=15391684,Ff=9080729,Bf=6975094,zf=3816772,kf=7247944,Gf=12.2,Hf=10,HM=8.8,VM=-4.6,WM=4.15,Pc={clear:16777215,rain:12170182,fog:13946078,snow:12963548,heavysnow:11976914},Vf=16761466,XM=1.6,YM=16766090,qM=.35,$M=.85,jM=7304340,Wf=.12,KM=.18,Xf=Object.freeze({facade_lowpoly:Object.freeze({columns:4,rows:4}),facade_tall:Object.freeze({columns:4,rows:6}),facade_haussmann:Object.freeze({columns:4,rows:5})}),qa=Object.freeze({maxLuma:.14,minBlueBias:.04}),ZM=11.1;function JM(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Lc(n){return tn.some(e=>n>e.z-zM&&n<e.z+kM)}function zn(n,{wrapS:e,wrapT:t,repeatX:i=1,repeatY:r=1,anisotropy:s}){const a=new cp().load(n);return a.colorSpace=Ot,a.wrapS=e,a.wrapT=t,a.repeat.set(i,r),a.generateMipmaps=!0,a.minFilter=Li,a.magFilter=ln,a.anisotropy=s,a.needsUpdate=!0,a}function qt(n={}){return new Kn({roughness:.88,metalness:.04,...n})}function Pn(n,e,t,{shadows:i=!0,name:r}={}){const s=new $r(n,e,t.length);s.name=r,s.frustumCulled=!1,i&&(s.castShadow=!0,s.receiveShadow=!0);const a=new pt;return t.forEach((o,c)=>{a.position.set(o.x,o.y??0,o.z),a.rotation.set(o.rx??0,o.ry??0,o.rz??0),a.scale.set(o.sx??1,o.sy??1,o.sz??1),a.updateMatrix(),s.setMatrixAt(c,a.matrix)}),s.instanceMatrix.needsUpdate=!0,s}function QM(){const n=new mt(.16,6.3,.16);n.translate(0,3.15,0);const e=new mt(4.8,.07,.07);e.translate(2.3,4.2,0);const t=new mt(.18,.12,.18);t.translate(0,6.36,0);const i=new mi(.05,.05,.16,6);return i.translate(4.55,4.15,0),lr([n,e,t,i],!1)}function eb({renderer:n,mobile:e=!1}={}){const t=new un;t.name="scenery";const i=Math.min(16,n?.capabilities?.getMaxAnisotropy?.()||8),r=zn(Ac,{wrapS:Ut,wrapT:Ut,repeatX:3.8/Rf,repeatY:oi/Rf,anisotropy:i}),s=zn(Ac,{wrapS:Ut,wrapT:Ut,repeatX:180/8,repeatY:(oi+160)/8,anisotropy:i}),a=zn(bf,{wrapS:Wt,wrapT:Wt,anisotropy:i}),o=zn(yf,{wrapS:Ut,wrapT:Ut,repeatX:1,repeatY:1,anisotropy:i}),c=zn(Ef,{wrapS:Ut,wrapT:Ut,anisotropy:i}),l=zn(Tf,{wrapS:Ut,wrapT:Ut,anisotropy:i}),d=zn(Af,{wrapS:Wt,wrapT:Wt,anisotropy:i}),u=zn(IM,{wrapS:Ut,wrapT:Ut,repeatX:2,repeatY:3,anisotropy:i}),h=zn(wf,{wrapS:Ut,wrapT:Ut,repeatX:wc/Rc,repeatY:Ya/Rc,anisotropy:i}),p=zn(Cf,{wrapS:Ut,wrapT:Wt,repeatX:Ya/Rc,repeatY:1,anisotropy:i}),m={grass:qt({map:r,roughness:.96,color:16777215}),park:qt({map:s,roughness:.97,color:kf}),pavement:qt({color:Nf,roughness:.92}),curb:qt({color:Uf,roughness:.9}),facade:qt({map:a,roughness:.82,color:16777215,transparent:!1,depthWrite:!0}),facadeTall:qt({map:d,roughness:.82,color:16777215,transparent:!1,depthWrite:!0}),body:qt({color:Of,roughness:.92}),roof:qt({color:Ff,roughness:.7,metalness:.15}),canopySnow:qt({map:h,roughness:.92,color:16777215}),canopyEdge:qt({map:p,roughness:.9,color:16777215,alphaTest:.5,transparent:!1,depthWrite:!0,side:In}),foliage:qt({map:o,roughness:.95,color:16777215,flatShading:!0}),bark:qt({map:u,roughness:.95,color:16777215}),pole:qt({color:Bf,metalness:.35,roughness:.45}),wire:qt({color:zf,metalness:.55,roughness:.35})},_={value:0};function x(z){z.userData.snowMix=!0,z.onBeforeCompile=Z=>{Z.uniforms.snowMap={value:c},Z.uniforms.snowAmount=_,Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D snowMap;
uniform float snowAmount;`).replace("#include <map_fragment>",`#include <map_fragment>
           #ifdef USE_MAP
           vec4 snowSample = texture2D( snowMap, vMapUv );
           diffuseColor.rgb = mix( diffuseColor.rgb, snowSample.rgb * diffuse, snowAmount );
           #endif`)},z.customProgramCacheKey=()=>"scenery-snow-mix-v1"}function f(z){z.userData.sidewalkSnow=!0,z.onBeforeCompile=Z=>{Z.uniforms.sidewalkSnowMap={value:l},Z.uniforms.snowAmount=_,Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSnowWorldPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSnowWorldPos;
uniform sampler2D sidewalkSnowMap;
uniform float snowAmount;`).replace("#include <color_fragment>",`#include <color_fragment>
           vec4 sidewalkSnow = texture2D( sidewalkSnowMap, vSnowWorldPos.xz / 2.0 );
           diffuseColor.rgb = mix( diffuseColor.rgb, sidewalkSnow.rgb, snowAmount );`)},z.customProgramCacheKey=()=>"scenery-sidewalk-snow-v1"}function M(z){z.userData.canopySnow=!0,z.onBeforeCompile=Z=>{Z.uniforms.snowAmount=_,Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
uniform float snowAmount;`).replace("#include <map_fragment>",`#include <map_fragment>
           #ifdef USE_MAP
           diffuseColor.rgb = mix(vec3(0.54, 0.56, 0.60), diffuseColor.rgb, snowAmount);
           #endif`)},z.customProgramCacheKey=()=>"scenery-canopy-snow-v1"}const b={value:0};function T(z,{roofUv:Z=!1,key:N="upward",windows:X=null}={}){z.userData.upwardSnow=!0,z.userData.upwardSnowRoofUv=Z,z.onBeforeCompile=ce=>{ce.uniforms.snowAmount=_,X&&(ce.uniforms.uNight=b,ce.uniforms.uWindowGrid={value:new $e(X.columns,X.rows)},ce.uniforms.uWindowColor={value:new Pe(YM)},ce.vertexShader=ce.vertexShader.replace("#include <common>",`#include <common>
varying float vWindowSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
             #ifdef USE_INSTANCING
               // 每栋楼一个 0..96 的整数种子：在顶点里算成整数再插值，片元里 floor(+0.5) 取回，
               // 避免大数 sin 哈希放大插值误差（夜里窗户出现逐像素噪点）
               vWindowSeed = floor(fract(sin(instanceMatrix[3].x * 0.137 + instanceMatrix[3].z * 0.0713) * 437.5453) * 97.0);
             #else
               vWindowSeed = 0.0;
             #endif`),ce.fragmentShader=ce.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;
uniform vec2 uWindowGrid;
uniform vec3 uWindowColor;
varying float vWindowSeed;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
             if (uNight > 0.0) {
               vec4 glassTexel = texture2D( map, vMapUv, 3.0 ); // mip 偏置：取模糊一级的颜色做遮罩，玻璃边缘不出噪点
               float glassLuma = dot(glassTexel.rgb, vec3(0.2126, 0.7152, 0.0722));
               float glassMask = (1.0 - smoothstep(${qa.maxLuma.toFixed(3)} * 0.6, ${qa.maxLuma.toFixed(3)}, glassLuma))
                 * smoothstep(${(qa.minBlueBias*.25).toFixed(4)}, ${qa.minBlueBias.toFixed(4)}, glassTexel.b - glassTexel.r);
               vec2 windowCell = floor(vMapUv * uWindowGrid);
               float windowHash = fract(sin(dot(windowCell + vec2(floor(vWindowSeed + 0.5) * 7.0, 0.0), vec2(12.9898, 78.233))) * 43758.5453);
               float windowLit = step(${(1-qM).toFixed(3)}, windowHash);
               totalEmissiveRadiance += uWindowColor * (${$M.toFixed(3)} * glassMask * windowLit * uNight);
             }`));const he=Z?"snowMask = max(snowMask, smoothstep(0.84, 0.92, vMapUv.y));":"";ce.fragmentShader=ce.fragmentShader.replace("#include <common>",`#include <common>
uniform float snowAmount;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
           vec3 snowWorldN = inverseTransformDirection( normal, viewMatrix );
           float snowMask = smoothstep(0.28, 0.72, snowWorldN.y);
           ${he}
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 0.98), snowAmount * clamp(snowMask, 0.0, 1.0));`)},z.customProgramCacheKey=()=>`scenery-upward-snow-${N}${X?"-night-windows-v1":""}`}x(m.grass),x(m.park),f(m.pavement),T(m.foliage,{key:"foliage"}),T(m.facade,{roofUv:!0,key:"facade",windows:Xf.facade_lowpoly}),T(m.facadeTall,{roofUv:!0,key:"facade-tall",windows:Xf.facade_tall}),M(m.canopySnow);const w=new ht(new Mn(180,oi+160),m.park);w.rotation.x=-Math.PI/2,w.position.set(0,0,Ps),w.receiveShadow=!0,w.name="park-ground",t.add(w);const y=11,L=(4+y)/2,g=new mt(y,.04,oi);for(const z of[-1,1]){const Z=new ht(g,m.pavement);Z.position.set(z*L,.02,Ps),Z.receiveShadow=!0,Z.name=z<0?"street-pavement-left":"street-pavement-right",t.add(Z)}const v=new Mn(3.8,oi),P=new ht(v,m.grass);P.rotation.x=-Math.PI/2,P.position.set(0,.045,Ps),P.receiveShadow=!0,P.name="grass-trackbed",t.add(P);const I=lr([new mt(.22,.12,oi).translate(1.95,.08,0),new mt(.22,.12,oi).translate(-1.95,.08,0)],!1),B=new ht(I,m.curb);B.position.z=Ps,B.receiveShadow=!0,B.castShadow=!1,B.name="curbs",t.add(B);const H=[],U=[],K=[],le=Os*NM,j=Fs*UM,re=Hr+$i/2,ue=Math.ceil(oi/$i);for(let z=0;z<ue;z+=1){const Z=re+z*$i;for(const N of[-1,1]){const X=N*Gf,ce=-N*(Math.PI/2),he=(z+(N>0?0:1))%2===1,We=he?Fs:Os,Ge=he?j:le,it={x:X,y:We/2,z:Z,ry:ce};he?U.push(it):H.push(it);const Tt=N*(Gf+Hf/2+.04);K.push({x:Tt,y:Ge/2,z:Z,sx:Hf,sy:Ge-.04,sz:$i-.16})}}const Me=Mf({width:$i,height:Os,roofHeight:zl,roofInset:vf,topUMin:RM,topUMax:PM}),De=Mf({width:$i,height:Fs,roofHeight:kl,roofInset:Sf,topUMin:LM,topUMax:DM});t.add(Pn(Me,m.facade,H,{name:"facades"})),t.add(Pn(De,m.facadeTall,U,{name:"facades-tall"})),t.add(Pn(new mt(1,1,1),m.body,K,{name:"building-bodies"}));const Oe=JM(20261128),Ve=[],xe=[];for(const z of[-1,1])for(let Z=Hr+8;Z<Ys-6;Z+=BM){if(Lc(Z))continue;const N=Z+(Oe()-.5)*4;if(Lc(N))continue;const X=.86+Oe()*.32,ce=z*(HM+(Oe()-.5)*.6),he=Oe()*Math.PI*2;Ve.push({x:ce,y:0,z:N,ry:he,sx:X,sy:X*(.95+Oe()*.15),sz:X}),xe.push({x:ce,y:5.1*X,z:N,ry:he,sx:X,sy:X*(.9+Oe()*.2),sz:X})}const W=new mi(.28,.36,3.8,8);W.translate(0,1.9,0);const q=new Mu(2.2,0);t.add(Pn(W,m.bark,Ve,{name:"tree-trunks"})),t.add(Pn(q,m.foliage,xe,{name:"tree-crowns"}));const V=[];for(let z=Hr+6;z<=Ys-6;z+=GM)V.push({x:VM,y:0,z});t.add(Pn(QM(),m.pole,V,{name:"catenary-poles"}));const ee=new mi(.028,.028,oi,6);ee.rotateX(Math.PI/2);const $=new ht(ee,m.wire);$.position.set(0,WM,Ps),$.castShadow=!1,$.receiveShadow=!1,$.name="contact-wire",t.add($);const se=.9,Le=5.08;function ae(){const z=new mi(.04,.055,5.6,6);z.translate(0,2.8,0);const Z=new mt(se+.1,.05,.05);Z.translate(se*.5,5.45,0);const N=new mi(.022,.022,.3,6);return N.translate(se,5.28,0),lr([z,Z,N],!1)}function we(z,Z,N){const X=z>0===N?Math.PI:0,ce=N?-Math.sign(z||1):Math.sign(z||1);ve.push({x:z,y:0,z:Z,ry:X}),Se.push({x:z+ce*se,y:Le,z:Z,platform:N})}const C=e?40:32,ve=[],Se=[];for(const z of[-1,1]){const Z=z<0?C*.5:0;for(let N=Hr+12+Z;N<Ys-12;N+=C)Lc(N)||we(z*ZM,N,!1)}for(const z of tn)for(const Z of[-Lf,Lf])for(const N of[-1,1])we(N*FM,z.z+Z,!0);const Ie=ae();m.lampPole=qt({color:5327700,roughness:.82,metalness:.15}),m.lampBulb=new fi({color:16763276,toneMapped:!1}),t.add(Pn(Ie,m.lampPole,ve,{name:"street-lamps",shadows:!0})),t.add(Pn(new fa(.16,8,6),m.lampBulb,Se,{name:"street-lamp-bulbs",shadows:!1}));const de=4.9,je=new Fo(1.35,de,14,1,!0);je.translate(0,-de/2,0);{const z=je.getAttribute("position"),Z=new Float32Array(z.count*3);for(let N=0;N<z.count;N+=1){const X=Xn.clamp(-z.getY(N)/de,0,1),ce=(1-X)*(1-X)*.9+.1;Z[N*3]=ce,Z[N*3+1]=ce,Z[N*3+2]=ce}je.setAttribute("color",new Ct(Z,3))}m.lampCone=new fi({color:Vf,transparent:!0,opacity:Wf,depthWrite:!1,blending:jc,side:vi,vertexColors:!0,fog:!0,toneMapped:!1});const ye=Pn(je,m.lampCone,Se.map(z=>({x:z.x,y:z.y,z:z.z})),{name:"night-lamp-cones",shadows:!1}),te=new Pe;Se.forEach((z,Z)=>{ye.setColorAt(Z,te.setScalar(z.platform?KM/Wf:1))}),ye.instanceColor&&(ye.instanceColor.needsUpdate=!0),ye.renderOrder=2,ye.visible=!1,t.add(ye);const A=tn.map(z=>({x:Df,y:If+.008,z:z.z})),S=tn.map(z=>({x:Df-wc/2-.04,y:If+.01,z:z.z,ry:-Math.PI/2})),O=new Mn(wc,Ya);O.rotateX(-Math.PI/2);const ne=new Mn(Ya,Cc);ne.translate(0,-Cc/2,0);const ie=Pn(O,m.canopySnow,A,{name:"station-canopy-snow",shadows:!0}),Y=Pn(ne,m.canopyEdge,S,{name:"station-canopy-snow-edge",shadows:!0});ie.visible=!1,Y.visible=!1,t.add(ie),t.add(Y);const ge=new pt;function me(){const z=_.value,Z=z>.01;ie.visible=Z,Y.visible=Z,Z&&(S.forEach((N,X)=>{ge.position.set(N.x,N.y,N.z),ge.rotation.set(0,N.ry??0,0),ge.scale.set(1,z,1),ge.updateMatrix(),Y.setMatrixAt(X,ge.matrix)}),Y.instanceMatrix.needsUpdate=!0)}const Ne={facades:H.length+U.length,facadesShort:H.length,facadesTall:U.length,trees:Ve.length,poles:V.length,lamps:ve.length,anisotropy:i,sidewalkSnow:!0};let Ae="clear",oe="dusk";function fe(){if(oe==="night"){m.lampBulb.color.set(Vf).multiplyScalar(XM);return}const z={clear:1,rain:1.35,fog:1.5,snow:1.25,heavysnow:1.35}[Ae]??1,Z=Ae==="snow"||Ae==="heavysnow";m.lampBulb.color.set(Z?14477311:16763276),m.lampBulb.color.multiplyScalar(z)}function Fe(z){return oe=z==="night"?"night":"dusk",b.value=oe==="night"?1:0,ye.visible=oe==="night",Ue(),oe}function Ue(){const z=new Pe(Pc[Ae]??Pc.clear);oe==="night"&&z.multiply(new Pe(jM));const Z=new Pe(kf).multiply(z);m.grass.color.copy(z),m.park.color.copy(Z),m.facade.color.copy(z),m.facadeTall.color.copy(z),m.foliage.color.set(16777215).multiply(z),m.bark.color.copy(z),m.pavement.color.set(Nf).multiply(z),m.body.color.set(Of).multiply(z),m.roof.color.set(Ff).multiply(z),m.curb.color.set(Uf).multiply(z),m.pole.color.set(Bf).multiply(z),m.wire.color.set(zf).multiply(z),m.lampPole.color.set(5327700).multiply(z),m.canopySnow.color.copy(z),m.canopyEdge.color.copy(z),fe()}function Ee(z){return Ae=Pc[z]?z:"clear",Ue(),_.value=0,me(),Ae}function ke(z){if(Ae!=="snow"&&Ae!=="heavysnow")return;const Z=Math.max(0,z);Z!==0&&(_.value=Math.min(Pf,_.value+Z/OM),me())}function D(){return _.value}function _e(z){const Z=Number(z);return _.value=Math.max(0,Math.min(Pf,Number.isFinite(Z)?Z:0)),me(),_.value}return{group:t,setWeather:Ee,setTime:Fe,update:ke,getSnowAmount:D,setSnowAmount:_e,getCounts:()=>({...Ne,weather:Ae,time:oe,lampCones:Se.length,lampConesVisible:ye.visible,nightWindows:b.value,snowAmount:_.value,facadeWidth:$i,facadeHeight:Os,facadeRoofHeight:zl,facadeRoofInset:vf,facadeAlphaTest:m.facade.alphaTest,foliageFlatShading:!!m.foliage.flatShading,facadeTallHeight:Fs,facadeTallRoofHeight:kl,facadeTallRoofInset:Sf,facadeTallAlphaTest:m.facadeTall.alphaTest,upwardSnowFoliage:!!m.foliage.userData.upwardSnow,upwardSnowFacade:!!m.facade.userData.upwardSnowRoofUv,sidewalkSnowEnabled:!!m.pavement.userData.sidewalkSnow,canopySnowEnabled:!!m.canopySnow.userData.canopySnow,canopyEdgeHeight:Cc,canopyEdgeAlphaTest:m.canopyEdge.alphaTest,canopySnowVisible:ie.visible,canopyEdgeVisible:Y.visible,canopyCount:A.length,textures:{facade:String(bf),facadeTall:String(Af),foliage:String(yf),snow:String(Ef),sidewalkSnow:String(Tf),canopySnow:String(wf),canopySnowEdge:String(Cf),grass:String(Ac)}}),materials:m}}function tb({accelButton:n,brakeButton:e,emergencyButton:t,doorButton:i,resetButton:r,weatherButton:s}={}){const a=new Set;let o=!1,c=!1,l=!1,d=!1,u=!1,h=!1;const p=new Set(["ArrowUp","ArrowDown","Space"]);function m(U,K){U&&U.classList.toggle("is-held",K)}function _(U){const K=U.key.toLowerCase();p.has(U.code)&&U.preventDefault(),["w","s","arrowup","arrowdown"," "].includes(K)&&a.add(K),U.code==="Space"&&a.add(" "),K==="e"&&!U.repeat&&(d=!0),K==="r"&&!U.repeat&&(u=!0)}function x(U){a.delete(U.key.toLowerCase()),U.code==="Space"&&a.delete(" ")}function f(){a.clear(),o=!1,c=!1,l=!1,m(n,!1),m(e,!1),m(t,!1)}function M(U,K){if(!U)return()=>{};const le=re=>{if(re.preventDefault(),K(!0),m(U,!0),U.setPointerCapture&&re.pointerId!=null)try{U.setPointerCapture(re.pointerId)}catch{}},j=re=>{re&&re.preventDefault(),K(!1),m(U,!1)};return U.addEventListener("pointerdown",le),U.addEventListener("pointerup",j),U.addEventListener("pointercancel",j),U.addEventListener("lostpointercapture",j),()=>{U.removeEventListener("pointerdown",le),U.removeEventListener("pointerup",j),U.removeEventListener("pointercancel",j),U.removeEventListener("lostpointercapture",j)}}function b(U){U?.preventDefault(),d=!0}function T(U){U?.preventDefault(),u=!0}function w(U){U?.preventDefault(),h=!0}const y=M(n,U=>{o=U}),R=M(e,U=>{c=U}),L=M(t,U=>{l=U});i&&i.addEventListener("click",b),r&&r.addEventListener("click",T),s&&s.addEventListener("click",w),window.addEventListener("keydown",_),window.addEventListener("keyup",x),window.addEventListener("blur",f);function g(){const U=c||a.has("s")||a.has("arrowdown"),K=o||a.has("w")||a.has("arrowup");return U?-1:K?1:0}function v(){return l||a.has(" ")}function P(){const U=d;return d=!1,U}function I(){const U=u;return u=!1,U}function B(){const U=h;return h=!1,U}function H(){y(),R(),L(),i&&i.removeEventListener("click",b),r&&r.removeEventListener("click",T),s&&s.removeEventListener("click",w),window.removeEventListener("keydown",_),window.removeEventListener("keyup",x),window.removeEventListener("blur",f),f()}return{getThrottle:g,getEmergencyBrake:v,consumeDoorToggle:P,consumeReset:I,consumeWeatherToggle:B,dispose:H}}const tt=Object.freeze({EXCELLENT_ERROR:1,ACCEPTABLE_ERROR:2,WET_EXCELLENT_ERROR:.8,WET_ACCEPTABLE_ERROR:1.7,MAX_DOOR_SPEED_KMH:3,MIN_DOOR_OPEN_TIME:5,LATE_DOOR_OPEN_SECONDS:8,LATE_DOOR_OPEN_PENALTY:3,UNFINISHED_PASSENGER_PENALTY:3,APPROACH_SPEED_DISTANCE:20,SKILL_DISTANCE:100,SCORE_ACCURACY:40,SCORE_PUNCTUALITY:20,SCORE_APPROACH_SPEED:20,SCORE_PASSENGERS:10,SCORE_SMOOTHNESS:10,SCHEDULE_SECONDS:[0,58,124,191],RETURN_SCHEDULE_SECONDS:[0,62,128,191],MISSED_STOP_MARGIN:14,MAX_DECEL_STEP:1.6,MAX_DECEL_CHANGES:4,DECEL_CHANGE_WINDOW:1.5,DECEL_CHANGE_THRESHOLD:.25}),Yf=Object.freeze({excellent:tt.WET_EXCELLENT_ERROR,acceptable:tt.WET_ACCEPTABLE_ERROR}),Vr=Object.freeze({clear:{excellent:tt.EXCELLENT_ERROR,acceptable:tt.ACCEPTABLE_ERROR},fog:{excellent:tt.EXCELLENT_ERROR,acceptable:tt.ACCEPTABLE_ERROR},rain:{excellent:tt.WET_EXCELLENT_ERROR,acceptable:tt.WET_ACCEPTABLE_ERROR},snow:Yf,heavysnow:Yf}),xo=(n,e,t)=>Math.max(e,Math.min(t,n));function nb(n,e="clear"){const t=Vr[e]??Vr.clear;return n<=t.excellent?40:n<=t.acceptable?30:0}function ib(n){const e=Math.abs(n);return e<=10?20:e<=20?16:e<=30?12:Math.round(xo(12-(e-30)*.3,0,12))}function rb(n){return Math.round(20*xo((20-n)/12,0,1)*100)/100}function sb({emergencyUsed:n,maxDecelStep:e=0,roughDriving:t=!1}){return n||t||e>tt.MAX_DECEL_STEP?0:10}const ab=150,ob=3;function Sp({distance:n,speed:e,elapsedTime:t,scheduledTime:i}){if(!(n>0)||!(e>.1)||i==null||t==null)return null;const r=n/e;return i-(t+r)}function Mp(n){return n==null||n<=ob?"":`预计早到 ${Math.round(n)} 秒`}function Tu(n,{weather:e="clear",initialCombo:t=0,initialRewardStars:i=0,departureHold:r=!0}={}){if(!Array.isArray(n)||n.length<2)throw new Error("StationSystem requires at least two stations.");let s=Vr[e]?e:"clear",a=t,o=i,c=!!r,l=0;const d=Math.sign(n[n.length-1].z-n[0].z);if(!d)throw new Error("Invalid route direction.");let u,h,p,m,_,x,f,M,b,T,w,y,R,L,g,v;function P(){u=1,h=0,p=0,m=!1,_=!1,x=[],f=null,M=0,b=null,T=null,w=null,y=0,R=[],L=!1,g=!1,a=t,o=i,l=0,v="APPROACH"}P();function I(){return _?null:n[u]??null}function B(xe=u){return n[xe]?.scheduledArrival??(d>0?tt.SCHEDULE_SECONDS[xe]:tt.RETURN_SCHEDULE_SECONDS[xe])??0}function H(xe){const W=I();return W?(W.z-xe)*d+0:null}function U(xe,W,q,V={}){const ee=Math.max(0,xe);if(_)return De(W,q);if(h+=ee,m)return p+=ee,v="DOORS_OPEN",De(W,q);const $=I();if(!$)return _=!0,v="COMPLETED",De(W,q);const se=H(W),Le=Math.abs(se),ae=Math.abs(q)*3.6;le(W,q)?b===null&&(b=h):b=null;const C=Math.max(0,q)*ee;let ve=!1;if(T!==null){const Se=(W-T)*d,Ie=Math.max(2,C*2);Math.abs(Se-C)>Ie&&(ve=!0,M=0)}if(T=W,se>tt.APPROACH_SPEED_DISTANCE&&(M=0),!ve&&se>=0&&se<=tt.APPROACH_SPEED_DISTANCE&&(M=Math.max(M,ae)),se>=0&&se<=tt.SKILL_DISTANCE){V.emergency&&(g=!0);const Se=Math.max(0,V.deceleration??0);if(w!==null){const Ie=Math.abs(Se-w);y=Math.max(y,Ie),Ie>tt.DECEL_CHANGE_THRESHOLD&&(R.push(h),R=R.filter(de=>h-de<=tt.DECEL_CHANGE_WINDOW),R.length>tt.MAX_DECEL_CHANGES&&(L=!0))}w=Se}else se>tt.SKILL_DISTANCE&&(w=null);return se<-tt.MISSED_STOP_MARGIN&&Le>tt.ACCEPTABLE_ERROR?(a=0,x.push({stationIndex:u,stationName:$.name,missed:!0,accuracy:0,punctuality:0,approachSpeed:0,approachSpeedPoints:0,passengers:0,smoothness:0,smoothnessPoints:0,total:0,arrivalError:h-B()}),K(),v=_?"COMPLETED":"MISSED",De(W,q)):(v="APPROACH",De(W,q))}function K(){u++,b=null,M=0,T=null,w=null,y=0,R=[],L=!1,g=!1,u>=n.length?(_=!0,v="COMPLETED"):v="APPROACH"}function le(xe,W){if(_||m)return!1;const q=I();if(!q)return!1;const V=Math.abs(q.z-xe),ee=Vr[s]??Vr.clear;return V<=ee.acceptable&&Math.abs(W)*3.6<=tt.MAX_DOOR_SPEED_KMH}function j(xe,W){if(!le(xe,W))return{success:!1,reason:"请在站台中心停车，速度不超过3 km/h。"};const q=I();m=!0,p=0;const V=b===null?0:Math.max(0,h-b);return f={stationIndex:u,stationName:q.name,positionError:Math.abs(q.z-xe),openDelaySeconds:V,lateOpen:V>tt.LATE_DOOR_OPEN_SECONDS,arrivalTime:h,arrivalError:h-B(),approachSpeed:M,emergencyUsed:g,maxDecelStep:y,roughDriving:L},v="DOORS_OPEN",{success:!0,station:q.name,error:f.positionError,punctualityError:f.arrivalError}}function re(){return m&&p>=tt.MIN_DOOR_OPEN_TIME}function ue(xe=10,{unfinishedCount:W=0}={}){if(!m)return{success:!1,reason:"车门当前没有打开。"};if(!re())return{success:!1,remaining:Math.max(0,tt.MIN_DOOR_OPEN_TIME-p)};const q=nb(f.positionError,s),V=ib(f.arrivalError),ee=rb(f.approachSpeed),$=Math.max(0,Math.floor(W)),se=f.lateOpen?tt.LATE_DOOR_OPEN_PENALTY:0,Le=arguments.length>=2&&arguments[1]!=null&&Object.prototype.hasOwnProperty.call(arguments[1],"unfinishedCount"),ae=Le?Math.min(tt.SCORE_PASSENGERS,$*tt.UNFINISHED_PASSENGER_PENALTY):0,we=Le?tt.SCORE_PASSENGERS-ae:xo(Math.round(xe),0,tt.SCORE_PASSENGERS),C=xo(we-se,0,tt.SCORE_PASSENGERS);let ve="交换完成";$>0&&se>0?ve=`夹人 ${$} 人 -${ae} · 开门晚 -3`:$>0?ve=`夹人 ${$} 人 -${ae}`:se>0&&(ve="开门晚 -3");const Se=sb({emergencyUsed:f.emergencyUsed,maxDecelStep:f.maxDecelStep,roughDriving:f.roughDriving}),Ie=q+V+ee+C+Se,de=q===tt.SCORE_ACCURACY&&Se===tt.SCORE_SMOOTHNESS;de?(a+=1,o+=a*2):a=0;const je=de?a*2:0,ye={stationIndex:f.stationIndex,stationName:f.stationName,missed:!1,error:f.positionError,arrivalError:f.arrivalError,approachSpeed:f.approachSpeed,accuracy:q,punctuality:V,approachSpeedPoints:ee,passengers:C,passengerPenalty:ae,unfinishedPassengers:$,lateOpenPenalty:se,openDelaySeconds:f.openDelaySeconds,passengerReason:ve,emergencyUsed:f.emergencyUsed,maxDecelStep:f.maxDecelStep,roughDriving:f.roughDriving,smoothness:Se,smoothnessPoints:Se,comboQualified:de,combo:a,comboStars:je,total:Ie};return x.push(ye),c&&f.arrivalError<-.05?l=f.arrivalTime-f.arrivalError:l=0,m=!1,p=0,f=null,K(),{success:!0,result:ye,summary:Me()}}function Me(){const xe=x.reduce((W,q)=>W+q.total,0);return{completed:_,direction:d,completedStops:x.length,totalStops:n.length-1,totalScore:xe,combo:a,rewardStarsRaw:o,totalScoreDisplay:xe,weather:s,maximumScore:(n.length-1)*100,averageScore:x.length?Math.round(xe/x.length):0,results:x.map(W=>({...W}))}}function De(xe=n[0].z,W=0){const q=I(),V=q?H(xe):null;return{targetIndex:u,targetStation:q,stationName:q?.name??"终点",direction:d,distance:V,positionError:V===null?null:Math.abs(V),speedKmh:Math.abs(W)*3.6,elapsedTime:h,scheduledTime:q?B():null,punctualityError:f?f.arrivalError:q?h-B():null,doorsOpen:m,doorTimer:p,doorTimeRemaining:m?Math.max(0,tt.MIN_DOOR_OPEN_TIME-p):0,canOpen:q?le(xe,W):!1,stoppedAtTime:b,openDelaySeconds:b===null?0:Math.max(0,h-b),canClose:re(),departureHold:Oe(),completed:_,status:v,currentStop:f?{...f}:null,approachMaxSpeed:M,results:x.map(ee=>({...ee})),summary:Me()}}function Oe(){return Math.max(0,l-h)}function Ve(xe){return c=!!xe,c||(l=0),c}return{update:U,getState:De,getTargetStation:I,getDistance:H,canOpenDoors:le,openDoors:j,canCloseDoors:re,closeDoors:ue,getSummary:Me,reset:P,setWeather(xe){return s=Vr[xe]?xe:"clear",s},getWeather:()=>s,getComboState(){return{combo:a,rewardStarsRaw:o,weather:s}},getDepartureHold:Oe,setDepartureHoldEnabled:Ve,isDepartureHoldEnabled:()=>c}}const ji=Object.freeze({INITIAL_PASSENGERS:8,MIN_BOARDING:2,MAX_BOARDING:6,MIN_ALIGHTING:1,MAX_ALIGHTING:4,TRANSFER_RATE:2.5,MAX_PASSENGER_SCORE:10});function cb(n=20261128){let e,t,i,r,s,a,o,c,l;function d(){e|=0,e=e+1831565813|0;let w=Math.imul(e^e>>>15,1|e);return w=w+Math.imul(w^w>>>7,61|w)^w,((w^w>>>14)>>>0)/4294967296}function u(w,y){return Math.floor(d()*(y-w+1))+w}function h(){e=n>>>0,t=ji.INITIAL_PASSENGERS,i=-1,r=0,s=0,a=0,o=0,c=0,l=!1}h();function p(w){return l||w===i?!1:(i=w,s=Math.min(t,u(ji.MIN_ALIGHTING,ji.MAX_ALIGHTING)),r=u(ji.MIN_BOARDING,ji.MAX_BOARDING),a=0,o=0,c=0,l=!0,!0)}function m(w,y){if(!l||!y)return M();for(c+=Math.max(0,w)*ji.TRANSFER_RATE;c>=1&&!_();)c-=1,o<s?(o++,t=Math.max(0,t-1)):a<r&&(a++,t++);return M()}function _(){return o>=s&&a>=r}function x(){const w=s+r;return w===0?1:(o+a)/w}function f(){return Math.round(x()*ji.MAX_PASSENGER_SCORE)}function M(){return{onboard:t,stationIndex:i,active:l,complete:_(),boardingTarget:r,alightingTarget:s,boarded:a,alighted:o,remainingBoarding:Math.max(0,r-a),remainingAlighting:Math.max(0,s-o),progress:x(),score:f()}}function b(){return l=!1,{...M(),score:f()}}function T(w,y=1/0){const R=Math.round(Number(w)||0);return t=Math.max(0,Math.min(y,R)),t}return{beginStop:p,update:m,getState:M,setOnboardForTest:T,getScore:f,isComplete:_,finishStop:b,reset:h}}const Ln=Object.freeze({CAPACITY:44,INITIAL_ONBOARD:8,FULL_LOAD_ACCEL:.8,FULL_LOAD_BRAKE:.85,FULL_LOAD_EMERGENCY:.85,FULL_LOAD_COAST:.65,HEAVY_LOAD_RATIO:.8}),bp=(n,e,t)=>Math.max(e,Math.min(t,n));function lb(n,e=Ln.CAPACITY){const t=Math.max(0,Number(n)||0);return bp(t/Math.max(1,e),0,1)}function Bs(n,e){return 1-bp(n,0,1)*(1-e)}function Au(n,e=Ln.CAPACITY){const t=lb(n,e);return{onboard:Math.max(0,Number(n)||0),capacity:e,loadRatio:t,heavy:t>Ln.HEAVY_LOAD_RATIO,accelerationFactor:Bs(t,Ln.FULL_LOAD_ACCEL),brakeFactor:Bs(t,Ln.FULL_LOAD_BRAKE),emergencyFactor:Bs(t,Ln.FULL_LOAD_EMERGENCY),coastFactor:Bs(t,Ln.FULL_LOAD_COAST)}}function ub({baseDeceleration:n,weatherMultiplier:e=1,loadRatio:t=0,fullLoadFactor:i=Ln.FULL_LOAD_BRAKE}){return Math.max(0,n)*Math.max(0,e)*Bs(t,i)}function yp(n,e){const t=Math.max(0,n);return e>0?t*t/(2*e):1/0}function db({speed:n,dt:e,throttle:t=0,emergency:i=!1,holdCoast:r=!1,base:s,weatherMultiplier:a=1,onboard:o=0,capacity:c=Ln.CAPACITY}){const l=Au(o,c),d=Math.max(0,e);let u=n,h=0;const p=s.coast*l.coastFactor;return i?(h=s.emergency*a*l.emergencyFactor,u=Math.max(0,n-h*d)):t<0?(h=s.brake*a*l.brakeFactor,u=Math.max(0,n-h*d)):t>0&&!r?u=Math.min(s.maxSpeed,n+s.accel*l.accelerationFactor*d):u=Math.max(0,n-p*d),{speed:Math.min(s.maxSpeed,u),deceleration:h,acceleration:d>0?(u-n)/d:0,performance:l}}const Qi=8,fb=16,Ri=Qi*4+fb,Dc=4.25,$a=.355,hb=2.6,pb=5.95,mb=[{x:3.6,z:-6},{x:3.6,z:6},{x:5.4,z:-6},{x:5.4,z:6}],qf=[3096156,8007226,13214266,4086858,11043674,7040888,8081331],xb=3816514,gb=1513241,_b=-.08,vb=.04,Sb=1/3,ja=new Set(["rain","snow","heavysnow"]),$f=[15055258,13209712,15781805],Ep=.13,Tp=.48,wu=Tp+Ep*2,Cu=.125,Ap=.07,Ic=wu+Ap+Cu*2,Mb=wu/2,bb=wu+Ap+Cu;function yb({scene:n,stations:e,mobile:t=!1}={}){if(!n||!Array.isArray(e))throw new Error("CrowdSystem requires scene and stations.");const i=new vu(Ep,Tp,2,5),r=new fa(Cu,6,5),s=new Kn({color:16777215,roughness:.85});s.onBeforeCompile=V=>{V.uniforms.crowdTrouserColor={value:new Pe(xb)},V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying float vCrowdLocalY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         vCrowdLocalY = position.y;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
         varying float vCrowdLocalY;
         uniform vec3 crowdTrouserColor;`).replace("#include <color_fragment>",`#include <color_fragment>
         float crowdShirtMask = smoothstep(
           ${_b.toFixed(2)},
           ${vb.toFixed(2)},
           vCrowdLocalY
         );
         diffuseColor.rgb = mix(crowdTrouserColor, diffuseColor.rgb, crowdShirtMask);`)},s.customProgramCacheKey=()=>"crowd-shirt-trousers-v1",s.needsUpdate=!0;const a=new Kn({color:16777215,roughness:.9}),o=new $r(i,s,Ri),c=new $r(r,a,Ri);o.name="platform-crowd-bodies",c.name="platform-crowd-heads",o.frustumCulled=!1,c.frustumCulled=!1,o.castShadow=!0,c.castShadow=!0;const l=new Fo(.34,.12,8);l.translate(0,.23,0);const d=new mi(.009,.009,.25,5);d.translate(0,.055,0);const u=lr([l,d],!1);l.dispose(),d.dispose();const h=new Kn({color:gb,roughness:.48,metalness:.12}),p=new $r(u,h,Ri);p.name="platform-crowd-umbrellas",p.frustumCulled=!1,p.castShadow=!0,p.receiveShadow=!1,p.visible=!1,n.add(o,c,p);const m=Array.from({length:Ri},(V,ee)=>({index:ee,visible:!1,stationIndex:-1,role:"hidden",x:0,z:0,startX:0,startZ:0,targetX:0,targetZ:0,elapsed:0,duration:1,scale:1})),_=new pt,x=new pt;function f(V){return g(V,20261128)<Sb}const M=new Pe,b=new Pe;let T=null,w=1,y=0,R=0,L="clear";function g(V,ee=0){const $=Math.sin((V+1)*127.1+ee*311.7)*43758.5453;return $-Math.floor($)}function v(V,ee){return(1.55+g(V,ee+17)*.3)/Ic}function P(V){const ee=new Pe(qf[V%qf.length]);return(L==="snow"||L==="heavysnow")&&ee.multiplyScalar(.9),ee}function I(){for(let V=0;V<Ri;V+=1)o.setColorAt(V,M.copy(P(V))),c.setColorAt(V,b.set($f[V%$f.length]));o.instanceColor&&(o.instanceColor.needsUpdate=!0),c.instanceColor&&(c.instanceColor.needsUpdate=!0)}I();function B(V,ee){const $=m[V];$&&Object.assign($,ee)}function H(V,ee){m[V]&&(m[V].visible=ee)}function U(V){const ee=V*Qi;for(let $=0;$<Qi;$+=1)H(ee+$,!1)}function K(V,ee){let $=V,se=ee;for(const Le of mb){const ae=$-Le.x,we=se-Le.z,C=.45;ae*ae+we*we<C*C&&(se+=se>=0?.7:-.7,Math.abs($-Le.x)<.35&&($=Le.x<Dc?Le.x-.5:Le.x+.5))}return $=Xn.clamp($,hb,pb),{x:$,zRel:se}}function le(V,ee){const $=e[V];if(!$)return;U(V);const se=V*Qi,Le=Math.max(0,Math.min(Qi,Math.floor(ee)));for(let ae=0;ae<Le;ae+=1){const we=se+ae,C=Math.floor(ae/2),ve=ae%2;let Se=Dc+ve*.48+g(ae,V)*.12,Ie=(C-1.5)*1.25+g(ae+4,V)*.4;const de=K(Se,Ie);Se=de.x,Ie=de.zRel;const je=$.z+Ie;B(we,{visible:!0,stationIndex:V,role:"waiting",x:Se,z:je,startX:Se,startZ:je,targetX:Se,targetZ:je,elapsed:0,duration:1,scale:v(we,V)})}}function j(){T=null,w=1,y=0,R=0,m.forEach(V=>{V.visible=!1,V.role="hidden",V.scale=1}),e.forEach((V,ee)=>{const $=2+Math.floor(g(ee,2026)*5);le(ee,$)}),Oe()}function re(V,ee,$=1){if(!V||!ee)return!1;const se=e.findIndex(Le=>Le.id===V.id);return se<0?!1:(T={...V,index:se},w=$<0?-1:1,y=0,R=0,le(se,ee.boardingTarget),Oe(),!0)}function ue(V){const ee=e.findIndex(ve=>ve.id===T?.id);if(ee<0)return;const $=e.length*Qi+V;if($>=Ri)return;const se=T.z;let Le=Dc+.4+g(V,ee)*.8,ae=(g(V+8,ee)-.5)*5;const we=K(Le,ae);Le=we.x;const C=se+we.zRel;B($,{visible:!0,stationIndex:ee,role:"alighting",x:1.55,z:se,startX:1.55,startZ:se,targetX:Le,targetZ:C,elapsed:0,duration:.9,scale:v($,ee+9)})}function Me(V){if(!T)return;const ee=T.index*Qi+V,$=m[ee];!$||!$.visible||($.role="boarding",$.startX=$.x,$.startZ=$.z,$.targetX=1.55,$.targetZ=T.z,$.elapsed=0,$.duration=.85)}function De(V,ee){const $=Math.max(0,V);if(T&&ee){for(;y<ee.alighted;)ue(y),y+=1;for(;R<ee.boarded;)Me(R),R+=1}for(const se of m){if(!se.visible||se.role!=="alighting"&&se.role!=="boarding")continue;se.elapsed+=$;const Le=Xn.clamp(se.elapsed/se.duration,0,1),ae=Le*Le*(3-2*Le);if(se.x=Xn.lerp(se.startX,se.targetX,ae),se.z=Xn.lerp(se.startZ,se.targetZ,ae),se.role==="alighting"){const we=v(se.index,(se.stationIndex??0)+9);se.scale=we*Math.max(.001,1-Math.max(0,(Le-.8)/.2))}Le>=1&&(se.role==="boarding"||(se.role="alighted"),se.visible=!1)}Oe()}function Oe(){for(let V=0;V<Ri;V+=1){const ee=m[V],$=ee.visible,se=$?ee.scale:0;_.position.set(ee.x,$?$a+Mb*ee.scale:-100,ee.z),_.scale.setScalar(se),_.rotation.set(0,0,0),_.updateMatrix(),o.setMatrixAt(V,_.matrix),_.position.set(ee.x,$?$a+bb*ee.scale:-100,ee.z),_.scale.setScalar(se),_.updateMatrix(),c.setMatrixAt(V,_.matrix),$&&ja.has(L)&&f(V)?(x.position.set(ee.x,$a+Ic*ee.scale+.12,ee.z),x.rotation.set(0,0,0),x.scale.setScalar(ee.scale)):(x.position.set(0,-100,0),x.scale.setScalar(0)),x.updateMatrix(),p.setMatrixAt(V,x.matrix)}o.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,p.visible=ja.has(L)}function Ve(V){const ee=V||"clear";return ee===L||(L=ee,I(),Oe()),L}function xe(){const V=m.filter($=>$.visible),ee=V.filter($=>ja.has(L)&&f($.index)).length;return{maxPeople:Ri,visiblePeople:V.length,umbrellaCount:ee,meshCount:3,activeMeshCount:ja.has(L)?3:2,weatherType:L,activeDirection:w,waitingOnPlatform:V.filter($=>$.role==="waiting").map($=>({x:$.x,z:$.z,stationIndex:$.stationIndex,scale:$.scale}))}}function W(){n.remove(o,c,p),i.dispose(),r.dispose(),u.dispose(),s.dispose(),a.dispose(),h.dispose()}function q(V=T?.index??-1,ee=6,$=.35){const se=[];if(V<0)return se;for(const Le of m)if(!(!Le.visible||Le.stationIndex!==V)&&(se.push({x:Le.x,y:$a+Ic*Le.scale+$,z:Le.z}),se.length>=ee))break;return se}return j(),{reset:j,beginStop:re,getStationPassengerAnchors:q,update:De,setWeather:Ve,getStats:xe,dispose:W}}const Eb=""+new URL("wiper_clear_mask_1024x512-hkXjKUff.png",import.meta.url).href,Tb=2.5,Ka=1.1;function Ab(n,e){const t=Number(n),i=Number.isFinite(t)?t:0;return Math.max(0,Math.min(1,i-Math.max(0,e)/Tb))}const wb=2.2,Cb=10,kn={panel:4077638,panelTop:5722210,trim:8081331,pillar:3090997,frame:3880257,lever:1775392,knob:9407129},nr=60,jf=-135*Math.PI/180,Rb=135*Math.PI/180,wp=50;function Pb(){const t=document.createElement("canvas");t.width=1024,t.height=512;const i=t.getContext("2d");i.clearRect(0,0,1024,512);const s=(o=>{let c=o>>>0;return()=>{c=c+1831565813|0;let l=Math.imul(c^c>>>15,1|c);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}})(20261128);for(let o=0;o<220;o+=1){const c=s()*1024,l=s()*512,d=1.8+s()*6.2,u=s()>.7,h=.28+s()*.5,p=i.createRadialGradient(c-d*.25,l-d*.3,d*.1,c,l,d);p.addColorStop(0,`rgba(255,255,255,${Math.min(.85,h+.35)})`),p.addColorStop(.35,`rgba(210,230,245,${h})`),p.addColorStop(1,"rgba(160,190,210,0)"),i.fillStyle=p,i.beginPath(),u?i.ellipse(c,l+d*.8,d*.45,d*1.8,0,0,Math.PI*2):i.ellipse(c,l,d,d*1.15,0,0,Math.PI*2),i.fill()}const a=new Uo(t);return a.colorSpace=Ot,a.needsUpdate=!0,a}function Lb(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),i=256/2;t.fillStyle="#15121a",t.beginPath(),t.arc(i,i,i-2,0,Math.PI*2),t.fill(),t.strokeStyle="#b9b4c4",t.lineWidth=8,t.stroke(),t.fillStyle="#f2eef8",t.strokeStyle="#f2eef8",t.font="bold 22px sans-serif",t.textAlign="center",t.textBaseline="middle";for(let s=0;s<=nr;s+=5){const a=Math.PI*.75+s/nr*Math.PI*1.5,o=s%10===0,c=i-16,l=i-(o?36:28);if(t.lineWidth=o?4:2,t.beginPath(),t.moveTo(i+Math.cos(a)*c,i+Math.sin(a)*c),t.lineTo(i+Math.cos(a)*l,i+Math.sin(a)*l),t.stroke(),o){const d=i-58;t.fillText(String(s),i+Math.cos(a)*d,i+Math.sin(a)*d)}}t.font="16px sans-serif",t.fillStyle="#b9b4c4",t.fillText("km/h",i,i+52);const r=new Uo(e);return r.colorSpace=Ot,r}function Db(){const n=document.createElement("canvas");n.width=256,n.height=128;const e=new Uo(n);return e.colorSpace=Ot,{canvas:n,ctx:n.getContext("2d"),texture:e}}function Ib({camera:n,tram:e,mobile:t=!1}){const i=new G(0,wb,Cb),r=new G(5.5,5.8,-16),s=new G(0,2.2,14);let a="cab",o=1;const c=new G,l=new G,d=new G,u=new G,h=new _s().setFromAxisAngle(new G(0,1,0),Math.PI),p=new un;p.name="cab",n.add(p);const m=[];function _(N,X={}){const ce=new fx({color:N,emissive:new Pe(N).multiplyScalar(.55),fog:!1,...X});return m.push(ce),ce}const x=new un;x.position.set(0,-.22,-.74),p.add(x);function f(N,X,ce,he,We,Ge=p){const it=new ht(N,X);return it.position.set(ce,he,We),it.renderOrder=10,it.frustumCulled=!1,m.push(N),Ge.add(it),it}const M=(N,X,ce,he,We,Ge,it,Tt=p)=>f(new mt(N,X,ce),_(he),We,Ge,it,Tt),b=Math.tan(Xn.degToRad(n.fov/2)),T={},w=M(1,.42,.75,kn.panel,0,-.5,-.95),y=M(1,.04,.78,kn.panelTop,0,-.285,-.93),R=M(1,.014,.05,kn.trim,0,-.282,-1.26);y.rotation.x=0,R.rotation.x=0;const L=Lb();m.push(L);const g=f(new Oo(.085,40),new fi({map:L,fog:!1}),0,.005,0,x);m.push(g.material),g.rotation.x=-1.05;const v=new un;v.position.copy(g.position),v.rotation.x=g.rotation.x;const P=new ht(new mt(.005,.062,.003),new fi({color:16738877,fog:!1}));P.position.set(0,.031,.003),P.renderOrder=12,P.frustumCulled=!1,m.push(P.geometry,P.material),v.add(P),x.add(v);const I=wp,B=N=>Math.PI*1.25-N/nr*Math.PI*1.5,H=new ht(new bu(.066,.079,24,1,B(nr),B(I)-B(nr)),new fi({color:14701130,fog:!1,transparent:!0,opacity:.9}));H.position.copy(g.position),H.rotation.x=g.rotation.x,H.translateZ(.0015),H.renderOrder=11,H.visible=!1,m.push(H.geometry,H.material),x.add(H);const U=Db();m.push(U.texture);const K=f(new Mn(.15,.075),new fi({map:U.texture,fog:!1}),.24,.002,0,x);m.push(K.material),K.rotation.x=-1.05;const le=M(.165,.088,.008,kn.pillar,.24,-.001,-.008,x);le.rotation.x=-1.05;const j=M(.06,.03,.08,kn.lever,-.24,-.042,.02,x),re=M(.014,.075,.014,kn.lever,-.24,-.005,.015,x),ue=M(.034,.034,.034,kn.knob,-.24,.04,.01,x);re.rotation.x=.1,ue.rotation.x=.1;const Me=M(.04,1.6,.04,kn.pillar,-.8,0,-1),De=M(.04,1.6,.04,kn.pillar,.8,0,-1),Oe=M(1,.1,.1,kn.frame,0,b+.02,-1),Ve=.28,xe=new un;xe.name="cab-wiper",xe.position.set(-.42,-.08,-.9),xe.rotation.z=Ve,p.add(xe),M(.028,.028,.02,2761768,0,0,0,xe),M(.01,.12,.008,3814198,.028,.05,.01,xe),M(.012,.26,.01,1709592,0,.14,0,xe),M(.022,.2,.004,4867392,0,.25,.005,xe),M(.016,.2,.006,723724,0,.25,.01,xe);const W={value:0},q=new cp().load(Eb);q.colorSpace=di,q.wrapS=Wt,q.wrapT=Wt;const V=Pb();m.push(q,V);const ee=new fi({map:V,transparent:!0,depthWrite:!1,fog:!1,opacity:1});ee.onBeforeCompile=N=>{N.uniforms.wipeMask={value:q},N.uniforms.wipeFresh=W,N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D wipeMask;
uniform float wipeFresh;`).replace("#include <opaque_fragment>",`float wipeMaskSample = texture2D( wipeMask, vMapUv ).r;
         diffuseColor.a *= 1.0 - wipeMaskSample * wipeFresh;
         #include <opaque_fragment>`)},ee.customProgramCacheKey=()=>"cab-rain-wipe-mask-v2",ee.needsUpdate=!0,m.push(ee);const $=new ht(new Mn(1.7,.85),ee);$.name="cab-rain-glass",$.position.set(0,.18,-.96),$.renderOrder=8,$.frustumCulled=!1,$.visible=!1,p.add($);function se(){const N=n.aspect||1,X=b*N,ce=Math.min(X,1.4);for(const it of[w,y,R])it.scale.x=ce*2+.4;const he=ce*.93;Me.position.x=-he,De.position.x=he;const We=N>1?.14:.05;Me.rotation.z=-We,De.rotation.z=We,x.scale.setScalar(Math.min(1,.6+.4*N));const Ge=N>=1;for(const it of[K,le,j,re,ue])it.visible=Ge;Oe.scale.x=ce*2+.3,Oe.position.y=b*1+.02,T.aspect=N}function Le(N){o=N<0?-1:1,e.rotation.y=o<0?Math.PI:0}function ae(){const N=a==="cab";p.visible=N,e.visible=!N}function we(N){return a=N==="third"?"third":"cab",a==="third"&&(xe.rotation.z=Ve),ae(),$.visible=de&&a==="cab",a}function C(){return we(a==="cab"?"third":"cab")}let ve=0,Se=!1,Ie=-1,de=!1;function je(N){Se=!!N}function ye(N){de=!!N,$.visible=de&&a==="cab"}function te(N){const X=Math.max(0,N);W.value=Ab(W.value,X);const ce=de&&a==="cab";if($.visible=ce,!Se||a!=="cab")return;ve+=X;const he=ve%Ka/Ka,We=Math.sin(he*Math.PI*2)*.58;xe.rotation.z=Ve+We;const Ge=Math.floor((ve+Ka*.25)/(Ka*.5));ce&&Ge!==Ie&&(Ie>=0&&(W.value=1),Ie=Ge)}function A(){return xe.rotation.z}function S(){return W.value}function O(){return q}function ne(){return W}const ie=new G,Y=new $e,ge=new $e(1,1);function me(){$.updateWorldMatrix(!0,!1),n.updateMatrixWorld(!0);const N=.85,X=.425,ce=[[-N,-X],[N,-X],[-N,X],[N,X]];let he=1/0,We=-1/0,Ge=1/0,it=-1/0;for(const[xa,ga]of ce){ie.set(xa,ga,0).applyMatrix4($.matrixWorld).project(n);const hn=ie.x*.5+.5,bi=ie.y*.5+.5;hn<he&&(he=hn),hn>We&&(We=hn),bi<Ge&&(Ge=bi),bi>it&&(it=bi)}const Tt=Math.max(1e-4,We-he),zi=Math.max(1e-4,it-Ge);return Y.set(he,Ge),ge.set(1/Tt,1/zi),{offset:Y,scale:ge}}function Ne(){return Y}function Ae(){return ge}function oe(N){const X=Number(N);return W.value=Math.max(0,Math.min(1,Number.isFinite(X)?X:0)),W.value}let fe=-1,Fe="";function Ue(N,X){const ce=`${N}|${X}`;if(ce===Fe)return;Fe=ce;const{ctx:he,canvas:We,texture:Ge}=U;he.fillStyle="#10222b",he.fillRect(0,0,We.width,We.height),he.fillStyle="#9fd6e6",he.font="bold 22px sans-serif",he.textAlign="left",he.textBaseline="middle",he.fillText("Next Stop",14,24),he.fillStyle="#ffffff",he.font="bold 30px sans-serif",he.fillText(N,14,62),he.fillStyle="#9fd6e6",he.font="bold 26px sans-serif",he.fillText(`Distance ${X} m`,14,102),Ge.needsUpdate=!0}function Ee({speedKmh:N=0,needleKmh:X=N,nextName:ce="",distance:he=null,throttle:We=0,overspeed:Ge=!1}={}){const it=Math.max(0,Math.min(nr,X)),Tt=Math.round(it*20);Tt!==fe&&(fe=Tt,v.rotation.z=-(jf+it/nr*(Rb-jf))),H.visible!==!!Ge&&(H.visible=!!Ge),Ue(ce,he==null?"—":String(Math.round(Math.abs(he))));const zi=.1+We*-.35;Math.abs(re.rotation.x-zi)>.001&&(re.rotation.x=zi,ue.rotation.x=zi,ue.position.z=.01+We*-.03,ue.position.y=.04+Math.abs(We)*-.006)}function ke(N=!1){if(n.aspect!==T.aspect&&se(),e.updateMatrixWorld(!0),a==="cab"){e.localToWorld(c.copy(i).add(l).add(d)),n.position.copy(c),n.quaternion.copy(e.quaternion).multiply(h),n.updateMatrixWorld(!0);return}e.localToWorld(c.copy(r)),e.localToWorld(u.copy(s)),N?n.position.copy(c):n.position.lerp(c,.12),n.lookAt(u),d.lengthSq()>0&&n.position.add(d)}function D({z:N=0,y:X=0,shakeX:ce=0,shakeY:he=0}={}){l.set(0,X,N),d.set(ce,he,0)}function _e(){return{z:l.z,y:l.y,shakeX:d.x,shakeY:d.y}}function z(){return a}function Z(){n.remove(p),m.forEach(N=>N.dispose?.()),m.length=0,e.visible=!0}return se(),ae(),{update:ke,toggle:C,setMode:we,setDirection:Le,setDashboard:Ee,setMotionOffset:D,getMotionOffset:_e,isOverspeedArcVisible:()=>H.visible,getNeedleRotation:()=>v.rotation.z,setWiperActive:je,setRainGlassVisible:ye,updateWiper:te,getWiperAngle:A,getWipeFresh:S,getWipeMaskMap:O,getWipeFreshUniform:ne,updateWipeScreenTransform:me,getWipeScreenOffset:Ne,getWipeScreenScale:Ae,setWipeFresh:oe,getMode:z,dispose:Z,stats:()=>({cabMeshes:p.children.length,mobile:t})}}const bn=Object.freeze({CAMERA_OMEGA:6.5,CAMERA_ZETA:.7,CAMERA_GAIN:.03,CAMERA_MAX_OFFSET:.045,TRACK_BUMP_AMPLITUDE:.008,TRACK_BUMP_DURATION:.25,TRACK_BUMP_FULL_SPEED:5,CAMERA_SHAKE_MAX:.015,CAMERA_SHAKE_DURATION:.25,NEEDLE_OMEGA:40}),jr=(n,e,t)=>Math.max(e,Math.min(t,n));function Nb({omega:n=bn.CAMERA_OMEGA,zeta:e=bn.CAMERA_ZETA,maxOffset:t=bn.CAMERA_MAX_OFFSET}={}){let i=0,r=0,s=0;function a(l){s=jr(l,-t,t)}function o(l,d=!0){if(!d)return c(),0;let u=jr(l,0,.1);for(;u>1e-6;){const h=Math.min(u,.008333333333333333),p=n*n*(s-i)-2*e*n*r;r+=p*h,i+=r*h,u-=h}return i=jr(i,-t*1.25,t*1.25),i}function c(){i=0,r=0,s=0}return{setTarget:a,update:o,reset:c,getState:()=>({position:i,velocity:r,target:s})}}function Ub(n,e,t=vp){if(n==null||!Number.isFinite(n)||n===e)return[];const i=Math.min(n,e),r=Math.max(n,e);return r-i>5?[]:t.filter(s=>s>i&&s<=r)}function Ob({positions:n=vp,amplitude:e=bn.TRACK_BUMP_AMPLITUDE,duration:t=bn.TRACK_BUMP_DURATION,fullSpeed:i=bn.TRACK_BUMP_FULL_SPEED}={}){let r=null,s=0,a=0,o=0;function c(d,u,h,p=!0){if(!p)return r=u,s=0,0;const m=Ub(r,u,n);if(r=u,m.length>0&&(o+=m.length,s=t,a=jr(Math.abs(h)/i,0,1)),s<=0)return 0;s=Math.max(0,s-d);const _=1-s/t;return-e*a*Math.sin(Math.PI*2*_)*(1-_)}function l(d=null){r=d,s=0,a=0}return{update:c,reset:l,getHits:()=>o}}function Fb({max:n=bn.CAMERA_SHAKE_MAX,duration:e=bn.CAMERA_SHAKE_DURATION}={}){let t=!1,i=0,r=0,s=0;function a(c,l,d=!0){let u=!1;if(l&&!t&&(u=!0,r+=1,i=d?e:0),t=l,!d||i<=0)return{x:0,y:0,triggered:u};i=Math.max(0,i-c),s+=c*55;const h=i/e;return{x:Math.sin(s*1.7)*n*h,y:Math.cos(s*2.3)*n*.6*h,triggered:u}}function o(){t=!1,i=0}return{update:a,reset:o,getTriggers:()=>r}}function Bb(n=bn.NEEDLE_OMEGA){let e=0,t=0;return{update(i,r,s=!0){if(!s)return e=i,t=0,e;let a=jr(r,0,.1);for(;a>1e-6;){const o=Math.min(a,.004166666666666667),c=n*n*(i-e)-2*n*t;t+=c*o,e+=t*o,a-=o}return e},snap(i){e=i,t=0},get value(){return e}}}function zb(n){return jr(-n*bn.CAMERA_GAIN,-bn.CAMERA_MAX_OFFSET,bn.CAMERA_MAX_OFFSET)}const zs=Object.freeze(["clear","rain","fog","snow"]),Cp=Object.freeze([...zs,"heavysnow"]);function qs(n){return n==="snow"||n==="heavysnow"}const kb=.65,Gb=1.5,Rp=2.5,Hb=30,Vb=120,Wb=2.6,Pp=Object.freeze({clear:1,rain:.8,fog:1,snow:.75,heavysnow:kb}),Xb=Object.freeze({clear:1,rain:1.2,fog:1.2,snow:1.3,heavysnow:Gb}),Kr=Object.freeze({clear:{top:6044258,horizon:15769712,bottom:14715490,fog:12876642,fogNear:80,fogFar:260,sun:{color:16765600,intensity:1.35},hemi:{sky:16762016,ground:4016696,intensity:.55},ambient:{color:16770252,intensity:.28},rim:.25},rain:{top:6116981,horizon:9340576,bottom:8090768,fog:9340576,fogNear:55,fogFar:190,sun:{color:12893398,intensity:.5},hemi:{sky:11841227,ground:4016696,intensity:.7},ambient:{color:13682912,intensity:.4},rim:.12},fog:{top:11049920,horizon:13221846,bottom:13221846,fog:13221846,fogNear:25,fogFar:115,sun:{color:15129840,intensity:.55},hemi:{sky:14208996,ground:4870726,intensity:.7},ambient:{color:14998766,intensity:.45},rim:.1},snow:{top:6450312,horizon:12174040,bottom:12174040,fog:12174040,fogNear:48,fogFar:155,sun:{color:13226988,intensity:.45},hemi:{sky:12831970,ground:7567755,intensity:.72},ambient:{color:13358312,intensity:.42},rim:.12},heavysnow:{top:5595e3,horizon:11121868,bottom:11121868,fog:11121868,fogNear:Hb,fogFar:Vb,sun:{color:12240607,intensity:.38},hemi:{sky:12042968,ground:6845062,intensity:.65},ambient:{color:12635104,intensity:.38},rim:.1}}),Kf=1185322,Nc=2761280,Yb=.78,Zf=.9,qb=9412824,$b=.22,Uc=.6,jb=140,Kb=70,go=Object.freeze(["dusk","night"]);function Zb(n,e,t){return new Pe(n).lerp(new Pe(e),t).getHex()}function Jb(n){const e=Kr[n]??Kr.clear,t=n==="clear"||!Kr[n],i=r=>Zb(r,Kf,Yb);return{...e,top:t?Kf:i(e.top),horizon:t?Nc:i(e.horizon),bottom:t?Nc:i(e.bottom),fog:t?Nc:i(e.fog),fogNear:e.fogNear*Zf,fogFar:e.fogFar*Zf,sun:{color:qb,intensity:e.sun.intensity*$b},hemi:{...e.hemi,intensity:e.hemi.intensity*Uc},ambient:{...e.ambient,intensity:e.ambient.intensity*Uc},rim:e.rim*Uc}}const Gl=Object.freeze({clear:{icon:"☀️",label:"晴 · 黄昏"},rain:{icon:"🌧",label:"小雨 · 路面湿滑"},fog:{icon:"🌫",label:"雾 · 能见度降低"},snow:{icon:"❄️",label:"小雪 · 路面结滑"},heavysnow:{icon:"🌨",label:"大雪 · 能见度极低"}});function Qb(n,e="dusk"){const t=Gl[n]??Gl.clear;return e!=="night"?t.label:n==="clear"?"晴 · 夜班":`${t.label} · 夜`}const ey=700,ty=350,Lp=500,Dp=220,ny=Math.round(Lp*Rp),iy=Math.round(Dp*Rp),ry=13,sy=.55,Ls={halfX:11,zBack:12,zFront:40,height:14},Jf=1.8,Fr={halfX:12,halfZ:28,height:15};function ay({scene:n,sky:e=null,lights:t=null,rainParent:i=n,mobile:r=!1,initial:s="clear",wipeMaskMap:a=null,wipeFreshUniform:o=null,isCabMode:c=()=>!1,getWipeScreenTransform:l=null,initialTime:d="dusk"}){let u=s,h=go.includes(d)?d:"dusk";const p=r?ty:ey,m={sun:null,hemi:null,ambient:null,rim:null};t&&t.traverse(te=>{te.isHemisphereLight?m.hemi=te:te.isAmbientLight?m.ambient=te:te.isDirectionalLight&&(te.castShadow?m.sun=te:m.rim=te)});const _=e?.material?.uniforms??null,x=new gu(Kr.clear.fog,80,260);n.fog=x;const f=new Pe;n.background=f;const M=new Float32Array(p*6),b=new Float32Array(p*2),T=new Et;T.setAttribute("position",new Ct(M,3));const w=new sp({color:14081260,transparent:!0,opacity:.5,depthWrite:!1}),y={value:0},R={value:new $e(0,0)},L={value:new $e(1,1)};a&&o&&(w.onBeforeCompile=te=>{te.uniforms.wipeMaskMap={value:a},te.uniforms.wipeFresh=o,te.uniforms.wipeCabMode=y,te.uniforms.wipeScreenOffset=R,te.uniforms.wipeScreenScale=L,te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vRainScreenUv;`).replace("#include <project_vertex>",`#include <project_vertex>
           vRainScreenUv = gl_Position.xy / max(gl_Position.w, 0.0001) * 0.5 + 0.5;`),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
           varying vec2 vRainScreenUv;
           uniform sampler2D wipeMaskMap;
           uniform float wipeFresh;
           uniform float wipeCabMode;
           uniform vec2 wipeScreenOffset;
           uniform vec2 wipeScreenScale;`).replace("#include <color_fragment>",`#include <color_fragment>
           if (wipeCabMode > 0.5) {
             vec2 wipeUv = (vRainScreenUv - wipeScreenOffset) * wipeScreenScale;
             if (wipeUv.x >= 0.0 && wipeUv.x <= 1.0 && wipeUv.y >= 0.0 && wipeUv.y <= 1.0) {
               float wipeMask = texture2D(wipeMaskMap, clamp(wipeUv, vec2(0.001), vec2(0.999))).r;
               diffuseColor.a *= 1.0 - wipeMask * wipeFresh;
             }
           }`)},w.customProgramCacheKey=()=>"rain-screen-space-wipe-mask-v2",w.needsUpdate=!0,w.userData.wipeUniforms={wipeCabMode:y,wipeScreenOffset:R,wipeScreenScale:L});const g=new ux(T,w);g.name="weather-rain",g.frustumCulled=!1,g.visible=!1,i.add(g);const v=new Float32Array(p);function P(te,A){b[te*2]=(Math.random()-.5)*2*Ls.halfX,b[te*2+1]=-12+Math.random()*(Ls.zBack+Ls.zFront),v[te]=A?Math.random()*Ls.height:Ls.height-Math.random()*2}for(let te=0;te<p;te+=1)P(te,!0);function I(){for(let te=0;te<p;te+=1){const A=b[te*2],S=b[te*2+1],O=v[te],ne=te*6;M[ne]=A,M[ne+1]=O+sy,M[ne+2]=S,M[ne+3]=A,M[ne+4]=O,M[ne+5]=S}T.attributes.position.needsUpdate=!0}I();const B=r?Dp:Lp,H=r?iy:ny,U=H;let K=B,le=Jf;const j=new Float32Array(U*3),re=new Et;re.setAttribute("position",new Ct(j,3));const ue=new Ol({color:15791103,size:r?.075:.09,transparent:!0,opacity:.85,depthWrite:!1,sizeAttenuation:!0}),Me=new Bd(re,ue);Me.name="weather-snow",Me.frustumCulled=!1,Me.visible=!1,n.add(Me);const De=new Float32Array(U);for(let te=0;te<U;te+=1){const A=te*3;j[A]=(Math.random()-.5)*2*Fr.halfX,j[A+1]=Math.random()*Fr.height,j[A+2]=(Math.random()-.5)*2*Fr.halfZ,De[te]=.65+Math.random()*.7}re.attributes.position.needsUpdate=!0,re.setDrawRange(0,K);const Oe=r?Kb:jb,Ve=new Float32Array(Oe*3);for(let te=0;te<Oe;te+=1){const A=Math.random()*Math.PI*2,S=Xn.degToRad(14+Math.random()*62),O=420;Ve[te*3]=Math.cos(A)*Math.cos(S)*O,Ve[te*3+1]=Math.sin(S)*O,Ve[te*3+2]=Math.sin(A)*Math.cos(S)*O}const xe=new Et;xe.setAttribute("position",new Ct(Ve,3));const W=new Ol({color:16774888,size:r?1.6:2,sizeAttenuation:!1,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),q=new Bd(xe,W);q.name="night-stars",q.frustumCulled=!1,q.visible=!1,n.add(q);const V=r?36:24,ee=new pt,$=[];let se=0;for(let te=Go+16;te<ko-16;te+=V)for(const A of[-1,1]){const S=te+(A>0?0:V*.45);A>0&&tn.some(O=>Math.abs(S-O.z)<16)||($.push({x:A*(3.5+se%3*.55),y:.055,z:S,rz:se%5*.18,sx:1+se%3*.35,sy:.32+se%4*.08,sz:1}),se+=1)}const Le=new Oo(1,12),ae=new dx({color:2766152,specular:16769732,shininess:96,emissive:1845304,transparent:!0,opacity:.66,depthWrite:!1,side:In,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});ae.onBeforeCompile=te=>{te.fragmentShader=te.fragmentShader.replace("#include <output_fragment>",`vec3 puddleWorldN = inverseTransformDirection( normal, viewMatrix );
       float lampSpec = pow(max(dot(normalize(puddleWorldN), vec3(0.18, 0.96, 0.2)), 0.0), 24.0);
       outgoingLight += vec3(1.0, 0.84, 0.58) * lampSpec * 0.85;
       #include <output_fragment>`)},ae.customProgramCacheKey=()=>"weather-puddle-lamp-spec-v2";const we=new $r(Le,ae,$.length);we.name="weather-puddles",we.visible=!1,we.frustumCulled=!1,$.forEach((te,A)=>{ee.position.set(te.x,te.y,te.z),ee.rotation.set(-Math.PI/2,0,te.rz),ee.scale.set(te.sx,te.sy,te.sz),ee.updateMatrix(),we.setMatrixAt(A,ee.matrix)}),we.instanceMatrix.needsUpdate=!0,n.add(we);function C(){const te=Gl[u];return{type:u,icon:te.icon,label:Qb(u,h),time:h,brakeMultiplier:Pp[u],slippery:u==="rain"||qs(u),rainCount:u==="rain"?p:0,snowCount:qs(u)?K:0,starCount:q.visible?Oe:0,puddleCount:u==="rain"?$.length:0,fogNear:x.near,fogFar:x.far}}function ve(te){if(!Kr[te])throw new Error(`Unknown weather: ${te}`);const A=h==="night"?Jb(te):Kr[te];return u=te,f.set(A.fog),x.color.set(A.fog),x.near=A.fogNear,x.far=A.fogFar,_&&(_.topColor.value.set(A.top),_.horizonColor.value.set(A.horizon),_.bottomColor.value.set(A.bottom)),m.sun&&(m.sun.color.set(A.sun.color),m.sun.intensity=A.sun.intensity),m.hemi&&(m.hemi.color.set(A.hemi.sky),m.hemi.groundColor.set(A.hemi.ground),m.hemi.intensity=A.hemi.intensity),m.ambient&&(m.ambient.color.set(A.ambient.color),m.ambient.intensity=A.ambient.intensity),m.rim&&(m.rim.intensity=A.rim),g.visible=te==="rain",Me.visible=qs(te),K=te==="heavysnow"?H:B,le=te==="heavysnow"?Wb:Jf,re.setDrawRange(0,K),we.visible=te==="rain",q.visible=h==="night"&&te==="clear",C()}function Se(te){return h=go.includes(te)?te:"dusk",ve(u)}function Ie(){return ve(zs[Math.floor(Math.random()*zs.length)])}function de(te=zs){const A=te.length?te:zs,S=A.indexOf(u);return ve(A[(S+1)%A.length])}function je(te,A=0,S=0,O=1){const ne=Math.max(0,te),ie=!!c();if(y.value=ie&&g.visible?1:0,ie&&g.visible&&typeof l=="function"){const Y=l();Y?.offset&&Y?.scale&&(R.value.copy(Y.offset),L.value.copy(Y.scale))}if(g.visible){g.position.set(A,0,S),g.rotation.y=O>0?0:Math.PI;const Y=ry*ne;for(let ge=0;ge<p;ge+=1)v[ge]-=Y,v[ge]<0&&P(ge,!1);I()}if(q.visible&&q.position.set(A,0,S),Me.visible){Me.position.set(A,0,S);for(let Y=0;Y<K;Y+=1){const ge=Y*3;j[ge+1]-=le*De[Y]*ne,j[ge]+=Math.sin((S+Y)*.15)*.012,j[ge+1]<0&&(j[ge]=(Math.random()-.5)*2*Fr.halfX,j[ge+1]=Fr.height,j[ge+2]=(Math.random()-.5)*2*Fr.halfZ)}re.attributes.position.needsUpdate=!0}}function ye(){i.remove(g),T.dispose(),w.dispose(),n.remove(Me),re.dispose(),ue.dispose(),n.remove(q),xe.dispose(),W.dispose(),n.remove(we),Le.dispose(),ae.dispose()}return ve(s),{apply:ve,setTime:Se,randomize:Ie,cycle:de,update:je,getState:C,dispose:ye,rainObject:g,snowObject:Me,starObject:q,puddles:we}}const Ru="tram-unlocks-v1",oy=Object.freeze({nightJourneys:5,nightGradeS:1,nightpurpleGradeA:1,lightsGradeS:1,retroBadges:5,heavysnowBadge:"snow-punctual"}),ao=Object.freeze({weather:Object.freeze(["clear","rain","fog","snow","heavysnow"]),livery:Object.freeze(["classic","nightpurple","lights","retro"]),time:Object.freeze(["dusk","night"])}),Zr=Object.freeze({weather:"clear",livery:"classic",time:"dusk"}),cy=Object.freeze(["weather:clear","weather:rain","weather:fog","weather:snow","time:dusk","livery:classic"]),Pu=Object.freeze([{id:"time:night",type:"time",value:"night",name:"夜班",title:"解锁夜班",icon:"🌙",shortCondition:"拿到 S 或跑 5 趟",condition:"任意天气拿到 S，或累计跑完 5 趟"},{id:"livery:nightpurple",type:"livery",value:"nightpurple",name:"夜行紫",title:"解锁新涂装",icon:"livery",shortCondition:"拿到一次 A",condition:"任意天气拿到一次 A 或更高"},{id:"livery:lights",type:"livery",value:"lights",name:"灯光节",title:"解锁新涂装",icon:"livery",shortCondition:"拿到一次 S",condition:"任意天气拿到一次 S"},{id:"livery:retro",type:"livery",value:"retro",name:"复古奶油红",title:"解锁新涂装",icon:"livery",shortCondition:"解锁 5 枚徽章",condition:"解锁 5 枚徽章"},{id:"weather:heavysnow",type:"weather",value:"heavysnow",name:"大雪",title:"解锁大雪",icon:"❄",shortCondition:"雪天全程准点",condition:"在雪天或大雪中跑完一趟且每站准点"}]),ar=n=>Number.isFinite(Number(n))?Math.max(0,Math.floor(Number(n))):0;function Qf(){return{gradeA:0,gradeS:0,selected:{...Zr},announced:[]}}function ly(n=globalThis.localStorage){try{const e=JSON.parse(n?.getItem(Ru)||"null");if(!e||typeof e!="object"||Array.isArray(e))return Qf();const t=e.selected&&typeof e.selected=="object"?e.selected:{};return{gradeA:ar(e.gradeA),gradeS:ar(e.gradeS),selected:{weather:ao.weather.includes(t.weather)?t.weather:Zr.weather,livery:ao.livery.includes(t.livery)?t.livery:Zr.livery,time:ao.time.includes(t.time)?t.time:Zr.time},announced:Array.isArray(e.announced)?[...new Set(e.announced.filter(i=>Pu.some(r=>r.id===i)))]:[]}}catch{return Qf()}}function Lu(n,e=globalThis.localStorage){try{return e?.setItem(Ru,JSON.stringify(n)),!0}catch{return!1}}function uy(n=globalThis.localStorage){try{return n?.removeItem(Ru),!0}catch{return!1}}function dy(n,e,{unlockAll:t=!1}={}){const i=Array.isArray(n?.unlocked)?n.unlocked:[],r=ar(n?.completedJourneys),s=ar(e?.gradeA),a=ar(e?.gradeS),o=oy,c=new Set(cy);(t||a>=o.nightGradeS||r>=o.nightJourneys)&&c.add("time:night"),(t||s>=o.nightpurpleGradeA)&&c.add("livery:nightpurple"),(t||a>=o.lightsGradeS)&&c.add("livery:lights"),(t||i.length>=o.retroBadges)&&c.add("livery:retro"),(t||i.includes(o.heavysnowBadge))&&c.add("weather:heavysnow");const l={"time:night":`任意天气拿到 S，或累计跑完 5 趟（已 ${Math.min(r,o.nightJourneys)} / 5 趟）`,"livery:nightpurple":`任意天气拿到一次 A 或更高（已 ${Math.min(s,1)} / 1）`,"livery:lights":`任意天气拿到一次 S（已 ${Math.min(a,1)} / 1）`,"livery:retro":`解锁 5 枚徽章（已 ${Math.min(i.length,o.retroBadges)} / 5）`,"weather:heavysnow":"在雪天或大雪中跑完一趟且每站准点"},d=Pu.map(u=>({...u,unlocked:c.has(u.id),shortCondition:u.shortCondition,condition:l[u.id]??u.condition}));return{unlocked:c,definitions:d,unlockAll:t,isUnlocked:u=>c.has(u)}}function fy(n,e){const t={...n,gradeA:ar(n?.gradeA),gradeS:ar(n?.gradeS)};return e==="S"?(t.gradeS+=1,t.gradeA+=1):e==="A"&&(t.gradeA+=1),t}function hy(n,e){const t={...Zr,...n??{}};for(const i of["weather","livery","time"])(!ao[i].includes(t[i])||!e.isUnlocked(`${i}:${t[i]}`))&&(t[i]=Zr[i]);return t}function py(n,e){return{...n,announced:[...new Set([...n?.announced??[],...e])]}}const Hl=Object.freeze({perfect:"完美",good:"很好",fair:"还行",miss:"失误"}),sa=Object.freeze({ACCURACY_PERFECT_M:.5,PUNCTUALITY_PERFECT_POINTS:20,PUNCTUALITY_GOOD_POINTS:16,APPROACH_PERFECT_POINTS:19.5,APPROACH_GOOD_POINTS:10}),my=Object.freeze([{grade:"S",min:590,stars:3,color:"#FFB020"},{grade:"A",min:540,stars:2,color:"#9A6BE0"},{grade:"B",min:450,stars:1,color:"#4A90D9"},{grade:"C",min:-1/0,stars:0,color:"#9AA0AA"}]);function xy(n){return!n||n.missed?"miss":n.accuracy>=40?n.error<=sa.ACCURACY_PERFECT_M?"perfect":"good":n.accuracy>0?"fair":"miss"}function gy(n){if(!n||n.missed)return"miss";const e=n.punctuality??0;return e>=sa.PUNCTUALITY_PERFECT_POINTS?"perfect":e>=sa.PUNCTUALITY_GOOD_POINTS?"good":e>0?"fair":"miss"}function _y(n){if(!n||n.missed||!(n.smoothness>0))return"miss";const e=n.approachSpeedPoints??0;return e>=sa.APPROACH_PERFECT_POINTS?"perfect":e>=sa.APPROACH_GOOD_POINTS?"good":"fair"}const Oc=n=>Math.round((n??0)*10)/10;function xr(n){const e=[{id:"accuracy",label:"停准",level:xy(n),points:Oc(n?.accuracy)},{id:"punctuality",label:"准点",level:gy(n),points:Oc(n?.punctuality)},{id:"smoothness",label:"平稳",level:_y(n),points:Oc((n?.smoothness??0)+(n?.approachSpeedPoints??0))}];return{badges:e,allPerfect:e.every(t=>t.level==="perfect")}}function vy(n){const e=Number(n)||0;return my.find(t=>e>=t.min)}function Sy(){let n=0,e=0;return{register(t){const i=n;return n=t?n+1:0,e=Math.max(e,n),{count:n,broke:!t&&i>=2,previous:i}},reset(){n=0},get count(){return n},get best(){return e}}}const My=Object.freeze({perfect:{notes:[1046.5,1318.5],gain:.07,gap:.09},good:{notes:[784],gain:.06,gap:0},fair:{notes:[523.25],gain:.035,gap:0},miss:{notes:[],gain:0,gap:0}});function by(n,e,t=0){const i=Number(n?.error??0).toFixed(2),r=Number(n?.arrivalError??0),s=Math.abs(r)<1?"准点":r<0?`早到 ${Math.round(-r)} s`:`晚到 ${Math.round(r)} s`;return e.allPerfect?t>=2?{kind:"combo",title:`完美停靠 ×${t}`,subtitle:`停准误差 ${i} m · ${s}`}:{kind:"perfect",title:"完美停靠",subtitle:`停准误差 ${i} m · ${s}`}:{kind:"success",title:`本站 +${Math.round((n?.total??0)*10)/10}`,subtitle:`停准误差 ${i} m · ${s}`}}const yy="tram-best-score-v1:",ui=Object.freeze({rowStep:150,rowsEnd:1200,totalStart:1200,totalEnd:1800,gradeStart:1800,starStep:150,bestAt:2400,confettiMs:1500}),eh=60,th=Object.freeze(["#7B4FB3","#FFC94A","#FFFFFF"]);function Du(n){if(n)return n;try{return globalThis.localStorage??null}catch{return null}}function Iu(n="clear"){return`${yy}${n}`}function Ip(n="clear",e){const t=Du(e);if(!t)return null;try{const i=t.getItem(Iu(n));if(i==null)return null;const r=Number(JSON.parse(i)?.score);return Number.isFinite(r)?r:null}catch{return null}}function Ey(n="clear",e,t,i=Date.now()){const r=Du(t),s=Ip(n,r),a=Math.round((Number(e)||0)*100)/100,o=a>0&&(s==null||a>s);if(o&&r)try{r.setItem(Iu(n),JSON.stringify({score:a,at:i}))}catch{}return{previous:s,best:o?a:s,isRecord:o}}function Ty(n,e=["clear","rain","fog","snow","heavysnow"]){const t=Du(n);t&&e.forEach(i=>{try{t.removeItem(Iu(i))}catch{}})}function Np({results:n=[],weather:e="clear",rewardStars:t=0,maxScore:i=600,satisfaction:r=80}={}){const s=Math.min(i,n.reduce((c,l)=>c+(l.total??0),0)),a=vy(s),o=n.map(c=>{const l=xr(c),d=["perfect","good","fair","miss"],u=l.badges.reduce((h,p)=>d.indexOf(p.level)>d.indexOf(h)?p.level:h,"perfect");return{...c,rating:l,rowLevel:c.missed?"miss":u}});return{totalScore:s,grade:a.grade,stars:a.stars,gradeColor:a.color,rewardStars:t,weather:e,rows:o,allPerfectStops:o.filter(c=>c.rating.allPerfect).length,satisfaction:Math.max(0,Math.min(100,Number(r)||0))}}const Nu="tram-achievements-v1",Up=Object.freeze([{id:"driving",label:"驾驶技术",color:"#7B4FB3"},{id:"weather",label:"天气挑战",color:"#6FB7E0"},{id:"service",label:"乘客服务",color:"#3CB371"},{id:"collection",label:"坚持与收集",color:"#FFC94A"}]),Ay=Object.fromEntries(Up.map(n=>[n.id,n.color])),wy=[{id:"zero-brake",name:"零急刹",icon:"brake-pad",category:"driving",condition:"跑完一趟往返，全程不用紧急制动"},{id:"precision",name:"分毫不差",icon:"target",category:"driving",condition:"一趟往返六站停准误差都 < 0.5 m"},{id:"snow-punctual",name:"风雪无阻",icon:"snow-clock",category:"weather",condition:"雪天或大雪跑完往返，六站都准点（±10 s）"},{id:"fog-lighthouse",name:"雾中灯塔",icon:"lamp",category:"weather",condition:"雾天跑完往返，六站停准都是完美"},{id:"happy-passengers",name:"全员满意",icon:"smile",category:"service",condition:"一趟往返六站上下客都拿满 10 分"},{id:"no-trapped",name:"无一被夹",icon:"door",category:"service",condition:"连续 3 趟往返没有夹到乘客"},{id:"first-service",name:"首班车",icon:"tram",category:"collection",condition:"第一次跑完往返"},{id:"ten-perfect",name:"十连完美",icon:"bolt",category:"driving",condition:"连续 10 站三项评级全完美（可跨趟）"}],Cy=new Set(["snow","heavysnow"]),Yn=Object.freeze(wy.map(n=>Object.freeze({...n,color:Ay[n.category]}))),Ry=10,Py=.5,Ly=3,Op=10;function Vl(){return{unlocked:[],completedJourneys:0,noClipStreak:0,perfectStreak:0,bestPerfectStreak:0}}const Za=n=>Number.isFinite(Number(n))?Math.max(0,Math.floor(Number(n))):0;function Dy(n=globalThis.localStorage){try{const e=n?.getItem(Nu);if(!e)return Vl();const t=JSON.parse(e),i=new Set(Yn.map(r=>r.id));return{unlocked:Array.isArray(t.unlocked)?[...new Set(t.unlocked.filter(r=>i.has(r)))]:[],completedJourneys:Za(t.completedJourneys),noClipStreak:Za(t.noClipStreak),perfectStreak:Za(t.perfectStreak),bestPerfectStreak:Za(t.bestPerfectStreak)}}catch{return Vl()}}function Fc(n,e=globalThis.localStorage){try{return e?.setItem(Nu,JSON.stringify(n)),!0}catch{return!1}}function Iy(n=globalThis.localStorage){try{n?.removeItem(Nu)}catch{}}function Ny(n){return!!n&&!n.missed&&xr(n).allPerfect}function Uy(n){return!!n&&(Number(n.unfinishedPassengers)>0||/夹人/.test(n.passengerReason??""))}function Oy({results:n=[],weather:e="clear",completedJourneys:t=0,noClipStreak:i=0,perfectStreak:r=0,noEmergency:s=!1}={}){const a=n.length===6&&n.every(c=>c&&!c.missed),o=c=>a&&n.every(c);return[a&&s&&n.every(c=>!c.emergencyUsed)?"zero-brake":null,o(c=>Math.abs(c.error)<Py)?"precision":null,Cy.has(e)&&o(c=>Math.abs(c.arrivalError)<=Ry)?"snow-punctual":null,e==="fog"&&o(c=>xr(c).badges[0].level==="perfect")?"fog-lighthouse":null,o(c=>c.passengers>=10)?"happy-passengers":null,i>=Ly?"no-trapped":null,t>=1?"first-service":null,r>=Op?"ten-perfect":null].filter(Boolean)}function Fy(n=globalThis.localStorage){let e=Dy(n);function t(a){const o=[];for(const c of a){const l=Yn.find(d=>d.id===c);!l||e.unlocked.includes(c)||(e.unlocked.push(c),o.push(l))}return o.length&&Fc(e,n),o}function i(a){return e.perfectStreak=Ny(a)?e.perfectStreak+1:0,e.bestPerfectStreak=Math.max(e.bestPerfectStreak,e.perfectStreak),Fc(e,n),t(e.perfectStreak>=Op?["ten-perfect"]:[])}function r({results:a=[],weather:o="clear",noEmergency:c=!1}={}){return e.completedJourneys+=1,e.noClipStreak=a.some(Uy)?0:e.noClipStreak+1,Fc(e,n),t(Oy({results:a,weather:o,noEmergency:c,completedJourneys:e.completedJourneys,noClipStreak:e.noClipStreak,perfectStreak:e.perfectStreak}))}function s(){e=Vl(),Iy(n)}return{unlock:t,recordStop:i,completeJourney:r,reset:s,isUnlocked:a=>e.unlocked.includes(a),getState:()=>JSON.parse(JSON.stringify(e)),getAll:()=>Yn}}const Dn=Object.freeze({impact:180,hold:900,fadeOut:300,reducedFade:150,minShow:600,replaceFade:120});function By(n=!0){return n?Dn.impact+Dn.hold+Dn.fadeOut:Dn.reducedFade+Dn.hold+Dn.reducedFade}function zy(n="",e=!1){return new URLSearchParams(n).get("fx")!=="0"&&!e}function ky(n=""){return new URLSearchParams(n).get("sound")!=="0"}function nh(n=""){return String(n).replace(/[!！]/g,"").replace(/(^|[\s(（])-(?=\d)/g,"$1−")}function Gy(n=""){const e=String(n);return/错过|紧急制动|超速|夹|禁止|不能|无法|请先|未上完|未完成|过晚|扣/.test(e)?"danger":/关门警示|即将关门|发车时间|等待发车|还需|剩余|倒计时|\d+\s*s\b|\d+ 秒/.test(e)?"amber":/偏快|太快|减速|刹车|制动点|提前|偏早|偏晚|晚点/.test(e)?"warning":/完成|已到站|停准|准点|可以发车|已开门|欢迎/.test(e)?"success":"info"}function Hy({toastRoot:n=null,vignetteRoot:e=null,motion:t=!0,now:i=()=>globalThis.performance?.now?.()??Date.now(),schedule:r=(a,o)=>globalThis.setTimeout(a,o),cancel:s=a=>globalThis.clearTimeout(a)}={}){const a=[];let o=null,c=0,l=0;const d=new Set;function u(g,v){d.forEach(P=>{try{P(g,v)}catch{}})}function h(g){return By(t)+(g.extraMs??0)}function p(){return t?Dn.fadeOut:Dn.reducedFade}function m(g){if(!n||(n.replaceChildren(),!g.title))return;const v=document.createElement("div");v.className=`event-toast event-toast--${g.kind}`,v.dataset.kind=g.kind,v.dataset.motion=t?"1":"0";const P=document.createElement("div");if(P.className="event-toast-title",P.textContent=g.title,v.appendChild(P),g.subtitle){const H=document.createElement("div");H.className="event-toast-subtitle",H.textContent=g.subtitle,v.appendChild(H)}n.appendChild(v),o&&(o.el=v);const I=h(g)-p(),B=r(()=>{o?.item===g&&v.classList.add("is-leaving")},Math.max(0,I));o&&(o.fadeTimer=B)}function _(){if(o||a.length===0)return;const g=a.shift(),v=h(g);o={item:g,startedAt:i(),endsAt:i()+v,timer:0,el:null},c+=1,m(g),g.onShow?.(g),u("show",g),o.timer=r(x,v),a.length>0&&M()}function x(){if(!o)return;const{item:g}=o;o=null,n&&n.replaceChildren(),g.onHide?.(g),u("hide",g),_()}function f(g){if(!g)return null;const v={kind:"success",...g,title:nh(g.title??""),subtitle:g.subtitle?nh(g.subtitle):""};return a.push(v),o&&M(),_(),v}function M(){if(!o||o.item.sticky||o.handoff)return;const g=i()-o.startedAt,v=Math.max(0,Dn.minShow-g),P=i()+v+Dn.replaceFade;if(P>=o.endsAt)return;o.handoff=!0,s(o.timer);const I=o;r(()=>{o===I&&I.el?.classList.add("is-replaced")},v),o.endsAt=P,o.timer=r(x,v+Dn.replaceFade)}function b(){return!!o}function T(){if(!o)return 0;const g=a.reduce((v,P)=>v+h(P),0);return Math.max(0,o.endsAt-i())+g}function w(){e&&(e.classList.remove("is-active","is-static"),e.offsetWidth,e.classList.add(t?"is-active":"is-static"),l&&s(l),l=r(()=>{e.classList.remove("is-active","is-static"),l=0},t?950:600))}let y=null;function R(g=!0){if(g&&o&&y==null)s(o.timer),o.fadeTimer&&s(o.fadeTimer),y=Math.max(0,o.endsAt-i()),o.el?.classList.remove("is-leaving"),o.el?.getAnimations?.().forEach(v=>{try{v.finish()}catch{v.pause()}}),y=Math.max(y,p());else if(!g&&y!=null){if(o){o.endsAt=i()+y,o.timer=r(x,y);const v=o;o.fadeTimer=r(()=>{o===v&&!v.handoff&&v.el?.classList.add("is-leaving")},Math.max(0,y-p()))}y=null}return y!=null}function L(){y=null,a.length=0,o?.timer&&s(o.timer),o=null,n&&n.replaceChildren(),e&&e.classList.remove("is-active","is-static"),u("clear",null)}return{pushToast:f,isToastActive:b,remainingMs:T,flashVignette:w,clear:L,hold:R,onEvent(g){return d.add(g),()=>d.delete(g)},getQueueLength:()=>a.length+(o?1:0),getCurrent:()=>o?{...o.item}:null,getShownCount:()=>c,motion:t}}const cs=80,Fp=0,Wl=100,ih=.7,Ja=70,Vy=1.2,Wy=2,Xy=.3,rh=15,Yy=5,qy=15,sh=20,$y=1,Bc=Object.freeze({emergencyBrake:-8,harshBrake:-4,smoothStop:6,averageStop:1,punctual:4,late:-4,lateDoor:-5,trappedPassenger:-10,longWait:-2,smoothDriving:1}),jy=Object.freeze({harshBrake:4e3}),Bp=(n,e,t)=>Math.max(e,Math.min(t,Number(n)||0));function _o(n){const e=Bp(n,Fp,Wl);return e<Ja?ih+e/Ja*(1-ih):1+(e-Ja)/(Wl-Ja)*(Vy-1)}function Ky({rewardStarsRaw:n=0,weatherMultiplier:e=1,satisfaction:t=cs}={}){return Math.round(Math.max(0,n)*Math.max(0,e)*_o(t))}function Zy(){let n=cs,e=[],t=new Map,i=0,r=0,s=0,a=0;function o(u,h,p={}){const m=n;return n=Bp(n+h,Fp,Wl),e.push({eventKind:u,delta:n-m,value:n,meta:{...p}}),n}function c(u,h={}){const p=Bc[u];if(p==null)return{applied:!1,value:n};const m=Number(h.now)||0,_=jy[u];if(_!=null){const x=t.get(u);if(x!=null&&m-x<_)return{applied:!1,value:n};t.set(u,m)}return{applied:!0,value:o(u,p,h)}}function l(u,h={}){const p=Math.max(0,Number(u)||0),m=[];if(p===0)return m;const _=Math.max(0,Number(h.speed)||0),x=Math.max(0,Number(h.deceleration)||0),f=!!h.emergency;let M=!1;if(!f&&x>=Wy&&_>0?(a+=p,a>=Xy&&(M=!0)):a=0,M&&h.onboard!==0&&c("harshBrake",{now:h.now}).applied&&m.push("harshBrake"),_>$y&&!M&&!f)for(i+=p;i>=sh;)i-=sh,o("smoothDriving",Bc.smoothDriving),m.push("smoothDriving");else(M||f)&&(i=0);const b=Number(h.stationDistance??1/0)>qy;if(_<.05&&b&&!h.departureHold){r+=p;const T=r<rh?0:1+Math.floor((r-rh)/Yy);for(;s<T;)s+=1,o("longWait",Bc.longWait),m.push("longWait")}else r=0,s=0;return m}function d(){n=cs,e=[],t=new Map,i=0,r=0,s=0,a=0}return{reset:d,apply:c,tick:l,getValue:()=>n,getHistory:()=>e.map(u=>({...u,meta:{...u.meta}})),starMultiplier:()=>_o(n),getState:()=>({value:n,multiplier:_o(n),events:e.length})}}const zc=Object.freeze({popMs:200,holdMs:1200,fadeMs:300,angryHoldMs:2e3,reducedFadeMs:150}),Jy=800,zp=6,Qy=25,eE=Object.freeze({angry:5,unhappy:4,neutral:3,like:2,happy:1}),ah=Object.freeze({happy:"😊",like:"👍",neutral:"😐",unhappy:"😣",angry:"💢"});function tE({root:n=null,motion:e=!0,now:t=()=>performance.now(),maxActive:i=zp}={}){const r=[],s=[],a=new Map;let o=0,c=!!e,l=0;function d(){if(!n||typeof document>"u"){const T={hidden:!0,stub:!0};return r.push(T),T}const f=document.createElement("div");f.className="passenger-bubble",f.hidden=!0;const M=document.createElement("span");M.className="passenger-bubble-body";const b=document.createElement("span");return b.className="passenger-bubble-icon",M.appendChild(b),f.appendChild(M),n.appendChild(f),r.push(f),f}function u(){return r.find(f=>f.hidden)??(r.length<i?d():null)}function h(f){f.node.hidden=!0,f.node.stub||(f.node.className="passenger-bubble",f.node.style.cssText="");const M=s.indexOf(f);M>=0&&s.splice(M,1)}function p(f,M,b){const T=eE[f];if(s.length>=i){const R=[...s].sort((L,g)=>L.priority-g.priority||L.bornAt-g.bornAt)[0];if(R.priority>T||R.priority===T&&f!=="angry")return null;h(R)}const w=u();if(!w)return null;w.hidden=!1,w.stub||(w.querySelector(".passenger-bubble-icon").textContent=ah[f],w.className=`passenger-bubble is-${f} ${c?"has-pop-motion":"no-pop-motion"}`,w.dataset.kind=f,w.style.visibility="hidden");const y={id:++o,kind:f,priority:T,node:w,anchor:M,bornAt:b,holdMs:f==="angry"?zc.angryHoldMs:zc.holdMs,fading:!1};return s.push(y),l+=1,y}function m(f,M=[],b=M.length,T=t()){if(!ah[f])return 0;const w=a.get(f);if(f!=="angry"&&w!=null&&T-w<Jy)return 0;let y=0;for(const R of M.slice(0,Math.max(0,b)))p(f,R,T)&&(y+=1);return y>0&&a.set(f,T),y}function _(f,M=t()){for(const b of[...s]){const T=M-b.bornAt;if(T>=b.holdMs+zc.fadeMs){h(b);continue}if(!b.fading&&T>=b.holdMs&&(b.fading=!0,b.node.stub||b.node.classList.add("is-fading")),b.node.stub||!f)continue;const w=b.anchor?.screen?{x:b.anchor.screen[0],y:b.anchor.screen[1]}:f(b.anchor);w?(b.node.style.visibility="visible",b.node.style.transform=`translate3d(${Math.round(w.x)}px, ${Math.round(w.y)}px, 0)`):b.node.style.visibility="hidden"}}function x(){for(const f of[...s])h(f);a.clear()}return{triggerGroup:m,update:_,clear:x,setMotion(f){c=!!f},getState:()=>({count:s.length,maxActive:i,totalShown:l,active:s.map(f=>({id:f.id,kind:f.kind,priority:f.priority,bornAt:f.bornAt,holdMs:f.holdMs,fading:f.fading}))})}}const Uu=16,Ou=.8,Ho=1.5,Fu=.04,Bu=3.5,nE=Object.freeze({accel:Ou,brake:Ho,emergency:Bu,coast:Fu,maxSpeed:Uu}),kp=3/3.6,iE=.001,Qa=1.5,oh=2,rE=2,sE=60,Gp=2*Math.PI*50,Xl=Gp*(240/360),ch=document.getElementById("speed"),lh=document.getElementById("next-dist"),uh=document.getElementById("next-name"),dh=document.getElementById("current-name"),fh=document.getElementById("route-next"),rr=document.getElementById("speedo-arc"),hh=document.getElementById("hud-progress"),vo=document.getElementById("btn-doors"),ph=document.querySelector(".hud-arrow"),Ki=document.querySelector("#stop-hint"),li=document.getElementById("door-status"),mh=document.querySelector("#punctuality"),xh=document.querySelector("#total-score"),Br=document.getElementById("stop-bar-marker"),Oi=document.querySelector("#result-panel"),So=document.querySelector("#result-score"),Hn=document.getElementById("result-stars"),ls=document.getElementById("result-table-body"),Mo=document.getElementById("result-passengers"),gh=document.querySelector("#btn-restart"),us=document.getElementById("btn-camera"),ds=document.getElementById("turnback-panel"),_h=document.getElementById("btn-turnback"),aE=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,Rt=zy(window.location.search,aE),bo=ky(window.location.search);document.documentElement.dataset.fx=Rt?"1":"0";const _i=Fy();new URLSearchParams(window.location.search).get("resetProgress")==="1"&&(Ty(),_i.reset(),uy());const Vo=new URLSearchParams(window.location.search).get("unlockAll")==="1",cn=ly();function Ss(n=cn){return dy(_i.getState(),n,{unlockAll:Vo})}const gn=Hy({toastRoot:document.getElementById("event-toast-layer"),vignetteRoot:document.getElementById("emergency-vignette"),motion:Rt});function oo(n,e){if(!n||!Rt)return;n.classList.remove(e),n.offsetWidth,n.classList.add(e);const t=()=>{n.classList.remove(e),n.removeEventListener("animationend",t)};n.addEventListener("animationend",t)}const Yl=Nb(),Wo=Ob(),zu=Fb(),Hp=Bb();let yo=0,$s=0,aa=0,vh=0,kr=null,ks=1/0;const oE=600,cE=500,wt={from:0,to:0,start:0,shown:0},Jr=document.querySelector(".hud-score"),Eo=document.getElementById("hud");function ku(){if(!Eo)return;const n=Math.round(Eo.getBoundingClientRect().bottom);document.documentElement.style.setProperty("--hud-bottom",`${n}px`)}Eo&&"ResizeObserver"in window&&new ResizeObserver(ku).observe(Eo);window.addEventListener("resize",ku);ku();let kc="",Sh=null,Gc="";rr&&(rr.style.strokeDasharray=`${Xl} ${Gp}`,rr.style.strokeDashoffset=String(Xl));const Zn=window.matchMedia("(max-width: 650px)").matches,Vp=Zn?1.5:2,Mh=Zn?1024:2048,Mt=new uM({antialias:!0});Mt.setPixelRatio(Math.min(window.devicePixelRatio||1,Vp));Mt.setSize(window.innerWidth,window.innerHeight);Mt.outputColorSpace=Ot;Mt.toneMapping=kh;Mt.toneMappingExposure=1.05;Mt.shadowMap.enabled=!0;Mt.shadowMap.type=zh;document.body.prepend(Mt.domElement);const yn=new rx,Xt=new xn(55,window.innerWidth/window.innerHeight,.1,1200);yn.add(Xt);function lE(){const n={topColor:{value:new Pe("#5c3a62")},horizonColor:{value:new Pe("#f0a070")},bottomColor:{value:new Pe("#e08a62")}},e=new Qn({uniforms:n,side:Kt,fog:!1,depthWrite:!1,vertexShader:`
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition).y;
        vec3 col = mix(horizonColor, bottomColor, smoothstep(0.0, -0.4, h));
        col = mix(col, topColor, smoothstep(0.05, 0.75, h));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `}),t=new ht(new fa(600,24,16),e);return t.name="dusk-sky",t}function uE(){const n=new un;n.name="lights";const e=new _x(16762016,4016696,.55);n.add(e);const t=new Mx(16770252,.28);n.add(t);const i=new Hd(16765600,1.35);i.position.set(-70,28,40),i.castShadow=!0,i.shadow.mapSize.set(Mh,Mh),i.shadow.camera.near=10,i.shadow.camera.far=260,i.shadow.camera.left=-80,i.shadow.camera.right=80,i.shadow.camera.top=80,i.shadow.camera.bottom=-80,i.shadow.bias=-4e-4,i.shadow.normalBias=.04,n.add(i),n.add(i.target);const r=new Hd(11832016,.25);return r.position.set(40,16,-30),n.add(r),{group:n,sun:i}}const Gu=lE();yn.add(Gu);const{group:Wp,sun:bh}=uE();yn.add(Wp);const Xp=CM();yn.add(Xp);const ql=Xp.userData.signMaterials??[],qn=eb({renderer:Mt,mobile:Zn});yn.add(qn.group);const Je=vM();Je.position.set(0,0,mo);yn.add(Je);const Un=tb({accelButton:document.getElementById("btn-accel"),brakeButton:document.getElementById("btn-brake"),emergencyButton:document.getElementById("btn-emergency"),doorButton:vo,resetButton:document.getElementById("btn-reset"),weatherButton:document.getElementById("btn-weather")}),Yp=Object.freeze([0,58,124,191]),dE=Object.freeze([0,62,128,191]),ur=new URLSearchParams(window.location.search),$l=ur.get("weather"),Hu=Ss();let gr=Cp.includes($l)&&Hu.isUnlocked(`weather:${$l}`);const Hc=ur.get("time"),Vc=ur.get("livery");let _n=go.includes(Hc)&&Hu.isUnlocked(`time:${Hc}`)?Hc:"dusk",Qr=mM.includes(Vc)&&Hu.isUnlocked(`livery:${Vc}`)?Vc:"classic";gp(Je,Qr);_p(Je,_n);qn.setTime(_n);document.body.dataset.time=_n;let oa=ur.get("departHold")!=="0";const Vu=ur.get("doorSound")!=="0"&&ur.get("sound")!=="0";let Fn=tn.map((n,e)=>({...n,scheduledArrival:Yp[e]})),nt=Tu(Fn,{departureHold:oa});const Ft=cb(20261128),dn=yb({scene:yn,stations:tn,mobile:Zn}),ha=(tn.length-1)*2*100;let yt="closed",Bt=0,fs=1,vn=0,En=!1,ca=!1,js=null,Bn=1,dr="outbound",$n=null,Wu=null,Tn=!1;const dt=Ib({camera:Xt,tram:Je,mobile:Zn}),kt=Zy();let Ni=0,jl=!1,Gr=cs;const Ds=document.getElementById("satisfaction-meter"),yh=document.getElementById("satisfaction-face"),Wc=document.getElementById("satisfaction-fill"),Ks=document.getElementById("result-satisfaction"),Xo=tE({root:document.getElementById("passenger-bubbles"),motion:Rt,maxActive:zp}),Zi=new G;function fE(n){return n>=90?"😄":n>=70?"🙂":n>=40?"😐":"😣"}function hE(n){return n<40?"low":n<70?"medium":n<90?"good":"excellent"}function To(){const n=Math.round(kt.getValue());n===Gr&&Ds?.getAttribute("aria-valuenow")===String(n)||(Wc&&(Wc.style.width=`${n}%`,Wc.dataset.level=hE(n)),yh&&(yh.textContent=fE(n)),Ds&&(Ds.setAttribute("aria-valuenow",String(n)),Ds.title=`乘客满意度 ${n}%`,n!==Gr&&Gr>=0&&oo(Ds,n>Gr?"is-increasing":"is-decreasing")),Gr=n)}function qp(n){const e=typeof n?.get=="function"?n.get():n;if(!e)return null;if(e.screen)return{x:e.screen[0],y:e.screen[1]};if(Zi.set(e.x,e.y,e.z),Xt.position.distanceTo(Zi)>Qy||(Zi.project(Xt),Zi.z<-1||Zi.z>1))return null;const t=(Zi.x*.5+.5)*window.innerWidth,i=(-Zi.y*.5+.5)*window.innerHeight;return pE(t,i)?{x:t,y:i}:null}let Eh=[],Th=-1;function pE(n,e){const t=window.innerWidth,i=window.innerHeight;if(n<20||n>t-20||e<36||e>i*.7)return!1;const r=performance.now();return r-Th>500&&(Th=r,Eh=[...document.querySelectorAll("#touch-controls button")].filter(s=>s.offsetParent).map(s=>s.getBoundingClientRect())),!Eh.some(s=>n+18>s.left&&n-18<s.right&&e>s.top&&e-34<s.bottom)}function $p(n){return Array.from({length:n},(e,t)=>({get(){if(dt.getMode()==="cab"){const r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hud-bottom"))||120,s=window.innerWidth,a=Zn?36:46,o=s*(Zn?.3:.4)-(n-1)*a/2,c=Math.min(r+(Zn?120:70),window.innerHeight*.33);return{screen:[o+t*a,c]}}const i=((t+.5)/n-.5)*(Qt*.7);return{x:Je.position.x,y:3.25,z:Je.position.z+i}}}))}function mE(n){const e=dn.getStationPassengerAnchors(void 0,6).filter(t=>qp(t));if(e.length===0)return $p(n);for(let t=e.length-1;t>0;t-=1){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e.slice(0,n)}function hi(n,e,t){const i=e==="cabin"?$p(t):mE(t);return Xo.triggerGroup(n,i,t,Ni)}function Kl(){Xo.update(qp,Ni)}function xE(n){if(!n||n.missed)return;const e=Ni;n.unfinishedPassengers>0&&(kt.apply("trappedPassenger",{now:e}),hi("angry","platform",Math.min(3,n.unfinishedPassengers))),n.lateOpenPenalty>0&&(kt.apply("lateDoor",{now:e}),hi("unhappy","cabin",2));const t=xr(n);n.error<=1&&n.smoothness>=10&&!n.emergencyUsed?(kt.apply("smoothStop",{now:e}),hi(Math.random()<.5?"happy":"like","platform",3)):t.badges.some(r=>r.level==="fair")&&(kt.apply("averageStop",{now:e}),hi("neutral","platform",2)),Math.abs(n.arrivalError??1/0)<=10?(kt.apply("punctual",{now:e}),hi("like","platform",2)):(n.arrivalError??0)>30&&kt.apply("late",{now:e})}function gE(n){let e=1/0;for(const t of tn)e=Math.min(e,Math.abs(n-t.z));return e}function _E(){kt.reset(),jl=!1,Xo.clear(),Gr=-1,To()}const at=ay({scene:yn,sky:Gu,lights:Wp,mobile:Zn,initial:gr?$l:"clear",wipeMaskMap:dt.getWipeMaskMap(),wipeFreshUniform:dt.getWipeFreshUniform(),isCabMode:()=>dt.getMode()==="cab",getWipeScreenTransform:()=>dt.updateWipeScreenTransform(),initialTime:_n});gr||at.randomize();m0(at.getState().type);qn.setWeather(at.getState().type);nt.setWeather(at.getState().type);dn.setWeather(at.getState().type);const Ah=document.getElementById("weather-icon"),wh=document.getElementById("weather-label"),Xc=document.getElementById("weather-hint");let qe=0,Sn="",pi=0,Ui=!1,Yo=0,Ao=!1,Fi=null,hs=null;const jp=new yx;let Ch=0;const vE=1e3/30;function Pi(n,e=!1){Bt=Xn.clamp(n,0,1),Je.userData.setDoorAnimation?.(Bt,fs,e)}function Xu(){if(!Vu||js)return;const n=window.AudioContext||window.webkitAudioContext;if(n)try{js=new n}catch{js=null}}function SE(){if(!Vu||!js)return;const n=js;n.state==="suspended"&&n.resume().catch(()=>{});try{const e=n.createOscillator(),t=n.createGain();e.type="sine",e.frequency.value=880,t.gain.setValueAtTime(1e-4,n.currentTime),t.gain.exponentialRampToValueAtTime(.12,n.currentTime+.025),t.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+.18),e.connect(t),t.connect(n.destination),e.start(),e.stop(n.currentTime+.2)}catch{}}function ME(){if(yt!=="open"||!nt.canCloseDoors()){vn=0,En=!1;return}const n=Ft.getState(),e=n.remainingAlighting+n.remainingBoarding,t=Ft.finishStop(),i=nt.closeDoors(t.score,{unfinishedCount:e});if(!i.success){on(i.reason??"现在还不能关门。");return}Yo+=(t.boarded??0)+(t.alighted??0),yt="closing",En=!1,vn=0,Bt=1;const r=i.result;r.unfinishedPassengers>0&&r.passengerPenalty>0&&gn.pushToast({kind:"danger",title:`夹到乘客 -${r.passengerPenalty}`,subtitle:`${r.unfinishedPassengers} 人未完成上下客`,sticky:!0}),r.lateOpenPenalty>0&&gn.pushToast({kind:"danger",title:`开门晚 -${r.lateOpenPenalty}`,subtitle:"停稳后 8 秒内开门",sticky:!0}),n0(r),xE(r),$u(),e>0?(li?.classList.add("is-violation"),on(`有乘客未上完：${e} 人未完成 · 上下客 ${r.passengers}/10 分`,5)):r.lateOpenPenalty>0?on(`开门过晚 · 上下客扣 ${r.lateOpenPenalty} 分`,5):on(`${r.stationName}：乘客交换完成 · 上下客 10/10 分`,5),i.summary.completed&&(ca=!0)}function co(n){let e=Math.max(0,n),t=0;for(;e>0&&t<8;){if(t+=1,vn>0){En=!0;const i=Math.floor(performance.now()/(1e3/(rE*2)))%2===0;if(Pi(1,i),e<vn){vn-=e,e=0;break}e-=vn,vn=0,ME();continue}if(yt==="opening"){const i=(1-Bt)*Qa;if(e<i){Bt+=e/Qa,Pi(Bt),e=0;break}e-=i,Bt=1,yt="open",Pi(1);continue}if(yt==="closing"){const i=Bt*Qa;if(e<i){Bt=Math.max(0,Bt-e/Qa),Pi(Bt),e=0;break}e-=i,Bt=0,yt="closed",En=!1,Pi(0),ca&&(ca=!1,b0());break}break}}function bE(n){const e=performance.now();if(n!==wt.to&&(!Rt||n<wt.to?(wt.from=n,wt.to=n,wt.start=0):(wt.from=wt.shown,wt.to=n,wt.start=e+cE)),!wt.start)return wt.shown=n,Jr?.classList.remove("score-rolling"),n;const t=(e-wt.start)/oE;if(t>=1)return wt.start=0,wt.shown=n,Jr?.classList.remove("score-rolling"),n;const i=t<=0?0:1-(1-t)**3;return wt.shown=wt.from+(wt.to-wt.from)*i,Jr?.classList.toggle("score-rolling",t>0),Math.round(wt.shown)}function Kp(n,e){if(n>0){const s=(qe-yo)/n;$s+=(s-$s)*Math.min(1,n*12)}yo=qe,Yl.setTarget(zb($s));const t=Yl.update(n,Rt),i=Wo.update(n,Je.position.z,qe,Rt),r=zu.update(n,e,Rt);r.triggered&&gn.flashVignette(),dt.setMotionOffset({z:t,y:i,shakeX:r.x,shakeY:r.y})}function Zp(n){if(ql.length===0)return;vh+=n;const e=nt.getState(Je.position.z,qe),t=e.doorsOpen||yt!=="closed",i=Fn[e.targetIndex];t&&i?(kr=i.z,ks=0):kr!=null&&(ks+=n,ks>=1&&(kr=null));for(const r of ql){let s=0;kr!=null&&r.z===kr?s=_f({doorsOpen:t,sinceDeparture:ks}):!e.completed&&!Tn&&i&&r.z===i.z&&(s=_f({distance:e.distance,stopped:qe<.1,time:vh,motion:Rt})),Math.abs(r.material.emissiveIntensity-s)>.001&&(r.material.emissiveIntensity=s)}}function Yc(){const n=Au(Ft.getState().onboard),e=p0();return{...n,accel:Ou*n.accelerationFactor,brakeDecel:Ho*e*n.brakeFactor,emergencyDecel:Bu*e*n.emergencyFactor,coast:Fu*n.coastFactor}}const qc=document.getElementById("load-meter"),Rh=document.getElementById("load-value"),Ph=document.getElementById("load-fill");let Zl="";function yE(n){if(!qc)return;const e=`${n.onboard}|${n.heavy}`;e!==Zl&&(Zl=e,Rh&&(Rh.innerHTML=`<span id="passengers">${n.onboard}</span> / ${n.capacity}`),Ph&&(Ph.style.transform=`scaleX(${n.loadRatio.toFixed(3)})`),qc.classList.toggle("is-heavy",n.heavy),qc.title=n.heavy?`载客 ${Math.round(n.loadRatio*100)}% · 制动距离变长`:`载客 ${Math.round(n.loadRatio*100)}%`)}const ir=document.getElementById("stop-rating-layer"),Wr=Sy(),Jl=250,wo=new Set,sr=[];function Jp(n){sr.push(n),sr.length>200&&sr.splice(0,sr.length-200)}let es=null,Yu=0;const EE={accuracy:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" class="fill"/></svg>',punctuality:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',smoothness:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9c3-2 6 2 9 0s6-2 9 0"/><path d="M3 15h18"/></svg>'};function Qp(){if(!bo||es)return;const n=window.AudioContext||window.webkitAudioContext;if(n)try{es=new n}catch{es=null}}window.addEventListener("pointerdown",Qp,{once:!0});window.addEventListener("keydown",Qp,{once:!0});function TE(n){const e=My[n],t={level:n,notes:e?.notes??[],played:!1};if(Jp({type:"sound",...t}),!bo||!es||!e||e.notes.length===0)return t;try{const i=es,r=i.currentTime+.01;e.notes.forEach((s,a)=>{const o=i.createOscillator(),c=i.createGain(),l=r+a*e.gap;o.type="sine",o.frequency.value=s,c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(e.gain,l+.012),c.gain.exponentialRampToValueAtTime(5e-4,l+.22),o.connect(c).connect(i.destination),o.start(l),o.stop(l+.24)}),sr[sr.length-1].played=!0}catch{}return t}function e0(){wo.forEach(n=>clearTimeout(n)),wo.clear()}function Lh(n,e){const t=setTimeout(()=>{wo.delete(t),n()},e);return wo.add(t),t}function AE(n,e,t){if(!Rt||!n||!Jr)return;const i=n.getBoundingClientRect(),r=Jr.getBoundingClientRect();if(!r.width)return;const s=document.createElement("div");s.className="rating-fly",s.textContent=e,s.style.color=t,s.style.left=`${i.left+i.width/2}px`,s.style.top=`${i.top-6}px`,document.body.appendChild(s);const a=r.left+r.width/2-(i.left+i.width/2),o=r.top+r.height/2-(i.top-6),c=s.animate([{transform:"translate(-50%, -100%) scale(1)",opacity:1},{transform:`translate(calc(-50% + ${a*.35}px), calc(-100% + ${o*.15-40}px)) scale(1.05)`,opacity:1,offset:.35},{transform:`translate(calc(-50% + ${a}px), calc(-100% + ${o}px)) scale(0.6)`,opacity:.2}],{duration:500,easing:"cubic-bezier(.4,0,.6,1)",fill:"forwards"});c.onfinish=()=>s.remove()}const wE={perfect:"#FFC94A",good:"#D9DDE6",fair:"#C98B5A",miss:"#6B6F78"};function CE(n,e){if(!ir)return;e0(),ir.replaceChildren(),ir.dataset.motion=Rt?"1":"0";const t=document.createElement("div");if(t.className="stop-rating-row",n.badges.forEach((i,r)=>{const s=document.createElement("div");s.className=`rating-stamp rating-stamp--${i.level}`,s.dataset.rating=i.id,s.dataset.level=i.level,s.innerHTML=`<span class="rating-disc">${EE[i.id]}</span><span class="rating-name">${i.label}</span><span class="rating-label">${Hl[i.level]}</span>`,t.appendChild(s),Lh(()=>{s.classList.add("is-shown"),TE(i.level),i.points>0&&AE(s,`+${i.points}`,wE[i.level])},r*Jl)}),e.count>=2){const i=document.createElement("div");i.className="rating-combo-tag",i.textContent=`🔥×${e.count}`,t.appendChild(i),Lh(()=>i.classList.add("is-shown"),Jl*3)}else if(e.broke){const i=document.createElement("div");i.className="rating-combo-tag is-breaking";for(let r=0;r<6;r+=1){const s=document.createElement("span");s.className="rating-shard",s.style.setProperty("--i",String(r)),s.textContent=r===0?"🔥":"",i.appendChild(s)}t.appendChild(i)}Yu=e.count,ir.appendChild(t),ir.hidden=!1}function t0(){ir&&ir.replaceChildren()}function n0(n){const e=xr(n),t=Wr.register(e.allPerfect),i=by(n,e,t.count);return Jp({type:"stop",station:n.stationName,levels:e.badges.map(r=>r.level),points:e.badges.map(r=>r.points),allPerfect:e.allPerfect,combo:t.count,broke:t.broke,toast:i.title}),gn.pushToast({...i,sticky:!0,extraMs:Jl*2+400,onShow:()=>CE(e,t),onHide:t0}),{rating:e,comboInfo:t,toast:i}}const RE={"brake-pad":'<path d="M4 16a8 8 0 0 1 16 0"/><path d="M8 16a4 4 0 0 1 8 0"/><path d="M4 16h4M16 16h4"/><circle cx="12" cy="16" r="1.2" class="fill"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" class="fill"/>',"snow-clock":'<path d="M9 2.5v13M3.4 5.8l11.2 6.4M3.4 12.2l11.2-6.4"/><circle cx="17" cy="17" r="4.5"/><path d="M17 14.8V17l1.6 1.2"/>',lamp:'<path d="M12 22V10"/><path d="M8.5 22h7"/><path d="M8 10h8l-1.6-4.5H9.6z"/><path d="M5 9.5l-2.2-.8M19 9.5l2.2-.8M12 3.2V1.6"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14.5c1.1 1.5 2.4 2.2 4 2.2s2.9-.7 4-2.2"/><path d="M9 9.5v.5M15 9.5v.5"/>',door:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18"/><path d="M9.6 11.5v1.5M14.4 11.5v1.5"/>',tram:'<rect x="6" y="5" width="12" height="13" rx="3"/><path d="M6 11.5h12"/><path d="M9.2 21.5l1-3.5M14.8 21.5l-1-3.5"/><path d="M10 2.2h4M12 2.2V5"/><circle cx="9.5" cy="14.8" r=".9" class="fill"/><circle cx="14.5" cy="14.8" r=".9" class="fill"/>',bolt:'<path d="M13.5 2L5 13.5h6L10 22l9-12.5h-6.2z"/>'},Gs=Object.freeze({slideIn:300,hold:2500,slideOut:300,deferMs:1400}),ei=document.getElementById("badge-wall"),$c=document.getElementById("badge-wall-content"),Dh=document.getElementById("badge-progress-text"),Ih=document.getElementById("badge-progress-fill"),Ql=document.getElementById("badge-toast-layer"),la=[],Nh=new Set,i0=[],qu=new Set;let ua=!1,Co=0,Ro=null;function $u(){const n=nt.getSummary().results;for(let e=Co;e<n.length;e+=1)for(const t of _i.recordStop(n[e]))Po(t);Co=n.length}function r0(n,{unlocked:e=!0,size:t="wall"}={}){const i=document.createElement("div");if(i.className=`badge-hex badge-hex--${t} badge-cat--${n.category}${e?"":" is-locked"}`,e&&i.style.setProperty("--badge-color",n.color),i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${RE[n.icon]??""}</svg>`,t==="wall"){const r=document.createElement("span");r.className="badge-ribbon",r.textContent=n.name,i.appendChild(r)}return i}function eu(n,e){const t=setTimeout(()=>{Nh.delete(t),n()},e);Nh.add(t)}function Po(n){n&&(la.push(n),n.kind!=="unlock"&&qu.add(n.id),s0())}function PE(n){const e=document.createElement("span");if(e.className="unlock-toast-icon",e.setAttribute("aria-hidden","true"),n.type==="livery"){const s=Si[n.value]??Si.classic;e.classList.add("is-livery"),e.style.setProperty("--livery-body",s.body),e.style.setProperty("--livery-skirt",s.skirt),e.style.setProperty("--livery-accent",s.stripeFrom??s.pinstripe??s.accent)}else e.textContent=n.type==="time"?"🌙":"❄";const t=document.createElement("div");t.className="badge-toast-text";const i=document.createElement("small");i.textContent=n.title;const r=document.createElement("strong");return r.textContent=n.name,t.append(i,r),[e,t]}function s0(){if(ua||!la.length)return;ua=!0;const n=gn.isToastActive()?Gs.deferMs:0;eu(()=>LE(la.shift(),n),n)}function LE(n,e){if(!Ql||!n){ua=!1;return}const t=document.createElement("div");if(t.className=n.kind==="unlock"?"badge-toast unlock-toast":"badge-toast",t.setAttribute("role","status"),t.dataset.badge=n.id,n.kind==="unlock"&&(t.dataset.unlock=n.id),t.dataset.motion=Rt?"1":"0",n.kind==="unlock")t.append(...PE(n));else{const s=r0(n,{size:"toast"});s.classList.add("is-unlocking");const a=document.createElement("div");a.className="badge-toast-text",a.innerHTML="<small>解锁成就</small>";const o=document.createElement("strong");o.textContent=n.name,a.appendChild(o),t.append(s,a)}Ql.replaceChildren(t),i0.push({id:n.id,kind:n.kind??"badge",delayed:e,at:performance.now()});const i=Rt?Gs.slideIn:150,r=Rt?Gs.slideOut:150;eu(()=>t.classList.add("is-leaving"),i+Gs.hold),eu(()=>{t.remove(),ua=!1,s0()},i+Gs.hold+r)}function DE(){if(!$c)return;const n=_i.getState(),e=new Set(n.unlocked),t=Yn.filter(i=>e.has(i.id)).length;Dh&&(Dh.textContent=`已解锁 ${t} / ${Yn.length}`),Ih&&(Ih.style.width=`${t/Yn.length*100}%`),$c.replaceChildren();for(const i of Up){const r=Yn.filter(c=>c.category===i.id);if(!r.length)continue;const s=document.createElement("section");s.className="badge-group";const a=document.createElement("h3");a.className="badge-category-title",a.style.setProperty("--badge-color",i.color),a.textContent=i.label;const o=document.createElement("div");o.className="badge-grid";for(const c of r){const l=e.has(c.id),d=document.createElement("article");d.className=`badge-item ${l?"is-unlocked":"is-locked"}`,d.dataset.badge=c.id;const u=r0(c,{unlocked:l});l&&qu.has(c.id)&&u.classList.add("is-unlocking");const h=document.createElement("small");h.textContent=l?"已解锁":c.condition,d.setAttribute("aria-label",`${c.name}：${l?"已解锁":`未解锁，${c.condition}`}`),d.append(u,h),o.appendChild(d)}s.append(a,o),$c.appendChild(s)}}function Lo(){const e=`${_i.getState().unlocked.length} / ${Yn.length}`;document.querySelectorAll("[data-badge-count]").forEach(t=>{t.textContent=e})}function a0(){DE(),qu.clear(),ei&&(ei.hidden=!1),document.getElementById("btn-close-badge-wall")?.focus({preventScroll:!0})}function qo(){ei&&(ei.hidden=!0)}for(const n of["btn-badge-wall","btn-guide-badges"])document.getElementById(n)?.addEventListener("click",e=>{e.stopPropagation(),a0()});document.getElementById("btn-close-badge-wall")?.addEventListener("click",qo);ei?.addEventListener("click",n=>{n.target===ei&&qo()});window.addEventListener("keydown",n=>{n.key==="Escape"&&ei&&!ei.hidden&&(qo(),n.stopImmediatePropagation())});Lo();const Pt=document.getElementById("setup-panel"),o0=document.getElementById("setup-weather"),c0=document.getElementById("setup-liveries"),l0=document.getElementById("setup-time"),IE=Object.freeze([{id:"clear",label:"晴",icon:"☀️"},{id:"rain",label:"小雨",icon:"🌧"},{id:"fog",label:"雾",icon:"🌫"},{id:"snow",label:"小雪",icon:"❄️"},{id:"heavysnow",label:"大雪",icon:"🌨"}]),NE=Object.freeze([{id:"dusk",label:"黄昏",icon:"🌆"},{id:"night",label:"夜班",icon:"🌙"}]);let Bi=null,lo=null;function UE(){return{weather:at.getState().type,livery:Qr,time:_n}}function ju(){const n=Ss(),e=a=>n.definitions.find(o=>o.id===a),t=a=>e(a)?.shortCondition??e(a)?.condition??"尚未解锁",i=a=>e(a)?.condition??"尚未解锁";function r(a){Pt?.querySelectorAll(".setup-option.is-tip-visible").forEach(o=>{o!==a&&o.classList.remove("is-tip-visible")})}function s(a,o,c,l){if(a){a.replaceChildren();for(const d of c){const u=`${o}:${d.id}`,h=n.isUnlocked(u),p=Bi[o]===d.id,m=document.createElement("button");m.type="button",m.className=`setup-option setup-${o}-option${h?"":" is-locked"}${p?" is-selected":""}`,m.dataset.type=o,m.dataset.value=d.id,m.setAttribute("role","radio"),m.setAttribute("aria-checked",p?"true":"false"),h||m.setAttribute("aria-disabled","true"),l?.(m,d);const _=document.createElement("span");if(_.className="setup-option-label",_.textContent=d.label,m.appendChild(_),!h){const x=i(u),f=t(u),M=document.createElement("span");M.className="setup-lock-row";const b=document.createElement("span");b.className="setup-lock",b.setAttribute("aria-hidden","true"),b.textContent="🔒";const T=document.createElement("small");T.className="setup-condition",T.textContent=f,M.append(b,T);const w=document.createElement("span");w.className="setup-tooltip",w.setAttribute("role","tooltip"),w.textContent=x,m.append(M,w),m.title=x,m.setAttribute("aria-label",`${d.label}：未解锁，${x}`);let y=0;const R=()=>{r(m),m.classList.add("is-tip-visible")},L=()=>m.classList.remove("is-tip-visible");m.addEventListener("pointerenter",g=>{g.pointerType==="mouse"&&R()}),m.addEventListener("pointerleave",L),m.addEventListener("pointerdown",g=>{g.pointerType!=="mouse"&&(clearTimeout(y),y=window.setTimeout(R,450))}),m.addEventListener("pointerup",()=>clearTimeout(y)),m.addEventListener("pointercancel",()=>clearTimeout(y)),m.addEventListener("contextmenu",g=>g.preventDefault())}m.addEventListener("click",x=>{if(x.stopPropagation(),!h){m.classList.remove("is-shaking"),m.offsetWidth,Rt&&m.classList.add("is-shaking"),m.querySelector(".setup-condition")?.classList.add("is-highlighted"),r(m),m.classList.add("is-tip-visible");return}r(),Bi[o]=d.id,ju(),Pt?.querySelector(`.setup-option[data-type="${o}"][data-value="${d.id}"]`)?.focus({preventScroll:!0})}),a.appendChild(m)}}}s(o0,"weather",IE,(a,o)=>{const c=document.createElement("span");c.className="setup-option-icon",c.textContent=o.icon,a.appendChild(c)}),s(c0,"livery",Object.values(Si).map(a=>({...a,label:a.name})),(a,o)=>{a.style.setProperty("--livery-body",o.body),a.style.setProperty("--livery-skirt",o.skirt),a.style.setProperty("--livery-accent",o.accent),o.stripeFrom&&a.style.setProperty("--livery-stripe",`linear-gradient(90deg, ${o.stripeFrom}, ${o.stripeTo})`),o.pinstripe&&a.style.setProperty("--livery-stripe",o.pinstripe);const c=document.createElement("span");c.className="livery-silhouette",c.setAttribute("aria-hidden","true"),c.innerHTML='<span class="livery-tram-body"></span><span class="livery-tram-window"></span><span class="livery-tram-stripe"></span>',a.appendChild(c)}),s(l0,"time",NE,(a,o)=>{const c=document.createElement("span");c.className="setup-option-icon",c.textContent=o.icon,a.appendChild(c)})}function Ku(){Pt&&(Bi=UE(),ju(),lo=document.activeElement,Pt.hidden=!1,document.getElementById("btn-setup-start")?.focus({preventScroll:!0}))}function pa(){!Pt||Pt.hidden||(Pt.hidden=!0,Bi=null,lo?.isConnected&&lo.focus?.({preventScroll:!0}),lo=null)}function OE(n){const e=hy(n,Ss());return _0(e.livery),g0(e.time),at.getState().type!==e.weather?(gr=!0,at.apply(e.weather)):at.setTime(e.time),hr(),Vo||(cn.selected={...e},Lu(cn)),e}function u0(){if(!Bi)return null;const n=OE(Bi);return pa(),ma(),n}document.getElementById("btn-setup-start")?.addEventListener("click",n=>{n.stopPropagation(),u0()});for(const n of["btn-setup-close","btn-setup-cancel"])document.getElementById(n)?.addEventListener("click",e=>{e.stopPropagation(),pa()});for(const n of["btn-open-setup","btn-result-setup","btn-unlock-banner"])document.getElementById(n)?.addEventListener("click",e=>{e.stopPropagation(),Ku()});Pt?.addEventListener("click",n=>{n.target===Pt&&pa()});window.addEventListener("keydown",n=>{n.key==="Escape"&&Pt&&!Pt.hidden&&(!ei||ei.hidden)&&pa()});const ts=document.getElementById("result-grade"),Uh=document.getElementById("result-best"),ns=document.getElementById("result-record"),Zs=document.querySelector(".result-best-line"),Xr=document.getElementById("result-confetti"),FE=document.getElementById("result-card"),ps=new Set;let tu=0,jn=null,nu=null,da=!1;function eo(n){return String(Math.round((Number(n)||0)*100)/100)}function Hs(n,e){const t=setTimeout(()=>{ps.delete(t),n()},e);ps.add(t)}function d0(){ps.forEach(n=>clearTimeout(n)),ps.clear(),jn?.raf&&cancelAnimationFrame(jn.raf),jn=null,Oi?.classList.remove("is-animating"),Zs?.classList.remove("is-pending"),ts?.classList.remove("is-slammed"),ns?.classList.remove("is-shown"),Xr?.replaceChildren()}function Vs(n){So&&(So.textContent=`${Math.round(n)} / ${ha} 分`)}function BE(){if(!Xr||!Rt)return 0;Xr.replaceChildren();for(let n=0;n<eh;n+=1){const e=document.createElement("span");e.className="confetti-piece",e.style.left=`${Math.random()*100}%`,e.style.background=th[n%th.length],e.style.setProperty("--dx",`${(Math.random()-.5)*160}px`),e.style.setProperty("--rot",`${(Math.random()-.5)*900}deg`),e.style.setProperty("--delay",`${Math.random()*.35}s`),e.style.setProperty("--dur",`${1.1+Math.random()*.4}s`),Xr.appendChild(e)}return Hs(()=>Xr.replaceChildren(),ui.confettiMs+400),eh}function f0(){const n=jn;n&&(ps.forEach(e=>clearTimeout(e)),ps.clear(),n.raf&&cancelAnimationFrame(n.raf),Oi?.classList.remove("is-animating"),Vs(n.journey.totalScore),ts?.classList.remove("is-slammed"),Hn?.querySelectorAll(".result-star").forEach(e=>e.classList.remove("is-lit")),Zs?.classList.remove("is-pending"),Hn?.querySelectorAll(".result-star").forEach(e=>{e.style.opacity=""}),n.done=!0)}function zE(n,e){if(d0(),jn={journey:n,best:e,raf:0,done:!1},!Rt){Vs(n.totalScore),Zs?.classList.remove("is-pending"),jn.done=!0;return}const t=jn;Oi?.classList.add("is-animating"),Zs?.classList.add("is-pending"),Vs(0),Hs(()=>{const i=performance.now(),r=()=>{const s=Math.min(1,(performance.now()-i)/(ui.totalEnd-ui.totalStart));Vs(n.totalScore*(1-(1-s)**3)),s<1&&jn===t?t.raf=requestAnimationFrame(r):Vs(n.totalScore)};r()},ui.totalStart),Hs(()=>{Oi?.classList.remove("is-animating"),ts?.classList.add("is-slammed");const i=[...Hn?.querySelectorAll(".result-star")??[]];i.forEach(r=>{r.classList.remove("is-lit"),r.style.opacity="0.25"}),i.forEach((r,s)=>{Hs(()=>{r.style.opacity="",r.dataset.on==="1"&&r.classList.add("is-lit")},220+s*ui.starStep)})},ui.gradeStart),Hs(()=>{Zs?.classList.remove("is-pending"),e.isRecord&&(ns?.classList.remove("is-shown"),ns?.offsetWidth,ns?.classList.add("is-shown"),BE()),t.done=!0},ui.bestAt)}FE?.addEventListener("click",n=>{n.target.closest("button, a, input, select, textarea, .result-footer")||f0()});function on(n,e=4){Sn=n,pi=e}function h0(n){if(n==null||Number.isNaN(n))return"—";const e=n>0?"+":n<0?"−":"+",t=Math.abs(n),i=Math.floor(t/60),r=Math.floor(t%60);return`${e}${String(i).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function Is(n){return n?n.replace(/\s*–\s*Gaston Berger/,""):"终点"}function kE(n){if(n.completed)return Fn[Fn.length-1].name;const e=Math.max(0,n.targetIndex-1);return Fn[e]?.name??Fn[0].name}let iu=!1;function fr(n=!1){iu||(dt.setDirection(Bn),dt.update(n),Gu.position.set(Xt.position.x,0,Xt.position.z),bh.target.position.copy(Je.position),bh.position.set(Je.position.x-70,28,Je.position.z+40))}function GE(){return Ui||Tn?0:hs??Un.getEmergencyBrake()?-1:Math.sign(Fi??Un.getThrottle())}function ru(){const n=nt.getSummary().totalScore;return dr==="outbound"?n:($n?.totalScore??0)+n}function p0(){return Pp[at.getState().type]??1}function m0(n){const e=document.getElementById("frost-overlay");if(!e)return;const t=n==="heavysnow";e.hidden=!t,e.classList.toggle("is-active",t)}function hr(n=at.getState()){return qn.setWeather(n.type),nt.setWeather(n.type),dn.setWeather(n.type),m0(n.type),n}function x0(){const n=Ss();return Cp.filter(e=>n.isUnlocked(`weather:${e}`))}function Zu(){return at.cycle(x0())}function g0(n){return _n=go.includes(n)?n:"dusk",at.setTime(_n),qn.setTime(_n),_p(Je,_n),document.body.dataset.time=_n,_n}function _0(n){return Qr=Si[n]?n:"classic",gp(Je,Qr),Qr}function HE(n){return gr=!0,hr(at.apply(n))}function v0(){if(Pt&&!Pt.hidden)return at.getState();gr=!0;const n=hr(Zu());on(`天气切换：${n.label}`,3),zt()}const Oh=Object.freeze({clear:1,fog:1,rain:3,snow:4,heavysnow:5});function zt(){const n=nt.getState(Je.position.z,qe),e=Ft.getState();nt.getSummary();const t=Math.max(0,qe)*3.6;if(ch&&(ch.textContent=t.toFixed(0)),rr){const u=Math.max(0,Math.min(1,t/sE));rr.style.strokeDashoffset=String(Xl*(1-u))}const i=t>wp,r=Hp.update(t,aa,Rt);dt.setDashboard({speedKmh:t,needleKmh:r,nextName:Is(n.stationName),distance:n.distance,throttle:GE(),overspeed:i}),rr&&rr.classList.toggle("is-overspeed",i);const s=n.stationName;if(uh&&(uh.textContent=Is(s)),fh&&(fh.textContent=Is(s)),dh&&(dh.textContent=Is(kE(n))),lh&&(lh.textContent=n.distance===null?"—":Math.abs(n.distance).toFixed(0)),hh){const u=[...hh.querySelectorAll("li")];u.forEach((h,p)=>{h.classList.remove("is-done","is-current");const m=Fn[p];m&&(h.textContent=Is(m.name)),(n.completed||p<n.targetIndex)&&h.classList.add("is-done"),!n.completed&&p===n.targetIndex&&h.classList.add("is-current"),n.completed&&p===u.length-1&&h.classList.add("is-current")})}if(ph&&(ph.textContent=Bn>0?"→":"←"),Br&&n.positionError!=null&&n.distance!=null){const h=50-Math.max(-4,Math.min(4,n.distance))/4*50;Br.style.left=`${h}%`,Br.style.opacity=Math.abs(n.distance)<=15?"1":"0.25"}else Br&&(Br.style.left="50%",Br.style.opacity="0.2");const a=at.getState(),o=Au(e.onboard),c=ub({baseDeceleration:Ho,weatherMultiplier:a.brakeMultiplier,loadRatio:o.loadRatio}),l=yp(qe,c);if(yE(o),Ah&&(Ah.textContent=a.icon),wh&&(wh.textContent=a.label),Xc){Xc.hidden=!a.slippery;const u={rain:"路面湿滑 · 制动距离增加",snow:"积雪路面 · 制动距离明显增加",heavysnow:"大雪路面 · 制动距离大幅增加"};Xc.textContent=u[a.type]??""}let d="";if(!n.doorsOpen&&n.distance!==null&&n.distance>0&&qe>.1){const u=Oh[a.type]??Oh.clear,h=l+u;n.distance<=h?d=`现在开始刹车 · 制动距离 ${l.toFixed(1)} m`:n.distance<=h+15&&(d=`建议刹车点 · 约 ${Math.max(0,n.distance-h).toFixed(0)} m 后`)}if(Ki){let u=Sn,h="";if(u)u.includes("可开门")||u.includes("完成")||u.includes("折返")?h="ok":(u.includes("减速")||u.includes("过高")||u.includes("等待"))&&(h="warn");else if(Tn)u="已抵达 Croix-Luizet，请确认折返。",h="ok";else if(n.completed)u="本次行程已完成。";else if(n.doorsOpen)e.complete?n.doorTimeRemaining>0?(u=`乘客已上下完，请等待 ${n.doorTimeRemaining.toFixed(1)} 秒`,h="warn"):(u="乘客上下车完成，可以关门。",h="ok"):(u=`上下客中：下车 ${e.alighted}/${e.alightingTarget}，上车 ${e.boarded}/${e.boardingTarget}`,h="");else if(n.departureHold>0)u=`请等待发车 · 还有 ${Math.ceil(n.departureHold)} 秒`,h="warn";else if(n.positionError!==null&&n.positionError<=2)t<=3?(u=`可开门 · 停车误差 ${n.positionError.toFixed(1)} m`,h="ok"):(u="停车位置合格，请继续减速至 3 km/h 以下。",h="warn");else if(d)u=d,h="warn";else if(n.distance!==null&&n.distance>0&&n.distance<=ab){const m=Sp({distance:n.distance,speed:qe,elapsedTime:n.elapsedTime,scheduledTime:n.scheduledTime}),_=Mp(m);_?(u=_,h="warn"):n.distance<=100?(u="请减速",h="warn"):u="正常行驶，注意下一站距离。"}else n.distance!==null&&n.distance<=100&&n.distance>0?(u="请减速",h="warn"):n.distance!==null&&n.distance<0?(u=`已经越过停车目标 ${Math.abs(n.distance).toFixed(1)} m。`,h="warn"):u="正常行驶，注意下一站距离。";let p;Sn?(p=Gy(u),p==="info"&&h==="ok"&&(p="success"),p==="info"&&h==="warn"&&(p="warning")):h==="ok"?p="success":h==="warn"?(p=/等待|还有/.test(u)?"amber":"warning",/已经越过/.test(u)&&(p="danger")):p="info",Ki.textContent=u,Ki.classList.toggle("is-ok",h==="ok"),Ki.classList.toggle("is-warn",h==="warn"),Ki.dataset.kind=p,Sn&&Sn!==Sh?oo(Ki,"is-entering"):kc&&p!==kc&&oo(Ki,"is-flashing"),Sh=Sn,kc=p}mh&&(mh.textContent=h0(n.punctualityError));{const u=document.getElementById("passengers");u&&(u.textContent=String(e.onboard))}if(xh&&(xh.textContent=`${bE(ru())} / ${ha}`),vo&&vo.classList.toggle("can-open",!!n.canOpen),li){const u={closed:"车门：已关闭",opening:"车门：开启中",open:"车门：已打开",closing:"车门：关闭中"};li.textContent=En?"车门：关门警示":u[yt]??u.closed,li.dataset.state=En?"warning":li.classList.contains("is-violation")&&yt!=="closed"?"violation":yt,li.classList.toggle("is-warning",En),yt==="closed"&&li.classList.remove("is-violation");const h=li.dataset.state;Gc&&h!==Gc&&oo(li,"is-flashing"),Gc=h}}function S0(){if(Ui||Tn)return;const n=nt.getState(Je.position.z,qe);if(n.targetStation){if(n.doorsOpen){if(vn>0||yt==="closing"){zt();return}if(yt!=="open"){on("车门正在开启，请稍候。"),zt();return}if(!nt.canCloseDoors()){const e=nt.getState(Je.position.z,qe);on(`请等待开门时间，剩余 ${e.doorTimeRemaining.toFixed(1)} 秒。`),zt();return}vn=oh,En=!0,SE(),on("关门警示 · 请确认乘客已经上下完毕。",oh)}else{if(yt!=="closed"){on("车门正在运动，请等待。"),zt();return}if(qe>kp){on("请先减速，当前速度过高。"),zt();return}const e=nt.openDoors(Je.position.z,qe);if(!e.success){on(e.reason),zt();return}fs=mp(Bn),yt="opening",Bt=0,Pi(0);const t=dr==="return"?10:0;Ft.beginStop(t+n.targetIndex);const i=Ft.getState();dn.beginStop(n.targetStation,i,Bn),on(`${e.station}：车门开启，先下客、后上客。`,5)}zt()}}function Ju(n=dt.getMode()){document.body.dataset.camera=n}function Qu(){const n=dt.toggle();if(us){const e=us.querySelector("small");e&&(e.textContent=n==="cab"?"追尾 C":"驾驶室 C")}return Ju(n),fr(!0),zt(),n}us&&us.addEventListener("click",Qu);vo?.addEventListener("pointerdown",Xu);window.addEventListener("pointerdown",Xu,{once:!0});window.addEventListener("keydown",n=>{(n.key.toLowerCase()==="e"||n.code==="KeyE")&&Xu()});window.addEventListener("keydown",n=>{n.repeat||n.target?.matches?.("input, textarea")||(n.code==="KeyC"&&Qu(),n.code==="KeyF"&&v0())});function M0(){dr!=="outbound"||!Tn||!$n?.completed||(Fn=[...tn].reverse().map((n,e)=>({...n,scheduledArrival:dE[e]})),nt=Tu(Fn,{weather:at.getState().type,initialCombo:$n?.combo??0,initialRewardStars:$n?.rewardStarsRaw??0,departureHold:oa}),Bn=-1,dr="return",Co=0,Ro=null,Je.position.set(0,0,tn[tn.length-1].z),Je.rotation.y=Math.PI,qe=0,Wo.reset(Je.position.z),yo=0,$s=0,Tn=!1,ds&&(ds.hidden=!0),dn.reset(),dn.setWeather(at.getState().type),yt="closed",Bt=0,fs=mp(-1),vn=0,En=!1,ca=!1,Pi(0),on("已折返，下一站 La Doua – Gaston Berger。",5),fr(!0),zt())}_h&&_h.addEventListener("click",M0);function VE(n){return n>=85?"score-high":n>=60?"score-mid":"score-low"}function Fh(n,e,t){const i=document.createElement("tr");i.className="leg-heading";const r=document.createElement("td");r.colSpan=6;const s=document.createElement("span");s.textContent=e;const a=document.createElement("span");a.className="leg-score",a.textContent=`${Math.round(t)} / 300`,r.append(s,a),i.appendChild(r),i.style.setProperty("--row-delay",`${tu++*ui.rowStep}ms`),ls.appendChild(i);for(const o of n){const c=document.createElement("tr"),l=o.missed?[o.stationName,"—","—","—","—"]:[o.stationName,`${o.error.toFixed(1)} m`,h0(o.arrivalError),`${Math.round(o.approachSpeed)} km/h`,`${o.passengers}/10${o.passengerReason&&o.passengerReason!=="交换完成"?` · ${o.passengerReason}`:""}`];for(const x of l){const f=document.createElement("td");f.textContent=x,c.appendChild(f)}const d=document.createElement("td"),u=document.createElement("span");u.className=`score-pill ${o.missed?"score-low":VE(o.total)}`,u.textContent=o.missed?"错过":String(Math.round(o.total)),d.appendChild(u);const h=xr(o).badges.map(x=>x.level),p=["perfect","good","fair","miss"],m=o.missed?"miss":h.reduce((x,f)=>p.indexOf(f)>p.indexOf(x)?f:x,"perfect"),_=document.createElement("span");_.className=`row-stamp row-stamp--${m}`,_.title=Hl[m],_.setAttribute("aria-label",Hl[m]),d.appendChild(_),c.appendChild(d),c.style.setProperty("--row-delay",`${tu++*ui.rowStep}ms`),ls.appendChild(c)}}function b0(){qe=0;const n=nt.getSummary();if(dr==="outbound"){$n=n,Tn=!0,ds&&(ds.hidden=!1),Sn="已抵达 Croix-Luizet，请确认折返。",pi=0,zt();return}Wu=n,Ui=!0;const e=[...$n?.results??[],...n.results];e.reduce((f,M)=>f+M.total,0);const t=e.filter(f=>f.smoothness>0).length,i=at.getState(),r=Xb[i.type]??1,s=n.rewardStarsRaw??0,a=Math.round(kt.getValue()),o=_o(a),c=Ky({rewardStarsRaw:s,weatherMultiplier:r,satisfaction:a}),l=Np({results:e,weather:i.type,rewardStars:c,maxScore:ha,satisfaction:a}),d=Ey(i.type,l.totalScore);$u();const u=_i.completeJourney({results:e,weather:i.type,noEmergency:!da});for(const f of u)Po(f);Lo(),Object.assign(cn,fy(cn,l.grade));const h=Ss(),p=new Set(cn.announced),m=Vo?[]:Pu.filter(f=>h.isUnlocked(f.id)&&!p.has(f.id));if(m.length){Object.assign(cn,py(cn,m.map(f=>f.id)));for(const f of m)Po({...f,kind:"unlock"})}Lu(cn);const _=document.getElementById("unlock-banner");_&&(_.hidden=m.length===0),nu={...l,best:d,journeyEmergency:da,newBadges:u.map(f=>f.id),newUnlocks:m.map(f=>f.id)},Oi&&(Oi.hidden=!1);const x=document.getElementById("result-reward");if(x){const f={clear:"晴",rain:"小雨",fog:"雾",snow:"小雪",heavysnow:"大雪"}[i.type]??i.type,M=[`奖励 ★ ${c}`];r!==1&&M.push(`${f} ×${r.toFixed(1)}`),Math.abs(o-1)>.005&&M.push(`满意度 ×${o.toFixed(2)}`),x.textContent=M.join(" · "),x.hidden=!1}if(Hn){Hn.replaceChildren();for(let f=0;f<3;f+=1){const M=document.createElement("span");M.className="result-star",M.dataset.on=f<l.stars?"1":"0",M.textContent=f<l.stars?"★":"☆",Hn.appendChild(M),f<2&&Hn.appendChild(document.createTextNode(" "))}Hn.setAttribute("aria-label",`${l.stars} 星`)}if(ts&&(ts.textContent=l.grade,ts.dataset.grade=l.grade),Uh){const f={clear:"晴",rain:"雨",fog:"雾",snow:"雪",heavysnow:"大雪"}[i.type]??i.type;Uh.textContent=d.isRecord&&d.previous!=null?`个人最佳（${f}）${eo(d.best)} · 上次 ${eo(d.previous)}`:d.isRecord?`个人最佳（${f}）${eo(d.best)} · 首次记录`:`个人最佳（${f}）${eo(d.best??0)}`}if(ns&&(ns.hidden=!d.isRecord),ls&&(ls.replaceChildren(),tu=0,Fh($n?.results??[],"去程",$n?.totalScore??0),Fh(n.results,"回程",n.totalScore)),Mo&&(Mo.textContent=`接送乘客 ${Yo} 人 · 平稳进站 ${t}/${e.length}`),Ks&&(Ks.textContent=`乘客满意度 ${a}%`,a>=90)){const f=document.createElement("span");f.className="sat-gold-face",f.textContent="😄",f.setAttribute("aria-label","满意度 ≥ 90%"),Ks.appendChild(f)}zE(l,d),Sn="已完成往返行程，返回 Charpennes。",pi=0,zt()}function ma(){if(qe=0,Bn=1,dr="outbound",Fn=tn.map((t,i)=>({...t,scheduledArrival:Yp[i]})),nt=Tu(Fn,{weather:at.getState().type,departureHold:oa}),$n=null,Wu=null,Tn=!1,Ui=!1,Co=0,Ro=null,Je.position.set(0,0,mo),Je.rotation.y=0,Fi=null,hs=null,Ft.reset(),dn.reset(),dn.setWeather(at.getState().type),_E(),yt="closed",Bt=0,fs=1,vn=0,En=!1,ca=!1,gn.clear(),e0(),t0(),Wr.reset(),Yu=0,Yl.reset(),Wo.reset(mo),zu.reset(),yo=0,$s=0,kr=null,ks=1/0,Hp.snap(0),Object.assign(wt,{from:0,to:0,start:0,shown:0}),Jr?.classList.remove("score-rolling"),Pi(0),Yo=0,dt.setMode("cab"),dt.setDirection(1),Ju("cab"),us){const t=us.querySelector("small");t&&(t.textContent="追尾 C")}hr(),Sn="行程已重置，从 Charpennes 出发。",pi=4,ds&&(ds.hidden=!0),Oi&&(Oi.hidden=!0);const n=document.getElementById("unlock-banner");n&&(n.hidden=!0),So&&(So.textContent=`0 / ${ha} 分`),Hn&&(Hn.textContent="☆ ☆ ☆"),d0(),da=!1;const e=document.getElementById("result-reward");e&&(e.textContent="奖励 ★ 0",e.hidden=!0),ls&&ls.replaceChildren(),Mo&&(Mo.textContent="接送乘客 0 人"),Ks&&(Ks.textContent=`乘客满意度 ${cs}%`),fr(!0),zt()}document.getElementById("btn-result-weather")?.addEventListener("click",()=>{gr=!0,hr(Zu()),ma()});gh&&gh.addEventListener("click",ma);function y0(n){if((qe>.2||(Fi!=null?Fi!==0:Un.getThrottle()!==0))&&Sn.startsWith("行程已重置")){Sn="",pi=0;return}pi>0&&(pi-=Math.max(0,n),pi<=0&&(Sn="",pi=0))}function E0(n){const e=Math.max(0,n);if(Un.consumeReset()){ma();return}if(Un.consumeWeatherToggle()&&v0(),Ui||Tn){qe=0;return}if(Un.consumeDoorToggle()&&(S0(),Tn||Ui))return;const i=nt.getState(Je.position.z,qe).doorsOpen||yt!=="closed",r=p0();let s=!1,a=0;if(i)qe=0;else{const h=Fi??Un.getThrottle();s=hs??Un.getEmergencyBrake(),s&&qe>0&&(da=!0);const p=db({speed:qe,dt:e,throttle:h,emergency:s,holdCoast:h>0&&nt.getDepartureHold()>0,base:nE,weatherMultiplier:r,onboard:Ft.getState().onboard});qe=p.speed,a=p.deceleration,qe<iE&&(qe=0),qe=Math.min(Uu,qe),Je.position.z+=Bn*qe*e}const o=Go,c=ko-Qt/2;Je.position.z<o?(Je.position.z=o,qe=0):Je.position.z>c&&(Je.position.z=c,qe=0);const l=nt.update(e,Je.position.z,qe,{emergency:s,deceleration:a});Ni+=e*1e3;const d=!!s&&(qe>0||a>0);d&&!jl&&e>0&&(kt.apply("emergencyBrake",{now:Ni}),Ft.getState().onboard>0&&hi("unhappy","cabin",3)),e>0&&(jl=d);const u=kt.tick(e,{speed:qe,deceleration:s?0:a,emergency:d,onboard:Ft.getState().onboard,stationDistance:gE(Je.position.z),departureHold:nt.getDepartureHold()>0,now:Ni});u.includes("harshBrake")&&hi("unhappy","cabin",3),u.includes("longWait")&&hi("unhappy","cabin",2),Ft.update(e,l.doorsOpen),(l.targetIndex!==Ro||l.status==="COMPLETED")&&(Ro=l.targetIndex,$u()),l.completed&&!Ui&&!Tn&&yt==="closed"&&b0()}function WE(){if(Zn){const i=performance.now();if(i-Ch<vE)return;Ch=i}const n=Math.min(jp.getDelta(),.05);y0(n);const e=Ao||Pt&&!Pt.hidden?0:n;E0(e),co(e),dn.update(e,Ft.getState()),Kp(e,!Ao&&!!(hs??Un.getEmergencyBrake())&&qe>0),Zp(e),fr();const t=at.getState();dt.setWiperActive(t.type==="rain"||qs(t.type)),dt.setRainGlassVisible(t.type==="rain"),dt.updateWiper(e),at.update(e,Xt.position.x,Xt.position.z,Bn),qn.update(e),aa=n,zt(),aa=0,To(),Kl(),Mt.render(yn,Xt)}function XE(){Xt.aspect=window.innerWidth/window.innerHeight,Xt.updateProjectionMatrix(),Mt.setPixelRatio(Math.min(window.devicePixelRatio||1,Vp)),Mt.setSize(window.innerWidth,window.innerHeight)}window.addEventListener("resize",XE);Ju();fr(!0);zt();Mt.setAnimationLoop(WE);window.__tramGame={getSnapshot(){return{speed:qe,speedKmh:qe*3.6,position:Je.position.z,gameFinished:Ui,paused:Ao,journeyTransferred:Yo,direction:Bn,currentLeg:dr,awaitingTurnback:Tn,cameraMode:dt.getMode(),doorPhase:yt,doorProgress:Bt,doorSide:fs,doorWarningActive:En,emergencyBrakeActive:Un.getEmergencyBrake(),rainWipeShaderReady:!!at.rainObject?.material?.userData?.wipeUniforms,crowd:dn.getStats(),weather:at.getState(),outboundSummary:$n,returnSummary:Wu,combinedScore:ru(),combo:nt.getComboState(),vehicle:Yc(),fxEnabled:Rt,soundEnabled:bo,perfectCombo:{count:Wr.count,best:Wr.best},feedbackQueue:gn.getQueueLength(),journeyEmergency:da,rewardStarsRaw:nt.getSummary().rewardStarsRaw,station:nt.getState(Je.position.z,qe),passengers:Ft.getState(),summary:nt.getSummary(),departureHold:nt.getDepartureHold(),departureHoldEnabled:nt.isDepartureHoldEnabled(),earlyHint:(()=>{const n=nt.getState(Je.position.z,qe);return Mp(Sp({distance:n.distance,speed:qe,elapsedTime:n.elapsedTime,scheduledTime:n.scheduledTime}))})()}},setPosition(n){Je.position.z=n},setSpeed(n){qe=n},setPaused(n){Ao=!!n,jp.getDelta()},setThrottle(n){Fi=n},setEmergency(n){hs=n==null?null:!!n},snapCamera(){fr(!0)},toggleDoors:S0,getDoorState(){return{phase:yt,progress:Bt,side:fs,warning:En,countdown:vn}},reset:ma,advance(n,e=Je.position.z,t=qe){nt.update(n,e,t),Ft.update(n,nt.getState(e,t).doorsOpen),co(n),dn.update(Math.max(0,n),Ft.getState())},advanceDoorsOnly(n,e=Je.position.z,t=qe){nt.update(n,e,t),co(n),dn.update(Math.max(0,n),Ft.getState())},beginReturn:M0,toggleCamera:Qu,getStationSummary(){return nt.getSummary()},getCombinedScore:ru,getDirection(){return Bn},step(n,e=!0){y0(n),E0(n),co(n),dn.update(Math.max(0,n),Ft.getState()),qn.update(Math.max(0,n));const t=at.getState();dt.setWiperActive(t.type==="rain"||qs(t.type)),dt.setRainGlassVisible(t.type==="rain"),dt.updateWiper(n),Kp(Math.max(0,n),!!(hs??Un.getEmergencyBrake())&&qe>0),Zp(Math.max(0,n)),e&&(fr(!0),at.update(Math.max(0,n),Xt.position.x,Xt.position.z,Bn),aa=Math.max(0,n),zt(),aa=0,To(),Kl(),Mt.render(yn,Xt))},getWeather:()=>at.getState(),setWeather:HE,toggleWeather(){return gr=!0,hr(Zu())},getSceneryCounts:()=>qn.getCounts(),getSnowAmount:()=>qn.getSnowAmount(),setSnowAmount:n=>qn.setSnowAmount(n),getDepartureHold:()=>nt.getDepartureHold(),setDepartureHoldEnabled(n){return oa=!!n,nt.setDepartureHoldEnabled(oa)},getWiperAngle:()=>dt.getWiperAngle(),getWipeFresh:()=>dt.getWipeFresh(),setWipeFresh:n=>dt.setWipeFresh(n),getTramInfo:()=>SM(Je),getCamera:()=>Xt,getScene:()=>yn,setCameraHold(n){return iu=!!n,iu},renderFrame(){Mt.render(yn,Xt)},getRenderInfo(){return{calls:Mt.info.render.calls,triangles:Mt.info.render.triangles,points:Mt.info.render.points,lines:Mt.info.render.lines,geometries:Mt.info.memory.geometries,textures:Mt.info.memory.textures}},constants:{MAX_SPEED:Uu,ACCEL:Ou,BRAKE:Ho,COAST:Fu,EMERGENCY_BRAKE:Bu,DOOR_MAX_SPEED:kp,MAX_TOTAL_SCORE:ha,VEHICLE_CAPACITY:Ln.CAPACITY},showTestToast:n=>gn.pushToast(n),holdFeedback:(n=!0)=>gn.hold(n),getFeedbackState:()=>({queue:gn.getQueueLength(),current:gn.getCurrent(),shown:gn.getShownCount()}),getMotionState:()=>({fx:Rt,offset:dt.getMotionOffset(),bumps:Wo.getHits(),shakes:zu.getTriggers(),overspeedArc:dt.isOverspeedArcVisible(),needle:dt.getNeedleRotation(),signGlow:ql.map(n=>+n.material.emissiveIntensity.toFixed(3)),vignette:document.getElementById("emergency-vignette")?.className??""}),testGrade:n=>Np({results:[{total:n}]}).grade,getLastJourneyResult:()=>nu?{...nu,rows:void 0}:null,getBestScore:n=>Ip(n??at.getState().type),skipResultAnimation:f0,isResultAnimating:()=>!!(jn&&!jn.done),getConfettiCount:()=>Xr?.childElementCount??0,getAchievements:()=>({..._i.getState(),total:Yn.length,ids:Yn.map(n=>n.id)}),unlockBadgeForTest(n){const e=_i.unlock([n]);return e.forEach(Po),Lo(),e.map(t=>t.id)},resetAchievementsForTest(){_i.reset(),la.length=0,Lo()},getBadgeToastState:()=>({active:ua,queue:la.length,log:i0.slice(-20),current:Ql?.querySelector(".badge-toast")?.dataset.badge??null}),openBadgeWall:a0,closeBadgeWall:qo,testRating:n=>xr(n),getRatingLog:()=>sr.slice(),getPerfectCombo:()=>({count:Wr.count,best:Wr.best,tag:Yu}),getSoundState:()=>({enabled:bo,doorSound:Vu,contextCreated:!!es}),showTestRatings(n){return n0({stationName:"Test",error:.2,arrivalError:-3,accuracy:40,punctuality:20,approachSpeedPoints:20,smoothness:10,total:100,...n})},getSatisfaction:()=>({...kt.getState(),history:kt.getHistory()}),applySatisfactionEvent:n=>kt.apply(n,{now:Ni}),setSatisfactionForTest(n){kt.reset();const e=Math.round(n)-cs;if(e!==0){const t=e>0?"smoothDriving":"longWait",i=e>0?1:2;for(let r=0;r<Math.ceil(Math.abs(e)/i);r+=1)kt.apply(t,{now:Ni})}return To(),kt.getValue()},getBubbleState:()=>Xo.getState(),emitTestBubbles:(n,e="cabin",t=1)=>hi(n,e,t),updateBubblesForTest:()=>Kl(),getVehiclePerformance:Yc,setPassengerLoadForTest(n){const e=Ft.setOnboardForTest(n,Ln.CAPACITY);return Zl="",zt(),e},getStoppingDistanceForTest(n){return yp(n,Yc().brakeDecel)},getUnlocks(){const n=Ss();return{unlocked:[...n.unlocked].sort(),definitions:n.definitions.map(({id:e,unlocked:t,condition:i})=>({id:e,unlocked:t,condition:i})),save:JSON.parse(JSON.stringify(cn)),unlockAll:Vo,availableWeathers:x0()}},setUnlockSaveForTest(n={}){return Object.assign(cn,n),Lu(cn),Pt&&!Pt.hidden&&ju(),JSON.parse(JSON.stringify(cn))},openSetup:Ku,closeSetup:pa,startSetup:u0,getSetupState(){const n=e=>[...e?.querySelectorAll(".setup-option")??[]].map(t=>({value:t.dataset.value,locked:t.classList.contains("is-locked"),selected:t.classList.contains("is-selected"),condition:t.querySelector(".setup-condition")?.textContent??"",hint:t.getAttribute("title")||t.querySelector(".setup-tooltip")?.textContent||"",tipVisible:t.classList.contains("is-tip-visible")}));return{open:!!(Pt&&!Pt.hidden),pending:Bi?{...Bi}:null,weather:n(o0),livery:n(c0),time:n(l0)}},getTimeOfDay:()=>_n,setTimeOfDay(n){const e=g0(n);return hr(),e},getLivery:()=>Qr,setLivery:n=>_0(n)};ur.get("setup")==="1"&&Ku();
