const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/TestAccounts-CAeDwxa4.js","assets/TestAccounts-B09IER6b.css"])))=>i.map(i=>d[i]);
(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();/**
* @vue/shared v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function $i(e){const n=Object.create(null);for(const t of e.split(","))n[t]=1;return t=>t in n}const Ie={},Lt=[],Mn=()=>{},el=()=>!1,yo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),ji=e=>e.startsWith("onUpdate:"),je=Object.assign,Wi=(e,n)=>{const t=e.indexOf(n);t>-1&&e.splice(t,1)},au=Object.prototype.hasOwnProperty,Ae=(e,n)=>au.call(e,n),ge=Array.isArray,kt=e=>Mr(e)==="[object Map]",nl=e=>Mr(e)==="[object Set]",ya=e=>Mr(e)==="[object Date]",Ce=e=>typeof e=="function",Le=e=>typeof e=="string",En=e=>typeof e=="symbol",ye=e=>e!==null&&typeof e=="object",tl=e=>(ye(e)||Ce(e))&&Ce(e.then)&&Ce(e.catch),rl=Object.prototype.toString,Mr=e=>rl.call(e),su=e=>Mr(e).slice(8,-1),ol=e=>Mr(e)==="[object Object]",Eo=e=>Le(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,hr=$i(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ao=e=>{const n=Object.create(null);return(t=>n[t]||(n[t]=e(t)))},lu=/-\w/g,_n=Ao(e=>e.replace(lu,n=>n.slice(1).toUpperCase())),cu=/\B([A-Z])/g,Pt=Ao(e=>e.replace(cu,"-$1").toLowerCase()),Po=Ao(e=>e.charAt(0).toUpperCase()+e.slice(1)),jo=Ao(e=>e?`on${Po(e)}`:""),at=(e,n)=>!Object.is(e,n),to=(e,...n)=>{for(let t=0;t<e.length;t++)e[t](...n)},il=(e,n,t,r=!1)=>{Object.defineProperty(e,n,{configurable:!0,enumerable:!1,writable:r,value:t})},Vi=e=>{const n=parseFloat(e);return isNaN(n)?e:n},du=e=>{const n=Le(e)?Number(e):NaN;return isNaN(n)?e:n};let Ea;const To=()=>Ea||(Ea=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function yr(e){if(ge(e)){const n={};for(let t=0;t<e.length;t++){const r=e[t],o=Le(r)?hu(r):yr(r);if(o)for(const i in o)n[i]=o[i]}return n}else if(Le(e)||ye(e))return e}const uu=/;(?![^(]*\))/g,fu=/:([^]+)/,pu=/\/\*[^]*?\*\//g;function hu(e){const n={};return e.replace(pu,"").split(uu).forEach(t=>{if(t){const r=t.split(fu);r.length>1&&(n[r[0].trim()]=r[1].trim())}}),n}function Er(e){let n="";if(Le(e))n=e;else if(ge(e))for(let t=0;t<e.length;t++){const r=Er(e[t]);r&&(n+=r+" ")}else if(ye(e))for(const t in e)e[t]&&(n+=t+" ");return n.trim()}const mu="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",gu=$i(mu);function al(e){return!!e||e===""}function Cu(e,n){if(e.length!==n.length)return!1;let t=!0;for(let r=0;t&&r<e.length;r++)t=Gi(e[r],n[r]);return t}function Gi(e,n){if(e===n)return!0;let t=ya(e),r=ya(n);if(t||r)return t&&r?e.getTime()===n.getTime():!1;if(t=En(e),r=En(n),t||r)return e===n;if(t=ge(e),r=ge(n),t||r)return t&&r?Cu(e,n):!1;if(t=ye(e),r=ye(n),t||r){if(!t||!r)return!1;const o=Object.keys(e).length,i=Object.keys(n).length;if(o!==i)return!1;for(const a in e){const s=e.hasOwnProperty(a),l=n.hasOwnProperty(a);if(s&&!l||!s&&l||!Gi(e[a],n[a]))return!1}}return String(e)===String(n)}const sl=e=>!!(e&&e.__v_isRef===!0),Mt=e=>Le(e)?e:e==null?"":ge(e)||ye(e)&&(e.toString===rl||!Ce(e.toString))?sl(e)?Mt(e.value):JSON.stringify(e,ll,2):String(e),ll=(e,n)=>sl(n)?ll(e,n.value):kt(n)?{[`Map(${n.size})`]:[...n.entries()].reduce((t,[r,o],i)=>(t[Wo(r,i)+" =>"]=o,t),{})}:nl(n)?{[`Set(${n.size})`]:[...n.values()].map(t=>Wo(t))}:En(n)?Wo(n):ye(n)&&!ge(n)&&!ol(n)?String(n):n,Wo=(e,n="")=>{var t;return En(e)?`Symbol(${(t=e.description)!=null?t:n})`:e};/**
* @vue/reactivity v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let hn;class Su{constructor(n=!1){this.detached=n,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=hn,!n&&hn&&(this.index=(hn.scopes||(hn.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let n,t;if(this.scopes)for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].pause();for(n=0,t=this.effects.length;n<t;n++)this.effects[n].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let n,t;if(this.scopes)for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].resume();for(n=0,t=this.effects.length;n<t;n++)this.effects[n].resume()}}run(n){if(this._active){const t=hn;try{return hn=this,n()}finally{hn=t}}}on(){++this._on===1&&(this.prevScope=hn,hn=this)}off(){this._on>0&&--this._on===0&&(hn=this.prevScope,this.prevScope=void 0)}stop(n){if(this._active){this._active=!1;let t,r;for(t=0,r=this.effects.length;t<r;t++)this.effects[t].stop();for(this.effects.length=0,t=0,r=this.cleanups.length;t<r;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,r=this.scopes.length;t<r;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!n){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function vu(){return hn}let we;const Vo=new WeakSet;class cl{constructor(n){this.fn=n,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,hn&&hn.active&&hn.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Vo.has(this)&&(Vo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ul(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Aa(this),fl(this);const n=we,t=yn;we=this,yn=!0;try{return this.fn()}finally{pl(this),we=n,yn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let n=this.deps;n;n=n.nextDep)Ki(n);this.deps=this.depsTail=void 0,Aa(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Vo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){pi(this)&&this.run()}get dirty(){return pi(this)}}let dl=0,mr,gr;function ul(e,n=!1){if(e.flags|=8,n){e.next=gr,gr=e;return}e.next=mr,mr=e}function Yi(){dl++}function qi(){if(--dl>0)return;if(gr){let n=gr;for(gr=void 0;n;){const t=n.next;n.next=void 0,n.flags&=-9,n=t}}let e;for(;mr;){let n=mr;for(mr=void 0;n;){const t=n.next;if(n.next=void 0,n.flags&=-9,n.flags&1)try{n.trigger()}catch(r){e||(e=r)}n=t}}if(e)throw e}function fl(e){for(let n=e.deps;n;n=n.nextDep)n.version=-1,n.prevActiveLink=n.dep.activeLink,n.dep.activeLink=n}function pl(e){let n,t=e.depsTail,r=t;for(;r;){const o=r.prevDep;r.version===-1?(r===t&&(t=o),Ki(r),bu(r)):n=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=o}e.deps=n,e.depsTail=t}function pi(e){for(let n=e.deps;n;n=n.nextDep)if(n.dep.version!==n.version||n.dep.computed&&(hl(n.dep.computed)||n.dep.version!==n.version))return!0;return!!e._dirty}function hl(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Ar)||(e.globalVersion=Ar,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!pi(e))))return;e.flags|=2;const n=e.dep,t=we,r=yn;we=e,yn=!0;try{fl(e);const o=e.fn(e._value);(n.version===0||at(o,e._value))&&(e.flags|=128,e._value=o,n.version++)}catch(o){throw n.version++,o}finally{we=t,yn=r,pl(e),e.flags&=-3}}function Ki(e,n=!1){const{dep:t,prevSub:r,nextSub:o}=e;if(r&&(r.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=r,e.nextSub=void 0),t.subs===e&&(t.subs=r,!r&&t.computed)){t.computed.flags&=-5;for(let i=t.computed.deps;i;i=i.nextDep)Ki(i,!0)}!n&&!--t.sc&&t.map&&t.map.delete(t.key)}function bu(e){const{prevDep:n,nextDep:t}=e;n&&(n.nextDep=t,e.prevDep=void 0),t&&(t.prevDep=n,e.nextDep=void 0)}let yn=!0;const ml=[];function Wn(){ml.push(yn),yn=!1}function Vn(){const e=ml.pop();yn=e===void 0?!0:e}function Aa(e){const{cleanup:n}=e;if(e.cleanup=void 0,n){const t=we;we=void 0;try{n()}finally{we=t}}}let Ar=0;class xu{constructor(n,t){this.sub=n,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ji{constructor(n){this.computed=n,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(n){if(!we||!yn||we===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==we)t=this.activeLink=new xu(we,this),we.deps?(t.prevDep=we.depsTail,we.depsTail.nextDep=t,we.depsTail=t):we.deps=we.depsTail=t,gl(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const r=t.nextDep;r.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=r),t.prevDep=we.depsTail,t.nextDep=void 0,we.depsTail.nextDep=t,we.depsTail=t,we.deps===t&&(we.deps=r)}return t}trigger(n){this.version++,Ar++,this.notify(n)}notify(n){Yi();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{qi()}}}function gl(e){if(e.dep.sc++,e.sub.flags&4){const n=e.dep.computed;if(n&&!e.dep.subs){n.flags|=20;for(let r=n.deps;r;r=r.nextDep)gl(r)}const t=e.dep.subs;t!==e&&(e.prevSub=t,t&&(t.nextSub=e)),e.dep.subs=e}}const lo=new WeakMap,bt=Symbol(""),hi=Symbol(""),Pr=Symbol("");function sn(e,n,t){if(yn&&we){let r=lo.get(e);r||lo.set(e,r=new Map);let o=r.get(t);o||(r.set(t,o=new Ji),o.map=r,o.key=t),o.track()}}function Un(e,n,t,r,o,i){const a=lo.get(e);if(!a){Ar++;return}const s=l=>{l&&l.trigger()};if(Yi(),n==="clear")a.forEach(s);else{const l=ge(e),c=l&&Eo(t);if(l&&t==="length"){const d=Number(r);a.forEach((u,m)=>{(m==="length"||m===Pr||!En(m)&&m>=d)&&s(u)})}else switch((t!==void 0||a.has(void 0))&&s(a.get(t)),c&&s(a.get(Pr)),n){case"add":l?c&&s(a.get("length")):(s(a.get(bt)),kt(e)&&s(a.get(hi)));break;case"delete":l||(s(a.get(bt)),kt(e)&&s(a.get(hi)));break;case"set":kt(e)&&s(a.get(bt));break}}qi()}function _u(e,n){const t=lo.get(e);return t&&t.get(n)}function wt(e){const n=_e(e);return n===e?n:(sn(n,"iterate",Pr),Sn(e)?n:n.map(An))}function Ro(e){return sn(e=_e(e),"iterate",Pr),e}function nt(e,n){return Gn(e)?$t(xt(e)?An(n):n):An(n)}const yu={__proto__:null,[Symbol.iterator](){return Go(this,Symbol.iterator,e=>nt(this,e))},concat(...e){return wt(this).concat(...e.map(n=>ge(n)?wt(n):n))},entries(){return Go(this,"entries",e=>(e[1]=nt(this,e[1]),e))},every(e,n){return Fn(this,"every",e,n,void 0,arguments)},filter(e,n){return Fn(this,"filter",e,n,t=>t.map(r=>nt(this,r)),arguments)},find(e,n){return Fn(this,"find",e,n,t=>nt(this,t),arguments)},findIndex(e,n){return Fn(this,"findIndex",e,n,void 0,arguments)},findLast(e,n){return Fn(this,"findLast",e,n,t=>nt(this,t),arguments)},findLastIndex(e,n){return Fn(this,"findLastIndex",e,n,void 0,arguments)},forEach(e,n){return Fn(this,"forEach",e,n,void 0,arguments)},includes(...e){return Yo(this,"includes",e)},indexOf(...e){return Yo(this,"indexOf",e)},join(e){return wt(this).join(e)},lastIndexOf(...e){return Yo(this,"lastIndexOf",e)},map(e,n){return Fn(this,"map",e,n,void 0,arguments)},pop(){return ir(this,"pop")},push(...e){return ir(this,"push",e)},reduce(e,...n){return Pa(this,"reduce",e,n)},reduceRight(e,...n){return Pa(this,"reduceRight",e,n)},shift(){return ir(this,"shift")},some(e,n){return Fn(this,"some",e,n,void 0,arguments)},splice(...e){return ir(this,"splice",e)},toReversed(){return wt(this).toReversed()},toSorted(e){return wt(this).toSorted(e)},toSpliced(...e){return wt(this).toSpliced(...e)},unshift(...e){return ir(this,"unshift",e)},values(){return Go(this,"values",e=>nt(this,e))}};function Go(e,n,t){const r=Ro(e),o=r[n]();return r!==e&&!Sn(e)&&(o._next=o.next,o.next=()=>{const i=o._next();return i.done||(i.value=t(i.value)),i}),o}const Eu=Array.prototype;function Fn(e,n,t,r,o,i){const a=Ro(e),s=a!==e&&!Sn(e),l=a[n];if(l!==Eu[n]){const u=l.apply(e,i);return s?An(u):u}let c=t;a!==e&&(s?c=function(u,m){return t.call(this,nt(e,u),m,e)}:t.length>2&&(c=function(u,m){return t.call(this,u,m,e)}));const d=l.call(a,c,r);return s&&o?o(d):d}function Pa(e,n,t,r){const o=Ro(e);let i=t;return o!==e&&(Sn(e)?t.length>3&&(i=function(a,s,l){return t.call(this,a,s,l,e)}):i=function(a,s,l){return t.call(this,a,nt(e,s),l,e)}),o[n](i,...r)}function Yo(e,n,t){const r=_e(e);sn(r,"iterate",Pr);const o=r[n](...t);return(o===-1||o===!1)&&Io(t[0])?(t[0]=_e(t[0]),r[n](...t)):o}function ir(e,n,t=[]){Wn(),Yi();const r=_e(e)[n].apply(e,t);return qi(),Vn(),r}const Au=$i("__proto__,__v_isRef,__isVue"),Cl=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(En));function Pu(e){En(e)||(e=String(e));const n=_e(this);return sn(n,"has",e),n.hasOwnProperty(e)}class Sl{constructor(n=!1,t=!1){this._isReadonly=n,this._isShallow=t}get(n,t,r){if(t==="__v_skip")return n.__v_skip;const o=this._isReadonly,i=this._isShallow;if(t==="__v_isReactive")return!o;if(t==="__v_isReadonly")return o;if(t==="__v_isShallow")return i;if(t==="__v_raw")return r===(o?i?ku:_l:i?xl:bl).get(n)||Object.getPrototypeOf(n)===Object.getPrototypeOf(r)?n:void 0;const a=ge(n);if(!o){let l;if(a&&(l=yu[t]))return l;if(t==="hasOwnProperty")return Pu}const s=Reflect.get(n,t,Ge(n)?n:r);if((En(t)?Cl.has(t):Au(t))||(o||sn(n,"get",t),i))return s;if(Ge(s)){const l=a&&Eo(t)?s:s.value;return o&&ye(l)?Ut(l):l}return ye(s)?o?Ut(s):Lr(s):s}}class vl extends Sl{constructor(n=!1){super(!1,n)}set(n,t,r,o){let i=n[t];const a=ge(n)&&Eo(t);if(!this._isShallow){const c=Gn(i);if(!Sn(r)&&!Gn(r)&&(i=_e(i),r=_e(r)),!a&&Ge(i)&&!Ge(r))return c||(i.value=r),!0}const s=a?Number(t)<n.length:Ae(n,t),l=Reflect.set(n,t,r,Ge(n)?n:o);return n===_e(o)&&(s?at(r,i)&&Un(n,"set",t,r):Un(n,"add",t,r)),l}deleteProperty(n,t){const r=Ae(n,t);n[t];const o=Reflect.deleteProperty(n,t);return o&&r&&Un(n,"delete",t,void 0),o}has(n,t){const r=Reflect.has(n,t);return(!En(t)||!Cl.has(t))&&sn(n,"has",t),r}ownKeys(n){return sn(n,"iterate",ge(n)?"length":bt),Reflect.ownKeys(n)}}class Tu extends Sl{constructor(n=!1){super(!0,n)}set(n,t){return!0}deleteProperty(n,t){return!0}}const Ru=new vl,Iu=new Tu,wu=new vl(!0);const mi=e=>e,qr=e=>Reflect.getPrototypeOf(e);function Ou(e,n,t){return function(...r){const o=this.__v_raw,i=_e(o),a=kt(i),s=e==="entries"||e===Symbol.iterator&&a,l=e==="keys"&&a,c=o[e](...r),d=t?mi:n?$t:An;return!n&&sn(i,"iterate",l?hi:bt),je(Object.create(c),{next(){const{value:u,done:m}=c.next();return m?{value:u,done:m}:{value:s?[d(u[0]),d(u[1])]:d(u),done:m}}})}}function Kr(e){return function(...n){return e==="delete"?!1:e==="clear"?void 0:this}}function Du(e,n){const t={get(o){const i=this.__v_raw,a=_e(i),s=_e(o);e||(at(o,s)&&sn(a,"get",o),sn(a,"get",s));const{has:l}=qr(a),c=n?mi:e?$t:An;if(l.call(a,o))return c(i.get(o));if(l.call(a,s))return c(i.get(s));i!==a&&i.get(o)},get size(){const o=this.__v_raw;return!e&&sn(_e(o),"iterate",bt),o.size},has(o){const i=this.__v_raw,a=_e(i),s=_e(o);return e||(at(o,s)&&sn(a,"has",o),sn(a,"has",s)),o===s?i.has(o):i.has(o)||i.has(s)},forEach(o,i){const a=this,s=a.__v_raw,l=_e(s),c=n?mi:e?$t:An;return!e&&sn(l,"iterate",bt),s.forEach((d,u)=>o.call(i,c(d),c(u),a))}};return je(t,e?{add:Kr("add"),set:Kr("set"),delete:Kr("delete"),clear:Kr("clear")}:{add(o){!n&&!Sn(o)&&!Gn(o)&&(o=_e(o));const i=_e(this);return qr(i).has.call(i,o)||(i.add(o),Un(i,"add",o,o)),this},set(o,i){!n&&!Sn(i)&&!Gn(i)&&(i=_e(i));const a=_e(this),{has:s,get:l}=qr(a);let c=s.call(a,o);c||(o=_e(o),c=s.call(a,o));const d=l.call(a,o);return a.set(o,i),c?at(i,d)&&Un(a,"set",o,i):Un(a,"add",o,i),this},delete(o){const i=_e(this),{has:a,get:s}=qr(i);let l=a.call(i,o);l||(o=_e(o),l=a.call(i,o)),s&&s.call(i,o);const c=i.delete(o);return l&&Un(i,"delete",o,void 0),c},clear(){const o=_e(this),i=o.size!==0,a=o.clear();return i&&Un(o,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{t[o]=Ou(o,e,n)}),t}function Qi(e,n){const t=Du(e,n);return(r,o,i)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?r:Reflect.get(Ae(t,o)&&o in r?t:r,o,i)}const Nu={get:Qi(!1,!1)},Mu={get:Qi(!1,!0)},Lu={get:Qi(!0,!1)};const bl=new WeakMap,xl=new WeakMap,_l=new WeakMap,ku=new WeakMap;function Fu(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Bu(e){return e.__v_skip||!Object.isExtensible(e)?0:Fu(su(e))}function Lr(e){return Gn(e)?e:Xi(e,!1,Ru,Nu,bl)}function yl(e){return Xi(e,!1,wu,Mu,xl)}function Ut(e){return Xi(e,!0,Iu,Lu,_l)}function Xi(e,n,t,r,o){if(!ye(e)||e.__v_raw&&!(n&&e.__v_isReactive))return e;const i=Bu(e);if(i===0)return e;const a=o.get(e);if(a)return a;const s=new Proxy(e,i===2?r:t);return o.set(e,s),s}function xt(e){return Gn(e)?xt(e.__v_raw):!!(e&&e.__v_isReactive)}function Gn(e){return!!(e&&e.__v_isReadonly)}function Sn(e){return!!(e&&e.__v_isShallow)}function Io(e){return e?!!e.__v_raw:!1}function _e(e){const n=e&&e.__v_raw;return n?_e(n):e}function gi(e){return!Ae(e,"__v_skip")&&Object.isExtensible(e)&&il(e,"__v_skip",!0),e}const An=e=>ye(e)?Lr(e):e,$t=e=>ye(e)?Ut(e):e;function Ge(e){return e?e.__v_isRef===!0:!1}function De(e){return Al(e,!1)}function El(e){return Al(e,!0)}function Al(e,n){return Ge(e)?e:new Hu(e,n)}class Hu{constructor(n,t){this.dep=new Ji,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?n:_e(n),this._value=t?n:An(n),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(n){const t=this._rawValue,r=this.__v_isShallow||Sn(n)||Gn(n);n=r?n:_e(n),at(n,t)&&(this._rawValue=n,this._value=r?n:An(n),this.dep.trigger())}}function Qe(e){return Ge(e)?e.value:e}const zu={get:(e,n,t)=>n==="__v_raw"?e:Qe(Reflect.get(e,n,t)),set:(e,n,t,r)=>{const o=e[n];return Ge(o)&&!Ge(t)?(o.value=t,!0):Reflect.set(e,n,t,r)}};function Pl(e){return xt(e)?e:new Proxy(e,zu)}class Uu{constructor(n,t,r){this._object=n,this._key=t,this._defaultValue=r,this.__v_isRef=!0,this._value=void 0,this._raw=_e(n);let o=!0,i=n;if(!ge(n)||!Eo(String(t)))do o=!Io(i)||Sn(i);while(o&&(i=i.__v_raw));this._shallow=o}get value(){let n=this._object[this._key];return this._shallow&&(n=Qe(n)),this._value=n===void 0?this._defaultValue:n}set value(n){if(this._shallow&&Ge(this._raw[this._key])){const t=this._object[this._key];if(Ge(t)){t.value=n;return}}this._object[this._key]=n}get dep(){return _u(this._raw,this._key)}}class $u{constructor(n){this._getter=n,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function kr(e,n,t){return Ge(e)?e:Ce(e)?new $u(e):ye(e)&&arguments.length>1?ju(e,n,t):De(e)}function ju(e,n,t){return new Uu(e,n,t)}class Wu{constructor(n,t,r){this.fn=n,this.setter=t,this._value=void 0,this.dep=new Ji(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ar-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&we!==this)return ul(this,!0),!0}get value(){const n=this.dep.track();return hl(this),n&&(n.version=this.dep.version),this._value}set value(n){this.setter&&this.setter(n)}}function Vu(e,n,t=!1){let r,o;return Ce(e)?r=e:(r=e.get,o=e.set),new Wu(r,o,t)}const Jr={},co=new WeakMap;let mt;function Gu(e,n=!1,t=mt){if(t){let r=co.get(t);r||co.set(t,r=[]),r.push(e)}}function Yu(e,n,t=Ie){const{immediate:r,deep:o,once:i,scheduler:a,augmentJob:s,call:l}=t,c=A=>o?A:Sn(A)||o===!1||o===0?$n(A,1):$n(A);let d,u,m,p,g=!1,h=!1;if(Ge(e)?(u=()=>e.value,g=Sn(e)):xt(e)?(u=()=>c(e),g=!0):ge(e)?(h=!0,g=e.some(A=>xt(A)||Sn(A)),u=()=>e.map(A=>{if(Ge(A))return A.value;if(xt(A))return c(A);if(Ce(A))return l?l(A,2):A()})):Ce(e)?n?u=l?()=>l(e,2):e:u=()=>{if(m){Wn();try{m()}finally{Vn()}}const A=mt;mt=d;try{return l?l(e,3,[p]):e(p)}finally{mt=A}}:u=Mn,n&&o){const A=u,P=o===!0?1/0:o;u=()=>$n(A(),P)}const S=vu(),C=()=>{d.stop(),S&&S.active&&Wi(S.effects,d)};if(i&&n){const A=n;n=(...P)=>{A(...P),C()}}let b=h?new Array(e.length).fill(Jr):Jr;const y=A=>{if(!(!(d.flags&1)||!d.dirty&&!A))if(n){const P=d.run();if(o||g||(h?P.some((N,F)=>at(N,b[F])):at(P,b))){m&&m();const N=mt;mt=d;try{const F=[P,b===Jr?void 0:h&&b[0]===Jr?[]:b,p];b=P,l?l(n,3,F):n(...F)}finally{mt=N}}}else d.run()};return s&&s(y),d=new cl(u),d.scheduler=a?()=>a(y,!1):y,p=A=>Gu(A,!1,d),m=d.onStop=()=>{const A=co.get(d);if(A){if(l)l(A,4);else for(const P of A)P();co.delete(d)}},n?r?y(!0):b=d.run():a?a(y.bind(null,!0),!0):d.run(),C.pause=d.pause.bind(d),C.resume=d.resume.bind(d),C.stop=C,C}function $n(e,n=1/0,t){if(n<=0||!ye(e)||e.__v_skip||(t=t||new Map,(t.get(e)||0)>=n))return e;if(t.set(e,n),n--,Ge(e))$n(e.value,n,t);else if(ge(e))for(let r=0;r<e.length;r++)$n(e[r],n,t);else if(nl(e)||kt(e))e.forEach(r=>{$n(r,n,t)});else if(ol(e)){for(const r in e)$n(e[r],n,t);for(const r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&$n(e[r],n,t)}return e}/**
* @vue/runtime-core v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Fr(e,n,t,r){try{return r?e(...r):e()}catch(o){Br(o,n,t)}}function Pn(e,n,t,r){if(Ce(e)){const o=Fr(e,n,t,r);return o&&tl(o)&&o.catch(i=>{Br(i,n,t)}),o}if(ge(e)){const o=[];for(let i=0;i<e.length;i++)o.push(Pn(e[i],n,t,r));return o}}function Br(e,n,t,r=!0){const o=n?n.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:a}=n&&n.appContext.config||Ie;if(n){let s=n.parent;const l=n.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;s;){const d=s.ec;if(d){for(let u=0;u<d.length;u++)if(d[u](e,l,c)===!1)return}s=s.parent}if(i){Wn(),Fr(i,null,10,[e,l,c]),Vn();return}}qu(e,t,o,r,a)}function qu(e,n,t,r=!0,o=!1){if(o)throw e;console.error(e)}const fn=[];let On=-1;const Ft=[];let tt=null,Ot=0;const Tl=Promise.resolve();let uo=null;function Zi(e){const n=uo||Tl;return e?n.then(this?e.bind(this):e):n}function Ku(e){let n=On+1,t=fn.length;for(;n<t;){const r=n+t>>>1,o=fn[r],i=Tr(o);i<e||i===e&&o.flags&2?n=r+1:t=r}return n}function ea(e){if(!(e.flags&1)){const n=Tr(e),t=fn[fn.length-1];!t||!(e.flags&2)&&n>=Tr(t)?fn.push(e):fn.splice(Ku(n),0,e),e.flags|=1,Rl()}}function Rl(){uo||(uo=Tl.then(wl))}function Ju(e){ge(e)?Ft.push(...e):tt&&e.id===-1?tt.splice(Ot+1,0,e):e.flags&1||(Ft.push(e),e.flags|=1),Rl()}function Ta(e,n,t=On+1){for(;t<fn.length;t++){const r=fn[t];if(r&&r.flags&2){if(e&&r.id!==e.uid)continue;fn.splice(t,1),t--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function Il(e){if(Ft.length){const n=[...new Set(Ft)].sort((t,r)=>Tr(t)-Tr(r));if(Ft.length=0,tt){tt.push(...n);return}for(tt=n,Ot=0;Ot<tt.length;Ot++){const t=tt[Ot];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}tt=null,Ot=0}}const Tr=e=>e.id==null?e.flags&2?-1:1/0:e.id;function wl(e){try{for(On=0;On<fn.length;On++){const n=fn[On];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),Fr(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;On<fn.length;On++){const n=fn[On];n&&(n.flags&=-2)}On=-1,fn.length=0,Il(),uo=null,(fn.length||Ft.length)&&wl()}}let tn=null,Ol=null;function fo(e){const n=tn;return tn=e,Ol=e&&e.type.__scopeId||null,n}function Bt(e,n=tn,t){if(!n||e._n)return e;const r=(...o)=>{r._d&&mo(-1);const i=fo(n);let a;try{a=e(...o)}finally{fo(i),r._d&&mo(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function Dl(e,n){if(tn===null)return e;const t=Mo(tn),r=e.dirs||(e.dirs=[]);for(let o=0;o<n.length;o++){let[i,a,s,l=Ie]=n[o];i&&(Ce(i)&&(i={mounted:i,updated:i}),i.deep&&$n(a),r.push({dir:i,instance:t,value:a,oldValue:void 0,arg:s,modifiers:l}))}return e}function ft(e,n,t,r){const o=e.dirs,i=n&&n.dirs;for(let a=0;a<o.length;a++){const s=o[a];i&&(s.oldValue=i[a].value);let l=s.dir[r];l&&(Wn(),Pn(l,t,8,[e.el,s,e,n]),Vn())}}function st(e,n){if(nn){let t=nn.provides;const r=nn.parent&&nn.parent.provides;r===t&&(t=nn.provides=Object.create(r)),t[e]=n}}function Ye(e,n,t=!1){const r=da();if(r||zt){let o=zt?zt._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return t&&Ce(n)?n.call(r&&r.proxy):n}}const Qu=Symbol.for("v-scx"),Xu=()=>Ye(Qu);function na(e,n){return ta(e,null,n)}function _t(e,n,t){return ta(e,n,t)}function ta(e,n,t=Ie){const{immediate:r,deep:o,flush:i,once:a}=t,s=je({},t),l=n&&r||!n&&i!=="post";let c;if(Vt){if(i==="sync"){const p=Xu();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=Mn,p.resume=Mn,p.pause=Mn,p}}const d=nn;s.call=(p,g,h)=>Pn(p,d,g,h);let u=!1;i==="post"?s.scheduler=p=>{an(p,d&&d.suspense)}:i!=="sync"&&(u=!0,s.scheduler=(p,g)=>{g?p():ea(p)}),s.augmentJob=p=>{n&&(p.flags|=4),u&&(p.flags|=2,d&&(p.id=d.uid,p.i=d))};const m=Yu(e,n,s);return Vt&&(c?c.push(m):l&&m()),m}function Zu(e,n,t){const r=this.proxy,o=Le(e)?e.includes(".")?Nl(r,e):()=>r[e]:e.bind(r,r);let i;Ce(n)?i=n:(i=n.handler,t=n);const a=zr(this),s=ta(o,i.bind(r),t);return a(),s}function Nl(e,n){const t=n.split(".");return()=>{let r=e;for(let o=0;o<t.length&&r;o++)r=r[t[o]];return r}}const Ml=Symbol("_vte"),Ll=e=>e.__isTeleport,Cr=e=>e&&(e.disabled||e.disabled===""),Ra=e=>e&&(e.defer||e.defer===""),Ia=e=>typeof SVGElement<"u"&&e instanceof SVGElement,wa=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Ci=(e,n)=>{const t=e&&e.to;return Le(t)?n?n(t):null:t},kl={name:"Teleport",__isTeleport:!0,process(e,n,t,r,o,i,a,s,l,c){const{mc:d,pc:u,pbc:m,o:{insert:p,querySelector:g,createText:h,createComment:S}}=c,C=Cr(n.props);let{shapeFlag:b,children:y,dynamicChildren:A}=n;if(e==null){const P=n.el=h(""),N=n.anchor=h("");p(P,t,r),p(N,t,r);const F=(D,j)=>{b&16&&d(y,D,j,o,i,a,s,l)},U=()=>{const D=n.target=Ci(n.props,g),j=Si(D,n,h,p);D&&(a!=="svg"&&Ia(D)?a="svg":a!=="mathml"&&wa(D)&&(a="mathml"),o&&o.isCE&&(o.ce._teleportTargets||(o.ce._teleportTargets=new Set)).add(D),C||(F(D,j),ro(n,!1)))};C&&(F(t,N),ro(n,!0)),Ra(n.props)?(n.el.__isMounted=!1,an(()=>{U(),delete n.el.__isMounted},i)):U()}else{if(Ra(n.props)&&e.el.__isMounted===!1){an(()=>{kl.process(e,n,t,r,o,i,a,s,l,c)},i);return}n.el=e.el,n.targetStart=e.targetStart;const P=n.anchor=e.anchor,N=n.target=e.target,F=n.targetAnchor=e.targetAnchor,U=Cr(e.props),D=U?t:N,j=U?P:F;if(a==="svg"||Ia(N)?a="svg":(a==="mathml"||wa(N))&&(a="mathml"),A?(m(e.dynamicChildren,A,D,o,i,a,s),la(e,n,!0)):l||u(e,n,D,j,o,i,a,s,!1),C)U?n.props&&e.props&&n.props.to!==e.props.to&&(n.props.to=e.props.to):Qr(n,t,P,c,1);else if((n.props&&n.props.to)!==(e.props&&e.props.to)){const X=n.target=Ci(n.props,g);X&&Qr(n,X,null,c,0)}else U&&Qr(n,N,F,c,1);ro(n,C)}},remove(e,n,t,{um:r,o:{remove:o}},i){const{shapeFlag:a,children:s,anchor:l,targetStart:c,targetAnchor:d,target:u,props:m}=e;if(u&&(o(c),o(d)),i&&o(l),a&16){const p=i||!Cr(m);for(let g=0;g<s.length;g++){const h=s[g];r(h,n,t,p,!!h.dynamicChildren)}}},move:Qr,hydrate:ef};function Qr(e,n,t,{o:{insert:r},m:o},i=2){i===0&&r(e.targetAnchor,n,t);const{el:a,anchor:s,shapeFlag:l,children:c,props:d}=e,u=i===2;if(u&&r(a,n,t),(!u||Cr(d))&&l&16)for(let m=0;m<c.length;m++)o(c[m],n,t,2);u&&r(s,n,t)}function ef(e,n,t,r,o,i,{o:{nextSibling:a,parentNode:s,querySelector:l,insert:c,createText:d}},u){function m(S,C){let b=C;for(;b;){if(b&&b.nodeType===8){if(b.data==="teleport start anchor")n.targetStart=b;else if(b.data==="teleport anchor"){n.targetAnchor=b,S._lpa=n.targetAnchor&&a(n.targetAnchor);break}}b=a(b)}}function p(S,C){C.anchor=u(a(S),C,s(S),t,r,o,i)}const g=n.target=Ci(n.props,l),h=Cr(n.props);if(g){const S=g._lpa||g.firstChild;n.shapeFlag&16&&(h?(p(e,n),m(g,S),n.targetAnchor||Si(g,n,d,c,s(e)===g?e:null)):(n.anchor=a(e),m(g,S),n.targetAnchor||Si(g,n,d,c),u(S&&a(S),n,g,t,r,o,i))),ro(n,h)}else h&&n.shapeFlag&16&&(p(e,n),n.targetStart=e,n.targetAnchor=a(e));return n.anchor&&a(n.anchor)}const nf=kl;function ro(e,n){const t=e.ctx;if(t&&t.ut){let r,o;for(n?(r=e.el,o=e.anchor):(r=e.targetStart,o=e.targetAnchor);r&&r!==o;)r.nodeType===1&&r.setAttribute("data-v-owner",t.uid),r=r.nextSibling;t.ut()}}function Si(e,n,t,r,o=null){const i=n.targetStart=t(""),a=n.targetAnchor=t("");return i[Ml]=a,e&&(r(i,e,o),r(a,e,o)),a}const Dn=Symbol("_leaveCb"),ar=Symbol("_enterCb");function Fl(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Jt(()=>{e.isMounted=!0}),ia(()=>{e.isUnmounting=!0}),e}const bn=[Function,Array],Bl={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:bn,onEnter:bn,onAfterEnter:bn,onEnterCancelled:bn,onBeforeLeave:bn,onLeave:bn,onAfterLeave:bn,onLeaveCancelled:bn,onBeforeAppear:bn,onAppear:bn,onAfterAppear:bn,onAppearCancelled:bn},Hl=e=>{const n=e.subTree;return n.component?Hl(n.component):n},tf={name:"BaseTransition",props:Bl,setup(e,{slots:n}){const t=da(),r=Fl();return()=>{const o=n.default&&ra(n.default(),!0);if(!o||!o.length)return;const i=zl(o),a=_e(e),{mode:s}=a;if(r.isLeaving)return qo(i);const l=Oa(i);if(!l)return qo(i);let c=Rr(l,a,r,t,u=>c=u);l.type!==en&&Et(l,c);let d=t.subTree&&Oa(t.subTree);if(d&&d.type!==en&&!gt(d,l)&&Hl(t).type!==en){let u=Rr(d,a,r,t);if(Et(d,u),s==="out-in"&&l.type!==en)return r.isLeaving=!0,u.afterLeave=()=>{r.isLeaving=!1,t.job.flags&8||t.update(),delete u.afterLeave,d=void 0},qo(i);s==="in-out"&&l.type!==en?u.delayLeave=(m,p,g)=>{const h=Ul(r,d);h[String(d.key)]=d,m[Dn]=()=>{p(),m[Dn]=void 0,delete c.delayedLeave,d=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,d=void 0}}:d=void 0}else d&&(d=void 0);return i}}};function zl(e){let n=e[0];if(e.length>1){for(const t of e)if(t.type!==en){n=t;break}}return n}const rf=tf;function Ul(e,n){const{leavingVNodes:t}=e;let r=t.get(n.type);return r||(r=Object.create(null),t.set(n.type,r)),r}function Rr(e,n,t,r,o){const{appear:i,mode:a,persisted:s=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:d,onEnterCancelled:u,onBeforeLeave:m,onLeave:p,onAfterLeave:g,onLeaveCancelled:h,onBeforeAppear:S,onAppear:C,onAfterAppear:b,onAppearCancelled:y}=n,A=String(e.key),P=Ul(t,e),N=(D,j)=>{D&&Pn(D,r,9,j)},F=(D,j)=>{const X=j[1];N(D,j),ge(D)?D.every(E=>E.length<=1)&&X():D.length<=1&&X()},U={mode:a,persisted:s,beforeEnter(D){let j=l;if(!t.isMounted)if(i)j=S||l;else return;D[Dn]&&D[Dn](!0);const X=P[A];X&&gt(e,X)&&X.el[Dn]&&X.el[Dn](),N(j,[D])},enter(D){let j=c,X=d,E=u;if(!t.isMounted)if(i)j=C||c,X=b||d,E=y||u;else return;let B=!1;D[ar]=W=>{B||(B=!0,W?N(E,[D]):N(X,[D]),U.delayedLeave&&U.delayedLeave(),D[ar]=void 0)};const v=D[ar].bind(null,!1);j?F(j,[D,v]):v()},leave(D,j){const X=String(e.key);if(D[ar]&&D[ar](!0),t.isUnmounting)return j();N(m,[D]);let E=!1;D[Dn]=v=>{E||(E=!0,j(),v?N(h,[D]):N(g,[D]),D[Dn]=void 0,P[X]===e&&delete P[X])};const B=D[Dn].bind(null,!1);P[X]=e,p?F(p,[D,B]):B()},clone(D){const j=Rr(D,n,t,r,o);return o&&o(j),j}};return U}function qo(e){if(Hr(e))return e=lt(e),e.children=null,e}function Oa(e){if(!Hr(e))return Ll(e.type)&&e.children?zl(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:n,children:t}=e;if(t){if(n&16)return t[0];if(n&32&&Ce(t.default))return t.default()}}function Et(e,n){e.shapeFlag&6&&e.component?(e.transition=n,Et(e.component.subTree,n)):e.shapeFlag&128?(e.ssContent.transition=n.clone(e.ssContent),e.ssFallback.transition=n.clone(e.ssFallback)):e.transition=n}function ra(e,n=!1,t){let r=[],o=0;for(let i=0;i<e.length;i++){let a=e[i];const s=t==null?a.key:String(t)+String(a.key!=null?a.key:i);a.type===Ve?(a.patchFlag&128&&o++,r=r.concat(ra(a.children,n,s))):(n||a.type!==en)&&r.push(s!=null?lt(a,{key:s}):a)}if(o>1)for(let i=0;i<r.length;i++)r[i].patchFlag=-2;return r}function qe(e,n){return Ce(e)?je({name:e.name},n,{setup:e}):e}function oa(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Da(e,n){let t;return!!((t=Object.getOwnPropertyDescriptor(e,n))&&!t.configurable)}const po=new WeakMap;function Sr(e,n,t,r,o=!1){if(ge(e)){e.forEach((h,S)=>Sr(h,n&&(ge(n)?n[S]:n),t,r,o));return}if(Ht(r)&&!o){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Sr(e,n,t,r.component.subTree);return}const i=r.shapeFlag&4?Mo(r.component):r.el,a=o?null:i,{i:s,r:l}=e,c=n&&n.r,d=s.refs===Ie?s.refs={}:s.refs,u=s.setupState,m=_e(u),p=u===Ie?el:h=>Da(d,h)?!1:Ae(m,h),g=(h,S)=>!(S&&Da(d,S));if(c!=null&&c!==l){if(Na(n),Le(c))d[c]=null,p(c)&&(u[c]=null);else if(Ge(c)){const h=n;g(c,h.k)&&(c.value=null),h.k&&(d[h.k]=null)}}if(Ce(l))Fr(l,s,12,[a,d]);else{const h=Le(l),S=Ge(l);if(h||S){const C=()=>{if(e.f){const b=h?p(l)?u[l]:d[l]:g()||!e.k?l.value:d[e.k];if(o)ge(b)&&Wi(b,i);else if(ge(b))b.includes(i)||b.push(i);else if(h)d[l]=[i],p(l)&&(u[l]=d[l]);else{const y=[i];g(l,e.k)&&(l.value=y),e.k&&(d[e.k]=y)}}else h?(d[l]=a,p(l)&&(u[l]=a)):S&&(g(l,e.k)&&(l.value=a),e.k&&(d[e.k]=a))};if(a){const b=()=>{C(),po.delete(e)};b.id=-1,po.set(e,b),an(b,t)}else Na(e),C()}}}function Na(e){const n=po.get(e);n&&(n.flags|=8,po.delete(e))}const Ma=e=>e.nodeType===8;To().requestIdleCallback;To().cancelIdleCallback;function of(e,n){if(Ma(e)&&e.data==="["){let t=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(n(r)===!1)break}else if(Ma(r))if(r.data==="]"){if(--t===0)break}else r.data==="["&&t++;r=r.nextSibling}}else n(e)}const Ht=e=>!!e.type.__asyncLoader;function ke(e){Ce(e)&&(e={loader:e});const{loader:n,loadingComponent:t,errorComponent:r,delay:o=200,hydrate:i,timeout:a,suspensible:s=!0,onError:l}=e;let c=null,d,u=0;const m=()=>(u++,c=null,p()),p=()=>{let g;return c||(g=c=n().catch(h=>{if(h=h instanceof Error?h:new Error(String(h)),l)return new Promise((S,C)=>{l(h,()=>S(m()),()=>C(h),u+1)});throw h}).then(h=>g!==c&&c?c:(h&&(h.__esModule||h[Symbol.toStringTag]==="Module")&&(h=h.default),d=h,h)))};return qe({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(g,h,S){let C=!1;(h.bu||(h.bu=[])).push(()=>C=!0);const b=()=>{C||S()},y=i?()=>{const A=i(b,P=>of(g,P));A&&(h.bum||(h.bum=[])).push(A)}:b;d?y():p().then(()=>!h.isUnmounted&&y())},get __asyncResolved(){return d},setup(){const g=nn;if(oa(g),d)return()=>Xr(d,g);const h=y=>{c=null,Br(y,g,13,!r)};if(s&&g.suspense||Vt)return p().then(y=>()=>Xr(y,g)).catch(y=>(h(y),()=>r?Me(r,{error:y}):null));const S=De(!1),C=De(),b=De(!!o);return o&&setTimeout(()=>{b.value=!1},o),a!=null&&setTimeout(()=>{if(!S.value&&!C.value){const y=new Error(`Async component timed out after ${a}ms.`);h(y),C.value=y}},a),p().then(()=>{S.value=!0,g.parent&&Hr(g.parent.vnode)&&g.parent.update()}).catch(y=>{h(y),C.value=y}),()=>{if(S.value&&d)return Xr(d,g);if(C.value&&r)return Me(r,{error:C.value});if(t&&!b.value)return Xr(t,g)}}})}function Xr(e,n){const{ref:t,props:r,children:o,ce:i}=n.vnode,a=Me(e,r,o);return a.ref=t,a.ce=i,delete n.vnode.ce,a}const Hr=e=>e.type.__isKeepAlive;function af(e,n){$l(e,"a",n)}function sf(e,n){$l(e,"da",n)}function $l(e,n,t=nn){const r=e.__wdc||(e.__wdc=()=>{let o=t;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(wo(n,r,t),t){let o=t.parent;for(;o&&o.parent;)Hr(o.parent.vnode)&&lf(r,n,t,o),o=o.parent}}function lf(e,n,t,r){const o=wo(n,e,r,!0);Wl(()=>{Wi(r[n],o)},t)}function wo(e,n,t=nn,r=!1){if(t){const o=t[e]||(t[e]=[]),i=n.__weh||(n.__weh=(...a)=>{Wn();const s=zr(t),l=Pn(n,t,e,a);return s(),Vn(),l});return r?o.unshift(i):o.push(i),i}}const qn=e=>(n,t=nn)=>{(!Vt||e==="sp")&&wo(e,(...r)=>n(...r),t)},Oo=qn("bm"),Jt=qn("m"),cf=qn("bu"),jl=qn("u"),ia=qn("bum"),Wl=qn("um"),df=qn("sp"),uf=qn("rtg"),ff=qn("rtc");function pf(e,n=nn){wo("ec",e,n)}const Vl="components";function hf(e,n){return Yl(Vl,e,!0,n)||e}const Gl=Symbol.for("v-ndc");function mf(e){return Le(e)?Yl(Vl,e,!1)||e:e||Gl}function Yl(e,n,t=!0,r=!1){const o=tn||nn;if(o){const i=o.type;{const s=ep(i,!1);if(s&&(s===n||s===_n(n)||s===Po(_n(n))))return i}const a=La(o[e]||i[e],n)||La(o.appContext[e],n);return!a&&r?i:a}}function La(e,n){return e&&(e[n]||e[_n(n)]||e[Po(_n(n))])}function Ko(e,n,t,r){let o;const i=t,a=ge(e);if(a||Le(e)){const s=a&&xt(e);let l=!1,c=!1;s&&(l=!Sn(e),c=Gn(e),e=Ro(e)),o=new Array(e.length);for(let d=0,u=e.length;d<u;d++)o[d]=n(l?c?$t(An(e[d])):An(e[d]):e[d],d,void 0,i)}else if(typeof e=="number"){o=new Array(e);for(let s=0;s<e;s++)o[s]=n(s+1,s,void 0,i)}else if(ye(e))if(e[Symbol.iterator])o=Array.from(e,(s,l)=>n(s,l,void 0,i));else{const s=Object.keys(e);o=new Array(s.length);for(let l=0,c=s.length;l<c;l++){const d=s[l];o[l]=n(e[d],d,l,i)}}else o=[];return o}function Wx(e,n,t={},r,o){if(tn.ce||tn.parent&&Ht(tn.parent)&&tn.parent.ce){const c=Object.keys(t).length>0;return Ke(),jt(Ve,null,[Me("slot",t,r)],c?-2:64)}let i=e[n];i&&i._c&&(i._d=!1),Ke();const a=i&&ql(i(t)),s=t.key||a&&a.key,l=jt(Ve,{key:(s&&!En(s)?s:`_${n}`)+(!a&&r?"_fb":"")},a||[],a&&e._===1?64:-2);return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),i&&i._c&&(i._d=!0),l}function ql(e){return e.some(n=>Wt(n)?!(n.type===en||n.type===Ve&&!ql(n.children)):!0)?e:null}const vi=e=>e?pc(e)?Mo(e):vi(e.parent):null,vr=je(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>vi(e.parent),$root:e=>vi(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Jl(e),$forceUpdate:e=>e.f||(e.f=()=>{ea(e.update)}),$nextTick:e=>e.n||(e.n=Zi.bind(e.proxy)),$watch:e=>Zu.bind(e)}),Jo=(e,n)=>e!==Ie&&!e.__isScriptSetup&&Ae(e,n),gf={get({_:e},n){if(n==="__v_skip")return!0;const{ctx:t,setupState:r,data:o,props:i,accessCache:a,type:s,appContext:l}=e;if(n[0]!=="$"){const m=a[n];if(m!==void 0)switch(m){case 1:return r[n];case 2:return o[n];case 4:return t[n];case 3:return i[n]}else{if(Jo(r,n))return a[n]=1,r[n];if(o!==Ie&&Ae(o,n))return a[n]=2,o[n];if(Ae(i,n))return a[n]=3,i[n];if(t!==Ie&&Ae(t,n))return a[n]=4,t[n];bi&&(a[n]=0)}}const c=vr[n];let d,u;if(c)return n==="$attrs"&&sn(e.attrs,"get",""),c(e);if((d=s.__cssModules)&&(d=d[n]))return d;if(t!==Ie&&Ae(t,n))return a[n]=4,t[n];if(u=l.config.globalProperties,Ae(u,n))return u[n]},set({_:e},n,t){const{data:r,setupState:o,ctx:i}=e;return Jo(o,n)?(o[n]=t,!0):r!==Ie&&Ae(r,n)?(r[n]=t,!0):Ae(e.props,n)||n[0]==="$"&&n.slice(1)in e?!1:(i[n]=t,!0)},has({_:{data:e,setupState:n,accessCache:t,ctx:r,appContext:o,props:i,type:a}},s){let l;return!!(t[s]||e!==Ie&&s[0]!=="$"&&Ae(e,s)||Jo(n,s)||Ae(i,s)||Ae(r,s)||Ae(vr,s)||Ae(o.config.globalProperties,s)||(l=a.__cssModules)&&l[s])},defineProperty(e,n,t){return t.get!=null?e._.accessCache[n]=0:Ae(t,"value")&&this.set(e,n,t.value,null),Reflect.defineProperty(e,n,t)}};function ka(e){return ge(e)?e.reduce((n,t)=>(n[t]=null,n),{}):e}let bi=!0;function Cf(e){const n=Jl(e),t=e.proxy,r=e.ctx;bi=!1,n.beforeCreate&&Fa(n.beforeCreate,e,"bc");const{data:o,computed:i,methods:a,watch:s,provide:l,inject:c,created:d,beforeMount:u,mounted:m,beforeUpdate:p,updated:g,activated:h,deactivated:S,beforeDestroy:C,beforeUnmount:b,destroyed:y,unmounted:A,render:P,renderTracked:N,renderTriggered:F,errorCaptured:U,serverPrefetch:D,expose:j,inheritAttrs:X,components:E,directives:B,filters:v}=n;if(c&&Sf(c,r,null),a)for(const Y in a){const re=a[Y];Ce(re)&&(r[Y]=re.bind(t))}if(o){const Y=o.call(t,t);ye(Y)&&(e.data=Lr(Y))}if(bi=!0,i)for(const Y in i){const re=i[Y],J=Ce(re)?re.bind(t,t):Ce(re.get)?re.get.bind(t,t):Mn,ue=!Ce(re)&&Ce(re.set)?re.set.bind(t):Mn,$=ve({get:J,set:ue});Object.defineProperty(r,Y,{enumerable:!0,configurable:!0,get:()=>$.value,set:H=>$.value=H})}if(s)for(const Y in s)Kl(s[Y],r,t,Y);if(l){const Y=Ce(l)?l.call(t):l;Reflect.ownKeys(Y).forEach(re=>{st(re,Y[re])})}d&&Fa(d,e,"c");function ae(Y,re){ge(re)?re.forEach(J=>Y(J.bind(t))):re&&Y(re.bind(t))}if(ae(Oo,u),ae(Jt,m),ae(cf,p),ae(jl,g),ae(af,h),ae(sf,S),ae(pf,U),ae(ff,N),ae(uf,F),ae(ia,b),ae(Wl,A),ae(df,D),ge(j))if(j.length){const Y=e.exposed||(e.exposed={});j.forEach(re=>{Object.defineProperty(Y,re,{get:()=>t[re],set:J=>t[re]=J,enumerable:!0})})}else e.exposed||(e.exposed={});P&&e.render===Mn&&(e.render=P),X!=null&&(e.inheritAttrs=X),E&&(e.components=E),B&&(e.directives=B),D&&oa(e)}function Sf(e,n,t=Mn){ge(e)&&(e=xi(e));for(const r in e){const o=e[r];let i;ye(o)?"default"in o?i=Ye(o.from||r,o.default,!0):i=Ye(o.from||r):i=Ye(o),Ge(i)?Object.defineProperty(n,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:a=>i.value=a}):n[r]=i}}function Fa(e,n,t){Pn(ge(e)?e.map(r=>r.bind(n.proxy)):e.bind(n.proxy),n,t)}function Kl(e,n,t,r){let o=r.includes(".")?Nl(t,r):()=>t[r];if(Le(e)){const i=n[e];Ce(i)&&_t(o,i)}else if(Ce(e))_t(o,e.bind(t));else if(ye(e))if(ge(e))e.forEach(i=>Kl(i,n,t,r));else{const i=Ce(e.handler)?e.handler.bind(t):n[e.handler];Ce(i)&&_t(o,i,e)}}function Jl(e){const n=e.type,{mixins:t,extends:r}=n,{mixins:o,optionsCache:i,config:{optionMergeStrategies:a}}=e.appContext,s=i.get(n);let l;return s?l=s:!o.length&&!t&&!r?l=n:(l={},o.length&&o.forEach(c=>ho(l,c,a,!0)),ho(l,n,a)),ye(n)&&i.set(n,l),l}function ho(e,n,t,r=!1){const{mixins:o,extends:i}=n;i&&ho(e,i,t,!0),o&&o.forEach(a=>ho(e,a,t,!0));for(const a in n)if(!(r&&a==="expose")){const s=vf[a]||t&&t[a];e[a]=s?s(e[a],n[a]):n[a]}return e}const vf={data:Ba,props:Ha,emits:Ha,methods:ur,computed:ur,beforeCreate:dn,created:dn,beforeMount:dn,mounted:dn,beforeUpdate:dn,updated:dn,beforeDestroy:dn,beforeUnmount:dn,destroyed:dn,unmounted:dn,activated:dn,deactivated:dn,errorCaptured:dn,serverPrefetch:dn,components:ur,directives:ur,watch:xf,provide:Ba,inject:bf};function Ba(e,n){return n?e?function(){return je(Ce(e)?e.call(this,this):e,Ce(n)?n.call(this,this):n)}:n:e}function bf(e,n){return ur(xi(e),xi(n))}function xi(e){if(ge(e)){const n={};for(let t=0;t<e.length;t++)n[e[t]]=e[t];return n}return e}function dn(e,n){return e?[...new Set([].concat(e,n))]:n}function ur(e,n){return e?je(Object.create(null),e,n):n}function Ha(e,n){return e?ge(e)&&ge(n)?[...new Set([...e,...n])]:je(Object.create(null),ka(e),ka(n??{})):n}function xf(e,n){if(!e)return n;if(!n)return e;const t=je(Object.create(null),e);for(const r in n)t[r]=dn(e[r],n[r]);return t}function Ql(){return{app:null,config:{isNativeTag:el,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let _f=0;function yf(e,n){return function(r,o=null){Ce(r)||(r=je({},r)),o!=null&&!ye(o)&&(o=null);const i=Ql(),a=new WeakSet,s=[];let l=!1;const c=i.app={_uid:_f++,_component:r,_props:o,_container:null,_context:i,_instance:null,version:tp,get config(){return i.config},set config(d){},use(d,...u){return a.has(d)||(d&&Ce(d.install)?(a.add(d),d.install(c,...u)):Ce(d)&&(a.add(d),d(c,...u))),c},mixin(d){return i.mixins.includes(d)||i.mixins.push(d),c},component(d,u){return u?(i.components[d]=u,c):i.components[d]},directive(d,u){return u?(i.directives[d]=u,c):i.directives[d]},mount(d,u,m){if(!l){const p=c._ceVNode||Me(r,o);return p.appContext=i,m===!0?m="svg":m===!1&&(m=void 0),e(p,d,m),l=!0,c._container=d,d.__vue_app__=c,Mo(p.component)}},onUnmount(d){s.push(d)},unmount(){l&&(Pn(s,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(d,u){return i.provides[d]=u,c},runWithContext(d){const u=zt;zt=c;try{return d()}finally{zt=u}}};return c}}let zt=null;const Ef=(e,n)=>n==="modelValue"||n==="model-value"?e.modelModifiers:e[`${n}Modifiers`]||e[`${_n(n)}Modifiers`]||e[`${Pt(n)}Modifiers`];function Af(e,n,...t){if(e.isUnmounted)return;const r=e.vnode.props||Ie;let o=t;const i=n.startsWith("update:"),a=i&&Ef(r,n.slice(7));a&&(a.trim&&(o=t.map(d=>Le(d)?d.trim():d)),a.number&&(o=t.map(Vi)));let s,l=r[s=jo(n)]||r[s=jo(_n(n))];!l&&i&&(l=r[s=jo(Pt(n))]),l&&Pn(l,e,6,o);const c=r[s+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,Pn(c,e,6,o)}}const Pf=new WeakMap;function Xl(e,n,t=!1){const r=t?Pf:n.emitsCache,o=r.get(e);if(o!==void 0)return o;const i=e.emits;let a={},s=!1;if(!Ce(e)){const l=c=>{const d=Xl(c,n,!0);d&&(s=!0,je(a,d))};!t&&n.mixins.length&&n.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!i&&!s?(ye(e)&&r.set(e,null),null):(ge(i)?i.forEach(l=>a[l]=null):je(a,i),ye(e)&&r.set(e,a),a)}function Do(e,n){return!e||!yo(n)?!1:(n=n.slice(2).replace(/Once$/,""),Ae(e,n[0].toLowerCase()+n.slice(1))||Ae(e,Pt(n))||Ae(e,n))}function za(e){const{type:n,vnode:t,proxy:r,withProxy:o,propsOptions:[i],slots:a,attrs:s,emit:l,render:c,renderCache:d,props:u,data:m,setupState:p,ctx:g,inheritAttrs:h}=e,S=fo(e);let C,b;try{if(t.shapeFlag&4){const A=o||r,P=A;C=Nn(c.call(P,A,d,u,p,m,g)),b=s}else{const A=n;C=Nn(A.length>1?A(u,{attrs:s,slots:a,emit:l}):A(u,null)),b=n.props?s:Tf(s)}}catch(A){br.length=0,Br(A,e,1),C=Me(en)}let y=C;if(b&&h!==!1){const A=Object.keys(b),{shapeFlag:P}=y;A.length&&P&7&&(i&&A.some(ji)&&(b=Rf(b,i)),y=lt(y,b,!1,!0))}return t.dirs&&(y=lt(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(t.dirs):t.dirs),t.transition&&Et(y,t.transition),C=y,fo(S),C}const Tf=e=>{let n;for(const t in e)(t==="class"||t==="style"||yo(t))&&((n||(n={}))[t]=e[t]);return n},Rf=(e,n)=>{const t={};for(const r in e)(!ji(r)||!(r.slice(9)in n))&&(t[r]=e[r]);return t};function If(e,n,t){const{props:r,children:o,component:i}=e,{props:a,children:s,patchFlag:l}=n,c=i.emitsOptions;if(n.dirs||n.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return r?Ua(r,a,c):!!a;if(l&8){const d=n.dynamicProps;for(let u=0;u<d.length;u++){const m=d[u];if(Zl(a,r,m)&&!Do(c,m))return!0}}}else return(o||s)&&(!s||!s.$stable)?!0:r===a?!1:r?a?Ua(r,a,c):!0:!!a;return!1}function Ua(e,n,t){const r=Object.keys(n);if(r.length!==Object.keys(e).length)return!0;for(let o=0;o<r.length;o++){const i=r[o];if(Zl(n,e,i)&&!Do(t,i))return!0}return!1}function Zl(e,n,t){const r=e[t],o=n[t];return t==="style"&&ye(r)&&ye(o)?!Gi(r,o):r!==o}function wf({vnode:e,parent:n},t){for(;n;){const r=n.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=n.vnode).el=t,n=n.parent;else break}}const ec={},nc=()=>Object.create(ec),tc=e=>Object.getPrototypeOf(e)===ec;function Of(e,n,t,r=!1){const o={},i=nc();e.propsDefaults=Object.create(null),rc(e,n,o,i);for(const a in e.propsOptions[0])a in o||(o[a]=void 0);t?e.props=r?o:yl(o):e.type.props?e.props=o:e.props=i,e.attrs=i}function Df(e,n,t,r){const{props:o,attrs:i,vnode:{patchFlag:a}}=e,s=_e(o),[l]=e.propsOptions;let c=!1;if((r||a>0)&&!(a&16)){if(a&8){const d=e.vnode.dynamicProps;for(let u=0;u<d.length;u++){let m=d[u];if(Do(e.emitsOptions,m))continue;const p=n[m];if(l)if(Ae(i,m))p!==i[m]&&(i[m]=p,c=!0);else{const g=_n(m);o[g]=_i(l,s,g,p,e,!1)}else p!==i[m]&&(i[m]=p,c=!0)}}}else{rc(e,n,o,i)&&(c=!0);let d;for(const u in s)(!n||!Ae(n,u)&&((d=Pt(u))===u||!Ae(n,d)))&&(l?t&&(t[u]!==void 0||t[d]!==void 0)&&(o[u]=_i(l,s,u,void 0,e,!0)):delete o[u]);if(i!==s)for(const u in i)(!n||!Ae(n,u))&&(delete i[u],c=!0)}c&&Un(e.attrs,"set","")}function rc(e,n,t,r){const[o,i]=e.propsOptions;let a=!1,s;if(n)for(let l in n){if(hr(l))continue;const c=n[l];let d;o&&Ae(o,d=_n(l))?!i||!i.includes(d)?t[d]=c:(s||(s={}))[d]=c:Do(e.emitsOptions,l)||(!(l in r)||c!==r[l])&&(r[l]=c,a=!0)}if(i){const l=_e(t),c=s||Ie;for(let d=0;d<i.length;d++){const u=i[d];t[u]=_i(o,l,u,c[u],e,!Ae(c,u))}}return a}function _i(e,n,t,r,o,i){const a=e[t];if(a!=null){const s=Ae(a,"default");if(s&&r===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&Ce(l)){const{propsDefaults:c}=o;if(t in c)r=c[t];else{const d=zr(o);r=c[t]=l.call(null,n),d()}}else r=l;o.ce&&o.ce._setProp(t,r)}a[0]&&(i&&!s?r=!1:a[1]&&(r===""||r===Pt(t))&&(r=!0))}return r}const Nf=new WeakMap;function oc(e,n,t=!1){const r=t?Nf:n.propsCache,o=r.get(e);if(o)return o;const i=e.props,a={},s=[];let l=!1;if(!Ce(e)){const d=u=>{l=!0;const[m,p]=oc(u,n,!0);je(a,m),p&&s.push(...p)};!t&&n.mixins.length&&n.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}if(!i&&!l)return ye(e)&&r.set(e,Lt),Lt;if(ge(i))for(let d=0;d<i.length;d++){const u=_n(i[d]);$a(u)&&(a[u]=Ie)}else if(i)for(const d in i){const u=_n(d);if($a(u)){const m=i[d],p=a[u]=ge(m)||Ce(m)?{type:m}:je({},m),g=p.type;let h=!1,S=!0;if(ge(g))for(let C=0;C<g.length;++C){const b=g[C],y=Ce(b)&&b.name;if(y==="Boolean"){h=!0;break}else y==="String"&&(S=!1)}else h=Ce(g)&&g.name==="Boolean";p[0]=h,p[1]=S,(h||Ae(p,"default"))&&s.push(u)}}const c=[a,s];return ye(e)&&r.set(e,c),c}function $a(e){return e[0]!=="$"&&!hr(e)}const aa=e=>e==="_"||e==="_ctx"||e==="$stable",sa=e=>ge(e)?e.map(Nn):[Nn(e)],Mf=(e,n,t)=>{if(n._n)return n;const r=Bt((...o)=>sa(n(...o)),t);return r._c=!1,r},ic=(e,n,t)=>{const r=e._ctx;for(const o in e){if(aa(o))continue;const i=e[o];if(Ce(i))n[o]=Mf(o,i,r);else if(i!=null){const a=sa(i);n[o]=()=>a}}},ac=(e,n)=>{const t=sa(n);e.slots.default=()=>t},sc=(e,n,t)=>{for(const r in n)(t||!aa(r))&&(e[r]=n[r])},Lf=(e,n,t)=>{const r=e.slots=nc();if(e.vnode.shapeFlag&32){const o=n._;o?(sc(r,n,t),t&&il(r,"_",o,!0)):ic(n,r)}else n&&ac(e,n)},kf=(e,n,t)=>{const{vnode:r,slots:o}=e;let i=!0,a=Ie;if(r.shapeFlag&32){const s=n._;s?t&&s===1?i=!1:sc(o,n,t):(i=!n.$stable,ic(n,o)),a=n}else n&&(ac(e,n),a={default:1});if(i)for(const s in o)!aa(s)&&a[s]==null&&delete o[s]},an=Uf;function Ff(e){return Bf(e)}function Bf(e,n){const t=To();t.__VUE__=!0;const{insert:r,remove:o,patchProp:i,createElement:a,createText:s,createComment:l,setText:c,setElementText:d,parentNode:u,nextSibling:m,setScopeId:p=Mn,insertStaticContent:g}=e,h=(T,w,f,O=null,I=null,x=null,_=void 0,R=null,k=!!w.dynamicChildren)=>{if(T===w)return;T&&!gt(T,w)&&(O=G(T),H(T,I,x,!0),T=null),w.patchFlag===-2&&(k=!1,w.dynamicChildren=null);const{type:L,ref:M,shapeFlag:z}=w;switch(L){case No:S(T,w,f,O);break;case en:C(T,w,f,O);break;case oo:T==null&&b(w,f,O,_);break;case Ve:E(T,w,f,O,I,x,_,R,k);break;default:z&1?P(T,w,f,O,I,x,_,R,k):z&6?B(T,w,f,O,I,x,_,R,k):(z&64||z&128)&&L.process(T,w,f,O,I,x,_,R,k,ie)}M!=null&&I?Sr(M,T&&T.ref,x,w||T,!w):M==null&&T&&T.ref!=null&&Sr(T.ref,null,x,T,!0)},S=(T,w,f,O)=>{if(T==null)r(w.el=s(w.children),f,O);else{const I=w.el=T.el;w.children!==T.children&&c(I,w.children)}},C=(T,w,f,O)=>{T==null?r(w.el=l(w.children||""),f,O):w.el=T.el},b=(T,w,f,O)=>{[T.el,T.anchor]=g(T.children,w,f,O,T.el,T.anchor)},y=({el:T,anchor:w},f,O)=>{let I;for(;T&&T!==w;)I=m(T),r(T,f,O),T=I;r(w,f,O)},A=({el:T,anchor:w})=>{let f;for(;T&&T!==w;)f=m(T),o(T),T=f;o(w)},P=(T,w,f,O,I,x,_,R,k)=>{if(w.type==="svg"?_="svg":w.type==="math"&&(_="mathml"),T==null)N(w,f,O,I,x,_,R,k);else{const L=T.el&&T.el._isVueCE?T.el:null;try{L&&L._beginPatch(),D(T,w,I,x,_,R,k)}finally{L&&L._endPatch()}}},N=(T,w,f,O,I,x,_,R)=>{let k,L;const{props:M,shapeFlag:z,transition:q,dirs:V}=T;if(k=T.el=a(T.type,x,M&&M.is,M),z&8?d(k,T.children):z&16&&U(T.children,k,null,O,I,Qo(T,x),_,R),V&&ft(T,null,O,"created"),F(k,T,T.scopeId,_,O),M){for(const he in M)he!=="value"&&!hr(he)&&i(k,he,null,M[he],x,O);"value"in M&&i(k,"value",null,M.value,x),(L=M.onVnodeBeforeMount)&&Rn(L,O,T)}V&&ft(T,null,O,"beforeMount");const ee=Hf(I,q);ee&&q.beforeEnter(k),r(k,w,f),((L=M&&M.onVnodeMounted)||ee||V)&&an(()=>{L&&Rn(L,O,T),ee&&q.enter(k),V&&ft(T,null,O,"mounted")},I)},F=(T,w,f,O,I)=>{if(f&&p(T,f),O)for(let x=0;x<O.length;x++)p(T,O[x]);if(I){let x=I.subTree;if(w===x||dc(x.type)&&(x.ssContent===w||x.ssFallback===w)){const _=I.vnode;F(T,_,_.scopeId,_.slotScopeIds,I.parent)}}},U=(T,w,f,O,I,x,_,R,k=0)=>{for(let L=k;L<T.length;L++){const M=T[L]=R?zn(T[L]):Nn(T[L]);h(null,M,w,f,O,I,x,_,R)}},D=(T,w,f,O,I,x,_)=>{const R=w.el=T.el;let{patchFlag:k,dynamicChildren:L,dirs:M}=w;k|=T.patchFlag&16;const z=T.props||Ie,q=w.props||Ie;let V;if(f&&pt(f,!1),(V=q.onVnodeBeforeUpdate)&&Rn(V,f,w,T),M&&ft(w,T,f,"beforeUpdate"),f&&pt(f,!0),(z.innerHTML&&q.innerHTML==null||z.textContent&&q.textContent==null)&&d(R,""),L?j(T.dynamicChildren,L,R,f,O,Qo(w,I),x):_||re(T,w,R,null,f,O,Qo(w,I),x,!1),k>0){if(k&16)X(R,z,q,f,I);else if(k&2&&z.class!==q.class&&i(R,"class",null,q.class,I),k&4&&i(R,"style",z.style,q.style,I),k&8){const ee=w.dynamicProps;for(let he=0;he<ee.length;he++){const ce=ee[he],Te=z[ce],Ue=q[ce];(Ue!==Te||ce==="value")&&i(R,ce,Te,Ue,I,f)}}k&1&&T.children!==w.children&&d(R,w.children)}else!_&&L==null&&X(R,z,q,f,I);((V=q.onVnodeUpdated)||M)&&an(()=>{V&&Rn(V,f,w,T),M&&ft(w,T,f,"updated")},O)},j=(T,w,f,O,I,x,_)=>{for(let R=0;R<w.length;R++){const k=T[R],L=w[R],M=k.el&&(k.type===Ve||!gt(k,L)||k.shapeFlag&198)?u(k.el):f;h(k,L,M,null,O,I,x,_,!0)}},X=(T,w,f,O,I)=>{if(w!==f){if(w!==Ie)for(const x in w)!hr(x)&&!(x in f)&&i(T,x,w[x],null,I,O);for(const x in f){if(hr(x))continue;const _=f[x],R=w[x];_!==R&&x!=="value"&&i(T,x,R,_,I,O)}"value"in f&&i(T,"value",w.value,f.value,I)}},E=(T,w,f,O,I,x,_,R,k)=>{const L=w.el=T?T.el:s(""),M=w.anchor=T?T.anchor:s("");let{patchFlag:z,dynamicChildren:q,slotScopeIds:V}=w;V&&(R=R?R.concat(V):V),T==null?(r(L,f,O),r(M,f,O),U(w.children||[],f,M,I,x,_,R,k)):z>0&&z&64&&q&&T.dynamicChildren&&T.dynamicChildren.length===q.length?(j(T.dynamicChildren,q,f,I,x,_,R),(w.key!=null||I&&w===I.subTree)&&la(T,w,!0)):re(T,w,f,M,I,x,_,R,k)},B=(T,w,f,O,I,x,_,R,k)=>{w.slotScopeIds=R,T==null?w.shapeFlag&512?I.ctx.activate(w,f,O,_,k):v(w,f,O,I,x,_,k):W(T,w,k)},v=(T,w,f,O,I,x,_)=>{const R=T.component=Kf(T,O,I);if(Hr(T)&&(R.ctx.renderer=ie),Jf(R,!1,_),R.asyncDep){if(I&&I.registerDep(R,ae,_),!T.el){const k=R.subTree=Me(en);C(null,k,w,f),T.placeholder=k.el}}else ae(R,T,w,f,I,x,_)},W=(T,w,f)=>{const O=w.component=T.component;if(If(T,w,f))if(O.asyncDep&&!O.asyncResolved){Y(O,w,f);return}else O.next=w,O.update();else w.el=T.el,O.vnode=w},ae=(T,w,f,O,I,x,_)=>{const R=()=>{if(T.isMounted){let{next:z,bu:q,u:V,parent:ee,vnode:he}=T;{const rn=lc(T);if(rn){z&&(z.el=he.el,Y(T,z,_)),rn.asyncDep.then(()=>{an(()=>{T.isUnmounted||L()},I)});return}}let ce=z,Te;pt(T,!1),z?(z.el=he.el,Y(T,z,_)):z=he,q&&to(q),(Te=z.props&&z.props.onVnodeBeforeUpdate)&&Rn(Te,ee,z,he),pt(T,!0);const Ue=za(T),He=T.subTree;T.subTree=Ue,h(He,Ue,u(He.el),G(He),T,I,x),z.el=Ue.el,ce===null&&wf(T,Ue.el),V&&an(V,I),(Te=z.props&&z.props.onVnodeUpdated)&&an(()=>Rn(Te,ee,z,he),I)}else{let z;const{el:q,props:V}=w,{bm:ee,m:he,parent:ce,root:Te,type:Ue}=T,He=Ht(w);pt(T,!1),ee&&to(ee),!He&&(z=V&&V.onVnodeBeforeMount)&&Rn(z,ce,w),pt(T,!0);{Te.ce&&Te.ce._hasShadowRoot()&&Te.ce._injectChildStyle(Ue);const rn=T.subTree=za(T);h(null,rn,f,O,T,I,x),w.el=rn.el}if(he&&an(he,I),!He&&(z=V&&V.onVnodeMounted)){const rn=w;an(()=>Rn(z,ce,rn),I)}(w.shapeFlag&256||ce&&Ht(ce.vnode)&&ce.vnode.shapeFlag&256)&&T.a&&an(T.a,I),T.isMounted=!0,w=f=O=null}};T.scope.on();const k=T.effect=new cl(R);T.scope.off();const L=T.update=k.run.bind(k),M=T.job=k.runIfDirty.bind(k);M.i=T,M.id=T.uid,k.scheduler=()=>ea(M),pt(T,!0),L()},Y=(T,w,f)=>{w.component=T;const O=T.vnode.props;T.vnode=w,T.next=null,Df(T,w.props,O,f),kf(T,w.children,f),Wn(),Ta(T),Vn()},re=(T,w,f,O,I,x,_,R,k=!1)=>{const L=T&&T.children,M=T?T.shapeFlag:0,z=w.children,{patchFlag:q,shapeFlag:V}=w;if(q>0){if(q&128){ue(L,z,f,O,I,x,_,R,k);return}else if(q&256){J(L,z,f,O,I,x,_,R,k);return}}V&8?(M&16&&be(L,I,x),z!==L&&d(f,z)):M&16?V&16?ue(L,z,f,O,I,x,_,R,k):be(L,I,x,!0):(M&8&&d(f,""),V&16&&U(z,f,O,I,x,_,R,k))},J=(T,w,f,O,I,x,_,R,k)=>{T=T||Lt,w=w||Lt;const L=T.length,M=w.length,z=Math.min(L,M);let q;for(q=0;q<z;q++){const V=w[q]=k?zn(w[q]):Nn(w[q]);h(T[q],V,f,null,I,x,_,R,k)}L>M?be(T,I,x,!0,!1,z):U(w,f,O,I,x,_,R,k,z)},ue=(T,w,f,O,I,x,_,R,k)=>{let L=0;const M=w.length;let z=T.length-1,q=M-1;for(;L<=z&&L<=q;){const V=T[L],ee=w[L]=k?zn(w[L]):Nn(w[L]);if(gt(V,ee))h(V,ee,f,null,I,x,_,R,k);else break;L++}for(;L<=z&&L<=q;){const V=T[z],ee=w[q]=k?zn(w[q]):Nn(w[q]);if(gt(V,ee))h(V,ee,f,null,I,x,_,R,k);else break;z--,q--}if(L>z){if(L<=q){const V=q+1,ee=V<M?w[V].el:O;for(;L<=q;)h(null,w[L]=k?zn(w[L]):Nn(w[L]),f,ee,I,x,_,R,k),L++}}else if(L>q)for(;L<=z;)H(T[L],I,x,!0),L++;else{const V=L,ee=L,he=new Map;for(L=ee;L<=q;L++){const Xe=w[L]=k?zn(w[L]):Nn(w[L]);Xe.key!=null&&he.set(Xe.key,L)}let ce,Te=0;const Ue=q-ee+1;let He=!1,rn=0;const Re=new Array(Ue);for(L=0;L<Ue;L++)Re[L]=0;for(L=V;L<=z;L++){const Xe=T[L];if(Te>=Ue){H(Xe,I,x,!0);continue}let $e;if(Xe.key!=null)$e=he.get(Xe.key);else for(ce=ee;ce<=q;ce++)if(Re[ce-ee]===0&&gt(Xe,w[ce])){$e=ce;break}$e===void 0?H(Xe,I,x,!0):(Re[$e-ee]=L+1,$e>=rn?rn=$e:He=!0,h(Xe,w[$e],f,null,I,x,_,R,k),Te++)}const ut=He?zf(Re):Lt;for(ce=ut.length-1,L=Ue-1;L>=0;L--){const Xe=ee+L,$e=w[Xe],rr=w[Xe+1],Gr=Xe+1<M?rr.el||cc(rr):O;Re[L]===0?h(null,$e,f,Gr,I,x,_,R,k):He&&(ce<0||L!==ut[ce]?$($e,f,Gr,2):ce--)}}},$=(T,w,f,O,I=null)=>{const{el:x,type:_,transition:R,children:k,shapeFlag:L}=T;if(L&6){$(T.component.subTree,w,f,O);return}if(L&128){T.suspense.move(w,f,O);return}if(L&64){_.move(T,w,f,ie);return}if(_===Ve){r(x,w,f);for(let z=0;z<k.length;z++)$(k[z],w,f,O);r(T.anchor,w,f);return}if(_===oo){y(T,w,f);return}if(O!==2&&L&1&&R)if(O===0)R.beforeEnter(x),r(x,w,f),an(()=>R.enter(x),I);else{const{leave:z,delayLeave:q,afterLeave:V}=R,ee=()=>{T.ctx.isUnmounted?o(x):r(x,w,f)},he=()=>{x._isLeaving&&x[Dn](!0),z(x,()=>{ee(),V&&V()})};q?q(x,ee,he):he()}else r(x,w,f)},H=(T,w,f,O=!1,I=!1)=>{const{type:x,props:_,ref:R,children:k,dynamicChildren:L,shapeFlag:M,patchFlag:z,dirs:q,cacheIndex:V}=T;if(z===-2&&(I=!1),R!=null&&(Wn(),Sr(R,null,f,T,!0),Vn()),V!=null&&(w.renderCache[V]=void 0),M&256){w.ctx.deactivate(T);return}const ee=M&1&&q,he=!Ht(T);let ce;if(he&&(ce=_&&_.onVnodeBeforeUnmount)&&Rn(ce,w,T),M&6)ne(T.component,f,O);else{if(M&128){T.suspense.unmount(f,O);return}ee&&ft(T,null,w,"beforeUnmount"),M&64?T.type.remove(T,w,f,ie,O):L&&!L.hasOnce&&(x!==Ve||z>0&&z&64)?be(L,w,f,!1,!0):(x===Ve&&z&384||!I&&M&16)&&be(k,w,f),O&&fe(T)}(he&&(ce=_&&_.onVnodeUnmounted)||ee)&&an(()=>{ce&&Rn(ce,w,T),ee&&ft(T,null,w,"unmounted")},f)},fe=T=>{const{type:w,el:f,anchor:O,transition:I}=T;if(w===Ve){oe(f,O);return}if(w===oo){A(T);return}const x=()=>{o(f),I&&!I.persisted&&I.afterLeave&&I.afterLeave()};if(T.shapeFlag&1&&I&&!I.persisted){const{leave:_,delayLeave:R}=I,k=()=>_(f,x);R?R(T.el,x,k):k()}else x()},oe=(T,w)=>{let f;for(;T!==w;)f=m(T),o(T),T=f;o(w)},ne=(T,w,f)=>{const{bum:O,scope:I,job:x,subTree:_,um:R,m:k,a:L}=T;ja(k),ja(L),O&&to(O),I.stop(),x&&(x.flags|=8,H(_,T,w,f)),R&&an(R,w),an(()=>{T.isUnmounted=!0},w)},be=(T,w,f,O=!1,I=!1,x=0)=>{for(let _=x;_<T.length;_++)H(T[_],w,f,O,I)},G=T=>{if(T.shapeFlag&6)return G(T.component.subTree);if(T.shapeFlag&128)return T.suspense.next();const w=m(T.anchor||T.el),f=w&&w[Ml];return f?m(f):w};let Q=!1;const K=(T,w,f)=>{let O;T==null?w._vnode&&(H(w._vnode,null,null,!0),O=w._vnode.component):h(w._vnode||null,T,w,null,null,null,f),w._vnode=T,Q||(Q=!0,Ta(O),Il(),Q=!1)},ie={p:h,um:H,m:$,r:fe,mt:v,mc:U,pc:re,pbc:j,n:G,o:e};return{render:K,hydrate:void 0,createApp:yf(K)}}function Qo({type:e,props:n},t){return t==="svg"&&e==="foreignObject"||t==="mathml"&&e==="annotation-xml"&&n&&n.encoding&&n.encoding.includes("html")?void 0:t}function pt({effect:e,job:n},t){t?(e.flags|=32,n.flags|=4):(e.flags&=-33,n.flags&=-5)}function Hf(e,n){return(!e||e&&!e.pendingBranch)&&n&&!n.persisted}function la(e,n,t=!1){const r=e.children,o=n.children;if(ge(r)&&ge(o))for(let i=0;i<r.length;i++){const a=r[i];let s=o[i];s.shapeFlag&1&&!s.dynamicChildren&&((s.patchFlag<=0||s.patchFlag===32)&&(s=o[i]=zn(o[i]),s.el=a.el),!t&&s.patchFlag!==-2&&la(a,s)),s.type===No&&(s.patchFlag===-1&&(s=o[i]=zn(s)),s.el=a.el),s.type===en&&!s.el&&(s.el=a.el)}}function zf(e){const n=e.slice(),t=[0];let r,o,i,a,s;const l=e.length;for(r=0;r<l;r++){const c=e[r];if(c!==0){if(o=t[t.length-1],e[o]<c){n[r]=o,t.push(r);continue}for(i=0,a=t.length-1;i<a;)s=i+a>>1,e[t[s]]<c?i=s+1:a=s;c<e[t[i]]&&(i>0&&(n[r]=t[i-1]),t[i]=r)}}for(i=t.length,a=t[i-1];i-- >0;)t[i]=a,a=n[a];return t}function lc(e){const n=e.subTree.component;if(n)return n.asyncDep&&!n.asyncResolved?n:lc(n)}function ja(e){if(e)for(let n=0;n<e.length;n++)e[n].flags|=8}function cc(e){if(e.placeholder)return e.placeholder;const n=e.component;return n?cc(n.subTree):null}const dc=e=>e.__isSuspense;function Uf(e,n){n&&n.pendingBranch?ge(e)?n.effects.push(...e):n.effects.push(e):Ju(e)}const Ve=Symbol.for("v-fgt"),No=Symbol.for("v-txt"),en=Symbol.for("v-cmt"),oo=Symbol.for("v-stc"),br=[];let gn=null;function Ke(e=!1){br.push(gn=e?null:[])}function $f(){br.pop(),gn=br[br.length-1]||null}let Ir=1;function mo(e,n=!1){Ir+=e,e<0&&gn&&n&&(gn.hasOnce=!0)}function uc(e){return e.dynamicChildren=Ir>0?gn||Lt:null,$f(),Ir>0&&gn&&gn.push(e),e}function xn(e,n,t,r,o,i){return uc(Se(e,n,t,r,o,i,!0))}function jt(e,n,t,r,o){return uc(Me(e,n,t,r,o,!0))}function Wt(e){return e?e.__v_isVNode===!0:!1}function gt(e,n){return e.type===n.type&&e.key===n.key}const fc=({key:e})=>e??null,io=({ref:e,ref_key:n,ref_for:t})=>(typeof e=="number"&&(e=""+e),e!=null?Le(e)||Ge(e)||Ce(e)?{i:tn,r:e,k:n,f:!!t}:e:null);function Se(e,n=null,t=null,r=0,o=null,i=e===Ve?0:1,a=!1,s=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:n,key:n&&fc(n),ref:n&&io(n),scopeId:Ol,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:tn};return s?(ca(l,t),i&128&&e.normalize(l)):t&&(l.shapeFlag|=Le(t)?8:16),Ir>0&&!a&&gn&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&gn.push(l),l}const Me=jf;function jf(e,n=null,t=null,r=0,o=null,i=!1){if((!e||e===Gl)&&(e=en),Wt(e)){const s=lt(e,n,!0);return t&&ca(s,t),Ir>0&&!i&&gn&&(s.shapeFlag&6?gn[gn.indexOf(e)]=s:gn.push(s)),s.patchFlag=-2,s}if(np(e)&&(e=e.__vccOpts),n){n=Wf(n);let{class:s,style:l}=n;s&&!Le(s)&&(n.class=Er(s)),ye(l)&&(Io(l)&&!ge(l)&&(l=je({},l)),n.style=yr(l))}const a=Le(e)?1:dc(e)?128:Ll(e)?64:ye(e)?4:Ce(e)?2:0;return Se(e,n,t,r,o,a,i,!0)}function Wf(e){return e?Io(e)||tc(e)?je({},e):e:null}function lt(e,n,t=!1,r=!1){const{props:o,ref:i,patchFlag:a,children:s,transition:l}=e,c=n?Gf(o||{},n):o,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&fc(c),ref:n&&n.ref?t&&i?ge(i)?i.concat(io(n)):[i,io(n)]:io(n):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:n&&e.type!==Ve?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&lt(e.ssContent),ssFallback:e.ssFallback&&lt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&r&&Et(d,l.clone(d)),d}function go(e=" ",n=0){return Me(No,null,e,n)}function Vf(e,n){const t=Me(oo,null,e);return t.staticCount=n,t}function yi(e="",n=!1){return n?(Ke(),jt(en,null,e)):Me(en,null,e)}function Nn(e){return e==null||typeof e=="boolean"?Me(en):ge(e)?Me(Ve,null,e.slice()):Wt(e)?zn(e):Me(No,null,String(e))}function zn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:lt(e)}function ca(e,n){let t=0;const{shapeFlag:r}=e;if(n==null)n=null;else if(ge(n))t=16;else if(typeof n=="object")if(r&65){const o=n.default;o&&(o._c&&(o._d=!1),ca(e,o()),o._c&&(o._d=!0));return}else{t=32;const o=n._;!o&&!tc(n)?n._ctx=tn:o===3&&tn&&(tn.slots._===1?n._=1:(n._=2,e.patchFlag|=1024))}else Ce(n)?(n={default:n,_ctx:tn},t=32):(n=String(n),r&64?(t=16,n=[go(n)]):t=8);e.children=n,e.shapeFlag|=t}function Gf(...e){const n={};for(let t=0;t<e.length;t++){const r=e[t];for(const o in r)if(o==="class")n.class!==r.class&&(n.class=Er([n.class,r.class]));else if(o==="style")n.style=yr([n.style,r.style]);else if(yo(o)){const i=n[o],a=r[o];a&&i!==a&&!(ge(i)&&i.includes(a))&&(n[o]=i?[].concat(i,a):a)}else o!==""&&(n[o]=r[o])}return n}function Rn(e,n,t,r=null){Pn(e,n,7,[t,r])}const Yf=Ql();let qf=0;function Kf(e,n,t){const r=e.type,o=(n?n.appContext:e.appContext)||Yf,i={uid:qf++,vnode:e,type:r,parent:n,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Su(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(o.provides),ids:n?n.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:oc(r,o),emitsOptions:Xl(r,o),emit:null,emitted:null,propsDefaults:Ie,inheritAttrs:r.inheritAttrs,ctx:Ie,data:Ie,props:Ie,attrs:Ie,slots:Ie,refs:Ie,setupState:Ie,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=n?n.root:i,i.emit=Af.bind(null,i),e.ce&&e.ce(i),i}let nn=null;const da=()=>nn||tn;let Co,Ei;{const e=To(),n=(t,r)=>{let o;return(o=e[t])||(o=e[t]=[]),o.push(r),i=>{o.length>1?o.forEach(a=>a(i)):o[0](i)}};Co=n("__VUE_INSTANCE_SETTERS__",t=>nn=t),Ei=n("__VUE_SSR_SETTERS__",t=>Vt=t)}const zr=e=>{const n=nn;return Co(e),e.scope.on(),()=>{e.scope.off(),Co(n)}},Wa=()=>{nn&&nn.scope.off(),Co(null)};function pc(e){return e.vnode.shapeFlag&4}let Vt=!1;function Jf(e,n=!1,t=!1){n&&Ei(n);const{props:r,children:o}=e.vnode,i=pc(e);Of(e,r,i,n),Lf(e,o,t||n);const a=i?Qf(e,n):void 0;return n&&Ei(!1),a}function Qf(e,n){const t=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,gf);const{setup:r}=t;if(r){Wn();const o=e.setupContext=r.length>1?Zf(e):null,i=zr(e),a=Fr(r,e,0,[e.props,o]),s=tl(a);if(Vn(),i(),(s||e.sp)&&!Ht(e)&&oa(e),s){if(a.then(Wa,Wa),n)return a.then(l=>{Va(e,l)}).catch(l=>{Br(l,e,0)});e.asyncDep=a}else Va(e,a)}else hc(e)}function Va(e,n,t){Ce(n)?e.type.__ssrInlineRender?e.ssrRender=n:e.render=n:ye(n)&&(e.setupState=Pl(n)),hc(e)}function hc(e,n,t){const r=e.type;e.render||(e.render=r.render||Mn);{const o=zr(e);Wn();try{Cf(e)}finally{Vn(),o()}}}const Xf={get(e,n){return sn(e,"get",""),e[n]}};function Zf(e){const n=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,Xf),slots:e.slots,emit:e.emit,expose:n}}function Mo(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Pl(gi(e.exposed)),{get(n,t){if(t in n)return n[t];if(t in vr)return vr[t](e)},has(n,t){return t in n||t in vr}})):e.proxy}function ep(e,n=!0){return Ce(e)?e.displayName||e.name:e.name||n&&e.__name}function np(e){return Ce(e)&&"__vccOpts"in e}const ve=(e,n)=>Vu(e,n,Vt);function te(e,n,t){try{mo(-1);const r=arguments.length;return r===2?ye(n)&&!ge(n)?Wt(n)?Me(e,null,[n]):Me(e,n):Me(e,null,n):(r>3?t=Array.prototype.slice.call(arguments,2):r===3&&Wt(t)&&(t=[t]),Me(e,n,t))}finally{mo(1)}}const tp="3.5.28";/**
* @vue/runtime-dom v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ai;const Ga=typeof window<"u"&&window.trustedTypes;if(Ga)try{Ai=Ga.createPolicy("vue",{createHTML:e=>e})}catch{}const mc=Ai?e=>Ai.createHTML(e):e=>e,rp="http://www.w3.org/2000/svg",op="http://www.w3.org/1998/Math/MathML",Hn=typeof document<"u"?document:null,Ya=Hn&&Hn.createElement("template"),ip={insert:(e,n,t)=>{n.insertBefore(e,t||null)},remove:e=>{const n=e.parentNode;n&&n.removeChild(e)},createElement:(e,n,t,r)=>{const o=n==="svg"?Hn.createElementNS(rp,e):n==="mathml"?Hn.createElementNS(op,e):t?Hn.createElement(e,{is:t}):Hn.createElement(e);return e==="select"&&r&&r.multiple!=null&&o.setAttribute("multiple",r.multiple),o},createText:e=>Hn.createTextNode(e),createComment:e=>Hn.createComment(e),setText:(e,n)=>{e.nodeValue=n},setElementText:(e,n)=>{e.textContent=n},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Hn.querySelector(e),setScopeId(e,n){e.setAttribute(n,"")},insertStaticContent(e,n,t,r,o,i){const a=t?t.previousSibling:n.lastChild;if(o&&(o===i||o.nextSibling))for(;n.insertBefore(o.cloneNode(!0),t),!(o===i||!(o=o.nextSibling)););else{Ya.innerHTML=mc(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const s=Ya.content;if(r==="svg"||r==="mathml"){const l=s.firstChild;for(;l.firstChild;)s.appendChild(l.firstChild);s.removeChild(l)}n.insertBefore(s,t)}return[a?a.nextSibling:n.firstChild,t?t.previousSibling:n.lastChild]}},Qn="transition",sr="animation",Gt=Symbol("_vtc"),gc={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Cc=je({},Bl,gc),ap=e=>(e.displayName="Transition",e.props=Cc,e),Sc=ap((e,{slots:n})=>te(rf,vc(e),n)),ht=(e,n=[])=>{ge(e)?e.forEach(t=>t(...n)):e&&e(...n)},qa=e=>e?ge(e)?e.some(n=>n.length>1):e.length>1:!1;function vc(e){const n={};for(const E in e)E in gc||(n[E]=e[E]);if(e.css===!1)return n;const{name:t="v",type:r,duration:o,enterFromClass:i=`${t}-enter-from`,enterActiveClass:a=`${t}-enter-active`,enterToClass:s=`${t}-enter-to`,appearFromClass:l=i,appearActiveClass:c=a,appearToClass:d=s,leaveFromClass:u=`${t}-leave-from`,leaveActiveClass:m=`${t}-leave-active`,leaveToClass:p=`${t}-leave-to`}=e,g=sp(o),h=g&&g[0],S=g&&g[1],{onBeforeEnter:C,onEnter:b,onEnterCancelled:y,onLeave:A,onLeaveCancelled:P,onBeforeAppear:N=C,onAppear:F=b,onAppearCancelled:U=y}=n,D=(E,B,v,W)=>{E._enterCancelled=W,et(E,B?d:s),et(E,B?c:a),v&&v()},j=(E,B)=>{E._isLeaving=!1,et(E,u),et(E,p),et(E,m),B&&B()},X=E=>(B,v)=>{const W=E?F:b,ae=()=>D(B,E,v);ht(W,[B,ae]),Ka(()=>{et(B,E?l:i),wn(B,E?d:s),qa(W)||Ja(B,r,h,ae)})};return je(n,{onBeforeEnter(E){ht(C,[E]),wn(E,i),wn(E,a)},onBeforeAppear(E){ht(N,[E]),wn(E,l),wn(E,c)},onEnter:X(!1),onAppear:X(!0),onLeave(E,B){E._isLeaving=!0;const v=()=>j(E,B);wn(E,u),E._enterCancelled?(wn(E,m),Pi(E)):(Pi(E),wn(E,m)),Ka(()=>{E._isLeaving&&(et(E,u),wn(E,p),qa(A)||Ja(E,r,S,v))}),ht(A,[E,v])},onEnterCancelled(E){D(E,!1,void 0,!0),ht(y,[E])},onAppearCancelled(E){D(E,!0,void 0,!0),ht(U,[E])},onLeaveCancelled(E){j(E),ht(P,[E])}})}function sp(e){if(e==null)return null;if(ye(e))return[Xo(e.enter),Xo(e.leave)];{const n=Xo(e);return[n,n]}}function Xo(e){return du(e)}function wn(e,n){n.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[Gt]||(e[Gt]=new Set)).add(n)}function et(e,n){n.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const t=e[Gt];t&&(t.delete(n),t.size||(e[Gt]=void 0))}function Ka(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let lp=0;function Ja(e,n,t,r){const o=e._endId=++lp,i=()=>{o===e._endId&&r()};if(t!=null)return setTimeout(i,t);const{type:a,timeout:s,propCount:l}=bc(e,n);if(!a)return r();const c=a+"end";let d=0;const u=()=>{e.removeEventListener(c,m),i()},m=p=>{p.target===e&&++d>=l&&u()};setTimeout(()=>{d<l&&u()},s+1),e.addEventListener(c,m)}function bc(e,n){const t=window.getComputedStyle(e),r=g=>(t[g]||"").split(", "),o=r(`${Qn}Delay`),i=r(`${Qn}Duration`),a=Qa(o,i),s=r(`${sr}Delay`),l=r(`${sr}Duration`),c=Qa(s,l);let d=null,u=0,m=0;n===Qn?a>0&&(d=Qn,u=a,m=i.length):n===sr?c>0&&(d=sr,u=c,m=l.length):(u=Math.max(a,c),d=u>0?a>c?Qn:sr:null,m=d?d===Qn?i.length:l.length:0);const p=d===Qn&&/\b(?:transform|all)(?:,|$)/.test(r(`${Qn}Property`).toString());return{type:d,timeout:u,propCount:m,hasTransform:p}}function Qa(e,n){for(;e.length<n.length;)e=e.concat(e);return Math.max(...n.map((t,r)=>Xa(t)+Xa(e[r])))}function Xa(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Pi(e){return(e?e.ownerDocument:document).body.offsetHeight}function cp(e,n,t){const r=e[Gt];r&&(n=(n?[n,...r]:[...r]).join(" ")),n==null?e.removeAttribute("class"):t?e.setAttribute("class",n):e.className=n}const So=Symbol("_vod"),xc=Symbol("_vsh"),dp={name:"show",beforeMount(e,{value:n},{transition:t}){e[So]=e.style.display==="none"?"":e.style.display,t&&n?t.beforeEnter(e):lr(e,n)},mounted(e,{value:n},{transition:t}){t&&n&&t.enter(e)},updated(e,{value:n,oldValue:t},{transition:r}){!n!=!t&&(r?n?(r.beforeEnter(e),lr(e,!0),r.enter(e)):r.leave(e,()=>{lr(e,!1)}):lr(e,n))},beforeUnmount(e,{value:n}){lr(e,n)}};function lr(e,n){e.style.display=n?e[So]:"none",e[xc]=!n}const up=Symbol(""),fp=/(?:^|;)\s*display\s*:/;function pp(e,n,t){const r=e.style,o=Le(t);let i=!1;if(t&&!o){if(n)if(Le(n))for(const a of n.split(";")){const s=a.slice(0,a.indexOf(":")).trim();t[s]==null&&ao(r,s,"")}else for(const a in n)t[a]==null&&ao(r,a,"");for(const a in t)a==="display"&&(i=!0),ao(r,a,t[a])}else if(o){if(n!==t){const a=r[up];a&&(t+=";"+a),r.cssText=t,i=fp.test(t)}}else n&&e.removeAttribute("style");So in e&&(e[So]=i?r.display:"",e[xc]&&(r.display="none"))}const Za=/\s*!important$/;function ao(e,n,t){if(ge(t))t.forEach(r=>ao(e,n,r));else if(t==null&&(t=""),n.startsWith("--"))e.setProperty(n,t);else{const r=hp(e,n);Za.test(t)?e.setProperty(Pt(r),t.replace(Za,""),"important"):e[r]=t}}const es=["Webkit","Moz","ms"],Zo={};function hp(e,n){const t=Zo[n];if(t)return t;let r=_n(n);if(r!=="filter"&&r in e)return Zo[n]=r;r=Po(r);for(let o=0;o<es.length;o++){const i=es[o]+r;if(i in e)return Zo[n]=i}return n}const ns="http://www.w3.org/1999/xlink";function ts(e,n,t,r,o,i=gu(n)){r&&n.startsWith("xlink:")?t==null?e.removeAttributeNS(ns,n.slice(6,n.length)):e.setAttributeNS(ns,n,t):t==null||i&&!al(t)?e.removeAttribute(n):e.setAttribute(n,i?"":En(t)?String(t):t)}function rs(e,n,t,r,o){if(n==="innerHTML"||n==="textContent"){t!=null&&(e[n]=n==="innerHTML"?mc(t):t);return}const i=e.tagName;if(n==="value"&&i!=="PROGRESS"&&!i.includes("-")){const s=i==="OPTION"?e.getAttribute("value")||"":e.value,l=t==null?e.type==="checkbox"?"on":"":String(t);(s!==l||!("_value"in e))&&(e.value=l),t==null&&e.removeAttribute(n),e._value=t;return}let a=!1;if(t===""||t==null){const s=typeof e[n];s==="boolean"?t=al(t):t==null&&s==="string"?(t="",a=!0):s==="number"&&(t=0,a=!0)}try{e[n]=t}catch{}a&&e.removeAttribute(o||n)}function Dt(e,n,t,r){e.addEventListener(n,t,r)}function mp(e,n,t,r){e.removeEventListener(n,t,r)}const os=Symbol("_vei");function gp(e,n,t,r,o=null){const i=e[os]||(e[os]={}),a=i[n];if(r&&a)a.value=r;else{const[s,l]=Cp(n);if(r){const c=i[n]=bp(r,o);Dt(e,s,c,l)}else a&&(mp(e,s,a,l),i[n]=void 0)}}const is=/(?:Once|Passive|Capture)$/;function Cp(e){let n;if(is.test(e)){n={};let r;for(;r=e.match(is);)e=e.slice(0,e.length-r[0].length),n[r[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):Pt(e.slice(2)),n]}let ei=0;const Sp=Promise.resolve(),vp=()=>ei||(Sp.then(()=>ei=0),ei=Date.now());function bp(e,n){const t=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=t.attached)return;Pn(xp(r,t.value),n,5,[r])};return t.value=e,t.attached=vp(),t}function xp(e,n){if(ge(n)){const t=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{t.call(e),e._stopped=!0},n.map(r=>o=>!o._stopped&&r&&r(o))}else return n}const as=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,_p=(e,n,t,r,o,i)=>{const a=o==="svg";n==="class"?cp(e,r,a):n==="style"?pp(e,t,r):yo(n)?ji(n)||gp(e,n,t,r,i):(n[0]==="."?(n=n.slice(1),!0):n[0]==="^"?(n=n.slice(1),!1):yp(e,n,r,a))?(rs(e,n,r),!e.tagName.includes("-")&&(n==="value"||n==="checked"||n==="selected")&&ts(e,n,r,a,i,n!=="value")):e._isVueCE&&(/[A-Z]/.test(n)||!Le(r))?rs(e,_n(n),r,i,n):(n==="true-value"?e._trueValue=r:n==="false-value"&&(e._falseValue=r),ts(e,n,r,a))};function yp(e,n,t,r){if(r)return!!(n==="innerHTML"||n==="textContent"||n in e&&as(n)&&Ce(t));if(n==="spellcheck"||n==="draggable"||n==="translate"||n==="autocorrect"||n==="sandbox"&&e.tagName==="IFRAME"||n==="form"||n==="list"&&e.tagName==="INPUT"||n==="type"&&e.tagName==="TEXTAREA")return!1;if(n==="width"||n==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return as(n)&&Le(t)?!1:n in e}const _c=new WeakMap,yc=new WeakMap,vo=Symbol("_moveCb"),ss=Symbol("_enterCb"),Ep=e=>(delete e.props.mode,e),Ap=Ep({name:"TransitionGroup",props:je({},Cc,{tag:String,moveClass:String}),setup(e,{slots:n}){const t=da(),r=Fl();let o,i;return jl(()=>{if(!o.length)return;const a=e.moveClass||`${e.name||"v"}-move`;if(!wp(o[0].el,t.vnode.el,a)){o=[];return}o.forEach(Tp),o.forEach(Rp);const s=o.filter(Ip);Pi(t.vnode.el),s.forEach(l=>{const c=l.el,d=c.style;wn(c,a),d.transform=d.webkitTransform=d.transitionDuration="";const u=c[vo]=m=>{m&&m.target!==c||(!m||m.propertyName.endsWith("transform"))&&(c.removeEventListener("transitionend",u),c[vo]=null,et(c,a))};c.addEventListener("transitionend",u)}),o=[]}),()=>{const a=_e(e),s=vc(a);let l=a.tag||Ve;if(o=[],i)for(let c=0;c<i.length;c++){const d=i[c];d.el&&d.el instanceof Element&&(o.push(d),Et(d,Rr(d,s,r,t)),_c.set(d,Ec(d.el)))}i=n.default?ra(n.default()):[];for(let c=0;c<i.length;c++){const d=i[c];d.key!=null&&Et(d,Rr(d,s,r,t))}return Me(l,null,i)}}}),Pp=Ap;function Tp(e){const n=e.el;n[vo]&&n[vo](),n[ss]&&n[ss]()}function Rp(e){yc.set(e,Ec(e.el))}function Ip(e){const n=_c.get(e),t=yc.get(e),r=n.left-t.left,o=n.top-t.top;if(r||o){const i=e.el,a=i.style,s=i.getBoundingClientRect();let l=1,c=1;return i.offsetWidth&&(l=s.width/i.offsetWidth),i.offsetHeight&&(c=s.height/i.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(c)||c===0)&&(c=1),Math.abs(l-1)<.01&&(l=1),Math.abs(c-1)<.01&&(c=1),a.transform=a.webkitTransform=`translate(${r/l}px,${o/c}px)`,a.transitionDuration="0s",e}}function Ec(e){const n=e.getBoundingClientRect();return{left:n.left,top:n.top}}function wp(e,n,t){const r=e.cloneNode(),o=e[Gt];o&&o.forEach(s=>{s.split(/\s+/).forEach(l=>l&&r.classList.remove(l))}),t.split(/\s+/).forEach(s=>s&&r.classList.add(s)),r.style.display="none";const i=n.nodeType===1?n:n.parentNode;i.appendChild(r);const{hasTransform:a}=bc(r);return i.removeChild(r),a}const ls=e=>{const n=e.props["onUpdate:modelValue"]||!1;return ge(n)?t=>to(n,t):n};function Op(e){e.target.composing=!0}function cs(e){const n=e.target;n.composing&&(n.composing=!1,n.dispatchEvent(new Event("input")))}const ni=Symbol("_assign");function ds(e,n,t){return n&&(e=e.trim()),t&&(e=Vi(e)),e}const Dp={created(e,{modifiers:{lazy:n,trim:t,number:r}},o){e[ni]=ls(o);const i=r||o.props&&o.props.type==="number";Dt(e,n?"change":"input",a=>{a.target.composing||e[ni](ds(e.value,t,i))}),(t||i)&&Dt(e,"change",()=>{e.value=ds(e.value,t,i)}),n||(Dt(e,"compositionstart",Op),Dt(e,"compositionend",cs),Dt(e,"change",cs))},mounted(e,{value:n}){e.value=n??""},beforeUpdate(e,{value:n,oldValue:t,modifiers:{lazy:r,trim:o,number:i}},a){if(e[ni]=ls(a),e.composing)return;const s=(i||e.type==="number")&&!/^0\d/.test(e.value)?Vi(e.value):e.value,l=n??"";s!==l&&(document.activeElement===e&&e.type!=="range"&&(r&&n===t||o&&e.value.trim()===l)||(e.value=l))}},Np=["ctrl","shift","alt","meta"],Mp={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,n)=>Np.some(t=>e[`${t}Key`]&&!n.includes(t))},Ti=(e,n)=>{if(!e)return e;const t=e._withMods||(e._withMods={}),r=n.join(".");return t[r]||(t[r]=((o,...i)=>{for(let a=0;a<n.length;a++){const s=Mp[n[a]];if(s&&s(o,n))return}return e(o,...i)}))},Lp=je({patchProp:_p},ip);let us;function kp(){return us||(us=Ff(Lp))}const Fp=((...e)=>{const n=kp().createApp(...e),{mount:t}=n;return n.mount=r=>{const o=Hp(r);if(!o)return;const i=n._component;!Ce(i)&&!i.render&&!i.template&&(i.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const a=t(o,!1,Bp(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),a},n});function Bp(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Hp(e){return Le(e)?document.querySelector(e):e}function zp(e){let n=".",t="__",r="--",o;if(e){let g=e.blockPrefix;g&&(n=g),g=e.elementPrefix,g&&(t=g),g=e.modifierPrefix,g&&(r=g)}const i={install(g){o=g.c;const h=g.context;h.bem={},h.bem.b=null,h.bem.els=null}};function a(g){let h,S;return{before(C){h=C.bem.b,S=C.bem.els,C.bem.els=null},after(C){C.bem.b=h,C.bem.els=S},$({context:C,props:b}){return g=typeof g=="string"?g:g({context:C,props:b}),C.bem.b=g,`${(b==null?void 0:b.bPrefix)||n}${C.bem.b}`}}}function s(g){let h;return{before(S){h=S.bem.els},after(S){S.bem.els=h},$({context:S,props:C}){return g=typeof g=="string"?g:g({context:S,props:C}),S.bem.els=g.split(",").map(b=>b.trim()),S.bem.els.map(b=>`${(C==null?void 0:C.bPrefix)||n}${S.bem.b}${t}${b}`).join(", ")}}}function l(g){return{$({context:h,props:S}){g=typeof g=="string"?g:g({context:h,props:S});const C=g.split(",").map(A=>A.trim());function b(A){return C.map(P=>`&${(S==null?void 0:S.bPrefix)||n}${h.bem.b}${A!==void 0?`${t}${A}`:""}${r}${P}`).join(", ")}const y=h.bem.els;return y!==null?b(y[0]):b()}}}function c(g){return{$({context:h,props:S}){g=typeof g=="string"?g:g({context:h,props:S});const C=h.bem.els;return`&:not(${(S==null?void 0:S.bPrefix)||n}${h.bem.b}${C!==null&&C.length>0?`${t}${C[0]}`:""}${r}${g})`}}}return Object.assign(i,{cB:((...g)=>o(a(g[0]),g[1],g[2])),cE:((...g)=>o(s(g[0]),g[1],g[2])),cM:((...g)=>o(l(g[0]),g[1],g[2])),cNotM:((...g)=>o(c(g[0]),g[1],g[2]))}),i}function Up(e){let n=0;for(let t=0;t<e.length;++t)e[t]==="&"&&++n;return n}const Ac=/\s*,(?![^(]*\))\s*/g,$p=/\s+/g;function jp(e,n){const t=[];return n.split(Ac).forEach(r=>{let o=Up(r);if(o){if(o===1){e.forEach(a=>{t.push(r.replace("&",a))});return}}else{e.forEach(a=>{t.push((a&&a+" ")+r)});return}let i=[r];for(;o--;){const a=[];i.forEach(s=>{e.forEach(l=>{a.push(s.replace("&",l))})}),i=a}i.forEach(a=>t.push(a))}),t}function Wp(e,n){const t=[];return n.split(Ac).forEach(r=>{e.forEach(o=>{t.push((o&&o+" ")+r)})}),t}function Vp(e){let n=[""];return e.forEach(t=>{t=t&&t.trim(),t&&(t.includes("&")?n=jp(n,t):n=Wp(n,t))}),n.join(", ").replace($p," ")}function fs(e){if(!e)return;const n=e.parentElement;n&&n.removeChild(e)}function Lo(e,n){return(n??document.head).querySelector(`style[cssr-id="${e}"]`)}function Gp(e){const n=document.createElement("style");return n.setAttribute("cssr-id",e),n}function Zr(e){return e?/^\s*@(s|m)/.test(e):!1}const Yp=/[A-Z]/g;function Pc(e){return e.replace(Yp,n=>"-"+n.toLowerCase())}function qp(e,n="  "){return typeof e=="object"&&e!==null?` {
`+Object.entries(e).map(t=>n+`  ${Pc(t[0])}: ${t[1]};`).join(`
`)+`
`+n+"}":`: ${e};`}function Kp(e,n,t){return typeof e=="function"?e({context:n.context,props:t}):e}function ps(e,n,t,r){if(!n)return"";const o=Kp(n,t,r);if(!o)return"";if(typeof o=="string")return`${e} {
${o}
}`;const i=Object.keys(o);if(i.length===0)return t.config.keepEmptyBlock?e+` {
}`:"";const a=e?[e+" {"]:[];return i.forEach(s=>{const l=o[s];if(s==="raw"){a.push(`
`+l+`
`);return}s=Pc(s),l!=null&&a.push(`  ${s}${qp(l)}`)}),e&&a.push("}"),a.join(`
`)}function Ri(e,n,t){e&&e.forEach(r=>{if(Array.isArray(r))Ri(r,n,t);else if(typeof r=="function"){const o=r(n);Array.isArray(o)?Ri(o,n,t):o&&t(o)}else r&&t(r)})}function Tc(e,n,t,r,o){const i=e.$;let a="";if(!i||typeof i=="string")Zr(i)?a=i:n.push(i);else if(typeof i=="function"){const c=i({context:r.context,props:o});Zr(c)?a=c:n.push(c)}else if(i.before&&i.before(r.context),!i.$||typeof i.$=="string")Zr(i.$)?a=i.$:n.push(i.$);else if(i.$){const c=i.$({context:r.context,props:o});Zr(c)?a=c:n.push(c)}const s=Vp(n),l=ps(s,e.props,r,o);a?t.push(`${a} {`):l.length&&t.push(l),e.children&&Ri(e.children,{context:r.context,props:o},c=>{if(typeof c=="string"){const d=ps(s,{raw:c},r,o);t.push(d)}else Tc(c,n,t,r,o)}),n.pop(),a&&t.push("}"),i&&i.after&&i.after(r.context)}function Jp(e,n,t){const r=[];return Tc(e,[],r,n,t),r.join(`

`)}function wr(e){for(var n=0,t,r=0,o=e.length;o>=4;++r,o-=4)t=e.charCodeAt(r)&255|(e.charCodeAt(++r)&255)<<8|(e.charCodeAt(++r)&255)<<16|(e.charCodeAt(++r)&255)<<24,t=(t&65535)*1540483477+((t>>>16)*59797<<16),t^=t>>>24,n=(t&65535)*1540483477+((t>>>16)*59797<<16)^(n&65535)*1540483477+((n>>>16)*59797<<16);switch(o){case 3:n^=(e.charCodeAt(r+2)&255)<<16;case 2:n^=(e.charCodeAt(r+1)&255)<<8;case 1:n^=e.charCodeAt(r)&255,n=(n&65535)*1540483477+((n>>>16)*59797<<16)}return n^=n>>>13,n=(n&65535)*1540483477+((n>>>16)*59797<<16),((n^n>>>15)>>>0).toString(36)}typeof window<"u"&&(window.__cssrContext={});function Qp(e,n,t,r){const{els:o}=n;if(t===void 0)o.forEach(fs),n.els=[];else{const i=Lo(t,r);i&&o.includes(i)&&(fs(i),n.els=o.filter(a=>a!==i))}}function hs(e,n){e.push(n)}function Xp(e,n,t,r,o,i,a,s,l){let c;if(t===void 0&&(c=n.render(r),t=wr(c)),l){l.adapter(t,c??n.render(r));return}s===void 0&&(s=document.head);const d=Lo(t,s);if(d!==null&&!i)return d;const u=d??Gp(t);if(c===void 0&&(c=n.render(r)),u.textContent=c,d!==null)return d;if(a){const m=s.querySelector(`meta[name="${a}"]`);if(m)return s.insertBefore(u,m),hs(n.els,u),u}return o?s.insertBefore(u,s.querySelector("style, link")):s.appendChild(u),hs(n.els,u),u}function Zp(e){return Jp(this,this.instance,e)}function eh(e={}){const{id:n,ssr:t,props:r,head:o=!1,force:i=!1,anchorMetaName:a,parent:s}=e;return Xp(this.instance,this,n,r,o,i,a,s,t)}function nh(e={}){const{id:n,parent:t}=e;Qp(this.instance,this,n,t)}const eo=function(e,n,t,r){return{instance:e,$:n,props:t,children:r,els:[],render:Zp,mount:eh,unmount:nh}},th=function(e,n,t,r){return Array.isArray(n)?eo(e,{$:null},null,n):Array.isArray(t)?eo(e,n,null,t):Array.isArray(r)?eo(e,n,t,r):eo(e,n,t,null)};function rh(e={}){const n={c:((...t)=>th(n,...t)),use:(t,...r)=>t.install(n,...r),find:Lo,context:{},config:e};return n}function oh(e,n){if(e===void 0)return!1;if(n){const{context:{ids:t}}=n;return t.has(e)}return Lo(e)!==null}const ih="n",ah=`.${ih}-`,sh="__",lh="--",Rc=rh(),Ic=zp({blockPrefix:ah,elementPrefix:sh,modifierPrefix:lh});Rc.use(Ic);const{c:Pe,find:Vx}=Rc,{cB:Ze,cE:Ne,cM:Je,cNotM:wc}=Ic,Gx=(...e)=>Pe(">",[Ze(...e)]);function Xn(e,n){return e+(n==="default"?"":n.replace(/^[a-z]/,t=>t.toUpperCase()))}function ms(e,n){let{target:t}=e;for(;t;){if(t.dataset&&t.dataset[n]!==void 0)return!0;t=t.parentElement}return!1}const gs={aliceblue:"#F0F8FF",antiquewhite:"#FAEBD7",aqua:"#0FF",aquamarine:"#7FFFD4",azure:"#F0FFFF",beige:"#F5F5DC",bisque:"#FFE4C4",black:"#000",blanchedalmond:"#FFEBCD",blue:"#00F",blueviolet:"#8A2BE2",brown:"#A52A2A",burlywood:"#DEB887",cadetblue:"#5F9EA0",chartreuse:"#7FFF00",chocolate:"#D2691E",coral:"#FF7F50",cornflowerblue:"#6495ED",cornsilk:"#FFF8DC",crimson:"#DC143C",cyan:"#0FF",darkblue:"#00008B",darkcyan:"#008B8B",darkgoldenrod:"#B8860B",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",darkgreen:"#006400",darkkhaki:"#BDB76B",darkmagenta:"#8B008B",darkolivegreen:"#556B2F",darkorange:"#FF8C00",darkorchid:"#9932CC",darkred:"#8B0000",darksalmon:"#E9967A",darkseagreen:"#8FBC8F",darkslateblue:"#483D8B",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",darkturquoise:"#00CED1",darkviolet:"#9400D3",deeppink:"#FF1493",deepskyblue:"#00BFFF",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1E90FF",firebrick:"#B22222",floralwhite:"#FFFAF0",forestgreen:"#228B22",fuchsia:"#F0F",gainsboro:"#DCDCDC",ghostwhite:"#F8F8FF",gold:"#FFD700",goldenrod:"#DAA520",gray:"#808080",grey:"#808080",green:"#008000",greenyellow:"#ADFF2F",honeydew:"#F0FFF0",hotpink:"#FF69B4",indianred:"#CD5C5C",indigo:"#4B0082",ivory:"#FFFFF0",khaki:"#F0E68C",lavender:"#E6E6FA",lavenderblush:"#FFF0F5",lawngreen:"#7CFC00",lemonchiffon:"#FFFACD",lightblue:"#ADD8E6",lightcoral:"#F08080",lightcyan:"#E0FFFF",lightgoldenrodyellow:"#FAFAD2",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",lightgreen:"#90EE90",lightpink:"#FFB6C1",lightsalmon:"#FFA07A",lightseagreen:"#20B2AA",lightskyblue:"#87CEFA",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#B0C4DE",lightyellow:"#FFFFE0",lime:"#0F0",limegreen:"#32CD32",linen:"#FAF0E6",magenta:"#F0F",maroon:"#800000",mediumaquamarine:"#66CDAA",mediumblue:"#0000CD",mediumorchid:"#BA55D3",mediumpurple:"#9370DB",mediumseagreen:"#3CB371",mediumslateblue:"#7B68EE",mediumspringgreen:"#00FA9A",mediumturquoise:"#48D1CC",mediumvioletred:"#C71585",midnightblue:"#191970",mintcream:"#F5FFFA",mistyrose:"#FFE4E1",moccasin:"#FFE4B5",navajowhite:"#FFDEAD",navy:"#000080",oldlace:"#FDF5E6",olive:"#808000",olivedrab:"#6B8E23",orange:"#FFA500",orangered:"#FF4500",orchid:"#DA70D6",palegoldenrod:"#EEE8AA",palegreen:"#98FB98",paleturquoise:"#AFEEEE",palevioletred:"#DB7093",papayawhip:"#FFEFD5",peachpuff:"#FFDAB9",peru:"#CD853F",pink:"#FFC0CB",plum:"#DDA0DD",powderblue:"#B0E0E6",purple:"#800080",rebeccapurple:"#663399",red:"#F00",rosybrown:"#BC8F8F",royalblue:"#4169E1",saddlebrown:"#8B4513",salmon:"#FA8072",sandybrown:"#F4A460",seagreen:"#2E8B57",seashell:"#FFF5EE",sienna:"#A0522D",silver:"#C0C0C0",skyblue:"#87CEEB",slateblue:"#6A5ACD",slategray:"#708090",slategrey:"#708090",snow:"#FFFAFA",springgreen:"#00FF7F",steelblue:"#4682B4",tan:"#D2B48C",teal:"#008080",thistle:"#D8BFD8",tomato:"#FF6347",turquoise:"#40E0D0",violet:"#EE82EE",wheat:"#F5DEB3",white:"#FFF",whitesmoke:"#F5F5F5",yellow:"#FF0",yellowgreen:"#9ACD32",transparent:"#0000"};function ch(e,n,t){n/=100,t/=100;let r=(o,i=(o+e/60)%6)=>t-t*n*Math.max(Math.min(i,4-i,1),0);return[r(5)*255,r(3)*255,r(1)*255]}function dh(e,n,t){n/=100,t/=100;let r=n*Math.min(t,1-t),o=(i,a=(i+e/30)%12)=>t-r*Math.max(Math.min(a-3,9-a,1),-1);return[o(0)*255,o(8)*255,o(4)*255]}const Ln="^\\s*",kn="\\s*$",ct="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))%\\s*",Cn="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))\\s*",Ct="([0-9A-Fa-f])",St="([0-9A-Fa-f]{2})",Oc=new RegExp(`${Ln}hsl\\s*\\(${Cn},${ct},${ct}\\)${kn}`),Dc=new RegExp(`${Ln}hsv\\s*\\(${Cn},${ct},${ct}\\)${kn}`),Nc=new RegExp(`${Ln}hsla\\s*\\(${Cn},${ct},${ct},${Cn}\\)${kn}`),Mc=new RegExp(`${Ln}hsva\\s*\\(${Cn},${ct},${ct},${Cn}\\)${kn}`),uh=new RegExp(`${Ln}rgb\\s*\\(${Cn},${Cn},${Cn}\\)${kn}`),fh=new RegExp(`${Ln}rgba\\s*\\(${Cn},${Cn},${Cn},${Cn}\\)${kn}`),ph=new RegExp(`${Ln}#${Ct}${Ct}${Ct}${kn}`),hh=new RegExp(`${Ln}#${St}${St}${St}${kn}`),mh=new RegExp(`${Ln}#${Ct}${Ct}${Ct}${Ct}${kn}`),gh=new RegExp(`${Ln}#${St}${St}${St}${St}${kn}`);function pn(e){return parseInt(e,16)}function Ch(e){try{let n;if(n=Nc.exec(e))return[bo(n[1]),ot(n[5]),ot(n[9]),yt(n[13])];if(n=Oc.exec(e))return[bo(n[1]),ot(n[5]),ot(n[9]),1];throw new Error(`[seemly/hsla]: Invalid color value ${e}.`)}catch(n){throw n}}function Sh(e){try{let n;if(n=Mc.exec(e))return[bo(n[1]),ot(n[5]),ot(n[9]),yt(n[13])];if(n=Dc.exec(e))return[bo(n[1]),ot(n[5]),ot(n[9]),1];throw new Error(`[seemly/hsva]: Invalid color value ${e}.`)}catch(n){throw n}}function Yn(e){try{let n;if(n=hh.exec(e))return[pn(n[1]),pn(n[2]),pn(n[3]),1];if(n=uh.exec(e))return[ln(n[1]),ln(n[5]),ln(n[9]),1];if(n=fh.exec(e))return[ln(n[1]),ln(n[5]),ln(n[9]),yt(n[13])];if(n=ph.exec(e))return[pn(n[1]+n[1]),pn(n[2]+n[2]),pn(n[3]+n[3]),1];if(n=gh.exec(e))return[pn(n[1]),pn(n[2]),pn(n[3]),yt(pn(n[4])/255)];if(n=mh.exec(e))return[pn(n[1]+n[1]),pn(n[2]+n[2]),pn(n[3]+n[3]),yt(pn(n[4]+n[4])/255)];if(e in gs)return Yn(gs[e]);if(Oc.test(e)||Nc.test(e)){const[t,r,o,i]=Ch(e);return[...dh(t,r,o),i]}else if(Dc.test(e)||Mc.test(e)){const[t,r,o,i]=Sh(e);return[...ch(t,r,o),i]}throw new Error(`[seemly/rgba]: Invalid color value ${e}.`)}catch(n){throw n}}function vh(e){return e>1?1:e<0?0:e}function Ii(e,n,t,r){return`rgba(${ln(e)}, ${ln(n)}, ${ln(t)}, ${vh(r)})`}function ti(e,n,t,r,o){return ln((e*n*(1-r)+t*r)/o)}function de(e,n){Array.isArray(e)||(e=Yn(e)),Array.isArray(n)||(n=Yn(n));const t=e[3],r=n[3],o=yt(t+r-t*r);return Ii(ti(e[0],t,n[0],r,o),ti(e[1],t,n[1],r,o),ti(e[2],t,n[2],r,o),o)}function le(e,n){const[t,r,o,i=1]=Array.isArray(e)?e:Yn(e);return typeof n.alpha=="number"?Ii(t,r,o,n.alpha):Ii(t,r,o,i)}function ze(e,n){const[t,r,o,i=1]=Array.isArray(e)?e:Yn(e),{lightness:a=1,alpha:s=1}=n;return bh([t*a,r*a,o*a,i*s])}function yt(e){const n=Math.round(Number(e)*100)/100;return n>1?1:n<0?0:n}function bo(e){const n=Math.round(Number(e));return n>=360||n<0?0:n}function ln(e){const n=Math.round(Number(e));return n>255?255:n<0?0:n}function ot(e){const n=Math.round(Number(e));return n>100?100:n<0?0:n}function bh(e){const[n,t,r]=e;return 3 in e?`rgba(${ln(n)}, ${ln(t)}, ${ln(r)}, ${yt(e[3])})`:`rgba(${ln(n)}, ${ln(t)}, ${ln(r)}, 1)`}function Lc(e=8){return Math.random().toString(16).slice(2,2+e)}function xh(e){const n=De(!!e.value);if(n.value)return Ut(n);const t=_t(e,r=>{r&&(n.value=!0,t())});return Ut(n)}function wi(e){const n=ve(e),t=De(n.value);return _t(n,r=>{t.value=r}),typeof e=="function"?t:{__v_isRef:!0,get value(){return t.value},set value(r){e.set(r)}}}function _h(e,n){return _t(e,t=>{t!==void 0&&(n.value=t)}),ve(()=>e.value===void 0?n.value:e.value)}function yh(){const e=De(!1);return Jt(()=>{e.value=!0}),Ut(e)}function Yx(e){return e}const Eh="@css-render/vue3-ssr";function Ah(e,n){return`<style cssr-id="${e}">
${n}
</style>`}function Ph(e,n,t){const{styles:r,ids:o}=t;o.has(e)||r!==null&&(o.add(e),r.push(Ah(e,n)))}const Th=typeof document<"u";function ko(){if(Th)return;const e=Ye(Eh,null);if(e!==null)return{adapter:(n,t)=>Ph(n,t,e),context:e}}function Rh(e,n){console.error(`[naive/${e}]: ${n}`)}function kc(e,n){throw new Error(`[naive/${e}]: ${n}`)}function fr(e,...n){if(Array.isArray(e))e.forEach(t=>fr(t,...n));else return e(...n)}function Ih(e,n=[],t){const r={};return Object.getOwnPropertyNames(e).forEach(i=>{n.includes(i)||(r[i]=e[i])}),Object.assign(r,t)}function wh(e,...n){return typeof e=="function"?e(...n):typeof e=="string"?go(e):typeof e=="number"?go(String(e)):null}function Qt(e){return e.some(n=>Wt(n)?!(n.type===en||n.type===Ve&&!Qt(n.children)):!0)?e:null}function qx(e,n){return e&&Qt(e())||n()}function Cs(e,n,t){return e&&Qt(e(n))||t(n)}function Kx(e,n){const t=e&&Qt(e());return n(t||null)}function Oh(e,n,t){const r=e&&Qt(e(n));return t(r||null)}function Jx(e){return!(e&&Qt(e()))}const dt="n-config-provider",Oi="n";function Fo(e={},n={defaultBordered:!0}){const t=Ye(dt,null);return{inlineThemeDisabled:t==null?void 0:t.inlineThemeDisabled,mergedRtlRef:t==null?void 0:t.mergedRtlRef,mergedComponentPropsRef:t==null?void 0:t.mergedComponentPropsRef,mergedBreakpointsRef:t==null?void 0:t.mergedBreakpointsRef,mergedBorderedRef:ve(()=>{var r,o;const{bordered:i}=e;return i!==void 0?i:(o=(r=t==null?void 0:t.mergedBorderedRef.value)!==null&&r!==void 0?r:n.defaultBordered)!==null&&o!==void 0?o:!0}),mergedClsPrefixRef:t?t.mergedClsPrefixRef:El(Oi),namespaceRef:ve(()=>t==null?void 0:t.mergedNamespaceRef.value)}}function Fc(e,n,t,r){t||kc("useThemeClass","cssVarsRef is not passed");const o=Ye(dt,null),i=o==null?void 0:o.mergedThemeHashRef,a=o==null?void 0:o.styleMountTarget,s=De(""),l=ko();let c;const d=`__${e}`,u=()=>{let m=d;const p=n?n.value:void 0,g=i==null?void 0:i.value;g&&(m+=`-${g}`),p&&(m+=`-${p}`);const{themeOverrides:h,builtinThemeOverrides:S}=r;h&&(m+=`-${wr(JSON.stringify(h))}`),S&&(m+=`-${wr(JSON.stringify(S))}`),s.value=m,c=()=>{const C=t.value;let b="";for(const y in C)b+=`${y}: ${C[y]};`;Pe(`.${m}`,b).mount({id:m,ssr:l,parent:a}),c=void 0}};return na(()=>{u()}),{themeClass:s,onRender:()=>{c==null||c()}}}var Bc=typeof global=="object"&&global&&global.Object===Object&&global,Dh=typeof self=="object"&&self&&self.Object===Object&&self,Xt=Bc||Dh||Function("return this")(),Yt=Xt.Symbol,Hc=Object.prototype,Nh=Hc.hasOwnProperty,Mh=Hc.toString,cr=Yt?Yt.toStringTag:void 0;function Lh(e){var n=Nh.call(e,cr),t=e[cr];try{e[cr]=void 0;var r=!0}catch{}var o=Mh.call(e);return r&&(n?e[cr]=t:delete e[cr]),o}var kh=Object.prototype,Fh=kh.toString;function Bh(e){return Fh.call(e)}var Hh="[object Null]",zh="[object Undefined]",Ss=Yt?Yt.toStringTag:void 0;function Ur(e){return e==null?e===void 0?zh:Hh:Ss&&Ss in Object(e)?Lh(e):Bh(e)}function Zt(e){return e!=null&&typeof e=="object"}var Uh="[object Symbol]";function $h(e){return typeof e=="symbol"||Zt(e)&&Ur(e)==Uh}function jh(e,n){for(var t=-1,r=e==null?0:e.length,o=Array(r);++t<r;)o[t]=n(e[t],t,e);return o}var xo=Array.isArray,vs=Yt?Yt.prototype:void 0,bs=vs?vs.toString:void 0;function zc(e){if(typeof e=="string")return e;if(xo(e))return jh(e,zc)+"";if($h(e))return bs?bs.call(e):"";var n=e+"";return n=="0"&&1/e==-1/0?"-0":n}function Tt(e){var n=typeof e;return e!=null&&(n=="object"||n=="function")}function Uc(e){return e}var Wh="[object AsyncFunction]",Vh="[object Function]",Gh="[object GeneratorFunction]",Yh="[object Proxy]";function ua(e){if(!Tt(e))return!1;var n=Ur(e);return n==Vh||n==Gh||n==Wh||n==Yh}var ri=Xt["__core-js_shared__"],xs=(function(){var e=/[^.]+$/.exec(ri&&ri.keys&&ri.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""})();function qh(e){return!!xs&&xs in e}var Kh=Function.prototype,Jh=Kh.toString;function Qh(e){if(e!=null){try{return Jh.call(e)}catch{}try{return e+""}catch{}}return""}var Xh=/[\\^$.*+?()[\]{}|]/g,Zh=/^\[object .+?Constructor\]$/,em=Function.prototype,nm=Object.prototype,tm=em.toString,rm=nm.hasOwnProperty,om=RegExp("^"+tm.call(rm).replace(Xh,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function im(e){if(!Tt(e)||qh(e))return!1;var n=ua(e)?om:Zh;return n.test(Qh(e))}function am(e,n){return e==null?void 0:e[n]}function fa(e,n){var t=am(e,n);return im(t)?t:void 0}var _s=Object.create,sm=(function(){function e(){}return function(n){if(!Tt(n))return{};if(_s)return _s(n);e.prototype=n;var t=new e;return e.prototype=void 0,t}})();function lm(e,n,t){switch(t.length){case 0:return e.call(n);case 1:return e.call(n,t[0]);case 2:return e.call(n,t[0],t[1]);case 3:return e.call(n,t[0],t[1],t[2])}return e.apply(n,t)}function cm(e,n){var t=-1,r=e.length;for(n||(n=Array(r));++t<r;)n[t]=e[t];return n}var dm=800,um=16,fm=Date.now;function pm(e){var n=0,t=0;return function(){var r=fm(),o=um-(r-t);if(t=r,o>0){if(++n>=dm)return arguments[0]}else n=0;return e.apply(void 0,arguments)}}function hm(e){return function(){return e}}var _o=(function(){try{var e=fa(Object,"defineProperty");return e({},"",{}),e}catch{}})(),mm=_o?function(e,n){return _o(e,"toString",{configurable:!0,enumerable:!1,value:hm(n),writable:!0})}:Uc,gm=pm(mm),Cm=9007199254740991,Sm=/^(?:0|[1-9]\d*)$/;function $c(e,n){var t=typeof e;return n=n??Cm,!!n&&(t=="number"||t!="symbol"&&Sm.test(e))&&e>-1&&e%1==0&&e<n}function pa(e,n,t){n=="__proto__"&&_o?_o(e,n,{configurable:!0,enumerable:!0,value:t,writable:!0}):e[n]=t}function Bo(e,n){return e===n||e!==e&&n!==n}var vm=Object.prototype,bm=vm.hasOwnProperty;function xm(e,n,t){var r=e[n];(!(bm.call(e,n)&&Bo(r,t))||t===void 0&&!(n in e))&&pa(e,n,t)}function _m(e,n,t,r){var o=!t;t||(t={});for(var i=-1,a=n.length;++i<a;){var s=n[i],l=void 0;l===void 0&&(l=e[s]),o?pa(t,s,l):xm(t,s,l)}return t}var ys=Math.max;function ym(e,n,t){return n=ys(n===void 0?e.length-1:n,0),function(){for(var r=arguments,o=-1,i=ys(r.length-n,0),a=Array(i);++o<i;)a[o]=r[n+o];o=-1;for(var s=Array(n+1);++o<n;)s[o]=r[o];return s[n]=t(a),lm(e,this,s)}}function Em(e,n){return gm(ym(e,n,Uc),e+"")}var Am=9007199254740991;function jc(e){return typeof e=="number"&&e>-1&&e%1==0&&e<=Am}function ha(e){return e!=null&&jc(e.length)&&!ua(e)}function Pm(e,n,t){if(!Tt(t))return!1;var r=typeof n;return(r=="number"?ha(t)&&$c(n,t.length):r=="string"&&n in t)?Bo(t[n],e):!1}function Tm(e){return Em(function(n,t){var r=-1,o=t.length,i=o>1?t[o-1]:void 0,a=o>2?t[2]:void 0;for(i=e.length>3&&typeof i=="function"?(o--,i):void 0,a&&Pm(t[0],t[1],a)&&(i=o<3?void 0:i,o=1),n=Object(n);++r<o;){var s=t[r];s&&e(n,s,r,i)}return n})}var Rm=Object.prototype;function Wc(e){var n=e&&e.constructor,t=typeof n=="function"&&n.prototype||Rm;return e===t}function Im(e,n){for(var t=-1,r=Array(e);++t<e;)r[t]=n(t);return r}var wm="[object Arguments]";function Es(e){return Zt(e)&&Ur(e)==wm}var Vc=Object.prototype,Om=Vc.hasOwnProperty,Dm=Vc.propertyIsEnumerable,Di=Es((function(){return arguments})())?Es:function(e){return Zt(e)&&Om.call(e,"callee")&&!Dm.call(e,"callee")};function Nm(){return!1}var Gc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,As=Gc&&typeof module=="object"&&module&&!module.nodeType&&module,Mm=As&&As.exports===Gc,Ps=Mm?Xt.Buffer:void 0,Lm=Ps?Ps.isBuffer:void 0,Yc=Lm||Nm,km="[object Arguments]",Fm="[object Array]",Bm="[object Boolean]",Hm="[object Date]",zm="[object Error]",Um="[object Function]",$m="[object Map]",jm="[object Number]",Wm="[object Object]",Vm="[object RegExp]",Gm="[object Set]",Ym="[object String]",qm="[object WeakMap]",Km="[object ArrayBuffer]",Jm="[object DataView]",Qm="[object Float32Array]",Xm="[object Float64Array]",Zm="[object Int8Array]",eg="[object Int16Array]",ng="[object Int32Array]",tg="[object Uint8Array]",rg="[object Uint8ClampedArray]",og="[object Uint16Array]",ig="[object Uint32Array]",Oe={};Oe[Qm]=Oe[Xm]=Oe[Zm]=Oe[eg]=Oe[ng]=Oe[tg]=Oe[rg]=Oe[og]=Oe[ig]=!0;Oe[km]=Oe[Fm]=Oe[Km]=Oe[Bm]=Oe[Jm]=Oe[Hm]=Oe[zm]=Oe[Um]=Oe[$m]=Oe[jm]=Oe[Wm]=Oe[Vm]=Oe[Gm]=Oe[Ym]=Oe[qm]=!1;function ag(e){return Zt(e)&&jc(e.length)&&!!Oe[Ur(e)]}function sg(e){return function(n){return e(n)}}var qc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,xr=qc&&typeof module=="object"&&module&&!module.nodeType&&module,lg=xr&&xr.exports===qc,oi=lg&&Bc.process,Ts=(function(){try{var e=xr&&xr.require&&xr.require("util").types;return e||oi&&oi.binding&&oi.binding("util")}catch{}})(),Rs=Ts&&Ts.isTypedArray,Kc=Rs?sg(Rs):ag,cg=Object.prototype,dg=cg.hasOwnProperty;function ug(e,n){var t=xo(e),r=!t&&Di(e),o=!t&&!r&&Yc(e),i=!t&&!r&&!o&&Kc(e),a=t||r||o||i,s=a?Im(e.length,String):[],l=s.length;for(var c in e)(n||dg.call(e,c))&&!(a&&(c=="length"||o&&(c=="offset"||c=="parent")||i&&(c=="buffer"||c=="byteLength"||c=="byteOffset")||$c(c,l)))&&s.push(c);return s}function fg(e,n){return function(t){return e(n(t))}}function pg(e){var n=[];if(e!=null)for(var t in Object(e))n.push(t);return n}var hg=Object.prototype,mg=hg.hasOwnProperty;function gg(e){if(!Tt(e))return pg(e);var n=Wc(e),t=[];for(var r in e)r=="constructor"&&(n||!mg.call(e,r))||t.push(r);return t}function Jc(e){return ha(e)?ug(e,!0):gg(e)}var Or=fa(Object,"create");function Cg(){this.__data__=Or?Or(null):{},this.size=0}function Sg(e){var n=this.has(e)&&delete this.__data__[e];return this.size-=n?1:0,n}var vg="__lodash_hash_undefined__",bg=Object.prototype,xg=bg.hasOwnProperty;function _g(e){var n=this.__data__;if(Or){var t=n[e];return t===vg?void 0:t}return xg.call(n,e)?n[e]:void 0}var yg=Object.prototype,Eg=yg.hasOwnProperty;function Ag(e){var n=this.__data__;return Or?n[e]!==void 0:Eg.call(n,e)}var Pg="__lodash_hash_undefined__";function Tg(e,n){var t=this.__data__;return this.size+=this.has(e)?0:1,t[e]=Or&&n===void 0?Pg:n,this}function At(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}At.prototype.clear=Cg;At.prototype.delete=Sg;At.prototype.get=_g;At.prototype.has=Ag;At.prototype.set=Tg;function Rg(){this.__data__=[],this.size=0}function Ho(e,n){for(var t=e.length;t--;)if(Bo(e[t][0],n))return t;return-1}var Ig=Array.prototype,wg=Ig.splice;function Og(e){var n=this.__data__,t=Ho(n,e);if(t<0)return!1;var r=n.length-1;return t==r?n.pop():wg.call(n,t,1),--this.size,!0}function Dg(e){var n=this.__data__,t=Ho(n,e);return t<0?void 0:n[t][1]}function Ng(e){return Ho(this.__data__,e)>-1}function Mg(e,n){var t=this.__data__,r=Ho(t,e);return r<0?(++this.size,t.push([e,n])):t[r][1]=n,this}function Kn(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}Kn.prototype.clear=Rg;Kn.prototype.delete=Og;Kn.prototype.get=Dg;Kn.prototype.has=Ng;Kn.prototype.set=Mg;var Qc=fa(Xt,"Map");function Lg(){this.size=0,this.__data__={hash:new At,map:new(Qc||Kn),string:new At}}function kg(e){var n=typeof e;return n=="string"||n=="number"||n=="symbol"||n=="boolean"?e!=="__proto__":e===null}function zo(e,n){var t=e.__data__;return kg(n)?t[typeof n=="string"?"string":"hash"]:t.map}function Fg(e){var n=zo(this,e).delete(e);return this.size-=n?1:0,n}function Bg(e){return zo(this,e).get(e)}function Hg(e){return zo(this,e).has(e)}function zg(e,n){var t=zo(this,e),r=t.size;return t.set(e,n),this.size+=t.size==r?0:1,this}function er(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}er.prototype.clear=Lg;er.prototype.delete=Fg;er.prototype.get=Bg;er.prototype.has=Hg;er.prototype.set=zg;function Ug(e){return e==null?"":zc(e)}var Xc=fg(Object.getPrototypeOf,Object),$g="[object Object]",jg=Function.prototype,Wg=Object.prototype,Zc=jg.toString,Vg=Wg.hasOwnProperty,Gg=Zc.call(Object);function Yg(e){if(!Zt(e)||Ur(e)!=$g)return!1;var n=Xc(e);if(n===null)return!0;var t=Vg.call(n,"constructor")&&n.constructor;return typeof t=="function"&&t instanceof t&&Zc.call(t)==Gg}function qg(e,n,t){var r=-1,o=e.length;n<0&&(n=-n>o?0:o+n),t=t>o?o:t,t<0&&(t+=o),o=n>t?0:t-n>>>0,n>>>=0;for(var i=Array(o);++r<o;)i[r]=e[r+n];return i}function Kg(e,n,t){var r=e.length;return t=t===void 0?r:t,!n&&t>=r?e:qg(e,n,t)}var Jg="\\ud800-\\udfff",Qg="\\u0300-\\u036f",Xg="\\ufe20-\\ufe2f",Zg="\\u20d0-\\u20ff",e0=Qg+Xg+Zg,n0="\\ufe0e\\ufe0f",t0="\\u200d",r0=RegExp("["+t0+Jg+e0+n0+"]");function ed(e){return r0.test(e)}function o0(e){return e.split("")}var nd="\\ud800-\\udfff",i0="\\u0300-\\u036f",a0="\\ufe20-\\ufe2f",s0="\\u20d0-\\u20ff",l0=i0+a0+s0,c0="\\ufe0e\\ufe0f",d0="["+nd+"]",Ni="["+l0+"]",Mi="\\ud83c[\\udffb-\\udfff]",u0="(?:"+Ni+"|"+Mi+")",td="[^"+nd+"]",rd="(?:\\ud83c[\\udde6-\\uddff]){2}",od="[\\ud800-\\udbff][\\udc00-\\udfff]",f0="\\u200d",id=u0+"?",ad="["+c0+"]?",p0="(?:"+f0+"(?:"+[td,rd,od].join("|")+")"+ad+id+")*",h0=ad+id+p0,m0="(?:"+[td+Ni+"?",Ni,rd,od,d0].join("|")+")",g0=RegExp(Mi+"(?="+Mi+")|"+m0+h0,"g");function C0(e){return e.match(g0)||[]}function S0(e){return ed(e)?C0(e):o0(e)}function v0(e){return function(n){n=Ug(n);var t=ed(n)?S0(n):void 0,r=t?t[0]:n.charAt(0),o=t?Kg(t,1).join(""):n.slice(1);return r[e]()+o}}var b0=v0("toUpperCase");function x0(){this.__data__=new Kn,this.size=0}function _0(e){var n=this.__data__,t=n.delete(e);return this.size=n.size,t}function y0(e){return this.__data__.get(e)}function E0(e){return this.__data__.has(e)}var A0=200;function P0(e,n){var t=this.__data__;if(t instanceof Kn){var r=t.__data__;if(!Qc||r.length<A0-1)return r.push([e,n]),this.size=++t.size,this;t=this.__data__=new er(r)}return t.set(e,n),this.size=t.size,this}function nr(e){var n=this.__data__=new Kn(e);this.size=n.size}nr.prototype.clear=x0;nr.prototype.delete=_0;nr.prototype.get=y0;nr.prototype.has=E0;nr.prototype.set=P0;var sd=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Is=sd&&typeof module=="object"&&module&&!module.nodeType&&module,T0=Is&&Is.exports===sd,ws=T0?Xt.Buffer:void 0;ws&&ws.allocUnsafe;function R0(e,n){return e.slice()}var Os=Xt.Uint8Array;function I0(e){var n=new e.constructor(e.byteLength);return new Os(n).set(new Os(e)),n}function w0(e,n){var t=I0(e.buffer);return new e.constructor(t,e.byteOffset,e.length)}function O0(e){return typeof e.constructor=="function"&&!Wc(e)?sm(Xc(e)):{}}function D0(e){return function(n,t,r){for(var o=-1,i=Object(n),a=r(n),s=a.length;s--;){var l=a[++o];if(t(i[l],l,i)===!1)break}return n}}var N0=D0();function Li(e,n,t){(t!==void 0&&!Bo(e[n],t)||t===void 0&&!(n in e))&&pa(e,n,t)}function M0(e){return Zt(e)&&ha(e)}function ki(e,n){if(!(n==="constructor"&&typeof e[n]=="function")&&n!="__proto__")return e[n]}function L0(e){return _m(e,Jc(e))}function k0(e,n,t,r,o,i,a){var s=ki(e,t),l=ki(n,t),c=a.get(l);if(c){Li(e,t,c);return}var d=i?i(s,l,t+"",e,n,a):void 0,u=d===void 0;if(u){var m=xo(l),p=!m&&Yc(l),g=!m&&!p&&Kc(l);d=l,m||p||g?xo(s)?d=s:M0(s)?d=cm(s):p?(u=!1,d=R0(l)):g?(u=!1,d=w0(l)):d=[]:Yg(l)||Di(l)?(d=s,Di(s)?d=L0(s):(!Tt(s)||ua(s))&&(d=O0(l))):u=!1}u&&(a.set(l,d),o(d,l,r,i,a),a.delete(l)),Li(e,t,d)}function ld(e,n,t,r,o){e!==n&&N0(n,function(i,a){if(o||(o=new nr),Tt(i))k0(e,n,a,t,ld,r,o);else{var s=r?r(ki(e,a),i,a+"",e,n,o):void 0;s===void 0&&(s=i),Li(e,a,s)}},Jc)}var pr=Tm(function(e,n,t){ld(e,n,t)});const Dr="naive-ui-style";function ma(e,n,t){if(!n)return;const r=ko(),o=ve(()=>{const{value:s}=n;if(!s)return;const l=s[e];if(l)return l}),i=Ye(dt,null),a=()=>{na(()=>{const{value:s}=t,l=`${s}${e}Rtl`;if(oh(l,r))return;const{value:c}=o;c&&c.style.mount({id:l,head:!0,anchorMetaName:Dr,props:{bPrefix:s?`.${s}-`:void 0},ssr:r,parent:i==null?void 0:i.styleMountTarget})})};return r?a():Oo(a),o}const $r={fontFamily:'v-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',fontFamilyMono:"v-mono, SFMono-Regular, Menlo, Consolas, Courier, monospace",fontWeight:"400",fontWeightStrong:"500",cubicBezierEaseInOut:"cubic-bezier(.4, 0, .2, 1)",cubicBezierEaseOut:"cubic-bezier(0, 0, .2, 1)",cubicBezierEaseIn:"cubic-bezier(.4, 0, 1, 1)",borderRadius:"3px",borderRadiusSmall:"2px",fontSize:"14px",fontSizeMini:"12px",fontSizeTiny:"12px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",lineHeight:"1.6",heightMini:"16px",heightTiny:"22px",heightSmall:"28px",heightMedium:"34px",heightLarge:"40px",heightHuge:"46px"},{fontSize:F0,fontFamily:B0,lineHeight:H0}=$r,cd=Pe("body",`
 margin: 0;
 font-size: ${F0};
 font-family: ${B0};
 line-height: ${H0};
 -webkit-text-size-adjust: 100%;
 -webkit-tap-highlight-color: transparent;
`,[Pe("input",`
 font-family: inherit;
 font-size: inherit;
 `)]);function ga(e,n,t){if(!n)return;const r=ko(),o=Ye(dt,null),i=()=>{const a=t.value;n.mount({id:a===void 0?e:a+e,head:!0,anchorMetaName:Dr,props:{bPrefix:a?`.${a}-`:void 0},ssr:r,parent:o==null?void 0:o.styleMountTarget}),o!=null&&o.preflightStyleDisabled||cd.mount({id:"n-global",head:!0,anchorMetaName:Dr,ssr:r,parent:o==null?void 0:o.styleMountTarget})};r?i():Oo(i)}function jr(e,n,t,r,o,i){const a=ko(),s=Ye(dt,null);if(t){const c=()=>{const d=i==null?void 0:i.value;t.mount({id:d===void 0?n:d+n,head:!0,props:{bPrefix:d?`.${d}-`:void 0},anchorMetaName:Dr,ssr:a,parent:s==null?void 0:s.styleMountTarget}),s!=null&&s.preflightStyleDisabled||cd.mount({id:"n-global",head:!0,anchorMetaName:Dr,ssr:a,parent:s==null?void 0:s.styleMountTarget})};a?c():Oo(c)}return ve(()=>{var c;const{theme:{common:d,self:u,peers:m={}}={},themeOverrides:p={},builtinThemeOverrides:g={}}=o,{common:h,peers:S}=p,{common:C=void 0,[e]:{common:b=void 0,self:y=void 0,peers:A={}}={}}=(s==null?void 0:s.mergedThemeRef.value)||{},{common:P=void 0,[e]:N={}}=(s==null?void 0:s.mergedThemeOverridesRef.value)||{},{common:F,peers:U={}}=N,D=pr({},d||b||C||r.common,P,F,h),j=pr((c=u||y||r.self)===null||c===void 0?void 0:c(D),g,N,p);return{common:D,self:j,peers:pr({},r.peers,A,m),peerOverrides:pr({},g.peers,U,S)}})}jr.props={theme:Object,themeOverrides:Object,builtinThemeOverrides:Object};const z0=Ze("base-icon",`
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
 `)]),Ca=qe({name:"BaseIcon",props:{role:String,ariaLabel:String,ariaDisabled:{type:Boolean,default:void 0},ariaHidden:{type:Boolean,default:void 0},clsPrefix:{type:String,required:!0},onClick:Function,onMousedown:Function,onMouseup:Function},setup(e){ga("-base-icon",z0,kr(e,"clsPrefix"))},render(){return te("i",{class:`${this.clsPrefix}-base-icon`,onClick:this.onClick,onMousedown:this.onMousedown,onMouseup:this.onMouseup,role:this.role,"aria-label":this.ariaLabel,"aria-hidden":this.ariaHidden,"aria-disabled":this.ariaDisabled},this.$slots)}}),dd=qe({name:"BaseIconSwitchTransition",setup(e,{slots:n}){const t=yh();return()=>te(Sc,{name:"icon-switch-transition",appear:t.value},n)}});function Wr(e,n){const t=qe({render(){return n()}});return qe({name:b0(e),setup(){var r;const o=(r=Ye(dt,null))===null||r===void 0?void 0:r.mergedIconsRef;return()=>{var i;const a=(i=o==null?void 0:o.value)===null||i===void 0?void 0:i[e];return a?a():te(t,null)}}})}const U0=qe({name:"ChevronLeft",render(){return te("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},te("path",{d:"M10.3536 3.14645C10.5488 3.34171 10.5488 3.65829 10.3536 3.85355L6.20711 8L10.3536 12.1464C10.5488 12.3417 10.5488 12.6583 10.3536 12.8536C10.1583 13.0488 9.84171 13.0488 9.64645 12.8536L5.14645 8.35355C4.95118 8.15829 4.95118 7.84171 5.14645 7.64645L9.64645 3.14645C9.84171 2.95118 10.1583 2.95118 10.3536 3.14645Z",fill:"currentColor"}))}}),$0=qe({name:"ChevronRight",render(){return te("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},te("path",{d:"M5.64645 3.14645C5.45118 3.34171 5.45118 3.65829 5.64645 3.85355L9.79289 8L5.64645 12.1464C5.45118 12.3417 5.45118 12.6583 5.64645 12.8536C5.84171 13.0488 6.15829 13.0488 6.35355 12.8536L10.8536 8.35355C11.0488 8.15829 11.0488 7.84171 10.8536 7.64645L6.35355 3.14645C6.15829 2.95118 5.84171 2.95118 5.64645 3.14645Z",fill:"currentColor"}))}}),j0=Wr("close",()=>te("svg",{viewBox:"0 0 12 12",version:"1.1",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0},te("g",{stroke:"none","stroke-width":"1",fill:"none","fill-rule":"evenodd"},te("g",{fill:"currentColor","fill-rule":"nonzero"},te("path",{d:"M2.08859116,2.2156945 L2.14644661,2.14644661 C2.32001296,1.97288026 2.58943736,1.95359511 2.7843055,2.08859116 L2.85355339,2.14644661 L6,5.293 L9.14644661,2.14644661 C9.34170876,1.95118446 9.65829124,1.95118446 9.85355339,2.14644661 C10.0488155,2.34170876 10.0488155,2.65829124 9.85355339,2.85355339 L6.707,6 L9.85355339,9.14644661 C10.0271197,9.32001296 10.0464049,9.58943736 9.91140884,9.7843055 L9.85355339,9.85355339 C9.67998704,10.0271197 9.41056264,10.0464049 9.2156945,9.91140884 L9.14644661,9.85355339 L6,6.707 L2.85355339,9.85355339 C2.65829124,10.0488155 2.34170876,10.0488155 2.14644661,9.85355339 C1.95118446,9.65829124 1.95118446,9.34170876 2.14644661,9.14644661 L5.293,6 L2.14644661,2.85355339 C1.97288026,2.67998704 1.95359511,2.41056264 2.08859116,2.2156945 L2.14644661,2.14644661 L2.08859116,2.2156945 Z"}))))),W0=Wr("error",()=>te("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M17.8838835,16.1161165 L17.7823881,16.0249942 C17.3266086,15.6583353 16.6733914,15.6583353 16.2176119,16.0249942 L16.1161165,16.1161165 L16.0249942,16.2176119 C15.6583353,16.6733914 15.6583353,17.3266086 16.0249942,17.7823881 L16.1161165,17.8838835 L22.233,24 L16.1161165,30.1161165 L16.0249942,30.2176119 C15.6583353,30.6733914 15.6583353,31.3266086 16.0249942,31.7823881 L16.1161165,31.8838835 L16.2176119,31.9750058 C16.6733914,32.3416647 17.3266086,32.3416647 17.7823881,31.9750058 L17.8838835,31.8838835 L24,25.767 L30.1161165,31.8838835 L30.2176119,31.9750058 C30.6733914,32.3416647 31.3266086,32.3416647 31.7823881,31.9750058 L31.8838835,31.8838835 L31.9750058,31.7823881 C32.3416647,31.3266086 32.3416647,30.6733914 31.9750058,30.2176119 L31.8838835,30.1161165 L25.767,24 L31.8838835,17.8838835 L31.9750058,17.7823881 C32.3416647,17.3266086 32.3416647,16.6733914 31.9750058,16.2176119 L31.8838835,16.1161165 L31.7823881,16.0249942 C31.3266086,15.6583353 30.6733914,15.6583353 30.2176119,16.0249942 L30.1161165,16.1161165 L24,22.233 L17.8838835,16.1161165 L17.7823881,16.0249942 L17.8838835,16.1161165 Z"}))))),V0=Wr("info",()=>te("svg",{viewBox:"0 0 28 28",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M14,2 C20.6274,2 26,7.37258 26,14 C26,20.6274 20.6274,26 14,26 C7.37258,26 2,20.6274 2,14 C2,7.37258 7.37258,2 14,2 Z M14,11 C13.4477,11 13,11.4477 13,12 L13,12 L13,20 C13,20.5523 13.4477,21 14,21 C14.5523,21 15,20.5523 15,20 L15,20 L15,12 C15,11.4477 14.5523,11 14,11 Z M14,6.75 C13.3096,6.75 12.75,7.30964 12.75,8 C12.75,8.69036 13.3096,9.25 14,9.25 C14.6904,9.25 15.25,8.69036 15.25,8 C15.25,7.30964 14.6904,6.75 14,6.75 Z"}))))),G0=Wr("success",()=>te("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M32.6338835,17.6161165 C32.1782718,17.1605048 31.4584514,17.1301307 30.9676119,17.5249942 L30.8661165,17.6161165 L20.75,27.732233 L17.1338835,24.1161165 C16.6457281,23.6279612 15.8542719,23.6279612 15.3661165,24.1161165 C14.9105048,24.5717282 14.8801307,25.2915486 15.2749942,25.7823881 L15.3661165,25.8838835 L19.8661165,30.3838835 C20.3217282,30.8394952 21.0415486,30.8698693 21.5323881,30.4750058 L21.6338835,30.3838835 L32.6338835,19.3838835 C33.1220388,18.8957281 33.1220388,18.1042719 32.6338835,17.6161165 Z"}))))),Y0=Wr("warning",()=>te("svg",{viewBox:"0 0 24 24",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M12,2 C17.523,2 22,6.478 22,12 C22,17.522 17.523,22 12,22 C6.477,22 2,17.522 2,12 C2,6.478 6.477,2 12,2 Z M12.0018002,15.0037242 C11.450254,15.0037242 11.0031376,15.4508407 11.0031376,16.0023869 C11.0031376,16.553933 11.450254,17.0010495 12.0018002,17.0010495 C12.5533463,17.0010495 13.0004628,16.553933 13.0004628,16.0023869 C13.0004628,15.4508407 12.5533463,15.0037242 12.0018002,15.0037242 Z M11.99964,7 C11.4868042,7.00018474 11.0642719,7.38637706 11.0066858,7.8837365 L11,8.00036004 L11.0018003,13.0012393 L11.00857,13.117858 C11.0665141,13.6151758 11.4893244,14.0010638 12.0021602,14.0008793 C12.514996,14.0006946 12.9375283,13.6145023 12.9951144,13.1171428 L13.0018002,13.0005193 L13,7.99964009 L12.9932303,7.8830214 C12.9352861,7.38570354 12.5124758,6.99981552 11.99964,7 Z"}))))),{cubicBezierEaseInOut:q0}=$r;function Fi({originalTransform:e="",left:n=0,top:t=0,transition:r=`all .3s ${q0} !important`}={}){return[Pe("&.icon-switch-transition-enter-from, &.icon-switch-transition-leave-to",{transform:`${e} scale(0.75)`,left:n,top:t,opacity:0}),Pe("&.icon-switch-transition-enter-to, &.icon-switch-transition-leave-from",{transform:`scale(1) ${e}`,left:n,top:t,opacity:1}),Pe("&.icon-switch-transition-enter-active, &.icon-switch-transition-leave-active",{transformOrigin:"center",position:"absolute",left:n,top:t,transition:r})]}const K0=Ze("base-close",`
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
`,[Je("absolute",`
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
 `),wc("disabled",[Pe("&:hover",`
 color: var(--n-close-icon-color-hover);
 `),Pe("&:hover::before",`
 background-color: var(--n-close-color-hover);
 `),Pe("&:focus::before",`
 background-color: var(--n-close-color-hover);
 `),Pe("&:active",`
 color: var(--n-close-icon-color-pressed);
 `),Pe("&:active::before",`
 background-color: var(--n-close-color-pressed);
 `)]),Je("disabled",`
 cursor: not-allowed;
 color: var(--n-close-icon-color-disabled);
 background-color: transparent;
 `),Je("round",[Pe("&::before",`
 border-radius: 50%;
 `)])]),J0=qe({name:"BaseClose",props:{isButtonTag:{type:Boolean,default:!0},clsPrefix:{type:String,required:!0},disabled:{type:Boolean,default:void 0},focusable:{type:Boolean,default:!0},round:Boolean,onClick:Function,absolute:Boolean},setup(e){return ga("-base-close",K0,kr(e,"clsPrefix")),()=>{const{clsPrefix:n,disabled:t,absolute:r,round:o,isButtonTag:i}=e;return te(i?"button":"div",{type:i?"button":void 0,tabindex:t||!e.focusable?-1:0,"aria-disabled":t,"aria-label":"close",role:i?void 0:"button",disabled:t,class:[`${n}-base-close`,r&&`${n}-base-close--absolute`,t&&`${n}-base-close--disabled`,o&&`${n}-base-close--round`],onMousedown:s=>{e.focusable||s.preventDefault()},onClick:e.onClick},te(Ca,{clsPrefix:n},{default:()=>te(j0,null)}))}}}),ud=qe({name:"FadeInExpandTransition",props:{appear:Boolean,group:Boolean,mode:String,onLeave:Function,onAfterLeave:Function,onAfterEnter:Function,width:Boolean,reverse:Boolean},setup(e,{slots:n}){function t(s){e.width?s.style.maxWidth=`${s.offsetWidth}px`:s.style.maxHeight=`${s.offsetHeight}px`,s.offsetWidth}function r(s){e.width?s.style.maxWidth="0":s.style.maxHeight="0",s.offsetWidth;const{onLeave:l}=e;l&&l()}function o(s){e.width?s.style.maxWidth="":s.style.maxHeight="";const{onAfterLeave:l}=e;l&&l()}function i(s){if(s.style.transition="none",e.width){const l=s.offsetWidth;s.style.maxWidth="0",s.offsetWidth,s.style.transition="",s.style.maxWidth=`${l}px`}else if(e.reverse)s.style.maxHeight=`${s.offsetHeight}px`,s.offsetHeight,s.style.transition="",s.style.maxHeight="0";else{const l=s.offsetHeight;s.style.maxHeight="0",s.offsetWidth,s.style.transition="",s.style.maxHeight=`${l}px`}s.offsetWidth}function a(s){var l;e.width?s.style.maxWidth="":e.reverse||(s.style.maxHeight=""),(l=e.onAfterEnter)===null||l===void 0||l.call(e)}return()=>{const{group:s,width:l,appear:c,mode:d}=e,u=s?Pp:Sc,m={name:l?"fade-in-width-expand-transition":"fade-in-height-expand-transition",appear:c,onEnter:i,onAfterEnter:a,onBeforeLeave:t,onLeave:r,onAfterLeave:o};return s||(m.mode=d),te(u,m,n)}}}),Q0=Pe([Pe("@keyframes rotator",`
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
 `,[Ne("transition-wrapper",`
 position: absolute;
 width: 100%;
 height: 100%;
 `,[Fi()]),Ne("placeholder",`
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 `,[Fi({left:"50%",top:"50%",originalTransform:"translateX(-50%) translateY(-50%)"})]),Ne("container",`
 animation: rotator 3s linear infinite both;
 `,[Ne("icon",`
 height: 1em;
 width: 1em;
 `)])])]),ii="1.6s",X0={strokeWidth:{type:Number,default:28},stroke:{type:String,default:void 0}},Z0=qe({name:"BaseLoading",props:Object.assign({clsPrefix:{type:String,required:!0},show:{type:Boolean,default:!0},scale:{type:Number,default:1},radius:{type:Number,default:100}},X0),setup(e){ga("-base-loading",Q0,kr(e,"clsPrefix"))},render(){const{clsPrefix:e,radius:n,strokeWidth:t,stroke:r,scale:o}=this,i=n/o;return te("div",{class:`${e}-base-loading`,role:"img","aria-label":"loading"},te(dd,null,{default:()=>this.show?te("div",{key:"icon",class:`${e}-base-loading__transition-wrapper`},te("div",{class:`${e}-base-loading__container`},te("svg",{class:`${e}-base-loading__icon`,viewBox:`0 0 ${2*i} ${2*i}`,xmlns:"http://www.w3.org/2000/svg",style:{color:r}},te("g",null,te("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};270 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),te("circle",{class:`${e}-base-loading__icon`,fill:"none",stroke:"currentColor","stroke-width":t,"stroke-linecap":"round",cx:i,cy:i,r:n-t/2,"stroke-dasharray":5.67*n,"stroke-dashoffset":18.48*n},te("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};135 ${i} ${i};450 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),te("animate",{attributeName:"stroke-dashoffset",values:`${5.67*n};${1.42*n};${5.67*n}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"})))))):te("div",{key:"placeholder",class:`${e}-base-loading__placeholder`},this.$slots)}))}}),se={neutralBase:"#000",neutralInvertBase:"#fff",neutralTextBase:"#fff",neutralPopover:"rgb(72, 72, 78)",neutralCard:"rgb(24, 24, 28)",neutralModal:"rgb(44, 44, 50)",neutralBody:"rgb(16, 16, 20)",alpha1:"0.9",alpha2:"0.82",alpha3:"0.52",alpha4:"0.38",alpha5:"0.28",alphaClose:"0.52",alphaDisabled:"0.38",alphaDisabledInput:"0.06",alphaPending:"0.09",alphaTablePending:"0.06",alphaTableStriped:"0.05",alphaPressed:"0.05",alphaAvatar:"0.18",alphaRail:"0.2",alphaProgressRail:"0.12",alphaBorder:"0.24",alphaDivider:"0.09",alphaInput:"0.1",alphaAction:"0.06",alphaTab:"0.04",alphaScrollbar:"0.2",alphaScrollbarHover:"0.3",alphaCode:"0.12",alphaTag:"0.2",primaryHover:"#7fe7c4",primaryDefault:"#63e2b7",primaryActive:"#5acea7",primarySuppl:"rgb(42, 148, 125)",infoHover:"#8acbec",infoDefault:"#70c0e8",infoActive:"#66afd3",infoSuppl:"rgb(56, 137, 197)",errorHover:"#e98b8b",errorDefault:"#e88080",errorActive:"#e57272",errorSuppl:"rgb(208, 58, 82)",warningHover:"#f5d599",warningDefault:"#f2c97d",warningActive:"#e6c260",warningSuppl:"rgb(240, 138, 0)",successHover:"#7fe7c4",successDefault:"#63e2b7",successActive:"#5acea7",successSuppl:"rgb(42, 148, 125)"},e1=Yn(se.neutralBase),fd=Yn(se.neutralInvertBase),n1=`rgba(${fd.slice(0,3).join(", ")}, `;function xe(e){return`${n1+String(e)})`}function t1(e){const n=Array.from(fd);return n[3]=Number(e),de(e1,n)}const Z=Object.assign(Object.assign({name:"common"},$r),{baseColor:se.neutralBase,primaryColor:se.primaryDefault,primaryColorHover:se.primaryHover,primaryColorPressed:se.primaryActive,primaryColorSuppl:se.primarySuppl,infoColor:se.infoDefault,infoColorHover:se.infoHover,infoColorPressed:se.infoActive,infoColorSuppl:se.infoSuppl,successColor:se.successDefault,successColorHover:se.successHover,successColorPressed:se.successActive,successColorSuppl:se.successSuppl,warningColor:se.warningDefault,warningColorHover:se.warningHover,warningColorPressed:se.warningActive,warningColorSuppl:se.warningSuppl,errorColor:se.errorDefault,errorColorHover:se.errorHover,errorColorPressed:se.errorActive,errorColorSuppl:se.errorSuppl,textColorBase:se.neutralTextBase,textColor1:xe(se.alpha1),textColor2:xe(se.alpha2),textColor3:xe(se.alpha3),textColorDisabled:xe(se.alpha4),placeholderColor:xe(se.alpha4),placeholderColorDisabled:xe(se.alpha5),iconColor:xe(se.alpha4),iconColorDisabled:xe(se.alpha5),iconColorHover:xe(Number(se.alpha4)*1.25),iconColorPressed:xe(Number(se.alpha4)*.8),opacity1:se.alpha1,opacity2:se.alpha2,opacity3:se.alpha3,opacity4:se.alpha4,opacity5:se.alpha5,dividerColor:xe(se.alphaDivider),borderColor:xe(se.alphaBorder),closeIconColorHover:xe(Number(se.alphaClose)),closeIconColor:xe(Number(se.alphaClose)),closeIconColorPressed:xe(Number(se.alphaClose)),closeColorHover:"rgba(255, 255, 255, .12)",closeColorPressed:"rgba(255, 255, 255, .08)",clearColor:xe(se.alpha4),clearColorHover:ze(xe(se.alpha4),{alpha:1.25}),clearColorPressed:ze(xe(se.alpha4),{alpha:.8}),scrollbarColor:xe(se.alphaScrollbar),scrollbarColorHover:xe(se.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:xe(se.alphaProgressRail),railColor:xe(se.alphaRail),popoverColor:se.neutralPopover,tableColor:se.neutralCard,cardColor:se.neutralCard,modalColor:se.neutralModal,bodyColor:se.neutralBody,tagColor:t1(se.alphaTag),avatarColor:xe(se.alphaAvatar),invertedColor:se.neutralBase,inputColor:xe(se.alphaInput),codeColor:xe(se.alphaCode),tabColor:xe(se.alphaTab),actionColor:xe(se.alphaAction),tableHeaderColor:xe(se.alphaAction),hoverColor:xe(se.alphaPending),tableColorHover:xe(se.alphaTablePending),tableColorStriped:xe(se.alphaTableStriped),pressedColor:xe(se.alphaPressed),opacityDisabled:se.alphaDisabled,inputColorDisabled:xe(se.alphaDisabledInput),buttonColor2:"rgba(255, 255, 255, .08)",buttonColor2Hover:"rgba(255, 255, 255, .12)",buttonColor2Pressed:"rgba(255, 255, 255, .08)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .24), 0 3px 6px 0 rgba(0, 0, 0, .18), 0 5px 12px 4px rgba(0, 0, 0, .12)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .24), 0 6px 12px 0 rgba(0, 0, 0, .16), 0 9px 18px 8px rgba(0, 0, 0, .10)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),me={neutralBase:"#FFF",neutralInvertBase:"#000",neutralTextBase:"#000",neutralPopover:"#fff",neutralCard:"#fff",neutralModal:"#fff",neutralBody:"#fff",alpha1:"0.82",alpha2:"0.72",alpha3:"0.38",alpha4:"0.24",alpha5:"0.18",alphaClose:"0.6",alphaDisabled:"0.5",alphaAvatar:"0.2",alphaProgressRail:".08",alphaInput:"0",alphaScrollbar:"0.25",alphaScrollbarHover:"0.4",primaryHover:"#36ad6a",primaryDefault:"#18a058",primaryActive:"#0c7a43",primarySuppl:"#36ad6a",infoHover:"#4098fc",infoDefault:"#2080f0",infoActive:"#1060c9",infoSuppl:"#4098fc",errorHover:"#de576d",errorDefault:"#d03050",errorActive:"#ab1f3f",errorSuppl:"#de576d",warningHover:"#fcb040",warningDefault:"#f0a020",warningActive:"#c97c10",warningSuppl:"#fcb040",successHover:"#36ad6a",successDefault:"#18a058",successActive:"#0c7a43",successSuppl:"#36ad6a"},r1=Yn(me.neutralBase),pd=Yn(me.neutralInvertBase),o1=`rgba(${pd.slice(0,3).join(", ")}, `;function Ds(e){return`${o1+String(e)})`}function on(e){const n=Array.from(pd);return n[3]=Number(e),de(r1,n)}const Jn=Object.assign(Object.assign({name:"common"},$r),{baseColor:me.neutralBase,primaryColor:me.primaryDefault,primaryColorHover:me.primaryHover,primaryColorPressed:me.primaryActive,primaryColorSuppl:me.primarySuppl,infoColor:me.infoDefault,infoColorHover:me.infoHover,infoColorPressed:me.infoActive,infoColorSuppl:me.infoSuppl,successColor:me.successDefault,successColorHover:me.successHover,successColorPressed:me.successActive,successColorSuppl:me.successSuppl,warningColor:me.warningDefault,warningColorHover:me.warningHover,warningColorPressed:me.warningActive,warningColorSuppl:me.warningSuppl,errorColor:me.errorDefault,errorColorHover:me.errorHover,errorColorPressed:me.errorActive,errorColorSuppl:me.errorSuppl,textColorBase:me.neutralTextBase,textColor1:"rgb(31, 34, 37)",textColor2:"rgb(51, 54, 57)",textColor3:"rgb(118, 124, 130)",textColorDisabled:on(me.alpha4),placeholderColor:on(me.alpha4),placeholderColorDisabled:on(me.alpha5),iconColor:on(me.alpha4),iconColorHover:ze(on(me.alpha4),{lightness:.75}),iconColorPressed:ze(on(me.alpha4),{lightness:.9}),iconColorDisabled:on(me.alpha5),opacity1:me.alpha1,opacity2:me.alpha2,opacity3:me.alpha3,opacity4:me.alpha4,opacity5:me.alpha5,dividerColor:"rgb(239, 239, 245)",borderColor:"rgb(224, 224, 230)",closeIconColor:on(Number(me.alphaClose)),closeIconColorHover:on(Number(me.alphaClose)),closeIconColorPressed:on(Number(me.alphaClose)),closeColorHover:"rgba(0, 0, 0, .09)",closeColorPressed:"rgba(0, 0, 0, .13)",clearColor:on(me.alpha4),clearColorHover:ze(on(me.alpha4),{lightness:.75}),clearColorPressed:ze(on(me.alpha4),{lightness:.9}),scrollbarColor:Ds(me.alphaScrollbar),scrollbarColorHover:Ds(me.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:on(me.alphaProgressRail),railColor:"rgb(219, 219, 223)",popoverColor:me.neutralPopover,tableColor:me.neutralCard,cardColor:me.neutralCard,modalColor:me.neutralModal,bodyColor:me.neutralBody,tagColor:"#eee",avatarColor:on(me.alphaAvatar),invertedColor:"rgb(0, 20, 40)",inputColor:on(me.alphaInput),codeColor:"rgb(244, 244, 248)",tabColor:"rgb(247, 247, 250)",actionColor:"rgb(250, 250, 252)",tableHeaderColor:"rgb(250, 250, 252)",hoverColor:"rgb(243, 243, 245)",tableColorHover:"rgba(0, 0, 100, 0.03)",tableColorStriped:"rgba(0, 0, 100, 0.02)",pressedColor:"rgb(237, 237, 239)",opacityDisabled:me.alphaDisabled,inputColorDisabled:"rgb(250, 250, 252)",buttonColor2:"rgba(46, 51, 56, .05)",buttonColor2Hover:"rgba(46, 51, 56, .09)",buttonColor2Pressed:"rgba(46, 51, 56, .13)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .08), 0 3px 6px 0 rgba(0, 0, 0, .06), 0 5px 12px 4px rgba(0, 0, 0, .04)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .12), 0 6px 16px 0 rgba(0, 0, 0, .08), 0 9px 28px 8px rgba(0, 0, 0, .05)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),i1={railInsetHorizontalBottom:"auto 2px 4px 2px",railInsetHorizontalTop:"4px 2px auto 2px",railInsetVerticalRight:"2px 4px 2px auto",railInsetVerticalLeft:"2px auto 2px 4px",railColor:"transparent"};function hd(e){const{scrollbarColor:n,scrollbarColorHover:t,scrollbarHeight:r,scrollbarWidth:o,scrollbarBorderRadius:i}=e;return Object.assign(Object.assign({},i1),{height:r,width:o,borderRadius:i,color:n,colorHover:t})}const md={name:"Scrollbar",common:Jn,self:hd},cn={name:"Scrollbar",common:Z,self:hd},a1={iconSizeTiny:"28px",iconSizeSmall:"34px",iconSizeMedium:"40px",iconSizeLarge:"46px",iconSizeHuge:"52px"};function gd(e){const{textColorDisabled:n,iconColor:t,textColor2:r,fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l}=e;return Object.assign(Object.assign({},a1),{fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l,textColor:n,iconColor:t,extraTextColor:r})}const Cd={name:"Empty",common:Jn,self:gd},Rt={name:"Empty",common:Z,self:gd},s1={height:"calc(var(--n-option-height) * 7.6)",paddingTiny:"4px 0",paddingSmall:"4px 0",paddingMedium:"4px 0",paddingLarge:"4px 0",paddingHuge:"4px 0",optionPaddingTiny:"0 12px",optionPaddingSmall:"0 12px",optionPaddingMedium:"0 12px",optionPaddingLarge:"0 12px",optionPaddingHuge:"0 12px",loadingSize:"18px"};function Sd(e){const{borderRadius:n,popoverColor:t,textColor3:r,dividerColor:o,textColor2:i,primaryColorPressed:a,textColorDisabled:s,primaryColor:l,opacityDisabled:c,hoverColor:d,fontSizeTiny:u,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,fontSizeHuge:h,heightTiny:S,heightSmall:C,heightMedium:b,heightLarge:y,heightHuge:A}=e;return Object.assign(Object.assign({},s1),{optionFontSizeTiny:u,optionFontSizeSmall:m,optionFontSizeMedium:p,optionFontSizeLarge:g,optionFontSizeHuge:h,optionHeightTiny:S,optionHeightSmall:C,optionHeightMedium:b,optionHeightLarge:y,optionHeightHuge:A,borderRadius:n,color:t,groupHeaderTextColor:r,actionDividerColor:o,optionTextColor:i,optionTextColorPressed:a,optionTextColorDisabled:s,optionTextColorActive:l,optionOpacityDisabled:c,optionCheckColor:l,optionColorPending:d,optionColorActive:"rgba(0, 0, 0, 0)",optionColorActivePending:d,actionTextColor:i,loadingColor:l})}const l1={name:"InternalSelectMenu",common:Jn,peers:{Scrollbar:md,Empty:Cd},self:Sd},Vr={name:"InternalSelectMenu",common:Z,peers:{Scrollbar:cn,Empty:Rt},self:Sd},c1={space:"6px",spaceArrow:"10px",arrowOffset:"10px",arrowOffsetVertical:"10px",arrowHeight:"6px",padding:"8px 14px"};function vd(e){const{boxShadow2:n,popoverColor:t,textColor2:r,borderRadius:o,fontSize:i,dividerColor:a}=e;return Object.assign(Object.assign({},c1),{fontSize:i,borderRadius:o,color:t,dividerColor:a,textColor:r,boxShadow:n})}const d1={name:"Popover",common:Jn,peers:{Scrollbar:md},self:vd},It={name:"Popover",common:Z,peers:{Scrollbar:cn},self:vd},u1={closeIconSizeTiny:"12px",closeIconSizeSmall:"12px",closeIconSizeMedium:"14px",closeIconSizeLarge:"14px",closeSizeTiny:"16px",closeSizeSmall:"16px",closeSizeMedium:"18px",closeSizeLarge:"18px",padding:"0 7px",closeMargin:"0 0 0 4px"},bd={name:"Tag",common:Z,self(e){const{textColor2:n,primaryColorHover:t,primaryColorPressed:r,primaryColor:o,infoColor:i,successColor:a,warningColor:s,errorColor:l,baseColor:c,borderColor:d,tagColor:u,opacityDisabled:m,closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:S,closeColorPressed:C,borderRadiusSmall:b,fontSizeMini:y,fontSizeTiny:A,fontSizeSmall:P,fontSizeMedium:N,heightMini:F,heightTiny:U,heightSmall:D,heightMedium:j,buttonColor2Hover:X,buttonColor2Pressed:E,fontWeightStrong:B}=e;return Object.assign(Object.assign({},u1),{closeBorderRadius:b,heightTiny:F,heightSmall:U,heightMedium:D,heightLarge:j,borderRadius:b,opacityDisabled:m,fontSizeTiny:y,fontSizeSmall:A,fontSizeMedium:P,fontSizeLarge:N,fontWeightStrong:B,textColorCheckable:n,textColorHoverCheckable:n,textColorPressedCheckable:n,textColorChecked:c,colorCheckable:"#0000",colorHoverCheckable:X,colorPressedCheckable:E,colorChecked:o,colorCheckedHover:t,colorCheckedPressed:r,border:`1px solid ${d}`,textColor:n,color:u,colorBordered:"#0000",closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:S,closeColorPressed:C,borderPrimary:`1px solid ${le(o,{alpha:.3})}`,textColorPrimary:o,colorPrimary:le(o,{alpha:.16}),colorBorderedPrimary:"#0000",closeIconColorPrimary:ze(o,{lightness:.7}),closeIconColorHoverPrimary:ze(o,{lightness:.7}),closeIconColorPressedPrimary:ze(o,{lightness:.7}),closeColorHoverPrimary:le(o,{alpha:.16}),closeColorPressedPrimary:le(o,{alpha:.12}),borderInfo:`1px solid ${le(i,{alpha:.3})}`,textColorInfo:i,colorInfo:le(i,{alpha:.16}),colorBorderedInfo:"#0000",closeIconColorInfo:ze(i,{alpha:.7}),closeIconColorHoverInfo:ze(i,{alpha:.7}),closeIconColorPressedInfo:ze(i,{alpha:.7}),closeColorHoverInfo:le(i,{alpha:.16}),closeColorPressedInfo:le(i,{alpha:.12}),borderSuccess:`1px solid ${le(a,{alpha:.3})}`,textColorSuccess:a,colorSuccess:le(a,{alpha:.16}),colorBorderedSuccess:"#0000",closeIconColorSuccess:ze(a,{alpha:.7}),closeIconColorHoverSuccess:ze(a,{alpha:.7}),closeIconColorPressedSuccess:ze(a,{alpha:.7}),closeColorHoverSuccess:le(a,{alpha:.16}),closeColorPressedSuccess:le(a,{alpha:.12}),borderWarning:`1px solid ${le(s,{alpha:.3})}`,textColorWarning:s,colorWarning:le(s,{alpha:.16}),colorBorderedWarning:"#0000",closeIconColorWarning:ze(s,{alpha:.7}),closeIconColorHoverWarning:ze(s,{alpha:.7}),closeIconColorPressedWarning:ze(s,{alpha:.7}),closeColorHoverWarning:le(s,{alpha:.16}),closeColorPressedWarning:le(s,{alpha:.11}),borderError:`1px solid ${le(l,{alpha:.3})}`,textColorError:l,colorError:le(l,{alpha:.16}),colorBorderedError:"#0000",closeIconColorError:ze(l,{alpha:.7}),closeIconColorHoverError:ze(l,{alpha:.7}),closeIconColorPressedError:ze(l,{alpha:.7}),closeColorHoverError:le(l,{alpha:.16}),closeColorPressedError:le(l,{alpha:.12})})}},xd={paddingSingle:"0 26px 0 12px",paddingMultiple:"3px 26px 0 12px",clearSize:"16px",arrowSize:"16px"},Sa={name:"InternalSelection",common:Z,peers:{Popover:It},self(e){const{borderRadius:n,textColor2:t,textColorDisabled:r,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,iconColor:m,iconColorDisabled:p,clearColor:g,clearColorHover:h,clearColorPressed:S,placeholderColor:C,placeholderColorDisabled:b,fontSizeTiny:y,fontSizeSmall:A,fontSizeMedium:P,fontSizeLarge:N,heightTiny:F,heightSmall:U,heightMedium:D,heightLarge:j,fontWeight:X}=e;return Object.assign(Object.assign({},xd),{fontWeight:X,fontSizeTiny:y,fontSizeSmall:A,fontSizeMedium:P,fontSizeLarge:N,heightTiny:F,heightSmall:U,heightMedium:D,heightLarge:j,borderRadius:n,textColor:t,textColorDisabled:r,placeholderColor:C,placeholderColorDisabled:b,color:o,colorDisabled:i,colorActive:le(a,{alpha:.1}),border:"1px solid #0000",borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 8px 0 ${le(a,{alpha:.4})}`,boxShadowFocus:`0 0 8px 0 ${le(a,{alpha:.4})}`,caretColor:a,arrowColor:m,arrowColorDisabled:p,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,colorActiveWarning:le(l,{alpha:.1}),caretColorWarning:l,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,borderActiveError:`1px solid ${d}`,borderFocusError:`1px solid ${u}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 8px 0 ${le(d,{alpha:.4})}`,boxShadowFocusError:`0 0 8px 0 ${le(d,{alpha:.4})}`,colorActiveError:le(d,{alpha:.1}),caretColorError:d,clearColor:g,clearColorHover:h,clearColorPressed:S})}};function f1(e){const{borderRadius:n,textColor2:t,textColorDisabled:r,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,borderColor:m,iconColor:p,iconColorDisabled:g,clearColor:h,clearColorHover:S,clearColorPressed:C,placeholderColor:b,placeholderColorDisabled:y,fontSizeTiny:A,fontSizeSmall:P,fontSizeMedium:N,fontSizeLarge:F,heightTiny:U,heightSmall:D,heightMedium:j,heightLarge:X,fontWeight:E}=e;return Object.assign(Object.assign({},xd),{fontSizeTiny:A,fontSizeSmall:P,fontSizeMedium:N,fontSizeLarge:F,heightTiny:U,heightSmall:D,heightMedium:j,heightLarge:X,borderRadius:n,fontWeight:E,textColor:t,textColorDisabled:r,placeholderColor:b,placeholderColorDisabled:y,color:o,colorDisabled:i,colorActive:o,border:`1px solid ${m}`,borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 0 2px ${le(a,{alpha:.2})}`,boxShadowFocus:`0 0 0 2px ${le(a,{alpha:.2})}`,caretColor:a,arrowColor:p,arrowColorDisabled:g,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,boxShadowFocusWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,colorActiveWarning:o,caretColorWarning:l,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,borderActiveError:`1px solid ${d}`,borderFocusError:`1px solid ${u}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 0 2px ${le(d,{alpha:.2})}`,boxShadowFocusError:`0 0 0 2px ${le(d,{alpha:.2})}`,colorActiveError:o,caretColorError:d,clearColor:h,clearColorHover:S,clearColorPressed:C})}const p1={name:"InternalSelection",common:Jn,peers:{Popover:d1},self:f1},h1={iconMargin:"11px 8px 0 12px",iconMarginRtl:"11px 12px 0 8px",iconSize:"24px",closeIconSize:"16px",closeSize:"20px",closeMargin:"13px 14px 0 0",closeMarginRtl:"13px 0 0 14px",padding:"13px"},m1={name:"Alert",common:Z,self(e){const{lineHeight:n,borderRadius:t,fontWeightStrong:r,dividerColor:o,inputColor:i,textColor1:a,textColor2:s,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,infoColorSuppl:p,successColorSuppl:g,warningColorSuppl:h,errorColorSuppl:S,fontSize:C}=e;return Object.assign(Object.assign({},h1),{fontSize:C,lineHeight:n,titleFontWeight:r,borderRadius:t,border:`1px solid ${o}`,color:i,titleTextColor:a,iconColor:s,contentTextColor:s,closeBorderRadius:t,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,borderInfo:`1px solid ${le(p,{alpha:.35})}`,colorInfo:le(p,{alpha:.25}),titleTextColorInfo:a,iconColorInfo:p,contentTextColorInfo:s,closeColorHoverInfo:l,closeColorPressedInfo:c,closeIconColorInfo:d,closeIconColorHoverInfo:u,closeIconColorPressedInfo:m,borderSuccess:`1px solid ${le(g,{alpha:.35})}`,colorSuccess:le(g,{alpha:.25}),titleTextColorSuccess:a,iconColorSuccess:g,contentTextColorSuccess:s,closeColorHoverSuccess:l,closeColorPressedSuccess:c,closeIconColorSuccess:d,closeIconColorHoverSuccess:u,closeIconColorPressedSuccess:m,borderWarning:`1px solid ${le(h,{alpha:.35})}`,colorWarning:le(h,{alpha:.25}),titleTextColorWarning:a,iconColorWarning:h,contentTextColorWarning:s,closeColorHoverWarning:l,closeColorPressedWarning:c,closeIconColorWarning:d,closeIconColorHoverWarning:u,closeIconColorPressedWarning:m,borderError:`1px solid ${le(S,{alpha:.35})}`,colorError:le(S,{alpha:.25}),titleTextColorError:a,iconColorError:S,contentTextColorError:s,closeColorHoverError:l,closeColorPressedError:c,closeIconColorError:d,closeIconColorHoverError:u,closeIconColorPressedError:m})}},{cubicBezierEaseInOut:In,cubicBezierEaseOut:g1,cubicBezierEaseIn:C1}=$r;function _d({overflow:e="hidden",duration:n=".3s",originalTransition:t="",leavingDelay:r="0s",foldPadding:o=!1,enterToProps:i=void 0,leaveToProps:a=void 0,reverse:s=!1}={}){const l=s?"leave":"enter",c=s?"enter":"leave";return[Pe(`&.fade-in-height-expand-transition-${c}-from,
 &.fade-in-height-expand-transition-${l}-to`,Object.assign(Object.assign({},i),{opacity:1})),Pe(`&.fade-in-height-expand-transition-${c}-to,
 &.fade-in-height-expand-transition-${l}-from`,Object.assign(Object.assign({},a),{opacity:0,marginTop:"0 !important",marginBottom:"0 !important",paddingTop:o?"0 !important":void 0,paddingBottom:o?"0 !important":void 0})),Pe(`&.fade-in-height-expand-transition-${c}-active`,`
 overflow: ${e};
 transition:
 max-height ${n} ${In} ${r},
 opacity ${n} ${g1} ${r},
 margin-top ${n} ${In} ${r},
 margin-bottom ${n} ${In} ${r},
 padding-top ${n} ${In} ${r},
 padding-bottom ${n} ${In} ${r}
 ${t?`,${t}`:""}
 `),Pe(`&.fade-in-height-expand-transition-${l}-active`,`
 overflow: ${e};
 transition:
 max-height ${n} ${In},
 opacity ${n} ${C1},
 margin-top ${n} ${In},
 margin-bottom ${n} ${In},
 padding-top ${n} ${In},
 padding-bottom ${n} ${In}
 ${t?`,${t}`:""}
 `)]}const S1={linkFontSize:"13px",linkPadding:"0 0 0 16px",railWidth:"4px"};function v1(e){const{borderRadius:n,railColor:t,primaryColor:r,primaryColorHover:o,primaryColorPressed:i,textColor2:a}=e;return Object.assign(Object.assign({},S1),{borderRadius:n,railColor:t,railColorActive:r,linkColor:le(r,{alpha:.15}),linkTextColor:a,linkTextColorHover:o,linkTextColorPressed:i,linkTextColorActive:r})}const b1={name:"Anchor",common:Z,self:v1},x1={paddingTiny:"0 8px",paddingSmall:"0 10px",paddingMedium:"0 12px",paddingLarge:"0 14px",clearSize:"16px"};function _1(e){const{textColor2:n,textColor3:t,textColorDisabled:r,primaryColor:o,primaryColorHover:i,inputColor:a,inputColorDisabled:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,borderRadius:m,lineHeight:p,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:S,fontSizeLarge:C,heightTiny:b,heightSmall:y,heightMedium:A,heightLarge:P,clearColor:N,clearColorHover:F,clearColorPressed:U,placeholderColor:D,placeholderColorDisabled:j,iconColor:X,iconColorDisabled:E,iconColorHover:B,iconColorPressed:v,fontWeight:W}=e;return Object.assign(Object.assign({},x1),{fontWeight:W,countTextColorDisabled:r,countTextColor:t,heightTiny:b,heightSmall:y,heightMedium:A,heightLarge:P,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:S,fontSizeLarge:C,lineHeight:p,lineHeightTextarea:p,borderRadius:m,iconSize:"16px",groupLabelColor:a,textColor:n,textColorDisabled:r,textDecorationColor:n,groupLabelTextColor:n,caretColor:o,placeholderColor:D,placeholderColorDisabled:j,color:a,colorDisabled:s,colorFocus:le(o,{alpha:.1}),groupLabelBorder:"1px solid #0000",border:"1px solid #0000",borderHover:`1px solid ${i}`,borderDisabled:"1px solid #0000",borderFocus:`1px solid ${i}`,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`,loadingColor:o,loadingColorWarning:l,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,colorFocusWarning:le(l,{alpha:.1}),borderFocusWarning:`1px solid ${c}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.3})}`,caretColorWarning:l,loadingColorError:d,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,colorFocusError:le(d,{alpha:.1}),borderFocusError:`1px solid ${u}`,boxShadowFocusError:`0 0 8px 0 ${le(d,{alpha:.3})}`,caretColorError:d,clearColor:N,clearColorHover:F,clearColorPressed:U,iconColor:X,iconColorDisabled:E,iconColorHover:B,iconColorPressed:v,suffixTextColor:n})}const vn={name:"Input",common:Z,peers:{Scrollbar:cn},self:_1};function y1(e){const{boxShadow2:n}=e;return{menuBoxShadow:n}}const E1={name:"AutoComplete",common:Z,peers:{InternalSelectMenu:Vr,Input:vn},self:y1};function A1(e){const{borderRadius:n,avatarColor:t,cardColor:r,fontSize:o,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,modalColor:d,popoverColor:u}=e;return{borderRadius:n,fontSize:o,border:`2px solid ${r}`,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,color:de(r,t),colorModal:de(d,t),colorPopover:de(u,t)}}const yd={name:"Avatar",common:Z,self:A1};function P1(){return{gap:"-12px"}}const T1={name:"AvatarGroup",common:Z,peers:{Avatar:yd},self:P1},R1={width:"44px",height:"44px",borderRadius:"22px",iconSize:"26px"},I1={name:"BackTop",common:Z,self(e){const{popoverColor:n,textColor2:t,primaryColorHover:r,primaryColorPressed:o}=e;return Object.assign(Object.assign({},R1),{color:n,textColor:t,iconColor:t,iconColorHover:r,iconColorPressed:o,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)"})}},w1={name:"Badge",common:Z,self(e){const{errorColorSuppl:n,infoColorSuppl:t,successColorSuppl:r,warningColorSuppl:o,fontFamily:i}=e;return{color:n,colorInfo:t,colorSuccess:r,colorError:n,colorWarning:o,fontSize:"12px",fontFamily:i}}},O1={fontWeightActive:"400"};function D1(e){const{fontSize:n,textColor3:t,textColor2:r,borderRadius:o,buttonColor2Hover:i,buttonColor2Pressed:a}=e;return Object.assign(Object.assign({},O1),{fontSize:n,itemLineHeight:"1.25",itemTextColor:t,itemTextColorHover:r,itemTextColorPressed:r,itemTextColorActive:r,itemBorderRadius:o,itemColorHover:i,itemColorPressed:a,separatorColor:t})}const N1={name:"Breadcrumb",common:Z,self:D1},M1={paddingTiny:"0 6px",paddingSmall:"0 10px",paddingMedium:"0 14px",paddingLarge:"0 18px",paddingRoundTiny:"0 10px",paddingRoundSmall:"0 14px",paddingRoundMedium:"0 18px",paddingRoundLarge:"0 22px",iconMarginTiny:"6px",iconMarginSmall:"6px",iconMarginMedium:"6px",iconMarginLarge:"6px",iconSizeTiny:"14px",iconSizeSmall:"18px",iconSizeMedium:"18px",iconSizeLarge:"20px",rippleDuration:".6s"};function Ed(e){const{heightTiny:n,heightSmall:t,heightMedium:r,heightLarge:o,borderRadius:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:d,textColor2:u,textColor3:m,primaryColorHover:p,primaryColorPressed:g,borderColor:h,primaryColor:S,baseColor:C,infoColor:b,infoColorHover:y,infoColorPressed:A,successColor:P,successColorHover:N,successColorPressed:F,warningColor:U,warningColorHover:D,warningColorPressed:j,errorColor:X,errorColorHover:E,errorColorPressed:B,fontWeight:v,buttonColor2:W,buttonColor2Hover:ae,buttonColor2Pressed:Y,fontWeightStrong:re}=e;return Object.assign(Object.assign({},M1),{heightTiny:n,heightSmall:t,heightMedium:r,heightLarge:o,borderRadiusTiny:i,borderRadiusSmall:i,borderRadiusMedium:i,borderRadiusLarge:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:d,colorOpacitySecondary:"0.16",colorOpacitySecondaryHover:"0.22",colorOpacitySecondaryPressed:"0.28",colorSecondary:W,colorSecondaryHover:ae,colorSecondaryPressed:Y,colorTertiary:W,colorTertiaryHover:ae,colorTertiaryPressed:Y,colorQuaternary:"#0000",colorQuaternaryHover:ae,colorQuaternaryPressed:Y,color:"#0000",colorHover:"#0000",colorPressed:"#0000",colorFocus:"#0000",colorDisabled:"#0000",textColor:u,textColorTertiary:m,textColorHover:p,textColorPressed:g,textColorFocus:p,textColorDisabled:u,textColorText:u,textColorTextHover:p,textColorTextPressed:g,textColorTextFocus:p,textColorTextDisabled:u,textColorGhost:u,textColorGhostHover:p,textColorGhostPressed:g,textColorGhostFocus:p,textColorGhostDisabled:u,border:`1px solid ${h}`,borderHover:`1px solid ${p}`,borderPressed:`1px solid ${g}`,borderFocus:`1px solid ${p}`,borderDisabled:`1px solid ${h}`,rippleColor:S,colorPrimary:S,colorHoverPrimary:p,colorPressedPrimary:g,colorFocusPrimary:p,colorDisabledPrimary:S,textColorPrimary:C,textColorHoverPrimary:C,textColorPressedPrimary:C,textColorFocusPrimary:C,textColorDisabledPrimary:C,textColorTextPrimary:S,textColorTextHoverPrimary:p,textColorTextPressedPrimary:g,textColorTextFocusPrimary:p,textColorTextDisabledPrimary:u,textColorGhostPrimary:S,textColorGhostHoverPrimary:p,textColorGhostPressedPrimary:g,textColorGhostFocusPrimary:p,textColorGhostDisabledPrimary:S,borderPrimary:`1px solid ${S}`,borderHoverPrimary:`1px solid ${p}`,borderPressedPrimary:`1px solid ${g}`,borderFocusPrimary:`1px solid ${p}`,borderDisabledPrimary:`1px solid ${S}`,rippleColorPrimary:S,colorInfo:b,colorHoverInfo:y,colorPressedInfo:A,colorFocusInfo:y,colorDisabledInfo:b,textColorInfo:C,textColorHoverInfo:C,textColorPressedInfo:C,textColorFocusInfo:C,textColorDisabledInfo:C,textColorTextInfo:b,textColorTextHoverInfo:y,textColorTextPressedInfo:A,textColorTextFocusInfo:y,textColorTextDisabledInfo:u,textColorGhostInfo:b,textColorGhostHoverInfo:y,textColorGhostPressedInfo:A,textColorGhostFocusInfo:y,textColorGhostDisabledInfo:b,borderInfo:`1px solid ${b}`,borderHoverInfo:`1px solid ${y}`,borderPressedInfo:`1px solid ${A}`,borderFocusInfo:`1px solid ${y}`,borderDisabledInfo:`1px solid ${b}`,rippleColorInfo:b,colorSuccess:P,colorHoverSuccess:N,colorPressedSuccess:F,colorFocusSuccess:N,colorDisabledSuccess:P,textColorSuccess:C,textColorHoverSuccess:C,textColorPressedSuccess:C,textColorFocusSuccess:C,textColorDisabledSuccess:C,textColorTextSuccess:P,textColorTextHoverSuccess:N,textColorTextPressedSuccess:F,textColorTextFocusSuccess:N,textColorTextDisabledSuccess:u,textColorGhostSuccess:P,textColorGhostHoverSuccess:N,textColorGhostPressedSuccess:F,textColorGhostFocusSuccess:N,textColorGhostDisabledSuccess:P,borderSuccess:`1px solid ${P}`,borderHoverSuccess:`1px solid ${N}`,borderPressedSuccess:`1px solid ${F}`,borderFocusSuccess:`1px solid ${N}`,borderDisabledSuccess:`1px solid ${P}`,rippleColorSuccess:P,colorWarning:U,colorHoverWarning:D,colorPressedWarning:j,colorFocusWarning:D,colorDisabledWarning:U,textColorWarning:C,textColorHoverWarning:C,textColorPressedWarning:C,textColorFocusWarning:C,textColorDisabledWarning:C,textColorTextWarning:U,textColorTextHoverWarning:D,textColorTextPressedWarning:j,textColorTextFocusWarning:D,textColorTextDisabledWarning:u,textColorGhostWarning:U,textColorGhostHoverWarning:D,textColorGhostPressedWarning:j,textColorGhostFocusWarning:D,textColorGhostDisabledWarning:U,borderWarning:`1px solid ${U}`,borderHoverWarning:`1px solid ${D}`,borderPressedWarning:`1px solid ${j}`,borderFocusWarning:`1px solid ${D}`,borderDisabledWarning:`1px solid ${U}`,rippleColorWarning:U,colorError:X,colorHoverError:E,colorPressedError:B,colorFocusError:E,colorDisabledError:X,textColorError:C,textColorHoverError:C,textColorPressedError:C,textColorFocusError:C,textColorDisabledError:C,textColorTextError:X,textColorTextHoverError:E,textColorTextPressedError:B,textColorTextFocusError:E,textColorTextDisabledError:u,textColorGhostError:X,textColorGhostHoverError:E,textColorGhostPressedError:B,textColorGhostFocusError:E,textColorGhostDisabledError:X,borderError:`1px solid ${X}`,borderHoverError:`1px solid ${E}`,borderPressedError:`1px solid ${B}`,borderFocusError:`1px solid ${E}`,borderDisabledError:`1px solid ${X}`,rippleColorError:X,waveOpacity:"0.6",fontWeight:v,fontWeightStrong:re})}const Qx={common:Jn,self:Ed},mn={name:"Button",common:Z,self(e){const n=Ed(e);return n.waveOpacity="0.8",n.colorOpacitySecondary="0.16",n.colorOpacitySecondaryHover="0.2",n.colorOpacitySecondaryPressed="0.12",n}},L1={titleFontSize:"22px"};function k1(e){const{borderRadius:n,fontSize:t,lineHeight:r,textColor2:o,textColor1:i,textColorDisabled:a,dividerColor:s,fontWeightStrong:l,primaryColor:c,baseColor:d,hoverColor:u,cardColor:m,modalColor:p,popoverColor:g}=e;return Object.assign(Object.assign({},L1),{borderRadius:n,borderColor:de(m,s),borderColorModal:de(p,s),borderColorPopover:de(g,s),textColor:o,titleFontWeight:l,titleTextColor:i,dayTextColor:a,fontSize:t,lineHeight:r,dateColorCurrent:c,dateTextColorCurrent:d,cellColorHover:de(m,u),cellColorHoverModal:de(p,u),cellColorHoverPopover:de(g,u),cellColor:m,cellColorModal:p,cellColorPopover:g,barColor:c})}const F1={name:"Calendar",common:Z,peers:{Button:mn},self:k1},B1={paddingSmall:"12px 16px 12px",paddingMedium:"19px 24px 20px",paddingLarge:"23px 32px 24px",paddingHuge:"27px 40px 28px",titleFontSizeSmall:"16px",titleFontSizeMedium:"18px",titleFontSizeLarge:"18px",titleFontSizeHuge:"18px",closeIconSize:"18px",closeSize:"22px"};function H1(e){const{primaryColor:n,borderRadius:t,lineHeight:r,fontSize:o,cardColor:i,textColor2:a,textColor1:s,dividerColor:l,fontWeightStrong:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,closeColorHover:p,closeColorPressed:g,modalColor:h,boxShadow1:S,popoverColor:C,actionColor:b}=e;return Object.assign(Object.assign({},B1),{lineHeight:r,color:i,colorModal:h,colorPopover:C,colorTarget:n,colorEmbedded:b,colorEmbeddedModal:b,colorEmbeddedPopover:b,textColor:a,titleTextColor:s,borderColor:l,actionColor:b,titleFontWeight:c,closeColorHover:p,closeColorPressed:g,closeBorderRadius:t,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,fontSizeSmall:o,fontSizeMedium:o,fontSizeLarge:o,fontSizeHuge:o,boxShadow:S,borderRadius:t})}const Ad={name:"Card",common:Z,self(e){const n=H1(e),{cardColor:t,modalColor:r,popoverColor:o}=e;return n.colorEmbedded=t,n.colorEmbeddedModal=r,n.colorEmbeddedPopover=o,n}};function z1(){return{dotSize:"8px",dotColor:"rgba(255, 255, 255, .3)",dotColorActive:"rgba(255, 255, 255, 1)",dotColorFocus:"rgba(255, 255, 255, .5)",dotLineWidth:"16px",dotLineWidthActive:"24px",arrowColor:"#eee"}}const U1={name:"Carousel",common:Z,self:z1},$1={sizeSmall:"14px",sizeMedium:"16px",sizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"};function j1(e){const{baseColor:n,inputColorDisabled:t,cardColor:r,modalColor:o,popoverColor:i,textColorDisabled:a,borderColor:s,primaryColor:l,textColor2:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,borderRadiusSmall:p,lineHeight:g}=e;return Object.assign(Object.assign({},$1),{labelLineHeight:g,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,borderRadius:p,color:n,colorChecked:l,colorDisabled:t,colorDisabledChecked:t,colorTableHeader:r,colorTableHeaderModal:o,colorTableHeaderPopover:i,checkMarkColor:n,checkMarkColorDisabled:a,checkMarkColorDisabledChecked:a,border:`1px solid ${s}`,borderDisabled:`1px solid ${s}`,borderDisabledChecked:`1px solid ${s}`,borderChecked:`1px solid ${l}`,borderFocus:`1px solid ${l}`,boxShadowFocus:`0 0 0 2px ${le(l,{alpha:.3})}`,textColor:c,textColorDisabled:a})}const tr={name:"Checkbox",common:Z,self(e){const{cardColor:n}=e,t=j1(e);return t.color="#0000",t.checkMarkColor=n,t}};function W1(e){const{borderRadius:n,boxShadow2:t,popoverColor:r,textColor2:o,textColor3:i,primaryColor:a,textColorDisabled:s,dividerColor:l,hoverColor:c,fontSizeMedium:d,heightMedium:u}=e;return{menuBorderRadius:n,menuColor:r,menuBoxShadow:t,menuDividerColor:l,menuHeight:"calc(var(--n-option-height) * 6.6)",optionArrowColor:i,optionHeight:u,optionFontSize:d,optionColorHover:c,optionTextColor:o,optionTextColorActive:a,optionTextColorDisabled:s,optionCheckMarkColor:a,loadingColor:a,columnWidth:"180px"}}const V1={name:"Cascader",common:Z,peers:{InternalSelectMenu:Vr,InternalSelection:Sa,Scrollbar:cn,Checkbox:tr,Empty:Cd},self:W1},Pd={name:"Code",common:Z,self(e){const{textColor2:n,fontSize:t,fontWeightStrong:r,textColor3:o}=e;return{textColor:n,fontSize:t,fontWeightStrong:r,"mono-3":"#5c6370","hue-1":"#56b6c2","hue-2":"#61aeee","hue-3":"#c678dd","hue-4":"#98c379","hue-5":"#e06c75","hue-5-2":"#be5046","hue-6":"#d19a66","hue-6-2":"#e6c07b",lineNumberTextColor:o}}};function Td(e){const{fontWeight:n,textColor1:t,textColor2:r,textColorDisabled:o,dividerColor:i,fontSize:a}=e;return{titleFontSize:a,titleFontWeight:n,dividerColor:i,titleTextColor:t,titleTextColorDisabled:o,fontSize:a,textColor:r,arrowColor:r,arrowColorDisabled:o,itemMargin:"16px 0 0 0",titlePadding:"16px 0 0 0"}}const G1={common:Jn,self:Td},Y1={name:"Collapse",common:Z,self:Td},q1=Ze("collapse","width: 100%;",[Ze("collapse-item",`
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 margin: var(--n-item-margin);
 `,[Je("disabled",[Ne("header","cursor: not-allowed;",[Ne("header-main",`
 color: var(--n-title-text-color-disabled);
 `),Ze("collapse-item-arrow",`
 color: var(--n-arrow-color-disabled);
 `)])]),Ze("collapse-item","margin-left: 32px;"),Pe("&:first-child","margin-top: 0;"),Pe("&:first-child >",[Ne("header","padding-top: 0;")]),Je("left-arrow-placement",[Ne("header",[Ze("collapse-item-arrow","margin-right: 4px;")])]),Je("right-arrow-placement",[Ne("header",[Ze("collapse-item-arrow","margin-left: 4px;")])]),Ne("content-wrapper",[Ne("content-inner","padding-top: 16px;"),_d({duration:"0.15s"})]),Je("active",[Ne("header",[Je("active",[Ze("collapse-item-arrow","transform: rotate(90deg);")])])]),Pe("&:not(:first-child)","border-top: 1px solid var(--n-divider-color);"),wc("disabled",[Je("trigger-area-main",[Ne("header",[Ne("header-main","cursor: pointer;"),Ze("collapse-item-arrow","cursor: default;")])]),Je("trigger-area-arrow",[Ne("header",[Ze("collapse-item-arrow","cursor: pointer;")])]),Je("trigger-area-extra",[Ne("header",[Ne("header-extra","cursor: pointer;")])])]),Ne("header",`
 font-size: var(--n-title-font-size);
 display: flex;
 flex-wrap: nowrap;
 align-items: center;
 transition: color .3s var(--n-bezier);
 position: relative;
 padding: var(--n-title-padding);
 color: var(--n-title-text-color);
 `,[Ne("header-main",`
 display: flex;
 flex-wrap: nowrap;
 align-items: center;
 font-weight: var(--n-title-font-weight);
 transition: color .3s var(--n-bezier);
 flex: 1;
 color: var(--n-title-text-color);
 `),Ne("header-extra",`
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
 `)])])]),K1=Object.assign(Object.assign({},jr.props),{defaultExpandedNames:{type:[Array,String],default:null},expandedNames:[Array,String],arrowPlacement:{type:String,default:"left"},accordion:{type:Boolean,default:!1},displayDirective:{type:String,default:"if"},triggerAreas:{type:Array,default:()=>["main","extra","arrow"]},onItemHeaderClick:[Function,Array],"onUpdate:expandedNames":[Function,Array],onUpdateExpandedNames:[Function,Array],onExpandedNamesChange:{type:[Function,Array],validator:()=>!0,default:void 0}}),Rd="n-collapse",J1=qe({name:"Collapse",props:K1,slots:Object,setup(e,{slots:n}){const{mergedClsPrefixRef:t,inlineThemeDisabled:r,mergedRtlRef:o}=Fo(e),i=De(e.defaultExpandedNames),a=ve(()=>e.expandedNames),s=_h(a,i),l=jr("Collapse","-collapse",q1,G1,e,t);function c(h){const{"onUpdate:expandedNames":S,onUpdateExpandedNames:C,onExpandedNamesChange:b}=e;C&&fr(C,h),S&&fr(S,h),b&&fr(b,h),i.value=h}function d(h){const{onItemHeaderClick:S}=e;S&&fr(S,h)}function u(h,S,C){const{accordion:b}=e,{value:y}=s;if(b)h?(c([S]),d({name:S,expanded:!0,event:C})):(c([]),d({name:S,expanded:!1,event:C}));else if(!Array.isArray(y))c([S]),d({name:S,expanded:!0,event:C});else{const A=y.slice(),P=A.findIndex(N=>S===N);~P?(A.splice(P,1),c(A),d({name:S,expanded:!1,event:C})):(A.push(S),c(A),d({name:S,expanded:!0,event:C}))}}st(Rd,{props:e,mergedClsPrefixRef:t,expandedNamesRef:s,slots:n,toggleItem:u});const m=ma("Collapse",o,t),p=ve(()=>{const{common:{cubicBezierEaseInOut:h},self:{titleFontWeight:S,dividerColor:C,titlePadding:b,titleTextColor:y,titleTextColorDisabled:A,textColor:P,arrowColor:N,fontSize:F,titleFontSize:U,arrowColorDisabled:D,itemMargin:j}}=l.value;return{"--n-font-size":F,"--n-bezier":h,"--n-text-color":P,"--n-divider-color":C,"--n-title-padding":b,"--n-title-font-size":U,"--n-title-text-color":y,"--n-title-text-color-disabled":A,"--n-title-font-weight":S,"--n-arrow-color":N,"--n-arrow-color-disabled":D,"--n-item-margin":j}}),g=r?Fc("collapse",void 0,p,e):void 0;return{rtlEnabled:m,mergedTheme:l,mergedClsPrefix:t,cssVars:r?void 0:p,themeClass:g==null?void 0:g.themeClass,onRender:g==null?void 0:g.onRender}},render(){var e;return(e=this.onRender)===null||e===void 0||e.call(this),te("div",{class:[`${this.mergedClsPrefix}-collapse`,this.rtlEnabled&&`${this.mergedClsPrefix}-collapse--rtl`,this.themeClass],style:this.cssVars},this.$slots)}}),Q1=qe({name:"CollapseItemContent",props:{displayDirective:{type:String,required:!0},show:Boolean,clsPrefix:{type:String,required:!0}},setup(e){return{onceTrue:xh(kr(e,"show"))}},render(){return te(ud,null,{default:()=>{const{show:e,displayDirective:n,onceTrue:t,clsPrefix:r}=this,o=n==="show"&&t,i=te("div",{class:`${r}-collapse-item__content-wrapper`},te("div",{class:`${r}-collapse-item__content-inner`},this.$slots));return o?Dl(i,[[dp,e]]):e?i:null}})}}),X1={title:String,name:[String,Number],disabled:Boolean,displayDirective:String},Z1=qe({name:"CollapseItem",props:X1,setup(e){const{mergedRtlRef:n}=Fo(e),t=Lc(),r=wi(()=>{var u;return(u=e.name)!==null&&u!==void 0?u:t}),o=Ye(Rd);o||kc("collapse-item","`n-collapse-item` must be placed inside `n-collapse`.");const{expandedNamesRef:i,props:a,mergedClsPrefixRef:s,slots:l}=o,c=ve(()=>{const{value:u}=i;if(Array.isArray(u)){const{value:m}=r;return!~u.findIndex(p=>p===m)}else if(u){const{value:m}=r;return m!==u}return!0});return{rtlEnabled:ma("Collapse",n,s),collapseSlots:l,randomName:t,mergedClsPrefix:s,collapsed:c,triggerAreas:kr(a,"triggerAreas"),mergedDisplayDirective:ve(()=>{const{displayDirective:u}=e;return u||a.displayDirective}),arrowPlacement:ve(()=>a.arrowPlacement),handleClick(u){let m="main";ms(u,"arrow")&&(m="arrow"),ms(u,"extra")&&(m="extra"),a.triggerAreas.includes(m)&&o&&!e.disabled&&o.toggleItem(c.value,r.value,u)}}},render(){const{collapseSlots:e,$slots:n,arrowPlacement:t,collapsed:r,mergedDisplayDirective:o,mergedClsPrefix:i,disabled:a,triggerAreas:s}=this,l=Cs(n.header,{collapsed:r},()=>[this.title]),c=n["header-extra"]||e["header-extra"],d=n.arrow||e.arrow;return te("div",{class:[`${i}-collapse-item`,`${i}-collapse-item--${t}-arrow-placement`,a&&`${i}-collapse-item--disabled`,!r&&`${i}-collapse-item--active`,s.map(u=>`${i}-collapse-item--trigger-area-${u}`)]},te("div",{class:[`${i}-collapse-item__header`,!r&&`${i}-collapse-item__header--active`]},te("div",{class:`${i}-collapse-item__header-main`,onClick:this.handleClick},t==="right"&&l,te("div",{class:`${i}-collapse-item-arrow`,key:this.rtlEnabled?0:1,"data-arrow":!0},Cs(d,{collapsed:r},()=>[te(Ca,{clsPrefix:i},{default:()=>this.rtlEnabled?te(U0,null):te($0,null)})])),t==="left"&&l),Oh(c,{collapsed:r},u=>te("div",{class:`${i}-collapse-item__header-extra`,onClick:this.handleClick,"data-extra":!0},u))),te(Q1,{clsPrefix:i,displayDirective:o,show:!r},n))}});function eC(e){const{cubicBezierEaseInOut:n}=e;return{bezier:n}}const nC={name:"CollapseTransition",common:Z,self:eC};function tC(e){const{fontSize:n,boxShadow2:t,popoverColor:r,textColor2:o,borderRadius:i,borderColor:a,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,dividerColor:p}=e;return{panelFontSize:n,boxShadow:t,color:r,textColor:o,borderRadius:i,border:`1px solid ${a}`,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,dividerColor:p}}const rC={name:"ColorPicker",common:Z,peers:{Input:vn,Button:mn},self:tC},oC={abstract:Boolean,bordered:{type:Boolean,default:void 0},clsPrefix:String,locale:Object,dateLocale:Object,namespace:String,rtl:Array,tag:{type:String,default:"div"},hljs:Object,katex:Object,theme:Object,themeOverrides:Object,componentOptions:Object,icons:Object,breakpoints:Object,preflightStyleDisabled:Boolean,styleMountTarget:Object,inlineThemeDisabled:{type:Boolean,default:void 0},as:{type:String,validator:()=>(Rh("config-provider","`as` is deprecated, please use `tag` instead."),!0),default:void 0}},iC=qe({name:"ConfigProvider",alias:["App"],props:oC,setup(e){const n=Ye(dt,null),t=ve(()=>{const{theme:h}=e;if(h===null)return;const S=n==null?void 0:n.mergedThemeRef.value;return h===void 0?S:S===void 0?h:Object.assign({},S,h)}),r=ve(()=>{const{themeOverrides:h}=e;if(h!==null){if(h===void 0)return n==null?void 0:n.mergedThemeOverridesRef.value;{const S=n==null?void 0:n.mergedThemeOverridesRef.value;return S===void 0?h:pr({},S,h)}}}),o=wi(()=>{const{namespace:h}=e;return h===void 0?n==null?void 0:n.mergedNamespaceRef.value:h}),i=wi(()=>{const{bordered:h}=e;return h===void 0?n==null?void 0:n.mergedBorderedRef.value:h}),a=ve(()=>{const{icons:h}=e;return h===void 0?n==null?void 0:n.mergedIconsRef.value:h}),s=ve(()=>{const{componentOptions:h}=e;return h!==void 0?h:n==null?void 0:n.mergedComponentPropsRef.value}),l=ve(()=>{const{clsPrefix:h}=e;return h!==void 0?h:n?n.mergedClsPrefixRef.value:Oi}),c=ve(()=>{var h;const{rtl:S}=e;if(S===void 0)return n==null?void 0:n.mergedRtlRef.value;const C={};for(const b of S)C[b.name]=gi(b),(h=b.peers)===null||h===void 0||h.forEach(y=>{y.name in C||(C[y.name]=gi(y))});return C}),d=ve(()=>e.breakpoints||(n==null?void 0:n.mergedBreakpointsRef.value)),u=e.inlineThemeDisabled||(n==null?void 0:n.inlineThemeDisabled),m=e.preflightStyleDisabled||(n==null?void 0:n.preflightStyleDisabled),p=e.styleMountTarget||(n==null?void 0:n.styleMountTarget),g=ve(()=>{const{value:h}=t,{value:S}=r,C=S&&Object.keys(S).length!==0,b=h==null?void 0:h.name;return b?C?`${b}-${wr(JSON.stringify(r.value))}`:b:C?wr(JSON.stringify(r.value)):""});return st(dt,{mergedThemeHashRef:g,mergedBreakpointsRef:d,mergedRtlRef:c,mergedIconsRef:a,mergedComponentPropsRef:s,mergedBorderedRef:i,mergedNamespaceRef:o,mergedClsPrefixRef:l,mergedLocaleRef:ve(()=>{const{locale:h}=e;if(h!==null)return h===void 0?n==null?void 0:n.mergedLocaleRef.value:h}),mergedDateLocaleRef:ve(()=>{const{dateLocale:h}=e;if(h!==null)return h===void 0?n==null?void 0:n.mergedDateLocaleRef.value:h}),mergedHljsRef:ve(()=>{const{hljs:h}=e;return h===void 0?n==null?void 0:n.mergedHljsRef.value:h}),mergedKatexRef:ve(()=>{const{katex:h}=e;return h===void 0?n==null?void 0:n.mergedKatexRef.value:h}),mergedThemeRef:t,mergedThemeOverridesRef:r,inlineThemeDisabled:u||!1,preflightStyleDisabled:m||!1,styleMountTarget:p}),{mergedClsPrefix:l,mergedBordered:i,mergedNamespace:o,mergedTheme:t,mergedThemeOverrides:r}},render(){var e,n,t,r;return this.abstract?(r=(t=this.$slots).default)===null||r===void 0?void 0:r.call(t):te(this.as||this.tag,{class:`${this.mergedClsPrefix||Oi}-config-provider`},(n=(e=this.$slots).default)===null||n===void 0?void 0:n.call(e))}}),Id={name:"Popselect",common:Z,peers:{Popover:It,InternalSelectMenu:Vr}};function wd(e){const{boxShadow2:n}=e;return{menuBoxShadow:n}}const Xx={name:"Select",common:Jn,peers:{InternalSelection:p1,InternalSelectMenu:l1},self:wd},Od={name:"Select",common:Z,peers:{InternalSelection:Sa,InternalSelectMenu:Vr},self:wd},aC={itemPaddingSmall:"0 4px",itemMarginSmall:"0 0 0 8px",itemMarginSmallRtl:"0 8px 0 0",itemPaddingMedium:"0 4px",itemMarginMedium:"0 0 0 8px",itemMarginMediumRtl:"0 8px 0 0",itemPaddingLarge:"0 4px",itemMarginLarge:"0 0 0 8px",itemMarginLargeRtl:"0 8px 0 0",buttonIconSizeSmall:"14px",buttonIconSizeMedium:"16px",buttonIconSizeLarge:"18px",inputWidthSmall:"60px",selectWidthSmall:"unset",inputMarginSmall:"0 0 0 8px",inputMarginSmallRtl:"0 8px 0 0",selectMarginSmall:"0 0 0 8px",prefixMarginSmall:"0 8px 0 0",suffixMarginSmall:"0 0 0 8px",inputWidthMedium:"60px",selectWidthMedium:"unset",inputMarginMedium:"0 0 0 8px",inputMarginMediumRtl:"0 8px 0 0",selectMarginMedium:"0 0 0 8px",prefixMarginMedium:"0 8px 0 0",suffixMarginMedium:"0 0 0 8px",inputWidthLarge:"60px",selectWidthLarge:"unset",inputMarginLarge:"0 0 0 8px",inputMarginLargeRtl:"0 8px 0 0",selectMarginLarge:"0 0 0 8px",prefixMarginLarge:"0 8px 0 0",suffixMarginLarge:"0 0 0 8px"};function sC(e){const{textColor2:n,primaryColor:t,primaryColorHover:r,primaryColorPressed:o,inputColorDisabled:i,textColorDisabled:a,borderColor:s,borderRadius:l,fontSizeTiny:c,fontSizeSmall:d,fontSizeMedium:u,heightTiny:m,heightSmall:p,heightMedium:g}=e;return Object.assign(Object.assign({},aC),{buttonColor:"#0000",buttonColorHover:"#0000",buttonColorPressed:"#0000",buttonBorder:`1px solid ${s}`,buttonBorderHover:`1px solid ${s}`,buttonBorderPressed:`1px solid ${s}`,buttonIconColor:n,buttonIconColorHover:n,buttonIconColorPressed:n,itemTextColor:n,itemTextColorHover:r,itemTextColorPressed:o,itemTextColorActive:t,itemTextColorDisabled:a,itemColor:"#0000",itemColorHover:"#0000",itemColorPressed:"#0000",itemColorActive:"#0000",itemColorActiveHover:"#0000",itemColorDisabled:i,itemBorder:"1px solid #0000",itemBorderHover:"1px solid #0000",itemBorderPressed:"1px solid #0000",itemBorderActive:`1px solid ${t}`,itemBorderDisabled:`1px solid ${s}`,itemBorderRadius:l,itemSizeSmall:m,itemSizeMedium:p,itemSizeLarge:g,itemFontSizeSmall:c,itemFontSizeMedium:d,itemFontSizeLarge:u,jumperFontSizeSmall:c,jumperFontSizeMedium:d,jumperFontSizeLarge:u,jumperTextColor:n,jumperTextColorDisabled:a})}const Dd={name:"Pagination",common:Z,peers:{Select:Od,Input:vn,Popselect:Id},self(e){const{primaryColor:n,opacity3:t}=e,r=le(n,{alpha:Number(t)}),o=sC(e);return o.itemBorderActive=`1px solid ${r}`,o.itemBorderDisabled="1px solid #0000",o}},lC={padding:"4px 0",optionIconSizeSmall:"14px",optionIconSizeMedium:"16px",optionIconSizeLarge:"16px",optionIconSizeHuge:"18px",optionSuffixWidthSmall:"14px",optionSuffixWidthMedium:"14px",optionSuffixWidthLarge:"16px",optionSuffixWidthHuge:"16px",optionIconSuffixWidthSmall:"32px",optionIconSuffixWidthMedium:"32px",optionIconSuffixWidthLarge:"36px",optionIconSuffixWidthHuge:"36px",optionPrefixWidthSmall:"14px",optionPrefixWidthMedium:"14px",optionPrefixWidthLarge:"16px",optionPrefixWidthHuge:"16px",optionIconPrefixWidthSmall:"36px",optionIconPrefixWidthMedium:"36px",optionIconPrefixWidthLarge:"40px",optionIconPrefixWidthHuge:"40px"};function cC(e){const{primaryColor:n,textColor2:t,dividerColor:r,hoverColor:o,popoverColor:i,invertedColor:a,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:d,fontSizeHuge:u,heightSmall:m,heightMedium:p,heightLarge:g,heightHuge:h,textColor3:S,opacityDisabled:C}=e;return Object.assign(Object.assign({},lC),{optionHeightSmall:m,optionHeightMedium:p,optionHeightLarge:g,optionHeightHuge:h,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:d,fontSizeHuge:u,optionTextColor:t,optionTextColorHover:t,optionTextColorActive:n,optionTextColorChildActive:n,color:i,dividerColor:r,suffixColor:t,prefixColor:t,optionColorHover:o,optionColorActive:le(n,{alpha:.1}),groupHeaderTextColor:S,optionTextColorInverted:"#BBB",optionTextColorHoverInverted:"#FFF",optionTextColorActiveInverted:"#FFF",optionTextColorChildActiveInverted:"#FFF",colorInverted:a,dividerColorInverted:"#BBB",suffixColorInverted:"#BBB",prefixColorInverted:"#BBB",optionColorHoverInverted:n,optionColorActiveInverted:n,groupHeaderTextColorInverted:"#AAA",optionOpacityDisabled:C})}const va={name:"Dropdown",common:Z,peers:{Popover:It},self(e){const{primaryColorSuppl:n,primaryColor:t,popoverColor:r}=e,o=cC(e);return o.colorInverted=r,o.optionColorActive=le(t,{alpha:.15}),o.optionColorActiveInverted=n,o.optionColorHoverInverted=n,o}},dC={padding:"8px 14px"},Uo={name:"Tooltip",common:Z,peers:{Popover:It},self(e){const{borderRadius:n,boxShadow2:t,popoverColor:r,textColor2:o}=e;return Object.assign(Object.assign({},dC),{borderRadius:n,boxShadow:t,color:r,textColor:o})}},Nd={name:"Ellipsis",common:Z,peers:{Tooltip:Uo}},uC={radioSizeSmall:"14px",radioSizeMedium:"16px",radioSizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"},Md={name:"Radio",common:Z,self(e){const{borderColor:n,primaryColor:t,baseColor:r,textColorDisabled:o,inputColorDisabled:i,textColor2:a,opacityDisabled:s,borderRadius:l,fontSizeSmall:c,fontSizeMedium:d,fontSizeLarge:u,heightSmall:m,heightMedium:p,heightLarge:g,lineHeight:h}=e;return Object.assign(Object.assign({},uC),{labelLineHeight:h,buttonHeightSmall:m,buttonHeightMedium:p,buttonHeightLarge:g,fontSizeSmall:c,fontSizeMedium:d,fontSizeLarge:u,boxShadow:`inset 0 0 0 1px ${n}`,boxShadowActive:`inset 0 0 0 1px ${t}`,boxShadowFocus:`inset 0 0 0 1px ${t}, 0 0 0 2px ${le(t,{alpha:.3})}`,boxShadowHover:`inset 0 0 0 1px ${t}`,boxShadowDisabled:`inset 0 0 0 1px ${n}`,color:"#0000",colorDisabled:i,colorActive:"#0000",textColor:a,textColorDisabled:o,dotColorActive:t,dotColorDisabled:n,buttonBorderColor:n,buttonBorderColorActive:t,buttonBorderColorHover:t,buttonColor:"#0000",buttonColorActive:t,buttonTextColor:a,buttonTextColorActive:r,buttonTextColorHover:t,opacityDisabled:s,buttonBoxShadowFocus:`inset 0 0 0 1px ${t}, 0 0 0 2px ${le(t,{alpha:.3})}`,buttonBoxShadowHover:`inset 0 0 0 1px ${t}`,buttonBoxShadow:"inset 0 0 0 1px #0000",buttonBorderRadius:l})}},fC={thPaddingSmall:"8px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"8px",tdPaddingMedium:"12px",tdPaddingLarge:"12px",sorterSize:"15px",resizableContainerSize:"8px",resizableSize:"2px",filterSize:"15px",paginationMargin:"12px 0 0 0",emptyPadding:"48px 0",actionPadding:"8px 12px",actionButtonMargin:"0 8px 0 0"};function pC(e){const{cardColor:n,modalColor:t,popoverColor:r,textColor2:o,textColor1:i,tableHeaderColor:a,tableColorHover:s,iconColor:l,primaryColor:c,fontWeightStrong:d,borderRadius:u,lineHeight:m,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,dividerColor:S,heightSmall:C,opacityDisabled:b,tableColorStriped:y}=e;return Object.assign(Object.assign({},fC),{actionDividerColor:S,lineHeight:m,borderRadius:u,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,borderColor:de(n,S),tdColorHover:de(n,s),tdColorSorting:de(n,s),tdColorStriped:de(n,y),thColor:de(n,a),thColorHover:de(de(n,a),s),thColorSorting:de(de(n,a),s),tdColor:n,tdTextColor:o,thTextColor:i,thFontWeight:d,thButtonColorHover:s,thIconColor:l,thIconColorActive:c,borderColorModal:de(t,S),tdColorHoverModal:de(t,s),tdColorSortingModal:de(t,s),tdColorStripedModal:de(t,y),thColorModal:de(t,a),thColorHoverModal:de(de(t,a),s),thColorSortingModal:de(de(t,a),s),tdColorModal:t,borderColorPopover:de(r,S),tdColorHoverPopover:de(r,s),tdColorSortingPopover:de(r,s),tdColorStripedPopover:de(r,y),thColorPopover:de(r,a),thColorHoverPopover:de(de(r,a),s),thColorSortingPopover:de(de(r,a),s),tdColorPopover:r,boxShadowBefore:"inset -12px 0 8px -12px rgba(0, 0, 0, .18)",boxShadowAfter:"inset 12px 0 8px -12px rgba(0, 0, 0, .18)",loadingColor:c,loadingSize:C,opacityLoading:b})}const hC={name:"DataTable",common:Z,peers:{Button:mn,Checkbox:tr,Radio:Md,Pagination:Dd,Scrollbar:cn,Empty:Rt,Popover:It,Ellipsis:Nd,Dropdown:va},self(e){const n=pC(e);return n.boxShadowAfter="inset 12px 0 8px -12px rgba(0, 0, 0, .36)",n.boxShadowBefore="inset -12px 0 8px -12px rgba(0, 0, 0, .36)",n}};function mC(e){const{textColorBase:n,opacity1:t,opacity2:r,opacity3:o,opacity4:i,opacity5:a}=e;return{color:n,opacity1Depth:t,opacity2Depth:r,opacity3Depth:o,opacity4Depth:i,opacity5Depth:a}}const gC={name:"Icon",common:Z,self:mC},CC={itemFontSize:"12px",itemHeight:"36px",itemWidth:"52px",panelActionPadding:"8px 0"};function SC(e){const{popoverColor:n,textColor2:t,primaryColor:r,hoverColor:o,dividerColor:i,opacityDisabled:a,boxShadow2:s,borderRadius:l,iconColor:c,iconColorDisabled:d}=e;return Object.assign(Object.assign({},CC),{panelColor:n,panelBoxShadow:s,panelDividerColor:i,itemTextColor:t,itemTextColorActive:r,itemColorHover:o,itemOpacityDisabled:a,itemBorderRadius:l,borderRadius:l,iconColor:c,iconColorDisabled:d})}const Ld={name:"TimePicker",common:Z,peers:{Scrollbar:cn,Button:mn,Input:vn},self:SC},vC={itemSize:"24px",itemCellWidth:"38px",itemCellHeight:"32px",scrollItemWidth:"80px",scrollItemHeight:"40px",panelExtraFooterPadding:"8px 12px",panelActionPadding:"8px 12px",calendarTitlePadding:"0",calendarTitleHeight:"28px",arrowSize:"14px",panelHeaderPadding:"8px 12px",calendarDaysHeight:"32px",calendarTitleGridTempateColumns:"28px 28px 1fr 28px 28px",calendarLeftPaddingDate:"6px 12px 4px 12px",calendarLeftPaddingDatetime:"4px 12px",calendarLeftPaddingDaterange:"6px 12px 4px 12px",calendarLeftPaddingDatetimerange:"4px 12px",calendarLeftPaddingMonth:"0",calendarLeftPaddingYear:"0",calendarLeftPaddingQuarter:"0",calendarLeftPaddingMonthrange:"0",calendarLeftPaddingQuarterrange:"0",calendarLeftPaddingYearrange:"0",calendarLeftPaddingWeek:"6px 12px 4px 12px",calendarRightPaddingDate:"6px 12px 4px 12px",calendarRightPaddingDatetime:"4px 12px",calendarRightPaddingDaterange:"6px 12px 4px 12px",calendarRightPaddingDatetimerange:"4px 12px",calendarRightPaddingMonth:"0",calendarRightPaddingYear:"0",calendarRightPaddingQuarter:"0",calendarRightPaddingMonthrange:"0",calendarRightPaddingQuarterrange:"0",calendarRightPaddingYearrange:"0",calendarRightPaddingWeek:"0"};function bC(e){const{hoverColor:n,fontSize:t,textColor2:r,textColorDisabled:o,popoverColor:i,primaryColor:a,borderRadiusSmall:s,iconColor:l,iconColorDisabled:c,textColor1:d,dividerColor:u,boxShadow2:m,borderRadius:p,fontWeightStrong:g}=e;return Object.assign(Object.assign({},vC),{itemFontSize:t,calendarDaysFontSize:t,calendarTitleFontSize:t,itemTextColor:r,itemTextColorDisabled:o,itemTextColorActive:i,itemTextColorCurrent:a,itemColorIncluded:le(a,{alpha:.1}),itemColorHover:n,itemColorDisabled:n,itemColorActive:a,itemBorderRadius:s,panelColor:i,panelTextColor:r,arrowColor:l,calendarTitleTextColor:d,calendarTitleColorHover:n,calendarDaysTextColor:r,panelHeaderDividerColor:u,calendarDaysDividerColor:u,calendarDividerColor:u,panelActionDividerColor:u,panelBoxShadow:m,panelBorderRadius:p,calendarTitleFontWeight:g,scrollItemBorderRadius:p,iconColor:l,iconColorDisabled:c})}const xC={name:"DatePicker",common:Z,peers:{Input:vn,Button:mn,TimePicker:Ld,Scrollbar:cn},self(e){const{popoverColor:n,hoverColor:t,primaryColor:r}=e,o=bC(e);return o.itemColorDisabled=de(n,t),o.itemColorIncluded=le(r,{alpha:.15}),o.itemColorHover=de(n,t),o}},_C={thPaddingBorderedSmall:"8px 12px",thPaddingBorderedMedium:"12px 16px",thPaddingBorderedLarge:"16px 24px",thPaddingSmall:"0",thPaddingMedium:"0",thPaddingLarge:"0",tdPaddingBorderedSmall:"8px 12px",tdPaddingBorderedMedium:"12px 16px",tdPaddingBorderedLarge:"16px 24px",tdPaddingSmall:"0 0 8px 0",tdPaddingMedium:"0 0 12px 0",tdPaddingLarge:"0 0 16px 0"};function yC(e){const{tableHeaderColor:n,textColor2:t,textColor1:r,cardColor:o,modalColor:i,popoverColor:a,dividerColor:s,borderRadius:l,fontWeightStrong:c,lineHeight:d,fontSizeSmall:u,fontSizeMedium:m,fontSizeLarge:p}=e;return Object.assign(Object.assign({},_C),{lineHeight:d,fontSizeSmall:u,fontSizeMedium:m,fontSizeLarge:p,titleTextColor:r,thColor:de(o,n),thColorModal:de(i,n),thColorPopover:de(a,n),thTextColor:r,thFontWeight:c,tdTextColor:t,tdColor:o,tdColorModal:i,tdColorPopover:a,borderColor:de(o,s),borderColorModal:de(i,s),borderColorPopover:de(a,s),borderRadius:l})}const EC={name:"Descriptions",common:Z,self:yC},AC={titleFontSize:"18px",padding:"16px 28px 20px 28px",iconSize:"28px",actionSpace:"12px",contentMargin:"8px 0 16px 0",iconMargin:"0 4px 0 0",iconMarginIconTop:"4px 0 8px 0",closeSize:"22px",closeIconSize:"18px",closeMargin:"20px 26px 0 0",closeMarginIconTop:"10px 16px 0 0"};function PC(e){const{textColor1:n,textColor2:t,modalColor:r,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,infoColor:c,successColor:d,warningColor:u,errorColor:m,primaryColor:p,dividerColor:g,borderRadius:h,fontWeightStrong:S,lineHeight:C,fontSize:b}=e;return Object.assign(Object.assign({},AC),{fontSize:b,lineHeight:C,border:`1px solid ${g}`,titleTextColor:n,textColor:t,color:r,closeColorHover:s,closeColorPressed:l,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeBorderRadius:h,iconColor:p,iconColorInfo:c,iconColorSuccess:d,iconColorWarning:u,iconColorError:m,borderRadius:h,titleFontWeight:S})}const kd={name:"Dialog",common:Z,peers:{Button:mn},self:PC};function TC(e){const{modalColor:n,textColor2:t,boxShadow3:r}=e;return{color:n,textColor:t,boxShadow:r}}const RC={name:"Modal",common:Z,peers:{Scrollbar:cn,Dialog:kd,Card:Ad},self:TC},IC={name:"LoadingBar",common:Z,self(e){const{primaryColor:n}=e;return{colorError:"red",colorLoading:n,height:"2px"}}},wC="n-message-api",Fd="n-message-provider",OC={margin:"0 0 8px 0",padding:"10px 20px",maxWidth:"720px",minWidth:"420px",iconMargin:"0 10px 0 0",closeMargin:"0 0 0 10px",closeSize:"20px",closeIconSize:"16px",iconSize:"20px",fontSize:"14px"};function Bd(e){const{textColor2:n,closeIconColor:t,closeIconColorHover:r,closeIconColorPressed:o,infoColor:i,successColor:a,errorColor:s,warningColor:l,popoverColor:c,boxShadow2:d,primaryColor:u,lineHeight:m,borderRadius:p,closeColorHover:g,closeColorPressed:h}=e;return Object.assign(Object.assign({},OC),{closeBorderRadius:p,textColor:n,textColorInfo:n,textColorSuccess:n,textColorError:n,textColorWarning:n,textColorLoading:n,color:c,colorInfo:c,colorSuccess:c,colorError:c,colorWarning:c,colorLoading:c,boxShadow:d,boxShadowInfo:d,boxShadowSuccess:d,boxShadowError:d,boxShadowWarning:d,boxShadowLoading:d,iconColor:n,iconColorInfo:i,iconColorSuccess:a,iconColorWarning:l,iconColorError:s,iconColorLoading:u,closeColorHover:g,closeColorPressed:h,closeIconColor:t,closeIconColorHover:r,closeIconColorPressed:o,closeColorHoverInfo:g,closeColorPressedInfo:h,closeIconColorInfo:t,closeIconColorHoverInfo:r,closeIconColorPressedInfo:o,closeColorHoverSuccess:g,closeColorPressedSuccess:h,closeIconColorSuccess:t,closeIconColorHoverSuccess:r,closeIconColorPressedSuccess:o,closeColorHoverError:g,closeColorPressedError:h,closeIconColorError:t,closeIconColorHoverError:r,closeIconColorPressedError:o,closeColorHoverWarning:g,closeColorPressedWarning:h,closeIconColorWarning:t,closeIconColorHoverWarning:r,closeIconColorPressedWarning:o,closeColorHoverLoading:g,closeColorPressedLoading:h,closeIconColorLoading:t,closeIconColorHoverLoading:r,closeIconColorPressedLoading:o,loadingColor:u,lineHeight:m,borderRadius:p,border:"0"})}const DC={common:Jn,self:Bd},NC={name:"Message",common:Z,self:Bd},Hd={icon:Function,type:{type:String,default:"info"},content:[String,Number,Function],showIcon:{type:Boolean,default:!0},closable:Boolean,keepAliveOnHover:Boolean,onClose:Function,onMouseenter:Function,onMouseleave:Function},MC=Pe([Ze("message-wrapper",`
 margin: var(--n-margin);
 z-index: 0;
 transform-origin: top center;
 display: flex;
 `,[_d({overflow:"visible",originalTransition:"transform .3s var(--n-bezier)",enterToProps:{transform:"scale(1)"},leaveToProps:{transform:"scale(0.85)"}})]),Ze("message",`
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
 `,[Ne("content",`
 display: inline-block;
 line-height: var(--n-line-height);
 font-size: var(--n-font-size);
 `),Ne("icon",`
 position: relative;
 margin: var(--n-icon-margin);
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 font-size: var(--n-icon-size);
 flex-shrink: 0;
 `,[["default","info","success","warning","error","loading"].map(e=>Je(`${e}-type`,[Pe("> *",`
 color: var(--n-icon-color-${e});
 transition: color .3s var(--n-bezier);
 `)])),Pe("> *",`
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 `,[Fi()])]),Ne("close",`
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
 `,[Je("top",`
 top: 12px;
 left: 0;
 right: 0;
 `),Je("top-left",`
 top: 12px;
 left: 12px;
 right: 0;
 align-items: flex-start;
 `),Je("top-right",`
 top: 12px;
 left: 0;
 right: 12px;
 align-items: flex-end;
 `),Je("bottom",`
 bottom: 4px;
 left: 0;
 right: 0;
 justify-content: flex-end;
 `),Je("bottom-left",`
 bottom: 4px;
 left: 12px;
 right: 0;
 justify-content: flex-end;
 align-items: flex-start;
 `),Je("bottom-right",`
 bottom: 4px;
 left: 0;
 right: 12px;
 justify-content: flex-end;
 align-items: flex-end;
 `)])]),LC={info:()=>te(V0,null),success:()=>te(G0,null),warning:()=>te(Y0,null),error:()=>te(W0,null),default:()=>null},kC=qe({name:"Message",props:Object.assign(Object.assign({},Hd),{render:Function}),setup(e){const{inlineThemeDisabled:n,mergedRtlRef:t}=Fo(e),{props:r,mergedClsPrefixRef:o}=Ye(Fd),i=ma("Message",t,o),a=jr("Message","-message",MC,DC,r,o),s=ve(()=>{const{type:c}=e,{common:{cubicBezierEaseInOut:d},self:{padding:u,margin:m,maxWidth:p,iconMargin:g,closeMargin:h,closeSize:S,iconSize:C,fontSize:b,lineHeight:y,borderRadius:A,border:P,iconColorInfo:N,iconColorSuccess:F,iconColorWarning:U,iconColorError:D,iconColorLoading:j,closeIconSize:X,closeBorderRadius:E,[Xn("textColor",c)]:B,[Xn("boxShadow",c)]:v,[Xn("color",c)]:W,[Xn("closeColorHover",c)]:ae,[Xn("closeColorPressed",c)]:Y,[Xn("closeIconColor",c)]:re,[Xn("closeIconColorPressed",c)]:J,[Xn("closeIconColorHover",c)]:ue}}=a.value;return{"--n-bezier":d,"--n-margin":m,"--n-padding":u,"--n-max-width":p,"--n-font-size":b,"--n-icon-margin":g,"--n-icon-size":C,"--n-close-icon-size":X,"--n-close-border-radius":E,"--n-close-size":S,"--n-close-margin":h,"--n-text-color":B,"--n-color":W,"--n-box-shadow":v,"--n-icon-color-info":N,"--n-icon-color-success":F,"--n-icon-color-warning":U,"--n-icon-color-error":D,"--n-icon-color-loading":j,"--n-close-color-hover":ae,"--n-close-color-pressed":Y,"--n-close-icon-color":re,"--n-close-icon-color-pressed":J,"--n-close-icon-color-hover":ue,"--n-line-height":y,"--n-border-radius":A,"--n-border":P}}),l=n?Fc("message",ve(()=>e.type[0]),s,{}):void 0;return{mergedClsPrefix:o,rtlEnabled:i,messageProviderProps:r,handleClose(){var c;(c=e.onClose)===null||c===void 0||c.call(e)},cssVars:n?void 0:s,themeClass:l==null?void 0:l.themeClass,onRender:l==null?void 0:l.onRender,placement:r.placement}},render(){const{render:e,type:n,closable:t,content:r,mergedClsPrefix:o,cssVars:i,themeClass:a,onRender:s,icon:l,handleClose:c,showIcon:d}=this;s==null||s();let u;return te("div",{class:[`${o}-message-wrapper`,a],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:[{alignItems:this.placement.startsWith("top")?"flex-start":"flex-end"},i]},e?e(this.$props):te("div",{class:[`${o}-message ${o}-message--${n}-type`,this.rtlEnabled&&`${o}-message--rtl`]},(u=FC(l,n,o))&&d?te("div",{class:`${o}-message__icon ${o}-message__icon--${n}-type`},te(dd,null,{default:()=>u})):null,te("div",{class:`${o}-message__content`},wh(r)),t?te(J0,{clsPrefix:o,class:`${o}-message__close`,onClick:c,absolute:!0}):null))}});function FC(e,n,t){if(typeof e=="function")return e();{const r=n==="loading"?te(Z0,{clsPrefix:t,strokeWidth:24,scale:.85}):LC[n]();return r?te(Ca,{clsPrefix:t,key:n},{default:()=>r}):null}}const BC=qe({name:"MessageEnvironment",props:Object.assign(Object.assign({},Hd),{duration:{type:Number,default:3e3},onAfterLeave:Function,onLeave:Function,internalKey:{type:String,required:!0},onInternalAfterLeave:Function,onHide:Function,onAfterHide:Function}),setup(e){let n=null;const t=De(!0);Jt(()=>{r()});function r(){const{duration:d}=e;d&&(n=window.setTimeout(a,d))}function o(d){d.currentTarget===d.target&&n!==null&&(window.clearTimeout(n),n=null)}function i(d){d.currentTarget===d.target&&r()}function a(){const{onHide:d}=e;t.value=!1,n&&(window.clearTimeout(n),n=null),d&&d()}function s(){const{onClose:d}=e;d&&d(),a()}function l(){const{onAfterLeave:d,onInternalAfterLeave:u,onAfterHide:m,internalKey:p}=e;d&&d(),u&&u(p),m&&m()}function c(){a()}return{show:t,hide:a,handleClose:s,handleAfterLeave:l,handleMouseleave:i,handleMouseenter:o,deactivate:c}},render(){return te(ud,{appear:!0,onAfterLeave:this.handleAfterLeave,onLeave:this.onLeave},{default:()=>[this.show?te(kC,{content:this.content,type:this.type,icon:this.icon,showIcon:this.showIcon,closable:this.closable,onClose:this.handleClose,onMouseenter:this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.keepAliveOnHover?this.handleMouseleave:void 0}):null]})}}),HC=Object.assign(Object.assign({},jr.props),{to:[String,Object],duration:{type:Number,default:3e3},keepAliveOnHover:Boolean,max:Number,placement:{type:String,default:"top"},closable:Boolean,containerClass:String,containerStyle:[String,Object]}),zC=qe({name:"MessageProvider",props:HC,setup(e){const{mergedClsPrefixRef:n}=Fo(e),t=De([]),r=De({}),o={create(l,c){return i(l,Object.assign({type:"default"},c))},info(l,c){return i(l,Object.assign(Object.assign({},c),{type:"info"}))},success(l,c){return i(l,Object.assign(Object.assign({},c),{type:"success"}))},warning(l,c){return i(l,Object.assign(Object.assign({},c),{type:"warning"}))},error(l,c){return i(l,Object.assign(Object.assign({},c),{type:"error"}))},loading(l,c){return i(l,Object.assign(Object.assign({},c),{type:"loading"}))},destroyAll:s};st(Fd,{props:e,mergedClsPrefixRef:n}),st(wC,o);function i(l,c){const d=Lc(),u=Lr(Object.assign(Object.assign({},c),{content:l,key:d,destroy:()=>{var p;(p=r.value[d])===null||p===void 0||p.hide()}})),{max:m}=e;return m&&t.value.length>=m&&t.value.shift(),t.value.push(u),u}function a(l){t.value.splice(t.value.findIndex(c=>c.key===l),1),delete r.value[l]}function s(){Object.values(r.value).forEach(l=>{l.hide()})}return Object.assign({mergedClsPrefix:n,messageRefs:r,messageList:t,handleAfterLeave:a},o)},render(){var e,n,t;return te(Ve,null,(n=(e=this.$slots).default)===null||n===void 0?void 0:n.call(e),this.messageList.length?te(nf,{to:(t=this.to)!==null&&t!==void 0?t:"body"},te("div",{class:[`${this.mergedClsPrefix}-message-container`,`${this.mergedClsPrefix}-message-container--${this.placement}`,this.containerClass],key:"message-container",style:this.containerStyle},this.messageList.map(r=>te(BC,Object.assign({ref:o=>{o&&(this.messageRefs[r.key]=o)},internalKey:r.key,onInternalAfterLeave:this.handleAfterLeave},Ih(r,["destroy"],void 0),{duration:r.duration===void 0?this.duration:r.duration,keepAliveOnHover:r.keepAliveOnHover===void 0?this.keepAliveOnHover:r.keepAliveOnHover,closable:r.closable===void 0?this.closable:r.closable}))))):null)}}),UC={closeMargin:"16px 12px",closeSize:"20px",closeIconSize:"16px",width:"365px",padding:"16px",titleFontSize:"16px",metaFontSize:"12px",descriptionFontSize:"12px"};function $C(e){const{textColor2:n,successColor:t,infoColor:r,warningColor:o,errorColor:i,popoverColor:a,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeColorHover:d,closeColorPressed:u,textColor1:m,textColor3:p,borderRadius:g,fontWeightStrong:h,boxShadow2:S,lineHeight:C,fontSize:b}=e;return Object.assign(Object.assign({},UC),{borderRadius:g,lineHeight:C,fontSize:b,headerFontWeight:h,iconColor:n,iconColorSuccess:t,iconColorInfo:r,iconColorWarning:o,iconColorError:i,color:a,textColor:n,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeBorderRadius:g,closeColorHover:d,closeColorPressed:u,headerTextColor:m,descriptionTextColor:p,actionTextColor:n,boxShadow:S})}const jC={name:"Notification",common:Z,peers:{Scrollbar:cn},self:$C};function WC(e){const{textColor1:n,dividerColor:t,fontWeightStrong:r}=e;return{textColor:n,color:t,fontWeight:r}}const VC={name:"Divider",common:Z,self:WC};function GC(e){const{modalColor:n,textColor1:t,textColor2:r,boxShadow3:o,lineHeight:i,fontWeightStrong:a,dividerColor:s,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,borderRadius:p,primaryColorHover:g}=e;return{bodyPadding:"16px 24px",borderRadius:p,headerPadding:"16px 24px",footerPadding:"16px 24px",color:n,textColor:r,titleTextColor:t,titleFontSize:"18px",titleFontWeight:a,boxShadow:o,lineHeight:i,headerBorderBottom:`1px solid ${s}`,footerBorderTop:`1px solid ${s}`,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,closeSize:"22px",closeIconSize:"18px",closeColorHover:l,closeColorPressed:c,closeBorderRadius:p,resizableTriggerColorHover:g}}const YC={name:"Drawer",common:Z,peers:{Scrollbar:cn},self:GC},qC={actionMargin:"0 0 0 20px",actionMarginRtl:"0 20px 0 0"},KC={name:"DynamicInput",common:Z,peers:{Input:vn,Button:mn},self(){return qC}},JC={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},zd={name:"Space",self(){return JC}},QC={name:"DynamicTags",common:Z,peers:{Input:vn,Button:mn,Tag:bd,Space:zd},self(){return{inputWidth:"64px"}}},XC={name:"Element",common:Z},ZC={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},eS={name:"Flex",self(){return ZC}},nS={name:"ButtonGroup",common:Z},tS={feedbackPadding:"4px 0 0 2px",feedbackHeightSmall:"24px",feedbackHeightMedium:"24px",feedbackHeightLarge:"26px",feedbackFontSizeSmall:"13px",feedbackFontSizeMedium:"14px",feedbackFontSizeLarge:"14px",labelFontSizeLeftSmall:"14px",labelFontSizeLeftMedium:"14px",labelFontSizeLeftLarge:"15px",labelFontSizeTopSmall:"13px",labelFontSizeTopMedium:"14px",labelFontSizeTopLarge:"14px",labelHeightSmall:"24px",labelHeightMedium:"26px",labelHeightLarge:"28px",labelPaddingVertical:"0 0 6px 2px",labelPaddingHorizontal:"0 12px 0 0",labelTextAlignVertical:"left",labelTextAlignHorizontal:"right",labelFontWeight:"400"};function rS(e){const{heightSmall:n,heightMedium:t,heightLarge:r,textColor1:o,errorColor:i,warningColor:a,lineHeight:s,textColor3:l}=e;return Object.assign(Object.assign({},tS),{blankHeightSmall:n,blankHeightMedium:t,blankHeightLarge:r,lineHeight:s,labelTextColor:o,asteriskColor:i,feedbackTextColorError:i,feedbackTextColorWarning:a,feedbackTextColor:l})}const oS={name:"Form",common:Z,self:rS},iS={name:"GradientText",common:Z,self(e){const{primaryColor:n,successColor:t,warningColor:r,errorColor:o,infoColor:i,primaryColorSuppl:a,successColorSuppl:s,warningColorSuppl:l,errorColorSuppl:c,infoColorSuppl:d,fontWeightStrong:u}=e;return{fontWeight:u,rotate:"252deg",colorStartPrimary:n,colorEndPrimary:a,colorStartInfo:i,colorEndInfo:d,colorStartWarning:r,colorEndWarning:l,colorStartError:o,colorEndError:c,colorStartSuccess:t,colorEndSuccess:s}}},aS={name:"InputNumber",common:Z,peers:{Button:mn,Input:vn},self(e){const{textColorDisabled:n}=e;return{iconColorDisabled:n}}};function sS(){return{inputWidthSmall:"24px",inputWidthMedium:"30px",inputWidthLarge:"36px",gapSmall:"8px",gapMedium:"8px",gapLarge:"8px"}}const lS={name:"InputOtp",common:Z,peers:{Input:vn},self:sS},cS={name:"Layout",common:Z,peers:{Scrollbar:cn},self(e){const{textColor2:n,bodyColor:t,popoverColor:r,cardColor:o,dividerColor:i,scrollbarColor:a,scrollbarColorHover:s}=e;return{textColor:n,textColorInverted:n,color:t,colorEmbedded:t,headerColor:o,headerColorInverted:o,footerColor:o,footerColorInverted:o,headerBorderColor:i,headerBorderColorInverted:i,footerBorderColor:i,footerBorderColorInverted:i,siderBorderColor:i,siderBorderColorInverted:i,siderColor:o,siderColorInverted:o,siderToggleButtonBorder:"1px solid transparent",siderToggleButtonColor:r,siderToggleButtonIconColor:n,siderToggleButtonIconColorInverted:n,siderToggleBarColor:de(t,a),siderToggleBarColorHover:de(t,s),__invertScrollbar:"false"}}},dS={name:"Row",common:Z};function uS(e){const{textColor2:n,cardColor:t,modalColor:r,popoverColor:o,dividerColor:i,borderRadius:a,fontSize:s,hoverColor:l}=e;return{textColor:n,color:t,colorHover:l,colorModal:r,colorHoverModal:de(r,l),colorPopover:o,colorHoverPopover:de(o,l),borderColor:i,borderColorModal:de(r,i),borderColorPopover:de(o,i),borderRadius:a,fontSize:s}}const fS={name:"List",common:Z,self:uS},pS={name:"Log",common:Z,peers:{Scrollbar:cn,Code:Pd},self(e){const{textColor2:n,inputColor:t,fontSize:r,primaryColor:o}=e;return{loaderFontSize:r,loaderTextColor:n,loaderColor:t,loaderBorder:"1px solid #0000",loadingColor:o}}},hS={name:"Mention",common:Z,peers:{InternalSelectMenu:Vr,Input:vn},self(e){const{boxShadow2:n}=e;return{menuBoxShadow:n}}};function mS(e,n,t,r){return{itemColorHoverInverted:"#0000",itemColorActiveInverted:n,itemColorActiveHoverInverted:n,itemColorActiveCollapsedInverted:n,itemTextColorInverted:e,itemTextColorHoverInverted:t,itemTextColorChildActiveInverted:t,itemTextColorChildActiveHoverInverted:t,itemTextColorActiveInverted:t,itemTextColorActiveHoverInverted:t,itemTextColorHorizontalInverted:e,itemTextColorHoverHorizontalInverted:t,itemTextColorChildActiveHorizontalInverted:t,itemTextColorChildActiveHoverHorizontalInverted:t,itemTextColorActiveHorizontalInverted:t,itemTextColorActiveHoverHorizontalInverted:t,itemIconColorInverted:e,itemIconColorHoverInverted:t,itemIconColorActiveInverted:t,itemIconColorActiveHoverInverted:t,itemIconColorChildActiveInverted:t,itemIconColorChildActiveHoverInverted:t,itemIconColorCollapsedInverted:e,itemIconColorHorizontalInverted:e,itemIconColorHoverHorizontalInverted:t,itemIconColorActiveHorizontalInverted:t,itemIconColorActiveHoverHorizontalInverted:t,itemIconColorChildActiveHorizontalInverted:t,itemIconColorChildActiveHoverHorizontalInverted:t,arrowColorInverted:e,arrowColorHoverInverted:t,arrowColorActiveInverted:t,arrowColorActiveHoverInverted:t,arrowColorChildActiveInverted:t,arrowColorChildActiveHoverInverted:t,groupTextColorInverted:r}}function gS(e){const{borderRadius:n,textColor3:t,primaryColor:r,textColor2:o,textColor1:i,fontSize:a,dividerColor:s,hoverColor:l,primaryColorHover:c}=e;return Object.assign({borderRadius:n,color:"#0000",groupTextColor:t,itemColorHover:l,itemColorActive:le(r,{alpha:.1}),itemColorActiveHover:le(r,{alpha:.1}),itemColorActiveCollapsed:le(r,{alpha:.1}),itemTextColor:o,itemTextColorHover:o,itemTextColorActive:r,itemTextColorActiveHover:r,itemTextColorChildActive:r,itemTextColorChildActiveHover:r,itemTextColorHorizontal:o,itemTextColorHoverHorizontal:c,itemTextColorActiveHorizontal:r,itemTextColorActiveHoverHorizontal:r,itemTextColorChildActiveHorizontal:r,itemTextColorChildActiveHoverHorizontal:r,itemIconColor:i,itemIconColorHover:i,itemIconColorActive:r,itemIconColorActiveHover:r,itemIconColorChildActive:r,itemIconColorChildActiveHover:r,itemIconColorCollapsed:i,itemIconColorHorizontal:i,itemIconColorHoverHorizontal:c,itemIconColorActiveHorizontal:r,itemIconColorActiveHoverHorizontal:r,itemIconColorChildActiveHorizontal:r,itemIconColorChildActiveHoverHorizontal:r,itemHeight:"42px",arrowColor:o,arrowColorHover:o,arrowColorActive:r,arrowColorActiveHover:r,arrowColorChildActive:r,arrowColorChildActiveHover:r,colorInverted:"#0000",borderColorHorizontal:"#0000",fontSize:a,dividerColor:s},mS("#BBB",r,"#FFF","#AAA"))}const CS={name:"Menu",common:Z,peers:{Tooltip:Uo,Dropdown:va},self(e){const{primaryColor:n,primaryColorSuppl:t}=e,r=gS(e);return r.itemColorActive=le(n,{alpha:.15}),r.itemColorActiveHover=le(n,{alpha:.15}),r.itemColorActiveCollapsed=le(n,{alpha:.15}),r.itemColorActiveInverted=t,r.itemColorActiveHoverInverted=t,r.itemColorActiveCollapsedInverted=t,r}},SS={titleFontSize:"18px",backSize:"22px"};function vS(e){const{textColor1:n,textColor2:t,textColor3:r,fontSize:o,fontWeightStrong:i,primaryColorHover:a,primaryColorPressed:s}=e;return Object.assign(Object.assign({},SS),{titleFontWeight:i,fontSize:o,titleTextColor:n,backColor:t,backColorHover:a,backColorPressed:s,subtitleTextColor:r})}const bS={name:"PageHeader",common:Z,self:vS},xS={iconSize:"22px"};function _S(e){const{fontSize:n,warningColor:t}=e;return Object.assign(Object.assign({},xS),{fontSize:n,iconColor:t})}const yS={name:"Popconfirm",common:Z,peers:{Button:mn,Popover:It},self:_S};function ES(e){const{infoColor:n,successColor:t,warningColor:r,errorColor:o,textColor2:i,progressRailColor:a,fontSize:s,fontWeight:l}=e;return{fontSize:s,fontSizeCircle:"28px",fontWeightCircle:l,railColor:a,railHeight:"8px",iconSizeCircle:"36px",iconSizeLine:"18px",iconColor:n,iconColorInfo:n,iconColorSuccess:t,iconColorWarning:r,iconColorError:o,textColorCircle:i,textColorLineInner:"rgb(255, 255, 255)",textColorLineOuter:i,fillColor:n,fillColorInfo:n,fillColorSuccess:t,fillColorWarning:r,fillColorError:o,lineBgProcessing:"linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)"}}const Ud={name:"Progress",common:Z,self(e){const n=ES(e);return n.textColorLineInner="rgb(0, 0, 0)",n.lineBgProcessing="linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)",n}},AS={name:"Rate",common:Z,self(e){const{railColor:n}=e;return{itemColor:n,itemColorActive:"#CCAA33",itemSize:"20px",sizeSmall:"16px",sizeMedium:"20px",sizeLarge:"24px"}}},PS={titleFontSizeSmall:"26px",titleFontSizeMedium:"32px",titleFontSizeLarge:"40px",titleFontSizeHuge:"48px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",iconSizeSmall:"64px",iconSizeMedium:"80px",iconSizeLarge:"100px",iconSizeHuge:"125px",iconColor418:void 0,iconColor404:void 0,iconColor403:void 0,iconColor500:void 0};function TS(e){const{textColor2:n,textColor1:t,errorColor:r,successColor:o,infoColor:i,warningColor:a,lineHeight:s,fontWeightStrong:l}=e;return Object.assign(Object.assign({},PS),{lineHeight:s,titleFontWeight:l,titleTextColor:t,textColor:n,iconColorError:r,iconColorSuccess:o,iconColorInfo:i,iconColorWarning:a})}const RS={name:"Result",common:Z,self:TS},IS={railHeight:"4px",railWidthVertical:"4px",handleSize:"18px",dotHeight:"8px",dotWidth:"8px",dotBorderRadius:"4px"},wS={name:"Slider",common:Z,self(e){const n="0 2px 8px 0 rgba(0, 0, 0, 0.12)",{railColor:t,modalColor:r,primaryColorSuppl:o,popoverColor:i,textColor2:a,cardColor:s,borderRadius:l,fontSize:c,opacityDisabled:d}=e;return Object.assign(Object.assign({},IS),{fontSize:c,markFontSize:c,railColor:t,railColorHover:t,fillColor:o,fillColorHover:o,opacityDisabled:d,handleColor:"#FFF",dotColor:s,dotColorModal:r,dotColorPopover:i,handleBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowHover:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowActive:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowFocus:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",indicatorColor:i,indicatorBoxShadow:n,indicatorTextColor:a,indicatorBorderRadius:l,dotBorder:`2px solid ${t}`,dotBorderActive:`2px solid ${o}`,dotBoxShadow:""})}};function OS(e){const{opacityDisabled:n,heightTiny:t,heightSmall:r,heightMedium:o,heightLarge:i,heightHuge:a,primaryColor:s,fontSize:l}=e;return{fontSize:l,textColor:s,sizeTiny:t,sizeSmall:r,sizeMedium:o,sizeLarge:i,sizeHuge:a,color:s,opacitySpinning:n}}const DS={name:"Spin",common:Z,self:OS};function NS(e){const{textColor2:n,textColor3:t,fontSize:r,fontWeight:o}=e;return{labelFontSize:r,labelFontWeight:o,valueFontWeight:o,valueFontSize:"24px",labelTextColor:t,valuePrefixTextColor:n,valueSuffixTextColor:n,valueTextColor:n}}const MS={name:"Statistic",common:Z,self:NS},LS={stepHeaderFontSizeSmall:"14px",stepHeaderFontSizeMedium:"16px",indicatorIndexFontSizeSmall:"14px",indicatorIndexFontSizeMedium:"16px",indicatorSizeSmall:"22px",indicatorSizeMedium:"28px",indicatorIconSizeSmall:"14px",indicatorIconSizeMedium:"18px"};function kS(e){const{fontWeightStrong:n,baseColor:t,textColorDisabled:r,primaryColor:o,errorColor:i,textColor1:a,textColor2:s}=e;return Object.assign(Object.assign({},LS),{stepHeaderFontWeight:n,indicatorTextColorProcess:t,indicatorTextColorWait:r,indicatorTextColorFinish:o,indicatorTextColorError:i,indicatorBorderColorProcess:o,indicatorBorderColorWait:r,indicatorBorderColorFinish:o,indicatorBorderColorError:i,indicatorColorProcess:o,indicatorColorWait:"#0000",indicatorColorFinish:"#0000",indicatorColorError:"#0000",splitorColorProcess:r,splitorColorWait:r,splitorColorFinish:o,splitorColorError:r,headerTextColorProcess:a,headerTextColorWait:r,headerTextColorFinish:r,headerTextColorError:i,descriptionTextColorProcess:s,descriptionTextColorWait:r,descriptionTextColorFinish:r,descriptionTextColorError:i})}const FS={name:"Steps",common:Z,self:kS},BS={buttonHeightSmall:"14px",buttonHeightMedium:"18px",buttonHeightLarge:"22px",buttonWidthSmall:"14px",buttonWidthMedium:"18px",buttonWidthLarge:"22px",buttonWidthPressedSmall:"20px",buttonWidthPressedMedium:"24px",buttonWidthPressedLarge:"28px",railHeightSmall:"18px",railHeightMedium:"22px",railHeightLarge:"26px",railWidthSmall:"32px",railWidthMedium:"40px",railWidthLarge:"48px"},HS={name:"Switch",common:Z,self(e){const{primaryColorSuppl:n,opacityDisabled:t,borderRadius:r,primaryColor:o,textColor2:i,baseColor:a}=e;return Object.assign(Object.assign({},BS),{iconColor:a,textColor:i,loadingColor:n,opacityDisabled:t,railColor:"rgba(255, 255, 255, .20)",railColorActive:n,buttonBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",buttonColor:"#FFF",railBorderRadiusSmall:r,railBorderRadiusMedium:r,railBorderRadiusLarge:r,buttonBorderRadiusSmall:r,buttonBorderRadiusMedium:r,buttonBorderRadiusLarge:r,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`})}},zS={thPaddingSmall:"6px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"6px",tdPaddingMedium:"12px",tdPaddingLarge:"12px"};function US(e){const{dividerColor:n,cardColor:t,modalColor:r,popoverColor:o,tableHeaderColor:i,tableColorStriped:a,textColor1:s,textColor2:l,borderRadius:c,fontWeightStrong:d,lineHeight:u,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g}=e;return Object.assign(Object.assign({},zS),{fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,lineHeight:u,borderRadius:c,borderColor:de(t,n),borderColorModal:de(r,n),borderColorPopover:de(o,n),tdColor:t,tdColorModal:r,tdColorPopover:o,tdColorStriped:de(t,a),tdColorStripedModal:de(r,a),tdColorStripedPopover:de(o,a),thColor:de(t,i),thColorModal:de(r,i),thColorPopover:de(o,i),thTextColor:s,tdTextColor:l,thFontWeight:d})}const $S={name:"Table",common:Z,self:US},jS={tabFontSizeSmall:"14px",tabFontSizeMedium:"14px",tabFontSizeLarge:"16px",tabGapSmallLine:"36px",tabGapMediumLine:"36px",tabGapLargeLine:"36px",tabGapSmallLineVertical:"8px",tabGapMediumLineVertical:"8px",tabGapLargeLineVertical:"8px",tabPaddingSmallLine:"6px 0",tabPaddingMediumLine:"10px 0",tabPaddingLargeLine:"14px 0",tabPaddingVerticalSmallLine:"6px 12px",tabPaddingVerticalMediumLine:"8px 16px",tabPaddingVerticalLargeLine:"10px 20px",tabGapSmallBar:"36px",tabGapMediumBar:"36px",tabGapLargeBar:"36px",tabGapSmallBarVertical:"8px",tabGapMediumBarVertical:"8px",tabGapLargeBarVertical:"8px",tabPaddingSmallBar:"4px 0",tabPaddingMediumBar:"6px 0",tabPaddingLargeBar:"10px 0",tabPaddingVerticalSmallBar:"6px 12px",tabPaddingVerticalMediumBar:"8px 16px",tabPaddingVerticalLargeBar:"10px 20px",tabGapSmallCard:"4px",tabGapMediumCard:"4px",tabGapLargeCard:"4px",tabGapSmallCardVertical:"4px",tabGapMediumCardVertical:"4px",tabGapLargeCardVertical:"4px",tabPaddingSmallCard:"8px 16px",tabPaddingMediumCard:"10px 20px",tabPaddingLargeCard:"12px 24px",tabPaddingSmallSegment:"4px 0",tabPaddingMediumSegment:"6px 0",tabPaddingLargeSegment:"8px 0",tabPaddingVerticalLargeSegment:"0 8px",tabPaddingVerticalSmallCard:"8px 12px",tabPaddingVerticalMediumCard:"10px 16px",tabPaddingVerticalLargeCard:"12px 20px",tabPaddingVerticalSmallSegment:"0 4px",tabPaddingVerticalMediumSegment:"0 6px",tabGapSmallSegment:"0",tabGapMediumSegment:"0",tabGapLargeSegment:"0",tabGapSmallSegmentVertical:"0",tabGapMediumSegmentVertical:"0",tabGapLargeSegmentVertical:"0",panePaddingSmall:"8px 0 0 0",panePaddingMedium:"12px 0 0 0",panePaddingLarge:"16px 0 0 0",closeSize:"18px",closeIconSize:"14px"};function WS(e){const{textColor2:n,primaryColor:t,textColorDisabled:r,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,tabColor:c,baseColor:d,dividerColor:u,fontWeight:m,textColor1:p,borderRadius:g,fontSize:h,fontWeightStrong:S}=e;return Object.assign(Object.assign({},jS),{colorSegment:c,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:t,tabTextColorHoverLine:t,tabTextColorDisabledLine:r,tabTextColorSegment:p,tabTextColorActiveSegment:n,tabTextColorHoverSegment:n,tabTextColorDisabledSegment:r,tabTextColorBar:p,tabTextColorActiveBar:t,tabTextColorHoverBar:t,tabTextColorDisabledBar:r,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:t,tabTextColorDisabledCard:r,barColor:t,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,closeBorderRadius:g,tabColor:c,tabColorSegment:d,tabBorderColor:u,tabFontWeightActive:m,tabFontWeight:m,tabBorderRadius:g,paneTextColor:n,fontWeightStrong:S})}const VS={name:"Tabs",common:Z,self(e){const n=WS(e),{inputColor:t}=e;return n.colorSegment=t,n.tabColorSegment=t,n}};function GS(e){const{textColor1:n,textColor2:t,fontWeightStrong:r,fontSize:o}=e;return{fontSize:o,titleTextColor:n,textColor:t,titleFontWeight:r}}const YS={name:"Thing",common:Z,self:GS},qS={titleMarginMedium:"0 0 6px 0",titleMarginLarge:"-2px 0 6px 0",titleFontSizeMedium:"14px",titleFontSizeLarge:"16px",iconSizeMedium:"14px",iconSizeLarge:"14px"},KS={name:"Timeline",common:Z,self(e){const{textColor3:n,infoColorSuppl:t,errorColorSuppl:r,successColorSuppl:o,warningColorSuppl:i,textColor1:a,textColor2:s,railColor:l,fontWeightStrong:c,fontSize:d}=e;return Object.assign(Object.assign({},qS),{contentFontSize:d,titleFontWeight:c,circleBorder:`2px solid ${n}`,circleBorderInfo:`2px solid ${t}`,circleBorderError:`2px solid ${r}`,circleBorderSuccess:`2px solid ${o}`,circleBorderWarning:`2px solid ${i}`,iconColor:n,iconColorInfo:t,iconColorError:r,iconColorSuccess:o,iconColorWarning:i,titleTextColor:a,contentTextColor:s,metaTextColor:n,lineColor:l})}},JS={extraFontSizeSmall:"12px",extraFontSizeMedium:"12px",extraFontSizeLarge:"14px",titleFontSizeSmall:"14px",titleFontSizeMedium:"16px",titleFontSizeLarge:"16px",closeSize:"20px",closeIconSize:"16px",headerHeightSmall:"44px",headerHeightMedium:"44px",headerHeightLarge:"50px"},QS={name:"Transfer",common:Z,peers:{Checkbox:tr,Scrollbar:cn,Input:vn,Empty:Rt,Button:mn},self(e){const{fontWeight:n,fontSizeLarge:t,fontSizeMedium:r,fontSizeSmall:o,heightLarge:i,heightMedium:a,borderRadius:s,inputColor:l,tableHeaderColor:c,textColor1:d,textColorDisabled:u,textColor2:m,textColor3:p,hoverColor:g,closeColorHover:h,closeColorPressed:S,closeIconColor:C,closeIconColorHover:b,closeIconColorPressed:y,dividerColor:A}=e;return Object.assign(Object.assign({},JS),{itemHeightSmall:a,itemHeightMedium:a,itemHeightLarge:i,fontSizeSmall:o,fontSizeMedium:r,fontSizeLarge:t,borderRadius:s,dividerColor:A,borderColor:"#0000",listColor:l,headerColor:c,titleTextColor:d,titleTextColorDisabled:u,extraTextColor:p,extraTextColorDisabled:u,itemTextColor:m,itemTextColorDisabled:u,itemColorPending:g,titleFontWeight:n,closeColorHover:h,closeColorPressed:S,closeIconColor:C,closeIconColorHover:b,closeIconColorPressed:y})}};function XS(e){const{borderRadiusSmall:n,dividerColor:t,hoverColor:r,pressedColor:o,primaryColor:i,textColor3:a,textColor2:s,textColorDisabled:l,fontSize:c}=e;return{fontSize:c,lineHeight:"1.5",nodeHeight:"30px",nodeWrapperPadding:"3px 0",nodeBorderRadius:n,nodeColorHover:r,nodeColorPressed:o,nodeColorActive:le(i,{alpha:.1}),arrowColor:a,nodeTextColor:s,nodeTextColorDisabled:l,loadingColor:i,dropMarkColor:i,lineColor:t}}const $d={name:"Tree",common:Z,peers:{Checkbox:tr,Scrollbar:cn,Empty:Rt},self(e){const{primaryColor:n}=e,t=XS(e);return t.nodeColorActive=le(n,{alpha:.15}),t}},ZS={name:"TreeSelect",common:Z,peers:{Tree:$d,Empty:Rt,InternalSelection:Sa}},ev={headerFontSize1:"30px",headerFontSize2:"22px",headerFontSize3:"18px",headerFontSize4:"16px",headerFontSize5:"16px",headerFontSize6:"16px",headerMargin1:"28px 0 20px 0",headerMargin2:"28px 0 20px 0",headerMargin3:"28px 0 20px 0",headerMargin4:"28px 0 18px 0",headerMargin5:"28px 0 18px 0",headerMargin6:"28px 0 18px 0",headerPrefixWidth1:"16px",headerPrefixWidth2:"16px",headerPrefixWidth3:"12px",headerPrefixWidth4:"12px",headerPrefixWidth5:"12px",headerPrefixWidth6:"12px",headerBarWidth1:"4px",headerBarWidth2:"4px",headerBarWidth3:"3px",headerBarWidth4:"3px",headerBarWidth5:"3px",headerBarWidth6:"3px",pMargin:"16px 0 16px 0",liMargin:".25em 0 0 0",olPadding:"0 0 0 2em",ulPadding:"0 0 0 2em"};function nv(e){const{primaryColor:n,textColor2:t,borderColor:r,lineHeight:o,fontSize:i,borderRadiusSmall:a,dividerColor:s,fontWeightStrong:l,textColor1:c,textColor3:d,infoColor:u,warningColor:m,errorColor:p,successColor:g,codeColor:h}=e;return Object.assign(Object.assign({},ev),{aTextColor:n,blockquoteTextColor:t,blockquotePrefixColor:r,blockquoteLineHeight:o,blockquoteFontSize:i,codeBorderRadius:a,liTextColor:t,liLineHeight:o,liFontSize:i,hrColor:s,headerFontWeight:l,headerTextColor:c,pTextColor:t,pTextColor1Depth:c,pTextColor2Depth:t,pTextColor3Depth:d,pLineHeight:o,pFontSize:i,headerBarColor:n,headerBarColorPrimary:n,headerBarColorInfo:u,headerBarColorError:p,headerBarColorWarning:m,headerBarColorSuccess:g,textColor:t,textColor1Depth:c,textColor2Depth:t,textColor3Depth:d,textColorPrimary:n,textColorInfo:u,textColorSuccess:g,textColorWarning:m,textColorError:p,codeTextColor:t,codeColor:h,codeBorder:"1px solid #0000"})}const tv={name:"Typography",common:Z,self:nv};function rv(e){const{iconColor:n,primaryColor:t,errorColor:r,textColor2:o,successColor:i,opacityDisabled:a,actionColor:s,borderColor:l,hoverColor:c,lineHeight:d,borderRadius:u,fontSize:m}=e;return{fontSize:m,lineHeight:d,borderRadius:u,draggerColor:s,draggerBorder:`1px dashed ${l}`,draggerBorderHover:`1px dashed ${t}`,itemColorHover:c,itemColorHoverError:le(r,{alpha:.06}),itemTextColor:o,itemTextColorError:r,itemTextColorSuccess:i,itemIconColor:n,itemDisabledOpacity:a,itemBorderImageCardError:`1px solid ${r}`,itemBorderImageCard:`1px solid ${l}`}}const ov={name:"Upload",common:Z,peers:{Button:mn,Progress:Ud},self(e){const{errorColor:n}=e,t=rv(e);return t.itemColorHoverError=le(n,{alpha:.09}),t}},iv={name:"Watermark",common:Z,self(e){const{fontFamily:n}=e;return{fontFamily:n}}},av={name:"FloatButton",common:Z,self(e){const{popoverColor:n,textColor2:t,buttonColor2Hover:r,buttonColor2Pressed:o,primaryColor:i,primaryColorHover:a,primaryColorPressed:s,baseColor:l,borderRadius:c}=e;return{color:n,textColor:t,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)",colorHover:r,colorPressed:o,colorPrimary:i,colorPrimaryHover:a,colorPrimaryPressed:s,textColorPrimary:l,borderRadiusSquare:c}}};function sv(e){const{borderRadius:n,fontSizeMini:t,fontSizeTiny:r,fontSizeSmall:o,fontWeight:i,textColor2:a,cardColor:s,buttonColor2Hover:l}=e;return{activeColors:["#9be9a8","#40c463","#30a14e","#216e39"],borderRadius:n,borderColor:s,textColor:a,mininumColor:l,fontWeight:i,loadingColorStart:"rgba(0, 0, 0, 0.06)",loadingColorEnd:"rgba(0, 0, 0, 0.12)",rectSizeSmall:"10px",rectSizeMedium:"11px",rectSizeLarge:"12px",borderRadiusSmall:"2px",borderRadiusMedium:"2px",borderRadiusLarge:"2px",xGapSmall:"2px",xGapMedium:"3px",xGapLarge:"3px",yGapSmall:"2px",yGapMedium:"3px",yGapLarge:"3px",fontSizeSmall:r,fontSizeMedium:t,fontSizeLarge:o}}const lv={name:"Heatmap",common:Z,self(e){const n=sv(e);return Object.assign(Object.assign({},n),{activeColors:["#0d4429","#006d32","#26a641","#39d353"],mininumColor:"rgba(255, 255, 255, 0.1)",loadingColorStart:"rgba(255, 255, 255, 0.12)",loadingColorEnd:"rgba(255, 255, 255, 0.18)"})}};function cv(e){const{primaryColor:n,baseColor:t}=e;return{color:n,iconColor:t}}const dv={name:"IconWrapper",common:Z,self:cv},uv={name:"Image",common:Z,peers:{Tooltip:Uo},self:e=>{const{textColor2:n}=e;return{toolbarIconColor:n,toolbarColor:"rgba(0, 0, 0, .35)",toolbarBoxShadow:"none",toolbarBorderRadius:"24px"}}},fv={extraFontSize:"12px",width:"440px"},pv={name:"Transfer",common:Z,peers:{Checkbox:tr,Scrollbar:cn,Input:vn,Empty:Rt,Button:mn},self(e){const{iconColorDisabled:n,iconColor:t,fontWeight:r,fontSizeLarge:o,fontSizeMedium:i,fontSizeSmall:a,heightLarge:s,heightMedium:l,heightSmall:c,borderRadius:d,inputColor:u,tableHeaderColor:m,textColor1:p,textColorDisabled:g,textColor2:h,hoverColor:S}=e;return Object.assign(Object.assign({},fv),{itemHeightSmall:c,itemHeightMedium:l,itemHeightLarge:s,fontSizeSmall:a,fontSizeMedium:i,fontSizeLarge:o,borderRadius:d,borderColor:"#0000",listColor:u,headerColor:m,titleTextColor:p,titleTextColorDisabled:g,extraTextColor:h,filterDividerColor:"#0000",itemTextColor:h,itemTextColorDisabled:g,itemColorPending:S,titleFontWeight:r,iconColor:t,iconColorDisabled:n})}};function hv(){return{}}const mv={name:"Marquee",common:Z,self:hv},gv={name:"QrCode",common:Z,self:e=>({borderRadius:e.borderRadius})},Cv={name:"Skeleton",common:Z,self(e){const{heightSmall:n,heightMedium:t,heightLarge:r,borderRadius:o}=e;return{color:"rgba(255, 255, 255, 0.12)",colorEnd:"rgba(255, 255, 255, 0.18)",borderRadius:o,heightSmall:n,heightMedium:t,heightLarge:r}}},Sv={name:"Split",common:Z},vv=()=>({}),bv={name:"Equation",common:Z,self:vv},xv={name:"FloatButtonGroup",common:Z,self(e){const{popoverColor:n,dividerColor:t,borderRadius:r}=e;return{color:n,buttonBorderColor:t,borderRadiusSquare:r,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)"}}},_v={name:"dark",common:Z,Alert:m1,Anchor:b1,AutoComplete:E1,Avatar:yd,AvatarGroup:T1,BackTop:I1,Badge:w1,Breadcrumb:N1,Button:mn,ButtonGroup:nS,Calendar:F1,Card:Ad,Carousel:U1,Cascader:V1,Checkbox:tr,Code:Pd,Collapse:Y1,CollapseTransition:nC,ColorPicker:rC,DataTable:hC,DatePicker:xC,Descriptions:EC,Dialog:kd,Divider:VC,Drawer:YC,Dropdown:va,DynamicInput:KC,DynamicTags:QC,Element:XC,Empty:Rt,Ellipsis:Nd,Equation:bv,Flex:eS,Form:oS,GradientText:iS,Heatmap:lv,Icon:gC,IconWrapper:dv,Image:uv,Input:vn,InputNumber:aS,InputOtp:lS,LegacyTransfer:pv,Layout:cS,List:fS,LoadingBar:IC,Log:pS,Menu:CS,Mention:hS,Message:NC,Modal:RC,Notification:jC,PageHeader:bS,Pagination:Dd,Popconfirm:yS,Popover:It,Popselect:Id,Progress:Ud,QrCode:gv,Radio:Md,Rate:AS,Result:RS,Row:dS,Scrollbar:cn,Select:Od,Skeleton:Cv,Slider:wS,Space:zd,Spin:DS,Statistic:MS,Steps:FS,Switch:HS,Table:$S,Tabs:VS,Tag:bd,Thing:YS,TimePicker:Ld,Timeline:KS,Tooltip:Uo,Transfer:QS,Tree:$d,TreeSelect:ZS,Typography:tv,Upload:ov,Watermark:iv,Split:Sv,FloatButton:av,FloatButtonGroup:xv,Marquee:mv},jd="theme",yv=()=>{try{return localStorage.getItem(jd)}catch{return null}},Ev=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,ai=typeof window<"u"?new URLSearchParams(window.location.search).get("theme"):null,Ns=yv(),jn=De(ai==="dark"||ai==="light"?ai==="dark":Ns?Ns==="dark":Ev),Ms=()=>{jn.value=!jn.value};na(()=>{const e=document.documentElement;e.classList.toggle("dark",jn.value),e.style.colorScheme=jn.value?"dark":"light";try{localStorage.setItem(jd,jn.value?"dark":"light")}catch{}});const Av={__name:"App",setup(e){const n={common:{fontFamily:"Microsoft JhengHei"}};return(t,r)=>{const o=hf("router-view");return Ke(),jt(Qe(iC),{theme:Qe(jn)?Qe(_v):null,"theme-overrides":n,abstract:""},{default:Bt(()=>[Me(Qe(zC),{placement:"top-right"},{default:Bt(()=>[Me(o)]),_:1})]),_:1},8,["theme"])}}};/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Nt=typeof document<"u";function Wd(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function Pv(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&Wd(e.default)}const Ee=Object.assign;function si(e,n){const t={};for(const r in n){const o=n[r];t[r]=Tn(o)?o.map(e):e(o)}return t}const _r=()=>{},Tn=Array.isArray;function Ls(e,n){const t={};for(const r in e)t[r]=r in n?n[r]:e[r];return t}const Vd=/#/g,Tv=/&/g,Rv=/\//g,Iv=/=/g,wv=/\?/g,Gd=/\+/g,Ov=/%5B/g,Dv=/%5D/g,Yd=/%5E/g,Nv=/%60/g,qd=/%7B/g,Mv=/%7C/g,Kd=/%7D/g,Lv=/%20/g;function ba(e){return e==null?"":encodeURI(""+e).replace(Mv,"|").replace(Ov,"[").replace(Dv,"]")}function kv(e){return ba(e).replace(qd,"{").replace(Kd,"}").replace(Yd,"^")}function Bi(e){return ba(e).replace(Gd,"%2B").replace(Lv,"+").replace(Vd,"%23").replace(Tv,"%26").replace(Nv,"`").replace(qd,"{").replace(Kd,"}").replace(Yd,"^")}function Fv(e){return Bi(e).replace(Iv,"%3D")}function Bv(e){return ba(e).replace(Vd,"%23").replace(wv,"%3F")}function Hv(e){return Bv(e).replace(Rv,"%2F")}function Nr(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const zv=/\/$/,Uv=e=>e.replace(zv,"");function li(e,n,t="/"){let r,o={},i="",a="";const s=n.indexOf("#");let l=n.indexOf("?");return l=s>=0&&l>s?-1:l,l>=0&&(r=n.slice(0,l),i=n.slice(l,s>0?s:n.length),o=e(i.slice(1))),s>=0&&(r=r||n.slice(0,s),a=n.slice(s,n.length)),r=Vv(r??n,t),{fullPath:r+i+a,path:r,query:o,hash:Nr(a)}}function $v(e,n){const t=n.query?e(n.query):"";return n.path+(t&&"?")+t+(n.hash||"")}function ks(e,n){return!n||!e.toLowerCase().startsWith(n.toLowerCase())?e:e.slice(n.length)||"/"}function jv(e,n,t){const r=n.matched.length-1,o=t.matched.length-1;return r>-1&&r===o&&qt(n.matched[r],t.matched[o])&&Jd(n.params,t.params)&&e(n.query)===e(t.query)&&n.hash===t.hash}function qt(e,n){return(e.aliasOf||e)===(n.aliasOf||n)}function Jd(e,n){if(Object.keys(e).length!==Object.keys(n).length)return!1;for(var t in e)if(!Wv(e[t],n[t]))return!1;return!0}function Wv(e,n){return Tn(e)?Fs(e,n):Tn(n)?Fs(n,e):(e==null?void 0:e.valueOf())===(n==null?void 0:n.valueOf())}function Fs(e,n){return Tn(n)?e.length===n.length&&e.every((t,r)=>t===n[r]):e.length===1&&e[0]===n}function Vv(e,n){if(e.startsWith("/"))return e;if(!e)return n;const t=n.split("/"),r=e.split("/"),o=r[r.length-1];(o===".."||o===".")&&r.push("");let i=t.length-1,a,s;for(a=0;a<r.length;a++)if(s=r[a],s!==".")if(s==="..")i>1&&i--;else break;return t.slice(0,i).join("/")+"/"+r.slice(a).join("/")}const Zn={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let Hi=(function(e){return e.pop="pop",e.push="push",e})({}),ci=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function Gv(e){if(!e)if(Nt){const n=document.querySelector("base");e=n&&n.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),Uv(e)}const Yv=/^[^#]+#/;function qv(e,n){return e.replace(Yv,"#")+n}function Kv(e,n){const t=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:n.behavior,left:r.left-t.left-(n.left||0),top:r.top-t.top-(n.top||0)}}const $o=()=>({left:window.scrollX,top:window.scrollY});function Jv(e){let n;if("el"in e){const t=e.el,r=typeof t=="string"&&t.startsWith("#"),o=typeof t=="string"?r?document.getElementById(t.slice(1)):document.querySelector(t):t;if(!o)return;n=Kv(o,e)}else n=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(n):window.scrollTo(n.left!=null?n.left:window.scrollX,n.top!=null?n.top:window.scrollY)}function Bs(e,n){return(history.state?history.state.position-n:-1)+e}const zi=new Map;function Qv(e,n){zi.set(e,n)}function Xv(e){const n=zi.get(e);return zi.delete(e),n}function Zv(e){return typeof e=="string"||e&&typeof e=="object"}function Qd(e){return typeof e=="string"||typeof e=="symbol"}let Be=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const Xd=Symbol("");Be.MATCHER_NOT_FOUND+"",Be.NAVIGATION_GUARD_REDIRECT+"",Be.NAVIGATION_ABORTED+"",Be.NAVIGATION_CANCELLED+"",Be.NAVIGATION_DUPLICATED+"";function Kt(e,n){return Ee(new Error,{type:e,[Xd]:!0},n)}function Bn(e,n){return e instanceof Error&&Xd in e&&(n==null||!!(e.type&n))}const eb=["params","query","hash"];function nb(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const n={};for(const t of eb)t in e&&(n[t]=e[t]);return JSON.stringify(n,null,2)}function tb(e){const n={};if(e===""||e==="?")return n;const t=(e[0]==="?"?e.slice(1):e).split("&");for(let r=0;r<t.length;++r){const o=t[r].replace(Gd," "),i=o.indexOf("="),a=Nr(i<0?o:o.slice(0,i)),s=i<0?null:Nr(o.slice(i+1));if(a in n){let l=n[a];Tn(l)||(l=n[a]=[l]),l.push(s)}else n[a]=s}return n}function Hs(e){let n="";for(let t in e){const r=e[t];if(t=Fv(t),r==null){r!==void 0&&(n+=(n.length?"&":"")+t);continue}(Tn(r)?r.map(o=>o&&Bi(o)):[r&&Bi(r)]).forEach(o=>{o!==void 0&&(n+=(n.length?"&":"")+t,o!=null&&(n+="="+o))})}return n}function rb(e){const n={};for(const t in e){const r=e[t];r!==void 0&&(n[t]=Tn(r)?r.map(o=>o==null?null:""+o):r==null?r:""+r)}return n}const ob=Symbol(""),zs=Symbol(""),xa=Symbol(""),Zd=Symbol(""),Ui=Symbol("");function dr(){let e=[];function n(r){return e.push(r),()=>{const o=e.indexOf(r);o>-1&&e.splice(o,1)}}function t(){e=[]}return{add:n,list:()=>e.slice(),reset:t}}function rt(e,n,t,r,o,i=a=>a()){const a=r&&(r.enterCallbacks[o]=r.enterCallbacks[o]||[]);return()=>new Promise((s,l)=>{const c=m=>{m===!1?l(Kt(Be.NAVIGATION_ABORTED,{from:t,to:n})):m instanceof Error?l(m):Zv(m)?l(Kt(Be.NAVIGATION_GUARD_REDIRECT,{from:n,to:m})):(a&&r.enterCallbacks[o]===a&&typeof m=="function"&&a.push(m),s())},d=i(()=>e.call(r&&r.instances[o],n,t,c));let u=Promise.resolve(d);e.length<3&&(u=u.then(c)),u.catch(m=>l(m))})}function di(e,n,t,r,o=i=>i()){const i=[];for(const a of e)for(const s in a.components){let l=a.components[s];if(!(n!=="beforeRouteEnter"&&!a.instances[s]))if(Wd(l)){const c=(l.__vccOpts||l)[n];c&&i.push(rt(c,t,r,a,s,o))}else{let c=l();i.push(()=>c.then(d=>{if(!d)throw new Error(`Couldn't resolve component "${s}" at "${a.path}"`);const u=Pv(d)?d.default:d;a.mods[s]=d,a.components[s]=u;const m=(u.__vccOpts||u)[n];return m&&rt(m,t,r,a,s,o)()}))}}return i}function ib(e,n){const t=[],r=[],o=[],i=Math.max(n.matched.length,e.matched.length);for(let a=0;a<i;a++){const s=n.matched[a];s&&(e.matched.find(c=>qt(c,s))?r.push(s):t.push(s));const l=e.matched[a];l&&(n.matched.find(c=>qt(c,l))||o.push(l))}return[t,r,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let ab=()=>location.protocol+"//"+location.host;function eu(e,n){const{pathname:t,search:r,hash:o}=n,i=e.indexOf("#");if(i>-1){let a=o.includes(e.slice(i))?e.slice(i).length:1,s=o.slice(a);return s[0]!=="/"&&(s="/"+s),ks(s,"")}return ks(t,e)+r+o}function sb(e,n,t,r){let o=[],i=[],a=null;const s=({state:m})=>{const p=eu(e,location),g=t.value,h=n.value;let S=0;if(m){if(t.value=p,n.value=m,a&&a===g){a=null;return}S=h?m.position-h.position:0}else r(p);o.forEach(C=>{C(t.value,g,{delta:S,type:Hi.pop,direction:S?S>0?ci.forward:ci.back:ci.unknown})})};function l(){a=t.value}function c(m){o.push(m);const p=()=>{const g=o.indexOf(m);g>-1&&o.splice(g,1)};return i.push(p),p}function d(){if(document.visibilityState==="hidden"){const{history:m}=window;if(!m.state)return;m.replaceState(Ee({},m.state,{scroll:$o()}),"")}}function u(){for(const m of i)m();i=[],window.removeEventListener("popstate",s),window.removeEventListener("pagehide",d),document.removeEventListener("visibilitychange",d)}return window.addEventListener("popstate",s),window.addEventListener("pagehide",d),document.addEventListener("visibilitychange",d),{pauseListeners:l,listen:c,destroy:u}}function Us(e,n,t,r=!1,o=!1){return{back:e,current:n,forward:t,replaced:r,position:window.history.length,scroll:o?$o():null}}function lb(e){const{history:n,location:t}=window,r={value:eu(e,t)},o={value:n.state};o.value||i(r.value,{back:null,current:r.value,forward:null,position:n.length-1,replaced:!0,scroll:null},!0);function i(l,c,d){const u=e.indexOf("#"),m=u>-1?(t.host&&document.querySelector("base")?e:e.slice(u))+l:ab()+e+l;try{n[d?"replaceState":"pushState"](c,"",m),o.value=c}catch(p){console.error(p),t[d?"replace":"assign"](m)}}function a(l,c){i(l,Ee({},n.state,Us(o.value.back,l,o.value.forward,!0),c,{position:o.value.position}),!0),r.value=l}function s(l,c){const d=Ee({},o.value,n.state,{forward:l,scroll:$o()});i(d.current,d,!0),i(l,Ee({},Us(r.value,l,null),{position:d.position+1},c),!1),r.value=l}return{location:r,state:o,push:s,replace:a}}function cb(e){e=Gv(e);const n=lb(e),t=sb(e,n.state,n.location,n.replace);function r(i,a=!0){a||t.pauseListeners(),history.go(i)}const o=Ee({location:"",base:e,go:r,createHref:qv.bind(null,e)},n,t);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>n.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>n.state.value}),o}let vt=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var We=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(We||{});const db={type:vt.Static,value:""},ub=/[a-zA-Z0-9_]/;function fb(e){if(!e)return[[]];if(e==="/")return[[db]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function n(p){throw new Error(`ERR (${t})/"${c}": ${p}`)}let t=We.Static,r=t;const o=[];let i;function a(){i&&o.push(i),i=[]}let s=0,l,c="",d="";function u(){c&&(t===We.Static?i.push({type:vt.Static,value:c}):t===We.Param||t===We.ParamRegExp||t===We.ParamRegExpEnd?(i.length>1&&(l==="*"||l==="+")&&n(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),i.push({type:vt.Param,value:c,regexp:d,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):n("Invalid state to consume buffer"),c="")}function m(){c+=l}for(;s<e.length;){if(l=e[s++],l==="\\"&&t!==We.ParamRegExp){r=t,t=We.EscapeNext;continue}switch(t){case We.Static:l==="/"?(c&&u(),a()):l===":"?(u(),t=We.Param):m();break;case We.EscapeNext:m(),t=r;break;case We.Param:l==="("?t=We.ParamRegExp:ub.test(l)?m():(u(),t=We.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--);break;case We.ParamRegExp:l===")"?d[d.length-1]=="\\"?d=d.slice(0,-1)+l:t=We.ParamRegExpEnd:d+=l;break;case We.ParamRegExpEnd:u(),t=We.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--,d="";break;default:n("Unknown state");break}}return t===We.ParamRegExp&&n(`Unfinished custom RegExp for param "${c}"`),u(),a(),o}const $s="[^/]+?",pb={sensitive:!1,strict:!1,start:!0,end:!0};var un=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(un||{});const hb=/[.+*?^${}()[\]/\\]/g;function mb(e,n){const t=Ee({},pb,n),r=[];let o=t.start?"^":"";const i=[];for(const c of e){const d=c.length?[]:[un.Root];t.strict&&!c.length&&(o+="/");for(let u=0;u<c.length;u++){const m=c[u];let p=un.Segment+(t.sensitive?un.BonusCaseSensitive:0);if(m.type===vt.Static)u||(o+="/"),o+=m.value.replace(hb,"\\$&"),p+=un.Static;else if(m.type===vt.Param){const{value:g,repeatable:h,optional:S,regexp:C}=m;i.push({name:g,repeatable:h,optional:S});const b=C||$s;if(b!==$s){p+=un.BonusCustomRegExp;try{`${b}`}catch(A){throw new Error(`Invalid custom RegExp for param "${g}" (${b}): `+A.message)}}let y=h?`((?:${b})(?:/(?:${b}))*)`:`(${b})`;u||(y=S&&c.length<2?`(?:/${y})`:"/"+y),S&&(y+="?"),o+=y,p+=un.Dynamic,S&&(p+=un.BonusOptional),h&&(p+=un.BonusRepeatable),b===".*"&&(p+=un.BonusWildcard)}d.push(p)}r.push(d)}if(t.strict&&t.end){const c=r.length-1;r[c][r[c].length-1]+=un.BonusStrict}t.strict||(o+="/?"),t.end?o+="$":t.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const a=new RegExp(o,t.sensitive?"":"i");function s(c){const d=c.match(a),u={};if(!d)return null;for(let m=1;m<d.length;m++){const p=d[m]||"",g=i[m-1];u[g.name]=p&&g.repeatable?p.split("/"):p}return u}function l(c){let d="",u=!1;for(const m of e){(!u||!d.endsWith("/"))&&(d+="/"),u=!1;for(const p of m)if(p.type===vt.Static)d+=p.value;else if(p.type===vt.Param){const{value:g,repeatable:h,optional:S}=p,C=g in c?c[g]:"";if(Tn(C)&&!h)throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);const b=Tn(C)?C.join("/"):C;if(!b)if(S)m.length<2&&(d.endsWith("/")?d=d.slice(0,-1):u=!0);else throw new Error(`Missing required param "${g}"`);d+=b}}return d||"/"}return{re:a,score:r,keys:i,parse:s,stringify:l}}function gb(e,n){let t=0;for(;t<e.length&&t<n.length;){const r=n[t]-e[t];if(r)return r;t++}return e.length<n.length?e.length===1&&e[0]===un.Static+un.Segment?-1:1:e.length>n.length?n.length===1&&n[0]===un.Static+un.Segment?1:-1:0}function nu(e,n){let t=0;const r=e.score,o=n.score;for(;t<r.length&&t<o.length;){const i=gb(r[t],o[t]);if(i)return i;t++}if(Math.abs(o.length-r.length)===1){if(js(r))return 1;if(js(o))return-1}return o.length-r.length}function js(e){const n=e[e.length-1];return e.length>0&&n[n.length-1]<0}const Cb={strict:!1,end:!0,sensitive:!1};function Sb(e,n,t){const r=mb(fb(e.path),t),o=Ee(r,{record:e,parent:n,children:[],alias:[]});return n&&!o.record.aliasOf==!n.record.aliasOf&&n.children.push(o),o}function vb(e,n){const t=[],r=new Map;n=Ls(Cb,n);function o(u){return r.get(u)}function i(u,m,p){const g=!p,h=Vs(u);h.aliasOf=p&&p.record;const S=Ls(n,u),C=[h];if("alias"in u){const A=typeof u.alias=="string"?[u.alias]:u.alias;for(const P of A)C.push(Vs(Ee({},h,{components:p?p.record.components:h.components,path:P,aliasOf:p?p.record:h})))}let b,y;for(const A of C){const{path:P}=A;if(m&&P[0]!=="/"){const N=m.record.path,F=N[N.length-1]==="/"?"":"/";A.path=m.record.path+(P&&F+P)}if(b=Sb(A,m,S),p?p.alias.push(b):(y=y||b,y!==b&&y.alias.push(b),g&&u.name&&!Gs(b)&&a(u.name)),tu(b)&&l(b),h.children){const N=h.children;for(let F=0;F<N.length;F++)i(N[F],b,p&&p.children[F])}p=p||b}return y?()=>{a(y)}:_r}function a(u){if(Qd(u)){const m=r.get(u);m&&(r.delete(u),t.splice(t.indexOf(m),1),m.children.forEach(a),m.alias.forEach(a))}else{const m=t.indexOf(u);m>-1&&(t.splice(m,1),u.record.name&&r.delete(u.record.name),u.children.forEach(a),u.alias.forEach(a))}}function s(){return t}function l(u){const m=_b(u,t);t.splice(m,0,u),u.record.name&&!Gs(u)&&r.set(u.record.name,u)}function c(u,m){let p,g={},h,S;if("name"in u&&u.name){if(p=r.get(u.name),!p)throw Kt(Be.MATCHER_NOT_FOUND,{location:u});S=p.record.name,g=Ee(Ws(m.params,p.keys.filter(y=>!y.optional).concat(p.parent?p.parent.keys.filter(y=>y.optional):[]).map(y=>y.name)),u.params&&Ws(u.params,p.keys.map(y=>y.name))),h=p.stringify(g)}else if(u.path!=null)h=u.path,p=t.find(y=>y.re.test(h)),p&&(g=p.parse(h),S=p.record.name);else{if(p=m.name?r.get(m.name):t.find(y=>y.re.test(m.path)),!p)throw Kt(Be.MATCHER_NOT_FOUND,{location:u,currentLocation:m});S=p.record.name,g=Ee({},m.params,u.params),h=p.stringify(g)}const C=[];let b=p;for(;b;)C.unshift(b.record),b=b.parent;return{name:S,path:h,params:g,matched:C,meta:xb(C)}}e.forEach(u=>i(u));function d(){t.length=0,r.clear()}return{addRoute:i,resolve:c,removeRoute:a,clearRoutes:d,getRoutes:s,getRecordMatcher:o}}function Ws(e,n){const t={};for(const r of n)r in e&&(t[r]=e[r]);return t}function Vs(e){const n={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:bb(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(n,"mods",{value:{}}),n}function bb(e){const n={},t=e.props||!1;if("component"in e)n.default=t;else for(const r in e.components)n[r]=typeof t=="object"?t[r]:t;return n}function Gs(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function xb(e){return e.reduce((n,t)=>Ee(n,t.meta),{})}function _b(e,n){let t=0,r=n.length;for(;t!==r;){const i=t+r>>1;nu(e,n[i])<0?r=i:t=i+1}const o=yb(e);return o&&(r=n.lastIndexOf(o,r-1)),r}function yb(e){let n=e;for(;n=n.parent;)if(tu(n)&&nu(e,n)===0)return n}function tu({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Ys(e){const n=Ye(xa),t=Ye(Zd),r=ve(()=>{const l=Qe(e.to);return n.resolve(l)}),o=ve(()=>{const{matched:l}=r.value,{length:c}=l,d=l[c-1],u=t.matched;if(!d||!u.length)return-1;const m=u.findIndex(qt.bind(null,d));if(m>-1)return m;const p=qs(l[c-2]);return c>1&&qs(d)===p&&u[u.length-1].path!==p?u.findIndex(qt.bind(null,l[c-2])):m}),i=ve(()=>o.value>-1&&Rb(t.params,r.value.params)),a=ve(()=>o.value>-1&&o.value===t.matched.length-1&&Jd(t.params,r.value.params));function s(l={}){if(Tb(l)){const c=n[Qe(e.replace)?"replace":"push"](Qe(e.to)).catch(_r);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:r,href:ve(()=>r.value.href),isActive:i,isExactActive:a,navigate:s}}function Eb(e){return e.length===1?e[0]:e}const Ab=qe({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Ys,setup(e,{slots:n}){const t=Lr(Ys(e)),{options:r}=Ye(xa),o=ve(()=>({[Ks(e.activeClass,r.linkActiveClass,"router-link-active")]:t.isActive,[Ks(e.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:t.isExactActive}));return()=>{const i=n.default&&Eb(n.default(t));return e.custom?i:te("a",{"aria-current":t.isExactActive?e.ariaCurrentValue:null,href:t.href,onClick:t.navigate,class:o.value},i)}}}),Pb=Ab;function Tb(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const n=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(n))return}return e.preventDefault&&e.preventDefault(),!0}}function Rb(e,n){for(const t in n){const r=n[t],o=e[t];if(typeof r=="string"){if(r!==o)return!1}else if(!Tn(o)||o.length!==r.length||r.some((i,a)=>i.valueOf()!==o[a].valueOf()))return!1}return!0}function qs(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const Ks=(e,n,t)=>e??n??t,Ib=qe({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:n,slots:t}){const r=Ye(Ui),o=ve(()=>e.route||r.value),i=Ye(zs,0),a=ve(()=>{let c=Qe(i);const{matched:d}=o.value;let u;for(;(u=d[c])&&!u.components;)c++;return c}),s=ve(()=>o.value.matched[a.value]);st(zs,ve(()=>a.value+1)),st(ob,s),st(Ui,o);const l=De();return _t(()=>[l.value,s.value,e.name],([c,d,u],[m,p,g])=>{d&&(d.instances[u]=c,p&&p!==d&&c&&c===m&&(d.leaveGuards.size||(d.leaveGuards=p.leaveGuards),d.updateGuards.size||(d.updateGuards=p.updateGuards))),c&&d&&(!p||!qt(d,p)||!m)&&(d.enterCallbacks[u]||[]).forEach(h=>h(c))},{flush:"post"}),()=>{const c=o.value,d=e.name,u=s.value,m=u&&u.components[d];if(!m)return Js(t.default,{Component:m,route:c});const p=u.props[d],g=p?p===!0?c.params:typeof p=="function"?p(c):p:null,S=te(m,Ee({},g,n,{onVnodeUnmounted:C=>{C.component.isUnmounted&&(u.instances[d]=null)},ref:l}));return Js(t.default,{Component:S,route:c})||S}}});function Js(e,n){if(!e)return null;const t=e(n);return t.length===1?t[0]:t}const wb=Ib;function Ob(e){const n=vb(e.routes,e),t=e.parseQuery||tb,r=e.stringifyQuery||Hs,o=e.history,i=dr(),a=dr(),s=dr(),l=El(Zn);let c=Zn;Nt&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const d=si.bind(null,G=>""+G),u=si.bind(null,Hv),m=si.bind(null,Nr);function p(G,Q){let K,ie;return Qd(G)?(K=n.getRecordMatcher(G),ie=Q):ie=G,n.addRoute(ie,K)}function g(G){const Q=n.getRecordMatcher(G);Q&&n.removeRoute(Q)}function h(){return n.getRoutes().map(G=>G.record)}function S(G){return!!n.getRecordMatcher(G)}function C(G,Q){if(Q=Ee({},Q||l.value),typeof G=="string"){const f=li(t,G,Q.path),O=n.resolve({path:f.path},Q),I=o.createHref(f.fullPath);return Ee(f,O,{params:m(O.params),hash:Nr(f.hash),redirectedFrom:void 0,href:I})}let K;if(G.path!=null)K=Ee({},G,{path:li(t,G.path,Q.path).path});else{const f=Ee({},G.params);for(const O in f)f[O]==null&&delete f[O];K=Ee({},G,{params:u(f)}),Q.params=u(Q.params)}const ie=n.resolve(K,Q),pe=G.hash||"";ie.params=d(m(ie.params));const T=$v(r,Ee({},G,{hash:kv(pe),path:ie.path})),w=o.createHref(T);return Ee({fullPath:T,hash:pe,query:r===Hs?rb(G.query):G.query||{}},ie,{redirectedFrom:void 0,href:w})}function b(G){return typeof G=="string"?li(t,G,l.value.path):Ee({},G)}function y(G,Q){if(c!==G)return Kt(Be.NAVIGATION_CANCELLED,{from:Q,to:G})}function A(G){return F(G)}function P(G){return A(Ee(b(G),{replace:!0}))}function N(G,Q){const K=G.matched[G.matched.length-1];if(K&&K.redirect){const{redirect:ie}=K;let pe=typeof ie=="function"?ie(G,Q):ie;return typeof pe=="string"&&(pe=pe.includes("?")||pe.includes("#")?pe=b(pe):{path:pe},pe.params={}),Ee({query:G.query,hash:G.hash,params:pe.path!=null?{}:G.params},pe)}}function F(G,Q){const K=c=C(G),ie=l.value,pe=G.state,T=G.force,w=G.replace===!0,f=N(K,ie);if(f)return F(Ee(b(f),{state:typeof f=="object"?Ee({},pe,f.state):pe,force:T,replace:w}),Q||K);const O=K;O.redirectedFrom=Q;let I;return!T&&jv(r,ie,K)&&(I=Kt(Be.NAVIGATION_DUPLICATED,{to:O,from:ie}),$(ie,ie,!0,!1)),(I?Promise.resolve(I):j(O,ie)).catch(x=>Bn(x)?Bn(x,Be.NAVIGATION_GUARD_REDIRECT)?x:ue(x):re(x,O,ie)).then(x=>{if(x){if(Bn(x,Be.NAVIGATION_GUARD_REDIRECT))return F(Ee({replace:w},b(x.to),{state:typeof x.to=="object"?Ee({},pe,x.to.state):pe,force:T}),Q||O)}else x=E(O,ie,!0,w,pe);return X(O,ie,x),x})}function U(G,Q){const K=y(G,Q);return K?Promise.reject(K):Promise.resolve()}function D(G){const Q=oe.values().next().value;return Q&&typeof Q.runWithContext=="function"?Q.runWithContext(G):G()}function j(G,Q){let K;const[ie,pe,T]=ib(G,Q);K=di(ie.reverse(),"beforeRouteLeave",G,Q);for(const f of ie)f.leaveGuards.forEach(O=>{K.push(rt(O,G,Q))});const w=U.bind(null,G,Q);return K.push(w),be(K).then(()=>{K=[];for(const f of i.list())K.push(rt(f,G,Q));return K.push(w),be(K)}).then(()=>{K=di(pe,"beforeRouteUpdate",G,Q);for(const f of pe)f.updateGuards.forEach(O=>{K.push(rt(O,G,Q))});return K.push(w),be(K)}).then(()=>{K=[];for(const f of T)if(f.beforeEnter)if(Tn(f.beforeEnter))for(const O of f.beforeEnter)K.push(rt(O,G,Q));else K.push(rt(f.beforeEnter,G,Q));return K.push(w),be(K)}).then(()=>(G.matched.forEach(f=>f.enterCallbacks={}),K=di(T,"beforeRouteEnter",G,Q,D),K.push(w),be(K))).then(()=>{K=[];for(const f of a.list())K.push(rt(f,G,Q));return K.push(w),be(K)}).catch(f=>Bn(f,Be.NAVIGATION_CANCELLED)?f:Promise.reject(f))}function X(G,Q,K){s.list().forEach(ie=>D(()=>ie(G,Q,K)))}function E(G,Q,K,ie,pe){const T=y(G,Q);if(T)return T;const w=Q===Zn,f=Nt?history.state:{};K&&(ie||w?o.replace(G.fullPath,Ee({scroll:w&&f&&f.scroll},pe)):o.push(G.fullPath,pe)),l.value=G,$(G,Q,K,w),ue()}let B;function v(){B||(B=o.listen((G,Q,K)=>{if(!ne.listening)return;const ie=C(G),pe=N(ie,ne.currentRoute.value);if(pe){F(Ee(pe,{replace:!0,force:!0}),ie).catch(_r);return}c=ie;const T=l.value;Nt&&Qv(Bs(T.fullPath,K.delta),$o()),j(ie,T).catch(w=>Bn(w,Be.NAVIGATION_ABORTED|Be.NAVIGATION_CANCELLED)?w:Bn(w,Be.NAVIGATION_GUARD_REDIRECT)?(F(Ee(b(w.to),{force:!0}),ie).then(f=>{Bn(f,Be.NAVIGATION_ABORTED|Be.NAVIGATION_DUPLICATED)&&!K.delta&&K.type===Hi.pop&&o.go(-1,!1)}).catch(_r),Promise.reject()):(K.delta&&o.go(-K.delta,!1),re(w,ie,T))).then(w=>{w=w||E(ie,T,!1),w&&(K.delta&&!Bn(w,Be.NAVIGATION_CANCELLED)?o.go(-K.delta,!1):K.type===Hi.pop&&Bn(w,Be.NAVIGATION_ABORTED|Be.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),X(ie,T,w)}).catch(_r)}))}let W=dr(),ae=dr(),Y;function re(G,Q,K){ue(G);const ie=ae.list();return ie.length?ie.forEach(pe=>pe(G,Q,K)):console.error(G),Promise.reject(G)}function J(){return Y&&l.value!==Zn?Promise.resolve():new Promise((G,Q)=>{W.add([G,Q])})}function ue(G){return Y||(Y=!G,v(),W.list().forEach(([Q,K])=>G?K(G):Q()),W.reset()),G}function $(G,Q,K,ie){const{scrollBehavior:pe}=e;if(!Nt||!pe)return Promise.resolve();const T=!K&&Xv(Bs(G.fullPath,0))||(ie||!K)&&history.state&&history.state.scroll||null;return Zi().then(()=>pe(G,Q,T)).then(w=>w&&Jv(w)).catch(w=>re(w,G,Q))}const H=G=>o.go(G);let fe;const oe=new Set,ne={currentRoute:l,listening:!0,addRoute:p,removeRoute:g,clearRoutes:n.clearRoutes,hasRoute:S,getRoutes:h,resolve:C,options:e,push:A,replace:P,go:H,back:()=>H(-1),forward:()=>H(1),beforeEach:i.add,beforeResolve:a.add,afterEach:s.add,onError:ae.add,isReady:J,install(G){G.component("RouterLink",Pb),G.component("RouterView",wb),G.config.globalProperties.$router=ne,Object.defineProperty(G.config.globalProperties,"$route",{enumerable:!0,get:()=>Qe(l)}),Nt&&!fe&&l.value===Zn&&(fe=!0,A(o.location).catch(ie=>{}));const Q={};for(const ie in Zn)Object.defineProperty(Q,ie,{get:()=>l.value[ie],enumerable:!0});G.provide(xa,ne),G.provide(Zd,yl(Q)),G.provide(Ui,l);const K=G.unmount;oe.add(G),G.unmount=function(){oe.delete(G),oe.size<1&&(c=Zn,B&&B(),B=null,l.value=Zn,fe=!1,Y=!1),K()}}};function be(G){return G.reduce((Q,K)=>Q.then(()=>D(K)),Promise.resolve())}return ne}const Db="modulepreload",Nb=function(e){return"/RdssDevelopeGuide/"+e},Qs={},Fe=function(n,t,r){let o=Promise.resolve();if(t&&t.length>0){let a=function(c){return Promise.all(c.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));o=a(t.map(c=>{if(c=Nb(c),c in Qs)return;Qs[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":Db,d||(m.as="script"),m.crossOrigin="",m.href=c,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((p,g)=>{m.addEventListener("load",p),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(a){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a}return o.then(a=>{for(const s of a||[])s.status==="rejected"&&i(s.reason);return n().catch(i)})};var it=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Mb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function no(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var ui={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/var Xs;function Lb(){return Xs||(Xs=1,(function(e,n){(function(t){e.exports=t()})(function(){return(function t(r,o,i){function a(c,d){if(!o[c]){if(!r[c]){var u=typeof no=="function"&&no;if(!d&&u)return u(c,!0);if(s)return s(c,!0);var m=new Error("Cannot find module '"+c+"'");throw m.code="MODULE_NOT_FOUND",m}var p=o[c]={exports:{}};r[c][0].call(p.exports,function(g){var h=r[c][1][g];return a(h||g)},p,p.exports,t,r,o,i)}return o[c].exports}for(var s=typeof no=="function"&&no,l=0;l<i.length;l++)a(i[l]);return a})({1:[function(t,r,o){var i=t("./utils"),a=t("./support"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";o.encode=function(l){for(var c,d,u,m,p,g,h,S=[],C=0,b=l.length,y=b,A=i.getTypeOf(l)!=="string";C<l.length;)y=b-C,u=A?(c=l[C++],d=C<b?l[C++]:0,C<b?l[C++]:0):(c=l.charCodeAt(C++),d=C<b?l.charCodeAt(C++):0,C<b?l.charCodeAt(C++):0),m=c>>2,p=(3&c)<<4|d>>4,g=1<y?(15&d)<<2|u>>6:64,h=2<y?63&u:64,S.push(s.charAt(m)+s.charAt(p)+s.charAt(g)+s.charAt(h));return S.join("")},o.decode=function(l){var c,d,u,m,p,g,h=0,S=0,C="data:";if(l.substr(0,C.length)===C)throw new Error("Invalid base64 input, it looks like a data url.");var b,y=3*(l=l.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(l.charAt(l.length-1)===s.charAt(64)&&y--,l.charAt(l.length-2)===s.charAt(64)&&y--,y%1!=0)throw new Error("Invalid base64 input, bad content length.");for(b=a.uint8array?new Uint8Array(0|y):new Array(0|y);h<l.length;)c=s.indexOf(l.charAt(h++))<<2|(m=s.indexOf(l.charAt(h++)))>>4,d=(15&m)<<4|(p=s.indexOf(l.charAt(h++)))>>2,u=(3&p)<<6|(g=s.indexOf(l.charAt(h++))),b[S++]=c,p!==64&&(b[S++]=d),g!==64&&(b[S++]=u);return b}},{"./support":30,"./utils":32}],2:[function(t,r,o){var i=t("./external"),a=t("./stream/DataWorker"),s=t("./stream/Crc32Probe"),l=t("./stream/DataLengthProbe");function c(d,u,m,p,g){this.compressedSize=d,this.uncompressedSize=u,this.crc32=m,this.compression=p,this.compressedContent=g}c.prototype={getContentWorker:function(){var d=new a(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")),u=this;return d.on("end",function(){if(this.streamInfo.data_length!==u.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),d},getCompressedWorker:function(){return new a(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},c.createWorkerFrom=function(d,u,m){return d.pipe(new s).pipe(new l("uncompressedSize")).pipe(u.compressWorker(m)).pipe(new l("compressedSize")).withStreamInfo("compression",u)},r.exports=c},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(t,r,o){var i=t("./stream/GenericWorker");o.STORE={magic:"\0\0",compressWorker:function(){return new i("STORE compression")},uncompressWorker:function(){return new i("STORE decompression")}},o.DEFLATE=t("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(t,r,o){var i=t("./utils"),a=(function(){for(var s,l=[],c=0;c<256;c++){s=c;for(var d=0;d<8;d++)s=1&s?3988292384^s>>>1:s>>>1;l[c]=s}return l})();r.exports=function(s,l){return s!==void 0&&s.length?i.getTypeOf(s)!=="string"?(function(c,d,u,m){var p=a,g=m+u;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^d[h])];return-1^c})(0|l,s,s.length,0):(function(c,d,u,m){var p=a,g=m+u;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^d.charCodeAt(h))];return-1^c})(0|l,s,s.length,0):0}},{"./utils":32}],5:[function(t,r,o){o.base64=!1,o.binary=!1,o.dir=!1,o.createFolders=!0,o.date=null,o.compression=null,o.compressionOptions=null,o.comment=null,o.unixPermissions=null,o.dosPermissions=null},{}],6:[function(t,r,o){var i=null;i=typeof Promise<"u"?Promise:t("lie"),r.exports={Promise:i}},{lie:37}],7:[function(t,r,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",a=t("pako"),s=t("./utils"),l=t("./stream/GenericWorker"),c=i?"uint8array":"array";function d(u,m){l.call(this,"FlateWorker/"+u),this._pako=null,this._pakoAction=u,this._pakoOptions=m,this.meta={}}o.magic="\b\0",s.inherits(d,l),d.prototype.processChunk=function(u){this.meta=u.meta,this._pako===null&&this._createPako(),this._pako.push(s.transformTo(c,u.data),!1)},d.prototype.flush=function(){l.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},d.prototype.cleanUp=function(){l.prototype.cleanUp.call(this),this._pako=null},d.prototype._createPako=function(){this._pako=new a[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var u=this;this._pako.onData=function(m){u.push({data:m,meta:u.meta})}},o.compressWorker=function(u){return new d("Deflate",u)},o.uncompressWorker=function(){return new d("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(t,r,o){function i(p,g){var h,S="";for(h=0;h<g;h++)S+=String.fromCharCode(255&p),p>>>=8;return S}function a(p,g,h,S,C,b){var y,A,P=p.file,N=p.compression,F=b!==c.utf8encode,U=s.transformTo("string",b(P.name)),D=s.transformTo("string",c.utf8encode(P.name)),j=P.comment,X=s.transformTo("string",b(j)),E=s.transformTo("string",c.utf8encode(j)),B=D.length!==P.name.length,v=E.length!==j.length,W="",ae="",Y="",re=P.dir,J=P.date,ue={crc32:0,compressedSize:0,uncompressedSize:0};g&&!h||(ue.crc32=p.crc32,ue.compressedSize=p.compressedSize,ue.uncompressedSize=p.uncompressedSize);var $=0;g&&($|=8),F||!B&&!v||($|=2048);var H=0,fe=0;re&&(H|=16),C==="UNIX"?(fe=798,H|=(function(ne,be){var G=ne;return ne||(G=be?16893:33204),(65535&G)<<16})(P.unixPermissions,re)):(fe=20,H|=(function(ne){return 63&(ne||0)})(P.dosPermissions)),y=J.getUTCHours(),y<<=6,y|=J.getUTCMinutes(),y<<=5,y|=J.getUTCSeconds()/2,A=J.getUTCFullYear()-1980,A<<=4,A|=J.getUTCMonth()+1,A<<=5,A|=J.getUTCDate(),B&&(ae=i(1,1)+i(d(U),4)+D,W+="up"+i(ae.length,2)+ae),v&&(Y=i(1,1)+i(d(X),4)+E,W+="uc"+i(Y.length,2)+Y);var oe="";return oe+=`
\0`,oe+=i($,2),oe+=N.magic,oe+=i(y,2),oe+=i(A,2),oe+=i(ue.crc32,4),oe+=i(ue.compressedSize,4),oe+=i(ue.uncompressedSize,4),oe+=i(U.length,2),oe+=i(W.length,2),{fileRecord:u.LOCAL_FILE_HEADER+oe+U+W,dirRecord:u.CENTRAL_FILE_HEADER+i(fe,2)+oe+i(X.length,2)+"\0\0\0\0"+i(H,4)+i(S,4)+U+W+X}}var s=t("../utils"),l=t("../stream/GenericWorker"),c=t("../utf8"),d=t("../crc32"),u=t("../signature");function m(p,g,h,S){l.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=g,this.zipPlatform=h,this.encodeFileName=S,this.streamFiles=p,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}s.inherits(m,l),m.prototype.push=function(p){var g=p.meta.percent||0,h=this.entriesCount,S=this._sources.length;this.accumulate?this.contentBuffer.push(p):(this.bytesWritten+=p.data.length,l.prototype.push.call(this,{data:p.data,meta:{currentFile:this.currentFile,percent:h?(g+100*(h-S-1))/h:100}}))},m.prototype.openedSource=function(p){this.currentSourceOffset=this.bytesWritten,this.currentFile=p.file.name;var g=this.streamFiles&&!p.file.dir;if(g){var h=a(p,g,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:h.fileRecord,meta:{percent:0}})}else this.accumulate=!0},m.prototype.closedSource=function(p){this.accumulate=!1;var g=this.streamFiles&&!p.file.dir,h=a(p,g,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(h.dirRecord),g)this.push({data:(function(S){return u.DATA_DESCRIPTOR+i(S.crc32,4)+i(S.compressedSize,4)+i(S.uncompressedSize,4)})(p),meta:{percent:100}});else for(this.push({data:h.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},m.prototype.flush=function(){for(var p=this.bytesWritten,g=0;g<this.dirRecords.length;g++)this.push({data:this.dirRecords[g],meta:{percent:100}});var h=this.bytesWritten-p,S=(function(C,b,y,A,P){var N=s.transformTo("string",P(A));return u.CENTRAL_DIRECTORY_END+"\0\0\0\0"+i(C,2)+i(C,2)+i(b,4)+i(y,4)+i(N.length,2)+N})(this.dirRecords.length,h,p,this.zipComment,this.encodeFileName);this.push({data:S,meta:{percent:100}})},m.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},m.prototype.registerPrevious=function(p){this._sources.push(p);var g=this;return p.on("data",function(h){g.processChunk(h)}),p.on("end",function(){g.closedSource(g.previous.streamInfo),g._sources.length?g.prepareNextSource():g.end()}),p.on("error",function(h){g.error(h)}),this},m.prototype.resume=function(){return!!l.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},m.prototype.error=function(p){var g=this._sources;if(!l.prototype.error.call(this,p))return!1;for(var h=0;h<g.length;h++)try{g[h].error(p)}catch{}return!0},m.prototype.lock=function(){l.prototype.lock.call(this);for(var p=this._sources,g=0;g<p.length;g++)p[g].lock()},r.exports=m},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(t,r,o){var i=t("../compressions"),a=t("./ZipFileWorker");o.generateWorker=function(s,l,c){var d=new a(l.streamFiles,c,l.platform,l.encodeFileName),u=0;try{s.forEach(function(m,p){u++;var g=(function(b,y){var A=b||y,P=i[A];if(!P)throw new Error(A+" is not a valid compression method !");return P})(p.options.compression,l.compression),h=p.options.compressionOptions||l.compressionOptions||{},S=p.dir,C=p.date;p._compressWorker(g,h).withStreamInfo("file",{name:m,dir:S,date:C,comment:p.comment||"",unixPermissions:p.unixPermissions,dosPermissions:p.dosPermissions}).pipe(d)}),d.entriesCount=u}catch(m){d.error(m)}return d}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(t,r,o){function i(){if(!(this instanceof i))return new i;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var a=new i;for(var s in this)typeof this[s]!="function"&&(a[s]=this[s]);return a}}(i.prototype=t("./object")).loadAsync=t("./load"),i.support=t("./support"),i.defaults=t("./defaults"),i.version="3.10.1",i.loadAsync=function(a,s){return new i().loadAsync(a,s)},i.external=t("./external"),r.exports=i},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(t,r,o){var i=t("./utils"),a=t("./external"),s=t("./utf8"),l=t("./zipEntries"),c=t("./stream/Crc32Probe"),d=t("./nodejsUtils");function u(m){return new a.Promise(function(p,g){var h=m.decompressed.getContentWorker().pipe(new c);h.on("error",function(S){g(S)}).on("end",function(){h.streamInfo.crc32!==m.decompressed.crc32?g(new Error("Corrupted zip : CRC32 mismatch")):p()}).resume()})}r.exports=function(m,p){var g=this;return p=i.extend(p||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:s.utf8decode}),d.isNode&&d.isStream(m)?a.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):i.prepareContent("the loaded zip file",m,!0,p.optimizedBinaryString,p.base64).then(function(h){var S=new l(p);return S.load(h),S}).then(function(h){var S=[a.Promise.resolve(h)],C=h.files;if(p.checkCRC32)for(var b=0;b<C.length;b++)S.push(u(C[b]));return a.Promise.all(S)}).then(function(h){for(var S=h.shift(),C=S.files,b=0;b<C.length;b++){var y=C[b],A=y.fileNameStr,P=i.resolve(y.fileNameStr);g.file(P,y.decompressed,{binary:!0,optimizedBinaryString:!0,date:y.date,dir:y.dir,comment:y.fileCommentStr.length?y.fileCommentStr:null,unixPermissions:y.unixPermissions,dosPermissions:y.dosPermissions,createFolders:p.createFolders}),y.dir||(g.file(P).unsafeOriginalName=A)}return S.zipComment.length&&(g.comment=S.zipComment),g})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(t,r,o){var i=t("../utils"),a=t("../stream/GenericWorker");function s(l,c){a.call(this,"Nodejs stream input adapter for "+l),this._upstreamEnded=!1,this._bindStream(c)}i.inherits(s,a),s.prototype._bindStream=function(l){var c=this;(this._stream=l).pause(),l.on("data",function(d){c.push({data:d,meta:{percent:0}})}).on("error",function(d){c.isPaused?this.generatedError=d:c.error(d)}).on("end",function(){c.isPaused?c._upstreamEnded=!0:c.end()})},s.prototype.pause=function(){return!!a.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},r.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(t,r,o){var i=t("readable-stream").Readable;function a(s,l,c){i.call(this,l),this._helper=s;var d=this;s.on("data",function(u,m){d.push(u)||d._helper.pause(),c&&c(m)}).on("error",function(u){d.emit("error",u)}).on("end",function(){d.push(null)})}t("../utils").inherits(a,i),a.prototype._read=function(){this._helper.resume()},r.exports=a},{"../utils":32,"readable-stream":16}],14:[function(t,r,o){r.exports={isNode:typeof Buffer<"u",newBufferFrom:function(i,a){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(i,a);if(typeof i=="number")throw new Error('The "data" argument must not be a number');return new Buffer(i,a)},allocBuffer:function(i){if(Buffer.alloc)return Buffer.alloc(i);var a=new Buffer(i);return a.fill(0),a},isBuffer:function(i){return Buffer.isBuffer(i)},isStream:function(i){return i&&typeof i.on=="function"&&typeof i.pause=="function"&&typeof i.resume=="function"}}},{}],15:[function(t,r,o){function i(P,N,F){var U,D=s.getTypeOf(N),j=s.extend(F||{},d);j.date=j.date||new Date,j.compression!==null&&(j.compression=j.compression.toUpperCase()),typeof j.unixPermissions=="string"&&(j.unixPermissions=parseInt(j.unixPermissions,8)),j.unixPermissions&&16384&j.unixPermissions&&(j.dir=!0),j.dosPermissions&&16&j.dosPermissions&&(j.dir=!0),j.dir&&(P=C(P)),j.createFolders&&(U=S(P))&&b.call(this,U,!0);var X=D==="string"&&j.binary===!1&&j.base64===!1;F&&F.binary!==void 0||(j.binary=!X),(N instanceof u&&N.uncompressedSize===0||j.dir||!N||N.length===0)&&(j.base64=!1,j.binary=!0,N="",j.compression="STORE",D="string");var E=null;E=N instanceof u||N instanceof l?N:g.isNode&&g.isStream(N)?new h(P,N):s.prepareContent(P,N,j.binary,j.optimizedBinaryString,j.base64);var B=new m(P,E,j);this.files[P]=B}var a=t("./utf8"),s=t("./utils"),l=t("./stream/GenericWorker"),c=t("./stream/StreamHelper"),d=t("./defaults"),u=t("./compressedObject"),m=t("./zipObject"),p=t("./generate"),g=t("./nodejsUtils"),h=t("./nodejs/NodejsStreamInputAdapter"),S=function(P){P.slice(-1)==="/"&&(P=P.substring(0,P.length-1));var N=P.lastIndexOf("/");return 0<N?P.substring(0,N):""},C=function(P){return P.slice(-1)!=="/"&&(P+="/"),P},b=function(P,N){return N=N!==void 0?N:d.createFolders,P=C(P),this.files[P]||i.call(this,P,null,{dir:!0,createFolders:N}),this.files[P]};function y(P){return Object.prototype.toString.call(P)==="[object RegExp]"}var A={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(P){var N,F,U;for(N in this.files)U=this.files[N],(F=N.slice(this.root.length,N.length))&&N.slice(0,this.root.length)===this.root&&P(F,U)},filter:function(P){var N=[];return this.forEach(function(F,U){P(F,U)&&N.push(U)}),N},file:function(P,N,F){if(arguments.length!==1)return P=this.root+P,i.call(this,P,N,F),this;if(y(P)){var U=P;return this.filter(function(j,X){return!X.dir&&U.test(j)})}var D=this.files[this.root+P];return D&&!D.dir?D:null},folder:function(P){if(!P)return this;if(y(P))return this.filter(function(D,j){return j.dir&&P.test(D)});var N=this.root+P,F=b.call(this,N),U=this.clone();return U.root=F.name,U},remove:function(P){P=this.root+P;var N=this.files[P];if(N||(P.slice(-1)!=="/"&&(P+="/"),N=this.files[P]),N&&!N.dir)delete this.files[P];else for(var F=this.filter(function(D,j){return j.name.slice(0,P.length)===P}),U=0;U<F.length;U++)delete this.files[F[U].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(P){var N,F={};try{if((F=s.extend(P||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:a.utf8encode})).type=F.type.toLowerCase(),F.compression=F.compression.toUpperCase(),F.type==="binarystring"&&(F.type="string"),!F.type)throw new Error("No output type specified.");s.checkSupport(F.type),F.platform!=="darwin"&&F.platform!=="freebsd"&&F.platform!=="linux"&&F.platform!=="sunos"||(F.platform="UNIX"),F.platform==="win32"&&(F.platform="DOS");var U=F.comment||this.comment||"";N=p.generateWorker(this,F,U)}catch(D){(N=new l("error")).error(D)}return new c(N,F.type||"string",F.mimeType)},generateAsync:function(P,N){return this.generateInternalStream(P).accumulate(N)},generateNodeStream:function(P,N){return(P=P||{}).type||(P.type="nodebuffer"),this.generateInternalStream(P).toNodejsStream(N)}};r.exports=A},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(t,r,o){r.exports=t("stream")},{stream:void 0}],17:[function(t,r,o){var i=t("./DataReader");function a(s){i.call(this,s);for(var l=0;l<this.data.length;l++)s[l]=255&s[l]}t("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data[this.zero+s]},a.prototype.lastIndexOfSignature=function(s){for(var l=s.charCodeAt(0),c=s.charCodeAt(1),d=s.charCodeAt(2),u=s.charCodeAt(3),m=this.length-4;0<=m;--m)if(this.data[m]===l&&this.data[m+1]===c&&this.data[m+2]===d&&this.data[m+3]===u)return m-this.zero;return-1},a.prototype.readAndCheckSignature=function(s){var l=s.charCodeAt(0),c=s.charCodeAt(1),d=s.charCodeAt(2),u=s.charCodeAt(3),m=this.readData(4);return l===m[0]&&c===m[1]&&d===m[2]&&u===m[3]},a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return[];var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./DataReader":18}],18:[function(t,r,o){var i=t("../utils");function a(s){this.data=s,this.length=s.length,this.index=0,this.zero=0}a.prototype={checkOffset:function(s){this.checkIndex(this.index+s)},checkIndex:function(s){if(this.length<this.zero+s||s<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+s+"). Corrupted zip ?")},setIndex:function(s){this.checkIndex(s),this.index=s},skip:function(s){this.setIndex(this.index+s)},byteAt:function(){},readInt:function(s){var l,c=0;for(this.checkOffset(s),l=this.index+s-1;l>=this.index;l--)c=(c<<8)+this.byteAt(l);return this.index+=s,c},readString:function(s){return i.transformTo("string",this.readData(s))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var s=this.readInt(4);return new Date(Date.UTC(1980+(s>>25&127),(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(31&s)<<1))}},r.exports=a},{"../utils":32}],19:[function(t,r,o){var i=t("./Uint8ArrayReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(t,r,o){var i=t("./DataReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data.charCodeAt(this.zero+s)},a.prototype.lastIndexOfSignature=function(s){return this.data.lastIndexOf(s)-this.zero},a.prototype.readAndCheckSignature=function(s){return s===this.readData(4)},a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./DataReader":18}],21:[function(t,r,o){var i=t("./ArrayReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return new Uint8Array(0);var l=this.data.subarray(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./ArrayReader":17}],22:[function(t,r,o){var i=t("../utils"),a=t("../support"),s=t("./ArrayReader"),l=t("./StringReader"),c=t("./NodeBufferReader"),d=t("./Uint8ArrayReader");r.exports=function(u){var m=i.getTypeOf(u);return i.checkSupport(m),m!=="string"||a.uint8array?m==="nodebuffer"?new c(u):a.uint8array?new d(i.transformTo("uint8array",u)):new s(i.transformTo("array",u)):new l(u)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(t,r,o){o.LOCAL_FILE_HEADER="PK",o.CENTRAL_FILE_HEADER="PK",o.CENTRAL_DIRECTORY_END="PK",o.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",o.ZIP64_CENTRAL_DIRECTORY_END="PK",o.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(t,r,o){var i=t("./GenericWorker"),a=t("../utils");function s(l){i.call(this,"ConvertWorker to "+l),this.destType=l}a.inherits(s,i),s.prototype.processChunk=function(l){this.push({data:a.transformTo(this.destType,l.data),meta:l.meta})},r.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(t,r,o){var i=t("./GenericWorker"),a=t("../crc32");function s(){i.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}t("../utils").inherits(s,i),s.prototype.processChunk=function(l){this.streamInfo.crc32=a(l.data,this.streamInfo.crc32||0),this.push(l)},r.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(t,r,o){var i=t("../utils"),a=t("./GenericWorker");function s(l){a.call(this,"DataLengthProbe for "+l),this.propName=l,this.withStreamInfo(l,0)}i.inherits(s,a),s.prototype.processChunk=function(l){if(l){var c=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=c+l.data.length}a.prototype.processChunk.call(this,l)},r.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(t,r,o){var i=t("../utils"),a=t("./GenericWorker");function s(l){a.call(this,"DataWorker");var c=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,l.then(function(d){c.dataIsReady=!0,c.data=d,c.max=d&&d.length||0,c.type=i.getTypeOf(d),c.isPaused||c._tickAndRepeat()},function(d){c.error(d)})}i.inherits(s,a),s.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,i.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(i.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var l=null,c=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":l=this.data.substring(this.index,c);break;case"uint8array":l=this.data.subarray(this.index,c);break;case"array":case"nodebuffer":l=this.data.slice(this.index,c)}return this.index=c,this.push({data:l,meta:{percent:this.max?this.index/this.max*100:0}})},r.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(t,r,o){function i(a){this.name=a||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}i.prototype={push:function(a){this.emit("data",a)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(a){this.emit("error",a)}return!0},error:function(a){return!this.isFinished&&(this.isPaused?this.generatedError=a:(this.isFinished=!0,this.emit("error",a),this.previous&&this.previous.error(a),this.cleanUp()),!0)},on:function(a,s){return this._listeners[a].push(s),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(a,s){if(this._listeners[a])for(var l=0;l<this._listeners[a].length;l++)this._listeners[a][l].call(this,s)},pipe:function(a){return a.registerPrevious(this)},registerPrevious:function(a){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=a.streamInfo,this.mergeStreamInfo(),this.previous=a;var s=this;return a.on("data",function(l){s.processChunk(l)}),a.on("end",function(){s.end()}),a.on("error",function(l){s.error(l)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var a=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),a=!0),this.previous&&this.previous.resume(),!a},flush:function(){},processChunk:function(a){this.push(a)},withStreamInfo:function(a,s){return this.extraStreamInfo[a]=s,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var a in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,a)&&(this.streamInfo[a]=this.extraStreamInfo[a])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var a="Worker "+this.name;return this.previous?this.previous+" -> "+a:a}},r.exports=i},{}],29:[function(t,r,o){var i=t("../utils"),a=t("./ConvertWorker"),s=t("./GenericWorker"),l=t("../base64"),c=t("../support"),d=t("../external"),u=null;if(c.nodestream)try{u=t("../nodejs/NodejsStreamOutputAdapter")}catch{}function m(g,h){return new d.Promise(function(S,C){var b=[],y=g._internalType,A=g._outputType,P=g._mimeType;g.on("data",function(N,F){b.push(N),h&&h(F)}).on("error",function(N){b=[],C(N)}).on("end",function(){try{var N=(function(F,U,D){switch(F){case"blob":return i.newBlob(i.transformTo("arraybuffer",U),D);case"base64":return l.encode(U);default:return i.transformTo(F,U)}})(A,(function(F,U){var D,j=0,X=null,E=0;for(D=0;D<U.length;D++)E+=U[D].length;switch(F){case"string":return U.join("");case"array":return Array.prototype.concat.apply([],U);case"uint8array":for(X=new Uint8Array(E),D=0;D<U.length;D++)X.set(U[D],j),j+=U[D].length;return X;case"nodebuffer":return Buffer.concat(U);default:throw new Error("concat : unsupported type '"+F+"'")}})(y,b),P);S(N)}catch(F){C(F)}b=[]}).resume()})}function p(g,h,S){var C=h;switch(h){case"blob":case"arraybuffer":C="uint8array";break;case"base64":C="string"}try{this._internalType=C,this._outputType=h,this._mimeType=S,i.checkSupport(C),this._worker=g.pipe(new a(C)),g.lock()}catch(b){this._worker=new s("error"),this._worker.error(b)}}p.prototype={accumulate:function(g){return m(this,g)},on:function(g,h){var S=this;return g==="data"?this._worker.on(g,function(C){h.call(S,C.data,C.meta)}):this._worker.on(g,function(){i.delay(h,arguments,S)}),this},resume:function(){return i.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(g){if(i.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new u(this,{objectMode:this._outputType!=="nodebuffer"},g)}},r.exports=p},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(t,r,o){if(o.base64=!0,o.array=!0,o.string=!0,o.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",o.nodebuffer=typeof Buffer<"u",o.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")o.blob=!1;else{var i=new ArrayBuffer(0);try{o.blob=new Blob([i],{type:"application/zip"}).size===0}catch{try{var a=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);a.append(i),o.blob=a.getBlob("application/zip").size===0}catch{o.blob=!1}}}try{o.nodestream=!!t("readable-stream").Readable}catch{o.nodestream=!1}},{"readable-stream":16}],31:[function(t,r,o){for(var i=t("./utils"),a=t("./support"),s=t("./nodejsUtils"),l=t("./stream/GenericWorker"),c=new Array(256),d=0;d<256;d++)c[d]=252<=d?6:248<=d?5:240<=d?4:224<=d?3:192<=d?2:1;c[254]=c[254]=1;function u(){l.call(this,"utf-8 decode"),this.leftOver=null}function m(){l.call(this,"utf-8 encode")}o.utf8encode=function(p){return a.nodebuffer?s.newBufferFrom(p,"utf-8"):(function(g){var h,S,C,b,y,A=g.length,P=0;for(b=0;b<A;b++)(64512&(S=g.charCodeAt(b)))==55296&&b+1<A&&(64512&(C=g.charCodeAt(b+1)))==56320&&(S=65536+(S-55296<<10)+(C-56320),b++),P+=S<128?1:S<2048?2:S<65536?3:4;for(h=a.uint8array?new Uint8Array(P):new Array(P),b=y=0;y<P;b++)(64512&(S=g.charCodeAt(b)))==55296&&b+1<A&&(64512&(C=g.charCodeAt(b+1)))==56320&&(S=65536+(S-55296<<10)+(C-56320),b++),S<128?h[y++]=S:(S<2048?h[y++]=192|S>>>6:(S<65536?h[y++]=224|S>>>12:(h[y++]=240|S>>>18,h[y++]=128|S>>>12&63),h[y++]=128|S>>>6&63),h[y++]=128|63&S);return h})(p)},o.utf8decode=function(p){return a.nodebuffer?i.transformTo("nodebuffer",p).toString("utf-8"):(function(g){var h,S,C,b,y=g.length,A=new Array(2*y);for(h=S=0;h<y;)if((C=g[h++])<128)A[S++]=C;else if(4<(b=c[C]))A[S++]=65533,h+=b-1;else{for(C&=b===2?31:b===3?15:7;1<b&&h<y;)C=C<<6|63&g[h++],b--;1<b?A[S++]=65533:C<65536?A[S++]=C:(C-=65536,A[S++]=55296|C>>10&1023,A[S++]=56320|1023&C)}return A.length!==S&&(A.subarray?A=A.subarray(0,S):A.length=S),i.applyFromCharCode(A)})(p=i.transformTo(a.uint8array?"uint8array":"array",p))},i.inherits(u,l),u.prototype.processChunk=function(p){var g=i.transformTo(a.uint8array?"uint8array":"array",p.data);if(this.leftOver&&this.leftOver.length){if(a.uint8array){var h=g;(g=new Uint8Array(h.length+this.leftOver.length)).set(this.leftOver,0),g.set(h,this.leftOver.length)}else g=this.leftOver.concat(g);this.leftOver=null}var S=(function(b,y){var A;for((y=y||b.length)>b.length&&(y=b.length),A=y-1;0<=A&&(192&b[A])==128;)A--;return A<0||A===0?y:A+c[b[A]]>y?A:y})(g),C=g;S!==g.length&&(a.uint8array?(C=g.subarray(0,S),this.leftOver=g.subarray(S,g.length)):(C=g.slice(0,S),this.leftOver=g.slice(S,g.length))),this.push({data:o.utf8decode(C),meta:p.meta})},u.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:o.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},o.Utf8DecodeWorker=u,i.inherits(m,l),m.prototype.processChunk=function(p){this.push({data:o.utf8encode(p.data),meta:p.meta})},o.Utf8EncodeWorker=m},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(t,r,o){var i=t("./support"),a=t("./base64"),s=t("./nodejsUtils"),l=t("./external");function c(h){return h}function d(h,S){for(var C=0;C<h.length;++C)S[C]=255&h.charCodeAt(C);return S}t("setimmediate"),o.newBlob=function(h,S){o.checkSupport("blob");try{return new Blob([h],{type:S})}catch{try{var C=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return C.append(h),C.getBlob(S)}catch{throw new Error("Bug : can't construct the Blob.")}}};var u={stringifyByChunk:function(h,S,C){var b=[],y=0,A=h.length;if(A<=C)return String.fromCharCode.apply(null,h);for(;y<A;)S==="array"||S==="nodebuffer"?b.push(String.fromCharCode.apply(null,h.slice(y,Math.min(y+C,A)))):b.push(String.fromCharCode.apply(null,h.subarray(y,Math.min(y+C,A)))),y+=C;return b.join("")},stringifyByChar:function(h){for(var S="",C=0;C<h.length;C++)S+=String.fromCharCode(h[C]);return S},applyCanBeUsed:{uint8array:(function(){try{return i.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return i.nodebuffer&&String.fromCharCode.apply(null,s.allocBuffer(1)).length===1}catch{return!1}})()}};function m(h){var S=65536,C=o.getTypeOf(h),b=!0;if(C==="uint8array"?b=u.applyCanBeUsed.uint8array:C==="nodebuffer"&&(b=u.applyCanBeUsed.nodebuffer),b)for(;1<S;)try{return u.stringifyByChunk(h,C,S)}catch{S=Math.floor(S/2)}return u.stringifyByChar(h)}function p(h,S){for(var C=0;C<h.length;C++)S[C]=h[C];return S}o.applyFromCharCode=m;var g={};g.string={string:c,array:function(h){return d(h,new Array(h.length))},arraybuffer:function(h){return g.string.uint8array(h).buffer},uint8array:function(h){return d(h,new Uint8Array(h.length))},nodebuffer:function(h){return d(h,s.allocBuffer(h.length))}},g.array={string:m,array:c,arraybuffer:function(h){return new Uint8Array(h).buffer},uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(h)}},g.arraybuffer={string:function(h){return m(new Uint8Array(h))},array:function(h){return p(new Uint8Array(h),new Array(h.byteLength))},arraybuffer:c,uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(new Uint8Array(h))}},g.uint8array={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return h.buffer},uint8array:c,nodebuffer:function(h){return s.newBufferFrom(h)}},g.nodebuffer={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return g.nodebuffer.uint8array(h).buffer},uint8array:function(h){return p(h,new Uint8Array(h.length))},nodebuffer:c},o.transformTo=function(h,S){if(S=S||"",!h)return S;o.checkSupport(h);var C=o.getTypeOf(S);return g[C][h](S)},o.resolve=function(h){for(var S=h.split("/"),C=[],b=0;b<S.length;b++){var y=S[b];y==="."||y===""&&b!==0&&b!==S.length-1||(y===".."?C.pop():C.push(y))}return C.join("/")},o.getTypeOf=function(h){return typeof h=="string"?"string":Object.prototype.toString.call(h)==="[object Array]"?"array":i.nodebuffer&&s.isBuffer(h)?"nodebuffer":i.uint8array&&h instanceof Uint8Array?"uint8array":i.arraybuffer&&h instanceof ArrayBuffer?"arraybuffer":void 0},o.checkSupport=function(h){if(!i[h.toLowerCase()])throw new Error(h+" is not supported by this platform")},o.MAX_VALUE_16BITS=65535,o.MAX_VALUE_32BITS=-1,o.pretty=function(h){var S,C,b="";for(C=0;C<(h||"").length;C++)b+="\\x"+((S=h.charCodeAt(C))<16?"0":"")+S.toString(16).toUpperCase();return b},o.delay=function(h,S,C){setImmediate(function(){h.apply(C||null,S||[])})},o.inherits=function(h,S){function C(){}C.prototype=S.prototype,h.prototype=new C},o.extend=function(){var h,S,C={};for(h=0;h<arguments.length;h++)for(S in arguments[h])Object.prototype.hasOwnProperty.call(arguments[h],S)&&C[S]===void 0&&(C[S]=arguments[h][S]);return C},o.prepareContent=function(h,S,C,b,y){return l.Promise.resolve(S).then(function(A){return i.blob&&(A instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(A))!==-1)&&typeof FileReader<"u"?new l.Promise(function(P,N){var F=new FileReader;F.onload=function(U){P(U.target.result)},F.onerror=function(U){N(U.target.error)},F.readAsArrayBuffer(A)}):A}).then(function(A){var P=o.getTypeOf(A);return P?(P==="arraybuffer"?A=o.transformTo("uint8array",A):P==="string"&&(y?A=a.decode(A):C&&b!==!0&&(A=(function(N){return d(N,i.uint8array?new Uint8Array(N.length):new Array(N.length))})(A))),A):l.Promise.reject(new Error("Can't read the data of '"+h+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(t,r,o){var i=t("./reader/readerFor"),a=t("./utils"),s=t("./signature"),l=t("./zipEntry"),c=t("./support");function d(u){this.files=[],this.loadOptions=u}d.prototype={checkSignature:function(u){if(!this.reader.readAndCheckSignature(u)){this.reader.index-=4;var m=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+a.pretty(m)+", expected "+a.pretty(u)+")")}},isSignature:function(u,m){var p=this.reader.index;this.reader.setIndex(u);var g=this.reader.readString(4)===m;return this.reader.setIndex(p),g},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var u=this.reader.readData(this.zipCommentLength),m=c.uint8array?"uint8array":"array",p=a.transformTo(m,u);this.zipComment=this.loadOptions.decodeFileName(p)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var u,m,p,g=this.zip64EndOfCentralSize-44;0<g;)u=this.reader.readInt(2),m=this.reader.readInt(4),p=this.reader.readData(m),this.zip64ExtensibleData[u]={id:u,length:m,value:p}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var u,m;for(u=0;u<this.files.length;u++)m=this.files[u],this.reader.setIndex(m.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),m.readLocalPart(this.reader),m.handleUTF8(),m.processAttributes()},readCentralDir:function(){var u;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(u=new l({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(u);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var u=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(u<0)throw this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(u);var m=u;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===a.MAX_VALUE_16BITS||this.diskWithCentralDirStart===a.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===a.MAX_VALUE_16BITS||this.centralDirRecords===a.MAX_VALUE_16BITS||this.centralDirSize===a.MAX_VALUE_32BITS||this.centralDirOffset===a.MAX_VALUE_32BITS){if(this.zip64=!0,(u=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(u),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var p=this.centralDirOffset+this.centralDirSize;this.zip64&&(p+=20,p+=12+this.zip64EndOfCentralSize);var g=m-p;if(0<g)this.isSignature(m,s.CENTRAL_FILE_HEADER)||(this.reader.zero=g);else if(g<0)throw new Error("Corrupted zip: missing "+Math.abs(g)+" bytes.")},prepareReader:function(u){this.reader=i(u)},load:function(u){this.prepareReader(u),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},r.exports=d},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(t,r,o){var i=t("./reader/readerFor"),a=t("./utils"),s=t("./compressedObject"),l=t("./crc32"),c=t("./utf8"),d=t("./compressions"),u=t("./support");function m(p,g){this.options=p,this.loadOptions=g}m.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(p){var g,h;if(p.skip(22),this.fileNameLength=p.readInt(2),h=p.readInt(2),this.fileName=p.readData(this.fileNameLength),p.skip(h),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((g=(function(S){for(var C in d)if(Object.prototype.hasOwnProperty.call(d,C)&&d[C].magic===S)return d[C];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+a.pretty(this.compressionMethod)+" unknown (inner file : "+a.transformTo("string",this.fileName)+")");this.decompressed=new s(this.compressedSize,this.uncompressedSize,this.crc32,g,p.readData(this.compressedSize))},readCentralPart:function(p){this.versionMadeBy=p.readInt(2),p.skip(2),this.bitFlag=p.readInt(2),this.compressionMethod=p.readString(2),this.date=p.readDate(),this.crc32=p.readInt(4),this.compressedSize=p.readInt(4),this.uncompressedSize=p.readInt(4);var g=p.readInt(2);if(this.extraFieldsLength=p.readInt(2),this.fileCommentLength=p.readInt(2),this.diskNumberStart=p.readInt(2),this.internalFileAttributes=p.readInt(2),this.externalFileAttributes=p.readInt(4),this.localHeaderOffset=p.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");p.skip(g),this.readExtraFields(p),this.parseZIP64ExtraField(p),this.fileComment=p.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var p=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),p==0&&(this.dosPermissions=63&this.externalFileAttributes),p==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var p=i(this.extraFields[1].value);this.uncompressedSize===a.MAX_VALUE_32BITS&&(this.uncompressedSize=p.readInt(8)),this.compressedSize===a.MAX_VALUE_32BITS&&(this.compressedSize=p.readInt(8)),this.localHeaderOffset===a.MAX_VALUE_32BITS&&(this.localHeaderOffset=p.readInt(8)),this.diskNumberStart===a.MAX_VALUE_32BITS&&(this.diskNumberStart=p.readInt(4))}},readExtraFields:function(p){var g,h,S,C=p.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});p.index+4<C;)g=p.readInt(2),h=p.readInt(2),S=p.readData(h),this.extraFields[g]={id:g,length:h,value:S};p.setIndex(C)},handleUTF8:function(){var p=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=c.utf8decode(this.fileName),this.fileCommentStr=c.utf8decode(this.fileComment);else{var g=this.findExtraFieldUnicodePath();if(g!==null)this.fileNameStr=g;else{var h=a.transformTo(p,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(h)}var S=this.findExtraFieldUnicodeComment();if(S!==null)this.fileCommentStr=S;else{var C=a.transformTo(p,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(C)}}},findExtraFieldUnicodePath:function(){var p=this.extraFields[28789];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileName)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null},findExtraFieldUnicodeComment:function(){var p=this.extraFields[25461];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileComment)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null}},r.exports=m},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(t,r,o){function i(g,h,S){this.name=g,this.dir=S.dir,this.date=S.date,this.comment=S.comment,this.unixPermissions=S.unixPermissions,this.dosPermissions=S.dosPermissions,this._data=h,this._dataBinary=S.binary,this.options={compression:S.compression,compressionOptions:S.compressionOptions}}var a=t("./stream/StreamHelper"),s=t("./stream/DataWorker"),l=t("./utf8"),c=t("./compressedObject"),d=t("./stream/GenericWorker");i.prototype={internalStream:function(g){var h=null,S="string";try{if(!g)throw new Error("No output type specified.");var C=(S=g.toLowerCase())==="string"||S==="text";S!=="binarystring"&&S!=="text"||(S="string"),h=this._decompressWorker();var b=!this._dataBinary;b&&!C&&(h=h.pipe(new l.Utf8EncodeWorker)),!b&&C&&(h=h.pipe(new l.Utf8DecodeWorker))}catch(y){(h=new d("error")).error(y)}return new a(h,S,"")},async:function(g,h){return this.internalStream(g).accumulate(h)},nodeStream:function(g,h){return this.internalStream(g||"nodebuffer").toNodejsStream(h)},_compressWorker:function(g,h){if(this._data instanceof c&&this._data.compression.magic===g.magic)return this._data.getCompressedWorker();var S=this._decompressWorker();return this._dataBinary||(S=S.pipe(new l.Utf8EncodeWorker)),c.createWorkerFrom(S,g,h)},_decompressWorker:function(){return this._data instanceof c?this._data.getContentWorker():this._data instanceof d?this._data:new s(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],m=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},p=0;p<u.length;p++)i.prototype[u[p]]=m;r.exports=i},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(t,r,o){(function(i){var a,s,l=i.MutationObserver||i.WebKitMutationObserver;if(l){var c=0,d=new l(g),u=i.document.createTextNode("");d.observe(u,{characterData:!0}),a=function(){u.data=c=++c%2}}else if(i.setImmediate||i.MessageChannel===void 0)a="document"in i&&"onreadystatechange"in i.document.createElement("script")?function(){var h=i.document.createElement("script");h.onreadystatechange=function(){g(),h.onreadystatechange=null,h.parentNode.removeChild(h),h=null},i.document.documentElement.appendChild(h)}:function(){setTimeout(g,0)};else{var m=new i.MessageChannel;m.port1.onmessage=g,a=function(){m.port2.postMessage(0)}}var p=[];function g(){var h,S;s=!0;for(var C=p.length;C;){for(S=p,p=[],h=-1;++h<C;)S[h]();C=p.length}s=!1}r.exports=function(h){p.push(h)!==1||s||a()}}).call(this,typeof it<"u"?it:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(t,r,o){var i=t("immediate");function a(){}var s={},l=["REJECTED"],c=["FULFILLED"],d=["PENDING"];function u(C){if(typeof C!="function")throw new TypeError("resolver must be a function");this.state=d,this.queue=[],this.outcome=void 0,C!==a&&h(this,C)}function m(C,b,y){this.promise=C,typeof b=="function"&&(this.onFulfilled=b,this.callFulfilled=this.otherCallFulfilled),typeof y=="function"&&(this.onRejected=y,this.callRejected=this.otherCallRejected)}function p(C,b,y){i(function(){var A;try{A=b(y)}catch(P){return s.reject(C,P)}A===C?s.reject(C,new TypeError("Cannot resolve promise with itself")):s.resolve(C,A)})}function g(C){var b=C&&C.then;if(C&&(typeof C=="object"||typeof C=="function")&&typeof b=="function")return function(){b.apply(C,arguments)}}function h(C,b){var y=!1;function A(F){y||(y=!0,s.reject(C,F))}function P(F){y||(y=!0,s.resolve(C,F))}var N=S(function(){b(P,A)});N.status==="error"&&A(N.value)}function S(C,b){var y={};try{y.value=C(b),y.status="success"}catch(A){y.status="error",y.value=A}return y}(r.exports=u).prototype.finally=function(C){if(typeof C!="function")return this;var b=this.constructor;return this.then(function(y){return b.resolve(C()).then(function(){return y})},function(y){return b.resolve(C()).then(function(){throw y})})},u.prototype.catch=function(C){return this.then(null,C)},u.prototype.then=function(C,b){if(typeof C!="function"&&this.state===c||typeof b!="function"&&this.state===l)return this;var y=new this.constructor(a);return this.state!==d?p(y,this.state===c?C:b,this.outcome):this.queue.push(new m(y,C,b)),y},m.prototype.callFulfilled=function(C){s.resolve(this.promise,C)},m.prototype.otherCallFulfilled=function(C){p(this.promise,this.onFulfilled,C)},m.prototype.callRejected=function(C){s.reject(this.promise,C)},m.prototype.otherCallRejected=function(C){p(this.promise,this.onRejected,C)},s.resolve=function(C,b){var y=S(g,b);if(y.status==="error")return s.reject(C,y.value);var A=y.value;if(A)h(C,A);else{C.state=c,C.outcome=b;for(var P=-1,N=C.queue.length;++P<N;)C.queue[P].callFulfilled(b)}return C},s.reject=function(C,b){C.state=l,C.outcome=b;for(var y=-1,A=C.queue.length;++y<A;)C.queue[y].callRejected(b);return C},u.resolve=function(C){return C instanceof this?C:s.resolve(new this(a),C)},u.reject=function(C){var b=new this(a);return s.reject(b,C)},u.all=function(C){var b=this;if(Object.prototype.toString.call(C)!=="[object Array]")return this.reject(new TypeError("must be an array"));var y=C.length,A=!1;if(!y)return this.resolve([]);for(var P=new Array(y),N=0,F=-1,U=new this(a);++F<y;)D(C[F],F);return U;function D(j,X){b.resolve(j).then(function(E){P[X]=E,++N!==y||A||(A=!0,s.resolve(U,P))},function(E){A||(A=!0,s.reject(U,E))})}},u.race=function(C){var b=this;if(Object.prototype.toString.call(C)!=="[object Array]")return this.reject(new TypeError("must be an array"));var y=C.length,A=!1;if(!y)return this.resolve([]);for(var P=-1,N=new this(a);++P<y;)F=C[P],b.resolve(F).then(function(U){A||(A=!0,s.resolve(N,U))},function(U){A||(A=!0,s.reject(N,U))});var F;return N}},{immediate:36}],38:[function(t,r,o){var i={};(0,t("./lib/utils/common").assign)(i,t("./lib/deflate"),t("./lib/inflate"),t("./lib/zlib/constants")),r.exports=i},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(t,r,o){var i=t("./zlib/deflate"),a=t("./utils/common"),s=t("./utils/strings"),l=t("./zlib/messages"),c=t("./zlib/zstream"),d=Object.prototype.toString,u=0,m=-1,p=0,g=8;function h(C){if(!(this instanceof h))return new h(C);this.options=a.assign({level:m,method:g,chunkSize:16384,windowBits:15,memLevel:8,strategy:p,to:""},C||{});var b=this.options;b.raw&&0<b.windowBits?b.windowBits=-b.windowBits:b.gzip&&0<b.windowBits&&b.windowBits<16&&(b.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var y=i.deflateInit2(this.strm,b.level,b.method,b.windowBits,b.memLevel,b.strategy);if(y!==u)throw new Error(l[y]);if(b.header&&i.deflateSetHeader(this.strm,b.header),b.dictionary){var A;if(A=typeof b.dictionary=="string"?s.string2buf(b.dictionary):d.call(b.dictionary)==="[object ArrayBuffer]"?new Uint8Array(b.dictionary):b.dictionary,(y=i.deflateSetDictionary(this.strm,A))!==u)throw new Error(l[y]);this._dict_set=!0}}function S(C,b){var y=new h(b);if(y.push(C,!0),y.err)throw y.msg||l[y.err];return y.result}h.prototype.push=function(C,b){var y,A,P=this.strm,N=this.options.chunkSize;if(this.ended)return!1;A=b===~~b?b:b===!0?4:0,typeof C=="string"?P.input=s.string2buf(C):d.call(C)==="[object ArrayBuffer]"?P.input=new Uint8Array(C):P.input=C,P.next_in=0,P.avail_in=P.input.length;do{if(P.avail_out===0&&(P.output=new a.Buf8(N),P.next_out=0,P.avail_out=N),(y=i.deflate(P,A))!==1&&y!==u)return this.onEnd(y),!(this.ended=!0);P.avail_out!==0&&(P.avail_in!==0||A!==4&&A!==2)||(this.options.to==="string"?this.onData(s.buf2binstring(a.shrinkBuf(P.output,P.next_out))):this.onData(a.shrinkBuf(P.output,P.next_out)))}while((0<P.avail_in||P.avail_out===0)&&y!==1);return A===4?(y=i.deflateEnd(this.strm),this.onEnd(y),this.ended=!0,y===u):A!==2||(this.onEnd(u),!(P.avail_out=0))},h.prototype.onData=function(C){this.chunks.push(C)},h.prototype.onEnd=function(C){C===u&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=C,this.msg=this.strm.msg},o.Deflate=h,o.deflate=S,o.deflateRaw=function(C,b){return(b=b||{}).raw=!0,S(C,b)},o.gzip=function(C,b){return(b=b||{}).gzip=!0,S(C,b)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(t,r,o){var i=t("./zlib/inflate"),a=t("./utils/common"),s=t("./utils/strings"),l=t("./zlib/constants"),c=t("./zlib/messages"),d=t("./zlib/zstream"),u=t("./zlib/gzheader"),m=Object.prototype.toString;function p(h){if(!(this instanceof p))return new p(h);this.options=a.assign({chunkSize:16384,windowBits:0,to:""},h||{});var S=this.options;S.raw&&0<=S.windowBits&&S.windowBits<16&&(S.windowBits=-S.windowBits,S.windowBits===0&&(S.windowBits=-15)),!(0<=S.windowBits&&S.windowBits<16)||h&&h.windowBits||(S.windowBits+=32),15<S.windowBits&&S.windowBits<48&&(15&S.windowBits)==0&&(S.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new d,this.strm.avail_out=0;var C=i.inflateInit2(this.strm,S.windowBits);if(C!==l.Z_OK)throw new Error(c[C]);this.header=new u,i.inflateGetHeader(this.strm,this.header)}function g(h,S){var C=new p(S);if(C.push(h,!0),C.err)throw C.msg||c[C.err];return C.result}p.prototype.push=function(h,S){var C,b,y,A,P,N,F=this.strm,U=this.options.chunkSize,D=this.options.dictionary,j=!1;if(this.ended)return!1;b=S===~~S?S:S===!0?l.Z_FINISH:l.Z_NO_FLUSH,typeof h=="string"?F.input=s.binstring2buf(h):m.call(h)==="[object ArrayBuffer]"?F.input=new Uint8Array(h):F.input=h,F.next_in=0,F.avail_in=F.input.length;do{if(F.avail_out===0&&(F.output=new a.Buf8(U),F.next_out=0,F.avail_out=U),(C=i.inflate(F,l.Z_NO_FLUSH))===l.Z_NEED_DICT&&D&&(N=typeof D=="string"?s.string2buf(D):m.call(D)==="[object ArrayBuffer]"?new Uint8Array(D):D,C=i.inflateSetDictionary(this.strm,N)),C===l.Z_BUF_ERROR&&j===!0&&(C=l.Z_OK,j=!1),C!==l.Z_STREAM_END&&C!==l.Z_OK)return this.onEnd(C),!(this.ended=!0);F.next_out&&(F.avail_out!==0&&C!==l.Z_STREAM_END&&(F.avail_in!==0||b!==l.Z_FINISH&&b!==l.Z_SYNC_FLUSH)||(this.options.to==="string"?(y=s.utf8border(F.output,F.next_out),A=F.next_out-y,P=s.buf2string(F.output,y),F.next_out=A,F.avail_out=U-A,A&&a.arraySet(F.output,F.output,y,A,0),this.onData(P)):this.onData(a.shrinkBuf(F.output,F.next_out)))),F.avail_in===0&&F.avail_out===0&&(j=!0)}while((0<F.avail_in||F.avail_out===0)&&C!==l.Z_STREAM_END);return C===l.Z_STREAM_END&&(b=l.Z_FINISH),b===l.Z_FINISH?(C=i.inflateEnd(this.strm),this.onEnd(C),this.ended=!0,C===l.Z_OK):b!==l.Z_SYNC_FLUSH||(this.onEnd(l.Z_OK),!(F.avail_out=0))},p.prototype.onData=function(h){this.chunks.push(h)},p.prototype.onEnd=function(h){h===l.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=h,this.msg=this.strm.msg},o.Inflate=p,o.inflate=g,o.inflateRaw=function(h,S){return(S=S||{}).raw=!0,g(h,S)},o.ungzip=g},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(t,r,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";o.assign=function(l){for(var c=Array.prototype.slice.call(arguments,1);c.length;){var d=c.shift();if(d){if(typeof d!="object")throw new TypeError(d+"must be non-object");for(var u in d)d.hasOwnProperty(u)&&(l[u]=d[u])}}return l},o.shrinkBuf=function(l,c){return l.length===c?l:l.subarray?l.subarray(0,c):(l.length=c,l)};var a={arraySet:function(l,c,d,u,m){if(c.subarray&&l.subarray)l.set(c.subarray(d,d+u),m);else for(var p=0;p<u;p++)l[m+p]=c[d+p]},flattenChunks:function(l){var c,d,u,m,p,g;for(c=u=0,d=l.length;c<d;c++)u+=l[c].length;for(g=new Uint8Array(u),c=m=0,d=l.length;c<d;c++)p=l[c],g.set(p,m),m+=p.length;return g}},s={arraySet:function(l,c,d,u,m){for(var p=0;p<u;p++)l[m+p]=c[d+p]},flattenChunks:function(l){return[].concat.apply([],l)}};o.setTyped=function(l){l?(o.Buf8=Uint8Array,o.Buf16=Uint16Array,o.Buf32=Int32Array,o.assign(o,a)):(o.Buf8=Array,o.Buf16=Array,o.Buf32=Array,o.assign(o,s))},o.setTyped(i)},{}],42:[function(t,r,o){var i=t("./common"),a=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch{a=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{s=!1}for(var l=new i.Buf8(256),c=0;c<256;c++)l[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;function d(u,m){if(m<65537&&(u.subarray&&s||!u.subarray&&a))return String.fromCharCode.apply(null,i.shrinkBuf(u,m));for(var p="",g=0;g<m;g++)p+=String.fromCharCode(u[g]);return p}l[254]=l[254]=1,o.string2buf=function(u){var m,p,g,h,S,C=u.length,b=0;for(h=0;h<C;h++)(64512&(p=u.charCodeAt(h)))==55296&&h+1<C&&(64512&(g=u.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),b+=p<128?1:p<2048?2:p<65536?3:4;for(m=new i.Buf8(b),h=S=0;S<b;h++)(64512&(p=u.charCodeAt(h)))==55296&&h+1<C&&(64512&(g=u.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),p<128?m[S++]=p:(p<2048?m[S++]=192|p>>>6:(p<65536?m[S++]=224|p>>>12:(m[S++]=240|p>>>18,m[S++]=128|p>>>12&63),m[S++]=128|p>>>6&63),m[S++]=128|63&p);return m},o.buf2binstring=function(u){return d(u,u.length)},o.binstring2buf=function(u){for(var m=new i.Buf8(u.length),p=0,g=m.length;p<g;p++)m[p]=u.charCodeAt(p);return m},o.buf2string=function(u,m){var p,g,h,S,C=m||u.length,b=new Array(2*C);for(p=g=0;p<C;)if((h=u[p++])<128)b[g++]=h;else if(4<(S=l[h]))b[g++]=65533,p+=S-1;else{for(h&=S===2?31:S===3?15:7;1<S&&p<C;)h=h<<6|63&u[p++],S--;1<S?b[g++]=65533:h<65536?b[g++]=h:(h-=65536,b[g++]=55296|h>>10&1023,b[g++]=56320|1023&h)}return d(b,g)},o.utf8border=function(u,m){var p;for((m=m||u.length)>u.length&&(m=u.length),p=m-1;0<=p&&(192&u[p])==128;)p--;return p<0||p===0?m:p+l[u[p]]>m?p:m}},{"./common":41}],43:[function(t,r,o){r.exports=function(i,a,s,l){for(var c=65535&i|0,d=i>>>16&65535|0,u=0;s!==0;){for(s-=u=2e3<s?2e3:s;d=d+(c=c+a[l++]|0)|0,--u;);c%=65521,d%=65521}return c|d<<16|0}},{}],44:[function(t,r,o){r.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(t,r,o){var i=(function(){for(var a,s=[],l=0;l<256;l++){a=l;for(var c=0;c<8;c++)a=1&a?3988292384^a>>>1:a>>>1;s[l]=a}return s})();r.exports=function(a,s,l,c){var d=i,u=c+l;a^=-1;for(var m=c;m<u;m++)a=a>>>8^d[255&(a^s[m])];return-1^a}},{}],46:[function(t,r,o){var i,a=t("../utils/common"),s=t("./trees"),l=t("./adler32"),c=t("./crc32"),d=t("./messages"),u=0,m=4,p=0,g=-2,h=-1,S=4,C=2,b=8,y=9,A=286,P=30,N=19,F=2*A+1,U=15,D=3,j=258,X=j+D+1,E=42,B=113,v=1,W=2,ae=3,Y=4;function re(f,O){return f.msg=d[O],O}function J(f){return(f<<1)-(4<f?9:0)}function ue(f){for(var O=f.length;0<=--O;)f[O]=0}function $(f){var O=f.state,I=O.pending;I>f.avail_out&&(I=f.avail_out),I!==0&&(a.arraySet(f.output,O.pending_buf,O.pending_out,I,f.next_out),f.next_out+=I,O.pending_out+=I,f.total_out+=I,f.avail_out-=I,O.pending-=I,O.pending===0&&(O.pending_out=0))}function H(f,O){s._tr_flush_block(f,0<=f.block_start?f.block_start:-1,f.strstart-f.block_start,O),f.block_start=f.strstart,$(f.strm)}function fe(f,O){f.pending_buf[f.pending++]=O}function oe(f,O){f.pending_buf[f.pending++]=O>>>8&255,f.pending_buf[f.pending++]=255&O}function ne(f,O){var I,x,_=f.max_chain_length,R=f.strstart,k=f.prev_length,L=f.nice_match,M=f.strstart>f.w_size-X?f.strstart-(f.w_size-X):0,z=f.window,q=f.w_mask,V=f.prev,ee=f.strstart+j,he=z[R+k-1],ce=z[R+k];f.prev_length>=f.good_match&&(_>>=2),L>f.lookahead&&(L=f.lookahead);do if(z[(I=O)+k]===ce&&z[I+k-1]===he&&z[I]===z[R]&&z[++I]===z[R+1]){R+=2,I++;do;while(z[++R]===z[++I]&&z[++R]===z[++I]&&z[++R]===z[++I]&&z[++R]===z[++I]&&z[++R]===z[++I]&&z[++R]===z[++I]&&z[++R]===z[++I]&&z[++R]===z[++I]&&R<ee);if(x=j-(ee-R),R=ee-j,k<x){if(f.match_start=O,L<=(k=x))break;he=z[R+k-1],ce=z[R+k]}}while((O=V[O&q])>M&&--_!=0);return k<=f.lookahead?k:f.lookahead}function be(f){var O,I,x,_,R,k,L,M,z,q,V=f.w_size;do{if(_=f.window_size-f.lookahead-f.strstart,f.strstart>=V+(V-X)){for(a.arraySet(f.window,f.window,V,V,0),f.match_start-=V,f.strstart-=V,f.block_start-=V,O=I=f.hash_size;x=f.head[--O],f.head[O]=V<=x?x-V:0,--I;);for(O=I=V;x=f.prev[--O],f.prev[O]=V<=x?x-V:0,--I;);_+=V}if(f.strm.avail_in===0)break;if(k=f.strm,L=f.window,M=f.strstart+f.lookahead,z=_,q=void 0,q=k.avail_in,z<q&&(q=z),I=q===0?0:(k.avail_in-=q,a.arraySet(L,k.input,k.next_in,q,M),k.state.wrap===1?k.adler=l(k.adler,L,q,M):k.state.wrap===2&&(k.adler=c(k.adler,L,q,M)),k.next_in+=q,k.total_in+=q,q),f.lookahead+=I,f.lookahead+f.insert>=D)for(R=f.strstart-f.insert,f.ins_h=f.window[R],f.ins_h=(f.ins_h<<f.hash_shift^f.window[R+1])&f.hash_mask;f.insert&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[R+D-1])&f.hash_mask,f.prev[R&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=R,R++,f.insert--,!(f.lookahead+f.insert<D)););}while(f.lookahead<X&&f.strm.avail_in!==0)}function G(f,O){for(var I,x;;){if(f.lookahead<X){if(be(f),f.lookahead<X&&O===u)return v;if(f.lookahead===0)break}if(I=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),I!==0&&f.strstart-I<=f.w_size-X&&(f.match_length=ne(f,I)),f.match_length>=D)if(x=s._tr_tally(f,f.strstart-f.match_start,f.match_length-D),f.lookahead-=f.match_length,f.match_length<=f.max_lazy_match&&f.lookahead>=D){for(f.match_length--;f.strstart++,f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart,--f.match_length!=0;);f.strstart++}else f.strstart+=f.match_length,f.match_length=0,f.ins_h=f.window[f.strstart],f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+1])&f.hash_mask;else x=s._tr_tally(f,0,f.window[f.strstart]),f.lookahead--,f.strstart++;if(x&&(H(f,!1),f.strm.avail_out===0))return v}return f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(H(f,!0),f.strm.avail_out===0?ae:Y):f.last_lit&&(H(f,!1),f.strm.avail_out===0)?v:W}function Q(f,O){for(var I,x,_;;){if(f.lookahead<X){if(be(f),f.lookahead<X&&O===u)return v;if(f.lookahead===0)break}if(I=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),f.prev_length=f.match_length,f.prev_match=f.match_start,f.match_length=D-1,I!==0&&f.prev_length<f.max_lazy_match&&f.strstart-I<=f.w_size-X&&(f.match_length=ne(f,I),f.match_length<=5&&(f.strategy===1||f.match_length===D&&4096<f.strstart-f.match_start)&&(f.match_length=D-1)),f.prev_length>=D&&f.match_length<=f.prev_length){for(_=f.strstart+f.lookahead-D,x=s._tr_tally(f,f.strstart-1-f.prev_match,f.prev_length-D),f.lookahead-=f.prev_length-1,f.prev_length-=2;++f.strstart<=_&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),--f.prev_length!=0;);if(f.match_available=0,f.match_length=D-1,f.strstart++,x&&(H(f,!1),f.strm.avail_out===0))return v}else if(f.match_available){if((x=s._tr_tally(f,0,f.window[f.strstart-1]))&&H(f,!1),f.strstart++,f.lookahead--,f.strm.avail_out===0)return v}else f.match_available=1,f.strstart++,f.lookahead--}return f.match_available&&(x=s._tr_tally(f,0,f.window[f.strstart-1]),f.match_available=0),f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(H(f,!0),f.strm.avail_out===0?ae:Y):f.last_lit&&(H(f,!1),f.strm.avail_out===0)?v:W}function K(f,O,I,x,_){this.good_length=f,this.max_lazy=O,this.nice_length=I,this.max_chain=x,this.func=_}function ie(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=b,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new a.Buf16(2*F),this.dyn_dtree=new a.Buf16(2*(2*P+1)),this.bl_tree=new a.Buf16(2*(2*N+1)),ue(this.dyn_ltree),ue(this.dyn_dtree),ue(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new a.Buf16(U+1),this.heap=new a.Buf16(2*A+1),ue(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new a.Buf16(2*A+1),ue(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function pe(f){var O;return f&&f.state?(f.total_in=f.total_out=0,f.data_type=C,(O=f.state).pending=0,O.pending_out=0,O.wrap<0&&(O.wrap=-O.wrap),O.status=O.wrap?E:B,f.adler=O.wrap===2?0:1,O.last_flush=u,s._tr_init(O),p):re(f,g)}function T(f){var O=pe(f);return O===p&&(function(I){I.window_size=2*I.w_size,ue(I.head),I.max_lazy_match=i[I.level].max_lazy,I.good_match=i[I.level].good_length,I.nice_match=i[I.level].nice_length,I.max_chain_length=i[I.level].max_chain,I.strstart=0,I.block_start=0,I.lookahead=0,I.insert=0,I.match_length=I.prev_length=D-1,I.match_available=0,I.ins_h=0})(f.state),O}function w(f,O,I,x,_,R){if(!f)return g;var k=1;if(O===h&&(O=6),x<0?(k=0,x=-x):15<x&&(k=2,x-=16),_<1||y<_||I!==b||x<8||15<x||O<0||9<O||R<0||S<R)return re(f,g);x===8&&(x=9);var L=new ie;return(f.state=L).strm=f,L.wrap=k,L.gzhead=null,L.w_bits=x,L.w_size=1<<L.w_bits,L.w_mask=L.w_size-1,L.hash_bits=_+7,L.hash_size=1<<L.hash_bits,L.hash_mask=L.hash_size-1,L.hash_shift=~~((L.hash_bits+D-1)/D),L.window=new a.Buf8(2*L.w_size),L.head=new a.Buf16(L.hash_size),L.prev=new a.Buf16(L.w_size),L.lit_bufsize=1<<_+6,L.pending_buf_size=4*L.lit_bufsize,L.pending_buf=new a.Buf8(L.pending_buf_size),L.d_buf=1*L.lit_bufsize,L.l_buf=3*L.lit_bufsize,L.level=O,L.strategy=R,L.method=I,T(f)}i=[new K(0,0,0,0,function(f,O){var I=65535;for(I>f.pending_buf_size-5&&(I=f.pending_buf_size-5);;){if(f.lookahead<=1){if(be(f),f.lookahead===0&&O===u)return v;if(f.lookahead===0)break}f.strstart+=f.lookahead,f.lookahead=0;var x=f.block_start+I;if((f.strstart===0||f.strstart>=x)&&(f.lookahead=f.strstart-x,f.strstart=x,H(f,!1),f.strm.avail_out===0)||f.strstart-f.block_start>=f.w_size-X&&(H(f,!1),f.strm.avail_out===0))return v}return f.insert=0,O===m?(H(f,!0),f.strm.avail_out===0?ae:Y):(f.strstart>f.block_start&&(H(f,!1),f.strm.avail_out),v)}),new K(4,4,8,4,G),new K(4,5,16,8,G),new K(4,6,32,32,G),new K(4,4,16,16,Q),new K(8,16,32,32,Q),new K(8,16,128,128,Q),new K(8,32,128,256,Q),new K(32,128,258,1024,Q),new K(32,258,258,4096,Q)],o.deflateInit=function(f,O){return w(f,O,b,15,8,0)},o.deflateInit2=w,o.deflateReset=T,o.deflateResetKeep=pe,o.deflateSetHeader=function(f,O){return f&&f.state?f.state.wrap!==2?g:(f.state.gzhead=O,p):g},o.deflate=function(f,O){var I,x,_,R;if(!f||!f.state||5<O||O<0)return f?re(f,g):g;if(x=f.state,!f.output||!f.input&&f.avail_in!==0||x.status===666&&O!==m)return re(f,f.avail_out===0?-5:g);if(x.strm=f,I=x.last_flush,x.last_flush=O,x.status===E)if(x.wrap===2)f.adler=0,fe(x,31),fe(x,139),fe(x,8),x.gzhead?(fe(x,(x.gzhead.text?1:0)+(x.gzhead.hcrc?2:0)+(x.gzhead.extra?4:0)+(x.gzhead.name?8:0)+(x.gzhead.comment?16:0)),fe(x,255&x.gzhead.time),fe(x,x.gzhead.time>>8&255),fe(x,x.gzhead.time>>16&255),fe(x,x.gzhead.time>>24&255),fe(x,x.level===9?2:2<=x.strategy||x.level<2?4:0),fe(x,255&x.gzhead.os),x.gzhead.extra&&x.gzhead.extra.length&&(fe(x,255&x.gzhead.extra.length),fe(x,x.gzhead.extra.length>>8&255)),x.gzhead.hcrc&&(f.adler=c(f.adler,x.pending_buf,x.pending,0)),x.gzindex=0,x.status=69):(fe(x,0),fe(x,0),fe(x,0),fe(x,0),fe(x,0),fe(x,x.level===9?2:2<=x.strategy||x.level<2?4:0),fe(x,3),x.status=B);else{var k=b+(x.w_bits-8<<4)<<8;k|=(2<=x.strategy||x.level<2?0:x.level<6?1:x.level===6?2:3)<<6,x.strstart!==0&&(k|=32),k+=31-k%31,x.status=B,oe(x,k),x.strstart!==0&&(oe(x,f.adler>>>16),oe(x,65535&f.adler)),f.adler=1}if(x.status===69)if(x.gzhead.extra){for(_=x.pending;x.gzindex<(65535&x.gzhead.extra.length)&&(x.pending!==x.pending_buf_size||(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),$(f),_=x.pending,x.pending!==x.pending_buf_size));)fe(x,255&x.gzhead.extra[x.gzindex]),x.gzindex++;x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),x.gzindex===x.gzhead.extra.length&&(x.gzindex=0,x.status=73)}else x.status=73;if(x.status===73)if(x.gzhead.name){_=x.pending;do{if(x.pending===x.pending_buf_size&&(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),$(f),_=x.pending,x.pending===x.pending_buf_size)){R=1;break}R=x.gzindex<x.gzhead.name.length?255&x.gzhead.name.charCodeAt(x.gzindex++):0,fe(x,R)}while(R!==0);x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),R===0&&(x.gzindex=0,x.status=91)}else x.status=91;if(x.status===91)if(x.gzhead.comment){_=x.pending;do{if(x.pending===x.pending_buf_size&&(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),$(f),_=x.pending,x.pending===x.pending_buf_size)){R=1;break}R=x.gzindex<x.gzhead.comment.length?255&x.gzhead.comment.charCodeAt(x.gzindex++):0,fe(x,R)}while(R!==0);x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),R===0&&(x.status=103)}else x.status=103;if(x.status===103&&(x.gzhead.hcrc?(x.pending+2>x.pending_buf_size&&$(f),x.pending+2<=x.pending_buf_size&&(fe(x,255&f.adler),fe(x,f.adler>>8&255),f.adler=0,x.status=B)):x.status=B),x.pending!==0){if($(f),f.avail_out===0)return x.last_flush=-1,p}else if(f.avail_in===0&&J(O)<=J(I)&&O!==m)return re(f,-5);if(x.status===666&&f.avail_in!==0)return re(f,-5);if(f.avail_in!==0||x.lookahead!==0||O!==u&&x.status!==666){var L=x.strategy===2?(function(M,z){for(var q;;){if(M.lookahead===0&&(be(M),M.lookahead===0)){if(z===u)return v;break}if(M.match_length=0,q=s._tr_tally(M,0,M.window[M.strstart]),M.lookahead--,M.strstart++,q&&(H(M,!1),M.strm.avail_out===0))return v}return M.insert=0,z===m?(H(M,!0),M.strm.avail_out===0?ae:Y):M.last_lit&&(H(M,!1),M.strm.avail_out===0)?v:W})(x,O):x.strategy===3?(function(M,z){for(var q,V,ee,he,ce=M.window;;){if(M.lookahead<=j){if(be(M),M.lookahead<=j&&z===u)return v;if(M.lookahead===0)break}if(M.match_length=0,M.lookahead>=D&&0<M.strstart&&(V=ce[ee=M.strstart-1])===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]){he=M.strstart+j;do;while(V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&ee<he);M.match_length=j-(he-ee),M.match_length>M.lookahead&&(M.match_length=M.lookahead)}if(M.match_length>=D?(q=s._tr_tally(M,1,M.match_length-D),M.lookahead-=M.match_length,M.strstart+=M.match_length,M.match_length=0):(q=s._tr_tally(M,0,M.window[M.strstart]),M.lookahead--,M.strstart++),q&&(H(M,!1),M.strm.avail_out===0))return v}return M.insert=0,z===m?(H(M,!0),M.strm.avail_out===0?ae:Y):M.last_lit&&(H(M,!1),M.strm.avail_out===0)?v:W})(x,O):i[x.level].func(x,O);if(L!==ae&&L!==Y||(x.status=666),L===v||L===ae)return f.avail_out===0&&(x.last_flush=-1),p;if(L===W&&(O===1?s._tr_align(x):O!==5&&(s._tr_stored_block(x,0,0,!1),O===3&&(ue(x.head),x.lookahead===0&&(x.strstart=0,x.block_start=0,x.insert=0))),$(f),f.avail_out===0))return x.last_flush=-1,p}return O!==m?p:x.wrap<=0?1:(x.wrap===2?(fe(x,255&f.adler),fe(x,f.adler>>8&255),fe(x,f.adler>>16&255),fe(x,f.adler>>24&255),fe(x,255&f.total_in),fe(x,f.total_in>>8&255),fe(x,f.total_in>>16&255),fe(x,f.total_in>>24&255)):(oe(x,f.adler>>>16),oe(x,65535&f.adler)),$(f),0<x.wrap&&(x.wrap=-x.wrap),x.pending!==0?p:1)},o.deflateEnd=function(f){var O;return f&&f.state?(O=f.state.status)!==E&&O!==69&&O!==73&&O!==91&&O!==103&&O!==B&&O!==666?re(f,g):(f.state=null,O===B?re(f,-3):p):g},o.deflateSetDictionary=function(f,O){var I,x,_,R,k,L,M,z,q=O.length;if(!f||!f.state||(R=(I=f.state).wrap)===2||R===1&&I.status!==E||I.lookahead)return g;for(R===1&&(f.adler=l(f.adler,O,q,0)),I.wrap=0,q>=I.w_size&&(R===0&&(ue(I.head),I.strstart=0,I.block_start=0,I.insert=0),z=new a.Buf8(I.w_size),a.arraySet(z,O,q-I.w_size,I.w_size,0),O=z,q=I.w_size),k=f.avail_in,L=f.next_in,M=f.input,f.avail_in=q,f.next_in=0,f.input=O,be(I);I.lookahead>=D;){for(x=I.strstart,_=I.lookahead-(D-1);I.ins_h=(I.ins_h<<I.hash_shift^I.window[x+D-1])&I.hash_mask,I.prev[x&I.w_mask]=I.head[I.ins_h],I.head[I.ins_h]=x,x++,--_;);I.strstart=x,I.lookahead=D-1,be(I)}return I.strstart+=I.lookahead,I.block_start=I.strstart,I.insert=I.lookahead,I.lookahead=0,I.match_length=I.prev_length=D-1,I.match_available=0,f.next_in=L,f.input=M,f.avail_in=k,I.wrap=R,p},o.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(t,r,o){r.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(t,r,o){r.exports=function(i,a){var s,l,c,d,u,m,p,g,h,S,C,b,y,A,P,N,F,U,D,j,X,E,B,v,W;s=i.state,l=i.next_in,v=i.input,c=l+(i.avail_in-5),d=i.next_out,W=i.output,u=d-(a-i.avail_out),m=d+(i.avail_out-257),p=s.dmax,g=s.wsize,h=s.whave,S=s.wnext,C=s.window,b=s.hold,y=s.bits,A=s.lencode,P=s.distcode,N=(1<<s.lenbits)-1,F=(1<<s.distbits)-1;e:do{y<15&&(b+=v[l++]<<y,y+=8,b+=v[l++]<<y,y+=8),U=A[b&N];n:for(;;){if(b>>>=D=U>>>24,y-=D,(D=U>>>16&255)===0)W[d++]=65535&U;else{if(!(16&D)){if((64&D)==0){U=A[(65535&U)+(b&(1<<D)-1)];continue n}if(32&D){s.mode=12;break e}i.msg="invalid literal/length code",s.mode=30;break e}j=65535&U,(D&=15)&&(y<D&&(b+=v[l++]<<y,y+=8),j+=b&(1<<D)-1,b>>>=D,y-=D),y<15&&(b+=v[l++]<<y,y+=8,b+=v[l++]<<y,y+=8),U=P[b&F];t:for(;;){if(b>>>=D=U>>>24,y-=D,!(16&(D=U>>>16&255))){if((64&D)==0){U=P[(65535&U)+(b&(1<<D)-1)];continue t}i.msg="invalid distance code",s.mode=30;break e}if(X=65535&U,y<(D&=15)&&(b+=v[l++]<<y,(y+=8)<D&&(b+=v[l++]<<y,y+=8)),p<(X+=b&(1<<D)-1)){i.msg="invalid distance too far back",s.mode=30;break e}if(b>>>=D,y-=D,(D=d-u)<X){if(h<(D=X-D)&&s.sane){i.msg="invalid distance too far back",s.mode=30;break e}if(B=C,(E=0)===S){if(E+=g-D,D<j){for(j-=D;W[d++]=C[E++],--D;);E=d-X,B=W}}else if(S<D){if(E+=g+S-D,(D-=S)<j){for(j-=D;W[d++]=C[E++],--D;);if(E=0,S<j){for(j-=D=S;W[d++]=C[E++],--D;);E=d-X,B=W}}}else if(E+=S-D,D<j){for(j-=D;W[d++]=C[E++],--D;);E=d-X,B=W}for(;2<j;)W[d++]=B[E++],W[d++]=B[E++],W[d++]=B[E++],j-=3;j&&(W[d++]=B[E++],1<j&&(W[d++]=B[E++]))}else{for(E=d-X;W[d++]=W[E++],W[d++]=W[E++],W[d++]=W[E++],2<(j-=3););j&&(W[d++]=W[E++],1<j&&(W[d++]=W[E++]))}break}}break}}while(l<c&&d<m);l-=j=y>>3,b&=(1<<(y-=j<<3))-1,i.next_in=l,i.next_out=d,i.avail_in=l<c?c-l+5:5-(l-c),i.avail_out=d<m?m-d+257:257-(d-m),s.hold=b,s.bits=y}},{}],49:[function(t,r,o){var i=t("../utils/common"),a=t("./adler32"),s=t("./crc32"),l=t("./inffast"),c=t("./inftrees"),d=1,u=2,m=0,p=-2,g=1,h=852,S=592;function C(E){return(E>>>24&255)+(E>>>8&65280)+((65280&E)<<8)+((255&E)<<24)}function b(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new i.Buf16(320),this.work=new i.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function y(E){var B;return E&&E.state?(B=E.state,E.total_in=E.total_out=B.total=0,E.msg="",B.wrap&&(E.adler=1&B.wrap),B.mode=g,B.last=0,B.havedict=0,B.dmax=32768,B.head=null,B.hold=0,B.bits=0,B.lencode=B.lendyn=new i.Buf32(h),B.distcode=B.distdyn=new i.Buf32(S),B.sane=1,B.back=-1,m):p}function A(E){var B;return E&&E.state?((B=E.state).wsize=0,B.whave=0,B.wnext=0,y(E)):p}function P(E,B){var v,W;return E&&E.state?(W=E.state,B<0?(v=0,B=-B):(v=1+(B>>4),B<48&&(B&=15)),B&&(B<8||15<B)?p:(W.window!==null&&W.wbits!==B&&(W.window=null),W.wrap=v,W.wbits=B,A(E))):p}function N(E,B){var v,W;return E?(W=new b,(E.state=W).window=null,(v=P(E,B))!==m&&(E.state=null),v):p}var F,U,D=!0;function j(E){if(D){var B;for(F=new i.Buf32(512),U=new i.Buf32(32),B=0;B<144;)E.lens[B++]=8;for(;B<256;)E.lens[B++]=9;for(;B<280;)E.lens[B++]=7;for(;B<288;)E.lens[B++]=8;for(c(d,E.lens,0,288,F,0,E.work,{bits:9}),B=0;B<32;)E.lens[B++]=5;c(u,E.lens,0,32,U,0,E.work,{bits:5}),D=!1}E.lencode=F,E.lenbits=9,E.distcode=U,E.distbits=5}function X(E,B,v,W){var ae,Y=E.state;return Y.window===null&&(Y.wsize=1<<Y.wbits,Y.wnext=0,Y.whave=0,Y.window=new i.Buf8(Y.wsize)),W>=Y.wsize?(i.arraySet(Y.window,B,v-Y.wsize,Y.wsize,0),Y.wnext=0,Y.whave=Y.wsize):(W<(ae=Y.wsize-Y.wnext)&&(ae=W),i.arraySet(Y.window,B,v-W,ae,Y.wnext),(W-=ae)?(i.arraySet(Y.window,B,v-W,W,0),Y.wnext=W,Y.whave=Y.wsize):(Y.wnext+=ae,Y.wnext===Y.wsize&&(Y.wnext=0),Y.whave<Y.wsize&&(Y.whave+=ae))),0}o.inflateReset=A,o.inflateReset2=P,o.inflateResetKeep=y,o.inflateInit=function(E){return N(E,15)},o.inflateInit2=N,o.inflate=function(E,B){var v,W,ae,Y,re,J,ue,$,H,fe,oe,ne,be,G,Q,K,ie,pe,T,w,f,O,I,x,_=0,R=new i.Buf8(4),k=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!E||!E.state||!E.output||!E.input&&E.avail_in!==0)return p;(v=E.state).mode===12&&(v.mode=13),re=E.next_out,ae=E.output,ue=E.avail_out,Y=E.next_in,W=E.input,J=E.avail_in,$=v.hold,H=v.bits,fe=J,oe=ue,O=m;e:for(;;)switch(v.mode){case g:if(v.wrap===0){v.mode=13;break}for(;H<16;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if(2&v.wrap&&$===35615){R[v.check=0]=255&$,R[1]=$>>>8&255,v.check=s(v.check,R,2,0),H=$=0,v.mode=2;break}if(v.flags=0,v.head&&(v.head.done=!1),!(1&v.wrap)||(((255&$)<<8)+($>>8))%31){E.msg="incorrect header check",v.mode=30;break}if((15&$)!=8){E.msg="unknown compression method",v.mode=30;break}if(H-=4,f=8+(15&($>>>=4)),v.wbits===0)v.wbits=f;else if(f>v.wbits){E.msg="invalid window size",v.mode=30;break}v.dmax=1<<f,E.adler=v.check=1,v.mode=512&$?10:12,H=$=0;break;case 2:for(;H<16;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if(v.flags=$,(255&v.flags)!=8){E.msg="unknown compression method",v.mode=30;break}if(57344&v.flags){E.msg="unknown header flags set",v.mode=30;break}v.head&&(v.head.text=$>>8&1),512&v.flags&&(R[0]=255&$,R[1]=$>>>8&255,v.check=s(v.check,R,2,0)),H=$=0,v.mode=3;case 3:for(;H<32;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}v.head&&(v.head.time=$),512&v.flags&&(R[0]=255&$,R[1]=$>>>8&255,R[2]=$>>>16&255,R[3]=$>>>24&255,v.check=s(v.check,R,4,0)),H=$=0,v.mode=4;case 4:for(;H<16;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}v.head&&(v.head.xflags=255&$,v.head.os=$>>8),512&v.flags&&(R[0]=255&$,R[1]=$>>>8&255,v.check=s(v.check,R,2,0)),H=$=0,v.mode=5;case 5:if(1024&v.flags){for(;H<16;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}v.length=$,v.head&&(v.head.extra_len=$),512&v.flags&&(R[0]=255&$,R[1]=$>>>8&255,v.check=s(v.check,R,2,0)),H=$=0}else v.head&&(v.head.extra=null);v.mode=6;case 6:if(1024&v.flags&&(J<(ne=v.length)&&(ne=J),ne&&(v.head&&(f=v.head.extra_len-v.length,v.head.extra||(v.head.extra=new Array(v.head.extra_len)),i.arraySet(v.head.extra,W,Y,ne,f)),512&v.flags&&(v.check=s(v.check,W,ne,Y)),J-=ne,Y+=ne,v.length-=ne),v.length))break e;v.length=0,v.mode=7;case 7:if(2048&v.flags){if(J===0)break e;for(ne=0;f=W[Y+ne++],v.head&&f&&v.length<65536&&(v.head.name+=String.fromCharCode(f)),f&&ne<J;);if(512&v.flags&&(v.check=s(v.check,W,ne,Y)),J-=ne,Y+=ne,f)break e}else v.head&&(v.head.name=null);v.length=0,v.mode=8;case 8:if(4096&v.flags){if(J===0)break e;for(ne=0;f=W[Y+ne++],v.head&&f&&v.length<65536&&(v.head.comment+=String.fromCharCode(f)),f&&ne<J;);if(512&v.flags&&(v.check=s(v.check,W,ne,Y)),J-=ne,Y+=ne,f)break e}else v.head&&(v.head.comment=null);v.mode=9;case 9:if(512&v.flags){for(;H<16;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if($!==(65535&v.check)){E.msg="header crc mismatch",v.mode=30;break}H=$=0}v.head&&(v.head.hcrc=v.flags>>9&1,v.head.done=!0),E.adler=v.check=0,v.mode=12;break;case 10:for(;H<32;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}E.adler=v.check=C($),H=$=0,v.mode=11;case 11:if(v.havedict===0)return E.next_out=re,E.avail_out=ue,E.next_in=Y,E.avail_in=J,v.hold=$,v.bits=H,2;E.adler=v.check=1,v.mode=12;case 12:if(B===5||B===6)break e;case 13:if(v.last){$>>>=7&H,H-=7&H,v.mode=27;break}for(;H<3;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}switch(v.last=1&$,H-=1,3&($>>>=1)){case 0:v.mode=14;break;case 1:if(j(v),v.mode=20,B!==6)break;$>>>=2,H-=2;break e;case 2:v.mode=17;break;case 3:E.msg="invalid block type",v.mode=30}$>>>=2,H-=2;break;case 14:for($>>>=7&H,H-=7&H;H<32;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if((65535&$)!=($>>>16^65535)){E.msg="invalid stored block lengths",v.mode=30;break}if(v.length=65535&$,H=$=0,v.mode=15,B===6)break e;case 15:v.mode=16;case 16:if(ne=v.length){if(J<ne&&(ne=J),ue<ne&&(ne=ue),ne===0)break e;i.arraySet(ae,W,Y,ne,re),J-=ne,Y+=ne,ue-=ne,re+=ne,v.length-=ne;break}v.mode=12;break;case 17:for(;H<14;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if(v.nlen=257+(31&$),$>>>=5,H-=5,v.ndist=1+(31&$),$>>>=5,H-=5,v.ncode=4+(15&$),$>>>=4,H-=4,286<v.nlen||30<v.ndist){E.msg="too many length or distance symbols",v.mode=30;break}v.have=0,v.mode=18;case 18:for(;v.have<v.ncode;){for(;H<3;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}v.lens[k[v.have++]]=7&$,$>>>=3,H-=3}for(;v.have<19;)v.lens[k[v.have++]]=0;if(v.lencode=v.lendyn,v.lenbits=7,I={bits:v.lenbits},O=c(0,v.lens,0,19,v.lencode,0,v.work,I),v.lenbits=I.bits,O){E.msg="invalid code lengths set",v.mode=30;break}v.have=0,v.mode=19;case 19:for(;v.have<v.nlen+v.ndist;){for(;K=(_=v.lencode[$&(1<<v.lenbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if(ie<16)$>>>=Q,H-=Q,v.lens[v.have++]=ie;else{if(ie===16){for(x=Q+2;H<x;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if($>>>=Q,H-=Q,v.have===0){E.msg="invalid bit length repeat",v.mode=30;break}f=v.lens[v.have-1],ne=3+(3&$),$>>>=2,H-=2}else if(ie===17){for(x=Q+3;H<x;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}H-=Q,f=0,ne=3+(7&($>>>=Q)),$>>>=3,H-=3}else{for(x=Q+7;H<x;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}H-=Q,f=0,ne=11+(127&($>>>=Q)),$>>>=7,H-=7}if(v.have+ne>v.nlen+v.ndist){E.msg="invalid bit length repeat",v.mode=30;break}for(;ne--;)v.lens[v.have++]=f}}if(v.mode===30)break;if(v.lens[256]===0){E.msg="invalid code -- missing end-of-block",v.mode=30;break}if(v.lenbits=9,I={bits:v.lenbits},O=c(d,v.lens,0,v.nlen,v.lencode,0,v.work,I),v.lenbits=I.bits,O){E.msg="invalid literal/lengths set",v.mode=30;break}if(v.distbits=6,v.distcode=v.distdyn,I={bits:v.distbits},O=c(u,v.lens,v.nlen,v.ndist,v.distcode,0,v.work,I),v.distbits=I.bits,O){E.msg="invalid distances set",v.mode=30;break}if(v.mode=20,B===6)break e;case 20:v.mode=21;case 21:if(6<=J&&258<=ue){E.next_out=re,E.avail_out=ue,E.next_in=Y,E.avail_in=J,v.hold=$,v.bits=H,l(E,oe),re=E.next_out,ae=E.output,ue=E.avail_out,Y=E.next_in,W=E.input,J=E.avail_in,$=v.hold,H=v.bits,v.mode===12&&(v.back=-1);break}for(v.back=0;K=(_=v.lencode[$&(1<<v.lenbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if(K&&(240&K)==0){for(pe=Q,T=K,w=ie;K=(_=v.lencode[w+(($&(1<<pe+T)-1)>>pe)])>>>16&255,ie=65535&_,!(pe+(Q=_>>>24)<=H);){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}$>>>=pe,H-=pe,v.back+=pe}if($>>>=Q,H-=Q,v.back+=Q,v.length=ie,K===0){v.mode=26;break}if(32&K){v.back=-1,v.mode=12;break}if(64&K){E.msg="invalid literal/length code",v.mode=30;break}v.extra=15&K,v.mode=22;case 22:if(v.extra){for(x=v.extra;H<x;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}v.length+=$&(1<<v.extra)-1,$>>>=v.extra,H-=v.extra,v.back+=v.extra}v.was=v.length,v.mode=23;case 23:for(;K=(_=v.distcode[$&(1<<v.distbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if((240&K)==0){for(pe=Q,T=K,w=ie;K=(_=v.distcode[w+(($&(1<<pe+T)-1)>>pe)])>>>16&255,ie=65535&_,!(pe+(Q=_>>>24)<=H);){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}$>>>=pe,H-=pe,v.back+=pe}if($>>>=Q,H-=Q,v.back+=Q,64&K){E.msg="invalid distance code",v.mode=30;break}v.offset=ie,v.extra=15&K,v.mode=24;case 24:if(v.extra){for(x=v.extra;H<x;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}v.offset+=$&(1<<v.extra)-1,$>>>=v.extra,H-=v.extra,v.back+=v.extra}if(v.offset>v.dmax){E.msg="invalid distance too far back",v.mode=30;break}v.mode=25;case 25:if(ue===0)break e;if(ne=oe-ue,v.offset>ne){if((ne=v.offset-ne)>v.whave&&v.sane){E.msg="invalid distance too far back",v.mode=30;break}be=ne>v.wnext?(ne-=v.wnext,v.wsize-ne):v.wnext-ne,ne>v.length&&(ne=v.length),G=v.window}else G=ae,be=re-v.offset,ne=v.length;for(ue<ne&&(ne=ue),ue-=ne,v.length-=ne;ae[re++]=G[be++],--ne;);v.length===0&&(v.mode=21);break;case 26:if(ue===0)break e;ae[re++]=v.length,ue--,v.mode=21;break;case 27:if(v.wrap){for(;H<32;){if(J===0)break e;J--,$|=W[Y++]<<H,H+=8}if(oe-=ue,E.total_out+=oe,v.total+=oe,oe&&(E.adler=v.check=v.flags?s(v.check,ae,oe,re-oe):a(v.check,ae,oe,re-oe)),oe=ue,(v.flags?$:C($))!==v.check){E.msg="incorrect data check",v.mode=30;break}H=$=0}v.mode=28;case 28:if(v.wrap&&v.flags){for(;H<32;){if(J===0)break e;J--,$+=W[Y++]<<H,H+=8}if($!==(4294967295&v.total)){E.msg="incorrect length check",v.mode=30;break}H=$=0}v.mode=29;case 29:O=1;break e;case 30:O=-3;break e;case 31:return-4;case 32:default:return p}return E.next_out=re,E.avail_out=ue,E.next_in=Y,E.avail_in=J,v.hold=$,v.bits=H,(v.wsize||oe!==E.avail_out&&v.mode<30&&(v.mode<27||B!==4))&&X(E,E.output,E.next_out,oe-E.avail_out)?(v.mode=31,-4):(fe-=E.avail_in,oe-=E.avail_out,E.total_in+=fe,E.total_out+=oe,v.total+=oe,v.wrap&&oe&&(E.adler=v.check=v.flags?s(v.check,ae,oe,E.next_out-oe):a(v.check,ae,oe,E.next_out-oe)),E.data_type=v.bits+(v.last?64:0)+(v.mode===12?128:0)+(v.mode===20||v.mode===15?256:0),(fe==0&&oe===0||B===4)&&O===m&&(O=-5),O)},o.inflateEnd=function(E){if(!E||!E.state)return p;var B=E.state;return B.window&&(B.window=null),E.state=null,m},o.inflateGetHeader=function(E,B){var v;return E&&E.state?(2&(v=E.state).wrap)==0?p:((v.head=B).done=!1,m):p},o.inflateSetDictionary=function(E,B){var v,W=B.length;return E&&E.state?(v=E.state).wrap!==0&&v.mode!==11?p:v.mode===11&&a(1,B,W,0)!==v.check?-3:X(E,B,W,W)?(v.mode=31,-4):(v.havedict=1,m):p},o.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(t,r,o){var i=t("../utils/common"),a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],s=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],l=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],c=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];r.exports=function(d,u,m,p,g,h,S,C){var b,y,A,P,N,F,U,D,j,X=C.bits,E=0,B=0,v=0,W=0,ae=0,Y=0,re=0,J=0,ue=0,$=0,H=null,fe=0,oe=new i.Buf16(16),ne=new i.Buf16(16),be=null,G=0;for(E=0;E<=15;E++)oe[E]=0;for(B=0;B<p;B++)oe[u[m+B]]++;for(ae=X,W=15;1<=W&&oe[W]===0;W--);if(W<ae&&(ae=W),W===0)return g[h++]=20971520,g[h++]=20971520,C.bits=1,0;for(v=1;v<W&&oe[v]===0;v++);for(ae<v&&(ae=v),E=J=1;E<=15;E++)if(J<<=1,(J-=oe[E])<0)return-1;if(0<J&&(d===0||W!==1))return-1;for(ne[1]=0,E=1;E<15;E++)ne[E+1]=ne[E]+oe[E];for(B=0;B<p;B++)u[m+B]!==0&&(S[ne[u[m+B]]++]=B);if(F=d===0?(H=be=S,19):d===1?(H=a,fe-=257,be=s,G-=257,256):(H=l,be=c,-1),E=v,N=h,re=B=$=0,A=-1,P=(ue=1<<(Y=ae))-1,d===1&&852<ue||d===2&&592<ue)return 1;for(;;){for(U=E-re,j=S[B]<F?(D=0,S[B]):S[B]>F?(D=be[G+S[B]],H[fe+S[B]]):(D=96,0),b=1<<E-re,v=y=1<<Y;g[N+($>>re)+(y-=b)]=U<<24|D<<16|j|0,y!==0;);for(b=1<<E-1;$&b;)b>>=1;if(b!==0?($&=b-1,$+=b):$=0,B++,--oe[E]==0){if(E===W)break;E=u[m+S[B]]}if(ae<E&&($&P)!==A){for(re===0&&(re=ae),N+=v,J=1<<(Y=E-re);Y+re<W&&!((J-=oe[Y+re])<=0);)Y++,J<<=1;if(ue+=1<<Y,d===1&&852<ue||d===2&&592<ue)return 1;g[A=$&P]=ae<<24|Y<<16|N-h|0}}return $!==0&&(g[N+$]=E-re<<24|64<<16|0),C.bits=ae,0}},{"../utils/common":41}],51:[function(t,r,o){r.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(t,r,o){var i=t("../utils/common"),a=0,s=1;function l(_){for(var R=_.length;0<=--R;)_[R]=0}var c=0,d=29,u=256,m=u+1+d,p=30,g=19,h=2*m+1,S=15,C=16,b=7,y=256,A=16,P=17,N=18,F=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],U=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],D=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],j=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],X=new Array(2*(m+2));l(X);var E=new Array(2*p);l(E);var B=new Array(512);l(B);var v=new Array(256);l(v);var W=new Array(d);l(W);var ae,Y,re,J=new Array(p);function ue(_,R,k,L,M){this.static_tree=_,this.extra_bits=R,this.extra_base=k,this.elems=L,this.max_length=M,this.has_stree=_&&_.length}function $(_,R){this.dyn_tree=_,this.max_code=0,this.stat_desc=R}function H(_){return _<256?B[_]:B[256+(_>>>7)]}function fe(_,R){_.pending_buf[_.pending++]=255&R,_.pending_buf[_.pending++]=R>>>8&255}function oe(_,R,k){_.bi_valid>C-k?(_.bi_buf|=R<<_.bi_valid&65535,fe(_,_.bi_buf),_.bi_buf=R>>C-_.bi_valid,_.bi_valid+=k-C):(_.bi_buf|=R<<_.bi_valid&65535,_.bi_valid+=k)}function ne(_,R,k){oe(_,k[2*R],k[2*R+1])}function be(_,R){for(var k=0;k|=1&_,_>>>=1,k<<=1,0<--R;);return k>>>1}function G(_,R,k){var L,M,z=new Array(S+1),q=0;for(L=1;L<=S;L++)z[L]=q=q+k[L-1]<<1;for(M=0;M<=R;M++){var V=_[2*M+1];V!==0&&(_[2*M]=be(z[V]++,V))}}function Q(_){var R;for(R=0;R<m;R++)_.dyn_ltree[2*R]=0;for(R=0;R<p;R++)_.dyn_dtree[2*R]=0;for(R=0;R<g;R++)_.bl_tree[2*R]=0;_.dyn_ltree[2*y]=1,_.opt_len=_.static_len=0,_.last_lit=_.matches=0}function K(_){8<_.bi_valid?fe(_,_.bi_buf):0<_.bi_valid&&(_.pending_buf[_.pending++]=_.bi_buf),_.bi_buf=0,_.bi_valid=0}function ie(_,R,k,L){var M=2*R,z=2*k;return _[M]<_[z]||_[M]===_[z]&&L[R]<=L[k]}function pe(_,R,k){for(var L=_.heap[k],M=k<<1;M<=_.heap_len&&(M<_.heap_len&&ie(R,_.heap[M+1],_.heap[M],_.depth)&&M++,!ie(R,L,_.heap[M],_.depth));)_.heap[k]=_.heap[M],k=M,M<<=1;_.heap[k]=L}function T(_,R,k){var L,M,z,q,V=0;if(_.last_lit!==0)for(;L=_.pending_buf[_.d_buf+2*V]<<8|_.pending_buf[_.d_buf+2*V+1],M=_.pending_buf[_.l_buf+V],V++,L===0?ne(_,M,R):(ne(_,(z=v[M])+u+1,R),(q=F[z])!==0&&oe(_,M-=W[z],q),ne(_,z=H(--L),k),(q=U[z])!==0&&oe(_,L-=J[z],q)),V<_.last_lit;);ne(_,y,R)}function w(_,R){var k,L,M,z=R.dyn_tree,q=R.stat_desc.static_tree,V=R.stat_desc.has_stree,ee=R.stat_desc.elems,he=-1;for(_.heap_len=0,_.heap_max=h,k=0;k<ee;k++)z[2*k]!==0?(_.heap[++_.heap_len]=he=k,_.depth[k]=0):z[2*k+1]=0;for(;_.heap_len<2;)z[2*(M=_.heap[++_.heap_len]=he<2?++he:0)]=1,_.depth[M]=0,_.opt_len--,V&&(_.static_len-=q[2*M+1]);for(R.max_code=he,k=_.heap_len>>1;1<=k;k--)pe(_,z,k);for(M=ee;k=_.heap[1],_.heap[1]=_.heap[_.heap_len--],pe(_,z,1),L=_.heap[1],_.heap[--_.heap_max]=k,_.heap[--_.heap_max]=L,z[2*M]=z[2*k]+z[2*L],_.depth[M]=(_.depth[k]>=_.depth[L]?_.depth[k]:_.depth[L])+1,z[2*k+1]=z[2*L+1]=M,_.heap[1]=M++,pe(_,z,1),2<=_.heap_len;);_.heap[--_.heap_max]=_.heap[1],(function(ce,Te){var Ue,He,rn,Re,ut,Xe,$e=Te.dyn_tree,rr=Te.max_code,Gr=Te.stat_desc.static_tree,ou=Te.stat_desc.has_stree,iu=Te.stat_desc.extra_bits,_a=Te.stat_desc.extra_base,or=Te.stat_desc.max_length,Yr=0;for(Re=0;Re<=S;Re++)ce.bl_count[Re]=0;for($e[2*ce.heap[ce.heap_max]+1]=0,Ue=ce.heap_max+1;Ue<h;Ue++)or<(Re=$e[2*$e[2*(He=ce.heap[Ue])+1]+1]+1)&&(Re=or,Yr++),$e[2*He+1]=Re,rr<He||(ce.bl_count[Re]++,ut=0,_a<=He&&(ut=iu[He-_a]),Xe=$e[2*He],ce.opt_len+=Xe*(Re+ut),ou&&(ce.static_len+=Xe*(Gr[2*He+1]+ut)));if(Yr!==0){do{for(Re=or-1;ce.bl_count[Re]===0;)Re--;ce.bl_count[Re]--,ce.bl_count[Re+1]+=2,ce.bl_count[or]--,Yr-=2}while(0<Yr);for(Re=or;Re!==0;Re--)for(He=ce.bl_count[Re];He!==0;)rr<(rn=ce.heap[--Ue])||($e[2*rn+1]!==Re&&(ce.opt_len+=(Re-$e[2*rn+1])*$e[2*rn],$e[2*rn+1]=Re),He--)}})(_,R),G(z,he,_.bl_count)}function f(_,R,k){var L,M,z=-1,q=R[1],V=0,ee=7,he=4;for(q===0&&(ee=138,he=3),R[2*(k+1)+1]=65535,L=0;L<=k;L++)M=q,q=R[2*(L+1)+1],++V<ee&&M===q||(V<he?_.bl_tree[2*M]+=V:M!==0?(M!==z&&_.bl_tree[2*M]++,_.bl_tree[2*A]++):V<=10?_.bl_tree[2*P]++:_.bl_tree[2*N]++,z=M,he=(V=0)===q?(ee=138,3):M===q?(ee=6,3):(ee=7,4))}function O(_,R,k){var L,M,z=-1,q=R[1],V=0,ee=7,he=4;for(q===0&&(ee=138,he=3),L=0;L<=k;L++)if(M=q,q=R[2*(L+1)+1],!(++V<ee&&M===q)){if(V<he)for(;ne(_,M,_.bl_tree),--V!=0;);else M!==0?(M!==z&&(ne(_,M,_.bl_tree),V--),ne(_,A,_.bl_tree),oe(_,V-3,2)):V<=10?(ne(_,P,_.bl_tree),oe(_,V-3,3)):(ne(_,N,_.bl_tree),oe(_,V-11,7));z=M,he=(V=0)===q?(ee=138,3):M===q?(ee=6,3):(ee=7,4)}}l(J);var I=!1;function x(_,R,k,L){oe(_,(c<<1)+(L?1:0),3),(function(M,z,q,V){K(M),fe(M,q),fe(M,~q),i.arraySet(M.pending_buf,M.window,z,q,M.pending),M.pending+=q})(_,R,k)}o._tr_init=function(_){I||((function(){var R,k,L,M,z,q=new Array(S+1);for(M=L=0;M<d-1;M++)for(W[M]=L,R=0;R<1<<F[M];R++)v[L++]=M;for(v[L-1]=M,M=z=0;M<16;M++)for(J[M]=z,R=0;R<1<<U[M];R++)B[z++]=M;for(z>>=7;M<p;M++)for(J[M]=z<<7,R=0;R<1<<U[M]-7;R++)B[256+z++]=M;for(k=0;k<=S;k++)q[k]=0;for(R=0;R<=143;)X[2*R+1]=8,R++,q[8]++;for(;R<=255;)X[2*R+1]=9,R++,q[9]++;for(;R<=279;)X[2*R+1]=7,R++,q[7]++;for(;R<=287;)X[2*R+1]=8,R++,q[8]++;for(G(X,m+1,q),R=0;R<p;R++)E[2*R+1]=5,E[2*R]=be(R,5);ae=new ue(X,F,u+1,m,S),Y=new ue(E,U,0,p,S),re=new ue(new Array(0),D,0,g,b)})(),I=!0),_.l_desc=new $(_.dyn_ltree,ae),_.d_desc=new $(_.dyn_dtree,Y),_.bl_desc=new $(_.bl_tree,re),_.bi_buf=0,_.bi_valid=0,Q(_)},o._tr_stored_block=x,o._tr_flush_block=function(_,R,k,L){var M,z,q=0;0<_.level?(_.strm.data_type===2&&(_.strm.data_type=(function(V){var ee,he=4093624447;for(ee=0;ee<=31;ee++,he>>>=1)if(1&he&&V.dyn_ltree[2*ee]!==0)return a;if(V.dyn_ltree[18]!==0||V.dyn_ltree[20]!==0||V.dyn_ltree[26]!==0)return s;for(ee=32;ee<u;ee++)if(V.dyn_ltree[2*ee]!==0)return s;return a})(_)),w(_,_.l_desc),w(_,_.d_desc),q=(function(V){var ee;for(f(V,V.dyn_ltree,V.l_desc.max_code),f(V,V.dyn_dtree,V.d_desc.max_code),w(V,V.bl_desc),ee=g-1;3<=ee&&V.bl_tree[2*j[ee]+1]===0;ee--);return V.opt_len+=3*(ee+1)+5+5+4,ee})(_),M=_.opt_len+3+7>>>3,(z=_.static_len+3+7>>>3)<=M&&(M=z)):M=z=k+5,k+4<=M&&R!==-1?x(_,R,k,L):_.strategy===4||z===M?(oe(_,2+(L?1:0),3),T(_,X,E)):(oe(_,4+(L?1:0),3),(function(V,ee,he,ce){var Te;for(oe(V,ee-257,5),oe(V,he-1,5),oe(V,ce-4,4),Te=0;Te<ce;Te++)oe(V,V.bl_tree[2*j[Te]+1],3);O(V,V.dyn_ltree,ee-1),O(V,V.dyn_dtree,he-1)})(_,_.l_desc.max_code+1,_.d_desc.max_code+1,q+1),T(_,_.dyn_ltree,_.dyn_dtree)),Q(_),L&&K(_)},o._tr_tally=function(_,R,k){return _.pending_buf[_.d_buf+2*_.last_lit]=R>>>8&255,_.pending_buf[_.d_buf+2*_.last_lit+1]=255&R,_.pending_buf[_.l_buf+_.last_lit]=255&k,_.last_lit++,R===0?_.dyn_ltree[2*k]++:(_.matches++,R--,_.dyn_ltree[2*(v[k]+u+1)]++,_.dyn_dtree[2*H(R)]++),_.last_lit===_.lit_bufsize-1},o._tr_align=function(_){oe(_,2,3),ne(_,y,X),(function(R){R.bi_valid===16?(fe(R,R.bi_buf),R.bi_buf=0,R.bi_valid=0):8<=R.bi_valid&&(R.pending_buf[R.pending++]=255&R.bi_buf,R.bi_buf>>=8,R.bi_valid-=8)})(_)}},{"../utils/common":41}],53:[function(t,r,o){r.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(t,r,o){(function(i){(function(a,s){if(!a.setImmediate){var l,c,d,u,m=1,p={},g=!1,h=a.document,S=Object.getPrototypeOf&&Object.getPrototypeOf(a);S=S&&S.setTimeout?S:a,l={}.toString.call(a.process)==="[object process]"?function(A){process.nextTick(function(){b(A)})}:(function(){if(a.postMessage&&!a.importScripts){var A=!0,P=a.onmessage;return a.onmessage=function(){A=!1},a.postMessage("","*"),a.onmessage=P,A}})()?(u="setImmediate$"+Math.random()+"$",a.addEventListener?a.addEventListener("message",y,!1):a.attachEvent("onmessage",y),function(A){a.postMessage(u+A,"*")}):a.MessageChannel?((d=new MessageChannel).port1.onmessage=function(A){b(A.data)},function(A){d.port2.postMessage(A)}):h&&"onreadystatechange"in h.createElement("script")?(c=h.documentElement,function(A){var P=h.createElement("script");P.onreadystatechange=function(){b(A),P.onreadystatechange=null,c.removeChild(P),P=null},c.appendChild(P)}):function(A){setTimeout(b,0,A)},S.setImmediate=function(A){typeof A!="function"&&(A=new Function(""+A));for(var P=new Array(arguments.length-1),N=0;N<P.length;N++)P[N]=arguments[N+1];var F={callback:A,args:P};return p[m]=F,l(m),m++},S.clearImmediate=C}function C(A){delete p[A]}function b(A){if(g)setTimeout(b,0,A);else{var P=p[A];if(P){g=!0;try{(function(N){var F=N.callback,U=N.args;switch(U.length){case 0:F();break;case 1:F(U[0]);break;case 2:F(U[0],U[1]);break;case 3:F(U[0],U[1],U[2]);break;default:F.apply(s,U)}})(P)}finally{C(A),g=!1}}}}function y(A){A.source===a&&typeof A.data=="string"&&A.data.indexOf(u)===0&&b(+A.data.slice(u.length))}})(typeof self>"u"?i===void 0?this:i:self)}).call(this,typeof it<"u"?it:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(ui)),ui.exports}var kb=Lb();const Fb=Mb(kb);var so={exports:{}},Bb=so.exports,Zs;function Hb(){return Zs||(Zs=1,(function(e,n){(function(t,r){r()})(Bb,function(){function t(c,d){return typeof d>"u"?d={autoBom:!1}:typeof d!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),d={autoBom:!d}),d.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(c.type)?new Blob(["\uFEFF",c],{type:c.type}):c}function r(c,d,u){var m=new XMLHttpRequest;m.open("GET",c),m.responseType="blob",m.onload=function(){l(m.response,d,u)},m.onerror=function(){console.error("could not download file")},m.send()}function o(c){var d=new XMLHttpRequest;d.open("HEAD",c,!1);try{d.send()}catch{}return 200<=d.status&&299>=d.status}function i(c){try{c.dispatchEvent(new MouseEvent("click"))}catch{var d=document.createEvent("MouseEvents");d.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),c.dispatchEvent(d)}}var a=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof it=="object"&&it.global===it?it:void 0,s=a.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),l=a.saveAs||(typeof window!="object"||window!==a?function(){}:"download"in HTMLAnchorElement.prototype&&!s?function(c,d,u){var m=a.URL||a.webkitURL,p=document.createElement("a");d=d||c.name||"download",p.download=d,p.rel="noopener",typeof c=="string"?(p.href=c,p.origin===location.origin?i(p):o(p.href)?r(c,d,u):i(p,p.target="_blank")):(p.href=m.createObjectURL(c),setTimeout(function(){m.revokeObjectURL(p.href)},4e4),setTimeout(function(){i(p)},0))}:"msSaveOrOpenBlob"in navigator?function(c,d,u){if(d=d||c.name||"download",typeof c!="string")navigator.msSaveOrOpenBlob(t(c,u),d);else if(o(c))r(c,d,u);else{var m=document.createElement("a");m.href=c,m.target="_blank",setTimeout(function(){i(m)})}}:function(c,d,u,m){if(m=m||open("","_blank"),m&&(m.document.title=m.document.body.innerText="downloading..."),typeof c=="string")return r(c,d,u);var p=c.type==="application/octet-stream",g=/constructor/i.test(a.HTMLElement)||a.safari,h=/CriOS\/[\d]+/.test(navigator.userAgent);if((h||p&&g||s)&&typeof FileReader<"u"){var S=new FileReader;S.onloadend=function(){var y=S.result;y=h?y:y.replace(/^data:[^;]*;/,"data:attachment/file;"),m?m.location.href=y:location=y,m=null},S.readAsDataURL(c)}else{var C=a.URL||a.webkitURL,b=C.createObjectURL(c);m?m.location=b:location.href=b,m=null,setTimeout(function(){C.revokeObjectURL(b)},4e4)}});a.saveAs=l.saveAs=l,e.exports=l})})(so)),so.exports}var zb=Hb();const Ub=`# 1. API 協作規則\r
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
`,$b=`# 2. 參數一致性\r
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
`,jb=`# 3. 日期與時間格式\r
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
`,Wb=`# 4. 分頁資料格式\r
\r
分頁功能採用關注點分離設計，分為 usePagination（邏輯層）和 AppPagination（展示層）兩個部分。\r
\r
---\r
\r
## 🤝 前後端協作規範\r
\r
### 📌 Request 參數組成\r
- **固定參數**：pageNo、pageSize（所有分頁 API 都需要）\r
- **業務參數**：typeId、keyword、startDate 等（視 API 功能需求而定，非必要）\r
\r
### 情境 A：只需分頁\r
\`\`\`\r
POST /api/users/list\r
\r
{\r
  "pageNo": 1,\r
  "pageSize": 15\r
}\r
\`\`\`\r
例如：取得所有使用者列表\r
\r
### 情境 B：需查詢條件 + 分頁\r
\`\`\`\r
POST /api/news/query\r
\r
{\r
  "typeId": 4,\r
  "keyword": "測試",\r
  "pageNo": 1,\r
  "pageSize": 15\r
}\r
\`\`\`\r
例如：根據條件搜尋新聞\r
\r
### Request 參數說明\r
\r
| 參數 | 型別 | 必填 | 說明 | 預設值 |\r
|---|---|:---:|---|---|\r
| \`pageNo\` | Integer | ✅ | 頁碼（1-based，第一頁 = 1） | 1 |\r
| \`pageSize\` | Integer | ✅ | 每頁筆數 | 15 |\r
| \`typeId\` | Integer | ❌ | 類別 ID（範例） | - |\r
| \`keyword\` | String | ❌ | 搜尋關鍵字（範例） | - |\r
| \`startDate\` | String | ❌ | 開始日期（範例） | - |\r
\r
### 回應格式\r
\`\`\`json\r
{\r
  "content": [...],\r
  "number": 1,\r
  "size": 15,\r
  "totalPages": 10,\r
  "total": 150,\r
  "offset": 0\r
}\r
\`\`\`\r
\r
### Response 參數說明\r
\r
| 參數 | 型別 | 必填 | 說明 |\r
|---|---|:---:|---|\r
| \`content\` | Array | ✅ | 資料陣列（空時為 []，不可為 null） |\r
| \`number\` | Integer | ✅ | 當前頁碼（**0-based**，Spring Data JPA 原生值，前端 \`extractPaginationContent\` 會自動 +1 轉回 1-based 顯示） |\r
| \`size\` | Integer | ✅ | 每頁筆數（對應 request.pageSize） |\r
| \`totalPages\` | Integer | ✅ | 總頁數 |\r
| \`total\` | Integer/Long | ✅ | 總筆數 |\r
| \`offset\` | Integer/Long | ✅ | 起始索引 = number × size（0-based） |\r
\r
---\r
\r
## 💻 前端實作指引\r
\r
### 📐 架構概述\r
分頁功能採用 **關注點分離（Separation of Concerns）** 設計模式，分為兩個層次：\r
- **usePagination.js**（邏輯層）：管理分頁狀態、處理 API 參數轉換、解析 API 回應\r
- **AppPagination.vue**（展示層）：渲染分頁按鈕、處理使用者點擊、發送 update:page 事件\r
\r
---\r
\r
### 🔧 usePagination Composable\r
\r
**檔案位置：** \`src/composables/usePagination.js\`\r
**功能：** 提供分頁狀態管理和資料處理的可組合函數\r
\r
#### 回傳值\r
\`\`\`javascript\r
{\r
  paginationModel,           // 分頁狀態物件\r
  updatePaginationPage,      // 更新頁碼函數（必須使用此函數處理換頁，才會觸發 API 請求）\r
  mergePaginationParameter,  // 合併分頁參數到 API 請求\r
  extractPaginationContent,  // 從 API 回應中提取分頁資料\r
}\r
\`\`\`\r
\r
#### paginationModel 結構\r
\`\`\`javascript\r
{\r
  page: 1,           // 當前頁碼（起始值：1）\r
  pageSize: 15,      // 每頁筆數（預設：15）\r
  itemCount: 0,      // 總筆數\r
  pageCount: 0,      // 總頁數\r
  prefix: Function,  // 分頁前綴文字生成函數\r
}\r
\`\`\`\r
\r
---\r
\r
### 📋 主要方法\r
\r
#### 1. mergePaginationParameter(parameter)\r
將分頁參數合併到 API 請求參數中。\r
\r
> **內部機制：** \`pageNo\` 來自內部的 \`requestPage\`（而非 \`paginationModel.page\`），只有透過 \`updatePaginationPage\` 才會更新 \`requestPage\`。這確保 \`extractPaginationContent\` 回寫 \`paginationModel.page\` 時不會觸發 computed 重算，避免無限 API 循環。\r
\r
**輸入：**\r
\`\`\`javascript\r
{ keyword: '測試' }\r
\`\`\`\r
\r
**輸出：**\r
\`\`\`javascript\r
{\r
  keyword: '測試',\r
  pageNo: 1,      // 頁碼（從 1 開始）\r
  pageSize: 15    // 每頁筆數\r
}\r
\`\`\`\r
\r
#### 2. extractPaginationContent(response)\r
從 API 回應中提取資料並更新分頁狀態。\r
\r
**支援兩種 API 回應格式：**\r
\r
格式 1（推薦）：使用 page/size\r
\`\`\`javascript\r
{\r
  content: [...],\r
  page: 1,\r
  size: 15,\r
  totalPages: 10,\r
  total: 150,\r
  offset: 0\r
}\r
\`\`\`\r
\r
格式 2：使用 number/pageSize（Spring Data JPA 原生格式，number 為 0-based）\r
\`\`\`javascript\r
{\r
  content: [...],\r
  number: 0,   // 0-based，前端自動 +1 轉為顯示頁碼\r
  pageSize: 15,\r
  totalPages: 10,\r
  total: 150,\r
  offset: 0\r
}\r
\`\`\`\r
\r
> **自動處理：** 提取 content 陣列並更新 paginationModel、為每筆資料附加 $$RowNumber（序號）和 $$RowIndex（索引）\r
\r
---\r
\r
### ⚠️ 換頁必須使用 updatePaginationPage\r
\r
> 🚨 **重要行為規則：所有換頁操作一律使用 updatePaginationPage**\r
> 不能直接賦值 \`paginationModel.page = page\`，這樣**只會更新 UI，不會觸發 API 請求**。\r
\r
#### ❌ 錯誤寫法\r
\`\`\`javascript\r
// 直接賦值 → 只更新 UI，不觸發 API\r
paginationModel.value.page = 2\r
\r
// 事件處理中直接賦值 → 同樣不會觸發 API\r
@update:page="page => (paginationModel.page = page)"\r
\`\`\`\r
\r
#### ✅ 正確寫法\r
\`\`\`javascript\r
// 使用函數 → 同時更新 requestPage 和 UI，觸發 API\r
updatePaginationPage(2)\r
\r
// 事件處理中使用函數\r
@update:page="updatePaginationPage"\r
\`\`\`\r
\r
#### 行為對比\r
\r
| 操作 | 更新 requestPage | 更新 UI (paginationModel.page) | 觸發 API |\r
|---|:---:|:---:|:---:|\r
| \`paginationModel.page = 2\` | ❌ | ✅ | ❌ |\r
| \`updatePaginationPage(2)\` | ✅ | ✅ | ✅ |\r
\r
**為什麼這樣設計？**\r
\r
\`mergePaginationParameter\` 產生 \`pageNo\` 時，讀取的是內部獨立的 \`requestPage\`，**不是** \`paginationModel.page\`。\r
\r
這個設計是為了避免無限循環：\`extractPaginationContent\` 會回寫 \`paginationModel.page\`，如果 \`mergePaginationParameter\` 也讀取它，就會形成 computed → API → 回寫 → computed 的無限循環。透過 \`requestPage\` 將兩者分離，徹底切斷循環。\r
\r
\`\`\`\r
extractPaginationContent 寫入 paginationModel.page\r
  → mergePaginationParameter 的 computed 重算\r
  → 產生新物件觸發 vue-query\r
  → API 請求 → 回應\r
  → extractPaginationContent 又寫入\r
  → 無限循環 ♻️\r
\`\`\`\r
\r
---\r
\r
### 🎨 AppPagination 元件\r
\r
**檔案位置：** \`src/components/AppPagination.vue\`\r
**功能：** 專為無障礙網頁設計的分頁 UI 元件，符合 WCAG 2.1 AA 無障礙標準，主要用於 public 頁面（非登入頁面）以通過無障礙檢測\r
\r
#### Props\r
\r
| Props | 類型 | 必填 | 預設值 | 說明 |\r
|---|---|:---:|---|---|\r
| \`page\` | Number | ✅ | - | 當前頁碼（1-based） |\r
| \`total\` | Number | ✅ | - | 總筆數 |\r
| \`pageSize\` | Number | ❌ | 10 | 每頁筆數 |\r
| \`maxPageButtons\` | Number | ❌ | 7 | 最多顯示幾個頁碼按鈕 |\r
\r
#### Events\r
\r
| Events | 參數 | 說明 |\r
|---|---|---|\r
| \`update:page\` | (page: Number) | 當使用者點擊頁碼時觸發 |\r
\r
#### ✨ 無障礙特性（WCAG 2.1 AA 標準）\r
\r
> **重要提醒：** 本元件專為通過政府網站無障礙檢測而設計，確保視障、肢障等使用者也能順利操作分頁功能。\r
\r
- **ARIA 標籤：** \`aria-label\` 為每個按鈕提供明確說明（如「第 3 頁」、「上一頁」）\r
- **當前頁標示：** \`aria-current="page"\` 告知螢幕閱讀器目前所在頁面\r
- **鍵盤導航：** 完整支援 Tab 鍵切換、Enter/Space 鍵觸發\r
- **視覺對比：** 當前頁高亮、disabled 狀態明確，符合色彩對比度要求\r
- **螢幕閱讀器：** 提供完整的頁碼資訊朗讀（如「共 150 筆資料」）\r
- **焦點管理：** 清晰的焦點框線，易於追蹤當前位置\r
\r
#### ⚠️ 重要觀念：Props ≠ API Request 參數\r
\r
AppPagination 是純 UI 元件，只負責顯示分頁介面，**不負責 API 通訊**。\r
\r
- **元件 Props（page, pageSize）**：只是 Vue 元件內部的命名，用於接收資料來顯示 UI\r
- **API Request 參數**：由 usePagination 的 mergePaginationParameter 產生，實際發送的是 \`pageNo\` 和 \`pageSize\`\r
\r
> **簡單來說：** AppPagination 的 \`:page\` prop 只是傳資料給 UI 元件，與後端 API 參數無關。\r
\r
---\r
\r
### 💡 使用方式\r
\r
#### 方式一：單獨使用 AppPagination\r
\r
適用於自訂列表佈局的情況：\r
\r
\`\`\`vue\r
<template>\r
  <div>\r
    <!-- 自訂的列表 -->\r
    <div v-for="item in dataList" :key="item.id">\r
      {{ item.title }}\r
    </div>\r
\r
    <!-- 分頁元件 -->\r
    <app-pagination\r
      :page="paginationModel.page"\r
      :total="paginationModel.itemCount"\r
      :page-size="paginationModel.pageSize"\r
      @update:page="updatePaginationPage"\r
    />\r
  </div>\r
</template>\r
\r
<script setup>\r
import { useGetDataList } from '@/api/example'\r
\r
const { paginationModel, updatePaginationPage, mergePaginationParameter, extractPaginationContent } = usePagination()\r
\r
const queryParams = computed(() => mergePaginationParameter({}))\r
const { data: apiResponse } = useGetDataList(queryParams)\r
const dataList = computed(() => extractPaginationContent(apiResponse.value))\r
<\/script>\r
\`\`\`\r
\r
#### 方式二：搭配 AppTable 使用 ✅ 推薦\r
\r
適用於需要表格展示的情況，分頁會自動整合在表格下方：\r
\r
\`\`\`vue\r
<template>\r
  <app-table\r
    striped\r
    single-line\r
    accessible\r
    :pagination="paginationModel"\r
    @update:page="updatePaginationPage"\r
  >\r
    <tbody>\r
      <tr v-for="item in dataList" :key="item.id">\r
        <td>{{ item.title }}</td>\r
        <td>{{ item.date }}</td>\r
      </tr>\r
    </tbody>\r
  </app-table>\r
</template>\r
\r
<script setup>\r
import { useGetDataList } from '@/api/example'\r
\r
const { paginationModel, updatePaginationPage, mergePaginationParameter, extractPaginationContent } = usePagination()\r
\r
const queryParams = computed(() => mergePaginationParameter({}))\r
const { data: apiResponse } = useGetDataList(queryParams)\r
const dataList = computed(() => extractPaginationContent(apiResponse.value))\r
<\/script>\r
\`\`\`\r
\r
> ⚠️ **AppTable 重點說明：**\r
> - 必須加上 \`accessible\` prop（public 頁面使用無障礙版本）\r
> - 傳入 \`:pagination="paginationModel"\`（將整個分頁狀態傳入）\r
> - 監聽 \`@update:page\` 事件並呼叫 \`updatePaginationPage\`\r
> - **必須使用 \`updatePaginationPage\` 處理換頁事件，直接修改 \`paginationModel.page\` 不會觸發 API 請求！**\r
\r
---\r
\r
### 📝 完整範例\r
\r
#### 搭配搜尋功能（AppTable）\r
\r
\`\`\`vue\r
<template>\r
  <div>\r
    <!-- 搜尋表單 -->\r
    <div class="mb-4">\r
      <input v-model="searchModel.keyword" placeholder="請輸入關鍵字" />\r
      <button @click="handleSearch">搜尋</button>\r
      <button @click="handleReset">清除</button>\r
    </div>\r
\r
    <!-- 表格 + 分頁 -->\r
    <app-table\r
      striped\r
      single-line\r
      accessible\r
      :pagination="paginationModel"\r
      @update:page="updatePaginationPage"\r
    >\r
      <tbody>\r
        <tr v-for="item in dataList" :key="item.id">\r
          <td>{{ item.title }}</td>\r
          <td>{{ item.date }}</td>\r
        </tr>\r
      </tbody>\r
    </app-table>\r
  </div>\r
</template>\r
\r
<script setup>\r
import { cloneDeep } from 'lodash-es'\r
import { useGetNewsList } from '@/api/news'\r
\r
// 搜尋條件\r
const searchModel = ref({\r
  keyword: '',\r
})\r
\r
// 實際送出的查詢參數\r
const queryParams = ref({})\r
\r
// 分頁管理\r
const { paginationModel, updatePaginationPage, mergePaginationParameter, extractPaginationContent } = usePagination()\r
\r
// 合併分頁參數\r
const apiParams = computed(() => mergePaginationParameter(queryParams.value))\r
\r
// 呼叫 API\r
const { data: apiResponse } = useGetNewsList(apiParams)\r
\r
// 提取資料\r
const dataList = computed(() => extractPaginationContent(apiResponse.value))\r
\r
// 執行搜尋\r
const handleSearch = () => {\r
  queryParams.value = cloneDeep(searchModel.value)\r
}\r
\r
// 清除條件\r
const handleReset = () => {\r
  searchModel.value = { keyword: '' }\r
  queryParams.value = {}\r
}\r
<\/script>\r
\`\`\`\r
\r
#### 自訂每頁筆數\r
\r
\`\`\`vue\r
<script setup>\r
// 初始化時設定每頁 20 筆\r
const { paginationModel, updatePaginationPage } = usePagination({\r
  pageSize: 20\r
})\r
<\/script>\r
\r
<template>\r
  <app-table\r
    accessible\r
    :pagination="paginationModel"\r
    @update:page="updatePaginationPage"\r
  >\r
    <!-- 表格內容 -->\r
  </app-table>\r
</template>\r
\`\`\`\r
\r
#### 調整最大顯示按鈕數\r
\r
\`\`\`vue\r
<template>\r
  <!-- 最多顯示 5 個頁碼按鈕（預設 7 個） -->\r
  <app-pagination\r
    :page="paginationModel.page"\r
    :total="paginationModel.itemCount"\r
    :page-size="paginationModel.pageSize"\r
    :max-page-buttons="5"\r
    @update:page="updatePaginationPage"\r
  />\r
</template>\r
\r
<!-- 顯示效果：< 1 ... 3 4 5 ... 19 > 共 279 筆資料 -->\r
\`\`\`\r
\r
#### 換頁時捲動到頂部\r
\r
\`\`\`javascript\r
import { useAppScroll } from '@/composables/useAppScroll'\r
\r
const { scrollToTop } = useAppScroll()\r
const { paginationModel } = usePagination()\r
\r
// 監聽 page 變化，換頁時自動捲動到頂部\r
watchEffect(() => {\r
  if (paginationModel.value.page) {\r
    scrollToTop()\r
  }\r
})\r
\`\`\`\r
\r
---\r
\r
### ❓ 常見問題\r
\r
#### Q1: 應該使用哪種方式？\r
- **有表格展示** → 使用方式二（AppTable + pagination prop）✅ 推薦\r
- **自訂列表佈局** → 使用方式一（單獨 AppPagination）\r
\r
#### Q2: 為什麼 AppTable 的分頁點擊沒反應？\r
忘記監聽 \`@update:page\` 事件！必須這樣寫：\r
\r
\`\`\`vue\r
<!-- ❌ 錯誤：沒有監聽事件 -->\r
<app-table :pagination="paginationModel">\r
\r
<!-- ❌ 錯誤：直接修改 paginationModel.page，不會觸發 API 請求 -->\r
<app-table :pagination="paginationModel" @update:page="page => (paginationModel.page = page)">\r
\r
<!-- ✅ 正確：使用 updatePaginationPage -->\r
<app-table\r
  :pagination="paginationModel"\r
  @update:page="updatePaginationPage"\r
>\r
\`\`\`\r
\r
**運作原理：**\r
1. 使用者點擊頁碼按鈕\r
2. AppPagination 元件發出 \`update:page\` 事件\r
3. AppTable 接收到事件後，再次發出 \`update:page\` 事件\r
4. 父元件透過 \`updatePaginationPage\` 同時更新內部 \`requestPage\` 和 \`paginationModel.page\`\r
5. \`requestPage\` 更新後，\`mergePaginationParameter\` 的 computed 重新計算，觸發 API 請求\r
\r
#### Q3: AppTable 的 accessible prop 是什麼？\r
控制使用哪一種分頁元件：\r
- \`accessible\` - 使用 **AppPagination 無障礙版本**（符合 WCAG AA 標準）\r
- 不加或 \`accessible=false\` - 使用 Naive UI 的 n-pagination（無障礙不合規）\r
\r
\`\`\`vue\r
<!-- ✅ Public 頁面（對外服務，必須符合無障礙標準） -->\r
<app-table accessible :pagination="paginationModel">\r
\r
<!-- ❌ Private 頁面（內部管理系統，不需無障礙檢測） -->\r
<app-table :pagination="paginationModel">\r
\`\`\`\r
\r
> 📌 **重要提醒：** 所有 **public 資料夾下的頁面**都必須加上 \`accessible\`，政府網站無障礙檢測會檢查這些頁面。\r
\r
#### Q4: 為什麼要分成兩個部分（usePagination + AppPagination）？\r
遵循 Vue 3 Composition API 的最佳實踐：\r
- **usePagination**：可重複使用的邏輯（純 JavaScript，可用於不同的 UI）\r
- **AppPagination**：可自訂的展示層（Vue 元件，可替換成其他 UI）\r
\r
這樣的設計讓你可以：\r
1. 在不同元件間共用分頁邏輯\r
2. 輕鬆替換 UI 元件而不影響邏輯\r
3. 更容易測試和維護\r
\r
#### Q5: 可以不使用 AppPagination 元件嗎？\r
可以！\`usePagination\` 是獨立的，你可以：\r
1. 使用其他分頁 UI 元件\r
2. 自己手刻分頁 HTML\r
3. 使用第三方套件\r
\r
只要透過 \`updatePaginationPage\` 更新頁碼即可（不能直接修改 \`paginationModel.page\`）。\r
\r
#### Q6: API 回應格式不符合怎麼辦？\r
\r
> ⚠️ **重要：** 後端應該遵循統一的分頁格式規範。如果發現格式不符合，請**優先回報後端團隊修正**，而不是前端自行轉換。\r
\r
正常情況下**不需要特殊處理**，因為：\r
- ✅ **後端應遵循標準格式**：專案後端 API 已統一使用標準分頁格式\r
- ✅ **前端自動適配**：\`extractPaginationContent\` 已支援兩種常見格式\r
\r
格式 1（推薦）：使用 page/size\r
\`\`\`json\r
{\r
  "content": [...],\r
  "page": 1,\r
  "size": 15,\r
  "totalPages": 10,\r
  "total": 150\r
}\r
\`\`\`\r
\r
格式 2：使用 number/pageSize\r
\`\`\`json\r
{\r
  "content": [...],\r
  "number": 1,\r
  "pageSize": 15,\r
  "totalPages": 10,\r
  "total": 150\r
}\r
\`\`\`\r
\r
如果遇到格式不符合的情況：\r
1. **優先做法**：聯繫後端團隊調整 API 回應格式，統一使用標準格式\r
2. **臨時方案**（不推薦，會增加維護成本）：\r
\r
\`\`\`javascript\r
// 臨時方案範例（不推薦）\r
const { data: apiResponse } = useGetDataList(apiParams)\r
\r
const dataList = computed(() => {\r
  if (!apiResponse.value) return []\r
  \r
  // 將非標準格式轉換為標準格式\r
  const standardFormat = {\r
    content: apiResponse.value.items,\r
    page: apiResponse.value.currentPage,\r
    size: apiResponse.value.perPage,\r
    totalPages: apiResponse.value.pages,\r
    total: apiResponse.value.totalItems\r
  }\r
  \r
  return extractPaginationContent(standardFormat)\r
})\r
\`\`\`\r
\r
> 💡 發現格式不符時，請回報給後端團隊統一調整，避免每個頁面都要寫轉換邏輯。\r
\r
#### Q7: 如何在頁碼變更時觸發額外動作？\r
使用 \`watchEffect\` 或 \`watch\`：\r
\r
\`\`\`javascript\r
import { useAppScroll } from '@/composables/useAppScroll'\r
\r
const { scrollToTop } = useAppScroll()\r
\r
watchEffect(() => {\r
  // 當 page 改變時，捲動到頂部\r
  if (paginationModel.value.page) {\r
    scrollToTop()\r
    console.log('切換到第', paginationModel.value.page, '頁')\r
  }\r
})\r
\`\`\`\r
\r
#### Q8: AppTable 沒有 pagination prop 怎麼辦？\r
這種情況表示這個 app-table 只用來展示靜態資料，不需要分頁功能：\r
\r
\`\`\`vue\r
<!-- 靜態表格，只需要 accessible -->\r
<app-table accessible>\r
  <tbody>\r
    <tr>\r
      <td>資料1</td>\r
    </tr>\r
    <tr>\r
      <td>資料2</td>\r
    </tr>\r
  </tbody>\r
</app-table>\r
\`\`\`\r
\r
只有需要分頁功能的表格才需要加上 \`:pagination\` 和 \`@update:page\`。\r
\r
#### Q9: 為什麼不能直接用 paginationModel.page = page 處理換頁？\r
\r
因為 \`mergePaginationParameter\` 內部使用獨立的 \`requestPage\` 來產生 \`pageNo\`，而非讀取 \`paginationModel.page\`。\r
\r
直接修改 \`paginationModel.page\` 只會更新 UI 顯示，**不會觸發 API 請求**。必須透過 \`updatePaginationPage\` 同時更新 \`requestPage\` 和 \`paginationModel.page\`：\r
\r
\`\`\`javascript\r
// ❌ 錯誤：只更新 UI，不觸發 API\r
paginationModel.value.page = 2\r
\r
// ✅ 正確：同時更新 requestPage 和 UI，觸發 API\r
updatePaginationPage(2)\r
\`\`\`\r
\r
**設計原因：**\r
\r
\`extractPaginationContent\` 會從 API 回應中回寫 \`paginationModel.page\`（同步總頁數、總筆數等 UI 狀態）。如果 \`mergePaginationParameter\` 直接讀取 \`paginationModel.page\`，就會形成無限循環：\r
\r
\`\`\`\r
extractPaginationContent 寫入 paginationModel.page\r
  → mergePaginationParameter 的 computed 重算\r
  → 產生新物件觸發 vue-query\r
  → API 請求 → 回應\r
  → extractPaginationContent 又寫入\r
  → 無限循環 ♻️\r
\`\`\`\r
\r
透過 \`requestPage\` 將「API 請求用的頁碼」和「UI 顯示用的頁碼」分離，徹底切斷循環。\r
\r
---\r
\r
## ⚙️ 後端實作指引\r
\r
### 📌 統一規範\r
\r
本專案統一採用以下兩項**強制規定**，其餘 Service / Repository 的實作方式不限制：\r
- **Request：** 含有分頁參數的 Request 物件，一律繼承 \`DefaultPageParams\`\r
- **Response：** 分頁查詢的回應，一律回傳 \`Pagination<T>\`\r
\r
---\r
\r
### 1. 核心類別說明\r
\r
#### Request 端\r
\r
| 類別 | 路徑 | 說明 |\r
|---|---|---|\r
| \`PageParams\` | moi.rdss.platform.paging.PageParams | 分頁參數介面，定義 getPageNo() / getPageSize() |\r
| \`DefaultPageParams\` | moi.rdss.platform.paging.DefaultPageParams | 分頁參數基礎類，預設 pageNo=1、pageSize=10 |\r
\r
#### Response 端\r
\r
| 類別 | 路徑 | 說明 |\r
|---|---|---|\r
| \`Pagination<T>\` | moi.rdss.platform.paging.Pagination | 統一分頁回應物件（自訂），所有分頁 API 均回傳此型別 |\r
\r
#### 工具類（選用）\r
\r
| 類別 | 方法 | 說明 |\r
|---|---|---|\r
| \`RequestUtils\` | getPageRequest(PageParams) | 將 Request 轉為 Spring 的 PageRequest，自動處理頁碼從 1 → 0 的轉換 |\r
\r
---\r
\r
### 2. Request：繼承 DefaultPageParams\r
\r
> ✅ **強制規範：** 需要分頁的 Request 物件，一律繼承 \`DefaultPageParams\`，不可自行重複定義 pageNo / pageSize 欄位。\r
\r
\`\`\`java\r
@Data\r
@SuperBuilder\r
@NoArgsConstructor\r
public class FooListReq extends DefaultPageParams {\r
\r
    @Schema(description = "名稱關鍵字")\r
    private String name;\r
\r
    @Schema(description = "狀態")\r
    private String status;\r
}\r
\`\`\`\r
\r
**DefaultPageParams 已內建以下欄位：**\r
\r
| 欄位 | 預設值 | 說明 |\r
|---|---|---|\r
| \`pageNo\` | 1 | 前端頁碼從 1 開始 |\r
| \`pageSize\` | 10 | 每頁預設 10 筆 |\r
\r
---\r
\r
### 3. Response：回傳 Pagination\\<T\\>\r
\r
> ✅ **強制規範：** 所有分頁查詢的 API 回應，一律包裝為 \`Pagination<T>\`，不可直接回傳 Spring 的 \`Page<T>\` 給前端。\r
\r
**Pagination\\<T\\> JSON 回應格式：**\r
\`\`\`json\r
{\r
  "content": [],\r
  "total": 100,\r
  "size": 10,\r
  "number": 1,\r
  "totalPages": 10,\r
  "numberOfElements": 10,\r
  "first": true,\r
  "last": false,\r
  "offset": 0,\r
  "empty": false,\r
  "extra": {}\r
}\r
\`\`\`\r
\r
| 欄位 | 型別 | 說明 |\r
|---|---|---|\r
| \`content\` | Array | 資料集合 |\r
| \`total\` | Integer | 總筆數 |\r
| \`size\` | Integer | 每頁筆數 |\r
| \`number\` | Integer | 目前頁次（**0-based**，Spring Data JPA 原生值，第 1 頁 = 0） |\r
| \`totalPages\` | Integer | 總頁數 |\r
| \`numberOfElements\` | Integer | 本頁實際筆數 |\r
| \`first\` | Boolean | 是否為第一頁 |\r
| \`last\` | Boolean | 是否為最後一頁 |\r
| \`offset\` | Integer | 分頁位移 |\r
| \`empty\` | Boolean | 是否有資料 |\r
| \`extra\` | Object | 額外附加資料（選用） |\r
\r
---\r
\r
### 4. Service / Repository 實作彈性說明\r
\r
Service 與 Repository 的實作方式依 SQL 複雜程度自行決定，沒有強制標準寫法：\r
\r
| 情境 | Repository 回傳 | Service 最終組裝 |\r
|---|---|---|\r
| 簡單查詢，條件單純 | Spring Data JPA 的 \`Page<Entity>\` | 轉換後包裝成 \`Pagination<T>\` |\r
| 複雜 SQL，需自組查詢 | \`Page<Entity>\` 或 \`List<Entity>\` 皆可 | 轉換後包裝成 \`Pagination<T>\` |\r
\r
> **關鍵原則：** 不論 Service / Repository 內部怎麼實作，最終在 Controller 回傳給前端的格式一律是 \`Pagination<T>\`，確保前端收到的分頁格式固定一致。\r
\r
---\r
\r
### 5. Pagination\\<T\\> 常用建構方式\r
\r
實作時依情境選擇適合的建構子，以下為常見用法供參考：\r
\r
\`\`\`java\r
// 搭配 Spring Data JPA 的 Page<Entity> 使用（最常見）\r
return new Pagination<>(dtos, pageable, page.getTotalElements());\r
\r
// 手動指定分頁資訊（複雜 SQL / Native SQL）\r
return new Pagination<>(dtos, pageNumber, pageSize, total);\r
\r
// 附加額外欄位（如統計數字、摘要）\r
Pagination<FooDto> result = new Pagination<>(dtos, pageable, total);\r
result.addExtra("totalAmount", 99999L);\r
return result;\r
\r
// 從現有 Pagination 轉型\r
return existingPagination.map(entity -> convertToDto(entity));\r
\`\`\`\r
\r
> ⚠️ **注意：**\r
> 1. Spring Data JPA 的頁碼從 0 開始，前端傳入的 pageNo 從 1 開始。可使用 \`RequestUtils.getPageRequest(req)\` 自動轉換，或自行處理 -1 的計算。\r
> 2. \`Pagination<T>\` 的 \`number\` 欄位保持 Spring Data JPA 原生的 **0-based** 值，前端 \`extractPaginationContent\` 會自動 +1 轉為顯示用的 1-based 頁碼，後端**不需要**自行做 +1 轉換。\r
\r
---\r
\r
### 6. 禁止事項（Do NOT）\r
\r
| ❌ 禁止 | ✅ 應改為 |\r
|---|---|\r
| 回傳 Spring 的 \`Page<T>\` 給前端 | 回傳 \`Pagination<T>\` |\r
| Request 物件自行重複定義 pageNo / pageSize 欄位 | 繼承 \`DefaultPageParams\` |\r
\r
---\r
\r
### 7. 快速對照表\r
\r
| 層次 | Request 型別 | Response 型別 | 備註 |\r
|---|---|---|---|\r
| **Controller** | \`XxxReq extends DefaultPageParams\` | \`ResponseEntity<Pagination<XxxDto>>\` | 強制規範 |\r
| **Service** | 由 PG 自行決定 | \`Pagination<XxxDto>\` | 強制規範 |\r
| **Repository** | 由 PG 自行決定 | \`Page<T>\` 或 \`List<T>\` 皆可 | 依 SQL 複雜度決定 |\r
`,Vb=`# 5. API 呼叫方式與 HTTP Method 安全規範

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
`,Gb=`# 6. 文字欄位長度\r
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
`,Yb=`# 7. 上傳格式\r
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
`,qb=`# 8. 下載格式\r
\r
支援回傳檔名或直接二進位串流。\r
\r
---\r
\r
## 回傳格式\r
\r
### Base64\r
**適合小型檔案下載**\r
\r
**優點：**\r
- 可以回傳其他資訊（如成功訊息）\r
\r
**缺點：**\r
- 檔案變大 33%\r
- 記憶體負擔大\r
\r
**回傳範例格式：**\r
\`\`\`json\r
{\r
  "statusCode": "200",\r
  "messageCode": null,\r
  "message": "執行成功",\r
  "data": {\r
    "exportFileData": "77u/LCwsLCzlpKfkuovntIDs...",\r
    "exportFileName": "大書紀資料明細資料表.csv"\r
  }\r
}\r
\`\`\`\r
\r
---\r
\r
### application/octet-stream\r
**適合大型檔案下載（需要額外處理 response header Content-Disposition 來取得檔名）**\r
\r
**優點：**\r
- 效能最佳\r
- 支援大檔案\r
- 下載體驗好\r
\r
**缺點：**\r
- 無法回傳其他訊息\r
\r
---\r
\r
## ODS（ODF）匯出\r
\r
報表需要 ODS 時，後端一律呼叫共用元件 \`ReportResponseEntityUtils.writeOds(fileName, workbook)\`，不要各自去接 LibreOffice。\r
\r
### 產生方式（兩段式）\r
\r
| 順序 | 方式 | 說明 |\r
| --- | --- | --- |\r
| 1 | LibreOffice 轉檔 | 先把 POI Workbook 寫成 xls/xlsx 暫存檔，再交由 LibreOffice 轉 ODS。版面與原 Excel 一致。 |\r
| 2 | 純 Java 產生（fallback） | LibreOffice 未安裝、轉檔失敗或結果為空時自動改走這條路（\`OdsUtils\`），API 不會因此失敗。 |\r
\r
目前伺服器的 LibreOffice 仍有問題，所以實務上大多會落到第 2 條路。\r
\r
### 純 Java 產生的差異（測試重點）\r
\r
| 項目 | 是否保留 |\r
| --- | --- |\r
| 多工作表、工作表名稱 | 保留 |\r
| 儲存格顯示文字（含公式計算後的結果、日期／數值顯示格式） | 保留 |\r
| 字型、顏色、框線等樣式 | 不保留 |\r
| 合併儲存格 | 不保留，合併會被拆成各自獨立的儲存格 |\r
| 第 1 列 | 一律當成標題列輸出 |\r
| 欄寬 | 不保留，由試算表軟體自動調整 |\r
| 圖片、圖表 | 不保留 |\r
\r
> 測 ODS 下載時，順便比對「舊系統既有報表」與「新產出的 ODS」版面是否相同，有落差回報後端。\r
\r
### 需要保留合併儲存格的報表\r
\r
由該報表自行組出 ODS bytes 再回傳，不要走 \`writeOds\`：\r
\r
\`\`\`java\r
byte[] odsBytes = OdsUtils.buildOdsBytesWithMerge(\r
        List.of(new OdsUtils.OdsSheetWithMerge(sheetName, headers, rows)));\r
return ReportResponseEntityUtils.writeOdsBytes(fileName + ".ods", odsBytes);\r
\`\`\`\r
\r
現行採用此做法的報表：PTM070B03、RFM032B24、薪資查詢報表、學生放棄確認表。\r
\r
### 前端取檔\r
\r
- Content-Type：\`application/vnd.oasis.opendocument.spreadsheet\`\r
- 以 octet-stream 串流回傳，檔名放在 \`Content-Disposition\`（經 URLEncoder 編碼，前端需 decode）\r
`,Kb=`# 9. 下拉選單 API\r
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
`,Jb=`\uFEFF# Graph API 寄信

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
`,Qb=`# 頁面權限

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
- 若動到個人授權、FUNC_CODE、頁面名稱或路徑：\`02_verification.sql\` 的設定檔一致性段回 \`PASS\`；\`permission-control\\tools\\setup_consistency_check.sql\` 異動後的落差不比異動前多（第 12 節）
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
7. 異動前、異動後各跑一次 \`RDSS_Task_Tracker\\permission-control\\tools\\setup_consistency_check.sql\`，結果存 \`permission-control\\audits\\<YYYYMMDD>\\\`。異動後的落差不能比異動前多。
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
`,Xb=`\uFEFF# Fortify 掃描規則\r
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
`,Zb=`# 權限模型與最大管理員規範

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
`,ex='# 14. 地端啟動與環境 DB 切換\n\n規範地端(本機)啟動後端 API 時,如何選擇要連接的環境資料庫(SIT / UAT),以及 VS Code Spring Boot Dashboard 的使用限制。\n\n> **2026-12-01 補充：板橋新增四組分期 UAT** 的前端網站、後端 API 與預期 DB 配對，請見開發指南「測試環境」章節。前端網站使用 HTTP 80，後端 API 使用 HTTP 8080、不加 `/api`；不套用資服司 reverse proxy 網址。前端 env 只決定 API，不能切 DB，既有 `local`／`localuat` 亦不會自動改連日期 DB。四份本地 env 不進 Git，建置載入其值後仍使用 `build:uat`，保留板橋 UAT 行為。\n\n---\n\n## 🌐 環境與 DB 實際對應\n\n系統有兩組測試團隊分別在 SIT / UAT 環境測試,**兩環境的 DB 不同、倒入的測試資料也不同**。各環境與 DB 的實際對應:\n\n| 環境 | 後端位置 | Profile | DB(內網位址) | DB(外網位址) |\n|---|---|---|---|---|\n| SIT 測試環境 | 35.194.171.114(前端 `.env.sit` 指向) | `sit` | 10.109.128.3 / `rdss` | 104.199.162.243 / `rdss` |\n| UAT 測試環境 | 34.80.125.220:8080(前端 `.env.uat` 指向) | `uat` | 10.109.128.3 / `rdss_n` | 104.199.162.243 / `rdss_n` |\n| 地端開發 | 本機 :8081 | `local` / `localuat` | ——(連不到) | 104.199.162.243 / `rdss` 或 `rdss_n` |\n\n**`10.109.128.3`(內網)與 `104.199.162.243`(外網)是同一台 DB 主機的兩個 IP**:部署在 GCP 內網的 SIT/UAT 後端走內網位址,地端開發者從外部走外網位址,連到的是同一顆資料庫。因此:\n\n- 地端跑 `local` → 連 `rdss` = **SIT 測試團隊使用的同一顆 DB**\n- 地端跑 `localuat` → 連 `rdss_n` = **UAT 測試團隊使用的同一顆 DB**\n\n> 佐證:兩位址上的資料庫剛好都是 `rdss` + `rdss_n` 一對、四個 profile 設定檔的 DB 帳號與加密密碼字串完全相同、`10.109.128.3` 為私有網段僅內網可達。(此對應為由設定檔推斷,尚未以 SQL 查證主機內網 IP;若發現地端查到的資料與測試團隊回報不一致,先回頭驗證此假設。)\n\n---\n\n## 🗂️ Spring Profile 與資料庫對照\n\n後端(`rdss_backend_api_new`)以 `--spring.profiles.active` 決定連接的 DB,對應設定檔在 `src/main/resources/application-{profile}.yml`:\n\n| Profile | DB 主機 | 資料庫 | 用途 |\n|---|---|---|---|\n| `sit` | 10.109.128.3 | `rdss` | SIT 測試環境 |\n| `uat` | 10.109.128.3 | `rdss_n` | UAT 測試環境 |\n| `local` | 104.199.162.243 | `rdss` | 外網開發機(SIT 資料) |\n| `localuat` | 104.199.162.243 | `rdss_n` | 外網開發機(UAT 資料) |\n| `rdssuat` | 10.193.15.100 | `rdss` | 內網 UAT 主機 |\n| `prod` | 10.193.15.100 | `rdss` | ⛔ 正式環境,**地端禁止使用** |\n\n> ⚠️ `10.109.128.3` 與 `10.193.15.100` 都是**內網主機,地端(外網)連不到**(除非有 VPN)。地端切換 SIT/UAT 資料,實際使用的是外網開發機的兩個 profile:**`local`(SIT 資料,rdss)/ `localuat`(UAT 資料,rdss_n)**。\n>\n> ⚠️ 各 profile 的 `server.port` 不一致(`local` 8081、`localuat` 8080、`sit`/`uat` 80),地端啟動一律另帶 `--server.port=8081` 覆寫,前端地端設定即以 8081 為準。\n\n---\n\n## 🔑 啟動前先備妥金鑰(2026-11-24 起必做)\n\n`application-local.yml`、`application-localuat.yml` 的資料庫密碼、JWT 金鑰、解密金鑰已改由環境變數注入,設定檔內不再有值。**沒有備妥金鑰就啟動,會連不上資料庫或登入失敗。**\n\n| 環境變數 | 用途 |\n|---|---|\n| `JASYPT_ENCRYPTOR_PASSWORD` | 解開設定檔內 `ENC(...)` 加密值 |\n| `SPRING_DATASOURCE_PASSWORD` | 資料庫密碼 |\n| `JWT_SECRET` | 登入 token 簽章金鑰 |\n\n備妥步驟:\n\n1. **向技術負責人索取 `set-secrets-local.bat`。** 金鑰不放版控、不寫進本規範,只能跟技術負責人拿;不要自己猜值,也不要從別的環境複製。\n2. 把檔案放到 `rdss_backend_api_new\\scripts\\set-secrets-local.bat`(同資料夾有 `set-secrets-local.bat.example` 可對照格式)。\n3. 要用 Run and Debug(`F5`)啟動的人,再建立 `rdss_backend_api_new\\.env`,把 bat 裡三個變數抄成 `KEY=VALUE` 格式:**不加 `set`、不加引號**。\n\n   ```text\n   JASYPT_ENCRYPTOR_PASSWORD=<與 bat 相同>\n   SPRING_DATASOURCE_PASSWORD=<與 bat 相同>\n   JWT_SECRET=<與 bat 相同>\n   ```\n\n> ⚠️ `scripts/set-secrets-*.bat` 與 `.env` 都已列入 `.gitignore`,**不得用 `git add -f` 加入版控**,也不要貼到 Jira、Teams 群組或任何文件。\n>\n> ⚠️ `.env` 與 `set-secrets-local.bat` 的值要一致;技術負責人通知換金鑰時兩個檔都要改。\n\n---\n\n## ✅ 地端正確操作順序\n\n0. 先完成上一節「啟動前先備妥金鑰」。\n1. 前端確認 dev mode 的 `VITE_API_BASE_URL_V2` 為 `http://localhost:8081/`:可修改 `rdss_front/.env.dev`;若本機另有 `.env.dev.local`,Vite 會以後者為準,兩者不可互相矛盾。\n2. 以前端 dev mode 啟動(`npm run dev`);前端所有 API 會送到本機後端 8081。\n3. 在後端按 `Ctrl+Shift+D` 開啟 **Run and Debug**,從下拉選單選擇:\n   - `RDSS-SIT資料`:使用 `local` profile,連 `rdss`(SIT 測試資料)。\n   - `RDSS-UAT資料`:使用 `localuat` profile,連 `rdss_n`(UAT 測試資料)。\n4. 按 `F5` 啟動後端。需要切換 DB 時,先停止後端,改選另一組 configuration 後重新按 `F5`;前端仍維持指向 8081,不必跟著切 URL。\n\n> **責任界線:**前端 `.env.dev` 只決定「前端呼叫哪個後端位址」,不決定 DB;後端 `launch.json` 的 `--spring.profiles.active` 才決定連哪個 DB。\n>\n> 後端 `launch.json` 以 `args` 傳入 profile 與 port,以 `envFile` 載入 `rdss_backend_api_new/.env` 的三個金鑰。後端這個 `.env` 與前端的 `rdss_front/.env.dev` 是兩個檔案、用途不同,不要混用。\n\n---\n\n## ⚙️ launch.json 設定方式\n\n設定檔位置:**專案所屬工作區資料夾**的 `.vscode/launch.json`。注意 Dashboard 是以「app 所在的資料夾」往上找最近的 `.vscode/launch.json`——若 `C:\\IISI\\backend_new\\.vscode\\launch.json` 存在,會優先於 `C:\\IISI\\.vscode\\launch.json` 生效,兩份設定內容應保持一致,避免啟動吃錯設定。\n\n**每個環境建立一組具名 configuration**,以 `args` 指定 profile:\n\n> 📎 **可直接取用的範本**:[`assets/launch.json`](assets/launch.json)——已去識別化,檔內附每個參數的中文填寫說明。\n\n### 首次設定步驟(新人第一次會卡在這)\n\n1. 用 VS Code 開啟工作區,按 `Ctrl+Shift+D` 開啟 **Run and Debug** 面板。\n2. 若面板顯示「執行並偵錯」而沒有下拉選單 → 點 **建立 launch.json 檔案** → 選擇 **Java**。\n   VS Code 會在該資料夾建立 `.vscode/launch.json`。\n3. 把 `assets/launch.json` **整份覆蓋**進去,再依檔內【填寫說明】把 `<...>` 換成實際值。\n4. 確認 `projectName` 與本機 Java 專案名稱相符;不確定時看 VS Code Java Projects 面板顯示的名稱。\n5. **兩組都必須有 `envFile`**,指向 `rdss_backend_api_new/.env`(內容見「啟動前先備妥金鑰」)。\n   兩個 profile 的資料庫密碼、JWT 金鑰、解密金鑰都沒有 fallback,少了 `envFile` 會連不上資料庫、登入拿不到有效 token。\n   **不要改 yml 補預設值**:Fortify 要求設定檔不得有明碼金鑰。\n6. `envFile` 指向的檔案不存在時 VS Code 不會報錯,只會讓金鑰變成空值;啟動失敗先確認 `.env` 路徑與內容。\n7. 存檔。Run and Debug 的下拉選單就會出現「RDSS-SIT資料」「RDSS-UAT資料」兩組。\n\n> ⚠️ **只放一份。** 若 `C:\\IISI\\.vscode\\launch.json` 與 `C:\\IISI\\backend_new\\.vscode\\launch.json` 同時存在,\n> 後者優先生效,兩份內容一旦不同步就會「以為在測 UAT、實際連到 SIT」,而且不會有任何錯誤訊息。\n> 建議只保留 `backend_new/.vscode/launch.json`。\n\n\n```jsonc\n{\n    "configurations": [\n        {\n            "type": "java",\n            "name": "RDSS-SIT資料 (local, rdss)",\n            "request": "launch",\n            "cwd": "${workspaceFolder}",\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\n            "projectName": "rdss-backend-api-new",\n            "args": "--spring.profiles.active=local --server.port=8081",\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\n        },\n        {\n            "type": "java",\n            "name": "RDSS-UAT資料 (localuat, rdss_n)",\n            "request": "launch",\n            "cwd": "${workspaceFolder}",\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\n            "projectName": "rdss-backend-api-new",\n            "args": "--spring.profiles.active=localuat --server.port=8081",\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\n        }\n    ]\n}\n```\n\n---\n\n## 🚀 啟動方式(速查表)\n\n| 啟動入口 | 跑哪組設定 | 怎麼換環境 |\n|---|---|---|\n| Spring Boot Dashboard 播放鍵 | **固定第一組** | 只能去 launch.json 調整兩組設定的順序 |\n| Run and Debug(`Ctrl+Shift+D`) | **下拉選單選的那組** | 下拉直接選 → 按綠色播放鍵或 `F5` |\n| `scripts\\start-local.bat`(備用) | 固定 `local`(SIT 資料) | 不能換;要 UAT 資料請用 Run and Debug |\n\n- `start-local.bat` 會先載入同資料夾的 `set-secrets-local.bat` 再啟動;不能下中斷點,日常開發仍以 Run and Debug 為主。\n\n- 綠色播放鍵 = `F5`,同一個動作;下拉選單**只影響下一次按 F5**,不影響 Dashboard 播放鍵。\n- **同時只能跑一個**(8081 只有一個):換環境前先停掉正在跑的,停掉方式隨意——Dashboard 停止鍵 / `Shift+F5` / terminal 內 `Ctrl+C` / 直接關掉該 terminal。\n- 啟動時若出現 `Port 8081 was already in use`,是前一個程序還沒完全釋放 port,等一兩秒再啟動一次。\n- 臨時跑一次另一個環境 → 走 Run and Debug 下拉;接下來一段時間都要測另一個環境 → 改 launch.json 順序讓 Dashboard 播放鍵直接吃它。\n- 無論從哪個入口啟動,執行中的 app 都會出現在 Dashboard,可從 Dashboard 停止。\n\n---\n\n## 🖥️ 前端(rdss_front)地端啟動\n\n- 地端開發用 `--mode dev`,API 位址由 `.env.dev` 的 `VITE_API_BASE_URL_V2=http://localhost:8081/` 指向地端後端(所以後端啟動固定帶 `--server.port=8081`)。\n- 若存在 `.env.dev.local`,Vite 會以該檔覆蓋 `.env.dev`;請同步確認 `VITE_API_BASE_URL_V2` 也指向 8081。`.env.dev.local` 符合現有 `*.local` Git 忽略規則,適合保留本機覆寫值。\n- **Port 衝突**:Vite 預設 5173,若本機還跑著其他專案的 dev server(如 `ai_coding_agent/frontend` 佔住 `127.0.0.1:5173`),瀏覽 `localhost:5173` 會被導到別的專案。此時改用專屬 port 啟動:\n\n  ```powershell\n  npx vite --mode dev --port 5180\n  ```\n\n  之後固定用 `http://localhost:5180` 開 RDSS 前端。`--port` 只是指令參數,**不落任何檔案、不會進版控**。\n  (注意:`npm run dev -- --port 5180` 在 Windows 下參數會被 npm 吃掉而失效,請直接用上面的 `npx vite` 寫法。)\n- Dev server 連續跑太久(1~2 天)可能因 Node heap 耗盡而崩潰(`JavaScript heap out of memory`)。長時間掛著的話,啟動前先設 `$env:NODE_OPTIONS = \'--max-old-space-size=4096\'` 加大記憶體上限;掛掉時重啟即可,不影響程式碼。\n- ⚠️ `.env.dev` 是**被 git 追蹤、僅供 dev／地端測試使用的設定檔**。把 API 位址改成 `localhost:8081` 屬於個人地端暫時修改,**未經團隊確認不得擅自 commit、push 或隨版本上板**;送版前必須以 `git status`／差異內容再次確認排除。若使用被忽略的 `.env.dev.local` 覆寫,仍要避免留下與實際測試目標不符的舊值。\n\n---\n\n## 🚧 Spring Boot Dashboard 的限制(踩雷紀錄)\n\nVS Code 的 Spring Boot Dashboard extension(vscjava.vscode-spring-boot-dashboard)有以下限制,設定時不要踩:\n\n1. **一個專案只會顯示一個節點**,無法像 Eclipse STS 版一樣在專案下列出多組啟動設定讓你選。\n2. 播放鍵啟動時,只會取 launch.json 中**第一個** `mainClass` + `projectName` 相符的設定,後面的永遠不會被用到。\n3. Dashboard 是把設定物件直接丟給 debugger,**不會解析 `${input:xxx}` 輸入變數**——在 `args` 裡用 `${input:}` 做選單,從 Dashboard 啟動時不會跳出選擇視窗,profile 會變成未解析的字面值,等於沒載入任何環境設定(DB 連線不明)。請勿使用這種寫法。\n4. 若相符的設定 `args` 為空(或找不到相符設定),app 會以 `application.yml` 的預設 profile(`local`)啟動,**連到外網開發機 104.199.162.243**,而不是 SIT/UAT。發現連錯 DB 時,先用 `netstat -ano` 對照 app 的 PID 確認實際連線的 DB 主機。\n\n---\n\n## ⛔ 禁止事項\n\n- 地端啟動一律禁用 `prod` / `rdssuat` 等正式、內網主機 profile。\n- 不要為了切環境去改 `application-{profile}.yml` 的 datasource 內容;切環境只透過 launch.json 換 profile。\n- 不要把金鑰寫回 `application-{profile}.yml`,也不要 commit `set-secrets-*.bat`、`.env`;金鑰一律向技術負責人索取。\n',nx=`# 15. Git 上板流程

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

任何拒絕、衝突、驗證失敗或異常差異都必須停止；禁止 force push。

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

- 禁止 \`git push --force\`、\`git push --force-with-lease\` 或其他強制更新。
- 禁止刪除遠端 \`main\`。
- 禁止以 \`reset --hard\`、\`clean\`、rebase、amend 等方式改寫已推送的 \`main\`。
- 禁止在本機 \`main\` 建立個人 commit 或 merge commit。
- 禁止盲目使用 \`git add .\`、\`git add -A\` 或 \`git add -u\`。
- 禁止提交密碼、私鑰、token、\`.env\`、\`.env.*\`、本機設定、\`application-local.yml\`、\`target/\`、\`dist/\` 或 \`node_modules/\`。
- 同步或 push 遭拒時禁止繞過保護。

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

後端至少執行：

\`\`\`powershell
.\\mvnw.cmd compile -DskipTests
\`\`\`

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
`,tx=`# 16. 錯誤代碼與例外日誌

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
`,rx=`# 18. Jira 問題單建單與狀態流程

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
`,ox='# 19. 異動紀錄功能代碼\n\n使用者做了新增、修改、啟用、停用這類操作時，後端會寫一筆異動紀錄（`RDSYS_USER_OP_LOG`）。紀錄上的「功能代碼」「功能名稱」是 PG 寫在程式裡的字，寫法不一致，「系統管理 > 帳號管理 > 異動紀錄查詢」的下拉就會多出一堆列，客戶照舊系統的代碼也查不到紀錄。\n\n---\n\n## 📋 適用範圍\n\n| 對象 | 要做什麼 |\n|---|---|\n| 後端 | 任何寫入 `RDSYS_USER_OP_LOG` 的程式（`LogService.createLog`、`LogUtils.log`、直接組 `RdsysUserOpLog`）都照本章填欄位 |\n| 前端 | 不產生、不寫死功能代碼；異動紀錄查詢的下拉內容由後端從紀錄表取出 |\n\n異動紀錄查詢的「功能代碼」下拉 = 紀錄表裡出現過的「功能代碼＋功能名稱」去重複。程式多寫出一種組合，下拉就多一列。\n\n---\n\n## 🔢 四條規則\n\n### 1. 功能代碼用查到的，不拿手邊的頁面代號來填\n\n| | 寫法 | 例 |\n|---|---|---|\n| ✓ | 依規則 2 查到的功能代碼 | `ADM_0106`、`PTM_0309`、`RFM_0501`（舊系統有記）；`ADM_210B01`（舊系統沒有，權限表的代碼就是這個） |\n| ❌ | 直接拿 controller 的頁面代號／API 代號來填 | `ADM011B01`、`PTM032B01`、`QSP_042B07` |\n| ❌ | 兩種混寫 | `RFM032B01(RFM_0501)` |\n\n判斷對錯看的是「規則 2 查不查得到」，不是長相。頁面代號是新系統 controller 的 URI 前綴，只用在 API 路徑；舊系統留下來的功能代碼多半是 `模組_四碼數字`，新系統才有的功能在權限表的代碼則有 `ADM_210B01`、`PNR_023B01` 這種格式，查到什麼就用什麼。\n\n### 2. 代碼與名稱的來源\n\n依序判斷，逐條成立才往下：\n\n1. 舊系統有記這個功能 → 代碼、名稱、操作行為照舊系統 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\` 的 `FType*.java`（代碼與名稱）與 `LogType*.java`（操作行為）。\n2. 舊系統沒記這個功能 → 代碼與名稱照權限表 `RDSYS_PERMISSION` 的 `FUNC_CODE`／`NAME_TEXT`。\n3. 兩邊都沒有 → 不自己編，提出來討論後補進本章。\n\n去哪裡查：\n\n| 來源 | 查法 |\n|---|---|\n| 舊系統 | 開 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\FType<模組>.java`，用功能名稱找；操作行為看同目錄 `LogType<模組>.java` |\n| 權限表 | 本站沒有列出權限表的內容（563 筆，會異動），直接查資料庫。欄位說明見第 11 章 |\n\n```sql\n-- 用功能名稱或舊系統路徑找權限表的功能代碼（板橋 SIT）\nSELECT FUNC_CODE, NAME_TEXT, ACTION_PATH\n  FROM dbo.RDSYS_PERMISSION\n WHERE NAME_TEXT LIKE N\'%公文簽辦%\';\n```\n\n異動紀錄的代碼與權限表的代碼是兩套來源，舊系統時代就不完全一致（例：釋出案件管理在異動紀錄是 `PTM_0309`，在權限表是 `PTM_0310`）。舊系統有記的功能一律照舊系統的紀錄寫法，新紀錄才會和歷史紀錄排在同一個代碼底下。\n\n### 3. 功能名稱只寫功能名稱，動作寫在操作行為\n\n| 欄位 | ❌ | ✓ |\n|---|---|---|\n| 功能名稱 `FUNC_NAME` | `憑證啟用`、`憑證停用` | `工商憑證及自然人憑證設定` |\n| 操作行為 `ACTION_TYPE` | `工商憑證及自然人憑證設定` | `工商憑證及自然人憑證設定-啟用`、`工商憑證及自然人憑證設定-停用` |\n\n新增、更新、刪除、啟用、停用、列印這類動作一律放 `ACTION_TYPE`。\n\n### 4. 同一個功能代碼只配一個功能名稱\n\n同一個代碼寫了兩種名稱，下拉就出現兩列。同一支程式的多個寫入點用同一組常數，不要各處各打一次字串。\n\n---\n\n## 📝 各欄位填什麼\n\n| 欄位 | 內容 | 例 | 常見錯誤 |\n|---|---|---|---|\n| `FUNC_CODE` | 功能代碼 | `ADM_0203` | 寫成頁面代號 |\n| `FUNC_NAME` | 功能名稱 | `系統帳號管理` | 塞進動作 |\n| `ACTION_TYPE` | 做了什麼動作 | `帳號停用設定` | 寫成 `UPDATE` 或按鈕文字 |\n| `ACTION_DETAIL` | 細節（改前改後、原因） | `KAN-xxxx 測試停用` | — |\n| `MAIN_TABLE` | 被異動的資料表 | `ACCOUNT` | — |\n| `MAIN_KEYSTRING` | 被異動那筆資料的主鍵值 | `94T129` | 寫成整句說明，之後用主鍵查不到 |\n| `USER_ACC` | **登入的操作者** | `NCA001` | 寫成被異動的帳號 |\n| `REMOTE_IP` | 操作者 IP | — | — |\n\n`USER_ACC` 一律取登入者（controller 的 `authentication.getName()` 往下傳），不要用被異動的帳號代替。\n\n---\n\n## ☕ 後端寫法\n\n```java\n// ✓ 代碼、名稱用常數；動作寫在 actionType；操作者傳登入者\nprivate static final String FUNC_CODE_MANAGE = "ADM_0203";\nprivate static final String FUNC_NAME_ACCOUNT_MANAGE = "系統帳號管理";\n\nlogService.createLog(disableReason,            // actionDetail\n        "帳號停用設定",                         // actionType\n        FUNC_CODE_MANAGE, FUNC_NAME_ACCOUNT_MANAGE,\n        account,                               // mainKeystring：被停用的帳號\n        "ACCOUNT",                             // mainTable\n        ip, operator);                         // operator：登入者\n```\n\n```java\n// ❌ 頁面代號、動作塞進名稱、操作者寫成被異動的帳號\nlogService.createLog(disableReason, "停用-確認送出",\n        "ADM022B02", "使用者帳號管理",\n        account, "ACCOUNT", ip, account);\n```\n\n用列舉的模組（`FTypeXXX`／`LogTypeXXX` 搭配 `LogUtils.log`）同樣適用：`FTypeXXX` 的代碼與名稱照規則 2，`LogTypeXXX` 的第三個參數就是操作行為。\n\n---\n\n## ✅ 檢查清單\n\n- [ ] `FUNC_CODE` 是照規則 2 查到的，不是順手填的頁面代號\n- [ ] 代碼與名稱查過舊系統 `FType*`／`LogType*`；舊系統沒有才用權限表\n- [ ] 動作寫在 `ACTION_TYPE`，`FUNC_NAME` 沒有「新增／啟用／停用」字樣\n- [ ] 同一個代碼在整個專案只有一種名稱\n- [ ] `USER_ACC` 是登入者；`MAIN_KEYSTRING` 是主鍵值\n- [ ] 做完到異動紀錄查詢操作一次：下拉沒有多出新的一列，選對應代碼查得到剛才那筆\n\n檢查有沒有寫出權限表查不到的代碼（板橋 SIT）：\n\n```sql\nSELECT L.FUNC_CODE, L.FUNC_NAME, COUNT(*) AS N, MAX(L.ACTION_TIME) AS LAST_TIME\n  FROM dbo.RDSYS_USER_OP_LOG L\n WHERE NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE = L.FUNC_CODE)\n GROUP BY L.FUNC_CODE, L.FUNC_NAME\n ORDER BY L.FUNC_CODE;\n```\n\n2026-11-27 的結果是 8 列，都是舊系統自己的代碼：`PTM_0603`、`PTM_0605`、`PTM_0607`、`PTM_0608`、`PTM_0610`、`PTM_0905`、`QSP_0107`、`QSP_0109`。多出別的列時回規則 2 核對：舊系統 `FType*` 查得到就沒問題，查不到就是寫錯了。\n\n---\n\n## 📌 現況（2026-11-27）\n\n- 2026-11-26 已把系統管理、役男管理、基金、甄選、成效、管考、員額共 20 支程式的寫法改回本章規則（KAN-1241、KAN-1762、KAN-2222），後端 main `c881057a3`。\n- 板橋 SIT 既有的錯誤代碼紀錄已換掉，下拉由 90 列變 71 列；其他環境重倒板橋 SIT 資料後會帶到（紀錄表不在不覆蓋表清單）。\n- 2026-12-09 新增兩種操作行為（舊系統沒有，功能代碼沿用 `ADM_0213`／帳號功能權限設定）：`帳號權限儲存`、`系統權限資料重設`。只在「功能權限異動紀錄」（`ADM_0219`）顯示，「異動紀錄查詢」的清單與下拉都排除，見第 11 章第 13 節。\n- 下拉仍有三個代碼各兩列（`AEP_0302`、`PTM_0302`、`PTM_0304`），是舊系統歷史紀錄本身就有兩個名稱，不處理。\n',ix=`# 20. DBA 交付包

要請 DBA 在資料庫執行的任何東西（改資料、改設定、補權限、加欄位），一律做成同一種格式的交付包。不把 SQL 直接貼在訊息或 Jira 留言裡請 DBA 跑。

---

## 📋 適用範圍

| 對象 | 要做什麼 |
|---|---|
| 前端、後端 PG | 自己的功能需要改資料庫時，照本章做交付包。不覆蓋表：自己在板橋 SIT 執行，再把包交給 alvis.wu 覆核。其他的表：不自己執行，包直接交給 DBA（副本給 alvis.wu） |
| alvis.wu（不在時為 SA） | 覆核不覆蓋表的包，再通知 DBA 同步其他板橋環境；資服司 UAT 與正式環境的後續由他處理 |
| DBA | 只收符合本章格式的交付包，照執行單逐步執行板橋環境 |

權限表（\`RDSYS_PERMISSION*\`）的異動內容怎麼寫，另依第 11、13 章；交付包的格式同本章。

---

## 🔁 交付流程

1. PG 依本章做出交付包（一個 zip），先在板橋 SIT 試跑（\`@Apply=0\`，不寫入），並對過本章最後的「交付前檢查清單」。
2. 看目標表決定誰在板橋 SIT 執行、包交給誰：

| 目標表 | 板橋 SIT 誰執行 | 包交給誰 | 之後 |
|---|---|---|---|
| 在 18 張不覆蓋表 | **PG 自己**（試跑 → \`@Apply=1\` → 驗證），結果寫進執行單 | **alvis.wu** 覆核（不在時交 SA） | alvis.wu 覆核後通知 DBA 同步其他板橋環境 |
| 其他（一般資料表的修正、改資料表結構） | **DBA**。PG 只試跑，不寫入 | **DBA**，同一則訊息副本給 alvis.wu（不在時副本給 SA） | DBA 執行板橋環境，含板橋 SIT |

PG 可以自己在板橋 SIT 寫入的只有不覆蓋表。同一個任務同時改到兩種表時，分成兩包。

3. 交付的訊息附一句話：改了什麼、為什麼（有 Jira 單就附單號）、哪些環境要跑、什麼時候要生效。
4. 執行結果與錯誤回覆在同一則訊息。PG 收到後把執行單環境表的狀態改成「已執行」並註明日期。
5. 資服司 UAT 與正式環境 PG 不用處理：執行單照樣把這兩列要不要跑寫清楚，後續由 alvis.wu 處理。

---

## 🔢 第一步：分類

DBA 會把板橋 SIT 的資料整批倒進其他測試環境（**倒資料**）。有些表倒資料時不會被覆蓋（第 17 章的 18 張不覆蓋表），改這些表要在每個環境各下一次 SQL（**固化**）。同一支 SQL 要交給誰、要跑幾個環境，看的是目標表：

| 分類 | 條件 | 交給誰 | 要跑哪些環境 |
|---|---|---|---|
| **A. 倒資料會帶過去** | 改的是資料，目標表**不在** 18 張不覆蓋表 | DBA | 板橋 SIT 一次。下次倒資料會帶到其他環境；其他板橋環境要在倒資料前就生效，執行單列出來各跑一次 |
| **B. 要固化** | 改的是資料，目標表**在** 18 張不覆蓋表 | PG 自己在板橋 SIT 執行後，交 alvis.wu 覆核 | 每個環境各一次：板橋 SIT、板橋 UAT、資服司 UAT，正式環境上線時 |
| **C. 改資料表結構** | 加欄位、建表、改型別（DDL） | DBA | 倒資料不會改結構，每個環境各一次 |
| **D. 每次倒完資料後重跑** | 目標表會被倒資料蓋回舊值，但該環境每次都需要這個值 | 有不覆蓋表交 alvis.wu，否則交 DBA | 該環境每次倒完資料後一次 |

**執行單的第一行就寫分類與理由**，例如：

\`\`\`text
B. 要固化:MAIL_TEMPLATE 在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。
\`\`\`

一包裡同時有兩種分類時，第一行逐項寫出哪張表屬於哪一類。

18 張不覆蓋表（清單與各表註記以第 17 章為準，增減時兩處同步）：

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
| 板橋 SIT | 104.199.162.243 | \`rdss\` | \`ff987e01f09eba3\` | 不覆蓋表：PG 自己。其他：DBA（PG 只試跑） |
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

- 不覆蓋表：PG 接著自己 \`@Apply=1\` 執行、跑驗證，把板橋 SIT 那列寫成「已執行」。
- 其他的表：PG 到試跑為止，寫入交給 DBA。
- 板橋 SIT 以外的環境，PG 都不自己執行。

---

## ✅ 交付前檢查清單

- [ ] 執行單第一行是分類與理由
- [ ] 五個檔齊全，檔名照規則
- [ ] 環境表有板橋 SIT、板橋 UAT、資服司 UAT、正式四列，每列有實值、現況、狀態、由誰執行
- [ ] forward 有主機／資料庫檢查、\`@Apply\`、交易、自我檢查、結果列，可重複執行
- [ ] forward 在板橋 SIT 試跑過，結果寫進執行單；不覆蓋表的包已在板橋 SIT 執行並驗證通過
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
`,ax=`// ─────────────────────────────────────────────────────────────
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
`,sx=`【分類,四選一,寫理由】B. 要固化:【表名】在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。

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
| 板橋 SIT | 104.199.162.243 / rdss | \`N'rdss'\`／\`N'ff987e01f09eba3'\` | 【查到的值或筆數;試跑結果】 | 【不覆蓋表:已執行(日期,執行人),改 N 筆。其他:待執行】 | 【不覆蓋表寫 PG;其他寫 DBA】 |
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
`,lx=`-- 【分類與理由,與執行單第一行相同】B. 要固化:【表名】在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。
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
`,cx=`-- 【案名】執行後驗證:唯讀。最後一個結果的 CHECK_RESULT 要是 PASS。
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
`,dx=`-- 【案名】還原:【還原成什麼狀態】。平常不用跑,【什麼情況才執行】。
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
`,ux=[{name:"01-API協作規則.md",content:Ub},{name:"02-參數一致性.md",content:$b},{name:"03-日期與時間格式.md",content:jb},{name:"04-分頁資料格式.md",content:Wb},{name:"05-API呼叫方式與後端輸入驗證.md",content:Vb},{name:"06-文字欄位長度.md",content:Gb},{name:"07-上傳格式.md",content:Yb},{name:"08-下載格式.md",content:qb},{name:"09-下拉選單API.md",content:Kb},{name:"10-GraphAPI寄信.md",content:Jb,protected:!0},{name:"11-頁面權限.md",content:Qb,protected:!0},{name:"12-Fortify掃描規則.md",content:Xb},{name:"13-權限模型與最大管理員規範.md",content:Zb,protected:!0},{name:"14-地端啟動與環境DB切換.md",content:ex,protected:!0},{name:"15-Git上板流程.md",content:nx},{name:"16-錯誤代碼與例外日誌.md",content:tx,protected:!0},{name:"18-Jira問題單.md",content:rx,protected:!0},{name:"19-異動紀錄功能代碼.md",content:ox,protected:!0},{name:"20-DBA交付包.md",content:ix,protected:!0}],fx=[{name:"launch.json",content:ax,protected:!0},{name:"dba-package/00_DBA執行單.md",content:sx,protected:!0},{name:"dba-package/01_forward_範本.sql",content:lx,protected:!0},{name:"dba-package/02_verification.sql",content:cx,protected:!0},{name:"dba-package/03_rollback_範本.sql",content:dx,protected:!0}];async function px({includeProtected:e=!1}={}){const n=new Fb,t=n.folder("RDSS專案-前後端協作規範"),r=a=>e||!a.protected;for(const a of ux.filter(r))t.file(a.name,a.content);const o=fx.filter(r);if(o.length){const a=t.folder("assets");for(const s of o)a.file(s.name,s.content)}const i=await n.generateAsync({type:"blob"});zb.saveAs(i,"RDSS專案-前後端協作規範.zip")}const hx={style:{display:"flex","flex-direction":"column","align-items":"center","justify-content":"center",padding:"52px 16px"}},mx={style:{width:"100%","max-width":"360px"}},gx=["disabled"],Cx={key:0,style:{color:"var(--c-text-red-500)","font-size":"0.875rem",margin:"2px 0 0","text-align":"center"}},Sx={__name:"PasswordGate",emits:["unlock"],setup(e,{emit:n}){const t=n,r=["18da6d36","a2e5a360","5f78996e","04fa4c89","51482ca8","83a7c8be","7bbfe3d6","686f2f96"],o=De(""),i=De(!1),a=De(!1),s=De(null);Jt(()=>{var d;(d=s.value)==null||d.focus()});const l=async d=>{const u=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(d));return Array.from(new Uint8Array(u)).map(m=>m.toString(16).padStart(2,"0")).join("")},c=async()=>{if(!(!o.value.trim()||a.value)){a.value=!0;try{const d=await l(o.value);d===r.join("")?t("unlock",d.slice(0,16)):i.value=!0}finally{a.value=!1}}};return(d,u)=>(Ke(),xn("div",hx,[Se("div",mx,[u[2]||(u[2]=Vf('<div style="text-align:center;margin-bottom:24px;"><div style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;background:var(--c-bg-slate-100);border-radius:50%;margin-bottom:12px;"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div><h3 style="font-size:1.15rem;font-weight:700;color:var(--c-text-slate-700);margin:0 0 6px;">此章節受保護</h3><p style="color:var(--c-text-slate-500);font-size:0.9rem;margin:0;">請輸入密碼以檢視內容</p></div>',1)),Se("form",{onSubmit:Ti(c,["prevent"]),style:{display:"flex","flex-direction":"column",gap:"10px"}},[Dl(Se("input",{ref_key:"inputRef",ref:s,"onUpdate:modelValue":u[0]||(u[0]=m=>o.value=m),type:"password",placeholder:"請輸入密碼",autocomplete:"new-password",style:yr({padding:"10px 14px",border:i.value?"1.5px solid var(--c-border-red-500)":"1.5px solid var(--c-border-slate-200)",borderRadius:"8px",fontSize:"0.95rem",outline:"none",width:"100%",boxSizing:"border-box",transition:"border-color 0.15s"}),onInput:u[1]||(u[1]=m=>i.value=!1)},null,36),[[Dp,o.value]]),Se("button",{type:"submit",disabled:a.value||!o.value.trim(),style:yr([{padding:"10px",background:"var(--c-bg-indigo-600)",color:"var(--c-text-white)",border:"none","border-radius":"8px","font-size":"0.95rem","font-weight":"600",cursor:"pointer",transition:"background 0.2s",opacity:"1"},{opacity:a.value||!o.value.trim()?"0.55":"1",cursor:a.value||!o.value.trim()?"not-allowed":"pointer"}])},Mt(a.value?"驗證中…":"解鎖"),13,gx),i.value?(Ke(),xn("p",Cx," 密碼錯誤，請重試 ")):yi("",!0)],32)])]))}},vx=(e,n)=>{const t=e.__vccOpts||e;for(const[r,o]of n)t[r]=o;return t},bx={class:"flex flex-col h-screen min-w-0 overflow-hidden"},xx={class:"hero shrink-0 z-20 bg-gradient-to-b from-indigo-50 to-slate-50 border-b border-gray-200 px-3 py-2 sm:px-4 sm:py-3 md:px-6 lg:px-8"},_x={class:"flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3"},yx={class:"flex items-center gap-3 shrink-0"},Ex=["title","aria-label"],Ax={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Px={key:1,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Tx=["disabled"],Rx={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Ix={key:1,class:"w-4 h-4 animate-spin",fill:"none",viewBox:"0 0 24 24"},wx={class:"flex-1 min-h-0 flex flex-col lg:flex-row gap-4 sm:gap-6 w-full px-3 pt-4 sm:px-4 sm:pt-6 md:px-6 md:pt-8 lg:px-8"},Ox={class:"hidden lg:block lg:shrink-0 lg:w-64 lg:h-full lg:overflow-y-auto lg:pb-8"},Dx={class:"bg-white rounded-xl p-5 shadow-lg"},Nx={class:"space-y-1"},Mx=["href","onClick"],Lx={class:"p-4 space-y-2"},kx=["href","onClick"],Fx={class:"flex items-center justify-between w-full"},Bx={class:"text-lg md:text-xl lg:text-2xl font-bold"},Hx={key:0,style:{"font-size":"1rem","margin-right":"8px",opacity:"0.55"},title:"需要密碼"},fi="_p",zx={__name:"Home",setup(e){var y;const n=De(!1),t=De(!1);function r(A){t.value=!0,localStorage.setItem(fi,A)}const o=()=>localStorage.removeItem(fi),i=async()=>{n.value=!0;try{await px({includeProtected:t.value})}finally{n.value=!1}},a=[{id:"section-1",title:"1. API 協作規則",component:ke(()=>Fe(()=>import("./ApiFormat-CoiPxvbq.js"),[]))},{id:"section-2",title:"2. 參數一致性",component:ke(()=>Fe(()=>import("./ResponseStructure-LhNFAp25.js"),[]))},{id:"section-3",title:"3. 日期與時間格式",component:ke(()=>Fe(()=>import("./DateTimeFormat-5fRDCFo5.js"),[]))},{id:"section-4",title:"4. 分頁資料格式",component:ke(()=>Fe(()=>import("./PaginationFormat-CifclR5e.js"),[]))},{id:"section-5",title:"5. API 呼叫方式",component:ke(()=>Fe(()=>import("./ApiCallMethod-xMf8wOW_.js"),[]))},{id:"section-6",title:"6. 文字欄位長度",component:ke(()=>Fe(()=>import("./TextFieldLength-BFnK7RVY.js"),[]))},{id:"section-7",title:"7. 上傳格式",component:ke(()=>Fe(()=>import("./UploadFormat-BNKYEz14.js"),[]))},{id:"section-8",title:"8. 下載格式",component:ke(()=>Fe(()=>import("./DownloadFormat-C_7rqEXn.js"),[]))},{id:"section-9",title:"9. 下拉選單 API (待討論)",component:ke(()=>Fe(()=>import("./DropdownApi-BK0od9Zc.js"),[]))},{id:"section-10",title:"10. Graph API 寄信",component:ke(()=>Fe(()=>import("./GraphMailSpec-Cr7Uc_qp.js"),[])),protected:!0},{id:"section-11",title:"11. 頁面權限",component:ke(()=>Fe(()=>import("./PagePermission-I4MSDg0N.js"),[])),protected:!0},{id:"section-12",title:"12. Fortify 掃描規則",component:ke(()=>Fe(()=>import("./FortifyRules-BlFKj72J.js"),[]))},{id:"section-13",title:"13. 權限模型與最大管理員規範",component:ke(()=>Fe(()=>import("./PermissionModel-WVx6jtac.js"),[])),protected:!0},{id:"section-14",title:"14. 地端啟動與環境 DB 切換",component:ke(()=>Fe(()=>import("./LocalEnvironment-DnQ8PEJH.js"),[])),protected:!0},{id:"section-15",title:"15. Git 上板流程",component:ke(()=>Fe(()=>import("./GitWorkflow-D3xOEgn4.js"),[]))},{id:"section-16",title:"16. 錯誤代碼與例外日誌",component:ke(()=>Fe(()=>import("./ErrorCodeLogging-DNndfuXV.js"),[])),protected:!0},{id:"section-17",title:"17. SIT 資料匯入不覆蓋表",component:ke(()=>Fe(()=>import("./NoOverwriteTables-CrdewbJ9.js"),[])),protected:!0},{id:"section-18",title:"18. Jira 問題單建單與狀態流程",component:ke(()=>Fe(()=>import("./JiraTicketRules-8izTM5GB.js"),[])),protected:!0},{id:"section-19",title:"19. 異動紀錄功能代碼",component:ke(()=>Fe(()=>import("./AuditLogFuncCode-z4qPvrSo.js"),[])),protected:!0},{id:"section-20",title:"20. DBA 交付包",component:ke(()=>Fe(()=>import("./DbaDeliverable-C8wc3g9q.js"),[])),protected:!0},{id:"appendix",title:"21. 測試環境",component:ke(()=>Fe(()=>import("./TestEnvironment-D6UiVp8C.js"),[])),protected:!0},{id:"section-last",title:"22. 測試帳號",component:ke(()=>Fe(()=>import("./TestAccounts-CAeDwxa4.js"),__vite__mapDeps([0,1]))),protected:!0}],s=De(((y=a[0])==null?void 0:y.id)||""),l=De(!1),c=De(null);let d,u=null,m=null;const p=()=>{const A=c.value;A&&(A.classList.add("is-scrolling"),clearTimeout(m),m=setTimeout(()=>A.classList.remove("is-scrolling"),800))},g=De([]),h=()=>{l.value=!l.value},S=A=>{s.value=A;const P=document.getElementById(A),N=c.value;if(P&&N){if(A==="section-1"){N.scrollTo({top:0,behavior:"smooth"});return}const D=P.getBoundingClientRect().top-N.getBoundingClientRect().top+N.scrollTop-8;N.scrollTo({top:D,behavior:"smooth"})}},C=A=>{S(A),h()},b=()=>{const A=c.value;if(!A)return;const P=A.getBoundingClientRect().top,N=40,F=a.map(D=>document.getElementById(D.id)).filter(Boolean);if(!F.length)return;let U=F[0];for(const D of F)if(D.getBoundingClientRect().top-P-N<=0)U=D;else break;s.value=U.id};return Jt(()=>{var N;d=()=>{p(),!u&&(u=requestAnimationFrame(()=>{b(),u=null}))},(N=c.value)==null||N.addEventListener("scroll",d,{passive:!0}),window.addEventListener("resize",d,{passive:!0}),b();const A=new URLSearchParams(window.location.search).get("expand");if(A){const F=A==="all"?a.map(U=>U.id):A.split(",").filter(U=>a.some(D=>D.id===U));g.value=F,F.length&&Zi(()=>S(F[0]))}const P=localStorage.getItem(fi);P&&/^[0-9a-f]{16}$/.test(P)&&(t.value=!0),window.addEventListener("beforeunload",o)}),ia(()=>{var A;d&&((A=c.value)==null||A.removeEventListener("scroll",d),window.removeEventListener("resize",d)),u&&(cancelAnimationFrame(u),u=null),clearTimeout(m),window.removeEventListener("beforeunload",o)}),(A,P)=>(Ke(),xn("div",bx,[Se("header",xx,[P[9]||(P[9]=Se("nav",{class:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 mb-2 sm:mb-3"},[Se("div",{class:"font-bold text-sm sm:text-base lg:text-lg tracking-wide break-words max-w-full"},"RDSS Development Guide")],-1)),Se("div",_x,[P[8]||(P[8]=Se("h2",{class:"text-base sm:text-lg md:text-xl lg:text-2xl font-bold break-words max-w-full"},"RDSS專案-前後端協作規範",-1)),Se("div",yx,[Se("button",{type:"button",onClick:P[0]||(P[0]=(...N)=>Qe(Ms)&&Qe(Ms)(...N)),title:Qe(jn)?"切換為白天模式":"切換為夜晚模式","aria-label":Qe(jn)?"切換為白天模式":"切換為夜晚模式",class:"inline-flex items-center justify-center w-8 h-8 p-0 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-slate-100 transition-colors"},[Qe(jn)?(Ke(),xn("svg",Ax,[...P[3]||(P[3]=[Se("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"},null,-1)])])):(Ke(),xn("svg",Px,[...P[4]||(P[4]=[Se("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"},null,-1)])]))],8,Ex),Se("button",{onClick:i,disabled:n.value,class:"inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"},[n.value?(Ke(),xn("svg",Ix,[...P[6]||(P[6]=[Se("circle",{class:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor","stroke-width":"4"},null,-1),Se("path",{class:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"},null,-1)])])):(Ke(),xn("svg",Rx,[...P[5]||(P[5]=[Se("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"},null,-1)])])),go(" "+Mt(n.value?"打包中...":"下載規範MD檔"),1)],8,Tx),P[7]||(P[7]=Se("span",{class:"text-xs sm:text-sm text-gray-500"},"最後編輯日期：2026-12-03",-1))])])]),Se("div",wx,[Se("aside",Ox,[Se("nav",Dx,[P[10]||(P[10]=Se("div",{class:"text-xl font-bold mb-4 text-slate-600"},"目錄",-1)),Se("ul",Nx,[(Ke(),xn(Ve,null,Ko(a,N=>Se("li",{key:N.id},[Se("a",{href:`#${N.id}`,class:Er(["block px-3 py-2.5 text-gray-600 no-underline rounded-lg transition-all duration-200 text-sm hover:bg-slate-100 hover:text-slate-700 hover:translate-x-1",{"bg-slate-100 text-slate-700 translate-x-1":s.value===N.id}]),onClick:Ti(F=>S(N.id),["prevent"])},Mt(N.title),11,Mx)])),64))])])]),Se("div",{class:"lg:hidden fixed bottom-6 right-6 z-40"},[Se("button",{onClick:h,class:"bg-indigo-600 text-white p-4 rounded-full shadow-xl hover:bg-indigo-700 transition-colors"},[...P[11]||(P[11]=[Se("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[Se("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M4 6h16M4 12h16M4 18h16"})],-1)])])]),l.value?(Ke(),xn("div",{key:0,class:"lg:hidden fixed inset-0 w-screen bg-black bg-opacity-50 z-50",style:{height:"100vh"},onClick:h},[Se("div",{class:"absolute right-0 top-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto",style:{height:"100vh"},onClick:P[1]||(P[1]=Ti(()=>{},["stop"]))},[Se("div",{class:"sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between"},[P[13]||(P[13]=Se("div",{class:"text-xl font-bold text-slate-700"},"目錄",-1)),Se("button",{onClick:h,class:"p-2 hover:bg-gray-100 rounded-lg transition-colors"},[...P[12]||(P[12]=[Se("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[Se("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M6 18L18 6M6 6l12 12"})],-1)])])]),Se("ul",Lx,[(Ke(),xn(Ve,null,Ko(a,N=>Se("li",{key:N.id},[Se("a",{href:`#${N.id}`,class:Er(["block px-4 py-3 text-gray-600 no-underline rounded-lg transition-all duration-200 hover:bg-slate-100 hover:text-slate-700",{"bg-indigo-100 text-indigo-700 font-medium":s.value===N.id}]),onClick:F=>C(N.id)},Mt(N.title),11,kx)])),64))])])])):yi("",!0),Se("main",{id:"sections",ref_key:"mainRef",ref:c,class:"flex-1 min-w-0 min-h-0 w-full max-w-full overflow-y-auto overflow-x-hidden"},[Me(Qe(J1),{"expanded-names":g.value,"onUpdate:expandedNames":P[2]||(P[2]=N=>g.value=N),"display-directive":"if","arrow-placement":"right"},{default:Bt(()=>[(Ke(),xn(Ve,null,Ko(a,N=>Me(Qe(Z1),{key:N.id,name:N.id,id:N.id},{header:Bt(()=>[Se("div",Fx,[Se("span",Bx,Mt(N.title),1),N.protected&&!t.value?(Ke(),xn("span",Hx,"🔒")):yi("",!0)])]),default:Bt(()=>[N.protected&&!t.value?(Ke(),jt(Sx,{key:0,onUnlock:r})):(Ke(),jt(mf(N.component),{key:1}))]),_:2},1032,["name","id"])),64))]),_:1},8,["expanded-names"]),P[14]||(P[14]=Se("footer",{class:"mt-8 py-8 md:py-10 px-4 text-center text-gray-500 border-t border-gray-200"},[Se("p",{class:"text-sm md:text-base"},"© 2026 RDSS Development Guide")],-1))],512)])]))}},Ux=vx(zx,[["__scopeId","data-v-8672b1fb"]]),$x=[{path:"/",name:"Home",component:Ux}],jx=Ob({history:cb("/RdssDevelopeGuide/"),routes:$x}),ru=Fp(Av);ru.use(jx);ru.mount("#app");export{Ur as $,xh as A,kr as B,en as C,ko as D,_t as E,Ve as F,Zi as G,yh as H,Wx as I,Gf as J,Lc as K,Rh as L,fa as M,Z1 as N,Xt as O,fg as P,Wc as Q,ha as R,ug as S,nf as T,xo as U,$h as V,er as W,Ug as X,Qh as Y,Qc as Z,vx as _,Vf as a,Yt as a0,Bo as a1,Os as a2,Yc as a3,nr as a4,Kc as a5,Zt as a6,Tt as a7,jc as a8,$c as a9,wc as aA,Kx as aB,Z0 as aC,l1 as aD,ms as aE,Gx as aF,d1 as aG,Jx as aH,dp as aI,lt as aJ,No as aK,_h as aL,fr as aM,Jn as aN,u1 as aO,le as aP,J0 as aQ,p1 as aR,de as aS,ud as aT,Qx as aU,Xx as aV,wC as aW,kc as aX,Ti as aY,yi as aZ,Di as aa,Uc as ab,N0 as ac,jh as ad,dt as ae,Wr as af,Ze as ag,Pe as ah,Ne as ai,Fi as aj,dd as ak,qx as al,ga as am,Ca as an,$r as ao,Je as ap,Fo as aq,ma as ar,jr as as,md as at,na as au,Fc as av,Sc as aw,Cd as ax,Xn as ay,wh as az,Me as b,xn as c,Se as d,go as e,J1 as f,Jt as g,ia as h,ve as i,Yx as j,Ye as k,wi as l,De as m,af as n,Ke as o,sf as p,qe as q,Ko as r,st as s,Mt as t,Qe as u,da as v,Bt as w,Dl as x,rh as y,te as z};
