(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Dd="181",mg=0,Bf=1,gg=2,S0=1,M0=2,Ui=3,Ki=0,ln=1,ii=2,qi=0,Gs=1,ro=2,zf=3,kf=4,xg=5,zr=100,_g=101,vg=102,Sg=103,Mg=104,bg=200,yg=201,Eg=202,Tg=203,xu=204,_u=205,wg=206,Ag=207,Cg=208,Rg=209,Pg=210,Lg=211,Ig=212,Dg=213,Ng=214,vu=0,Su=1,Mu=2,Zs=3,bu=4,yu=5,Eu=6,Tu=7,qc=0,Ug=1,Og=2,fr=0,Fg=1,Bg=2,zg=3,Nd=4,kg=5,Gg=6,Hg=7,b0=300,Js=301,Qs=302,wu=303,Au=304,Yc=306,Xt=1e3,en=1001,Cu=1002,In=1003,Vg=1004,Ao=1005,Rn=1006,hl=1007,lr=1008,Ei=1009,y0=1010,E0=1011,so=1012,Ud=1013,Zr=1014,xi=1015,is=1016,Od=1017,Fd=1018,ao=1020,T0=35902,w0=35899,A0=1021,C0=1022,ai=1023,oo=1026,co=1027,Bd=1028,zd=1029,kd=1030,Gd=1031,Hd=1033,cc=33776,lc=33777,uc=33778,dc=33779,Ru=35840,Pu=35841,Lu=35842,Iu=35843,Du=36196,Nu=37492,Uu=37496,Ou=37808,Fu=37809,Bu=37810,zu=37811,ku=37812,Gu=37813,Hu=37814,Vu=37815,Wu=37816,Xu=37817,qu=37818,Yu=37819,$u=37820,ju=37821,Ku=36492,Zu=36494,Ju=36495,Qu=36283,ed=36284,td=36285,nd=36286,Wg=3200,Xg=3201,$c=0,qg=1,zi="",Bt="srgb",ea="srgb-linear",vc="linear",mt="srgb",ds=7680,Gf=519,Yg=512,$g=513,jg=514,R0=515,Kg=516,Zg=517,Jg=518,Qg=519,Hf=35044,Vf="300 es",_i=2e3,Sc=2001;function P0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ex(){const n=lo("canvas");return n.style.display="block",n}const Wf={};function Xf(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ye(...n){const e="THREE."+n.shift();console.warn(e,...n)}function Lt(...n){const e="THREE."+n.shift();console.error(e,...n)}function uo(...n){const e=n.join(" ");e in Wf||(Wf[e]=!0,Ye(...n))}function tx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}class ha{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qf=1234567;const $a=Math.PI/180,fo=180/Math.PI;function pa(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Vd(n,e){return(n%e+e)%e}function nx(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function ix(n,e,t){return n!==e?(t-n)/(e-n):0}function ja(n,e,t){return(1-t)*n+t*e}function rx(n,e,t,i){return ja(n,e,1-Math.exp(-t*i))}function sx(n,e=1){return e-Math.abs(Vd(n,e*2)-e)}function ax(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ox(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lx(n,e){return n+Math.random()*(e-n)}function ux(n){return n*(.5-Math.random())}function dx(n){n!==void 0&&(qf=n);let e=qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fx(n){return n*$a}function hx(n){return n*fo}function px(n){return(n&n-1)===0&&n!==0}function mx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xx(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*u,c*d,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*u,o*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ds(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const kn={DEG2RAD:$a,RAD2DEG:fo,generateUUID:pa,clamp:et,euclideanModulo:Vd,mapLinear:nx,inverseLerp:ix,lerp:ja,damp:rx,pingpong:sx,smoothstep:ax,smootherstep:ox,randInt:cx,randFloat:lx,randFloatSpread:ux,seededRandom:dx,degToRad:fx,radToDeg:hx,isPowerOfTwo:px,ceilPowerOfTwo:mx,floorPowerOfTwo:gx,setQuaternionFromProperEuler:xx,normalize:on,denormalize:Ds};class $e{constructor(e=0,t=0){$e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o>=1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==h||l!==p||u!==g){let m=c*h+l*p+u*g+d*x;m<0&&(h=-h,p=-p,g=-g,x=-x,m=-m);let f=1-o;if(m<.9995){const M=Math.acos(m),_=Math.sin(M);f=Math.sin(f*M)/_,o=Math.sin(o*M)/_,c=c*f+h*o,l=l*f+p*o,u=u*f+g*o,d=d*f+x*o}else{c=c*f+h*o,l=l*f+p*o,u=u*f+g*o,d=d*f+x*o;const M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*d+c*p-l*h,e[t+1]=c*g+u*h+l*d-o*p,e[t+2]=l*g+u*p+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(s/2),h=c(i/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pl=new G,Yf=new Jr;class Ke{constructor(e,t,i,r,s,a,o,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],x=r[0],m=r[3],f=r[6],M=r[1],_=r[4],y=r[7],T=r[2],E=r[5],C=r[8];return s[0]=a*x+o*M+c*T,s[3]=a*m+o*_+c*E,s[6]=a*f+o*y+c*C,s[1]=l*x+u*M+d*T,s[4]=l*m+u*_+d*E,s[7]=l*f+u*y+d*C,s[2]=h*x+p*M+g*T,s[5]=h*m+p*_+g*E,s[8]=h*f+p*y+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,p=l*s-a*c,g=t*d+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(r*l-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ml=new Ke,$f=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _x(){const n={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(r.r=Hs(r.r),r.g=Hs(r.g),r.b=Hs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zi?vc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return uo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return uo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ea]:{primaries:e,whitePoint:i,transfer:vc,toXYZ:$f,fromXYZ:jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:$f,fromXYZ:jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}const ot=_x();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let fs;class vx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fs===void 0&&(fs=lo("canvas")),fs.width=e.width,fs.height=e.height;const r=fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Yi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sx=0;class Wd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=pa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(gl(r[a].image)):s.push(gl(r[a]))}else s=gl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let Mx=0;const xl=new G;class jt extends ha{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=en,r=en,s=Rn,a=lr,o=ai,c=Ei,l=jt.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=pa(),this.name="",this.source=new Wd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==b0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xt:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case Cu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xt:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case Cu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=b0;jt.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,y=(p+1)/2,T=(f+1)/2,E=(u+h)/4,C=(d+x)/4,L=(g+m)/4;return _>y&&_>T?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=C/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=L/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=C/s,r=L/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(h-u)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bx extends ha{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new jt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wd(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mr extends bx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class L0 extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yx extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rs{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(s,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),Ro.subVectors(this.max,Sa),hs.subVectors(e.a,Sa),ps.subVectors(e.b,Sa),ms.subVectors(e.c,Sa),Qi.subVectors(ps,hs),er.subVectors(ms,ps),wr.subVectors(hs,ms);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-wr.z,wr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,wr.z,0,-wr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-wr.y,wr.x,0];return!_l(t,hs,ps,ms,Ro)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,hs,ps,ms,Ro))?!1:(Po.crossVectors(Qi,er),t=[Po.x,Po.y,Po.z],_l(t,hs,ps,ms,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,Co=new rs,hs=new G,ps=new G,ms=new G,Qi=new G,er=new G,wr=new G,Sa=new G,Ro=new G,Po=new G,Ar=new G;function _l(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ar.fromArray(n,s);const o=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),c=e.dot(Ar),l=t.dot(Ar),u=i.dot(Ar);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Ex=new rs,Ma=new G,vl=new G;class ss{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ex.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);const t=Ma.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(vl)),this.expandByPoint(Ma.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ri=new G,Sl=new G,Lo=new G,tr=new G,Ml=new G,Io=new G,bl=new G;class Xd{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Sl.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),tr.copy(this.origin).sub(Sl);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Lo),o=tr.dot(this.direction),c=-tr.dot(Lo),l=tr.lengthSq(),u=Math.abs(1-a*a);let d,h,p,g;if(u>0)if(d=a*c-o,h=a*o-c,g=s*u,d>=0)if(h>=-g)if(h<=g){const x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Sl).addScaledVector(Lo,h),p}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);const i=Ri.dot(this.direction),r=Ri.dot(Ri)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,r,s){Ml.subVectors(t,e),Io.subVectors(i,e),bl.crossVectors(Ml,Io);let a=this.direction.dot(bl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tr.subVectors(this.origin,e);const c=o*this.direction.dot(Io.crossVectors(tr,Io));if(c<0)return null;const l=o*this.direction.dot(Ml.cross(tr));if(l<0||c+l>a)return null;const u=-o*tr.dot(bl);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,i,r,s,a,o,c,l,u,d,h,p,g,x,m){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,d,h,p,g,x,m)}set(e,t,i,r,s,a,o,c,l,u,d,h,p,g,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/gs.setFromMatrixColumn(e,0).length(),s=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,p=a*d,g=o*u,x=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,p=c*d,g=l*u,x=l*d;t[0]=h+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,p=c*d,g=l*u,x=l*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,p=a*d,g=o*u,x=o*d;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*d+g,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tx,e,wx)}lookAt(e,t,i){const r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),nr.crossVectors(i,En),nr.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),nr.crossVectors(i,En)),nr.normalize(),Do.crossVectors(En,nr),r[0]=nr.x,r[4]=Do.x,r[8]=En.x,r[1]=nr.y,r[5]=Do.y,r[9]=En.y,r[2]=nr.z,r[6]=Do.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],M=i[3],_=i[7],y=i[11],T=i[15],E=r[0],C=r[4],L=r[8],v=r[12],S=r[1],P=r[5],N=r[9],B=r[13],q=r[2],F=r[6],j=r[10],ce=r[14],Y=r[3],ae=r[7],de=r[11],ve=r[15];return s[0]=a*E+o*S+c*q+l*Y,s[4]=a*C+o*P+c*F+l*ae,s[8]=a*L+o*N+c*j+l*de,s[12]=a*v+o*B+c*ce+l*ve,s[1]=u*E+d*S+h*q+p*Y,s[5]=u*C+d*P+h*F+p*ae,s[9]=u*L+d*N+h*j+p*de,s[13]=u*v+d*B+h*ce+p*ve,s[2]=g*E+x*S+m*q+f*Y,s[6]=g*C+x*P+m*F+f*ae,s[10]=g*L+x*N+m*j+f*de,s[14]=g*v+x*B+m*ce+f*ve,s[3]=M*E+_*S+y*q+T*Y,s[7]=M*C+_*P+y*F+T*ae,s[11]=M*L+_*N+y*j+T*de,s[15]=M*v+_*B+y*ce+T*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*c*d-r*l*d-s*o*h+i*l*h+r*o*p-i*c*p)+x*(+t*c*p-t*l*h+s*a*h-r*a*p+r*l*u-s*c*u)+m*(+t*l*d-t*o*p-s*a*d+i*a*p+s*o*u-i*l*u)+f*(-r*o*u-t*c*d+t*o*h+r*a*d-i*a*h+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],M=d*m*l-x*h*l+x*c*p-o*m*p-d*c*f+o*h*f,_=g*h*l-u*m*l-g*c*p+a*m*p+u*c*f-a*h*f,y=u*x*l-g*d*l+g*o*p-a*x*p-u*o*f+a*d*f,T=g*d*c-u*x*c-g*o*h+a*x*h+u*o*m-a*d*m,E=t*M+i*_+r*y+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=M*C,e[1]=(x*h*s-d*m*s-x*r*p+i*m*p+d*r*f-i*h*f)*C,e[2]=(o*m*s-x*c*s+x*r*l-i*m*l-o*r*f+i*c*f)*C,e[3]=(d*c*s-o*h*s-d*r*l+i*h*l+o*r*p-i*c*p)*C,e[4]=_*C,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*f+t*h*f)*C,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*f-t*c*f)*C,e[7]=(a*h*s-u*c*s+u*r*l-t*h*l-a*r*p+t*c*p)*C,e[8]=y*C,e[9]=(g*d*s-u*x*s-g*i*p+t*x*p+u*i*f-t*d*f)*C,e[10]=(a*x*s-g*o*s+g*i*l-t*x*l-a*i*f+t*o*f)*C,e[11]=(u*o*s-a*d*s-u*i*l+t*d*l+a*i*p-t*o*p)*C,e[12]=T*C,e[13]=(u*x*r-g*d*r+g*i*h-t*x*h-u*i*m+t*d*m)*C,e[14]=(g*o*r-a*x*r-g*i*c+t*x*c+a*i*m-t*o*m)*C,e[15]=(a*d*r-u*o*r+u*i*c-t*d*c-a*i*h+t*o*h)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,p=s*u,g=s*d,x=a*u,m=a*d,f=o*d,M=c*l,_=c*u,y=c*d,T=i.x,E=i.y,C=i.z;return r[0]=(1-(x+f))*T,r[1]=(p+y)*T,r[2]=(g-_)*T,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(h+f))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(g+_)*C,r[9]=(m-M)*C,r[10]=(1-(h+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=gs.set(r[0],r[1],r[2]).length();const a=gs.set(r[4],r[5],r[6]).length(),o=gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Zn.copy(this);const l=1/s,u=1/a,d=1/o;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,t.setFromRotationMatrix(Zn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=_i,c=!1){const l=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let g,x;if(c)g=s/(a-s),x=a*s/(a-s);else if(o===_i)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Sc)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=_i,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,x;if(c)g=1/(a-s),x=a/(a-s);else if(o===_i)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Sc)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const gs=new G,Zn=new ft,Tx=new G(0,0,0),wx=new G(1,1,1),nr=new G,Do=new G,En=new G,Kf=new ft,Zf=new Jr;class qn{constructor(e=0,t=0,i=0,r=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class I0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ax=0;const Jf=new G,xs=new Jr,Pi=new ft,No=new G,ba=new G,Cx=new G,Rx=new Jr,Qf=new G(1,0,0),eh=new G(0,1,0),th=new G(0,0,1),nh={type:"added"},Px={type:"removed"},_s={type:"childadded",child:null},yl={type:"childremoved",child:null};class bt extends ha{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new G,t=new qn,i=new Jr,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ke}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new I0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?No.copy(e):No.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ba,No,this.up):Pi.lookAt(No,ba,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),xs.setFromRotationMatrix(Pi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),_s.child=e,this.dispatchEvent(_s),_s.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Px),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}bt.DEFAULT_UP=new G(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new G,Li=new G,El=new G,Ii=new G,vs=new G,Ss=new G,ih=new G,Tl=new G,wl=new G,Al=new G,Cl=new At,Rl=new At,Pl=new At;class ri{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Jn.subVectors(e,t),r.cross(Jn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Jn.subVectors(r,t),Li.subVectors(i,t),El.subVectors(e,t);const a=Jn.dot(Jn),o=Jn.dot(Li),c=Jn.dot(El),l=Li.dot(Li),u=Li.dot(El),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(l*c-o*u)*h,g=(a*u-o*c)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ii.x),c.addScaledVector(a,Ii.y),c.addScaledVector(o,Ii.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Cl.setScalar(0),Rl.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,i),Pl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cl,s.x),a.addScaledVector(Rl,s.y),a.addScaledVector(Pl,s.z),a}static isFrontFacing(e,t,i,r){return Jn.subVectors(i,t),Li.subVectors(e,t),Jn.cross(Li).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Jn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ri.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;vs.subVectors(r,i),Ss.subVectors(s,i),Tl.subVectors(e,i);const c=vs.dot(Tl),l=Ss.dot(Tl);if(c<=0&&l<=0)return t.copy(i);wl.subVectors(e,r);const u=vs.dot(wl),d=Ss.dot(wl);if(u>=0&&d<=u)return t.copy(r);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(vs,a);Al.subVectors(e,s);const p=vs.dot(Al),g=Ss.dot(Al);if(g>=0&&p<=g)return t.copy(s);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Ss,o);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return ih.subVectors(s,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(ih,o);const f=1/(m+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(vs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Re{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Vd(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ll(a,s,e+1/3),this.g=Ll(a,s,e),this.b=Ll(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Bt){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const i=D0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ot.workingToColorSpace(Qt.copy(this),e),Math.round(et(Qt.r*255,0,255))*65536+Math.round(et(Qt.g*255,0,255))*256+Math.round(et(Qt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Qt.copy(this),t);const i=Qt.r,r=Qt.g,s=Qt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Bt){ot.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,i=Qt.g,r=Qt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(Uo);const i=ja(ir.h,Uo.h,t),r=ja(ir.s,Uo.s,t),s=ja(ir.l,Uo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new Re;Re.NAMES=D0;let Lx=0;class Zi extends ha{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=Gs,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=_u,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xu&&(i.blendSrc=this.blendSrc),this.blendDst!==_u&&(i.blendDst=this.blendDst),this.blendEquation!==zr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fn extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new G,Oo=new $e;let Ix=0;class Nt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hf,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ds(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hf&&(e.usage=this.usage),e}}class N0 extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class U0 extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class _t extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Dx=0;const On=new ft,Il=new bt,Ms=new G,Tn=new rs,ya=new rs,Vt=new G;class Ct extends ha{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P0(e)?U0:N0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(Tn.min,ya.min),Tn.expandByPoint(Vt),Vt.addVectors(Tn.max,ya.max),Tn.expandByPoint(Vt)):(Tn.expandByPoint(ya.min),Tn.expandByPoint(ya.max))}Tn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Vt.fromBufferAttribute(o,l),c&&(Ms.fromBufferAttribute(e,l),Vt.add(Ms)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new G,c[L]=new G;const l=new G,u=new G,d=new G,h=new $e,p=new $e,g=new $e,x=new G,m=new G;function f(L,v,S){l.fromBufferAttribute(i,L),u.fromBufferAttribute(i,v),d.fromBufferAttribute(i,S),h.fromBufferAttribute(s,L),p.fromBufferAttribute(s,v),g.fromBufferAttribute(s,S),u.sub(l),d.sub(l),p.sub(h),g.sub(h);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),o[L].add(x),o[v].add(x),o[S].add(x),c[L].add(m),c[v].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,v=M.length;L<v;++L){const S=M[L],P=S.start,N=S.count;for(let B=P,q=P+N;B<q;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const _=new G,y=new G,T=new G,E=new G;function C(L){T.fromBufferAttribute(r,L),E.copy(T);const v=o[L];_.copy(v),_.sub(T.multiplyScalar(T.dot(v))).normalize(),y.crossVectors(E,v);const P=y.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,P)}for(let L=0,v=M.length;L<v;++L){const S=M[L],P=S.start,N=S.count;for(let B=P,q=P+N;B<q;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new G,s=new G,a=new G,o=new G,c=new G,l=new G,u=new G,d=new G;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new Nt(h,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],p=e(h,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rh=new ft,Cr=new Xd,Fo=new ss,sh=new G,Bo=new G,zo=new G,ko=new G,Dl=new G,Go=new G,ah=new G,Ho=new G;class ut extends bt{constructor(e=new Ct,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Go.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],d=s[c];u!==0&&(Dl.fromBufferAttribute(d,e),a?Go.addScaledVector(Dl,u):Go.addScaledVector(Dl.sub(t),u))}t.add(Go)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(Fo.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Fo,sh)===null||Cr.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(rh.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(rh),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,T=_;y<T;y+=3){const E=o.getX(y),C=o.getX(y+1),L=o.getX(y+2);r=Vo(this,f,e,i,l,u,d,E,C,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const M=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);r=Vo(this,a,e,i,l,u,d,M,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,T=_;y<T;y+=3){const E=y,C=y+1,L=y+2;r=Vo(this,f,e,i,l,u,d,E,C,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const M=m,_=m+1,y=m+2;r=Vo(this,a,e,i,l,u,d,M,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Nx(n,e,t,i,r,s,a,o){let c;if(e.side===ln?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Ki,o),c===null)return null;Ho.copy(o),Ho.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ho);return l<t.near||l>t.far?null:{distance:l,point:Ho.clone(),object:n}}function Vo(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Bo),n.getVertexPosition(c,zo),n.getVertexPosition(l,ko);const u=Nx(n,e,t,i,Bo,zo,ko,ah);if(u){const d=new G;ri.getBarycoord(ah,Bo,zo,ko,d),r&&(u.uv=ri.getInterpolatedAttribute(r,o,c,l,d,new $e)),s&&(u.uv1=ri.getInterpolatedAttribute(s,o,c,l,d,new $e)),a&&(u.normal=ri.getInterpolatedAttribute(a,o,c,l,d,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new G,materialIndex:0};ri.getNormal(Bo,zo,ko,h.normal),u.face=h,u.barycoord=d}return u}class St extends Ct{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function g(x,m,f,M,_,y,T,E,C,L,v){const S=y/C,P=T/L,N=y/2,B=T/2,q=E/2,F=C+1,j=L+1;let ce=0,Y=0;const ae=new G;for(let de=0;de<j;de++){const ve=de*P-B;for(let Pe=0;Pe<F;Pe++){const Ne=Pe*S-N;ae[x]=Ne*M,ae[m]=ve*_,ae[f]=q,l.push(ae.x,ae.y,ae.z),ae[x]=0,ae[m]=0,ae[f]=E>0?1:-1,u.push(ae.x,ae.y,ae.z),d.push(Pe/C),d.push(1-de/L),ce+=1}}for(let de=0;de<L;de++)for(let ve=0;ve<C;ve++){const Pe=h+ve+F*de,Ne=h+ve+F*(de+1),Be=h+(ve+1)+F*(de+1),Ee=h+(ve+1)+F*de;c.push(Pe,Ne,Ee),c.push(Ne,Be,Ee),Y+=6}o.addGroup(p,Y,v),p+=Y,h+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ta(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function cn(n){const e={};for(let t=0;t<n.length;t++){const i=ta(n[t]);for(const r in i)e[r]=i[r]}return e}function Ux(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function O0(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Ox={clone:ta,merge:cn};var Fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fx,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=Ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class F0 extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rr=new G,oh=new $e,ch=new $e;class mn extends F0{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,oh,ch),t.subVectors(ch,oh)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const bs=-90,ys=1;class zx extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new mn(bs,ys,e,t);r.layers=this.layers,this.add(r);const s=new mn(bs,ys,e,t);s.layers=this.layers,this.add(s);const a=new mn(bs,ys,e,t);a.layers=this.layers,this.add(a);const o=new mn(bs,ys,e,t);o.layers=this.layers,this.add(o);const c=new mn(bs,ys,e,t);c.layers=this.layers,this.add(c);const l=new mn(bs,ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class B0 extends jt{constructor(e=[],t=Js,i,r,s,a,o,c,l,u){super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kx extends mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new B0(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new St(5,5,5),s=new Ti({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:qi});s.uniforms.tEquirect.value=t;const a=new ut(r,s),o=t.minFilter;return t.minFilter===lr&&(t.minFilter=Rn),new zx(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class _n extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gx={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gx)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class qd{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=i}clone(){return new qd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yd extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class z0 extends jt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=In,u=In,d,h){super(null,a,o,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lh extends Nt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Es=new ft,uh=new ft,Wo=[],dh=new rs,Hx=new ft,Ea=new ut,Ta=new ss;class Vs extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),dh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(dh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Ta.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Es),uh.multiplyMatrices(i,Es),Ea.matrixWorld=uh,Ea.raycast(e,Wo);for(let a=0,o=Wo.length;a<o;a++){const c=Wo[a];c.instanceId=s,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new z0(new Float32Array(r*this.count),r,this.count,Bd,xi));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ul=new G,Vx=new G,Wx=new Ke;class Fr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ul.subVectors(i,t).cross(Vx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ul),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wx.getNormalMatrix(e),r=this.coplanarPoint(Ul).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rr=new ss,Xx=new $e(.5,.5),Xo=new G;class $d{constructor(e=new Fr,t=new Fr,i=new Fr,r=new Fr,s=new Fr,a=new Fr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],p=s[7],g=s[8],x=s[9],m=s[10],f=s[11],M=s[12],_=s[13],y=s[14],T=s[15];if(r[0].setComponents(l-a,p-u,f-g,T-M).normalize(),r[1].setComponents(l+a,p+u,f+g,T+M).normalize(),r[2].setComponents(l+o,p+d,f+x,T+_).normalize(),r[3].setComponents(l-o,p-d,f-x,T-_).normalize(),i)r[4].setComponents(c,h,m,y).normalize(),r[5].setComponents(l-c,p-h,f-m,T-y).normalize();else if(r[4].setComponents(l-c,p-h,f-m,T-y).normalize(),t===_i)r[5].setComponents(l+c,p+h,f+m,T+y).normalize();else if(t===Sc)r[5].setComponents(c,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){Rr.center.set(0,0,0);const t=Xx.distanceTo(e.center);return Rr.radius=.7071067811865476+t,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xo.x=r.normal.x>0?e.max.x:e.min.x,Xo.y=r.normal.y>0?e.max.y:e.min.y,Xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class k0 extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mc=new G,bc=new G,fh=new ft,wa=new Xd,qo=new ss,Ol=new G,hh=new G;class qx extends bt{constructor(e=new Ct,t=new k0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Mc.fromBufferAttribute(t,r-1),bc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Mc.distanceTo(bc);e.setAttribute("lineDistance",new _t(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),qo.radius+=s,e.ray.intersectsSphere(qo)===!1)return;fh.copy(r).invert(),wa.copy(e.ray).applyMatrix4(fh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){const f=u.getX(x),M=u.getX(x+1),_=Yo(this,e,wa,c,f,M,x);_&&t.push(_)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(p),f=Yo(this,e,wa,c,x,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){const f=Yo(this,e,wa,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){const x=Yo(this,e,wa,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Yo(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Mc.fromBufferAttribute(o,r),bc.fromBufferAttribute(o,s),t.distanceSqToSegment(Mc,bc,Ol,hh)>i)return;Ol.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ol);if(!(l<e.near||l>e.far))return{distance:l,point:hh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const ph=new G,mh=new G;class Yx extends qx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ph.fromBufferAttribute(t,r),mh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ph.distanceTo(mh);e.setAttribute("lineDistance",new _t(i,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yc extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const gh=new ft,id=new Xd,$o=new ss,jo=new G;class rd extends bt{constructor(e=new Ct,t=new yc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),$o.radius+=s,e.ray.intersectsSphere($o)===!1)return;gh.copy(r).invert(),id.copy(e.ray).applyMatrix4(gh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=h,x=p;g<x;g++){const m=l.getX(g);jo.fromBufferAttribute(d,m),xh(jo,m,c,r,e,t,this)}}else{const h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,x=p;g<x;g++)jo.fromBufferAttribute(d,g),xh(jo,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function xh(n,e,t,i,r,s,a){const o=id.distanceSqToPoint(n);if(o<t){const c=new G;id.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class jc extends jt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class G0 extends jt{constructor(e,t,i=Zr,r,s,a,o=In,c=In,l,u=oo,d=1){if(u!==oo&&u!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class H0 extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class jd extends Ct{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],u=t/2,d=Math.PI/2*e,h=t,p=2*d+h,g=i*2+s,x=r+1,m=new G,f=new G;for(let M=0;M<=g;M++){let _=0,y=0,T=0,E=0;if(M<=i){const v=M/i,S=v*Math.PI/2;y=-u-e*Math.cos(S),T=e*Math.sin(S),E=-e*Math.cos(S),_=v*d}else if(M<=i+s){const v=(M-i)/s;y=-u+v*t,T=e,E=0,_=d+v*h}else{const v=(M-i-s)/i,S=v*Math.PI/2;y=u+e*Math.sin(S),T=e*Math.cos(S),E=e*Math.sin(S),_=d+h+v*d}const C=Math.max(0,Math.min(1,_/p));let L=0;M===0?L=.5/r:M===g&&(L=-.5/r);for(let v=0;v<=r;v++){const S=v/r,P=S*Math.PI*2,N=Math.sin(P),B=Math.cos(P);f.x=-T*B,f.y=y,f.z=T*N,o.push(f.x,f.y,f.z),m.set(-T*B,E,T*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+L,C)}if(M>0){const v=(M-1)*x;for(let S=0;S<r;S++){const P=v+S,N=v+S+1,B=M*x+S,q=M*x+S+1;a.push(P,N,B),a.push(N,q,B)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jd(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class na extends Ct{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new G,u=new $e;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wi extends Ct{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],p=[];let g=0;const x=[],m=i/2;let f=0;M(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function M(){const y=new G,T=new G;let E=0;const C=(t-e)/i;for(let L=0;L<=s;L++){const v=[],S=L/s,P=S*(t-e)+e;for(let N=0;N<=r;N++){const B=N/r,q=B*c+o,F=Math.sin(q),j=Math.cos(q);T.x=P*F,T.y=-S*i+m,T.z=P*j,d.push(T.x,T.y,T.z),y.set(F,C,j).normalize(),h.push(y.x,y.y,y.z),p.push(B,1-S),v.push(g++)}x.push(v)}for(let L=0;L<r;L++)for(let v=0;v<s;v++){const S=x[v][L],P=x[v+1][L],N=x[v+1][L+1],B=x[v][L+1];(e>0||v!==0)&&(u.push(S,P,B),E+=3),(t>0||v!==s-1)&&(u.push(P,N,B),E+=3)}l.addGroup(f,E,0),f+=E}function _(y){const T=g,E=new $e,C=new G;let L=0;const v=y===!0?e:t,S=y===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,m*S,0),h.push(0,S,0),p.push(.5,.5),g++;const P=g;for(let N=0;N<=r;N++){const q=N/r*c+o,F=Math.cos(q),j=Math.sin(q);C.x=v*j,C.y=m*S,C.z=v*F,d.push(C.x,C.y,C.z),h.push(0,S,0),E.x=F*.5+.5,E.y=j*.5*S+.5,p.push(E.x,E.y),g++}for(let N=0;N<r;N++){const B=T+N,q=P+N;y===!0?u.push(q,q+1,B):u.push(q+1,q,B),L+=3}l.addGroup(f,L,y===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kc extends Wi{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Kc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kd extends Ct{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),l(i),u(),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(s.slice(),3)),this.setAttribute("uv",new _t(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new G,y=new G,T=new G;for(let E=0;E<t.length;E+=3)p(t[E+0],_),p(t[E+1],y),p(t[E+2],T),c(_,y,T,M)}function c(M,_,y,T){const E=T+1,C=[];for(let L=0;L<=E;L++){C[L]=[];const v=M.clone().lerp(y,L/E),S=_.clone().lerp(y,L/E),P=E-L;for(let N=0;N<=P;N++)N===0&&L===E?C[L][N]=v:C[L][N]=v.clone().lerp(S,N/P)}for(let L=0;L<E;L++)for(let v=0;v<2*(E-L)-1;v++){const S=Math.floor(v/2);v%2===0?(h(C[L][S+1]),h(C[L+1][S]),h(C[L][S])):(h(C[L][S+1]),h(C[L+1][S+1]),h(C[L+1][S]))}}function l(M){const _=new G;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(M),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function u(){const M=new G;for(let _=0;_<s.length;_+=3){M.x=s[_+0],M.y=s[_+1],M.z=s[_+2];const y=m(M)/2/Math.PI+.5,T=f(M)/Math.PI+.5;a.push(y,1-T)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){const _=a[M+0],y=a[M+2],T=a[M+4],E=Math.max(_,y,T),C=Math.min(_,y,T);E>.9&&C<.1&&(_<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function p(M,_){const y=M*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){const M=new G,_=new G,y=new G,T=new G,E=new $e,C=new $e,L=new $e;for(let v=0,S=0;v<s.length;v+=9,S+=6){M.set(s[v+0],s[v+1],s[v+2]),_.set(s[v+3],s[v+4],s[v+5]),y.set(s[v+6],s[v+7],s[v+8]),E.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),T.copy(M).add(_).add(y).divideScalar(3);const P=m(T);x(E,S+0,M,P),x(C,S+2,_,P),x(L,S+4,y,P)}}function x(M,_,y,T){T<0&&M.x===1&&(a[_]=M.x-1),y.x===0&&y.z===0&&(a[_]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kd(e.vertices,e.indices,e.radius,e.details)}}class Zd extends Kd{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zd(e.radius,e.detail)}}class vn extends Ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){const M=f*h-a;for(let _=0;_<l;_++){const y=_*d-s;g.push(y,-M,0),x.push(0,0,1),m.push(_/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){const _=M+l*f,y=M+l*(f+1),T=M+1+l*(f+1),E=M+1+l*f;p.push(_,y,E),p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jd extends Ct{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],l=[],u=[];let d=e;const h=(t-e)/r,p=new G,g=new $e;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<r;x++){const m=x*(i+1);for(let f=0;f<i;f++){const M=f+m,_=M,y=M+i+1,T=M+i+2,E=M+1;o.push(_,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jd(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bo extends Ct{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new G,h=new G,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const M=[],_=f/i;let y=0;f===0&&a===0?y=.5/t:f===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const E=T/t;d.x=-e*Math.cos(r+E*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(r+E*s)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(E+y,1-_),M.push(l++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<t;M++){const _=u[f][M+1],y=u[f][M],T=u[f+1][M],E=u[f+1][M+1];(f!==0||a>0)&&p.push(_,y,E),(f!==i-1||c<Math.PI)&&p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mi extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $x extends Zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sd extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jx extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kx extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Zx{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){const p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Jx=new Zx;class Qd{constructor(e){this.manager=e!==void 0?e:Jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Qd.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ts=new WeakMap;class Qx extends Qd{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Fl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Ts.get(a);d===void 0&&(d=[],Ts.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=lo("img");function c(){u(),t&&t(this);const d=Ts.get(this)||[];for(let h=0;h<d.length;h++){const p=d[h];p.onLoad&&p.onLoad(this)}Ts.delete(this),s.manager.itemEnd(e)}function l(d){u(),r&&r(d),Fl.remove(`image:${e}`);const h=Ts.get(this)||[];for(let p=0;p<h.length;p++){const g=h[p];g.onError&&g.onError(d)}Ts.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fl.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class V0 extends Qd{constructor(e){super(e)}load(e,t,i,r){const s=new jt,a=new Qx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class ef extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class e_ extends ef{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Bl=new ft,_h=new G,vh=new G;class t_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $d,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;_h.setFromMatrixPosition(e.matrixWorld),t.position.copy(_h),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),Bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class tf extends F0{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class n_ extends t_{constructor(){super(new tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sh extends ef{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new n_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class i_ extends ef{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class r_ extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class s_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Mh(n,e,t,i){const r=a_(i);switch(t){case A0:return n*e;case Bd:return n*e/r.components*r.byteLength;case zd:return n*e/r.components*r.byteLength;case kd:return n*e*2/r.components*r.byteLength;case Gd:return n*e*2/r.components*r.byteLength;case C0:return n*e*3/r.components*r.byteLength;case ai:return n*e*4/r.components*r.byteLength;case Hd:return n*e*4/r.components*r.byteLength;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:case Iu:return Math.max(n,16)*Math.max(e,8)/4;case Ru:case Lu:return Math.max(n,8)*Math.max(e,8)/2;case Du:case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $u:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ku:case Zu:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qu:case ed:return Math.ceil(n/4)*Math.ceil(e/4)*8;case td:case nd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a_(n){switch(n){case Ei:case y0:return{byteLength:1,components:1};case so:case E0:case is:return{byteLength:2,components:1};case Od:case Fd:return{byteLength:2,components:4};case Zr:case Ud:case xi:return{byteLength:4,components:1};case T0:case w0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dd}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dd);function W0(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function o_(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const x=d[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var c_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l_=`#ifdef USE_ALPHAHASH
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
#endif`,u_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p_=`#ifdef USE_AOMAP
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
#endif`,m_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g_=`#ifdef USE_BATCHING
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
#endif`,x_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,__=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M_=`#ifdef USE_IRIDESCENCE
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
#endif`,b_=`#ifdef USE_BUMPMAP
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
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L_=`#define PI 3.141592653589793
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
} // validated`,I_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D_=`vec3 transformedNormal = objectNormal;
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
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B_="gl_FragColor = linearToOutputTexel( gl_FragColor );",z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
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
}`,K_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q_=`uniform bool receiveShadow;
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
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,ov=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xv=`#if defined( USE_POINTS_UV )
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
#endif`,_v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tS=`#ifdef USE_TRANSMISSION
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
#endif`,nS=`#ifdef USE_TRANSMISSION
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
#endif`,iS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const oS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cS=`uniform sampler2D t2D;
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
}`,lS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`#include <common>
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
}`,pS=`#if DEPTH_PACKING == 3200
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
}`,mS=`#define DISTANCE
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
}`,gS=`#define DISTANCE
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
}`,xS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_S=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`uniform float scale;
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
}`,SS=`uniform vec3 diffuse;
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
}`,MS=`#include <common>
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
}`,bS=`uniform vec3 diffuse;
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
}`,yS=`#define LAMBERT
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
}`,ES=`#define LAMBERT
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
}`,TS=`#define MATCAP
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
}`,wS=`#define MATCAP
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
}`,AS=`#define NORMAL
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
}`,CS=`#define NORMAL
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
}`,RS=`#define PHONG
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
}`,PS=`#define PHONG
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
}`,LS=`#define STANDARD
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
}`,IS=`#define STANDARD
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
}`,DS=`#define TOON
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
}`,NS=`#define TOON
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
}`,US=`uniform float size;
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
}`,OS=`uniform vec3 diffuse;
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
}`,FS=`#include <common>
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
}`,BS=`uniform vec3 color;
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
}`,zS=`uniform float rotation;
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
}`,kS=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:c_,alphahash_pars_fragment:l_,alphamap_fragment:u_,alphamap_pars_fragment:d_,alphatest_fragment:f_,alphatest_pars_fragment:h_,aomap_fragment:p_,aomap_pars_fragment:m_,batching_pars_vertex:g_,batching_vertex:x_,begin_vertex:__,beginnormal_vertex:v_,bsdfs:S_,iridescence_fragment:M_,bumpmap_pars_fragment:b_,clipping_planes_fragment:y_,clipping_planes_pars_fragment:E_,clipping_planes_pars_vertex:T_,clipping_planes_vertex:w_,color_fragment:A_,color_pars_fragment:C_,color_pars_vertex:R_,color_vertex:P_,common:L_,cube_uv_reflection_fragment:I_,defaultnormal_vertex:D_,displacementmap_pars_vertex:N_,displacementmap_vertex:U_,emissivemap_fragment:O_,emissivemap_pars_fragment:F_,colorspace_fragment:B_,colorspace_pars_fragment:z_,envmap_fragment:k_,envmap_common_pars_fragment:G_,envmap_pars_fragment:H_,envmap_pars_vertex:V_,envmap_physical_pars_fragment:ev,envmap_vertex:W_,fog_vertex:X_,fog_pars_vertex:q_,fog_fragment:Y_,fog_pars_fragment:$_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:K_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:J_,lights_pars_begin:Q_,lights_toon_fragment:tv,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:rv,lights_physical_fragment:sv,lights_physical_pars_fragment:av,lights_fragment_begin:ov,lights_fragment_maps:cv,lights_fragment_end:lv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:hv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:xv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:vv,morphinstance_vertex:Sv,morphcolor_vertex:Mv,morphnormal_vertex:bv,morphtarget_pars_vertex:yv,morphtarget_vertex:Ev,normal_fragment_begin:Tv,normal_fragment_maps:wv,normal_pars_fragment:Av,normal_pars_vertex:Cv,normal_vertex:Rv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Nv,opaque_fragment:Uv,packing:Ov,premultiplied_alpha_fragment:Fv,project_vertex:Bv,dithering_fragment:zv,dithering_pars_fragment:kv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Wv,shadowmap_vertex:Xv,shadowmask_pars_fragment:qv,skinbase_vertex:Yv,skinning_pars_vertex:$v,skinning_vertex:jv,skinnormal_vertex:Kv,specularmap_fragment:Zv,specularmap_pars_fragment:Jv,tonemapping_fragment:Qv,tonemapping_pars_fragment:eS,transmission_fragment:tS,transmission_pars_fragment:nS,uv_pars_fragment:iS,uv_pars_vertex:rS,uv_vertex:sS,worldpos_vertex:aS,background_vert:oS,background_frag:cS,backgroundCube_vert:lS,backgroundCube_frag:uS,cube_vert:dS,cube_frag:fS,depth_vert:hS,depth_frag:pS,distanceRGBA_vert:mS,distanceRGBA_frag:gS,equirect_vert:xS,equirect_frag:_S,linedashed_vert:vS,linedashed_frag:SS,meshbasic_vert:MS,meshbasic_frag:bS,meshlambert_vert:yS,meshlambert_frag:ES,meshmatcap_vert:TS,meshmatcap_frag:wS,meshnormal_vert:AS,meshnormal_frag:CS,meshphong_vert:RS,meshphong_frag:PS,meshphysical_vert:LS,meshphysical_frag:IS,meshtoon_vert:DS,meshtoon_frag:NS,points_vert:US,points_frag:OS,shadow_vert:FS,shadow_frag:BS,sprite_vert:zS,sprite_frag:kS},we={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},pi={basic:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:cn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:cn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:cn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:cn([we.points,we.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:cn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:cn([we.common,we.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:cn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:cn([we.sprite,we.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:cn([we.common,we.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:cn([we.lights,we.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};pi.physical={uniforms:cn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Ko={r:0,b:0,g:0},Pr=new qn,GS=new ft;function HS(n,e,t,i,r,s,a){const o=new Re(0);let c=s===!0?0:1,l,u,d=null,h=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1;const T=g(_);T===null?f(o,c):T&&T.isColor&&(f(T,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,y){const T=g(y);T&&(T.isCubeTexture||T.mapping===Yc)?(u===void 0&&(u=new ut(new St(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:ta(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Pr.copy(y.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(GS.makeRotationFromEuler(Pr)),u.material.toneMapped=ot.getTransfer(T.colorSpace)!==mt,(d!==T||h!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ut(new vn(2,2),new Ti({name:"BackgroundMaterial",uniforms:ta(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ot.getTransfer(T.colorSpace)!==mt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,h=T.version,p=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,y){_.getRGB(Ko,O0(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,y,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,f(o,c)},render:x,addToRenderList:m,dispose:M}}function VS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(S,P,N,B,q){let F=!1;const j=d(B,N,P);s!==j&&(s=j,l(s.object)),F=p(S,B,N,q),F&&g(S,B,N,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(S,P,N,B),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function d(S,P,N){const B=N.wireframe===!0;let q=i[S.id];q===void 0&&(q={},i[S.id]=q);let F=q[P.id];F===void 0&&(F={},q[P.id]=F);let j=F[B];return j===void 0&&(j=h(c()),F[B]=j),j}function h(S){const P=[],N=[],B=[];for(let q=0;q<t;q++)P[q]=0,N[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,P,N,B){const q=s.attributes,F=P.attributes;let j=0;const ce=N.getAttributes();for(const Y in ce)if(ce[Y].location>=0){const de=q[Y];let ve=F[Y];if(ve===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;j++}return s.attributesNum!==j||s.index!==B}function g(S,P,N,B){const q={},F=P.attributes;let j=0;const ce=N.getAttributes();for(const Y in ce)if(ce[Y].location>=0){let de=F[Y];de===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(de=S.instanceColor));const ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),q[Y]=ve,j++}s.attributes=q,s.attributesNum=j,s.index=B}function x(){const S=s.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function m(S){f(S,0)}function f(S,P){const N=s.newAttributes,B=s.enabledAttributes,q=s.attributeDivisors;N[S]=1,B[S]===0&&(n.enableVertexAttribArray(S),B[S]=1),q[S]!==P&&(n.vertexAttribDivisor(S,P),q[S]=P)}function M(){const S=s.newAttributes,P=s.enabledAttributes;for(let N=0,B=P.length;N<B;N++)P[N]!==S[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function _(S,P,N,B,q,F,j){j===!0?n.vertexAttribIPointer(S,P,N,q,F):n.vertexAttribPointer(S,P,N,B,q,F)}function y(S,P,N,B){x();const q=B.attributes,F=N.getAttributes(),j=P.defaultAttributeValues;for(const ce in F){const Y=F[ce];if(Y.location>=0){let ae=q[ce];if(ae===void 0&&(ce==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),ce==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){const de=ae.normalized,ve=ae.itemSize,Pe=e.get(ae);if(Pe===void 0)continue;const Ne=Pe.buffer,Be=Pe.type,Ee=Pe.bytesPerElement,$=Be===n.INT||Be===n.UNSIGNED_INT||ae.gpuType===Ud;if(ae.isInterleavedBufferAttribute){const K=ae.data,V=K.stride,ne=ae.offset;if(K.isInstancedInterleavedBuffer){for(let z=0;z<Y.locationSize;z++)f(Y.location+z,K.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let z=0;z<Y.locationSize;z++)m(Y.location+z);n.bindBuffer(n.ARRAY_BUFFER,Ne);for(let z=0;z<Y.locationSize;z++)_(Y.location+z,ve/Y.locationSize,Be,de,V*Ee,(ne+ve/Y.locationSize*z)*Ee,$)}else{if(ae.isInstancedBufferAttribute){for(let K=0;K<Y.locationSize;K++)f(Y.location+K,ae.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let K=0;K<Y.locationSize;K++)m(Y.location+K);n.bindBuffer(n.ARRAY_BUFFER,Ne);for(let K=0;K<Y.locationSize;K++)_(Y.location+K,ve/Y.locationSize,Be,de,ve*Ee,ve/Y.locationSize*K*Ee,$)}}else if(j!==void 0){const de=j[ce];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(Y.location,de);break;case 3:n.vertexAttrib3fv(Y.location,de);break;case 4:n.vertexAttrib4fv(Y.location,de);break;default:n.vertexAttrib1fv(Y.location,de)}}}}M()}function T(){L();for(const S in i){const P=i[S];for(const N in P){const B=P[N];for(const q in B)u(B[q].object),delete B[q];delete P[N]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const N in P){const B=P[N];for(const q in B)u(B[q].object),delete B[q];delete P[N]}delete i[S.id]}function C(S){for(const P in i){const N=i[P];if(N[S.id]===void 0)continue;const B=N[S.id];for(const q in B)u(B[q].object),delete B[q];delete N[S.id]}}function L(){v(),a=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function WS(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function c(l,u,d,h){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function XS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==ai&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ei&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xi&&!L)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ye("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:T,maxSamples:E}}function qS(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Fr,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const M=s?0:i,_=M*4;let y=f.clippingState||null;c.value=y,y=u(g,h,_,p);for(let T=0;T!==_;++T)y[T]=t[T];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const f=p+x*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,y=p;_!==x;++_,y+=4)a.copy(d[_]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function YS(n){let e=new WeakMap;function t(a,o){return o===wu?a.mapping=Js:o===Au&&(a.mapping=Qs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===wu||o===Au)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new kx(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const ur=4,bh=[.125,.215,.35,.446,.526,.582],kr=20,$S=256,Aa=new tf,yh=new Re;let zl=null,kl=0,Gl=0,Hl=!1;const jS=new G;class Eh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=jS}=s;zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,kl,Gl),this._renderer.xr.enabled=Hl,e.scissorTest=!1,ws(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:is,format:ai,colorSpace:ea,depthBuffer:!1},r=Th(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=KS(s)),this._blurMaterial=JS(s,e,t),this._ggxMaterial=ZS(s,e,t)}return r}_compileMaterial(e){const t=new ut(new Ct,e);this._renderer.compile(t,Aa)}_sceneToCubeUV(e,t,i,r,s){const c=new mn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(yh),d.toneMapping=fr,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new St,new Fn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,m=x.material;let f=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,f=!0):(m.color.copy(yh),f=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[_],s.y,s.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[_]));const T=this._cubeSize;ws(r,y*T,_>2?T:0,T,T),d.setRenderTarget(r),f&&d.render(x,c),d.render(e,c)}d.toneMapping=p,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Js||e.mapping===Qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;ws(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Aa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const c=a.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=.05+l*.95,p=d*h,{_lodMax:g}=this,x=this._sizeLods[i],m=3*x*(i>g-ur?i-g+ur:0),f=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=g-t,ws(s,m,f,3*x,2*x),r.setRenderTarget(s),r.render(o,Aa),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-i,ws(e,m,f,3*x,2*x),r.setRenderTarget(e),r.render(o,Aa)}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Lt("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[r];d.material=l;const h=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*kr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):kr;m>kr&&Ye(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${kr}`);const f=[];let M=0;for(let C=0;C<kr;++C){const L=C/x,v=Math.exp(-L*L/2);f.push(v),C===0?M+=v:C<m&&(M+=2*v)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-i;const y=this._sizeLods[r],T=3*y*(r>_-ur?r-_+ur:0),E=4*(this._cubeSize-y);ws(t,T,E,3*y,2*y),c.setRenderTarget(t),c.render(d,Aa)}}function KS(n){const e=[],t=[],i=[];let r=n;const s=n-ur+1+bh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>n-ur?c=bh[a-n+ur-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,m=2,f=1,M=new Float32Array(x*g*p),_=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let E=0;E<p;E++){const C=E%3*2/3-1,L=E>2?0:-1,v=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];M.set(v,x*g*E),_.set(h,m*g*E);const S=[E,E,E,E,E,E];y.set(S,f*g*E)}const T=new Ct;T.setAttribute("position",new Nt(M,x)),T.setAttribute("uv",new Nt(_,m)),T.setAttribute("faceIndex",new Nt(y,f)),i.push(new ut(T,null)),r>ur&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Th(n,e,t){const i=new mr(n,e,t);return i.texture.mapping=Yc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ws(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ZS(n,e,t){return new Ti({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$S,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function JS(n,e,t){const i=new Float32Array(kr),r=new G(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function wh(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ah(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function QS(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===wu||c===Au,u=c===Js||c===Qs;if(l||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Eh(n)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Eh(n)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function eM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&uo("WebGLRenderer: "+i+" extension not supported."),r}}}function tM(n,e,t,i){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function l(d){const h=[],p=d.index,g=d.attributes.position;let x=0;if(p!==null){const M=p.array;x=p.version;for(let _=0,y=M.length;_<y;_+=3){const T=M[_+0],E=M[_+1],C=M[_+2];h.push(T,E,E,C,C,T)}}else if(g!==void 0){const M=g.array;x=g.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const T=_+0,E=_+1,C=_+2;h.push(T,E,E,C,C,T)}}else return;const m=new(P0(h)?U0:N0)(h,1);m.version=x;const f=s.get(d);f&&e.remove(f),s.set(d,m)}function u(d){const h=s.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function nM(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,p){n.drawElements(i,p,s,h*a),t.update(p,i,1)}function l(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,h*a,g),t.update(p,i,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(h,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*x[M];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function iM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rM(n,e,t){const i=new WeakMap,r=new At;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let v=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*T*4*d),C=new L0(E,y,T,d);C.type=xi,C.needsUpdate=!0;const L=_*4;for(let S=0;S<d;S++){const P=m[S],N=f[S],B=M[S],q=y*T*4*S;for(let F=0;F<P.count;F++){const j=F*L;p===!0&&(r.fromBufferAttribute(P,F),E[q+j+0]=r.x,E[q+j+1]=r.y,E[q+j+2]=r.z,E[q+j+3]=0),g===!0&&(r.fromBufferAttribute(N,F),E[q+j+4]=r.x,E[q+j+5]=r.y,E[q+j+6]=r.z,E[q+j+7]=0),x===!0&&(r.fromBufferAttribute(B,F),E[q+j+8]=r.x,E[q+j+9]=r.y,E[q+j+10]=r.z,E[q+j+11]=B.itemSize===4?r.w:1)}}h={count:d,texture:C,size:new $e(y,T)},i.set(o,h),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function sM(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const X0=new jt,Ch=new G0(1,1),q0=new L0,Y0=new yx,$0=new B0,Rh=[],Ph=[],Lh=new Float32Array(16),Ih=new Float32Array(9),Dh=new Float32Array(4);function ma(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Rh[r];if(s===void 0&&(s=new Float32Array(r),Rh[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jc(n,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function aM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function cM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function lM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function uM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;Dh.set(i),n.uniformMatrix2fv(this.addr,!1,Dh),Gt(t,i)}}function dM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;Ih.set(i),n.uniformMatrix3fv(this.addr,!1,Ih),Gt(t,i)}}function fM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;Lh.set(i),n.uniformMatrix4fv(this.addr,!1,Lh),Gt(t,i)}}function hM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function mM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function gM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function xM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function vM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function SM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function MM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ch.compareFunction=R0,s=Ch):s=X0,t.setTexture2D(e||s,r)}function bM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Y0,r)}function yM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||$0,r)}function EM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||q0,r)}function TM(n){switch(n){case 5126:return aM;case 35664:return oM;case 35665:return cM;case 35666:return lM;case 35674:return uM;case 35675:return dM;case 35676:return fM;case 5124:case 35670:return hM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return xM;case 36294:return _M;case 36295:return vM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return EM}}function wM(n,e){n.uniform1fv(this.addr,e)}function AM(n,e){const t=ma(e,this.size,2);n.uniform2fv(this.addr,t)}function CM(n,e){const t=ma(e,this.size,3);n.uniform3fv(this.addr,t)}function RM(n,e){const t=ma(e,this.size,4);n.uniform4fv(this.addr,t)}function PM(n,e){const t=ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function LM(n,e){const t=ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function IM(n,e){const t=ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function DM(n,e){n.uniform1iv(this.addr,e)}function NM(n,e){n.uniform2iv(this.addr,e)}function UM(n,e){n.uniform3iv(this.addr,e)}function OM(n,e){n.uniform4iv(this.addr,e)}function FM(n,e){n.uniform1uiv(this.addr,e)}function BM(n,e){n.uniform2uiv(this.addr,e)}function zM(n,e){n.uniform3uiv(this.addr,e)}function kM(n,e){n.uniform4uiv(this.addr,e)}function GM(n,e,t){const i=this.cache,r=e.length,s=Jc(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||X0,s[a])}function HM(n,e,t){const i=this.cache,r=e.length,s=Jc(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Y0,s[a])}function VM(n,e,t){const i=this.cache,r=e.length,s=Jc(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||$0,s[a])}function WM(n,e,t){const i=this.cache,r=e.length,s=Jc(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||q0,s[a])}function XM(n){switch(n){case 5126:return wM;case 35664:return AM;case 35665:return CM;case 35666:return RM;case 35674:return PM;case 35675:return LM;case 35676:return IM;case 5124:case 35670:return DM;case 35667:case 35671:return NM;case 35668:case 35672:return UM;case 35669:case 35673:return OM;case 5125:return FM;case 36294:return BM;case 36295:return zM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return WM}}class qM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=TM(t.type)}}class YM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=XM(t.type)}}class $M{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function Nh(n,e){n.seq.push(e),n.map[e.id]=e}function jM(n,e,t){const i=n.name,r=i.length;for(Vl.lastIndex=0;;){const s=Vl.exec(i),a=Vl.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Nh(t,l===void 0?new qM(o,n,e):new YM(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new $M(o),Nh(t,d)),t=d}}}class fc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);jM(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Uh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const KM=37297;let ZM=0;function JM(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Oh=new Ke;function QM(n){ot._getMatrix(Oh,ot.workingColorSpace,n);const e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case vc:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+JM(n.getShaderSource(e),o)}else return s}function eb(n,e){const t=QM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tb(n,e){let t;switch(e){case Fg:t="Linear";break;case Bg:t="Reinhard";break;case zg:t="Cineon";break;case Nd:t="ACESFilmic";break;case Gg:t="AgX";break;case Hg:t="Neutral";break;case kg:t="Custom";break;default:Ye("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zo=new G;function nb(){ot.getLuminanceCoefficients(Zo);const n=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function rb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Na(n){return n!==""}function Bh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(n){return n.replace(ab,cb)}const ob=new Map;function cb(n,e){let t=Ze[e];if(t===void 0){const i=ob.get(e);if(i!==void 0)t=Ze[i],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ad(t)}const lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(n){return n.replace(lb,ub)}function ub(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function db(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===S0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===M0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function fb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hb(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Qs&&(e="ENVMAP_MODE_REFRACTION"),e}function pb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ug:e="ENVMAP_BLENDING_MIX";break;case Og:e="ENVMAP_BLENDING_ADD";break}return e}function mb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gb(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=db(t),l=fb(t),u=hb(t),d=pb(t),h=mb(t),p=ib(t),g=rb(s),x=r.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Na).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Na).join(`
`),f.length>0&&(f+=`
`)):(m=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),f=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?Ze.tonemapping_pars_fragment:"",t.toneMapping!==fr?tb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,eb("linearToOutputTexel",t.outputColorSpace),nb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=ad(a),a=Bh(a,t),a=zh(a,t),o=ad(o),o=Bh(o,t),o=zh(o,t),a=kh(a),o=kh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=M+m+a,y=M+f+o,T=Uh(r,r.VERTEX_SHADER,_),E=Uh(r,r.FRAGMENT_SHADER,y);r.attachShader(x,T),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(P){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(x)||"",B=r.getShaderInfoLog(T)||"",q=r.getShaderInfoLog(E)||"",F=N.trim(),j=B.trim(),ce=q.trim();let Y=!0,ae=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,E);else{const de=Fh(r,T,"vertex"),ve=Fh(r,E,"fragment");Lt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+de+`
`+ve)}else F!==""?Ye("WebGLProgram: Program Info Log:",F):(j===""||ce==="")&&(ae=!1);ae&&(P.diagnostics={runnable:Y,programLog:F,vertexShader:{log:j,prefix:m},fragmentShader:{log:ce,prefix:f}})}r.deleteShader(T),r.deleteShader(E),L=new fc(r,x),v=sb(r,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,KM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ZM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}let xb=0;class _b{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vb(e),t.set(e,i)),i}}class vb{constructor(e){this.id=xb++,this.code=e,this.usedTimes=0}}function Sb(n,e,t,i,r,s,a){const o=new I0,c=new _b,l=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,P,N,B){const q=N.fog,F=B.geometry,j=v.isMeshStandardMaterial?N.environment:null,ce=(v.isMeshStandardMaterial?t:e).get(v.envMap||j),Y=ce&&ce.mapping===Yc?ce.image.height:null,ae=g[v.type];v.precision!==null&&(p=r.getMaxPrecision(v.precision),p!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const de=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ve=de!==void 0?de.length:0;let Pe=0;F.morphAttributes.position!==void 0&&(Pe=1),F.morphAttributes.normal!==void 0&&(Pe=2),F.morphAttributes.color!==void 0&&(Pe=3);let Ne,Be,Ee,$;if(ae){const it=pi[ae];Ne=it.vertexShader,Be=it.fragmentShader}else Ne=v.vertexShader,Be=v.fragmentShader,c.update(v),Ee=c.getVertexShaderID(v),$=c.getFragmentShaderID(v);const K=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),ne=B.isInstancedMesh===!0,z=B.isBatchedMesh===!0,Z=!!v.map,me=!!v.matcap,se=!!ce,xe=!!v.aoMap,R=!!v.lightMap,he=!!v.bumpMap,Me=!!v.normalMap,Fe=!!v.displacementMap,_e=!!v.emissiveMap,Xe=!!v.metalnessMap,Te=!!v.roughnessMap,te=v.anisotropy>0,A=v.clearcoat>0,b=v.dispersion>0,k=v.iridescence>0,D=v.sheen>0,O=v.transmission>0,U=te&&!!v.anisotropyMap,le=A&&!!v.clearcoatMap,ue=A&&!!v.clearcoatNormalMap,Ae=A&&!!v.clearcoatRoughnessMap,ye=k&&!!v.iridescenceMap,oe=k&&!!v.iridescenceThicknessMap,fe=D&&!!v.sheenColorMap,Ue=D&&!!v.sheenRoughnessMap,Le=!!v.specularMap,be=!!v.specularColorMap,ze=!!v.specularIntensityMap,I=O&&!!v.transmissionMap,ge=O&&!!v.thicknessMap,H=!!v.gradientMap,J=!!v.alphaMap,re=v.alphaTest>0,ie=!!v.alphaHash,pe=!!v.extensions;let ke=fr;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ke=n.toneMapping);const dt={shaderID:ae,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:Be,defines:v.defines,customVertexShaderID:Ee,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:z,batchingColor:z&&B._colorsTexture!==null,instancing:ne,instancingColor:ne&&B.instanceColor!==null,instancingMorph:ne&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ea,alphaToCoverage:!!v.alphaToCoverage,map:Z,matcap:me,envMap:se,envMapMode:se&&ce.mapping,envMapCubeUVHeight:Y,aoMap:xe,lightMap:R,bumpMap:he,normalMap:Me,displacementMap:h&&Fe,emissiveMap:_e,normalMapObjectSpace:Me&&v.normalMapType===qg,normalMapTangentSpace:Me&&v.normalMapType===$c,metalnessMap:Xe,roughnessMap:Te,anisotropy:te,anisotropyMap:U,clearcoat:A,clearcoatMap:le,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ae,dispersion:b,iridescence:k,iridescenceMap:ye,iridescenceThicknessMap:oe,sheen:D,sheenColorMap:fe,sheenRoughnessMap:Ue,specularMap:Le,specularColorMap:be,specularIntensityMap:ze,transmission:O,transmissionMap:I,thicknessMap:ge,gradientMap:H,opaque:v.transparent===!1&&v.blending===Gs&&v.alphaToCoverage===!1,alphaMap:J,alphaTest:re,alphaHash:ie,combine:v.combine,mapUv:Z&&x(v.map.channel),aoMapUv:xe&&x(v.aoMap.channel),lightMapUv:R&&x(v.lightMap.channel),bumpMapUv:he&&x(v.bumpMap.channel),normalMapUv:Me&&x(v.normalMap.channel),displacementMapUv:Fe&&x(v.displacementMap.channel),emissiveMapUv:_e&&x(v.emissiveMap.channel),metalnessMapUv:Xe&&x(v.metalnessMap.channel),roughnessMapUv:Te&&x(v.roughnessMap.channel),anisotropyMapUv:U&&x(v.anisotropyMap.channel),clearcoatMapUv:le&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(v.sheenRoughnessMap.channel),specularMapUv:Le&&x(v.specularMap.channel),specularColorMapUv:be&&x(v.specularColorMap.channel),specularIntensityMapUv:ze&&x(v.specularIntensityMap.channel),transmissionMapUv:I&&x(v.transmissionMap.channel),thicknessMapUv:ge&&x(v.thicknessMap.channel),alphaMapUv:J&&x(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||te),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Z||J),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:V,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:Z&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:_e&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ii,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pe&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&v.extensions.multiDraw===!0||z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function f(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(M(S,v),_(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function M(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function _(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),v.push(o.mask)}function y(v){const S=g[v.type];let P;if(S){const N=pi[S];P=Ox.clone(N.uniforms)}else P=v.uniforms;return P}function T(v,S){let P;for(let N=0,B=u.length;N<B;N++){const q=u[N];if(q.cacheKey===S){P=q,++P.usedTimes;break}}return P===void 0&&(P=new gb(n,S,v,s),u.push(P)),P}function E(v){if(--v.usedTimes===0){const S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),v.destroy()}}function C(v){c.remove(v)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:L}}function Mb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function bb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,p,g,x,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function o(d,h,p,g,x,m){const f=a(d,h,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(d,h,p,g,x,m){const f=a(d,h,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,h){t.length>1&&t.sort(d||bb),i.length>1&&i.sort(h||Hh),r.length>1&&r.sort(h||Hh)}function u(){for(let d=e,h=n.length;d<h;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function yb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Vh,n.set(i,[a])):r>=s.length?(a=new Vh,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Eb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Re};break;case"SpotLight":t={position:new G,direction:new G,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function Tb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let wb=0;function Ab(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cb(n){const e=new Eb,t=Tb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);const r=new G,s=new ft,a=new ft;function o(l){let u=0,d=0,h=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,M=0,_=0,y=0,T=0,E=0,C=0;l.sort(Ab);for(let v=0,S=l.length;v<S;v++){const P=l[v],N=P.color,B=P.intensity,q=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*B,d+=N.g*B,h+=N.b*B;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],B);C++}else if(P.isDirectionalLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ce=P.shadow,Y=t.get(P);Y.shadowIntensity=ce.intensity,Y.shadowBias=ce.bias,Y.shadowNormalBias=ce.normalBias,Y.shadowRadius=ce.radius,Y.shadowMapSize=ce.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=P.shadow.matrix,M++}i.directional[p]=j,p++}else if(P.isSpotLight){const j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(N).multiplyScalar(B),j.distance=q,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[x]=j;const ce=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,ce.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[x]=ce.matrix,P.castShadow){const Y=t.get(P);Y.shadowIntensity=ce.intensity,Y.shadowBias=ce.bias,Y.shadowNormalBias=ce.normalBias,Y.shadowRadius=ce.radius,Y.shadowMapSize=ce.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=F,y++}x++}else if(P.isRectAreaLight){const j=e.get(P);j.color.copy(N).multiplyScalar(B),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=j,m++}else if(P.isPointLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){const ce=P.shadow,Y=t.get(P);Y.shadowIntensity=ce.intensity,Y.shadowBias=ce.bias,Y.shadowNormalBias=ce.normalBias,Y.shadowRadius=ce.radius,Y.shadowMapSize=ce.mapSize,Y.shadowCameraNear=ce.camera.near,Y.shadowCameraFar=ce.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=j,g++}else if(P.isHemisphereLight){const j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(B),j.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[f]=j,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==M||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==T||L.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=M,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=T,L.numLightProbes=C,i.version=wb++)}function c(l,u){let d=0,h=0,p=0,g=0,x=0;const m=u.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const _=l[f];if(_.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(_.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function Wh(n){const e=new Cb(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Rb(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Wh(n),e.set(r,[o])):s>=a.length?(o=new Wh(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lb=`uniform sampler2D shadow_pass;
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
}`;function Ib(n,e,t){let i=new $d;const r=new $e,s=new $e,a=new At,o=new jx({depthPacking:Xg}),c=new Kx,l={},u=t.maxTextureSize,d={[Ki]:ln,[ln]:Ki,[ii]:ii},h=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Pb,fragmentShader:Lb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ut(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S0;let f=this.type;this.render=function(E,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const v=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(qi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=f!==Ui&&this.type===Ui,q=f===Ui&&this.type!==Ui;for(let F=0,j=E.length;F<j;F++){const ce=E[F],Y=ce.shadow;if(Y===void 0){Ye("WebGLShadowMap:",ce,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const ae=Y.getFrameExtents();if(r.multiply(ae),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,Y.mapSize.y=s.y)),Y.map===null||B===!0||q===!0){const ve=this.type!==Ui?{minFilter:In,magFilter:In}:{};Y.map!==null&&Y.map.dispose(),Y.map=new mr(r.x,r.y,ve),Y.map.texture.name=ce.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const de=Y.getViewportCount();for(let ve=0;ve<de;ve++){const Pe=Y.getViewport(ve);a.set(s.x*Pe.x,s.y*Pe.y,s.x*Pe.z,s.y*Pe.w),N.viewport(a),Y.updateMatrices(ce,ve),i=Y.getFrustum(),y(C,L,Y.camera,ce,this.type)}Y.isPointLightShadow!==!0&&this.type===Ui&&M(Y,L),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,S,P)};function M(E,C){const L=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new mr(r.x,r.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,L,h,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,L,p,x,null)}function _(E,C,L,v){let S=null;const P=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=L.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const N=S.uuid,B=C.uuid;let q=l[N];q===void 0&&(q={},l[N]=q);let F=q[B];F===void 0&&(F=S.clone(),q[B]=F,C.addEventListener("dispose",T)),S=F}if(S.visible=C.visible,S.wireframe=C.wireframe,v===Ui?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=n.properties.get(S);N.light=L}return S}function y(E,C,L,v,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Ui)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const B=e.update(E),q=E.material;if(Array.isArray(q)){const F=B.groups;for(let j=0,ce=F.length;j<ce;j++){const Y=F[j],ae=q[Y.materialIndex];if(ae&&ae.visible){const de=_(E,ae,v,S);E.onBeforeShadow(n,E,C,L,B,de,Y),n.renderBufferDirect(L,null,B,de,E,Y),E.onAfterShadow(n,E,C,L,B,de,Y)}}}else if(q.visible){const F=_(E,q,v,S);E.onBeforeShadow(n,E,C,L,B,F,null),n.renderBufferDirect(L,null,B,F,E,null),E.onAfterShadow(n,E,C,L,B,F,null)}}const N=E.children;for(let B=0,q=N.length;B<q;B++)y(N[B],C,L,v,S)}function T(E){E.target.removeEventListener("dispose",T);for(const L in l){const v=l[L],S=E.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}const Db={[vu]:Su,[Mu]:Eu,[bu]:Tu,[Zs]:yu,[Su]:vu,[Eu]:Mu,[Tu]:bu,[yu]:Zs};function Nb(n,e){function t(){let I=!1;const ge=new At;let H=null;const J=new At(0,0,0,0);return{setMask:function(re){H!==re&&!I&&(n.colorMask(re,re,re,re),H=re)},setLocked:function(re){I=re},setClear:function(re,ie,pe,ke,dt){dt===!0&&(re*=ke,ie*=ke,pe*=ke),ge.set(re,ie,pe,ke),J.equals(ge)===!1&&(n.clearColor(re,ie,pe,ke),J.copy(ge))},reset:function(){I=!1,H=null,J.set(-1,0,0,0)}}}function i(){let I=!1,ge=!1,H=null,J=null,re=null;return{setReversed:function(ie){if(ge!==ie){const pe=e.get("EXT_clip_control");ie?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),ge=ie;const ke=re;re=null,this.setClear(ke)}},getReversed:function(){return ge},setTest:function(ie){ie?K(n.DEPTH_TEST):V(n.DEPTH_TEST)},setMask:function(ie){H!==ie&&!I&&(n.depthMask(ie),H=ie)},setFunc:function(ie){if(ge&&(ie=Db[ie]),J!==ie){switch(ie){case vu:n.depthFunc(n.NEVER);break;case Su:n.depthFunc(n.ALWAYS);break;case Mu:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case bu:n.depthFunc(n.EQUAL);break;case yu:n.depthFunc(n.GEQUAL);break;case Eu:n.depthFunc(n.GREATER);break;case Tu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=ie}},setLocked:function(ie){I=ie},setClear:function(ie){re!==ie&&(ge&&(ie=1-ie),n.clearDepth(ie),re=ie)},reset:function(){I=!1,H=null,J=null,re=null,ge=!1}}}function r(){let I=!1,ge=null,H=null,J=null,re=null,ie=null,pe=null,ke=null,dt=null;return{setTest:function(it){I||(it?K(n.STENCIL_TEST):V(n.STENCIL_TEST))},setMask:function(it){ge!==it&&!I&&(n.stencilMask(it),ge=it)},setFunc:function(it,nn,rn){(H!==it||J!==nn||re!==rn)&&(n.stencilFunc(it,nn,rn),H=it,J=nn,re=rn)},setOp:function(it,nn,rn){(ie!==it||pe!==nn||ke!==rn)&&(n.stencilOp(it,nn,rn),ie=it,pe=nn,ke=rn)},setLocked:function(it){I=it},setClear:function(it){dt!==it&&(n.clearStencil(it),dt=it)},reset:function(){I=!1,ge=null,H=null,J=null,re=null,ie=null,pe=null,ke=null,dt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let u={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,_=null,y=null,T=null,E=null,C=new Re(0,0,0),L=0,v=!1,S=null,P=null,N=null,B=null,q=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ce=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Y)[1]),j=ce>=1):Y.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),j=ce>=2);let ae=null,de={};const ve=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Ne=new At().fromArray(ve),Be=new At().fromArray(Pe);function Ee(I,ge,H,J){const re=new Uint8Array(4),ie=n.createTexture();n.bindTexture(I,ie),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pe=0;pe<H;pe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ge+pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ie}const $={};$[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(Zs),he(!1),Me(Bf),K(n.CULL_FACE),xe(qi);function K(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function V(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function ne(I,ge){return d[I]!==ge?(n.bindFramebuffer(I,ge),d[I]=ge,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ge),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function z(I,ge){let H=p,J=!1;if(I){H=h.get(ge),H===void 0&&(H=[],h.set(ge,H));const re=I.textures;if(H.length!==re.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,pe=re.length;ie<pe;ie++)H[ie]=n.COLOR_ATTACHMENT0+ie;H.length=re.length,J=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,J=!0);J&&n.drawBuffers(H)}function Z(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const me={[zr]:n.FUNC_ADD,[_g]:n.FUNC_SUBTRACT,[vg]:n.FUNC_REVERSE_SUBTRACT};me[Sg]=n.MIN,me[Mg]=n.MAX;const se={[bg]:n.ZERO,[yg]:n.ONE,[Eg]:n.SRC_COLOR,[xu]:n.SRC_ALPHA,[Pg]:n.SRC_ALPHA_SATURATE,[Cg]:n.DST_COLOR,[wg]:n.DST_ALPHA,[Tg]:n.ONE_MINUS_SRC_COLOR,[_u]:n.ONE_MINUS_SRC_ALPHA,[Rg]:n.ONE_MINUS_DST_COLOR,[Ag]:n.ONE_MINUS_DST_ALPHA,[Lg]:n.CONSTANT_COLOR,[Ig]:n.ONE_MINUS_CONSTANT_COLOR,[Dg]:n.CONSTANT_ALPHA,[Ng]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(I,ge,H,J,re,ie,pe,ke,dt,it){if(I===qi){x===!0&&(V(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),I!==xg){if(I!==m||it!==v){if((f!==zr||y!==zr)&&(n.blendEquation(n.FUNC_ADD),f=zr,y=zr),it)switch(I){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ro:n.blendFunc(n.ONE,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Lt("WebGLState: Invalid blending: ",I);break}else switch(I){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zf:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kf:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",I);break}M=null,_=null,T=null,E=null,C.set(0,0,0),L=0,m=I,v=it}return}re=re||ge,ie=ie||H,pe=pe||J,(ge!==f||re!==y)&&(n.blendEquationSeparate(me[ge],me[re]),f=ge,y=re),(H!==M||J!==_||ie!==T||pe!==E)&&(n.blendFuncSeparate(se[H],se[J],se[ie],se[pe]),M=H,_=J,T=ie,E=pe),(ke.equals(C)===!1||dt!==L)&&(n.blendColor(ke.r,ke.g,ke.b,dt),C.copy(ke),L=dt),m=I,v=!1}function R(I,ge){I.side===ii?V(n.CULL_FACE):K(n.CULL_FACE);let H=I.side===ln;ge&&(H=!H),he(H),I.blending===Gs&&I.transparent===!1?xe(qi):xe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),_e(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):V(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(I){S!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),S=I)}function Me(I){I!==mg?(K(n.CULL_FACE),I!==P&&(I===Bf?n.cullFace(n.BACK):I===gg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):V(n.CULL_FACE),P=I}function Fe(I){I!==N&&(j&&n.lineWidth(I),N=I)}function _e(I,ge,H){I?(K(n.POLYGON_OFFSET_FILL),(B!==ge||q!==H)&&(n.polygonOffset(ge,H),B=ge,q=H)):V(n.POLYGON_OFFSET_FILL)}function Xe(I){I?K(n.SCISSOR_TEST):V(n.SCISSOR_TEST)}function Te(I){I===void 0&&(I=n.TEXTURE0+F-1),ae!==I&&(n.activeTexture(I),ae=I)}function te(I,ge,H){H===void 0&&(ae===null?H=n.TEXTURE0+F-1:H=ae);let J=de[H];J===void 0&&(J={type:void 0,texture:void 0},de[H]=J),(J.type!==I||J.texture!==ge)&&(ae!==H&&(n.activeTexture(H),ae=H),n.bindTexture(I,ge||$[I]),J.type=I,J.texture=ge)}function A(){const I=de[ae];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function D(){try{n.texSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function O(){try{n.texSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function U(){try{n.compressedTexSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function ue(){try{n.texStorage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Ae(){try{n.texStorage3D(...arguments)}catch(I){I("WebGLState:",I)}}function ye(){try{n.texImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function oe(){try{n.texImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function fe(I){Ne.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Ne.copy(I))}function Ue(I){Be.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Be.copy(I))}function Le(I,ge){let H=l.get(ge);H===void 0&&(H=new WeakMap,l.set(ge,H));let J=H.get(I);J===void 0&&(J=n.getUniformBlockIndex(ge,I.name),H.set(I,J))}function be(I,ge){const J=l.get(ge).get(I);c.get(ge)!==J&&(n.uniformBlockBinding(ge,J,I.__bindingPointIndex),c.set(ge,J))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ae=null,de={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,_=null,y=null,T=null,E=null,C=new Re(0,0,0),L=0,v=!1,S=null,P=null,N=null,B=null,q=null,Ne.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:V,bindFramebuffer:ne,drawBuffers:z,useProgram:Z,setBlending:xe,setMaterial:R,setFlipSided:he,setCullFace:Me,setLineWidth:Fe,setPolygonOffset:_e,setScissorTest:Xe,activeTexture:Te,bindTexture:te,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:ye,texImage3D:oe,updateUBOMapping:Le,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:Ae,texSubImage2D:D,texSubImage3D:O,compressedTexSubImage2D:U,compressedTexSubImage3D:le,scissor:fe,viewport:Ue,reset:ze}}function Ub(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):lo("canvas")}function x(A,b,k){let D=1;const O=te(A);if((O.width>k||O.height>k)&&(D=k/Math.max(O.width,O.height)),D<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const U=Math.floor(D*O.width),le=Math.floor(D*O.height);d===void 0&&(d=g(U,le));const ue=b?g(U,le):d;return ue.width=U,ue.height=le,ue.getContext("2d").drawImage(A,0,0,U,le),Ye("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+U+"x"+le+")."),ue}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(A,b,k,D,O=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let U=b;if(b===n.RED&&(k===n.FLOAT&&(U=n.R32F),k===n.HALF_FLOAT&&(U=n.R16F),k===n.UNSIGNED_BYTE&&(U=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(U=n.R8UI),k===n.UNSIGNED_SHORT&&(U=n.R16UI),k===n.UNSIGNED_INT&&(U=n.R32UI),k===n.BYTE&&(U=n.R8I),k===n.SHORT&&(U=n.R16I),k===n.INT&&(U=n.R32I)),b===n.RG&&(k===n.FLOAT&&(U=n.RG32F),k===n.HALF_FLOAT&&(U=n.RG16F),k===n.UNSIGNED_BYTE&&(U=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(U=n.RG8UI),k===n.UNSIGNED_SHORT&&(U=n.RG16UI),k===n.UNSIGNED_INT&&(U=n.RG32UI),k===n.BYTE&&(U=n.RG8I),k===n.SHORT&&(U=n.RG16I),k===n.INT&&(U=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(U=n.RGB8UI),k===n.UNSIGNED_SHORT&&(U=n.RGB16UI),k===n.UNSIGNED_INT&&(U=n.RGB32UI),k===n.BYTE&&(U=n.RGB8I),k===n.SHORT&&(U=n.RGB16I),k===n.INT&&(U=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(U=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(U=n.RGBA16UI),k===n.UNSIGNED_INT&&(U=n.RGBA32UI),k===n.BYTE&&(U=n.RGBA8I),k===n.SHORT&&(U=n.RGBA16I),k===n.INT&&(U=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(U=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(U=n.R11F_G11F_B10F)),b===n.RGBA){const le=O?vc:ot.getTransfer(D);k===n.FLOAT&&(U=n.RGBA32F),k===n.HALF_FLOAT&&(U=n.RGBA16F),k===n.UNSIGNED_BYTE&&(U=le===mt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function y(A,b){let k;return A?b===null||b===Zr||b===ao?k=n.DEPTH24_STENCIL8:b===xi?k=n.DEPTH32F_STENCIL8:b===so&&(k=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zr||b===ao?k=n.DEPTH_COMPONENT24:b===xi?k=n.DEPTH_COMPONENT32F:b===so&&(k=n.DEPTH_COMPONENT16),k}function T(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==In&&A.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){const b=A.target;b.removeEventListener("dispose",E),L(b),b.isVideoTexture&&u.delete(b)}function C(A){const b=A.target;b.removeEventListener("dispose",C),S(b)}function L(A){const b=i.get(A);if(b.__webglInit===void 0)return;const k=A.source,D=h.get(k);if(D){const O=D[b.__cacheKey];O.usedTimes--,O.usedTimes===0&&v(A),Object.keys(D).length===0&&h.delete(k)}i.remove(A)}function v(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const k=A.source,D=h.get(k);delete D[b.__cacheKey],a.memory.textures--}function S(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(b.__webglFramebuffer[D]))for(let O=0;O<b.__webglFramebuffer[D].length;O++)n.deleteFramebuffer(b.__webglFramebuffer[D][O]);else n.deleteFramebuffer(b.__webglFramebuffer[D]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[D])}else{if(Array.isArray(b.__webglFramebuffer))for(let D=0;D<b.__webglFramebuffer.length;D++)n.deleteFramebuffer(b.__webglFramebuffer[D]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let D=0;D<b.__webglColorRenderbuffer.length;D++)b.__webglColorRenderbuffer[D]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[D]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=A.textures;for(let D=0,O=k.length;D<O;D++){const U=i.get(k[D]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),a.memory.textures--),i.remove(k[D])}i.remove(A)}let P=0;function N(){P=0}function B(){const A=P;return A>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function q(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function F(A,b){const k=i.get(A);if(A.isVideoTexture&&Xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const D=A.image;if(D===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,A,b);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function j(A,b){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,b);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function ce(A,b){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function Y(A,b){const k=i.get(A);if(A.version>0&&k.__version!==A.version){K(k,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const ae={[Xt]:n.REPEAT,[en]:n.CLAMP_TO_EDGE,[Cu]:n.MIRRORED_REPEAT},de={[In]:n.NEAREST,[Vg]:n.NEAREST_MIPMAP_NEAREST,[Ao]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},ve={[Yg]:n.NEVER,[Qg]:n.ALWAYS,[$g]:n.LESS,[R0]:n.LEQUAL,[jg]:n.EQUAL,[Jg]:n.GEQUAL,[Kg]:n.GREATER,[Zg]:n.NOTEQUAL};function Pe(A,b){if(b.type===xi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Rn||b.magFilter===hl||b.magFilter===Ao||b.magFilter===lr||b.minFilter===Rn||b.minFilter===hl||b.minFilter===Ao||b.minFilter===lr)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ae[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ae[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ae[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,de[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,de[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===In||b.minFilter!==Ao&&b.minFilter!==lr||b.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ne(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));const D=b.source;let O=h.get(D);O===void 0&&(O={},h.set(D,O));const U=q(b);if(U!==A.__cacheKey){O[U]===void 0&&(O[U]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),O[U].usedTimes++;const le=O[A.__cacheKey];le!==void 0&&(O[A.__cacheKey].usedTimes--,le.usedTimes===0&&v(b)),A.__cacheKey=U,A.__webglTexture=O[U].texture}return k}function Be(A,b,k){return Math.floor(Math.floor(A/k)/b)}function Ee(A,b,k,D){const U=A.updateRanges;if(U.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,D,b.data);else{U.sort((oe,fe)=>oe.start-fe.start);let le=0;for(let oe=1;oe<U.length;oe++){const fe=U[le],Ue=U[oe],Le=fe.start+fe.count,be=Be(Ue.start,b.width,4),ze=Be(fe.start,b.width,4);Ue.start<=Le+1&&be===ze&&Be(Ue.start+Ue.count-1,b.width,4)===be?fe.count=Math.max(fe.count,Ue.start+Ue.count-fe.start):(++le,U[le]=Ue)}U.length=le+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let oe=0,fe=U.length;oe<fe;oe++){const Ue=U[oe],Le=Math.floor(Ue.start/4),be=Math.ceil(Ue.count/4),ze=Le%b.width,I=Math.floor(Le/b.width),ge=be,H=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),t.texSubImage2D(n.TEXTURE_2D,0,ze,I,ge,H,k,D,b.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function $(A,b,k){let D=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(D=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(D=n.TEXTURE_3D);const O=Ne(A,b),U=b.source;t.bindTexture(D,A.__webglTexture,n.TEXTURE0+k);const le=i.get(U);if(U.version!==le.__version||O===!0){t.activeTexture(n.TEXTURE0+k);const ue=ot.getPrimaries(ot.workingColorSpace),Ae=b.colorSpace===zi?null:ot.getPrimaries(b.colorSpace),ye=b.colorSpace===zi||ue===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let oe=x(b.image,!1,r.maxTextureSize);oe=Te(b,oe);const fe=s.convert(b.format,b.colorSpace),Ue=s.convert(b.type);let Le=_(b.internalFormat,fe,Ue,b.colorSpace,b.isVideoTexture);Pe(D,b);let be;const ze=b.mipmaps,I=b.isVideoTexture!==!0,ge=le.__version===void 0||O===!0,H=U.dataReady,J=T(b,oe);if(b.isDepthTexture)Le=y(b.format===co,b.type),ge&&(I?t.texStorage2D(n.TEXTURE_2D,1,Le,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Le,oe.width,oe.height,0,fe,Ue,null));else if(b.isDataTexture)if(ze.length>0){I&&ge&&t.texStorage2D(n.TEXTURE_2D,J,Le,ze[0].width,ze[0].height);for(let re=0,ie=ze.length;re<ie;re++)be=ze[re],I?H&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,be.width,be.height,fe,Ue,be.data):t.texImage2D(n.TEXTURE_2D,re,Le,be.width,be.height,0,fe,Ue,be.data);b.generateMipmaps=!1}else I?(ge&&t.texStorage2D(n.TEXTURE_2D,J,Le,oe.width,oe.height),H&&Ee(b,oe,fe,Ue)):t.texImage2D(n.TEXTURE_2D,0,Le,oe.width,oe.height,0,fe,Ue,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){I&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,J,Le,ze[0].width,ze[0].height,oe.depth);for(let re=0,ie=ze.length;re<ie;re++)if(be=ze[re],b.format!==ai)if(fe!==null)if(I){if(H)if(b.layerUpdates.size>0){const pe=Mh(be.width,be.height,b.format,b.type);for(const ke of b.layerUpdates){const dt=be.data.subarray(ke*pe/be.data.BYTES_PER_ELEMENT,(ke+1)*pe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,ke,be.width,be.height,1,fe,dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,be.width,be.height,oe.depth,fe,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Le,be.width,be.height,oe.depth,0,be.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,be.width,be.height,oe.depth,fe,Ue,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Le,be.width,be.height,oe.depth,0,fe,Ue,be.data)}else{I&&ge&&t.texStorage2D(n.TEXTURE_2D,J,Le,ze[0].width,ze[0].height);for(let re=0,ie=ze.length;re<ie;re++)be=ze[re],b.format!==ai?fe!==null?I?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,be.width,be.height,fe,be.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Le,be.width,be.height,0,be.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?H&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,be.width,be.height,fe,Ue,be.data):t.texImage2D(n.TEXTURE_2D,re,Le,be.width,be.height,0,fe,Ue,be.data)}else if(b.isDataArrayTexture)if(I){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,J,Le,oe.width,oe.height,oe.depth),H)if(b.layerUpdates.size>0){const re=Mh(oe.width,oe.height,b.format,b.type);for(const ie of b.layerUpdates){const pe=oe.data.subarray(ie*re/oe.data.BYTES_PER_ELEMENT,(ie+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,fe,Ue,pe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,fe,Ue,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,oe.width,oe.height,oe.depth,0,fe,Ue,oe.data);else if(b.isData3DTexture)I?(ge&&t.texStorage3D(n.TEXTURE_3D,J,Le,oe.width,oe.height,oe.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,fe,Ue,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Le,oe.width,oe.height,oe.depth,0,fe,Ue,oe.data);else if(b.isFramebufferTexture){if(ge)if(I)t.texStorage2D(n.TEXTURE_2D,J,Le,oe.width,oe.height);else{let re=oe.width,ie=oe.height;for(let pe=0;pe<J;pe++)t.texImage2D(n.TEXTURE_2D,pe,Le,re,ie,0,fe,Ue,null),re>>=1,ie>>=1}}else if(ze.length>0){if(I&&ge){const re=te(ze[0]);t.texStorage2D(n.TEXTURE_2D,J,Le,re.width,re.height)}for(let re=0,ie=ze.length;re<ie;re++)be=ze[re],I?H&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,fe,Ue,be):t.texImage2D(n.TEXTURE_2D,re,Le,fe,Ue,be);b.generateMipmaps=!1}else if(I){if(ge){const re=te(oe);t.texStorage2D(n.TEXTURE_2D,J,Le,re.width,re.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ue,oe)}else t.texImage2D(n.TEXTURE_2D,0,Le,fe,Ue,oe);m(b)&&f(D),le.__version=U.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function K(A,b,k){if(b.image.length!==6)return;const D=Ne(A,b),O=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const U=i.get(O);if(O.version!==U.__version||D===!0){t.activeTexture(n.TEXTURE0+k);const le=ot.getPrimaries(ot.workingColorSpace),ue=b.colorSpace===zi?null:ot.getPrimaries(b.colorSpace),Ae=b.colorSpace===zi||le===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const ye=b.isCompressedTexture||b.image[0].isCompressedTexture,oe=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let ie=0;ie<6;ie++)!ye&&!oe?fe[ie]=x(b.image[ie],!0,r.maxCubemapSize):fe[ie]=oe?b.image[ie].image:b.image[ie],fe[ie]=Te(b,fe[ie]);const Ue=fe[0],Le=s.convert(b.format,b.colorSpace),be=s.convert(b.type),ze=_(b.internalFormat,Le,be,b.colorSpace),I=b.isVideoTexture!==!0,ge=U.__version===void 0||D===!0,H=O.dataReady;let J=T(b,Ue);Pe(n.TEXTURE_CUBE_MAP,b);let re;if(ye){I&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,J,ze,Ue.width,Ue.height);for(let ie=0;ie<6;ie++){re=fe[ie].mipmaps;for(let pe=0;pe<re.length;pe++){const ke=re[pe];b.format!==ai?Le!==null?I?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe,0,0,ke.width,ke.height,Le,ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe,ze,ke.width,ke.height,0,ke.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe,0,0,ke.width,ke.height,Le,be,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe,ze,ke.width,ke.height,0,Le,be,ke.data)}}}else{if(re=b.mipmaps,I&&ge){re.length>0&&J++;const ie=te(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,J,ze,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){I?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,fe[ie].width,fe[ie].height,Le,be,fe[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ze,fe[ie].width,fe[ie].height,0,Le,be,fe[ie].data);for(let pe=0;pe<re.length;pe++){const dt=re[pe].image[ie].image;I?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe+1,0,0,dt.width,dt.height,Le,be,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe+1,ze,dt.width,dt.height,0,Le,be,dt.data)}}else{I?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Le,be,fe[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ze,Le,be,fe[ie]);for(let pe=0;pe<re.length;pe++){const ke=re[pe];I?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe+1,0,0,Le,be,ke.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe+1,ze,Le,be,ke.image[ie])}}}m(b)&&f(n.TEXTURE_CUBE_MAP),U.__version=O.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function V(A,b,k,D,O,U){const le=s.convert(k.format,k.colorSpace),ue=s.convert(k.type),Ae=_(k.internalFormat,le,ue,k.colorSpace),ye=i.get(b),oe=i.get(k);if(oe.__renderTarget=b,!ye.__hasExternalTextures){const fe=Math.max(1,b.width>>U),Ue=Math.max(1,b.height>>U);O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?t.texImage3D(O,U,Ae,fe,Ue,b.depth,0,le,ue,null):t.texImage2D(O,U,Ae,fe,Ue,0,le,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),_e(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,D,O,oe.__webglTexture,0,Fe(b)):(O===n.TEXTURE_2D||O>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,D,O,oe.__webglTexture,U),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(A,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const D=b.depthTexture,O=D&&D.isDepthTexture?D.type:null,U=y(b.stencilBuffer,O),le=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Fe(b);_e(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,U,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,U,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,U,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,A)}else{const D=b.textures;for(let O=0;O<D.length;O++){const U=D[O],le=s.convert(U.format,U.colorSpace),ue=s.convert(U.type),Ae=_(U.internalFormat,le,ue,U.colorSpace),ye=Fe(b);k&&_e(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Ae,b.width,b.height):_e(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,Ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function z(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const D=i.get(b.depthTexture);D.__renderTarget=b,(!D.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);const O=D.__webglTexture,U=Fe(b);if(b.depthTexture.format===oo)_e(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,O,0);else if(b.depthTexture.format===co)_e(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function Z(A){const b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const D=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),D){const O=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,D.removeEventListener("dispose",O)};D.addEventListener("dispose",O),b.__depthDisposeCallback=O}b.__boundDepthTexture=D}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const D=A.texture.mipmaps;D&&D.length>0?z(b.__webglFramebuffer[0],A):z(b.__webglFramebuffer,A)}else if(k){b.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[D]),b.__webglDepthbuffer[D]===void 0)b.__webglDepthbuffer[D]=n.createRenderbuffer(),ne(b.__webglDepthbuffer[D],A,!1);else{const O=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=b.__webglDepthbuffer[D];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,U)}}else{const D=A.texture.mipmaps;if(D&&D.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ne(b.__webglDepthbuffer,A,!1);else{const O=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,U)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(A,b,k){const D=i.get(A);b!==void 0&&V(D.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Z(A)}function se(A){const b=A.texture,k=i.get(A),D=i.get(b);A.addEventListener("dispose",C);const O=A.textures,U=A.isWebGLCubeRenderTarget===!0,le=O.length>1;if(le||(D.__webglTexture===void 0&&(D.__webglTexture=n.createTexture()),D.__version=b.version,a.memory.textures++),U){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)k.__webglFramebuffer[ue][Ae]=n.createFramebuffer()}else k.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)k.__webglFramebuffer[ue]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(le)for(let ue=0,Ae=O.length;ue<Ae;ue++){const ye=i.get(O[ue]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&_e(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<O.length;ue++){const Ae=O[ue];k.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);const ye=s.convert(Ae.format,Ae.colorSpace),oe=s.convert(Ae.type),fe=_(Ae.internalFormat,ye,oe,Ae.colorSpace,A.isXRRenderTarget===!0),Ue=Fe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,fe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)V(k.__webglFramebuffer[ue][Ae],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae);else V(k.__webglFramebuffer[ue],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(b)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let ue=0,Ae=O.length;ue<Ae;ue++){const ye=O[ue],oe=i.get(ye);let fe=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,oe.__webglTexture),Pe(fe,ye),V(k.__webglFramebuffer,A,ye,n.COLOR_ATTACHMENT0+ue,fe,0),m(ye)&&f(fe)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,D.__webglTexture),Pe(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)V(k.__webglFramebuffer[Ae],A,b,n.COLOR_ATTACHMENT0,ue,Ae);else V(k.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ue,0);m(b)&&f(ue),t.unbindTexture()}A.depthBuffer&&Z(A)}function xe(A){const b=A.textures;for(let k=0,D=b.length;k<D;k++){const O=b[k];if(m(O)){const U=M(A),le=i.get(O).__webglTexture;t.bindTexture(U,le),f(U),t.unbindTexture()}}}const R=[],he=[];function Me(A){if(A.samples>0){if(_e(A)===!1){const b=A.textures,k=A.width,D=A.height;let O=n.COLOR_BUFFER_BIT;const U=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(A),ue=b.length>1;if(ue)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);const Ae=A.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(O|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(O|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[ye]);const oe=i.get(b[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,k,D,0,0,k,D,O,n.NEAREST),c===!0&&(R.length=0,he.length=0,R.push(n.COLOR_ATTACHMENT0+ye),A.depthBuffer&&A.resolveDepthBuffer===!1&&(R.push(U),he.push(U),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,he)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,le.__webglColorRenderbuffer[ye]);const oe=i.get(b[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Fe(A){return Math.min(r.maxSamples,A.samples)}function _e(A){const b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xe(A){const b=a.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Te(A,b){const k=A.colorSpace,D=A.format,O=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ea&&k!==zi&&(ot.getTransfer(k)===mt?(D!==ai||O!==Ei)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",k)),b}function te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=j,this.setTexture3D=ce,this.setTextureCube=Y,this.rebindTextures=me,this.setupRenderTarget=se,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=V,this.useMultisampledRTT=_e}function Ob(n,e){function t(i,r=zi){let s;const a=ot.getTransfer(r);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Od)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===T0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===w0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===y0)return n.BYTE;if(i===E0)return n.SHORT;if(i===so)return n.UNSIGNED_SHORT;if(i===Ud)return n.INT;if(i===Zr)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===is)return n.HALF_FLOAT;if(i===A0)return n.ALPHA;if(i===C0)return n.RGB;if(i===ai)return n.RGBA;if(i===oo)return n.DEPTH_COMPONENT;if(i===co)return n.DEPTH_STENCIL;if(i===Bd)return n.RED;if(i===zd)return n.RED_INTEGER;if(i===kd)return n.RG;if(i===Gd)return n.RG_INTEGER;if(i===Hd)return n.RGBA_INTEGER;if(i===cc||i===lc||i===uc||i===dc)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===cc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===cc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ru||i===Pu||i===Lu||i===Iu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ru)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Iu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Du||i===Nu||i===Uu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Du||i===Nu)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Uu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ou||i===Fu||i===Bu||i===zu||i===ku||i===Gu||i===Hu||i===Vu||i===Wu||i===Xu||i===qu||i===Yu||i===$u||i===ju)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ou)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ku)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yu)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$u)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ju)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ku||i===Zu||i===Ju)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ku)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ju)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qu||i===ed||i===td||i===nd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ed)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===td)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bb=`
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

}`;class zb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new H0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ti({vertexShader:Fb,fragmentShader:Bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kb extends ha{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new zb,f={},M=t.getContextAttributes();let _=null,y=null;const T=[],E=[],C=new $e;let L=null;const v=new mn;v.viewport=new At;const S=new mn;S.viewport=new At;const P=[v,S],N=new r_;let B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=T[$];return K===void 0&&(K=new Nl,T[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=T[$];return K===void 0&&(K=new Nl,T[$]=K),K.getGripSpace()},this.getHand=function($){let K=T[$];return K===void 0&&(K=new Nl,T[$]=K),K.getHandSpace()};function F($){const K=E.indexOf($.inputSource);if(K===-1)return;const V=T[K];V!==void 0&&(V.update($.inputSource,$.frame,l||a),V.dispatchEvent({type:$.type,data:$.inputSource}))}function j(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",ce);for(let $=0;$<T.length;$++){const K=E[$];K!==null&&(E[$]=null,T[$].disconnect(K))}B=null,q=null,m.reset();for(const $ in f)delete f[$];e.setRenderTarget(_),p=null,h=null,d=null,r=null,y=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",j),r.addEventListener("inputsourceschange",ce),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,ne=null,z=null;M.depth&&(z=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=M.stencil?co:oo,ne=M.stencil?ao:Zr);const Z={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Z),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new mr(h.textureWidth,h.textureHeight,{format:ai,type:Ei,depthTexture:new G0(h.textureWidth,h.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const V={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,V),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new mr(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce($){for(let K=0;K<$.removed.length;K++){const V=$.removed[K],ne=E.indexOf(V);ne>=0&&(E[ne]=null,T[ne].disconnect(V))}for(let K=0;K<$.added.length;K++){const V=$.added[K];let ne=E.indexOf(V);if(ne===-1){for(let Z=0;Z<T.length;Z++)if(Z>=E.length){E.push(V),ne=Z;break}else if(E[Z]===null){E[Z]=V,ne=Z;break}if(ne===-1)break}const z=T[ne];z&&z.connect(V)}}const Y=new G,ae=new G;function de($,K,V){Y.setFromMatrixPosition(K.matrixWorld),ae.setFromMatrixPosition(V.matrixWorld);const ne=Y.distanceTo(ae),z=K.projectionMatrix.elements,Z=V.projectionMatrix.elements,me=z[14]/(z[10]-1),se=z[14]/(z[10]+1),xe=(z[9]+1)/z[5],R=(z[9]-1)/z[5],he=(z[8]-1)/z[0],Me=(Z[8]+1)/Z[0],Fe=me*he,_e=me*Me,Xe=ne/(-he+Me),Te=Xe*-he;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Te),$.translateZ(Xe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),z[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const te=me+Xe,A=se+Xe,b=Fe-Te,k=_e+(ne-Te),D=xe*se/A*te,O=R*se/A*te;$.projectionMatrix.makePerspective(b,k,D,O,te,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ve($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let K=$.near,V=$.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(V=m.depthFar)),N.near=S.near=v.near=K,N.far=S.far=v.far=V,(B!==N.near||q!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,q=N.far),N.layers.mask=$.layers.mask|6,v.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;const ne=$.parent,z=N.cameras;ve(N,ne);for(let Z=0;Z<z.length;Z++)ve(z[Z],ne);z.length===2?de(N,v,S):N.projectionMatrix.copy(v.projectionMatrix),Pe($,N,ne)};function Pe($,K,V){V===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(V.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=fo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return f[$]};let Ne=null;function Be($,K){if(u=K.getViewerPose(l||a),g=K,u!==null){const V=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ne=!1;V.length!==N.cameras.length&&(N.cameras.length=0,ne=!0);for(let se=0;se<V.length;se++){const xe=V[se];let R=null;if(p!==null)R=p.getViewport(xe);else{const Me=d.getViewSubImage(h,xe);R=Me.viewport,se===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let he=P[se];he===void 0&&(he=new mn,he.layers.enable(se),he.viewport=new At,P[se]=he),he.matrix.fromArray(xe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(xe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(R.x,R.y,R.width,R.height),se===0&&(N.matrix.copy(he.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ne===!0&&N.cameras.push(he)}const z=r.enabledFeatures;if(z&&z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const se=d.getDepthInformation(V[0]);se&&se.isValid&&se.texture&&m.init(se,r.renderState)}if(z&&z.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let se=0;se<V.length;se++){const xe=V[se].camera;if(xe){let R=f[xe];R||(R=new H0,f[xe]=R);const he=d.getCameraImage(xe);R.sourceTexture=he}}}}for(let V=0;V<T.length;V++){const ne=E[V],z=T[V];ne!==null&&z!==void 0&&z.update(ne,K,l||a)}Ne&&Ne($,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const Ee=new W0;Ee.setAnimationLoop(Be),this.setAnimationLoop=function($){Ne=$},this.dispose=function(){}}}const Lr=new qn,Gb=new ft;function Hb(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,O0(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,M,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,M,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,Lr.copy(y),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),m.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(Lr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Vb(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const y=_.program;i.uniformBlockBinding(M,y)}function l(M,_){let y=r[M.id];y===void 0&&(g(M),y=u(M),r[M.id]=y,M.addEventListener("dispose",m));const T=_.program;i.updateUBOMapping(M,T);const E=e.render.frame;s[M.id]!==E&&(h(M),s[M.id]=E)}function u(M){const _=d();M.__bindingPointIndex=_;const y=n.createBuffer(),T=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const _=r[M.id],y=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,C=y.length;E<C;E++){const L=Array.isArray(y[E])?y[E]:[y[E]];for(let v=0,S=L.length;v<S;v++){const P=L[v];if(p(P,E,v,T)===!0){const N=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let F=0;F<B.length;F++){const j=B[F],ce=x(j);typeof j=="number"||typeof j=="boolean"?(P.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,N+q,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=0,P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=0,P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=0):(j.toArray(P.__data,q),q+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,_,y,T){const E=M.value,C=_+"_"+y;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{const L=T[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[C]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(M){const _=M.uniforms;let y=0;const T=16;for(let C=0,L=_.length;C<L;C++){const v=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,P=v.length;S<P;S++){const N=v[S],B=Array.isArray(N.value)?N.value:[N.value];for(let q=0,F=B.length;q<F;q++){const j=B[q],ce=x(j),Y=y%T,ae=Y%ce.boundary,de=Y+ae;y+=ae,de!==0&&T-de<ce.storage&&(y+=T-de),N.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=ce.storage}}}const E=y%T;return E>0&&(y+=T-E),M.__size=y,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ye("WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:f}}const Wb=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Di=null;function Xb(){return Di===null&&(Di=new z0(Wb,32,32,kd,is),Di.minFilter=Rn,Di.magFilter=Rn,Di.wrapS=en,Di.wrapT=en,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class j0{constructor(e={}){const{canvas:t=ex(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Set([Hd,Gd,zd]),x=new Set([Ei,Zr,so,ao,Od,Fd]),m=new Uint32Array(4),f=new Int32Array(4);let M=null,_=null;const y=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1;this._outputColorSpace=Bt;let L=0,v=0,S=null,P=-1,N=null;const B=new At,q=new At;let F=null;const j=new Re(0);let ce=0,Y=t.width,ae=t.height,de=1,ve=null,Pe=null;const Ne=new At(0,0,Y,ae),Be=new At(0,0,Y,ae);let Ee=!1;const $=new $d;let K=!1,V=!1;const ne=new ft,z=new G,Z=new At,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function xe(){return S===null?de:1}let R=i;function he(w,W){return t.getContext(w,W)}try{const w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dd}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",ie,!1),t.addEventListener("webglcontextcreationerror",pe,!1),R===null){const W="webgl2";if(R=he(W,w),R===null)throw he(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let Me,Fe,_e,Xe,Te,te,A,b,k,D,O,U,le,ue,Ae,ye,oe,fe,Ue,Le,be,ze,I,ge;function H(){Me=new eM(R),Me.init(),ze=new Ob(R,Me),Fe=new XS(R,Me,e,ze),_e=new Nb(R,Me),Fe.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),Xe=new iM(R),Te=new Mb,te=new Ub(R,Me,_e,Te,Fe,ze,Xe),A=new YS(E),b=new QS(E),k=new o_(R),I=new VS(R,k),D=new tM(R,k,Xe,I),O=new sM(R,D,k,Xe),Ue=new rM(R,Fe,te),ye=new qS(Te),U=new Sb(E,A,b,Me,Fe,I,ye),le=new Hb(E,Te),ue=new yb,Ae=new Rb(Me),fe=new HS(E,A,b,_e,O,p,c),oe=new Ib(E,O,Fe),ge=new Vb(R,Xe,Fe,_e),Le=new WS(R,Me,Xe),be=new nM(R,Me,Xe),Xe.programs=U.programs,E.capabilities=Fe,E.extensions=Me,E.properties=Te,E.renderLists=ue,E.shadowMap=oe,E.state=_e,E.info=Xe}H();const J=new kb(E,R);this.xr=J,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const w=Me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(w){w!==void 0&&(de=w,this.setSize(Y,ae,!1))},this.getSize=function(w){return w.set(Y,ae)},this.setSize=function(w,W,Q=!0){if(J.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,ae=W,t.width=Math.floor(w*de),t.height=Math.floor(W*de),Q===!0&&(t.style.width=w+"px",t.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(Y*de,ae*de).floor()},this.setDrawingBufferSize=function(w,W,Q){Y=w,ae=W,de=Q,t.width=Math.floor(w*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(B)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,W,Q,ee){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,W,Q,ee),_e.viewport(B.copy(Ne).multiplyScalar(de).round())},this.getScissor=function(w){return w.copy(Be)},this.setScissor=function(w,W,Q,ee){w.isVector4?Be.set(w.x,w.y,w.z,w.w):Be.set(w,W,Q,ee),_e.scissor(q.copy(Be).multiplyScalar(de).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(w){_e.setScissorTest(Ee=w)},this.setOpaqueSort=function(w){ve=w},this.setTransparentSort=function(w){Pe=w},this.getClearColor=function(w){return w.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,Q=!0){let ee=0;if(w){let X=!1;if(S!==null){const Se=S.texture.format;X=g.has(Se)}if(X){const Se=S.texture.type,Ce=x.has(Se),Oe=fe.getClearColor(),Ie=fe.getClearAlpha(),Ve=Oe.r,We=Oe.g,Ge=Oe.b;Ce?(m[0]=Ve,m[1]=We,m[2]=Ge,m[3]=Ie,R.clearBufferuiv(R.COLOR,0,m)):(f[0]=Ve,f[1]=We,f[2]=Ge,f[3]=Ie,R.clearBufferiv(R.COLOR,0,f))}else ee|=R.COLOR_BUFFER_BIT}W&&(ee|=R.DEPTH_BUFFER_BIT),Q&&(ee|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ie,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),fe.dispose(),ue.dispose(),Ae.dispose(),Te.dispose(),A.dispose(),b.dispose(),O.dispose(),I.dispose(),ge.dispose(),U.dispose(),J.dispose(),J.removeEventListener("sessionstart",De),J.removeEventListener("sessionend",tt),nt.stop()};function re(w){w.preventDefault(),Xf("WebGLRenderer: Context Lost."),C=!0}function ie(){Xf("WebGLRenderer: Context Restored."),C=!1;const w=Xe.autoReset,W=oe.enabled,Q=oe.autoUpdate,ee=oe.needsUpdate,X=oe.type;H(),Xe.autoReset=w,oe.enabled=W,oe.autoUpdate=Q,oe.needsUpdate=ee,oe.type=X}function pe(w){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ke(w){const W=w.target;W.removeEventListener("dispose",ke),dt(W)}function dt(w){it(w),Te.remove(w)}function it(w){const W=Te.get(w).programs;W!==void 0&&(W.forEach(function(Q){U.releaseProgram(Q)}),w.isShaderMaterial&&U.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,Q,ee,X,Se){W===null&&(W=me);const Ce=X.isMesh&&X.matrixWorld.determinant()<0,Oe=Ji(w,W,Q,ee,X);_e.setMaterial(ee,Ce);let Ie=Q.index,Ve=1;if(ee.wireframe===!0){if(Ie=D.getWireframeAttribute(Q),Ie===void 0)return;Ve=2}const We=Q.drawRange,Ge=Q.attributes.position;let Qe=We.start*Ve,pt=(We.start+We.count)*Ve;Se!==null&&(Qe=Math.max(Qe,Se.start*Ve),pt=Math.min(pt,(Se.start+Se.count)*Ve)),Ie!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,Ie.count)):Ge!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,Ge.count));const Rt=pt-Qe;if(Rt<0||Rt===1/0)return;I.setup(X,ee,Oe,Q,Ie);let Pt,xt=Le;if(Ie!==null&&(Pt=k.get(Ie),xt=be,xt.setIndex(Pt)),X.isMesh)ee.wireframe===!0?(_e.setLineWidth(ee.wireframeLinewidth*xe()),xt.setMode(R.LINES)):xt.setMode(R.TRIANGLES);else if(X.isLine){let He=ee.linewidth;He===void 0&&(He=1),_e.setLineWidth(He*xe()),X.isLineSegments?xt.setMode(R.LINES):X.isLineLoop?xt.setMode(R.LINE_LOOP):xt.setMode(R.LINE_STRIP)}else X.isPoints?xt.setMode(R.POINTS):X.isSprite&&xt.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)uo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const He=X._multiDrawStarts,Et=X._multiDrawCounts,at=X._multiDrawCount,bn=Ie?k.get(Ie).bytesPerElement:1,us=Te.get(ee).currentProgram.getUniforms();for(let yn=0;yn<at;yn++)us.setValue(R,"_gl_DrawID",yn),xt.render(He[yn]/bn,Et[yn])}else if(X.isInstancedMesh)xt.renderInstances(Qe,Rt,X.count);else if(Q.isInstancedBufferGeometry){const He=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Et=Math.min(Q.instanceCount,He);xt.renderInstances(Qe,Rt,Et)}else xt.render(Qe,Rt)};function nn(w,W,Q){w.transparent===!0&&w.side===ii&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,Zt(w,W,Q),w.side=Ki,w.needsUpdate=!0,Zt(w,W,Q),w.side=ii):Zt(w,W,Q)}this.compile=function(w,W,Q=null){Q===null&&(Q=w),_=Ae.get(Q),_.init(W),T.push(_),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),w!==Q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights();const ee=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Se=X.material;if(Se)if(Array.isArray(Se))for(let Ce=0;Ce<Se.length;Ce++){const Oe=Se[Ce];nn(Oe,Q,X),ee.add(Oe)}else nn(Se,Q,X),ee.add(Se)}),_=T.pop(),ee},this.compileAsync=function(w,W,Q=null){const ee=this.compile(w,W,Q);return new Promise(X=>{function Se(){if(ee.forEach(function(Ce){Te.get(Ce).currentProgram.isReady()&&ee.delete(Ce)}),ee.size===0){X(w);return}setTimeout(Se,10)}Me.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let rn=null;function dl(w){rn&&rn(w)}function De(){nt.stop()}function tt(){nt.start()}const nt=new W0;nt.setAnimationLoop(dl),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(w){rn=w,J.setAnimationLoop(w),w===null?nt.stop():nt.start()},J.addEventListener("sessionstart",De),J.addEventListener("sessionend",tt),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(W),W=J.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,W,S),_=Ae.get(w,T.length),_.init(W),T.push(_),ne.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$.setFromProjectionMatrix(ne,_i,W.reversedDepth),V=this.localClippingEnabled,K=ye.init(this.clippingPlanes,V),M=ue.get(w,y.length),M.init(),y.push(M),J.enabled===!0&&J.isPresenting===!0){const Se=E.xr.getDepthSensingMesh();Se!==null&&Je(Se,W,-1/0,E.sortObjects)}Je(w,W,0,E.sortObjects),M.finish(),E.sortObjects===!0&&M.sort(ve,Pe),se=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,se&&fe.addToRenderList(M,w),this.info.render.frame++,K===!0&&ye.beginShadows();const Q=_.state.shadowsArray;oe.render(Q,w,W),K===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=M.opaque,X=M.transmissive;if(_.setupLights(),W.isArrayCamera){const Se=W.cameras;if(X.length>0)for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const Ie=Se[Ce];ht(ee,X,w,Ie)}se&&fe.render(w);for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const Ie=Se[Ce];yt(M,w,Ie,Ie.viewport)}}else X.length>0&&ht(ee,X,w,W),se&&fe.render(w),yt(M,w,W);S!==null&&v===0&&(te.updateMultisampleRenderTarget(S),te.updateRenderTargetMipmap(S)),w.isScene===!0&&w.onAfterRender(E,w,W),I.resetDefaultState(),P=-1,N=null,T.pop(),T.length>0?(_=T[T.length-1],K===!0&&ye.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?M=y[y.length-1]:M=null};function Je(w,W,Q,ee){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){ee&&Z.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ne);const Ce=O.update(w),Oe=w.material;Oe.visible&&M.push(w,Ce,Oe,Q,Z.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const Ce=O.update(w),Oe=w.material;if(ee&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Z.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Z.copy(Ce.boundingSphere.center)),Z.applyMatrix4(w.matrixWorld).applyMatrix4(ne)),Array.isArray(Oe)){const Ie=Ce.groups;for(let Ve=0,We=Ie.length;Ve<We;Ve++){const Ge=Ie[Ve],Qe=Oe[Ge.materialIndex];Qe&&Qe.visible&&M.push(w,Ce,Qe,Q,Z.z,Ge)}}else Oe.visible&&M.push(w,Ce,Oe,Q,Z.z,null)}}const Se=w.children;for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++)Je(Se[Ce],W,Q,ee)}function yt(w,W,Q,ee){const{opaque:X,transmissive:Se,transparent:Ce}=w;_.setupLightsView(Q),K===!0&&ye.setGlobalState(E.clippingPlanes,Q),ee&&_e.viewport(B.copy(ee)),X.length>0&&gt(X,W,Q),Se.length>0&&gt(Se,W,Q),Ce.length>0&&gt(Ce,W,Q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ht(w,W,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ee.id]===void 0&&(_.state.transmissionRenderTarget[ee.id]=new mr(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?is:Ei,minFilter:lr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const Se=_.state.transmissionRenderTarget[ee.id],Ce=ee.viewport||B;Se.setSize(Ce.z*E.transmissionResolutionScale,Ce.w*E.transmissionResolutionScale);const Oe=E.getRenderTarget(),Ie=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(Se),E.getClearColor(j),ce=E.getClearAlpha(),ce<1&&E.setClearColor(16777215,.5),E.clear(),se&&fe.render(Q);const We=E.toneMapping;E.toneMapping=fr;const Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),_.setupLightsView(ee),K===!0&&ye.setGlobalState(E.clippingPlanes,ee),gt(w,Q,ee),te.updateMultisampleRenderTarget(Se),te.updateRenderTargetMipmap(Se),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let pt=0,Rt=W.length;pt<Rt;pt++){const Pt=W[pt],{object:xt,geometry:He,material:Et,group:at}=Pt;if(Et.side===ii&&xt.layers.test(ee.layers)){const bn=Et.side;Et.side=ln,Et.needsUpdate=!0,Ft(xt,Q,ee,He,Et,at),Et.side=bn,Et.needsUpdate=!0,Qe=!0}}Qe===!0&&(te.updateMultisampleRenderTarget(Se),te.updateRenderTargetMipmap(Se))}E.setRenderTarget(Oe,Ie,Ve),E.setClearColor(j,ce),Ge!==void 0&&(ee.viewport=Ge),E.toneMapping=We}function gt(w,W,Q){const ee=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Se=w.length;X<Se;X++){const Ce=w[X],{object:Oe,geometry:Ie,group:Ve}=Ce;let We=Ce.material;We.allowOverride===!0&&ee!==null&&(We=ee),Oe.layers.test(Q.layers)&&Ft(Oe,W,Q,Ie,We,Ve)}}function Ft(w,W,Q,ee,X,Se){w.onBeforeRender(E,W,Q,ee,X,Se),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(E,W,Q,ee,w,Se),X.transparent===!0&&X.side===ii&&X.forceSinglePass===!1?(X.side=ln,X.needsUpdate=!0,E.renderBufferDirect(Q,W,ee,X,w,Se),X.side=Ki,X.needsUpdate=!0,E.renderBufferDirect(Q,W,ee,X,w,Se),X.side=ii):E.renderBufferDirect(Q,W,ee,X,w,Se),w.onAfterRender(E,W,Q,ee,X,Se)}function Zt(w,W,Q){W.isScene!==!0&&(W=me);const ee=Te.get(w),X=_.state.lights,Se=_.state.shadowsArray,Ce=X.state.version,Oe=U.getParameters(w,X.state,Se,W,Q),Ie=U.getProgramCacheKey(Oe);let Ve=ee.programs;ee.environment=w.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(w.isMeshStandardMaterial?b:A).get(w.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",ke),Ve=new Map,ee.programs=Ve);let We=Ve.get(Ie);if(We!==void 0){if(ee.currentProgram===We&&ee.lightsStateVersion===Ce)return br(w,Oe),We}else Oe.uniforms=U.getUniforms(w),w.onBeforeCompile(Oe,E),We=U.acquireProgram(Oe,Ie),Ve.set(Ie,We),ee.uniforms=Oe.uniforms;const Ge=ee.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ge.clippingPlanes=ye.uniform),br(w,Oe),ee.needsLights=yr(w),ee.lightsStateVersion=Ce,ee.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.lightProbe.value=X.state.probe,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.directionalShadowMap.value=X.state.directionalShadowMap,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotShadowMap.value=X.state.spotShadowMap,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMap.value=X.state.pointShadowMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=We,ee.uniformsList=null,We}function Mn(w){if(w.uniformsList===null){const W=w.currentProgram.getUniforms();w.uniformsList=fc.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function br(w,W){const Q=Te.get(w);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Ji(w,W,Q,ee,X){W.isScene!==!0&&(W=me),te.resetTextureUnits();const Se=W.fog,Ce=ee.isMeshStandardMaterial?W.environment:null,Oe=S===null?E.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ea,Ie=(ee.isMeshStandardMaterial?b:A).get(ee.envMap||Ce),Ve=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,We=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!Q.morphAttributes.position,Qe=!!Q.morphAttributes.normal,pt=!!Q.morphAttributes.color;let Rt=fr;ee.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Rt=E.toneMapping);const Pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xt=Pt!==void 0?Pt.length:0,He=Te.get(ee),Et=_.state.lights;if(K===!0&&(V===!0||w!==N)){const sn=w===N&&ee.id===P;ye.setState(ee,w,sn)}let at=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Et.state.version||He.outputColorSpace!==Oe||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ie||ee.fog===!0&&He.fog!==Se||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ye.numPlanes||He.numIntersection!==ye.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==We||He.morphTargets!==Ge||He.morphNormals!==Qe||He.morphColors!==pt||He.toneMapping!==Rt||He.morphTargetsCount!==xt)&&(at=!0):(at=!0,He.__version=ee.version);let bn=He.currentProgram;at===!0&&(bn=Zt(ee,W,X));let us=!1,yn=!1,va=!1;const Tt=bn.getUniforms(),un=He.uniforms;if(_e.useProgram(bn.program)&&(us=!0,yn=!0,va=!0),ee.id!==P&&(P=ee.id,yn=!0),us||N!==w){_e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Tt.setValue(R,"projectionMatrix",w.projectionMatrix),Tt.setValue(R,"viewMatrix",w.matrixWorldInverse);const dn=Tt.map.cameraPosition;dn!==void 0&&dn.setValue(R,z.setFromMatrixPosition(w.matrixWorld)),Fe.logarithmicDepthBuffer&&Tt.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Tt.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),N!==w&&(N=w,yn=!0,va=!0)}if(X.isSkinnedMesh){Tt.setOptional(R,X,"bindMatrix"),Tt.setOptional(R,X,"bindMatrixInverse");const sn=X.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Tt.setValue(R,"boneTexture",sn.boneTexture,te))}X.isBatchedMesh&&(Tt.setOptional(R,X,"batchingTexture"),Tt.setValue(R,"batchingTexture",X._matricesTexture,te),Tt.setOptional(R,X,"batchingIdTexture"),Tt.setValue(R,"batchingIdTexture",X._indirectTexture,te),Tt.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&Tt.setValue(R,"batchingColorTexture",X._colorsTexture,te));const Un=Q.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&Ue.update(X,Q,bn),(yn||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,Tt.setValue(R,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(un.envMap.value=Ie,un.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(un.envMapIntensity.value=W.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Xb()),yn&&(Tt.setValue(R,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&Ht(un,va),Se&&ee.fog===!0&&le.refreshFogUniforms(un,Se),le.refreshMaterialUniforms(un,ee,de,ae,_.state.transmissionRenderTarget[w.id]),fc.upload(R,Mn(He),un,te)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(fc.upload(R,Mn(He),un,te),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Tt.setValue(R,"center",X.center),Tt.setValue(R,"modelViewMatrix",X.modelViewMatrix),Tt.setValue(R,"normalMatrix",X.normalMatrix),Tt.setValue(R,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const sn=ee.uniformsGroups;for(let dn=0,fl=sn.length;dn<fl;dn++){const Tr=sn[dn];ge.update(Tr,bn),ge.bind(Tr,bn)}}return bn}function Ht(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function yr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(w,W,Q){const ee=Te.get(w);ee.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Te.get(w.texture).__webglTexture=W,Te.get(w.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){const Q=Te.get(w);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};const Ai=R.createFramebuffer();this.setRenderTarget=function(w,W=0,Q=0){S=w,L=W,v=Q;let ee=!0,X=null,Se=!1,Ce=!1;if(w){const Ie=Te.get(w);if(Ie.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(R.FRAMEBUFFER,null),ee=!1;else if(Ie.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(Ie.__hasExternalTextures)te.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ge=w.depthTexture;if(Ie.__boundDepthTexture!==Ge){if(Ge!==null&&Te.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}const Ve=w.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);const We=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[W])?X=We[W][Q]:X=We[W],Se=!0):w.samples>0&&te.useMultisampledRTT(w)===!1?X=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[Q]:X=We,B.copy(w.viewport),q.copy(w.scissor),F=w.scissorTest}else B.copy(Ne).multiplyScalar(de).floor(),q.copy(Be).multiplyScalar(de).floor(),F=Ee;if(Q!==0&&(X=Ai),_e.bindFramebuffer(R.FRAMEBUFFER,X)&&ee&&_e.drawBuffers(w,X),_e.viewport(B),_e.scissor(q),_e.setScissorTest(F),Se){const Ie=Te.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,Q)}else if(Ce){const Ie=W;for(let Ve=0;Ve<w.textures.length;Ve++){const We=Te.get(w.textures[Ve]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ve,We.__webglTexture,Q,Ie)}}else if(w!==null&&Q!==0){const Ie=Te.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ie.__webglTexture,Q)}P=-1},this.readRenderTargetPixels=function(w,W,Q,ee,X,Se,Ce,Oe=0){if(!(w&&w.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie){_e.bindFramebuffer(R.FRAMEBUFFER,Ie);try{const Ve=w.textures[Oe],We=Ve.format,Ge=Ve.type;if(!Fe.textureFormatReadable(We)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Ge)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-ee&&Q>=0&&Q<=w.height-X&&(w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Oe),R.readPixels(W,Q,ee,X,ze.convert(We),ze.convert(Ge),Se))}finally{const Ve=S!==null?Te.get(S).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,W,Q,ee,X,Se,Ce,Oe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie)if(W>=0&&W<=w.width-ee&&Q>=0&&Q<=w.height-X){_e.bindFramebuffer(R.FRAMEBUFFER,Ie);const Ve=w.textures[Oe],We=Ve.format,Ge=Ve.type;if(!Fe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.bufferData(R.PIXEL_PACK_BUFFER,Se.byteLength,R.STREAM_READ),w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Oe),R.readPixels(W,Q,ee,X,ze.convert(We),ze.convert(Ge),0);const pt=S!==null?Te.get(S).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,pt);const Rt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await tx(R,Rt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Se),R.deleteBuffer(Qe),R.deleteSync(Rt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,Q=0){const ee=Math.pow(2,-Q),X=Math.floor(w.image.width*ee),Se=Math.floor(w.image.height*ee),Ce=W!==null?W.x:0,Oe=W!==null?W.y:0;te.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,Q,0,0,Ce,Oe,X,Se),_e.unbindTexture()};const Er=R.createFramebuffer(),ls=R.createFramebuffer();this.copyTextureToTexture=function(w,W,Q=null,ee=null,X=0,Se=null){Se===null&&(X!==0?(uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=X,X=0):Se=0);let Ce,Oe,Ie,Ve,We,Ge,Qe,pt,Rt;const Pt=w.isCompressedTexture?w.mipmaps[Se]:w.image;if(Q!==null)Ce=Q.max.x-Q.min.x,Oe=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,We=Q.min.y,Ge=Q.isBox3?Q.min.z:0;else{const Un=Math.pow(2,-X);Ce=Math.floor(Pt.width*Un),Oe=Math.floor(Pt.height*Un),w.isDataArrayTexture?Ie=Pt.depth:w.isData3DTexture?Ie=Math.floor(Pt.depth*Un):Ie=1,Ve=0,We=0,Ge=0}ee!==null?(Qe=ee.x,pt=ee.y,Rt=ee.z):(Qe=0,pt=0,Rt=0);const xt=ze.convert(W.format),He=ze.convert(W.type);let Et;W.isData3DTexture?(te.setTexture3D(W,0),Et=R.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(te.setTexture2DArray(W,0),Et=R.TEXTURE_2D_ARRAY):(te.setTexture2D(W,0),Et=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,W.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,W.unpackAlignment);const at=R.getParameter(R.UNPACK_ROW_LENGTH),bn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),us=R.getParameter(R.UNPACK_SKIP_PIXELS),yn=R.getParameter(R.UNPACK_SKIP_ROWS),va=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Pt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Pt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ve),R.pixelStorei(R.UNPACK_SKIP_ROWS,We),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ge);const Tt=w.isDataArrayTexture||w.isData3DTexture,un=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){const Un=Te.get(w),sn=Te.get(W),dn=Te.get(Un.__renderTarget),fl=Te.get(sn.__renderTarget);_e.bindFramebuffer(R.READ_FRAMEBUFFER,dn.__webglFramebuffer),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,fl.__webglFramebuffer);for(let Tr=0;Tr<Ie;Tr++)Tt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,X,Ge+Tr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(W).__webglTexture,Se,Rt+Tr)),R.blitFramebuffer(Ve,We,Ce,Oe,Qe,pt,Ce,Oe,R.DEPTH_BUFFER_BIT,R.NEAREST);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Te.has(w)){const Un=Te.get(w),sn=Te.get(W);_e.bindFramebuffer(R.READ_FRAMEBUFFER,Er),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,ls);for(let dn=0;dn<Ie;dn++)Tt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Un.__webglTexture,X,Ge+dn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Un.__webglTexture,X),un?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,sn.__webglTexture,Se,Rt+dn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,sn.__webglTexture,Se),X!==0?R.blitFramebuffer(Ve,We,Ce,Oe,Qe,pt,Ce,Oe,R.COLOR_BUFFER_BIT,R.NEAREST):un?R.copyTexSubImage3D(Et,Se,Qe,pt,Rt+dn,Ve,We,Ce,Oe):R.copyTexSubImage2D(Et,Se,Qe,pt,Ve,We,Ce,Oe);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else un?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Et,Se,Qe,pt,Rt,Ce,Oe,Ie,xt,He,Pt.data):W.isCompressedArrayTexture?R.compressedTexSubImage3D(Et,Se,Qe,pt,Rt,Ce,Oe,Ie,xt,Pt.data):R.texSubImage3D(Et,Se,Qe,pt,Rt,Ce,Oe,Ie,xt,He,Pt):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Se,Qe,pt,Ce,Oe,xt,He,Pt.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Se,Qe,pt,Pt.width,Pt.height,xt,Pt.data):R.texSubImage2D(R.TEXTURE_2D,Se,Qe,pt,Ce,Oe,xt,He,Pt);R.pixelStorei(R.UNPACK_ROW_LENGTH,at),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,bn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,us),R.pixelStorei(R.UNPACK_SKIP_ROWS,yn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,va),Se===0&&W.generateMipmaps&&R.generateMipmap(Et),_e.unbindTexture()},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){L=0,v=0,S=null,_e.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function gr(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,c=new Ct;let l=0;for(let u=0;u<n.length;++u){const d=n[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(d)}for(const u in s){const d=Xh(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][h]);const g=Xh(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Xh(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Nt(a,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){const x=u.getComponent(h,g);o.setComponent(h+d,g,x)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}const qh=15329774,Ir=12567500,qb=8081331,Yb=2765640,$b=6054250,jb=1708576,wt=Object.freeze({classic:Object.freeze({id:"classic",name:"经典 TCL",body:"#E9E9EE",skirt:"#BFC3CC",accent:"#7B4FB3",accentEmissive:"#000000",accentEmissiveIntensity:0,decal:null}),nightpurple:Object.freeze({id:"nightpurple",name:"夜行紫",body:"#3B2A5C",skirt:"#BFC3CC",accent:"#9A6BE0",accentEmissive:"#DDE8FF",accentEmissiveIntensity:.22,decal:null}),lights:Object.freeze({id:"lights",name:"灯光节",body:"#1F2A44",skirt:"#BFC3CC",accent:"#FFC94A",accentEmissive:"#000000",accentEmissiveIntensity:0,decal:"lights",stripeFrom:"#FFC94A",stripeTo:"#F08A24",dots:"#FFC94A",decalEmissiveIntensity:.4}),retro:Object.freeze({id:"retro",name:"复古奶油红",body:"#EADBC4",skirt:"#BFC3CC",accent:"#C9A23A",accentEmissive:"#000000",accentEmissiveIntensity:0,decal:"retro",lower:"#7A2E3A",pinstripe:"#C9A23A",decalEmissiveIntensity:0})}),od=Object.freeze(Object.keys(wt)),xr=Object.freeze({classic:"#7B4FB3",nightpurple:"#9A6BE0",lights:"#FFC94A",retro:"#7A2E3A"}),Kb="#E0A83A",Zb="#2A2730",Yh=.04,Jb=.2,Qb=.12;function ey(n,e="dusk"){return n==="lights"&&e==="night"?Kb:xr[n]??xr.classic}function ty(n,e="dusk",t="clear"){return n!=="lights"?0:t==="fog"||e==="day"?Jb:Qb}const ny=14543103,iy=.5,hn=22,Wt=2.4,ry=51;function K0(n){return n>=0?1:-1}function As(n,e={}){return new Mi({color:n,roughness:.72,metalness:.18,...e})}function Z0(n,e,t,i,r,s){const a=new St(n,e,t);return a.translate(i,r,s),a}function Cs(n,e,t,i){const r=n.map(([o,c,l,u,d,h])=>Z0(o,c,l,u,d,h)),s=gr(r,!1);r.forEach(o=>o.dispose());const a=new ut(s,e);return a.name=t,a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function J0(){const n=new _n;n.name="tram";const e=As(qh),t=As(Ir,{metalness:.28}),i=As(qb,{metalness:.08,roughness:.55}),r=As(Yb,{metalness:.4,roughness:.25,transparent:!0,opacity:.88}),s=As($b,{metalness:.35,roughness:.6}),a=As(jb),o=1.6,c=[-7.5,-4.5,-1.5,1.5,4.5,7.5],l=[-6,0,6],u=[-7.2,0,7.2],d=3.2,h=3.08,p=[[Wt-.08,2.15,hn-.6,0,1.82,0],[Wt-.2,1.9,o,0,1.7,hn/2-.15],[Wt-.2,1.9,o,0,1.7,-10.85]],g=[[Wt,.45,hn,0,.55,0],[Wt-.3,.16,hn-1.2,0,2.98,0],[.16,.7,.16,0,h+.35,d],[.12,.12,1.6,0,h+.78,d]],x=[[.95,.38,.08,0,2.85,hn/2+.62],[.55,.08,hn-1.6,0,3.1,0],[1.4,.06,.12,0,h+.88,d]];for(const se of l)x.push([.06,2,.12,Wt/2+.01,1.7,se-.85],[.06,2,.12,Wt/2+.01,1.7,se+.85],[.06,2,.12,-1.21,1.7,se-.85],[.06,2,.12,-1.21,1.7,se+.85]);const m=[[Wt-.7,1.15,.12,0,2.05,hn/2+.66]];for(const se of c)m.push([.08,.95,2.2,Wt/2-.02,2.05,se],[.08,.95,2.2,-1.18,2.05,se]);const f=[];for(const se of u)f.push([Wt+.15,.35,2.2,0,.28,se],[.28,.55,.55,Wt/2-.15,.28,se-.6],[.28,.55,.55,Wt/2-.15,.28,se+.6],[.28,.55,.55,-1.05,.28,se-.6],[.28,.55,.55,-1.05,.28,se+.6]);const M=[[.82,.26,.06,0,2.85,hn/2+.68]],_=p.length+g.length+x.length+m.length+f.length+M.length;Cs(p,e,"tram-body",n),Cs(g,t,"tram-gray",n),Cs(x,i,"tram-purple",n),Cs(m,r,"tram-windows",n),Cs(f,s,"tram-under",n),Cs(M,a,"tram-screen",n);let y=0;n.traverse(se=>{se.isMesh&&(y+=1)});const T=new Mi({color:16777215,vertexColors:!0,roughness:.5,metalness:.1,emissive:16756800,emissiveIntensity:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),E=(Wt-.08)/2,C=hn/2-.15+o/2,L=hn-.6;function v(se,xe,R,he,Me,Fe,_e,Xe=_e){const Te=Z0(se,xe,R,he,Me,Fe),te=Te.getAttribute("position"),A=new Re(_e),b=new Re(Xe),k=new Re,D=new Float32Array(te.count*3);for(let O=0;O<te.count;O+=1){const U=kn.clamp(.5-te.getZ(O)/hn,0,1);k.copy(A).lerp(b,U),D[O*3]=k.r,D[O*3+1]=k.g,D[O*3+2]=k.b}return Te.setAttribute("color",new Nt(D,3)),Te}function S(se,xe){const R=gr(se,!1);se.forEach(Me=>Me.dispose());const he=new ut(R,T);return he.name=xe,he.visible=!1,he.castShadow=!1,he.receiveShadow=!0,n.add(he),he}const P=wt.lights,N=[];for(const se of[-1,1]){N.push(v(.02,.13,L,se*(E+.012),1.32,0,P.stripeFrom,P.stripeTo));for(const xe of c)for(const R of[-.75,0,.75])N.push(v(.025,.07,.07,se*(E+.015),1.5,xe+R,P.dots))}for(const se of[-1,1])N.push(v(Wt-.22,.13,.02,0,1.32,se*(C+.012),P.stripeFrom,P.stripeTo));const B=wt.retro,q=[];for(const se of[-1,1])q.push(v(.02,.6,L,se*(E+.012),1.06,0,B.lower)),q.push(v(.02,.44,hn-.1,se*(Wt/2+.012),.55,0,B.lower)),q.push(v(.026,.045,L,se*(E+.016),1.4,0,B.pinstripe));for(const se of[-1,1])q.push(v(Wt-.22,.6,.02,0,1.06,se*(C+.012),B.lower)),q.push(v(Wt-.2,.045,.026,0,1.4,se*(C+.016),B.pinstripe));const F={lights:S(N,"tram-livery-decal-lights"),retro:S(q,"tram-livery-decal-retro")},j=[-6.3,-2.1,2.1,6.3],Y=j.length*2*2;function ae(se,xe){const R=se.getAttribute("position").count,he=new Re(xe),Me=new Float32Array(R*3);for(let Fe=0;Fe<R;Fe+=1)Me[Fe*3]=he.r,Me[Fe*3+1]=he.g,Me[Fe*3+2]=he.b;return se.setAttribute("color",new Nt(Me,3)),se}const de=ae(new St(.055,1.72,.56),qh),ve=ae(new St(.008,1.58,.012),Ir);ve.translate(.032,0,0);const Pe=ae(new St(.009,.13,.018),Ir);Pe.translate(.034,.02,-.17);const Ne=ae(new St(.009,.13,.018),Ir);Ne.translate(.034,.02,.17);const Be=ae(new St(.008,1.58,.012),Ir);Be.translate(-.032,0,0);const Ee=ae(new St(.009,.13,.018),Ir);Ee.translate(-.034,.02,-.17);const $=ae(new St(.009,.13,.018),Ir);$.translate(-.034,.02,.17);const K=gr([de,ve,Pe,Ne,Be,Ee,$],!1);de.dispose(),ve.dispose(),Pe.dispose(),Ne.dispose(),Be.dispose(),Ee.dispose(),$.dispose();const V=new Mi({color:16777215,vertexColors:!0,roughness:.48,metalness:.22,emissive:0,emissiveIntensity:.35}),ne=new Vs(K,V,Y);ne.name="tram-animated-doors",ne.frustumCulled=!1,ne.castShadow=!0,ne.receiveShadow=!0;const z=new bt,Z=[];for(const se of[-1,1])for(const xe of j)for(const R of[-1,1])Z.push({side:se,centerZ:xe,leaf:R});function me(se,xe=1,R=!1){const he=kn.clamp(se,0,1);Z.forEach((Me,Fe)=>{const _e=Me.side===xe?he:0,Xe=Math.min(1,_e/.2)*.1,Te=Math.max(0,(_e-.2)/.8)*.38;z.position.set(Me.side*(Wt/2+.025+Xe),1.7,Me.centerZ+Me.leaf*(.29+Te)),z.scale.set(1,1,1),z.rotation.set(0,0,0),z.updateMatrix(),ne.setMatrixAt(Fe,z.matrix)}),ne.instanceMatrix.needsUpdate=!0,V.emissive.set(R?16756768:0)}return me(0,1,!1),n.add(ne),n.userData.setDoorAnimation=me,n.userData.liveryMaterials={body:e,skirt:t,accent:i,window:r,door:V,decal:T},n.userData.liveryDecals=F,n.userData.livery="classic",n.userData.time="dusk",n.userData.doorPanelCount=Y,n.userData.sourcePartCount=_,n.userData.meshCount=y,n.userData.doorMeshCount=1,n.position.set(0,0,0),n}function Ka(n,e="classic"){const t=wt[e]??wt.classic,i=n?.userData?.liveryMaterials;if(!i)return null;i.body.color.set(t.body),i.skirt.color.set(t.skirt),i.accent.color.set(t.accent),i.accent.emissive.set(t.accentEmissive),i.accent.emissiveIntensity=t.accentEmissiveIntensity,i.door.color.set(t.id==="classic"?16777215:t.body),i.decal.emissiveIntensity=t.decalEmissiveIntensity??0;const r=n.userData.liveryDecals??{};for(const[s,a]of Object.entries(r))a.visible=t.decal===s;return n.userData.livery=t.id,t}function Q0(n,e="dusk"){const t=n?.userData?.liveryMaterials;if(!t)return null;const i=e==="night";return t.window.emissive.set(i?ny:0),t.window.emissiveIntensity=i?iy:1,n.userData.time=i?"night":"dusk",n.userData.time}function sy(n){let e=0;const t=new Set(Object.values(n?.userData?.liveryDecals??{}));return n?.traverse(i=>{i.isMesh&&!t.has(i)&&(e+=1)}),{meshCount:n?.userData.meshCount??e,sourcePartCount:n?.userData.sourcePartCount??ry,doorMeshCount:n?.userData.doorMeshCount??0,totalMeshCount:e,childCount:n?.children.length??0,livery:n?.userData.livery??"classic",decalMeshCount:Object.keys(n?.userData.liveryDecals??{}).length,visibleDecals:Object.entries(n?.userData.liveryDecals??{}).filter(([,i])=>i.visible).map(([i])=>i)}}const ay=9080729,oy=13617340,cy=9080729,$h=8081331,ly=15391684,Ec=0,Qc=920,el=Ec-100,em=Object.freeze([0,125,250,385,520,665,675,800]),Sn=[{id:"charpennes",name:"Charpennes",z:0,position:0,stopTarget:0,platformLength:28,scheduledArrival:0},{id:"le-tonkin",name:"Le Tonkin",z:250,position:250,stopTarget:250,platformLength:28,scheduledArrival:55},{id:"la-doua",name:"La Doua – Gaston Berger",z:520,position:520,stopTarget:520,platformLength:28,scheduledArrival:115},{id:"croix-luizet",name:"Croix-Luizet",z:800,position:800,stopTarget:800,platformLength:28,scheduledArrival:175}];function Ua(n,e={}){return new Mi({color:n,roughness:.85,metalness:.05,...e})}function pn(n,e,t,i,r,s,a,o,c=!0){const l=new ut(new St(n,e,t),i);return l.position.set(r,s,a),c&&(l.castShadow=!0,l.receiveShadow=!0),o.add(l),l}function uy(n){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");t.fillStyle="#7B4FB3",t.fillRect(0,0,e.width,e.height),t.fillStyle="#E9E9EE",t.textAlign="center",t.textBaseline="middle";const i=e.width-36;let r=48;do t.font=`bold ${r}px "Segoe UI", "PingFang SC", sans-serif`,r-=1;while(t.measureText(n).width>i&&r>22);t.fillText(n,e.width/2,e.height/2);const s=new jc(e);return s.colorSpace=Bt,s.needsUpdate=!0,s}const dy="#9A6BE0",Jo=.6,jh=150;function fy(n){const e=new _n;e.name=`station-${n.name}`,e.position.z=n.z;const t=Ua(oy,{roughness:.9}),i=Ua(cy,{metalness:.25,roughness:.55}),r=Ua($h,{roughness:.5}),s=Ua(ly);pn(3.6,.35,28,t,4.3,.18,0,e),pn(.12,2.4,.12,i,5.4,1.4,-6,e),pn(.12,2.4,.12,i,5.4,1.4,6,e),pn(.12,2.4,.12,i,3.6,1.4,-6,e),pn(.12,2.4,.12,i,3.6,1.4,6,e),pn(2.2,.1,13,i,4.5,2.65,0,e),pn(2,.06,.12,r,4.5,2.72,-6.4,e),pn(2,.06,.12,r,4.5,2.72,6.4,e),pn(.7,.12,3.2,s,5.1,.62,0,e),pn(.12,.5,.12,i,5.1,.35,-1.4,e),pn(.12,.5,.12,i,5.1,.35,1.4,e);const a=uy(n.name),o=new Mi({map:a,roughness:.55,metalness:.05,emissive:new Re(dy),emissiveMap:a,emissiveIntensity:0});e.userData.signMaterial=o,e.userData.stationZ=n.z,pn(.12,3.2,.12,r,5.7,1.7,-11,e);const c=new ut(new vn(3.4,1.05),o);c.position.set(5.7,3,-11),c.rotation.y=-Math.PI/2,c.castShadow=!0,e.add(c);const l=new ut(new vn(3.4,1.05),new Mi({color:$h,roughness:.55}));return l.position.set(5.72,3,-11),l.rotation.y=Math.PI/2,e.add(l),e}function hy(){const n=new _n;n.name="track";const e=el-20,t=Qc+20,i=t-e,r=(e+t)/2,s=Ua(ay,{metalness:.55,roughness:.35}),a=1.435;pn(.12,.12,i,s,a/2,.12,r,n),pn(.12,.12,i,s,-a/2,.12,r,n);const o=[];for(const c of Sn){const l=fy(c);o.push({z:c.z,name:c.name,material:l.userData.signMaterial}),n.add(l)}return n.userData.signMaterials=o,n}function Kh({distance:n=null,doorsOpen:e=!1,stopped:t=!1,sinceDeparture:i=1/0,time:r=0,motion:s=!0}={}){if(e||t&&n!=null&&Math.abs(n)<=2)return Jo;if(i<1)return Jo*(1-i);if(n==null||n<-2||n>jh)return 0;const a=1-Math.max(0,n)/jh,o=Jo*Math.min(1,a);if(!s)return o;const c=.75+.25*(.5+.5*Math.cos(r/1.5*Math.PI*2));return o*c}const Dr=14,Oa=14,cd=2.04,Zh=.68,py=.048,my=.952,Fa=18.7,ld=1.736,Jh=.55,gy=.04,xy=.96;function Qh({width:n,height:e,roofHeight:t,roofInset:i,topUMin:r,topUMax:s}){if(e<=0||t<=0||t>=e||i<0||i>=n/2)throw new RangeError("Invalid facade geometry.");const a=n/2,o=e/2-t,c=1-t/e,l=r??i/n,u=s??1-i/n,d=new Ct,h=new Float32Array([-a,-e/2,0,a,-e/2,0,a,o,0,-a,-e/2,0,a,o,0,-a,o,0,-a,o,0,a,o,0,a-i,e/2,0,-a,o,0,a-i,e/2,0,-a+i,e/2,0]),p=new Float32Array([0,0,1,0,1,c,0,0,1,c,0,c,0,c,1,c,u,1,0,c,u,1,l,1]);return d.setAttribute("position",new Nt(h,3)),d.setAttribute("uv",new Nt(p,2)),d.computeVertexNormals(),d.computeBoundingBox(),d.computeBoundingSphere(),d}const Wl=""+new URL("grass_trackbed_512-nxIFzZLQ.jpg",import.meta.url).href,ep=""+new URL("facade_lowpoly_1024-tRG_hPDw.png",import.meta.url).href,tp=""+new URL("foliage_lowpoly_512-DjFEgVIL.jpg",import.meta.url).href,np=""+new URL("snow_ground_512-DltjY07K.jpg",import.meta.url).href,ip=""+new URL("sidewalk_snow_512-d5CAVbwW.jpg",import.meta.url).href,rp=""+new URL("facade_tall_768x1024-DgClOcui.png",import.meta.url).href,_y=""+new URL("plane_bark_512-be0zFZzO.jpg",import.meta.url).href,sp=""+new URL("canopy_snow_512-DQiKYcP8.jpg",import.meta.url).href,ap=""+new URL("canopy_snow_edge_512x128-CKpBq9He.png",import.meta.url).href,Os=el-20,Za=Qc+20,Ni=Za-Os,Ca=(Os+Za)/2,op=2,vy=1-cd/Oa,Sy=1-ld/Fa,cp=1,My=48,by=7.4,lp=16,up=4.5,dp=2.7,Xl=2.2,Qo=13,ql=.4,Yl=6,yy=16,Ey=18,Ty=32,wy=28,fp=13946820,hp=12170408,pp=15391684,mp=9080729,gp=6975094,xp=3816772,_p=7247944,vp=12.2,Sp=10,Ay=8.8,Cy=-4.6,Ry=4.15,$l={clear:16777215,rain:12170182,fog:13946078,snow:12963548,heavysnow:11976914},Mp=16761466,Py=1.6,Ly=16766090,Iy=.35,Dy=.85,Ny=7304340,bp=.12,Uy=.18,yp=Object.freeze({facade_lowpoly:Object.freeze({columns:4,rows:4}),facade_tall:Object.freeze({columns:4,rows:6}),facade_haussmann:Object.freeze({columns:4,rows:5})}),ec=Object.freeze({maxLuma:.14,minBlueBias:.04}),Oy=11.1;function Fy(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function jl(n){return Sn.some(e=>n>e.z-Ey&&n<e.z+Ty)}function fi(n,{wrapS:e,wrapT:t,repeatX:i=1,repeatY:r=1,anisotropy:s}){const a=new V0().load(n);return a.colorSpace=Bt,a.wrapS=e,a.wrapT=t,a.repeat.set(i,r),a.generateMipmaps=!0,a.minFilter=lr,a.magFilter=Rn,a.anisotropy=s,a.needsUpdate=!0,a}function an(n={}){return new Mi({roughness:.88,metalness:.04,...n})}function Qn(n,e,t,{shadows:i=!0,name:r}={}){const s=new Vs(n,e,t.length);s.name=r,s.frustumCulled=!1,i&&(s.castShadow=!0,s.receiveShadow=!0);const a=new bt;return t.forEach((o,c)=>{a.position.set(o.x,o.y??0,o.z),a.rotation.set(o.rx??0,o.ry??0,o.rz??0),a.scale.set(o.sx??1,o.sy??1,o.sz??1),a.updateMatrix(),s.setMatrixAt(c,a.matrix)}),s.instanceMatrix.needsUpdate=!0,s}function By(){const n=new St(.16,6.3,.16);n.translate(0,3.15,0);const e=new St(4.8,.07,.07);e.translate(2.3,4.2,0);const t=new St(.18,.12,.18);t.translate(0,6.36,0);const i=new Wi(.05,.05,.16,6);return i.translate(4.55,4.15,0),gr([n,e,t,i],!1)}function zy({renderer:n,mobile:e=!1}={}){const t=new _n;t.name="scenery";const i=Math.min(16,n?.capabilities?.getMaxAnisotropy?.()||8),r=fi(Wl,{wrapS:Xt,wrapT:Xt,repeatX:3.8/op,repeatY:Ni/op,anisotropy:i}),s=fi(Wl,{wrapS:Xt,wrapT:Xt,repeatX:180/8,repeatY:(Ni+160)/8,anisotropy:i}),a=fi(ep,{wrapS:en,wrapT:en,anisotropy:i}),o=fi(tp,{wrapS:Xt,wrapT:Xt,repeatX:1,repeatY:1,anisotropy:i}),c=fi(np,{wrapS:Xt,wrapT:Xt,anisotropy:i}),l=fi(ip,{wrapS:Xt,wrapT:Xt,anisotropy:i}),u=fi(rp,{wrapS:en,wrapT:en,anisotropy:i}),d=fi(_y,{wrapS:Xt,wrapT:Xt,repeatX:2,repeatY:3,anisotropy:i}),h=fi(sp,{wrapS:Xt,wrapT:Xt,repeatX:Xl/Yl,repeatY:Qo/Yl,anisotropy:i}),p=fi(ap,{wrapS:Xt,wrapT:en,repeatX:Qo/Yl,repeatY:1,anisotropy:i}),g={grass:an({map:r,roughness:.96,color:16777215}),park:an({map:s,roughness:.97,color:_p}),pavement:an({color:fp,roughness:.92}),curb:an({color:hp,roughness:.9}),facade:an({map:a,roughness:.82,color:16777215,transparent:!1,depthWrite:!0}),facadeTall:an({map:u,roughness:.82,color:16777215,transparent:!1,depthWrite:!0}),body:an({color:pp,roughness:.92}),roof:an({color:mp,roughness:.7,metalness:.15}),canopySnow:an({map:h,roughness:.92,color:16777215}),canopyEdge:an({map:p,roughness:.9,color:16777215,alphaTest:.5,transparent:!1,depthWrite:!0,side:ii}),foliage:an({map:o,roughness:.95,color:16777215,flatShading:!0}),bark:an({map:d,roughness:.95,color:16777215}),pole:an({color:gp,metalness:.35,roughness:.45}),wire:an({color:xp,metalness:.55,roughness:.35})},x={value:0};function m(H){H.userData.snowMix=!0,H.onBeforeCompile=J=>{J.uniforms.snowMap={value:c},J.uniforms.snowAmount=x,J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D snowMap;
uniform float snowAmount;`).replace("#include <map_fragment>",`#include <map_fragment>
           #ifdef USE_MAP
           vec4 snowSample = texture2D( snowMap, vMapUv );
           diffuseColor.rgb = mix( diffuseColor.rgb, snowSample.rgb * diffuse, snowAmount );
           #endif`)},H.customProgramCacheKey=()=>"scenery-snow-mix-v1"}function f(H){H.userData.sidewalkSnow=!0,H.onBeforeCompile=J=>{J.uniforms.sidewalkSnowMap={value:l},J.uniforms.snowAmount=x,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSnowWorldPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSnowWorldPos;
uniform sampler2D sidewalkSnowMap;
uniform float snowAmount;`).replace("#include <color_fragment>",`#include <color_fragment>
           vec4 sidewalkSnow = texture2D( sidewalkSnowMap, vSnowWorldPos.xz / 2.0 );
           diffuseColor.rgb = mix( diffuseColor.rgb, sidewalkSnow.rgb, snowAmount );`)},H.customProgramCacheKey=()=>"scenery-sidewalk-snow-v1"}function M(H){H.userData.canopySnow=!0,H.onBeforeCompile=J=>{J.uniforms.snowAmount=x,J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
uniform float snowAmount;`).replace("#include <map_fragment>",`#include <map_fragment>
           #ifdef USE_MAP
           diffuseColor.rgb = mix(vec3(0.54, 0.56, 0.60), diffuseColor.rgb, snowAmount);
           #endif`)},H.customProgramCacheKey=()=>"scenery-canopy-snow-v1"}const _={value:0};function y(H,{roofUv:J=!1,key:re="upward",windows:ie=null}={}){H.userData.upwardSnow=!0,H.userData.upwardSnowRoofUv=J,H.onBeforeCompile=pe=>{pe.uniforms.snowAmount=x,ie&&(pe.uniforms.uNight=_,pe.uniforms.uWindowGrid={value:new $e(ie.columns,ie.rows)},pe.uniforms.uWindowColor={value:new Re(Ly)},pe.vertexShader=pe.vertexShader.replace("#include <common>",`#include <common>
varying float vWindowSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
             #ifdef USE_INSTANCING
               // 每栋楼一个 0..96 的整数种子：在顶点里算成整数再插值，片元里 floor(+0.5) 取回，
               // 避免大数 sin 哈希放大插值误差（夜里窗户出现逐像素噪点）
               vWindowSeed = floor(fract(sin(instanceMatrix[3].x * 0.137 + instanceMatrix[3].z * 0.0713) * 437.5453) * 97.0);
             #else
               vWindowSeed = 0.0;
             #endif`),pe.fragmentShader=pe.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;
uniform vec2 uWindowGrid;
uniform vec3 uWindowColor;
varying float vWindowSeed;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
             if (uNight > 0.0) {
               vec4 glassTexel = texture2D( map, vMapUv, 3.0 ); // mip 偏置：取模糊一级的颜色做遮罩，玻璃边缘不出噪点
               float glassLuma = dot(glassTexel.rgb, vec3(0.2126, 0.7152, 0.0722));
               float glassMask = (1.0 - smoothstep(${ec.maxLuma.toFixed(3)} * 0.6, ${ec.maxLuma.toFixed(3)}, glassLuma))
                 * smoothstep(${(ec.minBlueBias*.25).toFixed(4)}, ${ec.minBlueBias.toFixed(4)}, glassTexel.b - glassTexel.r);
               vec2 windowCell = floor(vMapUv * uWindowGrid);
               float windowHash = fract(sin(dot(windowCell + vec2(floor(vWindowSeed + 0.5) * 7.0, 0.0), vec2(12.9898, 78.233))) * 43758.5453);
               float windowLit = step(${(1-Iy).toFixed(3)}, windowHash);
               totalEmissiveRadiance += uWindowColor * (${Dy.toFixed(3)} * glassMask * windowLit * uNight);
             }`));const ke=J?"snowMask = max(snowMask, smoothstep(0.84, 0.92, vMapUv.y));":"";pe.fragmentShader=pe.fragmentShader.replace("#include <common>",`#include <common>
uniform float snowAmount;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
           vec3 snowWorldN = inverseTransformDirection( normal, viewMatrix );
           float snowMask = smoothstep(0.28, 0.72, snowWorldN.y);
           ${ke}
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 0.98), snowAmount * clamp(snowMask, 0.0, 1.0));`)},H.customProgramCacheKey=()=>`scenery-upward-snow-${re}${ie?"-night-windows-v1":""}`}m(g.grass),m(g.park),f(g.pavement),y(g.foliage,{key:"foliage"}),y(g.facade,{roofUv:!0,key:"facade",windows:yp.facade_lowpoly}),y(g.facadeTall,{roofUv:!0,key:"facade-tall",windows:yp.facade_tall}),M(g.canopySnow);const T=new ut(new vn(180,Ni+160),g.park);T.rotation.x=-Math.PI/2,T.position.set(0,0,Ca),T.receiveShadow=!0,T.name="park-ground",t.add(T);const E=11,L=(4+E)/2,v=new St(E,.04,Ni);for(const H of[-1,1]){const J=new ut(v,g.pavement);J.position.set(H*L,.02,Ca),J.receiveShadow=!0,J.name=H<0?"street-pavement-left":"street-pavement-right",t.add(J)}const S=new vn(3.8,Ni),P=new ut(S,g.grass);P.rotation.x=-Math.PI/2,P.position.set(0,.045,Ca),P.receiveShadow=!0,P.name="grass-trackbed",t.add(P);const N=gr([new St(.22,.12,Ni).translate(1.95,.08,0),new St(.22,.12,Ni).translate(-1.95,.08,0)],!1),B=new ut(N,g.curb);B.position.z=Ca,B.receiveShadow=!0,B.castShadow=!1,B.name="curbs",t.add(B);const q=[],F=[],j=[],ce=Oa*vy,Y=Fa*Sy,ae=Os+Dr/2,de=Math.ceil(Ni/Dr);for(let H=0;H<de;H+=1){const J=ae+H*Dr;for(const re of[-1,1]){const ie=re*vp,pe=-re*(Math.PI/2),ke=(H+(re>0?0:1))%2===1,dt=ke?Fa:Oa,it=ke?Y:ce,nn={x:ie,y:dt/2,z:J,ry:pe};ke?F.push(nn):q.push(nn);const rn=re*(vp+Sp/2+.04);j.push({x:rn,y:it/2,z:J,sx:Sp,sy:it-.04,sz:Dr-.16})}}const ve=Qh({width:Dr,height:Oa,roofHeight:cd,roofInset:Zh,topUMin:py,topUMax:my}),Pe=Qh({width:Dr,height:Fa,roofHeight:ld,roofInset:Jh,topUMin:gy,topUMax:xy});t.add(Qn(ve,g.facade,q,{name:"facades"})),t.add(Qn(Pe,g.facadeTall,F,{name:"facades-tall"})),t.add(Qn(new St(1,1,1),g.body,j,{name:"building-bodies"}));const Ne=Fy(20261128),Be=[],Ee=[];for(const H of[-1,1])for(let J=Os+8;J<Za-6;J+=yy){if(jl(J))continue;const re=J+(Ne()-.5)*4;if(jl(re))continue;const ie=.86+Ne()*.32,pe=H*(Ay+(Ne()-.5)*.6),ke=Ne()*Math.PI*2;Be.push({x:pe,y:0,z:re,ry:ke,sx:ie,sy:ie*(.95+Ne()*.15),sz:ie}),Ee.push({x:pe,y:5.1*ie,z:re,ry:ke,sx:ie,sy:ie*(.9+Ne()*.2),sz:ie})}const $=new Wi(.28,.36,3.8,8);$.translate(0,1.9,0);const K=new Zd(2.2,0);t.add(Qn($,g.bark,Be,{name:"tree-trunks"})),t.add(Qn(K,g.foliage,Ee,{name:"tree-crowns"}));const V=[];for(let H=Os+6;H<=Za-6;H+=wy)V.push({x:Cy,y:0,z:H});t.add(Qn(By(),g.pole,V,{name:"catenary-poles"}));const ne=new Wi(.028,.028,Ni,6);ne.rotateX(Math.PI/2);const z=new ut(ne,g.wire);z.position.set(0,Ry,Ca),z.castShadow=!1,z.receiveShadow=!1,z.name="contact-wire",t.add(z);const Z=.9,me=5.08;function se(){const H=new Wi(.04,.055,5.6,6);H.translate(0,2.8,0);const J=new St(Z+.1,.05,.05);J.translate(Z*.5,5.45,0);const re=new Wi(.022,.022,.3,6);return re.translate(Z,5.28,0),gr([H,J,re],!1)}function xe(H,J,re){const ie=H>0===re?Math.PI:0,pe=re?-Math.sign(H||1):Math.sign(H||1);he.push({x:H,y:0,z:J,ry:ie}),Me.push({x:H+pe*Z,y:me,z:J,platform:re})}const R=e?40:32,he=[],Me=[];for(const H of[-1,1]){const J=H<0?R*.5:0;for(let re=Os+12+J;re<Za-12;re+=R)jl(re)||xe(H*Oy,re,!1)}for(const H of Sn)for(const J of[-lp,lp])for(const re of[-1,1])xe(re*by,H.z+J,!0);const Fe=se();g.lampPole=an({color:5327700,roughness:.82,metalness:.15}),g.lampBulb=new Fn({color:16763276,toneMapped:!1}),t.add(Qn(Fe,g.lampPole,he,{name:"street-lamps",shadows:!0})),t.add(Qn(new bo(.16,8,6),g.lampBulb,Me,{name:"street-lamp-bulbs",shadows:!1}));const _e=4.9,Xe=new Kc(1.35,_e,14,1,!0);Xe.translate(0,-_e/2,0);{const H=Xe.getAttribute("position"),J=new Float32Array(H.count*3);for(let re=0;re<H.count;re+=1){const ie=kn.clamp(-H.getY(re)/_e,0,1),pe=(1-ie)*(1-ie)*.9+.1;J[re*3]=pe,J[re*3+1]=pe,J[re*3+2]=pe}Xe.setAttribute("color",new Nt(J,3))}g.lampCone=new Fn({color:Mp,transparent:!0,opacity:bp,depthWrite:!1,blending:ro,side:Ki,vertexColors:!0,fog:!0,toneMapped:!1});const Te=Qn(Xe,g.lampCone,Me.map(H=>({x:H.x,y:H.y,z:H.z})),{name:"night-lamp-cones",shadows:!1}),te=new Re;Me.forEach((H,J)=>{Te.setColorAt(J,te.setScalar(H.platform?Uy/bp:1))}),Te.instanceColor&&(Te.instanceColor.needsUpdate=!0),Te.renderOrder=2,Te.visible=!1,t.add(Te);const A=Sn.map(H=>({x:up,y:dp+.008,z:H.z})),b=Sn.map(H=>({x:up-Xl/2-.04,y:dp+.01,z:H.z,ry:-Math.PI/2})),k=new vn(Xl,Qo);k.rotateX(-Math.PI/2);const D=new vn(Qo,ql);D.translate(0,-ql/2,0);const O=Qn(k,g.canopySnow,A,{name:"station-canopy-snow",shadows:!0}),U=Qn(D,g.canopyEdge,b,{name:"station-canopy-snow-edge",shadows:!0});O.visible=!1,U.visible=!1,t.add(O),t.add(U);const le=new bt;function ue(){const H=x.value,J=H>.01;O.visible=J,U.visible=J,J&&(b.forEach((re,ie)=>{le.position.set(re.x,re.y,re.z),le.rotation.set(0,re.ry??0,0),le.scale.set(1,H,1),le.updateMatrix(),U.setMatrixAt(ie,le.matrix)}),U.instanceMatrix.needsUpdate=!0)}const Ae={facades:q.length+F.length,facadesShort:q.length,facadesTall:F.length,trees:Be.length,poles:V.length,lamps:he.length,anisotropy:i,sidewalkSnow:!0};let ye="clear",oe="dusk";function fe(){if(oe==="night"){g.lampBulb.color.set(Mp).multiplyScalar(Py);return}const H={clear:1,rain:1.35,fog:1.5,snow:1.25,heavysnow:1.35}[ye]??1,J=ye==="snow"||ye==="heavysnow";g.lampBulb.color.set(J?14477311:16763276),g.lampBulb.color.multiplyScalar(H)}function Ue(H){return oe=H==="night"?"night":"dusk",_.value=oe==="night"?1:0,Te.visible=oe==="night",Le(),oe}function Le(){const H=new Re($l[ye]??$l.clear);oe==="night"&&H.multiply(new Re(Ny));const J=new Re(_p).multiply(H);g.grass.color.copy(H),g.park.color.copy(J),g.facade.color.copy(H),g.facadeTall.color.copy(H),g.foliage.color.set(16777215).multiply(H),g.bark.color.copy(H),g.pavement.color.set(fp).multiply(H),g.body.color.set(pp).multiply(H),g.roof.color.set(mp).multiply(H),g.curb.color.set(hp).multiply(H),g.pole.color.set(gp).multiply(H),g.wire.color.set(xp).multiply(H),g.lampPole.color.set(5327700).multiply(H),g.canopySnow.color.copy(H),g.canopyEdge.color.copy(H),fe()}function be(H){return ye=$l[H]?H:"clear",Le(),x.value=0,ue(),ye}function ze(H){if(ye!=="snow"&&ye!=="heavysnow")return;const J=Math.max(0,H);J!==0&&(x.value=Math.min(cp,x.value+J/My),ue())}function I(){return x.value}function ge(H){const J=Number(H);return x.value=Math.max(0,Math.min(cp,Number.isFinite(J)?J:0)),ue(),x.value}return{group:t,setWeather:be,setTime:Ue,update:ze,getSnowAmount:I,setSnowAmount:ge,getCounts:()=>({...Ae,weather:ye,time:oe,lampCones:Me.length,lampConesVisible:Te.visible,nightWindows:_.value,snowAmount:x.value,facadeWidth:Dr,facadeHeight:Oa,facadeRoofHeight:cd,facadeRoofInset:Zh,facadeAlphaTest:g.facade.alphaTest,foliageFlatShading:!!g.foliage.flatShading,facadeTallHeight:Fa,facadeTallRoofHeight:ld,facadeTallRoofInset:Jh,facadeTallAlphaTest:g.facadeTall.alphaTest,upwardSnowFoliage:!!g.foliage.userData.upwardSnow,upwardSnowFacade:!!g.facade.userData.upwardSnowRoofUv,sidewalkSnowEnabled:!!g.pavement.userData.sidewalkSnow,canopySnowEnabled:!!g.canopySnow.userData.canopySnow,canopyEdgeHeight:ql,canopyEdgeAlphaTest:g.canopyEdge.alphaTest,canopySnowVisible:O.visible,canopyEdgeVisible:U.visible,canopyCount:A.length,textures:{facade:String(ep),facadeTall:String(rp),foliage:String(tp),snow:String(np),sidewalkSnow:String(ip),canopySnow:String(sp),canopySnowEdge:String(ap),grass:String(Wl)}}),materials:g}}function ky({accelButton:n,brakeButton:e,emergencyButton:t,doorButton:i,resetButton:r,weatherButton:s}={}){const a=new Set;let o=!1,c=!1,l=!1,u=!1,d=!1,h=!1;const p=new Set(["ArrowUp","ArrowDown","Space"]);function g(F,j){F&&F.classList.toggle("is-held",j)}function x(F){const j=F.key.toLowerCase();p.has(F.code)&&F.preventDefault(),["w","s","arrowup","arrowdown"," "].includes(j)&&a.add(j),F.code==="Space"&&a.add(" "),j==="e"&&!F.repeat&&(u=!0),j==="r"&&!F.repeat&&(d=!0)}function m(F){a.delete(F.key.toLowerCase()),F.code==="Space"&&a.delete(" ")}function f(){a.clear(),o=!1,c=!1,l=!1,g(n,!1),g(e,!1),g(t,!1)}function M(F,j){if(!F)return()=>{};const ce=ae=>{if(ae.preventDefault(),j(!0),g(F,!0),F.setPointerCapture&&ae.pointerId!=null)try{F.setPointerCapture(ae.pointerId)}catch{}},Y=ae=>{ae&&ae.preventDefault(),j(!1),g(F,!1)};return F.addEventListener("pointerdown",ce),F.addEventListener("pointerup",Y),F.addEventListener("pointercancel",Y),F.addEventListener("lostpointercapture",Y),()=>{F.removeEventListener("pointerdown",ce),F.removeEventListener("pointerup",Y),F.removeEventListener("pointercancel",Y),F.removeEventListener("lostpointercapture",Y)}}function _(F){F?.preventDefault(),u=!0}function y(F){F?.preventDefault(),d=!0}function T(F){F?.preventDefault(),h=!0}const E=M(n,F=>{o=F}),C=M(e,F=>{c=F}),L=M(t,F=>{l=F});i&&i.addEventListener("click",_),r&&r.addEventListener("click",y),s&&s.addEventListener("click",T),window.addEventListener("keydown",x),window.addEventListener("keyup",m),window.addEventListener("blur",f);function v(){const F=c||a.has("s")||a.has("arrowdown"),j=o||a.has("w")||a.has("arrowup");return F?-1:j?1:0}function S(){return l||a.has(" ")}function P(){const F=u;return u=!1,F}function N(){const F=d;return d=!1,F}function B(){const F=h;return h=!1,F}function q(){E(),C(),L(),i&&i.removeEventListener("click",_),r&&r.removeEventListener("click",y),s&&s.removeEventListener("click",T),window.removeEventListener("keydown",x),window.removeEventListener("keyup",m),window.removeEventListener("blur",f),f()}return{getThrottle:v,getEmergencyBrake:S,consumeDoorToggle:P,consumeReset:N,consumeWeatherToggle:B,dispose:q}}const rt=Object.freeze({EXCELLENT_ERROR:1,ACCEPTABLE_ERROR:2,WET_EXCELLENT_ERROR:.8,WET_ACCEPTABLE_ERROR:1.7,MAX_DOOR_SPEED_KMH:3,MIN_DOOR_OPEN_TIME:5,LATE_DOOR_OPEN_SECONDS:8,LATE_DOOR_OPEN_PENALTY:3,UNFINISHED_PASSENGER_PENALTY:3,APPROACH_SPEED_DISTANCE:20,SKILL_DISTANCE:100,SCORE_ACCURACY:40,SCORE_PUNCTUALITY:20,SCORE_APPROACH_SPEED:20,SCORE_PASSENGERS:10,SCORE_SMOOTHNESS:10,SCHEDULE_SECONDS:[0,58,124,191],RETURN_SCHEDULE_SECONDS:[0,62,128,191],MISSED_STOP_MARGIN:14,MAX_DECEL_STEP:1.6,MAX_DECEL_CHANGES:4,DECEL_CHANGE_WINDOW:1.5,DECEL_CHANGE_THRESHOLD:.25}),Ep=Object.freeze({excellent:rt.WET_EXCELLENT_ERROR,acceptable:rt.WET_ACCEPTABLE_ERROR}),Fs=Object.freeze({clear:{excellent:rt.EXCELLENT_ERROR,acceptable:rt.ACCEPTABLE_ERROR},fog:{excellent:rt.EXCELLENT_ERROR,acceptable:rt.ACCEPTABLE_ERROR},rain:{excellent:rt.WET_EXCELLENT_ERROR,acceptable:rt.WET_ACCEPTABLE_ERROR},snow:Ep,heavysnow:Ep}),Tc=(n,e,t)=>Math.max(e,Math.min(t,n));function Gy(n,e="clear"){const t=Fs[e]??Fs.clear;return n<=t.excellent?40:n<=t.acceptable?30:0}function Hy(n){const e=Math.abs(n);return e<=10?20:e<=20?16:e<=30?12:Math.round(Tc(12-(e-30)*.3,0,12))}function Vy(n){return Math.round(20*Tc((20-n)/12,0,1)*100)/100}function Wy({emergencyUsed:n,maxDecelStep:e=0,roughDriving:t=!1}){return n||t||e>rt.MAX_DECEL_STEP?0:10}const Xy=150,qy=3;function tm({distance:n,speed:e,elapsedTime:t,scheduledTime:i}){if(!(n>0)||!(e>.1)||i==null||t==null)return null;const r=n/e;return i-(t+r)}function nm(n){return n==null||n<=qy?"":`预计早到 ${Math.round(n)} 秒`}function nf(n,{weather:e="clear",initialCombo:t=0,initialRewardStars:i=0,departureHold:r=!0}={}){if(!Array.isArray(n)||n.length<2)throw new Error("StationSystem requires at least two stations.");let s=Fs[e]?e:"clear",a=t,o=i,c=!!r,l=0;const u=Math.sign(n[n.length-1].z-n[0].z);if(!u)throw new Error("Invalid route direction.");let d,h,p,g,x,m,f,M,_,y,T,E,C,L,v,S;function P(){d=1,h=0,p=0,g=!1,x=!1,m=[],f=null,M=0,_=null,y=null,T=null,E=0,C=[],L=!1,v=!1,a=t,o=i,l=0,S="APPROACH"}P();function N(){return x?null:n[d]??null}function B(Ee=d){return n[Ee]?.scheduledArrival??(u>0?rt.SCHEDULE_SECONDS[Ee]:rt.RETURN_SCHEDULE_SECONDS[Ee])??0}function q(Ee){const $=N();return $?($.z-Ee)*u+0:null}function F(Ee,$,K,V={}){const ne=Math.max(0,Ee);if(x)return Pe($,K);if(h+=ne,g)return p+=ne,S="DOORS_OPEN",Pe($,K);const z=N();if(!z)return x=!0,S="COMPLETED",Pe($,K);const Z=q($),me=Math.abs(Z),se=Math.abs(K)*3.6;ce($,K)?_===null&&(_=h):_=null;const R=Math.max(0,K)*ne;let he=!1;if(y!==null){const Me=($-y)*u,Fe=Math.max(2,R*2);Math.abs(Me-R)>Fe&&(he=!0,M=0)}if(y=$,Z>rt.APPROACH_SPEED_DISTANCE&&(M=0),!he&&Z>=0&&Z<=rt.APPROACH_SPEED_DISTANCE&&(M=Math.max(M,se)),Z>=0&&Z<=rt.SKILL_DISTANCE){V.emergency&&(v=!0);const Me=Math.max(0,V.deceleration??0);if(T!==null){const Fe=Math.abs(Me-T);E=Math.max(E,Fe),Fe>rt.DECEL_CHANGE_THRESHOLD&&(C.push(h),C=C.filter(_e=>h-_e<=rt.DECEL_CHANGE_WINDOW),C.length>rt.MAX_DECEL_CHANGES&&(L=!0))}T=Me}else Z>rt.SKILL_DISTANCE&&(T=null);return Z<-rt.MISSED_STOP_MARGIN&&me>rt.ACCEPTABLE_ERROR?(a=0,m.push({stationIndex:d,stationName:z.name,missed:!0,accuracy:0,punctuality:0,approachSpeed:0,approachSpeedPoints:0,passengers:0,smoothness:0,smoothnessPoints:0,total:0,arrivalError:h-B()}),j(),S=x?"COMPLETED":"MISSED",Pe($,K)):(S="APPROACH",Pe($,K))}function j(){d++,_=null,M=0,y=null,T=null,E=0,C=[],L=!1,v=!1,d>=n.length?(x=!0,S="COMPLETED"):S="APPROACH"}function ce(Ee,$){if(x||g)return!1;const K=N();if(!K)return!1;const V=Math.abs(K.z-Ee),ne=Fs[s]??Fs.clear;return V<=ne.acceptable&&Math.abs($)*3.6<=rt.MAX_DOOR_SPEED_KMH}function Y(Ee,$){if(!ce(Ee,$))return{success:!1,reason:"请在站台中心停车，速度不超过3 km/h。"};const K=N();g=!0,p=0;const V=_===null?0:Math.max(0,h-_);return f={stationIndex:d,stationName:K.name,positionError:Math.abs(K.z-Ee),openDelaySeconds:V,lateOpen:V>rt.LATE_DOOR_OPEN_SECONDS,arrivalTime:h,arrivalError:h-B(),approachSpeed:M,emergencyUsed:v,maxDecelStep:E,roughDriving:L},S="DOORS_OPEN",{success:!0,station:K.name,error:f.positionError,punctualityError:f.arrivalError}}function ae(){return g&&p>=rt.MIN_DOOR_OPEN_TIME}function de(Ee=10,{unfinishedCount:$=0}={}){if(!g)return{success:!1,reason:"车门当前没有打开。"};if(!ae())return{success:!1,remaining:Math.max(0,rt.MIN_DOOR_OPEN_TIME-p)};const K=Gy(f.positionError,s),V=Hy(f.arrivalError),ne=Vy(f.approachSpeed),z=Math.max(0,Math.floor($)),Z=f.lateOpen?rt.LATE_DOOR_OPEN_PENALTY:0,me=arguments.length>=2&&arguments[1]!=null&&Object.prototype.hasOwnProperty.call(arguments[1],"unfinishedCount"),se=me?Math.min(rt.SCORE_PASSENGERS,z*rt.UNFINISHED_PASSENGER_PENALTY):0,xe=me?rt.SCORE_PASSENGERS-se:Tc(Math.round(Ee),0,rt.SCORE_PASSENGERS),R=Tc(xe-Z,0,rt.SCORE_PASSENGERS);let he="交换完成";z>0&&Z>0?he=`夹人 ${z} 人 -${se} · 开门晚 -3`:z>0?he=`夹人 ${z} 人 -${se}`:Z>0&&(he="开门晚 -3");const Me=Wy({emergencyUsed:f.emergencyUsed,maxDecelStep:f.maxDecelStep,roughDriving:f.roughDriving}),Fe=K+V+ne+R+Me,_e=K===rt.SCORE_ACCURACY&&Me===rt.SCORE_SMOOTHNESS;_e?(a+=1,o+=a*2):a=0;const Xe=_e?a*2:0,Te={stationIndex:f.stationIndex,stationName:f.stationName,missed:!1,error:f.positionError,arrivalError:f.arrivalError,approachSpeed:f.approachSpeed,accuracy:K,punctuality:V,approachSpeedPoints:ne,passengers:R,passengerPenalty:se,unfinishedPassengers:z,lateOpenPenalty:Z,openDelaySeconds:f.openDelaySeconds,passengerReason:he,emergencyUsed:f.emergencyUsed,maxDecelStep:f.maxDecelStep,roughDriving:f.roughDriving,smoothness:Me,smoothnessPoints:Me,comboQualified:_e,combo:a,comboStars:Xe,total:Fe};return m.push(Te),c&&f.arrivalError<-.05?l=f.arrivalTime-f.arrivalError:l=0,g=!1,p=0,f=null,j(),{success:!0,result:Te,summary:ve()}}function ve(){const Ee=m.reduce(($,K)=>$+K.total,0);return{completed:x,direction:u,completedStops:m.length,totalStops:n.length-1,totalScore:Ee,combo:a,rewardStarsRaw:o,totalScoreDisplay:Ee,weather:s,maximumScore:(n.length-1)*100,averageScore:m.length?Math.round(Ee/m.length):0,results:m.map($=>({...$}))}}function Pe(Ee=n[0].z,$=0){const K=N(),V=K?q(Ee):null;return{targetIndex:d,targetStation:K,stationName:K?.name??"终点",direction:u,distance:V,positionError:V===null?null:Math.abs(V),speedKmh:Math.abs($)*3.6,elapsedTime:h,scheduledTime:K?B():null,punctualityError:f?f.arrivalError:K?h-B():null,doorsOpen:g,doorTimer:p,doorTimeRemaining:g?Math.max(0,rt.MIN_DOOR_OPEN_TIME-p):0,canOpen:K?ce(Ee,$):!1,stoppedAtTime:_,openDelaySeconds:_===null?0:Math.max(0,h-_),canClose:ae(),departureHold:Ne(),completed:x,status:S,currentStop:f?{...f}:null,approachMaxSpeed:M,results:m.map(ne=>({...ne})),summary:ve()}}function Ne(){return Math.max(0,l-h)}function Be(Ee){return c=!!Ee,c||(l=0),c}return{update:F,getState:Pe,getTargetStation:N,getDistance:q,canOpenDoors:ce,openDoors:Y,canCloseDoors:ae,closeDoors:de,getSummary:ve,reset:P,setWeather(Ee){return s=Fs[Ee]?Ee:"clear",s},getWeather:()=>s,getComboState(){return{combo:a,rewardStarsRaw:o,weather:s}},getDepartureHold:Ne,setDepartureHoldEnabled:Be,isDepartureHoldEnabled:()=>c}}const Nr=Object.freeze({INITIAL_PASSENGERS:8,MIN_BOARDING:2,MAX_BOARDING:6,MIN_ALIGHTING:1,MAX_ALIGHTING:4,TRANSFER_RATE:2.5,MAX_PASSENGER_SCORE:10});function Yy(n=20261128){let e,t,i,r,s,a,o,c,l;function u(){e|=0,e=e+1831565813|0;let T=Math.imul(e^e>>>15,1|e);return T=T+Math.imul(T^T>>>7,61|T)^T,((T^T>>>14)>>>0)/4294967296}function d(T,E){return Math.floor(u()*(E-T+1))+T}function h(){e=n>>>0,t=Nr.INITIAL_PASSENGERS,i=-1,r=0,s=0,a=0,o=0,c=0,l=!1}h();function p(T){return l||T===i?!1:(i=T,s=Math.min(t,d(Nr.MIN_ALIGHTING,Nr.MAX_ALIGHTING)),r=d(Nr.MIN_BOARDING,Nr.MAX_BOARDING),a=0,o=0,c=0,l=!0,!0)}function g(T,E){if(!l||!E)return M();for(c+=Math.max(0,T)*Nr.TRANSFER_RATE;c>=1&&!x();)c-=1,o<s?(o++,t=Math.max(0,t-1)):a<r&&(a++,t++);return M()}function x(){return o>=s&&a>=r}function m(){const T=s+r;return T===0?1:(o+a)/T}function f(){return Math.round(m()*Nr.MAX_PASSENGER_SCORE)}function M(){return{onboard:t,stationIndex:i,active:l,complete:x(),boardingTarget:r,alightingTarget:s,boarded:a,alighted:o,remainingBoarding:Math.max(0,r-a),remainingAlighting:Math.max(0,s-o),progress:m(),score:f()}}function _(){return l=!1,{...M(),score:f()}}function y(T,E=1/0){const C=Math.round(Number(T)||0);return t=Math.max(0,Math.min(E,C)),t}return{beginStop:p,update:g,getState:M,setOnboardForTest:y,getScore:f,isComplete:x,finishStop:_,reset:h}}const ti=Object.freeze({CAPACITY:44,INITIAL_ONBOARD:8,FULL_LOAD_ACCEL:.8,FULL_LOAD_BRAKE:.85,FULL_LOAD_EMERGENCY:.85,FULL_LOAD_COAST:.65,HEAVY_LOAD_RATIO:.8}),im=(n,e,t)=>Math.max(e,Math.min(t,n));function $y(n,e=ti.CAPACITY){const t=Math.max(0,Number(n)||0);return im(t/Math.max(1,e),0,1)}function Ba(n,e){return 1-im(n,0,1)*(1-e)}function rf(n,e=ti.CAPACITY){const t=$y(n,e);return{onboard:Math.max(0,Number(n)||0),capacity:e,loadRatio:t,heavy:t>ti.HEAVY_LOAD_RATIO,accelerationFactor:Ba(t,ti.FULL_LOAD_ACCEL),brakeFactor:Ba(t,ti.FULL_LOAD_BRAKE),emergencyFactor:Ba(t,ti.FULL_LOAD_EMERGENCY),coastFactor:Ba(t,ti.FULL_LOAD_COAST)}}function jy({baseDeceleration:n,weatherMultiplier:e=1,loadRatio:t=0,fullLoadFactor:i=ti.FULL_LOAD_BRAKE}){return Math.max(0,n)*Math.max(0,e)*Ba(t,i)}function rm(n,e){const t=Math.max(0,n);return e>0?t*t/(2*e):1/0}function Ky({speed:n,dt:e,throttle:t=0,emergency:i=!1,holdCoast:r=!1,base:s,weatherMultiplier:a=1,onboard:o=0,capacity:c=ti.CAPACITY}){const l=rf(o,c),u=Math.max(0,e);let d=n,h=0;const p=s.coast*l.coastFactor;return i?(h=s.emergency*a*l.emergencyFactor,d=Math.max(0,n-h*u)):t<0?(h=s.brake*a*l.brakeFactor,d=Math.max(0,n-h*u)):t>0&&!r?d=Math.min(s.maxSpeed,n+s.accel*l.accelerationFactor*u):d=Math.max(0,n-p*u),{speed:Math.min(s.maxSpeed,d),deceleration:h,acceleration:u>0?(d-n)/u:0,performance:l}}const Br=8,Zy=16,sr=Br*4+Zy,Kl=4.25,tc=.355,Jy=2.6,Qy=5.95,eE=[{x:3.6,z:-6},{x:3.6,z:6},{x:5.4,z:-6},{x:5.4,z:6}],Tp=[3096156,8007226,13214266,4086858,11043674,7040888,8081331],tE=3816514,nE=1513241,iE=-.08,rE=.04,sE=1/3,nc=new Set(["rain","snow","heavysnow"]),wp=[15055258,13209712,15781805],sm=.13,am=.48,sf=am+sm*2,af=.125,om=.07,Zl=sf+om+af*2,aE=sf/2,oE=sf+om+af;function cE({scene:n,stations:e,mobile:t=!1}={}){if(!n||!Array.isArray(e))throw new Error("CrowdSystem requires scene and stations.");const i=new jd(sm,am,2,5),r=new bo(af,6,5),s=new Mi({color:16777215,roughness:.85});s.onBeforeCompile=V=>{V.uniforms.crowdTrouserColor={value:new Re(tE)},V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying float vCrowdLocalY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         vCrowdLocalY = position.y;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
         varying float vCrowdLocalY;
         uniform vec3 crowdTrouserColor;`).replace("#include <color_fragment>",`#include <color_fragment>
         float crowdShirtMask = smoothstep(
           ${iE.toFixed(2)},
           ${rE.toFixed(2)},
           vCrowdLocalY
         );
         diffuseColor.rgb = mix(crowdTrouserColor, diffuseColor.rgb, crowdShirtMask);`)},s.customProgramCacheKey=()=>"crowd-shirt-trousers-v1",s.needsUpdate=!0;const a=new Mi({color:16777215,roughness:.9}),o=new Vs(i,s,sr),c=new Vs(r,a,sr);o.name="platform-crowd-bodies",c.name="platform-crowd-heads",o.frustumCulled=!1,c.frustumCulled=!1,o.castShadow=!0,c.castShadow=!0;const l=new Kc(.34,.12,8);l.translate(0,.23,0);const u=new Wi(.009,.009,.25,5);u.translate(0,.055,0);const d=gr([l,u],!1);l.dispose(),u.dispose();const h=new Mi({color:nE,roughness:.48,metalness:.12}),p=new Vs(d,h,sr);p.name="platform-crowd-umbrellas",p.frustumCulled=!1,p.castShadow=!0,p.receiveShadow=!1,p.visible=!1,n.add(o,c,p);const g=Array.from({length:sr},(V,ne)=>({index:ne,visible:!1,stationIndex:-1,role:"hidden",x:0,z:0,startX:0,startZ:0,targetX:0,targetZ:0,elapsed:0,duration:1,scale:1})),x=new bt,m=new bt;function f(V){return v(V,20261128)<sE}const M=new Re,_=new Re;let y=null,T=1,E=0,C=0,L="clear";function v(V,ne=0){const z=Math.sin((V+1)*127.1+ne*311.7)*43758.5453;return z-Math.floor(z)}function S(V,ne){return(1.55+v(V,ne+17)*.3)/Zl}function P(V){const ne=new Re(Tp[V%Tp.length]);return(L==="snow"||L==="heavysnow")&&ne.multiplyScalar(.9),ne}function N(){for(let V=0;V<sr;V+=1)o.setColorAt(V,M.copy(P(V))),c.setColorAt(V,_.set(wp[V%wp.length]));o.instanceColor&&(o.instanceColor.needsUpdate=!0),c.instanceColor&&(c.instanceColor.needsUpdate=!0)}N();function B(V,ne){const z=g[V];z&&Object.assign(z,ne)}function q(V,ne){g[V]&&(g[V].visible=ne)}function F(V){const ne=V*Br;for(let z=0;z<Br;z+=1)q(ne+z,!1)}function j(V,ne){let z=V,Z=ne;for(const me of eE){const se=z-me.x,xe=Z-me.z,R=.45;se*se+xe*xe<R*R&&(Z+=Z>=0?.7:-.7,Math.abs(z-me.x)<.35&&(z=me.x<Kl?me.x-.5:me.x+.5))}return z=kn.clamp(z,Jy,Qy),{x:z,zRel:Z}}function ce(V,ne){const z=e[V];if(!z)return;F(V);const Z=V*Br,me=Math.max(0,Math.min(Br,Math.floor(ne)));for(let se=0;se<me;se+=1){const xe=Z+se,R=Math.floor(se/2),he=se%2;let Me=Kl+he*.48+v(se,V)*.12,Fe=(R-1.5)*1.25+v(se+4,V)*.4;const _e=j(Me,Fe);Me=_e.x,Fe=_e.zRel;const Xe=z.z+Fe;B(xe,{visible:!0,stationIndex:V,role:"waiting",x:Me,z:Xe,startX:Me,startZ:Xe,targetX:Me,targetZ:Xe,elapsed:0,duration:1,scale:S(xe,V)})}}function Y(){y=null,T=1,E=0,C=0,g.forEach(V=>{V.visible=!1,V.role="hidden",V.scale=1}),e.forEach((V,ne)=>{const z=2+Math.floor(v(ne,2026)*5);ce(ne,z)}),Ne()}function ae(V,ne,z=1){if(!V||!ne)return!1;const Z=e.findIndex(me=>me.id===V.id);return Z<0?!1:(y={...V,index:Z},T=z<0?-1:1,E=0,C=0,ce(Z,ne.boardingTarget),Ne(),!0)}function de(V){const ne=e.findIndex(he=>he.id===y?.id);if(ne<0)return;const z=e.length*Br+V;if(z>=sr)return;const Z=y.z;let me=Kl+.4+v(V,ne)*.8,se=(v(V+8,ne)-.5)*5;const xe=j(me,se);me=xe.x;const R=Z+xe.zRel;B(z,{visible:!0,stationIndex:ne,role:"alighting",x:1.55,z:Z,startX:1.55,startZ:Z,targetX:me,targetZ:R,elapsed:0,duration:.9,scale:S(z,ne+9)})}function ve(V){if(!y)return;const ne=y.index*Br+V,z=g[ne];!z||!z.visible||(z.role="boarding",z.startX=z.x,z.startZ=z.z,z.targetX=1.55,z.targetZ=y.z,z.elapsed=0,z.duration=.85)}function Pe(V,ne){const z=Math.max(0,V);if(y&&ne){for(;E<ne.alighted;)de(E),E+=1;for(;C<ne.boarded;)ve(C),C+=1}for(const Z of g){if(!Z.visible||Z.role!=="alighting"&&Z.role!=="boarding")continue;Z.elapsed+=z;const me=kn.clamp(Z.elapsed/Z.duration,0,1),se=me*me*(3-2*me);if(Z.x=kn.lerp(Z.startX,Z.targetX,se),Z.z=kn.lerp(Z.startZ,Z.targetZ,se),Z.role==="alighting"){const xe=S(Z.index,(Z.stationIndex??0)+9);Z.scale=xe*Math.max(.001,1-Math.max(0,(me-.8)/.2))}me>=1&&(Z.role==="boarding"||(Z.role="alighted"),Z.visible=!1)}Ne()}function Ne(){for(let V=0;V<sr;V+=1){const ne=g[V],z=ne.visible,Z=z?ne.scale:0;x.position.set(ne.x,z?tc+aE*ne.scale:-100,ne.z),x.scale.setScalar(Z),x.rotation.set(0,0,0),x.updateMatrix(),o.setMatrixAt(V,x.matrix),x.position.set(ne.x,z?tc+oE*ne.scale:-100,ne.z),x.scale.setScalar(Z),x.updateMatrix(),c.setMatrixAt(V,x.matrix),z&&nc.has(L)&&f(V)?(m.position.set(ne.x,tc+Zl*ne.scale+.12,ne.z),m.rotation.set(0,0,0),m.scale.setScalar(ne.scale)):(m.position.set(0,-100,0),m.scale.setScalar(0)),m.updateMatrix(),p.setMatrixAt(V,m.matrix)}o.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,p.visible=nc.has(L)}function Be(V){const ne=V||"clear";return ne===L||(L=ne,N(),Ne()),L}function Ee(){const V=g.filter(z=>z.visible),ne=V.filter(z=>nc.has(L)&&f(z.index)).length;return{maxPeople:sr,visiblePeople:V.length,umbrellaCount:ne,meshCount:3,activeMeshCount:nc.has(L)?3:2,weatherType:L,activeDirection:T,waitingOnPlatform:V.filter(z=>z.role==="waiting").map(z=>({x:z.x,z:z.z,stationIndex:z.stationIndex,scale:z.scale}))}}function $(){n.remove(o,c,p),i.dispose(),r.dispose(),d.dispose(),s.dispose(),a.dispose(),h.dispose()}function K(V=y?.index??-1,ne=6,z=.35){const Z=[];if(V<0)return Z;for(const me of g)if(!(!me.visible||me.stationIndex!==V)&&(Z.push({x:me.x,y:tc+Zl*me.scale+z,z:me.z}),Z.length>=ne))break;return Z}return Y(),{reset:Y,beginStop:ae,getStationPassengerAnchors:K,update:Pe,setWeather:Be,getStats:Ee,dispose:$}}const lE=""+new URL("wiper_clear_mask_1024x512-hkXjKUff.png",import.meta.url).href,uE=2.5,ic=1.1;function dE(n,e){const t=Number(n),i=Number.isFinite(t)?t:0;return Math.max(0,Math.min(1,i-Math.max(0,e)/uE))}const fE=2.2,hE=10,ei={panel:4077638,panelTop:5722210,trim:8081331,pillar:3090997,post:new Re(Zb).getHex(),frame:3880257,lever:1775392,knob:9407129},Gr=60,Ap=-135*Math.PI/180,pE=135*Math.PI/180,cm=50;function mE(){const t=document.createElement("canvas");t.width=1024,t.height=512;const i=t.getContext("2d");i.clearRect(0,0,1024,512);const s=(o=>{let c=o>>>0;return()=>{c=c+1831565813|0;let l=Math.imul(c^c>>>15,1|c);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}})(20261128);for(let o=0;o<220;o+=1){const c=s()*1024,l=s()*512,u=1.8+s()*6.2,d=s()>.7,h=.28+s()*.5,p=i.createRadialGradient(c-u*.25,l-u*.3,u*.1,c,l,u);p.addColorStop(0,`rgba(255,255,255,${Math.min(.85,h+.35)})`),p.addColorStop(.35,`rgba(210,230,245,${h})`),p.addColorStop(1,"rgba(160,190,210,0)"),i.fillStyle=p,i.beginPath(),d?i.ellipse(c,l+u*.8,u*.45,u*1.8,0,0,Math.PI*2):i.ellipse(c,l,u,u*1.15,0,0,Math.PI*2),i.fill()}const a=new jc(t);return a.colorSpace=Bt,a.needsUpdate=!0,a}function gE(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),i=256/2;t.fillStyle="#15121a",t.beginPath(),t.arc(i,i,i-2,0,Math.PI*2),t.fill(),t.strokeStyle="#b9b4c4",t.lineWidth=8,t.stroke(),t.fillStyle="#f2eef8",t.strokeStyle="#f2eef8",t.font="bold 22px sans-serif",t.textAlign="center",t.textBaseline="middle";for(let s=0;s<=Gr;s+=5){const a=Math.PI*.75+s/Gr*Math.PI*1.5,o=s%10===0,c=i-16,l=i-(o?36:28);if(t.lineWidth=o?4:2,t.beginPath(),t.moveTo(i+Math.cos(a)*c,i+Math.sin(a)*c),t.lineTo(i+Math.cos(a)*l,i+Math.sin(a)*l),t.stroke(),o){const u=i-58;t.fillText(String(s),i+Math.cos(a)*u,i+Math.sin(a)*u)}}t.font="16px sans-serif",t.fillStyle="#b9b4c4",t.fillText("km/h",i,i+52);const r=new jc(e);return r.colorSpace=Bt,r}function xE(){const n=document.createElement("canvas");n.width=256,n.height=128;const e=new jc(n);return e.colorSpace=Bt,{canvas:n,ctx:n.getContext("2d"),texture:e}}function _E({camera:n,tram:e,mobile:t=!1}){const i=new G(0,fE,hE),r=new G(5.5,5.8,-16),s=new G(0,2.2,14);let a="cab",o=1;const c=new G,l=new G,u=new G,d=new G,h=new Jr().setFromAxisAngle(new G(0,1,0),Math.PI),p=new _n;p.name="cab",n.add(p);const g=[];function x(De,tt={}){const nt=new sd({color:De,emissive:new Re(De).multiplyScalar(.55),fog:!1,...tt});return g.push(nt),nt}const m=new _n;m.position.set(0,-.22,-.74),p.add(m);function f(De,tt,nt,Je,yt,ht=p){const gt=new ut(De,tt);return gt.position.set(nt,Je,yt),gt.renderOrder=10,gt.frustumCulled=!1,g.push(De),ht.add(gt),gt}const M=(De,tt,nt,Je,yt,ht,gt,Ft=p)=>f(new St(De,tt,nt),x(Je),yt,ht,gt,Ft),_=Math.tan(kn.degToRad(n.fov/2)),y={},T=M(1,.42,.75,ei.panel,0,-.5,-.95),E=M(1,.04,.78,ei.panelTop,0,-.285,-.93);E.rotation.x=0;const C=new sd({color:ei.trim,emissive:ei.trim,emissiveIntensity:0,fog:!1});g.push(C);let L=0;const v=new ut(new Ct,C);v.name="cab-livery-trim",v.renderOrder=10,v.frustumCulled=!1,p.add(v);let S=0;const P=gE();g.push(P);const N=f(new na(.085,40),new Fn({map:P,fog:!1}),0,.005,0,m);g.push(N.material),N.rotation.x=-1.05;const B=new _n;B.position.copy(N.position),B.rotation.x=N.rotation.x;const q=new ut(new St(.005,.062,.003),new Fn({color:16738877,fog:!1}));q.position.set(0,.031,.003),q.renderOrder=12,q.frustumCulled=!1,g.push(q.geometry,q.material),B.add(q),m.add(B);const F=cm,j=De=>Math.PI*1.25-De/Gr*Math.PI*1.5,ce=new ut(new Jd(.066,.079,24,1,j(Gr),j(F)-j(Gr)),new Fn({color:14701130,fog:!1,transparent:!0,opacity:.9}));ce.position.copy(N.position),ce.rotation.x=N.rotation.x,ce.translateZ(.0015),ce.renderOrder=11,ce.visible=!1,g.push(ce.geometry,ce.material),m.add(ce);const Y=xE();g.push(Y.texture);const ae=f(new vn(.15,.075),new Fn({map:Y.texture,fog:!1}),.24,.002,0,m);g.push(ae.material),ae.rotation.x=-1.05;const de=M(.165,.088,.008,ei.pillar,.24,-.001,-.008,m);de.rotation.x=-1.05;const ve=M(.06,.03,.08,ei.lever,-.24,-.042,.02,m),Pe=M(.014,.075,.014,ei.lever,-.24,-.005,.015,m),Ne=M(.034,.034,.034,ei.knob,-.24,.04,.01,m);Pe.rotation.x=.1,Ne.rotation.x=.1;const Be=.08,Ee=.1,$=-1.02,K=M(Be,1.6,Ee,ei.post,-.8,0,$+Ee/2),V=M(Be,1.6,Ee,ei.post,.8,0,$+Ee/2),ne=M(1,.1,.1,ei.frame,0,_+.02,-1),z=.28,Z=new _n;Z.name="cab-wiper",Z.position.set(-.42,-.08,-.9),Z.rotation.z=z,p.add(Z),M(.028,.028,.02,2761768,0,0,0,Z),M(.01,.12,.008,3814198,.028,.05,.01,Z),M(.012,.26,.01,1709592,0,.14,0,Z),M(.022,.2,.004,4867392,0,.25,.005,Z),M(.016,.2,.006,723724,0,.25,.01,Z);const me={value:0},se=new V0().load(lE);se.colorSpace=zi,se.wrapS=en,se.wrapT=en;const xe=mE();g.push(se,xe);const R=new Fn({map:xe,transparent:!0,depthWrite:!1,fog:!1,opacity:1});R.onBeforeCompile=De=>{De.uniforms.wipeMask={value:se},De.uniforms.wipeFresh=me,De.fragmentShader=De.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D wipeMask;
uniform float wipeFresh;`).replace("#include <opaque_fragment>",`float wipeMaskSample = texture2D( wipeMask, vMapUv ).r;
         diffuseColor.a *= 1.0 - wipeMaskSample * wipeFresh;
         #include <opaque_fragment>`)},R.customProgramCacheKey=()=>"cab-rain-wipe-mask-v2",R.needsUpdate=!0,g.push(R);const he=new ut(new vn(1.7,.85),R);he.name="cab-rain-glass",he.position.set(0,.18,-.96),he.renderOrder=8,he.frustumCulled=!1,he.visible=!1,p.add(he);function Me(){const De=n.aspect||1,tt=_*De,nt=Math.min(tt,1.4);for(const Mn of[T,E])Mn.scale.x=nt*2+.4;const Je=nt*.93,yt=Je+.02,ht=Mn=>Mn*(yt-Be/2),gt=$+Ee/2;K.position.x=ht(-1),V.position.x=ht(1),K.position.z=gt,V.position.z=gt;const Ft=De>1?.14:.05;K.rotation.z=-Ft,V.rotation.z=Ft,Fe(nt,Je,Ft,ht,gt),m.scale.setScalar(Math.min(1,.6+.4*De));const Zt=De>=1;for(const Mn of[ae,de,ve,Pe,Ne])Mn.visible=Zt;ne.scale.x=nt*2+.3,ne.position.y=_*1+.02,y.aspect=De}function Fe(De,tt,nt,Je,yt){const ht=[],gt=new ft,Ft=(Ht,yr,Ai,Er)=>{const ls=new St(Ht,yr,Ai);ls.applyMatrix4(Er),ht.push(ls)},Zt=(Ht,yr,Ai,Er=0)=>new ft().compose(new G(Ht,yr,Ai),new Jr().setFromAxisAngle(new G(0,0,1),Er),new G(1,1,1));Ft(De*2+.4,.014,.05,Zt(0,-.282,-1.26));const Mn=Yh,br=.012;for(const Ht of[-1,1]){const yr=Ht<0?-nt:nt,Ai=Zt(Je(Ht),0,yt,yr),Er=-Ht*(Be/2+br/2),ls=-Ee/2+Mn/2;Ft(br,1.5,Mn,Ai.clone().multiply(gt.makeTranslation(Er,0,ls))),Ft(.022,.62,.022,Ai.clone().multiply(gt.makeTranslation(-Ht*(Be/2+.09),-.08,.06)));for(const w of[-.36,.2])Ft(.11,.016,.016,Ai.clone().multiply(gt.makeTranslation(-Ht*(Be/2+.035),w,.06)))}Ft(De*2+.3,.018,.024,Zt(0,_+.02-.058,-.948));const Ji=gr(ht,!1);ht.forEach(Ht=>Ht.dispose()),v.geometry.dispose(),v.geometry=Ji,S=ht.length}function _e(De,tt=0){C.color.set(De),C.emissive.set(De),L=Math.max(0,Number(tt)||0),C.emissiveIntensity=L}function Xe(){let De=0;return p.traverse(tt=>{tt.isMesh&&tt.material===C&&(De+=1)}),{color:`#${C.color.getHexString().toUpperCase()}`,postColor:`#${K.material.color.getHexString().toUpperCase()}`,stripWidth:Yh,liveryEmissive:L,emissiveIntensity:C.emissiveIntensity,meshes:De,pieces:S,geometryMerged:v.geometry.attributes.position?.count>24,uuid:v.uuid}}function Te(De){o=De<0?-1:1,e.rotation.y=o<0?Math.PI:0}function te(){const De=a==="cab";p.visible=De,e.visible=!De}function A(De){return a=De==="third"?"third":"cab",a==="third"&&(Z.rotation.z=z),te(),he.visible=U&&a==="cab",a}function b(){return A(a==="cab"?"third":"cab")}let k=0,D=!1,O=-1,U=!1;function le(De){D=!!De}function ue(De){U=!!De,he.visible=U&&a==="cab"}function Ae(De){const tt=Math.max(0,De);me.value=dE(me.value,tt);const nt=U&&a==="cab";if(he.visible=nt,!D||a!=="cab")return;k+=tt;const Je=k%ic/ic,yt=Math.sin(Je*Math.PI*2)*.58;Z.rotation.z=z+yt;const ht=Math.floor((k+ic*.25)/(ic*.5));nt&&ht!==O&&(O>=0&&(me.value=1),O=ht)}function ye(){return Z.rotation.z}function oe(){return me.value}function fe(){return se}function Ue(){return me}const Le=new G,be=new $e,ze=new $e(1,1);function I(){he.updateWorldMatrix(!0,!1),n.updateMatrixWorld(!0);const De=.85,tt=.425,nt=[[-De,-tt],[De,-tt],[-De,tt],[De,tt]];let Je=1/0,yt=-1/0,ht=1/0,gt=-1/0;for(const[Mn,br]of nt){Le.set(Mn,br,0).applyMatrix4(he.matrixWorld).project(n);const Ji=Le.x*.5+.5,Ht=Le.y*.5+.5;Ji<Je&&(Je=Ji),Ji>yt&&(yt=Ji),Ht<ht&&(ht=Ht),Ht>gt&&(gt=Ht)}const Ft=Math.max(1e-4,yt-Je),Zt=Math.max(1e-4,gt-ht);return be.set(Je,ht),ze.set(1/Ft,1/Zt),{offset:be,scale:ze}}function ge(){return be}function H(){return ze}function J(De){const tt=Number(De);return me.value=Math.max(0,Math.min(1,Number.isFinite(tt)?tt:0)),me.value}let re=-1,ie="";function pe(De,tt){const nt=`${De}|${tt}`;if(nt===ie)return;ie=nt;const{ctx:Je,canvas:yt,texture:ht}=Y;Je.fillStyle="#10222b",Je.fillRect(0,0,yt.width,yt.height),Je.fillStyle="#9fd6e6",Je.font="bold 22px sans-serif",Je.textAlign="left",Je.textBaseline="middle",Je.fillText("Next Stop",14,24),Je.fillStyle="#ffffff",Je.font="bold 30px sans-serif",Je.fillText(De,14,62),Je.fillStyle="#9fd6e6",Je.font="bold 26px sans-serif",Je.fillText(`Distance ${tt} m`,14,102),ht.needsUpdate=!0}function ke({speedKmh:De=0,needleKmh:tt=De,nextName:nt="",distance:Je=null,throttle:yt=0,overspeed:ht=!1}={}){const gt=Math.max(0,Math.min(Gr,tt)),Ft=Math.round(gt*20);Ft!==re&&(re=Ft,B.rotation.z=-(Ap+gt/Gr*(pE-Ap))),ce.visible!==!!ht&&(ce.visible=!!ht),pe(nt,Je==null?"—":String(Math.round(Math.abs(Je))));const Zt=.1+yt*-.35;Math.abs(Pe.rotation.x-Zt)>.001&&(Pe.rotation.x=Zt,Ne.rotation.x=Zt,Ne.position.z=.01+yt*-.03,Ne.position.y=.04+Math.abs(yt)*-.006)}function dt(De=!1){if(n.aspect!==y.aspect&&Me(),e.updateMatrixWorld(!0),a==="cab"){e.localToWorld(c.copy(i).add(l).add(u)),n.position.copy(c),n.quaternion.copy(e.quaternion).multiply(h),n.updateMatrixWorld(!0);return}e.localToWorld(c.copy(r)),e.localToWorld(d.copy(s)),De?n.position.copy(c):n.position.lerp(c,.12),n.lookAt(d),u.lengthSq()>0&&n.position.add(u)}function it({z:De=0,y:tt=0,shakeX:nt=0,shakeY:Je=0}={}){l.set(0,tt,De),u.set(nt,Je,0)}function nn(){return{z:l.z,y:l.y,shakeX:u.x,shakeY:u.y}}function rn(){return a}function dl(){n.remove(p),g.forEach(De=>De.dispose?.()),g.length=0,e.visible=!0}return Me(),te(),{update:dt,toggle:b,setMode:A,setDirection:Te,setDashboard:ke,setMotionOffset:it,getMotionOffset:nn,isOverspeedArcVisible:()=>ce.visible,getNeedleRotation:()=>B.rotation.z,setWiperActive:le,setRainGlassVisible:ue,updateWiper:Ae,getWiperAngle:ye,getWipeFresh:oe,getWipeMaskMap:fe,getWipeFreshUniform:Ue,updateWipeScreenTransform:I,getWipeScreenOffset:ge,getWipeScreenScale:H,setWipeFresh:J,getMode:rn,setLiveryTrim:_e,getCabTrimInfo:Xe,getCabGroup:()=>p,dispose:dl,stats:()=>({cabMeshes:p.children.length,mobile:t})}}const Vn=Object.freeze({CAMERA_OMEGA:6.5,CAMERA_ZETA:.7,CAMERA_GAIN:.03,CAMERA_MAX_OFFSET:.045,TRACK_BUMP_AMPLITUDE:.008,TRACK_BUMP_DURATION:.25,TRACK_BUMP_FULL_SPEED:5,CAMERA_SHAKE_MAX:.015,CAMERA_SHAKE_DURATION:.25,NEEDLE_OMEGA:40}),Ws=(n,e,t)=>Math.max(e,Math.min(t,n));function vE({omega:n=Vn.CAMERA_OMEGA,zeta:e=Vn.CAMERA_ZETA,maxOffset:t=Vn.CAMERA_MAX_OFFSET}={}){let i=0,r=0,s=0;function a(l){s=Ws(l,-t,t)}function o(l,u=!0){if(!u)return c(),0;let d=Ws(l,0,.1);for(;d>1e-6;){const h=Math.min(d,.008333333333333333),p=n*n*(s-i)-2*e*n*r;r+=p*h,i+=r*h,d-=h}return i=Ws(i,-t*1.25,t*1.25),i}function c(){i=0,r=0,s=0}return{setTarget:a,update:o,reset:c,getState:()=>({position:i,velocity:r,target:s})}}function SE(n,e,t=em){if(n==null||!Number.isFinite(n)||n===e)return[];const i=Math.min(n,e),r=Math.max(n,e);return r-i>5?[]:t.filter(s=>s>i&&s<=r)}function ME({positions:n=em,amplitude:e=Vn.TRACK_BUMP_AMPLITUDE,duration:t=Vn.TRACK_BUMP_DURATION,fullSpeed:i=Vn.TRACK_BUMP_FULL_SPEED}={}){let r=null,s=0,a=0,o=0;function c(u,d,h,p=!0){if(!p)return r=d,s=0,0;const g=SE(r,d,n);if(r=d,g.length>0&&(o+=g.length,s=t,a=Ws(Math.abs(h)/i,0,1)),s<=0)return 0;s=Math.max(0,s-u);const x=1-s/t;return-e*a*Math.sin(Math.PI*2*x)*(1-x)}function l(u=null){r=u,s=0,a=0}return{update:c,reset:l,getHits:()=>o}}function bE({max:n=Vn.CAMERA_SHAKE_MAX,duration:e=Vn.CAMERA_SHAKE_DURATION}={}){let t=!1,i=0,r=0,s=0;function a(c,l,u=!0){let d=!1;if(l&&!t&&(d=!0,r+=1,i=u?e:0),t=l,!u||i<=0)return{x:0,y:0,triggered:d};i=Math.max(0,i-c),s+=c*55;const h=i/e;return{x:Math.sin(s*1.7)*n*h,y:Math.cos(s*2.3)*n*.6*h,triggered:d}}function o(){t=!1,i=0}return{update:a,reset:o,getTriggers:()=>r}}function yE(n=Vn.NEEDLE_OMEGA){let e=0,t=0;return{update(i,r,s=!0){if(!s)return e=i,t=0,e;let a=Ws(r,0,.1);for(;a>1e-6;){const o=Math.min(a,.004166666666666667),c=n*n*(i-e)-2*n*t;t+=c*o,e+=t*o,a-=o}return e},snap(i){e=i,t=0},get value(){return e}}}function EE(n){return Ws(-n*Vn.CAMERA_GAIN,-Vn.CAMERA_MAX_OFFSET,Vn.CAMERA_MAX_OFFSET)}const za=Object.freeze(["clear","rain","fog","snow"]),lm=Object.freeze([...za,"heavysnow"]);function Ja(n){return n==="snow"||n==="heavysnow"}const TE=.65,wE=1.5,um=2.5,AE=30,CE=120,RE=2.6,dm=Object.freeze({clear:1,rain:.8,fog:1,snow:.75,heavysnow:TE}),PE=Object.freeze({clear:1,rain:1.2,fog:1.2,snow:1.3,heavysnow:wE}),Xs=Object.freeze({clear:{top:6044258,horizon:15769712,bottom:14715490,fog:12876642,fogNear:80,fogFar:260,sun:{color:16765600,intensity:1.35},hemi:{sky:16762016,ground:4016696,intensity:.55},ambient:{color:16770252,intensity:.28},rim:.25},rain:{top:6116981,horizon:9340576,bottom:8090768,fog:9340576,fogNear:55,fogFar:190,sun:{color:12893398,intensity:.5},hemi:{sky:11841227,ground:4016696,intensity:.7},ambient:{color:13682912,intensity:.4},rim:.12},fog:{top:11049920,horizon:13221846,bottom:13221846,fog:13221846,fogNear:25,fogFar:115,sun:{color:15129840,intensity:.55},hemi:{sky:14208996,ground:4870726,intensity:.7},ambient:{color:14998766,intensity:.45},rim:.1},snow:{top:6450312,horizon:12174040,bottom:12174040,fog:12174040,fogNear:48,fogFar:155,sun:{color:13226988,intensity:.45},hemi:{sky:12831970,ground:7567755,intensity:.72},ambient:{color:13358312,intensity:.42},rim:.12},heavysnow:{top:5595e3,horizon:11121868,bottom:11121868,fog:11121868,fogNear:AE,fogFar:CE,sun:{color:12240607,intensity:.38},hemi:{sky:12042968,ground:6845062,intensity:.65},ambient:{color:12635104,intensity:.38},rim:.1}}),Cp=1185322,Jl=2761280,LE=.78,Rp=.9,IE=9412824,DE=.22,Ql=.6,NE=140,UE=70,wc=Object.freeze(["dusk","night"]);function OE(n,e,t){return new Re(n).lerp(new Re(e),t).getHex()}function FE(n){const e=Xs[n]??Xs.clear,t=n==="clear"||!Xs[n],i=r=>OE(r,Cp,LE);return{...e,top:t?Cp:i(e.top),horizon:t?Jl:i(e.horizon),bottom:t?Jl:i(e.bottom),fog:t?Jl:i(e.fog),fogNear:e.fogNear*Rp,fogFar:e.fogFar*Rp,sun:{color:IE,intensity:e.sun.intensity*DE},hemi:{...e.hemi,intensity:e.hemi.intensity*Ql},ambient:{...e.ambient,intensity:e.ambient.intensity*Ql},rim:e.rim*Ql}}const ud=Object.freeze({clear:{icon:"☀️",label:"晴 · 黄昏"},rain:{icon:"🌧",label:"小雨 · 路面湿滑"},fog:{icon:"🌫",label:"雾 · 能见度降低"},snow:{icon:"❄️",label:"小雪 · 路面结滑"},heavysnow:{icon:"🌨",label:"大雪 · 能见度极低"}});function BE(n,e="dusk"){const t=ud[n]??ud.clear;return e!=="night"?t.label:n==="clear"?"晴 · 夜班":`${t.label} · 夜`}const zE=700,kE=350,fm=500,hm=220,GE=Math.round(fm*um),HE=Math.round(hm*um),VE=13,WE=.55,Ra={halfX:11,zBack:12,zFront:40,height:14},Pp=1.8,Rs={halfX:12,halfZ:28,height:15};function XE({scene:n,sky:e=null,lights:t=null,rainParent:i=n,mobile:r=!1,initial:s="clear",wipeMaskMap:a=null,wipeFreshUniform:o=null,isCabMode:c=()=>!1,getWipeScreenTransform:l=null,initialTime:u="dusk"}){let d=s,h=wc.includes(u)?u:"dusk";const p=r?kE:zE,g={sun:null,hemi:null,ambient:null,rim:null};t&&t.traverse(te=>{te.isHemisphereLight?g.hemi=te:te.isAmbientLight?g.ambient=te:te.isDirectionalLight&&(te.castShadow?g.sun=te:g.rim=te)});const x=e?.material?.uniforms??null,m=new qd(Xs.clear.fog,80,260);n.fog=m;const f=new Re;n.background=f;const M=new Float32Array(p*6),_=new Float32Array(p*2),y=new Ct;y.setAttribute("position",new Nt(M,3));const T=new k0({color:14081260,transparent:!0,opacity:.5,depthWrite:!1}),E={value:0},C={value:new $e(0,0)},L={value:new $e(1,1)};a&&o&&(T.onBeforeCompile=te=>{te.uniforms.wipeMaskMap={value:a},te.uniforms.wipeFresh=o,te.uniforms.wipeCabMode=E,te.uniforms.wipeScreenOffset=C,te.uniforms.wipeScreenScale=L,te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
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
           }`)},T.customProgramCacheKey=()=>"rain-screen-space-wipe-mask-v2",T.needsUpdate=!0,T.userData.wipeUniforms={wipeCabMode:E,wipeScreenOffset:C,wipeScreenScale:L});const v=new Yx(y,T);v.name="weather-rain",v.frustumCulled=!1,v.visible=!1,i.add(v);const S=new Float32Array(p);function P(te,A){_[te*2]=(Math.random()-.5)*2*Ra.halfX,_[te*2+1]=-12+Math.random()*(Ra.zBack+Ra.zFront),S[te]=A?Math.random()*Ra.height:Ra.height-Math.random()*2}for(let te=0;te<p;te+=1)P(te,!0);function N(){for(let te=0;te<p;te+=1){const A=_[te*2],b=_[te*2+1],k=S[te],D=te*6;M[D]=A,M[D+1]=k+WE,M[D+2]=b,M[D+3]=A,M[D+4]=k,M[D+5]=b}y.attributes.position.needsUpdate=!0}N();const B=r?hm:fm,q=r?HE:GE,F=q;let j=B,ce=Pp;const Y=new Float32Array(F*3),ae=new Ct;ae.setAttribute("position",new Nt(Y,3));const de=new yc({color:15791103,size:r?.075:.09,transparent:!0,opacity:.85,depthWrite:!1,sizeAttenuation:!0}),ve=new rd(ae,de);ve.name="weather-snow",ve.frustumCulled=!1,ve.visible=!1,n.add(ve);const Pe=new Float32Array(F);for(let te=0;te<F;te+=1){const A=te*3;Y[A]=(Math.random()-.5)*2*Rs.halfX,Y[A+1]=Math.random()*Rs.height,Y[A+2]=(Math.random()-.5)*2*Rs.halfZ,Pe[te]=.65+Math.random()*.7}ae.attributes.position.needsUpdate=!0,ae.setDrawRange(0,j);const Ne=r?UE:NE,Be=new Float32Array(Ne*3);for(let te=0;te<Ne;te+=1){const A=Math.random()*Math.PI*2,b=kn.degToRad(14+Math.random()*62),k=420;Be[te*3]=Math.cos(A)*Math.cos(b)*k,Be[te*3+1]=Math.sin(b)*k,Be[te*3+2]=Math.sin(A)*Math.cos(b)*k}const Ee=new Ct;Ee.setAttribute("position",new Nt(Be,3));const $=new yc({color:16774888,size:r?1.6:2,sizeAttenuation:!1,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),K=new rd(Ee,$);K.name="night-stars",K.frustumCulled=!1,K.visible=!1,n.add(K);const V=r?36:24,ne=new bt,z=[];let Z=0;for(let te=el+16;te<Qc-16;te+=V)for(const A of[-1,1]){const b=te+(A>0?0:V*.45);A>0&&Sn.some(k=>Math.abs(b-k.z)<16)||(z.push({x:A*(3.5+Z%3*.55),y:.055,z:b,rz:Z%5*.18,sx:1+Z%3*.35,sy:.32+Z%4*.08,sz:1}),Z+=1)}const me=new na(1,12),se=new $x({color:2766152,specular:16769732,shininess:96,emissive:1845304,transparent:!0,opacity:.66,depthWrite:!1,side:ii,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});se.onBeforeCompile=te=>{te.fragmentShader=te.fragmentShader.replace("#include <output_fragment>",`vec3 puddleWorldN = inverseTransformDirection( normal, viewMatrix );
       float lampSpec = pow(max(dot(normalize(puddleWorldN), vec3(0.18, 0.96, 0.2)), 0.0), 24.0);
       outgoingLight += vec3(1.0, 0.84, 0.58) * lampSpec * 0.85;
       #include <output_fragment>`)},se.customProgramCacheKey=()=>"weather-puddle-lamp-spec-v2";const xe=new Vs(me,se,z.length);xe.name="weather-puddles",xe.visible=!1,xe.frustumCulled=!1,z.forEach((te,A)=>{ne.position.set(te.x,te.y,te.z),ne.rotation.set(-Math.PI/2,0,te.rz),ne.scale.set(te.sx,te.sy,te.sz),ne.updateMatrix(),xe.setMatrixAt(A,ne.matrix)}),xe.instanceMatrix.needsUpdate=!0,n.add(xe);function R(){const te=ud[d];return{type:d,icon:te.icon,label:BE(d,h),time:h,brakeMultiplier:dm[d],slippery:d==="rain"||Ja(d),rainCount:d==="rain"?p:0,snowCount:Ja(d)?j:0,starCount:K.visible?Ne:0,puddleCount:d==="rain"?z.length:0,fogNear:m.near,fogFar:m.far}}function he(te){if(!Xs[te])throw new Error(`Unknown weather: ${te}`);const A=h==="night"?FE(te):Xs[te];return d=te,f.set(A.fog),m.color.set(A.fog),m.near=A.fogNear,m.far=A.fogFar,x&&(x.topColor.value.set(A.top),x.horizonColor.value.set(A.horizon),x.bottomColor.value.set(A.bottom)),g.sun&&(g.sun.color.set(A.sun.color),g.sun.intensity=A.sun.intensity),g.hemi&&(g.hemi.color.set(A.hemi.sky),g.hemi.groundColor.set(A.hemi.ground),g.hemi.intensity=A.hemi.intensity),g.ambient&&(g.ambient.color.set(A.ambient.color),g.ambient.intensity=A.ambient.intensity),g.rim&&(g.rim.intensity=A.rim),v.visible=te==="rain",ve.visible=Ja(te),j=te==="heavysnow"?q:B,ce=te==="heavysnow"?RE:Pp,ae.setDrawRange(0,j),xe.visible=te==="rain",K.visible=h==="night"&&te==="clear",R()}function Me(te){return h=wc.includes(te)?te:"dusk",he(d)}function Fe(){return he(za[Math.floor(Math.random()*za.length)])}function _e(te=za){const A=te.length?te:za,b=A.indexOf(d);return he(A[(b+1)%A.length])}function Xe(te,A=0,b=0,k=1){const D=Math.max(0,te),O=!!c();if(E.value=O&&v.visible?1:0,O&&v.visible&&typeof l=="function"){const U=l();U?.offset&&U?.scale&&(C.value.copy(U.offset),L.value.copy(U.scale))}if(v.visible){v.position.set(A,0,b),v.rotation.y=k>0?0:Math.PI;const U=VE*D;for(let le=0;le<p;le+=1)S[le]-=U,S[le]<0&&P(le,!1);N()}if(K.visible&&K.position.set(A,0,b),ve.visible){ve.position.set(A,0,b);for(let U=0;U<j;U+=1){const le=U*3;Y[le+1]-=ce*Pe[U]*D,Y[le]+=Math.sin((b+U)*.15)*.012,Y[le+1]<0&&(Y[le]=(Math.random()-.5)*2*Rs.halfX,Y[le+1]=Rs.height,Y[le+2]=(Math.random()-.5)*2*Rs.halfZ)}ae.attributes.position.needsUpdate=!0}}function Te(){i.remove(v),y.dispose(),T.dispose(),n.remove(ve),ae.dispose(),de.dispose(),n.remove(K),Ee.dispose(),$.dispose(),n.remove(xe),me.dispose(),se.dispose()}return he(s),{apply:he,setTime:Me,randomize:Fe,cycle:_e,update:Xe,getState:R,dispose:Te,rainObject:v,snowObject:ve,starObject:K,puddles:xe}}const ho="tram-unlocks-v1",qE=Object.freeze({nightJourneys:5,nightGradeS:1,nightpurpleGradeA:1,lightsGradeS:1,retroBadges:5,heavysnowBadge:"snow-punctual"}),qr=Object.freeze({weather:Object.freeze(["clear","rain","fog","snow","heavysnow"]),livery:Object.freeze(["classic","nightpurple","lights","retro"]),time:Object.freeze(["dusk","night"])}),qs=Object.freeze({weather:"clear",livery:"classic",time:"dusk"}),YE=Object.freeze(["weather:clear","weather:rain","weather:fog","weather:snow","time:dusk","livery:classic"]),of=Object.freeze([{id:"time:night",type:"time",value:"night",name:"夜班",title:"解锁夜班",icon:"🌙",shortCondition:"拿到 S 或跑 5 趟",condition:"任意天气拿到 S，或累计跑完 5 趟"},{id:"livery:nightpurple",type:"livery",value:"nightpurple",name:"夜行紫",title:"解锁新涂装",icon:"livery",shortCondition:"拿到一次 A",condition:"任意天气拿到一次 A 或更高"},{id:"livery:lights",type:"livery",value:"lights",name:"灯光节",title:"解锁新涂装",icon:"livery",shortCondition:"拿到一次 S",condition:"任意天气拿到一次 S"},{id:"livery:retro",type:"livery",value:"retro",name:"复古奶油红",title:"解锁新涂装",icon:"livery",shortCondition:"解锁 5 枚徽章",condition:"解锁 5 枚徽章"},{id:"weather:heavysnow",type:"weather",value:"heavysnow",name:"大雪",title:"解锁大雪",icon:"❄",shortCondition:"雪天全程准点",condition:"在雪天或大雪中跑完一趟且每站准点"}]),Yr=n=>Number.isFinite(Number(n))?Math.max(0,Math.floor(Number(n))):0;function Lp(){return{gradeA:0,gradeS:0,selected:{...qs},announced:[]}}function pm(n=globalThis.localStorage){try{const e=JSON.parse(n?.getItem(ho)||"null");if(!e||typeof e!="object"||Array.isArray(e))return Lp();const t=e.selected&&typeof e.selected=="object"?e.selected:{};return{gradeA:Yr(e.gradeA),gradeS:Yr(e.gradeS),selected:{weather:qr.weather.includes(t.weather)?t.weather:qs.weather,livery:qr.livery.includes(t.livery)?t.livery:qs.livery,time:qr.time.includes(t.time)?t.time:qs.time},announced:Array.isArray(e.announced)?[...new Set(e.announced.filter(i=>of.some(r=>r.id===i)))]:[]}}catch{return Lp()}}function cf(n,e=globalThis.localStorage){try{return e?.setItem(ho,JSON.stringify(n)),!0}catch{return!1}}function $E(n=globalThis.localStorage){try{return n?.removeItem(ho),!0}catch{return!1}}function mm(n,e,{unlockAll:t=!1}={}){const i=Array.isArray(n?.unlocked)?n.unlocked:[],r=Yr(n?.completedJourneys),s=Yr(e?.gradeA),a=Yr(e?.gradeS),o=qE,c=new Set(YE);(t||a>=o.nightGradeS||r>=o.nightJourneys)&&c.add("time:night"),(t||s>=o.nightpurpleGradeA)&&c.add("livery:nightpurple"),(t||a>=o.lightsGradeS)&&c.add("livery:lights"),(t||i.length>=o.retroBadges)&&c.add("livery:retro"),(t||i.includes(o.heavysnowBadge))&&c.add("weather:heavysnow");const l={"time:night":`任意天气拿到 S，或累计跑完 5 趟（已 ${Math.min(r,o.nightJourneys)} / 5 趟）`,"livery:nightpurple":`任意天气拿到一次 A 或更高（已 ${Math.min(s,1)} / 1）`,"livery:lights":`任意天气拿到一次 S（已 ${Math.min(a,1)} / 1）`,"livery:retro":`解锁 5 枚徽章（已 ${Math.min(i.length,o.retroBadges)} / 5）`,"weather:heavysnow":"在雪天或大雪中跑完一趟且每站准点"},u=of.map(d=>({...d,unlocked:c.has(d.id),shortCondition:d.shortCondition,condition:l[d.id]??d.condition}));return{unlocked:c,definitions:u,unlockAll:t,isUnlocked:d=>c.has(d)}}function jE(n,e){const t={...n,gradeA:Yr(n?.gradeA),gradeS:Yr(n?.gradeS)};return e==="S"?(t.gradeS+=1,t.gradeA+=1):e==="A"&&(t.gradeA+=1),t}function KE(n,e){const t={...qs,...n??{}};for(const i of["weather","livery","time"])(!qr[i].includes(t[i])||!e.isUnlocked(`${i}:${t[i]}`))&&(t[i]=qs[i]);return t}function ZE(n,e){return{...n,announced:[...new Set([...n?.announced??[],...e])]}}const dd=Object.freeze({perfect:"完美",good:"很好",fair:"还行",miss:"失误"}),po=Object.freeze({ACCURACY_PERFECT_M:.5,PUNCTUALITY_PERFECT_POINTS:20,PUNCTUALITY_GOOD_POINTS:16,APPROACH_PERFECT_POINTS:19.5,APPROACH_GOOD_POINTS:10}),JE=Object.freeze([{grade:"S",min:590,stars:3,color:"#FFB020"},{grade:"A",min:540,stars:2,color:"#9A6BE0"},{grade:"B",min:450,stars:1,color:"#4A90D9"},{grade:"C",min:-1/0,stars:0,color:"#9AA0AA"}]);function QE(n){return!n||n.missed?"miss":n.accuracy>=40?n.error<=po.ACCURACY_PERFECT_M?"perfect":"good":n.accuracy>0?"fair":"miss"}function e1(n){if(!n||n.missed)return"miss";const e=n.punctuality??0;return e>=po.PUNCTUALITY_PERFECT_POINTS?"perfect":e>=po.PUNCTUALITY_GOOD_POINTS?"good":e>0?"fair":"miss"}function t1(n){if(!n||n.missed||!(n.smoothness>0))return"miss";const e=n.approachSpeedPoints??0;return e>=po.APPROACH_PERFECT_POINTS?"perfect":e>=po.APPROACH_GOOD_POINTS?"good":"fair"}const eu=n=>Math.round((n??0)*10)/10;function as(n){const e=[{id:"accuracy",label:"停准",level:QE(n),points:eu(n?.accuracy)},{id:"punctuality",label:"准点",level:e1(n),points:eu(n?.punctuality)},{id:"smoothness",label:"平稳",level:t1(n),points:eu((n?.smoothness??0)+(n?.approachSpeedPoints??0))}];return{badges:e,allPerfect:e.every(t=>t.level==="perfect")}}function gm(n){const e=Number(n)||0;return JE.find(t=>e>=t.min)}function n1(){let n=0,e=0;return{register(t){const i=n;return n=t?n+1:0,e=Math.max(e,n),{count:n,broke:!t&&i>=2,previous:i}},reset(){n=0},get count(){return n},get best(){return e}}}const i1=Object.freeze({perfect:{notes:[1046.5,1318.5],gain:.07,gap:.09},good:{notes:[784],gain:.06,gap:0},fair:{notes:[523.25],gain:.035,gap:0},miss:{notes:[],gain:0,gap:0}});function r1(n,e,t=0){const i=Number(n?.error??0).toFixed(2),r=Number(n?.arrivalError??0),s=Math.abs(r)<1?"准点":r<0?`早到 ${Math.round(-r)} s`:`晚到 ${Math.round(r)} s`;return e.allPerfect?t>=2?{kind:"combo",title:`完美停靠 ×${t}`,subtitle:`停准误差 ${i} m · ${s}`}:{kind:"perfect",title:"完美停靠",subtitle:`停准误差 ${i} m · ${s}`}:{kind:"success",title:`本站 +${Math.round((n?.total??0)*10)/10}`,subtitle:`停准误差 ${i} m · ${s}`}}const hc="tram-best-score-v1:",Bi=Object.freeze({rowStep:150,rowsEnd:1200,totalStart:1200,totalEnd:1800,gradeStart:1800,starStep:150,bestAt:2400,confettiMs:1500}),Ip=60,Dp=Object.freeze(["#7B4FB3","#FFC94A","#FFFFFF"]);function lf(n){if(n)return n;try{return globalThis.localStorage??null}catch{return null}}function uf(n="clear"){return`${hc}${n}`}function xm(n="clear",e){const t=lf(e);if(!t)return null;try{const i=t.getItem(uf(n));if(i==null)return null;const r=Number(JSON.parse(i)?.score);return Number.isFinite(r)?r:null}catch{return null}}function s1(n="clear",e,t,i=Date.now()){const r=lf(t),s=xm(n,r),a=Math.round((Number(e)||0)*100)/100,o=a>0&&(s==null||a>s);if(o&&r)try{r.setItem(uf(n),JSON.stringify({score:a,at:i}))}catch{}return{previous:s,best:o?a:s,isRecord:o}}function a1(n,e=["clear","rain","fog","snow","heavysnow"]){const t=lf(n);t&&e.forEach(i=>{try{t.removeItem(uf(i))}catch{}})}function _m({results:n=[],weather:e="clear",rewardStars:t=0,maxScore:i=600,satisfaction:r=80}={}){const s=Math.min(i,n.reduce((c,l)=>c+(l.total??0),0)),a=gm(s),o=n.map(c=>{const l=as(c),u=["perfect","good","fair","miss"],d=l.badges.reduce((h,p)=>u.indexOf(p.level)>u.indexOf(h)?p.level:h,"perfect");return{...c,rating:l,rowLevel:c.missed?"miss":d}});return{totalScore:s,grade:a.grade,stars:a.stars,gradeColor:a.color,rewardStars:t,weather:e,rows:o,allPerfectStops:o.filter(c=>c.rating.allPerfect).length,satisfaction:Math.max(0,Math.min(100,Number(r)||0))}}const tl="tram-achievements-v1",df=Object.freeze([{id:"driving",label:"驾驶技术",color:"#7B4FB3"},{id:"weather",label:"天气挑战",color:"#6FB7E0"},{id:"service",label:"乘客服务",color:"#3CB371"},{id:"collection",label:"坚持与收集",color:"#FFC94A"}]),o1=Object.fromEntries(df.map(n=>[n.id,n.color])),c1=[{id:"zero-brake",name:"零急刹",icon:"brake-pad",category:"driving",condition:"跑完一趟往返，全程不用紧急制动"},{id:"precision",name:"分毫不差",icon:"target",category:"driving",condition:"一趟往返六站停准误差都 < 0.5 m"},{id:"snow-punctual",name:"风雪无阻",icon:"snow-clock",category:"weather",condition:"雪天或大雪跑完往返，六站都准点（±10 s）"},{id:"fog-lighthouse",name:"雾中灯塔",icon:"lamp",category:"weather",condition:"雾天跑完往返，六站停准都是完美"},{id:"happy-passengers",name:"全员满意",icon:"smile",category:"service",condition:"一趟往返六站上下客都拿满 10 分"},{id:"no-trapped",name:"无一被夹",icon:"door",category:"service",condition:"连续 3 趟往返没有夹到乘客"},{id:"first-service",name:"首班车",icon:"tram",category:"collection",condition:"第一次跑完往返"},{id:"ten-perfect",name:"十连完美",icon:"bolt",category:"driving",condition:"连续 10 站三项评级全完美（可跨趟）"}],l1=new Set(["snow","heavysnow"]),oi=Object.freeze(c1.map(n=>Object.freeze({...n,color:o1[n.category]}))),ff=10,u1=.5,d1=3,vm=10;function fd(){return{unlocked:[],completedJourneys:0,noClipStreak:0,perfectStreak:0,bestPerfectStreak:0}}const rc=n=>Number.isFinite(Number(n))?Math.max(0,Math.floor(Number(n))):0;function Sm(n=globalThis.localStorage){try{const e=n?.getItem(tl);if(!e)return fd();const t=JSON.parse(e),i=new Set(oi.map(r=>r.id));return{unlocked:Array.isArray(t.unlocked)?[...new Set(t.unlocked.filter(r=>i.has(r)))]:[],completedJourneys:rc(t.completedJourneys),noClipStreak:rc(t.noClipStreak),perfectStreak:rc(t.perfectStreak),bestPerfectStreak:rc(t.bestPerfectStreak)}}catch{return fd()}}function tu(n,e=globalThis.localStorage){try{return e?.setItem(tl,JSON.stringify(n)),!0}catch{return!1}}function f1(n=globalThis.localStorage){try{n?.removeItem(tl)}catch{}}function h1(n){return!!n&&!n.missed&&as(n).allPerfect}function p1(n){return!!n&&(Number(n.unfinishedPassengers)>0||/夹人/.test(n.passengerReason??""))}function m1({results:n=[],weather:e="clear",completedJourneys:t=0,noClipStreak:i=0,perfectStreak:r=0,noEmergency:s=!1}={}){const a=n.length===6&&n.every(c=>c&&!c.missed),o=c=>a&&n.every(c);return[a&&s&&n.every(c=>!c.emergencyUsed)?"zero-brake":null,o(c=>Math.abs(c.error)<u1)?"precision":null,l1.has(e)&&o(c=>Math.abs(c.arrivalError)<=ff)?"snow-punctual":null,e==="fog"&&o(c=>as(c).badges[0].level==="perfect")?"fog-lighthouse":null,o(c=>c.passengers>=10)?"happy-passengers":null,i>=d1?"no-trapped":null,t>=1?"first-service":null,r>=vm?"ten-perfect":null].filter(Boolean)}function g1(n=globalThis.localStorage){let e=Sm(n);function t(a){const o=[];for(const c of a){const l=oi.find(u=>u.id===c);!l||e.unlocked.includes(c)||(e.unlocked.push(c),o.push(l))}return o.length&&tu(e,n),o}function i(a){return e.perfectStreak=h1(a)?e.perfectStreak+1:0,e.bestPerfectStreak=Math.max(e.bestPerfectStreak,e.perfectStreak),tu(e,n),t(e.perfectStreak>=vm?["ten-perfect"]:[])}function r({results:a=[],weather:o="clear",noEmergency:c=!1}={}){return e.completedJourneys+=1,e.noClipStreak=a.some(p1)?0:e.noClipStreak+1,tu(e,n),t(m1({results:a,weather:o,noEmergency:c,completedJourneys:e.completedJourneys,noClipStreak:e.noClipStreak,perfectStreak:e.perfectStreak}))}function s(){e=fd(),f1(n)}return{unlock:t,recordStop:i,completeJourney:r,reset:s,isUnlocked:a=>e.unlocked.includes(a),getState:()=>JSON.parse(JSON.stringify(e)),getAll:()=>oi}}const ni=Object.freeze({impact:180,hold:900,fadeOut:300,reducedFade:150,minShow:600,replaceFade:120});function x1(n=!0){return n?ni.impact+ni.hold+ni.fadeOut:ni.reducedFade+ni.hold+ni.reducedFade}function _1(n="",e=!1){return new URLSearchParams(n).get("fx")!=="0"&&!e}function v1(n=""){return new URLSearchParams(n).get("sound")!=="0"}function Np(n=""){return String(n).replace(/[!！]/g,"").replace(/(^|[\s(（])-(?=\d)/g,"$1−")}function S1(n=""){const e=String(n);return/错过|紧急制动|超速|夹|禁止|不能|无法|请先|未上完|未完成|过晚|扣/.test(e)?"danger":/关门警示|即将关门|发车时间|等待发车|还需|剩余|倒计时|\d+\s*s\b|\d+ 秒/.test(e)?"amber":/偏快|太快|减速|刹车|制动点|提前|偏早|偏晚|晚点/.test(e)?"warning":/完成|已到站|停准|准点|可以发车|已开门|欢迎/.test(e)?"success":"info"}function M1({toastRoot:n=null,vignetteRoot:e=null,motion:t=!0,now:i=()=>globalThis.performance?.now?.()??Date.now(),schedule:r=(a,o)=>globalThis.setTimeout(a,o),cancel:s=a=>globalThis.clearTimeout(a)}={}){const a=[];let o=null,c=0,l=0;const u=new Set;function d(v,S){u.forEach(P=>{try{P(v,S)}catch{}})}function h(v){return x1(t)+(v.extraMs??0)}function p(){return t?ni.fadeOut:ni.reducedFade}function g(v){if(!n||(n.replaceChildren(),!v.title))return;const S=document.createElement("div");S.className=`event-toast event-toast--${v.kind}`,S.dataset.kind=v.kind,S.dataset.motion=t?"1":"0";const P=document.createElement("div");if(P.className="event-toast-title",P.textContent=v.title,S.appendChild(P),v.subtitle){const q=document.createElement("div");q.className="event-toast-subtitle",q.textContent=v.subtitle,S.appendChild(q)}n.appendChild(S),o&&(o.el=S);const N=h(v)-p(),B=r(()=>{o?.item===v&&S.classList.add("is-leaving")},Math.max(0,N));o&&(o.fadeTimer=B)}function x(){if(o||a.length===0)return;const v=a.shift(),S=h(v);o={item:v,startedAt:i(),endsAt:i()+S,timer:0,el:null},c+=1,g(v),v.onShow?.(v),d("show",v),o.timer=r(m,S),a.length>0&&M()}function m(){if(!o)return;const{item:v}=o;o=null,n&&n.replaceChildren(),v.onHide?.(v),d("hide",v),x()}function f(v){if(!v)return null;const S={kind:"success",...v,title:Np(v.title??""),subtitle:v.subtitle?Np(v.subtitle):""};return a.push(S),o&&M(),x(),S}function M(){if(!o||o.item.sticky||o.handoff)return;const v=i()-o.startedAt,S=Math.max(0,ni.minShow-v),P=i()+S+ni.replaceFade;if(P>=o.endsAt)return;o.handoff=!0,s(o.timer);const N=o;r(()=>{o===N&&N.el?.classList.add("is-replaced")},S),o.endsAt=P,o.timer=r(m,S+ni.replaceFade)}function _(){return!!o}function y(){if(!o)return 0;const v=a.reduce((S,P)=>S+h(P),0);return Math.max(0,o.endsAt-i())+v}function T(){e&&(e.classList.remove("is-active","is-static"),e.offsetWidth,e.classList.add(t?"is-active":"is-static"),l&&s(l),l=r(()=>{e.classList.remove("is-active","is-static"),l=0},t?950:600))}let E=null;function C(v=!0){if(v&&o&&E==null)s(o.timer),o.fadeTimer&&s(o.fadeTimer),E=Math.max(0,o.endsAt-i()),o.el?.classList.remove("is-leaving"),o.el?.getAnimations?.().forEach(S=>{try{S.finish()}catch{S.pause()}}),E=Math.max(E,p());else if(!v&&E!=null){if(o){o.endsAt=i()+E,o.timer=r(m,E);const S=o;o.fadeTimer=r(()=>{o===S&&!S.handoff&&S.el?.classList.add("is-leaving")},Math.max(0,E-p()))}E=null}return E!=null}function L(){E=null,a.length=0,o?.timer&&s(o.timer),o=null,n&&n.replaceChildren(),e&&e.classList.remove("is-active","is-static"),d("clear",null)}return{pushToast:f,isToastActive:_,remainingMs:y,flashVignette:T,clear:L,hold:C,onEvent(v){return u.add(v),()=>u.delete(v)},getQueueLength:()=>a.length+(o?1:0),getCurrent:()=>o?{...o.item}:null,getShownCount:()=>c,motion:t}}const ia=80,Mm=0,hd=100,Up=.7,sc=70,b1=1.2,y1=2,E1=.3,Op=15,T1=5,w1=15,Fp=20,A1=1,nu=Object.freeze({emergencyBrake:-8,harshBrake:-4,smoothStop:6,averageStop:1,punctual:4,late:-4,lateDoor:-5,trappedPassenger:-10,longWait:-2,smoothDriving:1}),C1=Object.freeze({harshBrake:4e3}),bm=(n,e,t)=>Math.max(e,Math.min(t,Number(n)||0));function Ac(n){const e=bm(n,Mm,hd);return e<sc?Up+e/sc*(1-Up):1+(e-sc)/(hd-sc)*(b1-1)}function R1({rewardStarsRaw:n=0,weatherMultiplier:e=1,satisfaction:t=ia}={}){return Math.round(Math.max(0,n)*Math.max(0,e)*Ac(t))}function P1(){let n=ia,e=[],t=new Map,i=0,r=0,s=0,a=0;function o(d,h,p={}){const g=n;return n=bm(n+h,Mm,hd),e.push({eventKind:d,delta:n-g,value:n,meta:{...p}}),n}function c(d,h={}){const p=nu[d];if(p==null)return{applied:!1,value:n};const g=Number(h.now)||0,x=C1[d];if(x!=null){const m=t.get(d);if(m!=null&&g-m<x)return{applied:!1,value:n};t.set(d,g)}return{applied:!0,value:o(d,p,h)}}function l(d,h={}){const p=Math.max(0,Number(d)||0),g=[];if(p===0)return g;const x=Math.max(0,Number(h.speed)||0),m=Math.max(0,Number(h.deceleration)||0),f=!!h.emergency;let M=!1;if(!f&&m>=y1&&x>0?(a+=p,a>=E1&&(M=!0)):a=0,M&&h.onboard!==0&&c("harshBrake",{now:h.now}).applied&&g.push("harshBrake"),x>A1&&!M&&!f)for(i+=p;i>=Fp;)i-=Fp,o("smoothDriving",nu.smoothDriving),g.push("smoothDriving");else(M||f)&&(i=0);const _=Number(h.stationDistance??1/0)>w1;if(x<.05&&_&&!h.departureHold){r+=p;const y=r<Op?0:1+Math.floor((r-Op)/T1);for(;s<y;)s+=1,o("longWait",nu.longWait),g.push("longWait")}else r=0,s=0;return g}function u(){n=ia,e=[],t=new Map,i=0,r=0,s=0,a=0}return{reset:u,apply:c,tick:l,getValue:()=>n,getHistory:()=>e.map(d=>({...d,meta:{...d.meta}})),starMultiplier:()=>Ac(n),getState:()=>({value:n,multiplier:Ac(n),events:e.length})}}const iu=Object.freeze({popMs:200,holdMs:1200,fadeMs:300,angryHoldMs:2e3,reducedFadeMs:150}),L1=800,ym=6,I1=25,D1=Object.freeze({angry:5,unhappy:4,neutral:3,like:2,happy:1}),Bp=Object.freeze({happy:"😊",like:"👍",neutral:"😐",unhappy:"😣",angry:"💢"});function N1({root:n=null,motion:e=!0,now:t=()=>performance.now(),maxActive:i=ym}={}){const r=[],s=[],a=new Map;let o=0,c=!!e,l=0;function u(){if(!n||typeof document>"u"){const y={hidden:!0,stub:!0};return r.push(y),y}const f=document.createElement("div");f.className="passenger-bubble",f.hidden=!0;const M=document.createElement("span");M.className="passenger-bubble-body";const _=document.createElement("span");return _.className="passenger-bubble-icon",M.appendChild(_),f.appendChild(M),n.appendChild(f),r.push(f),f}function d(){return r.find(f=>f.hidden)??(r.length<i?u():null)}function h(f){f.node.hidden=!0,f.node.stub||(f.node.className="passenger-bubble",f.node.style.cssText="");const M=s.indexOf(f);M>=0&&s.splice(M,1)}function p(f,M,_){const y=D1[f];if(s.length>=i){const C=[...s].sort((L,v)=>L.priority-v.priority||L.bornAt-v.bornAt)[0];if(C.priority>y||C.priority===y&&f!=="angry")return null;h(C)}const T=d();if(!T)return null;T.hidden=!1,T.stub||(T.querySelector(".passenger-bubble-icon").textContent=Bp[f],T.className=`passenger-bubble is-${f} ${c?"has-pop-motion":"no-pop-motion"}`,T.dataset.kind=f,T.style.visibility="hidden");const E={id:++o,kind:f,priority:y,node:T,anchor:M,bornAt:_,holdMs:f==="angry"?iu.angryHoldMs:iu.holdMs,fading:!1};return s.push(E),l+=1,E}function g(f,M=[],_=M.length,y=t()){if(!Bp[f])return 0;const T=a.get(f);if(f!=="angry"&&T!=null&&y-T<L1)return 0;let E=0;for(const C of M.slice(0,Math.max(0,_)))p(f,C,y)&&(E+=1);return E>0&&a.set(f,y),E}function x(f,M=t()){for(const _ of[...s]){const y=M-_.bornAt;if(y>=_.holdMs+iu.fadeMs){h(_);continue}if(!_.fading&&y>=_.holdMs&&(_.fading=!0,_.node.stub||_.node.classList.add("is-fading")),_.node.stub||!f)continue;const T=_.anchor?.screen?{x:_.anchor.screen[0],y:_.anchor.screen[1]}:f(_.anchor);T?(_.node.style.visibility="visible",_.node.style.transform=`translate3d(${Math.round(T.x)}px, ${Math.round(T.y)}px, 0)`):_.node.style.visibility="hidden"}}function m(){for(const f of[...s])h(f);a.clear()}return{triggerGroup:g,update:x,clear:m,setMotion(f){c=!!f},getState:()=>({count:s.length,maxActive:i,totalShown:l,active:s.map(f=>({id:f.id,kind:f.kind,priority:f.priority,bornAt:f.bornAt,holdMs:f.holdMs,fading:f.fading}))})}}const ru="tram-profile-v1",su="local",mo="司机",zp=24,U1=Object.freeze({displayName:mo,equippedLivery:"classic",arrivalCam:!0,punctualCount:0,scoredStops:0}),Pa=n=>Number.isFinite(Number(n))?Math.max(0,Math.floor(Number(n))):0;function O1(n=globalThis.localStorage){return{storage:n,load(e,t=null){try{const i=n?.getItem(e);if(!i)return t;const r=JSON.parse(i);return r&&typeof r=="object"&&!Array.isArray(r)?r:t}catch{return t}},save(e,t){try{return n?.setItem(e,JSON.stringify(t)),!0}catch{return!1}},remove(e){try{return n?.removeItem(e),!0}catch{return!1}},keys(){try{const e=[];for(let t=0;t<(n?.length??0);t+=1){const i=n.key(t);i&&e.push(i)}return e}catch{return[]}}}}function F1({storage:n=globalThis.localStorage,backend:e=null,playerId:t=su}={}){const i=e??O1(n),r=i.storage??n,s=(x=t)=>x===su?ru:`${ru}:${x}`;function a(x){const m=i.load(s(x),null)??{};return{displayName:String(m.displayName??"").trim().slice(0,zp)||mo,equippedLivery:qr.livery.includes(m.equippedLivery)?m.equippedLivery:"classic",arrivalCam:m.arrivalCam!==!1,punctualCount:Pa(m.punctualCount),scoredStops:Pa(m.scoredStops)}}function o(){return Sm(r)}function c(){return pm(r)}function l(){const x={};for(const m of i.keys()){if(!m.startsWith(hc))continue;const f=i.load(m,null),M=Number(f?.score);Number.isFinite(M)&&(x[m.slice(hc.length)]={score:M,at:f.at??null})}return x}function u(x=t,m=null){const f=a(x),M=o(),_=c(),y=m??mm(M,_),T=_.selected?.livery??f.equippedLivery,E=y.isUnlocked(`livery:${T}`)?T:"classic",C=l(),L=Object.values(C).reduce((v,S)=>Math.max(v,S.score),0);return{playerId:x,displayName:f.displayName,equippedLivery:E,arrivalCam:f.arrivalCam,punctualCount:Math.min(f.punctualCount,f.scoredStops),scoredStops:f.scoredStops,punctualRate:f.scoredStops>0?Math.min(f.punctualCount,f.scoredStops)/f.scoredStops:null,achievements:M,unlocks:_,bestScores:C,bestScore:L,hasBestScore:Object.keys(C).length>0,completedJourneys:Pa(M.completedJourneys)}}function d(x=t,m={}){const M={...{...U1,...a(x)}};return"displayName"in m&&(M.displayName=String(m.displayName??"").trim().slice(0,zp)||mo),"arrivalCam"in m&&(M.arrivalCam=!!m.arrivalCam),"equippedLivery"in m&&(M.equippedLivery=qr.livery.includes(m.equippedLivery)?m.equippedLivery:"classic"),"punctualCount"in m&&(M.punctualCount=Pa(m.punctualCount)),"scoredStops"in m&&(M.scoredStops=Pa(m.scoredStops)),i.save(s(x),M)}function h(x=t,m,f,M=null){const _=qr.livery.includes(m)&&f?.isUnlocked(`livery:${m}`)?m:"classic",y=M??c();y.selected={...y.selected,livery:_};const T=i.save(ho,y),E=d(x,{equippedLivery:_});return{success:T&&E,livery:_}}function p(x,m=t){const f=a(m);return d(m,{scoredStops:f.scoredStops+1,punctualCount:f.punctualCount+(x?1:0)})}function g(x=t){let m=!0;for(const f of i.keys())(f===s(x)||x===su&&f.startsWith(`${ru}:`)||f.startsWith(hc))&&(m=i.remove(f)&&m);return m=i.remove(tl)&&m,m=i.remove(ho)&&m,m}return{getPlayerId:()=>t,keyFor:s,loadProgress:u,saveProgress:d,saveEquippedLivery:h,recordPunctuality:p,clearProgress:g,getAchievementSnapshot:o,getUnlockSnapshot:c,getBestScores:l}}const B1=Object.freeze(["time:night","weather:heavysnow"]),z1=Object.freeze(["classic","nightpurple","lights","retro"]);function Em(n){return String(n??"").trim()||mo}function Tm(n){return[...Em(n)][0]??[...mo][0]}function k1(n){return n==null||!Number.isFinite(n)?"—":`${Math.round(n*100)}%`}function G1({progress:n,unlockState:e,livery:t}){const i=Em(n?.displayName),r=!!n?.hasBestScore,s=r?Math.max(0,Number(n.bestScore)||0):null,a=r?gm(s).grade:null,o=x=>!!e?.isUnlocked?.(x),c=new Map((e?.definitions??[]).map(x=>[x.id,x])),l=wt[t]?t:"classic",u=new Set(n?.achievements?.unlocked??[]),d=z1.filter(x=>wt[x]).map(x=>{const m=c.get(`livery:${x}`),f=x==="classic"||o(`livery:${x}`);return{id:x,name:wt[x].name,body:wt[x].body,skirt:wt[x].skirt,accent:wt[x].accent,trim:xr[x],owned:f,equipped:x===l,condition:f?"":m?.shortCondition??""}}),h=oi.map(x=>({...x,unlocked:u.has(x.id)})),p=df.map(x=>({...x,badges:h.filter(m=>m.category===x.id)})).filter(x=>x.badges.length),g=B1.map(x=>{const m=c.get(x);return{id:x,name:m?.name??x,icon:m?.icon??"",unlocked:o(x),condition:m?.shortCondition??""}});return{name:i,initial:Tm(n?.displayName),grade:a,bestScore:s,journeys:Math.max(0,Number(n?.completedJourneys)||0),punctualCount:n?.punctualCount??0,scoredStops:n?.scoredStops??0,punctuality:n?.punctualRate??null,livery:l,liveryName:wt[l].name,liveryColor:xr[l]??wt[l].accent,liveryCards:d,badges:h,badgeGroups:p,badgeCount:h.filter(x=>x.unlocked).length,unlocks:g}}function fn(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i}function H1({root:n,getData:e,onEquip:t,renderBadge:i,getStage:r,onOpen:s,onClose:a}){const o=m=>n.querySelector(m),c={name:o("#profile-name"),grade:o("#profile-grade"),best:o("#profile-best-score"),journeys:o("#profile-journeys"),punctuality:o("#profile-punctuality"),liveryName:o("#profile-livery-name"),cards:o("#profile-livery-cards"),badges:o("#profile-badge-groups"),badgeText:o("#profile-badge-progress-text"),badgeFill:o("#profile-badge-progress-fill"),unlocks:o("#profile-unlock-cards")};let l=null;function u(m){c.cards.replaceChildren();for(const f of m.liveryCards){const M=fn("article",`profile-livery-card${f.owned?"":" is-locked"}${f.equipped?" is-equipped":""}`);M.dataset.livery=f.id;const _=fn("div","profile-livery-swatch");if(f.owned&&(_.style.setProperty("--livery-body",f.body),_.style.setProperty("--livery-skirt",f.skirt),_.style.setProperty("--livery-accent",f.accent)),M.append(_,fn("div","profile-livery-name",f.owned?f.name:"？？？")),f.equipped&&M.appendChild(fn("span","profile-equipped-tag","使用中")),!f.owned)M.appendChild(fn("div","profile-livery-condition",`🔒 ${f.condition}`)),M.setAttribute("aria-label",`未解锁涂装：${f.condition}`);else if(f.equipped)M.setAttribute("aria-label",`${f.name}：使用中`);else{const y=fn("button","profile-equip-btn","装备");y.type="button",y.dataset.livery=f.id,y.addEventListener("click",T=>{T.stopPropagation(),t(f.id)&&p()}),M.appendChild(y),M.setAttribute("aria-label",`${f.name}：已拥有`)}c.cards.appendChild(M)}}function d(m){c.badgeText.textContent=`已获得 ${m.badgeCount} / ${m.badges.length}`,c.badgeFill.style.width=`${m.badgeCount/Math.max(1,m.badges.length)*100}%`,c.badges.replaceChildren();for(const f of m.badgeGroups){const M=fn("h4","profile-badge-category",f.label);M.style.setProperty("--badge-color",f.color);const _=fn("div","profile-badge-row");for(const y of f.badges){const T=fn("div",`profile-badge ${y.unlocked?"is-unlocked":"is-locked"}`);T.dataset.badge=y.id,T.title=y.unlocked?y.name:`${y.name}：${y.condition}`,T.setAttribute("aria-label",y.unlocked?`${y.name}：已解锁`:`${y.name}：未解锁，${y.condition}`),i&&T.appendChild(i(y,{unlocked:y.unlocked})),_.appendChild(T)}c.badges.append(M,_)}}function h(m){c.unlocks.replaceChildren();for(const f of m.unlocks){const M=fn("div",`profile-unlock-card${f.unlocked?" is-unlocked":" is-locked"}`);M.dataset.unlock=f.id,M.appendChild(fn("span","profile-unlock-icon",f.icon));const _=fn("div","profile-unlock-text");_.appendChild(fn("strong","",f.name)),_.appendChild(fn("small","",f.unlocked?"已解锁":`🔒 ${f.condition}`)),M.appendChild(_),c.unlocks.appendChild(M)}}function p(){const m=e();return l=m,c.name.textContent=m.name,c.grade.textContent=m.grade??"—",c.grade.dataset.grade=m.grade??"none",c.best.textContent=m.bestScore==null?"—":String(m.bestScore),c.journeys.textContent=String(m.journeys),c.punctuality.textContent=k1(m.punctuality),c.liveryName.textContent=m.liveryName,n.style.setProperty("--profile-livery-color",m.liveryColor),u(m),d(m),h(m),(n.hidden?null:r?.())?.setLivery(m.livery,{animate:!1}),m}function g(){n.hidden=!1,p();const m=r?.();m&&(m.setLivery(l.livery,{animate:!1}),m.start()),s?.()}function x(){return n.hidden?!1:(n.hidden=!0,r?.()?.stop(),a?.(),!0)}return{open:g,close:x,render:p,isOpen:()=>!n.hidden,getLastData:()=>l}}const ki=Object.freeze({rotationMs:8e3,crossFadeMs:300,garageSweepMs:450,revealSweepMs:600,arrivalMs:2e3,arrivalFadeMs:250,reducedFadeMs:150,resultPushMs:3e3,unlockDurationMs:4e3,unlockDriveInMs:1e3,unlockTitleAtMs:3200}),ar=Object.freeze({orbitRadians:2*Math.PI/3,endAngleRadians:35*Math.PI/180,dimOpacity:.7,particleCount:30,particleRisePx:3.2,silhouetteColor:"#2A2230",highlightColor:"#FFFFFF",highlightBand:.9,groundReflectionOpacity:.15,driveInDistance:40}),V1=Object.freeze({scaleFrom:1,scaleTo:1.06,panFrom:0,panTo:1}),pd=Object.freeze({desktop:Object.freeze({width:240,height:135}),mobile:Object.freeze({width:160,height:90}),marginPx:8}),kp=11.5,W1=1.5;let Oi=null,wm=0;function X1(){if(Oi)return Oi;const n=document.createElement("canvas");return Oi=new j0({canvas:n,antialias:!0,alpha:!1,powerPreference:"low-power"}),Oi.outputColorSpace=Bt,Oi.toneMapping=Nd,Oi.toneMappingExposure=1.05,Oi.shadowMap.enabled=!1,wm+=1,Oi}function q1(){return{created:wm,contexts:Oi?1:0}}function Y1(n,e){const t=new Set;return n.traverse(i=>{if(i.isMesh)for(const r of Array.isArray(i.material)?i.material:[i.material]){if(!r||t.has(r))continue;t.add(r);const s=r.onBeforeCompile;r.onBeforeCompile=(a,o)=>{s?.call(r,a,o),Object.assign(a.uniforms,e),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uTramInv;
varying float vRevealZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vRevealZ = (uTramInv * modelMatrix * vec4(transformed, 1.0)).z;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSweepZ;
uniform float uSilhouette;
uniform float uBandOn;
uniform float uBand;
uniform vec3 uSilColor;
uniform vec3 uHiColor;
varying float vRevealZ;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
  if (uSilhouette > 0.5 && vRevealZ < uSweepZ) gl_FragColor.rgb = uSilColor;
  float revealBandDist = abs(vRevealZ - uSweepZ);
  if (uBandOn > 0.5 && revealBandDist < uBand) gl_FragColor.rgb = mix(gl_FragColor.rgb, uHiColor, 1.0 - revealBandDist / uBand);`)},r.customProgramCacheKey=()=>`livery-reveal-v1-${r.type}`,r.needsUpdate=!0}}),t}const $1=n=>1-(1-n)**3,j1=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,Ps=n=>Math.max(0,Math.min(1,n));function au(n){const e=wt[n]??wt.classic;return{body:new Re(e.body),skirt:new Re(e.skirt),accent:new Re(e.accent),door:new Re(e.id==="classic"?16777215:e.body)}}function hf({target:n,kind:e="garage",sourceLights:t=[],motion:i=!0}={}){const r=n?.getContext("2d"),s=new Yd;s.background=new Re(e==="unlock"?"#141019":"#29243A");const a=new mn(30,16/9,.5,200);for(const D of t){if(!(D.isHemisphereLight||D.isAmbientLight||D.isDirectionalLight))continue;const O=D.clone();O.castShadow=!1,O.isDirectionalLight&&(O.position.set(-18,22,16),O.target.position.set(0,0,0),s.add(O.target)),s.add(O)}const o=J0();Ka(o,"classic"),o.position.set(0,0,0);const c=new _n;c.add(o),s.add(c);const l={uTramInv:{value:new ft},uSweepZ:{value:-1e3},uSilhouette:{value:0},uBandOn:{value:0},uBand:{value:ar.highlightBand},uSilColor:{value:new Re(ar.silhouetteColor)},uHiColor:{value:new Re(ar.highlightColor)}},u=Y1(o,l),d=new ut(new na(60,40),new sd({color:e==="unlock"?2235436:3682372}));d.rotation.x=-Math.PI/2,d.position.y=-.02,s.add(d);const h=new Fn({color:16777215,transparent:!0,opacity:ar.groundReflectionOpacity,depthWrite:!1}),p=new ut(new vn(2.6,22.4),h);p.rotation.x=-Math.PI/2,p.position.y=.005,o.add(p);const g=new Fn({color:16769712,transparent:!0,opacity:e==="unlock"?.22:.1,blending:ro,depthWrite:!1}),x=new ut(new na(14,32),g);x.rotation.x=-Math.PI/2,x.position.y=.01,s.add(x);let m=null,f=!1,M=!1,_=0,y=0,T=e==="garage"?-.6:-.75,E=!1,C=0,L="classic",v=null,S=null,P=null,N=0,B=0,q=0,F=0,j=0;function ce(){if(!n)return!1;const D=n.getBoundingClientRect(),O=Math.min(window.devicePixelRatio||1,W1),U=Math.max(1,Math.round(D.width*O)),le=Math.max(1,Math.round(D.height*O));return!D.width||!D.height?!1:((U!==F||le!==j)&&(F=U,j=le,n.width=U,n.height=le),a.aspect=D.width/D.height,a.updateProjectionMatrix(),!0)}const Y={x:1.35,y0:0,y1:3.5,z:11.8},ae=[];for(const D of[-1.35,Y.x])for(const O of[Y.y0,Y.y1])for(const U of[-11.8,Y.z])ae.push(new G(D,O,U));const de=[];for(let D=0;D<12;D+=1){const O=D/12*Math.PI*2;for(const U of ae)de.push(U.clone().applyAxisAngle(new G(0,1,0),O))}const ve=new G,Pe=new G,Ne=new G,Be=new Map;function Ee(D){a.updateMatrixWorld(!0);let O=1/0,U=-1/0,le=1/0,ue=-1/0;for(const Ae of D)ve.copy(Ae).project(a),O=Math.min(O,ve.x),U=Math.max(U,ve.x),le=Math.min(le,ve.y),ue=Math.max(ue,ve.y);return{minX:O,maxX:U,minY:le,maxY:ue}}function $(D,O,U,le){a.position.set(Math.sin(D)*O,U,Math.cos(D)*O),a.lookAt(le)}function K(D,O,U,le){const ue=`${D.toFixed(3)}|${O}|${U}|${le?1:0}|${a.aspect.toFixed(3)}`,Ae=Be.get(ue);if(Ae)return Ae;const ye=le?de:ae,oe=Math.tan(kn.degToRad(a.fov/2)),fe=I=>{Pe.set(0,U,0);for(let H=0;H<3;H+=1){$(D,I,O,Pe);const J=Ee(ye),re=(J.minX+J.maxX)/2,ie=(J.minY+J.maxY)/2,pe=a.position.distanceTo(Pe);Ne.set(1,0,0).applyQuaternion(a.quaternion),Pe.addScaledVector(Ne,re*pe*oe*a.aspect),Pe.y+=ie*pe*oe}$(D,I,O,Pe);const ge=Ee(ye);return{ok:ge.minX>=-.88&&ge.maxX<=.88&&ge.minY>=-.82&&ge.maxY<=.82,target:Pe.clone()}};let Ue=8,Le=160,be=fe(Le);for(let I=0;I<18;I+=1){const ge=(Ue+Le)/2,H=fe(ge);H.ok?(Le=ge,be=H):Ue=ge}const ze={r:Le,target:be.target};return Be.size>400&&Be.clear(),Be.set(ue,ze),ze}function V(D,{y:O=4.2,lookY:U=1.4,spin:le=!1}={}){const ue=K(D,O,U,le);$(D,ue.r,O,ue.target)}function ne(D){const O=o.userData.liveryMaterials;O.body.color.copy(D.body),O.skirt.color.copy(D.skirt),O.accent.color.copy(D.accent),O.door.color.copy(D.door),h.color.copy(D.body)}function z(D,{animate:O=i,sweepMs:U=ki.garageSweepMs}={}){if(!wt[D])return!1;const le=au(L);if(v){const Ae=o.userData.liveryMaterials;le.body.copy(Ae.body.color),le.skirt.copy(Ae.skirt.color),le.accent.copy(Ae.accent.color),le.door.copy(Ae.door.color)}const ue=D!==L;return L=D,Ka(o,D),O&&ue?(ne(le),v={from:le,to:au(D),start:performance.now()},S={start:performance.now(),ms:U,silhouette:!1}):(v=null,h.color.copy(au(D).body)),!0}function Z(D){if(!v)return;const O=Ps((D-v.start)/ki.crossFadeMs),U={};for(const le of["body","skirt","accent","door"])U[le]=v.from[le].clone().lerp(v.to[le],O);ne(U),O>=1&&(v=null)}function me(D){if(!S){l.uBandOn.value=0,P||(l.uSilhouette.value=0);return}const O=Ps((D-S.start)/S.ms);l.uSweepZ.value=kn.lerp(kp,-kp,O),l.uBandOn.value=O<1?1:0,l.uSilhouette.value=S.silhouette?1:0,O>=1&&(S.silhouette&&(l.uSweepZ.value=-1e3),l.uSilhouette.value=0,S=null)}function se(D){const O=ar.particleCount,U=new Float32Array(O*3),le=[];for(let oe=0;oe<O;oe+=1){const fe=oe*.618034%1,Ue=(oe*.381966+.5)%1;le.push({x:(fe-.5)*3.2,z:(Ue-.5)*20,d:.35+oe*7%10/16}),U.set([le[oe].x,1,le[oe].z],oe*3)}const ue=new Ct;ue.setAttribute("position",new Nt(U,3));const Ae=new yc({color:new Re(xr[D]??xr.classic),size:.32,transparent:!0,opacity:0,blending:ro,depthWrite:!1}),ye=new rd(ue,Ae);return ye.name="unlock-particles",ye.userData.seeds=le,o.add(ye),ye}function xe(){m&&(m.parent?.remove(m),m.geometry.dispose(),m.material.dispose(),m=null)}function R(D,{onTitle:O}={}){z(D,{animate:!1});const U=o.userData.liveryMaterials;return P={id:D,start:performance.now(),revealed:!1,titled:!1,onTitle:O,decalTarget:wt[D]?.decalEmissiveIntensity??0,phase:"drive"},U.decal.emissiveIntensity=0,i?(l.uSilhouette.value=1,l.uSweepZ.value=1e3,o.position.z=-ar.driveInDistance):(l.uSilhouette.value=0,l.uSweepZ.value=-1e3,o.position.z=0,U.decal.emissiveIntensity=P.decalTarget,P.revealed=!0),f||Xe(),!0}function he(){P&&(P.start=performance.now()-ki.unlockDurationMs)}function Me(D){const O=P,U=ki,le=ar,ue=D-O.start,Ae=le.endAngleRadians;if(!i){V(Ae,{y:4,lookY:1.5}),O.titled||(O.titled=!0,O.phase="hold",O.onTitle?.());return}const ye=Ps(ue/U.unlockDriveInMs);o.position.z=-le.driveInDistance*(1-$1(ye));const oe=Ps((ue-U.unlockDriveInMs*.4)/(U.unlockTitleAtMs-U.unlockDriveInMs*.4));if(V(Ae-le.orbitRadians*(1-j1(oe)),{y:4,lookY:1.5}),ye>=1&&!O.revealed&&(O.revealed=!0,O.phase="reveal",S={start:D,ms:U.revealSweepMs,silhouette:!0},xe(),m=se(O.id),O.particleStart=D),O.revealed&&!S&&O.phase==="reveal"&&(O.phase="orbit"),O.revealed){const fe=Ps((D-(O.particleStart??D))/U.revealSweepMs);o.userData.liveryMaterials.decal.emissiveIntensity=O.decalTarget*fe}if(m){const fe=Ps((D-O.particleStart)/(U.unlockTitleAtMs-U.unlockDriveInMs)),Ue=m.geometry.attributes.position.array;m.userData.seeds.forEach((Le,be)=>{Ue[be*3]=Le.x,Ue[be*3+1]=.8+fe*le.particleRisePx*(.6+Le.d),Ue[be*3+2]=Le.z}),m.geometry.attributes.position.needsUpdate=!0,m.material.opacity=fe<.15?fe/.15:1-fe,fe>=1&&xe()}ue>=U.unlockTitleAtMs&&!O.titled&&(O.titled=!0,O.phase="hold",O.onTitle?.()),ue>=U.unlockDurationMs&&(o.position.z=0,V(Ae,{y:4,lookY:1.5}),S?.silhouette&&(S=null,l.uSilhouette.value=0,l.uSweepZ.value=-1e3,l.uBandOn.value=0),o.userData.liveryMaterials.decal.emissiveIntensity=O.decalTarget,xe(),O.phase="done")}function Fe(D=performance.now()){if(M||!r||!ce())return 0;const O=y?Math.min(100,D-y):0;y=D,P&&P.phase!=="done"?Me(D):P?V(ar.endAngleRadians,{y:4,lookY:1.5}):(i&&!E&&(T+=O/ki.rotationMs*Math.PI*2),c.rotation.y=T,V(.9,{y:e==="profile"?5.2:4.6,lookY:1.3,spin:!0})),Z(D),me(D),c.updateMatrixWorld(!0),l.uTramInv.value.copy(o.matrixWorld).invert();const U=X1();return U.setPixelRatio(1),U.setSize(F,j,!1),U.render(s,a),N=U.info.render.calls,B=Math.max(B,N),q+=1,r.drawImage(U.domElement,0,0,F,j),N}function _e(D){f&&(Fe(D),_=requestAnimationFrame(_e))}function Xe(){M||f||(f=!0,y=0,_=requestAnimationFrame(_e))}function Te(){f=!1,_&&cancelAnimationFrame(_),_=0}if(e==="profile"&&n){n.addEventListener("pointerdown",O=>{E=!0,C=O.clientX,n.setPointerCapture?.(O.pointerId)}),n.addEventListener("pointermove",O=>{E&&(T+=(O.clientX-C)/Math.max(1,n.clientWidth)*Math.PI*2,C=O.clientX,f||Fe())});const D=()=>{E=!1};n.addEventListener("pointerup",D),n.addEventListener("pointercancel",D)}function te(){return{kind:e,active:f,livery:L,angle:T,calls:N,maxCalls:B,frames:q,motion:i,fading:!!v,sweeping:!!S,silhouette:l.uSilhouette.value>.5,sweepZ:l.uSweepZ.value,particles:m?m.geometry.attributes.position.count:0,showcase:P?{id:P.id,phase:P.phase,revealed:P.revealed,titled:P.titled}:null,decalEmissive:o.userData.liveryMaterials.decal.emissiveIntensity,bodyColor:`#${o.userData.liveryMaterials.body.color.getHexString().toUpperCase()}`,patchedMaterials:u.size}}function A(){return o}function b(){Te(),M=!0,xe(),s.traverse(D=>{D.geometry?.dispose?.();for(const O of Array.isArray(D.material)?D.material:[D.material])O?.dispose?.()})}function k(){P=null,xe(),l.uSilhouette.value=0,l.uSweepZ.value=-1e3,l.uBandOn.value=0,S=null,o.position.z=0,Ka(o,L)}return{start:Xe,stop:Te,renderOnce:Fe,setLivery:z,startShowcase:R,finishShowcase:he,endShowcase:k,getState:te,getTram:A,dispose:b,resize:ce}}function K1({renderer:n,scene:e,tram:t,frameEl:i,mobile:r=!1,motion:s=!0,isKept:a,sceneryGroup:o,sceneryKeep:c=[],trackGroup:l=null}){const u=r?pd.mobile:pd.desktop,d=new mn(42,u.width/u.height,.5,260),h=new mr(u.width,u.height,{type:is,depthBuffer:!0});h.texture.name="arrival-preview-rt";const p=new Yd,g=new tf(-1,1,1,-1,0,1),x=new Fn({map:h.texture,depthTest:!1,depthWrite:!1,fog:!1}),m=new ut(new vn(2,2),x);m.frustumCulled=!1,p.add(m);let f=0,M=0,_=null,y=!1,T=0,E=0,C=0,L=0,v=0,S=0,P=0,N=0,B=1,q=0;const F=[],j=new Set(c);function ce(z){_=z,i&&(i.style.left=`${z.left}px`,i.style.top=`${z.top}px`,i.style.width=`${z.width}px`,i.style.height=`${z.height}px`)}function Y({now:z=performance.now(),rect:Z,durationMs:me=ki.arrivalMs}={}){if(f=z+me,M=z,y=!0,Z&&ce(Z),i){clearTimeout(N),i.hidden=!1,i.classList.remove("is-out","is-in"),i.classList.toggle("is-static",!s),i.offsetWidth,i.classList.add("is-in");const se=s?ki.arrivalFadeMs:ki.reducedFadeMs;N=setTimeout(()=>{i.classList.remove("is-in"),i.classList.add("is-out")},me-se)}return!0}function ae(z=performance.now()){return z<f}function de(){f=0,y=!1,clearTimeout(N),i&&(i.hidden=!0,i.classList.remove("is-in","is-out"))}function ve(z,Z){const me=t.position;d.position.set(me.x+Z*7.5,3.2,me.z+z*17),d.lookAt(me.x,1.6,me.z-z*2)}function Pe(){F.length=0;const z=Z=>{F.push([Z,Z.visible]),Z.visible=!1};for(const Z of e.children)Z!==t&&!a(Z)&&z(Z);if(o)for(const Z of o.children)j.has(Z.name)||z(Z);if(l){const Z=l.children.filter(xe=>xe.name?.startsWith("station-"));let me=null,se=1/0;for(const xe of Z){const R=Math.abs((xe.userData.z??xe.position.z)-t.position.z);R<se&&(se=R,me=xe)}for(const xe of Z)xe!==me&&z(xe)}F.push([t,t.visible]),t.visible=!0}function Ne(){for(let z=F.length-1;z>=0;z-=1)F[z][0].visible=F[z][1];F.length=0}function Be(z=performance.now()){return y&&ae(z)&&!!_}function Ee({direction:z=1,platformSide:Z=1}={}){ve(z,Z),Pe();const me=n.shadowMap.autoUpdate,se=n.getRenderTarget();return n.shadowMap.autoUpdate=!1,n.setRenderTarget(h),n.clear(!0,!0,!1),n.render(e,d),v=n.info.render.calls,n.setRenderTarget(se),n.shadowMap.autoUpdate=me,Ne(),y=!1,S+=1,T=0,E=v,C=v,L=Math.max(L,C),v}function $(z){const Z=h.texture,me=Math.max(1,f-M),xe=1-(1-(s?Math.min(1,Math.max(0,(z-M)/me)):0))**3,R=V1;B=R.scaleFrom+(R.scaleTo-R.scaleFrom)*xe;const he=1/B,Me=1-he,Fe=R.panFrom+(R.panTo-R.panFrom)*xe;q=Me*Fe,Z.repeat.set(he,he),Z.offset.set(q,Me*.5)}function K(z,{now:Z=performance.now()}={}){if(T=z,!ae(Z)||!_||y)return f&&!ae(Z)&&de(),E=0,C=z,0;const me=new At;n.getViewport(me);const se=n.autoClear,xe=n.shadowMap.autoUpdate,he=(n.domElement.clientHeight||window.innerHeight)-_.top-_.height;return n.shadowMap.autoUpdate=!1,n.setScissorTest(!0),n.setScissor(_.left,he,_.width,_.height),n.setViewport(_.left,he,_.width,_.height),n.autoClear=!1,$(Z),n.render(p,g),E=n.info.render.calls,n.autoClear=se,n.setScissorTest(!1),n.setViewport(me),n.shadowMap.autoUpdate=xe,P+=1,C=T+E,L=Math.max(L,C),E}function V(z=performance.now()){const Z=ae(z);return{miniActive:Z,main:T,mini:Z?E:0,total:Z?C:T,captureCalls:v,captures:S,blits:P,maxTotal:L,rect:_?{..._}:null,size:{...u},rtSize:{width:h.width,height:h.height},shownAt:M,pendingCapture:y,kenBurns:{motion:s,scale:B,offsetU:h.texture.offset.x,offsetV:h.texture.offset.y,repeat:h.texture.repeat.x}}}function ne(){L=0,S=0,P=0}return{trigger:Y,isActive:ae,stopNow:de,needsCaptureNow:Be,capture:Ee,renderAfterMain:K,getState:V,resetStats:ne,place:ce,size:u}}const wn=Object.freeze({positive:"#3CB371",star:"#FFC94A",satisfaction:"#9A6BE0",negative:"#E0524A",outline:"rgba(0,0,0,.45)"}),Ys=Object.freeze({risePx:40,riseMs:400,holdMs:900,totalMs:1300,fadeMs:200,gapPx:6,maxVisible:3,reducedFadeMs:150,stopSummaryMs:1500,amountFontPx:22,sourceFontPx:14,mobileSourceFontPx:12,stampDetailFontPx:14}),_r=Object.freeze({accuracy:Object.freeze({label:"精准对位",short:"对位",color:wn.positive,group:"base",icon:"◎"}),punctual:Object.freeze({label:"准点到站",short:"准点",color:wn.positive,group:"base",icon:"⏱"}),early:Object.freeze({label:"预计早到",short:"准点",color:wn.positive,group:"base",icon:"⏱"}),late:Object.freeze({label:"晚点",short:"晚点",color:wn.negative,group:"base",icon:"⏱"}),smoothStop:Object.freeze({label:"平稳停车",short:"平稳",color:wn.positive,group:"base",icon:"〰"}),approach:Object.freeze({label:"进站速度",short:"进站",color:wn.positive,group:"base",icon:"➜"}),passengers:Object.freeze({label:"上下客",short:"上下客",color:wn.positive,group:"base",icon:"👥"}),combo:Object.freeze({label:"连击加成",short:"连击",color:wn.star,group:"stars",icon:"★"}),weatherSnow:Object.freeze({label:"雪天准点",short:"雪天",color:wn.star,group:"stars",icon:"❄"}),weatherOther:Object.freeze({label:"天气加成",short:"天气",color:wn.star,group:"stars",icon:"☂"}),satisfaction:Object.freeze({label:"乘客满意",short:"满意",color:wn.satisfaction,group:"stars",icon:"☺"}),harshBrake:Object.freeze({label:"急刹车",short:"急刹",color:wn.negative,group:"events",icon:"!"}),overspeed:Object.freeze({label:"超速",short:"超速",color:wn.negative,group:"events",icon:"!"})}),Z1=Object.freeze(Object.keys(_r)),J1=20,Q1=new Set(["snow","heavysnow"]),$i=1e-6,vi=n=>Number.isFinite(Number(n))?Number(n):0,hi=n=>Math.max(0,vi(n));function $r(n){const e=Math.round(vi(n)*10)/10;return Number.isInteger(e)?String(e):e.toFixed(1)}function eT(n){const e=vi(n);return e<0?"early":e<=ff?"punctual":"late"}function nl(n={}){const e=[],t=[];if(!n||n.missed)return{sources:e,events:t,total:0,expectedTotal:vi(n?.total),valid:vi(n?.total)===0};const i=(a,o,c)=>{o>$i&&e.push({id:a,points:o,stamp:c})};i("accuracy",hi(n.accuracy),"accuracy"),i(eT(n.arrivalError),hi(n.punctuality),"punctuality"),i("smoothStop",hi(n.smoothness??n.smoothnessPoints),"smoothness"),i("approach",hi(n.approachSpeedPoints),"smoothness"),i("passengers",hi(n.passengers),"passengers"),hi(n.smoothness??n.smoothnessPoints)<=$i&&(n.emergencyUsed||n.roughDriving||vi(n.maxDecelStep)>0)&&t.push({id:"harshBrake",stamp:"smoothness"}),n.approachSpeedPoints!=null&&hi(n.approachSpeedPoints)<J1-$i&&t.push({id:"overspeed",stamp:"smoothness"});const r=e.reduce((a,o)=>a+o.points,0),s=vi(n.total);return{sources:e,events:t,total:r,expectedTotal:s,valid:Math.abs(r-s)<1e-6}}function tT({rewardStarsRaw:n=0,weatherMultiplier:e=1,satisfactionMultiplier:t=1,finalRewardStars:i=null,weather:r="clear"}={}){const s=hi(n),a=hi(e),o=hi(t),c=s*a,l=c-s,u=c*o-c,d=[];s>$i&&d.push({id:"combo",amount:s}),Math.abs(l)>$i&&d.push({id:Q1.has(r)?"weatherSnow":"weatherOther",amount:l}),Math.abs(u)>$i&&d.push({id:"satisfaction",amount:u});const h=c*o;return{sources:d,raw:s,exact:h,total:i==null?Math.round(h):vi(i),weatherMultiplier:a,satisfactionMultiplier:o}}function nT(n=[],e=[]){const t={base:new Map,stars:new Map,events:new Map},i=(a,o)=>{const c=_r[a];if(!c)return;const l=t[c.group],u=l.get(a)??{id:a,label:c.label,color:c.color,icon:c.icon,group:c.group,count:0,total:0};u.count+=1,u.total+=o,l.set(a,u)};for(const a of n){for(const o of a.sources??[])i(o.id,o.points);for(const o of a.events??[])i(o.id,0)}for(const a of e)i(a.id,a.amount);const r=a=>Z1.filter(o=>a.has(o)).map(o=>a.get(o)),s=r(t.base);return{base:s,stars:r(t.stars),events:r(t.events),baseTotal:s.reduce((a,o)=>a+o.total,0)}}function iT(n,{satisfactionPositive:e=!1}={}){const{sources:t,total:i}=nl(n),r=[];for(const a of t){if(a.id==="late")continue;const o=_r[a.id].short;r.includes(o)||r.push(o)}return e&&r.push(_r.satisfaction.short),{text:`本站 +${$r(i)}${r.length?` · ${r.join(" / ")}`:""}`,total:i,shorts:r}}function rT(n,e=0){const t=_r[n];if(!t)return null;const i=vi(e);let r="";return t.group!=="events"&&(i>$i?r=`+${$r(i)}`:i<-$i&&(r=`−${$r(-i)}`)),{id:n,label:t.label,color:t.color,group:t.group,amount:i,amountText:r}}function sT(n,e){const t=_r[n];return t?t.group==="events"?!0:Math.abs(vi(e))>$i:!1}const pf=16,mf=.8,il=1.5,gf=.04,xf=3.5,aT=Object.freeze({accel:mf,brake:il,emergency:xf,coast:gf,maxSpeed:pf}),Am=3/3.6,oT=.001,ac=1.5,Gp=2,cT=2,lT=60,Cm=2*Math.PI*50,md=Cm*(240/360),Hp=document.getElementById("speed"),Vp=document.getElementById("next-dist"),Wp=document.getElementById("next-name"),Xp=document.getElementById("current-name"),qp=document.getElementById("route-next"),Vr=document.getElementById("speedo-arc"),Yp=document.getElementById("hud-progress"),Cc=document.getElementById("btn-doors"),$p=document.querySelector(".hud-arrow"),Ur=document.querySelector("#stop-hint"),Fi=document.getElementById("door-status"),jp=document.querySelector("#punctuality"),Kp=document.querySelector("#total-score"),Ls=document.getElementById("stop-bar-marker"),tn=document.querySelector("#result-panel"),Rc=document.querySelector("#result-score"),mi=document.getElementById("result-stars"),ra=document.getElementById("result-table-body"),Pc=document.getElementById("result-passengers"),Zp=document.querySelector("#btn-restart"),sa=document.getElementById("btn-camera"),aa=document.getElementById("turnback-panel"),Jp=document.getElementById("btn-turnback"),uT=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,vt=_1(window.location.search,uT),Lc=v1(window.location.search);document.documentElement.dataset.fx=vt?"1":"0";const ji=g1(),ui=F1(),bi=ui.getPlayerId();new URLSearchParams(window.location.search).get("resetProgress")==="1"&&(a1(),ji.reset(),$E(),ui.clearProgress(bi));const os=new URLSearchParams(window.location.search).get("unlockAll")==="1",gn=pm();function wi(n=gn){return mm(ji.getState(),n,{unlockAll:os})}let go=ui.loadProgress(bi,wi());const _f=new URLSearchParams(window.location.search).get("arrivalCam");let Qr=_f==="0"?!1:go.arrivalCam;function jr(){return go=ui.loadProgress(bi,wi()),go}const Cn=M1({toastRoot:document.getElementById("event-toast-layer"),vignetteRoot:document.getElementById("emergency-vignette"),motion:vt});function pc(n,e){if(!n||!vt)return;n.classList.remove(e),n.offsetWidth,n.classList.add(e);const t=()=>{n.classList.remove(e),n.removeEventListener("animationend",t)};n.addEventListener("animationend",t)}const gd=vE(),rl=ME(),vf=bE(),Rm=yE();let Ic=0,Qa=0,xo=0,Qp=0,Ns=null,ka=1/0;const dT=600,fT=500,Ot={from:0,to:0,start:0,shown:0},mc=document.querySelector(".hud-score"),oa=document.getElementById("hud");function Sf(){if(!oa)return;const n=Math.round(oa.getBoundingClientRect().bottom);document.documentElement.style.setProperty("--hud-bottom",`${n}px`)}oa&&"ResizeObserver"in window&&new ResizeObserver(Sf).observe(oa);window.addEventListener("resize",Sf);Sf();let ou="",e0=null,cu="";Vr&&(Vr.style.strokeDasharray=`${md} ${Cm}`,Vr.style.strokeDashoffset=String(md));const di=window.matchMedia("(max-width: 650px)").matches,Pm=di?1.5:2,t0=di?1024:2048,Kt=new j0({antialias:!0});Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,Pm));Kt.setSize(window.innerWidth,window.innerHeight);Kt.outputColorSpace=Bt;Kt.toneMapping=Nd;Kt.toneMappingExposure=1.05;Kt.shadowMap.enabled=!0;Kt.shadowMap.type=M0;document.body.prepend(Kt.domElement);const Yn=new Yd,It=new mn(55,window.innerWidth/window.innerHeight,.1,1200);Yn.add(It);function hT(){const n={topColor:{value:new Re("#5c3a62")},horizonColor:{value:new Re("#f0a070")},bottomColor:{value:new Re("#e08a62")}},e=new Ti({uniforms:n,side:ln,fog:!1,depthWrite:!1,vertexShader:`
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
    `}),t=new ut(new bo(600,24,16),e);return t.name="dusk-sky",t}function pT(){const n=new _n;n.name="lights";const e=new e_(16762016,4016696,.55);n.add(e);const t=new i_(16770252,.28);n.add(t);const i=new Sh(16765600,1.35);i.position.set(-70,28,40),i.castShadow=!0,i.shadow.mapSize.set(t0,t0),i.shadow.camera.near=10,i.shadow.camera.far=260,i.shadow.camera.left=-80,i.shadow.camera.right=80,i.shadow.camera.top=80,i.shadow.camera.bottom=-80,i.shadow.bias=-4e-4,i.shadow.normalBias=.04,n.add(i),n.add(i.target);const r=new Sh(11832016,.25);return r.position.set(40,16,-30),n.add(r),{group:n,sun:i}}const yo=hT();Yn.add(yo);const{group:ga,sun:n0}=pT();Yn.add(ga);const Dc=hy();Yn.add(Dc);const xd=Dc.userData.signMaterials??[],Gn=zy({renderer:Kt,mobile:di});Yn.add(Gn.group);const je=J0();je.position.set(0,0,Ec);Yn.add(je);const si=ky({accelButton:document.getElementById("btn-accel"),brakeButton:document.getElementById("btn-brake"),emergencyButton:document.getElementById("btn-emergency"),doorButton:Cc,resetButton:document.getElementById("btn-reset"),weatherButton:document.getElementById("btn-weather")}),Lm=Object.freeze([0,58,124,191]),mT=Object.freeze([0,62,128,191]),vr=new URLSearchParams(window.location.search),_d=vr.get("weather"),Nc=wi();let cs=lm.includes(_d)&&Nc.isUnlocked(`weather:${_d}`);const lu=vr.get("time"),uu=vr.get("livery");let xn=wc.includes(lu)&&Nc.isUnlocked(`time:${lu}`)?lu:"dusk";const du=os?"classic":go.equippedLivery;let Dn=od.includes(uu)&&Nc.isUnlocked(`livery:${uu}`)?uu:od.includes(du)&&Nc.isUnlocked(`livery:${du}`)?du:"classic";Ka(je,Dn);Q0(je,xn);Gn.setTime(xn);document.body.dataset.time=xn;let _o=vr.get("departHold")!=="0";const Mf=vr.get("doorSound")!=="0"&&vr.get("sound")!=="0";let ci=Sn.map((n,e)=>({...n,scheduledArrival:Lm[e]})),st=nf(ci,{departureHold:_o});const qt=Yy(20261128),Pn=cE({scene:Yn,stations:Sn,mobile:di}),xa=(Sn.length-1)*2*100;let Dt="closed",Yt=0,ca=1,Bn=0,Wn=!1,vo=!1,eo=null,Nn=1,Sr="outbound",Si=null,bf=null,Xn=!1;const ct=_E({camera:It,tram:je,mobile:di}),gT=Object.freeze(["park-ground","street-pavement-left","street-pavement-right","grass-trackbed"]),xT=document.getElementById("arrival-preview"),yi=K1({renderer:Kt,scene:Yn,tram:je,frameEl:xT,mobile:di,motion:vt,isKept:n=>n===yo||n===ga||n===Dc||n===Gn.group,sceneryGroup:Gn.group,sceneryKeep:gT,trackGroup:Dc});let vd="";function _T(){const e=window.innerWidth,t=window.innerHeight,{width:i,height:r}=t<500?pd.mobile:yi.size,s=T=>{if(!T||T.hidden)return null;const E=T.getBoundingClientRect();return E.width>0&&E.height>0?E:null},a=T=>[...document.querySelectorAll(T)].map(s).filter(Boolean),o=a(".hud-panel, #weather-panel, #driving-guide, #profile-entry, #touch-controls button"),c=a(".stop-rating-row, .event-toast"),l=s(document.querySelector("#hud-speed .hud-score"))??s(document.getElementById("hud-speed")),u=s(document.getElementById("weather-panel")),d=s(document.getElementById("hud-approach")),h=e-8-i,p=[];l&&p.push({left:h,top:l.bottom+8}),u&&p.push({left:h,top:u.bottom+8});const g=o.filter(T=>T.right>h&&T.top<t*.5).reduce((T,E)=>Math.max(T,E.bottom),0);g&&p.push({left:h,top:g+8});const x=Math.min(u?.left??e,l?.left??e);p.push({left:x-8-i,top:(d?.bottom??0)+8}),p.push({left:h,top:8});const m=T=>E=>T.some(C=>!(E.left+i<=C.left||E.left>=C.right||E.top+r<=C.top||E.top>=C.bottom)),f=m(o),M=m(c),_=T=>T.left>=0&&T.top>=0&&T.top+r<=t-8,y=p.find(T=>_(T)&&!f(T)&&!M(T))??p.find(T=>_(T)&&!f(T))??p.find(_)??p[0];return{left:Math.round(y.left),top:Math.round(y.top),width:i,height:r}}function Im(n){return Qr?yi.trigger({rect:_T(),...n?{durationMs:n}:{}}):!1}let gi=null;const i0=new G,r0=new G,s0=new G;function Sd(){const n=je.position,e=Nn;gi={start:performance.now(),from:new G(n.x+8.5,3.6,n.z+e*19),to:new G(n.x+6.2,2.7,n.z+e*12.5),look:new G(n.x,1.7,n.z-e*1.5)},tn?.classList.add("has-exterior"),Dm()}function Dm(){if(!gi)return;const e=1-(1-(vt?Math.min(1,(performance.now()-gi.start)/ki.resultPushMs):1))**2;i0.copy(gi.from),r0.copy(gi.to),It.position.lerpVectors(i0,r0,e),s0.copy(gi.look),It.lookAt(s0),je.visible=!0,It.visible=!1,yo.position.set(It.position.x,0,It.position.z)}function vT(){gi&&(gi=null,It.visible=!0,ct.setMode(ct.getMode()),tn?.classList.remove("has-exterior"))}const zt=P1();let hr=0,Md=!1,Us=ia;const La=document.getElementById("satisfaction-meter"),a0=document.getElementById("satisfaction-face"),fu=document.getElementById("satisfaction-fill"),to=document.getElementById("result-satisfaction"),sl=N1({root:document.getElementById("passenger-bubbles"),motion:vt,maxActive:ym}),Or=new G;function ST(n){return n>=90?"😄":n>=70?"🙂":n>=40?"😐":"😣"}function MT(n){return n<40?"low":n<70?"medium":n<90?"good":"excellent"}function Uc(){const n=Math.round(zt.getValue());n===Us&&La?.getAttribute("aria-valuenow")===String(n)||(fu&&(fu.style.width=`${n}%`,fu.dataset.level=MT(n)),a0&&(a0.textContent=ST(n)),La&&(La.setAttribute("aria-valuenow",String(n)),La.title=`乘客满意度 ${n}%`,n!==Us&&Us>=0&&pc(La,n>Us?"is-increasing":"is-decreasing")),Us=n)}function Nm(n){const e=typeof n?.get=="function"?n.get():n;if(!e)return null;if(e.screen)return{x:e.screen[0],y:e.screen[1]};if(Or.set(e.x,e.y,e.z),It.position.distanceTo(Or)>I1||(Or.project(It),Or.z<-1||Or.z>1))return null;const t=(Or.x*.5+.5)*window.innerWidth,i=(-Or.y*.5+.5)*window.innerHeight;return bT(t,i)?{x:t,y:i}:null}let o0=[],c0=-1;function bT(n,e){const t=window.innerWidth,i=window.innerHeight;if(n<20||n>t-20||e<36||e>i*.7)return!1;const r=performance.now();return r-c0>500&&(c0=r,o0=[...document.querySelectorAll("#touch-controls button")].filter(s=>s.offsetParent).map(s=>s.getBoundingClientRect())),!o0.some(s=>n+18>s.left&&n-18<s.right&&e>s.top&&e-34<s.bottom)}function Um(n){return Array.from({length:n},(e,t)=>({get(){if(ct.getMode()==="cab"){const r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hud-bottom"))||120,s=window.innerWidth,a=di?36:46,o=s*(di?.3:.4)-(n-1)*a/2,c=Math.min(r+(di?120:70),window.innerHeight*.33);return{screen:[o+t*a,c]}}const i=((t+.5)/n-.5)*(hn*.7);return{x:je.position.x,y:3.25,z:je.position.z+i}}}))}function yT(n){const e=Pn.getStationPassengerAnchors(void 0,6).filter(t=>Nm(t));if(e.length===0)return Um(n);for(let t=e.length-1;t>0;t-=1){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e.slice(0,n)}function Gi(n,e,t){const i=e==="cabin"?Um(t):yT(t);return sl.triggerGroup(n,i,t,hr)}function bd(){sl.update(Nm,hr)}function ET(n){if(!n||n.missed)return;const e=hr;n.unfinishedPassengers>0&&(zt.apply("trappedPassenger",{now:e}),Gi("angry","platform",Math.min(3,n.unfinishedPassengers))),n.lateOpenPenalty>0&&(zt.apply("lateDoor",{now:e}),Gi("unhappy","cabin",2));const t=as(n);n.error<=1&&n.smoothness>=10&&!n.emergencyUsed?(zt.apply("smoothStop",{now:e}),Gi(Math.random()<.5?"happy":"like","platform",3)):t.badges.some(r=>r.level==="fair")&&(zt.apply("averageStop",{now:e}),Gi("neutral","platform",2)),Math.abs(n.arrivalError??1/0)<=10?(zt.apply("punctual",{now:e}),Gi("like","platform",2)):(n.arrivalError??0)>30&&zt.apply("late",{now:e})}function TT(n){let e=1/0;for(const t of Sn)e=Math.min(e,Math.abs(n-t.z));return e}function wT(){zt.reset(),Md=!1,sl.clear(),Us=-1,Uc()}const lt=XE({scene:Yn,sky:yo,lights:ga,mobile:di,initial:cs?_d:"clear",wipeMaskMap:ct.getWipeMaskMap(),wipeFreshUniform:ct.getWipeFreshUniform(),isCabMode:()=>ct.getMode()==="cab",getWipeScreenTransform:()=>ct.updateWipeScreenTransform(),initialTime:xn});cs||lt.randomize();ig(lt.getState().type);Gn.setWeather(lt.getState().type);st.setWeather(lt.getState().type);Pn.setWeather(lt.getState().type);ll();const l0=document.getElementById("weather-icon"),u0=document.getElementById("weather-label"),hu=document.getElementById("weather-hint");let qe=0,zn="",Hi=0,Xi=!1,al=0,Oc=!1,Mr=null,la=null;const Om=new s_;let d0=0;const AT=1e3/30;function or(n,e=!1){Yt=kn.clamp(n,0,1),je.userData.setDoorAnimation?.(Yt,ca,e)}function yf(){if(!Mf||eo)return;const n=window.AudioContext||window.webkitAudioContext;if(n)try{eo=new n}catch{eo=null}}function CT(){if(!Mf||!eo)return;const n=eo;n.state==="suspended"&&n.resume().catch(()=>{});try{const e=n.createOscillator(),t=n.createGain();e.type="sine",e.frequency.value=880,t.gain.setValueAtTime(1e-4,n.currentTime),t.gain.exponentialRampToValueAtTime(.12,n.currentTime+.025),t.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+.18),e.connect(t),t.connect(n.destination),e.start(),e.stop(n.currentTime+.2)}catch{}}function RT(){if(Dt!=="open"||!st.canCloseDoors()){Bn=0,Wn=!1;return}const n=qt.getState(),e=n.remainingAlighting+n.remainingBoarding,t=qt.finishStop(),i=st.closeDoors(t.score,{unfinishedCount:e});if(!i.success){An(i.reason??"现在还不能关门。");return}al+=(t.boarded??0)+(t.alighted??0),Dt="closing",Wn=!1,Bn=0,Yt=1;const r=i.result;!r.missed&&Number.isFinite(r.arrivalError)&&ui.recordPunctuality(Math.abs(r.arrivalError)<=ff,bi),r.unfinishedPassengers>0&&r.passengerPenalty>0&&Cn.pushToast({kind:"danger",title:`夹到乘客 -${r.passengerPenalty}`,subtitle:`${r.unfinishedPassengers} 人未完成上下客`,sticky:!0}),r.lateOpenPenalty>0&&Cn.pushToast({kind:"danger",title:`开门晚 -${r.lateOpenPenalty}`,subtitle:"停稳后 8 秒内开门",sticky:!0});const s=zt.getValue();ET(r),Xm(r,{satisfactionPositive:zt.getValue()>s}),wf(),e>0?(Fi?.classList.add("is-violation"),An(`有乘客未上完：${e} 人未完成 · 上下客 ${r.passengers}/10 分`,5)):r.lateOpenPenalty>0?An(`开门过晚 · 上下客扣 ${r.lateOpenPenalty} 分`,5):An(`${r.stationName}：乘客交换完成 · 上下客 10/10 分`,5),i.summary.completed&&(vo=!0)}function gc(n){let e=Math.max(0,n),t=0;for(;e>0&&t<8;){if(t+=1,Bn>0){Wn=!0;const i=Math.floor(performance.now()/(1e3/(cT*2)))%2===0;if(or(1,i),e<Bn){Bn-=e,e=0;break}e-=Bn,Bn=0,RT();continue}if(Dt==="opening"){const i=(1-Yt)*ac;if(e<i){Yt+=e/ac,or(Yt),e=0;break}e-=i,Yt=1,Dt="open",or(1);continue}if(Dt==="closing"){const i=Yt*ac;if(e<i){Yt=Math.max(0,Yt-e/ac),or(Yt),e=0;break}e-=i,Yt=0,Dt="closed",Wn=!1,or(0),vo&&(vo=!1,ug());break}break}}function PT(n){const e=performance.now();if(n!==Ot.to&&(!vt||n<Ot.to?(Ot.from=n,Ot.to=n,Ot.start=0):(Ot.from=Ot.shown,Ot.to=n,Ot.start=e+fT)),!Ot.start)return Ot.shown=n,mc?.classList.remove("score-rolling"),n;const t=(e-Ot.start)/dT;if(t>=1)return Ot.start=0,Ot.shown=n,mc?.classList.remove("score-rolling"),n;const i=t<=0?0:1-(1-t)**3;return Ot.shown=Ot.from+(Ot.to-Ot.from)*i,mc?.classList.toggle("score-rolling",t>0),Math.round(Ot.shown)}function Fm(n,e){if(n>0){const s=(qe-Ic)/n;Qa+=(s-Qa)*Math.min(1,n*12)}Ic=qe,gd.setTarget(EE(Qa));const t=gd.update(n,vt),i=rl.update(n,je.position.z,qe,vt),r=vf.update(n,e,vt);r.triggered&&Cn.flashVignette(),ct.setMotionOffset({z:t,y:i,shakeX:r.x,shakeY:r.y})}function Bm(n){if(xd.length===0)return;Qp+=n;const e=st.getState(je.position.z,qe),t=e.doorsOpen||Dt!=="closed",i=ci[e.targetIndex];t&&i?(Ns=i.z,ka=0):Ns!=null&&(ka+=n,ka>=1&&(Ns=null));for(const r of xd){let s=0;Ns!=null&&r.z===Ns?s=Kh({doorsOpen:t,sinceDeparture:ka}):!e.completed&&!Xn&&i&&r.z===i.z&&(s=Kh({distance:e.distance,stopped:qe<.1,time:Qp,motion:vt})),Math.abs(r.material.emissiveIntensity-s)>.001&&(r.material.emissiveIntensity=s)}}function pu(){const n=rf(qt.getState().onboard),e=ng();return{...n,accel:mf*n.accelerationFactor,brakeDecel:il*e*n.brakeFactor,emergencyDecel:xf*e*n.emergencyFactor,coast:gf*n.coastFactor}}const mu=document.getElementById("load-meter"),f0=document.getElementById("load-value"),h0=document.getElementById("load-fill");let yd="";function LT(n){if(!mu)return;const e=`${n.onboard}|${n.heavy}`;e!==yd&&(yd=e,f0&&(f0.innerHTML=`<span id="passengers">${n.onboard}</span> / ${n.capacity}`),h0&&(h0.style.transform=`scaleX(${n.loadRatio.toFixed(3)})`),mu.classList.toggle("is-heavy",n.heavy),mu.title=n.heavy?`载客 ${Math.round(n.loadRatio*100)}% · 制动距离变长`:`载客 ${Math.round(n.loadRatio*100)}%`)}const Hr=document.getElementById("stop-rating-layer"),Bs=n1(),Ga=250,Fc=new Set,Wr=[];function zm(n){Wr.push(n),Wr.length>200&&Wr.splice(0,Wr.length-200)}let $s=null,Ef=0;const IT={accuracy:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" class="fill"/></svg>',punctuality:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',smoothness:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9c3-2 6 2 9 0s6-2 9 0"/><path d="M3 15h18"/></svg>'};function km(){if(!Lc||$s)return;const n=window.AudioContext||window.webkitAudioContext;if(n)try{$s=new n}catch{$s=null}}window.addEventListener("pointerdown",km,{once:!0});window.addEventListener("keydown",km,{once:!0});function DT(n){const e=i1[n],t={level:n,notes:e?.notes??[],played:!1};if(zm({type:"sound",...t}),!Lc||!$s||!e||e.notes.length===0)return t;try{const i=$s,r=i.currentTime+.01;e.notes.forEach((s,a)=>{const o=i.createOscillator(),c=i.createGain(),l=r+a*e.gap;o.type="sine",o.frequency.value=s,c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(e.gain,l+.012),c.gain.exponentialRampToValueAtTime(5e-4,l+.22),o.connect(c).connect(i.destination),o.start(l),o.stop(l+.24)}),Wr[Wr.length-1].played=!0}catch{}return t}function Gm(){Fc.forEach(n=>clearTimeout(n)),Fc.clear()}function Ia(n,e){const t=setTimeout(()=>{Fc.delete(t),n()},e);return Fc.add(t),t}const zs=document.getElementById("score-source-layer"),Ed=new Map,Ha=[];let pr=[];function Td(n){const e=Ed.get(n);e&&clearTimeout(e),Ed.delete(n),n.el?.remove(),pr=pr.filter(t=>t!==n)}function Va(n,e=0){if(!zs||!sT(n,e))return null;const t=rT(n,e);if(!t)return null;for(;pr.length>=Ys.maxVisible;)Td(pr[0]);const i=document.createElement("div");if(i.className=`score-source-item score-source-item--${t.group}`,i.dataset.source=t.id,i.style.setProperty("--source-color",t.color),i.style.setProperty("--source-life",`${Ys.totalMs}ms`),t.amountText){const a=document.createElement("span");a.className="score-source-amount",a.textContent=t.amountText,i.appendChild(a)}const r=document.createElement("span");r.className="score-source-label",r.textContent=t.label,i.appendChild(r),i.classList.add(vt?"is-rising":"is-static"),zs.appendChild(i),NT();const s={...t,el:i,at:performance.now()};return pr.push(s),Ed.set(s,setTimeout(()=>Td(s),Ys.totalMs)),Ha.push({id:t.id,label:t.label,color:t.color,amount:t.amount,text:t.amountText}),Ha.length>60&&Ha.splice(0,Ha.length-60),s}function NT(){if(!zs)return;zs.style.bottom="";const n=document.getElementById("weather-hud");if(!n||n.hidden)return;const e=zs.getBoundingClientRect(),t=n.getBoundingClientRect();!(e.right<=t.left||e.left>=t.right||e.bottom<=t.top||e.top>=t.bottom)&&t.height>0&&(zs.style.bottom=`${Math.round(window.innerHeight-t.top+Ys.gapPx)}px`)}function Hm(){for(const n of[...pr])Td(n)}function UT(){return{count:pr.length,max:Ys.maxVisible,visible:pr.map(n=>({id:n.id,label:n.label,color:n.color,text:n.amountText})),log:Ha.slice(-20)}}function OT(n,e,t=null,i={}){if(!Hr)return;Gm(),Hr.replaceChildren(),Hr.dataset.motion=vt?"1":"0";const r=document.createElement("div");r.className="stop-rating-row";const s=t?nl(t):{sources:[],events:[]},a=c=>s.sources.filter(l=>l.stamp===c),o=c=>s.events.filter(l=>l.stamp===c);if(n.badges.forEach((c,l)=>{const u=document.createElement("div");u.className=`rating-stamp rating-stamp--${c.level}`,u.dataset.rating=c.id,u.dataset.level=c.level,u.innerHTML=`<span class="rating-disc">${IT[c.id]}</span><span class="rating-name">${c.label}</span><span class="rating-label">${dd[c.level]}</span>`;const d=a(c.id);if(t&&d.length){const h=document.createElement("span");h.className="rating-source-detail";for(const p of d){const g=document.createElement("span");g.className="rating-source-line",g.dataset.source=p.id,g.style.color=_r[p.id].color,g.innerHTML=`<span class="rating-source-name">${_r[p.id].label}</span> <span class="rating-source-pts">+${$r(p.points)}</span>`,h.appendChild(g)}u.appendChild(h)}r.appendChild(u),Ia(()=>{u.classList.add("is-shown"),DT(c.level);for(const h of d)Va(h.id,h.points);for(const h of o(c.id))Va(h.id)},l*Ga)}),t){let c=n.badges.length;for(const l of a("passengers"))Ia(()=>Va(l.id,l.points),c*Ga),c+=1;(t.comboStars??0)>0&&Ia(()=>Va("combo",t.comboStars),c*Ga)}if(e.count>=2){const c=document.createElement("div");c.className="rating-combo-tag",c.textContent=`🔥×${e.count}`,r.appendChild(c),Ia(()=>c.classList.add("is-shown"),Ga*3)}else if(e.broke){const c=document.createElement("div");c.className="rating-combo-tag is-breaking";for(let l=0;l<6;l+=1){const u=document.createElement("span");u.className="rating-shard",u.style.setProperty("--i",String(l)),u.textContent=l===0?"🔥":"",c.appendChild(u)}r.appendChild(c)}if(Ef=e.count,Hr.appendChild(r),t){const c=iT(t,{satisfactionPositive:!!i.satisfactionPositive}),l=document.createElement("div");l.className="stop-summary-line",l.textContent=c.text,r.appendChild(l),Vm=c.text,Ia(()=>l.classList.add("is-gone"),Ys.stopSummaryMs)}Hr.hidden=!1}let Vm="";function Wm(){Hr&&Hr.replaceChildren()}function Xm(n,e={}){const t=as(n),i=Bs.register(t.allPerfect),r=r1(n,t,i.count);return zm({type:"stop",station:n.stationName,levels:t.badges.map(s=>s.level),points:t.badges.map(s=>s.points),allPerfect:t.allPerfect,combo:i.count,broke:i.broke,toast:r.title}),Cn.pushToast({...r,sticky:!0,extraMs:Ga*2+400,onShow:()=>OT(t,i,n,e),onHide:Wm}),{rating:t,comboInfo:i,toast:r}}const FT={"brake-pad":'<path d="M4 16a8 8 0 0 1 16 0"/><path d="M8 16a4 4 0 0 1 8 0"/><path d="M4 16h4M16 16h4"/><circle cx="12" cy="16" r="1.2" class="fill"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" class="fill"/>',"snow-clock":'<path d="M9 2.5v13M3.4 5.8l11.2 6.4M3.4 12.2l11.2-6.4"/><circle cx="17" cy="17" r="4.5"/><path d="M17 14.8V17l1.6 1.2"/>',lamp:'<path d="M12 22V10"/><path d="M8.5 22h7"/><path d="M8 10h8l-1.6-4.5H9.6z"/><path d="M5 9.5l-2.2-.8M19 9.5l2.2-.8M12 3.2V1.6"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14.5c1.1 1.5 2.4 2.2 4 2.2s2.9-.7 4-2.2"/><path d="M9 9.5v.5M15 9.5v.5"/>',door:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18"/><path d="M9.6 11.5v1.5M14.4 11.5v1.5"/>',tram:'<rect x="6" y="5" width="12" height="13" rx="3"/><path d="M6 11.5h12"/><path d="M9.2 21.5l1-3.5M14.8 21.5l-1-3.5"/><path d="M10 2.2h4M12 2.2V5"/><circle cx="9.5" cy="14.8" r=".9" class="fill"/><circle cx="14.5" cy="14.8" r=".9" class="fill"/>',bolt:'<path d="M13.5 2L5 13.5h6L10 22l9-12.5h-6.2z"/>'},Wa=Object.freeze({slideIn:300,hold:2500,slideOut:300,deferMs:1400}),$n=document.getElementById("badge-wall"),gu=document.getElementById("badge-wall-content"),p0=document.getElementById("badge-progress-text"),m0=document.getElementById("badge-progress-fill"),wd=document.getElementById("badge-toast-layer"),ua=[],g0=new Set,qm=[],Tf=new Set;let da=!1,Bc=0,zc=null;function wf(){const n=st.getSummary().results;for(let e=Bc;e<n.length;e+=1)for(const t of ji.recordStop(n[e]))kc(t);Bc=n.length}function Af(n,{unlocked:e=!0,size:t="wall"}={}){const i=document.createElement("div");if(i.className=`badge-hex badge-hex--${t} badge-cat--${n.category}${e?"":" is-locked"}`,e&&i.style.setProperty("--badge-color",n.color),i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${FT[n.icon]??""}</svg>`,t==="wall"){const r=document.createElement("span");r.className="badge-ribbon",r.textContent=n.name,i.appendChild(r)}return i}function Ad(n,e){const t=setTimeout(()=>{g0.delete(t),n()},e);g0.add(t)}function kc(n){n&&(ua.push(n),n.kind!=="unlock"&&Tf.add(n.id),Ym())}function BT(n){const e=document.createElement("span");if(e.className="unlock-toast-icon",e.setAttribute("aria-hidden","true"),n.type==="livery"){const s=wt[n.value]??wt.classic;e.classList.add("is-livery"),e.style.setProperty("--livery-body",s.body),e.style.setProperty("--livery-skirt",s.skirt),e.style.setProperty("--livery-accent",s.stripeFrom??s.pinstripe??s.accent)}else e.textContent=n.type==="time"?"🌙":"❄";const t=document.createElement("div");t.className="badge-toast-text";const i=document.createElement("small");i.textContent=n.title;const r=document.createElement("strong");return r.textContent=n.name,t.append(i,r),[e,t]}function Ym(){if(da||!ua.length)return;da=!0;const n=Cn.isToastActive()?Wa.deferMs:0;Ad(()=>zT(ua.shift(),n),n)}function zT(n,e){if(!wd||!n){da=!1;return}const t=document.createElement("div");if(t.className=n.kind==="unlock"?"badge-toast unlock-toast":"badge-toast",t.setAttribute("role","status"),t.dataset.badge=n.id,n.kind==="unlock"&&(t.dataset.unlock=n.id),t.dataset.motion=vt?"1":"0",n.kind==="unlock")t.append(...BT(n));else{const s=Af(n,{size:"toast"});s.classList.add("is-unlocking");const a=document.createElement("div");a.className="badge-toast-text",a.innerHTML="<small>解锁成就</small>";const o=document.createElement("strong");o.textContent=n.name,a.appendChild(o),t.append(s,a)}wd.replaceChildren(t),qm.push({id:n.id,kind:n.kind??"badge",delayed:e,at:performance.now()});const i=vt?Wa.slideIn:150,r=vt?Wa.slideOut:150;Ad(()=>t.classList.add("is-leaving"),i+Wa.hold),Ad(()=>{t.remove(),da=!1,Ym()},i+Wa.hold+r)}function kT(){if(!gu)return;const n=ji.getState(),e=new Set(n.unlocked),t=oi.filter(i=>e.has(i.id)).length;p0&&(p0.textContent=`已解锁 ${t} / ${oi.length}`),m0&&(m0.style.width=`${t/oi.length*100}%`),gu.replaceChildren();for(const i of df){const r=oi.filter(c=>c.category===i.id);if(!r.length)continue;const s=document.createElement("section");s.className="badge-group";const a=document.createElement("h3");a.className="badge-category-title",a.style.setProperty("--badge-color",i.color),a.textContent=i.label;const o=document.createElement("div");o.className="badge-grid";for(const c of r){const l=e.has(c.id),u=document.createElement("article");u.className=`badge-item ${l?"is-unlocked":"is-locked"}`,u.dataset.badge=c.id;const d=Af(c,{unlocked:l});l&&Tf.has(c.id)&&d.classList.add("is-unlocking");const h=document.createElement("small");h.textContent=l?"已解锁":c.condition,u.setAttribute("aria-label",`${c.name}：${l?"已解锁":`未解锁，${c.condition}`}`),u.append(d,h),o.appendChild(u)}s.append(a,o),gu.appendChild(s)}}function Gc(){const e=`${ji.getState().unlocked.length} / ${oi.length}`;document.querySelectorAll("[data-badge-count]").forEach(t=>{t.textContent=e})}function $m(){kT(),Tf.clear(),$n&&($n.hidden=!1),document.getElementById("btn-close-badge-wall")?.focus({preventScroll:!0})}function ol(){$n&&($n.hidden=!0)}for(const n of["btn-badge-wall","btn-guide-badges"])document.getElementById(n)?.addEventListener("click",e=>{e.stopPropagation(),$m()});document.getElementById("btn-close-badge-wall")?.addEventListener("click",ol);$n?.addEventListener("click",n=>{n.target===$n&&ol()});window.addEventListener("keydown",n=>{n.key==="Escape"&&$n&&!$n.hidden&&(ol(),n.stopImmediatePropagation())});Gc();const Mt=document.getElementById("setup-panel"),jm=document.getElementById("setup-weather"),Km=document.getElementById("setup-liveries"),Zm=document.getElementById("setup-time"),GT=Object.freeze([{id:"clear",label:"晴",icon:"☀️"},{id:"rain",label:"小雨",icon:"🌧"},{id:"fog",label:"雾",icon:"🌫"},{id:"snow",label:"小雪",icon:"❄️"},{id:"heavysnow",label:"大雪",icon:"🌨"}]),HT=Object.freeze([{id:"dusk",label:"黄昏",icon:"🌆"},{id:"night",label:"夜班",icon:"🌙"}]);let jn=null,xc=null;function VT(){return{weather:lt.getState().type,livery:Dn,time:xn}}function cl(){const n=wi(),e=a=>n.definitions.find(o=>o.id===a),t=a=>e(a)?.shortCondition??e(a)?.condition??"尚未解锁",i=a=>e(a)?.condition??"尚未解锁";function r(a){Mt?.querySelectorAll(".setup-option.is-tip-visible").forEach(o=>{o!==a&&o.classList.remove("is-tip-visible")})}function s(a,o,c,l){if(a){a.replaceChildren();for(const u of c){const d=`${o}:${u.id}`,h=n.isUnlocked(d),p=jn[o]===u.id,g=document.createElement("button");g.type="button",g.className=`setup-option setup-${o}-option${h?"":" is-locked"}${p?" is-selected":""}`,g.dataset.type=o,g.dataset.value=u.id,g.setAttribute("role","radio"),g.setAttribute("aria-checked",p?"true":"false"),h||g.setAttribute("aria-disabled","true"),l?.(g,u);const x=document.createElement("span");if(x.className="setup-option-label",x.textContent=u.label,g.appendChild(x),!h){const m=i(d),f=t(d),M=document.createElement("span");M.className="setup-lock-row";const _=document.createElement("span");_.className="setup-lock",_.setAttribute("aria-hidden","true"),_.textContent="🔒";const y=document.createElement("small");y.className="setup-condition",y.textContent=f,M.append(_,y);const T=document.createElement("span");T.className="setup-tooltip",T.setAttribute("role","tooltip"),T.textContent=m,g.append(M,T),g.title=m,g.setAttribute("aria-label",`${u.label}：未解锁，${m}`);let E=0;const C=()=>{r(g),g.classList.add("is-tip-visible")},L=()=>g.classList.remove("is-tip-visible");g.addEventListener("pointerenter",v=>{v.pointerType==="mouse"&&C()}),g.addEventListener("pointerleave",L),g.addEventListener("pointerdown",v=>{v.pointerType!=="mouse"&&(clearTimeout(E),E=window.setTimeout(C,450))}),g.addEventListener("pointerup",()=>clearTimeout(E)),g.addEventListener("pointercancel",()=>clearTimeout(E)),g.addEventListener("contextmenu",v=>v.preventDefault())}g.addEventListener("click",m=>{if(m.stopPropagation(),!h){g.classList.remove("is-shaking"),g.offsetWidth,vt&&g.classList.add("is-shaking"),g.querySelector(".setup-condition")?.classList.add("is-highlighted"),r(g),g.classList.add("is-tip-visible");return}r(),jn[o]=u.id,cl(),o==="livery"&&Cf(),Mt?.querySelector(`.setup-option[data-type="${o}"][data-value="${u.id}"]`)?.focus({preventScroll:!0})}),a.appendChild(g)}}}s(jm,"weather",GT,(a,o)=>{const c=document.createElement("span");c.className="setup-option-icon",c.textContent=o.icon,a.appendChild(c)}),s(Km,"livery",Object.values(wt).map(a=>({...a,label:a.name})),(a,o)=>{a.style.setProperty("--livery-body",o.body),a.style.setProperty("--livery-skirt",o.skirt),a.style.setProperty("--livery-accent",o.accent),o.stripeFrom&&a.style.setProperty("--livery-stripe",`linear-gradient(90deg, ${o.stripeFrom}, ${o.stripeTo})`),o.pinstripe&&a.style.setProperty("--livery-stripe",o.pinstripe);const c=document.createElement("span");c.className="livery-silhouette",c.setAttribute("aria-hidden","true"),c.innerHTML='<span class="livery-tram-body"></span><span class="livery-tram-window"></span><span class="livery-tram-stripe"></span>',a.appendChild(c)}),s(Zm,"time",HT,(a,o)=>{const c=document.createElement("span");c.className="setup-option-icon",c.textContent=o.icon,a.appendChild(c)})}let Ln=null;function WT(){if(Ln)return Ln;const n=document.getElementById("setup-garage-canvas");return n?(Ln=hf({target:n,kind:"garage",sourceLights:ga.children,motion:vt}),Ln):null}function Cf({animate:n=!0}={}){!Ln||!jn||Ln.setLivery(jn.livery,{animate:n&&vt})}function Rf(){if(!Mt)return;jn=VT(),cl(),xc=document.activeElement,Mt.hidden=!1;const n=document.getElementById("setup-arrival-cam");n&&(n.checked=Qr);const e=WT();e&&(Cf({animate:!1}),e.start()),document.getElementById("btn-setup-start")?.focus({preventScroll:!0})}function Eo(){!Mt||Mt.hidden||(Ln?.stop(),Mt.hidden=!0,jn=null,xc?.isConnected&&xc.focus?.({preventScroll:!0}),xc=null)}function XT(n){const e=KE(n,wi());return Hc(e.livery),sg(e.time),lt.getState().type!==e.weather?(cs=!0,lt.apply(e.weather)):lt.setTime(e.time),ts(),os||(gn.selected={...e},cf(gn),ui.saveProgress(bi,{equippedLivery:e.livery}),jr()),e}function Jm(){if(!jn)return null;const n=XT(jn);return Eo(),wo(),n}document.getElementById("btn-setup-start")?.addEventListener("click",n=>{n.stopPropagation(),Jm()});for(const n of["btn-setup-close","btn-setup-cancel"])document.getElementById(n)?.addEventListener("click",e=>{e.stopPropagation(),Eo()});for(const n of["btn-open-setup","btn-result-setup","btn-unlock-banner"])document.getElementById(n)?.addEventListener("click",e=>{e.stopPropagation(),Rf()});Mt?.addEventListener("click",n=>{n.target===Mt&&Eo()});window.addEventListener("keydown",n=>{n.key==="Escape"&&Mt&&!Mt.hidden&&(!$n||$n.hidden)&&Eo()});const js=document.getElementById("result-grade"),x0=document.getElementById("result-best"),Ks=document.getElementById("result-record"),no=document.querySelector(".result-best-line"),ks=document.getElementById("result-confetti"),qT=document.getElementById("result-card"),fa=new Set;let Cd=0,Hn=null,Rd=null,So=!1;function oc(n){return String(Math.round((Number(n)||0)*100)/100)}function Xa(n,e){const t=setTimeout(()=>{fa.delete(t),n()},e);fa.add(t)}function Qm(){fa.forEach(n=>clearTimeout(n)),fa.clear(),Hn?.raf&&cancelAnimationFrame(Hn.raf),Hn=null,tn?.classList.remove("is-animating"),no?.classList.remove("is-pending"),js?.classList.remove("is-slammed"),Ks?.classList.remove("is-shown"),ks?.replaceChildren()}function qa(n){Rc&&(Rc.textContent=`${Math.round(n)} / ${xa} 分`)}function YT(){if(!ks||!vt)return 0;ks.replaceChildren();for(let n=0;n<Ip;n+=1){const e=document.createElement("span");e.className="confetti-piece",e.style.left=`${Math.random()*100}%`,e.style.background=Dp[n%Dp.length],e.style.setProperty("--dx",`${(Math.random()-.5)*160}px`),e.style.setProperty("--rot",`${(Math.random()-.5)*900}deg`),e.style.setProperty("--delay",`${Math.random()*.35}s`),e.style.setProperty("--dur",`${1.1+Math.random()*.4}s`),ks.appendChild(e)}return Xa(()=>ks.replaceChildren(),Bi.confettiMs+400),Ip}function eg(){const n=Hn;n&&(fa.forEach(e=>clearTimeout(e)),fa.clear(),n.raf&&cancelAnimationFrame(n.raf),tn?.classList.remove("is-animating"),qa(n.journey.totalScore),js?.classList.remove("is-slammed"),mi?.querySelectorAll(".result-star").forEach(e=>e.classList.remove("is-lit")),no?.classList.remove("is-pending"),mi?.querySelectorAll(".result-star").forEach(e=>{e.style.opacity=""}),n.done=!0,!gi&&tn&&!tn.hidden&&Sd())}function $T(n,e){if(Qm(),Hn={journey:n,best:e,raf:0,done:!1},!vt){qa(n.totalScore),no?.classList.remove("is-pending"),Hn.done=!0,Sd();return}const t=Hn;tn?.classList.add("is-animating"),no?.classList.add("is-pending"),qa(0),Xa(()=>{const i=performance.now(),r=()=>{const s=Math.min(1,(performance.now()-i)/(Bi.totalEnd-Bi.totalStart));qa(n.totalScore*(1-(1-s)**3)),s<1&&Hn===t?t.raf=requestAnimationFrame(r):qa(n.totalScore)};r()},Bi.totalStart),Xa(()=>{tn?.classList.remove("is-animating"),js?.classList.add("is-slammed"),Sd();const i=[...mi?.querySelectorAll(".result-star")??[]];i.forEach(r=>{r.classList.remove("is-lit"),r.style.opacity="0.25"}),i.forEach((r,s)=>{Xa(()=>{r.style.opacity="",r.dataset.on==="1"&&r.classList.add("is-lit")},220+s*Bi.starStep)})},Bi.gradeStart),Xa(()=>{no?.classList.remove("is-pending"),e.isRecord&&(Ks?.classList.remove("is-shown"),Ks?.offsetWidth,Ks?.classList.add("is-shown"),YT()),t.done=!0},Bi.bestAt)}qT?.addEventListener("click",n=>{n.target.closest("button, a, input, select, textarea, .result-footer")||eg()});function An(n,e=4){zn=n,Hi=e}function tg(n){if(n==null||Number.isNaN(n))return"—";const e=n>0?"+":n<0?"−":"+",t=Math.abs(n),i=Math.floor(t/60),r=Math.floor(t%60);return`${e}${String(i).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function Da(n){return n?n.replace(/\s*–\s*Gaston Berger/,""):"终点"}function jT(n){if(n.completed)return ci[ci.length-1].name;const e=Math.max(0,n.targetIndex-1);return ci[e]?.name??ci[0].name}let Pd=!1;function es(n=!1){Pd||(ct.setDirection(Nn),ct.update(n),yo.position.set(It.position.x,0,It.position.z),n0.target.position.copy(je.position),n0.position.set(je.position.x-70,28,je.position.z+40),Dm())}function KT(){return Xi||Xn?0:la??si.getEmergencyBrake()?-1:Math.sign(Mr??si.getThrottle())}function Ld(){const n=st.getSummary().totalScore;return Sr==="outbound"?n:(Si?.totalScore??0)+n}function ng(){return dm[lt.getState().type]??1}function ig(n){const e=document.getElementById("frost-overlay");if(!e)return;const t=n==="heavysnow";e.hidden=!t,e.classList.toggle("is-active",t)}function ts(n=lt.getState()){return Gn.setWeather(n.type),st.setWeather(n.type),Pn.setWeather(n.type),ig(n.type),ll(),n}function rg(){const n=wi();return lm.filter(e=>n.isUnlocked(`weather:${e}`))}function Pf(){return lt.cycle(rg())}function sg(n){return xn=wc.includes(n)?n:"dusk",lt.setTime(xn),Gn.setTime(xn),Q0(je,xn),document.body.dataset.time=xn,ll(),xn}function Hc(n){return Dn=wt[n]?n:"classic",Ka(je,Dn),ll(),Uf(),Dn}function ll(){const n=lt?.getState()?.type??"clear";ct?.setLiveryTrim(ey(Dn,xn),ty(Dn,xn,n))}function Lf(n){const e=wi();if(!od.includes(n)||!e.isUnlocked(`livery:${n}`))return!1;if(os)return Hc(n),!0;const t=ui.saveEquippedLivery(bi,n,e,gn);return Hc(t.livery),jr(),t.success||Cn.pushToast({kind:"danger",title:"保存失败",subtitle:"浏览器暂时无法保存装备，本次仍然生效"}),t.livery===n}function ag(n){const e=!!n;return _f!=="0"&&(Qr=e),os||ui.saveProgress(bi,{arrivalCam:e}),jr(),Qr}function ZT(n){return cs=!0,ts(lt.apply(n))}function og(){if(Mt&&!Mt.hidden)return lt.getState();cs=!0;const n=ts(Pf());An(`天气切换：${n.label}`,3),$t()}const _0=Object.freeze({clear:1,fog:1,rain:3,snow:4,heavysnow:5});function $t(){const n=st.getState(je.position.z,qe),e=qt.getState();st.getSummary();const t=Math.max(0,qe)*3.6;if(Hp&&(Hp.textContent=t.toFixed(0)),Vr){const d=Math.max(0,Math.min(1,t/lT));Vr.style.strokeDashoffset=String(md*(1-d))}const i=t>cm,r=Rm.update(t,xo,vt);ct.setDashboard({speedKmh:t,needleKmh:r,nextName:Da(n.stationName),distance:n.distance,throttle:KT(),overspeed:i}),Vr&&Vr.classList.toggle("is-overspeed",i);const s=n.stationName;if(Wp&&(Wp.textContent=Da(s)),qp&&(qp.textContent=Da(s)),Xp&&(Xp.textContent=Da(jT(n))),Vp&&(Vp.textContent=n.distance===null?"—":Math.abs(n.distance).toFixed(0)),Yp){const d=[...Yp.querySelectorAll("li")];d.forEach((h,p)=>{h.classList.remove("is-done","is-current");const g=ci[p];g&&(h.textContent=Da(g.name)),(n.completed||p<n.targetIndex)&&h.classList.add("is-done"),!n.completed&&p===n.targetIndex&&h.classList.add("is-current"),n.completed&&p===d.length-1&&h.classList.add("is-current")})}if($p&&($p.textContent=Nn>0?"→":"←"),Ls&&n.positionError!=null&&n.distance!=null){const h=50-Math.max(-4,Math.min(4,n.distance))/4*50;Ls.style.left=`${h}%`,Ls.style.opacity=Math.abs(n.distance)<=15?"1":"0.25"}else Ls&&(Ls.style.left="50%",Ls.style.opacity="0.2");const a=lt.getState(),o=rf(e.onboard),c=jy({baseDeceleration:il,weatherMultiplier:a.brakeMultiplier,loadRatio:o.loadRatio}),l=rm(qe,c);if(LT(o),l0&&(l0.textContent=a.icon),u0&&(u0.textContent=a.label),hu){hu.hidden=!a.slippery;const d={rain:"路面湿滑 · 制动距离增加",snow:"积雪路面 · 制动距离明显增加",heavysnow:"大雪路面 · 制动距离大幅增加"};hu.textContent=d[a.type]??""}let u="";if(!n.doorsOpen&&n.distance!==null&&n.distance>0&&qe>.1){const d=_0[a.type]??_0.clear,h=l+d;n.distance<=h?u=`现在开始刹车 · 制动距离 ${l.toFixed(1)} m`:n.distance<=h+15&&(u=`建议刹车点 · 约 ${Math.max(0,n.distance-h).toFixed(0)} m 后`)}if(Ur){let d=zn,h="";if(d)d.includes("可开门")||d.includes("完成")||d.includes("折返")?h="ok":(d.includes("减速")||d.includes("过高")||d.includes("等待"))&&(h="warn");else if(Xn)d="已抵达 Croix-Luizet，请确认折返。",h="ok";else if(n.completed)d="本次行程已完成。";else if(n.doorsOpen)e.complete?n.doorTimeRemaining>0?(d=`乘客已上下完，请等待 ${n.doorTimeRemaining.toFixed(1)} 秒`,h="warn"):(d="乘客上下车完成，可以关门。",h="ok"):(d=`上下客中：下车 ${e.alighted}/${e.alightingTarget}，上车 ${e.boarded}/${e.boardingTarget}`,h="");else if(n.departureHold>0)d=`请等待发车 · 还有 ${Math.ceil(n.departureHold)} 秒`,h="warn";else if(n.positionError!==null&&n.positionError<=2)t<=3?(d=`可开门 · 停车误差 ${n.positionError.toFixed(1)} m`,h="ok"):(d="停车位置合格，请继续减速至 3 km/h 以下。",h="warn");else if(u)d=u,h="warn";else if(n.distance!==null&&n.distance>0&&n.distance<=Xy){const g=tm({distance:n.distance,speed:qe,elapsedTime:n.elapsedTime,scheduledTime:n.scheduledTime}),x=nm(g);x?(d=x,h="warn"):n.distance<=100?(d="请减速",h="warn"):d="正常行驶，注意下一站距离。"}else n.distance!==null&&n.distance<=100&&n.distance>0?(d="请减速",h="warn"):n.distance!==null&&n.distance<0?(d=`已经越过停车目标 ${Math.abs(n.distance).toFixed(1)} m。`,h="warn"):d="正常行驶，注意下一站距离。";let p;zn?(p=S1(d),p==="info"&&h==="ok"&&(p="success"),p==="info"&&h==="warn"&&(p="warning")):h==="ok"?p="success":h==="warn"?(p=/等待|还有/.test(d)?"amber":"warning",/已经越过/.test(d)&&(p="danger")):p="info",Ur.textContent=d,Ur.classList.toggle("is-ok",h==="ok"),Ur.classList.toggle("is-warn",h==="warn"),Ur.dataset.kind=p,zn&&zn!==e0?pc(Ur,"is-entering"):ou&&p!==ou&&pc(Ur,"is-flashing"),e0=zn,ou=p}jp&&(jp.textContent=tg(n.punctualityError));{const d=document.getElementById("passengers");d&&(d.textContent=String(e.onboard))}if(Kp&&(Kp.textContent=`${PT(Ld())} / ${xa}`),Cc&&Cc.classList.toggle("can-open",!!n.canOpen),Fi){const d={closed:"车门：已关闭",opening:"车门：开启中",open:"车门：已打开",closing:"车门：关闭中"};Fi.textContent=Wn?"车门：关门警示":d[Dt]??d.closed,Fi.dataset.state=Wn?"warning":Fi.classList.contains("is-violation")&&Dt!=="closed"?"violation":Dt,Fi.classList.toggle("is-warning",Wn),Dt==="closed"&&Fi.classList.remove("is-violation");const h=Fi.dataset.state;cu&&h!==cu&&pc(Fi,"is-flashing"),cu=h}}function cg(){if(Xi||Xn)return;const n=st.getState(je.position.z,qe);if(n.targetStation){if(n.doorsOpen){if(Bn>0||Dt==="closing"){$t();return}if(Dt!=="open"){An("车门正在开启，请稍候。"),$t();return}if(!st.canCloseDoors()){const e=st.getState(je.position.z,qe);An(`请等待开门时间，剩余 ${e.doorTimeRemaining.toFixed(1)} 秒。`),$t();return}Bn=Gp,Wn=!0,CT(),An("关门警示 · 请确认乘客已经上下完毕。",Gp)}else{if(Dt!=="closed"){An("车门正在运动，请等待。"),$t();return}if(qe>Am){An("请先减速，当前速度过高。"),$t();return}const e=st.openDoors(je.position.z,qe);if(!e.success){An(e.reason),$t();return}ca=K0(Nn),Dt="opening",Yt=0,or(0);const t=Sr==="return"?10:0;qt.beginStop(t+n.targetIndex);const i=qt.getState();Pn.beginStop(n.targetStation,i,Nn),An(`${e.station}：车门开启，先下客、后上客。`,5)}$t()}}function If(n=ct.getMode()){document.body.dataset.camera=n}function Df(){const n=ct.toggle();if(sa){const e=sa.querySelector("small");e&&(e.textContent=n==="cab"?"追尾 C":"驾驶室 C")}return If(n),es(!0),$t(),n}sa&&sa.addEventListener("click",Df);Cc?.addEventListener("pointerdown",yf);window.addEventListener("pointerdown",yf,{once:!0});window.addEventListener("keydown",n=>{(n.key.toLowerCase()==="e"||n.code==="KeyE")&&yf()});window.addEventListener("keydown",n=>{n.repeat||n.target?.matches?.("input, textarea")||(n.code==="KeyC"&&Df(),n.code==="KeyF"&&og())});function lg(){Sr!=="outbound"||!Xn||!Si?.completed||(ci=[...Sn].reverse().map((n,e)=>({...n,scheduledArrival:mT[e]})),st=nf(ci,{weather:lt.getState().type,initialCombo:Si?.combo??0,initialRewardStars:Si?.rewardStarsRaw??0,departureHold:_o}),Nn=-1,Sr="return",Bc=0,zc=null,je.position.set(0,0,Sn[Sn.length-1].z),je.rotation.y=Math.PI,qe=0,rl.reset(je.position.z),Ic=0,Qa=0,Xn=!1,aa&&(aa.hidden=!0),Pn.reset(),Pn.setWeather(lt.getState().type),Dt="closed",Yt=0,ca=K0(-1),Bn=0,Wn=!1,vo=!1,or(0),An("已折返，下一站 La Doua – Gaston Berger。",5),es(!0),$t())}Jp&&Jp.addEventListener("click",lg);function JT(n){return n>=85?"score-high":n>=60?"score-mid":"score-low"}function v0(n,e,t){const i=document.createElement("tr");i.className="leg-heading";const r=document.createElement("td");r.colSpan=6;const s=document.createElement("span");s.textContent=e;const a=document.createElement("span");a.className="leg-score",a.textContent=`${Math.round(t)} / 300`,r.append(s,a),i.appendChild(r),i.style.setProperty("--row-delay",`${Cd++*Bi.rowStep}ms`),ra.appendChild(i);for(const o of n){const c=document.createElement("tr"),l=o.missed?[o.stationName,"—","—","—","—"]:[o.stationName,`${o.error.toFixed(1)} m`,tg(o.arrivalError),`${Math.round(o.approachSpeed)} km/h`,`${o.passengers}/10${o.passengerReason&&o.passengerReason!=="交换完成"?` · ${o.passengerReason}`:""}`];for(const m of l){const f=document.createElement("td");f.textContent=m,c.appendChild(f)}const u=document.createElement("td"),d=document.createElement("span");d.className=`score-pill ${o.missed?"score-low":JT(o.total)}`,d.textContent=o.missed?"错过":String(Math.round(o.total)),u.appendChild(d);const h=as(o).badges.map(m=>m.level),p=["perfect","good","fair","miss"],g=o.missed?"miss":h.reduce((m,f)=>p.indexOf(f)>p.indexOf(m)?f:m,"perfect"),x=document.createElement("span");x.className=`row-stamp row-stamp--${g}`,x.title=dd[g],x.setAttribute("aria-label",dd[g]),u.appendChild(x),c.appendChild(u),c.style.setProperty("--row-delay",`${Cd++*Bi.rowStep}ms`),ra.appendChild(c)}}function ug(){qe=0;const n=st.getSummary();if(Sr==="outbound"){Si=n,Xn=!0,aa&&(aa.hidden=!1),zn="已抵达 Croix-Luizet，请确认折返。",Hi=0,$t();return}bf=n,Xi=!0;const e=[...Si?.results??[],...n.results];e.reduce((_,y)=>_+y.total,0);const t=e.filter(_=>_.smoothness>0).length,i=lt.getState(),r=PE[i.type]??1,s=n.rewardStarsRaw??0,a=Math.round(zt.getValue()),o=Ac(a),c=R1({rewardStarsRaw:s,weatherMultiplier:r,satisfaction:a}),l=_m({results:e,weather:i.type,rewardStars:c,maxScore:xa,satisfaction:a}),u=s1(i.type,l.totalScore);wf();const d=ji.completeJourney({results:e,weather:i.type,noEmergency:!So});for(const _ of d)kc(_);Gc(),Object.assign(gn,jE(gn,l.grade));const h=wi(),p=new Set(gn.announced),g=os?[]:of.filter(_=>h.isUnlocked(_.id)&&!p.has(_.id));if(g.length){Object.assign(gn,ZE(gn,g.map(_=>_.id)));for(const _ of g)kc({..._,kind:"unlock"});for(const _ of g)_.type==="livery"&&Mo.push(_.value)}cf(gn);const x=document.getElementById("unlock-banner");x&&(x.hidden=g.length===0),Rd={...l,best:u,journeyEmergency:So,newBadges:d.map(_=>_.id),newUnlocks:g.map(_=>_.id)},tn&&(tn.hidden=!1);const m=document.getElementById("result-reward");if(m){const _={clear:"晴",rain:"小雨",fog:"雾",snow:"小雪",heavysnow:"大雪"}[i.type]??i.type,y=[`奖励 ★ ${c}`];r!==1&&y.push(`${_} ×${r.toFixed(1)}`),Math.abs(o-1)>.005&&y.push(`满意度 ×${o.toFixed(2)}`),m.textContent=y.join(" · "),m.hidden=!1}if(mi){mi.replaceChildren();for(let _=0;_<3;_+=1){const y=document.createElement("span");y.className="result-star",y.dataset.on=_<l.stars?"1":"0",y.textContent=_<l.stars?"★":"☆",mi.appendChild(y),_<2&&mi.appendChild(document.createTextNode(" "))}mi.setAttribute("aria-label",`${l.stars} 星`)}if(js&&(js.textContent=l.grade,js.dataset.grade=l.grade),x0){const _={clear:"晴",rain:"雨",fog:"雾",snow:"雪",heavysnow:"大雪"}[i.type]??i.type;x0.textContent=u.isRecord&&u.previous!=null?`个人最佳（${_}）${oc(u.best)} · 上次 ${oc(u.previous)}`:u.isRecord?`个人最佳（${_}）${oc(u.best)} · 首次记录`:`个人最佳（${_}）${oc(u.best??0)}`}if(Ks&&(Ks.hidden=!u.isRecord),ra&&(ra.replaceChildren(),Cd=0,v0(Si?.results??[],"去程",Si?.totalScore??0),v0(n.results,"回程",n.totalScore)),Pc&&(Pc.textContent=`接送乘客 ${al} 人 · 平稳进站 ${t}/${e.length}`),to&&(to.textContent=`乘客满意度 ${a}%`,a>=90)){const _=document.createElement("span");_.className="sat-gold-face",_.textContent="😄",_.setAttribute("aria-label","满意度 ≥ 90%"),to.appendChild(_)}const f=e.map(_=>nl(_)),M=tT({rewardStarsRaw:s,weatherMultiplier:r,satisfactionMultiplier:o,finalRewardStars:c,weather:i.type});io=nT(f,M.sources),io.starTotal=c,ew(io,c),$T(l,u),zn="已完成往返行程，返回 Charpennes。",Hi=0,$t()}const cr=document.getElementById("unlock-showcase"),dr=document.getElementById("unlock-showcase-caption"),Mo=[];let ns=!1,li=null,Vc=null;const Nf=[];function QT(){ns||!Mo.length||_a()||!tn||tn.hidden||Mt&&!Mt.hidden||$n&&!$n.hidden||ua.length>0||da||Hn&&!Hn.done||dg(Mo.shift())}function dg(n){if(!cr||!wt[n])return!1;li||(li=hf({target:document.getElementById("unlock-showcase-canvas"),kind:"unlock",sourceLights:ga.children,motion:vt})),Vc=n,ns=!0;const e=document.getElementById("unlock-showcase-name");return e&&(e.textContent=wt[n].name),dr&&(dr.hidden=!0),cr.classList.toggle("is-static",!vt),cr.classList.remove("is-titled"),cr.hidden=!1,yi.stopNow(),li.startShowcase(n,{onTitle:()=>{dr&&(dr.hidden=!1),cr.classList.add("is-titled"),document.getElementById("btn-showcase-equip")?.focus({preventScroll:!0})}}),li.start(),Nf.push({id:n,at:performance.now()}),!0}function To(n="later"){if(!ns)return null;const e=Vc;let t=!1;return n==="equip"&&(t=Lf(e)),li?.stop(),li?.endShowcase(),ns=!1,Vc=null,cr&&(cr.hidden=!0),dr&&(dr.hidden=!0),Nf.push({id:e,action:n,equipped:t,at:performance.now()}),tn&&!tn.hidden&&document.getElementById("btn-restart")?.focus({preventScroll:!0}),{id:e,action:n,equipped:t}}document.getElementById("btn-showcase-equip")?.addEventListener("click",n=>{n.stopPropagation(),To("equip")});document.getElementById("btn-showcase-later")?.addEventListener("click",n=>{n.stopPropagation(),To("later")});document.getElementById("btn-showcase-skip")?.addEventListener("click",n=>{n.stopPropagation(),To("skip")});cr?.addEventListener("click",n=>{n.target.closest("button")||li?.finishShowcase()});let io=null;function ew(n,e){const t=document.getElementById("result-source-base"),i=document.getElementById("result-source-stars"),r=document.getElementById("result-source-breakdown");if(!t||!i||!r)return;const s=(c,l)=>{const u=document.createElement("div");u.className=`source-row source-row--${l}`,u.dataset.source=c.id,u.style.setProperty("--source-color",c.color);const d=l==="events"?"":c.total<0?`−${$r(-c.total)}`:`+${$r(c.total)}`;return u.innerHTML=`<span class="source-icon" aria-hidden="true">${c.icon}</span><span class="source-name">${c.label}</span><span class="source-count">×${c.count}</span><span class="source-total">${l==="stars"?`${d} ★`:d}</span>`,u};t.replaceChildren(...n.base.map(c=>s(c,"base")),...n.events.map(c=>s(c,"events"))),i.replaceChildren(...n.stars.map(c=>s(c,"stars")));const a=document.getElementById("result-source-base-total");a&&(a.textContent=`${$r(n.baseTotal)} / ${xa}`);const o=document.getElementById("result-source-star-total");o&&(o.textContent=`${e} ★`),i.closest(".source-breakdown-group").hidden=n.stars.length===0,r.hidden=!1}function wo(){if(Hm(),Mo.length=0,ns&&To("later"),vT(),yi.stopNow(),vd="",qe=0,Nn=1,Sr="outbound",ci=Sn.map((t,i)=>({...t,scheduledArrival:Lm[i]})),st=nf(ci,{weather:lt.getState().type,departureHold:_o}),Si=null,bf=null,Xn=!1,Xi=!1,Bc=0,zc=null,je.position.set(0,0,Ec),je.rotation.y=0,Mr=null,la=null,qt.reset(),Pn.reset(),Pn.setWeather(lt.getState().type),wT(),Dt="closed",Yt=0,ca=1,Bn=0,Wn=!1,vo=!1,Cn.clear(),Gm(),Wm(),Bs.reset(),Ef=0,gd.reset(),rl.reset(Ec),vf.reset(),Ic=0,Qa=0,Ns=null,ka=1/0,Rm.snap(0),Object.assign(Ot,{from:0,to:0,start:0,shown:0}),mc?.classList.remove("score-rolling"),or(0),al=0,ct.setMode("cab"),ct.setDirection(1),If("cab"),sa){const t=sa.querySelector("small");t&&(t.textContent="追尾 C")}ts(),zn="行程已重置，从 Charpennes 出发。",Hi=4,aa&&(aa.hidden=!0),tn&&(tn.hidden=!0);const n=document.getElementById("unlock-banner");n&&(n.hidden=!0),Rc&&(Rc.textContent=`0 / ${xa} 分`),mi&&(mi.textContent="☆ ☆ ☆"),Qm(),So=!1;const e=document.getElementById("result-reward");e&&(e.textContent="奖励 ★ 0",e.hidden=!0),ra&&ra.replaceChildren(),Pc&&(Pc.textContent="接送乘客 0 人"),to&&(to.textContent=`乘客满意度 ${ia}%`),es(!0),$t()}document.getElementById("btn-result-weather")?.addEventListener("click",()=>{cs=!0,ts(Pf()),wo()});Zp&&Zp.addEventListener("click",wo);function fg(n){if((qe>.2||(Mr!=null?Mr!==0:si.getThrottle()!==0))&&zn.startsWith("行程已重置")){zn="",Hi=0;return}Hi>0&&(Hi-=Math.max(0,n),Hi<=0&&(zn="",Hi=0))}function hg(n){const e=Math.max(0,n);if(si.consumeReset()){wo();return}if(si.consumeWeatherToggle()&&og(),Xi||Xn){qe=0;return}if(si.consumeDoorToggle()&&(cg(),Xn||Xi))return;const i=st.getState(je.position.z,qe).doorsOpen||Dt!=="closed",r=ng();let s=!1,a=0;if(i)qe=0;else{const h=Mr??si.getThrottle();s=la??si.getEmergencyBrake(),s&&qe>0&&(So=!0);const p=Ky({speed:qe,dt:e,throttle:h,emergency:s,holdCoast:h>0&&st.getDepartureHold()>0,base:aT,weatherMultiplier:r,onboard:qt.getState().onboard});qe=p.speed,a=p.deceleration,qe<oT&&(qe=0),qe=Math.min(pf,qe),je.position.z+=Nn*qe*e}const o=el,c=Qc-hn/2;je.position.z<o?(je.position.z=o,qe=0):je.position.z>c&&(je.position.z=c,qe=0);const l=st.update(e,je.position.z,qe,{emergency:s,deceleration:a});hr+=e*1e3;const u=!!s&&(qe>0||a>0);u&&!Md&&e>0&&(zt.apply("emergencyBrake",{now:hr}),qt.getState().onboard>0&&Gi("unhappy","cabin",3)),e>0&&(Md=u);const d=zt.tick(e,{speed:qe,deceleration:s?0:a,emergency:u,onboard:qt.getState().onboard,stationDistance:TT(je.position.z),departureHold:st.getDepartureHold()>0,now:hr});if(d.includes("harshBrake")&&Gi("unhappy","cabin",3),d.includes("longWait")&&Gi("unhappy","cabin",2),qt.update(e,l.doorsOpen),qe===0&&l.canOpen&&!l.doorsOpen&&!Xi){const h=`${Sr}:${l.targetIndex}`;h!==vd&&(vd=h,Im())}(l.targetIndex!==zc||l.status==="COMPLETED")&&(zc=l.targetIndex,wf()),l.completed&&!Xi&&!Xn&&Dt==="closed"&&ug()}let Ya={calls:0,triangles:0,points:0,lines:0};function Id(){Kt.render(Yn,It);const n=Kt.info.render;return Ya={calls:n.calls,triangles:n.triangles,points:n.points,lines:n.lines},n.calls}function pg(){if(yi.needsCaptureNow()){const t=yi.capture({direction:Nn,platformSide:1});return{main:0,mini:t,total:t,capture:!0}}const n=Id(),e=yi.renderAfterMain(n);return{main:n,mini:e,total:n+e,capture:!1}}let _a=()=>!1;function tw(){return!!(ns||_a())}function nw(){if(di){const i=performance.now();if(i-d0<AT)return;d0=i}const n=Math.min(Om.getDelta(),.05);fg(n);const e=Oc||Mt&&!Mt.hidden||_a()?0:n;hg(e),gc(e),Pn.update(e,qt.getState()),Fm(e,!Oc&&!!(la??si.getEmergencyBrake())&&qe>0),Bm(e),es();const t=lt.getState();ct.setWiperActive(t.type==="rain"||Ja(t.type)),ct.setRainGlassVisible(t.type==="rain"),ct.updateWiper(e),lt.update(e,It.position.x,It.position.z,Nn),Gn.update(e),xo=n,$t(),xo=0,Uc(),bd(),QT(),tw()||pg()}function iw(){It.aspect=window.innerWidth/window.innerHeight,It.updateProjectionMatrix(),Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,Pm)),Kt.setSize(window.innerWidth,window.innerHeight)}window.addEventListener("resize",iw);If();es(!0);$t();Kt.setAnimationLoop(nw);const Wc=document.getElementById("profile-panel"),Vi=document.getElementById("profile-entry");let Xr=null,_c=null,Xc=!1;function rw(){if(Xr)return Xr;const n=document.getElementById("profile-stage-canvas");return n?(Xr=hf({target:n,kind:"profile",sourceLights:ga.children,motion:vt}),Xr):null}function Uf(){const n=document.getElementById("profile-entry");if(!n)return;const e=xr[Dn]??xr.classic;n.style.setProperty("--profile-livery-color",e),n.classList.toggle("is-light-livery",Dn==="lights");const t=document.getElementById("profile-avatar-letter");t&&(t.textContent=Tm(go?.displayName)),n.dataset.livery=Dn}function Of(){if(!Vi)return;const n=h=>{if(!h)return null;const p=h.getBoundingClientRect();return p.width>0&&p.height>0?p:null},e=Vi.offsetWidth||40,t=window.innerWidth,i=t<=650?8:14,r=n(document.querySelector("#hud-speed .hud-score"))??n(document.getElementById("hud-speed")),s=n(document.getElementById("hud-speed")),a=n(document.getElementById("weather-panel")),o=[...document.querySelectorAll(".hud-panel, #weather-panel, #driving-guide, #touch-controls button")].map(n).filter(Boolean),c=h=>o.some(p=>!(h.left+e<=p.left||h.left>=p.right||h.top+e<=p.top||h.top>=p.bottom)),l=Math.max(s?.bottom??0,r?.bottom??0),u=[{left:t-i-e,top:l+8},a?{left:a.left-8-e,top:a.top}:null,{left:t-i-e,top:(a?.bottom??l)+8}].filter(Boolean),d=u.find(h=>!c(h))??u[u.length-1];Vi.style.left=`${Math.round(d.left)}px`,Vi.style.right="auto",Vi.style.top=`${Math.round(d.top)}px`}function sw(){return G1({progress:jr(),unlockState:wi(),livery:Dn})}const Kr=Wc?H1({root:Wc,getData:sw,renderBadge:(n,{unlocked:e})=>Af(n,{unlocked:e}),getStage:rw,onEquip:n=>{const e=Lf(n);return e&&jn&&(jn.livery=Dn,cl(),Cf({animate:!1})),e}}):null;_a=()=>!!Kr?.isOpen();function Ff(){return!Kr||Kr.isOpen()?!1:(_c=document.activeElement,Xc=!!(Ln&&Mt&&!Mt.hidden),Xc&&Ln.stop(),yi.stopNow(),Kr.open(),document.getElementById("btn-profile-close")?.focus({preventScroll:!0}),!0)}function ul(){return Kr?.close()?(Xc&&Mt&&!Mt.hidden&&Ln?.start(),Xc=!1,Uf(),_c?.isConnected&&_c.focus?.({preventScroll:!0}),_c=null,!0):!1}for(const n of["profile-entry","btn-result-profile","btn-setup-profile"])document.getElementById(n)?.addEventListener("click",e=>{e.stopPropagation(),Ff()});document.getElementById("btn-profile-close")?.addEventListener("click",n=>{n.stopPropagation(),ul()});Wc?.addEventListener("click",n=>{n.target===Wc&&ul()});window.addEventListener("keydown",n=>{n.key==="Escape"&&_a()&&(n.stopImmediatePropagation(),n.preventDefault(),ul())},!0);const Is=document.getElementById("setup-arrival-cam");Is&&(Is.checked=Qr,Is.disabled=_f==="0",Is.addEventListener("change",()=>{Is.checked=ag(Is.checked)}));Uf();Of();window.addEventListener("resize",()=>requestAnimationFrame(Of));oa&&"ResizeObserver"in window&&new ResizeObserver(()=>Of()).observe(oa);window.__tramGame={openProfile:Ff,closeProfile:ul,getProfileState:()=>({open:_a(),data:Kr?.getLastData()?JSON.parse(JSON.stringify(Kr.getLastData())):null,stage:Xr?Xr.getState():null,entry:Vi?(()=>{const n=Vi.getBoundingClientRect();return{left:n.left,top:n.top,width:n.width,height:n.height,letter:Vi.textContent.trim(),livery:Vi.dataset.livery}})():null}),renderProfileOnce:()=>Xr?.renderOnce()??0,getSnapshot(){return{speed:qe,speedKmh:qe*3.6,position:je.position.z,gameFinished:Xi,paused:Oc,journeyTransferred:al,direction:Nn,currentLeg:Sr,awaitingTurnback:Xn,cameraMode:ct.getMode(),doorPhase:Dt,doorProgress:Yt,doorSide:ca,doorWarningActive:Wn,emergencyBrakeActive:si.getEmergencyBrake(),rainWipeShaderReady:!!lt.rainObject?.material?.userData?.wipeUniforms,crowd:Pn.getStats(),weather:lt.getState(),outboundSummary:Si,returnSummary:bf,combinedScore:Ld(),combo:st.getComboState(),vehicle:pu(),fxEnabled:vt,soundEnabled:Lc,perfectCombo:{count:Bs.count,best:Bs.best},feedbackQueue:Cn.getQueueLength(),journeyEmergency:So,rewardStarsRaw:st.getSummary().rewardStarsRaw,station:st.getState(je.position.z,qe),passengers:qt.getState(),summary:st.getSummary(),departureHold:st.getDepartureHold(),departureHoldEnabled:st.isDepartureHoldEnabled(),earlyHint:(()=>{const n=st.getState(je.position.z,qe);return nm(tm({distance:n.distance,speed:qe,elapsedTime:n.elapsedTime,scheduledTime:n.scheduledTime}))})()}},setPosition(n){je.position.z=n},setSpeed(n){qe=n},setPaused(n){Oc=!!n,Om.getDelta()},setThrottle(n){Mr=n},setEmergency(n){la=n==null?null:!!n},snapCamera(){es(!0)},toggleDoors:cg,getDoorState(){return{phase:Dt,progress:Yt,side:ca,warning:Wn,countdown:Bn}},reset:wo,advance(n,e=je.position.z,t=qe){st.update(n,e,t),qt.update(n,st.getState(e,t).doorsOpen),gc(n),Pn.update(Math.max(0,n),qt.getState())},advanceDoorsOnly(n,e=je.position.z,t=qe){st.update(n,e,t),gc(n),Pn.update(Math.max(0,n),qt.getState())},beginReturn:lg,toggleCamera:Df,getStationSummary(){return st.getSummary()},getCombinedScore:Ld,getDirection(){return Nn},step(n,e=!0){fg(n),hg(n),gc(n),Pn.update(Math.max(0,n),qt.getState()),Gn.update(Math.max(0,n));const t=lt.getState();ct.setWiperActive(t.type==="rain"||Ja(t.type)),ct.setRainGlassVisible(t.type==="rain"),ct.updateWiper(n),Fm(Math.max(0,n),!!(la??si.getEmergencyBrake())&&qe>0),Bm(Math.max(0,n)),e&&(es(!0),lt.update(Math.max(0,n),It.position.x,It.position.z,Nn),xo=Math.max(0,n),$t(),xo=0,Uc(),bd(),Id())},getWeather:()=>lt.getState(),setWeather:ZT,toggleWeather(){return cs=!0,ts(Pf())},getSceneryCounts:()=>Gn.getCounts(),getSnowAmount:()=>Gn.getSnowAmount(),setSnowAmount:n=>Gn.setSnowAmount(n),getDepartureHold:()=>st.getDepartureHold(),setDepartureHoldEnabled(n){return _o=!!n,st.setDepartureHoldEnabled(_o)},getWiperAngle:()=>ct.getWiperAngle(),getWipeFresh:()=>ct.getWipeFresh(),setWipeFresh:n=>ct.setWipeFresh(n),getTramInfo:()=>sy(je),getCamera:()=>It,getScene:()=>Yn,setCameraHold(n){return Pd=!!n,Pd},renderFrame(){Id()},getRenderInfo(){return{calls:Ya.calls,triangles:Ya.triangles,points:Ya.points,lines:Ya.lines,geometries:Kt.info.memory.geometries,textures:Kt.info.memory.textures}},constants:{MAX_SPEED:pf,ACCEL:mf,BRAKE:il,COAST:gf,EMERGENCY_BRAKE:xf,DOOR_MAX_SPEED:Am,MAX_TOTAL_SCORE:xa,VEHICLE_CAPACITY:ti.CAPACITY},showTestToast:n=>Cn.pushToast(n),holdFeedback:(n=!0)=>Cn.hold(n),getFeedbackState:()=>({queue:Cn.getQueueLength(),current:Cn.getCurrent(),shown:Cn.getShownCount()}),getMotionState:()=>({fx:vt,offset:ct.getMotionOffset(),bumps:rl.getHits(),shakes:vf.getTriggers(),overspeedArc:ct.isOverspeedArcVisible(),needle:ct.getNeedleRotation(),signGlow:xd.map(n=>+n.material.emissiveIntensity.toFixed(3)),vignette:document.getElementById("emergency-vignette")?.className??""}),testGrade:n=>_m({results:[{total:n}]}).grade,getLastJourneyResult:()=>Rd?{...Rd,rows:void 0}:null,getBestScore:n=>xm(n??lt.getState().type),skipResultAnimation:eg,isResultAnimating:()=>!!(Hn&&!Hn.done),getConfettiCount:()=>ks?.childElementCount??0,getAchievements:()=>({...ji.getState(),total:oi.length,ids:oi.map(n=>n.id)}),unlockBadgeForTest(n){const e=ji.unlock([n]);return e.forEach(kc),Gc(),e.map(t=>t.id)},resetAchievementsForTest(){ji.reset(),ua.length=0,Gc()},getBadgeToastState:()=>({active:da,queue:ua.length,log:qm.slice(-20),current:wd?.querySelector(".badge-toast")?.dataset.badge??null}),openBadgeWall:$m,closeBadgeWall:ol,testRating:n=>as(n),getRatingLog:()=>Wr.slice(),getPerfectCombo:()=>({count:Bs.count,best:Bs.best,tag:Ef}),getSoundState:()=>({enabled:Lc,doorSound:Mf,contextCreated:!!$s}),showTestRatings(n){return Xm({stationName:"Test",error:.2,arrivalError:-3,accuracy:40,punctuality:20,approachSpeedPoints:20,smoothness:10,passengers:10,total:100,...n})},getSatisfaction:()=>({...zt.getState(),history:zt.getHistory()}),applySatisfactionEvent:n=>zt.apply(n,{now:hr}),setSatisfactionForTest(n){zt.reset();const e=Math.round(n)-ia;if(e!==0){const t=e>0?"smoothDriving":"longWait",i=e>0?1:2;for(let r=0;r<Math.ceil(Math.abs(e)/i);r+=1)zt.apply(t,{now:hr})}return Uc(),zt.getValue()},getBubbleState:()=>sl.getState(),emitTestBubbles:(n,e="cabin",t=1)=>Gi(n,e,t),updateBubblesForTest:()=>bd(),getVehiclePerformance:pu,setPassengerLoadForTest(n){const e=qt.setOnboardForTest(n,ti.CAPACITY);return yd="",$t(),e},getStoppingDistanceForTest(n){return rm(n,pu().brakeDecel)},getUnlocks(){const n=wi();return{unlocked:[...n.unlocked].sort(),definitions:n.definitions.map(({id:e,unlocked:t,condition:i})=>({id:e,unlocked:t,condition:i})),save:JSON.parse(JSON.stringify(gn)),unlockAll:os,availableWeathers:rg()}},setUnlockSaveForTest(n={}){return Object.assign(gn,n),cf(gn),Mt&&!Mt.hidden&&cl(),JSON.parse(JSON.stringify(gn))},openSetup:Rf,closeSetup:Eo,startSetup:Jm,getSetupState(){const n=e=>[...e?.querySelectorAll(".setup-option")??[]].map(t=>({value:t.dataset.value,locked:t.classList.contains("is-locked"),selected:t.classList.contains("is-selected"),condition:t.querySelector(".setup-condition")?.textContent??"",hint:t.getAttribute("title")||t.querySelector(".setup-tooltip")?.textContent||"",tipVisible:t.classList.contains("is-tip-visible")}));return{open:!!(Mt&&!Mt.hidden),pending:jn?{...jn}:null,weather:n(jm),livery:n(Km),time:n(Zm)}},getTimeOfDay:()=>xn,setTimeOfDay(n){const e=sg(n);return ts(),e},getScoreSourceState:UT,pushScoreSourceForTest:(n,e)=>!!Va(n,e),clearScoreSources:Hm,getLastStopSummary:()=>Vm,getSourceSummary:()=>io?JSON.parse(JSON.stringify(io)):null,splitStopSourcesForTest:n=>nl(n),getCabTrimColor:()=>ct.getCabTrimInfo().color,getCabTrim:()=>ct.getCabTrimInfo(),getArrivalPreview:()=>({...yi.getState(),enabled:Qr}),triggerArrivalPreviewForTest:n=>Im(n),measureArrivalFrame:()=>pg(),resetArrivalStats:()=>yi.resetStats(),getGarageState:()=>Ln?Ln.getState():null,renderGarageOnce:()=>Ln?.renderOnce()??0,showUnlockShowcaseForTest:n=>dg(n),finishUnlockShowcase:()=>li?.finishShowcase(),closeUnlockShowcase:n=>To(n),getUnlockShowcaseState:()=>({open:ns,livery:Vc,pending:Mo.slice(),captionVisible:!!(dr&&!dr.hidden),stage:li?li.getState():null,log:Nf.slice(-10)}),renderShowcaseOnce:()=>li?.renderOnce()??0,getResultExterior:()=>gi?{active:!0,camera:It.position.toArray(),tramVisible:je.visible}:{active:!1},getPreviewRendererInfo:q1,getLightCounts(){const n={point:0,spot:0,directional:0,hemisphere:0,ambient:0};return Yn.traverse(e=>{e.isPointLight?n.point+=1:e.isSpotLight?n.spot+=1:e.isDirectionalLight?n.directional+=1:e.isHemisphereLight?n.hemisphere+=1:e.isAmbientLight&&(n.ambient+=1)}),n},getLivery:()=>Dn,setLivery:n=>Hc(n),getProfile:()=>JSON.parse(JSON.stringify(jr())),equipLivery:Lf,getArrivalCamEnabled:()=>Qr,setArrivalCamEnabled:ag,profileStoreLoad:()=>JSON.parse(JSON.stringify(jr())),profileStoreSave:n=>{const e=ui.saveProgress(bi,n);return jr(),e},profileStoreClear:()=>ui.clearProgress(bi),profileStorageKey:()=>ui.keyFor(bi)};vr.get("setup")==="1"&&Rf();vr.get("profile")==="1"&&Ff();
