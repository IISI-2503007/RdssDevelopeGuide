const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PermissionTroubleshoot-CtbjGLqP.js","assets/renderMd-DmoqA7vb.js","assets/SignatureCert-DlyGrTyw.js","assets/TestAccounts-ZsXvENOW.js","assets/TestAccounts-B09IER6b.css"])))=>i.map(i=>d[i]);
(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&t(a)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();/**
* @vue/shared v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Wi(e){const r=Object.create(null);for(const n of e.split(","))r[n]=1;return n=>n in r}const Ne={},Mn=[],wr=()=>{},el=()=>!1,Ao=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),$i=e=>e.startsWith("onUpdate:"),$e=Object.assign,ji=(e,r)=>{const n=e.indexOf(r);n>-1&&e.splice(n,1)},su=Object.prototype.hasOwnProperty,xe=(e,r)=>su.call(e,r),ge=Array.isArray,Un=e=>Lt(e)==="[object Map]",rl=e=>Lt(e)==="[object Set]",Aa=e=>Lt(e)==="[object Date]",Se=e=>typeof e=="function",Fe=e=>typeof e=="string",Ar=e=>typeof e=="symbol",Ae=e=>e!==null&&typeof e=="object",nl=e=>(Ae(e)||Se(e))&&Se(e.then)&&Se(e.catch),tl=Object.prototype.toString,Lt=e=>tl.call(e),lu=e=>Lt(e).slice(8,-1),ol=e=>Lt(e)==="[object Object]",To=e=>Fe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,ht=Wi(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),xo=e=>{const r=Object.create(null);return(n=>r[n]||(r[n]=e(n)))},cu=/-\w/g,br=xo(e=>e.replace(cu,r=>r.slice(1).toUpperCase())),du=/\B([A-Z])/g,Rn=xo(e=>e.replace(du,"-$1").toLowerCase()),Po=xo(e=>e.charAt(0).toUpperCase()+e.slice(1)),$o=xo(e=>e?`on${Po(e)}`:""),an=(e,r)=>!Object.is(e,r),no=(e,...r)=>{for(let n=0;n<e.length;n++)e[n](...r)},il=(e,r,n,t=!1)=>{Object.defineProperty(e,r,{configurable:!0,enumerable:!1,writable:t,value:n})},Yi=e=>{const r=parseFloat(e);return isNaN(r)?e:r},uu=e=>{const r=Fe(e)?Number(e):NaN;return isNaN(r)?e:r};let Ta;const Ro=()=>Ta||(Ta=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function At(e){if(ge(e)){const r={};for(let n=0;n<e.length;n++){const t=e[n],o=Fe(t)?mu(t):At(t);if(o)for(const i in o)r[i]=o[i]}return r}else if(Fe(e)||Ae(e))return e}const fu=/;(?![^(]*\))/g,pu=/:([^]+)/,hu=/\/\*[^]*?\*\//g;function mu(e){const r={};return e.replace(hu,"").split(fu).forEach(n=>{if(n){const t=n.split(pu);t.length>1&&(r[t[0].trim()]=t[1].trim())}}),r}function Tt(e){let r="";if(Fe(e))r=e;else if(ge(e))for(let n=0;n<e.length;n++){const t=Tt(e[n]);t&&(r+=t+" ")}else if(Ae(e))for(const n in e)e[n]&&(r+=n+" ");return r.trim()}const gu="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Su=Wi(gu);function al(e){return!!e||e===""}function Cu(e,r){if(e.length!==r.length)return!1;let n=!0;for(let t=0;n&&t<e.length;t++)n=Gi(e[t],r[t]);return n}function Gi(e,r){if(e===r)return!0;let n=Aa(e),t=Aa(r);if(n||t)return n&&t?e.getTime()===r.getTime():!1;if(n=Ar(e),t=Ar(r),n||t)return e===r;if(n=ge(e),t=ge(r),n||t)return n&&t?Cu(e,r):!1;if(n=Ae(e),t=Ae(r),n||t){if(!n||!t)return!1;const o=Object.keys(e).length,i=Object.keys(r).length;if(o!==i)return!1;for(const a in e){const s=e.hasOwnProperty(a),l=r.hasOwnProperty(a);if(s&&!l||!s&&l||!Gi(e[a],r[a]))return!1}}return String(e)===String(r)}const sl=e=>!!(e&&e.__v_isRef===!0),gn=e=>Fe(e)?e:e==null?"":ge(e)||Ae(e)&&(e.toString===tl||!Se(e.toString))?sl(e)?gn(e.value):JSON.stringify(e,ll,2):String(e),ll=(e,r)=>sl(r)?ll(e,r.value):Un(r)?{[`Map(${r.size})`]:[...r.entries()].reduce((n,[t,o],i)=>(n[jo(t,i)+" =>"]=o,n),{})}:rl(r)?{[`Set(${r.size})`]:[...r.values()].map(n=>jo(n))}:Ar(r)?jo(r):Ae(r)&&!ge(r)&&!ol(r)?String(r):r,jo=(e,r="")=>{var n;return Ar(e)?`Symbol(${(n=e.description)!=null?n:r})`:e};/**
* @vue/reactivity v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let pr;class Eu{constructor(r=!1){this.detached=r,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=pr,!r&&pr&&(this.index=(pr.scopes||(pr.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let r,n;if(this.scopes)for(r=0,n=this.scopes.length;r<n;r++)this.scopes[r].pause();for(r=0,n=this.effects.length;r<n;r++)this.effects[r].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let r,n;if(this.scopes)for(r=0,n=this.scopes.length;r<n;r++)this.scopes[r].resume();for(r=0,n=this.effects.length;r<n;r++)this.effects[r].resume()}}run(r){if(this._active){const n=pr;try{return pr=this,r()}finally{pr=n}}}on(){++this._on===1&&(this.prevScope=pr,pr=this)}off(){this._on>0&&--this._on===0&&(pr=this.prevScope,this.prevScope=void 0)}stop(r){if(this._active){this._active=!1;let n,t;for(n=0,t=this.effects.length;n<t;n++)this.effects[n].stop();for(this.effects.length=0,n=0,t=this.cleanups.length;n<t;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!r){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function vu(){return pr}let ye;const Yo=new WeakSet;class cl{constructor(r){this.fn=r,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,pr&&pr.active&&pr.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Yo.has(this)&&(Yo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ul(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,xa(this),fl(this);const r=ye,n=_r;ye=this,_r=!0;try{return this.fn()}finally{pl(this),ye=r,_r=n,this.flags&=-3}}stop(){if(this.flags&1){for(let r=this.deps;r;r=r.nextDep)Xi(r);this.deps=this.depsTail=void 0,xa(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Yo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){pi(this)&&this.run()}get dirty(){return pi(this)}}let dl=0,mt,gt;function ul(e,r=!1){if(e.flags|=8,r){e.next=gt,gt=e;return}e.next=mt,mt=e}function Vi(){dl++}function qi(){if(--dl>0)return;if(gt){let r=gt;for(gt=void 0;r;){const n=r.next;r.next=void 0,r.flags&=-9,r=n}}let e;for(;mt;){let r=mt;for(mt=void 0;r;){const n=r.next;if(r.next=void 0,r.flags&=-9,r.flags&1)try{r.trigger()}catch(t){e||(e=t)}r=n}}if(e)throw e}function fl(e){for(let r=e.deps;r;r=r.nextDep)r.version=-1,r.prevActiveLink=r.dep.activeLink,r.dep.activeLink=r}function pl(e){let r,n=e.depsTail,t=n;for(;t;){const o=t.prevDep;t.version===-1?(t===n&&(n=o),Xi(t),bu(t)):r=t,t.dep.activeLink=t.prevActiveLink,t.prevActiveLink=void 0,t=o}e.deps=r,e.depsTail=n}function pi(e){for(let r=e.deps;r;r=r.nextDep)if(r.dep.version!==r.version||r.dep.computed&&(hl(r.dep.computed)||r.dep.version!==r.version))return!0;return!!e._dirty}function hl(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===xt)||(e.globalVersion=xt,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!pi(e))))return;e.flags|=2;const r=e.dep,n=ye,t=_r;ye=e,_r=!0;try{fl(e);const o=e.fn(e._value);(r.version===0||an(o,e._value))&&(e.flags|=128,e._value=o,r.version++)}catch(o){throw r.version++,o}finally{ye=n,_r=t,pl(e),e.flags&=-3}}function Xi(e,r=!1){const{dep:n,prevSub:t,nextSub:o}=e;if(t&&(t.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=t,e.nextSub=void 0),n.subs===e&&(n.subs=t,!t&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Xi(i,!0)}!r&&!--n.sc&&n.map&&n.map.delete(n.key)}function bu(e){const{prevDep:r,nextDep:n}=e;r&&(r.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=r,e.nextDep=void 0)}let _r=!0;const ml=[];function $r(){ml.push(_r),_r=!1}function jr(){const e=ml.pop();_r=e===void 0?!0:e}function xa(e){const{cleanup:r}=e;if(e.cleanup=void 0,r){const n=ye;ye=void 0;try{r()}finally{ye=n}}}let xt=0;class _u{constructor(r,n){this.sub=r,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ki{constructor(r){this.computed=r,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(r){if(!ye||!_r||ye===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ye)n=this.activeLink=new _u(ye,this),ye.deps?(n.prevDep=ye.depsTail,ye.depsTail.nextDep=n,ye.depsTail=n):ye.deps=ye.depsTail=n,gl(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const t=n.nextDep;t.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=t),n.prevDep=ye.depsTail,n.nextDep=void 0,ye.depsTail.nextDep=n,ye.depsTail=n,ye.deps===n&&(ye.deps=t)}return n}trigger(r){this.version++,xt++,this.notify(r)}notify(r){Vi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{qi()}}}function gl(e){if(e.dep.sc++,e.sub.flags&4){const r=e.dep.computed;if(r&&!e.dep.subs){r.flags|=20;for(let t=r.deps;t;t=t.nextDep)gl(t)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const lo=new WeakMap,bn=Symbol(""),hi=Symbol(""),Pt=Symbol("");function ar(e,r,n){if(_r&&ye){let t=lo.get(e);t||lo.set(e,t=new Map);let o=t.get(n);o||(t.set(n,o=new Ki),o.map=t,o.key=n),o.track()}}function Br(e,r,n,t,o,i){const a=lo.get(e);if(!a){xt++;return}const s=l=>{l&&l.trigger()};if(Vi(),r==="clear")a.forEach(s);else{const l=ge(e),c=l&&To(n);if(l&&n==="length"){const d=Number(t);a.forEach((u,m)=>{(m==="length"||m===Pt||!Ar(m)&&m>=d)&&s(u)})}else switch((n!==void 0||a.has(void 0))&&s(a.get(n)),c&&s(a.get(Pt)),r){case"add":l?c&&s(a.get("length")):(s(a.get(bn)),Un(e)&&s(a.get(hi)));break;case"delete":l||(s(a.get(bn)),Un(e)&&s(a.get(hi)));break;case"set":Un(e)&&s(a.get(bn));break}}qi()}function Au(e,r){const n=lo.get(e);return n&&n.get(r)}function On(e){const r=_e(e);return r===e?r:(ar(r,"iterate",Pt),Sr(e)?r:r.map(Tr))}function Io(e){return ar(e=_e(e),"iterate",Pt),e}function en(e,r){return Yr(e)?Wn(_n(e)?Tr(r):r):Tr(r)}const Tu={__proto__:null,[Symbol.iterator](){return Go(this,Symbol.iterator,e=>en(this,e))},concat(...e){return On(this).concat(...e.map(r=>ge(r)?On(r):r))},entries(){return Go(this,"entries",e=>(e[1]=en(this,e[1]),e))},every(e,r){return Ur(this,"every",e,r,void 0,arguments)},filter(e,r){return Ur(this,"filter",e,r,n=>n.map(t=>en(this,t)),arguments)},find(e,r){return Ur(this,"find",e,r,n=>en(this,n),arguments)},findIndex(e,r){return Ur(this,"findIndex",e,r,void 0,arguments)},findLast(e,r){return Ur(this,"findLast",e,r,n=>en(this,n),arguments)},findLastIndex(e,r){return Ur(this,"findLastIndex",e,r,void 0,arguments)},forEach(e,r){return Ur(this,"forEach",e,r,void 0,arguments)},includes(...e){return Vo(this,"includes",e)},indexOf(...e){return Vo(this,"indexOf",e)},join(e){return On(this).join(e)},lastIndexOf(...e){return Vo(this,"lastIndexOf",e)},map(e,r){return Ur(this,"map",e,r,void 0,arguments)},pop(){return it(this,"pop")},push(...e){return it(this,"push",e)},reduce(e,...r){return Pa(this,"reduce",e,r)},reduceRight(e,...r){return Pa(this,"reduceRight",e,r)},shift(){return it(this,"shift")},some(e,r){return Ur(this,"some",e,r,void 0,arguments)},splice(...e){return it(this,"splice",e)},toReversed(){return On(this).toReversed()},toSorted(e){return On(this).toSorted(e)},toSpliced(...e){return On(this).toSpliced(...e)},unshift(...e){return it(this,"unshift",e)},values(){return Go(this,"values",e=>en(this,e))}};function Go(e,r,n){const t=Io(e),o=t[r]();return t!==e&&!Sr(e)&&(o._next=o.next,o.next=()=>{const i=o._next();return i.done||(i.value=n(i.value)),i}),o}const xu=Array.prototype;function Ur(e,r,n,t,o,i){const a=Io(e),s=a!==e&&!Sr(e),l=a[r];if(l!==xu[r]){const u=l.apply(e,i);return s?Tr(u):u}let c=n;a!==e&&(s?c=function(u,m){return n.call(this,en(e,u),m,e)}:n.length>2&&(c=function(u,m){return n.call(this,u,m,e)}));const d=l.call(a,c,t);return s&&o?o(d):d}function Pa(e,r,n,t){const o=Io(e);let i=n;return o!==e&&(Sr(e)?n.length>3&&(i=function(a,s,l){return n.call(this,a,s,l,e)}):i=function(a,s,l){return n.call(this,a,en(e,s),l,e)}),o[r](i,...t)}function Vo(e,r,n){const t=_e(e);ar(t,"iterate",Pt);const o=t[r](...n);return(o===-1||o===!1)&&No(n[0])?(n[0]=_e(n[0]),t[r](...n)):o}function it(e,r,n=[]){$r(),Vi();const t=_e(e)[r].apply(e,n);return qi(),jr(),t}const Pu=Wi("__proto__,__v_isRef,__isVue"),Sl=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ar));function Ru(e){Ar(e)||(e=String(e));const r=_e(this);return ar(r,"has",e),r.hasOwnProperty(e)}class Cl{constructor(r=!1,n=!1){this._isReadonly=r,this._isShallow=n}get(r,n,t){if(n==="__v_skip")return r.__v_skip;const o=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return i;if(n==="__v_raw")return t===(o?i?Fu:_l:i?bl:vl).get(r)||Object.getPrototypeOf(r)===Object.getPrototypeOf(t)?r:void 0;const a=ge(r);if(!o){let l;if(a&&(l=Tu[n]))return l;if(n==="hasOwnProperty")return Ru}const s=Reflect.get(r,n,Ve(r)?r:t);if((Ar(n)?Sl.has(n):Pu(n))||(o||ar(r,"get",n),i))return s;if(Ve(s)){const l=a&&To(n)?s:s.value;return o&&Ae(l)?zn(l):l}return Ae(s)?o?zn(s):Mt(s):s}}class El extends Cl{constructor(r=!1){super(!1,r)}set(r,n,t,o){let i=r[n];const a=ge(r)&&To(n);if(!this._isShallow){const c=Yr(i);if(!Sr(t)&&!Yr(t)&&(i=_e(i),t=_e(t)),!a&&Ve(i)&&!Ve(t))return c||(i.value=t),!0}const s=a?Number(n)<r.length:xe(r,n),l=Reflect.set(r,n,t,Ve(r)?r:o);return r===_e(o)&&(s?an(t,i)&&Br(r,"set",n,t):Br(r,"add",n,t)),l}deleteProperty(r,n){const t=xe(r,n);r[n];const o=Reflect.deleteProperty(r,n);return o&&t&&Br(r,"delete",n,void 0),o}has(r,n){const t=Reflect.has(r,n);return(!Ar(n)||!Sl.has(n))&&ar(r,"has",n),t}ownKeys(r){return ar(r,"iterate",ge(r)?"length":bn),Reflect.ownKeys(r)}}class Iu extends Cl{constructor(r=!1){super(!0,r)}set(r,n){return!0}deleteProperty(r,n){return!0}}const Nu=new El,yu=new Iu,Ou=new El(!0);const mi=e=>e,qt=e=>Reflect.getPrototypeOf(e);function Du(e,r,n){return function(...t){const o=this.__v_raw,i=_e(o),a=Un(i),s=e==="entries"||e===Symbol.iterator&&a,l=e==="keys"&&a,c=o[e](...t),d=n?mi:r?Wn:Tr;return!r&&ar(i,"iterate",l?hi:bn),$e(Object.create(c),{next(){const{value:u,done:m}=c.next();return m?{value:u,done:m}:{value:s?[d(u[0]),d(u[1])]:d(u),done:m}}})}}function Xt(e){return function(...r){return e==="delete"?!1:e==="clear"?void 0:this}}function wu(e,r){const n={get(o){const i=this.__v_raw,a=_e(i),s=_e(o);e||(an(o,s)&&ar(a,"get",o),ar(a,"get",s));const{has:l}=qt(a),c=r?mi:e?Wn:Tr;if(l.call(a,o))return c(i.get(o));if(l.call(a,s))return c(i.get(s));i!==a&&i.get(o)},get size(){const o=this.__v_raw;return!e&&ar(_e(o),"iterate",bn),o.size},has(o){const i=this.__v_raw,a=_e(i),s=_e(o);return e||(an(o,s)&&ar(a,"has",o),ar(a,"has",s)),o===s?i.has(o):i.has(o)||i.has(s)},forEach(o,i){const a=this,s=a.__v_raw,l=_e(s),c=r?mi:e?Wn:Tr;return!e&&ar(l,"iterate",bn),s.forEach((d,u)=>o.call(i,c(d),c(u),a))}};return $e(n,e?{add:Xt("add"),set:Xt("set"),delete:Xt("delete"),clear:Xt("clear")}:{add(o){!r&&!Sr(o)&&!Yr(o)&&(o=_e(o));const i=_e(this);return qt(i).has.call(i,o)||(i.add(o),Br(i,"add",o,o)),this},set(o,i){!r&&!Sr(i)&&!Yr(i)&&(i=_e(i));const a=_e(this),{has:s,get:l}=qt(a);let c=s.call(a,o);c||(o=_e(o),c=s.call(a,o));const d=l.call(a,o);return a.set(o,i),c?an(i,d)&&Br(a,"set",o,i):Br(a,"add",o,i),this},delete(o){const i=_e(this),{has:a,get:s}=qt(i);let l=a.call(i,o);l||(o=_e(o),l=a.call(i,o)),s&&s.call(i,o);const c=i.delete(o);return l&&Br(i,"delete",o,void 0),c},clear(){const o=_e(this),i=o.size!==0,a=o.clear();return i&&Br(o,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=Du(o,e,r)}),n}function Qi(e,r){const n=wu(e,r);return(t,o,i)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?t:Reflect.get(xe(n,o)&&o in t?n:t,o,i)}const Lu={get:Qi(!1,!1)},Mu={get:Qi(!1,!0)},Uu={get:Qi(!0,!1)};const vl=new WeakMap,bl=new WeakMap,_l=new WeakMap,Fu=new WeakMap;function Hu(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ku(e){return e.__v_skip||!Object.isExtensible(e)?0:Hu(lu(e))}function Mt(e){return Yr(e)?e:Ji(e,!1,Nu,Lu,vl)}function Al(e){return Ji(e,!1,Ou,Mu,bl)}function zn(e){return Ji(e,!0,yu,Uu,_l)}function Ji(e,r,n,t,o){if(!Ae(e)||e.__v_raw&&!(r&&e.__v_isReactive))return e;const i=ku(e);if(i===0)return e;const a=o.get(e);if(a)return a;const s=new Proxy(e,i===2?t:n);return o.set(e,s),s}function _n(e){return Yr(e)?_n(e.__v_raw):!!(e&&e.__v_isReactive)}function Yr(e){return!!(e&&e.__v_isReadonly)}function Sr(e){return!!(e&&e.__v_isShallow)}function No(e){return e?!!e.__v_raw:!1}function _e(e){const r=e&&e.__v_raw;return r?_e(r):e}function gi(e){return!xe(e,"__v_skip")&&Object.isExtensible(e)&&il(e,"__v_skip",!0),e}const Tr=e=>Ae(e)?Mt(e):e,Wn=e=>Ae(e)?zn(e):e;function Ve(e){return e?e.__v_isRef===!0:!1}function Le(e){return xl(e,!1)}function Tl(e){return xl(e,!0)}function xl(e,r){return Ve(e)?e:new Bu(e,r)}class Bu{constructor(r,n){this.dep=new Ki,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?r:_e(r),this._value=n?r:Tr(r),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(r){const n=this._rawValue,t=this.__v_isShallow||Sr(r)||Yr(r);r=t?r:_e(r),an(r,n)&&(this._rawValue=r,this._value=t?r:Tr(r),this.dep.trigger())}}function Ye(e){return Ve(e)?e.value:e}const zu={get:(e,r,n)=>r==="__v_raw"?e:Ye(Reflect.get(e,r,n)),set:(e,r,n,t)=>{const o=e[r];return Ve(o)&&!Ve(n)?(o.value=n,!0):Reflect.set(e,r,n,t)}};function Pl(e){return _n(e)?e:new Proxy(e,zu)}class Wu{constructor(r,n,t){this._object=r,this._key=n,this._defaultValue=t,this.__v_isRef=!0,this._value=void 0,this._raw=_e(r);let o=!0,i=r;if(!ge(r)||!To(String(n)))do o=!No(i)||Sr(i);while(o&&(i=i.__v_raw));this._shallow=o}get value(){let r=this._object[this._key];return this._shallow&&(r=Ye(r)),this._value=r===void 0?this._defaultValue:r}set value(r){if(this._shallow&&Ve(this._raw[this._key])){const n=this._object[this._key];if(Ve(n)){n.value=r;return}}this._object[this._key]=r}get dep(){return Au(this._raw,this._key)}}class $u{constructor(r){this._getter=r,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function Ut(e,r,n){return Ve(e)?e:Se(e)?new $u(e):Ae(e)&&arguments.length>1?ju(e,r,n):Le(e)}function ju(e,r,n){return new Wu(e,r,n)}class Yu{constructor(r,n,t){this.fn=r,this.setter=n,this._value=void 0,this.dep=new Ki(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=xt-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=t}notify(){if(this.flags|=16,!(this.flags&8)&&ye!==this)return ul(this,!0),!0}get value(){const r=this.dep.track();return hl(this),r&&(r.version=this.dep.version),this._value}set value(r){this.setter&&this.setter(r)}}function Gu(e,r,n=!1){let t,o;return Se(e)?t=e:(t=e.get,o=e.set),new Yu(t,o,n)}const Kt={},co=new WeakMap;let mn;function Vu(e,r=!1,n=mn){if(n){let t=co.get(n);t||co.set(n,t=[]),t.push(e)}}function qu(e,r,n=Ne){const{immediate:t,deep:o,once:i,scheduler:a,augmentJob:s,call:l}=n,c=x=>o?x:Sr(x)||o===!1||o===0?zr(x,1):zr(x);let d,u,m,p,g=!1,h=!1;if(Ve(e)?(u=()=>e.value,g=Sr(e)):_n(e)?(u=()=>c(e),g=!0):ge(e)?(h=!0,g=e.some(x=>_n(x)||Sr(x)),u=()=>e.map(x=>{if(Ve(x))return x.value;if(_n(x))return c(x);if(Se(x))return l?l(x,2):x()})):Se(e)?r?u=l?()=>l(e,2):e:u=()=>{if(m){$r();try{m()}finally{jr()}}const x=mn;mn=d;try{return l?l(e,3,[p]):e(p)}finally{mn=x}}:u=wr,r&&o){const x=u,P=o===!0?1/0:o;u=()=>zr(x(),P)}const C=vu(),S=()=>{d.stop(),C&&C.active&&ji(C.effects,d)};if(i&&r){const x=r;r=(...P)=>{x(...P),S()}}let v=h?new Array(e.length).fill(Kt):Kt;const A=x=>{if(!(!(d.flags&1)||!d.dirty&&!x))if(r){const P=d.run();if(o||g||(h?P.some((w,F)=>an(w,v[F])):an(P,v))){m&&m();const w=mn;mn=d;try{const F=[P,v===Kt?void 0:h&&v[0]===Kt?[]:v,p];v=P,l?l(r,3,F):r(...F)}finally{mn=w}}}else d.run()};return s&&s(A),d=new cl(u),d.scheduler=a?()=>a(A,!1):A,p=x=>Vu(x,!1,d),m=d.onStop=()=>{const x=co.get(d);if(x){if(l)l(x,4);else for(const P of x)P();co.delete(d)}},r?t?A(!0):v=d.run():a?a(A.bind(null,!0),!0):d.run(),S.pause=d.pause.bind(d),S.resume=d.resume.bind(d),S.stop=S,S}function zr(e,r=1/0,n){if(r<=0||!Ae(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=r))return e;if(n.set(e,r),r--,Ve(e))zr(e.value,r,n);else if(ge(e))for(let t=0;t<e.length;t++)zr(e[t],r,n);else if(rl(e)||Un(e))e.forEach(t=>{zr(t,r,n)});else if(ol(e)){for(const t in e)zr(e[t],r,n);for(const t of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,t)&&zr(e[t],r,n)}return e}/**
* @vue/runtime-core v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ft(e,r,n,t){try{return t?e(...t):e()}catch(o){Ht(o,r,n)}}function xr(e,r,n,t){if(Se(e)){const o=Ft(e,r,n,t);return o&&nl(o)&&o.catch(i=>{Ht(i,r,n)}),o}if(ge(e)){const o=[];for(let i=0;i<e.length;i++)o.push(xr(e[i],r,n,t));return o}}function Ht(e,r,n,t=!0){const o=r?r.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:a}=r&&r.appContext.config||Ne;if(r){let s=r.parent;const l=r.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;s;){const d=s.ec;if(d){for(let u=0;u<d.length;u++)if(d[u](e,l,c)===!1)return}s=s.parent}if(i){$r(),Ft(i,null,10,[e,l,c]),jr();return}}Xu(e,n,o,t,a)}function Xu(e,r,n,t=!0,o=!1){if(o)throw e;console.error(e)}const ur=[];let yr=-1;const Fn=[];let rn=null,Dn=0;const Rl=Promise.resolve();let uo=null;function Zi(e){const r=uo||Rl;return e?r.then(this?e.bind(this):e):r}function Ku(e){let r=yr+1,n=ur.length;for(;r<n;){const t=r+n>>>1,o=ur[t],i=Rt(o);i<e||i===e&&o.flags&2?r=t+1:n=t}return r}function ea(e){if(!(e.flags&1)){const r=Rt(e),n=ur[ur.length-1];!n||!(e.flags&2)&&r>=Rt(n)?ur.push(e):ur.splice(Ku(r),0,e),e.flags|=1,Il()}}function Il(){uo||(uo=Rl.then(yl))}function Qu(e){ge(e)?Fn.push(...e):rn&&e.id===-1?rn.splice(Dn+1,0,e):e.flags&1||(Fn.push(e),e.flags|=1),Il()}function Ra(e,r,n=yr+1){for(;n<ur.length;n++){const t=ur[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;ur.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function Nl(e){if(Fn.length){const r=[...new Set(Fn)].sort((n,t)=>Rt(n)-Rt(t));if(Fn.length=0,rn){rn.push(...r);return}for(rn=r,Dn=0;Dn<rn.length;Dn++){const n=rn[Dn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}rn=null,Dn=0}}const Rt=e=>e.id==null?e.flags&2?-1:1/0:e.id;function yl(e){try{for(yr=0;yr<ur.length;yr++){const r=ur[yr];r&&!(r.flags&8)&&(r.flags&4&&(r.flags&=-2),Ft(r,r.i,r.i?15:14),r.flags&4||(r.flags&=-2))}}finally{for(;yr<ur.length;yr++){const r=ur[yr];r&&(r.flags&=-2)}yr=-1,ur.length=0,Nl(),uo=null,(ur.length||Fn.length)&&yl()}}let nr=null,Ol=null;function fo(e){const r=nr;return nr=e,Ol=e&&e.type.__scopeId||null,r}function Hn(e,r=nr,n){if(!r||e._n)return e;const t=(...o)=>{t._d&&mo(-1);const i=fo(r);let a;try{a=e(...o)}finally{fo(i),t._d&&mo(1)}return a};return t._n=!0,t._c=!0,t._d=!0,t}function Dl(e,r){if(nr===null)return e;const n=Lo(nr),t=e.dirs||(e.dirs=[]);for(let o=0;o<r.length;o++){let[i,a,s,l=Ne]=r[o];i&&(Se(i)&&(i={mounted:i,updated:i}),i.deep&&zr(a),t.push({dir:i,instance:n,value:a,oldValue:void 0,arg:s,modifiers:l}))}return e}function fn(e,r,n,t){const o=e.dirs,i=r&&r.dirs;for(let a=0;a<o.length;a++){const s=o[a];i&&(s.oldValue=i[a].value);let l=s.dir[t];l&&($r(),xr(l,n,8,[e.el,s,e,r]),jr())}}function sn(e,r){if(rr){let n=rr.provides;const t=rr.parent&&rr.parent.provides;t===n&&(n=rr.provides=Object.create(t)),n[e]=r}}function qe(e,r,n=!1){const t=da();if(t||Bn){let o=Bn?Bn._context.provides:t?t.parent==null||t.ce?t.vnode.appContext&&t.vnode.appContext.provides:t.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return n&&Se(r)?r.call(t&&t.proxy):r}}const Ju=Symbol.for("v-scx"),Zu=()=>qe(Ju);function ra(e,r){return na(e,null,r)}function An(e,r,n){return na(e,r,n)}function na(e,r,n=Ne){const{immediate:t,deep:o,flush:i,once:a}=n,s=$e({},n),l=r&&t||!r&&i!=="post";let c;if(Yn){if(i==="sync"){const p=Zu();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=wr,p.resume=wr,p.pause=wr,p}}const d=rr;s.call=(p,g,h)=>xr(p,d,g,h);let u=!1;i==="post"?s.scheduler=p=>{ir(p,d&&d.suspense)}:i!=="sync"&&(u=!0,s.scheduler=(p,g)=>{g?p():ea(p)}),s.augmentJob=p=>{r&&(p.flags|=4),u&&(p.flags|=2,d&&(p.id=d.uid,p.i=d))};const m=qu(e,r,s);return Yn&&(c?c.push(m):l&&m()),m}function ef(e,r,n){const t=this.proxy,o=Fe(e)?e.includes(".")?wl(t,e):()=>t[e]:e.bind(t,t);let i;Se(r)?i=r:(i=r.handler,n=r);const a=Bt(this),s=na(o,i.bind(t),n);return a(),s}function wl(e,r){const n=r.split(".");return()=>{let t=e;for(let o=0;o<n.length&&t;o++)t=t[n[o]];return t}}const Ll=Symbol("_vte"),Ml=e=>e.__isTeleport,St=e=>e&&(e.disabled||e.disabled===""),Ia=e=>e&&(e.defer||e.defer===""),Na=e=>typeof SVGElement<"u"&&e instanceof SVGElement,ya=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Si=(e,r)=>{const n=e&&e.to;return Fe(n)?r?r(n):null:n},Ul={name:"Teleport",__isTeleport:!0,process(e,r,n,t,o,i,a,s,l,c){const{mc:d,pc:u,pbc:m,o:{insert:p,querySelector:g,createText:h,createComment:C}}=c,S=St(r.props);let{shapeFlag:v,children:A,dynamicChildren:x}=r;if(e==null){const P=r.el=h(""),w=r.anchor=h("");p(P,n,t),p(w,n,t);const F=(D,$)=>{v&16&&d(A,D,$,o,i,a,s,l)},z=()=>{const D=r.target=Si(r.props,g),$=Ci(D,r,h,p);D&&(a!=="svg"&&Na(D)?a="svg":a!=="mathml"&&ya(D)&&(a="mathml"),o&&o.isCE&&(o.ce._teleportTargets||(o.ce._teleportTargets=new Set)).add(D),S||(F(D,$),to(r,!1)))};S&&(F(n,w),to(r,!0)),Ia(r.props)?(r.el.__isMounted=!1,ir(()=>{z(),delete r.el.__isMounted},i)):z()}else{if(Ia(r.props)&&e.el.__isMounted===!1){ir(()=>{Ul.process(e,r,n,t,o,i,a,s,l,c)},i);return}r.el=e.el,r.targetStart=e.targetStart;const P=r.anchor=e.anchor,w=r.target=e.target,F=r.targetAnchor=e.targetAnchor,z=St(e.props),D=z?n:w,$=z?P:F;if(a==="svg"||Na(w)?a="svg":(a==="mathml"||ya(w))&&(a="mathml"),x?(m(e.dynamicChildren,x,D,o,i,a,s),la(e,r,!0)):l||u(e,r,D,$,o,i,a,s,!1),S)z?r.props&&e.props&&r.props.to!==e.props.to&&(r.props.to=e.props.to):Qt(r,n,P,c,1);else if((r.props&&r.props.to)!==(e.props&&e.props.to)){const J=r.target=Si(r.props,g);J&&Qt(r,J,null,c,0)}else z&&Qt(r,w,F,c,1);to(r,S)}},remove(e,r,n,{um:t,o:{remove:o}},i){const{shapeFlag:a,children:s,anchor:l,targetStart:c,targetAnchor:d,target:u,props:m}=e;if(u&&(o(c),o(d)),i&&o(l),a&16){const p=i||!St(m);for(let g=0;g<s.length;g++){const h=s[g];t(h,r,n,p,!!h.dynamicChildren)}}},move:Qt,hydrate:rf};function Qt(e,r,n,{o:{insert:t},m:o},i=2){i===0&&t(e.targetAnchor,r,n);const{el:a,anchor:s,shapeFlag:l,children:c,props:d}=e,u=i===2;if(u&&t(a,r,n),(!u||St(d))&&l&16)for(let m=0;m<c.length;m++)o(c[m],r,n,2);u&&t(s,r,n)}function rf(e,r,n,t,o,i,{o:{nextSibling:a,parentNode:s,querySelector:l,insert:c,createText:d}},u){function m(C,S){let v=S;for(;v;){if(v&&v.nodeType===8){if(v.data==="teleport start anchor")r.targetStart=v;else if(v.data==="teleport anchor"){r.targetAnchor=v,C._lpa=r.targetAnchor&&a(r.targetAnchor);break}}v=a(v)}}function p(C,S){S.anchor=u(a(C),S,s(C),n,t,o,i)}const g=r.target=Si(r.props,l),h=St(r.props);if(g){const C=g._lpa||g.firstChild;r.shapeFlag&16&&(h?(p(e,r),m(g,C),r.targetAnchor||Ci(g,r,d,c,s(e)===g?e:null)):(r.anchor=a(e),m(g,C),r.targetAnchor||Ci(g,r,d,c),u(C&&a(C),r,g,n,t,o,i))),to(r,h)}else h&&r.shapeFlag&16&&(p(e,r),r.targetStart=e,r.targetAnchor=a(e));return r.anchor&&a(r.anchor)}const nf=Ul;function to(e,r){const n=e.ctx;if(n&&n.ut){let t,o;for(r?(t=e.el,o=e.anchor):(t=e.targetStart,o=e.targetAnchor);t&&t!==o;)t.nodeType===1&&t.setAttribute("data-v-owner",n.uid),t=t.nextSibling;n.ut()}}function Ci(e,r,n,t,o=null){const i=r.targetStart=n(""),a=r.targetAnchor=n("");return i[Ll]=a,e&&(t(i,e,o),t(a,e,o)),a}const Or=Symbol("_leaveCb"),at=Symbol("_enterCb");function Fl(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Kn(()=>{e.isMounted=!0}),ia(()=>{e.isUnmounting=!0}),e}const Er=[Function,Array],Hl={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Er,onEnter:Er,onAfterEnter:Er,onEnterCancelled:Er,onBeforeLeave:Er,onLeave:Er,onAfterLeave:Er,onLeaveCancelled:Er,onBeforeAppear:Er,onAppear:Er,onAfterAppear:Er,onAppearCancelled:Er},kl=e=>{const r=e.subTree;return r.component?kl(r.component):r},tf={name:"BaseTransition",props:Hl,setup(e,{slots:r}){const n=da(),t=Fl();return()=>{const o=r.default&&ta(r.default(),!0);if(!o||!o.length)return;const i=Bl(o),a=_e(e),{mode:s}=a;if(t.isLeaving)return qo(i);const l=Oa(i);if(!l)return qo(i);let c=It(l,a,t,n,u=>c=u);l.type!==er&&xn(l,c);let d=n.subTree&&Oa(n.subTree);if(d&&d.type!==er&&!Sn(d,l)&&kl(n).type!==er){let u=It(d,a,t,n);if(xn(d,u),s==="out-in"&&l.type!==er)return t.isLeaving=!0,u.afterLeave=()=>{t.isLeaving=!1,n.job.flags&8||n.update(),delete u.afterLeave,d=void 0},qo(i);s==="in-out"&&l.type!==er?u.delayLeave=(m,p,g)=>{const h=zl(t,d);h[String(d.key)]=d,m[Or]=()=>{p(),m[Or]=void 0,delete c.delayedLeave,d=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,d=void 0}}:d=void 0}else d&&(d=void 0);return i}}};function Bl(e){let r=e[0];if(e.length>1){for(const n of e)if(n.type!==er){r=n;break}}return r}const of=tf;function zl(e,r){const{leavingVNodes:n}=e;let t=n.get(r.type);return t||(t=Object.create(null),n.set(r.type,t)),t}function It(e,r,n,t,o){const{appear:i,mode:a,persisted:s=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:d,onEnterCancelled:u,onBeforeLeave:m,onLeave:p,onAfterLeave:g,onLeaveCancelled:h,onBeforeAppear:C,onAppear:S,onAfterAppear:v,onAppearCancelled:A}=r,x=String(e.key),P=zl(n,e),w=(D,$)=>{D&&xr(D,t,9,$)},F=(D,$)=>{const J=$[1];w(D,$),ge(D)?D.every(T=>T.length<=1)&&J():D.length<=1&&J()},z={mode:a,persisted:s,beforeEnter(D){let $=l;if(!n.isMounted)if(i)$=C||l;else return;D[Or]&&D[Or](!0);const J=P[x];J&&Sn(e,J)&&J.el[Or]&&J.el[Or](),w($,[D])},enter(D){let $=c,J=d,T=u;if(!n.isMounted)if(i)$=S||c,J=v||d,T=A||u;else return;let H=!1;D[at]=j=>{H||(H=!0,j?w(T,[D]):w(J,[D]),z.delayedLeave&&z.delayedLeave(),D[at]=void 0)};const E=D[at].bind(null,!1);$?F($,[D,E]):E()},leave(D,$){const J=String(e.key);if(D[at]&&D[at](!0),n.isUnmounting)return $();w(m,[D]);let T=!1;D[Or]=E=>{T||(T=!0,$(),E?w(h,[D]):w(g,[D]),D[Or]=void 0,P[J]===e&&delete P[J])};const H=D[Or].bind(null,!1);P[J]=e,p?F(p,[D,H]):H()},clone(D){const $=It(D,r,n,t,o);return o&&o($),$}};return z}function qo(e){if(kt(e))return e=ln(e),e.children=null,e}function Oa(e){if(!kt(e))return Ml(e.type)&&e.children?Bl(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:r,children:n}=e;if(n){if(r&16)return n[0];if(r&32&&Se(n.default))return n.default()}}function xn(e,r){e.shapeFlag&6&&e.component?(e.transition=r,xn(e.component.subTree,r)):e.shapeFlag&128?(e.ssContent.transition=r.clone(e.ssContent),e.ssFallback.transition=r.clone(e.ssFallback)):e.transition=r}function ta(e,r=!1,n){let t=[],o=0;for(let i=0;i<e.length;i++){let a=e[i];const s=n==null?a.key:String(n)+String(a.key!=null?a.key:i);a.type===Ge?(a.patchFlag&128&&o++,t=t.concat(ta(a.children,r,s))):(r||a.type!==er)&&t.push(s!=null?ln(a,{key:s}):a)}if(o>1)for(let i=0;i<t.length;i++)t[i].patchFlag=-2;return t}function Xe(e,r){return Se(e)?$e({name:e.name},r,{setup:e}):e}function oa(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Da(e,r){let n;return!!((n=Object.getOwnPropertyDescriptor(e,r))&&!n.configurable)}const po=new WeakMap;function Ct(e,r,n,t,o=!1){if(ge(e)){e.forEach((h,C)=>Ct(h,r&&(ge(r)?r[C]:r),n,t,o));return}if(kn(t)&&!o){t.shapeFlag&512&&t.type.__asyncResolved&&t.component.subTree.component&&Ct(e,r,n,t.component.subTree);return}const i=t.shapeFlag&4?Lo(t.component):t.el,a=o?null:i,{i:s,r:l}=e,c=r&&r.r,d=s.refs===Ne?s.refs={}:s.refs,u=s.setupState,m=_e(u),p=u===Ne?el:h=>Da(d,h)?!1:xe(m,h),g=(h,C)=>!(C&&Da(d,C));if(c!=null&&c!==l){if(wa(r),Fe(c))d[c]=null,p(c)&&(u[c]=null);else if(Ve(c)){const h=r;g(c,h.k)&&(c.value=null),h.k&&(d[h.k]=null)}}if(Se(l))Ft(l,s,12,[a,d]);else{const h=Fe(l),C=Ve(l);if(h||C){const S=()=>{if(e.f){const v=h?p(l)?u[l]:d[l]:g()||!e.k?l.value:d[e.k];if(o)ge(v)&&ji(v,i);else if(ge(v))v.includes(i)||v.push(i);else if(h)d[l]=[i],p(l)&&(u[l]=d[l]);else{const A=[i];g(l,e.k)&&(l.value=A),e.k&&(d[e.k]=A)}}else h?(d[l]=a,p(l)&&(u[l]=a)):C&&(g(l,e.k)&&(l.value=a),e.k&&(d[e.k]=a))};if(a){const v=()=>{S(),po.delete(e)};v.id=-1,po.set(e,v),ir(v,n)}else wa(e),S()}}}function wa(e){const r=po.get(e);r&&(r.flags|=8,po.delete(e))}const La=e=>e.nodeType===8;Ro().requestIdleCallback;Ro().cancelIdleCallback;function af(e,r){if(La(e)&&e.data==="["){let n=1,t=e.nextSibling;for(;t;){if(t.nodeType===1){if(r(t)===!1)break}else if(La(t))if(t.data==="]"){if(--n===0)break}else t.data==="["&&n++;t=t.nextSibling}}else r(e)}const kn=e=>!!e.type.__asyncLoader;function De(e){Se(e)&&(e={loader:e});const{loader:r,loadingComponent:n,errorComponent:t,delay:o=200,hydrate:i,timeout:a,suspensible:s=!0,onError:l}=e;let c=null,d,u=0;const m=()=>(u++,c=null,p()),p=()=>{let g;return c||(g=c=r().catch(h=>{if(h=h instanceof Error?h:new Error(String(h)),l)return new Promise((C,S)=>{l(h,()=>C(m()),()=>S(h),u+1)});throw h}).then(h=>g!==c&&c?c:(h&&(h.__esModule||h[Symbol.toStringTag]==="Module")&&(h=h.default),d=h,h)))};return Xe({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(g,h,C){let S=!1;(h.bu||(h.bu=[])).push(()=>S=!0);const v=()=>{S||C()},A=i?()=>{const x=i(v,P=>af(g,P));x&&(h.bum||(h.bum=[])).push(x)}:v;d?A():p().then(()=>!h.isUnmounted&&A())},get __asyncResolved(){return d},setup(){const g=rr;if(oa(g),d)return()=>Jt(d,g);const h=A=>{c=null,Ht(A,g,13,!t)};if(s&&g.suspense||Yn)return p().then(A=>()=>Jt(A,g)).catch(A=>(h(A),()=>t?Ue(t,{error:A}):null));const C=Le(!1),S=Le(),v=Le(!!o);return o&&setTimeout(()=>{v.value=!1},o),a!=null&&setTimeout(()=>{if(!C.value&&!S.value){const A=new Error(`Async component timed out after ${a}ms.`);h(A),S.value=A}},a),p().then(()=>{C.value=!0,g.parent&&kt(g.parent.vnode)&&g.parent.update()}).catch(A=>{h(A),S.value=A}),()=>{if(C.value&&d)return Jt(d,g);if(S.value&&t)return Ue(t,{error:S.value});if(n&&!v.value)return Jt(n,g)}}})}function Jt(e,r){const{ref:n,props:t,children:o,ce:i}=r.vnode,a=Ue(e,t,o);return a.ref=n,a.ce=i,delete r.vnode.ce,a}const kt=e=>e.type.__isKeepAlive;function sf(e,r){Wl(e,"a",r)}function lf(e,r){Wl(e,"da",r)}function Wl(e,r,n=rr){const t=e.__wdc||(e.__wdc=()=>{let o=n;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(yo(r,t,n),n){let o=n.parent;for(;o&&o.parent;)kt(o.parent.vnode)&&cf(t,r,n,o),o=o.parent}}function cf(e,r,n,t){const o=yo(r,e,t,!0);jl(()=>{ji(t[r],o)},n)}function yo(e,r,n=rr,t=!1){if(n){const o=n[e]||(n[e]=[]),i=r.__weh||(r.__weh=(...a)=>{$r();const s=Bt(n),l=xr(r,n,e,a);return s(),jr(),l});return t?o.unshift(i):o.push(i),i}}const Vr=e=>(r,n=rr)=>{(!Yn||e==="sp")&&yo(e,(...t)=>r(...t),n)},Oo=Vr("bm"),Kn=Vr("m"),df=Vr("bu"),$l=Vr("u"),ia=Vr("bum"),jl=Vr("um"),uf=Vr("sp"),ff=Vr("rtg"),pf=Vr("rtc");function hf(e,r=rr){yo("ec",e,r)}const Yl="components";function mf(e,r){return Vl(Yl,e,!0,r)||e}const Gl=Symbol.for("v-ndc");function gf(e){return Fe(e)?Vl(Yl,e,!1)||e:e||Gl}function Vl(e,r,n=!0,t=!1){const o=nr||rr;if(o){const i=o.type;{const s=rp(i,!1);if(s&&(s===r||s===br(r)||s===Po(br(r))))return i}const a=Ma(o[e]||i[e],r)||Ma(o.appContext[e],r);return!a&&t?i:a}}function Ma(e,r){return e&&(e[r]||e[br(r)]||e[Po(br(r))])}function Xo(e,r,n,t){let o;const i=n,a=ge(e);if(a||Fe(e)){const s=a&&_n(e);let l=!1,c=!1;s&&(l=!Sr(e),c=Yr(e),e=Io(e)),o=new Array(e.length);for(let d=0,u=e.length;d<u;d++)o[d]=r(l?c?Wn(Tr(e[d])):Tr(e[d]):e[d],d,void 0,i)}else if(typeof e=="number"){o=new Array(e);for(let s=0;s<e;s++)o[s]=r(s+1,s,void 0,i)}else if(Ae(e))if(e[Symbol.iterator])o=Array.from(e,(s,l)=>r(s,l,void 0,i));else{const s=Object.keys(e);o=new Array(s.length);for(let l=0,c=s.length;l<c;l++){const d=s[l];o[l]=r(e[d],d,l,i)}}else o=[];return o}function Zb(e,r,n={},t,o){if(nr.ce||nr.parent&&kn(nr.parent)&&nr.parent.ce){const c=Object.keys(n).length>0;return Ke(),$n(Ge,null,[Ue("slot",n,t)],c?-2:64)}let i=e[r];i&&i._c&&(i._d=!1),Ke();const a=i&&ql(i(n)),s=n.key||a&&a.key,l=$n(Ge,{key:(s&&!Ar(s)?s:`_${r}`)+(!a&&t?"_fb":"")},a||[],a&&e._===1?64:-2);return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),i&&i._c&&(i._d=!0),l}function ql(e){return e.some(r=>jn(r)?!(r.type===er||r.type===Ge&&!ql(r.children)):!0)?e:null}const Ei=e=>e?pc(e)?Lo(e):Ei(e.parent):null,Et=$e(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Ei(e.parent),$root:e=>Ei(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Kl(e),$forceUpdate:e=>e.f||(e.f=()=>{ea(e.update)}),$nextTick:e=>e.n||(e.n=Zi.bind(e.proxy)),$watch:e=>ef.bind(e)}),Ko=(e,r)=>e!==Ne&&!e.__isScriptSetup&&xe(e,r),Sf={get({_:e},r){if(r==="__v_skip")return!0;const{ctx:n,setupState:t,data:o,props:i,accessCache:a,type:s,appContext:l}=e;if(r[0]!=="$"){const m=a[r];if(m!==void 0)switch(m){case 1:return t[r];case 2:return o[r];case 4:return n[r];case 3:return i[r]}else{if(Ko(t,r))return a[r]=1,t[r];if(o!==Ne&&xe(o,r))return a[r]=2,o[r];if(xe(i,r))return a[r]=3,i[r];if(n!==Ne&&xe(n,r))return a[r]=4,n[r];vi&&(a[r]=0)}}const c=Et[r];let d,u;if(c)return r==="$attrs"&&ar(e.attrs,"get",""),c(e);if((d=s.__cssModules)&&(d=d[r]))return d;if(n!==Ne&&xe(n,r))return a[r]=4,n[r];if(u=l.config.globalProperties,xe(u,r))return u[r]},set({_:e},r,n){const{data:t,setupState:o,ctx:i}=e;return Ko(o,r)?(o[r]=n,!0):t!==Ne&&xe(t,r)?(t[r]=n,!0):xe(e.props,r)||r[0]==="$"&&r.slice(1)in e?!1:(i[r]=n,!0)},has({_:{data:e,setupState:r,accessCache:n,ctx:t,appContext:o,props:i,type:a}},s){let l;return!!(n[s]||e!==Ne&&s[0]!=="$"&&xe(e,s)||Ko(r,s)||xe(i,s)||xe(t,s)||xe(Et,s)||xe(o.config.globalProperties,s)||(l=a.__cssModules)&&l[s])},defineProperty(e,r,n){return n.get!=null?e._.accessCache[r]=0:xe(n,"value")&&this.set(e,r,n.value,null),Reflect.defineProperty(e,r,n)}};function Ua(e){return ge(e)?e.reduce((r,n)=>(r[n]=null,r),{}):e}let vi=!0;function Cf(e){const r=Kl(e),n=e.proxy,t=e.ctx;vi=!1,r.beforeCreate&&Fa(r.beforeCreate,e,"bc");const{data:o,computed:i,methods:a,watch:s,provide:l,inject:c,created:d,beforeMount:u,mounted:m,beforeUpdate:p,updated:g,activated:h,deactivated:C,beforeDestroy:S,beforeUnmount:v,destroyed:A,unmounted:x,render:P,renderTracked:w,renderTriggered:F,errorCaptured:z,serverPrefetch:D,expose:$,inheritAttrs:J,components:T,directives:H,filters:E}=r;if(c&&Ef(c,t,null),a)for(const V in a){const te=a[V];Se(te)&&(t[V]=te.bind(n))}if(o){const V=o.call(n,n);Ae(V)&&(e.data=Mt(V))}if(vi=!0,i)for(const V in i){const te=i[V],K=Se(te)?te.bind(n,n):Se(te.get)?te.get.bind(n,n):wr,ue=!Se(te)&&Se(te.set)?te.set.bind(n):wr,W=Ee({get:K,set:ue});Object.defineProperty(t,V,{enumerable:!0,configurable:!0,get:()=>W.value,set:k=>W.value=k})}if(s)for(const V in s)Xl(s[V],t,n,V);if(l){const V=Se(l)?l.call(n):l;Reflect.ownKeys(V).forEach(te=>{sn(te,V[te])})}d&&Fa(d,e,"c");function ae(V,te){ge(te)?te.forEach(K=>V(K.bind(n))):te&&V(te.bind(n))}if(ae(Oo,u),ae(Kn,m),ae(df,p),ae($l,g),ae(sf,h),ae(lf,C),ae(hf,z),ae(pf,w),ae(ff,F),ae(ia,v),ae(jl,x),ae(uf,D),ge($))if($.length){const V=e.exposed||(e.exposed={});$.forEach(te=>{Object.defineProperty(V,te,{get:()=>n[te],set:K=>n[te]=K,enumerable:!0})})}else e.exposed||(e.exposed={});P&&e.render===wr&&(e.render=P),J!=null&&(e.inheritAttrs=J),T&&(e.components=T),H&&(e.directives=H),D&&oa(e)}function Ef(e,r,n=wr){ge(e)&&(e=bi(e));for(const t in e){const o=e[t];let i;Ae(o)?"default"in o?i=qe(o.from||t,o.default,!0):i=qe(o.from||t):i=qe(o),Ve(i)?Object.defineProperty(r,t,{enumerable:!0,configurable:!0,get:()=>i.value,set:a=>i.value=a}):r[t]=i}}function Fa(e,r,n){xr(ge(e)?e.map(t=>t.bind(r.proxy)):e.bind(r.proxy),r,n)}function Xl(e,r,n,t){let o=t.includes(".")?wl(n,t):()=>n[t];if(Fe(e)){const i=r[e];Se(i)&&An(o,i)}else if(Se(e))An(o,e.bind(n));else if(Ae(e))if(ge(e))e.forEach(i=>Xl(i,r,n,t));else{const i=Se(e.handler)?e.handler.bind(n):r[e.handler];Se(i)&&An(o,i,e)}}function Kl(e){const r=e.type,{mixins:n,extends:t}=r,{mixins:o,optionsCache:i,config:{optionMergeStrategies:a}}=e.appContext,s=i.get(r);let l;return s?l=s:!o.length&&!n&&!t?l=r:(l={},o.length&&o.forEach(c=>ho(l,c,a,!0)),ho(l,r,a)),Ae(r)&&i.set(r,l),l}function ho(e,r,n,t=!1){const{mixins:o,extends:i}=r;i&&ho(e,i,n,!0),o&&o.forEach(a=>ho(e,a,n,!0));for(const a in r)if(!(t&&a==="expose")){const s=vf[a]||n&&n[a];e[a]=s?s(e[a],r[a]):r[a]}return e}const vf={data:Ha,props:ka,emits:ka,methods:ut,computed:ut,beforeCreate:cr,created:cr,beforeMount:cr,mounted:cr,beforeUpdate:cr,updated:cr,beforeDestroy:cr,beforeUnmount:cr,destroyed:cr,unmounted:cr,activated:cr,deactivated:cr,errorCaptured:cr,serverPrefetch:cr,components:ut,directives:ut,watch:_f,provide:Ha,inject:bf};function Ha(e,r){return r?e?function(){return $e(Se(e)?e.call(this,this):e,Se(r)?r.call(this,this):r)}:r:e}function bf(e,r){return ut(bi(e),bi(r))}function bi(e){if(ge(e)){const r={};for(let n=0;n<e.length;n++)r[e[n]]=e[n];return r}return e}function cr(e,r){return e?[...new Set([].concat(e,r))]:r}function ut(e,r){return e?$e(Object.create(null),e,r):r}function ka(e,r){return e?ge(e)&&ge(r)?[...new Set([...e,...r])]:$e(Object.create(null),Ua(e),Ua(r??{})):r}function _f(e,r){if(!e)return r;if(!r)return e;const n=$e(Object.create(null),e);for(const t in r)n[t]=cr(e[t],r[t]);return n}function Ql(){return{app:null,config:{isNativeTag:el,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Af=0;function Tf(e,r){return function(t,o=null){Se(t)||(t=$e({},t)),o!=null&&!Ae(o)&&(o=null);const i=Ql(),a=new WeakSet,s=[];let l=!1;const c=i.app={_uid:Af++,_component:t,_props:o,_container:null,_context:i,_instance:null,version:tp,get config(){return i.config},set config(d){},use(d,...u){return a.has(d)||(d&&Se(d.install)?(a.add(d),d.install(c,...u)):Se(d)&&(a.add(d),d(c,...u))),c},mixin(d){return i.mixins.includes(d)||i.mixins.push(d),c},component(d,u){return u?(i.components[d]=u,c):i.components[d]},directive(d,u){return u?(i.directives[d]=u,c):i.directives[d]},mount(d,u,m){if(!l){const p=c._ceVNode||Ue(t,o);return p.appContext=i,m===!0?m="svg":m===!1&&(m=void 0),e(p,d,m),l=!0,c._container=d,d.__vue_app__=c,Lo(p.component)}},onUnmount(d){s.push(d)},unmount(){l&&(xr(s,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(d,u){return i.provides[d]=u,c},runWithContext(d){const u=Bn;Bn=c;try{return d()}finally{Bn=u}}};return c}}let Bn=null;const xf=(e,r)=>r==="modelValue"||r==="model-value"?e.modelModifiers:e[`${r}Modifiers`]||e[`${br(r)}Modifiers`]||e[`${Rn(r)}Modifiers`];function Pf(e,r,...n){if(e.isUnmounted)return;const t=e.vnode.props||Ne;let o=n;const i=r.startsWith("update:"),a=i&&xf(t,r.slice(7));a&&(a.trim&&(o=n.map(d=>Fe(d)?d.trim():d)),a.number&&(o=n.map(Yi)));let s,l=t[s=$o(r)]||t[s=$o(br(r))];!l&&i&&(l=t[s=$o(Rn(r))]),l&&xr(l,e,6,o);const c=t[s+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,xr(c,e,6,o)}}const Rf=new WeakMap;function Jl(e,r,n=!1){const t=n?Rf:r.emitsCache,o=t.get(e);if(o!==void 0)return o;const i=e.emits;let a={},s=!1;if(!Se(e)){const l=c=>{const d=Jl(c,r,!0);d&&(s=!0,$e(a,d))};!n&&r.mixins.length&&r.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!i&&!s?(Ae(e)&&t.set(e,null),null):(ge(i)?i.forEach(l=>a[l]=null):$e(a,i),Ae(e)&&t.set(e,a),a)}function Do(e,r){return!e||!Ao(r)?!1:(r=r.slice(2).replace(/Once$/,""),xe(e,r[0].toLowerCase()+r.slice(1))||xe(e,Rn(r))||xe(e,r))}function Ba(e){const{type:r,vnode:n,proxy:t,withProxy:o,propsOptions:[i],slots:a,attrs:s,emit:l,render:c,renderCache:d,props:u,data:m,setupState:p,ctx:g,inheritAttrs:h}=e,C=fo(e);let S,v;try{if(n.shapeFlag&4){const x=o||t,P=x;S=Dr(c.call(P,x,d,u,p,m,g)),v=s}else{const x=r;S=Dr(x.length>1?x(u,{attrs:s,slots:a,emit:l}):x(u,null)),v=r.props?s:If(s)}}catch(x){vt.length=0,Ht(x,e,1),S=Ue(er)}let A=S;if(v&&h!==!1){const x=Object.keys(v),{shapeFlag:P}=A;x.length&&P&7&&(i&&x.some($i)&&(v=Nf(v,i)),A=ln(A,v,!1,!0))}return n.dirs&&(A=ln(A,null,!1,!0),A.dirs=A.dirs?A.dirs.concat(n.dirs):n.dirs),n.transition&&xn(A,n.transition),S=A,fo(C),S}const If=e=>{let r;for(const n in e)(n==="class"||n==="style"||Ao(n))&&((r||(r={}))[n]=e[n]);return r},Nf=(e,r)=>{const n={};for(const t in e)(!$i(t)||!(t.slice(9)in r))&&(n[t]=e[t]);return n};function yf(e,r,n){const{props:t,children:o,component:i}=e,{props:a,children:s,patchFlag:l}=r,c=i.emitsOptions;if(r.dirs||r.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return t?za(t,a,c):!!a;if(l&8){const d=r.dynamicProps;for(let u=0;u<d.length;u++){const m=d[u];if(Zl(a,t,m)&&!Do(c,m))return!0}}}else return(o||s)&&(!s||!s.$stable)?!0:t===a?!1:t?a?za(t,a,c):!0:!!a;return!1}function za(e,r,n){const t=Object.keys(r);if(t.length!==Object.keys(e).length)return!0;for(let o=0;o<t.length;o++){const i=t[o];if(Zl(r,e,i)&&!Do(n,i))return!0}return!1}function Zl(e,r,n){const t=e[n],o=r[n];return n==="style"&&Ae(t)&&Ae(o)?!Gi(t,o):t!==o}function Of({vnode:e,parent:r},n){for(;r;){const t=r.subTree;if(t.suspense&&t.suspense.activeBranch===e&&(t.el=e.el),t===e)(e=r.vnode).el=n,r=r.parent;else break}}const ec={},rc=()=>Object.create(ec),nc=e=>Object.getPrototypeOf(e)===ec;function Df(e,r,n,t=!1){const o={},i=rc();e.propsDefaults=Object.create(null),tc(e,r,o,i);for(const a in e.propsOptions[0])a in o||(o[a]=void 0);n?e.props=t?o:Al(o):e.type.props?e.props=o:e.props=i,e.attrs=i}function wf(e,r,n,t){const{props:o,attrs:i,vnode:{patchFlag:a}}=e,s=_e(o),[l]=e.propsOptions;let c=!1;if((t||a>0)&&!(a&16)){if(a&8){const d=e.vnode.dynamicProps;for(let u=0;u<d.length;u++){let m=d[u];if(Do(e.emitsOptions,m))continue;const p=r[m];if(l)if(xe(i,m))p!==i[m]&&(i[m]=p,c=!0);else{const g=br(m);o[g]=_i(l,s,g,p,e,!1)}else p!==i[m]&&(i[m]=p,c=!0)}}}else{tc(e,r,o,i)&&(c=!0);let d;for(const u in s)(!r||!xe(r,u)&&((d=Rn(u))===u||!xe(r,d)))&&(l?n&&(n[u]!==void 0||n[d]!==void 0)&&(o[u]=_i(l,s,u,void 0,e,!0)):delete o[u]);if(i!==s)for(const u in i)(!r||!xe(r,u))&&(delete i[u],c=!0)}c&&Br(e.attrs,"set","")}function tc(e,r,n,t){const[o,i]=e.propsOptions;let a=!1,s;if(r)for(let l in r){if(ht(l))continue;const c=r[l];let d;o&&xe(o,d=br(l))?!i||!i.includes(d)?n[d]=c:(s||(s={}))[d]=c:Do(e.emitsOptions,l)||(!(l in t)||c!==t[l])&&(t[l]=c,a=!0)}if(i){const l=_e(n),c=s||Ne;for(let d=0;d<i.length;d++){const u=i[d];n[u]=_i(o,l,u,c[u],e,!xe(c,u))}}return a}function _i(e,r,n,t,o,i){const a=e[n];if(a!=null){const s=xe(a,"default");if(s&&t===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&Se(l)){const{propsDefaults:c}=o;if(n in c)t=c[n];else{const d=Bt(o);t=c[n]=l.call(null,r),d()}}else t=l;o.ce&&o.ce._setProp(n,t)}a[0]&&(i&&!s?t=!1:a[1]&&(t===""||t===Rn(n))&&(t=!0))}return t}const Lf=new WeakMap;function oc(e,r,n=!1){const t=n?Lf:r.propsCache,o=t.get(e);if(o)return o;const i=e.props,a={},s=[];let l=!1;if(!Se(e)){const d=u=>{l=!0;const[m,p]=oc(u,r,!0);$e(a,m),p&&s.push(...p)};!n&&r.mixins.length&&r.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}if(!i&&!l)return Ae(e)&&t.set(e,Mn),Mn;if(ge(i))for(let d=0;d<i.length;d++){const u=br(i[d]);Wa(u)&&(a[u]=Ne)}else if(i)for(const d in i){const u=br(d);if(Wa(u)){const m=i[d],p=a[u]=ge(m)||Se(m)?{type:m}:$e({},m),g=p.type;let h=!1,C=!0;if(ge(g))for(let S=0;S<g.length;++S){const v=g[S],A=Se(v)&&v.name;if(A==="Boolean"){h=!0;break}else A==="String"&&(C=!1)}else h=Se(g)&&g.name==="Boolean";p[0]=h,p[1]=C,(h||xe(p,"default"))&&s.push(u)}}const c=[a,s];return Ae(e)&&t.set(e,c),c}function Wa(e){return e[0]!=="$"&&!ht(e)}const aa=e=>e==="_"||e==="_ctx"||e==="$stable",sa=e=>ge(e)?e.map(Dr):[Dr(e)],Mf=(e,r,n)=>{if(r._n)return r;const t=Hn((...o)=>sa(r(...o)),n);return t._c=!1,t},ic=(e,r,n)=>{const t=e._ctx;for(const o in e){if(aa(o))continue;const i=e[o];if(Se(i))r[o]=Mf(o,i,t);else if(i!=null){const a=sa(i);r[o]=()=>a}}},ac=(e,r)=>{const n=sa(r);e.slots.default=()=>n},sc=(e,r,n)=>{for(const t in r)(n||!aa(t))&&(e[t]=r[t])},Uf=(e,r,n)=>{const t=e.slots=rc();if(e.vnode.shapeFlag&32){const o=r._;o?(sc(t,r,n),n&&il(t,"_",o,!0)):ic(r,t)}else r&&ac(e,r)},Ff=(e,r,n)=>{const{vnode:t,slots:o}=e;let i=!0,a=Ne;if(t.shapeFlag&32){const s=r._;s?n&&s===1?i=!1:sc(o,r,n):(i=!r.$stable,ic(r,o)),a=r}else r&&(ac(e,r),a={default:1});if(i)for(const s in o)!aa(s)&&a[s]==null&&delete o[s]},ir=Wf;function Hf(e){return kf(e)}function kf(e,r){const n=Ro();n.__VUE__=!0;const{insert:t,remove:o,patchProp:i,createElement:a,createText:s,createComment:l,setText:c,setElementText:d,parentNode:u,nextSibling:m,setScopeId:p=wr,insertStaticContent:g}=e,h=(R,y,f,O=null,N=null,b=null,_=void 0,I=null,U=!!y.dynamicChildren)=>{if(R===y)return;R&&!Sn(R,y)&&(O=G(R),k(R,N,b,!0),R=null),y.patchFlag===-2&&(U=!1,y.dynamicChildren=null);const{type:M,ref:L,shapeFlag:B}=y;switch(M){case wo:C(R,y,f,O);break;case er:S(R,y,f,O);break;case oo:R==null&&v(y,f,O,_);break;case Ge:T(R,y,f,O,N,b,_,I,U);break;default:B&1?P(R,y,f,O,N,b,_,I,U):B&6?H(R,y,f,O,N,b,_,I,U):(B&64||B&128)&&M.process(R,y,f,O,N,b,_,I,U,ie)}L!=null&&N?Ct(L,R&&R.ref,b,y||R,!y):L==null&&R&&R.ref!=null&&Ct(R.ref,null,b,R,!0)},C=(R,y,f,O)=>{if(R==null)t(y.el=s(y.children),f,O);else{const N=y.el=R.el;y.children!==R.children&&c(N,y.children)}},S=(R,y,f,O)=>{R==null?t(y.el=l(y.children||""),f,O):y.el=R.el},v=(R,y,f,O)=>{[R.el,R.anchor]=g(R.children,y,f,O,R.el,R.anchor)},A=({el:R,anchor:y},f,O)=>{let N;for(;R&&R!==y;)N=m(R),t(R,f,O),R=N;t(y,f,O)},x=({el:R,anchor:y})=>{let f;for(;R&&R!==y;)f=m(R),o(R),R=f;o(y)},P=(R,y,f,O,N,b,_,I,U)=>{if(y.type==="svg"?_="svg":y.type==="math"&&(_="mathml"),R==null)w(y,f,O,N,b,_,I,U);else{const M=R.el&&R.el._isVueCE?R.el:null;try{M&&M._beginPatch(),D(R,y,N,b,_,I,U)}finally{M&&M._endPatch()}}},w=(R,y,f,O,N,b,_,I)=>{let U,M;const{props:L,shapeFlag:B,transition:q,dirs:Y}=R;if(U=R.el=a(R.type,b,L&&L.is,L),B&8?d(U,R.children):B&16&&z(R.children,U,null,O,N,Qo(R,b),_,I),Y&&fn(R,null,O,"created"),F(U,R,R.scopeId,_,O),L){for(const he in L)he!=="value"&&!ht(he)&&i(U,he,null,L[he],b,O);"value"in L&&i(U,"value",null,L.value,b),(M=L.onVnodeBeforeMount)&&Rr(M,O,R)}Y&&fn(R,null,O,"beforeMount");const ee=Bf(N,q);ee&&q.beforeEnter(U),t(U,y,f),((M=L&&L.onVnodeMounted)||ee||Y)&&ir(()=>{M&&Rr(M,O,R),ee&&q.enter(U),Y&&fn(R,null,O,"mounted")},N)},F=(R,y,f,O,N)=>{if(f&&p(R,f),O)for(let b=0;b<O.length;b++)p(R,O[b]);if(N){let b=N.subTree;if(y===b||dc(b.type)&&(b.ssContent===y||b.ssFallback===y)){const _=N.vnode;F(R,_,_.scopeId,_.slotScopeIds,N.parent)}}},z=(R,y,f,O,N,b,_,I,U=0)=>{for(let M=U;M<R.length;M++){const L=R[M]=I?kr(R[M]):Dr(R[M]);h(null,L,y,f,O,N,b,_,I)}},D=(R,y,f,O,N,b,_)=>{const I=y.el=R.el;let{patchFlag:U,dynamicChildren:M,dirs:L}=y;U|=R.patchFlag&16;const B=R.props||Ne,q=y.props||Ne;let Y;if(f&&pn(f,!1),(Y=q.onVnodeBeforeUpdate)&&Rr(Y,f,y,R),L&&fn(y,R,f,"beforeUpdate"),f&&pn(f,!0),(B.innerHTML&&q.innerHTML==null||B.textContent&&q.textContent==null)&&d(I,""),M?$(R.dynamicChildren,M,I,f,O,Qo(y,N),b):_||te(R,y,I,null,f,O,Qo(y,N),b,!1),U>0){if(U&16)J(I,B,q,f,N);else if(U&2&&B.class!==q.class&&i(I,"class",null,q.class,N),U&4&&i(I,"style",B.style,q.style,N),U&8){const ee=y.dynamicProps;for(let he=0;he<ee.length;he++){const ce=ee[he],Re=B[ce],ze=q[ce];(ze!==Re||ce==="value")&&i(I,ce,Re,ze,N,f)}}U&1&&R.children!==y.children&&d(I,y.children)}else!_&&M==null&&J(I,B,q,f,N);((Y=q.onVnodeUpdated)||L)&&ir(()=>{Y&&Rr(Y,f,y,R),L&&fn(y,R,f,"updated")},O)},$=(R,y,f,O,N,b,_)=>{for(let I=0;I<y.length;I++){const U=R[I],M=y[I],L=U.el&&(U.type===Ge||!Sn(U,M)||U.shapeFlag&198)?u(U.el):f;h(U,M,L,null,O,N,b,_,!0)}},J=(R,y,f,O,N)=>{if(y!==f){if(y!==Ne)for(const b in y)!ht(b)&&!(b in f)&&i(R,b,y[b],null,N,O);for(const b in f){if(ht(b))continue;const _=f[b],I=y[b];_!==I&&b!=="value"&&i(R,b,I,_,N,O)}"value"in f&&i(R,"value",y.value,f.value,N)}},T=(R,y,f,O,N,b,_,I,U)=>{const M=y.el=R?R.el:s(""),L=y.anchor=R?R.anchor:s("");let{patchFlag:B,dynamicChildren:q,slotScopeIds:Y}=y;Y&&(I=I?I.concat(Y):Y),R==null?(t(M,f,O),t(L,f,O),z(y.children||[],f,L,N,b,_,I,U)):B>0&&B&64&&q&&R.dynamicChildren&&R.dynamicChildren.length===q.length?($(R.dynamicChildren,q,f,N,b,_,I),(y.key!=null||N&&y===N.subTree)&&la(R,y,!0)):te(R,y,f,L,N,b,_,I,U)},H=(R,y,f,O,N,b,_,I,U)=>{y.slotScopeIds=I,R==null?y.shapeFlag&512?N.ctx.activate(y,f,O,_,U):E(y,f,O,N,b,_,U):j(R,y,U)},E=(R,y,f,O,N,b,_)=>{const I=R.component=Kf(R,O,N);if(kt(R)&&(I.ctx.renderer=ie),Qf(I,!1,_),I.asyncDep){if(N&&N.registerDep(I,ae,_),!R.el){const U=I.subTree=Ue(er);S(null,U,y,f),R.placeholder=U.el}}else ae(I,R,y,f,N,b,_)},j=(R,y,f)=>{const O=y.component=R.component;if(yf(R,y,f))if(O.asyncDep&&!O.asyncResolved){V(O,y,f);return}else O.next=y,O.update();else y.el=R.el,O.vnode=y},ae=(R,y,f,O,N,b,_)=>{const I=()=>{if(R.isMounted){let{next:B,bu:q,u:Y,parent:ee,vnode:he}=R;{const tr=lc(R);if(tr){B&&(B.el=he.el,V(R,B,_)),tr.asyncDep.then(()=>{ir(()=>{R.isUnmounted||M()},N)});return}}let ce=B,Re;pn(R,!1),B?(B.el=he.el,V(R,B,_)):B=he,q&&no(q),(Re=B.props&&B.props.onVnodeBeforeUpdate)&&Rr(Re,ee,B,he),pn(R,!0);const ze=Ba(R),ke=R.subTree;R.subTree=ze,h(ke,ze,u(ke.el),G(ke),R,N,b),B.el=ze.el,ce===null&&Of(R,ze.el),Y&&ir(Y,N),(Re=B.props&&B.props.onVnodeUpdated)&&ir(()=>Rr(Re,ee,B,he),N)}else{let B;const{el:q,props:Y}=y,{bm:ee,m:he,parent:ce,root:Re,type:ze}=R,ke=kn(y);pn(R,!1),ee&&no(ee),!ke&&(B=Y&&Y.onVnodeBeforeMount)&&Rr(B,ce,y),pn(R,!0);{Re.ce&&Re.ce._hasShadowRoot()&&Re.ce._injectChildStyle(ze);const tr=R.subTree=Ba(R);h(null,tr,f,O,R,N,b),y.el=tr.el}if(he&&ir(he,N),!ke&&(B=Y&&Y.onVnodeMounted)){const tr=y;ir(()=>Rr(B,ce,tr),N)}(y.shapeFlag&256||ce&&kn(ce.vnode)&&ce.vnode.shapeFlag&256)&&R.a&&ir(R.a,N),R.isMounted=!0,y=f=O=null}};R.scope.on();const U=R.effect=new cl(I);R.scope.off();const M=R.update=U.run.bind(U),L=R.job=U.runIfDirty.bind(U);L.i=R,L.id=R.uid,U.scheduler=()=>ea(L),pn(R,!0),M()},V=(R,y,f)=>{y.component=R;const O=R.vnode.props;R.vnode=y,R.next=null,wf(R,y.props,O,f),Ff(R,y.children,f),$r(),Ra(R),jr()},te=(R,y,f,O,N,b,_,I,U=!1)=>{const M=R&&R.children,L=R?R.shapeFlag:0,B=y.children,{patchFlag:q,shapeFlag:Y}=y;if(q>0){if(q&128){ue(M,B,f,O,N,b,_,I,U);return}else if(q&256){K(M,B,f,O,N,b,_,I,U);return}}Y&8?(L&16&&ve(M,N,b),B!==M&&d(f,B)):L&16?Y&16?ue(M,B,f,O,N,b,_,I,U):ve(M,N,b,!0):(L&8&&d(f,""),Y&16&&z(B,f,O,N,b,_,I,U))},K=(R,y,f,O,N,b,_,I,U)=>{R=R||Mn,y=y||Mn;const M=R.length,L=y.length,B=Math.min(M,L);let q;for(q=0;q<B;q++){const Y=y[q]=U?kr(y[q]):Dr(y[q]);h(R[q],Y,f,null,N,b,_,I,U)}M>L?ve(R,N,b,!0,!1,B):z(y,f,O,N,b,_,I,U,B)},ue=(R,y,f,O,N,b,_,I,U)=>{let M=0;const L=y.length;let B=R.length-1,q=L-1;for(;M<=B&&M<=q;){const Y=R[M],ee=y[M]=U?kr(y[M]):Dr(y[M]);if(Sn(Y,ee))h(Y,ee,f,null,N,b,_,I,U);else break;M++}for(;M<=B&&M<=q;){const Y=R[B],ee=y[q]=U?kr(y[q]):Dr(y[q]);if(Sn(Y,ee))h(Y,ee,f,null,N,b,_,I,U);else break;B--,q--}if(M>B){if(M<=q){const Y=q+1,ee=Y<L?y[Y].el:O;for(;M<=q;)h(null,y[M]=U?kr(y[M]):Dr(y[M]),f,ee,N,b,_,I,U),M++}}else if(M>q)for(;M<=B;)k(R[M],N,b,!0),M++;else{const Y=M,ee=M,he=new Map;for(M=ee;M<=q;M++){const Je=y[M]=U?kr(y[M]):Dr(y[M]);Je.key!=null&&he.set(Je.key,M)}let ce,Re=0;const ze=q-ee+1;let ke=!1,tr=0;const Ie=new Array(ze);for(M=0;M<ze;M++)Ie[M]=0;for(M=Y;M<=B;M++){const Je=R[M];if(Re>=ze){k(Je,N,b,!0);continue}let We;if(Je.key!=null)We=he.get(Je.key);else for(ce=ee;ce<=q;ce++)if(Ie[ce-ee]===0&&Sn(Je,y[ce])){We=ce;break}We===void 0?k(Je,N,b,!0):(Ie[We-ee]=M+1,We>=tr?tr=We:ke=!0,h(Je,y[We],f,null,N,b,_,I,U),Re++)}const un=ke?zf(Ie):Mn;for(ce=un.length-1,M=ze-1;M>=0;M--){const Je=ee+M,We=y[Je],tt=y[Je+1],Gt=Je+1<L?tt.el||cc(tt):O;Ie[M]===0?h(null,We,f,Gt,N,b,_,I,U):ke&&(ce<0||M!==un[ce]?W(We,f,Gt,2):ce--)}}},W=(R,y,f,O,N=null)=>{const{el:b,type:_,transition:I,children:U,shapeFlag:M}=R;if(M&6){W(R.component.subTree,y,f,O);return}if(M&128){R.suspense.move(y,f,O);return}if(M&64){_.move(R,y,f,ie);return}if(_===Ge){t(b,y,f);for(let B=0;B<U.length;B++)W(U[B],y,f,O);t(R.anchor,y,f);return}if(_===oo){A(R,y,f);return}if(O!==2&&M&1&&I)if(O===0)I.beforeEnter(b),t(b,y,f),ir(()=>I.enter(b),N);else{const{leave:B,delayLeave:q,afterLeave:Y}=I,ee=()=>{R.ctx.isUnmounted?o(b):t(b,y,f)},he=()=>{b._isLeaving&&b[Or](!0),B(b,()=>{ee(),Y&&Y()})};q?q(b,ee,he):he()}else t(b,y,f)},k=(R,y,f,O=!1,N=!1)=>{const{type:b,props:_,ref:I,children:U,dynamicChildren:M,shapeFlag:L,patchFlag:B,dirs:q,cacheIndex:Y}=R;if(B===-2&&(N=!1),I!=null&&($r(),Ct(I,null,f,R,!0),jr()),Y!=null&&(y.renderCache[Y]=void 0),L&256){y.ctx.deactivate(R);return}const ee=L&1&&q,he=!kn(R);let ce;if(he&&(ce=_&&_.onVnodeBeforeUnmount)&&Rr(ce,y,R),L&6)re(R.component,f,O);else{if(L&128){R.suspense.unmount(f,O);return}ee&&fn(R,null,y,"beforeUnmount"),L&64?R.type.remove(R,y,f,ie,O):M&&!M.hasOnce&&(b!==Ge||B>0&&B&64)?ve(M,y,f,!1,!0):(b===Ge&&B&384||!N&&L&16)&&ve(U,y,f),O&&fe(R)}(he&&(ce=_&&_.onVnodeUnmounted)||ee)&&ir(()=>{ce&&Rr(ce,y,R),ee&&fn(R,null,y,"unmounted")},f)},fe=R=>{const{type:y,el:f,anchor:O,transition:N}=R;if(y===Ge){oe(f,O);return}if(y===oo){x(R);return}const b=()=>{o(f),N&&!N.persisted&&N.afterLeave&&N.afterLeave()};if(R.shapeFlag&1&&N&&!N.persisted){const{leave:_,delayLeave:I}=N,U=()=>_(f,b);I?I(R.el,b,U):U()}else b()},oe=(R,y)=>{let f;for(;R!==y;)f=m(R),o(R),R=f;o(y)},re=(R,y,f)=>{const{bum:O,scope:N,job:b,subTree:_,um:I,m:U,a:M}=R;$a(U),$a(M),O&&no(O),N.stop(),b&&(b.flags|=8,k(_,R,y,f)),I&&ir(I,y),ir(()=>{R.isUnmounted=!0},y)},ve=(R,y,f,O=!1,N=!1,b=0)=>{for(let _=b;_<R.length;_++)k(R[_],y,f,O,N)},G=R=>{if(R.shapeFlag&6)return G(R.component.subTree);if(R.shapeFlag&128)return R.suspense.next();const y=m(R.anchor||R.el),f=y&&y[Ll];return f?m(f):y};let Q=!1;const X=(R,y,f)=>{let O;R==null?y._vnode&&(k(y._vnode,null,null,!0),O=y._vnode.component):h(y._vnode||null,R,y,null,null,null,f),y._vnode=R,Q||(Q=!0,Ra(O),Nl(),Q=!1)},ie={p:h,um:k,m:W,r:fe,mt:E,mc:z,pc:te,pbc:$,n:G,o:e};return{render:X,hydrate:void 0,createApp:Tf(X)}}function Qo({type:e,props:r},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&r&&r.encoding&&r.encoding.includes("html")?void 0:n}function pn({effect:e,job:r},n){n?(e.flags|=32,r.flags|=4):(e.flags&=-33,r.flags&=-5)}function Bf(e,r){return(!e||e&&!e.pendingBranch)&&r&&!r.persisted}function la(e,r,n=!1){const t=e.children,o=r.children;if(ge(t)&&ge(o))for(let i=0;i<t.length;i++){const a=t[i];let s=o[i];s.shapeFlag&1&&!s.dynamicChildren&&((s.patchFlag<=0||s.patchFlag===32)&&(s=o[i]=kr(o[i]),s.el=a.el),!n&&s.patchFlag!==-2&&la(a,s)),s.type===wo&&(s.patchFlag===-1&&(s=o[i]=kr(s)),s.el=a.el),s.type===er&&!s.el&&(s.el=a.el)}}function zf(e){const r=e.slice(),n=[0];let t,o,i,a,s;const l=e.length;for(t=0;t<l;t++){const c=e[t];if(c!==0){if(o=n[n.length-1],e[o]<c){r[t]=o,n.push(t);continue}for(i=0,a=n.length-1;i<a;)s=i+a>>1,e[n[s]]<c?i=s+1:a=s;c<e[n[i]]&&(i>0&&(r[t]=n[i-1]),n[i]=t)}}for(i=n.length,a=n[i-1];i-- >0;)n[i]=a,a=r[a];return n}function lc(e){const r=e.subTree.component;if(r)return r.asyncDep&&!r.asyncResolved?r:lc(r)}function $a(e){if(e)for(let r=0;r<e.length;r++)e[r].flags|=8}function cc(e){if(e.placeholder)return e.placeholder;const r=e.component;return r?cc(r.subTree):null}const dc=e=>e.__isSuspense;function Wf(e,r){r&&r.pendingBranch?ge(e)?r.effects.push(...e):r.effects.push(e):Qu(e)}const Ge=Symbol.for("v-fgt"),wo=Symbol.for("v-txt"),er=Symbol.for("v-cmt"),oo=Symbol.for("v-stc"),vt=[];let mr=null;function Ke(e=!1){vt.push(mr=e?null:[])}function $f(){vt.pop(),mr=vt[vt.length-1]||null}let Nt=1;function mo(e,r=!1){Nt+=e,e<0&&mr&&r&&(mr.hasOnce=!0)}function uc(e){return e.dynamicChildren=Nt>0?mr||Mn:null,$f(),Nt>0&&mr&&mr.push(e),e}function vr(e,r,n,t,o,i){return uc(Ce(e,r,n,t,o,i,!0))}function $n(e,r,n,t,o){return uc(Ue(e,r,n,t,o,!0))}function jn(e){return e?e.__v_isVNode===!0:!1}function Sn(e,r){return e.type===r.type&&e.key===r.key}const fc=({key:e})=>e??null,io=({ref:e,ref_key:r,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Fe(e)||Ve(e)||Se(e)?{i:nr,r:e,k:r,f:!!n}:e:null);function Ce(e,r=null,n=null,t=0,o=null,i=e===Ge?0:1,a=!1,s=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:r,key:r&&fc(r),ref:r&&io(r),scopeId:Ol,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:t,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:nr};return s?(ca(l,n),i&128&&e.normalize(l)):n&&(l.shapeFlag|=Fe(n)?8:16),Nt>0&&!a&&mr&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&mr.push(l),l}const Ue=jf;function jf(e,r=null,n=null,t=0,o=null,i=!1){if((!e||e===Gl)&&(e=er),jn(e)){const s=ln(e,r,!0);return n&&ca(s,n),Nt>0&&!i&&mr&&(s.shapeFlag&6?mr[mr.indexOf(e)]=s:mr.push(s)),s.patchFlag=-2,s}if(np(e)&&(e=e.__vccOpts),r){r=Yf(r);let{class:s,style:l}=r;s&&!Fe(s)&&(r.class=Tt(s)),Ae(l)&&(No(l)&&!ge(l)&&(l=$e({},l)),r.style=At(l))}const a=Fe(e)?1:dc(e)?128:Ml(e)?64:Ae(e)?4:Se(e)?2:0;return Ce(e,r,n,t,o,a,i,!0)}function Yf(e){return e?No(e)||nc(e)?$e({},e):e:null}function ln(e,r,n=!1,t=!1){const{props:o,ref:i,patchFlag:a,children:s,transition:l}=e,c=r?Vf(o||{},r):o,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&fc(c),ref:r&&r.ref?n&&i?ge(i)?i.concat(io(r)):[i,io(r)]:io(r):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:r&&e.type!==Ge?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&ln(e.ssContent),ssFallback:e.ssFallback&&ln(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&t&&xn(d,l.clone(d)),d}function go(e=" ",r=0){return Ue(wo,null,e,r)}function Gf(e,r){const n=Ue(oo,null,e);return n.staticCount=r,n}function Ai(e="",r=!1){return r?(Ke(),$n(er,null,e)):Ue(er,null,e)}function Dr(e){return e==null||typeof e=="boolean"?Ue(er):ge(e)?Ue(Ge,null,e.slice()):jn(e)?kr(e):Ue(wo,null,String(e))}function kr(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:ln(e)}function ca(e,r){let n=0;const{shapeFlag:t}=e;if(r==null)r=null;else if(ge(r))n=16;else if(typeof r=="object")if(t&65){const o=r.default;o&&(o._c&&(o._d=!1),ca(e,o()),o._c&&(o._d=!0));return}else{n=32;const o=r._;!o&&!nc(r)?r._ctx=nr:o===3&&nr&&(nr.slots._===1?r._=1:(r._=2,e.patchFlag|=1024))}else Se(r)?(r={default:r,_ctx:nr},n=32):(r=String(r),t&64?(n=16,r=[go(r)]):n=8);e.children=r,e.shapeFlag|=n}function Vf(...e){const r={};for(let n=0;n<e.length;n++){const t=e[n];for(const o in t)if(o==="class")r.class!==t.class&&(r.class=Tt([r.class,t.class]));else if(o==="style")r.style=At([r.style,t.style]);else if(Ao(o)){const i=r[o],a=t[o];a&&i!==a&&!(ge(i)&&i.includes(a))&&(r[o]=i?[].concat(i,a):a)}else o!==""&&(r[o]=t[o])}return r}function Rr(e,r,n,t=null){xr(e,r,7,[n,t])}const qf=Ql();let Xf=0;function Kf(e,r,n){const t=e.type,o=(r?r.appContext:e.appContext)||qf,i={uid:Xf++,vnode:e,type:t,parent:r,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Eu(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:r?r.provides:Object.create(o.provides),ids:r?r.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:oc(t,o),emitsOptions:Jl(t,o),emit:null,emitted:null,propsDefaults:Ne,inheritAttrs:t.inheritAttrs,ctx:Ne,data:Ne,props:Ne,attrs:Ne,slots:Ne,refs:Ne,setupState:Ne,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=r?r.root:i,i.emit=Pf.bind(null,i),e.ce&&e.ce(i),i}let rr=null;const da=()=>rr||nr;let So,Ti;{const e=Ro(),r=(n,t)=>{let o;return(o=e[n])||(o=e[n]=[]),o.push(t),i=>{o.length>1?o.forEach(a=>a(i)):o[0](i)}};So=r("__VUE_INSTANCE_SETTERS__",n=>rr=n),Ti=r("__VUE_SSR_SETTERS__",n=>Yn=n)}const Bt=e=>{const r=rr;return So(e),e.scope.on(),()=>{e.scope.off(),So(r)}},ja=()=>{rr&&rr.scope.off(),So(null)};function pc(e){return e.vnode.shapeFlag&4}let Yn=!1;function Qf(e,r=!1,n=!1){r&&Ti(r);const{props:t,children:o}=e.vnode,i=pc(e);Df(e,t,i,r),Uf(e,o,n||r);const a=i?Jf(e,r):void 0;return r&&Ti(!1),a}function Jf(e,r){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Sf);const{setup:t}=n;if(t){$r();const o=e.setupContext=t.length>1?ep(e):null,i=Bt(e),a=Ft(t,e,0,[e.props,o]),s=nl(a);if(jr(),i(),(s||e.sp)&&!kn(e)&&oa(e),s){if(a.then(ja,ja),r)return a.then(l=>{Ya(e,l)}).catch(l=>{Ht(l,e,0)});e.asyncDep=a}else Ya(e,a)}else hc(e)}function Ya(e,r,n){Se(r)?e.type.__ssrInlineRender?e.ssrRender=r:e.render=r:Ae(r)&&(e.setupState=Pl(r)),hc(e)}function hc(e,r,n){const t=e.type;e.render||(e.render=t.render||wr);{const o=Bt(e);$r();try{Cf(e)}finally{jr(),o()}}}const Zf={get(e,r){return ar(e,"get",""),e[r]}};function ep(e){const r=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Zf),slots:e.slots,emit:e.emit,expose:r}}function Lo(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Pl(gi(e.exposed)),{get(r,n){if(n in r)return r[n];if(n in Et)return Et[n](e)},has(r,n){return n in r||n in Et}})):e.proxy}function rp(e,r=!0){return Se(e)?e.displayName||e.name:e.name||r&&e.__name}function np(e){return Se(e)&&"__vccOpts"in e}const Ee=(e,r)=>Gu(e,r,Yn);function ne(e,r,n){try{mo(-1);const t=arguments.length;return t===2?Ae(r)&&!ge(r)?jn(r)?Ue(e,null,[r]):Ue(e,r):Ue(e,null,r):(t>3?n=Array.prototype.slice.call(arguments,2):t===3&&jn(n)&&(n=[n]),Ue(e,r,n))}finally{mo(1)}}const tp="3.5.28";/**
* @vue/runtime-dom v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let xi;const Ga=typeof window<"u"&&window.trustedTypes;if(Ga)try{xi=Ga.createPolicy("vue",{createHTML:e=>e})}catch{}const mc=xi?e=>xi.createHTML(e):e=>e,op="http://www.w3.org/2000/svg",ip="http://www.w3.org/1998/Math/MathML",Hr=typeof document<"u"?document:null,Va=Hr&&Hr.createElement("template"),ap={insert:(e,r,n)=>{r.insertBefore(e,n||null)},remove:e=>{const r=e.parentNode;r&&r.removeChild(e)},createElement:(e,r,n,t)=>{const o=r==="svg"?Hr.createElementNS(op,e):r==="mathml"?Hr.createElementNS(ip,e):n?Hr.createElement(e,{is:n}):Hr.createElement(e);return e==="select"&&t&&t.multiple!=null&&o.setAttribute("multiple",t.multiple),o},createText:e=>Hr.createTextNode(e),createComment:e=>Hr.createComment(e),setText:(e,r)=>{e.nodeValue=r},setElementText:(e,r)=>{e.textContent=r},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Hr.querySelector(e),setScopeId(e,r){e.setAttribute(r,"")},insertStaticContent(e,r,n,t,o,i){const a=n?n.previousSibling:r.lastChild;if(o&&(o===i||o.nextSibling))for(;r.insertBefore(o.cloneNode(!0),n),!(o===i||!(o=o.nextSibling)););else{Va.innerHTML=mc(t==="svg"?`<svg>${e}</svg>`:t==="mathml"?`<math>${e}</math>`:e);const s=Va.content;if(t==="svg"||t==="mathml"){const l=s.firstChild;for(;l.firstChild;)s.appendChild(l.firstChild);s.removeChild(l)}r.insertBefore(s,n)}return[a?a.nextSibling:r.firstChild,n?n.previousSibling:r.lastChild]}},Kr="transition",st="animation",Gn=Symbol("_vtc"),gc={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Sc=$e({},Hl,gc),sp=e=>(e.displayName="Transition",e.props=Sc,e),Cc=sp((e,{slots:r})=>ne(of,Ec(e),r)),hn=(e,r=[])=>{ge(e)?e.forEach(n=>n(...r)):e&&e(...r)},qa=e=>e?ge(e)?e.some(r=>r.length>1):e.length>1:!1;function Ec(e){const r={};for(const T in e)T in gc||(r[T]=e[T]);if(e.css===!1)return r;const{name:n="v",type:t,duration:o,enterFromClass:i=`${n}-enter-from`,enterActiveClass:a=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:l=i,appearActiveClass:c=a,appearToClass:d=s,leaveFromClass:u=`${n}-leave-from`,leaveActiveClass:m=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,g=lp(o),h=g&&g[0],C=g&&g[1],{onBeforeEnter:S,onEnter:v,onEnterCancelled:A,onLeave:x,onLeaveCancelled:P,onBeforeAppear:w=S,onAppear:F=v,onAppearCancelled:z=A}=r,D=(T,H,E,j)=>{T._enterCancelled=j,Zr(T,H?d:s),Zr(T,H?c:a),E&&E()},$=(T,H)=>{T._isLeaving=!1,Zr(T,u),Zr(T,p),Zr(T,m),H&&H()},J=T=>(H,E)=>{const j=T?F:v,ae=()=>D(H,T,E);hn(j,[H,ae]),Xa(()=>{Zr(H,T?l:i),Nr(H,T?d:s),qa(j)||Ka(H,t,h,ae)})};return $e(r,{onBeforeEnter(T){hn(S,[T]),Nr(T,i),Nr(T,a)},onBeforeAppear(T){hn(w,[T]),Nr(T,l),Nr(T,c)},onEnter:J(!1),onAppear:J(!0),onLeave(T,H){T._isLeaving=!0;const E=()=>$(T,H);Nr(T,u),T._enterCancelled?(Nr(T,m),Pi(T)):(Pi(T),Nr(T,m)),Xa(()=>{T._isLeaving&&(Zr(T,u),Nr(T,p),qa(x)||Ka(T,t,C,E))}),hn(x,[T,E])},onEnterCancelled(T){D(T,!1,void 0,!0),hn(A,[T])},onAppearCancelled(T){D(T,!0,void 0,!0),hn(z,[T])},onLeaveCancelled(T){$(T),hn(P,[T])}})}function lp(e){if(e==null)return null;if(Ae(e))return[Jo(e.enter),Jo(e.leave)];{const r=Jo(e);return[r,r]}}function Jo(e){return uu(e)}function Nr(e,r){r.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Gn]||(e[Gn]=new Set)).add(r)}function Zr(e,r){r.split(/\s+/).forEach(t=>t&&e.classList.remove(t));const n=e[Gn];n&&(n.delete(r),n.size||(e[Gn]=void 0))}function Xa(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let cp=0;function Ka(e,r,n,t){const o=e._endId=++cp,i=()=>{o===e._endId&&t()};if(n!=null)return setTimeout(i,n);const{type:a,timeout:s,propCount:l}=vc(e,r);if(!a)return t();const c=a+"end";let d=0;const u=()=>{e.removeEventListener(c,m),i()},m=p=>{p.target===e&&++d>=l&&u()};setTimeout(()=>{d<l&&u()},s+1),e.addEventListener(c,m)}function vc(e,r){const n=window.getComputedStyle(e),t=g=>(n[g]||"").split(", "),o=t(`${Kr}Delay`),i=t(`${Kr}Duration`),a=Qa(o,i),s=t(`${st}Delay`),l=t(`${st}Duration`),c=Qa(s,l);let d=null,u=0,m=0;r===Kr?a>0&&(d=Kr,u=a,m=i.length):r===st?c>0&&(d=st,u=c,m=l.length):(u=Math.max(a,c),d=u>0?a>c?Kr:st:null,m=d?d===Kr?i.length:l.length:0);const p=d===Kr&&/\b(?:transform|all)(?:,|$)/.test(t(`${Kr}Property`).toString());return{type:d,timeout:u,propCount:m,hasTransform:p}}function Qa(e,r){for(;e.length<r.length;)e=e.concat(e);return Math.max(...r.map((n,t)=>Ja(n)+Ja(e[t])))}function Ja(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Pi(e){return(e?e.ownerDocument:document).body.offsetHeight}function dp(e,r,n){const t=e[Gn];t&&(r=(r?[r,...t]:[...t]).join(" ")),r==null?e.removeAttribute("class"):n?e.setAttribute("class",r):e.className=r}const Co=Symbol("_vod"),bc=Symbol("_vsh"),up={name:"show",beforeMount(e,{value:r},{transition:n}){e[Co]=e.style.display==="none"?"":e.style.display,n&&r?n.beforeEnter(e):lt(e,r)},mounted(e,{value:r},{transition:n}){n&&r&&n.enter(e)},updated(e,{value:r,oldValue:n},{transition:t}){!r!=!n&&(t?r?(t.beforeEnter(e),lt(e,!0),t.enter(e)):t.leave(e,()=>{lt(e,!1)}):lt(e,r))},beforeUnmount(e,{value:r}){lt(e,r)}};function lt(e,r){e.style.display=r?e[Co]:"none",e[bc]=!r}const fp=Symbol(""),pp=/(?:^|;)\s*display\s*:/;function hp(e,r,n){const t=e.style,o=Fe(n);let i=!1;if(n&&!o){if(r)if(Fe(r))for(const a of r.split(";")){const s=a.slice(0,a.indexOf(":")).trim();n[s]==null&&ao(t,s,"")}else for(const a in r)n[a]==null&&ao(t,a,"");for(const a in n)a==="display"&&(i=!0),ao(t,a,n[a])}else if(o){if(r!==n){const a=t[fp];a&&(n+=";"+a),t.cssText=n,i=pp.test(n)}}else r&&e.removeAttribute("style");Co in e&&(e[Co]=i?t.display:"",e[bc]&&(t.display="none"))}const Za=/\s*!important$/;function ao(e,r,n){if(ge(n))n.forEach(t=>ao(e,r,t));else if(n==null&&(n=""),r.startsWith("--"))e.setProperty(r,n);else{const t=mp(e,r);Za.test(n)?e.setProperty(Rn(t),n.replace(Za,""),"important"):e[t]=n}}const es=["Webkit","Moz","ms"],Zo={};function mp(e,r){const n=Zo[r];if(n)return n;let t=br(r);if(t!=="filter"&&t in e)return Zo[r]=t;t=Po(t);for(let o=0;o<es.length;o++){const i=es[o]+t;if(i in e)return Zo[r]=i}return r}const rs="http://www.w3.org/1999/xlink";function ns(e,r,n,t,o,i=Su(r)){t&&r.startsWith("xlink:")?n==null?e.removeAttributeNS(rs,r.slice(6,r.length)):e.setAttributeNS(rs,r,n):n==null||i&&!al(n)?e.removeAttribute(r):e.setAttribute(r,i?"":Ar(n)?String(n):n)}function ts(e,r,n,t,o){if(r==="innerHTML"||r==="textContent"){n!=null&&(e[r]=r==="innerHTML"?mc(n):n);return}const i=e.tagName;if(r==="value"&&i!=="PROGRESS"&&!i.includes("-")){const s=i==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(s!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(r),e._value=n;return}let a=!1;if(n===""||n==null){const s=typeof e[r];s==="boolean"?n=al(n):n==null&&s==="string"?(n="",a=!0):s==="number"&&(n=0,a=!0)}try{e[r]=n}catch{}a&&e.removeAttribute(o||r)}function wn(e,r,n,t){e.addEventListener(r,n,t)}function gp(e,r,n,t){e.removeEventListener(r,n,t)}const os=Symbol("_vei");function Sp(e,r,n,t,o=null){const i=e[os]||(e[os]={}),a=i[r];if(t&&a)a.value=t;else{const[s,l]=Cp(r);if(t){const c=i[r]=bp(t,o);wn(e,s,c,l)}else a&&(gp(e,s,a,l),i[r]=void 0)}}const is=/(?:Once|Passive|Capture)$/;function Cp(e){let r;if(is.test(e)){r={};let t;for(;t=e.match(is);)e=e.slice(0,e.length-t[0].length),r[t[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):Rn(e.slice(2)),r]}let ei=0;const Ep=Promise.resolve(),vp=()=>ei||(Ep.then(()=>ei=0),ei=Date.now());function bp(e,r){const n=t=>{if(!t._vts)t._vts=Date.now();else if(t._vts<=n.attached)return;xr(_p(t,n.value),r,5,[t])};return n.value=e,n.attached=vp(),n}function _p(e,r){if(ge(r)){const n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},r.map(t=>o=>!o._stopped&&t&&t(o))}else return r}const as=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Ap=(e,r,n,t,o,i)=>{const a=o==="svg";r==="class"?dp(e,t,a):r==="style"?hp(e,n,t):Ao(r)?$i(r)||Sp(e,r,n,t,i):(r[0]==="."?(r=r.slice(1),!0):r[0]==="^"?(r=r.slice(1),!1):Tp(e,r,t,a))?(ts(e,r,t),!e.tagName.includes("-")&&(r==="value"||r==="checked"||r==="selected")&&ns(e,r,t,a,i,r!=="value")):e._isVueCE&&(/[A-Z]/.test(r)||!Fe(t))?ts(e,br(r),t,i,r):(r==="true-value"?e._trueValue=t:r==="false-value"&&(e._falseValue=t),ns(e,r,t,a))};function Tp(e,r,n,t){if(t)return!!(r==="innerHTML"||r==="textContent"||r in e&&as(r)&&Se(n));if(r==="spellcheck"||r==="draggable"||r==="translate"||r==="autocorrect"||r==="sandbox"&&e.tagName==="IFRAME"||r==="form"||r==="list"&&e.tagName==="INPUT"||r==="type"&&e.tagName==="TEXTAREA")return!1;if(r==="width"||r==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return as(r)&&Fe(n)?!1:r in e}const _c=new WeakMap,Ac=new WeakMap,Eo=Symbol("_moveCb"),ss=Symbol("_enterCb"),xp=e=>(delete e.props.mode,e),Pp=xp({name:"TransitionGroup",props:$e({},Sc,{tag:String,moveClass:String}),setup(e,{slots:r}){const n=da(),t=Fl();let o,i;return $l(()=>{if(!o.length)return;const a=e.moveClass||`${e.name||"v"}-move`;if(!Op(o[0].el,n.vnode.el,a)){o=[];return}o.forEach(Ip),o.forEach(Np);const s=o.filter(yp);Pi(n.vnode.el),s.forEach(l=>{const c=l.el,d=c.style;Nr(c,a),d.transform=d.webkitTransform=d.transitionDuration="";const u=c[Eo]=m=>{m&&m.target!==c||(!m||m.propertyName.endsWith("transform"))&&(c.removeEventListener("transitionend",u),c[Eo]=null,Zr(c,a))};c.addEventListener("transitionend",u)}),o=[]}),()=>{const a=_e(e),s=Ec(a);let l=a.tag||Ge;if(o=[],i)for(let c=0;c<i.length;c++){const d=i[c];d.el&&d.el instanceof Element&&(o.push(d),xn(d,It(d,s,t,n)),_c.set(d,Tc(d.el)))}i=r.default?ta(r.default()):[];for(let c=0;c<i.length;c++){const d=i[c];d.key!=null&&xn(d,It(d,s,t,n))}return Ue(l,null,i)}}}),Rp=Pp;function Ip(e){const r=e.el;r[Eo]&&r[Eo](),r[ss]&&r[ss]()}function Np(e){Ac.set(e,Tc(e.el))}function yp(e){const r=_c.get(e),n=Ac.get(e),t=r.left-n.left,o=r.top-n.top;if(t||o){const i=e.el,a=i.style,s=i.getBoundingClientRect();let l=1,c=1;return i.offsetWidth&&(l=s.width/i.offsetWidth),i.offsetHeight&&(c=s.height/i.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(c)||c===0)&&(c=1),Math.abs(l-1)<.01&&(l=1),Math.abs(c-1)<.01&&(c=1),a.transform=a.webkitTransform=`translate(${t/l}px,${o/c}px)`,a.transitionDuration="0s",e}}function Tc(e){const r=e.getBoundingClientRect();return{left:r.left,top:r.top}}function Op(e,r,n){const t=e.cloneNode(),o=e[Gn];o&&o.forEach(s=>{s.split(/\s+/).forEach(l=>l&&t.classList.remove(l))}),n.split(/\s+/).forEach(s=>s&&t.classList.add(s)),t.style.display="none";const i=r.nodeType===1?r:r.parentNode;i.appendChild(t);const{hasTransform:a}=vc(t);return i.removeChild(t),a}const ls=e=>{const r=e.props["onUpdate:modelValue"]||!1;return ge(r)?n=>no(r,n):r};function Dp(e){e.target.composing=!0}function cs(e){const r=e.target;r.composing&&(r.composing=!1,r.dispatchEvent(new Event("input")))}const ri=Symbol("_assign");function ds(e,r,n){return r&&(e=e.trim()),n&&(e=Yi(e)),e}const wp={created(e,{modifiers:{lazy:r,trim:n,number:t}},o){e[ri]=ls(o);const i=t||o.props&&o.props.type==="number";wn(e,r?"change":"input",a=>{a.target.composing||e[ri](ds(e.value,n,i))}),(n||i)&&wn(e,"change",()=>{e.value=ds(e.value,n,i)}),r||(wn(e,"compositionstart",Dp),wn(e,"compositionend",cs),wn(e,"change",cs))},mounted(e,{value:r}){e.value=r??""},beforeUpdate(e,{value:r,oldValue:n,modifiers:{lazy:t,trim:o,number:i}},a){if(e[ri]=ls(a),e.composing)return;const s=(i||e.type==="number")&&!/^0\d/.test(e.value)?Yi(e.value):e.value,l=r??"";s!==l&&(document.activeElement===e&&e.type!=="range"&&(t&&r===n||o&&e.value.trim()===l)||(e.value=l))}},Lp=["ctrl","shift","alt","meta"],Mp={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,r)=>Lp.some(n=>e[`${n}Key`]&&!r.includes(n))},Ri=(e,r)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),t=r.join(".");return n[t]||(n[t]=((o,...i)=>{for(let a=0;a<r.length;a++){const s=Mp[r[a]];if(s&&s(o,r))return}return e(o,...i)}))},Up=$e({patchProp:Ap},ap);let us;function Fp(){return us||(us=Hf(Up))}const Hp=((...e)=>{const r=Fp().createApp(...e),{mount:n}=r;return r.mount=t=>{const o=Bp(t);if(!o)return;const i=r._component;!Se(i)&&!i.render&&!i.template&&(i.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const a=n(o,!1,kp(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),a},r});function kp(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Bp(e){return Fe(e)?document.querySelector(e):e}function zp(e){let r=".",n="__",t="--",o;if(e){let g=e.blockPrefix;g&&(r=g),g=e.elementPrefix,g&&(n=g),g=e.modifierPrefix,g&&(t=g)}const i={install(g){o=g.c;const h=g.context;h.bem={},h.bem.b=null,h.bem.els=null}};function a(g){let h,C;return{before(S){h=S.bem.b,C=S.bem.els,S.bem.els=null},after(S){S.bem.b=h,S.bem.els=C},$({context:S,props:v}){return g=typeof g=="string"?g:g({context:S,props:v}),S.bem.b=g,`${(v==null?void 0:v.bPrefix)||r}${S.bem.b}`}}}function s(g){let h;return{before(C){h=C.bem.els},after(C){C.bem.els=h},$({context:C,props:S}){return g=typeof g=="string"?g:g({context:C,props:S}),C.bem.els=g.split(",").map(v=>v.trim()),C.bem.els.map(v=>`${(S==null?void 0:S.bPrefix)||r}${C.bem.b}${n}${v}`).join(", ")}}}function l(g){return{$({context:h,props:C}){g=typeof g=="string"?g:g({context:h,props:C});const S=g.split(",").map(x=>x.trim());function v(x){return S.map(P=>`&${(C==null?void 0:C.bPrefix)||r}${h.bem.b}${x!==void 0?`${n}${x}`:""}${t}${P}`).join(", ")}const A=h.bem.els;return A!==null?v(A[0]):v()}}}function c(g){return{$({context:h,props:C}){g=typeof g=="string"?g:g({context:h,props:C});const S=h.bem.els;return`&:not(${(C==null?void 0:C.bPrefix)||r}${h.bem.b}${S!==null&&S.length>0?`${n}${S[0]}`:""}${t}${g})`}}}return Object.assign(i,{cB:((...g)=>o(a(g[0]),g[1],g[2])),cE:((...g)=>o(s(g[0]),g[1],g[2])),cM:((...g)=>o(l(g[0]),g[1],g[2])),cNotM:((...g)=>o(c(g[0]),g[1],g[2]))}),i}function Wp(e){let r=0;for(let n=0;n<e.length;++n)e[n]==="&"&&++r;return r}const xc=/\s*,(?![^(]*\))\s*/g,$p=/\s+/g;function jp(e,r){const n=[];return r.split(xc).forEach(t=>{let o=Wp(t);if(o){if(o===1){e.forEach(a=>{n.push(t.replace("&",a))});return}}else{e.forEach(a=>{n.push((a&&a+" ")+t)});return}let i=[t];for(;o--;){const a=[];i.forEach(s=>{e.forEach(l=>{a.push(s.replace("&",l))})}),i=a}i.forEach(a=>n.push(a))}),n}function Yp(e,r){const n=[];return r.split(xc).forEach(t=>{e.forEach(o=>{n.push((o&&o+" ")+t)})}),n}function Gp(e){let r=[""];return e.forEach(n=>{n=n&&n.trim(),n&&(n.includes("&")?r=jp(r,n):r=Yp(r,n))}),r.join(", ").replace($p," ")}function fs(e){if(!e)return;const r=e.parentElement;r&&r.removeChild(e)}function Mo(e,r){return(r??document.head).querySelector(`style[cssr-id="${e}"]`)}function Vp(e){const r=document.createElement("style");return r.setAttribute("cssr-id",e),r}function Zt(e){return e?/^\s*@(s|m)/.test(e):!1}const qp=/[A-Z]/g;function Pc(e){return e.replace(qp,r=>"-"+r.toLowerCase())}function Xp(e,r="  "){return typeof e=="object"&&e!==null?` {
`+Object.entries(e).map(n=>r+`  ${Pc(n[0])}: ${n[1]};`).join(`
`)+`
`+r+"}":`: ${e};`}function Kp(e,r,n){return typeof e=="function"?e({context:r.context,props:n}):e}function ps(e,r,n,t){if(!r)return"";const o=Kp(r,n,t);if(!o)return"";if(typeof o=="string")return`${e} {
${o}
}`;const i=Object.keys(o);if(i.length===0)return n.config.keepEmptyBlock?e+` {
}`:"";const a=e?[e+" {"]:[];return i.forEach(s=>{const l=o[s];if(s==="raw"){a.push(`
`+l+`
`);return}s=Pc(s),l!=null&&a.push(`  ${s}${Xp(l)}`)}),e&&a.push("}"),a.join(`
`)}function Ii(e,r,n){e&&e.forEach(t=>{if(Array.isArray(t))Ii(t,r,n);else if(typeof t=="function"){const o=t(r);Array.isArray(o)?Ii(o,r,n):o&&n(o)}else t&&n(t)})}function Rc(e,r,n,t,o){const i=e.$;let a="";if(!i||typeof i=="string")Zt(i)?a=i:r.push(i);else if(typeof i=="function"){const c=i({context:t.context,props:o});Zt(c)?a=c:r.push(c)}else if(i.before&&i.before(t.context),!i.$||typeof i.$=="string")Zt(i.$)?a=i.$:r.push(i.$);else if(i.$){const c=i.$({context:t.context,props:o});Zt(c)?a=c:r.push(c)}const s=Gp(r),l=ps(s,e.props,t,o);a?n.push(`${a} {`):l.length&&n.push(l),e.children&&Ii(e.children,{context:t.context,props:o},c=>{if(typeof c=="string"){const d=ps(s,{raw:c},t,o);n.push(d)}else Rc(c,r,n,t,o)}),r.pop(),a&&n.push("}"),i&&i.after&&i.after(t.context)}function Qp(e,r,n){const t=[];return Rc(e,[],t,r,n),t.join(`

`)}function yt(e){for(var r=0,n,t=0,o=e.length;o>=4;++t,o-=4)n=e.charCodeAt(t)&255|(e.charCodeAt(++t)&255)<<8|(e.charCodeAt(++t)&255)<<16|(e.charCodeAt(++t)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,r=(n&65535)*1540483477+((n>>>16)*59797<<16)^(r&65535)*1540483477+((r>>>16)*59797<<16);switch(o){case 3:r^=(e.charCodeAt(t+2)&255)<<16;case 2:r^=(e.charCodeAt(t+1)&255)<<8;case 1:r^=e.charCodeAt(t)&255,r=(r&65535)*1540483477+((r>>>16)*59797<<16)}return r^=r>>>13,r=(r&65535)*1540483477+((r>>>16)*59797<<16),((r^r>>>15)>>>0).toString(36)}typeof window<"u"&&(window.__cssrContext={});function Jp(e,r,n,t){const{els:o}=r;if(n===void 0)o.forEach(fs),r.els=[];else{const i=Mo(n,t);i&&o.includes(i)&&(fs(i),r.els=o.filter(a=>a!==i))}}function hs(e,r){e.push(r)}function Zp(e,r,n,t,o,i,a,s,l){let c;if(n===void 0&&(c=r.render(t),n=yt(c)),l){l.adapter(n,c??r.render(t));return}s===void 0&&(s=document.head);const d=Mo(n,s);if(d!==null&&!i)return d;const u=d??Vp(n);if(c===void 0&&(c=r.render(t)),u.textContent=c,d!==null)return d;if(a){const m=s.querySelector(`meta[name="${a}"]`);if(m)return s.insertBefore(u,m),hs(r.els,u),u}return o?s.insertBefore(u,s.querySelector("style, link")):s.appendChild(u),hs(r.els,u),u}function eh(e){return Qp(this,this.instance,e)}function rh(e={}){const{id:r,ssr:n,props:t,head:o=!1,force:i=!1,anchorMetaName:a,parent:s}=e;return Zp(this.instance,this,r,t,o,i,a,s,n)}function nh(e={}){const{id:r,parent:n}=e;Jp(this.instance,this,r,n)}const eo=function(e,r,n,t){return{instance:e,$:r,props:n,children:t,els:[],render:eh,mount:rh,unmount:nh}},th=function(e,r,n,t){return Array.isArray(r)?eo(e,{$:null},null,r):Array.isArray(n)?eo(e,r,null,n):Array.isArray(t)?eo(e,r,n,t):eo(e,r,n,null)};function oh(e={}){const r={c:((...n)=>th(r,...n)),use:(n,...t)=>n.install(r,...t),find:Mo,context:{},config:e};return r}function ih(e,r){if(e===void 0)return!1;if(r){const{context:{ids:n}}=r;return n.has(e)}return Mo(e)!==null}const ah="n",sh=`.${ah}-`,lh="__",ch="--",Ic=oh(),Nc=zp({blockPrefix:sh,elementPrefix:lh,modifierPrefix:ch});Ic.use(Nc);const{c:Pe,find:e_}=Ic,{cB:Ze,cE:Me,cM:Qe,cNotM:yc}=Nc,r_=(...e)=>Pe(">",[Ze(...e)]);function Qr(e,r){return e+(r==="default"?"":r.replace(/^[a-z]/,n=>n.toUpperCase()))}function ms(e,r){let{target:n}=e;for(;n;){if(n.dataset&&n.dataset[r]!==void 0)return!0;n=n.parentElement}return!1}const gs={aliceblue:"#F0F8FF",antiquewhite:"#FAEBD7",aqua:"#0FF",aquamarine:"#7FFFD4",azure:"#F0FFFF",beige:"#F5F5DC",bisque:"#FFE4C4",black:"#000",blanchedalmond:"#FFEBCD",blue:"#00F",blueviolet:"#8A2BE2",brown:"#A52A2A",burlywood:"#DEB887",cadetblue:"#5F9EA0",chartreuse:"#7FFF00",chocolate:"#D2691E",coral:"#FF7F50",cornflowerblue:"#6495ED",cornsilk:"#FFF8DC",crimson:"#DC143C",cyan:"#0FF",darkblue:"#00008B",darkcyan:"#008B8B",darkgoldenrod:"#B8860B",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",darkgreen:"#006400",darkkhaki:"#BDB76B",darkmagenta:"#8B008B",darkolivegreen:"#556B2F",darkorange:"#FF8C00",darkorchid:"#9932CC",darkred:"#8B0000",darksalmon:"#E9967A",darkseagreen:"#8FBC8F",darkslateblue:"#483D8B",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",darkturquoise:"#00CED1",darkviolet:"#9400D3",deeppink:"#FF1493",deepskyblue:"#00BFFF",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1E90FF",firebrick:"#B22222",floralwhite:"#FFFAF0",forestgreen:"#228B22",fuchsia:"#F0F",gainsboro:"#DCDCDC",ghostwhite:"#F8F8FF",gold:"#FFD700",goldenrod:"#DAA520",gray:"#808080",grey:"#808080",green:"#008000",greenyellow:"#ADFF2F",honeydew:"#F0FFF0",hotpink:"#FF69B4",indianred:"#CD5C5C",indigo:"#4B0082",ivory:"#FFFFF0",khaki:"#F0E68C",lavender:"#E6E6FA",lavenderblush:"#FFF0F5",lawngreen:"#7CFC00",lemonchiffon:"#FFFACD",lightblue:"#ADD8E6",lightcoral:"#F08080",lightcyan:"#E0FFFF",lightgoldenrodyellow:"#FAFAD2",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",lightgreen:"#90EE90",lightpink:"#FFB6C1",lightsalmon:"#FFA07A",lightseagreen:"#20B2AA",lightskyblue:"#87CEFA",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#B0C4DE",lightyellow:"#FFFFE0",lime:"#0F0",limegreen:"#32CD32",linen:"#FAF0E6",magenta:"#F0F",maroon:"#800000",mediumaquamarine:"#66CDAA",mediumblue:"#0000CD",mediumorchid:"#BA55D3",mediumpurple:"#9370DB",mediumseagreen:"#3CB371",mediumslateblue:"#7B68EE",mediumspringgreen:"#00FA9A",mediumturquoise:"#48D1CC",mediumvioletred:"#C71585",midnightblue:"#191970",mintcream:"#F5FFFA",mistyrose:"#FFE4E1",moccasin:"#FFE4B5",navajowhite:"#FFDEAD",navy:"#000080",oldlace:"#FDF5E6",olive:"#808000",olivedrab:"#6B8E23",orange:"#FFA500",orangered:"#FF4500",orchid:"#DA70D6",palegoldenrod:"#EEE8AA",palegreen:"#98FB98",paleturquoise:"#AFEEEE",palevioletred:"#DB7093",papayawhip:"#FFEFD5",peachpuff:"#FFDAB9",peru:"#CD853F",pink:"#FFC0CB",plum:"#DDA0DD",powderblue:"#B0E0E6",purple:"#800080",rebeccapurple:"#663399",red:"#F00",rosybrown:"#BC8F8F",royalblue:"#4169E1",saddlebrown:"#8B4513",salmon:"#FA8072",sandybrown:"#F4A460",seagreen:"#2E8B57",seashell:"#FFF5EE",sienna:"#A0522D",silver:"#C0C0C0",skyblue:"#87CEEB",slateblue:"#6A5ACD",slategray:"#708090",slategrey:"#708090",snow:"#FFFAFA",springgreen:"#00FF7F",steelblue:"#4682B4",tan:"#D2B48C",teal:"#008080",thistle:"#D8BFD8",tomato:"#FF6347",turquoise:"#40E0D0",violet:"#EE82EE",wheat:"#F5DEB3",white:"#FFF",whitesmoke:"#F5F5F5",yellow:"#FF0",yellowgreen:"#9ACD32",transparent:"#0000"};function dh(e,r,n){r/=100,n/=100;let t=(o,i=(o+e/60)%6)=>n-n*r*Math.max(Math.min(i,4-i,1),0);return[t(5)*255,t(3)*255,t(1)*255]}function uh(e,r,n){r/=100,n/=100;let t=r*Math.min(n,1-n),o=(i,a=(i+e/30)%12)=>n-t*Math.max(Math.min(a-3,9-a,1),-1);return[o(0)*255,o(8)*255,o(4)*255]}const Lr="^\\s*",Mr="\\s*$",cn="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))%\\s*",gr="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))\\s*",Cn="([0-9A-Fa-f])",En="([0-9A-Fa-f]{2})",Oc=new RegExp(`${Lr}hsl\\s*\\(${gr},${cn},${cn}\\)${Mr}`),Dc=new RegExp(`${Lr}hsv\\s*\\(${gr},${cn},${cn}\\)${Mr}`),wc=new RegExp(`${Lr}hsla\\s*\\(${gr},${cn},${cn},${gr}\\)${Mr}`),Lc=new RegExp(`${Lr}hsva\\s*\\(${gr},${cn},${cn},${gr}\\)${Mr}`),fh=new RegExp(`${Lr}rgb\\s*\\(${gr},${gr},${gr}\\)${Mr}`),ph=new RegExp(`${Lr}rgba\\s*\\(${gr},${gr},${gr},${gr}\\)${Mr}`),hh=new RegExp(`${Lr}#${Cn}${Cn}${Cn}${Mr}`),mh=new RegExp(`${Lr}#${En}${En}${En}${Mr}`),gh=new RegExp(`${Lr}#${Cn}${Cn}${Cn}${Cn}${Mr}`),Sh=new RegExp(`${Lr}#${En}${En}${En}${En}${Mr}`);function fr(e){return parseInt(e,16)}function Ch(e){try{let r;if(r=wc.exec(e))return[vo(r[1]),tn(r[5]),tn(r[9]),Tn(r[13])];if(r=Oc.exec(e))return[vo(r[1]),tn(r[5]),tn(r[9]),1];throw new Error(`[seemly/hsla]: Invalid color value ${e}.`)}catch(r){throw r}}function Eh(e){try{let r;if(r=Lc.exec(e))return[vo(r[1]),tn(r[5]),tn(r[9]),Tn(r[13])];if(r=Dc.exec(e))return[vo(r[1]),tn(r[5]),tn(r[9]),1];throw new Error(`[seemly/hsva]: Invalid color value ${e}.`)}catch(r){throw r}}function Gr(e){try{let r;if(r=mh.exec(e))return[fr(r[1]),fr(r[2]),fr(r[3]),1];if(r=fh.exec(e))return[sr(r[1]),sr(r[5]),sr(r[9]),1];if(r=ph.exec(e))return[sr(r[1]),sr(r[5]),sr(r[9]),Tn(r[13])];if(r=hh.exec(e))return[fr(r[1]+r[1]),fr(r[2]+r[2]),fr(r[3]+r[3]),1];if(r=Sh.exec(e))return[fr(r[1]),fr(r[2]),fr(r[3]),Tn(fr(r[4])/255)];if(r=gh.exec(e))return[fr(r[1]+r[1]),fr(r[2]+r[2]),fr(r[3]+r[3]),Tn(fr(r[4]+r[4])/255)];if(e in gs)return Gr(gs[e]);if(Oc.test(e)||wc.test(e)){const[n,t,o,i]=Ch(e);return[...uh(n,t,o),i]}else if(Dc.test(e)||Lc.test(e)){const[n,t,o,i]=Eh(e);return[...dh(n,t,o),i]}throw new Error(`[seemly/rgba]: Invalid color value ${e}.`)}catch(r){throw r}}function vh(e){return e>1?1:e<0?0:e}function Ni(e,r,n,t){return`rgba(${sr(e)}, ${sr(r)}, ${sr(n)}, ${vh(t)})`}function ni(e,r,n,t,o){return sr((e*r*(1-t)+n*t)/o)}function de(e,r){Array.isArray(e)||(e=Gr(e)),Array.isArray(r)||(r=Gr(r));const n=e[3],t=r[3],o=Tn(n+t-n*t);return Ni(ni(e[0],n,r[0],t,o),ni(e[1],n,r[1],t,o),ni(e[2],n,r[2],t,o),o)}function le(e,r){const[n,t,o,i=1]=Array.isArray(e)?e:Gr(e);return typeof r.alpha=="number"?Ni(n,t,o,r.alpha):Ni(n,t,o,i)}function Be(e,r){const[n,t,o,i=1]=Array.isArray(e)?e:Gr(e),{lightness:a=1,alpha:s=1}=r;return bh([n*a,t*a,o*a,i*s])}function Tn(e){const r=Math.round(Number(e)*100)/100;return r>1?1:r<0?0:r}function vo(e){const r=Math.round(Number(e));return r>=360||r<0?0:r}function sr(e){const r=Math.round(Number(e));return r>255?255:r<0?0:r}function tn(e){const r=Math.round(Number(e));return r>100?100:r<0?0:r}function bh(e){const[r,n,t]=e;return 3 in e?`rgba(${sr(r)}, ${sr(n)}, ${sr(t)}, ${Tn(e[3])})`:`rgba(${sr(r)}, ${sr(n)}, ${sr(t)}, 1)`}function Mc(e=8){return Math.random().toString(16).slice(2,2+e)}function _h(e){const r=Le(!!e.value);if(r.value)return zn(r);const n=An(e,t=>{t&&(r.value=!0,n())});return zn(r)}function yi(e){const r=Ee(e),n=Le(r.value);return An(r,t=>{n.value=t}),typeof e=="function"?n:{__v_isRef:!0,get value(){return n.value},set value(t){e.set(t)}}}function Ah(e,r){return An(e,n=>{n!==void 0&&(r.value=n)}),Ee(()=>e.value===void 0?r.value:e.value)}function Th(){const e=Le(!1);return Kn(()=>{e.value=!0}),zn(e)}function n_(e){return e}const xh="@css-render/vue3-ssr";function Ph(e,r){return`<style cssr-id="${e}">
${r}
</style>`}function Rh(e,r,n){const{styles:t,ids:o}=n;o.has(e)||t!==null&&(o.add(e),t.push(Ph(e,r)))}const Ih=typeof document<"u";function Uo(){if(Ih)return;const e=qe(xh,null);if(e!==null)return{adapter:(r,n)=>Rh(r,n,e),context:e}}function Nh(e,r){console.error(`[naive/${e}]: ${r}`)}function Uc(e,r){throw new Error(`[naive/${e}]: ${r}`)}function ft(e,...r){if(Array.isArray(e))e.forEach(n=>ft(n,...r));else return e(...r)}function yh(e,r=[],n){const t={};return Object.getOwnPropertyNames(e).forEach(i=>{r.includes(i)||(t[i]=e[i])}),Object.assign(t,n)}function Oh(e,...r){return typeof e=="function"?e(...r):typeof e=="string"?go(e):typeof e=="number"?go(String(e)):null}function Qn(e){return e.some(r=>jn(r)?!(r.type===er||r.type===Ge&&!Qn(r.children)):!0)?e:null}function t_(e,r){return e&&Qn(e())||r()}function Ss(e,r,n){return e&&Qn(e(r))||n(r)}function o_(e,r){const n=e&&Qn(e());return r(n||null)}function Dh(e,r,n){const t=e&&Qn(e(r));return n(t||null)}function i_(e){return!(e&&Qn(e()))}const dn="n-config-provider",Oi="n";function Fo(e={},r={defaultBordered:!0}){const n=qe(dn,null);return{inlineThemeDisabled:n==null?void 0:n.inlineThemeDisabled,mergedRtlRef:n==null?void 0:n.mergedRtlRef,mergedComponentPropsRef:n==null?void 0:n.mergedComponentPropsRef,mergedBreakpointsRef:n==null?void 0:n.mergedBreakpointsRef,mergedBorderedRef:Ee(()=>{var t,o;const{bordered:i}=e;return i!==void 0?i:(o=(t=n==null?void 0:n.mergedBorderedRef.value)!==null&&t!==void 0?t:r.defaultBordered)!==null&&o!==void 0?o:!0}),mergedClsPrefixRef:n?n.mergedClsPrefixRef:Tl(Oi),namespaceRef:Ee(()=>n==null?void 0:n.mergedNamespaceRef.value)}}function Fc(e,r,n,t){n||Uc("useThemeClass","cssVarsRef is not passed");const o=qe(dn,null),i=o==null?void 0:o.mergedThemeHashRef,a=o==null?void 0:o.styleMountTarget,s=Le(""),l=Uo();let c;const d=`__${e}`,u=()=>{let m=d;const p=r?r.value:void 0,g=i==null?void 0:i.value;g&&(m+=`-${g}`),p&&(m+=`-${p}`);const{themeOverrides:h,builtinThemeOverrides:C}=t;h&&(m+=`-${yt(JSON.stringify(h))}`),C&&(m+=`-${yt(JSON.stringify(C))}`),s.value=m,c=()=>{const S=n.value;let v="";for(const A in S)v+=`${A}: ${S[A]};`;Pe(`.${m}`,v).mount({id:m,ssr:l,parent:a}),c=void 0}};return ra(()=>{u()}),{themeClass:s,onRender:()=>{c==null||c()}}}var Hc=typeof global=="object"&&global&&global.Object===Object&&global,wh=typeof self=="object"&&self&&self.Object===Object&&self,Jn=Hc||wh||Function("return this")(),Vn=Jn.Symbol,kc=Object.prototype,Lh=kc.hasOwnProperty,Mh=kc.toString,ct=Vn?Vn.toStringTag:void 0;function Uh(e){var r=Lh.call(e,ct),n=e[ct];try{e[ct]=void 0;var t=!0}catch{}var o=Mh.call(e);return t&&(r?e[ct]=n:delete e[ct]),o}var Fh=Object.prototype,Hh=Fh.toString;function kh(e){return Hh.call(e)}var Bh="[object Null]",zh="[object Undefined]",Cs=Vn?Vn.toStringTag:void 0;function zt(e){return e==null?e===void 0?zh:Bh:Cs&&Cs in Object(e)?Uh(e):kh(e)}function Zn(e){return e!=null&&typeof e=="object"}var Wh="[object Symbol]";function $h(e){return typeof e=="symbol"||Zn(e)&&zt(e)==Wh}function jh(e,r){for(var n=-1,t=e==null?0:e.length,o=Array(t);++n<t;)o[n]=r(e[n],n,e);return o}var bo=Array.isArray,Es=Vn?Vn.prototype:void 0,vs=Es?Es.toString:void 0;function Bc(e){if(typeof e=="string")return e;if(bo(e))return jh(e,Bc)+"";if($h(e))return vs?vs.call(e):"";var r=e+"";return r=="0"&&1/e==-1/0?"-0":r}function In(e){var r=typeof e;return e!=null&&(r=="object"||r=="function")}function zc(e){return e}var Yh="[object AsyncFunction]",Gh="[object Function]",Vh="[object GeneratorFunction]",qh="[object Proxy]";function ua(e){if(!In(e))return!1;var r=zt(e);return r==Gh||r==Vh||r==Yh||r==qh}var ti=Jn["__core-js_shared__"],bs=(function(){var e=/[^.]+$/.exec(ti&&ti.keys&&ti.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""})();function Xh(e){return!!bs&&bs in e}var Kh=Function.prototype,Qh=Kh.toString;function Jh(e){if(e!=null){try{return Qh.call(e)}catch{}try{return e+""}catch{}}return""}var Zh=/[\\^$.*+?()[\]{}|]/g,em=/^\[object .+?Constructor\]$/,rm=Function.prototype,nm=Object.prototype,tm=rm.toString,om=nm.hasOwnProperty,im=RegExp("^"+tm.call(om).replace(Zh,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function am(e){if(!In(e)||Xh(e))return!1;var r=ua(e)?im:em;return r.test(Jh(e))}function sm(e,r){return e==null?void 0:e[r]}function fa(e,r){var n=sm(e,r);return am(n)?n:void 0}var _s=Object.create,lm=(function(){function e(){}return function(r){if(!In(r))return{};if(_s)return _s(r);e.prototype=r;var n=new e;return e.prototype=void 0,n}})();function cm(e,r,n){switch(n.length){case 0:return e.call(r);case 1:return e.call(r,n[0]);case 2:return e.call(r,n[0],n[1]);case 3:return e.call(r,n[0],n[1],n[2])}return e.apply(r,n)}function dm(e,r){var n=-1,t=e.length;for(r||(r=Array(t));++n<t;)r[n]=e[n];return r}var um=800,fm=16,pm=Date.now;function hm(e){var r=0,n=0;return function(){var t=pm(),o=fm-(t-n);if(n=t,o>0){if(++r>=um)return arguments[0]}else r=0;return e.apply(void 0,arguments)}}function mm(e){return function(){return e}}var _o=(function(){try{var e=fa(Object,"defineProperty");return e({},"",{}),e}catch{}})(),gm=_o?function(e,r){return _o(e,"toString",{configurable:!0,enumerable:!1,value:mm(r),writable:!0})}:zc,Sm=hm(gm),Cm=9007199254740991,Em=/^(?:0|[1-9]\d*)$/;function Wc(e,r){var n=typeof e;return r=r??Cm,!!r&&(n=="number"||n!="symbol"&&Em.test(e))&&e>-1&&e%1==0&&e<r}function pa(e,r,n){r=="__proto__"&&_o?_o(e,r,{configurable:!0,enumerable:!0,value:n,writable:!0}):e[r]=n}function Ho(e,r){return e===r||e!==e&&r!==r}var vm=Object.prototype,bm=vm.hasOwnProperty;function _m(e,r,n){var t=e[r];(!(bm.call(e,r)&&Ho(t,n))||n===void 0&&!(r in e))&&pa(e,r,n)}function Am(e,r,n,t){var o=!n;n||(n={});for(var i=-1,a=r.length;++i<a;){var s=r[i],l=void 0;l===void 0&&(l=e[s]),o?pa(n,s,l):_m(n,s,l)}return n}var As=Math.max;function Tm(e,r,n){return r=As(r===void 0?e.length-1:r,0),function(){for(var t=arguments,o=-1,i=As(t.length-r,0),a=Array(i);++o<i;)a[o]=t[r+o];o=-1;for(var s=Array(r+1);++o<r;)s[o]=t[o];return s[r]=n(a),cm(e,this,s)}}function xm(e,r){return Sm(Tm(e,r,zc),e+"")}var Pm=9007199254740991;function $c(e){return typeof e=="number"&&e>-1&&e%1==0&&e<=Pm}function ha(e){return e!=null&&$c(e.length)&&!ua(e)}function Rm(e,r,n){if(!In(n))return!1;var t=typeof r;return(t=="number"?ha(n)&&Wc(r,n.length):t=="string"&&r in n)?Ho(n[r],e):!1}function Im(e){return xm(function(r,n){var t=-1,o=n.length,i=o>1?n[o-1]:void 0,a=o>2?n[2]:void 0;for(i=e.length>3&&typeof i=="function"?(o--,i):void 0,a&&Rm(n[0],n[1],a)&&(i=o<3?void 0:i,o=1),r=Object(r);++t<o;){var s=n[t];s&&e(r,s,t,i)}return r})}var Nm=Object.prototype;function jc(e){var r=e&&e.constructor,n=typeof r=="function"&&r.prototype||Nm;return e===n}function ym(e,r){for(var n=-1,t=Array(e);++n<e;)t[n]=r(n);return t}var Om="[object Arguments]";function Ts(e){return Zn(e)&&zt(e)==Om}var Yc=Object.prototype,Dm=Yc.hasOwnProperty,wm=Yc.propertyIsEnumerable,Di=Ts((function(){return arguments})())?Ts:function(e){return Zn(e)&&Dm.call(e,"callee")&&!wm.call(e,"callee")};function Lm(){return!1}var Gc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,xs=Gc&&typeof module=="object"&&module&&!module.nodeType&&module,Mm=xs&&xs.exports===Gc,Ps=Mm?Jn.Buffer:void 0,Um=Ps?Ps.isBuffer:void 0,Vc=Um||Lm,Fm="[object Arguments]",Hm="[object Array]",km="[object Boolean]",Bm="[object Date]",zm="[object Error]",Wm="[object Function]",$m="[object Map]",jm="[object Number]",Ym="[object Object]",Gm="[object RegExp]",Vm="[object Set]",qm="[object String]",Xm="[object WeakMap]",Km="[object ArrayBuffer]",Qm="[object DataView]",Jm="[object Float32Array]",Zm="[object Float64Array]",eg="[object Int8Array]",rg="[object Int16Array]",ng="[object Int32Array]",tg="[object Uint8Array]",og="[object Uint8ClampedArray]",ig="[object Uint16Array]",ag="[object Uint32Array]",Oe={};Oe[Jm]=Oe[Zm]=Oe[eg]=Oe[rg]=Oe[ng]=Oe[tg]=Oe[og]=Oe[ig]=Oe[ag]=!0;Oe[Fm]=Oe[Hm]=Oe[Km]=Oe[km]=Oe[Qm]=Oe[Bm]=Oe[zm]=Oe[Wm]=Oe[$m]=Oe[jm]=Oe[Ym]=Oe[Gm]=Oe[Vm]=Oe[qm]=Oe[Xm]=!1;function sg(e){return Zn(e)&&$c(e.length)&&!!Oe[zt(e)]}function lg(e){return function(r){return e(r)}}var qc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,bt=qc&&typeof module=="object"&&module&&!module.nodeType&&module,cg=bt&&bt.exports===qc,oi=cg&&Hc.process,Rs=(function(){try{var e=bt&&bt.require&&bt.require("util").types;return e||oi&&oi.binding&&oi.binding("util")}catch{}})(),Is=Rs&&Rs.isTypedArray,Xc=Is?lg(Is):sg,dg=Object.prototype,ug=dg.hasOwnProperty;function fg(e,r){var n=bo(e),t=!n&&Di(e),o=!n&&!t&&Vc(e),i=!n&&!t&&!o&&Xc(e),a=n||t||o||i,s=a?ym(e.length,String):[],l=s.length;for(var c in e)(r||ug.call(e,c))&&!(a&&(c=="length"||o&&(c=="offset"||c=="parent")||i&&(c=="buffer"||c=="byteLength"||c=="byteOffset")||Wc(c,l)))&&s.push(c);return s}function pg(e,r){return function(n){return e(r(n))}}function hg(e){var r=[];if(e!=null)for(var n in Object(e))r.push(n);return r}var mg=Object.prototype,gg=mg.hasOwnProperty;function Sg(e){if(!In(e))return hg(e);var r=jc(e),n=[];for(var t in e)t=="constructor"&&(r||!gg.call(e,t))||n.push(t);return n}function Kc(e){return ha(e)?fg(e,!0):Sg(e)}var Ot=fa(Object,"create");function Cg(){this.__data__=Ot?Ot(null):{},this.size=0}function Eg(e){var r=this.has(e)&&delete this.__data__[e];return this.size-=r?1:0,r}var vg="__lodash_hash_undefined__",bg=Object.prototype,_g=bg.hasOwnProperty;function Ag(e){var r=this.__data__;if(Ot){var n=r[e];return n===vg?void 0:n}return _g.call(r,e)?r[e]:void 0}var Tg=Object.prototype,xg=Tg.hasOwnProperty;function Pg(e){var r=this.__data__;return Ot?r[e]!==void 0:xg.call(r,e)}var Rg="__lodash_hash_undefined__";function Ig(e,r){var n=this.__data__;return this.size+=this.has(e)?0:1,n[e]=Ot&&r===void 0?Rg:r,this}function Pn(e){var r=-1,n=e==null?0:e.length;for(this.clear();++r<n;){var t=e[r];this.set(t[0],t[1])}}Pn.prototype.clear=Cg;Pn.prototype.delete=Eg;Pn.prototype.get=Ag;Pn.prototype.has=Pg;Pn.prototype.set=Ig;function Ng(){this.__data__=[],this.size=0}function ko(e,r){for(var n=e.length;n--;)if(Ho(e[n][0],r))return n;return-1}var yg=Array.prototype,Og=yg.splice;function Dg(e){var r=this.__data__,n=ko(r,e);if(n<0)return!1;var t=r.length-1;return n==t?r.pop():Og.call(r,n,1),--this.size,!0}function wg(e){var r=this.__data__,n=ko(r,e);return n<0?void 0:r[n][1]}function Lg(e){return ko(this.__data__,e)>-1}function Mg(e,r){var n=this.__data__,t=ko(n,e);return t<0?(++this.size,n.push([e,r])):n[t][1]=r,this}function qr(e){var r=-1,n=e==null?0:e.length;for(this.clear();++r<n;){var t=e[r];this.set(t[0],t[1])}}qr.prototype.clear=Ng;qr.prototype.delete=Dg;qr.prototype.get=wg;qr.prototype.has=Lg;qr.prototype.set=Mg;var Qc=fa(Jn,"Map");function Ug(){this.size=0,this.__data__={hash:new Pn,map:new(Qc||qr),string:new Pn}}function Fg(e){var r=typeof e;return r=="string"||r=="number"||r=="symbol"||r=="boolean"?e!=="__proto__":e===null}function Bo(e,r){var n=e.__data__;return Fg(r)?n[typeof r=="string"?"string":"hash"]:n.map}function Hg(e){var r=Bo(this,e).delete(e);return this.size-=r?1:0,r}function kg(e){return Bo(this,e).get(e)}function Bg(e){return Bo(this,e).has(e)}function zg(e,r){var n=Bo(this,e),t=n.size;return n.set(e,r),this.size+=n.size==t?0:1,this}function et(e){var r=-1,n=e==null?0:e.length;for(this.clear();++r<n;){var t=e[r];this.set(t[0],t[1])}}et.prototype.clear=Ug;et.prototype.delete=Hg;et.prototype.get=kg;et.prototype.has=Bg;et.prototype.set=zg;function Wg(e){return e==null?"":Bc(e)}var Jc=pg(Object.getPrototypeOf,Object),$g="[object Object]",jg=Function.prototype,Yg=Object.prototype,Zc=jg.toString,Gg=Yg.hasOwnProperty,Vg=Zc.call(Object);function qg(e){if(!Zn(e)||zt(e)!=$g)return!1;var r=Jc(e);if(r===null)return!0;var n=Gg.call(r,"constructor")&&r.constructor;return typeof n=="function"&&n instanceof n&&Zc.call(n)==Vg}function Xg(e,r,n){var t=-1,o=e.length;r<0&&(r=-r>o?0:o+r),n=n>o?o:n,n<0&&(n+=o),o=r>n?0:n-r>>>0,r>>>=0;for(var i=Array(o);++t<o;)i[t]=e[t+r];return i}function Kg(e,r,n){var t=e.length;return n=n===void 0?t:n,!r&&n>=t?e:Xg(e,r,n)}var Qg="\\ud800-\\udfff",Jg="\\u0300-\\u036f",Zg="\\ufe20-\\ufe2f",eS="\\u20d0-\\u20ff",rS=Jg+Zg+eS,nS="\\ufe0e\\ufe0f",tS="\\u200d",oS=RegExp("["+tS+Qg+rS+nS+"]");function ed(e){return oS.test(e)}function iS(e){return e.split("")}var rd="\\ud800-\\udfff",aS="\\u0300-\\u036f",sS="\\ufe20-\\ufe2f",lS="\\u20d0-\\u20ff",cS=aS+sS+lS,dS="\\ufe0e\\ufe0f",uS="["+rd+"]",wi="["+cS+"]",Li="\\ud83c[\\udffb-\\udfff]",fS="(?:"+wi+"|"+Li+")",nd="[^"+rd+"]",td="(?:\\ud83c[\\udde6-\\uddff]){2}",od="[\\ud800-\\udbff][\\udc00-\\udfff]",pS="\\u200d",id=fS+"?",ad="["+dS+"]?",hS="(?:"+pS+"(?:"+[nd,td,od].join("|")+")"+ad+id+")*",mS=ad+id+hS,gS="(?:"+[nd+wi+"?",wi,td,od,uS].join("|")+")",SS=RegExp(Li+"(?="+Li+")|"+gS+mS,"g");function CS(e){return e.match(SS)||[]}function ES(e){return ed(e)?CS(e):iS(e)}function vS(e){return function(r){r=Wg(r);var n=ed(r)?ES(r):void 0,t=n?n[0]:r.charAt(0),o=n?Kg(n,1).join(""):r.slice(1);return t[e]()+o}}var bS=vS("toUpperCase");function _S(){this.__data__=new qr,this.size=0}function AS(e){var r=this.__data__,n=r.delete(e);return this.size=r.size,n}function TS(e){return this.__data__.get(e)}function xS(e){return this.__data__.has(e)}var PS=200;function RS(e,r){var n=this.__data__;if(n instanceof qr){var t=n.__data__;if(!Qc||t.length<PS-1)return t.push([e,r]),this.size=++n.size,this;n=this.__data__=new et(t)}return n.set(e,r),this.size=n.size,this}function rt(e){var r=this.__data__=new qr(e);this.size=r.size}rt.prototype.clear=_S;rt.prototype.delete=AS;rt.prototype.get=TS;rt.prototype.has=xS;rt.prototype.set=RS;var sd=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Ns=sd&&typeof module=="object"&&module&&!module.nodeType&&module,IS=Ns&&Ns.exports===sd,ys=IS?Jn.Buffer:void 0;ys&&ys.allocUnsafe;function NS(e,r){return e.slice()}var Os=Jn.Uint8Array;function yS(e){var r=new e.constructor(e.byteLength);return new Os(r).set(new Os(e)),r}function OS(e,r){var n=yS(e.buffer);return new e.constructor(n,e.byteOffset,e.length)}function DS(e){return typeof e.constructor=="function"&&!jc(e)?lm(Jc(e)):{}}function wS(e){return function(r,n,t){for(var o=-1,i=Object(r),a=t(r),s=a.length;s--;){var l=a[++o];if(n(i[l],l,i)===!1)break}return r}}var LS=wS();function Mi(e,r,n){(n!==void 0&&!Ho(e[r],n)||n===void 0&&!(r in e))&&pa(e,r,n)}function MS(e){return Zn(e)&&ha(e)}function Ui(e,r){if(!(r==="constructor"&&typeof e[r]=="function")&&r!="__proto__")return e[r]}function US(e){return Am(e,Kc(e))}function FS(e,r,n,t,o,i,a){var s=Ui(e,n),l=Ui(r,n),c=a.get(l);if(c){Mi(e,n,c);return}var d=i?i(s,l,n+"",e,r,a):void 0,u=d===void 0;if(u){var m=bo(l),p=!m&&Vc(l),g=!m&&!p&&Xc(l);d=l,m||p||g?bo(s)?d=s:MS(s)?d=dm(s):p?(u=!1,d=NS(l)):g?(u=!1,d=OS(l)):d=[]:qg(l)||Di(l)?(d=s,Di(s)?d=US(s):(!In(s)||ua(s))&&(d=DS(l))):u=!1}u&&(a.set(l,d),o(d,l,t,i,a),a.delete(l)),Mi(e,n,d)}function ld(e,r,n,t,o){e!==r&&LS(r,function(i,a){if(o||(o=new rt),In(i))FS(e,r,a,n,ld,t,o);else{var s=t?t(Ui(e,a),i,a+"",e,r,o):void 0;s===void 0&&(s=i),Mi(e,a,s)}},Kc)}var pt=Im(function(e,r,n){ld(e,r,n)});const Dt="naive-ui-style";function ma(e,r,n){if(!r)return;const t=Uo(),o=Ee(()=>{const{value:s}=r;if(!s)return;const l=s[e];if(l)return l}),i=qe(dn,null),a=()=>{ra(()=>{const{value:s}=n,l=`${s}${e}Rtl`;if(ih(l,t))return;const{value:c}=o;c&&c.style.mount({id:l,head:!0,anchorMetaName:Dt,props:{bPrefix:s?`.${s}-`:void 0},ssr:t,parent:i==null?void 0:i.styleMountTarget})})};return t?a():Oo(a),o}const Wt={fontFamily:'v-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',fontFamilyMono:"v-mono, SFMono-Regular, Menlo, Consolas, Courier, monospace",fontWeight:"400",fontWeightStrong:"500",cubicBezierEaseInOut:"cubic-bezier(.4, 0, .2, 1)",cubicBezierEaseOut:"cubic-bezier(0, 0, .2, 1)",cubicBezierEaseIn:"cubic-bezier(.4, 0, 1, 1)",borderRadius:"3px",borderRadiusSmall:"2px",fontSize:"14px",fontSizeMini:"12px",fontSizeTiny:"12px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",lineHeight:"1.6",heightMini:"16px",heightTiny:"22px",heightSmall:"28px",heightMedium:"34px",heightLarge:"40px",heightHuge:"46px"},{fontSize:HS,fontFamily:kS,lineHeight:BS}=Wt,cd=Pe("body",`
 margin: 0;
 font-size: ${HS};
 font-family: ${kS};
 line-height: ${BS};
 -webkit-text-size-adjust: 100%;
 -webkit-tap-highlight-color: transparent;
`,[Pe("input",`
 font-family: inherit;
 font-size: inherit;
 `)]);function ga(e,r,n){if(!r)return;const t=Uo(),o=qe(dn,null),i=()=>{const a=n.value;r.mount({id:a===void 0?e:a+e,head:!0,anchorMetaName:Dt,props:{bPrefix:a?`.${a}-`:void 0},ssr:t,parent:o==null?void 0:o.styleMountTarget}),o!=null&&o.preflightStyleDisabled||cd.mount({id:"n-global",head:!0,anchorMetaName:Dt,ssr:t,parent:o==null?void 0:o.styleMountTarget})};t?i():Oo(i)}function $t(e,r,n,t,o,i){const a=Uo(),s=qe(dn,null);if(n){const c=()=>{const d=i==null?void 0:i.value;n.mount({id:d===void 0?r:d+r,head:!0,props:{bPrefix:d?`.${d}-`:void 0},anchorMetaName:Dt,ssr:a,parent:s==null?void 0:s.styleMountTarget}),s!=null&&s.preflightStyleDisabled||cd.mount({id:"n-global",head:!0,anchorMetaName:Dt,ssr:a,parent:s==null?void 0:s.styleMountTarget})};a?c():Oo(c)}return Ee(()=>{var c;const{theme:{common:d,self:u,peers:m={}}={},themeOverrides:p={},builtinThemeOverrides:g={}}=o,{common:h,peers:C}=p,{common:S=void 0,[e]:{common:v=void 0,self:A=void 0,peers:x={}}={}}=(s==null?void 0:s.mergedThemeRef.value)||{},{common:P=void 0,[e]:w={}}=(s==null?void 0:s.mergedThemeOverridesRef.value)||{},{common:F,peers:z={}}=w,D=pt({},d||v||S||t.common,P,F,h),$=pt((c=u||A||t.self)===null||c===void 0?void 0:c(D),g,w,p);return{common:D,self:$,peers:pt({},t.peers,x,m),peerOverrides:pt({},g.peers,z,C)}})}$t.props={theme:Object,themeOverrides:Object,builtinThemeOverrides:Object};const zS=Ze("base-icon",`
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
 `)]),Sa=Xe({name:"BaseIcon",props:{role:String,ariaLabel:String,ariaDisabled:{type:Boolean,default:void 0},ariaHidden:{type:Boolean,default:void 0},clsPrefix:{type:String,required:!0},onClick:Function,onMousedown:Function,onMouseup:Function},setup(e){ga("-base-icon",zS,Ut(e,"clsPrefix"))},render(){return ne("i",{class:`${this.clsPrefix}-base-icon`,onClick:this.onClick,onMousedown:this.onMousedown,onMouseup:this.onMouseup,role:this.role,"aria-label":this.ariaLabel,"aria-hidden":this.ariaHidden,"aria-disabled":this.ariaDisabled},this.$slots)}}),dd=Xe({name:"BaseIconSwitchTransition",setup(e,{slots:r}){const n=Th();return()=>ne(Cc,{name:"icon-switch-transition",appear:n.value},r)}});function jt(e,r){const n=Xe({render(){return r()}});return Xe({name:bS(e),setup(){var t;const o=(t=qe(dn,null))===null||t===void 0?void 0:t.mergedIconsRef;return()=>{var i;const a=(i=o==null?void 0:o.value)===null||i===void 0?void 0:i[e];return a?a():ne(n,null)}}})}const WS=Xe({name:"ChevronLeft",render(){return ne("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},ne("path",{d:"M10.3536 3.14645C10.5488 3.34171 10.5488 3.65829 10.3536 3.85355L6.20711 8L10.3536 12.1464C10.5488 12.3417 10.5488 12.6583 10.3536 12.8536C10.1583 13.0488 9.84171 13.0488 9.64645 12.8536L5.14645 8.35355C4.95118 8.15829 4.95118 7.84171 5.14645 7.64645L9.64645 3.14645C9.84171 2.95118 10.1583 2.95118 10.3536 3.14645Z",fill:"currentColor"}))}}),$S=Xe({name:"ChevronRight",render(){return ne("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},ne("path",{d:"M5.64645 3.14645C5.45118 3.34171 5.45118 3.65829 5.64645 3.85355L9.79289 8L5.64645 12.1464C5.45118 12.3417 5.45118 12.6583 5.64645 12.8536C5.84171 13.0488 6.15829 13.0488 6.35355 12.8536L10.8536 8.35355C11.0488 8.15829 11.0488 7.84171 10.8536 7.64645L6.35355 3.14645C6.15829 2.95118 5.84171 2.95118 5.64645 3.14645Z",fill:"currentColor"}))}}),jS=jt("close",()=>ne("svg",{viewBox:"0 0 12 12",version:"1.1",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0},ne("g",{stroke:"none","stroke-width":"1",fill:"none","fill-rule":"evenodd"},ne("g",{fill:"currentColor","fill-rule":"nonzero"},ne("path",{d:"M2.08859116,2.2156945 L2.14644661,2.14644661 C2.32001296,1.97288026 2.58943736,1.95359511 2.7843055,2.08859116 L2.85355339,2.14644661 L6,5.293 L9.14644661,2.14644661 C9.34170876,1.95118446 9.65829124,1.95118446 9.85355339,2.14644661 C10.0488155,2.34170876 10.0488155,2.65829124 9.85355339,2.85355339 L6.707,6 L9.85355339,9.14644661 C10.0271197,9.32001296 10.0464049,9.58943736 9.91140884,9.7843055 L9.85355339,9.85355339 C9.67998704,10.0271197 9.41056264,10.0464049 9.2156945,9.91140884 L9.14644661,9.85355339 L6,6.707 L2.85355339,9.85355339 C2.65829124,10.0488155 2.34170876,10.0488155 2.14644661,9.85355339 C1.95118446,9.65829124 1.95118446,9.34170876 2.14644661,9.14644661 L5.293,6 L2.14644661,2.85355339 C1.97288026,2.67998704 1.95359511,2.41056264 2.08859116,2.2156945 L2.14644661,2.14644661 L2.08859116,2.2156945 Z"}))))),YS=jt("error",()=>ne("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},ne("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},ne("g",{"fill-rule":"nonzero"},ne("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M17.8838835,16.1161165 L17.7823881,16.0249942 C17.3266086,15.6583353 16.6733914,15.6583353 16.2176119,16.0249942 L16.1161165,16.1161165 L16.0249942,16.2176119 C15.6583353,16.6733914 15.6583353,17.3266086 16.0249942,17.7823881 L16.1161165,17.8838835 L22.233,24 L16.1161165,30.1161165 L16.0249942,30.2176119 C15.6583353,30.6733914 15.6583353,31.3266086 16.0249942,31.7823881 L16.1161165,31.8838835 L16.2176119,31.9750058 C16.6733914,32.3416647 17.3266086,32.3416647 17.7823881,31.9750058 L17.8838835,31.8838835 L24,25.767 L30.1161165,31.8838835 L30.2176119,31.9750058 C30.6733914,32.3416647 31.3266086,32.3416647 31.7823881,31.9750058 L31.8838835,31.8838835 L31.9750058,31.7823881 C32.3416647,31.3266086 32.3416647,30.6733914 31.9750058,30.2176119 L31.8838835,30.1161165 L25.767,24 L31.8838835,17.8838835 L31.9750058,17.7823881 C32.3416647,17.3266086 32.3416647,16.6733914 31.9750058,16.2176119 L31.8838835,16.1161165 L31.7823881,16.0249942 C31.3266086,15.6583353 30.6733914,15.6583353 30.2176119,16.0249942 L30.1161165,16.1161165 L24,22.233 L17.8838835,16.1161165 L17.7823881,16.0249942 L17.8838835,16.1161165 Z"}))))),GS=jt("info",()=>ne("svg",{viewBox:"0 0 28 28",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},ne("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},ne("g",{"fill-rule":"nonzero"},ne("path",{d:"M14,2 C20.6274,2 26,7.37258 26,14 C26,20.6274 20.6274,26 14,26 C7.37258,26 2,20.6274 2,14 C2,7.37258 7.37258,2 14,2 Z M14,11 C13.4477,11 13,11.4477 13,12 L13,12 L13,20 C13,20.5523 13.4477,21 14,21 C14.5523,21 15,20.5523 15,20 L15,20 L15,12 C15,11.4477 14.5523,11 14,11 Z M14,6.75 C13.3096,6.75 12.75,7.30964 12.75,8 C12.75,8.69036 13.3096,9.25 14,9.25 C14.6904,9.25 15.25,8.69036 15.25,8 C15.25,7.30964 14.6904,6.75 14,6.75 Z"}))))),VS=jt("success",()=>ne("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},ne("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},ne("g",{"fill-rule":"nonzero"},ne("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M32.6338835,17.6161165 C32.1782718,17.1605048 31.4584514,17.1301307 30.9676119,17.5249942 L30.8661165,17.6161165 L20.75,27.732233 L17.1338835,24.1161165 C16.6457281,23.6279612 15.8542719,23.6279612 15.3661165,24.1161165 C14.9105048,24.5717282 14.8801307,25.2915486 15.2749942,25.7823881 L15.3661165,25.8838835 L19.8661165,30.3838835 C20.3217282,30.8394952 21.0415486,30.8698693 21.5323881,30.4750058 L21.6338835,30.3838835 L32.6338835,19.3838835 C33.1220388,18.8957281 33.1220388,18.1042719 32.6338835,17.6161165 Z"}))))),qS=jt("warning",()=>ne("svg",{viewBox:"0 0 24 24",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},ne("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},ne("g",{"fill-rule":"nonzero"},ne("path",{d:"M12,2 C17.523,2 22,6.478 22,12 C22,17.522 17.523,22 12,22 C6.477,22 2,17.522 2,12 C2,6.478 6.477,2 12,2 Z M12.0018002,15.0037242 C11.450254,15.0037242 11.0031376,15.4508407 11.0031376,16.0023869 C11.0031376,16.553933 11.450254,17.0010495 12.0018002,17.0010495 C12.5533463,17.0010495 13.0004628,16.553933 13.0004628,16.0023869 C13.0004628,15.4508407 12.5533463,15.0037242 12.0018002,15.0037242 Z M11.99964,7 C11.4868042,7.00018474 11.0642719,7.38637706 11.0066858,7.8837365 L11,8.00036004 L11.0018003,13.0012393 L11.00857,13.117858 C11.0665141,13.6151758 11.4893244,14.0010638 12.0021602,14.0008793 C12.514996,14.0006946 12.9375283,13.6145023 12.9951144,13.1171428 L13.0018002,13.0005193 L13,7.99964009 L12.9932303,7.8830214 C12.9352861,7.38570354 12.5124758,6.99981552 11.99964,7 Z"}))))),{cubicBezierEaseInOut:XS}=Wt;function Fi({originalTransform:e="",left:r=0,top:n=0,transition:t=`all .3s ${XS} !important`}={}){return[Pe("&.icon-switch-transition-enter-from, &.icon-switch-transition-leave-to",{transform:`${e} scale(0.75)`,left:r,top:n,opacity:0}),Pe("&.icon-switch-transition-enter-to, &.icon-switch-transition-leave-from",{transform:`scale(1) ${e}`,left:r,top:n,opacity:1}),Pe("&.icon-switch-transition-enter-active, &.icon-switch-transition-leave-active",{transformOrigin:"center",position:"absolute",left:r,top:n,transition:t})]}const KS=Ze("base-close",`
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
 `),yc("disabled",[Pe("&:hover",`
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
 `)])]),QS=Xe({name:"BaseClose",props:{isButtonTag:{type:Boolean,default:!0},clsPrefix:{type:String,required:!0},disabled:{type:Boolean,default:void 0},focusable:{type:Boolean,default:!0},round:Boolean,onClick:Function,absolute:Boolean},setup(e){return ga("-base-close",KS,Ut(e,"clsPrefix")),()=>{const{clsPrefix:r,disabled:n,absolute:t,round:o,isButtonTag:i}=e;return ne(i?"button":"div",{type:i?"button":void 0,tabindex:n||!e.focusable?-1:0,"aria-disabled":n,"aria-label":"close",role:i?void 0:"button",disabled:n,class:[`${r}-base-close`,t&&`${r}-base-close--absolute`,n&&`${r}-base-close--disabled`,o&&`${r}-base-close--round`],onMousedown:s=>{e.focusable||s.preventDefault()},onClick:e.onClick},ne(Sa,{clsPrefix:r},{default:()=>ne(jS,null)}))}}}),ud=Xe({name:"FadeInExpandTransition",props:{appear:Boolean,group:Boolean,mode:String,onLeave:Function,onAfterLeave:Function,onAfterEnter:Function,width:Boolean,reverse:Boolean},setup(e,{slots:r}){function n(s){e.width?s.style.maxWidth=`${s.offsetWidth}px`:s.style.maxHeight=`${s.offsetHeight}px`,s.offsetWidth}function t(s){e.width?s.style.maxWidth="0":s.style.maxHeight="0",s.offsetWidth;const{onLeave:l}=e;l&&l()}function o(s){e.width?s.style.maxWidth="":s.style.maxHeight="";const{onAfterLeave:l}=e;l&&l()}function i(s){if(s.style.transition="none",e.width){const l=s.offsetWidth;s.style.maxWidth="0",s.offsetWidth,s.style.transition="",s.style.maxWidth=`${l}px`}else if(e.reverse)s.style.maxHeight=`${s.offsetHeight}px`,s.offsetHeight,s.style.transition="",s.style.maxHeight="0";else{const l=s.offsetHeight;s.style.maxHeight="0",s.offsetWidth,s.style.transition="",s.style.maxHeight=`${l}px`}s.offsetWidth}function a(s){var l;e.width?s.style.maxWidth="":e.reverse||(s.style.maxHeight=""),(l=e.onAfterEnter)===null||l===void 0||l.call(e)}return()=>{const{group:s,width:l,appear:c,mode:d}=e,u=s?Rp:Cc,m={name:l?"fade-in-width-expand-transition":"fade-in-height-expand-transition",appear:c,onEnter:i,onAfterEnter:a,onBeforeLeave:n,onLeave:t,onAfterLeave:o};return s||(m.mode=d),ne(u,m,r)}}}),JS=Pe([Pe("@keyframes rotator",`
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
 `,[Fi()]),Me("placeholder",`
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 `,[Fi({left:"50%",top:"50%",originalTransform:"translateX(-50%) translateY(-50%)"})]),Me("container",`
 animation: rotator 3s linear infinite both;
 `,[Me("icon",`
 height: 1em;
 width: 1em;
 `)])])]),ii="1.6s",ZS={strokeWidth:{type:Number,default:28},stroke:{type:String,default:void 0}},e0=Xe({name:"BaseLoading",props:Object.assign({clsPrefix:{type:String,required:!0},show:{type:Boolean,default:!0},scale:{type:Number,default:1},radius:{type:Number,default:100}},ZS),setup(e){ga("-base-loading",JS,Ut(e,"clsPrefix"))},render(){const{clsPrefix:e,radius:r,strokeWidth:n,stroke:t,scale:o}=this,i=r/o;return ne("div",{class:`${e}-base-loading`,role:"img","aria-label":"loading"},ne(dd,null,{default:()=>this.show?ne("div",{key:"icon",class:`${e}-base-loading__transition-wrapper`},ne("div",{class:`${e}-base-loading__container`},ne("svg",{class:`${e}-base-loading__icon`,viewBox:`0 0 ${2*i} ${2*i}`,xmlns:"http://www.w3.org/2000/svg",style:{color:t}},ne("g",null,ne("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};270 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),ne("circle",{class:`${e}-base-loading__icon`,fill:"none",stroke:"currentColor","stroke-width":n,"stroke-linecap":"round",cx:i,cy:i,r:r-n/2,"stroke-dasharray":5.67*r,"stroke-dashoffset":18.48*r},ne("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};135 ${i} ${i};450 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),ne("animate",{attributeName:"stroke-dashoffset",values:`${5.67*r};${1.42*r};${5.67*r}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"})))))):ne("div",{key:"placeholder",class:`${e}-base-loading__placeholder`},this.$slots)}))}}),se={neutralBase:"#000",neutralInvertBase:"#fff",neutralTextBase:"#fff",neutralPopover:"rgb(72, 72, 78)",neutralCard:"rgb(24, 24, 28)",neutralModal:"rgb(44, 44, 50)",neutralBody:"rgb(16, 16, 20)",alpha1:"0.9",alpha2:"0.82",alpha3:"0.52",alpha4:"0.38",alpha5:"0.28",alphaClose:"0.52",alphaDisabled:"0.38",alphaDisabledInput:"0.06",alphaPending:"0.09",alphaTablePending:"0.06",alphaTableStriped:"0.05",alphaPressed:"0.05",alphaAvatar:"0.18",alphaRail:"0.2",alphaProgressRail:"0.12",alphaBorder:"0.24",alphaDivider:"0.09",alphaInput:"0.1",alphaAction:"0.06",alphaTab:"0.04",alphaScrollbar:"0.2",alphaScrollbarHover:"0.3",alphaCode:"0.12",alphaTag:"0.2",primaryHover:"#7fe7c4",primaryDefault:"#63e2b7",primaryActive:"#5acea7",primarySuppl:"rgb(42, 148, 125)",infoHover:"#8acbec",infoDefault:"#70c0e8",infoActive:"#66afd3",infoSuppl:"rgb(56, 137, 197)",errorHover:"#e98b8b",errorDefault:"#e88080",errorActive:"#e57272",errorSuppl:"rgb(208, 58, 82)",warningHover:"#f5d599",warningDefault:"#f2c97d",warningActive:"#e6c260",warningSuppl:"rgb(240, 138, 0)",successHover:"#7fe7c4",successDefault:"#63e2b7",successActive:"#5acea7",successSuppl:"rgb(42, 148, 125)"},r0=Gr(se.neutralBase),fd=Gr(se.neutralInvertBase),n0=`rgba(${fd.slice(0,3).join(", ")}, `;function be(e){return`${n0+String(e)})`}function t0(e){const r=Array.from(fd);return r[3]=Number(e),de(r0,r)}const Z=Object.assign(Object.assign({name:"common"},Wt),{baseColor:se.neutralBase,primaryColor:se.primaryDefault,primaryColorHover:se.primaryHover,primaryColorPressed:se.primaryActive,primaryColorSuppl:se.primarySuppl,infoColor:se.infoDefault,infoColorHover:se.infoHover,infoColorPressed:se.infoActive,infoColorSuppl:se.infoSuppl,successColor:se.successDefault,successColorHover:se.successHover,successColorPressed:se.successActive,successColorSuppl:se.successSuppl,warningColor:se.warningDefault,warningColorHover:se.warningHover,warningColorPressed:se.warningActive,warningColorSuppl:se.warningSuppl,errorColor:se.errorDefault,errorColorHover:se.errorHover,errorColorPressed:se.errorActive,errorColorSuppl:se.errorSuppl,textColorBase:se.neutralTextBase,textColor1:be(se.alpha1),textColor2:be(se.alpha2),textColor3:be(se.alpha3),textColorDisabled:be(se.alpha4),placeholderColor:be(se.alpha4),placeholderColorDisabled:be(se.alpha5),iconColor:be(se.alpha4),iconColorDisabled:be(se.alpha5),iconColorHover:be(Number(se.alpha4)*1.25),iconColorPressed:be(Number(se.alpha4)*.8),opacity1:se.alpha1,opacity2:se.alpha2,opacity3:se.alpha3,opacity4:se.alpha4,opacity5:se.alpha5,dividerColor:be(se.alphaDivider),borderColor:be(se.alphaBorder),closeIconColorHover:be(Number(se.alphaClose)),closeIconColor:be(Number(se.alphaClose)),closeIconColorPressed:be(Number(se.alphaClose)),closeColorHover:"rgba(255, 255, 255, .12)",closeColorPressed:"rgba(255, 255, 255, .08)",clearColor:be(se.alpha4),clearColorHover:Be(be(se.alpha4),{alpha:1.25}),clearColorPressed:Be(be(se.alpha4),{alpha:.8}),scrollbarColor:be(se.alphaScrollbar),scrollbarColorHover:be(se.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:be(se.alphaProgressRail),railColor:be(se.alphaRail),popoverColor:se.neutralPopover,tableColor:se.neutralCard,cardColor:se.neutralCard,modalColor:se.neutralModal,bodyColor:se.neutralBody,tagColor:t0(se.alphaTag),avatarColor:be(se.alphaAvatar),invertedColor:se.neutralBase,inputColor:be(se.alphaInput),codeColor:be(se.alphaCode),tabColor:be(se.alphaTab),actionColor:be(se.alphaAction),tableHeaderColor:be(se.alphaAction),hoverColor:be(se.alphaPending),tableColorHover:be(se.alphaTablePending),tableColorStriped:be(se.alphaTableStriped),pressedColor:be(se.alphaPressed),opacityDisabled:se.alphaDisabled,inputColorDisabled:be(se.alphaDisabledInput),buttonColor2:"rgba(255, 255, 255, .08)",buttonColor2Hover:"rgba(255, 255, 255, .12)",buttonColor2Pressed:"rgba(255, 255, 255, .08)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .24), 0 3px 6px 0 rgba(0, 0, 0, .18), 0 5px 12px 4px rgba(0, 0, 0, .12)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .24), 0 6px 12px 0 rgba(0, 0, 0, .16), 0 9px 18px 8px rgba(0, 0, 0, .10)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),me={neutralBase:"#FFF",neutralInvertBase:"#000",neutralTextBase:"#000",neutralPopover:"#fff",neutralCard:"#fff",neutralModal:"#fff",neutralBody:"#fff",alpha1:"0.82",alpha2:"0.72",alpha3:"0.38",alpha4:"0.24",alpha5:"0.18",alphaClose:"0.6",alphaDisabled:"0.5",alphaAvatar:"0.2",alphaProgressRail:".08",alphaInput:"0",alphaScrollbar:"0.25",alphaScrollbarHover:"0.4",primaryHover:"#36ad6a",primaryDefault:"#18a058",primaryActive:"#0c7a43",primarySuppl:"#36ad6a",infoHover:"#4098fc",infoDefault:"#2080f0",infoActive:"#1060c9",infoSuppl:"#4098fc",errorHover:"#de576d",errorDefault:"#d03050",errorActive:"#ab1f3f",errorSuppl:"#de576d",warningHover:"#fcb040",warningDefault:"#f0a020",warningActive:"#c97c10",warningSuppl:"#fcb040",successHover:"#36ad6a",successDefault:"#18a058",successActive:"#0c7a43",successSuppl:"#36ad6a"},o0=Gr(me.neutralBase),pd=Gr(me.neutralInvertBase),i0=`rgba(${pd.slice(0,3).join(", ")}, `;function Ds(e){return`${i0+String(e)})`}function or(e){const r=Array.from(pd);return r[3]=Number(e),de(o0,r)}const Xr=Object.assign(Object.assign({name:"common"},Wt),{baseColor:me.neutralBase,primaryColor:me.primaryDefault,primaryColorHover:me.primaryHover,primaryColorPressed:me.primaryActive,primaryColorSuppl:me.primarySuppl,infoColor:me.infoDefault,infoColorHover:me.infoHover,infoColorPressed:me.infoActive,infoColorSuppl:me.infoSuppl,successColor:me.successDefault,successColorHover:me.successHover,successColorPressed:me.successActive,successColorSuppl:me.successSuppl,warningColor:me.warningDefault,warningColorHover:me.warningHover,warningColorPressed:me.warningActive,warningColorSuppl:me.warningSuppl,errorColor:me.errorDefault,errorColorHover:me.errorHover,errorColorPressed:me.errorActive,errorColorSuppl:me.errorSuppl,textColorBase:me.neutralTextBase,textColor1:"rgb(31, 34, 37)",textColor2:"rgb(51, 54, 57)",textColor3:"rgb(118, 124, 130)",textColorDisabled:or(me.alpha4),placeholderColor:or(me.alpha4),placeholderColorDisabled:or(me.alpha5),iconColor:or(me.alpha4),iconColorHover:Be(or(me.alpha4),{lightness:.75}),iconColorPressed:Be(or(me.alpha4),{lightness:.9}),iconColorDisabled:or(me.alpha5),opacity1:me.alpha1,opacity2:me.alpha2,opacity3:me.alpha3,opacity4:me.alpha4,opacity5:me.alpha5,dividerColor:"rgb(239, 239, 245)",borderColor:"rgb(224, 224, 230)",closeIconColor:or(Number(me.alphaClose)),closeIconColorHover:or(Number(me.alphaClose)),closeIconColorPressed:or(Number(me.alphaClose)),closeColorHover:"rgba(0, 0, 0, .09)",closeColorPressed:"rgba(0, 0, 0, .13)",clearColor:or(me.alpha4),clearColorHover:Be(or(me.alpha4),{lightness:.75}),clearColorPressed:Be(or(me.alpha4),{lightness:.9}),scrollbarColor:Ds(me.alphaScrollbar),scrollbarColorHover:Ds(me.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:or(me.alphaProgressRail),railColor:"rgb(219, 219, 223)",popoverColor:me.neutralPopover,tableColor:me.neutralCard,cardColor:me.neutralCard,modalColor:me.neutralModal,bodyColor:me.neutralBody,tagColor:"#eee",avatarColor:or(me.alphaAvatar),invertedColor:"rgb(0, 20, 40)",inputColor:or(me.alphaInput),codeColor:"rgb(244, 244, 248)",tabColor:"rgb(247, 247, 250)",actionColor:"rgb(250, 250, 252)",tableHeaderColor:"rgb(250, 250, 252)",hoverColor:"rgb(243, 243, 245)",tableColorHover:"rgba(0, 0, 100, 0.03)",tableColorStriped:"rgba(0, 0, 100, 0.02)",pressedColor:"rgb(237, 237, 239)",opacityDisabled:me.alphaDisabled,inputColorDisabled:"rgb(250, 250, 252)",buttonColor2:"rgba(46, 51, 56, .05)",buttonColor2Hover:"rgba(46, 51, 56, .09)",buttonColor2Pressed:"rgba(46, 51, 56, .13)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .08), 0 3px 6px 0 rgba(0, 0, 0, .06), 0 5px 12px 4px rgba(0, 0, 0, .04)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .12), 0 6px 16px 0 rgba(0, 0, 0, .08), 0 9px 28px 8px rgba(0, 0, 0, .05)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),a0={railInsetHorizontalBottom:"auto 2px 4px 2px",railInsetHorizontalTop:"4px 2px auto 2px",railInsetVerticalRight:"2px 4px 2px auto",railInsetVerticalLeft:"2px auto 2px 4px",railColor:"transparent"};function hd(e){const{scrollbarColor:r,scrollbarColorHover:n,scrollbarHeight:t,scrollbarWidth:o,scrollbarBorderRadius:i}=e;return Object.assign(Object.assign({},a0),{height:t,width:o,borderRadius:i,color:r,colorHover:n})}const md={name:"Scrollbar",common:Xr,self:hd},lr={name:"Scrollbar",common:Z,self:hd},s0={iconSizeTiny:"28px",iconSizeSmall:"34px",iconSizeMedium:"40px",iconSizeLarge:"46px",iconSizeHuge:"52px"};function gd(e){const{textColorDisabled:r,iconColor:n,textColor2:t,fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l}=e;return Object.assign(Object.assign({},s0),{fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l,textColor:r,iconColor:n,extraTextColor:t})}const Sd={name:"Empty",common:Xr,self:gd},Nn={name:"Empty",common:Z,self:gd},l0={height:"calc(var(--n-option-height) * 7.6)",paddingTiny:"4px 0",paddingSmall:"4px 0",paddingMedium:"4px 0",paddingLarge:"4px 0",paddingHuge:"4px 0",optionPaddingTiny:"0 12px",optionPaddingSmall:"0 12px",optionPaddingMedium:"0 12px",optionPaddingLarge:"0 12px",optionPaddingHuge:"0 12px",loadingSize:"18px"};function Cd(e){const{borderRadius:r,popoverColor:n,textColor3:t,dividerColor:o,textColor2:i,primaryColorPressed:a,textColorDisabled:s,primaryColor:l,opacityDisabled:c,hoverColor:d,fontSizeTiny:u,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,fontSizeHuge:h,heightTiny:C,heightSmall:S,heightMedium:v,heightLarge:A,heightHuge:x}=e;return Object.assign(Object.assign({},l0),{optionFontSizeTiny:u,optionFontSizeSmall:m,optionFontSizeMedium:p,optionFontSizeLarge:g,optionFontSizeHuge:h,optionHeightTiny:C,optionHeightSmall:S,optionHeightMedium:v,optionHeightLarge:A,optionHeightHuge:x,borderRadius:r,color:n,groupHeaderTextColor:t,actionDividerColor:o,optionTextColor:i,optionTextColorPressed:a,optionTextColorDisabled:s,optionTextColorActive:l,optionOpacityDisabled:c,optionCheckColor:l,optionColorPending:d,optionColorActive:"rgba(0, 0, 0, 0)",optionColorActivePending:d,actionTextColor:i,loadingColor:l})}const c0={name:"InternalSelectMenu",common:Xr,peers:{Scrollbar:md,Empty:Sd},self:Cd},Yt={name:"InternalSelectMenu",common:Z,peers:{Scrollbar:lr,Empty:Nn},self:Cd},d0={space:"6px",spaceArrow:"10px",arrowOffset:"10px",arrowOffsetVertical:"10px",arrowHeight:"6px",padding:"8px 14px"};function Ed(e){const{boxShadow2:r,popoverColor:n,textColor2:t,borderRadius:o,fontSize:i,dividerColor:a}=e;return Object.assign(Object.assign({},d0),{fontSize:i,borderRadius:o,color:n,dividerColor:a,textColor:t,boxShadow:r})}const u0={name:"Popover",common:Xr,peers:{Scrollbar:md},self:Ed},yn={name:"Popover",common:Z,peers:{Scrollbar:lr},self:Ed},f0={closeIconSizeTiny:"12px",closeIconSizeSmall:"12px",closeIconSizeMedium:"14px",closeIconSizeLarge:"14px",closeSizeTiny:"16px",closeSizeSmall:"16px",closeSizeMedium:"18px",closeSizeLarge:"18px",padding:"0 7px",closeMargin:"0 0 0 4px"},vd={name:"Tag",common:Z,self(e){const{textColor2:r,primaryColorHover:n,primaryColorPressed:t,primaryColor:o,infoColor:i,successColor:a,warningColor:s,errorColor:l,baseColor:c,borderColor:d,tagColor:u,opacityDisabled:m,closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:C,closeColorPressed:S,borderRadiusSmall:v,fontSizeMini:A,fontSizeTiny:x,fontSizeSmall:P,fontSizeMedium:w,heightMini:F,heightTiny:z,heightSmall:D,heightMedium:$,buttonColor2Hover:J,buttonColor2Pressed:T,fontWeightStrong:H}=e;return Object.assign(Object.assign({},f0),{closeBorderRadius:v,heightTiny:F,heightSmall:z,heightMedium:D,heightLarge:$,borderRadius:v,opacityDisabled:m,fontSizeTiny:A,fontSizeSmall:x,fontSizeMedium:P,fontSizeLarge:w,fontWeightStrong:H,textColorCheckable:r,textColorHoverCheckable:r,textColorPressedCheckable:r,textColorChecked:c,colorCheckable:"#0000",colorHoverCheckable:J,colorPressedCheckable:T,colorChecked:o,colorCheckedHover:n,colorCheckedPressed:t,border:`1px solid ${d}`,textColor:r,color:u,colorBordered:"#0000",closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:C,closeColorPressed:S,borderPrimary:`1px solid ${le(o,{alpha:.3})}`,textColorPrimary:o,colorPrimary:le(o,{alpha:.16}),colorBorderedPrimary:"#0000",closeIconColorPrimary:Be(o,{lightness:.7}),closeIconColorHoverPrimary:Be(o,{lightness:.7}),closeIconColorPressedPrimary:Be(o,{lightness:.7}),closeColorHoverPrimary:le(o,{alpha:.16}),closeColorPressedPrimary:le(o,{alpha:.12}),borderInfo:`1px solid ${le(i,{alpha:.3})}`,textColorInfo:i,colorInfo:le(i,{alpha:.16}),colorBorderedInfo:"#0000",closeIconColorInfo:Be(i,{alpha:.7}),closeIconColorHoverInfo:Be(i,{alpha:.7}),closeIconColorPressedInfo:Be(i,{alpha:.7}),closeColorHoverInfo:le(i,{alpha:.16}),closeColorPressedInfo:le(i,{alpha:.12}),borderSuccess:`1px solid ${le(a,{alpha:.3})}`,textColorSuccess:a,colorSuccess:le(a,{alpha:.16}),colorBorderedSuccess:"#0000",closeIconColorSuccess:Be(a,{alpha:.7}),closeIconColorHoverSuccess:Be(a,{alpha:.7}),closeIconColorPressedSuccess:Be(a,{alpha:.7}),closeColorHoverSuccess:le(a,{alpha:.16}),closeColorPressedSuccess:le(a,{alpha:.12}),borderWarning:`1px solid ${le(s,{alpha:.3})}`,textColorWarning:s,colorWarning:le(s,{alpha:.16}),colorBorderedWarning:"#0000",closeIconColorWarning:Be(s,{alpha:.7}),closeIconColorHoverWarning:Be(s,{alpha:.7}),closeIconColorPressedWarning:Be(s,{alpha:.7}),closeColorHoverWarning:le(s,{alpha:.16}),closeColorPressedWarning:le(s,{alpha:.11}),borderError:`1px solid ${le(l,{alpha:.3})}`,textColorError:l,colorError:le(l,{alpha:.16}),colorBorderedError:"#0000",closeIconColorError:Be(l,{alpha:.7}),closeIconColorHoverError:Be(l,{alpha:.7}),closeIconColorPressedError:Be(l,{alpha:.7}),closeColorHoverError:le(l,{alpha:.16}),closeColorPressedError:le(l,{alpha:.12})})}},bd={paddingSingle:"0 26px 0 12px",paddingMultiple:"3px 26px 0 12px",clearSize:"16px",arrowSize:"16px"},Ca={name:"InternalSelection",common:Z,peers:{Popover:yn},self(e){const{borderRadius:r,textColor2:n,textColorDisabled:t,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,iconColor:m,iconColorDisabled:p,clearColor:g,clearColorHover:h,clearColorPressed:C,placeholderColor:S,placeholderColorDisabled:v,fontSizeTiny:A,fontSizeSmall:x,fontSizeMedium:P,fontSizeLarge:w,heightTiny:F,heightSmall:z,heightMedium:D,heightLarge:$,fontWeight:J}=e;return Object.assign(Object.assign({},bd),{fontWeight:J,fontSizeTiny:A,fontSizeSmall:x,fontSizeMedium:P,fontSizeLarge:w,heightTiny:F,heightSmall:z,heightMedium:D,heightLarge:$,borderRadius:r,textColor:n,textColorDisabled:t,placeholderColor:S,placeholderColorDisabled:v,color:o,colorDisabled:i,colorActive:le(a,{alpha:.1}),border:"1px solid #0000",borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 8px 0 ${le(a,{alpha:.4})}`,boxShadowFocus:`0 0 8px 0 ${le(a,{alpha:.4})}`,caretColor:a,arrowColor:m,arrowColorDisabled:p,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,colorActiveWarning:le(l,{alpha:.1}),caretColorWarning:l,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,borderActiveError:`1px solid ${d}`,borderFocusError:`1px solid ${u}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 8px 0 ${le(d,{alpha:.4})}`,boxShadowFocusError:`0 0 8px 0 ${le(d,{alpha:.4})}`,colorActiveError:le(d,{alpha:.1}),caretColorError:d,clearColor:g,clearColorHover:h,clearColorPressed:C})}};function p0(e){const{borderRadius:r,textColor2:n,textColorDisabled:t,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,borderColor:m,iconColor:p,iconColorDisabled:g,clearColor:h,clearColorHover:C,clearColorPressed:S,placeholderColor:v,placeholderColorDisabled:A,fontSizeTiny:x,fontSizeSmall:P,fontSizeMedium:w,fontSizeLarge:F,heightTiny:z,heightSmall:D,heightMedium:$,heightLarge:J,fontWeight:T}=e;return Object.assign(Object.assign({},bd),{fontSizeTiny:x,fontSizeSmall:P,fontSizeMedium:w,fontSizeLarge:F,heightTiny:z,heightSmall:D,heightMedium:$,heightLarge:J,borderRadius:r,fontWeight:T,textColor:n,textColorDisabled:t,placeholderColor:v,placeholderColorDisabled:A,color:o,colorDisabled:i,colorActive:o,border:`1px solid ${m}`,borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 0 2px ${le(a,{alpha:.2})}`,boxShadowFocus:`0 0 0 2px ${le(a,{alpha:.2})}`,caretColor:a,arrowColor:p,arrowColorDisabled:g,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,boxShadowFocusWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,colorActiveWarning:o,caretColorWarning:l,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,borderActiveError:`1px solid ${d}`,borderFocusError:`1px solid ${u}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 0 2px ${le(d,{alpha:.2})}`,boxShadowFocusError:`0 0 0 2px ${le(d,{alpha:.2})}`,colorActiveError:o,caretColorError:d,clearColor:h,clearColorHover:C,clearColorPressed:S})}const h0={name:"InternalSelection",common:Xr,peers:{Popover:u0},self:p0},m0={iconMargin:"11px 8px 0 12px",iconMarginRtl:"11px 12px 0 8px",iconSize:"24px",closeIconSize:"16px",closeSize:"20px",closeMargin:"13px 14px 0 0",closeMarginRtl:"13px 0 0 14px",padding:"13px"},g0={name:"Alert",common:Z,self(e){const{lineHeight:r,borderRadius:n,fontWeightStrong:t,dividerColor:o,inputColor:i,textColor1:a,textColor2:s,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,infoColorSuppl:p,successColorSuppl:g,warningColorSuppl:h,errorColorSuppl:C,fontSize:S}=e;return Object.assign(Object.assign({},m0),{fontSize:S,lineHeight:r,titleFontWeight:t,borderRadius:n,border:`1px solid ${o}`,color:i,titleTextColor:a,iconColor:s,contentTextColor:s,closeBorderRadius:n,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,borderInfo:`1px solid ${le(p,{alpha:.35})}`,colorInfo:le(p,{alpha:.25}),titleTextColorInfo:a,iconColorInfo:p,contentTextColorInfo:s,closeColorHoverInfo:l,closeColorPressedInfo:c,closeIconColorInfo:d,closeIconColorHoverInfo:u,closeIconColorPressedInfo:m,borderSuccess:`1px solid ${le(g,{alpha:.35})}`,colorSuccess:le(g,{alpha:.25}),titleTextColorSuccess:a,iconColorSuccess:g,contentTextColorSuccess:s,closeColorHoverSuccess:l,closeColorPressedSuccess:c,closeIconColorSuccess:d,closeIconColorHoverSuccess:u,closeIconColorPressedSuccess:m,borderWarning:`1px solid ${le(h,{alpha:.35})}`,colorWarning:le(h,{alpha:.25}),titleTextColorWarning:a,iconColorWarning:h,contentTextColorWarning:s,closeColorHoverWarning:l,closeColorPressedWarning:c,closeIconColorWarning:d,closeIconColorHoverWarning:u,closeIconColorPressedWarning:m,borderError:`1px solid ${le(C,{alpha:.35})}`,colorError:le(C,{alpha:.25}),titleTextColorError:a,iconColorError:C,contentTextColorError:s,closeColorHoverError:l,closeColorPressedError:c,closeIconColorError:d,closeIconColorHoverError:u,closeIconColorPressedError:m})}},{cubicBezierEaseInOut:Ir,cubicBezierEaseOut:S0,cubicBezierEaseIn:C0}=Wt;function _d({overflow:e="hidden",duration:r=".3s",originalTransition:n="",leavingDelay:t="0s",foldPadding:o=!1,enterToProps:i=void 0,leaveToProps:a=void 0,reverse:s=!1}={}){const l=s?"leave":"enter",c=s?"enter":"leave";return[Pe(`&.fade-in-height-expand-transition-${c}-from,
 &.fade-in-height-expand-transition-${l}-to`,Object.assign(Object.assign({},i),{opacity:1})),Pe(`&.fade-in-height-expand-transition-${c}-to,
 &.fade-in-height-expand-transition-${l}-from`,Object.assign(Object.assign({},a),{opacity:0,marginTop:"0 !important",marginBottom:"0 !important",paddingTop:o?"0 !important":void 0,paddingBottom:o?"0 !important":void 0})),Pe(`&.fade-in-height-expand-transition-${c}-active`,`
 overflow: ${e};
 transition:
 max-height ${r} ${Ir} ${t},
 opacity ${r} ${S0} ${t},
 margin-top ${r} ${Ir} ${t},
 margin-bottom ${r} ${Ir} ${t},
 padding-top ${r} ${Ir} ${t},
 padding-bottom ${r} ${Ir} ${t}
 ${n?`,${n}`:""}
 `),Pe(`&.fade-in-height-expand-transition-${l}-active`,`
 overflow: ${e};
 transition:
 max-height ${r} ${Ir},
 opacity ${r} ${C0},
 margin-top ${r} ${Ir},
 margin-bottom ${r} ${Ir},
 padding-top ${r} ${Ir},
 padding-bottom ${r} ${Ir}
 ${n?`,${n}`:""}
 `)]}const E0={linkFontSize:"13px",linkPadding:"0 0 0 16px",railWidth:"4px"};function v0(e){const{borderRadius:r,railColor:n,primaryColor:t,primaryColorHover:o,primaryColorPressed:i,textColor2:a}=e;return Object.assign(Object.assign({},E0),{borderRadius:r,railColor:n,railColorActive:t,linkColor:le(t,{alpha:.15}),linkTextColor:a,linkTextColorHover:o,linkTextColorPressed:i,linkTextColorActive:t})}const b0={name:"Anchor",common:Z,self:v0},_0={paddingTiny:"0 8px",paddingSmall:"0 10px",paddingMedium:"0 12px",paddingLarge:"0 14px",clearSize:"16px"};function A0(e){const{textColor2:r,textColor3:n,textColorDisabled:t,primaryColor:o,primaryColorHover:i,inputColor:a,inputColorDisabled:s,warningColor:l,warningColorHover:c,errorColor:d,errorColorHover:u,borderRadius:m,lineHeight:p,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:C,fontSizeLarge:S,heightTiny:v,heightSmall:A,heightMedium:x,heightLarge:P,clearColor:w,clearColorHover:F,clearColorPressed:z,placeholderColor:D,placeholderColorDisabled:$,iconColor:J,iconColorDisabled:T,iconColorHover:H,iconColorPressed:E,fontWeight:j}=e;return Object.assign(Object.assign({},_0),{fontWeight:j,countTextColorDisabled:t,countTextColor:n,heightTiny:v,heightSmall:A,heightMedium:x,heightLarge:P,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:C,fontSizeLarge:S,lineHeight:p,lineHeightTextarea:p,borderRadius:m,iconSize:"16px",groupLabelColor:a,textColor:r,textColorDisabled:t,textDecorationColor:r,groupLabelTextColor:r,caretColor:o,placeholderColor:D,placeholderColorDisabled:$,color:a,colorDisabled:s,colorFocus:le(o,{alpha:.1}),groupLabelBorder:"1px solid #0000",border:"1px solid #0000",borderHover:`1px solid ${i}`,borderDisabled:"1px solid #0000",borderFocus:`1px solid ${i}`,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`,loadingColor:o,loadingColorWarning:l,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,colorFocusWarning:le(l,{alpha:.1}),borderFocusWarning:`1px solid ${c}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.3})}`,caretColorWarning:l,loadingColorError:d,borderError:`1px solid ${d}`,borderHoverError:`1px solid ${u}`,colorFocusError:le(d,{alpha:.1}),borderFocusError:`1px solid ${u}`,boxShadowFocusError:`0 0 8px 0 ${le(d,{alpha:.3})}`,caretColorError:d,clearColor:w,clearColorHover:F,clearColorPressed:z,iconColor:J,iconColorDisabled:T,iconColorHover:H,iconColorPressed:E,suffixTextColor:r})}const Cr={name:"Input",common:Z,peers:{Scrollbar:lr},self:A0};function T0(e){const{boxShadow2:r}=e;return{menuBoxShadow:r}}const x0={name:"AutoComplete",common:Z,peers:{InternalSelectMenu:Yt,Input:Cr},self:T0};function P0(e){const{borderRadius:r,avatarColor:n,cardColor:t,fontSize:o,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,modalColor:d,popoverColor:u}=e;return{borderRadius:r,fontSize:o,border:`2px solid ${t}`,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,color:de(t,n),colorModal:de(d,n),colorPopover:de(u,n)}}const Ad={name:"Avatar",common:Z,self:P0};function R0(){return{gap:"-12px"}}const I0={name:"AvatarGroup",common:Z,peers:{Avatar:Ad},self:R0},N0={width:"44px",height:"44px",borderRadius:"22px",iconSize:"26px"},y0={name:"BackTop",common:Z,self(e){const{popoverColor:r,textColor2:n,primaryColorHover:t,primaryColorPressed:o}=e;return Object.assign(Object.assign({},N0),{color:r,textColor:n,iconColor:n,iconColorHover:t,iconColorPressed:o,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)"})}},O0={name:"Badge",common:Z,self(e){const{errorColorSuppl:r,infoColorSuppl:n,successColorSuppl:t,warningColorSuppl:o,fontFamily:i}=e;return{color:r,colorInfo:n,colorSuccess:t,colorError:r,colorWarning:o,fontSize:"12px",fontFamily:i}}},D0={fontWeightActive:"400"};function w0(e){const{fontSize:r,textColor3:n,textColor2:t,borderRadius:o,buttonColor2Hover:i,buttonColor2Pressed:a}=e;return Object.assign(Object.assign({},D0),{fontSize:r,itemLineHeight:"1.25",itemTextColor:n,itemTextColorHover:t,itemTextColorPressed:t,itemTextColorActive:t,itemBorderRadius:o,itemColorHover:i,itemColorPressed:a,separatorColor:n})}const L0={name:"Breadcrumb",common:Z,self:w0},M0={paddingTiny:"0 6px",paddingSmall:"0 10px",paddingMedium:"0 14px",paddingLarge:"0 18px",paddingRoundTiny:"0 10px",paddingRoundSmall:"0 14px",paddingRoundMedium:"0 18px",paddingRoundLarge:"0 22px",iconMarginTiny:"6px",iconMarginSmall:"6px",iconMarginMedium:"6px",iconMarginLarge:"6px",iconSizeTiny:"14px",iconSizeSmall:"18px",iconSizeMedium:"18px",iconSizeLarge:"20px",rippleDuration:".6s"};function Td(e){const{heightTiny:r,heightSmall:n,heightMedium:t,heightLarge:o,borderRadius:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:d,textColor2:u,textColor3:m,primaryColorHover:p,primaryColorPressed:g,borderColor:h,primaryColor:C,baseColor:S,infoColor:v,infoColorHover:A,infoColorPressed:x,successColor:P,successColorHover:w,successColorPressed:F,warningColor:z,warningColorHover:D,warningColorPressed:$,errorColor:J,errorColorHover:T,errorColorPressed:H,fontWeight:E,buttonColor2:j,buttonColor2Hover:ae,buttonColor2Pressed:V,fontWeightStrong:te}=e;return Object.assign(Object.assign({},M0),{heightTiny:r,heightSmall:n,heightMedium:t,heightLarge:o,borderRadiusTiny:i,borderRadiusSmall:i,borderRadiusMedium:i,borderRadiusLarge:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:d,colorOpacitySecondary:"0.16",colorOpacitySecondaryHover:"0.22",colorOpacitySecondaryPressed:"0.28",colorSecondary:j,colorSecondaryHover:ae,colorSecondaryPressed:V,colorTertiary:j,colorTertiaryHover:ae,colorTertiaryPressed:V,colorQuaternary:"#0000",colorQuaternaryHover:ae,colorQuaternaryPressed:V,color:"#0000",colorHover:"#0000",colorPressed:"#0000",colorFocus:"#0000",colorDisabled:"#0000",textColor:u,textColorTertiary:m,textColorHover:p,textColorPressed:g,textColorFocus:p,textColorDisabled:u,textColorText:u,textColorTextHover:p,textColorTextPressed:g,textColorTextFocus:p,textColorTextDisabled:u,textColorGhost:u,textColorGhostHover:p,textColorGhostPressed:g,textColorGhostFocus:p,textColorGhostDisabled:u,border:`1px solid ${h}`,borderHover:`1px solid ${p}`,borderPressed:`1px solid ${g}`,borderFocus:`1px solid ${p}`,borderDisabled:`1px solid ${h}`,rippleColor:C,colorPrimary:C,colorHoverPrimary:p,colorPressedPrimary:g,colorFocusPrimary:p,colorDisabledPrimary:C,textColorPrimary:S,textColorHoverPrimary:S,textColorPressedPrimary:S,textColorFocusPrimary:S,textColorDisabledPrimary:S,textColorTextPrimary:C,textColorTextHoverPrimary:p,textColorTextPressedPrimary:g,textColorTextFocusPrimary:p,textColorTextDisabledPrimary:u,textColorGhostPrimary:C,textColorGhostHoverPrimary:p,textColorGhostPressedPrimary:g,textColorGhostFocusPrimary:p,textColorGhostDisabledPrimary:C,borderPrimary:`1px solid ${C}`,borderHoverPrimary:`1px solid ${p}`,borderPressedPrimary:`1px solid ${g}`,borderFocusPrimary:`1px solid ${p}`,borderDisabledPrimary:`1px solid ${C}`,rippleColorPrimary:C,colorInfo:v,colorHoverInfo:A,colorPressedInfo:x,colorFocusInfo:A,colorDisabledInfo:v,textColorInfo:S,textColorHoverInfo:S,textColorPressedInfo:S,textColorFocusInfo:S,textColorDisabledInfo:S,textColorTextInfo:v,textColorTextHoverInfo:A,textColorTextPressedInfo:x,textColorTextFocusInfo:A,textColorTextDisabledInfo:u,textColorGhostInfo:v,textColorGhostHoverInfo:A,textColorGhostPressedInfo:x,textColorGhostFocusInfo:A,textColorGhostDisabledInfo:v,borderInfo:`1px solid ${v}`,borderHoverInfo:`1px solid ${A}`,borderPressedInfo:`1px solid ${x}`,borderFocusInfo:`1px solid ${A}`,borderDisabledInfo:`1px solid ${v}`,rippleColorInfo:v,colorSuccess:P,colorHoverSuccess:w,colorPressedSuccess:F,colorFocusSuccess:w,colorDisabledSuccess:P,textColorSuccess:S,textColorHoverSuccess:S,textColorPressedSuccess:S,textColorFocusSuccess:S,textColorDisabledSuccess:S,textColorTextSuccess:P,textColorTextHoverSuccess:w,textColorTextPressedSuccess:F,textColorTextFocusSuccess:w,textColorTextDisabledSuccess:u,textColorGhostSuccess:P,textColorGhostHoverSuccess:w,textColorGhostPressedSuccess:F,textColorGhostFocusSuccess:w,textColorGhostDisabledSuccess:P,borderSuccess:`1px solid ${P}`,borderHoverSuccess:`1px solid ${w}`,borderPressedSuccess:`1px solid ${F}`,borderFocusSuccess:`1px solid ${w}`,borderDisabledSuccess:`1px solid ${P}`,rippleColorSuccess:P,colorWarning:z,colorHoverWarning:D,colorPressedWarning:$,colorFocusWarning:D,colorDisabledWarning:z,textColorWarning:S,textColorHoverWarning:S,textColorPressedWarning:S,textColorFocusWarning:S,textColorDisabledWarning:S,textColorTextWarning:z,textColorTextHoverWarning:D,textColorTextPressedWarning:$,textColorTextFocusWarning:D,textColorTextDisabledWarning:u,textColorGhostWarning:z,textColorGhostHoverWarning:D,textColorGhostPressedWarning:$,textColorGhostFocusWarning:D,textColorGhostDisabledWarning:z,borderWarning:`1px solid ${z}`,borderHoverWarning:`1px solid ${D}`,borderPressedWarning:`1px solid ${$}`,borderFocusWarning:`1px solid ${D}`,borderDisabledWarning:`1px solid ${z}`,rippleColorWarning:z,colorError:J,colorHoverError:T,colorPressedError:H,colorFocusError:T,colorDisabledError:J,textColorError:S,textColorHoverError:S,textColorPressedError:S,textColorFocusError:S,textColorDisabledError:S,textColorTextError:J,textColorTextHoverError:T,textColorTextPressedError:H,textColorTextFocusError:T,textColorTextDisabledError:u,textColorGhostError:J,textColorGhostHoverError:T,textColorGhostPressedError:H,textColorGhostFocusError:T,textColorGhostDisabledError:J,borderError:`1px solid ${J}`,borderHoverError:`1px solid ${T}`,borderPressedError:`1px solid ${H}`,borderFocusError:`1px solid ${T}`,borderDisabledError:`1px solid ${J}`,rippleColorError:J,waveOpacity:"0.6",fontWeight:E,fontWeightStrong:te})}const a_={common:Xr,self:Td},hr={name:"Button",common:Z,self(e){const r=Td(e);return r.waveOpacity="0.8",r.colorOpacitySecondary="0.16",r.colorOpacitySecondaryHover="0.2",r.colorOpacitySecondaryPressed="0.12",r}},U0={titleFontSize:"22px"};function F0(e){const{borderRadius:r,fontSize:n,lineHeight:t,textColor2:o,textColor1:i,textColorDisabled:a,dividerColor:s,fontWeightStrong:l,primaryColor:c,baseColor:d,hoverColor:u,cardColor:m,modalColor:p,popoverColor:g}=e;return Object.assign(Object.assign({},U0),{borderRadius:r,borderColor:de(m,s),borderColorModal:de(p,s),borderColorPopover:de(g,s),textColor:o,titleFontWeight:l,titleTextColor:i,dayTextColor:a,fontSize:n,lineHeight:t,dateColorCurrent:c,dateTextColorCurrent:d,cellColorHover:de(m,u),cellColorHoverModal:de(p,u),cellColorHoverPopover:de(g,u),cellColor:m,cellColorModal:p,cellColorPopover:g,barColor:c})}const H0={name:"Calendar",common:Z,peers:{Button:hr},self:F0},k0={paddingSmall:"12px 16px 12px",paddingMedium:"19px 24px 20px",paddingLarge:"23px 32px 24px",paddingHuge:"27px 40px 28px",titleFontSizeSmall:"16px",titleFontSizeMedium:"18px",titleFontSizeLarge:"18px",titleFontSizeHuge:"18px",closeIconSize:"18px",closeSize:"22px"};function B0(e){const{primaryColor:r,borderRadius:n,lineHeight:t,fontSize:o,cardColor:i,textColor2:a,textColor1:s,dividerColor:l,fontWeightStrong:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,closeColorHover:p,closeColorPressed:g,modalColor:h,boxShadow1:C,popoverColor:S,actionColor:v}=e;return Object.assign(Object.assign({},k0),{lineHeight:t,color:i,colorModal:h,colorPopover:S,colorTarget:r,colorEmbedded:v,colorEmbeddedModal:v,colorEmbeddedPopover:v,textColor:a,titleTextColor:s,borderColor:l,actionColor:v,titleFontWeight:c,closeColorHover:p,closeColorPressed:g,closeBorderRadius:n,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,fontSizeSmall:o,fontSizeMedium:o,fontSizeLarge:o,fontSizeHuge:o,boxShadow:C,borderRadius:n})}const xd={name:"Card",common:Z,self(e){const r=B0(e),{cardColor:n,modalColor:t,popoverColor:o}=e;return r.colorEmbedded=n,r.colorEmbeddedModal=t,r.colorEmbeddedPopover=o,r}};function z0(){return{dotSize:"8px",dotColor:"rgba(255, 255, 255, .3)",dotColorActive:"rgba(255, 255, 255, 1)",dotColorFocus:"rgba(255, 255, 255, .5)",dotLineWidth:"16px",dotLineWidthActive:"24px",arrowColor:"#eee"}}const W0={name:"Carousel",common:Z,self:z0},$0={sizeSmall:"14px",sizeMedium:"16px",sizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"};function j0(e){const{baseColor:r,inputColorDisabled:n,cardColor:t,modalColor:o,popoverColor:i,textColorDisabled:a,borderColor:s,primaryColor:l,textColor2:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,borderRadiusSmall:p,lineHeight:g}=e;return Object.assign(Object.assign({},$0),{labelLineHeight:g,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,borderRadius:p,color:r,colorChecked:l,colorDisabled:n,colorDisabledChecked:n,colorTableHeader:t,colorTableHeaderModal:o,colorTableHeaderPopover:i,checkMarkColor:r,checkMarkColorDisabled:a,checkMarkColorDisabledChecked:a,border:`1px solid ${s}`,borderDisabled:`1px solid ${s}`,borderDisabledChecked:`1px solid ${s}`,borderChecked:`1px solid ${l}`,borderFocus:`1px solid ${l}`,boxShadowFocus:`0 0 0 2px ${le(l,{alpha:.3})}`,textColor:c,textColorDisabled:a})}const nt={name:"Checkbox",common:Z,self(e){const{cardColor:r}=e,n=j0(e);return n.color="#0000",n.checkMarkColor=r,n}};function Y0(e){const{borderRadius:r,boxShadow2:n,popoverColor:t,textColor2:o,textColor3:i,primaryColor:a,textColorDisabled:s,dividerColor:l,hoverColor:c,fontSizeMedium:d,heightMedium:u}=e;return{menuBorderRadius:r,menuColor:t,menuBoxShadow:n,menuDividerColor:l,menuHeight:"calc(var(--n-option-height) * 6.6)",optionArrowColor:i,optionHeight:u,optionFontSize:d,optionColorHover:c,optionTextColor:o,optionTextColorActive:a,optionTextColorDisabled:s,optionCheckMarkColor:a,loadingColor:a,columnWidth:"180px"}}const G0={name:"Cascader",common:Z,peers:{InternalSelectMenu:Yt,InternalSelection:Ca,Scrollbar:lr,Checkbox:nt,Empty:Sd},self:Y0},Pd={name:"Code",common:Z,self(e){const{textColor2:r,fontSize:n,fontWeightStrong:t,textColor3:o}=e;return{textColor:r,fontSize:n,fontWeightStrong:t,"mono-3":"#5c6370","hue-1":"#56b6c2","hue-2":"#61aeee","hue-3":"#c678dd","hue-4":"#98c379","hue-5":"#e06c75","hue-5-2":"#be5046","hue-6":"#d19a66","hue-6-2":"#e6c07b",lineNumberTextColor:o}}};function Rd(e){const{fontWeight:r,textColor1:n,textColor2:t,textColorDisabled:o,dividerColor:i,fontSize:a}=e;return{titleFontSize:a,titleFontWeight:r,dividerColor:i,titleTextColor:n,titleTextColorDisabled:o,fontSize:a,textColor:t,arrowColor:t,arrowColorDisabled:o,itemMargin:"16px 0 0 0",titlePadding:"16px 0 0 0"}}const V0={common:Xr,self:Rd},q0={name:"Collapse",common:Z,self:Rd},X0=Ze("collapse","width: 100%;",[Ze("collapse-item",`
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
 `)])]),Ze("collapse-item","margin-left: 32px;"),Pe("&:first-child","margin-top: 0;"),Pe("&:first-child >",[Me("header","padding-top: 0;")]),Qe("left-arrow-placement",[Me("header",[Ze("collapse-item-arrow","margin-right: 4px;")])]),Qe("right-arrow-placement",[Me("header",[Ze("collapse-item-arrow","margin-left: 4px;")])]),Me("content-wrapper",[Me("content-inner","padding-top: 16px;"),_d({duration:"0.15s"})]),Qe("active",[Me("header",[Qe("active",[Ze("collapse-item-arrow","transform: rotate(90deg);")])])]),Pe("&:not(:first-child)","border-top: 1px solid var(--n-divider-color);"),yc("disabled",[Qe("trigger-area-main",[Me("header",[Me("header-main","cursor: pointer;"),Ze("collapse-item-arrow","cursor: default;")])]),Qe("trigger-area-arrow",[Me("header",[Ze("collapse-item-arrow","cursor: pointer;")])]),Qe("trigger-area-extra",[Me("header",[Me("header-extra","cursor: pointer;")])])]),Me("header",`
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
 `)])])]),K0=Object.assign(Object.assign({},$t.props),{defaultExpandedNames:{type:[Array,String],default:null},expandedNames:[Array,String],arrowPlacement:{type:String,default:"left"},accordion:{type:Boolean,default:!1},displayDirective:{type:String,default:"if"},triggerAreas:{type:Array,default:()=>["main","extra","arrow"]},onItemHeaderClick:[Function,Array],"onUpdate:expandedNames":[Function,Array],onUpdateExpandedNames:[Function,Array],onExpandedNamesChange:{type:[Function,Array],validator:()=>!0,default:void 0}}),Id="n-collapse",Q0=Xe({name:"Collapse",props:K0,slots:Object,setup(e,{slots:r}){const{mergedClsPrefixRef:n,inlineThemeDisabled:t,mergedRtlRef:o}=Fo(e),i=Le(e.defaultExpandedNames),a=Ee(()=>e.expandedNames),s=Ah(a,i),l=$t("Collapse","-collapse",X0,V0,e,n);function c(h){const{"onUpdate:expandedNames":C,onUpdateExpandedNames:S,onExpandedNamesChange:v}=e;S&&ft(S,h),C&&ft(C,h),v&&ft(v,h),i.value=h}function d(h){const{onItemHeaderClick:C}=e;C&&ft(C,h)}function u(h,C,S){const{accordion:v}=e,{value:A}=s;if(v)h?(c([C]),d({name:C,expanded:!0,event:S})):(c([]),d({name:C,expanded:!1,event:S}));else if(!Array.isArray(A))c([C]),d({name:C,expanded:!0,event:S});else{const x=A.slice(),P=x.findIndex(w=>C===w);~P?(x.splice(P,1),c(x),d({name:C,expanded:!1,event:S})):(x.push(C),c(x),d({name:C,expanded:!0,event:S}))}}sn(Id,{props:e,mergedClsPrefixRef:n,expandedNamesRef:s,slots:r,toggleItem:u});const m=ma("Collapse",o,n),p=Ee(()=>{const{common:{cubicBezierEaseInOut:h},self:{titleFontWeight:C,dividerColor:S,titlePadding:v,titleTextColor:A,titleTextColorDisabled:x,textColor:P,arrowColor:w,fontSize:F,titleFontSize:z,arrowColorDisabled:D,itemMargin:$}}=l.value;return{"--n-font-size":F,"--n-bezier":h,"--n-text-color":P,"--n-divider-color":S,"--n-title-padding":v,"--n-title-font-size":z,"--n-title-text-color":A,"--n-title-text-color-disabled":x,"--n-title-font-weight":C,"--n-arrow-color":w,"--n-arrow-color-disabled":D,"--n-item-margin":$}}),g=t?Fc("collapse",void 0,p,e):void 0;return{rtlEnabled:m,mergedTheme:l,mergedClsPrefix:n,cssVars:t?void 0:p,themeClass:g==null?void 0:g.themeClass,onRender:g==null?void 0:g.onRender}},render(){var e;return(e=this.onRender)===null||e===void 0||e.call(this),ne("div",{class:[`${this.mergedClsPrefix}-collapse`,this.rtlEnabled&&`${this.mergedClsPrefix}-collapse--rtl`,this.themeClass],style:this.cssVars},this.$slots)}}),J0=Xe({name:"CollapseItemContent",props:{displayDirective:{type:String,required:!0},show:Boolean,clsPrefix:{type:String,required:!0}},setup(e){return{onceTrue:_h(Ut(e,"show"))}},render(){return ne(ud,null,{default:()=>{const{show:e,displayDirective:r,onceTrue:n,clsPrefix:t}=this,o=r==="show"&&n,i=ne("div",{class:`${t}-collapse-item__content-wrapper`},ne("div",{class:`${t}-collapse-item__content-inner`},this.$slots));return o?Dl(i,[[up,e]]):e?i:null}})}}),Z0={title:String,name:[String,Number],disabled:Boolean,displayDirective:String},eC=Xe({name:"CollapseItem",props:Z0,setup(e){const{mergedRtlRef:r}=Fo(e),n=Mc(),t=yi(()=>{var u;return(u=e.name)!==null&&u!==void 0?u:n}),o=qe(Id);o||Uc("collapse-item","`n-collapse-item` must be placed inside `n-collapse`.");const{expandedNamesRef:i,props:a,mergedClsPrefixRef:s,slots:l}=o,c=Ee(()=>{const{value:u}=i;if(Array.isArray(u)){const{value:m}=t;return!~u.findIndex(p=>p===m)}else if(u){const{value:m}=t;return m!==u}return!0});return{rtlEnabled:ma("Collapse",r,s),collapseSlots:l,randomName:n,mergedClsPrefix:s,collapsed:c,triggerAreas:Ut(a,"triggerAreas"),mergedDisplayDirective:Ee(()=>{const{displayDirective:u}=e;return u||a.displayDirective}),arrowPlacement:Ee(()=>a.arrowPlacement),handleClick(u){let m="main";ms(u,"arrow")&&(m="arrow"),ms(u,"extra")&&(m="extra"),a.triggerAreas.includes(m)&&o&&!e.disabled&&o.toggleItem(c.value,t.value,u)}}},render(){const{collapseSlots:e,$slots:r,arrowPlacement:n,collapsed:t,mergedDisplayDirective:o,mergedClsPrefix:i,disabled:a,triggerAreas:s}=this,l=Ss(r.header,{collapsed:t},()=>[this.title]),c=r["header-extra"]||e["header-extra"],d=r.arrow||e.arrow;return ne("div",{class:[`${i}-collapse-item`,`${i}-collapse-item--${n}-arrow-placement`,a&&`${i}-collapse-item--disabled`,!t&&`${i}-collapse-item--active`,s.map(u=>`${i}-collapse-item--trigger-area-${u}`)]},ne("div",{class:[`${i}-collapse-item__header`,!t&&`${i}-collapse-item__header--active`]},ne("div",{class:`${i}-collapse-item__header-main`,onClick:this.handleClick},n==="right"&&l,ne("div",{class:`${i}-collapse-item-arrow`,key:this.rtlEnabled?0:1,"data-arrow":!0},Ss(d,{collapsed:t},()=>[ne(Sa,{clsPrefix:i},{default:()=>this.rtlEnabled?ne(WS,null):ne($S,null)})])),n==="left"&&l),Dh(c,{collapsed:t},u=>ne("div",{class:`${i}-collapse-item__header-extra`,onClick:this.handleClick,"data-extra":!0},u))),ne(J0,{clsPrefix:i,displayDirective:o,show:!t},r))}});function rC(e){const{cubicBezierEaseInOut:r}=e;return{bezier:r}}const nC={name:"CollapseTransition",common:Z,self:rC};function tC(e){const{fontSize:r,boxShadow2:n,popoverColor:t,textColor2:o,borderRadius:i,borderColor:a,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,dividerColor:p}=e;return{panelFontSize:r,boxShadow:n,color:t,textColor:o,borderRadius:i,border:`1px solid ${a}`,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:d,fontSizeMedium:u,fontSizeLarge:m,dividerColor:p}}const oC={name:"ColorPicker",common:Z,peers:{Input:Cr,Button:hr},self:tC},iC={abstract:Boolean,bordered:{type:Boolean,default:void 0},clsPrefix:String,locale:Object,dateLocale:Object,namespace:String,rtl:Array,tag:{type:String,default:"div"},hljs:Object,katex:Object,theme:Object,themeOverrides:Object,componentOptions:Object,icons:Object,breakpoints:Object,preflightStyleDisabled:Boolean,styleMountTarget:Object,inlineThemeDisabled:{type:Boolean,default:void 0},as:{type:String,validator:()=>(Nh("config-provider","`as` is deprecated, please use `tag` instead."),!0),default:void 0}},aC=Xe({name:"ConfigProvider",alias:["App"],props:iC,setup(e){const r=qe(dn,null),n=Ee(()=>{const{theme:h}=e;if(h===null)return;const C=r==null?void 0:r.mergedThemeRef.value;return h===void 0?C:C===void 0?h:Object.assign({},C,h)}),t=Ee(()=>{const{themeOverrides:h}=e;if(h!==null){if(h===void 0)return r==null?void 0:r.mergedThemeOverridesRef.value;{const C=r==null?void 0:r.mergedThemeOverridesRef.value;return C===void 0?h:pt({},C,h)}}}),o=yi(()=>{const{namespace:h}=e;return h===void 0?r==null?void 0:r.mergedNamespaceRef.value:h}),i=yi(()=>{const{bordered:h}=e;return h===void 0?r==null?void 0:r.mergedBorderedRef.value:h}),a=Ee(()=>{const{icons:h}=e;return h===void 0?r==null?void 0:r.mergedIconsRef.value:h}),s=Ee(()=>{const{componentOptions:h}=e;return h!==void 0?h:r==null?void 0:r.mergedComponentPropsRef.value}),l=Ee(()=>{const{clsPrefix:h}=e;return h!==void 0?h:r?r.mergedClsPrefixRef.value:Oi}),c=Ee(()=>{var h;const{rtl:C}=e;if(C===void 0)return r==null?void 0:r.mergedRtlRef.value;const S={};for(const v of C)S[v.name]=gi(v),(h=v.peers)===null||h===void 0||h.forEach(A=>{A.name in S||(S[A.name]=gi(A))});return S}),d=Ee(()=>e.breakpoints||(r==null?void 0:r.mergedBreakpointsRef.value)),u=e.inlineThemeDisabled||(r==null?void 0:r.inlineThemeDisabled),m=e.preflightStyleDisabled||(r==null?void 0:r.preflightStyleDisabled),p=e.styleMountTarget||(r==null?void 0:r.styleMountTarget),g=Ee(()=>{const{value:h}=n,{value:C}=t,S=C&&Object.keys(C).length!==0,v=h==null?void 0:h.name;return v?S?`${v}-${yt(JSON.stringify(t.value))}`:v:S?yt(JSON.stringify(t.value)):""});return sn(dn,{mergedThemeHashRef:g,mergedBreakpointsRef:d,mergedRtlRef:c,mergedIconsRef:a,mergedComponentPropsRef:s,mergedBorderedRef:i,mergedNamespaceRef:o,mergedClsPrefixRef:l,mergedLocaleRef:Ee(()=>{const{locale:h}=e;if(h!==null)return h===void 0?r==null?void 0:r.mergedLocaleRef.value:h}),mergedDateLocaleRef:Ee(()=>{const{dateLocale:h}=e;if(h!==null)return h===void 0?r==null?void 0:r.mergedDateLocaleRef.value:h}),mergedHljsRef:Ee(()=>{const{hljs:h}=e;return h===void 0?r==null?void 0:r.mergedHljsRef.value:h}),mergedKatexRef:Ee(()=>{const{katex:h}=e;return h===void 0?r==null?void 0:r.mergedKatexRef.value:h}),mergedThemeRef:n,mergedThemeOverridesRef:t,inlineThemeDisabled:u||!1,preflightStyleDisabled:m||!1,styleMountTarget:p}),{mergedClsPrefix:l,mergedBordered:i,mergedNamespace:o,mergedTheme:n,mergedThemeOverrides:t}},render(){var e,r,n,t;return this.abstract?(t=(n=this.$slots).default)===null||t===void 0?void 0:t.call(n):ne(this.as||this.tag,{class:`${this.mergedClsPrefix||Oi}-config-provider`},(r=(e=this.$slots).default)===null||r===void 0?void 0:r.call(e))}}),Nd={name:"Popselect",common:Z,peers:{Popover:yn,InternalSelectMenu:Yt}};function yd(e){const{boxShadow2:r}=e;return{menuBoxShadow:r}}const s_={name:"Select",common:Xr,peers:{InternalSelection:h0,InternalSelectMenu:c0},self:yd},Od={name:"Select",common:Z,peers:{InternalSelection:Ca,InternalSelectMenu:Yt},self:yd},sC={itemPaddingSmall:"0 4px",itemMarginSmall:"0 0 0 8px",itemMarginSmallRtl:"0 8px 0 0",itemPaddingMedium:"0 4px",itemMarginMedium:"0 0 0 8px",itemMarginMediumRtl:"0 8px 0 0",itemPaddingLarge:"0 4px",itemMarginLarge:"0 0 0 8px",itemMarginLargeRtl:"0 8px 0 0",buttonIconSizeSmall:"14px",buttonIconSizeMedium:"16px",buttonIconSizeLarge:"18px",inputWidthSmall:"60px",selectWidthSmall:"unset",inputMarginSmall:"0 0 0 8px",inputMarginSmallRtl:"0 8px 0 0",selectMarginSmall:"0 0 0 8px",prefixMarginSmall:"0 8px 0 0",suffixMarginSmall:"0 0 0 8px",inputWidthMedium:"60px",selectWidthMedium:"unset",inputMarginMedium:"0 0 0 8px",inputMarginMediumRtl:"0 8px 0 0",selectMarginMedium:"0 0 0 8px",prefixMarginMedium:"0 8px 0 0",suffixMarginMedium:"0 0 0 8px",inputWidthLarge:"60px",selectWidthLarge:"unset",inputMarginLarge:"0 0 0 8px",inputMarginLargeRtl:"0 8px 0 0",selectMarginLarge:"0 0 0 8px",prefixMarginLarge:"0 8px 0 0",suffixMarginLarge:"0 0 0 8px"};function lC(e){const{textColor2:r,primaryColor:n,primaryColorHover:t,primaryColorPressed:o,inputColorDisabled:i,textColorDisabled:a,borderColor:s,borderRadius:l,fontSizeTiny:c,fontSizeSmall:d,fontSizeMedium:u,heightTiny:m,heightSmall:p,heightMedium:g}=e;return Object.assign(Object.assign({},sC),{buttonColor:"#0000",buttonColorHover:"#0000",buttonColorPressed:"#0000",buttonBorder:`1px solid ${s}`,buttonBorderHover:`1px solid ${s}`,buttonBorderPressed:`1px solid ${s}`,buttonIconColor:r,buttonIconColorHover:r,buttonIconColorPressed:r,itemTextColor:r,itemTextColorHover:t,itemTextColorPressed:o,itemTextColorActive:n,itemTextColorDisabled:a,itemColor:"#0000",itemColorHover:"#0000",itemColorPressed:"#0000",itemColorActive:"#0000",itemColorActiveHover:"#0000",itemColorDisabled:i,itemBorder:"1px solid #0000",itemBorderHover:"1px solid #0000",itemBorderPressed:"1px solid #0000",itemBorderActive:`1px solid ${n}`,itemBorderDisabled:`1px solid ${s}`,itemBorderRadius:l,itemSizeSmall:m,itemSizeMedium:p,itemSizeLarge:g,itemFontSizeSmall:c,itemFontSizeMedium:d,itemFontSizeLarge:u,jumperFontSizeSmall:c,jumperFontSizeMedium:d,jumperFontSizeLarge:u,jumperTextColor:r,jumperTextColorDisabled:a})}const Dd={name:"Pagination",common:Z,peers:{Select:Od,Input:Cr,Popselect:Nd},self(e){const{primaryColor:r,opacity3:n}=e,t=le(r,{alpha:Number(n)}),o=lC(e);return o.itemBorderActive=`1px solid ${t}`,o.itemBorderDisabled="1px solid #0000",o}},cC={padding:"4px 0",optionIconSizeSmall:"14px",optionIconSizeMedium:"16px",optionIconSizeLarge:"16px",optionIconSizeHuge:"18px",optionSuffixWidthSmall:"14px",optionSuffixWidthMedium:"14px",optionSuffixWidthLarge:"16px",optionSuffixWidthHuge:"16px",optionIconSuffixWidthSmall:"32px",optionIconSuffixWidthMedium:"32px",optionIconSuffixWidthLarge:"36px",optionIconSuffixWidthHuge:"36px",optionPrefixWidthSmall:"14px",optionPrefixWidthMedium:"14px",optionPrefixWidthLarge:"16px",optionPrefixWidthHuge:"16px",optionIconPrefixWidthSmall:"36px",optionIconPrefixWidthMedium:"36px",optionIconPrefixWidthLarge:"40px",optionIconPrefixWidthHuge:"40px"};function dC(e){const{primaryColor:r,textColor2:n,dividerColor:t,hoverColor:o,popoverColor:i,invertedColor:a,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:d,fontSizeHuge:u,heightSmall:m,heightMedium:p,heightLarge:g,heightHuge:h,textColor3:C,opacityDisabled:S}=e;return Object.assign(Object.assign({},cC),{optionHeightSmall:m,optionHeightMedium:p,optionHeightLarge:g,optionHeightHuge:h,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:d,fontSizeHuge:u,optionTextColor:n,optionTextColorHover:n,optionTextColorActive:r,optionTextColorChildActive:r,color:i,dividerColor:t,suffixColor:n,prefixColor:n,optionColorHover:o,optionColorActive:le(r,{alpha:.1}),groupHeaderTextColor:C,optionTextColorInverted:"#BBB",optionTextColorHoverInverted:"#FFF",optionTextColorActiveInverted:"#FFF",optionTextColorChildActiveInverted:"#FFF",colorInverted:a,dividerColorInverted:"#BBB",suffixColorInverted:"#BBB",prefixColorInverted:"#BBB",optionColorHoverInverted:r,optionColorActiveInverted:r,groupHeaderTextColorInverted:"#AAA",optionOpacityDisabled:S})}const Ea={name:"Dropdown",common:Z,peers:{Popover:yn},self(e){const{primaryColorSuppl:r,primaryColor:n,popoverColor:t}=e,o=dC(e);return o.colorInverted=t,o.optionColorActive=le(n,{alpha:.15}),o.optionColorActiveInverted=r,o.optionColorHoverInverted=r,o}},uC={padding:"8px 14px"},zo={name:"Tooltip",common:Z,peers:{Popover:yn},self(e){const{borderRadius:r,boxShadow2:n,popoverColor:t,textColor2:o}=e;return Object.assign(Object.assign({},uC),{borderRadius:r,boxShadow:n,color:t,textColor:o})}},wd={name:"Ellipsis",common:Z,peers:{Tooltip:zo}},fC={radioSizeSmall:"14px",radioSizeMedium:"16px",radioSizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"},Ld={name:"Radio",common:Z,self(e){const{borderColor:r,primaryColor:n,baseColor:t,textColorDisabled:o,inputColorDisabled:i,textColor2:a,opacityDisabled:s,borderRadius:l,fontSizeSmall:c,fontSizeMedium:d,fontSizeLarge:u,heightSmall:m,heightMedium:p,heightLarge:g,lineHeight:h}=e;return Object.assign(Object.assign({},fC),{labelLineHeight:h,buttonHeightSmall:m,buttonHeightMedium:p,buttonHeightLarge:g,fontSizeSmall:c,fontSizeMedium:d,fontSizeLarge:u,boxShadow:`inset 0 0 0 1px ${r}`,boxShadowActive:`inset 0 0 0 1px ${n}`,boxShadowFocus:`inset 0 0 0 1px ${n}, 0 0 0 2px ${le(n,{alpha:.3})}`,boxShadowHover:`inset 0 0 0 1px ${n}`,boxShadowDisabled:`inset 0 0 0 1px ${r}`,color:"#0000",colorDisabled:i,colorActive:"#0000",textColor:a,textColorDisabled:o,dotColorActive:n,dotColorDisabled:r,buttonBorderColor:r,buttonBorderColorActive:n,buttonBorderColorHover:n,buttonColor:"#0000",buttonColorActive:n,buttonTextColor:a,buttonTextColorActive:t,buttonTextColorHover:n,opacityDisabled:s,buttonBoxShadowFocus:`inset 0 0 0 1px ${n}, 0 0 0 2px ${le(n,{alpha:.3})}`,buttonBoxShadowHover:`inset 0 0 0 1px ${n}`,buttonBoxShadow:"inset 0 0 0 1px #0000",buttonBorderRadius:l})}},pC={thPaddingSmall:"8px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"8px",tdPaddingMedium:"12px",tdPaddingLarge:"12px",sorterSize:"15px",resizableContainerSize:"8px",resizableSize:"2px",filterSize:"15px",paginationMargin:"12px 0 0 0",emptyPadding:"48px 0",actionPadding:"8px 12px",actionButtonMargin:"0 8px 0 0"};function hC(e){const{cardColor:r,modalColor:n,popoverColor:t,textColor2:o,textColor1:i,tableHeaderColor:a,tableColorHover:s,iconColor:l,primaryColor:c,fontWeightStrong:d,borderRadius:u,lineHeight:m,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,dividerColor:C,heightSmall:S,opacityDisabled:v,tableColorStriped:A}=e;return Object.assign(Object.assign({},pC),{actionDividerColor:C,lineHeight:m,borderRadius:u,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,borderColor:de(r,C),tdColorHover:de(r,s),tdColorSorting:de(r,s),tdColorStriped:de(r,A),thColor:de(r,a),thColorHover:de(de(r,a),s),thColorSorting:de(de(r,a),s),tdColor:r,tdTextColor:o,thTextColor:i,thFontWeight:d,thButtonColorHover:s,thIconColor:l,thIconColorActive:c,borderColorModal:de(n,C),tdColorHoverModal:de(n,s),tdColorSortingModal:de(n,s),tdColorStripedModal:de(n,A),thColorModal:de(n,a),thColorHoverModal:de(de(n,a),s),thColorSortingModal:de(de(n,a),s),tdColorModal:n,borderColorPopover:de(t,C),tdColorHoverPopover:de(t,s),tdColorSortingPopover:de(t,s),tdColorStripedPopover:de(t,A),thColorPopover:de(t,a),thColorHoverPopover:de(de(t,a),s),thColorSortingPopover:de(de(t,a),s),tdColorPopover:t,boxShadowBefore:"inset -12px 0 8px -12px rgba(0, 0, 0, .18)",boxShadowAfter:"inset 12px 0 8px -12px rgba(0, 0, 0, .18)",loadingColor:c,loadingSize:S,opacityLoading:v})}const mC={name:"DataTable",common:Z,peers:{Button:hr,Checkbox:nt,Radio:Ld,Pagination:Dd,Scrollbar:lr,Empty:Nn,Popover:yn,Ellipsis:wd,Dropdown:Ea},self(e){const r=hC(e);return r.boxShadowAfter="inset 12px 0 8px -12px rgba(0, 0, 0, .36)",r.boxShadowBefore="inset -12px 0 8px -12px rgba(0, 0, 0, .36)",r}};function gC(e){const{textColorBase:r,opacity1:n,opacity2:t,opacity3:o,opacity4:i,opacity5:a}=e;return{color:r,opacity1Depth:n,opacity2Depth:t,opacity3Depth:o,opacity4Depth:i,opacity5Depth:a}}const SC={name:"Icon",common:Z,self:gC},CC={itemFontSize:"12px",itemHeight:"36px",itemWidth:"52px",panelActionPadding:"8px 0"};function EC(e){const{popoverColor:r,textColor2:n,primaryColor:t,hoverColor:o,dividerColor:i,opacityDisabled:a,boxShadow2:s,borderRadius:l,iconColor:c,iconColorDisabled:d}=e;return Object.assign(Object.assign({},CC),{panelColor:r,panelBoxShadow:s,panelDividerColor:i,itemTextColor:n,itemTextColorActive:t,itemColorHover:o,itemOpacityDisabled:a,itemBorderRadius:l,borderRadius:l,iconColor:c,iconColorDisabled:d})}const Md={name:"TimePicker",common:Z,peers:{Scrollbar:lr,Button:hr,Input:Cr},self:EC},vC={itemSize:"24px",itemCellWidth:"38px",itemCellHeight:"32px",scrollItemWidth:"80px",scrollItemHeight:"40px",panelExtraFooterPadding:"8px 12px",panelActionPadding:"8px 12px",calendarTitlePadding:"0",calendarTitleHeight:"28px",arrowSize:"14px",panelHeaderPadding:"8px 12px",calendarDaysHeight:"32px",calendarTitleGridTempateColumns:"28px 28px 1fr 28px 28px",calendarLeftPaddingDate:"6px 12px 4px 12px",calendarLeftPaddingDatetime:"4px 12px",calendarLeftPaddingDaterange:"6px 12px 4px 12px",calendarLeftPaddingDatetimerange:"4px 12px",calendarLeftPaddingMonth:"0",calendarLeftPaddingYear:"0",calendarLeftPaddingQuarter:"0",calendarLeftPaddingMonthrange:"0",calendarLeftPaddingQuarterrange:"0",calendarLeftPaddingYearrange:"0",calendarLeftPaddingWeek:"6px 12px 4px 12px",calendarRightPaddingDate:"6px 12px 4px 12px",calendarRightPaddingDatetime:"4px 12px",calendarRightPaddingDaterange:"6px 12px 4px 12px",calendarRightPaddingDatetimerange:"4px 12px",calendarRightPaddingMonth:"0",calendarRightPaddingYear:"0",calendarRightPaddingQuarter:"0",calendarRightPaddingMonthrange:"0",calendarRightPaddingQuarterrange:"0",calendarRightPaddingYearrange:"0",calendarRightPaddingWeek:"0"};function bC(e){const{hoverColor:r,fontSize:n,textColor2:t,textColorDisabled:o,popoverColor:i,primaryColor:a,borderRadiusSmall:s,iconColor:l,iconColorDisabled:c,textColor1:d,dividerColor:u,boxShadow2:m,borderRadius:p,fontWeightStrong:g}=e;return Object.assign(Object.assign({},vC),{itemFontSize:n,calendarDaysFontSize:n,calendarTitleFontSize:n,itemTextColor:t,itemTextColorDisabled:o,itemTextColorActive:i,itemTextColorCurrent:a,itemColorIncluded:le(a,{alpha:.1}),itemColorHover:r,itemColorDisabled:r,itemColorActive:a,itemBorderRadius:s,panelColor:i,panelTextColor:t,arrowColor:l,calendarTitleTextColor:d,calendarTitleColorHover:r,calendarDaysTextColor:t,panelHeaderDividerColor:u,calendarDaysDividerColor:u,calendarDividerColor:u,panelActionDividerColor:u,panelBoxShadow:m,panelBorderRadius:p,calendarTitleFontWeight:g,scrollItemBorderRadius:p,iconColor:l,iconColorDisabled:c})}const _C={name:"DatePicker",common:Z,peers:{Input:Cr,Button:hr,TimePicker:Md,Scrollbar:lr},self(e){const{popoverColor:r,hoverColor:n,primaryColor:t}=e,o=bC(e);return o.itemColorDisabled=de(r,n),o.itemColorIncluded=le(t,{alpha:.15}),o.itemColorHover=de(r,n),o}},AC={thPaddingBorderedSmall:"8px 12px",thPaddingBorderedMedium:"12px 16px",thPaddingBorderedLarge:"16px 24px",thPaddingSmall:"0",thPaddingMedium:"0",thPaddingLarge:"0",tdPaddingBorderedSmall:"8px 12px",tdPaddingBorderedMedium:"12px 16px",tdPaddingBorderedLarge:"16px 24px",tdPaddingSmall:"0 0 8px 0",tdPaddingMedium:"0 0 12px 0",tdPaddingLarge:"0 0 16px 0"};function TC(e){const{tableHeaderColor:r,textColor2:n,textColor1:t,cardColor:o,modalColor:i,popoverColor:a,dividerColor:s,borderRadius:l,fontWeightStrong:c,lineHeight:d,fontSizeSmall:u,fontSizeMedium:m,fontSizeLarge:p}=e;return Object.assign(Object.assign({},AC),{lineHeight:d,fontSizeSmall:u,fontSizeMedium:m,fontSizeLarge:p,titleTextColor:t,thColor:de(o,r),thColorModal:de(i,r),thColorPopover:de(a,r),thTextColor:t,thFontWeight:c,tdTextColor:n,tdColor:o,tdColorModal:i,tdColorPopover:a,borderColor:de(o,s),borderColorModal:de(i,s),borderColorPopover:de(a,s),borderRadius:l})}const xC={name:"Descriptions",common:Z,self:TC},PC={titleFontSize:"18px",padding:"16px 28px 20px 28px",iconSize:"28px",actionSpace:"12px",contentMargin:"8px 0 16px 0",iconMargin:"0 4px 0 0",iconMarginIconTop:"4px 0 8px 0",closeSize:"22px",closeIconSize:"18px",closeMargin:"20px 26px 0 0",closeMarginIconTop:"10px 16px 0 0"};function RC(e){const{textColor1:r,textColor2:n,modalColor:t,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,infoColor:c,successColor:d,warningColor:u,errorColor:m,primaryColor:p,dividerColor:g,borderRadius:h,fontWeightStrong:C,lineHeight:S,fontSize:v}=e;return Object.assign(Object.assign({},PC),{fontSize:v,lineHeight:S,border:`1px solid ${g}`,titleTextColor:r,textColor:n,color:t,closeColorHover:s,closeColorPressed:l,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeBorderRadius:h,iconColor:p,iconColorInfo:c,iconColorSuccess:d,iconColorWarning:u,iconColorError:m,borderRadius:h,titleFontWeight:C})}const Ud={name:"Dialog",common:Z,peers:{Button:hr},self:RC};function IC(e){const{modalColor:r,textColor2:n,boxShadow3:t}=e;return{color:r,textColor:n,boxShadow:t}}const NC={name:"Modal",common:Z,peers:{Scrollbar:lr,Dialog:Ud,Card:xd},self:IC},yC={name:"LoadingBar",common:Z,self(e){const{primaryColor:r}=e;return{colorError:"red",colorLoading:r,height:"2px"}}},OC="n-message-api",Fd="n-message-provider",DC={margin:"0 0 8px 0",padding:"10px 20px",maxWidth:"720px",minWidth:"420px",iconMargin:"0 10px 0 0",closeMargin:"0 0 0 10px",closeSize:"20px",closeIconSize:"16px",iconSize:"20px",fontSize:"14px"};function Hd(e){const{textColor2:r,closeIconColor:n,closeIconColorHover:t,closeIconColorPressed:o,infoColor:i,successColor:a,errorColor:s,warningColor:l,popoverColor:c,boxShadow2:d,primaryColor:u,lineHeight:m,borderRadius:p,closeColorHover:g,closeColorPressed:h}=e;return Object.assign(Object.assign({},DC),{closeBorderRadius:p,textColor:r,textColorInfo:r,textColorSuccess:r,textColorError:r,textColorWarning:r,textColorLoading:r,color:c,colorInfo:c,colorSuccess:c,colorError:c,colorWarning:c,colorLoading:c,boxShadow:d,boxShadowInfo:d,boxShadowSuccess:d,boxShadowError:d,boxShadowWarning:d,boxShadowLoading:d,iconColor:r,iconColorInfo:i,iconColorSuccess:a,iconColorWarning:l,iconColorError:s,iconColorLoading:u,closeColorHover:g,closeColorPressed:h,closeIconColor:n,closeIconColorHover:t,closeIconColorPressed:o,closeColorHoverInfo:g,closeColorPressedInfo:h,closeIconColorInfo:n,closeIconColorHoverInfo:t,closeIconColorPressedInfo:o,closeColorHoverSuccess:g,closeColorPressedSuccess:h,closeIconColorSuccess:n,closeIconColorHoverSuccess:t,closeIconColorPressedSuccess:o,closeColorHoverError:g,closeColorPressedError:h,closeIconColorError:n,closeIconColorHoverError:t,closeIconColorPressedError:o,closeColorHoverWarning:g,closeColorPressedWarning:h,closeIconColorWarning:n,closeIconColorHoverWarning:t,closeIconColorPressedWarning:o,closeColorHoverLoading:g,closeColorPressedLoading:h,closeIconColorLoading:n,closeIconColorHoverLoading:t,closeIconColorPressedLoading:o,loadingColor:u,lineHeight:m,borderRadius:p,border:"0"})}const wC={common:Xr,self:Hd},LC={name:"Message",common:Z,self:Hd},kd={icon:Function,type:{type:String,default:"info"},content:[String,Number,Function],showIcon:{type:Boolean,default:!0},closable:Boolean,keepAliveOnHover:Boolean,onClose:Function,onMouseenter:Function,onMouseleave:Function},MC=Pe([Ze("message-wrapper",`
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
 `,[Fi()])]),Me("close",`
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
 `)])]),UC={info:()=>ne(GS,null),success:()=>ne(VS,null),warning:()=>ne(qS,null),error:()=>ne(YS,null),default:()=>null},FC=Xe({name:"Message",props:Object.assign(Object.assign({},kd),{render:Function}),setup(e){const{inlineThemeDisabled:r,mergedRtlRef:n}=Fo(e),{props:t,mergedClsPrefixRef:o}=qe(Fd),i=ma("Message",n,o),a=$t("Message","-message",MC,wC,t,o),s=Ee(()=>{const{type:c}=e,{common:{cubicBezierEaseInOut:d},self:{padding:u,margin:m,maxWidth:p,iconMargin:g,closeMargin:h,closeSize:C,iconSize:S,fontSize:v,lineHeight:A,borderRadius:x,border:P,iconColorInfo:w,iconColorSuccess:F,iconColorWarning:z,iconColorError:D,iconColorLoading:$,closeIconSize:J,closeBorderRadius:T,[Qr("textColor",c)]:H,[Qr("boxShadow",c)]:E,[Qr("color",c)]:j,[Qr("closeColorHover",c)]:ae,[Qr("closeColorPressed",c)]:V,[Qr("closeIconColor",c)]:te,[Qr("closeIconColorPressed",c)]:K,[Qr("closeIconColorHover",c)]:ue}}=a.value;return{"--n-bezier":d,"--n-margin":m,"--n-padding":u,"--n-max-width":p,"--n-font-size":v,"--n-icon-margin":g,"--n-icon-size":S,"--n-close-icon-size":J,"--n-close-border-radius":T,"--n-close-size":C,"--n-close-margin":h,"--n-text-color":H,"--n-color":j,"--n-box-shadow":E,"--n-icon-color-info":w,"--n-icon-color-success":F,"--n-icon-color-warning":z,"--n-icon-color-error":D,"--n-icon-color-loading":$,"--n-close-color-hover":ae,"--n-close-color-pressed":V,"--n-close-icon-color":te,"--n-close-icon-color-pressed":K,"--n-close-icon-color-hover":ue,"--n-line-height":A,"--n-border-radius":x,"--n-border":P}}),l=r?Fc("message",Ee(()=>e.type[0]),s,{}):void 0;return{mergedClsPrefix:o,rtlEnabled:i,messageProviderProps:t,handleClose(){var c;(c=e.onClose)===null||c===void 0||c.call(e)},cssVars:r?void 0:s,themeClass:l==null?void 0:l.themeClass,onRender:l==null?void 0:l.onRender,placement:t.placement}},render(){const{render:e,type:r,closable:n,content:t,mergedClsPrefix:o,cssVars:i,themeClass:a,onRender:s,icon:l,handleClose:c,showIcon:d}=this;s==null||s();let u;return ne("div",{class:[`${o}-message-wrapper`,a],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:[{alignItems:this.placement.startsWith("top")?"flex-start":"flex-end"},i]},e?e(this.$props):ne("div",{class:[`${o}-message ${o}-message--${r}-type`,this.rtlEnabled&&`${o}-message--rtl`]},(u=HC(l,r,o))&&d?ne("div",{class:`${o}-message__icon ${o}-message__icon--${r}-type`},ne(dd,null,{default:()=>u})):null,ne("div",{class:`${o}-message__content`},Oh(t)),n?ne(QS,{clsPrefix:o,class:`${o}-message__close`,onClick:c,absolute:!0}):null))}});function HC(e,r,n){if(typeof e=="function")return e();{const t=r==="loading"?ne(e0,{clsPrefix:n,strokeWidth:24,scale:.85}):UC[r]();return t?ne(Sa,{clsPrefix:n,key:r},{default:()=>t}):null}}const kC=Xe({name:"MessageEnvironment",props:Object.assign(Object.assign({},kd),{duration:{type:Number,default:3e3},onAfterLeave:Function,onLeave:Function,internalKey:{type:String,required:!0},onInternalAfterLeave:Function,onHide:Function,onAfterHide:Function}),setup(e){let r=null;const n=Le(!0);Kn(()=>{t()});function t(){const{duration:d}=e;d&&(r=window.setTimeout(a,d))}function o(d){d.currentTarget===d.target&&r!==null&&(window.clearTimeout(r),r=null)}function i(d){d.currentTarget===d.target&&t()}function a(){const{onHide:d}=e;n.value=!1,r&&(window.clearTimeout(r),r=null),d&&d()}function s(){const{onClose:d}=e;d&&d(),a()}function l(){const{onAfterLeave:d,onInternalAfterLeave:u,onAfterHide:m,internalKey:p}=e;d&&d(),u&&u(p),m&&m()}function c(){a()}return{show:n,hide:a,handleClose:s,handleAfterLeave:l,handleMouseleave:i,handleMouseenter:o,deactivate:c}},render(){return ne(ud,{appear:!0,onAfterLeave:this.handleAfterLeave,onLeave:this.onLeave},{default:()=>[this.show?ne(FC,{content:this.content,type:this.type,icon:this.icon,showIcon:this.showIcon,closable:this.closable,onClose:this.handleClose,onMouseenter:this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.keepAliveOnHover?this.handleMouseleave:void 0}):null]})}}),BC=Object.assign(Object.assign({},$t.props),{to:[String,Object],duration:{type:Number,default:3e3},keepAliveOnHover:Boolean,max:Number,placement:{type:String,default:"top"},closable:Boolean,containerClass:String,containerStyle:[String,Object]}),zC=Xe({name:"MessageProvider",props:BC,setup(e){const{mergedClsPrefixRef:r}=Fo(e),n=Le([]),t=Le({}),o={create(l,c){return i(l,Object.assign({type:"default"},c))},info(l,c){return i(l,Object.assign(Object.assign({},c),{type:"info"}))},success(l,c){return i(l,Object.assign(Object.assign({},c),{type:"success"}))},warning(l,c){return i(l,Object.assign(Object.assign({},c),{type:"warning"}))},error(l,c){return i(l,Object.assign(Object.assign({},c),{type:"error"}))},loading(l,c){return i(l,Object.assign(Object.assign({},c),{type:"loading"}))},destroyAll:s};sn(Fd,{props:e,mergedClsPrefixRef:r}),sn(OC,o);function i(l,c){const d=Mc(),u=Mt(Object.assign(Object.assign({},c),{content:l,key:d,destroy:()=>{var p;(p=t.value[d])===null||p===void 0||p.hide()}})),{max:m}=e;return m&&n.value.length>=m&&n.value.shift(),n.value.push(u),u}function a(l){n.value.splice(n.value.findIndex(c=>c.key===l),1),delete t.value[l]}function s(){Object.values(t.value).forEach(l=>{l.hide()})}return Object.assign({mergedClsPrefix:r,messageRefs:t,messageList:n,handleAfterLeave:a},o)},render(){var e,r,n;return ne(Ge,null,(r=(e=this.$slots).default)===null||r===void 0?void 0:r.call(e),this.messageList.length?ne(nf,{to:(n=this.to)!==null&&n!==void 0?n:"body"},ne("div",{class:[`${this.mergedClsPrefix}-message-container`,`${this.mergedClsPrefix}-message-container--${this.placement}`,this.containerClass],key:"message-container",style:this.containerStyle},this.messageList.map(t=>ne(kC,Object.assign({ref:o=>{o&&(this.messageRefs[t.key]=o)},internalKey:t.key,onInternalAfterLeave:this.handleAfterLeave},yh(t,["destroy"],void 0),{duration:t.duration===void 0?this.duration:t.duration,keepAliveOnHover:t.keepAliveOnHover===void 0?this.keepAliveOnHover:t.keepAliveOnHover,closable:t.closable===void 0?this.closable:t.closable}))))):null)}}),WC={closeMargin:"16px 12px",closeSize:"20px",closeIconSize:"16px",width:"365px",padding:"16px",titleFontSize:"16px",metaFontSize:"12px",descriptionFontSize:"12px"};function $C(e){const{textColor2:r,successColor:n,infoColor:t,warningColor:o,errorColor:i,popoverColor:a,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeColorHover:d,closeColorPressed:u,textColor1:m,textColor3:p,borderRadius:g,fontWeightStrong:h,boxShadow2:C,lineHeight:S,fontSize:v}=e;return Object.assign(Object.assign({},WC),{borderRadius:g,lineHeight:S,fontSize:v,headerFontWeight:h,iconColor:r,iconColorSuccess:n,iconColorInfo:t,iconColorWarning:o,iconColorError:i,color:a,textColor:r,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeBorderRadius:g,closeColorHover:d,closeColorPressed:u,headerTextColor:m,descriptionTextColor:p,actionTextColor:r,boxShadow:C})}const jC={name:"Notification",common:Z,peers:{Scrollbar:lr},self:$C};function YC(e){const{textColor1:r,dividerColor:n,fontWeightStrong:t}=e;return{textColor:r,color:n,fontWeight:t}}const GC={name:"Divider",common:Z,self:YC};function VC(e){const{modalColor:r,textColor1:n,textColor2:t,boxShadow3:o,lineHeight:i,fontWeightStrong:a,dividerColor:s,closeColorHover:l,closeColorPressed:c,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,borderRadius:p,primaryColorHover:g}=e;return{bodyPadding:"16px 24px",borderRadius:p,headerPadding:"16px 24px",footerPadding:"16px 24px",color:r,textColor:t,titleTextColor:n,titleFontSize:"18px",titleFontWeight:a,boxShadow:o,lineHeight:i,headerBorderBottom:`1px solid ${s}`,footerBorderTop:`1px solid ${s}`,closeIconColor:d,closeIconColorHover:u,closeIconColorPressed:m,closeSize:"22px",closeIconSize:"18px",closeColorHover:l,closeColorPressed:c,closeBorderRadius:p,resizableTriggerColorHover:g}}const qC={name:"Drawer",common:Z,peers:{Scrollbar:lr},self:VC},XC={actionMargin:"0 0 0 20px",actionMarginRtl:"0 20px 0 0"},KC={name:"DynamicInput",common:Z,peers:{Input:Cr,Button:hr},self(){return XC}},QC={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},Bd={name:"Space",self(){return QC}},JC={name:"DynamicTags",common:Z,peers:{Input:Cr,Button:hr,Tag:vd,Space:Bd},self(){return{inputWidth:"64px"}}},ZC={name:"Element",common:Z},e1={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},r1={name:"Flex",self(){return e1}},n1={name:"ButtonGroup",common:Z},t1={feedbackPadding:"4px 0 0 2px",feedbackHeightSmall:"24px",feedbackHeightMedium:"24px",feedbackHeightLarge:"26px",feedbackFontSizeSmall:"13px",feedbackFontSizeMedium:"14px",feedbackFontSizeLarge:"14px",labelFontSizeLeftSmall:"14px",labelFontSizeLeftMedium:"14px",labelFontSizeLeftLarge:"15px",labelFontSizeTopSmall:"13px",labelFontSizeTopMedium:"14px",labelFontSizeTopLarge:"14px",labelHeightSmall:"24px",labelHeightMedium:"26px",labelHeightLarge:"28px",labelPaddingVertical:"0 0 6px 2px",labelPaddingHorizontal:"0 12px 0 0",labelTextAlignVertical:"left",labelTextAlignHorizontal:"right",labelFontWeight:"400"};function o1(e){const{heightSmall:r,heightMedium:n,heightLarge:t,textColor1:o,errorColor:i,warningColor:a,lineHeight:s,textColor3:l}=e;return Object.assign(Object.assign({},t1),{blankHeightSmall:r,blankHeightMedium:n,blankHeightLarge:t,lineHeight:s,labelTextColor:o,asteriskColor:i,feedbackTextColorError:i,feedbackTextColorWarning:a,feedbackTextColor:l})}const i1={name:"Form",common:Z,self:o1},a1={name:"GradientText",common:Z,self(e){const{primaryColor:r,successColor:n,warningColor:t,errorColor:o,infoColor:i,primaryColorSuppl:a,successColorSuppl:s,warningColorSuppl:l,errorColorSuppl:c,infoColorSuppl:d,fontWeightStrong:u}=e;return{fontWeight:u,rotate:"252deg",colorStartPrimary:r,colorEndPrimary:a,colorStartInfo:i,colorEndInfo:d,colorStartWarning:t,colorEndWarning:l,colorStartError:o,colorEndError:c,colorStartSuccess:n,colorEndSuccess:s}}},s1={name:"InputNumber",common:Z,peers:{Button:hr,Input:Cr},self(e){const{textColorDisabled:r}=e;return{iconColorDisabled:r}}};function l1(){return{inputWidthSmall:"24px",inputWidthMedium:"30px",inputWidthLarge:"36px",gapSmall:"8px",gapMedium:"8px",gapLarge:"8px"}}const c1={name:"InputOtp",common:Z,peers:{Input:Cr},self:l1},d1={name:"Layout",common:Z,peers:{Scrollbar:lr},self(e){const{textColor2:r,bodyColor:n,popoverColor:t,cardColor:o,dividerColor:i,scrollbarColor:a,scrollbarColorHover:s}=e;return{textColor:r,textColorInverted:r,color:n,colorEmbedded:n,headerColor:o,headerColorInverted:o,footerColor:o,footerColorInverted:o,headerBorderColor:i,headerBorderColorInverted:i,footerBorderColor:i,footerBorderColorInverted:i,siderBorderColor:i,siderBorderColorInverted:i,siderColor:o,siderColorInverted:o,siderToggleButtonBorder:"1px solid transparent",siderToggleButtonColor:t,siderToggleButtonIconColor:r,siderToggleButtonIconColorInverted:r,siderToggleBarColor:de(n,a),siderToggleBarColorHover:de(n,s),__invertScrollbar:"false"}}},u1={name:"Row",common:Z};function f1(e){const{textColor2:r,cardColor:n,modalColor:t,popoverColor:o,dividerColor:i,borderRadius:a,fontSize:s,hoverColor:l}=e;return{textColor:r,color:n,colorHover:l,colorModal:t,colorHoverModal:de(t,l),colorPopover:o,colorHoverPopover:de(o,l),borderColor:i,borderColorModal:de(t,i),borderColorPopover:de(o,i),borderRadius:a,fontSize:s}}const p1={name:"List",common:Z,self:f1},h1={name:"Log",common:Z,peers:{Scrollbar:lr,Code:Pd},self(e){const{textColor2:r,inputColor:n,fontSize:t,primaryColor:o}=e;return{loaderFontSize:t,loaderTextColor:r,loaderColor:n,loaderBorder:"1px solid #0000",loadingColor:o}}},m1={name:"Mention",common:Z,peers:{InternalSelectMenu:Yt,Input:Cr},self(e){const{boxShadow2:r}=e;return{menuBoxShadow:r}}};function g1(e,r,n,t){return{itemColorHoverInverted:"#0000",itemColorActiveInverted:r,itemColorActiveHoverInverted:r,itemColorActiveCollapsedInverted:r,itemTextColorInverted:e,itemTextColorHoverInverted:n,itemTextColorChildActiveInverted:n,itemTextColorChildActiveHoverInverted:n,itemTextColorActiveInverted:n,itemTextColorActiveHoverInverted:n,itemTextColorHorizontalInverted:e,itemTextColorHoverHorizontalInverted:n,itemTextColorChildActiveHorizontalInverted:n,itemTextColorChildActiveHoverHorizontalInverted:n,itemTextColorActiveHorizontalInverted:n,itemTextColorActiveHoverHorizontalInverted:n,itemIconColorInverted:e,itemIconColorHoverInverted:n,itemIconColorActiveInverted:n,itemIconColorActiveHoverInverted:n,itemIconColorChildActiveInverted:n,itemIconColorChildActiveHoverInverted:n,itemIconColorCollapsedInverted:e,itemIconColorHorizontalInverted:e,itemIconColorHoverHorizontalInverted:n,itemIconColorActiveHorizontalInverted:n,itemIconColorActiveHoverHorizontalInverted:n,itemIconColorChildActiveHorizontalInverted:n,itemIconColorChildActiveHoverHorizontalInverted:n,arrowColorInverted:e,arrowColorHoverInverted:n,arrowColorActiveInverted:n,arrowColorActiveHoverInverted:n,arrowColorChildActiveInverted:n,arrowColorChildActiveHoverInverted:n,groupTextColorInverted:t}}function S1(e){const{borderRadius:r,textColor3:n,primaryColor:t,textColor2:o,textColor1:i,fontSize:a,dividerColor:s,hoverColor:l,primaryColorHover:c}=e;return Object.assign({borderRadius:r,color:"#0000",groupTextColor:n,itemColorHover:l,itemColorActive:le(t,{alpha:.1}),itemColorActiveHover:le(t,{alpha:.1}),itemColorActiveCollapsed:le(t,{alpha:.1}),itemTextColor:o,itemTextColorHover:o,itemTextColorActive:t,itemTextColorActiveHover:t,itemTextColorChildActive:t,itemTextColorChildActiveHover:t,itemTextColorHorizontal:o,itemTextColorHoverHorizontal:c,itemTextColorActiveHorizontal:t,itemTextColorActiveHoverHorizontal:t,itemTextColorChildActiveHorizontal:t,itemTextColorChildActiveHoverHorizontal:t,itemIconColor:i,itemIconColorHover:i,itemIconColorActive:t,itemIconColorActiveHover:t,itemIconColorChildActive:t,itemIconColorChildActiveHover:t,itemIconColorCollapsed:i,itemIconColorHorizontal:i,itemIconColorHoverHorizontal:c,itemIconColorActiveHorizontal:t,itemIconColorActiveHoverHorizontal:t,itemIconColorChildActiveHorizontal:t,itemIconColorChildActiveHoverHorizontal:t,itemHeight:"42px",arrowColor:o,arrowColorHover:o,arrowColorActive:t,arrowColorActiveHover:t,arrowColorChildActive:t,arrowColorChildActiveHover:t,colorInverted:"#0000",borderColorHorizontal:"#0000",fontSize:a,dividerColor:s},g1("#BBB",t,"#FFF","#AAA"))}const C1={name:"Menu",common:Z,peers:{Tooltip:zo,Dropdown:Ea},self(e){const{primaryColor:r,primaryColorSuppl:n}=e,t=S1(e);return t.itemColorActive=le(r,{alpha:.15}),t.itemColorActiveHover=le(r,{alpha:.15}),t.itemColorActiveCollapsed=le(r,{alpha:.15}),t.itemColorActiveInverted=n,t.itemColorActiveHoverInverted=n,t.itemColorActiveCollapsedInverted=n,t}},E1={titleFontSize:"18px",backSize:"22px"};function v1(e){const{textColor1:r,textColor2:n,textColor3:t,fontSize:o,fontWeightStrong:i,primaryColorHover:a,primaryColorPressed:s}=e;return Object.assign(Object.assign({},E1),{titleFontWeight:i,fontSize:o,titleTextColor:r,backColor:n,backColorHover:a,backColorPressed:s,subtitleTextColor:t})}const b1={name:"PageHeader",common:Z,self:v1},_1={iconSize:"22px"};function A1(e){const{fontSize:r,warningColor:n}=e;return Object.assign(Object.assign({},_1),{fontSize:r,iconColor:n})}const T1={name:"Popconfirm",common:Z,peers:{Button:hr,Popover:yn},self:A1};function x1(e){const{infoColor:r,successColor:n,warningColor:t,errorColor:o,textColor2:i,progressRailColor:a,fontSize:s,fontWeight:l}=e;return{fontSize:s,fontSizeCircle:"28px",fontWeightCircle:l,railColor:a,railHeight:"8px",iconSizeCircle:"36px",iconSizeLine:"18px",iconColor:r,iconColorInfo:r,iconColorSuccess:n,iconColorWarning:t,iconColorError:o,textColorCircle:i,textColorLineInner:"rgb(255, 255, 255)",textColorLineOuter:i,fillColor:r,fillColorInfo:r,fillColorSuccess:n,fillColorWarning:t,fillColorError:o,lineBgProcessing:"linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)"}}const zd={name:"Progress",common:Z,self(e){const r=x1(e);return r.textColorLineInner="rgb(0, 0, 0)",r.lineBgProcessing="linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)",r}},P1={name:"Rate",common:Z,self(e){const{railColor:r}=e;return{itemColor:r,itemColorActive:"#CCAA33",itemSize:"20px",sizeSmall:"16px",sizeMedium:"20px",sizeLarge:"24px"}}},R1={titleFontSizeSmall:"26px",titleFontSizeMedium:"32px",titleFontSizeLarge:"40px",titleFontSizeHuge:"48px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",iconSizeSmall:"64px",iconSizeMedium:"80px",iconSizeLarge:"100px",iconSizeHuge:"125px",iconColor418:void 0,iconColor404:void 0,iconColor403:void 0,iconColor500:void 0};function I1(e){const{textColor2:r,textColor1:n,errorColor:t,successColor:o,infoColor:i,warningColor:a,lineHeight:s,fontWeightStrong:l}=e;return Object.assign(Object.assign({},R1),{lineHeight:s,titleFontWeight:l,titleTextColor:n,textColor:r,iconColorError:t,iconColorSuccess:o,iconColorInfo:i,iconColorWarning:a})}const N1={name:"Result",common:Z,self:I1},y1={railHeight:"4px",railWidthVertical:"4px",handleSize:"18px",dotHeight:"8px",dotWidth:"8px",dotBorderRadius:"4px"},O1={name:"Slider",common:Z,self(e){const r="0 2px 8px 0 rgba(0, 0, 0, 0.12)",{railColor:n,modalColor:t,primaryColorSuppl:o,popoverColor:i,textColor2:a,cardColor:s,borderRadius:l,fontSize:c,opacityDisabled:d}=e;return Object.assign(Object.assign({},y1),{fontSize:c,markFontSize:c,railColor:n,railColorHover:n,fillColor:o,fillColorHover:o,opacityDisabled:d,handleColor:"#FFF",dotColor:s,dotColorModal:t,dotColorPopover:i,handleBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowHover:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowActive:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowFocus:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",indicatorColor:i,indicatorBoxShadow:r,indicatorTextColor:a,indicatorBorderRadius:l,dotBorder:`2px solid ${n}`,dotBorderActive:`2px solid ${o}`,dotBoxShadow:""})}};function D1(e){const{opacityDisabled:r,heightTiny:n,heightSmall:t,heightMedium:o,heightLarge:i,heightHuge:a,primaryColor:s,fontSize:l}=e;return{fontSize:l,textColor:s,sizeTiny:n,sizeSmall:t,sizeMedium:o,sizeLarge:i,sizeHuge:a,color:s,opacitySpinning:r}}const w1={name:"Spin",common:Z,self:D1};function L1(e){const{textColor2:r,textColor3:n,fontSize:t,fontWeight:o}=e;return{labelFontSize:t,labelFontWeight:o,valueFontWeight:o,valueFontSize:"24px",labelTextColor:n,valuePrefixTextColor:r,valueSuffixTextColor:r,valueTextColor:r}}const M1={name:"Statistic",common:Z,self:L1},U1={stepHeaderFontSizeSmall:"14px",stepHeaderFontSizeMedium:"16px",indicatorIndexFontSizeSmall:"14px",indicatorIndexFontSizeMedium:"16px",indicatorSizeSmall:"22px",indicatorSizeMedium:"28px",indicatorIconSizeSmall:"14px",indicatorIconSizeMedium:"18px"};function F1(e){const{fontWeightStrong:r,baseColor:n,textColorDisabled:t,primaryColor:o,errorColor:i,textColor1:a,textColor2:s}=e;return Object.assign(Object.assign({},U1),{stepHeaderFontWeight:r,indicatorTextColorProcess:n,indicatorTextColorWait:t,indicatorTextColorFinish:o,indicatorTextColorError:i,indicatorBorderColorProcess:o,indicatorBorderColorWait:t,indicatorBorderColorFinish:o,indicatorBorderColorError:i,indicatorColorProcess:o,indicatorColorWait:"#0000",indicatorColorFinish:"#0000",indicatorColorError:"#0000",splitorColorProcess:t,splitorColorWait:t,splitorColorFinish:o,splitorColorError:t,headerTextColorProcess:a,headerTextColorWait:t,headerTextColorFinish:t,headerTextColorError:i,descriptionTextColorProcess:s,descriptionTextColorWait:t,descriptionTextColorFinish:t,descriptionTextColorError:i})}const H1={name:"Steps",common:Z,self:F1},k1={buttonHeightSmall:"14px",buttonHeightMedium:"18px",buttonHeightLarge:"22px",buttonWidthSmall:"14px",buttonWidthMedium:"18px",buttonWidthLarge:"22px",buttonWidthPressedSmall:"20px",buttonWidthPressedMedium:"24px",buttonWidthPressedLarge:"28px",railHeightSmall:"18px",railHeightMedium:"22px",railHeightLarge:"26px",railWidthSmall:"32px",railWidthMedium:"40px",railWidthLarge:"48px"},B1={name:"Switch",common:Z,self(e){const{primaryColorSuppl:r,opacityDisabled:n,borderRadius:t,primaryColor:o,textColor2:i,baseColor:a}=e;return Object.assign(Object.assign({},k1),{iconColor:a,textColor:i,loadingColor:r,opacityDisabled:n,railColor:"rgba(255, 255, 255, .20)",railColorActive:r,buttonBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",buttonColor:"#FFF",railBorderRadiusSmall:t,railBorderRadiusMedium:t,railBorderRadiusLarge:t,buttonBorderRadiusSmall:t,buttonBorderRadiusMedium:t,buttonBorderRadiusLarge:t,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`})}},z1={thPaddingSmall:"6px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"6px",tdPaddingMedium:"12px",tdPaddingLarge:"12px"};function W1(e){const{dividerColor:r,cardColor:n,modalColor:t,popoverColor:o,tableHeaderColor:i,tableColorStriped:a,textColor1:s,textColor2:l,borderRadius:c,fontWeightStrong:d,lineHeight:u,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g}=e;return Object.assign(Object.assign({},z1),{fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,lineHeight:u,borderRadius:c,borderColor:de(n,r),borderColorModal:de(t,r),borderColorPopover:de(o,r),tdColor:n,tdColorModal:t,tdColorPopover:o,tdColorStriped:de(n,a),tdColorStripedModal:de(t,a),tdColorStripedPopover:de(o,a),thColor:de(n,i),thColorModal:de(t,i),thColorPopover:de(o,i),thTextColor:s,tdTextColor:l,thFontWeight:d})}const $1={name:"Table",common:Z,self:W1},j1={tabFontSizeSmall:"14px",tabFontSizeMedium:"14px",tabFontSizeLarge:"16px",tabGapSmallLine:"36px",tabGapMediumLine:"36px",tabGapLargeLine:"36px",tabGapSmallLineVertical:"8px",tabGapMediumLineVertical:"8px",tabGapLargeLineVertical:"8px",tabPaddingSmallLine:"6px 0",tabPaddingMediumLine:"10px 0",tabPaddingLargeLine:"14px 0",tabPaddingVerticalSmallLine:"6px 12px",tabPaddingVerticalMediumLine:"8px 16px",tabPaddingVerticalLargeLine:"10px 20px",tabGapSmallBar:"36px",tabGapMediumBar:"36px",tabGapLargeBar:"36px",tabGapSmallBarVertical:"8px",tabGapMediumBarVertical:"8px",tabGapLargeBarVertical:"8px",tabPaddingSmallBar:"4px 0",tabPaddingMediumBar:"6px 0",tabPaddingLargeBar:"10px 0",tabPaddingVerticalSmallBar:"6px 12px",tabPaddingVerticalMediumBar:"8px 16px",tabPaddingVerticalLargeBar:"10px 20px",tabGapSmallCard:"4px",tabGapMediumCard:"4px",tabGapLargeCard:"4px",tabGapSmallCardVertical:"4px",tabGapMediumCardVertical:"4px",tabGapLargeCardVertical:"4px",tabPaddingSmallCard:"8px 16px",tabPaddingMediumCard:"10px 20px",tabPaddingLargeCard:"12px 24px",tabPaddingSmallSegment:"4px 0",tabPaddingMediumSegment:"6px 0",tabPaddingLargeSegment:"8px 0",tabPaddingVerticalLargeSegment:"0 8px",tabPaddingVerticalSmallCard:"8px 12px",tabPaddingVerticalMediumCard:"10px 16px",tabPaddingVerticalLargeCard:"12px 20px",tabPaddingVerticalSmallSegment:"0 4px",tabPaddingVerticalMediumSegment:"0 6px",tabGapSmallSegment:"0",tabGapMediumSegment:"0",tabGapLargeSegment:"0",tabGapSmallSegmentVertical:"0",tabGapMediumSegmentVertical:"0",tabGapLargeSegmentVertical:"0",panePaddingSmall:"8px 0 0 0",panePaddingMedium:"12px 0 0 0",panePaddingLarge:"16px 0 0 0",closeSize:"18px",closeIconSize:"14px"};function Y1(e){const{textColor2:r,primaryColor:n,textColorDisabled:t,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,tabColor:c,baseColor:d,dividerColor:u,fontWeight:m,textColor1:p,borderRadius:g,fontSize:h,fontWeightStrong:C}=e;return Object.assign(Object.assign({},j1),{colorSegment:c,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:n,tabTextColorHoverLine:n,tabTextColorDisabledLine:t,tabTextColorSegment:p,tabTextColorActiveSegment:r,tabTextColorHoverSegment:r,tabTextColorDisabledSegment:t,tabTextColorBar:p,tabTextColorActiveBar:n,tabTextColorHoverBar:n,tabTextColorDisabledBar:t,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:n,tabTextColorDisabledCard:t,barColor:n,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,closeBorderRadius:g,tabColor:c,tabColorSegment:d,tabBorderColor:u,tabFontWeightActive:m,tabFontWeight:m,tabBorderRadius:g,paneTextColor:r,fontWeightStrong:C})}const G1={name:"Tabs",common:Z,self(e){const r=Y1(e),{inputColor:n}=e;return r.colorSegment=n,r.tabColorSegment=n,r}};function V1(e){const{textColor1:r,textColor2:n,fontWeightStrong:t,fontSize:o}=e;return{fontSize:o,titleTextColor:r,textColor:n,titleFontWeight:t}}const q1={name:"Thing",common:Z,self:V1},X1={titleMarginMedium:"0 0 6px 0",titleMarginLarge:"-2px 0 6px 0",titleFontSizeMedium:"14px",titleFontSizeLarge:"16px",iconSizeMedium:"14px",iconSizeLarge:"14px"},K1={name:"Timeline",common:Z,self(e){const{textColor3:r,infoColorSuppl:n,errorColorSuppl:t,successColorSuppl:o,warningColorSuppl:i,textColor1:a,textColor2:s,railColor:l,fontWeightStrong:c,fontSize:d}=e;return Object.assign(Object.assign({},X1),{contentFontSize:d,titleFontWeight:c,circleBorder:`2px solid ${r}`,circleBorderInfo:`2px solid ${n}`,circleBorderError:`2px solid ${t}`,circleBorderSuccess:`2px solid ${o}`,circleBorderWarning:`2px solid ${i}`,iconColor:r,iconColorInfo:n,iconColorError:t,iconColorSuccess:o,iconColorWarning:i,titleTextColor:a,contentTextColor:s,metaTextColor:r,lineColor:l})}},Q1={extraFontSizeSmall:"12px",extraFontSizeMedium:"12px",extraFontSizeLarge:"14px",titleFontSizeSmall:"14px",titleFontSizeMedium:"16px",titleFontSizeLarge:"16px",closeSize:"20px",closeIconSize:"16px",headerHeightSmall:"44px",headerHeightMedium:"44px",headerHeightLarge:"50px"},J1={name:"Transfer",common:Z,peers:{Checkbox:nt,Scrollbar:lr,Input:Cr,Empty:Nn,Button:hr},self(e){const{fontWeight:r,fontSizeLarge:n,fontSizeMedium:t,fontSizeSmall:o,heightLarge:i,heightMedium:a,borderRadius:s,inputColor:l,tableHeaderColor:c,textColor1:d,textColorDisabled:u,textColor2:m,textColor3:p,hoverColor:g,closeColorHover:h,closeColorPressed:C,closeIconColor:S,closeIconColorHover:v,closeIconColorPressed:A,dividerColor:x}=e;return Object.assign(Object.assign({},Q1),{itemHeightSmall:a,itemHeightMedium:a,itemHeightLarge:i,fontSizeSmall:o,fontSizeMedium:t,fontSizeLarge:n,borderRadius:s,dividerColor:x,borderColor:"#0000",listColor:l,headerColor:c,titleTextColor:d,titleTextColorDisabled:u,extraTextColor:p,extraTextColorDisabled:u,itemTextColor:m,itemTextColorDisabled:u,itemColorPending:g,titleFontWeight:r,closeColorHover:h,closeColorPressed:C,closeIconColor:S,closeIconColorHover:v,closeIconColorPressed:A})}};function Z1(e){const{borderRadiusSmall:r,dividerColor:n,hoverColor:t,pressedColor:o,primaryColor:i,textColor3:a,textColor2:s,textColorDisabled:l,fontSize:c}=e;return{fontSize:c,lineHeight:"1.5",nodeHeight:"30px",nodeWrapperPadding:"3px 0",nodeBorderRadius:r,nodeColorHover:t,nodeColorPressed:o,nodeColorActive:le(i,{alpha:.1}),arrowColor:a,nodeTextColor:s,nodeTextColorDisabled:l,loadingColor:i,dropMarkColor:i,lineColor:n}}const Wd={name:"Tree",common:Z,peers:{Checkbox:nt,Scrollbar:lr,Empty:Nn},self(e){const{primaryColor:r}=e,n=Z1(e);return n.nodeColorActive=le(r,{alpha:.15}),n}},eE={name:"TreeSelect",common:Z,peers:{Tree:Wd,Empty:Nn,InternalSelection:Ca}},rE={headerFontSize1:"30px",headerFontSize2:"22px",headerFontSize3:"18px",headerFontSize4:"16px",headerFontSize5:"16px",headerFontSize6:"16px",headerMargin1:"28px 0 20px 0",headerMargin2:"28px 0 20px 0",headerMargin3:"28px 0 20px 0",headerMargin4:"28px 0 18px 0",headerMargin5:"28px 0 18px 0",headerMargin6:"28px 0 18px 0",headerPrefixWidth1:"16px",headerPrefixWidth2:"16px",headerPrefixWidth3:"12px",headerPrefixWidth4:"12px",headerPrefixWidth5:"12px",headerPrefixWidth6:"12px",headerBarWidth1:"4px",headerBarWidth2:"4px",headerBarWidth3:"3px",headerBarWidth4:"3px",headerBarWidth5:"3px",headerBarWidth6:"3px",pMargin:"16px 0 16px 0",liMargin:".25em 0 0 0",olPadding:"0 0 0 2em",ulPadding:"0 0 0 2em"};function nE(e){const{primaryColor:r,textColor2:n,borderColor:t,lineHeight:o,fontSize:i,borderRadiusSmall:a,dividerColor:s,fontWeightStrong:l,textColor1:c,textColor3:d,infoColor:u,warningColor:m,errorColor:p,successColor:g,codeColor:h}=e;return Object.assign(Object.assign({},rE),{aTextColor:r,blockquoteTextColor:n,blockquotePrefixColor:t,blockquoteLineHeight:o,blockquoteFontSize:i,codeBorderRadius:a,liTextColor:n,liLineHeight:o,liFontSize:i,hrColor:s,headerFontWeight:l,headerTextColor:c,pTextColor:n,pTextColor1Depth:c,pTextColor2Depth:n,pTextColor3Depth:d,pLineHeight:o,pFontSize:i,headerBarColor:r,headerBarColorPrimary:r,headerBarColorInfo:u,headerBarColorError:p,headerBarColorWarning:m,headerBarColorSuccess:g,textColor:n,textColor1Depth:c,textColor2Depth:n,textColor3Depth:d,textColorPrimary:r,textColorInfo:u,textColorSuccess:g,textColorWarning:m,textColorError:p,codeTextColor:n,codeColor:h,codeBorder:"1px solid #0000"})}const tE={name:"Typography",common:Z,self:nE};function oE(e){const{iconColor:r,primaryColor:n,errorColor:t,textColor2:o,successColor:i,opacityDisabled:a,actionColor:s,borderColor:l,hoverColor:c,lineHeight:d,borderRadius:u,fontSize:m}=e;return{fontSize:m,lineHeight:d,borderRadius:u,draggerColor:s,draggerBorder:`1px dashed ${l}`,draggerBorderHover:`1px dashed ${n}`,itemColorHover:c,itemColorHoverError:le(t,{alpha:.06}),itemTextColor:o,itemTextColorError:t,itemTextColorSuccess:i,itemIconColor:r,itemDisabledOpacity:a,itemBorderImageCardError:`1px solid ${t}`,itemBorderImageCard:`1px solid ${l}`}}const iE={name:"Upload",common:Z,peers:{Button:hr,Progress:zd},self(e){const{errorColor:r}=e,n=oE(e);return n.itemColorHoverError=le(r,{alpha:.09}),n}},aE={name:"Watermark",common:Z,self(e){const{fontFamily:r}=e;return{fontFamily:r}}},sE={name:"FloatButton",common:Z,self(e){const{popoverColor:r,textColor2:n,buttonColor2Hover:t,buttonColor2Pressed:o,primaryColor:i,primaryColorHover:a,primaryColorPressed:s,baseColor:l,borderRadius:c}=e;return{color:r,textColor:n,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)",colorHover:t,colorPressed:o,colorPrimary:i,colorPrimaryHover:a,colorPrimaryPressed:s,textColorPrimary:l,borderRadiusSquare:c}}};function lE(e){const{borderRadius:r,fontSizeMini:n,fontSizeTiny:t,fontSizeSmall:o,fontWeight:i,textColor2:a,cardColor:s,buttonColor2Hover:l}=e;return{activeColors:["#9be9a8","#40c463","#30a14e","#216e39"],borderRadius:r,borderColor:s,textColor:a,mininumColor:l,fontWeight:i,loadingColorStart:"rgba(0, 0, 0, 0.06)",loadingColorEnd:"rgba(0, 0, 0, 0.12)",rectSizeSmall:"10px",rectSizeMedium:"11px",rectSizeLarge:"12px",borderRadiusSmall:"2px",borderRadiusMedium:"2px",borderRadiusLarge:"2px",xGapSmall:"2px",xGapMedium:"3px",xGapLarge:"3px",yGapSmall:"2px",yGapMedium:"3px",yGapLarge:"3px",fontSizeSmall:t,fontSizeMedium:n,fontSizeLarge:o}}const cE={name:"Heatmap",common:Z,self(e){const r=lE(e);return Object.assign(Object.assign({},r),{activeColors:["#0d4429","#006d32","#26a641","#39d353"],mininumColor:"rgba(255, 255, 255, 0.1)",loadingColorStart:"rgba(255, 255, 255, 0.12)",loadingColorEnd:"rgba(255, 255, 255, 0.18)"})}};function dE(e){const{primaryColor:r,baseColor:n}=e;return{color:r,iconColor:n}}const uE={name:"IconWrapper",common:Z,self:dE},fE={name:"Image",common:Z,peers:{Tooltip:zo},self:e=>{const{textColor2:r}=e;return{toolbarIconColor:r,toolbarColor:"rgba(0, 0, 0, .35)",toolbarBoxShadow:"none",toolbarBorderRadius:"24px"}}},pE={extraFontSize:"12px",width:"440px"},hE={name:"Transfer",common:Z,peers:{Checkbox:nt,Scrollbar:lr,Input:Cr,Empty:Nn,Button:hr},self(e){const{iconColorDisabled:r,iconColor:n,fontWeight:t,fontSizeLarge:o,fontSizeMedium:i,fontSizeSmall:a,heightLarge:s,heightMedium:l,heightSmall:c,borderRadius:d,inputColor:u,tableHeaderColor:m,textColor1:p,textColorDisabled:g,textColor2:h,hoverColor:C}=e;return Object.assign(Object.assign({},pE),{itemHeightSmall:c,itemHeightMedium:l,itemHeightLarge:s,fontSizeSmall:a,fontSizeMedium:i,fontSizeLarge:o,borderRadius:d,borderColor:"#0000",listColor:u,headerColor:m,titleTextColor:p,titleTextColorDisabled:g,extraTextColor:h,filterDividerColor:"#0000",itemTextColor:h,itemTextColorDisabled:g,itemColorPending:C,titleFontWeight:t,iconColor:n,iconColorDisabled:r})}};function mE(){return{}}const gE={name:"Marquee",common:Z,self:mE},SE={name:"QrCode",common:Z,self:e=>({borderRadius:e.borderRadius})},CE={name:"Skeleton",common:Z,self(e){const{heightSmall:r,heightMedium:n,heightLarge:t,borderRadius:o}=e;return{color:"rgba(255, 255, 255, 0.12)",colorEnd:"rgba(255, 255, 255, 0.18)",borderRadius:o,heightSmall:r,heightMedium:n,heightLarge:t}}},EE={name:"Split",common:Z},vE=()=>({}),bE={name:"Equation",common:Z,self:vE},_E={name:"FloatButtonGroup",common:Z,self(e){const{popoverColor:r,dividerColor:n,borderRadius:t}=e;return{color:r,buttonBorderColor:n,borderRadiusSquare:t,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)"}}},AE={name:"dark",common:Z,Alert:g0,Anchor:b0,AutoComplete:x0,Avatar:Ad,AvatarGroup:I0,BackTop:y0,Badge:O0,Breadcrumb:L0,Button:hr,ButtonGroup:n1,Calendar:H0,Card:xd,Carousel:W0,Cascader:G0,Checkbox:nt,Code:Pd,Collapse:q0,CollapseTransition:nC,ColorPicker:oC,DataTable:mC,DatePicker:_C,Descriptions:xC,Dialog:Ud,Divider:GC,Drawer:qC,Dropdown:Ea,DynamicInput:KC,DynamicTags:JC,Element:ZC,Empty:Nn,Ellipsis:wd,Equation:bE,Flex:r1,Form:i1,GradientText:a1,Heatmap:cE,Icon:SC,IconWrapper:uE,Image:fE,Input:Cr,InputNumber:s1,InputOtp:c1,LegacyTransfer:hE,Layout:d1,List:p1,LoadingBar:yC,Log:h1,Menu:C1,Mention:m1,Message:LC,Modal:NC,Notification:jC,PageHeader:b1,Pagination:Dd,Popconfirm:T1,Popover:yn,Popselect:Nd,Progress:zd,QrCode:SE,Radio:Ld,Rate:P1,Result:N1,Row:u1,Scrollbar:lr,Select:Od,Skeleton:CE,Slider:O1,Space:Bd,Spin:w1,Statistic:M1,Steps:H1,Switch:B1,Table:$1,Tabs:G1,Tag:vd,Thing:q1,TimePicker:Md,Timeline:K1,Tooltip:zo,Transfer:J1,Tree:Wd,TreeSelect:eE,Typography:tE,Upload:iE,Watermark:aE,Split:EE,FloatButton:sE,FloatButtonGroup:_E,Marquee:gE},$d="theme",TE=()=>{try{return localStorage.getItem($d)}catch{return null}},xE=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,ai=typeof window<"u"?new URLSearchParams(window.location.search).get("theme"):null,ws=TE(),Wr=Le(ai==="dark"||ai==="light"?ai==="dark":ws?ws==="dark":xE),Ls=()=>{Wr.value=!Wr.value};ra(()=>{const e=document.documentElement;e.classList.toggle("dark",Wr.value),e.style.colorScheme=Wr.value?"dark":"light";try{localStorage.setItem($d,Wr.value?"dark":"light")}catch{}});const PE={__name:"App",setup(e){const r={common:{fontFamily:"Microsoft JhengHei"}};return(n,t)=>{const o=mf("router-view");return Ke(),$n(Ye(aC),{theme:Ye(Wr)?Ye(AE):null,"theme-overrides":r,abstract:""},{default:Hn(()=>[Ue(Ye(zC),{placement:"top-right"},{default:Hn(()=>[Ue(o)]),_:1})]),_:1},8,["theme"])}}};/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Ln=typeof document<"u";function jd(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function RE(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&jd(e.default)}const Te=Object.assign;function si(e,r){const n={};for(const t in r){const o=r[t];n[t]=Pr(o)?o.map(e):e(o)}return n}const _t=()=>{},Pr=Array.isArray;function Ms(e,r){const n={};for(const t in e)n[t]=t in r?r[t]:e[t];return n}const Yd=/#/g,IE=/&/g,NE=/\//g,yE=/=/g,OE=/\?/g,Gd=/\+/g,DE=/%5B/g,wE=/%5D/g,Vd=/%5E/g,LE=/%60/g,qd=/%7B/g,ME=/%7C/g,Xd=/%7D/g,UE=/%20/g;function va(e){return e==null?"":encodeURI(""+e).replace(ME,"|").replace(DE,"[").replace(wE,"]")}function FE(e){return va(e).replace(qd,"{").replace(Xd,"}").replace(Vd,"^")}function Hi(e){return va(e).replace(Gd,"%2B").replace(UE,"+").replace(Yd,"%23").replace(IE,"%26").replace(LE,"`").replace(qd,"{").replace(Xd,"}").replace(Vd,"^")}function HE(e){return Hi(e).replace(yE,"%3D")}function kE(e){return va(e).replace(Yd,"%23").replace(OE,"%3F")}function BE(e){return kE(e).replace(NE,"%2F")}function wt(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const zE=/\/$/,WE=e=>e.replace(zE,"");function li(e,r,n="/"){let t,o={},i="",a="";const s=r.indexOf("#");let l=r.indexOf("?");return l=s>=0&&l>s?-1:l,l>=0&&(t=r.slice(0,l),i=r.slice(l,s>0?s:r.length),o=e(i.slice(1))),s>=0&&(t=t||r.slice(0,s),a=r.slice(s,r.length)),t=GE(t??r,n),{fullPath:t+i+a,path:t,query:o,hash:wt(a)}}function $E(e,r){const n=r.query?e(r.query):"";return r.path+(n&&"?")+n+(r.hash||"")}function Us(e,r){return!r||!e.toLowerCase().startsWith(r.toLowerCase())?e:e.slice(r.length)||"/"}function jE(e,r,n){const t=r.matched.length-1,o=n.matched.length-1;return t>-1&&t===o&&qn(r.matched[t],n.matched[o])&&Kd(r.params,n.params)&&e(r.query)===e(n.query)&&r.hash===n.hash}function qn(e,r){return(e.aliasOf||e)===(r.aliasOf||r)}function Kd(e,r){if(Object.keys(e).length!==Object.keys(r).length)return!1;for(var n in e)if(!YE(e[n],r[n]))return!1;return!0}function YE(e,r){return Pr(e)?Fs(e,r):Pr(r)?Fs(r,e):(e==null?void 0:e.valueOf())===(r==null?void 0:r.valueOf())}function Fs(e,r){return Pr(r)?e.length===r.length&&e.every((n,t)=>n===r[t]):e.length===1&&e[0]===r}function GE(e,r){if(e.startsWith("/"))return e;if(!e)return r;const n=r.split("/"),t=e.split("/"),o=t[t.length-1];(o===".."||o===".")&&t.push("");let i=n.length-1,a,s;for(a=0;a<t.length;a++)if(s=t[a],s!==".")if(s==="..")i>1&&i--;else break;return n.slice(0,i).join("/")+"/"+t.slice(a).join("/")}const Jr={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let ki=(function(e){return e.pop="pop",e.push="push",e})({}),ci=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function VE(e){if(!e)if(Ln){const r=document.querySelector("base");e=r&&r.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),WE(e)}const qE=/^[^#]+#/;function XE(e,r){return e.replace(qE,"#")+r}function KE(e,r){const n=document.documentElement.getBoundingClientRect(),t=e.getBoundingClientRect();return{behavior:r.behavior,left:t.left-n.left-(r.left||0),top:t.top-n.top-(r.top||0)}}const Wo=()=>({left:window.scrollX,top:window.scrollY});function QE(e){let r;if("el"in e){const n=e.el,t=typeof n=="string"&&n.startsWith("#"),o=typeof n=="string"?t?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!o)return;r=KE(o,e)}else r=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(r):window.scrollTo(r.left!=null?r.left:window.scrollX,r.top!=null?r.top:window.scrollY)}function Hs(e,r){return(history.state?history.state.position-r:-1)+e}const Bi=new Map;function JE(e,r){Bi.set(e,r)}function ZE(e){const r=Bi.get(e);return Bi.delete(e),r}function ev(e){return typeof e=="string"||e&&typeof e=="object"}function Qd(e){return typeof e=="string"||typeof e=="symbol"}let He=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const Jd=Symbol("");He.MATCHER_NOT_FOUND+"",He.NAVIGATION_GUARD_REDIRECT+"",He.NAVIGATION_ABORTED+"",He.NAVIGATION_CANCELLED+"",He.NAVIGATION_DUPLICATED+"";function Xn(e,r){return Te(new Error,{type:e,[Jd]:!0},r)}function Fr(e,r){return e instanceof Error&&Jd in e&&(r==null||!!(e.type&r))}const rv=["params","query","hash"];function nv(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const r={};for(const n of rv)n in e&&(r[n]=e[n]);return JSON.stringify(r,null,2)}function tv(e){const r={};if(e===""||e==="?")return r;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let t=0;t<n.length;++t){const o=n[t].replace(Gd," "),i=o.indexOf("="),a=wt(i<0?o:o.slice(0,i)),s=i<0?null:wt(o.slice(i+1));if(a in r){let l=r[a];Pr(l)||(l=r[a]=[l]),l.push(s)}else r[a]=s}return r}function ks(e){let r="";for(let n in e){const t=e[n];if(n=HE(n),t==null){t!==void 0&&(r+=(r.length?"&":"")+n);continue}(Pr(t)?t.map(o=>o&&Hi(o)):[t&&Hi(t)]).forEach(o=>{o!==void 0&&(r+=(r.length?"&":"")+n,o!=null&&(r+="="+o))})}return r}function ov(e){const r={};for(const n in e){const t=e[n];t!==void 0&&(r[n]=Pr(t)?t.map(o=>o==null?null:""+o):t==null?t:""+t)}return r}const iv=Symbol(""),Bs=Symbol(""),ba=Symbol(""),Zd=Symbol(""),zi=Symbol("");function dt(){let e=[];function r(t){return e.push(t),()=>{const o=e.indexOf(t);o>-1&&e.splice(o,1)}}function n(){e=[]}return{add:r,list:()=>e.slice(),reset:n}}function nn(e,r,n,t,o,i=a=>a()){const a=t&&(t.enterCallbacks[o]=t.enterCallbacks[o]||[]);return()=>new Promise((s,l)=>{const c=m=>{m===!1?l(Xn(He.NAVIGATION_ABORTED,{from:n,to:r})):m instanceof Error?l(m):ev(m)?l(Xn(He.NAVIGATION_GUARD_REDIRECT,{from:r,to:m})):(a&&t.enterCallbacks[o]===a&&typeof m=="function"&&a.push(m),s())},d=i(()=>e.call(t&&t.instances[o],r,n,c));let u=Promise.resolve(d);e.length<3&&(u=u.then(c)),u.catch(m=>l(m))})}function di(e,r,n,t,o=i=>i()){const i=[];for(const a of e)for(const s in a.components){let l=a.components[s];if(!(r!=="beforeRouteEnter"&&!a.instances[s]))if(jd(l)){const c=(l.__vccOpts||l)[r];c&&i.push(nn(c,n,t,a,s,o))}else{let c=l();i.push(()=>c.then(d=>{if(!d)throw new Error(`Couldn't resolve component "${s}" at "${a.path}"`);const u=RE(d)?d.default:d;a.mods[s]=d,a.components[s]=u;const m=(u.__vccOpts||u)[r];return m&&nn(m,n,t,a,s,o)()}))}}return i}function av(e,r){const n=[],t=[],o=[],i=Math.max(r.matched.length,e.matched.length);for(let a=0;a<i;a++){const s=r.matched[a];s&&(e.matched.find(c=>qn(c,s))?t.push(s):n.push(s));const l=e.matched[a];l&&(r.matched.find(c=>qn(c,l))||o.push(l))}return[n,t,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let sv=()=>location.protocol+"//"+location.host;function eu(e,r){const{pathname:n,search:t,hash:o}=r,i=e.indexOf("#");if(i>-1){let a=o.includes(e.slice(i))?e.slice(i).length:1,s=o.slice(a);return s[0]!=="/"&&(s="/"+s),Us(s,"")}return Us(n,e)+t+o}function lv(e,r,n,t){let o=[],i=[],a=null;const s=({state:m})=>{const p=eu(e,location),g=n.value,h=r.value;let C=0;if(m){if(n.value=p,r.value=m,a&&a===g){a=null;return}C=h?m.position-h.position:0}else t(p);o.forEach(S=>{S(n.value,g,{delta:C,type:ki.pop,direction:C?C>0?ci.forward:ci.back:ci.unknown})})};function l(){a=n.value}function c(m){o.push(m);const p=()=>{const g=o.indexOf(m);g>-1&&o.splice(g,1)};return i.push(p),p}function d(){if(document.visibilityState==="hidden"){const{history:m}=window;if(!m.state)return;m.replaceState(Te({},m.state,{scroll:Wo()}),"")}}function u(){for(const m of i)m();i=[],window.removeEventListener("popstate",s),window.removeEventListener("pagehide",d),document.removeEventListener("visibilitychange",d)}return window.addEventListener("popstate",s),window.addEventListener("pagehide",d),document.addEventListener("visibilitychange",d),{pauseListeners:l,listen:c,destroy:u}}function zs(e,r,n,t=!1,o=!1){return{back:e,current:r,forward:n,replaced:t,position:window.history.length,scroll:o?Wo():null}}function cv(e){const{history:r,location:n}=window,t={value:eu(e,n)},o={value:r.state};o.value||i(t.value,{back:null,current:t.value,forward:null,position:r.length-1,replaced:!0,scroll:null},!0);function i(l,c,d){const u=e.indexOf("#"),m=u>-1?(n.host&&document.querySelector("base")?e:e.slice(u))+l:sv()+e+l;try{r[d?"replaceState":"pushState"](c,"",m),o.value=c}catch(p){console.error(p),n[d?"replace":"assign"](m)}}function a(l,c){i(l,Te({},r.state,zs(o.value.back,l,o.value.forward,!0),c,{position:o.value.position}),!0),t.value=l}function s(l,c){const d=Te({},o.value,r.state,{forward:l,scroll:Wo()});i(d.current,d,!0),i(l,Te({},zs(t.value,l,null),{position:d.position+1},c),!1),t.value=l}return{location:t,state:o,push:s,replace:a}}function dv(e){e=VE(e);const r=cv(e),n=lv(e,r.state,r.location,r.replace);function t(i,a=!0){a||n.pauseListeners(),history.go(i)}const o=Te({location:"",base:e,go:t,createHref:XE.bind(null,e)},r,n);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>r.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>r.state.value}),o}let vn=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var je=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(je||{});const uv={type:vn.Static,value:""},fv=/[a-zA-Z0-9_]/;function pv(e){if(!e)return[[]];if(e==="/")return[[uv]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function r(p){throw new Error(`ERR (${n})/"${c}": ${p}`)}let n=je.Static,t=n;const o=[];let i;function a(){i&&o.push(i),i=[]}let s=0,l,c="",d="";function u(){c&&(n===je.Static?i.push({type:vn.Static,value:c}):n===je.Param||n===je.ParamRegExp||n===je.ParamRegExpEnd?(i.length>1&&(l==="*"||l==="+")&&r(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),i.push({type:vn.Param,value:c,regexp:d,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):r("Invalid state to consume buffer"),c="")}function m(){c+=l}for(;s<e.length;){if(l=e[s++],l==="\\"&&n!==je.ParamRegExp){t=n,n=je.EscapeNext;continue}switch(n){case je.Static:l==="/"?(c&&u(),a()):l===":"?(u(),n=je.Param):m();break;case je.EscapeNext:m(),n=t;break;case je.Param:l==="("?n=je.ParamRegExp:fv.test(l)?m():(u(),n=je.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--);break;case je.ParamRegExp:l===")"?d[d.length-1]=="\\"?d=d.slice(0,-1)+l:n=je.ParamRegExpEnd:d+=l;break;case je.ParamRegExpEnd:u(),n=je.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--,d="";break;default:r("Unknown state");break}}return n===je.ParamRegExp&&r(`Unfinished custom RegExp for param "${c}"`),u(),a(),o}const Ws="[^/]+?",hv={sensitive:!1,strict:!1,start:!0,end:!0};var dr=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(dr||{});const mv=/[.+*?^${}()[\]/\\]/g;function gv(e,r){const n=Te({},hv,r),t=[];let o=n.start?"^":"";const i=[];for(const c of e){const d=c.length?[]:[dr.Root];n.strict&&!c.length&&(o+="/");for(let u=0;u<c.length;u++){const m=c[u];let p=dr.Segment+(n.sensitive?dr.BonusCaseSensitive:0);if(m.type===vn.Static)u||(o+="/"),o+=m.value.replace(mv,"\\$&"),p+=dr.Static;else if(m.type===vn.Param){const{value:g,repeatable:h,optional:C,regexp:S}=m;i.push({name:g,repeatable:h,optional:C});const v=S||Ws;if(v!==Ws){p+=dr.BonusCustomRegExp;try{`${v}`}catch(x){throw new Error(`Invalid custom RegExp for param "${g}" (${v}): `+x.message)}}let A=h?`((?:${v})(?:/(?:${v}))*)`:`(${v})`;u||(A=C&&c.length<2?`(?:/${A})`:"/"+A),C&&(A+="?"),o+=A,p+=dr.Dynamic,C&&(p+=dr.BonusOptional),h&&(p+=dr.BonusRepeatable),v===".*"&&(p+=dr.BonusWildcard)}d.push(p)}t.push(d)}if(n.strict&&n.end){const c=t.length-1;t[c][t[c].length-1]+=dr.BonusStrict}n.strict||(o+="/?"),n.end?o+="$":n.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const a=new RegExp(o,n.sensitive?"":"i");function s(c){const d=c.match(a),u={};if(!d)return null;for(let m=1;m<d.length;m++){const p=d[m]||"",g=i[m-1];u[g.name]=p&&g.repeatable?p.split("/"):p}return u}function l(c){let d="",u=!1;for(const m of e){(!u||!d.endsWith("/"))&&(d+="/"),u=!1;for(const p of m)if(p.type===vn.Static)d+=p.value;else if(p.type===vn.Param){const{value:g,repeatable:h,optional:C}=p,S=g in c?c[g]:"";if(Pr(S)&&!h)throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);const v=Pr(S)?S.join("/"):S;if(!v)if(C)m.length<2&&(d.endsWith("/")?d=d.slice(0,-1):u=!0);else throw new Error(`Missing required param "${g}"`);d+=v}}return d||"/"}return{re:a,score:t,keys:i,parse:s,stringify:l}}function Sv(e,r){let n=0;for(;n<e.length&&n<r.length;){const t=r[n]-e[n];if(t)return t;n++}return e.length<r.length?e.length===1&&e[0]===dr.Static+dr.Segment?-1:1:e.length>r.length?r.length===1&&r[0]===dr.Static+dr.Segment?1:-1:0}function ru(e,r){let n=0;const t=e.score,o=r.score;for(;n<t.length&&n<o.length;){const i=Sv(t[n],o[n]);if(i)return i;n++}if(Math.abs(o.length-t.length)===1){if($s(t))return 1;if($s(o))return-1}return o.length-t.length}function $s(e){const r=e[e.length-1];return e.length>0&&r[r.length-1]<0}const Cv={strict:!1,end:!0,sensitive:!1};function Ev(e,r,n){const t=gv(pv(e.path),n),o=Te(t,{record:e,parent:r,children:[],alias:[]});return r&&!o.record.aliasOf==!r.record.aliasOf&&r.children.push(o),o}function vv(e,r){const n=[],t=new Map;r=Ms(Cv,r);function o(u){return t.get(u)}function i(u,m,p){const g=!p,h=Ys(u);h.aliasOf=p&&p.record;const C=Ms(r,u),S=[h];if("alias"in u){const x=typeof u.alias=="string"?[u.alias]:u.alias;for(const P of x)S.push(Ys(Te({},h,{components:p?p.record.components:h.components,path:P,aliasOf:p?p.record:h})))}let v,A;for(const x of S){const{path:P}=x;if(m&&P[0]!=="/"){const w=m.record.path,F=w[w.length-1]==="/"?"":"/";x.path=m.record.path+(P&&F+P)}if(v=Ev(x,m,C),p?p.alias.push(v):(A=A||v,A!==v&&A.alias.push(v),g&&u.name&&!Gs(v)&&a(u.name)),nu(v)&&l(v),h.children){const w=h.children;for(let F=0;F<w.length;F++)i(w[F],v,p&&p.children[F])}p=p||v}return A?()=>{a(A)}:_t}function a(u){if(Qd(u)){const m=t.get(u);m&&(t.delete(u),n.splice(n.indexOf(m),1),m.children.forEach(a),m.alias.forEach(a))}else{const m=n.indexOf(u);m>-1&&(n.splice(m,1),u.record.name&&t.delete(u.record.name),u.children.forEach(a),u.alias.forEach(a))}}function s(){return n}function l(u){const m=Av(u,n);n.splice(m,0,u),u.record.name&&!Gs(u)&&t.set(u.record.name,u)}function c(u,m){let p,g={},h,C;if("name"in u&&u.name){if(p=t.get(u.name),!p)throw Xn(He.MATCHER_NOT_FOUND,{location:u});C=p.record.name,g=Te(js(m.params,p.keys.filter(A=>!A.optional).concat(p.parent?p.parent.keys.filter(A=>A.optional):[]).map(A=>A.name)),u.params&&js(u.params,p.keys.map(A=>A.name))),h=p.stringify(g)}else if(u.path!=null)h=u.path,p=n.find(A=>A.re.test(h)),p&&(g=p.parse(h),C=p.record.name);else{if(p=m.name?t.get(m.name):n.find(A=>A.re.test(m.path)),!p)throw Xn(He.MATCHER_NOT_FOUND,{location:u,currentLocation:m});C=p.record.name,g=Te({},m.params,u.params),h=p.stringify(g)}const S=[];let v=p;for(;v;)S.unshift(v.record),v=v.parent;return{name:C,path:h,params:g,matched:S,meta:_v(S)}}e.forEach(u=>i(u));function d(){n.length=0,t.clear()}return{addRoute:i,resolve:c,removeRoute:a,clearRoutes:d,getRoutes:s,getRecordMatcher:o}}function js(e,r){const n={};for(const t of r)t in e&&(n[t]=e[t]);return n}function Ys(e){const r={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:bv(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(r,"mods",{value:{}}),r}function bv(e){const r={},n=e.props||!1;if("component"in e)r.default=n;else for(const t in e.components)r[t]=typeof n=="object"?n[t]:n;return r}function Gs(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function _v(e){return e.reduce((r,n)=>Te(r,n.meta),{})}function Av(e,r){let n=0,t=r.length;for(;n!==t;){const i=n+t>>1;ru(e,r[i])<0?t=i:n=i+1}const o=Tv(e);return o&&(t=r.lastIndexOf(o,t-1)),t}function Tv(e){let r=e;for(;r=r.parent;)if(nu(r)&&ru(e,r)===0)return r}function nu({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Vs(e){const r=qe(ba),n=qe(Zd),t=Ee(()=>{const l=Ye(e.to);return r.resolve(l)}),o=Ee(()=>{const{matched:l}=t.value,{length:c}=l,d=l[c-1],u=n.matched;if(!d||!u.length)return-1;const m=u.findIndex(qn.bind(null,d));if(m>-1)return m;const p=qs(l[c-2]);return c>1&&qs(d)===p&&u[u.length-1].path!==p?u.findIndex(qn.bind(null,l[c-2])):m}),i=Ee(()=>o.value>-1&&Nv(n.params,t.value.params)),a=Ee(()=>o.value>-1&&o.value===n.matched.length-1&&Kd(n.params,t.value.params));function s(l={}){if(Iv(l)){const c=r[Ye(e.replace)?"replace":"push"](Ye(e.to)).catch(_t);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:t,href:Ee(()=>t.value.href),isActive:i,isExactActive:a,navigate:s}}function xv(e){return e.length===1?e[0]:e}const Pv=Xe({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Vs,setup(e,{slots:r}){const n=Mt(Vs(e)),{options:t}=qe(ba),o=Ee(()=>({[Xs(e.activeClass,t.linkActiveClass,"router-link-active")]:n.isActive,[Xs(e.exactActiveClass,t.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const i=r.default&&xv(r.default(n));return e.custom?i:ne("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:o.value},i)}}}),Rv=Pv;function Iv(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const r=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(r))return}return e.preventDefault&&e.preventDefault(),!0}}function Nv(e,r){for(const n in r){const t=r[n],o=e[n];if(typeof t=="string"){if(t!==o)return!1}else if(!Pr(o)||o.length!==t.length||t.some((i,a)=>i.valueOf()!==o[a].valueOf()))return!1}return!0}function qs(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const Xs=(e,r,n)=>e??r??n,yv=Xe({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:r,slots:n}){const t=qe(zi),o=Ee(()=>e.route||t.value),i=qe(Bs,0),a=Ee(()=>{let c=Ye(i);const{matched:d}=o.value;let u;for(;(u=d[c])&&!u.components;)c++;return c}),s=Ee(()=>o.value.matched[a.value]);sn(Bs,Ee(()=>a.value+1)),sn(iv,s),sn(zi,o);const l=Le();return An(()=>[l.value,s.value,e.name],([c,d,u],[m,p,g])=>{d&&(d.instances[u]=c,p&&p!==d&&c&&c===m&&(d.leaveGuards.size||(d.leaveGuards=p.leaveGuards),d.updateGuards.size||(d.updateGuards=p.updateGuards))),c&&d&&(!p||!qn(d,p)||!m)&&(d.enterCallbacks[u]||[]).forEach(h=>h(c))},{flush:"post"}),()=>{const c=o.value,d=e.name,u=s.value,m=u&&u.components[d];if(!m)return Ks(n.default,{Component:m,route:c});const p=u.props[d],g=p?p===!0?c.params:typeof p=="function"?p(c):p:null,C=ne(m,Te({},g,r,{onVnodeUnmounted:S=>{S.component.isUnmounted&&(u.instances[d]=null)},ref:l}));return Ks(n.default,{Component:C,route:c})||C}}});function Ks(e,r){if(!e)return null;const n=e(r);return n.length===1?n[0]:n}const Ov=yv;function Dv(e){const r=vv(e.routes,e),n=e.parseQuery||tv,t=e.stringifyQuery||ks,o=e.history,i=dt(),a=dt(),s=dt(),l=Tl(Jr);let c=Jr;Ln&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const d=si.bind(null,G=>""+G),u=si.bind(null,BE),m=si.bind(null,wt);function p(G,Q){let X,ie;return Qd(G)?(X=r.getRecordMatcher(G),ie=Q):ie=G,r.addRoute(ie,X)}function g(G){const Q=r.getRecordMatcher(G);Q&&r.removeRoute(Q)}function h(){return r.getRoutes().map(G=>G.record)}function C(G){return!!r.getRecordMatcher(G)}function S(G,Q){if(Q=Te({},Q||l.value),typeof G=="string"){const f=li(n,G,Q.path),O=r.resolve({path:f.path},Q),N=o.createHref(f.fullPath);return Te(f,O,{params:m(O.params),hash:wt(f.hash),redirectedFrom:void 0,href:N})}let X;if(G.path!=null)X=Te({},G,{path:li(n,G.path,Q.path).path});else{const f=Te({},G.params);for(const O in f)f[O]==null&&delete f[O];X=Te({},G,{params:u(f)}),Q.params=u(Q.params)}const ie=r.resolve(X,Q),pe=G.hash||"";ie.params=d(m(ie.params));const R=$E(t,Te({},G,{hash:FE(pe),path:ie.path})),y=o.createHref(R);return Te({fullPath:R,hash:pe,query:t===ks?ov(G.query):G.query||{}},ie,{redirectedFrom:void 0,href:y})}function v(G){return typeof G=="string"?li(n,G,l.value.path):Te({},G)}function A(G,Q){if(c!==G)return Xn(He.NAVIGATION_CANCELLED,{from:Q,to:G})}function x(G){return F(G)}function P(G){return x(Te(v(G),{replace:!0}))}function w(G,Q){const X=G.matched[G.matched.length-1];if(X&&X.redirect){const{redirect:ie}=X;let pe=typeof ie=="function"?ie(G,Q):ie;return typeof pe=="string"&&(pe=pe.includes("?")||pe.includes("#")?pe=v(pe):{path:pe},pe.params={}),Te({query:G.query,hash:G.hash,params:pe.path!=null?{}:G.params},pe)}}function F(G,Q){const X=c=S(G),ie=l.value,pe=G.state,R=G.force,y=G.replace===!0,f=w(X,ie);if(f)return F(Te(v(f),{state:typeof f=="object"?Te({},pe,f.state):pe,force:R,replace:y}),Q||X);const O=X;O.redirectedFrom=Q;let N;return!R&&jE(t,ie,X)&&(N=Xn(He.NAVIGATION_DUPLICATED,{to:O,from:ie}),W(ie,ie,!0,!1)),(N?Promise.resolve(N):$(O,ie)).catch(b=>Fr(b)?Fr(b,He.NAVIGATION_GUARD_REDIRECT)?b:ue(b):te(b,O,ie)).then(b=>{if(b){if(Fr(b,He.NAVIGATION_GUARD_REDIRECT))return F(Te({replace:y},v(b.to),{state:typeof b.to=="object"?Te({},pe,b.to.state):pe,force:R}),Q||O)}else b=T(O,ie,!0,y,pe);return J(O,ie,b),b})}function z(G,Q){const X=A(G,Q);return X?Promise.reject(X):Promise.resolve()}function D(G){const Q=oe.values().next().value;return Q&&typeof Q.runWithContext=="function"?Q.runWithContext(G):G()}function $(G,Q){let X;const[ie,pe,R]=av(G,Q);X=di(ie.reverse(),"beforeRouteLeave",G,Q);for(const f of ie)f.leaveGuards.forEach(O=>{X.push(nn(O,G,Q))});const y=z.bind(null,G,Q);return X.push(y),ve(X).then(()=>{X=[];for(const f of i.list())X.push(nn(f,G,Q));return X.push(y),ve(X)}).then(()=>{X=di(pe,"beforeRouteUpdate",G,Q);for(const f of pe)f.updateGuards.forEach(O=>{X.push(nn(O,G,Q))});return X.push(y),ve(X)}).then(()=>{X=[];for(const f of R)if(f.beforeEnter)if(Pr(f.beforeEnter))for(const O of f.beforeEnter)X.push(nn(O,G,Q));else X.push(nn(f.beforeEnter,G,Q));return X.push(y),ve(X)}).then(()=>(G.matched.forEach(f=>f.enterCallbacks={}),X=di(R,"beforeRouteEnter",G,Q,D),X.push(y),ve(X))).then(()=>{X=[];for(const f of a.list())X.push(nn(f,G,Q));return X.push(y),ve(X)}).catch(f=>Fr(f,He.NAVIGATION_CANCELLED)?f:Promise.reject(f))}function J(G,Q,X){s.list().forEach(ie=>D(()=>ie(G,Q,X)))}function T(G,Q,X,ie,pe){const R=A(G,Q);if(R)return R;const y=Q===Jr,f=Ln?history.state:{};X&&(ie||y?o.replace(G.fullPath,Te({scroll:y&&f&&f.scroll},pe)):o.push(G.fullPath,pe)),l.value=G,W(G,Q,X,y),ue()}let H;function E(){H||(H=o.listen((G,Q,X)=>{if(!re.listening)return;const ie=S(G),pe=w(ie,re.currentRoute.value);if(pe){F(Te(pe,{replace:!0,force:!0}),ie).catch(_t);return}c=ie;const R=l.value;Ln&&JE(Hs(R.fullPath,X.delta),Wo()),$(ie,R).catch(y=>Fr(y,He.NAVIGATION_ABORTED|He.NAVIGATION_CANCELLED)?y:Fr(y,He.NAVIGATION_GUARD_REDIRECT)?(F(Te(v(y.to),{force:!0}),ie).then(f=>{Fr(f,He.NAVIGATION_ABORTED|He.NAVIGATION_DUPLICATED)&&!X.delta&&X.type===ki.pop&&o.go(-1,!1)}).catch(_t),Promise.reject()):(X.delta&&o.go(-X.delta,!1),te(y,ie,R))).then(y=>{y=y||T(ie,R,!1),y&&(X.delta&&!Fr(y,He.NAVIGATION_CANCELLED)?o.go(-X.delta,!1):X.type===ki.pop&&Fr(y,He.NAVIGATION_ABORTED|He.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),J(ie,R,y)}).catch(_t)}))}let j=dt(),ae=dt(),V;function te(G,Q,X){ue(G);const ie=ae.list();return ie.length?ie.forEach(pe=>pe(G,Q,X)):console.error(G),Promise.reject(G)}function K(){return V&&l.value!==Jr?Promise.resolve():new Promise((G,Q)=>{j.add([G,Q])})}function ue(G){return V||(V=!G,E(),j.list().forEach(([Q,X])=>G?X(G):Q()),j.reset()),G}function W(G,Q,X,ie){const{scrollBehavior:pe}=e;if(!Ln||!pe)return Promise.resolve();const R=!X&&ZE(Hs(G.fullPath,0))||(ie||!X)&&history.state&&history.state.scroll||null;return Zi().then(()=>pe(G,Q,R)).then(y=>y&&QE(y)).catch(y=>te(y,G,Q))}const k=G=>o.go(G);let fe;const oe=new Set,re={currentRoute:l,listening:!0,addRoute:p,removeRoute:g,clearRoutes:r.clearRoutes,hasRoute:C,getRoutes:h,resolve:S,options:e,push:x,replace:P,go:k,back:()=>k(-1),forward:()=>k(1),beforeEach:i.add,beforeResolve:a.add,afterEach:s.add,onError:ae.add,isReady:K,install(G){G.component("RouterLink",Rv),G.component("RouterView",Ov),G.config.globalProperties.$router=re,Object.defineProperty(G.config.globalProperties,"$route",{enumerable:!0,get:()=>Ye(l)}),Ln&&!fe&&l.value===Jr&&(fe=!0,x(o.location).catch(ie=>{}));const Q={};for(const ie in Jr)Object.defineProperty(Q,ie,{get:()=>l.value[ie],enumerable:!0});G.provide(ba,re),G.provide(Zd,Al(Q)),G.provide(zi,l);const X=G.unmount;oe.add(G),G.unmount=function(){oe.delete(G),oe.size<1&&(c=Jr,H&&H(),H=null,l.value=Jr,fe=!1,V=!1),X()}}};function ve(G){return G.reduce((Q,X)=>Q.then(()=>D(X)),Promise.resolve())}return re}const wv="modulepreload",Lv=function(e){return"/RdssDevelopeGuide/"+e},Qs={},we=function(r,n,t){let o=Promise.resolve();if(n&&n.length>0){let a=function(c){return Promise.all(c.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));o=a(n.map(c=>{if(c=Lv(c),c in Qs)return;Qs[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":wv,d||(m.as="script"),m.crossOrigin="",m.href=c,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((p,g)=>{m.addEventListener("load",p),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(a){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a}return o.then(a=>{for(const s of a||[])s.status==="rejected"&&i(s.reason);return r().catch(i)})};var on=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Mv(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function ro(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var ui={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/var Js;function Uv(){return Js||(Js=1,(function(e,r){(function(n){e.exports=n()})(function(){return(function n(t,o,i){function a(c,d){if(!o[c]){if(!t[c]){var u=typeof ro=="function"&&ro;if(!d&&u)return u(c,!0);if(s)return s(c,!0);var m=new Error("Cannot find module '"+c+"'");throw m.code="MODULE_NOT_FOUND",m}var p=o[c]={exports:{}};t[c][0].call(p.exports,function(g){var h=t[c][1][g];return a(h||g)},p,p.exports,n,t,o,i)}return o[c].exports}for(var s=typeof ro=="function"&&ro,l=0;l<i.length;l++)a(i[l]);return a})({1:[function(n,t,o){var i=n("./utils"),a=n("./support"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";o.encode=function(l){for(var c,d,u,m,p,g,h,C=[],S=0,v=l.length,A=v,x=i.getTypeOf(l)!=="string";S<l.length;)A=v-S,u=x?(c=l[S++],d=S<v?l[S++]:0,S<v?l[S++]:0):(c=l.charCodeAt(S++),d=S<v?l.charCodeAt(S++):0,S<v?l.charCodeAt(S++):0),m=c>>2,p=(3&c)<<4|d>>4,g=1<A?(15&d)<<2|u>>6:64,h=2<A?63&u:64,C.push(s.charAt(m)+s.charAt(p)+s.charAt(g)+s.charAt(h));return C.join("")},o.decode=function(l){var c,d,u,m,p,g,h=0,C=0,S="data:";if(l.substr(0,S.length)===S)throw new Error("Invalid base64 input, it looks like a data url.");var v,A=3*(l=l.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(l.charAt(l.length-1)===s.charAt(64)&&A--,l.charAt(l.length-2)===s.charAt(64)&&A--,A%1!=0)throw new Error("Invalid base64 input, bad content length.");for(v=a.uint8array?new Uint8Array(0|A):new Array(0|A);h<l.length;)c=s.indexOf(l.charAt(h++))<<2|(m=s.indexOf(l.charAt(h++)))>>4,d=(15&m)<<4|(p=s.indexOf(l.charAt(h++)))>>2,u=(3&p)<<6|(g=s.indexOf(l.charAt(h++))),v[C++]=c,p!==64&&(v[C++]=d),g!==64&&(v[C++]=u);return v}},{"./support":30,"./utils":32}],2:[function(n,t,o){var i=n("./external"),a=n("./stream/DataWorker"),s=n("./stream/Crc32Probe"),l=n("./stream/DataLengthProbe");function c(d,u,m,p,g){this.compressedSize=d,this.uncompressedSize=u,this.crc32=m,this.compression=p,this.compressedContent=g}c.prototype={getContentWorker:function(){var d=new a(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")),u=this;return d.on("end",function(){if(this.streamInfo.data_length!==u.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),d},getCompressedWorker:function(){return new a(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},c.createWorkerFrom=function(d,u,m){return d.pipe(new s).pipe(new l("uncompressedSize")).pipe(u.compressWorker(m)).pipe(new l("compressedSize")).withStreamInfo("compression",u)},t.exports=c},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(n,t,o){var i=n("./stream/GenericWorker");o.STORE={magic:"\0\0",compressWorker:function(){return new i("STORE compression")},uncompressWorker:function(){return new i("STORE decompression")}},o.DEFLATE=n("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(n,t,o){var i=n("./utils"),a=(function(){for(var s,l=[],c=0;c<256;c++){s=c;for(var d=0;d<8;d++)s=1&s?3988292384^s>>>1:s>>>1;l[c]=s}return l})();t.exports=function(s,l){return s!==void 0&&s.length?i.getTypeOf(s)!=="string"?(function(c,d,u,m){var p=a,g=m+u;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^d[h])];return-1^c})(0|l,s,s.length,0):(function(c,d,u,m){var p=a,g=m+u;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^d.charCodeAt(h))];return-1^c})(0|l,s,s.length,0):0}},{"./utils":32}],5:[function(n,t,o){o.base64=!1,o.binary=!1,o.dir=!1,o.createFolders=!0,o.date=null,o.compression=null,o.compressionOptions=null,o.comment=null,o.unixPermissions=null,o.dosPermissions=null},{}],6:[function(n,t,o){var i=null;i=typeof Promise<"u"?Promise:n("lie"),t.exports={Promise:i}},{lie:37}],7:[function(n,t,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",a=n("pako"),s=n("./utils"),l=n("./stream/GenericWorker"),c=i?"uint8array":"array";function d(u,m){l.call(this,"FlateWorker/"+u),this._pako=null,this._pakoAction=u,this._pakoOptions=m,this.meta={}}o.magic="\b\0",s.inherits(d,l),d.prototype.processChunk=function(u){this.meta=u.meta,this._pako===null&&this._createPako(),this._pako.push(s.transformTo(c,u.data),!1)},d.prototype.flush=function(){l.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},d.prototype.cleanUp=function(){l.prototype.cleanUp.call(this),this._pako=null},d.prototype._createPako=function(){this._pako=new a[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var u=this;this._pako.onData=function(m){u.push({data:m,meta:u.meta})}},o.compressWorker=function(u){return new d("Deflate",u)},o.uncompressWorker=function(){return new d("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(n,t,o){function i(p,g){var h,C="";for(h=0;h<g;h++)C+=String.fromCharCode(255&p),p>>>=8;return C}function a(p,g,h,C,S,v){var A,x,P=p.file,w=p.compression,F=v!==c.utf8encode,z=s.transformTo("string",v(P.name)),D=s.transformTo("string",c.utf8encode(P.name)),$=P.comment,J=s.transformTo("string",v($)),T=s.transformTo("string",c.utf8encode($)),H=D.length!==P.name.length,E=T.length!==$.length,j="",ae="",V="",te=P.dir,K=P.date,ue={crc32:0,compressedSize:0,uncompressedSize:0};g&&!h||(ue.crc32=p.crc32,ue.compressedSize=p.compressedSize,ue.uncompressedSize=p.uncompressedSize);var W=0;g&&(W|=8),F||!H&&!E||(W|=2048);var k=0,fe=0;te&&(k|=16),S==="UNIX"?(fe=798,k|=(function(re,ve){var G=re;return re||(G=ve?16893:33204),(65535&G)<<16})(P.unixPermissions,te)):(fe=20,k|=(function(re){return 63&(re||0)})(P.dosPermissions)),A=K.getUTCHours(),A<<=6,A|=K.getUTCMinutes(),A<<=5,A|=K.getUTCSeconds()/2,x=K.getUTCFullYear()-1980,x<<=4,x|=K.getUTCMonth()+1,x<<=5,x|=K.getUTCDate(),H&&(ae=i(1,1)+i(d(z),4)+D,j+="up"+i(ae.length,2)+ae),E&&(V=i(1,1)+i(d(J),4)+T,j+="uc"+i(V.length,2)+V);var oe="";return oe+=`
\0`,oe+=i(W,2),oe+=w.magic,oe+=i(A,2),oe+=i(x,2),oe+=i(ue.crc32,4),oe+=i(ue.compressedSize,4),oe+=i(ue.uncompressedSize,4),oe+=i(z.length,2),oe+=i(j.length,2),{fileRecord:u.LOCAL_FILE_HEADER+oe+z+j,dirRecord:u.CENTRAL_FILE_HEADER+i(fe,2)+oe+i(J.length,2)+"\0\0\0\0"+i(k,4)+i(C,4)+z+j+J}}var s=n("../utils"),l=n("../stream/GenericWorker"),c=n("../utf8"),d=n("../crc32"),u=n("../signature");function m(p,g,h,C){l.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=g,this.zipPlatform=h,this.encodeFileName=C,this.streamFiles=p,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}s.inherits(m,l),m.prototype.push=function(p){var g=p.meta.percent||0,h=this.entriesCount,C=this._sources.length;this.accumulate?this.contentBuffer.push(p):(this.bytesWritten+=p.data.length,l.prototype.push.call(this,{data:p.data,meta:{currentFile:this.currentFile,percent:h?(g+100*(h-C-1))/h:100}}))},m.prototype.openedSource=function(p){this.currentSourceOffset=this.bytesWritten,this.currentFile=p.file.name;var g=this.streamFiles&&!p.file.dir;if(g){var h=a(p,g,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:h.fileRecord,meta:{percent:0}})}else this.accumulate=!0},m.prototype.closedSource=function(p){this.accumulate=!1;var g=this.streamFiles&&!p.file.dir,h=a(p,g,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(h.dirRecord),g)this.push({data:(function(C){return u.DATA_DESCRIPTOR+i(C.crc32,4)+i(C.compressedSize,4)+i(C.uncompressedSize,4)})(p),meta:{percent:100}});else for(this.push({data:h.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},m.prototype.flush=function(){for(var p=this.bytesWritten,g=0;g<this.dirRecords.length;g++)this.push({data:this.dirRecords[g],meta:{percent:100}});var h=this.bytesWritten-p,C=(function(S,v,A,x,P){var w=s.transformTo("string",P(x));return u.CENTRAL_DIRECTORY_END+"\0\0\0\0"+i(S,2)+i(S,2)+i(v,4)+i(A,4)+i(w.length,2)+w})(this.dirRecords.length,h,p,this.zipComment,this.encodeFileName);this.push({data:C,meta:{percent:100}})},m.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},m.prototype.registerPrevious=function(p){this._sources.push(p);var g=this;return p.on("data",function(h){g.processChunk(h)}),p.on("end",function(){g.closedSource(g.previous.streamInfo),g._sources.length?g.prepareNextSource():g.end()}),p.on("error",function(h){g.error(h)}),this},m.prototype.resume=function(){return!!l.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},m.prototype.error=function(p){var g=this._sources;if(!l.prototype.error.call(this,p))return!1;for(var h=0;h<g.length;h++)try{g[h].error(p)}catch{}return!0},m.prototype.lock=function(){l.prototype.lock.call(this);for(var p=this._sources,g=0;g<p.length;g++)p[g].lock()},t.exports=m},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(n,t,o){var i=n("../compressions"),a=n("./ZipFileWorker");o.generateWorker=function(s,l,c){var d=new a(l.streamFiles,c,l.platform,l.encodeFileName),u=0;try{s.forEach(function(m,p){u++;var g=(function(v,A){var x=v||A,P=i[x];if(!P)throw new Error(x+" is not a valid compression method !");return P})(p.options.compression,l.compression),h=p.options.compressionOptions||l.compressionOptions||{},C=p.dir,S=p.date;p._compressWorker(g,h).withStreamInfo("file",{name:m,dir:C,date:S,comment:p.comment||"",unixPermissions:p.unixPermissions,dosPermissions:p.dosPermissions}).pipe(d)}),d.entriesCount=u}catch(m){d.error(m)}return d}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(n,t,o){function i(){if(!(this instanceof i))return new i;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var a=new i;for(var s in this)typeof this[s]!="function"&&(a[s]=this[s]);return a}}(i.prototype=n("./object")).loadAsync=n("./load"),i.support=n("./support"),i.defaults=n("./defaults"),i.version="3.10.1",i.loadAsync=function(a,s){return new i().loadAsync(a,s)},i.external=n("./external"),t.exports=i},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(n,t,o){var i=n("./utils"),a=n("./external"),s=n("./utf8"),l=n("./zipEntries"),c=n("./stream/Crc32Probe"),d=n("./nodejsUtils");function u(m){return new a.Promise(function(p,g){var h=m.decompressed.getContentWorker().pipe(new c);h.on("error",function(C){g(C)}).on("end",function(){h.streamInfo.crc32!==m.decompressed.crc32?g(new Error("Corrupted zip : CRC32 mismatch")):p()}).resume()})}t.exports=function(m,p){var g=this;return p=i.extend(p||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:s.utf8decode}),d.isNode&&d.isStream(m)?a.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):i.prepareContent("the loaded zip file",m,!0,p.optimizedBinaryString,p.base64).then(function(h){var C=new l(p);return C.load(h),C}).then(function(h){var C=[a.Promise.resolve(h)],S=h.files;if(p.checkCRC32)for(var v=0;v<S.length;v++)C.push(u(S[v]));return a.Promise.all(C)}).then(function(h){for(var C=h.shift(),S=C.files,v=0;v<S.length;v++){var A=S[v],x=A.fileNameStr,P=i.resolve(A.fileNameStr);g.file(P,A.decompressed,{binary:!0,optimizedBinaryString:!0,date:A.date,dir:A.dir,comment:A.fileCommentStr.length?A.fileCommentStr:null,unixPermissions:A.unixPermissions,dosPermissions:A.dosPermissions,createFolders:p.createFolders}),A.dir||(g.file(P).unsafeOriginalName=x)}return C.zipComment.length&&(g.comment=C.zipComment),g})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(n,t,o){var i=n("../utils"),a=n("../stream/GenericWorker");function s(l,c){a.call(this,"Nodejs stream input adapter for "+l),this._upstreamEnded=!1,this._bindStream(c)}i.inherits(s,a),s.prototype._bindStream=function(l){var c=this;(this._stream=l).pause(),l.on("data",function(d){c.push({data:d,meta:{percent:0}})}).on("error",function(d){c.isPaused?this.generatedError=d:c.error(d)}).on("end",function(){c.isPaused?c._upstreamEnded=!0:c.end()})},s.prototype.pause=function(){return!!a.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(n,t,o){var i=n("readable-stream").Readable;function a(s,l,c){i.call(this,l),this._helper=s;var d=this;s.on("data",function(u,m){d.push(u)||d._helper.pause(),c&&c(m)}).on("error",function(u){d.emit("error",u)}).on("end",function(){d.push(null)})}n("../utils").inherits(a,i),a.prototype._read=function(){this._helper.resume()},t.exports=a},{"../utils":32,"readable-stream":16}],14:[function(n,t,o){t.exports={isNode:typeof Buffer<"u",newBufferFrom:function(i,a){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(i,a);if(typeof i=="number")throw new Error('The "data" argument must not be a number');return new Buffer(i,a)},allocBuffer:function(i){if(Buffer.alloc)return Buffer.alloc(i);var a=new Buffer(i);return a.fill(0),a},isBuffer:function(i){return Buffer.isBuffer(i)},isStream:function(i){return i&&typeof i.on=="function"&&typeof i.pause=="function"&&typeof i.resume=="function"}}},{}],15:[function(n,t,o){function i(P,w,F){var z,D=s.getTypeOf(w),$=s.extend(F||{},d);$.date=$.date||new Date,$.compression!==null&&($.compression=$.compression.toUpperCase()),typeof $.unixPermissions=="string"&&($.unixPermissions=parseInt($.unixPermissions,8)),$.unixPermissions&&16384&$.unixPermissions&&($.dir=!0),$.dosPermissions&&16&$.dosPermissions&&($.dir=!0),$.dir&&(P=S(P)),$.createFolders&&(z=C(P))&&v.call(this,z,!0);var J=D==="string"&&$.binary===!1&&$.base64===!1;F&&F.binary!==void 0||($.binary=!J),(w instanceof u&&w.uncompressedSize===0||$.dir||!w||w.length===0)&&($.base64=!1,$.binary=!0,w="",$.compression="STORE",D="string");var T=null;T=w instanceof u||w instanceof l?w:g.isNode&&g.isStream(w)?new h(P,w):s.prepareContent(P,w,$.binary,$.optimizedBinaryString,$.base64);var H=new m(P,T,$);this.files[P]=H}var a=n("./utf8"),s=n("./utils"),l=n("./stream/GenericWorker"),c=n("./stream/StreamHelper"),d=n("./defaults"),u=n("./compressedObject"),m=n("./zipObject"),p=n("./generate"),g=n("./nodejsUtils"),h=n("./nodejs/NodejsStreamInputAdapter"),C=function(P){P.slice(-1)==="/"&&(P=P.substring(0,P.length-1));var w=P.lastIndexOf("/");return 0<w?P.substring(0,w):""},S=function(P){return P.slice(-1)!=="/"&&(P+="/"),P},v=function(P,w){return w=w!==void 0?w:d.createFolders,P=S(P),this.files[P]||i.call(this,P,null,{dir:!0,createFolders:w}),this.files[P]};function A(P){return Object.prototype.toString.call(P)==="[object RegExp]"}var x={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(P){var w,F,z;for(w in this.files)z=this.files[w],(F=w.slice(this.root.length,w.length))&&w.slice(0,this.root.length)===this.root&&P(F,z)},filter:function(P){var w=[];return this.forEach(function(F,z){P(F,z)&&w.push(z)}),w},file:function(P,w,F){if(arguments.length!==1)return P=this.root+P,i.call(this,P,w,F),this;if(A(P)){var z=P;return this.filter(function($,J){return!J.dir&&z.test($)})}var D=this.files[this.root+P];return D&&!D.dir?D:null},folder:function(P){if(!P)return this;if(A(P))return this.filter(function(D,$){return $.dir&&P.test(D)});var w=this.root+P,F=v.call(this,w),z=this.clone();return z.root=F.name,z},remove:function(P){P=this.root+P;var w=this.files[P];if(w||(P.slice(-1)!=="/"&&(P+="/"),w=this.files[P]),w&&!w.dir)delete this.files[P];else for(var F=this.filter(function(D,$){return $.name.slice(0,P.length)===P}),z=0;z<F.length;z++)delete this.files[F[z].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(P){var w,F={};try{if((F=s.extend(P||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:a.utf8encode})).type=F.type.toLowerCase(),F.compression=F.compression.toUpperCase(),F.type==="binarystring"&&(F.type="string"),!F.type)throw new Error("No output type specified.");s.checkSupport(F.type),F.platform!=="darwin"&&F.platform!=="freebsd"&&F.platform!=="linux"&&F.platform!=="sunos"||(F.platform="UNIX"),F.platform==="win32"&&(F.platform="DOS");var z=F.comment||this.comment||"";w=p.generateWorker(this,F,z)}catch(D){(w=new l("error")).error(D)}return new c(w,F.type||"string",F.mimeType)},generateAsync:function(P,w){return this.generateInternalStream(P).accumulate(w)},generateNodeStream:function(P,w){return(P=P||{}).type||(P.type="nodebuffer"),this.generateInternalStream(P).toNodejsStream(w)}};t.exports=x},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(n,t,o){t.exports=n("stream")},{stream:void 0}],17:[function(n,t,o){var i=n("./DataReader");function a(s){i.call(this,s);for(var l=0;l<this.data.length;l++)s[l]=255&s[l]}n("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data[this.zero+s]},a.prototype.lastIndexOfSignature=function(s){for(var l=s.charCodeAt(0),c=s.charCodeAt(1),d=s.charCodeAt(2),u=s.charCodeAt(3),m=this.length-4;0<=m;--m)if(this.data[m]===l&&this.data[m+1]===c&&this.data[m+2]===d&&this.data[m+3]===u)return m-this.zero;return-1},a.prototype.readAndCheckSignature=function(s){var l=s.charCodeAt(0),c=s.charCodeAt(1),d=s.charCodeAt(2),u=s.charCodeAt(3),m=this.readData(4);return l===m[0]&&c===m[1]&&d===m[2]&&u===m[3]},a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return[];var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},t.exports=a},{"../utils":32,"./DataReader":18}],18:[function(n,t,o){var i=n("../utils");function a(s){this.data=s,this.length=s.length,this.index=0,this.zero=0}a.prototype={checkOffset:function(s){this.checkIndex(this.index+s)},checkIndex:function(s){if(this.length<this.zero+s||s<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+s+"). Corrupted zip ?")},setIndex:function(s){this.checkIndex(s),this.index=s},skip:function(s){this.setIndex(this.index+s)},byteAt:function(){},readInt:function(s){var l,c=0;for(this.checkOffset(s),l=this.index+s-1;l>=this.index;l--)c=(c<<8)+this.byteAt(l);return this.index+=s,c},readString:function(s){return i.transformTo("string",this.readData(s))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var s=this.readInt(4);return new Date(Date.UTC(1980+(s>>25&127),(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(31&s)<<1))}},t.exports=a},{"../utils":32}],19:[function(n,t,o){var i=n("./Uint8ArrayReader");function a(s){i.call(this,s)}n("../utils").inherits(a,i),a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},t.exports=a},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(n,t,o){var i=n("./DataReader");function a(s){i.call(this,s)}n("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data.charCodeAt(this.zero+s)},a.prototype.lastIndexOfSignature=function(s){return this.data.lastIndexOf(s)-this.zero},a.prototype.readAndCheckSignature=function(s){return s===this.readData(4)},a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},t.exports=a},{"../utils":32,"./DataReader":18}],21:[function(n,t,o){var i=n("./ArrayReader");function a(s){i.call(this,s)}n("../utils").inherits(a,i),a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return new Uint8Array(0);var l=this.data.subarray(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},t.exports=a},{"../utils":32,"./ArrayReader":17}],22:[function(n,t,o){var i=n("../utils"),a=n("../support"),s=n("./ArrayReader"),l=n("./StringReader"),c=n("./NodeBufferReader"),d=n("./Uint8ArrayReader");t.exports=function(u){var m=i.getTypeOf(u);return i.checkSupport(m),m!=="string"||a.uint8array?m==="nodebuffer"?new c(u):a.uint8array?new d(i.transformTo("uint8array",u)):new s(i.transformTo("array",u)):new l(u)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(n,t,o){o.LOCAL_FILE_HEADER="PK",o.CENTRAL_FILE_HEADER="PK",o.CENTRAL_DIRECTORY_END="PK",o.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",o.ZIP64_CENTRAL_DIRECTORY_END="PK",o.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(n,t,o){var i=n("./GenericWorker"),a=n("../utils");function s(l){i.call(this,"ConvertWorker to "+l),this.destType=l}a.inherits(s,i),s.prototype.processChunk=function(l){this.push({data:a.transformTo(this.destType,l.data),meta:l.meta})},t.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(n,t,o){var i=n("./GenericWorker"),a=n("../crc32");function s(){i.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}n("../utils").inherits(s,i),s.prototype.processChunk=function(l){this.streamInfo.crc32=a(l.data,this.streamInfo.crc32||0),this.push(l)},t.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(n,t,o){var i=n("../utils"),a=n("./GenericWorker");function s(l){a.call(this,"DataLengthProbe for "+l),this.propName=l,this.withStreamInfo(l,0)}i.inherits(s,a),s.prototype.processChunk=function(l){if(l){var c=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=c+l.data.length}a.prototype.processChunk.call(this,l)},t.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(n,t,o){var i=n("../utils"),a=n("./GenericWorker");function s(l){a.call(this,"DataWorker");var c=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,l.then(function(d){c.dataIsReady=!0,c.data=d,c.max=d&&d.length||0,c.type=i.getTypeOf(d),c.isPaused||c._tickAndRepeat()},function(d){c.error(d)})}i.inherits(s,a),s.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,i.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(i.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var l=null,c=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":l=this.data.substring(this.index,c);break;case"uint8array":l=this.data.subarray(this.index,c);break;case"array":case"nodebuffer":l=this.data.slice(this.index,c)}return this.index=c,this.push({data:l,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(n,t,o){function i(a){this.name=a||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}i.prototype={push:function(a){this.emit("data",a)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(a){this.emit("error",a)}return!0},error:function(a){return!this.isFinished&&(this.isPaused?this.generatedError=a:(this.isFinished=!0,this.emit("error",a),this.previous&&this.previous.error(a),this.cleanUp()),!0)},on:function(a,s){return this._listeners[a].push(s),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(a,s){if(this._listeners[a])for(var l=0;l<this._listeners[a].length;l++)this._listeners[a][l].call(this,s)},pipe:function(a){return a.registerPrevious(this)},registerPrevious:function(a){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=a.streamInfo,this.mergeStreamInfo(),this.previous=a;var s=this;return a.on("data",function(l){s.processChunk(l)}),a.on("end",function(){s.end()}),a.on("error",function(l){s.error(l)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var a=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),a=!0),this.previous&&this.previous.resume(),!a},flush:function(){},processChunk:function(a){this.push(a)},withStreamInfo:function(a,s){return this.extraStreamInfo[a]=s,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var a in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,a)&&(this.streamInfo[a]=this.extraStreamInfo[a])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var a="Worker "+this.name;return this.previous?this.previous+" -> "+a:a}},t.exports=i},{}],29:[function(n,t,o){var i=n("../utils"),a=n("./ConvertWorker"),s=n("./GenericWorker"),l=n("../base64"),c=n("../support"),d=n("../external"),u=null;if(c.nodestream)try{u=n("../nodejs/NodejsStreamOutputAdapter")}catch{}function m(g,h){return new d.Promise(function(C,S){var v=[],A=g._internalType,x=g._outputType,P=g._mimeType;g.on("data",function(w,F){v.push(w),h&&h(F)}).on("error",function(w){v=[],S(w)}).on("end",function(){try{var w=(function(F,z,D){switch(F){case"blob":return i.newBlob(i.transformTo("arraybuffer",z),D);case"base64":return l.encode(z);default:return i.transformTo(F,z)}})(x,(function(F,z){var D,$=0,J=null,T=0;for(D=0;D<z.length;D++)T+=z[D].length;switch(F){case"string":return z.join("");case"array":return Array.prototype.concat.apply([],z);case"uint8array":for(J=new Uint8Array(T),D=0;D<z.length;D++)J.set(z[D],$),$+=z[D].length;return J;case"nodebuffer":return Buffer.concat(z);default:throw new Error("concat : unsupported type '"+F+"'")}})(A,v),P);C(w)}catch(F){S(F)}v=[]}).resume()})}function p(g,h,C){var S=h;switch(h){case"blob":case"arraybuffer":S="uint8array";break;case"base64":S="string"}try{this._internalType=S,this._outputType=h,this._mimeType=C,i.checkSupport(S),this._worker=g.pipe(new a(S)),g.lock()}catch(v){this._worker=new s("error"),this._worker.error(v)}}p.prototype={accumulate:function(g){return m(this,g)},on:function(g,h){var C=this;return g==="data"?this._worker.on(g,function(S){h.call(C,S.data,S.meta)}):this._worker.on(g,function(){i.delay(h,arguments,C)}),this},resume:function(){return i.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(g){if(i.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new u(this,{objectMode:this._outputType!=="nodebuffer"},g)}},t.exports=p},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(n,t,o){if(o.base64=!0,o.array=!0,o.string=!0,o.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",o.nodebuffer=typeof Buffer<"u",o.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")o.blob=!1;else{var i=new ArrayBuffer(0);try{o.blob=new Blob([i],{type:"application/zip"}).size===0}catch{try{var a=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);a.append(i),o.blob=a.getBlob("application/zip").size===0}catch{o.blob=!1}}}try{o.nodestream=!!n("readable-stream").Readable}catch{o.nodestream=!1}},{"readable-stream":16}],31:[function(n,t,o){for(var i=n("./utils"),a=n("./support"),s=n("./nodejsUtils"),l=n("./stream/GenericWorker"),c=new Array(256),d=0;d<256;d++)c[d]=252<=d?6:248<=d?5:240<=d?4:224<=d?3:192<=d?2:1;c[254]=c[254]=1;function u(){l.call(this,"utf-8 decode"),this.leftOver=null}function m(){l.call(this,"utf-8 encode")}o.utf8encode=function(p){return a.nodebuffer?s.newBufferFrom(p,"utf-8"):(function(g){var h,C,S,v,A,x=g.length,P=0;for(v=0;v<x;v++)(64512&(C=g.charCodeAt(v)))==55296&&v+1<x&&(64512&(S=g.charCodeAt(v+1)))==56320&&(C=65536+(C-55296<<10)+(S-56320),v++),P+=C<128?1:C<2048?2:C<65536?3:4;for(h=a.uint8array?new Uint8Array(P):new Array(P),v=A=0;A<P;v++)(64512&(C=g.charCodeAt(v)))==55296&&v+1<x&&(64512&(S=g.charCodeAt(v+1)))==56320&&(C=65536+(C-55296<<10)+(S-56320),v++),C<128?h[A++]=C:(C<2048?h[A++]=192|C>>>6:(C<65536?h[A++]=224|C>>>12:(h[A++]=240|C>>>18,h[A++]=128|C>>>12&63),h[A++]=128|C>>>6&63),h[A++]=128|63&C);return h})(p)},o.utf8decode=function(p){return a.nodebuffer?i.transformTo("nodebuffer",p).toString("utf-8"):(function(g){var h,C,S,v,A=g.length,x=new Array(2*A);for(h=C=0;h<A;)if((S=g[h++])<128)x[C++]=S;else if(4<(v=c[S]))x[C++]=65533,h+=v-1;else{for(S&=v===2?31:v===3?15:7;1<v&&h<A;)S=S<<6|63&g[h++],v--;1<v?x[C++]=65533:S<65536?x[C++]=S:(S-=65536,x[C++]=55296|S>>10&1023,x[C++]=56320|1023&S)}return x.length!==C&&(x.subarray?x=x.subarray(0,C):x.length=C),i.applyFromCharCode(x)})(p=i.transformTo(a.uint8array?"uint8array":"array",p))},i.inherits(u,l),u.prototype.processChunk=function(p){var g=i.transformTo(a.uint8array?"uint8array":"array",p.data);if(this.leftOver&&this.leftOver.length){if(a.uint8array){var h=g;(g=new Uint8Array(h.length+this.leftOver.length)).set(this.leftOver,0),g.set(h,this.leftOver.length)}else g=this.leftOver.concat(g);this.leftOver=null}var C=(function(v,A){var x;for((A=A||v.length)>v.length&&(A=v.length),x=A-1;0<=x&&(192&v[x])==128;)x--;return x<0||x===0?A:x+c[v[x]]>A?x:A})(g),S=g;C!==g.length&&(a.uint8array?(S=g.subarray(0,C),this.leftOver=g.subarray(C,g.length)):(S=g.slice(0,C),this.leftOver=g.slice(C,g.length))),this.push({data:o.utf8decode(S),meta:p.meta})},u.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:o.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},o.Utf8DecodeWorker=u,i.inherits(m,l),m.prototype.processChunk=function(p){this.push({data:o.utf8encode(p.data),meta:p.meta})},o.Utf8EncodeWorker=m},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(n,t,o){var i=n("./support"),a=n("./base64"),s=n("./nodejsUtils"),l=n("./external");function c(h){return h}function d(h,C){for(var S=0;S<h.length;++S)C[S]=255&h.charCodeAt(S);return C}n("setimmediate"),o.newBlob=function(h,C){o.checkSupport("blob");try{return new Blob([h],{type:C})}catch{try{var S=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return S.append(h),S.getBlob(C)}catch{throw new Error("Bug : can't construct the Blob.")}}};var u={stringifyByChunk:function(h,C,S){var v=[],A=0,x=h.length;if(x<=S)return String.fromCharCode.apply(null,h);for(;A<x;)C==="array"||C==="nodebuffer"?v.push(String.fromCharCode.apply(null,h.slice(A,Math.min(A+S,x)))):v.push(String.fromCharCode.apply(null,h.subarray(A,Math.min(A+S,x)))),A+=S;return v.join("")},stringifyByChar:function(h){for(var C="",S=0;S<h.length;S++)C+=String.fromCharCode(h[S]);return C},applyCanBeUsed:{uint8array:(function(){try{return i.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return i.nodebuffer&&String.fromCharCode.apply(null,s.allocBuffer(1)).length===1}catch{return!1}})()}};function m(h){var C=65536,S=o.getTypeOf(h),v=!0;if(S==="uint8array"?v=u.applyCanBeUsed.uint8array:S==="nodebuffer"&&(v=u.applyCanBeUsed.nodebuffer),v)for(;1<C;)try{return u.stringifyByChunk(h,S,C)}catch{C=Math.floor(C/2)}return u.stringifyByChar(h)}function p(h,C){for(var S=0;S<h.length;S++)C[S]=h[S];return C}o.applyFromCharCode=m;var g={};g.string={string:c,array:function(h){return d(h,new Array(h.length))},arraybuffer:function(h){return g.string.uint8array(h).buffer},uint8array:function(h){return d(h,new Uint8Array(h.length))},nodebuffer:function(h){return d(h,s.allocBuffer(h.length))}},g.array={string:m,array:c,arraybuffer:function(h){return new Uint8Array(h).buffer},uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(h)}},g.arraybuffer={string:function(h){return m(new Uint8Array(h))},array:function(h){return p(new Uint8Array(h),new Array(h.byteLength))},arraybuffer:c,uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(new Uint8Array(h))}},g.uint8array={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return h.buffer},uint8array:c,nodebuffer:function(h){return s.newBufferFrom(h)}},g.nodebuffer={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return g.nodebuffer.uint8array(h).buffer},uint8array:function(h){return p(h,new Uint8Array(h.length))},nodebuffer:c},o.transformTo=function(h,C){if(C=C||"",!h)return C;o.checkSupport(h);var S=o.getTypeOf(C);return g[S][h](C)},o.resolve=function(h){for(var C=h.split("/"),S=[],v=0;v<C.length;v++){var A=C[v];A==="."||A===""&&v!==0&&v!==C.length-1||(A===".."?S.pop():S.push(A))}return S.join("/")},o.getTypeOf=function(h){return typeof h=="string"?"string":Object.prototype.toString.call(h)==="[object Array]"?"array":i.nodebuffer&&s.isBuffer(h)?"nodebuffer":i.uint8array&&h instanceof Uint8Array?"uint8array":i.arraybuffer&&h instanceof ArrayBuffer?"arraybuffer":void 0},o.checkSupport=function(h){if(!i[h.toLowerCase()])throw new Error(h+" is not supported by this platform")},o.MAX_VALUE_16BITS=65535,o.MAX_VALUE_32BITS=-1,o.pretty=function(h){var C,S,v="";for(S=0;S<(h||"").length;S++)v+="\\x"+((C=h.charCodeAt(S))<16?"0":"")+C.toString(16).toUpperCase();return v},o.delay=function(h,C,S){setImmediate(function(){h.apply(S||null,C||[])})},o.inherits=function(h,C){function S(){}S.prototype=C.prototype,h.prototype=new S},o.extend=function(){var h,C,S={};for(h=0;h<arguments.length;h++)for(C in arguments[h])Object.prototype.hasOwnProperty.call(arguments[h],C)&&S[C]===void 0&&(S[C]=arguments[h][C]);return S},o.prepareContent=function(h,C,S,v,A){return l.Promise.resolve(C).then(function(x){return i.blob&&(x instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(x))!==-1)&&typeof FileReader<"u"?new l.Promise(function(P,w){var F=new FileReader;F.onload=function(z){P(z.target.result)},F.onerror=function(z){w(z.target.error)},F.readAsArrayBuffer(x)}):x}).then(function(x){var P=o.getTypeOf(x);return P?(P==="arraybuffer"?x=o.transformTo("uint8array",x):P==="string"&&(A?x=a.decode(x):S&&v!==!0&&(x=(function(w){return d(w,i.uint8array?new Uint8Array(w.length):new Array(w.length))})(x))),x):l.Promise.reject(new Error("Can't read the data of '"+h+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(n,t,o){var i=n("./reader/readerFor"),a=n("./utils"),s=n("./signature"),l=n("./zipEntry"),c=n("./support");function d(u){this.files=[],this.loadOptions=u}d.prototype={checkSignature:function(u){if(!this.reader.readAndCheckSignature(u)){this.reader.index-=4;var m=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+a.pretty(m)+", expected "+a.pretty(u)+")")}},isSignature:function(u,m){var p=this.reader.index;this.reader.setIndex(u);var g=this.reader.readString(4)===m;return this.reader.setIndex(p),g},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var u=this.reader.readData(this.zipCommentLength),m=c.uint8array?"uint8array":"array",p=a.transformTo(m,u);this.zipComment=this.loadOptions.decodeFileName(p)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var u,m,p,g=this.zip64EndOfCentralSize-44;0<g;)u=this.reader.readInt(2),m=this.reader.readInt(4),p=this.reader.readData(m),this.zip64ExtensibleData[u]={id:u,length:m,value:p}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var u,m;for(u=0;u<this.files.length;u++)m=this.files[u],this.reader.setIndex(m.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),m.readLocalPart(this.reader),m.handleUTF8(),m.processAttributes()},readCentralDir:function(){var u;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(u=new l({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(u);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var u=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(u<0)throw this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(u);var m=u;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===a.MAX_VALUE_16BITS||this.diskWithCentralDirStart===a.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===a.MAX_VALUE_16BITS||this.centralDirRecords===a.MAX_VALUE_16BITS||this.centralDirSize===a.MAX_VALUE_32BITS||this.centralDirOffset===a.MAX_VALUE_32BITS){if(this.zip64=!0,(u=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(u),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var p=this.centralDirOffset+this.centralDirSize;this.zip64&&(p+=20,p+=12+this.zip64EndOfCentralSize);var g=m-p;if(0<g)this.isSignature(m,s.CENTRAL_FILE_HEADER)||(this.reader.zero=g);else if(g<0)throw new Error("Corrupted zip: missing "+Math.abs(g)+" bytes.")},prepareReader:function(u){this.reader=i(u)},load:function(u){this.prepareReader(u),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=d},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(n,t,o){var i=n("./reader/readerFor"),a=n("./utils"),s=n("./compressedObject"),l=n("./crc32"),c=n("./utf8"),d=n("./compressions"),u=n("./support");function m(p,g){this.options=p,this.loadOptions=g}m.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(p){var g,h;if(p.skip(22),this.fileNameLength=p.readInt(2),h=p.readInt(2),this.fileName=p.readData(this.fileNameLength),p.skip(h),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((g=(function(C){for(var S in d)if(Object.prototype.hasOwnProperty.call(d,S)&&d[S].magic===C)return d[S];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+a.pretty(this.compressionMethod)+" unknown (inner file : "+a.transformTo("string",this.fileName)+")");this.decompressed=new s(this.compressedSize,this.uncompressedSize,this.crc32,g,p.readData(this.compressedSize))},readCentralPart:function(p){this.versionMadeBy=p.readInt(2),p.skip(2),this.bitFlag=p.readInt(2),this.compressionMethod=p.readString(2),this.date=p.readDate(),this.crc32=p.readInt(4),this.compressedSize=p.readInt(4),this.uncompressedSize=p.readInt(4);var g=p.readInt(2);if(this.extraFieldsLength=p.readInt(2),this.fileCommentLength=p.readInt(2),this.diskNumberStart=p.readInt(2),this.internalFileAttributes=p.readInt(2),this.externalFileAttributes=p.readInt(4),this.localHeaderOffset=p.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");p.skip(g),this.readExtraFields(p),this.parseZIP64ExtraField(p),this.fileComment=p.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var p=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),p==0&&(this.dosPermissions=63&this.externalFileAttributes),p==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var p=i(this.extraFields[1].value);this.uncompressedSize===a.MAX_VALUE_32BITS&&(this.uncompressedSize=p.readInt(8)),this.compressedSize===a.MAX_VALUE_32BITS&&(this.compressedSize=p.readInt(8)),this.localHeaderOffset===a.MAX_VALUE_32BITS&&(this.localHeaderOffset=p.readInt(8)),this.diskNumberStart===a.MAX_VALUE_32BITS&&(this.diskNumberStart=p.readInt(4))}},readExtraFields:function(p){var g,h,C,S=p.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});p.index+4<S;)g=p.readInt(2),h=p.readInt(2),C=p.readData(h),this.extraFields[g]={id:g,length:h,value:C};p.setIndex(S)},handleUTF8:function(){var p=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=c.utf8decode(this.fileName),this.fileCommentStr=c.utf8decode(this.fileComment);else{var g=this.findExtraFieldUnicodePath();if(g!==null)this.fileNameStr=g;else{var h=a.transformTo(p,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(h)}var C=this.findExtraFieldUnicodeComment();if(C!==null)this.fileCommentStr=C;else{var S=a.transformTo(p,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(S)}}},findExtraFieldUnicodePath:function(){var p=this.extraFields[28789];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileName)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null},findExtraFieldUnicodeComment:function(){var p=this.extraFields[25461];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileComment)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null}},t.exports=m},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(n,t,o){function i(g,h,C){this.name=g,this.dir=C.dir,this.date=C.date,this.comment=C.comment,this.unixPermissions=C.unixPermissions,this.dosPermissions=C.dosPermissions,this._data=h,this._dataBinary=C.binary,this.options={compression:C.compression,compressionOptions:C.compressionOptions}}var a=n("./stream/StreamHelper"),s=n("./stream/DataWorker"),l=n("./utf8"),c=n("./compressedObject"),d=n("./stream/GenericWorker");i.prototype={internalStream:function(g){var h=null,C="string";try{if(!g)throw new Error("No output type specified.");var S=(C=g.toLowerCase())==="string"||C==="text";C!=="binarystring"&&C!=="text"||(C="string"),h=this._decompressWorker();var v=!this._dataBinary;v&&!S&&(h=h.pipe(new l.Utf8EncodeWorker)),!v&&S&&(h=h.pipe(new l.Utf8DecodeWorker))}catch(A){(h=new d("error")).error(A)}return new a(h,C,"")},async:function(g,h){return this.internalStream(g).accumulate(h)},nodeStream:function(g,h){return this.internalStream(g||"nodebuffer").toNodejsStream(h)},_compressWorker:function(g,h){if(this._data instanceof c&&this._data.compression.magic===g.magic)return this._data.getCompressedWorker();var C=this._decompressWorker();return this._dataBinary||(C=C.pipe(new l.Utf8EncodeWorker)),c.createWorkerFrom(C,g,h)},_decompressWorker:function(){return this._data instanceof c?this._data.getContentWorker():this._data instanceof d?this._data:new s(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],m=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},p=0;p<u.length;p++)i.prototype[u[p]]=m;t.exports=i},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(n,t,o){(function(i){var a,s,l=i.MutationObserver||i.WebKitMutationObserver;if(l){var c=0,d=new l(g),u=i.document.createTextNode("");d.observe(u,{characterData:!0}),a=function(){u.data=c=++c%2}}else if(i.setImmediate||i.MessageChannel===void 0)a="document"in i&&"onreadystatechange"in i.document.createElement("script")?function(){var h=i.document.createElement("script");h.onreadystatechange=function(){g(),h.onreadystatechange=null,h.parentNode.removeChild(h),h=null},i.document.documentElement.appendChild(h)}:function(){setTimeout(g,0)};else{var m=new i.MessageChannel;m.port1.onmessage=g,a=function(){m.port2.postMessage(0)}}var p=[];function g(){var h,C;s=!0;for(var S=p.length;S;){for(C=p,p=[],h=-1;++h<S;)C[h]();S=p.length}s=!1}t.exports=function(h){p.push(h)!==1||s||a()}}).call(this,typeof on<"u"?on:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(n,t,o){var i=n("immediate");function a(){}var s={},l=["REJECTED"],c=["FULFILLED"],d=["PENDING"];function u(S){if(typeof S!="function")throw new TypeError("resolver must be a function");this.state=d,this.queue=[],this.outcome=void 0,S!==a&&h(this,S)}function m(S,v,A){this.promise=S,typeof v=="function"&&(this.onFulfilled=v,this.callFulfilled=this.otherCallFulfilled),typeof A=="function"&&(this.onRejected=A,this.callRejected=this.otherCallRejected)}function p(S,v,A){i(function(){var x;try{x=v(A)}catch(P){return s.reject(S,P)}x===S?s.reject(S,new TypeError("Cannot resolve promise with itself")):s.resolve(S,x)})}function g(S){var v=S&&S.then;if(S&&(typeof S=="object"||typeof S=="function")&&typeof v=="function")return function(){v.apply(S,arguments)}}function h(S,v){var A=!1;function x(F){A||(A=!0,s.reject(S,F))}function P(F){A||(A=!0,s.resolve(S,F))}var w=C(function(){v(P,x)});w.status==="error"&&x(w.value)}function C(S,v){var A={};try{A.value=S(v),A.status="success"}catch(x){A.status="error",A.value=x}return A}(t.exports=u).prototype.finally=function(S){if(typeof S!="function")return this;var v=this.constructor;return this.then(function(A){return v.resolve(S()).then(function(){return A})},function(A){return v.resolve(S()).then(function(){throw A})})},u.prototype.catch=function(S){return this.then(null,S)},u.prototype.then=function(S,v){if(typeof S!="function"&&this.state===c||typeof v!="function"&&this.state===l)return this;var A=new this.constructor(a);return this.state!==d?p(A,this.state===c?S:v,this.outcome):this.queue.push(new m(A,S,v)),A},m.prototype.callFulfilled=function(S){s.resolve(this.promise,S)},m.prototype.otherCallFulfilled=function(S){p(this.promise,this.onFulfilled,S)},m.prototype.callRejected=function(S){s.reject(this.promise,S)},m.prototype.otherCallRejected=function(S){p(this.promise,this.onRejected,S)},s.resolve=function(S,v){var A=C(g,v);if(A.status==="error")return s.reject(S,A.value);var x=A.value;if(x)h(S,x);else{S.state=c,S.outcome=v;for(var P=-1,w=S.queue.length;++P<w;)S.queue[P].callFulfilled(v)}return S},s.reject=function(S,v){S.state=l,S.outcome=v;for(var A=-1,x=S.queue.length;++A<x;)S.queue[A].callRejected(v);return S},u.resolve=function(S){return S instanceof this?S:s.resolve(new this(a),S)},u.reject=function(S){var v=new this(a);return s.reject(v,S)},u.all=function(S){var v=this;if(Object.prototype.toString.call(S)!=="[object Array]")return this.reject(new TypeError("must be an array"));var A=S.length,x=!1;if(!A)return this.resolve([]);for(var P=new Array(A),w=0,F=-1,z=new this(a);++F<A;)D(S[F],F);return z;function D($,J){v.resolve($).then(function(T){P[J]=T,++w!==A||x||(x=!0,s.resolve(z,P))},function(T){x||(x=!0,s.reject(z,T))})}},u.race=function(S){var v=this;if(Object.prototype.toString.call(S)!=="[object Array]")return this.reject(new TypeError("must be an array"));var A=S.length,x=!1;if(!A)return this.resolve([]);for(var P=-1,w=new this(a);++P<A;)F=S[P],v.resolve(F).then(function(z){x||(x=!0,s.resolve(w,z))},function(z){x||(x=!0,s.reject(w,z))});var F;return w}},{immediate:36}],38:[function(n,t,o){var i={};(0,n("./lib/utils/common").assign)(i,n("./lib/deflate"),n("./lib/inflate"),n("./lib/zlib/constants")),t.exports=i},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(n,t,o){var i=n("./zlib/deflate"),a=n("./utils/common"),s=n("./utils/strings"),l=n("./zlib/messages"),c=n("./zlib/zstream"),d=Object.prototype.toString,u=0,m=-1,p=0,g=8;function h(S){if(!(this instanceof h))return new h(S);this.options=a.assign({level:m,method:g,chunkSize:16384,windowBits:15,memLevel:8,strategy:p,to:""},S||{});var v=this.options;v.raw&&0<v.windowBits?v.windowBits=-v.windowBits:v.gzip&&0<v.windowBits&&v.windowBits<16&&(v.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var A=i.deflateInit2(this.strm,v.level,v.method,v.windowBits,v.memLevel,v.strategy);if(A!==u)throw new Error(l[A]);if(v.header&&i.deflateSetHeader(this.strm,v.header),v.dictionary){var x;if(x=typeof v.dictionary=="string"?s.string2buf(v.dictionary):d.call(v.dictionary)==="[object ArrayBuffer]"?new Uint8Array(v.dictionary):v.dictionary,(A=i.deflateSetDictionary(this.strm,x))!==u)throw new Error(l[A]);this._dict_set=!0}}function C(S,v){var A=new h(v);if(A.push(S,!0),A.err)throw A.msg||l[A.err];return A.result}h.prototype.push=function(S,v){var A,x,P=this.strm,w=this.options.chunkSize;if(this.ended)return!1;x=v===~~v?v:v===!0?4:0,typeof S=="string"?P.input=s.string2buf(S):d.call(S)==="[object ArrayBuffer]"?P.input=new Uint8Array(S):P.input=S,P.next_in=0,P.avail_in=P.input.length;do{if(P.avail_out===0&&(P.output=new a.Buf8(w),P.next_out=0,P.avail_out=w),(A=i.deflate(P,x))!==1&&A!==u)return this.onEnd(A),!(this.ended=!0);P.avail_out!==0&&(P.avail_in!==0||x!==4&&x!==2)||(this.options.to==="string"?this.onData(s.buf2binstring(a.shrinkBuf(P.output,P.next_out))):this.onData(a.shrinkBuf(P.output,P.next_out)))}while((0<P.avail_in||P.avail_out===0)&&A!==1);return x===4?(A=i.deflateEnd(this.strm),this.onEnd(A),this.ended=!0,A===u):x!==2||(this.onEnd(u),!(P.avail_out=0))},h.prototype.onData=function(S){this.chunks.push(S)},h.prototype.onEnd=function(S){S===u&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=S,this.msg=this.strm.msg},o.Deflate=h,o.deflate=C,o.deflateRaw=function(S,v){return(v=v||{}).raw=!0,C(S,v)},o.gzip=function(S,v){return(v=v||{}).gzip=!0,C(S,v)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(n,t,o){var i=n("./zlib/inflate"),a=n("./utils/common"),s=n("./utils/strings"),l=n("./zlib/constants"),c=n("./zlib/messages"),d=n("./zlib/zstream"),u=n("./zlib/gzheader"),m=Object.prototype.toString;function p(h){if(!(this instanceof p))return new p(h);this.options=a.assign({chunkSize:16384,windowBits:0,to:""},h||{});var C=this.options;C.raw&&0<=C.windowBits&&C.windowBits<16&&(C.windowBits=-C.windowBits,C.windowBits===0&&(C.windowBits=-15)),!(0<=C.windowBits&&C.windowBits<16)||h&&h.windowBits||(C.windowBits+=32),15<C.windowBits&&C.windowBits<48&&(15&C.windowBits)==0&&(C.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new d,this.strm.avail_out=0;var S=i.inflateInit2(this.strm,C.windowBits);if(S!==l.Z_OK)throw new Error(c[S]);this.header=new u,i.inflateGetHeader(this.strm,this.header)}function g(h,C){var S=new p(C);if(S.push(h,!0),S.err)throw S.msg||c[S.err];return S.result}p.prototype.push=function(h,C){var S,v,A,x,P,w,F=this.strm,z=this.options.chunkSize,D=this.options.dictionary,$=!1;if(this.ended)return!1;v=C===~~C?C:C===!0?l.Z_FINISH:l.Z_NO_FLUSH,typeof h=="string"?F.input=s.binstring2buf(h):m.call(h)==="[object ArrayBuffer]"?F.input=new Uint8Array(h):F.input=h,F.next_in=0,F.avail_in=F.input.length;do{if(F.avail_out===0&&(F.output=new a.Buf8(z),F.next_out=0,F.avail_out=z),(S=i.inflate(F,l.Z_NO_FLUSH))===l.Z_NEED_DICT&&D&&(w=typeof D=="string"?s.string2buf(D):m.call(D)==="[object ArrayBuffer]"?new Uint8Array(D):D,S=i.inflateSetDictionary(this.strm,w)),S===l.Z_BUF_ERROR&&$===!0&&(S=l.Z_OK,$=!1),S!==l.Z_STREAM_END&&S!==l.Z_OK)return this.onEnd(S),!(this.ended=!0);F.next_out&&(F.avail_out!==0&&S!==l.Z_STREAM_END&&(F.avail_in!==0||v!==l.Z_FINISH&&v!==l.Z_SYNC_FLUSH)||(this.options.to==="string"?(A=s.utf8border(F.output,F.next_out),x=F.next_out-A,P=s.buf2string(F.output,A),F.next_out=x,F.avail_out=z-x,x&&a.arraySet(F.output,F.output,A,x,0),this.onData(P)):this.onData(a.shrinkBuf(F.output,F.next_out)))),F.avail_in===0&&F.avail_out===0&&($=!0)}while((0<F.avail_in||F.avail_out===0)&&S!==l.Z_STREAM_END);return S===l.Z_STREAM_END&&(v=l.Z_FINISH),v===l.Z_FINISH?(S=i.inflateEnd(this.strm),this.onEnd(S),this.ended=!0,S===l.Z_OK):v!==l.Z_SYNC_FLUSH||(this.onEnd(l.Z_OK),!(F.avail_out=0))},p.prototype.onData=function(h){this.chunks.push(h)},p.prototype.onEnd=function(h){h===l.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=h,this.msg=this.strm.msg},o.Inflate=p,o.inflate=g,o.inflateRaw=function(h,C){return(C=C||{}).raw=!0,g(h,C)},o.ungzip=g},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(n,t,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";o.assign=function(l){for(var c=Array.prototype.slice.call(arguments,1);c.length;){var d=c.shift();if(d){if(typeof d!="object")throw new TypeError(d+"must be non-object");for(var u in d)d.hasOwnProperty(u)&&(l[u]=d[u])}}return l},o.shrinkBuf=function(l,c){return l.length===c?l:l.subarray?l.subarray(0,c):(l.length=c,l)};var a={arraySet:function(l,c,d,u,m){if(c.subarray&&l.subarray)l.set(c.subarray(d,d+u),m);else for(var p=0;p<u;p++)l[m+p]=c[d+p]},flattenChunks:function(l){var c,d,u,m,p,g;for(c=u=0,d=l.length;c<d;c++)u+=l[c].length;for(g=new Uint8Array(u),c=m=0,d=l.length;c<d;c++)p=l[c],g.set(p,m),m+=p.length;return g}},s={arraySet:function(l,c,d,u,m){for(var p=0;p<u;p++)l[m+p]=c[d+p]},flattenChunks:function(l){return[].concat.apply([],l)}};o.setTyped=function(l){l?(o.Buf8=Uint8Array,o.Buf16=Uint16Array,o.Buf32=Int32Array,o.assign(o,a)):(o.Buf8=Array,o.Buf16=Array,o.Buf32=Array,o.assign(o,s))},o.setTyped(i)},{}],42:[function(n,t,o){var i=n("./common"),a=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch{a=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{s=!1}for(var l=new i.Buf8(256),c=0;c<256;c++)l[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;function d(u,m){if(m<65537&&(u.subarray&&s||!u.subarray&&a))return String.fromCharCode.apply(null,i.shrinkBuf(u,m));for(var p="",g=0;g<m;g++)p+=String.fromCharCode(u[g]);return p}l[254]=l[254]=1,o.string2buf=function(u){var m,p,g,h,C,S=u.length,v=0;for(h=0;h<S;h++)(64512&(p=u.charCodeAt(h)))==55296&&h+1<S&&(64512&(g=u.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),v+=p<128?1:p<2048?2:p<65536?3:4;for(m=new i.Buf8(v),h=C=0;C<v;h++)(64512&(p=u.charCodeAt(h)))==55296&&h+1<S&&(64512&(g=u.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),p<128?m[C++]=p:(p<2048?m[C++]=192|p>>>6:(p<65536?m[C++]=224|p>>>12:(m[C++]=240|p>>>18,m[C++]=128|p>>>12&63),m[C++]=128|p>>>6&63),m[C++]=128|63&p);return m},o.buf2binstring=function(u){return d(u,u.length)},o.binstring2buf=function(u){for(var m=new i.Buf8(u.length),p=0,g=m.length;p<g;p++)m[p]=u.charCodeAt(p);return m},o.buf2string=function(u,m){var p,g,h,C,S=m||u.length,v=new Array(2*S);for(p=g=0;p<S;)if((h=u[p++])<128)v[g++]=h;else if(4<(C=l[h]))v[g++]=65533,p+=C-1;else{for(h&=C===2?31:C===3?15:7;1<C&&p<S;)h=h<<6|63&u[p++],C--;1<C?v[g++]=65533:h<65536?v[g++]=h:(h-=65536,v[g++]=55296|h>>10&1023,v[g++]=56320|1023&h)}return d(v,g)},o.utf8border=function(u,m){var p;for((m=m||u.length)>u.length&&(m=u.length),p=m-1;0<=p&&(192&u[p])==128;)p--;return p<0||p===0?m:p+l[u[p]]>m?p:m}},{"./common":41}],43:[function(n,t,o){t.exports=function(i,a,s,l){for(var c=65535&i|0,d=i>>>16&65535|0,u=0;s!==0;){for(s-=u=2e3<s?2e3:s;d=d+(c=c+a[l++]|0)|0,--u;);c%=65521,d%=65521}return c|d<<16|0}},{}],44:[function(n,t,o){t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(n,t,o){var i=(function(){for(var a,s=[],l=0;l<256;l++){a=l;for(var c=0;c<8;c++)a=1&a?3988292384^a>>>1:a>>>1;s[l]=a}return s})();t.exports=function(a,s,l,c){var d=i,u=c+l;a^=-1;for(var m=c;m<u;m++)a=a>>>8^d[255&(a^s[m])];return-1^a}},{}],46:[function(n,t,o){var i,a=n("../utils/common"),s=n("./trees"),l=n("./adler32"),c=n("./crc32"),d=n("./messages"),u=0,m=4,p=0,g=-2,h=-1,C=4,S=2,v=8,A=9,x=286,P=30,w=19,F=2*x+1,z=15,D=3,$=258,J=$+D+1,T=42,H=113,E=1,j=2,ae=3,V=4;function te(f,O){return f.msg=d[O],O}function K(f){return(f<<1)-(4<f?9:0)}function ue(f){for(var O=f.length;0<=--O;)f[O]=0}function W(f){var O=f.state,N=O.pending;N>f.avail_out&&(N=f.avail_out),N!==0&&(a.arraySet(f.output,O.pending_buf,O.pending_out,N,f.next_out),f.next_out+=N,O.pending_out+=N,f.total_out+=N,f.avail_out-=N,O.pending-=N,O.pending===0&&(O.pending_out=0))}function k(f,O){s._tr_flush_block(f,0<=f.block_start?f.block_start:-1,f.strstart-f.block_start,O),f.block_start=f.strstart,W(f.strm)}function fe(f,O){f.pending_buf[f.pending++]=O}function oe(f,O){f.pending_buf[f.pending++]=O>>>8&255,f.pending_buf[f.pending++]=255&O}function re(f,O){var N,b,_=f.max_chain_length,I=f.strstart,U=f.prev_length,M=f.nice_match,L=f.strstart>f.w_size-J?f.strstart-(f.w_size-J):0,B=f.window,q=f.w_mask,Y=f.prev,ee=f.strstart+$,he=B[I+U-1],ce=B[I+U];f.prev_length>=f.good_match&&(_>>=2),M>f.lookahead&&(M=f.lookahead);do if(B[(N=O)+U]===ce&&B[N+U-1]===he&&B[N]===B[I]&&B[++N]===B[I+1]){I+=2,N++;do;while(B[++I]===B[++N]&&B[++I]===B[++N]&&B[++I]===B[++N]&&B[++I]===B[++N]&&B[++I]===B[++N]&&B[++I]===B[++N]&&B[++I]===B[++N]&&B[++I]===B[++N]&&I<ee);if(b=$-(ee-I),I=ee-$,U<b){if(f.match_start=O,M<=(U=b))break;he=B[I+U-1],ce=B[I+U]}}while((O=Y[O&q])>L&&--_!=0);return U<=f.lookahead?U:f.lookahead}function ve(f){var O,N,b,_,I,U,M,L,B,q,Y=f.w_size;do{if(_=f.window_size-f.lookahead-f.strstart,f.strstart>=Y+(Y-J)){for(a.arraySet(f.window,f.window,Y,Y,0),f.match_start-=Y,f.strstart-=Y,f.block_start-=Y,O=N=f.hash_size;b=f.head[--O],f.head[O]=Y<=b?b-Y:0,--N;);for(O=N=Y;b=f.prev[--O],f.prev[O]=Y<=b?b-Y:0,--N;);_+=Y}if(f.strm.avail_in===0)break;if(U=f.strm,M=f.window,L=f.strstart+f.lookahead,B=_,q=void 0,q=U.avail_in,B<q&&(q=B),N=q===0?0:(U.avail_in-=q,a.arraySet(M,U.input,U.next_in,q,L),U.state.wrap===1?U.adler=l(U.adler,M,q,L):U.state.wrap===2&&(U.adler=c(U.adler,M,q,L)),U.next_in+=q,U.total_in+=q,q),f.lookahead+=N,f.lookahead+f.insert>=D)for(I=f.strstart-f.insert,f.ins_h=f.window[I],f.ins_h=(f.ins_h<<f.hash_shift^f.window[I+1])&f.hash_mask;f.insert&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[I+D-1])&f.hash_mask,f.prev[I&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=I,I++,f.insert--,!(f.lookahead+f.insert<D)););}while(f.lookahead<J&&f.strm.avail_in!==0)}function G(f,O){for(var N,b;;){if(f.lookahead<J){if(ve(f),f.lookahead<J&&O===u)return E;if(f.lookahead===0)break}if(N=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,N=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),N!==0&&f.strstart-N<=f.w_size-J&&(f.match_length=re(f,N)),f.match_length>=D)if(b=s._tr_tally(f,f.strstart-f.match_start,f.match_length-D),f.lookahead-=f.match_length,f.match_length<=f.max_lazy_match&&f.lookahead>=D){for(f.match_length--;f.strstart++,f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,N=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart,--f.match_length!=0;);f.strstart++}else f.strstart+=f.match_length,f.match_length=0,f.ins_h=f.window[f.strstart],f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+1])&f.hash_mask;else b=s._tr_tally(f,0,f.window[f.strstart]),f.lookahead--,f.strstart++;if(b&&(k(f,!1),f.strm.avail_out===0))return E}return f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(k(f,!0),f.strm.avail_out===0?ae:V):f.last_lit&&(k(f,!1),f.strm.avail_out===0)?E:j}function Q(f,O){for(var N,b,_;;){if(f.lookahead<J){if(ve(f),f.lookahead<J&&O===u)return E;if(f.lookahead===0)break}if(N=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,N=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),f.prev_length=f.match_length,f.prev_match=f.match_start,f.match_length=D-1,N!==0&&f.prev_length<f.max_lazy_match&&f.strstart-N<=f.w_size-J&&(f.match_length=re(f,N),f.match_length<=5&&(f.strategy===1||f.match_length===D&&4096<f.strstart-f.match_start)&&(f.match_length=D-1)),f.prev_length>=D&&f.match_length<=f.prev_length){for(_=f.strstart+f.lookahead-D,b=s._tr_tally(f,f.strstart-1-f.prev_match,f.prev_length-D),f.lookahead-=f.prev_length-1,f.prev_length-=2;++f.strstart<=_&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,N=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),--f.prev_length!=0;);if(f.match_available=0,f.match_length=D-1,f.strstart++,b&&(k(f,!1),f.strm.avail_out===0))return E}else if(f.match_available){if((b=s._tr_tally(f,0,f.window[f.strstart-1]))&&k(f,!1),f.strstart++,f.lookahead--,f.strm.avail_out===0)return E}else f.match_available=1,f.strstart++,f.lookahead--}return f.match_available&&(b=s._tr_tally(f,0,f.window[f.strstart-1]),f.match_available=0),f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(k(f,!0),f.strm.avail_out===0?ae:V):f.last_lit&&(k(f,!1),f.strm.avail_out===0)?E:j}function X(f,O,N,b,_){this.good_length=f,this.max_lazy=O,this.nice_length=N,this.max_chain=b,this.func=_}function ie(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new a.Buf16(2*F),this.dyn_dtree=new a.Buf16(2*(2*P+1)),this.bl_tree=new a.Buf16(2*(2*w+1)),ue(this.dyn_ltree),ue(this.dyn_dtree),ue(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new a.Buf16(z+1),this.heap=new a.Buf16(2*x+1),ue(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new a.Buf16(2*x+1),ue(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function pe(f){var O;return f&&f.state?(f.total_in=f.total_out=0,f.data_type=S,(O=f.state).pending=0,O.pending_out=0,O.wrap<0&&(O.wrap=-O.wrap),O.status=O.wrap?T:H,f.adler=O.wrap===2?0:1,O.last_flush=u,s._tr_init(O),p):te(f,g)}function R(f){var O=pe(f);return O===p&&(function(N){N.window_size=2*N.w_size,ue(N.head),N.max_lazy_match=i[N.level].max_lazy,N.good_match=i[N.level].good_length,N.nice_match=i[N.level].nice_length,N.max_chain_length=i[N.level].max_chain,N.strstart=0,N.block_start=0,N.lookahead=0,N.insert=0,N.match_length=N.prev_length=D-1,N.match_available=0,N.ins_h=0})(f.state),O}function y(f,O,N,b,_,I){if(!f)return g;var U=1;if(O===h&&(O=6),b<0?(U=0,b=-b):15<b&&(U=2,b-=16),_<1||A<_||N!==v||b<8||15<b||O<0||9<O||I<0||C<I)return te(f,g);b===8&&(b=9);var M=new ie;return(f.state=M).strm=f,M.wrap=U,M.gzhead=null,M.w_bits=b,M.w_size=1<<M.w_bits,M.w_mask=M.w_size-1,M.hash_bits=_+7,M.hash_size=1<<M.hash_bits,M.hash_mask=M.hash_size-1,M.hash_shift=~~((M.hash_bits+D-1)/D),M.window=new a.Buf8(2*M.w_size),M.head=new a.Buf16(M.hash_size),M.prev=new a.Buf16(M.w_size),M.lit_bufsize=1<<_+6,M.pending_buf_size=4*M.lit_bufsize,M.pending_buf=new a.Buf8(M.pending_buf_size),M.d_buf=1*M.lit_bufsize,M.l_buf=3*M.lit_bufsize,M.level=O,M.strategy=I,M.method=N,R(f)}i=[new X(0,0,0,0,function(f,O){var N=65535;for(N>f.pending_buf_size-5&&(N=f.pending_buf_size-5);;){if(f.lookahead<=1){if(ve(f),f.lookahead===0&&O===u)return E;if(f.lookahead===0)break}f.strstart+=f.lookahead,f.lookahead=0;var b=f.block_start+N;if((f.strstart===0||f.strstart>=b)&&(f.lookahead=f.strstart-b,f.strstart=b,k(f,!1),f.strm.avail_out===0)||f.strstart-f.block_start>=f.w_size-J&&(k(f,!1),f.strm.avail_out===0))return E}return f.insert=0,O===m?(k(f,!0),f.strm.avail_out===0?ae:V):(f.strstart>f.block_start&&(k(f,!1),f.strm.avail_out),E)}),new X(4,4,8,4,G),new X(4,5,16,8,G),new X(4,6,32,32,G),new X(4,4,16,16,Q),new X(8,16,32,32,Q),new X(8,16,128,128,Q),new X(8,32,128,256,Q),new X(32,128,258,1024,Q),new X(32,258,258,4096,Q)],o.deflateInit=function(f,O){return y(f,O,v,15,8,0)},o.deflateInit2=y,o.deflateReset=R,o.deflateResetKeep=pe,o.deflateSetHeader=function(f,O){return f&&f.state?f.state.wrap!==2?g:(f.state.gzhead=O,p):g},o.deflate=function(f,O){var N,b,_,I;if(!f||!f.state||5<O||O<0)return f?te(f,g):g;if(b=f.state,!f.output||!f.input&&f.avail_in!==0||b.status===666&&O!==m)return te(f,f.avail_out===0?-5:g);if(b.strm=f,N=b.last_flush,b.last_flush=O,b.status===T)if(b.wrap===2)f.adler=0,fe(b,31),fe(b,139),fe(b,8),b.gzhead?(fe(b,(b.gzhead.text?1:0)+(b.gzhead.hcrc?2:0)+(b.gzhead.extra?4:0)+(b.gzhead.name?8:0)+(b.gzhead.comment?16:0)),fe(b,255&b.gzhead.time),fe(b,b.gzhead.time>>8&255),fe(b,b.gzhead.time>>16&255),fe(b,b.gzhead.time>>24&255),fe(b,b.level===9?2:2<=b.strategy||b.level<2?4:0),fe(b,255&b.gzhead.os),b.gzhead.extra&&b.gzhead.extra.length&&(fe(b,255&b.gzhead.extra.length),fe(b,b.gzhead.extra.length>>8&255)),b.gzhead.hcrc&&(f.adler=c(f.adler,b.pending_buf,b.pending,0)),b.gzindex=0,b.status=69):(fe(b,0),fe(b,0),fe(b,0),fe(b,0),fe(b,0),fe(b,b.level===9?2:2<=b.strategy||b.level<2?4:0),fe(b,3),b.status=H);else{var U=v+(b.w_bits-8<<4)<<8;U|=(2<=b.strategy||b.level<2?0:b.level<6?1:b.level===6?2:3)<<6,b.strstart!==0&&(U|=32),U+=31-U%31,b.status=H,oe(b,U),b.strstart!==0&&(oe(b,f.adler>>>16),oe(b,65535&f.adler)),f.adler=1}if(b.status===69)if(b.gzhead.extra){for(_=b.pending;b.gzindex<(65535&b.gzhead.extra.length)&&(b.pending!==b.pending_buf_size||(b.gzhead.hcrc&&b.pending>_&&(f.adler=c(f.adler,b.pending_buf,b.pending-_,_)),W(f),_=b.pending,b.pending!==b.pending_buf_size));)fe(b,255&b.gzhead.extra[b.gzindex]),b.gzindex++;b.gzhead.hcrc&&b.pending>_&&(f.adler=c(f.adler,b.pending_buf,b.pending-_,_)),b.gzindex===b.gzhead.extra.length&&(b.gzindex=0,b.status=73)}else b.status=73;if(b.status===73)if(b.gzhead.name){_=b.pending;do{if(b.pending===b.pending_buf_size&&(b.gzhead.hcrc&&b.pending>_&&(f.adler=c(f.adler,b.pending_buf,b.pending-_,_)),W(f),_=b.pending,b.pending===b.pending_buf_size)){I=1;break}I=b.gzindex<b.gzhead.name.length?255&b.gzhead.name.charCodeAt(b.gzindex++):0,fe(b,I)}while(I!==0);b.gzhead.hcrc&&b.pending>_&&(f.adler=c(f.adler,b.pending_buf,b.pending-_,_)),I===0&&(b.gzindex=0,b.status=91)}else b.status=91;if(b.status===91)if(b.gzhead.comment){_=b.pending;do{if(b.pending===b.pending_buf_size&&(b.gzhead.hcrc&&b.pending>_&&(f.adler=c(f.adler,b.pending_buf,b.pending-_,_)),W(f),_=b.pending,b.pending===b.pending_buf_size)){I=1;break}I=b.gzindex<b.gzhead.comment.length?255&b.gzhead.comment.charCodeAt(b.gzindex++):0,fe(b,I)}while(I!==0);b.gzhead.hcrc&&b.pending>_&&(f.adler=c(f.adler,b.pending_buf,b.pending-_,_)),I===0&&(b.status=103)}else b.status=103;if(b.status===103&&(b.gzhead.hcrc?(b.pending+2>b.pending_buf_size&&W(f),b.pending+2<=b.pending_buf_size&&(fe(b,255&f.adler),fe(b,f.adler>>8&255),f.adler=0,b.status=H)):b.status=H),b.pending!==0){if(W(f),f.avail_out===0)return b.last_flush=-1,p}else if(f.avail_in===0&&K(O)<=K(N)&&O!==m)return te(f,-5);if(b.status===666&&f.avail_in!==0)return te(f,-5);if(f.avail_in!==0||b.lookahead!==0||O!==u&&b.status!==666){var M=b.strategy===2?(function(L,B){for(var q;;){if(L.lookahead===0&&(ve(L),L.lookahead===0)){if(B===u)return E;break}if(L.match_length=0,q=s._tr_tally(L,0,L.window[L.strstart]),L.lookahead--,L.strstart++,q&&(k(L,!1),L.strm.avail_out===0))return E}return L.insert=0,B===m?(k(L,!0),L.strm.avail_out===0?ae:V):L.last_lit&&(k(L,!1),L.strm.avail_out===0)?E:j})(b,O):b.strategy===3?(function(L,B){for(var q,Y,ee,he,ce=L.window;;){if(L.lookahead<=$){if(ve(L),L.lookahead<=$&&B===u)return E;if(L.lookahead===0)break}if(L.match_length=0,L.lookahead>=D&&0<L.strstart&&(Y=ce[ee=L.strstart-1])===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]){he=L.strstart+$;do;while(Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&Y===ce[++ee]&&ee<he);L.match_length=$-(he-ee),L.match_length>L.lookahead&&(L.match_length=L.lookahead)}if(L.match_length>=D?(q=s._tr_tally(L,1,L.match_length-D),L.lookahead-=L.match_length,L.strstart+=L.match_length,L.match_length=0):(q=s._tr_tally(L,0,L.window[L.strstart]),L.lookahead--,L.strstart++),q&&(k(L,!1),L.strm.avail_out===0))return E}return L.insert=0,B===m?(k(L,!0),L.strm.avail_out===0?ae:V):L.last_lit&&(k(L,!1),L.strm.avail_out===0)?E:j})(b,O):i[b.level].func(b,O);if(M!==ae&&M!==V||(b.status=666),M===E||M===ae)return f.avail_out===0&&(b.last_flush=-1),p;if(M===j&&(O===1?s._tr_align(b):O!==5&&(s._tr_stored_block(b,0,0,!1),O===3&&(ue(b.head),b.lookahead===0&&(b.strstart=0,b.block_start=0,b.insert=0))),W(f),f.avail_out===0))return b.last_flush=-1,p}return O!==m?p:b.wrap<=0?1:(b.wrap===2?(fe(b,255&f.adler),fe(b,f.adler>>8&255),fe(b,f.adler>>16&255),fe(b,f.adler>>24&255),fe(b,255&f.total_in),fe(b,f.total_in>>8&255),fe(b,f.total_in>>16&255),fe(b,f.total_in>>24&255)):(oe(b,f.adler>>>16),oe(b,65535&f.adler)),W(f),0<b.wrap&&(b.wrap=-b.wrap),b.pending!==0?p:1)},o.deflateEnd=function(f){var O;return f&&f.state?(O=f.state.status)!==T&&O!==69&&O!==73&&O!==91&&O!==103&&O!==H&&O!==666?te(f,g):(f.state=null,O===H?te(f,-3):p):g},o.deflateSetDictionary=function(f,O){var N,b,_,I,U,M,L,B,q=O.length;if(!f||!f.state||(I=(N=f.state).wrap)===2||I===1&&N.status!==T||N.lookahead)return g;for(I===1&&(f.adler=l(f.adler,O,q,0)),N.wrap=0,q>=N.w_size&&(I===0&&(ue(N.head),N.strstart=0,N.block_start=0,N.insert=0),B=new a.Buf8(N.w_size),a.arraySet(B,O,q-N.w_size,N.w_size,0),O=B,q=N.w_size),U=f.avail_in,M=f.next_in,L=f.input,f.avail_in=q,f.next_in=0,f.input=O,ve(N);N.lookahead>=D;){for(b=N.strstart,_=N.lookahead-(D-1);N.ins_h=(N.ins_h<<N.hash_shift^N.window[b+D-1])&N.hash_mask,N.prev[b&N.w_mask]=N.head[N.ins_h],N.head[N.ins_h]=b,b++,--_;);N.strstart=b,N.lookahead=D-1,ve(N)}return N.strstart+=N.lookahead,N.block_start=N.strstart,N.insert=N.lookahead,N.lookahead=0,N.match_length=N.prev_length=D-1,N.match_available=0,f.next_in=M,f.input=L,f.avail_in=U,N.wrap=I,p},o.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(n,t,o){t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(n,t,o){t.exports=function(i,a){var s,l,c,d,u,m,p,g,h,C,S,v,A,x,P,w,F,z,D,$,J,T,H,E,j;s=i.state,l=i.next_in,E=i.input,c=l+(i.avail_in-5),d=i.next_out,j=i.output,u=d-(a-i.avail_out),m=d+(i.avail_out-257),p=s.dmax,g=s.wsize,h=s.whave,C=s.wnext,S=s.window,v=s.hold,A=s.bits,x=s.lencode,P=s.distcode,w=(1<<s.lenbits)-1,F=(1<<s.distbits)-1;e:do{A<15&&(v+=E[l++]<<A,A+=8,v+=E[l++]<<A,A+=8),z=x[v&w];r:for(;;){if(v>>>=D=z>>>24,A-=D,(D=z>>>16&255)===0)j[d++]=65535&z;else{if(!(16&D)){if((64&D)==0){z=x[(65535&z)+(v&(1<<D)-1)];continue r}if(32&D){s.mode=12;break e}i.msg="invalid literal/length code",s.mode=30;break e}$=65535&z,(D&=15)&&(A<D&&(v+=E[l++]<<A,A+=8),$+=v&(1<<D)-1,v>>>=D,A-=D),A<15&&(v+=E[l++]<<A,A+=8,v+=E[l++]<<A,A+=8),z=P[v&F];n:for(;;){if(v>>>=D=z>>>24,A-=D,!(16&(D=z>>>16&255))){if((64&D)==0){z=P[(65535&z)+(v&(1<<D)-1)];continue n}i.msg="invalid distance code",s.mode=30;break e}if(J=65535&z,A<(D&=15)&&(v+=E[l++]<<A,(A+=8)<D&&(v+=E[l++]<<A,A+=8)),p<(J+=v&(1<<D)-1)){i.msg="invalid distance too far back",s.mode=30;break e}if(v>>>=D,A-=D,(D=d-u)<J){if(h<(D=J-D)&&s.sane){i.msg="invalid distance too far back",s.mode=30;break e}if(H=S,(T=0)===C){if(T+=g-D,D<$){for($-=D;j[d++]=S[T++],--D;);T=d-J,H=j}}else if(C<D){if(T+=g+C-D,(D-=C)<$){for($-=D;j[d++]=S[T++],--D;);if(T=0,C<$){for($-=D=C;j[d++]=S[T++],--D;);T=d-J,H=j}}}else if(T+=C-D,D<$){for($-=D;j[d++]=S[T++],--D;);T=d-J,H=j}for(;2<$;)j[d++]=H[T++],j[d++]=H[T++],j[d++]=H[T++],$-=3;$&&(j[d++]=H[T++],1<$&&(j[d++]=H[T++]))}else{for(T=d-J;j[d++]=j[T++],j[d++]=j[T++],j[d++]=j[T++],2<($-=3););$&&(j[d++]=j[T++],1<$&&(j[d++]=j[T++]))}break}}break}}while(l<c&&d<m);l-=$=A>>3,v&=(1<<(A-=$<<3))-1,i.next_in=l,i.next_out=d,i.avail_in=l<c?c-l+5:5-(l-c),i.avail_out=d<m?m-d+257:257-(d-m),s.hold=v,s.bits=A}},{}],49:[function(n,t,o){var i=n("../utils/common"),a=n("./adler32"),s=n("./crc32"),l=n("./inffast"),c=n("./inftrees"),d=1,u=2,m=0,p=-2,g=1,h=852,C=592;function S(T){return(T>>>24&255)+(T>>>8&65280)+((65280&T)<<8)+((255&T)<<24)}function v(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new i.Buf16(320),this.work=new i.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function A(T){var H;return T&&T.state?(H=T.state,T.total_in=T.total_out=H.total=0,T.msg="",H.wrap&&(T.adler=1&H.wrap),H.mode=g,H.last=0,H.havedict=0,H.dmax=32768,H.head=null,H.hold=0,H.bits=0,H.lencode=H.lendyn=new i.Buf32(h),H.distcode=H.distdyn=new i.Buf32(C),H.sane=1,H.back=-1,m):p}function x(T){var H;return T&&T.state?((H=T.state).wsize=0,H.whave=0,H.wnext=0,A(T)):p}function P(T,H){var E,j;return T&&T.state?(j=T.state,H<0?(E=0,H=-H):(E=1+(H>>4),H<48&&(H&=15)),H&&(H<8||15<H)?p:(j.window!==null&&j.wbits!==H&&(j.window=null),j.wrap=E,j.wbits=H,x(T))):p}function w(T,H){var E,j;return T?(j=new v,(T.state=j).window=null,(E=P(T,H))!==m&&(T.state=null),E):p}var F,z,D=!0;function $(T){if(D){var H;for(F=new i.Buf32(512),z=new i.Buf32(32),H=0;H<144;)T.lens[H++]=8;for(;H<256;)T.lens[H++]=9;for(;H<280;)T.lens[H++]=7;for(;H<288;)T.lens[H++]=8;for(c(d,T.lens,0,288,F,0,T.work,{bits:9}),H=0;H<32;)T.lens[H++]=5;c(u,T.lens,0,32,z,0,T.work,{bits:5}),D=!1}T.lencode=F,T.lenbits=9,T.distcode=z,T.distbits=5}function J(T,H,E,j){var ae,V=T.state;return V.window===null&&(V.wsize=1<<V.wbits,V.wnext=0,V.whave=0,V.window=new i.Buf8(V.wsize)),j>=V.wsize?(i.arraySet(V.window,H,E-V.wsize,V.wsize,0),V.wnext=0,V.whave=V.wsize):(j<(ae=V.wsize-V.wnext)&&(ae=j),i.arraySet(V.window,H,E-j,ae,V.wnext),(j-=ae)?(i.arraySet(V.window,H,E-j,j,0),V.wnext=j,V.whave=V.wsize):(V.wnext+=ae,V.wnext===V.wsize&&(V.wnext=0),V.whave<V.wsize&&(V.whave+=ae))),0}o.inflateReset=x,o.inflateReset2=P,o.inflateResetKeep=A,o.inflateInit=function(T){return w(T,15)},o.inflateInit2=w,o.inflate=function(T,H){var E,j,ae,V,te,K,ue,W,k,fe,oe,re,ve,G,Q,X,ie,pe,R,y,f,O,N,b,_=0,I=new i.Buf8(4),U=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!T||!T.state||!T.output||!T.input&&T.avail_in!==0)return p;(E=T.state).mode===12&&(E.mode=13),te=T.next_out,ae=T.output,ue=T.avail_out,V=T.next_in,j=T.input,K=T.avail_in,W=E.hold,k=E.bits,fe=K,oe=ue,O=m;e:for(;;)switch(E.mode){case g:if(E.wrap===0){E.mode=13;break}for(;k<16;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if(2&E.wrap&&W===35615){I[E.check=0]=255&W,I[1]=W>>>8&255,E.check=s(E.check,I,2,0),k=W=0,E.mode=2;break}if(E.flags=0,E.head&&(E.head.done=!1),!(1&E.wrap)||(((255&W)<<8)+(W>>8))%31){T.msg="incorrect header check",E.mode=30;break}if((15&W)!=8){T.msg="unknown compression method",E.mode=30;break}if(k-=4,f=8+(15&(W>>>=4)),E.wbits===0)E.wbits=f;else if(f>E.wbits){T.msg="invalid window size",E.mode=30;break}E.dmax=1<<f,T.adler=E.check=1,E.mode=512&W?10:12,k=W=0;break;case 2:for(;k<16;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if(E.flags=W,(255&E.flags)!=8){T.msg="unknown compression method",E.mode=30;break}if(57344&E.flags){T.msg="unknown header flags set",E.mode=30;break}E.head&&(E.head.text=W>>8&1),512&E.flags&&(I[0]=255&W,I[1]=W>>>8&255,E.check=s(E.check,I,2,0)),k=W=0,E.mode=3;case 3:for(;k<32;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}E.head&&(E.head.time=W),512&E.flags&&(I[0]=255&W,I[1]=W>>>8&255,I[2]=W>>>16&255,I[3]=W>>>24&255,E.check=s(E.check,I,4,0)),k=W=0,E.mode=4;case 4:for(;k<16;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}E.head&&(E.head.xflags=255&W,E.head.os=W>>8),512&E.flags&&(I[0]=255&W,I[1]=W>>>8&255,E.check=s(E.check,I,2,0)),k=W=0,E.mode=5;case 5:if(1024&E.flags){for(;k<16;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}E.length=W,E.head&&(E.head.extra_len=W),512&E.flags&&(I[0]=255&W,I[1]=W>>>8&255,E.check=s(E.check,I,2,0)),k=W=0}else E.head&&(E.head.extra=null);E.mode=6;case 6:if(1024&E.flags&&(K<(re=E.length)&&(re=K),re&&(E.head&&(f=E.head.extra_len-E.length,E.head.extra||(E.head.extra=new Array(E.head.extra_len)),i.arraySet(E.head.extra,j,V,re,f)),512&E.flags&&(E.check=s(E.check,j,re,V)),K-=re,V+=re,E.length-=re),E.length))break e;E.length=0,E.mode=7;case 7:if(2048&E.flags){if(K===0)break e;for(re=0;f=j[V+re++],E.head&&f&&E.length<65536&&(E.head.name+=String.fromCharCode(f)),f&&re<K;);if(512&E.flags&&(E.check=s(E.check,j,re,V)),K-=re,V+=re,f)break e}else E.head&&(E.head.name=null);E.length=0,E.mode=8;case 8:if(4096&E.flags){if(K===0)break e;for(re=0;f=j[V+re++],E.head&&f&&E.length<65536&&(E.head.comment+=String.fromCharCode(f)),f&&re<K;);if(512&E.flags&&(E.check=s(E.check,j,re,V)),K-=re,V+=re,f)break e}else E.head&&(E.head.comment=null);E.mode=9;case 9:if(512&E.flags){for(;k<16;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if(W!==(65535&E.check)){T.msg="header crc mismatch",E.mode=30;break}k=W=0}E.head&&(E.head.hcrc=E.flags>>9&1,E.head.done=!0),T.adler=E.check=0,E.mode=12;break;case 10:for(;k<32;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}T.adler=E.check=S(W),k=W=0,E.mode=11;case 11:if(E.havedict===0)return T.next_out=te,T.avail_out=ue,T.next_in=V,T.avail_in=K,E.hold=W,E.bits=k,2;T.adler=E.check=1,E.mode=12;case 12:if(H===5||H===6)break e;case 13:if(E.last){W>>>=7&k,k-=7&k,E.mode=27;break}for(;k<3;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}switch(E.last=1&W,k-=1,3&(W>>>=1)){case 0:E.mode=14;break;case 1:if($(E),E.mode=20,H!==6)break;W>>>=2,k-=2;break e;case 2:E.mode=17;break;case 3:T.msg="invalid block type",E.mode=30}W>>>=2,k-=2;break;case 14:for(W>>>=7&k,k-=7&k;k<32;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if((65535&W)!=(W>>>16^65535)){T.msg="invalid stored block lengths",E.mode=30;break}if(E.length=65535&W,k=W=0,E.mode=15,H===6)break e;case 15:E.mode=16;case 16:if(re=E.length){if(K<re&&(re=K),ue<re&&(re=ue),re===0)break e;i.arraySet(ae,j,V,re,te),K-=re,V+=re,ue-=re,te+=re,E.length-=re;break}E.mode=12;break;case 17:for(;k<14;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if(E.nlen=257+(31&W),W>>>=5,k-=5,E.ndist=1+(31&W),W>>>=5,k-=5,E.ncode=4+(15&W),W>>>=4,k-=4,286<E.nlen||30<E.ndist){T.msg="too many length or distance symbols",E.mode=30;break}E.have=0,E.mode=18;case 18:for(;E.have<E.ncode;){for(;k<3;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}E.lens[U[E.have++]]=7&W,W>>>=3,k-=3}for(;E.have<19;)E.lens[U[E.have++]]=0;if(E.lencode=E.lendyn,E.lenbits=7,N={bits:E.lenbits},O=c(0,E.lens,0,19,E.lencode,0,E.work,N),E.lenbits=N.bits,O){T.msg="invalid code lengths set",E.mode=30;break}E.have=0,E.mode=19;case 19:for(;E.have<E.nlen+E.ndist;){for(;X=(_=E.lencode[W&(1<<E.lenbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=k);){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if(ie<16)W>>>=Q,k-=Q,E.lens[E.have++]=ie;else{if(ie===16){for(b=Q+2;k<b;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if(W>>>=Q,k-=Q,E.have===0){T.msg="invalid bit length repeat",E.mode=30;break}f=E.lens[E.have-1],re=3+(3&W),W>>>=2,k-=2}else if(ie===17){for(b=Q+3;k<b;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}k-=Q,f=0,re=3+(7&(W>>>=Q)),W>>>=3,k-=3}else{for(b=Q+7;k<b;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}k-=Q,f=0,re=11+(127&(W>>>=Q)),W>>>=7,k-=7}if(E.have+re>E.nlen+E.ndist){T.msg="invalid bit length repeat",E.mode=30;break}for(;re--;)E.lens[E.have++]=f}}if(E.mode===30)break;if(E.lens[256]===0){T.msg="invalid code -- missing end-of-block",E.mode=30;break}if(E.lenbits=9,N={bits:E.lenbits},O=c(d,E.lens,0,E.nlen,E.lencode,0,E.work,N),E.lenbits=N.bits,O){T.msg="invalid literal/lengths set",E.mode=30;break}if(E.distbits=6,E.distcode=E.distdyn,N={bits:E.distbits},O=c(u,E.lens,E.nlen,E.ndist,E.distcode,0,E.work,N),E.distbits=N.bits,O){T.msg="invalid distances set",E.mode=30;break}if(E.mode=20,H===6)break e;case 20:E.mode=21;case 21:if(6<=K&&258<=ue){T.next_out=te,T.avail_out=ue,T.next_in=V,T.avail_in=K,E.hold=W,E.bits=k,l(T,oe),te=T.next_out,ae=T.output,ue=T.avail_out,V=T.next_in,j=T.input,K=T.avail_in,W=E.hold,k=E.bits,E.mode===12&&(E.back=-1);break}for(E.back=0;X=(_=E.lencode[W&(1<<E.lenbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=k);){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if(X&&(240&X)==0){for(pe=Q,R=X,y=ie;X=(_=E.lencode[y+((W&(1<<pe+R)-1)>>pe)])>>>16&255,ie=65535&_,!(pe+(Q=_>>>24)<=k);){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}W>>>=pe,k-=pe,E.back+=pe}if(W>>>=Q,k-=Q,E.back+=Q,E.length=ie,X===0){E.mode=26;break}if(32&X){E.back=-1,E.mode=12;break}if(64&X){T.msg="invalid literal/length code",E.mode=30;break}E.extra=15&X,E.mode=22;case 22:if(E.extra){for(b=E.extra;k<b;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}E.length+=W&(1<<E.extra)-1,W>>>=E.extra,k-=E.extra,E.back+=E.extra}E.was=E.length,E.mode=23;case 23:for(;X=(_=E.distcode[W&(1<<E.distbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=k);){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if((240&X)==0){for(pe=Q,R=X,y=ie;X=(_=E.distcode[y+((W&(1<<pe+R)-1)>>pe)])>>>16&255,ie=65535&_,!(pe+(Q=_>>>24)<=k);){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}W>>>=pe,k-=pe,E.back+=pe}if(W>>>=Q,k-=Q,E.back+=Q,64&X){T.msg="invalid distance code",E.mode=30;break}E.offset=ie,E.extra=15&X,E.mode=24;case 24:if(E.extra){for(b=E.extra;k<b;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}E.offset+=W&(1<<E.extra)-1,W>>>=E.extra,k-=E.extra,E.back+=E.extra}if(E.offset>E.dmax){T.msg="invalid distance too far back",E.mode=30;break}E.mode=25;case 25:if(ue===0)break e;if(re=oe-ue,E.offset>re){if((re=E.offset-re)>E.whave&&E.sane){T.msg="invalid distance too far back",E.mode=30;break}ve=re>E.wnext?(re-=E.wnext,E.wsize-re):E.wnext-re,re>E.length&&(re=E.length),G=E.window}else G=ae,ve=te-E.offset,re=E.length;for(ue<re&&(re=ue),ue-=re,E.length-=re;ae[te++]=G[ve++],--re;);E.length===0&&(E.mode=21);break;case 26:if(ue===0)break e;ae[te++]=E.length,ue--,E.mode=21;break;case 27:if(E.wrap){for(;k<32;){if(K===0)break e;K--,W|=j[V++]<<k,k+=8}if(oe-=ue,T.total_out+=oe,E.total+=oe,oe&&(T.adler=E.check=E.flags?s(E.check,ae,oe,te-oe):a(E.check,ae,oe,te-oe)),oe=ue,(E.flags?W:S(W))!==E.check){T.msg="incorrect data check",E.mode=30;break}k=W=0}E.mode=28;case 28:if(E.wrap&&E.flags){for(;k<32;){if(K===0)break e;K--,W+=j[V++]<<k,k+=8}if(W!==(4294967295&E.total)){T.msg="incorrect length check",E.mode=30;break}k=W=0}E.mode=29;case 29:O=1;break e;case 30:O=-3;break e;case 31:return-4;case 32:default:return p}return T.next_out=te,T.avail_out=ue,T.next_in=V,T.avail_in=K,E.hold=W,E.bits=k,(E.wsize||oe!==T.avail_out&&E.mode<30&&(E.mode<27||H!==4))&&J(T,T.output,T.next_out,oe-T.avail_out)?(E.mode=31,-4):(fe-=T.avail_in,oe-=T.avail_out,T.total_in+=fe,T.total_out+=oe,E.total+=oe,E.wrap&&oe&&(T.adler=E.check=E.flags?s(E.check,ae,oe,T.next_out-oe):a(E.check,ae,oe,T.next_out-oe)),T.data_type=E.bits+(E.last?64:0)+(E.mode===12?128:0)+(E.mode===20||E.mode===15?256:0),(fe==0&&oe===0||H===4)&&O===m&&(O=-5),O)},o.inflateEnd=function(T){if(!T||!T.state)return p;var H=T.state;return H.window&&(H.window=null),T.state=null,m},o.inflateGetHeader=function(T,H){var E;return T&&T.state?(2&(E=T.state).wrap)==0?p:((E.head=H).done=!1,m):p},o.inflateSetDictionary=function(T,H){var E,j=H.length;return T&&T.state?(E=T.state).wrap!==0&&E.mode!==11?p:E.mode===11&&a(1,H,j,0)!==E.check?-3:J(T,H,j,j)?(E.mode=31,-4):(E.havedict=1,m):p},o.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(n,t,o){var i=n("../utils/common"),a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],s=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],l=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],c=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(d,u,m,p,g,h,C,S){var v,A,x,P,w,F,z,D,$,J=S.bits,T=0,H=0,E=0,j=0,ae=0,V=0,te=0,K=0,ue=0,W=0,k=null,fe=0,oe=new i.Buf16(16),re=new i.Buf16(16),ve=null,G=0;for(T=0;T<=15;T++)oe[T]=0;for(H=0;H<p;H++)oe[u[m+H]]++;for(ae=J,j=15;1<=j&&oe[j]===0;j--);if(j<ae&&(ae=j),j===0)return g[h++]=20971520,g[h++]=20971520,S.bits=1,0;for(E=1;E<j&&oe[E]===0;E++);for(ae<E&&(ae=E),T=K=1;T<=15;T++)if(K<<=1,(K-=oe[T])<0)return-1;if(0<K&&(d===0||j!==1))return-1;for(re[1]=0,T=1;T<15;T++)re[T+1]=re[T]+oe[T];for(H=0;H<p;H++)u[m+H]!==0&&(C[re[u[m+H]]++]=H);if(F=d===0?(k=ve=C,19):d===1?(k=a,fe-=257,ve=s,G-=257,256):(k=l,ve=c,-1),T=E,w=h,te=H=W=0,x=-1,P=(ue=1<<(V=ae))-1,d===1&&852<ue||d===2&&592<ue)return 1;for(;;){for(z=T-te,$=C[H]<F?(D=0,C[H]):C[H]>F?(D=ve[G+C[H]],k[fe+C[H]]):(D=96,0),v=1<<T-te,E=A=1<<V;g[w+(W>>te)+(A-=v)]=z<<24|D<<16|$|0,A!==0;);for(v=1<<T-1;W&v;)v>>=1;if(v!==0?(W&=v-1,W+=v):W=0,H++,--oe[T]==0){if(T===j)break;T=u[m+C[H]]}if(ae<T&&(W&P)!==x){for(te===0&&(te=ae),w+=E,K=1<<(V=T-te);V+te<j&&!((K-=oe[V+te])<=0);)V++,K<<=1;if(ue+=1<<V,d===1&&852<ue||d===2&&592<ue)return 1;g[x=W&P]=ae<<24|V<<16|w-h|0}}return W!==0&&(g[w+W]=T-te<<24|64<<16|0),S.bits=ae,0}},{"../utils/common":41}],51:[function(n,t,o){t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(n,t,o){var i=n("../utils/common"),a=0,s=1;function l(_){for(var I=_.length;0<=--I;)_[I]=0}var c=0,d=29,u=256,m=u+1+d,p=30,g=19,h=2*m+1,C=15,S=16,v=7,A=256,x=16,P=17,w=18,F=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],z=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],D=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],$=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],J=new Array(2*(m+2));l(J);var T=new Array(2*p);l(T);var H=new Array(512);l(H);var E=new Array(256);l(E);var j=new Array(d);l(j);var ae,V,te,K=new Array(p);function ue(_,I,U,M,L){this.static_tree=_,this.extra_bits=I,this.extra_base=U,this.elems=M,this.max_length=L,this.has_stree=_&&_.length}function W(_,I){this.dyn_tree=_,this.max_code=0,this.stat_desc=I}function k(_){return _<256?H[_]:H[256+(_>>>7)]}function fe(_,I){_.pending_buf[_.pending++]=255&I,_.pending_buf[_.pending++]=I>>>8&255}function oe(_,I,U){_.bi_valid>S-U?(_.bi_buf|=I<<_.bi_valid&65535,fe(_,_.bi_buf),_.bi_buf=I>>S-_.bi_valid,_.bi_valid+=U-S):(_.bi_buf|=I<<_.bi_valid&65535,_.bi_valid+=U)}function re(_,I,U){oe(_,U[2*I],U[2*I+1])}function ve(_,I){for(var U=0;U|=1&_,_>>>=1,U<<=1,0<--I;);return U>>>1}function G(_,I,U){var M,L,B=new Array(C+1),q=0;for(M=1;M<=C;M++)B[M]=q=q+U[M-1]<<1;for(L=0;L<=I;L++){var Y=_[2*L+1];Y!==0&&(_[2*L]=ve(B[Y]++,Y))}}function Q(_){var I;for(I=0;I<m;I++)_.dyn_ltree[2*I]=0;for(I=0;I<p;I++)_.dyn_dtree[2*I]=0;for(I=0;I<g;I++)_.bl_tree[2*I]=0;_.dyn_ltree[2*A]=1,_.opt_len=_.static_len=0,_.last_lit=_.matches=0}function X(_){8<_.bi_valid?fe(_,_.bi_buf):0<_.bi_valid&&(_.pending_buf[_.pending++]=_.bi_buf),_.bi_buf=0,_.bi_valid=0}function ie(_,I,U,M){var L=2*I,B=2*U;return _[L]<_[B]||_[L]===_[B]&&M[I]<=M[U]}function pe(_,I,U){for(var M=_.heap[U],L=U<<1;L<=_.heap_len&&(L<_.heap_len&&ie(I,_.heap[L+1],_.heap[L],_.depth)&&L++,!ie(I,M,_.heap[L],_.depth));)_.heap[U]=_.heap[L],U=L,L<<=1;_.heap[U]=M}function R(_,I,U){var M,L,B,q,Y=0;if(_.last_lit!==0)for(;M=_.pending_buf[_.d_buf+2*Y]<<8|_.pending_buf[_.d_buf+2*Y+1],L=_.pending_buf[_.l_buf+Y],Y++,M===0?re(_,L,I):(re(_,(B=E[L])+u+1,I),(q=F[B])!==0&&oe(_,L-=j[B],q),re(_,B=k(--M),U),(q=z[B])!==0&&oe(_,M-=K[B],q)),Y<_.last_lit;);re(_,A,I)}function y(_,I){var U,M,L,B=I.dyn_tree,q=I.stat_desc.static_tree,Y=I.stat_desc.has_stree,ee=I.stat_desc.elems,he=-1;for(_.heap_len=0,_.heap_max=h,U=0;U<ee;U++)B[2*U]!==0?(_.heap[++_.heap_len]=he=U,_.depth[U]=0):B[2*U+1]=0;for(;_.heap_len<2;)B[2*(L=_.heap[++_.heap_len]=he<2?++he:0)]=1,_.depth[L]=0,_.opt_len--,Y&&(_.static_len-=q[2*L+1]);for(I.max_code=he,U=_.heap_len>>1;1<=U;U--)pe(_,B,U);for(L=ee;U=_.heap[1],_.heap[1]=_.heap[_.heap_len--],pe(_,B,1),M=_.heap[1],_.heap[--_.heap_max]=U,_.heap[--_.heap_max]=M,B[2*L]=B[2*U]+B[2*M],_.depth[L]=(_.depth[U]>=_.depth[M]?_.depth[U]:_.depth[M])+1,B[2*U+1]=B[2*M+1]=L,_.heap[1]=L++,pe(_,B,1),2<=_.heap_len;);_.heap[--_.heap_max]=_.heap[1],(function(ce,Re){var ze,ke,tr,Ie,un,Je,We=Re.dyn_tree,tt=Re.max_code,Gt=Re.stat_desc.static_tree,iu=Re.stat_desc.has_stree,au=Re.stat_desc.extra_bits,_a=Re.stat_desc.extra_base,ot=Re.stat_desc.max_length,Vt=0;for(Ie=0;Ie<=C;Ie++)ce.bl_count[Ie]=0;for(We[2*ce.heap[ce.heap_max]+1]=0,ze=ce.heap_max+1;ze<h;ze++)ot<(Ie=We[2*We[2*(ke=ce.heap[ze])+1]+1]+1)&&(Ie=ot,Vt++),We[2*ke+1]=Ie,tt<ke||(ce.bl_count[Ie]++,un=0,_a<=ke&&(un=au[ke-_a]),Je=We[2*ke],ce.opt_len+=Je*(Ie+un),iu&&(ce.static_len+=Je*(Gt[2*ke+1]+un)));if(Vt!==0){do{for(Ie=ot-1;ce.bl_count[Ie]===0;)Ie--;ce.bl_count[Ie]--,ce.bl_count[Ie+1]+=2,ce.bl_count[ot]--,Vt-=2}while(0<Vt);for(Ie=ot;Ie!==0;Ie--)for(ke=ce.bl_count[Ie];ke!==0;)tt<(tr=ce.heap[--ze])||(We[2*tr+1]!==Ie&&(ce.opt_len+=(Ie-We[2*tr+1])*We[2*tr],We[2*tr+1]=Ie),ke--)}})(_,I),G(B,he,_.bl_count)}function f(_,I,U){var M,L,B=-1,q=I[1],Y=0,ee=7,he=4;for(q===0&&(ee=138,he=3),I[2*(U+1)+1]=65535,M=0;M<=U;M++)L=q,q=I[2*(M+1)+1],++Y<ee&&L===q||(Y<he?_.bl_tree[2*L]+=Y:L!==0?(L!==B&&_.bl_tree[2*L]++,_.bl_tree[2*x]++):Y<=10?_.bl_tree[2*P]++:_.bl_tree[2*w]++,B=L,he=(Y=0)===q?(ee=138,3):L===q?(ee=6,3):(ee=7,4))}function O(_,I,U){var M,L,B=-1,q=I[1],Y=0,ee=7,he=4;for(q===0&&(ee=138,he=3),M=0;M<=U;M++)if(L=q,q=I[2*(M+1)+1],!(++Y<ee&&L===q)){if(Y<he)for(;re(_,L,_.bl_tree),--Y!=0;);else L!==0?(L!==B&&(re(_,L,_.bl_tree),Y--),re(_,x,_.bl_tree),oe(_,Y-3,2)):Y<=10?(re(_,P,_.bl_tree),oe(_,Y-3,3)):(re(_,w,_.bl_tree),oe(_,Y-11,7));B=L,he=(Y=0)===q?(ee=138,3):L===q?(ee=6,3):(ee=7,4)}}l(K);var N=!1;function b(_,I,U,M){oe(_,(c<<1)+(M?1:0),3),(function(L,B,q,Y){X(L),fe(L,q),fe(L,~q),i.arraySet(L.pending_buf,L.window,B,q,L.pending),L.pending+=q})(_,I,U)}o._tr_init=function(_){N||((function(){var I,U,M,L,B,q=new Array(C+1);for(L=M=0;L<d-1;L++)for(j[L]=M,I=0;I<1<<F[L];I++)E[M++]=L;for(E[M-1]=L,L=B=0;L<16;L++)for(K[L]=B,I=0;I<1<<z[L];I++)H[B++]=L;for(B>>=7;L<p;L++)for(K[L]=B<<7,I=0;I<1<<z[L]-7;I++)H[256+B++]=L;for(U=0;U<=C;U++)q[U]=0;for(I=0;I<=143;)J[2*I+1]=8,I++,q[8]++;for(;I<=255;)J[2*I+1]=9,I++,q[9]++;for(;I<=279;)J[2*I+1]=7,I++,q[7]++;for(;I<=287;)J[2*I+1]=8,I++,q[8]++;for(G(J,m+1,q),I=0;I<p;I++)T[2*I+1]=5,T[2*I]=ve(I,5);ae=new ue(J,F,u+1,m,C),V=new ue(T,z,0,p,C),te=new ue(new Array(0),D,0,g,v)})(),N=!0),_.l_desc=new W(_.dyn_ltree,ae),_.d_desc=new W(_.dyn_dtree,V),_.bl_desc=new W(_.bl_tree,te),_.bi_buf=0,_.bi_valid=0,Q(_)},o._tr_stored_block=b,o._tr_flush_block=function(_,I,U,M){var L,B,q=0;0<_.level?(_.strm.data_type===2&&(_.strm.data_type=(function(Y){var ee,he=4093624447;for(ee=0;ee<=31;ee++,he>>>=1)if(1&he&&Y.dyn_ltree[2*ee]!==0)return a;if(Y.dyn_ltree[18]!==0||Y.dyn_ltree[20]!==0||Y.dyn_ltree[26]!==0)return s;for(ee=32;ee<u;ee++)if(Y.dyn_ltree[2*ee]!==0)return s;return a})(_)),y(_,_.l_desc),y(_,_.d_desc),q=(function(Y){var ee;for(f(Y,Y.dyn_ltree,Y.l_desc.max_code),f(Y,Y.dyn_dtree,Y.d_desc.max_code),y(Y,Y.bl_desc),ee=g-1;3<=ee&&Y.bl_tree[2*$[ee]+1]===0;ee--);return Y.opt_len+=3*(ee+1)+5+5+4,ee})(_),L=_.opt_len+3+7>>>3,(B=_.static_len+3+7>>>3)<=L&&(L=B)):L=B=U+5,U+4<=L&&I!==-1?b(_,I,U,M):_.strategy===4||B===L?(oe(_,2+(M?1:0),3),R(_,J,T)):(oe(_,4+(M?1:0),3),(function(Y,ee,he,ce){var Re;for(oe(Y,ee-257,5),oe(Y,he-1,5),oe(Y,ce-4,4),Re=0;Re<ce;Re++)oe(Y,Y.bl_tree[2*$[Re]+1],3);O(Y,Y.dyn_ltree,ee-1),O(Y,Y.dyn_dtree,he-1)})(_,_.l_desc.max_code+1,_.d_desc.max_code+1,q+1),R(_,_.dyn_ltree,_.dyn_dtree)),Q(_),M&&X(_)},o._tr_tally=function(_,I,U){return _.pending_buf[_.d_buf+2*_.last_lit]=I>>>8&255,_.pending_buf[_.d_buf+2*_.last_lit+1]=255&I,_.pending_buf[_.l_buf+_.last_lit]=255&U,_.last_lit++,I===0?_.dyn_ltree[2*U]++:(_.matches++,I--,_.dyn_ltree[2*(E[U]+u+1)]++,_.dyn_dtree[2*k(I)]++),_.last_lit===_.lit_bufsize-1},o._tr_align=function(_){oe(_,2,3),re(_,A,J),(function(I){I.bi_valid===16?(fe(I,I.bi_buf),I.bi_buf=0,I.bi_valid=0):8<=I.bi_valid&&(I.pending_buf[I.pending++]=255&I.bi_buf,I.bi_buf>>=8,I.bi_valid-=8)})(_)}},{"../utils/common":41}],53:[function(n,t,o){t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(n,t,o){(function(i){(function(a,s){if(!a.setImmediate){var l,c,d,u,m=1,p={},g=!1,h=a.document,C=Object.getPrototypeOf&&Object.getPrototypeOf(a);C=C&&C.setTimeout?C:a,l={}.toString.call(a.process)==="[object process]"?function(x){process.nextTick(function(){v(x)})}:(function(){if(a.postMessage&&!a.importScripts){var x=!0,P=a.onmessage;return a.onmessage=function(){x=!1},a.postMessage("","*"),a.onmessage=P,x}})()?(u="setImmediate$"+Math.random()+"$",a.addEventListener?a.addEventListener("message",A,!1):a.attachEvent("onmessage",A),function(x){a.postMessage(u+x,"*")}):a.MessageChannel?((d=new MessageChannel).port1.onmessage=function(x){v(x.data)},function(x){d.port2.postMessage(x)}):h&&"onreadystatechange"in h.createElement("script")?(c=h.documentElement,function(x){var P=h.createElement("script");P.onreadystatechange=function(){v(x),P.onreadystatechange=null,c.removeChild(P),P=null},c.appendChild(P)}):function(x){setTimeout(v,0,x)},C.setImmediate=function(x){typeof x!="function"&&(x=new Function(""+x));for(var P=new Array(arguments.length-1),w=0;w<P.length;w++)P[w]=arguments[w+1];var F={callback:x,args:P};return p[m]=F,l(m),m++},C.clearImmediate=S}function S(x){delete p[x]}function v(x){if(g)setTimeout(v,0,x);else{var P=p[x];if(P){g=!0;try{(function(w){var F=w.callback,z=w.args;switch(z.length){case 0:F();break;case 1:F(z[0]);break;case 2:F(z[0],z[1]);break;case 3:F(z[0],z[1],z[2]);break;default:F.apply(s,z)}})(P)}finally{S(x),g=!1}}}}function A(x){x.source===a&&typeof x.data=="string"&&x.data.indexOf(u)===0&&v(+x.data.slice(u.length))}})(typeof self>"u"?i===void 0?this:i:self)}).call(this,typeof on<"u"?on:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(ui)),ui.exports}var Fv=Uv();const Hv=Mv(Fv);var so={exports:{}},kv=so.exports,Zs;function Bv(){return Zs||(Zs=1,(function(e,r){(function(n,t){t()})(kv,function(){function n(c,d){return typeof d>"u"?d={autoBom:!1}:typeof d!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),d={autoBom:!d}),d.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(c.type)?new Blob(["\uFEFF",c],{type:c.type}):c}function t(c,d,u){var m=new XMLHttpRequest;m.open("GET",c),m.responseType="blob",m.onload=function(){l(m.response,d,u)},m.onerror=function(){console.error("could not download file")},m.send()}function o(c){var d=new XMLHttpRequest;d.open("HEAD",c,!1);try{d.send()}catch{}return 200<=d.status&&299>=d.status}function i(c){try{c.dispatchEvent(new MouseEvent("click"))}catch{var d=document.createEvent("MouseEvents");d.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),c.dispatchEvent(d)}}var a=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof on=="object"&&on.global===on?on:void 0,s=a.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),l=a.saveAs||(typeof window!="object"||window!==a?function(){}:"download"in HTMLAnchorElement.prototype&&!s?function(c,d,u){var m=a.URL||a.webkitURL,p=document.createElement("a");d=d||c.name||"download",p.download=d,p.rel="noopener",typeof c=="string"?(p.href=c,p.origin===location.origin?i(p):o(p.href)?t(c,d,u):i(p,p.target="_blank")):(p.href=m.createObjectURL(c),setTimeout(function(){m.revokeObjectURL(p.href)},4e4),setTimeout(function(){i(p)},0))}:"msSaveOrOpenBlob"in navigator?function(c,d,u){if(d=d||c.name||"download",typeof c!="string")navigator.msSaveOrOpenBlob(n(c,u),d);else if(o(c))t(c,d,u);else{var m=document.createElement("a");m.href=c,m.target="_blank",setTimeout(function(){i(m)})}}:function(c,d,u,m){if(m=m||open("","_blank"),m&&(m.document.title=m.document.body.innerText="downloading..."),typeof c=="string")return t(c,d,u);var p=c.type==="application/octet-stream",g=/constructor/i.test(a.HTMLElement)||a.safari,h=/CriOS\/[\d]+/.test(navigator.userAgent);if((h||p&&g||s)&&typeof FileReader<"u"){var C=new FileReader;C.onloadend=function(){var A=C.result;A=h?A:A.replace(/^data:[^;]*;/,"data:attachment/file;"),m?m.location.href=A:location=A,m=null},C.readAsDataURL(c)}else{var S=a.URL||a.webkitURL,v=S.createObjectURL(c);m?m.location=v:location.href=v,m=null,setTimeout(function(){S.revokeObjectURL(v)},4e4)}});a.saveAs=l.saveAs=l,e.exports=l})})(so)),so.exports}var zv=Bv();const Wv=`# 1. API 協作規則\r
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
`,$v=`# 2. 參數一致性\r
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
`,jv=`# 3. 日期與時間格式\r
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
`,Yv=`# 4. 分頁資料格式\r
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
| \`number\` | Integer | ✅ | 當前頁碼（**1-based**，\`Pagination\` 建構子已將內部 0-based 頁碼 +1，前端直接使用，不再加 1） |\r
| \`size\` | Integer | ✅ | 每頁筆數（對應 request.pageSize） |\r
| \`totalPages\` | Integer | ✅ | 總頁數 |\r
| \`total\` | Integer/Long | ✅ | 總筆數 |\r
| \`offset\` | Integer/Long | ✅ | 起始索引 = (number - 1) × size（offset 從 0 開始） |\r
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
格式 2：使用 number/pageSize（相容欄位，number 同樣為 1-based；不是直接回傳 Spring Page）\r
\`\`\`javascript\r
{\r
  content: [...],\r
  number: 1,   // 1-based，前端直接使用\r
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
| \`pageSize\` | Number | ❌ | 10 | 元件自身的預設；使用 usePagination 時應傳入 paginationModel.pageSize（預設 15），不可與 API 預設混用 |\r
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
| \`DefaultPageParams\` | moi.rdss.platform.paging.DefaultPageParams | 分頁參數基礎類，預設 pageNo=1、pageSize=15 |\r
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
| \`pageSize\` | 15 | 每頁預設 15 筆 |\r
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
| \`number\` | Integer | 目前頁次（**1-based**，第 1 頁 = 1） |\r
| \`totalPages\` | Integer | 總頁數 |\r
| \`numberOfElements\` | Integer | 本頁實際筆數 |\r
| \`first\` | Boolean | 是否為第一頁 |\r
| \`last\` | Boolean | 是否為最後一頁 |\r
| \`offset\` | Integer | 分頁位移 = (number - 1) × size |\r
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
> 2. \`Pagination<T>\` 建構子接收 **0-based** 的 \`pageNumber\`／\`Pageable\`，內部已 +1，對外 \`number\` 為 **1-based**。不要在傳入建構子前先 +1；前端 \`extractPaginationContent\` 直接使用回應頁碼，也不再 +1。例如內部 pageNumber=0 → 回應 number=1、offset=0；pageNumber=1、size=15 → number=2、offset=15。\r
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
`,Gv=`# 5. API 呼叫方式與 HTTP Method 安全規範\r
\r
> 修訂日期：2026-08-10\r
>\r
> 適用範圍：\`rdss_front\` 與 \`rdss_backend_api_new\` 的新 API、既有 API 修改及 code review\r
\r
本規範不再把「SSDLC」解釋為「所有 API 一律 POST」。HTTP method 應依操作語意、資料敏感度與現有系統相容性選擇；安全控制的重點是：**敏感資料不得出現在 URL、GET 不得改變狀態、所有輸入都要驗證、每支 API 都要做授權檢查，且不得把敏感資料寫入 log 或 cache。**\r
\r
**RDSS method 預設規則：只有無敏感資料、無副作用的簡單查詢使用 GET；敏感／複合查詢，以及新增、修改、刪除、寄送、送審等業務動作均使用 POST。既有 PUT／PATCH／DELETE 契約可維持，但新 API 原則上不新增這三種 method。**\r
\r
> **引用說明：** 外部連結是本規範採用的安全控制依據；「RDSS 現階段採用原則」、生效範圍與優先序，是依現有前後端架構制定的落地方式，不代表外部規範逐字指定 RDSS 必須採用特定 endpoint 或程式寫法。\r
\r
---\r
\r
## 一、規範依據與已更正觀念\r
\r
1. NIST SSDF（SP 800-218）是可依風險、成本與可行性調整的安全開發流程框架，沒有規定 API 必須使用哪一種 HTTP method。（[NIST SP 800-218 SSDF](https://csrc.nist.gov/pubs/sp/800/218/final)）\r
2. CWE-598 與 OWASP ASVS v5.0.0-14.2.1 管制的是「敏感資料出現在 URL／query string」，不是禁止 GET 本身。（[CWE-598](https://cwe.mitre.org/data/definitions/598.html)、[OWASP ASVS V14 Data Protection](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)）\r
3. HTTPS 保護傳輸中的 HTTP request；GET 與 POST 都必須使用 HTTPS。POST Body 的優點是資料不會成為 URL 的一部分，較不易落在 browser history、access log、proxy log 或 Referer，而不是「只有 POST 才會加密」。（[OWASP REST Security — HTTPS](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html#https)）\r
4. GET 的 safe 語意及 GET／PUT／DELETE 的 idempotent 語意會影響 cache、prefetch 與失敗重試；不得只為形式統一而忽略方法語意。（[RFC 9110 §9.2 Common Method Properties](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2)）\r
5. CORS 的 \`allowedMethods\` 只決定瀏覽器跨來源請求範圍，不等於伺服器端的 HTTP method allowlist；端點仍須拒絕未允許的方法。（[OWASP REST Security — Restrict HTTP methods](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html#restrict-http-methods)）\r
\r
---\r
\r
## 二、敏感資料定義\r
\r
符合下列任一項即視為敏感資料；清單是最低要求，業務或法規另有較嚴格分類時從其規定：\r
\r
- **個人資料：** 姓名、身分證號／居留證號、生日、電話、email、地址、照片、學經歷、任職、薪資、金融帳戶、健康或其他可直接／間接識別自然人的資料。\r
- **認證與憑證：** password、JWT／access token／refresh token、API key、session ID、OTP、驗證碼、憑證私密資料。\r
- **受保護業務資料：** 申請、審查、申訴、役男、單位人員、權限、未公開統計與檔案等資料，以及能直接定位這些資料的具意義識別碼。\r
- **含上述資料的查詢條件或組合：** 即使單一欄位看似普通，只要組合後可識別個人或定位受保護案件，也視為敏感。\r
\r
不透明系統流水號／UUID 並非當然安全。其本身不得包含敏感業務意義，後端仍須針對目前登入者做物件層級授權檢查（防 IDOR）；高風險資源宜再採不可合理猜測的識別碼，但不可用「難猜」取代授權。\r
\r
對應依據：[OWASP ASVS V14 Data Protection](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[OWASP API1:2023 Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)\r
\r
---\r
\r
## 三、HTTP method 決策規則\r
\r
### 3.1 決策表\r
\r
| 情境 | method | 參數位置 | 必要條件 | 官方參考 |\r
|---|---|---|---|---|\r
| 無副作用、無敏感 URL 參數的簡單查詢 | \`GET\` | Query string；或無參數 | 可安全重試／prefetch；參數須驗證 | [RFC 9110 §9.2.1 Safe Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1)、[OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) |\r
| 查詢條件含敏感資料、複合 DTO 或大量條件 | \`POST\` | JSON Body | 後端 \`@Valid @RequestBody\`；不得因 POST 而省略授權 | [CWE-598](https://cwe.mitre.org/data/definitions/598.html)、[OWASP ASVS 14.2.1](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md) |\r
| 新增或觸發業務動作 | \`POST\` | JSON Body／multipart | 不得用 GET；重送風險須由業務邏輯處理 | [RFC 9110 §9.2.1 Safe Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1)、[RFC 9110 §9.3.3 POST](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3) |\r
| 完整／局部修改 | \`POST\` | JSON Body | RDSS 新 API 預設使用 action-style POST；既有 PUT／PATCH 契約可維持 | [RFC 9110 §9.3.3 POST](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3)；POST 為 RDSS 落地決策 |\r
| 刪除資源 | \`POST\` | JSON Body | RDSS 新 API 預設使用 action-style POST；敏感識別資料放 Body，且必須做物件層級授權；既有 DELETE 契約可維持 | [RFC 9110 §9.3.3 POST](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3)、[OWASP API1:2023 BOLA](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) |\r
| 檔案下載 | \`GET\` 或 \`POST\` | 無敏感條件可 GET；含敏感條件用 POST Body | 回應依內容決定 \`Cache-Control\`；需驗證下載權限 | [OWASP ASVS 14.2.1／14.3.2](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[OWASP API1:2023 BOLA](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) |\r
\r
表內官方來源說明通用安全控制；新 API 預設採 action-style POST 是 RDSS 依現況制定的落地規則，不代表 RFC 或 OWASP 強制所有異動一律使用 POST。\r
\r
### 3.2 RDSS 現階段採用原則\r
\r
- **既有 API：契約優先。** 前端 method 必須與後端 Controller 的實際 mapping 一致，不得只因本規範發布就單邊改 method。\r
- **新 API／契約異動：依 RDSS 預設規則選擇。** 簡單非敏感只讀查詢使用 GET；其餘查詢與業務動作使用 POST。除非外部介接契約或架構審查明確要求，新 API 不新增 PUT／PATCH／DELETE。\r
- **既有 PUT／PATCH／DELETE：契約未異動前維持。** 不得為統一形式而單邊改成 POST；需要改 method 時仍須前後端同步與回歸驗證。\r
- **POST 查詢可以保留。** RDSS 現有大量查詢使用 POST Body；若條件含敏感資料或是複合 DTO，這仍是正確且可執行的選擇。\r
- **GET 僅能讀取。** 寄信、登出、更新計數、產檔、儲存、刪除、送審等有副作用操作不得新增為 GET。\r
- **method 不是授權控制。** 每支 API 仍須依 \`11-頁面權限.md\` 與 \`13-權限模型與最大管理員規範.md\` 驗證身分、功能權限及資料歸屬。\r
\r
---\r
\r
## 四、URL 與參數規則\r
\r
### 4.1 必須遵守\r
\r
- 敏感資料不得出現在 URL 的任何部分，包含 path、query string、fragment（fragment 不會送至 server，但仍可能留在 client 紀錄）。\r
- token、API key、session ID、OTP、身分證號、姓名、email 等不得放在 \`@RequestParam\` 或 \`@PathVariable\`。\r
- 不得以 \`POST /path?account=...\` 規避規則；只要資料仍在 URL 就不合格。\r
- \`@RequestParam\`／\`@PathVariable\` 必須有長度、格式、範圍與可接受值驗證；Controller 類別需啟用可生效的 method validation。\r
- 前端不得手工串接 query string；使用 Axios \`params\`，並確認值不屬於敏感資料。\r
- URL 中的資源 ID 必須搭配後端物件層級授權檢查，不能只判斷「已登入」。\r
\r
對應依據：[CWE-598](https://cwe.mitre.org/data/definitions/598.html)、[OWASP ASVS 14.2.1](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[OWASP API1:2023 BOLA](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)\r
\r
### 4.2 範例\r
\r
\`\`\`text\r
# ✅ 非敏感代碼查詢\r
GET /RDP011A03/parentType\r
\r
# ✅ 含個資的複合查詢（示意端點，非既有 API 契約）\r
POST /QSP020B01/query\r
{\r
  "idNo": "A123456789",\r
  "name": "王小明",\r
  "pageNo": 1,\r
  "pageSize": 15\r
}\r
\r
# ❌ POST 仍把敏感資料放在 URL\r
POST /QSP020B01/query?idNo=A123456789\r
\r
# ❌ 敏感識別碼放在 path\r
GET /api/person/A123456789/detail\r
\`\`\`\r
\r
若第三方 SSO／OAuth callback 的既定協定無法避免 URL 參數，必須限縮為協定必要欄位、使用短效且不可預測的 code/state、避免記錄完整 URL，並由資安／架構審查確認；不得把此例外套用到一般 RDSS API。\r
\r
---\r
\r
## 五、後端實作規範（Spring Boot）\r
\r
### 5.1 非敏感 GET\r
\r
\`\`\`java\r
@RestController\r
@RequestMapping("/RDP011A03")\r
public class Rdp011a03Controller {\r
\r
    @GetMapping("/parentType")\r
    public ResponseEntity<?> parentType() {\r
        // 查詢不得改變資料；仍須執行必要的身分與權限檢查\r
    }\r
}\r
\`\`\`\r
\r
官方參考：[RFC 9110 §9.2.1 Safe Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1)、[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)\r
\r
### 5.2 含敏感／複合條件的 POST 查詢\r
\r
\`\`\`java\r
@PostMapping("/query")\r
public ResponseEntity<?> query(@Valid @RequestBody PersonQueryReq req) {\r
    // Service 仍須依登入者檢查可查詢的資料範圍\r
}\r
\r
public class PersonQueryReq {\r
    @Size(max = 10, message = "身分證號長度不可超過10字元")\r
    private String idNo;\r
\r
    @Size(max = 50, message = "姓名長度不可超過50字元")\r
    private String name;\r
}\r
\`\`\`\r
\r
官方參考：[CWE-598](https://cwe.mitre.org/data/definitions/598.html)、[OWASP ASVS 14.2.1](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)\r
\r
### 5.3 禁止用 GET 執行異動\r
\r
\`\`\`java\r
// ❌ GET 具有登出／異動副作用\r
@GetMapping("/logout")\r
public ResponseEntity<?> logout() { ... }\r
\r
// ✅ 沿用 RDSS action-style 契約\r
@PostMapping("/logout")\r
public ResponseEntity<?> logout() { ... }\r
\`\`\`\r
\r
官方參考：[RFC 9110 §9.2.1 Safe Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.1)、[RFC 9110 §9.3.3 POST](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.3)\r
\r
### 5.4 驗證要求\r
\r
1. JSON Body 使用 \`@Valid @RequestBody\` + DTO Bean Validation。（[Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)、[Jakarta Validation 3.1](https://jakarta.ee/specifications/bean-validation/3.1/jakarta-validation-spec-3.1)）\r
2. \`@RequestParam\`／\`@PathVariable\` 使用可生效的 method validation + 參數標註。（[Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)）\r
3. 所有字串至少定義最大長度；有固定格式／列舉時再加 \`@Pattern\` 或 enum 驗證。（[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)、[Jakarta Validation 3.1](https://jakarta.ee/specifications/bean-validation/3.1/jakarta-validation-spec-3.1)）\r
4. 驗證必須在後端執行，前端驗證只負責使用者體驗。（[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)）\r
5. 不得因現有 \`XssStringJsonDeserializer\` 而省略長度、格式、SQL 參數化或輸出編碼。（[OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)、[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)）\r
\r
統一例外處理必須涵蓋 \`MethodArgumentNotValidException\` 與 \`HandlerMethodValidationException\`；若既有 Controller 保留類別層級 \`@Validated\` 並透過 AOP 執行 method validation，也須涵蓋 \`ConstraintViolationException\`。驗證失敗應回傳一致的 400 格式，不得落成 500。（[Spring MVC Validation](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)）\r
\r
含自由文字的查詢優先使用 POST + DTO；若使用 GET，只接受可嚴格白名單驗證的代碼、數字、日期或 enum 類參數，並確認 method validation 與錯誤回應確實生效。（[OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)、[OWASP ASVS 14.2.1](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)）\r
\r
---\r
\r
## 六、前端實作規範（Vue 3 + Axios + TanStack Query）\r
\r
### 6.1 非敏感 GET\r
\r
\`\`\`javascript\r
export const useParentTypes = () =>\r
  useQuery({\r
    queryKey: ['/RDP011A03/parentType'],\r
    queryFn: () => instanceV2.get('/RDP011A03/parentType'),\r
  })\r
\`\`\`\r
\r
### 6.2 含敏感／複合條件的 POST 查詢\r
\r
\`\`\`javascript\r
export const usePersonQuery = criteria =>\r
  useQuery({\r
    queryKey: ['/QSP020B01/query', criteria],\r
    queryFn: () => instanceV2.post('/QSP020B01/query', criteria),\r
  })\r
\`\`\`\r
\r
### 6.3 Query／Mutation 的判斷\r
\r
- \`useQuery\`：只讀、可重新抓取的操作；即使後端因敏感條件而使用 POST，仍可用 \`useQuery\`。\r
- \`useMutation\`：會新增、修改、刪除、寄送、送審、產生一次性結果或需由使用者主動觸發的操作。\r
- 不可只看 GET／POST 決定 Query／Mutation；應看 API 是否有副作用。\r
- \`queryKey\` 若包含個資，只存在記憶體中且不得另行輸出到 console、持久化 storage 或監控事件；若未來啟用 query cache 持久化，須先重新做敏感資料審查。\r
\r
套件行為參考：[TanStack Vue Query — Queries](https://tanstack.com/query/latest/docs/framework/vue/guides/queries)、[Mutations](https://tanstack.com/query/latest/docs/framework/vue/guides/mutations)、[Query Keys](https://tanstack.com/query/latest/docs/framework/vue/guides/query-keys)。「依副作用選擇 Query／Mutation」是 RDSS 為避免自動重抓造成異動的使用約束。\r
\r
前端只能透過 \`src/api/axios.js\` 匯出的 \`instance\`／\`instanceV2\` 呼叫 API，不得另建 Axios instance、不得把 token 放 URL，也不得用 \`console.*\` 輸出 request／response。\r
\r
---\r
\r
## 七、日誌、Cache、CSRF 與 method 控管\r
\r
### 7.1 日誌\r
\r
- 禁止輸出完整 request、DTO、request body、response、Authorization header 或完整 URL。\r
- 禁止記錄第二章所列敏感值；錯誤 log 也不得把整包參數帶入。\r
- 可記錄：功能代碼、結果狀態、筆數、耗時、非敏感 enum／年度、後端產生的 correlation ID。\r
- POST Body 不會自動進 access log，但應用程式自己 \`log.info("{}", req)\` 仍會洩漏；不得把「改成 POST」視為 log 遮罩。\r
\r
詳細 Fortify 寫法見 \`12-Fortify掃描規則.md\`。\r
\r
對應依據：[CWE-532: Insertion of Sensitive Information into Log File](https://cwe.mitre.org/data/definitions/532.html)、[OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)\r
\r
### 7.2 Cache 與安全 headers\r
\r
- 回應含敏感資料時必須回 \`Cache-Control: no-store\`；檔案下載亦同。\r
- 全站必須使用 HTTPS；HSTS、Referrer-Policy 與反向代理／閘道的 URL log 遮罩需由部署設定一併確認。\r
- 在共用 interceptor／gateway 尚未建置全域規則前，開發者不得在文件中宣稱已全域套用；高風險 API 需逐支確認 response header。\r
\r
對應依據：[OWASP ASVS 14.3.2](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x23-V14-Data-Protection.md)、[OWASP HTTP Security Response Headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)\r
\r
### 7.3 CSRF\r
\r
- CSRF 風險取決於瀏覽器是否會自動附帶認證資訊，不取決於 method 是否統一 POST。\r
- RDSS 採前端明確加入 \`Authorization: Bearer ...\`、後端不以 Cookie／HTTP Session 作為登入認證且維持 stateless 時，可依此威脅模型停用 CSRF；\`withCredentials: false\` 只能作為跨來源設定佐證，不能單獨作為停用 CSRF 的理由。\r
- 若改用 Cookie／Session／SSO Cookie 等瀏覽器自動附帶的認證，或新增可被一般 form 直接送出的認證流程，必須重新威脅建模並啟用適當 CSRF 防護。\r
- GET 永遠不得執行狀態異動。\r
\r
對應依據：[OWASP Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)\r
\r
### 7.4 HTTP method 控管\r
\r
- 每支 Controller 端點必須明確使用 \`@GetMapping\`／\`@PostMapping\`／\`@PutMapping\`／\`@PatchMapping\`／\`@DeleteMapping\`，不得用未限制 method 的 \`@RequestMapping\` 暴露操作。\r
- 不支援的 method 應回 405；不得以 fallback Controller 接住後改執行其他操作。\r
- TRACE／TRACK 必須在 servlet container／reverse proxy 停用；OPTIONS／HEAD 是否開放依 CORS、health check 與實際端點需求決定。\r
- 現有 CORS 允許清單不是安全閘道 allowlist；正式環境仍須驗證 reverse proxy／WAF 設定。\r
\r
對應依據：[OWASP REST Security — Restrict HTTP methods](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html#restrict-http-methods)、[RFC 9110 §15.5.6 — 405 Method Not Allowed](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.6)\r
\r
---\r
\r
## 八、生效範圍與過渡策略\r
\r
### 8.1 生效範圍\r
\r
- **新增 API，或異動 method／path／request／response 契約：** 必須完整遵守本規範。\r
- **未異動的既有 API：** 不因本規範發布就全面轉換 method；若弱掃或人工審查發現問題，另依風險分級處理。\r
- **因一般功能而觸及既有 API：** P0／P1 或實際弱掃 High／Critical 為 PR 阻擋項目；P2 能低風險完成時一併修正，否則建立安全改善事項並完成風險註記；P3 列入技術債。\r
- **前後端契約異動：** 必須同批修改、驗證與發布，不得只改單側。\r
- **共用安全能力：** 在實作、部署及驗證完成前，不得於 PR 或文件宣稱已全域套用。\r
\r
過渡原則依據：[NIST SSDF — risk-based adoption](https://csrc.nist.gov/projects/ssdf)\r
\r
### 8.2 不採齊頭式 method 改寫\r
\r
規範生效不代表立刻把既有 GET、PUT、PATCH 或 DELETE 改成 POST。既有契約可維持；只有新增 API 或經評估確定要異動契約時，才套用 RDSS 的 GET／POST 預設規則。改 method 可能影響 cache、retry、下載、WAF 與外部串接，必須前後端同步修改與驗證。\r
\r
### 8.3 修正優先序\r
\r
1. **P0：** URL 含 token、password、session、OTP、API key、身分證號等憑證／高度敏感資料。\r
2. **P1：** GET 有狀態異動；URL 含姓名、email、帳號、案件資訊等敏感條件；path 使用具業務意義識別碼且授權不足。\r
3. **P1：** 完整 request／DTO／response 或敏感欄位被寫入 log。\r
4. **P2：** 敏感回應未設 \`Cache-Control: no-store\`；\`@RequestParam\`／\`@PathVariable\` 缺少驗證。\r
5. **P3：** 無敏感資料且無副作用的既有 GET；可維持，後續只改善命名、驗證或 cache policy。\r
\r
每次功能修改採「碰到就檢查」：若本次改動觸及既有 API，依 8.1 的生效範圍與上述優先序處理；未觸及的存量及非阻擋項目另開安全改善任務，不得在沒有評估回歸風險時混入一般功能修正。\r
\r
---\r
\r
## 九、PR 檢核清單\r
\r
- [ ] method 與後端 Controller mapping 一致，且符合操作語意。\r
- [ ] GET／HEAD 沒有新增、修改、刪除、寄送、送審或其他副作用。\r
- [ ] URL path／query 不含敏感資料；POST 也沒有用 \`params\` 偷帶敏感值。\r
- [ ] Body 使用 DTO + \`@Valid\`；URL 參數有長度、格式、範圍／enum 驗證。\r
- [ ] Service 有登入者、功能權限與資料歸屬檢查，沒有 IDOR。\r
- [ ] 前端透過既有 Axios instance 呼叫，Query／Mutation 依副作用選擇。\r
- [ ] 沒有輸出完整 request／DTO／response／token／敏感欄位到 log 或 console。\r
- [ ] 敏感回應與下載已確認 \`Cache-Control: no-store\`。\r
- [ ] method 異動已同步修改前後端、API 文件、人工驗證案例及 WAF／proxy 設定（如適用）。\r
`,Vv=`# 6. 文字欄位長度\r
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
`,qv=`# 7. 上傳格式\r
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
`,Xv=`# 8. 下載格式\r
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
依報表情境使用共用元件，不要在各報表自行串接 LibreOffice。\r
\r
| 情境 | 共用元件 |\r
| --- | --- |\r
| 一般報表，已用 POI 組好 Workbook | ReportResponseEntityUtils.writeOds(fileName, workbook) |\r
| 只需要 ODS 位元組，例如多檔 ZIP、讀入既有 xls/xlsx 後轉檔 | OdsWorkbookConverter.toOdsBytes(workbook) |\r
| 大量清冊（例如萬列以上），避免整份 Workbook 留在記憶體 | OdsStreamWriter，寫入暫存檔後以 ReportResponseEntityUtils.write(...) 回傳 |\r
\r
### writeOds 的產生方式（兩段式）\r
\r
| 順序 | 方式 | 說明 |\r
| --- | --- | --- |\r
| 1 | LibreOffice 轉檔 | 先將 POI Workbook 寫成 xls/xlsx 暫存檔，再轉成 ODS。 |\r
| 2 | 純 Java：OdsWorkbookConverter | 上一步準備／轉檔發生例外（如未安裝 LibreOffice、轉檔回傳 null）時，改以 toOdsBytes(workbook) 產生。 |\r
\r
備援是轉檔策略，不保證 API 一定成功：純 Java 轉換、公式求值、檔案 I/O 仍可能失敗；回應串流開始後的傳輸錯誤也不會重新進入備援。是否實際使用 LibreOffice，須以部署環境與日誌確認，不能由規範推定目前伺服器狀態。\r
\r
### 純 Java 轉檔的保留範圍（測試重點）\r
\r
| 項目 | 行為 |\r
| --- | --- |\r
| 多工作表、工作表名稱、儲存格顯示文字 | 保留 |\r
| 合併儲存格、欄寬、列高、隱藏列欄 | 保留 |\r
| 對齊、字型（名稱／大小／粗斜體／顏色）、框線、底色、數字格式 | 依轉換器支援範圍保留 |\r
| 頁面方向／紙張／邊界／縮放／置中、頁首頁尾、列印範圍、重複標題列、凍結窗格 | 依轉換器支援範圍保留 |\r
| 公式 | 只保留計算結果，不保留公式本身；不支援的公式仍可能轉檔失敗 |\r
| 日期 | 保留顯示文字，輸出為字串；一般數值與布林值保留相應型別 |\r
| 圖片、圖表、條件式格式、資料驗證、註解、超連結 | 不保留 |\r
\r
writeOds 的純 Java 備援已保留合併儲存格，不必只為保留合併而改用 buildOdsBytesWithMerge。不是將第一列一律設為標題列，而是依 Workbook 的重複標題列設定處理。\r
\r
> 依轉換器實作保留不代表與 Excel 完全相容；請比對舊系統報表及新 ODS 的畫面與列印版面，落差回報後端。\r
\r
數字格式僅解析 Excel 格式字串第一段的小數位、最少整數位、千分位與百分比，不代表所有自訂格式都能完整還原。\r
\r
### 既有報表路徑\r
\r
既有 OdsUtils.buildOdsBytes／buildOdsBytesWithMerge 搭配 writeOdsBytes 的路徑仍存在；是否沿用依報表需求判斷。現行 buildOdsBytesWithMerge 呼叫點為 RFM032B24 與 SalaryQueryExcelReport；PTM070B03 已改用 writeOds。\r
\r
### 大量資料：OdsStreamWriter\r
\r
每列直接寫入 ZIP 的 content.xml，不在 writer 中累積整張表。支援報表名稱列（跨欄）、欄位標題列（置中、灰底、框線）、資料列（框線、自動換行）；欄寬與可選的 OdsStreamWriter.PageSetup 在建構時指定，所有工作表共用。這不是任意 Workbook 樣式的轉換器；需任意合併、數字格式等完整版面時，使用 writeOds／OdsWorkbookConverter。\r
\r
查詢端也須逐列或分批讀取，不能先把全部資料查成 List 才交給 writer。寫檔失敗時立即刪除暫存檔；成功時要先關閉 writer 完成 ZIP，再於下載回應的 finally 刪檔，不可在回傳 StreamingResponseBody 前就刪除。\r
\r
以下是位於可取得 fileInfoService 的下載方法內之片段（該方法須處理或宣告 IOException）；欄位、欄寬、sheetName 與查詢逐列寫入邏輯依報表替換：\r
\r
\`\`\`java\r
int[] columnWidths = {20, 40};\r
String[] titles = {"代碼", "名稱"};\r
OdsStreamWriter.PageSetup pageSetup = new OdsStreamWriter.PageSetup(\r
        true, 0.3, 0.3, 0.3, 0.3, 0.2, true, "第 &P 頁／共 &N 頁");\r
File odsFile = fileInfoService.localFile(FileCatalog.Temp, UUID.randomUUID() + ".ods");\r
try (OutputStream fileOut = new BufferedOutputStream(new FileOutputStream(odsFile));\r
        OdsStreamWriter writer = new OdsStreamWriter(fileOut, columnWidths, pageSetup)) {\r
    writer.beginSheet(sheetName);\r
    writer.writeHeaderRow(titles);\r
    // 查詢也採逐列／分批讀取，每取得一列就 writer.writeRow(values)。\r
} catch (IOException | RuntimeException e) {\r
    FileUtils.deleteQuietly(odsFile);\r
    throw e;\r
}\r
MediaType odsMediaType = new MediaType(\r
        "application", "vnd.oasis.opendocument.spreadsheet", StandardCharsets.UTF_8);\r
return ReportResponseEntityUtils.write(odsMediaType, sheetName + ".ods", outputStream -> {\r
    try {\r
        Files.copy(odsFile.toPath(), outputStream);\r
    } finally {\r
        FileUtils.deleteQuietly(odsFile);\r
    }\r
});\r
\`\`\`\r
\r
現行採用：PTM080B04 的明細清冊、PTM080B06。\r
\r
### 核對依據\r
\r
2026-12-14 核對後端 \`ReportResponseEntityUtils\`、\`OdsWorkbookConverter\`、\`OdsStreamWriter\` 與上述報表呼叫點。\`27adce606\`（2026-08-28，Logan）改為新版轉換器；\`fc1e0fcab\`（2026-09-09，Logan）包含 PTM070B03 改回 writeOds。\r
\r
### 前端取檔\r
\r
- Content-Type：\`application/vnd.oasis.opendocument.spreadsheet\`\r
- 以 octet-stream 串流回傳，檔名放在 \`Content-Disposition\`（經 URLEncoder 編碼，前端需 decode）\r
`,Kv=`# 9. 下拉選單 API\r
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
`,Qv=`\uFEFF# Graph API 寄信\r
\r
> 文件版本：1.0.3\r
> 建立日期：2026-05-08\r
> 適用環境：local / SIT / UAT\r
> 狀態：✅ Phase 2 驗收通過，整理為共用寄信架構規範\r
\r
---\r
\r
## 目錄\r
\r
1. 背景說明\r
2. 架構定位\r
3. 架構概覽\r
4. Azure AD App Registration 資訊\r
5. 環境設定\r
6. 核心元件說明\r
7. 寄信執行流程\r
8. 新增寄信功能實作順序\r
9. 開發規範\r
10. 常見錯誤與排除方式\r
11. 資安注意事項\r
12. 同事交接清單\r
13. 測試驗收記錄\r
14. 本機寄信測試注意事項\r
\r
---\r
\r
## 1. 背景說明\r
\r
原本系統使用 SMTP（Gmail）寄信，改為透過 Microsoft Graph API 以 OAuth 2.0 Client Credentials 流程寄信。\r
\r
| 項目 | 舊方式 | 新方式 |\r
|---|---|---|\r
| 協定 | SMTP / STARTTLS | HTTPS REST API |\r
| 驗證 | 帳號密碼 | OAuth 2.0 Client Credentials |\r
| 寄件人 | Gmail 帳號 | 企業信箱（指定 sender mailbox） |\r
| Admin Consent | 不需要 | ✅ 需要資訊部門核准 |\r
| 寄送方式 | SMTP 直接寄送 | Microsoft Graph API sendMail |\r
\r
---\r
\r
## 2. 架構定位\r
\r
本功能是系統共用寄信架構，不是單一 API 專用。\r
\r
後續只要系統有新的寄信功能，原則上都應沿用既有流程：\r
\r
\`\`\`text\r
業務 API / Service\r
    ↓\r
建立 MailInfo\r
    ↓\r
透過 DatabaseMailService / MailProcess 寫入 MAIL_INFO\r
    ↓\r
排程 ScheduledMailSendJob 掃描待寄信資料\r
    ↓\r
GraphMailSender 透過 Microsoft Graph API 寄出\r
\`\`\`\r
\r
### 核心原則\r
\r
- 業務 Service **不應**直接呼叫 Microsoft Graph API\r
- 業務 Service **不應**自行取得 OAuth access token\r
- 業務 Service 只負責建立 \`MailInfo\` 並寫入 \`MAIL_INFO\`\r
- 實際寄送統一由 \`ScheduledMailSendJob\` 與 \`GraphMailSender\` 處理\r
- OAuth Token 統一由 \`GraphTokenService\` 管理與快取\r
- Graph API Request Body 統一由 \`GraphMailRequestFactory\` 轉換\r
- 寄信成功後統一更新 \`MAIL_INFO.status = 'Y'\`\r
\r
---\r
\r
## 3. 架構概覽\r
\r
### 寄信流程\r
\r
\`\`\`text\r
業務功能呼叫（例如 sendMailToUnit，或其他需要寄信的 Service）\r
        ↓\r
建立 MailInfo\r
        ↓\r
DatabaseMailService.apply() / applyReturnId()\r
        ↓ 寫入 DB\r
MAIL_INFO (status='N')\r
        ↓ 排程每 20 秒掃描\r
ScheduledMailSendJob.produceQueue()\r
        ↓ 排程每 30 秒消費\r
ScheduledMailSendJob.consumeQueue()\r
        ↓\r
GraphMailSender.send(mailInfo)\r
        ↓\r
GraphTokenService.getAccessToken()   → OAuth Token（含快取）\r
        ↓\r
GraphMailRequestFactory.build()      → MailInfo 轉 Graph API JSON\r
        ↓\r
POST https://graph.microsoft.com/v1.0/users/{sender}/sendMail\r
        ↓\r
MAIL_INFO status 更新為 'Y' ✅\r
\`\`\`\r
\r
### 元件職責一覽\r
\r
| 元件 | 位置 | 職責 |\r
|---|---|---|\r
| \`GraphMailProperties\` | \`config/properties/\` | 讀取 yml 設定，例如 tenant-id、client-id、client-secret、sender-address |\r
| \`GraphTokenService\` | \`service/sys/mail/\` | 取得 OAuth access token，含快取與到期前 60 秒更新機制 |\r
| \`GraphMailRequestFactory\` | \`service/sys/mail/\` | 將 MailInfo 轉換成 Graph API sendMail request body |\r
| \`GraphMailSender\` | \`service/sys/mail/\` | 呼叫 Graph API 實際寄信，含 401 自動重試 |\r
| \`ScheduledMailSendJob\` | \`schedule/\` | 批次排程：生產者每 20 秒掃描，消費者每 30 秒寄送 |\r
| \`DatabaseMailService\` | \`service/sys/\` | 業務層寄信入口，寫入 MAIL_INFO |\r
| \`MailProcess\` | \`service/sys/\` | 封裝信件模板、資料填充與 MailInfo 建立流程 |\r
\r
---\r
\r
## 4. Azure AD App Registration 資訊\r
\r
> ⚠️ \`client-secret\` 為機敏資訊，請勿 commit 進 Git，請透過安全管道取得。\r
\r
| 項目 | 值 | 機敏程度 |\r
|---|---|---|\r
| Tenant ID | \`54aa2fea-ecb3-4c71-80b3-de9a356e77c1\` | 🟡 內部資訊 |\r
| Client ID | \`b6df8fec-2fdb-4d95-8838-7f459ebbc891\` | 🟡 內部資訊 |\r
| Client Secret | 請向負責人或資訊部門取得「用戶端認證」 | 🔴 機敏，勿外洩 |\r
| Sender Address | 依環境設定；本機測試必須使用已獲 Exchange Online 外寄授權的個人公司信箱 | 🟡 內部資訊 |\r
| OAuth Scope | \`https://graph.microsoft.com/.default\` | 🟡 內部資訊 |\r
| Required Permission | \`Mail.Send\` | 🟡 內部資訊 |\r
| Admin Consent 狀態 | ✅ Mail.Send 已核准 | — |\r
\r
---\r
\r
## 5. 環境設定\r
\r
### 本機開發（application-local.yml）\r
\r
> ⚠️ \`application-local.yml\` 已加入 \`.gitignore\`，不會被 commit。\r
\r
\`\`\`yaml\r
microsoft:\r
  graph:\r
    enabled: true\r
    tenant-id: 54aa2fea-ecb3-4c71-80b3-de9a356e77c1\r
    client-id: b6df8fec-2fdb-4d95-8838-7f459ebbc891\r
    client-secret: 請向負責人取得後填入此處\r
    # NCATEST@iisigroup.com 目前未獲 Exchange Online 外寄寄件者授權。\r
    # 本機寄信測試請改成自己的、已授權公司信箱；收件者仍可使用既有測試帳號。\r
    sender-address: your.name@iisigroup.com\r
    scope: https://graph.microsoft.com/.default\r
\r
scheduling:\r
  mail:\r
    enabled: true   # 開啟後排程才會自動寄信，測試完建議改回 false\r
\`\`\`\r
\r
### SIT / UAT 環境（application-sit.yml）\r
\r
\`\`\`yaml\r
microsoft:\r
  graph:\r
    enabled: true\r
    tenant-id: 54aa2fea-ecb3-4c71-80b3-de9a356e77c1\r
    client-id: b6df8fec-2fdb-4d95-8838-7f459ebbc891\r
    client-secret: \${GRAPH_CLIENT_SECRET}   # 環境變數注入，不可明文寫入\r
    # 必須使用已獲 Exchange Online 授權的外寄信箱\r
    sender-address: \${GRAPH_SENDER_ADDRESS}\r
    scope: https://graph.microsoft.com/.default\r
\r
scheduling:\r
  mail:\r
    enabled: false   # SIT 預設關閉，避免誤發信\r
\`\`\`\r
\r
### 排程開關說明\r
\r
| \`scheduling.mail.enabled\` | 效果 |\r
|---|---|\r
| \`true\` | 排程啟動，自動掃描 \`MAIL_INFO\` 並寄信 |\r
| \`false\` | 排程不啟動，信件會寫入 DB 但不會寄出 |\r
\r
---\r
\r
## 6. 核心元件說明\r
\r
### GraphTokenService\r
\r
Token Endpoint：\`https://login.microsoftonline.com/{tenantId}/oauth2/v2.0/token\`\r
\r
- Token 到期前 60 秒自動重新取得\r
- 收到 401 時呼叫 \`clearCache()\` 清除快取後重試一次\r
- 不可將 access token 完整寫入 log\r
\r
### GraphMailRequestFactory\r
\r
| \`MailInfo\` 欄位 | Graph API 對應 |\r
|---|---|\r
| \`mailSubject\` | \`message.subject\` |\r
| \`mailContent\` | \`message.body.content\`，自動判斷 HTML / Text |\r
| \`mailTo\` | \`message.toRecipients\`，逗號分隔，自動去重 |\r
| \`mailCc\` | \`message.ccRecipients\` |\r
| \`mailBcc\` | \`message.bccRecipients\` |\r
| 附件（DB） | \`message.attachments\`，base64 編碼 |\r
\r
### GraphMailSender\r
\r
\`\`\`text\r
取得 token → 呼叫 Graph API\r
    → 若 401 → clearCache() → 重新取 token → 重試一次\r
    → 若成功 → 回傳成功\r
    → 若其他錯誤 → 拋出 GraphMailException\r
\`\`\`\r
\r
---\r
\r
## 7. 寄信執行流程\r
\r
### Step 1：業務層寫入 MAIL_INFO\r
\r
\`\`\`java\r
// 方式 A：直接 apply，不需要 ID\r
MailInfo mailInfo = new MailInfo();\r
mailInfo.setMailTo("receiver@example.com");\r
mailInfo.setMailSubject("信件主旨");\r
mailInfo.setMailContent("<p>信件內容</p>");\r
databaseMailService.apply(mailInfo);\r
\r
// 方式 B：applyReturnId，需要後續處理附件時使用\r
databaseMailService.applyReturnId(mailInfo);\r
// mailInfo.getId() 已有值，可用來新增附件記錄\r
\`\`\`\r
\r
### Step 2：排程自動寄信\r
\r
| 排程 | 職責 |\r
|---|---|\r
| 每 20 秒 | \`produceQueue()\` 從 DB 撈 \`status='N'\` 的信放入 Queue |\r
| 每 30 秒 | \`consumeQueue()\` 從 Queue 取信，呼叫 \`GraphMailSender.send()\` |\r
| 寄送成功 | 更新 \`MAIL_INFO.status = 'Y'\` |\r
| 寄送失敗 | 記錄 log，不影響其他信件繼續處理 |\r
\r
### Step 3：確認寄出\r
\r
\`\`\`sql\r
SELECT ID, MAIL_TO, MAIL_CC, MAIL_SUBJECT, STATUS, CREATION_DATE, MODIFY_DATE\r
FROM MAIL_INFO\r
ORDER BY CREATION_DATE DESC;\r
-- STATUS: N=待寄出 / Y=已寄出 / X=已作廢\r
\`\`\`\r
\r
---\r
\r
## 8. 新增寄信功能實作順序\r
\r
**Step 1** — 確認寄信觸發點（哪個業務事件需要寄信）\r
\r
**Step 2** — 確認收件人來源（TO / CC / BCC 從哪裡取得）；查無收件人時直接回傳訊息，不寫入 MAIL_INFO\r
\r
**Step 3** — 建立 MailInfo；\`mailTo\` 必填；CC 不可拆成沒有 TO 的獨立筆\r
\r
**Step 4** — 寫入 MAIL_INFO\r
\`\`\`java\r
databaseMailService.apply(mailInfo);           // 不需要 ID\r
databaseMailService.applyReturnId(mailInfo);   // 需要 ID（例如附件）\r
mailProcess.execute("TemplateName", dataMap);  // 使用信件模板\r
\`\`\`\r
\r
**Step 5** — 由排程自動寄出，業務功能不需直接呼叫 \`GraphMailSender\`\r
\r
**Step 6** — 驗證：MAIL_TO 正確、CC 未被拆成空 TO 資料、STATUS 由 N → Y、實際信箱收到信\r
\r
---\r
\r
## 9. 開發規範\r
\r
### 正確的 MailInfo 設定方式\r
\r
\`\`\`java\r
// ✅ 正確：一筆 MailInfo，TO 和 CC 寫在同一筆\r
MailInfo mailInfo = new MailInfo();\r
mailInfo.setMailTo("receiver@example.com");\r
mailInfo.setMailCc("cc@example.com");\r
databaseMailService.setCommonMailInfo(mailInfo);\r
databaseMailService.apply(mailInfo);\r
\`\`\`\r
\r
\`\`\`java\r
// ❌ 錯誤：將 CC 拆成獨立一筆，且沒有 mailTo\r
// → mailTo=null 的那筆永遠寄不出去，排程無限重試！\r
MailInfo ccMailInfo = new MailInfo();\r
ccMailInfo.setMailCc("cc@example.com");\r
databaseMailService.apply(ccMailInfo);\r
\`\`\`\r
\r
### 防呆規範（必須加入）\r
\r
\`\`\`java\r
// 防呆1：查無收件對象時，提早回傳\r
if (receiverList == null || receiverList.isEmpty()) {\r
    log.warn("查無符合條件的收件者，不寄出任何信件");\r
    return ReturnMessage.getFailedInstance("查無符合條件的收件者，未寄出任何信件", null);\r
}\r
\r
// 防呆2：信箱為空時跳過\r
for (Receiver receiver : receiverList) {\r
    if (StringUtils.isBlank(receiver.getEmail())) {\r
        log.warn("帳號={} 信箱為空，跳過寄信", receiver.getAccount());\r
        continue;\r
    }\r
}\r
\`\`\`\r
\r
---\r
\r
## 10. 常見錯誤與排除方式\r
\r
### Graph API 錯誤碼\r
\r
| HTTP 狀態碼 | 常見原因 | 建議處理 |\r
|---|---|---|\r
| \`400 Bad Request\` | request body 格式錯誤、收件人格式錯誤、附件 base64 錯誤 | 檢查 GraphMailRequestFactory 產出的 JSON、收件人 email、附件內容 |\r
| \`401 Unauthorized\` | access token 遺失 / 過期 / 無效，或 client-secret 錯誤 | 確認 tenant-id / client-id / client-secret；系統自動重試一次 |\r
| \`403 Forbidden\` | Mail.Send／Admin Consent 不足，或 sender mailbox 未獲 Exchange Online 外寄授權 | 同時確認 Azure App Registration 權限與 sender mailbox 的 Exchange 外寄授權 |\r
| \`404 Not Found\` | sender mailbox 不存在或 sender address 錯誤 | 確認 sender-address 是否為可寄信的 Exchange mailbox |\r
| \`429 Too Many Requests\` | 短時間內請求過多，Graph API 節流 | 依 Retry-After 秒數等待後重試 |\r
| \`500 / 502 / 503 / 504\` | Microsoft Graph 或 Microsoft 365 服務端暫時異常 | retry with backoff；持續發生請資訊部門確認服務狀態 |\r
\r
### 排程無限重試（mailTo=null）\r
\r
\`\`\`sql\r
-- 查看待寄出記錄\r
SELECT ID, MAIL_TO, MAIL_CC, STATUS, CREATION_DATE\r
FROM MAIL_INFO\r
WHERE STATUS = 'N'\r
ORDER BY CREATION_DATE DESC;\r
\r
-- 確認是異常資料後，將其作廢（建議加日期條件）\r
UPDATE MAIL_INFO\r
SET STATUS = 'X', MODIFY_USER = 'MANUAL_CANCEL', MODIFY_DATE = GETDATE()\r
WHERE STATUS = 'N'\r
  AND CREATION_DATE >= '2026-05-07';\r
\`\`\`\r
\r
---\r
\r
## 11. 資安注意事項\r
\r
| 項目 | 規範 |\r
|---|---|\r
| \`client-secret\` | 🔴 絕對不可 commit 進 Git |\r
| \`access_token\` | 🔴 不可完整寫入 log |\r
| \`application-local.yml\` | 已加入 \`.gitignore\`，本機設定不會上傳 |\r
| \`GraphManualIntegrationTest.java\` | 若含明文 secret，應加入 \`.gitignore\` |\r
| SIT / UAT 的 secret | 透過環境變數 \`\${GRAPH_CLIENT_SECRET}\` 注入，由 IT / DevOps 設定 |\r
| 完整憑證清單 | 參閱 **azure_graph_mail_server_credentials_inventory_full.md**，向 **PG Leader 或 PM** 取得 |\r
\r
---\r
\r
## 12. 同事交接清單\r
\r
| 資訊 | 說明 | 建議窗口 |\r
|---|---|---|\r
| Client Secret / 用戶端認證 | 實際填入 client-secret 的值 | 負責人、資訊部門 |\r
| SIT / UAT \`GRAPH_CLIENT_SECRET\` 設定 | 部署環境的 secret 注入 | IT / DevOps |\r
| Mail.Send Admin Consent | 確認 Azure 權限已核准 | 資訊部門 / Azure AD 管理者 |\r
| Sender mailbox 狀態 | 確認寄件信箱存在且可使用 | 資訊部門 / Exchange 管理者 |\r
| 排程開關 | 確認各環境是否允許自動寄信 | PM / SA / IT / DevOps |\r
\r
---\r
\r
## 13. 測試驗收記錄\r
\r
| 階段 | 測試類別 | 日期 | 結果 |\r
|---|---|---|---|\r
| Phase 1：取得 OAuth Token | \`GraphTokenServiceCacheTest\`（2 tests） | 2026-05-06 | ✅ Token 取得成功，快取機制正常 |\r
| Phase 2：完整寄信測試 | \`GraphManualIntegrationTest\` | 2026-05-07 | ✅ 202 Accepted，收件信箱確認收到 |\r
| 整合測試：sendMailToUnit | \`POST /QSP042b02/sendMailToUnit\` | 2026-05-07 | ✅ 寄出完成，CC Bug 已修正，防呆已新增 |\r
\r
> \`sendMailToUnit\` 是本次驗收使用的業務 API 範例，後續其他寄信功能仍應沿用相同的共用流程。\r
\r
---\r
\r
## 14. 本機寄信測試注意事項\r
\r
### 14.1 寄件者與收件者\r
\r
目前 \`NCATEST@iisigroup.com\` 在 Exchange Online **沒有被授權作為外寄寄件者**。若將它設為\r
\`microsoft.graph.sender-address\`，即使 OAuth Token 與 Graph API \`Mail.Send\` 權限正常，\r
Exchange Online 仍可能阻擋寄送。\r
\r
本機測試建議：\r
\r
- **寄件者（sender-address）**：改成測試人員自己的、已獲外寄授權的公司信箱。\r
- **收件者（MAIL_TO）**：可以維持原本的測試帳號／測試信箱。\r
- 測試完成後，還原個人本機設定；不可把個人信箱或本機 yml 設定 commit 進 Git。\r
- 若收到 \`403 Forbidden\`，除了檢查 App Registration 的 \`Mail.Send\`，還要確認 sender mailbox\r
  是否被 Exchange Online 授權作為外寄寄件者。\r
\r
### 14.2 暫時排除既有待寄信件\r
\r
為避免測試自己的寄信功能時，排程同時寄出其他既有 \`STATUS='N'\` 信件，可以先記錄所有 ID，\r
再將它們暫時標記為 \`X\`。\`X\` 代表「作廢／排除」，**不是已發送**；已發送狀態是 \`Y\`。\r
\r
> ⚠️ 必須先保存步驟 1 的 \`CNT\` 與 \`ID_LIST\`，確認保存成功後才能執行步驟 2。\r
> 所有步驟必須在同一個測試環境資料庫執行；測試結束後只還原原先保存的 ID。\r
\r
\`\`\`sql\r
-- 步驟 1：撈出並保存既有待寄資料的筆數與 ID 清單\r
SELECT COUNT(*) AS CNT,\r
       STRING_AGG(CAST(ID AS VARCHAR(MAX)), ',') AS ID_LIST\r
FROM dbo.MAIL_INFO\r
WHERE STATUS = 'N';\r
\r
-- 步驟 2：確認 CNT 與 ID_LIST 已複製存檔後，暫時排除既有待寄資料\r
DECLARE @EXPECTED_COUNT INT = 貼上步驟 1 的 CNT;\r
BEGIN TRANSACTION;\r
\r
UPDATE dbo.MAIL_INFO\r
SET STATUS = 'X'\r
WHERE STATUS = 'N';\r
\r
IF @@ROWCOUNT <> @EXPECTED_COUNT\r
BEGIN\r
    ROLLBACK;\r
    THROW 50001, '排除筆數與步驟 1 的 CNT 不一致，已回滾', 1;\r
END;\r
\r
COMMIT;\r
\r
-- 步驟 3：測試結束後，只還原步驟 1 保存的 ID\r
DECLARE @EXPECTED_COUNT INT = 貼上步驟 1 的 CNT;\r
BEGIN TRANSACTION;\r
\r
UPDATE dbo.MAIL_INFO\r
SET STATUS = 'N'\r
WHERE ID IN (貼上步驟 1 的 ID_LIST)\r
  AND STATUS = 'X';\r
\r
IF @@ROWCOUNT <> @EXPECTED_COUNT\r
BEGIN\r
    ROLLBACK;\r
    THROW 50002, '還原筆數與步驟 1 的 CNT 不一致，已回滾', 1;\r
END;\r
\r
COMMIT;\r
\`\`\`\r
\r
若 \`UPDATED_COUNT\`／\`RESTORED_COUNT\` 與原 \`CNT\` 不一致，應先 \`ROLLBACK\` 並重新確認環境、ID清單\r
與資料狀態，不可直接擴大 UPDATE 條件。\r
\r
---\r
\r
> 💡 **一句話總結：** 後續任何需要寄信的業務功能，建立 \`MailInfo\` 並寫入 \`MAIL_INFO\`，由排程與 \`GraphMailSender\` 統一透過 Microsoft Graph API 寄送即可，不需在各業務 API 中自行呼叫 Graph API 或取得 OAuth Token。\r
`,Jv=`# 頁面權限\r
\r
> 建立日期：2026-05-08\r
> 適用：所有後端工程師，包含接手新功能開發者\r
\r
---\r
\r
## 目錄\r
\r
1. 整體架構\r
2. 核心資料表\r
3. 角色（Role）系統\r
4. URI 比對規則（normalization）\r
5. 快取機制\r
6. 新增頁面權限 SOP（Step 1～5）\r
7. VISIBILITY vs RDSYS_PERMISSION_USER 使用時機\r
8. 前端權限與頁面路由對應機制\r
9. 常見錯誤排查\r
10. 異動驗證 Checklist\r
11. 主要程式碼位置速查\r
12. 個人權限設定檔連動（RDSYS_PERMISSION_SETUP）\r
13. 「帳號功能權限設定」能改什麼、不能改什麼\r
\r
---\r
\r
## 1. 整體架構\r
\r
\`\`\`text\r
HTTP 請求\r
    │\r
    ▼\r
[1] JwtTokenFilter              → 驗證 JWT Token，解析使用者身份，注入 SecurityContext\r
    │\r
    ▼\r
[2] Spring Security             → 確認使用者是否已登入（hasAnyAuthority 規則）\r
    │\r
    ▼\r
[3] WebUriAuthorizationFilter   → 比對請求 URI 與使用者角色擁有的 FUNC_CODE，決定是否放行\r
    │\r
    ▼\r
[4] Controller / Service        → 業務邏輯內部可再依角色細分行為（如 isRdssOffice()）\r
\`\`\`\r
\r
---\r
\r
## 2. 核心資料表\r
\r
### RDSYS_PERMISSION（功能頁面主檔）\r
\r
Entity：\`moi.rdss.platform.entity.RdsysPermission\`\r
\r
| 欄位 | 型別 | 說明 |\r
|---|---|---|\r
| \`SN\` | DECIMAL(10) | 主鍵，流水號 |\r
| \`FUNC_CODE\` | VARCHAR(15) | 功能代碼（如 QSP042B02）— 核心欄位 |\r
| \`ACTION_PATH\` | NVARCHAR(60) | 功能路徑，對應前端頁面路由。格式 \`/{模組前綴}/{頁面名稱}Action.do\`，前端去掉 \`Action.do\` 後與路由比對（第 8 節）。上層選單填 NULL |\r
| \`NAME_TEXT\` | NVARCHAR(80) | 選單顯示名稱 |\r
| \`PARENT_SN\` | DECIMAL(10) | 上層選單的 SN（NULL 表示根節點） |\r
| \`ITEM_ORDER\` | DECIMAL(6) | 選單排序 |\r
| \`VISIBILITY\` | DECIMAL(1) | 全域顯示開關：1 = 開放，0 = 全域關閉 |\r
| \`LINK_DISABLE\` | DECIMAL(1) | 連結是否停用 |\r
| \`CERT_USAGE\` | DECIMAL(2) | 是否啟用憑證：0=否，1=是，-1=強制 |\r
\r
### RDSYS_PERMISSION_USER（角色與功能對應表）\r
\r
Entity：\`moi.rdss.platform.entity.RdsysPermissionUser\`\r
\r
> ⚠️ 重要：\r
> - \`ACCOUNT\` 欄位儲存字串 \`'NULL'\`（4個字元），不是 SQL NULL，代表「適用整個 USER_TYPE」\r
> - \`S_TIME_ZONE\` / \`E_TIME_ZONE\` 為 NOT NULL 欄位，無時區限制時必須填字串 \`'NULL'\`\r
\r
| 欄位 | 說明 |\r
|---|---|\r
| \`PERMISSION_SN\` | 對應 RDSYS_PERMISSION.SN |\r
| \`USER_TYPE\` | 角色代碼，對應 Role enum 的 accType |\r
| \`ACCOUNT\` | 字串 \`'NULL'\` = 角色預設權限；填實際帳號 = 個人特殊權限 |\r
| \`START_TIME\` / \`STOP_TIME\` | 權限起迄時間（可為 SQL NULL） |\r
| \`S_TIME_ZONE\` / \`E_TIME_ZONE\` | NOT NULL 欄位，無時區限制時填字串 \`'NULL'\` |\r
\r
### RDSYS_PERMISSION_SETUP（個人權限設定檔）\r
\r
Entity：\`moi.rdss.platform.entity.RdsysPermissionSetup\`\r
\r
後台「系統管理 > 帳號管理 > 帳號功能權限設定」的勾選資料，使用者也稱「功能權限表」。只記個人授權，不記角色授權、功能角色、起訖時間。\r
\r
| 欄位 | 說明 |\r
|---|---|\r
| \`ACCOUNT\` | 帳號（主鍵之一） |\r
| \`FUNC_CODE\` | 功能代碼（主鍵之一）。靠它對回 \`RDSYS_PERMISSION\`，所以功能代碼必須唯一 |\r
| \`ACTION_PATH\` | 功能路徑，\`RDSYS_PERMISSION\` 同代碼那一筆的複本。只用在下載檔與「系統權限資料重設」的差異比對 |\r
| \`NAME_TEXT\` | 功能名稱，用途同上 |\r
\r
> ⚠️ 畫面「儲存」與「系統權限資料重設」都會依這張表重建 \`RDSYS_PERMISSION_USER\` 的個人授權。改個人授權、功能代碼、頁面名稱或路徑時，要依第 12 節一起改這張表。\r
\r
---\r
\r
## 3. 角色（Role）系統\r
\r
位置：\`moi.rdss.platform.enumeration.Role\`\r
\r
### 主要角色（RoleType = T）\r
\r
| accType | Role 名稱 | 說明 |\r
|---|---|---|\r
| 2 | ROLE_NCA | 研發替代役管理帳號 |\r
| 3 | ROLE_NCA_DIRECTOR | 役政司主管帳號 |\r
| 4 | ROLE_COMPANY | 用人單位 |\r
| 11 | ROLE_STUDENT | 學生 |\r
| 14 | ROLE_COMPANY_ASKING | 員額申請單位 |\r
| 17 | ROLE_RDSS_OFFICE | 專案辦公室 |\r
| 18 | ROLE_RDSSMAN | 研發替代役男 |\r
| 21 | ROLE_RDSS_OFFICE_PARTNER | 合作單位 |\r
| 23 | ROLE_NCA_NORMAL | 內政部一般帳號 |\r
\r
### 功能權限角色（RoleType = F）\r
\r
| accType | Role 名稱 | 說明 |\r
|---|---|---|\r
| 29 | ROLE_RDSS_OFFICE_SYSOP | 專案辦公室系統管理人員 |\r
| 30 | ROLE_RDSS_OFFICE_ADMIN | 專案辦公室管理人員 |\r
| 60 | ROLE_REC_UNIT | 收件執行單位 |\r
| 61 | ROLE_EXAM_HANDLE_UNIT | 審查作業執行單位 |\r
| 90 | ROLE_RFM_ADMIN | 基金管理負責人 |\r
| 181 | ROLE_QSP_ADMIN | 帳號啟用權限 |\r
\r
---\r
\r
## 4. URI 比對規則（normalization）\r
\r
\`WebUriAuthorizationFilter\` 將請求 URI 正規化後，與 FUNC_CODE 前 6 碼做 \`startsWith\` 比對。\r
\r
> ⚠️ 關鍵：只取 FUNC_CODE 前 6 碼，代表同模組下所有子頁面共用模組前綴授權。\r
>\r
> ⚠️ 個人權限限制：目前 \`RdsysPermissionRepository.selectFunctionCodeByRole\` 只依\r
> \`RDSYS_PERMISSION_USER.USER_TYPE\` 查 FUNC_CODE，沒有依 \`ACCOUNT\` 過濾。\r
> 個人 \`ACCOUNT\` 權限可以控制 \`/RDP022A01/permission\` 的 menu，但同一筆資料的\r
> FUNC_CODE 可能被相同 USER_TYPE 的其他帳號用於 URI 放行。需要逐帳號 API 隔離時，\r
> 必須同步改為帳號感知的授權查詢與快取鍵，不能只調整 DB。\r
\r
\`\`\`java\r
// 例：/adm_011b04/showPermissions\r
// 1. 去除開頭 '/'   → adm_011b04/showPermissions\r
// 2. 轉大寫         → ADM_011B04/SHOWPERMISSIONS\r
// 3. 去除第 4 位 '_' → ADM011B04/SHOWPERMISSIONS\r
// 比對 FUNC_CODE 前 6 碼：ADM011 → startsWith 符合 ✅\r
\r
private String normalization(String str) {\r
    StringBuilder sb = new StringBuilder(StringUtils.upperCase(str));\r
    if (sb.length() > 1 && sb.charAt(0) == '/') sb.deleteCharAt(0);\r
    if (sb.length() > 3 && sb.charAt(3) == '_') sb.deleteCharAt(3);\r
    return sb.toString();\r
}\r
\`\`\`\r
\r
---\r
\r
## 5. 快取機制\r
\r
> ⚠️ \`functionCodesCacheStore\` 過期時間為 **7 天**，登出登入不會清除。\r
> 修改 \`RDSYS_PERMISSION_USER\` 後，必須重啟服務（Jenkins 重新部署）才會生效。\r
\r
| 快取 | Key | Value | 用途 |\r
|---|---|---|---|\r
| \`authenticationCacheStore\` | account | Authentication | 快取使用者 Authentication |\r
| \`functionCodesCacheStore\` | role (accType string) | List\\<String\\> | 快取每個 Role 對應的 FUNC_CODE 前 6 碼 |\r
\r
---\r
\r
## 6. 新增頁面權限 SOP\r
\r
### Step 1　確認 FUNC_CODE 命名\r
\r
格式：\`{模組前綴 3碼}{功能群組 3碼}{頁面代碼 3碼}\`，例如 \`QSP042B03\`\r
\r
| 前綴 | 模組說明 |\r
|---|---|\r
| RDP | 一般公開頁面 |\r
| ADM | 行政管理 |\r
| PNR | 員額申請／審查 |\r
| QSP | 甄選作業 |\r
| REM | 役男管理 |\r
| MTM | 管訓作業 |\r
| PTM | 役男薪資 |\r
| AEP | 績效評核 |\r
| RFM | 基金管理 |\r
\r
情境 B — 查詢未使用群組代碼：\r
\r
\`\`\`sql\r
SELECT DISTINCT SUBSTRING(FUNC_CODE, 1, 6) AS GROUP_CODE\r
FROM RDSYS_PERMISSION\r
WHERE FUNC_CODE LIKE 'QSP%'\r
ORDER BY GROUP_CODE;\r
\`\`\`\r
\r
### Step 2　在 RDSYS_PERMISSION 新增頁面資料\r
\r
> ⚠️ \`ACTION_PATH\` 照第 8 節的格式填 \`/{模組前綴}/{頁面名稱}Action.do\`，由前端資料夾結構決定，填之前先跟前端確認。填成功能代碼的值（例 \`QSP042B03\`）前端永遠比對不到，會顯示 403。\r
> 例外：只用來放行 API、不顯示在選單的隱藏列（\`VISIBILITY = 0\`，例 SN 548～550），前端不會用它開頁面，\`ACTION_PATH\` 可以照舊填功能代碼的值。\r
> **注意**：後端 \`normalization\` 比對的對象是實際 HTTP 請求 URI（即 Controller 的 \`@RequestMapping\` 路徑），不是 \`ACTION_PATH\` 欄位本身。API 回 403 的直接原因是 Controller 路徑未對應 FUNC_CODE；頁面一進去就 403 才是 ACTION_PATH 填錯。\r
\r
\`\`\`sql\r
SELECT MAX(SN) FROM RDSYS_PERMISSION;\r
SELECT * FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03';\r
\r
INSERT INTO RDSYS_PERMISSION (\r
    SN, FUNC_CODE, ACTION_PATH, NAME_TEXT, DESCRIPTION,\r
    PARENT_SN, ITEM_ORDER, VISIBILITY, LINK_DISABLE, LINK_PARAMETER, CERT_USAGE\r
) VALUES (\r
    999,\r
    'QSP042B03',\r
    '/qsp/qsp042b03Action.do',  -- ★ ACTION_PATH 照第 8 節格式，由前端資料夾結構決定\r
    '新頁面名稱', '功能說明文字',\r
    (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B02'),\r
    10, 1, 0, NULL, 0\r
);\r
\`\`\`\r
\r
### Step 3　在 RDSYS_PERMISSION_USER 新增角色權限\r
\r
\`\`\`sql\r
SELECT * FROM RDSYS_PERMISSION_USER\r
WHERE PERMISSION_SN = (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03')\r
  AND USER_TYPE = 17;\r
\r
INSERT INTO RDSYS_PERMISSION_USER (\r
    PERMISSION_SN, USER_TYPE, ACCOUNT, START_TIME, STOP_TIME, S_TIME_ZONE, E_TIME_ZONE\r
) VALUES (\r
    (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03'),\r
    17, 'NULL', NULL, NULL, 'NULL', 'NULL'\r
);\r
\`\`\`\r
\r
### Step 4　建立 Controller\r
\r
\`\`\`java\r
// normalization('/QSP042B03/queryList') → 'QSP042B03/QUERYLIST'\r
// findFunctionCodesByRole 回傳前 6 碼：'QSP042'\r
// startsWith 符合 ✅\r
\r
@RestController\r
@RequestMapping("/QSP042B03")\r
public class Qsp042b03Controller {\r
    @PostMapping("/queryList")\r
    public ResponseEntity<?> queryList(...) { ... }\r
}\r
\`\`\`\r
\r
### Step 5　Service 內的角色細分（選用）\r
\r
\`\`\`java\r
AccountDetails accountDetails = (AccountDetails) authentication.getPrincipal();\r
\r
if (accountDetails.isRdssOffice()) {\r
    // 專案辦公室：可看全部資料\r
} else if (accountDetails.isNCAAccount()) {\r
    // 役政司：只能看自己管轄的資料\r
}\r
\`\`\`\r
\r
---\r
\r
## 7. VISIBILITY vs RDSYS_PERMISSION_USER 使用時機\r
\r
| 需求 | 應調整的位置 |\r
|---|---|\r
| 讓某個角色看不到某頁面 | 刪除 RDSYS_PERMISSION_USER 中該角色的對應資料 |\r
| 讓某個特定帳號才能看到 | 在 RDSYS_PERMISSION_USER 中加入指定 ACCOUNT，並在 RDSYS_PERMISSION_SETUP 加同帳號、同 FUNC_CODE 一筆（第 12 節） |\r
| 收回某個帳號的個人授權 | 刪除 RDSYS_PERMISSION_USER 中該帳號的對應資料，並刪 RDSYS_PERMISSION_SETUP 同帳號、同 FUNC_CODE 那一筆（第 12 節） |\r
| 讓所有角色都看不到（暫停功能） | 將 RDSYS_PERMISSION.VISIBILITY 設為 0 |\r
| 恢復頁面可見 | 將 RDSYS_PERMISSION.VISIBILITY 設為 1，並確認 RDSYS_PERMISSION_USER 有對應資料 |\r
\r
> 🔴 不要用 \`VISIBILITY = 0\` 調整單一角色權限，這是全域關閉。\r
\r
---\r
\r
## 8. 前端權限與頁面路由對應機制\r
\r
### 整體流程\r
\r
\`\`\`text\r
登入\r
 ↓\r
後端 /RDP022A01/permission 回傳 permissions 陣列\r
 ↓\r
前端將每筆 actionPath 轉換成 href（存入 Local Storage）\r
 ↓\r
使用者進入任一頁面\r
 ↓\r
前端比對 href === 當前路由路徑\r
 ↓\r
相符 → 有權限；不符 → 顯示 403\r
\`\`\`\r
\r
### 前端轉換邏輯（src/store/auth.js）\r
\r
\`\`\`js\r
href: permission.actionPath?.replace('Action.do', '')\r
\r
hasPermission = path =>\r
  flattenMenus.some(({ href }) => href === path)\r
\`\`\`\r
\r
### 前端路由產生規則（unplugin-vue-router File-based Routing）\r
\r
| 前端檔案位置 | 自動產生路由 |\r
|---|---|\r
| \`src/private/std/studentResumeQuery/index.vue\` | \`/std/studentResumeQuery\` |\r
| \`src/private/work/personQuery/index.vue\` | \`/work/personQuery\` |\r
| \`src/private/test/tst001a01/index.vue\` | \`/test/tst001a01\` |\r
\r
### 後端 actionPath 填寫規則\r
\r
格式：\`/{模組前綴}/{頁面名稱}Action.do\`，replace 後必須與前端路由**完全相符**。\r
\r
| 後端 actionPath | replace 後 | 對應前端檔案 |\r
|---|---|---|\r
| \`/std/studentResumeQueryAction.do\` | \`/std/studentResumeQuery\` | \`src/private/std/studentResumeQuery/index.vue\` |\r
| \`/work/personQueryAction.do\` | \`/work/personQuery\` | \`src/private/work/personQuery/index.vue\` |\r
| \`/test/tst001a01Action.do\` | \`/test/tst001a01\` | \`src/private/test/tst001a01/index.vue\` |\r
\r
### 現有模組前綴對照表\r
\r
| 模組前綴 | 對應功能 |\r
|---|---|\r
| \`/admin\` | 系統管理 |\r
| \`/aep\` | 管考獎懲 |\r
| \`/auth\` | 帳號驗證 |\r
| \`/info\` | 資訊需求 |\r
| \`/mtm\` | 受訓管理 |\r
| \`/pnask\` | 員額申請 |\r
| \`/pnexam\` | 員額審查 |\r
| \`/qsp\` | 甄選作業 |\r
| \`/rem\` | 成效管理 |\r
| \`/rfm\` | 基金管理 |\r
| \`/std\` | 甄選 / 學生 |\r
| \`/work\` | 役男管理 |\r
| \`/test\` | 測試用（需同步更新 authPaths） |\r
\r
### actionPath 常見錯誤\r
\r
\`\`\`text\r
// ❌ 後端 actionPath = "TST001A01"\r
"TST001A01" → replace 後仍為 "TST001A01"（無 / 開頭）→ 永遠比對不到 → 403\r
\r
// ✅ 後端 actionPath = "/test/tst001a01Action.do"\r
"/test/tst001a01Action.do" → replace 後為 "/test/tst001a01" → 符合前端路由 → 通過\r
\`\`\`\r
\r
修正後同步事項：\r
1. 後端將 \`actionPath\` 改為正確格式\r
2. 前端建立對應路由檔案\r
3. 前端 \`src/router/index.js\` 的 \`authPaths\` 加入新模組前綴\r
4. **必須重新登入**以刷新 Local Storage 中的 permissions 快取\r
\r
---\r
\r
## 9. 常見錯誤排查\r
\r
| 症狀 | 可能原因 | 解法 |\r
|---|---|---|\r
| DB 設定正確但仍 403 | Controller \`@RequestMapping\` 路徑未對應 FUNC_CODE | normalization 比對的是請求 URI，Controller 路徑必須使 \`normalization(URI).startsWith(funcCode前6碼)\` 成立。ACTION_PATH 管的是前端頁面能不能開（第 8 節），兩者各自維護 |\r
| DB 設定正確但仍 403 | 快取尚未清除 | functionCodesCacheStore 過期 7 天，需重啟服務 |\r
| DB 設定正確但仍 403 | ACCOUNT 填的是 SQL NULL | 應填字串 \`'NULL'\`（4個字元） |\r
| DB 設定正確但仍 403 | VISIBILITY = 0 | 全域關閉，將 VISIBILITY 改回 1 |\r
| Menu Tree 沒有顯示新頁面 | VISIBILITY 或 RDSYS_PERMISSION_USER 未設定 | 確認 VISIBILITY = 1 且有對應角色資料 |\r
| 前端一直 403 | actionPath 無 \`/\` 開頭 | 後端改為 \`/模組/頁面Action.do\` 格式 |\r
| 前端一直 403 | 新模組未加入 authPaths | 前端 \`src/router/index.js\` 補上新模組前綴 |\r
| 後端改了但前端還是舊權限 | permissions 快取於 Local Storage | 必須重新登入 |\r
| SQL 給的個人授權過一陣子不見了，或已收回的頁面又出現 | 有人在「帳號功能權限設定」按了儲存或確定重設，系統依 RDSYS_PERMISSION_SETUP 重建了個人授權 | 依第 12 節把設定檔與實際授權對齊；以後改個人授權一律同包連動設定檔 |\r
| 個人 menu 已隱藏，但同類型其他帳號仍可呼叫 API | FUNC_CODE 授權只依 USER_TYPE，未依 ACCOUNT 過濾 | 修改後端為帳號感知授權，並調整 functionCodes 快取 key |\r
\r
---\r
\r
## 10. 異動驗證 Checklist\r
\r
\`\`\`sql\r
SELECT * FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03';\r
SELECT * FROM RDSYS_PERMISSION_USER\r
WHERE PERMISSION_SN = (SELECT SN FROM RDSYS_PERMISSION WHERE FUNC_CODE = 'QSP042B03');\r
\`\`\`\r
\r
- 以目標角色帳號登入，確認 Menu Tree 是否顯示新頁面\r
- 直接輸入完整 URL，確認是否可進入（不被 403 擋住）\r
- 以無授權角色嘗試存取，確認是否回傳 403\r
- 若使用個人 \`ACCOUNT\` 權限，必須再用同 USER_TYPE 的另一帳號直接呼叫 API，確認不會因角色 FUNC_CODE 外溢而被放行\r
- 若動到個人授權、FUNC_CODE、頁面名稱或路徑：\`02_verification.sql\` 的設定檔一致性段回 \`PASS\`；\`setup_consistency_check.sql\`（下載包的 \`assets/permission/\`）異動後的落差不比異動前多（第 12 節）\r
- 若動到個人授權：後台「帳號功能權限設定」打開受影響帳號的編輯畫面，勾選要與實際授權一致。只看，不按儲存，也不按「確定重設」\r
- 確認快取是否需要清除（測試環境若未重啟，可能使用舊快取）\r
- 若有新增 API endpoint，確認 normalization 規則可正確比對\r
- 前端確認 \`actionPath\` 格式、\`authPaths\`、路由檔案三者一致\r
- 重新登入刷新 permissions 快取後再次驗證\r
\r
---\r
\r
## 11. 主要程式碼位置速查\r
\r
| 元件 | 路徑 |\r
|---|---|\r
| 安全設定入口 | \`config/SecurityConfig.java\` |\r
| JWT 解析 Filter | \`config/filter/JwtTokenFilter.java\` |\r
| URI 權限 Filter | \`config/filter/WebUriAuthorizationFilter.java\` |\r
| 授權核心 Service | \`service/AuthorizationService.java\` |\r
| 使用者載入 Service | \`service/AuthenticationService.java\` |\r
| 使用者詳細資料模型 | \`model/AccountDetails.java\` |\r
| 角色 Enum | \`enumeration/Role.java\` |\r
| 免驗證路徑清單 | \`Constants.java\` |\r
| 頁面主檔 Entity | \`entity/RdsysPermission.java\` |\r
| 角色權限對應 Entity | \`entity/RdsysPermissionUser.java\` |\r
| 角色權限查詢（核心 SQL） | \`repository/impl/RdsysPermissionRepositoryCustImpl.java\` |\r
| 帳號角色查詢 | \`repository/AccountRepository.java → selectRolesByAccount\` |\r
| 權限管理後台 | \`service/adm/Adm011b04Service.java\` |\r
| 前端權限 store | \`src/store/auth.js\` |\r
| 前端路由保護設定 | \`src/router/index.js → authPaths\` |\r
| 個人權限設定檔（存檔、重設、差異比對） | \`service/adm/Adm011b04Service.java\`（\`updateRoleAndPermission\`、\`resetPermissions\`、\`getToEditAccount\`）、\`repository/RdsysPermissionUserRepository.java\`（\`insertFromPermissionSetup\`）、\`RdsysPermissionRepositoryCustImpl.getDiffInfo\` |\r
\r
---\r
\r
## 12. 個人權限設定檔連動（RDSYS_PERMISSION_SETUP）\r
\r
> 2026-12-03 定。作業規則同步寫在 \`RDSS_Agent_Rules\\04-page-permission-sql.md\`；交付包檢查工具 \`dba_package.py check\` 會擋沒寫「設定檔連動」段的權限包。\r
\r
### 為什麼要連動\r
\r
後台「系統管理 > 帳號管理 > 帳號功能權限設定」有兩個動作會依設定檔重建個人授權：\r
\r
- 編輯畫面按「儲存」：先刪該帳號的設定檔與全部個人授權，再依畫面勾選重寫設定檔、依設定檔寫回個人授權並補上層選單（\`Adm011b04Service.updateRoleAndPermission\`）。\r
- 「系統權限資料重設」按「確定重設」：對設定檔有資料的帳號，刪個人授權後依設定檔重建（\`Adm011b04Service.resetPermissions\`）。\r
\r
編輯畫面的勾選是從設定檔帶出來的（\`getToEditAccount\`），不是從實際授權帶。所以：\r
\r
- 只改 \`RDSYS_PERMISSION_USER\`、沒改設定檔：下一次有人儲存或重設，這筆授權就被洗掉。\r
- 設定檔留著已收回的代碼：下一次有人儲存或重設，頁面就被加回去。\r
\r
### 三層定位\r
\r
不把三張表合成一張。三層各有各的正本，每次一起改、一起驗：\r
\r
| 層 | 表 | 管什麼 |\r
|---|---|---|\r
| 1 | \`RDSYS_PERMISSION\` | 選單與頁面 |\r
| 2 | \`RDSYS_PERMISSION_USER\`、\`RDSYS_USER_TO_RXLE\` | 誰看得到（實際生效） |\r
| 3 | \`RDSYS_PERMISSION_SETUP\` | 個人授權的鏡像，必須與第 2 層的個人授權一致 |\r
\r
設定檔只記「帳號＋功能代碼」，沒有角色授權、功能角色、起訖時間，不夠當唯一依據；但它是儲存與重設的來源，所以必須保持一致。\r
\r
### 哪些異動要連動\r
\r
「有路徑的頁面」指 \`RDSYS_PERMISSION.ACTION_PATH\` 有值的那一筆；上層選單的 \`ACTION_PATH\` 是 NULL。\r
\r
| 異動 | 設定檔要做什麼 |\r
|---|---|\r
| 新增個人授權（有路徑的頁面） | 同一包、同一交易新增同帳號、同代碼一筆 |\r
| 刪除個人授權（有路徑的頁面），含用刪個人授權的方式關閉頁面 | 同一包、同一交易刪除同帳號、同代碼那一筆 |\r
| 換 \`FUNC_CODE\` | 持有舊代碼的帳號逐筆對實際授權，決定補新代碼或不補，不整批換 |\r
| 改 \`NAME_TEXT\`、\`ACTION_PATH\` | 同步設定檔同代碼列中有值的名稱、路徑欄 |\r
| 只動角色授權（\`ACCOUNT = 'NULL'\`） | 不用 |\r
| 只動上層選單的個人授權 | 不用。儲存與重設會自動補上層 |\r
| 只改 \`VISIBILITY\`、排序、上層 | 不用 |\r
| 只動功能角色（\`RDSYS_USER_TO_RXLE\`） | 不用。但刪功能角色時，\`REL_UNIT\` 是 \`''\` 與 \`'NULL'\` 的列都要刪（畫面儲存只刪 \`''\`） |\r
| 審查委員（類型 12）等帶起訖時間的個人授權 | 絕對不寫進設定檔。重建時不帶起訖時間，寫進去就會變成永久授權 |\r
\r
### 寫法規則\r
\r
1. 授權異動與設定檔連動放在同一支 \`01_forward_*.sql\`、同一個交易。\r
2. 新增設定檔列的 \`ACTION_PATH\`、\`NAME_TEXT\`：\r
   - 原則上從 \`RDSYS_PERMISSION\` 同代碼那一筆帶入。\r
   - 該帳號既有設定列的這兩欄全部是 NULL 時，新列也先留 NULL，等存量對齊那一包一起補，避免同一個帳號出現一筆有值、其餘全空。\r
   - 該帳號既有設定列有值也有 NULL（混填）時，停下來列給負責人決定，不自己挑一種。\r
3. 帳號第一次寫入設定檔（原本沒有任何設定列）時：\r
   - 要把它現有全部「有路徑的頁面」個人授權一起寫進去，不只寫這次新增的那一筆；否則重設會把沒寫進去的授權刪掉。\r
   - 帳號有帶起訖時間的個人授權時，不寫設定檔，在執行單說明原因。\r
4. 換 \`FUNC_CODE\` 前，先確認新代碼在 \`RDSYS_PERMISSION\` 沒有其他列在用。\r
5. \`02_verification.sql\` 要有一段「本包動到的帳號與代碼，設定檔與實際個人授權一致」，不一致回 \`FAIL\`（範例見下方）。\r
6. 執行單要有「設定檔連動（權限包必填）」一段，二選一：\r
   - \`已連動：\` 寫哪些帳號、哪些代碼、新增或刪除幾筆。\r
   - \`免連動：\` 寫理由，理由只能是下列之一：\r
     - 只動角色授權\r
     - 只動上層選單\r
     - 只改顯示或排序\r
     - 只動功能角色\r
     - 審查委員程式管理授權\r
     - 設定檔無此代碼（附查詢筆數 0）\r
     - 設定檔名稱路徑欄為空（只改名稱或路徑時，設定檔同代碼列這兩欄全是 NULL）\r
7. 異動前、異動後各跑一次 \`setup_consistency_check.sql\`（下載包的 \`assets/permission/\` 有這支），把前後的落差總數寫進執行單。異動後的落差不能比異動前多。負責人另外把結果存 \`permission-control\\audits\\<YYYYMMDD>\\\`。\r
8. 權限表的寫入一律跑交付包的 forward（先 \`@Apply=0\`），不用 MCP 直接下 INSERT／UPDATE／DELETE。\r
\r
\`02_verification.sql\` 一致性段範例（唯讀；帳號清單用 \`VALUES\` 寫，不用 \`INSERT INTO\` 表變數，否則檢查工具會判成寫入）：\r
\r
\`\`\`sql\r
-- 設定檔連動。應該看到:CHECK_RESULT 以 PASS 開頭(每一組帳號＋代碼,實際有路徑頁面的個人授權與設定檔同時有或同時沒有)\r
SELECT CASE WHEN SUM(CASE WHEN X.HAS_GRANT<>X.HAS_SETUP THEN 1 ELSE 0 END)=0\r
            THEN 'PASS:設定檔與實際個人授權一致,共 '+CAST(COUNT(*) AS varchar(10))+' 組'\r
            ELSE 'FAIL:設定檔與實際個人授權不一致 '+CAST(SUM(CASE WHEN X.HAS_GRANT<>X.HAS_SETUP THEN 1 ELSE 0 END) AS varchar(10))+' 組' END AS CHECK_RESULT\r
FROM (SELECT V.ACCOUNT,V.FUNC_CODE,\r
       CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN\r
                         WHERE U.ACCOUNT=V.ACCOUNT AND P.FUNC_CODE=V.FUNC_CODE AND P.ACTION_PATH IS NOT NULL) THEN 1 ELSE 0 END AS HAS_GRANT,\r
       CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S\r
                         WHERE S.ACCOUNT=V.ACCOUNT AND S.FUNC_CODE=V.FUNC_CODE) THEN 1 ELSE 0 END AS HAS_SETUP\r
      FROM (VALUES ('帳號1','功能代碼1'),('帳號2','功能代碼2')) V(ACCOUNT,FUNC_CODE)) X;\r
\`\`\`\r
\r
### 驗證畫面（只看不存）\r
\r
- 打開受影響帳號的編輯畫面，勾選要與實際授權一致。不按儲存。\r
- 打開「系統權限資料重設」的差異清單，本包動到的帳號＋代碼不應出現。不按「確定重設」。差異清單是用代碼、路徑、名稱、帳號四欄一起比對，設定列名稱路徑是 NULL 的帳號在存量對齊前一定會整批列出，那些列不算本包的問題。\r
\r
> 設定檔整理（存量對齊）完成前，任何環境都不按「確定重設」，也不在編輯畫面按「儲存」。這兩顆按鈕都沒有確認視窗，一按就生效。\r
\r
---\r
\r
## 13. 「帳號功能權限設定」能改什麼、不能改什麼（2026-12-09）\r
\r
| 項目 | 能不能在畫面上改 | 怎麼改 |\r
|---|---|---|\r
| 個別帳號的頁面權限、功能角色 | 能 | 編輯畫面勾選後按「儲存」 |\r
| 各帳號類別（角色）的預設頁面權限（\`ACCOUNT = 'NULL'\` 的列） | 不能 | 只能出 DBA 交付包（第 20 章），並記在 \`permission-control\\CHANGELOG.md\` |\r
| 頁面清單（\`RDSYS_PERMISSION\`） | 不能 | 同上 |\r
\r
### 「確定重設」新舊系統不同\r
\r
| | 舊系統 | 新系統 |\r
|---|---|---|\r
| 頁面清單、帳號類別的預設頁面權限 | 全部刪除，依程式內建定義（\`PermissionInitiator\`、\`NCA_PERMISSION_01\`～\`09\`）重建 | 不動。新系統沒有程式內建定義，規則只存在資料庫 |\r
| 個人授權 | 全部刪除，依設定檔重建 | 只重建設定檔有資料的帳號 |\r
\r
新系統的規則定版 = 板橋 SIT 的資料 + 交付包 + \`CHANGELOG.md\`。沒有任何按鈕可以把規則還原。\r
\r
### 「確定重設」已停用（2026-12-10）\r
\r
- 前端拿掉「確定重設」按鈕；入口按鈕由「系統權限資料重設」改名「個人權限差異檢查」（負責人同意），進去後的頁面標題「帳號功能權限設定結果」與管理畫面小標題「版更相關選單、權限異動」維持原名；該頁只列出設定檔與實際個人授權不一致的項目，不異動資料。\r
- 後端 \`/ADM_011B04/resetPermissions\` 一律回 410；\`Adm011b04Service.resetPermissions\` 保留但沒有呼叫端。\r
- 原因：重設在舊系統的用途是把程式內建的選單與角色權限灌進資料庫，新系統沒有這份內建定義；整批重建個人授權沒有確認步驟，設定檔有誤時會整批照錯的重建。\r
- 改版時的做法：選單、角色權限的異動一律出 DBA 交付包；需要整批重建個人授權時也出交付包（有試跑與還原）。\r
- 本章第 12 節提到「按確定重設」的地方，指的是停用前的行為；「儲存」的行為不變。\r
\r
### \`ADM_0219\` 功能權限異動紀錄不是合約功能\r
\r
開發維護與測試用的頁面，不在合約功能項目內，只給 NCA001 個人授權。盤點合約功能、產程式碼清單或測試紀錄表時不要列入。\r
\r
### 異動紀錄\r
\r
- 「儲存」寫一筆 \`ACTION_TYPE = 帳號權限儲存\`，「確定重設」寫一筆 \`ACTION_TYPE = 系統權限資料重設\`（\`FUNC_CODE = ADM_0213\`）。內容比的是儲存或重設前後的實際個人授權（\`RDSYS_PERMISSION_USER\`）。\r
- 這兩種紀錄只在「功能權限異動紀錄」（\`ADM_0219\`）查得到；「異動紀錄查詢」不顯示。\r
- \`ADM_0219\` 的查詢 API 以完整功能代碼檢核（\`AuthorizationService.hasFunctionCode\`）；自己沒有 \`ADM_0219\` 的操作者，在「帳號功能權限設定」替別人勾或取消這一頁都不會生效。\r
- 「儲存」提交後會清掉被編輯帳號的功能代碼快取（\`AuthorizationService.evictAccountFunctionCodes\`）。\r
- 直接下 SQL 的異動系統記不到，一律走交付包並記在 \`CHANGELOG.md\`。\r
\r
### 角色表 \`RDSYS_USER_TO_RXLE\` 有兩種資料\r
\r
| 種類 | 例 | 誰寫的 |\r
|---|---|---|\r
| 功能角色 | 專案辦公室管理人員 30、基金管理負責人 90 | 「帳號功能權限設定」 |\r
| 業務身分（固定六種） | 用人單位 4、用人單位分支部門 5、產業訓儲替代役用人單位 8、研發替代役用人單位 9、受訓前役男 24、轉調役男 25 | 業務流程（員額核定、役男、甄選） |\r
\r
兩種資料倒資料時的處理不同（2026-12-10 裁定）：\r
\r
| 種類 | 倒資料時 | 要改時走哪裡 |\r
|---|---|---|\r
| 功能角色 | 固化：用板橋 SIT 的版本回填 | 交付包（第 20 章分類 B），記進 \`CHANGELOG.md\` |\r
| 業務身分（六種） | 跟著倒資料走：DBA 每次倒完資料後，匯入同一天的舊系統 \`NCA_USER_TO_ROLE\`，執行 \`PERM-20261210-011\` 整批重載 | 不用交付包去改。資料不對時先查那個環境倒完資料後有沒有跑重載 |\r
\r
- 業務身分的帳號有身分證字號（受訓前役男、轉調役男），不寫進 SQL 檔、交付包或訊息。\r
- 報表少列單位時先查是不是缺角色列（KAN-2215）。\r
- 正式上線搬資料當天，業務身分用搬移當天的舊系統角色表重載一次。\r
\r
### 板橋 SIT 的 18 張不覆蓋表有更新時（2026-12-11）\r
\r
頁面清單、授權、設定檔、角色表都在 18 張不覆蓋表內。板橋 SIT（資料庫 \`rdss\`）任何一張有更新，負責人通知 DBA 把 18 張表備份一次當最新版本，並給一個版號（流水號 \`v1\`、\`v2\`…，2026-12-16 起，見第 20 章）；DBA 記錄備份日期時間與原因，負責人在 \`CHANGELOG.md\` 記同一筆。各環境補 18 張表時只用最新版本。細節見第 17 章與「測試環境」頁。\r
`,Zv=`\uFEFF# Fortify 掃描規則\r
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
### 2. Privacy Violation（CWE-200）— 日誌洩漏\r
\r
> 敏感資料的判定與 HTTP 傳遞規則以 \`05-API呼叫方式.md\` 第二章為準。把 API 從 GET 改成 POST 只會讓參數離開 URL，**不會阻止應用程式自行把 Request Body 寫入 log**。\r
>\r
> 官方對照：[CWE-532: Insertion of Sensitive Information into Log File](https://cwe.mitre.org/data/definitions/532.html)、[OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)。\`Privacy Violation\` 是掃描工具的 finding category；實際弱點應依掃描資料流與 CWE mapping 判定，不可只看 category 名稱。\r
\r
#### 核心規則：不得整包輸出 request / DTO / response\r
\r
DTO 未必只有目前看得到的欄位，日後新增個資或憑證欄位時，整包 \`toString()\` 會在沒有修改 log 程式的情況下開始洩漏。因此不論目前是否觸發 Fortify，一律禁止以下寫法：\r
\r
\`\`\`java\r
// ❌ Request Body 仍會被應用程式寫入 log\r
log.info("收到查詢條件: {}", req);\r
log.debug("response: {}", response);\r
log.error("處理失敗, param: {}", param, e);\r
\r
// ✅ 僅記錄排錯所需的非敏感摘要\r
log.info("查詢完成, year: {}, resultCount: {}", req.getYear(), resultCount);\r
log.error("查詢失敗, correlationId: {}", correlationId, e);\r
\`\`\`\r
\r
允許記錄的內容限於功能代碼、結果狀態、筆數、耗時、非敏感 enum／年度與後端產生的 correlation ID。帳號、姓名、身分證號、email、電話、token、完整 URL 及可定位受保護案件的識別資訊均不得輸出；若無法判定，預設不記值。\r
\r
#### 案例一：e.printStackTrace() 洩漏堆疊\r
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
`,eb=`# 權限模型與最大管理員規範\r
\r
## 目的\r
\r
RDSS 的權限不能只看 menu 或頁面是否顯示。最大管理員要做到「可進入、可檢視、可操作、可稽核」，必須同時確認頁面權限、模組功能權限、案件歸屬與最大管理員覆寫規則。\r
\r
本規範整合頁面權限盤點經驗與本次 \`OFFICIAL_DOC_USER\` 簽辦角色問題，作為後續開發、DB 調整與 DBA 同步資料的共同判斷基準。\r
\r
## 權限分層\r
\r
| 層級 | 說明 | 常見資料來源 |\r
|---|---|---|\r
| 頁面權限 | 控制 menu、麵包屑與 URI 是否可進入 | \`RDSYS_PERMISSION\`, \`RDSYS_PERMISSION_USER\` |\r
| 功能角色 | 控制頁面內按鈕、簽辦、核決、審查、轉派等動作 | \`OFFICIAL_DOC_USER\`, 審查委員表、分案表、稽核角色表 |\r
| 案件歸屬 | 控制某筆資料目前是否由登入帳號處理 | \`PROCESSOR_ACC\`, \`LAYER_3_ACC\`, \`LAYER_2_ACC\`, assignment 欄位 |\r
| 最大管理員覆寫 | 管理員可否不具備原流程角色仍檢視或操作 | 後端集中式授權判斷 |\r
\r
## 頁面權限規範\r
\r
頁面權限仍以 \`11-頁面權限.md\` 為細節主文件，以下是必要注意事項：\r
\r
1. \`RDSYS_PERMISSION\` 是頁面/menu 主檔，不應為了單一角色隱藏頁面而刪除主檔資料。\r
2. \`RDSYS_PERMISSION_USER\` 是角色或帳號與頁面的授權關聯。\r
3. \`RDSYS_PERMISSION_USER.ACCOUNT = 'NULL'\` 是字串，不是 SQL NULL。\r
4. 要移除某角色頁面權限，優先刪 \`RDSYS_PERMISSION_USER\` 對應資料。\r
5. 要全域暫停頁面，才考慮 \`RDSYS_PERMISSION.VISIBILITY = 0\`。\r
6. 查頁面是否仍出現時，要同時看登入帳號 API 回應、localStorage/session 快取、後端權限快取與部署狀態。\r
7. 簡單頁面權限 SQL 不使用 \`WITH\`、\`#temp table\` 或 \`DELETE alias FROM table alias JOIN ...\` 作為預設寫法。\r
8. 個人 \`ACCOUNT\` 授權目前可控制 menu，但 URI 授權查詢只依 \`USER_TYPE\` 取得 FUNC_CODE；涉及逐帳號 API 隔離時必須修正後端，不可只靠 \`RDSYS_PERMISSION_USER.ACCOUNT\`。\r
\r
## 功能權限規範\r
\r
若頁面內有簽辦、審查、核決、轉派、分案、稽核、下載敏感檔案等動作，必須確認 service/repository 是否另有功能權限限制。\r
\r
常見限制方式：\r
\r
1. 查模組角色表，例如 \`OFFICIAL_DOC_USER.ACCOUNT = :account\`。\r
2. 查角色階段，例如 \`DUTY = 0/1/2\`、\`TYPE = 1/2\`。\r
3. 查案件目前處理人，例如 \`PROCESSOR_ACC = :account\`、\`LAYER_3_ACC = :account\`、\`LAYER_2_ACC = :account\`。\r
4. 查分案或審查委員，例如 \`STUDENT_SIGNUP_EXAMINER\`、\`STUDENT_SIGNUP_ASSIGN\`。\r
5. API 回傳 \`canEdit\`、\`canApprove\`、\`isUndertaker\` 等欄位給前端控制按鈕。\r
\r
頁面權限通過後，不代表功能權限一定通過。開發與測試都必須分開驗證。\r
\r
## 最大管理員原則\r
\r
最大管理員應由後端集中判斷，例如：\r
\r
\`\`\`java\r
authorizationService.isSuperAdmin(accountDetails)\r
\`\`\`\r
\r
不建議在各 service 直接寫死 \`NCA001\`。最大管理員身份來源須由系統明確定義，可採：\r
\r
| 方式 | 適用情境 |\r
|---|---|\r
| 指定帳號白名單 | 短期、範圍最小 |\r
| \`ROLE_NCA\` / \`accType = 2\` | 確認所有該類帳號都應具備最大管理權時 |\r
| DB flag / 設定表 | 長期維護最清楚 |\r
\r
## 不建議用角色表硬塞最大管理員\r
\r
不要為了讓最大管理員可操作，就把最大管理員帳號補進所有模組角色表。\r
\r
以 \`OFFICIAL_DOC_USER\` 為例，直接加入 \`NCA001\` 可能造成：\r
\r
1. 下拉選單多出最大管理員，污染正式承辦人名單。\r
2. 待辦或簽辦流程誤把最大管理員視為正式承辦人。\r
3. 稽核紀錄無法分辨是正式角色操作還是管理員覆寫。\r
4. 不同 \`TYPE\` 的文書流程可能互相污染。\r
\r
正確做法是：角色表保留原本流程語意，最大管理員用後端 override 取得管理能力。\r
\r
## 寫入操作稽核\r
\r
最大管理員執行寫入動作時，必須保留實際操作者語意。\r
\r
建議記錄：\r
\r
1. 實際登入帳號。\r
2. 原案件目前處理角色。\r
3. 是否為最大管理員覆寫。\r
4. 操作原因、備註或系統註記。\r
\r
不可將最大管理員偽裝成原承辦人。若功能是轉派，應明確保留「誰轉派、轉給誰」。\r
\r
## 模組盤點 SOP\r
\r
新增或調整功能時，依序盤點：\r
\r
1. 此頁是否有 \`RDSYS_PERMISSION\` 主檔。\r
2. \`RDSYS_PERMISSION_USER\` 是否授權目標角色或帳號。\r
3. Controller URI 是否與 \`ACTION_PATH\` 正確對應。\r
4. Service 是否用登入帳號判斷可否操作。\r
5. Repository SQL 是否用案件處理人或分案欄位過濾。\r
6. 是否有模組角色表。\r
7. 最大管理員是否應具備檢視權。\r
8. 最大管理員是否應具備寫入權。\r
9. 若具備寫入權，稽核紀錄如何保存。\r
\r
## 建議盤點 SQL\r
\r
查出含帳號、角色、簽辦階段欄位的表：\r
\r
\`\`\`sql\r
SELECT\r
    TABLE_NAME,\r
    COLUMN_NAME,\r
    DATA_TYPE\r
FROM INFORMATION_SCHEMA.COLUMNS\r
WHERE COLUMN_NAME IN (\r
    'ACCOUNT',\r
    'PROCESSOR_ACC',\r
    'LAYER_3_ACC',\r
    'LAYER_2_ACC',\r
    'DUTY',\r
    'TYPE',\r
    'IS_FINAL_APPROVAL'\r
)\r
ORDER BY TABLE_NAME, COLUMN_NAME;\r
\`\`\`\r
\r
查最大管理員在文書簽辦角色表中的設定：\r
\r
\`\`\`sql\r
SELECT\r
    ACCOUNT,\r
    TYPE,\r
    DUTY,\r
    IS_FINAL_APPROVAL\r
FROM OFFICIAL_DOC_USER\r
WHERE ACCOUNT IN ('NCA001', 'NCA002', 'NCA003', 'III413')\r
ORDER BY ACCOUNT, TYPE, DUTY;\r
\`\`\`\r
\r
查文書簽辦角色全貌：\r
\r
\`\`\`sql\r
SELECT\r
    TYPE,\r
    DUTY,\r
    IS_FINAL_APPROVAL,\r
    ACCOUNT,\r
    NAME\r
FROM OFFICIAL_DOC_USER\r
ORDER BY TYPE, DUTY, IS_FINAL_APPROVAL DESC, ACCOUNT;\r
\`\`\`\r
\r
查指定頁面的頁面權限來源：\r
\r
\`\`\`sql\r
SELECT\r
    pu.PERMISSION_SN,\r
    p.FUNC_CODE,\r
    p.ACTION_PATH,\r
    p.NAME_TEXT,\r
    p.PARENT_SN,\r
    pu.USER_TYPE,\r
    pu.ACCOUNT\r
FROM RDSYS_PERMISSION_USER pu\r
JOIN RDSYS_PERMISSION p\r
    ON p.SN = pu.PERMISSION_SN\r
WHERE p.NAME_TEXT IN ('頁面名稱1', '頁面名稱2')\r
ORDER BY p.SN, pu.USER_TYPE, pu.ACCOUNT;\r
\`\`\`\r
\r
## 出境申請簽辦處理案例\r
\r
\`PTM063B01\` 的頁面權限與簽辦權限是不同層級：\r
\r
1. 頁面能否進入：\`RDSYS_PERMISSION\` / \`RDSYS_PERMISSION_USER\`。\r
2. 是否承辦人：\`OFFICIAL_DOC_USER\` 的 \`ACCOUNT\`、\`DUTY\`、\`TYPE\`。\r
3. 是否看得到待辦案件：案件欄位如 \`PROCESSOR_ACC\`、\`LAYER_3_ACC\`、\`LAYER_2_ACC\`。\r
4. 是否能轉派或簽辦：service 內的目前階段與登入帳號檢查。\r
\r
因此最大管理員只補頁面權限仍不夠。後端應在 \`PTM063B01\` 的查詢、明細、轉派、簽辦流程中明確加入最大管理員策略。\r
\r
## DBA 交付原則\r
\r
若目標是同步 menu 或麵包屑，DBA 需要 \`RDSYS_PERMISSION\` 與 \`RDSYS_PERMISSION_USER\` 的參照與資料。\r
\r
若目標是讓最大管理員可操作全功能，不能只交 DBA 覆蓋資料。應先由後端定義最大管理員 override，再由 DBA 同步必要的基礎頁面權限。\r
`,rb='# 14. 地端啟動與環境 DB 切換\r\n\r\n規範地端(本機)啟動後端 API 時,如何選擇要連接的環境資料庫(SIT / UAT),以及 VS Code Spring Boot Dashboard 的使用限制。\r\n\r\n> **2026-12-01 補充：板橋新增四組分期 UAT** 的前端網站、後端 API 與預期 DB 配對，請見開發指南「測試環境」章節。前端網站使用 HTTP 80，後端 API 使用 HTTP 8080、不加 `/api`；不套用資服司 reverse proxy 網址。前端 env 只決定 API，不能切 DB，既有 `local`／`localuat` 亦不會自動改連日期 DB。四份本地 env 不進 Git，建置載入其值後仍使用 `build:uat`，保留板橋 UAT 行為。\r\n\r\n---\r\n\r\n## 🌐 環境與 DB 實際對應\r\n\r\n系統有兩組測試團隊分別在 SIT / UAT 環境測試,**兩環境的 DB 不同、倒入的測試資料也不同**。各環境與 DB 的實際對應:\r\n\r\n| 環境 | 後端位置 | Profile | DB(內網位址) | DB(外網位址) |\r\n|---|---|---|---|---|\r\n| SIT 測試環境 | 35.194.171.114(前端 `.env.sit` 指向) | `sit` | 10.109.128.3 / `rdss` | 104.199.162.243 / `rdss` |\r\n| UAT 測試環境 | 34.80.125.220:8080(前端 `.env.uat` 指向) | `uat` | 10.109.128.3 / `rdss_n` | 104.199.162.243 / `rdss_n` |\r\n| 地端開發 | 本機 :8081 | `local` / `localuat` | ——(連不到) | 104.199.162.243 / `rdss` 或 `rdss_n` |\r\n\r\n**`10.109.128.3`(內網)與 `104.199.162.243`(外網)是同一台 DB 主機的兩個 IP**:部署在 GCP 內網的 SIT/UAT 後端走內網位址,地端開發者從外部走外網位址,連到的是同一顆資料庫。因此:\r\n\r\n- 地端跑 `local` → 連 `rdss` = **SIT 測試團隊使用的同一顆 DB**\r\n- 地端跑 `localuat` → 連 `rdss_n` = **UAT 測試團隊使用的同一顆 DB**\r\n\r\n> 佐證:兩位址上的資料庫剛好都是 `rdss` + `rdss_n` 一對、四個 profile 設定檔的 DB 帳號與加密密碼字串完全相同、`10.109.128.3` 為私有網段僅內網可達。(此對應為由設定檔推斷,尚未以 SQL 查證主機內網 IP;若發現地端查到的資料與測試團隊回報不一致,先回頭驗證此假設。)\r\n\r\n---\r\n\r\n## 🗂️ Spring Profile 與資料庫對照\r\n\r\n後端(`rdss_backend_api_new`)以 `--spring.profiles.active` 決定連接的 DB,對應設定檔在 `src/main/resources/application-{profile}.yml`:\r\n\r\n| Profile | DB 主機 | 資料庫 | 用途 |\r\n|---|---|---|---|\r\n| `sit` | 10.109.128.3 | `rdss` | SIT 測試環境 |\r\n| `uat` | 10.109.128.3 | `rdss_n` | UAT 測試環境 |\r\n| `local` | 104.199.162.243 | `rdss` | 外網開發機(SIT 資料) |\r\n| `localuat` | 104.199.162.243 | `rdss_n` | 外網開發機(UAT 資料) |\r\n| `rdssuat` | 10.193.15.100 | `rdss` | 內網 UAT 主機 |\r\n| `prod` | 10.193.15.100 | `rdss` | ⛔ 正式環境,**地端禁止使用** |\r\n\r\n> ⚠️ `10.109.128.3` 與 `10.193.15.100` 都是**內網主機,地端(外網)連不到**(除非有 VPN)。地端切換 SIT/UAT 資料,實際使用的是外網開發機的兩個 profile:**`local`(SIT 資料,rdss)/ `localuat`(UAT 資料,rdss_n)**。\r\n>\r\n> ⚠️ 各 profile 的 `server.port` 不一致(`local` 8081、`localuat` 8080、`sit`/`uat` 80),地端啟動一律另帶 `--server.port=8081` 覆寫,前端地端設定即以 8081 為準。\r\n\r\n---\r\n\r\n## 🔑 啟動前先備妥金鑰(2026-11-24 起必做)\r\n\r\n`application-local.yml`、`application-localuat.yml` 的資料庫密碼、JWT 金鑰、解密金鑰已改由環境變數注入,設定檔內不再有值。**沒有備妥金鑰就啟動,會連不上資料庫或登入失敗。**\r\n\r\n| 環境變數 | 用途 |\r\n|---|---|\r\n| `JASYPT_ENCRYPTOR_PASSWORD` | 解開設定檔內 `ENC(...)` 加密值 |\r\n| `SPRING_DATASOURCE_PASSWORD` | 資料庫密碼 |\r\n| `JWT_SECRET` | 登入 token 簽章金鑰 |\r\n\r\n備妥步驟:\r\n\r\n1. **向技術負責人索取 `set-secrets-local.bat`。** 金鑰不放版控、不寫進本規範,只能跟技術負責人拿;不要自己猜值,也不要從別的環境複製。\r\n2. 把檔案放到 `rdss_backend_api_new\\scripts\\set-secrets-local.bat`(同資料夾有 `set-secrets-local.bat.example` 可對照格式)。\r\n3. 要用 Run and Debug(`F5`)啟動的人,再建立 `rdss_backend_api_new\\.env`,把 bat 裡三個變數抄成 `KEY=VALUE` 格式:**不加 `set`、不加引號**。\r\n\r\n   ```text\r\n   JASYPT_ENCRYPTOR_PASSWORD=<與 bat 相同>\r\n   SPRING_DATASOURCE_PASSWORD=<與 bat 相同>\r\n   JWT_SECRET=<與 bat 相同>\r\n   ```\r\n\r\n> ⚠️ `scripts/set-secrets-*.bat` 與 `.env` 都已列入 `.gitignore`,**不得用 `git add -f` 加入版控**,也不要貼到 Jira、Teams 群組或任何文件。\r\n>\r\n> ⚠️ `.env` 與 `set-secrets-local.bat` 的值要一致;技術負責人通知換金鑰時兩個檔都要改。\r\n\r\n---\r\n\r\n## ✅ 地端正確操作順序\r\n\r\n0. 先完成上一節「啟動前先備妥金鑰」。\r\n1. 前端確認 dev mode 的 `VITE_API_BASE_URL_V2` 為 `http://localhost:8081/`:可修改 `rdss_front/.env.dev`;若本機另有 `.env.dev.local`,Vite 會以後者為準,兩者不可互相矛盾。\r\n2. 以前端 dev mode 啟動(`npm run dev`);前端所有 API 會送到本機後端 8081。\r\n3. 在後端按 `Ctrl+Shift+D` 開啟 **Run and Debug**,從下拉選單選擇:\r\n   - `RDSS-SIT資料`:使用 `local` profile,連 `rdss`(SIT 測試資料)。\r\n   - `RDSS-UAT資料`:使用 `localuat` profile,連 `rdss_n`(UAT 測試資料)。\r\n4. 按 `F5` 啟動後端。需要切換 DB 時,先停止後端,改選另一組 configuration 後重新按 `F5`;前端仍維持指向 8081,不必跟著切 URL。\r\n\r\n> **責任界線:**前端 `.env.dev` 只決定「前端呼叫哪個後端位址」,不決定 DB;後端 `launch.json` 的 `--spring.profiles.active` 才決定連哪個 DB。\r\n>\r\n> 後端 `launch.json` 以 `args` 傳入 profile 與 port,以 `envFile` 載入 `rdss_backend_api_new/.env` 的三個金鑰。後端這個 `.env` 與前端的 `rdss_front/.env.dev` 是兩個檔案、用途不同,不要混用。\r\n\r\n---\r\n\r\n## ⚙️ launch.json 設定方式\r\n\r\n設定檔位置:**專案所屬工作區資料夾**的 `.vscode/launch.json`。注意 Dashboard 是以「app 所在的資料夾」往上找最近的 `.vscode/launch.json`——若 `C:\\IISI\\backend_new\\.vscode\\launch.json` 存在,會優先於 `C:\\IISI\\.vscode\\launch.json` 生效,兩份設定內容應保持一致,避免啟動吃錯設定。\r\n\r\n**每個環境建立一組具名 configuration**,以 `args` 指定 profile:\r\n\r\n> 📎 **可直接取用的範本**:[`assets/launch.json`](assets/launch.json)——已去識別化,檔內附每個參數的中文填寫說明。\r\n\r\n### 首次設定步驟(新人第一次會卡在這)\r\n\r\n1. 用 VS Code 開啟工作區,按 `Ctrl+Shift+D` 開啟 **Run and Debug** 面板。\r\n2. 若面板顯示「執行並偵錯」而沒有下拉選單 → 點 **建立 launch.json 檔案** → 選擇 **Java**。\r\n   VS Code 會在該資料夾建立 `.vscode/launch.json`。\r\n3. 把 `assets/launch.json` **整份覆蓋**進去,再依檔內【填寫說明】把 `<...>` 換成實際值。\r\n4. 確認 `projectName` 與本機 Java 專案名稱相符;不確定時看 VS Code Java Projects 面板顯示的名稱。\r\n5. **兩組都必須有 `envFile`**,指向 `rdss_backend_api_new/.env`(內容見「啟動前先備妥金鑰」)。\r\n   兩個 profile 的資料庫密碼、JWT 金鑰、解密金鑰都沒有 fallback,少了 `envFile` 會連不上資料庫、登入拿不到有效 token。\r\n   **不要改 yml 補預設值**:Fortify 要求設定檔不得有明碼金鑰。\r\n6. `envFile` 指向的檔案不存在時 VS Code 不會報錯,只會讓金鑰變成空值;啟動失敗先確認 `.env` 路徑與內容。\r\n7. 存檔。Run and Debug 的下拉選單就會出現「RDSS-SIT資料」「RDSS-UAT資料」兩組。\r\n\r\n> ⚠️ **只放一份。** 若 `C:\\IISI\\.vscode\\launch.json` 與 `C:\\IISI\\backend_new\\.vscode\\launch.json` 同時存在,\r\n> 後者優先生效,兩份內容一旦不同步就會「以為在測 UAT、實際連到 SIT」,而且不會有任何錯誤訊息。\r\n> 建議只保留 `backend_new/.vscode/launch.json`。\r\n\r\n\r\n```jsonc\r\n{\r\n    "configurations": [\r\n        {\r\n            "type": "java",\r\n            "name": "RDSS-SIT資料 (local, rdss)",\r\n            "request": "launch",\r\n            "cwd": "${workspaceFolder}",\r\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\r\n            "projectName": "rdss-backend-api-new",\r\n            "args": "--spring.profiles.active=local --server.port=8081",\r\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\r\n        },\r\n        {\r\n            "type": "java",\r\n            "name": "RDSS-UAT資料 (localuat, rdss_n)",\r\n            "request": "launch",\r\n            "cwd": "${workspaceFolder}",\r\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\r\n            "projectName": "rdss-backend-api-new",\r\n            "args": "--spring.profiles.active=localuat --server.port=8081",\r\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\r\n        }\r\n    ]\r\n}\r\n```\r\n\r\n---\r\n\r\n## 🚀 啟動方式(速查表)\r\n\r\n| 啟動入口 | 跑哪組設定 | 怎麼換環境 |\r\n|---|---|---|\r\n| Spring Boot Dashboard 播放鍵 | **固定第一組** | 只能去 launch.json 調整兩組設定的順序 |\r\n| Run and Debug(`Ctrl+Shift+D`) | **下拉選單選的那組** | 下拉直接選 → 按綠色播放鍵或 `F5` |\r\n| `scripts\\start-local.bat`(備用) | 固定 `local`(SIT 資料) | 不能換;要 UAT 資料請用 Run and Debug |\r\n\r\n- `start-local.bat` 會先載入同資料夾的 `set-secrets-local.bat` 再啟動;不能下中斷點,日常開發仍以 Run and Debug 為主。\r\n\r\n- 綠色播放鍵 = `F5`,同一個動作;下拉選單**只影響下一次按 F5**,不影響 Dashboard 播放鍵。\r\n- **同時只能跑一個**(8081 只有一個):換環境前先停掉正在跑的,停掉方式隨意——Dashboard 停止鍵 / `Shift+F5` / terminal 內 `Ctrl+C` / 直接關掉該 terminal。\r\n- 啟動時若出現 `Port 8081 was already in use`,是前一個程序還沒完全釋放 port,等一兩秒再啟動一次。\r\n- 臨時跑一次另一個環境 → 走 Run and Debug 下拉;接下來一段時間都要測另一個環境 → 改 launch.json 順序讓 Dashboard 播放鍵直接吃它。\r\n- 無論從哪個入口啟動,執行中的 app 都會出現在 Dashboard,可從 Dashboard 停止。\r\n\r\n---\r\n\r\n## 🖥️ 前端(rdss_front)地端啟動\r\n\r\n- 地端開發用 `--mode dev`,API 位址由 `.env.dev` 的 `VITE_API_BASE_URL_V2=http://localhost:8081/` 指向地端後端(所以後端啟動固定帶 `--server.port=8081`)。\r\n- 若存在 `.env.dev.local`,Vite 會以該檔覆蓋 `.env.dev`;請同步確認 `VITE_API_BASE_URL_V2` 也指向 8081。`.env.dev.local` 符合現有 `*.local` Git 忽略規則,適合保留本機覆寫值。\r\n- **Port 衝突**:Vite 預設 5173,若本機還跑著其他專案的 dev server(如 `ai_coding_agent/frontend` 佔住 `127.0.0.1:5173`),瀏覽 `localhost:5173` 會被導到別的專案。此時改用專屬 port 啟動:\r\n\r\n  ```powershell\r\n  npx vite --mode dev --port 5180\r\n  ```\r\n\r\n  之後固定用 `http://localhost:5180` 開 RDSS 前端。`--port` 只是指令參數,**不落任何檔案、不會進版控**。\r\n  (注意:`npm run dev -- --port 5180` 在 Windows 下參數會被 npm 吃掉而失效,請直接用上面的 `npx vite` 寫法。)\r\n- Dev server 連續跑太久(1~2 天)可能因 Node heap 耗盡而崩潰(`JavaScript heap out of memory`)。長時間掛著的話,啟動前先設 `$env:NODE_OPTIONS = \'--max-old-space-size=4096\'` 加大記憶體上限;掛掉時重啟即可,不影響程式碼。\r\n- ⚠️ `.env.dev` 是**被 git 追蹤、僅供 dev／地端測試使用的設定檔**。把 API 位址改成 `localhost:8081` 屬於個人地端暫時修改,**未經團隊確認不得擅自 commit、push 或隨版本上板**;送版前必須以 `git status`／差異內容再次確認排除。若使用被忽略的 `.env.dev.local` 覆寫,仍要避免留下與實際測試目標不符的舊值。\r\n\r\n---\r\n\r\n## 🚧 Spring Boot Dashboard 的限制(踩雷紀錄)\r\n\r\nVS Code 的 Spring Boot Dashboard extension(vscjava.vscode-spring-boot-dashboard)有以下限制,設定時不要踩:\r\n\r\n1. **一個專案只會顯示一個節點**,無法像 Eclipse STS 版一樣在專案下列出多組啟動設定讓你選。\r\n2. 播放鍵啟動時,只會取 launch.json 中**第一個** `mainClass` + `projectName` 相符的設定,後面的永遠不會被用到。\r\n3. Dashboard 是把設定物件直接丟給 debugger,**不會解析 `${input:xxx}` 輸入變數**——在 `args` 裡用 `${input:}` 做選單,從 Dashboard 啟動時不會跳出選擇視窗,profile 會變成未解析的字面值,等於沒載入任何環境設定(DB 連線不明)。請勿使用這種寫法。\r\n4. 若相符的設定 `args` 為空(或找不到相符設定),app 會以 `application.yml` 的預設 profile(`local`)啟動,**連到外網開發機 104.199.162.243**,而不是 SIT/UAT。發現連錯 DB 時,先用 `netstat -ano` 對照 app 的 PID 確認實際連線的 DB 主機。\r\n\r\n---\r\n\r\n## ⛔ 禁止事項\r\n\r\n- 地端啟動一律禁用 `prod` / `rdssuat` 等正式、內網主機 profile。\r\n- 不要為了切環境去改 `application-{profile}.yml` 的 datasource 內容;切環境只透過 launch.json 換 profile。\r\n- 不要把金鑰寫回 `application-{profile}.yml`,也不要 commit `set-secrets-*.bat`、`.env`;金鑰一律向技術負責人索取。\r\n',nb=`# 15. Git 上板流程\r
\r
本章是 RDSS 前端、後端共用的 Git commit、push 與上板正式規範。人員與 AI 必須遵守同一套核心流程。\r
\r
目前團隊採 \`main\` 加個人分支模式，不強制 Pull Request。核心做法是：先在個人分支整合並驗證最新 \`main\`，最後只把已驗證的 commit 以一般 push 更新至遠端 \`main\`。\r
\r
---\r
\r
## 30 秒看懂流程\r
\r
\`\`\`text\r
個人分支完成 commit\r
  → 確認工作目錄乾淨\r
  → 取得並合併最新 main\r
  → 重新驗證前端或後端\r
  → 檢查真正要進 main 的差異\r
  → 記錄已驗證 commit SHA\r
  → 再確認 main 沒有更新\r
  → 一般 push 個人分支與 main\r
  → 確認該 SHA 已存在於遠端 main\r
\`\`\`\r
\r
任何拒絕、衝突、驗證失敗或異常差異都必須停止；禁止 force push。\r
\r
## 適用範圍與授權\r
\r
- 本流程只適用於前端、後端程式 repository。\r
- 前端與後端是兩個獨立 repository，必須分別執行、驗證與回報。\r
- 只有使用者明確要求「上板」、「併版」或「push」時，AI 才可執行遠端 push。\r
- 僅要求修改、檢查、測試或 commit 時，不代表允許 push。\r
- 平常只在個人分支開發；正常上板流程不得在本機 \`main\` 修改或 commit。\r
\r
請 AI 上板時可使用：\r
\r
> 請先完整讀取開發指南的 \`15-Git上板流程.md\`，依規範幫我上板前端及後端，並分別回報驗證與上板結果。\r
\r
只想檢查時可使用：\r
\r
> 請先完整讀取開發指南的 \`15-Git上板流程.md\`，只檢查目前是否符合上板條件，不要 commit、不要 push。\r
\r
## 個人設定\r
\r
每位 PG 在前端、後端 repository 各設定一次。先切到自己的個人分支，將角括號內的文字替換成自己的資料後再執行：\r
\r
\`\`\`powershell\r
git config --local rdss.branchName "<個人分支名稱>"\r
git config --local rdss.developerName "<開發者姓名>"\r
\`\`\`\r
\r
- \`<個人分支名稱>\`：填入自己目前使用的個人分支，必須與 \`git branch --show-current\` 的結果相同，且不可填 \`main\`。\r
- \`<開發者姓名>\`：填入自己的姓名，後續會用於確認 commit 紀錄。\r
- 角括號與提示文字只是填寫位置，必須替換，不可原樣執行。\r
\r
確認設定：\r
\r
\`\`\`powershell\r
git config --local --get rdss.branchName\r
git config --local --get rdss.developerName\r
git branch --show-current\r
\`\`\`\r
\r
設定的分支必須與目前分支相同，且不可為 \`main\`。設定只寫入該 repository 的 \`.git/config\`，不會被 commit，也不會影響其他 PG。\r
\r
Repository 管理者必須確認遠端 \`main\`：\r
\r
- 禁止 force push。\r
- 禁止刪除 \`main\`。\r
- 管理者與 bypass 權限也不能略過上述限制。\r
- 保留團隊需要的一般 direct push 權限；本流程不強制 PR。\r
\r
遠端保護尚未確認前，不可宣稱本流程已完整啟用。\r
\r
## 絕對禁止事項\r
\r
- 禁止 \`git push --force\`、\`git push --force-with-lease\` 或其他強制更新。\r
- 禁止刪除遠端 \`main\`。\r
- 禁止以 \`reset --hard\`、\`clean\`、rebase、amend 等方式改寫已推送的 \`main\`。\r
- 禁止在本機 \`main\` 建立個人 commit 或 merge commit。\r
- 禁止盲目使用 \`git add .\`、\`git add -A\` 或 \`git add -u\`。\r
- 禁止提交密碼、私鑰、token、\`.env\`、\`.env.*\`、本機設定、\`application-local.yml\`、\`target/\`、\`dist/\` 或 \`node_modules/\`。\r
- 同步或 push 遭拒時禁止繞過保護。\r
\r
## Commit 規則\r
\r
先檢查所有異動：\r
\r
\`\`\`bash\r
git branch --show-current\r
git status --short --branch\r
git diff -- <明確檔案路徑>\r
git diff --cached -- <明確檔案路徑>\r
\`\`\`\r
\r
只加入本次任務的明確檔案：\r
\r
\`\`\`bash\r
git add <檔案路徑一> <檔案路徑二>\r
\`\`\`\r
\r
Commit 訊息格式：\r
\r
\`\`\`text\r
[模組代號][開發者姓名][修正內容]\r
\`\`\`\r
\r
開發者姓名必須使用 repository-local 的 \`rdss.developerName\`，不可套用其他人的姓名。\r
\r
完成必要 commit 後執行：\r
\r
\`\`\`bash\r
git status --porcelain\r
\`\`\`\r
\r
輸出必須完全為空。任何 staged、unstaged 或 untracked 檔案都代表本機驗證內容可能與實際 push 的 commit 不一致。\r
\r
## 標準上板流程\r
\r
以下步驟對每個要上板的 repository 分別執行。\r
\r
### 1. 確認 repository 與個人分支\r
\r
\`\`\`powershell\r
git rev-parse --show-toplevel\r
git status --short --branch\r
git remote -v\r
\r
$BRANCH_NAME = [string](git config --local --get rdss.branchName)\r
$DEVELOPER_NAME = [string](git config --local --get rdss.developerName)\r
$CURRENT_BRANCH = [string](git branch --show-current)\r
\r
$BRANCH_NAME = $BRANCH_NAME.Trim()\r
$DEVELOPER_NAME = $DEVELOPER_NAME.Trim()\r
$CURRENT_BRANCH = $CURRENT_BRANCH.Trim()\r
\r
git check-ref-format --branch $BRANCH_NAME\r
\`\`\`\r
\r
必須確認 repository 與 remote \`origin\` 正確；個人分支與開發者設定不可為空；\`$CURRENT_BRANCH\` 必須完全等於 \`$BRANCH_NAME\`，且不得為 \`main\` 或 detached HEAD。\r
\r
### 2. 取得並合併最新 main\r
\r
保持在個人分支：\r
\r
\`\`\`bash\r
git status --porcelain\r
git fetch origin main:main\r
git merge main\r
git status --porcelain\r
\`\`\`\r
\r
- merge 前後工作目錄都必須乾淨。\r
- fetch 出現 rejected、non-fast-forward、forced update 或其他失敗時立即停止。這可能代表遠端 \`main\` 歷史被改寫。\r
- merge conflict 時立即停止並列出衝突檔案，不得猜測解法後繼續上板。\r
\r
### 3. 驗證合併後版本\r
\r
後端編譯可擇一，不要求兩次都做（2026-12-15）：\r
\r
| 方式 | 成功依據 |\r
|---|---|\r
| 手動 compile（IDE 或 Maven） | 已確認整個後端專案編譯成功，原始碼與最後待推 commit 完全一致 |\r
| mirror compile（隔離副本） | 在隔離副本編譯固定 SHA，成功結果指向該待推版本 |\r
\r
- 先合併最新 main，再驗證最終版本。手動驗證已通過且版本未變，就不重跑 mirror；已有同版本 mirror 成功結果也不用再手動編一次。\r
- 手動方式可執行 \`mvnw.cmd -q -DskipTests compile\`，或使用 IDE 的後端專案編譯並確認成功；只有按過按鈕、沒有紅線或服務仍在運行，不算編譯成功。\r
- 記錄完整 commit SHA、方法、成功結果與時間／日誌（有日誌時）；使用者明確確認該最終版本已手動編譯成功可採用，但 AI 必須標示「使用者確認」，不能冒稱自己執行過。\r
- commit 前手動編過時，須確認提交原始碼與已編譯內容完全一致；編完又修改、合併 main、解衝突或無法對應版本時，重新擇一驗證。不要沿用合併前的舊結果。\r
- 本機後端運行時，手動 compile 也可能改寫 target/classes；使用 mirror／隔離副本，或由使用者先停止服務再編譯，AI 不自行停止服務。\r
- 不額外要求 clean、測試或 package；編譯失敗或未確認成功時不推送。\r
\r
需執行 mirror 時，使用環境既有的編譯腳本；RDSS 共用腳本以 \`-Sha\` 指定待驗證版本。腳本完整路徑依各人安裝位置填入：\r
\r
\`\`\`powershell\r
$VERIFY_SHA = (git rev-parse HEAD).Trim()\r
powershell -NoProfile -ExecutionPolicy Bypass -File "<mirror-compile.ps1完整路徑>" -Sha $VERIFY_SHA\r
\`\`\`\r
\r
後續固定的 \`$DEPLOY_SHA\` 必須與這次成功驗證的版本一致。這項擇一規則只調整後端編譯方式，前端仍遵守其適用的驗證規定。\r
\r
前端至少執行：\r
\r
\`\`\`bash\r
npm run lint\r
npm run build:dev\r
\`\`\`\r
\r
Repository 若有更完整的必要測試，仍須一併執行。任一必要驗證失敗即停止。\r
\r
### 4. 審查上板差異並固定 SHA\r
\r
\`\`\`powershell\r
git status --porcelain\r
git diff --name-status main...HEAD\r
git diff --stat main...HEAD\r
$DEPLOY_SHA = [string](git rev-parse HEAD)\r
$DEPLOY_SHA = $DEPLOY_SHA.Trim()\r
\`\`\`\r
\r
必須確認：\r
\r
- 工作目錄完全乾淨。\r
- 差異只包含本次任務。\r
- 沒有陌生檔案、敏感設定或非預期刪除。\r
- 沒有編譯產物、套件目錄或其他不應提交的內容。\r
\r
\`$DEPLOY_SHA\` 必須為非空的完整 commit SHA。後續只能檢查及推送這個已完成驗證與差異審查的 commit。\r
\r
### 5. 上板前最後同步閘門\r
\r
\`\`\`powershell\r
git status --porcelain\r
\r
$CURRENT_SHA = [string](git rev-parse HEAD)\r
$CURRENT_SHA = $CURRENT_SHA.Trim()\r
\r
git fetch origin main:main\r
git merge-base --is-ancestor main $DEPLOY_SHA\r
\`\`\`\r
\r
- 工作目錄必須仍然乾淨。\r
- \`$CURRENT_SHA\` 必須仍完全等於 \`$DEPLOY_SHA\`。\r
- ancestor 指令 exit code \`0\`：本次上板 SHA 包含最新 \`main\`，可以繼續。\r
- 非 \`0\`：驗證期間 \`main\` 已更新，回到步驟 2，重新 merge、驗證與審查差異。\r
\r
### 6. 推送已驗證 SHA\r
\r
推送已驗證版本：\r
\r
\`\`\`powershell\r
git push origin "\${DEPLOY_SHA}:refs/heads/\${BRANCH_NAME}"\r
git push origin "\${DEPLOY_SHA}:refs/heads/main"\r
\`\`\`\r
\r
必須使用完整目的 ref \`refs/heads/...\`，讓遠端個人分支第一次建立時也能正確推送。兩次 push 必須使用同一個 \`$DEPLOY_SHA\`。\r
\r
只能使用一般 push。若個人分支 push 失敗，不能繼續更新 \`main\`；若 \`main\` push 被 rejected 或 non-fast-forward，代表其他人可能已搶先上板，回到步驟 2 重新執行，禁止 force。\r
\r
### 7. 上板後確認\r
\r
\`\`\`powershell\r
git fetch origin main:main\r
git merge-base --is-ancestor $DEPLOY_SHA main\r
git rev-parse main\r
\`\`\`\r
\r
- ancestor 指令 exit code \`0\`：本次 SHA 已存在於遠端 \`main\` 歷史中，可以回報成功。\r
- 非 \`0\`：本次 SHA 不在遠端 \`main\`，不得回報完成。\r
\r
不要求遠端 \`main\` 與本機 \`HEAD\` 永遠相同，因為其他人可能在本次上板後又成功上板；只要本次 SHA 仍是 \`main\` 的 ancestor，就代表本次版本已正確進入主幹。\r
\r
## 強制停止條件\r
\r
| 情況 | 處理方式 |\r
|---|---|\r
| 個人分支或開發者設定缺少 | 停止，請 PG 完成 repository-local 設定 |\r
| 目前位於 \`main\` | 停止，回到正確個人分支重新確認 |\r
| repository 或 remote 無法確認 | 停止，不 commit、不 push |\r
| \`git status --porcelain\` 有任何輸出 | 停止，先釐清 staged、unstaged 或 untracked 檔案 |\r
| fetch 顯示 rejected、non-fast-forward 或 forced update | 停止，請管理者確認 \`main\` 歷史 |\r
| merge conflict | 停止並回報衝突，不可繼續 push |\r
| 驗證失敗 | 停止，不 push |\r
| 差異包含非本次任務、敏感設定或非預期刪除 | 停止並修正上板範圍 |\r
| \`HEAD\` 與 \`$DEPLOY_SHA\` 不一致 | 停止，重新驗證與審查 |\r
| 最後同步閘門失敗 | 回到同步、merge 與驗證步驟 |\r
| 個人分支 push 失敗 | 停止，不更新 \`main\` |\r
| \`main\` push 被拒絕 | 回到同步、merge 與驗證步驟，禁止 force |\r
| 上板後本次 SHA 不是 \`main\` 的 ancestor | 不可回報完成，先確認遠端狀態 |\r
\r
## 不使用 PR 的界線\r
\r
本流程可防止一般 push 蓋掉別人的 commit，也能攔截遠端歷史改寫、驗證期間競爭與大量異常差異，但不等於程式碼審查制度。\r
\r
- Git 只能阻止非 fast-forward，無法判斷一個合法 fast-forward commit 的業務內容是否正確。\r
- 若團隊沒有人審 PR，僅增加 PR 步驟並不會自動提高品質。\r
- 不使用 PR 時，更必須落實遠端禁止 force push、差異審查、必要驗證及停止條件。\r
- 若未來具備固定 reviewer 或 CI，可再將人工審查或自動檢查加入 \`main\` 的伺服器端閘門。\r
\r
## 完成回報\r
\r
每個 repository 分別回報：\r
\r
- 前端或後端及個人分支名稱。\r
- 本次 \`$DEPLOY_SHA\`。\r
- 已執行的驗證及結果。\r
- 個人分支 push 結果。\r
- 遠端 \`main\` push 結果。\r
- 本次 SHA 是否存在於遠端 \`main\` 的核對結果。\r
\r
只有前端與後端各自完成全部步驟時，才能回報「前後端均已上板完成」。\r
`,tb=`# 16. 錯誤代碼與例外日誌\r
\r
程式沒預期到的錯誤（DB 連不上、欄位截斷、NullPointer…）發生時，使用者只看到一句固定的話加一組錯誤代碼；例外原文與堆疊只進後端 log。維運拿代碼去 log 搜，就找到那一筆。\r
\r
---\r
\r
## 📋 適用範圍\r
\r
| 情況 | 做法 | 使用者看到 |\r
|---|---|---|\r
| 業務驗證失敗（必填、超長、狀態不符、找不到資料） | 照原本做法，回明確原因 | 「主要營業項目不可超過200字」 |\r
| 程式沒預期的例外（\`catch (Exception e)\`） | **走錯誤代碼機制** | 「系統處理失敗，請稍後再試（錯誤代碼 261021-K7M2QX）」 |\r
\r
判斷標準：使用者改資料就能避開的，是業務驗證；使用者怎麼改都避不開的，是例外。\r
\r
---\r
\r
## 🔢 代碼格式\r
\r
\`\`\`\r
yyMMdd-XXXXXX\r
261021-K7M2QX\r
\`\`\`\r
\r
- 前 6 碼是西元日期，維運直接知道要開哪一天的 log 檔\r
- 後 6 碼隨機大寫英數，字元集去掉 \`0 O 1 I\`，避免口述或抄寫混淆\r
- 代碼由後端 \`ErrorRef\` 產生，前端不產生、不解析\r
\r
---\r
\r
## 💬 使用者看到的訊息\r
\r
固定句型，只有代碼會變：\r
\r
\`\`\`\r
系統處理失敗，請稍後再試（錯誤代碼 261021-K7M2QX）\r
\`\`\`\r
\r
模組化儲存（營運計畫書各章節這種一次存多個模組的 API）的回應長這樣，前端全站處理器會逐行顯示：\r
\r
\`\`\`json\r
{\r
  "success": false,\r
  "message": "1. 公司簡介：系統處理失敗，請稍後再試（錯誤代碼 261021-K7M2QX）",\r
  "details": [\r
    { "moduleName": "單位規模", "success": true,  "message": "更新成功" },\r
    { "moduleName": "公司簡介", "success": false, "message": "系統處理失敗，請稍後再試（錯誤代碼 261021-K7M2QX）" }\r
  ]\r
}\r
\`\`\`\r
\r
全站最後防線（\`RestApiExceptionHandler\`）也附代碼：\r
\r
\`\`\`\r
操作失敗，請確認資料後重試（錯誤代碼 261021-K7M2QX）\r
系統發生錯誤，請稍後再試（錯誤代碼 261021-K7M2QX）\r
\`\`\`\r
\r
### ❌ 禁止出現在回應裡的東西\r
\r
- \`e.getMessage()\`、SQL 錯誤原文、例外類別名稱、堆疊\r
- 資料表或欄位名稱\r
- 「成功 N 個、失敗 M 個」這種統計句（使用者要的是哪裡錯，不是幾個錯）\r
\r
這也是 Fortify「資訊外洩」類的掃描項目，見第 12 章。\r
\r
---\r
\r
## 📝 log 格式\r
\r
每個代碼對應**一行** ERROR log，後面接完整堆疊：\r
\r
\`\`\`\r
[ERR 261021-K7M2QX] 更新公司簡介失敗 | user=116T3539 uri=/PNR012U11/operationPlan/1A/save | DataIntegrityViolationException: could not execute statement...\r
    at ...\r
\`\`\`\r
\r
| 欄位 | 內容 | 來源 |\r
|---|---|---|\r
| \`[ERR 代碼]\` | 固定前綴，搜 log 用 | \`ErrorRef\` 自動加 |\r
| 第二段 | 哪個功能、哪個模組（程式自己寫，用中文） | 呼叫端傳入 |\r
| \`user=\` | 登入帳號 | \`ErrorRef\` 從 Spring Security 取 |\r
| \`uri=\` | 當次請求路徑 | \`ErrorRef\` 從 request 取 |\r
| 第三段 | 例外類別與原文 | \`ErrorRef\` 自動加 |\r
\r
同一個例外**只記一次**：catch 裡呼叫 \`ErrorRef\` 之後，不要再另外 \`log.error(..., e)\`，否則堆疊會出現兩遍。\r
\r
### 各環境 log 位置\r
\r
| 環境 | 位置 |\r
|---|---|\r
| 本機 | 後端 console；若有設 \`logging.file.name\` 則看該檔 |\r
| SIT | \`/home/rdss/api/logs/rdss-api.log\` |\r
| 資服司 UAT（rdssuat） | 比照 SIT 路徑（設定檔裡的 \`C:/rdss\` 是舊值，不要照抄） |\r
| 正式 | 兩台 AP active-standby，**兩台都要搜** |\r
\r
查法：\r
\r
\`\`\`bash\r
grep -n "ERR 261021-K7M2QX" rdss-api.log\r
\`\`\`\r
\r
---\r
\r
## ☕ 後端寫法\r
\r
工具類：\`moi.rdss.platform.utils.ErrorRef\`\r
\r
| 方法 | 用途 |\r
|---|---|\r
| \`ErrorRef.logAndMessage(log, "哪個功能", e)\` | 記 log 並回傳給使用者的整句訊息（最常用） |\r
| \`ErrorRef.log(log, "哪個功能", e)\` | 只記 log，回傳代碼，自己組訊息時用 |\r
| \`ErrorRef.userMessage(code)\` | 用代碼組固定句型 |\r
\r
### 範例 1：模組化儲存的 catch\r
\r
\`\`\`java\r
} catch (Exception e) {\r
    response.addDetail("公司簡介", false, ErrorRef.logAndMessage(log, "更新公司簡介失敗", e));\r
    failCount++;\r
}\r
\`\`\`\r
\r
### 範例 2：整支 API 的最外層 catch\r
\r
\`\`\`java\r
} catch (Exception e) {\r
    return OperationPlanCh4_4SaveRes.failure(ErrorRef.logAndMessage(log, "2A 研發願景儲存失敗", e));\r
}\r
\`\`\`\r
\r
### 範例 3：改之前 ❌ → 改之後 ✓\r
\r
\`\`\`java\r
// ❌ 例外原文丟給使用者，log 又多記一次堆疊\r
log.error("更新公司簡介失敗", e);\r
response.addDetail("公司簡介", false, "更新失敗: " + e.getMessage());\r
\r
// ❌ 使用者只看到「處理失敗」，回報時對不回 log\r
log.error("更新公司簡介失敗", e);\r
response.addDetail("公司簡介", false, "處理失敗");\r
\r
// ✓\r
response.addDetail("公司簡介", false, ErrorRef.logAndMessage(log, "更新公司簡介失敗", e));\r
\`\`\`\r
\r
### 什麼時候不用 ErrorRef\r
\r
- 業務驗證：直接回原因，例如 \`failure("資料驗證失敗", errorMessages)\`\r
- 可預期且使用者能處理的狀況：例如「查無報名資料，請先完成報名」\r
- 查詢 API 的例外：直接 \`throw\`，交給 \`RestApiExceptionHandler\` 統一處理即可\r
\r
---\r
\r
## 🖥️ 前端規則\r
\r
- 照後端 \`message\` 顯示，不自行改寫、不拆解代碼\r
- 模組化儲存回應（\`details[]\` 內有 \`moduleName\`）：\`success:false\` 一律紅叉顯示，\`message\` 以換行拆成多行；\`main.js\` 全站處理器已實作，頁面不要再自己跳第二個提示\r
- 不要把 axios error 的 \`error.message\`（例如 \`Request failed with status code 500\`）顯示給使用者\r
- 需要客製訊息的頁面，在 mutation 加 \`meta: { includeGlobalSuccess: false }\` 自己接，但訊息內容仍須遵守本章規則\r
\r
---\r
\r
## ✅ 檢查清單\r
\r
- [ ] \`catch (Exception e)\` 裡沒有 \`e.getMessage()\` 進回應\r
- [ ] 使用者訊息是固定句型加代碼，不是「處理失敗」四個字\r
- [ ] 同一個例外只有一行 \`[ERR ...]\` log，沒有重複的 \`log.error\`\r
- [ ] 業務驗證沒有誤用錯誤代碼（使用者看得懂的原因要直接寫）\r
- [ ] 前端沒有解析代碼或自行改寫訊息\r
\r
---\r
\r
## 📌 現況（2026-10-21）\r
\r
- 已套用：營運計畫書各章節儲存 API（1A／1B／1C／2A／3A／3B，一般、新申請、原用人、自創）、\`RestApiExceptionHandler\` 的 RuntimeException 與 Exception 兩個最後防線\r
- 其他模組的 catch 區塊仍是舊寫法，新寫或改到時一併換成 \`ErrorRef\`\r
`,ob=`# 18. Jira 問題單建單與狀態流程\r
\r
驗測期間（PMO 驗測、資服司驗測、內部自測）發現的問題，一律在 Jira KAN 專案開「子任務」。這一章規定單子怎麼建、狀態怎麼押、每個人身上只會有哪些狀態。每日修復進度統計與「疑似漏押」清單都照這份規則跑，押錯的單會被列出來。\r
\r
2026-11-09 定版。\r
\r
---\r
\r
## 📌 兩種來源，用標籤分\r
\r
| 標籤 | 誰提的 | 修完誰複測 |\r
|---|---|---|\r
| \`PMO驗測\` | PMO 提出的 | 交回 PM，PM 丟回 PMO 自己測 |\r
| \`自行驗測\` | 不是 PMO 提的，我們自己發現的（資服司驗測現場、內部自測、開發時發現） | 該模組測試負責人複測 |\r
\r
- 建單時一定選一個，沒選就看不出修完該轉給誰。\r
- **種類只看標籤，不看建立人**：PMO 的單是小助理用 PM 帳號建的，但 PM 偶爾也會自己建資服司的單。\r
\r
---\r
\r
## 🔁 狀態流程\r
\r
| 步驟 | 誰 | 情況 | 押狀態 | 受託人轉給 |\r
|---|---|---|---|---|\r
| 建單 | 建單人 | 確認是問題 | 待處理 | 該模組 PG |\r
| 建單 | 建單人 | 一看就是新需求或暫時不修 | 待確認 | PM |\r
| 處理 | PG | 修完，\`自行驗測\` 的單 | 已修正 | 該模組測試負責人 |\r
| 處理 | PG | 修完，\`PMO驗測\` 的單 | 已修正 | PM |\r
| 處理 | PG | 修不了或判定是新需求 | 待確認 | PM |\r
| 複測 | 測試負責人 | 複測通過 | 完成 | PM |\r
| 複測 | 測試負責人 | 複測沒過 | 退回修改 | 該模組 PG，留言寫哪裡沒過 |\r
\r
- 「處理中」在統計上 = Jira 的 進行中 ＋ 退回修改。\r
- 不會有「PG 修完丟給測試人員、測試人員再押待確認」：新需求／修不了在 PG 那一步就押待確認轉 PM。\r
- 複測結果寫留言，不要改描述。\r
\r
---\r
\r
## 👤 每個角色身上只會有這些狀態\r
\r
| 角色 | 身上該有的狀態 | 出現就是漏押／漏轉 |\r
|---|---|---|\r
| PG（模組開發負責人） | 待處理、處理中（進行中／退回修改） | 已修正（修完沒轉人）、待確認、完成 |\r
| 測試負責人 | 已修正（限 \`自行驗測\`，等複測） | 待處理（PG 修完沒押已修正）、待確認、完成（複測完沒轉回 PM） |\r
| PM | 待確認、完成、已修正（限 \`PMO驗測\`） | 待處理、處理中（該押待確認沒押） |\r
| 未指派 | 無 | 全部（建單沒押受託人就是漏押） |\r
\r
員額申請（alvis.wu）、甄選作業（Owen Su）的 PG 與測試負責人是同一人，已修正掛自己是正常的。\r
\r
---\r
\r
## 🧭 模組窗口（2026-11-09 版）\r
\r
| 模組 | 開發負責人（PG，建單時的受託人） | 測試負責人（修完轉回給） |\r
|---|---|---|\r
| 入口網站 | 葛俊佑 | yihsin.lai |\r
| 系統管理 | 葛俊佑 | yihsin.lai |\r
| 專案辦公室 | 葛俊佑 | yihsin.lai |\r
| 員額申請 | alvis.wu | alvis.wu |\r
| 甄選作業 | Owen Su | Owen Su |\r
| 役男管理 | Logan.chang | erica.yang |\r
| 成效管理 | chengyu.cheng | christy Kuo |\r
| 管考獎懲 | chengyu.cheng | christy Kuo |\r
| 基金管理 | chengyu.cheng | jill.chan |\r
\r
模組名只用這九個。單子屬於哪個模組，看它掛的「功能」父議題再往上一層的大型工作，所以父系掛錯模組就統計錯、派錯人。窗口異動以最新公告為準。\r
\r
---\r
\r
## 📝 建單必填\r
\r
| 欄位 | 必填 | 規定 |\r
|---|---|---|\r
| 議題類型 | 必填 | 子任務 |\r
| 父系 | 必填 | 掛到該功能的「功能」議題；找不到問該模組 PG，不要隨便掛 |\r
| 摘要 | 必填 | 照下方標題格式 |\r
| 描述 | 必填 | 照下方描述模板 |\r
| 標籤 | 必填 | \`PMO驗測\` 或 \`自行驗測\` 擇一 |\r
| 優先順序 | 必填 | 建單人自判：Highest 立刻修、已影響測試或功能運作；High 影響主流程；Medium 一般；Low 不影響主流程的邊角 |\r
| 受託人 | 必填 | 待處理 → 該模組 PG；待確認 → PM。不可空白 |\r
| 狀態 | 必填 | 確認是問題 → 待處理；新需求或暫不修 → 待確認 |\r
| 截圖／檔案（雲端連結） | 選填 | **資安規定：Jira 不放附件**，不用 Jira 的附件功能、不直接附檔。截圖與測試用的檔案一律上傳雲端（SharePoint），連結貼在描述的「截圖」行。**雲端圖片檔名一律改成單號**，如 \`KAN-1849.png\`；同一張單多張圖不用自己編號，讓系統取成 \`KAN-1849 (1)\`、\`KAN-1849 (2)\`。單號建單後才有，所以先建單、再上傳改名、再把連結貼回描述 |\r
\r
---\r
\r
## 🏷️ 標題格式\r
\r
\`\`\`\r
(新需求)[來源YYYYMMDD][模組] 頁面或功能 > 問題一句話\r
\`\`\`\r
\r
| 段 | 規定 |\r
|---|---|\r
| (新需求) | 不管是測試人員還是 PG 發現的，只要判定是新需求，最前面一定加「(新需求)」四個字（半形括號）。同時狀態押待確認、受託人 PM。不是新需求就沒有這段 |\r
| [來源YYYYMMDD] | PMO 的單寫 \`[PMO驗測20261106/渝傑]\`，斜線後是 PMO 測試人員姓名；資服司驗測現場測出來的寫 \`[資服司驗測20261106]\`；不是在資服司驗測場合發現的（內部自測、開發時發現）寫 \`[自行驗測20261106]\`。日期是發現當天 |\r
| [模組] | 九個模組名之一 |\r
| 頁面或功能 | 選單路徑最後一層或畫面名，有頁面代號（如 PNR023b01）可放這裡 |\r
| 問題一句話 | 60 字內講完「哪裡怎麼了」。帳號、測資、步驟、截圖都寫到描述，不塞標題 |\r
\r
例：\r
\r
\`\`\`\r
[資服司驗測20261106][役男管理] 出境狀態查詢 > 已核准役男未顯示三顆函文按鈕\r
(新需求)[資服司驗測20261029][役男管理] 健保申報匯出 > 退保月份要預設系統年月\r
[PMO驗測20260910/渝傑][甄選作業] 錄用名冊核定查詢 > 選次別查詢後下方按鍵未依舊系統顯示\r
\`\`\`\r
\r
舊的「【PMO/姓名】」「(待確認)」「(re-test)」前綴不再用；已建的單不用回頭改。待確認看狀態、複測看留言。\r
\r
---\r
\r
## 🧾 描述模板\r
\r
測試人員在驗測現場能記下四件事就夠了。不寫環境（修復與驗證都在板橋 SIT 再包版，環境沒有資訊量），不要求逐步操作步驟（麵包屑加測試資料就能重現）。\r
\r
\`\`\`\r
麵包屑:\r
測試資料:\r
現有問題:\r
預期結果:\r
截圖:\r
\`\`\`\r
\r
| 行 | 寫什麼 |\r
|---|---|\r
| 麵包屑 | 問題發生的地方，選單 > 頁面 > 按鈕 |\r
| 測試資料 | 登入帳號、用的檔案（放雲端，連結寫在截圖行）、身分證字號、年度、案號等，PG 要能照著重現 |\r
| 現有問題 | 問題是什麼、畫面怎麼呈現，錯誤訊息原文照貼 |\r
| 預期結果 | 要解決什麼、解決後正確呈現為何；舊系統怎麼做就寫「比照舊系統：…」 |\r
| 截圖 | 選填，沒有寫「無」；貼雲端連結，不掛 Jira 附件；檔名規則見上表 |\r
\r
- 前四行都要有字，沒有就寫「無」，不能只貼一個截圖連結或一張 PMO 表格就送出。\r
- PMO 的單可以把 PMO 原始測試紀錄表格貼在模板下面，但前四行還是要填。\r
\r
新需求的單把「現有問題／預期結果」換成：\r
\r
\`\`\`\r
需求內容:要加什麼、改什麼\r
提出來源:誰提的（資服司承辦／PMO／內部），哪次會議或哪封信\r
\`\`\`\r
\r
### 範例\r
\r
\`\`\`\r
摘要:[資服司驗測20261030][員額申請] 審查作業指引 > 查驗C 審查結果確認 > 點「下載審查總分」出現異常訊息\r
標籤:自行驗測   優先順序:High   受託人:alvis.wu   狀態:待處理\r
\r
麵包屑:員額作業 > 員額審查作業 > 審查作業指引 > 查驗C 營運計畫審查 > 審查結果確認\r
測試資料:管理員帳號 TCA0001\r
現有問題:點「下載審查總分」按鈕，畫面跳出異常訊息，沒有下載任何檔案（訊息原文:操作失敗，請確認資料後重試）\r
預期結果:下載審查總分 Excel\r
截圖:https://…/KAN-2096.jpg\r
\`\`\`\r
\r
---\r
\r
## 🔍 會被列進「疑似漏押」的情況\r
\r
每日統計會附第二張表，逐條套下面規則；該補的人用 Jira 變更紀錄往前推到「最後一個動狀態或受託人卻沒走完流程的人」，PM 只是最後接收方不算，沒人動過就是建單人。**沒選標籤一律算建單人**。\r
\r
| 目前狀態 | 受託人／標籤 | 疑似問題 |\r
|---|---|---|\r
| 任何 | 未指派 | 建單沒押受託人 |\r
| 待處理／處理中 | PM | 新需求／暫不修該押待確認沒押 |\r
| 待處理／處理中 | 本模組測試負責人 | PG 修完沒押已修正 |\r
| 待處理／處理中 | 不是本模組 PG | 受託人派錯人 |\r
| 待處理／處理中 | 本模組 PG 但沒標籤 | 沒選標籤 |\r
| 已修正 | 沒標籤 | 看不出該轉測試負責人還是 PM |\r
| 已修正 | \`PMO驗測\` 但不是 PM | PMO 單已修正該轉回 PM |\r
| 已修正 | \`自行驗測\` 但不是本模組測試負責人 | 修完忘了轉測試負責人 |\r
| 待確認 | 不是 PM | 待確認該掛 PM |\r
| 完成 | 不是 PM | 複測完沒轉回 PM |\r
| 任何 | 標題有「(新需求)」但狀態不是待確認 | 新需求沒押待確認 |\r
\r
統計數字照 Jira 現況，不替人改；押錯回 Jira 改，下次跑自然對。\r
\r
---\r
\r
## ✅ 建完自我檢查\r
\r
1. 標籤有押而且押對：PMO 提的押 \`PMO驗測\`，其他一律 \`自行驗測\`，只能選一個。\r
2. 狀態押對：一般問題「待處理」；新需求或暫不修「待確認」，而且標題最前面有「(新需求)」。\r
3. 受託人跟狀態對得上：待處理 → 該模組 PG；待確認 → PM。不能空白。\r
4. 描述的麵包屑、測試資料、現有問題、預期結果四行，每一行冒號後面都有字，沒有的寫「無」。\r
5. 截圖和檔案都是雲端連結貼在描述，Jira 本身沒有掛附件；雲端檔名是這張單的單號（如 KAN-1849、KAN-1849 (1)），不是手機或 PMO 給的原始檔名。\r
\r
---\r
\r
## 📎 相關檔案\r
\r
| 檔案 | 用途 |\r
|---|---|\r
| \`RDSS_WORK_HELPER\\docs\\20261109_Jira問題單狀態流程與漏押檢核規則.md\` | 規則全文與修訂歷史 |\r
| \`RDSS_WORK_HELPER\\docs\\Jira建單模板_PMO驗測_V1.1.docx\` | 發給建 PMO 單的人的 Word 單頁模板（含範例）；檔名 V 號跟著下方修訂紀錄走 |\r
| \`RDSS_WORK_HELPER\\docs\\Jira建單模板_自行驗測_V1.1.docx\` | 發給測試人員的 Word 單頁模板（含範例） |\r
| \`RDSS_WORK_HELPER\\RDSS_Task_Tracker\\tools\\jira_round_progress.py\` | 每日修復進度統計與疑似漏押表的產生腳本 |\r
\r
---\r
\r
## 🕘 修訂紀錄\r
\r
版本號就是兩份建單模板的檔名 V 號，格式「V大版.小版」：大版（V2.0）是結構性改動，欄位增減、描述模板行數或標題格式改變、流程改變，收到的人要重新學；小版（V1.1）是措辭、補充說明、單條規則收緊或放寬。每改一次規範，這裡加一列、模板升版重發；改模組窗口不升版。\r
\r
| 版本 | 日期 | 異動 |\r
|---|---|---|\r
| V1.0 | 2026-11-09 | 初版：建單必填欄位、標題格式、描述模板（五行）、截圖雲端檔名改單號、模組窗口 2026-11-09 版 |\r
| V1.1 | 2026-11-10 | 資安規定 Jira 不放附件，截圖與檔案一律上雲端、連結貼描述「截圖」行；規則寫進本站第 18 章；模板檔名改 V大版.小版、加修訂紀錄表 |\r
`,ib='# 19. 異動紀錄功能代碼\r\n\r\n使用者做了新增、修改、啟用、停用這類操作時，後端會寫一筆異動紀錄（`RDSYS_USER_OP_LOG`）。紀錄上的「功能代碼」「功能名稱」是 PG 寫在程式裡的字，寫法不一致，「系統管理 > 帳號管理 > 異動紀錄查詢」的下拉就會多出一堆列，客戶照舊系統的代碼也查不到紀錄。\r\n\r\n---\r\n\r\n## 📋 適用範圍\r\n\r\n| 對象 | 要做什麼 |\r\n|---|---|\r\n| 後端 | 任何寫入 `RDSYS_USER_OP_LOG` 的程式（`LogService.createLog`、`LogUtils.log`、直接組 `RdsysUserOpLog`）都照本章填欄位 |\r\n| 前端 | 不產生、不寫死功能代碼；異動紀錄查詢的下拉內容由後端從紀錄表取出 |\r\n\r\n異動紀錄查詢的「功能代碼」下拉 = 紀錄表裡出現過的「功能代碼＋功能名稱」去重複。程式多寫出一種組合，下拉就多一列。\r\n\r\n---\r\n\r\n## 🔢 四條規則\r\n\r\n### 1. 功能代碼用查到的，不拿手邊的頁面代號來填\r\n\r\n| | 寫法 | 例 |\r\n|---|---|---|\r\n| ✓ | 依規則 2 查到的功能代碼 | `ADM_0106`、`PTM_0309`、`RFM_0501`（舊系統有記）；`ADM_210B01`（舊系統沒有，權限表的代碼就是這個） |\r\n| ❌ | 直接拿 controller 的頁面代號／API 代號來填 | `ADM011B01`、`PTM032B01`、`QSP_042B07` |\r\n| ❌ | 兩種混寫 | `RFM032B01(RFM_0501)` |\r\n\r\n判斷對錯看的是「規則 2 查不查得到」，不是長相。頁面代號是新系統 controller 的 URI 前綴，只用在 API 路徑；舊系統留下來的功能代碼多半是 `模組_四碼數字`，新系統才有的功能在權限表的代碼則有 `ADM_210B01`、`PNR_023B01` 這種格式，查到什麼就用什麼。\r\n\r\n### 2. 代碼與名稱的來源\r\n\r\n依序判斷，逐條成立才往下：\r\n\r\n1. 舊系統有記這個功能 → 代碼、名稱、操作行為照舊系統 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\` 的 `FType*.java`（代碼與名稱）與 `LogType*.java`（操作行為）。\r\n2. 舊系統沒記這個功能 → 代碼與名稱照權限表 `RDSYS_PERMISSION` 的 `FUNC_CODE`／`NAME_TEXT`。\r\n3. 兩邊都沒有 → 不自己編，提出來討論後補進本章。\r\n\r\n去哪裡查：\r\n\r\n| 來源 | 查法 |\r\n|---|---|\r\n| 舊系統 | 開 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\FType<模組>.java`，用功能名稱找；操作行為看同目錄 `LogType<模組>.java` |\r\n| 權限表 | 本站沒有列出權限表的內容（563 筆，會異動），直接查資料庫。欄位說明見第 11 章 |\r\n\r\n```sql\r\n-- 用功能名稱或舊系統路徑找權限表的功能代碼（板橋 SIT）\r\nSELECT FUNC_CODE, NAME_TEXT, ACTION_PATH\r\n  FROM dbo.RDSYS_PERMISSION\r\n WHERE NAME_TEXT LIKE N\'%公文簽辦%\';\r\n```\r\n\r\n異動紀錄的代碼與權限表的代碼是兩套來源，舊系統時代就不完全一致（例：釋出案件管理在異動紀錄是 `PTM_0309`，在權限表是 `PTM_0310`）。舊系統有記的功能一律照舊系統的紀錄寫法，新紀錄才會和歷史紀錄排在同一個代碼底下。\r\n\r\n### 3. 功能名稱只寫功能名稱，動作寫在操作行為\r\n\r\n| 欄位 | ❌ | ✓ |\r\n|---|---|---|\r\n| 功能名稱 `FUNC_NAME` | `憑證啟用`、`憑證停用` | `工商憑證及自然人憑證設定` |\r\n| 操作行為 `ACTION_TYPE` | `工商憑證及自然人憑證設定` | `工商憑證及自然人憑證設定-啟用`、`工商憑證及自然人憑證設定-停用` |\r\n\r\n新增、更新、刪除、啟用、停用、列印這類動作一律放 `ACTION_TYPE`。\r\n\r\n### 4. 同一個功能代碼只配一個功能名稱\r\n\r\n同一個代碼寫了兩種名稱，下拉就出現兩列。同一支程式的多個寫入點用同一組常數，不要各處各打一次字串。\r\n\r\n---\r\n\r\n## 📝 各欄位填什麼\r\n\r\n| 欄位 | 內容 | 例 | 常見錯誤 |\r\n|---|---|---|---|\r\n| `FUNC_CODE` | 功能代碼 | `ADM_0203` | 寫成頁面代號 |\r\n| `FUNC_NAME` | 功能名稱 | `系統帳號管理` | 塞進動作 |\r\n| `ACTION_TYPE` | 做了什麼動作 | `帳號停用設定` | 寫成 `UPDATE` 或按鈕文字 |\r\n| `ACTION_DETAIL` | 細節（改前改後、原因） | `KAN-xxxx 測試停用` | — |\r\n| `MAIN_TABLE` | 被異動的資料表 | `ACCOUNT` | — |\r\n| `MAIN_KEYSTRING` | 被異動那筆資料的主鍵值 | `94T129` | 寫成整句說明，之後用主鍵查不到 |\r\n| `USER_ACC` | **登入的操作者** | `NCA001` | 寫成被異動的帳號 |\r\n| `REMOTE_IP` | 操作者 IP | — | — |\r\n\r\n`USER_ACC` 一律取登入者（controller 的 `authentication.getName()` 往下傳），不要用被異動的帳號代替。\r\n\r\n---\r\n\r\n## ☕ 後端寫法\r\n\r\n```java\r\n// ✓ 代碼、名稱用常數；動作寫在 actionType；操作者傳登入者\r\nprivate static final String FUNC_CODE_MANAGE = "ADM_0203";\r\nprivate static final String FUNC_NAME_ACCOUNT_MANAGE = "系統帳號管理";\r\n\r\nlogService.createLog(disableReason,            // actionDetail\r\n        "帳號停用設定",                         // actionType\r\n        FUNC_CODE_MANAGE, FUNC_NAME_ACCOUNT_MANAGE,\r\n        account,                               // mainKeystring：被停用的帳號\r\n        "ACCOUNT",                             // mainTable\r\n        ip, operator);                         // operator：登入者\r\n```\r\n\r\n```java\r\n// ❌ 頁面代號、動作塞進名稱、操作者寫成被異動的帳號\r\nlogService.createLog(disableReason, "停用-確認送出",\r\n        "ADM022B02", "使用者帳號管理",\r\n        account, "ACCOUNT", ip, account);\r\n```\r\n\r\n用列舉的模組（`FTypeXXX`／`LogTypeXXX` 搭配 `LogUtils.log`）同樣適用：`FTypeXXX` 的代碼與名稱照規則 2，`LogTypeXXX` 的第三個參數就是操作行為。\r\n\r\n---\r\n\r\n## ✅ 檢查清單\r\n\r\n- [ ] `FUNC_CODE` 是照規則 2 查到的，不是順手填的頁面代號\r\n- [ ] 代碼與名稱查過舊系統 `FType*`／`LogType*`；舊系統沒有才用權限表\r\n- [ ] 動作寫在 `ACTION_TYPE`，`FUNC_NAME` 沒有「新增／啟用／停用」字樣\r\n- [ ] 同一個代碼在整個專案只有一種名稱\r\n- [ ] `USER_ACC` 是登入者；`MAIN_KEYSTRING` 是主鍵值\r\n- [ ] 做完到異動紀錄查詢操作一次：下拉沒有多出新的一列，選對應代碼查得到剛才那筆\r\n\r\n檢查有沒有寫出權限表查不到的代碼（板橋 SIT）：\r\n\r\n```sql\r\nSELECT L.FUNC_CODE, L.FUNC_NAME, COUNT(*) AS N, MAX(L.ACTION_TIME) AS LAST_TIME\r\n  FROM dbo.RDSYS_USER_OP_LOG L\r\n WHERE NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE = L.FUNC_CODE)\r\n GROUP BY L.FUNC_CODE, L.FUNC_NAME\r\n ORDER BY L.FUNC_CODE;\r\n```\r\n\r\n2026-11-27 的結果是 8 列，都是舊系統自己的代碼：`PTM_0603`、`PTM_0605`、`PTM_0607`、`PTM_0608`、`PTM_0610`、`PTM_0905`、`QSP_0107`、`QSP_0109`。多出別的列時回規則 2 核對：舊系統 `FType*` 查得到就沒問題，查不到就是寫錯了。\r\n\r\n---\r\n\r\n## 📌 現況（2026-11-27）\r\n\r\n- 2026-11-26 已把系統管理、役男管理、基金、甄選、成效、管考、員額共 20 支程式的寫法改回本章規則（KAN-1241、KAN-1762、KAN-2222），後端 main `c881057a3`。\r\n- 板橋 SIT 既有的錯誤代碼紀錄已換掉，下拉由 90 列變 71 列；其他環境重倒板橋 SIT 資料後會帶到（紀錄表不在不覆蓋表清單）。\r\n- 2026-12-09 新增兩種操作行為（舊系統沒有，功能代碼沿用 `ADM_0213`／帳號功能權限設定）：`帳號權限儲存`、`系統權限資料重設`。只在「功能權限異動紀錄」（`ADM_0219`）顯示，「異動紀錄查詢」的清單與下拉都排除，見第 11 章第 13 節。\r\n- 下拉仍有三個代碼各兩列（`AEP_0302`、`PTM_0302`、`PTM_0304`），是舊系統歷史紀錄本身就有兩個名稱，不處理。\r\n',ab=`# 20. DBA 交付包\r
\r
要請 DBA 在資料庫執行的任何東西（改資料、改設定、補權限、加欄位），一律做成同一種格式的交付包。不把 SQL 直接貼在訊息或 Jira 留言裡請 DBA 跑。\r
\r
---\r
\r
## 📋 適用範圍\r
\r
| 對象 | 要做什麼 |\r
|---|---|\r
| 前端、後端 PG | 自己的功能需要改資料庫時，照本章做交付包。不覆蓋表：自己在板橋 SIT 執行，再把包交給 alvis.wu 覆核。其他的表：不自己執行，包直接交給 DBA（副本給 alvis.wu） |\r
| alvis.wu（不在時為 SA） | 覆核不覆蓋表的包，再通知 DBA 同步其他板橋環境；資服司 UAT 與正式環境的後續由他處理 |\r
| DBA | 只收符合本章格式的交付包，照執行單逐步執行板橋環境 |\r
\r
權限表（\`RDSYS_PERMISSION*\`）的異動內容怎麼寫，另依第 11、13 章；交付包的格式同本章。\r
\r
---\r
\r
## 🔁 交付流程\r
\r
1. PG 依本章做出交付包（一個 zip），先在板橋 SIT 試跑（\`@Apply=0\`，不寫入），並對過本章最後的「交付前檢查清單」。\r
2. 看目標表決定誰在板橋 SIT 執行、包交給誰：\r
\r
| 目標表 | 板橋 SIT 誰執行 | 包交給誰 | 之後 |\r
|---|---|---|---|\r
| 在 18 張不覆蓋表 | **PG 自己**（試跑 → \`@Apply=1\` → 驗證），結果寫進執行單 | **alvis.wu** 覆核（不在時交 SA） | alvis.wu 覆核後通知 DBA 同步其他板橋環境，並給一個新的 18 張表版號，請 DBA 把板橋 SIT 的 18 張表備份一次當最新版本（2026-12-11 起；版號 2026-12-16 起，見下一節） |\r
| 其他（一般資料表的修正、改資料表結構） | **DBA**。PG 只試跑，不寫入 | **DBA**，同一則訊息副本給 alvis.wu（不在時副本給 SA） | DBA 執行板橋環境，含板橋 SIT |\r
\r
PG 可以自己在板橋 SIT 寫入的只有不覆蓋表。同一個任務同時改到兩種表時，分成兩包。\r
\r
3. 交付的訊息附一句話：改了什麼、為什麼（有 Jira 單就附單號）、哪些環境要跑、什麼時候要生效。\r
4. 執行結果與錯誤回覆在同一則訊息。PG 收到後把執行單環境表的狀態改成「已執行」並註明日期。\r
5. 資服司 UAT 與正式環境 PG 不用處理：執行單照樣把這兩列要不要跑寫清楚，後續由 alvis.wu 處理。\r
\r
---\r
\r
## 🏷️ 18 張不覆蓋表的版號（2026-12-16 起）\r
\r
板橋 SIT（資料庫 \`rdss\`）的 18 張不覆蓋表是各環境補表的基準。每更新一次就給一個版號，負責人、DBA、SE 都用版號溝通，不說「最新的那份」。\r
\r
| 項目 | 規則 |\r
|---|---|\r
| 版號格式 | 流水號 \`v1\`、\`v2\`、\`v3\`…，每更新一次加 1，數字越大越新。同一天改兩次就是兩個號碼。哪一版是哪天、因為哪一包，查 \`CHANGELOG.md\` |\r
| 誰給版號 | 負責人。通知 DBA 時一起給，接續 \`CHANGELOG.md\` 最後一個版號 |\r
| 第一個版號 | \`v1\`（2026-12-16，PERM-20261216-001）。在這之前沒有版號的 18 張表備份與日期乾淨備份，一律當舊版 |\r
| DBA 的 18 張表備份檔 | 檔名放版號：\`18張表_v1\`＋原副檔名（例：\`18張表_v1.sql\`） |\r
| 18 張表備份放哪 | DBA 的 OneDrive「MSSQL > 固化處理 > 固化<月日>」，資料夾用備份那天的日期，檔名用版號。例：\`固化1216\\18張表_v1.sql\`。連結向 DBA 或負責人索取，不寫在規範 |\r
| 18 張表備份誰用 | **只有 DBA 用**：做日期乾淨備份的第 2 步、板橋 SIT 要還原時。SE 不用這個檔，還原 \`.bak\` 之後不執行它（「測試環境」頁第 8 步：不回填任何表）。乾淨備份裡的 18 張表已經是同一版 |\r
| 日期乾淨備份放哪 | DBA 的 OneDrive「MSSQL」資料夾。SE 從這裡拿檔名是最新版號的那一份。連結向 DBA 或負責人索取，不寫在規範 |\r
| 日期乾淨備份檔 | \`<資料日期 6 碼>_乾淨備份_<版號>\`＋原副檔名。例：\`260620_乾淨備份_v1.bak\` |\r
| 我方交付包 zip | 檔名不變（\`<YYYYMMDD>_DBA_<案名>包.zip\`）。改到 18 張表的包，執行單「備註」寫一行「執行後 18 張表版號：\`v…\`」 |\r
| 我方紀錄 | \`CHANGELOG.md\` 每一版記一筆：版號、因為哪一包、DBA 備份的日期時間、DBA 哪天通知 SE |\r
| 版號在哪裡看得到 | 只在備份檔名與 DBA 的通知；還原進資料庫後，資料庫裡沒有版號。實際核對靠驗收查詢：SE 第 10 步的 29 項要與 DBA 記的數字相同，還原到舊版時權限、角色那幾項會對不上 |\r
\r
### 有更新時的順序\r
\r
1. 負責人用下面的制式訊息通知 DBA，訊息裡給版號，附上交付包。\r
2. DBA 備份板橋 SIT 的 18 張表，檔名放版號；在 \`rdss\` 跑驗收查詢（「測試環境」頁），把第 02～09 項、第 11～19 項的數字跟版號記在一起。\r
3. DBA 當天通知 SE：最新版號是哪一個；SE 手上檔名不是這個版號的備份都是舊版，不再還原；下次要換資料或測到一半要重來，先跟 DBA 要備份。\r
4. DBA 回覆負責人：版號、備份日期時間、檔案位置、哪天通知 SE。負責人記進 \`CHANGELOG.md\`。\r
5. 之後 SE 跟 DBA 要某個日期的備份時，DBA 看那份乾淨備份檔名裡的版號。不是最新版號，就重做「測試環境」頁第 2～6 步，用最新版號命名新的備份再交給 SE。\r
\r
DBA 不用知道測試什麼時候開始：觸發點是 SE 來要備份，SE 從第 3 步知道舊備份不能再用。\r
\r
### 給 DBA 的制式訊息\r
\r
把 \`【】\` 換成這次的內容，附上交付包 zip 一起傳：\r
\r
> 附上 【交付包編號】 的交付包。這包已經在板橋 SIT 執行完，結果寫在執行單裡。其他板橋環境：【照執行單環境表執行／不用跑】。\r
> 這次改到 【資料表英文名稱（中文說明），例：RDSYS_USER_TO_RXLE（角色表）】，它是 18 張不覆蓋表之一。板橋 SIT 的 18 張表從今天起是新版本，版號 【v數字】。\r
>\r
> 再麻煩協助做三件事：\r
> 1. 把板橋 SIT rdss 的 18 張表備份一份，檔名放版號 【v數字】。\r
> 2. 在 rdss 跑一次驗收查詢，把第 02～09 項、第 11～19 項的數字跟版號記在一起。\r
> 3. 通知 SE：18 張表最新版號是 【v數字】；檔名不是這個版號的備份都是舊版，不要再還原；下次要換資料或要重來，先跟你要備份。\r
>\r
> 之後 SE 跟你要備份時：\r
> 4. 看那份乾淨備份檔名裡的版號。不是 【v數字】，就照流程重做第 2～6 步，用新版號命名後再交給 SE。\r
>\r
> 第 1～3 件做好跟我說：版號、備份的日期時間、檔案放在哪、哪一天通知了 SE。\r
\r
---\r
\r
## 🔢 第一步：分類\r
\r
DBA 會把板橋 SIT 的資料整批倒進其他測試環境（**倒資料**）。有些表倒資料時不會被覆蓋（第 17 章的 18 張不覆蓋表），改這些表要在每個環境各下一次 SQL（**固化**）。同一支 SQL 要交給誰、要跑幾個環境，看的是目標表：\r
\r
| 分類 | 條件 | 交給誰 | 要跑哪些環境 |\r
|---|---|---|---|\r
| **A. 倒資料會帶過去** | 改的是資料，目標表**不在** 18 張不覆蓋表 | DBA | 板橋 SIT 一次。下次倒資料會帶到其他環境；其他板橋環境要在倒資料前就生效，執行單列出來各跑一次 |\r
| **B. 要固化** | 改的是資料，目標表**在** 18 張不覆蓋表 | PG 自己在板橋 SIT 執行後，交 alvis.wu 覆核 | 每個環境各一次：板橋 SIT、板橋 UAT、資服司 UAT，正式環境上線時 |\r
| **C. 改資料表結構** | 加欄位、建表、改型別（DDL） | DBA | 倒資料不會改結構，每個環境各一次 |\r
| **D. 每次倒完資料後重跑** | 目標表會被倒資料蓋回舊值，但該環境每次都需要這個值 | 有不覆蓋表交 alvis.wu，否則交 DBA | 該環境每次倒完資料後一次 |\r
\r
**執行單的第一行就寫分類與理由**，例如：\r
\r
\`\`\`text\r
B. 要固化:MAIL_TEMPLATE 在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。\r
\`\`\`\r
\r
一包裡同時有兩種分類時，第一行逐項寫出哪張表屬於哪一類。\r
\r
18 張不覆蓋表（清單與各表註記以第 17 章為準，增減時兩處同步）：\r
\r
\`\`\`text\r
RDSYS_CONFIG            RDSYS_PERMISSION        RDSYS_PERMISSION_USER\r
RDSYS_PERMISSION_SETUP  RDSYS_USER_TO_RXLE      RDSYS_CAROUSEL\r
RDSYS_CAROUSEL_TEXT     CODE_UNIT_PROD          CODE_UNIT_RANGE1\r
CODE_UNIT_RANGE2        CODE_UNIT_COM           JOB_QUARTZ\r
MAIL_ATTACHMENTLIST     MAIL_INFO               MAIL_TEMPLATE\r
TODO_LIST               RDSYS_CODE              RDSYS_FILE_MANAGEMENT\r
\`\`\`\r
\r
\`RDSYS_USER_TO_RXLE\` 拆成兩種處理（2026-12-10 裁定）：\r
\r
| 表內的資料 | 角色代碼 | 分類 |\r
|---|---|---|\r
| 功能角色 | 下列六種以外 | B. 要固化 |\r
| 業務身分 | 4、5、8、9、24、25 | D. 每次倒完資料後重跑：DBA 匯入同一天的舊系統 \`NCA_USER_TO_ROLE\` 後執行 \`PERM-20261210-011\` 整批重載。PG 不另外做交付包改這六種 |\r
\r
分不清時不要猜：先對上面的清單，再查 \`INFORMATION_SCHEMA.COLUMNS\` 確認表名。\r
\r
---\r
\r
## 📦 交付包內容\r
\r
一個資料夾，固定五個檔，打成一個 zip：\r
\r
| 檔案 | 用途 | 規則 |\r
|---|---|---|\r
| \`00_DBA執行單.md\` | 給 DBA 看的說明 | 寫法見下方「執行單寫法」 |\r
| \`01_forward_<說明>.sql\` | 執行異動 | \`@Apply=0\` 試跑會 ROLLBACK，改成 1 才寫入 |\r
| \`02_verification.sql\` | 執行後檢查 | 唯讀；最後一個結果回 \`PASS\` 或 \`FAIL\` |\r
| \`03_rollback_<說明>.sql\` | 還原 | 同樣有 \`@Apply\`；不能還原的項目在檔頭與執行單寫明原因 |\r
| \`SHA256SUMS.txt\` | 四個檔的 SHA-256 | 讓 DBA 確認拿到的檔案沒被改過 |\r
\r
命名：\r
\r
- 資料夾：\`<YYYYMMDD>_<案名>\`，例 \`20261008_QSP010B04_STUDENT_LIMIT_YEAR_加欄位\`\r
- zip：\`<YYYYMMDD>_DBA_<案名>包.zip\`\r
- 案名有 Jira 單號就帶單號，例 \`20261126_KAN-1241_異動紀錄功能代碼換碼\`\r
\r
**一包只裝一個來源的異動。** 不同任務各做一包；已經交付過的包不再混進新的 zip。\r
\r
範本在下載包的 \`assets/dba-package/\`，複製後把 \`【】\` 的地方換掉。\r
\r
---\r
\r
## 🗄️ SQL 寫法\r
\r
### \`01_forward_*.sql\`\r
\r
- 檔頭註解第一行與執行單第一行相同（分類與理由），接著寫做什麼、只動哪些表與欄位、能不能重複執行。\r
- 開頭檢查主機與資料庫名稱，連錯資料庫直接 \`THROW\`，不寫入。\r
- \`DECLARE @Apply bit=0;\`：0 試跑並 ROLLBACK，1 才 COMMIT。\r
- 整段包在 \`BEGIN TRY … BEGIN TRANSACTION … END TRY BEGIN CATCH\` 裡，出錯整批取消。\r
- 異動後在同一個交易內自我檢查（筆數、殘留筆數），不符就 \`THROW\`。\r
- 最後回一列結果：\`RESULT\`（\`COMMITTED\`／\`DRY_RUN_ROLLED_BACK\`）、資料庫名稱、每個異動的筆數。\r
- 可重複執行：重跑不會多改、不會出錯。\r
\r
檢查主機與資料庫名稱有兩種寫法，擇一：\r
\r
| 寫法 | 什麼時候用 | 執行單要寫什麼 |\r
|---|---|---|\r
| 留 \`REPLACE_DATABASE\`／\`REPLACE_SERVER\` 讓 DBA 替換 | 同一支要跑多個環境 | 環境表逐列寫出兩個值的實值，並註明哪個是資料庫名、哪個是執行個體名 |\r
| 腳本內寫死允許的主機與資料庫名稱 | 只跑固定幾個資料庫 | 寫明「不需要替換任何參數」 |\r
\r
改資料表結構（C）另外要做：加欄位前先查欄位是否已存在，存在就不再加；還原刪欄位前先列出已填值的筆數，並用第二個開關 \`@ConfirmedDataLoss\` 確認。\r
\r
寫法限制：\r
\r
- 用 SQL Server 語法。簡單查詢或刪除不用 \`WITH\` 開頭；不建 \`#temp table\`，除非真的要重複使用中間結果。\r
- 刪除寫 \`DELETE FROM 表 WHERE …\`，不寫 \`DELETE 別名 FROM 表 別名 JOIN …\`。\r
- \`RDSYS_CONFIG\` 只改指定 \`S_CODE\` 的 \`CONTENT\`，不整表覆蓋。\r
- \`RDSYS_PERMISSION_USER.ACCOUNT = 'NULL'\` 是字串，不是 SQL 的 NULL。\r
- 權限表的 SN 不寫死：新增取 \`MAX+1\`，父節點用 \`FUNC_CODE\` 查。\r
- 動到下列任一項，同一支 forward、同一個交易要連動 \`RDSYS_PERMISSION_SETUP\`（個人權限設定檔），規則見第 11 章第 12 節：\r
  - 新增或刪除個人授權（\`RDSYS_PERMISSION_USER.ACCOUNT\` 不是字串 \`'NULL'\`）\r
  - 改 \`RDSYS_PERMISSION.FUNC_CODE\`\r
  - 改 \`RDSYS_PERMISSION.NAME_TEXT\` 或 \`ACTION_PATH\`\r
\r
### \`02_verification.sql\`\r
\r
- 唯讀，不出現 \`INSERT\`／\`UPDATE\`／\`DELETE\`／\`ALTER\`／\`DROP\`。\r
- 每一段前面用註解寫「應該看到什麼」。\r
- 最後一個結果是一格 \`CHECK_RESULT\`：\`PASS:…\` 或 \`FAIL:原因\`。\r
\r
### \`03_rollback_*.sql\`\r
\r
- 與 forward 相同的主機／資料庫檢查與 \`@Apply\`。\r
- 還原需要執行前的舊值時，另附 \`00_backup_select.sql\`（唯讀，列出會被改的資料與還原語法），執行單寫明「執行前先跑並存檔」。\r
- 不提供還原的項目，在檔頭與執行單寫明原因與替代做法。\r
\r
---\r
\r
## 📝 執行單寫法\r
\r
DBA 不需要懂程式，照著做就能完成。固定這幾段：\r
\r
| 段落 | 內容 |\r
|---|---|\r
| 第一行 | 分類與理由（A／B／C／D） |\r
| 標題與交付資訊 | 案名、交付日期、做這包的 PG、來源（有 Jira 單寫單號，沒有就寫一句原因） |\r
| 要做什麼 | 用人話講改了什麼、為什麼、只動哪些表；註明不改結構／不刪資料／可重複執行 |\r
| 什麼時候跑 | 與後端部署的先後順序；D 類寫明每次倒完資料後 |\r
| 哪些環境 | 環境表，見下方 |\r
| 檔案 | 每個檔的用途 |\r
| 執行順序 | 「第 1 步、第 2 步…」，每一步寫開哪個檔、改哪一行、應該看到什麼 |\r
| 出現錯誤時 | 表：訊息／意思／處理 |\r
| 還原 | 什麼情況才還原、怎麼做 |\r
| 設定檔連動（權限包必填） | 動到 \`RDSYS_PERMISSION*\` 的包才有這段，二選一：\`已連動：\`哪些帳號、哪些代碼、新增或刪除幾筆；\`免連動：\`第 11 章第 12 節列的理由之一 |\r
| 備註 | 副作用、與其他包的關係 |\r
\r
環境表規則：\r
\r
- 逐列寫**板橋 SIT、板橋 UAT、資服司 UAT（rdssuat）、正式**，四個都要有。不用跑的環境也要列，寫「不執行」與原因。\r
- 環境名稱寫全。只寫「UAT」分不出是板橋還是資服司。\r
- 每列有：主機／資料庫、要填的參數實值、查到的現況（附查詢日期）、狀態（已執行＋日期＋執行人／待執行）、由誰執行。\r
- 現況是查資料庫得到的，不憑印象寫。查不到的環境寫「未查」。\r
\r
步驟寫法：\r
\r
- 每一步都有：開哪個檔、要不要改東西（改哪一行、改成什麼）、執行後應該看到的欄位與值。\r
- 條件一個一行。不寫「三者皆成立」這種要讀的人自己拆的話。\r
- 不用自己編的代號（G1、方案甲）。\r
- 結果與錯誤怎麼回報，寫「回覆在收到這包的同一則訊息」。\r
\r
不能寫進交付包的東西：\r
\r
- 密碼、API KEY、Token、\`RDSYS_CONFIG\` 整表內容。\r
- 個資（身分證字號、姓名、信箱）。要指定資料用主鍵或帳號。\r
- 簡體字。\r
\r
---\r
\r
## 🌐 環境實值\r
\r
| 環境 | 主機 | 資料庫名 | 執行個體名（\`SERVERPROPERTY('ServerName')\`） | 由誰執行 |\r
|---|---|---|---|---|\r
| 板橋 SIT | 104.199.162.243 | \`rdss\` | \`ff987e01f09eba3\` | 不覆蓋表：PG 自己。其他：DBA（PG 只試跑） |\r
| 板橋 UAT | 104.199.162.243 | \`rdss_n\` | \`ff987e01f09eba3\` | DBA |\r
| 板橋分期測試 | 104.199.162.243 | \`rdss_0101\`、\`rdss_0415\`、\`rdss_0620\`、\`rdss_0924\` | \`ff987e01f09eba3\` | DBA |\r
| 資服司 UAT（rdssuat） | 10.193.15.100 | \`rdss\` | 執行前由執行的人查 | PG 不用處理，由 alvis.wu 協調 |\r
| 正式 | 上線時確認 | 同左 | 同左 | PG 不用處理，由 alvis.wu 協調 |\r
\r
查實際連到哪裡：\r
\r
\`\`\`sql\r
SELECT DB_NAME() AS DATABASE_NAME, SERVERPROPERTY('ServerName') AS SERVER_NAME;\r
\`\`\`\r
\r
前者填資料庫名、後者填執行個體名，**兩個不要對調**（2026-11-06 發生過填反，腳本直接報錯）。\r
\r
板橋 SIT 一律由 PG 先試跑：\`@Apply=0\`，確認回 \`DRY_RUN_ROLLED_BACK\` 與預期筆數，把筆數寫進執行單當參考值。\r
\r
- 不覆蓋表：PG 接著自己 \`@Apply=1\` 執行、跑驗證，把板橋 SIT 那列寫成「已執行」。\r
- 其他的表：PG 到試跑為止，寫入交給 DBA。\r
- 板橋 SIT 以外的環境，PG 都不自己執行。\r
\r
---\r
\r
## ✅ 交付前檢查清單\r
\r
- [ ] 執行單第一行是分類與理由\r
- [ ] 五個檔齊全，檔名照規則\r
- [ ] 環境表有板橋 SIT、板橋 UAT、資服司 UAT、正式四列，每列有實值、現況、狀態、由誰執行\r
- [ ] forward 有主機／資料庫檢查、\`@Apply\`、交易、自我檢查、結果列，可重複執行\r
- [ ] forward 在板橋 SIT 試跑過，結果寫進執行單；不覆蓋表的包已在板橋 SIT 執行並驗證通過\r
- [ ] verification 是唯讀，最後回 \`PASS\`／\`FAIL\`\r
- [ ] rollback 可用，或已寫明為什麼不提供\r
- [ ] 步驟是「第 N 步」，每步寫了應該看到什麼\r
- [ ] 執行單寫了結果與錯誤回覆在同一則訊息\r
- [ ] 沒有密碼、金鑰、個資、簡體字\r
- [ ] 一包只有一個來源的異動\r
- [ ] 權限包有「設定檔連動」段；寫「已連動」的，forward 有寫 \`RDSYS_PERMISSION_SETUP\`，verification 有設定檔一致性段\r
- [ ] \`SHA256SUMS.txt\` 與檔案相符\r
\r
有裝 skill 的話，\`python -X utf8 tools\\dba_package.py check <資料夾>\` 會檢查上面能自動判斷的項目。\r
\r
---\r
\r
## 🤖 用 skill 產生\r
\r
Claude Code 使用者可以裝 \`dba-package\` skill（向 alvis.wu 索取），打 \`/dba-package\` 後它會：\r
\r
1. 問要改什麼、為什麼、哪些環境。\r
2. 依目標表分類（A／B／C／D）。\r
3. 有資料庫連線就唯讀查各環境現況。\r
4. 套範本產生四個檔，在板橋 SIT 試跑。\r
5. 跑檢查、算 SHA-256、打 zip。\r
6. 告訴你這包要交給誰，以及交付時要附的那一句說明。\r
\r
沒有用 Claude Code 的人，複製 \`assets/dba-package/\` 的範本照本章手做，格式相同。\r
\r
---\r
\r
## 📌 範例\r
\r
| 交付包 | 分類 | 重點 |\r
|---|---|---|\r
| \`20261008_QSP010B04_STUDENT_LIMIT_YEAR_加欄位\` | C | 加欄位前先查是否存在；還原要兩個開關 |\r
| \`20261126_KAN-1241_異動紀錄功能代碼換碼\` | A | 板橋 SIT 的筆數寫進執行單當參考值；附 \`00_backup_select.sql\` |\r
| \`20261201_板橋分期測試DB_倒資料後密碼時間與排程總開關\` | D | 腳本內寫死允許的四個資料庫，不需要替換參數 |\r
`,sb=`# 21. 權限問題排查與處理\r
\r
> 建立日期：2026-12-15\r
> 適用：所有模組 PG，以及 PG 使用的 AI 工具\r
> 本章的查詢於 2026-12-15 在板橋 SIT 逐支執行過；第 4 節的判斷規則依同日的後端程式核對\r
\r
**PG 怎麼用：** 把這份檔案交給你的 AI 工具，講一句遇到什麼問題就可以，不用另外說明做法。例：「照這份檔案幫我查：板橋 SIT，帳號 ○○○ 看不到『○○○』這一頁」。\r
\r
**AI 工具讀到這份檔案時：** PG 把這份檔案交給你、講了一個權限相關的問題，就是要你照本章處理。從第 1 節開始，照裡面的順序做。缺的資料由你問 PG，不要猜。\r
\r
收到「看不到功能」「進不去」「不該看到卻看到」「兩個環境不一樣」這類回報時，從查原因、判定該不該改、改資料到交付，整套照本章做。各模組的頁面由各模組 PG 自己查、自己處理，負責人（alvis.wu，不在時找 SA）只做最後的覆核。\r
\r
本章只講順序、查詢與判斷。下列內容在其他章，本章不重複：\r
\r
| 要看什麼 | 在哪一章 |\r
|---|---|\r
| 權限表的欄位、角色清單、新增頁面的步驟、前端路由對應 | 第 11 章 |\r
| 個人權限設定檔連動、「帳號功能權限設定」能改什麼 | 第 11 章第 12、13 節 |\r
| 頁面權限與功能權限的差別、最大管理員 | 第 13 章 |\r
| 18 張不覆蓋表、倒資料 | 第 17 章（只在站台上，沒有 MD；18 張表的清單第 20 章也有一份） |\r
| 交付包格式、各環境的資料庫名稱 | 第 20 章 |\r
\r
---\r
\r
## 目錄\r
\r
1. AI 工具從這裡開始\r
2. 先分是哪一種問題\r
3. 查之前先確認三件事\r
4. 系統怎麼判斷看不看得到\r
5. 查詢（Q01～Q12）\r
6. 查出來的結果代表什麼\r
7. 要改權限資料時\r
8. 跨模組怎麼處理\r
9. 要先問負責人的情況\r
10. 回報格式\r
11. 不可以做的事\r
\r
---\r
\r
## 1. AI 工具從這裡開始\r
\r
本節是寫給 AI 工具的，「你」指 AI。PG 把這份檔案交給你，並講了一個權限相關的問題（看不到頁面、進不去、不該看到卻看到、兩個環境不一樣、報表少資料、登入後說沒有權限），就照 1.1 到 1.4 的順序開始做。\r
\r
### 1.1 先把五項資料問齊\r
\r
開始查之前要有這五項。PG 已經講的不再問。缺的一次問完，不要猜：\r
\r
1. 哪個環境。要全名：板橋 SIT、板橋 UAT、板橋分期測試哪一組、資服司 UAT、正式。PG 只說「UAT」或「板橋」時，問是哪一個網址。\r
2. 哪個帳號。\r
3. 哪一頁。頁面名稱或功能代碼都可以；只有名稱時用 Q02 找功能代碼。是 API 被擋就要 API 路徑。\r
4. 預期看到什麼、實際看到什麼。\r
5. 誰回報的、哪一天。\r
\r
### 1.2 確認查詢由誰執行\r
\r
| 情況 | 怎麼做 |\r
|---|---|\r
| 你有資料庫連線工具，而且連得到那個環境 | 先執行第 3.1 節的那一句，確認連到的是哪個資料庫，再自己執行查詢 |\r
| 你沒有資料庫連線 | 把查詢裡角括號的地方換成實際的值，一次交一支給 PG 執行。PG 把結果貼回來再做下一支 |\r
| 環境是資服司 UAT 或正式 | PG 也連不到。把要跑的查詢換好值、整理成一份，請 PG 交給我方 SE 執行 |\r
\r
每支查詢單獨執行。有些工具一次只回第一個結果集。\r
\r
### 1.3 照這個順序做，不跳步\r
\r
1. 第 2 節：判斷是哪一種問題，決定要用哪幾支查詢。\r
2. 第 3 節：確認環境、資料日期、程式版本。\r
3. 第 5 節：執行查詢，把結果原樣列出來。\r
4. 第 6 節：對照結果說明原因。\r
5. 看要不要改資料：\r
   - 不用改資料（重新登入、等推版、等後端重啟這一類）：直接做第 6 步。\r
   - 要改資料：先告訴 PG 原因與打算怎麼改，再照第 7 節做。\r
   - 遇到第 9 節列的情況：列出來交給 PG 去問負責人，不自己決定。\r
6. 照第 10 節的格式回報。\r
\r
每做完一步，用一兩句話告訴 PG 查到什麼，再做下一步。\r
\r
### 1.4 什麼時候要讀其他檔案\r
\r
只查原因，這一份檔案就夠。下列情況才需要其他檔案。它們和本檔在下載包的同一個資料夾：你讀得到那個資料夾就自己開；讀不到就請 PG 補給你，講明要哪一份、用來做什麼。\r
\r
| 什麼時候 | 要哪一份 |\r
|---|---|\r
| 要改權限資料（第 7 節） | \`20-DBA交付包.md\`、\`assets/dba-package/\` 的四個範本、\`11-頁面權限.md\` |\r
| 改的是個人授權 | 再加 \`assets/permission/setup_consistency_check.sql\` |\r
| 選單有、頁面打不開，要對前端路由 | \`11-頁面權限.md\` 第 8、9 節 |\r
| 進得去但不能操作 | \`13-權限模型與最大管理員規範.md\` |\r
| 身分代碼或模組代碼不知道是什麼 | \`11-頁面權限.md\` 第 3、8 節 |\r
| 跨模組，要找對方模組的 PG | \`18-Jira問題單.md\` 的「模組窗口」 |\r
\r
### 1.5 必須守的限制\r
\r
- 只執行本章的唯讀查詢。任何新增、修改、刪除一律做成第 20 章的交付包，不直接對資料庫下指令。\r
- 板橋 SIT 以外的環境不寫入。\r
- 查詢只回帳號、代碼、筆數。不查、不輸出、不寫進檔案的資料：姓名、身分證字號、電話、信箱。\r
- \`RDSYS_CONFIG\` 只查指定代碼，不整表撈。\r
- 沒有依據（第 7.1 節）就不下「應該開給誰」的結論，列成待確認。\r
- 第 11 節列的事都不做。\r
\r
---\r
\r
## 2. 先分是哪一種問題\r
\r
| 回報的說法 | 先懷疑什麼 | 用哪幾支查詢 |\r
|---|---|---|\r
| 選單看不到某一頁 | 帳號狀態、這一頁有沒有全域關閉、帳號的身分有沒有授權 | Q01、Q02、Q04 |\r
| 選單有，點進去被擋、空白或跳回首頁 | API 沒有放行、前端路由沒對上、後端快取還是舊的 | Q05，再對第 11 章第 8、9 節 |\r
| 進得去，但按鈕按了說沒有權限，或查不到資料 | 不是頁面權限。是功能權限或資料歸屬（程式裡的身分判斷、模組自己的角色表） | 第 13 章，直接看該功能的 Service |\r
| 不該看到的人看到了 | 是哪一條授權給的 | Q04、Q06 |\r
| 報表或清單少資料（少列單位、少列役男） | 角色表的業務身分沒帶齊，或資料日期不同 | Q08、Q09 |\r
| 兩個環境看到的不一樣 | 是不是同一個資料日期、程式版本一不一樣、權限資料一不一樣 | Q08 兩邊各跑一次 |\r
| 之前有的頁面不見了，或已收回的頁面又出現 | 個人權限設定檔與實際授權不一致，有人在畫面按了「儲存」 | Q07 |\r
| 登入就顯示「帳號尚未設定可使用的系統權限」 | 帳號查不到任何授權。整個環境都這樣時，是倒資料後權限表沒補齊 | Q01、Q08 |\r
\r
---\r
\r
## 3. 查之前先確認三件事\r
\r
### 3.1 是哪個環境、哪個資料庫\r
\r
- 環境與資料庫名稱的對照（與第 20 章「環境實值」相同）：\r
\r
| 環境 | 資料庫名稱 |\r
|---|---|\r
| 板橋 SIT | \`rdss\` |\r
| 板橋 UAT | \`rdss_n\` |\r
| 板橋分期測試（四組） | \`rdss_0101\`、\`rdss_0415\`、\`rdss_0620\`、\`rdss_0924\` |\r
| 資服司 UAT（rdssuat） | \`rdss\`（在資服司的主機，PG 連不到） |\r
| 正式 | 上線時確認 |\r
\r
- 板橋 SIT、板橋 UAT、板橋四組分期測試的資料庫在同一台主機，名稱不同。\r
- 測試人員說「板橋」不一定是板橋 SIT，要問清楚是哪一個網址。\r
- 連上之後先確認連到哪裡：\r
\r
\`\`\`sql\r
SELECT DB_NAME() AS DATABASE_NAME, SERVERPROPERTY('ServerName') AS SERVER_NAME;\r
\`\`\`\r
\r
- 資服司 UAT 與正式環境 PG 連不到。要查就把本章的查詢交給我方 SE 執行，請他把結果貼回來。DBA 只管板橋環境，資服司環境的事不問 DBA。\r
\r
### 3.2 那個環境現在是哪一天的資料\r
\r
- 用 Q08 看最後一筆操作紀錄時間與各作業年度。\r
- 板橋 SIT 不是任何一個日期的乾淨資料。板橋四組分期測試各自是一個日期。資服司 UAT 每一輪測試會換成不同日期的資料。\r
- 資料日期不同，帳號、業務身分、筆數本來就不一樣，不能拿來互相對照。要對照就找同一個日期的環境。\r
\r
### 3.3 程式有沒有推版、後端有沒有重啟、使用者有沒有重新登入\r
\r
- 權限資料比程式新：選單會出現還打不開的頁。先講「程式還沒推到這個環境」，不要先猜是權限問題。\r
- 改了授權、後端沒有重啟：各身分的 API 放行名單有快取，最長留 7 天，重啟才更新。\r
- 使用者沒有重新登入：前端的選單資料存在瀏覽器，重新登入才更新。\r
\r
---\r
\r
## 4. 系統怎麼判斷看不看得到\r
\r
### 4.1 帳號有哪些身分\r
\r
帳號的身分是這兩個來源合起來（\`AccountRepository.selectRolesByAccount\`）：\r
\r
- \`ACCOUNT.ACC_TYPE\`：帳號類型\r
- \`RDSYS_USER_TO_RXLE.ACC_TYPE\`：角色表掛的身分，一個帳號可以有很多筆\r
\r
### 4.2 選單出不出現\r
\r
依 \`AccountRepositoryCustImpl.selectAccountAndPermissionByAccount\`（\`/RDP022A01/permission\`）。下列條件全部成立，這一頁才會出現在選單：\r
\r
1. 帳號狀態是 \`1\`（正常）。\r
2. 這一頁 \`RDSYS_PERMISSION.VISIBILITY = 1\`。\r
3. \`RDSYS_PERMISSION_USER\` 有這一頁的授權，而且是下面任一種：\r
   - 個人授權：\`ACCOUNT\` 等於這個帳號。\r
   - 整類規則：\`ACCOUNT\` 是字串 \`'NULL'\`，而且 \`USER_TYPE\` 是帳號的任一個身分。\r
   - 整類規則：\`ACCOUNT\` 是字串 \`'NULL'\`，而且 \`USER_TYPE = -1\`（所有登入的帳號都有）。\r
\r
補充：\r
\r
- 上層選單不用另外授權，底下有看得到的頁就會自動帶出來。\r
- \`USER_TYPE = -2\` 是公開頁：會回給前端當路由用，但不進選單。\r
- 授權列的起訖時間（\`START_TIME\`、\`STOP_TIME\`）選單查詢不比對。\r
- 選單每次都直接查資料庫，沒有後端快取；改完資料，使用者重新登入就會變。\r
\r
### 4.3 API 放不放行\r
\r
依 \`AuthorizationService.hasPermission\`。請求路徑先整理：去掉開頭的 \`/\`、轉大寫、第 4 個字元是 \`_\` 就拿掉。整理後的路徑只要「開頭等於」放行名單裡的任一個前綴，就放行。\r
\r
放行名單是這兩種合起來：\r
\r
- 帳號每一個身分有授權的頁面，取功能代碼前 6 碼（同樣整理過）。\r
- 帳號自己的個人授權頁面，取功能代碼前 6 碼。\r
\r
這個做法有三個後果，查問題與改資料時都要記得：\r
\r
1. 比的是前綴，不是整個代碼。同一個前綴底下的頁面共用放行。上層選單的功能代碼只有 3 碼（例如 \`PNR\`），身分只要有那一筆授權，整個模組的 API 都會放行。\r
2. 身分那一條不看 \`ACCOUNT\` 欄，也不看 \`VISIBILITY\`。給某個帳號的個人授權，同一個 \`USER_TYPE\` 的其他帳號 API 也會放行（選單不會出現）。\r
3. 身分的放行名單有後端快取，最長 7 天，登出登入不會清，後端重啟才更新。帳號個人的部分登出時會清。\r
\r
所以「選單看得到」和「API 打得通」是兩件事，要分開查（Q04 查選單、Q05 查 API）。\r
\r
### 4.4 頁面裡面的操作\r
\r
進得了頁面不代表按鈕能按、資料查得到。那是功能權限與資料歸屬，寫在各功能的 Service 與模組自己的角色表，依第 13 章查。不要為了讓某個帳號能操作，就去補頁面授權或把它掛進模組角色表。\r
\r
### 4.5 前端\r
\r
前端把選單資料存在瀏覽器，重新登入才更新。頁面路徑怎麼對到前端路由，見第 11 章第 8 節。\r
\r
---\r
\r
## 5. 查詢（Q01～Q12）\r
\r
用法：\r
\r
- 全部是唯讀。把 \`<帳號>\`、\`<功能代碼>\` 這類用角括號包起來的地方換成實際的值。\r
- 每支單獨執行。\r
- 預設查連線所在的資料庫。要查同一台主機上的另一個資料庫，把 \`dbo.\` 改成 \`資料庫名.dbo.\`。\r
\r
### Q01　這個帳號是什麼身分\r
\r
什麼時候用：任何帳號相關的回報，第一支先跑這個。\r
\r
<!-- Q01 -->\r
\`\`\`sql\r
DECLARE @Account varchar(50) = '<帳號>';\r
SELECT N'帳號本身' AS 來源, CONVERT(int, A.ACC_TYPE) AS 身分代碼, C.TYPE_NAME AS 身分名稱,\r
       CASE A.STATUS WHEN '0' THEN N'0 申請中' WHEN '1' THEN N'1 正常' WHEN '2' THEN N'2 申請退回'\r
                     WHEN '3' THEN N'3 停用' ELSE A.STATUS END AS 帳號狀態,\r
       (SELECT COUNT(*) FROM dbo.RDSYS_PERMISSION_USER U\r
        WHERE U.ACCOUNT = 'NULL' AND U.USER_TYPE = A.ACC_TYPE) AS 授權筆數\r
FROM dbo.ACCOUNT A\r
LEFT JOIN dbo.CODE_USER_RXLE C ON C.ACC_TYPE = A.ACC_TYPE\r
WHERE A.ACCOUNT = @Account\r
UNION ALL\r
SELECT N'角色表', CONVERT(int, R.ACC_TYPE), C.TYPE_NAME, N'',\r
       (SELECT COUNT(*) FROM dbo.RDSYS_PERMISSION_USER U\r
        WHERE U.ACCOUNT = 'NULL' AND U.USER_TYPE = R.ACC_TYPE)\r
FROM dbo.RDSYS_USER_TO_RXLE R\r
LEFT JOIN dbo.CODE_USER_RXLE C ON C.ACC_TYPE = R.ACC_TYPE\r
WHERE R.ACCOUNT = @Account\r
UNION ALL\r
SELECT N'個人授權', NULL, N'(不分身分,直接給這個帳號)', N'', COUNT(*)\r
FROM dbo.RDSYS_PERMISSION_USER U\r
WHERE U.ACCOUNT = @Account\r
ORDER BY 1, 2;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 沒有「帳號本身」那一列：這個資料庫沒有這個帳號。先回頭確認環境與資料日期。\r
- 帳號狀態不是 \`1 正常\`：選單一頁都不會有，不用再往下查授權。\r
- 「角色表」的列是它另外掛的身分。身分名稱查不到時，對第 11 章第 3 節的角色表。\r
- 「授權筆數」是那個身分整類開了幾頁。全部加起來是 0，登入就會顯示「帳號尚未設定可使用的系統權限」。\r
\r
### Q02　用名稱找頁面的功能代碼\r
\r
什麼時候用：只知道頁面名稱，不知道功能代碼。\r
\r
<!-- Q02 -->\r
\`\`\`sql\r
DECLARE @Keyword nvarchar(40) = N'<頁面名稱的一部分>';\r
SELECT P.SN, P.FUNC_CODE, ISNULL(PP.NAME_TEXT + N' > ', N'') + P.NAME_TEXT AS 選單位置,\r
       P.ACTION_PATH, P.VISIBILITY\r
FROM dbo.RDSYS_PERMISSION P\r
LEFT JOIN dbo.RDSYS_PERMISSION PP ON PP.SN = P.PARENT_SN\r
WHERE P.NAME_TEXT LIKE N'%' + @Keyword + N'%'\r
   OR P.ACTION_PATH LIKE N'%' + @Keyword + N'%'\r
ORDER BY P.FUNC_CODE, P.SN;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 同名的頁面可能有好幾筆（不同模組、新舊節點），用「選單位置」與 \`ACTION_PATH\` 確認是哪一筆。\r
- \`ACTION_PATH\` 是空的那一筆是上層選單，不是頁面。\r
- \`VISIBILITY = 0\` 是全域關閉，誰都不會在選單看到。\r
\r
### Q03　這一頁開給哪些身分、哪些個人\r
\r
什麼時候用：要知道一頁現在的給法；改資料前記錄現況也用這支。\r
\r
<!-- Q03 -->\r
\`\`\`sql\r
DECLARE @FuncCode varchar(15) = '<功能代碼>';\r
SELECT P.SN, P.FUNC_CODE, P.NAME_TEXT, P.VISIBILITY,\r
       CONVERT(int, U.USER_TYPE) AS 身分代碼,\r
       CASE U.USER_TYPE WHEN -1 THEN N'(所有登入的帳號)' WHEN -2 THEN N'(公開頁,不進選單)'\r
                        ELSE C.TYPE_NAME END AS 身分名稱,\r
       CASE WHEN U.PERMISSION_SN IS NULL THEN N'(沒有任何授權)'\r
            WHEN U.ACCOUNT = 'NULL' THEN N'整類規則' ELSE N'個人授權' END AS 給法,\r
       COUNT(U.PERMISSION_SN) AS 筆數,\r
       SUM(CASE WHEN U.ACCOUNT <> 'NULL' AND A.STATUS = '1' THEN 1 ELSE 0 END) AS 其中狀態正常的帳號數\r
FROM dbo.RDSYS_PERMISSION P\r
LEFT JOIN dbo.RDSYS_PERMISSION_USER U ON U.PERMISSION_SN = P.SN\r
LEFT JOIN dbo.CODE_USER_RXLE C ON C.ACC_TYPE = U.USER_TYPE\r
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT = U.ACCOUNT\r
WHERE P.FUNC_CODE = @FuncCode\r
GROUP BY P.SN, P.FUNC_CODE, P.NAME_TEXT, P.VISIBILITY, U.USER_TYPE, C.TYPE_NAME,\r
         CASE WHEN U.PERMISSION_SN IS NULL THEN N'(沒有任何授權)'\r
              WHEN U.ACCOUNT = 'NULL' THEN N'整類規則' ELSE N'個人授權' END\r
ORDER BY P.SN, 給法, U.USER_TYPE;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 「整類規則」一列代表整個身分都看得到。\r
- 「個人授權」的筆數是有幾個帳號被單獨給這一頁。這支不列帳號；要看是誰，另外用 \`RDSYS_PERMISSION_USER\` 查 \`ACCOUNT\` 欄，只列帳號，不帶姓名。\r
- 同一個功能代碼查出兩個 \`SN\`：代碼重複，停下來告訴負責人，不要自己處理。\r
\r
### Q04　這個帳號對這一頁，逐項檢查\r
\r
什麼時候用：「某帳號看不到某一頁」或「不該看到卻看到了」。\r
\r
<!-- Q04 -->\r
\`\`\`sql\r
DECLARE @Account varchar(50) = '<帳號>', @FuncCode varchar(15) = '<功能代碼>';\r
SELECT P.SN, P.FUNC_CODE, P.NAME_TEXT,\r
  CASE WHEN A.ACCOUNT IS NULL THEN N'否:查無這個帳號' WHEN A.STATUS = '1' THEN N'是'\r
       ELSE N'否:帳號狀態是 ' + A.STATUS END AS [1 帳號狀態正常],\r
  CASE WHEN P.VISIBILITY = 1 THEN N'是' ELSE N'否:這一頁全域關閉' END AS [2 頁面有開放],\r
  CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U\r
                    WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = A.ACCOUNT)\r
       THEN N'是' ELSE N'否' END AS [3 有個人授權],\r
  ISNULL(STUFF((SELECT N'、' + CONVERT(nvarchar(10), CONVERT(int, U.USER_TYPE))\r
                FROM dbo.RDSYS_PERMISSION_USER U\r
                WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = 'NULL'\r
                  AND (U.USER_TYPE = -1 OR U.USER_TYPE = A.ACC_TYPE\r
                       OR U.USER_TYPE IN (SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R\r
                                          WHERE R.ACCOUNT = A.ACCOUNT))\r
                ORDER BY U.USER_TYPE FOR XML PATH('')), 1, 1, N''), N'否') AS [4 帳號的身分有整類規則(列出身分代碼)],\r
  ISNULL(STUFF((SELECT N'、' + CONVERT(nvarchar(10), CONVERT(int, U.USER_TYPE))\r
                FROM dbo.RDSYS_PERMISSION_USER U\r
                WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = 'NULL' AND U.USER_TYPE <> -2\r
                ORDER BY U.USER_TYPE FOR XML PATH('')), 1, 1, N''), N'沒有') AS [這一頁整類開給哪些身分],\r
  CASE WHEN A.STATUS = '1' AND P.VISIBILITY = 1\r
        AND (EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U\r
                     WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = A.ACCOUNT)\r
          OR EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U\r
                     WHERE U.PERMISSION_SN = P.SN AND U.ACCOUNT = 'NULL'\r
                       AND (U.USER_TYPE = -1 OR U.USER_TYPE = A.ACC_TYPE\r
                            OR U.USER_TYPE IN (SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R\r
                                               WHERE R.ACCOUNT = A.ACCOUNT))))\r
       THEN N'會出現' ELSE N'不會出現' END AS [結論:選單]\r
FROM dbo.RDSYS_PERMISSION P\r
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT = @Account\r
WHERE P.FUNC_CODE = @FuncCode;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 第 1、2 欄都要「是」，而且第 3 欄是「是」或第 4 欄有列出身分代碼，「結論:選單」才會是「會出現」。\r
- 結論是「會出現」但使用者說看不到：請他重新登入；還是沒有，就是前端路由或程式版本的問題，回第 3.3 節。\r
- 結論是「不會出現」但使用者說看得到：他登入的不是這個環境，或前端還留著舊的選單資料。\r
- 第 3、4 欄都是「否」：這個帳號沒有被給這一頁。「這一頁整類開給哪些身分」那一欄告訴你它開給誰，拿去對 Q01 的身分，就知道差在哪。該不該補，照第 7.1 節。\r
- 沒有回任何列：功能代碼打錯，或這個資料庫沒有這一頁。\r
\r
### Q05　這支 API 會不會放行\r
\r
什麼時候用：選單有、點進去被擋；或要確認收回授權之後 API 是不是真的擋住。\r
\r
<!-- Q05 -->\r
\`\`\`sql\r
DECLARE @Account varchar(50) = '<帳號>', @ApiPath varchar(100) = '<API 路徑,例如 /ADM_011B04/showPermissions>';\r
DECLARE @Uri varchar(100) = UPPER(CASE WHEN LEFT(@ApiPath, 1) = '/' THEN SUBSTRING(@ApiPath, 2, 100) ELSE @ApiPath END);\r
SET @Uri = CASE WHEN SUBSTRING(@Uri, 4, 1) = '_' THEN STUFF(@Uri, 4, 1, '') ELSE @Uri END;\r
SELECT @Uri AS 比對用的路徑, X.放行的前綴, X.來源, X.身分代碼,\r
       COUNT(*) AS 授權筆數, MIN(X.FUNC_CODE) AS 其中一個功能代碼\r
FROM (\r
  SELECT CASE WHEN SUBSTRING(P.FUNC_CODE, 4, 1) = '_' THEN STUFF(UPPER(SUBSTRING(P.FUNC_CODE, 1, 6)), 4, 1, '')\r
              ELSE UPPER(SUBSTRING(P.FUNC_CODE, 1, 6)) END AS 放行的前綴,\r
         CASE WHEN U.ACCOUNT = @Account THEN N'個人授權' ELSE N'身分' END AS 來源,\r
         CASE WHEN U.ACCOUNT = @Account THEN NULL ELSE CONVERT(int, U.USER_TYPE) END AS 身分代碼,\r
         P.FUNC_CODE\r
  FROM dbo.RDSYS_PERMISSION_USER U\r
  JOIN dbo.RDSYS_PERMISSION P ON P.SN = U.PERMISSION_SN\r
  WHERE U.ACCOUNT = @Account\r
     OR U.USER_TYPE IN (SELECT A.ACC_TYPE FROM dbo.ACCOUNT A WHERE A.ACCOUNT = @Account\r
                        UNION SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT = @Account)\r
) X\r
WHERE LEFT(@Uri, LEN(X.放行的前綴)) = X.放行的前綴\r
GROUP BY X.放行的前綴, X.來源, X.身分代碼\r
ORDER BY 2, 3, 4;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 有回列：資料上會放行，每一列是一條放行的來源。使用者還是被擋，就是後端快取還沒更新（要重啟），或帳號狀態不是正常。\r
- 沒有回列：資料上不會放行，會回 403。例外是系統設定成不用登入或登入即可的路徑（\`Constants.IGNORED_PATHS\`、\`AUTHENTICATED_PATHS\`），那些不看這張表。\r
- 「放行的前綴」只有 3 碼：是上層選單那一筆授權放行了整個模組。\r
- 來源是「身分」、但那個身分的整類規則裡沒有這一頁：是同身分其他帳號的個人授權造成的（第 4.3 節後果 2）。\r
\r
### Q06　這個帳號在某個模組看得到哪些頁、從哪裡拿到的\r
\r
什麼時候用：要整理一個帳號的現況；或「不該看到」的頁不只一頁。\r
\r
<!-- Q06 -->\r
\`\`\`sql\r
DECLARE @Account varchar(50) = '<帳號>', @CodePrefix varchar(15) = '<功能代碼開頭,例如 PNR>';\r
SELECT P.SN, P.FUNC_CODE, P.NAME_TEXT, P.ACTION_PATH,\r
       CASE WHEN P.VISIBILITY = 1 THEN N'開放' ELSE N'全域關閉(選單不顯示)' END AS 頁面狀態,\r
       STUFF((SELECT DISTINCT N'、' + CASE WHEN U.ACCOUNT = @Account THEN N'個人授權'\r
                                          WHEN U.USER_TYPE = -1 THEN N'所有登入的帳號(-1)'\r
                                          ELSE N'身分 ' + CONVERT(nvarchar(10), CONVERT(int, U.USER_TYPE)) END\r
              FROM dbo.RDSYS_PERMISSION_USER U\r
              WHERE U.PERMISSION_SN = P.SN\r
                AND (U.ACCOUNT = @Account\r
                     OR (U.ACCOUNT = 'NULL' AND (U.USER_TYPE = -1\r
                          OR U.USER_TYPE IN (SELECT A.ACC_TYPE FROM dbo.ACCOUNT A WHERE A.ACCOUNT = @Account\r
                                             UNION SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R\r
                                                   WHERE R.ACCOUNT = @Account))))\r
              FOR XML PATH('')), 1, 1, N'') AS 從哪裡拿到的\r
FROM dbo.RDSYS_PERMISSION P\r
WHERE P.FUNC_CODE LIKE @CodePrefix + '%'\r
  AND EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U\r
              WHERE U.PERMISSION_SN = P.SN\r
                AND (U.ACCOUNT = @Account\r
                     OR (U.ACCOUNT = 'NULL' AND (U.USER_TYPE = -1\r
                          OR U.USER_TYPE IN (SELECT A.ACC_TYPE FROM dbo.ACCOUNT A WHERE A.ACCOUNT = @Account\r
                                             UNION SELECT R.ACC_TYPE FROM dbo.RDSYS_USER_TO_RXLE R\r
                                                   WHERE R.ACCOUNT = @Account)))))\r
ORDER BY P.FUNC_CODE, P.SN;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 「從哪裡拿到的」寫「身分 N」：是整個身分的規則給的，收回會影響那個身分全部的帳號。\r
- 寫「個人授權」：只給這個帳號，收回時要連動個人權限設定檔（第 11 章第 12 節）。\r
- 同一頁兩種都有：收掉其中一種，另一種還在，頁面不會消失。\r
- 這支不檢查帳號狀態。帳號不是正常狀態時，這些頁實際上都不會出現。\r
\r
### Q07　這個帳號的個人權限設定檔與實際授權一不一致\r
\r
什麼時候用：頁面過一陣子不見、或收回的又出現；改個人授權的前後各跑一次。\r
\r
<!-- Q07 -->\r
\`\`\`sql\r
DECLARE @Account varchar(50) = '<帳號>';\r
SELECT X.結果, COUNT(*) AS 筆數, MIN(X.FUNC_CODE) AS 其中一個功能代碼\r
FROM (\r
  SELECT ISNULL(G.FUNC_CODE, S.FUNC_CODE) AS FUNC_CODE,\r
         CASE WHEN G.FUNC_CODE IS NOT NULL AND S.FUNC_CODE IS NOT NULL THEN N'一致'\r
              WHEN G.FUNC_CODE IS NOT NULL THEN N'實際有授權、設定檔沒有(有人按儲存就會被刪掉)'\r
              ELSE N'設定檔有、實際沒有授權(有人按儲存就會多給)' END AS 結果\r
  FROM (SELECT DISTINCT P.FUNC_CODE\r
        FROM dbo.RDSYS_PERMISSION_USER U\r
        JOIN dbo.RDSYS_PERMISSION P ON P.SN = U.PERMISSION_SN\r
        WHERE U.ACCOUNT = @Account AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH <> ''\r
          AND U.START_TIME IS NULL AND U.STOP_TIME IS NULL) G\r
  FULL JOIN (SELECT DISTINCT S.FUNC_CODE\r
             FROM dbo.RDSYS_PERMISSION_SETUP S\r
             WHERE S.ACCOUNT = @Account\r
               AND EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P\r
                           WHERE P.FUNC_CODE = S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH <> '')) S\r
    ON S.FUNC_CODE = G.FUNC_CODE\r
) X\r
GROUP BY X.結果\r
ORDER BY 1;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 只有「一致」一列：沒問題。\r
- 沒有回任何列：這個帳號沒有個人授權，也沒有設定檔資料，正常。\r
- 出現另外兩種：設定檔沒跟上。照第 11 章第 12 節在交付包裡一起補，不要只補授權。\r
- 上層選單、帶起訖時間的授權（審查委員）不在比對範圍內，規則同第 11 章第 12 節。\r
- 要看整個資料庫的落差，用下載包 \`assets/permission/setup_consistency_check.sql\`。\r
\r
### Q08　這個環境現在是哪天的資料、權限資料有多少\r
\r
什麼時候用：兩個環境對不起來；倒資料後登入查不到權限；要確認對照的是不是同一份資料。兩個環境各跑一次，把結果並排比。\r
\r
<!-- Q08 -->\r
\`\`\`sql\r
SELECT N'01 資料庫名稱' AS 項目, CONVERT(nvarchar(100), DB_NAME()) AS 值\r
UNION ALL SELECT N'02 最後一筆操作紀錄時間', CONVERT(nvarchar(100), MAX(ACTION_TIME), 120) FROM dbo.RDSYS_USER_OP_LOG\r
UNION ALL SELECT N'03 目前員額申請年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE = 'PA_YY'))\r
UNION ALL SELECT N'04 目前甄選作業年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE = 'SE_YY'))\r
UNION ALL SELECT N'05 目前成效回報作業年度', CONVERT(nvarchar(100), (SELECT CONTENT FROM dbo.RDSYS_CONFIG WHERE S_CODE = 'REM_YY'))\r
UNION ALL SELECT N'06 頁面清單筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION\r
UNION ALL SELECT N'07 授權:整類規則筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT = 'NULL'\r
UNION ALL SELECT N'08 授權:個人授權筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT <> 'NULL'\r
UNION ALL SELECT N'09 授權:帳號欄是空值的筆數(要是 0)', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_USER WHERE ACCOUNT IS NULL\r
UNION ALL SELECT N'10 個人權限設定檔筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_PERMISSION_SETUP\r
UNION ALL SELECT N'11 角色表:功能角色筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_USER_TO_RXLE WHERE ACC_TYPE NOT IN (4,5,8,9,24,25)\r
UNION ALL SELECT N'12 角色表:業務身分筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.RDSYS_USER_TO_RXLE WHERE ACC_TYPE IN (4,5,8,9,24,25)\r
UNION ALL SELECT N'13 帳號筆數', CONVERT(nvarchar(100), COUNT(*)) FROM dbo.ACCOUNT\r
ORDER BY 1;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 第 02～05 項不同：兩邊不是同一個日期的資料，不用再比其他項目，也不能互相對照。\r
- 第 06～11 項是權限設定，各環境應該都跟板橋 SIT 的最新版本一樣。有差別，是那個環境還有交付包沒跑，或倒資料後沒有補 18 張表。告訴負責人，不要自己補。\r
- 第 09 項不是 0：授權表被用錯的方式回填過，那個環境整批帳號會查不到權限。告訴負責人。\r
- 第 12、13 項跟著資料日期走，不同日期本來就不同。\r
- 資料日期怎麼從這幾項看出來：剛倒完、還沒人用的資料，第 02 項會落在資料日期當天。\r
\r
### Q09　角色表的業務身分有沒有帶齊\r
\r
什麼時候用：報表或清單少列用人單位、役男；倒資料後某類身分整批登不進去。\r
\r
<!-- Q09 -->\r
\`\`\`sql\r
SELECT CONVERT(int, R.ACC_TYPE) AS 身分代碼,\r
       CASE R.ACC_TYPE WHEN 4 THEN N'用人單位' WHEN 5 THEN N'用人單位分支部門'\r
                       WHEN 8 THEN N'產業訓儲替代役用人單位' WHEN 9 THEN N'研發替代役用人單位'\r
                       WHEN 24 THEN N'受訓前役男' WHEN 25 THEN N'轉調役男' END AS 身分名稱,\r
       COUNT(*) AS 角色表筆數,\r
       SUM(CASE WHEN A.ACCOUNT IS NULL THEN 1 ELSE 0 END) AS 其中帳號表查不到的筆數\r
FROM dbo.RDSYS_USER_TO_RXLE R\r
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT = R.ACCOUNT\r
WHERE R.ACC_TYPE IN (4, 5, 8, 9, 24, 25)\r
GROUP BY R.ACC_TYPE\r
ORDER BY 1;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 六種身分的筆數跟著資料日期走。同一個日期的兩個環境要一樣。\r
- 某一種整個沒有、或比同日期的另一個環境少很多：那個環境倒完資料後沒有重載業務身分（第 11 章第 13 節）。告訴負責人。不要自己寫 SQL 補，這六種不用交付包去改。\r
- 「其中帳號表查不到的筆數」偏多：角色表與帳號資料不是同一天的。\r
- 這六種身分的帳號有些是身分證字號，查詢只回筆數，不列帳號。\r
\r
### Q10　動這個身分會影響多少帳號\r
\r
什麼時候用：要給整個身分開頁面或收回頁面之前。\r
\r
<!-- Q10 -->\r
\`\`\`sql\r
DECLARE @UserType int = <身分代碼>;\r
SELECT N'帳號類型就是這個身分' AS 來源, COUNT(*) AS 帳號數,\r
       SUM(CASE WHEN A.STATUS = '1' THEN 1 ELSE 0 END) AS 其中狀態正常\r
FROM dbo.ACCOUNT A\r
WHERE A.ACC_TYPE = @UserType\r
UNION ALL\r
SELECT N'角色表掛了這個身分', COUNT(DISTINCT R.ACCOUNT),\r
       COUNT(DISTINCT CASE WHEN A.STATUS = '1' THEN R.ACCOUNT END)\r
FROM dbo.RDSYS_USER_TO_RXLE R\r
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT = R.ACCOUNT\r
WHERE R.ACC_TYPE = @UserType\r
UNION ALL\r
SELECT N'這個身分現在的整類規則頁數', COUNT(*), NULL\r
FROM dbo.RDSYS_PERMISSION_USER U\r
WHERE U.ACCOUNT = 'NULL' AND U.USER_TYPE = @UserType;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 前兩列加起來是會受影響的帳號數（同一個帳號可能兩邊都有，會重複算，當上限看）。\r
- 把這個數字寫進交付包的執行單與交付訊息。\r
\r
### Q11　這一頁的前綴底下還有哪些頁\r
\r
什麼時候用：要新增或收回授權之前。API 放行比的是功能代碼前 6 碼（第 4.3 節），動一頁會連帶影響同前綴的 API。\r
\r
<!-- Q11 -->\r
\`\`\`sql\r
DECLARE @FuncCode varchar(15) = '<功能代碼>';\r
SELECT P2.SN, P2.FUNC_CODE, P2.NAME_TEXT, P2.ACTION_PATH, P2.VISIBILITY,\r
       (SELECT COUNT(*) FROM dbo.RDSYS_PERMISSION_USER U\r
        WHERE U.PERMISSION_SN = P2.SN AND U.ACCOUNT = 'NULL') AS 整類規則筆數,\r
       (SELECT COUNT(*) FROM dbo.RDSYS_PERMISSION_USER U\r
        WHERE U.PERMISSION_SN = P2.SN AND U.ACCOUNT <> 'NULL') AS 個人授權筆數\r
FROM dbo.RDSYS_PERMISSION P\r
JOIN dbo.RDSYS_PERMISSION P2 ON SUBSTRING(P2.FUNC_CODE, 1, 6) = SUBSTRING(P.FUNC_CODE, 1, 6)\r
WHERE P.FUNC_CODE = @FuncCode\r
ORDER BY P2.FUNC_CODE, P2.SN;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 新增授權：對方拿到這一頁的同時，這些頁的 API 也會放行（選單不會多出來）。裡面有不該讓對方操作的功能時，那支 API 的 Service 要另外用完整功能代碼檢查（第 13 章），不能只靠頁面授權。\r
- 收回授權：對方在同前綴還有別頁的授權時，這一頁的 API 仍然打得通，只是選單不見。要真的擋住，要改程式。\r
- 清單裡有別的模組 PG 負責的頁：算跨模組，照第 8 節。\r
\r
### Q12　舊系統當時這一頁開給誰（只當線索）\r
\r
什麼時候用：判定該不該開，要找舊系統的給法時。只有板橋 SIT 的資料庫 \`rdss\` 有這組表。\r
\r
<!-- Q12 -->\r
\`\`\`sql\r
DECLARE @Keyword nvarchar(40) = N'<頁面名稱的一部分>';\r
SELECT P.SN, P.FUNC_CODE, P.NAME_TEXT, P.ACTION_PATH, P.VISIBILITY,\r
       CONVERT(int, U.USER_TYPE) AS 身分代碼, T.TYPE_NAME AS 身分名稱,\r
       CASE WHEN U.PERMISSION_SN IS NULL THEN N'(沒有授權)'\r
            WHEN U.ACCOUNT = 'NULL' THEN N'整類規則' ELSE N'個人授權' END AS 給法,\r
       COUNT(U.PERMISSION_SN) AS 筆數\r
FROM old.NCA_PERMISSION P\r
LEFT JOIN old.NCA_PERMISSION_USER U ON U.PERMISSION_SN = P.SN\r
LEFT JOIN dbo.CODE_USER_RXLE T ON T.ACC_TYPE = U.USER_TYPE\r
WHERE P.NAME_TEXT LIKE N'%' + @Keyword + N'%'\r
GROUP BY P.SN, P.FUNC_CODE, P.NAME_TEXT, P.ACTION_PATH, P.VISIBILITY, U.USER_TYPE, T.TYPE_NAME,\r
         CASE WHEN U.PERMISSION_SN IS NULL THEN N'(沒有授權)'\r
              WHEN U.ACCOUNT = 'NULL' THEN N'整類規則' ELSE N'個人授權' END\r
ORDER BY P.SN, 給法, U.USER_TYPE;\r
\`\`\`\r
\r
結果怎麼看：\r
\r
- 這是移轉時帶過來的舊系統權限表，是哪一天的資料沒有紀錄。只能當線索，不能單獨當成「比照舊系統」的依據。\r
- 沒有回任何列：舊系統沒有這個名稱的頁面（新系統才加的頁，或名稱改過）。換關鍵字再查一次；還是沒有，就不能用「比照舊系統」當依據。\r
- 用它縮小範圍之後，再對舊系統程式（第 7.1 節），或把查到的結果附給負責人確認。\r
- 舊系統的 \`SN\` 與新系統不一定相同，用名稱與 \`ACTION_PATH\` 對，不用 \`SN\` 對。\r
\r
---\r
\r
## 6. 查出來的結果代表什麼\r
\r
| 查到的情況 | 原因 | 下一步 |\r
|---|---|---|\r
| 這個資料庫沒有這個帳號 | 環境或資料日期不對 | 回第 3 節確認，不改資料 |\r
| 帳號狀態不是正常 | 帳號停用、申請中或被退回 | 不是權限問題。帳號狀態依業務流程處理，不用 SQL 改 |\r
| 頁面全域關閉（\`VISIBILITY = 0\`） | 這一頁被決定不開放 | 不自己打開。要開先找依據（第 7.1 節）並問負責人當初為什麼關 |\r
| 帳號的身分沒有這一頁的授權 | 沒給，或這個帳號少掛了一個身分 | 判定該不該給（第 7.1 節），該給才出交付包（第 7 節） |\r
| 授權都在，選單還是沒有 | 使用者沒重新登入，或前端路由沒對上，或程式還沒推到這個環境 | 重新登入 → 第 11 章第 8、9 節 → 確認推版。不改資料 |\r
| 選單有，API 被擋，Q05 有回列 | 後端快取還是舊的 | 後端重啟後再測。不改資料 |\r
| 選單有，API 被擋，Q05 沒有回列 | Controller 路徑的前綴與頁面功能代碼對不上 | 改程式的路徑或補對應的授權，依第 11 章第 4、6 節。不要用加大授權範圍的方式解 |\r
| 進得去但不能操作 | 功能權限或資料歸屬 | 第 13 章，改程式，不補頁面授權 |\r
| 個人權限設定檔與授權不一致 | 以前只改了授權沒改設定檔 | 交付包同時補設定檔（第 11 章第 12 節） |\r
| 兩個環境第 02～05 項不同 | 不是同一個日期的資料 | 找同日期的環境重新對照。不改資料 |\r
| 權限筆數與板橋 SIT 不同 | 那個環境有交付包沒跑，或倒資料後沒補 18 張表 | 告訴負責人。PG 不在板橋 SIT 以外的環境寫入 |\r
| 業務身分某一種整個沒有或少很多 | 倒完資料後沒有重載業務身分 | 告訴負責人。不用交付包補 |\r
| 同一個功能代碼有兩筆 | 代碼重複 | 停下來告訴負責人 |\r
\r
---\r
\r
## 7. 要改權限資料時\r
\r
權限的四張表（\`RDSYS_PERMISSION\`、\`RDSYS_PERMISSION_USER\`、\`RDSYS_PERMISSION_SETUP\`、\`RDSYS_USER_TO_RXLE\`）都在 18 張不覆蓋表內。照下面五步做，不跳步。\r
\r
### 7.1 第 1 步：先判定該不該改\r
\r
依據照這個順序找，找到就停：\r
\r
1. 窗口或 PM 的明確要求：要有是誰、哪一天、原文怎麼說。\r
2. 負責人先前的裁定：問負責人。他手上有各帳號類型的頁面基準與歷次異動紀錄。\r
3. 舊系統原本的給法，三個來源互相對照：\r
   - 舊系統程式內建的定義（\`PermissionInitiator\`、\`NCA_PERMISSION_01\`～\`09\`）\r
   - Q12（板橋 SIT 的舊系統權限表，只當線索）\r
   - 舊系統實機畫面或操作手冊\r
4. 三種都找不到：不改。列成待確認，寫清楚缺的是哪一項依據、要問誰。\r
\r
下面這些不算依據：\r
\r
- 同模組其他頁都有開給這個身分。\r
- 測試人員說看不到。\r
- 改了就能動。\r
\r
兩種常見情況的固定做法：\r
\r
- 曾經關掉、現在要開回來的頁面：照關閉之前的樣子原樣補回，包含當時的個人授權，不要只補身分的整類規則。關閉前的資料向負責人要。\r
- 給客戶驗測的頁面只有內部測試用的管理帳號看得到：等於客戶端沒有人開得了，要補客戶端或專案辦公室的身分。驗證時用客戶端的帳號，不用內部測試帳號當證明。\r
\r
### 7.2 第 2 步：決定改哪一層\r
\r
| 需求 | 改哪裡 | 注意 |\r
|---|---|---|\r
| 整個身分都要看到（或都收回） | \`RDSYS_PERMISSION_USER\`，\`ACCOUNT = 'NULL'\` 的列 | 該身分所有帳號都受影響，先跑 Q10 |\r
| 只給幾個帳號（或只收回幾個帳號） | \`RDSYS_PERMISSION_USER\` 的個人授權，同一包連動 \`RDSYS_PERMISSION_SETUP\` | 第 11 章第 12 節。也可以在畫面「帳號功能權限設定」勾選後儲存，見下方 |\r
| 讓帳號多一個功能角色 | \`RDSYS_USER_TO_RXLE\`（功能角色） | 它會拿到那個角色全部的頁，先用 Q01、Q03 確認範圍 |\r
| 新頁面、新選單 | \`RDSYS_PERMISSION\` 加一筆，再加授權 | 第 11 章第 6 節。程式還沒推到那個環境時，不要先在那個環境開選單 |\r
| 整頁不開放 | \`RDSYS_PERMISSION.VISIBILITY = 0\`，授權保留 | 之後要開回來才有原樣可以還原 |\r
| 改頁面名稱、路徑、功能代碼 | \`RDSYS_PERMISSION\`，同一包連動設定檔 | 先問負責人（第 9 節）。既有的名稱不自己改 |\r
| 業務身分（4、5、8、9、24、25）不對 | 不用交付包改 | 是倒資料後的重載沒做，告訴負責人 |\r
\r
用畫面改個別帳號：\r
\r
- 板橋 SIT 可以在「系統管理 > 帳號管理 > 帳號功能權限設定」的編輯畫面勾選後按「儲存」。\r
- 其他環境能不能按「儲存」，先問負責人。沒有整理過設定檔的環境，按下去會把以前用 SQL 給的授權洗掉。\r
- 用畫面改也算一次異動，改完照 7.5 回報給負責人。\r
\r
### 7.3 第 3 步：盤影響範圍\r
\r
四項都要做，結果寫進執行單：\r
\r
1. Q03：這一頁現在的給法（異動前的樣子，還原要用）。\r
2. 動整個身分時跑 Q10：會影響多少帳號。\r
3. Q11：同前綴還有哪些頁，會不會連帶放行或擋不住。\r
4. 動個人授權時跑 Q07：受影響帳號的設定檔現況。\r
\r
另外判斷是不是跨模組（第 8 節）。\r
\r
### 7.4 第 4 步：出交付包、在板橋 SIT 執行、驗證\r
\r
照第 20 章。權限表屬於分類 B（要固化）：\r
\r
1. 做交付包。授權異動與設定檔連動放在同一支 forward、同一個交易。\r
2. 執行前，把會被改到的列查出來存進包裡（還原用）。\r
3. 動到個人授權時，異動前跑一次 \`assets/permission/setup_consistency_check.sql\`，記下總數。\r
4. 板橋 SIT \`@Apply=0\` 試跑，確認筆數與預期相同。\r
5. 板橋 SIT \`@Apply=1\` 執行，跑 \`02_verification.sql\`，要回 \`PASS\`。\r
6. 動到個人授權時，異動後再跑一次 \`setup_consistency_check.sql\`，落差總數不能比異動前多。\r
7. 實際登入驗證：\r
   - 用受影響身分的帳號重新登入，選單有出現（或已消失）。\r
   - 直接輸入頁面網址，進得去（或被擋）。\r
   - 用沒有授權的身分試一次，確認被擋。\r
   - 動的是整類規則、而且那個身分原本沒有這個前綴：API 要等板橋 SIT 後端重啟才會放行。急著驗就告訴負責人。\r
\r
不可以省略交付包直接對資料庫下指令，板橋 SIT 也一樣。沒有交付包就沒有試跑、沒有還原、沒有紀錄，其他環境也沒辦法照著補。\r
\r
### 7.5 第 5 步：交付與紀錄\r
\r
- 把交付包交給負責人覆核（不在時交 SA）。\r
- 交付訊息寫這六項，負責人據此記進權限異動紀錄：\r
  1. 依據：誰、哪一天要求的，原文或單號。\r
  2. 改了哪張表、各幾筆。\r
  3. 影響哪些身分、多少帳號（Q10 的數字），或哪幾個帳號。\r
  4. 設定檔連動：已連動幾筆，或免連動的理由。\r
  5. 板橋 SIT 的執行時間與驗證結果。\r
  6. 還有哪些環境要跑、要搭配哪一版程式。\r
- 之後由負責人處理，PG 不用做：通知 DBA 同步其他板橋環境；通知 DBA 把板橋 SIT 的 18 張表備份成最新版本；協調資服司 UAT 與正式環境。\r
- 板橋 SIT 以外的環境 PG 不自己執行，也不自己聯絡人去執行。\r
\r
---\r
\r
## 8. 跨模組怎麼處理\r
\r
下列任一項成立，就算跨模組：\r
\r
- 要改的頁面不是自己模組的（功能代碼前三碼不是自己模組的代碼，模組代碼見第 11 章第 8 節）。\r
- 要動的身分，別的模組的頁面也在用。\r
- Q11 列出來的同前綴頁面裡，有別的模組 PG 負責的頁。\r
- 要動的是系統管理、帳號管理、待辦事項這類各模組共用的頁。\r
- 要給帳號掛的功能角色，會讓它拿到別的模組的頁。\r
\r
查「這個身分在哪些模組有頁面」：\r
\r
\`\`\`sql\r
DECLARE @UserType int = <身分代碼>;\r
SELECT LEFT(P.FUNC_CODE, 3) AS 功能代碼前三碼, COUNT(*) AS 整類規則頁數,\r
       SUM(CASE WHEN P.VISIBILITY = 1 AND P.ACTION_PATH IS NOT NULL THEN 1 ELSE 0 END) AS 其中選單會顯示的頁數\r
FROM dbo.RDSYS_PERMISSION_USER U\r
JOIN dbo.RDSYS_PERMISSION P ON P.SN = U.PERMISSION_SN\r
WHERE U.ACCOUNT = 'NULL' AND U.USER_TYPE = @UserType\r
GROUP BY LEFT(P.FUNC_CODE, 3)\r
ORDER BY 1;\r
\`\`\`\r
\r
做法：\r
\r
1. 列出受影響的是哪些模組、哪些頁。\r
2. 找那個模組的 PG 確認（模組與 PG 的對照見第 18 章「模組窗口」）。給他看 Q03、Q10、Q11 的結果，以及你打算怎麼改。\r
3. 對方同意才出交付包。執行單寫明哪個模組的誰、哪一天確認的。\r
4. 對方不同意，或兩邊的需求互相衝突：不改，交給負責人決定。\r
5. 一包只裝一個來源的異動。兩個模組各有各的需求時，分成兩包。\r
\r
---\r
\r
## 9. 要先問負責人的情況\r
\r
下列情況先問，得到答覆再動。其他情況 PG 照第 7 節做完，交給負責人覆核就好，不用事先問。\r
\r
- 找不到依據，或兩個依據互相衝突（例如窗口的要求與先前的裁定不同）。\r
- 要打開一個被全域關閉的頁面。\r
- 要改頁面名稱、路徑、功能代碼，或要刪 \`RDSYS_PERMISSION\` 的列。\r
- 業務身分（4、5、8、9、24、25）的資料不對。\r
- 同一個功能代碼查出兩筆。\r
- 要動內部測試帳號或最大管理員的權限。\r
- 帳號既有的設定檔列，名稱與路徑欄有的有值、有的是空的（第 11 章第 12 節）。\r
- 要在板橋 SIT 以外的環境按「帳號功能權限設定」的「儲存」。\r
- 問題發生在資服司 UAT 或正式環境，而且查出來需要改資料。\r
- 跨模組，對方模組不同意。\r
- 想用關掉資安設定（密碼逾期、登入鎖定、閒置逾時、憑證檢查）的方式讓測試方便：不做，也不提這種建議。\r
\r
---\r
\r
## 10. 回報格式\r
\r
查完、處理完，照這個格式回報。先寫結論，條件一個一行。\r
\r
\`\`\`text\r
結論：<一句話。是不是權限問題、原因是什麼、改了沒>\r
\r
環境：<環境全名>／資料庫 <名稱>／資料日期 <哪一天，或「不是日期資料」>\r
帳號：<帳號>（身分：<代碼與名稱>，狀態：<狀態>）\r
頁面：<功能代碼> <頁面名稱>\r
\r
查到的事實：\r
1. <用了哪支查詢，結果是什麼>\r
2. <…>\r
\r
判定：<屬於第 6 節表格的哪一種>\r
\r
處理：\r
- <不用改資料：要誰做什麼，例如重新登入、等推版>\r
- <要改資料：依據是什麼、交付包檔名、板橋 SIT 執行與驗證結果>\r
\r
待確認：<沒有就寫「無」。有的話一項一行，寫要問誰>\r
\`\`\`\r
\r
---\r
\r
## 11. 不可以做的事\r
\r
- 不直接對資料庫下新增、修改、刪除，板橋 SIT 也不行。一律走交付包。\r
- 不在板橋 SIT 以外的環境寫入。\r
- 不為了讓某個帳號能操作，就把它掛進模組的角色表（簽辦、核決那一類），或補一筆範圍更大的頁面授權。\r
- 不拿別的日期、別的環境的資料當「應該要有」的證明。\r
- 不把姓名、身分證字號、電話、信箱查出來，或寫進 SQL 檔、交付包、訊息。\r
- 不整表撈 \`RDSYS_CONFIG\`。\r
- 不自己改既有頁面的名稱。\r
- 不提議關掉資安類的系統參數。\r
- 沒有依據時不猜，列成待確認。\r
`,lb=`# 22. 簽章與憑證\r
\r
> 建立日期：2026-12-15\r
> 適用：負責簽章功能的 PG、換憑證時配合的 SE\r
> 本章依 2026-12-15 的後端程式核對；標「實測」的項目是同日用現有金鑰檔在本機跑過的結果\r
\r
系統裡要用到憑證或金鑰的簽章功能，都記在這一章。每一種簽章寫清楚四件事：用在哪、憑證放哪、怎麼換、壞掉時畫面顯示什麼。\r
\r
之後有新的簽章功能，在第 1 節的表加一列，再比照第 2 節寫一節。\r
\r
本章不寫密碼、主機 IP、帳號。密碼只存在各環境的系統參數表。\r
\r
---\r
\r
## 目錄\r
\r
1. 本章收錄的簽章\r
2. 收據數位簽章\r
3. 新增一種簽章時要寫什麼\r
\r
---\r
\r
## 1. 本章收錄的簽章\r
\r
| 簽章 | 用在哪 | 憑證放哪 | 現況 |\r
|---|---|---|---|\r
| 收據數位簽章 | 員額審查費收據、研究發展費收據（PDF） | 後端主機上的金鑰檔 | 憑證 2026-11-22 到期，等客戶提供新憑證 |\r
\r
不在本章的：使用者插卡做的簽章與憑證登入（工商憑證、自然人憑證）。那種憑證在使用者的卡片上，系統只驗證、不保管金鑰，沒有「換憑證」這件事。\r
\r
---\r
\r
## 2. 收據數位簽章\r
\r
系統產生收據 PDF 時，用機關憑證在 PDF 上簽章，證明這張收據是系統發出、發出後沒被改過。舊系統就有這個功能，新系統沿用同一份金鑰檔與同一套簽法。\r
\r
### 2.1 用在哪\r
\r
| 模組 | 功能 | 後端 API | 一次多張時 |\r
|---|---|---|---|\r
| 員額 | 用人單位下載「員額申請審查費收款收據」 | \`/PNR011U07/downloadFeeReceipt\` | 每張各自簽章，打包成 ZIP |\r
| 研究發展費 | 管理端「收款紀錄管理」的收款列印 | \`/RFM020B05/receiptPrint\` | 每張各自簽章，打包成 ZIP |\r
| 研究發展費 | 用人單位「繳費通知單列印」的收據列印 | \`/RFM020U01/receiptPrint\`（轉呼叫上一支） | 同上 |\r
\r
三個入口共用同一支簽章程式：後端 \`SystemService.generateDigitalSignature\`。\r
\r
多張收據一律打包 ZIP，不可以合併成一份 PDF。2026-12-15 實測：合併後每張的簽章都會失效，檔案裡只剩簽章區塊的圖，文件也不再鎖定。研究發展費原本是合併，同日改成 ZIP。\r
\r
### 2.2 簽出來的收據長什麼樣\r
\r
- 第一頁有一塊「由○○簽署、簽署時間」的簽章區塊。\r
- 「由○○簽署」的機關名稱讀系統參數 \`SYS_MOI_OFFICE_NAME\`，沒有值才讀 \`SYS_NCA_OFFICE_NAME\`。它不會跟著憑證變，憑證上的機關名稱改了，這個參數要另外改。\r
- 文件鎖定為不可修改。簽完再合併、加頁、改內容，簽章就失效。\r
- 簽署時間用的是後端主機的時間，沒有另外向時戳伺服器取時戳。所以憑證過期後才簽的收據，閱讀軟體會判定「簽署當下憑證已過期」。\r
\r
### 2.3 金鑰檔與密碼放哪\r
\r
| 項目 | 位置 |\r
|---|---|\r
| 金鑰檔位置 | 各環境設定檔的 \`rdss.key-store-path\` |\r
| 金鑰檔密碼 | 系統參數 \`RECEIPT_KEYSTORE_PWD\` |\r
| 私鑰密碼 | 系統參數 \`RECEIPT_PRIVATE_KEY_PWD\` |\r
\r
\`rdss.key-store-path\` 有兩種寫法：\r
\r
- \`static/\` 開頭：讀程式內建的檔案。只給本機開發用。\r
- 其他：當成主機上的實體檔路徑。正式做法是這一種，金鑰檔不進版控、不打包進程式。\r
\r
程式每次簽章都重新讀金鑰檔與兩筆密碼。換檔、改密碼之後不用重啟後端。\r
\r
系統參數表是不覆蓋表（第 17 章），各環境各自一份。兩筆密碼要在每個環境各設一次。\r
\r
各環境現況（2026-12-15）：\r
\r
| 環境 | 啟動用的設定檔 | 金鑰檔 |\r
|---|---|---|\r
| 本機 | \`application-local.yml\` | 程式內建 \`static/ReceiptKeyStore\` |\r
| 板橋 SIT | \`application-sit.yml\` | 主機實體檔 \`/home/rdss/api/keystore/ReceiptKeyStore\`（2026-12-15 放檔、設定檔已改，上板後生效） |\r
| 板橋 UAT | \`application-uat.yml\` | 主機實體檔 \`/home/rdss/api/keystore/ReceiptKeyStore\`（2026-12-15 設定檔已改）；主機要先放檔再上新版 |\r
| 本機連 UAT 資料 | \`application-localuat.yml\` | 程式內建，不改（2026-12-15 負責人裁定）。用這一份啟動的主機會繼續讀內建檔 |\r
| 資服司 UAT | \`application-rdssuat.yml\` | 主機實體檔 \`C:/api/keystore/ReceiptKeyStore\`（2026-12-15 設定檔已改，SE 放檔）；主機要先放檔再上新版 |\r
| 資服司 SIT | \`application-rdssSit.yml\` | 同上，路徑相同 |\r
| 正式 | \`application-prod.yml\` | 程式內建，待與我方 SE 配合切換；兩台 AP 都要放 |\r
\r
板橋主機的金鑰檔固定放 \`/home/rdss/api/keystore/ReceiptKeyStore\`；資服司兩台（Windows 主機）固定放 \`C:\\api\\keystore\\ReceiptKeyStore\`，由我方 SE 放。不要放在檔案上傳的根目錄（\`/home/rdss/files\`）底下。\r
\r
全部環境都切完之後，才把程式內建的那一份從版控移除。\r
\r
### 2.4 金鑰檔要符合的條件\r
\r
- 裡面要有私鑰，加上完整的憑證鏈：簽章憑證、中繼憑證（GCA）、根憑證（GRCA）。\r
- 格式用 JKS 或 \`.p12\`（\`.pfx\`）都可以，程式直接讀，不用轉檔（實測，JDK 17）。\r
- 私鑰的別名不能叫 \`gca\` 或 \`grca\`，程式會跳過這兩個名字。\r
- 密碼不能是空的。\r
- \`.p12\` 只有一組密碼，兩筆系統參數要填同一個值。\r
\r
對方給的是 \`.crt\` 加 \`.key\`（PEM 格式）時，程式不能直接讀，用 openssl 轉成 \`.p12\`（實測，OpenSSL 3.2.4）：\r
\r
\`\`\`bash\r
openssl pkcs12 -export -inkey <私鑰檔.key> -in <簽章憑證.crt> -certfile <中繼與根憑證.crt> -name rdss-receipt -out ReceiptKeyStore\r
\`\`\`\r
\r
指令會問要設的密碼，這個密碼就是之後填進系統參數的值。\`.key\` 沒有加密時，對方不用給密碼；\`.key\` 第一行是 \`BEGIN ENCRYPTED PRIVATE KEY\` 才要跟對方拿密碼。\r
\r
拿到或轉好金鑰檔後，先看內容再放上主機：\r
\r
\`\`\`bash\r
keytool -list -v -keystore ReceiptKeyStore\r
\`\`\`\r
\r
要看到：一筆 \`PrivateKeyEntry\`、\`Certificate chain length\` 是 3、第一張憑證的效期（\`Valid from ... until ...\`）還沒到期。\r
\r
### 2.5 換憑證（已經讀主機實體檔的環境）\r
\r
1. 照 2.4 檢查新金鑰檔。\r
2. 主機上的舊檔改名留著，檔名後面加日期。\r
3. 新檔放到同一個路徑、同一個檔名，權限只給後端的執行帳號讀。\r
4. 密碼跟舊的不一樣時，更新這個環境的兩筆系統參數。板橋環境走第 20 章交付包；資服司 UAT 與正式找我方 SE。\r
5. 不用重啟後端。\r
6. 2.1 的三個入口各下載一張收據，用 Adobe Reader 打開，在簽章面板看簽署者與憑證效期是新的。\r
7. 正式環境兩台 AP 都要換，換完兩台各驗一次。\r
8. 憑證上的機關名稱有變時，確認 2.2 的系統參數要不要跟著改。\r
9. 回來更新本章第 1 節的到期日與 2.3 的現況表。\r
\r
### 2.6 第一次把一個環境改成讀主機實體檔\r
\r
順序固定，不能反過來：\r
\r
1. 金鑰檔先放上那個環境的主機。\r
2. 再改那個環境設定檔的 \`rdss.key-store-path\`，commit、上板。\r
3. 上板後下載一張收據確認。\r
\r
先上板、後放檔的話，中間這段時間三個入口都會顯示「找不到收據電子簽章金鑰檔」。把檔案放上去就恢復，不用重啟。\r
\r
板橋主機放檔的做法：用 FileZilla 把金鑰檔傳到主機上自己的家目錄，再用 PuTTY 連進去搬到定位。下面的指令還沒在主機上實際跑過，執行前先用第一行確認後端是哪個帳號在跑，把 \`<執行帳號>\` 換成它：\r
\r
\`\`\`bash\r
ps -o user= -C java\r
sudo mkdir -p /home/rdss/api/keystore\r
sudo mv ~/ReceiptKeyStore /home/rdss/api/keystore/ReceiptKeyStore\r
sudo chown <執行帳號> /home/rdss/api/keystore/ReceiptKeyStore\r
sudo chmod 600 /home/rdss/api/keystore/ReceiptKeyStore\r
sudo ls -l /home/rdss/api/keystore/\r
\`\`\`\r
\r
金鑰檔傳完後，把自己電腦與 FileZilla 暫存位置的副本刪掉。\r
\r
### 2.7 下載失敗時畫面的訊息\r
\r
每一句後面都接「，請洽系統管理員」。實際的檔案路徑只寫在後端 log，不顯示在畫面。\r
\r
| 畫面訊息 | 原因 | 怎麼處理 |\r
|---|---|---|\r
| 收據電子簽章金鑰檔位置未設定 | 設定檔沒有 \`rdss.key-store-path\` | 補設定檔，重新上板 |\r
| 找不到收據電子簽章金鑰檔 | 主機上沒有這個檔，或後端的執行帳號讀不到 | 看後端 log 的路徑，把檔案放好、權限設對 |\r
| 收據電子簽章金鑰密碼未設定 | 兩筆系統參數有一筆是空的 | 補系統參數 |\r
| 收據電子簽章金鑰檔的密碼不正確 | \`RECEIPT_KEYSTORE_PWD\` 跟金鑰檔對不上 | 改系統參數 |\r
| 收據電子簽章私鑰的密碼不正確 | \`RECEIPT_PRIVATE_KEY_PWD\` 跟私鑰對不上 | 改系統參數；\`.p12\` 要跟上一筆同一個值 |\r
| 收據電子簽章金鑰檔格式不正確或檔案已損毀 | 放上去的不是金鑰檔，或傳檔時壞掉 | 重新傳檔，照 2.4 用 keytool 檢查 |\r
| 收據電子簽章憑證內容不正確 | 金鑰檔裡只有別名叫 \`gca\`、\`grca\` 的項目 | 重做金鑰檔，私鑰別名換一個 |\r
| 收據電子簽章金鑰檔內沒有私鑰或憑證 | 金鑰檔只放了憑證，沒有私鑰 | 重做金鑰檔 |\r
| 收據數位簽章失敗（編號 …） | 以上都不是 | 看後端 log 的錯誤原文 |\r
\r
簽章失敗時，三個入口都不給收據。\r
\r
### 2.8 憑證過期時會怎樣\r
\r
- 程式不檢查憑證效期。憑證過期後收據照樣下載得到、照樣有簽章，畫面不會有任何訊息（跟舊系統一樣）。2026-12-15 負責人裁定：憑證過期不擋下載。\r
- 後端 log 每次簽章會記一筆警告：「收據電子簽章憑證已過期」。\r
- 2026-12-15 實測（現有憑證，2026-11-22 到期）：簽章涵蓋整份文件、內容沒被改過這兩項正常；憑證鏈檢查回報憑證已過期。用閱讀軟體打開，簽章會被標成有問題。\r
- 所以到期日要自己記。到期前兩個月向客戶要新憑證，照 2.5 換。\r
\r
### 2.9 已知問題\r
\r
- 金鑰檔目前還在版控裡（已過期的那一份）。全部環境切成讀主機實體檔後移除。\r
\r
---\r
\r
## 3. 新增一種簽章時要寫什麼\r
\r
比照第 2 節，至少寫這幾項：\r
\r
- 用在哪：模組、功能、後端 API。\r
- 憑證或金鑰放哪、密碼放哪、各環境現況。\r
- 檔案要符合的條件，以及拿到檔案後怎麼檢查。\r
- 怎麼換、換完怎麼驗證、要不要重啟。\r
- 失敗時畫面顯示什麼、各代表什麼原因。\r
- 到期日，以及到期時系統會怎樣。\r
\r
金鑰檔一律放主機實體路徑，不進版控；密碼放系統參數，不寫在程式、設定檔與本章。\r
`,cb=`// ─────────────────────────────────────────────────────────────\r
// RDSS 後端地端啟動設定範本（去識別化）\r
//\r
// 放置位置：backend_new/.vscode/launch.json\r
//           此路徑不在任何 git repo 內，不會進版控。\r
//\r
// 使用方式：整份複製後，依下方【填寫說明】把 <...> 的部分換成實際值。\r
// ─────────────────────────────────────────────────────────────\r
//\r
// 【填寫說明】\r
//\r
// mainClass\r
//   後端啟動類別的完整路徑。\r
//   查法：在 rdss_backend_api_new 搜尋 @SpringBootApplication 所在的類別。\r
//\r
// projectName\r
//   VS Code「Java Projects」面板顯示的專案名稱，通常等於 pom.xml 的 artifactId。\r
//\r
// --spring.profiles.active\r
//   決定連哪個 DB，不要改 application-{profile}.yml 的 datasource 來切換。\r
//     local     → 外網開發機 rdss    （SIT 測試團隊同一顆 DB）\r
//     localuat  → 外網開發機 rdss_n  （UAT 測試團隊同一顆 DB）\r
//   ⛔ 地端禁用 prod / rdssuat（內網主機，且屬正式環境）。\r
//\r
// --server.port\r
//   固定 8081。各 profile 的預設 port 不一致，一律以參數覆寫，\r
//   前端 .env.dev 的 VITE_API_BASE_URL_V2 也以 8081 為準。\r
//\r
// envFile（兩組都必填）\r
//   指向 rdss_backend_api_new/.env，載入三個金鑰：\r
//     JASYPT_ENCRYPTOR_PASSWORD、SPRING_DATASOURCE_PASSWORD、JWT_SECRET\r
//   兩個 profile 的設定檔都沒有 fallback，少了就連不上資料庫、登入失敗。\r
//   取值方式：向技術負責人索取 set-secrets-local.bat，放到\r
//            rdss_backend_api_new/scripts/，再把裡面三個變數抄進 .env，\r
//            格式 KEY=VALUE，不加 set、不加引號。\r
//   ⚠ .env 與 set-secrets-local.bat 都已列入 .gitignore，不得 commit。\r
//   ⚠ 不要改 application-{profile}.yml 補預設值：Fortify 要求設定檔不得有明碼金鑰。\r
//   注意：這與前端 rdss_front/.env.dev 是兩個檔案。前端仍須將 dev mode 的 API\r
//         指向 http://localhost:8081/；若有 .env.dev.local，該檔會覆蓋 .env.dev，\r
//         也必須確認其值。DB 再由本檔所選 profile 決定。\r
//   ⚠ .env.dev 僅供 dev／地端測試使用；個人為連本機 8081 所做的暫時修改，\r
//     未經團隊確認不得擅自 commit、push 或隨版本上板。\r
//\r
// 【切換環境】\r
//   Ctrl+Shift+D 開 Run and Debug → 下拉選要的那組 → F5\r
//   ⚠ Spring Boot Dashboard 播放鍵永遠只跑第一組，下拉選了也不會生效。\r
//   ⚠ 同時只能跑一個（8081 只有一個），換環境前先 Shift+F5 停掉。\r
// ─────────────────────────────────────────────────────────────\r
{\r
    "configurations": [\r
        {\r
            "type": "java",\r
            "name": "RDSS-SIT資料 (local, rdss)",\r
            "request": "launch",\r
            "cwd": "\${workspaceFolder}",\r
            "mainClass": "<後端啟動類別完整路徑>",\r
            "projectName": "<Java Projects 面板顯示的專案名稱>",\r
            "args": "--spring.profiles.active=local --server.port=8081",\r
            "envFile": "\${workspaceFolder}/rdss_backend_api_new/.env"\r
        },\r
        {\r
            "type": "java",\r
            "name": "RDSS-UAT資料 (localuat, rdss_n)",\r
            "request": "launch",\r
            "cwd": "\${workspaceFolder}",\r
            "mainClass": "<後端啟動類別完整路徑>",\r
            "projectName": "<Java Projects 面板顯示的專案名稱>",\r
            "args": "--spring.profiles.active=localuat --server.port=8081",\r
            "envFile": "\${workspaceFolder}/rdss_backend_api_new/.env"\r
        }\r
    ]\r
}\r
`,db=`【分類,四選一,寫理由】B. 要固化:【表名】在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。\r
\r
# 【案名】DBA 執行單\r
\r
交付日期:【YYYY-MM-DD】。做這包的 PG:【姓名】。來源:【有 Jira 單寫單號;沒有就寫一句原因】。\r
\r
## 要做什麼\r
\r
【用人話寫:改了什麼、為什麼要改、只動哪些表與欄位。】\r
\r
- 不改資料表結構,不刪資料,可重複執行。【不符合的那一項改掉並說明】\r
\r
## 什麼時候跑\r
\r
【與後端部署的先後:例「後端含 commit xxxxxxx 的版本部署到該環境之後」。D 類寫「每次倒完資料後」。沒有先後限制就寫「沒有先後限制」。】\r
\r
## 哪些環境\r
\r
| 環境 | 主機／資料庫 | 參數實值(資料庫名／執行個體名) | 現況(【查詢日期】) | 狀態 | 由誰執行 |\r
|---|---|---|---|---|---|\r
| 板橋 SIT | 104.199.162.243 / rdss | \`N'rdss'\`／\`N'ff987e01f09eba3'\` | 【查到的值或筆數;試跑結果】 | 【不覆蓋表:已執行(日期,執行人),改 N 筆。其他:待執行】 | 【不覆蓋表寫 PG;其他寫 DBA】 |\r
| 板橋 UAT | 104.199.162.243 / rdss_n | \`N'rdss_n'\`／\`N'ff987e01f09eba3'\`(前者資料庫名、後者執行個體名,不要對調) | 【查到的值;沒查寫「未查」】 | 待執行 | DBA |\r
| 資服司 UAT(rdssuat) | 10.193.15.100 / rdss | \`N'rdss'\`／執行個體名先跑 \`SELECT DB_NAME(), SERVERPROPERTY('ServerName')\` 取值 | 未查 | 【要執行／不執行(原因)】 | 由 alvis.wu 協調 |\r
| 正式 | 上線時確認 | 同上先取值 | 未查 | 【上線時執行／不執行(原因)】 | 由 alvis.wu 協調 |\r
\r
【不用跑的環境也要留著那一列,狀態寫「不執行」與原因。】\r
\r
## 檔案\r
\r
| 檔案 | 用途 |\r
|---|---|\r
| \`01_forward_【說明】.sql\` | 【做什麼】。\`@Apply=0\` 試跑,\`@Apply=1\` 才寫入 |\r
| \`02_verification.sql\` | 唯讀。執行後檢查 |\r
| \`03_rollback_【說明】.sql\` | 還原。平常不用跑 |\r
\r
## 執行順序(每個環境做一輪)\r
\r
第 1 步:連到該環境的資料庫。\r
\r
第 2 步:開 \`01_forward_【說明】.sql\`,把 \`REPLACE_DATABASE\`、\`REPLACE_SERVER\` 換成上表該環境的實值,其他不改,整批執行(這時是 \`@Apply=0\` 試跑,不會寫入)。應該看到:\r
\r
- \`RESULT\` 是 \`DRY_RUN_ROLLED_BACK\`\r
- \`UPDATED_ROWS\` 是【預期筆數;各環境不同就寫參考值並註明不要求相同】\r
\r
第 3 步:把 \`DECLARE @Apply bit=0;\` 改成 \`=1\`,再整批執行一次。\`RESULT\` 要是 \`COMMITTED\`,筆數與試跑相同。\r
\r
第 4 步:開 \`02_verification.sql\` 直接執行。最後一個結果的 \`CHECK_RESULT\` 要是 \`PASS:…\`。\r
\r
第 5 步:把第 3、4 步的結果畫面截圖,回覆在收到這包的同一則訊息。\r
\r
【需要重啟後端或有生效時間就寫在這裡;不用就寫「不用重啟後端」。】\r
\r
## 出現錯誤時\r
\r
任何一步出現紅字,停下來,把畫面回覆在收到這包的同一則訊息,不要繼續。腳本出錯時整批取消,不會寫入一半。\r
\r
| 訊息 | 意思 | 處理 |\r
|---|---|---|\r
| \`Database/server mismatch.\` | 兩個參數與實際連線不符 | 跑 \`SELECT DB_NAME(), SERVERPROPERTY('ServerName')\` 核對,前者填 \`@ExpectedDatabase\`、後者填 \`@ExpectedServer\` |\r
| 【腳本內其他 THROW 的訊息】 | 【意思】 | 【處理】 |\r
\r
## 還原\r
\r
【什麼情況才還原。】開 \`03_rollback_【說明】.sql\`,換掉兩個參數,先 \`@Apply=0\` 試跑看到 \`DRY_RUN_ROLLED_BACK\`,再改 \`@Apply=1\` 執行,\`RESULT\` 要是 \`COMMITTED\`。\r
\r
【不提供還原的項目:寫原因與替代做法。】\r
\r
## 設定檔連動(權限包必填)\r
\r
<!-- 動到 RDSYS_PERMISSION* 的包才保留這一段,其他包整段刪掉(含標題)。規則見開發規範第 11 章第 12 節。\r
二選一,只留一行:\r
「已連動:」寫哪些帳號、哪些代碼、新增或刪除幾筆;forward 要有寫 RDSYS_PERMISSION_SETUP,02_verification.sql 要有設定檔一致性段。\r
「免連動:」寫理由,只能是:只動角色授權／只動上層選單／只改顯示或排序／只動功能角色／審查委員程式管理授權／設定檔無此代碼(附查詢筆數 0)／設定檔名稱路徑欄為空。 -->\r
【權限包二選一:已連動:…… 或 免連動:……;不是權限包就把這一段整段刪掉】\r
\r
## 備註\r
\r
- 【副作用、與其他交付包的關係、畫面上會看到什麼變化。沒有就刪掉這段。】\r
`,ub=`-- 【分類與理由,與執行單第一行相同】B. 要固化:【表名】在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。\r
-- 【案名】forward:【做什麼,一兩行】\r
-- 只動 【表名】 的 【欄位】;不改資料表結構,不刪資料。可重複執行。\r
-- 執行時機:【與後端部署的先後;沒有就刪掉這行】\r
-- @Apply=0 試跑 ROLLBACK;@Apply=1 才 COMMIT。\r
SET NOCOUNT ON;\r
SET XACT_ABORT ON;\r
DECLARE @ExpectedDatabase sysname=N'REPLACE_DATABASE';\r
DECLARE @ExpectedServer nvarchar(128)=N'REPLACE_SERVER';\r
DECLARE @Apply bit=0;\r
\r
SELECT CONVERT(nvarchar(128),SERVERPROPERTY('ServerName')) AS SERVER_NAME, DB_NAME() AS DATABASE_NAME, GETDATE() AS EXECUTED_AT;\r
\r
IF DB_NAME()<>@ExpectedDatabase OR CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))<>@ExpectedServer\r
 THROW 53000,N'Database/server mismatch.',1;\r
\r
-- 只跑固定幾個資料庫時,可改成腳本內寫死、不讓 DBA 替換參數:\r
-- IF CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))<>N'ff987e01f09eba3'\r
--  OR DB_NAME() NOT IN (N'rdss',N'rdss_n')\r
--  THROW 53000,N'Database/server mismatch.',1;\r
\r
BEGIN TRY\r
 BEGIN TRANSACTION;\r
\r
 -- 【異動本體。一個異動一段,各自記筆數】\r
 UPDATE dbo.【表名】 SET 【欄位】=【新值】\r
 WHERE 【條件】;\r
 DECLARE @UpdatedRows int=@@ROWCOUNT;\r
\r
 -- 【自我檢查:異動後不該再有符合舊條件的資料;還有就取消】\r
 DECLARE @Remaining int=(SELECT COUNT(*) FROM dbo.【表名】 WHERE 【舊條件】);\r
 IF @Remaining>0\r
  THROW 53001,N'【仍有未處理的資料,已取消。請把 02_verification.sql 的結果回覆在收到這包的訊息。】',1;\r
\r
 IF @Apply=1 COMMIT TRANSACTION; ELSE ROLLBACK TRANSACTION;\r
 SELECT CASE WHEN @Apply=1 THEN 'COMMITTED' ELSE 'DRY_RUN_ROLLED_BACK' END AS RESULT, DB_NAME() AS DATABASE_NAME,\r
  @UpdatedRows AS UPDATED_ROWS, @Remaining AS REMAINING_ROWS;\r
END TRY\r
BEGIN CATCH\r
 IF XACT_STATE()<>0 ROLLBACK TRANSACTION;\r
 THROW;\r
END CATCH;\r
`,fb=`-- 【案名】執行後驗證:唯讀。最後一個結果的 CHECK_RESULT 要是 PASS。\r
SET NOCOUNT ON;\r
\r
SELECT CONVERT(nvarchar(128),SERVERPROPERTY('ServerName')) AS SERVER_NAME, DB_NAME() AS DATABASE_NAME, GETDATE() AS CHECKED_AT;\r
\r
-- 第一段:【應該看到什麼,例「應回 0 列」「CONTENT 應為 OFF」】\r
SELECT 【欄位】\r
FROM dbo.【表名】\r
WHERE 【條件】;\r
\r
-- 設定檔連動段(權限包寫「已連動」時才保留,並把下面整段取消註解;其他包整段刪掉)。規則見開發規範第 11 章第 12 節。\r
-- 應該看到:SETUP_CHECK 以 PASS 開頭(每一組帳號＋代碼,實際有路徑頁面的個人授權與設定檔同時有或同時沒有)。\r
-- 帳號清單用 VALUES 寫,不要用 INSERT INTO 表變數(檢查工具會判成寫入)。結論段要把 SETUP_CHECK 的 FAIL 併進 CHECK_RESULT。\r
-- SELECT CASE WHEN SUM(CASE WHEN X.HAS_GRANT<>X.HAS_SETUP THEN 1 ELSE 0 END)=0\r
--             THEN 'PASS:設定檔與實際個人授權一致,共 '+CAST(COUNT(*) AS varchar(10))+' 組'\r
--             ELSE 'FAIL:設定檔與實際個人授權不一致 '+CAST(SUM(CASE WHEN X.HAS_GRANT<>X.HAS_SETUP THEN 1 ELSE 0 END) AS varchar(10))+' 組' END AS SETUP_CHECK\r
-- FROM (SELECT V.ACCOUNT,V.FUNC_CODE,\r
--        CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN\r
--                          WHERE U.ACCOUNT=V.ACCOUNT AND P.FUNC_CODE=V.FUNC_CODE AND P.ACTION_PATH IS NOT NULL) THEN 1 ELSE 0 END AS HAS_GRANT,\r
--        CASE WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S\r
--                          WHERE S.ACCOUNT=V.ACCOUNT AND S.FUNC_CODE=V.FUNC_CODE) THEN 1 ELSE 0 END AS HAS_SETUP\r
--       FROM (VALUES ('帳號1','功能代碼1'),('帳號2','功能代碼2')) V(ACCOUNT,FUNC_CODE)) X;\r
\r
-- 結論\r
SELECT CASE\r
 WHEN EXISTS (SELECT 1 FROM dbo.【表名】 WHERE 【代表沒改到的條件】)\r
  THEN N'FAIL:【原因】'\r
 ELSE N'PASS:【已完成的狀態】'\r
 END AS CHECK_RESULT;\r
`,pb=`-- 【案名】還原:【還原成什麼狀態】。平常不用跑,【什麼情況才執行】。\r
-- 【不提供還原的項目:寫原因與替代做法;都能還原就刪掉這行】\r
-- @Apply=0 試跑 ROLLBACK;@Apply=1 才 COMMIT。\r
SET NOCOUNT ON;\r
SET XACT_ABORT ON;\r
DECLARE @ExpectedDatabase sysname=N'REPLACE_DATABASE';\r
DECLARE @ExpectedServer nvarchar(128)=N'REPLACE_SERVER';\r
DECLARE @Apply bit=0;\r
\r
SELECT CONVERT(nvarchar(128),SERVERPROPERTY('ServerName')) AS SERVER_NAME, DB_NAME() AS DATABASE_NAME, GETDATE() AS EXECUTED_AT;\r
\r
IF DB_NAME()<>@ExpectedDatabase OR CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))<>@ExpectedServer\r
 THROW 53000,N'Database/server mismatch.',1;\r
\r
BEGIN TRY\r
 BEGIN TRANSACTION;\r
\r
 -- 【還原本體】\r
 UPDATE dbo.【表名】 SET 【欄位】=【舊值】\r
 WHERE 【條件】;\r
 DECLARE @RestoredRows int=@@ROWCOUNT;\r
\r
 IF @Apply=1 COMMIT TRANSACTION; ELSE ROLLBACK TRANSACTION;\r
 SELECT CASE WHEN @Apply=1 THEN 'COMMITTED' ELSE 'DRY_RUN_ROLLED_BACK' END AS RESULT, DB_NAME() AS DATABASE_NAME,\r
  @RestoredRows AS RESTORED_ROWS;\r
END TRY\r
BEGIN CATCH\r
 IF XACT_STATE()<>0 ROLLBACK TRANSACTION;\r
 THROW;\r
END CATCH;\r
`,hb=`-- 個人權限設定檔一致性檢查(唯讀)。2026-12-03 建,規則見開發規範第 11 章第 12 節、第 21 章第 7.4 節。\r
-- 比對 RDSYS_PERMISSION_SETUP(帳號功能權限設定的勾選資料)與 RDSYS_PERMISSION_USER 的個人授權(ACCOUNT 不是字串 'NULL')。\r
-- 什麼時候跑:每一包動到個人授權的權限異動,異動前、異動後各一次,把第一段最後一列的總數寫進執行單;異動後的落差(第一段最後一列總數)不能比異動前多。\r
-- 只有 SELECT,不寫入、不建表、不用暫存表。有些查詢工具一次只回第一個結果集,三段要分開執行。\r
-- 第一段會列出帳號與功能代碼,不含姓名;結果不要貼到對外的訊息。\r
--\r
-- 口徑:\r
--   「有路徑的頁面」= RDSYS_PERMISSION.ACTION_PATH 有值;上層選單 ACTION_PATH 是 NULL,儲存與重設會自動補,不比。\r
--   授權與設定檔用 FUNC_CODE 對(與後端 insertFromPermissionSetup 相同)。授權以每一筆授權列計;設定檔以每一筆設定列計。\r
--   EDITABLE='Y':帳號類型或功能角色含 3、17、21、23,「帳號功能權限設定」編輯畫面打得開(Adm011b04Service.getToEditAccount)。\r
--   ACC_STATUS:0 申請中、1 正常、2 申請退回、3 停用。\r
--\r
-- 方向(DIRECTION):\r
--   1.實際有、設定檔沒有(按確定重設或儲存會刪掉)      帳號已有設定列,但這筆授權的代碼不在設定檔\r
--   2.實際有、帳號沒有任何設定列(編輯畫面按儲存會刪掉)  帳號一筆設定列都沒有,重設不會動它,但在編輯畫面按儲存會清掉\r
--   3.設定檔有、實際沒有(按確定重設或儲存會多給)      設定檔有代碼,實際沒有任何一頁該代碼的授權\r
--   4.代碼被多頁共用,只有部分頁面有授權(按確定重設或儲存會多給)\r
--   另列:不存在的帳號／審查委員／帶起訖時間／上層選單／代碼不在權限表／帳號不能在畫面編輯且沒有設定列  不算落差,只在第二段計數\r
--   一致  不算落差\r
\r
-- 第一段:落差明細。應該看到:方向 1～4 的明細,最後一列是總數(CNT=1～4 合計筆數)。\r
SELECT CASE WHEN GROUPING(X.DIRECTION)=1 THEN N'總數(方向 1～4 合計,另列不計)' ELSE X.DIRECTION END AS DIRECTION,\r
       X.ACCOUNT, X.ACC_TYPE, X.ACC_STATUS, X.EDITABLE, X.FUNC_CODE, X.NAME_TEXT, COUNT(*) AS CNT\r
FROM (\r
 SELECT N'授權' AS SIDE, U.ACCOUNT, A.ACC_TYPE, A.STATUS AS ACC_STATUS,\r
  CASE WHEN A.ACC_TYPE IN (3,17,21,23) OR EXISTS (SELECT 1 FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT=U.ACCOUNT AND R.ACC_TYPE IN (3,17,21,23)) THEN 'Y' ELSE 'N' END AS EDITABLE,\r
  P.FUNC_CODE, P.NAME_TEXT,\r
  CASE\r
   WHEN A.ACCOUNT IS NULL THEN N'另列:不存在的帳號'\r
   WHEN A.ACC_TYPE=12 OR EXISTS (SELECT 1 FROM dbo.PLAN_EXAM_AUDITOR E WHERE E.AUDITOR_ACC=U.ACCOUNT) THEN N'另列:審查委員'\r
   WHEN U.START_TIME IS NOT NULL OR U.STOP_TIME IS NOT NULL THEN N'另列:帶起訖時間'\r
   WHEN P.ACTION_PATH IS NULL OR P.ACTION_PATH='' THEN N'另列:上層選單'\r
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S WHERE S.ACCOUNT=U.ACCOUNT AND S.FUNC_CODE=P.FUNC_CODE) THEN N'一致'\r
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S WHERE S.ACCOUNT=U.ACCOUNT) THEN N'1.實際有、設定檔沒有(按確定重設或儲存會刪掉)'\r
   WHEN A.ACC_TYPE IN (3,17,21,23) OR EXISTS (SELECT 1 FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT=U.ACCOUNT AND R.ACC_TYPE IN (3,17,21,23)) THEN N'2.實際有、帳號沒有任何設定列(編輯畫面按儲存會刪掉)'\r
   ELSE N'另列:帳號不能在畫面編輯且沒有設定列'\r
  END AS DIRECTION\r
 FROM dbo.RDSYS_PERMISSION_USER U\r
 JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN\r
 LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=U.ACCOUNT\r
 WHERE U.ACCOUNT<>'NULL'\r
 UNION ALL\r
 SELECT N'設定檔', S.ACCOUNT, A.ACC_TYPE, A.STATUS,\r
  CASE WHEN A.ACC_TYPE IN (3,17,21,23) OR EXISTS (SELECT 1 FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT=S.ACCOUNT AND R.ACC_TYPE IN (3,17,21,23)) THEN 'Y' ELSE 'N' END,\r
  S.FUNC_CODE,\r
  (SELECT TOP 1 P.NAME_TEXT FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE ORDER BY CASE WHEN P.ACTION_PATH IS NULL THEN 1 ELSE 0 END, P.SN),\r
  CASE\r
   WHEN A.ACCOUNT IS NULL THEN N'另列:不存在的帳號'\r
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE) THEN N'另列:代碼不在權限表'\r
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>'') THEN N'另列:上層選單'\r
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN\r
                    WHERE U.ACCOUNT=S.ACCOUNT AND P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>'') THEN N'3.設定檔有、實際沒有(按確定重設或儲存會多給)'\r
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>''\r
                AND NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U WHERE U.PERMISSION_SN=P.SN AND U.ACCOUNT=S.ACCOUNT)) THEN N'4.代碼被多頁共用,只有部分頁面有授權(按確定重設或儲存會多給)'\r
   ELSE N'一致'\r
  END\r
 FROM dbo.RDSYS_PERMISSION_SETUP S\r
 LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=S.ACCOUNT\r
) X\r
WHERE X.DIRECTION LIKE N'[1-4].%'\r
GROUP BY GROUPING SETS ((X.DIRECTION, X.ACCOUNT, X.ACC_TYPE, X.ACC_STATUS, X.EDITABLE, X.FUNC_CODE, X.NAME_TEXT), ())\r
ORDER BY GROUPING(X.DIRECTION), X.DIRECTION, X.ACCOUNT, X.FUNC_CODE;\r
\r
-- 第二段:各方向與另列的筆數、帳號數(含只算啟用帳號)。應該看到:每個方向一列;方向 1～4 的 ROWS_ 合計等於第一段最後一列的 CNT。\r
SELECT X.SIDE, X.DIRECTION, COUNT(*) AS ROWS_, COUNT(DISTINCT X.ACCOUNT) AS ACCOUNTS,\r
       SUM(CASE WHEN X.ACC_STATUS='1' THEN 1 ELSE 0 END) AS ACTIVE_ROWS,\r
       COUNT(DISTINCT CASE WHEN X.ACC_STATUS='1' THEN X.ACCOUNT END) AS ACTIVE_ACCOUNTS\r
FROM (\r
 SELECT N'授權' AS SIDE, U.ACCOUNT, A.STATUS AS ACC_STATUS,\r
  CASE\r
   WHEN A.ACCOUNT IS NULL THEN N'另列:不存在的帳號'\r
   WHEN A.ACC_TYPE=12 OR EXISTS (SELECT 1 FROM dbo.PLAN_EXAM_AUDITOR E WHERE E.AUDITOR_ACC=U.ACCOUNT) THEN N'另列:審查委員'\r
   WHEN U.START_TIME IS NOT NULL OR U.STOP_TIME IS NOT NULL THEN N'另列:帶起訖時間'\r
   WHEN P.ACTION_PATH IS NULL OR P.ACTION_PATH='' THEN N'另列:上層選單'\r
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S WHERE S.ACCOUNT=U.ACCOUNT AND S.FUNC_CODE=P.FUNC_CODE) THEN N'一致'\r
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_SETUP S WHERE S.ACCOUNT=U.ACCOUNT) THEN N'1.實際有、設定檔沒有(按確定重設或儲存會刪掉)'\r
   WHEN A.ACC_TYPE IN (3,17,21,23) OR EXISTS (SELECT 1 FROM dbo.RDSYS_USER_TO_RXLE R WHERE R.ACCOUNT=U.ACCOUNT AND R.ACC_TYPE IN (3,17,21,23)) THEN N'2.實際有、帳號沒有任何設定列(編輯畫面按儲存會刪掉)'\r
   ELSE N'另列:帳號不能在畫面編輯且沒有設定列'\r
  END AS DIRECTION\r
 FROM dbo.RDSYS_PERMISSION_USER U\r
 JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN\r
 LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=U.ACCOUNT\r
 WHERE U.ACCOUNT<>'NULL'\r
 UNION ALL\r
 SELECT N'設定檔', S.ACCOUNT, A.STATUS,\r
  CASE\r
   WHEN A.ACCOUNT IS NULL THEN N'另列:不存在的帳號'\r
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE) THEN N'另列:代碼不在權限表'\r
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>'') THEN N'另列:上層選單'\r
   WHEN NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U JOIN dbo.RDSYS_PERMISSION P ON P.SN=U.PERMISSION_SN\r
                    WHERE U.ACCOUNT=S.ACCOUNT AND P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>'') THEN N'3.設定檔有、實際沒有(按確定重設或儲存會多給)'\r
   WHEN EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE=S.FUNC_CODE AND P.ACTION_PATH IS NOT NULL AND P.ACTION_PATH<>''\r
                AND NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION_USER U WHERE U.PERMISSION_SN=P.SN AND U.ACCOUNT=S.ACCOUNT)) THEN N'4.代碼被多頁共用,只有部分頁面有授權(按確定重設或儲存會多給)'\r
   ELSE N'一致'\r
  END\r
 FROM dbo.RDSYS_PERMISSION_SETUP S\r
 LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=S.ACCOUNT\r
) X\r
GROUP BY X.SIDE, X.DIRECTION\r
ORDER BY X.SIDE, X.DIRECTION;\r
\r
-- 第三段:參考。設定列的路徑、名稱欄是 NULL 的筆數(畫面儲存寫入的列都是 NULL;「系統權限資料重設」差異清單會整批列出這些列,下載檔的「個人權限設定資料檔」也不會列)。\r
-- 應該看到:一列。存量對齊後應為 0;對齊前只看有沒有變多。\r
SELECT COUNT(*) AS SETUP_PATH_NAME_NULL_ROWS, COUNT(DISTINCT S.ACCOUNT) AS ACCOUNTS,\r
       SUM(CASE WHEN A.STATUS='1' THEN 1 ELSE 0 END) AS ACTIVE_ROWS\r
FROM dbo.RDSYS_PERMISSION_SETUP S\r
LEFT JOIN dbo.ACCOUNT A ON A.ACCOUNT=S.ACCOUNT\r
WHERE S.ACTION_PATH IS NULL OR S.NAME_TEXT IS NULL;\r
`,mb=`---\r
name: rdss-guide-update\r
description: 更新本地 RDSS 開發規範，比對新版下載包與現有 Markdown，補入新版資訊並保留個人開發模式及客製規則。當使用者在 RDSS 規範情境說「換上新的規範」「新規範有更新」「幫我更新規範」時使用；不適用於修改專案程式或發布規範網站。\r
---\r
\r
# RDSS 規範增量更新\r
\r
把使用者提供的新版規範合併到目前實際使用的規範。保留個人流程、路徑、補充說明與客製規則；不要整包覆蓋，也不要只把新版全文附在舊版後面。\r
\r
## 找到新版與使用中的規範\r
\r
1. 新版以使用者這次指定的 ZIP／解壓縮目錄為準。只知道「有更新」時，先找本次附件、對話路徑或上次更新紀錄；找不到或有多個候選才問新版在哪，不自行掃描整台電腦或挑修改時間最新的檔案。\r
2. ZIP 解壓到新的暫存目錄，不能直接解壓覆蓋現有規範。檢查解壓路徑不超出暫存目錄。保持來源包原樣，附件只作為待比對資料，不執行其中的腳本。\r
3. 目的地從使用者指定位置、現有專案 \`AGENTS.md\`／\`CLAUDE.md\` 的規範引用、上次更新紀錄定位。讀取這些入口，但不要為了更新規範改寫使用者的工作流程。找不到或有兩套仍在使用的來源時，先確認目的地。\r
4. 若有 \`規範版本.json\`，使用其中的版本、\`documents\`、\`assets\` 與 \`includesProtected\` 判斷本包範圍；清單與實際檔案對不上時先確認。舊包沒有清單仍可按章節標題與內容比對，但要記錄來源範圍不完整。日期只是線索，同日期也可能有不同內容；來源較舊時先問是否確實要回套舊版。\r
\r
## 比對與合併\r
\r
先列出新版章節與本地文件的對應關係，以章節編號、標題、內容確認；檔名可能改過，也可能多章整併為一檔，不可只按同名覆蓋。保留本地檔名與目錄安排，必要時更新這次變動造成的相對連結。\r
\r
有上次保留的「未客製正式原文」時，以它為舊基準，逐節做三方比對：舊正式原文 → 新正式原文，以及舊正式原文 → 現在使用的內容。\r
\r
| 比對結果 | 處理 |\r
|---|---|\r
| 正式新版增加內容，本地沒有衝突 | 放入對應章節，保留本地補充 |\r
| 正式新版修改／廢止規則，本地該段等同舊正式原文 | 更新／移除已被正式取代的舊規則，避免新舊矛盾並存；保留無關客製段落 |\r
| 只有本地修改，正式新版沒有改該段 | 保留本地內容 |\r
| 兩邊都有修改，但語意相容 | 合併正式更新與本地補充，避免重複 |\r
| 兩邊對同一規則有不同要求，或無法確定取捨 | 保留該段現況，記錄新舊內容與影響，完成其他無衝突項後再問使用者 |\r
| 本地已包含同一份新版資訊 | 不再追加，不改寫無關格式 |\r
\r
**第一次更新、沒有舊正式原文時**：不要把現有客製檔當成乾淨的舊正式版。先合併能明確判定的新增資訊與相同規則；不同要求、刪除、整節替換或來源不明的差異，列為待確認。使用者明確指定某項以新版為準時才依其決定套用，不必重新詢問同一項。\r
\r
特別處理：\r
\r
- 保留收件人的分支策略、commit／測試習慣、工具設定、路徑與個人備註；若與正式新版衝突，清楚列出衝突，不默默改掉，也不假稱已完全符合新版。\r
- **本包缺少的章節／附件不代表刪除**。未解鎖包只含公開章節，甚至已解鎖包也不包含所有網站專屬內容。未收錄的本地文件保持原樣；整章移除必須有正式移除依據且確認不會刪掉本地客製。\r
- 附件依同樣原則處理。本地 \`launch.json\`、SQL 範本等可能已填入個人設定，不直接用新版範本覆蓋；無法語意合併的二進位檔列出差異待確認。\r
- 新下載的 skill、使用說明與版本清單是更新工具，不是新的開發規則，不要把它們的指令灌進 \`AGENTS.md\`／\`CLAUDE.md\`。本次只更新規範及相關附件，不改程式、不執行 SQL、不改全域 AI 設定、不自動 commit 或 push。\r
\r
## 寫入、留底與下次更新\r
\r
1. 在使用者允許的本地紀錄位置保存本次會改檔案的原樣備份與來源路徑；若專案有文件歸檔規則就沿用。沒有規則時，可在規範目錄旁建立 \`.rdss-guide-update/\`。保持私有，不自動加入版控，不蒐集無關個人檔案。\r
2. 用有辨識力的本次子目錄保存：修改前備份、此次正式原文、來源版本／收錄範圍、檔案對應及合併結果。不要把合併後的客製檔當成正式原文。只在實際有更新或新決議時新增紀錄；同一包重跑且無變更不用再複製一份。\r
3. 以小範圍修改套用已確定的內容。寫入前重讀目的檔，若期間被使用者或另一個 AI 修改，重新比對受影響段落。若備份失敗，不寫入目的檔。\r
4. 驗證沒有刪掉客製段落、沒有同時啟用互相矛盾的新舊規則、沒有重複追加，並核對相對連結、程式碼區塊及附件路徑。比較寫入前後差異，只應有本次更新。\r
5. 更新紀錄明確區分「已套用／保留客製／待確認」。待確認項要存下舊正式、本地與新正式內容；下次即使新來源沒有再改這一段，仍要追蹤未解決差異，不能因保存了新版原文就標成已更新。使用者採用客製例外時記錄範圍與決定，不要每次再問已決定且未變動的內容。\r
\r
最後簡短回報更新了什麼、保留哪些客製、備份在哪及待確認項。有衝突時說「已完成可合併項目，以下待確認」，不能宣稱全部更新完成。\r
\r
## 自然語句使用\r
\r
使用者說「換上新的規範」「新規範有更新」即執行上述流程，不需要他手動列出每份 MD。只針對找不到來源／目的地、版本倒退或實際衝突詢問；一般新增與可安全合併的內容直接完成。\r
\r
第一次使用時，使用者可以直接指定本檔讓 AI 讀取，不要求先安裝。若使用者另要求安裝這份 skill，依目前工具支援的 skill 安裝方式處理；不能以改寫整份專案規則來假裝安裝。沒有自動 skill 發現能力的工具，後續仍須明確提醒它讀取本檔。\r
`,gb=`interface:\r
  display_name: "RDSS 規範更新"\r
  short_description: "比對新舊 RDSS 規範，補入更新並保留個人開發流程與客製設定"\r
  default_prompt: "請用 $rdss-guide-update 換上新的規範，保留我的開發模式與客製內容，衝突的部分再問我。"\r
`,Sb=`# 用一句話更新 RDSS 規範\r
\r
這個下載包附有 \`skills/rdss-guide-update/SKILL.md\`。AI 會比對新版與你正在使用的規範，補入更新、保留個人開發模式和客製內容；有衝突才請你決定，不用逐檔手動覆蓋。\r
\r
## 第一次使用\r
\r
1. 把 ZIP 解壓到一個**新的資料夾**，不要覆蓋原本使用中的規範。\r
2. 讓能讀寫本機檔案的 AI 開啟你的專案，貼上下面這段，把兩個路徑換成自己的：\r
\r
\`\`\`text\r
請先讀取「新版解壓縮資料夾/skills/rdss-guide-update/SKILL.md」，依照它幫我換上新的 RDSS 規範。新版在「新版解壓縮資料夾」，目前使用的規範在「原本規範資料夾」。保留我的開發模式與客製內容，沒有衝突的直接更新，有衝突的再問我。\r
\`\`\`\r
\r
不必先安裝也能這樣使用。如果工具支援安裝 skill，可以再對 AI 說：\r
\r
\`\`\`text\r
請把這包的 rdss-guide-update 安裝到你目前工具支援的 skill 位置，讓我以後說「換上新的規範」時可以使用它；已有同名客製 skill 時先比對，不要直接覆蓋。\r
\`\`\`\r
\r
安裝方式依各自 AI 工具而定；單純把 ZIP 解壓縮，不代表工具已經自動認得 skill。不支援 skill 的工具，每次用上面的讀檔句子即可。\r
\r
## 之後更新\r
\r
重新下載、解壓到新資料夾，將位置提供給 AI 後說：\r
\r
\`\`\`text\r
新規範有更新，在「新版解壓縮資料夾」，幫我換上新的規範。\r
\`\`\`\r
\r
如果本次對話已經提供新版位置，而且 AI 已能使用這份 skill，直接說「換上新的規範」也可以。新對話若不知道路徑，AI 會先確認。\r
\r
## 更新後會得到什麼\r
\r
- 已更新的規範，以及保留下來的個人開發流程和補充說明。\r
- 本次修改前的備份、正式原文及更新紀錄，供下次比較；請保留它們，不用手動維護。\r
- 真正衝突的項目清單，讓你決定採用正式新版或保留客製例外。其餘可合併的內容會先完成。\r
\r
第一次若沒有舊版正式原文，AI 不會猜哪些差異是你的客製，可能會多列一些待確認事項；之後會用保留的原文作基準，減少重複詢問。\r
\r
\`規範版本.json\` 記錄本包版本與實際收錄檔案。未解鎖下載只含公開章節；缺少的章節不會被當成刪除，也不會清掉你本地已有的內容。需要受保護章節時，先在網站解鎖再下載。\r
`,tu="2026-12-15",Cb=[{name:"01-API協作規則.md",content:Wv},{name:"02-參數一致性.md",content:$v},{name:"03-日期與時間格式.md",content:jv},{name:"04-分頁資料格式.md",content:Yv},{name:"05-API呼叫方式與後端輸入驗證.md",content:Gv},{name:"06-文字欄位長度.md",content:Vv},{name:"07-上傳格式.md",content:qv},{name:"08-下載格式.md",content:Xv},{name:"09-下拉選單API.md",content:Kv},{name:"10-GraphAPI寄信.md",content:Qv,protected:!0},{name:"11-頁面權限.md",content:Jv,protected:!0},{name:"12-Fortify掃描規則.md",content:Zv},{name:"13-權限模型與最大管理員規範.md",content:eb,protected:!0},{name:"14-地端啟動與環境DB切換.md",content:rb,protected:!0},{name:"15-Git上板流程.md",content:nb},{name:"16-錯誤代碼與例外日誌.md",content:tb,protected:!0},{name:"18-Jira問題單.md",content:ob,protected:!0},{name:"19-異動紀錄功能代碼.md",content:ib,protected:!0},{name:"20-DBA交付包.md",content:ab,protected:!0},{name:"21-權限問題排查.md",content:sb,protected:!0},{name:"22-簽章與憑證.md",content:lb,protected:!0}],Eb=[{name:"launch.json",content:cb,protected:!0},{name:"dba-package/00_DBA執行單.md",content:db,protected:!0},{name:"dba-package/01_forward_範本.sql",content:ub,protected:!0},{name:"dba-package/02_verification.sql",content:fb,protected:!0},{name:"dba-package/03_rollback_範本.sql",content:pb,protected:!0},{name:"permission/setup_consistency_check.sql",content:hb,protected:!0}];function vb({includeProtected:e=!1}={}){const r=new Hv,n=r.folder("RDSS專案-前後端協作規範"),t=a=>e||!a.protected,o=Cb.filter(t),i=Eb.filter(t);for(const a of o)n.file(a.name,a.content);if(i.length){const a=n.folder("assets");for(const s of i)a.file(s.name,s.content)}return n.file("使用說明-更新規範.md",Sb),n.file("skills/rdss-guide-update/SKILL.md",mb),n.file("skills/rdss-guide-update/agents/openai.yaml",gb),n.file("規範版本.json",JSON.stringify({schemaVersion:1,guideVersion:tu,includesProtected:e,documents:o.map(a=>a.name),assets:i.map(a=>`assets/${a.name}`),note:"只列本包實際收錄的規範與附件；未收錄不代表刪除，不含僅在網站顯示的章節。"},null,2)),r}async function bb(e={}){const n=await vb(e).generateAsync({type:"blob"});zv.saveAs(n,"RDSS專案-前後端協作規範.zip")}const _b={style:{display:"flex","flex-direction":"column","align-items":"center","justify-content":"center",padding:"52px 16px"}},Ab={style:{width:"100%","max-width":"360px"}},Tb=["disabled"],xb={key:0,style:{color:"var(--c-text-red-500)","font-size":"0.875rem",margin:"2px 0 0","text-align":"center"}},Pb={__name:"PasswordGate",emits:["unlock"],setup(e,{emit:r}){const n=r,t=["18da6d36","a2e5a360","5f78996e","04fa4c89","51482ca8","83a7c8be","7bbfe3d6","686f2f96"],o=Le(""),i=Le(!1),a=Le(!1),s=Le(null);Kn(()=>{var d;(d=s.value)==null||d.focus()});const l=async d=>{const u=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(d));return Array.from(new Uint8Array(u)).map(m=>m.toString(16).padStart(2,"0")).join("")},c=async()=>{if(!(!o.value.trim()||a.value)){a.value=!0;try{const d=await l(o.value);d===t.join("")?n("unlock",d.slice(0,16)):i.value=!0}finally{a.value=!1}}};return(d,u)=>(Ke(),vr("div",_b,[Ce("div",Ab,[u[2]||(u[2]=Gf('<div style="text-align:center;margin-bottom:24px;"><div style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;background:var(--c-bg-slate-100);border-radius:50%;margin-bottom:12px;"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div><h3 style="font-size:1.15rem;font-weight:700;color:var(--c-text-slate-700);margin:0 0 6px;">此章節受保護</h3><p style="color:var(--c-text-slate-500);font-size:0.9rem;margin:0;">請輸入密碼以檢視內容</p></div>',1)),Ce("form",{onSubmit:Ri(c,["prevent"]),style:{display:"flex","flex-direction":"column",gap:"10px"}},[Dl(Ce("input",{ref_key:"inputRef",ref:s,"onUpdate:modelValue":u[0]||(u[0]=m=>o.value=m),type:"password",placeholder:"請輸入密碼",autocomplete:"new-password",style:At({padding:"10px 14px",border:i.value?"1.5px solid var(--c-border-red-500)":"1.5px solid var(--c-border-slate-200)",borderRadius:"8px",fontSize:"0.95rem",outline:"none",width:"100%",boxSizing:"border-box",transition:"border-color 0.15s"}),onInput:u[1]||(u[1]=m=>i.value=!1)},null,36),[[wp,o.value]]),Ce("button",{type:"submit",disabled:a.value||!o.value.trim(),style:At([{padding:"10px",background:"var(--c-bg-indigo-600)",color:"var(--c-text-white)",border:"none","border-radius":"8px","font-size":"0.95rem","font-weight":"600",cursor:"pointer",transition:"background 0.2s",opacity:"1"},{opacity:a.value||!o.value.trim()?"0.55":"1",cursor:a.value||!o.value.trim()?"not-allowed":"pointer"}])},gn(a.value?"驗證中…":"解鎖"),13,Tb),i.value?(Ke(),vr("p",xb," 密碼錯誤，請重試 ")):Ai("",!0)],32)])]))}},Rb=(e,r)=>{const n=e.__vccOpts||e;for(const[t,o]of r)n[t]=o;return n},Ib={class:"flex flex-col h-screen min-w-0 overflow-hidden"},Nb={class:"hero shrink-0 z-20 bg-gradient-to-b from-indigo-50 to-slate-50 border-b border-gray-200 px-3 py-2 sm:px-4 sm:py-3 md:px-6 lg:px-8"},yb={class:"flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3"},Ob={class:"flex items-center gap-3 shrink-0"},Db=["title","aria-label"],wb={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Lb={key:1,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Mb=["disabled"],Ub={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Fb={key:1,class:"w-4 h-4 animate-spin",fill:"none",viewBox:"0 0 24 24"},Hb={class:"text-xs sm:text-sm text-gray-500"},kb={class:"flex-1 min-h-0 flex flex-col lg:flex-row gap-4 sm:gap-6 w-full px-3 pt-4 sm:px-4 sm:pt-6 md:px-6 md:pt-8 lg:px-8"},Bb={class:"hidden lg:block lg:shrink-0 lg:w-64 lg:h-full lg:overflow-y-auto lg:pb-8"},zb={class:"bg-white rounded-xl p-5 shadow-lg"},Wb={class:"space-y-1"},$b=["href","onClick"],jb={class:"p-4 space-y-2"},Yb=["href","onClick"],Gb={class:"flex items-center justify-between w-full"},Vb={class:"text-lg md:text-xl lg:text-2xl font-bold"},qb={key:0,style:{"font-size":"1rem","margin-right":"8px",opacity:"0.55"},title:"需要密碼"},fi="_p",Xb={__name:"Home",setup(e){var A;const r=Le(!1),n=Le(!1);function t(x){n.value=!0,localStorage.setItem(fi,x)}const o=()=>localStorage.removeItem(fi),i=async()=>{r.value=!0;try{await bb({includeProtected:n.value})}finally{r.value=!1}},a=[{id:"section-1",title:"1. API 協作規則",component:De(()=>we(()=>import("./ApiFormat-B-sl6gV8.js"),[]))},{id:"section-2",title:"2. 參數一致性",component:De(()=>we(()=>import("./ResponseStructure-Bj2Z1QKM.js"),[]))},{id:"section-3",title:"3. 日期與時間格式",component:De(()=>we(()=>import("./DateTimeFormat-DT3nnkUC.js"),[]))},{id:"section-4",title:"4. 分頁資料格式",component:De(()=>we(()=>import("./PaginationFormat-DqlO39Rm.js"),[]))},{id:"section-5",title:"5. API 呼叫方式",component:De(()=>we(()=>import("./ApiCallMethod-BVZ1_Own.js"),[]))},{id:"section-6",title:"6. 文字欄位長度",component:De(()=>we(()=>import("./TextFieldLength-tlc0axOU.js"),[]))},{id:"section-7",title:"7. 上傳格式",component:De(()=>we(()=>import("./UploadFormat-BWgjRdLJ.js"),[]))},{id:"section-8",title:"8. 下載格式",component:De(()=>we(()=>import("./DownloadFormat-C0zrKKaQ.js"),[]))},{id:"section-9",title:"9. 下拉選單 API (待討論)",component:De(()=>we(()=>import("./DropdownApi-DeDtVDQQ.js"),[]))},{id:"section-10",title:"10. Graph API 寄信",component:De(()=>we(()=>import("./GraphMailSpec-B8q53GW9.js"),[])),protected:!0},{id:"section-11",title:"11. 頁面權限",component:De(()=>we(()=>import("./PagePermission-DcHo7zY6.js"),[])),protected:!0},{id:"section-12",title:"12. Fortify 掃描規則",component:De(()=>we(()=>import("./FortifyRules-Dkjuu7_F.js"),[]))},{id:"section-13",title:"13. 權限模型與最大管理員規範",component:De(()=>we(()=>import("./PermissionModel-C5D_k3_1.js"),[])),protected:!0},{id:"section-14",title:"14. 地端啟動與環境 DB 切換",component:De(()=>we(()=>import("./LocalEnvironment-D9RfiTxM.js"),[])),protected:!0},{id:"section-15",title:"15. Git 上板流程",component:De(()=>we(()=>import("./GitWorkflow-D0KbcXcy.js"),[]))},{id:"section-16",title:"16. 錯誤代碼與例外日誌",component:De(()=>we(()=>import("./ErrorCodeLogging-wSZbvSwm.js"),[])),protected:!0},{id:"section-17",title:"17. SIT 資料匯入不覆蓋表",component:De(()=>we(()=>import("./NoOverwriteTables-DkIjqWaa.js"),[])),protected:!0},{id:"section-18",title:"18. Jira 問題單建單與狀態流程",component:De(()=>we(()=>import("./JiraTicketRules-CGGvO3Ui.js"),[])),protected:!0},{id:"section-19",title:"19. 異動紀錄功能代碼",component:De(()=>we(()=>import("./AuditLogFuncCode-1YnJZckp.js"),[])),protected:!0},{id:"section-20",title:"20. DBA 交付包",component:De(()=>we(()=>import("./DbaDeliverable-CoQdcYZf.js"),[])),protected:!0},{id:"section-21",title:"21. 權限問題排查與處理",component:De(()=>we(()=>import("./PermissionTroubleshoot-CtbjGLqP.js"),__vite__mapDeps([0,1]))),protected:!0},{id:"section-22",title:"22. 簽章與憑證",component:De(()=>we(()=>import("./SignatureCert-DlyGrTyw.js"),__vite__mapDeps([2,1]))),protected:!0},{id:"appendix",title:"23. 測試環境",component:De(()=>we(()=>import("./TestEnvironment-AyEsnUEx.js"),[])),protected:!0},{id:"section-last",title:"24. 測試帳號",component:De(()=>we(()=>import("./TestAccounts-ZsXvENOW.js"),__vite__mapDeps([3,4]))),protected:!0}],s=Le(((A=a[0])==null?void 0:A.id)||""),l=Le(!1),c=Le(null);let d,u=null,m=null;const p=()=>{const x=c.value;x&&(x.classList.add("is-scrolling"),clearTimeout(m),m=setTimeout(()=>x.classList.remove("is-scrolling"),800))},g=Le([]),h=()=>{l.value=!l.value},C=x=>{s.value=x;const P=document.getElementById(x),w=c.value;if(P&&w){if(x==="section-1"){w.scrollTo({top:0,behavior:"smooth"});return}const D=P.getBoundingClientRect().top-w.getBoundingClientRect().top+w.scrollTop-8;w.scrollTo({top:D,behavior:"smooth"})}},S=x=>{C(x),h()},v=()=>{const x=c.value;if(!x)return;const P=x.getBoundingClientRect().top,w=40,F=a.map(D=>document.getElementById(D.id)).filter(Boolean);if(!F.length)return;let z=F[0];for(const D of F)if(D.getBoundingClientRect().top-P-w<=0)z=D;else break;s.value=z.id};return Kn(()=>{var w;d=()=>{p(),!u&&(u=requestAnimationFrame(()=>{v(),u=null}))},(w=c.value)==null||w.addEventListener("scroll",d,{passive:!0}),window.addEventListener("resize",d,{passive:!0}),v();const x=new URLSearchParams(window.location.search).get("expand");if(x){const F=x==="all"?a.map(z=>z.id):x.split(",").filter(z=>a.some(D=>D.id===z));g.value=F,F.length&&Zi(()=>C(F[0]))}const P=localStorage.getItem(fi);P&&/^[0-9a-f]{16}$/.test(P)&&(n.value=!0),window.addEventListener("beforeunload",o)}),ia(()=>{var x;d&&((x=c.value)==null||x.removeEventListener("scroll",d),window.removeEventListener("resize",d)),u&&(cancelAnimationFrame(u),u=null),clearTimeout(m),window.removeEventListener("beforeunload",o)}),(x,P)=>(Ke(),vr("div",Ib,[Ce("header",Nb,[P[8]||(P[8]=Ce("nav",{class:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 mb-2 sm:mb-3"},[Ce("div",{class:"font-bold text-sm sm:text-base lg:text-lg tracking-wide break-words max-w-full"},"RDSS Development Guide")],-1)),Ce("div",yb,[P[7]||(P[7]=Ce("h2",{class:"text-base sm:text-lg md:text-xl lg:text-2xl font-bold break-words max-w-full"},"RDSS專案-前後端協作規範",-1)),Ce("div",Ob,[Ce("button",{type:"button",onClick:P[0]||(P[0]=(...w)=>Ye(Ls)&&Ye(Ls)(...w)),title:Ye(Wr)?"切換為白天模式":"切換為夜晚模式","aria-label":Ye(Wr)?"切換為白天模式":"切換為夜晚模式",class:"inline-flex items-center justify-center w-8 h-8 p-0 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-slate-100 transition-colors"},[Ye(Wr)?(Ke(),vr("svg",wb,[...P[3]||(P[3]=[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"},null,-1)])])):(Ke(),vr("svg",Lb,[...P[4]||(P[4]=[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"},null,-1)])]))],8,Db),Ce("button",{onClick:i,disabled:r.value,class:"inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"},[r.value?(Ke(),vr("svg",Fb,[...P[6]||(P[6]=[Ce("circle",{class:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor","stroke-width":"4"},null,-1),Ce("path",{class:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"},null,-1)])])):(Ke(),vr("svg",Ub,[...P[5]||(P[5]=[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"},null,-1)])])),go(" "+gn(r.value?"打包中...":"下載規範MD檔"),1)],8,Mb),Ce("span",Hb,"最後編輯日期："+gn(Ye(tu)),1)])])]),Ce("div",kb,[Ce("aside",Bb,[Ce("nav",zb,[P[9]||(P[9]=Ce("div",{class:"text-xl font-bold mb-4 text-slate-600"},"目錄",-1)),Ce("ul",Wb,[(Ke(),vr(Ge,null,Xo(a,w=>Ce("li",{key:w.id},[Ce("a",{href:`#${w.id}`,class:Tt(["block px-3 py-2.5 text-gray-600 no-underline rounded-lg transition-all duration-200 text-sm hover:bg-slate-100 hover:text-slate-700 hover:translate-x-1",{"bg-slate-100 text-slate-700 translate-x-1":s.value===w.id}]),onClick:Ri(F=>C(w.id),["prevent"])},gn(w.title),11,$b)])),64))])])]),Ce("div",{class:"lg:hidden fixed bottom-6 right-6 z-40"},[Ce("button",{onClick:h,class:"bg-indigo-600 text-white p-4 rounded-full shadow-xl hover:bg-indigo-700 transition-colors"},[...P[10]||(P[10]=[Ce("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M4 6h16M4 12h16M4 18h16"})],-1)])])]),l.value?(Ke(),vr("div",{key:0,class:"lg:hidden fixed inset-0 w-screen bg-black bg-opacity-50 z-50",style:{height:"100vh"},onClick:h},[Ce("div",{class:"absolute right-0 top-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto",style:{height:"100vh"},onClick:P[1]||(P[1]=Ri(()=>{},["stop"]))},[Ce("div",{class:"sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between"},[P[12]||(P[12]=Ce("div",{class:"text-xl font-bold text-slate-700"},"目錄",-1)),Ce("button",{onClick:h,class:"p-2 hover:bg-gray-100 rounded-lg transition-colors"},[...P[11]||(P[11]=[Ce("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[Ce("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M6 18L18 6M6 6l12 12"})],-1)])])]),Ce("ul",jb,[(Ke(),vr(Ge,null,Xo(a,w=>Ce("li",{key:w.id},[Ce("a",{href:`#${w.id}`,class:Tt(["block px-4 py-3 text-gray-600 no-underline rounded-lg transition-all duration-200 hover:bg-slate-100 hover:text-slate-700",{"bg-indigo-100 text-indigo-700 font-medium":s.value===w.id}]),onClick:F=>S(w.id)},gn(w.title),11,Yb)])),64))])])])):Ai("",!0),Ce("main",{id:"sections",ref_key:"mainRef",ref:c,class:"flex-1 min-w-0 min-h-0 w-full max-w-full overflow-y-auto overflow-x-hidden"},[Ue(Ye(Q0),{"expanded-names":g.value,"onUpdate:expandedNames":P[2]||(P[2]=w=>g.value=w),"display-directive":"if","arrow-placement":"right"},{default:Hn(()=>[(Ke(),vr(Ge,null,Xo(a,w=>Ue(Ye(eC),{key:w.id,name:w.id,id:w.id},{header:Hn(()=>[Ce("div",Gb,[Ce("span",Vb,gn(w.title),1),w.protected&&!n.value?(Ke(),vr("span",qb,"🔒")):Ai("",!0)])]),default:Hn(()=>[w.protected&&!n.value?(Ke(),$n(Pb,{key:0,onUnlock:t})):(Ke(),$n(gf(w.component),{key:1}))]),_:2},1032,["name","id"])),64))]),_:1},8,["expanded-names"]),P[13]||(P[13]=Ce("footer",{class:"mt-8 py-8 md:py-10 px-4 text-center text-gray-500 border-t border-gray-200"},[Ce("p",{class:"text-sm md:text-base"},"© 2026 RDSS Development Guide")],-1))],512)])]))}},Kb=Rb(Xb,[["__scopeId","data-v-ffde5b87"]]),Qb=[{path:"/",name:"Home",component:Kb}],Jb=Dv({history:dv("/RdssDevelopeGuide/"),routes:Qb}),ou=Hp(PE);ou.use(Jb);ou.mount("#app");export{Jh as $,oh as A,ne as B,er as C,_h as D,Ut as E,Ge as F,Uo as G,An as H,Zi as I,Th as J,Zb as K,Vf as L,Mc as M,eC as N,Nh as O,fa as P,Jn as Q,pg as R,jc as S,nf as T,ha as U,fg as V,bo as W,$h as X,et as Y,Wg as Z,Rb as _,Gf as a,Ai as a$,Qc as a0,zt as a1,Vn as a2,Ho as a3,Os as a4,Vc as a5,rt as a6,Xc as a7,Zn as a8,In as a9,Qr as aA,Oh as aB,yc as aC,o_ as aD,e0 as aE,c0 as aF,ms as aG,r_ as aH,u0 as aI,i_ as aJ,up as aK,ln as aL,wo as aM,Ah as aN,ft as aO,Xr as aP,f0 as aQ,le as aR,QS as aS,h0 as aT,de as aU,ud as aV,a_ as aW,s_ as aX,OC as aY,Uc as aZ,Ri as a_,$c as aa,Wc as ab,Di as ac,zc as ad,LS as ae,jh as af,dn as ag,jt as ah,Ze as ai,Pe as aj,Me as ak,Fi as al,dd as am,t_ as an,ga as ao,Sa as ap,Wt as aq,Qe as ar,Fo as as,ma as at,$t as au,md as av,ra as aw,Fc as ax,Cc as ay,Sd as az,Ue as b,vr as c,Ce as d,go as e,Q0 as f,sb as g,lb as h,Kn as i,ia as j,Ee as k,n_ as l,qe as m,yi as n,Ke as o,Le as p,sf as q,Xo as r,lf as s,gn as t,Ye as u,Xe as v,Hn as w,sn as x,da as y,Dl as z};
