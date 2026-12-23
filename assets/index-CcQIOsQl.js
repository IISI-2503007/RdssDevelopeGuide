const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PermissionTroubleshoot-Dg5hNatV.js","assets/renderMd-DmoqA7vb.js","assets/SignatureCert-BpCfSFsz.js","assets/ExternalConnections-DSbnfprR.js","assets/MoiPackageRecords-X1gcRCKJ.js","assets/MoiPackageRecords-CBqIQ3um.css","assets/TestAccounts-CuMoUmlZ.js","assets/TestAccounts-B09IER6b.css"])))=>i.map(i=>d[i]);
(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();/**
* @vue/shared v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function zi(e){const n=Object.create(null);for(const t of e.split(","))n[t]=1;return t=>t in n}const Ne={},Mt=[],Ln=()=>{},el=()=>!1,To=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Wi=e=>e.startsWith("onUpdate:"),$e=Object.assign,$i=(e,n)=>{const t=e.indexOf(n);t>-1&&e.splice(t,1)},lu=Object.prototype.hasOwnProperty,xe=(e,n)=>lu.call(e,n),ge=Array.isArray,Ut=e=>Lr(e)==="[object Map]",nl=e=>Lr(e)==="[object Set]",ba=e=>Lr(e)==="[object Date]",Se=e=>typeof e=="function",Fe=e=>typeof e=="string",An=e=>typeof e=="symbol",Te=e=>e!==null&&typeof e=="object",tl=e=>(Te(e)||Se(e))&&Se(e.then)&&Se(e.catch),rl=Object.prototype.toString,Lr=e=>rl.call(e),cu=e=>Lr(e).slice(8,-1),ol=e=>Lr(e)==="[object Object]",Ao=e=>Fe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,hr=zi(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),xo=e=>{const n=Object.create(null);return(t=>n[t]||(n[t]=e(t)))},du=/-\w/g,bn=xo(e=>e.replace(du,n=>n.slice(1).toUpperCase())),uu=/\B([A-Z])/g,Rt=xo(e=>e.replace(uu,"-$1").toLowerCase()),Po=xo(e=>e.charAt(0).toUpperCase()+e.slice(1)),$o=xo(e=>e?`on${Po(e)}`:""),at=(e,n)=>!Object.is(e,n),to=(e,...n)=>{for(let t=0;t<e.length;t++)e[t](...n)},il=(e,n,t,r=!1)=>{Object.defineProperty(e,n,{configurable:!0,enumerable:!1,writable:r,value:t})},ji=e=>{const n=parseFloat(e);return isNaN(n)?e:n},fu=e=>{const n=Fe(e)?Number(e):NaN;return isNaN(n)?e:n};let Ta;const Ro=()=>Ta||(Ta=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Tr(e){if(ge(e)){const n={};for(let t=0;t<e.length;t++){const r=e[t],o=Fe(r)?gu(r):Tr(r);if(o)for(const i in o)n[i]=o[i]}return n}else if(Fe(e)||Te(e))return e}const pu=/;(?![^(]*\))/g,hu=/:([^]+)/,mu=/\/\*[^]*?\*\//g;function gu(e){const n={};return e.replace(mu,"").split(pu).forEach(t=>{if(t){const r=t.split(hu);r.length>1&&(n[r[0].trim()]=r[1].trim())}}),n}function Ar(e){let n="";if(Fe(e))n=e;else if(ge(e))for(let t=0;t<e.length;t++){const r=Ar(e[t]);r&&(n+=r+" ")}else if(Te(e))for(const t in e)e[t]&&(n+=t+" ");return n.trim()}const Su="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Cu=zi(Su);function al(e){return!!e||e===""}function Eu(e,n){if(e.length!==n.length)return!1;let t=!0;for(let r=0;t&&r<e.length;r++)t=Yi(e[r],n[r]);return t}function Yi(e,n){if(e===n)return!0;let t=ba(e),r=ba(n);if(t||r)return t&&r?e.getTime()===n.getTime():!1;if(t=An(e),r=An(n),t||r)return e===n;if(t=ge(e),r=ge(n),t||r)return t&&r?Eu(e,n):!1;if(t=Te(e),r=Te(n),t||r){if(!t||!r)return!1;const o=Object.keys(e).length,i=Object.keys(n).length;if(o!==i)return!1;for(const a in e){const s=e.hasOwnProperty(a),l=n.hasOwnProperty(a);if(s&&!l||!s&&l||!Yi(e[a],n[a]))return!1}}return String(e)===String(n)}const sl=e=>!!(e&&e.__v_isRef===!0),gt=e=>Fe(e)?e:e==null?"":ge(e)||Te(e)&&(e.toString===rl||!Se(e.toString))?sl(e)?gt(e.value):JSON.stringify(e,ll,2):String(e),ll=(e,n)=>sl(n)?ll(e,n.value):Ut(n)?{[`Map(${n.size})`]:[...n.entries()].reduce((t,[r,o],i)=>(t[jo(r,i)+" =>"]=o,t),{})}:nl(n)?{[`Set(${n.size})`]:[...n.values()].map(t=>jo(t))}:An(n)?jo(n):Te(n)&&!ge(n)&&!ol(n)?String(n):n,jo=(e,n="")=>{var t;return An(e)?`Symbol(${(t=e.description)!=null?t:n})`:e};/**
* @vue/reactivity v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let hn;class _u{constructor(n=!1){this.detached=n,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=hn,!n&&hn&&(this.index=(hn.scopes||(hn.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let n,t;if(this.scopes)for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].pause();for(n=0,t=this.effects.length;n<t;n++)this.effects[n].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let n,t;if(this.scopes)for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].resume();for(n=0,t=this.effects.length;n<t;n++)this.effects[n].resume()}}run(n){if(this._active){const t=hn;try{return hn=this,n()}finally{hn=t}}}on(){++this._on===1&&(this.prevScope=hn,hn=this)}off(){this._on>0&&--this._on===0&&(hn=this.prevScope,this.prevScope=void 0)}stop(n){if(this._active){this._active=!1;let t,r;for(t=0,r=this.effects.length;t<r;t++)this.effects[t].stop();for(this.effects.length=0,t=0,r=this.cleanups.length;t<r;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,r=this.scopes.length;t<r;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!n){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function vu(){return hn}let De;const Yo=new WeakSet;class cl{constructor(n){this.fn=n,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,hn&&hn.active&&hn.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Yo.has(this)&&(Yo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ul(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Aa(this),fl(this);const n=De,t=Tn;De=this,Tn=!0;try{return this.fn()}finally{pl(this),De=n,Tn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let n=this.deps;n;n=n.nextDep)qi(n);this.deps=this.depsTail=void 0,Aa(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Yo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){pi(this)&&this.run()}get dirty(){return pi(this)}}let dl=0,mr,gr;function ul(e,n=!1){if(e.flags|=8,n){e.next=gr,gr=e;return}e.next=mr,mr=e}function Gi(){dl++}function Vi(){if(--dl>0)return;if(gr){let n=gr;for(gr=void 0;n;){const t=n.next;n.next=void 0,n.flags&=-9,n=t}}let e;for(;mr;){let n=mr;for(mr=void 0;n;){const t=n.next;if(n.next=void 0,n.flags&=-9,n.flags&1)try{n.trigger()}catch(r){e||(e=r)}n=t}}if(e)throw e}function fl(e){for(let n=e.deps;n;n=n.nextDep)n.version=-1,n.prevActiveLink=n.dep.activeLink,n.dep.activeLink=n}function pl(e){let n,t=e.depsTail,r=t;for(;r;){const o=r.prevDep;r.version===-1?(r===t&&(t=o),qi(r),bu(r)):n=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=o}e.deps=n,e.depsTail=t}function pi(e){for(let n=e.deps;n;n=n.nextDep)if(n.dep.version!==n.version||n.dep.computed&&(hl(n.dep.computed)||n.dep.version!==n.version))return!0;return!!e._dirty}function hl(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===xr)||(e.globalVersion=xr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!pi(e))))return;e.flags|=2;const n=e.dep,t=De,r=Tn;De=e,Tn=!0;try{fl(e);const o=e.fn(e._value);(n.version===0||at(o,e._value))&&(e.flags|=128,e._value=o,n.version++)}catch(o){throw n.version++,o}finally{De=t,Tn=r,pl(e),e.flags&=-3}}function qi(e,n=!1){const{dep:t,prevSub:r,nextSub:o}=e;if(r&&(r.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=r,e.nextSub=void 0),t.subs===e&&(t.subs=r,!r&&t.computed)){t.computed.flags&=-5;for(let i=t.computed.deps;i;i=i.nextDep)qi(i,!0)}!n&&!--t.sc&&t.map&&t.map.delete(t.key)}function bu(e){const{prevDep:n,nextDep:t}=e;n&&(n.nextDep=t,e.prevDep=void 0),t&&(t.prevDep=n,e.nextDep=void 0)}let Tn=!0;const ml=[];function jn(){ml.push(Tn),Tn=!1}function Yn(){const e=ml.pop();Tn=e===void 0?!0:e}function Aa(e){const{cleanup:n}=e;if(e.cleanup=void 0,n){const t=De;De=void 0;try{n()}finally{De=t}}}let xr=0;class Tu{constructor(n,t){this.sub=n,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Xi{constructor(n){this.computed=n,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(n){if(!De||!Tn||De===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==De)t=this.activeLink=new Tu(De,this),De.deps?(t.prevDep=De.depsTail,De.depsTail.nextDep=t,De.depsTail=t):De.deps=De.depsTail=t,gl(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const r=t.nextDep;r.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=r),t.prevDep=De.depsTail,t.nextDep=void 0,De.depsTail.nextDep=t,De.depsTail=t,De.deps===t&&(De.deps=r)}return t}trigger(n){this.version++,xr++,this.notify(n)}notify(n){Gi();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Vi()}}}function gl(e){if(e.dep.sc++,e.sub.flags&4){const n=e.dep.computed;if(n&&!e.dep.subs){n.flags|=20;for(let r=n.deps;r;r=r.nextDep)gl(r)}const t=e.dep.subs;t!==e&&(e.prevSub=t,t&&(t.nextSub=e)),e.dep.subs=e}}const lo=new WeakMap,vt=Symbol(""),hi=Symbol(""),Pr=Symbol("");function sn(e,n,t){if(Tn&&De){let r=lo.get(e);r||lo.set(e,r=new Map);let o=r.get(t);o||(r.set(t,o=new Xi),o.map=r,o.key=t),o.track()}}function zn(e,n,t,r,o,i){const a=lo.get(e);if(!a){xr++;return}const s=l=>{l&&l.trigger()};if(Gi(),n==="clear")a.forEach(s);else{const l=ge(e),c=l&&Ao(t);if(l&&t==="length"){const d=Number(r);a.forEach((u,m)=>{(m==="length"||m===Pr||!An(m)&&m>=d)&&s(u)})}else switch((t!==void 0||a.has(void 0))&&s(a.get(t)),c&&s(a.get(Pr)),n){case"add":l?c&&s(a.get("length")):(s(a.get(vt)),Ut(e)&&s(a.get(hi)));break;case"delete":l||(s(a.get(vt)),Ut(e)&&s(a.get(hi)));break;case"set":Ut(e)&&s(a.get(vt));break}}Vi()}function Au(e,n){const t=lo.get(e);return t&&t.get(n)}function Ot(e){const n=be(e);return n===e?n:(sn(n,"iterate",Pr),Cn(e)?n:n.map(xn))}function Io(e){return sn(e=be(e),"iterate",Pr),e}function nt(e,n){return Gn(e)?Wt(bt(e)?xn(n):n):xn(n)}const xu={__proto__:null,[Symbol.iterator](){return Go(this,Symbol.iterator,e=>nt(this,e))},concat(...e){return Ot(this).concat(...e.map(n=>ge(n)?Ot(n):n))},entries(){return Go(this,"entries",e=>(e[1]=nt(this,e[1]),e))},every(e,n){return Fn(this,"every",e,n,void 0,arguments)},filter(e,n){return Fn(this,"filter",e,n,t=>t.map(r=>nt(this,r)),arguments)},find(e,n){return Fn(this,"find",e,n,t=>nt(this,t),arguments)},findIndex(e,n){return Fn(this,"findIndex",e,n,void 0,arguments)},findLast(e,n){return Fn(this,"findLast",e,n,t=>nt(this,t),arguments)},findLastIndex(e,n){return Fn(this,"findLastIndex",e,n,void 0,arguments)},forEach(e,n){return Fn(this,"forEach",e,n,void 0,arguments)},includes(...e){return Vo(this,"includes",e)},indexOf(...e){return Vo(this,"indexOf",e)},join(e){return Ot(this).join(e)},lastIndexOf(...e){return Vo(this,"lastIndexOf",e)},map(e,n){return Fn(this,"map",e,n,void 0,arguments)},pop(){return ir(this,"pop")},push(...e){return ir(this,"push",e)},reduce(e,...n){return xa(this,"reduce",e,n)},reduceRight(e,...n){return xa(this,"reduceRight",e,n)},shift(){return ir(this,"shift")},some(e,n){return Fn(this,"some",e,n,void 0,arguments)},splice(...e){return ir(this,"splice",e)},toReversed(){return Ot(this).toReversed()},toSorted(e){return Ot(this).toSorted(e)},toSpliced(...e){return Ot(this).toSpliced(...e)},unshift(...e){return ir(this,"unshift",e)},values(){return Go(this,"values",e=>nt(this,e))}};function Go(e,n,t){const r=Io(e),o=r[n]();return r!==e&&!Cn(e)&&(o._next=o.next,o.next=()=>{const i=o._next();return i.done||(i.value=t(i.value)),i}),o}const Pu=Array.prototype;function Fn(e,n,t,r,o,i){const a=Io(e),s=a!==e&&!Cn(e),l=a[n];if(l!==Pu[n]){const u=l.apply(e,i);return s?xn(u):u}let c=t;a!==e&&(s?c=function(u,m){return t.call(this,nt(e,u),m,e)}:t.length>2&&(c=function(u,m){return t.call(this,u,m,e)}));const d=l.call(a,c,r);return s&&o?o(d):d}function xa(e,n,t,r){const o=Io(e);let i=t;return o!==e&&(Cn(e)?t.length>3&&(i=function(a,s,l){return t.call(this,a,s,l,e)}):i=function(a,s,l){return t.call(this,a,nt(e,s),l,e)}),o[n](i,...r)}function Vo(e,n,t){const r=be(e);sn(r,"iterate",Pr);const o=r[n](...t);return(o===-1||o===!1)&&No(t[0])?(t[0]=be(t[0]),r[n](...t)):o}function ir(e,n,t=[]){jn(),Gi();const r=be(e)[n].apply(e,t);return Vi(),Yn(),r}const Ru=zi("__proto__,__v_isRef,__isVue"),Sl=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(An));function Iu(e){An(e)||(e=String(e));const n=be(this);return sn(n,"has",e),n.hasOwnProperty(e)}class Cl{constructor(n=!1,t=!1){this._isReadonly=n,this._isShallow=t}get(n,t,r){if(t==="__v_skip")return n.__v_skip;const o=this._isReadonly,i=this._isShallow;if(t==="__v_isReactive")return!o;if(t==="__v_isReadonly")return o;if(t==="__v_isShallow")return i;if(t==="__v_raw")return r===(o?i?Hu:bl:i?vl:_l).get(n)||Object.getPrototypeOf(n)===Object.getPrototypeOf(r)?n:void 0;const a=ge(n);if(!o){let l;if(a&&(l=xu[t]))return l;if(t==="hasOwnProperty")return Iu}const s=Reflect.get(n,t,Ve(n)?n:r);if((An(t)?Sl.has(t):Ru(t))||(o||sn(n,"get",t),i))return s;if(Ve(s)){const l=a&&Ao(t)?s:s.value;return o&&Te(l)?zt(l):l}return Te(s)?o?zt(s):Mr(s):s}}class El extends Cl{constructor(n=!1){super(!1,n)}set(n,t,r,o){let i=n[t];const a=ge(n)&&Ao(t);if(!this._isShallow){const c=Gn(i);if(!Cn(r)&&!Gn(r)&&(i=be(i),r=be(r)),!a&&Ve(i)&&!Ve(r))return c||(i.value=r),!0}const s=a?Number(t)<n.length:xe(n,t),l=Reflect.set(n,t,r,Ve(n)?n:o);return n===be(o)&&(s?at(r,i)&&zn(n,"set",t,r):zn(n,"add",t,r)),l}deleteProperty(n,t){const r=xe(n,t);n[t];const o=Reflect.deleteProperty(n,t);return o&&r&&zn(n,"delete",t,void 0),o}has(n,t){const r=Reflect.has(n,t);return(!An(t)||!Sl.has(t))&&sn(n,"has",t),r}ownKeys(n){return sn(n,"iterate",ge(n)?"length":vt),Reflect.ownKeys(n)}}class Nu extends Cl{constructor(n=!1){super(!0,n)}set(n,t){return!0}deleteProperty(n,t){return!0}}const yu=new El,Ou=new Nu,Du=new El(!0);const mi=e=>e,qr=e=>Reflect.getPrototypeOf(e);function wu(e,n,t){return function(...r){const o=this.__v_raw,i=be(o),a=Ut(i),s=e==="entries"||e===Symbol.iterator&&a,l=e==="keys"&&a,c=o[e](...r),d=t?mi:n?Wt:xn;return!n&&sn(i,"iterate",l?hi:vt),$e(Object.create(c),{next(){const{value:u,done:m}=c.next();return m?{value:u,done:m}:{value:s?[d(u[0]),d(u[1])]:d(u),done:m}}})}}function Xr(e){return function(...n){return e==="delete"?!1:e==="clear"?void 0:this}}function Lu(e,n){const t={get(o){const i=this.__v_raw,a=be(i),s=be(o);e||(at(o,s)&&sn(a,"get",o),sn(a,"get",s));const{has:l}=qr(a),c=n?mi:e?Wt:xn;if(l.call(a,o))return c(i.get(o));if(l.call(a,s))return c(i.get(s));i!==a&&i.get(o)},get size(){const o=this.__v_raw;return!e&&sn(be(o),"iterate",vt),o.size},has(o){const i=this.__v_raw,a=be(i),s=be(o);return e||(at(o,s)&&sn(a,"has",o),sn(a,"has",s)),o===s?i.has(o):i.has(o)||i.has(s)},forEach(o,i){const a=this,s=a.__v_raw,l=be(s),c=n?mi:e?Wt:xn;return!e&&sn(l,"iterate",vt),s.forEach((d,u)=>o.call(i,c(d),c(u),a))}};return $e(t,e?{add:Xr("add"),set:Xr("set"),delete:Xr("delete"),clear:Xr("clear")}:{add(o){!n&&!Cn(o)&&!Gn(o)&&(o=be(o));const i=be(this);return qr(i).has.call(i,o)||(i.add(o),zn(i,"add",o,o)),this},set(o,i){!n&&!Cn(i)&&!Gn(i)&&(i=be(i));const a=be(this),{has:s,get:l}=qr(a);let c=s.call(a,o);c||(o=be(o),c=s.call(a,o));const d=l.call(a,o);return a.set(o,i),c?at(i,d)&&zn(a,"set",o,i):zn(a,"add",o,i),this},delete(o){const i=be(this),{has:a,get:s}=qr(i);let l=a.call(i,o);l||(o=be(o),l=a.call(i,o)),s&&s.call(i,o);const c=i.delete(o);return l&&zn(i,"delete",o,void 0),c},clear(){const o=be(this),i=o.size!==0,a=o.clear();return i&&zn(o,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{t[o]=wu(o,e,n)}),t}function Ki(e,n){const t=Lu(e,n);return(r,o,i)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?r:Reflect.get(xe(t,o)&&o in r?t:r,o,i)}const Mu={get:Ki(!1,!1)},Uu={get:Ki(!1,!0)},Fu={get:Ki(!0,!1)};const _l=new WeakMap,vl=new WeakMap,bl=new WeakMap,Hu=new WeakMap;function ku(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Bu(e){return e.__v_skip||!Object.isExtensible(e)?0:ku(cu(e))}function Mr(e){return Gn(e)?e:Qi(e,!1,yu,Mu,_l)}function Tl(e){return Qi(e,!1,Du,Uu,vl)}function zt(e){return Qi(e,!0,Ou,Fu,bl)}function Qi(e,n,t,r,o){if(!Te(e)||e.__v_raw&&!(n&&e.__v_isReactive))return e;const i=Bu(e);if(i===0)return e;const a=o.get(e);if(a)return a;const s=new Proxy(e,i===2?r:t);return o.set(e,s),s}function bt(e){return Gn(e)?bt(e.__v_raw):!!(e&&e.__v_isReactive)}function Gn(e){return!!(e&&e.__v_isReadonly)}function Cn(e){return!!(e&&e.__v_isShallow)}function No(e){return e?!!e.__v_raw:!1}function be(e){const n=e&&e.__v_raw;return n?be(n):e}function gi(e){return!xe(e,"__v_skip")&&Object.isExtensible(e)&&il(e,"__v_skip",!0),e}const xn=e=>Te(e)?Mr(e):e,Wt=e=>Te(e)?zt(e):e;function Ve(e){return e?e.__v_isRef===!0:!1}function Le(e){return xl(e,!1)}function Al(e){return xl(e,!0)}function xl(e,n){return Ve(e)?e:new zu(e,n)}class zu{constructor(n,t){this.dep=new Xi,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?n:be(n),this._value=t?n:xn(n),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(n){const t=this._rawValue,r=this.__v_isShallow||Cn(n)||Gn(n);n=r?n:be(n),at(n,t)&&(this._rawValue=n,this._value=r?n:xn(n),this.dep.trigger())}}function Ye(e){return Ve(e)?e.value:e}const Wu={get:(e,n,t)=>n==="__v_raw"?e:Ye(Reflect.get(e,n,t)),set:(e,n,t,r)=>{const o=e[n];return Ve(o)&&!Ve(t)?(o.value=t,!0):Reflect.set(e,n,t,r)}};function Pl(e){return bt(e)?e:new Proxy(e,Wu)}class $u{constructor(n,t,r){this._object=n,this._key=t,this._defaultValue=r,this.__v_isRef=!0,this._value=void 0,this._raw=be(n);let o=!0,i=n;if(!ge(n)||!Ao(String(t)))do o=!No(i)||Cn(i);while(o&&(i=i.__v_raw));this._shallow=o}get value(){let n=this._object[this._key];return this._shallow&&(n=Ye(n)),this._value=n===void 0?this._defaultValue:n}set value(n){if(this._shallow&&Ve(this._raw[this._key])){const t=this._object[this._key];if(Ve(t)){t.value=n;return}}this._object[this._key]=n}get dep(){return Au(this._raw,this._key)}}class ju{constructor(n){this._getter=n,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function Ur(e,n,t){return Ve(e)?e:Se(e)?new ju(e):Te(e)&&arguments.length>1?Yu(e,n,t):Le(e)}function Yu(e,n,t){return new $u(e,n,t)}class Gu{constructor(n,t,r){this.fn=n,this.setter=t,this._value=void 0,this.dep=new Xi(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=xr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&De!==this)return ul(this,!0),!0}get value(){const n=this.dep.track();return hl(this),n&&(n.version=this.dep.version),this._value}set value(n){this.setter&&this.setter(n)}}function Vu(e,n,t=!1){let r,o;return Se(e)?r=e:(r=e.get,o=e.set),new Gu(r,o,t)}const Kr={},co=new WeakMap;let mt;function qu(e,n=!1,t=mt){if(t){let r=co.get(t);r||co.set(t,r=[]),r.push(e)}}function Xu(e,n,t=Ne){const{immediate:r,deep:o,once:i,scheduler:a,augmentJob:s,call:l}=t,c=x=>o?x:Cn(x)||o===!1||o===0?Wn(x,1):Wn(x);let d,u,m,p,g=!1,h=!1;if(Ve(e)?(u=()=>e.value,g=Cn(e)):bt(e)?(u=()=>c(e),g=!0):ge(e)?(h=!0,g=e.some(x=>bt(x)||Cn(x)),u=()=>e.map(x=>{if(Ve(x))return x.value;if(bt(x))return c(x);if(Se(x))return l?l(x,2):x()})):Se(e)?n?u=l?()=>l(e,2):e:u=()=>{if(m){jn();try{m()}finally{Yn()}}const x=mt;mt=d;try{return l?l(e,3,[p]):e(p)}finally{mt=x}}:u=Ln,n&&o){const x=u,N=o===!0?1/0:o;u=()=>Wn(x(),N)}const C=vu(),S=()=>{d.stop(),C&&C.active&&$i(C.effects,d)};if(i&&n){const x=n;n=(...N)=>{x(...N),S()}}let E=h?new Array(e.length).fill(Kr):Kr;const b=x=>{if(!(!(d.flags&1)||!d.dirty&&!x))if(n){const N=d.run();if(o||g||(h?N.some((U,F)=>at(U,E[F])):at(N,E))){m&&m();const U=mt;mt=d;try{const F=[N,E===Kr?void 0:h&&E[0]===Kr?[]:E,p];E=N,l?l(n,3,F):n(...F)}finally{mt=U}}}else d.run()};return s&&s(b),d=new cl(u),d.scheduler=a?()=>a(b,!1):b,p=x=>qu(x,!1,d),m=d.onStop=()=>{const x=co.get(d);if(x){if(l)l(x,4);else for(const N of x)N();co.delete(d)}},n?r?b(!0):E=d.run():a?a(b.bind(null,!0),!0):d.run(),S.pause=d.pause.bind(d),S.resume=d.resume.bind(d),S.stop=S,S}function Wn(e,n=1/0,t){if(n<=0||!Te(e)||e.__v_skip||(t=t||new Map,(t.get(e)||0)>=n))return e;if(t.set(e,n),n--,Ve(e))Wn(e.value,n,t);else if(ge(e))for(let r=0;r<e.length;r++)Wn(e[r],n,t);else if(nl(e)||Ut(e))e.forEach(r=>{Wn(r,n,t)});else if(ol(e)){for(const r in e)Wn(e[r],n,t);for(const r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&Wn(e[r],n,t)}return e}/**
* @vue/runtime-core v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Fr(e,n,t,r){try{return r?e(...r):e()}catch(o){Hr(o,n,t)}}function Pn(e,n,t,r){if(Se(e)){const o=Fr(e,n,t,r);return o&&tl(o)&&o.catch(i=>{Hr(i,n,t)}),o}if(ge(e)){const o=[];for(let i=0;i<e.length;i++)o.push(Pn(e[i],n,t,r));return o}}function Hr(e,n,t,r=!0){const o=n?n.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:a}=n&&n.appContext.config||Ne;if(n){let s=n.parent;const l=n.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;s;){const d=s.ec;if(d){for(let u=0;u<d.length;u++)if(d[u](e,l,c)===!1)return}s=s.parent}if(i){jn(),Fr(i,null,10,[e,l,c]),Yn();return}}Ku(e,t,o,r,a)}function Ku(e,n,t,r=!0,o=!1){if(o)throw e;console.error(e)}const fn=[];let On=-1;const Ft=[];let tt=null,Dt=0;const Rl=Promise.resolve();let uo=null;function Ji(e){const n=uo||Rl;return e?n.then(this?e.bind(this):e):n}function Qu(e){let n=On+1,t=fn.length;for(;n<t;){const r=n+t>>>1,o=fn[r],i=Rr(o);i<e||i===e&&o.flags&2?n=r+1:t=r}return n}function Zi(e){if(!(e.flags&1)){const n=Rr(e),t=fn[fn.length-1];!t||!(e.flags&2)&&n>=Rr(t)?fn.push(e):fn.splice(Qu(n),0,e),e.flags|=1,Il()}}function Il(){uo||(uo=Rl.then(yl))}function Ju(e){ge(e)?Ft.push(...e):tt&&e.id===-1?tt.splice(Dt+1,0,e):e.flags&1||(Ft.push(e),e.flags|=1),Il()}function Pa(e,n,t=On+1){for(;t<fn.length;t++){const r=fn[t];if(r&&r.flags&2){if(e&&r.id!==e.uid)continue;fn.splice(t,1),t--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function Nl(e){if(Ft.length){const n=[...new Set(Ft)].sort((t,r)=>Rr(t)-Rr(r));if(Ft.length=0,tt){tt.push(...n);return}for(tt=n,Dt=0;Dt<tt.length;Dt++){const t=tt[Dt];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}tt=null,Dt=0}}const Rr=e=>e.id==null?e.flags&2?-1:1/0:e.id;function yl(e){try{for(On=0;On<fn.length;On++){const n=fn[On];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),Fr(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;On<fn.length;On++){const n=fn[On];n&&(n.flags&=-2)}On=-1,fn.length=0,Nl(),uo=null,(fn.length||Ft.length)&&yl()}}let tn=null,Ol=null;function fo(e){const n=tn;return tn=e,Ol=e&&e.type.__scopeId||null,n}function Ht(e,n=tn,t){if(!n||e._n)return e;const r=(...o)=>{r._d&&mo(-1);const i=fo(n);let a;try{a=e(...o)}finally{fo(i),r._d&&mo(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function Dl(e,n){if(tn===null)return e;const t=Lo(tn),r=e.dirs||(e.dirs=[]);for(let o=0;o<n.length;o++){let[i,a,s,l=Ne]=n[o];i&&(Se(i)&&(i={mounted:i,updated:i}),i.deep&&Wn(a),r.push({dir:i,instance:t,value:a,oldValue:void 0,arg:s,modifiers:l}))}return e}function ft(e,n,t,r){const o=e.dirs,i=n&&n.dirs;for(let a=0;a<o.length;a++){const s=o[a];i&&(s.oldValue=i[a].value);let l=s.dir[r];l&&(jn(),Pn(l,t,8,[e.el,s,e,n]),Yn())}}function st(e,n){if(nn){let t=nn.provides;const r=nn.parent&&nn.parent.provides;r===t&&(t=nn.provides=Object.create(r)),t[e]=n}}function qe(e,n,t=!1){const r=ca();if(r||Bt){let o=Bt?Bt._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return t&&Se(n)?n.call(r&&r.proxy):n}}const Zu=Symbol.for("v-scx"),ef=()=>qe(Zu);function ea(e,n){return na(e,null,n)}function Tt(e,n,t){return na(e,n,t)}function na(e,n,t=Ne){const{immediate:r,deep:o,flush:i,once:a}=t,s=$e({},t),l=n&&r||!n&&i!=="post";let c;if(Yt){if(i==="sync"){const p=ef();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=Ln,p.resume=Ln,p.pause=Ln,p}}const d=nn;s.call=(p,g,h)=>Pn(p,d,g,h);let u=!1;i==="post"?s.scheduler=p=>{an(p,d&&d.suspense)}:i!=="sync"&&(u=!0,s.scheduler=(p,g)=>{g?p():Zi(p)}),s.augmentJob=p=>{n&&(p.flags|=4),u&&(p.flags|=2,d&&(p.id=d.uid,p.i=d))};const m=Xu(e,n,s);return Yt&&(c?c.push(m):l&&m()),m}function nf(e,n,t){const r=this.proxy,o=Fe(e)?e.includes(".")?wl(r,e):()=>r[e]:e.bind(r,r);let i;Se(n)?i=n:(i=n.handler,t=n);const a=Br(this),s=na(o,i.bind(r),t);return a(),s}function wl(e,n){const t=n.split(".");return()=>{let r=e;for(let o=0;o<t.length&&r;o++)r=r[t[o]];return r}}const Ll=Symbol("_vte"),Ml=e=>e.__isTeleport,Sr=e=>e&&(e.disabled||e.disabled===""),Ra=e=>e&&(e.defer||e.defer===""),Ia=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Na=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Si=(e,n)=>{const t=e&&e.to;return Fe(t)?n?n(t):null:t},Ul={name:"Teleport",__isTeleport:!0,process(e,n,t,r,o,i,a,s,l,c){const{mc:d,pc:u,pbc:m,o:{insert:p,querySelector:g,createText:h,createComment:C}}=c,S=Sr(n.props);let{shapeFlag:E,children:b,dynamicChildren:x}=n;if(e==null){const N=n.el=h(""),U=n.anchor=h("");p(N,t,r),p(U,t,r);const F=(D,W)=>{E&16&&d(b,D,W,o,i,a,s,l)},$=()=>{const D=n.target=Si(n.props,g),W=Ci(D,n,h,p);D&&(a!=="svg"&&Ia(D)?a="svg":a!=="mathml"&&Na(D)&&(a="mathml"),o&&o.isCE&&(o.ce._teleportTargets||(o.ce._teleportTargets=new Set)).add(D),S||(F(D,W),ro(n,!1)))};S&&(F(t,U),ro(n,!0)),Ra(n.props)?(n.el.__isMounted=!1,an(()=>{$(),delete n.el.__isMounted},i)):$()}else{if(Ra(n.props)&&e.el.__isMounted===!1){an(()=>{Ul.process(e,n,t,r,o,i,a,s,l,c)},i);return}n.el=e.el,n.targetStart=e.targetStart;const N=n.anchor=e.anchor,U=n.target=e.target,F=n.targetAnchor=e.targetAnchor,$=Sr(e.props),D=$?t:U,W=$?N:F;if(a==="svg"||Ia(U)?a="svg":(a==="mathml"||Na(U))&&(a="mathml"),x?(m(e.dynamicChildren,x,D,o,i,a,s),sa(e,n,!0)):l||u(e,n,D,W,o,i,a,s,!1),S)$?n.props&&e.props&&n.props.to!==e.props.to&&(n.props.to=e.props.to):Qr(n,t,N,c,1);else if((n.props&&n.props.to)!==(e.props&&e.props.to)){const J=n.target=Si(n.props,g);J&&Qr(n,J,null,c,0)}else $&&Qr(n,U,F,c,1);ro(n,S)}},remove(e,n,t,{um:r,o:{remove:o}},i){const{shapeFlag:a,children:s,anchor:l,targetStart:c,targetAnchor:d,target:u,props:m}=e;if(u&&(o(c),o(d)),i&&o(l),a&16){const p=i||!Sr(m);for(let g=0;g<s.length;g++){const h=s[g];r(h,n,t,p,!!h.dynamicChildren)}}},move:Qr,hydrate:tf};function Qr(e,n,t,{o:{insert:r},m:o},i=2){i===0&&r(e.targetAnchor,n,t);const{el:a,anchor:s,shapeFlag:l,children:c,props:d}=e,u=i===2;if(u&&r(a,n,t),(!u||Sr(d))&&l&16)for(let m=0;m<c.length;m++)o(c[m],n,t,2);u&&r(s,n,t)}function tf(e,n,t,r,o,i,{o:{nextSibling:a,parentNode:s,querySelector:l,insert:c,createText:d}},u){function m(C,S){let E=S;for(;E;){if(E&&E.nodeType===8){if(E.data==="teleport start anchor")n.targetStart=E;else if(E.data==="teleport anchor"){n.targetAnchor=E,C._lpa=n.targetAnchor&&a(n.targetAnchor);break}}E=a(E)}}function p(C,S){S.anchor=u(a(C),S,s(C),t,r,o,i)}const g=n.target=Si(n.props,l),h=Sr(n.props);if(g){const C=g._lpa||g.firstChild;n.shapeFlag&16&&(h?(p(e,n),m(g,C),n.targetAnchor||Ci(g,n,d,c,s(e)===g?e:null)):(n.anchor=a(e),m(g,C),n.targetAnchor||Ci(g,n,d,c),u(C&&a(C),n,g,t,r,o,i))),ro(n,h)}else h&&n.shapeFlag&16&&(p(e,n),n.targetStart=e,n.targetAnchor=a(e));return n.anchor&&a(n.anchor)}const rf=Ul;function ro(e,n){const t=e.ctx;if(t&&t.ut){let r,o;for(n?(r=e.el,o=e.anchor):(r=e.targetStart,o=e.targetAnchor);r&&r!==o;)r.nodeType===1&&r.setAttribute("data-v-owner",t.uid),r=r.nextSibling;t.ut()}}function Ci(e,n,t,r,o=null){const i=n.targetStart=t(""),a=n.targetAnchor=t("");return i[Ll]=a,e&&(r(i,e,o),r(a,e,o)),a}const Dn=Symbol("_leaveCb"),ar=Symbol("_enterCb");function Fl(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Kt(()=>{e.isMounted=!0}),oa(()=>{e.isUnmounting=!0}),e}const _n=[Function,Array],Hl={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:_n,onEnter:_n,onAfterEnter:_n,onEnterCancelled:_n,onBeforeLeave:_n,onLeave:_n,onAfterLeave:_n,onLeaveCancelled:_n,onBeforeAppear:_n,onAppear:_n,onAfterAppear:_n,onAppearCancelled:_n},kl=e=>{const n=e.subTree;return n.component?kl(n.component):n},of={name:"BaseTransition",props:Hl,setup(e,{slots:n}){const t=ca(),r=Fl();return()=>{const o=n.default&&ta(n.default(),!0);if(!o||!o.length)return;const i=Bl(o),a=be(e),{mode:s}=a;if(r.isLeaving)return qo(i);const l=ya(i);if(!l)return qo(i);let c=Ir(l,a,r,t,u=>c=u);l.type!==en&&xt(l,c);let d=t.subTree&&ya(t.subTree);if(d&&d.type!==en&&!St(d,l)&&kl(t).type!==en){let u=Ir(d,a,r,t);if(xt(d,u),s==="out-in"&&l.type!==en)return r.isLeaving=!0,u.afterLeave=()=>{r.isLeaving=!1,t.job.flags&8||t.update(),delete u.afterLeave,d=void 0},qo(i);s==="in-out"&&l.type!==en?u.delayLeave=(m,p,g)=>{const h=zl(r,d);h[String(d.key)]=d,m[Dn]=()=>{p(),m[Dn]=void 0,delete c.delayedLeave,d=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,d=void 0}}:d=void 0}else d&&(d=void 0);return i}}};function Bl(e){let n=e[0];if(e.length>1){for(const t of e)if(t.type!==en){n=t;break}}return n}const af=of;function zl(e,n){const{leavingVNodes:t}=e;let r=t.get(n.type);return r||(r=Object.create(null),t.set(n.type,r)),r}function Ir(e,n,t,r,o){const{appear:i,mode:a,persisted:s=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:d,onEnterCancelled:u,onBeforeLeave:m,onLeave:p,onAfterLeave:g,onLeaveCancelled:h,onBeforeAppear:C,onAppear:S,onAfterAppear:E,onAppearCancelled:b}=n,x=String(e.key),N=zl(t,e),U=(D,W)=>{D&&Pn(D,r,9,W)},F=(D,W)=>{const J=W[1];U(D,W),ge(D)?D.every(A=>A.length<=1)&&J():D.length<=1&&J()},$={mode:a,persisted:s,beforeEnter(D){let W=l;if(!t.isMounted)if(i)W=C||l;else return;D[Dn]&&D[Dn](!0);const J=N[x];J&&St(e,J)&&J.el[Dn]&&J.el[Dn](),U(W,[D])},enter(D){let W=c,J=d,A=u;if(!t.isMounted)if(i)W=S||c,J=E||d,A=b||u;else return;let H=!1;D[ar]=j=>{H||(H=!0,j?U(A,[D]):U(J,[D]),$.delayedLeave&&$.delayedLeave(),D[ar]=void 0)};const _=D[ar].bind(null,!1);W?F(W,[D,_]):_()},leave(D,W){const J=String(e.key);if(D[ar]&&D[ar](!0),t.isUnmounting)return W();U(m,[D]);let A=!1;D[Dn]=_=>{A||(A=!0,W(),_?U(h,[D]):U(g,[D]),D[Dn]=void 0,N[J]===e&&delete N[J])};const H=D[Dn].bind(null,!1);N[J]=e,p?F(p,[D,H]):H()},clone(D){const W=Ir(D,n,t,r,o);return o&&o(W),W}};return $}function qo(e){if(kr(e))return e=lt(e),e.children=null,e}function ya(e){if(!kr(e))return Ml(e.type)&&e.children?Bl(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:n,children:t}=e;if(t){if(n&16)return t[0];if(n&32&&Se(t.default))return t.default()}}function xt(e,n){e.shapeFlag&6&&e.component?(e.transition=n,xt(e.component.subTree,n)):e.shapeFlag&128?(e.ssContent.transition=n.clone(e.ssContent),e.ssFallback.transition=n.clone(e.ssFallback)):e.transition=n}function ta(e,n=!1,t){let r=[],o=0;for(let i=0;i<e.length;i++){let a=e[i];const s=t==null?a.key:String(t)+String(a.key!=null?a.key:i);a.type===Ge?(a.patchFlag&128&&o++,r=r.concat(ta(a.children,n,s))):(n||a.type!==en)&&r.push(s!=null?lt(a,{key:s}):a)}if(o>1)for(let i=0;i<r.length;i++)r[i].patchFlag=-2;return r}function Xe(e,n){return Se(e)?$e({name:e.name},n,{setup:e}):e}function ra(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Oa(e,n){let t;return!!((t=Object.getOwnPropertyDescriptor(e,n))&&!t.configurable)}const po=new WeakMap;function Cr(e,n,t,r,o=!1){if(ge(e)){e.forEach((h,C)=>Cr(h,n&&(ge(n)?n[C]:n),t,r,o));return}if(kt(r)&&!o){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Cr(e,n,t,r.component.subTree);return}const i=r.shapeFlag&4?Lo(r.component):r.el,a=o?null:i,{i:s,r:l}=e,c=n&&n.r,d=s.refs===Ne?s.refs={}:s.refs,u=s.setupState,m=be(u),p=u===Ne?el:h=>Oa(d,h)?!1:xe(m,h),g=(h,C)=>!(C&&Oa(d,C));if(c!=null&&c!==l){if(Da(n),Fe(c))d[c]=null,p(c)&&(u[c]=null);else if(Ve(c)){const h=n;g(c,h.k)&&(c.value=null),h.k&&(d[h.k]=null)}}if(Se(l))Fr(l,s,12,[a,d]);else{const h=Fe(l),C=Ve(l);if(h||C){const S=()=>{if(e.f){const E=h?p(l)?u[l]:d[l]:g()||!e.k?l.value:d[e.k];if(o)ge(E)&&$i(E,i);else if(ge(E))E.includes(i)||E.push(i);else if(h)d[l]=[i],p(l)&&(u[l]=d[l]);else{const b=[i];g(l,e.k)&&(l.value=b),e.k&&(d[e.k]=b)}}else h?(d[l]=a,p(l)&&(u[l]=a)):C&&(g(l,e.k)&&(l.value=a),e.k&&(d[e.k]=a))};if(a){const E=()=>{S(),po.delete(e)};E.id=-1,po.set(e,E),an(E,t)}else Da(e),S()}}}function Da(e){const n=po.get(e);n&&(n.flags|=8,po.delete(e))}const wa=e=>e.nodeType===8;Ro().requestIdleCallback;Ro().cancelIdleCallback;function sf(e,n){if(wa(e)&&e.data==="["){let t=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(n(r)===!1)break}else if(wa(r))if(r.data==="]"){if(--t===0)break}else r.data==="["&&t++;r=r.nextSibling}}else n(e)}const kt=e=>!!e.type.__asyncLoader;function ye(e){Se(e)&&(e={loader:e});const{loader:n,loadingComponent:t,errorComponent:r,delay:o=200,hydrate:i,timeout:a,suspensible:s=!0,onError:l}=e;let c=null,d,u=0;const m=()=>(u++,c=null,p()),p=()=>{let g;return c||(g=c=n().catch(h=>{if(h=h instanceof Error?h:new Error(String(h)),l)return new Promise((C,S)=>{l(h,()=>C(m()),()=>S(h),u+1)});throw h}).then(h=>g!==c&&c?c:(h&&(h.__esModule||h[Symbol.toStringTag]==="Module")&&(h=h.default),d=h,h)))};return Xe({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(g,h,C){let S=!1;(h.bu||(h.bu=[])).push(()=>S=!0);const E=()=>{S||C()},b=i?()=>{const x=i(E,N=>sf(g,N));x&&(h.bum||(h.bum=[])).push(x)}:E;d?b():p().then(()=>!h.isUnmounted&&b())},get __asyncResolved(){return d},setup(){const g=nn;if(ra(g),d)return()=>Jr(d,g);const h=b=>{c=null,Hr(b,g,13,!r)};if(s&&g.suspense||Yt)return p().then(b=>()=>Jr(b,g)).catch(b=>(h(b),()=>r?Ue(r,{error:b}):null));const C=Le(!1),S=Le(),E=Le(!!o);return o&&setTimeout(()=>{E.value=!1},o),a!=null&&setTimeout(()=>{if(!C.value&&!S.value){const b=new Error(`Async component timed out after ${a}ms.`);h(b),S.value=b}},a),p().then(()=>{C.value=!0,g.parent&&kr(g.parent.vnode)&&g.parent.update()}).catch(b=>{h(b),S.value=b}),()=>{if(C.value&&d)return Jr(d,g);if(S.value&&r)return Ue(r,{error:S.value});if(t&&!E.value)return Jr(t,g)}}})}function Jr(e,n){const{ref:t,props:r,children:o,ce:i}=n.vnode,a=Ue(e,r,o);return a.ref=t,a.ce=i,delete n.vnode.ce,a}const kr=e=>e.type.__isKeepAlive;function lf(e,n){Wl(e,"a",n)}function cf(e,n){Wl(e,"da",n)}function Wl(e,n,t=nn){const r=e.__wdc||(e.__wdc=()=>{let o=t;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(yo(n,r,t),t){let o=t.parent;for(;o&&o.parent;)kr(o.parent.vnode)&&df(r,n,t,o),o=o.parent}}function df(e,n,t,r){const o=yo(n,e,r,!0);jl(()=>{$i(r[n],o)},t)}function yo(e,n,t=nn,r=!1){if(t){const o=t[e]||(t[e]=[]),i=n.__weh||(n.__weh=(...a)=>{jn();const s=Br(t),l=Pn(n,t,e,a);return s(),Yn(),l});return r?o.unshift(i):o.push(i),i}}const qn=e=>(n,t=nn)=>{(!Yt||e==="sp")&&yo(e,(...r)=>n(...r),t)},Oo=qn("bm"),Kt=qn("m"),uf=qn("bu"),$l=qn("u"),oa=qn("bum"),jl=qn("um"),ff=qn("sp"),pf=qn("rtg"),hf=qn("rtc");function mf(e,n=nn){yo("ec",e,n)}const Yl="components";function gf(e,n){return Vl(Yl,e,!0,n)||e}const Gl=Symbol.for("v-ndc");function Sf(e){return Fe(e)?Vl(Yl,e,!1)||e:e||Gl}function Vl(e,n,t=!0,r=!1){const o=tn||nn;if(o){const i=o.type;{const s=tp(i,!1);if(s&&(s===n||s===bn(n)||s===Po(bn(n))))return i}const a=La(o[e]||i[e],n)||La(o.appContext[e],n);return!a&&r?i:a}}function La(e,n){return e&&(e[n]||e[bn(n)]||e[Po(bn(n))])}function Xo(e,n,t,r){let o;const i=t,a=ge(e);if(a||Fe(e)){const s=a&&bt(e);let l=!1,c=!1;s&&(l=!Cn(e),c=Gn(e),e=Io(e)),o=new Array(e.length);for(let d=0,u=e.length;d<u;d++)o[d]=n(l?c?Wt(xn(e[d])):xn(e[d]):e[d],d,void 0,i)}else if(typeof e=="number"){o=new Array(e);for(let s=0;s<e;s++)o[s]=n(s+1,s,void 0,i)}else if(Te(e))if(e[Symbol.iterator])o=Array.from(e,(s,l)=>n(s,l,void 0,i));else{const s=Object.keys(e);o=new Array(s.length);for(let l=0,c=s.length;l<c;l++){const d=s[l];o[l]=n(e[d],d,l,i)}}else o=[];return o}function eb(e,n,t={},r,o){if(tn.ce||tn.parent&&kt(tn.parent)&&tn.parent.ce){const c=Object.keys(t).length>0;return Ke(),$t(Ge,null,[Ue("slot",t,r)],c?-2:64)}let i=e[n];i&&i._c&&(i._d=!1),Ke();const a=i&&ql(i(t)),s=t.key||a&&a.key,l=$t(Ge,{key:(s&&!An(s)?s:`_${n}`)+(!a&&r?"_fb":"")},a||[],a&&e._===1?64:-2);return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),i&&i._c&&(i._d=!0),l}function ql(e){return e.some(n=>jt(n)?!(n.type===en||n.type===Ge&&!ql(n.children)):!0)?e:null}const Ei=e=>e?hc(e)?Lo(e):Ei(e.parent):null,Er=$e(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Ei(e.parent),$root:e=>Ei(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Kl(e),$forceUpdate:e=>e.f||(e.f=()=>{Zi(e.update)}),$nextTick:e=>e.n||(e.n=Ji.bind(e.proxy)),$watch:e=>nf.bind(e)}),Ko=(e,n)=>e!==Ne&&!e.__isScriptSetup&&xe(e,n),Cf={get({_:e},n){if(n==="__v_skip")return!0;const{ctx:t,setupState:r,data:o,props:i,accessCache:a,type:s,appContext:l}=e;if(n[0]!=="$"){const m=a[n];if(m!==void 0)switch(m){case 1:return r[n];case 2:return o[n];case 4:return t[n];case 3:return i[n]}else{if(Ko(r,n))return a[n]=1,r[n];if(o!==Ne&&xe(o,n))return a[n]=2,o[n];if(xe(i,n))return a[n]=3,i[n];if(t!==Ne&&xe(t,n))return a[n]=4,t[n];_i&&(a[n]=0)}}const c=Er[n];let d,u;if(c)return n==="$attrs"&&sn(e.attrs,"get",""),c(e);if((d=s.__cssModules)&&(d=d[n]))return d;if(t!==Ne&&xe(t,n))return a[n]=4,t[n];if(u=l.config.globalProperties,xe(u,n))return u[n]},set({_:e},n,t){const{data:r,setupState:o,ctx:i}=e;return Ko(o,n)?(o[n]=t,!0):r!==Ne&&xe(r,n)?(r[n]=t,!0):xe(e.props,n)||n[0]==="$"&&n.slice(1)in e?!1:(i[n]=t,!0)},has({_:{data:e,setupState:n,accessCache:t,ctx:r,appContext:o,props:i,type:a}},s){let l;return!!(t[s]||e!==Ne&&s[0]!=="$"&&xe(e,s)||Ko(n,s)||xe(i,s)||xe(r,s)||xe(Er,s)||xe(o.config.globalProperties,s)||(l=a.__cssModules)&&l[s])},defineProperty(e,n,t){return t.get!=null?e._.accessCache[n]=0:xe(t,"value")&&this.set(e,n,t.value,null),Reflect.defineProperty(e,n,t)}};function Ma(e){return ge(e)?e.reduce((n,t)=>(n[t]=null,n),{}):e}let _i=!0;function Ef(e){const n=Kl(e),t=e.proxy,r=e.ctx;_i=!1,n.beforeCreate&&Ua(n.beforeCreate,e,"bc");const{data:o,computed:i,methods:a,watch:s,provide:l,inject:c,created:d,beforeMount:u,mounted:m,beforeUpdate:p,updated:g,activated:h,deactivated:C,beforeDestroy:S,beforeUnmount:E,destroyed:b,unmounted:x,render:N,renderTracked:U,renderTriggered:F,errorCaptured:$,serverPrefetch:D,expose:W,inheritAttrs:J,components:A,directives:H,filters:_}=n;if(c&&_f(c,r,null),a)for(const V in a){const re=a[V];Se(re)&&(r[V]=re.bind(t))}if(o){const V=o.call(t,t);Te(V)&&(e.data=Mr(V))}if(_i=!0,i)for(const V in i){const re=i[V],K=Se(re)?re.bind(t,t):Se(re.get)?re.get.bind(t,t):Ln,ue=!Se(re)&&Se(re.set)?re.set.bind(t):Ln,z=Ee({get:K,set:ue});Object.defineProperty(r,V,{enumerable:!0,configurable:!0,get:()=>z.value,set:k=>z.value=k})}if(s)for(const V in s)Xl(s[V],r,t,V);if(l){const V=Se(l)?l.call(t):l;Reflect.ownKeys(V).forEach(re=>{st(re,V[re])})}d&&Ua(d,e,"c");function ae(V,re){ge(re)?re.forEach(K=>V(K.bind(t))):re&&V(re.bind(t))}if(ae(Oo,u),ae(Kt,m),ae(uf,p),ae($l,g),ae(lf,h),ae(cf,C),ae(mf,$),ae(hf,U),ae(pf,F),ae(oa,E),ae(jl,x),ae(ff,D),ge(W))if(W.length){const V=e.exposed||(e.exposed={});W.forEach(re=>{Object.defineProperty(V,re,{get:()=>t[re],set:K=>t[re]=K,enumerable:!0})})}else e.exposed||(e.exposed={});N&&e.render===Ln&&(e.render=N),J!=null&&(e.inheritAttrs=J),A&&(e.components=A),H&&(e.directives=H),D&&ra(e)}function _f(e,n,t=Ln){ge(e)&&(e=vi(e));for(const r in e){const o=e[r];let i;Te(o)?"default"in o?i=qe(o.from||r,o.default,!0):i=qe(o.from||r):i=qe(o),Ve(i)?Object.defineProperty(n,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:a=>i.value=a}):n[r]=i}}function Ua(e,n,t){Pn(ge(e)?e.map(r=>r.bind(n.proxy)):e.bind(n.proxy),n,t)}function Xl(e,n,t,r){let o=r.includes(".")?wl(t,r):()=>t[r];if(Fe(e)){const i=n[e];Se(i)&&Tt(o,i)}else if(Se(e))Tt(o,e.bind(t));else if(Te(e))if(ge(e))e.forEach(i=>Xl(i,n,t,r));else{const i=Se(e.handler)?e.handler.bind(t):n[e.handler];Se(i)&&Tt(o,i,e)}}function Kl(e){const n=e.type,{mixins:t,extends:r}=n,{mixins:o,optionsCache:i,config:{optionMergeStrategies:a}}=e.appContext,s=i.get(n);let l;return s?l=s:!o.length&&!t&&!r?l=n:(l={},o.length&&o.forEach(c=>ho(l,c,a,!0)),ho(l,n,a)),Te(n)&&i.set(n,l),l}function ho(e,n,t,r=!1){const{mixins:o,extends:i}=n;i&&ho(e,i,t,!0),o&&o.forEach(a=>ho(e,a,t,!0));for(const a in n)if(!(r&&a==="expose")){const s=vf[a]||t&&t[a];e[a]=s?s(e[a],n[a]):n[a]}return e}const vf={data:Fa,props:Ha,emits:Ha,methods:ur,computed:ur,beforeCreate:dn,created:dn,beforeMount:dn,mounted:dn,beforeUpdate:dn,updated:dn,beforeDestroy:dn,beforeUnmount:dn,destroyed:dn,unmounted:dn,activated:dn,deactivated:dn,errorCaptured:dn,serverPrefetch:dn,components:ur,directives:ur,watch:Tf,provide:Fa,inject:bf};function Fa(e,n){return n?e?function(){return $e(Se(e)?e.call(this,this):e,Se(n)?n.call(this,this):n)}:n:e}function bf(e,n){return ur(vi(e),vi(n))}function vi(e){if(ge(e)){const n={};for(let t=0;t<e.length;t++)n[e[t]]=e[t];return n}return e}function dn(e,n){return e?[...new Set([].concat(e,n))]:n}function ur(e,n){return e?$e(Object.create(null),e,n):n}function Ha(e,n){return e?ge(e)&&ge(n)?[...new Set([...e,...n])]:$e(Object.create(null),Ma(e),Ma(n??{})):n}function Tf(e,n){if(!e)return n;if(!n)return e;const t=$e(Object.create(null),e);for(const r in n)t[r]=dn(e[r],n[r]);return t}function Ql(){return{app:null,config:{isNativeTag:el,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Af=0;function xf(e,n){return function(r,o=null){Se(r)||(r=$e({},r)),o!=null&&!Te(o)&&(o=null);const i=Ql(),a=new WeakSet,s=[];let l=!1;const c=i.app={_uid:Af++,_component:r,_props:o,_container:null,_context:i,_instance:null,version:op,get config(){return i.config},set config(d){},use(d,...u){return a.has(d)||(d&&Se(d.install)?(a.add(d),d.install(c,...u)):Se(d)&&(a.add(d),d(c,...u))),c},mixin(d){return i.mixins.includes(d)||i.mixins.push(d),c},component(d,u){return u?(i.components[d]=u,c):i.components[d]},directive(d,u){return u?(i.directives[d]=u,c):i.directives[d]},mount(d,u,m){if(!l){const p=c._ceVNode||Ue(r,o);return p.appContext=i,m===!0?m="svg":m===!1&&(m=void 0),e(p,d,m),l=!0,c._container=d,d.__vue_app__=c,Lo(p.component)}},onUnmount(d){s.push(d)},unmount(){l&&(Pn(s,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(d,u){return i.provides[d]=u,c},runWithContext(d){const u=Bt;Bt=c;try{return d()}finally{Bt=u}}};return c}}let Bt=null;const Pf=(e,n)=>n==="modelValue"||n==="model-value"?e.modelModifiers:e[`${n}Modifiers`]||e[`${bn(n)}Modifiers`]||e[`${Rt(n)}Modifiers`];function Rf(e,n,...t){if(e.isUnmounted)return;const r=e.vnode.props||Ne;let o=t;const i=n.startsWith("update:"),a=i&&Pf(r,n.slice(7));a&&(a.trim&&(o=t.map(d=>Fe(d)?d.trim():d)),a.number&&(o=t.map(ji)));let s,l=r[s=$o(n)]||r[s=$o(bn(n))];!l&&i&&(l=r[s=$o(Rt(n))]),l&&Pn(l,e,6,o);const c=r[s+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,Pn(c,e,6,o)}}const If=new WeakMap;function Jl(e,n,t=!1){const r=t?If:n.emitsCache,o=r.get(e);if(o!==void 0)return o;const i=e.emits;let a={},s=!1;if(!Se(e)){const l=c=>{const d=Jl(c,n,!0);d&&(s=!0,$e(a,d))};!t&&n.mixins.length&&n.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!i&&!s?(Te(e)&&r.set(e,null),null):(ge(i)?i.forEach(l=>a[l]=null):$e(a,i),Te(e)&&r.set(e,a),a)}function Do(e,n){return!e||!To(n)?!1:(n=n.slice(2).replace(/Once$/,""),xe(e,n[0].toLowerCase()+n.slice(1))||xe(e,Rt(n))||xe(e,n))}function ka(e){const{type:n,vnode:t,proxy:r,withProxy:o,propsOptions:[i],slots:a,attrs:s,emit:l,render:c,renderCache:d,props:u,data:m,setupState:p,ctx:g,inheritAttrs:h}=e,C=fo(e);let S,E;try{if(t.shapeFlag&4){const x=o||r,N=x;S=wn(c.call(N,x,d,u,p,m,g)),E=s}else{const x=n;S=wn(x.length>1?x(u,{attrs:s,slots:a,emit:l}):x(u,null)),E=n.props?s:Nf(s)}}catch(x){_r.length=0,Hr(x,e,1),S=Ue(en)}let b=S;if(E&&h!==!1){const x=Object.keys(E),{shapeFlag:N}=b;x.length&&N&7&&(i&&x.some(Wi)&&(E=yf(E,i)),b=lt(b,E,!1,!0))}return t.dirs&&(b=lt(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(t.dirs):t.dirs),t.transition&&xt(b,t.transition),S=b,fo(C),S}const Nf=e=>{let n;for(const t in e)(t==="class"||t==="style"||To(t))&&((n||(n={}))[t]=e[t]);return n},yf=(e,n)=>{const t={};for(const r in e)(!Wi(r)||!(r.slice(9)in n))&&(t[r]=e[r]);return t};function Of(e,n,t){const{props:r,children:o,component:i}=e,{props:a,children:s,patchFlag:l}=n,c=i.emitsOptions;if(n.dirs||n.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return r?Ba(r,a,c):!!a;if(l&8){const d=n.dynamicProps;for(let u=0;u<d.length;u++){const m=d[u];if(Zl(a,r,m)&&!Do(c,m))return!0}}}else return(o||s)&&(!s||!s.$stable)?!0:r===a?!1:r?a?Ba(r,a,c):!0:!!a;return!1}function Ba(e,n,t){const r=Object.keys(n);if(r.length!==Object.keys(e).length)return!0;for(let o=0;o<r.length;o++){const i=r[o];if(Zl(n,e,i)&&!Do(t,i))return!0}return!1}function Zl(e,n,t){const r=e[t],o=n[t];return t==="style"&&Te(r)&&Te(o)?!Yi(r,o):r!==o}function Df({vnode:e,parent:n},t){for(;n;){const r=n.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=n.vnode).el=t,n=n.parent;else break}}const ec={},nc=()=>Object.create(ec),tc=e=>Object.getPrototypeOf(e)===ec;function wf(e,n,t,r=!1){const o={},i=nc();e.propsDefaults=Object.create(null),rc(e,n,o,i);for(const a in e.propsOptions[0])a in o||(o[a]=void 0);t?e.props=r?o:Tl(o):e.type.props?e.props=o:e.props=i,e.attrs=i}function Lf(e,n,t,r){const{props:o,attrs:i,vnode:{patchFlag:a}}=e,s=be(o),[l]=e.propsOptions;let c=!1;if((r||a>0)&&!(a&16)){if(a&8){const d=e.vnode.dynamicProps;for(let u=0;u<d.length;u++){let m=d[u];if(Do(e.emitsOptions,m))continue;const p=n[m];if(l)if(xe(i,m))p!==i[m]&&(i[m]=p,c=!0);else{const g=bn(m);o[g]=bi(l,s,g,p,e,!1)}else p!==i[m]&&(i[m]=p,c=!0)}}}else{rc(e,n,o,i)&&(c=!0);let d;for(const u in s)(!n||!xe(n,u)&&((d=Rt(u))===u||!xe(n,d)))&&(l?t&&(t[u]!==void 0||t[d]!==void 0)&&(o[u]=bi(l,s,u,void 0,e,!0)):delete o[u]);if(i!==s)for(const u in i)(!n||!xe(n,u))&&(delete i[u],c=!0)}c&&zn(e.attrs,"set","")}function rc(e,n,t,r){const[o,i]=e.propsOptions;let a=!1,s;if(n)for(let l in n){if(hr(l))continue;const c=n[l];let d;o&&xe(o,d=bn(l))?!i||!i.includes(d)?t[d]=c:(s||(s={}))[d]=c:Do(e.emitsOptions,l)||(!(l in r)||c!==r[l])&&(r[l]=c,a=!0)}if(i){const l=be(t),c=s||Ne;for(let d=0;d<i.length;d++){const u=i[d];t[u]=bi(o,l,u,c[u],e,!xe(c,u))}}return a}function bi(e,n,t,r,o,i){const a=e[t];if(a!=null){const s=xe(a,"default");if(s&&r===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&Se(l)){const{propsDefaults:c}=o;if(t in c)r=c[t];else{const d=Br(o);r=c[t]=l.call(null,n),d()}}else r=l;o.ce&&o.ce._setProp(t,r)}a[0]&&(i&&!s?r=!1:a[1]&&(r===""||r===Rt(t))&&(r=!0))}return r}const Mf=new WeakMap;function oc(e,n,t=!1){const r=t?Mf:n.propsCache,o=r.get(e);if(o)return o;const i=e.props,a={},s=[];let l=!1;if(!Se(e)){const d=u=>{l=!0;const[m,p]=oc(u,n,!0);$e(a,m),p&&s.push(...p)};!t&&n.mixins.length&&n.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}if(!i&&!l)return Te(e)&&r.set(e,Mt),Mt;if(ge(i))for(let d=0;d<i.length;d++){const u=bn(i[d]);za(u)&&(a[u]=Ne)}else if(i)for(const d in i){const u=bn(d);if(za(u)){const m=i[d],p=a[u]=ge(m)||Se(m)?{type:m}:$e({},m),g=p.type;let h=!1,C=!0;if(ge(g))for(let S=0;S<g.length;++S){const E=g[S],b=Se(E)&&E.name;if(b==="Boolean"){h=!0;break}else b==="String"&&(C=!1)}else h=Se(g)&&g.name==="Boolean";p[0]=h,p[1]=C,(h||xe(p,"default"))&&s.push(u)}}const c=[a,s];return Te(e)&&r.set(e,c),c}function za(e){return e[0]!=="$"&&!hr(e)}const ia=e=>e==="_"||e==="_ctx"||e==="$stable",aa=e=>ge(e)?e.map(wn):[wn(e)],Uf=(e,n,t)=>{if(n._n)return n;const r=Ht((...o)=>aa(n(...o)),t);return r._c=!1,r},ic=(e,n,t)=>{const r=e._ctx;for(const o in e){if(ia(o))continue;const i=e[o];if(Se(i))n[o]=Uf(o,i,r);else if(i!=null){const a=aa(i);n[o]=()=>a}}},ac=(e,n)=>{const t=aa(n);e.slots.default=()=>t},sc=(e,n,t)=>{for(const r in n)(t||!ia(r))&&(e[r]=n[r])},Ff=(e,n,t)=>{const r=e.slots=nc();if(e.vnode.shapeFlag&32){const o=n._;o?(sc(r,n,t),t&&il(r,"_",o,!0)):ic(n,r)}else n&&ac(e,n)},Hf=(e,n,t)=>{const{vnode:r,slots:o}=e;let i=!0,a=Ne;if(r.shapeFlag&32){const s=n._;s?t&&s===1?i=!1:sc(o,n,t):(i=!n.$stable,ic(n,o)),a=n}else n&&(ac(e,n),a={default:1});if(i)for(const s in o)!ia(s)&&a[s]==null&&delete o[s]},an=$f;function kf(e){return Bf(e)}function Bf(e,n){const t=Ro();t.__VUE__=!0;const{insert:r,remove:o,patchProp:i,createElement:a,createText:s,createComment:l,setText:c,setElementText:d,parentNode:u,nextSibling:m,setScopeId:p=Ln,insertStaticContent:g}=e,h=(P,y,f,O=null,I=null,v=null,T=void 0,R=null,M=!!y.dynamicChildren)=>{if(P===y)return;P&&!St(P,y)&&(O=G(P),k(P,I,v,!0),P=null),y.patchFlag===-2&&(M=!1,y.dynamicChildren=null);const{type:L,ref:w,shapeFlag:B}=y;switch(L){case wo:C(P,y,f,O);break;case en:S(P,y,f,O);break;case oo:P==null&&E(y,f,O,T);break;case Ge:A(P,y,f,O,I,v,T,R,M);break;default:B&1?N(P,y,f,O,I,v,T,R,M):B&6?H(P,y,f,O,I,v,T,R,M):(B&64||B&128)&&L.process(P,y,f,O,I,v,T,R,M,ie)}w!=null&&I?Cr(w,P&&P.ref,v,y||P,!y):w==null&&P&&P.ref!=null&&Cr(P.ref,null,v,P,!0)},C=(P,y,f,O)=>{if(P==null)r(y.el=s(y.children),f,O);else{const I=y.el=P.el;y.children!==P.children&&c(I,y.children)}},S=(P,y,f,O)=>{P==null?r(y.el=l(y.children||""),f,O):y.el=P.el},E=(P,y,f,O)=>{[P.el,P.anchor]=g(P.children,y,f,O,P.el,P.anchor)},b=({el:P,anchor:y},f,O)=>{let I;for(;P&&P!==y;)I=m(P),r(P,f,O),P=I;r(y,f,O)},x=({el:P,anchor:y})=>{let f;for(;P&&P!==y;)f=m(P),o(P),P=f;o(y)},N=(P,y,f,O,I,v,T,R,M)=>{if(y.type==="svg"?T="svg":y.type==="math"&&(T="mathml"),P==null)U(y,f,O,I,v,T,R,M);else{const L=P.el&&P.el._isVueCE?P.el:null;try{L&&L._beginPatch(),D(P,y,I,v,T,R,M)}finally{L&&L._endPatch()}}},U=(P,y,f,O,I,v,T,R)=>{let M,L;const{props:w,shapeFlag:B,transition:q,dirs:Y}=P;if(M=P.el=a(P.type,v,w&&w.is,w),B&8?d(M,P.children):B&16&&$(P.children,M,null,O,I,Qo(P,v),T,R),Y&&ft(P,null,O,"created"),F(M,P,P.scopeId,T,O),w){for(const he in w)he!=="value"&&!hr(he)&&i(M,he,null,w[he],v,O);"value"in w&&i(M,"value",null,w.value,v),(L=w.onVnodeBeforeMount)&&In(L,O,P)}Y&&ft(P,null,O,"beforeMount");const ee=zf(I,q);ee&&q.beforeEnter(M),r(M,y,f),((L=w&&w.onVnodeMounted)||ee||Y)&&an(()=>{L&&In(L,O,P),ee&&q.enter(M),Y&&ft(P,null,O,"mounted")},I)},F=(P,y,f,O,I)=>{if(f&&p(P,f),O)for(let v=0;v<O.length;v++)p(P,O[v]);if(I){let v=I.subTree;if(y===v||dc(v.type)&&(v.ssContent===y||v.ssFallback===y)){const T=I.vnode;F(P,T,T.scopeId,T.slotScopeIds,I.parent)}}},$=(P,y,f,O,I,v,T,R,M=0)=>{for(let L=M;L<P.length;L++){const w=P[L]=R?Bn(P[L]):wn(P[L]);h(null,w,y,f,O,I,v,T,R)}},D=(P,y,f,O,I,v,T)=>{const R=y.el=P.el;let{patchFlag:M,dynamicChildren:L,dirs:w}=y;M|=P.patchFlag&16;const B=P.props||Ne,q=y.props||Ne;let Y;if(f&&pt(f,!1),(Y=q.onVnodeBeforeUpdate)&&In(Y,f,y,P),w&&ft(y,P,f,"beforeUpdate"),f&&pt(f,!0),(B.innerHTML&&q.innerHTML==null||B.textContent&&q.textContent==null)&&d(R,""),L?W(P.dynamicChildren,L,R,f,O,Qo(y,I),v):T||re(P,y,R,null,f,O,Qo(y,I),v,!1),M>0){if(M&16)J(R,B,q,f,I);else if(M&2&&B.class!==q.class&&i(R,"class",null,q.class,I),M&4&&i(R,"style",B.style,q.style,I),M&8){const ee=y.dynamicProps;for(let he=0;he<ee.length;he++){const ce=ee[he],Re=B[ce],ze=q[ce];(ze!==Re||ce==="value")&&i(R,ce,Re,ze,I,f)}}M&1&&P.children!==y.children&&d(R,y.children)}else!T&&L==null&&J(R,B,q,f,I);((Y=q.onVnodeUpdated)||w)&&an(()=>{Y&&In(Y,f,y,P),w&&ft(y,P,f,"updated")},O)},W=(P,y,f,O,I,v,T)=>{for(let R=0;R<y.length;R++){const M=P[R],L=y[R],w=M.el&&(M.type===Ge||!St(M,L)||M.shapeFlag&198)?u(M.el):f;h(M,L,w,null,O,I,v,T,!0)}},J=(P,y,f,O,I)=>{if(y!==f){if(y!==Ne)for(const v in y)!hr(v)&&!(v in f)&&i(P,v,y[v],null,I,O);for(const v in f){if(hr(v))continue;const T=f[v],R=y[v];T!==R&&v!=="value"&&i(P,v,R,T,I,O)}"value"in f&&i(P,"value",y.value,f.value,I)}},A=(P,y,f,O,I,v,T,R,M)=>{const L=y.el=P?P.el:s(""),w=y.anchor=P?P.anchor:s("");let{patchFlag:B,dynamicChildren:q,slotScopeIds:Y}=y;Y&&(R=R?R.concat(Y):Y),P==null?(r(L,f,O),r(w,f,O),$(y.children||[],f,w,I,v,T,R,M)):B>0&&B&64&&q&&P.dynamicChildren&&P.dynamicChildren.length===q.length?(W(P.dynamicChildren,q,f,I,v,T,R),(y.key!=null||I&&y===I.subTree)&&sa(P,y,!0)):re(P,y,f,w,I,v,T,R,M)},H=(P,y,f,O,I,v,T,R,M)=>{y.slotScopeIds=R,P==null?y.shapeFlag&512?I.ctx.activate(y,f,O,T,M):_(y,f,O,I,v,T,M):j(P,y,M)},_=(P,y,f,O,I,v,T)=>{const R=P.component=Qf(P,O,I);if(kr(P)&&(R.ctx.renderer=ie),Jf(R,!1,T),R.asyncDep){if(I&&I.registerDep(R,ae,T),!P.el){const M=R.subTree=Ue(en);S(null,M,y,f),P.placeholder=M.el}}else ae(R,P,y,f,I,v,T)},j=(P,y,f)=>{const O=y.component=P.component;if(Of(P,y,f))if(O.asyncDep&&!O.asyncResolved){V(O,y,f);return}else O.next=y,O.update();else y.el=P.el,O.vnode=y},ae=(P,y,f,O,I,v,T)=>{const R=()=>{if(P.isMounted){let{next:B,bu:q,u:Y,parent:ee,vnode:he}=P;{const rn=lc(P);if(rn){B&&(B.el=he.el,V(P,B,T)),rn.asyncDep.then(()=>{an(()=>{P.isUnmounted||L()},I)});return}}let ce=B,Re;pt(P,!1),B?(B.el=he.el,V(P,B,T)):B=he,q&&to(q),(Re=B.props&&B.props.onVnodeBeforeUpdate)&&In(Re,ee,B,he),pt(P,!0);const ze=ka(P),ke=P.subTree;P.subTree=ze,h(ke,ze,u(ke.el),G(ke),P,I,v),B.el=ze.el,ce===null&&Df(P,ze.el),Y&&an(Y,I),(Re=B.props&&B.props.onVnodeUpdated)&&an(()=>In(Re,ee,B,he),I)}else{let B;const{el:q,props:Y}=y,{bm:ee,m:he,parent:ce,root:Re,type:ze}=P,ke=kt(y);pt(P,!1),ee&&to(ee),!ke&&(B=Y&&Y.onVnodeBeforeMount)&&In(B,ce,y),pt(P,!0);{Re.ce&&Re.ce._hasShadowRoot()&&Re.ce._injectChildStyle(ze);const rn=P.subTree=ka(P);h(null,rn,f,O,P,I,v),y.el=rn.el}if(he&&an(he,I),!ke&&(B=Y&&Y.onVnodeMounted)){const rn=y;an(()=>In(B,ce,rn),I)}(y.shapeFlag&256||ce&&kt(ce.vnode)&&ce.vnode.shapeFlag&256)&&P.a&&an(P.a,I),P.isMounted=!0,y=f=O=null}};P.scope.on();const M=P.effect=new cl(R);P.scope.off();const L=P.update=M.run.bind(M),w=P.job=M.runIfDirty.bind(M);w.i=P,w.id=P.uid,M.scheduler=()=>Zi(w),pt(P,!0),L()},V=(P,y,f)=>{y.component=P;const O=P.vnode.props;P.vnode=y,P.next=null,Lf(P,y.props,O,f),Hf(P,y.children,f),jn(),Pa(P),Yn()},re=(P,y,f,O,I,v,T,R,M=!1)=>{const L=P&&P.children,w=P?P.shapeFlag:0,B=y.children,{patchFlag:q,shapeFlag:Y}=y;if(q>0){if(q&128){ue(L,B,f,O,I,v,T,R,M);return}else if(q&256){K(L,B,f,O,I,v,T,R,M);return}}Y&8?(w&16&&_e(L,I,v),B!==L&&d(f,B)):w&16?Y&16?ue(L,B,f,O,I,v,T,R,M):_e(L,I,v,!0):(w&8&&d(f,""),Y&16&&$(B,f,O,I,v,T,R,M))},K=(P,y,f,O,I,v,T,R,M)=>{P=P||Mt,y=y||Mt;const L=P.length,w=y.length,B=Math.min(L,w);let q;for(q=0;q<B;q++){const Y=y[q]=M?Bn(y[q]):wn(y[q]);h(P[q],Y,f,null,I,v,T,R,M)}L>w?_e(P,I,v,!0,!1,B):$(y,f,O,I,v,T,R,M,B)},ue=(P,y,f,O,I,v,T,R,M)=>{let L=0;const w=y.length;let B=P.length-1,q=w-1;for(;L<=B&&L<=q;){const Y=P[L],ee=y[L]=M?Bn(y[L]):wn(y[L]);if(St(Y,ee))h(Y,ee,f,null,I,v,T,R,M);else break;L++}for(;L<=B&&L<=q;){const Y=P[B],ee=y[q]=M?Bn(y[q]):wn(y[q]);if(St(Y,ee))h(Y,ee,f,null,I,v,T,R,M);else break;B--,q--}if(L>B){if(L<=q){const Y=q+1,ee=Y<w?y[Y].el:O;for(;L<=q;)h(null,y[L]=M?Bn(y[L]):wn(y[L]),f,ee,I,v,T,R,M),L++}}else if(L>q)for(;L<=B;)k(P[L],I,v,!0),L++;else{const Y=L,ee=L,he=new Map;for(L=ee;L<=q;L++){const Je=y[L]=M?Bn(y[L]):wn(y[L]);Je.key!=null&&he.set(Je.key,L)}let ce,Re=0;const ze=q-ee+1;let ke=!1,rn=0;const Ie=new Array(ze);for(L=0;L<ze;L++)Ie[L]=0;for(L=Y;L<=B;L++){const Je=P[L];if(Re>=ze){k(Je,I,v,!0);continue}let We;if(Je.key!=null)We=he.get(Je.key);else for(ce=ee;ce<=q;ce++)if(Ie[ce-ee]===0&&St(Je,y[ce])){We=ce;break}We===void 0?k(Je,I,v,!0):(Ie[We-ee]=L+1,We>=rn?rn=We:ke=!0,h(Je,y[We],f,null,I,v,T,R,M),Re++)}const ut=ke?Wf(Ie):Mt;for(ce=ut.length-1,L=ze-1;L>=0;L--){const Je=ee+L,We=y[Je],rr=y[Je+1],Gr=Je+1<w?rr.el||cc(rr):O;Ie[L]===0?h(null,We,f,Gr,I,v,T,R,M):ke&&(ce<0||L!==ut[ce]?z(We,f,Gr,2):ce--)}}},z=(P,y,f,O,I=null)=>{const{el:v,type:T,transition:R,children:M,shapeFlag:L}=P;if(L&6){z(P.component.subTree,y,f,O);return}if(L&128){P.suspense.move(y,f,O);return}if(L&64){T.move(P,y,f,ie);return}if(T===Ge){r(v,y,f);for(let B=0;B<M.length;B++)z(M[B],y,f,O);r(P.anchor,y,f);return}if(T===oo){b(P,y,f);return}if(O!==2&&L&1&&R)if(O===0)R.beforeEnter(v),r(v,y,f),an(()=>R.enter(v),I);else{const{leave:B,delayLeave:q,afterLeave:Y}=R,ee=()=>{P.ctx.isUnmounted?o(v):r(v,y,f)},he=()=>{v._isLeaving&&v[Dn](!0),B(v,()=>{ee(),Y&&Y()})};q?q(v,ee,he):he()}else r(v,y,f)},k=(P,y,f,O=!1,I=!1)=>{const{type:v,props:T,ref:R,children:M,dynamicChildren:L,shapeFlag:w,patchFlag:B,dirs:q,cacheIndex:Y}=P;if(B===-2&&(I=!1),R!=null&&(jn(),Cr(R,null,f,P,!0),Yn()),Y!=null&&(y.renderCache[Y]=void 0),w&256){y.ctx.deactivate(P);return}const ee=w&1&&q,he=!kt(P);let ce;if(he&&(ce=T&&T.onVnodeBeforeUnmount)&&In(ce,y,P),w&6)ne(P.component,f,O);else{if(w&128){P.suspense.unmount(f,O);return}ee&&ft(P,null,y,"beforeUnmount"),w&64?P.type.remove(P,y,f,ie,O):L&&!L.hasOnce&&(v!==Ge||B>0&&B&64)?_e(L,y,f,!1,!0):(v===Ge&&B&384||!I&&w&16)&&_e(M,y,f),O&&fe(P)}(he&&(ce=T&&T.onVnodeUnmounted)||ee)&&an(()=>{ce&&In(ce,y,P),ee&&ft(P,null,y,"unmounted")},f)},fe=P=>{const{type:y,el:f,anchor:O,transition:I}=P;if(y===Ge){oe(f,O);return}if(y===oo){x(P);return}const v=()=>{o(f),I&&!I.persisted&&I.afterLeave&&I.afterLeave()};if(P.shapeFlag&1&&I&&!I.persisted){const{leave:T,delayLeave:R}=I,M=()=>T(f,v);R?R(P.el,v,M):M()}else v()},oe=(P,y)=>{let f;for(;P!==y;)f=m(P),o(P),P=f;o(y)},ne=(P,y,f)=>{const{bum:O,scope:I,job:v,subTree:T,um:R,m:M,a:L}=P;Wa(M),Wa(L),O&&to(O),I.stop(),v&&(v.flags|=8,k(T,P,y,f)),R&&an(R,y),an(()=>{P.isUnmounted=!0},y)},_e=(P,y,f,O=!1,I=!1,v=0)=>{for(let T=v;T<P.length;T++)k(P[T],y,f,O,I)},G=P=>{if(P.shapeFlag&6)return G(P.component.subTree);if(P.shapeFlag&128)return P.suspense.next();const y=m(P.anchor||P.el),f=y&&y[Ll];return f?m(f):y};let Q=!1;const X=(P,y,f)=>{let O;P==null?y._vnode&&(k(y._vnode,null,null,!0),O=y._vnode.component):h(y._vnode||null,P,y,null,null,null,f),y._vnode=P,Q||(Q=!0,Pa(O),Nl(),Q=!1)},ie={p:h,um:k,m:z,r:fe,mt:_,mc:$,pc:re,pbc:W,n:G,o:e};return{render:X,hydrate:void 0,createApp:xf(X)}}function Qo({type:e,props:n},t){return t==="svg"&&e==="foreignObject"||t==="mathml"&&e==="annotation-xml"&&n&&n.encoding&&n.encoding.includes("html")?void 0:t}function pt({effect:e,job:n},t){t?(e.flags|=32,n.flags|=4):(e.flags&=-33,n.flags&=-5)}function zf(e,n){return(!e||e&&!e.pendingBranch)&&n&&!n.persisted}function sa(e,n,t=!1){const r=e.children,o=n.children;if(ge(r)&&ge(o))for(let i=0;i<r.length;i++){const a=r[i];let s=o[i];s.shapeFlag&1&&!s.dynamicChildren&&((s.patchFlag<=0||s.patchFlag===32)&&(s=o[i]=Bn(o[i]),s.el=a.el),!t&&s.patchFlag!==-2&&sa(a,s)),s.type===wo&&(s.patchFlag===-1&&(s=o[i]=Bn(s)),s.el=a.el),s.type===en&&!s.el&&(s.el=a.el)}}function Wf(e){const n=e.slice(),t=[0];let r,o,i,a,s;const l=e.length;for(r=0;r<l;r++){const c=e[r];if(c!==0){if(o=t[t.length-1],e[o]<c){n[r]=o,t.push(r);continue}for(i=0,a=t.length-1;i<a;)s=i+a>>1,e[t[s]]<c?i=s+1:a=s;c<e[t[i]]&&(i>0&&(n[r]=t[i-1]),t[i]=r)}}for(i=t.length,a=t[i-1];i-- >0;)t[i]=a,a=n[a];return t}function lc(e){const n=e.subTree.component;if(n)return n.asyncDep&&!n.asyncResolved?n:lc(n)}function Wa(e){if(e)for(let n=0;n<e.length;n++)e[n].flags|=8}function cc(e){if(e.placeholder)return e.placeholder;const n=e.component;return n?cc(n.subTree):null}const dc=e=>e.__isSuspense;function $f(e,n){n&&n.pendingBranch?ge(e)?n.effects.push(...e):n.effects.push(e):Ju(e)}const Ge=Symbol.for("v-fgt"),wo=Symbol.for("v-txt"),en=Symbol.for("v-cmt"),oo=Symbol.for("v-stc"),_r=[];let gn=null;function Ke(e=!1){_r.push(gn=e?null:[])}function jf(){_r.pop(),gn=_r[_r.length-1]||null}let Nr=1;function mo(e,n=!1){Nr+=e,e<0&&gn&&n&&(gn.hasOnce=!0)}function uc(e){return e.dynamicChildren=Nr>0?gn||Mt:null,jf(),Nr>0&&gn&&gn.push(e),e}function vn(e,n,t,r,o,i){return uc(Ce(e,n,t,r,o,i,!0))}function $t(e,n,t,r,o){return uc(Ue(e,n,t,r,o,!0))}function jt(e){return e?e.__v_isVNode===!0:!1}function St(e,n){return e.type===n.type&&e.key===n.key}const fc=({key:e})=>e??null,io=({ref:e,ref_key:n,ref_for:t})=>(typeof e=="number"&&(e=""+e),e!=null?Fe(e)||Ve(e)||Se(e)?{i:tn,r:e,k:n,f:!!t}:e:null);function Ce(e,n=null,t=null,r=0,o=null,i=e===Ge?0:1,a=!1,s=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:n,key:n&&fc(n),ref:n&&io(n),scopeId:Ol,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:tn};return s?(la(l,t),i&128&&e.normalize(l)):t&&(l.shapeFlag|=Fe(t)?8:16),Nr>0&&!a&&gn&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&gn.push(l),l}const Ue=Yf;function Yf(e,n=null,t=null,r=0,o=null,i=!1){if((!e||e===Gl)&&(e=en),jt(e)){const s=lt(e,n,!0);return t&&la(s,t),Nr>0&&!i&&gn&&(s.shapeFlag&6?gn[gn.indexOf(e)]=s:gn.push(s)),s.patchFlag=-2,s}if(rp(e)&&(e=e.__vccOpts),n){n=Gf(n);let{class:s,style:l}=n;s&&!Fe(s)&&(n.class=Ar(s)),Te(l)&&(No(l)&&!ge(l)&&(l=$e({},l)),n.style=Tr(l))}const a=Fe(e)?1:dc(e)?128:Ml(e)?64:Te(e)?4:Se(e)?2:0;return Ce(e,n,t,r,o,a,i,!0)}function Gf(e){return e?No(e)||tc(e)?$e({},e):e:null}function lt(e,n,t=!1,r=!1){const{props:o,ref:i,patchFlag:a,children:s,transition:l}=e,c=n?qf(o||{},n):o,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&fc(c),ref:n&&n.ref?t&&i?ge(i)?i.concat(io(n)):[i,io(n)]:io(n):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:n&&e.type!==Ge?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&lt(e.ssContent),ssFallback:e.ssFallback&&lt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&r&&xt(d,l.clone(d)),d}function go(e=" ",n=0){return Ue(wo,null,e,n)}function Vf(e,n){const t=Ue(oo,null,e);return t.staticCount=n,t}function pc(e="",n=!1){return n?(Ke(),$t(en,null,e)):Ue(en,null,e)}function wn(e){return e==null||typeof e=="boolean"?Ue(en):ge(e)?Ue(Ge,null,e.slice()):jt(e)?Bn(e):Ue(wo,null,String(e))}function Bn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:lt(e)}function la(e,n){let t=0;const{shapeFlag:r}=e;if(n==null)n=null;else if(ge(n))t=16;else if(typeof n=="object")if(r&65){const o=n.default;o&&(o._c&&(o._d=!1),la(e,o()),o._c&&(o._d=!0));return}else{t=32;const o=n._;!o&&!tc(n)?n._ctx=tn:o===3&&tn&&(tn.slots._===1?n._=1:(n._=2,e.patchFlag|=1024))}else Se(n)?(n={default:n,_ctx:tn},t=32):(n=String(n),r&64?(t=16,n=[go(n)]):t=8);e.children=n,e.shapeFlag|=t}function qf(...e){const n={};for(let t=0;t<e.length;t++){const r=e[t];for(const o in r)if(o==="class")n.class!==r.class&&(n.class=Ar([n.class,r.class]));else if(o==="style")n.style=Tr([n.style,r.style]);else if(To(o)){const i=n[o],a=r[o];a&&i!==a&&!(ge(i)&&i.includes(a))&&(n[o]=i?[].concat(i,a):a)}else o!==""&&(n[o]=r[o])}return n}function In(e,n,t,r=null){Pn(e,n,7,[t,r])}const Xf=Ql();let Kf=0;function Qf(e,n,t){const r=e.type,o=(n?n.appContext:e.appContext)||Xf,i={uid:Kf++,vnode:e,type:r,parent:n,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new _u(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(o.provides),ids:n?n.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:oc(r,o),emitsOptions:Jl(r,o),emit:null,emitted:null,propsDefaults:Ne,inheritAttrs:r.inheritAttrs,ctx:Ne,data:Ne,props:Ne,attrs:Ne,slots:Ne,refs:Ne,setupState:Ne,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=n?n.root:i,i.emit=Rf.bind(null,i),e.ce&&e.ce(i),i}let nn=null;const ca=()=>nn||tn;let So,Ti;{const e=Ro(),n=(t,r)=>{let o;return(o=e[t])||(o=e[t]=[]),o.push(r),i=>{o.length>1?o.forEach(a=>a(i)):o[0](i)}};So=n("__VUE_INSTANCE_SETTERS__",t=>nn=t),Ti=n("__VUE_SSR_SETTERS__",t=>Yt=t)}const Br=e=>{const n=nn;return So(e),e.scope.on(),()=>{e.scope.off(),So(n)}},$a=()=>{nn&&nn.scope.off(),So(null)};function hc(e){return e.vnode.shapeFlag&4}let Yt=!1;function Jf(e,n=!1,t=!1){n&&Ti(n);const{props:r,children:o}=e.vnode,i=hc(e);wf(e,r,i,n),Ff(e,o,t||n);const a=i?Zf(e,n):void 0;return n&&Ti(!1),a}function Zf(e,n){const t=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Cf);const{setup:r}=t;if(r){jn();const o=e.setupContext=r.length>1?np(e):null,i=Br(e),a=Fr(r,e,0,[e.props,o]),s=tl(a);if(Yn(),i(),(s||e.sp)&&!kt(e)&&ra(e),s){if(a.then($a,$a),n)return a.then(l=>{ja(e,l)}).catch(l=>{Hr(l,e,0)});e.asyncDep=a}else ja(e,a)}else mc(e)}function ja(e,n,t){Se(n)?e.type.__ssrInlineRender?e.ssrRender=n:e.render=n:Te(n)&&(e.setupState=Pl(n)),mc(e)}function mc(e,n,t){const r=e.type;e.render||(e.render=r.render||Ln);{const o=Br(e);jn();try{Ef(e)}finally{Yn(),o()}}}const ep={get(e,n){return sn(e,"get",""),e[n]}};function np(e){const n=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,ep),slots:e.slots,emit:e.emit,expose:n}}function Lo(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Pl(gi(e.exposed)),{get(n,t){if(t in n)return n[t];if(t in Er)return Er[t](e)},has(n,t){return t in n||t in Er}})):e.proxy}function tp(e,n=!0){return Se(e)?e.displayName||e.name:e.name||n&&e.__name}function rp(e){return Se(e)&&"__vccOpts"in e}const Ee=(e,n)=>Vu(e,n,Yt);function te(e,n,t){try{mo(-1);const r=arguments.length;return r===2?Te(n)&&!ge(n)?jt(n)?Ue(e,null,[n]):Ue(e,n):Ue(e,null,n):(r>3?t=Array.prototype.slice.call(arguments,2):r===3&&jt(t)&&(t=[t]),Ue(e,n,t))}finally{mo(1)}}const op="3.5.28";/**
* @vue/runtime-dom v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ai;const Ya=typeof window<"u"&&window.trustedTypes;if(Ya)try{Ai=Ya.createPolicy("vue",{createHTML:e=>e})}catch{}const gc=Ai?e=>Ai.createHTML(e):e=>e,ip="http://www.w3.org/2000/svg",ap="http://www.w3.org/1998/Math/MathML",kn=typeof document<"u"?document:null,Ga=kn&&kn.createElement("template"),sp={insert:(e,n,t)=>{n.insertBefore(e,t||null)},remove:e=>{const n=e.parentNode;n&&n.removeChild(e)},createElement:(e,n,t,r)=>{const o=n==="svg"?kn.createElementNS(ip,e):n==="mathml"?kn.createElementNS(ap,e):t?kn.createElement(e,{is:t}):kn.createElement(e);return e==="select"&&r&&r.multiple!=null&&o.setAttribute("multiple",r.multiple),o},createText:e=>kn.createTextNode(e),createComment:e=>kn.createComment(e),setText:(e,n)=>{e.nodeValue=n},setElementText:(e,n)=>{e.textContent=n},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>kn.querySelector(e),setScopeId(e,n){e.setAttribute(n,"")},insertStaticContent(e,n,t,r,o,i){const a=t?t.previousSibling:n.lastChild;if(o&&(o===i||o.nextSibling))for(;n.insertBefore(o.cloneNode(!0),t),!(o===i||!(o=o.nextSibling)););else{Ga.innerHTML=gc(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const s=Ga.content;if(r==="svg"||r==="mathml"){const l=s.firstChild;for(;l.firstChild;)s.appendChild(l.firstChild);s.removeChild(l)}n.insertBefore(s,t)}return[a?a.nextSibling:n.firstChild,t?t.previousSibling:n.lastChild]}},Qn="transition",sr="animation",Gt=Symbol("_vtc"),Sc={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Cc=$e({},Hl,Sc),lp=e=>(e.displayName="Transition",e.props=Cc,e),Ec=lp((e,{slots:n})=>te(af,_c(e),n)),ht=(e,n=[])=>{ge(e)?e.forEach(t=>t(...n)):e&&e(...n)},Va=e=>e?ge(e)?e.some(n=>n.length>1):e.length>1:!1;function _c(e){const n={};for(const A in e)A in Sc||(n[A]=e[A]);if(e.css===!1)return n;const{name:t="v",type:r,duration:o,enterFromClass:i=`${t}-enter-from`,enterActiveClass:a=`${t}-enter-active`,enterToClass:s=`${t}-enter-to`,appearFromClass:l=i,appearActiveClass:c=a,appearToClass:d=s,leaveFromClass:u=`${t}-leave-from`,leaveActiveClass:m=`${t}-leave-active`,leaveToClass:p=`${t}-leave-to`}=e,g=cp(o),h=g&&g[0],C=g&&g[1],{onBeforeEnter:S,onEnter:E,onEnterCancelled:b,onLeave:x,onLeaveCancelled:N,onBeforeAppear:U=S,onAppear:F=E,onAppearCancelled:$=b}=n,D=(A,H,_,j)=>{A._enterCancelled=j,et(A,H?d:s),et(A,H?c:a),_&&_()},W=(A,H)=>{A._isLeaving=!1,et(A,u),et(A,p),et(A,m),H&&H()},J=A=>(H,_)=>{const j=A?F:E,ae=()=>D(H,A,_);ht(j,[H,ae]),qa(()=>{et(H,A?l:i),yn(H,A?d:s),Va(j)||Xa(H,r,h,ae)})};return $e(n,{onBeforeEnter(A){ht(S,[A]),yn(A,i),yn(A,a)},onBeforeAppear(A){ht(U,[A]),yn(A,l),yn(A,c)},onEnter:J(!1),onAppear:J(!0),onLeave(A,H){A._isLeaving=!0;const _=()=>W(A,H);yn(A,u),A._enterCancelled?(yn(A,m),xi(A)):(xi(A),yn(A,m)),qa(()=>{A._isLeaving&&(et(A,u),yn(A,p),Va(x)||Xa(A,r,C,_))}),ht(x,[A,_])},onEnterCancelled(A){D(A,!1,void 0,!0),ht(b,[A])},onAppearCancelled(A){D(A,!0,void 0,!0),ht($,[A])},onLeaveCancelled(A){W(A),ht(N,[A])}})}function cp(e){if(e==null)return null;if(Te(e))return[Jo(e.enter),Jo(e.leave)];{const n=Jo(e);return[n,n]}}function Jo(e){return fu(e)}function yn(e,n){n.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[Gt]||(e[Gt]=new Set)).add(n)}function et(e,n){n.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const t=e[Gt];t&&(t.delete(n),t.size||(e[Gt]=void 0))}function qa(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let dp=0;function Xa(e,n,t,r){const o=e._endId=++dp,i=()=>{o===e._endId&&r()};if(t!=null)return setTimeout(i,t);const{type:a,timeout:s,propCount:l}=vc(e,n);if(!a)return r();const c=a+"end";let d=0;const u=()=>{e.removeEventListener(c,m),i()},m=p=>{p.target===e&&++d>=l&&u()};setTimeout(()=>{d<l&&u()},s+1),e.addEventListener(c,m)}function vc(e,n){const t=window.getComputedStyle(e),r=g=>(t[g]||"").split(", "),o=r(`${Qn}Delay`),i=r(`${Qn}Duration`),a=Ka(o,i),s=r(`${sr}Delay`),l=r(`${sr}Duration`),c=Ka(s,l);let d=null,u=0,m=0;n===Qn?a>0&&(d=Qn,u=a,m=i.length):n===sr?c>0&&(d=sr,u=c,m=l.length):(u=Math.max(a,c),d=u>0?a>c?Qn:sr:null,m=d?d===Qn?i.length:l.length:0);const p=d===Qn&&/\b(?:transform|all)(?:,|$)/.test(r(`${Qn}Property`).toString());return{type:d,timeout:u,propCount:m,hasTransform:p}}function Ka(e,n){for(;e.length<n.length;)e=e.concat(e);return Math.max(...n.map((t,r)=>Qa(t)+Qa(e[r])))}function Qa(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function xi(e){return(e?e.ownerDocument:document).body.offsetHeight}function up(e,n,t){const r=e[Gt];r&&(n=(n?[n,...r]:[...r]).join(" ")),n==null?e.removeAttribute("class"):t?e.setAttribute("class",n):e.className=n}const Co=Symbol("_vod"),bc=Symbol("_vsh"),fp={name:"show",beforeMount(e,{value:n},{transition:t}){e[Co]=e.style.display==="none"?"":e.style.display,t&&n?t.beforeEnter(e):lr(e,n)},mounted(e,{value:n},{transition:t}){t&&n&&t.enter(e)},updated(e,{value:n,oldValue:t},{transition:r}){!n!=!t&&(r?n?(r.beforeEnter(e),lr(e,!0),r.enter(e)):r.leave(e,()=>{lr(e,!1)}):lr(e,n))},beforeUnmount(e,{value:n}){lr(e,n)}};function lr(e,n){e.style.display=n?e[Co]:"none",e[bc]=!n}const pp=Symbol(""),hp=/(?:^|;)\s*display\s*:/;function mp(e,n,t){const r=e.style,o=Fe(t);let i=!1;if(t&&!o){if(n)if(Fe(n))for(const a of n.split(";")){const s=a.slice(0,a.indexOf(":")).trim();t[s]==null&&ao(r,s,"")}else for(const a in n)t[a]==null&&ao(r,a,"");for(const a in t)a==="display"&&(i=!0),ao(r,a,t[a])}else if(o){if(n!==t){const a=r[pp];a&&(t+=";"+a),r.cssText=t,i=hp.test(t)}}else n&&e.removeAttribute("style");Co in e&&(e[Co]=i?r.display:"",e[bc]&&(r.display="none"))}const Ja=/\s*!important$/;function ao(e,n,t){if(ge(t))t.forEach(r=>ao(e,n,r));else if(t==null&&(t=""),n.startsWith("--"))e.setProperty(n,t);else{const r=gp(e,n);Ja.test(t)?e.setProperty(Rt(r),t.replace(Ja,""),"important"):e[r]=t}}const Za=["Webkit","Moz","ms"],Zo={};function gp(e,n){const t=Zo[n];if(t)return t;let r=bn(n);if(r!=="filter"&&r in e)return Zo[n]=r;r=Po(r);for(let o=0;o<Za.length;o++){const i=Za[o]+r;if(i in e)return Zo[n]=i}return n}const es="http://www.w3.org/1999/xlink";function ns(e,n,t,r,o,i=Cu(n)){r&&n.startsWith("xlink:")?t==null?e.removeAttributeNS(es,n.slice(6,n.length)):e.setAttributeNS(es,n,t):t==null||i&&!al(t)?e.removeAttribute(n):e.setAttribute(n,i?"":An(t)?String(t):t)}function ts(e,n,t,r,o){if(n==="innerHTML"||n==="textContent"){t!=null&&(e[n]=n==="innerHTML"?gc(t):t);return}const i=e.tagName;if(n==="value"&&i!=="PROGRESS"&&!i.includes("-")){const s=i==="OPTION"?e.getAttribute("value")||"":e.value,l=t==null?e.type==="checkbox"?"on":"":String(t);(s!==l||!("_value"in e))&&(e.value=l),t==null&&e.removeAttribute(n),e._value=t;return}let a=!1;if(t===""||t==null){const s=typeof e[n];s==="boolean"?t=al(t):t==null&&s==="string"?(t="",a=!0):s==="number"&&(t=0,a=!0)}try{e[n]=t}catch{}a&&e.removeAttribute(o||n)}function wt(e,n,t,r){e.addEventListener(n,t,r)}function Sp(e,n,t,r){e.removeEventListener(n,t,r)}const rs=Symbol("_vei");function Cp(e,n,t,r,o=null){const i=e[rs]||(e[rs]={}),a=i[n];if(r&&a)a.value=r;else{const[s,l]=Ep(n);if(r){const c=i[n]=bp(r,o);wt(e,s,c,l)}else a&&(Sp(e,s,a,l),i[n]=void 0)}}const os=/(?:Once|Passive|Capture)$/;function Ep(e){let n;if(os.test(e)){n={};let r;for(;r=e.match(os);)e=e.slice(0,e.length-r[0].length),n[r[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):Rt(e.slice(2)),n]}let ei=0;const _p=Promise.resolve(),vp=()=>ei||(_p.then(()=>ei=0),ei=Date.now());function bp(e,n){const t=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=t.attached)return;Pn(Tp(r,t.value),n,5,[r])};return t.value=e,t.attached=vp(),t}function Tp(e,n){if(ge(n)){const t=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{t.call(e),e._stopped=!0},n.map(r=>o=>!o._stopped&&r&&r(o))}else return n}const is=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Ap=(e,n,t,r,o,i)=>{const a=o==="svg";n==="class"?up(e,r,a):n==="style"?mp(e,t,r):To(n)?Wi(n)||Cp(e,n,t,r,i):(n[0]==="."?(n=n.slice(1),!0):n[0]==="^"?(n=n.slice(1),!1):xp(e,n,r,a))?(ts(e,n,r),!e.tagName.includes("-")&&(n==="value"||n==="checked"||n==="selected")&&ns(e,n,r,a,i,n!=="value")):e._isVueCE&&(/[A-Z]/.test(n)||!Fe(r))?ts(e,bn(n),r,i,n):(n==="true-value"?e._trueValue=r:n==="false-value"&&(e._falseValue=r),ns(e,n,r,a))};function xp(e,n,t,r){if(r)return!!(n==="innerHTML"||n==="textContent"||n in e&&is(n)&&Se(t));if(n==="spellcheck"||n==="draggable"||n==="translate"||n==="autocorrect"||n==="sandbox"&&e.tagName==="IFRAME"||n==="form"||n==="list"&&e.tagName==="INPUT"||n==="type"&&e.tagName==="TEXTAREA")return!1;if(n==="width"||n==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return is(n)&&Fe(t)?!1:n in e}const Tc=new WeakMap,Ac=new WeakMap,Eo=Symbol("_moveCb"),as=Symbol("_enterCb"),Pp=e=>(delete e.props.mode,e),Rp=Pp({name:"TransitionGroup",props:$e({},Cc,{tag:String,moveClass:String}),setup(e,{slots:n}){const t=ca(),r=Fl();let o,i;return $l(()=>{if(!o.length)return;const a=e.moveClass||`${e.name||"v"}-move`;if(!Dp(o[0].el,t.vnode.el,a)){o=[];return}o.forEach(Np),o.forEach(yp);const s=o.filter(Op);xi(t.vnode.el),s.forEach(l=>{const c=l.el,d=c.style;yn(c,a),d.transform=d.webkitTransform=d.transitionDuration="";const u=c[Eo]=m=>{m&&m.target!==c||(!m||m.propertyName.endsWith("transform"))&&(c.removeEventListener("transitionend",u),c[Eo]=null,et(c,a))};c.addEventListener("transitionend",u)}),o=[]}),()=>{const a=be(e),s=_c(a);let l=a.tag||Ge;if(o=[],i)for(let c=0;c<i.length;c++){const d=i[c];d.el&&d.el instanceof Element&&(o.push(d),xt(d,Ir(d,s,r,t)),Tc.set(d,xc(d.el)))}i=n.default?ta(n.default()):[];for(let c=0;c<i.length;c++){const d=i[c];d.key!=null&&xt(d,Ir(d,s,r,t))}return Ue(l,null,i)}}}),Ip=Rp;function Np(e){const n=e.el;n[Eo]&&n[Eo](),n[as]&&n[as]()}function yp(e){Ac.set(e,xc(e.el))}function Op(e){const n=Tc.get(e),t=Ac.get(e),r=n.left-t.left,o=n.top-t.top;if(r||o){const i=e.el,a=i.style,s=i.getBoundingClientRect();let l=1,c=1;return i.offsetWidth&&(l=s.width/i.offsetWidth),i.offsetHeight&&(c=s.height/i.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(c)||c===0)&&(c=1),Math.abs(l-1)<.01&&(l=1),Math.abs(c-1)<.01&&(c=1),a.transform=a.webkitTransform=`translate(${r/l}px,${o/c}px)`,a.transitionDuration="0s",e}}function xc(e){const n=e.getBoundingClientRect();return{left:n.left,top:n.top}}function Dp(e,n,t){const r=e.cloneNode(),o=e[Gt];o&&o.forEach(s=>{s.split(/\s+/).forEach(l=>l&&r.classList.remove(l))}),t.split(/\s+/).forEach(s=>s&&r.classList.add(s)),r.style.display="none";const i=n.nodeType===1?n:n.parentNode;i.appendChild(r);const{hasTransform:a}=vc(r);return i.removeChild(r),a}const ss=e=>{const n=e.props["onUpdate:modelValue"]||!1;return ge(n)?t=>to(n,t):n};function wp(e){e.target.composing=!0}function ls(e){const n=e.target;n.composing&&(n.composing=!1,n.dispatchEvent(new Event("input")))}const ni=Symbol("_assign");function cs(e,n,t){return n&&(e=e.trim()),t&&(e=ji(e)),e}const Lp={created(e,{modifiers:{lazy:n,trim:t,number:r}},o){e[ni]=ss(o);const i=r||o.props&&o.props.type==="number";wt(e,n?"change":"input",a=>{a.target.composing||e[ni](cs(e.value,t,i))}),(t||i)&&wt(e,"change",()=>{e.value=cs(e.value,t,i)}),n||(wt(e,"compositionstart",wp),wt(e,"compositionend",ls),wt(e,"change",ls))},mounted(e,{value:n}){e.value=n??""},beforeUpdate(e,{value:n,oldValue:t,modifiers:{lazy:r,trim:o,number:i}},a){if(e[ni]=ss(a),e.composing)return;const s=(i||e.type==="number")&&!/^0\d/.test(e.value)?ji(e.value):e.value,l=n??"";s!==l&&(document.activeElement===e&&e.type!=="range"&&(r&&n===t||o&&e.value.trim()===l)||(e.value=l))}},Mp=["ctrl","shift","alt","meta"],Up={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,n)=>Mp.some(t=>e[`${t}Key`]&&!n.includes(t))},Pi=(e,n)=>{if(!e)return e;const t=e._withMods||(e._withMods={}),r=n.join(".");return t[r]||(t[r]=((o,...i)=>{for(let a=0;a<n.length;a++){const s=Up[n[a]];if(s&&s(o,n))return}return e(o,...i)}))},Fp=$e({patchProp:Ap},sp);let ds;function Hp(){return ds||(ds=kf(Fp))}const kp=((...e)=>{const n=Hp().createApp(...e),{mount:t}=n;return n.mount=r=>{const o=zp(r);if(!o)return;const i=n._component;!Se(i)&&!i.render&&!i.template&&(i.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const a=t(o,!1,Bp(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),a},n});function Bp(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function zp(e){return Fe(e)?document.querySelector(e):e}function Wp(e){let n=".",t="__",r="--",o;if(e){let g=e.blockPrefix;g&&(n=g),g=e.elementPrefix,g&&(t=g),g=e.modifierPrefix,g&&(r=g)}const i={install(g){o=g.c;const h=g.context;h.bem={},h.bem.b=null,h.bem.els=null}};function a(g){let h,C;return{before(S){h=S.bem.b,C=S.bem.els,S.bem.els=null},after(S){S.bem.b=h,S.bem.els=C},$({context:S,props:E}){return g=typeof g=="string"?g:g({context:S,props:E}),S.bem.b=g,`${(E==null?void 0:E.bPrefix)||n}${S.bem.b}`}}}function s(g){let h;return{before(C){h=C.bem.els},after(C){C.bem.els=h},$({context:C,props:S}){return g=typeof g=="string"?g:g({context:C,props:S}),C.bem.els=g.split(",").map(E=>E.trim()),C.bem.els.map(E=>`${(S==null?void 0:S.bPrefix)||n}${C.bem.b}${t}${E}`).join(", ")}}}function l(g){return{$({context:h,props:C}){g=typeof g=="string"?g:g({context:h,props:C});const S=g.split(",").map(x=>x.trim());function E(x){return S.map(N=>`&${(C==null?void 0:C.bPrefix)||n}${h.bem.b}${x!==void 0?`${t}${x}`:""}${r}${N}`).join(", ")}const b=h.bem.els;return b!==null?E(b[0]):E()}}}function c(g){return{$({context:h,props:C}){g=typeof g=="string"?g:g({context:h,props:C});const S=h.bem.els;return`&:not(${(C==null?void 0:C.bPrefix)||n}${h.bem.b}${S!==null&&S.length>0?`${t}${S[0]}`:""}${r}${g})`}}}return Object.assign(i,{cB:((...g)=>o(a(g[0]),g[1],g[2])),cE:((...g)=>o(s(g[0]),g[1],g[2])),cM:((...g)=>o(l(g[0]),g[1],g[2])),cNotM:((...g)=>o(c(g[0]),g[1],g[2]))}),i}function $p(e){let n=0;for(let t=0;t<e.length;++t)e[t]==="&"&&++n;return n}const Pc=/\s*,(?![^(]*\))\s*/g,jp=/\s+/g;function Yp(e,n){const t=[];return n.split(Pc).forEach(r=>{let o=$p(r);if(o){if(o===1){e.forEach(a=>{t.push(r.replace("&",a))});return}}else{e.forEach(a=>{t.push((a&&a+" ")+r)});return}let i=[r];for(;o--;){const a=[];i.forEach(s=>{e.forEach(l=>{a.push(s.replace("&",l))})}),i=a}i.forEach(a=>t.push(a))}),t}function Gp(e,n){const t=[];return n.split(Pc).forEach(r=>{e.forEach(o=>{t.push((o&&o+" ")+r)})}),t}function Vp(e){let n=[""];return e.forEach(t=>{t=t&&t.trim(),t&&(t.includes("&")?n=Yp(n,t):n=Gp(n,t))}),n.join(", ").replace(jp," ")}function us(e){if(!e)return;const n=e.parentElement;n&&n.removeChild(e)}function Mo(e,n){return(n??document.head).querySelector(`style[cssr-id="${e}"]`)}function qp(e){const n=document.createElement("style");return n.setAttribute("cssr-id",e),n}function Zr(e){return e?/^\s*@(s|m)/.test(e):!1}const Xp=/[A-Z]/g;function Rc(e){return e.replace(Xp,n=>"-"+n.toLowerCase())}function Kp(e,n="  "){return typeof e=="object"&&e!==null?` {
`+Object.entries(e).map(t=>n+`  ${Rc(t[0])}: ${t[1]};`).join(`
`)+`
`+n+"}":`: ${e};`}function Qp(e,n,t){return typeof e=="function"?e({context:n.context,props:t}):e}function fs(e,n,t,r){if(!n)return"";const o=Qp(n,t,r);if(!o)return"";if(typeof o=="string")return`${e} {
${o}
}`;const i=Object.keys(o);if(i.length===0)return t.config.keepEmptyBlock?e+` {
}`:"";const a=e?[e+" {"]:[];return i.forEach(s=>{const l=o[s];if(s==="raw"){a.push(`
`+l+`
`);return}s=Rc(s),l!=null&&a.push(`  ${s}${Kp(l)}`)}),e&&a.push("}"),a.join(`
`)}function Ri(e,n,t){e&&e.forEach(r=>{if(Array.isArray(r))Ri(r,n,t);else if(typeof r=="function"){const o=r(n);Array.isArray(o)?Ri(o,n,t):o&&t(o)}else r&&t(r)})}function Ic(e,n,t,r,o){const i=e.$;let a="";if(!i||typeof i=="string")Zr(i)?a=i:n.push(i);else if(typeof i=="function"){const c=i({context:r.context,props:o});Zr(c)?a=c:n.push(c)}else if(i.before&&i.before(r.context),!i.$||typeof i.$=="string")Zr(i.$)?a=i.$:n.push(i.$);else if(i.$){const c=i.$({context:r.context,props:o});Zr(c)?a=c:n.push(c)}const s=Vp(n),l=fs(s,e.props,r,o);a?t.push(`${a} {`):l.length&&t.push(l),e.children&&Ri(e.children,{context:r.context,props:o},c=>{if(typeof c=="string"){const d=fs(s,{raw:c},r,o);t.push(d)}else Ic(c,n,t,r,o)}),n.pop(),a&&t.push("}"),i&&i.after&&i.after(r.context)}function Jp(e,n,t){const r=[];return Ic(e,[],r,n,t),r.join(`

`)}function yr(e){for(var n=0,t,r=0,o=e.length;o>=4;++r,o-=4)t=e.charCodeAt(r)&255|(e.charCodeAt(++r)&255)<<8|(e.charCodeAt(++r)&255)<<16|(e.charCodeAt(++r)&255)<<24,t=(t&65535)*1540483477+((t>>>16)*59797<<16),t^=t>>>24,n=(t&65535)*1540483477+((t>>>16)*59797<<16)^(n&65535)*1540483477+((n>>>16)*59797<<16);switch(o){case 3:n^=(e.charCodeAt(r+2)&255)<<16;case 2:n^=(e.charCodeAt(r+1)&255)<<8;case 1:n^=e.charCodeAt(r)&255,n=(n&65535)*1540483477+((n>>>16)*59797<<16)}return n^=n>>>13,n=(n&65535)*1540483477+((n>>>16)*59797<<16),((n^n>>>15)>>>0).toString(36)}typeof window<"u"&&(window.__cssrContext={});function Zp(e,n,t,r){const{els:o}=n;if(t===void 0)o.forEach(us),n.els=[];else{const i=Mo(t,r);i&&o.includes(i)&&(us(i),n.els=o.filter(a=>a!==i))}}function ps(e,n){e.push(n)}function eh(e,n,t,r,o,i,a,s,l){let c;if(t===void 0&&(c=n.render(r),t=yr(c)),l){l.adapter(t,c??n.render(r));return}s===void 0&&(s=document.head);const d=Mo(t,s);if(d!==null&&!i)return d;const u=d??qp(t);if(c===void 0&&(c=n.render(r)),u.textContent=c,d!==null)return d;if(a){const m=s.querySelector(`meta[name="${a}"]`);if(m)return s.insertBefore(u,m),ps(n.els,u),u}return o?s.insertBefore(u,s.querySelector("style, link")):s.appendChild(u),ps(n.els,u),u}function nh(e){return Jp(this,this.instance,e)}function th(e={}){const{id:n,ssr:t,props:r,head:o=!1,force:i=!1,anchorMetaName:a,parent:s}=e;return eh(this.instance,this,n,r,o,i,a,s,t)}function rh(e={}){const{id:n,parent:t}=e;Zp(this.instance,this,n,t)}const eo=function(e,n,t,r){return{instance:e,$:n,props:t,children:r,els:[],render:nh,mount:th,unmount:rh}},oh=function(e,n,t,r){return Array.isArray(n)?eo(e,{$:null},null,n):Array.isArray(t)?eo(e,n,null,t):Array.isArray(r)?eo(e,n,t,r):eo(e,n,t,null)};function ih(e={}){const n={c:((...t)=>oh(n,...t)),use:(t,...r)=>t.install(n,...r),find:Mo,context:{},config:e};return n}function ah(e,n){if(e===void 0)return!1;if(n){const{context:{ids:t}}=n;return t.has(e)}return Mo(e)!==null}const sh="n",lh=`.${sh}-`,ch="__",dh="--",Nc=ih(),yc=Wp({blockPrefix:lh,elementPrefix:ch,modifierPrefix:dh});Nc.use(yc);const{c:Pe,find:nb}=Nc,{cB:Ze,cE:Me,cM:Qe,cNotM:Oc}=yc,tb=(...e)=>Pe(">",[Ze(...e)]);function Jn(e,n){return e+(n==="default"?"":n.replace(/^[a-z]/,t=>t.toUpperCase()))}function hs(e,n){let{target:t}=e;for(;t;){if(t.dataset&&t.dataset[n]!==void 0)return!0;t=t.parentElement}return!1}const ms={aliceblue:"#F0F8FF",antiquewhite:"#FAEBD7",aqua:"#0FF",aquamarine:"#7FFFD4",azure:"#F0FFFF",beige:"#F5F5DC",bisque:"#FFE4C4",black:"#000",blanchedalmond:"#FFEBCD",blue:"#00F",blueviolet:"#8A2BE2",brown:"#A52A2A",burlywood:"#DEB887",cadetblue:"#5F9EA0",chartreuse:"#7FFF00",chocolate:"#D2691E",coral:"#FF7F50",cornflowerblue:"#6495ED",cornsilk:"#FFF8DC",crimson:"#DC143C",cyan:"#0FF",darkblue:"#00008B",darkcyan:"#008B8B",darkgoldenrod:"#B8860B",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",darkgreen:"#006400",darkkhaki:"#BDB76B",darkmagenta:"#8B008B",darkolivegreen:"#556B2F",darkorange:"#FF8C00",darkorchid:"#9932CC",darkred:"#8B0000",darksalmon:"#E9967A",darkseagreen:"#8FBC8F",darkslateblue:"#483D8B",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",darkturquoise:"#00CED1",darkviolet:"#9400D3",deeppink:"#FF1493",deepskyblue:"#00BFFF",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1E90FF",firebrick:"#B22222",floralwhite:"#FFFAF0",forestgreen:"#228B22",fuchsia:"#F0F",gainsboro:"#DCDCDC",ghostwhite:"#F8F8FF",gold:"#FFD700",goldenrod:"#DAA520",gray:"#808080",grey:"#808080",green:"#008000",greenyellow:"#ADFF2F",honeydew:"#F0FFF0",hotpink:"#FF69B4",indianred:"#CD5C5C",indigo:"#4B0082",ivory:"#FFFFF0",khaki:"#F0E68C",lavender:"#E6E6FA",lavenderblush:"#FFF0F5",lawngreen:"#7CFC00",lemonchiffon:"#FFFACD",lightblue:"#ADD8E6",lightcoral:"#F08080",lightcyan:"#E0FFFF",lightgoldenrodyellow:"#FAFAD2",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",lightgreen:"#90EE90",lightpink:"#FFB6C1",lightsalmon:"#FFA07A",lightseagreen:"#20B2AA",lightskyblue:"#87CEFA",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#B0C4DE",lightyellow:"#FFFFE0",lime:"#0F0",limegreen:"#32CD32",linen:"#FAF0E6",magenta:"#F0F",maroon:"#800000",mediumaquamarine:"#66CDAA",mediumblue:"#0000CD",mediumorchid:"#BA55D3",mediumpurple:"#9370DB",mediumseagreen:"#3CB371",mediumslateblue:"#7B68EE",mediumspringgreen:"#00FA9A",mediumturquoise:"#48D1CC",mediumvioletred:"#C71585",midnightblue:"#191970",mintcream:"#F5FFFA",mistyrose:"#FFE4E1",moccasin:"#FFE4B5",navajowhite:"#FFDEAD",navy:"#000080",oldlace:"#FDF5E6",olive:"#808000",olivedrab:"#6B8E23",orange:"#FFA500",orangered:"#FF4500",orchid:"#DA70D6",palegoldenrod:"#EEE8AA",palegreen:"#98FB98",paleturquoise:"#AFEEEE",palevioletred:"#DB7093",papayawhip:"#FFEFD5",peachpuff:"#FFDAB9",peru:"#CD853F",pink:"#FFC0CB",plum:"#DDA0DD",powderblue:"#B0E0E6",purple:"#800080",rebeccapurple:"#663399",red:"#F00",rosybrown:"#BC8F8F",royalblue:"#4169E1",saddlebrown:"#8B4513",salmon:"#FA8072",sandybrown:"#F4A460",seagreen:"#2E8B57",seashell:"#FFF5EE",sienna:"#A0522D",silver:"#C0C0C0",skyblue:"#87CEEB",slateblue:"#6A5ACD",slategray:"#708090",slategrey:"#708090",snow:"#FFFAFA",springgreen:"#00FF7F",steelblue:"#4682B4",tan:"#D2B48C",teal:"#008080",thistle:"#D8BFD8",tomato:"#FF6347",turquoise:"#40E0D0",violet:"#EE82EE",wheat:"#F5DEB3",white:"#FFF",whitesmoke:"#F5F5F5",yellow:"#FF0",yellowgreen:"#9ACD32",transparent:"#0000"};function uh(e,n,t){n/=100,t/=100;let r=(o,i=(o+e/60)%6)=>t-t*n*Math.max(Math.min(i,4-i,1),0);return[r(5)*255,r(3)*255,r(1)*255]}function fh(e,n,t){n/=100,t/=100;let r=n*Math.min(t,1-t),o=(i,a=(i+e/30)%12)=>t-r*Math.max(Math.min(a-3,9-a,1),-1);return[o(0)*255,o(8)*255,o(4)*255]}const Mn="^\\s*",Un="\\s*$",ct="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))%\\s*",Sn="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))\\s*",Ct="([0-9A-Fa-f])",Et="([0-9A-Fa-f]{2})",Dc=new RegExp(`${Mn}hsl\\s*\\(${Sn},${ct},${ct}\\)${Un}`),wc=new RegExp(`${Mn}hsv\\s*\\(${Sn},${ct},${ct}\\)${Un}`),Lc=new RegExp(`${Mn}hsla\\s*\\(${Sn},${ct},${ct},${Sn}\\)${Un}`),Mc=new RegExp(`${Mn}hsva\\s*\\(${Sn},${ct},${ct},${Sn}\\)${Un}`),ph=new RegExp(`${Mn}rgb\\s*\\(${Sn},${Sn},${Sn}\\)${Un}`),hh=new RegExp(`${Mn}rgba\\s*\\(${Sn},${Sn},${Sn},${Sn}\\)${Un}`),mh=new RegExp(`${Mn}#${Ct}${Ct}${Ct}${Un}`),gh=new RegExp(`${Mn}#${Et}${Et}${Et}${Un}`),Sh=new RegExp(`${Mn}#${Ct}${Ct}${Ct}${Ct}${Un}`),Ch=new RegExp(`${Mn}#${Et}${Et}${Et}${Et}${Un}`);function pn(e){return parseInt(e,16)}function Eh(e){try{let n;if(n=Lc.exec(e))return[_o(n[1]),ot(n[5]),ot(n[9]),At(n[13])];if(n=Dc.exec(e))return[_o(n[1]),ot(n[5]),ot(n[9]),1];throw new Error(`[seemly/hsla]: Invalid color value ${e}.`)}catch(n){throw n}}function _h(e){try{let n;if(n=Mc.exec(e))return[_o(n[1]),ot(n[5]),ot(n[9]),At(n[13])];if(n=wc.exec(e))return[_o(n[1]),ot(n[5]),ot(n[9]),1];throw new Error(`[seemly/hsva]: Invalid color value ${e}.`)}catch(n){throw n}}function Vn(e){try{let n;if(n=gh.exec(e))return[pn(n[1]),pn(n[2]),pn(n[3]),1];if(n=ph.exec(e))return[ln(n[1]),ln(n[5]),ln(n[9]),1];if(n=hh.exec(e))return[ln(n[1]),ln(n[5]),ln(n[9]),At(n[13])];if(n=mh.exec(e))return[pn(n[1]+n[1]),pn(n[2]+n[2]),pn(n[3]+n[3]),1];if(n=Ch.exec(e))return[pn(n[1]),pn(n[2]),pn(n[3]),At(pn(n[4])/255)];if(n=Sh.exec(e))return[pn(n[1]+n[1]),pn(n[2]+n[2]),pn(n[3]+n[3]),At(pn(n[4]+n[4])/255)];if(e in ms)return Vn(ms[e]);if(Dc.test(e)||Lc.test(e)){const[t,r,o,i]=Eh(e);return[...fh(t,r,o),i]}else if(wc.test(e)||Mc.test(e)){const[t,r,o,i]=_h(e);return[...uh(t,r,o),i]}throw new Error(`[seemly/rgba]: Invalid color value ${e}.`)}catch(n){throw n}}function vh(e){return e>1?1:e<0?0:e}function Ii(e,n,t,r){return`rgba(${ln(e)}, ${ln(n)}, ${ln(t)}, ${vh(r)})`}function ti(e,n,t,r,o){return ln((e*n*(1-r)+t*r)/o)}function de(e,n){Array.isArray(e)||(e=Vn(e)),Array.isArray(n)||(n=Vn(n));const t=e[3],r=n[3],o=At(t+r-t*r);return Ii(ti(e[0],t,n[0],r,o),ti(e[1],t,n[1],r,o),ti(e[2],t,n[2],r,o),o)}function le(e,n){const[t,r,o,i=1]=Array.isArray(e)?e:Vn(e);return typeof n.alpha=="number"?Ii(t,r,o,n.alpha):Ii(t,r,o,i)}function Be(e,n){const[t,r,o,i=1]=Array.isArray(e)?e:Vn(e),{lightness:a=1,alpha:s=1}=n;return bh([t*a,r*a,o*a,i*s])}function At(e){const n=Math.round(Number(e)*100)/100;return n>1?1:n<0?0:n}function _o(e){const n=Math.round(Number(e));return n>=360||n<0?0:n}function ln(e){const n=Math.round(Number(e));return n>255?255:n<0?0:n}function ot(e){const n=Math.round(Number(e));return n>100?100:n<0?0:n}function bh(e){const[n,t,r]=e;return 3 in e?`rgba(${ln(n)}, ${ln(t)}, ${ln(r)}, ${At(e[3])})`:`rgba(${ln(n)}, ${ln(t)}, ${ln(r)}, 1)`}function Uc(e=8){return Math.random().toString(16).slice(2,2+e)}function Th(e){const n=Le(!!e.value);if(n.value)return zt(n);const t=Tt(e,r=>{r&&(n.value=!0,t())});return zt(n)}function Ni(e){const n=Ee(e),t=Le(n.value);return Tt(n,r=>{t.value=r}),typeof e=="function"?t:{__v_isRef:!0,get value(){return t.value},set value(r){e.set(r)}}}function Ah(e,n){return Tt(e,t=>{t!==void 0&&(n.value=t)}),Ee(()=>e.value===void 0?n.value:e.value)}function xh(){const e=Le(!1);return Kt(()=>{e.value=!0}),zt(e)}function rb(e){return e}const Ph="@css-render/vue3-ssr";function Rh(e,n){return`<style cssr-id="${e}">
${n}
</style>`}function Ih(e,n,t){const{styles:r,ids:o}=t;o.has(e)||r!==null&&(o.add(e),r.push(Rh(e,n)))}const Nh=typeof document<"u";function Uo(){if(Nh)return;const e=qe(Ph,null);if(e!==null)return{adapter:(n,t)=>Ih(n,t,e),context:e}}function yh(e,n){console.error(`[naive/${e}]: ${n}`)}function Fc(e,n){throw new Error(`[naive/${e}]: ${n}`)}function fr(e,...n){if(Array.isArray(e))e.forEach(t=>fr(t,...n));else return e(...n)}function Oh(e,n=[],t){const r={};return Object.getOwnPropertyNames(e).forEach(i=>{n.includes(i)||(r[i]=e[i])}),Object.assign(r,t)}function Dh(e,...n){return typeof e=="function"?e(...n):typeof e=="string"?go(e):typeof e=="number"?go(String(e)):null}function Qt(e){return e.some(n=>jt(n)?!(n.type===en||n.type===Ge&&!Qt(n.children)):!0)?e:null}function ob(e,n){return e&&Qt(e())||n()}function gs(e,n,t){return e&&Qt(e(n))||t(n)}function ib(e,n){const t=e&&Qt(e());return n(t||null)}function wh(e,n,t){const r=e&&Qt(e(n));return t(r||null)}function ab(e){return!(e&&Qt(e()))}const dt="n-config-provider",yi="n";function Fo(e={},n={defaultBordered:!0}){const t=qe(dt,null);return{inlineThemeDisabled:t==null?void 0:t.inlineThemeDisabled,mergedRtlRef:t==null?void 0:t.mergedRtlRef,mergedComponentPropsRef:t==null?void 0:t.mergedComponentPropsRef,mergedBreakpointsRef:t==null?void 0:t.mergedBreakpointsRef,mergedBorderedRef:Ee(()=>{var r,o;const{bordered:i}=e;return i!==void 0?i:(o=(r=t==null?void 0:t.mergedBorderedRef.value)!==null&&r!==void 0?r:n.defaultBordered)!==null&&o!==void 0?o:!0}),mergedClsPrefixRef:t?t.mergedClsPrefixRef:Al(yi),namespaceRef:Ee(()=>t==null?void 0:t.mergedNamespaceRef.value)}}function Hc(e,n,t,r){t||Fc("useThemeClass","cssVarsRef is not passed");const o=qe(dt,null),i=o==null?void 0:o.mergedThemeHashRef,a=o==null?void 0:o.styleMountTarget,s=Le(""),l=Uo();let c;const d=`__${e}`,u=()=>{let m=d;const p=n?n.value:void 0,g=i==null?void 0:i.value;g&&(m+=`-${g}`),p&&(m+=`-${p}`);const{themeOverrides:h,builtinThemeOverrides:C}=r;h&&(m+=`-${yr(JSON.stringify(h))}`),C&&(m+=`-${yr(JSON.stringify(C))}`),s.value=m,c=()=>{const S=t.value;let E="";for(const b in S)E+=`${b}: ${S[b]};`;Pe(`.${m}`,E).mount({id:m,ssr:l,parent:a}),c=void 0}};return ea(()=>{u()}),{themeClass:s,onRender:()=>{c==null||c()}}}var kc=typeof global=="object"&&global&&global.Object===Object&&global,Lh=typeof self=="object"&&self&&self.Object===Object&&self,Jt=kc||Lh||Function("return this")(),Vt=Jt.Symbol,Bc=Object.prototype,Mh=Bc.hasOwnProperty,Uh=Bc.toString,cr=Vt?Vt.toStringTag:void 0;function Fh(e){var n=Mh.call(e,cr),t=e[cr];try{e[cr]=void 0;var r=!0}catch{}var o=Uh.call(e);return r&&(n?e[cr]=t:delete e[cr]),o}var Hh=Object.prototype,kh=Hh.toString;function Bh(e){return kh.call(e)}var zh="[object Null]",Wh="[object Undefined]",Ss=Vt?Vt.toStringTag:void 0;function zr(e){return e==null?e===void 0?Wh:zh:Ss&&Ss in Object(e)?Fh(e):Bh(e)}function Zt(e){return e!=null&&typeof e=="object"}var $h="[object Symbol]";function jh(e){return typeof e=="symbol"||Zt(e)&&zr(e)==$h}function Yh(e,n){for(var t=-1,r=e==null?0:e.length,o=Array(r);++t<r;)o[t]=n(e[t],t,e);return o}var vo=Array.isArray,Cs=Vt?Vt.prototype:void 0,Es=Cs?Cs.toString:void 0;function zc(e){if(typeof e=="string")return e;if(vo(e))return Yh(e,zc)+"";if(jh(e))return Es?Es.call(e):"";var n=e+"";return n=="0"&&1/e==-1/0?"-0":n}function It(e){var n=typeof e;return e!=null&&(n=="object"||n=="function")}function Wc(e){return e}var Gh="[object AsyncFunction]",Vh="[object Function]",qh="[object GeneratorFunction]",Xh="[object Proxy]";function da(e){if(!It(e))return!1;var n=zr(e);return n==Vh||n==qh||n==Gh||n==Xh}var ri=Jt["__core-js_shared__"],_s=(function(){var e=/[^.]+$/.exec(ri&&ri.keys&&ri.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""})();function Kh(e){return!!_s&&_s in e}var Qh=Function.prototype,Jh=Qh.toString;function Zh(e){if(e!=null){try{return Jh.call(e)}catch{}try{return e+""}catch{}}return""}var em=/[\\^$.*+?()[\]{}|]/g,nm=/^\[object .+?Constructor\]$/,tm=Function.prototype,rm=Object.prototype,om=tm.toString,im=rm.hasOwnProperty,am=RegExp("^"+om.call(im).replace(em,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function sm(e){if(!It(e)||Kh(e))return!1;var n=da(e)?am:nm;return n.test(Zh(e))}function lm(e,n){return e==null?void 0:e[n]}function ua(e,n){var t=lm(e,n);return sm(t)?t:void 0}var vs=Object.create,cm=(function(){function e(){}return function(n){if(!It(n))return{};if(vs)return vs(n);e.prototype=n;var t=new e;return e.prototype=void 0,t}})();function dm(e,n,t){switch(t.length){case 0:return e.call(n);case 1:return e.call(n,t[0]);case 2:return e.call(n,t[0],t[1]);case 3:return e.call(n,t[0],t[1],t[2])}return e.apply(n,t)}function um(e,n){var t=-1,r=e.length;for(n||(n=Array(r));++t<r;)n[t]=e[t];return n}var fm=800,pm=16,hm=Date.now;function mm(e){var n=0,t=0;return function(){var r=hm(),o=pm-(r-t);if(t=r,o>0){if(++n>=fm)return arguments[0]}else n=0;return e.apply(void 0,arguments)}}function gm(e){return function(){return e}}var bo=(function(){try{var e=ua(Object,"defineProperty");return e({},"",{}),e}catch{}})(),Sm=bo?function(e,n){return bo(e,"toString",{configurable:!0,enumerable:!1,value:gm(n),writable:!0})}:Wc,Cm=mm(Sm),Em=9007199254740991,_m=/^(?:0|[1-9]\d*)$/;function $c(e,n){var t=typeof e;return n=n??Em,!!n&&(t=="number"||t!="symbol"&&_m.test(e))&&e>-1&&e%1==0&&e<n}function fa(e,n,t){n=="__proto__"&&bo?bo(e,n,{configurable:!0,enumerable:!0,value:t,writable:!0}):e[n]=t}function Ho(e,n){return e===n||e!==e&&n!==n}var vm=Object.prototype,bm=vm.hasOwnProperty;function Tm(e,n,t){var r=e[n];(!(bm.call(e,n)&&Ho(r,t))||t===void 0&&!(n in e))&&fa(e,n,t)}function Am(e,n,t,r){var o=!t;t||(t={});for(var i=-1,a=n.length;++i<a;){var s=n[i],l=void 0;l===void 0&&(l=e[s]),o?fa(t,s,l):Tm(t,s,l)}return t}var bs=Math.max;function xm(e,n,t){return n=bs(n===void 0?e.length-1:n,0),function(){for(var r=arguments,o=-1,i=bs(r.length-n,0),a=Array(i);++o<i;)a[o]=r[n+o];o=-1;for(var s=Array(n+1);++o<n;)s[o]=r[o];return s[n]=t(a),dm(e,this,s)}}function Pm(e,n){return Cm(xm(e,n,Wc),e+"")}var Rm=9007199254740991;function jc(e){return typeof e=="number"&&e>-1&&e%1==0&&e<=Rm}function pa(e){return e!=null&&jc(e.length)&&!da(e)}function Im(e,n,t){if(!It(t))return!1;var r=typeof n;return(r=="number"?pa(t)&&$c(n,t.length):r=="string"&&n in t)?Ho(t[n],e):!1}function Nm(e){return Pm(function(n,t){var r=-1,o=t.length,i=o>1?t[o-1]:void 0,a=o>2?t[2]:void 0;for(i=e.length>3&&typeof i=="function"?(o--,i):void 0,a&&Im(t[0],t[1],a)&&(i=o<3?void 0:i,o=1),n=Object(n);++r<o;){var s=t[r];s&&e(n,s,r,i)}return n})}var ym=Object.prototype;function Yc(e){var n=e&&e.constructor,t=typeof n=="function"&&n.prototype||ym;return e===t}function Om(e,n){for(var t=-1,r=Array(e);++t<e;)r[t]=n(t);return r}var Dm="[object Arguments]";function Ts(e){return Zt(e)&&zr(e)==Dm}var Gc=Object.prototype,wm=Gc.hasOwnProperty,Lm=Gc.propertyIsEnumerable,Oi=Ts((function(){return arguments})())?Ts:function(e){return Zt(e)&&wm.call(e,"callee")&&!Lm.call(e,"callee")};function Mm(){return!1}var Vc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,As=Vc&&typeof module=="object"&&module&&!module.nodeType&&module,Um=As&&As.exports===Vc,xs=Um?Jt.Buffer:void 0,Fm=xs?xs.isBuffer:void 0,qc=Fm||Mm,Hm="[object Arguments]",km="[object Array]",Bm="[object Boolean]",zm="[object Date]",Wm="[object Error]",$m="[object Function]",jm="[object Map]",Ym="[object Number]",Gm="[object Object]",Vm="[object RegExp]",qm="[object Set]",Xm="[object String]",Km="[object WeakMap]",Qm="[object ArrayBuffer]",Jm="[object DataView]",Zm="[object Float32Array]",eg="[object Float64Array]",ng="[object Int8Array]",tg="[object Int16Array]",rg="[object Int32Array]",og="[object Uint8Array]",ig="[object Uint8ClampedArray]",ag="[object Uint16Array]",sg="[object Uint32Array]",we={};we[Zm]=we[eg]=we[ng]=we[tg]=we[rg]=we[og]=we[ig]=we[ag]=we[sg]=!0;we[Hm]=we[km]=we[Qm]=we[Bm]=we[Jm]=we[zm]=we[Wm]=we[$m]=we[jm]=we[Ym]=we[Gm]=we[Vm]=we[qm]=we[Xm]=we[Km]=!1;function lg(e){return Zt(e)&&jc(e.length)&&!!we[zr(e)]}function cg(e){return function(n){return e(n)}}var Xc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,vr=Xc&&typeof module=="object"&&module&&!module.nodeType&&module,dg=vr&&vr.exports===Xc,oi=dg&&kc.process,Ps=(function(){try{var e=vr&&vr.require&&vr.require("util").types;return e||oi&&oi.binding&&oi.binding("util")}catch{}})(),Rs=Ps&&Ps.isTypedArray,Kc=Rs?cg(Rs):lg,ug=Object.prototype,fg=ug.hasOwnProperty;function pg(e,n){var t=vo(e),r=!t&&Oi(e),o=!t&&!r&&qc(e),i=!t&&!r&&!o&&Kc(e),a=t||r||o||i,s=a?Om(e.length,String):[],l=s.length;for(var c in e)(n||fg.call(e,c))&&!(a&&(c=="length"||o&&(c=="offset"||c=="parent")||i&&(c=="buffer"||c=="byteLength"||c=="byteOffset")||$c(c,l)))&&s.push(c);return s}function hg(e,n){return function(t){return e(n(t))}}function mg(e){var n=[];if(e!=null)for(var t in Object(e))n.push(t);return n}var gg=Object.prototype,Sg=gg.hasOwnProperty;function Cg(e){if(!It(e))return mg(e);var n=Yc(e),t=[];for(var r in e)r=="constructor"&&(n||!Sg.call(e,r))||t.push(r);return t}function Qc(e){return pa(e)?pg(e,!0):Cg(e)}var Or=ua(Object,"create");function Eg(){this.__data__=Or?Or(null):{},this.size=0}function _g(e){var n=this.has(e)&&delete this.__data__[e];return this.size-=n?1:0,n}var vg="__lodash_hash_undefined__",bg=Object.prototype,Tg=bg.hasOwnProperty;function Ag(e){var n=this.__data__;if(Or){var t=n[e];return t===vg?void 0:t}return Tg.call(n,e)?n[e]:void 0}var xg=Object.prototype,Pg=xg.hasOwnProperty;function Rg(e){var n=this.__data__;return Or?n[e]!==void 0:Pg.call(n,e)}var Ig="__lodash_hash_undefined__";function Ng(e,n){var t=this.__data__;return this.size+=this.has(e)?0:1,t[e]=Or&&n===void 0?Ig:n,this}function Pt(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}Pt.prototype.clear=Eg;Pt.prototype.delete=_g;Pt.prototype.get=Ag;Pt.prototype.has=Rg;Pt.prototype.set=Ng;function yg(){this.__data__=[],this.size=0}function ko(e,n){for(var t=e.length;t--;)if(Ho(e[t][0],n))return t;return-1}var Og=Array.prototype,Dg=Og.splice;function wg(e){var n=this.__data__,t=ko(n,e);if(t<0)return!1;var r=n.length-1;return t==r?n.pop():Dg.call(n,t,1),--this.size,!0}function Lg(e){var n=this.__data__,t=ko(n,e);return t<0?void 0:n[t][1]}function Mg(e){return ko(this.__data__,e)>-1}function Ug(e,n){var t=this.__data__,r=ko(t,e);return r<0?(++this.size,t.push([e,n])):t[r][1]=n,this}function Xn(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}Xn.prototype.clear=yg;Xn.prototype.delete=wg;Xn.prototype.get=Lg;Xn.prototype.has=Mg;Xn.prototype.set=Ug;var Jc=ua(Jt,"Map");function Fg(){this.size=0,this.__data__={hash:new Pt,map:new(Jc||Xn),string:new Pt}}function Hg(e){var n=typeof e;return n=="string"||n=="number"||n=="symbol"||n=="boolean"?e!=="__proto__":e===null}function Bo(e,n){var t=e.__data__;return Hg(n)?t[typeof n=="string"?"string":"hash"]:t.map}function kg(e){var n=Bo(this,e).delete(e);return this.size-=n?1:0,n}function Bg(e){return Bo(this,e).get(e)}function zg(e){return Bo(this,e).has(e)}function Wg(e,n){var t=Bo(this,e),r=t.size;return t.set(e,n),this.size+=t.size==r?0:1,this}function er(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}er.prototype.clear=Fg;er.prototype.delete=kg;er.prototype.get=Bg;er.prototype.has=zg;er.prototype.set=Wg;function $g(e){return e==null?"":zc(e)}var Zc=hg(Object.getPrototypeOf,Object),jg="[object Object]",Yg=Function.prototype,Gg=Object.prototype,ed=Yg.toString,Vg=Gg.hasOwnProperty,qg=ed.call(Object);function Xg(e){if(!Zt(e)||zr(e)!=jg)return!1;var n=Zc(e);if(n===null)return!0;var t=Vg.call(n,"constructor")&&n.constructor;return typeof t=="function"&&t instanceof t&&ed.call(t)==qg}function Kg(e,n,t){var r=-1,o=e.length;n<0&&(n=-n>o?0:o+n),t=t>o?o:t,t<0&&(t+=o),o=n>t?0:t-n>>>0,n>>>=0;for(var i=Array(o);++r<o;)i[r]=e[r+n];return i}function Qg(e,n,t){var r=e.length;return t=t===void 0?r:t,!n&&t>=r?e:Kg(e,n,t)}var Jg="\\ud800-\\udfff",Zg="\\u0300-\\u036f",eS="\\ufe20-\\ufe2f",nS="\\u20d0-\\u20ff",tS=Zg+eS+nS,rS="\\ufe0e\\ufe0f",oS="\\u200d",iS=RegExp("["+oS+Jg+tS+rS+"]");function nd(e){return iS.test(e)}function aS(e){return e.split("")}var td="\\ud800-\\udfff",sS="\\u0300-\\u036f",lS="\\ufe20-\\ufe2f",cS="\\u20d0-\\u20ff",dS=sS+lS+cS,uS="\\ufe0e\\ufe0f",fS="["+td+"]",Di="["+dS+"]",wi="\\ud83c[\\udffb-\\udfff]",pS="(?:"+Di+"|"+wi+")",rd="[^"+td+"]",od="(?:\\ud83c[\\udde6-\\uddff]){2}",id="[\\ud800-\\udbff][\\udc00-\\udfff]",hS="\\u200d",ad=pS+"?",sd="["+uS+"]?",mS="(?:"+hS+"(?:"+[rd,od,id].join("|")+")"+sd+ad+")*",gS=sd+ad+mS,SS="(?:"+[rd+Di+"?",Di,od,id,fS].join("|")+")",CS=RegExp(wi+"(?="+wi+")|"+SS+gS,"g");function ES(e){return e.match(CS)||[]}function _S(e){return nd(e)?ES(e):aS(e)}function vS(e){return function(n){n=$g(n);var t=nd(n)?_S(n):void 0,r=t?t[0]:n.charAt(0),o=t?Qg(t,1).join(""):n.slice(1);return r[e]()+o}}var bS=vS("toUpperCase");function TS(){this.__data__=new Xn,this.size=0}function AS(e){var n=this.__data__,t=n.delete(e);return this.size=n.size,t}function xS(e){return this.__data__.get(e)}function PS(e){return this.__data__.has(e)}var RS=200;function IS(e,n){var t=this.__data__;if(t instanceof Xn){var r=t.__data__;if(!Jc||r.length<RS-1)return r.push([e,n]),this.size=++t.size,this;t=this.__data__=new er(r)}return t.set(e,n),this.size=t.size,this}function nr(e){var n=this.__data__=new Xn(e);this.size=n.size}nr.prototype.clear=TS;nr.prototype.delete=AS;nr.prototype.get=xS;nr.prototype.has=PS;nr.prototype.set=IS;var ld=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Is=ld&&typeof module=="object"&&module&&!module.nodeType&&module,NS=Is&&Is.exports===ld,Ns=NS?Jt.Buffer:void 0;Ns&&Ns.allocUnsafe;function yS(e,n){return e.slice()}var ys=Jt.Uint8Array;function OS(e){var n=new e.constructor(e.byteLength);return new ys(n).set(new ys(e)),n}function DS(e,n){var t=OS(e.buffer);return new e.constructor(t,e.byteOffset,e.length)}function wS(e){return typeof e.constructor=="function"&&!Yc(e)?cm(Zc(e)):{}}function LS(e){return function(n,t,r){for(var o=-1,i=Object(n),a=r(n),s=a.length;s--;){var l=a[++o];if(t(i[l],l,i)===!1)break}return n}}var MS=LS();function Li(e,n,t){(t!==void 0&&!Ho(e[n],t)||t===void 0&&!(n in e))&&fa(e,n,t)}function US(e){return Zt(e)&&pa(e)}function Mi(e,n){if(!(n==="constructor"&&typeof e[n]=="function")&&n!="__proto__")return e[n]}function FS(e){return Am(e,Qc(e))}function HS(e,n,t,r,o,i,a){var s=Mi(e,t),l=Mi(n,t),c=a.get(l);if(c){Li(e,t,c);return}var d=i?i(s,l,t+"",e,n,a):void 0,u=d===void 0;if(u){var m=vo(l),p=!m&&qc(l),g=!m&&!p&&Kc(l);d=l,m||p||g?vo(s)?d=s:US(s)?d=um(s):p?(u=!1,d=yS(l)):g?(u=!1,d=DS(l)):d=[]:Xg(l)||Oi(l)?(d=s,Oi(s)?d=FS(s):(!It(s)||da(s))&&(d=wS(l))):u=!1}u&&(a.set(l,d),o(d,l,r,i,a),a.delete(l)),Li(e,t,d)}function cd(e,n,t,r,o){e!==n&&MS(n,function(i,a){if(o||(o=new nr),It(i))HS(e,n,a,t,cd,r,o);else{var s=r?r(Mi(e,a),i,a+"",e,n,o):void 0;s===void 0&&(s=i),Li(e,a,s)}},Qc)}var pr=Nm(function(e,n,t){cd(e,n,t)});const Dr="naive-ui-style";function ha(e,n,t){if(!n)return;const r=Uo(),o=Ee(()=>{const{value:s}=n;if(!s)return;const l=s[e];if(l)return l}),i=qe(dt,null),a=()=>{ea(()=>{const{value:s}=t,l=`${s}${e}Rtl`;if(ah(l,r))return;const{value:c}=o;c&&c.style.mount({id:l,head:!0,anchorMetaName:Dr,props:{bPrefix:s?`.${s}-`:void 0},ssr:r,parent:i==null?void 0:i.styleMountTarget})})};return r?a():Oo(a),o}const Wr={fontFamily:'v-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',fontFamilyMono:"v-mono, SFMono-Regular, Menlo, Consolas, Courier, monospace",fontWeight:"400",fontWeightStrong:"500",cubicBezierEaseInOut:"cubic-bezier(.4, 0, .2, 1)",cubicBezierEaseOut:"cubic-bezier(0, 0, .2, 1)",cubicBezierEaseIn:"cubic-bezier(.4, 0, 1, 1)",borderRadius:"3px",borderRadiusSmall:"2px",fontSize:"14px",fontSizeMini:"12px",fontSizeTiny:"12px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",lineHeight:"1.6",heightMini:"16px",heightTiny:"22px",heightSmall:"28px",heightMedium:"34px",heightLarge:"40px",heightHuge:"46px"},{fontSize:kS,fontFamily:BS,lineHeight:zS}=Wr,dd=Pe("body",`
 margin: 0;
 font-size: ${kS};
 font-family: ${BS};
 line-height: ${zS};
 -webkit-text-size-adjust: 100%;
 -webkit-tap-highlight-color: transparent;
`,[Pe("input",`
 font-family: inherit;
 font-size: inherit;
 `)]);function ma(e,n,t){if(!n)return;const r=Uo(),o=qe(dt,null),i=()=>{const a=t.value;n.mount({id:a===void 0?e:a+e,head:!0,anchorMetaName:Dr,props:{bPrefix:a?`.${a}-`:void 0},ssr:r,parent:o==null?void 0:o.styleMountTarget}),o!=null&&o.preflightStyleDisabled||dd.mount({id:"n-global",head:!0,anchorMetaName:Dr,ssr:r,parent:o==null?void 0:o.styleMountTarget})};r?i():Oo(i)}function $r(e,n,t,r,o,i){const a=Uo(),s=qe(dt,null);if(t){const c=()=>{const d=i==null?void 0:i.value;t.mount({id:d===void 0?n:d+n,head:!0,props:{bPrefix:d?`.${d}-`:void 0},anchorMetaName:Dr,ssr:a,parent:s==null?void 0:s.styleMountTarget}),s!=null&&s.preflightStyleDisabled||dd.mount({id:"n-global",head:!0,anchorMetaName:Dr,ssr:a,parent:s==null?void 0:s.styleMountTarget})};a?c():Oo(c)}return Ee(()=>{var c;const{theme:{common:d,self:u,peers:m={}}={},themeOverrides:p={},builtinThemeOverrides:g={}}=o,{common:h,peers:C}=p,{common:S=void 0,[e]:{common:E=void 0,self:b=void 0,peers:x={}}={}}=(s==null?void 0:s.mergedThemeRef.value)||{},{common:N=void 0,[e]:U={}}=(s==null?void 0:s.mergedThemeOverridesRef.value)||{},{common:F,peers:$={}}=U,D=pr({},d||E||S||r.common,N,F,h),W=pr((c=u||b||r.self)===null||c===void 0?void 0:c(D),g,U,p);return{common:D,self:W,peers:pr({},r.peers,x,m),peerOverrides:pr({},g.peers,$,C)}})}$r.props={theme:Object,themeOverrides:Object,builtinThemeOverrides:Object};const WS=Ze("base-icon",`
 height: 1em;
 width: 1em;
 line-height: 1em;
 text-align: center;
 display: inline-block;
 position: relative;
 fill: currentColor;
`,[Pe("svg",`
 height: 1em;
 width: 1em;
 `)]),ga=Xe({name:"BaseIcon",props:{role:String,ariaLabel:String,ariaDisabled:{type:Boolean,default:void 0},ariaHidden:{type:Boolean,default:void 0},clsPrefix:{type:String,required:!0},onClick:Function,onMousedown:Function,onMouseup:Function},setup(e){ma("-base-icon",WS,Ur(e,"clsPrefix"))},render(){return te("i",{class:`${this.clsPrefix}-base-icon`,onClick:this.onClick,onMousedown:this.onMousedown,onMouseup:this.onMouseup,role:this.role,"aria-label":this.ariaLabel,"aria-hidden":this.ariaHidden,"aria-disabled":this.ariaDisabled},this.$slots)}}),ud=Xe({name:"BaseIconSwitchTransition",setup(e,{slots:n}){const t=xh();return()=>te(Ec,{name:"icon-switch-transition",appear:t.value},n)}});function jr(e,n){const t=Xe({render(){return n()}});return Xe({name:bS(e),setup(){var r;const o=(r=qe(dt,null))===null||r===void 0?void 0:r.mergedIconsRef;return()=>{var i;const a=(i=o==null?void 0:o.value)===null||i===void 0?void 0:i[e];return a?a():te(t,null)}}})}const $S=Xe({name:"ChevronLeft",render(){return te("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},te("path",{d:"M10.3536 3.14645C10.5488 3.34171 10.5488 3.65829 10.3536 3.85355L6.20711 8L10.3536 12.1464C10.5488 12.3417 10.5488 12.6583 10.3536 12.8536C10.1583 13.0488 9.84171 13.0488 9.64645 12.8536L5.14645 8.35355C4.95118 8.15829 4.95118 7.84171 5.14645 7.64645L9.64645 3.14645C9.84171 2.95118 10.1583 2.95118 10.3536 3.14645Z",fill:"currentColor"}))}}),jS=Xe({name:"ChevronRight",render(){return te("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},te("path",{d:"M5.64645 3.14645C5.45118 3.34171 5.45118 3.65829 5.64645 3.85355L9.79289 8L5.64645 12.1464C5.45118 12.3417 5.45118 12.6583 5.64645 12.8536C5.84171 13.0488 6.15829 13.0488 6.35355 12.8536L10.8536 8.35355C11.0488 8.15829 11.0488 7.84171 10.8536 7.64645L6.35355 3.14645C6.15829 2.95118 5.84171 2.95118 5.64645 3.14645Z",fill:"currentColor"}))}}),YS=jr("close",()=>te("svg",{viewBox:"0 0 12 12",version:"1.1",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0},te("g",{stroke:"none","stroke-width":"1",fill:"none","fill-rule":"evenodd"},te("g",{fill:"currentColor","fill-rule":"nonzero"},te("path",{d:"M2.08859116,2.2156945 L2.14644661,2.14644661 C2.32001296,1.97288026 2.58943736,1.95359511 2.7843055,2.08859116 L2.85355339,2.14644661 L6,5.293 L9.14644661,2.14644661 C9.34170876,1.95118446 9.65829124,1.95118446 9.85355339,2.14644661 C10.0488155,2.34170876 10.0488155,2.65829124 9.85355339,2.85355339 L6.707,6 L9.85355339,9.14644661 C10.0271197,9.32001296 10.0464049,9.58943736 9.91140884,9.7843055 L9.85355339,9.85355339 C9.67998704,10.0271197 9.41056264,10.0464049 9.2156945,9.91140884 L9.14644661,9.85355339 L6,6.707 L2.85355339,9.85355339 C2.65829124,10.0488155 2.34170876,10.0488155 2.14644661,9.85355339 C1.95118446,9.65829124 1.95118446,9.34170876 2.14644661,9.14644661 L5.293,6 L2.14644661,2.85355339 C1.97288026,2.67998704 1.95359511,2.41056264 2.08859116,2.2156945 L2.14644661,2.14644661 L2.08859116,2.2156945 Z"}))))),GS=jr("error",()=>te("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M17.8838835,16.1161165 L17.7823881,16.0249942 C17.3266086,15.6583353 16.6733914,15.6583353 16.2176119,16.0249942 L16.1161165,16.1161165 L16.0249942,16.2176119 C15.6583353,16.6733914 15.6583353,17.3266086 16.0249942,17.7823881 L16.1161165,17.8838835 L22.233,24 L16.1161165,30.1161165 L16.0249942,30.2176119 C15.6583353,30.6733914 15.6583353,31.3266086 16.0249942,31.7823881 L16.1161165,31.8838835 L16.2176119,31.9750058 C16.6733914,32.3416647 17.3266086,32.3416647 17.7823881,31.9750058 L17.8838835,31.8838835 L24,25.767 L30.1161165,31.8838835 L30.2176119,31.9750058 C30.6733914,32.3416647 31.3266086,32.3416647 31.7823881,31.9750058 L31.8838835,31.8838835 L31.9750058,31.7823881 C32.3416647,31.3266086 32.3416647,30.6733914 31.9750058,30.2176119 L31.8838835,30.1161165 L25.767,24 L31.8838835,17.8838835 L31.9750058,17.7823881 C32.3416647,17.3266086 32.3416647,16.6733914 31.9750058,16.2176119 L31.8838835,16.1161165 L31.7823881,16.0249942 C31.3266086,15.6583353 30.6733914,15.6583353 30.2176119,16.0249942 L30.1161165,16.1161165 L24,22.233 L17.8838835,16.1161165 L17.7823881,16.0249942 L17.8838835,16.1161165 Z"}))))),VS=jr("info",()=>te("svg",{viewBox:"0 0 28 28",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M14,2 C20.6274,2 26,7.37258 26,14 C26,20.6274 20.6274,26 14,26 C7.37258,26 2,20.6274 2,14 C2,7.37258 7.37258,2 14,2 Z M14,11 C13.4477,11 13,11.4477 13,12 L13,12 L13,20 C13,20.5523 13.4477,21 14,21 C14.5523,21 15,20.5523 15,20 L15,20 L15,12 C15,11.4477 14.5523,11 14,11 Z M14,6.75 C13.3096,6.75 12.75,7.30964 12.75,8 C12.75,8.69036 13.3096,9.25 14,9.25 C14.6904,9.25 15.25,8.69036 15.25,8 C15.25,7.30964 14.6904,6.75 14,6.75 Z"}))))),qS=jr("success",()=>te("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M32.6338835,17.6161165 C32.1782718,17.1605048 31.4584514,17.1301307 30.9676119,17.5249942 L30.8661165,17.6161165 L20.75,27.732233 L17.1338835,24.1161165 C16.6457281,23.6279612 15.8542719,23.6279612 15.3661165,24.1161165 C14.9105048,24.5717282 14.8801307,25.2915486 15.2749942,25.7823881 L15.3661165,25.8838835 L19.8661165,30.3838835 C20.3217282,30.8394952 21.0415486,30.8698693 21.5323881,30.4750058 L21.6338835,30.3838835 L32.6338835,19.3838835 C33.1220388,18.8957281 33.1220388,18.1042719 32.6338835,17.6161165 Z"}))))),XS=jr("warning",()=>te("svg",{viewBox:"0 0 24 24",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M12,2 C17.523,2 22,6.478 22,12 C22,17.522 17.523,22 12,22 C6.477,22 2,17.522 2,12 C2,6.478 6.477,2 12,2 Z M12.0018002,15.0037242 C11.450254,15.0037242 11.0031376,15.4508407 11.0031376,16.0023869 C11.0031376,16.553933 11.450254,17.0010495 12.0018002,17.0010495 C12.5533463,17.0010495 13.0004628,16.553933 13.0004628,16.0023869 C13.0004628,15.4508407 12.5533463,15.0037242 12.0018002,15.0037242 Z M11.99964,7 C11.4868042,7.00018474 11.0642719,7.38637706 11.0066858,7.8837365 L11,8.00036004 L11.0018003,13.0012393 L11.00857,13.117858 C11.0665141,13.6151758 11.4893244,14.0010638 12.0021602,14.0008793 C12.514996,14.0006946 12.9375283,13.6145023 12.9951144,13.1171428 L13.0018002,13.0005193 L13,7.99964009 L12.9932303,7.8830214 C12.9352861,7.38570354 12.5124758,6.99981552 11.99964,7 Z"}))))),{cubicBezierEaseInOut:KS}=Wr;function Ui({originalTransform:e="",left:n=0,top:t=0,transition:r=`all .3s ${KS} !important`}={}){return[Pe("&.icon-switch-transition-enter-from, &.icon-switch-transition-leave-to",{transform:`${e} scale(0.75)`,left:n,top:t,opacity:0}),Pe("&.icon-switch-transition-enter-to, &.icon-switch-transition-leave-from",{transform:`scale(1) ${e}`,left:n,top:t,opacity:1}),Pe("&.icon-switch-transition-enter-active, &.icon-switch-transition-leave-active",{transformOrigin:"center",position:"absolute",left:n,top:t,transition:r})]}const QS=Ze("base-close",`
 display: flex;
 align-items: center;
 justify-content: center;
 cursor: pointer;
 background-color: transparent;
 color: var(--n-close-icon-color);
 border-radius: var(--n-close-border-radius);
 height: var(--n-close-size);
 width: var(--n-close-size);
 font-size: var(--n-close-icon-size);
 outline: none;
 border: none;
 position: relative;
 padding: 0;
`,[Qe("absolute",`
 height: var(--n-close-icon-size);
 width: var(--n-close-icon-size);
 `),Pe("&::before",`
 content: "";
 position: absolute;
 width: var(--n-close-size);
 height: var(--n-close-size);
 left: 50%;
 top: 50%;
 transform: translateY(-50%) translateX(-50%);
 transition: inherit;
 border-radius: inherit;
 `),Oc("disabled",[Pe("&:hover",`
 color: var(--n-close-icon-color-hover);
 `),Pe("&:hover::before",`
 background-color: var(--n-close-color-hover);
 `),Pe("&:focus::before",`
 background-color: var(--n-close-color-hover);
 `),Pe("&:active",`
 color: var(--n-close-icon-color-pressed);
 `),Pe("&:active::before",`
 background-color: var(--n-close-color-pressed);
 `)]),Qe("disabled",`
 cursor: not-allowed;
 color: var(--n-close-icon-color-disabled);
 background-color: transparent;
 `),Qe("round",[Pe("&::before",`
 border-radius: 50%;
 `)])]),JS=Xe({name:"BaseClose",props:{isButtonTag:{type:Boolean,default:!0},clsPrefix:{type:String,required:!0},disabled:{type:Boolean,default:void 0},focusable:{type:Boolean,default:!0},round:Boolean,onClick:Function,absolute:Boolean},setup(e){return ma("-base-close",QS,Ur(e,"clsPrefix")),()=>{const{clsPrefix:n,disabled:t,absolute:r,round:o,isButtonTag:i}=e;return te(i?"button":"div",{type:i?"button":void 0,tabindex:t||!e.focusable?-1:0,"aria-disabled":t,"aria-label":"close",role:i?void 0:"button",disabled:t,class:[`${n}-base-close`,r&&`${n}-base-close--absolute`,t&&`${n}-base-close--disabled`,o&&`${n}-base-close--round`],onMousedown:s=>{e.focusable||s.preventDefault()},onClick:e.onClick},te(ga,{clsPrefix:n},{default:()=>te(YS,null)}))}}}),fd=Xe({name:"FadeInExpandTransition",props:{appear:Boolean,group:Boolean,mode:String,onLeave:Function,onAfterLeave:Function,onAfterEnter:Function,width:Boolean,reverse:Boolean},setup(e,{slots:n}){function t(s){e.width?s.style.maxWidth=`${s.offsetWidth}px`:s.style.maxHeight=`${s.offsetHeight}px`,s.offsetWidth}function r(s){e.width?s.style.maxWidth="0":s.style.maxHeight="0",s.offsetWidth;const{onLeave:l}=e;l&&l()}function o(s){e.width?s.style.maxWidth="":s.style.maxHeight="";const{onAfterLeave:l}=e;l&&l()}function i(s){if(s.style.transition="none",e.width){const l=s.offsetWidth;s.style.maxWidth="0",s.offsetWidth,s.style.transition="",s.style.maxWidth=`${l}px`}else if(e.reverse)s.style.maxHeight=`${s.offsetHeight}px`,s.offsetHeight,s.style.transition="",s.style.maxHeight="0";else{const l=s.offsetHeight;s.style.maxHeight="0",s.offsetWidth,s.style.transition="",s.style.maxHeight=`${l}px`}s.offsetWidth}function a(s){var l;e.width?s.style.maxWidth="":e.reverse||(s.style.maxHeight=""),(l=e.onAfterEnter)===null||l===void 0||l.call(e)}return()=>{const{group:s,width:l,appear:c,mode:d}=e,u=s?Ip:Ec,m={name:l?"fade-in-width-expand-transition":"fade-in-height-expand-transition",appear:c,onEnter:i,onAfterEnter:a,onBeforeLeave:t,onLeave:r,onAfterLeave:o};return s||(m.mode=d),te(u,m,n)}}}),ZS=Pe([Pe("@keyframes rotator",`
 0% {
 -webkit-transform: rotate(0deg);
 transform: rotate(0deg);
 }
 100% {
 -webkit-transform: rotate(360deg);
 transform: rotate(360deg);
 }`),Ze("base-loading",`
 position: relative;
 line-height: 0;
 width: 1em;
 height: 1em;
 `,[Me("transition-wrapper",`
 position: absolute;
 width: 100%;
 height: 100%;
 `,[Ui()]),Me("placeholder",`
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 `,[Ui({left:"50%",top:"50%",originalTransform:"translateX(-50%) translateY(-50%)"})]),Me("container",`
 animation: rotator 3s linear infinite both;
 `,[Me("icon",`
 height: 1em;
 width: 1em;
 `)])])]),ii="1.6s",e0={strokeWidth:{type:Number,default:28},stroke:{type:String,default:void 0}},n0=Xe({name:"BaseLoading",props:Object.assign({clsPrefix:{type:String,required:!0},show:{type:Boolean,default:!0},scale:{type:Number,default:1},radius:{type:Number,default:100}},e0),setup(e){ma("-base-loading",ZS,Ur(e,"clsPrefix"))},render(){const{clsPrefix:e,radius:n,strokeWidth:t,stroke:r,scale:o}=this,i=n/o;return te("div",{class:`${e}-base-loading`,role:"img","aria-label":"loading"},te(ud,null,{default:()=>this.show?te("div",{key:"icon",class:`${e}-base-loading__transition-wrapper`},te("div",{class:`${e}-base-loading__container`},te("svg",{class:`${e}-base-loading__icon`,viewBox:`0 0 ${2*i} ${2*i}`,xmlns:"http://www.w3.org/2000/svg",style:{color:r}},te("g",null,te("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};270 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),te("circle",{class:`${e}-base-loading__icon`,fill:"none",stroke:"currentColor","stroke-width":t,"stroke-linecap":"round",cx:i,cy:i,r:n-t/2,"stroke-dasharray":5.67*n,"stroke-dashoffset":18.48*n},te("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};135 ${i} ${i};450 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),te("animate",{attributeName:"stroke-dashoffset",values:`${5.67*n};${1.42*n};${5.67*n}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"})))))):te("div",{key:"placeholder",class:`${e}-base-loading__placeholder`},this.$slots)}))}}),se={neutralBase:"#000",neutralInvertBase:"#fff",neutralTextBase:"#fff",neutralPopover:"rgb(72, 72, 78)",neutralCard:"rgb(24, 24, 28)",neutralModal:"rgb(44, 44, 50)",neutralBody:"rgb(16, 16, 20)",alpha1:"0.9",alpha2:"0.82",alpha3:"0.52",alpha4:"0.38",alpha5:"0.28",alphaClose:"0.52",alphaDisabled:"0.38",alphaDisabledInput:"0.06",alphaPending:"0.09",alphaTablePending:"0.06",alphaTableStriped:"0.05",alphaPressed:"0.05",alphaAvatar:"0.18",alphaRail:"0.2",alphaProgressRail:"0.12",alphaBorder:"0.24",alphaDivider:"0.09",alphaInput:"0.1",alphaAction:"0.06",alphaTab:"0.04",alphaScrollbar:"0.2",alphaScrollbarHover:"0.3",alphaCode:"0.12",alphaTag:"0.2",primaryHover:"#7fe7c4",primaryDefault:"#63e2b7",primaryActive:"#5acea7",primarySuppl:"rgb(42, 148, 125)",infoHover:"#8acbec",infoDefault:"#70c0e8",infoActive:"#66afd3",infoSuppl:"rgb(56, 137, 197)",errorHover:"#e98b8b",errorDefault:"#e88080",errorActive:"#e57272",errorSuppl:"rgb(208, 58, 82)",warningHover:"#f5d599",warningDefault:"#f2c97d",warningActive:"#e6c260",warningSuppl:"rgb(240, 138, 0)",successHover:"#7fe7c4",successDefault:"#63e2b7",successActive:"#5acea7",successSuppl:"rgb(42, 148, 125)"},t0=Vn(se.neutralBase),pd=Vn(se.neutralInvertBase),r0=`rgba(${pd.slice(0,3).join(", ")}, `;function ve(e){return`${r0+String(e)})`}function o0(e){const n=Array.from(pd);return n[3]=Number(e),de(t0,n)}const Z=Object.assign(Object.assign({name:"common"},Wr),{baseColor:se.neutralBase,primaryColor:se.primaryDefault,primaryColorHover:se.primaryHover,primaryColorPressed:se.primaryActive,primaryColorSuppl:se.primarySuppl,infoColor:se.infoDefault,infoColorHover:se.infoHover,infoColorPressed:se.infoActive,infoColorSuppl:se.infoSuppl,successColor:se.successDefault,successColorHover:se.successHover,successColorPressed:se.successActive,successColorSuppl:se.successSuppl,warningColor:se.warningDefault,warningColorHover:se.warningHover,warningColorPressed:se.warningActive,warningColorSuppl:se.warningSuppl,errorColor:se.errorDefault,errorColorHover:se.errorHover,errorColorPressed:se.errorActive,errorColorSuppl:se.errorSuppl,textColorBase:se.neutralTextBase,textColor1:ve(se.alpha1),textColor2:ve(se.alpha2),textColor3:ve(se.alpha3),textColorDisabled:ve(se.alpha4),placeholderColor:ve(se.alpha4),placeholderColorDisabled:ve(se.alpha5),iconColor:ve(se.alpha4),iconColorDisabled:ve(se.alpha5),iconColorHover:ve(Number(se.alpha4)*1.25),iconColorPressed:ve(Number(se.alpha4)*.8),opacity1:se.alpha1,opacity2:se.alpha2,opacity3:se.alpha3,opacity4:se.alpha4,opacity5:se.alpha5,dividerColor:ve(se.alphaDivider),borderColor:ve(se.alphaBorder),closeIconColorHover:ve(Number(se.alphaClose)),closeIconColor:ve(Number(se.alphaClose)),closeIconColorPressed:ve(Number(se.alphaClose)),closeColorHover:"rgba(255, 255, 255, .12)",closeColorPressed:"rgba(255, 255, 255, .08)",clearColor:ve(se.alpha4),clearColorHover:Be(ve(se.alpha4),{alpha:1.25}),clearColorPressed:Be(ve(se.alpha4),{alpha:.8}),scrollbarColor:ve(se.alphaScrollbar),scrollbarColorHover:ve(se.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:ve(se.alphaProgressRail),railColor:ve(se.alphaRail),popoverColor:se.neutralPopover,tableColor:se.neutralCard,cardColor:se.neutralCard,modalColor:se.neutralModal,bodyColor:se.neutralBody,tagColor:o0(se.alphaTag),avatarColor:ve(se.alphaAvatar),invertedColor:se.neutralBase,inputColor:ve(se.alphaInput),codeColor:ve(se.alphaCode),tabColor:ve(se.alphaTab),actionColor:ve(se.alphaAction),tableHeaderColor:ve(se.alphaAction),hoverColor:ve(se.alphaPending),tableColorHover:ve(se.alphaTablePending),tableColorStriped:ve(se.alphaTableStriped),pressedColor:ve(se.alphaPressed),opacityDisabled:se.alphaDisabled,inputColorDisabled:ve(se.alphaDisabledInput),buttonColor2:"rgba(255, 255, 255, .08)",buttonColor2Hover:"rgba(255, 255, 255, .12)",buttonColor2Pressed:"rgba(255, 255, 255, .08)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .24), 0 3px 6px 0 rgba(0, 0, 0, .18), 0 5px 12px 4px rgba(0, 0, 0, .12)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .24), 0 6px 12px 0 rgba(0, 0, 0, .16), 0 9px 18px 8px rgba(0, 0, 0, .10)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),me={neutralBase:"#FFF",neutralInvertBase:"#000",neutralTextBase:"#000",neutralPopover:"#fff",neutralCard:"#fff",neutralModal:"#fff",neutralBody:"#fff",alpha1:"0.82",alpha2:"0.72",alpha3:"0.38",alpha4:"0.24",alpha5:"0.18",alphaClose:"0.6",alphaDisabled:"0.5",alphaAvatar:"0.2",alphaProgressRail:".08",alphaInput:"0",alphaScrollbar:"0.25",alphaScrollbarHover:"0.4",primaryHover:"#36ad6a",primaryDefault:"#18a058",primaryActive:"#0c7a43",primarySuppl:"#36ad6a",infoHover:"#4098fc",infoDefault:"#2080f0",infoActive:"#1060c9",infoSuppl:"#4098fc",errorHover:"#de576d",errorDefault:"#d03050",errorActive:"#ab1f3f",errorSuppl:"#de576d",warningHover:"#fcb040",warningDefault:"#f0a020",warningActive:"#c97c10",warningSuppl:"#fcb040",successHover:"#36ad6a",successDefault:"#18a058",successActive:"#0c7a43",successSuppl:"#36ad6a"},i0=Vn(me.neutralBase),hd=Vn(me.neutralInvertBase),a0=`rgba(${hd.slice(0,3).join(", ")}, `;function Os(e){return`${a0+String(e)})`}function on(e){const n=Array.from(hd);return n[3]=Number(e),de(i0,n)}const Kn=Object.assign(Object.assign({name:"common"},Wr),{baseColor:me.neutralBase,primaryColor:me.primaryDefault,primaryColorHover:me.primaryHover,primaryColorPressed:me.primaryActive,primaryColorSuppl:me.primarySuppl,infoColor:me.infoDefault,infoColorHover:me.infoHover,infoColorPressed:me.infoActive,infoColorSuppl:me.infoSuppl,successColor:me.successDefault,successColorHover:me.successHover,successColorPressed:me.successActive,successColorSuppl:me.successSuppl,warningColor:me.warningDefault,warningColorHover:me.warningHover,warningColorPressed:me.warningActive,warningColorSuppl:me.warningSuppl,errorColor:me.errorDefault,errorColorHover:me.errorHover,errorColorPressed:me.errorActive,errorColorSuppl:me.errorSuppl,textColorBase:me.neutralTextBase,textColor1:"rgb(31, 34, 37)",textColor2:"rgb(51, 54, 57)",textColor3:"rgb(118, 124, 130)",textColorDisabled:on(me.alpha4),placeholderColor:on(me.alpha4),placeholderColorDisabled:on(me.alpha5),iconColor:on(me.alpha4),iconColorHover:Be(on(me.alpha4),{lightness:.75}),iconColorPressed:Be(on(me.alpha4),{lightness:.9}),iconColorDisabled:on(me.alpha5),opacity1:me.alpha1,opacity2:me.alpha2,opacity3:me.alpha3,opacity4:me.alpha4,opacity5:me.alpha5,dividerColor:"rgb(239, 239, 245)",borderColor:"rgb(224, 224, 230)",closeIconColor:on(Number(me.alphaClose)),closeIconColorHover:on(Number(me.alphaClose)),closeIconColorPressed:on(Number(me.alphaClose)),closeColorHover:"rgba(0, 0, 0, .09)",closeColorPressed:"rgba(0, 0, 0, .13)",clearColor:on(me.alpha4),clearColorHover:Be(on(me.alpha4),{lightness:.75}),clearColorPressed:Be(on(me.alpha4),{lightness:.9}),scrollbarColor:Os(me.alphaScrollbar),scrollbarColorHover:Os(me.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:on(me.alphaProgressRail),railColor:"rgb(219, 219, 223)",popoverColor:me.neutralPopover,tableColor:me.neutralCard,cardColor:me.neutralCard,modalColor:me.neutralModal,bodyColor:me.neutralBody,tagColor:"#eee",avatarColor:on(me.alphaAvatar),invertedColor:"rgb(0, 20, 40)",inputColor:on(me.alphaInput),codeColor:"rgb(244, 244, 248)",tabColor:"rgb(247, 247, 250)",actionColor:"rgb(250, 250, 252)",tableHeaderColor:"rgb(250, 250, 252)",hoverColor:"rgb(243, 243, 245)",tableColorHover:"rgba(0, 0, 100, 0.03)",tableColorStriped:"rgba(0, 0, 100, 0.02)",pressedColor:"rgb(237, 237, 239)",opacityDisabled:me.alphaDisabled,inputColorDisabled:"rgb(250, 250, 252)",buttonColor2:"rgba(46, 51, 56, .05)",buttonColor2Hover:"rgba(46, 51, 56, .09)",buttonColor2Pressed:"rgba(46, 51, 56, .13)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .08), 0 3px 6px 0 rgba(0, 0, 0, .06), 0 5px 12px 4px rgba(0, 0, 0, .04)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .12), 0 6px 16px 0 rgba(0, 0, 0, .08), 0 9px 28px 8px rgba(0, 0, 0, .05)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),s0={railInsetHorizontalBottom:"auto 2px 4px 2px",railInsetHorizontalTop:"4px 2px auto 2px",railInsetVerticalRight:"2px 4px 2px auto",railInsetVerticalLeft:"2px auto 2px 4px",railColor:"transparent"};function md(e){const{scrollbarColor:n,scrollbarColorHover:t,scrollbarHeight:r,scrollbarWidth:o,scrollbarBorderRadius:i}=e;return Object.assign(Object.assign({},s0),{height:r,width:o,borderRadius:i,color:n,colorHover:t})}const gd={name:"Scrollbar",common:Kn,self:md},cn={name:"Scrollbar",common:Z,self:md},l0={iconSizeTiny:"28px",iconSizeSmall:"34px",iconSizeMedium:"40px",iconSizeLarge:"46px",iconSizeHuge:"52px"};function Sd(e){const{textColorDisabled:n,iconColor:t,textColor2:r,fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l}=e;return Object.assign(Object.assign({},l0),{fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l,textColor:n,iconColor:t,extraTextColor:r})}const Cd={name:"Empty",common:Kn,self:Sd},Nt={name:"Empty",common:Z,self:Sd},c0={height:"calc(var(--n-option-height) * 7.6)",paddingTiny:"4px 0",paddingSmall:"4px 0",paddingMedium:"4px 0",paddingLarge:"4px 0",paddingHuge:"4px 0",optionPaddingTiny:"0 12px",optionPaddingSmall:"0 12px",optionPaddingMedium:"0 12px",optionPaddingLarge:"0 12px",optionPaddingHuge:"0 12px",loadingSize:"18px"};function Ed(e){const{borderRadius:n,popoverColor:t,textColor3:r,dividerColor:o,textColor2:i,primaryColorPressed:a,textColorDisabled:s,primaryColor:l,opacityDisabled:c,hoverColor:d,fontSizeTiny:u,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,fontSizeHuge:h,heightTiny:C,heightSmall:S,heightMedium:E,heightLarge:b,heightHuge:x}=e;return Object.assign(Object.assign({},c0),{optionFontSizeTiny:u,optionFontSizeSmall:m,optionFontSizeMedium:p,optionFontSizeLarge:g,optionFontSizeHuge:h,optionHeightTiny:C,optionHeightSmall:S,optionHeightMedium:E,optionHeightLarge:b,optionHeightHuge:x,borderRadius:n,color:t,groupHeaderTextColor:r,actionDividerColor:o,optionTextColor:i,optionTextColorPressed:a,optionTextColorDisabled:s,optionTextColorActive:l,optionOpacityDisabled:c,optionCheckColor:l,optionColorPending:d,optionColorActive:"rgba(0, 0, 0, 0)",optionColorActivePending:d,actionTextColor:i,loadingColor:l})}const d0={name:"InternalSelectMenu",common:Kn,peers:{Scrollbar:gd,Empty:Cd},self:Ed},Yr={name:"InternalSelectMenu",common:Z,peers:{Scrollbar:cn,Empty:Nt},self:Ed},u0={space:"6px",spaceArrow:"10px",arrowOffset:"10px",arrowOffsetVertical:"10px",arrowHeight:"6px",padding:"8px 14px"};function _d(e){const{boxShadow2:n,popoverColor:t,textColor2:r,borderRadius:o,fontSize:i,dividerColor:a}=e;return Object.assign(Object.assign({},u0),{fontSize:i,borderRadius:o,color:t,dividerColor:a,textColor:r,boxShadow:n})}const f0={name:"Popover",common:Kn,peers:{Scrollbar:gd},self:_d},yt={name:"Popover",common:Z,peers:{Scrollbar:cn},self:_d},p0={closeIconSizeTiny:"12px",closeIconSizeSmall:"12px",closeIconSizeMedium:"14px",closeIconSizeLarge:"14px",closeSizeTiny:"16px",closeSizeSmall:"16px",closeSizeMedium:"18px",closeSizeLarge:"18px",padding:"0 7px",closeMargin:"0 0 0 4px"},vd={name:"Tag",common:Z,self(e){const{textColor2:n,primaryColorHover:t,primaryColorPressed:r,primaryColor:o,infoColor:i,successColor:a,warningColor:s,errorColor:l,baseColor:c,borderColor:d,tagColor:u,opacityDisabled:m,closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:C,closeColorPressed:S,borderRadiusSmall:E,fontSizeMini:b,fontSizeTiny:x,fontSizeSmall:N,fontSizeMedium:U,heightMini:F,heightTiny:$,heightSmall:D,heightMedium:W,buttonColor2Hover:J,buttonColor2Pressed:A,fontWeightStrong:H}=e;return Object.assign(Object.assign({},p0),{closeBorderRadius:E,heightTiny:F,heightSmall:$,heightMedium:D,heightLarge:W,borderRadius:E,opacityDisabled:m,fontSizeTiny:b,fontSizeSmall:x,fontSizeMedium:N,fontSizeLarge:U,fontWeightStrong:H,textColorCheckable:n,textColorHoverCheckable:n,textColorPressedCheckable:n,textColorChecked:c,colorCheckable:"#0000",colorHoverCheckable:J,colorPressedCheckable:A,colorChecked:o,colorCheckedHover:t,colorCheckedPressed:r,border:`1px solid ${d}`,textColor:n,color:u,colorBordered:"#0000",closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:C,closeColorPressed:S,borderPrimary:`1px solid ${le(o,{alpha:.3})}`,textColorPrimary:o,colorPrimary:le(o,{alpha:.16}),colorBorderedPrimary:"#0000",closeIconColorPrimary:Be(o,{lightness:.7}),closeIconColorHoverPrimary:Be(o,{lightness:.7}),closeIconColorPressedPrimary:Be(o,{lightness:.7}),closeColorHoverPrimary:le(o,{alpha:.16}),closeColorPressedPrimary:le(o,{alpha:.12}),borderInfo:`1px solid ${le(i,{alpha:.3})}`,textColorInfo:i,colorInfo:le(i,{alpha:.16}),colorBorderedInfo:"#0000",closeIconColorInfo:Be(i,{alpha:.7}),closeIconColorHoverInfo:Be(i,{alpha:.7}),closeIconColorPressedInfo:Be(i,{alpha:.7}),closeColorHoverInfo:le(i,{alpha:.16}),closeColorPressedInfo:le(i,{alpha:.12}),borderSuccess:`1px solid ${le(a,{alpha:.3})}`,textColorSuccess:a,colorSuccess:le(a,{alpha:.16}),colorBorderedSuccess:"#0000",closeIconColorSuccess:Be(a,{alpha:.7}),closeIconColorHoverSuccess:Be(a,{alpha:.7}),closeIconColorPressedSuccess:Be(a,{alpha:.7}),closeColorHoverSuccess:le(a,{alpha:.16}),closeColorPressedSuccess:le(a,{alpha:.12}),borderWarning:`1px solid ${le(s,{alpha:.3})}`,textColorWarning:s,colorWarning:le(s,{alpha:.16}),colorBorderedWarning:"#0000",closeIconColorWarning:Be(s,{alpha:.7}),closeIconColorHoverWarning:Be(s,{alpha:.7}),closeIconColorPressedWarning:Be(s,{alpha:.7}),closeColorHoverWarning:le(s,{alpha:.16}),closeColorPressedWarning:le(s,{alpha:.11}),borderError:`1px solid ${le(l,{alpha:.3})}`,textColorError:l,colorError:le(l,{alpha:.16}),colorBorderedError:"#0000",closeIconColorError:Be(l,{alpha:.7}),closeIconColorHoverError:Be(l,{alpha:.7}),closeIconColorPressedError:Be(l,{alpha:.7}),closeColorHoverError:le(l,{alpha:.16}),closeColorPressedError:le(l,{alpha:.12})})}},bd={paddingSingle:"0 26px 0 12px",paddingMultiple:"3px 26px 0 12px",clearSize:"16px",arrowSize:"16px"},Sa={name:"InternalSelection",common:Z,peers:{Popover:yt},self(e){const{borderRadius:n,textColor2:t,textColorDisabled:r,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,iconColor:m,iconColorDisabled:p,clearColor:g,clearColorHover:h,clearColorPressed:C,placeholderColor:S,placeholderColorDisabled:E,fontSizeTiny:b,fontSizeSmall:x,fontSizeMedium:N,fontSizeLarge:U,heightTiny:F,heightSmall:$,heightMedium:D,heightLarge:W,fontWeight:J}=e;return Object.assign(Object.assign({},bd),{fontWeight:J,fontSizeTiny:b,fontSizeSmall:x,fontSizeMedium:N,fontSizeLarge:U,heightTiny:F,heightSmall:$,heightMedium:D,heightLarge:W,borderRadius:n,textColor:t,textColorDisabled:r,placeholderColor:S,placeholderColorDisabled:E,color:o,colorDisabled:i,colorActive:le(a,{alpha:.1}),border:"1px solid #0000",borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 8px 0 ${le(a,{alpha:.4})}`,boxShadowFocus:`0 0 8px 0 ${le(a,{alpha:.4})}`,caretColor:a,arrowColor:m,arrowColorDisabled:p,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,colorActiveWarning:le(l,{alpha:.1}),caretColorWarning:l,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,borderActiveError:`1px solid ${d}`,borderFocusError:`1px solid ${u}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 8px 0 ${le(d,{alpha:.4})}`,boxShadowFocusError:`0 0 8px 0 ${le(d,{alpha:.4})}`,colorActiveError:le(d,{alpha:.1}),caretColorError:d,clearColor:g,clearColorHover:h,clearColorPressed:C})}};function h0(e){const{borderRadius:n,textColor2:t,textColorDisabled:r,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,borderColor:m,iconColor:p,iconColorDisabled:g,clearColor:h,clearColorHover:C,clearColorPressed:S,placeholderColor:E,placeholderColorDisabled:b,fontSizeTiny:x,fontSizeSmall:N,fontSizeMedium:U,fontSizeLarge:F,heightTiny:$,heightSmall:D,heightMedium:W,heightLarge:J,fontWeight:A}=e;return Object.assign(Object.assign({},bd),{fontSizeTiny:x,fontSizeSmall:N,fontSizeMedium:U,fontSizeLarge:F,heightTiny:$,heightSmall:D,heightMedium:W,heightLarge:J,borderRadius:n,fontWeight:A,textColor:t,textColorDisabled:r,placeholderColor:E,placeholderColorDisabled:b,color:o,colorDisabled:i,colorActive:o,border:`1px solid ${m}`,borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 0 2px ${le(a,{alpha:.2})}`,boxShadowFocus:`0 0 0 2px ${le(a,{alpha:.2})}`,caretColor:a,arrowColor:p,arrowColorDisabled:g,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,boxShadowFocusWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,colorActiveWarning:o,caretColorWarning:l,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,borderActiveError:`1px solid ${d}`,borderFocusError:`1px solid ${u}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 0 2px ${le(d,{alpha:.2})}`,boxShadowFocusError:`0 0 0 2px ${le(d,{alpha:.2})}`,colorActiveError:o,caretColorError:d,clearColor:h,clearColorHover:C,clearColorPressed:S})}const m0={name:"InternalSelection",common:Kn,peers:{Popover:f0},self:h0},g0={iconMargin:"11px 8px 0 12px",iconMarginRtl:"11px 12px 0 8px",iconSize:"24px",closeIconSize:"16px",closeSize:"20px",closeMargin:"13px 14px 0 0",closeMarginRtl:"13px 0 0 14px",padding:"13px"},S0={name:"Alert",common:Z,self(e){const{lineHeight:n,borderRadius:t,fontWeightStrong:r,dividerColor:o,inputColor:i,textColor1:a,textColor2:s,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,infoColorSuppl:p,successColorSuppl:g,warningColorSuppl:h,errorColorSuppl:C,fontSize:S}=e;return Object.assign(Object.assign({},g0),{fontSize:S,lineHeight:n,titleFontWeight:r,borderRadius:t,border:`1px solid ${o}`,color:i,titleTextColor:a,iconColor:s,contentTextColor:s,closeBorderRadius:t,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,borderInfo:`1px solid ${le(p,{alpha:.35})}`,colorInfo:le(p,{alpha:.25}),titleTextColorInfo:a,iconColorInfo:p,contentTextColorInfo:s,closeColorHoverInfo:l,closeColorPressedInfo:c,closeIconColorInfo:d,closeIconColorHoverInfo:u,closeIconColorPressedInfo:m,borderSuccess:`1px solid ${le(g,{alpha:.35})}`,colorSuccess:le(g,{alpha:.25}),titleTextColorSuccess:a,iconColorSuccess:g,contentTextColorSuccess:s,closeColorHoverSuccess:l,closeColorPressedSuccess:c,closeIconColorSuccess:d,closeIconColorHoverSuccess:u,closeIconColorPressedSuccess:m,borderWarning:`1px solid ${le(h,{alpha:.35})}`,colorWarning:le(h,{alpha:.25}),titleTextColorWarning:a,iconColorWarning:h,contentTextColorWarning:s,closeColorHoverWarning:l,closeColorPressedWarning:c,closeIconColorWarning:d,closeIconColorHoverWarning:u,closeIconColorPressedWarning:m,borderError:`1px solid ${le(C,{alpha:.35})}`,colorError:le(C,{alpha:.25}),titleTextColorError:a,iconColorError:C,contentTextColorError:s,closeColorHoverError:l,closeColorPressedError:c,closeIconColorError:d,closeIconColorHoverError:u,closeIconColorPressedError:m})}},{cubicBezierEaseInOut:Nn,cubicBezierEaseOut:C0,cubicBezierEaseIn:E0}=Wr;function Td({overflow:e="hidden",duration:n=".3s",originalTransition:t="",leavingDelay:r="0s",foldPadding:o=!1,enterToProps:i=void 0,leaveToProps:a=void 0,reverse:s=!1}={}){const l=s?"leave":"enter",c=s?"enter":"leave";return[Pe(`&.fade-in-height-expand-transition-${c}-from,
 &.fade-in-height-expand-transition-${l}-to`,Object.assign(Object.assign({},i),{opacity:1})),Pe(`&.fade-in-height-expand-transition-${c}-to,
 &.fade-in-height-expand-transition-${l}-from`,Object.assign(Object.assign({},a),{opacity:0,marginTop:"0 !important",marginBottom:"0 !important",paddingTop:o?"0 !important":void 0,paddingBottom:o?"0 !important":void 0})),Pe(`&.fade-in-height-expand-transition-${c}-active`,`
 overflow: ${e};
 transition:
 max-height ${n} ${Nn} ${r},
 opacity ${n} ${C0} ${r},
 margin-top ${n} ${Nn} ${r},
 margin-bottom ${n} ${Nn} ${r},
 padding-top ${n} ${Nn} ${r},
 padding-bottom ${n} ${Nn} ${r}
 ${t?`,${t}`:""}
 `),Pe(`&.fade-in-height-expand-transition-${l}-active`,`
 overflow: ${e};
 transition:
 max-height ${n} ${Nn},
 opacity ${n} ${E0},
 margin-top ${n} ${Nn},
 margin-bottom ${n} ${Nn},
 padding-top ${n} ${Nn},
 padding-bottom ${n} ${Nn}
 ${t?`,${t}`:""}
 `)]}const _0={linkFontSize:"13px",linkPadding:"0 0 0 16px",railWidth:"4px"};function v0(e){const{borderRadius:n,railColor:t,primaryColor:r,primaryColorHover:o,primaryColorPressed:i,textColor2:a}=e;return Object.assign(Object.assign({},_0),{borderRadius:n,railColor:t,railColorActive:r,linkColor:le(r,{alpha:.15}),linkTextColor:a,linkTextColorHover:o,linkTextColorPressed:i,linkTextColorActive:r})}const b0={name:"Anchor",common:Z,self:v0},T0={paddingTiny:"0 8px",paddingSmall:"0 10px",paddingMedium:"0 12px",paddingLarge:"0 14px",clearSize:"16px"};function A0(e){const{textColor2:n,textColor3:t,textColorDisabled:r,primaryColor:o,primaryColorHover:i,inputColor:a,inputColorDisabled:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,borderRadius:m,lineHeight:p,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:C,fontSizeLarge:S,heightTiny:E,heightSmall:b,heightMedium:x,heightLarge:N,clearColor:U,clearColorHover:F,clearColorPressed:$,placeholderColor:D,placeholderColorDisabled:W,iconColor:J,iconColorDisabled:A,iconColorHover:H,iconColorPressed:_,fontWeight:j}=e;return Object.assign(Object.assign({},T0),{fontWeight:j,countTextColorDisabled:r,countTextColor:t,heightTiny:E,heightSmall:b,heightMedium:x,heightLarge:N,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:C,fontSizeLarge:S,lineHeight:p,lineHeightTextarea:p,borderRadius:m,iconSize:"16px",groupLabelColor:a,textColor:n,textColorDisabled:r,textDecorationColor:n,groupLabelTextColor:n,caretColor:o,placeholderColor:D,placeholderColorDisabled:W,color:a,colorDisabled:s,colorFocus:le(o,{alpha:.1}),groupLabelBorder:"1px solid #0000",border:"1px solid #0000",borderHover:`1px solid ${i}`,borderDisabled:"1px solid #0000",borderFocus:`1px solid ${i}`,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`,loadingColor:o,loadingColorWarning:l,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,colorFocusWarning:le(l,{alpha:.1}),borderFocusWarning:`1px solid ${c}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.3})}`,caretColorWarning:l,loadingColorError:d,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,colorFocusError:le(d,{alpha:.1}),borderFocusError:`1px solid ${u}`,boxShadowFocusError:`0 0 8px 0 ${le(d,{alpha:.3})}`,caretColorError:d,clearColor:U,clearColorHover:F,clearColorPressed:$,iconColor:J,iconColorDisabled:A,iconColorHover:H,iconColorPressed:_,suffixTextColor:n})}const En={name:"Input",common:Z,peers:{Scrollbar:cn},self:A0};function x0(e){const{boxShadow2:n}=e;return{menuBoxShadow:n}}const P0={name:"AutoComplete",common:Z,peers:{InternalSelectMenu:Yr,Input:En},self:x0};function R0(e){const{borderRadius:n,avatarColor:t,cardColor:r,fontSize:o,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,modalColor:d,popoverColor:u}=e;return{borderRadius:n,fontSize:o,border:`2px solid ${r}`,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,color:de(r,t),colorModal:de(d,t),colorPopover:de(u,t)}}const Ad={name:"Avatar",common:Z,self:R0};function I0(){return{gap:"-12px"}}const N0={name:"AvatarGroup",common:Z,peers:{Avatar:Ad},self:I0},y0={width:"44px",height:"44px",borderRadius:"22px",iconSize:"26px"},O0={name:"BackTop",common:Z,self(e){const{popoverColor:n,textColor2:t,primaryColorHover:r,primaryColorPressed:o}=e;return Object.assign(Object.assign({},y0),{color:n,textColor:t,iconColor:t,iconColorHover:r,iconColorPressed:o,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)"})}},D0={name:"Badge",common:Z,self(e){const{errorColorSuppl:n,infoColorSuppl:t,successColorSuppl:r,warningColorSuppl:o,fontFamily:i}=e;return{color:n,colorInfo:t,colorSuccess:r,colorError:n,colorWarning:o,fontSize:"12px",fontFamily:i}}},w0={fontWeightActive:"400"};function L0(e){const{fontSize:n,textColor3:t,textColor2:r,borderRadius:o,buttonColor2Hover:i,buttonColor2Pressed:a}=e;return Object.assign(Object.assign({},w0),{fontSize:n,itemLineHeight:"1.25",itemTextColor:t,itemTextColorHover:r,itemTextColorPressed:r,itemTextColorActive:r,itemBorderRadius:o,itemColorHover:i,itemColorPressed:a,separatorColor:t})}const M0={name:"Breadcrumb",common:Z,self:L0},U0={paddingTiny:"0 6px",paddingSmall:"0 10px",paddingMedium:"0 14px",paddingLarge:"0 18px",paddingRoundTiny:"0 10px",paddingRoundSmall:"0 14px",paddingRoundMedium:"0 18px",paddingRoundLarge:"0 22px",iconMarginTiny:"6px",iconMarginSmall:"6px",iconMarginMedium:"6px",iconMarginLarge:"6px",iconSizeTiny:"14px",iconSizeSmall:"18px",iconSizeMedium:"18px",iconSizeLarge:"20px",rippleDuration:".6s"};function xd(e){const{heightTiny:n,heightSmall:t,heightMedium:r,heightLarge:o,borderRadius:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:d,textColor2:u,textColor3:m,primaryColorHover:p,primaryColorPressed:g,borderColor:h,primaryColor:C,baseColor:S,infoColor:E,infoColorHover:b,infoColorPressed:x,successColor:N,successColorHover:U,successColorPressed:F,warningColor:$,warningColorHover:D,warningColorPressed:W,errorColor:J,errorColorHover:A,errorColorPressed:H,fontWeight:_,buttonColor2:j,buttonColor2Hover:ae,buttonColor2Pressed:V,fontWeightStrong:re}=e;return Object.assign(Object.assign({},U0),{heightTiny:n,heightSmall:t,heightMedium:r,heightLarge:o,borderRadiusTiny:i,borderRadiusSmall:i,borderRadiusMedium:i,borderRadiusLarge:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:d,colorOpacitySecondary:"0.16",colorOpacitySecondaryHover:"0.22",colorOpacitySecondaryPressed:"0.28",colorSecondary:j,colorSecondaryHover:ae,colorSecondaryPressed:V,colorTertiary:j,colorTertiaryHover:ae,colorTertiaryPressed:V,colorQuaternary:"#0000",colorQuaternaryHover:ae,colorQuaternaryPressed:V,color:"#0000",colorHover:"#0000",colorPressed:"#0000",colorFocus:"#0000",colorDisabled:"#0000",textColor:u,textColorTertiary:m,textColorHover:p,textColorPressed:g,textColorFocus:p,textColorDisabled:u,textColorText:u,textColorTextHover:p,textColorTextPressed:g,textColorTextFocus:p,textColorTextDisabled:u,textColorGhost:u,textColorGhostHover:p,textColorGhostPressed:g,textColorGhostFocus:p,textColorGhostDisabled:u,border:`1px solid ${h}`,borderHover:`1px solid ${p}`,borderPressed:`1px solid ${g}`,borderFocus:`1px solid ${p}`,borderDisabled:`1px solid ${h}`,rippleColor:C,colorPrimary:C,colorHoverPrimary:p,colorPressedPrimary:g,colorFocusPrimary:p,colorDisabledPrimary:C,textColorPrimary:S,textColorHoverPrimary:S,textColorPressedPrimary:S,textColorFocusPrimary:S,textColorDisabledPrimary:S,textColorTextPrimary:C,textColorTextHoverPrimary:p,textColorTextPressedPrimary:g,textColorTextFocusPrimary:p,textColorTextDisabledPrimary:u,textColorGhostPrimary:C,textColorGhostHoverPrimary:p,textColorGhostPressedPrimary:g,textColorGhostFocusPrimary:p,textColorGhostDisabledPrimary:C,borderPrimary:`1px solid ${C}`,borderHoverPrimary:`1px solid ${p}`,borderPressedPrimary:`1px solid ${g}`,borderFocusPrimary:`1px solid ${p}`,borderDisabledPrimary:`1px solid ${C}`,rippleColorPrimary:C,colorInfo:E,colorHoverInfo:b,colorPressedInfo:x,colorFocusInfo:b,colorDisabledInfo:E,textColorInfo:S,textColorHoverInfo:S,textColorPressedInfo:S,textColorFocusInfo:S,textColorDisabledInfo:S,textColorTextInfo:E,textColorTextHoverInfo:b,textColorTextPressedInfo:x,textColorTextFocusInfo:b,textColorTextDisabledInfo:u,textColorGhostInfo:E,textColorGhostHoverInfo:b,textColorGhostPressedInfo:x,textColorGhostFocusInfo:b,textColorGhostDisabledInfo:E,borderInfo:`1px solid ${E}`,borderHoverInfo:`1px solid ${b}`,borderPressedInfo:`1px solid ${x}`,borderFocusInfo:`1px solid ${b}`,borderDisabledInfo:`1px solid ${E}`,rippleColorInfo:E,colorSuccess:N,colorHoverSuccess:U,colorPressedSuccess:F,colorFocusSuccess:U,colorDisabledSuccess:N,textColorSuccess:S,textColorHoverSuccess:S,textColorPressedSuccess:S,textColorFocusSuccess:S,textColorDisabledSuccess:S,textColorTextSuccess:N,textColorTextHoverSuccess:U,textColorTextPressedSuccess:F,textColorTextFocusSuccess:U,textColorTextDisabledSuccess:u,textColorGhostSuccess:N,textColorGhostHoverSuccess:U,textColorGhostPressedSuccess:F,textColorGhostFocusSuccess:U,textColorGhostDisabledSuccess:N,borderSuccess:`1px solid ${N}`,borderHoverSuccess:`1px solid ${U}`,borderPressedSuccess:`1px solid ${F}`,borderFocusSuccess:`1px solid ${U}`,borderDisabledSuccess:`1px solid ${N}`,rippleColorSuccess:N,colorWarning:$,colorHoverWarning:D,colorPressedWarning:W,colorFocusWarning:D,colorDisabledWarning:$,textColorWarning:S,textColorHoverWarning:S,textColorPressedWarning:S,textColorFocusWarning:S,textColorDisabledWarning:S,textColorTextWarning:$,textColorTextHoverWarning:D,textColorTextPressedWarning:W,textColorTextFocusWarning:D,textColorTextDisabledWarning:u,textColorGhostWarning:$,textColorGhostHoverWarning:D,textColorGhostPressedWarning:W,textColorGhostFocusWarning:D,textColorGhostDisabledWarning:$,borderWarning:`1px solid ${$}`,borderHoverWarning:`1px solid ${D}`,borderPressedWarning:`1px solid ${W}`,borderFocusWarning:`1px solid ${D}`,borderDisabledWarning:`1px solid ${$}`,rippleColorWarning:$,colorError:J,colorHoverError:A,colorPressedError:H,colorFocusError:A,colorDisabledError:J,textColorError:S,textColorHoverError:S,textColorPressedError:S,textColorFocusError:S,textColorDisabledError:S,textColorTextError:J,textColorTextHoverError:A,textColorTextPressedError:H,textColorTextFocusError:A,textColorTextDisabledError:u,textColorGhostError:J,textColorGhostHoverError:A,textColorGhostPressedError:H,textColorGhostFocusError:A,textColorGhostDisabledError:J,borderError:`1px solid ${J}`,borderHoverError:`1px solid ${A}`,borderPressedError:`1px solid ${H}`,borderFocusError:`1px solid ${A}`,borderDisabledError:`1px solid ${J}`,rippleColorError:J,waveOpacity:"0.6",fontWeight:_,fontWeightStrong:re})}const sb={common:Kn,self:xd},mn={name:"Button",common:Z,self(e){const n=xd(e);return n.waveOpacity="0.8",n.colorOpacitySecondary="0.16",n.colorOpacitySecondaryHover="0.2",n.colorOpacitySecondaryPressed="0.12",n}},F0={titleFontSize:"22px"};function H0(e){const{borderRadius:n,fontSize:t,lineHeight:r,textColor2:o,textColor1:i,textColorDisabled:a,dividerColor:s,fontWeightStrong:l,primaryColor:c,baseColor:d,hoverColor:u,cardColor:m,modalColor:p,popoverColor:g}=e;return Object.assign(Object.assign({},F0),{borderRadius:n,borderColor:de(m,s),borderColorModal:de(p,s),borderColorPopover:de(g,s),textColor:o,titleFontWeight:l,titleTextColor:i,dayTextColor:a,fontSize:t,lineHeight:r,dateColorCurrent:c,dateTextColorCurrent:d,cellColorHover:de(m,u),cellColorHoverModal:de(p,u),cellColorHoverPopover:de(g,u),cellColor:m,cellColorModal:p,cellColorPopover:g,barColor:c})}const k0={name:"Calendar",common:Z,peers:{Button:mn},self:H0},B0={paddingSmall:"12px 16px 12px",paddingMedium:"19px 24px 20px",paddingLarge:"23px 32px 24px",paddingHuge:"27px 40px 28px",titleFontSizeSmall:"16px",titleFontSizeMedium:"18px",titleFontSizeLarge:"18px",titleFontSizeHuge:"18px",closeIconSize:"18px",closeSize:"22px"};function z0(e){const{primaryColor:n,borderRadius:t,lineHeight:r,fontSize:o,cardColor:i,textColor2:a,textColor1:s,dividerColor:l,fontWeightStrong:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,closeColorHover:p,closeColorPressed:g,modalColor:h,boxShadow1:C,popoverColor:S,actionColor:E}=e;return Object.assign(Object.assign({},B0),{lineHeight:r,color:i,colorModal:h,colorPopover:S,colorTarget:n,colorEmbedded:E,colorEmbeddedModal:E,colorEmbeddedPopover:E,textColor:a,titleTextColor:s,borderColor:l,actionColor:E,titleFontWeight:c,closeColorHover:p,closeColorPressed:g,closeBorderRadius:t,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,fontSizeSmall:o,fontSizeMedium:o,fontSizeLarge:o,fontSizeHuge:o,boxShadow:C,borderRadius:t})}const Pd={name:"Card",common:Z,self(e){const n=z0(e),{cardColor:t,modalColor:r,popoverColor:o}=e;return n.colorEmbedded=t,n.colorEmbeddedModal=r,n.colorEmbeddedPopover=o,n}};function W0(){return{dotSize:"8px",dotColor:"rgba(255, 255, 255, .3)",dotColorActive:"rgba(255, 255, 255, 1)",dotColorFocus:"rgba(255, 255, 255, .5)",dotLineWidth:"16px",dotLineWidthActive:"24px",arrowColor:"#eee"}}const $0={name:"Carousel",common:Z,self:W0},j0={sizeSmall:"14px",sizeMedium:"16px",sizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"};function Y0(e){const{baseColor:n,inputColorDisabled:t,cardColor:r,modalColor:o,popoverColor:i,textColorDisabled:a,borderColor:s,primaryColor:l,textColor2:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,borderRadiusSmall:p,lineHeight:g}=e;return Object.assign(Object.assign({},j0),{labelLineHeight:g,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,borderRadius:p,color:n,colorChecked:l,colorDisabled:t,colorDisabledChecked:t,colorTableHeader:r,colorTableHeaderModal:o,colorTableHeaderPopover:i,checkMarkColor:n,checkMarkColorDisabled:a,checkMarkColorDisabledChecked:a,border:`1px solid ${s}`,borderDisabled:`1px solid ${s}`,borderDisabledChecked:`1px solid ${s}`,borderChecked:`1px solid ${l}`,borderFocus:`1px solid ${l}`,boxShadowFocus:`0 0 0 2px ${le(l,{alpha:.3})}`,textColor:c,textColorDisabled:a})}const tr={name:"Checkbox",common:Z,self(e){const{cardColor:n}=e,t=Y0(e);return t.color="#0000",t.checkMarkColor=n,t}};function G0(e){const{borderRadius:n,boxShadow2:t,popoverColor:r,textColor2:o,textColor3:i,primaryColor:a,textColorDisabled:s,dividerColor:l,hoverColor:c,fontSizeMedium:d,heightMedium:u}=e;return{menuBorderRadius:n,menuColor:r,menuBoxShadow:t,menuDividerColor:l,menuHeight:"calc(var(--n-option-height) * 6.6)",optionArrowColor:i,optionHeight:u,optionFontSize:d,optionColorHover:c,optionTextColor:o,optionTextColorActive:a,optionTextColorDisabled:s,optionCheckMarkColor:a,loadingColor:a,columnWidth:"180px"}}const V0={name:"Cascader",common:Z,peers:{InternalSelectMenu:Yr,InternalSelection:Sa,Scrollbar:cn,Checkbox:tr,Empty:Cd},self:G0},Rd={name:"Code",common:Z,self(e){const{textColor2:n,fontSize:t,fontWeightStrong:r,textColor3:o}=e;return{textColor:n,fontSize:t,fontWeightStrong:r,"mono-3":"#5c6370","hue-1":"#56b6c2","hue-2":"#61aeee","hue-3":"#c678dd","hue-4":"#98c379","hue-5":"#e06c75","hue-5-2":"#be5046","hue-6":"#d19a66","hue-6-2":"#e6c07b",lineNumberTextColor:o}}};function Id(e){const{fontWeight:n,textColor1:t,textColor2:r,textColorDisabled:o,dividerColor:i,fontSize:a}=e;return{titleFontSize:a,titleFontWeight:n,dividerColor:i,titleTextColor:t,titleTextColorDisabled:o,fontSize:a,textColor:r,arrowColor:r,arrowColorDisabled:o,itemMargin:"16px 0 0 0",titlePadding:"16px 0 0 0"}}const q0={common:Kn,self:Id},X0={name:"Collapse",common:Z,self:Id},K0=Ze("collapse","width: 100%;",[Ze("collapse-item",`
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 margin: var(--n-item-margin);
 `,[Qe("disabled",[Me("header","cursor: not-allowed;",[Me("header-main",`
 color: var(--n-title-text-color-disabled);
 `),Ze("collapse-item-arrow",`
 color: var(--n-arrow-color-disabled);
 `)])]),Ze("collapse-item","margin-left: 32px;"),Pe("&:first-child","margin-top: 0;"),Pe("&:first-child >",[Me("header","padding-top: 0;")]),Qe("left-arrow-placement",[Me("header",[Ze("collapse-item-arrow","margin-right: 4px;")])]),Qe("right-arrow-placement",[Me("header",[Ze("collapse-item-arrow","margin-left: 4px;")])]),Me("content-wrapper",[Me("content-inner","padding-top: 16px;"),Td({duration:"0.15s"})]),Qe("active",[Me("header",[Qe("active",[Ze("collapse-item-arrow","transform: rotate(90deg);")])])]),Pe("&:not(:first-child)","border-top: 1px solid var(--n-divider-color);"),Oc("disabled",[Qe("trigger-area-main",[Me("header",[Me("header-main","cursor: pointer;"),Ze("collapse-item-arrow","cursor: default;")])]),Qe("trigger-area-arrow",[Me("header",[Ze("collapse-item-arrow","cursor: pointer;")])]),Qe("trigger-area-extra",[Me("header",[Me("header-extra","cursor: pointer;")])])]),Me("header",`
 font-size: var(--n-title-font-size);
 display: flex;
 flex-wrap: nowrap;
 align-items: center;
 transition: color .3s var(--n-bezier);
 position: relative;
 padding: var(--n-title-padding);
 color: var(--n-title-text-color);
 `,[Me("header-main",`
 display: flex;
 flex-wrap: nowrap;
 align-items: center;
 font-weight: var(--n-title-font-weight);
 transition: color .3s var(--n-bezier);
 flex: 1;
 color: var(--n-title-text-color);
 `),Me("header-extra",`
 display: flex;
 align-items: center;
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),Ze("collapse-item-arrow",`
 display: flex;
 transition:
 transform .15s var(--n-bezier),
 color .3s var(--n-bezier);
 font-size: 18px;
 color: var(--n-arrow-color);
 `)])])]),Q0=Object.assign(Object.assign({},$r.props),{defaultExpandedNames:{type:[Array,String],default:null},expandedNames:[Array,String],arrowPlacement:{type:String,default:"left"},accordion:{type:Boolean,default:!1},displayDirective:{type:String,default:"if"},triggerAreas:{type:Array,default:()=>["main","extra","arrow"]},onItemHeaderClick:[Function,Array],"onUpdate:expandedNames":[Function,Array],onUpdateExpandedNames:[Function,Array],onExpandedNamesChange:{type:[Function,Array],validator:()=>!0,default:void 0}}),Nd="n-collapse",J0=Xe({name:"Collapse",props:Q0,slots:Object,setup(e,{slots:n}){const{mergedClsPrefixRef:t,inlineThemeDisabled:r,mergedRtlRef:o}=Fo(e),i=Le(e.defaultExpandedNames),a=Ee(()=>e.expandedNames),s=Ah(a,i),l=$r("Collapse","-collapse",K0,q0,e,t);function c(h){const{"onUpdate:expandedNames":C,onUpdateExpandedNames:S,onExpandedNamesChange:E}=e;S&&fr(S,h),C&&fr(C,h),E&&fr(E,h),i.value=h}function d(h){const{onItemHeaderClick:C}=e;C&&fr(C,h)}function u(h,C,S){const{accordion:E}=e,{value:b}=s;if(E)h?(c([C]),d({name:C,expanded:!0,event:S})):(c([]),d({name:C,expanded:!1,event:S}));else if(!Array.isArray(b))c([C]),d({name:C,expanded:!0,event:S});else{const x=b.slice(),N=x.findIndex(U=>C===U);~N?(x.splice(N,1),c(x),d({name:C,expanded:!1,event:S})):(x.push(C),c(x),d({name:C,expanded:!0,event:S}))}}st(Nd,{props:e,mergedClsPrefixRef:t,expandedNamesRef:s,slots:n,toggleItem:u});const m=ha("Collapse",o,t),p=Ee(()=>{const{common:{cubicBezierEaseInOut:h},self:{titleFontWeight:C,dividerColor:S,titlePadding:E,titleTextColor:b,titleTextColorDisabled:x,textColor:N,arrowColor:U,fontSize:F,titleFontSize:$,arrowColorDisabled:D,itemMargin:W}}=l.value;return{"--n-font-size":F,"--n-bezier":h,"--n-text-color":N,"--n-divider-color":S,"--n-title-padding":E,"--n-title-font-size":$,"--n-title-text-color":b,"--n-title-text-color-disabled":x,"--n-title-font-weight":C,"--n-arrow-color":U,"--n-arrow-color-disabled":D,"--n-item-margin":W}}),g=r?Hc("collapse",void 0,p,e):void 0;return{rtlEnabled:m,mergedTheme:l,mergedClsPrefix:t,cssVars:r?void 0:p,themeClass:g==null?void 0:g.themeClass,onRender:g==null?void 0:g.onRender}},render(){var e;return(e=this.onRender)===null||e===void 0||e.call(this),te("div",{class:[`${this.mergedClsPrefix}-collapse`,this.rtlEnabled&&`${this.mergedClsPrefix}-collapse--rtl`,this.themeClass],style:this.cssVars},this.$slots)}}),Z0=Xe({name:"CollapseItemContent",props:{displayDirective:{type:String,required:!0},show:Boolean,clsPrefix:{type:String,required:!0}},setup(e){return{onceTrue:Th(Ur(e,"show"))}},render(){return te(fd,null,{default:()=>{const{show:e,displayDirective:n,onceTrue:t,clsPrefix:r}=this,o=n==="show"&&t,i=te("div",{class:`${r}-collapse-item__content-wrapper`},te("div",{class:`${r}-collapse-item__content-inner`},this.$slots));return o?Dl(i,[[fp,e]]):e?i:null}})}}),eC={title:String,name:[String,Number],disabled:Boolean,displayDirective:String},nC=Xe({name:"CollapseItem",props:eC,setup(e){const{mergedRtlRef:n}=Fo(e),t=Uc(),r=Ni(()=>{var u;return(u=e.name)!==null&&u!==void 0?u:t}),o=qe(Nd);o||Fc("collapse-item","`n-collapse-item` must be placed inside `n-collapse`.");const{expandedNamesRef:i,props:a,mergedClsPrefixRef:s,slots:l}=o,c=Ee(()=>{const{value:u}=i;if(Array.isArray(u)){const{value:m}=r;return!~u.findIndex(p=>p===m)}else if(u){const{value:m}=r;return m!==u}return!0});return{rtlEnabled:ha("Collapse",n,s),collapseSlots:l,randomName:t,mergedClsPrefix:s,collapsed:c,triggerAreas:Ur(a,"triggerAreas"),mergedDisplayDirective:Ee(()=>{const{displayDirective:u}=e;return u||a.displayDirective}),arrowPlacement:Ee(()=>a.arrowPlacement),handleClick(u){let m="main";hs(u,"arrow")&&(m="arrow"),hs(u,"extra")&&(m="extra"),a.triggerAreas.includes(m)&&o&&!e.disabled&&o.toggleItem(c.value,r.value,u)}}},render(){const{collapseSlots:e,$slots:n,arrowPlacement:t,collapsed:r,mergedDisplayDirective:o,mergedClsPrefix:i,disabled:a,triggerAreas:s}=this,l=gs(n.header,{collapsed:r},()=>[this.title]),c=n["header-extra"]||e["header-extra"],d=n.arrow||e.arrow;return te("div",{class:[`${i}-collapse-item`,`${i}-collapse-item--${t}-arrow-placement`,a&&`${i}-collapse-item--disabled`,!r&&`${i}-collapse-item--active`,s.map(u=>`${i}-collapse-item--trigger-area-${u}`)]},te("div",{class:[`${i}-collapse-item__header`,!r&&`${i}-collapse-item__header--active`]},te("div",{class:`${i}-collapse-item__header-main`,onClick:this.handleClick},t==="right"&&l,te("div",{class:`${i}-collapse-item-arrow`,key:this.rtlEnabled?0:1,"data-arrow":!0},gs(d,{collapsed:r},()=>[te(ga,{clsPrefix:i},{default:()=>this.rtlEnabled?te($S,null):te(jS,null)})])),t==="left"&&l),wh(c,{collapsed:r},u=>te("div",{class:`${i}-collapse-item__header-extra`,onClick:this.handleClick,"data-extra":!0},u))),te(Z0,{clsPrefix:i,displayDirective:o,show:!r},n))}});function tC(e){const{cubicBezierEaseInOut:n}=e;return{bezier:n}}const rC={name:"CollapseTransition",common:Z,self:tC};function oC(e){const{fontSize:n,boxShadow2:t,popoverColor:r,textColor2:o,borderRadius:i,borderColor:a,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,dividerColor:p}=e;return{panelFontSize:n,boxShadow:t,color:r,textColor:o,borderRadius:i,border:`1px solid ${a}`,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,dividerColor:p}}const iC={name:"ColorPicker",common:Z,peers:{Input:En,Button:mn},self:oC},aC={abstract:Boolean,bordered:{type:Boolean,default:void 0},clsPrefix:String,locale:Object,dateLocale:Object,namespace:String,rtl:Array,tag:{type:String,default:"div"},hljs:Object,katex:Object,theme:Object,themeOverrides:Object,componentOptions:Object,icons:Object,breakpoints:Object,preflightStyleDisabled:Boolean,styleMountTarget:Object,inlineThemeDisabled:{type:Boolean,default:void 0},as:{type:String,validator:()=>(yh("config-provider","`as` is deprecated, please use `tag` instead."),!0),default:void 0}},sC=Xe({name:"ConfigProvider",alias:["App"],props:aC,setup(e){const n=qe(dt,null),t=Ee(()=>{const{theme:h}=e;if(h===null)return;const C=n==null?void 0:n.mergedThemeRef.value;return h===void 0?C:C===void 0?h:Object.assign({},C,h)}),r=Ee(()=>{const{themeOverrides:h}=e;if(h!==null){if(h===void 0)return n==null?void 0:n.mergedThemeOverridesRef.value;{const C=n==null?void 0:n.mergedThemeOverridesRef.value;return C===void 0?h:pr({},C,h)}}}),o=Ni(()=>{const{namespace:h}=e;return h===void 0?n==null?void 0:n.mergedNamespaceRef.value:h}),i=Ni(()=>{const{bordered:h}=e;return h===void 0?n==null?void 0:n.mergedBorderedRef.value:h}),a=Ee(()=>{const{icons:h}=e;return h===void 0?n==null?void 0:n.mergedIconsRef.value:h}),s=Ee(()=>{const{componentOptions:h}=e;return h!==void 0?h:n==null?void 0:n.mergedComponentPropsRef.value}),l=Ee(()=>{const{clsPrefix:h}=e;return h!==void 0?h:n?n.mergedClsPrefixRef.value:yi}),c=Ee(()=>{var h;const{rtl:C}=e;if(C===void 0)return n==null?void 0:n.mergedRtlRef.value;const S={};for(const E of C)S[E.name]=gi(E),(h=E.peers)===null||h===void 0||h.forEach(b=>{b.name in S||(S[b.name]=gi(b))});return S}),d=Ee(()=>e.breakpoints||(n==null?void 0:n.mergedBreakpointsRef.value)),u=e.inlineThemeDisabled||(n==null?void 0:n.inlineThemeDisabled),m=e.preflightStyleDisabled||(n==null?void 0:n.preflightStyleDisabled),p=e.styleMountTarget||(n==null?void 0:n.styleMountTarget),g=Ee(()=>{const{value:h}=t,{value:C}=r,S=C&&Object.keys(C).length!==0,E=h==null?void 0:h.name;return E?S?`${E}-${yr(JSON.stringify(r.value))}`:E:S?yr(JSON.stringify(r.value)):""});return st(dt,{mergedThemeHashRef:g,mergedBreakpointsRef:d,mergedRtlRef:c,mergedIconsRef:a,mergedComponentPropsRef:s,mergedBorderedRef:i,mergedNamespaceRef:o,mergedClsPrefixRef:l,mergedLocaleRef:Ee(()=>{const{locale:h}=e;if(h!==null)return h===void 0?n==null?void 0:n.mergedLocaleRef.value:h}),mergedDateLocaleRef:Ee(()=>{const{dateLocale:h}=e;if(h!==null)return h===void 0?n==null?void 0:n.mergedDateLocaleRef.value:h}),mergedHljsRef:Ee(()=>{const{hljs:h}=e;return h===void 0?n==null?void 0:n.mergedHljsRef.value:h}),mergedKatexRef:Ee(()=>{const{katex:h}=e;return h===void 0?n==null?void 0:n.mergedKatexRef.value:h}),mergedThemeRef:t,mergedThemeOverridesRef:r,inlineThemeDisabled:u||!1,preflightStyleDisabled:m||!1,styleMountTarget:p}),{mergedClsPrefix:l,mergedBordered:i,mergedNamespace:o,mergedTheme:t,mergedThemeOverrides:r}},render(){var e,n,t,r;return this.abstract?(r=(t=this.$slots).default)===null||r===void 0?void 0:r.call(t):te(this.as||this.tag,{class:`${this.mergedClsPrefix||yi}-config-provider`},(n=(e=this.$slots).default)===null||n===void 0?void 0:n.call(e))}}),yd={name:"Popselect",common:Z,peers:{Popover:yt,InternalSelectMenu:Yr}};function Od(e){const{boxShadow2:n}=e;return{menuBoxShadow:n}}const lb={name:"Select",common:Kn,peers:{InternalSelection:m0,InternalSelectMenu:d0},self:Od},Dd={name:"Select",common:Z,peers:{InternalSelection:Sa,InternalSelectMenu:Yr},self:Od},lC={itemPaddingSmall:"0 4px",itemMarginSmall:"0 0 0 8px",itemMarginSmallRtl:"0 8px 0 0",itemPaddingMedium:"0 4px",itemMarginMedium:"0 0 0 8px",itemMarginMediumRtl:"0 8px 0 0",itemPaddingLarge:"0 4px",itemMarginLarge:"0 0 0 8px",itemMarginLargeRtl:"0 8px 0 0",buttonIconSizeSmall:"14px",buttonIconSizeMedium:"16px",buttonIconSizeLarge:"18px",inputWidthSmall:"60px",selectWidthSmall:"unset",inputMarginSmall:"0 0 0 8px",inputMarginSmallRtl:"0 8px 0 0",selectMarginSmall:"0 0 0 8px",prefixMarginSmall:"0 8px 0 0",suffixMarginSmall:"0 0 0 8px",inputWidthMedium:"60px",selectWidthMedium:"unset",inputMarginMedium:"0 0 0 8px",inputMarginMediumRtl:"0 8px 0 0",selectMarginMedium:"0 0 0 8px",prefixMarginMedium:"0 8px 0 0",suffixMarginMedium:"0 0 0 8px",inputWidthLarge:"60px",selectWidthLarge:"unset",inputMarginLarge:"0 0 0 8px",inputMarginLargeRtl:"0 8px 0 0",selectMarginLarge:"0 0 0 8px",prefixMarginLarge:"0 8px 0 0",suffixMarginLarge:"0 0 0 8px"};function cC(e){const{textColor2:n,primaryColor:t,primaryColorHover:r,primaryColorPressed:o,inputColorDisabled:i,textColorDisabled:a,borderColor:s,borderRadius:l,fontSizeTiny:c,fontSizeSmall:d,fontSizeMedium:u,heightTiny:m,heightSmall:p,heightMedium:g}=e;return Object.assign(Object.assign({},lC),{buttonColor:"#0000",buttonColorHover:"#0000",buttonColorPressed:"#0000",buttonBorder:`1px solid ${s}`,buttonBorderHover:`1px solid ${s}`,buttonBorderPressed:`1px solid ${s}`,buttonIconColor:n,buttonIconColorHover:n,buttonIconColorPressed:n,itemTextColor:n,itemTextColorHover:r,itemTextColorPressed:o,itemTextColorActive:t,itemTextColorDisabled:a,itemColor:"#0000",itemColorHover:"#0000",itemColorPressed:"#0000",itemColorActive:"#0000",itemColorActiveHover:"#0000",itemColorDisabled:i,itemBorder:"1px solid #0000",itemBorderHover:"1px solid #0000",itemBorderPressed:"1px solid #0000",itemBorderActive:`1px solid ${t}`,itemBorderDisabled:`1px solid ${s}`,itemBorderRadius:l,itemSizeSmall:m,itemSizeMedium:p,itemSizeLarge:g,itemFontSizeSmall:c,itemFontSizeMedium:d,itemFontSizeLarge:u,jumperFontSizeSmall:c,jumperFontSizeMedium:d,jumperFontSizeLarge:u,jumperTextColor:n,jumperTextColorDisabled:a})}const wd={name:"Pagination",common:Z,peers:{Select:Dd,Input:En,Popselect:yd},self(e){const{primaryColor:n,opacity3:t}=e,r=le(n,{alpha:Number(t)}),o=cC(e);return o.itemBorderActive=`1px solid ${r}`,o.itemBorderDisabled="1px solid #0000",o}},dC={padding:"4px 0",optionIconSizeSmall:"14px",optionIconSizeMedium:"16px",optionIconSizeLarge:"16px",optionIconSizeHuge:"18px",optionSuffixWidthSmall:"14px",optionSuffixWidthMedium:"14px",optionSuffixWidthLarge:"16px",optionSuffixWidthHuge:"16px",optionIconSuffixWidthSmall:"32px",optionIconSuffixWidthMedium:"32px",optionIconSuffixWidthLarge:"36px",optionIconSuffixWidthHuge:"36px",optionPrefixWidthSmall:"14px",optionPrefixWidthMedium:"14px",optionPrefixWidthLarge:"16px",optionPrefixWidthHuge:"16px",optionIconPrefixWidthSmall:"36px",optionIconPrefixWidthMedium:"36px",optionIconPrefixWidthLarge:"40px",optionIconPrefixWidthHuge:"40px"};function uC(e){const{primaryColor:n,textColor2:t,dividerColor:r,hoverColor:o,popoverColor:i,invertedColor:a,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:d,fontSizeHuge:u,heightSmall:m,heightMedium:p,heightLarge:g,heightHuge:h,textColor3:C,opacityDisabled:S}=e;return Object.assign(Object.assign({},dC),{optionHeightSmall:m,optionHeightMedium:p,optionHeightLarge:g,optionHeightHuge:h,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:d,fontSizeHuge:u,optionTextColor:t,optionTextColorHover:t,optionTextColorActive:n,optionTextColorChildActive:n,color:i,dividerColor:r,suffixColor:t,prefixColor:t,optionColorHover:o,optionColorActive:le(n,{alpha:.1}),groupHeaderTextColor:C,optionTextColorInverted:"#BBB",optionTextColorHoverInverted:"#FFF",optionTextColorActiveInverted:"#FFF",optionTextColorChildActiveInverted:"#FFF",colorInverted:a,dividerColorInverted:"#BBB",suffixColorInverted:"#BBB",prefixColorInverted:"#BBB",optionColorHoverInverted:n,optionColorActiveInverted:n,groupHeaderTextColorInverted:"#AAA",optionOpacityDisabled:S})}const Ca={name:"Dropdown",common:Z,peers:{Popover:yt},self(e){const{primaryColorSuppl:n,primaryColor:t,popoverColor:r}=e,o=uC(e);return o.colorInverted=r,o.optionColorActive=le(t,{alpha:.15}),o.optionColorActiveInverted=n,o.optionColorHoverInverted=n,o}},fC={padding:"8px 14px"},zo={name:"Tooltip",common:Z,peers:{Popover:yt},self(e){const{borderRadius:n,boxShadow2:t,popoverColor:r,textColor2:o}=e;return Object.assign(Object.assign({},fC),{borderRadius:n,boxShadow:t,color:r,textColor:o})}},Ld={name:"Ellipsis",common:Z,peers:{Tooltip:zo}},pC={radioSizeSmall:"14px",radioSizeMedium:"16px",radioSizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"},Md={name:"Radio",common:Z,self(e){const{borderColor:n,primaryColor:t,baseColor:r,textColorDisabled:o,inputColorDisabled:i,textColor2:a,opacityDisabled:s,borderRadius:l,fontSizeSmall:c,fontSizeMedium:d,fontSizeLarge:u,heightSmall:m,heightMedium:p,heightLarge:g,lineHeight:h}=e;return Object.assign(Object.assign({},pC),{labelLineHeight:h,buttonHeightSmall:m,buttonHeightMedium:p,buttonHeightLarge:g,fontSizeSmall:c,fontSizeMedium:d,fontSizeLarge:u,boxShadow:`inset 0 0 0 1px ${n}`,boxShadowActive:`inset 0 0 0 1px ${t}`,boxShadowFocus:`inset 0 0 0 1px ${t}, 0 0 0 2px ${le(t,{alpha:.3})}`,boxShadowHover:`inset 0 0 0 1px ${t}`,boxShadowDisabled:`inset 0 0 0 1px ${n}`,color:"#0000",colorDisabled:i,colorActive:"#0000",textColor:a,textColorDisabled:o,dotColorActive:t,dotColorDisabled:n,buttonBorderColor:n,buttonBorderColorActive:t,buttonBorderColorHover:t,buttonColor:"#0000",buttonColorActive:t,buttonTextColor:a,buttonTextColorActive:r,buttonTextColorHover:t,opacityDisabled:s,buttonBoxShadowFocus:`inset 0 0 0 1px ${t}, 0 0 0 2px ${le(t,{alpha:.3})}`,buttonBoxShadowHover:`inset 0 0 0 1px ${t}`,buttonBoxShadow:"inset 0 0 0 1px #0000",buttonBorderRadius:l})}},hC={thPaddingSmall:"8px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"8px",tdPaddingMedium:"12px",tdPaddingLarge:"12px",sorterSize:"15px",resizableContainerSize:"8px",resizableSize:"2px",filterSize:"15px",paginationMargin:"12px 0 0 0",emptyPadding:"48px 0",actionPadding:"8px 12px",actionButtonMargin:"0 8px 0 0"};function mC(e){const{cardColor:n,modalColor:t,popoverColor:r,textColor2:o,textColor1:i,tableHeaderColor:a,tableColorHover:s,iconColor:l,primaryColor:c,fontWeightStrong:d,borderRadius:u,lineHeight:m,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,dividerColor:C,heightSmall:S,opacityDisabled:E,tableColorStriped:b}=e;return Object.assign(Object.assign({},hC),{actionDividerColor:C,lineHeight:m,borderRadius:u,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,borderColor:de(n,C),tdColorHover:de(n,s),tdColorSorting:de(n,s),tdColorStriped:de(n,b),thColor:de(n,a),thColorHover:de(de(n,a),s),thColorSorting:de(de(n,a),s),tdColor:n,tdTextColor:o,thTextColor:i,thFontWeight:d,thButtonColorHover:s,thIconColor:l,thIconColorActive:c,borderColorModal:de(t,C),tdColorHoverModal:de(t,s),tdColorSortingModal:de(t,s),tdColorStripedModal:de(t,b),thColorModal:de(t,a),thColorHoverModal:de(de(t,a),s),thColorSortingModal:de(de(t,a),s),tdColorModal:t,borderColorPopover:de(r,C),tdColorHoverPopover:de(r,s),tdColorSortingPopover:de(r,s),tdColorStripedPopover:de(r,b),thColorPopover:de(r,a),thColorHoverPopover:de(de(r,a),s),thColorSortingPopover:de(de(r,a),s),tdColorPopover:r,boxShadowBefore:"inset -12px 0 8px -12px rgba(0, 0, 0, .18)",boxShadowAfter:"inset 12px 0 8px -12px rgba(0, 0, 0, .18)",loadingColor:c,loadingSize:S,opacityLoading:E})}const gC={name:"DataTable",common:Z,peers:{Button:mn,Checkbox:tr,Radio:Md,Pagination:wd,Scrollbar:cn,Empty:Nt,Popover:yt,Ellipsis:Ld,Dropdown:Ca},self(e){const n=mC(e);return n.boxShadowAfter="inset 12px 0 8px -12px rgba(0, 0, 0, .36)",n.boxShadowBefore="inset -12px 0 8px -12px rgba(0, 0, 0, .36)",n}};function SC(e){const{textColorBase:n,opacity1:t,opacity2:r,opacity3:o,opacity4:i,opacity5:a}=e;return{color:n,opacity1Depth:t,opacity2Depth:r,opacity3Depth:o,opacity4Depth:i,opacity5Depth:a}}const CC={name:"Icon",common:Z,self:SC},EC={itemFontSize:"12px",itemHeight:"36px",itemWidth:"52px",panelActionPadding:"8px 0"};function _C(e){const{popoverColor:n,textColor2:t,primaryColor:r,hoverColor:o,dividerColor:i,opacityDisabled:a,boxShadow2:s,borderRadius:l,iconColor:c,iconColorDisabled:d}=e;return Object.assign(Object.assign({},EC),{panelColor:n,panelBoxShadow:s,panelDividerColor:i,itemTextColor:t,itemTextColorActive:r,itemColorHover:o,itemOpacityDisabled:a,itemBorderRadius:l,borderRadius:l,iconColor:c,iconColorDisabled:d})}const Ud={name:"TimePicker",common:Z,peers:{Scrollbar:cn,Button:mn,Input:En},self:_C},vC={itemSize:"24px",itemCellWidth:"38px",itemCellHeight:"32px",scrollItemWidth:"80px",scrollItemHeight:"40px",panelExtraFooterPadding:"8px 12px",panelActionPadding:"8px 12px",calendarTitlePadding:"0",calendarTitleHeight:"28px",arrowSize:"14px",panelHeaderPadding:"8px 12px",calendarDaysHeight:"32px",calendarTitleGridTempateColumns:"28px 28px 1fr 28px 28px",calendarLeftPaddingDate:"6px 12px 4px 12px",calendarLeftPaddingDatetime:"4px 12px",calendarLeftPaddingDaterange:"6px 12px 4px 12px",calendarLeftPaddingDatetimerange:"4px 12px",calendarLeftPaddingMonth:"0",calendarLeftPaddingYear:"0",calendarLeftPaddingQuarter:"0",calendarLeftPaddingMonthrange:"0",calendarLeftPaddingQuarterrange:"0",calendarLeftPaddingYearrange:"0",calendarLeftPaddingWeek:"6px 12px 4px 12px",calendarRightPaddingDate:"6px 12px 4px 12px",calendarRightPaddingDatetime:"4px 12px",calendarRightPaddingDaterange:"6px 12px 4px 12px",calendarRightPaddingDatetimerange:"4px 12px",calendarRightPaddingMonth:"0",calendarRightPaddingYear:"0",calendarRightPaddingQuarter:"0",calendarRightPaddingMonthrange:"0",calendarRightPaddingQuarterrange:"0",calendarRightPaddingYearrange:"0",calendarRightPaddingWeek:"0"};function bC(e){const{hoverColor:n,fontSize:t,textColor2:r,textColorDisabled:o,popoverColor:i,primaryColor:a,borderRadiusSmall:s,iconColor:l,iconColorDisabled:c,textColor1:d,dividerColor:u,boxShadow2:m,borderRadius:p,fontWeightStrong:g}=e;return Object.assign(Object.assign({},vC),{itemFontSize:t,calendarDaysFontSize:t,calendarTitleFontSize:t,itemTextColor:r,itemTextColorDisabled:o,itemTextColorActive:i,itemTextColorCurrent:a,itemColorIncluded:le(a,{alpha:.1}),itemColorHover:n,itemColorDisabled:n,itemColorActive:a,itemBorderRadius:s,panelColor:i,panelTextColor:r,arrowColor:l,calendarTitleTextColor:d,calendarTitleColorHover:n,calendarDaysTextColor:r,panelHeaderDividerColor:u,calendarDaysDividerColor:u,calendarDividerColor:u,panelActionDividerColor:u,panelBoxShadow:m,panelBorderRadius:p,calendarTitleFontWeight:g,scrollItemBorderRadius:p,iconColor:l,iconColorDisabled:c})}const TC={name:"DatePicker",common:Z,peers:{Input:En,Button:mn,TimePicker:Ud,Scrollbar:cn},self(e){const{popoverColor:n,hoverColor:t,primaryColor:r}=e,o=bC(e);return o.itemColorDisabled=de(n,t),o.itemColorIncluded=le(r,{alpha:.15}),o.itemColorHover=de(n,t),o}},AC={thPaddingBorderedSmall:"8px 12px",thPaddingBorderedMedium:"12px 16px",thPaddingBorderedLarge:"16px 24px",thPaddingSmall:"0",thPaddingMedium:"0",thPaddingLarge:"0",tdPaddingBorderedSmall:"8px 12px",tdPaddingBorderedMedium:"12px 16px",tdPaddingBorderedLarge:"16px 24px",tdPaddingSmall:"0 0 8px 0",tdPaddingMedium:"0 0 12px 0",tdPaddingLarge:"0 0 16px 0"};function xC(e){const{tableHeaderColor:n,textColor2:t,textColor1:r,cardColor:o,modalColor:i,popoverColor:a,dividerColor:s,borderRadius:l,fontWeightStrong:c,lineHeight:d,fontSizeSmall:u,fontSizeMedium:m,fontSizeLarge:p}=e;return Object.assign(Object.assign({},AC),{lineHeight:d,fontSizeSmall:u,fontSizeMedium:m,fontSizeLarge:p,titleTextColor:r,thColor:de(o,n),thColorModal:de(i,n),thColorPopover:de(a,n),thTextColor:r,thFontWeight:c,tdTextColor:t,tdColor:o,tdColorModal:i,tdColorPopover:a,borderColor:de(o,s),borderColorModal:de(i,s),borderColorPopover:de(a,s),borderRadius:l})}const PC={name:"Descriptions",common:Z,self:xC},RC={titleFontSize:"18px",padding:"16px 28px 20px 28px",iconSize:"28px",actionSpace:"12px",contentMargin:"8px 0 16px 0",iconMargin:"0 4px 0 0",iconMarginIconTop:"4px 0 8px 0",closeSize:"22px",closeIconSize:"18px",closeMargin:"20px 26px 0 0",closeMarginIconTop:"10px 16px 0 0"};function IC(e){const{textColor1:n,textColor2:t,modalColor:r,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,infoColor:c,successColor:d,warningColor:u,errorColor:m,primaryColor:p,dividerColor:g,borderRadius:h,fontWeightStrong:C,lineHeight:S,fontSize:E}=e;return Object.assign(Object.assign({},RC),{fontSize:E,lineHeight:S,border:`1px solid ${g}`,titleTextColor:n,textColor:t,color:r,closeColorHover:s,closeColorPressed:l,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeBorderRadius:h,iconColor:p,iconColorInfo:c,iconColorSuccess:d,iconColorWarning:u,iconColorError:m,borderRadius:h,titleFontWeight:C})}const Fd={name:"Dialog",common:Z,peers:{Button:mn},self:IC};function NC(e){const{modalColor:n,textColor2:t,boxShadow3:r}=e;return{color:n,textColor:t,boxShadow:r}}const yC={name:"Modal",common:Z,peers:{Scrollbar:cn,Dialog:Fd,Card:Pd},self:NC},OC={name:"LoadingBar",common:Z,self(e){const{primaryColor:n}=e;return{colorError:"red",colorLoading:n,height:"2px"}}},DC="n-message-api",Hd="n-message-provider",wC={margin:"0 0 8px 0",padding:"10px 20px",maxWidth:"720px",minWidth:"420px",iconMargin:"0 10px 0 0",closeMargin:"0 0 0 10px",closeSize:"20px",closeIconSize:"16px",iconSize:"20px",fontSize:"14px"};function kd(e){const{textColor2:n,closeIconColor:t,closeIconColorHover:r,closeIconColorPressed:o,infoColor:i,successColor:a,errorColor:s,warningColor:l,popoverColor:c,boxShadow2:d,primaryColor:u,lineHeight:m,borderRadius:p,closeColorHover:g,closeColorPressed:h}=e;return Object.assign(Object.assign({},wC),{closeBorderRadius:p,textColor:n,textColorInfo:n,textColorSuccess:n,textColorError:n,textColorWarning:n,textColorLoading:n,color:c,colorInfo:c,colorSuccess:c,colorError:c,colorWarning:c,colorLoading:c,boxShadow:d,boxShadowInfo:d,boxShadowSuccess:d,boxShadowError:d,boxShadowWarning:d,boxShadowLoading:d,iconColor:n,iconColorInfo:i,iconColorSuccess:a,iconColorWarning:l,iconColorError:s,iconColorLoading:u,closeColorHover:g,closeColorPressed:h,closeIconColor:t,closeIconColorHover:r,closeIconColorPressed:o,closeColorHoverInfo:g,closeColorPressedInfo:h,closeIconColorInfo:t,closeIconColorHoverInfo:r,closeIconColorPressedInfo:o,closeColorHoverSuccess:g,closeColorPressedSuccess:h,closeIconColorSuccess:t,closeIconColorHoverSuccess:r,closeIconColorPressedSuccess:o,closeColorHoverError:g,closeColorPressedError:h,closeIconColorError:t,closeIconColorHoverError:r,closeIconColorPressedError:o,closeColorHoverWarning:g,closeColorPressedWarning:h,closeIconColorWarning:t,closeIconColorHoverWarning:r,closeIconColorPressedWarning:o,closeColorHoverLoading:g,closeColorPressedLoading:h,closeIconColorLoading:t,closeIconColorHoverLoading:r,closeIconColorPressedLoading:o,loadingColor:u,lineHeight:m,borderRadius:p,border:"0"})}const LC={common:Kn,self:kd},MC={name:"Message",common:Z,self:kd},Bd={icon:Function,type:{type:String,default:"info"},content:[String,Number,Function],showIcon:{type:Boolean,default:!0},closable:Boolean,keepAliveOnHover:Boolean,onClose:Function,onMouseenter:Function,onMouseleave:Function},UC=Pe([Ze("message-wrapper",`
 margin: var(--n-margin);
 z-index: 0;
 transform-origin: top center;
 display: flex;
 `,[Td({overflow:"visible",originalTransition:"transform .3s var(--n-bezier)",enterToProps:{transform:"scale(1)"},leaveToProps:{transform:"scale(0.85)"}})]),Ze("message",`
 box-sizing: border-box;
 display: flex;
 align-items: center;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier),
 margin-bottom .3s var(--n-bezier);
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 border: var(--n-border);
 flex-wrap: nowrap;
 overflow: hidden;
 max-width: var(--n-max-width);
 color: var(--n-text-color);
 background-color: var(--n-color);
 box-shadow: var(--n-box-shadow);
 `,[Me("content",`
 display: inline-block;
 line-height: var(--n-line-height);
 font-size: var(--n-font-size);
 `),Me("icon",`
 position: relative;
 margin: var(--n-icon-margin);
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 font-size: var(--n-icon-size);
 flex-shrink: 0;
 `,[["default","info","success","warning","error","loading"].map(e=>Qe(`${e}-type`,[Pe("> *",`
 color: var(--n-icon-color-${e});
 transition: color .3s var(--n-bezier);
 `)])),Pe("> *",`
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 `,[Ui()])]),Me("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 flex-shrink: 0;
 `,[Pe("&:hover",`
 color: var(--n-close-icon-color-hover);
 `),Pe("&:active",`
 color: var(--n-close-icon-color-pressed);
 `)])]),Ze("message-container",`
 z-index: 6000;
 position: fixed;
 height: 0;
 overflow: visible;
 display: flex;
 flex-direction: column;
 align-items: center;
 `,[Qe("top",`
 top: 12px;
 left: 0;
 right: 0;
 `),Qe("top-left",`
 top: 12px;
 left: 12px;
 right: 0;
 align-items: flex-start;
 `),Qe("top-right",`
 top: 12px;
 left: 0;
 right: 12px;
 align-items: flex-end;
 `),Qe("bottom",`
 bottom: 4px;
 left: 0;
 right: 0;
 justify-content: flex-end;
 `),Qe("bottom-left",`
 bottom: 4px;
 left: 12px;
 right: 0;
 justify-content: flex-end;
 align-items: flex-start;
 `),Qe("bottom-right",`
 bottom: 4px;
 left: 0;
 right: 12px;
 justify-content: flex-end;
 align-items: flex-end;
 `)])]),FC={info:()=>te(VS,null),success:()=>te(qS,null),warning:()=>te(XS,null),error:()=>te(GS,null),default:()=>null},HC=Xe({name:"Message",props:Object.assign(Object.assign({},Bd),{render:Function}),setup(e){const{inlineThemeDisabled:n,mergedRtlRef:t}=Fo(e),{props:r,mergedClsPrefixRef:o}=qe(Hd),i=ha("Message",t,o),a=$r("Message","-message",UC,LC,r,o),s=Ee(()=>{const{type:c}=e,{common:{cubicBezierEaseInOut:d},self:{padding:u,margin:m,maxWidth:p,iconMargin:g,closeMargin:h,closeSize:C,iconSize:S,fontSize:E,lineHeight:b,borderRadius:x,border:N,iconColorInfo:U,iconColorSuccess:F,iconColorWarning:$,iconColorError:D,iconColorLoading:W,closeIconSize:J,closeBorderRadius:A,[Jn("textColor",c)]:H,[Jn("boxShadow",c)]:_,[Jn("color",c)]:j,[Jn("closeColorHover",c)]:ae,[Jn("closeColorPressed",c)]:V,[Jn("closeIconColor",c)]:re,[Jn("closeIconColorPressed",c)]:K,[Jn("closeIconColorHover",c)]:ue}}=a.value;return{"--n-bezier":d,"--n-margin":m,"--n-padding":u,"--n-max-width":p,"--n-font-size":E,"--n-icon-margin":g,"--n-icon-size":S,"--n-close-icon-size":J,"--n-close-border-radius":A,"--n-close-size":C,"--n-close-margin":h,"--n-text-color":H,"--n-color":j,"--n-box-shadow":_,"--n-icon-color-info":U,"--n-icon-color-success":F,"--n-icon-color-warning":$,"--n-icon-color-error":D,"--n-icon-color-loading":W,"--n-close-color-hover":ae,"--n-close-color-pressed":V,"--n-close-icon-color":re,"--n-close-icon-color-pressed":K,"--n-close-icon-color-hover":ue,"--n-line-height":b,"--n-border-radius":x,"--n-border":N}}),l=n?Hc("message",Ee(()=>e.type[0]),s,{}):void 0;return{mergedClsPrefix:o,rtlEnabled:i,messageProviderProps:r,handleClose(){var c;(c=e.onClose)===null||c===void 0||c.call(e)},cssVars:n?void 0:s,themeClass:l==null?void 0:l.themeClass,onRender:l==null?void 0:l.onRender,placement:r.placement}},render(){const{render:e,type:n,closable:t,content:r,mergedClsPrefix:o,cssVars:i,themeClass:a,onRender:s,icon:l,handleClose:c,showIcon:d}=this;s==null||s();let u;return te("div",{class:[`${o}-message-wrapper`,a],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:[{alignItems:this.placement.startsWith("top")?"flex-start":"flex-end"},i]},e?e(this.$props):te("div",{class:[`${o}-message ${o}-message--${n}-type`,this.rtlEnabled&&`${o}-message--rtl`]},(u=kC(l,n,o))&&d?te("div",{class:`${o}-message__icon ${o}-message__icon--${n}-type`},te(ud,null,{default:()=>u})):null,te("div",{class:`${o}-message__content`},Dh(r)),t?te(JS,{clsPrefix:o,class:`${o}-message__close`,onClick:c,absolute:!0}):null))}});function kC(e,n,t){if(typeof e=="function")return e();{const r=n==="loading"?te(n0,{clsPrefix:t,strokeWidth:24,scale:.85}):FC[n]();return r?te(ga,{clsPrefix:t,key:n},{default:()=>r}):null}}const BC=Xe({name:"MessageEnvironment",props:Object.assign(Object.assign({},Bd),{duration:{type:Number,default:3e3},onAfterLeave:Function,onLeave:Function,internalKey:{type:String,required:!0},onInternalAfterLeave:Function,onHide:Function,onAfterHide:Function}),setup(e){let n=null;const t=Le(!0);Kt(()=>{r()});function r(){const{duration:d}=e;d&&(n=window.setTimeout(a,d))}function o(d){d.currentTarget===d.target&&n!==null&&(window.clearTimeout(n),n=null)}function i(d){d.currentTarget===d.target&&r()}function a(){const{onHide:d}=e;t.value=!1,n&&(window.clearTimeout(n),n=null),d&&d()}function s(){const{onClose:d}=e;d&&d(),a()}function l(){const{onAfterLeave:d,onInternalAfterLeave:u,onAfterHide:m,internalKey:p}=e;d&&d(),u&&u(p),m&&m()}function c(){a()}return{show:t,hide:a,handleClose:s,handleAfterLeave:l,handleMouseleave:i,handleMouseenter:o,deactivate:c}},render(){return te(fd,{appear:!0,onAfterLeave:this.handleAfterLeave,onLeave:this.onLeave},{default:()=>[this.show?te(HC,{content:this.content,type:this.type,icon:this.icon,showIcon:this.showIcon,closable:this.closable,onClose:this.handleClose,onMouseenter:this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.keepAliveOnHover?this.handleMouseleave:void 0}):null]})}}),zC=Object.assign(Object.assign({},$r.props),{to:[String,Object],duration:{type:Number,default:3e3},keepAliveOnHover:Boolean,max:Number,placement:{type:String,default:"top"},closable:Boolean,containerClass:String,containerStyle:[String,Object]}),WC=Xe({name:"MessageProvider",props:zC,setup(e){const{mergedClsPrefixRef:n}=Fo(e),t=Le([]),r=Le({}),o={create(l,c){return i(l,Object.assign({type:"default"},c))},info(l,c){return i(l,Object.assign(Object.assign({},c),{type:"info"}))},success(l,c){return i(l,Object.assign(Object.assign({},c),{type:"success"}))},warning(l,c){return i(l,Object.assign(Object.assign({},c),{type:"warning"}))},error(l,c){return i(l,Object.assign(Object.assign({},c),{type:"error"}))},loading(l,c){return i(l,Object.assign(Object.assign({},c),{type:"loading"}))},destroyAll:s};st(Hd,{props:e,mergedClsPrefixRef:n}),st(DC,o);function i(l,c){const d=Uc(),u=Mr(Object.assign(Object.assign({},c),{content:l,key:d,destroy:()=>{var p;(p=r.value[d])===null||p===void 0||p.hide()}})),{max:m}=e;return m&&t.value.length>=m&&t.value.shift(),t.value.push(u),u}function a(l){t.value.splice(t.value.findIndex(c=>c.key===l),1),delete r.value[l]}function s(){Object.values(r.value).forEach(l=>{l.hide()})}return Object.assign({mergedClsPrefix:n,messageRefs:r,messageList:t,handleAfterLeave:a},o)},render(){var e,n,t;return te(Ge,null,(n=(e=this.$slots).default)===null||n===void 0?void 0:n.call(e),this.messageList.length?te(rf,{to:(t=this.to)!==null&&t!==void 0?t:"body"},te("div",{class:[`${this.mergedClsPrefix}-message-container`,`${this.mergedClsPrefix}-message-container--${this.placement}`,this.containerClass],key:"message-container",style:this.containerStyle},this.messageList.map(r=>te(BC,Object.assign({ref:o=>{o&&(this.messageRefs[r.key]=o)},internalKey:r.key,onInternalAfterLeave:this.handleAfterLeave},Oh(r,["destroy"],void 0),{duration:r.duration===void 0?this.duration:r.duration,keepAliveOnHover:r.keepAliveOnHover===void 0?this.keepAliveOnHover:r.keepAliveOnHover,closable:r.closable===void 0?this.closable:r.closable}))))):null)}}),$C={closeMargin:"16px 12px",closeSize:"20px",closeIconSize:"16px",width:"365px",padding:"16px",titleFontSize:"16px",metaFontSize:"12px",descriptionFontSize:"12px"};function jC(e){const{textColor2:n,successColor:t,infoColor:r,warningColor:o,errorColor:i,popoverColor:a,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeColorHover:d,closeColorPressed:u,textColor1:m,textColor3:p,borderRadius:g,fontWeightStrong:h,boxShadow2:C,lineHeight:S,fontSize:E}=e;return Object.assign(Object.assign({},$C),{borderRadius:g,lineHeight:S,fontSize:E,headerFontWeight:h,iconColor:n,iconColorSuccess:t,iconColorInfo:r,iconColorWarning:o,iconColorError:i,color:a,textColor:n,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeBorderRadius:g,closeColorHover:d,closeColorPressed:u,headerTextColor:m,descriptionTextColor:p,actionTextColor:n,boxShadow:C})}const YC={name:"Notification",common:Z,peers:{Scrollbar:cn},self:jC};function GC(e){const{textColor1:n,dividerColor:t,fontWeightStrong:r}=e;return{textColor:n,color:t,fontWeight:r}}const VC={name:"Divider",common:Z,self:GC};function qC(e){const{modalColor:n,textColor1:t,textColor2:r,boxShadow3:o,lineHeight:i,fontWeightStrong:a,dividerColor:s,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,borderRadius:p,primaryColorHover:g}=e;return{bodyPadding:"16px 24px",borderRadius:p,headerPadding:"16px 24px",footerPadding:"16px 24px",color:n,textColor:r,titleTextColor:t,titleFontSize:"18px",titleFontWeight:a,boxShadow:o,lineHeight:i,headerBorderBottom:`1px solid ${s}`,footerBorderTop:`1px solid ${s}`,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,closeSize:"22px",closeIconSize:"18px",closeColorHover:l,closeColorPressed:c,closeBorderRadius:p,resizableTriggerColorHover:g}}const XC={name:"Drawer",common:Z,peers:{Scrollbar:cn},self:qC},KC={actionMargin:"0 0 0 20px",actionMarginRtl:"0 20px 0 0"},QC={name:"DynamicInput",common:Z,peers:{Input:En,Button:mn},self(){return KC}},JC={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},zd={name:"Space",self(){return JC}},ZC={name:"DynamicTags",common:Z,peers:{Input:En,Button:mn,Tag:vd,Space:zd},self(){return{inputWidth:"64px"}}},e1={name:"Element",common:Z},n1={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},t1={name:"Flex",self(){return n1}},r1={name:"ButtonGroup",common:Z},o1={feedbackPadding:"4px 0 0 2px",feedbackHeightSmall:"24px",feedbackHeightMedium:"24px",feedbackHeightLarge:"26px",feedbackFontSizeSmall:"13px",feedbackFontSizeMedium:"14px",feedbackFontSizeLarge:"14px",labelFontSizeLeftSmall:"14px",labelFontSizeLeftMedium:"14px",labelFontSizeLeftLarge:"15px",labelFontSizeTopSmall:"13px",labelFontSizeTopMedium:"14px",labelFontSizeTopLarge:"14px",labelHeightSmall:"24px",labelHeightMedium:"26px",labelHeightLarge:"28px",labelPaddingVertical:"0 0 6px 2px",labelPaddingHorizontal:"0 12px 0 0",labelTextAlignVertical:"left",labelTextAlignHorizontal:"right",labelFontWeight:"400"};function i1(e){const{heightSmall:n,heightMedium:t,heightLarge:r,textColor1:o,errorColor:i,warningColor:a,lineHeight:s,textColor3:l}=e;return Object.assign(Object.assign({},o1),{blankHeightSmall:n,blankHeightMedium:t,blankHeightLarge:r,lineHeight:s,labelTextColor:o,asteriskColor:i,feedbackTextColorError:i,feedbackTextColorWarning:a,feedbackTextColor:l})}const a1={name:"Form",common:Z,self:i1},s1={name:"GradientText",common:Z,self(e){const{primaryColor:n,successColor:t,warningColor:r,errorColor:o,infoColor:i,primaryColorSuppl:a,successColorSuppl:s,warningColorSuppl:l,errorColorSuppl:c,infoColorSuppl:d,fontWeightStrong:u}=e;return{fontWeight:u,rotate:"252deg",colorStartPrimary:n,colorEndPrimary:a,colorStartInfo:i,colorEndInfo:d,colorStartWarning:r,colorEndWarning:l,colorStartError:o,colorEndError:c,colorStartSuccess:t,colorEndSuccess:s}}},l1={name:"InputNumber",common:Z,peers:{Button:mn,Input:En},self(e){const{textColorDisabled:n}=e;return{iconColorDisabled:n}}};function c1(){return{inputWidthSmall:"24px",inputWidthMedium:"30px",inputWidthLarge:"36px",gapSmall:"8px",gapMedium:"8px",gapLarge:"8px"}}const d1={name:"InputOtp",common:Z,peers:{Input:En},self:c1},u1={name:"Layout",common:Z,peers:{Scrollbar:cn},self(e){const{textColor2:n,bodyColor:t,popoverColor:r,cardColor:o,dividerColor:i,scrollbarColor:a,scrollbarColorHover:s}=e;return{textColor:n,textColorInverted:n,color:t,colorEmbedded:t,headerColor:o,headerColorInverted:o,footerColor:o,footerColorInverted:o,headerBorderColor:i,headerBorderColorInverted:i,footerBorderColor:i,footerBorderColorInverted:i,siderBorderColor:i,siderBorderColorInverted:i,siderColor:o,siderColorInverted:o,siderToggleButtonBorder:"1px solid transparent",siderToggleButtonColor:r,siderToggleButtonIconColor:n,siderToggleButtonIconColorInverted:n,siderToggleBarColor:de(t,a),siderToggleBarColorHover:de(t,s),__invertScrollbar:"false"}}},f1={name:"Row",common:Z};function p1(e){const{textColor2:n,cardColor:t,modalColor:r,popoverColor:o,dividerColor:i,borderRadius:a,fontSize:s,hoverColor:l}=e;return{textColor:n,color:t,colorHover:l,colorModal:r,colorHoverModal:de(r,l),colorPopover:o,colorHoverPopover:de(o,l),borderColor:i,borderColorModal:de(r,i),borderColorPopover:de(o,i),borderRadius:a,fontSize:s}}const h1={name:"List",common:Z,self:p1},m1={name:"Log",common:Z,peers:{Scrollbar:cn,Code:Rd},self(e){const{textColor2:n,inputColor:t,fontSize:r,primaryColor:o}=e;return{loaderFontSize:r,loaderTextColor:n,loaderColor:t,loaderBorder:"1px solid #0000",loadingColor:o}}},g1={name:"Mention",common:Z,peers:{InternalSelectMenu:Yr,Input:En},self(e){const{boxShadow2:n}=e;return{menuBoxShadow:n}}};function S1(e,n,t,r){return{itemColorHoverInverted:"#0000",itemColorActiveInverted:n,itemColorActiveHoverInverted:n,itemColorActiveCollapsedInverted:n,itemTextColorInverted:e,itemTextColorHoverInverted:t,itemTextColorChildActiveInverted:t,itemTextColorChildActiveHoverInverted:t,itemTextColorActiveInverted:t,itemTextColorActiveHoverInverted:t,itemTextColorHorizontalInverted:e,itemTextColorHoverHorizontalInverted:t,itemTextColorChildActiveHorizontalInverted:t,itemTextColorChildActiveHoverHorizontalInverted:t,itemTextColorActiveHorizontalInverted:t,itemTextColorActiveHoverHorizontalInverted:t,itemIconColorInverted:e,itemIconColorHoverInverted:t,itemIconColorActiveInverted:t,itemIconColorActiveHoverInverted:t,itemIconColorChildActiveInverted:t,itemIconColorChildActiveHoverInverted:t,itemIconColorCollapsedInverted:e,itemIconColorHorizontalInverted:e,itemIconColorHoverHorizontalInverted:t,itemIconColorActiveHorizontalInverted:t,itemIconColorActiveHoverHorizontalInverted:t,itemIconColorChildActiveHorizontalInverted:t,itemIconColorChildActiveHoverHorizontalInverted:t,arrowColorInverted:e,arrowColorHoverInverted:t,arrowColorActiveInverted:t,arrowColorActiveHoverInverted:t,arrowColorChildActiveInverted:t,arrowColorChildActiveHoverInverted:t,groupTextColorInverted:r}}function C1(e){const{borderRadius:n,textColor3:t,primaryColor:r,textColor2:o,textColor1:i,fontSize:a,dividerColor:s,hoverColor:l,primaryColorHover:c}=e;return Object.assign({borderRadius:n,color:"#0000",groupTextColor:t,itemColorHover:l,itemColorActive:le(r,{alpha:.1}),itemColorActiveHover:le(r,{alpha:.1}),itemColorActiveCollapsed:le(r,{alpha:.1}),itemTextColor:o,itemTextColorHover:o,itemTextColorActive:r,itemTextColorActiveHover:r,itemTextColorChildActive:r,itemTextColorChildActiveHover:r,itemTextColorHorizontal:o,itemTextColorHoverHorizontal:c,itemTextColorActiveHorizontal:r,itemTextColorActiveHoverHorizontal:r,itemTextColorChildActiveHorizontal:r,itemTextColorChildActiveHoverHorizontal:r,itemIconColor:i,itemIconColorHover:i,itemIconColorActive:r,itemIconColorActiveHover:r,itemIconColorChildActive:r,itemIconColorChildActiveHover:r,itemIconColorCollapsed:i,itemIconColorHorizontal:i,itemIconColorHoverHorizontal:c,itemIconColorActiveHorizontal:r,itemIconColorActiveHoverHorizontal:r,itemIconColorChildActiveHorizontal:r,itemIconColorChildActiveHoverHorizontal:r,itemHeight:"42px",arrowColor:o,arrowColorHover:o,arrowColorActive:r,arrowColorActiveHover:r,arrowColorChildActive:r,arrowColorChildActiveHover:r,colorInverted:"#0000",borderColorHorizontal:"#0000",fontSize:a,dividerColor:s},S1("#BBB",r,"#FFF","#AAA"))}const E1={name:"Menu",common:Z,peers:{Tooltip:zo,Dropdown:Ca},self(e){const{primaryColor:n,primaryColorSuppl:t}=e,r=C1(e);return r.itemColorActive=le(n,{alpha:.15}),r.itemColorActiveHover=le(n,{alpha:.15}),r.itemColorActiveCollapsed=le(n,{alpha:.15}),r.itemColorActiveInverted=t,r.itemColorActiveHoverInverted=t,r.itemColorActiveCollapsedInverted=t,r}},_1={titleFontSize:"18px",backSize:"22px"};function v1(e){const{textColor1:n,textColor2:t,textColor3:r,fontSize:o,fontWeightStrong:i,primaryColorHover:a,primaryColorPressed:s}=e;return Object.assign(Object.assign({},_1),{titleFontWeight:i,fontSize:o,titleTextColor:n,backColor:t,backColorHover:a,backColorPressed:s,subtitleTextColor:r})}const b1={name:"PageHeader",common:Z,self:v1},T1={iconSize:"22px"};function A1(e){const{fontSize:n,warningColor:t}=e;return Object.assign(Object.assign({},T1),{fontSize:n,iconColor:t})}const x1={name:"Popconfirm",common:Z,peers:{Button:mn,Popover:yt},self:A1};function P1(e){const{infoColor:n,successColor:t,warningColor:r,errorColor:o,textColor2:i,progressRailColor:a,fontSize:s,fontWeight:l}=e;return{fontSize:s,fontSizeCircle:"28px",fontWeightCircle:l,railColor:a,railHeight:"8px",iconSizeCircle:"36px",iconSizeLine:"18px",iconColor:n,iconColorInfo:n,iconColorSuccess:t,iconColorWarning:r,iconColorError:o,textColorCircle:i,textColorLineInner:"rgb(255, 255, 255)",textColorLineOuter:i,fillColor:n,fillColorInfo:n,fillColorSuccess:t,fillColorWarning:r,fillColorError:o,lineBgProcessing:"linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)"}}const Wd={name:"Progress",common:Z,self(e){const n=P1(e);return n.textColorLineInner="rgb(0, 0, 0)",n.lineBgProcessing="linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)",n}},R1={name:"Rate",common:Z,self(e){const{railColor:n}=e;return{itemColor:n,itemColorActive:"#CCAA33",itemSize:"20px",sizeSmall:"16px",sizeMedium:"20px",sizeLarge:"24px"}}},I1={titleFontSizeSmall:"26px",titleFontSizeMedium:"32px",titleFontSizeLarge:"40px",titleFontSizeHuge:"48px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",iconSizeSmall:"64px",iconSizeMedium:"80px",iconSizeLarge:"100px",iconSizeHuge:"125px",iconColor418:void 0,iconColor404:void 0,iconColor403:void 0,iconColor500:void 0};function N1(e){const{textColor2:n,textColor1:t,errorColor:r,successColor:o,infoColor:i,warningColor:a,lineHeight:s,fontWeightStrong:l}=e;return Object.assign(Object.assign({},I1),{lineHeight:s,titleFontWeight:l,titleTextColor:t,textColor:n,iconColorError:r,iconColorSuccess:o,iconColorInfo:i,iconColorWarning:a})}const y1={name:"Result",common:Z,self:N1},O1={railHeight:"4px",railWidthVertical:"4px",handleSize:"18px",dotHeight:"8px",dotWidth:"8px",dotBorderRadius:"4px"},D1={name:"Slider",common:Z,self(e){const n="0 2px 8px 0 rgba(0, 0, 0, 0.12)",{railColor:t,modalColor:r,primaryColorSuppl:o,popoverColor:i,textColor2:a,cardColor:s,borderRadius:l,fontSize:c,opacityDisabled:d}=e;return Object.assign(Object.assign({},O1),{fontSize:c,markFontSize:c,railColor:t,railColorHover:t,fillColor:o,fillColorHover:o,opacityDisabled:d,handleColor:"#FFF",dotColor:s,dotColorModal:r,dotColorPopover:i,handleBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowHover:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowActive:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowFocus:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",indicatorColor:i,indicatorBoxShadow:n,indicatorTextColor:a,indicatorBorderRadius:l,dotBorder:`2px solid ${t}`,dotBorderActive:`2px solid ${o}`,dotBoxShadow:""})}};function w1(e){const{opacityDisabled:n,heightTiny:t,heightSmall:r,heightMedium:o,heightLarge:i,heightHuge:a,primaryColor:s,fontSize:l}=e;return{fontSize:l,textColor:s,sizeTiny:t,sizeSmall:r,sizeMedium:o,sizeLarge:i,sizeHuge:a,color:s,opacitySpinning:n}}const L1={name:"Spin",common:Z,self:w1};function M1(e){const{textColor2:n,textColor3:t,fontSize:r,fontWeight:o}=e;return{labelFontSize:r,labelFontWeight:o,valueFontWeight:o,valueFontSize:"24px",labelTextColor:t,valuePrefixTextColor:n,valueSuffixTextColor:n,valueTextColor:n}}const U1={name:"Statistic",common:Z,self:M1},F1={stepHeaderFontSizeSmall:"14px",stepHeaderFontSizeMedium:"16px",indicatorIndexFontSizeSmall:"14px",indicatorIndexFontSizeMedium:"16px",indicatorSizeSmall:"22px",indicatorSizeMedium:"28px",indicatorIconSizeSmall:"14px",indicatorIconSizeMedium:"18px"};function H1(e){const{fontWeightStrong:n,baseColor:t,textColorDisabled:r,primaryColor:o,errorColor:i,textColor1:a,textColor2:s}=e;return Object.assign(Object.assign({},F1),{stepHeaderFontWeight:n,indicatorTextColorProcess:t,indicatorTextColorWait:r,indicatorTextColorFinish:o,indicatorTextColorError:i,indicatorBorderColorProcess:o,indicatorBorderColorWait:r,indicatorBorderColorFinish:o,indicatorBorderColorError:i,indicatorColorProcess:o,indicatorColorWait:"#0000",indicatorColorFinish:"#0000",indicatorColorError:"#0000",splitorColorProcess:r,splitorColorWait:r,splitorColorFinish:o,splitorColorError:r,headerTextColorProcess:a,headerTextColorWait:r,headerTextColorFinish:r,headerTextColorError:i,descriptionTextColorProcess:s,descriptionTextColorWait:r,descriptionTextColorFinish:r,descriptionTextColorError:i})}const k1={name:"Steps",common:Z,self:H1},B1={buttonHeightSmall:"14px",buttonHeightMedium:"18px",buttonHeightLarge:"22px",buttonWidthSmall:"14px",buttonWidthMedium:"18px",buttonWidthLarge:"22px",buttonWidthPressedSmall:"20px",buttonWidthPressedMedium:"24px",buttonWidthPressedLarge:"28px",railHeightSmall:"18px",railHeightMedium:"22px",railHeightLarge:"26px",railWidthSmall:"32px",railWidthMedium:"40px",railWidthLarge:"48px"},z1={name:"Switch",common:Z,self(e){const{primaryColorSuppl:n,opacityDisabled:t,borderRadius:r,primaryColor:o,textColor2:i,baseColor:a}=e;return Object.assign(Object.assign({},B1),{iconColor:a,textColor:i,loadingColor:n,opacityDisabled:t,railColor:"rgba(255, 255, 255, .20)",railColorActive:n,buttonBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",buttonColor:"#FFF",railBorderRadiusSmall:r,railBorderRadiusMedium:r,railBorderRadiusLarge:r,buttonBorderRadiusSmall:r,buttonBorderRadiusMedium:r,buttonBorderRadiusLarge:r,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`})}},W1={thPaddingSmall:"6px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"6px",tdPaddingMedium:"12px",tdPaddingLarge:"12px"};function $1(e){const{dividerColor:n,cardColor:t,modalColor:r,popoverColor:o,tableHeaderColor:i,tableColorStriped:a,textColor1:s,textColor2:l,borderRadius:c,fontWeightStrong:d,lineHeight:u,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g}=e;return Object.assign(Object.assign({},W1),{fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,lineHeight:u,borderRadius:c,borderColor:de(t,n),borderColorModal:de(r,n),borderColorPopover:de(o,n),tdColor:t,tdColorModal:r,tdColorPopover:o,tdColorStriped:de(t,a),tdColorStripedModal:de(r,a),tdColorStripedPopover:de(o,a),thColor:de(t,i),thColorModal:de(r,i),thColorPopover:de(o,i),thTextColor:s,tdTextColor:l,thFontWeight:d})}const j1={name:"Table",common:Z,self:$1},Y1={tabFontSizeSmall:"14px",tabFontSizeMedium:"14px",tabFontSizeLarge:"16px",tabGapSmallLine:"36px",tabGapMediumLine:"36px",tabGapLargeLine:"36px",tabGapSmallLineVertical:"8px",tabGapMediumLineVertical:"8px",tabGapLargeLineVertical:"8px",tabPaddingSmallLine:"6px 0",tabPaddingMediumLine:"10px 0",tabPaddingLargeLine:"14px 0",tabPaddingVerticalSmallLine:"6px 12px",tabPaddingVerticalMediumLine:"8px 16px",tabPaddingVerticalLargeLine:"10px 20px",tabGapSmallBar:"36px",tabGapMediumBar:"36px",tabGapLargeBar:"36px",tabGapSmallBarVertical:"8px",tabGapMediumBarVertical:"8px",tabGapLargeBarVertical:"8px",tabPaddingSmallBar:"4px 0",tabPaddingMediumBar:"6px 0",tabPaddingLargeBar:"10px 0",tabPaddingVerticalSmallBar:"6px 12px",tabPaddingVerticalMediumBar:"8px 16px",tabPaddingVerticalLargeBar:"10px 20px",tabGapSmallCard:"4px",tabGapMediumCard:"4px",tabGapLargeCard:"4px",tabGapSmallCardVertical:"4px",tabGapMediumCardVertical:"4px",tabGapLargeCardVertical:"4px",tabPaddingSmallCard:"8px 16px",tabPaddingMediumCard:"10px 20px",tabPaddingLargeCard:"12px 24px",tabPaddingSmallSegment:"4px 0",tabPaddingMediumSegment:"6px 0",tabPaddingLargeSegment:"8px 0",tabPaddingVerticalLargeSegment:"0 8px",tabPaddingVerticalSmallCard:"8px 12px",tabPaddingVerticalMediumCard:"10px 16px",tabPaddingVerticalLargeCard:"12px 20px",tabPaddingVerticalSmallSegment:"0 4px",tabPaddingVerticalMediumSegment:"0 6px",tabGapSmallSegment:"0",tabGapMediumSegment:"0",tabGapLargeSegment:"0",tabGapSmallSegmentVertical:"0",tabGapMediumSegmentVertical:"0",tabGapLargeSegmentVertical:"0",panePaddingSmall:"8px 0 0 0",panePaddingMedium:"12px 0 0 0",panePaddingLarge:"16px 0 0 0",closeSize:"18px",closeIconSize:"14px"};function G1(e){const{textColor2:n,primaryColor:t,textColorDisabled:r,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,tabColor:c,baseColor:d,dividerColor:u,fontWeight:m,textColor1:p,borderRadius:g,fontSize:h,fontWeightStrong:C}=e;return Object.assign(Object.assign({},Y1),{colorSegment:c,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:t,tabTextColorHoverLine:t,tabTextColorDisabledLine:r,tabTextColorSegment:p,tabTextColorActiveSegment:n,tabTextColorHoverSegment:n,tabTextColorDisabledSegment:r,tabTextColorBar:p,tabTextColorActiveBar:t,tabTextColorHoverBar:t,tabTextColorDisabledBar:r,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:t,tabTextColorDisabledCard:r,barColor:t,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,closeBorderRadius:g,tabColor:c,tabColorSegment:d,tabBorderColor:u,tabFontWeightActive:m,tabFontWeight:m,tabBorderRadius:g,paneTextColor:n,fontWeightStrong:C})}const V1={name:"Tabs",common:Z,self(e){const n=G1(e),{inputColor:t}=e;return n.colorSegment=t,n.tabColorSegment=t,n}};function q1(e){const{textColor1:n,textColor2:t,fontWeightStrong:r,fontSize:o}=e;return{fontSize:o,titleTextColor:n,textColor:t,titleFontWeight:r}}const X1={name:"Thing",common:Z,self:q1},K1={titleMarginMedium:"0 0 6px 0",titleMarginLarge:"-2px 0 6px 0",titleFontSizeMedium:"14px",titleFontSizeLarge:"16px",iconSizeMedium:"14px",iconSizeLarge:"14px"},Q1={name:"Timeline",common:Z,self(e){const{textColor3:n,infoColorSuppl:t,errorColorSuppl:r,successColorSuppl:o,warningColorSuppl:i,textColor1:a,textColor2:s,railColor:l,fontWeightStrong:c,fontSize:d}=e;return Object.assign(Object.assign({},K1),{contentFontSize:d,titleFontWeight:c,circleBorder:`2px solid ${n}`,circleBorderInfo:`2px solid ${t}`,circleBorderError:`2px solid ${r}`,circleBorderSuccess:`2px solid ${o}`,circleBorderWarning:`2px solid ${i}`,iconColor:n,iconColorInfo:t,iconColorError:r,iconColorSuccess:o,iconColorWarning:i,titleTextColor:a,contentTextColor:s,metaTextColor:n,lineColor:l})}},J1={extraFontSizeSmall:"12px",extraFontSizeMedium:"12px",extraFontSizeLarge:"14px",titleFontSizeSmall:"14px",titleFontSizeMedium:"16px",titleFontSizeLarge:"16px",closeSize:"20px",closeIconSize:"16px",headerHeightSmall:"44px",headerHeightMedium:"44px",headerHeightLarge:"50px"},Z1={name:"Transfer",common:Z,peers:{Checkbox:tr,Scrollbar:cn,Input:En,Empty:Nt,Button:mn},self(e){const{fontWeight:n,fontSizeLarge:t,fontSizeMedium:r,fontSizeSmall:o,heightLarge:i,heightMedium:a,borderRadius:s,inputColor:l,tableHeaderColor:c,textColor1:d,textColorDisabled:u,textColor2:m,textColor3:p,hoverColor:g,closeColorHover:h,closeColorPressed:C,closeIconColor:S,closeIconColorHover:E,closeIconColorPressed:b,dividerColor:x}=e;return Object.assign(Object.assign({},J1),{itemHeightSmall:a,itemHeightMedium:a,itemHeightLarge:i,fontSizeSmall:o,fontSizeMedium:r,fontSizeLarge:t,borderRadius:s,dividerColor:x,borderColor:"#0000",listColor:l,headerColor:c,titleTextColor:d,titleTextColorDisabled:u,extraTextColor:p,extraTextColorDisabled:u,itemTextColor:m,itemTextColorDisabled:u,itemColorPending:g,titleFontWeight:n,closeColorHover:h,closeColorPressed:C,closeIconColor:S,closeIconColorHover:E,closeIconColorPressed:b})}};function eE(e){const{borderRadiusSmall:n,dividerColor:t,hoverColor:r,pressedColor:o,primaryColor:i,textColor3:a,textColor2:s,textColorDisabled:l,fontSize:c}=e;return{fontSize:c,lineHeight:"1.5",nodeHeight:"30px",nodeWrapperPadding:"3px 0",nodeBorderRadius:n,nodeColorHover:r,nodeColorPressed:o,nodeColorActive:le(i,{alpha:.1}),arrowColor:a,nodeTextColor:s,nodeTextColorDisabled:l,loadingColor:i,dropMarkColor:i,lineColor:t}}const $d={name:"Tree",common:Z,peers:{Checkbox:tr,Scrollbar:cn,Empty:Nt},self(e){const{primaryColor:n}=e,t=eE(e);return t.nodeColorActive=le(n,{alpha:.15}),t}},nE={name:"TreeSelect",common:Z,peers:{Tree:$d,Empty:Nt,InternalSelection:Sa}},tE={headerFontSize1:"30px",headerFontSize2:"22px",headerFontSize3:"18px",headerFontSize4:"16px",headerFontSize5:"16px",headerFontSize6:"16px",headerMargin1:"28px 0 20px 0",headerMargin2:"28px 0 20px 0",headerMargin3:"28px 0 20px 0",headerMargin4:"28px 0 18px 0",headerMargin5:"28px 0 18px 0",headerMargin6:"28px 0 18px 0",headerPrefixWidth1:"16px",headerPrefixWidth2:"16px",headerPrefixWidth3:"12px",headerPrefixWidth4:"12px",headerPrefixWidth5:"12px",headerPrefixWidth6:"12px",headerBarWidth1:"4px",headerBarWidth2:"4px",headerBarWidth3:"3px",headerBarWidth4:"3px",headerBarWidth5:"3px",headerBarWidth6:"3px",pMargin:"16px 0 16px 0",liMargin:".25em 0 0 0",olPadding:"0 0 0 2em",ulPadding:"0 0 0 2em"};function rE(e){const{primaryColor:n,textColor2:t,borderColor:r,lineHeight:o,fontSize:i,borderRadiusSmall:a,dividerColor:s,fontWeightStrong:l,textColor1:c,textColor3:d,infoColor:u,warningColor:m,errorColor:p,successColor:g,codeColor:h}=e;return Object.assign(Object.assign({},tE),{aTextColor:n,blockquoteTextColor:t,blockquotePrefixColor:r,blockquoteLineHeight:o,blockquoteFontSize:i,codeBorderRadius:a,liTextColor:t,liLineHeight:o,liFontSize:i,hrColor:s,headerFontWeight:l,headerTextColor:c,pTextColor:t,pTextColor1Depth:c,pTextColor2Depth:t,pTextColor3Depth:d,pLineHeight:o,pFontSize:i,headerBarColor:n,headerBarColorPrimary:n,headerBarColorInfo:u,headerBarColorError:p,headerBarColorWarning:m,headerBarColorSuccess:g,textColor:t,textColor1Depth:c,textColor2Depth:t,textColor3Depth:d,textColorPrimary:n,textColorInfo:u,textColorSuccess:g,textColorWarning:m,textColorError:p,codeTextColor:t,codeColor:h,codeBorder:"1px solid #0000"})}const oE={name:"Typography",common:Z,self:rE};function iE(e){const{iconColor:n,primaryColor:t,errorColor:r,textColor2:o,successColor:i,opacityDisabled:a,actionColor:s,borderColor:l,hoverColor:c,lineHeight:d,borderRadius:u,fontSize:m}=e;return{fontSize:m,lineHeight:d,borderRadius:u,draggerColor:s,draggerBorder:`1px dashed ${l}`,draggerBorderHover:`1px dashed ${t}`,itemColorHover:c,itemColorHoverError:le(r,{alpha:.06}),itemTextColor:o,itemTextColorError:r,itemTextColorSuccess:i,itemIconColor:n,itemDisabledOpacity:a,itemBorderImageCardError:`1px solid ${r}`,itemBorderImageCard:`1px solid ${l}`}}const aE={name:"Upload",common:Z,peers:{Button:mn,Progress:Wd},self(e){const{errorColor:n}=e,t=iE(e);return t.itemColorHoverError=le(n,{alpha:.09}),t}},sE={name:"Watermark",common:Z,self(e){const{fontFamily:n}=e;return{fontFamily:n}}},lE={name:"FloatButton",common:Z,self(e){const{popoverColor:n,textColor2:t,buttonColor2Hover:r,buttonColor2Pressed:o,primaryColor:i,primaryColorHover:a,primaryColorPressed:s,baseColor:l,borderRadius:c}=e;return{color:n,textColor:t,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)",colorHover:r,colorPressed:o,colorPrimary:i,colorPrimaryHover:a,colorPrimaryPressed:s,textColorPrimary:l,borderRadiusSquare:c}}};function cE(e){const{borderRadius:n,fontSizeMini:t,fontSizeTiny:r,fontSizeSmall:o,fontWeight:i,textColor2:a,cardColor:s,buttonColor2Hover:l}=e;return{activeColors:["#9be9a8","#40c463","#30a14e","#216e39"],borderRadius:n,borderColor:s,textColor:a,mininumColor:l,fontWeight:i,loadingColorStart:"rgba(0, 0, 0, 0.06)",loadingColorEnd:"rgba(0, 0, 0, 0.12)",rectSizeSmall:"10px",rectSizeMedium:"11px",rectSizeLarge:"12px",borderRadiusSmall:"2px",borderRadiusMedium:"2px",borderRadiusLarge:"2px",xGapSmall:"2px",xGapMedium:"3px",xGapLarge:"3px",yGapSmall:"2px",yGapMedium:"3px",yGapLarge:"3px",fontSizeSmall:r,fontSizeMedium:t,fontSizeLarge:o}}const dE={name:"Heatmap",common:Z,self(e){const n=cE(e);return Object.assign(Object.assign({},n),{activeColors:["#0d4429","#006d32","#26a641","#39d353"],mininumColor:"rgba(255, 255, 255, 0.1)",loadingColorStart:"rgba(255, 255, 255, 0.12)",loadingColorEnd:"rgba(255, 255, 255, 0.18)"})}};function uE(e){const{primaryColor:n,baseColor:t}=e;return{color:n,iconColor:t}}const fE={name:"IconWrapper",common:Z,self:uE},pE={name:"Image",common:Z,peers:{Tooltip:zo},self:e=>{const{textColor2:n}=e;return{toolbarIconColor:n,toolbarColor:"rgba(0, 0, 0, .35)",toolbarBoxShadow:"none",toolbarBorderRadius:"24px"}}},hE={extraFontSize:"12px",width:"440px"},mE={name:"Transfer",common:Z,peers:{Checkbox:tr,Scrollbar:cn,Input:En,Empty:Nt,Button:mn},self(e){const{iconColorDisabled:n,iconColor:t,fontWeight:r,fontSizeLarge:o,fontSizeMedium:i,fontSizeSmall:a,heightLarge:s,heightMedium:l,heightSmall:c,borderRadius:d,inputColor:u,tableHeaderColor:m,textColor1:p,textColorDisabled:g,textColor2:h,hoverColor:C}=e;return Object.assign(Object.assign({},hE),{itemHeightSmall:c,itemHeightMedium:l,itemHeightLarge:s,fontSizeSmall:a,fontSizeMedium:i,fontSizeLarge:o,borderRadius:d,borderColor:"#0000",listColor:u,headerColor:m,titleTextColor:p,titleTextColorDisabled:g,extraTextColor:h,filterDividerColor:"#0000",itemTextColor:h,itemTextColorDisabled:g,itemColorPending:C,titleFontWeight:r,iconColor:t,iconColorDisabled:n})}};function gE(){return{}}const SE={name:"Marquee",common:Z,self:gE},CE={name:"QrCode",common:Z,self:e=>({borderRadius:e.borderRadius})},EE={name:"Skeleton",common:Z,self(e){const{heightSmall:n,heightMedium:t,heightLarge:r,borderRadius:o}=e;return{color:"rgba(255, 255, 255, 0.12)",colorEnd:"rgba(255, 255, 255, 0.18)",borderRadius:o,heightSmall:n,heightMedium:t,heightLarge:r}}},_E={name:"Split",common:Z},vE=()=>({}),bE={name:"Equation",common:Z,self:vE},TE={name:"FloatButtonGroup",common:Z,self(e){const{popoverColor:n,dividerColor:t,borderRadius:r}=e;return{color:n,buttonBorderColor:t,borderRadiusSquare:r,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)"}}},AE={name:"dark",common:Z,Alert:S0,Anchor:b0,AutoComplete:P0,Avatar:Ad,AvatarGroup:N0,BackTop:O0,Badge:D0,Breadcrumb:M0,Button:mn,ButtonGroup:r1,Calendar:k0,Card:Pd,Carousel:$0,Cascader:V0,Checkbox:tr,Code:Rd,Collapse:X0,CollapseTransition:rC,ColorPicker:iC,DataTable:gC,DatePicker:TC,Descriptions:PC,Dialog:Fd,Divider:VC,Drawer:XC,Dropdown:Ca,DynamicInput:QC,DynamicTags:ZC,Element:e1,Empty:Nt,Ellipsis:Ld,Equation:bE,Flex:t1,Form:a1,GradientText:s1,Heatmap:dE,Icon:CC,IconWrapper:fE,Image:pE,Input:En,InputNumber:l1,InputOtp:d1,LegacyTransfer:mE,Layout:u1,List:h1,LoadingBar:OC,Log:m1,Menu:E1,Mention:g1,Message:MC,Modal:yC,Notification:YC,PageHeader:b1,Pagination:wd,Popconfirm:x1,Popover:yt,Popselect:yd,Progress:Wd,QrCode:CE,Radio:Md,Rate:R1,Result:y1,Row:f1,Scrollbar:cn,Select:Dd,Skeleton:EE,Slider:D1,Space:zd,Spin:L1,Statistic:U1,Steps:k1,Switch:z1,Table:j1,Tabs:V1,Tag:vd,Thing:X1,TimePicker:Ud,Timeline:Q1,Tooltip:zo,Transfer:Z1,Tree:$d,TreeSelect:nE,Typography:oE,Upload:aE,Watermark:sE,Split:_E,FloatButton:lE,FloatButtonGroup:TE,Marquee:SE},xE={style:{display:"flex","flex-direction":"column","align-items":"center","justify-content":"center",padding:"52px 16px"}},PE={style:{width:"100%","max-width":"360px"}},RE=["aria-invalid"],IE=["disabled"],NE={key:0,style:{color:"var(--c-text-red-500)","font-size":"0.875rem",margin:"2px 0 0","text-align":"center"}},yE={__name:"PasswordGate",emits:["unlock"],setup(e,{emit:n}){const t=n,r=["18da6d36","a2e5a360","5f78996e","04fa4c89","51482ca8","83a7c8be","7bbfe3d6","686f2f96"],o=Le(""),i=Le(!1),a=Le(!1),s=Le(null);Kt(()=>{var d;(d=s.value)==null||d.focus()});const l=async d=>{const u=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(d));return Array.from(new Uint8Array(u)).map(m=>m.toString(16).padStart(2,"0")).join("")},c=async()=>{if(!(!o.value.trim()||a.value)){a.value=!0;try{await l(o.value)===r.join("")?t("unlock"):i.value=!0}finally{a.value=!1}}};return(d,u)=>(Ke(),vn("div",xE,[Ce("div",PE,[u[2]||(u[2]=Vf('<div style="text-align:center;margin-bottom:24px;"><div style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;background:var(--c-bg-slate-100);border-radius:50%;margin-bottom:12px;"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div><h1 style="font-size:1.15rem;font-weight:700;color:var(--c-text-slate-700);margin:0 0 6px;">RDSS 前後端協作規範</h1><p style="color:var(--c-text-slate-500);font-size:0.9rem;margin:0;">請輸入密碼以進入規範站台</p></div>',1)),Ce("form",{onSubmit:Pi(c,["prevent"]),style:{display:"flex","flex-direction":"column",gap:"10px"}},[Dl(Ce("input",{ref_key:"inputRef",ref:s,"onUpdate:modelValue":u[0]||(u[0]=m=>o.value=m),type:"password","aria-label":"站台密碼","aria-invalid":i.value,placeholder:"請輸入密碼",autocomplete:"new-password",style:Tr({padding:"10px 14px",border:i.value?"1.5px solid var(--c-border-red-500)":"1.5px solid var(--c-border-slate-200)",borderRadius:"8px",background:"var(--c-bg-white)",color:"var(--c-text-slate-800)",fontSize:"0.95rem",outline:"none",width:"100%",boxSizing:"border-box",transition:"border-color 0.15s"}),onInput:u[1]||(u[1]=m=>i.value=!1)},null,44,RE),[[Lp,o.value]]),Ce("button",{type:"submit",disabled:a.value||!o.value.trim(),style:Tr([{padding:"10px",background:"var(--c-bg-indigo-600)",color:"var(--c-text-white)",border:"none","border-radius":"8px","font-size":"0.95rem","font-weight":"600",cursor:"pointer",transition:"background 0.2s",opacity:"1"},{opacity:a.value||!o.value.trim()?"0.55":"1",cursor:a.value||!o.value.trim()?"not-allowed":"pointer"}])},gt(a.value?"驗證中…":"進入站台"),13,IE),i.value?(Ke(),vn("p",NE," 密碼錯誤，請重試 ")):pc("",!0)],32)])]))}},jd="theme",OE=()=>{try{return localStorage.getItem(jd)}catch{return null}},DE=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,ai=typeof window<"u"?new URLSearchParams(window.location.search).get("theme"):null,Ds=OE(),$n=Le(ai==="dark"||ai==="light"?ai==="dark":Ds?Ds==="dark":DE),ws=()=>{$n.value=!$n.value};ea(()=>{const e=document.documentElement;e.classList.toggle("dark",$n.value),e.style.colorScheme=$n.value?"dark":"light";try{localStorage.setItem(jd,$n.value?"dark":"light")}catch{}});const wE={key:0,class:"min-h-screen flex items-center justify-center"},LE={__name:"App",setup(e){const n=Le(!1),t={common:{fontFamily:"Microsoft JhengHei"}};return(r,o)=>{const i=gf("router-view");return Ke(),$t(Ye(sC),{theme:Ye($n)?Ye(AE):null,"theme-overrides":t,abstract:""},{default:Ht(()=>[Ue(Ye(WC),{placement:"top-right"},{default:Ht(()=>[n.value?(Ke(),$t(i,{key:1})):(Ke(),vn("main",wE,[Ue(yE,{class:"w-full",onUnlock:o[0]||(o[0]=a=>n.value=!0)})]))]),_:1})]),_:1},8,["theme"])}}};/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Lt=typeof document<"u";function Yd(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function ME(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&Yd(e.default)}const Ae=Object.assign;function si(e,n){const t={};for(const r in n){const o=n[r];t[r]=Rn(o)?o.map(e):e(o)}return t}const br=()=>{},Rn=Array.isArray;function Ls(e,n){const t={};for(const r in e)t[r]=r in n?n[r]:e[r];return t}const Gd=/#/g,UE=/&/g,FE=/\//g,HE=/=/g,kE=/\?/g,Vd=/\+/g,BE=/%5B/g,zE=/%5D/g,qd=/%5E/g,WE=/%60/g,Xd=/%7B/g,$E=/%7C/g,Kd=/%7D/g,jE=/%20/g;function Ea(e){return e==null?"":encodeURI(""+e).replace($E,"|").replace(BE,"[").replace(zE,"]")}function YE(e){return Ea(e).replace(Xd,"{").replace(Kd,"}").replace(qd,"^")}function Fi(e){return Ea(e).replace(Vd,"%2B").replace(jE,"+").replace(Gd,"%23").replace(UE,"%26").replace(WE,"`").replace(Xd,"{").replace(Kd,"}").replace(qd,"^")}function GE(e){return Fi(e).replace(HE,"%3D")}function VE(e){return Ea(e).replace(Gd,"%23").replace(kE,"%3F")}function qE(e){return VE(e).replace(FE,"%2F")}function wr(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const XE=/\/$/,KE=e=>e.replace(XE,"");function li(e,n,t="/"){let r,o={},i="",a="";const s=n.indexOf("#");let l=n.indexOf("?");return l=s>=0&&l>s?-1:l,l>=0&&(r=n.slice(0,l),i=n.slice(l,s>0?s:n.length),o=e(i.slice(1))),s>=0&&(r=r||n.slice(0,s),a=n.slice(s,n.length)),r=e_(r??n,t),{fullPath:r+i+a,path:r,query:o,hash:wr(a)}}function QE(e,n){const t=n.query?e(n.query):"";return n.path+(t&&"?")+t+(n.hash||"")}function Ms(e,n){return!n||!e.toLowerCase().startsWith(n.toLowerCase())?e:e.slice(n.length)||"/"}function JE(e,n,t){const r=n.matched.length-1,o=t.matched.length-1;return r>-1&&r===o&&qt(n.matched[r],t.matched[o])&&Qd(n.params,t.params)&&e(n.query)===e(t.query)&&n.hash===t.hash}function qt(e,n){return(e.aliasOf||e)===(n.aliasOf||n)}function Qd(e,n){if(Object.keys(e).length!==Object.keys(n).length)return!1;for(var t in e)if(!ZE(e[t],n[t]))return!1;return!0}function ZE(e,n){return Rn(e)?Us(e,n):Rn(n)?Us(n,e):(e==null?void 0:e.valueOf())===(n==null?void 0:n.valueOf())}function Us(e,n){return Rn(n)?e.length===n.length&&e.every((t,r)=>t===n[r]):e.length===1&&e[0]===n}function e_(e,n){if(e.startsWith("/"))return e;if(!e)return n;const t=n.split("/"),r=e.split("/"),o=r[r.length-1];(o===".."||o===".")&&r.push("");let i=t.length-1,a,s;for(a=0;a<r.length;a++)if(s=r[a],s!==".")if(s==="..")i>1&&i--;else break;return t.slice(0,i).join("/")+"/"+r.slice(a).join("/")}const Zn={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let Hi=(function(e){return e.pop="pop",e.push="push",e})({}),ci=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function n_(e){if(!e)if(Lt){const n=document.querySelector("base");e=n&&n.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),KE(e)}const t_=/^[^#]+#/;function r_(e,n){return e.replace(t_,"#")+n}function o_(e,n){const t=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:n.behavior,left:r.left-t.left-(n.left||0),top:r.top-t.top-(n.top||0)}}const Wo=()=>({left:window.scrollX,top:window.scrollY});function i_(e){let n;if("el"in e){const t=e.el,r=typeof t=="string"&&t.startsWith("#"),o=typeof t=="string"?r?document.getElementById(t.slice(1)):document.querySelector(t):t;if(!o)return;n=o_(o,e)}else n=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(n):window.scrollTo(n.left!=null?n.left:window.scrollX,n.top!=null?n.top:window.scrollY)}function Fs(e,n){return(history.state?history.state.position-n:-1)+e}const ki=new Map;function a_(e,n){ki.set(e,n)}function s_(e){const n=ki.get(e);return ki.delete(e),n}function l_(e){return typeof e=="string"||e&&typeof e=="object"}function Jd(e){return typeof e=="string"||typeof e=="symbol"}let He=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const Zd=Symbol("");He.MATCHER_NOT_FOUND+"",He.NAVIGATION_GUARD_REDIRECT+"",He.NAVIGATION_ABORTED+"",He.NAVIGATION_CANCELLED+"",He.NAVIGATION_DUPLICATED+"";function Xt(e,n){return Ae(new Error,{type:e,[Zd]:!0},n)}function Hn(e,n){return e instanceof Error&&Zd in e&&(n==null||!!(e.type&n))}const c_=["params","query","hash"];function d_(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const n={};for(const t of c_)t in e&&(n[t]=e[t]);return JSON.stringify(n,null,2)}function u_(e){const n={};if(e===""||e==="?")return n;const t=(e[0]==="?"?e.slice(1):e).split("&");for(let r=0;r<t.length;++r){const o=t[r].replace(Vd," "),i=o.indexOf("="),a=wr(i<0?o:o.slice(0,i)),s=i<0?null:wr(o.slice(i+1));if(a in n){let l=n[a];Rn(l)||(l=n[a]=[l]),l.push(s)}else n[a]=s}return n}function Hs(e){let n="";for(let t in e){const r=e[t];if(t=GE(t),r==null){r!==void 0&&(n+=(n.length?"&":"")+t);continue}(Rn(r)?r.map(o=>o&&Fi(o)):[r&&Fi(r)]).forEach(o=>{o!==void 0&&(n+=(n.length?"&":"")+t,o!=null&&(n+="="+o))})}return n}function f_(e){const n={};for(const t in e){const r=e[t];r!==void 0&&(n[t]=Rn(r)?r.map(o=>o==null?null:""+o):r==null?r:""+r)}return n}const p_=Symbol(""),ks=Symbol(""),_a=Symbol(""),eu=Symbol(""),Bi=Symbol("");function dr(){let e=[];function n(r){return e.push(r),()=>{const o=e.indexOf(r);o>-1&&e.splice(o,1)}}function t(){e=[]}return{add:n,list:()=>e.slice(),reset:t}}function rt(e,n,t,r,o,i=a=>a()){const a=r&&(r.enterCallbacks[o]=r.enterCallbacks[o]||[]);return()=>new Promise((s,l)=>{const c=m=>{m===!1?l(Xt(He.NAVIGATION_ABORTED,{from:t,to:n})):m instanceof Error?l(m):l_(m)?l(Xt(He.NAVIGATION_GUARD_REDIRECT,{from:n,to:m})):(a&&r.enterCallbacks[o]===a&&typeof m=="function"&&a.push(m),s())},d=i(()=>e.call(r&&r.instances[o],n,t,c));let u=Promise.resolve(d);e.length<3&&(u=u.then(c)),u.catch(m=>l(m))})}function di(e,n,t,r,o=i=>i()){const i=[];for(const a of e)for(const s in a.components){let l=a.components[s];if(!(n!=="beforeRouteEnter"&&!a.instances[s]))if(Yd(l)){const c=(l.__vccOpts||l)[n];c&&i.push(rt(c,t,r,a,s,o))}else{let c=l();i.push(()=>c.then(d=>{if(!d)throw new Error(`Couldn't resolve component "${s}" at "${a.path}"`);const u=ME(d)?d.default:d;a.mods[s]=d,a.components[s]=u;const m=(u.__vccOpts||u)[n];return m&&rt(m,t,r,a,s,o)()}))}}return i}function h_(e,n){const t=[],r=[],o=[],i=Math.max(n.matched.length,e.matched.length);for(let a=0;a<i;a++){const s=n.matched[a];s&&(e.matched.find(c=>qt(c,s))?r.push(s):t.push(s));const l=e.matched[a];l&&(n.matched.find(c=>qt(c,l))||o.push(l))}return[t,r,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let m_=()=>location.protocol+"//"+location.host;function nu(e,n){const{pathname:t,search:r,hash:o}=n,i=e.indexOf("#");if(i>-1){let a=o.includes(e.slice(i))?e.slice(i).length:1,s=o.slice(a);return s[0]!=="/"&&(s="/"+s),Ms(s,"")}return Ms(t,e)+r+o}function g_(e,n,t,r){let o=[],i=[],a=null;const s=({state:m})=>{const p=nu(e,location),g=t.value,h=n.value;let C=0;if(m){if(t.value=p,n.value=m,a&&a===g){a=null;return}C=h?m.position-h.position:0}else r(p);o.forEach(S=>{S(t.value,g,{delta:C,type:Hi.pop,direction:C?C>0?ci.forward:ci.back:ci.unknown})})};function l(){a=t.value}function c(m){o.push(m);const p=()=>{const g=o.indexOf(m);g>-1&&o.splice(g,1)};return i.push(p),p}function d(){if(document.visibilityState==="hidden"){const{history:m}=window;if(!m.state)return;m.replaceState(Ae({},m.state,{scroll:Wo()}),"")}}function u(){for(const m of i)m();i=[],window.removeEventListener("popstate",s),window.removeEventListener("pagehide",d),document.removeEventListener("visibilitychange",d)}return window.addEventListener("popstate",s),window.addEventListener("pagehide",d),document.addEventListener("visibilitychange",d),{pauseListeners:l,listen:c,destroy:u}}function Bs(e,n,t,r=!1,o=!1){return{back:e,current:n,forward:t,replaced:r,position:window.history.length,scroll:o?Wo():null}}function S_(e){const{history:n,location:t}=window,r={value:nu(e,t)},o={value:n.state};o.value||i(r.value,{back:null,current:r.value,forward:null,position:n.length-1,replaced:!0,scroll:null},!0);function i(l,c,d){const u=e.indexOf("#"),m=u>-1?(t.host&&document.querySelector("base")?e:e.slice(u))+l:m_()+e+l;try{n[d?"replaceState":"pushState"](c,"",m),o.value=c}catch(p){console.error(p),t[d?"replace":"assign"](m)}}function a(l,c){i(l,Ae({},n.state,Bs(o.value.back,l,o.value.forward,!0),c,{position:o.value.position}),!0),r.value=l}function s(l,c){const d=Ae({},o.value,n.state,{forward:l,scroll:Wo()});i(d.current,d,!0),i(l,Ae({},Bs(r.value,l,null),{position:d.position+1},c),!1),r.value=l}return{location:r,state:o,push:s,replace:a}}function C_(e){e=n_(e);const n=S_(e),t=g_(e,n.state,n.location,n.replace);function r(i,a=!0){a||t.pauseListeners(),history.go(i)}const o=Ae({location:"",base:e,go:r,createHref:r_.bind(null,e)},n,t);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>n.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>n.state.value}),o}let _t=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var je=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(je||{});const E_={type:_t.Static,value:""},__=/[a-zA-Z0-9_]/;function v_(e){if(!e)return[[]];if(e==="/")return[[E_]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function n(p){throw new Error(`ERR (${t})/"${c}": ${p}`)}let t=je.Static,r=t;const o=[];let i;function a(){i&&o.push(i),i=[]}let s=0,l,c="",d="";function u(){c&&(t===je.Static?i.push({type:_t.Static,value:c}):t===je.Param||t===je.ParamRegExp||t===je.ParamRegExpEnd?(i.length>1&&(l==="*"||l==="+")&&n(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),i.push({type:_t.Param,value:c,regexp:d,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):n("Invalid state to consume buffer"),c="")}function m(){c+=l}for(;s<e.length;){if(l=e[s++],l==="\\"&&t!==je.ParamRegExp){r=t,t=je.EscapeNext;continue}switch(t){case je.Static:l==="/"?(c&&u(),a()):l===":"?(u(),t=je.Param):m();break;case je.EscapeNext:m(),t=r;break;case je.Param:l==="("?t=je.ParamRegExp:__.test(l)?m():(u(),t=je.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--);break;case je.ParamRegExp:l===")"?d[d.length-1]=="\\"?d=d.slice(0,-1)+l:t=je.ParamRegExpEnd:d+=l;break;case je.ParamRegExpEnd:u(),t=je.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--,d="";break;default:n("Unknown state");break}}return t===je.ParamRegExp&&n(`Unfinished custom RegExp for param "${c}"`),u(),a(),o}const zs="[^/]+?",b_={sensitive:!1,strict:!1,start:!0,end:!0};var un=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(un||{});const T_=/[.+*?^${}()[\]/\\]/g;function A_(e,n){const t=Ae({},b_,n),r=[];let o=t.start?"^":"";const i=[];for(const c of e){const d=c.length?[]:[un.Root];t.strict&&!c.length&&(o+="/");for(let u=0;u<c.length;u++){const m=c[u];let p=un.Segment+(t.sensitive?un.BonusCaseSensitive:0);if(m.type===_t.Static)u||(o+="/"),o+=m.value.replace(T_,"\\$&"),p+=un.Static;else if(m.type===_t.Param){const{value:g,repeatable:h,optional:C,regexp:S}=m;i.push({name:g,repeatable:h,optional:C});const E=S||zs;if(E!==zs){p+=un.BonusCustomRegExp;try{`${E}`}catch(x){throw new Error(`Invalid custom RegExp for param "${g}" (${E}): `+x.message)}}let b=h?`((?:${E})(?:/(?:${E}))*)`:`(${E})`;u||(b=C&&c.length<2?`(?:/${b})`:"/"+b),C&&(b+="?"),o+=b,p+=un.Dynamic,C&&(p+=un.BonusOptional),h&&(p+=un.BonusRepeatable),E===".*"&&(p+=un.BonusWildcard)}d.push(p)}r.push(d)}if(t.strict&&t.end){const c=r.length-1;r[c][r[c].length-1]+=un.BonusStrict}t.strict||(o+="/?"),t.end?o+="$":t.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const a=new RegExp(o,t.sensitive?"":"i");function s(c){const d=c.match(a),u={};if(!d)return null;for(let m=1;m<d.length;m++){const p=d[m]||"",g=i[m-1];u[g.name]=p&&g.repeatable?p.split("/"):p}return u}function l(c){let d="",u=!1;for(const m of e){(!u||!d.endsWith("/"))&&(d+="/"),u=!1;for(const p of m)if(p.type===_t.Static)d+=p.value;else if(p.type===_t.Param){const{value:g,repeatable:h,optional:C}=p,S=g in c?c[g]:"";if(Rn(S)&&!h)throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);const E=Rn(S)?S.join("/"):S;if(!E)if(C)m.length<2&&(d.endsWith("/")?d=d.slice(0,-1):u=!0);else throw new Error(`Missing required param "${g}"`);d+=E}}return d||"/"}return{re:a,score:r,keys:i,parse:s,stringify:l}}function x_(e,n){let t=0;for(;t<e.length&&t<n.length;){const r=n[t]-e[t];if(r)return r;t++}return e.length<n.length?e.length===1&&e[0]===un.Static+un.Segment?-1:1:e.length>n.length?n.length===1&&n[0]===un.Static+un.Segment?1:-1:0}function tu(e,n){let t=0;const r=e.score,o=n.score;for(;t<r.length&&t<o.length;){const i=x_(r[t],o[t]);if(i)return i;t++}if(Math.abs(o.length-r.length)===1){if(Ws(r))return 1;if(Ws(o))return-1}return o.length-r.length}function Ws(e){const n=e[e.length-1];return e.length>0&&n[n.length-1]<0}const P_={strict:!1,end:!0,sensitive:!1};function R_(e,n,t){const r=A_(v_(e.path),t),o=Ae(r,{record:e,parent:n,children:[],alias:[]});return n&&!o.record.aliasOf==!n.record.aliasOf&&n.children.push(o),o}function I_(e,n){const t=[],r=new Map;n=Ls(P_,n);function o(u){return r.get(u)}function i(u,m,p){const g=!p,h=js(u);h.aliasOf=p&&p.record;const C=Ls(n,u),S=[h];if("alias"in u){const x=typeof u.alias=="string"?[u.alias]:u.alias;for(const N of x)S.push(js(Ae({},h,{components:p?p.record.components:h.components,path:N,aliasOf:p?p.record:h})))}let E,b;for(const x of S){const{path:N}=x;if(m&&N[0]!=="/"){const U=m.record.path,F=U[U.length-1]==="/"?"":"/";x.path=m.record.path+(N&&F+N)}if(E=R_(x,m,C),p?p.alias.push(E):(b=b||E,b!==E&&b.alias.push(E),g&&u.name&&!Ys(E)&&a(u.name)),ru(E)&&l(E),h.children){const U=h.children;for(let F=0;F<U.length;F++)i(U[F],E,p&&p.children[F])}p=p||E}return b?()=>{a(b)}:br}function a(u){if(Jd(u)){const m=r.get(u);m&&(r.delete(u),t.splice(t.indexOf(m),1),m.children.forEach(a),m.alias.forEach(a))}else{const m=t.indexOf(u);m>-1&&(t.splice(m,1),u.record.name&&r.delete(u.record.name),u.children.forEach(a),u.alias.forEach(a))}}function s(){return t}function l(u){const m=O_(u,t);t.splice(m,0,u),u.record.name&&!Ys(u)&&r.set(u.record.name,u)}function c(u,m){let p,g={},h,C;if("name"in u&&u.name){if(p=r.get(u.name),!p)throw Xt(He.MATCHER_NOT_FOUND,{location:u});C=p.record.name,g=Ae($s(m.params,p.keys.filter(b=>!b.optional).concat(p.parent?p.parent.keys.filter(b=>b.optional):[]).map(b=>b.name)),u.params&&$s(u.params,p.keys.map(b=>b.name))),h=p.stringify(g)}else if(u.path!=null)h=u.path,p=t.find(b=>b.re.test(h)),p&&(g=p.parse(h),C=p.record.name);else{if(p=m.name?r.get(m.name):t.find(b=>b.re.test(m.path)),!p)throw Xt(He.MATCHER_NOT_FOUND,{location:u,currentLocation:m});C=p.record.name,g=Ae({},m.params,u.params),h=p.stringify(g)}const S=[];let E=p;for(;E;)S.unshift(E.record),E=E.parent;return{name:C,path:h,params:g,matched:S,meta:y_(S)}}e.forEach(u=>i(u));function d(){t.length=0,r.clear()}return{addRoute:i,resolve:c,removeRoute:a,clearRoutes:d,getRoutes:s,getRecordMatcher:o}}function $s(e,n){const t={};for(const r of n)r in e&&(t[r]=e[r]);return t}function js(e){const n={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:N_(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(n,"mods",{value:{}}),n}function N_(e){const n={},t=e.props||!1;if("component"in e)n.default=t;else for(const r in e.components)n[r]=typeof t=="object"?t[r]:t;return n}function Ys(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function y_(e){return e.reduce((n,t)=>Ae(n,t.meta),{})}function O_(e,n){let t=0,r=n.length;for(;t!==r;){const i=t+r>>1;tu(e,n[i])<0?r=i:t=i+1}const o=D_(e);return o&&(r=n.lastIndexOf(o,r-1)),r}function D_(e){let n=e;for(;n=n.parent;)if(ru(n)&&tu(e,n)===0)return n}function ru({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Gs(e){const n=qe(_a),t=qe(eu),r=Ee(()=>{const l=Ye(e.to);return n.resolve(l)}),o=Ee(()=>{const{matched:l}=r.value,{length:c}=l,d=l[c-1],u=t.matched;if(!d||!u.length)return-1;const m=u.findIndex(qt.bind(null,d));if(m>-1)return m;const p=Vs(l[c-2]);return c>1&&Vs(d)===p&&u[u.length-1].path!==p?u.findIndex(qt.bind(null,l[c-2])):m}),i=Ee(()=>o.value>-1&&F_(t.params,r.value.params)),a=Ee(()=>o.value>-1&&o.value===t.matched.length-1&&Qd(t.params,r.value.params));function s(l={}){if(U_(l)){const c=n[Ye(e.replace)?"replace":"push"](Ye(e.to)).catch(br);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:r,href:Ee(()=>r.value.href),isActive:i,isExactActive:a,navigate:s}}function w_(e){return e.length===1?e[0]:e}const L_=Xe({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Gs,setup(e,{slots:n}){const t=Mr(Gs(e)),{options:r}=qe(_a),o=Ee(()=>({[qs(e.activeClass,r.linkActiveClass,"router-link-active")]:t.isActive,[qs(e.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:t.isExactActive}));return()=>{const i=n.default&&w_(n.default(t));return e.custom?i:te("a",{"aria-current":t.isExactActive?e.ariaCurrentValue:null,href:t.href,onClick:t.navigate,class:o.value},i)}}}),M_=L_;function U_(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const n=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(n))return}return e.preventDefault&&e.preventDefault(),!0}}function F_(e,n){for(const t in n){const r=n[t],o=e[t];if(typeof r=="string"){if(r!==o)return!1}else if(!Rn(o)||o.length!==r.length||r.some((i,a)=>i.valueOf()!==o[a].valueOf()))return!1}return!0}function Vs(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const qs=(e,n,t)=>e??n??t,H_=Xe({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:n,slots:t}){const r=qe(Bi),o=Ee(()=>e.route||r.value),i=qe(ks,0),a=Ee(()=>{let c=Ye(i);const{matched:d}=o.value;let u;for(;(u=d[c])&&!u.components;)c++;return c}),s=Ee(()=>o.value.matched[a.value]);st(ks,Ee(()=>a.value+1)),st(p_,s),st(Bi,o);const l=Le();return Tt(()=>[l.value,s.value,e.name],([c,d,u],[m,p,g])=>{d&&(d.instances[u]=c,p&&p!==d&&c&&c===m&&(d.leaveGuards.size||(d.leaveGuards=p.leaveGuards),d.updateGuards.size||(d.updateGuards=p.updateGuards))),c&&d&&(!p||!qt(d,p)||!m)&&(d.enterCallbacks[u]||[]).forEach(h=>h(c))},{flush:"post"}),()=>{const c=o.value,d=e.name,u=s.value,m=u&&u.components[d];if(!m)return Xs(t.default,{Component:m,route:c});const p=u.props[d],g=p?p===!0?c.params:typeof p=="function"?p(c):p:null,C=te(m,Ae({},g,n,{onVnodeUnmounted:S=>{S.component.isUnmounted&&(u.instances[d]=null)},ref:l}));return Xs(t.default,{Component:C,route:c})||C}}});function Xs(e,n){if(!e)return null;const t=e(n);return t.length===1?t[0]:t}const k_=H_;function B_(e){const n=I_(e.routes,e),t=e.parseQuery||u_,r=e.stringifyQuery||Hs,o=e.history,i=dr(),a=dr(),s=dr(),l=Al(Zn);let c=Zn;Lt&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const d=si.bind(null,G=>""+G),u=si.bind(null,qE),m=si.bind(null,wr);function p(G,Q){let X,ie;return Jd(G)?(X=n.getRecordMatcher(G),ie=Q):ie=G,n.addRoute(ie,X)}function g(G){const Q=n.getRecordMatcher(G);Q&&n.removeRoute(Q)}function h(){return n.getRoutes().map(G=>G.record)}function C(G){return!!n.getRecordMatcher(G)}function S(G,Q){if(Q=Ae({},Q||l.value),typeof G=="string"){const f=li(t,G,Q.path),O=n.resolve({path:f.path},Q),I=o.createHref(f.fullPath);return Ae(f,O,{params:m(O.params),hash:wr(f.hash),redirectedFrom:void 0,href:I})}let X;if(G.path!=null)X=Ae({},G,{path:li(t,G.path,Q.path).path});else{const f=Ae({},G.params);for(const O in f)f[O]==null&&delete f[O];X=Ae({},G,{params:u(f)}),Q.params=u(Q.params)}const ie=n.resolve(X,Q),pe=G.hash||"";ie.params=d(m(ie.params));const P=QE(r,Ae({},G,{hash:YE(pe),path:ie.path})),y=o.createHref(P);return Ae({fullPath:P,hash:pe,query:r===Hs?f_(G.query):G.query||{}},ie,{redirectedFrom:void 0,href:y})}function E(G){return typeof G=="string"?li(t,G,l.value.path):Ae({},G)}function b(G,Q){if(c!==G)return Xt(He.NAVIGATION_CANCELLED,{from:Q,to:G})}function x(G){return F(G)}function N(G){return x(Ae(E(G),{replace:!0}))}function U(G,Q){const X=G.matched[G.matched.length-1];if(X&&X.redirect){const{redirect:ie}=X;let pe=typeof ie=="function"?ie(G,Q):ie;return typeof pe=="string"&&(pe=pe.includes("?")||pe.includes("#")?pe=E(pe):{path:pe},pe.params={}),Ae({query:G.query,hash:G.hash,params:pe.path!=null?{}:G.params},pe)}}function F(G,Q){const X=c=S(G),ie=l.value,pe=G.state,P=G.force,y=G.replace===!0,f=U(X,ie);if(f)return F(Ae(E(f),{state:typeof f=="object"?Ae({},pe,f.state):pe,force:P,replace:y}),Q||X);const O=X;O.redirectedFrom=Q;let I;return!P&&JE(r,ie,X)&&(I=Xt(He.NAVIGATION_DUPLICATED,{to:O,from:ie}),z(ie,ie,!0,!1)),(I?Promise.resolve(I):W(O,ie)).catch(v=>Hn(v)?Hn(v,He.NAVIGATION_GUARD_REDIRECT)?v:ue(v):re(v,O,ie)).then(v=>{if(v){if(Hn(v,He.NAVIGATION_GUARD_REDIRECT))return F(Ae({replace:y},E(v.to),{state:typeof v.to=="object"?Ae({},pe,v.to.state):pe,force:P}),Q||O)}else v=A(O,ie,!0,y,pe);return J(O,ie,v),v})}function $(G,Q){const X=b(G,Q);return X?Promise.reject(X):Promise.resolve()}function D(G){const Q=oe.values().next().value;return Q&&typeof Q.runWithContext=="function"?Q.runWithContext(G):G()}function W(G,Q){let X;const[ie,pe,P]=h_(G,Q);X=di(ie.reverse(),"beforeRouteLeave",G,Q);for(const f of ie)f.leaveGuards.forEach(O=>{X.push(rt(O,G,Q))});const y=$.bind(null,G,Q);return X.push(y),_e(X).then(()=>{X=[];for(const f of i.list())X.push(rt(f,G,Q));return X.push(y),_e(X)}).then(()=>{X=di(pe,"beforeRouteUpdate",G,Q);for(const f of pe)f.updateGuards.forEach(O=>{X.push(rt(O,G,Q))});return X.push(y),_e(X)}).then(()=>{X=[];for(const f of P)if(f.beforeEnter)if(Rn(f.beforeEnter))for(const O of f.beforeEnter)X.push(rt(O,G,Q));else X.push(rt(f.beforeEnter,G,Q));return X.push(y),_e(X)}).then(()=>(G.matched.forEach(f=>f.enterCallbacks={}),X=di(P,"beforeRouteEnter",G,Q,D),X.push(y),_e(X))).then(()=>{X=[];for(const f of a.list())X.push(rt(f,G,Q));return X.push(y),_e(X)}).catch(f=>Hn(f,He.NAVIGATION_CANCELLED)?f:Promise.reject(f))}function J(G,Q,X){s.list().forEach(ie=>D(()=>ie(G,Q,X)))}function A(G,Q,X,ie,pe){const P=b(G,Q);if(P)return P;const y=Q===Zn,f=Lt?history.state:{};X&&(ie||y?o.replace(G.fullPath,Ae({scroll:y&&f&&f.scroll},pe)):o.push(G.fullPath,pe)),l.value=G,z(G,Q,X,y),ue()}let H;function _(){H||(H=o.listen((G,Q,X)=>{if(!ne.listening)return;const ie=S(G),pe=U(ie,ne.currentRoute.value);if(pe){F(Ae(pe,{replace:!0,force:!0}),ie).catch(br);return}c=ie;const P=l.value;Lt&&a_(Fs(P.fullPath,X.delta),Wo()),W(ie,P).catch(y=>Hn(y,He.NAVIGATION_ABORTED|He.NAVIGATION_CANCELLED)?y:Hn(y,He.NAVIGATION_GUARD_REDIRECT)?(F(Ae(E(y.to),{force:!0}),ie).then(f=>{Hn(f,He.NAVIGATION_ABORTED|He.NAVIGATION_DUPLICATED)&&!X.delta&&X.type===Hi.pop&&o.go(-1,!1)}).catch(br),Promise.reject()):(X.delta&&o.go(-X.delta,!1),re(y,ie,P))).then(y=>{y=y||A(ie,P,!1),y&&(X.delta&&!Hn(y,He.NAVIGATION_CANCELLED)?o.go(-X.delta,!1):X.type===Hi.pop&&Hn(y,He.NAVIGATION_ABORTED|He.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),J(ie,P,y)}).catch(br)}))}let j=dr(),ae=dr(),V;function re(G,Q,X){ue(G);const ie=ae.list();return ie.length?ie.forEach(pe=>pe(G,Q,X)):console.error(G),Promise.reject(G)}function K(){return V&&l.value!==Zn?Promise.resolve():new Promise((G,Q)=>{j.add([G,Q])})}function ue(G){return V||(V=!G,_(),j.list().forEach(([Q,X])=>G?X(G):Q()),j.reset()),G}function z(G,Q,X,ie){const{scrollBehavior:pe}=e;if(!Lt||!pe)return Promise.resolve();const P=!X&&s_(Fs(G.fullPath,0))||(ie||!X)&&history.state&&history.state.scroll||null;return Ji().then(()=>pe(G,Q,P)).then(y=>y&&i_(y)).catch(y=>re(y,G,Q))}const k=G=>o.go(G);let fe;const oe=new Set,ne={currentRoute:l,listening:!0,addRoute:p,removeRoute:g,clearRoutes:n.clearRoutes,hasRoute:C,getRoutes:h,resolve:S,options:e,push:x,replace:N,go:k,back:()=>k(-1),forward:()=>k(1),beforeEach:i.add,beforeResolve:a.add,afterEach:s.add,onError:ae.add,isReady:K,install(G){G.component("RouterLink",M_),G.component("RouterView",k_),G.config.globalProperties.$router=ne,Object.defineProperty(G.config.globalProperties,"$route",{enumerable:!0,get:()=>Ye(l)}),Lt&&!fe&&l.value===Zn&&(fe=!0,x(o.location).catch(ie=>{}));const Q={};for(const ie in Zn)Object.defineProperty(Q,ie,{get:()=>l.value[ie],enumerable:!0});G.provide(_a,ne),G.provide(eu,Tl(Q)),G.provide(Bi,l);const X=G.unmount;oe.add(G),G.unmount=function(){oe.delete(G),oe.size<1&&(c=Zn,H&&H(),H=null,l.value=Zn,fe=!1,V=!1),X()}}};function _e(G){return G.reduce((Q,X)=>Q.then(()=>D(X)),Promise.resolve())}return ne}const z_="modulepreload",W_=function(e){return"/RdssDevelopeGuide/"+e},Ks={},Oe=function(n,t,r){let o=Promise.resolve();if(t&&t.length>0){let a=function(c){return Promise.all(c.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));o=a(t.map(c=>{if(c=W_(c),c in Ks)return;Ks[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":z_,d||(m.as="script"),m.crossOrigin="",m.href=c,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((p,g)=>{m.addEventListener("load",p),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(a){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a}return o.then(a=>{for(const s of a||[])s.status==="rejected"&&i(s.reason);return n().catch(i)})};var it=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function $_(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function no(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var ui={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/var Qs;function j_(){return Qs||(Qs=1,(function(e,n){(function(t){e.exports=t()})(function(){return(function t(r,o,i){function a(c,d){if(!o[c]){if(!r[c]){var u=typeof no=="function"&&no;if(!d&&u)return u(c,!0);if(s)return s(c,!0);var m=new Error("Cannot find module '"+c+"'");throw m.code="MODULE_NOT_FOUND",m}var p=o[c]={exports:{}};r[c][0].call(p.exports,function(g){var h=r[c][1][g];return a(h||g)},p,p.exports,t,r,o,i)}return o[c].exports}for(var s=typeof no=="function"&&no,l=0;l<i.length;l++)a(i[l]);return a})({1:[function(t,r,o){var i=t("./utils"),a=t("./support"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";o.encode=function(l){for(var c,d,u,m,p,g,h,C=[],S=0,E=l.length,b=E,x=i.getTypeOf(l)!=="string";S<l.length;)b=E-S,u=x?(c=l[S++],d=S<E?l[S++]:0,S<E?l[S++]:0):(c=l.charCodeAt(S++),d=S<E?l.charCodeAt(S++):0,S<E?l.charCodeAt(S++):0),m=c>>2,p=(3&c)<<4|d>>4,g=1<b?(15&d)<<2|u>>6:64,h=2<b?63&u:64,C.push(s.charAt(m)+s.charAt(p)+s.charAt(g)+s.charAt(h));return C.join("")},o.decode=function(l){var c,d,u,m,p,g,h=0,C=0,S="data:";if(l.substr(0,S.length)===S)throw new Error("Invalid base64 input, it looks like a data url.");var E,b=3*(l=l.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(l.charAt(l.length-1)===s.charAt(64)&&b--,l.charAt(l.length-2)===s.charAt(64)&&b--,b%1!=0)throw new Error("Invalid base64 input, bad content length.");for(E=a.uint8array?new Uint8Array(0|b):new Array(0|b);h<l.length;)c=s.indexOf(l.charAt(h++))<<2|(m=s.indexOf(l.charAt(h++)))>>4,d=(15&m)<<4|(p=s.indexOf(l.charAt(h++)))>>2,u=(3&p)<<6|(g=s.indexOf(l.charAt(h++))),E[C++]=c,p!==64&&(E[C++]=d),g!==64&&(E[C++]=u);return E}},{"./support":30,"./utils":32}],2:[function(t,r,o){var i=t("./external"),a=t("./stream/DataWorker"),s=t("./stream/Crc32Probe"),l=t("./stream/DataLengthProbe");function c(d,u,m,p,g){this.compressedSize=d,this.uncompressedSize=u,this.crc32=m,this.compression=p,this.compressedContent=g}c.prototype={getContentWorker:function(){var d=new a(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")),u=this;return d.on("end",function(){if(this.streamInfo.data_length!==u.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),d},getCompressedWorker:function(){return new a(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},c.createWorkerFrom=function(d,u,m){return d.pipe(new s).pipe(new l("uncompressedSize")).pipe(u.compressWorker(m)).pipe(new l("compressedSize")).withStreamInfo("compression",u)},r.exports=c},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(t,r,o){var i=t("./stream/GenericWorker");o.STORE={magic:"\0\0",compressWorker:function(){return new i("STORE compression")},uncompressWorker:function(){return new i("STORE decompression")}},o.DEFLATE=t("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(t,r,o){var i=t("./utils"),a=(function(){for(var s,l=[],c=0;c<256;c++){s=c;for(var d=0;d<8;d++)s=1&s?3988292384^s>>>1:s>>>1;l[c]=s}return l})();r.exports=function(s,l){return s!==void 0&&s.length?i.getTypeOf(s)!=="string"?(function(c,d,u,m){var p=a,g=m+u;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^d[h])];return-1^c})(0|l,s,s.length,0):(function(c,d,u,m){var p=a,g=m+u;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^d.charCodeAt(h))];return-1^c})(0|l,s,s.length,0):0}},{"./utils":32}],5:[function(t,r,o){o.base64=!1,o.binary=!1,o.dir=!1,o.createFolders=!0,o.date=null,o.compression=null,o.compressionOptions=null,o.comment=null,o.unixPermissions=null,o.dosPermissions=null},{}],6:[function(t,r,o){var i=null;i=typeof Promise<"u"?Promise:t("lie"),r.exports={Promise:i}},{lie:37}],7:[function(t,r,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",a=t("pako"),s=t("./utils"),l=t("./stream/GenericWorker"),c=i?"uint8array":"array";function d(u,m){l.call(this,"FlateWorker/"+u),this._pako=null,this._pakoAction=u,this._pakoOptions=m,this.meta={}}o.magic="\b\0",s.inherits(d,l),d.prototype.processChunk=function(u){this.meta=u.meta,this._pako===null&&this._createPako(),this._pako.push(s.transformTo(c,u.data),!1)},d.prototype.flush=function(){l.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},d.prototype.cleanUp=function(){l.prototype.cleanUp.call(this),this._pako=null},d.prototype._createPako=function(){this._pako=new a[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var u=this;this._pako.onData=function(m){u.push({data:m,meta:u.meta})}},o.compressWorker=function(u){return new d("Deflate",u)},o.uncompressWorker=function(){return new d("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(t,r,o){function i(p,g){var h,C="";for(h=0;h<g;h++)C+=String.fromCharCode(255&p),p>>>=8;return C}function a(p,g,h,C,S,E){var b,x,N=p.file,U=p.compression,F=E!==c.utf8encode,$=s.transformTo("string",E(N.name)),D=s.transformTo("string",c.utf8encode(N.name)),W=N.comment,J=s.transformTo("string",E(W)),A=s.transformTo("string",c.utf8encode(W)),H=D.length!==N.name.length,_=A.length!==W.length,j="",ae="",V="",re=N.dir,K=N.date,ue={crc32:0,compressedSize:0,uncompressedSize:0};g&&!h||(ue.crc32=p.crc32,ue.compressedSize=p.compressedSize,ue.uncompressedSize=p.uncompressedSize);var z=0;g&&(z|=8),F||!H&&!_||(z|=2048);var k=0,fe=0;re&&(k|=16),S==="UNIX"?(fe=798,k|=(function(ne,_e){var G=ne;return ne||(G=_e?16893:33204),(65535&G)<<16})(N.unixPermissions,re)):(fe=20,k|=(function(ne){return 63&(ne||0)})(N.dosPermissions)),b=K.getUTCHours(),b<<=6,b|=K.getUTCMinutes(),b<<=5,b|=K.getUTCSeconds()/2,x=K.getUTCFullYear()-1980,x<<=4,x|=K.getUTCMonth()+1,x<<=5,x|=K.getUTCDate(),H&&(ae=i(1,1)+i(d($),4)+D,j+="up"+i(ae.length,2)+ae),_&&(V=i(1,1)+i(d(J),4)+A,j+="uc"+i(V.length,2)+V);var oe="";return oe+=`
\0`,oe+=i(z,2),oe+=U.magic,oe+=i(b,2),oe+=i(x,2),oe+=i(ue.crc32,4),oe+=i(ue.compressedSize,4),oe+=i(ue.uncompressedSize,4),oe+=i($.length,2),oe+=i(j.length,2),{fileRecord:u.LOCAL_FILE_HEADER+oe+$+j,dirRecord:u.CENTRAL_FILE_HEADER+i(fe,2)+oe+i(J.length,2)+"\0\0\0\0"+i(k,4)+i(C,4)+$+j+J}}var s=t("../utils"),l=t("../stream/GenericWorker"),c=t("../utf8"),d=t("../crc32"),u=t("../signature");function m(p,g,h,C){l.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=g,this.zipPlatform=h,this.encodeFileName=C,this.streamFiles=p,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}s.inherits(m,l),m.prototype.push=function(p){var g=p.meta.percent||0,h=this.entriesCount,C=this._sources.length;this.accumulate?this.contentBuffer.push(p):(this.bytesWritten+=p.data.length,l.prototype.push.call(this,{data:p.data,meta:{currentFile:this.currentFile,percent:h?(g+100*(h-C-1))/h:100}}))},m.prototype.openedSource=function(p){this.currentSourceOffset=this.bytesWritten,this.currentFile=p.file.name;var g=this.streamFiles&&!p.file.dir;if(g){var h=a(p,g,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:h.fileRecord,meta:{percent:0}})}else this.accumulate=!0},m.prototype.closedSource=function(p){this.accumulate=!1;var g=this.streamFiles&&!p.file.dir,h=a(p,g,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(h.dirRecord),g)this.push({data:(function(C){return u.DATA_DESCRIPTOR+i(C.crc32,4)+i(C.compressedSize,4)+i(C.uncompressedSize,4)})(p),meta:{percent:100}});else for(this.push({data:h.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},m.prototype.flush=function(){for(var p=this.bytesWritten,g=0;g<this.dirRecords.length;g++)this.push({data:this.dirRecords[g],meta:{percent:100}});var h=this.bytesWritten-p,C=(function(S,E,b,x,N){var U=s.transformTo("string",N(x));return u.CENTRAL_DIRECTORY_END+"\0\0\0\0"+i(S,2)+i(S,2)+i(E,4)+i(b,4)+i(U.length,2)+U})(this.dirRecords.length,h,p,this.zipComment,this.encodeFileName);this.push({data:C,meta:{percent:100}})},m.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},m.prototype.registerPrevious=function(p){this._sources.push(p);var g=this;return p.on("data",function(h){g.processChunk(h)}),p.on("end",function(){g.closedSource(g.previous.streamInfo),g._sources.length?g.prepareNextSource():g.end()}),p.on("error",function(h){g.error(h)}),this},m.prototype.resume=function(){return!!l.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},m.prototype.error=function(p){var g=this._sources;if(!l.prototype.error.call(this,p))return!1;for(var h=0;h<g.length;h++)try{g[h].error(p)}catch{}return!0},m.prototype.lock=function(){l.prototype.lock.call(this);for(var p=this._sources,g=0;g<p.length;g++)p[g].lock()},r.exports=m},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(t,r,o){var i=t("../compressions"),a=t("./ZipFileWorker");o.generateWorker=function(s,l,c){var d=new a(l.streamFiles,c,l.platform,l.encodeFileName),u=0;try{s.forEach(function(m,p){u++;var g=(function(E,b){var x=E||b,N=i[x];if(!N)throw new Error(x+" is not a valid compression method !");return N})(p.options.compression,l.compression),h=p.options.compressionOptions||l.compressionOptions||{},C=p.dir,S=p.date;p._compressWorker(g,h).withStreamInfo("file",{name:m,dir:C,date:S,comment:p.comment||"",unixPermissions:p.unixPermissions,dosPermissions:p.dosPermissions}).pipe(d)}),d.entriesCount=u}catch(m){d.error(m)}return d}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(t,r,o){function i(){if(!(this instanceof i))return new i;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var a=new i;for(var s in this)typeof this[s]!="function"&&(a[s]=this[s]);return a}}(i.prototype=t("./object")).loadAsync=t("./load"),i.support=t("./support"),i.defaults=t("./defaults"),i.version="3.10.1",i.loadAsync=function(a,s){return new i().loadAsync(a,s)},i.external=t("./external"),r.exports=i},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(t,r,o){var i=t("./utils"),a=t("./external"),s=t("./utf8"),l=t("./zipEntries"),c=t("./stream/Crc32Probe"),d=t("./nodejsUtils");function u(m){return new a.Promise(function(p,g){var h=m.decompressed.getContentWorker().pipe(new c);h.on("error",function(C){g(C)}).on("end",function(){h.streamInfo.crc32!==m.decompressed.crc32?g(new Error("Corrupted zip : CRC32 mismatch")):p()}).resume()})}r.exports=function(m,p){var g=this;return p=i.extend(p||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:s.utf8decode}),d.isNode&&d.isStream(m)?a.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):i.prepareContent("the loaded zip file",m,!0,p.optimizedBinaryString,p.base64).then(function(h){var C=new l(p);return C.load(h),C}).then(function(h){var C=[a.Promise.resolve(h)],S=h.files;if(p.checkCRC32)for(var E=0;E<S.length;E++)C.push(u(S[E]));return a.Promise.all(C)}).then(function(h){for(var C=h.shift(),S=C.files,E=0;E<S.length;E++){var b=S[E],x=b.fileNameStr,N=i.resolve(b.fileNameStr);g.file(N,b.decompressed,{binary:!0,optimizedBinaryString:!0,date:b.date,dir:b.dir,comment:b.fileCommentStr.length?b.fileCommentStr:null,unixPermissions:b.unixPermissions,dosPermissions:b.dosPermissions,createFolders:p.createFolders}),b.dir||(g.file(N).unsafeOriginalName=x)}return C.zipComment.length&&(g.comment=C.zipComment),g})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(t,r,o){var i=t("../utils"),a=t("../stream/GenericWorker");function s(l,c){a.call(this,"Nodejs stream input adapter for "+l),this._upstreamEnded=!1,this._bindStream(c)}i.inherits(s,a),s.prototype._bindStream=function(l){var c=this;(this._stream=l).pause(),l.on("data",function(d){c.push({data:d,meta:{percent:0}})}).on("error",function(d){c.isPaused?this.generatedError=d:c.error(d)}).on("end",function(){c.isPaused?c._upstreamEnded=!0:c.end()})},s.prototype.pause=function(){return!!a.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},r.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(t,r,o){var i=t("readable-stream").Readable;function a(s,l,c){i.call(this,l),this._helper=s;var d=this;s.on("data",function(u,m){d.push(u)||d._helper.pause(),c&&c(m)}).on("error",function(u){d.emit("error",u)}).on("end",function(){d.push(null)})}t("../utils").inherits(a,i),a.prototype._read=function(){this._helper.resume()},r.exports=a},{"../utils":32,"readable-stream":16}],14:[function(t,r,o){r.exports={isNode:typeof Buffer<"u",newBufferFrom:function(i,a){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(i,a);if(typeof i=="number")throw new Error('The "data" argument must not be a number');return new Buffer(i,a)},allocBuffer:function(i){if(Buffer.alloc)return Buffer.alloc(i);var a=new Buffer(i);return a.fill(0),a},isBuffer:function(i){return Buffer.isBuffer(i)},isStream:function(i){return i&&typeof i.on=="function"&&typeof i.pause=="function"&&typeof i.resume=="function"}}},{}],15:[function(t,r,o){function i(N,U,F){var $,D=s.getTypeOf(U),W=s.extend(F||{},d);W.date=W.date||new Date,W.compression!==null&&(W.compression=W.compression.toUpperCase()),typeof W.unixPermissions=="string"&&(W.unixPermissions=parseInt(W.unixPermissions,8)),W.unixPermissions&&16384&W.unixPermissions&&(W.dir=!0),W.dosPermissions&&16&W.dosPermissions&&(W.dir=!0),W.dir&&(N=S(N)),W.createFolders&&($=C(N))&&E.call(this,$,!0);var J=D==="string"&&W.binary===!1&&W.base64===!1;F&&F.binary!==void 0||(W.binary=!J),(U instanceof u&&U.uncompressedSize===0||W.dir||!U||U.length===0)&&(W.base64=!1,W.binary=!0,U="",W.compression="STORE",D="string");var A=null;A=U instanceof u||U instanceof l?U:g.isNode&&g.isStream(U)?new h(N,U):s.prepareContent(N,U,W.binary,W.optimizedBinaryString,W.base64);var H=new m(N,A,W);this.files[N]=H}var a=t("./utf8"),s=t("./utils"),l=t("./stream/GenericWorker"),c=t("./stream/StreamHelper"),d=t("./defaults"),u=t("./compressedObject"),m=t("./zipObject"),p=t("./generate"),g=t("./nodejsUtils"),h=t("./nodejs/NodejsStreamInputAdapter"),C=function(N){N.slice(-1)==="/"&&(N=N.substring(0,N.length-1));var U=N.lastIndexOf("/");return 0<U?N.substring(0,U):""},S=function(N){return N.slice(-1)!=="/"&&(N+="/"),N},E=function(N,U){return U=U!==void 0?U:d.createFolders,N=S(N),this.files[N]||i.call(this,N,null,{dir:!0,createFolders:U}),this.files[N]};function b(N){return Object.prototype.toString.call(N)==="[object RegExp]"}var x={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(N){var U,F,$;for(U in this.files)$=this.files[U],(F=U.slice(this.root.length,U.length))&&U.slice(0,this.root.length)===this.root&&N(F,$)},filter:function(N){var U=[];return this.forEach(function(F,$){N(F,$)&&U.push($)}),U},file:function(N,U,F){if(arguments.length!==1)return N=this.root+N,i.call(this,N,U,F),this;if(b(N)){var $=N;return this.filter(function(W,J){return!J.dir&&$.test(W)})}var D=this.files[this.root+N];return D&&!D.dir?D:null},folder:function(N){if(!N)return this;if(b(N))return this.filter(function(D,W){return W.dir&&N.test(D)});var U=this.root+N,F=E.call(this,U),$=this.clone();return $.root=F.name,$},remove:function(N){N=this.root+N;var U=this.files[N];if(U||(N.slice(-1)!=="/"&&(N+="/"),U=this.files[N]),U&&!U.dir)delete this.files[N];else for(var F=this.filter(function(D,W){return W.name.slice(0,N.length)===N}),$=0;$<F.length;$++)delete this.files[F[$].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(N){var U,F={};try{if((F=s.extend(N||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:a.utf8encode})).type=F.type.toLowerCase(),F.compression=F.compression.toUpperCase(),F.type==="binarystring"&&(F.type="string"),!F.type)throw new Error("No output type specified.");s.checkSupport(F.type),F.platform!=="darwin"&&F.platform!=="freebsd"&&F.platform!=="linux"&&F.platform!=="sunos"||(F.platform="UNIX"),F.platform==="win32"&&(F.platform="DOS");var $=F.comment||this.comment||"";U=p.generateWorker(this,F,$)}catch(D){(U=new l("error")).error(D)}return new c(U,F.type||"string",F.mimeType)},generateAsync:function(N,U){return this.generateInternalStream(N).accumulate(U)},generateNodeStream:function(N,U){return(N=N||{}).type||(N.type="nodebuffer"),this.generateInternalStream(N).toNodejsStream(U)}};r.exports=x},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(t,r,o){r.exports=t("stream")},{stream:void 0}],17:[function(t,r,o){var i=t("./DataReader");function a(s){i.call(this,s);for(var l=0;l<this.data.length;l++)s[l]=255&s[l]}t("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data[this.zero+s]},a.prototype.lastIndexOfSignature=function(s){for(var l=s.charCodeAt(0),c=s.charCodeAt(1),d=s.charCodeAt(2),u=s.charCodeAt(3),m=this.length-4;0<=m;--m)if(this.data[m]===l&&this.data[m+1]===c&&this.data[m+2]===d&&this.data[m+3]===u)return m-this.zero;return-1},a.prototype.readAndCheckSignature=function(s){var l=s.charCodeAt(0),c=s.charCodeAt(1),d=s.charCodeAt(2),u=s.charCodeAt(3),m=this.readData(4);return l===m[0]&&c===m[1]&&d===m[2]&&u===m[3]},a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return[];var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./DataReader":18}],18:[function(t,r,o){var i=t("../utils");function a(s){this.data=s,this.length=s.length,this.index=0,this.zero=0}a.prototype={checkOffset:function(s){this.checkIndex(this.index+s)},checkIndex:function(s){if(this.length<this.zero+s||s<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+s+"). Corrupted zip ?")},setIndex:function(s){this.checkIndex(s),this.index=s},skip:function(s){this.setIndex(this.index+s)},byteAt:function(){},readInt:function(s){var l,c=0;for(this.checkOffset(s),l=this.index+s-1;l>=this.index;l--)c=(c<<8)+this.byteAt(l);return this.index+=s,c},readString:function(s){return i.transformTo("string",this.readData(s))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var s=this.readInt(4);return new Date(Date.UTC(1980+(s>>25&127),(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(31&s)<<1))}},r.exports=a},{"../utils":32}],19:[function(t,r,o){var i=t("./Uint8ArrayReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(t,r,o){var i=t("./DataReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data.charCodeAt(this.zero+s)},a.prototype.lastIndexOfSignature=function(s){return this.data.lastIndexOf(s)-this.zero},a.prototype.readAndCheckSignature=function(s){return s===this.readData(4)},a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./DataReader":18}],21:[function(t,r,o){var i=t("./ArrayReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return new Uint8Array(0);var l=this.data.subarray(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./ArrayReader":17}],22:[function(t,r,o){var i=t("../utils"),a=t("../support"),s=t("./ArrayReader"),l=t("./StringReader"),c=t("./NodeBufferReader"),d=t("./Uint8ArrayReader");r.exports=function(u){var m=i.getTypeOf(u);return i.checkSupport(m),m!=="string"||a.uint8array?m==="nodebuffer"?new c(u):a.uint8array?new d(i.transformTo("uint8array",u)):new s(i.transformTo("array",u)):new l(u)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(t,r,o){o.LOCAL_FILE_HEADER="PK",o.CENTRAL_FILE_HEADER="PK",o.CENTRAL_DIRECTORY_END="PK",o.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",o.ZIP64_CENTRAL_DIRECTORY_END="PK",o.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(t,r,o){var i=t("./GenericWorker"),a=t("../utils");function s(l){i.call(this,"ConvertWorker to "+l),this.destType=l}a.inherits(s,i),s.prototype.processChunk=function(l){this.push({data:a.transformTo(this.destType,l.data),meta:l.meta})},r.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(t,r,o){var i=t("./GenericWorker"),a=t("../crc32");function s(){i.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}t("../utils").inherits(s,i),s.prototype.processChunk=function(l){this.streamInfo.crc32=a(l.data,this.streamInfo.crc32||0),this.push(l)},r.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(t,r,o){var i=t("../utils"),a=t("./GenericWorker");function s(l){a.call(this,"DataLengthProbe for "+l),this.propName=l,this.withStreamInfo(l,0)}i.inherits(s,a),s.prototype.processChunk=function(l){if(l){var c=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=c+l.data.length}a.prototype.processChunk.call(this,l)},r.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(t,r,o){var i=t("../utils"),a=t("./GenericWorker");function s(l){a.call(this,"DataWorker");var c=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,l.then(function(d){c.dataIsReady=!0,c.data=d,c.max=d&&d.length||0,c.type=i.getTypeOf(d),c.isPaused||c._tickAndRepeat()},function(d){c.error(d)})}i.inherits(s,a),s.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,i.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(i.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var l=null,c=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":l=this.data.substring(this.index,c);break;case"uint8array":l=this.data.subarray(this.index,c);break;case"array":case"nodebuffer":l=this.data.slice(this.index,c)}return this.index=c,this.push({data:l,meta:{percent:this.max?this.index/this.max*100:0}})},r.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(t,r,o){function i(a){this.name=a||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}i.prototype={push:function(a){this.emit("data",a)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(a){this.emit("error",a)}return!0},error:function(a){return!this.isFinished&&(this.isPaused?this.generatedError=a:(this.isFinished=!0,this.emit("error",a),this.previous&&this.previous.error(a),this.cleanUp()),!0)},on:function(a,s){return this._listeners[a].push(s),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(a,s){if(this._listeners[a])for(var l=0;l<this._listeners[a].length;l++)this._listeners[a][l].call(this,s)},pipe:function(a){return a.registerPrevious(this)},registerPrevious:function(a){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=a.streamInfo,this.mergeStreamInfo(),this.previous=a;var s=this;return a.on("data",function(l){s.processChunk(l)}),a.on("end",function(){s.end()}),a.on("error",function(l){s.error(l)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var a=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),a=!0),this.previous&&this.previous.resume(),!a},flush:function(){},processChunk:function(a){this.push(a)},withStreamInfo:function(a,s){return this.extraStreamInfo[a]=s,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var a in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,a)&&(this.streamInfo[a]=this.extraStreamInfo[a])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var a="Worker "+this.name;return this.previous?this.previous+" -> "+a:a}},r.exports=i},{}],29:[function(t,r,o){var i=t("../utils"),a=t("./ConvertWorker"),s=t("./GenericWorker"),l=t("../base64"),c=t("../support"),d=t("../external"),u=null;if(c.nodestream)try{u=t("../nodejs/NodejsStreamOutputAdapter")}catch{}function m(g,h){return new d.Promise(function(C,S){var E=[],b=g._internalType,x=g._outputType,N=g._mimeType;g.on("data",function(U,F){E.push(U),h&&h(F)}).on("error",function(U){E=[],S(U)}).on("end",function(){try{var U=(function(F,$,D){switch(F){case"blob":return i.newBlob(i.transformTo("arraybuffer",$),D);case"base64":return l.encode($);default:return i.transformTo(F,$)}})(x,(function(F,$){var D,W=0,J=null,A=0;for(D=0;D<$.length;D++)A+=$[D].length;switch(F){case"string":return $.join("");case"array":return Array.prototype.concat.apply([],$);case"uint8array":for(J=new Uint8Array(A),D=0;D<$.length;D++)J.set($[D],W),W+=$[D].length;return J;case"nodebuffer":return Buffer.concat($);default:throw new Error("concat : unsupported type '"+F+"'")}})(b,E),N);C(U)}catch(F){S(F)}E=[]}).resume()})}function p(g,h,C){var S=h;switch(h){case"blob":case"arraybuffer":S="uint8array";break;case"base64":S="string"}try{this._internalType=S,this._outputType=h,this._mimeType=C,i.checkSupport(S),this._worker=g.pipe(new a(S)),g.lock()}catch(E){this._worker=new s("error"),this._worker.error(E)}}p.prototype={accumulate:function(g){return m(this,g)},on:function(g,h){var C=this;return g==="data"?this._worker.on(g,function(S){h.call(C,S.data,S.meta)}):this._worker.on(g,function(){i.delay(h,arguments,C)}),this},resume:function(){return i.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(g){if(i.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new u(this,{objectMode:this._outputType!=="nodebuffer"},g)}},r.exports=p},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(t,r,o){if(o.base64=!0,o.array=!0,o.string=!0,o.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",o.nodebuffer=typeof Buffer<"u",o.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")o.blob=!1;else{var i=new ArrayBuffer(0);try{o.blob=new Blob([i],{type:"application/zip"}).size===0}catch{try{var a=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);a.append(i),o.blob=a.getBlob("application/zip").size===0}catch{o.blob=!1}}}try{o.nodestream=!!t("readable-stream").Readable}catch{o.nodestream=!1}},{"readable-stream":16}],31:[function(t,r,o){for(var i=t("./utils"),a=t("./support"),s=t("./nodejsUtils"),l=t("./stream/GenericWorker"),c=new Array(256),d=0;d<256;d++)c[d]=252<=d?6:248<=d?5:240<=d?4:224<=d?3:192<=d?2:1;c[254]=c[254]=1;function u(){l.call(this,"utf-8 decode"),this.leftOver=null}function m(){l.call(this,"utf-8 encode")}o.utf8encode=function(p){return a.nodebuffer?s.newBufferFrom(p,"utf-8"):(function(g){var h,C,S,E,b,x=g.length,N=0;for(E=0;E<x;E++)(64512&(C=g.charCodeAt(E)))==55296&&E+1<x&&(64512&(S=g.charCodeAt(E+1)))==56320&&(C=65536+(C-55296<<10)+(S-56320),E++),N+=C<128?1:C<2048?2:C<65536?3:4;for(h=a.uint8array?new Uint8Array(N):new Array(N),E=b=0;b<N;E++)(64512&(C=g.charCodeAt(E)))==55296&&E+1<x&&(64512&(S=g.charCodeAt(E+1)))==56320&&(C=65536+(C-55296<<10)+(S-56320),E++),C<128?h[b++]=C:(C<2048?h[b++]=192|C>>>6:(C<65536?h[b++]=224|C>>>12:(h[b++]=240|C>>>18,h[b++]=128|C>>>12&63),h[b++]=128|C>>>6&63),h[b++]=128|63&C);return h})(p)},o.utf8decode=function(p){return a.nodebuffer?i.transformTo("nodebuffer",p).toString("utf-8"):(function(g){var h,C,S,E,b=g.length,x=new Array(2*b);for(h=C=0;h<b;)if((S=g[h++])<128)x[C++]=S;else if(4<(E=c[S]))x[C++]=65533,h+=E-1;else{for(S&=E===2?31:E===3?15:7;1<E&&h<b;)S=S<<6|63&g[h++],E--;1<E?x[C++]=65533:S<65536?x[C++]=S:(S-=65536,x[C++]=55296|S>>10&1023,x[C++]=56320|1023&S)}return x.length!==C&&(x.subarray?x=x.subarray(0,C):x.length=C),i.applyFromCharCode(x)})(p=i.transformTo(a.uint8array?"uint8array":"array",p))},i.inherits(u,l),u.prototype.processChunk=function(p){var g=i.transformTo(a.uint8array?"uint8array":"array",p.data);if(this.leftOver&&this.leftOver.length){if(a.uint8array){var h=g;(g=new Uint8Array(h.length+this.leftOver.length)).set(this.leftOver,0),g.set(h,this.leftOver.length)}else g=this.leftOver.concat(g);this.leftOver=null}var C=(function(E,b){var x;for((b=b||E.length)>E.length&&(b=E.length),x=b-1;0<=x&&(192&E[x])==128;)x--;return x<0||x===0?b:x+c[E[x]]>b?x:b})(g),S=g;C!==g.length&&(a.uint8array?(S=g.subarray(0,C),this.leftOver=g.subarray(C,g.length)):(S=g.slice(0,C),this.leftOver=g.slice(C,g.length))),this.push({data:o.utf8decode(S),meta:p.meta})},u.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:o.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},o.Utf8DecodeWorker=u,i.inherits(m,l),m.prototype.processChunk=function(p){this.push({data:o.utf8encode(p.data),meta:p.meta})},o.Utf8EncodeWorker=m},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(t,r,o){var i=t("./support"),a=t("./base64"),s=t("./nodejsUtils"),l=t("./external");function c(h){return h}function d(h,C){for(var S=0;S<h.length;++S)C[S]=255&h.charCodeAt(S);return C}t("setimmediate"),o.newBlob=function(h,C){o.checkSupport("blob");try{return new Blob([h],{type:C})}catch{try{var S=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return S.append(h),S.getBlob(C)}catch{throw new Error("Bug : can't construct the Blob.")}}};var u={stringifyByChunk:function(h,C,S){var E=[],b=0,x=h.length;if(x<=S)return String.fromCharCode.apply(null,h);for(;b<x;)C==="array"||C==="nodebuffer"?E.push(String.fromCharCode.apply(null,h.slice(b,Math.min(b+S,x)))):E.push(String.fromCharCode.apply(null,h.subarray(b,Math.min(b+S,x)))),b+=S;return E.join("")},stringifyByChar:function(h){for(var C="",S=0;S<h.length;S++)C+=String.fromCharCode(h[S]);return C},applyCanBeUsed:{uint8array:(function(){try{return i.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return i.nodebuffer&&String.fromCharCode.apply(null,s.allocBuffer(1)).length===1}catch{return!1}})()}};function m(h){var C=65536,S=o.getTypeOf(h),E=!0;if(S==="uint8array"?E=u.applyCanBeUsed.uint8array:S==="nodebuffer"&&(E=u.applyCanBeUsed.nodebuffer),E)for(;1<C;)try{return u.stringifyByChunk(h,S,C)}catch{C=Math.floor(C/2)}return u.stringifyByChar(h)}function p(h,C){for(var S=0;S<h.length;S++)C[S]=h[S];return C}o.applyFromCharCode=m;var g={};g.string={string:c,array:function(h){return d(h,new Array(h.length))},arraybuffer:function(h){return g.string.uint8array(h).buffer},uint8array:function(h){return d(h,new Uint8Array(h.length))},nodebuffer:function(h){return d(h,s.allocBuffer(h.length))}},g.array={string:m,array:c,arraybuffer:function(h){return new Uint8Array(h).buffer},uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(h)}},g.arraybuffer={string:function(h){return m(new Uint8Array(h))},array:function(h){return p(new Uint8Array(h),new Array(h.byteLength))},arraybuffer:c,uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(new Uint8Array(h))}},g.uint8array={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return h.buffer},uint8array:c,nodebuffer:function(h){return s.newBufferFrom(h)}},g.nodebuffer={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return g.nodebuffer.uint8array(h).buffer},uint8array:function(h){return p(h,new Uint8Array(h.length))},nodebuffer:c},o.transformTo=function(h,C){if(C=C||"",!h)return C;o.checkSupport(h);var S=o.getTypeOf(C);return g[S][h](C)},o.resolve=function(h){for(var C=h.split("/"),S=[],E=0;E<C.length;E++){var b=C[E];b==="."||b===""&&E!==0&&E!==C.length-1||(b===".."?S.pop():S.push(b))}return S.join("/")},o.getTypeOf=function(h){return typeof h=="string"?"string":Object.prototype.toString.call(h)==="[object Array]"?"array":i.nodebuffer&&s.isBuffer(h)?"nodebuffer":i.uint8array&&h instanceof Uint8Array?"uint8array":i.arraybuffer&&h instanceof ArrayBuffer?"arraybuffer":void 0},o.checkSupport=function(h){if(!i[h.toLowerCase()])throw new Error(h+" is not supported by this platform")},o.MAX_VALUE_16BITS=65535,o.MAX_VALUE_32BITS=-1,o.pretty=function(h){var C,S,E="";for(S=0;S<(h||"").length;S++)E+="\\x"+((C=h.charCodeAt(S))<16?"0":"")+C.toString(16).toUpperCase();return E},o.delay=function(h,C,S){setImmediate(function(){h.apply(S||null,C||[])})},o.inherits=function(h,C){function S(){}S.prototype=C.prototype,h.prototype=new S},o.extend=function(){var h,C,S={};for(h=0;h<arguments.length;h++)for(C in arguments[h])Object.prototype.hasOwnProperty.call(arguments[h],C)&&S[C]===void 0&&(S[C]=arguments[h][C]);return S},o.prepareContent=function(h,C,S,E,b){return l.Promise.resolve(C).then(function(x){return i.blob&&(x instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(x))!==-1)&&typeof FileReader<"u"?new l.Promise(function(N,U){var F=new FileReader;F.onload=function($){N($.target.result)},F.onerror=function($){U($.target.error)},F.readAsArrayBuffer(x)}):x}).then(function(x){var N=o.getTypeOf(x);return N?(N==="arraybuffer"?x=o.transformTo("uint8array",x):N==="string"&&(b?x=a.decode(x):S&&E!==!0&&(x=(function(U){return d(U,i.uint8array?new Uint8Array(U.length):new Array(U.length))})(x))),x):l.Promise.reject(new Error("Can't read the data of '"+h+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(t,r,o){var i=t("./reader/readerFor"),a=t("./utils"),s=t("./signature"),l=t("./zipEntry"),c=t("./support");function d(u){this.files=[],this.loadOptions=u}d.prototype={checkSignature:function(u){if(!this.reader.readAndCheckSignature(u)){this.reader.index-=4;var m=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+a.pretty(m)+", expected "+a.pretty(u)+")")}},isSignature:function(u,m){var p=this.reader.index;this.reader.setIndex(u);var g=this.reader.readString(4)===m;return this.reader.setIndex(p),g},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var u=this.reader.readData(this.zipCommentLength),m=c.uint8array?"uint8array":"array",p=a.transformTo(m,u);this.zipComment=this.loadOptions.decodeFileName(p)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var u,m,p,g=this.zip64EndOfCentralSize-44;0<g;)u=this.reader.readInt(2),m=this.reader.readInt(4),p=this.reader.readData(m),this.zip64ExtensibleData[u]={id:u,length:m,value:p}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var u,m;for(u=0;u<this.files.length;u++)m=this.files[u],this.reader.setIndex(m.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),m.readLocalPart(this.reader),m.handleUTF8(),m.processAttributes()},readCentralDir:function(){var u;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(u=new l({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(u);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var u=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(u<0)throw this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(u);var m=u;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===a.MAX_VALUE_16BITS||this.diskWithCentralDirStart===a.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===a.MAX_VALUE_16BITS||this.centralDirRecords===a.MAX_VALUE_16BITS||this.centralDirSize===a.MAX_VALUE_32BITS||this.centralDirOffset===a.MAX_VALUE_32BITS){if(this.zip64=!0,(u=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(u),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var p=this.centralDirOffset+this.centralDirSize;this.zip64&&(p+=20,p+=12+this.zip64EndOfCentralSize);var g=m-p;if(0<g)this.isSignature(m,s.CENTRAL_FILE_HEADER)||(this.reader.zero=g);else if(g<0)throw new Error("Corrupted zip: missing "+Math.abs(g)+" bytes.")},prepareReader:function(u){this.reader=i(u)},load:function(u){this.prepareReader(u),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},r.exports=d},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(t,r,o){var i=t("./reader/readerFor"),a=t("./utils"),s=t("./compressedObject"),l=t("./crc32"),c=t("./utf8"),d=t("./compressions"),u=t("./support");function m(p,g){this.options=p,this.loadOptions=g}m.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(p){var g,h;if(p.skip(22),this.fileNameLength=p.readInt(2),h=p.readInt(2),this.fileName=p.readData(this.fileNameLength),p.skip(h),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((g=(function(C){for(var S in d)if(Object.prototype.hasOwnProperty.call(d,S)&&d[S].magic===C)return d[S];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+a.pretty(this.compressionMethod)+" unknown (inner file : "+a.transformTo("string",this.fileName)+")");this.decompressed=new s(this.compressedSize,this.uncompressedSize,this.crc32,g,p.readData(this.compressedSize))},readCentralPart:function(p){this.versionMadeBy=p.readInt(2),p.skip(2),this.bitFlag=p.readInt(2),this.compressionMethod=p.readString(2),this.date=p.readDate(),this.crc32=p.readInt(4),this.compressedSize=p.readInt(4),this.uncompressedSize=p.readInt(4);var g=p.readInt(2);if(this.extraFieldsLength=p.readInt(2),this.fileCommentLength=p.readInt(2),this.diskNumberStart=p.readInt(2),this.internalFileAttributes=p.readInt(2),this.externalFileAttributes=p.readInt(4),this.localHeaderOffset=p.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");p.skip(g),this.readExtraFields(p),this.parseZIP64ExtraField(p),this.fileComment=p.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var p=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),p==0&&(this.dosPermissions=63&this.externalFileAttributes),p==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var p=i(this.extraFields[1].value);this.uncompressedSize===a.MAX_VALUE_32BITS&&(this.uncompressedSize=p.readInt(8)),this.compressedSize===a.MAX_VALUE_32BITS&&(this.compressedSize=p.readInt(8)),this.localHeaderOffset===a.MAX_VALUE_32BITS&&(this.localHeaderOffset=p.readInt(8)),this.diskNumberStart===a.MAX_VALUE_32BITS&&(this.diskNumberStart=p.readInt(4))}},readExtraFields:function(p){var g,h,C,S=p.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});p.index+4<S;)g=p.readInt(2),h=p.readInt(2),C=p.readData(h),this.extraFields[g]={id:g,length:h,value:C};p.setIndex(S)},handleUTF8:function(){var p=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=c.utf8decode(this.fileName),this.fileCommentStr=c.utf8decode(this.fileComment);else{var g=this.findExtraFieldUnicodePath();if(g!==null)this.fileNameStr=g;else{var h=a.transformTo(p,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(h)}var C=this.findExtraFieldUnicodeComment();if(C!==null)this.fileCommentStr=C;else{var S=a.transformTo(p,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(S)}}},findExtraFieldUnicodePath:function(){var p=this.extraFields[28789];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileName)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null},findExtraFieldUnicodeComment:function(){var p=this.extraFields[25461];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileComment)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null}},r.exports=m},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(t,r,o){function i(g,h,C){this.name=g,this.dir=C.dir,this.date=C.date,this.comment=C.comment,this.unixPermissions=C.unixPermissions,this.dosPermissions=C.dosPermissions,this._data=h,this._dataBinary=C.binary,this.options={compression:C.compression,compressionOptions:C.compressionOptions}}var a=t("./stream/StreamHelper"),s=t("./stream/DataWorker"),l=t("./utf8"),c=t("./compressedObject"),d=t("./stream/GenericWorker");i.prototype={internalStream:function(g){var h=null,C="string";try{if(!g)throw new Error("No output type specified.");var S=(C=g.toLowerCase())==="string"||C==="text";C!=="binarystring"&&C!=="text"||(C="string"),h=this._decompressWorker();var E=!this._dataBinary;E&&!S&&(h=h.pipe(new l.Utf8EncodeWorker)),!E&&S&&(h=h.pipe(new l.Utf8DecodeWorker))}catch(b){(h=new d("error")).error(b)}return new a(h,C,"")},async:function(g,h){return this.internalStream(g).accumulate(h)},nodeStream:function(g,h){return this.internalStream(g||"nodebuffer").toNodejsStream(h)},_compressWorker:function(g,h){if(this._data instanceof c&&this._data.compression.magic===g.magic)return this._data.getCompressedWorker();var C=this._decompressWorker();return this._dataBinary||(C=C.pipe(new l.Utf8EncodeWorker)),c.createWorkerFrom(C,g,h)},_decompressWorker:function(){return this._data instanceof c?this._data.getContentWorker():this._data instanceof d?this._data:new s(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],m=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},p=0;p<u.length;p++)i.prototype[u[p]]=m;r.exports=i},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(t,r,o){(function(i){var a,s,l=i.MutationObserver||i.WebKitMutationObserver;if(l){var c=0,d=new l(g),u=i.document.createTextNode("");d.observe(u,{characterData:!0}),a=function(){u.data=c=++c%2}}else if(i.setImmediate||i.MessageChannel===void 0)a="document"in i&&"onreadystatechange"in i.document.createElement("script")?function(){var h=i.document.createElement("script");h.onreadystatechange=function(){g(),h.onreadystatechange=null,h.parentNode.removeChild(h),h=null},i.document.documentElement.appendChild(h)}:function(){setTimeout(g,0)};else{var m=new i.MessageChannel;m.port1.onmessage=g,a=function(){m.port2.postMessage(0)}}var p=[];function g(){var h,C;s=!0;for(var S=p.length;S;){for(C=p,p=[],h=-1;++h<S;)C[h]();S=p.length}s=!1}r.exports=function(h){p.push(h)!==1||s||a()}}).call(this,typeof it<"u"?it:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(t,r,o){var i=t("immediate");function a(){}var s={},l=["REJECTED"],c=["FULFILLED"],d=["PENDING"];function u(S){if(typeof S!="function")throw new TypeError("resolver must be a function");this.state=d,this.queue=[],this.outcome=void 0,S!==a&&h(this,S)}function m(S,E,b){this.promise=S,typeof E=="function"&&(this.onFulfilled=E,this.callFulfilled=this.otherCallFulfilled),typeof b=="function"&&(this.onRejected=b,this.callRejected=this.otherCallRejected)}function p(S,E,b){i(function(){var x;try{x=E(b)}catch(N){return s.reject(S,N)}x===S?s.reject(S,new TypeError("Cannot resolve promise with itself")):s.resolve(S,x)})}function g(S){var E=S&&S.then;if(S&&(typeof S=="object"||typeof S=="function")&&typeof E=="function")return function(){E.apply(S,arguments)}}function h(S,E){var b=!1;function x(F){b||(b=!0,s.reject(S,F))}function N(F){b||(b=!0,s.resolve(S,F))}var U=C(function(){E(N,x)});U.status==="error"&&x(U.value)}function C(S,E){var b={};try{b.value=S(E),b.status="success"}catch(x){b.status="error",b.value=x}return b}(r.exports=u).prototype.finally=function(S){if(typeof S!="function")return this;var E=this.constructor;return this.then(function(b){return E.resolve(S()).then(function(){return b})},function(b){return E.resolve(S()).then(function(){throw b})})},u.prototype.catch=function(S){return this.then(null,S)},u.prototype.then=function(S,E){if(typeof S!="function"&&this.state===c||typeof E!="function"&&this.state===l)return this;var b=new this.constructor(a);return this.state!==d?p(b,this.state===c?S:E,this.outcome):this.queue.push(new m(b,S,E)),b},m.prototype.callFulfilled=function(S){s.resolve(this.promise,S)},m.prototype.otherCallFulfilled=function(S){p(this.promise,this.onFulfilled,S)},m.prototype.callRejected=function(S){s.reject(this.promise,S)},m.prototype.otherCallRejected=function(S){p(this.promise,this.onRejected,S)},s.resolve=function(S,E){var b=C(g,E);if(b.status==="error")return s.reject(S,b.value);var x=b.value;if(x)h(S,x);else{S.state=c,S.outcome=E;for(var N=-1,U=S.queue.length;++N<U;)S.queue[N].callFulfilled(E)}return S},s.reject=function(S,E){S.state=l,S.outcome=E;for(var b=-1,x=S.queue.length;++b<x;)S.queue[b].callRejected(E);return S},u.resolve=function(S){return S instanceof this?S:s.resolve(new this(a),S)},u.reject=function(S){var E=new this(a);return s.reject(E,S)},u.all=function(S){var E=this;if(Object.prototype.toString.call(S)!=="[object Array]")return this.reject(new TypeError("must be an array"));var b=S.length,x=!1;if(!b)return this.resolve([]);for(var N=new Array(b),U=0,F=-1,$=new this(a);++F<b;)D(S[F],F);return $;function D(W,J){E.resolve(W).then(function(A){N[J]=A,++U!==b||x||(x=!0,s.resolve($,N))},function(A){x||(x=!0,s.reject($,A))})}},u.race=function(S){var E=this;if(Object.prototype.toString.call(S)!=="[object Array]")return this.reject(new TypeError("must be an array"));var b=S.length,x=!1;if(!b)return this.resolve([]);for(var N=-1,U=new this(a);++N<b;)F=S[N],E.resolve(F).then(function($){x||(x=!0,s.resolve(U,$))},function($){x||(x=!0,s.reject(U,$))});var F;return U}},{immediate:36}],38:[function(t,r,o){var i={};(0,t("./lib/utils/common").assign)(i,t("./lib/deflate"),t("./lib/inflate"),t("./lib/zlib/constants")),r.exports=i},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(t,r,o){var i=t("./zlib/deflate"),a=t("./utils/common"),s=t("./utils/strings"),l=t("./zlib/messages"),c=t("./zlib/zstream"),d=Object.prototype.toString,u=0,m=-1,p=0,g=8;function h(S){if(!(this instanceof h))return new h(S);this.options=a.assign({level:m,method:g,chunkSize:16384,windowBits:15,memLevel:8,strategy:p,to:""},S||{});var E=this.options;E.raw&&0<E.windowBits?E.windowBits=-E.windowBits:E.gzip&&0<E.windowBits&&E.windowBits<16&&(E.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var b=i.deflateInit2(this.strm,E.level,E.method,E.windowBits,E.memLevel,E.strategy);if(b!==u)throw new Error(l[b]);if(E.header&&i.deflateSetHeader(this.strm,E.header),E.dictionary){var x;if(x=typeof E.dictionary=="string"?s.string2buf(E.dictionary):d.call(E.dictionary)==="[object ArrayBuffer]"?new Uint8Array(E.dictionary):E.dictionary,(b=i.deflateSetDictionary(this.strm,x))!==u)throw new Error(l[b]);this._dict_set=!0}}function C(S,E){var b=new h(E);if(b.push(S,!0),b.err)throw b.msg||l[b.err];return b.result}h.prototype.push=function(S,E){var b,x,N=this.strm,U=this.options.chunkSize;if(this.ended)return!1;x=E===~~E?E:E===!0?4:0,typeof S=="string"?N.input=s.string2buf(S):d.call(S)==="[object ArrayBuffer]"?N.input=new Uint8Array(S):N.input=S,N.next_in=0,N.avail_in=N.input.length;do{if(N.avail_out===0&&(N.output=new a.Buf8(U),N.next_out=0,N.avail_out=U),(b=i.deflate(N,x))!==1&&b!==u)return this.onEnd(b),!(this.ended=!0);N.avail_out!==0&&(N.avail_in!==0||x!==4&&x!==2)||(this.options.to==="string"?this.onData(s.buf2binstring(a.shrinkBuf(N.output,N.next_out))):this.onData(a.shrinkBuf(N.output,N.next_out)))}while((0<N.avail_in||N.avail_out===0)&&b!==1);return x===4?(b=i.deflateEnd(this.strm),this.onEnd(b),this.ended=!0,b===u):x!==2||(this.onEnd(u),!(N.avail_out=0))},h.prototype.onData=function(S){this.chunks.push(S)},h.prototype.onEnd=function(S){S===u&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=S,this.msg=this.strm.msg},o.Deflate=h,o.deflate=C,o.deflateRaw=function(S,E){return(E=E||{}).raw=!0,C(S,E)},o.gzip=function(S,E){return(E=E||{}).gzip=!0,C(S,E)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(t,r,o){var i=t("./zlib/inflate"),a=t("./utils/common"),s=t("./utils/strings"),l=t("./zlib/constants"),c=t("./zlib/messages"),d=t("./zlib/zstream"),u=t("./zlib/gzheader"),m=Object.prototype.toString;function p(h){if(!(this instanceof p))return new p(h);this.options=a.assign({chunkSize:16384,windowBits:0,to:""},h||{});var C=this.options;C.raw&&0<=C.windowBits&&C.windowBits<16&&(C.windowBits=-C.windowBits,C.windowBits===0&&(C.windowBits=-15)),!(0<=C.windowBits&&C.windowBits<16)||h&&h.windowBits||(C.windowBits+=32),15<C.windowBits&&C.windowBits<48&&(15&C.windowBits)==0&&(C.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new d,this.strm.avail_out=0;var S=i.inflateInit2(this.strm,C.windowBits);if(S!==l.Z_OK)throw new Error(c[S]);this.header=new u,i.inflateGetHeader(this.strm,this.header)}function g(h,C){var S=new p(C);if(S.push(h,!0),S.err)throw S.msg||c[S.err];return S.result}p.prototype.push=function(h,C){var S,E,b,x,N,U,F=this.strm,$=this.options.chunkSize,D=this.options.dictionary,W=!1;if(this.ended)return!1;E=C===~~C?C:C===!0?l.Z_FINISH:l.Z_NO_FLUSH,typeof h=="string"?F.input=s.binstring2buf(h):m.call(h)==="[object ArrayBuffer]"?F.input=new Uint8Array(h):F.input=h,F.next_in=0,F.avail_in=F.input.length;do{if(F.avail_out===0&&(F.output=new a.Buf8($),F.next_out=0,F.avail_out=$),(S=i.inflate(F,l.Z_NO_FLUSH))===l.Z_NEED_DICT&&D&&(U=typeof D=="string"?s.string2buf(D):m.call(D)==="[object ArrayBuffer]"?new Uint8Array(D):D,S=i.inflateSetDictionary(this.strm,U)),S===l.Z_BUF_ERROR&&W===!0&&(S=l.Z_OK,W=!1),S!==l.Z_STREAM_END&&S!==l.Z_OK)return this.onEnd(S),!(this.ended=!0);F.next_out&&(F.avail_out!==0&&S!==l.Z_STREAM_END&&(F.avail_in!==0||E!==l.Z_FINISH&&E!==l.Z_SYNC_FLUSH)||(this.options.to==="string"?(b=s.utf8border(F.output,F.next_out),x=F.next_out-b,N=s.buf2string(F.output,b),F.next_out=x,F.avail_out=$-x,x&&a.arraySet(F.output,F.output,b,x,0),this.onData(N)):this.onData(a.shrinkBuf(F.output,F.next_out)))),F.avail_in===0&&F.avail_out===0&&(W=!0)}while((0<F.avail_in||F.avail_out===0)&&S!==l.Z_STREAM_END);return S===l.Z_STREAM_END&&(E=l.Z_FINISH),E===l.Z_FINISH?(S=i.inflateEnd(this.strm),this.onEnd(S),this.ended=!0,S===l.Z_OK):E!==l.Z_SYNC_FLUSH||(this.onEnd(l.Z_OK),!(F.avail_out=0))},p.prototype.onData=function(h){this.chunks.push(h)},p.prototype.onEnd=function(h){h===l.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=h,this.msg=this.strm.msg},o.Inflate=p,o.inflate=g,o.inflateRaw=function(h,C){return(C=C||{}).raw=!0,g(h,C)},o.ungzip=g},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(t,r,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";o.assign=function(l){for(var c=Array.prototype.slice.call(arguments,1);c.length;){var d=c.shift();if(d){if(typeof d!="object")throw new TypeError(d+"must be non-object");for(var u in d)d.hasOwnProperty(u)&&(l[u]=d[u])}}return l},o.shrinkBuf=function(l,c){return l.length===c?l:l.subarray?l.subarray(0,c):(l.length=c,l)};var a={arraySet:function(l,c,d,u,m){if(c.subarray&&l.subarray)l.set(c.subarray(d,d+u),m);else for(var p=0;p<u;p++)l[m+p]=c[d+p]},flattenChunks:function(l){var c,d,u,m,p,g;for(c=u=0,d=l.length;c<d;c++)u+=l[c].length;for(g=new Uint8Array(u),c=m=0,d=l.length;c<d;c++)p=l[c],g.set(p,m),m+=p.length;return g}},s={arraySet:function(l,c,d,u,m){for(var p=0;p<u;p++)l[m+p]=c[d+p]},flattenChunks:function(l){return[].concat.apply([],l)}};o.setTyped=function(l){l?(o.Buf8=Uint8Array,o.Buf16=Uint16Array,o.Buf32=Int32Array,o.assign(o,a)):(o.Buf8=Array,o.Buf16=Array,o.Buf32=Array,o.assign(o,s))},o.setTyped(i)},{}],42:[function(t,r,o){var i=t("./common"),a=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch{a=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{s=!1}for(var l=new i.Buf8(256),c=0;c<256;c++)l[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;function d(u,m){if(m<65537&&(u.subarray&&s||!u.subarray&&a))return String.fromCharCode.apply(null,i.shrinkBuf(u,m));for(var p="",g=0;g<m;g++)p+=String.fromCharCode(u[g]);return p}l[254]=l[254]=1,o.string2buf=function(u){var m,p,g,h,C,S=u.length,E=0;for(h=0;h<S;h++)(64512&(p=u.charCodeAt(h)))==55296&&h+1<S&&(64512&(g=u.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),E+=p<128?1:p<2048?2:p<65536?3:4;for(m=new i.Buf8(E),h=C=0;C<E;h++)(64512&(p=u.charCodeAt(h)))==55296&&h+1<S&&(64512&(g=u.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),p<128?m[C++]=p:(p<2048?m[C++]=192|p>>>6:(p<65536?m[C++]=224|p>>>12:(m[C++]=240|p>>>18,m[C++]=128|p>>>12&63),m[C++]=128|p>>>6&63),m[C++]=128|63&p);return m},o.buf2binstring=function(u){return d(u,u.length)},o.binstring2buf=function(u){for(var m=new i.Buf8(u.length),p=0,g=m.length;p<g;p++)m[p]=u.charCodeAt(p);return m},o.buf2string=function(u,m){var p,g,h,C,S=m||u.length,E=new Array(2*S);for(p=g=0;p<S;)if((h=u[p++])<128)E[g++]=h;else if(4<(C=l[h]))E[g++]=65533,p+=C-1;else{for(h&=C===2?31:C===3?15:7;1<C&&p<S;)h=h<<6|63&u[p++],C--;1<C?E[g++]=65533:h<65536?E[g++]=h:(h-=65536,E[g++]=55296|h>>10&1023,E[g++]=56320|1023&h)}return d(E,g)},o.utf8border=function(u,m){var p;for((m=m||u.length)>u.length&&(m=u.length),p=m-1;0<=p&&(192&u[p])==128;)p--;return p<0||p===0?m:p+l[u[p]]>m?p:m}},{"./common":41}],43:[function(t,r,o){r.exports=function(i,a,s,l){for(var c=65535&i|0,d=i>>>16&65535|0,u=0;s!==0;){for(s-=u=2e3<s?2e3:s;d=d+(c=c+a[l++]|0)|0,--u;);c%=65521,d%=65521}return c|d<<16|0}},{}],44:[function(t,r,o){r.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(t,r,o){var i=(function(){for(var a,s=[],l=0;l<256;l++){a=l;for(var c=0;c<8;c++)a=1&a?3988292384^a>>>1:a>>>1;s[l]=a}return s})();r.exports=function(a,s,l,c){var d=i,u=c+l;a^=-1;for(var m=c;m<u;m++)a=a>>>8^d[255&(a^s[m])];return-1^a}},{}],46:[function(t,r,o){var i,a=t("../utils/common"),s=t("./trees"),l=t("./adler32"),c=t("./crc32"),d=t("./messages"),u=0,m=4,p=0,g=-2,h=-1,C=4,S=2,E=8,b=9,x=286,N=30,U=19,F=2*x+1,$=15,D=3,W=258,J=W+D+1,A=42,H=113,_=1,j=2,ae=3,V=4;function re(f,O){return f.msg=d[O],O}function K(f){return(f<<1)-(4<f?9:0)}function ue(f){for(var O=f.length;0<=--O;)f[O]=0}function z(f){var O=f.state,I=O.pending;I>f.avail_out&&(I=f.avail_out),I!==0&&(a.arraySet(f.output,O.pending_buf,O.pending_out,I,f.next_out),f.next_out+=I,O.pending_out+=I,f.total_out+=I,f.avail_out-=I,O.pending-=I,O.pending===0&&(O.pending_out=0))}function k(f,O){s._tr_flush_block(f,0<=f.block_start?f.block_start:-1,f.strstart-f.block_start,O),f.block_start=f.strstart,z(f.strm)}function fe(f,O){f.pending_buf[f.pending++]=O}function oe(f,O){f.pending_buf[f.pending++]=O>>>8&255,f.pending_buf[f.pending++]=255&O}function ne(f,O){var I,v,T=f.max_chain_length,R=f.strstart,M=f.prev_length,L=f.nice_match,w=f.strstart>f.w_size-J?f.strstart-(f.w_size-J):0,B=f.window,q=f.w_mask,Y=f.prev,ee=f.strstart+W,he=B[R+M-1],ce=B[R+M];f.prev_length>=f.good_match&&(T>>=2),L>f.lookahead&&(L=f.lookahead);do if(B[(I=O)+M]===ce&&B[I+M-1]===he&&B[I]===B[R]&&B[++I]===B[R+1]){R+=2,I++;do;while(B[++R]===B[++I]&&B[++R]===B[++I]&&B[++R]===B[++I]&&B[++R]===B[++I]&&B[++R]===B[++I]&&B[++R]===B[++I]&&B[++R]===B[++I]&&B[++R]===B[++I]&&R<ee);if(v=W-(ee-R),R=ee-W,M<v){if(f.match_start=O,L<=(M=v))break;he=B[R+M-1],ce=B[R+M]}}while((O=Y[O&q])>w&&--T!=0);return M<=f.lookahead?M:f.lookahead}function _e(f){var O,I,v,T,R,M,L,w,B,q,Y=f.w_size;do{if(T=f.window_size-f.lookahead-f.strstart,f.strstart>=Y+(Y-J)){for(a.arraySet(f.window,f.window,Y,Y,0),f.match_start-=Y,f.strstart-=Y,f.block_start-=Y,O=I=f.hash_size;v=f.head[--O],f.head[O]=Y<=v?v-Y:0,--I;);for(O=I=Y;v=f.prev[--O],f.prev[O]=Y<=v?v-Y:0,--I;);T+=Y}if(f.strm.avail_in===0)break;if(M=f.strm,L=f.window,w=f.strstart+f.lookahead,B=T,q=void 0,q=M.avail_in,B<q&&(q=B),I=q===0?0:(M.avail_in-=q,a.arraySet(L,M.input,M.next_in,q,w),M.state.wrap===1?M.adler=l(M.adler,L,q,w):M.state.wrap===2&&(M.adler=c(M.adler,L,q,w)),M.next_in+=q,M.total_in+=q,q),f.lookahead+=I,f.lookahead+f.insert>=D)for(R=f.strstart-f.insert,f.ins_h=f.window[R],f.ins_h=(f.ins_h<<f.hash_shift^f.window[R+1])&f.hash_mask;f.insert&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[R+D-1])&f.hash_mask,f.prev[R&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=R,R++,f.insert--,!(f.lookahead+f.insert<D)););}while(f.lookahead<J&&f.strm.avail_in!==0)}function G(f,O){for(var I,v;;){if(f.lookahead<J){if(_e(f),f.lookahead<J&&O===u)return _;if(f.lookahead===0)break}if(I=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),I!==0&&f.strstart-I<=f.w_size-J&&(f.match_length=ne(f,I)),f.match_length>=D)if(v=s._tr_tally(f,f.strstart-f.match_start,f.match_length-D),f.lookahead-=f.match_length,f.match_length<=f.max_lazy_match&&f.lookahead>=D){for(f.match_length--;f.strstart++,f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart,--f.match_length!=0;);f.strstart++}else f.strstart+=f.match_length,f.match_length=0,f.ins_h=f.window[f.strstart],f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+1])&f.hash_mask;else v=s._tr_tally(f,0,f.window[f.strstart]),f.lookahead--,f.strstart++;if(v&&(k(f,!1),f.strm.avail_out===0))return _}return f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(k(f,!0),f.strm.avail_out===0?ae:V):f.last_lit&&(k(f,!1),f.strm.avail_out===0)?_:j}function Q(f,O){for(var I,v,T;;){if(f.lookahead<J){if(_e(f),f.lookahead<J&&O===u)return _;if(f.lookahead===0)break}if(I=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),f.prev_length=f.match_length,f.prev_match=f.match_start,f.match_length=D-1,I!==0&&f.prev_length<f.max_lazy_match&&f.strstart-I<=f.w_size-J&&(f.match_length=ne(f,I),f.match_length<=5&&(f.strategy===1||f.match_length===D&&4096<f.strstart-f.match_start)&&(f.match_length=D-1)),f.prev_length>=D&&f.match_length<=f.prev_length){for(T=f.strstart+f.lookahead-D,v=s._tr_tally(f,f.strstart-1-f.prev_match,f.prev_length-D),f.lookahead-=f.prev_length-1,f.prev_length-=2;++f.strstart<=T&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),--f.prev_length!=0;);if(f.match_available=0,f.match_length=D-1,f.strstart++,v&&(k(f,!1),f.strm.avail_out===0))return _}else if(f.match_available){if((v=s._tr_tally(f,0,f.window[f.strstart-1]))&&k(f,!1),f.strstart++,f.lookahead--,f.strm.avail_out===0)return _}else f.match_available=1,f.strstart++,f.lookahead--}return f.match_available&&(v=s._tr_tally(f,0,f.window[f.strstart-1]),f.match_available=0),f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(k(f,!0),f.strm.avail_out===0?ae:V):f.last_lit&&(k(f,!1),f.strm.avail_out===0)?_:j}function X(f,O,I,v,T){this.good_length=f,this.max_lazy=O,this.nice_length=I,this.max_chain=v,this.func=T}function ie(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=E,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new a.Buf16(2*F),this.dyn_dtree=new a.Buf16(2*(2*N+1)),this.bl_tree=new a.Buf16(2*(2*U+1)),ue(this.dyn_ltree),ue(this.dyn_dtree),ue(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new a.Buf16($+1),this.heap=new a.Buf16(2*x+1),ue(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new a.Buf16(2*x+1),ue(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function pe(f){var O;return f&&f.state?(f.total_in=f.total_out=0,f.data_type=S,(O=f.state).pending=0,O.pending_out=0,O.wrap<0&&(O.wrap=-O.wrap),O.status=O.wrap?A:H,f.adler=O.wrap===2?0:1,O.last_flush=u,s._tr_init(O),p):re(f,g)}function P(f){var O=pe(f);return O===p&&(function(I){I.window_size=2*I.w_size,ue(I.head),I.max_lazy_match=i[I.level].max_lazy,I.good_match=i[I.level].good_length,I.nice_match=i[I.level].nice_length,I.max_chain_length=i[I.level].max_chain,I.strstart=0,I.block_start=0,I.lookahead=0,I.insert=0,I.match_length=I.prev_length=D-1,I.match_available=0,I.ins_h=0})(f.state),O}function y(f,O,I,v,T,R){if(!f)return g;var M=1;if(O===h&&(O=6),v<0?(M=0,v=-v):15<v&&(M=2,v-=16),T<1||b<T||I!==E||v<8||15<v||O<0||9<O||R<0||C<R)return re(f,g);v===8&&(v=9);var L=new ie;return(f.state=L).strm=f,L.wrap=M,L.gzhead=null,L.w_bits=v,L.w_size=1<<L.w_bits,L.w_mask=L.w_size-1,L.hash_bits=T+7,L.hash_size=1<<L.hash_bits,L.hash_mask=L.hash_size-1,L.hash_shift=~~((L.hash_bits+D-1)/D),L.window=new a.Buf8(2*L.w_size),L.head=new a.Buf16(L.hash_size),L.prev=new a.Buf16(L.w_size),L.lit_bufsize=1<<T+6,L.pending_buf_size=4*L.lit_bufsize,L.pending_buf=new a.Buf8(L.pending_buf_size),L.d_buf=1*L.lit_bufsize,L.l_buf=3*L.lit_bufsize,L.level=O,L.strategy=R,L.method=I,P(f)}i=[new X(0,0,0,0,function(f,O){var I=65535;for(I>f.pending_buf_size-5&&(I=f.pending_buf_size-5);;){if(f.lookahead<=1){if(_e(f),f.lookahead===0&&O===u)return _;if(f.lookahead===0)break}f.strstart+=f.lookahead,f.lookahead=0;var v=f.block_start+I;if((f.strstart===0||f.strstart>=v)&&(f.lookahead=f.strstart-v,f.strstart=v,k(f,!1),f.strm.avail_out===0)||f.strstart-f.block_start>=f.w_size-J&&(k(f,!1),f.strm.avail_out===0))return _}return f.insert=0,O===m?(k(f,!0),f.strm.avail_out===0?ae:V):(f.strstart>f.block_start&&(k(f,!1),f.strm.avail_out),_)}),new X(4,4,8,4,G),new X(4,5,16,8,G),new X(4,6,32,32,G),new X(4,4,16,16,Q),new X(8,16,32,32,Q),new X(8,16,128,128,Q),new X(8,32,128,256,Q),new X(32,128,258,1024,Q),new X(32,258,258,4096,Q)],o.deflateInit=function(f,O){return y(f,O,E,15,8,0)},o.deflateInit2=y,o.deflateReset=P,o.deflateResetKeep=pe,o.deflateSetHeader=function(f,O){return f&&f.state?f.state.wrap!==2?g:(f.state.gzhead=O,p):g},o.deflate=function(f,O){var I,v,T,R;if(!f||!f.state||5<O||O<0)return f?re(f,g):g;if(v=f.state,!f.output||!f.input&&f.avail_in!==0||v.status===666&&O!==m)return re(f,f.avail_out===0?-5:g);if(v.strm=f,I=v.last_flush,v.last_flush=O,v.status===A)if(v.wrap===2)f.adler=0,fe(v,31),fe(v,139),fe(v,8),v.gzhead?(fe(v,(v.gzhead.text?1:0)+(v.gzhead.hcrc?2:0)+(v.gzhead.extra?4:0)+(v.gzhead.name?8:0)+(v.gzhead.comment?16:0)),fe(v,255&v.gzhead.time),fe(v,v.gzhead.time>>8&255),fe(v,v.gzhead.time>>16&255),fe(v,v.gzhead.time>>24&255),fe(v,v.level===9?2:2<=v.strategy||v.level<2?4:0),fe(v,255&v.gzhead.os),v.gzhead.extra&&v.gzhead.extra.length&&(fe(v,255&v.gzhead.extra.length),fe(v,v.gzhead.extra.length>>8&255)),v.gzhead.hcrc&&(f.adler=c(f.adler,v.pending_buf,v.pending,0)),v.gzindex=0,v.status=69):(fe(v,0),fe(v,0),fe(v,0),fe(v,0),fe(v,0),fe(v,v.level===9?2:2<=v.strategy||v.level<2?4:0),fe(v,3),v.status=H);else{var M=E+(v.w_bits-8<<4)<<8;M|=(2<=v.strategy||v.level<2?0:v.level<6?1:v.level===6?2:3)<<6,v.strstart!==0&&(M|=32),M+=31-M%31,v.status=H,oe(v,M),v.strstart!==0&&(oe(v,f.adler>>>16),oe(v,65535&f.adler)),f.adler=1}if(v.status===69)if(v.gzhead.extra){for(T=v.pending;v.gzindex<(65535&v.gzhead.extra.length)&&(v.pending!==v.pending_buf_size||(v.gzhead.hcrc&&v.pending>T&&(f.adler=c(f.adler,v.pending_buf,v.pending-T,T)),z(f),T=v.pending,v.pending!==v.pending_buf_size));)fe(v,255&v.gzhead.extra[v.gzindex]),v.gzindex++;v.gzhead.hcrc&&v.pending>T&&(f.adler=c(f.adler,v.pending_buf,v.pending-T,T)),v.gzindex===v.gzhead.extra.length&&(v.gzindex=0,v.status=73)}else v.status=73;if(v.status===73)if(v.gzhead.name){T=v.pending;do{if(v.pending===v.pending_buf_size&&(v.gzhead.hcrc&&v.pending>T&&(f.adler=c(f.adler,v.pending_buf,v.pending-T,T)),z(f),T=v.pending,v.pending===v.pending_buf_size)){R=1;break}R=v.gzindex<v.gzhead.name.length?255&v.gzhead.name.charCodeAt(v.gzindex++):0,fe(v,R)}while(R!==0);v.gzhead.hcrc&&v.pending>T&&(f.adler=c(f.adler,v.pending_buf,v.pending-T,T)),R===0&&(v.gzindex=0,v.status=91)}else v.status=91;if(v.status===91)if(v.gzhead.comment){T=v.pending;do{if(v.pending===v.pending_buf_size&&(v.gzhead.hcrc&&v.pending>T&&(f.adler=c(f.adler,v.pending_buf,v.pending-T,T)),z(f),T=v.pending,v.pending===v.pending_buf_size)){R=1;break}R=v.gzindex<v.gzhead.comment.length?255&v.gzhead.comment.charCodeAt(v.gzindex++):0,fe(v,R)}while(R!==0);v.gzhead.hcrc&&v.pending>T&&(f.adler=c(f.adler,v.pending_buf,v.pending-T,T)),R===0&&(v.status=103)}else v.status=103;if(v.status===103&&(v.gzhead.hcrc?(v.pending+2>v.pending_buf_size&&z(f),v.pending+2<=v.pending_buf_size&&(fe(v,255&f.adler),fe(v,f.adler>>8&255),f.adler=0,v.status=H)):v.status=H),v.pending!==0){if(z(f),f.avail_out===0)return v.last_flush=-1,p}else if(f.avail_in===0&&K(O)<=K(I)&&O!==m)return re(f,-5);if(v.status===666&&f.avail_in!==0)return re(f,-5);if(f.avail_in!==0||v.lookahead!==0||O!==u&&v.status!==666){var L=v.strategy===2?(function(w,B){for(var q;;){if(w.lookahead===0&&(_e(w),w.lookahead===0)){if(B===u)return _;break}if(w.match_length=0,q=s._tr_tally(w,0,w.window[w.strstart]),w.lookahead--,w.strstart++,q&&(k(w,!1),w.strm.avail_out===0))return _}return w.insert=0,B===m?(k(w,!0),w.strm.avail_out===0?ae:V):w.last_lit&&(k(w,!1),w.strm.avail_out===0)?_:j})(v,O):v.strategy===3?(function(w,B){for(var q,Y,ee,he,ce=w.window;;){if(w.lookahead<=W){if(_e(w),w.lookahead<=W&&B===u)return _;if(w.lookahead===0)break}if(w.match_length=0,w.lookahead>=D&&0<w.strstart&&(Y=ce[ee=w.strstart-1])===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]){he=w.strstart+W;do;while(Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&ee<he);w.match_length=W-(he-ee),w.match_length>w.lookahead&&(w.match_length=w.lookahead)}if(w.match_length>=D?(q=s._tr_tally(w,1,w.match_length-D),w.lookahead-=w.match_length,w.strstart+=w.match_length,w.match_length=0):(q=s._tr_tally(w,0,w.window[w.strstart]),w.lookahead--,w.strstart++),q&&(k(w,!1),w.strm.avail_out===0))return _}return w.insert=0,B===m?(k(w,!0),w.strm.avail_out===0?ae:V):w.last_lit&&(k(w,!1),w.strm.avail_out===0)?_:j})(v,O):i[v.level].func(v,O);if(L!==ae&&L!==V||(v.status=666),L===_||L===ae)return f.avail_out===0&&(v.last_flush=-1),p;if(L===j&&(O===1?s._tr_align(v):O!==5&&(s._tr_stored_block(v,0,0,!1),O===3&&(ue(v.head),v.lookahead===0&&(v.strstart=0,v.block_start=0,v.insert=0))),z(f),f.avail_out===0))return v.last_flush=-1,p}return O!==m?p:v.wrap<=0?1:(v.wrap===2?(fe(v,255&f.adler),fe(v,f.adler>>8&255),fe(v,f.adler>>16&255),fe(v,f.adler>>24&255),fe(v,255&f.total_in),fe(v,f.total_in>>8&255),fe(v,f.total_in>>16&255),fe(v,f.total_in>>24&255)):(oe(v,f.adler>>>16),oe(v,65535&f.adler)),z(f),0<v.wrap&&(v.wrap=-v.wrap),v.pending!==0?p:1)},o.deflateEnd=function(f){var O;return f&&f.state?(O=f.state.status)!==A&&O!==69&&O!==73&&O!==91&&O!==103&&O!==H&&O!==666?re(f,g):(f.state=null,O===H?re(f,-3):p):g},o.deflateSetDictionary=function(f,O){var I,v,T,R,M,L,w,B,q=O.length;if(!f||!f.state||(R=(I=f.state).wrap)===2||R===1&&I.status!==A||I.lookahead)return g;for(R===1&&(f.adler=l(f.adler,O,q,0)),I.wrap=0,q>=I.w_size&&(R===0&&(ue(I.head),I.strstart=0,I.block_start=0,I.insert=0),B=new a.Buf8(I.w_size),a.arraySet(B,O,q-I.w_size,I.w_size,0),O=B,q=I.w_size),M=f.avail_in,L=f.next_in,w=f.input,f.avail_in=q,f.next_in=0,f.input=O,_e(I);I.lookahead>=D;){for(v=I.strstart,T=I.lookahead-(D-1);I.ins_h=(I.ins_h<<I.hash_shift^I.window[v+D-1])&I.hash_mask,I.prev[v&I.w_mask]=I.head[I.ins_h],I.head[I.ins_h]=v,v++,--T;);I.strstart=v,I.lookahead=D-1,_e(I)}return I.strstart+=I.lookahead,I.block_start=I.strstart,I.insert=I.lookahead,I.lookahead=0,I.match_length=I.prev_length=D-1,I.match_available=0,f.next_in=L,f.input=w,f.avail_in=M,I.wrap=R,p},o.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(t,r,o){r.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(t,r,o){r.exports=function(i,a){var s,l,c,d,u,m,p,g,h,C,S,E,b,x,N,U,F,$,D,W,J,A,H,_,j;s=i.state,l=i.next_in,_=i.input,c=l+(i.avail_in-5),d=i.next_out,j=i.output,u=d-(a-i.avail_out),m=d+(i.avail_out-257),p=s.dmax,g=s.wsize,h=s.whave,C=s.wnext,S=s.window,E=s.hold,b=s.bits,x=s.lencode,N=s.distcode,U=(1<<s.lenbits)-1,F=(1<<s.distbits)-1;e:do{b<15&&(E+=_[l++]<<b,b+=8,E+=_[l++]<<b,b+=8),$=x[E&U];n:for(;;){if(E>>>=D=$>>>24,b-=D,(D=$>>>16&255)===0)j[d++]=65535&$;else{if(!(16&D)){if((64&D)==0){$=x[(65535&$)+(E&(1<<D)-1)];continue n}if(32&D){s.mode=12;break e}i.msg="invalid literal/length code",s.mode=30;break e}W=65535&$,(D&=15)&&(b<D&&(E+=_[l++]<<b,b+=8),W+=E&(1<<D)-1,E>>>=D,b-=D),b<15&&(E+=_[l++]<<b,b+=8,E+=_[l++]<<b,b+=8),$=N[E&F];t:for(;;){if(E>>>=D=$>>>24,b-=D,!(16&(D=$>>>16&255))){if((64&D)==0){$=N[(65535&$)+(E&(1<<D)-1)];continue t}i.msg="invalid distance code",s.mode=30;break e}if(J=65535&$,b<(D&=15)&&(E+=_[l++]<<b,(b+=8)<D&&(E+=_[l++]<<b,b+=8)),p<(J+=E&(1<<D)-1)){i.msg="invalid distance too far back",s.mode=30;break e}if(E>>>=D,b-=D,(D=d-u)<J){if(h<(D=J-D)&&s.sane){i.msg="invalid distance too far back",s.mode=30;break e}if(H=S,(A=0)===C){if(A+=g-D,D<W){for(W-=D;j[d++]=S[A++],--D;);A=d-J,H=j}}else if(C<D){if(A+=g+C-D,(D-=C)<W){for(W-=D;j[d++]=S[A++],--D;);if(A=0,C<W){for(W-=D=C;j[d++]=S[A++],--D;);A=d-J,H=j}}}else if(A+=C-D,D<W){for(W-=D;j[d++]=S[A++],--D;);A=d-J,H=j}for(;2<W;)j[d++]=H[A++],j[d++]=H[A++],j[d++]=H[A++],W-=3;W&&(j[d++]=H[A++],1<W&&(j[d++]=H[A++]))}else{for(A=d-J;j[d++]=j[A++],j[d++]=j[A++],j[d++]=j[A++],2<(W-=3););W&&(j[d++]=j[A++],1<W&&(j[d++]=j[A++]))}break}}break}}while(l<c&&d<m);l-=W=b>>3,E&=(1<<(b-=W<<3))-1,i.next_in=l,i.next_out=d,i.avail_in=l<c?c-l+5:5-(l-c),i.avail_out=d<m?m-d+257:257-(d-m),s.hold=E,s.bits=b}},{}],49:[function(t,r,o){var i=t("../utils/common"),a=t("./adler32"),s=t("./crc32"),l=t("./inffast"),c=t("./inftrees"),d=1,u=2,m=0,p=-2,g=1,h=852,C=592;function S(A){return(A>>>24&255)+(A>>>8&65280)+((65280&A)<<8)+((255&A)<<24)}function E(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new i.Buf16(320),this.work=new i.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function b(A){var H;return A&&A.state?(H=A.state,A.total_in=A.total_out=H.total=0,A.msg="",H.wrap&&(A.adler=1&H.wrap),H.mode=g,H.last=0,H.havedict=0,H.dmax=32768,H.head=null,H.hold=0,H.bits=0,H.lencode=H.lendyn=new i.Buf32(h),H.distcode=H.distdyn=new i.Buf32(C),H.sane=1,H.back=-1,m):p}function x(A){var H;return A&&A.state?((H=A.state).wsize=0,H.whave=0,H.wnext=0,b(A)):p}function N(A,H){var _,j;return A&&A.state?(j=A.state,H<0?(_=0,H=-H):(_=1+(H>>4),H<48&&(H&=15)),H&&(H<8||15<H)?p:(j.window!==null&&j.wbits!==H&&(j.window=null),j.wrap=_,j.wbits=H,x(A))):p}function U(A,H){var _,j;return A?(j=new E,(A.state=j).window=null,(_=N(A,H))!==m&&(A.state=null),_):p}var F,$,D=!0;function W(A){if(D){var H;for(F=new i.Buf32(512),$=new i.Buf32(32),H=0;H<144;)A.lens[H++]=8;for(;H<256;)A.lens[H++]=9;for(;H<280;)A.lens[H++]=7;for(;H<288;)A.lens[H++]=8;for(c(d,A.lens,0,288,F,0,A.work,{bits:9}),H=0;H<32;)A.lens[H++]=5;c(u,A.lens,0,32,$,0,A.work,{bits:5}),D=!1}A.lencode=F,A.lenbits=9,A.distcode=$,A.distbits=5}function J(A,H,_,j){var ae,V=A.state;return V.window===null&&(V.wsize=1<<V.wbits,V.wnext=0,V.whave=0,V.window=new i.Buf8(V.wsize)),j>=V.wsize?(i.arraySet(V.window,H,_-V.wsize,V.wsize,0),V.wnext=0,V.whave=V.wsize):(j<(ae=V.wsize-V.wnext)&&(ae=j),i.arraySet(V.window,H,_-j,ae,V.wnext),(j-=ae)?(i.arraySet(V.window,H,_-j,j,0),V.wnext=j,V.whave=V.wsize):(V.wnext+=ae,V.wnext===V.wsize&&(V.wnext=0),V.whave<V.wsize&&(V.whave+=ae))),0}o.inflateReset=x,o.inflateReset2=N,o.inflateResetKeep=b,o.inflateInit=function(A){return U(A,15)},o.inflateInit2=U,o.inflate=function(A,H){var _,j,ae,V,re,K,ue,z,k,fe,oe,ne,_e,G,Q,X,ie,pe,P,y,f,O,I,v,T=0,R=new i.Buf8(4),M=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!A||!A.state||!A.output||!A.input&&A.avail_in!==0)return p;(_=A.state).mode===12&&(_.mode=13),re=A.next_out,ae=A.output,ue=A.avail_out,V=A.next_in,j=A.input,K=A.avail_in,z=_.hold,k=_.bits,fe=K,oe=ue,O=m;e:for(;;)switch(_.mode){case g:if(_.wrap===0){_.mode=13;break}for(;k<16;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if(2&_.wrap&&z===35615){R[_.check=0]=255&z,R[1]=z>>>8&255,_.check=s(_.check,R,2,0),k=z=0,_.mode=2;break}if(_.flags=0,_.head&&(_.head.done=!1),!(1&_.wrap)||(((255&z)<<8)+(z>>8))%31){A.msg="incorrect header check",_.mode=30;break}if((15&z)!=8){A.msg="unknown compression method",_.mode=30;break}if(k-=4,f=8+(15&(z>>>=4)),_.wbits===0)_.wbits=f;else if(f>_.wbits){A.msg="invalid window size",_.mode=30;break}_.dmax=1<<f,A.adler=_.check=1,_.mode=512&z?10:12,k=z=0;break;case 2:for(;k<16;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if(_.flags=z,(255&_.flags)!=8){A.msg="unknown compression method",_.mode=30;break}if(57344&_.flags){A.msg="unknown header flags set",_.mode=30;break}_.head&&(_.head.text=z>>8&1),512&_.flags&&(R[0]=255&z,R[1]=z>>>8&255,_.check=s(_.check,R,2,0)),k=z=0,_.mode=3;case 3:for(;k<32;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}_.head&&(_.head.time=z),512&_.flags&&(R[0]=255&z,R[1]=z>>>8&255,R[2]=z>>>16&255,R[3]=z>>>24&255,_.check=s(_.check,R,4,0)),k=z=0,_.mode=4;case 4:for(;k<16;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}_.head&&(_.head.xflags=255&z,_.head.os=z>>8),512&_.flags&&(R[0]=255&z,R[1]=z>>>8&255,_.check=s(_.check,R,2,0)),k=z=0,_.mode=5;case 5:if(1024&_.flags){for(;k<16;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}_.length=z,_.head&&(_.head.extra_len=z),512&_.flags&&(R[0]=255&z,R[1]=z>>>8&255,_.check=s(_.check,R,2,0)),k=z=0}else _.head&&(_.head.extra=null);_.mode=6;case 6:if(1024&_.flags&&(K<(ne=_.length)&&(ne=K),ne&&(_.head&&(f=_.head.extra_len-_.length,_.head.extra||(_.head.extra=new Array(_.head.extra_len)),i.arraySet(_.head.extra,j,V,ne,f)),512&_.flags&&(_.check=s(_.check,j,ne,V)),K-=ne,V+=ne,_.length-=ne),_.length))break e;_.length=0,_.mode=7;case 7:if(2048&_.flags){if(K===0)break e;for(ne=0;f=j[V+ne++],_.head&&f&&_.length<65536&&(_.head.name+=String.fromCharCode(f)),f&&ne<K;);if(512&_.flags&&(_.check=s(_.check,j,ne,V)),K-=ne,V+=ne,f)break e}else _.head&&(_.head.name=null);_.length=0,_.mode=8;case 8:if(4096&_.flags){if(K===0)break e;for(ne=0;f=j[V+ne++],_.head&&f&&_.length<65536&&(_.head.comment+=String.fromCharCode(f)),f&&ne<K;);if(512&_.flags&&(_.check=s(_.check,j,ne,V)),K-=ne,V+=ne,f)break e}else _.head&&(_.head.comment=null);_.mode=9;case 9:if(512&_.flags){for(;k<16;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if(z!==(65535&_.check)){A.msg="header crc mismatch",_.mode=30;break}k=z=0}_.head&&(_.head.hcrc=_.flags>>9&1,_.head.done=!0),A.adler=_.check=0,_.mode=12;break;case 10:for(;k<32;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}A.adler=_.check=S(z),k=z=0,_.mode=11;case 11:if(_.havedict===0)return A.next_out=re,A.avail_out=ue,A.next_in=V,A.avail_in=K,_.hold=z,_.bits=k,2;A.adler=_.check=1,_.mode=12;case 12:if(H===5||H===6)break e;case 13:if(_.last){z>>>=7&k,k-=7&k,_.mode=27;break}for(;k<3;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}switch(_.last=1&z,k-=1,3&(z>>>=1)){case 0:_.mode=14;break;case 1:if(W(_),_.mode=20,H!==6)break;z>>>=2,k-=2;break e;case 2:_.mode=17;break;case 3:A.msg="invalid block type",_.mode=30}z>>>=2,k-=2;break;case 14:for(z>>>=7&k,k-=7&k;k<32;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if((65535&z)!=(z>>>16^65535)){A.msg="invalid stored block lengths",_.mode=30;break}if(_.length=65535&z,k=z=0,_.mode=15,H===6)break e;case 15:_.mode=16;case 16:if(ne=_.length){if(K<ne&&(ne=K),ue<ne&&(ne=ue),ne===0)break e;i.arraySet(ae,j,V,ne,re),K-=ne,V+=ne,ue-=ne,re+=ne,_.length-=ne;break}_.mode=12;break;case 17:for(;k<14;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if(_.nlen=257+(31&z),z>>>=5,k-=5,_.ndist=1+(31&z),z>>>=5,k-=5,_.ncode=4+(15&z),z>>>=4,k-=4,286<_.nlen||30<_.ndist){A.msg="too many length or distance symbols",_.mode=30;break}_.have=0,_.mode=18;case 18:for(;_.have<_.ncode;){for(;k<3;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}_.lens[M[_.have++]]=7&z,z>>>=3,k-=3}for(;_.have<19;)_.lens[M[_.have++]]=0;if(_.lencode=_.lendyn,_.lenbits=7,I={bits:_.lenbits},O=c(0,_.lens,0,19,_.lencode,0,_.work,I),_.lenbits=I.bits,O){A.msg="invalid code lengths set",_.mode=30;break}_.have=0,_.mode=19;case 19:for(;_.have<_.nlen+_.ndist;){for(;X=(T=_.lencode[z&(1<<_.lenbits)-1])>>>16&255,ie=65535&T,!((Q=T>>>24)<=k);){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if(ie<16)z>>>=Q,k-=Q,_.lens[_.have++]=ie;else{if(ie===16){for(v=Q+2;k<v;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if(z>>>=Q,k-=Q,_.have===0){A.msg="invalid bit length repeat",_.mode=30;break}f=_.lens[_.have-1],ne=3+(3&z),z>>>=2,k-=2}else if(ie===17){for(v=Q+3;k<v;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}k-=Q,f=0,ne=3+(7&(z>>>=Q)),z>>>=3,k-=3}else{for(v=Q+7;k<v;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}k-=Q,f=0,ne=11+(127&(z>>>=Q)),z>>>=7,k-=7}if(_.have+ne>_.nlen+_.ndist){A.msg="invalid bit length repeat",_.mode=30;break}for(;ne--;)_.lens[_.have++]=f}}if(_.mode===30)break;if(_.lens[256]===0){A.msg="invalid code -- missing end-of-block",_.mode=30;break}if(_.lenbits=9,I={bits:_.lenbits},O=c(d,_.lens,0,_.nlen,_.lencode,0,_.work,I),_.lenbits=I.bits,O){A.msg="invalid literal/lengths set",_.mode=30;break}if(_.distbits=6,_.distcode=_.distdyn,I={bits:_.distbits},O=c(u,_.lens,_.nlen,_.ndist,_.distcode,0,_.work,I),_.distbits=I.bits,O){A.msg="invalid distances set",_.mode=30;break}if(_.mode=20,H===6)break e;case 20:_.mode=21;case 21:if(6<=K&&258<=ue){A.next_out=re,A.avail_out=ue,A.next_in=V,A.avail_in=K,_.hold=z,_.bits=k,l(A,oe),re=A.next_out,ae=A.output,ue=A.avail_out,V=A.next_in,j=A.input,K=A.avail_in,z=_.hold,k=_.bits,_.mode===12&&(_.back=-1);break}for(_.back=0;X=(T=_.lencode[z&(1<<_.lenbits)-1])>>>16&255,ie=65535&T,!((Q=T>>>24)<=k);){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if(X&&(240&X)==0){for(pe=Q,P=X,y=ie;X=(T=_.lencode[y+((z&(1<<pe+P)-1)>>pe)])>>>16&255,ie=65535&T,!(pe+(Q=T>>>24)<=k);){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}z>>>=pe,k-=pe,_.back+=pe}if(z>>>=Q,k-=Q,_.back+=Q,_.length=ie,X===0){_.mode=26;break}if(32&X){_.back=-1,_.mode=12;break}if(64&X){A.msg="invalid literal/length code",_.mode=30;break}_.extra=15&X,_.mode=22;case 22:if(_.extra){for(v=_.extra;k<v;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}_.length+=z&(1<<_.extra)-1,z>>>=_.extra,k-=_.extra,_.back+=_.extra}_.was=_.length,_.mode=23;case 23:for(;X=(T=_.distcode[z&(1<<_.distbits)-1])>>>16&255,ie=65535&T,!((Q=T>>>24)<=k);){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if((240&X)==0){for(pe=Q,P=X,y=ie;X=(T=_.distcode[y+((z&(1<<pe+P)-1)>>pe)])>>>16&255,ie=65535&T,!(pe+(Q=T>>>24)<=k);){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}z>>>=pe,k-=pe,_.back+=pe}if(z>>>=Q,k-=Q,_.back+=Q,64&X){A.msg="invalid distance code",_.mode=30;break}_.offset=ie,_.extra=15&X,_.mode=24;case 24:if(_.extra){for(v=_.extra;k<v;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}_.offset+=z&(1<<_.extra)-1,z>>>=_.extra,k-=_.extra,_.back+=_.extra}if(_.offset>_.dmax){A.msg="invalid distance too far back",_.mode=30;break}_.mode=25;case 25:if(ue===0)break e;if(ne=oe-ue,_.offset>ne){if((ne=_.offset-ne)>_.whave&&_.sane){A.msg="invalid distance too far back",_.mode=30;break}_e=ne>_.wnext?(ne-=_.wnext,_.wsize-ne):_.wnext-ne,ne>_.length&&(ne=_.length),G=_.window}else G=ae,_e=re-_.offset,ne=_.length;for(ue<ne&&(ne=ue),ue-=ne,_.length-=ne;ae[re++]=G[_e++],--ne;);_.length===0&&(_.mode=21);break;case 26:if(ue===0)break e;ae[re++]=_.length,ue--,_.mode=21;break;case 27:if(_.wrap){for(;k<32;){if(K===0)break e;K--,z|=j[V++]<<k,k+=8}if(oe-=ue,A.total_out+=oe,_.total+=oe,oe&&(A.adler=_.check=_.flags?s(_.check,ae,oe,re-oe):a(_.check,ae,oe,re-oe)),oe=ue,(_.flags?z:S(z))!==_.check){A.msg="incorrect data check",_.mode=30;break}k=z=0}_.mode=28;case 28:if(_.wrap&&_.flags){for(;k<32;){if(K===0)break e;K--,z+=j[V++]<<k,k+=8}if(z!==(4294967295&_.total)){A.msg="incorrect length check",_.mode=30;break}k=z=0}_.mode=29;case 29:O=1;break e;case 30:O=-3;break e;case 31:return-4;case 32:default:return p}return A.next_out=re,A.avail_out=ue,A.next_in=V,A.avail_in=K,_.hold=z,_.bits=k,(_.wsize||oe!==A.avail_out&&_.mode<30&&(_.mode<27||H!==4))&&J(A,A.output,A.next_out,oe-A.avail_out)?(_.mode=31,-4):(fe-=A.avail_in,oe-=A.avail_out,A.total_in+=fe,A.total_out+=oe,_.total+=oe,_.wrap&&oe&&(A.adler=_.check=_.flags?s(_.check,ae,oe,A.next_out-oe):a(_.check,ae,oe,A.next_out-oe)),A.data_type=_.bits+(_.last?64:0)+(_.mode===12?128:0)+(_.mode===20||_.mode===15?256:0),(fe==0&&oe===0||H===4)&&O===m&&(O=-5),O)},o.inflateEnd=function(A){if(!A||!A.state)return p;var H=A.state;return H.window&&(H.window=null),A.state=null,m},o.inflateGetHeader=function(A,H){var _;return A&&A.state?(2&(_=A.state).wrap)==0?p:((_.head=H).done=!1,m):p},o.inflateSetDictionary=function(A,H){var _,j=H.length;return A&&A.state?(_=A.state).wrap!==0&&_.mode!==11?p:_.mode===11&&a(1,H,j,0)!==_.check?-3:J(A,H,j,j)?(_.mode=31,-4):(_.havedict=1,m):p},o.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(t,r,o){var i=t("../utils/common"),a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],s=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],l=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],c=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];r.exports=function(d,u,m,p,g,h,C,S){var E,b,x,N,U,F,$,D,W,J=S.bits,A=0,H=0,_=0,j=0,ae=0,V=0,re=0,K=0,ue=0,z=0,k=null,fe=0,oe=new i.Buf16(16),ne=new i.Buf16(16),_e=null,G=0;for(A=0;A<=15;A++)oe[A]=0;for(H=0;H<p;H++)oe[u[m+H]]++;for(ae=J,j=15;1<=j&&oe[j]===0;j--);if(j<ae&&(ae=j),j===0)return g[h++]=20971520,g[h++]=20971520,S.bits=1,0;for(_=1;_<j&&oe[_]===0;_++);for(ae<_&&(ae=_),A=K=1;A<=15;A++)if(K<<=1,(K-=oe[A])<0)return-1;if(0<K&&(d===0||j!==1))return-1;for(ne[1]=0,A=1;A<15;A++)ne[A+1]=ne[A]+oe[A];for(H=0;H<p;H++)u[m+H]!==0&&(C[ne[u[m+H]]++]=H);if(F=d===0?(k=_e=C,19):d===1?(k=a,fe-=257,_e=s,G-=257,256):(k=l,_e=c,-1),A=_,U=h,re=H=z=0,x=-1,N=(ue=1<<(V=ae))-1,d===1&&852<ue||d===2&&592<ue)return 1;for(;;){for($=A-re,W=C[H]<F?(D=0,C[H]):C[H]>F?(D=_e[G+C[H]],k[fe+C[H]]):(D=96,0),E=1<<A-re,_=b=1<<V;g[U+(z>>re)+(b-=E)]=$<<24|D<<16|W|0,b!==0;);for(E=1<<A-1;z&E;)E>>=1;if(E!==0?(z&=E-1,z+=E):z=0,H++,--oe[A]==0){if(A===j)break;A=u[m+C[H]]}if(ae<A&&(z&N)!==x){for(re===0&&(re=ae),U+=_,K=1<<(V=A-re);V+re<j&&!((K-=oe[V+re])<=0);)V++,K<<=1;if(ue+=1<<V,d===1&&852<ue||d===2&&592<ue)return 1;g[x=z&N]=ae<<24|V<<16|U-h|0}}return z!==0&&(g[U+z]=A-re<<24|64<<16|0),S.bits=ae,0}},{"../utils/common":41}],51:[function(t,r,o){r.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(t,r,o){var i=t("../utils/common"),a=0,s=1;function l(T){for(var R=T.length;0<=--R;)T[R]=0}var c=0,d=29,u=256,m=u+1+d,p=30,g=19,h=2*m+1,C=15,S=16,E=7,b=256,x=16,N=17,U=18,F=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],$=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],D=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],W=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],J=new Array(2*(m+2));l(J);var A=new Array(2*p);l(A);var H=new Array(512);l(H);var _=new Array(256);l(_);var j=new Array(d);l(j);var ae,V,re,K=new Array(p);function ue(T,R,M,L,w){this.static_tree=T,this.extra_bits=R,this.extra_base=M,this.elems=L,this.max_length=w,this.has_stree=T&&T.length}function z(T,R){this.dyn_tree=T,this.max_code=0,this.stat_desc=R}function k(T){return T<256?H[T]:H[256+(T>>>7)]}function fe(T,R){T.pending_buf[T.pending++]=255&R,T.pending_buf[T.pending++]=R>>>8&255}function oe(T,R,M){T.bi_valid>S-M?(T.bi_buf|=R<<T.bi_valid&65535,fe(T,T.bi_buf),T.bi_buf=R>>S-T.bi_valid,T.bi_valid+=M-S):(T.bi_buf|=R<<T.bi_valid&65535,T.bi_valid+=M)}function ne(T,R,M){oe(T,M[2*R],M[2*R+1])}function _e(T,R){for(var M=0;M|=1&T,T>>>=1,M<<=1,0<--R;);return M>>>1}function G(T,R,M){var L,w,B=new Array(C+1),q=0;for(L=1;L<=C;L++)B[L]=q=q+M[L-1]<<1;for(w=0;w<=R;w++){var Y=T[2*w+1];Y!==0&&(T[2*w]=_e(B[Y]++,Y))}}function Q(T){var R;for(R=0;R<m;R++)T.dyn_ltree[2*R]=0;for(R=0;R<p;R++)T.dyn_dtree[2*R]=0;for(R=0;R<g;R++)T.bl_tree[2*R]=0;T.dyn_ltree[2*b]=1,T.opt_len=T.static_len=0,T.last_lit=T.matches=0}function X(T){8<T.bi_valid?fe(T,T.bi_buf):0<T.bi_valid&&(T.pending_buf[T.pending++]=T.bi_buf),T.bi_buf=0,T.bi_valid=0}function ie(T,R,M,L){var w=2*R,B=2*M;return T[w]<T[B]||T[w]===T[B]&&L[R]<=L[M]}function pe(T,R,M){for(var L=T.heap[M],w=M<<1;w<=T.heap_len&&(w<T.heap_len&&ie(R,T.heap[w+1],T.heap[w],T.depth)&&w++,!ie(R,L,T.heap[w],T.depth));)T.heap[M]=T.heap[w],M=w,w<<=1;T.heap[M]=L}function P(T,R,M){var L,w,B,q,Y=0;if(T.last_lit!==0)for(;L=T.pending_buf[T.d_buf+2*Y]<<8|T.pending_buf[T.d_buf+2*Y+1],w=T.pending_buf[T.l_buf+Y],Y++,L===0?ne(T,w,R):(ne(T,(B=_[w])+u+1,R),(q=F[B])!==0&&oe(T,w-=j[B],q),ne(T,B=k(--L),M),(q=$[B])!==0&&oe(T,L-=K[B],q)),Y<T.last_lit;);ne(T,b,R)}function y(T,R){var M,L,w,B=R.dyn_tree,q=R.stat_desc.static_tree,Y=R.stat_desc.has_stree,ee=R.stat_desc.elems,he=-1;for(T.heap_len=0,T.heap_max=h,M=0;M<ee;M++)B[2*M]!==0?(T.heap[++T.heap_len]=he=M,T.depth[M]=0):B[2*M+1]=0;for(;T.heap_len<2;)B[2*(w=T.heap[++T.heap_len]=he<2?++he:0)]=1,T.depth[w]=0,T.opt_len--,Y&&(T.static_len-=q[2*w+1]);for(R.max_code=he,M=T.heap_len>>1;1<=M;M--)pe(T,B,M);for(w=ee;M=T.heap[1],T.heap[1]=T.heap[T.heap_len--],pe(T,B,1),L=T.heap[1],T.heap[--T.heap_max]=M,T.heap[--T.heap_max]=L,B[2*w]=B[2*M]+B[2*L],T.depth[w]=(T.depth[M]>=T.depth[L]?T.depth[M]:T.depth[L])+1,B[2*M+1]=B[2*L+1]=w,T.heap[1]=w++,pe(T,B,1),2<=T.heap_len;);T.heap[--T.heap_max]=T.heap[1],(function(ce,Re){var ze,ke,rn,Ie,ut,Je,We=Re.dyn_tree,rr=Re.max_code,Gr=Re.stat_desc.static_tree,au=Re.stat_desc.has_stree,su=Re.stat_desc.extra_bits,va=Re.stat_desc.extra_base,or=Re.stat_desc.max_length,Vr=0;for(Ie=0;Ie<=C;Ie++)ce.bl_count[Ie]=0;for(We[2*ce.heap[ce.heap_max]+1]=0,ze=ce.heap_max+1;ze<h;ze++)or<(Ie=We[2*We[2*(ke=ce.heap[ze])+1]+1]+1)&&(Ie=or,Vr++),We[2*ke+1]=Ie,rr<ke||(ce.bl_count[Ie]++,ut=0,va<=ke&&(ut=su[ke-va]),Je=We[2*ke],ce.opt_len+=Je*(Ie+ut),au&&(ce.static_len+=Je*(Gr[2*ke+1]+ut)));if(Vr!==0){do{for(Ie=or-1;ce.bl_count[Ie]===0;)Ie--;ce.bl_count[Ie]--,ce.bl_count[Ie+1]+=2,ce.bl_count[or]--,Vr-=2}while(0<Vr);for(Ie=or;Ie!==0;Ie--)for(ke=ce.bl_count[Ie];ke!==0;)rr<(rn=ce.heap[--ze])||(We[2*rn+1]!==Ie&&(ce.opt_len+=(Ie-We[2*rn+1])*We[2*rn],We[2*rn+1]=Ie),ke--)}})(T,R),G(B,he,T.bl_count)}function f(T,R,M){var L,w,B=-1,q=R[1],Y=0,ee=7,he=4;for(q===0&&(ee=138,he=3),R[2*(M+1)+1]=65535,L=0;L<=M;L++)w=q,q=R[2*(L+1)+1],++Y<ee&&w===q||(Y<he?T.bl_tree[2*w]+=Y:w!==0?(w!==B&&T.bl_tree[2*w]++,T.bl_tree[2*x]++):Y<=10?T.bl_tree[2*N]++:T.bl_tree[2*U]++,B=w,he=(Y=0)===q?(ee=138,3):w===q?(ee=6,3):(ee=7,4))}function O(T,R,M){var L,w,B=-1,q=R[1],Y=0,ee=7,he=4;for(q===0&&(ee=138,he=3),L=0;L<=M;L++)if(w=q,q=R[2*(L+1)+1],!(++Y<ee&&w===q)){if(Y<he)for(;ne(T,w,T.bl_tree),--Y!=0;);else w!==0?(w!==B&&(ne(T,w,T.bl_tree),Y--),ne(T,x,T.bl_tree),oe(T,Y-3,2)):Y<=10?(ne(T,N,T.bl_tree),oe(T,Y-3,3)):(ne(T,U,T.bl_tree),oe(T,Y-11,7));B=w,he=(Y=0)===q?(ee=138,3):w===q?(ee=6,3):(ee=7,4)}}l(K);var I=!1;function v(T,R,M,L){oe(T,(c<<1)+(L?1:0),3),(function(w,B,q,Y){X(w),fe(w,q),fe(w,~q),i.arraySet(w.pending_buf,w.window,B,q,w.pending),w.pending+=q})(T,R,M)}o._tr_init=function(T){I||((function(){var R,M,L,w,B,q=new Array(C+1);for(w=L=0;w<d-1;w++)for(j[w]=L,R=0;R<1<<F[w];R++)_[L++]=w;for(_[L-1]=w,w=B=0;w<16;w++)for(K[w]=B,R=0;R<1<<$[w];R++)H[B++]=w;for(B>>=7;w<p;w++)for(K[w]=B<<7,R=0;R<1<<$[w]-7;R++)H[256+B++]=w;for(M=0;M<=C;M++)q[M]=0;for(R=0;R<=143;)J[2*R+1]=8,R++,q[8]++;for(;R<=255;)J[2*R+1]=9,R++,q[9]++;for(;R<=279;)J[2*R+1]=7,R++,q[7]++;for(;R<=287;)J[2*R+1]=8,R++,q[8]++;for(G(J,m+1,q),R=0;R<p;R++)A[2*R+1]=5,A[2*R]=_e(R,5);ae=new ue(J,F,u+1,m,C),V=new ue(A,$,0,p,C),re=new ue(new Array(0),D,0,g,E)})(),I=!0),T.l_desc=new z(T.dyn_ltree,ae),T.d_desc=new z(T.dyn_dtree,V),T.bl_desc=new z(T.bl_tree,re),T.bi_buf=0,T.bi_valid=0,Q(T)},o._tr_stored_block=v,o._tr_flush_block=function(T,R,M,L){var w,B,q=0;0<T.level?(T.strm.data_type===2&&(T.strm.data_type=(function(Y){var ee,he=4093624447;for(ee=0;ee<=31;ee++,he>>>=1)if(1&he&&Y.dyn_ltree[2*ee]!==0)return a;if(Y.dyn_ltree[18]!==0||Y.dyn_ltree[20]!==0||Y.dyn_ltree[26]!==0)return s;for(ee=32;ee<u;ee++)if(Y.dyn_ltree[2*ee]!==0)return s;return a})(T)),y(T,T.l_desc),y(T,T.d_desc),q=(function(Y){var ee;for(f(Y,Y.dyn_ltree,Y.l_desc.max_code),f(Y,Y.dyn_dtree,Y.d_desc.max_code),y(Y,Y.bl_desc),ee=g-1;3<=ee&&Y.bl_tree[2*W[ee]+1]===0;ee--);return Y.opt_len+=3*(ee+1)+5+5+4,ee})(T),w=T.opt_len+3+7>>>3,(B=T.static_len+3+7>>>3)<=w&&(w=B)):w=B=M+5,M+4<=w&&R!==-1?v(T,R,M,L):T.strategy===4||B===w?(oe(T,2+(L?1:0),3),P(T,J,A)):(oe(T,4+(L?1:0),3),(function(Y,ee,he,ce){var Re;for(oe(Y,ee-257,5),oe(Y,he-1,5),oe(Y,ce-4,4),Re=0;Re<ce;Re++)oe(Y,Y.bl_tree[2*W[Re]+1],3);O(Y,Y.dyn_ltree,ee-1),O(Y,Y.dyn_dtree,he-1)})(T,T.l_desc.max_code+1,T.d_desc.max_code+1,q+1),P(T,T.dyn_ltree,T.dyn_dtree)),Q(T),L&&X(T)},o._tr_tally=function(T,R,M){return T.pending_buf[T.d_buf+2*T.last_lit]=R>>>8&255,T.pending_buf[T.d_buf+2*T.last_lit+1]=255&R,T.pending_buf[T.l_buf+T.last_lit]=255&M,T.last_lit++,R===0?T.dyn_ltree[2*M]++:(T.matches++,R--,T.dyn_ltree[2*(_[M]+u+1)]++,T.dyn_dtree[2*k(R)]++),T.last_lit===T.lit_bufsize-1},o._tr_align=function(T){oe(T,2,3),ne(T,b,J),(function(R){R.bi_valid===16?(fe(R,R.bi_buf),R.bi_buf=0,R.bi_valid=0):8<=R.bi_valid&&(R.pending_buf[R.pending++]=255&R.bi_buf,R.bi_buf>>=8,R.bi_valid-=8)})(T)}},{"../utils/common":41}],53:[function(t,r,o){r.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(t,r,o){(function(i){(function(a,s){if(!a.setImmediate){var l,c,d,u,m=1,p={},g=!1,h=a.document,C=Object.getPrototypeOf&&Object.getPrototypeOf(a);C=C&&C.setTimeout?C:a,l={}.toString.call(a.process)==="[object process]"?function(x){process.nextTick(function(){E(x)})}:(function(){if(a.postMessage&&!a.importScripts){var x=!0,N=a.onmessage;return a.onmessage=function(){x=!1},a.postMessage("","*"),a.onmessage=N,x}})()?(u="setImmediate$"+Math.random()+"$",a.addEventListener?a.addEventListener("message",b,!1):a.attachEvent("onmessage",b),function(x){a.postMessage(u+x,"*")}):a.MessageChannel?((d=new MessageChannel).port1.onmessage=function(x){E(x.data)},function(x){d.port2.postMessage(x)}):h&&"onreadystatechange"in h.createElement("script")?(c=h.documentElement,function(x){var N=h.createElement("script");N.onreadystatechange=function(){E(x),N.onreadystatechange=null,c.removeChild(N),N=null},c.appendChild(N)}):function(x){setTimeout(E,0,x)},C.setImmediate=function(x){typeof x!="function"&&(x=new Function(""+x));for(var N=new Array(arguments.length-1),U=0;U<N.length;U++)N[U]=arguments[U+1];var F={callback:x,args:N};return p[m]=F,l(m),m++},C.clearImmediate=S}function S(x){delete p[x]}function E(x){if(g)setTimeout(E,0,x);else{var N=p[x];if(N){g=!0;try{(function(U){var F=U.callback,$=U.args;switch($.length){case 0:F();break;case 1:F($[0]);break;case 2:F($[0],$[1]);break;case 3:F($[0],$[1],$[2]);break;default:F.apply(s,$)}})(N)}finally{S(x),g=!1}}}}function b(x){x.source===a&&typeof x.data=="string"&&x.data.indexOf(u)===0&&E(+x.data.slice(u.length))}})(typeof self>"u"?i===void 0?this:i:self)}).call(this,typeof it<"u"?it:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(ui)),ui.exports}var Y_=j_();const G_=$_(Y_);var so={exports:{}},V_=so.exports,Js;function q_(){return Js||(Js=1,(function(e,n){(function(t,r){r()})(V_,function(){function t(c,d){return typeof d>"u"?d={autoBom:!1}:typeof d!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),d={autoBom:!d}),d.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(c.type)?new Blob(["\uFEFF",c],{type:c.type}):c}function r(c,d,u){var m=new XMLHttpRequest;m.open("GET",c),m.responseType="blob",m.onload=function(){l(m.response,d,u)},m.onerror=function(){console.error("could not download file")},m.send()}function o(c){var d=new XMLHttpRequest;d.open("HEAD",c,!1);try{d.send()}catch{}return 200<=d.status&&299>=d.status}function i(c){try{c.dispatchEvent(new MouseEvent("click"))}catch{var d=document.createEvent("MouseEvents");d.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),c.dispatchEvent(d)}}var a=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof it=="object"&&it.global===it?it:void 0,s=a.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),l=a.saveAs||(typeof window!="object"||window!==a?function(){}:"download"in HTMLAnchorElement.prototype&&!s?function(c,d,u){var m=a.URL||a.webkitURL,p=document.createElement("a");d=d||c.name||"download",p.download=d,p.rel="noopener",typeof c=="string"?(p.href=c,p.origin===location.origin?i(p):o(p.href)?r(c,d,u):i(p,p.target="_blank")):(p.href=m.createObjectURL(c),setTimeout(function(){m.revokeObjectURL(p.href)},4e4),setTimeout(function(){i(p)},0))}:"msSaveOrOpenBlob"in navigator?function(c,d,u){if(d=d||c.name||"download",typeof c!="string")navigator.msSaveOrOpenBlob(t(c,u),d);else if(o(c))r(c,d,u);else{var m=document.createElement("a");m.href=c,m.target="_blank",setTimeout(function(){i(m)})}}:function(c,d,u,m){if(m=m||open("","_blank"),m&&(m.document.title=m.document.body.innerText="downloading..."),typeof c=="string")return r(c,d,u);var p=c.type==="application/octet-stream",g=/constructor/i.test(a.HTMLElement)||a.safari,h=/CriOS\/[\d]+/.test(navigator.userAgent);if((h||p&&g||s)&&typeof FileReader<"u"){var C=new FileReader;C.onloadend=function(){var b=C.result;b=h?b:b.replace(/^data:[^;]*;/,"data:attachment/file;"),m?m.location.href=b:location=b,m=null},C.readAsDataURL(c)}else{var S=a.URL||a.webkitURL,E=S.createObjectURL(c);m?m.location=E:location.href=E,m=null,setTimeout(function(){S.revokeObjectURL(E)},4e4)}});a.saveAs=l.saveAs=l,e.exports=l})})(so)),so.exports}var X_=q_();const K_=`# 1. API 協作規則\r
\r
先確認資料結構、欄位命名與錯誤訊息的統一規範。要做為使用者的角度來檢測 message 的值是否清楚明確，不可有提示文字以外的內容如：錯誤代碼、內部訊息等。\r
\r
---\r
\r
## 📝 儲存/修改 API\r
\r
### 規範要點\r
- 成功與失敗的回應格式一致\r
- 欄位命名一致（camelCase / snake_case）\r
- 缺少欄位是否回傳空值\r
\r
### ✓ 成功 response\r
\`\`\`json\r
{\r
  "message": "儲存成功",\r
  "success": true,\r
  "data": { ... }\r
}\r
\`\`\`\r
\r
### ✗ 失敗 response\r
\`\`\`json\r
{\r
  "message": "XX欄位應輸入....",\r
  "success": false,\r
  "data": { ... }\r
}\r
\`\`\`\r
\r
---\r
\r
## 🔍 查詢 API\r
\r
### 規範要點\r
- 成功與失敗的回應格式一致\r
- 欄位命名一致（camelCase / snake_case）\r
- 缺少欄位是否回傳空值\r
\r
### ✓ 成功 response\r
\`\`\`json\r
{\r
  "message": "查詢成功",\r
  "success": true,\r
  "data": { ... }\r
}\r
\`\`\`\r
\r
### ✗ 失敗 response\r
\`\`\`json\r
{\r
  "message": "該帳號尚未通過XX流程",\r
  "success": false,\r
  "data": { ... }\r
}\r
\`\`\`\r
\r
---\r
\r
## 💬 前端彈窗處理邏輯\r
\r
### 📌 為何需要 message 和 success 參數？\r
- **message：** 前端透過此參數接收後端回傳的提示訊息，用於顯示彈窗內容\r
- **success：** 前端根據此參數判斷下一步行為（如導向列表頁、停留編輯頁等）\r
\r
### 前端判斷邏輯\r
- 以操作邏輯來說，肯定且正面的狀態時使用 \`success()\`\r
- 反之則使用 \`failure()\`\r
\r
\`\`\`javascript\r
// main.js - MutationCache 配置\r
mutationCache: new MutationCache({\r
  onSuccess: (data) => {\r
    destroyAll()\r
    // 根據 success 判斷彈窗類型\r
    if (data?.failed || !data?.success) {\r
      failure(data?.message)  // 顯示失敗彈窗\r
    } else if (data?.message?.length > 0 || data?.success) {\r
      success(data?.message)  // 顯示成功彈窗\r
    }\r
  },\r
  onError: (error) => {\r
    destroyAll()\r
    if (error?.displayMessage) {\r
      failure(error?.displayMessage)  // 顯示錯誤彈窗\r
    }\r
  }\r
})\r
\`\`\`\r
\r
### 實際應用流程\r
1. 前端發送 API 請求（儲存/修改/查詢）\r
2. 後端處理完畢後回傳 response（包含 message、success、data）\r
3. 前端 MutationCache 接收 response\r
4. 根據 \`data?.failed\` 或 \`data?.success\` 決定彈窗類型\r
5. 顯示 \`message\` 內容給使用者\r
6. 根據 \`success\` 參數執行下一步行為（如：成功時導向列表頁）\r
\r
> ⚠️ **重要：** 所有 API response 都必須包含 \`message\` 和 \`success\` 參數，否則前端無法正確判斷操作結果並給予使用者回饋。\r
\r
### 訊息很多時改用「大量訊息彈窗」(2026-12-07 定)\r
\r
共用提示有兩種,由 PG 依訊息多寡自己選:\r
\r
| 情況 | 用哪個 | 檔案 |\r
|---|---|---|\r
| 一兩句話、簡短結果 | 原本的 toast:\`success()\`／\`failure()\`／\`info()\` | \`src/utils/toast.js\` |\r
| 訊息很多,要分段、逐筆列給使用者看(例:批次作業哪幾筆沒處理、匯入哪幾列有錯) | 大量訊息彈窗 \`openMessageDialog()\` | \`src/utils/messageDialog.js\`、\`src/components/AppMessageDialog.vue\` |\r
\r
判斷不靠字數自動切換;下列任一成立就用大量訊息彈窗:\r
\r
1. 訊息超過三四句。\r
2. 訊息裡有「哪幾筆」的清單。\r
3. 使用者看完要知道「有沒有影響、誰來處理」,需要補說明。\r
\r
不要自己另做 dialog。標題列樣式與 \`useAppDialog\` 共用同一份。\r
\r
\`\`\`javascript\r
import { openMessageDialog, splitMessage } from '@/utils/messageDialog'\r
\r
// 不分組:把後端用「；」或換行串成一句的訊息拆成一筆一行\r
openMessageDialog({\r
  type: 'error', // success／info／warning／error,圖示與顏色比照 toast\r
  title: '匯入失敗',\r
  summary: ['共 3 筆資料沒有匯入', '請修正後重新上傳'], // 第一行是結論,其餘是補充\r
  items: splitMessage(message),\r
})\r
\r
// 分組:每組有小標題(筆數自動算)、可附說明\r
openMessageDialog({\r
  type: 'success',\r
  title: '系統權限資料重設結果',\r
  summary: ['功能權限設定完畢', '另有 15 筆舊的設定資料沒有套用,不影響任何人目前的權限。'],\r
  groups: [\r
    {\r
      title: '設定資料裡還留著已經不存在的帳號',\r
      description: ['這些帳號在系統裡已經查不到。不影響現有使用者。', '處理方式:請資訊人員清除。'],\r
      items: ['帳號 1104000', '帳號 1104425'],\r
    },\r
  ],\r
})\r
\`\`\`\r
\r
寫給使用者看,不是寫給 PG 看:\r
\r
- 第一行先講結論(成功了沒)。\r
- 接著講要不要緊(有沒有影響到使用者)。\r
- 每一組寫清楚三件事:這是什麼情況、有沒有影響、誰來處理、怎麼處理。\r
- 清單只列使用者認得的東西(帳號、單位、第幾列),不要整句重複。\r
- 分組由頁面自己決定;共用元件不會自動分組。認不得的訊息要原樣列出,不能丟掉。\r
\r
API 是「下載檔案同時帶訊息」(訊息放在回應標頭 \`X-Sign-Message\`)時,預設會變成常駐的綠色 toast。要改用大量訊息彈窗,照 \`src/api/adm/adm011b04.js\` 的 \`useResetPermissions\`:請求加 \`deferDownload: true\`、mutation 加 \`meta: { includeGlobalSuccess: false }\`,畫面在 \`onSuccess\` 自己 \`saveAs(blob, filename)\` 再開彈窗(範例 \`src/private/admin/setupPermission/components/ResetView.vue\`)。只有 \`responseType: 'arraybuffer'\` 支援這個做法。\r
\r
---\r
\r
## 💬 Message 格式規範\r
\r
> ⚠️ **重要原則：** 後端在制訂 message 時，必須符合情境回復相應的中文內容。使用者不需要看到工程師才看得懂的程式碼或技術訊息，只需要簡單明瞭的中文說明。\r
\r
### ❌ 錯誤範例\r
\r
**1. 包含程式碼或技術訊息**\r
\`\`\`json\r
{\r
  "success": false,\r
  "message": "unexpected: 會員資格不符"\r
}\r
\`\`\`\r
> ⚠️ 問題：使用者不需要知道「unexpected」這種技術訊息\r
\r
**2. 包含陣列格式**\r
\`\`\`json\r
{\r
  "success": false,\r
  "message": "[會員資格不符]"\r
}\r
\`\`\`\r
> ⚠️ 問題：使用者不需要看到中括號這種程式符號\r
\r
**3. 包含錯誤代碼或內部訊息**\r
\`\`\`json\r
{\r
  "success": false,\r
  "message": "Error Code 4001: 使用者資格驗證失敗"\r
}\r
\`\`\`\r
> ⚠️ 問題：錯誤代碼應該記錄在 log 中，而非顯示給使用者\r
\r
### ✓ 正確範例\r
\r
**1. 清楚明確的中文說明**\r
\`\`\`json\r
{\r
  "success": false,\r
  "message": "會員資格不符"\r
}\r
\`\`\`\r
\r
**2. 提供解決方向的說明**\r
\`\`\`json\r
{\r
  "success": false,\r
  "message": "手機號碼格式錯誤，請輸入10位數字"\r
}\r
\`\`\`\r
\r
**3. 符合情境的友善訊息**\r
\`\`\`json\r
{\r
  "success": false,\r
  "message": "檔案大小超過限制，請上傳5MB以下的檔案"\r
}\r
\`\`\`\r
\r
### 💡 撰寫 Message 的原則\r
- **使用純中文：** 避免英文技術用語、程式碼或符號\r
- **說明問題：** 清楚告知使用者發生了什麼事\r
- **提供方向：** 盡可能告訴使用者如何解決或修正\r
- **保持簡潔：** 一句話說清楚，不要冗長或過於技術性\r
- **站在使用者角度：** 確保一般使用者能夠理解訊息內容\r
\r
---\r
\r
## 🔄 例外狀況：什麼時候不用回傳 data?\r
\r
> 📌 **原則說明：** 針對「上傳檔案」或「新增/修改資料」的 API，如果操作完成後不需要進一步的行為，則成功時可以不回傳 data 參數，僅回傳 success 和 message 即可。\r
\r
### ✓ 成功時：不需要 data\r
\`\`\`json\r
{\r
  "success": true,\r
  "message": "上傳成功"\r
}\r
\`\`\`\r
> 適用情境：單純的上傳、新增或修改操作，只單純告知使用者操作結果即可\r
\r
### ✗ 失敗時：不需要 data\r
\`\`\`json\r
{\r
  "success": false,\r
  "message": "XXX並未符合資格"\r
}\r
\`\`\`\r
\r
### 📦 什麼時候需要回傳 data？\r
如果上傳或新增修改成功後，前端需要進一步的行為，則必須回傳 data 參數：\r
- 需要顯示剛上傳檔案的資訊（如檔案 ID、檔案路徑等）\r
- 需要導向至新建立的資料詳細頁（需要資料 ID）\r
- 需要更新畫面上的其他資訊（如更新後的完整資料）\r
- 需要下載或預覽剛上傳的檔案\r
\r
\`\`\`json\r
{\r
  "success": true,\r
  "message": "上傳成功",\r
  "data": {\r
    "fileId": "12345",\r
    "filePath": "/uploads/document.pdf",\r
    "uploadTime": "2026-03-19 10:30:00"\r
  }\r
}\r
\`\`\`\r
\r
> 💡 **設計建議：** 在設計 API 時，先確認前端在操作成功後是否需要額外的資料。如果只需要顯示「成功」訊息並關閉彈窗或返回列表頁，則不需要回傳 data，可以簡化 response 結構。\r
\r
---\r
\r
## ⚠️ Error Code 定義\r
\r
> 📌 **重要說明：** 新系統初期未採用元件化架構，受限於開發時程暫無法全面重構。目前策略是明確定義各 Error Code 的意義，後端實作細節可另行討論，但前端必須能依 Error Code 進行問題排查。\r
\r
| Error Code | 定義 | 說明 |\r
|:---:|---|---|\r
| **200** | 成功 (OK) | 請求成功，伺服器已正確處理並回傳資料 |\r
| **400** | 錯誤的請求 (Bad Request) | 前端請求參數錯誤 |\r
| **401** | 未授權 (Unauthorized) | 未登入或 Token 失效，需要重新登入驗證身份 |\r
| **403** | 禁止存取 (Forbidden) | 已登入但無權限執行此操作，可能是角色權限不足 |\r
| **404** | 找不到 API (Not Found) | API 路徑不存在 |\r
| **405** | 不允許的方法 (Method Not Allowed) | HTTP 方法錯誤，例如該 API 只支援 POST 但使用了 GET |\r
| **422** | 無法處理的實體 (Unprocessable Entity) | 前端請求(request)格式正確，但因語義錯誤無法處理，例如資料驗證失敗 |\r
| **500** | 伺服器內部錯誤 (Internal Server Error) | 後端程式發生未預期的錯誤，需要後端工程師檢查 log 排查問題 |\r
\r
### 前端 Debug 建議\r
- **400：** 檢查前端傳送的參數是否符合後端要求（欄位名稱、資料型別、必填欄位）\r
- **401：** 檢查 Token 是否過期或未正確帶入 Authorization header\r
- **403：** 確認使用者角色權限，是否該功能需要更高權限\r
- **404：** 確認 API 路徑是否正確，或資料 ID 是否存在於資料庫\r
- **405：** 確認 HTTP Method（GET/POST/PUT/DELETE）是否使用正確\r
- **500：** 聯繫後端工程師查看 server log，通常是後端程式邏輯錯誤\r
`,Q_=`# 2. 參數一致性\r
\r
前端儲存 API 的 request 格式中參數名稱要與查詢 API 拿到的參數一致，這樣可以提升串接效率，減少不必要的欄位轉換。\r
\r
---\r
\r
## ✓ 正確範例\r
\r
### 查詢 API 回傳格式\r
若使用駝峰命名，大小寫需一致（含縮寫字母大小寫）。\r
\`\`\`json\r
{\r
  "userId": 123,\r
  "userName": "Jane",\r
  "createdAt": "2026-02-12T10:30:00"\r
}\r
\`\`\`\r
\r
### 新增/編輯 API request 格式\r
使用駝峰命名，大小寫需一致（含縮寫字母大小寫）。\r
\`\`\`json\r
{\r
  "userId": 123,\r
  "userName": "Jane",\r
  "createdAt": "2026-02-12T10:30:00"\r
}\r
\`\`\`\r
\r
**優點：**\r
- 參數名稱完全一致，可直接使用查詢結果\r
- 不需要額外的欄位名稱轉換邏輯\r
- 降低串接錯誤率，提升開發效率\r
\r
---\r
\r
## ✗ 錯誤範例\r
\r
### 查詢 API 回傳格式\r
\`\`\`json\r
{\r
  "name": "Jane",\r
  "age": 25,\r
  "email": "jane@example.com"\r
}\r
\`\`\`\r
\r
### 新增/編輯 API request 格式\r
\`\`\`json\r
{\r
  "userName": "Jane",\r
  "userAge": 25,\r
  "userEmail": "jane@example.com"\r
}\r
\`\`\`\r
\r
**問題：**\r
- 參數名稱不一致（name vs userName、age vs userAge）\r
- 需要額外撰寫欄位轉換邏輯\r
- 容易因遺漏轉換導致串接錯誤\r
- 增加維護成本與測試複雜度\r
\r
---\r
\r
## 為何要做到一致性？\r
- **簡化前端開發流程：** 查詢後可直接將資料綁定到表單，不需額外轉換欄位名稱\r
- **降低出錯機率：** 避免因欄位名稱對應錯誤導致的 bug\r
- **提升可維護性：** 減少欄位映射邏輯，程式碼更簡潔易懂\r
- **加速開發效率：** 前後端協作更順暢，減少溝通成本\r
\r
---\r
\r
## 什麼情況下可以做到一致性？\r
- **新開發的功能：** 在設計階段就統一前後端欄位名稱規範\r
- **重構既有功能：** 在大規模重構時，同步調整前後端欄位命名\r
- **後端使用 DTO 轉換：** 後端可透過 Data Transfer Object 統一查詢與儲存的欄位結構\r
- **前後端協作良好：** 團隊有共識且願意遵循統一的命名規範\r
\r
> ⚠️ **例外情況：** 當頁面邏輯較複雜，或需整合多支查詢 API 的資料時，可不強制對齊參數名稱。\r
`,J_=`# 3. 日期與時間格式\r
\r
統一字串格式，避免前後端轉換成本。\r
\r
---\r
\r
## 🔍 查詢時（後端 → 前端）\r
\r
### 後端回傳格式\r
後端統一回傳 ISO 8601 格式，不可有小數點：\r
\r
| 類型 | 回傳格式 |\r
|---|---|\r
| 年月日 | \`1995-03-16\` |\r
| 年月日時分 | \`1995-03-16T18:14\` |\r
| 年月日時分秒 | \`1995-03-16T18:14:57\` |\r
\r
### 前端轉換顯示\r
前端依需求轉換為民國年：\r
\r
| 類型 | 轉換結果 |\r
|---|---|\r
| 年月日 | \`84/03/16\` |\r
| 年月日時分 | \`84/03/16 18:14\` |\r
| 年月日時分秒 | \`84/03/16 18:14:57\` |\r
\r
---\r
\r
## 💾 儲存時（前端 → 後端）\r
\r
### 前端送出格式\r
前端可送出以下任一格式：\r
\r
**民國年格式：**\r
\r
| 類型 | 格式 |\r
|---|---|\r
| 年月日 | \`84/03/16\` |\r
| 年月日時分 | \`84/03/16 18:14\` |\r
| 年月日時分秒 | \`84/03/16 18:14:57\` |\r
\r
**或 ISO 格式（目前前端不儲存西元年，暫不啟用）：**\r
\r
| 類型 | 格式 |\r
|---|---|\r
| 年月日 | \`1995-03-16\` |\r
| 年月日時分 | \`1995-03-16T18:14\` |\r
| 年月日時分秒 | \`1995-03-16T18:14:57\` |\r
\r
### 後端接收規範\r
後端需能同時接受以下格式：\r
\r
**民國年格式：**\r
\r
| 類型 | 格式 |\r
|---|---|\r
| 年月日 | \`84/03/16\` |\r
| 年月日時分 | \`84/03/16 18:14\` |\r
| 年月日時分秒 | \`84/03/16 18:14:57\` |\r
\r
**或 ISO 格式（目前後端會接收西元年，要能接這格式）：**\r
\r
| 類型 | 格式 |\r
|---|---|\r
| 年月日 | \`1995-03-16\` |\r
| 年月日時分 | \`1995-03-16T18:14\` |\r
| 年月日時分秒 | \`1995-03-16T18:14:57\` |\r
`,Z_=`# 4. 分頁資料格式

分頁功能採用關注點分離設計，分為 usePagination（邏輯層）和 AppPagination（展示層）兩個部分。

---

## 🤝 前後端協作規範

### 📌 Request 參數組成
- **固定參數**：pageNo、pageSize（所有分頁 API 都需要）
- **業務參數**：typeId、keyword、startDate 等（視 API 功能需求而定，非必要）

### 情境 A：只需分頁
\`\`\`
POST /api/users/list

{
  "pageNo": 1,
  "pageSize": 15
}
\`\`\`
例如：取得所有使用者列表

### 情境 B：需查詢條件 + 分頁
\`\`\`
POST /api/news/query

{
  "typeId": 4,
  "keyword": "測試",
  "pageNo": 1,
  "pageSize": 15
}
\`\`\`
例如：根據條件搜尋新聞

### Request 參數說明

| 參數 | 型別 | 必填 | 說明 | 預設值 |
|---|---|:---:|---|---|
| \`pageNo\` | Integer | ✅ | 頁碼（1-based，第一頁 = 1） | 1 |
| \`pageSize\` | Integer | ✅ | 每頁筆數 | 15 |
| \`typeId\` | Integer | ❌ | 類別 ID（範例） | - |
| \`keyword\` | String | ❌ | 搜尋關鍵字（範例） | - |
| \`startDate\` | String | ❌ | 開始日期（範例） | - |

### 回應格式
\`\`\`json
{
  "content": [...],
  "number": 1,
  "size": 15,
  "totalPages": 10,
  "total": 150,
  "offset": 0
}
\`\`\`

### Response 參數說明

| 參數 | 型別 | 必填 | 說明 |
|---|---|:---:|---|
| \`content\` | Array | ✅ | 資料陣列（空時為 []，不可為 null） |
| \`number\` | Integer | ✅ | 當前頁碼（**1-based**，\`Pagination\` 建構子已將內部 0-based 頁碼 +1，前端直接使用，不再加 1） |
| \`size\` | Integer | ✅ | 每頁筆數（對應 request.pageSize） |
| \`totalPages\` | Integer | ✅ | 總頁數 |
| \`total\` | Integer/Long | ✅ | 總筆數 |
| \`offset\` | Integer/Long | ✅ | 起始索引 = (number - 1) × size（offset 從 0 開始） |

---

## 💻 前端實作指引

### 📐 架構概述
分頁功能採用 **關注點分離（Separation of Concerns）** 設計模式，分為兩個層次：
- **usePagination.js**（邏輯層）：管理分頁狀態、處理 API 參數轉換、解析 API 回應
- **AppPagination.vue**（展示層）：渲染分頁按鈕、處理使用者點擊、發送 update:page 事件

---

### 🔧 usePagination Composable

**檔案位置：** \`src/composables/usePagination.js\`
**功能：** 提供分頁狀態管理和資料處理的可組合函數

#### 回傳值
\`\`\`javascript
{
  paginationModel,           // 分頁狀態物件
  updatePaginationPage,      // 更新頁碼函數（必須使用此函數處理換頁，才會觸發 API 請求）
  mergePaginationParameter,  // 合併分頁參數到 API 請求
  extractPaginationContent,  // 從 API 回應中提取分頁資料
}
\`\`\`

#### paginationModel 結構
\`\`\`javascript
{
  page: 1,           // 當前頁碼（起始值：1）
  pageSize: 15,      // 每頁筆數（預設：15）
  itemCount: 0,      // 總筆數
  pageCount: 0,      // 總頁數
  prefix: Function,  // 分頁前綴文字生成函數
}
\`\`\`

---

### 📋 主要方法

#### 1. mergePaginationParameter(parameter)
將分頁參數合併到 API 請求參數中。

> **內部機制：** \`pageNo\` 來自內部的 \`requestPage\`（而非 \`paginationModel.page\`），只有透過 \`updatePaginationPage\` 才會更新 \`requestPage\`。這確保 \`extractPaginationContent\` 回寫 \`paginationModel.page\` 時不會觸發 computed 重算，避免無限 API 循環。

**輸入：**
\`\`\`javascript
{ keyword: '測試' }
\`\`\`

**輸出：**
\`\`\`javascript
{
  keyword: '測試',
  pageNo: 1,      // 頁碼（從 1 開始）
  pageSize: 15    // 每頁筆數
}
\`\`\`

#### 2. extractPaginationContent(response)
從 API 回應中提取資料並更新分頁狀態。

**支援兩種 API 回應格式：**

格式 1（推薦）：使用 page/size
\`\`\`javascript
{
  content: [...],
  page: 1,
  size: 15,
  totalPages: 10,
  total: 150,
  offset: 0
}
\`\`\`

格式 2：使用 number/pageSize（相容欄位，number 同樣為 1-based；不是直接回傳 Spring Page）
\`\`\`javascript
{
  content: [...],
  number: 1,   // 1-based，前端直接使用
  pageSize: 15,
  totalPages: 10,
  total: 150,
  offset: 0
}
\`\`\`

> **自動處理：** 提取 content 陣列並更新 paginationModel、為每筆資料附加 $$RowNumber（序號）和 $$RowIndex（索引）

---

### ⚠️ 換頁必須使用 updatePaginationPage

> 🚨 **重要行為規則：所有換頁操作一律使用 updatePaginationPage**
> 不能直接賦值 \`paginationModel.page = page\`，這樣**只會更新 UI，不會觸發 API 請求**。

#### ❌ 錯誤寫法
\`\`\`javascript
// 直接賦值 → 只更新 UI，不觸發 API
paginationModel.value.page = 2

// 事件處理中直接賦值 → 同樣不會觸發 API
@update:page="page => (paginationModel.page = page)"
\`\`\`

#### ✅ 正確寫法
\`\`\`javascript
// 使用函數 → 同時更新 requestPage 和 UI，觸發 API
updatePaginationPage(2)

// 事件處理中使用函數
@update:page="updatePaginationPage"
\`\`\`

#### 行為對比

| 操作 | 更新 requestPage | 更新 UI (paginationModel.page) | 觸發 API |
|---|:---:|:---:|:---:|
| \`paginationModel.page = 2\` | ❌ | ✅ | ❌ |
| \`updatePaginationPage(2)\` | ✅ | ✅ | ✅ |

**為什麼這樣設計？**

\`mergePaginationParameter\` 產生 \`pageNo\` 時，讀取的是內部獨立的 \`requestPage\`，**不是** \`paginationModel.page\`。

這個設計是為了避免無限循環：\`extractPaginationContent\` 會回寫 \`paginationModel.page\`，如果 \`mergePaginationParameter\` 也讀取它，就會形成 computed → API → 回寫 → computed 的無限循環。透過 \`requestPage\` 將兩者分離，徹底切斷循環。

\`\`\`
extractPaginationContent 寫入 paginationModel.page
  → mergePaginationParameter 的 computed 重算
  → 產生新物件觸發 vue-query
  → API 請求 → 回應
  → extractPaginationContent 又寫入
  → 無限循環 ♻️
\`\`\`

---

### 🎨 AppPagination 元件

**檔案位置：** \`src/components/AppPagination.vue\`
**功能：** 專為無障礙網頁設計的分頁 UI 元件，符合 WCAG 2.1 AA 無障礙標準，主要用於 public 頁面（非登入頁面）以通過無障礙檢測

#### Props

| Props | 類型 | 必填 | 預設值 | 說明 |
|---|---|:---:|---|---|
| \`page\` | Number | ✅ | - | 當前頁碼（1-based） |
| \`total\` | Number | ✅ | - | 總筆數 |
| \`pageSize\` | Number | ❌ | 10 | 元件自身的預設；使用 usePagination 時應傳入 paginationModel.pageSize（預設 15），不可與 API 預設混用 |
| \`maxPageButtons\` | Number | ❌ | 7 | 最多顯示幾個頁碼按鈕 |

#### Events

| Events | 參數 | 說明 |
|---|---|---|
| \`update:page\` | (page: Number) | 當使用者點擊頁碼時觸發 |

#### ✨ 無障礙特性（WCAG 2.1 AA 標準）

> **重要提醒：** 本元件專為通過政府網站無障礙檢測而設計，確保視障、肢障等使用者也能順利操作分頁功能。

- **ARIA 標籤：** \`aria-label\` 為每個按鈕提供明確說明（如「第 3 頁」、「上一頁」）
- **當前頁標示：** \`aria-current="page"\` 告知螢幕閱讀器目前所在頁面
- **鍵盤導航：** 完整支援 Tab 鍵切換、Enter/Space 鍵觸發
- **視覺對比：** 當前頁高亮、disabled 狀態明確，符合色彩對比度要求
- **螢幕閱讀器：** 提供完整的頁碼資訊朗讀（如「共 150 筆資料」）
- **焦點管理：** 清晰的焦點框線，易於追蹤當前位置

#### ⚠️ 重要觀念：Props ≠ API Request 參數

AppPagination 是純 UI 元件，只負責顯示分頁介面，**不負責 API 通訊**。

- **元件 Props（page, pageSize）**：只是 Vue 元件內部的命名，用於接收資料來顯示 UI
- **API Request 參數**：由 usePagination 的 mergePaginationParameter 產生，實際發送的是 \`pageNo\` 和 \`pageSize\`

> **簡單來說：** AppPagination 的 \`:page\` prop 只是傳資料給 UI 元件，與後端 API 參數無關。

---

### 💡 使用方式

#### 方式一：單獨使用 AppPagination

適用於自訂列表佈局的情況：

\`\`\`vue
<template>
  <div>
    <!-- 自訂的列表 -->
    <div v-for="item in dataList" :key="item.id">
      {{ item.title }}
    </div>

    <!-- 分頁元件 -->
    <app-pagination
      :page="paginationModel.page"
      :total="paginationModel.itemCount"
      :page-size="paginationModel.pageSize"
      @update:page="updatePaginationPage"
    />
  </div>
</template>

<script setup>
import { useGetDataList } from '@/api/example'

const { paginationModel, updatePaginationPage, mergePaginationParameter, extractPaginationContent } = usePagination()

const queryParams = computed(() => mergePaginationParameter({}))
const { data: apiResponse } = useGetDataList(queryParams)
const dataList = computed(() => extractPaginationContent(apiResponse.value))
<\/script>
\`\`\`

#### 方式二：搭配 AppTable 使用 ✅ 推薦

適用於需要表格展示的情況，分頁會自動整合在表格下方：

\`\`\`vue
<template>
  <app-table
    striped
    single-line
    accessible
    :pagination="paginationModel"
    @update:page="updatePaginationPage"
  >
    <tbody>
      <tr v-for="item in dataList" :key="item.id">
        <td>{{ item.title }}</td>
        <td>{{ item.date }}</td>
      </tr>
    </tbody>
  </app-table>
</template>

<script setup>
import { useGetDataList } from '@/api/example'

const { paginationModel, updatePaginationPage, mergePaginationParameter, extractPaginationContent } = usePagination()

const queryParams = computed(() => mergePaginationParameter({}))
const { data: apiResponse } = useGetDataList(queryParams)
const dataList = computed(() => extractPaginationContent(apiResponse.value))
<\/script>
\`\`\`

> ⚠️ **AppTable 重點說明：**
> - 必須加上 \`accessible\` prop（public 頁面使用無障礙版本）
> - 傳入 \`:pagination="paginationModel"\`（將整個分頁狀態傳入）
> - 監聽 \`@update:page\` 事件並呼叫 \`updatePaginationPage\`
> - **必須使用 \`updatePaginationPage\` 處理換頁事件，直接修改 \`paginationModel.page\` 不會觸發 API 請求！**

---

### 📝 完整範例

#### 搭配搜尋功能（AppTable）

\`\`\`vue
<template>
  <div>
    <!-- 搜尋表單 -->
    <div class="mb-4">
      <input v-model="searchModel.keyword" placeholder="請輸入關鍵字" />
      <button @click="handleSearch">搜尋</button>
      <button @click="handleReset">清除</button>
    </div>

    <!-- 表格 + 分頁 -->
    <app-table
      striped
      single-line
      accessible
      :pagination="paginationModel"
      @update:page="updatePaginationPage"
    >
      <tbody>
        <tr v-for="item in dataList" :key="item.id">
          <td>{{ item.title }}</td>
          <td>{{ item.date }}</td>
        </tr>
      </tbody>
    </app-table>
  </div>
</template>

<script setup>
import { cloneDeep } from 'lodash-es'
import { useGetNewsList } from '@/api/news'

// 搜尋條件
const searchModel = ref({
  keyword: '',
})

// 實際送出的查詢參數
const queryParams = ref({})

// 分頁管理
const { paginationModel, updatePaginationPage, mergePaginationParameter, extractPaginationContent } = usePagination()

// 合併分頁參數
const apiParams = computed(() => mergePaginationParameter(queryParams.value))

// 呼叫 API
const { data: apiResponse } = useGetNewsList(apiParams)

// 提取資料
const dataList = computed(() => extractPaginationContent(apiResponse.value))

// 執行搜尋
const handleSearch = () => {
  queryParams.value = cloneDeep(searchModel.value)
}

// 清除條件
const handleReset = () => {
  searchModel.value = { keyword: '' }
  queryParams.value = {}
}
<\/script>
\`\`\`

#### 自訂每頁筆數

\`\`\`vue
<script setup>
// 初始化時設定每頁 20 筆
const { paginationModel, updatePaginationPage } = usePagination({
  pageSize: 20
})
<\/script>

<template>
  <app-table
    accessible
    :pagination="paginationModel"
    @update:page="updatePaginationPage"
  >
    <!-- 表格內容 -->
  </app-table>
</template>
\`\`\`

#### 調整最大顯示按鈕數

\`\`\`vue
<template>
  <!-- 最多顯示 5 個頁碼按鈕（預設 7 個） -->
  <app-pagination
    :page="paginationModel.page"
    :total="paginationModel.itemCount"
    :page-size="paginationModel.pageSize"
    :max-page-buttons="5"
    @update:page="updatePaginationPage"
  />
</template>

<!-- 顯示效果：< 1 ... 3 4 5 ... 19 > 共 279 筆資料 -->
\`\`\`

#### 換頁時捲動到頂部

\`\`\`javascript
import { useAppScroll } from '@/composables/useAppScroll'

const { scrollToTop } = useAppScroll()
const { paginationModel } = usePagination()

// 監聽 page 變化，換頁時自動捲動到頂部
watchEffect(() => {
  if (paginationModel.value.page) {
    scrollToTop()
  }
})
\`\`\`

---

### ❓ 常見問題

#### Q1: 應該使用哪種方式？
- **有表格展示** → 使用方式二（AppTable + pagination prop）✅ 推薦
- **自訂列表佈局** → 使用方式一（單獨 AppPagination）

#### Q2: 為什麼 AppTable 的分頁點擊沒反應？
忘記監聽 \`@update:page\` 事件！必須這樣寫：

\`\`\`vue
<!-- ❌ 錯誤：沒有監聽事件 -->
<app-table :pagination="paginationModel">

<!-- ❌ 錯誤：直接修改 paginationModel.page，不會觸發 API 請求 -->
<app-table :pagination="paginationModel" @update:page="page => (paginationModel.page = page)">

<!-- ✅ 正確：使用 updatePaginationPage -->
<app-table
  :pagination="paginationModel"
  @update:page="updatePaginationPage"
>
\`\`\`

**運作原理：**
1. 使用者點擊頁碼按鈕
2. AppPagination 元件發出 \`update:page\` 事件
3. AppTable 接收到事件後，再次發出 \`update:page\` 事件
4. 父元件透過 \`updatePaginationPage\` 同時更新內部 \`requestPage\` 和 \`paginationModel.page\`
5. \`requestPage\` 更新後，\`mergePaginationParameter\` 的 computed 重新計算，觸發 API 請求

#### Q3: AppTable 的 accessible prop 是什麼？
控制使用哪一種分頁元件：
- \`accessible\` - 使用 **AppPagination 無障礙版本**（符合 WCAG AA 標準）
- 不加或 \`accessible=false\` - 使用 Naive UI 的 n-pagination（無障礙不合規）

\`\`\`vue
<!-- ✅ Public 頁面（對外服務，必須符合無障礙標準） -->
<app-table accessible :pagination="paginationModel">

<!-- ❌ Private 頁面（內部管理系統，不需無障礙檢測） -->
<app-table :pagination="paginationModel">
\`\`\`

> 📌 **重要提醒：** 所有 **public 資料夾下的頁面**都必須加上 \`accessible\`，政府網站無障礙檢測會檢查這些頁面。

#### Q4: 為什麼要分成兩個部分（usePagination + AppPagination）？
遵循 Vue 3 Composition API 的最佳實踐：
- **usePagination**：可重複使用的邏輯（純 JavaScript，可用於不同的 UI）
- **AppPagination**：可自訂的展示層（Vue 元件，可替換成其他 UI）

這樣的設計讓你可以：
1. 在不同元件間共用分頁邏輯
2. 輕鬆替換 UI 元件而不影響邏輯
3. 更容易測試和維護

#### Q5: 可以不使用 AppPagination 元件嗎？
可以！\`usePagination\` 是獨立的，你可以：
1. 使用其他分頁 UI 元件
2. 自己手刻分頁 HTML
3. 使用第三方套件

只要透過 \`updatePaginationPage\` 更新頁碼即可（不能直接修改 \`paginationModel.page\`）。

#### Q6: API 回應格式不符合怎麼辦？

> ⚠️ **重要：** 後端應該遵循統一的分頁格式規範。如果發現格式不符合，請**優先回報後端團隊修正**，而不是前端自行轉換。

正常情況下**不需要特殊處理**，因為：
- ✅ **後端應遵循標準格式**：專案後端 API 已統一使用標準分頁格式
- ✅ **前端自動適配**：\`extractPaginationContent\` 已支援兩種常見格式

格式 1（推薦）：使用 page/size
\`\`\`json
{
  "content": [...],
  "page": 1,
  "size": 15,
  "totalPages": 10,
  "total": 150
}
\`\`\`

格式 2：使用 number/pageSize
\`\`\`json
{
  "content": [...],
  "number": 1,
  "pageSize": 15,
  "totalPages": 10,
  "total": 150
}
\`\`\`

如果遇到格式不符合的情況：
1. **優先做法**：聯繫後端團隊調整 API 回應格式，統一使用標準格式
2. **臨時方案**（不推薦，會增加維護成本）：

\`\`\`javascript
// 臨時方案範例（不推薦）
const { data: apiResponse } = useGetDataList(apiParams)

const dataList = computed(() => {
  if (!apiResponse.value) return []
  
  // 將非標準格式轉換為標準格式
  const standardFormat = {
    content: apiResponse.value.items,
    page: apiResponse.value.currentPage,
    size: apiResponse.value.perPage,
    totalPages: apiResponse.value.pages,
    total: apiResponse.value.totalItems
  }
  
  return extractPaginationContent(standardFormat)
})
\`\`\`

> 💡 發現格式不符時，請回報給後端團隊統一調整，避免每個頁面都要寫轉換邏輯。

#### Q7: 如何在頁碼變更時觸發額外動作？
使用 \`watchEffect\` 或 \`watch\`：

\`\`\`javascript
import { useAppScroll } from '@/composables/useAppScroll'

const { scrollToTop } = useAppScroll()

watchEffect(() => {
  // 當 page 改變時，捲動到頂部
  if (paginationModel.value.page) {
    scrollToTop()
    console.log('切換到第', paginationModel.value.page, '頁')
  }
})
\`\`\`

#### Q8: AppTable 沒有 pagination prop 怎麼辦？
這種情況表示這個 app-table 只用來展示靜態資料，不需要分頁功能：

\`\`\`vue
<!-- 靜態表格，只需要 accessible -->
<app-table accessible>
  <tbody>
    <tr>
      <td>資料1</td>
    </tr>
    <tr>
      <td>資料2</td>
    </tr>
  </tbody>
</app-table>
\`\`\`

只有需要分頁功能的表格才需要加上 \`:pagination\` 和 \`@update:page\`。

#### Q9: 為什麼不能直接用 paginationModel.page = page 處理換頁？

因為 \`mergePaginationParameter\` 內部使用獨立的 \`requestPage\` 來產生 \`pageNo\`，而非讀取 \`paginationModel.page\`。

直接修改 \`paginationModel.page\` 只會更新 UI 顯示，**不會觸發 API 請求**。必須透過 \`updatePaginationPage\` 同時更新 \`requestPage\` 和 \`paginationModel.page\`：

\`\`\`javascript
// ❌ 錯誤：只更新 UI，不觸發 API
paginationModel.value.page = 2

// ✅ 正確：同時更新 requestPage 和 UI，觸發 API
updatePaginationPage(2)
\`\`\`

**設計原因：**

\`extractPaginationContent\` 會從 API 回應中回寫 \`paginationModel.page\`（同步總頁數、總筆數等 UI 狀態）。如果 \`mergePaginationParameter\` 直接讀取 \`paginationModel.page\`，就會形成無限循環：

\`\`\`
extractPaginationContent 寫入 paginationModel.page
  → mergePaginationParameter 的 computed 重算
  → 產生新物件觸發 vue-query
  → API 請求 → 回應
  → extractPaginationContent 又寫入
  → 無限循環 ♻️
\`\`\`

透過 \`requestPage\` 將「API 請求用的頁碼」和「UI 顯示用的頁碼」分離，徹底切斷循環。

---

## ⚙️ 後端實作指引

### 📌 統一規範

本專案統一採用以下兩項**強制規定**，其餘 Service / Repository 的實作方式不限制：
- **Request：** 含有分頁參數的 Request 物件，一律繼承 \`DefaultPageParams\`
- **Response：** 分頁查詢的回應，一律回傳 \`Pagination<T>\`

---

### 1. 核心類別說明

#### Request 端

| 類別 | 路徑 | 說明 |
|---|---|---|
| \`PageParams\` | moi.rdss.platform.paging.PageParams | 分頁參數介面，定義 getPageNo() / getPageSize() |
| \`DefaultPageParams\` | moi.rdss.platform.paging.DefaultPageParams | 分頁參數基礎類，預設 pageNo=1、pageSize=15 |

#### Response 端

| 類別 | 路徑 | 說明 |
|---|---|---|
| \`Pagination<T>\` | moi.rdss.platform.paging.Pagination | 統一分頁回應物件（自訂），所有分頁 API 均回傳此型別 |

#### 工具類（選用）

| 類別 | 方法 | 說明 |
|---|---|---|
| \`RequestUtils\` | getPageRequest(PageParams) | 將 Request 轉為 Spring 的 PageRequest，自動處理頁碼從 1 → 0 的轉換 |

---

### 2. Request：繼承 DefaultPageParams

> ✅ **強制規範：** 需要分頁的 Request 物件，一律繼承 \`DefaultPageParams\`，不可自行重複定義 pageNo / pageSize 欄位。

\`\`\`java
@Data
@SuperBuilder
@NoArgsConstructor
public class FooListReq extends DefaultPageParams {

    @Schema(description = "名稱關鍵字")
    private String name;

    @Schema(description = "狀態")
    private String status;
}
\`\`\`

**DefaultPageParams 已內建以下欄位：**

| 欄位 | 預設值 | 說明 |
|---|---|---|
| \`pageNo\` | 1 | 前端頁碼從 1 開始 |
| \`pageSize\` | 15 | 每頁預設 15 筆 |

---

### 3. Response：回傳 Pagination\\<T\\>

> ✅ **強制規範：** 所有分頁查詢的 API 回應，一律包裝為 \`Pagination<T>\`，不可直接回傳 Spring 的 \`Page<T>\` 給前端。

**Pagination\\<T\\> JSON 回應格式：**
\`\`\`json
{
  "content": [],
  "total": 100,
  "size": 10,
  "number": 1,
  "totalPages": 10,
  "numberOfElements": 10,
  "first": true,
  "last": false,
  "offset": 0,
  "empty": false,
  "extra": {}
}
\`\`\`

| 欄位 | 型別 | 說明 |
|---|---|---|
| \`content\` | Array | 資料集合 |
| \`total\` | Integer | 總筆數 |
| \`size\` | Integer | 每頁筆數 |
| \`number\` | Integer | 目前頁次（**1-based**，第 1 頁 = 1） |
| \`totalPages\` | Integer | 總頁數 |
| \`numberOfElements\` | Integer | 本頁實際筆數 |
| \`first\` | Boolean | 是否為第一頁 |
| \`last\` | Boolean | 是否為最後一頁 |
| \`offset\` | Integer | 分頁位移 = (number - 1) × size |
| \`empty\` | Boolean | 是否有資料 |
| \`extra\` | Object | 額外附加資料（選用） |

---

### 4. Service / Repository 實作彈性說明

Service 與 Repository 的實作方式依 SQL 複雜程度自行決定，沒有強制標準寫法：

| 情境 | Repository 回傳 | Service 最終組裝 |
|---|---|---|
| 簡單查詢，條件單純 | Spring Data JPA 的 \`Page<Entity>\` | 轉換後包裝成 \`Pagination<T>\` |
| 複雜 SQL，需自組查詢 | \`Page<Entity>\` 或 \`List<Entity>\` 皆可 | 轉換後包裝成 \`Pagination<T>\` |

> **關鍵原則：** 不論 Service / Repository 內部怎麼實作，最終在 Controller 回傳給前端的格式一律是 \`Pagination<T>\`，確保前端收到的分頁格式固定一致。

---

### 5. Pagination\\<T\\> 常用建構方式

實作時依情境選擇適合的建構子，以下為常見用法供參考：

\`\`\`java
// 搭配 Spring Data JPA 的 Page<Entity> 使用（最常見）
return new Pagination<>(dtos, pageable, page.getTotalElements());

// 手動指定分頁資訊（複雜 SQL / Native SQL）
return new Pagination<>(dtos, pageNumber, pageSize, total);

// 附加額外欄位（如統計數字、摘要）
Pagination<FooDto> result = new Pagination<>(dtos, pageable, total);
result.addExtra("totalAmount", 99999L);
return result;

// 從現有 Pagination 轉型
return existingPagination.map(entity -> convertToDto(entity));
\`\`\`

> ⚠️ **注意：**
> 1. Spring Data JPA 的頁碼從 0 開始，前端傳入的 pageNo 從 1 開始。可使用 \`RequestUtils.getPageRequest(req)\` 自動轉換，或自行處理 -1 的計算。
> 2. \`Pagination<T>\` 建構子接收 **0-based** 的 \`pageNumber\`／\`Pageable\`，內部已 +1，對外 \`number\` 為 **1-based**。不要在傳入建構子前先 +1；前端 \`extractPaginationContent\` 直接使用回應頁碼，也不再 +1。例如內部 pageNumber=0 → 回應 number=1、offset=0；pageNumber=1、size=15 → number=2、offset=15。

---

### 6. 禁止事項（Do NOT）

| ❌ 禁止 | ✅ 應改為 |
|---|---|
| 回傳 Spring 的 \`Page<T>\` 給前端 | 回傳 \`Pagination<T>\` |
| Request 物件自行重複定義 pageNo / pageSize 欄位 | 繼承 \`DefaultPageParams\` |

---

### 7. 快速對照表

| 層次 | Request 型別 | Response 型別 | 備註 |
|---|---|---|---|
| **Controller** | \`XxxReq extends DefaultPageParams\` | \`ResponseEntity<Pagination<XxxDto>>\` | 強制規範 |
| **Service** | 由 PG 自行決定 | \`Pagination<XxxDto>\` | 強制規範 |
| **Repository** | 由 PG 自行決定 | \`Page<T>\` 或 \`List<T>\` 皆可 | 依 SQL 複雜度決定 |
`,ev=`# 5. API 呼叫方式與 HTTP Method 安全規範

> 修訂日期：2026-08-10
>
> 適用範圍：\`rdss_front\` 與 \`rdss_backend_api_new\` 的新 API、既有 API 修改及 code review

本規範不再把「SSDLC」解釋為「所有 API 一律 POST」。HTTP method 應依操作語意、資料敏感度與現有系統相容性選擇；安全控制的重點是：**敏感資料不得出現在 URL、GET 不得改變狀態、所有輸入都要驗證、每支 API 都要做授權檢查，且不得把敏感資料寫入 log 或 cache。**

**RDSS method 預設規則：只有無敏感資料、無副作用的簡單查詢使用 GET；敏感／複合查詢，以及新增、修改、刪除、寄送、送審等業務動作均使用 POST。既有 PUT／PATCH／DELETE 契約可維持，但新 API 原則上不新增這三種 method。**

> **引用說明：** 外部連結是本規範採用的安全控制依據；「RDSS 現階段採用原則」、生效範圍與優先序，是依現有前後端架構制定的落地方式，不代表外部規範逐字指定 RDSS 必須採用特定 endpoint 或程式寫法。

---

## 一、規範依據與已更正觀念

1. NIST SSDF（SP 800-218）是可依風險、成本與可行性調整的安全開發流程框架，沒有規定 API 必須使用哪一種 HTTP method。（[NIST SP 800-218 SSDF](https://csrc.nist.gov/pubs/sp/800/218/final)）
2. CWE-598 與 OWASP ASVS v5.0.0-14.2.1 管制的是「敏感資料出現在 URL／query string」，不是禁止 GET 本身。（[CWE-598](https://cwe.mitre.org/data/definitions/598.html)、[OWASP ASVS V14 Data Protection](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)）
3. HTTPS 保護傳輸中的 HTTP request；GET 與 POST 都必須使用 HTTPS。POST Body 的優點是資料不會成為 URL 的一部分，較不易落在 browser history、access log、proxy log 或 Referer，而不是「只有 POST 才會加密」。（[OWASP REST Security — HTTPS](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html#https)）
4. GET 的 safe 語意及 GET／PUT／DELETE 的 idempotent 語意會影響 cache、prefetch 與失敗重試；不得只為形式統一而忽略方法語意。（[RFC 9110 §9.2 Common Method Properties](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2)）
5. CORS 的 \`allowedMethods\` 只決定瀏覽器跨來源請求範圍，不等於伺服器端的 HTTP method allowlist；端點仍須拒絕未允許的方法。（[OWASP REST Security — Restrict HTTP methods](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html#restrict-http-methods)）

---

## 二、敏感資料定義

符合下列任一項即視為敏感資料；清單是最低要求，業務或法規另有較嚴格分類時從其規定：

- **個人資料：** 姓名、身分證號／居留證號、生日、電話、email、地址、照片、學經歷、任職、薪資、金融帳戶、健康或其他可直接／間接識別自然人的資料。
- **認證與憑證：** password、JWT／access token／refresh token、API key、session ID、OTP、驗證碼、憑證私密資料。
- **受保護業務資料：** 申請、審查、申訴、役男、單位人員、權限、未公開統計與檔案等資料，以及能直接定位這些資料的具意義識別碼。
- **含上述資料的查詢條件或組合：** 即使單一欄位看似普通，只要組合後可識別個人或定位受保護案件，也視為敏感。

不透明系統流水號／UUID 並非當然安全。其本身不得包含敏感業務意義，後端仍須針對目前登入者做物件層級授權檢查（防 IDOR）；高風險資源宜再採不可合理猜測的識別碼，但不可用「難猜」取代授權。

對應依據：[OWASP ASVS V14 Data Protection](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[OWASP API1:2023 Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)

---

## 三、HTTP method 決策規則

### 3.1 決策表

| 情境 | method | 參數位置 | 必要條件 | 官方參考 |
|---|---|---|---|---|
| 無副作用、無敏感 URL 參數的簡單查詢 | \`GET\` | Query string；或無參數 | 可安全重試／prefetch；參數須驗證 | [RFC 9110 §9.2.1 Safe Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1)、[OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) |
| 查詢條件含敏感資料、複合 DTO 或大量條件 | \`POST\` | JSON Body | 後端 \`@Valid @RequestBody\`；不得因 POST 而省略授權 | [CWE-598](https://cwe.mitre.org/data/definitions/598.html)、[OWASP ASVS 14.2.1](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md) |
| 新增或觸發業務動作 | \`POST\` | JSON Body／multipart | 不得用 GET；重送風險須由業務邏輯處理 | [RFC 9110 §9.2.1 Safe Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1)、[RFC 9110 §9.3.3 POST](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3) |
| 完整／局部修改 | \`POST\` | JSON Body | RDSS 新 API 預設使用 action-style POST；既有 PUT／PATCH 契約可維持 | [RFC 9110 §9.3.3 POST](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3)；POST 為 RDSS 落地決策 |
| 刪除資源 | \`POST\` | JSON Body | RDSS 新 API 預設使用 action-style POST；敏感識別資料放 Body，且必須做物件層級授權；既有 DELETE 契約可維持 | [RFC 9110 §9.3.3 POST](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3)、[OWASP API1:2023 BOLA](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) |
| 檔案下載 | \`GET\` 或 \`POST\` | 無敏感條件可 GET；含敏感條件用 POST Body | 回應依內容決定 \`Cache-Control\`；需驗證下載權限 | [OWASP ASVS 14.2.1／14.3.2](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[OWASP API1:2023 BOLA](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) |

表內官方來源說明通用安全控制；新 API 預設採 action-style POST 是 RDSS 依現況制定的落地規則，不代表 RFC 或 OWASP 強制所有異動一律使用 POST。

### 3.2 RDSS 現階段採用原則

- **既有 API：契約優先。** 前端 method 必須與後端 Controller 的實際 mapping 一致，不得只因本規範發布就單邊改 method。
- **新 API／契約異動：依 RDSS 預設規則選擇。** 簡單非敏感只讀查詢使用 GET；其餘查詢與業務動作使用 POST。除非外部介接契約或架構審查明確要求，新 API 不新增 PUT／PATCH／DELETE。
- **既有 PUT／PATCH／DELETE：契約未異動前維持。** 不得為統一形式而單邊改成 POST；需要改 method 時仍須前後端同步與回歸驗證。
- **POST 查詢可以保留。** RDSS 現有大量查詢使用 POST Body；若條件含敏感資料或是複合 DTO，這仍是正確且可執行的選擇。
- **GET 僅能讀取。** 寄信、登出、更新計數、產檔、儲存、刪除、送審等有副作用操作不得新增為 GET。
- **method 不是授權控制。** 每支 API 仍須依 \`11-頁面權限.md\` 與 \`13-權限模型與最大管理員規範.md\` 驗證身分、功能權限及資料歸屬。

---

## 四、URL 與參數規則

### 4.1 必須遵守

- 敏感資料不得出現在 URL 的任何部分，包含 path、query string、fragment（fragment 不會送至 server，但仍可能留在 client 紀錄）。
- token、API key、session ID、OTP、身分證號、姓名、email 等不得放在 \`@RequestParam\` 或 \`@PathVariable\`。
- 不得以 \`POST /path?account=...\` 規避規則；只要資料仍在 URL 就不合格。
- \`@RequestParam\`／\`@PathVariable\` 必須有長度、格式、範圍與可接受值驗證；Controller 類別需啟用可生效的 method validation。
- 前端不得手工串接 query string；使用 Axios \`params\`，並確認值不屬於敏感資料。
- URL 中的資源 ID 必須搭配後端物件層級授權檢查，不能只判斷「已登入」。

對應依據：[CWE-598](https://cwe.mitre.org/data/definitions/598.html)、[OWASP ASVS 14.2.1](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[OWASP API1:2023 BOLA](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)

### 4.2 範例

\`\`\`text
# ✅ 非敏感代碼查詢
GET /RDP011A03/parentType

# ✅ 含個資的複合查詢（示意端點，非既有 API 契約）
POST /QSP020B01/query
{
  "idNo": "A123456789",
  "name": "王小明",
  "pageNo": 1,
  "pageSize": 15
}

# ❌ POST 仍把敏感資料放在 URL
POST /QSP020B01/query?idNo=A123456789

# ❌ 敏感識別碼放在 path
GET /api/person/A123456789/detail
\`\`\`

若第三方 SSO／OAuth callback 的既定協定無法避免 URL 參數，必須限縮為協定必要欄位、使用短效且不可預測的 code/state、避免記錄完整 URL，並由資安／架構審查確認；不得把此例外套用到一般 RDSS API。

---

## 五、後端實作規範（Spring Boot）

### 5.1 非敏感 GET

\`\`\`java
@RestController
@RequestMapping("/RDP011A03")
public class Rdp011a03Controller {

    @GetMapping("/parentType")
    public ResponseEntity<?> parentType() {
        // 查詢不得改變資料；仍須執行必要的身分與權限檢查
    }
}
\`\`\`

官方參考：[RFC 9110 §9.2.1 Safe Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1)、[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

### 5.2 含敏感／複合條件的 POST 查詢

\`\`\`java
@PostMapping("/query")
public ResponseEntity<?> query(@Valid @RequestBody PersonQueryReq req) {
    // Service 仍須依登入者檢查可查詢的資料範圍
}

public class PersonQueryReq {
    @Size(max = 10, message = "身分證號長度不可超過10字元")
    private String idNo;

    @Size(max = 50, message = "姓名長度不可超過50字元")
    private String name;
}
\`\`\`

官方參考：[CWE-598](https://cwe.mitre.org/data/definitions/598.html)、[OWASP ASVS 14.2.1](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)

### 5.3 禁止用 GET 執行異動

\`\`\`java
// ❌ GET 具有登出／異動副作用
@GetMapping("/logout")
public ResponseEntity<?> logout() { ... }

// ✅ 沿用 RDSS action-style 契約
@PostMapping("/logout")
public ResponseEntity<?> logout() { ... }
\`\`\`

官方參考：[RFC 9110 §9.2.1 Safe Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1)、[RFC 9110 §9.3.3 POST](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3)

### 5.4 驗證要求

1. JSON Body 使用 \`@Valid @RequestBody\` + DTO Bean Validation。（[Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)、[Jakarta Validation 3.1](https://jakarta.ee/specifications/bean-validation/3.1/jakarta-validation-spec-3.1)）
2. \`@RequestParam\`／\`@PathVariable\` 使用可生效的 method validation + 參數標註。（[Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)）
3. 所有字串至少定義最大長度；有固定格式／列舉時再加 \`@Pattern\` 或 enum 驗證。（[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)、[Jakarta Validation 3.1](https://jakarta.ee/specifications/bean-validation/3.1/jakarta-validation-spec-3.1)）
4. 驗證必須在後端執行，前端驗證只負責使用者體驗。（[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)）
5. 不得因現有 \`XssStringJsonDeserializer\` 而省略長度、格式、SQL 參數化或輸出編碼。（[OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)、[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)）

統一例外處理必須涵蓋 \`MethodArgumentNotValidException\` 與 \`HandlerMethodValidationException\`；若既有 Controller 保留類別層級 \`@Validated\` 並透過 AOP 執行 method validation，也須涵蓋 \`ConstraintViolationException\`。驗證失敗應回傳一致的 400 格式，不得落成 500。（[Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)）

含自由文字的查詢優先使用 POST + DTO；若使用 GET，只接受可嚴格白名單驗證的代碼、數字、日期或 enum 類參數，並確認 method validation 與錯誤回應確實生效。（[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)、[OWASP ASVS 14.2.1](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)）

---

## 六、前端實作規範（Vue 3 + Axios + TanStack Query）

### 6.1 非敏感 GET

\`\`\`javascript
export const useParentTypes = () =>
  useQuery({
    queryKey: ['/RDP011A03/parentType'],
    queryFn: () => instanceV2.get('/RDP011A03/parentType'),
  })
\`\`\`

### 6.2 含敏感／複合條件的 POST 查詢

\`\`\`javascript
export const usePersonQuery = criteria =>
  useQuery({
    queryKey: ['/QSP020B01/query', criteria],
    queryFn: () => instanceV2.post('/QSP020B01/query', criteria),
  })
\`\`\`

### 6.3 Query／Mutation 的判斷

- \`useQuery\`：只讀、可重新抓取的操作；即使後端因敏感條件而使用 POST，仍可用 \`useQuery\`。
- \`useMutation\`：會新增、修改、刪除、寄送、送審、產生一次性結果或需由使用者主動觸發的操作。
- 不可只看 GET／POST 決定 Query／Mutation；應看 API 是否有副作用。
- \`queryKey\` 若包含個資，只存在記憶體中且不得另行輸出到 console、持久化 storage 或監控事件；若未來啟用 query cache 持久化，須先重新做敏感資料審查。

套件行為參考：[TanStack Vue Query — Queries](https://tanstack.com/query/latest/docs/framework/vue/guides/queries)、[Mutations](https://tanstack.com/query/latest/docs/framework/vue/guides/mutations)、[Query Keys](https://tanstack.com/query/latest/docs/framework/vue/guides/query-keys)。「依副作用選擇 Query／Mutation」是 RDSS 為避免自動重抓造成異動的使用約束。

前端只能透過 \`src/api/axios.js\` 匯出的 \`instance\`／\`instanceV2\` 呼叫 API，不得另建 Axios instance、不得把 token 放 URL，也不得用 \`console.*\` 輸出 request／response。

---

## 七、日誌、Cache、CSRF 與 method 控管

### 7.1 日誌

- 禁止輸出完整 request、DTO、request body、response、Authorization header 或完整 URL。
- 禁止記錄第二章所列敏感值；錯誤 log 也不得把整包參數帶入。
- 可記錄：功能代碼、結果狀態、筆數、耗時、非敏感 enum／年度、後端產生的 correlation ID。
- POST Body 不會自動進 access log，但應用程式自己 \`log.info("{}", req)\` 仍會洩漏；不得把「改成 POST」視為 log 遮罩。

詳細 Fortify 寫法見 \`12-Fortify掃描規則.md\`。

對應依據：[CWE-532: Insertion of Sensitive Information into Log File](https://cwe.mitre.org/data/definitions/532.html)、[OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

### 7.2 Cache 與安全 headers

- 回應含敏感資料時必須回 \`Cache-Control: no-store\`；檔案下載亦同。
- 全站必須使用 HTTPS；HSTS、Referrer-Policy 與反向代理／閘道的 URL log 遮罩需由部署設定一併確認。
- 在共用 interceptor／gateway 尚未建置全域規則前，開發者不得在文件中宣稱已全域套用；高風險 API 需逐支確認 response header。

對應依據：[OWASP ASVS 14.3.2](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[OWASP HTTP Security Response Headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)

### 7.3 CSRF

- CSRF 風險取決於瀏覽器是否會自動附帶認證資訊，不取決於 method 是否統一 POST。
- RDSS 採前端明確加入 \`Authorization: Bearer ...\`、後端不以 Cookie／HTTP Session 作為登入認證且維持 stateless 時，可依此威脅模型停用 CSRF；\`withCredentials: false\` 只能作為跨來源設定佐證，不能單獨作為停用 CSRF 的理由。
- 若改用 Cookie／Session／SSO Cookie 等瀏覽器自動附帶的認證，或新增可被一般 form 直接送出的認證流程，必須重新威脅建模並啟用適當 CSRF 防護。
- GET 永遠不得執行狀態異動。

對應依據：[OWASP Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

### 7.4 HTTP method 控管

- 每支 Controller 端點必須明確使用 \`@GetMapping\`／\`@PostMapping\`／\`@PutMapping\`／\`@PatchMapping\`／\`@DeleteMapping\`，不得用未限制 method 的 \`@RequestMapping\` 暴露操作。
- 不支援的 method 應回 405；不得以 fallback Controller 接住後改執行其他操作。
- TRACE／TRACK 必須在 servlet container／reverse proxy 停用；OPTIONS／HEAD 是否開放依 CORS、health check 與實際端點需求決定。
- 現有 CORS 允許清單不是安全閘道 allowlist；正式環境仍須驗證 reverse proxy／WAF 設定。

對應依據：[OWASP REST Security — Restrict HTTP methods](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html#restrict-http-methods)、[RFC 9110 §15.5.6 — 405 Method Not Allowed](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.6)

---

## 八、生效範圍與過渡策略

### 8.1 生效範圍

- **新增 API，或異動 method／path／request／response 契約：** 必須完整遵守本規範。
- **未異動的既有 API：** 不因本規範發布就全面轉換 method；若弱掃或人工審查發現問題，另依風險分級處理。
- **因一般功能而觸及既有 API：** P0／P1 或實際弱掃 High／Critical 為 PR 阻擋項目；P2 能低風險完成時一併修正，否則建立安全改善事項並完成風險註記；P3 列入技術債。
- **前後端契約異動：** 必須同批修改、驗證與發布，不得只改單側。
- **共用安全能力：** 在實作、部署及驗證完成前，不得於 PR 或文件宣稱已全域套用。

過渡原則依據：[NIST SSDF — risk-based adoption](https://csrc.nist.gov/projects/ssdf)

### 8.2 不採齊頭式 method 改寫

規範生效不代表立刻把既有 GET、PUT、PATCH 或 DELETE 改成 POST。既有契約可維持；只有新增 API 或經評估確定要異動契約時，才套用 RDSS 的 GET／POST 預設規則。改 method 可能影響 cache、retry、下載、WAF 與外部串接，必須前後端同步修改與驗證。

### 8.3 修正優先序

1. **P0：** URL 含 token、password、session、OTP、API key、身分證號等憑證／高度敏感資料。
2. **P1：** GET 有狀態異動；URL 含姓名、email、帳號、案件資訊等敏感條件；path 使用具業務意義識別碼且授權不足。
3. **P1：** 完整 request／DTO／response 或敏感欄位被寫入 log。
4. **P2：** 敏感回應未設 \`Cache-Control: no-store\`；\`@RequestParam\`／\`@PathVariable\` 缺少驗證。
5. **P3：** 無敏感資料且無副作用的既有 GET；可維持，後續只改善命名、驗證或 cache policy。

每次功能修改採「碰到就檢查」：若本次改動觸及既有 API，依 8.1 的生效範圍與上述優先序處理；未觸及的存量及非阻擋項目另開安全改善任務，不得在沒有評估回歸風險時混入一般功能修正。

---

## 九、PR 檢核清單

- [ ] method 與後端 Controller mapping 一致，且符合操作語意。
- [ ] GET／HEAD 沒有新增、修改、刪除、寄送、送審或其他副作用。
- [ ] URL path／query 不含敏感資料；POST 也沒有用 \`params\` 偷帶敏感值。
- [ ] Body 使用 DTO + \`@Valid\`；URL 參數有長度、格式、範圍／enum 驗證。
- [ ] Service 有登入者、功能權限與資料歸屬檢查，沒有 IDOR。
- [ ] 前端透過既有 Axios instance 呼叫，Query／Mutation 依副作用選擇。
- [ ] 沒有輸出完整 request／DTO／response／token／敏感欄位到 log 或 console。
- [ ] 敏感回應與下載已確認 \`Cache-Control: no-store\`。
- [ ] method 異動已同步修改前後端、API 文件、人工驗證案例及 WAF／proxy 設定（如適用）。
`,nv=`# 6. 文字欄位長度\r
\r
前後端欄位長度驗證需保持一致，確保資料完整性。\r
\r
---\r
\r
## 📋 驗證原則\r
\r
### 前端驗證\r
- 使用 \`max\` 規則限制最大長度\r
- 提供即時錯誤提示訊息\r
- 在表單送出前阻擋不符規範的資料\r
- 提升使用者體驗\r
\r
### 後端驗證\r
- 使用 \`@Size\` 或 \`@Length\` 註解驗證\r
- 防止透過 Swagger 或 API 工具繞過前端驗證\r
- 確保資料庫欄位不會溢位\r
- 回傳明確的錯誤訊息\r
\r
---\r
\r
## ⚠️ 前後端雙重驗證的必要性\r
\r
理論上，前端已做長度限制，後端可不必重複驗證。但實務上，開發者可能透過 Swagger、Postman 等工具直接測試 API，若後端未設定驗證規則，可能會寫入不符合規範的資料至資料庫，造成資料品質問題。\r
\r
✓ **建議：前後端都應設定相同的長度限制，形成雙重防護機制。**\r
\r
---\r
\r
## 💡 前端實際使用範例\r
\r
### 範例 1：主要營業項目（限 200 字）\r
\`\`\`html\r
<app-form-row label="主要營業項目">\r
  <app-form-item\r
    :path="getWorkItemPath"\r
    :rule="[\r
      { required: saveType === 1, message: '請輸入營業項目' },\r
      { max: 200, message: '主要營業項目不可超過200個中文字' },\r
    ]"\r
  >\r
    <app-form-chinese-textarea \r
      v-model:value="getWorkItem" \r
      placeholder="營業項目" \r
    />\r
    <template #notice>以條列式簡述之，限200個中文字以內</template>\r
  </app-form-item>\r
</app-form-row>\r
\`\`\`\r
\r
### 範例 2：產品競爭力說明（限 600 字）\r
\`\`\`html\r
<app-form-row :label="false">\r
  <app-form-item\r
    path="commerce.potentialDesc"\r
    :rule="[\r
      { required: saveType === 1, message: '請輸入產品競爭力說明' },\r
      { max: 600, message: '產品競爭力說明不可超過600個中文字' },\r
    ]"\r
  >\r
    <app-form-chinese-textarea \r
      v-model:value="model.commerce.potentialDesc" \r
      placeholder="產品競爭力說明" \r
    />\r
    <template #notice>以條列式簡述之，限200個中文字以內</template>\r
  </app-form-item>\r
</app-form-row>\r
\`\`\`\r
\r
### 範例 3：其他說明（非必填，限 200 字）\r
\`\`\`html\r
<app-form-item\r
  path="commerce.shareratioDesc"\r
  :rule="[{ max: 200, message: '其他地區市場佔有率說明不可超過200個中文字' }]"\r
>\r
  <app-form-chinese-textarea\r
    v-model:value="model.commerce.shareratioDesc"\r
    placeholder="其他地區市場佔有率說明"\r
  />\r
  <template #notice>以條列式簡述之，限200個中文字以內</template>\r
</app-form-item>\r
\`\`\`\r
\r
### 關鍵說明\r
- \`:rule\` - 驗證規則陣列\r
- \`required\` - 必填驗證（通常依 saveType 動態判斷）\r
- \`max\` - 最大字數限制\r
- \`message\` - 錯誤提示訊息\r
- \`#notice slot\` - 顯示輔助說明文字\r
\r
---\r
\r
## 📏 常見長度規範參考\r
\r
| 欄位類型 | 建議長度 | 說明 |\r
|---|:---:|---|\r
| 標題（Title） | 50 字 | 適合短標題、名稱 |\r
| 摘要（Summary） | 200 字 | 簡短描述、條列說明 |\r
| 內容（Content） | 500 ~ 1000 字 | 詳細描述、長文內容 |\r
| 備註（Remark） | 200 ~ 500 字 | 補充說明 |\r
| 姓名（Name） | 20 ~ 50 字 | 人名、公司名稱 |\r
| 地址（Address） | 100 ~ 200 字 | 完整地址資訊 |\r
\r
---\r
\r
## 🔧 後端驗證範例（Java）\r
\r
\`\`\`java\r
public class CommerceDTO {\r
    \r
    // 主要營業項目 - 最長 200 字\r
    @Size(max = 200, message = "主要營業項目不可超過200個中文字")\r
    private String workItem;\r
    \r
    // 主要獲利來源 - 最長 200 字\r
    @Size(max = 200, message = "主要獲利來源不可超過200個中文字")\r
    private String psource;\r
    \r
    // 產品競爭力說明 - 必填且最長 600 字\r
    @NotBlank(message = "請輸入產品競爭力說明")\r
    @Size(max = 600, message = "產品競爭力說明不可超過600個中文字")\r
    private String potentialDesc;\r
    \r
    // 其他說明 - 非必填，最長 200 字\r
    @Size(max = 200, message = "其他地區市場佔有率說明不可超過200個中文字")\r
    private String shareratioDesc;\r
}\r
\`\`\`\r
\r
> **註：** 使用 \`@Size\` 或 \`@Length\` 註解，確保即使透過 Swagger 測試也無法寫入超長資料。\r
`,tv=`# 7. 上傳格式\r
\r
依檔案大小選擇 FormData 或 Base64。\r
\r
---\r
\r
## 上傳格式\r
\r
| 格式 | 說明 |\r
|---|---|\r
| **FormData** | 適合上傳檔案，支援多種資料類型。其他夾帶資料請後端包成一個 Object |\r
| **Base64** | 適合小型檔案，將檔案轉為字串格式 |\r
\r
---\r
\r
## FormData 使用方式\r
\r
### 有包物件\r
\`\`\`javascript\r
formData.set('req', new Blob([JSON.stringify(omit(modelValue, ['files']))], { type: 'application/json' }))\r
formData.set('file', modelValue.files[0])\r
\`\`\`\r
\r
### 沒包物件\r
\`\`\`javascript\r
formData.set('newsSubject', model.value.newsSubject)\r
formData.set('newsContent', model.value.newsContent)\r
formData.set('newsStartDate', useFormatDate(model.value.newsStartDate))\r
\`\`\`\r
`,rv=`# 8. 下載格式

支援回傳檔名或直接二進位串流。

---

## 回傳格式

### Base64
**適合小型檔案下載**

**優點：**
- 可以回傳其他資訊（如成功訊息）

**缺點：**
- 檔案變大 33%
- 記憶體負擔大

**回傳範例格式：**
\`\`\`json
{
  "statusCode": "200",
  "messageCode": null,
  "message": "執行成功",
  "data": {
    "exportFileData": "77u/LCwsLCzlpKfkuovntIDs...",
    "exportFileName": "大書紀資料明細資料表.csv"
  }
}
\`\`\`

---

### application/octet-stream
**適合大型檔案下載（需要額外處理 response header Content-Disposition 來取得檔名）**

**優點：**
- 效能最佳
- 支援大檔案
- 下載體驗好

**缺點：**
- 無法回傳其他訊息

---

## ODS（ODF）匯出

依報表情境使用共用元件，不要在各報表自行串接 LibreOffice。

| 情境 | 共用元件 |
| --- | --- |
| 一般報表，已用 POI 組好 Workbook | ReportResponseEntityUtils.writeOds(fileName, workbook) |
| 只需要 ODS 位元組，例如多檔 ZIP、讀入既有 xls/xlsx 後轉檔 | OdsWorkbookConverter.toOdsBytes(workbook) |
| 大量清冊（例如萬列以上），避免整份 Workbook 留在記憶體 | OdsStreamWriter，寫入暫存檔後以 ReportResponseEntityUtils.write(...) 回傳 |

### writeOds 的產生方式（兩段式）

| 順序 | 方式 | 說明 |
| --- | --- | --- |
| 1 | LibreOffice 轉檔 | 先將 POI Workbook 寫成 xls/xlsx 暫存檔，再轉成 ODS。 |
| 2 | 純 Java：OdsWorkbookConverter | 上一步準備／轉檔發生例外（如未安裝 LibreOffice、轉檔回傳 null）時，改以 toOdsBytes(workbook) 產生。 |

備援是轉檔策略，不保證 API 一定成功：純 Java 轉換、公式求值、檔案 I/O 仍可能失敗；回應串流開始後的傳輸錯誤也不會重新進入備援。是否實際使用 LibreOffice，須以部署環境與日誌確認，不能由規範推定目前伺服器狀態。

### 純 Java 轉檔的保留範圍（測試重點）

| 項目 | 行為 |
| --- | --- |
| 多工作表、工作表名稱、儲存格顯示文字 | 保留 |
| 合併儲存格、欄寬、列高、隱藏列欄 | 保留 |
| 對齊、字型（名稱／大小／粗斜體／顏色）、框線、底色、數字格式 | 依轉換器支援範圍保留 |
| 頁面方向／紙張／邊界／縮放／置中、頁首頁尾、列印範圍、重複標題列、凍結窗格 | 依轉換器支援範圍保留 |
| 公式 | 只保留計算結果，不保留公式本身；不支援的公式仍可能轉檔失敗 |
| 日期 | 保留顯示文字，輸出為字串；一般數值與布林值保留相應型別 |
| 圖片、圖表、條件式格式、資料驗證、註解、超連結 | 不保留 |

writeOds 的純 Java 備援已保留合併儲存格，不必只為保留合併而改用 buildOdsBytesWithMerge。不是將第一列一律設為標題列，而是依 Workbook 的重複標題列設定處理。

> 依轉換器實作保留不代表與 Excel 完全相容；請比對舊系統報表及新 ODS 的畫面與列印版面，落差回報後端。

數字格式僅解析 Excel 格式字串第一段的小數位、最少整數位、千分位與百分比，不代表所有自訂格式都能完整還原。

### 既有報表路徑

既有 OdsUtils.buildOdsBytes／buildOdsBytesWithMerge 搭配 writeOdsBytes 的路徑仍存在；是否沿用依報表需求判斷。現行 buildOdsBytesWithMerge 呼叫點為 RFM032B24 與 SalaryQueryExcelReport；PTM070B03 已改用 writeOds。

### 大量資料：OdsStreamWriter

每列直接寫入 ZIP 的 content.xml，不在 writer 中累積整張表。支援報表名稱列（跨欄）、欄位標題列（置中、灰底、框線）、資料列（框線、自動換行）；欄寬與可選的 OdsStreamWriter.PageSetup 在建構時指定，所有工作表共用。這不是任意 Workbook 樣式的轉換器；需任意合併、數字格式等完整版面時，使用 writeOds／OdsWorkbookConverter。

查詢端也須逐列或分批讀取，不能先把全部資料查成 List 才交給 writer。寫檔失敗時立即刪除暫存檔；成功時要先關閉 writer 完成 ZIP，再於下載回應的 finally 刪檔，不可在回傳 StreamingResponseBody 前就刪除。

以下是位於可取得 fileInfoService 的下載方法內之片段（該方法須處理或宣告 IOException）；欄位、欄寬、sheetName 與查詢逐列寫入邏輯依報表替換：

\`\`\`java
int[] columnWidths = {20, 40};
String[] titles = {"代碼", "名稱"};
OdsStreamWriter.PageSetup pageSetup = new OdsStreamWriter.PageSetup(
        true, 0.3, 0.3, 0.3, 0.3, 0.2, true, "第 &P 頁／共 &N 頁");
File odsFile = fileInfoService.localFile(FileCatalog.Temp, UUID.randomUUID() + ".ods");
try (OutputStream fileOut = new BufferedOutputStream(new FileOutputStream(odsFile));
        OdsStreamWriter writer = new OdsStreamWriter(fileOut, columnWidths, pageSetup)) {
    writer.beginSheet(sheetName);
    writer.writeHeaderRow(titles);
    // 查詢也採逐列／分批讀取，每取得一列就 writer.writeRow(values)。
} catch (IOException | RuntimeException e) {
    FileUtils.deleteQuietly(odsFile);
    throw e;
}
MediaType odsMediaType = new MediaType(
        "application", "vnd.oasis.opendocument.spreadsheet", StandardCharsets.UTF_8);
return ReportResponseEntityUtils.write(odsMediaType, sheetName + ".ods", outputStream -> {
    try {
        Files.copy(odsFile.toPath(), outputStream);
    } finally {
        FileUtils.deleteQuietly(odsFile);
    }
});
\`\`\`

現行採用：PTM080B04 的明細清冊、PTM080B06。

### 核對依據

2026-12-14 核對後端 \`ReportResponseEntityUtils\`、\`OdsWorkbookConverter\`、\`OdsStreamWriter\` 與上述報表呼叫點。\`27adce606\`（2026-08-28，Logan）改為新版轉換器；\`fc1e0fcab\`（2026-09-09，Logan）包含 PTM070B03 改回 writeOds。

### 前端取檔

- Content-Type：\`application/vnd.oasis.opendocument.spreadsheet\`
- 以 octet-stream 串流回傳，檔名放在 \`Content-Disposition\`（經 URLEncoder 編碼，前端需 decode）
`,ov=`# 9. 下拉選單 API\r
\r
因專案使用 Naive UI 元件庫，前端下拉選單必須使用 \`label\` 及 \`value\` 格式接收資料。\r
\r
---\r
\r
## 📌 重要規範\r
\r
後端提供的下拉選單 API 必須確保前端能直接轉換成 \`{ label, value }\` 格式，以符合 Naive UI 元件需求。\r
\r
---\r
\r
## 資料格式轉換\r
\r
### 後端 API 回傳範例\r
\`\`\`json\r
[\r
  { "dcName": "類別一", "depName": "部門一", "dcCode": "A001" },\r
  { "dcName": "類別二", "depName": "部門二", "dcCode": "A002" }\r
]\r
\`\`\`\r
\r
### 前端轉換處理\r
\`\`\`javascript\r
const originalOptions = computed(() =>\r
  map(toValue(data), item => ({\r
    value: item.dcCode,\r
    label: item.dcName,\r
    name: item.depName\r
  }))\r
)\r
\`\`\`\r
\r
### 最終使用格式\r
\`\`\`json\r
[\r
  { "value": "A001", "label": "類別一", "name": "部門一" },\r
  { "value": "A002", "label": "類別二", "name": "部門二" }\r
]\r
\`\`\`\r
\r
---\r
\r
## 實際應用範例\r
\r
### 下拉選單元件使用\r
\`\`\`vue\r
<template>\r
  <app-form-item :label="label" :path="path" :rule="rule">\r
    <app-form-select\r
      v-model:value="valueModel"\r
      :options="options"\r
      :loading="isFetching"\r
      @search="value => (searchText = value)"\r
    />\r
  </app-form-item>\r
</template>\r
\r
<script setup>\r
import { useCategoryCodeList } from '@/api/ptm/ptm031u11'\r
import { map } from 'lodash-es'\r
\r
// 呼叫 API 取得資料\r
const { isFetching, data } = useCategoryCodeList()\r
\r
// 轉換成 Naive UI 需要的 { value, label } 格式\r
const originalOptions = computed(() =>\r
  map(toValue(data), item => ({\r
    value: item.dcCode,\r
    label: item.dcName,\r
    name: item.depName\r
  }))\r
)\r
\r
const options = computed(() => [\r
  { label: '請選擇', value: '' },\r
  ...toValue(originalOptions)\r
])\r
<\/script>\r
\`\`\`\r
\r
---\r
\r
## 注意事項\r
- **value**：唯一識別值，用於提交表單\r
- **label**：顯示文字，呈現給使用者\r
- 後端 API 應提供清楚的欄位名稱，方便前端轉換\r
- 前端實作時，轉換邏輯統一使用 \`computed\` 處理，確保響應式更新\r
`,iv=`\uFEFF# Graph API 寄信

> 文件版本：1.0.3
> 建立日期：2026-05-08
> 適用環境：local / SIT / UAT
> 狀態：✅ Phase 2 驗收通過，整理為共用寄信架構規範

---

## 目錄

1. 背景說明
2. 架構定位
3. 架構概覽
4. Azure AD App Registration 資訊
5. 環境設定
6. 核心元件說明
7. 寄信執行流程
8. 新增寄信功能實作順序
9. 開發規範
10. 常見錯誤與排除方式
11. 資安注意事項
12. 同事交接清單
13. 測試驗收記錄
14. 本機寄信測試注意事項

---

## 1. 背景說明

原本系統使用 SMTP（Gmail）寄信，改為透過 Microsoft Graph API 以 OAuth 2.0 Client Credentials 流程寄信。

| 項目 | 舊方式 | 新方式 |
|---|---|---|
| 協定 | SMTP / STARTTLS | HTTPS REST API |
| 驗證 | 帳號密碼 | OAuth 2.0 Client Credentials |
| 寄件人 | Gmail 帳號 | 企業信箱（指定 sender mailbox） |
| Admin Consent | 不需要 | ✅ 需要資訊部門核准 |
| 寄送方式 | SMTP 直接寄送 | Microsoft Graph API sendMail |

---

## 2. 架構定位

本功能是系統共用寄信架構，不是單一 API 專用。

後續只要系統有新的寄信功能，原則上都應沿用既有流程：

\`\`\`text
業務 API / Service
    ↓
建立 MailInfo
    ↓
透過 DatabaseMailService / MailProcess 寫入 MAIL_INFO
    ↓
排程 ScheduledMailSendJob 掃描待寄信資料
    ↓
GraphMailSender 透過 Microsoft Graph API 寄出
\`\`\`

### 核心原則

- 業務 Service **不應**直接呼叫 Microsoft Graph API
- 業務 Service **不應**自行取得 OAuth access token
- 業務 Service 只負責建立 \`MailInfo\` 並寫入 \`MAIL_INFO\`
- 實際寄送統一由 \`ScheduledMailSendJob\` 與 \`GraphMailSender\` 處理
- OAuth Token 統一由 \`GraphTokenService\` 管理與快取
- Graph API Request Body 統一由 \`GraphMailRequestFactory\` 轉換
- 寄信成功後統一更新 \`MAIL_INFO.status = 'Y'\`

---

## 3. 架構概覽

### 寄信流程

\`\`\`text
業務功能呼叫（例如 sendMailToUnit，或其他需要寄信的 Service）
        ↓
建立 MailInfo
        ↓
DatabaseMailService.apply() / applyReturnId()
        ↓ 寫入 DB
MAIL_INFO (status='N')
        ↓ 排程每 20 秒掃描
ScheduledMailSendJob.produceQueue()
        ↓ 排程每 30 秒消費
ScheduledMailSendJob.consumeQueue()
        ↓
GraphMailSender.send(mailInfo)
        ↓
GraphTokenService.getAccessToken()   → OAuth Token（含快取）
        ↓
GraphMailRequestFactory.build()      → MailInfo 轉 Graph API JSON
        ↓
POST https://graph.microsoft.com/v1.0/users/{sender}/sendMail
        ↓
MAIL_INFO status 更新為 'Y' ✅
\`\`\`

### 元件職責一覽

| 元件 | 位置 | 職責 |
|---|---|---|
| \`GraphMailProperties\` | \`config/properties/\` | 讀取 yml 設定，例如 tenant-id、client-id、client-secret、sender-address |
| \`GraphTokenService\` | \`service/sys/mail/\` | 取得 OAuth access token，含快取與到期前 60 秒更新機制 |
| \`GraphMailRequestFactory\` | \`service/sys/mail/\` | 將 MailInfo 轉換成 Graph API sendMail request body |
| \`GraphMailSender\` | \`service/sys/mail/\` | 呼叫 Graph API 實際寄信，含 401 自動重試 |
| \`ScheduledMailSendJob\` | \`schedule/\` | 批次排程：生產者每 20 秒掃描，消費者每 30 秒寄送 |
| \`DatabaseMailService\` | \`service/sys/\` | 業務層寄信入口，寫入 MAIL_INFO |
| \`MailProcess\` | \`service/sys/\` | 封裝信件模板、資料填充與 MailInfo 建立流程 |

---

## 4. Azure AD App Registration 資訊

> ⚠️ \`client-secret\` 為機敏資訊，請勿 commit 進 Git，請透過安全管道取得。

| 項目 | 值 | 機敏程度 |
|---|---|---|
| Tenant ID | \`54aa2fea-ecb3-4c71-80b3-de9a356e77c1\` | 🟡 內部資訊 |
| Client ID | \`b6df8fec-2fdb-4d95-8838-7f459ebbc891\` | 🟡 內部資訊 |
| Client Secret | 請向負責人或資訊部門取得「用戶端認證」 | 🔴 機敏，勿外洩 |
| Sender Address | 依環境設定；本機測試必須使用已獲 Exchange Online 外寄授權的個人公司信箱 | 🟡 內部資訊 |
| OAuth Scope | \`https://graph.microsoft.com/.default\` | 🟡 內部資訊 |
| Required Permission | \`Mail.Send\` | 🟡 內部資訊 |
| Admin Consent 狀態 | ✅ Mail.Send 已核准 | — |

---

## 5. 環境設定

### 本機開發（application-local.yml）

> ⚠️ \`application-local.yml\` 已加入 \`.gitignore\`，不會被 commit。

\`\`\`yaml
microsoft:
  graph:
    enabled: true
    tenant-id: 54aa2fea-ecb3-4c71-80b3-de9a356e77c1
    client-id: b6df8fec-2fdb-4d95-8838-7f459ebbc891
    client-secret: 請向負責人取得後填入此處
    # NCATEST@iisigroup.com 目前未獲 Exchange Online 外寄寄件者授權。
    # 本機寄信測試請改成自己的、已授權公司信箱；收件者仍可使用既有測試帳號。
    sender-address: your.name@iisigroup.com
    scope: https://graph.microsoft.com/.default

scheduling:
  mail:
    enabled: true   # 開啟後排程才會自動寄信，測試完建議改回 false
\`\`\`

### SIT / UAT 環境（application-sit.yml）

\`\`\`yaml
microsoft:
  graph:
    enabled: true
    tenant-id: 54aa2fea-ecb3-4c71-80b3-de9a356e77c1
    client-id: b6df8fec-2fdb-4d95-8838-7f459ebbc891
    client-secret: \${GRAPH_CLIENT_SECRET}   # 環境變數注入，不可明文寫入
    # 必須使用已獲 Exchange Online 授權的外寄信箱
    sender-address: \${GRAPH_SENDER_ADDRESS}
    scope: https://graph.microsoft.com/.default

scheduling:
  mail:
    enabled: false   # SIT 預設關閉，避免誤發信
\`\`\`

### 排程開關說明

| \`scheduling.mail.enabled\` | 效果 |
|---|---|
| \`true\` | 排程啟動，自動掃描 \`MAIL_INFO\` 並寄信 |
| \`false\` | 排程不啟動，信件會寫入 DB 但不會寄出 |

---

## 6. 核心元件說明

### GraphTokenService

Token Endpoint：\`https://login.microsoftonline.com/{tenantId}/oauth2/v2.0/token\`

- Token 到期前 60 秒自動重新取得
- 收到 401 時呼叫 \`clearCache()\` 清除快取後重試一次
- 不可將 access token 完整寫入 log

### GraphMailRequestFactory

| \`MailInfo\` 欄位 | Graph API 對應 |
|---|---|
| \`mailSubject\` | \`message.subject\` |
| \`mailContent\` | \`message.body.content\`，自動判斷 HTML / Text |
| \`mailTo\` | \`message.toRecipients\`，逗號分隔，自動去重 |
| \`mailCc\` | \`message.ccRecipients\` |
| \`mailBcc\` | \`message.bccRecipients\` |
| 附件（DB） | \`message.attachments\`，base64 編碼 |

### GraphMailSender

\`\`\`text
取得 token → 呼叫 Graph API
    → 若 401 → clearCache() → 重新取 token → 重試一次
    → 若成功 → 回傳成功
    → 若其他錯誤 → 拋出 GraphMailException
\`\`\`

---

## 7. 寄信執行流程

### Step 1：業務層寫入 MAIL_INFO

\`\`\`java
// 方式 A：直接 apply，不需要 ID
MailInfo mailInfo = new MailInfo();
mailInfo.setMailTo("receiver@example.com");
mailInfo.setMailSubject("信件主旨");
mailInfo.setMailContent("<p>信件內容</p>");
databaseMailService.apply(mailInfo);

// 方式 B：applyReturnId，需要後續處理附件時使用
databaseMailService.applyReturnId(mailInfo);
// mailInfo.getId() 已有值，可用來新增附件記錄
\`\`\`

### Step 2：排程自動寄信

| 排程 | 職責 |
|---|---|
| 每 20 秒 | \`produceQueue()\` 從 DB 撈 \`status='N'\` 的信放入 Queue |
| 每 30 秒 | \`consumeQueue()\` 從 Queue 取信，呼叫 \`GraphMailSender.send()\` |
| 寄送成功 | 更新 \`MAIL_INFO.status = 'Y'\` |
| 寄送失敗 | 記錄 log，不影響其他信件繼續處理 |

### Step 3：確認寄出

\`\`\`sql
SELECT ID, MAIL_TO, MAIL_CC, MAIL_SUBJECT, STATUS, CREATION_DATE, MODIFY_DATE
FROM MAIL_INFO
ORDER BY CREATION_DATE DESC;
-- STATUS: N=待寄出 / Y=已寄出 / X=已作廢
\`\`\`

---

## 8. 新增寄信功能實作順序

**Step 1** — 確認寄信觸發點（哪個業務事件需要寄信）

**Step 2** — 確認收件人來源（TO / CC / BCC 從哪裡取得）；查無收件人時直接回傳訊息，不寫入 MAIL_INFO

**Step 3** — 建立 MailInfo；\`mailTo\` 必填；CC 不可拆成沒有 TO 的獨立筆

**Step 4** — 寫入 MAIL_INFO
\`\`\`java
databaseMailService.apply(mailInfo);           // 不需要 ID
databaseMailService.applyReturnId(mailInfo);   // 需要 ID（例如附件）
mailProcess.execute("TemplateName", dataMap);  // 使用信件模板
\`\`\`

**Step 5** — 由排程自動寄出，業務功能不需直接呼叫 \`GraphMailSender\`

**Step 6** — 驗證：MAIL_TO 正確、CC 未被拆成空 TO 資料、STATUS 由 N → Y、實際信箱收到信

---

## 9. 開發規範

### 正確的 MailInfo 設定方式

\`\`\`java
// ✅ 正確：一筆 MailInfo，TO 和 CC 寫在同一筆
MailInfo mailInfo = new MailInfo();
mailInfo.setMailTo("receiver@example.com");
mailInfo.setMailCc("cc@example.com");
databaseMailService.setCommonMailInfo(mailInfo);
databaseMailService.apply(mailInfo);
\`\`\`

\`\`\`java
// ❌ 錯誤：將 CC 拆成獨立一筆，且沒有 mailTo
// → mailTo=null 的那筆永遠寄不出去，排程無限重試！
MailInfo ccMailInfo = new MailInfo();
ccMailInfo.setMailCc("cc@example.com");
databaseMailService.apply(ccMailInfo);
\`\`\`

### 防呆規範（必須加入）

\`\`\`java
// 防呆1：查無收件對象時，提早回傳
if (receiverList == null || receiverList.isEmpty()) {
    log.warn("查無符合條件的收件者，不寄出任何信件");
    return ReturnMessage.getFailedInstance("查無符合條件的收件者，未寄出任何信件", null);
}

// 防呆2：信箱為空時跳過
for (Receiver receiver : receiverList) {
    if (StringUtils.isBlank(receiver.getEmail())) {
        log.warn("帳號={} 信箱為空，跳過寄信", receiver.getAccount());
        continue;
    }
}
\`\`\`

---

## 10. 常見錯誤與排除方式

### Graph API 錯誤碼

| HTTP 狀態碼 | 常見原因 | 建議處理 |
|---|---|---|
| \`400 Bad Request\` | request body 格式錯誤、收件人格式錯誤、附件 base64 錯誤 | 檢查 GraphMailRequestFactory 產出的 JSON、收件人 email、附件內容 |
| \`401 Unauthorized\` | access token 遺失 / 過期 / 無效，或 client-secret 錯誤 | 確認 tenant-id / client-id / client-secret；系統自動重試一次 |
| \`403 Forbidden\` | Mail.Send／Admin Consent 不足，或 sender mailbox 未獲 Exchange Online 外寄授權 | 同時確認 Azure App Registration 權限與 sender mailbox 的 Exchange 外寄授權 |
| \`404 Not Found\` | sender mailbox 不存在或 sender address 錯誤 | 確認 sender-address 是否為可寄信的 Exchange mailbox |
| \`429 Too Many Requests\` | 短時間內請求過多，Graph API 節流 | 依 Retry-After 秒數等待後重試 |
| \`500 / 502 / 503 / 504\` | Microsoft Graph 或 Microsoft 365 服務端暫時異常 | retry with backoff；持續發生請資訊部門確認服務狀態 |

### 排程無限重試（mailTo=null）

\`\`\`sql
-- 查看待寄出記錄
SELECT ID, MAIL_TO, MAIL_CC, STATUS, CREATION_DATE
FROM MAIL_INFO
WHERE STATUS = 'N'
ORDER BY CREATION_DATE DESC;

-- 確認是異常資料後，將其作廢（建議加日期條件）
UPDATE MAIL_INFO
SET STATUS = 'X', MODIFY_USER = 'MANUAL_CANCEL', MODIFY_DATE = GETDATE()
WHERE STATUS = 'N'
  AND CREATION_DATE >= '2026-05-07';
\`\`\`

---

## 11. 資安注意事項

| 項目 | 規範 |
|---|---|
| \`client-secret\` | 🔴 絕對不可 commit 進 Git |
| \`access_token\` | 🔴 不可完整寫入 log |
| \`application-local.yml\` | 已加入 \`.gitignore\`，本機設定不會上傳 |
| \`GraphManualIntegrationTest.java\` | 若含明文 secret，應加入 \`.gitignore\` |
| SIT / UAT 的 secret | 透過環境變數 \`\${GRAPH_CLIENT_SECRET}\` 注入，由 IT / DevOps 設定 |
| 完整憑證清單 | 參閱 **azure_graph_mail_server_credentials_inventory_full.md**，向 **PG Leader 或 PM** 取得 |

---

## 12. 同事交接清單

| 資訊 | 說明 | 建議窗口 |
|---|---|---|
| Client Secret / 用戶端認證 | 實際填入 client-secret 的值 | 負責人、資訊部門 |
| SIT / UAT \`GRAPH_CLIENT_SECRET\` 設定 | 部署環境的 secret 注入 | IT / DevOps |
| Mail.Send Admin Consent | 確認 Azure 權限已核准 | 資訊部門 / Azure AD 管理者 |
| Sender mailbox 狀態 | 確認寄件信箱存在且可使用 | 資訊部門 / Exchange 管理者 |
| 排程開關 | 確認各環境是否允許自動寄信 | PM / SA / IT / DevOps |

---

## 13. 測試驗收記錄

| 階段 | 測試類別 | 日期 | 結果 |
|---|---|---|---|
| Phase 1：取得 OAuth Token | \`GraphTokenServiceCacheTest\`（2 tests） | 2026-05-06 | ✅ Token 取得成功，快取機制正常 |
| Phase 2：完整寄信測試 | \`GraphManualIntegrationTest\` | 2026-05-07 | ✅ 202 Accepted，收件信箱確認收到 |
| 整合測試：sendMailToUnit | \`POST /QSP042b02/sendMailToUnit\` | 2026-05-07 | ✅ 寄出完成，CC Bug 已修正，防呆已新增 |

> \`sendMailToUnit\` 是本次驗收使用的業務 API 範例，後續其他寄信功能仍應沿用相同的共用流程。

---

## 14. 本機寄信測試注意事項

### 14.1 寄件者與收件者

目前 \`NCATEST@iisigroup.com\` 在 Exchange Online **沒有被授權作為外寄寄件者**。若將它設為
\`microsoft.graph.sender-address\`，即使 OAuth Token 與 Graph API \`Mail.Send\` 權限正常，
Exchange Online 仍可能阻擋寄送。

本機測試建議：

- **寄件者（sender-address）**：改成測試人員自己的、已獲外寄授權的公司信箱。
- **收件者（MAIL_TO）**：可以維持原本的測試帳號／測試信箱。
- 測試完成後，還原個人本機設定；不可把個人信箱或本機 yml 設定 commit 進 Git。
- 若收到 \`403 Forbidden\`，除了檢查 App Registration 的 \`Mail.Send\`，還要確認 sender mailbox
  是否被 Exchange Online 授權作為外寄寄件者。

### 14.2 暫時排除既有待寄信件

為避免測試自己的寄信功能時，排程同時寄出其他既有 \`STATUS='N'\` 信件，可以先記錄所有 ID，
再將它們暫時標記為 \`X\`。\`X\` 代表「作廢／排除」，**不是已發送**；已發送狀態是 \`Y\`。

> ⚠️ 必須先保存步驟 1 的 \`CNT\` 與 \`ID_LIST\`，確認保存成功後才能執行步驟 2。
> 所有步驟必須在同一個測試環境資料庫執行；測試結束後只還原原先保存的 ID。

\`\`\`sql
-- 步驟 1：撈出並保存既有待寄資料的筆數與 ID 清單
SELECT COUNT(*) AS CNT,
       STRING_AGG(CAST(ID AS VARCHAR(MAX)), ',') AS ID_LIST
FROM dbo.MAIL_INFO
WHERE STATUS = 'N';

-- 步驟 2：確認 CNT 與 ID_LIST 已複製存檔後，暫時排除既有待寄資料
DECLARE @EXPECTED_COUNT INT = 貼上步驟 1 的 CNT;
BEGIN TRANSACTION;

UPDATE dbo.MAIL_INFO
SET STATUS = 'X'
WHERE STATUS = 'N';

IF @@ROWCOUNT <> @EXPECTED_COUNT
BEGIN
    ROLLBACK;
    THROW 50001, '排除筆數與步驟 1 的 CNT 不一致，已回滾', 1;
END;

COMMIT;

-- 步驟 3：測試結束後，只還原步驟 1 保存的 ID
DECLARE @EXPECTED_COUNT INT = 貼上步驟 1 的 CNT;
BEGIN TRANSACTION;

UPDATE dbo.MAIL_INFO
SET STATUS = 'N'
WHERE ID IN (貼上步驟 1 的 ID_LIST)
  AND STATUS = 'X';

IF @@ROWCOUNT <> @EXPECTED_COUNT
BEGIN
    ROLLBACK;
    THROW 50002, '還原筆數與步驟 1 的 CNT 不一致，已回滾', 1;
END;

COMMIT;
\`\`\`

若 \`UPDATED_COUNT\`／\`RESTORED_COUNT\` 與原 \`CNT\` 不一致，應先 \`ROLLBACK\` 並重新確認環境、ID清單
與資料狀態，不可直接擴大 UPDATE 條件。

---

> 💡 **一句話總結：** 後續任何需要寄信的業務功能，建立 \`MailInfo\` 並寫入 \`MAIL_INFO\`，由排程與 \`GraphMailSender\` 統一透過 Microsoft Graph API 寄送即可，不需在各業務 API 中自行呼叫 Graph API 或取得 OAuth Token。
`,av=`# 頁面權限

> 建立日期：2026-05-08
> 適用：所有後端工程師，包含接手新功能開發者

---

## 目錄

1. 整體架構
2. 核心資料表
3. 角色（Role）系統
4. URI 比對規則（normalization）
5. 快取機制
6. 新增頁面權限 SOP（Step 1～5）
7. VISIBILITY vs RDSYS_PERMISSION_USER 使用時機
8. 前端權限與頁面路由對應機制
9. 常見錯誤排查
10. 異動驗證 Checklist
11. 主要程式碼位置速查
12. 個人權限設定檔連動（RDSYS_PERMISSION_SETUP）
13. 「帳號功能權限設定」能改什麼、不能改什麼

---

## 1. 整體架構

\`\`\`text
HTTP 請求
    │
    ▼
[1] JwtTokenFilter              → 驗證 JWT Token，解析使用者身份，注入 SecurityContext
    │
    ▼
[2] Spring Security             → 確認使用者是否已登入（hasAnyAuthority 規則）
    │
    ▼
[3] WebUriAuthorizationFilter   → 比對請求 URI 與使用者角色擁有的 FUNC_CODE，決定是否放行
    │
    ▼
[4] Controller / Service        → 業務邏輯內部可再依角色細分行為（如 isRdssOffice()）
\`\`\`

---

## 2. 核心資料表

### RDSYS_PERMISSION（功能頁面主檔）

Entity：\`moi.rdss.platform.entity.RdsysPermission\`

| 欄位 | 型別 | 說明 |
|---|---|---|
| \`SN\` | DECIMAL(10) | 主鍵，流水號 |
| \`FUNC_CODE\` | VARCHAR(15) | 功能代碼（如 QSP042B02）— 核心欄位 |
| \`ACTION_PATH\` | NVARCHAR(60) | 功能路徑，對應前端頁面路由。格式 \`/{模組前綴}/{頁面名稱}Action.do\`，前端去掉 \`Action.do\` 後與路由比對（第 8 節）。上層選單填 NULL |
| \`NAME_TEXT\` | NVARCHAR(80) | 選單顯示名稱 |
| \`PARENT_SN\` | DECIMAL(10) | 上層選單的 SN（NULL 表示根節點） |
| \`ITEM_ORDER\` | DECIMAL(6) | 選單排序 |
| \`VISIBILITY\` | DECIMAL(1) | 全域顯示開關：1 = 開放，0 = 全域關閉 |
| \`LINK_DISABLE\` | DECIMAL(1) | 連結是否停用 |
| \`CERT_USAGE\` | DECIMAL(2) | 是否啟用憑證：0=否，1=是，-1=強制 |

### RDSYS_PERMISSION_USER（角色與功能對應表）

Entity：\`moi.rdss.platform.entity.RdsysPermissionUser\`

> ⚠️ 重要：
> - \`ACCOUNT\` 欄位儲存字串 \`'NULL'\`（4個字元），不是 SQL NULL，代表「適用整個 USER_TYPE」
> - \`S_TIME_ZONE\` / \`E_TIME_ZONE\` 為 NOT NULL 欄位，無時區限制時必須填字串 \`'NULL'\`

| 欄位 | 說明 |
|---|---|
| \`PERMISSION_SN\` | 對應 RDSYS_PERMISSION.SN |
| \`USER_TYPE\` | 角色代碼，對應 Role enum 的 accType |
| \`ACCOUNT\` | 字串 \`'NULL'\` = 角色預設權限；填實際帳號 = 個人特殊權限 |
| \`START_TIME\` / \`STOP_TIME\` | 權限起迄時間（可為 SQL NULL） |
| \`S_TIME_ZONE\` / \`E_TIME_ZONE\` | NOT NULL 欄位，無時區限制時填字串 \`'NULL'\` |

### RDSYS_PERMISSION_SETUP（個人權限設定檔）

Entity：\`moi.rdss.platform.entity.RdsysPermissionSetup\`

後台「系統管理 > 帳號管理 > 帳號功能權限設定」的勾選資料，使用者也稱「功能權限表」。只記個人授權，不記角色授權、功能角色、起訖時間。

| 欄位 | 說明 |
|---|---|
| \`ACCOUNT\` | 帳號（主鍵之一） |
| \`FUNC_CODE\` | 功能代碼（主鍵之一）。靠它對回 \`RDSYS_PERMISSION\`，所以功能代碼必須唯一 |
| \`ACTION_PATH\` | 功能路徑，\`RDSYS_PERMISSION\` 同代碼那一筆的複本。只用在下載檔與「系統權限資料重設」的差異比對 |
| \`NAME_TEXT\` | 功能名稱，用途同上 |

> ⚠️ 畫面「儲存」與「系統權限資料重設」都會依這張表重建 \`RDSYS_PERMISSION_USER\` 的個人授權。改個人授權、功能代碼、頁面名稱或路徑時，要依第 12 節一起改這張表。

---

## 3. 角色（Role）系統

位置：\`moi.rdss.platform.enumeration.Role\`

### 主要角色（RoleType = T）

| accType | Role 名稱 | 說明 |
|---|---|---|
| 2 | ROLE_NCA | 研發替代役管理帳號 |
| 3 | ROLE_NCA_DIRECTOR | 役政司主管帳號 |
| 4 | ROLE_COMPANY | 用人單位 |
| 11 | ROLE_STUDENT | 學生 |
| 14 | ROLE_COMPANY_ASKING | 員額申請單位 |
| 17 | ROLE_RDSS_OFFICE | 專案辦公室 |
| 18 | ROLE_RDSSMAN | 研發替代役男 |
| 21 | ROLE_RDSS_OFFICE_PARTNER | 合作單位 |
| 23 | ROLE_NCA_NORMAL | 內政部一般帳號 |

### 功能權限角色（RoleType = F）

| accType | Role 名稱 | 說明 |
|---|---|---|
| 29 | ROLE_RDSS_OFFICE_SYSOP | 專案辦公室系統管理人員 |
| 30 | ROLE_RDSS_OFFICE_ADMIN | 專案辦公室管理人員 |
| 60 | ROLE_REC_UNIT | 收件執行單位 |
| 61 | ROLE_EXAM_HANDLE_UNIT | 審查作業執行單位 |
| 90 | ROLE_RFM_ADMIN | 基金管理負責人 |
| 181 | ROLE_QSP_ADMIN | 帳號啟用權限 |

---

## 4. URI 比對規則（normalization）

\`WebUriAuthorizationFilter\` 將請求 URI 正規化後，與 FUNC_CODE 前 6 碼做 \`startsWith\` 比對。

> ⚠️ 關鍵：只取 FUNC_CODE 前 6 碼，代表同模組下所有子頁面共用模組前綴授權。
>
> ⚠️ 個人權限限制：目前 \`RdsysPermissionRepository.selectFunctionCodeByRole\` 只依
> \`RDSYS_PERMISSION_USER.USER_TYPE\` 查 FUNC_CODE，沒有依 \`ACCOUNT\` 過濾。
> 個人 \`ACCOUNT\` 權限可以控制 \`/RDP022A01/permission\` 的 menu，但同一筆資料的
> FUNC_CODE 可能被相同 USER_TYPE 的其他帳號用於 URI 放行。需要逐帳號 API 隔離時，
> 必須同步改為帳號感知的授權查詢與快取鍵，不能只調整 DB。

\`\`\`java
// 例：/adm_011b04/showPermissions
// 1. 去除開頭 '/'   → adm_011b04/showPermissions
// 2. 轉大寫         → ADM_011B04/SHOWPERMISSIONS
// 3. 去除第 4 位 '_' → ADM011B04/SHOWPERMISSIONS
// 比對 FUNC_CODE 前 6 碼：ADM011 → startsWith 符合 ✅

private String normalization(String str) {
    StringBuilder sb = new StringBuilder(StringUtils.upperCase(str));
    if (sb.length() > 1 && sb.charAt(0) == '/') sb.deleteCharAt(0);
    if (sb.length() > 3 && sb.charAt(3) == '_') sb.deleteCharAt(3);
    return sb.toString();
}
\`\`\`

---

## 5. 快取機制

> ⚠️ \`functionCodesCacheStore\` 過期時間為 **7 天**，登出登入不會清除。
> 修改 \`RDSYS_PERMISSION_USER\` 後，必須重啟服務（Jenkins 重新部署）才會生效。

| 快取 | Key | Value | 用途 |
|---|---|---|---|
| \`authenticationCacheStore\` | account | Authentication | 快取使用者 Authentication |
| \`functionCodesCacheStore\` | role (accType string) | List\\<String\\> | 快取每個 Role 對應的 FUNC_CODE 前 6 碼 |

---

## 6. 新增頁面權限 SOP

### Step 1　確認 FUNC_CODE 命名

格式：\`{模組前綴 3碼}{功能群組 3碼}{頁面代碼 3碼}\`，例如 \`QSP042B03\`

| 前綴 | 模組說明 |
|---|---|
| RDP | 一般公開頁面 |
| ADM | 行政管理 |
| PNR | 員額申請／審查 |
| QSP | 甄選作業 |
| REM | 役男管理 |
| MTM | 管訓作業 |
| PTM | 役男薪資 |
| AEP | 績效評核 |
| RFM | 基金管理 |

情境 B — 查詢未使用群組代碼：

\`\`\`sql
SELECT DISTINCT SUBSTRING(FUNC_CODE, 1, 6) AS GROUP_CODE
FROM RDSYS_PERMISSION
WHERE FUNC_CODE LIKE 'QSP%'
ORDER BY GROUP_CODE;
\`\`\`

### Step 2　在 RDSYS_PERMISSION 新增頁面資料

> ⚠️ \`ACTION_PATH\` 照第 8 節的格式填 \`/{模組前綴}/{頁面名稱}Action.do\`，由前端資料夾結構決定，填之前先跟前端確認。填成功能代碼的值（例 \`QSP042B03\`）前端永遠比對不到，會顯示 403。
> 例外：只用來放行 API、不顯示在選單的隱藏列（\`VISIBILITY = 0\`，例 SN 548～550），前端不會用它開頁面，\`ACTION_PATH\` 可以照舊填功能代碼的值。
> **注意**：後端 \`normalization\` 比對的對象是實際 HTTP 請求 URI（即 Controller 的 \`@RequestMapping\` 路徑），不是 \`ACTION_PATH\` 欄位本身。API 回 403 的直接原因是 Controller 路徑未對應 FUNC_CODE；頁面一進去就 403 才是 ACTION_PATH 填錯。

\`\`\`sql
SELECT MAX(SN) FROM RDSYS_PERMISSION;
SELECT * FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03';

INSERT INTO RDSYS_PERMISSION (
    SN, FUNC_CODE, ACTION_PATH, NAME_TEXT, DESCRIPTION,
    PARENT_SN, ITEM_ORDER, VISIBILITY, LINK_DISABLE, LINK_PARAMETER, CERT_USAGE
) VALUES (
    999,
    'QSP042B03',
    '/qsp/qsp042b03Action.do',  -- ★ ACTION_PATH 照第 8 節格式，由前端資料夾結構決定
    '新頁面名稱', '功能說明文字',
    (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B02'),
    10, 1, 0, NULL, 0
);
\`\`\`

### Step 3　在 RDSYS_PERMISSION_USER 新增角色權限

\`\`\`sql
SELECT * FROM RDSYS_PERMISSION_USER
WHERE PERMISSION_SN = (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03')
  AND USER_TYPE = 17;

INSERT INTO RDSYS_PERMISSION_USER (
    PERMISSION_SN, USER_TYPE, ACCOUNT, START_TIME, STOP_TIME, S_TIME_ZONE, E_TIME_ZONE
) VALUES (
    (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03'),
    17, 'NULL', NULL, NULL, 'NULL', 'NULL'
);
\`\`\`

### Step 4　建立 Controller

\`\`\`java
// normalization('/QSP042B03/queryList') → 'QSP042B03/QUERYLIST'
// findFunctionCodesByRole 回傳前 6 碼：'QSP042'
// startsWith 符合 ✅

@RestController
@RequestMapping("/QSP042B03")
public class Qsp042b03Controller {
    @PostMapping("/queryList")
    public ResponseEntity<?> queryList(...) { ... }
}
\`\`\`

### Step 5　Service 內的角色細分（選用）

\`\`\`java
AccountDetails accountDetails = (AccountDetails) authentication.getPrincipal();

if (accountDetails.isRdssOffice()) {
    // 專案辦公室：可看全部資料
} else if (accountDetails.isNCAAccount()) {
    // 役政司：只能看自己管轄的資料
}
\`\`\`

---

## 7. VISIBILITY vs RDSYS_PERMISSION_USER 使用時機

| 需求 | 應調整的位置 |
|---|---|
| 讓某個角色看不到某頁面 | 刪除 RDSYS_PERMISSION_USER 中該角色的對應資料 |
| 讓某個特定帳號才能看到 | 在 RDSYS_PERMISSION_USER 中加入指定 ACCOUNT，並在 RDSYS_PERMISSION_SETUP 加同帳號、同 FUNC_CODE 一筆（第 12 節） |
| 收回某個帳號的個人授權 | 刪除 RDSYS_PERMISSION_USER 中該帳號的對應資料，並刪 RDSYS_PERMISSION_SETUP 同帳號、同 FUNC_CODE 那一筆（第 12 節） |
| 讓所有角色都看不到（暫停功能） | 將 RDSYS_PERMISSION.VISIBILITY 設為 0 |
| 恢復頁面可見 | 將 RDSYS_PERMISSION.VISIBILITY 設為 1，並確認 RDSYS_PERMISSION_USER 有對應資料 |

> 🔴 不要用 \`VISIBILITY = 0\` 調整單一角色權限，這是全域關閉。

---

## 8. 前端權限與頁面路由對應機制

### 整體流程

\`\`\`text
登入
 ↓
後端 /RDP022A01/permission 回傳 permissions 陣列
 ↓
前端將每筆 actionPath 轉換成 href（存入 Local Storage）
 ↓
使用者進入任一頁面
 ↓
前端比對 href === 當前路由路徑
 ↓
相符 → 有權限；不符 → 顯示 403
\`\`\`

### 前端轉換邏輯（src/store/auth.js）

\`\`\`js
href: permission.actionPath?.replace('Action.do', '')

hasPermission = path =>
  flattenMenus.some(({ href }) => href === path)
\`\`\`

### 前端路由產生規則（unplugin-vue-router File-based Routing）

| 前端檔案位置 | 自動產生路由 |
|---|---|
| \`src/private/std/studentResumeQuery/index.vue\` | \`/std/studentResumeQuery\` |
| \`src/private/work/personQuery/index.vue\` | \`/work/personQuery\` |
| \`src/private/test/tst001a01/index.vue\` | \`/test/tst001a01\` |

### 後端 actionPath 填寫規則

格式：\`/{模組前綴}/{頁面名稱}Action.do\`，replace 後必須與前端路由**完全相符**。

| 後端 actionPath | replace 後 | 對應前端檔案 |
|---|---|---|
| \`/std/studentResumeQueryAction.do\` | \`/std/studentResumeQuery\` | \`src/private/std/studentResumeQuery/index.vue\` |
| \`/work/personQueryAction.do\` | \`/work/personQuery\` | \`src/private/work/personQuery/index.vue\` |
| \`/test/tst001a01Action.do\` | \`/test/tst001a01\` | \`src/private/test/tst001a01/index.vue\` |

### 現有模組前綴對照表

| 模組前綴 | 對應功能 |
|---|---|
| \`/admin\` | 系統管理 |
| \`/aep\` | 管考獎懲 |
| \`/auth\` | 帳號驗證 |
| \`/info\` | 資訊需求 |
| \`/mtm\` | 受訓管理 |
| \`/pnask\` | 員額申請 |
| \`/pnexam\` | 員額審查 |
| \`/qsp\` | 甄選作業 |
| \`/rem\` | 成效管理 |
| \`/rfm\` | 基金管理 |
| \`/std\` | 甄選 / 學生 |
| \`/work\` | 役男管理 |
| \`/test\` | 測試用（需同步更新 authPaths） |

### actionPath 常見錯誤

\`\`\`text
// ❌ 後端 actionPath = "TST001A01"
"TST001A01" → replace 後仍為 "TST001A01"（無 / 開頭）→ 永遠比對不到 → 403

// ✅ 後端 actionPath = "/test/tst001a01Action.do"
"/test/tst001a01Action.do" → replace 後為 "/test/tst001a01" → 符合前端路由 → 通過
\`\`\`

修正後同步事項：
1. 後端將 \`actionPath\` 改為正確格式
2. 前端建立對應路由檔案
3. 前端 \`src/router/index.js\` 的 \`authPaths\` 加入新模組前綴
4. **必須重新登入**以刷新 Local Storage 中的 permissions 快取

---

## 9. 常見錯誤排查

| 症狀 | 可能原因 | 解法 |
|---|---|---|
| DB 設定正確但仍 403 | Controller \`@RequestMapping\` 路徑未對應 FUNC_CODE | normalization 比對的是請求 URI，Controller 路徑必須使 \`normalization(URI).startsWith(funcCode前6碼)\` 成立。ACTION_PATH 管的是前端頁面能不能開（第 8 節），兩者各自維護 |
| DB 設定正確但仍 403 | 快取尚未清除 | functionCodesCacheStore 過期 7 天，需重啟服務 |
| DB 設定正確但仍 403 | ACCOUNT 填的是 SQL NULL | 應填字串 \`'NULL'\`（4個字元） |
| DB 設定正確但仍 403 | VISIBILITY = 0 | 全域關閉，將 VISIBILITY 改回 1 |
| Menu Tree 沒有顯示新頁面 | VISIBILITY 或 RDSYS_PERMISSION_USER 未設定 | 確認 VISIBILITY = 1 且有對應角色資料 |
| 前端一直 403 | actionPath 無 \`/\` 開頭 | 後端改為 \`/模組/頁面Action.do\` 格式 |
| 前端一直 403 | 新模組未加入 authPaths | 前端 \`src/router/index.js\` 補上新模組前綴 |
| 後端改了但前端還是舊權限 | permissions 快取於 Local Storage | 必須重新登入 |
| SQL 給的個人授權過一陣子不見了，或已收回的頁面又出現 | 有人在「帳號功能權限設定」按了儲存或確定重設，系統依 RDSYS_PERMISSION_SETUP 重建了個人授權 | 依第 12 節把設定檔與實際授權對齊；以後改個人授權一律同包連動設定檔 |
| 個人 menu 已隱藏，但同類型其他帳號仍可呼叫 API | FUNC_CODE 授權只依 USER_TYPE，未依 ACCOUNT 過濾 | 修改後端為帳號感知授權，並調整 functionCodes 快取 key |

---

## 10. 異動驗證 Checklist

\`\`\`sql
SELECT * FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03';
SELECT * FROM RDSYS_PERMISSION_USER
WHERE PERMISSION_SN = (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03');
\`\`\`

- 以目標角色帳號登入，確認 Menu Tree 是否顯示新頁面
- 直接輸入完整 URL，確認是否可進入（不被 403 擋住）
- 以無授權角色嘗試存取，確認是否回傳 403
- 若使用個人 \`ACCOUNT\` 權限，必須再用同 USER_TYPE 的另一帳號直接呼叫 API，確認不會因角色 FUNC_CODE 外溢而被放行
- 若動到個人授權、FUNC_CODE、頁面名稱或路徑：\`02_verification.sql\` 的設定檔一致性段回 \`PASS\`；\`setup_consistency_check.sql\`（下載包的 \`assets/permission/\`）異動後的落差不比異動前多（第 12 節）
- 若動到個人授權：後台「帳號功能權限設定」打開受影響帳號的編輯畫面，勾選要與實際授權一致。只看，不按儲存，也不按「確定重設」
- 確認快取是否需要清除（測試環境若未重啟，可能使用舊快取）
- 若有新增 API endpoint，確認 normalization 規則可正確比對
- 前端確認 \`actionPath\` 格式、\`authPaths\`、路由檔案三者一致
- 重新登入刷新 permissions 快取後再次驗證

---

## 11. 主要程式碼位置速查

| 元件 | 路徑 |
|---|---|
| 安全設定入口 | \`config/SecurityConfig.java\` |
| JWT 解析 Filter | \`config/filter/JwtTokenFilter.java\` |
| URI 權限 Filter | \`config/filter/WebUriAuthorizationFilter.java\` |
| 授權核心 Service | \`service/AuthorizationService.java\` |
| 使用者載入 Service | \`service/AuthenticationService.java\` |
| 使用者詳細資料模型 | \`model/AccountDetails.java\` |
| 角色 Enum | \`enumeration/Role.java\` |
| 免驗證路徑清單 | \`Constants.java\` |
| 頁面主檔 Entity | \`entity/RdsysPermission.java\` |
| 角色權限對應 Entity | \`entity/RdsysPermissionUser.java\` |
| 角色權限查詢（核心 SQL） | \`repository/impl/RdsysPermissionRepositoryCustImpl.java\` |
| 帳號角色查詢 | \`repository/AccountRepository.java → selectRolesByAccount\` |
| 權限管理後台 | \`service/adm/Adm011b04Service.java\` |
| 前端權限 store | \`src/store/auth.js\` |
| 前端路由保護設定 | \`src/router/index.js → authPaths\` |
| 個人權限設定檔（存檔、重設、差異比對） | \`service/adm/Adm011b04Service.java\`（\`updateRoleAndPermission\`、\`resetPermissions\`、\`getToEditAccount\`）、\`repository/RdsysPermissionUserRepository.java\`（\`insertFromPermissionSetup\`）、\`RdsysPermissionRepositoryCustImpl.getDiffInfo\` |

---

## 12. 個人權限設定檔連動（RDSYS_PERMISSION_SETUP）

> 2026-12-03 定。作業規則同步寫在 \`RDSS_Agent_Rules\\04-page-permission-sql.md\`；交付包檢查工具 \`dba_package.py check\` 會擋沒寫「設定檔連動」段的權限包。

### 為什麼要連動

後台「系統管理 > 帳號管理 > 帳號功能權限設定」有兩個動作會依設定檔重建個人授權：

- 編輯畫面按「儲存」：先刪該帳號的設定檔與全部個人授權，再依畫面勾選重寫設定檔、依設定檔寫回個人授權並補上層選單（\`Adm011b04Service.updateRoleAndPermission\`）。
- 「系統權限資料重設」按「確定重設」：對設定檔有資料的帳號，刪個人授權後依設定檔重建（\`Adm011b04Service.resetPermissions\`）。

編輯畫面的勾選是從設定檔帶出來的（\`getToEditAccount\`），不是從實際授權帶。所以：

- 只改 \`RDSYS_PERMISSION_USER\`、沒改設定檔：下一次有人儲存或重設，這筆授權就被洗掉。
- 設定檔留著已收回的代碼：下一次有人儲存或重設，頁面就被加回去。

### 三層定位

不把三張表合成一張。三層各有各的正本，每次一起改、一起驗：

| 層 | 表 | 管什麼 |
|---|---|---|
| 1 | \`RDSYS_PERMISSION\` | 選單與頁面 |
| 2 | \`RDSYS_PERMISSION_USER\`、\`RDSYS_USER_TO_RXLE\` | 誰看得到（實際生效） |
| 3 | \`RDSYS_PERMISSION_SETUP\` | 個人授權的鏡像，必須與第 2 層的個人授權一致 |

設定檔只記「帳號＋功能代碼」，沒有角色授權、功能角色、起訖時間，不夠當唯一依據；但它是儲存與重設的來源，所以必須保持一致。

### 哪些異動要連動

「有路徑的頁面」指 \`RDSYS_PERMISSION.ACTION_PATH\` 有值的那一筆；上層選單的 \`ACTION_PATH\` 是 NULL。

| 異動 | 設定檔要做什麼 |
|---|---|
| 新增個人授權（有路徑的頁面） | 同一包、同一交易新增同帳號、同代碼一筆 |
| 刪除個人授權（有路徑的頁面），含用刪個人授權的方式關閉頁面 | 同一包、同一交易刪除同帳號、同代碼那一筆 |
| 換 \`FUNC_CODE\` | 持有舊代碼的帳號逐筆對實際授權，決定補新代碼或不補，不整批換 |
| 改 \`NAME_TEXT\`、\`ACTION_PATH\` | 同步設定檔同代碼列中有值的名稱、路徑欄 |
| 只動角色授權（\`ACCOUNT = 'NULL'\`） | 不用 |
| 只動上層選單的個人授權 | 不用。儲存與重設會自動補上層 |
| 只改 \`VISIBILITY\`、排序、上層 | 不用 |
| 只動功能角色（\`RDSYS_USER_TO_RXLE\`） | 不用。但刪功能角色時，\`REL_UNIT\` 是 \`''\` 與 \`'NULL'\` 的列都要刪（畫面儲存只刪 \`''\`） |
| 審查委員（類型 12）等帶起訖時間的個人授權 | 絕對不寫進設定檔。重建時不帶起訖時間，寫進去就會變成永久授權 |

### 寫法規則

1. 授權異動與設定檔連動放在同一支 \`01_forward_*.sql\`、同一個交易。
2. 新增設定檔列的 \`ACTION_PATH\`、\`NAME_TEXT\`：
   - 原則上從 \`RDSYS_PERMISSION\` 同代碼那一筆帶入。
   - 該帳號既有設定列的這兩欄全部是 NULL 時，新列也先留 NULL，等存量對齊那一包一起補，避免同一個帳號出現一筆有值、其餘全空。
   - 該帳號既有設定列有值也有 NULL（混填）時，停下來列給負責人決定，不自己挑一種。
3. 帳號第一次寫入設定檔（原本沒有任何設定列）時：
   - 要把它現有全部「有路徑的頁面」個人授權一起寫進去，不只寫這次新增的那一筆；否則重設會把沒寫進去的授權刪掉。
   - 帳號有帶起訖時間的個人授權時，不寫設定檔，在執行單說明原因。
4. 換 \`FUNC_CODE\` 前，先確認新代碼在 \`RDSYS_PERMISSION\` 沒有其他列在用。
5. \`02_verification.sql\` 要有一段「本包動到的帳號與代碼，設定檔與實際個人授權一致」，不一致回 \`FAIL\`（範例見下方）。
6. 執行單要有「設定檔連動（權限包必填）」一段，二選一：
   - \`已連動：\` 寫哪些帳號、哪些代碼、新增或刪除幾筆。
   - \`免連動：\` 寫理由，理由只能是下列之一：
     - 只動角色授權
     - 只動上層選單
     - 只改顯示或排序
     - 只動功能角色
     - 審查委員程式管理授權
     - 設定檔無此代碼（附查詢筆數 0）
     - 設定檔名稱路徑欄為空（只改名稱或路徑時，設定檔同代碼列這兩欄全是 NULL）
7. 異動前、異動後各跑一次 \`setup_consistency_check.sql\`（下載包的 \`assets/permission/\` 有這支），把前後的落差總數寫進執行單。異動後的落差不能比異動前多。負責人另外把結果存 \`permission-control\\audits\\<YYYYMMDD>\\\`。
8. 權限表的寫入一律跑交付包的 forward（先 \`@Apply=0\`），不用 MCP 直接下 INSERT／UPDATE／DELETE。

\`02_verification.sql\` 一致性段範例（唯讀；帳號清單用 \`VALUES\` 寫，不用 \`INSERT INTO\` 表變數，否則檢查工具會判成寫入）：

\`\`\`sql
-- 設定檔連動。應該看到:CHECK_RESULT 以 PASS 開頭(每一組帳號＋代碼,實際有路徑頁面的個人授權與設定檔同時有或同時沒有)
SELECT CASE WHEN SUM(CASE WHEN X.HAS_GRANT<>X.HAS_SETUP THEN 1 ELSE 0 END)=0
            THEN 'PASS:設定檔與實際個人授權一致,共 '+CAST(COUNT(*) AS varchar(10))+' 組'
            ELSE 'FAIL:設定檔與實際個人授權不一致 '+CAST(SUM(CASE WHEN X.HAS_GRANT<>X.HAS_SETUP THEN 1 ELSE 0 END) AS varchar(10))+' 組' END AS CHECK_RESULT
FROM (SELECT V.ACCOUNT,V.FUNC_CODE,
       CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN
                         WHERE U.ACCOUNT=V.ACCOUNT AND P.FUNC_CODE=V.FUNC_CODE AND P.ACTION_PATH IS NOT NULL) THEN 1 ELSE 0 END AS HAS_GRANT,
       CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S
                         WHERE S.ACCOUNT=V.ACCOUNT AND S.FUNC_CODE=V.FUNC_CODE) THEN 1 ELSE 0 END AS HAS_SETUP
      FROM (VALUES ('帳號1','功能代碼1'),('帳號2','功能代碼2')) V(ACCOUNT,FUNC_CODE)) X;
\`\`\`

### 驗證畫面（只看不存）

- 打開受影響帳號的編輯畫面，勾選要與實際授權一致。不按儲存。
- 打開「系統權限資料重設」的差異清單，本包動到的帳號＋代碼不應出現。不按「確定重設」。差異清單是用代碼、路徑、名稱、帳號四欄一起比對，設定列名稱路徑是 NULL 的帳號在存量對齊前一定會整批列出，那些列不算本包的問題。

> 設定檔整理（存量對齊）完成前，任何環境都不按「確定重設」，也不在編輯畫面按「儲存」。這兩顆按鈕都沒有確認視窗，一按就生效。

---

## 13. 「帳號功能權限設定」能改什麼、不能改什麼（2026-12-09）

| 項目 | 能不能在畫面上改 | 怎麼改 |
|---|---|---|
| 個別帳號的頁面權限、功能角色 | 能 | 編輯畫面勾選後按「儲存」 |
| 各帳號類別（角色）的預設頁面權限（\`ACCOUNT = 'NULL'\` 的列） | 不能 | 只能出 DBA 交付包（第 20 章），並記在 \`permission-control\\CHANGELOG.md\` |
| 頁面清單（\`RDSYS_PERMISSION\`） | 不能 | 同上 |

### 「確定重設」新舊系統不同

| | 舊系統 | 新系統 |
|---|---|---|
| 頁面清單、帳號類別的預設頁面權限 | 全部刪除，依程式內建定義（\`PermissionInitiator\`、\`NCA_PERMISSION_01\`～\`09\`）重建 | 不動。新系統沒有程式內建定義，規則只存在資料庫 |
| 個人授權 | 全部刪除，依設定檔重建 | 只重建設定檔有資料的帳號 |

新系統的規則定版 = 板橋 SIT 的資料 + 交付包 + \`CHANGELOG.md\`。沒有任何按鈕可以把規則還原。

### 「確定重設」已停用（2026-12-10）

- 前端拿掉「確定重設」按鈕；入口按鈕由「系統權限資料重設」改名「個人權限差異檢查」（負責人同意），進去後的頁面標題「帳號功能權限設定結果」與管理畫面小標題「版更相關選單、權限異動」維持原名；該頁只列出設定檔與實際個人授權不一致的項目，不異動資料。
- 後端 \`/ADM_011B04/resetPermissions\` 一律回 410；\`Adm011b04Service.resetPermissions\` 保留但沒有呼叫端。
- 原因：重設在舊系統的用途是把程式內建的選單與角色權限灌進資料庫，新系統沒有這份內建定義；整批重建個人授權沒有確認步驟，設定檔有誤時會整批照錯的重建。
- 改版時的做法：選單、角色權限的異動一律出 DBA 交付包；需要整批重建個人授權時也出交付包（有試跑與還原）。
- 本章第 12 節提到「按確定重設」的地方，指的是停用前的行為；「儲存」的行為不變。
- 差異清單不列審查委員（\`ACC_TYPE\` 12）「實際有、勾選沒有」的列（2026-12-18，KAN-1986 後續）：那些是指派審查委員的作業給的，本來就不經過勾選。清單剩下的由系統維護人員處理：一般帳號在編輯畫面勾好按「儲存」；帳號已刪除但授權還在的，出交付包清理。
- 差異清單不列上層選單（2026-12-22）：上層選單不是勾選項目，存檔時由程式自動補回。權限表只有 \`PNR_023B01\`「員額審查平台」這筆上層選單的 \`ACTION_PATH\` 是空字串、其他是 NULL，原本只排除 NULL 會把它當成頁面列出來，查詢改成空字串也排除。

### \`ADM_0219\` 功能權限異動紀錄不是合約功能

開發維護與測試用的頁面，不在合約功能項目內，只給 NCA001 個人授權。盤點合約功能、產程式碼清單或測試紀錄表時不要列入。

### 異動紀錄

- 「儲存」寫一筆 \`ACTION_TYPE = 帳號權限儲存\`，「確定重設」寫一筆 \`ACTION_TYPE = 系統權限資料重設\`（\`FUNC_CODE = ADM_0213\`）。內容比的是儲存或重設前後的實際個人授權（\`RDSYS_PERMISSION_USER\`）。
- 這兩種紀錄只在「功能權限異動紀錄」（\`ADM_0219\`）查得到；「異動紀錄查詢」不顯示。
- \`ADM_0219\` 的查詢 API 以完整功能代碼檢核（\`AuthorizationService.hasFunctionCode\`）；自己沒有 \`ADM_0219\` 的操作者，在「帳號功能權限設定」替別人勾或取消這一頁都不會生效。
- 「儲存」提交後會清掉被編輯帳號的功能代碼快取（\`AuthorizationService.evictAccountFunctionCodes\`）。
- 直接下 SQL 的異動系統記不到，一律走交付包並記在 \`CHANGELOG.md\`。

### 角色表 \`RDSYS_USER_TO_RXLE\` 有兩種資料

| 種類 | 例 | 誰寫的 |
|---|---|---|
| 功能角色 | 專案辦公室管理人員 30、基金管理負責人 90 | 「帳號功能權限設定」 |
| 業務身分（固定六種） | 用人單位 4、用人單位分支部門 5、產業訓儲替代役用人單位 8、研發替代役用人單位 9、受訓前役男 24、轉調役男 25 | 業務流程（員額核定、役男、甄選） |

兩種資料倒資料時的處理不同（2026-12-10 裁定）：

| 種類 | 倒資料時 | 要改時走哪裡 |
|---|---|---|
| 功能角色 | 固化：用板橋 SIT 的版本回填 | 交付包（第 20 章分類 B），記進 \`CHANGELOG.md\` |
| 業務身分（六種） | 跟著倒資料走：DBA 每次倒完資料後，匯入同一天的舊系統 \`NCA_USER_TO_ROLE\`，執行 \`PERM-20261210-011\` 整批重載 | 不用交付包去改。資料不對時先查那個環境倒完資料後有沒有跑重載 |

- 業務身分的帳號有身分證字號（受訓前役男、轉調役男），不寫進 SQL 檔、交付包或訊息。
- 報表少列單位時先查是不是缺角色列（KAN-2215）。
- 正式上線搬資料當天，業務身分用搬移當天的舊系統角色表重載一次。

### 板橋 SIT 的固化清單有更新時（2026-12-11）

頁面清單、授權、設定檔、角色表都在固化清單內。板橋 SIT（資料庫 \`rdss\`）任何一張有更新，負責人通知 DBA 把 18 張表備份一次當最新版本，並給一個版號（流水號 \`v1\`、\`v2\`…，2026-12-16 起，見第 20 章）；DBA 記錄備份日期時間與原因，負責人在 \`CHANGELOG.md\` 記同一筆。各環境補 18 張表時只用最新版本。細節見第 17 章與「測試環境」頁。
`,sv=`\uFEFF# Fortify 掃描規則\r
\r
彙整 Fortify 靜態掃描中前後端常見的觸發規則與對應安全寫法，持續補充中。\r
\r
---\r
\r
## 🖥️ 前端規則\r
\r
### Password 欄位規範\r
\r
> **適用對象：** 所有前端工程師。凡是 Vue 元件中有 password 相關欄位的表單，請在 PR 前先對照本節自我檢查。\r
\r
#### 觸發規則總覽\r
\r
| 類型 | 範例 | 嚴重度 | 說明 |\r
|------|------|--------|------|\r
| Empty Password | \`password: ""\` 或 \`form.password = ""\` | **High** | password 欄位被明確賦予空字串 |\r
| Null Password | \`password: null\` | Low | password 欄位被明確賦予 null |\r
| Password in Comment | \`// 帶入 password 欄位\` | Low | 註解內出現 password 字串 |\r
\r
#### 核心原則\r
\r
1. **password 欄位的值不能是靜態空值**（\`null\` / \`""\`）\r
2. **密碼不能出現在 comment 裡**——連欄位名稱 \`password\` 這個詞都要避免\r
3. **測試用 function 裡不要有 password 賦值**（\`fillTestData\`、\`testInfo\` 這類）\r
4. **值來自動態來源就沒問題**——欄位名稱叫 \`password\` 本身不是問題\r
\r
---\r
\r
#### 案例一：登入表單初始化（最常見）\r
\r
幾乎每個有登入功能的頁面都會有這個 reactive 初始值，這是最常踩的地雷。\r
\r
\`\`\`js\r
// ❌ 觸發 High（Empty Password）\r
const loginForm = reactive({\r
  userId: '',\r
  password: '',   // ← High\r
  captcha: ''\r
})\r
\r
// ✅ 安全寫法\r
const loginForm = reactive({\r
  userId: '',\r
  password: undefined, // 或直接省略\r
  captcha: ''\r
})\r
// v-model 仍可正常綁定，使用者輸入後自然有值\r
\`\`\`\r
\r
---\r
\r
#### 案例二：null 初始化（Low，仍需修正）\r
\r
有些人會用 \`null\` 表示「尚未輸入」，但 Fortify 仍會標記 Low。\r
\r
\`\`\`js\r
// ❌ 觸發 Low（Null Password）\r
const form = reactive({\r
  account: '',\r
  password: null,  // ← Low\r
  smsCode: null\r
})\r
\r
// ✅ 安全寫法\r
const form = reactive({\r
  account: '',\r
  password: undefined, // undefined 不觸發\r
  smsCode: null        // 非 password 欄位不受限\r
})\r
\`\`\`\r
\r
---\r
\r
#### 案例三：重置表單時的賦值\r
\r
送出後重置或關閉 Dialog 時清空 form，password 欄位也不能直接清成空字串。\r
\r
\`\`\`js\r
// ❌ 觸發 High\r
const resetForm = () => {\r
  form.userId   = ''\r
  form.password = ''  // ← High\r
  form.captcha  = ''\r
}\r
\r
// ✅ 安全寫法\r
const resetForm = () => {\r
  form.userId   = ''\r
  form.password = undefined // ← 不觸發\r
  form.captcha  = ''\r
}\r
\`\`\`\r
\r
---\r
\r
#### 案例四：測試資料填入函式\r
\r
開發期間常會寫 \`fillTestData\` 快速填入帳密，這整段在 commit 前就要刪除，若忘記留著也會觸發掃描。\r
\r
\`\`\`js\r
// ❌ 觸發 High（即使是空字串也觸發）\r
const fillTestData = () => {\r
  loginForm.userId   = 'A123456789'\r
  loginForm.password = ''  // ← High\r
}\r
\r
// 或帶入測試密碼（同樣觸發 High）\r
loginForm.password = 'P@ssw0rd'\r
\r
// ✅ 作法：整段刪除\r
// fillTestData 整個 function 在 commit 前必須移除。\r
// 如需測試，請在瀏覽器 DevTools Console 手動執行，不要寫在原始碼裡。\r
\`\`\`\r
\r
---\r
\r
#### 案例五：Comment 內出現 password\r
\r
Fortify 掃描的是「password」這個英文字串本身，即使只是出現在 comment 裡，也會觸發 Low。\r
\r
\`\`\`js\r
// ❌ 觸發 Low\r
// TODO: 記得帶入 password 欄位\r
// 帶入 password 進行驗證\r
// QSP043S04 需要 password 欄位\r
\r
// ✅ 改用業務語意描述\r
// TODO: 記得帶入登入驗證欄位\r
// 帶入憑證進行驗證\r
// QSP043S04/S05 需要登入驗證欄位\r
\`\`\`\r
\r
---\r
\r
#### 安全寫法總覽\r
\r
值來自動態來源——不會觸發：\r
\r
\`\`\`js\r
// ✅ 來自 props\r
password: props.credential\r
\r
// ✅ 來自使用者輸入（v-model 綁定）\r
// <n-input v-model:value="form.password" type="password" />\r
// → Fortify 知道這是 user-supplied，不會報錯\r
\r
// ✅ 來自 computed / ref（動態）\r
password: userInput.value\r
\`\`\`\r
\r
---\r
\r
#### PR 前快速自查清單\r
\r
- ☐ \`reactive({ password: '' })\` → 改成 \`undefined\` 或省略\r
- ☐ \`reactive({ password: null })\` → 改成 \`undefined\` 或省略\r
- ☐ \`form.password = ''\`（reset / clear）→ 改成 \`= undefined\`\r
- ☐ \`fillTestData\` 或任何 hardcode password 賦值 → 整段刪除\r
- ☐ Comment 內有 "password" 字串 → 改用業務語意描述\r
\r
---\r
\r
## ⚙️ 後端規則\r
\r
> ⏸ **暫緩項目：JWT Hardcoded Secret**  \r
> \`JwtService.java\`、\`application-sit.yml\`、\`application-uat.yml\` 目前保留 fallback 以維持 SIT/UAT 登入正常。  \r
> 待維運設定 \`JWT_SECRET\` 環境變數後，移除 fallback 改為拋出 \`IllegalStateException\`。  \r
> 程式內以 \`TODO(Fortify-Deferred)\` 標記，可全文搜尋追蹤。\r
\r
---\r
\r
### 1. Password Management: Hardcoded Password\r
\r
#### 案例一：Swagger @Schema 範例值\r
\r
\`@Schema(example = "password123")\` 這類 Swagger 文件用的範例值，Fortify 也會掃到。移除 \`example\` 屬性即可，\`description\` 保留。\r
\r
已處理檔案：\`UserLogin.java\`、\`AskAccountDto.java\`、\`ApplyUserInfo.java\`、\`DepartmentSummary.java\`、\`RchDepartmentInfo.java\`\r
\r
\`\`\`java\r
// ❌ 觸發 High\r
@Schema(\r
  description = "登入密碼",\r
  example = "password123"  // ← High\r
)\r
private String password;\r
\r
// ✅ 安全寫法\r
@Schema(\r
  description = "登入密碼"\r
  // 移除 example 屬性即可\r
)\r
private String password;\r
\`\`\`\r
\r
---\r
\r
#### 案例二：設定檔硬編碼憑證\r
\r
\`application-*.yml\` 內的 JWT secret、API Key、Client Secret 不能硬編碼，改用 Spring 環境變數注入。\r
\r
\`\`\`yaml\r
# ❌ 觸發 High\r
jwt:\r
  secret: rdss-backend-api-secret-key\r
\r
fido:\r
  api-key: abcd1234efgh5678\r
\r
microsoft:\r
  graph:\r
    client-secret: xxxSecret\r
\r
# ✅ 安全寫法（環境變數注入）\r
jwt:\r
  secret: \${JWT_SECRET:}           # 無預設值\r
\r
fido:\r
  api-key: \${FIDO_API_KEY:}\r
\r
microsoft:\r
  graph:\r
    client-secret: \${GRAPH_CLIENT_SECRET:}\r
\`\`\`\r
\r
> **部署設定：** SIT / UAT / PROD 部署時需設定環境變數 \`JWT_SECRET\`、\`FIDO_API_KEY\`、\`GRAPH_CLIENT_SECRET\`（至少 256 bits 隨機字串）。\r
\r
---\r
\r
#### 案例三：Comment / Javadoc 含 password\r
\r
Java 中的 Javadoc、行內註解只要含 \`password\` 字串就會觸發 Low，改用業務語意描述。\r
\r
\`\`\`java\r
// ❌ 觸發 Low\r
/**\r
 * 郵件模板參數：\r
 * NAME, ACCOUNT, PASSWORD, ...\r
 */\r
\r
// KEY:password regex, VALUE:message\r
\r
// ✅ 改用業務語意\r
/**\r
 * 郵件模板參數：\r
 * NAME, ACCOUNT, 登入密碼參數, ...\r
 */\r
\r
// KEY:規則 regex, VALUE:錯誤訊息\r
\`\`\`\r
\r
已處理：\`QspStudentMailTemplateDef.java\`、\`PWordUtils.java\`\r
\r
---\r
\r
#### 案例四：含硬編碼的 main() 測試方法\r
\r
\`main()\` 方法內若有任何硬編碼字串直接賦值給 password 相關變數，整段刪除。\r
\r
\`\`\`java\r
// ❌ 觸發 High（UnitAccountEncoder.java）\r
public static void main(String[] args) {\r
  String pwd = "testP@ss123";   // ← High\r
  System.out.println(encode(pwd));\r
}\r
\r
// ✅ 作法：整段刪除，改用單元測試並透過環境變數傳入測試值\r
\`\`\`\r
\r
---\r
\r
#### 案例五：log 訊息與常數名稱含 password\r
\r
\`\`\`java\r
// ❌ 觸發 Low（EncryptUtils.java）\r
log.warn("password error", e);\r
\r
// ❌ 觸發 Low（UserController.java）\r
private static final String PASSWORD_PATTERN = "...";\r
\r
// ✅ 改用業務語意命名\r
log.warn("decrypt failed", e);\r
\r
// 正則內容不變，僅改常數名\r
private static final String PASSCODE_FORMAT_PATTERN = "...";\r
\`\`\`\r
\r
---\r
\r
### 2. Privacy Violation（CWE-200）— 日誌洩漏

> 敏感資料的判定與 HTTP 傳遞規則以 \`05-API呼叫方式.md\` 第二章為準。把 API 從 GET 改成 POST 只會讓參數離開 URL，**不會阻止應用程式自行把 Request Body 寫入 log**。
>
> 官方對照：[CWE-532: Insertion of Sensitive Information into Log File](https://cwe.mitre.org/data/definitions/532.html)、[OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)。\`Privacy Violation\` 是掃描工具的 finding category；實際弱點應依掃描資料流與 CWE mapping 判定，不可只看 category 名稱。

#### 核心規則：不得整包輸出 request / DTO / response

DTO 未必只有目前看得到的欄位，日後新增個資或憑證欄位時，整包 \`toString()\` 會在沒有修改 log 程式的情況下開始洩漏。因此不論目前是否觸發 Fortify，一律禁止以下寫法：

\`\`\`java
// ❌ Request Body 仍會被應用程式寫入 log
log.info("收到查詢條件: {}", req);
log.debug("response: {}", response);
log.error("處理失敗, param: {}", param, e);

// ✅ 僅記錄排錯所需的非敏感摘要
log.info("查詢完成, year: {}, resultCount: {}", req.getYear(), resultCount);
log.error("查詢失敗, correlationId: {}", correlationId, e);
\`\`\`

允許記錄的內容限於功能代碼、結果狀態、筆數、耗時、非敏感 enum／年度與後端產生的 correlation ID。帳號、姓名、身分證號、email、電話、token、完整 URL 及可定位受保護案件的識別資訊均不得輸出；若無法判定，預設不記值。

#### 案例一：e.printStackTrace() 洩漏堆疊
\r
\`e.printStackTrace()\` 會將完整 stack trace 輸出至 stderr，可能洩漏系統架構細節。統一改用 \`log.error()\`。\r
\r
\`\`\`java\r
// ❌ 觸發（Privacy Violation）\r
} catch (Exception e) {\r
  e.printStackTrace();  // ← 洩漏 stack trace\r
}\r
\r
// ✅ 安全寫法\r
@Slf4j  // 或手動宣告 Logger\r
} catch (Exception e) {\r
  log.error("操作失敗描述", e);\r
}\r
\`\`\`\r
\r
已修正的檔案（Part2）：report/pdf 下 19 個 Document 類別、\`CellBeanProperty\`、\`Adm022b03Service\`、\`Rem050b01Service\`、utils 工具類等，共約 35 個檔案。\r
\r
---\r
\r
#### 案例二：Log 輸出敏感欄位值\r
\r
Log 內容不能包含 ISSN、密碼等敏感資料值，移除或改為輸出非敏感的業務識別資訊。\r
\r
\`\`\`java\r
// ❌ 觸發（Privacy Violation）\r
// Rem040b04Service.java\r
log.info("查詢ISSN: {}", req.getIssn());  // ← 敏感\r
\r
// Rdp031a01Service.java\r
log.debug("Password for user {}: {}",\r
    accountNo,\r
    applyUserInfo.getPassword());         // ← High\r
\r
// ✅ 安全寫法：僅保留非敏感的業務識別資訊\r
log.info("查詢年度: {}", req.getYear());\r
\r
// 含密碼的 log 整行刪除\r
\`\`\`\r
\r
---\r
\r
### 3. Path Manipulation（CWE-022）— Zip Slip\r
\r
解壓 ZIP 時若未驗證 entry 的路徑，攻擊者可構造含 \`..\` 或絕對路徑的 ZIP，將檔案寫到任意目錄（Zip Slip 攻擊）。\r
\r
\`\`\`java\r
// ❌ 觸發（Path Manipulation）— Rfm020b04Service.java\r
File outFile = new File(outDir, entry.getName());  // ← 未驗證路徑\r
outFile.getParentFile().mkdirs();\r
\r
// ✅ 安全寫法（路徑驗證）\r
String name = entry.getName();\r
if (name.contains("..") || Paths.get(name).isAbsolute()) {\r
    log.warn("略過可疑 entry: {}", name);\r
    continue;\r
}\r
File outFile = new File(outDir, name);\r
String canon = outFile.getCanonicalPath();\r
if (!canon.startsWith(outDir.getCanonicalPath() + File.separator)) {\r
    log.warn("路徑穿越攻擊，略過: {}", name);\r
    continue;\r
}\r
// 才進行解壓\r
\`\`\`\r
\r
> ⚠️ **邏輯影響：** 正常平面 ZIP 不受影響；含路徑穿越的惡意 entry 會被略過（預期行為）。\r
\r
---\r
\r
### 4. Null Password — Java reset()\r
\r
> ⚠️ **注意：Java 與前端規則相反。** Java 中 \`null\` → \`""\`（空字串）；前端 JS 則是 \`""\` → \`undefined\`。\r
\r
\`\`\`java\r
// ❌ 觸發 Low（EmployeeApplyRxDto.java）\r
public void reset() {\r
    this.password = null;  // ← Low\r
    this.smsCode  = null;\r
}\r
\r
// ✅ 安全寫法\r
public void reset() {\r
    this.password = "";   // null → ""\r
    this.smsCode  = null; // 非 password 欄位不受限\r
}\r
// 實際密碼驗證走獨立參數，業務邏輯不受影響\r
\`\`\`\r
\r
---\r
\r
### 5. Spring Boot Misconfiguration: DevTools Enabled\r
\r
\`spring-boot-devtools\` 預設為 runtime 依賴時，正式部署環境也可能啟用開發工具。改為僅在 \`dev\` profile 下啟用。\r
\r
\`\`\`xml\r
<!-- ❌ 觸發（Misconfiguration） -->\r
<dependency>\r
  <groupId>org.springframework.boot</groupId>\r
  <artifactId>spring-boot-devtools</artifactId>\r
  <scope>runtime</scope>\r
</dependency>\r
\r
<!-- ✅ 安全寫法（移至 dev profile） -->\r
<profiles>\r
  <profile>\r
    <id>dev</id>\r
    <dependencies>\r
      <dependency>\r
        <groupId>org.springframework.boot</groupId>\r
        <artifactId>spring-boot-devtools</artifactId>\r
        <scope>runtime</scope>\r
      </dependency>\r
    </dependencies>\r
  </profile>\r
</profiles>\r
<!-- 本機開發：mvn -Pdev spring-boot:run -->\r
\`\`\`\r
\r
---\r
\r
### 6. 命名調整——降低誤報\r
\r
業務上必要的 \`password\` 欄位（值由使用者輸入，非硬編碼）本身不算問題，但**方法參數名稱**、**Javadoc 說明**含 password 也會觸發低嚴重度警告。以下調整僅改名，不影響業務邏輯。\r
\r
| 檔案 | 修改前 | 修改後 | 備註 |\r
|------|--------|--------|------|\r
| \`SftpUtils.java\` | \`param password\` | \`param passcode\` | 呼叫端以位置傳參，不受影響 |\r
| \`QspStudentMailUtils.java\` | \`param password\` | \`param initialPasscode\` | 郵件模板 key \`PASSWORD\` 不變 |\r
| \`Rdp032a02Service.java\` | \`password / newPassword\` | \`newPasscode\` | 方法參數名調整 |\r
| \`UserAuthenticationInfo.java\` | \`setInputPasswd1(String password)\` | \`setInputPasswd1(String inputPasscode)\` | 方法名不變 |\r
| \`AccountVO.java\` | Javadoc 含 password | 改為「登入憑證」描述 | getter/setter 方法名不變 |\r
| \`GraphMailProperties.java\` | 註解 \`Client Secret\` | 改為「應用程式憑證」描述 | 欄位名 \`clientSecret\` 仍可能誤報，可標記 Not an Issue |\r
\r
---\r
\r
### 7. 可能為誤報的項目（業務必要欄位）\r
\r
以下欄位值來自使用者輸入或環境變數，非硬編碼憑證。若重掃後仍出現，可在 Fortify Audit 標記為 **Not an Issue**，或使用 \`@FortifyNotPassword\`（專案內已有範例，見 \`PDFDocBuilder.java\`）。\r
\r
| 項目 | 說明 |\r
|------|------|\r
| DTO/Entity 的 \`password\` 欄位 | 登入、重設密碼等 API 請求欄位，值由使用者輸入，非硬編碼 |\r
| \`Account\` / \`CompanySelectItemVo\` 的 \`secret\` | 「機密性單位」旗標（DB 欄位 SECRET），非 JWT secret |\r
| \`GraphMailProperties.clientSecret\` | 實際值由 \`GRAPH_CLIENT_SECRET\` 環境變數注入 |\r
| \`PDFDocBuilder.KEY_Encryption_*Password\` | PDF 權限設定的 key 名稱常數，非實際密碼 |\r
\r
`,lv=`# 權限模型與最大管理員規範

## 目的

RDSS 的權限不能只看 menu 或頁面是否顯示。最大管理員要做到「可進入、可檢視、可操作、可稽核」，必須同時確認頁面權限、模組功能權限、案件歸屬與最大管理員覆寫規則。

本規範整合頁面權限盤點經驗與本次 \`OFFICIAL_DOC_USER\` 簽辦角色問題，作為後續開發、DB 調整與 DBA 同步資料的共同判斷基準。

## 權限分層

| 層級 | 說明 | 常見資料來源 |
|---|---|---|
| 頁面權限 | 控制 menu、麵包屑與 URI 是否可進入 | \`RDSYS_PERMISSION\`, \`RDSYS_PERMISSION_USER\` |
| 功能角色 | 控制頁面內按鈕、簽辦、核決、審查、轉派等動作 | \`OFFICIAL_DOC_USER\`, 審查委員表、分案表、稽核角色表 |
| 案件歸屬 | 控制某筆資料目前是否由登入帳號處理 | \`PROCESSOR_ACC\`, \`LAYER_3_ACC\`, \`LAYER_2_ACC\`, assignment 欄位 |
| 最大管理員覆寫 | 管理員可否不具備原流程角色仍檢視或操作 | 後端集中式授權判斷 |

## 頁面權限規範

頁面權限仍以 \`11-頁面權限.md\` 為細節主文件，以下是必要注意事項：

1. \`RDSYS_PERMISSION\` 是頁面/menu 主檔，不應為了單一角色隱藏頁面而刪除主檔資料。
2. \`RDSYS_PERMISSION_USER\` 是角色或帳號與頁面的授權關聯。
3. \`RDSYS_PERMISSION_USER.ACCOUNT = 'NULL'\` 是字串，不是 SQL NULL。
4. 要移除某角色頁面權限，優先刪 \`RDSYS_PERMISSION_USER\` 對應資料。
5. 要全域暫停頁面，才考慮 \`RDSYS_PERMISSION.VISIBILITY = 0\`。
6. 查頁面是否仍出現時，要同時看登入帳號 API 回應、localStorage/session 快取、後端權限快取與部署狀態。
7. 簡單頁面權限 SQL 不使用 \`WITH\`、\`#temp table\` 或 \`DELETE alias FROM table alias JOIN ...\` 作為預設寫法。
8. 個人 \`ACCOUNT\` 授權目前可控制 menu，但 URI 授權查詢只依 \`USER_TYPE\` 取得 FUNC_CODE；涉及逐帳號 API 隔離時必須修正後端，不可只靠 \`RDSYS_PERMISSION_USER.ACCOUNT\`。

## 功能權限規範

若頁面內有簽辦、審查、核決、轉派、分案、稽核、下載敏感檔案等動作，必須確認 service/repository 是否另有功能權限限制。

常見限制方式：

1. 查模組角色表，例如 \`OFFICIAL_DOC_USER.ACCOUNT = :account\`。
2. 查角色階段，例如 \`DUTY = 0/1/2\`、\`TYPE = 1/2\`。
3. 查案件目前處理人，例如 \`PROCESSOR_ACC = :account\`、\`LAYER_3_ACC = :account\`、\`LAYER_2_ACC = :account\`。
4. 查分案或審查委員，例如 \`STUDENT_SIGNUP_EXAMINER\`、\`STUDENT_SIGNUP_ASSIGN\`。
5. API 回傳 \`canEdit\`、\`canApprove\`、\`isUndertaker\` 等欄位給前端控制按鈕。

頁面權限通過後，不代表功能權限一定通過。開發與測試都必須分開驗證。

## 最大管理員原則

最大管理員應由後端集中判斷，例如：

\`\`\`java
authorizationService.isSuperAdmin(accountDetails)
\`\`\`

不建議在各 service 直接寫死 \`NCA001\`。最大管理員身份來源須由系統明確定義，可採：

| 方式 | 適用情境 |
|---|---|
| 指定帳號白名單 | 短期、範圍最小 |
| \`ROLE_NCA\` / \`accType = 2\` | 確認所有該類帳號都應具備最大管理權時 |
| DB flag / 設定表 | 長期維護最清楚 |

## 不建議用角色表硬塞最大管理員

不要為了讓最大管理員可操作，就把最大管理員帳號補進所有模組角色表。

以 \`OFFICIAL_DOC_USER\` 為例，直接加入 \`NCA001\` 可能造成：

1. 下拉選單多出最大管理員，污染正式承辦人名單。
2. 待辦或簽辦流程誤把最大管理員視為正式承辦人。
3. 稽核紀錄無法分辨是正式角色操作還是管理員覆寫。
4. 不同 \`TYPE\` 的文書流程可能互相污染。

正確做法是：角色表保留原本流程語意，最大管理員用後端 override 取得管理能力。

## 寫入操作稽核

最大管理員執行寫入動作時，必須保留實際操作者語意。

建議記錄：

1. 實際登入帳號。
2. 原案件目前處理角色。
3. 是否為最大管理員覆寫。
4. 操作原因、備註或系統註記。

不可將最大管理員偽裝成原承辦人。若功能是轉派，應明確保留「誰轉派、轉給誰」。

## 模組盤點 SOP

新增或調整功能時，依序盤點：

1. 此頁是否有 \`RDSYS_PERMISSION\` 主檔。
2. \`RDSYS_PERMISSION_USER\` 是否授權目標角色或帳號。
3. Controller URI 是否與 \`ACTION_PATH\` 正確對應。
4. Service 是否用登入帳號判斷可否操作。
5. Repository SQL 是否用案件處理人或分案欄位過濾。
6. 是否有模組角色表。
7. 最大管理員是否應具備檢視權。
8. 最大管理員是否應具備寫入權。
9. 若具備寫入權，稽核紀錄如何保存。

## 建議盤點 SQL

查出含帳號、角色、簽辦階段欄位的表：

\`\`\`sql
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    DATA_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE COLUMN_NAME IN (
    'ACCOUNT',
    'PROCESSOR_ACC',
    'LAYER_3_ACC',
    'LAYER_2_ACC',
    'DUTY',
    'TYPE',
    'IS_FINAL_APPROVAL'
)
ORDER BY TABLE_NAME, COLUMN_NAME;
\`\`\`

查最大管理員在文書簽辦角色表中的設定：

\`\`\`sql
SELECT
    ACCOUNT,
    TYPE,
    DUTY,
    IS_FINAL_APPROVAL
FROM OFFICIAL_DOC_USER
WHERE ACCOUNT IN ('NCA001', 'NCA002', 'NCA003', 'III413')
ORDER BY ACCOUNT, TYPE, DUTY;
\`\`\`

查文書簽辦角色全貌：

\`\`\`sql
SELECT
    TYPE,
    DUTY,
    IS_FINAL_APPROVAL,
    ACCOUNT,
    NAME
FROM OFFICIAL_DOC_USER
ORDER BY TYPE, DUTY, IS_FINAL_APPROVAL DESC, ACCOUNT;
\`\`\`

查指定頁面的頁面權限來源：

\`\`\`sql
SELECT
    pu.PERMISSION_SN,
    p.FUNC_CODE,
    p.ACTION_PATH,
    p.NAME_TEXT,
    p.PARENT_SN,
    pu.USER_TYPE,
    pu.ACCOUNT
FROM RDSYS_PERMISSION_USER pu
JOIN RDSYS_PERMISSION p
    ON p.SN = pu.PERMISSION_SN
WHERE p.NAME_TEXT IN ('頁面名稱1', '頁面名稱2')
ORDER BY p.SN, pu.USER_TYPE, pu.ACCOUNT;
\`\`\`

## 出境申請簽辦處理案例

\`PTM063B01\` 的頁面權限與簽辦權限是不同層級：

1. 頁面能否進入：\`RDSYS_PERMISSION\` / \`RDSYS_PERMISSION_USER\`。
2. 是否承辦人：\`OFFICIAL_DOC_USER\` 的 \`ACCOUNT\`、\`DUTY\`、\`TYPE\`。
3. 是否看得到待辦案件：案件欄位如 \`PROCESSOR_ACC\`、\`LAYER_3_ACC\`、\`LAYER_2_ACC\`。
4. 是否能轉派或簽辦：service 內的目前階段與登入帳號檢查。

因此最大管理員只補頁面權限仍不夠。後端應在 \`PTM063B01\` 的查詢、明細、轉派、簽辦流程中明確加入最大管理員策略。

## DBA 交付原則

若目標是同步 menu 或麵包屑，DBA 需要 \`RDSYS_PERMISSION\` 與 \`RDSYS_PERMISSION_USER\` 的參照與資料。

若目標是讓最大管理員可操作全功能，不能只交 DBA 覆蓋資料。應先由後端定義最大管理員 override，再由 DBA 同步必要的基礎頁面權限。
`,cv='# 14. 地端啟動與環境 DB 切換\n\n規範地端(本機)啟動後端 API 時,如何選擇要連接的環境資料庫(SIT / UAT),以及 VS Code Spring Boot Dashboard 的使用限制。\n\n> **2026-12-01 補充：板橋新增四組分期 UAT** 的前端網站、後端 API 與預期 DB 配對，請見開發指南「測試環境」章節。前端網站使用 HTTP 80，後端 API 使用 HTTP 8080、不加 `/api`；不套用資服司 reverse proxy 網址。前端 env 只決定 API，不能切 DB，既有 `local`／`localuat` 亦不會自動改連日期 DB。四份本地 env 不進 Git，建置載入其值後仍使用 `build:uat`，保留板橋 UAT 行為。\n\n---\n\n## 🌐 環境與 DB 實際對應\n\n系統有兩組測試團隊分別在 SIT / UAT 環境測試,**兩環境的 DB 不同、倒入的測試資料也不同**。各環境與 DB 的實際對應:\n\n| 環境 | 後端位置 | Profile | DB(內網位址) | DB(外網位址) |\n|---|---|---|---|---|\n| SIT 測試環境 | 35.194.171.114(前端 `.env.sit` 指向) | `sit` | 10.109.128.3 / `rdss` | 104.199.162.243 / `rdss` |\n| UAT 測試環境 | 34.80.125.220:8080(前端 `.env.uat` 指向) | `uat` | 10.109.128.3 / `rdss_n` | 104.199.162.243 / `rdss_n` |\n| 地端開發 | 本機 :8081 | `local` / `localuat` | ——(連不到) | 104.199.162.243 / `rdss` 或 `rdss_n` |\n\n**`10.109.128.3`(內網)與 `104.199.162.243`(外網)是同一台 DB 主機的兩個 IP**:部署在 GCP 內網的 SIT/UAT 後端走內網位址,地端開發者從外部走外網位址,連到的是同一顆資料庫。因此:\n\n- 地端跑 `local` → 連 `rdss` = **SIT 測試團隊使用的同一顆 DB**\n- 地端跑 `localuat` → 連 `rdss_n` = **UAT 測試團隊使用的同一顆 DB**\n\n> 佐證:兩位址上的資料庫剛好都是 `rdss` + `rdss_n` 一對、四個 profile 設定檔的 DB 帳號與加密密碼字串完全相同、`10.109.128.3` 為私有網段僅內網可達。(此對應為由設定檔推斷,尚未以 SQL 查證主機內網 IP;若發現地端查到的資料與測試團隊回報不一致,先回頭驗證此假設。)\n\n---\n\n## 🗂️ Spring Profile 與資料庫對照\n\n後端(`rdss_backend_api_new`)以 `--spring.profiles.active` 決定連接的 DB,對應設定檔在 `src/main/resources/application-{profile}.yml`:\n\n| Profile | DB 主機 | 資料庫 | 用途 |\n|---|---|---|---|\n| `sit` | 10.109.128.3 | `rdss` | SIT 測試環境 |\n| `uat` | 10.109.128.3 | `rdss_n` | UAT 測試環境 |\n| `local` | 104.199.162.243 | `rdss` | 外網開發機(SIT 資料) |\n| `localuat` | 104.199.162.243 | `rdss_n` | 外網開發機(UAT 資料) |\n| `rdssuat` | 10.193.15.100 | `rdss` | 內網 UAT 主機 |\n| `prod` | 10.193.15.100 | `rdss` | ⛔ 正式環境,**地端禁止使用** |\n\n> ⚠️ `10.109.128.3` 與 `10.193.15.100` 都是**內網主機,地端(外網)連不到**(除非有 VPN)。地端切換 SIT/UAT 資料,實際使用的是外網開發機的兩個 profile:**`local`(SIT 資料,rdss)/ `localuat`(UAT 資料,rdss_n)**。\n>\n> ⚠️ 各 profile 的 `server.port` 不一致(`local` 8081、`localuat` 8080、`sit`/`uat` 80),地端啟動一律另帶 `--server.port=8081` 覆寫,前端地端設定即以 8081 為準。\n\n---\n\n## 🔑 啟動前先備妥金鑰(2026-11-24 起必做)\n\n`application-local.yml`、`application-localuat.yml` 的資料庫密碼、JWT 金鑰、解密金鑰已改由環境變數注入,設定檔內不再有值。**沒有備妥金鑰就啟動,會連不上資料庫或登入失敗。**\n\n| 環境變數 | 用途 |\n|---|---|\n| `JASYPT_ENCRYPTOR_PASSWORD` | 解開設定檔內 `ENC(...)` 加密值 |\n| `SPRING_DATASOURCE_PASSWORD` | 資料庫密碼 |\n| `JWT_SECRET` | 登入 token 簽章金鑰 |\n\n備妥步驟:\n\n1. **向技術負責人索取 `set-secrets-local.bat`。** 金鑰不放版控、不寫進本規範,只能跟技術負責人拿;不要自己猜值,也不要從別的環境複製。\n2. 把檔案放到 `rdss_backend_api_new\\scripts\\set-secrets-local.bat`(同資料夾有 `set-secrets-local.bat.example` 可對照格式)。\n3. 要用 Run and Debug(`F5`)啟動的人,再建立 `rdss_backend_api_new\\.env`,把 bat 裡三個變數抄成 `KEY=VALUE` 格式:**不加 `set`、不加引號**。\n\n   ```text\n   JASYPT_ENCRYPTOR_PASSWORD=<與 bat 相同>\n   SPRING_DATASOURCE_PASSWORD=<與 bat 相同>\n   JWT_SECRET=<與 bat 相同>\n   ```\n\n> ⚠️ `scripts/set-secrets-*.bat` 與 `.env` 都已列入 `.gitignore`,**不得用 `git add -f` 加入版控**,也不要貼到 Jira、Teams 群組或任何文件。\n>\n> ⚠️ `.env` 與 `set-secrets-local.bat` 的值要一致;技術負責人通知換金鑰時兩個檔都要改。\n\n---\n\n## ✅ 地端正確操作順序\n\n0. 先完成上一節「啟動前先備妥金鑰」。\n1. 前端確認 dev mode 的 `VITE_API_BASE_URL_V2` 為 `http://localhost:8081/`:可修改 `rdss_front/.env.dev`;若本機另有 `.env.dev.local`,Vite 會以後者為準,兩者不可互相矛盾。\n2. 以前端 dev mode 啟動(`npm run dev`);前端所有 API 會送到本機後端 8081。\n3. 在後端按 `Ctrl+Shift+D` 開啟 **Run and Debug**,從下拉選單選擇:\n   - `RDSS-SIT資料`:使用 `local` profile,連 `rdss`(SIT 測試資料)。\n   - `RDSS-UAT資料`:使用 `localuat` profile,連 `rdss_n`(UAT 測試資料)。\n4. 按 `F5` 啟動後端。需要切換 DB 時,先停止後端,改選另一組 configuration 後重新按 `F5`;前端仍維持指向 8081,不必跟著切 URL。\n\n> **責任界線:**前端 `.env.dev` 只決定「前端呼叫哪個後端位址」,不決定 DB;後端 `launch.json` 的 `--spring.profiles.active` 才決定連哪個 DB。\n>\n> 後端 `launch.json` 以 `args` 傳入 profile 與 port,以 `envFile` 載入 `rdss_backend_api_new/.env` 的三個金鑰。後端這個 `.env` 與前端的 `rdss_front/.env.dev` 是兩個檔案、用途不同,不要混用。\n\n---\n\n## ⚙️ launch.json 設定方式\n\n設定檔位置:**專案所屬工作區資料夾**的 `.vscode/launch.json`。注意 Dashboard 是以「app 所在的資料夾」往上找最近的 `.vscode/launch.json`——若 `C:\\IISI\\backend_new\\.vscode\\launch.json` 存在,會優先於 `C:\\IISI\\.vscode\\launch.json` 生效,兩份設定內容應保持一致,避免啟動吃錯設定。\n\n**每個環境建立一組具名 configuration**,以 `args` 指定 profile:\n\n> 📎 **可直接取用的範本**:[`assets/launch.json`](assets/launch.json)——已去識別化,檔內附每個參數的中文填寫說明。\n\n### 首次設定步驟(新人第一次會卡在這)\n\n1. 用 VS Code 開啟工作區,按 `Ctrl+Shift+D` 開啟 **Run and Debug** 面板。\n2. 若面板顯示「執行並偵錯」而沒有下拉選單 → 點 **建立 launch.json 檔案** → 選擇 **Java**。\n   VS Code 會在該資料夾建立 `.vscode/launch.json`。\n3. 把 `assets/launch.json` **整份覆蓋**進去,再依檔內【填寫說明】把 `<...>` 換成實際值。\n4. 確認 `projectName` 與本機 Java 專案名稱相符;不確定時看 VS Code Java Projects 面板顯示的名稱。\n5. **兩組都必須有 `envFile`**,指向 `rdss_backend_api_new/.env`(內容見「啟動前先備妥金鑰」)。\n   兩個 profile 的資料庫密碼、JWT 金鑰、解密金鑰都沒有 fallback,少了 `envFile` 會連不上資料庫、登入拿不到有效 token。\n   **不要改 yml 補預設值**:Fortify 要求設定檔不得有明碼金鑰。\n6. `envFile` 指向的檔案不存在時 VS Code 不會報錯,只會讓金鑰變成空值;啟動失敗先確認 `.env` 路徑與內容。\n7. 存檔。Run and Debug 的下拉選單就會出現「RDSS-SIT資料」「RDSS-UAT資料」兩組。\n\n> ⚠️ **只放一份。** 若 `C:\\IISI\\.vscode\\launch.json` 與 `C:\\IISI\\backend_new\\.vscode\\launch.json` 同時存在,\n> 後者優先生效,兩份內容一旦不同步就會「以為在測 UAT、實際連到 SIT」,而且不會有任何錯誤訊息。\n> 建議只保留 `backend_new/.vscode/launch.json`。\n\n\n```jsonc\n{\n    "configurations": [\n        {\n            "type": "java",\n            "name": "RDSS-SIT資料 (local, rdss)",\n            "request": "launch",\n            "cwd": "${workspaceFolder}",\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\n            "projectName": "rdss-backend-api-new",\n            "args": "--spring.profiles.active=local --server.port=8081",\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\n        },\n        {\n            "type": "java",\n            "name": "RDSS-UAT資料 (localuat, rdss_n)",\n            "request": "launch",\n            "cwd": "${workspaceFolder}",\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\n            "projectName": "rdss-backend-api-new",\n            "args": "--spring.profiles.active=localuat --server.port=8081",\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\n        }\n    ]\n}\n```\n\n---\n\n## 🚀 啟動方式(速查表)\n\n| 啟動入口 | 跑哪組設定 | 怎麼換環境 |\n|---|---|---|\n| Spring Boot Dashboard 播放鍵 | **固定第一組** | 只能去 launch.json 調整兩組設定的順序 |\n| Run and Debug(`Ctrl+Shift+D`) | **下拉選單選的那組** | 下拉直接選 → 按綠色播放鍵或 `F5` |\n| `scripts\\start-local.bat`(備用) | 固定 `local`(SIT 資料) | 不能換;要 UAT 資料請用 Run and Debug |\n\n- `start-local.bat` 會先載入同資料夾的 `set-secrets-local.bat` 再啟動;不能下中斷點,日常開發仍以 Run and Debug 為主。\n\n- 綠色播放鍵 = `F5`,同一個動作;下拉選單**只影響下一次按 F5**,不影響 Dashboard 播放鍵。\n- **同時只能跑一個**(8081 只有一個):換環境前先停掉正在跑的,停掉方式隨意——Dashboard 停止鍵 / `Shift+F5` / terminal 內 `Ctrl+C` / 直接關掉該 terminal。\n- 啟動時若出現 `Port 8081 was already in use`,是前一個程序還沒完全釋放 port,等一兩秒再啟動一次。\n- 臨時跑一次另一個環境 → 走 Run and Debug 下拉;接下來一段時間都要測另一個環境 → 改 launch.json 順序讓 Dashboard 播放鍵直接吃它。\n- 無論從哪個入口啟動,執行中的 app 都會出現在 Dashboard,可從 Dashboard 停止。\n\n---\n\n## 🖥️ 前端(rdss_front)地端啟動\n\n- 地端開發用 `--mode dev`,API 位址由 `.env.dev` 的 `VITE_API_BASE_URL_V2=http://localhost:8081/` 指向地端後端(所以後端啟動固定帶 `--server.port=8081`)。\n- 若存在 `.env.dev.local`,Vite 會以該檔覆蓋 `.env.dev`;請同步確認 `VITE_API_BASE_URL_V2` 也指向 8081。`.env.dev.local` 符合現有 `*.local` Git 忽略規則,適合保留本機覆寫值。\n- **Port 衝突**:Vite 預設 5173,若本機還跑著其他專案的 dev server(如 `ai_coding_agent/frontend` 佔住 `127.0.0.1:5173`),瀏覽 `localhost:5173` 會被導到別的專案。此時改用專屬 port 啟動:\n\n  ```powershell\n  npx vite --mode dev --port 5180\n  ```\n\n  之後固定用 `http://localhost:5180` 開 RDSS 前端。`--port` 只是指令參數,**不落任何檔案、不會進版控**。\n  (注意:`npm run dev -- --port 5180` 在 Windows 下參數會被 npm 吃掉而失效,請直接用上面的 `npx vite` 寫法。)\n- Dev server 連續跑太久(1~2 天)可能因 Node heap 耗盡而崩潰(`JavaScript heap out of memory`)。長時間掛著的話,啟動前先設 `$env:NODE_OPTIONS = \'--max-old-space-size=4096\'` 加大記憶體上限;掛掉時重啟即可,不影響程式碼。\n- ⚠️ `.env.dev` 是**被 git 追蹤、僅供 dev／地端測試使用的設定檔**。把 API 位址改成 `localhost:8081` 屬於個人地端暫時修改,**未經團隊確認不得擅自 commit、push 或隨版本上板**;送版前必須以 `git status`／差異內容再次確認排除。若使用被忽略的 `.env.dev.local` 覆寫,仍要避免留下與實際測試目標不符的舊值。\n\n---\n\n## 🚧 Spring Boot Dashboard 的限制(踩雷紀錄)\n\nVS Code 的 Spring Boot Dashboard extension(vscjava.vscode-spring-boot-dashboard)有以下限制,設定時不要踩:\n\n1. **一個專案只會顯示一個節點**,無法像 Eclipse STS 版一樣在專案下列出多組啟動設定讓你選。\n2. 播放鍵啟動時,只會取 launch.json 中**第一個** `mainClass` + `projectName` 相符的設定,後面的永遠不會被用到。\n3. Dashboard 是把設定物件直接丟給 debugger,**不會解析 `${input:xxx}` 輸入變數**——在 `args` 裡用 `${input:}` 做選單,從 Dashboard 啟動時不會跳出選擇視窗,profile 會變成未解析的字面值,等於沒載入任何環境設定(DB 連線不明)。請勿使用這種寫法。\n4. 若相符的設定 `args` 為空(或找不到相符設定),app 會以 `application.yml` 的預設 profile(`local`)啟動,**連到外網開發機 104.199.162.243**,而不是 SIT/UAT。發現連錯 DB 時,先用 `netstat -ano` 對照 app 的 PID 確認實際連線的 DB 主機。\n\n---\n\n## 🔗 DB 連線字串參數(2026-12-17 起)\n\n各 profile 的 `spring.datasource.url` 除了主機與 `database=` 之外,**連線參數一律相同**:\n\n```text\nencrypt=true;trustServerCertificate=true;rewriteBatchedStatements=true;datetimeParameterType=datetime\n```\n\n1. **不得加 `selectMethod=cursor`。** 加了之後,SQL Server JDBC driver 會把每個 SELECT 都改用伺服器游標執行,`SELECT NEXT VALUE FOR` 每次會吃掉 2 個序號、程式只拿到第 2 個,全系統用 sequence 取的號都會跳號(只跳號、不重複)。一般查詢也會變慢、大查詢容易逾時。\n2. **新增 profile 不要整份複製舊檔就算完成。** 連線字串裡每個參數都要知道用途;查不出用途的參數先問技術負責人,不要照抄。\n3. **問題只在某個環境發生、SIT 重現不出來時,先比對兩邊 profile 的設定差異**(連線字串、port、金鑰來源等),再查程式。\n\n> 踩雷紀錄(KAN-2456):專案第一版設定檔就帶著 `selectMethod=cursor`,之後新增的 profile 都是複製前一份,參數一路沿用。`sit`、`local` 在 09-08 修查詢逾時時拿掉了,其他環境沒跟著拿,所以板橋 SIT 一直測不出來,到資服司 UAT 報名序號跳號(2、4)才發現。2026-12-17 已把全部 profile 的這個參數拿掉。\n>\n> 上版後如果還是跳號,代表那台主機用環境變數覆蓋了 yml 的連線字串,要請維運確認主機設定。\n\n---\n\n## ⛔ 禁止事項\n\n- 地端啟動一律禁用 `prod` / `rdssuat` 等正式、內網主機 profile。\n- 任何 profile 的連線字串都不得加 `selectMethod=cursor`。\n- 不要為了切環境去改 `application-{profile}.yml` 的 datasource 內容;切環境只透過 launch.json 換 profile。\n- 不要把金鑰寫回 `application-{profile}.yml`,也不要 commit `set-secrets-*.bat`、`.env`;金鑰一律向技術負責人索取。\n',dv=`# 15. Git 上板流程

本章是 RDSS 前端、後端共用的 Git commit、push 與上板正式規範。人員與 AI 必須遵守同一套核心流程。

目前團隊採 \`main\` 加個人分支模式，不強制 Pull Request。核心做法是：先在個人分支整合並驗證最新 \`main\`，最後只把已驗證的 commit 以一般 push 更新至遠端 \`main\`。

---

## 30 秒看懂流程

\`\`\`text
個人分支完成 commit
  → 確認工作目錄乾淨
  → 取得並合併最新 main
  → 重新驗證前端或後端
  → 檢查真正要進 main 的差異
  → 記錄已驗證 commit SHA
  → 再確認 main 沒有更新
  → 一般 push 個人分支與 main
  → 確認該 SHA 已存在於遠端 main
\`\`\`

任何拒絕、衝突、驗證失敗或異常差異都必須停止；\`main\` 與 \`freeze\` 禁止 force push。

## 適用範圍與授權

- 本流程只適用於前端、後端程式 repository。
- 前端與後端是兩個獨立 repository，必須分別執行、驗證與回報。
- 只有使用者明確要求「上板」、「併版」或「push」時，AI 才可執行遠端 push。
- 僅要求修改、檢查、測試或 commit 時，不代表允許 push。
- 平常只在個人分支開發；正常上板流程不得在本機 \`main\` 修改或 commit。

請 AI 上板時可使用：

> 請先完整讀取開發指南的 \`15-Git上板流程.md\`，依規範幫我上板前端及後端，並分別回報驗證與上板結果。

只想檢查時可使用：

> 請先完整讀取開發指南的 \`15-Git上板流程.md\`，只檢查目前是否符合上板條件，不要 commit、不要 push。

## 個人設定

每位 PG 在前端、後端 repository 各設定一次。先切到自己的個人分支，將角括號內的文字替換成自己的資料後再執行：

\`\`\`powershell
git config --local rdss.branchName "<個人分支名稱>"
git config --local rdss.developerName "<開發者姓名>"
\`\`\`

- \`<個人分支名稱>\`：填入自己目前使用的個人分支，必須與 \`git branch --show-current\` 的結果相同，且不可填 \`main\`。
- \`<開發者姓名>\`：填入自己的姓名，後續會用於確認 commit 紀錄。
- 角括號與提示文字只是填寫位置，必須替換，不可原樣執行。

確認設定：

\`\`\`powershell
git config --local --get rdss.branchName
git config --local --get rdss.developerName
git branch --show-current
\`\`\`

設定的分支必須與目前分支相同，且不可為 \`main\`。設定只寫入該 repository 的 \`.git/config\`，不會被 commit，也不會影響其他 PG。

Repository 管理者必須確認遠端 \`main\`：

- 禁止 force push。
- 禁止刪除 \`main\`。
- 管理者與 bypass 權限也不能略過上述限制。
- 保留團隊需要的一般 direct push 權限；本流程不強制 PR。

遠端保護尚未確認前，不可宣稱本流程已完整啟用。

## 絕對禁止事項

- 禁止對 \`main\`、\`freeze\` 執行 \`git push --force\`、\`git push --force-with-lease\` 或其他強制更新。
- 禁止強制更新別人的個人分支。
- 禁止刪除遠端 \`main\`、\`freeze\`。
- 禁止以 \`reset --hard\`、\`clean\`、rebase、amend 等方式改寫已推送的 \`main\`。
- 禁止在本機 \`main\` 建立個人 commit 或 merge commit。
- 禁止盲目使用 \`git add .\`、\`git add -A\` 或 \`git add -u\`。
- 禁止提交密碼、私鑰、token、\`.env\`、\`.env.*\`、本機設定、\`application-local.yml\`、\`target/\`、\`dist/\` 或 \`node_modules/\`。
- 同步或 push 遭拒時禁止繞過保護。

## 強制推送的界線（2026-12-21）

| 分支 | 可不可以強制推送 | 說明 |
|---|---|---|
| \`main\` | 不可以 | 所有人共用的主線，任何情況都不強推 |
| \`freeze\` | 不可以 | 凍版分支，見下一節 |
| 自己的個人分支 | 可以，自行負責 | 只影響自己的分支；強推前確認沒有人拿這條分支當基礎 |
| 別人的個人分支 | 不可以 | 不推、不強推別人的分支 |

- 上板流程裡推個人分支與 \`main\` 的那兩個 push 仍然只用一般 push。個人分支強推過之後要上板，先把個人分支整理到包含最新 \`main\`，再照標準流程走。
- 上板時 \`main\` 的 push 被拒絕，代表別人先上板了，回到同步步驟重來；不可用強推解決。

## freeze 凍版分支（2026-12-21）

前端、後端各有一條 \`freeze\` 分支，是對外交代用的凍版版本。

- \`freeze\` 只由 alvis 維護。其他人不推、不在上面 commit、不從它開分支修正。
- 修正照舊在個人分支做、進 \`main\`。\`freeze\` 只在指定時才更新到 \`main\` 當時最新的 commit，所以 \`freeze\` 上的內容一定也在 \`main\` 裡。
- 誤推到 \`freeze\` 時不要自己退回或強推，通知 alvis 處理。

## Git 使用情況健檢（2026-12-21）

用唯讀的 git 指令定期檢查兩個 repository 有沒有照本章在走。檢查項目：

1. \`main\`、\`freeze\` 有沒有被強制更新。
2. \`freeze\` 的位置與維護紀錄是否相同，有沒有不在 \`main\` 裡的 commit。
3. 個人分支有沒有放很久還沒進 \`main\` 的 commit。
4. 有沒有在本機 \`main\` 上合併再推上去的痕跡。
5. commit 訊息是否以 \`[模組代號][開發者姓名]\` 開頭。
6. 進 \`main\` 的 commit 有沒有帶到禁止提交的檔案。
7. 有沒有名單以外的新分支。

個人分支被強制更新、個人分支落後 \`main\` 幾筆只列數字，不算異常。遠端分支保護設定要有 repository 管理權限才看得到，健檢不查，由管理者另外確認。

## Commit 規則

先檢查所有異動：

\`\`\`bash
git branch --show-current
git status --short --branch
git diff -- <明確檔案路徑>
git diff --cached -- <明確檔案路徑>
\`\`\`

只加入本次任務的明確檔案：

\`\`\`bash
git add <檔案路徑一> <檔案路徑二>
\`\`\`

Commit 訊息格式：

\`\`\`text
[模組代號][開發者姓名][修正內容]
\`\`\`

開發者姓名必須使用 repository-local 的 \`rdss.developerName\`，不可套用其他人的姓名。

完成必要 commit 後執行：

\`\`\`bash
git status --porcelain
\`\`\`

輸出必須完全為空。任何 staged、unstaged 或 untracked 檔案都代表本機驗證內容可能與實際 push 的 commit 不一致。

## 標準上板流程

以下步驟對每個要上板的 repository 分別執行。

### 1. 確認 repository 與個人分支

\`\`\`powershell
git rev-parse --show-toplevel
git status --short --branch
git remote -v

$BRANCH_NAME = [string](git config --local --get rdss.branchName)
$DEVELOPER_NAME = [string](git config --local --get rdss.developerName)
$CURRENT_BRANCH = [string](git branch --show-current)

$BRANCH_NAME = $BRANCH_NAME.Trim()
$DEVELOPER_NAME = $DEVELOPER_NAME.Trim()
$CURRENT_BRANCH = $CURRENT_BRANCH.Trim()

git check-ref-format --branch $BRANCH_NAME
\`\`\`

必須確認 repository 與 remote \`origin\` 正確；個人分支與開發者設定不可為空；\`$CURRENT_BRANCH\` 必須完全等於 \`$BRANCH_NAME\`，且不得為 \`main\` 或 detached HEAD。

### 2. 取得並合併最新 main

保持在個人分支：

\`\`\`bash
git status --porcelain
git fetch origin main:main
git merge main
git status --porcelain
\`\`\`

- merge 前後工作目錄都必須乾淨。
- fetch 出現 rejected、non-fast-forward、forced update 或其他失敗時立即停止。這可能代表遠端 \`main\` 歷史被改寫。
- merge conflict 時立即停止並列出衝突檔案，不得猜測解法後繼續上板。

### 3. 驗證合併後版本

後端編譯可擇一，不要求兩次都做（2026-12-15）：

| 方式 | 成功依據 |
|---|---|
| 手動 compile（IDE 或 Maven） | 已確認整個後端專案編譯成功，原始碼與最後待推 commit 完全一致 |
| mirror compile（隔離副本） | 在隔離副本編譯固定 SHA，成功結果指向該待推版本 |

- 先合併最新 main，再驗證最終版本。手動驗證已通過且版本未變，就不重跑 mirror；已有同版本 mirror 成功結果也不用再手動編一次。
- 手動方式可執行 \`mvnw.cmd -q -DskipTests compile\`，或使用 IDE 的後端專案編譯並確認成功；只有按過按鈕、沒有紅線或服務仍在運行，不算編譯成功。
- 記錄完整 commit SHA、方法、成功結果與時間／日誌（有日誌時）；使用者明確確認該最終版本已手動編譯成功可採用，但 AI 必須標示「使用者確認」，不能冒稱自己執行過。
- commit 前手動編過時，須確認提交原始碼與已編譯內容完全一致；編完又修改、合併 main、解衝突或無法對應版本時，重新擇一驗證。不要沿用合併前的舊結果。
- 本機後端運行時，手動 compile 也可能改寫 target/classes；使用 mirror／隔離副本，或由使用者先停止服務再編譯，AI 不自行停止服務。
- 不額外要求 clean、測試或 package；編譯失敗或未確認成功時不推送。

需執行 mirror 時，使用環境既有的編譯腳本；RDSS 共用腳本以 \`-Sha\` 指定待驗證版本。腳本完整路徑依各人安裝位置填入：

\`\`\`powershell
$VERIFY_SHA = (git rev-parse HEAD).Trim()
powershell -NoProfile -ExecutionPolicy Bypass -File "<mirror-compile.ps1完整路徑>" -Sha $VERIFY_SHA
\`\`\`

後續固定的 \`$DEPLOY_SHA\` 必須與這次成功驗證的版本一致。這項擇一規則只調整後端編譯方式，前端仍遵守其適用的驗證規定。

前端至少執行：

\`\`\`bash
npm run lint
npm run build:dev
\`\`\`

Repository 若有更完整的必要測試，仍須一併執行。任一必要驗證失敗即停止。

### 4. 審查上板差異並固定 SHA

\`\`\`powershell
git status --porcelain
git diff --name-status main...HEAD
git diff --stat main...HEAD
$DEPLOY_SHA = [string](git rev-parse HEAD)
$DEPLOY_SHA = $DEPLOY_SHA.Trim()
\`\`\`

必須確認：

- 工作目錄完全乾淨。
- 差異只包含本次任務。
- 沒有陌生檔案、敏感設定或非預期刪除。
- 沒有編譯產物、套件目錄或其他不應提交的內容。

\`$DEPLOY_SHA\` 必須為非空的完整 commit SHA。後續只能檢查及推送這個已完成驗證與差異審查的 commit。

### 5. 上板前最後同步閘門

\`\`\`powershell
git status --porcelain

$CURRENT_SHA = [string](git rev-parse HEAD)
$CURRENT_SHA = $CURRENT_SHA.Trim()

git fetch origin main:main
git merge-base --is-ancestor main $DEPLOY_SHA
\`\`\`

- 工作目錄必須仍然乾淨。
- \`$CURRENT_SHA\` 必須仍完全等於 \`$DEPLOY_SHA\`。
- ancestor 指令 exit code \`0\`：本次上板 SHA 包含最新 \`main\`，可以繼續。
- 非 \`0\`：驗證期間 \`main\` 已更新，回到步驟 2，重新 merge、驗證與審查差異。

### 6. 推送已驗證 SHA

推送已驗證版本：

\`\`\`powershell
git push origin "\${DEPLOY_SHA}:refs/heads/\${BRANCH_NAME}"
git push origin "\${DEPLOY_SHA}:refs/heads/main"
\`\`\`

必須使用完整目的 ref \`refs/heads/...\`，讓遠端個人分支第一次建立時也能正確推送。兩次 push 必須使用同一個 \`$DEPLOY_SHA\`。

只能使用一般 push。若個人分支 push 失敗，不能繼續更新 \`main\`；若 \`main\` push 被 rejected 或 non-fast-forward，代表其他人可能已搶先上板，回到步驟 2 重新執行，禁止 force。

### 7. 上板後確認

\`\`\`powershell
git fetch origin main:main
git merge-base --is-ancestor $DEPLOY_SHA main
git rev-parse main
\`\`\`

- ancestor 指令 exit code \`0\`：本次 SHA 已存在於遠端 \`main\` 歷史中，可以回報成功。
- 非 \`0\`：本次 SHA 不在遠端 \`main\`，不得回報完成。

不要求遠端 \`main\` 與本機 \`HEAD\` 永遠相同，因為其他人可能在本次上板後又成功上板；只要本次 SHA 仍是 \`main\` 的 ancestor，就代表本次版本已正確進入主幹。

## 強制停止條件

| 情況 | 處理方式 |
|---|---|
| 個人分支或開發者設定缺少 | 停止，請 PG 完成 repository-local 設定 |
| 目前位於 \`main\` | 停止，回到正確個人分支重新確認 |
| repository 或 remote 無法確認 | 停止，不 commit、不 push |
| \`git status --porcelain\` 有任何輸出 | 停止，先釐清 staged、unstaged 或 untracked 檔案 |
| fetch 顯示 rejected、non-fast-forward 或 forced update | 停止，請管理者確認 \`main\` 歷史 |
| merge conflict | 停止並回報衝突，不可繼續 push |
| 驗證失敗 | 停止，不 push |
| 差異包含非本次任務、敏感設定或非預期刪除 | 停止並修正上板範圍 |
| \`HEAD\` 與 \`$DEPLOY_SHA\` 不一致 | 停止，重新驗證與審查 |
| 最後同步閘門失敗 | 回到同步、merge 與驗證步驟 |
| 個人分支 push 失敗 | 停止，不更新 \`main\` |
| \`main\` push 被拒絕 | 回到同步、merge 與驗證步驟，禁止 force |
| 上板後本次 SHA 不是 \`main\` 的 ancestor | 不可回報完成，先確認遠端狀態 |

## 不使用 PR 的界線

本流程可防止一般 push 蓋掉別人的 commit，也能攔截遠端歷史改寫、驗證期間競爭與大量異常差異，但不等於程式碼審查制度。

- Git 只能阻止非 fast-forward，無法判斷一個合法 fast-forward commit 的業務內容是否正確。
- 若團隊沒有人審 PR，僅增加 PR 步驟並不會自動提高品質。
- 不使用 PR 時，更必須落實遠端禁止 force push、差異審查、必要驗證及停止條件。
- 若未來具備固定 reviewer 或 CI，可再將人工審查或自動檢查加入 \`main\` 的伺服器端閘門。

## 完成回報

每個 repository 分別回報：

- 前端或後端及個人分支名稱。
- 本次 \`$DEPLOY_SHA\`。
- 已執行的驗證及結果。
- 個人分支 push 結果。
- 遠端 \`main\` push 結果。
- 本次 SHA 是否存在於遠端 \`main\` 的核對結果。

只有前端與後端各自完成全部步驟時，才能回報「前後端均已上板完成」。
`,uv=`# 16. 錯誤代碼與例外日誌

程式沒預期到的錯誤（DB 連不上、欄位截斷、NullPointer…）發生時，使用者只看到一句固定的話加一組錯誤代碼；例外原文與堆疊只進後端 log。維運拿代碼去 log 搜，就找到那一筆。

---

## 📋 適用範圍

| 情況 | 做法 | 使用者看到 |
|---|---|---|
| 業務驗證失敗（必填、超長、狀態不符、找不到資料） | 照原本做法，回明確原因 | 「主要營業項目不可超過200字」 |
| 程式沒預期的例外（\`catch (Exception e)\`） | **走錯誤代碼機制** | 「系統處理失敗，請稍後再試（錯誤代碼 261021-K7M2QX）」 |

判斷標準：使用者改資料就能避開的，是業務驗證；使用者怎麼改都避不開的，是例外。

---

## 🔢 代碼格式

\`\`\`
yyMMdd-XXXXXX
261021-K7M2QX
\`\`\`

- 前 6 碼是西元日期，維運直接知道要開哪一天的 log 檔
- 後 6 碼隨機大寫英數，字元集去掉 \`0 O 1 I\`，避免口述或抄寫混淆
- 代碼由後端 \`ErrorRef\` 產生，前端不產生、不解析

---

## 💬 使用者看到的訊息

固定句型，只有代碼會變：

\`\`\`
系統處理失敗，請稍後再試（錯誤代碼 261021-K7M2QX）
\`\`\`

模組化儲存（營運計畫書各章節這種一次存多個模組的 API）的回應長這樣，前端全站處理器會逐行顯示：

\`\`\`json
{
  "success": false,
  "message": "1. 公司簡介：系統處理失敗，請稍後再試（錯誤代碼 261021-K7M2QX）",
  "details": [
    { "moduleName": "單位規模", "success": true,  "message": "更新成功" },
    { "moduleName": "公司簡介", "success": false, "message": "系統處理失敗，請稍後再試（錯誤代碼 261021-K7M2QX）" }
  ]
}
\`\`\`

全站最後防線（\`RestApiExceptionHandler\`）也附代碼：

\`\`\`
操作失敗，請確認資料後重試（錯誤代碼 261021-K7M2QX）
系統發生錯誤，請稍後再試（錯誤代碼 261021-K7M2QX）
\`\`\`

### ❌ 禁止出現在回應裡的東西

- \`e.getMessage()\`、SQL 錯誤原文、例外類別名稱、堆疊
- 資料表或欄位名稱
- 「成功 N 個、失敗 M 個」這種統計句（使用者要的是哪裡錯，不是幾個錯）

這也是 Fortify「資訊外洩」類的掃描項目，見第 12 章。

---

## 📝 log 格式

每個代碼對應**一行** ERROR log，後面接完整堆疊：

\`\`\`
[ERR 261021-K7M2QX] 更新公司簡介失敗 | user=116T3539 uri=/PNR012U11/operationPlan/1A/save | DataIntegrityViolationException: could not execute statement...
    at ...
\`\`\`

| 欄位 | 內容 | 來源 |
|---|---|---|
| \`[ERR 代碼]\` | 固定前綴，搜 log 用 | \`ErrorRef\` 自動加 |
| 第二段 | 哪個功能、哪個模組（程式自己寫，用中文） | 呼叫端傳入 |
| \`user=\` | 登入帳號 | \`ErrorRef\` 從 Spring Security 取 |
| \`uri=\` | 當次請求路徑 | \`ErrorRef\` 從 request 取 |
| 第三段 | 例外類別與原文 | \`ErrorRef\` 自動加 |

同一個例外**只記一次**：catch 裡呼叫 \`ErrorRef\` 之後，不要再另外 \`log.error(..., e)\`，否則堆疊會出現兩遍。

### 各環境 log 位置

| 環境 | 位置 |
|---|---|
| 本機 | 後端 console；若有設 \`logging.file.name\` 則看該檔 |
| SIT | \`/home/rdss/api/logs/rdss-api.log\` |
| 資服司 UAT（rdssuat） | 比照 SIT 路徑（設定檔裡的 \`C:/rdss\` 是舊值，不要照抄） |
| 正式 | 兩台 AP active-standby，**兩台都要搜** |

查法：

\`\`\`bash
grep -n "ERR 261021-K7M2QX" rdss-api.log
\`\`\`

---

## ☕ 後端寫法

工具類：\`moi.rdss.platform.utils.ErrorRef\`

| 方法 | 用途 |
|---|---|
| \`ErrorRef.logAndMessage(log, "哪個功能", e)\` | 記 log 並回傳給使用者的整句訊息（最常用） |
| \`ErrorRef.log(log, "哪個功能", e)\` | 只記 log，回傳代碼，自己組訊息時用 |
| \`ErrorRef.userMessage(code)\` | 用代碼組固定句型 |

### 範例 1：模組化儲存的 catch

\`\`\`java
} catch (Exception e) {
    response.addDetail("公司簡介", false, ErrorRef.logAndMessage(log, "更新公司簡介失敗", e));
    failCount++;
}
\`\`\`

### 範例 2：整支 API 的最外層 catch

\`\`\`java
} catch (Exception e) {
    return OperationPlanCh4_4SaveRes.failure(ErrorRef.logAndMessage(log, "2A 研發願景儲存失敗", e));
}
\`\`\`

### 範例 3：改之前 ❌ → 改之後 ✓

\`\`\`java
// ❌ 例外原文丟給使用者，log 又多記一次堆疊
log.error("更新公司簡介失敗", e);
response.addDetail("公司簡介", false, "更新失敗: " + e.getMessage());

// ❌ 使用者只看到「處理失敗」，回報時對不回 log
log.error("更新公司簡介失敗", e);
response.addDetail("公司簡介", false, "處理失敗");

// ✓
response.addDetail("公司簡介", false, ErrorRef.logAndMessage(log, "更新公司簡介失敗", e));
\`\`\`

### 什麼時候不用 ErrorRef

- 業務驗證：直接回原因，例如 \`failure("資料驗證失敗", errorMessages)\`
- 可預期且使用者能處理的狀況：例如「查無報名資料，請先完成報名」
- 查詢 API 的例外：直接 \`throw\`，交給 \`RestApiExceptionHandler\` 統一處理即可

---

## 🖥️ 前端規則

- 照後端 \`message\` 顯示，不自行改寫、不拆解代碼
- 模組化儲存回應（\`details[]\` 內有 \`moduleName\`）：\`success:false\` 一律紅叉顯示，\`message\` 以換行拆成多行；\`main.js\` 全站處理器已實作，頁面不要再自己跳第二個提示
- 不要把 axios error 的 \`error.message\`（例如 \`Request failed with status code 500\`）顯示給使用者
- 需要客製訊息的頁面，在 mutation 加 \`meta: { includeGlobalSuccess: false }\` 自己接，但訊息內容仍須遵守本章規則

---

## ✅ 檢查清單

- [ ] \`catch (Exception e)\` 裡沒有 \`e.getMessage()\` 進回應
- [ ] 使用者訊息是固定句型加代碼，不是「處理失敗」四個字
- [ ] 同一個例外只有一行 \`[ERR ...]\` log，沒有重複的 \`log.error\`
- [ ] 業務驗證沒有誤用錯誤代碼（使用者看得懂的原因要直接寫）
- [ ] 前端沒有解析代碼或自行改寫訊息

---

## 📌 現況（2026-10-21）

- 已套用：營運計畫書各章節儲存 API（1A／1B／1C／2A／3A／3B，一般、新申請、原用人、自創）、\`RestApiExceptionHandler\` 的 RuntimeException 與 Exception 兩個最後防線
- 其他模組的 catch 區塊仍是舊寫法，新寫或改到時一併換成 \`ErrorRef\`
`,fv=`# 18. Jira 問題單建單與狀態流程

驗測期間（PMO 驗測、資服司驗測、內部自測）發現的問題，一律在 Jira KAN 專案開「子任務」。這一章規定單子怎麼建、狀態怎麼押、每個人身上只會有哪些狀態。每日修復進度統計與「疑似漏押」清單都照這份規則跑，押錯的單會被列出來。

2026-11-09 定版。

---

## 📌 兩種來源，用標籤分

| 標籤 | 誰提的 | 修完誰複測 |
|---|---|---|
| \`PMO驗測\` | PMO 提出的 | 交回 PM，PM 丟回 PMO 自己測 |
| \`自行驗測\` | 不是 PMO 提的，我們自己發現的（資服司驗測現場、內部自測、開發時發現） | 該模組測試負責人複測 |

- 建單時一定選一個，沒選就看不出修完該轉給誰。
- **種類只看標籤，不看建立人**：PMO 的單是小助理用 PM 帳號建的，但 PM 偶爾也會自己建資服司的單。

---

## 🔁 狀態流程

| 步驟 | 誰 | 情況 | 押狀態 | 受託人轉給 |
|---|---|---|---|---|
| 建單 | 建單人 | 確認是問題 | 待處理 | 該模組 PG |
| 建單 | 建單人 | 一看就是新需求或暫時不修 | 待確認 | PM |
| 處理 | PG | 修完，\`自行驗測\` 的單 | 已修正 | 該模組測試負責人 |
| 處理 | PG | 修完，\`PMO驗測\` 的單 | 已修正 | PM |
| 處理 | PG | 修不了或判定是新需求 | 待確認 | PM |
| 複測 | 測試負責人 | 複測通過 | 完成 | PM |
| 複測 | 測試負責人 | 複測沒過 | 退回修改 | 該模組 PG，留言寫哪裡沒過 |

- 「處理中」在統計上 = Jira 的 進行中 ＋ 退回修改。
- 不會有「PG 修完丟給測試人員、測試人員再押待確認」：新需求／修不了在 PG 那一步就押待確認轉 PM。
- 複測結果寫留言，不要改描述。

---

## 👤 每個角色身上只會有這些狀態

| 角色 | 身上該有的狀態 | 出現就是漏押／漏轉 |
|---|---|---|
| PG（模組開發負責人） | 待處理、處理中（進行中／退回修改） | 已修正（修完沒轉人）、待確認、完成 |
| 測試負責人 | 已修正（限 \`自行驗測\`，等複測） | 待處理（PG 修完沒押已修正）、待確認、完成（複測完沒轉回 PM） |
| PM | 待確認、完成、已修正（限 \`PMO驗測\`） | 待處理、處理中（該押待確認沒押） |
| 未指派 | 無 | 全部（建單沒押受託人就是漏押） |

員額申請（alvis.wu）、甄選作業（Owen Su）的 PG 與測試負責人是同一人，已修正掛自己是正常的。

---

## 🧭 模組窗口（2026-11-09 版）

| 模組 | 開發負責人（PG，建單時的受託人） | 測試負責人（修完轉回給） |
|---|---|---|
| 入口網站 | 葛俊佑 | yihsin.lai |
| 系統管理 | 葛俊佑 | yihsin.lai |
| 專案辦公室 | 葛俊佑 | yihsin.lai |
| 員額申請 | alvis.wu | alvis.wu |
| 甄選作業 | Owen Su | Owen Su |
| 役男管理 | Logan.chang | erica.yang |
| 成效管理 | chengyu.cheng | christy Kuo |
| 管考獎懲 | chengyu.cheng | christy Kuo |
| 基金管理 | chengyu.cheng | jill.chan |

模組名只用這九個。單子屬於哪個模組，看它掛的「功能」父議題再往上一層的大型工作，所以父系掛錯模組就統計錯、派錯人。窗口異動以最新公告為準。

---

## 📝 建單必填

| 欄位 | 必填 | 規定 |
|---|---|---|
| 議題類型 | 必填 | 子任務 |
| 父系 | 必填 | 掛到該功能的「功能」議題；找不到問該模組 PG，不要隨便掛 |
| 摘要 | 必填 | 照下方標題格式 |
| 描述 | 必填 | 照下方描述模板 |
| 標籤 | 必填 | \`PMO驗測\` 或 \`自行驗測\` 擇一 |
| 優先順序 | 必填 | 建單人自判：Highest 立刻修、已影響測試或功能運作；High 影響主流程；Medium 一般；Low 不影響主流程的邊角 |
| 受託人 | 必填 | 待處理 → 該模組 PG；待確認 → PM。不可空白 |
| 狀態 | 必填 | 確認是問題 → 待處理；新需求或暫不修 → 待確認 |
| 截圖／檔案（雲端連結） | 選填 | **資安規定：Jira 不放附件**，不用 Jira 的附件功能、不直接附檔。截圖與測試用的檔案一律上傳雲端（SharePoint），連結貼在描述的「截圖」行。**雲端圖片檔名一律改成單號**，如 \`KAN-1849.png\`；同一張單多張圖不用自己編號，讓系統取成 \`KAN-1849 (1)\`、\`KAN-1849 (2)\`。單號建單後才有，所以先建單、再上傳改名、再把連結貼回描述 |

---

## 🏷️ 標題格式

\`\`\`
(新需求)[來源YYYYMMDD][模組] 頁面或功能 > 問題一句話
\`\`\`

| 段 | 規定 |
|---|---|
| (新需求) | 不管是測試人員還是 PG 發現的，只要判定是新需求，最前面一定加「(新需求)」四個字（半形括號）。同時狀態押待確認、受託人 PM。不是新需求就沒有這段 |
| [來源YYYYMMDD] | PMO 的單寫 \`[PMO驗測20261106/渝傑]\`，斜線後是 PMO 測試人員姓名；資服司驗測現場測出來的寫 \`[資服司驗測20261106]\`；不是在資服司驗測場合發現的（內部自測、開發時發現）寫 \`[自行驗測20261106]\`。日期是發現當天 |
| [模組] | 九個模組名之一 |
| 頁面或功能 | 選單路徑最後一層或畫面名，有頁面代號（如 PNR023b01）可放這裡 |
| 問題一句話 | 60 字內講完「哪裡怎麼了」。帳號、測資、步驟、截圖都寫到描述，不塞標題 |

例：

\`\`\`
[資服司驗測20261106][役男管理] 出境狀態查詢 > 已核准役男未顯示三顆函文按鈕
(新需求)[資服司驗測20261029][役男管理] 健保申報匯出 > 退保月份要預設系統年月
[PMO驗測20260910/渝傑][甄選作業] 錄用名冊核定查詢 > 選次別查詢後下方按鍵未依舊系統顯示
\`\`\`

舊的「【PMO/姓名】」「(待確認)」「(re-test)」前綴不再用；已建的單不用回頭改。待確認看狀態、複測看留言。

---

## 🧾 描述模板

測試人員在驗測現場能記下四件事就夠了。不寫環境（修復與驗證都在板橋 SIT 再包版，環境沒有資訊量），不要求逐步操作步驟（麵包屑加測試資料就能重現）。

\`\`\`
麵包屑:
測試資料:
現有問題:
預期結果:
截圖:
\`\`\`

| 行 | 寫什麼 |
|---|---|
| 麵包屑 | 問題發生的地方，選單 > 頁面 > 按鈕 |
| 測試資料 | 登入帳號、用的檔案（放雲端，連結寫在截圖行）、身分證字號、年度、案號等，PG 要能照著重現 |
| 現有問題 | 問題是什麼、畫面怎麼呈現，錯誤訊息原文照貼 |
| 預期結果 | 要解決什麼、解決後正確呈現為何；舊系統怎麼做就寫「比照舊系統：…」 |
| 截圖 | 選填，沒有寫「無」；貼雲端連結，不掛 Jira 附件；檔名規則見上表 |

- 前四行都要有字，沒有就寫「無」，不能只貼一個截圖連結或一張 PMO 表格就送出。
- PMO 的單可以把 PMO 原始測試紀錄表格貼在模板下面，但前四行還是要填。

新需求的單把「現有問題／預期結果」換成：

\`\`\`
需求內容:要加什麼、改什麼
提出來源:誰提的（資服司承辦／PMO／內部），哪次會議或哪封信
\`\`\`

### 範例

\`\`\`
摘要:[資服司驗測20261030][員額申請] 審查作業指引 > 查驗C 審查結果確認 > 點「下載審查總分」出現異常訊息
標籤:自行驗測   優先順序:High   受託人:alvis.wu   狀態:待處理

麵包屑:員額作業 > 員額審查作業 > 審查作業指引 > 查驗C 營運計畫審查 > 審查結果確認
測試資料:管理員帳號 TCA0001
現有問題:點「下載審查總分」按鈕，畫面跳出異常訊息，沒有下載任何檔案（訊息原文:操作失敗，請確認資料後重試）
預期結果:下載審查總分 Excel
截圖:https://…/KAN-2096.jpg
\`\`\`

---

## 🔍 會被列進「疑似漏押」的情況

每日統計會附第二張表，逐條套下面規則；該補的人用 Jira 變更紀錄往前推到「最後一個動狀態或受託人卻沒走完流程的人」，PM 只是最後接收方不算，沒人動過就是建單人。**沒選標籤一律算建單人**。

| 目前狀態 | 受託人／標籤 | 疑似問題 |
|---|---|---|
| 任何 | 未指派 | 建單沒押受託人 |
| 待處理／處理中 | PM | 新需求／暫不修該押待確認沒押 |
| 待處理／處理中 | 本模組測試負責人 | PG 修完沒押已修正 |
| 待處理／處理中 | 不是本模組 PG | 受託人派錯人 |
| 待處理／處理中 | 本模組 PG 但沒標籤 | 沒選標籤 |
| 已修正 | 沒標籤 | 看不出該轉測試負責人還是 PM |
| 已修正 | \`PMO驗測\` 但不是 PM | PMO 單已修正該轉回 PM |
| 已修正 | \`自行驗測\` 但不是本模組測試負責人 | 修完忘了轉測試負責人 |
| 待確認 | 不是 PM | 待確認該掛 PM |
| 完成 | 不是 PM | 複測完沒轉回 PM |
| 任何 | 標題有「(新需求)」但狀態不是待確認 | 新需求沒押待確認 |

統計數字照 Jira 現況，不替人改；押錯回 Jira 改，下次跑自然對。

---

## ✅ 建完自我檢查

1. 標籤有押而且押對：PMO 提的押 \`PMO驗測\`，其他一律 \`自行驗測\`，只能選一個。
2. 狀態押對：一般問題「待處理」；新需求或暫不修「待確認」，而且標題最前面有「(新需求)」。
3. 受託人跟狀態對得上：待處理 → 該模組 PG；待確認 → PM。不能空白。
4. 描述的麵包屑、測試資料、現有問題、預期結果四行，每一行冒號後面都有字，沒有的寫「無」。
5. 截圖和檔案都是雲端連結貼在描述，Jira 本身沒有掛附件；雲端檔名是這張單的單號（如 KAN-1849、KAN-1849 (1)），不是手機或 PMO 給的原始檔名。

---

## 📎 相關檔案

| 檔案 | 用途 |
|---|---|
| \`RDSS_WORK_HELPER\\docs\\20261109_Jira問題單狀態流程與漏押檢核規則.md\` | 規則全文與修訂歷史 |
| \`RDSS_WORK_HELPER\\docs\\Jira建單模板_PMO驗測_V1.1.docx\` | 發給建 PMO 單的人的 Word 單頁模板（含範例）；檔名 V 號跟著下方修訂紀錄走 |
| \`RDSS_WORK_HELPER\\docs\\Jira建單模板_自行驗測_V1.1.docx\` | 發給測試人員的 Word 單頁模板（含範例） |
| \`RDSS_WORK_HELPER\\RDSS_Task_Tracker\\tools\\jira_round_progress.py\` | 每日修復進度統計與疑似漏押表的產生腳本 |

---

## 🕘 修訂紀錄

版本號就是兩份建單模板的檔名 V 號，格式「V大版.小版」：大版（V2.0）是結構性改動，欄位增減、描述模板行數或標題格式改變、流程改變，收到的人要重新學；小版（V1.1）是措辭、補充說明、單條規則收緊或放寬。每改一次規範，這裡加一列、模板升版重發；改模組窗口不升版。

| 版本 | 日期 | 異動 |
|---|---|---|
| V1.0 | 2026-11-09 | 初版：建單必填欄位、標題格式、描述模板（五行）、截圖雲端檔名改單號、模組窗口 2026-11-09 版 |
| V1.1 | 2026-11-10 | 資安規定 Jira 不放附件，截圖與檔案一律上雲端、連結貼描述「截圖」行；規則寫進本站第 18 章；模板檔名改 V大版.小版、加修訂紀錄表 |
`,pv='# 19. 異動紀錄功能代碼\n\n使用者做了新增、修改、啟用、停用這類操作時，後端會寫一筆異動紀錄（`RDSYS_USER_OP_LOG`）。紀錄上的「功能代碼」「功能名稱」是 PG 寫在程式裡的字，寫法不一致，「系統管理 > 帳號管理 > 異動紀錄查詢」的下拉就會多出一堆列，客戶照舊系統的代碼也查不到紀錄。\n\n---\n\n## 📋 適用範圍\n\n| 對象 | 要做什麼 |\n|---|---|\n| 後端 | 任何寫入 `RDSYS_USER_OP_LOG` 的程式（`LogService.createLog`、`LogUtils.log`、直接組 `RdsysUserOpLog`）都照本章填欄位 |\n| 前端 | 不產生、不寫死功能代碼；異動紀錄查詢的下拉內容由後端從紀錄表取出 |\n\n異動紀錄查詢的「功能代碼」下拉 = 紀錄表裡出現過的「功能代碼＋功能名稱」去重複。程式多寫出一種組合，下拉就多一列。\n\n---\n\n## 🔢 四條規則\n\n### 1. 功能代碼用查到的，不拿手邊的頁面代號來填\n\n| | 寫法 | 例 |\n|---|---|---|\n| ✓ | 依規則 2 查到的功能代碼 | `ADM_0106`、`PTM_0309`、`RFM_0501`（舊系統有記）；`ADM_210B01`（舊系統沒有，權限表的代碼就是這個） |\n| ❌ | 直接拿 controller 的頁面代號／API 代號來填 | `ADM011B01`、`PTM032B01`、`QSP_042B07` |\n| ❌ | 兩種混寫 | `RFM032B01(RFM_0501)` |\n\n判斷對錯看的是「規則 2 查不查得到」，不是長相。頁面代號是新系統 controller 的 URI 前綴，只用在 API 路徑；舊系統留下來的功能代碼多半是 `模組_四碼數字`，新系統才有的功能在權限表的代碼則有 `ADM_210B01`、`PNR_023B01` 這種格式，查到什麼就用什麼。\n\n### 2. 代碼與名稱的來源\n\n依序判斷，逐條成立才往下：\n\n1. 舊系統有記這個功能 → 代碼、名稱、操作行為照舊系統 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\` 的 `FType*.java`（代碼與名稱）與 `LogType*.java`（操作行為）。\n2. 舊系統沒記這個功能 → 代碼與名稱照權限表 `RDSYS_PERMISSION` 的 `FUNC_CODE`／`NAME_TEXT`。\n3. 兩邊都沒有 → 不自己編，提出來討論後補進本章。\n\n去哪裡查：\n\n| 來源 | 查法 |\n|---|---|\n| 舊系統 | 開 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\FType<模組>.java`，用功能名稱找；操作行為看同目錄 `LogType<模組>.java` |\n| 權限表 | 本站沒有列出權限表的內容（563 筆，會異動），直接查資料庫。欄位說明見第 11 章 |\n\n```sql\n-- 用功能名稱或舊系統路徑找權限表的功能代碼（板橋 SIT）\nSELECT FUNC_CODE, NAME_TEXT, ACTION_PATH\n  FROM dbo.RDSYS_PERMISSION\n WHERE NAME_TEXT LIKE N\'%公文簽辦%\';\n```\n\n異動紀錄的代碼與權限表的代碼是兩套來源，舊系統時代就不完全一致（例：釋出案件管理在異動紀錄是 `PTM_0309`，在權限表是 `PTM_0310`）。舊系統有記的功能一律照舊系統的紀錄寫法，新紀錄才會和歷史紀錄排在同一個代碼底下。\n\n### 3. 功能名稱只寫功能名稱，動作寫在操作行為\n\n| 欄位 | ❌ | ✓ |\n|---|---|---|\n| 功能名稱 `FUNC_NAME` | `憑證啟用`、`憑證停用` | `工商憑證及自然人憑證設定` |\n| 操作行為 `ACTION_TYPE` | `工商憑證及自然人憑證設定` | `工商憑證及自然人憑證設定-啟用`、`工商憑證及自然人憑證設定-停用` |\n\n新增、更新、刪除、啟用、停用、列印這類動作一律放 `ACTION_TYPE`。\n\n### 4. 同一個功能代碼只配一個功能名稱\n\n同一個代碼寫了兩種名稱，下拉就出現兩列。同一支程式的多個寫入點用同一組常數，不要各處各打一次字串。\n\n---\n\n## 📝 各欄位填什麼\n\n| 欄位 | 內容 | 例 | 常見錯誤 |\n|---|---|---|---|\n| `FUNC_CODE` | 功能代碼 | `ADM_0203` | 寫成頁面代號 |\n| `FUNC_NAME` | 功能名稱 | `系統帳號管理` | 塞進動作 |\n| `ACTION_TYPE` | 做了什麼動作 | `帳號停用設定` | 寫成 `UPDATE` 或按鈕文字 |\n| `ACTION_DETAIL` | 細節（改前改後、原因） | `KAN-xxxx 測試停用` | — |\n| `MAIN_TABLE` | 被異動的資料表 | `ACCOUNT` | — |\n| `MAIN_KEYSTRING` | 被異動那筆資料的主鍵值 | `94T129` | 寫成整句說明，之後用主鍵查不到 |\n| `USER_ACC` | **登入的操作者** | `NCA001` | 寫成被異動的帳號 |\n| `REMOTE_IP` | 操作者 IP | — | — |\n\n`USER_ACC` 一律取登入者（controller 的 `authentication.getName()` 往下傳），不要用被異動的帳號代替。\n\n---\n\n## ☕ 後端寫法\n\n```java\n// ✓ 代碼、名稱用常數；動作寫在 actionType；操作者傳登入者\nprivate static final String FUNC_CODE_MANAGE = "ADM_0203";\nprivate static final String FUNC_NAME_ACCOUNT_MANAGE = "系統帳號管理";\n\nlogService.createLog(disableReason,            // actionDetail\n        "帳號停用設定",                         // actionType\n        FUNC_CODE_MANAGE, FUNC_NAME_ACCOUNT_MANAGE,\n        account,                               // mainKeystring：被停用的帳號\n        "ACCOUNT",                             // mainTable\n        ip, operator);                         // operator：登入者\n```\n\n```java\n// ❌ 頁面代號、動作塞進名稱、操作者寫成被異動的帳號\nlogService.createLog(disableReason, "停用-確認送出",\n        "ADM022B02", "使用者帳號管理",\n        account, "ACCOUNT", ip, account);\n```\n\n用列舉的模組（`FTypeXXX`／`LogTypeXXX` 搭配 `LogUtils.log`）同樣適用：`FTypeXXX` 的代碼與名稱照規則 2，`LogTypeXXX` 的第三個參數就是操作行為。\n\n---\n\n## ✅ 檢查清單\n\n- [ ] `FUNC_CODE` 是照規則 2 查到的，不是順手填的頁面代號\n- [ ] 代碼與名稱查過舊系統 `FType*`／`LogType*`；舊系統沒有才用權限表\n- [ ] 動作寫在 `ACTION_TYPE`，`FUNC_NAME` 沒有「新增／啟用／停用」字樣\n- [ ] 同一個代碼在整個專案只有一種名稱\n- [ ] `USER_ACC` 是登入者；`MAIN_KEYSTRING` 是主鍵值\n- [ ] 做完到異動紀錄查詢操作一次：下拉沒有多出新的一列，選對應代碼查得到剛才那筆\n\n檢查有沒有寫出權限表查不到的代碼（板橋 SIT）：\n\n```sql\nSELECT L.FUNC_CODE, L.FUNC_NAME, COUNT(*) AS N, MAX(L.ACTION_TIME) AS LAST_TIME\n  FROM dbo.RDSYS_USER_OP_LOG L\n WHERE NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE = L.FUNC_CODE)\n GROUP BY L.FUNC_CODE, L.FUNC_NAME\n ORDER BY L.FUNC_CODE;\n```\n\n2026-11-27 的結果是 8 列，都是舊系統自己的代碼：`PTM_0603`、`PTM_0605`、`PTM_0607`、`PTM_0608`、`PTM_0610`、`PTM_0905`、`QSP_0107`、`QSP_0109`。多出別的列時回規則 2 核對：舊系統 `FType*` 查得到就沒問題，查不到就是寫錯了。\n\n---\n\n## 📌 現況（2026-11-27）\n\n- 2026-11-26 已把系統管理、役男管理、基金、甄選、成效、管考、員額共 20 支程式的寫法改回本章規則（KAN-1241、KAN-1762、KAN-2222），後端 main `c881057a3`。\n- 板橋 SIT 既有的錯誤代碼紀錄已換掉，下拉由 90 列變 71 列；其他環境重倒板橋 SIT 資料後會帶到（紀錄表不在固化清單）。\n- 2026-12-09 新增兩種操作行為（舊系統沒有，功能代碼沿用 `ADM_0213`／帳號功能權限設定）：`帳號權限儲存`、`系統權限資料重設`。只在「功能權限異動紀錄」（`ADM_0219`）顯示，「異動紀錄查詢」的清單與下拉都排除，見第 11 章第 13 節。\n- 下拉仍有三個代碼各兩列（`AEP_0302`、`PTM_0302`、`PTM_0304`），是舊系統歷史紀錄本身就有兩個名稱，不處理。\n',hv=`# 20. DBA 交付包

要請 DBA 在資料庫執行的任何東西（改資料、改設定、補權限、加欄位），一律做成同一種格式的交付包。不把 SQL 直接貼在訊息或 Jira 留言裡請 DBA 跑。

---

## 📋 適用範圍

| 對象 | 要做什麼 |
|---|---|
| 前端、後端 PG | 自己的功能需要改資料庫時，照本章做交付包。固化清單的表：自己在板橋 SIT 執行，再把包交給 alvis.wu 覆核。其他的表：不自己執行，包直接交給 DBA（副本給 alvis.wu） |
| alvis.wu（不在時為 SA） | 覆核固化清單的包，再通知 DBA 同步其他板橋環境；資服司 UAT 與正式環境的後續由他處理 |
| DBA | 只收符合本章格式的交付包，照執行單逐步執行板橋環境 |

權限表（\`RDSYS_PERMISSION*\`）的異動內容怎麼寫，另依第 11、13 章；交付包的格式同本章。

---

## 🔁 交付流程

1. PG 依本章做出交付包（一個 zip），先在板橋 SIT 試跑（\`@Apply=0\`，不寫入），並對過本章最後的「交付前檢查清單」。
2. 看目標表決定誰在板橋 SIT 執行、包交給誰：

| 目標表 | 板橋 SIT 誰執行 | 包交給誰 | 之後 |
|---|---|---|---|
| 在固化清單 | **PG 自己**（試跑 → \`@Apply=1\` → 驗證），結果寫進執行單 | **alvis.wu** 覆核（不在時交 SA） | alvis.wu 覆核後通知 DBA 同步其他板橋環境，並給一個新的 18 張表版號，請 DBA 把板橋 SIT 的 18 張表備份一次當最新版本（2026-12-11 起；版號 2026-12-16 起，見下一節） |
| 其他（一般資料表的修正、改資料表結構） | **DBA**。PG 只試跑，不寫入 | **DBA**，同一則訊息副本給 alvis.wu（不在時副本給 SA） | DBA 執行板橋環境，含板橋 SIT |

PG 可以自己在板橋 SIT 寫入的只有固化清單的表。同一個任務同時改到兩種表時，分成兩包。

3. 交付的訊息附一句話：改了什麼、為什麼（有 Jira 單就附單號）、哪些環境要跑、什麼時候要生效。
4. 執行結果與錯誤回覆在同一則訊息。PG 收到後把執行單環境表的狀態改成「已執行」並註明日期。
5. 資服司 UAT 與正式環境 PG 不用處理：執行單照樣把這兩列要不要跑寫清楚，後續由 alvis.wu 處理。

---

## 🏷️ 固化清單的版號（2026-12-16 起；2026-12-17 開會改成 SE 自己套固化清單）

「固化清單」是板橋 SIT（資料庫 \`rdss\`）倒資料時不能被覆蓋的 18 張表（以前叫「18 張不覆蓋表」），也是 DBA 每一版的備份，是各環境補表的基準。每更新一次就給一個版號，負責人、DBA、SE 都用版號溝通，不說「最新的那份」。

| 項目 | 規則 |
|---|---|
| 版號格式 | 流水號 \`v1\`、\`v2\`、\`v3\`…，每更新一次加 1，數字越大越新。同一天改兩次就是兩個號碼。哪一版是哪天、因為哪一包，查 \`CHANGELOG.md\` |
| 誰給版號 | 負責人。通知 DBA 時一起給，接續 \`CHANGELOG.md\` 最後一個版號 |
| 第一個版號 | \`v1\`（2026-12-16，PERM-20261216-001）。在這之前沒有版號的固化清單一律當舊版，不再使用 |
| 固化清單放哪 | DBA 的 OneDrive「MSSQL > 固化處理」底下，一版一個資料夾：\`固化<月日>_<版號>\`（例：\`固化1216_v1\`、\`固化1217_v2\`）。版號最大的資料夾就是最新版。歷史版本留著不刪。「先清空固化18張表.sql」放在「固化處理」這一層。連結向 DBA 或負責人索取，不寫在規範 |
| 固化清單資料夾裡要有 | 18 張表的內容，加一份 DBA 備份當下在 \`rdss\` 跑的驗收查詢 29 項結果（SE 拿來比對） |
| 日期乾淨備份放哪 | DBA 的 OneDrive「MSSQL」底下，照各日期的資料夾放。資料夾裡要有：乾淨備份、DBA 做乾淨備份時跑的驗收查詢 29 項結果、同一天的舊系統角色表（SE 身分重載用）。檔名不用放版號：SE 還原後會套最新的固化清單，乾淨備份裡是哪一版不影響結果 |
| 誰用 | SE 換資料時：還原日期乾淨備份 → 執行「先清空固化18張表.sql」 → 執行最新版的固化清單 → 身分重載。步驟在「測試環境」頁 |
| 我方交付包 zip | 檔名不變（\`<YYYYMMDD>_DBA_<案名>包.zip\`）。改到 18 張表的包，執行單「備註」寫一行「執行後 18 張表版號：\`v…\`」 |
| 我方紀錄 | \`CHANGELOG.md\` 每一版記一筆：版號、因為哪一包、DBA 備份的日期時間、資料夾名稱 |
| 版號在哪裡看得到 | 只在資料夾名稱；套進資料庫後，資料庫裡沒有版號。實際核對靠驗收查詢：SE 套完固化清單跑的 29 項，權限、角色、設定那幾項要與固化清單資料夾裡的結果相同 |

### 有更新時的順序

1. 負責人用下面的制式訊息通知 DBA，訊息裡給版號，附上交付包。
2. DBA 把板橋 SIT \`rdss\` 的 18 張表備份到新的資料夾 \`固化<月日>_<版號>\`。
3. DBA 在 \`rdss\` 跑驗收查詢（「測試環境」頁），結果存一份放進同一個資料夾。
4. DBA 回覆負責人：版號、備份日期時間、資料夾名稱。負責人同一天更新兩份紀錄：\`CHANGELOG.md\` 記一筆；\`RDSS_Task_Tracker\\dba\\固化清單_v<版號>.md\` 的版號表加一列、改「最後更新」日期，檔名改成新版號（\`git mv\`，不另存新檔）。

各日期的乾淨備份不用因為版號變了而重做。SE 換資料時自己拿版號最大的固化清單，所以 DBA 不用另外通知 SE。

### 給 DBA 的制式訊息

把 \`【】\` 換成這次的內容，附上交付包 zip 一起傳：

> 附上 【交付包編號】 的交付包。這包已經在板橋 SIT 執行完，結果寫在執行單裡。其他板橋環境：【照執行單環境表執行／不用跑】。
> 這次改到 【資料表英文名稱（中文說明），例：RDSYS_USER_TO_RXLE（角色表）】，它在固化清單裡。板橋 SIT 的固化清單從今天起是新版本，版號 【v數字】。
>
> 再麻煩協助做兩件事：
> 1. 把板橋 SIT rdss 的 18 張表備份到「固化處理」底下的新資料夾 固化【月日】_【v數字】。
> 2. 在 rdss 跑一次驗收查詢，結果存一份放進同一個資料夾。
>
> 做好跟我說：備份的日期時間、資料夾名稱。

### 用畫面改的也算更版（2026-12-21）

要不要給新版號，看的是「板橋 SIT 固化清單的資料有沒有被改」，不是有沒有交付包。在板橋 SIT 用系統畫面改到固化清單的設定，一樣要更版。

| 項目 | 規則 |
|---|---|
| 哪些畫面會改到 | 「帳號功能權限設定」（個人權限、勾選紀錄、功能角色）、「系統參數設定」、「排程作業狀態」（都寫系統參數表），以及其他會寫入這 18 張表的設定畫面 |
| 哪些不算 | 平常操作自然產生的資料：信件紀錄（\`MAIL_INFO\`）、待辦事項、核定或核配產生的業務身分。這些每天都在變，不用更版 |
| 改的人要做什麼 | 當天告訴負責人：在哪個畫面、改了哪個帳號或哪一項、為什麼改（有單號附單號） |
| 負責人要做什麼 | 跟交付包一樣：給版號、用制式訊息通知 DBA、更新兩份紀錄。制式訊息第一句改成「這次在板橋 SIT 用【畫面名稱】改了【內容】」，不附交付包 |
| 其他環境 | 畫面只改到板橋 SIT。板橋 UAT 等環境要同步時，仍照本章做交付包交給 DBA；資服司換資料時 SE 會套最新的固化清單，不用另外處理 |

用「帳號功能權限設定」改之前要先確認：

- 按「儲存」會把這個帳號的個人權限全部刪掉，照畫面上的勾選重建。畫面沒勾、帳號實際有的權限，一存就不見。
- 先開「個人權限差異檢查」，那個帳號不在清單上才改。在清單上就先找負責人。
- 這一頁只能編輯後台管理帳號（帳號類型或角色是 3、17、21、23）。這類帳號如果另外有不是從這一頁給的權限（例：直接下 SQL 給的、系統作業給的、帶起訖時間的），那些不在勾選裡，一存就會被拿掉；差異清單會列出來。

沒人回報時的檢查：DBA 每一版的資料夾都有一份驗收查詢 29 項結果。在板橋 SIT \`rdss\` 再跑一次，第 02～08、11～19、22～28 項跟最新版資料夾裡的不同，就是有人改過、還沒更版。這只看得出筆數與那幾個設定值的變化；只改內容、筆數不變的（例：改信件範本的文字）看不出來，所以改的人當天回報才是主要做法。

---

## 🔢 第一步：分類

DBA 會把板橋 SIT 的資料整批倒進其他測試環境（**倒資料**）。有些表倒資料時不會被覆蓋（第 17 章的固化清單，18 張表），改這些表要在每個環境各下一次 SQL（**固化**）。同一支 SQL 要交給誰、要跑幾個環境，看的是目標表：

| 分類 | 條件 | 交給誰 | 要跑哪些環境 |
|---|---|---|---|
| **A. 倒資料會帶過去** | 改的是資料，目標表**不在** 固化清單 | DBA | 板橋 SIT 一次。下次倒資料會帶到其他環境；其他板橋環境要在倒資料前就生效，執行單列出來各跑一次 |
| **B. 要固化** | 改的是資料，目標表**在** 固化清單 | PG 自己在板橋 SIT 執行後，交 alvis.wu 覆核 | 每個環境各一次：板橋 SIT、板橋 UAT、資服司 UAT，正式環境上線時 |
| **C. 改資料表結構** | 加欄位、建表、改型別（DDL） | DBA | 倒資料不會改結構，每個環境各一次 |
| **D. 每次倒完資料後重跑** | 目標表會被倒資料蓋回舊值，但該環境每次都需要這個值 | 有固化清單的表交 alvis.wu，否則交 DBA | 該環境每次倒完資料後一次 |

**執行單的第一行就寫分類與理由**，例如：

\`\`\`text
B. 要固化:MAIL_TEMPLATE 在固化清單,倒資料不會帶過去,各環境要分別下 SQL。
\`\`\`

一包裡同時有兩種分類時，第一行逐項寫出哪張表屬於哪一類。

固化清單的 18 張表（清單與各表註記以第 17 章為準，增減時兩處同步）：

\`\`\`text
RDSYS_CONFIG            RDSYS_PERMISSION        RDSYS_PERMISSION_USER
RDSYS_PERMISSION_SETUP  RDSYS_USER_TO_RXLE      RDSYS_CAROUSEL
RDSYS_CAROUSEL_TEXT     CODE_UNIT_PROD          CODE_UNIT_RANGE1
CODE_UNIT_RANGE2        CODE_UNIT_COM           JOB_QUARTZ
MAIL_ATTACHMENTLIST     MAIL_INFO               MAIL_TEMPLATE
TODO_LIST               RDSYS_CODE              RDSYS_FILE_MANAGEMENT
\`\`\`

\`RDSYS_USER_TO_RXLE\` 拆成兩種處理（2026-12-10 裁定）：

| 表內的資料 | 角色代碼 | 分類 |
|---|---|---|
| 功能角色 | 下列六種以外 | B. 要固化 |
| 業務身分 | 4、5、8、9、24、25 | D. 每次倒完資料後重跑：DBA 匯入同一天的舊系統 \`NCA_USER_TO_ROLE\` 後執行 \`PERM-20261210-011\` 整批重載。PG 不另外做交付包改這六種 |

分不清時不要猜：先對上面的清單，再查 \`INFORMATION_SCHEMA.COLUMNS\` 確認表名。

---

## 📦 交付包內容

一個資料夾，固定五個檔，打成一個 zip：

| 檔案 | 用途 | 規則 |
|---|---|---|
| \`00_DBA執行單.md\` | 給 DBA 看的說明 | 寫法見下方「執行單寫法」 |
| \`01_forward_<說明>.sql\` | 執行異動 | \`@Apply=0\` 試跑會 ROLLBACK，改成 1 才寫入 |
| \`02_verification.sql\` | 執行後檢查 | 唯讀；最後一個結果回 \`PASS\` 或 \`FAIL\` |
| \`03_rollback_<說明>.sql\` | 還原 | 同樣有 \`@Apply\`；不能還原的項目在檔頭與執行單寫明原因 |
| \`SHA256SUMS.txt\` | 四個檔的 SHA-256 | 讓 DBA 確認拿到的檔案沒被改過 |

命名：

- 資料夾：\`<YYYYMMDD>_<案名>\`，例 \`20261008_QSP010B04_STUDENT_LIMIT_YEAR_加欄位\`
- zip：\`<YYYYMMDD>_DBA_<案名>包.zip\`
- 案名有 Jira 單號就帶單號，例 \`20261126_KAN-1241_異動紀錄功能代碼換碼\`

**一包只裝一個來源的異動。** 不同任務各做一包；已經交付過的包不再混進新的 zip。

範本在下載包的 \`assets/dba-package/\`，複製後把 \`【】\` 的地方換掉。

---

## 🗄️ SQL 寫法

### \`01_forward_*.sql\`

- 檔頭註解第一行與執行單第一行相同（分類與理由），接著寫做什麼、只動哪些表與欄位、能不能重複執行。
- 開頭檢查主機與資料庫名稱，連錯資料庫直接 \`THROW\`，不寫入。
- \`DECLARE @Apply bit=0;\`：0 試跑並 ROLLBACK，1 才 COMMIT。
- 整段包在 \`BEGIN TRY … BEGIN TRANSACTION … END TRY BEGIN CATCH\` 裡，出錯整批取消。
- 異動後在同一個交易內自我檢查（筆數、殘留筆數），不符就 \`THROW\`。
- 最後回一列結果：\`RESULT\`（\`COMMITTED\`／\`DRY_RUN_ROLLED_BACK\`）、資料庫名稱、每個異動的筆數。
- 可重複執行：重跑不會多改、不會出錯。

檢查主機與資料庫名稱有兩種寫法，擇一：

| 寫法 | 什麼時候用 | 執行單要寫什麼 |
|---|---|---|
| 留 \`REPLACE_DATABASE\`／\`REPLACE_SERVER\` 讓 DBA 替換 | 同一支要跑多個環境 | 環境表逐列寫出兩個值的實值，並註明哪個是資料庫名、哪個是執行個體名 |
| 腳本內寫死允許的主機與資料庫名稱 | 只跑固定幾個資料庫 | 寫明「不需要替換任何參數」 |

改資料表結構（C）另外要做：加欄位前先查欄位是否已存在，存在就不再加；還原刪欄位前先列出已填值的筆數，並用第二個開關 \`@ConfirmedDataLoss\` 確認。

寫法限制：

- 用 SQL Server 語法。簡單查詢或刪除不用 \`WITH\` 開頭；不建 \`#temp table\`，除非真的要重複使用中間結果。
- 刪除寫 \`DELETE FROM 表 WHERE …\`，不寫 \`DELETE 別名 FROM 表 別名 JOIN …\`。
- \`RDSYS_CONFIG\` 只改指定 \`S_CODE\` 的 \`CONTENT\`，不整表覆蓋。
- \`RDSYS_PERMISSION_USER.ACCOUNT = 'NULL'\` 是字串，不是 SQL 的 NULL。
- 權限表的 SN 不寫死：新增取 \`MAX+1\`，父節點用 \`FUNC_CODE\` 查。
- 動到下列任一項，同一支 forward、同一個交易要連動 \`RDSYS_PERMISSION_SETUP\`（個人權限設定檔），規則見第 11 章第 12 節：
  - 新增或刪除個人授權（\`RDSYS_PERMISSION_USER.ACCOUNT\` 不是字串 \`'NULL'\`）
  - 改 \`RDSYS_PERMISSION.FUNC_CODE\`
  - 改 \`RDSYS_PERMISSION.NAME_TEXT\` 或 \`ACTION_PATH\`

### \`02_verification.sql\`

- 唯讀，不出現 \`INSERT\`／\`UPDATE\`／\`DELETE\`／\`ALTER\`／\`DROP\`。
- 每一段前面用註解寫「應該看到什麼」。
- 最後一個結果是一格 \`CHECK_RESULT\`：\`PASS:…\` 或 \`FAIL:原因\`。

### \`03_rollback_*.sql\`

- 與 forward 相同的主機／資料庫檢查與 \`@Apply\`。
- 還原需要執行前的舊值時，另附 \`00_backup_select.sql\`（唯讀，列出會被改的資料與還原語法），執行單寫明「執行前先跑並存檔」。
- 不提供還原的項目，在檔頭與執行單寫明原因與替代做法。

---

## 📝 執行單寫法

DBA 不需要懂程式，照著做就能完成。固定這幾段：

| 段落 | 內容 |
|---|---|
| 第一行 | 分類與理由（A／B／C／D） |
| 標題與交付資訊 | 案名、交付日期、做這包的 PG、來源（有 Jira 單寫單號，沒有就寫一句原因） |
| 要做什麼 | 用人話講改了什麼、為什麼、只動哪些表；註明不改結構／不刪資料／可重複執行 |
| 什麼時候跑 | 與後端部署的先後順序；D 類寫明每次倒完資料後 |
| 哪些環境 | 環境表，見下方 |
| 檔案 | 每個檔的用途 |
| 執行順序 | 「第 1 步、第 2 步…」，每一步寫開哪個檔、改哪一行、應該看到什麼 |
| 出現錯誤時 | 表：訊息／意思／處理 |
| 還原 | 什麼情況才還原、怎麼做 |
| 設定檔連動（權限包必填） | 動到 \`RDSYS_PERMISSION*\` 的包才有這段，二選一：\`已連動：\`哪些帳號、哪些代碼、新增或刪除幾筆；\`免連動：\`第 11 章第 12 節列的理由之一 |
| 備註 | 副作用、與其他包的關係 |

環境表規則：

- 逐列寫**板橋 SIT、板橋 UAT、資服司 UAT（rdssuat）、正式**，四個都要有。不用跑的環境也要列，寫「不執行」與原因。
- 環境名稱寫全。只寫「UAT」分不出是板橋還是資服司。
- 每列有：主機／資料庫、要填的參數實值、查到的現況（附查詢日期）、狀態（已執行＋日期＋執行人／待執行）、由誰執行。
- 現況是查資料庫得到的，不憑印象寫。查不到的環境寫「未查」。

步驟寫法：

- 每一步都有：開哪個檔、要不要改東西（改哪一行、改成什麼）、執行後應該看到的欄位與值。
- 條件一個一行。不寫「三者皆成立」這種要讀的人自己拆的話。
- 不用自己編的代號（G1、方案甲）。
- 結果與錯誤怎麼回報，寫「回覆在收到這包的同一則訊息」。

不能寫進交付包的東西：

- 密碼、API KEY、Token、\`RDSYS_CONFIG\` 整表內容。
- 個資（身分證字號、姓名、信箱）。要指定資料用主鍵或帳號。
- 簡體字。

---

## 🌐 環境實值

| 環境 | 主機 | 資料庫名 | 執行個體名（\`SERVERPROPERTY('ServerName')\`） | 由誰執行 |
|---|---|---|---|---|
| 板橋 SIT | 104.199.162.243 | \`rdss\` | \`ff987e01f09eba3\` | 固化清單的表：PG 自己。其他：DBA（PG 只試跑） |
| 板橋 UAT | 104.199.162.243 | \`rdss_n\` | \`ff987e01f09eba3\` | DBA |
| 板橋分期測試 | 104.199.162.243 | \`rdss_0101\`、\`rdss_0415\`、\`rdss_0620\`、\`rdss_0924\` | \`ff987e01f09eba3\` | DBA |
| 資服司 UAT（rdssuat） | 10.193.15.100 | \`rdss\` | 執行前由執行的人查 | PG 不用處理，由 alvis.wu 協調 |
| 正式 | 上線時確認 | 同左 | 同左 | PG 不用處理，由 alvis.wu 協調 |

查實際連到哪裡：

\`\`\`sql
SELECT DB_NAME() AS DATABASE_NAME, SERVERPROPERTY('ServerName') AS SERVER_NAME;
\`\`\`

前者填資料庫名、後者填執行個體名，**兩個不要對調**（2026-11-06 發生過填反，腳本直接報錯）。

板橋 SIT 一律由 PG 先試跑：\`@Apply=0\`，確認回 \`DRY_RUN_ROLLED_BACK\` 與預期筆數，把筆數寫進執行單當參考值。

- 固化清單的表：PG 接著自己 \`@Apply=1\` 執行、跑驗證，把板橋 SIT 那列寫成「已執行」。
- 其他的表：PG 到試跑為止，寫入交給 DBA。
- 板橋 SIT 以外的環境，PG 都不自己執行。

---

## ✅ 交付前檢查清單

- [ ] 執行單第一行是分類與理由
- [ ] 五個檔齊全，檔名照規則
- [ ] 環境表有板橋 SIT、板橋 UAT、資服司 UAT、正式四列，每列有實值、現況、狀態、由誰執行
- [ ] forward 有主機／資料庫檢查、\`@Apply\`、交易、自我檢查、結果列，可重複執行
- [ ] forward 在板橋 SIT 試跑過，結果寫進執行單；固化清單的包已在板橋 SIT 執行並驗證通過
- [ ] verification 是唯讀，最後回 \`PASS\`／\`FAIL\`
- [ ] rollback 可用，或已寫明為什麼不提供
- [ ] 步驟是「第 N 步」，每步寫了應該看到什麼
- [ ] 執行單寫了結果與錯誤回覆在同一則訊息
- [ ] 沒有密碼、金鑰、個資、簡體字
- [ ] 一包只有一個來源的異動
- [ ] 權限包有「設定檔連動」段；寫「已連動」的，forward 有寫 \`RDSYS_PERMISSION_SETUP\`，verification 有設定檔一致性段
- [ ] \`SHA256SUMS.txt\` 與檔案相符

有裝 skill 的話，\`python -X utf8 tools\\dba_package.py check <資料夾>\` 會檢查上面能自動判斷的項目。

---

## 🤖 用 skill 產生

Claude Code 使用者可以裝 \`dba-package\` skill（向 alvis.wu 索取），打 \`/dba-package\` 後它會：

1. 問要改什麼、為什麼、哪些環境。
2. 依目標表分類（A／B／C／D）。
3. 有資料庫連線就唯讀查各環境現況。
4. 套範本產生四個檔，在板橋 SIT 試跑。
5. 跑檢查、算 SHA-256、打 zip。
6. 告訴你這包要交給誰，以及交付時要附的那一句說明。

沒有用 Claude Code 的人，複製 \`assets/dba-package/\` 的範本照本章手做，格式相同。

---

## 📌 範例

| 交付包 | 分類 | 重點 |
|---|---|---|
| \`20261008_QSP010B04_STUDENT_LIMIT_YEAR_加欄位\` | C | 加欄位前先查是否存在；還原要兩個開關 |
| \`20261126_KAN-1241_異動紀錄功能代碼換碼\` | A | 板橋 SIT 的筆數寫進執行單當參考值；附 \`00_backup_select.sql\` |
| \`20261201_板橋分期測試DB_倒資料後密碼時間與排程總開關\` | D | 腳本內寫死允許的四個資料庫，不需要替換參數 |
`,mv=`# 21. 權限問題排查與處理

> 建立日期：2026-12-15
> 適用：所有模組 PG，以及 PG 使用的 AI 工具
> 本章的查詢於 2026-12-15 在板橋 SIT 逐支執行過；第 4 節的判斷規則依同日的後端程式核對

**PG 怎麼用：** 把這份檔案交給你的 AI 工具，講一句遇到什麼問題就可以，不用另外說明做法。例：「照這份檔案幫我查：板橋 SIT，帳號 ○○○ 看不到『○○○』這一頁」。

**AI 工具讀到這份檔案時：** PG 把這份檔案交給你、講了一個權限相關的問題，就是要你照本章處理。從第 1 節開始，照裡面的順序做。缺的資料由你問 PG，不要猜。

收到「看不到功能」「進不去」「不該看到卻看到」「兩個環境不一樣」這類回報時，從查原因、判定該不該改、改資料到交付，整套照本章做。各模組的頁面由各模組 PG 自己查、自己處理，負責人（alvis.wu，不在時找 SA）只做最後的覆核。

本章只講順序、查詢與判斷。下列內容在其他章，本章不重複：

| 要看什麼 | 在哪一章 |
|---|---|
| 權限表的欄位、角色清單、新增頁面的步驟、前端路由對應 | 第 11 章 |
| 個人權限設定檔連動、「帳號功能權限設定」能改什麼 | 第 11 章第 12、13 節 |
| 頁面權限與功能權限的差別、最大管理員 | 第 13 章 |
| 固化清單、倒資料 | 第 17 章（只在站台上，沒有 MD；18 張表的清單第 20 章也有一份） |
| 交付包格式、各環境的資料庫名稱 | 第 20 章 |

---

## 目錄

1. AI 工具從這裡開始
2. 先分是哪一種問題
3. 查之前先確認三件事
4. 系統怎麼判斷看不看得到
5. 查詢（Q01～Q12）
6. 查出來的結果代表什麼
7. 要改權限資料時
8. 跨模組怎麼處理
9. 要先問負責人的情況
10. 回報格式
11. 不可以做的事

---

## 1. AI 工具從這裡開始

本節是寫給 AI 工具的，「你」指 AI。PG 把這份檔案交給你，並講了一個權限相關的問題（看不到頁面、進不去、不該看到卻看到、兩個環境不一樣、報表少資料、登入後說沒有權限），就照 1.1 到 1.4 的順序開始做。

### 1.1 先把五項資料問齊

開始查之前要有這五項。PG 已經講的不再問。缺的一次問完，不要猜：

1. 哪個環境。要全名：板橋 SIT、板橋 UAT、板橋分期測試哪一組、資服司 UAT、正式。PG 只說「UAT」或「板橋」時，問是哪一個網址。
2. 哪個帳號。
3. 哪一頁。頁面名稱或功能代碼都可以；只有名稱時用 Q02 找功能代碼。是 API 被擋就要 API 路徑。
4. 預期看到什麼、實際看到什麼。
5. 誰回報的、哪一天。

### 1.2 確認查詢由誰執行

| 情況 | 怎麼做 |
|---|---|
| 你有資料庫連線工具，而且連得到那個環境 | 先執行第 3.1 節的那一句，確認連到的是哪個資料庫，再自己執行查詢 |
| 你沒有資料庫連線 | 把查詢裡角括號的地方換成實際的值，一次交一支給 PG 執行。PG 把結果貼回來再做下一支 |
| 環境是資服司 UAT 或正式 | PG 也連不到。把要跑的查詢換好值、整理成一份，請 PG 交給我方 SE 執行 |

每支查詢單獨執行。有些工具一次只回第一個結果集。

### 1.3 照這個順序做，不跳步

1. 第 2 節：判斷是哪一種問題，決定要用哪幾支查詢。
2. 第 3 節：確認環境、資料日期、程式版本。
3. 第 5 節：執行查詢，把結果原樣列出來。
4. 第 6 節：對照結果說明原因。
5. 看要不要改資料：
   - 不用改資料（重新登入、等推版、等後端重啟這一類）：直接做第 6 步。
   - 要改資料：先告訴 PG 原因與打算怎麼改，再照第 7 節做。
   - 遇到第 9 節列的情況：列出來交給 PG 去問負責人，不自己決定。
6. 照第 10 節的格式回報。

每做完一步，用一兩句話告訴 PG 查到什麼，再做下一步。

### 1.4 什麼時候要讀其他檔案

只查原因，這一份檔案就夠。下列情況才需要其他檔案。它們和本檔在下載包的同一個資料夾：你讀得到那個資料夾就自己開；讀不到就請 PG 補給你，講明要哪一份、用來做什麼。

| 什麼時候 | 要哪一份 |
|---|---|
| 要改權限資料（第 7 節） | \`20-DBA交付包.md\`、\`assets/dba-package/\` 的四個範本、\`11-頁面權限.md\` |
| 改的是個人授權 | 再加 \`assets/permission/setup_consistency_check.sql\` |
| 選單有、頁面打不開，要對前端路由 | \`11-頁面權限.md\` 第 8、9 節 |
| 進得去但不能操作 | \`13-權限模型與最大管理員規範.md\` |
| 身分代碼或模組代碼不知道是什麼 | \`11-頁面權限.md\` 第 3、8 節 |
| 跨模組，要找對方模組的 PG | \`18-Jira問題單.md\` 的「模組窗口」 |

### 1.5 必須守的限制

- 只執行本章的唯讀查詢。任何新增、修改、刪除一律做成第 20 章的交付包，不直接對資料庫下指令。
- 板橋 SIT 以外的環境不寫入。
- 查詢只回帳號、代碼、筆數。不查、不輸出、不寫進檔案的資料：姓名、身分證字號、電話、信箱。
- \`RDSYS_CONFIG\` 只查指定代碼，不整表撈。
- 沒有依據（第 7.1 節）就不下「應該開給誰」的結論，列成待確認。
- 第 11 節列的事都不做。

---

## 2. 先分是哪一種問題

| 回報的說法 | 先懷疑什麼 | 用哪幾支查詢 |
|---|---|---|
| 選單看不到某一頁 | 帳號狀態、這一頁有沒有全域關閉、帳號的身分有沒有授權 | Q01、Q02、Q04 |
| 選單有，點進去被擋、空白或跳回首頁 | API 沒有放行、前端路由沒對上、後端快取還是舊的 | Q05，再對第 11 章第 8、9 節 |
| 進得去，但按鈕按了說沒有權限，或查不到資料 | 不是頁面權限。是功能權限或資料歸屬（程式裡的身分判斷、模組自己的角色表） | 第 13 章，直接看該功能的 Service |
| 不該看到的人看到了 | 是哪一條授權給的 | Q04、Q06 |
| 報表或清單少資料（少列單位、少列役男） | 角色表的業務身分沒帶齊，或資料日期不同 | Q08、Q09 |
| 兩個環境看到的不一樣 | 是不是同一個資料日期、程式版本一不一樣、權限資料一不一樣 | Q08 兩邊各跑一次 |
| 之前有的頁面不見了，或已收回的頁面又出現 | 個人權限設定檔與實際授權不一致，有人在畫面按了「儲存」 | Q07 |
| 登入就顯示「帳號尚未設定可使用的系統權限」 | 帳號查不到任何授權。整個環境都這樣時，是倒資料後權限表沒補齊 | Q01、Q08 |

---

## 3. 查之前先確認三件事

### 3.1 是哪個環境、哪個資料庫

- 環境與資料庫名稱的對照（與第 20 章「環境實值」相同）：

| 環境 | 資料庫名稱 |
|---|---|
| 板橋 SIT | \`rdss\` |
| 板橋 UAT | \`rdss_n\` |
| 板橋分期測試（四組） | \`rdss_0101\`、\`rdss_0415\`、\`rdss_0620\`、\`rdss_0924\` |
| 資服司 UAT（rdssuat） | \`rdss\`（在資服司的主機，PG 連不到） |
| 正式 | 上線時確認 |

- 板橋 SIT、板橋 UAT、板橋四組分期測試的資料庫在同一台主機，名稱不同。
- 測試人員說「板橋」不一定是板橋 SIT，要問清楚是哪一個網址。
- 連上之後先確認連到哪裡：

\`\`\`sql
SELECT DB_NAME() AS DATABASE_NAME, SERVERPROPERTY('ServerName') AS SERVER_NAME;
\`\`\`

- 資服司 UAT 與正式環境 PG 連不到。要查就把本章的查詢交給我方 SE 執行，請他把結果貼回來。DBA 只管板橋環境，資服司環境的事不問 DBA。

### 3.2 那個環境現在是哪一天的資料

- 用 Q08 看最後一筆操作紀錄時間與各作業年度。
- 板橋 SIT 不是任何一個日期的乾淨資料。板橋四組分期測試各自是一個日期。資服司 UAT 每一輪測試會換成不同日期的資料。
- 資料日期不同，帳號、業務身分、筆數本來就不一樣，不能拿來互相對照。要對照就找同一個日期的環境。

### 3.3 程式有沒有推版、後端有沒有重啟、使用者有沒有重新登入

- 權限資料比程式新：選單會出現還打不開的頁。先講「程式還沒推到這個環境」，不要先猜是權限問題。
- 改了授權、後端沒有重啟：各身分的 API 放行名單有快取，最長留 7 天，重啟才更新。
- 使用者沒有重新登入：前端的選單資料存在瀏覽器，重新登入才更新。

---

## 4. 系統怎麼判斷看不看得到

### 4.1 帳號有哪些身分

帳號的身分是這兩個來源合起來（\`AccountRepository.selectRolesByAccount\`）：

- \`ACCOUNT.ACC_TYPE\`：帳號類型
- \`RDSYS_USER_TO_RXLE.ACC_TYPE\`：角色表掛的身分，一個帳號可以有很多筆

### 4.2 選單出不出現

依 \`AccountRepositoryCustImpl.selectAccountAndPermissionByAccount\`（\`/RDP022A01/permission\`）。下列條件全部成立，這一頁才會出現在選單：

1. 帳號狀態是 \`1\`（正常）。
2. 這一頁 \`RDSYS_PERMISSION.VISIBILITY = 1\`。
3. \`RDSYS_PERMISSION_USER\` 有這一頁的授權，而且是下面任一種：
   - 個人授權：\`ACCOUNT\` 等於這個帳號。
   - 整類規則：\`ACCOUNT\` 是字串 \`'NULL'\`，而且 \`USER_TYPE\` 是帳號的任一個身分。
   - 整類規則：\`ACCOUNT\` 是字串 \`'NULL'\`，而且 \`USER_TYPE = -1\`（所有登入的帳號都有）。

補充：

- 上層選單不用另外授權，底下有看得到的頁就會自動帶出來。
- \`USER_TYPE = -2\` 是公開頁：會回給前端當路由用，但不進選單。
- 授權列的起訖時間（\`START_TIME\`、\`STOP_TIME\`）選單查詢不比對。
- 選單每次都直接查資料庫，沒有後端快取；改完資料，使用者重新登入就會變。

### 4.3 API 放不放行

依 \`AuthorizationService.hasPermission\`。請求路徑先整理：去掉開頭的 \`/\`、轉大寫、第 4 個字元是 \`_\` 就拿掉。整理後的路徑只要「開頭等於」放行名單裡的任一個前綴，就放行。

放行名單是這兩種合起來：

- 帳號每一個身分有授權的頁面，取功能代碼前 6 碼（同樣整理過）。
- 帳號自己的個人授權頁面，取功能代碼前 6 碼。

這個做法有三個後果，查問題與改資料時都要記得：

1. 比的是前綴，不是整個代碼。同一個前綴底下的頁面共用放行。上層選單的功能代碼只有 3 碼（例如 \`PNR\`），身分只要有那一筆授權，整個模組的 API 都會放行。
2. 身分那一條不看 \`ACCOUNT\` 欄，也不看 \`VISIBILITY\`。給某個帳號的個人授權，同一個 \`USER_TYPE\` 的其他帳號 API 也會放行（選單不會出現）。
3. 身分的放行名單有後端快取，最長 7 天，登出登入不會清，後端重啟才更新。帳號個人的部分登出時會清。

所以「選單看得到」和「API 打得通」是兩件事，要分開查（Q04 查選單、Q05 查 API）。

### 4.4 頁面裡面的操作

進得了頁面不代表按鈕能按、資料查得到。那是功能權限與資料歸屬，寫在各功能的 Service 與模組自己的角色表，依第 13 章查。不要為了讓某個帳號能操作，就去補頁面授權或把它掛進模組角色表。

### 4.5 前端

前端把選單資料存在瀏覽器，重新登入才更新。頁面路徑怎麼對到前端路由，見第 11 章第 8 節。

---

## 5. 查詢（Q01～Q12）

用法：

- 全部是唯讀。把 \`<帳號>\`、\`<功能代碼>\` 這類用角括號包起來的地方換成實際的值。
- 每支單獨執行。
- 預設查連線所在的資料庫。要查同一台主機上的另一個資料庫，把 \`dbo.\` 改成 \`資料庫名.dbo.\`。

### Q01　這個帳號是什麼身分

什麼時候用：任何帳號相關的回報，第一支先跑這個。

<!-- Q01 -->
\`\`\`sql
DECLARE @Account varchar(50) = '<帳號>';
SELECT N'帳號本身' AS 來源, CONVERT(int, A.ACC_TYPE) AS 身分代碼, C.TYPE_NAME AS 身分名稱,
       CASE A.STATUS WHEN '0' THEN N'0 申請中' WHEN '1' THEN N'1 正常' WHEN '2' THEN N'2 申請退回'
                     WHEN '3' THEN N'3 停用' ELSE A.STATUS END AS 帳號狀態,
       (SELECT COUNT(*) FROM dbo.RDSYS_PERMISSION_USER U
        WHERE U.ACCOUNT = 'NULL' AND U.USER_TYPE = A.ACC_TYPE) AS 授權筆數
FROM dbo.ACCOUNT A
LEFT JOIN dbo.CODE_USER_RXLE C ON C.ACC_TYPE = A.ACC_TYPE
WHERE A.ACCOUNT = @Account
UNION ALL
SELECT N'角色表', CONVERT(int, R.ACC_TYPE), C.TYPE_NAME, N'',
       (SELECT COUNT(*) FROM dbo.RDSYS_PERMISSION_USER U
        WHERE U.ACCOUNT = 'NULL' AND U.USER_TYPE = R.ACC_TYPE)
FROM dbo.RDSYS_USER_TO_RXLE R
LEFT JOIN dbo.CODE_USER_RXLE C ON C.ACC_TYPE = R.ACC_TYPE
WHERE R.ACCOUNT = @Account
UNION ALL
SELECT N'個人授權', NULL, N'(不分身分,直接給這個帳號)', N'', COUNT(*)
FROM dbo.RDSYS_PERMISSION_USER U
WHERE U.ACCOUNT = @Account
ORDER BY 1, 2;
\`\`\`

結果怎麼看：

- 沒有「帳號本身」那一列：這個資料庫沒有這個帳號。先回頭確認環境與資料日期。
- 帳號狀態不是 \`1 正常\`：選單一頁都不會有，不用再往下查授權。
- 「角色表」的列是它另外掛的身分。身分名稱查不到時，對第 11 章第 3 節的角色表。
- 「授權筆數」是那個身分整類開了幾頁。全部加起來是 0，登入就會顯示「帳號尚未設定可使用的系統權限」。

### Q02　用名稱找頁面的功能代碼

什麼時候用：只知道頁面名稱，不知道功能代碼。

<!-- Q02 -->
\`\`\`sql
DECLARE @Keyword nvarchar(40) = N'<頁面名稱的一部分>';
SELECT P.SN, P.FUNC_CODE, ISNULL(PP.NAME_TEXT + N' > ', N'') + P.NAME_TEXT AS 選單位置,
       P.ACTION_PATH, P.VISIBILITY
FROM dbo.RDSYS_PERMISSION P
LEFT JOIN dbo.RDSYS_PERMISSION PP ON PP.SN = P.PARENT_SN
WHERE P.NAME_TEXT LIKE N'%' + @Keyword + N'%'
   OR P.ACTION_PATH LIKE N'%' + @Keyword + N'%'
ORDER BY P.FUNC_CODE, P.SN;
\`\`\`

結果怎麼看：

- 同名的頁面可能有好幾筆（不同模組、新舊節點），用「選單位置」與 \`ACTION_PATH\` 確認是哪一筆。
- \`ACTION_PATH\` 是空的那一筆是上層選單，不是頁面。
- \`VISIBILITY = 0\` 是全域關閉，誰都不會在選單看到。

### Q03　這一頁開給哪些身分、哪些個人

什麼時候用：要知道一頁現在的給法；改資料前記錄現況也用這支。

<!-- Q03 -->
\`\`\`sql
DECLARE @FuncCode varchar(15) = '<功能代碼>';
SELECT P.SN, P.FUNC_CODE, P.NAME_TEXT, P.VISIBILITY,
       CONVERT(int, U.USER_TYPE) AS 身分代碼,
       CASE U.USER_TYPE WHEN -1 THEN N'(所有登入的帳號)' WHEN -2 THEN N'(公開頁,不進選單)'
                        ELSE C.TYPE_NAME END AS 身分名稱,
       CASE WHEN U.PERMISSION_SN IS NULL THEN N'(沒有任何授權)'
            WHEN U.ACCOUNT = 'NULL' THEN N'整類規則' ELSE N'個人授權' END AS 給法,
       COUNT(U.PERMISSION_SN) AS 筆數,
       SUM(CASE WHEN U.ACCOUNT <> 'NULL' AND A.STATUS = '1' THEN 1 ELSE 0 END) AS 其中狀態正常的帳號數
FROM dbo.RDSYS_PERMISSION P
LEFT JOIN dbo.RDSYS_PERMISSION_USER U ON U.PERMISSION_SN = P.SN
LEFT JOIN dbo.CODE_USER_RXLE C ON C.ACC_TYPE = U.USER_TYPE
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT = U.ACCOUNT
WHERE P.FUNC_CODE = @FuncCode
GROUP BY P.SN, P.FUNC_CODE, P.NAME_TEXT, P.VISIBILITY, U.USER_TYPE, C.TYPE_NAME,
         CASE WHEN U.PERMISSION_SN IS NULL THEN N'(沒有任何授權)'
              WHEN U.ACCOUNT = 'NULL' THEN N'整類規則' ELSE N'個人授權' END
ORDER BY P.SN, 給法, U.USER_TYPE;
\`\`\`

結果怎麼看：

- 「整類規則」一列代表整個身分都看得到。
- 「個人授權」的筆數是有幾個帳號被單獨給這一頁。這支不列帳號；要看是誰，另外用 \`RDSYS_PERMISSION_USER\` 查 \`ACCOUNT\` 欄，只列帳號，不帶姓名。
- 同一個功能代碼查出兩個 \`SN\`：代碼重複，停下來告訴負責人，不要自己處理。

### Q04　這個帳號對這一頁，逐項檢查

什麼時候用：「某帳號看不到某一頁」或「不該看到卻看到了」。

<!-- Q04 -->
\`\`\`sql
DECLARE @Account varchar(50) = '<帳號>', @FuncCode varchar(15) = '<功能代碼>';
SELECT P.SN, P.FUNC_CODE, P.NAME_TEXT,
  CASE WHEN A.ACCOUNT IS NULL THEN N'否:查無這個帳號' WHEN A.STATUS = '1' THEN N'是'
       ELSE N'否:帳號狀態是 ' + A.STATUS END AS [1 帳號狀態正常],
  CASE WHEN P.VISIBILITY = 1 THEN N'是' ELSE N'否:這一頁全域關閉' END AS [2 頁面有開放],
  CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U
                    WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = A.ACCOUNT)
       THEN N'是' ELSE N'否' END AS [3 有個人授權],
  ISNULL(STUFF((SELECT N'、' + CONVERT(nvarchar(10), CONVERT(int, U.USER_TYPE))
                FROM dbo.RDSYS_PERMISSION_USER U
                WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = 'NULL'
                  AND (U.USER_TYPE = -1 OR U.USER_TYPE = A.ACC_TYPE
                       OR U.USER_TYPE IN (SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R
                                          WHERE R.ACCOUNT = A.ACCOUNT))
                ORDER BY U.USER_TYPE FOR XML PATH('')), 1, 1, N''), N'否') AS [4 帳號的身分有整類規則(列出身分代碼)],
  ISNULL(STUFF((SELECT N'、' + CONVERT(nvarchar(10), CONVERT(int, U.USER_TYPE))
                FROM dbo.RDSYS_PERMISSION_USER U
                WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = 'NULL' AND U.USER_TYPE <> -2
                ORDER BY U.USER_TYPE FOR XML PATH('')), 1, 1, N''), N'沒有') AS [這一頁整類開給哪些身分],
  CASE WHEN A.STATUS = '1' AND P.VISIBILITY = 1
        AND (EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U
                     WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = A.ACCOUNT)
          OR EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U
                     WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = 'NULL'
                       AND (U.USER_TYPE = -1 OR U.USER_TYPE = A.ACC_TYPE
                            OR U.USER_TYPE IN (SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R
                                               WHERE R.ACCOUNT = A.ACCOUNT))))
       THEN N'會出現' ELSE N'不會出現' END AS [結論:選單]
FROM dbo.RDSYS_PERMISSION P
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT = @Account
WHERE P.FUNC_CODE = @FuncCode;
\`\`\`

結果怎麼看：

- 第 1、2 欄都要「是」，而且第 3 欄是「是」或第 4 欄有列出身分代碼，「結論:選單」才會是「會出現」。
- 結論是「會出現」但使用者說看不到：請他重新登入；還是沒有，就是前端路由或程式版本的問題，回第 3.3 節。
- 結論是「不會出現」但使用者說看得到：他登入的不是這個環境，或前端還留著舊的選單資料。
- 第 3、4 欄都是「否」：這個帳號沒有被給這一頁。「這一頁整類開給哪些身分」那一欄告訴你它開給誰，拿去對 Q01 的身分，就知道差在哪。該不該補，照第 7.1 節。
- 沒有回任何列：功能代碼打錯，或這個資料庫沒有這一頁。

### Q05　這支 API 會不會放行

什麼時候用：選單有、點進去被擋；或要確認收回授權之後 API 是不是真的擋住。

<!-- Q05 -->
\`\`\`sql
DECLARE @Account varchar(50) = '<帳號>', @ApiPath varchar(100) = '<API 路徑,例如 /ADM_011B04/showPermissions>';
DECLARE @Uri varchar(100) = UPPER(CASE WHEN LEFT(@ApiPath, 1) = '/' THEN SUBSTRING(@ApiPath, 2, 100) ELSE @ApiPath END);
SET @Uri = CASE WHEN SUBSTRING(@Uri, 4, 1) = '_' THEN STUFF(@Uri, 4, 1, '') ELSE @Uri END;
SELECT @Uri AS 比對用的路徑, X.放行的前綴, X.來源, X.身分代碼,
       COUNT(*) AS 授權筆數, MIN(X.FUNC_CODE) AS 其中一個功能代碼
FROM (
  SELECT CASE WHEN SUBSTRING(P.FUNC_CODE, 4, 1) = '_' THEN STUFF(UPPER(SUBSTRING(P.FUNC_CODE, 1, 6)), 4, 1, '')
              ELSE UPPER(SUBSTRING(P.FUNC_CODE, 1, 6)) END AS 放行的前綴,
         CASE WHEN U.ACCOUNT = @Account THEN N'個人授權' ELSE N'身分' END AS 來源,
         CASE WHEN U.ACCOUNT = @Account THEN NULL ELSE CONVERT(int, U.USER_TYPE) END AS 身分代碼,
         P.FUNC_CODE
  FROM dbo.RDSYS_PERMISSION_USER U
  JOIN dbo.RDSYS_PERMISSION P ON P.SN = U.PERMISSION_SN
  WHERE U.ACCOUNT = @Account
     OR U.USER_TYPE IN (SELECT A.ACC_TYPE FROM dbo.ACCOUNT A WHERE A.ACCOUNT = @Account
                        UNION SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT = @Account)
) X
WHERE LEFT(@Uri, LEN(X.放行的前綴)) = X.放行的前綴
GROUP BY X.放行的前綴, X.來源, X.身分代碼
ORDER BY 2, 3, 4;
\`\`\`

結果怎麼看：

- 有回列：資料上會放行，每一列是一條放行的來源。使用者還是被擋，就是後端快取還沒更新（要重啟），或帳號狀態不是正常。
- 沒有回列：資料上不會放行，會回 403。例外是系統設定成不用登入或登入即可的路徑（\`Constants.IGNORED_PATHS\`、\`AUTHENTICATED_PATHS\`），那些不看這張表。
- 「放行的前綴」只有 3 碼：是上層選單那一筆授權放行了整個模組。
- 來源是「身分」、但那個身分的整類規則裡沒有這一頁：是同身分其他帳號的個人授權造成的（第 4.3 節後果 2）。

### Q06　這個帳號在某個模組看得到哪些頁、從哪裡拿到的

什麼時候用：要整理一個帳號的現況；或「不該看到」的頁不只一頁。

<!-- Q06 -->
\`\`\`sql
DECLARE @Account varchar(50) = '<帳號>', @CodePrefix varchar(15) = '<功能代碼開頭,例如 PNR>';
SELECT P.SN, P.FUNC_CODE, P.NAME_TEXT, P.ACTION_PATH,
       CASE WHEN P.VISIBILITY = 1 THEN N'開放' ELSE N'全域關閉(選單不顯示)' END AS 頁面狀態,
       STUFF((SELECT DISTINCT N'、' + CASE WHEN U.ACCOUNT = @Account THEN N'個人授權'
                                          WHEN U.USER_TYPE = -1 THEN N'所有登入的帳號(-1)'
                                          ELSE N'身分 ' + CONVERT(nvarchar(10), CONVERT(int, U.USER_TYPE)) END
              FROM dbo.RDSYS_PERMISSION_USER U
              WHERE U.PERMISSION_SN = P.SN
                AND (U.ACCOUNT = @Account
                     OR (U.ACCOUNT = 'NULL' AND (U.USER_TYPE = -1
                          OR U.USER_TYPE IN (SELECT A.ACC_TYPE FROM dbo.ACCOUNT A WHERE A.ACCOUNT = @Account
                                             UNION SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R
                                                   WHERE R.ACCOUNT = @Account))))
              FOR XML PATH('')), 1, 1, N'') AS 從哪裡拿到的
FROM dbo.RDSYS_PERMISSION P
WHERE P.FUNC_CODE LIKE @CodePrefix + '%'
  AND EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U
              WHERE U.PERMISSION_SN = P.SN
                AND (U.ACCOUNT = @Account
                     OR (U.ACCOUNT = 'NULL' AND (U.USER_TYPE = -1
                          OR U.USER_TYPE IN (SELECT A.ACC_TYPE FROM dbo.ACCOUNT A WHERE A.ACCOUNT = @Account
                                             UNION SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R
                                                   WHERE R.ACCOUNT = @Account)))))
ORDER BY P.FUNC_CODE, P.SN;
\`\`\`

結果怎麼看：

- 「從哪裡拿到的」寫「身分 N」：是整個身分的規則給的，收回會影響那個身分全部的帳號。
- 寫「個人授權」：只給這個帳號，收回時要連動個人權限設定檔（第 11 章第 12 節）。
- 同一頁兩種都有：收掉其中一種，另一種還在，頁面不會消失。
- 這支不檢查帳號狀態。帳號不是正常狀態時，這些頁實際上都不會出現。

### Q07　這個帳號的個人權限設定檔與實際授權一不一致

什麼時候用：頁面過一陣子不見、或收回的又出現；改個人授權的前後各跑一次。

<!-- Q07 -->
\`\`\`sql
DECLARE @Account varchar(50) = '<帳號>';
SELECT X.結果, COUNT(*) AS 筆數, MIN(X.FUNC_CODE) AS 其中一個功能代碼
FROM (
  SELECT ISNULL(G.FUNC_CODE, S.FUNC_CODE) AS FUNC_CODE,
         CASE WHEN G.FUNC_CODE IS NOT NULL AND S.FUNC_CODE IS NOT NULL THEN N'一致'
              WHEN G.FUNC_CODE IS NOT NULL THEN N'實際有授權、設定檔沒有(有人按儲存就會被刪掉)'
              ELSE N'設定檔有、實際沒有授權(有人按儲存就會多給)' END AS 結果
  FROM (SELECT DISTINCT P.FUNC_CODE
        FROM dbo.RDSYS_PERMISSION_USER U
        JOIN dbo.RDSYS_PERMISSION P ON P.SN = U.PERMISSION_SN
        WHERE U.ACCOUNT = @Account AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH <> ''
          AND U.START_TIME IS NULL AND U.STOP_TIME IS NULL) G
  FULL JOIN (SELECT DISTINCT S.FUNC_CODE
             FROM dbo.RDSYS_PERMISSION_SETUP S
             WHERE S.ACCOUNT = @Account
               AND EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P
                           WHERE P.FUNC_CODE = S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH <> '')) S
    ON S.FUNC_CODE = G.FUNC_CODE
) X
GROUP BY X.結果
ORDER BY 1;
\`\`\`

結果怎麼看：

- 只有「一致」一列：沒問題。
- 沒有回任何列：這個帳號沒有個人授權，也沒有設定檔資料，正常。
- 出現另外兩種：設定檔沒跟上。照第 11 章第 12 節在交付包裡一起補，不要只補授權。
- 上層選單、帶起訖時間的授權（審查委員）不在比對範圍內，規則同第 11 章第 12 節。
- 要看整個資料庫的落差，用下載包 \`assets/permission/setup_consistency_check.sql\`。

### Q08　這個環境現在是哪天的資料、權限資料有多少

什麼時候用：兩個環境對不起來；倒資料後登入查不到權限；要確認對照的是不是同一份資料。兩個環境各跑一次，把結果並排比。

<!-- Q08 -->
\`\`\`sql
SELECT N'01 資料庫名稱' AS 項目, CONVERT(nvarchar(100), DB_NAME()) AS 值
UNION ALL SELECT N'02 最後一筆操作紀錄時間', CONVERT(nvarchar(100), MAX(ACTION_TIME), 120) FROM dbo.RDSYS_USER_OP_LOG
UNION ALL SELECT N'03 目前員額申請年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE = 'PA_YY'))
UNION ALL SELECT N'04 目前甄選作業年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE = 'SE_YY'))
UNION ALL SELECT N'05 目前成效回報作業年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE = 'REM_YY'))
UNION ALL SELECT N'06 頁面清單筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION
UNION ALL SELECT N'07 授權:整類規則筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT = 'NULL'
UNION ALL SELECT N'08 授權:個人授權筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT <> 'NULL'
UNION ALL SELECT N'09 授權:帳號欄是空值的筆數(要是 0)', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT IS NULL
UNION ALL SELECT N'10 個人權限設定檔筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_SETUP
UNION ALL SELECT N'11 角色表:功能角色筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_USER_TO_RXLE WHERE ACC_TYPE NOT IN (4,5,8,9,24,25)
UNION ALL SELECT N'12 角色表:業務身分筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_USER_TO_RXLE WHERE ACC_TYPE IN (4,5,8,9,24,25)
UNION ALL SELECT N'13 帳號筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.ACCOUNT
ORDER BY 1;
\`\`\`

結果怎麼看：

- 第 02～05 項不同：兩邊不是同一個日期的資料，不用再比其他項目，也不能互相對照。
- 第 06～11 項是權限設定，各環境應該都跟板橋 SIT 的最新版本一樣。有差別，是那個環境還有交付包沒跑，或倒資料後沒有補 18 張表。告訴負責人，不要自己補。
- 第 09 項不是 0：授權表被用錯的方式回填過，那個環境整批帳號會查不到權限。告訴負責人。
- 第 12、13 項跟著資料日期走，不同日期本來就不同。
- 資料日期怎麼從這幾項看出來：剛倒完、還沒人用的資料，第 02 項會落在資料日期當天。

### Q09　角色表的業務身分有沒有帶齊

什麼時候用：報表或清單少列用人單位、役男；倒資料後某類身分整批登不進去。

<!-- Q09 -->
\`\`\`sql
SELECT CONVERT(int, R.ACC_TYPE) AS 身分代碼,
       CASE R.ACC_TYPE WHEN 4 THEN N'用人單位' WHEN 5 THEN N'用人單位分支部門'
                       WHEN 8 THEN N'產業訓儲替代役用人單位' WHEN 9 THEN N'研發替代役用人單位'
                       WHEN 24 THEN N'受訓前役男' WHEN 25 THEN N'轉調役男' END AS 身分名稱,
       COUNT(*) AS 角色表筆數,
       SUM(CASE WHEN A.ACCOUNT IS NULL THEN 1 ELSE 0 END) AS 其中帳號表查不到的筆數
FROM dbo.RDSYS_USER_TO_RXLE R
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT = R.ACCOUNT
WHERE R.ACC_TYPE IN (4, 5, 8, 9, 24, 25)
GROUP BY R.ACC_TYPE
ORDER BY 1;
\`\`\`

結果怎麼看：

- 六種身分的筆數跟著資料日期走。同一個日期的兩個環境要一樣。
- 某一種整個沒有、或比同日期的另一個環境少很多：那個環境倒完資料後沒有重載業務身分（第 11 章第 13 節）。告訴負責人。不要自己寫 SQL 補，這六種不用交付包去改。
- 「其中帳號表查不到的筆數」偏多：角色表與帳號資料不是同一天的。
- 這六種身分的帳號有些是身分證字號，查詢只回筆數，不列帳號。

### Q10　動這個身分會影響多少帳號

什麼時候用：要給整個身分開頁面或收回頁面之前。

<!-- Q10 -->
\`\`\`sql
DECLARE @UserType int = <身分代碼>;
SELECT N'帳號類型就是這個身分' AS 來源, COUNT(*) AS 帳號數,
       SUM(CASE WHEN A.STATUS = '1' THEN 1 ELSE 0 END) AS 其中狀態正常
FROM dbo.ACCOUNT A
WHERE A.ACC_TYPE = @UserType
UNION ALL
SELECT N'角色表掛了這個身分', COUNT(DISTINCT R.ACCOUNT),
       COUNT(DISTINCT CASE WHEN A.STATUS = '1' THEN R.ACCOUNT END)
FROM dbo.RDSYS_USER_TO_RXLE R
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT = R.ACCOUNT
WHERE R.ACC_TYPE = @UserType
UNION ALL
SELECT N'這個身分現在的整類規則頁數', COUNT(*), NULL
FROM dbo.RDSYS_PERMISSION_USER U
WHERE U.ACCOUNT = 'NULL' AND U.USER_TYPE = @UserType;
\`\`\`

結果怎麼看：

- 前兩列加起來是會受影響的帳號數（同一個帳號可能兩邊都有，會重複算，當上限看）。
- 把這個數字寫進交付包的執行單與交付訊息。

### Q11　這一頁的前綴底下還有哪些頁

什麼時候用：要新增或收回授權之前。API 放行比的是功能代碼前 6 碼（第 4.3 節），動一頁會連帶影響同前綴的 API。

<!-- Q11 -->
\`\`\`sql
DECLARE @FuncCode varchar(15) = '<功能代碼>';
SELECT P2.SN, P2.FUNC_CODE, P2.NAME_TEXT, P2.ACTION_PATH, P2.VISIBILITY,
       (SELECT COUNT(*) FROM dbo.RDSYS_PERMISSION_USER U
        WHERE U.PERMISSION_SN = P2.SN AND U.ACCOUNT = 'NULL') AS 整類規則筆數,
       (SELECT COUNT(*) FROM dbo.RDSYS_PERMISSION_USER U
        WHERE U.PERMISSION_SN = P2.SN AND U.ACCOUNT <> 'NULL') AS 個人授權筆數
FROM dbo.RDSYS_PERMISSION P
JOIN dbo.RDSYS_PERMISSION P2 ON SUBSTRING(P2.FUNC_CODE, 1, 6) = SUBSTRING(P.FUNC_CODE, 1, 6)
WHERE P.FUNC_CODE = @FuncCode
ORDER BY P2.FUNC_CODE, P2.SN;
\`\`\`

結果怎麼看：

- 新增授權：對方拿到這一頁的同時，這些頁的 API 也會放行（選單不會多出來）。裡面有不該讓對方操作的功能時，那支 API 的 Service 要另外用完整功能代碼檢查（第 13 章），不能只靠頁面授權。
- 收回授權：對方在同前綴還有別頁的授權時，這一頁的 API 仍然打得通，只是選單不見。要真的擋住，要改程式。
- 清單裡有別的模組 PG 負責的頁：算跨模組，照第 8 節。

### Q12　舊系統當時這一頁開給誰（只當線索）

什麼時候用：判定該不該開，要找舊系統的給法時。只有板橋 SIT 的資料庫 \`rdss\` 有這組表。

<!-- Q12 -->
\`\`\`sql
DECLARE @Keyword nvarchar(40) = N'<頁面名稱的一部分>';
SELECT P.SN, P.FUNC_CODE, P.NAME_TEXT, P.ACTION_PATH, P.VISIBILITY,
       CONVERT(int, U.USER_TYPE) AS 身分代碼, T.TYPE_NAME AS 身分名稱,
       CASE WHEN U.PERMISSION_SN IS NULL THEN N'(沒有授權)'
            WHEN U.ACCOUNT = 'NULL' THEN N'整類規則' ELSE N'個人授權' END AS 給法,
       COUNT(U.PERMISSION_SN) AS 筆數
FROM old.NCA_PERMISSION P
LEFT JOIN old.NCA_PERMISSION_USER U ON U.PERMISSION_SN = P.SN
LEFT JOIN dbo.CODE_USER_RXLE T ON T.ACC_TYPE = U.USER_TYPE
WHERE P.NAME_TEXT LIKE N'%' + @Keyword + N'%'
GROUP BY P.SN, P.FUNC_CODE, P.NAME_TEXT, P.ACTION_PATH, P.VISIBILITY, U.USER_TYPE, T.TYPE_NAME,
         CASE WHEN U.PERMISSION_SN IS NULL THEN N'(沒有授權)'
              WHEN U.ACCOUNT = 'NULL' THEN N'整類規則' ELSE N'個人授權' END
ORDER BY P.SN, 給法, U.USER_TYPE;
\`\`\`

結果怎麼看：

- 這是移轉時帶過來的舊系統權限表，是哪一天的資料沒有紀錄。只能當線索，不能單獨當成「比照舊系統」的依據。
- 沒有回任何列：舊系統沒有這個名稱的頁面（新系統才加的頁，或名稱改過）。換關鍵字再查一次；還是沒有，就不能用「比照舊系統」當依據。
- 用它縮小範圍之後，再對舊系統程式（第 7.1 節），或把查到的結果附給負責人確認。
- 舊系統的 \`SN\` 與新系統不一定相同，用名稱與 \`ACTION_PATH\` 對，不用 \`SN\` 對。

---

## 6. 查出來的結果代表什麼

| 查到的情況 | 原因 | 下一步 |
|---|---|---|
| 這個資料庫沒有這個帳號 | 環境或資料日期不對 | 回第 3 節確認，不改資料 |
| 帳號狀態不是正常 | 帳號停用、申請中或被退回 | 不是權限問題。帳號狀態依業務流程處理，不用 SQL 改 |
| 頁面全域關閉（\`VISIBILITY = 0\`） | 這一頁被決定不開放 | 不自己打開。要開先找依據（第 7.1 節）並問負責人當初為什麼關 |
| 帳號的身分沒有這一頁的授權 | 沒給，或這個帳號少掛了一個身分 | 判定該不該給（第 7.1 節），該給才出交付包（第 7 節） |
| 授權都在，選單還是沒有 | 使用者沒重新登入，或前端路由沒對上，或程式還沒推到這個環境 | 重新登入 → 第 11 章第 8、9 節 → 確認推版。不改資料 |
| 選單有，API 被擋，Q05 有回列 | 後端快取還是舊的 | 後端重啟後再測。不改資料 |
| 選單有，API 被擋，Q05 沒有回列 | Controller 路徑的前綴與頁面功能代碼對不上 | 改程式的路徑或補對應的授權，依第 11 章第 4、6 節。不要用加大授權範圍的方式解 |
| 進得去但不能操作 | 功能權限或資料歸屬 | 第 13 章，改程式，不補頁面授權 |
| 個人權限設定檔與授權不一致 | 以前只改了授權沒改設定檔 | 交付包同時補設定檔（第 11 章第 12 節） |
| 兩個環境第 02～05 項不同 | 不是同一個日期的資料 | 找同日期的環境重新對照。不改資料 |
| 權限筆數與板橋 SIT 不同 | 那個環境有交付包沒跑，或倒資料後沒補 18 張表 | 告訴負責人。PG 不在板橋 SIT 以外的環境寫入 |
| 業務身分某一種整個沒有或少很多 | 倒完資料後沒有重載業務身分 | 告訴負責人。不用交付包補 |
| 同一個功能代碼有兩筆 | 代碼重複 | 停下來告訴負責人 |

---

## 7. 要改權限資料時

權限的四張表（\`RDSYS_PERMISSION\`、\`RDSYS_PERMISSION_USER\`、\`RDSYS_PERMISSION_SETUP\`、\`RDSYS_USER_TO_RXLE\`）都在固化清單內。照下面五步做，不跳步。

### 7.1 第 1 步：先判定該不該改

依據照這個順序找，找到就停：

1. 窗口或 PM 的明確要求：要有是誰、哪一天、原文怎麼說。
2. 負責人先前的裁定：問負責人。他手上有各帳號類型的頁面基準與歷次異動紀錄。
3. 舊系統原本的給法，三個來源互相對照：
   - 舊系統程式內建的定義（\`PermissionInitiator\`、\`NCA_PERMISSION_01\`～\`09\`）
   - Q12（板橋 SIT 的舊系統權限表，只當線索）
   - 舊系統實機畫面或操作手冊
4. 三種都找不到：不改。列成待確認，寫清楚缺的是哪一項依據、要問誰。

下面這些不算依據：

- 同模組其他頁都有開給這個身分。
- 測試人員說看不到。
- 改了就能動。

兩種常見情況的固定做法：

- 曾經關掉、現在要開回來的頁面：照關閉之前的樣子原樣補回，包含當時的個人授權，不要只補身分的整類規則。關閉前的資料向負責人要。
- 給客戶驗測的頁面只有內部測試用的管理帳號看得到：等於客戶端沒有人開得了，要補客戶端或專案辦公室的身分。驗證時用客戶端的帳號，不用內部測試帳號當證明。

### 7.2 第 2 步：決定改哪一層

| 需求 | 改哪裡 | 注意 |
|---|---|---|
| 整個身分都要看到（或都收回） | \`RDSYS_PERMISSION_USER\`，\`ACCOUNT = 'NULL'\` 的列 | 該身分所有帳號都受影響，先跑 Q10 |
| 只給幾個帳號（或只收回幾個帳號） | \`RDSYS_PERMISSION_USER\` 的個人授權，同一包連動 \`RDSYS_PERMISSION_SETUP\` | 第 11 章第 12 節。也可以在畫面「帳號功能權限設定」勾選後儲存，見下方 |
| 讓帳號多一個功能角色 | \`RDSYS_USER_TO_RXLE\`（功能角色） | 它會拿到那個角色全部的頁，先用 Q01、Q03 確認範圍 |
| 新頁面、新選單 | \`RDSYS_PERMISSION\` 加一筆，再加授權 | 第 11 章第 6 節。程式還沒推到那個環境時，不要先在那個環境開選單 |
| 整頁不開放 | \`RDSYS_PERMISSION.VISIBILITY = 0\`，授權保留 | 之後要開回來才有原樣可以還原 |
| 改頁面名稱、路徑、功能代碼 | \`RDSYS_PERMISSION\`，同一包連動設定檔 | 先問負責人（第 9 節）。既有的名稱不自己改 |
| 業務身分（4、5、8、9、24、25）不對 | 不用交付包改 | 是倒資料後的重載沒做，告訴負責人 |

用畫面改個別帳號：

- 板橋 SIT 可以在「系統管理 > 帳號管理 > 帳號功能權限設定」的編輯畫面勾選後按「儲存」。
- 其他環境能不能按「儲存」，先問負責人。沒有整理過設定檔的環境，按下去會把以前用 SQL 給的授權洗掉。
- 用畫面改也算一次異動，改完照 7.5 回報給負責人。

### 7.3 第 3 步：盤影響範圍

四項都要做，結果寫進執行單：

1. Q03：這一頁現在的給法（異動前的樣子，還原要用）。
2. 動整個身分時跑 Q10：會影響多少帳號。
3. Q11：同前綴還有哪些頁，會不會連帶放行或擋不住。
4. 動個人授權時跑 Q07：受影響帳號的設定檔現況。

另外判斷是不是跨模組（第 8 節）。

### 7.4 第 4 步：出交付包、在板橋 SIT 執行、驗證

照第 20 章。權限表屬於分類 B（要固化）：

1. 做交付包。授權異動與設定檔連動放在同一支 forward、同一個交易。
2. 執行前，把會被改到的列查出來存進包裡（還原用）。
3. 動到個人授權時，異動前跑一次 \`assets/permission/setup_consistency_check.sql\`，記下總數。
4. 板橋 SIT \`@Apply=0\` 試跑，確認筆數與預期相同。
5. 板橋 SIT \`@Apply=1\` 執行，跑 \`02_verification.sql\`，要回 \`PASS\`。
6. 動到個人授權時，異動後再跑一次 \`setup_consistency_check.sql\`，落差總數不能比異動前多。
7. 實際登入驗證：
   - 用受影響身分的帳號重新登入，選單有出現（或已消失）。
   - 直接輸入頁面網址，進得去（或被擋）。
   - 用沒有授權的身分試一次，確認被擋。
   - 動的是整類規則、而且那個身分原本沒有這個前綴：API 要等板橋 SIT 後端重啟才會放行。急著驗就告訴負責人。

不可以省略交付包直接對資料庫下指令，板橋 SIT 也一樣。沒有交付包就沒有試跑、沒有還原、沒有紀錄，其他環境也沒辦法照著補。

### 7.5 第 5 步：交付與紀錄

- 把交付包交給負責人覆核（不在時交 SA）。
- 交付訊息寫這六項，負責人據此記進權限異動紀錄：
  1. 依據：誰、哪一天要求的，原文或單號。
  2. 改了哪張表、各幾筆。
  3. 影響哪些身分、多少帳號（Q10 的數字），或哪幾個帳號。
  4. 設定檔連動：已連動幾筆，或免連動的理由。
  5. 板橋 SIT 的執行時間與驗證結果。
  6. 還有哪些環境要跑、要搭配哪一版程式。
- 之後由負責人處理，PG 不用做：通知 DBA 同步其他板橋環境；通知 DBA 把板橋 SIT 的 18 張表備份成最新版本；協調資服司 UAT 與正式環境。
- 板橋 SIT 以外的環境 PG 不自己執行，也不自己聯絡人去執行。

---

## 8. 跨模組怎麼處理

下列任一項成立，就算跨模組：

- 要改的頁面不是自己模組的（功能代碼前三碼不是自己模組的代碼，模組代碼見第 11 章第 8 節）。
- 要動的身分，別的模組的頁面也在用。
- Q11 列出來的同前綴頁面裡，有別的模組 PG 負責的頁。
- 要動的是系統管理、帳號管理、待辦事項這類各模組共用的頁。
- 要給帳號掛的功能角色，會讓它拿到別的模組的頁。

查「這個身分在哪些模組有頁面」：

\`\`\`sql
DECLARE @UserType int = <身分代碼>;
SELECT LEFT(P.FUNC_CODE, 3) AS 功能代碼前三碼, COUNT(*) AS 整類規則頁數,
       SUM(CASE WHEN P.VISIBILITY = 1 AND P.ACTION_PATH IS NOT NULL THEN 1 ELSE 0 END) AS 其中選單會顯示的頁數
FROM dbo.RDSYS_PERMISSION_USER U
JOIN dbo.RDSYS_PERMISSION P ON P.SN = U.PERMISSION_SN
WHERE U.ACCOUNT = 'NULL' AND U.USER_TYPE = @UserType
GROUP BY LEFT(P.FUNC_CODE, 3)
ORDER BY 1;
\`\`\`

做法：

1. 列出受影響的是哪些模組、哪些頁。
2. 找那個模組的 PG 確認（模組與 PG 的對照見第 18 章「模組窗口」）。給他看 Q03、Q10、Q11 的結果，以及你打算怎麼改。
3. 對方同意才出交付包。執行單寫明哪個模組的誰、哪一天確認的。
4. 對方不同意，或兩邊的需求互相衝突：不改，交給負責人決定。
5. 一包只裝一個來源的異動。兩個模組各有各的需求時，分成兩包。

---

## 9. 要先問負責人的情況

下列情況先問，得到答覆再動。其他情況 PG 照第 7 節做完，交給負責人覆核就好，不用事先問。

- 找不到依據，或兩個依據互相衝突（例如窗口的要求與先前的裁定不同）。
- 要打開一個被全域關閉的頁面。
- 要改頁面名稱、路徑、功能代碼，或要刪 \`RDSYS_PERMISSION\` 的列。
- 業務身分（4、5、8、9、24、25）的資料不對。
- 同一個功能代碼查出兩筆。
- 要動內部測試帳號或最大管理員的權限。
- 帳號既有的設定檔列，名稱與路徑欄有的有值、有的是空的（第 11 章第 12 節）。
- 要在板橋 SIT 以外的環境按「帳號功能權限設定」的「儲存」。
- 問題發生在資服司 UAT 或正式環境，而且查出來需要改資料。
- 跨模組，對方模組不同意。
- 想用關掉資安設定（密碼逾期、登入鎖定、閒置逾時、憑證檢查）的方式讓測試方便：不做，也不提這種建議。

---

## 10. 回報格式

查完、處理完，照這個格式回報。先寫結論，條件一個一行。

\`\`\`text
結論：<一句話。是不是權限問題、原因是什麼、改了沒>

環境：<環境全名>／資料庫 <名稱>／資料日期 <哪一天，或「不是日期資料」>
帳號：<帳號>（身分：<代碼與名稱>，狀態：<狀態>）
頁面：<功能代碼> <頁面名稱>

查到的事實：
1. <用了哪支查詢，結果是什麼>
2. <…>

判定：<屬於第 6 節表格的哪一種>

處理：
- <不用改資料：要誰做什麼，例如重新登入、等推版>
- <要改資料：依據是什麼、交付包檔名、板橋 SIT 執行與驗證結果>

待確認：<沒有就寫「無」。有的話一項一行，寫要問誰>
\`\`\`

---

## 11. 不可以做的事

- 不直接對資料庫下新增、修改、刪除，板橋 SIT 也不行。一律走交付包。
- 不在板橋 SIT 以外的環境寫入。
- 不為了讓某個帳號能操作，就把它掛進模組的角色表（簽辦、核決那一類），或補一筆範圍更大的頁面授權。
- 不拿別的日期、別的環境的資料當「應該要有」的證明。
- 不把姓名、身分證字號、電話、信箱查出來，或寫進 SQL 檔、交付包、訊息。
- 不整表撈 \`RDSYS_CONFIG\`。
- 不自己改既有頁面的名稱。
- 不提議關掉資安類的系統參數。
- 沒有依據時不猜，列成待確認。
`,gv=`# 22. 簽章與憑證

> 建立日期：2026-12-15
> 適用：負責簽章功能的 PG、換憑證時配合的 SE
> 本章依 2026-12-15 的後端程式核對；標「實測」的項目是同日用現有金鑰檔在本機跑過的結果

系統裡要用到憑證或金鑰的簽章功能，都記在這一章。每一種簽章寫清楚四件事：用在哪、憑證放哪、怎麼換、壞掉時畫面顯示什麼。

之後有新的簽章功能，在第 1 節的表加一列，再比照第 2 節寫一節。

本章不寫密碼、主機 IP、帳號。密碼只存在各環境的系統參數表。

---

## 目錄

1. 本章收錄的簽章
2. 收據數位簽章
3. 新增一種簽章時要寫什麼

---

## 1. 本章收錄的簽章

| 簽章 | 用在哪 | 憑證放哪 | 現況 |
|---|---|---|---|
| 收據數位簽章 | 員額審查費收據、研究發展費收據（PDF） | 後端主機上的金鑰檔 | 憑證 2026-11-22 到期，等客戶提供新憑證 |

不在本章的：使用者插卡做的簽章與憑證登入（工商憑證、自然人憑證）。那種憑證在使用者的卡片上，系統只驗證、不保管金鑰，沒有「換憑證」這件事。

---

## 2. 收據數位簽章

系統產生收據 PDF 時，用機關憑證在 PDF 上簽章，證明這張收據是系統發出、發出後沒被改過。舊系統就有這個功能，新系統沿用同一份金鑰檔與同一套簽法。

### 2.1 用在哪

| 模組 | 功能 | 後端 API | 一次多張時 |
|---|---|---|---|
| 員額 | 用人單位下載「員額申請審查費收款收據」 | \`/PNR011U07/downloadFeeReceipt\` | 每張各自簽章，打包成 ZIP |
| 研究發展費 | 管理端「收款紀錄管理」的收款列印 | \`/RFM020B05/receiptPrint\` | 每張各自簽章，打包成 ZIP |
| 研究發展費 | 用人單位「繳費通知單列印」的收據列印 | \`/RFM020U01/receiptPrint\`（轉呼叫上一支） | 同上 |

三個入口共用同一支簽章程式：後端 \`SystemService.generateDigitalSignature\`。

多張收據一律打包 ZIP，不可以合併成一份 PDF。2026-12-15 實測：合併後每張的簽章都會失效，檔案裡只剩簽章區塊的圖，文件也不再鎖定。研究發展費原本是合併，同日改成 ZIP。

### 2.2 簽出來的收據長什麼樣

- 第一頁有一塊「由○○簽署、簽署時間」的簽章區塊。
- 「由○○簽署」的機關名稱讀系統參數 \`SYS_MOI_OFFICE_NAME\`，沒有值才讀 \`SYS_NCA_OFFICE_NAME\`。它不會跟著憑證變，憑證上的機關名稱改了，這個參數要另外改。
- 文件鎖定為不可修改。簽完再合併、加頁、改內容，簽章就失效。
- 簽署時間用的是後端主機的時間，沒有另外向時戳伺服器取時戳。所以憑證過期後才簽的收據，閱讀軟體會判定「簽署當下憑證已過期」。

### 2.3 金鑰檔與密碼放哪

| 項目 | 位置 |
|---|---|
| 金鑰檔位置 | 各環境設定檔的 \`rdss.key-store-path\` |
| 金鑰檔密碼 | 系統參數 \`RECEIPT_KEYSTORE_PWD\` |
| 私鑰密碼 | 系統參數 \`RECEIPT_PRIVATE_KEY_PWD\` |

\`rdss.key-store-path\` 有兩種寫法：

- \`static/\` 開頭：讀程式內建的檔案。只給本機開發用。
- 其他：當成主機上的實體檔路徑。正式做法是這一種，金鑰檔不進版控、不打包進程式。

程式每次簽章都重新讀金鑰檔與兩筆密碼。換檔、改密碼之後不用重啟後端。

系統參數表在固化清單裡（第 17 章），各環境各自一份。兩筆密碼要在每個環境各設一次。

各環境現況（2026-12-15）：

| 環境 | 啟動用的設定檔 | 金鑰檔 |
|---|---|---|
| 本機 | \`application-local.yml\` | 程式內建 \`static/ReceiptKeyStore\` |
| 板橋 SIT | \`application-sit.yml\` | 主機實體檔 \`/home/rdss/api/keystore/ReceiptKeyStore\`（2026-12-15 放檔、設定檔已改，上板後生效） |
| 板橋 UAT | \`application-uat.yml\` | 主機實體檔 \`/home/rdss/api/keystore/ReceiptKeyStore\`（2026-12-15 設定檔已改）；主機要先放檔再上新版 |
| 本機連 UAT 資料 | \`application-localuat.yml\` | 程式內建，不改（2026-12-15 負責人裁定）。用這一份啟動的主機會繼續讀內建檔 |
| 資服司 UAT | \`application-rdssuat.yml\` | 主機實體檔 \`C:/api/keystore/ReceiptKeyStore\`（2026-12-15 設定檔已改，SE 放檔）；主機要先放檔再上新版 |
| 資服司 SIT | \`application-rdssSit.yml\` | 同上，路徑相同 |
| 正式 | \`application-prod.yml\` | 程式內建，待與我方 SE 配合切換；兩台 AP 都要放 |

板橋主機的金鑰檔固定放 \`/home/rdss/api/keystore/ReceiptKeyStore\`；資服司兩台（Windows 主機）固定放 \`C:\\api\\keystore\\ReceiptKeyStore\`，由我方 SE 放。不要放在檔案上傳的根目錄（\`/home/rdss/files\`）底下。

全部環境都切完之後，才把程式內建的那一份從版控移除。

### 2.4 金鑰檔要符合的條件

- 裡面要有私鑰，加上完整的憑證鏈：簽章憑證、中繼憑證（GCA）、根憑證（GRCA）。
- 格式用 JKS 或 \`.p12\`（\`.pfx\`）都可以，程式直接讀，不用轉檔（實測，JDK 17）。
- 私鑰的別名不能叫 \`gca\` 或 \`grca\`，程式會跳過這兩個名字。
- 密碼不能是空的。
- \`.p12\` 只有一組密碼，兩筆系統參數要填同一個值。

對方給的是 \`.crt\` 加 \`.key\`（PEM 格式）時，程式不能直接讀，用 openssl 轉成 \`.p12\`（實測，OpenSSL 3.2.4）：

\`\`\`bash
openssl pkcs12 -export -inkey <私鑰檔.key> -in <簽章憑證.crt> -certfile <中繼與根憑證.crt> -name rdss-receipt -out ReceiptKeyStore
\`\`\`

指令會問要設的密碼，這個密碼就是之後填進系統參數的值。\`.key\` 沒有加密時，對方不用給密碼；\`.key\` 第一行是 \`BEGIN ENCRYPTED PRIVATE KEY\` 才要跟對方拿密碼。

拿到或轉好金鑰檔後，先看內容再放上主機：

\`\`\`bash
keytool -list -v -keystore ReceiptKeyStore
\`\`\`

要看到：一筆 \`PrivateKeyEntry\`、\`Certificate chain length\` 是 3、第一張憑證的效期（\`Valid from ... until ...\`）還沒到期。

### 2.5 換憑證（已經讀主機實體檔的環境）

1. 照 2.4 檢查新金鑰檔。
2. 主機上的舊檔改名留著，檔名後面加日期。
3. 新檔放到同一個路徑、同一個檔名，權限只給後端的執行帳號讀。
4. 密碼跟舊的不一樣時，更新這個環境的兩筆系統參數。板橋環境走第 20 章交付包；資服司 UAT 與正式找我方 SE。
5. 不用重啟後端。
6. 2.1 的三個入口各下載一張收據，用 Adobe Reader 打開，在簽章面板看簽署者與憑證效期是新的。
7. 正式環境兩台 AP 都要換，換完兩台各驗一次。
8. 憑證上的機關名稱有變時，確認 2.2 的系統參數要不要跟著改。
9. 回來更新本章第 1 節的到期日與 2.3 的現況表。

### 2.6 第一次把一個環境改成讀主機實體檔

順序固定，不能反過來：

1. 金鑰檔先放上那個環境的主機。
2. 再改那個環境設定檔的 \`rdss.key-store-path\`，commit、上板。
3. 上板後下載一張收據確認。

先上板、後放檔的話，中間這段時間三個入口都會顯示「找不到收據電子簽章金鑰檔」。把檔案放上去就恢復，不用重啟。

板橋主機放檔的做法：用 FileZilla 把金鑰檔傳到主機上自己的家目錄，再用 PuTTY 連進去搬到定位。下面的指令還沒在主機上實際跑過，執行前先用第一行確認後端是哪個帳號在跑，把 \`<執行帳號>\` 換成它：

\`\`\`bash
ps -o user= -C java
sudo mkdir -p /home/rdss/api/keystore
sudo mv ~/ReceiptKeyStore /home/rdss/api/keystore/ReceiptKeyStore
sudo chown <執行帳號> /home/rdss/api/keystore/ReceiptKeyStore
sudo chmod 600 /home/rdss/api/keystore/ReceiptKeyStore
sudo ls -l /home/rdss/api/keystore/
\`\`\`

金鑰檔傳完後，把自己電腦與 FileZilla 暫存位置的副本刪掉。

### 2.7 下載失敗時畫面的訊息

每一句後面都接「，請洽系統管理員」。實際的檔案路徑只寫在後端 log，不顯示在畫面。

| 畫面訊息 | 原因 | 怎麼處理 |
|---|---|---|
| 收據電子簽章金鑰檔位置未設定 | 設定檔沒有 \`rdss.key-store-path\` | 補設定檔，重新上板 |
| 找不到收據電子簽章金鑰檔 | 主機上沒有這個檔，或後端的執行帳號讀不到 | 看後端 log 的路徑，把檔案放好、權限設對 |
| 收據電子簽章金鑰密碼未設定 | 兩筆系統參數有一筆是空的 | 補系統參數 |
| 收據電子簽章金鑰檔的密碼不正確 | \`RECEIPT_KEYSTORE_PWD\` 跟金鑰檔對不上 | 改系統參數 |
| 收據電子簽章私鑰的密碼不正確 | \`RECEIPT_PRIVATE_KEY_PWD\` 跟私鑰對不上 | 改系統參數；\`.p12\` 要跟上一筆同一個值 |
| 收據電子簽章金鑰檔格式不正確或檔案已損毀 | 放上去的不是金鑰檔，或傳檔時壞掉 | 重新傳檔，照 2.4 用 keytool 檢查 |
| 收據電子簽章憑證內容不正確 | 金鑰檔裡只有別名叫 \`gca\`、\`grca\` 的項目 | 重做金鑰檔，私鑰別名換一個 |
| 收據電子簽章金鑰檔內沒有私鑰或憑證 | 金鑰檔只放了憑證，沒有私鑰 | 重做金鑰檔 |
| 收據數位簽章失敗（編號 …） | 以上都不是 | 看後端 log 的錯誤原文 |

簽章失敗時，三個入口都不給收據。

### 2.8 憑證過期時會怎樣

- 程式不檢查憑證效期。憑證過期後收據照樣下載得到、照樣有簽章，畫面不會有任何訊息（跟舊系統一樣）。2026-12-15 負責人裁定：憑證過期不擋下載。
- 後端 log 每次簽章會記一筆警告：「收據電子簽章憑證已過期」。
- 2026-12-15 實測（現有憑證，2026-11-22 到期）：簽章涵蓋整份文件、內容沒被改過這兩項正常；憑證鏈檢查回報憑證已過期。用閱讀軟體打開，簽章會被標成有問題。
- 所以到期日要自己記。到期前兩個月向客戶要新憑證，照 2.5 換。

### 2.9 已知問題

- 金鑰檔目前還在版控裡（已過期的那一份）。全部環境切成讀主機實體檔後移除。

---

## 3. 新增一種簽章時要寫什麼

比照第 2 節，至少寫這幾項：

- 用在哪：模組、功能、後端 API。
- 憑證或金鑰放哪、密碼放哪、各環境現況。
- 檔案要符合的條件，以及拿到檔案後怎麼檢查。
- 怎麼換、換完怎麼驗證、要不要重啟。
- 失敗時畫面顯示什麼、各代表什麼原因。
- 到期日，以及到期時系統會怎樣。

金鑰檔一律放主機實體路徑，不進版控；密碼放系統參數，不寫在程式、設定檔與本章。
`,Sv=`# 23. 對外連線清單

> 建立日期：2026-12-18
> 適用：申請防火牆的 SE、新增或修改對外連線的 PG
> 本章依 2026-12-18 的後端程式、各環境設定檔與板橋 SIT 系統參數核對；沒有實際測連線

後端主機會主動連出去的外部位址，都記在這一章。資服司環境的對外連線要逐條申請防火牆，漏掉一條，對應的功能就不能用。

新增或修改對外連線時，在第 2 節的表加一列或改那一列，再通知 SE。

本章不寫 IP、帳號、密碼。位址是 IP 的，只寫存放它的系統參數名稱，實際值到各環境的系統參數表查。

---

## 目錄

1. 怎麼看這份清單
2. 後端主機對外連線清單
3. 埠號與連線方式要注意的地方
4. 不用開的
5. 使用者瀏覽器自己連的
6. 沒開通時功能會怎樣
7. 還沒確認的事
8. 新增或修改對外連線時要做什麼

---

## 1. 怎麼看這份清單

- 方向都是「後端主機連出去」。對方連進來的不在本章。
- 連線的來源是跑後端程式的主機。正式環境兩台 AP 都要開。
- 「位址寫在哪」分三種：程式寫死、設定檔、系統參數。系統參數表在固化清單裡（第 17 章），各環境各自一份，申請前先查那個環境的值。
- 資料庫、檔案主機這類內部主機互連不在本章。

---

## 2. 後端主機對外連線清單

| 編號 | 對象 | 位址 | 埠 | 用在哪 | 位址寫在哪 |
|---|---|---|---|---|---|
| 1 | 憑證線上查驗（OCSP） | \`ocsp-moica.moi.gov.tw\`，其他見第 7 節 | TCP/80、TCP/443 | 使用者用憑證登入或簽章時，查這張憑證有沒有被廢止 | 使用者憑證上記載，程式不寫死 |
| 2 | 自然人憑證廢止清冊 | \`moica.nat.gov.tw\`、\`crl-moica.moi.gov.tw\` | TCP/443 | 每日 06:00 排程下載廢止清冊 | 程式寫死 |
| 3 | 工商憑證廢止清冊 | \`moeaca.nat.gov.tw\` | TCP/443 | 同上 | 程式寫死 |
| 4 | 政府測試憑證廢止清冊 | \`gtestca.nat.gov.tw\` | TCP/443 | 同上（測試卡用） | 程式寫死 |
| 5 | 行動自然人憑證 | 測試 \`fido-test.moi.gov.tw\`；正式 \`fidoapi.moi.gov.tw\`、\`fido.moi.gov.tw\` | TCP/443 | 行動自然人憑證登入 | 系統參數 \`FIDO_SERVICE_URL\` |
| 6 | 經濟部商工登記公示資料 | \`data.gcis.nat.gov.tw\` | TCP/443 | 員額報名表輸入統編後自動帶公司資料 | 設定檔 \`findbiz.api.url\` |
| 7 | 移民署 | \`cdi.immigration.gov.tw\` | TCP/7021 | 役男出境核准通報，每日 07:00～22:00 每小時一次 | 程式寫死 |
| 8 | 替代役管理中心 | \`sr.moi.gov.tw\` | TCP/443 | 備役列管通報（每週一 04:30）、退役證明通報（每日 01:30） | 系統參數 \`PTM_EXPORT_WEB_API_URL\`、\`PTM_0711_WEB_API_URL\` |
| 9 | 工商憑證應用通報收件主機（SFTP） | 是 IP，查系統參數 | TCP/22 | 每日 01:00 排程上傳前一天的憑證使用紀錄；管理端「工商憑證應用通報」頁可手動補傳 | 系統參數 \`CERT_EXPORT_FTP_SERVER_IP\` |
| 10 | 銀行對帳收信（POP3） | \`pop.hibox.biz\` | TCP/995 | 每日 06:00 排程收銀行代收轉帳資料檔的信 | 系統參數 \`RFM_BANK_B_HOST_NAME\` |
| 11 | 內政部入口 EIP 寄信 | \`eip-web3.moi.gov.tw\` | TCP/80 | 資服司環境的系統寄信 | 設定檔 \`eip.mail.send-url\`，可用環境變數 \`EIP_MAIL_SEND_URL\` 蓋掉 |
| 12 | 微軟寄信 | \`login.microsoftonline.com\`、\`graph.microsoft.com\` | TCP/443 | 板橋環境的系統寄信；資服司環境把 EIP 關掉時改走這條 | 程式寫死 |
| 13 | APP 推播主機 | 查系統參數 | 查系統參數 | 公告訊息推播、個人訊息推播 | 系統參數 \`PUSH_SERVER_URL\` |

寄信走哪一條，由各環境設定檔的 \`eip.mail.enabled\` 決定：

| 環境 | 寄信走哪條 |
|---|---|
| 板橋 SIT、板橋 UAT | 微軟寄信（第 12 列） |
| 資服司 SIT、資服司 UAT、正式 | 內政部入口 EIP（第 11 列） |

---

## 3. 埠號與連線方式要注意的地方

- **憑證線上查驗先連 TCP/80**：程式先用 http 連憑證上記載的位址，3 秒內沒連上才改用 https 再試一次。只開 TCP/443 也能用，但每次憑證登入會多等約 3 秒。建議 TCP/80 一起開。
- **內政部入口 EIP 是 TCP/80**：設定檔預設的網址是 http 開頭。要改走 https，先確認對方有提供，再用 \`EIP_MAIL_SEND_URL\` 換網址。
- **SFTP 的埠由對方決定**：舊系統與新系統都固定連 TCP/22，程式改成別的埠對方也不會收。申請時範圍只要「後端主機到那一個 IP、TCP/22、單向往外」。
- **移民署是 TCP/7021**，不是一般的 443。
- **APP 推播是兩段**：後端只把訊息交給推播主機，送到手機的是推播主機。推播主機自己的對外連線不在第 2 節，見第 7 節。

---

## 4. 不用開的

下面這些在系統參數或程式裡看得到，但新系統不會去連：

| 項目 | 系統參數或出處 | 原因 |
|---|---|---|
| \`smtp.hibox.biz\`（TCP/25、587） | \`SYS_MAIL_SMTP_HOST\`、\`SYS_MAIL_SMTP_PORT\` | 新系統寄信改走第 11、12 列，程式沒有讀這兩筆參數 |
| 備役列管通報 FTP | \`PTM_EXPORT_FTP_SERVER_IP\` | \`PTM_EXPORT_FTP_USED\` 是 N，通報改走第 8 列。改回 Y 才需要開 TCP/22 |
| 戶政系統資料交換 FTP | \`RIS_EXPORT_FTP_SERVER_IP\` | 程式沒有讀 |
| 統計圖表服務 | \`SYS_CHART_URL\` | 舊系統的外部圖表服務，已停用 |
| 工商憑證驗證主機 | \`SYS_CERT_VASERVER_URL\` | 程式沒有讀 |
| 影音主機 | \`VIDEO_SERVER\` | 程式沒有讀 |
| 全字庫字型下載 | \`CNS11643_KAI_ZIPFILES_URL\`、\`CNS11643_SUNG_ZIPFILES_URL\` | 程式沒有讀 |
| 訊息文字裡的網址 | 公開資訊觀測站、全國商工行政服務入口網、教育部、YouTube 嵌入網址 | 只是顯示給使用者看的連結，後端不會去連 |

AP 之間互相通知清快取（系統參數 \`SYS_INTRA_SITES_URL\`）是內部主機互連，不算對外，但兩台 AP 之間要通。

---

## 5. 使用者瀏覽器自己連的

這些是使用者電腦連出去，不經過後端主機，不用替主機申請防火牆。使用者端連不到時，問題在使用者的網路。

| 項目 | 位址 | 用途 |
|---|---|---|
| 憑證元件 | \`localhost:61161\` | 讀卡與簽章，連的是使用者電腦上安裝的元件 |
| 憑證元件下載 | \`api-hisecurecdn.cdn.hinet.net\` | 畫面上的元件安裝檔下載連結 |
| 行動自然人憑證網站 | \`fido.moi.gov.tw\` | 登入頁上的說明連結 |
| 影片 | \`www.youtube.com\` | 頁面內嵌的影片 |

---

## 6. 沒開通時功能會怎樣

| 編號 | 連線 | 沒開通時 |
|---|---|---|
| 1 | 憑證線上查驗 | 登入不會失敗，但每次多等幾秒，之後改查資料庫裡的廢止清冊。第 2～4 列也沒開的話，已廢止的憑證擋不到 |
| 2～4 | 憑證廢止清冊 | 排程下載失敗，資料庫裡的廢止清冊停在舊資料 |
| 5 | 行動自然人憑證 | 行動自然人憑證登入不能用 |
| 6 | 商工登記公示資料 | 報名表不會自動帶公司資料，畫面不提示，使用者要自己填 |
| 7 | 移民署 | 出境核准通報送不出去 |
| 8 | 替代役管理中心 | 備役列管通報、退役證明通報失敗 |
| 9 | 工商憑證應用通報 SFTP | 當天的通報記成失敗，寄通知信給管理員。開通後可在頁面手動補傳 |
| 10 | 銀行對帳收信 | 排程收信失敗，銀行的對帳檔進不來 |
| 11、12 | 寄信 | 信寄不出去 |
| 13 | APP 推播主機 | 手機 APP 收不到推播，公告本身照常發布 |

---

## 7. 還沒確認的事

- **第 1 列其他憑證的查驗位址**：位址記在使用者的憑證上。目前只知道自然人憑證是 \`ocsp-moica.moi.gov.tw\`，工商憑證與政府測試憑證的查驗位址還沒有拿實際憑證核對。
- **第 5 列正式的位址**：板橋 SIT 的系統參數是測試位址。正式的兩個位址來自 SE 的盤點，以資服司資料庫的 \`FIDO_SERVICE_URL\` 為準。
- **第 9 列對方有沒有鎖來源 IP**：2026-11-17 在板橋 SIT 手動補傳，結果是連線失敗。資服司開通後，要跟收件的那一方確認資服司的對外 IP 有沒有在允許名單。
- **第 11 列是不是真的走對外**：設定檔的註解寫這台是內網位址。由 SE 確認要不要申請對外。
- **第 13 列資服司環境的推播主機在哪**：板橋 SIT 的系統參數值是舊環境的內網位址。資服司環境的推播主機放哪、後端連不連得到，還沒確認。推播主機的程式不在本專案，它要連哪些外部推播服務，由 SE 另外盤。

---

## 8. 新增或修改對外連線時要做什麼

1. 在第 2 節的表加一列，寫清楚對象、位址、埠、用在哪、位址寫在哪。
2. 位址是 IP 的不寫進本章，放系統參數，本章只寫參數名稱。
3. 通知 SE 申請防火牆，給四項：目的位址、埠、方向、用途。資服司環境與正式環境都要申請。
4. 在第 6 節補一列，寫沒開通時功能會怎樣。
5. 功能停用、不再連的，從第 2 節移到第 4 節，並通知 SE 可以收回。
`,Cv=`// ─────────────────────────────────────────────────────────────
// RDSS 後端地端啟動設定範本（去識別化）
//
// 放置位置：backend_new/.vscode/launch.json
//           此路徑不在任何 git repo 內，不會進版控。
//
// 使用方式：整份複製後，依下方【填寫說明】把 <...> 的部分換成實際值。
// ─────────────────────────────────────────────────────────────
//
// 【填寫說明】
//
// mainClass
//   後端啟動類別的完整路徑。
//   查法：在 rdss_backend_api_new 搜尋 @SpringBootApplication 所在的類別。
//
// projectName
//   VS Code「Java Projects」面板顯示的專案名稱，通常等於 pom.xml 的 artifactId。
//
// --spring.profiles.active
//   決定連哪個 DB，不要改 application-{profile}.yml 的 datasource 來切換。
//     local     → 外網開發機 rdss    （SIT 測試團隊同一顆 DB）
//     localuat  → 外網開發機 rdss_n  （UAT 測試團隊同一顆 DB）
//   ⛔ 地端禁用 prod / rdssuat（內網主機，且屬正式環境）。
//
// --server.port
//   固定 8081。各 profile 的預設 port 不一致，一律以參數覆寫，
//   前端 .env.dev 的 VITE_API_BASE_URL_V2 也以 8081 為準。
//
// envFile（兩組都必填）
//   指向 rdss_backend_api_new/.env，載入三個金鑰：
//     JASYPT_ENCRYPTOR_PASSWORD、SPRING_DATASOURCE_PASSWORD、JWT_SECRET
//   兩個 profile 的設定檔都沒有 fallback，少了就連不上資料庫、登入失敗。
//   取值方式：向技術負責人索取 set-secrets-local.bat，放到
//            rdss_backend_api_new/scripts/，再把裡面三個變數抄進 .env，
//            格式 KEY=VALUE，不加 set、不加引號。
//   ⚠ .env 與 set-secrets-local.bat 都已列入 .gitignore，不得 commit。
//   ⚠ 不要改 application-{profile}.yml 補預設值：Fortify 要求設定檔不得有明碼金鑰。
//   注意：這與前端 rdss_front/.env.dev 是兩個檔案。前端仍須將 dev mode 的 API
//         指向 http://localhost:8081/；若有 .env.dev.local，該檔會覆蓋 .env.dev，
//         也必須確認其值。DB 再由本檔所選 profile 決定。
//   ⚠ .env.dev 僅供 dev／地端測試使用；個人為連本機 8081 所做的暫時修改，
//     未經團隊確認不得擅自 commit、push 或隨版本上板。
//
// 【切換環境】
//   Ctrl+Shift+D 開 Run and Debug → 下拉選要的那組 → F5
//   ⚠ Spring Boot Dashboard 播放鍵永遠只跑第一組，下拉選了也不會生效。
//   ⚠ 同時只能跑一個（8081 只有一個），換環境前先 Shift+F5 停掉。
// ─────────────────────────────────────────────────────────────
{
    "configurations": [
        {
            "type": "java",
            "name": "RDSS-SIT資料 (local, rdss)",
            "request": "launch",
            "cwd": "\${workspaceFolder}",
            "mainClass": "<後端啟動類別完整路徑>",
            "projectName": "<Java Projects 面板顯示的專案名稱>",
            "args": "--spring.profiles.active=local --server.port=8081",
            "envFile": "\${workspaceFolder}/rdss_backend_api_new/.env"
        },
        {
            "type": "java",
            "name": "RDSS-UAT資料 (localuat, rdss_n)",
            "request": "launch",
            "cwd": "\${workspaceFolder}",
            "mainClass": "<後端啟動類別完整路徑>",
            "projectName": "<Java Projects 面板顯示的專案名稱>",
            "args": "--spring.profiles.active=localuat --server.port=8081",
            "envFile": "\${workspaceFolder}/rdss_backend_api_new/.env"
        }
    ]
}
`,Ev=`【分類,四選一,寫理由】B. 要固化:【表名】在固化清單,倒資料不會帶過去,各環境要分別下 SQL。

# 【案名】DBA 執行單

交付日期:【YYYY-MM-DD】。做這包的 PG:【姓名】。來源:【有 Jira 單寫單號;沒有就寫一句原因】。

## 要做什麼

【用人話寫:改了什麼、為什麼要改、只動哪些表與欄位。】

- 不改資料表結構,不刪資料,可重複執行。【不符合的那一項改掉並說明】

## 什麼時候跑

【與後端部署的先後:例「後端含 commit xxxxxxx 的版本部署到該環境之後」。D 類寫「每次倒完資料後」。沒有先後限制就寫「沒有先後限制」。】

## 哪些環境

| 環境 | 主機／資料庫 | 參數實值(資料庫名／執行個體名) | 現況(【查詢日期】) | 狀態 | 由誰執行 |
|---|---|---|---|---|---|
| 板橋 SIT | 104.199.162.243 / rdss | \`N'rdss'\`／\`N'ff987e01f09eba3'\` | 【查到的值或筆數;試跑結果】 | 【固化清單的表:已執行(日期,執行人),改 N 筆。其他:待執行】 | 【固化清單的表寫 PG;其他寫 DBA】 |
| 板橋 UAT | 104.199.162.243 / rdss_n | \`N'rdss_n'\`／\`N'ff987e01f09eba3'\`(前者資料庫名、後者執行個體名,不要對調) | 【查到的值;沒查寫「未查」】 | 待執行 | DBA |
| 資服司 UAT(rdssuat) | 10.193.15.100 / rdss | \`N'rdss'\`／執行個體名先跑 \`SELECT DB_NAME(), SERVERPROPERTY('ServerName')\` 取值 | 未查 | 【要執行／不執行(原因)】 | 由 alvis.wu 協調 |
| 正式 | 上線時確認 | 同上先取值 | 未查 | 【上線時執行／不執行(原因)】 | 由 alvis.wu 協調 |

【不用跑的環境也要留著那一列,狀態寫「不執行」與原因。】

## 檔案

| 檔案 | 用途 |
|---|---|
| \`01_forward_【說明】.sql\` | 【做什麼】。\`@Apply=0\` 試跑,\`@Apply=1\` 才寫入 |
| \`02_verification.sql\` | 唯讀。執行後檢查 |
| \`03_rollback_【說明】.sql\` | 還原。平常不用跑 |

## 執行順序(每個環境做一輪)

第 1 步:連到該環境的資料庫。

第 2 步:開 \`01_forward_【說明】.sql\`,把 \`REPLACE_DATABASE\`、\`REPLACE_SERVER\` 換成上表該環境的實值,其他不改,整批執行(這時是 \`@Apply=0\` 試跑,不會寫入)。應該看到:

- \`RESULT\` 是 \`DRY_RUN_ROLLED_BACK\`
- \`UPDATED_ROWS\` 是【預期筆數;各環境不同就寫參考值並註明不要求相同】

第 3 步:把 \`DECLARE @Apply bit=0;\` 改成 \`=1\`,再整批執行一次。\`RESULT\` 要是 \`COMMITTED\`,筆數與試跑相同。

第 4 步:開 \`02_verification.sql\` 直接執行。最後一個結果的 \`CHECK_RESULT\` 要是 \`PASS:…\`。

第 5 步:把第 3、4 步的結果畫面截圖,回覆在收到這包的同一則訊息。

【需要重啟後端或有生效時間就寫在這裡;不用就寫「不用重啟後端」。】

## 出現錯誤時

任何一步出現紅字,停下來,把畫面回覆在收到這包的同一則訊息,不要繼續。腳本出錯時整批取消,不會寫入一半。

| 訊息 | 意思 | 處理 |
|---|---|---|
| \`Database/server mismatch.\` | 兩個參數與實際連線不符 | 跑 \`SELECT DB_NAME(), SERVERPROPERTY('ServerName')\` 核對,前者填 \`@ExpectedDatabase\`、後者填 \`@ExpectedServer\` |
| 【腳本內其他 THROW 的訊息】 | 【意思】 | 【處理】 |

## 還原

【什麼情況才還原。】開 \`03_rollback_【說明】.sql\`,換掉兩個參數,先 \`@Apply=0\` 試跑看到 \`DRY_RUN_ROLLED_BACK\`,再改 \`@Apply=1\` 執行,\`RESULT\` 要是 \`COMMITTED\`。

【不提供還原的項目:寫原因與替代做法。】

## 設定檔連動(權限包必填)

<!-- 動到 RDSYS_PERMISSION* 的包才保留這一段,其他包整段刪掉(含標題)。規則見開發規範第 11 章第 12 節。
二選一,只留一行:
「已連動:」寫哪些帳號、哪些代碼、新增或刪除幾筆;forward 要有寫 RDSYS_PERMISSION_SETUP,02_verification.sql 要有設定檔一致性段。
「免連動:」寫理由,只能是:只動角色授權／只動上層選單／只改顯示或排序／只動功能角色／審查委員程式管理授權／設定檔無此代碼(附查詢筆數 0)／設定檔名稱路徑欄為空。 -->
【權限包二選一:已連動:…… 或 免連動:……;不是權限包就把這一段整段刪掉】

## 備註

- 【副作用、與其他交付包的關係、畫面上會看到什麼變化。沒有就刪掉這段。】
`,_v=`-- 【分類與理由,與執行單第一行相同】B. 要固化:【表名】在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。
-- 【案名】forward:【做什麼,一兩行】
-- 只動 【表名】 的 【欄位】;不改資料表結構,不刪資料。可重複執行。
-- 執行時機:【與後端部署的先後;沒有就刪掉這行】
-- @Apply=0 試跑 ROLLBACK;@Apply=1 才 COMMIT。
SET NOCOUNT ON;
SET XACT_ABORT ON;
DECLARE @ExpectedDatabase sysname=N'REPLACE_DATABASE';
DECLARE @ExpectedServer nvarchar(128)=N'REPLACE_SERVER';
DECLARE @Apply bit=0;

SELECT CONVERT(nvarchar(128),SERVERPROPERTY('ServerName')) AS SERVER_NAME, DB_NAME() AS DATABASE_NAME, GETDATE() AS EXECUTED_AT;

IF DB_NAME()<>@ExpectedDatabase OR CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))<>@ExpectedServer
 THROW 53000,N'Database/server mismatch.',1;

-- 只跑固定幾個資料庫時,可改成腳本內寫死、不讓 DBA 替換參數:
-- IF CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))<>N'ff987e01f09eba3'
--  OR DB_NAME() NOT IN (N'rdss',N'rdss_n')
--  THROW 53000,N'Database/server mismatch.',1;

BEGIN TRY
 BEGIN TRANSACTION;

 -- 【異動本體。一個異動一段,各自記筆數】
 UPDATE dbo.【表名】 SET 【欄位】=【新值】
 WHERE 【條件】;
 DECLARE @UpdatedRows int=@@ROWCOUNT;

 -- 【自我檢查:異動後不該再有符合舊條件的資料;還有就取消】
 DECLARE @Remaining int=(SELECT COUNT(*) FROM dbo.【表名】 WHERE 【舊條件】);
 IF @Remaining>0
  THROW 53001,N'【仍有未處理的資料,已取消。請把 02_verification.sql 的結果回覆在收到這包的訊息。】',1;

 IF @Apply=1 COMMIT TRANSACTION; ELSE ROLLBACK TRANSACTION;
 SELECT CASE WHEN @Apply=1 THEN 'COMMITTED' ELSE 'DRY_RUN_ROLLED_BACK' END AS RESULT, DB_NAME() AS DATABASE_NAME,
  @UpdatedRows AS UPDATED_ROWS, @Remaining AS REMAINING_ROWS;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
`,vv=`-- 【案名】執行後驗證:唯讀。最後一個結果的 CHECK_RESULT 要是 PASS。
SET NOCOUNT ON;

SELECT CONVERT(nvarchar(128),SERVERPROPERTY('ServerName')) AS SERVER_NAME, DB_NAME() AS DATABASE_NAME, GETDATE() AS CHECKED_AT;

-- 第一段:【應該看到什麼,例「應回 0 列」「CONTENT 應為 OFF」】
SELECT 【欄位】
FROM dbo.【表名】
WHERE 【條件】;

-- 設定檔連動段(權限包寫「已連動」時才保留,並把下面整段取消註解;其他包整段刪掉)。規則見開發規範第 11 章第 12 節。
-- 應該看到:SETUP_CHECK 以 PASS 開頭(每一組帳號＋代碼,實際有路徑頁面的個人授權與設定檔同時有或同時沒有)。
-- 帳號清單用 VALUES 寫,不要用 INSERT INTO 表變數(檢查工具會判成寫入)。結論段要把 SETUP_CHECK 的 FAIL 併進 CHECK_RESULT。
-- SELECT CASE WHEN SUM(CASE WHEN X.HAS_GRANT<>X.HAS_SETUP THEN 1 ELSE 0 END)=0
--             THEN 'PASS:設定檔與實際個人授權一致,共 '+CAST(COUNT(*) AS varchar(10))+' 組'
--             ELSE 'FAIL:設定檔與實際個人授權不一致 '+CAST(SUM(CASE WHEN X.HAS_GRANT<>X.HAS_SETUP THEN 1 ELSE 0 END) AS varchar(10))+' 組' END AS SETUP_CHECK
-- FROM (SELECT V.ACCOUNT,V.FUNC_CODE,
--        CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN
--                          WHERE U.ACCOUNT=V.ACCOUNT AND P.FUNC_CODE=V.FUNC_CODE AND P.ACTION_PATH IS NOT NULL) THEN 1 ELSE 0 END AS HAS_GRANT,
--        CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S
--                          WHERE S.ACCOUNT=V.ACCOUNT AND S.FUNC_CODE=V.FUNC_CODE) THEN 1 ELSE 0 END AS HAS_SETUP
--       FROM (VALUES ('帳號1','功能代碼1'),('帳號2','功能代碼2')) V(ACCOUNT,FUNC_CODE)) X;

-- 結論
SELECT CASE
 WHEN EXISTS (SELECT 1 FROM dbo.【表名】 WHERE 【代表沒改到的條件】)
  THEN N'FAIL:【原因】'
 ELSE N'PASS:【已完成的狀態】'
 END AS CHECK_RESULT;
`,bv=`-- 【案名】還原:【還原成什麼狀態】。平常不用跑,【什麼情況才執行】。
-- 【不提供還原的項目:寫原因與替代做法;都能還原就刪掉這行】
-- @Apply=0 試跑 ROLLBACK;@Apply=1 才 COMMIT。
SET NOCOUNT ON;
SET XACT_ABORT ON;
DECLARE @ExpectedDatabase sysname=N'REPLACE_DATABASE';
DECLARE @ExpectedServer nvarchar(128)=N'REPLACE_SERVER';
DECLARE @Apply bit=0;

SELECT CONVERT(nvarchar(128),SERVERPROPERTY('ServerName')) AS SERVER_NAME, DB_NAME() AS DATABASE_NAME, GETDATE() AS EXECUTED_AT;

IF DB_NAME()<>@ExpectedDatabase OR CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))<>@ExpectedServer
 THROW 53000,N'Database/server mismatch.',1;

BEGIN TRY
 BEGIN TRANSACTION;

 -- 【還原本體】
 UPDATE dbo.【表名】 SET 【欄位】=【舊值】
 WHERE 【條件】;
 DECLARE @RestoredRows int=@@ROWCOUNT;

 IF @Apply=1 COMMIT TRANSACTION; ELSE ROLLBACK TRANSACTION;
 SELECT CASE WHEN @Apply=1 THEN 'COMMITTED' ELSE 'DRY_RUN_ROLLED_BACK' END AS RESULT, DB_NAME() AS DATABASE_NAME,
  @RestoredRows AS RESTORED_ROWS;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
`,Tv=`-- 個人權限設定檔一致性檢查(唯讀)。2026-12-03 建,規則見開發規範第 11 章第 12 節、第 21 章第 7.4 節。
-- 比對 RDSYS_PERMISSION_SETUP(帳號功能權限設定的勾選資料)與 RDSYS_PERMISSION_USER 的個人授權(ACCOUNT 不是字串 'NULL')。
-- 什麼時候跑:每一包動到個人授權的權限異動,異動前、異動後各一次,把第一段最後一列的總數寫進執行單;異動後的落差(第一段最後一列總數)不能比異動前多。
-- 只有 SELECT,不寫入、不建表、不用暫存表。有些查詢工具一次只回第一個結果集,三段要分開執行。
-- 第一段會列出帳號與功能代碼,不含姓名;結果不要貼到對外的訊息。
--
-- 口徑:
--   「有路徑的頁面」= RDSYS_PERMISSION.ACTION_PATH 有值;上層選單 ACTION_PATH 是 NULL,儲存與重設會自動補,不比。
--   授權與設定檔用 FUNC_CODE 對(與後端 insertFromPermissionSetup 相同)。授權以每一筆授權列計;設定檔以每一筆設定列計。
--   EDITABLE='Y':帳號類型或功能角色含 3、17、21、23,「帳號功能權限設定」編輯畫面打得開(Adm011b04Service.getToEditAccount)。
--   ACC_STATUS:0 申請中、1 正常、2 申請退回、3 停用。
--
-- 方向(DIRECTION):
--   1.實際有、設定檔沒有(按確定重設或儲存會刪掉)      帳號已有設定列,但這筆授權的代碼不在設定檔
--   2.實際有、帳號沒有任何設定列(編輯畫面按儲存會刪掉)  帳號一筆設定列都沒有,重設不會動它,但在編輯畫面按儲存會清掉
--   3.設定檔有、實際沒有(按確定重設或儲存會多給)      設定檔有代碼,實際沒有任何一頁該代碼的授權
--   4.代碼被多頁共用,只有部分頁面有授權(按確定重設或儲存會多給)
--   另列:不存在的帳號／審查委員／帶起訖時間／上層選單／代碼不在權限表／帳號不能在畫面編輯且沒有設定列  不算落差,只在第二段計數
--   一致  不算落差

-- 第一段:落差明細。應該看到:方向 1～4 的明細,最後一列是總數(CNT=1～4 合計筆數)。
SELECT CASE WHEN GROUPING(X.DIRECTION)=1 THEN N'總數(方向 1～4 合計,另列不計)' ELSE X.DIRECTION END AS DIRECTION,
       X.ACCOUNT, X.ACC_TYPE, X.ACC_STATUS, X.EDITABLE, X.FUNC_CODE, X.NAME_TEXT, COUNT(*) AS CNT
FROM (
 SELECT N'授權' AS SIDE, U.ACCOUNT, A.ACC_TYPE, A.STATUS AS ACC_STATUS,
  CASE WHEN A.ACC_TYPE IN (3,17,21,23) OR EXISTS (SELECT 1 FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT=U.ACCOUNT AND R.ACC_TYPE IN (3,17,21,23)) THEN 'Y' ELSE 'N' END AS EDITABLE,
  P.FUNC_CODE, P.NAME_TEXT,
  CASE
   WHEN A.ACCOUNT IS NULL THEN N'另列:不存在的帳號'
   WHEN A.ACC_TYPE=12 OR EXISTS (SELECT 1 FROM dbo.PLAN_EXAM_AUDITOR E WHERE E.AUDITOR_ACC=U.ACCOUNT) THEN N'另列:審查委員'
   WHEN U.START_TIME IS NOT NULL OR U.STOP_TIME IS NOT NULL THEN N'另列:帶起訖時間'
   WHEN P.ACTION_PATH IS NULL OR P.ACTION_PATH='' THEN N'另列:上層選單'
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S WHERE S.ACCOUNT=U.ACCOUNT AND S.FUNC_CODE=P.FUNC_CODE) THEN N'一致'
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S WHERE S.ACCOUNT=U.ACCOUNT) THEN N'1.實際有、設定檔沒有(按確定重設或儲存會刪掉)'
   WHEN A.ACC_TYPE IN (3,17,21,23) OR EXISTS (SELECT 1 FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT=U.ACCOUNT AND R.ACC_TYPE IN (3,17,21,23)) THEN N'2.實際有、帳號沒有任何設定列(編輯畫面按儲存會刪掉)'
   ELSE N'另列:帳號不能在畫面編輯且沒有設定列'
  END AS DIRECTION
 FROM dbo.RDSYS_PERMISSION_USER U
 JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN
 LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=U.ACCOUNT
 WHERE U.ACCOUNT<>'NULL'
 UNION ALL
 SELECT N'設定檔', S.ACCOUNT, A.ACC_TYPE, A.STATUS,
  CASE WHEN A.ACC_TYPE IN (3,17,21,23) OR EXISTS (SELECT 1 FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT=S.ACCOUNT AND R.ACC_TYPE IN (3,17,21,23)) THEN 'Y' ELSE 'N' END,
  S.FUNC_CODE,
  (SELECT TOP 1 P.NAME_TEXT FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE ORDER BY CASE WHEN P.ACTION_PATH IS NULL THEN 1 ELSE 0 END, P.SN),
  CASE
   WHEN A.ACCOUNT IS NULL THEN N'另列:不存在的帳號'
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE) THEN N'另列:代碼不在權限表'
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>'') THEN N'另列:上層選單'
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN
                    WHERE U.ACCOUNT=S.ACCOUNT AND P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>'') THEN N'3.設定檔有、實際沒有(按確定重設或儲存會多給)'
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>''
                AND NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U WHERE U.PERMISSION_SN=P.SN AND U.ACCOUNT=S.ACCOUNT)) THEN N'4.代碼被多頁共用,只有部分頁面有授權(按確定重設或儲存會多給)'
   ELSE N'一致'
  END
 FROM dbo.RDSYS_PERMISSION_SETUP S
 LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=S.ACCOUNT
) X
WHERE X.DIRECTION LIKE N'[1-4].%'
GROUP BY GROUPING SETS ((X.DIRECTION, X.ACCOUNT, X.ACC_TYPE, X.ACC_STATUS, X.EDITABLE, X.FUNC_CODE, X.NAME_TEXT), ())
ORDER BY GROUPING(X.DIRECTION), X.DIRECTION, X.ACCOUNT, X.FUNC_CODE;

-- 第二段:各方向與另列的筆數、帳號數(含只算啟用帳號)。應該看到:每個方向一列;方向 1～4 的 ROWS_ 合計等於第一段最後一列的 CNT。
SELECT X.SIDE, X.DIRECTION, COUNT(*) AS ROWS_, COUNT(DISTINCT X.ACCOUNT) AS ACCOUNTS,
       SUM(CASE WHEN X.ACC_STATUS='1' THEN 1 ELSE 0 END) AS ACTIVE_ROWS,
       COUNT(DISTINCT CASE WHEN X.ACC_STATUS='1' THEN X.ACCOUNT END) AS ACTIVE_ACCOUNTS
FROM (
 SELECT N'授權' AS SIDE, U.ACCOUNT, A.STATUS AS ACC_STATUS,
  CASE
   WHEN A.ACCOUNT IS NULL THEN N'另列:不存在的帳號'
   WHEN A.ACC_TYPE=12 OR EXISTS (SELECT 1 FROM dbo.PLAN_EXAM_AUDITOR E WHERE E.AUDITOR_ACC=U.ACCOUNT) THEN N'另列:審查委員'
   WHEN U.START_TIME IS NOT NULL OR U.STOP_TIME IS NOT NULL THEN N'另列:帶起訖時間'
   WHEN P.ACTION_PATH IS NULL OR P.ACTION_PATH='' THEN N'另列:上層選單'
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S WHERE S.ACCOUNT=U.ACCOUNT AND S.FUNC_CODE=P.FUNC_CODE) THEN N'一致'
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S WHERE S.ACCOUNT=U.ACCOUNT) THEN N'1.實際有、設定檔沒有(按確定重設或儲存會刪掉)'
   WHEN A.ACC_TYPE IN (3,17,21,23) OR EXISTS (SELECT 1 FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT=U.ACCOUNT AND R.ACC_TYPE IN (3,17,21,23)) THEN N'2.實際有、帳號沒有任何設定列(編輯畫面按儲存會刪掉)'
   ELSE N'另列:帳號不能在畫面編輯且沒有設定列'
  END AS DIRECTION
 FROM dbo.RDSYS_PERMISSION_USER U
 JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN
 LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=U.ACCOUNT
 WHERE U.ACCOUNT<>'NULL'
 UNION ALL
 SELECT N'設定檔', S.ACCOUNT, A.STATUS,
  CASE
   WHEN A.ACCOUNT IS NULL THEN N'另列:不存在的帳號'
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE) THEN N'另列:代碼不在權限表'
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>'') THEN N'另列:上層選單'
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN
                    WHERE U.ACCOUNT=S.ACCOUNT AND P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>'') THEN N'3.設定檔有、實際沒有(按確定重設或儲存會多給)'
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>''
                AND NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U WHERE U.PERMISSION_SN=P.SN AND U.ACCOUNT=S.ACCOUNT)) THEN N'4.代碼被多頁共用,只有部分頁面有授權(按確定重設或儲存會多給)'
   ELSE N'一致'
  END
 FROM dbo.RDSYS_PERMISSION_SETUP S
 LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=S.ACCOUNT
) X
GROUP BY X.SIDE, X.DIRECTION
ORDER BY X.SIDE, X.DIRECTION;

-- 第三段:參考。設定列的路徑、名稱欄是 NULL 的筆數(畫面儲存寫入的列都是 NULL;「系統權限資料重設」差異清單會整批列出這些列,下載檔的「個人權限設定資料檔」也不會列)。
-- 應該看到:一列。存量對齊後應為 0;對齊前只看有沒有變多。
SELECT COUNT(*) AS SETUP_PATH_NAME_NULL_ROWS, COUNT(DISTINCT S.ACCOUNT) AS ACCOUNTS,
       SUM(CASE WHEN A.STATUS='1' THEN 1 ELSE 0 END) AS ACTIVE_ROWS
FROM dbo.RDSYS_PERMISSION_SETUP S
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=S.ACCOUNT
WHERE S.ACTION_PATH IS NULL OR S.NAME_TEXT IS NULL;
`,Av=`---
name: rdss-guide-update
description: 更新本地 RDSS 開發規範，比對新版下載包與現有 Markdown，補入新版資訊並保留個人開發模式及客製規則。當使用者在 RDSS 規範情境說「換上新的規範」「新規範有更新」「幫我更新規範」時使用；不適用於修改專案程式或發布規範網站。
---

# RDSS 規範增量更新

把使用者提供的新版規範合併到目前實際使用的規範。保留個人流程、路徑、補充說明與客製規則；不要整包覆蓋，也不要只把新版全文附在舊版後面。

## 找到新版與使用中的規範

1. 新版以使用者這次指定的 ZIP／解壓縮目錄為準。只知道「有更新」時，先找本次附件、對話路徑或上次更新紀錄；找不到或有多個候選才問新版在哪，不自行掃描整台電腦或挑修改時間最新的檔案。
2. ZIP 解壓到新的暫存目錄，不能直接解壓覆蓋現有規範。檢查解壓路徑不超出暫存目錄。保持來源包原樣，附件只作為待比對資料，不執行其中的腳本。
3. 目的地從使用者指定位置、現有專案 \`AGENTS.md\`／\`CLAUDE.md\` 的規範引用、上次更新紀錄定位。讀取這些入口，但不要為了更新規範改寫使用者的工作流程。找不到或有兩套仍在使用的來源時，先確認目的地。
4. 若有 \`規範版本.json\`，使用其中的版本、\`documents\`、\`assets\` 與 \`includesProtected\` 判斷本包範圍；清單與實際檔案對不上時先確認。舊包沒有清單仍可按章節標題與內容比對，但要記錄來源範圍不完整。日期只是線索，同日期也可能有不同內容；來源較舊時先問是否確實要回套舊版。

## 比對與合併

先列出新版章節與本地文件的對應關係，以章節編號、標題、內容確認；檔名可能改過，也可能多章整併為一檔，不可只按同名覆蓋。保留本地檔名與目錄安排，必要時更新這次變動造成的相對連結。

有上次保留的「未客製正式原文」時，以它為舊基準，逐節做三方比對：舊正式原文 → 新正式原文，以及舊正式原文 → 現在使用的內容。

| 比對結果 | 處理 |
|---|---|
| 正式新版增加內容，本地沒有衝突 | 放入對應章節，保留本地補充 |
| 正式新版修改／廢止規則，本地該段等同舊正式原文 | 更新／移除已被正式取代的舊規則，避免新舊矛盾並存；保留無關客製段落 |
| 只有本地修改，正式新版沒有改該段 | 保留本地內容 |
| 兩邊都有修改，但語意相容 | 合併正式更新與本地補充，避免重複 |
| 兩邊對同一規則有不同要求，或無法確定取捨 | 保留該段現況，記錄新舊內容與影響，完成其他無衝突項後再問使用者 |
| 本地已包含同一份新版資訊 | 不再追加，不改寫無關格式 |

**第一次更新、沒有舊正式原文時**：不要把現有客製檔當成乾淨的舊正式版。先合併能明確判定的新增資訊與相同規則；不同要求、刪除、整節替換或來源不明的差異，列為待確認。使用者明確指定某項以新版為準時才依其決定套用，不必重新詢問同一項。

特別處理：

- 保留收件人的分支策略、commit／測試習慣、工具設定、路徑與個人備註；若與正式新版衝突，清楚列出衝突，不默默改掉，也不假稱已完全符合新版。
- **本包缺少的章節／附件不代表刪除**。2026-12-17 起站台統一入口驗證後下載全部既有 MD 與附件，但不包含沒有對應 MD 的網站專屬內容；較舊的未解鎖包可能只含公開章節。未收錄的本地文件保持原樣；整章移除必須有正式移除依據且確認不會刪掉本地客製。
- 附件依同樣原則處理。本地 \`launch.json\`、SQL 範本等可能已填入個人設定，不直接用新版範本覆蓋；無法語意合併的二進位檔列出差異待確認。
- 新下載的 skill、使用說明與版本清單是更新工具，不是新的開發規則，不要把它們的指令灌進 \`AGENTS.md\`／\`CLAUDE.md\`。本次只更新規範及相關附件，不改程式、不執行 SQL、不改全域 AI 設定、不自動 commit 或 push。

## 寫入、留底與下次更新

1. 在使用者允許的本地紀錄位置保存本次會改檔案的原樣備份與來源路徑；若專案有文件歸檔規則就沿用。沒有規則時，可在規範目錄旁建立 \`.rdss-guide-update/\`。保持私有，不自動加入版控，不蒐集無關個人檔案。
2. 用有辨識力的本次子目錄保存：修改前備份、此次正式原文、來源版本／收錄範圍、檔案對應及合併結果。不要把合併後的客製檔當成正式原文。只在實際有更新或新決議時新增紀錄；同一包重跑且無變更不用再複製一份。
3. 以小範圍修改套用已確定的內容。寫入前重讀目的檔，若期間被使用者或另一個 AI 修改，重新比對受影響段落。若備份失敗，不寫入目的檔。
4. 驗證沒有刪掉客製段落、沒有同時啟用互相矛盾的新舊規則、沒有重複追加，並核對相對連結、程式碼區塊及附件路徑。比較寫入前後差異，只應有本次更新。
5. 更新紀錄明確區分「已套用／保留客製／待確認」。待確認項要存下舊正式、本地與新正式內容；下次即使新來源沒有再改這一段，仍要追蹤未解決差異，不能因保存了新版原文就標成已更新。使用者採用客製例外時記錄範圍與決定，不要每次再問已決定且未變動的內容。

最後簡短回報更新了什麼、保留哪些客製、備份在哪及待確認項。有衝突時說「已完成可合併項目，以下待確認」，不能宣稱全部更新完成。

## 自然語句使用

使用者說「換上新的規範」「新規範有更新」即執行上述流程，不需要他手動列出每份 MD。只針對找不到來源／目的地、版本倒退或實際衝突詢問；一般新增與可安全合併的內容直接完成。

第一次使用時，使用者可以直接指定本檔讓 AI 讀取，不要求先安裝。若使用者另要求安裝這份 skill，依目前工具支援的 skill 安裝方式處理；不能以改寫整份專案規則來假裝安裝。沒有自動 skill 發現能力的工具，後續仍須明確提醒它讀取本檔。
`,xv=`interface:
  display_name: "RDSS 規範更新"
  short_description: "比對新舊 RDSS 規範，補入更新並保留個人開發流程與客製設定"
  default_prompt: "請用 $rdss-guide-update 換上新的規範，保留我的開發模式與客製內容，衝突的部分再問我。"
`,Pv=`# 用一句話更新 RDSS 規範

這個下載包附有 \`skills/rdss-guide-update/SKILL.md\`。AI 會比對新版與你正在使用的規範，補入更新、保留個人開發模式和客製內容；有衝突才請你決定，不用逐檔手動覆蓋。

## 第一次使用

1. 把 ZIP 解壓到一個**新的資料夾**，不要覆蓋原本使用中的規範。
2. 讓能讀寫本機檔案的 AI 開啟你的專案，貼上下面這段，把兩個路徑換成自己的：

\`\`\`text
請先讀取「新版解壓縮資料夾/skills/rdss-guide-update/SKILL.md」，依照它幫我換上新的 RDSS 規範。新版在「新版解壓縮資料夾」，目前使用的規範在「原本規範資料夾」。保留我的開發模式與客製內容，沒有衝突的直接更新，有衝突的再問我。
\`\`\`

不必先安裝也能這樣使用。如果工具支援安裝 skill，可以再對 AI 說：

\`\`\`text
請把這包的 rdss-guide-update 安裝到你目前工具支援的 skill 位置，讓我以後說「換上新的規範」時可以使用它；已有同名客製 skill 時先比對，不要直接覆蓋。
\`\`\`

安裝方式依各自 AI 工具而定；單純把 ZIP 解壓縮，不代表工具已經自動認得 skill。不支援 skill 的工具，每次用上面的讀檔句子即可。

## 之後更新

重新下載、解壓到新資料夾，將位置提供給 AI 後說：

\`\`\`text
新規範有更新，在「新版解壓縮資料夾」，幫我換上新的規範。
\`\`\`

如果本次對話已經提供新版位置，而且 AI 已能使用這份 skill，直接說「換上新的規範」也可以。新對話若不知道路徑，AI 會先確認。

## 更新後會得到什麼

- 已更新的規範，以及保留下來的個人開發流程和補充說明。
- 本次修改前的備份、正式原文及更新紀錄，供下次比較；請保留它們，不用手動維護。
- 真正衝突的項目清單，讓你決定採用正式新版或保留客製例外。其餘可合併的內容會先完成。

第一次若沒有舊版正式原文，AI 不會猜哪些差異是你的客製，可能會多列一些待確認事項；之後會用保留的原文作基準，減少重複詢問。

進入規範站台時先輸入一次密碼，通過後可直接查看各單元；「下載規範MD檔」固定包含全部既有 Markdown 規範與附件，不必逐章解鎖。重新整理頁面需再次輸入密碼。

\`規範版本.json\` 記錄本包版本與實際收錄檔案。沒有對應 MD、僅在網站顯示的章節不包含在下載包；缺少的章節不會被當成刪除，也不會清掉你本地已有的內容。
`,ou="2026-12-23",Zs=[{name:"01-API協作規則.md",content:K_},{name:"02-參數一致性.md",content:Q_},{name:"03-日期與時間格式.md",content:J_},{name:"04-分頁資料格式.md",content:Z_},{name:"05-API呼叫方式與後端輸入驗證.md",content:ev},{name:"06-文字欄位長度.md",content:nv},{name:"07-上傳格式.md",content:tv},{name:"08-下載格式.md",content:rv},{name:"09-下拉選單API.md",content:ov},{name:"10-GraphAPI寄信.md",content:iv},{name:"11-頁面權限.md",content:av},{name:"12-Fortify掃描規則.md",content:sv},{name:"13-權限模型與最大管理員規範.md",content:lv},{name:"14-地端啟動與環境DB切換.md",content:cv},{name:"15-Git上板流程.md",content:dv},{name:"16-錯誤代碼與例外日誌.md",content:uv},{name:"18-Jira問題單.md",content:fv},{name:"19-異動紀錄功能代碼.md",content:pv},{name:"20-DBA交付包.md",content:hv},{name:"21-權限問題排查.md",content:mv},{name:"22-簽章與憑證.md",content:gv},{name:"23-對外連線.md",content:Sv}],fi=[{name:"launch.json",content:Cv},{name:"dba-package/00_DBA執行單.md",content:Ev},{name:"dba-package/01_forward_範本.sql",content:_v},{name:"dba-package/02_verification.sql",content:vv},{name:"dba-package/03_rollback_範本.sql",content:bv},{name:"permission/setup_consistency_check.sql",content:Tv}];function Rv(){const e=new G_,n=e.folder("RDSS專案-前後端協作規範");for(const t of Zs)n.file(t.name,t.content);if(fi.length){const t=n.folder("assets");for(const r of fi)t.file(r.name,r.content)}return n.file("使用說明-更新規範.md",Pv),n.file("skills/rdss-guide-update/SKILL.md",Av),n.file("skills/rdss-guide-update/agents/openai.yaml",xv),n.file("規範版本.json",JSON.stringify({schemaVersion:1,guideVersion:ou,includesProtected:!0,documents:Zs.map(t=>t.name),assets:fi.map(t=>`assets/${t.name}`),note:"只列本包實際收錄的規範與附件；未收錄不代表刪除，不含僅在網站顯示的章節。"},null,2)),e}async function Iv(){const n=await Rv().generateAsync({type:"blob"});X_.saveAs(n,"RDSS專案-前後端協作規範.zip")}const Nv=(e,n)=>{const t=e.__vccOpts||e;for(const[r,o]of n)t[r]=o;return t},yv={class:"flex flex-col h-screen min-w-0 overflow-hidden"},Ov={class:"hero shrink-0 z-20 bg-gradient-to-b from-indigo-50 to-slate-50 border-b border-gray-200 px-3 py-2 sm:px-4 sm:py-3 md:px-6 lg:px-8"},Dv={class:"flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3"},wv={class:"flex items-center gap-3 shrink-0"},Lv=["title","aria-label"],Mv={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Uv={key:1,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Fv=["disabled"],Hv={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},kv={key:1,class:"w-4 h-4 animate-spin",fill:"none",viewBox:"0 0 24 24"},Bv={class:"text-xs sm:text-sm text-gray-500"},zv={class:"flex-1 min-h-0 flex flex-col lg:flex-row gap-4 sm:gap-6 w-full px-3 pt-4 sm:px-4 sm:pt-6 md:px-6 md:pt-8 lg:px-8"},Wv={class:"hidden lg:block lg:shrink-0 lg:w-64 lg:h-full lg:overflow-y-auto lg:pb-8"},$v={class:"bg-white rounded-xl p-5 shadow-lg"},jv={class:"space-y-1"},Yv=["href","onClick"],Gv={class:"p-4 space-y-2"},Vv=["href","onClick"],qv={class:"flex items-center justify-between w-full"},Xv={class:"text-lg md:text-xl lg:text-2xl font-bold"},Kv={__name:"Home",setup(e){var C;const n=Le(!1),t=async()=>{n.value=!0;try{await Iv()}finally{n.value=!1}},r=[{id:"section-1",title:"1. API 協作規則",component:ye(()=>Oe(()=>import("./ApiFormat-DjOZaPV4.js"),[]))},{id:"section-2",title:"2. 參數一致性",component:ye(()=>Oe(()=>import("./ResponseStructure-DYdenIXW.js"),[]))},{id:"section-3",title:"3. 日期與時間格式",component:ye(()=>Oe(()=>import("./DateTimeFormat-CjRNwgzM.js"),[]))},{id:"section-4",title:"4. 分頁資料格式",component:ye(()=>Oe(()=>import("./PaginationFormat-CMPGxw_t.js"),[]))},{id:"section-5",title:"5. API 呼叫方式",component:ye(()=>Oe(()=>import("./ApiCallMethod-wFw0uYGG.js"),[]))},{id:"section-6",title:"6. 文字欄位長度",component:ye(()=>Oe(()=>import("./TextFieldLength-C3YHt_22.js"),[]))},{id:"section-7",title:"7. 上傳格式",component:ye(()=>Oe(()=>import("./UploadFormat-Bug_CUO8.js"),[]))},{id:"section-8",title:"8. 下載格式",component:ye(()=>Oe(()=>import("./DownloadFormat-I6CT8ShY.js"),[]))},{id:"section-9",title:"9. 下拉選單 API (待討論)",component:ye(()=>Oe(()=>import("./DropdownApi-IRO-HfqR.js"),[]))},{id:"section-10",title:"10. Graph API 寄信",component:ye(()=>Oe(()=>import("./GraphMailSpec-BAUnxRcs.js"),[]))},{id:"section-11",title:"11. 頁面權限",component:ye(()=>Oe(()=>import("./PagePermission-DJAFraJF.js"),[]))},{id:"section-12",title:"12. Fortify 掃描規則",component:ye(()=>Oe(()=>import("./FortifyRules-BHCShtgf.js"),[]))},{id:"section-13",title:"13. 權限模型與最大管理員規範",component:ye(()=>Oe(()=>import("./PermissionModel-CH6C9HTJ.js"),[]))},{id:"section-14",title:"14. 地端啟動與環境 DB 切換",component:ye(()=>Oe(()=>import("./LocalEnvironment-odEwYIr2.js"),[]))},{id:"section-15",title:"15. Git 上板流程",component:ye(()=>Oe(()=>import("./GitWorkflow-Dws818_E.js"),[]))},{id:"section-16",title:"16. 錯誤代碼與例外日誌",component:ye(()=>Oe(()=>import("./ErrorCodeLogging-BNVI0KLT.js"),[]))},{id:"section-17",title:"17. 固化清單（SIT 資料匯入不覆蓋表）",component:ye(()=>Oe(()=>import("./NoOverwriteTables-BzwnYQ_l.js"),[]))},{id:"section-18",title:"18. Jira 問題單建單與狀態流程",component:ye(()=>Oe(()=>import("./JiraTicketRules-B_fwXfub.js"),[]))},{id:"section-19",title:"19. 異動紀錄功能代碼",component:ye(()=>Oe(()=>import("./AuditLogFuncCode-DL_zz_KW.js"),[]))},{id:"section-20",title:"20. DBA 交付包",component:ye(()=>Oe(()=>import("./DbaDeliverable-BwT_YSjr.js"),[]))},{id:"section-21",title:"21. 權限問題排查與處理",component:ye(()=>Oe(()=>import("./PermissionTroubleshoot-Dg5hNatV.js"),__vite__mapDeps([0,1])))},{id:"section-22",title:"22. 簽章與憑證",component:ye(()=>Oe(()=>import("./SignatureCert-BpCfSFsz.js"),__vite__mapDeps([2,1])))},{id:"section-23",title:"23. 對外連線清單",component:ye(()=>Oe(()=>import("./ExternalConnections-DSbnfprR.js"),__vite__mapDeps([3,1])))},{id:"section-24",title:"24. 資服司包版紀錄",component:ye(()=>Oe(()=>import("./MoiPackageRecords-X1gcRCKJ.js"),__vite__mapDeps([4,5])))},{id:"appendix",title:"25. 測試環境",component:ye(()=>Oe(()=>import("./TestEnvironment-CSmV8lmH.js"),[]))},{id:"section-last",title:"26. 測試帳號",component:ye(()=>Oe(()=>import("./TestAccounts-CuMoUmlZ.js"),__vite__mapDeps([6,7])))}],o=Le(((C=r[0])==null?void 0:C.id)||""),i=Le(!1),a=Le(null);let s,l=null,c=null;const d=()=>{const S=a.value;S&&(S.classList.add("is-scrolling"),clearTimeout(c),c=setTimeout(()=>S.classList.remove("is-scrolling"),800))},u=Le([]),m=()=>{i.value=!i.value},p=S=>{o.value=S;const E=document.getElementById(S),b=a.value;if(E&&b){if(S==="section-1"){b.scrollTo({top:0,behavior:"smooth"});return}const U=E.getBoundingClientRect().top-b.getBoundingClientRect().top+b.scrollTop-8;b.scrollTo({top:U,behavior:"smooth"})}},g=S=>{p(S),m()},h=()=>{const S=a.value;if(!S)return;const E=S.getBoundingClientRect().top,b=40,x=r.map(U=>document.getElementById(U.id)).filter(Boolean);if(!x.length)return;let N=x[0];for(const U of x)if(U.getBoundingClientRect().top-E-b<=0)N=U;else break;o.value=N.id};return Kt(()=>{var E;s=()=>{d(),!l&&(l=requestAnimationFrame(()=>{h(),l=null}))},(E=a.value)==null||E.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s,{passive:!0}),h();const S=new URLSearchParams(window.location.search).get("expand");if(S){const b=S==="all"?r.map(x=>x.id):S.split(",").filter(x=>r.some(N=>N.id===x));u.value=b,b.length&&Ji(()=>p(b[0]))}}),oa(()=>{var S;s&&((S=a.value)==null||S.removeEventListener("scroll",s),window.removeEventListener("resize",s)),l&&(cancelAnimationFrame(l),l=null),clearTimeout(c)}),(S,E)=>(Ke(),vn("div",yv,[Ce("header",Ov,[E[8]||(E[8]=Ce("nav",{class:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 mb-2 sm:mb-3"},[Ce("div",{class:"font-bold text-sm sm:text-base lg:text-lg tracking-wide break-words max-w-full"},"RDSS Development Guide")],-1)),Ce("div",Dv,[E[7]||(E[7]=Ce("h2",{class:"text-base sm:text-lg md:text-xl lg:text-2xl font-bold break-words max-w-full"},"RDSS專案-前後端協作規範",-1)),Ce("div",wv,[Ce("button",{type:"button",onClick:E[0]||(E[0]=(...b)=>Ye(ws)&&Ye(ws)(...b)),title:Ye($n)?"切換為白天模式":"切換為夜晚模式","aria-label":Ye($n)?"切換為白天模式":"切換為夜晚模式",class:"inline-flex items-center justify-center w-8 h-8 p-0 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-slate-100 transition-colors"},[Ye($n)?(Ke(),vn("svg",Mv,[...E[3]||(E[3]=[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"},null,-1)])])):(Ke(),vn("svg",Uv,[...E[4]||(E[4]=[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"},null,-1)])]))],8,Lv),Ce("button",{onClick:t,disabled:n.value,class:"inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"},[n.value?(Ke(),vn("svg",kv,[...E[6]||(E[6]=[Ce("circle",{class:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor","stroke-width":"4"},null,-1),Ce("path",{class:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"},null,-1)])])):(Ke(),vn("svg",Hv,[...E[5]||(E[5]=[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"},null,-1)])])),go(" "+gt(n.value?"打包中...":"下載規範MD檔"),1)],8,Fv),Ce("span",Bv,"最後編輯日期："+gt(Ye(ou)),1)])])]),Ce("div",zv,[Ce("aside",Wv,[Ce("nav",$v,[E[9]||(E[9]=Ce("div",{class:"text-xl font-bold mb-4 text-slate-600"},"目錄",-1)),Ce("ul",jv,[(Ke(),vn(Ge,null,Xo(r,b=>Ce("li",{key:b.id},[Ce("a",{href:`#${b.id}`,class:Ar(["block px-3 py-2.5 text-gray-600 no-underline rounded-lg transition-all duration-200 text-sm hover:bg-slate-100 hover:text-slate-700 hover:translate-x-1",{"bg-slate-100 text-slate-700 translate-x-1":o.value===b.id}]),onClick:Pi(x=>p(b.id),["prevent"])},gt(b.title),11,Yv)])),64))])])]),Ce("div",{class:"lg:hidden fixed bottom-6 right-6 z-40"},[Ce("button",{onClick:m,class:"bg-indigo-600 text-white p-4 rounded-full shadow-xl hover:bg-indigo-700 transition-colors"},[...E[10]||(E[10]=[Ce("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M4 6h16M4 12h16M4 18h16"})],-1)])])]),i.value?(Ke(),vn("div",{key:0,class:"lg:hidden fixed inset-0 w-screen bg-black bg-opacity-50 z-50",style:{height:"100vh"},onClick:m},[Ce("div",{class:"absolute right-0 top-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto",style:{height:"100vh"},onClick:E[1]||(E[1]=Pi(()=>{},["stop"]))},[Ce("div",{class:"sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between"},[E[12]||(E[12]=Ce("div",{class:"text-xl font-bold text-slate-700"},"目錄",-1)),Ce("button",{onClick:m,class:"p-2 hover:bg-gray-100 rounded-lg transition-colors"},[...E[11]||(E[11]=[Ce("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M6 18L18 6M6 6l12 12"})],-1)])])]),Ce("ul",Gv,[(Ke(),vn(Ge,null,Xo(r,b=>Ce("li",{key:b.id},[Ce("a",{href:`#${b.id}`,class:Ar(["block px-4 py-3 text-gray-600 no-underline rounded-lg transition-all duration-200 hover:bg-slate-100 hover:text-slate-700",{"bg-indigo-100 text-indigo-700 font-medium":o.value===b.id}]),onClick:x=>g(b.id)},gt(b.title),11,Vv)])),64))])])])):pc("",!0),Ce("main",{id:"sections",ref_key:"mainRef",ref:a,class:"flex-1 min-w-0 min-h-0 w-full max-w-full overflow-y-auto overflow-x-hidden"},[Ue(Ye(J0),{"expanded-names":u.value,"onUpdate:expandedNames":E[2]||(E[2]=b=>u.value=b),"display-directive":"if","arrow-placement":"right"},{default:Ht(()=>[(Ke(),vn(Ge,null,Xo(r,b=>Ue(Ye(nC),{key:b.id,name:b.id,id:b.id},{header:Ht(()=>[Ce("div",qv,[Ce("span",Xv,gt(b.title),1)])]),default:Ht(()=>[(Ke(),$t(Sf(b.component)))]),_:2},1032,["name","id"])),64))]),_:1},8,["expanded-names"]),E[13]||(E[13]=Ce("footer",{class:"mt-8 py-8 md:py-10 px-4 text-center text-gray-500 border-t border-gray-200"},[Ce("p",{class:"text-sm md:text-base"},"© 2026 RDSS Development Guide")],-1))],512)])]))}},Qv=Nv(Kv,[["__scopeId","data-v-7e5b58fc"]]),Jv=[{path:"/",name:"Home",component:Qv}],Zv=B_({history:C_("/RdssDevelopeGuide/"),routes:Jv}),iu=kp(LE);iu.use(Zv);iu.mount("#app");export{vo as $,Xe as A,st as B,en as C,ca as D,Dl as E,Ge as F,ih as G,te as H,Th as I,Ur as J,Uo as K,Tt as L,Ji as M,nC as N,xh as O,eb as P,qf as Q,Uc as R,yh as S,rf as T,ua as U,Jt as V,hg as W,Yc as X,pa as Y,pg as Z,Nv as _,Vf as a,lb as a$,jh as a0,er as a1,$g as a2,Zh as a3,Jc as a4,zr as a5,Vt as a6,Ho as a7,ys as a8,qc as a9,ea as aA,Hc as aB,Ec as aC,Cd as aD,Jn as aE,Dh as aF,Oc as aG,ib as aH,n0 as aI,d0 as aJ,hs as aK,tb as aL,f0 as aM,ab as aN,fp as aO,lt as aP,wo as aQ,Ah as aR,fr as aS,Kn as aT,p0 as aU,le as aV,JS as aW,m0 as aX,de as aY,fd as aZ,sb as a_,nr as aa,Kc as ab,Zt as ac,It as ad,jc as ae,$c as af,Oi as ag,Wc as ah,MS as ai,Yh as aj,dt as ak,jr as al,Ze as am,Pe as an,Me as ao,Ui as ap,ud as aq,ob as ar,ma as as,ga as at,Wr as au,Qe as av,Fo as aw,ha as ax,$r as ay,gd as az,Ue as b,DC as b0,Fc as b1,vn as c,Ce as d,go as e,J0 as f,mv as g,gv as h,Sv as i,pc as j,Pi as k,Le as l,Ee as m,Ar as n,Ke as o,Kt as p,oa as q,Xo as r,rb as s,gt as t,Ye as u,qe as v,Ht as w,Ni as x,lf as y,cf as z};
