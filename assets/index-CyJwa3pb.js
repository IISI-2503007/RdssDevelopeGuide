const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/TestAccounts-UHGhTnBW.js","assets/TestAccounts-B09IER6b.css"])))=>i.map(i=>d[i]);
(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();/**
* @vue/shared v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ji(e){const r=Object.create(null);for(const t of e.split(","))r[t]=1;return t=>t in r}const Ie={},kt=[],Mr=()=>{},el=()=>!1,yo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Ui=e=>e.startsWith("onUpdate:"),Ue=Object.assign,Wi=(e,r)=>{const t=e.indexOf(r);t>-1&&e.splice(t,1)},ad=Object.prototype.hasOwnProperty,Ae=(e,r)=>ad.call(e,r),ge=Array.isArray,Lt=e=>kn(e)==="[object Map]",rl=e=>kn(e)==="[object Set]",ya=e=>kn(e)==="[object Date]",ve=e=>typeof e=="function",Le=e=>typeof e=="string",yr=e=>typeof e=="symbol",ye=e=>e!==null&&typeof e=="object",tl=e=>(ye(e)||ve(e))&&ve(e.then)&&ve(e.catch),nl=Object.prototype.toString,kn=e=>nl.call(e),sd=e=>kn(e).slice(8,-1),ol=e=>kn(e)==="[object Object]",Po=e=>Le(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,hn=ji(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ao=e=>{const r=Object.create(null);return(t=>r[t]||(r[t]=e(t)))},ld=/-\w/g,xr=Ao(e=>e.replace(ld,r=>r.slice(1).toUpperCase())),cd=/\B([A-Z])/g,At=Ao(e=>e.replace(cd,"-$1").toLowerCase()),wo=Ao(e=>e.charAt(0).toUpperCase()+e.slice(1)),Uo=Ao(e=>e?`on${wo(e)}`:""),it=(e,r)=>!Object.is(e,r),to=(e,...r)=>{for(let t=0;t<e.length;t++)e[t](...r)},il=(e,r,t,n=!1)=>{Object.defineProperty(e,r,{configurable:!0,enumerable:!1,writable:n,value:t})},Vi=e=>{const r=parseFloat(e);return isNaN(r)?e:r},ud=e=>{const r=Le(e)?Number(e):NaN;return isNaN(r)?e:r};let Pa;const Eo=()=>Pa||(Pa=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function yn(e){if(ge(e)){const r={};for(let t=0;t<e.length;t++){const n=e[t],o=Le(n)?hd(n):yn(n);if(o)for(const i in o)r[i]=o[i]}return r}else if(Le(e)||ye(e))return e}const dd=/;(?![^(]*\))/g,fd=/:([^]+)/,pd=/\/\*[^]*?\*\//g;function hd(e){const r={};return e.replace(pd,"").split(dd).forEach(t=>{if(t){const n=t.split(fd);n.length>1&&(r[n[0].trim()]=n[1].trim())}}),r}function Pn(e){let r="";if(Le(e))r=e;else if(ge(e))for(let t=0;t<e.length;t++){const n=Pn(e[t]);n&&(r+=n+" ")}else if(ye(e))for(const t in e)e[t]&&(r+=t+" ");return r.trim()}const md="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",gd=ji(md);function al(e){return!!e||e===""}function vd(e,r){if(e.length!==r.length)return!1;let t=!0;for(let n=0;t&&n<e.length;n++)t=Gi(e[n],r[n]);return t}function Gi(e,r){if(e===r)return!0;let t=ya(e),n=ya(r);if(t||n)return t&&n?e.getTime()===r.getTime():!1;if(t=yr(e),n=yr(r),t||n)return e===r;if(t=ge(e),n=ge(r),t||n)return t&&n?vd(e,r):!1;if(t=ye(e),n=ye(r),t||n){if(!t||!n)return!1;const o=Object.keys(e).length,i=Object.keys(r).length;if(o!==i)return!1;for(const a in e){const s=e.hasOwnProperty(a),l=r.hasOwnProperty(a);if(s&&!l||!s&&l||!Gi(e[a],r[a]))return!1}}return String(e)===String(r)}const sl=e=>!!(e&&e.__v_isRef===!0),Mt=e=>Le(e)?e:e==null?"":ge(e)||ye(e)&&(e.toString===nl||!ve(e.toString))?sl(e)?Mt(e.value):JSON.stringify(e,ll,2):String(e),ll=(e,r)=>sl(r)?ll(e,r.value):Lt(r)?{[`Map(${r.size})`]:[...r.entries()].reduce((t,[n,o],i)=>(t[Wo(n,i)+" =>"]=o,t),{})}:rl(r)?{[`Set(${r.size})`]:[...r.values()].map(t=>Wo(t))}:yr(r)?Wo(r):ye(r)&&!ge(r)&&!ol(r)?String(r):r,Wo=(e,r="")=>{var t;return yr(e)?`Symbol(${(t=e.description)!=null?t:r})`:e};/**
* @vue/reactivity v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let pr;class bd{constructor(r=!1){this.detached=r,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=pr,!r&&pr&&(this.index=(pr.scopes||(pr.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let r,t;if(this.scopes)for(r=0,t=this.scopes.length;r<t;r++)this.scopes[r].pause();for(r=0,t=this.effects.length;r<t;r++)this.effects[r].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let r,t;if(this.scopes)for(r=0,t=this.scopes.length;r<t;r++)this.scopes[r].resume();for(r=0,t=this.effects.length;r<t;r++)this.effects[r].resume()}}run(r){if(this._active){const t=pr;try{return pr=this,r()}finally{pr=t}}}on(){++this._on===1&&(this.prevScope=pr,pr=this)}off(){this._on>0&&--this._on===0&&(pr=this.prevScope,this.prevScope=void 0)}stop(r){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!r){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function Cd(){return pr}let Re;const Vo=new WeakSet;class cl{constructor(r){this.fn=r,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,pr&&pr.active&&pr.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Vo.has(this)&&(Vo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||dl(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Aa(this),fl(this);const r=Re,t=_r;Re=this,_r=!0;try{return this.fn()}finally{pl(this),Re=r,_r=t,this.flags&=-3}}stop(){if(this.flags&1){for(let r=this.deps;r;r=r.nextDep)Ki(r);this.deps=this.depsTail=void 0,Aa(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Vo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){pi(this)&&this.run()}get dirty(){return pi(this)}}let ul=0,mn,gn;function dl(e,r=!1){if(e.flags|=8,r){e.next=gn,gn=e;return}e.next=mn,mn=e}function qi(){ul++}function Yi(){if(--ul>0)return;if(gn){let r=gn;for(gn=void 0;r;){const t=r.next;r.next=void 0,r.flags&=-9,r=t}}let e;for(;mn;){let r=mn;for(mn=void 0;r;){const t=r.next;if(r.next=void 0,r.flags&=-9,r.flags&1)try{r.trigger()}catch(n){e||(e=n)}r=t}}if(e)throw e}function fl(e){for(let r=e.deps;r;r=r.nextDep)r.version=-1,r.prevActiveLink=r.dep.activeLink,r.dep.activeLink=r}function pl(e){let r,t=e.depsTail,n=t;for(;n;){const o=n.prevDep;n.version===-1?(n===t&&(t=o),Ki(n),Sd(n)):r=n,n.dep.activeLink=n.prevActiveLink,n.prevActiveLink=void 0,n=o}e.deps=r,e.depsTail=t}function pi(e){for(let r=e.deps;r;r=r.nextDep)if(r.dep.version!==r.version||r.dep.computed&&(hl(r.dep.computed)||r.dep.version!==r.version))return!0;return!!e._dirty}function hl(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===An)||(e.globalVersion=An,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!pi(e))))return;e.flags|=2;const r=e.dep,t=Re,n=_r;Re=e,_r=!0;try{fl(e);const o=e.fn(e._value);(r.version===0||it(o,e._value))&&(e.flags|=128,e._value=o,r.version++)}catch(o){throw r.version++,o}finally{Re=t,_r=n,pl(e),e.flags&=-3}}function Ki(e,r=!1){const{dep:t,prevSub:n,nextSub:o}=e;if(n&&(n.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=n,e.nextSub=void 0),t.subs===e&&(t.subs=n,!n&&t.computed)){t.computed.flags&=-5;for(let i=t.computed.deps;i;i=i.nextDep)Ki(i,!0)}!r&&!--t.sc&&t.map&&t.map.delete(t.key)}function Sd(e){const{prevDep:r,nextDep:t}=e;r&&(r.nextDep=t,e.prevDep=void 0),t&&(t.prevDep=r,e.nextDep=void 0)}let _r=!0;const ml=[];function Ur(){ml.push(_r),_r=!1}function Wr(){const e=ml.pop();_r=e===void 0?!0:e}function Aa(e){const{cleanup:r}=e;if(e.cleanup=void 0,r){const t=Re;Re=void 0;try{r()}finally{Re=t}}}let An=0;class xd{constructor(r,t){this.sub=r,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ji{constructor(r){this.computed=r,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(r){if(!Re||!_r||Re===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Re)t=this.activeLink=new xd(Re,this),Re.deps?(t.prevDep=Re.depsTail,Re.depsTail.nextDep=t,Re.depsTail=t):Re.deps=Re.depsTail=t,gl(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const n=t.nextDep;n.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=n),t.prevDep=Re.depsTail,t.nextDep=void 0,Re.depsTail.nextDep=t,Re.depsTail=t,Re.deps===t&&(Re.deps=n)}return t}trigger(r){this.version++,An++,this.notify(r)}notify(r){qi();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Yi()}}}function gl(e){if(e.dep.sc++,e.sub.flags&4){const r=e.dep.computed;if(r&&!e.dep.subs){r.flags|=20;for(let n=r.deps;n;n=n.nextDep)gl(n)}const t=e.dep.subs;t!==e&&(e.prevSub=t,t&&(t.nextSub=e)),e.dep.subs=e}}const lo=new WeakMap,Ct=Symbol(""),hi=Symbol(""),wn=Symbol("");function ar(e,r,t){if(_r&&Re){let n=lo.get(e);n||lo.set(e,n=new Map);let o=n.get(t);o||(n.set(t,o=new Ji),o.map=n,o.key=t),o.track()}}function zr(e,r,t,n,o,i){const a=lo.get(e);if(!a){An++;return}const s=l=>{l&&l.trigger()};if(qi(),r==="clear")a.forEach(s);else{const l=ge(e),c=l&&Po(t);if(l&&t==="length"){const u=Number(n);a.forEach((d,m)=>{(m==="length"||m===wn||!yr(m)&&m>=u)&&s(d)})}else switch((t!==void 0||a.has(void 0))&&s(a.get(t)),c&&s(a.get(wn)),r){case"add":l?c&&s(a.get("length")):(s(a.get(Ct)),Lt(e)&&s(a.get(hi)));break;case"delete":l||(s(a.get(Ct)),Lt(e)&&s(a.get(hi)));break;case"set":Lt(e)&&s(a.get(Ct));break}}Yi()}function _d(e,r){const t=lo.get(e);return t&&t.get(r)}function It(e){const r=_e(e);return r===e?r:(ar(r,"iterate",wn),vr(e)?r:r.map(Pr))}function To(e){return ar(e=_e(e),"iterate",wn),e}function et(e,r){return Vr(e)?$t(St(e)?Pr(r):r):Pr(r)}const yd={__proto__:null,[Symbol.iterator](){return Go(this,Symbol.iterator,e=>et(this,e))},concat(...e){return It(this).concat(...e.map(r=>ge(r)?It(r):r))},entries(){return Go(this,"entries",e=>(e[1]=et(this,e[1]),e))},every(e,r){return Fr(this,"every",e,r,void 0,arguments)},filter(e,r){return Fr(this,"filter",e,r,t=>t.map(n=>et(this,n)),arguments)},find(e,r){return Fr(this,"find",e,r,t=>et(this,t),arguments)},findIndex(e,r){return Fr(this,"findIndex",e,r,void 0,arguments)},findLast(e,r){return Fr(this,"findLast",e,r,t=>et(this,t),arguments)},findLastIndex(e,r){return Fr(this,"findLastIndex",e,r,void 0,arguments)},forEach(e,r){return Fr(this,"forEach",e,r,void 0,arguments)},includes(...e){return qo(this,"includes",e)},indexOf(...e){return qo(this,"indexOf",e)},join(e){return It(this).join(e)},lastIndexOf(...e){return qo(this,"lastIndexOf",e)},map(e,r){return Fr(this,"map",e,r,void 0,arguments)},pop(){return on(this,"pop")},push(...e){return on(this,"push",e)},reduce(e,...r){return wa(this,"reduce",e,r)},reduceRight(e,...r){return wa(this,"reduceRight",e,r)},shift(){return on(this,"shift")},some(e,r){return Fr(this,"some",e,r,void 0,arguments)},splice(...e){return on(this,"splice",e)},toReversed(){return It(this).toReversed()},toSorted(e){return It(this).toSorted(e)},toSpliced(...e){return It(this).toSpliced(...e)},unshift(...e){return on(this,"unshift",e)},values(){return Go(this,"values",e=>et(this,e))}};function Go(e,r,t){const n=To(e),o=n[r]();return n!==e&&!vr(e)&&(o._next=o.next,o.next=()=>{const i=o._next();return i.done||(i.value=t(i.value)),i}),o}const Pd=Array.prototype;function Fr(e,r,t,n,o,i){const a=To(e),s=a!==e&&!vr(e),l=a[r];if(l!==Pd[r]){const d=l.apply(e,i);return s?Pr(d):d}let c=t;a!==e&&(s?c=function(d,m){return t.call(this,et(e,d),m,e)}:t.length>2&&(c=function(d,m){return t.call(this,d,m,e)}));const u=l.call(a,c,n);return s&&o?o(u):u}function wa(e,r,t,n){const o=To(e);let i=t;return o!==e&&(vr(e)?t.length>3&&(i=function(a,s,l){return t.call(this,a,s,l,e)}):i=function(a,s,l){return t.call(this,a,et(e,s),l,e)}),o[r](i,...n)}function qo(e,r,t){const n=_e(e);ar(n,"iterate",wn);const o=n[r](...t);return(o===-1||o===!1)&&Io(t[0])?(t[0]=_e(t[0]),n[r](...t)):o}function on(e,r,t=[]){Ur(),qi();const n=_e(e)[r].apply(e,t);return Yi(),Wr(),n}const Ad=ji("__proto__,__v_isRef,__isVue"),vl=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(yr));function wd(e){yr(e)||(e=String(e));const r=_e(this);return ar(r,"has",e),r.hasOwnProperty(e)}class bl{constructor(r=!1,t=!1){this._isReadonly=r,this._isShallow=t}get(r,t,n){if(t==="__v_skip")return r.__v_skip;const o=this._isReadonly,i=this._isShallow;if(t==="__v_isReactive")return!o;if(t==="__v_isReadonly")return o;if(t==="__v_isShallow")return i;if(t==="__v_raw")return n===(o?i?Fd:_l:i?xl:Sl).get(r)||Object.getPrototypeOf(r)===Object.getPrototypeOf(n)?r:void 0;const a=ge(r);if(!o){let l;if(a&&(l=yd[t]))return l;if(t==="hasOwnProperty")return wd}const s=Reflect.get(r,t,Ge(r)?r:n);if((yr(t)?vl.has(t):Ad(t))||(o||ar(r,"get",t),i))return s;if(Ge(s)){const l=a&&Po(t)?s:s.value;return o&&ye(l)?zt(l):l}return ye(s)?o?zt(s):Ln(s):s}}class Cl extends bl{constructor(r=!1){super(!1,r)}set(r,t,n,o){let i=r[t];const a=ge(r)&&Po(t);if(!this._isShallow){const c=Vr(i);if(!vr(n)&&!Vr(n)&&(i=_e(i),n=_e(n)),!a&&Ge(i)&&!Ge(n))return c||(i.value=n),!0}const s=a?Number(t)<r.length:Ae(r,t),l=Reflect.set(r,t,n,Ge(r)?r:o);return r===_e(o)&&(s?it(n,i)&&zr(r,"set",t,n):zr(r,"add",t,n)),l}deleteProperty(r,t){const n=Ae(r,t);r[t];const o=Reflect.deleteProperty(r,t);return o&&n&&zr(r,"delete",t,void 0),o}has(r,t){const n=Reflect.has(r,t);return(!yr(t)||!vl.has(t))&&ar(r,"has",t),n}ownKeys(r){return ar(r,"iterate",ge(r)?"length":Ct),Reflect.ownKeys(r)}}class Ed extends bl{constructor(r=!1){super(!0,r)}set(r,t){return!0}deleteProperty(r,t){return!0}}const Td=new Cl,Id=new Ed,Rd=new Cl(!0);const mi=e=>e,Yn=e=>Reflect.getPrototypeOf(e);function Od(e,r,t){return function(...n){const o=this.__v_raw,i=_e(o),a=Lt(i),s=e==="entries"||e===Symbol.iterator&&a,l=e==="keys"&&a,c=o[e](...n),u=t?mi:r?$t:Pr;return!r&&ar(i,"iterate",l?hi:Ct),Ue(Object.create(c),{next(){const{value:d,done:m}=c.next();return m?{value:d,done:m}:{value:s?[u(d[0]),u(d[1])]:u(d),done:m}}})}}function Kn(e){return function(...r){return e==="delete"?!1:e==="clear"?void 0:this}}function Dd(e,r){const t={get(o){const i=this.__v_raw,a=_e(i),s=_e(o);e||(it(o,s)&&ar(a,"get",o),ar(a,"get",s));const{has:l}=Yn(a),c=r?mi:e?$t:Pr;if(l.call(a,o))return c(i.get(o));if(l.call(a,s))return c(i.get(s));i!==a&&i.get(o)},get size(){const o=this.__v_raw;return!e&&ar(_e(o),"iterate",Ct),o.size},has(o){const i=this.__v_raw,a=_e(i),s=_e(o);return e||(it(o,s)&&ar(a,"has",o),ar(a,"has",s)),o===s?i.has(o):i.has(o)||i.has(s)},forEach(o,i){const a=this,s=a.__v_raw,l=_e(s),c=r?mi:e?$t:Pr;return!e&&ar(l,"iterate",Ct),s.forEach((u,d)=>o.call(i,c(u),c(d),a))}};return Ue(t,e?{add:Kn("add"),set:Kn("set"),delete:Kn("delete"),clear:Kn("clear")}:{add(o){!r&&!vr(o)&&!Vr(o)&&(o=_e(o));const i=_e(this);return Yn(i).has.call(i,o)||(i.add(o),zr(i,"add",o,o)),this},set(o,i){!r&&!vr(i)&&!Vr(i)&&(i=_e(i));const a=_e(this),{has:s,get:l}=Yn(a);let c=s.call(a,o);c||(o=_e(o),c=s.call(a,o));const u=l.call(a,o);return a.set(o,i),c?it(i,u)&&zr(a,"set",o,i):zr(a,"add",o,i),this},delete(o){const i=_e(this),{has:a,get:s}=Yn(i);let l=a.call(i,o);l||(o=_e(o),l=a.call(i,o)),s&&s.call(i,o);const c=i.delete(o);return l&&zr(i,"delete",o,void 0),c},clear(){const o=_e(this),i=o.size!==0,a=o.clear();return i&&zr(o,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{t[o]=Od(o,e,r)}),t}function Qi(e,r){const t=Dd(e,r);return(n,o,i)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?n:Reflect.get(Ae(t,o)&&o in n?t:n,o,i)}const Md={get:Qi(!1,!1)},kd={get:Qi(!1,!0)},Ld={get:Qi(!0,!1)};const Sl=new WeakMap,xl=new WeakMap,_l=new WeakMap,Fd=new WeakMap;function Nd(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Bd(e){return e.__v_skip||!Object.isExtensible(e)?0:Nd(sd(e))}function Ln(e){return Vr(e)?e:Zi(e,!1,Td,Md,Sl)}function yl(e){return Zi(e,!1,Rd,kd,xl)}function zt(e){return Zi(e,!0,Id,Ld,_l)}function Zi(e,r,t,n,o){if(!ye(e)||e.__v_raw&&!(r&&e.__v_isReactive))return e;const i=Bd(e);if(i===0)return e;const a=o.get(e);if(a)return a;const s=new Proxy(e,i===2?n:t);return o.set(e,s),s}function St(e){return Vr(e)?St(e.__v_raw):!!(e&&e.__v_isReactive)}function Vr(e){return!!(e&&e.__v_isReadonly)}function vr(e){return!!(e&&e.__v_isShallow)}function Io(e){return e?!!e.__v_raw:!1}function _e(e){const r=e&&e.__v_raw;return r?_e(r):e}function gi(e){return!Ae(e,"__v_skip")&&Object.isExtensible(e)&&il(e,"__v_skip",!0),e}const Pr=e=>ye(e)?Ln(e):e,$t=e=>ye(e)?zt(e):e;function Ge(e){return e?e.__v_isRef===!0:!1}function De(e){return Al(e,!1)}function Pl(e){return Al(e,!0)}function Al(e,r){return Ge(e)?e:new Hd(e,r)}class Hd{constructor(r,t){this.dep=new Ji,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?r:_e(r),this._value=t?r:Pr(r),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(r){const t=this._rawValue,n=this.__v_isShallow||vr(r)||Vr(r);r=n?r:_e(r),it(r,t)&&(this._rawValue=r,this._value=n?r:Pr(r),this.dep.trigger())}}function Qe(e){return Ge(e)?e.value:e}const zd={get:(e,r,t)=>r==="__v_raw"?e:Qe(Reflect.get(e,r,t)),set:(e,r,t,n)=>{const o=e[r];return Ge(o)&&!Ge(t)?(o.value=t,!0):Reflect.set(e,r,t,n)}};function wl(e){return St(e)?e:new Proxy(e,zd)}class $d{constructor(r,t,n){this._object=r,this._key=t,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._raw=_e(r);let o=!0,i=r;if(!ge(r)||!Po(String(t)))do o=!Io(i)||vr(i);while(o&&(i=i.__v_raw));this._shallow=o}get value(){let r=this._object[this._key];return this._shallow&&(r=Qe(r)),this._value=r===void 0?this._defaultValue:r}set value(r){if(this._shallow&&Ge(this._raw[this._key])){const t=this._object[this._key];if(Ge(t)){t.value=r;return}}this._object[this._key]=r}get dep(){return _d(this._raw,this._key)}}class jd{constructor(r){this._getter=r,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function Fn(e,r,t){return Ge(e)?e:ve(e)?new jd(e):ye(e)&&arguments.length>1?Ud(e,r,t):De(e)}function Ud(e,r,t){return new $d(e,r,t)}class Wd{constructor(r,t,n){this.fn=r,this.setter=t,this._value=void 0,this.dep=new Ji(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=An-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&Re!==this)return dl(this,!0),!0}get value(){const r=this.dep.track();return hl(this),r&&(r.version=this.dep.version),this._value}set value(r){this.setter&&this.setter(r)}}function Vd(e,r,t=!1){let n,o;return ve(e)?n=e:(n=e.get,o=e.set),new Wd(n,o,t)}const Jn={},co=new WeakMap;let ht;function Gd(e,r=!1,t=ht){if(t){let n=co.get(t);n||co.set(t,n=[]),n.push(e)}}function qd(e,r,t=Ie){const{immediate:n,deep:o,once:i,scheduler:a,augmentJob:s,call:l}=t,c=A=>o?A:vr(A)||o===!1||o===0?$r(A,1):$r(A);let u,d,m,p,g=!1,h=!1;if(Ge(e)?(d=()=>e.value,g=vr(e)):St(e)?(d=()=>c(e),g=!0):ge(e)?(h=!0,g=e.some(A=>St(A)||vr(A)),d=()=>e.map(A=>{if(Ge(A))return A.value;if(St(A))return c(A);if(ve(A))return l?l(A,2):A()})):ve(e)?r?d=l?()=>l(e,2):e:d=()=>{if(m){Ur();try{m()}finally{Wr()}}const A=ht;ht=u;try{return l?l(e,3,[p]):e(p)}finally{ht=A}}:d=Mr,r&&o){const A=d,w=o===!0?1/0:o;d=()=>$r(A(),w)}const b=Cd(),v=()=>{u.stop(),b&&b.active&&Wi(b.effects,u)};if(i&&r){const A=r;r=(...w)=>{A(...w),v()}}let S=h?new Array(e.length).fill(Jn):Jn;const y=A=>{if(!(!(u.flags&1)||!u.dirty&&!A))if(r){const w=u.run();if(o||g||(h?w.some((M,N)=>it(M,S[N])):it(w,S))){m&&m();const M=ht;ht=u;try{const N=[w,S===Jn?void 0:h&&S[0]===Jn?[]:S,p];S=w,l?l(r,3,N):r(...N)}finally{ht=M}}}else u.run()};return s&&s(y),u=new cl(d),u.scheduler=a?()=>a(y,!1):y,p=A=>Gd(A,!1,u),m=u.onStop=()=>{const A=co.get(u);if(A){if(l)l(A,4);else for(const w of A)w();co.delete(u)}},r?n?y(!0):S=u.run():a?a(y.bind(null,!0),!0):u.run(),v.pause=u.pause.bind(u),v.resume=u.resume.bind(u),v.stop=v,v}function $r(e,r=1/0,t){if(r<=0||!ye(e)||e.__v_skip||(t=t||new Map,(t.get(e)||0)>=r))return e;if(t.set(e,r),r--,Ge(e))$r(e.value,r,t);else if(ge(e))for(let n=0;n<e.length;n++)$r(e[n],r,t);else if(rl(e)||Lt(e))e.forEach(n=>{$r(n,r,t)});else if(ol(e)){for(const n in e)$r(e[n],r,t);for(const n of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,n)&&$r(e[n],r,t)}return e}/**
* @vue/runtime-core v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Nn(e,r,t,n){try{return n?e(...n):e()}catch(o){Bn(o,r,t)}}function Ar(e,r,t,n){if(ve(e)){const o=Nn(e,r,t,n);return o&&tl(o)&&o.catch(i=>{Bn(i,r,t)}),o}if(ge(e)){const o=[];for(let i=0;i<e.length;i++)o.push(Ar(e[i],r,t,n));return o}}function Bn(e,r,t,n=!0){const o=r?r.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:a}=r&&r.appContext.config||Ie;if(r){let s=r.parent;const l=r.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;s;){const u=s.ec;if(u){for(let d=0;d<u.length;d++)if(u[d](e,l,c)===!1)return}s=s.parent}if(i){Ur(),Nn(i,null,10,[e,l,c]),Wr();return}}Yd(e,t,o,n,a)}function Yd(e,r,t,n=!0,o=!1){if(o)throw e;console.error(e)}const dr=[];let Rr=-1;const Ft=[];let rt=null,Rt=0;const El=Promise.resolve();let uo=null;function Xi(e){const r=uo||El;return e?r.then(this?e.bind(this):e):r}function Kd(e){let r=Rr+1,t=dr.length;for(;r<t;){const n=r+t>>>1,o=dr[n],i=En(o);i<e||i===e&&o.flags&2?r=n+1:t=n}return r}function ea(e){if(!(e.flags&1)){const r=En(e),t=dr[dr.length-1];!t||!(e.flags&2)&&r>=En(t)?dr.push(e):dr.splice(Kd(r),0,e),e.flags|=1,Tl()}}function Tl(){uo||(uo=El.then(Rl))}function Jd(e){ge(e)?Ft.push(...e):rt&&e.id===-1?rt.splice(Rt+1,0,e):e.flags&1||(Ft.push(e),e.flags|=1),Tl()}function Ea(e,r,t=Rr+1){for(;t<dr.length;t++){const n=dr[t];if(n&&n.flags&2){if(e&&n.id!==e.uid)continue;dr.splice(t,1),t--,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Il(e){if(Ft.length){const r=[...new Set(Ft)].sort((t,n)=>En(t)-En(n));if(Ft.length=0,rt){rt.push(...r);return}for(rt=r,Rt=0;Rt<rt.length;Rt++){const t=rt[Rt];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}rt=null,Rt=0}}const En=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Rl(e){try{for(Rr=0;Rr<dr.length;Rr++){const r=dr[Rr];r&&!(r.flags&8)&&(r.flags&4&&(r.flags&=-2),Nn(r,r.i,r.i?15:14),r.flags&4||(r.flags&=-2))}}finally{for(;Rr<dr.length;Rr++){const r=dr[Rr];r&&(r.flags&=-2)}Rr=-1,dr.length=0,Il(),uo=null,(dr.length||Ft.length)&&Rl()}}let tr=null,Ol=null;function fo(e){const r=tr;return tr=e,Ol=e&&e.type.__scopeId||null,r}function Nt(e,r=tr,t){if(!r||e._n)return e;const n=(...o)=>{n._d&&mo(-1);const i=fo(r);let a;try{a=e(...o)}finally{fo(i),n._d&&mo(1)}return a};return n._n=!0,n._c=!0,n._d=!0,n}function Dl(e,r){if(tr===null)return e;const t=ko(tr),n=e.dirs||(e.dirs=[]);for(let o=0;o<r.length;o++){let[i,a,s,l=Ie]=r[o];i&&(ve(i)&&(i={mounted:i,updated:i}),i.deep&&$r(a),n.push({dir:i,instance:t,value:a,oldValue:void 0,arg:s,modifiers:l}))}return e}function dt(e,r,t,n){const o=e.dirs,i=r&&r.dirs;for(let a=0;a<o.length;a++){const s=o[a];i&&(s.oldValue=i[a].value);let l=s.dir[n];l&&(Ur(),Ar(l,t,8,[e.el,s,e,r]),Wr())}}function at(e,r){if(rr){let t=rr.provides;const n=rr.parent&&rr.parent.provides;n===t&&(t=rr.provides=Object.create(n)),t[e]=r}}function qe(e,r,t=!1){const n=ua();if(n||Ht){let o=Ht?Ht._context.provides:n?n.parent==null||n.ce?n.vnode.appContext&&n.vnode.appContext.provides:n.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return t&&ve(r)?r.call(n&&n.proxy):r}}const Qd=Symbol.for("v-scx"),Zd=()=>qe(Qd);function ra(e,r){return ta(e,null,r)}function xt(e,r,t){return ta(e,r,t)}function ta(e,r,t=Ie){const{immediate:n,deep:o,flush:i,once:a}=t,s=Ue({},t),l=r&&n||!r&&i!=="post";let c;if(Wt){if(i==="sync"){const p=Zd();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=Mr,p.resume=Mr,p.pause=Mr,p}}const u=rr;s.call=(p,g,h)=>Ar(p,u,g,h);let d=!1;i==="post"?s.scheduler=p=>{ir(p,u&&u.suspense)}:i!=="sync"&&(d=!0,s.scheduler=(p,g)=>{g?p():ea(p)}),s.augmentJob=p=>{r&&(p.flags|=4),d&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const m=qd(e,r,s);return Wt&&(c?c.push(m):l&&m()),m}function Xd(e,r,t){const n=this.proxy,o=Le(e)?e.includes(".")?Ml(n,e):()=>n[e]:e.bind(n,n);let i;ve(r)?i=r:(i=r.handler,t=r);const a=zn(this),s=ta(o,i.bind(n),t);return a(),s}function Ml(e,r){const t=r.split(".");return()=>{let n=e;for(let o=0;o<t.length&&n;o++)n=n[t[o]];return n}}const kl=Symbol("_vte"),Ll=e=>e.__isTeleport,vn=e=>e&&(e.disabled||e.disabled===""),Ta=e=>e&&(e.defer||e.defer===""),Ia=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Ra=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,vi=(e,r)=>{const t=e&&e.to;return Le(t)?r?r(t):null:t},Fl={name:"Teleport",__isTeleport:!0,process(e,r,t,n,o,i,a,s,l,c){const{mc:u,pc:d,pbc:m,o:{insert:p,querySelector:g,createText:h,createComment:b}}=c,v=vn(r.props);let{shapeFlag:S,children:y,dynamicChildren:A}=r;if(e==null){const w=r.el=h(""),M=r.anchor=h("");p(w,t,n),p(M,t,n);const N=(D,U)=>{S&16&&u(y,D,U,o,i,a,s,l)},$=()=>{const D=r.target=vi(r.props,g),U=bi(D,r,h,p);D&&(a!=="svg"&&Ia(D)?a="svg":a!=="mathml"&&Ra(D)&&(a="mathml"),o&&o.isCE&&(o.ce._teleportTargets||(o.ce._teleportTargets=new Set)).add(D),v||(N(D,U),no(r,!1)))};v&&(N(t,M),no(r,!0)),Ta(r.props)?(r.el.__isMounted=!1,ir(()=>{$(),delete r.el.__isMounted},i)):$()}else{if(Ta(r.props)&&e.el.__isMounted===!1){ir(()=>{Fl.process(e,r,t,n,o,i,a,s,l,c)},i);return}r.el=e.el,r.targetStart=e.targetStart;const w=r.anchor=e.anchor,M=r.target=e.target,N=r.targetAnchor=e.targetAnchor,$=vn(e.props),D=$?t:M,U=$?w:N;if(a==="svg"||Ia(M)?a="svg":(a==="mathml"||Ra(M))&&(a="mathml"),A?(m(e.dynamicChildren,A,D,o,i,a,s),la(e,r,!0)):l||d(e,r,D,U,o,i,a,s,!1),v)$?r.props&&e.props&&r.props.to!==e.props.to&&(r.props.to=e.props.to):Qn(r,t,w,c,1);else if((r.props&&r.props.to)!==(e.props&&e.props.to)){const Z=r.target=vi(r.props,g);Z&&Qn(r,Z,null,c,0)}else $&&Qn(r,M,N,c,1);no(r,v)}},remove(e,r,t,{um:n,o:{remove:o}},i){const{shapeFlag:a,children:s,anchor:l,targetStart:c,targetAnchor:u,target:d,props:m}=e;if(d&&(o(c),o(u)),i&&o(l),a&16){const p=i||!vn(m);for(let g=0;g<s.length;g++){const h=s[g];n(h,r,t,p,!!h.dynamicChildren)}}},move:Qn,hydrate:ef};function Qn(e,r,t,{o:{insert:n},m:o},i=2){i===0&&n(e.targetAnchor,r,t);const{el:a,anchor:s,shapeFlag:l,children:c,props:u}=e,d=i===2;if(d&&n(a,r,t),(!d||vn(u))&&l&16)for(let m=0;m<c.length;m++)o(c[m],r,t,2);d&&n(s,r,t)}function ef(e,r,t,n,o,i,{o:{nextSibling:a,parentNode:s,querySelector:l,insert:c,createText:u}},d){function m(b,v){let S=v;for(;S;){if(S&&S.nodeType===8){if(S.data==="teleport start anchor")r.targetStart=S;else if(S.data==="teleport anchor"){r.targetAnchor=S,b._lpa=r.targetAnchor&&a(r.targetAnchor);break}}S=a(S)}}function p(b,v){v.anchor=d(a(b),v,s(b),t,n,o,i)}const g=r.target=vi(r.props,l),h=vn(r.props);if(g){const b=g._lpa||g.firstChild;r.shapeFlag&16&&(h?(p(e,r),m(g,b),r.targetAnchor||bi(g,r,u,c,s(e)===g?e:null)):(r.anchor=a(e),m(g,b),r.targetAnchor||bi(g,r,u,c),d(b&&a(b),r,g,t,n,o,i))),no(r,h)}else h&&r.shapeFlag&16&&(p(e,r),r.targetStart=e,r.targetAnchor=a(e));return r.anchor&&a(r.anchor)}const rf=Fl;function no(e,r){const t=e.ctx;if(t&&t.ut){let n,o;for(r?(n=e.el,o=e.anchor):(n=e.targetStart,o=e.targetAnchor);n&&n!==o;)n.nodeType===1&&n.setAttribute("data-v-owner",t.uid),n=n.nextSibling;t.ut()}}function bi(e,r,t,n,o=null){const i=r.targetStart=t(""),a=r.targetAnchor=t("");return i[kl]=a,e&&(n(i,e,o),n(a,e,o)),a}const Or=Symbol("_leaveCb"),an=Symbol("_enterCb");function Nl(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Kt(()=>{e.isMounted=!0}),ia(()=>{e.isUnmounting=!0}),e}const Cr=[Function,Array],Bl={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Cr,onEnter:Cr,onAfterEnter:Cr,onEnterCancelled:Cr,onBeforeLeave:Cr,onLeave:Cr,onAfterLeave:Cr,onLeaveCancelled:Cr,onBeforeAppear:Cr,onAppear:Cr,onAfterAppear:Cr,onAppearCancelled:Cr},Hl=e=>{const r=e.subTree;return r.component?Hl(r.component):r},tf={name:"BaseTransition",props:Bl,setup(e,{slots:r}){const t=ua(),n=Nl();return()=>{const o=r.default&&na(r.default(),!0);if(!o||!o.length)return;const i=zl(o),a=_e(e),{mode:s}=a;if(n.isLeaving)return Yo(i);const l=Oa(i);if(!l)return Yo(i);let c=Tn(l,a,n,t,d=>c=d);l.type!==er&&yt(l,c);let u=t.subTree&&Oa(t.subTree);if(u&&u.type!==er&&!mt(u,l)&&Hl(t).type!==er){let d=Tn(u,a,n,t);if(yt(u,d),s==="out-in"&&l.type!==er)return n.isLeaving=!0,d.afterLeave=()=>{n.isLeaving=!1,t.job.flags&8||t.update(),delete d.afterLeave,u=void 0},Yo(i);s==="in-out"&&l.type!==er?d.delayLeave=(m,p,g)=>{const h=$l(n,u);h[String(u.key)]=u,m[Or]=()=>{p(),m[Or]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return i}}};function zl(e){let r=e[0];if(e.length>1){for(const t of e)if(t.type!==er){r=t;break}}return r}const nf=tf;function $l(e,r){const{leavingVNodes:t}=e;let n=t.get(r.type);return n||(n=Object.create(null),t.set(r.type,n)),n}function Tn(e,r,t,n,o){const{appear:i,mode:a,persisted:s=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:d,onBeforeLeave:m,onLeave:p,onAfterLeave:g,onLeaveCancelled:h,onBeforeAppear:b,onAppear:v,onAfterAppear:S,onAppearCancelled:y}=r,A=String(e.key),w=$l(t,e),M=(D,U)=>{D&&Ar(D,n,9,U)},N=(D,U)=>{const Z=U[1];M(D,U),ge(D)?D.every(P=>P.length<=1)&&Z():D.length<=1&&Z()},$={mode:a,persisted:s,beforeEnter(D){let U=l;if(!t.isMounted)if(i)U=b||l;else return;D[Or]&&D[Or](!0);const Z=w[A];Z&&mt(e,Z)&&Z.el[Or]&&Z.el[Or](),M(U,[D])},enter(D){let U=c,Z=u,P=d;if(!t.isMounted)if(i)U=v||c,Z=S||u,P=y||d;else return;let B=!1;D[an]=W=>{B||(B=!0,W?M(P,[D]):M(Z,[D]),$.delayedLeave&&$.delayedLeave(),D[an]=void 0)};const C=D[an].bind(null,!1);U?N(U,[D,C]):C()},leave(D,U){const Z=String(e.key);if(D[an]&&D[an](!0),t.isUnmounting)return U();M(m,[D]);let P=!1;D[Or]=C=>{P||(P=!0,U(),C?M(h,[D]):M(g,[D]),D[Or]=void 0,w[Z]===e&&delete w[Z])};const B=D[Or].bind(null,!1);w[Z]=e,p?N(p,[D,B]):B()},clone(D){const U=Tn(D,r,t,n,o);return o&&o(U),U}};return $}function Yo(e){if(Hn(e))return e=st(e),e.children=null,e}function Oa(e){if(!Hn(e))return Ll(e.type)&&e.children?zl(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:r,children:t}=e;if(t){if(r&16)return t[0];if(r&32&&ve(t.default))return t.default()}}function yt(e,r){e.shapeFlag&6&&e.component?(e.transition=r,yt(e.component.subTree,r)):e.shapeFlag&128?(e.ssContent.transition=r.clone(e.ssContent),e.ssFallback.transition=r.clone(e.ssFallback)):e.transition=r}function na(e,r=!1,t){let n=[],o=0;for(let i=0;i<e.length;i++){let a=e[i];const s=t==null?a.key:String(t)+String(a.key!=null?a.key:i);a.type===Ve?(a.patchFlag&128&&o++,n=n.concat(na(a.children,r,s))):(r||a.type!==er)&&n.push(s!=null?st(a,{key:s}):a)}if(o>1)for(let i=0;i<n.length;i++)n[i].patchFlag=-2;return n}function Ye(e,r){return ve(e)?Ue({name:e.name},r,{setup:e}):e}function oa(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Da(e,r){let t;return!!((t=Object.getOwnPropertyDescriptor(e,r))&&!t.configurable)}const po=new WeakMap;function bn(e,r,t,n,o=!1){if(ge(e)){e.forEach((h,b)=>bn(h,r&&(ge(r)?r[b]:r),t,n,o));return}if(Bt(n)&&!o){n.shapeFlag&512&&n.type.__asyncResolved&&n.component.subTree.component&&bn(e,r,t,n.component.subTree);return}const i=n.shapeFlag&4?ko(n.component):n.el,a=o?null:i,{i:s,r:l}=e,c=r&&r.r,u=s.refs===Ie?s.refs={}:s.refs,d=s.setupState,m=_e(d),p=d===Ie?el:h=>Da(u,h)?!1:Ae(m,h),g=(h,b)=>!(b&&Da(u,b));if(c!=null&&c!==l){if(Ma(r),Le(c))u[c]=null,p(c)&&(d[c]=null);else if(Ge(c)){const h=r;g(c,h.k)&&(c.value=null),h.k&&(u[h.k]=null)}}if(ve(l))Nn(l,s,12,[a,u]);else{const h=Le(l),b=Ge(l);if(h||b){const v=()=>{if(e.f){const S=h?p(l)?d[l]:u[l]:g()||!e.k?l.value:u[e.k];if(o)ge(S)&&Wi(S,i);else if(ge(S))S.includes(i)||S.push(i);else if(h)u[l]=[i],p(l)&&(d[l]=u[l]);else{const y=[i];g(l,e.k)&&(l.value=y),e.k&&(u[e.k]=y)}}else h?(u[l]=a,p(l)&&(d[l]=a)):b&&(g(l,e.k)&&(l.value=a),e.k&&(u[e.k]=a))};if(a){const S=()=>{v(),po.delete(e)};S.id=-1,po.set(e,S),ir(S,t)}else Ma(e),v()}}}function Ma(e){const r=po.get(e);r&&(r.flags|=8,po.delete(e))}const ka=e=>e.nodeType===8;Eo().requestIdleCallback;Eo().cancelIdleCallback;function of(e,r){if(ka(e)&&e.data==="["){let t=1,n=e.nextSibling;for(;n;){if(n.nodeType===1){if(r(n)===!1)break}else if(ka(n))if(n.data==="]"){if(--t===0)break}else n.data==="["&&t++;n=n.nextSibling}}else r(e)}const Bt=e=>!!e.type.__asyncLoader;function Be(e){ve(e)&&(e={loader:e});const{loader:r,loadingComponent:t,errorComponent:n,delay:o=200,hydrate:i,timeout:a,suspensible:s=!0,onError:l}=e;let c=null,u,d=0;const m=()=>(d++,c=null,p()),p=()=>{let g;return c||(g=c=r().catch(h=>{if(h=h instanceof Error?h:new Error(String(h)),l)return new Promise((b,v)=>{l(h,()=>b(m()),()=>v(h),d+1)});throw h}).then(h=>g!==c&&c?c:(h&&(h.__esModule||h[Symbol.toStringTag]==="Module")&&(h=h.default),u=h,h)))};return Ye({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(g,h,b){let v=!1;(h.bu||(h.bu=[])).push(()=>v=!0);const S=()=>{v||b()},y=i?()=>{const A=i(S,w=>of(g,w));A&&(h.bum||(h.bum=[])).push(A)}:S;u?y():p().then(()=>!h.isUnmounted&&y())},get __asyncResolved(){return u},setup(){const g=rr;if(oa(g),u)return()=>Zn(u,g);const h=y=>{c=null,Bn(y,g,13,!n)};if(s&&g.suspense||Wt)return p().then(y=>()=>Zn(y,g)).catch(y=>(h(y),()=>n?ke(n,{error:y}):null));const b=De(!1),v=De(),S=De(!!o);return o&&setTimeout(()=>{S.value=!1},o),a!=null&&setTimeout(()=>{if(!b.value&&!v.value){const y=new Error(`Async component timed out after ${a}ms.`);h(y),v.value=y}},a),p().then(()=>{b.value=!0,g.parent&&Hn(g.parent.vnode)&&g.parent.update()}).catch(y=>{h(y),v.value=y}),()=>{if(b.value&&u)return Zn(u,g);if(v.value&&n)return ke(n,{error:v.value});if(t&&!S.value)return Zn(t,g)}}})}function Zn(e,r){const{ref:t,props:n,children:o,ce:i}=r.vnode,a=ke(e,n,o);return a.ref=t,a.ce=i,delete r.vnode.ce,a}const Hn=e=>e.type.__isKeepAlive;function af(e,r){jl(e,"a",r)}function sf(e,r){jl(e,"da",r)}function jl(e,r,t=rr){const n=e.__wdc||(e.__wdc=()=>{let o=t;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(Ro(r,n,t),t){let o=t.parent;for(;o&&o.parent;)Hn(o.parent.vnode)&&lf(n,r,t,o),o=o.parent}}function lf(e,r,t,n){const o=Ro(r,e,n,!0);Wl(()=>{Wi(n[r],o)},t)}function Ro(e,r,t=rr,n=!1){if(t){const o=t[e]||(t[e]=[]),i=r.__weh||(r.__weh=(...a)=>{Ur();const s=zn(t),l=Ar(r,t,e,a);return s(),Wr(),l});return n?o.unshift(i):o.push(i),i}}const qr=e=>(r,t=rr)=>{(!Wt||e==="sp")&&Ro(e,(...n)=>r(...n),t)},Oo=qr("bm"),Kt=qr("m"),cf=qr("bu"),Ul=qr("u"),ia=qr("bum"),Wl=qr("um"),uf=qr("sp"),df=qr("rtg"),ff=qr("rtc");function pf(e,r=rr){Ro("ec",e,r)}const Vl="components";function hf(e,r){return ql(Vl,e,!0,r)||e}const Gl=Symbol.for("v-ndc");function mf(e){return Le(e)?ql(Vl,e,!1)||e:e||Gl}function ql(e,r,t=!0,n=!1){const o=tr||rr;if(o){const i=o.type;{const s=ep(i,!1);if(s&&(s===r||s===xr(r)||s===wo(xr(r))))return i}const a=La(o[e]||i[e],r)||La(o.appContext[e],r);return!a&&n?i:a}}function La(e,r){return e&&(e[r]||e[xr(r)]||e[wo(xr(r))])}function Ko(e,r,t,n){let o;const i=t,a=ge(e);if(a||Le(e)){const s=a&&St(e);let l=!1,c=!1;s&&(l=!vr(e),c=Vr(e),e=To(e)),o=new Array(e.length);for(let u=0,d=e.length;u<d;u++)o[u]=r(l?c?$t(Pr(e[u])):Pr(e[u]):e[u],u,void 0,i)}else if(typeof e=="number"){o=new Array(e);for(let s=0;s<e;s++)o[s]=r(s+1,s,void 0,i)}else if(ye(e))if(e[Symbol.iterator])o=Array.from(e,(s,l)=>r(s,l,void 0,i));else{const s=Object.keys(e);o=new Array(s.length);for(let l=0,c=s.length;l<c;l++){const u=s[l];o[l]=r(e[u],u,l,i)}}else o=[];return o}function Hx(e,r,t={},n,o){if(tr.ce||tr.parent&&Bt(tr.parent)&&tr.parent.ce){const c=Object.keys(t).length>0;return Ke(),jt(Ve,null,[ke("slot",t,n)],c?-2:64)}let i=e[r];i&&i._c&&(i._d=!1),Ke();const a=i&&Yl(i(t)),s=t.key||a&&a.key,l=jt(Ve,{key:(s&&!yr(s)?s:`_${r}`)+(!a&&n?"_fb":"")},a||[],a&&e._===1?64:-2);return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),i&&i._c&&(i._d=!0),l}function Yl(e){return e.some(r=>Ut(r)?!(r.type===er||r.type===Ve&&!Yl(r.children)):!0)?e:null}const Ci=e=>e?pc(e)?ko(e):Ci(e.parent):null,Cn=Ue(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Ci(e.parent),$root:e=>Ci(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Jl(e),$forceUpdate:e=>e.f||(e.f=()=>{ea(e.update)}),$nextTick:e=>e.n||(e.n=Xi.bind(e.proxy)),$watch:e=>Xd.bind(e)}),Jo=(e,r)=>e!==Ie&&!e.__isScriptSetup&&Ae(e,r),gf={get({_:e},r){if(r==="__v_skip")return!0;const{ctx:t,setupState:n,data:o,props:i,accessCache:a,type:s,appContext:l}=e;if(r[0]!=="$"){const m=a[r];if(m!==void 0)switch(m){case 1:return n[r];case 2:return o[r];case 4:return t[r];case 3:return i[r]}else{if(Jo(n,r))return a[r]=1,n[r];if(o!==Ie&&Ae(o,r))return a[r]=2,o[r];if(Ae(i,r))return a[r]=3,i[r];if(t!==Ie&&Ae(t,r))return a[r]=4,t[r];Si&&(a[r]=0)}}const c=Cn[r];let u,d;if(c)return r==="$attrs"&&ar(e.attrs,"get",""),c(e);if((u=s.__cssModules)&&(u=u[r]))return u;if(t!==Ie&&Ae(t,r))return a[r]=4,t[r];if(d=l.config.globalProperties,Ae(d,r))return d[r]},set({_:e},r,t){const{data:n,setupState:o,ctx:i}=e;return Jo(o,r)?(o[r]=t,!0):n!==Ie&&Ae(n,r)?(n[r]=t,!0):Ae(e.props,r)||r[0]==="$"&&r.slice(1)in e?!1:(i[r]=t,!0)},has({_:{data:e,setupState:r,accessCache:t,ctx:n,appContext:o,props:i,type:a}},s){let l;return!!(t[s]||e!==Ie&&s[0]!=="$"&&Ae(e,s)||Jo(r,s)||Ae(i,s)||Ae(n,s)||Ae(Cn,s)||Ae(o.config.globalProperties,s)||(l=a.__cssModules)&&l[s])},defineProperty(e,r,t){return t.get!=null?e._.accessCache[r]=0:Ae(t,"value")&&this.set(e,r,t.value,null),Reflect.defineProperty(e,r,t)}};function Fa(e){return ge(e)?e.reduce((r,t)=>(r[t]=null,r),{}):e}let Si=!0;function vf(e){const r=Jl(e),t=e.proxy,n=e.ctx;Si=!1,r.beforeCreate&&Na(r.beforeCreate,e,"bc");const{data:o,computed:i,methods:a,watch:s,provide:l,inject:c,created:u,beforeMount:d,mounted:m,beforeUpdate:p,updated:g,activated:h,deactivated:b,beforeDestroy:v,beforeUnmount:S,destroyed:y,unmounted:A,render:w,renderTracked:M,renderTriggered:N,errorCaptured:$,serverPrefetch:D,expose:U,inheritAttrs:Z,components:P,directives:B,filters:C}=r;if(c&&bf(c,n,null),a)for(const q in a){const ne=a[q];ve(ne)&&(n[q]=ne.bind(t))}if(o){const q=o.call(t,t);ye(q)&&(e.data=Ln(q))}if(Si=!0,i)for(const q in i){const ne=i[q],J=ve(ne)?ne.bind(t,t):ve(ne.get)?ne.get.bind(t,t):Mr,de=!ve(ne)&&ve(ne.set)?ne.set.bind(t):Mr,j=Ce({get:J,set:de});Object.defineProperty(n,q,{enumerable:!0,configurable:!0,get:()=>j.value,set:H=>j.value=H})}if(s)for(const q in s)Kl(s[q],n,t,q);if(l){const q=ve(l)?l.call(t):l;Reflect.ownKeys(q).forEach(ne=>{at(ne,q[ne])})}u&&Na(u,e,"c");function ae(q,ne){ge(ne)?ne.forEach(J=>q(J.bind(t))):ne&&q(ne.bind(t))}if(ae(Oo,d),ae(Kt,m),ae(cf,p),ae(Ul,g),ae(af,h),ae(sf,b),ae(pf,$),ae(ff,M),ae(df,N),ae(ia,S),ae(Wl,A),ae(uf,D),ge(U))if(U.length){const q=e.exposed||(e.exposed={});U.forEach(ne=>{Object.defineProperty(q,ne,{get:()=>t[ne],set:J=>t[ne]=J,enumerable:!0})})}else e.exposed||(e.exposed={});w&&e.render===Mr&&(e.render=w),Z!=null&&(e.inheritAttrs=Z),P&&(e.components=P),B&&(e.directives=B),D&&oa(e)}function bf(e,r,t=Mr){ge(e)&&(e=xi(e));for(const n in e){const o=e[n];let i;ye(o)?"default"in o?i=qe(o.from||n,o.default,!0):i=qe(o.from||n):i=qe(o),Ge(i)?Object.defineProperty(r,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:a=>i.value=a}):r[n]=i}}function Na(e,r,t){Ar(ge(e)?e.map(n=>n.bind(r.proxy)):e.bind(r.proxy),r,t)}function Kl(e,r,t,n){let o=n.includes(".")?Ml(t,n):()=>t[n];if(Le(e)){const i=r[e];ve(i)&&xt(o,i)}else if(ve(e))xt(o,e.bind(t));else if(ye(e))if(ge(e))e.forEach(i=>Kl(i,r,t,n));else{const i=ve(e.handler)?e.handler.bind(t):r[e.handler];ve(i)&&xt(o,i,e)}}function Jl(e){const r=e.type,{mixins:t,extends:n}=r,{mixins:o,optionsCache:i,config:{optionMergeStrategies:a}}=e.appContext,s=i.get(r);let l;return s?l=s:!o.length&&!t&&!n?l=r:(l={},o.length&&o.forEach(c=>ho(l,c,a,!0)),ho(l,r,a)),ye(r)&&i.set(r,l),l}function ho(e,r,t,n=!1){const{mixins:o,extends:i}=r;i&&ho(e,i,t,!0),o&&o.forEach(a=>ho(e,a,t,!0));for(const a in r)if(!(n&&a==="expose")){const s=Cf[a]||t&&t[a];e[a]=s?s(e[a],r[a]):r[a]}return e}const Cf={data:Ba,props:Ha,emits:Ha,methods:dn,computed:dn,beforeCreate:cr,created:cr,beforeMount:cr,mounted:cr,beforeUpdate:cr,updated:cr,beforeDestroy:cr,beforeUnmount:cr,destroyed:cr,unmounted:cr,activated:cr,deactivated:cr,errorCaptured:cr,serverPrefetch:cr,components:dn,directives:dn,watch:xf,provide:Ba,inject:Sf};function Ba(e,r){return r?e?function(){return Ue(ve(e)?e.call(this,this):e,ve(r)?r.call(this,this):r)}:r:e}function Sf(e,r){return dn(xi(e),xi(r))}function xi(e){if(ge(e)){const r={};for(let t=0;t<e.length;t++)r[e[t]]=e[t];return r}return e}function cr(e,r){return e?[...new Set([].concat(e,r))]:r}function dn(e,r){return e?Ue(Object.create(null),e,r):r}function Ha(e,r){return e?ge(e)&&ge(r)?[...new Set([...e,...r])]:Ue(Object.create(null),Fa(e),Fa(r??{})):r}function xf(e,r){if(!e)return r;if(!r)return e;const t=Ue(Object.create(null),e);for(const n in r)t[n]=cr(e[n],r[n]);return t}function Ql(){return{app:null,config:{isNativeTag:el,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let _f=0;function yf(e,r){return function(n,o=null){ve(n)||(n=Ue({},n)),o!=null&&!ye(o)&&(o=null);const i=Ql(),a=new WeakSet,s=[];let l=!1;const c=i.app={_uid:_f++,_component:n,_props:o,_container:null,_context:i,_instance:null,version:tp,get config(){return i.config},set config(u){},use(u,...d){return a.has(u)||(u&&ve(u.install)?(a.add(u),u.install(c,...d)):ve(u)&&(a.add(u),u(c,...d))),c},mixin(u){return i.mixins.includes(u)||i.mixins.push(u),c},component(u,d){return d?(i.components[u]=d,c):i.components[u]},directive(u,d){return d?(i.directives[u]=d,c):i.directives[u]},mount(u,d,m){if(!l){const p=c._ceVNode||ke(n,o);return p.appContext=i,m===!0?m="svg":m===!1&&(m=void 0),e(p,u,m),l=!0,c._container=u,u.__vue_app__=c,ko(p.component)}},onUnmount(u){s.push(u)},unmount(){l&&(Ar(s,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(u,d){return i.provides[u]=d,c},runWithContext(u){const d=Ht;Ht=c;try{return u()}finally{Ht=d}}};return c}}let Ht=null;const Pf=(e,r)=>r==="modelValue"||r==="model-value"?e.modelModifiers:e[`${r}Modifiers`]||e[`${xr(r)}Modifiers`]||e[`${At(r)}Modifiers`];function Af(e,r,...t){if(e.isUnmounted)return;const n=e.vnode.props||Ie;let o=t;const i=r.startsWith("update:"),a=i&&Pf(n,r.slice(7));a&&(a.trim&&(o=t.map(u=>Le(u)?u.trim():u)),a.number&&(o=t.map(Vi)));let s,l=n[s=Uo(r)]||n[s=Uo(xr(r))];!l&&i&&(l=n[s=Uo(At(r))]),l&&Ar(l,e,6,o);const c=n[s+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,Ar(c,e,6,o)}}const wf=new WeakMap;function Zl(e,r,t=!1){const n=t?wf:r.emitsCache,o=n.get(e);if(o!==void 0)return o;const i=e.emits;let a={},s=!1;if(!ve(e)){const l=c=>{const u=Zl(c,r,!0);u&&(s=!0,Ue(a,u))};!t&&r.mixins.length&&r.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!i&&!s?(ye(e)&&n.set(e,null),null):(ge(i)?i.forEach(l=>a[l]=null):Ue(a,i),ye(e)&&n.set(e,a),a)}function Do(e,r){return!e||!yo(r)?!1:(r=r.slice(2).replace(/Once$/,""),Ae(e,r[0].toLowerCase()+r.slice(1))||Ae(e,At(r))||Ae(e,r))}function za(e){const{type:r,vnode:t,proxy:n,withProxy:o,propsOptions:[i],slots:a,attrs:s,emit:l,render:c,renderCache:u,props:d,data:m,setupState:p,ctx:g,inheritAttrs:h}=e,b=fo(e);let v,S;try{if(t.shapeFlag&4){const A=o||n,w=A;v=Dr(c.call(w,A,u,d,p,m,g)),S=s}else{const A=r;v=Dr(A.length>1?A(d,{attrs:s,slots:a,emit:l}):A(d,null)),S=r.props?s:Ef(s)}}catch(A){Sn.length=0,Bn(A,e,1),v=ke(er)}let y=v;if(S&&h!==!1){const A=Object.keys(S),{shapeFlag:w}=y;A.length&&w&7&&(i&&A.some(Ui)&&(S=Tf(S,i)),y=st(y,S,!1,!0))}return t.dirs&&(y=st(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(t.dirs):t.dirs),t.transition&&yt(y,t.transition),v=y,fo(b),v}const Ef=e=>{let r;for(const t in e)(t==="class"||t==="style"||yo(t))&&((r||(r={}))[t]=e[t]);return r},Tf=(e,r)=>{const t={};for(const n in e)(!Ui(n)||!(n.slice(9)in r))&&(t[n]=e[n]);return t};function If(e,r,t){const{props:n,children:o,component:i}=e,{props:a,children:s,patchFlag:l}=r,c=i.emitsOptions;if(r.dirs||r.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return n?$a(n,a,c):!!a;if(l&8){const u=r.dynamicProps;for(let d=0;d<u.length;d++){const m=u[d];if(Xl(a,n,m)&&!Do(c,m))return!0}}}else return(o||s)&&(!s||!s.$stable)?!0:n===a?!1:n?a?$a(n,a,c):!0:!!a;return!1}function $a(e,r,t){const n=Object.keys(r);if(n.length!==Object.keys(e).length)return!0;for(let o=0;o<n.length;o++){const i=n[o];if(Xl(r,e,i)&&!Do(t,i))return!0}return!1}function Xl(e,r,t){const n=e[t],o=r[t];return t==="style"&&ye(n)&&ye(o)?!Gi(n,o):n!==o}function Rf({vnode:e,parent:r},t){for(;r;){const n=r.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.el=e.el),n===e)(e=r.vnode).el=t,r=r.parent;else break}}const ec={},rc=()=>Object.create(ec),tc=e=>Object.getPrototypeOf(e)===ec;function Of(e,r,t,n=!1){const o={},i=rc();e.propsDefaults=Object.create(null),nc(e,r,o,i);for(const a in e.propsOptions[0])a in o||(o[a]=void 0);t?e.props=n?o:yl(o):e.type.props?e.props=o:e.props=i,e.attrs=i}function Df(e,r,t,n){const{props:o,attrs:i,vnode:{patchFlag:a}}=e,s=_e(o),[l]=e.propsOptions;let c=!1;if((n||a>0)&&!(a&16)){if(a&8){const u=e.vnode.dynamicProps;for(let d=0;d<u.length;d++){let m=u[d];if(Do(e.emitsOptions,m))continue;const p=r[m];if(l)if(Ae(i,m))p!==i[m]&&(i[m]=p,c=!0);else{const g=xr(m);o[g]=_i(l,s,g,p,e,!1)}else p!==i[m]&&(i[m]=p,c=!0)}}}else{nc(e,r,o,i)&&(c=!0);let u;for(const d in s)(!r||!Ae(r,d)&&((u=At(d))===d||!Ae(r,u)))&&(l?t&&(t[d]!==void 0||t[u]!==void 0)&&(o[d]=_i(l,s,d,void 0,e,!0)):delete o[d]);if(i!==s)for(const d in i)(!r||!Ae(r,d))&&(delete i[d],c=!0)}c&&zr(e.attrs,"set","")}function nc(e,r,t,n){const[o,i]=e.propsOptions;let a=!1,s;if(r)for(let l in r){if(hn(l))continue;const c=r[l];let u;o&&Ae(o,u=xr(l))?!i||!i.includes(u)?t[u]=c:(s||(s={}))[u]=c:Do(e.emitsOptions,l)||(!(l in n)||c!==n[l])&&(n[l]=c,a=!0)}if(i){const l=_e(t),c=s||Ie;for(let u=0;u<i.length;u++){const d=i[u];t[d]=_i(o,l,d,c[d],e,!Ae(c,d))}}return a}function _i(e,r,t,n,o,i){const a=e[t];if(a!=null){const s=Ae(a,"default");if(s&&n===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&ve(l)){const{propsDefaults:c}=o;if(t in c)n=c[t];else{const u=zn(o);n=c[t]=l.call(null,r),u()}}else n=l;o.ce&&o.ce._setProp(t,n)}a[0]&&(i&&!s?n=!1:a[1]&&(n===""||n===At(t))&&(n=!0))}return n}const Mf=new WeakMap;function oc(e,r,t=!1){const n=t?Mf:r.propsCache,o=n.get(e);if(o)return o;const i=e.props,a={},s=[];let l=!1;if(!ve(e)){const u=d=>{l=!0;const[m,p]=oc(d,r,!0);Ue(a,m),p&&s.push(...p)};!t&&r.mixins.length&&r.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!i&&!l)return ye(e)&&n.set(e,kt),kt;if(ge(i))for(let u=0;u<i.length;u++){const d=xr(i[u]);ja(d)&&(a[d]=Ie)}else if(i)for(const u in i){const d=xr(u);if(ja(d)){const m=i[u],p=a[d]=ge(m)||ve(m)?{type:m}:Ue({},m),g=p.type;let h=!1,b=!0;if(ge(g))for(let v=0;v<g.length;++v){const S=g[v],y=ve(S)&&S.name;if(y==="Boolean"){h=!0;break}else y==="String"&&(b=!1)}else h=ve(g)&&g.name==="Boolean";p[0]=h,p[1]=b,(h||Ae(p,"default"))&&s.push(d)}}const c=[a,s];return ye(e)&&n.set(e,c),c}function ja(e){return e[0]!=="$"&&!hn(e)}const aa=e=>e==="_"||e==="_ctx"||e==="$stable",sa=e=>ge(e)?e.map(Dr):[Dr(e)],kf=(e,r,t)=>{if(r._n)return r;const n=Nt((...o)=>sa(r(...o)),t);return n._c=!1,n},ic=(e,r,t)=>{const n=e._ctx;for(const o in e){if(aa(o))continue;const i=e[o];if(ve(i))r[o]=kf(o,i,n);else if(i!=null){const a=sa(i);r[o]=()=>a}}},ac=(e,r)=>{const t=sa(r);e.slots.default=()=>t},sc=(e,r,t)=>{for(const n in r)(t||!aa(n))&&(e[n]=r[n])},Lf=(e,r,t)=>{const n=e.slots=rc();if(e.vnode.shapeFlag&32){const o=r._;o?(sc(n,r,t),t&&il(n,"_",o,!0)):ic(r,n)}else r&&ac(e,r)},Ff=(e,r,t)=>{const{vnode:n,slots:o}=e;let i=!0,a=Ie;if(n.shapeFlag&32){const s=r._;s?t&&s===1?i=!1:sc(o,r,t):(i=!r.$stable,ic(r,o)),a=r}else r&&(ac(e,r),a={default:1});if(i)for(const s in o)!aa(s)&&a[s]==null&&delete o[s]},ir=$f;function Nf(e){return Bf(e)}function Bf(e,r){const t=Eo();t.__VUE__=!0;const{insert:n,remove:o,patchProp:i,createElement:a,createText:s,createComment:l,setText:c,setElementText:u,parentNode:d,nextSibling:m,setScopeId:p=Mr,insertStaticContent:g}=e,h=(E,R,f,O=null,I=null,x=null,_=void 0,T=null,F=!!R.dynamicChildren)=>{if(E===R)return;E&&!mt(E,R)&&(O=G(E),H(E,I,x,!0),E=null),R.patchFlag===-2&&(F=!1,R.dynamicChildren=null);const{type:L,ref:k,shapeFlag:z}=R;switch(L){case Mo:b(E,R,f,O);break;case er:v(E,R,f,O);break;case oo:E==null&&S(R,f,O,_);break;case Ve:P(E,R,f,O,I,x,_,T,F);break;default:z&1?w(E,R,f,O,I,x,_,T,F):z&6?B(E,R,f,O,I,x,_,T,F):(z&64||z&128)&&L.process(E,R,f,O,I,x,_,T,F,ie)}k!=null&&I?bn(k,E&&E.ref,x,R||E,!R):k==null&&E&&E.ref!=null&&bn(E.ref,null,x,E,!0)},b=(E,R,f,O)=>{if(E==null)n(R.el=s(R.children),f,O);else{const I=R.el=E.el;R.children!==E.children&&c(I,R.children)}},v=(E,R,f,O)=>{E==null?n(R.el=l(R.children||""),f,O):R.el=E.el},S=(E,R,f,O)=>{[E.el,E.anchor]=g(E.children,R,f,O,E.el,E.anchor)},y=({el:E,anchor:R},f,O)=>{let I;for(;E&&E!==R;)I=m(E),n(E,f,O),E=I;n(R,f,O)},A=({el:E,anchor:R})=>{let f;for(;E&&E!==R;)f=m(E),o(E),E=f;o(R)},w=(E,R,f,O,I,x,_,T,F)=>{if(R.type==="svg"?_="svg":R.type==="math"&&(_="mathml"),E==null)M(R,f,O,I,x,_,T,F);else{const L=E.el&&E.el._isVueCE?E.el:null;try{L&&L._beginPatch(),D(E,R,I,x,_,T,F)}finally{L&&L._endPatch()}}},M=(E,R,f,O,I,x,_,T)=>{let F,L;const{props:k,shapeFlag:z,transition:Y,dirs:V}=E;if(F=E.el=a(E.type,x,k&&k.is,k),z&8?u(F,E.children):z&16&&$(E.children,F,null,O,I,Qo(E,x),_,T),V&&dt(E,null,O,"created"),N(F,E,E.scopeId,_,O),k){for(const he in k)he!=="value"&&!hn(he)&&i(F,he,null,k[he],x,O);"value"in k&&i(F,"value",null,k.value,x),(L=k.onVnodeBeforeMount)&&Er(L,O,E)}V&&dt(E,null,O,"beforeMount");const ee=Hf(I,Y);ee&&Y.beforeEnter(F),n(F,R,f),((L=k&&k.onVnodeMounted)||ee||V)&&ir(()=>{L&&Er(L,O,E),ee&&Y.enter(F),V&&dt(E,null,O,"mounted")},I)},N=(E,R,f,O,I)=>{if(f&&p(E,f),O)for(let x=0;x<O.length;x++)p(E,O[x]);if(I){let x=I.subTree;if(R===x||uc(x.type)&&(x.ssContent===R||x.ssFallback===R)){const _=I.vnode;N(E,_,_.scopeId,_.slotScopeIds,I.parent)}}},$=(E,R,f,O,I,x,_,T,F=0)=>{for(let L=F;L<E.length;L++){const k=E[L]=T?Hr(E[L]):Dr(E[L]);h(null,k,R,f,O,I,x,_,T)}},D=(E,R,f,O,I,x,_)=>{const T=R.el=E.el;let{patchFlag:F,dynamicChildren:L,dirs:k}=R;F|=E.patchFlag&16;const z=E.props||Ie,Y=R.props||Ie;let V;if(f&&ft(f,!1),(V=Y.onVnodeBeforeUpdate)&&Er(V,f,R,E),k&&dt(R,E,f,"beforeUpdate"),f&&ft(f,!0),(z.innerHTML&&Y.innerHTML==null||z.textContent&&Y.textContent==null)&&u(T,""),L?U(E.dynamicChildren,L,T,f,O,Qo(R,I),x):_||ne(E,R,T,null,f,O,Qo(R,I),x,!1),F>0){if(F&16)Z(T,z,Y,f,I);else if(F&2&&z.class!==Y.class&&i(T,"class",null,Y.class,I),F&4&&i(T,"style",z.style,Y.style,I),F&8){const ee=R.dynamicProps;for(let he=0;he<ee.length;he++){const ce=ee[he],Ee=z[ce],$e=Y[ce];($e!==Ee||ce==="value")&&i(T,ce,Ee,$e,I,f)}}F&1&&E.children!==R.children&&u(T,R.children)}else!_&&L==null&&Z(T,z,Y,f,I);((V=Y.onVnodeUpdated)||k)&&ir(()=>{V&&Er(V,f,R,E),k&&dt(R,E,f,"updated")},O)},U=(E,R,f,O,I,x,_)=>{for(let T=0;T<R.length;T++){const F=E[T],L=R[T],k=F.el&&(F.type===Ve||!mt(F,L)||F.shapeFlag&198)?d(F.el):f;h(F,L,k,null,O,I,x,_,!0)}},Z=(E,R,f,O,I)=>{if(R!==f){if(R!==Ie)for(const x in R)!hn(x)&&!(x in f)&&i(E,x,R[x],null,I,O);for(const x in f){if(hn(x))continue;const _=f[x],T=R[x];_!==T&&x!=="value"&&i(E,x,T,_,I,O)}"value"in f&&i(E,"value",R.value,f.value,I)}},P=(E,R,f,O,I,x,_,T,F)=>{const L=R.el=E?E.el:s(""),k=R.anchor=E?E.anchor:s("");let{patchFlag:z,dynamicChildren:Y,slotScopeIds:V}=R;V&&(T=T?T.concat(V):V),E==null?(n(L,f,O),n(k,f,O),$(R.children||[],f,k,I,x,_,T,F)):z>0&&z&64&&Y&&E.dynamicChildren&&E.dynamicChildren.length===Y.length?(U(E.dynamicChildren,Y,f,I,x,_,T),(R.key!=null||I&&R===I.subTree)&&la(E,R,!0)):ne(E,R,f,k,I,x,_,T,F)},B=(E,R,f,O,I,x,_,T,F)=>{R.slotScopeIds=T,E==null?R.shapeFlag&512?I.ctx.activate(R,f,O,_,F):C(R,f,O,I,x,_,F):W(E,R,F)},C=(E,R,f,O,I,x,_)=>{const T=E.component=Kf(E,O,I);if(Hn(E)&&(T.ctx.renderer=ie),Jf(T,!1,_),T.asyncDep){if(I&&I.registerDep(T,ae,_),!E.el){const F=T.subTree=ke(er);v(null,F,R,f),E.placeholder=F.el}}else ae(T,E,R,f,I,x,_)},W=(E,R,f)=>{const O=R.component=E.component;if(If(E,R,f))if(O.asyncDep&&!O.asyncResolved){q(O,R,f);return}else O.next=R,O.update();else R.el=E.el,O.vnode=R},ae=(E,R,f,O,I,x,_)=>{const T=()=>{if(E.isMounted){let{next:z,bu:Y,u:V,parent:ee,vnode:he}=E;{const nr=lc(E);if(nr){z&&(z.el=he.el,q(E,z,_)),nr.asyncDep.then(()=>{ir(()=>{E.isUnmounted||L()},I)});return}}let ce=z,Ee;ft(E,!1),z?(z.el=he.el,q(E,z,_)):z=he,Y&&to(Y),(Ee=z.props&&z.props.onVnodeBeforeUpdate)&&Er(Ee,ee,z,he),ft(E,!0);const $e=za(E),Ne=E.subTree;E.subTree=$e,h(Ne,$e,d(Ne.el),G(Ne),E,I,x),z.el=$e.el,ce===null&&Rf(E,$e.el),V&&ir(V,I),(Ee=z.props&&z.props.onVnodeUpdated)&&ir(()=>Er(Ee,ee,z,he),I)}else{let z;const{el:Y,props:V}=R,{bm:ee,m:he,parent:ce,root:Ee,type:$e}=E,Ne=Bt(R);ft(E,!1),ee&&to(ee),!Ne&&(z=V&&V.onVnodeBeforeMount)&&Er(z,ce,R),ft(E,!0);{Ee.ce&&Ee.ce._hasShadowRoot()&&Ee.ce._injectChildStyle($e);const nr=E.subTree=za(E);h(null,nr,f,O,E,I,x),R.el=nr.el}if(he&&ir(he,I),!Ne&&(z=V&&V.onVnodeMounted)){const nr=R;ir(()=>Er(z,ce,nr),I)}(R.shapeFlag&256||ce&&Bt(ce.vnode)&&ce.vnode.shapeFlag&256)&&E.a&&ir(E.a,I),E.isMounted=!0,R=f=O=null}};E.scope.on();const F=E.effect=new cl(T);E.scope.off();const L=E.update=F.run.bind(F),k=E.job=F.runIfDirty.bind(F);k.i=E,k.id=E.uid,F.scheduler=()=>ea(k),ft(E,!0),L()},q=(E,R,f)=>{R.component=E;const O=E.vnode.props;E.vnode=R,E.next=null,Df(E,R.props,O,f),Ff(E,R.children,f),Ur(),Ea(E),Wr()},ne=(E,R,f,O,I,x,_,T,F=!1)=>{const L=E&&E.children,k=E?E.shapeFlag:0,z=R.children,{patchFlag:Y,shapeFlag:V}=R;if(Y>0){if(Y&128){de(L,z,f,O,I,x,_,T,F);return}else if(Y&256){J(L,z,f,O,I,x,_,T,F);return}}V&8?(k&16&&Se(L,I,x),z!==L&&u(f,z)):k&16?V&16?de(L,z,f,O,I,x,_,T,F):Se(L,I,x,!0):(k&8&&u(f,""),V&16&&$(z,f,O,I,x,_,T,F))},J=(E,R,f,O,I,x,_,T,F)=>{E=E||kt,R=R||kt;const L=E.length,k=R.length,z=Math.min(L,k);let Y;for(Y=0;Y<z;Y++){const V=R[Y]=F?Hr(R[Y]):Dr(R[Y]);h(E[Y],V,f,null,I,x,_,T,F)}L>k?Se(E,I,x,!0,!1,z):$(R,f,O,I,x,_,T,F,z)},de=(E,R,f,O,I,x,_,T,F)=>{let L=0;const k=R.length;let z=E.length-1,Y=k-1;for(;L<=z&&L<=Y;){const V=E[L],ee=R[L]=F?Hr(R[L]):Dr(R[L]);if(mt(V,ee))h(V,ee,f,null,I,x,_,T,F);else break;L++}for(;L<=z&&L<=Y;){const V=E[z],ee=R[Y]=F?Hr(R[Y]):Dr(R[Y]);if(mt(V,ee))h(V,ee,f,null,I,x,_,T,F);else break;z--,Y--}if(L>z){if(L<=Y){const V=Y+1,ee=V<k?R[V].el:O;for(;L<=Y;)h(null,R[L]=F?Hr(R[L]):Dr(R[L]),f,ee,I,x,_,T,F),L++}}else if(L>Y)for(;L<=z;)H(E[L],I,x,!0),L++;else{const V=L,ee=L,he=new Map;for(L=ee;L<=Y;L++){const Ze=R[L]=F?Hr(R[L]):Dr(R[L]);Ze.key!=null&&he.set(Ze.key,L)}let ce,Ee=0;const $e=Y-ee+1;let Ne=!1,nr=0;const Te=new Array($e);for(L=0;L<$e;L++)Te[L]=0;for(L=V;L<=z;L++){const Ze=E[L];if(Ee>=$e){H(Ze,I,x,!0);continue}let je;if(Ze.key!=null)je=he.get(Ze.key);else for(ce=ee;ce<=Y;ce++)if(Te[ce-ee]===0&&mt(Ze,R[ce])){je=ce;break}je===void 0?H(Ze,I,x,!0):(Te[je-ee]=L+1,je>=nr?nr=je:Ne=!0,h(Ze,R[je],f,null,I,x,_,T,F),Ee++)}const ut=Ne?zf(Te):kt;for(ce=ut.length-1,L=$e-1;L>=0;L--){const Ze=ee+L,je=R[Ze],tn=R[Ze+1],Gn=Ze+1<k?tn.el||cc(tn):O;Te[L]===0?h(null,je,f,Gn,I,x,_,T,F):Ne&&(ce<0||L!==ut[ce]?j(je,f,Gn,2):ce--)}}},j=(E,R,f,O,I=null)=>{const{el:x,type:_,transition:T,children:F,shapeFlag:L}=E;if(L&6){j(E.component.subTree,R,f,O);return}if(L&128){E.suspense.move(R,f,O);return}if(L&64){_.move(E,R,f,ie);return}if(_===Ve){n(x,R,f);for(let z=0;z<F.length;z++)j(F[z],R,f,O);n(E.anchor,R,f);return}if(_===oo){y(E,R,f);return}if(O!==2&&L&1&&T)if(O===0)T.beforeEnter(x),n(x,R,f),ir(()=>T.enter(x),I);else{const{leave:z,delayLeave:Y,afterLeave:V}=T,ee=()=>{E.ctx.isUnmounted?o(x):n(x,R,f)},he=()=>{x._isLeaving&&x[Or](!0),z(x,()=>{ee(),V&&V()})};Y?Y(x,ee,he):he()}else n(x,R,f)},H=(E,R,f,O=!1,I=!1)=>{const{type:x,props:_,ref:T,children:F,dynamicChildren:L,shapeFlag:k,patchFlag:z,dirs:Y,cacheIndex:V}=E;if(z===-2&&(I=!1),T!=null&&(Ur(),bn(T,null,f,E,!0),Wr()),V!=null&&(R.renderCache[V]=void 0),k&256){R.ctx.deactivate(E);return}const ee=k&1&&Y,he=!Bt(E);let ce;if(he&&(ce=_&&_.onVnodeBeforeUnmount)&&Er(ce,R,E),k&6)re(E.component,f,O);else{if(k&128){E.suspense.unmount(f,O);return}ee&&dt(E,null,R,"beforeUnmount"),k&64?E.type.remove(E,R,f,ie,O):L&&!L.hasOnce&&(x!==Ve||z>0&&z&64)?Se(L,R,f,!1,!0):(x===Ve&&z&384||!I&&k&16)&&Se(F,R,f),O&&fe(E)}(he&&(ce=_&&_.onVnodeUnmounted)||ee)&&ir(()=>{ce&&Er(ce,R,E),ee&&dt(E,null,R,"unmounted")},f)},fe=E=>{const{type:R,el:f,anchor:O,transition:I}=E;if(R===Ve){oe(f,O);return}if(R===oo){A(E);return}const x=()=>{o(f),I&&!I.persisted&&I.afterLeave&&I.afterLeave()};if(E.shapeFlag&1&&I&&!I.persisted){const{leave:_,delayLeave:T}=I,F=()=>_(f,x);T?T(E.el,x,F):F()}else x()},oe=(E,R)=>{let f;for(;E!==R;)f=m(E),o(E),E=f;o(R)},re=(E,R,f)=>{const{bum:O,scope:I,job:x,subTree:_,um:T,m:F,a:L}=E;Ua(F),Ua(L),O&&to(O),I.stop(),x&&(x.flags|=8,H(_,E,R,f)),T&&ir(T,R),ir(()=>{E.isUnmounted=!0},R)},Se=(E,R,f,O=!1,I=!1,x=0)=>{for(let _=x;_<E.length;_++)H(E[_],R,f,O,I)},G=E=>{if(E.shapeFlag&6)return G(E.component.subTree);if(E.shapeFlag&128)return E.suspense.next();const R=m(E.anchor||E.el),f=R&&R[kl];return f?m(f):R};let Q=!1;const K=(E,R,f)=>{let O;E==null?R._vnode&&(H(R._vnode,null,null,!0),O=R._vnode.component):h(R._vnode||null,E,R,null,null,null,f),R._vnode=E,Q||(Q=!0,Ea(O),Il(),Q=!1)},ie={p:h,um:H,m:j,r:fe,mt:C,mc:$,pc:ne,pbc:U,n:G,o:e};return{render:K,hydrate:void 0,createApp:yf(K)}}function Qo({type:e,props:r},t){return t==="svg"&&e==="foreignObject"||t==="mathml"&&e==="annotation-xml"&&r&&r.encoding&&r.encoding.includes("html")?void 0:t}function ft({effect:e,job:r},t){t?(e.flags|=32,r.flags|=4):(e.flags&=-33,r.flags&=-5)}function Hf(e,r){return(!e||e&&!e.pendingBranch)&&r&&!r.persisted}function la(e,r,t=!1){const n=e.children,o=r.children;if(ge(n)&&ge(o))for(let i=0;i<n.length;i++){const a=n[i];let s=o[i];s.shapeFlag&1&&!s.dynamicChildren&&((s.patchFlag<=0||s.patchFlag===32)&&(s=o[i]=Hr(o[i]),s.el=a.el),!t&&s.patchFlag!==-2&&la(a,s)),s.type===Mo&&(s.patchFlag===-1&&(s=o[i]=Hr(s)),s.el=a.el),s.type===er&&!s.el&&(s.el=a.el)}}function zf(e){const r=e.slice(),t=[0];let n,o,i,a,s;const l=e.length;for(n=0;n<l;n++){const c=e[n];if(c!==0){if(o=t[t.length-1],e[o]<c){r[n]=o,t.push(n);continue}for(i=0,a=t.length-1;i<a;)s=i+a>>1,e[t[s]]<c?i=s+1:a=s;c<e[t[i]]&&(i>0&&(r[n]=t[i-1]),t[i]=n)}}for(i=t.length,a=t[i-1];i-- >0;)t[i]=a,a=r[a];return t}function lc(e){const r=e.subTree.component;if(r)return r.asyncDep&&!r.asyncResolved?r:lc(r)}function Ua(e){if(e)for(let r=0;r<e.length;r++)e[r].flags|=8}function cc(e){if(e.placeholder)return e.placeholder;const r=e.component;return r?cc(r.subTree):null}const uc=e=>e.__isSuspense;function $f(e,r){r&&r.pendingBranch?ge(e)?r.effects.push(...e):r.effects.push(e):Jd(e)}const Ve=Symbol.for("v-fgt"),Mo=Symbol.for("v-txt"),er=Symbol.for("v-cmt"),oo=Symbol.for("v-stc"),Sn=[];let mr=null;function Ke(e=!1){Sn.push(mr=e?null:[])}function jf(){Sn.pop(),mr=Sn[Sn.length-1]||null}let In=1;function mo(e,r=!1){In+=e,e<0&&mr&&r&&(mr.hasOnce=!0)}function dc(e){return e.dynamicChildren=In>0?mr||kt:null,jf(),In>0&&mr&&mr.push(e),e}function Sr(e,r,t,n,o,i){return dc(be(e,r,t,n,o,i,!0))}function jt(e,r,t,n,o){return dc(ke(e,r,t,n,o,!0))}function Ut(e){return e?e.__v_isVNode===!0:!1}function mt(e,r){return e.type===r.type&&e.key===r.key}const fc=({key:e})=>e??null,io=({ref:e,ref_key:r,ref_for:t})=>(typeof e=="number"&&(e=""+e),e!=null?Le(e)||Ge(e)||ve(e)?{i:tr,r:e,k:r,f:!!t}:e:null);function be(e,r=null,t=null,n=0,o=null,i=e===Ve?0:1,a=!1,s=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:r,key:r&&fc(r),ref:r&&io(r),scopeId:Ol,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:n,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:tr};return s?(ca(l,t),i&128&&e.normalize(l)):t&&(l.shapeFlag|=Le(t)?8:16),In>0&&!a&&mr&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&mr.push(l),l}const ke=Uf;function Uf(e,r=null,t=null,n=0,o=null,i=!1){if((!e||e===Gl)&&(e=er),Ut(e)){const s=st(e,r,!0);return t&&ca(s,t),In>0&&!i&&mr&&(s.shapeFlag&6?mr[mr.indexOf(e)]=s:mr.push(s)),s.patchFlag=-2,s}if(rp(e)&&(e=e.__vccOpts),r){r=Wf(r);let{class:s,style:l}=r;s&&!Le(s)&&(r.class=Pn(s)),ye(l)&&(Io(l)&&!ge(l)&&(l=Ue({},l)),r.style=yn(l))}const a=Le(e)?1:uc(e)?128:Ll(e)?64:ye(e)?4:ve(e)?2:0;return be(e,r,t,n,o,a,i,!0)}function Wf(e){return e?Io(e)||tc(e)?Ue({},e):e:null}function st(e,r,t=!1,n=!1){const{props:o,ref:i,patchFlag:a,children:s,transition:l}=e,c=r?Gf(o||{},r):o,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&fc(c),ref:r&&r.ref?t&&i?ge(i)?i.concat(io(r)):[i,io(r)]:io(r):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:r&&e.type!==Ve?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&st(e.ssContent),ssFallback:e.ssFallback&&st(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&n&&yt(u,l.clone(u)),u}function go(e=" ",r=0){return ke(Mo,null,e,r)}function Vf(e,r){const t=ke(oo,null,e);return t.staticCount=r,t}function yi(e="",r=!1){return r?(Ke(),jt(er,null,e)):ke(er,null,e)}function Dr(e){return e==null||typeof e=="boolean"?ke(er):ge(e)?ke(Ve,null,e.slice()):Ut(e)?Hr(e):ke(Mo,null,String(e))}function Hr(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:st(e)}function ca(e,r){let t=0;const{shapeFlag:n}=e;if(r==null)r=null;else if(ge(r))t=16;else if(typeof r=="object")if(n&65){const o=r.default;o&&(o._c&&(o._d=!1),ca(e,o()),o._c&&(o._d=!0));return}else{t=32;const o=r._;!o&&!tc(r)?r._ctx=tr:o===3&&tr&&(tr.slots._===1?r._=1:(r._=2,e.patchFlag|=1024))}else ve(r)?(r={default:r,_ctx:tr},t=32):(r=String(r),n&64?(t=16,r=[go(r)]):t=8);e.children=r,e.shapeFlag|=t}function Gf(...e){const r={};for(let t=0;t<e.length;t++){const n=e[t];for(const o in n)if(o==="class")r.class!==n.class&&(r.class=Pn([r.class,n.class]));else if(o==="style")r.style=yn([r.style,n.style]);else if(yo(o)){const i=r[o],a=n[o];a&&i!==a&&!(ge(i)&&i.includes(a))&&(r[o]=i?[].concat(i,a):a)}else o!==""&&(r[o]=n[o])}return r}function Er(e,r,t,n=null){Ar(e,r,7,[t,n])}const qf=Ql();let Yf=0;function Kf(e,r,t){const n=e.type,o=(r?r.appContext:e.appContext)||qf,i={uid:Yf++,vnode:e,type:n,parent:r,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new bd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:r?r.provides:Object.create(o.provides),ids:r?r.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:oc(n,o),emitsOptions:Zl(n,o),emit:null,emitted:null,propsDefaults:Ie,inheritAttrs:n.inheritAttrs,ctx:Ie,data:Ie,props:Ie,attrs:Ie,slots:Ie,refs:Ie,setupState:Ie,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=r?r.root:i,i.emit=Af.bind(null,i),e.ce&&e.ce(i),i}let rr=null;const ua=()=>rr||tr;let vo,Pi;{const e=Eo(),r=(t,n)=>{let o;return(o=e[t])||(o=e[t]=[]),o.push(n),i=>{o.length>1?o.forEach(a=>a(i)):o[0](i)}};vo=r("__VUE_INSTANCE_SETTERS__",t=>rr=t),Pi=r("__VUE_SSR_SETTERS__",t=>Wt=t)}const zn=e=>{const r=rr;return vo(e),e.scope.on(),()=>{e.scope.off(),vo(r)}},Wa=()=>{rr&&rr.scope.off(),vo(null)};function pc(e){return e.vnode.shapeFlag&4}let Wt=!1;function Jf(e,r=!1,t=!1){r&&Pi(r);const{props:n,children:o}=e.vnode,i=pc(e);Of(e,n,i,r),Lf(e,o,t||r);const a=i?Qf(e,r):void 0;return r&&Pi(!1),a}function Qf(e,r){const t=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,gf);const{setup:n}=t;if(n){Ur();const o=e.setupContext=n.length>1?Xf(e):null,i=zn(e),a=Nn(n,e,0,[e.props,o]),s=tl(a);if(Wr(),i(),(s||e.sp)&&!Bt(e)&&oa(e),s){if(a.then(Wa,Wa),r)return a.then(l=>{Va(e,l)}).catch(l=>{Bn(l,e,0)});e.asyncDep=a}else Va(e,a)}else hc(e)}function Va(e,r,t){ve(r)?e.type.__ssrInlineRender?e.ssrRender=r:e.render=r:ye(r)&&(e.setupState=wl(r)),hc(e)}function hc(e,r,t){const n=e.type;e.render||(e.render=n.render||Mr);{const o=zn(e);Ur();try{vf(e)}finally{Wr(),o()}}}const Zf={get(e,r){return ar(e,"get",""),e[r]}};function Xf(e){const r=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,Zf),slots:e.slots,emit:e.emit,expose:r}}function ko(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(wl(gi(e.exposed)),{get(r,t){if(t in r)return r[t];if(t in Cn)return Cn[t](e)},has(r,t){return t in r||t in Cn}})):e.proxy}function ep(e,r=!0){return ve(e)?e.displayName||e.name:e.name||r&&e.__name}function rp(e){return ve(e)&&"__vccOpts"in e}const Ce=(e,r)=>Vd(e,r,Wt);function te(e,r,t){try{mo(-1);const n=arguments.length;return n===2?ye(r)&&!ge(r)?Ut(r)?ke(e,null,[r]):ke(e,r):ke(e,null,r):(n>3?t=Array.prototype.slice.call(arguments,2):n===3&&Ut(t)&&(t=[t]),ke(e,r,t))}finally{mo(1)}}const tp="3.5.28";/**
* @vue/runtime-dom v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ai;const Ga=typeof window<"u"&&window.trustedTypes;if(Ga)try{Ai=Ga.createPolicy("vue",{createHTML:e=>e})}catch{}const mc=Ai?e=>Ai.createHTML(e):e=>e,np="http://www.w3.org/2000/svg",op="http://www.w3.org/1998/Math/MathML",Br=typeof document<"u"?document:null,qa=Br&&Br.createElement("template"),ip={insert:(e,r,t)=>{r.insertBefore(e,t||null)},remove:e=>{const r=e.parentNode;r&&r.removeChild(e)},createElement:(e,r,t,n)=>{const o=r==="svg"?Br.createElementNS(np,e):r==="mathml"?Br.createElementNS(op,e):t?Br.createElement(e,{is:t}):Br.createElement(e);return e==="select"&&n&&n.multiple!=null&&o.setAttribute("multiple",n.multiple),o},createText:e=>Br.createTextNode(e),createComment:e=>Br.createComment(e),setText:(e,r)=>{e.nodeValue=r},setElementText:(e,r)=>{e.textContent=r},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Br.querySelector(e),setScopeId(e,r){e.setAttribute(r,"")},insertStaticContent(e,r,t,n,o,i){const a=t?t.previousSibling:r.lastChild;if(o&&(o===i||o.nextSibling))for(;r.insertBefore(o.cloneNode(!0),t),!(o===i||!(o=o.nextSibling)););else{qa.innerHTML=mc(n==="svg"?`<svg>${e}</svg>`:n==="mathml"?`<math>${e}</math>`:e);const s=qa.content;if(n==="svg"||n==="mathml"){const l=s.firstChild;for(;l.firstChild;)s.appendChild(l.firstChild);s.removeChild(l)}r.insertBefore(s,t)}return[a?a.nextSibling:r.firstChild,t?t.previousSibling:r.lastChild]}},Jr="transition",sn="animation",Vt=Symbol("_vtc"),gc={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},vc=Ue({},Bl,gc),ap=e=>(e.displayName="Transition",e.props=vc,e),bc=ap((e,{slots:r})=>te(nf,Cc(e),r)),pt=(e,r=[])=>{ge(e)?e.forEach(t=>t(...r)):e&&e(...r)},Ya=e=>e?ge(e)?e.some(r=>r.length>1):e.length>1:!1;function Cc(e){const r={};for(const P in e)P in gc||(r[P]=e[P]);if(e.css===!1)return r;const{name:t="v",type:n,duration:o,enterFromClass:i=`${t}-enter-from`,enterActiveClass:a=`${t}-enter-active`,enterToClass:s=`${t}-enter-to`,appearFromClass:l=i,appearActiveClass:c=a,appearToClass:u=s,leaveFromClass:d=`${t}-leave-from`,leaveActiveClass:m=`${t}-leave-active`,leaveToClass:p=`${t}-leave-to`}=e,g=sp(o),h=g&&g[0],b=g&&g[1],{onBeforeEnter:v,onEnter:S,onEnterCancelled:y,onLeave:A,onLeaveCancelled:w,onBeforeAppear:M=v,onAppear:N=S,onAppearCancelled:$=y}=r,D=(P,B,C,W)=>{P._enterCancelled=W,Xr(P,B?u:s),Xr(P,B?c:a),C&&C()},U=(P,B)=>{P._isLeaving=!1,Xr(P,d),Xr(P,p),Xr(P,m),B&&B()},Z=P=>(B,C)=>{const W=P?N:S,ae=()=>D(B,P,C);pt(W,[B,ae]),Ka(()=>{Xr(B,P?l:i),Ir(B,P?u:s),Ya(W)||Ja(B,n,h,ae)})};return Ue(r,{onBeforeEnter(P){pt(v,[P]),Ir(P,i),Ir(P,a)},onBeforeAppear(P){pt(M,[P]),Ir(P,l),Ir(P,c)},onEnter:Z(!1),onAppear:Z(!0),onLeave(P,B){P._isLeaving=!0;const C=()=>U(P,B);Ir(P,d),P._enterCancelled?(Ir(P,m),wi(P)):(wi(P),Ir(P,m)),Ka(()=>{P._isLeaving&&(Xr(P,d),Ir(P,p),Ya(A)||Ja(P,n,b,C))}),pt(A,[P,C])},onEnterCancelled(P){D(P,!1,void 0,!0),pt(y,[P])},onAppearCancelled(P){D(P,!0,void 0,!0),pt($,[P])},onLeaveCancelled(P){U(P),pt(w,[P])}})}function sp(e){if(e==null)return null;if(ye(e))return[Zo(e.enter),Zo(e.leave)];{const r=Zo(e);return[r,r]}}function Zo(e){return ud(e)}function Ir(e,r){r.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[Vt]||(e[Vt]=new Set)).add(r)}function Xr(e,r){r.split(/\s+/).forEach(n=>n&&e.classList.remove(n));const t=e[Vt];t&&(t.delete(r),t.size||(e[Vt]=void 0))}function Ka(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let lp=0;function Ja(e,r,t,n){const o=e._endId=++lp,i=()=>{o===e._endId&&n()};if(t!=null)return setTimeout(i,t);const{type:a,timeout:s,propCount:l}=Sc(e,r);if(!a)return n();const c=a+"end";let u=0;const d=()=>{e.removeEventListener(c,m),i()},m=p=>{p.target===e&&++u>=l&&d()};setTimeout(()=>{u<l&&d()},s+1),e.addEventListener(c,m)}function Sc(e,r){const t=window.getComputedStyle(e),n=g=>(t[g]||"").split(", "),o=n(`${Jr}Delay`),i=n(`${Jr}Duration`),a=Qa(o,i),s=n(`${sn}Delay`),l=n(`${sn}Duration`),c=Qa(s,l);let u=null,d=0,m=0;r===Jr?a>0&&(u=Jr,d=a,m=i.length):r===sn?c>0&&(u=sn,d=c,m=l.length):(d=Math.max(a,c),u=d>0?a>c?Jr:sn:null,m=u?u===Jr?i.length:l.length:0);const p=u===Jr&&/\b(?:transform|all)(?:,|$)/.test(n(`${Jr}Property`).toString());return{type:u,timeout:d,propCount:m,hasTransform:p}}function Qa(e,r){for(;e.length<r.length;)e=e.concat(e);return Math.max(...r.map((t,n)=>Za(t)+Za(e[n])))}function Za(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function wi(e){return(e?e.ownerDocument:document).body.offsetHeight}function cp(e,r,t){const n=e[Vt];n&&(r=(r?[r,...n]:[...n]).join(" ")),r==null?e.removeAttribute("class"):t?e.setAttribute("class",r):e.className=r}const bo=Symbol("_vod"),xc=Symbol("_vsh"),up={name:"show",beforeMount(e,{value:r},{transition:t}){e[bo]=e.style.display==="none"?"":e.style.display,t&&r?t.beforeEnter(e):ln(e,r)},mounted(e,{value:r},{transition:t}){t&&r&&t.enter(e)},updated(e,{value:r,oldValue:t},{transition:n}){!r!=!t&&(n?r?(n.beforeEnter(e),ln(e,!0),n.enter(e)):n.leave(e,()=>{ln(e,!1)}):ln(e,r))},beforeUnmount(e,{value:r}){ln(e,r)}};function ln(e,r){e.style.display=r?e[bo]:"none",e[xc]=!r}const dp=Symbol(""),fp=/(?:^|;)\s*display\s*:/;function pp(e,r,t){const n=e.style,o=Le(t);let i=!1;if(t&&!o){if(r)if(Le(r))for(const a of r.split(";")){const s=a.slice(0,a.indexOf(":")).trim();t[s]==null&&ao(n,s,"")}else for(const a in r)t[a]==null&&ao(n,a,"");for(const a in t)a==="display"&&(i=!0),ao(n,a,t[a])}else if(o){if(r!==t){const a=n[dp];a&&(t+=";"+a),n.cssText=t,i=fp.test(t)}}else r&&e.removeAttribute("style");bo in e&&(e[bo]=i?n.display:"",e[xc]&&(n.display="none"))}const Xa=/\s*!important$/;function ao(e,r,t){if(ge(t))t.forEach(n=>ao(e,r,n));else if(t==null&&(t=""),r.startsWith("--"))e.setProperty(r,t);else{const n=hp(e,r);Xa.test(t)?e.setProperty(At(n),t.replace(Xa,""),"important"):e[n]=t}}const es=["Webkit","Moz","ms"],Xo={};function hp(e,r){const t=Xo[r];if(t)return t;let n=xr(r);if(n!=="filter"&&n in e)return Xo[r]=n;n=wo(n);for(let o=0;o<es.length;o++){const i=es[o]+n;if(i in e)return Xo[r]=i}return r}const rs="http://www.w3.org/1999/xlink";function ts(e,r,t,n,o,i=gd(r)){n&&r.startsWith("xlink:")?t==null?e.removeAttributeNS(rs,r.slice(6,r.length)):e.setAttributeNS(rs,r,t):t==null||i&&!al(t)?e.removeAttribute(r):e.setAttribute(r,i?"":yr(t)?String(t):t)}function ns(e,r,t,n,o){if(r==="innerHTML"||r==="textContent"){t!=null&&(e[r]=r==="innerHTML"?mc(t):t);return}const i=e.tagName;if(r==="value"&&i!=="PROGRESS"&&!i.includes("-")){const s=i==="OPTION"?e.getAttribute("value")||"":e.value,l=t==null?e.type==="checkbox"?"on":"":String(t);(s!==l||!("_value"in e))&&(e.value=l),t==null&&e.removeAttribute(r),e._value=t;return}let a=!1;if(t===""||t==null){const s=typeof e[r];s==="boolean"?t=al(t):t==null&&s==="string"?(t="",a=!0):s==="number"&&(t=0,a=!0)}try{e[r]=t}catch{}a&&e.removeAttribute(o||r)}function Ot(e,r,t,n){e.addEventListener(r,t,n)}function mp(e,r,t,n){e.removeEventListener(r,t,n)}const os=Symbol("_vei");function gp(e,r,t,n,o=null){const i=e[os]||(e[os]={}),a=i[r];if(n&&a)a.value=n;else{const[s,l]=vp(r);if(n){const c=i[r]=Sp(n,o);Ot(e,s,c,l)}else a&&(mp(e,s,a,l),i[r]=void 0)}}const is=/(?:Once|Passive|Capture)$/;function vp(e){let r;if(is.test(e)){r={};let n;for(;n=e.match(is);)e=e.slice(0,e.length-n[0].length),r[n[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):At(e.slice(2)),r]}let ei=0;const bp=Promise.resolve(),Cp=()=>ei||(bp.then(()=>ei=0),ei=Date.now());function Sp(e,r){const t=n=>{if(!n._vts)n._vts=Date.now();else if(n._vts<=t.attached)return;Ar(xp(n,t.value),r,5,[n])};return t.value=e,t.attached=Cp(),t}function xp(e,r){if(ge(r)){const t=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{t.call(e),e._stopped=!0},r.map(n=>o=>!o._stopped&&n&&n(o))}else return r}const as=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,_p=(e,r,t,n,o,i)=>{const a=o==="svg";r==="class"?cp(e,n,a):r==="style"?pp(e,t,n):yo(r)?Ui(r)||gp(e,r,t,n,i):(r[0]==="."?(r=r.slice(1),!0):r[0]==="^"?(r=r.slice(1),!1):yp(e,r,n,a))?(ns(e,r,n),!e.tagName.includes("-")&&(r==="value"||r==="checked"||r==="selected")&&ts(e,r,n,a,i,r!=="value")):e._isVueCE&&(/[A-Z]/.test(r)||!Le(n))?ns(e,xr(r),n,i,r):(r==="true-value"?e._trueValue=n:r==="false-value"&&(e._falseValue=n),ts(e,r,n,a))};function yp(e,r,t,n){if(n)return!!(r==="innerHTML"||r==="textContent"||r in e&&as(r)&&ve(t));if(r==="spellcheck"||r==="draggable"||r==="translate"||r==="autocorrect"||r==="sandbox"&&e.tagName==="IFRAME"||r==="form"||r==="list"&&e.tagName==="INPUT"||r==="type"&&e.tagName==="TEXTAREA")return!1;if(r==="width"||r==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return as(r)&&Le(t)?!1:r in e}const _c=new WeakMap,yc=new WeakMap,Co=Symbol("_moveCb"),ss=Symbol("_enterCb"),Pp=e=>(delete e.props.mode,e),Ap=Pp({name:"TransitionGroup",props:Ue({},vc,{tag:String,moveClass:String}),setup(e,{slots:r}){const t=ua(),n=Nl();let o,i;return Ul(()=>{if(!o.length)return;const a=e.moveClass||`${e.name||"v"}-move`;if(!Rp(o[0].el,t.vnode.el,a)){o=[];return}o.forEach(Ep),o.forEach(Tp);const s=o.filter(Ip);wi(t.vnode.el),s.forEach(l=>{const c=l.el,u=c.style;Ir(c,a),u.transform=u.webkitTransform=u.transitionDuration="";const d=c[Co]=m=>{m&&m.target!==c||(!m||m.propertyName.endsWith("transform"))&&(c.removeEventListener("transitionend",d),c[Co]=null,Xr(c,a))};c.addEventListener("transitionend",d)}),o=[]}),()=>{const a=_e(e),s=Cc(a);let l=a.tag||Ve;if(o=[],i)for(let c=0;c<i.length;c++){const u=i[c];u.el&&u.el instanceof Element&&(o.push(u),yt(u,Tn(u,s,n,t)),_c.set(u,Pc(u.el)))}i=r.default?na(r.default()):[];for(let c=0;c<i.length;c++){const u=i[c];u.key!=null&&yt(u,Tn(u,s,n,t))}return ke(l,null,i)}}}),wp=Ap;function Ep(e){const r=e.el;r[Co]&&r[Co](),r[ss]&&r[ss]()}function Tp(e){yc.set(e,Pc(e.el))}function Ip(e){const r=_c.get(e),t=yc.get(e),n=r.left-t.left,o=r.top-t.top;if(n||o){const i=e.el,a=i.style,s=i.getBoundingClientRect();let l=1,c=1;return i.offsetWidth&&(l=s.width/i.offsetWidth),i.offsetHeight&&(c=s.height/i.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(c)||c===0)&&(c=1),Math.abs(l-1)<.01&&(l=1),Math.abs(c-1)<.01&&(c=1),a.transform=a.webkitTransform=`translate(${n/l}px,${o/c}px)`,a.transitionDuration="0s",e}}function Pc(e){const r=e.getBoundingClientRect();return{left:r.left,top:r.top}}function Rp(e,r,t){const n=e.cloneNode(),o=e[Vt];o&&o.forEach(s=>{s.split(/\s+/).forEach(l=>l&&n.classList.remove(l))}),t.split(/\s+/).forEach(s=>s&&n.classList.add(s)),n.style.display="none";const i=r.nodeType===1?r:r.parentNode;i.appendChild(n);const{hasTransform:a}=Sc(n);return i.removeChild(n),a}const ls=e=>{const r=e.props["onUpdate:modelValue"]||!1;return ge(r)?t=>to(r,t):r};function Op(e){e.target.composing=!0}function cs(e){const r=e.target;r.composing&&(r.composing=!1,r.dispatchEvent(new Event("input")))}const ri=Symbol("_assign");function us(e,r,t){return r&&(e=e.trim()),t&&(e=Vi(e)),e}const Dp={created(e,{modifiers:{lazy:r,trim:t,number:n}},o){e[ri]=ls(o);const i=n||o.props&&o.props.type==="number";Ot(e,r?"change":"input",a=>{a.target.composing||e[ri](us(e.value,t,i))}),(t||i)&&Ot(e,"change",()=>{e.value=us(e.value,t,i)}),r||(Ot(e,"compositionstart",Op),Ot(e,"compositionend",cs),Ot(e,"change",cs))},mounted(e,{value:r}){e.value=r??""},beforeUpdate(e,{value:r,oldValue:t,modifiers:{lazy:n,trim:o,number:i}},a){if(e[ri]=ls(a),e.composing)return;const s=(i||e.type==="number")&&!/^0\d/.test(e.value)?Vi(e.value):e.value,l=r??"";s!==l&&(document.activeElement===e&&e.type!=="range"&&(n&&r===t||o&&e.value.trim()===l)||(e.value=l))}},Mp=["ctrl","shift","alt","meta"],kp={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,r)=>Mp.some(t=>e[`${t}Key`]&&!r.includes(t))},Ei=(e,r)=>{if(!e)return e;const t=e._withMods||(e._withMods={}),n=r.join(".");return t[n]||(t[n]=((o,...i)=>{for(let a=0;a<r.length;a++){const s=kp[r[a]];if(s&&s(o,r))return}return e(o,...i)}))},Lp=Ue({patchProp:_p},ip);let ds;function Fp(){return ds||(ds=Nf(Lp))}const Np=((...e)=>{const r=Fp().createApp(...e),{mount:t}=r;return r.mount=n=>{const o=Hp(n);if(!o)return;const i=r._component;!ve(i)&&!i.render&&!i.template&&(i.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const a=t(o,!1,Bp(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),a},r});function Bp(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Hp(e){return Le(e)?document.querySelector(e):e}function zp(e){let r=".",t="__",n="--",o;if(e){let g=e.blockPrefix;g&&(r=g),g=e.elementPrefix,g&&(t=g),g=e.modifierPrefix,g&&(n=g)}const i={install(g){o=g.c;const h=g.context;h.bem={},h.bem.b=null,h.bem.els=null}};function a(g){let h,b;return{before(v){h=v.bem.b,b=v.bem.els,v.bem.els=null},after(v){v.bem.b=h,v.bem.els=b},$({context:v,props:S}){return g=typeof g=="string"?g:g({context:v,props:S}),v.bem.b=g,`${(S==null?void 0:S.bPrefix)||r}${v.bem.b}`}}}function s(g){let h;return{before(b){h=b.bem.els},after(b){b.bem.els=h},$({context:b,props:v}){return g=typeof g=="string"?g:g({context:b,props:v}),b.bem.els=g.split(",").map(S=>S.trim()),b.bem.els.map(S=>`${(v==null?void 0:v.bPrefix)||r}${b.bem.b}${t}${S}`).join(", ")}}}function l(g){return{$({context:h,props:b}){g=typeof g=="string"?g:g({context:h,props:b});const v=g.split(",").map(A=>A.trim());function S(A){return v.map(w=>`&${(b==null?void 0:b.bPrefix)||r}${h.bem.b}${A!==void 0?`${t}${A}`:""}${n}${w}`).join(", ")}const y=h.bem.els;return y!==null?S(y[0]):S()}}}function c(g){return{$({context:h,props:b}){g=typeof g=="string"?g:g({context:h,props:b});const v=h.bem.els;return`&:not(${(b==null?void 0:b.bPrefix)||r}${h.bem.b}${v!==null&&v.length>0?`${t}${v[0]}`:""}${n}${g})`}}}return Object.assign(i,{cB:((...g)=>o(a(g[0]),g[1],g[2])),cE:((...g)=>o(s(g[0]),g[1],g[2])),cM:((...g)=>o(l(g[0]),g[1],g[2])),cNotM:((...g)=>o(c(g[0]),g[1],g[2]))}),i}function $p(e){let r=0;for(let t=0;t<e.length;++t)e[t]==="&"&&++r;return r}const Ac=/\s*,(?![^(]*\))\s*/g,jp=/\s+/g;function Up(e,r){const t=[];return r.split(Ac).forEach(n=>{let o=$p(n);if(o){if(o===1){e.forEach(a=>{t.push(n.replace("&",a))});return}}else{e.forEach(a=>{t.push((a&&a+" ")+n)});return}let i=[n];for(;o--;){const a=[];i.forEach(s=>{e.forEach(l=>{a.push(s.replace("&",l))})}),i=a}i.forEach(a=>t.push(a))}),t}function Wp(e,r){const t=[];return r.split(Ac).forEach(n=>{e.forEach(o=>{t.push((o&&o+" ")+n)})}),t}function Vp(e){let r=[""];return e.forEach(t=>{t=t&&t.trim(),t&&(t.includes("&")?r=Up(r,t):r=Wp(r,t))}),r.join(", ").replace(jp," ")}function fs(e){if(!e)return;const r=e.parentElement;r&&r.removeChild(e)}function Lo(e,r){return(r??document.head).querySelector(`style[cssr-id="${e}"]`)}function Gp(e){const r=document.createElement("style");return r.setAttribute("cssr-id",e),r}function Xn(e){return e?/^\s*@(s|m)/.test(e):!1}const qp=/[A-Z]/g;function wc(e){return e.replace(qp,r=>"-"+r.toLowerCase())}function Yp(e,r="  "){return typeof e=="object"&&e!==null?` {
`+Object.entries(e).map(t=>r+`  ${wc(t[0])}: ${t[1]};`).join(`
`)+`
`+r+"}":`: ${e};`}function Kp(e,r,t){return typeof e=="function"?e({context:r.context,props:t}):e}function ps(e,r,t,n){if(!r)return"";const o=Kp(r,t,n);if(!o)return"";if(typeof o=="string")return`${e} {
${o}
}`;const i=Object.keys(o);if(i.length===0)return t.config.keepEmptyBlock?e+` {
}`:"";const a=e?[e+" {"]:[];return i.forEach(s=>{const l=o[s];if(s==="raw"){a.push(`
`+l+`
`);return}s=wc(s),l!=null&&a.push(`  ${s}${Yp(l)}`)}),e&&a.push("}"),a.join(`
`)}function Ti(e,r,t){e&&e.forEach(n=>{if(Array.isArray(n))Ti(n,r,t);else if(typeof n=="function"){const o=n(r);Array.isArray(o)?Ti(o,r,t):o&&t(o)}else n&&t(n)})}function Ec(e,r,t,n,o){const i=e.$;let a="";if(!i||typeof i=="string")Xn(i)?a=i:r.push(i);else if(typeof i=="function"){const c=i({context:n.context,props:o});Xn(c)?a=c:r.push(c)}else if(i.before&&i.before(n.context),!i.$||typeof i.$=="string")Xn(i.$)?a=i.$:r.push(i.$);else if(i.$){const c=i.$({context:n.context,props:o});Xn(c)?a=c:r.push(c)}const s=Vp(r),l=ps(s,e.props,n,o);a?t.push(`${a} {`):l.length&&t.push(l),e.children&&Ti(e.children,{context:n.context,props:o},c=>{if(typeof c=="string"){const u=ps(s,{raw:c},n,o);t.push(u)}else Ec(c,r,t,n,o)}),r.pop(),a&&t.push("}"),i&&i.after&&i.after(n.context)}function Jp(e,r,t){const n=[];return Ec(e,[],n,r,t),n.join(`

`)}function Rn(e){for(var r=0,t,n=0,o=e.length;o>=4;++n,o-=4)t=e.charCodeAt(n)&255|(e.charCodeAt(++n)&255)<<8|(e.charCodeAt(++n)&255)<<16|(e.charCodeAt(++n)&255)<<24,t=(t&65535)*1540483477+((t>>>16)*59797<<16),t^=t>>>24,r=(t&65535)*1540483477+((t>>>16)*59797<<16)^(r&65535)*1540483477+((r>>>16)*59797<<16);switch(o){case 3:r^=(e.charCodeAt(n+2)&255)<<16;case 2:r^=(e.charCodeAt(n+1)&255)<<8;case 1:r^=e.charCodeAt(n)&255,r=(r&65535)*1540483477+((r>>>16)*59797<<16)}return r^=r>>>13,r=(r&65535)*1540483477+((r>>>16)*59797<<16),((r^r>>>15)>>>0).toString(36)}typeof window<"u"&&(window.__cssrContext={});function Qp(e,r,t,n){const{els:o}=r;if(t===void 0)o.forEach(fs),r.els=[];else{const i=Lo(t,n);i&&o.includes(i)&&(fs(i),r.els=o.filter(a=>a!==i))}}function hs(e,r){e.push(r)}function Zp(e,r,t,n,o,i,a,s,l){let c;if(t===void 0&&(c=r.render(n),t=Rn(c)),l){l.adapter(t,c??r.render(n));return}s===void 0&&(s=document.head);const u=Lo(t,s);if(u!==null&&!i)return u;const d=u??Gp(t);if(c===void 0&&(c=r.render(n)),d.textContent=c,u!==null)return u;if(a){const m=s.querySelector(`meta[name="${a}"]`);if(m)return s.insertBefore(d,m),hs(r.els,d),d}return o?s.insertBefore(d,s.querySelector("style, link")):s.appendChild(d),hs(r.els,d),d}function Xp(e){return Jp(this,this.instance,e)}function eh(e={}){const{id:r,ssr:t,props:n,head:o=!1,force:i=!1,anchorMetaName:a,parent:s}=e;return Zp(this.instance,this,r,n,o,i,a,s,t)}function rh(e={}){const{id:r,parent:t}=e;Qp(this.instance,this,r,t)}const eo=function(e,r,t,n){return{instance:e,$:r,props:t,children:n,els:[],render:Xp,mount:eh,unmount:rh}},th=function(e,r,t,n){return Array.isArray(r)?eo(e,{$:null},null,r):Array.isArray(t)?eo(e,r,null,t):Array.isArray(n)?eo(e,r,t,n):eo(e,r,t,null)};function nh(e={}){const r={c:((...t)=>th(r,...t)),use:(t,...n)=>t.install(r,...n),find:Lo,context:{},config:e};return r}function oh(e,r){if(e===void 0)return!1;if(r){const{context:{ids:t}}=r;return t.has(e)}return Lo(e)!==null}const ih="n",ah=`.${ih}-`,sh="__",lh="--",Tc=nh(),Ic=zp({blockPrefix:ah,elementPrefix:sh,modifierPrefix:lh});Tc.use(Ic);const{c:we,find:zx}=Tc,{cB:Xe,cE:Me,cM:Je,cNotM:Rc}=Ic,$x=(...e)=>we(">",[Xe(...e)]);function Qr(e,r){return e+(r==="default"?"":r.replace(/^[a-z]/,t=>t.toUpperCase()))}function ms(e,r){let{target:t}=e;for(;t;){if(t.dataset&&t.dataset[r]!==void 0)return!0;t=t.parentElement}return!1}const gs={aliceblue:"#F0F8FF",antiquewhite:"#FAEBD7",aqua:"#0FF",aquamarine:"#7FFFD4",azure:"#F0FFFF",beige:"#F5F5DC",bisque:"#FFE4C4",black:"#000",blanchedalmond:"#FFEBCD",blue:"#00F",blueviolet:"#8A2BE2",brown:"#A52A2A",burlywood:"#DEB887",cadetblue:"#5F9EA0",chartreuse:"#7FFF00",chocolate:"#D2691E",coral:"#FF7F50",cornflowerblue:"#6495ED",cornsilk:"#FFF8DC",crimson:"#DC143C",cyan:"#0FF",darkblue:"#00008B",darkcyan:"#008B8B",darkgoldenrod:"#B8860B",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",darkgreen:"#006400",darkkhaki:"#BDB76B",darkmagenta:"#8B008B",darkolivegreen:"#556B2F",darkorange:"#FF8C00",darkorchid:"#9932CC",darkred:"#8B0000",darksalmon:"#E9967A",darkseagreen:"#8FBC8F",darkslateblue:"#483D8B",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",darkturquoise:"#00CED1",darkviolet:"#9400D3",deeppink:"#FF1493",deepskyblue:"#00BFFF",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1E90FF",firebrick:"#B22222",floralwhite:"#FFFAF0",forestgreen:"#228B22",fuchsia:"#F0F",gainsboro:"#DCDCDC",ghostwhite:"#F8F8FF",gold:"#FFD700",goldenrod:"#DAA520",gray:"#808080",grey:"#808080",green:"#008000",greenyellow:"#ADFF2F",honeydew:"#F0FFF0",hotpink:"#FF69B4",indianred:"#CD5C5C",indigo:"#4B0082",ivory:"#FFFFF0",khaki:"#F0E68C",lavender:"#E6E6FA",lavenderblush:"#FFF0F5",lawngreen:"#7CFC00",lemonchiffon:"#FFFACD",lightblue:"#ADD8E6",lightcoral:"#F08080",lightcyan:"#E0FFFF",lightgoldenrodyellow:"#FAFAD2",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",lightgreen:"#90EE90",lightpink:"#FFB6C1",lightsalmon:"#FFA07A",lightseagreen:"#20B2AA",lightskyblue:"#87CEFA",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#B0C4DE",lightyellow:"#FFFFE0",lime:"#0F0",limegreen:"#32CD32",linen:"#FAF0E6",magenta:"#F0F",maroon:"#800000",mediumaquamarine:"#66CDAA",mediumblue:"#0000CD",mediumorchid:"#BA55D3",mediumpurple:"#9370DB",mediumseagreen:"#3CB371",mediumslateblue:"#7B68EE",mediumspringgreen:"#00FA9A",mediumturquoise:"#48D1CC",mediumvioletred:"#C71585",midnightblue:"#191970",mintcream:"#F5FFFA",mistyrose:"#FFE4E1",moccasin:"#FFE4B5",navajowhite:"#FFDEAD",navy:"#000080",oldlace:"#FDF5E6",olive:"#808000",olivedrab:"#6B8E23",orange:"#FFA500",orangered:"#FF4500",orchid:"#DA70D6",palegoldenrod:"#EEE8AA",palegreen:"#98FB98",paleturquoise:"#AFEEEE",palevioletred:"#DB7093",papayawhip:"#FFEFD5",peachpuff:"#FFDAB9",peru:"#CD853F",pink:"#FFC0CB",plum:"#DDA0DD",powderblue:"#B0E0E6",purple:"#800080",rebeccapurple:"#663399",red:"#F00",rosybrown:"#BC8F8F",royalblue:"#4169E1",saddlebrown:"#8B4513",salmon:"#FA8072",sandybrown:"#F4A460",seagreen:"#2E8B57",seashell:"#FFF5EE",sienna:"#A0522D",silver:"#C0C0C0",skyblue:"#87CEEB",slateblue:"#6A5ACD",slategray:"#708090",slategrey:"#708090",snow:"#FFFAFA",springgreen:"#00FF7F",steelblue:"#4682B4",tan:"#D2B48C",teal:"#008080",thistle:"#D8BFD8",tomato:"#FF6347",turquoise:"#40E0D0",violet:"#EE82EE",wheat:"#F5DEB3",white:"#FFF",whitesmoke:"#F5F5F5",yellow:"#FF0",yellowgreen:"#9ACD32",transparent:"#0000"};function ch(e,r,t){r/=100,t/=100;let n=(o,i=(o+e/60)%6)=>t-t*r*Math.max(Math.min(i,4-i,1),0);return[n(5)*255,n(3)*255,n(1)*255]}function uh(e,r,t){r/=100,t/=100;let n=r*Math.min(t,1-t),o=(i,a=(i+e/30)%12)=>t-n*Math.max(Math.min(a-3,9-a,1),-1);return[o(0)*255,o(8)*255,o(4)*255]}const kr="^\\s*",Lr="\\s*$",lt="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))%\\s*",gr="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))\\s*",gt="([0-9A-Fa-f])",vt="([0-9A-Fa-f]{2})",Oc=new RegExp(`${kr}hsl\\s*\\(${gr},${lt},${lt}\\)${Lr}`),Dc=new RegExp(`${kr}hsv\\s*\\(${gr},${lt},${lt}\\)${Lr}`),Mc=new RegExp(`${kr}hsla\\s*\\(${gr},${lt},${lt},${gr}\\)${Lr}`),kc=new RegExp(`${kr}hsva\\s*\\(${gr},${lt},${lt},${gr}\\)${Lr}`),dh=new RegExp(`${kr}rgb\\s*\\(${gr},${gr},${gr}\\)${Lr}`),fh=new RegExp(`${kr}rgba\\s*\\(${gr},${gr},${gr},${gr}\\)${Lr}`),ph=new RegExp(`${kr}#${gt}${gt}${gt}${Lr}`),hh=new RegExp(`${kr}#${vt}${vt}${vt}${Lr}`),mh=new RegExp(`${kr}#${gt}${gt}${gt}${gt}${Lr}`),gh=new RegExp(`${kr}#${vt}${vt}${vt}${vt}${Lr}`);function fr(e){return parseInt(e,16)}function vh(e){try{let r;if(r=Mc.exec(e))return[So(r[1]),nt(r[5]),nt(r[9]),_t(r[13])];if(r=Oc.exec(e))return[So(r[1]),nt(r[5]),nt(r[9]),1];throw new Error(`[seemly/hsla]: Invalid color value ${e}.`)}catch(r){throw r}}function bh(e){try{let r;if(r=kc.exec(e))return[So(r[1]),nt(r[5]),nt(r[9]),_t(r[13])];if(r=Dc.exec(e))return[So(r[1]),nt(r[5]),nt(r[9]),1];throw new Error(`[seemly/hsva]: Invalid color value ${e}.`)}catch(r){throw r}}function Gr(e){try{let r;if(r=hh.exec(e))return[fr(r[1]),fr(r[2]),fr(r[3]),1];if(r=dh.exec(e))return[sr(r[1]),sr(r[5]),sr(r[9]),1];if(r=fh.exec(e))return[sr(r[1]),sr(r[5]),sr(r[9]),_t(r[13])];if(r=ph.exec(e))return[fr(r[1]+r[1]),fr(r[2]+r[2]),fr(r[3]+r[3]),1];if(r=gh.exec(e))return[fr(r[1]),fr(r[2]),fr(r[3]),_t(fr(r[4])/255)];if(r=mh.exec(e))return[fr(r[1]+r[1]),fr(r[2]+r[2]),fr(r[3]+r[3]),_t(fr(r[4]+r[4])/255)];if(e in gs)return Gr(gs[e]);if(Oc.test(e)||Mc.test(e)){const[t,n,o,i]=vh(e);return[...uh(t,n,o),i]}else if(Dc.test(e)||kc.test(e)){const[t,n,o,i]=bh(e);return[...ch(t,n,o),i]}throw new Error(`[seemly/rgba]: Invalid color value ${e}.`)}catch(r){throw r}}function Ch(e){return e>1?1:e<0?0:e}function Ii(e,r,t,n){return`rgba(${sr(e)}, ${sr(r)}, ${sr(t)}, ${Ch(n)})`}function ti(e,r,t,n,o){return sr((e*r*(1-n)+t*n)/o)}function ue(e,r){Array.isArray(e)||(e=Gr(e)),Array.isArray(r)||(r=Gr(r));const t=e[3],n=r[3],o=_t(t+n-t*n);return Ii(ti(e[0],t,r[0],n,o),ti(e[1],t,r[1],n,o),ti(e[2],t,r[2],n,o),o)}function le(e,r){const[t,n,o,i=1]=Array.isArray(e)?e:Gr(e);return typeof r.alpha=="number"?Ii(t,n,o,r.alpha):Ii(t,n,o,i)}function ze(e,r){const[t,n,o,i=1]=Array.isArray(e)?e:Gr(e),{lightness:a=1,alpha:s=1}=r;return Sh([t*a,n*a,o*a,i*s])}function _t(e){const r=Math.round(Number(e)*100)/100;return r>1?1:r<0?0:r}function So(e){const r=Math.round(Number(e));return r>=360||r<0?0:r}function sr(e){const r=Math.round(Number(e));return r>255?255:r<0?0:r}function nt(e){const r=Math.round(Number(e));return r>100?100:r<0?0:r}function Sh(e){const[r,t,n]=e;return 3 in e?`rgba(${sr(r)}, ${sr(t)}, ${sr(n)}, ${_t(e[3])})`:`rgba(${sr(r)}, ${sr(t)}, ${sr(n)}, 1)`}function Lc(e=8){return Math.random().toString(16).slice(2,2+e)}function xh(e){const r=De(!!e.value);if(r.value)return zt(r);const t=xt(e,n=>{n&&(r.value=!0,t())});return zt(r)}function Ri(e){const r=Ce(e),t=De(r.value);return xt(r,n=>{t.value=n}),typeof e=="function"?t:{__v_isRef:!0,get value(){return t.value},set value(n){e.set(n)}}}function _h(e,r){return xt(e,t=>{t!==void 0&&(r.value=t)}),Ce(()=>e.value===void 0?r.value:e.value)}function yh(){const e=De(!1);return Kt(()=>{e.value=!0}),zt(e)}function jx(e){return e}const Ph="@css-render/vue3-ssr";function Ah(e,r){return`<style cssr-id="${e}">
${r}
</style>`}function wh(e,r,t){const{styles:n,ids:o}=t;o.has(e)||n!==null&&(o.add(e),n.push(Ah(e,r)))}const Eh=typeof document<"u";function Fo(){if(Eh)return;const e=qe(Ph,null);if(e!==null)return{adapter:(r,t)=>wh(r,t,e),context:e}}function Th(e,r){console.error(`[naive/${e}]: ${r}`)}function Fc(e,r){throw new Error(`[naive/${e}]: ${r}`)}function fn(e,...r){if(Array.isArray(e))e.forEach(t=>fn(t,...r));else return e(...r)}function Ih(e,r=[],t){const n={};return Object.getOwnPropertyNames(e).forEach(i=>{r.includes(i)||(n[i]=e[i])}),Object.assign(n,t)}function Rh(e,...r){return typeof e=="function"?e(...r):typeof e=="string"?go(e):typeof e=="number"?go(String(e)):null}function Jt(e){return e.some(r=>Ut(r)?!(r.type===er||r.type===Ve&&!Jt(r.children)):!0)?e:null}function Ux(e,r){return e&&Jt(e())||r()}function vs(e,r,t){return e&&Jt(e(r))||t(r)}function Wx(e,r){const t=e&&Jt(e());return r(t||null)}function Oh(e,r,t){const n=e&&Jt(e(r));return t(n||null)}function Vx(e){return!(e&&Jt(e()))}const ct="n-config-provider",Oi="n";function No(e={},r={defaultBordered:!0}){const t=qe(ct,null);return{inlineThemeDisabled:t==null?void 0:t.inlineThemeDisabled,mergedRtlRef:t==null?void 0:t.mergedRtlRef,mergedComponentPropsRef:t==null?void 0:t.mergedComponentPropsRef,mergedBreakpointsRef:t==null?void 0:t.mergedBreakpointsRef,mergedBorderedRef:Ce(()=>{var n,o;const{bordered:i}=e;return i!==void 0?i:(o=(n=t==null?void 0:t.mergedBorderedRef.value)!==null&&n!==void 0?n:r.defaultBordered)!==null&&o!==void 0?o:!0}),mergedClsPrefixRef:t?t.mergedClsPrefixRef:Pl(Oi),namespaceRef:Ce(()=>t==null?void 0:t.mergedNamespaceRef.value)}}function Nc(e,r,t,n){t||Fc("useThemeClass","cssVarsRef is not passed");const o=qe(ct,null),i=o==null?void 0:o.mergedThemeHashRef,a=o==null?void 0:o.styleMountTarget,s=De(""),l=Fo();let c;const u=`__${e}`,d=()=>{let m=u;const p=r?r.value:void 0,g=i==null?void 0:i.value;g&&(m+=`-${g}`),p&&(m+=`-${p}`);const{themeOverrides:h,builtinThemeOverrides:b}=n;h&&(m+=`-${Rn(JSON.stringify(h))}`),b&&(m+=`-${Rn(JSON.stringify(b))}`),s.value=m,c=()=>{const v=t.value;let S="";for(const y in v)S+=`${y}: ${v[y]};`;we(`.${m}`,S).mount({id:m,ssr:l,parent:a}),c=void 0}};return ra(()=>{d()}),{themeClass:s,onRender:()=>{c==null||c()}}}var Bc=typeof global=="object"&&global&&global.Object===Object&&global,Dh=typeof self=="object"&&self&&self.Object===Object&&self,Qt=Bc||Dh||Function("return this")(),Gt=Qt.Symbol,Hc=Object.prototype,Mh=Hc.hasOwnProperty,kh=Hc.toString,cn=Gt?Gt.toStringTag:void 0;function Lh(e){var r=Mh.call(e,cn),t=e[cn];try{e[cn]=void 0;var n=!0}catch{}var o=kh.call(e);return n&&(r?e[cn]=t:delete e[cn]),o}var Fh=Object.prototype,Nh=Fh.toString;function Bh(e){return Nh.call(e)}var Hh="[object Null]",zh="[object Undefined]",bs=Gt?Gt.toStringTag:void 0;function $n(e){return e==null?e===void 0?zh:Hh:bs&&bs in Object(e)?Lh(e):Bh(e)}function Zt(e){return e!=null&&typeof e=="object"}var $h="[object Symbol]";function jh(e){return typeof e=="symbol"||Zt(e)&&$n(e)==$h}function Uh(e,r){for(var t=-1,n=e==null?0:e.length,o=Array(n);++t<n;)o[t]=r(e[t],t,e);return o}var xo=Array.isArray,Cs=Gt?Gt.prototype:void 0,Ss=Cs?Cs.toString:void 0;function zc(e){if(typeof e=="string")return e;if(xo(e))return Uh(e,zc)+"";if(jh(e))return Ss?Ss.call(e):"";var r=e+"";return r=="0"&&1/e==-1/0?"-0":r}function wt(e){var r=typeof e;return e!=null&&(r=="object"||r=="function")}function $c(e){return e}var Wh="[object AsyncFunction]",Vh="[object Function]",Gh="[object GeneratorFunction]",qh="[object Proxy]";function da(e){if(!wt(e))return!1;var r=$n(e);return r==Vh||r==Gh||r==Wh||r==qh}var ni=Qt["__core-js_shared__"],xs=(function(){var e=/[^.]+$/.exec(ni&&ni.keys&&ni.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""})();function Yh(e){return!!xs&&xs in e}var Kh=Function.prototype,Jh=Kh.toString;function Qh(e){if(e!=null){try{return Jh.call(e)}catch{}try{return e+""}catch{}}return""}var Zh=/[\\^$.*+?()[\]{}|]/g,Xh=/^\[object .+?Constructor\]$/,em=Function.prototype,rm=Object.prototype,tm=em.toString,nm=rm.hasOwnProperty,om=RegExp("^"+tm.call(nm).replace(Zh,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function im(e){if(!wt(e)||Yh(e))return!1;var r=da(e)?om:Xh;return r.test(Qh(e))}function am(e,r){return e==null?void 0:e[r]}function fa(e,r){var t=am(e,r);return im(t)?t:void 0}var _s=Object.create,sm=(function(){function e(){}return function(r){if(!wt(r))return{};if(_s)return _s(r);e.prototype=r;var t=new e;return e.prototype=void 0,t}})();function lm(e,r,t){switch(t.length){case 0:return e.call(r);case 1:return e.call(r,t[0]);case 2:return e.call(r,t[0],t[1]);case 3:return e.call(r,t[0],t[1],t[2])}return e.apply(r,t)}function cm(e,r){var t=-1,n=e.length;for(r||(r=Array(n));++t<n;)r[t]=e[t];return r}var um=800,dm=16,fm=Date.now;function pm(e){var r=0,t=0;return function(){var n=fm(),o=dm-(n-t);if(t=n,o>0){if(++r>=um)return arguments[0]}else r=0;return e.apply(void 0,arguments)}}function hm(e){return function(){return e}}var _o=(function(){try{var e=fa(Object,"defineProperty");return e({},"",{}),e}catch{}})(),mm=_o?function(e,r){return _o(e,"toString",{configurable:!0,enumerable:!1,value:hm(r),writable:!0})}:$c,gm=pm(mm),vm=9007199254740991,bm=/^(?:0|[1-9]\d*)$/;function jc(e,r){var t=typeof e;return r=r??vm,!!r&&(t=="number"||t!="symbol"&&bm.test(e))&&e>-1&&e%1==0&&e<r}function pa(e,r,t){r=="__proto__"&&_o?_o(e,r,{configurable:!0,enumerable:!0,value:t,writable:!0}):e[r]=t}function Bo(e,r){return e===r||e!==e&&r!==r}var Cm=Object.prototype,Sm=Cm.hasOwnProperty;function xm(e,r,t){var n=e[r];(!(Sm.call(e,r)&&Bo(n,t))||t===void 0&&!(r in e))&&pa(e,r,t)}function _m(e,r,t,n){var o=!t;t||(t={});for(var i=-1,a=r.length;++i<a;){var s=r[i],l=void 0;l===void 0&&(l=e[s]),o?pa(t,s,l):xm(t,s,l)}return t}var ys=Math.max;function ym(e,r,t){return r=ys(r===void 0?e.length-1:r,0),function(){for(var n=arguments,o=-1,i=ys(n.length-r,0),a=Array(i);++o<i;)a[o]=n[r+o];o=-1;for(var s=Array(r+1);++o<r;)s[o]=n[o];return s[r]=t(a),lm(e,this,s)}}function Pm(e,r){return gm(ym(e,r,$c),e+"")}var Am=9007199254740991;function Uc(e){return typeof e=="number"&&e>-1&&e%1==0&&e<=Am}function ha(e){return e!=null&&Uc(e.length)&&!da(e)}function wm(e,r,t){if(!wt(t))return!1;var n=typeof r;return(n=="number"?ha(t)&&jc(r,t.length):n=="string"&&r in t)?Bo(t[r],e):!1}function Em(e){return Pm(function(r,t){var n=-1,o=t.length,i=o>1?t[o-1]:void 0,a=o>2?t[2]:void 0;for(i=e.length>3&&typeof i=="function"?(o--,i):void 0,a&&wm(t[0],t[1],a)&&(i=o<3?void 0:i,o=1),r=Object(r);++n<o;){var s=t[n];s&&e(r,s,n,i)}return r})}var Tm=Object.prototype;function Wc(e){var r=e&&e.constructor,t=typeof r=="function"&&r.prototype||Tm;return e===t}function Im(e,r){for(var t=-1,n=Array(e);++t<e;)n[t]=r(t);return n}var Rm="[object Arguments]";function Ps(e){return Zt(e)&&$n(e)==Rm}var Vc=Object.prototype,Om=Vc.hasOwnProperty,Dm=Vc.propertyIsEnumerable,Di=Ps((function(){return arguments})())?Ps:function(e){return Zt(e)&&Om.call(e,"callee")&&!Dm.call(e,"callee")};function Mm(){return!1}var Gc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,As=Gc&&typeof module=="object"&&module&&!module.nodeType&&module,km=As&&As.exports===Gc,ws=km?Qt.Buffer:void 0,Lm=ws?ws.isBuffer:void 0,qc=Lm||Mm,Fm="[object Arguments]",Nm="[object Array]",Bm="[object Boolean]",Hm="[object Date]",zm="[object Error]",$m="[object Function]",jm="[object Map]",Um="[object Number]",Wm="[object Object]",Vm="[object RegExp]",Gm="[object Set]",qm="[object String]",Ym="[object WeakMap]",Km="[object ArrayBuffer]",Jm="[object DataView]",Qm="[object Float32Array]",Zm="[object Float64Array]",Xm="[object Int8Array]",eg="[object Int16Array]",rg="[object Int32Array]",tg="[object Uint8Array]",ng="[object Uint8ClampedArray]",og="[object Uint16Array]",ig="[object Uint32Array]",Oe={};Oe[Qm]=Oe[Zm]=Oe[Xm]=Oe[eg]=Oe[rg]=Oe[tg]=Oe[ng]=Oe[og]=Oe[ig]=!0;Oe[Fm]=Oe[Nm]=Oe[Km]=Oe[Bm]=Oe[Jm]=Oe[Hm]=Oe[zm]=Oe[$m]=Oe[jm]=Oe[Um]=Oe[Wm]=Oe[Vm]=Oe[Gm]=Oe[qm]=Oe[Ym]=!1;function ag(e){return Zt(e)&&Uc(e.length)&&!!Oe[$n(e)]}function sg(e){return function(r){return e(r)}}var Yc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,xn=Yc&&typeof module=="object"&&module&&!module.nodeType&&module,lg=xn&&xn.exports===Yc,oi=lg&&Bc.process,Es=(function(){try{var e=xn&&xn.require&&xn.require("util").types;return e||oi&&oi.binding&&oi.binding("util")}catch{}})(),Ts=Es&&Es.isTypedArray,Kc=Ts?sg(Ts):ag,cg=Object.prototype,ug=cg.hasOwnProperty;function dg(e,r){var t=xo(e),n=!t&&Di(e),o=!t&&!n&&qc(e),i=!t&&!n&&!o&&Kc(e),a=t||n||o||i,s=a?Im(e.length,String):[],l=s.length;for(var c in e)(r||ug.call(e,c))&&!(a&&(c=="length"||o&&(c=="offset"||c=="parent")||i&&(c=="buffer"||c=="byteLength"||c=="byteOffset")||jc(c,l)))&&s.push(c);return s}function fg(e,r){return function(t){return e(r(t))}}function pg(e){var r=[];if(e!=null)for(var t in Object(e))r.push(t);return r}var hg=Object.prototype,mg=hg.hasOwnProperty;function gg(e){if(!wt(e))return pg(e);var r=Wc(e),t=[];for(var n in e)n=="constructor"&&(r||!mg.call(e,n))||t.push(n);return t}function Jc(e){return ha(e)?dg(e,!0):gg(e)}var On=fa(Object,"create");function vg(){this.__data__=On?On(null):{},this.size=0}function bg(e){var r=this.has(e)&&delete this.__data__[e];return this.size-=r?1:0,r}var Cg="__lodash_hash_undefined__",Sg=Object.prototype,xg=Sg.hasOwnProperty;function _g(e){var r=this.__data__;if(On){var t=r[e];return t===Cg?void 0:t}return xg.call(r,e)?r[e]:void 0}var yg=Object.prototype,Pg=yg.hasOwnProperty;function Ag(e){var r=this.__data__;return On?r[e]!==void 0:Pg.call(r,e)}var wg="__lodash_hash_undefined__";function Eg(e,r){var t=this.__data__;return this.size+=this.has(e)?0:1,t[e]=On&&r===void 0?wg:r,this}function Pt(e){var r=-1,t=e==null?0:e.length;for(this.clear();++r<t;){var n=e[r];this.set(n[0],n[1])}}Pt.prototype.clear=vg;Pt.prototype.delete=bg;Pt.prototype.get=_g;Pt.prototype.has=Ag;Pt.prototype.set=Eg;function Tg(){this.__data__=[],this.size=0}function Ho(e,r){for(var t=e.length;t--;)if(Bo(e[t][0],r))return t;return-1}var Ig=Array.prototype,Rg=Ig.splice;function Og(e){var r=this.__data__,t=Ho(r,e);if(t<0)return!1;var n=r.length-1;return t==n?r.pop():Rg.call(r,t,1),--this.size,!0}function Dg(e){var r=this.__data__,t=Ho(r,e);return t<0?void 0:r[t][1]}function Mg(e){return Ho(this.__data__,e)>-1}function kg(e,r){var t=this.__data__,n=Ho(t,e);return n<0?(++this.size,t.push([e,r])):t[n][1]=r,this}function Yr(e){var r=-1,t=e==null?0:e.length;for(this.clear();++r<t;){var n=e[r];this.set(n[0],n[1])}}Yr.prototype.clear=Tg;Yr.prototype.delete=Og;Yr.prototype.get=Dg;Yr.prototype.has=Mg;Yr.prototype.set=kg;var Qc=fa(Qt,"Map");function Lg(){this.size=0,this.__data__={hash:new Pt,map:new(Qc||Yr),string:new Pt}}function Fg(e){var r=typeof e;return r=="string"||r=="number"||r=="symbol"||r=="boolean"?e!=="__proto__":e===null}function zo(e,r){var t=e.__data__;return Fg(r)?t[typeof r=="string"?"string":"hash"]:t.map}function Ng(e){var r=zo(this,e).delete(e);return this.size-=r?1:0,r}function Bg(e){return zo(this,e).get(e)}function Hg(e){return zo(this,e).has(e)}function zg(e,r){var t=zo(this,e),n=t.size;return t.set(e,r),this.size+=t.size==n?0:1,this}function Xt(e){var r=-1,t=e==null?0:e.length;for(this.clear();++r<t;){var n=e[r];this.set(n[0],n[1])}}Xt.prototype.clear=Lg;Xt.prototype.delete=Ng;Xt.prototype.get=Bg;Xt.prototype.has=Hg;Xt.prototype.set=zg;function $g(e){return e==null?"":zc(e)}var Zc=fg(Object.getPrototypeOf,Object),jg="[object Object]",Ug=Function.prototype,Wg=Object.prototype,Xc=Ug.toString,Vg=Wg.hasOwnProperty,Gg=Xc.call(Object);function qg(e){if(!Zt(e)||$n(e)!=jg)return!1;var r=Zc(e);if(r===null)return!0;var t=Vg.call(r,"constructor")&&r.constructor;return typeof t=="function"&&t instanceof t&&Xc.call(t)==Gg}function Yg(e,r,t){var n=-1,o=e.length;r<0&&(r=-r>o?0:o+r),t=t>o?o:t,t<0&&(t+=o),o=r>t?0:t-r>>>0,r>>>=0;for(var i=Array(o);++n<o;)i[n]=e[n+r];return i}function Kg(e,r,t){var n=e.length;return t=t===void 0?n:t,!r&&t>=n?e:Yg(e,r,t)}var Jg="\\ud800-\\udfff",Qg="\\u0300-\\u036f",Zg="\\ufe20-\\ufe2f",Xg="\\u20d0-\\u20ff",e0=Qg+Zg+Xg,r0="\\ufe0e\\ufe0f",t0="\\u200d",n0=RegExp("["+t0+Jg+e0+r0+"]");function eu(e){return n0.test(e)}function o0(e){return e.split("")}var ru="\\ud800-\\udfff",i0="\\u0300-\\u036f",a0="\\ufe20-\\ufe2f",s0="\\u20d0-\\u20ff",l0=i0+a0+s0,c0="\\ufe0e\\ufe0f",u0="["+ru+"]",Mi="["+l0+"]",ki="\\ud83c[\\udffb-\\udfff]",d0="(?:"+Mi+"|"+ki+")",tu="[^"+ru+"]",nu="(?:\\ud83c[\\udde6-\\uddff]){2}",ou="[\\ud800-\\udbff][\\udc00-\\udfff]",f0="\\u200d",iu=d0+"?",au="["+c0+"]?",p0="(?:"+f0+"(?:"+[tu,nu,ou].join("|")+")"+au+iu+")*",h0=au+iu+p0,m0="(?:"+[tu+Mi+"?",Mi,nu,ou,u0].join("|")+")",g0=RegExp(ki+"(?="+ki+")|"+m0+h0,"g");function v0(e){return e.match(g0)||[]}function b0(e){return eu(e)?v0(e):o0(e)}function C0(e){return function(r){r=$g(r);var t=eu(r)?b0(r):void 0,n=t?t[0]:r.charAt(0),o=t?Kg(t,1).join(""):r.slice(1);return n[e]()+o}}var S0=C0("toUpperCase");function x0(){this.__data__=new Yr,this.size=0}function _0(e){var r=this.__data__,t=r.delete(e);return this.size=r.size,t}function y0(e){return this.__data__.get(e)}function P0(e){return this.__data__.has(e)}var A0=200;function w0(e,r){var t=this.__data__;if(t instanceof Yr){var n=t.__data__;if(!Qc||n.length<A0-1)return n.push([e,r]),this.size=++t.size,this;t=this.__data__=new Xt(n)}return t.set(e,r),this.size=t.size,this}function en(e){var r=this.__data__=new Yr(e);this.size=r.size}en.prototype.clear=x0;en.prototype.delete=_0;en.prototype.get=y0;en.prototype.has=P0;en.prototype.set=w0;var su=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Is=su&&typeof module=="object"&&module&&!module.nodeType&&module,E0=Is&&Is.exports===su,Rs=E0?Qt.Buffer:void 0;Rs&&Rs.allocUnsafe;function T0(e,r){return e.slice()}var Os=Qt.Uint8Array;function I0(e){var r=new e.constructor(e.byteLength);return new Os(r).set(new Os(e)),r}function R0(e,r){var t=I0(e.buffer);return new e.constructor(t,e.byteOffset,e.length)}function O0(e){return typeof e.constructor=="function"&&!Wc(e)?sm(Zc(e)):{}}function D0(e){return function(r,t,n){for(var o=-1,i=Object(r),a=n(r),s=a.length;s--;){var l=a[++o];if(t(i[l],l,i)===!1)break}return r}}var M0=D0();function Li(e,r,t){(t!==void 0&&!Bo(e[r],t)||t===void 0&&!(r in e))&&pa(e,r,t)}function k0(e){return Zt(e)&&ha(e)}function Fi(e,r){if(!(r==="constructor"&&typeof e[r]=="function")&&r!="__proto__")return e[r]}function L0(e){return _m(e,Jc(e))}function F0(e,r,t,n,o,i,a){var s=Fi(e,t),l=Fi(r,t),c=a.get(l);if(c){Li(e,t,c);return}var u=i?i(s,l,t+"",e,r,a):void 0,d=u===void 0;if(d){var m=xo(l),p=!m&&qc(l),g=!m&&!p&&Kc(l);u=l,m||p||g?xo(s)?u=s:k0(s)?u=cm(s):p?(d=!1,u=T0(l)):g?(d=!1,u=R0(l)):u=[]:qg(l)||Di(l)?(u=s,Di(s)?u=L0(s):(!wt(s)||da(s))&&(u=O0(l))):d=!1}d&&(a.set(l,u),o(u,l,n,i,a),a.delete(l)),Li(e,t,u)}function lu(e,r,t,n,o){e!==r&&M0(r,function(i,a){if(o||(o=new en),wt(i))F0(e,r,a,t,lu,n,o);else{var s=n?n(Fi(e,a),i,a+"",e,r,o):void 0;s===void 0&&(s=i),Li(e,a,s)}},Jc)}var pn=Em(function(e,r,t){lu(e,r,t)});const Dn="naive-ui-style";function ma(e,r,t){if(!r)return;const n=Fo(),o=Ce(()=>{const{value:s}=r;if(!s)return;const l=s[e];if(l)return l}),i=qe(ct,null),a=()=>{ra(()=>{const{value:s}=t,l=`${s}${e}Rtl`;if(oh(l,n))return;const{value:c}=o;c&&c.style.mount({id:l,head:!0,anchorMetaName:Dn,props:{bPrefix:s?`.${s}-`:void 0},ssr:n,parent:i==null?void 0:i.styleMountTarget})})};return n?a():Oo(a),o}const jn={fontFamily:'v-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',fontFamilyMono:"v-mono, SFMono-Regular, Menlo, Consolas, Courier, monospace",fontWeight:"400",fontWeightStrong:"500",cubicBezierEaseInOut:"cubic-bezier(.4, 0, .2, 1)",cubicBezierEaseOut:"cubic-bezier(0, 0, .2, 1)",cubicBezierEaseIn:"cubic-bezier(.4, 0, 1, 1)",borderRadius:"3px",borderRadiusSmall:"2px",fontSize:"14px",fontSizeMini:"12px",fontSizeTiny:"12px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",lineHeight:"1.6",heightMini:"16px",heightTiny:"22px",heightSmall:"28px",heightMedium:"34px",heightLarge:"40px",heightHuge:"46px"},{fontSize:N0,fontFamily:B0,lineHeight:H0}=jn,cu=we("body",`
 margin: 0;
 font-size: ${N0};
 font-family: ${B0};
 line-height: ${H0};
 -webkit-text-size-adjust: 100%;
 -webkit-tap-highlight-color: transparent;
`,[we("input",`
 font-family: inherit;
 font-size: inherit;
 `)]);function ga(e,r,t){if(!r)return;const n=Fo(),o=qe(ct,null),i=()=>{const a=t.value;r.mount({id:a===void 0?e:a+e,head:!0,anchorMetaName:Dn,props:{bPrefix:a?`.${a}-`:void 0},ssr:n,parent:o==null?void 0:o.styleMountTarget}),o!=null&&o.preflightStyleDisabled||cu.mount({id:"n-global",head:!0,anchorMetaName:Dn,ssr:n,parent:o==null?void 0:o.styleMountTarget})};n?i():Oo(i)}function Un(e,r,t,n,o,i){const a=Fo(),s=qe(ct,null);if(t){const c=()=>{const u=i==null?void 0:i.value;t.mount({id:u===void 0?r:u+r,head:!0,props:{bPrefix:u?`.${u}-`:void 0},anchorMetaName:Dn,ssr:a,parent:s==null?void 0:s.styleMountTarget}),s!=null&&s.preflightStyleDisabled||cu.mount({id:"n-global",head:!0,anchorMetaName:Dn,ssr:a,parent:s==null?void 0:s.styleMountTarget})};a?c():Oo(c)}return Ce(()=>{var c;const{theme:{common:u,self:d,peers:m={}}={},themeOverrides:p={},builtinThemeOverrides:g={}}=o,{common:h,peers:b}=p,{common:v=void 0,[e]:{common:S=void 0,self:y=void 0,peers:A={}}={}}=(s==null?void 0:s.mergedThemeRef.value)||{},{common:w=void 0,[e]:M={}}=(s==null?void 0:s.mergedThemeOverridesRef.value)||{},{common:N,peers:$={}}=M,D=pn({},u||S||v||n.common,w,N,h),U=pn((c=d||y||n.self)===null||c===void 0?void 0:c(D),g,M,p);return{common:D,self:U,peers:pn({},n.peers,A,m),peerOverrides:pn({},g.peers,$,b)}})}Un.props={theme:Object,themeOverrides:Object,builtinThemeOverrides:Object};const z0=Xe("base-icon",`
 height: 1em;
 width: 1em;
 line-height: 1em;
 text-align: center;
 display: inline-block;
 position: relative;
 fill: currentColor;
`,[we("svg",`
 height: 1em;
 width: 1em;
 `)]),va=Ye({name:"BaseIcon",props:{role:String,ariaLabel:String,ariaDisabled:{type:Boolean,default:void 0},ariaHidden:{type:Boolean,default:void 0},clsPrefix:{type:String,required:!0},onClick:Function,onMousedown:Function,onMouseup:Function},setup(e){ga("-base-icon",z0,Fn(e,"clsPrefix"))},render(){return te("i",{class:`${this.clsPrefix}-base-icon`,onClick:this.onClick,onMousedown:this.onMousedown,onMouseup:this.onMouseup,role:this.role,"aria-label":this.ariaLabel,"aria-hidden":this.ariaHidden,"aria-disabled":this.ariaDisabled},this.$slots)}}),uu=Ye({name:"BaseIconSwitchTransition",setup(e,{slots:r}){const t=yh();return()=>te(bc,{name:"icon-switch-transition",appear:t.value},r)}});function Wn(e,r){const t=Ye({render(){return r()}});return Ye({name:S0(e),setup(){var n;const o=(n=qe(ct,null))===null||n===void 0?void 0:n.mergedIconsRef;return()=>{var i;const a=(i=o==null?void 0:o.value)===null||i===void 0?void 0:i[e];return a?a():te(t,null)}}})}const $0=Ye({name:"ChevronLeft",render(){return te("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},te("path",{d:"M10.3536 3.14645C10.5488 3.34171 10.5488 3.65829 10.3536 3.85355L6.20711 8L10.3536 12.1464C10.5488 12.3417 10.5488 12.6583 10.3536 12.8536C10.1583 13.0488 9.84171 13.0488 9.64645 12.8536L5.14645 8.35355C4.95118 8.15829 4.95118 7.84171 5.14645 7.64645L9.64645 3.14645C9.84171 2.95118 10.1583 2.95118 10.3536 3.14645Z",fill:"currentColor"}))}}),j0=Ye({name:"ChevronRight",render(){return te("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},te("path",{d:"M5.64645 3.14645C5.45118 3.34171 5.45118 3.65829 5.64645 3.85355L9.79289 8L5.64645 12.1464C5.45118 12.3417 5.45118 12.6583 5.64645 12.8536C5.84171 13.0488 6.15829 13.0488 6.35355 12.8536L10.8536 8.35355C11.0488 8.15829 11.0488 7.84171 10.8536 7.64645L6.35355 3.14645C6.15829 2.95118 5.84171 2.95118 5.64645 3.14645Z",fill:"currentColor"}))}}),U0=Wn("close",()=>te("svg",{viewBox:"0 0 12 12",version:"1.1",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0},te("g",{stroke:"none","stroke-width":"1",fill:"none","fill-rule":"evenodd"},te("g",{fill:"currentColor","fill-rule":"nonzero"},te("path",{d:"M2.08859116,2.2156945 L2.14644661,2.14644661 C2.32001296,1.97288026 2.58943736,1.95359511 2.7843055,2.08859116 L2.85355339,2.14644661 L6,5.293 L9.14644661,2.14644661 C9.34170876,1.95118446 9.65829124,1.95118446 9.85355339,2.14644661 C10.0488155,2.34170876 10.0488155,2.65829124 9.85355339,2.85355339 L6.707,6 L9.85355339,9.14644661 C10.0271197,9.32001296 10.0464049,9.58943736 9.91140884,9.7843055 L9.85355339,9.85355339 C9.67998704,10.0271197 9.41056264,10.0464049 9.2156945,9.91140884 L9.14644661,9.85355339 L6,6.707 L2.85355339,9.85355339 C2.65829124,10.0488155 2.34170876,10.0488155 2.14644661,9.85355339 C1.95118446,9.65829124 1.95118446,9.34170876 2.14644661,9.14644661 L5.293,6 L2.14644661,2.85355339 C1.97288026,2.67998704 1.95359511,2.41056264 2.08859116,2.2156945 L2.14644661,2.14644661 L2.08859116,2.2156945 Z"}))))),W0=Wn("error",()=>te("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M17.8838835,16.1161165 L17.7823881,16.0249942 C17.3266086,15.6583353 16.6733914,15.6583353 16.2176119,16.0249942 L16.1161165,16.1161165 L16.0249942,16.2176119 C15.6583353,16.6733914 15.6583353,17.3266086 16.0249942,17.7823881 L16.1161165,17.8838835 L22.233,24 L16.1161165,30.1161165 L16.0249942,30.2176119 C15.6583353,30.6733914 15.6583353,31.3266086 16.0249942,31.7823881 L16.1161165,31.8838835 L16.2176119,31.9750058 C16.6733914,32.3416647 17.3266086,32.3416647 17.7823881,31.9750058 L17.8838835,31.8838835 L24,25.767 L30.1161165,31.8838835 L30.2176119,31.9750058 C30.6733914,32.3416647 31.3266086,32.3416647 31.7823881,31.9750058 L31.8838835,31.8838835 L31.9750058,31.7823881 C32.3416647,31.3266086 32.3416647,30.6733914 31.9750058,30.2176119 L31.8838835,30.1161165 L25.767,24 L31.8838835,17.8838835 L31.9750058,17.7823881 C32.3416647,17.3266086 32.3416647,16.6733914 31.9750058,16.2176119 L31.8838835,16.1161165 L31.7823881,16.0249942 C31.3266086,15.6583353 30.6733914,15.6583353 30.2176119,16.0249942 L30.1161165,16.1161165 L24,22.233 L17.8838835,16.1161165 L17.7823881,16.0249942 L17.8838835,16.1161165 Z"}))))),V0=Wn("info",()=>te("svg",{viewBox:"0 0 28 28",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M14,2 C20.6274,2 26,7.37258 26,14 C26,20.6274 20.6274,26 14,26 C7.37258,26 2,20.6274 2,14 C2,7.37258 7.37258,2 14,2 Z M14,11 C13.4477,11 13,11.4477 13,12 L13,12 L13,20 C13,20.5523 13.4477,21 14,21 C14.5523,21 15,20.5523 15,20 L15,20 L15,12 C15,11.4477 14.5523,11 14,11 Z M14,6.75 C13.3096,6.75 12.75,7.30964 12.75,8 C12.75,8.69036 13.3096,9.25 14,9.25 C14.6904,9.25 15.25,8.69036 15.25,8 C15.25,7.30964 14.6904,6.75 14,6.75 Z"}))))),G0=Wn("success",()=>te("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M32.6338835,17.6161165 C32.1782718,17.1605048 31.4584514,17.1301307 30.9676119,17.5249942 L30.8661165,17.6161165 L20.75,27.732233 L17.1338835,24.1161165 C16.6457281,23.6279612 15.8542719,23.6279612 15.3661165,24.1161165 C14.9105048,24.5717282 14.8801307,25.2915486 15.2749942,25.7823881 L15.3661165,25.8838835 L19.8661165,30.3838835 C20.3217282,30.8394952 21.0415486,30.8698693 21.5323881,30.4750058 L21.6338835,30.3838835 L32.6338835,19.3838835 C33.1220388,18.8957281 33.1220388,18.1042719 32.6338835,17.6161165 Z"}))))),q0=Wn("warning",()=>te("svg",{viewBox:"0 0 24 24",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},te("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},te("g",{"fill-rule":"nonzero"},te("path",{d:"M12,2 C17.523,2 22,6.478 22,12 C22,17.522 17.523,22 12,22 C6.477,22 2,17.522 2,12 C2,6.478 6.477,2 12,2 Z M12.0018002,15.0037242 C11.450254,15.0037242 11.0031376,15.4508407 11.0031376,16.0023869 C11.0031376,16.553933 11.450254,17.0010495 12.0018002,17.0010495 C12.5533463,17.0010495 13.0004628,16.553933 13.0004628,16.0023869 C13.0004628,15.4508407 12.5533463,15.0037242 12.0018002,15.0037242 Z M11.99964,7 C11.4868042,7.00018474 11.0642719,7.38637706 11.0066858,7.8837365 L11,8.00036004 L11.0018003,13.0012393 L11.00857,13.117858 C11.0665141,13.6151758 11.4893244,14.0010638 12.0021602,14.0008793 C12.514996,14.0006946 12.9375283,13.6145023 12.9951144,13.1171428 L13.0018002,13.0005193 L13,7.99964009 L12.9932303,7.8830214 C12.9352861,7.38570354 12.5124758,6.99981552 11.99964,7 Z"}))))),{cubicBezierEaseInOut:Y0}=jn;function Ni({originalTransform:e="",left:r=0,top:t=0,transition:n=`all .3s ${Y0} !important`}={}){return[we("&.icon-switch-transition-enter-from, &.icon-switch-transition-leave-to",{transform:`${e} scale(0.75)`,left:r,top:t,opacity:0}),we("&.icon-switch-transition-enter-to, &.icon-switch-transition-leave-from",{transform:`scale(1) ${e}`,left:r,top:t,opacity:1}),we("&.icon-switch-transition-enter-active, &.icon-switch-transition-leave-active",{transformOrigin:"center",position:"absolute",left:r,top:t,transition:n})]}const K0=Xe("base-close",`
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
 `),we("&::before",`
 content: "";
 position: absolute;
 width: var(--n-close-size);
 height: var(--n-close-size);
 left: 50%;
 top: 50%;
 transform: translateY(-50%) translateX(-50%);
 transition: inherit;
 border-radius: inherit;
 `),Rc("disabled",[we("&:hover",`
 color: var(--n-close-icon-color-hover);
 `),we("&:hover::before",`
 background-color: var(--n-close-color-hover);
 `),we("&:focus::before",`
 background-color: var(--n-close-color-hover);
 `),we("&:active",`
 color: var(--n-close-icon-color-pressed);
 `),we("&:active::before",`
 background-color: var(--n-close-color-pressed);
 `)]),Je("disabled",`
 cursor: not-allowed;
 color: var(--n-close-icon-color-disabled);
 background-color: transparent;
 `),Je("round",[we("&::before",`
 border-radius: 50%;
 `)])]),J0=Ye({name:"BaseClose",props:{isButtonTag:{type:Boolean,default:!0},clsPrefix:{type:String,required:!0},disabled:{type:Boolean,default:void 0},focusable:{type:Boolean,default:!0},round:Boolean,onClick:Function,absolute:Boolean},setup(e){return ga("-base-close",K0,Fn(e,"clsPrefix")),()=>{const{clsPrefix:r,disabled:t,absolute:n,round:o,isButtonTag:i}=e;return te(i?"button":"div",{type:i?"button":void 0,tabindex:t||!e.focusable?-1:0,"aria-disabled":t,"aria-label":"close",role:i?void 0:"button",disabled:t,class:[`${r}-base-close`,n&&`${r}-base-close--absolute`,t&&`${r}-base-close--disabled`,o&&`${r}-base-close--round`],onMousedown:s=>{e.focusable||s.preventDefault()},onClick:e.onClick},te(va,{clsPrefix:r},{default:()=>te(U0,null)}))}}}),du=Ye({name:"FadeInExpandTransition",props:{appear:Boolean,group:Boolean,mode:String,onLeave:Function,onAfterLeave:Function,onAfterEnter:Function,width:Boolean,reverse:Boolean},setup(e,{slots:r}){function t(s){e.width?s.style.maxWidth=`${s.offsetWidth}px`:s.style.maxHeight=`${s.offsetHeight}px`,s.offsetWidth}function n(s){e.width?s.style.maxWidth="0":s.style.maxHeight="0",s.offsetWidth;const{onLeave:l}=e;l&&l()}function o(s){e.width?s.style.maxWidth="":s.style.maxHeight="";const{onAfterLeave:l}=e;l&&l()}function i(s){if(s.style.transition="none",e.width){const l=s.offsetWidth;s.style.maxWidth="0",s.offsetWidth,s.style.transition="",s.style.maxWidth=`${l}px`}else if(e.reverse)s.style.maxHeight=`${s.offsetHeight}px`,s.offsetHeight,s.style.transition="",s.style.maxHeight="0";else{const l=s.offsetHeight;s.style.maxHeight="0",s.offsetWidth,s.style.transition="",s.style.maxHeight=`${l}px`}s.offsetWidth}function a(s){var l;e.width?s.style.maxWidth="":e.reverse||(s.style.maxHeight=""),(l=e.onAfterEnter)===null||l===void 0||l.call(e)}return()=>{const{group:s,width:l,appear:c,mode:u}=e,d=s?wp:bc,m={name:l?"fade-in-width-expand-transition":"fade-in-height-expand-transition",appear:c,onEnter:i,onAfterEnter:a,onBeforeLeave:t,onLeave:n,onAfterLeave:o};return s||(m.mode=u),te(d,m,r)}}}),Q0=we([we("@keyframes rotator",`
 0% {
 -webkit-transform: rotate(0deg);
 transform: rotate(0deg);
 }
 100% {
 -webkit-transform: rotate(360deg);
 transform: rotate(360deg);
 }`),Xe("base-loading",`
 position: relative;
 line-height: 0;
 width: 1em;
 height: 1em;
 `,[Me("transition-wrapper",`
 position: absolute;
 width: 100%;
 height: 100%;
 `,[Ni()]),Me("placeholder",`
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 `,[Ni({left:"50%",top:"50%",originalTransform:"translateX(-50%) translateY(-50%)"})]),Me("container",`
 animation: rotator 3s linear infinite both;
 `,[Me("icon",`
 height: 1em;
 width: 1em;
 `)])])]),ii="1.6s",Z0={strokeWidth:{type:Number,default:28},stroke:{type:String,default:void 0}},X0=Ye({name:"BaseLoading",props:Object.assign({clsPrefix:{type:String,required:!0},show:{type:Boolean,default:!0},scale:{type:Number,default:1},radius:{type:Number,default:100}},Z0),setup(e){ga("-base-loading",Q0,Fn(e,"clsPrefix"))},render(){const{clsPrefix:e,radius:r,strokeWidth:t,stroke:n,scale:o}=this,i=r/o;return te("div",{class:`${e}-base-loading`,role:"img","aria-label":"loading"},te(uu,null,{default:()=>this.show?te("div",{key:"icon",class:`${e}-base-loading__transition-wrapper`},te("div",{class:`${e}-base-loading__container`},te("svg",{class:`${e}-base-loading__icon`,viewBox:`0 0 ${2*i} ${2*i}`,xmlns:"http://www.w3.org/2000/svg",style:{color:n}},te("g",null,te("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};270 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),te("circle",{class:`${e}-base-loading__icon`,fill:"none",stroke:"currentColor","stroke-width":t,"stroke-linecap":"round",cx:i,cy:i,r:r-t/2,"stroke-dasharray":5.67*r,"stroke-dashoffset":18.48*r},te("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};135 ${i} ${i};450 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),te("animate",{attributeName:"stroke-dashoffset",values:`${5.67*r};${1.42*r};${5.67*r}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"})))))):te("div",{key:"placeholder",class:`${e}-base-loading__placeholder`},this.$slots)}))}}),se={neutralBase:"#000",neutralInvertBase:"#fff",neutralTextBase:"#fff",neutralPopover:"rgb(72, 72, 78)",neutralCard:"rgb(24, 24, 28)",neutralModal:"rgb(44, 44, 50)",neutralBody:"rgb(16, 16, 20)",alpha1:"0.9",alpha2:"0.82",alpha3:"0.52",alpha4:"0.38",alpha5:"0.28",alphaClose:"0.52",alphaDisabled:"0.38",alphaDisabledInput:"0.06",alphaPending:"0.09",alphaTablePending:"0.06",alphaTableStriped:"0.05",alphaPressed:"0.05",alphaAvatar:"0.18",alphaRail:"0.2",alphaProgressRail:"0.12",alphaBorder:"0.24",alphaDivider:"0.09",alphaInput:"0.1",alphaAction:"0.06",alphaTab:"0.04",alphaScrollbar:"0.2",alphaScrollbarHover:"0.3",alphaCode:"0.12",alphaTag:"0.2",primaryHover:"#7fe7c4",primaryDefault:"#63e2b7",primaryActive:"#5acea7",primarySuppl:"rgb(42, 148, 125)",infoHover:"#8acbec",infoDefault:"#70c0e8",infoActive:"#66afd3",infoSuppl:"rgb(56, 137, 197)",errorHover:"#e98b8b",errorDefault:"#e88080",errorActive:"#e57272",errorSuppl:"rgb(208, 58, 82)",warningHover:"#f5d599",warningDefault:"#f2c97d",warningActive:"#e6c260",warningSuppl:"rgb(240, 138, 0)",successHover:"#7fe7c4",successDefault:"#63e2b7",successActive:"#5acea7",successSuppl:"rgb(42, 148, 125)"},e1=Gr(se.neutralBase),fu=Gr(se.neutralInvertBase),r1=`rgba(${fu.slice(0,3).join(", ")}, `;function xe(e){return`${r1+String(e)})`}function t1(e){const r=Array.from(fu);return r[3]=Number(e),ue(e1,r)}const X=Object.assign(Object.assign({name:"common"},jn),{baseColor:se.neutralBase,primaryColor:se.primaryDefault,primaryColorHover:se.primaryHover,primaryColorPressed:se.primaryActive,primaryColorSuppl:se.primarySuppl,infoColor:se.infoDefault,infoColorHover:se.infoHover,infoColorPressed:se.infoActive,infoColorSuppl:se.infoSuppl,successColor:se.successDefault,successColorHover:se.successHover,successColorPressed:se.successActive,successColorSuppl:se.successSuppl,warningColor:se.warningDefault,warningColorHover:se.warningHover,warningColorPressed:se.warningActive,warningColorSuppl:se.warningSuppl,errorColor:se.errorDefault,errorColorHover:se.errorHover,errorColorPressed:se.errorActive,errorColorSuppl:se.errorSuppl,textColorBase:se.neutralTextBase,textColor1:xe(se.alpha1),textColor2:xe(se.alpha2),textColor3:xe(se.alpha3),textColorDisabled:xe(se.alpha4),placeholderColor:xe(se.alpha4),placeholderColorDisabled:xe(se.alpha5),iconColor:xe(se.alpha4),iconColorDisabled:xe(se.alpha5),iconColorHover:xe(Number(se.alpha4)*1.25),iconColorPressed:xe(Number(se.alpha4)*.8),opacity1:se.alpha1,opacity2:se.alpha2,opacity3:se.alpha3,opacity4:se.alpha4,opacity5:se.alpha5,dividerColor:xe(se.alphaDivider),borderColor:xe(se.alphaBorder),closeIconColorHover:xe(Number(se.alphaClose)),closeIconColor:xe(Number(se.alphaClose)),closeIconColorPressed:xe(Number(se.alphaClose)),closeColorHover:"rgba(255, 255, 255, .12)",closeColorPressed:"rgba(255, 255, 255, .08)",clearColor:xe(se.alpha4),clearColorHover:ze(xe(se.alpha4),{alpha:1.25}),clearColorPressed:ze(xe(se.alpha4),{alpha:.8}),scrollbarColor:xe(se.alphaScrollbar),scrollbarColorHover:xe(se.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:xe(se.alphaProgressRail),railColor:xe(se.alphaRail),popoverColor:se.neutralPopover,tableColor:se.neutralCard,cardColor:se.neutralCard,modalColor:se.neutralModal,bodyColor:se.neutralBody,tagColor:t1(se.alphaTag),avatarColor:xe(se.alphaAvatar),invertedColor:se.neutralBase,inputColor:xe(se.alphaInput),codeColor:xe(se.alphaCode),tabColor:xe(se.alphaTab),actionColor:xe(se.alphaAction),tableHeaderColor:xe(se.alphaAction),hoverColor:xe(se.alphaPending),tableColorHover:xe(se.alphaTablePending),tableColorStriped:xe(se.alphaTableStriped),pressedColor:xe(se.alphaPressed),opacityDisabled:se.alphaDisabled,inputColorDisabled:xe(se.alphaDisabledInput),buttonColor2:"rgba(255, 255, 255, .08)",buttonColor2Hover:"rgba(255, 255, 255, .12)",buttonColor2Pressed:"rgba(255, 255, 255, .08)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .24), 0 3px 6px 0 rgba(0, 0, 0, .18), 0 5px 12px 4px rgba(0, 0, 0, .12)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .24), 0 6px 12px 0 rgba(0, 0, 0, .16), 0 9px 18px 8px rgba(0, 0, 0, .10)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),me={neutralBase:"#FFF",neutralInvertBase:"#000",neutralTextBase:"#000",neutralPopover:"#fff",neutralCard:"#fff",neutralModal:"#fff",neutralBody:"#fff",alpha1:"0.82",alpha2:"0.72",alpha3:"0.38",alpha4:"0.24",alpha5:"0.18",alphaClose:"0.6",alphaDisabled:"0.5",alphaAvatar:"0.2",alphaProgressRail:".08",alphaInput:"0",alphaScrollbar:"0.25",alphaScrollbarHover:"0.4",primaryHover:"#36ad6a",primaryDefault:"#18a058",primaryActive:"#0c7a43",primarySuppl:"#36ad6a",infoHover:"#4098fc",infoDefault:"#2080f0",infoActive:"#1060c9",infoSuppl:"#4098fc",errorHover:"#de576d",errorDefault:"#d03050",errorActive:"#ab1f3f",errorSuppl:"#de576d",warningHover:"#fcb040",warningDefault:"#f0a020",warningActive:"#c97c10",warningSuppl:"#fcb040",successHover:"#36ad6a",successDefault:"#18a058",successActive:"#0c7a43",successSuppl:"#36ad6a"},n1=Gr(me.neutralBase),pu=Gr(me.neutralInvertBase),o1=`rgba(${pu.slice(0,3).join(", ")}, `;function Ds(e){return`${o1+String(e)})`}function or(e){const r=Array.from(pu);return r[3]=Number(e),ue(n1,r)}const Kr=Object.assign(Object.assign({name:"common"},jn),{baseColor:me.neutralBase,primaryColor:me.primaryDefault,primaryColorHover:me.primaryHover,primaryColorPressed:me.primaryActive,primaryColorSuppl:me.primarySuppl,infoColor:me.infoDefault,infoColorHover:me.infoHover,infoColorPressed:me.infoActive,infoColorSuppl:me.infoSuppl,successColor:me.successDefault,successColorHover:me.successHover,successColorPressed:me.successActive,successColorSuppl:me.successSuppl,warningColor:me.warningDefault,warningColorHover:me.warningHover,warningColorPressed:me.warningActive,warningColorSuppl:me.warningSuppl,errorColor:me.errorDefault,errorColorHover:me.errorHover,errorColorPressed:me.errorActive,errorColorSuppl:me.errorSuppl,textColorBase:me.neutralTextBase,textColor1:"rgb(31, 34, 37)",textColor2:"rgb(51, 54, 57)",textColor3:"rgb(118, 124, 130)",textColorDisabled:or(me.alpha4),placeholderColor:or(me.alpha4),placeholderColorDisabled:or(me.alpha5),iconColor:or(me.alpha4),iconColorHover:ze(or(me.alpha4),{lightness:.75}),iconColorPressed:ze(or(me.alpha4),{lightness:.9}),iconColorDisabled:or(me.alpha5),opacity1:me.alpha1,opacity2:me.alpha2,opacity3:me.alpha3,opacity4:me.alpha4,opacity5:me.alpha5,dividerColor:"rgb(239, 239, 245)",borderColor:"rgb(224, 224, 230)",closeIconColor:or(Number(me.alphaClose)),closeIconColorHover:or(Number(me.alphaClose)),closeIconColorPressed:or(Number(me.alphaClose)),closeColorHover:"rgba(0, 0, 0, .09)",closeColorPressed:"rgba(0, 0, 0, .13)",clearColor:or(me.alpha4),clearColorHover:ze(or(me.alpha4),{lightness:.75}),clearColorPressed:ze(or(me.alpha4),{lightness:.9}),scrollbarColor:Ds(me.alphaScrollbar),scrollbarColorHover:Ds(me.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:or(me.alphaProgressRail),railColor:"rgb(219, 219, 223)",popoverColor:me.neutralPopover,tableColor:me.neutralCard,cardColor:me.neutralCard,modalColor:me.neutralModal,bodyColor:me.neutralBody,tagColor:"#eee",avatarColor:or(me.alphaAvatar),invertedColor:"rgb(0, 20, 40)",inputColor:or(me.alphaInput),codeColor:"rgb(244, 244, 248)",tabColor:"rgb(247, 247, 250)",actionColor:"rgb(250, 250, 252)",tableHeaderColor:"rgb(250, 250, 252)",hoverColor:"rgb(243, 243, 245)",tableColorHover:"rgba(0, 0, 100, 0.03)",tableColorStriped:"rgba(0, 0, 100, 0.02)",pressedColor:"rgb(237, 237, 239)",opacityDisabled:me.alphaDisabled,inputColorDisabled:"rgb(250, 250, 252)",buttonColor2:"rgba(46, 51, 56, .05)",buttonColor2Hover:"rgba(46, 51, 56, .09)",buttonColor2Pressed:"rgba(46, 51, 56, .13)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .08), 0 3px 6px 0 rgba(0, 0, 0, .06), 0 5px 12px 4px rgba(0, 0, 0, .04)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .12), 0 6px 16px 0 rgba(0, 0, 0, .08), 0 9px 28px 8px rgba(0, 0, 0, .05)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),i1={railInsetHorizontalBottom:"auto 2px 4px 2px",railInsetHorizontalTop:"4px 2px auto 2px",railInsetVerticalRight:"2px 4px 2px auto",railInsetVerticalLeft:"2px auto 2px 4px",railColor:"transparent"};function hu(e){const{scrollbarColor:r,scrollbarColorHover:t,scrollbarHeight:n,scrollbarWidth:o,scrollbarBorderRadius:i}=e;return Object.assign(Object.assign({},i1),{height:n,width:o,borderRadius:i,color:r,colorHover:t})}const mu={name:"Scrollbar",common:Kr,self:hu},lr={name:"Scrollbar",common:X,self:hu},a1={iconSizeTiny:"28px",iconSizeSmall:"34px",iconSizeMedium:"40px",iconSizeLarge:"46px",iconSizeHuge:"52px"};function gu(e){const{textColorDisabled:r,iconColor:t,textColor2:n,fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l}=e;return Object.assign(Object.assign({},a1),{fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l,textColor:r,iconColor:t,extraTextColor:n})}const vu={name:"Empty",common:Kr,self:gu},Et={name:"Empty",common:X,self:gu},s1={height:"calc(var(--n-option-height) * 7.6)",paddingTiny:"4px 0",paddingSmall:"4px 0",paddingMedium:"4px 0",paddingLarge:"4px 0",paddingHuge:"4px 0",optionPaddingTiny:"0 12px",optionPaddingSmall:"0 12px",optionPaddingMedium:"0 12px",optionPaddingLarge:"0 12px",optionPaddingHuge:"0 12px",loadingSize:"18px"};function bu(e){const{borderRadius:r,popoverColor:t,textColor3:n,dividerColor:o,textColor2:i,primaryColorPressed:a,textColorDisabled:s,primaryColor:l,opacityDisabled:c,hoverColor:u,fontSizeTiny:d,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,fontSizeHuge:h,heightTiny:b,heightSmall:v,heightMedium:S,heightLarge:y,heightHuge:A}=e;return Object.assign(Object.assign({},s1),{optionFontSizeTiny:d,optionFontSizeSmall:m,optionFontSizeMedium:p,optionFontSizeLarge:g,optionFontSizeHuge:h,optionHeightTiny:b,optionHeightSmall:v,optionHeightMedium:S,optionHeightLarge:y,optionHeightHuge:A,borderRadius:r,color:t,groupHeaderTextColor:n,actionDividerColor:o,optionTextColor:i,optionTextColorPressed:a,optionTextColorDisabled:s,optionTextColorActive:l,optionOpacityDisabled:c,optionCheckColor:l,optionColorPending:u,optionColorActive:"rgba(0, 0, 0, 0)",optionColorActivePending:u,actionTextColor:i,loadingColor:l})}const l1={name:"InternalSelectMenu",common:Kr,peers:{Scrollbar:mu,Empty:vu},self:bu},Vn={name:"InternalSelectMenu",common:X,peers:{Scrollbar:lr,Empty:Et},self:bu},c1={space:"6px",spaceArrow:"10px",arrowOffset:"10px",arrowOffsetVertical:"10px",arrowHeight:"6px",padding:"8px 14px"};function Cu(e){const{boxShadow2:r,popoverColor:t,textColor2:n,borderRadius:o,fontSize:i,dividerColor:a}=e;return Object.assign(Object.assign({},c1),{fontSize:i,borderRadius:o,color:t,dividerColor:a,textColor:n,boxShadow:r})}const u1={name:"Popover",common:Kr,peers:{Scrollbar:mu},self:Cu},Tt={name:"Popover",common:X,peers:{Scrollbar:lr},self:Cu},d1={closeIconSizeTiny:"12px",closeIconSizeSmall:"12px",closeIconSizeMedium:"14px",closeIconSizeLarge:"14px",closeSizeTiny:"16px",closeSizeSmall:"16px",closeSizeMedium:"18px",closeSizeLarge:"18px",padding:"0 7px",closeMargin:"0 0 0 4px"},Su={name:"Tag",common:X,self(e){const{textColor2:r,primaryColorHover:t,primaryColorPressed:n,primaryColor:o,infoColor:i,successColor:a,warningColor:s,errorColor:l,baseColor:c,borderColor:u,tagColor:d,opacityDisabled:m,closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:b,closeColorPressed:v,borderRadiusSmall:S,fontSizeMini:y,fontSizeTiny:A,fontSizeSmall:w,fontSizeMedium:M,heightMini:N,heightTiny:$,heightSmall:D,heightMedium:U,buttonColor2Hover:Z,buttonColor2Pressed:P,fontWeightStrong:B}=e;return Object.assign(Object.assign({},d1),{closeBorderRadius:S,heightTiny:N,heightSmall:$,heightMedium:D,heightLarge:U,borderRadius:S,opacityDisabled:m,fontSizeTiny:y,fontSizeSmall:A,fontSizeMedium:w,fontSizeLarge:M,fontWeightStrong:B,textColorCheckable:r,textColorHoverCheckable:r,textColorPressedCheckable:r,textColorChecked:c,colorCheckable:"#0000",colorHoverCheckable:Z,colorPressedCheckable:P,colorChecked:o,colorCheckedHover:t,colorCheckedPressed:n,border:`1px solid ${u}`,textColor:r,color:d,colorBordered:"#0000",closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:b,closeColorPressed:v,borderPrimary:`1px solid ${le(o,{alpha:.3})}`,textColorPrimary:o,colorPrimary:le(o,{alpha:.16}),colorBorderedPrimary:"#0000",closeIconColorPrimary:ze(o,{lightness:.7}),closeIconColorHoverPrimary:ze(o,{lightness:.7}),closeIconColorPressedPrimary:ze(o,{lightness:.7}),closeColorHoverPrimary:le(o,{alpha:.16}),closeColorPressedPrimary:le(o,{alpha:.12}),borderInfo:`1px solid ${le(i,{alpha:.3})}`,textColorInfo:i,colorInfo:le(i,{alpha:.16}),colorBorderedInfo:"#0000",closeIconColorInfo:ze(i,{alpha:.7}),closeIconColorHoverInfo:ze(i,{alpha:.7}),closeIconColorPressedInfo:ze(i,{alpha:.7}),closeColorHoverInfo:le(i,{alpha:.16}),closeColorPressedInfo:le(i,{alpha:.12}),borderSuccess:`1px solid ${le(a,{alpha:.3})}`,textColorSuccess:a,colorSuccess:le(a,{alpha:.16}),colorBorderedSuccess:"#0000",closeIconColorSuccess:ze(a,{alpha:.7}),closeIconColorHoverSuccess:ze(a,{alpha:.7}),closeIconColorPressedSuccess:ze(a,{alpha:.7}),closeColorHoverSuccess:le(a,{alpha:.16}),closeColorPressedSuccess:le(a,{alpha:.12}),borderWarning:`1px solid ${le(s,{alpha:.3})}`,textColorWarning:s,colorWarning:le(s,{alpha:.16}),colorBorderedWarning:"#0000",closeIconColorWarning:ze(s,{alpha:.7}),closeIconColorHoverWarning:ze(s,{alpha:.7}),closeIconColorPressedWarning:ze(s,{alpha:.7}),closeColorHoverWarning:le(s,{alpha:.16}),closeColorPressedWarning:le(s,{alpha:.11}),borderError:`1px solid ${le(l,{alpha:.3})}`,textColorError:l,colorError:le(l,{alpha:.16}),colorBorderedError:"#0000",closeIconColorError:ze(l,{alpha:.7}),closeIconColorHoverError:ze(l,{alpha:.7}),closeIconColorPressedError:ze(l,{alpha:.7}),closeColorHoverError:le(l,{alpha:.16}),closeColorPressedError:le(l,{alpha:.12})})}},xu={paddingSingle:"0 26px 0 12px",paddingMultiple:"3px 26px 0 12px",clearSize:"16px",arrowSize:"16px"},ba={name:"InternalSelection",common:X,peers:{Popover:Tt},self(e){const{borderRadius:r,textColor2:t,textColorDisabled:n,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:u,errorColorHover:d,iconColor:m,iconColorDisabled:p,clearColor:g,clearColorHover:h,clearColorPressed:b,placeholderColor:v,placeholderColorDisabled:S,fontSizeTiny:y,fontSizeSmall:A,fontSizeMedium:w,fontSizeLarge:M,heightTiny:N,heightSmall:$,heightMedium:D,heightLarge:U,fontWeight:Z}=e;return Object.assign(Object.assign({},xu),{fontWeight:Z,fontSizeTiny:y,fontSizeSmall:A,fontSizeMedium:w,fontSizeLarge:M,heightTiny:N,heightSmall:$,heightMedium:D,heightLarge:U,borderRadius:r,textColor:t,textColorDisabled:n,placeholderColor:v,placeholderColorDisabled:S,color:o,colorDisabled:i,colorActive:le(a,{alpha:.1}),border:"1px solid #0000",borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 8px 0 ${le(a,{alpha:.4})}`,boxShadowFocus:`0 0 8px 0 ${le(a,{alpha:.4})}`,caretColor:a,arrowColor:m,arrowColorDisabled:p,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,colorActiveWarning:le(l,{alpha:.1}),caretColorWarning:l,borderError:`1px solid ${u}`,borderHoverError:`1px solid ${d}`,borderActiveError:`1px solid ${u}`,borderFocusError:`1px solid ${d}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 8px 0 ${le(u,{alpha:.4})}`,boxShadowFocusError:`0 0 8px 0 ${le(u,{alpha:.4})}`,colorActiveError:le(u,{alpha:.1}),caretColorError:u,clearColor:g,clearColorHover:h,clearColorPressed:b})}};function f1(e){const{borderRadius:r,textColor2:t,textColorDisabled:n,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:u,errorColorHover:d,borderColor:m,iconColor:p,iconColorDisabled:g,clearColor:h,clearColorHover:b,clearColorPressed:v,placeholderColor:S,placeholderColorDisabled:y,fontSizeTiny:A,fontSizeSmall:w,fontSizeMedium:M,fontSizeLarge:N,heightTiny:$,heightSmall:D,heightMedium:U,heightLarge:Z,fontWeight:P}=e;return Object.assign(Object.assign({},xu),{fontSizeTiny:A,fontSizeSmall:w,fontSizeMedium:M,fontSizeLarge:N,heightTiny:$,heightSmall:D,heightMedium:U,heightLarge:Z,borderRadius:r,fontWeight:P,textColor:t,textColorDisabled:n,placeholderColor:S,placeholderColorDisabled:y,color:o,colorDisabled:i,colorActive:o,border:`1px solid ${m}`,borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 0 2px ${le(a,{alpha:.2})}`,boxShadowFocus:`0 0 0 2px ${le(a,{alpha:.2})}`,caretColor:a,arrowColor:p,arrowColorDisabled:g,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,boxShadowFocusWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,colorActiveWarning:o,caretColorWarning:l,borderError:`1px solid ${u}`,borderHoverError:`1px solid ${d}`,borderActiveError:`1px solid ${u}`,borderFocusError:`1px solid ${d}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 0 2px ${le(u,{alpha:.2})}`,boxShadowFocusError:`0 0 0 2px ${le(u,{alpha:.2})}`,colorActiveError:o,caretColorError:u,clearColor:h,clearColorHover:b,clearColorPressed:v})}const p1={name:"InternalSelection",common:Kr,peers:{Popover:u1},self:f1},h1={iconMargin:"11px 8px 0 12px",iconMarginRtl:"11px 12px 0 8px",iconSize:"24px",closeIconSize:"16px",closeSize:"20px",closeMargin:"13px 14px 0 0",closeMarginRtl:"13px 0 0 14px",padding:"13px"},m1={name:"Alert",common:X,self(e){const{lineHeight:r,borderRadius:t,fontWeightStrong:n,dividerColor:o,inputColor:i,textColor1:a,textColor2:s,closeColorHover:l,closeColorPressed:c,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,infoColorSuppl:p,successColorSuppl:g,warningColorSuppl:h,errorColorSuppl:b,fontSize:v}=e;return Object.assign(Object.assign({},h1),{fontSize:v,lineHeight:r,titleFontWeight:n,borderRadius:t,border:`1px solid ${o}`,color:i,titleTextColor:a,iconColor:s,contentTextColor:s,closeBorderRadius:t,closeColorHover:l,closeColorPressed:c,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,borderInfo:`1px solid ${le(p,{alpha:.35})}`,colorInfo:le(p,{alpha:.25}),titleTextColorInfo:a,iconColorInfo:p,contentTextColorInfo:s,closeColorHoverInfo:l,closeColorPressedInfo:c,closeIconColorInfo:u,closeIconColorHoverInfo:d,closeIconColorPressedInfo:m,borderSuccess:`1px solid ${le(g,{alpha:.35})}`,colorSuccess:le(g,{alpha:.25}),titleTextColorSuccess:a,iconColorSuccess:g,contentTextColorSuccess:s,closeColorHoverSuccess:l,closeColorPressedSuccess:c,closeIconColorSuccess:u,closeIconColorHoverSuccess:d,closeIconColorPressedSuccess:m,borderWarning:`1px solid ${le(h,{alpha:.35})}`,colorWarning:le(h,{alpha:.25}),titleTextColorWarning:a,iconColorWarning:h,contentTextColorWarning:s,closeColorHoverWarning:l,closeColorPressedWarning:c,closeIconColorWarning:u,closeIconColorHoverWarning:d,closeIconColorPressedWarning:m,borderError:`1px solid ${le(b,{alpha:.35})}`,colorError:le(b,{alpha:.25}),titleTextColorError:a,iconColorError:b,contentTextColorError:s,closeColorHoverError:l,closeColorPressedError:c,closeIconColorError:u,closeIconColorHoverError:d,closeIconColorPressedError:m})}},{cubicBezierEaseInOut:Tr,cubicBezierEaseOut:g1,cubicBezierEaseIn:v1}=jn;function _u({overflow:e="hidden",duration:r=".3s",originalTransition:t="",leavingDelay:n="0s",foldPadding:o=!1,enterToProps:i=void 0,leaveToProps:a=void 0,reverse:s=!1}={}){const l=s?"leave":"enter",c=s?"enter":"leave";return[we(`&.fade-in-height-expand-transition-${c}-from,
 &.fade-in-height-expand-transition-${l}-to`,Object.assign(Object.assign({},i),{opacity:1})),we(`&.fade-in-height-expand-transition-${c}-to,
 &.fade-in-height-expand-transition-${l}-from`,Object.assign(Object.assign({},a),{opacity:0,marginTop:"0 !important",marginBottom:"0 !important",paddingTop:o?"0 !important":void 0,paddingBottom:o?"0 !important":void 0})),we(`&.fade-in-height-expand-transition-${c}-active`,`
 overflow: ${e};
 transition:
 max-height ${r} ${Tr} ${n},
 opacity ${r} ${g1} ${n},
 margin-top ${r} ${Tr} ${n},
 margin-bottom ${r} ${Tr} ${n},
 padding-top ${r} ${Tr} ${n},
 padding-bottom ${r} ${Tr} ${n}
 ${t?`,${t}`:""}
 `),we(`&.fade-in-height-expand-transition-${l}-active`,`
 overflow: ${e};
 transition:
 max-height ${r} ${Tr},
 opacity ${r} ${v1},
 margin-top ${r} ${Tr},
 margin-bottom ${r} ${Tr},
 padding-top ${r} ${Tr},
 padding-bottom ${r} ${Tr}
 ${t?`,${t}`:""}
 `)]}const b1={linkFontSize:"13px",linkPadding:"0 0 0 16px",railWidth:"4px"};function C1(e){const{borderRadius:r,railColor:t,primaryColor:n,primaryColorHover:o,primaryColorPressed:i,textColor2:a}=e;return Object.assign(Object.assign({},b1),{borderRadius:r,railColor:t,railColorActive:n,linkColor:le(n,{alpha:.15}),linkTextColor:a,linkTextColorHover:o,linkTextColorPressed:i,linkTextColorActive:n})}const S1={name:"Anchor",common:X,self:C1},x1={paddingTiny:"0 8px",paddingSmall:"0 10px",paddingMedium:"0 12px",paddingLarge:"0 14px",clearSize:"16px"};function _1(e){const{textColor2:r,textColor3:t,textColorDisabled:n,primaryColor:o,primaryColorHover:i,inputColor:a,inputColorDisabled:s,warningColor:l,warningColorHover:c,errorColor:u,errorColorHover:d,borderRadius:m,lineHeight:p,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:b,fontSizeLarge:v,heightTiny:S,heightSmall:y,heightMedium:A,heightLarge:w,clearColor:M,clearColorHover:N,clearColorPressed:$,placeholderColor:D,placeholderColorDisabled:U,iconColor:Z,iconColorDisabled:P,iconColorHover:B,iconColorPressed:C,fontWeight:W}=e;return Object.assign(Object.assign({},x1),{fontWeight:W,countTextColorDisabled:n,countTextColor:t,heightTiny:S,heightSmall:y,heightMedium:A,heightLarge:w,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:b,fontSizeLarge:v,lineHeight:p,lineHeightTextarea:p,borderRadius:m,iconSize:"16px",groupLabelColor:a,textColor:r,textColorDisabled:n,textDecorationColor:r,groupLabelTextColor:r,caretColor:o,placeholderColor:D,placeholderColorDisabled:U,color:a,colorDisabled:s,colorFocus:le(o,{alpha:.1}),groupLabelBorder:"1px solid #0000",border:"1px solid #0000",borderHover:`1px solid ${i}`,borderDisabled:"1px solid #0000",borderFocus:`1px solid ${i}`,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`,loadingColor:o,loadingColorWarning:l,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,colorFocusWarning:le(l,{alpha:.1}),borderFocusWarning:`1px solid ${c}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.3})}`,caretColorWarning:l,loadingColorError:u,borderError:`1px solid ${u}`,borderHoverError:`1px solid ${d}`,colorFocusError:le(u,{alpha:.1}),borderFocusError:`1px solid ${d}`,boxShadowFocusError:`0 0 8px 0 ${le(u,{alpha:.3})}`,caretColorError:u,clearColor:M,clearColorHover:N,clearColorPressed:$,iconColor:Z,iconColorDisabled:P,iconColorHover:B,iconColorPressed:C,suffixTextColor:r})}const br={name:"Input",common:X,peers:{Scrollbar:lr},self:_1};function y1(e){const{boxShadow2:r}=e;return{menuBoxShadow:r}}const P1={name:"AutoComplete",common:X,peers:{InternalSelectMenu:Vn,Input:br},self:y1};function A1(e){const{borderRadius:r,avatarColor:t,cardColor:n,fontSize:o,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,modalColor:u,popoverColor:d}=e;return{borderRadius:r,fontSize:o,border:`2px solid ${n}`,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,color:ue(n,t),colorModal:ue(u,t),colorPopover:ue(d,t)}}const yu={name:"Avatar",common:X,self:A1};function w1(){return{gap:"-12px"}}const E1={name:"AvatarGroup",common:X,peers:{Avatar:yu},self:w1},T1={width:"44px",height:"44px",borderRadius:"22px",iconSize:"26px"},I1={name:"BackTop",common:X,self(e){const{popoverColor:r,textColor2:t,primaryColorHover:n,primaryColorPressed:o}=e;return Object.assign(Object.assign({},T1),{color:r,textColor:t,iconColor:t,iconColorHover:n,iconColorPressed:o,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)"})}},R1={name:"Badge",common:X,self(e){const{errorColorSuppl:r,infoColorSuppl:t,successColorSuppl:n,warningColorSuppl:o,fontFamily:i}=e;return{color:r,colorInfo:t,colorSuccess:n,colorError:r,colorWarning:o,fontSize:"12px",fontFamily:i}}},O1={fontWeightActive:"400"};function D1(e){const{fontSize:r,textColor3:t,textColor2:n,borderRadius:o,buttonColor2Hover:i,buttonColor2Pressed:a}=e;return Object.assign(Object.assign({},O1),{fontSize:r,itemLineHeight:"1.25",itemTextColor:t,itemTextColorHover:n,itemTextColorPressed:n,itemTextColorActive:n,itemBorderRadius:o,itemColorHover:i,itemColorPressed:a,separatorColor:t})}const M1={name:"Breadcrumb",common:X,self:D1},k1={paddingTiny:"0 6px",paddingSmall:"0 10px",paddingMedium:"0 14px",paddingLarge:"0 18px",paddingRoundTiny:"0 10px",paddingRoundSmall:"0 14px",paddingRoundMedium:"0 18px",paddingRoundLarge:"0 22px",iconMarginTiny:"6px",iconMarginSmall:"6px",iconMarginMedium:"6px",iconMarginLarge:"6px",iconSizeTiny:"14px",iconSizeSmall:"18px",iconSizeMedium:"18px",iconSizeLarge:"20px",rippleDuration:".6s"};function Pu(e){const{heightTiny:r,heightSmall:t,heightMedium:n,heightLarge:o,borderRadius:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:u,textColor2:d,textColor3:m,primaryColorHover:p,primaryColorPressed:g,borderColor:h,primaryColor:b,baseColor:v,infoColor:S,infoColorHover:y,infoColorPressed:A,successColor:w,successColorHover:M,successColorPressed:N,warningColor:$,warningColorHover:D,warningColorPressed:U,errorColor:Z,errorColorHover:P,errorColorPressed:B,fontWeight:C,buttonColor2:W,buttonColor2Hover:ae,buttonColor2Pressed:q,fontWeightStrong:ne}=e;return Object.assign(Object.assign({},k1),{heightTiny:r,heightSmall:t,heightMedium:n,heightLarge:o,borderRadiusTiny:i,borderRadiusSmall:i,borderRadiusMedium:i,borderRadiusLarge:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:u,colorOpacitySecondary:"0.16",colorOpacitySecondaryHover:"0.22",colorOpacitySecondaryPressed:"0.28",colorSecondary:W,colorSecondaryHover:ae,colorSecondaryPressed:q,colorTertiary:W,colorTertiaryHover:ae,colorTertiaryPressed:q,colorQuaternary:"#0000",colorQuaternaryHover:ae,colorQuaternaryPressed:q,color:"#0000",colorHover:"#0000",colorPressed:"#0000",colorFocus:"#0000",colorDisabled:"#0000",textColor:d,textColorTertiary:m,textColorHover:p,textColorPressed:g,textColorFocus:p,textColorDisabled:d,textColorText:d,textColorTextHover:p,textColorTextPressed:g,textColorTextFocus:p,textColorTextDisabled:d,textColorGhost:d,textColorGhostHover:p,textColorGhostPressed:g,textColorGhostFocus:p,textColorGhostDisabled:d,border:`1px solid ${h}`,borderHover:`1px solid ${p}`,borderPressed:`1px solid ${g}`,borderFocus:`1px solid ${p}`,borderDisabled:`1px solid ${h}`,rippleColor:b,colorPrimary:b,colorHoverPrimary:p,colorPressedPrimary:g,colorFocusPrimary:p,colorDisabledPrimary:b,textColorPrimary:v,textColorHoverPrimary:v,textColorPressedPrimary:v,textColorFocusPrimary:v,textColorDisabledPrimary:v,textColorTextPrimary:b,textColorTextHoverPrimary:p,textColorTextPressedPrimary:g,textColorTextFocusPrimary:p,textColorTextDisabledPrimary:d,textColorGhostPrimary:b,textColorGhostHoverPrimary:p,textColorGhostPressedPrimary:g,textColorGhostFocusPrimary:p,textColorGhostDisabledPrimary:b,borderPrimary:`1px solid ${b}`,borderHoverPrimary:`1px solid ${p}`,borderPressedPrimary:`1px solid ${g}`,borderFocusPrimary:`1px solid ${p}`,borderDisabledPrimary:`1px solid ${b}`,rippleColorPrimary:b,colorInfo:S,colorHoverInfo:y,colorPressedInfo:A,colorFocusInfo:y,colorDisabledInfo:S,textColorInfo:v,textColorHoverInfo:v,textColorPressedInfo:v,textColorFocusInfo:v,textColorDisabledInfo:v,textColorTextInfo:S,textColorTextHoverInfo:y,textColorTextPressedInfo:A,textColorTextFocusInfo:y,textColorTextDisabledInfo:d,textColorGhostInfo:S,textColorGhostHoverInfo:y,textColorGhostPressedInfo:A,textColorGhostFocusInfo:y,textColorGhostDisabledInfo:S,borderInfo:`1px solid ${S}`,borderHoverInfo:`1px solid ${y}`,borderPressedInfo:`1px solid ${A}`,borderFocusInfo:`1px solid ${y}`,borderDisabledInfo:`1px solid ${S}`,rippleColorInfo:S,colorSuccess:w,colorHoverSuccess:M,colorPressedSuccess:N,colorFocusSuccess:M,colorDisabledSuccess:w,textColorSuccess:v,textColorHoverSuccess:v,textColorPressedSuccess:v,textColorFocusSuccess:v,textColorDisabledSuccess:v,textColorTextSuccess:w,textColorTextHoverSuccess:M,textColorTextPressedSuccess:N,textColorTextFocusSuccess:M,textColorTextDisabledSuccess:d,textColorGhostSuccess:w,textColorGhostHoverSuccess:M,textColorGhostPressedSuccess:N,textColorGhostFocusSuccess:M,textColorGhostDisabledSuccess:w,borderSuccess:`1px solid ${w}`,borderHoverSuccess:`1px solid ${M}`,borderPressedSuccess:`1px solid ${N}`,borderFocusSuccess:`1px solid ${M}`,borderDisabledSuccess:`1px solid ${w}`,rippleColorSuccess:w,colorWarning:$,colorHoverWarning:D,colorPressedWarning:U,colorFocusWarning:D,colorDisabledWarning:$,textColorWarning:v,textColorHoverWarning:v,textColorPressedWarning:v,textColorFocusWarning:v,textColorDisabledWarning:v,textColorTextWarning:$,textColorTextHoverWarning:D,textColorTextPressedWarning:U,textColorTextFocusWarning:D,textColorTextDisabledWarning:d,textColorGhostWarning:$,textColorGhostHoverWarning:D,textColorGhostPressedWarning:U,textColorGhostFocusWarning:D,textColorGhostDisabledWarning:$,borderWarning:`1px solid ${$}`,borderHoverWarning:`1px solid ${D}`,borderPressedWarning:`1px solid ${U}`,borderFocusWarning:`1px solid ${D}`,borderDisabledWarning:`1px solid ${$}`,rippleColorWarning:$,colorError:Z,colorHoverError:P,colorPressedError:B,colorFocusError:P,colorDisabledError:Z,textColorError:v,textColorHoverError:v,textColorPressedError:v,textColorFocusError:v,textColorDisabledError:v,textColorTextError:Z,textColorTextHoverError:P,textColorTextPressedError:B,textColorTextFocusError:P,textColorTextDisabledError:d,textColorGhostError:Z,textColorGhostHoverError:P,textColorGhostPressedError:B,textColorGhostFocusError:P,textColorGhostDisabledError:Z,borderError:`1px solid ${Z}`,borderHoverError:`1px solid ${P}`,borderPressedError:`1px solid ${B}`,borderFocusError:`1px solid ${P}`,borderDisabledError:`1px solid ${Z}`,rippleColorError:Z,waveOpacity:"0.6",fontWeight:C,fontWeightStrong:ne})}const Gx={common:Kr,self:Pu},hr={name:"Button",common:X,self(e){const r=Pu(e);return r.waveOpacity="0.8",r.colorOpacitySecondary="0.16",r.colorOpacitySecondaryHover="0.2",r.colorOpacitySecondaryPressed="0.12",r}},L1={titleFontSize:"22px"};function F1(e){const{borderRadius:r,fontSize:t,lineHeight:n,textColor2:o,textColor1:i,textColorDisabled:a,dividerColor:s,fontWeightStrong:l,primaryColor:c,baseColor:u,hoverColor:d,cardColor:m,modalColor:p,popoverColor:g}=e;return Object.assign(Object.assign({},L1),{borderRadius:r,borderColor:ue(m,s),borderColorModal:ue(p,s),borderColorPopover:ue(g,s),textColor:o,titleFontWeight:l,titleTextColor:i,dayTextColor:a,fontSize:t,lineHeight:n,dateColorCurrent:c,dateTextColorCurrent:u,cellColorHover:ue(m,d),cellColorHoverModal:ue(p,d),cellColorHoverPopover:ue(g,d),cellColor:m,cellColorModal:p,cellColorPopover:g,barColor:c})}const N1={name:"Calendar",common:X,peers:{Button:hr},self:F1},B1={paddingSmall:"12px 16px 12px",paddingMedium:"19px 24px 20px",paddingLarge:"23px 32px 24px",paddingHuge:"27px 40px 28px",titleFontSizeSmall:"16px",titleFontSizeMedium:"18px",titleFontSizeLarge:"18px",titleFontSizeHuge:"18px",closeIconSize:"18px",closeSize:"22px"};function H1(e){const{primaryColor:r,borderRadius:t,lineHeight:n,fontSize:o,cardColor:i,textColor2:a,textColor1:s,dividerColor:l,fontWeightStrong:c,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,closeColorHover:p,closeColorPressed:g,modalColor:h,boxShadow1:b,popoverColor:v,actionColor:S}=e;return Object.assign(Object.assign({},B1),{lineHeight:n,color:i,colorModal:h,colorPopover:v,colorTarget:r,colorEmbedded:S,colorEmbeddedModal:S,colorEmbeddedPopover:S,textColor:a,titleTextColor:s,borderColor:l,actionColor:S,titleFontWeight:c,closeColorHover:p,closeColorPressed:g,closeBorderRadius:t,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,fontSizeSmall:o,fontSizeMedium:o,fontSizeLarge:o,fontSizeHuge:o,boxShadow:b,borderRadius:t})}const Au={name:"Card",common:X,self(e){const r=H1(e),{cardColor:t,modalColor:n,popoverColor:o}=e;return r.colorEmbedded=t,r.colorEmbeddedModal=n,r.colorEmbeddedPopover=o,r}};function z1(){return{dotSize:"8px",dotColor:"rgba(255, 255, 255, .3)",dotColorActive:"rgba(255, 255, 255, 1)",dotColorFocus:"rgba(255, 255, 255, .5)",dotLineWidth:"16px",dotLineWidthActive:"24px",arrowColor:"#eee"}}const $1={name:"Carousel",common:X,self:z1},j1={sizeSmall:"14px",sizeMedium:"16px",sizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"};function U1(e){const{baseColor:r,inputColorDisabled:t,cardColor:n,modalColor:o,popoverColor:i,textColorDisabled:a,borderColor:s,primaryColor:l,textColor2:c,fontSizeSmall:u,fontSizeMedium:d,fontSizeLarge:m,borderRadiusSmall:p,lineHeight:g}=e;return Object.assign(Object.assign({},j1),{labelLineHeight:g,fontSizeSmall:u,fontSizeMedium:d,fontSizeLarge:m,borderRadius:p,color:r,colorChecked:l,colorDisabled:t,colorDisabledChecked:t,colorTableHeader:n,colorTableHeaderModal:o,colorTableHeaderPopover:i,checkMarkColor:r,checkMarkColorDisabled:a,checkMarkColorDisabledChecked:a,border:`1px solid ${s}`,borderDisabled:`1px solid ${s}`,borderDisabledChecked:`1px solid ${s}`,borderChecked:`1px solid ${l}`,borderFocus:`1px solid ${l}`,boxShadowFocus:`0 0 0 2px ${le(l,{alpha:.3})}`,textColor:c,textColorDisabled:a})}const rn={name:"Checkbox",common:X,self(e){const{cardColor:r}=e,t=U1(e);return t.color="#0000",t.checkMarkColor=r,t}};function W1(e){const{borderRadius:r,boxShadow2:t,popoverColor:n,textColor2:o,textColor3:i,primaryColor:a,textColorDisabled:s,dividerColor:l,hoverColor:c,fontSizeMedium:u,heightMedium:d}=e;return{menuBorderRadius:r,menuColor:n,menuBoxShadow:t,menuDividerColor:l,menuHeight:"calc(var(--n-option-height) * 6.6)",optionArrowColor:i,optionHeight:d,optionFontSize:u,optionColorHover:c,optionTextColor:o,optionTextColorActive:a,optionTextColorDisabled:s,optionCheckMarkColor:a,loadingColor:a,columnWidth:"180px"}}const V1={name:"Cascader",common:X,peers:{InternalSelectMenu:Vn,InternalSelection:ba,Scrollbar:lr,Checkbox:rn,Empty:vu},self:W1},wu={name:"Code",common:X,self(e){const{textColor2:r,fontSize:t,fontWeightStrong:n,textColor3:o}=e;return{textColor:r,fontSize:t,fontWeightStrong:n,"mono-3":"#5c6370","hue-1":"#56b6c2","hue-2":"#61aeee","hue-3":"#c678dd","hue-4":"#98c379","hue-5":"#e06c75","hue-5-2":"#be5046","hue-6":"#d19a66","hue-6-2":"#e6c07b",lineNumberTextColor:o}}};function Eu(e){const{fontWeight:r,textColor1:t,textColor2:n,textColorDisabled:o,dividerColor:i,fontSize:a}=e;return{titleFontSize:a,titleFontWeight:r,dividerColor:i,titleTextColor:t,titleTextColorDisabled:o,fontSize:a,textColor:n,arrowColor:n,arrowColorDisabled:o,itemMargin:"16px 0 0 0",titlePadding:"16px 0 0 0"}}const G1={common:Kr,self:Eu},q1={name:"Collapse",common:X,self:Eu},Y1=Xe("collapse","width: 100%;",[Xe("collapse-item",`
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 margin: var(--n-item-margin);
 `,[Je("disabled",[Me("header","cursor: not-allowed;",[Me("header-main",`
 color: var(--n-title-text-color-disabled);
 `),Xe("collapse-item-arrow",`
 color: var(--n-arrow-color-disabled);
 `)])]),Xe("collapse-item","margin-left: 32px;"),we("&:first-child","margin-top: 0;"),we("&:first-child >",[Me("header","padding-top: 0;")]),Je("left-arrow-placement",[Me("header",[Xe("collapse-item-arrow","margin-right: 4px;")])]),Je("right-arrow-placement",[Me("header",[Xe("collapse-item-arrow","margin-left: 4px;")])]),Me("content-wrapper",[Me("content-inner","padding-top: 16px;"),_u({duration:"0.15s"})]),Je("active",[Me("header",[Je("active",[Xe("collapse-item-arrow","transform: rotate(90deg);")])])]),we("&:not(:first-child)","border-top: 1px solid var(--n-divider-color);"),Rc("disabled",[Je("trigger-area-main",[Me("header",[Me("header-main","cursor: pointer;"),Xe("collapse-item-arrow","cursor: default;")])]),Je("trigger-area-arrow",[Me("header",[Xe("collapse-item-arrow","cursor: pointer;")])]),Je("trigger-area-extra",[Me("header",[Me("header-extra","cursor: pointer;")])])]),Me("header",`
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
 `),Xe("collapse-item-arrow",`
 display: flex;
 transition:
 transform .15s var(--n-bezier),
 color .3s var(--n-bezier);
 font-size: 18px;
 color: var(--n-arrow-color);
 `)])])]),K1=Object.assign(Object.assign({},Un.props),{defaultExpandedNames:{type:[Array,String],default:null},expandedNames:[Array,String],arrowPlacement:{type:String,default:"left"},accordion:{type:Boolean,default:!1},displayDirective:{type:String,default:"if"},triggerAreas:{type:Array,default:()=>["main","extra","arrow"]},onItemHeaderClick:[Function,Array],"onUpdate:expandedNames":[Function,Array],onUpdateExpandedNames:[Function,Array],onExpandedNamesChange:{type:[Function,Array],validator:()=>!0,default:void 0}}),Tu="n-collapse",J1=Ye({name:"Collapse",props:K1,slots:Object,setup(e,{slots:r}){const{mergedClsPrefixRef:t,inlineThemeDisabled:n,mergedRtlRef:o}=No(e),i=De(e.defaultExpandedNames),a=Ce(()=>e.expandedNames),s=_h(a,i),l=Un("Collapse","-collapse",Y1,G1,e,t);function c(h){const{"onUpdate:expandedNames":b,onUpdateExpandedNames:v,onExpandedNamesChange:S}=e;v&&fn(v,h),b&&fn(b,h),S&&fn(S,h),i.value=h}function u(h){const{onItemHeaderClick:b}=e;b&&fn(b,h)}function d(h,b,v){const{accordion:S}=e,{value:y}=s;if(S)h?(c([b]),u({name:b,expanded:!0,event:v})):(c([]),u({name:b,expanded:!1,event:v}));else if(!Array.isArray(y))c([b]),u({name:b,expanded:!0,event:v});else{const A=y.slice(),w=A.findIndex(M=>b===M);~w?(A.splice(w,1),c(A),u({name:b,expanded:!1,event:v})):(A.push(b),c(A),u({name:b,expanded:!0,event:v}))}}at(Tu,{props:e,mergedClsPrefixRef:t,expandedNamesRef:s,slots:r,toggleItem:d});const m=ma("Collapse",o,t),p=Ce(()=>{const{common:{cubicBezierEaseInOut:h},self:{titleFontWeight:b,dividerColor:v,titlePadding:S,titleTextColor:y,titleTextColorDisabled:A,textColor:w,arrowColor:M,fontSize:N,titleFontSize:$,arrowColorDisabled:D,itemMargin:U}}=l.value;return{"--n-font-size":N,"--n-bezier":h,"--n-text-color":w,"--n-divider-color":v,"--n-title-padding":S,"--n-title-font-size":$,"--n-title-text-color":y,"--n-title-text-color-disabled":A,"--n-title-font-weight":b,"--n-arrow-color":M,"--n-arrow-color-disabled":D,"--n-item-margin":U}}),g=n?Nc("collapse",void 0,p,e):void 0;return{rtlEnabled:m,mergedTheme:l,mergedClsPrefix:t,cssVars:n?void 0:p,themeClass:g==null?void 0:g.themeClass,onRender:g==null?void 0:g.onRender}},render(){var e;return(e=this.onRender)===null||e===void 0||e.call(this),te("div",{class:[`${this.mergedClsPrefix}-collapse`,this.rtlEnabled&&`${this.mergedClsPrefix}-collapse--rtl`,this.themeClass],style:this.cssVars},this.$slots)}}),Q1=Ye({name:"CollapseItemContent",props:{displayDirective:{type:String,required:!0},show:Boolean,clsPrefix:{type:String,required:!0}},setup(e){return{onceTrue:xh(Fn(e,"show"))}},render(){return te(du,null,{default:()=>{const{show:e,displayDirective:r,onceTrue:t,clsPrefix:n}=this,o=r==="show"&&t,i=te("div",{class:`${n}-collapse-item__content-wrapper`},te("div",{class:`${n}-collapse-item__content-inner`},this.$slots));return o?Dl(i,[[up,e]]):e?i:null}})}}),Z1={title:String,name:[String,Number],disabled:Boolean,displayDirective:String},X1=Ye({name:"CollapseItem",props:Z1,setup(e){const{mergedRtlRef:r}=No(e),t=Lc(),n=Ri(()=>{var d;return(d=e.name)!==null&&d!==void 0?d:t}),o=qe(Tu);o||Fc("collapse-item","`n-collapse-item` must be placed inside `n-collapse`.");const{expandedNamesRef:i,props:a,mergedClsPrefixRef:s,slots:l}=o,c=Ce(()=>{const{value:d}=i;if(Array.isArray(d)){const{value:m}=n;return!~d.findIndex(p=>p===m)}else if(d){const{value:m}=n;return m!==d}return!0});return{rtlEnabled:ma("Collapse",r,s),collapseSlots:l,randomName:t,mergedClsPrefix:s,collapsed:c,triggerAreas:Fn(a,"triggerAreas"),mergedDisplayDirective:Ce(()=>{const{displayDirective:d}=e;return d||a.displayDirective}),arrowPlacement:Ce(()=>a.arrowPlacement),handleClick(d){let m="main";ms(d,"arrow")&&(m="arrow"),ms(d,"extra")&&(m="extra"),a.triggerAreas.includes(m)&&o&&!e.disabled&&o.toggleItem(c.value,n.value,d)}}},render(){const{collapseSlots:e,$slots:r,arrowPlacement:t,collapsed:n,mergedDisplayDirective:o,mergedClsPrefix:i,disabled:a,triggerAreas:s}=this,l=vs(r.header,{collapsed:n},()=>[this.title]),c=r["header-extra"]||e["header-extra"],u=r.arrow||e.arrow;return te("div",{class:[`${i}-collapse-item`,`${i}-collapse-item--${t}-arrow-placement`,a&&`${i}-collapse-item--disabled`,!n&&`${i}-collapse-item--active`,s.map(d=>`${i}-collapse-item--trigger-area-${d}`)]},te("div",{class:[`${i}-collapse-item__header`,!n&&`${i}-collapse-item__header--active`]},te("div",{class:`${i}-collapse-item__header-main`,onClick:this.handleClick},t==="right"&&l,te("div",{class:`${i}-collapse-item-arrow`,key:this.rtlEnabled?0:1,"data-arrow":!0},vs(u,{collapsed:n},()=>[te(va,{clsPrefix:i},{default:()=>this.rtlEnabled?te($0,null):te(j0,null)})])),t==="left"&&l),Oh(c,{collapsed:n},d=>te("div",{class:`${i}-collapse-item__header-extra`,onClick:this.handleClick,"data-extra":!0},d))),te(Q1,{clsPrefix:i,displayDirective:o,show:!n},r))}});function ev(e){const{cubicBezierEaseInOut:r}=e;return{bezier:r}}const rv={name:"CollapseTransition",common:X,self:ev};function tv(e){const{fontSize:r,boxShadow2:t,popoverColor:n,textColor2:o,borderRadius:i,borderColor:a,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:u,fontSizeMedium:d,fontSizeLarge:m,dividerColor:p}=e;return{panelFontSize:r,boxShadow:t,color:n,textColor:o,borderRadius:i,border:`1px solid ${a}`,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:u,fontSizeMedium:d,fontSizeLarge:m,dividerColor:p}}const nv={name:"ColorPicker",common:X,peers:{Input:br,Button:hr},self:tv},ov={abstract:Boolean,bordered:{type:Boolean,default:void 0},clsPrefix:String,locale:Object,dateLocale:Object,namespace:String,rtl:Array,tag:{type:String,default:"div"},hljs:Object,katex:Object,theme:Object,themeOverrides:Object,componentOptions:Object,icons:Object,breakpoints:Object,preflightStyleDisabled:Boolean,styleMountTarget:Object,inlineThemeDisabled:{type:Boolean,default:void 0},as:{type:String,validator:()=>(Th("config-provider","`as` is deprecated, please use `tag` instead."),!0),default:void 0}},iv=Ye({name:"ConfigProvider",alias:["App"],props:ov,setup(e){const r=qe(ct,null),t=Ce(()=>{const{theme:h}=e;if(h===null)return;const b=r==null?void 0:r.mergedThemeRef.value;return h===void 0?b:b===void 0?h:Object.assign({},b,h)}),n=Ce(()=>{const{themeOverrides:h}=e;if(h!==null){if(h===void 0)return r==null?void 0:r.mergedThemeOverridesRef.value;{const b=r==null?void 0:r.mergedThemeOverridesRef.value;return b===void 0?h:pn({},b,h)}}}),o=Ri(()=>{const{namespace:h}=e;return h===void 0?r==null?void 0:r.mergedNamespaceRef.value:h}),i=Ri(()=>{const{bordered:h}=e;return h===void 0?r==null?void 0:r.mergedBorderedRef.value:h}),a=Ce(()=>{const{icons:h}=e;return h===void 0?r==null?void 0:r.mergedIconsRef.value:h}),s=Ce(()=>{const{componentOptions:h}=e;return h!==void 0?h:r==null?void 0:r.mergedComponentPropsRef.value}),l=Ce(()=>{const{clsPrefix:h}=e;return h!==void 0?h:r?r.mergedClsPrefixRef.value:Oi}),c=Ce(()=>{var h;const{rtl:b}=e;if(b===void 0)return r==null?void 0:r.mergedRtlRef.value;const v={};for(const S of b)v[S.name]=gi(S),(h=S.peers)===null||h===void 0||h.forEach(y=>{y.name in v||(v[y.name]=gi(y))});return v}),u=Ce(()=>e.breakpoints||(r==null?void 0:r.mergedBreakpointsRef.value)),d=e.inlineThemeDisabled||(r==null?void 0:r.inlineThemeDisabled),m=e.preflightStyleDisabled||(r==null?void 0:r.preflightStyleDisabled),p=e.styleMountTarget||(r==null?void 0:r.styleMountTarget),g=Ce(()=>{const{value:h}=t,{value:b}=n,v=b&&Object.keys(b).length!==0,S=h==null?void 0:h.name;return S?v?`${S}-${Rn(JSON.stringify(n.value))}`:S:v?Rn(JSON.stringify(n.value)):""});return at(ct,{mergedThemeHashRef:g,mergedBreakpointsRef:u,mergedRtlRef:c,mergedIconsRef:a,mergedComponentPropsRef:s,mergedBorderedRef:i,mergedNamespaceRef:o,mergedClsPrefixRef:l,mergedLocaleRef:Ce(()=>{const{locale:h}=e;if(h!==null)return h===void 0?r==null?void 0:r.mergedLocaleRef.value:h}),mergedDateLocaleRef:Ce(()=>{const{dateLocale:h}=e;if(h!==null)return h===void 0?r==null?void 0:r.mergedDateLocaleRef.value:h}),mergedHljsRef:Ce(()=>{const{hljs:h}=e;return h===void 0?r==null?void 0:r.mergedHljsRef.value:h}),mergedKatexRef:Ce(()=>{const{katex:h}=e;return h===void 0?r==null?void 0:r.mergedKatexRef.value:h}),mergedThemeRef:t,mergedThemeOverridesRef:n,inlineThemeDisabled:d||!1,preflightStyleDisabled:m||!1,styleMountTarget:p}),{mergedClsPrefix:l,mergedBordered:i,mergedNamespace:o,mergedTheme:t,mergedThemeOverrides:n}},render(){var e,r,t,n;return this.abstract?(n=(t=this.$slots).default)===null||n===void 0?void 0:n.call(t):te(this.as||this.tag,{class:`${this.mergedClsPrefix||Oi}-config-provider`},(r=(e=this.$slots).default)===null||r===void 0?void 0:r.call(e))}}),Iu={name:"Popselect",common:X,peers:{Popover:Tt,InternalSelectMenu:Vn}};function Ru(e){const{boxShadow2:r}=e;return{menuBoxShadow:r}}const qx={name:"Select",common:Kr,peers:{InternalSelection:p1,InternalSelectMenu:l1},self:Ru},Ou={name:"Select",common:X,peers:{InternalSelection:ba,InternalSelectMenu:Vn},self:Ru},av={itemPaddingSmall:"0 4px",itemMarginSmall:"0 0 0 8px",itemMarginSmallRtl:"0 8px 0 0",itemPaddingMedium:"0 4px",itemMarginMedium:"0 0 0 8px",itemMarginMediumRtl:"0 8px 0 0",itemPaddingLarge:"0 4px",itemMarginLarge:"0 0 0 8px",itemMarginLargeRtl:"0 8px 0 0",buttonIconSizeSmall:"14px",buttonIconSizeMedium:"16px",buttonIconSizeLarge:"18px",inputWidthSmall:"60px",selectWidthSmall:"unset",inputMarginSmall:"0 0 0 8px",inputMarginSmallRtl:"0 8px 0 0",selectMarginSmall:"0 0 0 8px",prefixMarginSmall:"0 8px 0 0",suffixMarginSmall:"0 0 0 8px",inputWidthMedium:"60px",selectWidthMedium:"unset",inputMarginMedium:"0 0 0 8px",inputMarginMediumRtl:"0 8px 0 0",selectMarginMedium:"0 0 0 8px",prefixMarginMedium:"0 8px 0 0",suffixMarginMedium:"0 0 0 8px",inputWidthLarge:"60px",selectWidthLarge:"unset",inputMarginLarge:"0 0 0 8px",inputMarginLargeRtl:"0 8px 0 0",selectMarginLarge:"0 0 0 8px",prefixMarginLarge:"0 8px 0 0",suffixMarginLarge:"0 0 0 8px"};function sv(e){const{textColor2:r,primaryColor:t,primaryColorHover:n,primaryColorPressed:o,inputColorDisabled:i,textColorDisabled:a,borderColor:s,borderRadius:l,fontSizeTiny:c,fontSizeSmall:u,fontSizeMedium:d,heightTiny:m,heightSmall:p,heightMedium:g}=e;return Object.assign(Object.assign({},av),{buttonColor:"#0000",buttonColorHover:"#0000",buttonColorPressed:"#0000",buttonBorder:`1px solid ${s}`,buttonBorderHover:`1px solid ${s}`,buttonBorderPressed:`1px solid ${s}`,buttonIconColor:r,buttonIconColorHover:r,buttonIconColorPressed:r,itemTextColor:r,itemTextColorHover:n,itemTextColorPressed:o,itemTextColorActive:t,itemTextColorDisabled:a,itemColor:"#0000",itemColorHover:"#0000",itemColorPressed:"#0000",itemColorActive:"#0000",itemColorActiveHover:"#0000",itemColorDisabled:i,itemBorder:"1px solid #0000",itemBorderHover:"1px solid #0000",itemBorderPressed:"1px solid #0000",itemBorderActive:`1px solid ${t}`,itemBorderDisabled:`1px solid ${s}`,itemBorderRadius:l,itemSizeSmall:m,itemSizeMedium:p,itemSizeLarge:g,itemFontSizeSmall:c,itemFontSizeMedium:u,itemFontSizeLarge:d,jumperFontSizeSmall:c,jumperFontSizeMedium:u,jumperFontSizeLarge:d,jumperTextColor:r,jumperTextColorDisabled:a})}const Du={name:"Pagination",common:X,peers:{Select:Ou,Input:br,Popselect:Iu},self(e){const{primaryColor:r,opacity3:t}=e,n=le(r,{alpha:Number(t)}),o=sv(e);return o.itemBorderActive=`1px solid ${n}`,o.itemBorderDisabled="1px solid #0000",o}},lv={padding:"4px 0",optionIconSizeSmall:"14px",optionIconSizeMedium:"16px",optionIconSizeLarge:"16px",optionIconSizeHuge:"18px",optionSuffixWidthSmall:"14px",optionSuffixWidthMedium:"14px",optionSuffixWidthLarge:"16px",optionSuffixWidthHuge:"16px",optionIconSuffixWidthSmall:"32px",optionIconSuffixWidthMedium:"32px",optionIconSuffixWidthLarge:"36px",optionIconSuffixWidthHuge:"36px",optionPrefixWidthSmall:"14px",optionPrefixWidthMedium:"14px",optionPrefixWidthLarge:"16px",optionPrefixWidthHuge:"16px",optionIconPrefixWidthSmall:"36px",optionIconPrefixWidthMedium:"36px",optionIconPrefixWidthLarge:"40px",optionIconPrefixWidthHuge:"40px"};function cv(e){const{primaryColor:r,textColor2:t,dividerColor:n,hoverColor:o,popoverColor:i,invertedColor:a,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:u,fontSizeHuge:d,heightSmall:m,heightMedium:p,heightLarge:g,heightHuge:h,textColor3:b,opacityDisabled:v}=e;return Object.assign(Object.assign({},lv),{optionHeightSmall:m,optionHeightMedium:p,optionHeightLarge:g,optionHeightHuge:h,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:u,fontSizeHuge:d,optionTextColor:t,optionTextColorHover:t,optionTextColorActive:r,optionTextColorChildActive:r,color:i,dividerColor:n,suffixColor:t,prefixColor:t,optionColorHover:o,optionColorActive:le(r,{alpha:.1}),groupHeaderTextColor:b,optionTextColorInverted:"#BBB",optionTextColorHoverInverted:"#FFF",optionTextColorActiveInverted:"#FFF",optionTextColorChildActiveInverted:"#FFF",colorInverted:a,dividerColorInverted:"#BBB",suffixColorInverted:"#BBB",prefixColorInverted:"#BBB",optionColorHoverInverted:r,optionColorActiveInverted:r,groupHeaderTextColorInverted:"#AAA",optionOpacityDisabled:v})}const Ca={name:"Dropdown",common:X,peers:{Popover:Tt},self(e){const{primaryColorSuppl:r,primaryColor:t,popoverColor:n}=e,o=cv(e);return o.colorInverted=n,o.optionColorActive=le(t,{alpha:.15}),o.optionColorActiveInverted=r,o.optionColorHoverInverted=r,o}},uv={padding:"8px 14px"},$o={name:"Tooltip",common:X,peers:{Popover:Tt},self(e){const{borderRadius:r,boxShadow2:t,popoverColor:n,textColor2:o}=e;return Object.assign(Object.assign({},uv),{borderRadius:r,boxShadow:t,color:n,textColor:o})}},Mu={name:"Ellipsis",common:X,peers:{Tooltip:$o}},dv={radioSizeSmall:"14px",radioSizeMedium:"16px",radioSizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"},ku={name:"Radio",common:X,self(e){const{borderColor:r,primaryColor:t,baseColor:n,textColorDisabled:o,inputColorDisabled:i,textColor2:a,opacityDisabled:s,borderRadius:l,fontSizeSmall:c,fontSizeMedium:u,fontSizeLarge:d,heightSmall:m,heightMedium:p,heightLarge:g,lineHeight:h}=e;return Object.assign(Object.assign({},dv),{labelLineHeight:h,buttonHeightSmall:m,buttonHeightMedium:p,buttonHeightLarge:g,fontSizeSmall:c,fontSizeMedium:u,fontSizeLarge:d,boxShadow:`inset 0 0 0 1px ${r}`,boxShadowActive:`inset 0 0 0 1px ${t}`,boxShadowFocus:`inset 0 0 0 1px ${t}, 0 0 0 2px ${le(t,{alpha:.3})}`,boxShadowHover:`inset 0 0 0 1px ${t}`,boxShadowDisabled:`inset 0 0 0 1px ${r}`,color:"#0000",colorDisabled:i,colorActive:"#0000",textColor:a,textColorDisabled:o,dotColorActive:t,dotColorDisabled:r,buttonBorderColor:r,buttonBorderColorActive:t,buttonBorderColorHover:t,buttonColor:"#0000",buttonColorActive:t,buttonTextColor:a,buttonTextColorActive:n,buttonTextColorHover:t,opacityDisabled:s,buttonBoxShadowFocus:`inset 0 0 0 1px ${t}, 0 0 0 2px ${le(t,{alpha:.3})}`,buttonBoxShadowHover:`inset 0 0 0 1px ${t}`,buttonBoxShadow:"inset 0 0 0 1px #0000",buttonBorderRadius:l})}},fv={thPaddingSmall:"8px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"8px",tdPaddingMedium:"12px",tdPaddingLarge:"12px",sorterSize:"15px",resizableContainerSize:"8px",resizableSize:"2px",filterSize:"15px",paginationMargin:"12px 0 0 0",emptyPadding:"48px 0",actionPadding:"8px 12px",actionButtonMargin:"0 8px 0 0"};function pv(e){const{cardColor:r,modalColor:t,popoverColor:n,textColor2:o,textColor1:i,tableHeaderColor:a,tableColorHover:s,iconColor:l,primaryColor:c,fontWeightStrong:u,borderRadius:d,lineHeight:m,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,dividerColor:b,heightSmall:v,opacityDisabled:S,tableColorStriped:y}=e;return Object.assign(Object.assign({},fv),{actionDividerColor:b,lineHeight:m,borderRadius:d,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,borderColor:ue(r,b),tdColorHover:ue(r,s),tdColorSorting:ue(r,s),tdColorStriped:ue(r,y),thColor:ue(r,a),thColorHover:ue(ue(r,a),s),thColorSorting:ue(ue(r,a),s),tdColor:r,tdTextColor:o,thTextColor:i,thFontWeight:u,thButtonColorHover:s,thIconColor:l,thIconColorActive:c,borderColorModal:ue(t,b),tdColorHoverModal:ue(t,s),tdColorSortingModal:ue(t,s),tdColorStripedModal:ue(t,y),thColorModal:ue(t,a),thColorHoverModal:ue(ue(t,a),s),thColorSortingModal:ue(ue(t,a),s),tdColorModal:t,borderColorPopover:ue(n,b),tdColorHoverPopover:ue(n,s),tdColorSortingPopover:ue(n,s),tdColorStripedPopover:ue(n,y),thColorPopover:ue(n,a),thColorHoverPopover:ue(ue(n,a),s),thColorSortingPopover:ue(ue(n,a),s),tdColorPopover:n,boxShadowBefore:"inset -12px 0 8px -12px rgba(0, 0, 0, .18)",boxShadowAfter:"inset 12px 0 8px -12px rgba(0, 0, 0, .18)",loadingColor:c,loadingSize:v,opacityLoading:S})}const hv={name:"DataTable",common:X,peers:{Button:hr,Checkbox:rn,Radio:ku,Pagination:Du,Scrollbar:lr,Empty:Et,Popover:Tt,Ellipsis:Mu,Dropdown:Ca},self(e){const r=pv(e);return r.boxShadowAfter="inset 12px 0 8px -12px rgba(0, 0, 0, .36)",r.boxShadowBefore="inset -12px 0 8px -12px rgba(0, 0, 0, .36)",r}};function mv(e){const{textColorBase:r,opacity1:t,opacity2:n,opacity3:o,opacity4:i,opacity5:a}=e;return{color:r,opacity1Depth:t,opacity2Depth:n,opacity3Depth:o,opacity4Depth:i,opacity5Depth:a}}const gv={name:"Icon",common:X,self:mv},vv={itemFontSize:"12px",itemHeight:"36px",itemWidth:"52px",panelActionPadding:"8px 0"};function bv(e){const{popoverColor:r,textColor2:t,primaryColor:n,hoverColor:o,dividerColor:i,opacityDisabled:a,boxShadow2:s,borderRadius:l,iconColor:c,iconColorDisabled:u}=e;return Object.assign(Object.assign({},vv),{panelColor:r,panelBoxShadow:s,panelDividerColor:i,itemTextColor:t,itemTextColorActive:n,itemColorHover:o,itemOpacityDisabled:a,itemBorderRadius:l,borderRadius:l,iconColor:c,iconColorDisabled:u})}const Lu={name:"TimePicker",common:X,peers:{Scrollbar:lr,Button:hr,Input:br},self:bv},Cv={itemSize:"24px",itemCellWidth:"38px",itemCellHeight:"32px",scrollItemWidth:"80px",scrollItemHeight:"40px",panelExtraFooterPadding:"8px 12px",panelActionPadding:"8px 12px",calendarTitlePadding:"0",calendarTitleHeight:"28px",arrowSize:"14px",panelHeaderPadding:"8px 12px",calendarDaysHeight:"32px",calendarTitleGridTempateColumns:"28px 28px 1fr 28px 28px",calendarLeftPaddingDate:"6px 12px 4px 12px",calendarLeftPaddingDatetime:"4px 12px",calendarLeftPaddingDaterange:"6px 12px 4px 12px",calendarLeftPaddingDatetimerange:"4px 12px",calendarLeftPaddingMonth:"0",calendarLeftPaddingYear:"0",calendarLeftPaddingQuarter:"0",calendarLeftPaddingMonthrange:"0",calendarLeftPaddingQuarterrange:"0",calendarLeftPaddingYearrange:"0",calendarLeftPaddingWeek:"6px 12px 4px 12px",calendarRightPaddingDate:"6px 12px 4px 12px",calendarRightPaddingDatetime:"4px 12px",calendarRightPaddingDaterange:"6px 12px 4px 12px",calendarRightPaddingDatetimerange:"4px 12px",calendarRightPaddingMonth:"0",calendarRightPaddingYear:"0",calendarRightPaddingQuarter:"0",calendarRightPaddingMonthrange:"0",calendarRightPaddingQuarterrange:"0",calendarRightPaddingYearrange:"0",calendarRightPaddingWeek:"0"};function Sv(e){const{hoverColor:r,fontSize:t,textColor2:n,textColorDisabled:o,popoverColor:i,primaryColor:a,borderRadiusSmall:s,iconColor:l,iconColorDisabled:c,textColor1:u,dividerColor:d,boxShadow2:m,borderRadius:p,fontWeightStrong:g}=e;return Object.assign(Object.assign({},Cv),{itemFontSize:t,calendarDaysFontSize:t,calendarTitleFontSize:t,itemTextColor:n,itemTextColorDisabled:o,itemTextColorActive:i,itemTextColorCurrent:a,itemColorIncluded:le(a,{alpha:.1}),itemColorHover:r,itemColorDisabled:r,itemColorActive:a,itemBorderRadius:s,panelColor:i,panelTextColor:n,arrowColor:l,calendarTitleTextColor:u,calendarTitleColorHover:r,calendarDaysTextColor:n,panelHeaderDividerColor:d,calendarDaysDividerColor:d,calendarDividerColor:d,panelActionDividerColor:d,panelBoxShadow:m,panelBorderRadius:p,calendarTitleFontWeight:g,scrollItemBorderRadius:p,iconColor:l,iconColorDisabled:c})}const xv={name:"DatePicker",common:X,peers:{Input:br,Button:hr,TimePicker:Lu,Scrollbar:lr},self(e){const{popoverColor:r,hoverColor:t,primaryColor:n}=e,o=Sv(e);return o.itemColorDisabled=ue(r,t),o.itemColorIncluded=le(n,{alpha:.15}),o.itemColorHover=ue(r,t),o}},_v={thPaddingBorderedSmall:"8px 12px",thPaddingBorderedMedium:"12px 16px",thPaddingBorderedLarge:"16px 24px",thPaddingSmall:"0",thPaddingMedium:"0",thPaddingLarge:"0",tdPaddingBorderedSmall:"8px 12px",tdPaddingBorderedMedium:"12px 16px",tdPaddingBorderedLarge:"16px 24px",tdPaddingSmall:"0 0 8px 0",tdPaddingMedium:"0 0 12px 0",tdPaddingLarge:"0 0 16px 0"};function yv(e){const{tableHeaderColor:r,textColor2:t,textColor1:n,cardColor:o,modalColor:i,popoverColor:a,dividerColor:s,borderRadius:l,fontWeightStrong:c,lineHeight:u,fontSizeSmall:d,fontSizeMedium:m,fontSizeLarge:p}=e;return Object.assign(Object.assign({},_v),{lineHeight:u,fontSizeSmall:d,fontSizeMedium:m,fontSizeLarge:p,titleTextColor:n,thColor:ue(o,r),thColorModal:ue(i,r),thColorPopover:ue(a,r),thTextColor:n,thFontWeight:c,tdTextColor:t,tdColor:o,tdColorModal:i,tdColorPopover:a,borderColor:ue(o,s),borderColorModal:ue(i,s),borderColorPopover:ue(a,s),borderRadius:l})}const Pv={name:"Descriptions",common:X,self:yv},Av={titleFontSize:"18px",padding:"16px 28px 20px 28px",iconSize:"28px",actionSpace:"12px",contentMargin:"8px 0 16px 0",iconMargin:"0 4px 0 0",iconMarginIconTop:"4px 0 8px 0",closeSize:"22px",closeIconSize:"18px",closeMargin:"20px 26px 0 0",closeMarginIconTop:"10px 16px 0 0"};function wv(e){const{textColor1:r,textColor2:t,modalColor:n,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,infoColor:c,successColor:u,warningColor:d,errorColor:m,primaryColor:p,dividerColor:g,borderRadius:h,fontWeightStrong:b,lineHeight:v,fontSize:S}=e;return Object.assign(Object.assign({},Av),{fontSize:S,lineHeight:v,border:`1px solid ${g}`,titleTextColor:r,textColor:t,color:n,closeColorHover:s,closeColorPressed:l,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeBorderRadius:h,iconColor:p,iconColorInfo:c,iconColorSuccess:u,iconColorWarning:d,iconColorError:m,borderRadius:h,titleFontWeight:b})}const Fu={name:"Dialog",common:X,peers:{Button:hr},self:wv};function Ev(e){const{modalColor:r,textColor2:t,boxShadow3:n}=e;return{color:r,textColor:t,boxShadow:n}}const Tv={name:"Modal",common:X,peers:{Scrollbar:lr,Dialog:Fu,Card:Au},self:Ev},Iv={name:"LoadingBar",common:X,self(e){const{primaryColor:r}=e;return{colorError:"red",colorLoading:r,height:"2px"}}},Rv="n-message-api",Nu="n-message-provider",Ov={margin:"0 0 8px 0",padding:"10px 20px",maxWidth:"720px",minWidth:"420px",iconMargin:"0 10px 0 0",closeMargin:"0 0 0 10px",closeSize:"20px",closeIconSize:"16px",iconSize:"20px",fontSize:"14px"};function Bu(e){const{textColor2:r,closeIconColor:t,closeIconColorHover:n,closeIconColorPressed:o,infoColor:i,successColor:a,errorColor:s,warningColor:l,popoverColor:c,boxShadow2:u,primaryColor:d,lineHeight:m,borderRadius:p,closeColorHover:g,closeColorPressed:h}=e;return Object.assign(Object.assign({},Ov),{closeBorderRadius:p,textColor:r,textColorInfo:r,textColorSuccess:r,textColorError:r,textColorWarning:r,textColorLoading:r,color:c,colorInfo:c,colorSuccess:c,colorError:c,colorWarning:c,colorLoading:c,boxShadow:u,boxShadowInfo:u,boxShadowSuccess:u,boxShadowError:u,boxShadowWarning:u,boxShadowLoading:u,iconColor:r,iconColorInfo:i,iconColorSuccess:a,iconColorWarning:l,iconColorError:s,iconColorLoading:d,closeColorHover:g,closeColorPressed:h,closeIconColor:t,closeIconColorHover:n,closeIconColorPressed:o,closeColorHoverInfo:g,closeColorPressedInfo:h,closeIconColorInfo:t,closeIconColorHoverInfo:n,closeIconColorPressedInfo:o,closeColorHoverSuccess:g,closeColorPressedSuccess:h,closeIconColorSuccess:t,closeIconColorHoverSuccess:n,closeIconColorPressedSuccess:o,closeColorHoverError:g,closeColorPressedError:h,closeIconColorError:t,closeIconColorHoverError:n,closeIconColorPressedError:o,closeColorHoverWarning:g,closeColorPressedWarning:h,closeIconColorWarning:t,closeIconColorHoverWarning:n,closeIconColorPressedWarning:o,closeColorHoverLoading:g,closeColorPressedLoading:h,closeIconColorLoading:t,closeIconColorHoverLoading:n,closeIconColorPressedLoading:o,loadingColor:d,lineHeight:m,borderRadius:p,border:"0"})}const Dv={common:Kr,self:Bu},Mv={name:"Message",common:X,self:Bu},Hu={icon:Function,type:{type:String,default:"info"},content:[String,Number,Function],showIcon:{type:Boolean,default:!0},closable:Boolean,keepAliveOnHover:Boolean,onClose:Function,onMouseenter:Function,onMouseleave:Function},kv=we([Xe("message-wrapper",`
 margin: var(--n-margin);
 z-index: 0;
 transform-origin: top center;
 display: flex;
 `,[_u({overflow:"visible",originalTransition:"transform .3s var(--n-bezier)",enterToProps:{transform:"scale(1)"},leaveToProps:{transform:"scale(0.85)"}})]),Xe("message",`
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
 `,[["default","info","success","warning","error","loading"].map(e=>Je(`${e}-type`,[we("> *",`
 color: var(--n-icon-color-${e});
 transition: color .3s var(--n-bezier);
 `)])),we("> *",`
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 `,[Ni()])]),Me("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 flex-shrink: 0;
 `,[we("&:hover",`
 color: var(--n-close-icon-color-hover);
 `),we("&:active",`
 color: var(--n-close-icon-color-pressed);
 `)])]),Xe("message-container",`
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
 `)])]),Lv={info:()=>te(V0,null),success:()=>te(G0,null),warning:()=>te(q0,null),error:()=>te(W0,null),default:()=>null},Fv=Ye({name:"Message",props:Object.assign(Object.assign({},Hu),{render:Function}),setup(e){const{inlineThemeDisabled:r,mergedRtlRef:t}=No(e),{props:n,mergedClsPrefixRef:o}=qe(Nu),i=ma("Message",t,o),a=Un("Message","-message",kv,Dv,n,o),s=Ce(()=>{const{type:c}=e,{common:{cubicBezierEaseInOut:u},self:{padding:d,margin:m,maxWidth:p,iconMargin:g,closeMargin:h,closeSize:b,iconSize:v,fontSize:S,lineHeight:y,borderRadius:A,border:w,iconColorInfo:M,iconColorSuccess:N,iconColorWarning:$,iconColorError:D,iconColorLoading:U,closeIconSize:Z,closeBorderRadius:P,[Qr("textColor",c)]:B,[Qr("boxShadow",c)]:C,[Qr("color",c)]:W,[Qr("closeColorHover",c)]:ae,[Qr("closeColorPressed",c)]:q,[Qr("closeIconColor",c)]:ne,[Qr("closeIconColorPressed",c)]:J,[Qr("closeIconColorHover",c)]:de}}=a.value;return{"--n-bezier":u,"--n-margin":m,"--n-padding":d,"--n-max-width":p,"--n-font-size":S,"--n-icon-margin":g,"--n-icon-size":v,"--n-close-icon-size":Z,"--n-close-border-radius":P,"--n-close-size":b,"--n-close-margin":h,"--n-text-color":B,"--n-color":W,"--n-box-shadow":C,"--n-icon-color-info":M,"--n-icon-color-success":N,"--n-icon-color-warning":$,"--n-icon-color-error":D,"--n-icon-color-loading":U,"--n-close-color-hover":ae,"--n-close-color-pressed":q,"--n-close-icon-color":ne,"--n-close-icon-color-pressed":J,"--n-close-icon-color-hover":de,"--n-line-height":y,"--n-border-radius":A,"--n-border":w}}),l=r?Nc("message",Ce(()=>e.type[0]),s,{}):void 0;return{mergedClsPrefix:o,rtlEnabled:i,messageProviderProps:n,handleClose(){var c;(c=e.onClose)===null||c===void 0||c.call(e)},cssVars:r?void 0:s,themeClass:l==null?void 0:l.themeClass,onRender:l==null?void 0:l.onRender,placement:n.placement}},render(){const{render:e,type:r,closable:t,content:n,mergedClsPrefix:o,cssVars:i,themeClass:a,onRender:s,icon:l,handleClose:c,showIcon:u}=this;s==null||s();let d;return te("div",{class:[`${o}-message-wrapper`,a],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:[{alignItems:this.placement.startsWith("top")?"flex-start":"flex-end"},i]},e?e(this.$props):te("div",{class:[`${o}-message ${o}-message--${r}-type`,this.rtlEnabled&&`${o}-message--rtl`]},(d=Nv(l,r,o))&&u?te("div",{class:`${o}-message__icon ${o}-message__icon--${r}-type`},te(uu,null,{default:()=>d})):null,te("div",{class:`${o}-message__content`},Rh(n)),t?te(J0,{clsPrefix:o,class:`${o}-message__close`,onClick:c,absolute:!0}):null))}});function Nv(e,r,t){if(typeof e=="function")return e();{const n=r==="loading"?te(X0,{clsPrefix:t,strokeWidth:24,scale:.85}):Lv[r]();return n?te(va,{clsPrefix:t,key:r},{default:()=>n}):null}}const Bv=Ye({name:"MessageEnvironment",props:Object.assign(Object.assign({},Hu),{duration:{type:Number,default:3e3},onAfterLeave:Function,onLeave:Function,internalKey:{type:String,required:!0},onInternalAfterLeave:Function,onHide:Function,onAfterHide:Function}),setup(e){let r=null;const t=De(!0);Kt(()=>{n()});function n(){const{duration:u}=e;u&&(r=window.setTimeout(a,u))}function o(u){u.currentTarget===u.target&&r!==null&&(window.clearTimeout(r),r=null)}function i(u){u.currentTarget===u.target&&n()}function a(){const{onHide:u}=e;t.value=!1,r&&(window.clearTimeout(r),r=null),u&&u()}function s(){const{onClose:u}=e;u&&u(),a()}function l(){const{onAfterLeave:u,onInternalAfterLeave:d,onAfterHide:m,internalKey:p}=e;u&&u(),d&&d(p),m&&m()}function c(){a()}return{show:t,hide:a,handleClose:s,handleAfterLeave:l,handleMouseleave:i,handleMouseenter:o,deactivate:c}},render(){return te(du,{appear:!0,onAfterLeave:this.handleAfterLeave,onLeave:this.onLeave},{default:()=>[this.show?te(Fv,{content:this.content,type:this.type,icon:this.icon,showIcon:this.showIcon,closable:this.closable,onClose:this.handleClose,onMouseenter:this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.keepAliveOnHover?this.handleMouseleave:void 0}):null]})}}),Hv=Object.assign(Object.assign({},Un.props),{to:[String,Object],duration:{type:Number,default:3e3},keepAliveOnHover:Boolean,max:Number,placement:{type:String,default:"top"},closable:Boolean,containerClass:String,containerStyle:[String,Object]}),zv=Ye({name:"MessageProvider",props:Hv,setup(e){const{mergedClsPrefixRef:r}=No(e),t=De([]),n=De({}),o={create(l,c){return i(l,Object.assign({type:"default"},c))},info(l,c){return i(l,Object.assign(Object.assign({},c),{type:"info"}))},success(l,c){return i(l,Object.assign(Object.assign({},c),{type:"success"}))},warning(l,c){return i(l,Object.assign(Object.assign({},c),{type:"warning"}))},error(l,c){return i(l,Object.assign(Object.assign({},c),{type:"error"}))},loading(l,c){return i(l,Object.assign(Object.assign({},c),{type:"loading"}))},destroyAll:s};at(Nu,{props:e,mergedClsPrefixRef:r}),at(Rv,o);function i(l,c){const u=Lc(),d=Ln(Object.assign(Object.assign({},c),{content:l,key:u,destroy:()=>{var p;(p=n.value[u])===null||p===void 0||p.hide()}})),{max:m}=e;return m&&t.value.length>=m&&t.value.shift(),t.value.push(d),d}function a(l){t.value.splice(t.value.findIndex(c=>c.key===l),1),delete n.value[l]}function s(){Object.values(n.value).forEach(l=>{l.hide()})}return Object.assign({mergedClsPrefix:r,messageRefs:n,messageList:t,handleAfterLeave:a},o)},render(){var e,r,t;return te(Ve,null,(r=(e=this.$slots).default)===null||r===void 0?void 0:r.call(e),this.messageList.length?te(rf,{to:(t=this.to)!==null&&t!==void 0?t:"body"},te("div",{class:[`${this.mergedClsPrefix}-message-container`,`${this.mergedClsPrefix}-message-container--${this.placement}`,this.containerClass],key:"message-container",style:this.containerStyle},this.messageList.map(n=>te(Bv,Object.assign({ref:o=>{o&&(this.messageRefs[n.key]=o)},internalKey:n.key,onInternalAfterLeave:this.handleAfterLeave},Ih(n,["destroy"],void 0),{duration:n.duration===void 0?this.duration:n.duration,keepAliveOnHover:n.keepAliveOnHover===void 0?this.keepAliveOnHover:n.keepAliveOnHover,closable:n.closable===void 0?this.closable:n.closable}))))):null)}}),$v={closeMargin:"16px 12px",closeSize:"20px",closeIconSize:"16px",width:"365px",padding:"16px",titleFontSize:"16px",metaFontSize:"12px",descriptionFontSize:"12px"};function jv(e){const{textColor2:r,successColor:t,infoColor:n,warningColor:o,errorColor:i,popoverColor:a,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeColorHover:u,closeColorPressed:d,textColor1:m,textColor3:p,borderRadius:g,fontWeightStrong:h,boxShadow2:b,lineHeight:v,fontSize:S}=e;return Object.assign(Object.assign({},$v),{borderRadius:g,lineHeight:v,fontSize:S,headerFontWeight:h,iconColor:r,iconColorSuccess:t,iconColorInfo:n,iconColorWarning:o,iconColorError:i,color:a,textColor:r,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeBorderRadius:g,closeColorHover:u,closeColorPressed:d,headerTextColor:m,descriptionTextColor:p,actionTextColor:r,boxShadow:b})}const Uv={name:"Notification",common:X,peers:{Scrollbar:lr},self:jv};function Wv(e){const{textColor1:r,dividerColor:t,fontWeightStrong:n}=e;return{textColor:r,color:t,fontWeight:n}}const Vv={name:"Divider",common:X,self:Wv};function Gv(e){const{modalColor:r,textColor1:t,textColor2:n,boxShadow3:o,lineHeight:i,fontWeightStrong:a,dividerColor:s,closeColorHover:l,closeColorPressed:c,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,borderRadius:p,primaryColorHover:g}=e;return{bodyPadding:"16px 24px",borderRadius:p,headerPadding:"16px 24px",footerPadding:"16px 24px",color:r,textColor:n,titleTextColor:t,titleFontSize:"18px",titleFontWeight:a,boxShadow:o,lineHeight:i,headerBorderBottom:`1px solid ${s}`,footerBorderTop:`1px solid ${s}`,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,closeSize:"22px",closeIconSize:"18px",closeColorHover:l,closeColorPressed:c,closeBorderRadius:p,resizableTriggerColorHover:g}}const qv={name:"Drawer",common:X,peers:{Scrollbar:lr},self:Gv},Yv={actionMargin:"0 0 0 20px",actionMarginRtl:"0 20px 0 0"},Kv={name:"DynamicInput",common:X,peers:{Input:br,Button:hr},self(){return Yv}},Jv={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},zu={name:"Space",self(){return Jv}},Qv={name:"DynamicTags",common:X,peers:{Input:br,Button:hr,Tag:Su,Space:zu},self(){return{inputWidth:"64px"}}},Zv={name:"Element",common:X},Xv={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},eb={name:"Flex",self(){return Xv}},rb={name:"ButtonGroup",common:X},tb={feedbackPadding:"4px 0 0 2px",feedbackHeightSmall:"24px",feedbackHeightMedium:"24px",feedbackHeightLarge:"26px",feedbackFontSizeSmall:"13px",feedbackFontSizeMedium:"14px",feedbackFontSizeLarge:"14px",labelFontSizeLeftSmall:"14px",labelFontSizeLeftMedium:"14px",labelFontSizeLeftLarge:"15px",labelFontSizeTopSmall:"13px",labelFontSizeTopMedium:"14px",labelFontSizeTopLarge:"14px",labelHeightSmall:"24px",labelHeightMedium:"26px",labelHeightLarge:"28px",labelPaddingVertical:"0 0 6px 2px",labelPaddingHorizontal:"0 12px 0 0",labelTextAlignVertical:"left",labelTextAlignHorizontal:"right",labelFontWeight:"400"};function nb(e){const{heightSmall:r,heightMedium:t,heightLarge:n,textColor1:o,errorColor:i,warningColor:a,lineHeight:s,textColor3:l}=e;return Object.assign(Object.assign({},tb),{blankHeightSmall:r,blankHeightMedium:t,blankHeightLarge:n,lineHeight:s,labelTextColor:o,asteriskColor:i,feedbackTextColorError:i,feedbackTextColorWarning:a,feedbackTextColor:l})}const ob={name:"Form",common:X,self:nb},ib={name:"GradientText",common:X,self(e){const{primaryColor:r,successColor:t,warningColor:n,errorColor:o,infoColor:i,primaryColorSuppl:a,successColorSuppl:s,warningColorSuppl:l,errorColorSuppl:c,infoColorSuppl:u,fontWeightStrong:d}=e;return{fontWeight:d,rotate:"252deg",colorStartPrimary:r,colorEndPrimary:a,colorStartInfo:i,colorEndInfo:u,colorStartWarning:n,colorEndWarning:l,colorStartError:o,colorEndError:c,colorStartSuccess:t,colorEndSuccess:s}}},ab={name:"InputNumber",common:X,peers:{Button:hr,Input:br},self(e){const{textColorDisabled:r}=e;return{iconColorDisabled:r}}};function sb(){return{inputWidthSmall:"24px",inputWidthMedium:"30px",inputWidthLarge:"36px",gapSmall:"8px",gapMedium:"8px",gapLarge:"8px"}}const lb={name:"InputOtp",common:X,peers:{Input:br},self:sb},cb={name:"Layout",common:X,peers:{Scrollbar:lr},self(e){const{textColor2:r,bodyColor:t,popoverColor:n,cardColor:o,dividerColor:i,scrollbarColor:a,scrollbarColorHover:s}=e;return{textColor:r,textColorInverted:r,color:t,colorEmbedded:t,headerColor:o,headerColorInverted:o,footerColor:o,footerColorInverted:o,headerBorderColor:i,headerBorderColorInverted:i,footerBorderColor:i,footerBorderColorInverted:i,siderBorderColor:i,siderBorderColorInverted:i,siderColor:o,siderColorInverted:o,siderToggleButtonBorder:"1px solid transparent",siderToggleButtonColor:n,siderToggleButtonIconColor:r,siderToggleButtonIconColorInverted:r,siderToggleBarColor:ue(t,a),siderToggleBarColorHover:ue(t,s),__invertScrollbar:"false"}}},ub={name:"Row",common:X};function db(e){const{textColor2:r,cardColor:t,modalColor:n,popoverColor:o,dividerColor:i,borderRadius:a,fontSize:s,hoverColor:l}=e;return{textColor:r,color:t,colorHover:l,colorModal:n,colorHoverModal:ue(n,l),colorPopover:o,colorHoverPopover:ue(o,l),borderColor:i,borderColorModal:ue(n,i),borderColorPopover:ue(o,i),borderRadius:a,fontSize:s}}const fb={name:"List",common:X,self:db},pb={name:"Log",common:X,peers:{Scrollbar:lr,Code:wu},self(e){const{textColor2:r,inputColor:t,fontSize:n,primaryColor:o}=e;return{loaderFontSize:n,loaderTextColor:r,loaderColor:t,loaderBorder:"1px solid #0000",loadingColor:o}}},hb={name:"Mention",common:X,peers:{InternalSelectMenu:Vn,Input:br},self(e){const{boxShadow2:r}=e;return{menuBoxShadow:r}}};function mb(e,r,t,n){return{itemColorHoverInverted:"#0000",itemColorActiveInverted:r,itemColorActiveHoverInverted:r,itemColorActiveCollapsedInverted:r,itemTextColorInverted:e,itemTextColorHoverInverted:t,itemTextColorChildActiveInverted:t,itemTextColorChildActiveHoverInverted:t,itemTextColorActiveInverted:t,itemTextColorActiveHoverInverted:t,itemTextColorHorizontalInverted:e,itemTextColorHoverHorizontalInverted:t,itemTextColorChildActiveHorizontalInverted:t,itemTextColorChildActiveHoverHorizontalInverted:t,itemTextColorActiveHorizontalInverted:t,itemTextColorActiveHoverHorizontalInverted:t,itemIconColorInverted:e,itemIconColorHoverInverted:t,itemIconColorActiveInverted:t,itemIconColorActiveHoverInverted:t,itemIconColorChildActiveInverted:t,itemIconColorChildActiveHoverInverted:t,itemIconColorCollapsedInverted:e,itemIconColorHorizontalInverted:e,itemIconColorHoverHorizontalInverted:t,itemIconColorActiveHorizontalInverted:t,itemIconColorActiveHoverHorizontalInverted:t,itemIconColorChildActiveHorizontalInverted:t,itemIconColorChildActiveHoverHorizontalInverted:t,arrowColorInverted:e,arrowColorHoverInverted:t,arrowColorActiveInverted:t,arrowColorActiveHoverInverted:t,arrowColorChildActiveInverted:t,arrowColorChildActiveHoverInverted:t,groupTextColorInverted:n}}function gb(e){const{borderRadius:r,textColor3:t,primaryColor:n,textColor2:o,textColor1:i,fontSize:a,dividerColor:s,hoverColor:l,primaryColorHover:c}=e;return Object.assign({borderRadius:r,color:"#0000",groupTextColor:t,itemColorHover:l,itemColorActive:le(n,{alpha:.1}),itemColorActiveHover:le(n,{alpha:.1}),itemColorActiveCollapsed:le(n,{alpha:.1}),itemTextColor:o,itemTextColorHover:o,itemTextColorActive:n,itemTextColorActiveHover:n,itemTextColorChildActive:n,itemTextColorChildActiveHover:n,itemTextColorHorizontal:o,itemTextColorHoverHorizontal:c,itemTextColorActiveHorizontal:n,itemTextColorActiveHoverHorizontal:n,itemTextColorChildActiveHorizontal:n,itemTextColorChildActiveHoverHorizontal:n,itemIconColor:i,itemIconColorHover:i,itemIconColorActive:n,itemIconColorActiveHover:n,itemIconColorChildActive:n,itemIconColorChildActiveHover:n,itemIconColorCollapsed:i,itemIconColorHorizontal:i,itemIconColorHoverHorizontal:c,itemIconColorActiveHorizontal:n,itemIconColorActiveHoverHorizontal:n,itemIconColorChildActiveHorizontal:n,itemIconColorChildActiveHoverHorizontal:n,itemHeight:"42px",arrowColor:o,arrowColorHover:o,arrowColorActive:n,arrowColorActiveHover:n,arrowColorChildActive:n,arrowColorChildActiveHover:n,colorInverted:"#0000",borderColorHorizontal:"#0000",fontSize:a,dividerColor:s},mb("#BBB",n,"#FFF","#AAA"))}const vb={name:"Menu",common:X,peers:{Tooltip:$o,Dropdown:Ca},self(e){const{primaryColor:r,primaryColorSuppl:t}=e,n=gb(e);return n.itemColorActive=le(r,{alpha:.15}),n.itemColorActiveHover=le(r,{alpha:.15}),n.itemColorActiveCollapsed=le(r,{alpha:.15}),n.itemColorActiveInverted=t,n.itemColorActiveHoverInverted=t,n.itemColorActiveCollapsedInverted=t,n}},bb={titleFontSize:"18px",backSize:"22px"};function Cb(e){const{textColor1:r,textColor2:t,textColor3:n,fontSize:o,fontWeightStrong:i,primaryColorHover:a,primaryColorPressed:s}=e;return Object.assign(Object.assign({},bb),{titleFontWeight:i,fontSize:o,titleTextColor:r,backColor:t,backColorHover:a,backColorPressed:s,subtitleTextColor:n})}const Sb={name:"PageHeader",common:X,self:Cb},xb={iconSize:"22px"};function _b(e){const{fontSize:r,warningColor:t}=e;return Object.assign(Object.assign({},xb),{fontSize:r,iconColor:t})}const yb={name:"Popconfirm",common:X,peers:{Button:hr,Popover:Tt},self:_b};function Pb(e){const{infoColor:r,successColor:t,warningColor:n,errorColor:o,textColor2:i,progressRailColor:a,fontSize:s,fontWeight:l}=e;return{fontSize:s,fontSizeCircle:"28px",fontWeightCircle:l,railColor:a,railHeight:"8px",iconSizeCircle:"36px",iconSizeLine:"18px",iconColor:r,iconColorInfo:r,iconColorSuccess:t,iconColorWarning:n,iconColorError:o,textColorCircle:i,textColorLineInner:"rgb(255, 255, 255)",textColorLineOuter:i,fillColor:r,fillColorInfo:r,fillColorSuccess:t,fillColorWarning:n,fillColorError:o,lineBgProcessing:"linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)"}}const $u={name:"Progress",common:X,self(e){const r=Pb(e);return r.textColorLineInner="rgb(0, 0, 0)",r.lineBgProcessing="linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)",r}},Ab={name:"Rate",common:X,self(e){const{railColor:r}=e;return{itemColor:r,itemColorActive:"#CCAA33",itemSize:"20px",sizeSmall:"16px",sizeMedium:"20px",sizeLarge:"24px"}}},wb={titleFontSizeSmall:"26px",titleFontSizeMedium:"32px",titleFontSizeLarge:"40px",titleFontSizeHuge:"48px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",iconSizeSmall:"64px",iconSizeMedium:"80px",iconSizeLarge:"100px",iconSizeHuge:"125px",iconColor418:void 0,iconColor404:void 0,iconColor403:void 0,iconColor500:void 0};function Eb(e){const{textColor2:r,textColor1:t,errorColor:n,successColor:o,infoColor:i,warningColor:a,lineHeight:s,fontWeightStrong:l}=e;return Object.assign(Object.assign({},wb),{lineHeight:s,titleFontWeight:l,titleTextColor:t,textColor:r,iconColorError:n,iconColorSuccess:o,iconColorInfo:i,iconColorWarning:a})}const Tb={name:"Result",common:X,self:Eb},Ib={railHeight:"4px",railWidthVertical:"4px",handleSize:"18px",dotHeight:"8px",dotWidth:"8px",dotBorderRadius:"4px"},Rb={name:"Slider",common:X,self(e){const r="0 2px 8px 0 rgba(0, 0, 0, 0.12)",{railColor:t,modalColor:n,primaryColorSuppl:o,popoverColor:i,textColor2:a,cardColor:s,borderRadius:l,fontSize:c,opacityDisabled:u}=e;return Object.assign(Object.assign({},Ib),{fontSize:c,markFontSize:c,railColor:t,railColorHover:t,fillColor:o,fillColorHover:o,opacityDisabled:u,handleColor:"#FFF",dotColor:s,dotColorModal:n,dotColorPopover:i,handleBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowHover:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowActive:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowFocus:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",indicatorColor:i,indicatorBoxShadow:r,indicatorTextColor:a,indicatorBorderRadius:l,dotBorder:`2px solid ${t}`,dotBorderActive:`2px solid ${o}`,dotBoxShadow:""})}};function Ob(e){const{opacityDisabled:r,heightTiny:t,heightSmall:n,heightMedium:o,heightLarge:i,heightHuge:a,primaryColor:s,fontSize:l}=e;return{fontSize:l,textColor:s,sizeTiny:t,sizeSmall:n,sizeMedium:o,sizeLarge:i,sizeHuge:a,color:s,opacitySpinning:r}}const Db={name:"Spin",common:X,self:Ob};function Mb(e){const{textColor2:r,textColor3:t,fontSize:n,fontWeight:o}=e;return{labelFontSize:n,labelFontWeight:o,valueFontWeight:o,valueFontSize:"24px",labelTextColor:t,valuePrefixTextColor:r,valueSuffixTextColor:r,valueTextColor:r}}const kb={name:"Statistic",common:X,self:Mb},Lb={stepHeaderFontSizeSmall:"14px",stepHeaderFontSizeMedium:"16px",indicatorIndexFontSizeSmall:"14px",indicatorIndexFontSizeMedium:"16px",indicatorSizeSmall:"22px",indicatorSizeMedium:"28px",indicatorIconSizeSmall:"14px",indicatorIconSizeMedium:"18px"};function Fb(e){const{fontWeightStrong:r,baseColor:t,textColorDisabled:n,primaryColor:o,errorColor:i,textColor1:a,textColor2:s}=e;return Object.assign(Object.assign({},Lb),{stepHeaderFontWeight:r,indicatorTextColorProcess:t,indicatorTextColorWait:n,indicatorTextColorFinish:o,indicatorTextColorError:i,indicatorBorderColorProcess:o,indicatorBorderColorWait:n,indicatorBorderColorFinish:o,indicatorBorderColorError:i,indicatorColorProcess:o,indicatorColorWait:"#0000",indicatorColorFinish:"#0000",indicatorColorError:"#0000",splitorColorProcess:n,splitorColorWait:n,splitorColorFinish:o,splitorColorError:n,headerTextColorProcess:a,headerTextColorWait:n,headerTextColorFinish:n,headerTextColorError:i,descriptionTextColorProcess:s,descriptionTextColorWait:n,descriptionTextColorFinish:n,descriptionTextColorError:i})}const Nb={name:"Steps",common:X,self:Fb},Bb={buttonHeightSmall:"14px",buttonHeightMedium:"18px",buttonHeightLarge:"22px",buttonWidthSmall:"14px",buttonWidthMedium:"18px",buttonWidthLarge:"22px",buttonWidthPressedSmall:"20px",buttonWidthPressedMedium:"24px",buttonWidthPressedLarge:"28px",railHeightSmall:"18px",railHeightMedium:"22px",railHeightLarge:"26px",railWidthSmall:"32px",railWidthMedium:"40px",railWidthLarge:"48px"},Hb={name:"Switch",common:X,self(e){const{primaryColorSuppl:r,opacityDisabled:t,borderRadius:n,primaryColor:o,textColor2:i,baseColor:a}=e;return Object.assign(Object.assign({},Bb),{iconColor:a,textColor:i,loadingColor:r,opacityDisabled:t,railColor:"rgba(255, 255, 255, .20)",railColorActive:r,buttonBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",buttonColor:"#FFF",railBorderRadiusSmall:n,railBorderRadiusMedium:n,railBorderRadiusLarge:n,buttonBorderRadiusSmall:n,buttonBorderRadiusMedium:n,buttonBorderRadiusLarge:n,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`})}},zb={thPaddingSmall:"6px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"6px",tdPaddingMedium:"12px",tdPaddingLarge:"12px"};function $b(e){const{dividerColor:r,cardColor:t,modalColor:n,popoverColor:o,tableHeaderColor:i,tableColorStriped:a,textColor1:s,textColor2:l,borderRadius:c,fontWeightStrong:u,lineHeight:d,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g}=e;return Object.assign(Object.assign({},zb),{fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,lineHeight:d,borderRadius:c,borderColor:ue(t,r),borderColorModal:ue(n,r),borderColorPopover:ue(o,r),tdColor:t,tdColorModal:n,tdColorPopover:o,tdColorStriped:ue(t,a),tdColorStripedModal:ue(n,a),tdColorStripedPopover:ue(o,a),thColor:ue(t,i),thColorModal:ue(n,i),thColorPopover:ue(o,i),thTextColor:s,tdTextColor:l,thFontWeight:u})}const jb={name:"Table",common:X,self:$b},Ub={tabFontSizeSmall:"14px",tabFontSizeMedium:"14px",tabFontSizeLarge:"16px",tabGapSmallLine:"36px",tabGapMediumLine:"36px",tabGapLargeLine:"36px",tabGapSmallLineVertical:"8px",tabGapMediumLineVertical:"8px",tabGapLargeLineVertical:"8px",tabPaddingSmallLine:"6px 0",tabPaddingMediumLine:"10px 0",tabPaddingLargeLine:"14px 0",tabPaddingVerticalSmallLine:"6px 12px",tabPaddingVerticalMediumLine:"8px 16px",tabPaddingVerticalLargeLine:"10px 20px",tabGapSmallBar:"36px",tabGapMediumBar:"36px",tabGapLargeBar:"36px",tabGapSmallBarVertical:"8px",tabGapMediumBarVertical:"8px",tabGapLargeBarVertical:"8px",tabPaddingSmallBar:"4px 0",tabPaddingMediumBar:"6px 0",tabPaddingLargeBar:"10px 0",tabPaddingVerticalSmallBar:"6px 12px",tabPaddingVerticalMediumBar:"8px 16px",tabPaddingVerticalLargeBar:"10px 20px",tabGapSmallCard:"4px",tabGapMediumCard:"4px",tabGapLargeCard:"4px",tabGapSmallCardVertical:"4px",tabGapMediumCardVertical:"4px",tabGapLargeCardVertical:"4px",tabPaddingSmallCard:"8px 16px",tabPaddingMediumCard:"10px 20px",tabPaddingLargeCard:"12px 24px",tabPaddingSmallSegment:"4px 0",tabPaddingMediumSegment:"6px 0",tabPaddingLargeSegment:"8px 0",tabPaddingVerticalLargeSegment:"0 8px",tabPaddingVerticalSmallCard:"8px 12px",tabPaddingVerticalMediumCard:"10px 16px",tabPaddingVerticalLargeCard:"12px 20px",tabPaddingVerticalSmallSegment:"0 4px",tabPaddingVerticalMediumSegment:"0 6px",tabGapSmallSegment:"0",tabGapMediumSegment:"0",tabGapLargeSegment:"0",tabGapSmallSegmentVertical:"0",tabGapMediumSegmentVertical:"0",tabGapLargeSegmentVertical:"0",panePaddingSmall:"8px 0 0 0",panePaddingMedium:"12px 0 0 0",panePaddingLarge:"16px 0 0 0",closeSize:"18px",closeIconSize:"14px"};function Wb(e){const{textColor2:r,primaryColor:t,textColorDisabled:n,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,tabColor:c,baseColor:u,dividerColor:d,fontWeight:m,textColor1:p,borderRadius:g,fontSize:h,fontWeightStrong:b}=e;return Object.assign(Object.assign({},Ub),{colorSegment:c,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:t,tabTextColorHoverLine:t,tabTextColorDisabledLine:n,tabTextColorSegment:p,tabTextColorActiveSegment:r,tabTextColorHoverSegment:r,tabTextColorDisabledSegment:n,tabTextColorBar:p,tabTextColorActiveBar:t,tabTextColorHoverBar:t,tabTextColorDisabledBar:n,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:t,tabTextColorDisabledCard:n,barColor:t,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,closeBorderRadius:g,tabColor:c,tabColorSegment:u,tabBorderColor:d,tabFontWeightActive:m,tabFontWeight:m,tabBorderRadius:g,paneTextColor:r,fontWeightStrong:b})}const Vb={name:"Tabs",common:X,self(e){const r=Wb(e),{inputColor:t}=e;return r.colorSegment=t,r.tabColorSegment=t,r}};function Gb(e){const{textColor1:r,textColor2:t,fontWeightStrong:n,fontSize:o}=e;return{fontSize:o,titleTextColor:r,textColor:t,titleFontWeight:n}}const qb={name:"Thing",common:X,self:Gb},Yb={titleMarginMedium:"0 0 6px 0",titleMarginLarge:"-2px 0 6px 0",titleFontSizeMedium:"14px",titleFontSizeLarge:"16px",iconSizeMedium:"14px",iconSizeLarge:"14px"},Kb={name:"Timeline",common:X,self(e){const{textColor3:r,infoColorSuppl:t,errorColorSuppl:n,successColorSuppl:o,warningColorSuppl:i,textColor1:a,textColor2:s,railColor:l,fontWeightStrong:c,fontSize:u}=e;return Object.assign(Object.assign({},Yb),{contentFontSize:u,titleFontWeight:c,circleBorder:`2px solid ${r}`,circleBorderInfo:`2px solid ${t}`,circleBorderError:`2px solid ${n}`,circleBorderSuccess:`2px solid ${o}`,circleBorderWarning:`2px solid ${i}`,iconColor:r,iconColorInfo:t,iconColorError:n,iconColorSuccess:o,iconColorWarning:i,titleTextColor:a,contentTextColor:s,metaTextColor:r,lineColor:l})}},Jb={extraFontSizeSmall:"12px",extraFontSizeMedium:"12px",extraFontSizeLarge:"14px",titleFontSizeSmall:"14px",titleFontSizeMedium:"16px",titleFontSizeLarge:"16px",closeSize:"20px",closeIconSize:"16px",headerHeightSmall:"44px",headerHeightMedium:"44px",headerHeightLarge:"50px"},Qb={name:"Transfer",common:X,peers:{Checkbox:rn,Scrollbar:lr,Input:br,Empty:Et,Button:hr},self(e){const{fontWeight:r,fontSizeLarge:t,fontSizeMedium:n,fontSizeSmall:o,heightLarge:i,heightMedium:a,borderRadius:s,inputColor:l,tableHeaderColor:c,textColor1:u,textColorDisabled:d,textColor2:m,textColor3:p,hoverColor:g,closeColorHover:h,closeColorPressed:b,closeIconColor:v,closeIconColorHover:S,closeIconColorPressed:y,dividerColor:A}=e;return Object.assign(Object.assign({},Jb),{itemHeightSmall:a,itemHeightMedium:a,itemHeightLarge:i,fontSizeSmall:o,fontSizeMedium:n,fontSizeLarge:t,borderRadius:s,dividerColor:A,borderColor:"#0000",listColor:l,headerColor:c,titleTextColor:u,titleTextColorDisabled:d,extraTextColor:p,extraTextColorDisabled:d,itemTextColor:m,itemTextColorDisabled:d,itemColorPending:g,titleFontWeight:r,closeColorHover:h,closeColorPressed:b,closeIconColor:v,closeIconColorHover:S,closeIconColorPressed:y})}};function Zb(e){const{borderRadiusSmall:r,dividerColor:t,hoverColor:n,pressedColor:o,primaryColor:i,textColor3:a,textColor2:s,textColorDisabled:l,fontSize:c}=e;return{fontSize:c,lineHeight:"1.5",nodeHeight:"30px",nodeWrapperPadding:"3px 0",nodeBorderRadius:r,nodeColorHover:n,nodeColorPressed:o,nodeColorActive:le(i,{alpha:.1}),arrowColor:a,nodeTextColor:s,nodeTextColorDisabled:l,loadingColor:i,dropMarkColor:i,lineColor:t}}const ju={name:"Tree",common:X,peers:{Checkbox:rn,Scrollbar:lr,Empty:Et},self(e){const{primaryColor:r}=e,t=Zb(e);return t.nodeColorActive=le(r,{alpha:.15}),t}},Xb={name:"TreeSelect",common:X,peers:{Tree:ju,Empty:Et,InternalSelection:ba}},eC={headerFontSize1:"30px",headerFontSize2:"22px",headerFontSize3:"18px",headerFontSize4:"16px",headerFontSize5:"16px",headerFontSize6:"16px",headerMargin1:"28px 0 20px 0",headerMargin2:"28px 0 20px 0",headerMargin3:"28px 0 20px 0",headerMargin4:"28px 0 18px 0",headerMargin5:"28px 0 18px 0",headerMargin6:"28px 0 18px 0",headerPrefixWidth1:"16px",headerPrefixWidth2:"16px",headerPrefixWidth3:"12px",headerPrefixWidth4:"12px",headerPrefixWidth5:"12px",headerPrefixWidth6:"12px",headerBarWidth1:"4px",headerBarWidth2:"4px",headerBarWidth3:"3px",headerBarWidth4:"3px",headerBarWidth5:"3px",headerBarWidth6:"3px",pMargin:"16px 0 16px 0",liMargin:".25em 0 0 0",olPadding:"0 0 0 2em",ulPadding:"0 0 0 2em"};function rC(e){const{primaryColor:r,textColor2:t,borderColor:n,lineHeight:o,fontSize:i,borderRadiusSmall:a,dividerColor:s,fontWeightStrong:l,textColor1:c,textColor3:u,infoColor:d,warningColor:m,errorColor:p,successColor:g,codeColor:h}=e;return Object.assign(Object.assign({},eC),{aTextColor:r,blockquoteTextColor:t,blockquotePrefixColor:n,blockquoteLineHeight:o,blockquoteFontSize:i,codeBorderRadius:a,liTextColor:t,liLineHeight:o,liFontSize:i,hrColor:s,headerFontWeight:l,headerTextColor:c,pTextColor:t,pTextColor1Depth:c,pTextColor2Depth:t,pTextColor3Depth:u,pLineHeight:o,pFontSize:i,headerBarColor:r,headerBarColorPrimary:r,headerBarColorInfo:d,headerBarColorError:p,headerBarColorWarning:m,headerBarColorSuccess:g,textColor:t,textColor1Depth:c,textColor2Depth:t,textColor3Depth:u,textColorPrimary:r,textColorInfo:d,textColorSuccess:g,textColorWarning:m,textColorError:p,codeTextColor:t,codeColor:h,codeBorder:"1px solid #0000"})}const tC={name:"Typography",common:X,self:rC};function nC(e){const{iconColor:r,primaryColor:t,errorColor:n,textColor2:o,successColor:i,opacityDisabled:a,actionColor:s,borderColor:l,hoverColor:c,lineHeight:u,borderRadius:d,fontSize:m}=e;return{fontSize:m,lineHeight:u,borderRadius:d,draggerColor:s,draggerBorder:`1px dashed ${l}`,draggerBorderHover:`1px dashed ${t}`,itemColorHover:c,itemColorHoverError:le(n,{alpha:.06}),itemTextColor:o,itemTextColorError:n,itemTextColorSuccess:i,itemIconColor:r,itemDisabledOpacity:a,itemBorderImageCardError:`1px solid ${n}`,itemBorderImageCard:`1px solid ${l}`}}const oC={name:"Upload",common:X,peers:{Button:hr,Progress:$u},self(e){const{errorColor:r}=e,t=nC(e);return t.itemColorHoverError=le(r,{alpha:.09}),t}},iC={name:"Watermark",common:X,self(e){const{fontFamily:r}=e;return{fontFamily:r}}},aC={name:"FloatButton",common:X,self(e){const{popoverColor:r,textColor2:t,buttonColor2Hover:n,buttonColor2Pressed:o,primaryColor:i,primaryColorHover:a,primaryColorPressed:s,baseColor:l,borderRadius:c}=e;return{color:r,textColor:t,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)",colorHover:n,colorPressed:o,colorPrimary:i,colorPrimaryHover:a,colorPrimaryPressed:s,textColorPrimary:l,borderRadiusSquare:c}}};function sC(e){const{borderRadius:r,fontSizeMini:t,fontSizeTiny:n,fontSizeSmall:o,fontWeight:i,textColor2:a,cardColor:s,buttonColor2Hover:l}=e;return{activeColors:["#9be9a8","#40c463","#30a14e","#216e39"],borderRadius:r,borderColor:s,textColor:a,mininumColor:l,fontWeight:i,loadingColorStart:"rgba(0, 0, 0, 0.06)",loadingColorEnd:"rgba(0, 0, 0, 0.12)",rectSizeSmall:"10px",rectSizeMedium:"11px",rectSizeLarge:"12px",borderRadiusSmall:"2px",borderRadiusMedium:"2px",borderRadiusLarge:"2px",xGapSmall:"2px",xGapMedium:"3px",xGapLarge:"3px",yGapSmall:"2px",yGapMedium:"3px",yGapLarge:"3px",fontSizeSmall:n,fontSizeMedium:t,fontSizeLarge:o}}const lC={name:"Heatmap",common:X,self(e){const r=sC(e);return Object.assign(Object.assign({},r),{activeColors:["#0d4429","#006d32","#26a641","#39d353"],mininumColor:"rgba(255, 255, 255, 0.1)",loadingColorStart:"rgba(255, 255, 255, 0.12)",loadingColorEnd:"rgba(255, 255, 255, 0.18)"})}};function cC(e){const{primaryColor:r,baseColor:t}=e;return{color:r,iconColor:t}}const uC={name:"IconWrapper",common:X,self:cC},dC={name:"Image",common:X,peers:{Tooltip:$o},self:e=>{const{textColor2:r}=e;return{toolbarIconColor:r,toolbarColor:"rgba(0, 0, 0, .35)",toolbarBoxShadow:"none",toolbarBorderRadius:"24px"}}},fC={extraFontSize:"12px",width:"440px"},pC={name:"Transfer",common:X,peers:{Checkbox:rn,Scrollbar:lr,Input:br,Empty:Et,Button:hr},self(e){const{iconColorDisabled:r,iconColor:t,fontWeight:n,fontSizeLarge:o,fontSizeMedium:i,fontSizeSmall:a,heightLarge:s,heightMedium:l,heightSmall:c,borderRadius:u,inputColor:d,tableHeaderColor:m,textColor1:p,textColorDisabled:g,textColor2:h,hoverColor:b}=e;return Object.assign(Object.assign({},fC),{itemHeightSmall:c,itemHeightMedium:l,itemHeightLarge:s,fontSizeSmall:a,fontSizeMedium:i,fontSizeLarge:o,borderRadius:u,borderColor:"#0000",listColor:d,headerColor:m,titleTextColor:p,titleTextColorDisabled:g,extraTextColor:h,filterDividerColor:"#0000",itemTextColor:h,itemTextColorDisabled:g,itemColorPending:b,titleFontWeight:n,iconColor:t,iconColorDisabled:r})}};function hC(){return{}}const mC={name:"Marquee",common:X,self:hC},gC={name:"QrCode",common:X,self:e=>({borderRadius:e.borderRadius})},vC={name:"Skeleton",common:X,self(e){const{heightSmall:r,heightMedium:t,heightLarge:n,borderRadius:o}=e;return{color:"rgba(255, 255, 255, 0.12)",colorEnd:"rgba(255, 255, 255, 0.18)",borderRadius:o,heightSmall:r,heightMedium:t,heightLarge:n}}},bC={name:"Split",common:X},CC=()=>({}),SC={name:"Equation",common:X,self:CC},xC={name:"FloatButtonGroup",common:X,self(e){const{popoverColor:r,dividerColor:t,borderRadius:n}=e;return{color:r,buttonBorderColor:t,borderRadiusSquare:n,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)"}}},_C={name:"dark",common:X,Alert:m1,Anchor:S1,AutoComplete:P1,Avatar:yu,AvatarGroup:E1,BackTop:I1,Badge:R1,Breadcrumb:M1,Button:hr,ButtonGroup:rb,Calendar:N1,Card:Au,Carousel:$1,Cascader:V1,Checkbox:rn,Code:wu,Collapse:q1,CollapseTransition:rv,ColorPicker:nv,DataTable:hv,DatePicker:xv,Descriptions:Pv,Dialog:Fu,Divider:Vv,Drawer:qv,Dropdown:Ca,DynamicInput:Kv,DynamicTags:Qv,Element:Zv,Empty:Et,Ellipsis:Mu,Equation:SC,Flex:eb,Form:ob,GradientText:ib,Heatmap:lC,Icon:gv,IconWrapper:uC,Image:dC,Input:br,InputNumber:ab,InputOtp:lb,LegacyTransfer:pC,Layout:cb,List:fb,LoadingBar:Iv,Log:pb,Menu:vb,Mention:hb,Message:Mv,Modal:Tv,Notification:Uv,PageHeader:Sb,Pagination:Du,Popconfirm:yb,Popover:Tt,Popselect:Iu,Progress:$u,QrCode:gC,Radio:ku,Rate:Ab,Result:Tb,Row:ub,Scrollbar:lr,Select:Ou,Skeleton:vC,Slider:Rb,Space:zu,Spin:Db,Statistic:kb,Steps:Nb,Switch:Hb,Table:jb,Tabs:Vb,Tag:Su,Thing:qb,TimePicker:Lu,Timeline:Kb,Tooltip:$o,Transfer:Qb,Tree:ju,TreeSelect:Xb,Typography:tC,Upload:oC,Watermark:iC,Split:bC,FloatButton:aC,FloatButtonGroup:xC,Marquee:mC},Uu="theme",yC=()=>{try{return localStorage.getItem(Uu)}catch{return null}},PC=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,ai=typeof window<"u"?new URLSearchParams(window.location.search).get("theme"):null,Ms=yC(),jr=De(ai==="dark"||ai==="light"?ai==="dark":Ms?Ms==="dark":PC),ks=()=>{jr.value=!jr.value};ra(()=>{const e=document.documentElement;e.classList.toggle("dark",jr.value),e.style.colorScheme=jr.value?"dark":"light";try{localStorage.setItem(Uu,jr.value?"dark":"light")}catch{}});const AC={__name:"App",setup(e){const r={common:{fontFamily:"Microsoft JhengHei"}};return(t,n)=>{const o=hf("router-view");return Ke(),jt(Qe(iv),{theme:Qe(jr)?Qe(_C):null,"theme-overrides":r,abstract:""},{default:Nt(()=>[ke(Qe(zv),{placement:"top-right"},{default:Nt(()=>[ke(o)]),_:1})]),_:1},8,["theme"])}}};/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Dt=typeof document<"u";function Wu(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function wC(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&Wu(e.default)}const Pe=Object.assign;function si(e,r){const t={};for(const n in r){const o=r[n];t[n]=wr(o)?o.map(e):e(o)}return t}const _n=()=>{},wr=Array.isArray;function Ls(e,r){const t={};for(const n in e)t[n]=n in r?r[n]:e[n];return t}const Vu=/#/g,EC=/&/g,TC=/\//g,IC=/=/g,RC=/\?/g,Gu=/\+/g,OC=/%5B/g,DC=/%5D/g,qu=/%5E/g,MC=/%60/g,Yu=/%7B/g,kC=/%7C/g,Ku=/%7D/g,LC=/%20/g;function Sa(e){return e==null?"":encodeURI(""+e).replace(kC,"|").replace(OC,"[").replace(DC,"]")}function FC(e){return Sa(e).replace(Yu,"{").replace(Ku,"}").replace(qu,"^")}function Bi(e){return Sa(e).replace(Gu,"%2B").replace(LC,"+").replace(Vu,"%23").replace(EC,"%26").replace(MC,"`").replace(Yu,"{").replace(Ku,"}").replace(qu,"^")}function NC(e){return Bi(e).replace(IC,"%3D")}function BC(e){return Sa(e).replace(Vu,"%23").replace(RC,"%3F")}function HC(e){return BC(e).replace(TC,"%2F")}function Mn(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const zC=/\/$/,$C=e=>e.replace(zC,"");function li(e,r,t="/"){let n,o={},i="",a="";const s=r.indexOf("#");let l=r.indexOf("?");return l=s>=0&&l>s?-1:l,l>=0&&(n=r.slice(0,l),i=r.slice(l,s>0?s:r.length),o=e(i.slice(1))),s>=0&&(n=n||r.slice(0,s),a=r.slice(s,r.length)),n=VC(n??r,t),{fullPath:n+i+a,path:n,query:o,hash:Mn(a)}}function jC(e,r){const t=r.query?e(r.query):"";return r.path+(t&&"?")+t+(r.hash||"")}function Fs(e,r){return!r||!e.toLowerCase().startsWith(r.toLowerCase())?e:e.slice(r.length)||"/"}function UC(e,r,t){const n=r.matched.length-1,o=t.matched.length-1;return n>-1&&n===o&&qt(r.matched[n],t.matched[o])&&Ju(r.params,t.params)&&e(r.query)===e(t.query)&&r.hash===t.hash}function qt(e,r){return(e.aliasOf||e)===(r.aliasOf||r)}function Ju(e,r){if(Object.keys(e).length!==Object.keys(r).length)return!1;for(var t in e)if(!WC(e[t],r[t]))return!1;return!0}function WC(e,r){return wr(e)?Ns(e,r):wr(r)?Ns(r,e):(e==null?void 0:e.valueOf())===(r==null?void 0:r.valueOf())}function Ns(e,r){return wr(r)?e.length===r.length&&e.every((t,n)=>t===r[n]):e.length===1&&e[0]===r}function VC(e,r){if(e.startsWith("/"))return e;if(!e)return r;const t=r.split("/"),n=e.split("/"),o=n[n.length-1];(o===".."||o===".")&&n.push("");let i=t.length-1,a,s;for(a=0;a<n.length;a++)if(s=n[a],s!==".")if(s==="..")i>1&&i--;else break;return t.slice(0,i).join("/")+"/"+n.slice(a).join("/")}const Zr={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let Hi=(function(e){return e.pop="pop",e.push="push",e})({}),ci=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function GC(e){if(!e)if(Dt){const r=document.querySelector("base");e=r&&r.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),$C(e)}const qC=/^[^#]+#/;function YC(e,r){return e.replace(qC,"#")+r}function KC(e,r){const t=document.documentElement.getBoundingClientRect(),n=e.getBoundingClientRect();return{behavior:r.behavior,left:n.left-t.left-(r.left||0),top:n.top-t.top-(r.top||0)}}const jo=()=>({left:window.scrollX,top:window.scrollY});function JC(e){let r;if("el"in e){const t=e.el,n=typeof t=="string"&&t.startsWith("#"),o=typeof t=="string"?n?document.getElementById(t.slice(1)):document.querySelector(t):t;if(!o)return;r=KC(o,e)}else r=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(r):window.scrollTo(r.left!=null?r.left:window.scrollX,r.top!=null?r.top:window.scrollY)}function Bs(e,r){return(history.state?history.state.position-r:-1)+e}const zi=new Map;function QC(e,r){zi.set(e,r)}function ZC(e){const r=zi.get(e);return zi.delete(e),r}function XC(e){return typeof e=="string"||e&&typeof e=="object"}function Qu(e){return typeof e=="string"||typeof e=="symbol"}let Fe=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const Zu=Symbol("");Fe.MATCHER_NOT_FOUND+"",Fe.NAVIGATION_GUARD_REDIRECT+"",Fe.NAVIGATION_ABORTED+"",Fe.NAVIGATION_CANCELLED+"",Fe.NAVIGATION_DUPLICATED+"";function Yt(e,r){return Pe(new Error,{type:e,[Zu]:!0},r)}function Nr(e,r){return e instanceof Error&&Zu in e&&(r==null||!!(e.type&r))}const eS=["params","query","hash"];function rS(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const r={};for(const t of eS)t in e&&(r[t]=e[t]);return JSON.stringify(r,null,2)}function tS(e){const r={};if(e===""||e==="?")return r;const t=(e[0]==="?"?e.slice(1):e).split("&");for(let n=0;n<t.length;++n){const o=t[n].replace(Gu," "),i=o.indexOf("="),a=Mn(i<0?o:o.slice(0,i)),s=i<0?null:Mn(o.slice(i+1));if(a in r){let l=r[a];wr(l)||(l=r[a]=[l]),l.push(s)}else r[a]=s}return r}function Hs(e){let r="";for(let t in e){const n=e[t];if(t=NC(t),n==null){n!==void 0&&(r+=(r.length?"&":"")+t);continue}(wr(n)?n.map(o=>o&&Bi(o)):[n&&Bi(n)]).forEach(o=>{o!==void 0&&(r+=(r.length?"&":"")+t,o!=null&&(r+="="+o))})}return r}function nS(e){const r={};for(const t in e){const n=e[t];n!==void 0&&(r[t]=wr(n)?n.map(o=>o==null?null:""+o):n==null?n:""+n)}return r}const oS=Symbol(""),zs=Symbol(""),xa=Symbol(""),Xu=Symbol(""),$i=Symbol("");function un(){let e=[];function r(n){return e.push(n),()=>{const o=e.indexOf(n);o>-1&&e.splice(o,1)}}function t(){e=[]}return{add:r,list:()=>e.slice(),reset:t}}function tt(e,r,t,n,o,i=a=>a()){const a=n&&(n.enterCallbacks[o]=n.enterCallbacks[o]||[]);return()=>new Promise((s,l)=>{const c=m=>{m===!1?l(Yt(Fe.NAVIGATION_ABORTED,{from:t,to:r})):m instanceof Error?l(m):XC(m)?l(Yt(Fe.NAVIGATION_GUARD_REDIRECT,{from:r,to:m})):(a&&n.enterCallbacks[o]===a&&typeof m=="function"&&a.push(m),s())},u=i(()=>e.call(n&&n.instances[o],r,t,c));let d=Promise.resolve(u);e.length<3&&(d=d.then(c)),d.catch(m=>l(m))})}function ui(e,r,t,n,o=i=>i()){const i=[];for(const a of e)for(const s in a.components){let l=a.components[s];if(!(r!=="beforeRouteEnter"&&!a.instances[s]))if(Wu(l)){const c=(l.__vccOpts||l)[r];c&&i.push(tt(c,t,n,a,s,o))}else{let c=l();i.push(()=>c.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${s}" at "${a.path}"`);const d=wC(u)?u.default:u;a.mods[s]=u,a.components[s]=d;const m=(d.__vccOpts||d)[r];return m&&tt(m,t,n,a,s,o)()}))}}return i}function iS(e,r){const t=[],n=[],o=[],i=Math.max(r.matched.length,e.matched.length);for(let a=0;a<i;a++){const s=r.matched[a];s&&(e.matched.find(c=>qt(c,s))?n.push(s):t.push(s));const l=e.matched[a];l&&(r.matched.find(c=>qt(c,l))||o.push(l))}return[t,n,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let aS=()=>location.protocol+"//"+location.host;function ed(e,r){const{pathname:t,search:n,hash:o}=r,i=e.indexOf("#");if(i>-1){let a=o.includes(e.slice(i))?e.slice(i).length:1,s=o.slice(a);return s[0]!=="/"&&(s="/"+s),Fs(s,"")}return Fs(t,e)+n+o}function sS(e,r,t,n){let o=[],i=[],a=null;const s=({state:m})=>{const p=ed(e,location),g=t.value,h=r.value;let b=0;if(m){if(t.value=p,r.value=m,a&&a===g){a=null;return}b=h?m.position-h.position:0}else n(p);o.forEach(v=>{v(t.value,g,{delta:b,type:Hi.pop,direction:b?b>0?ci.forward:ci.back:ci.unknown})})};function l(){a=t.value}function c(m){o.push(m);const p=()=>{const g=o.indexOf(m);g>-1&&o.splice(g,1)};return i.push(p),p}function u(){if(document.visibilityState==="hidden"){const{history:m}=window;if(!m.state)return;m.replaceState(Pe({},m.state,{scroll:jo()}),"")}}function d(){for(const m of i)m();i=[],window.removeEventListener("popstate",s),window.removeEventListener("pagehide",u),document.removeEventListener("visibilitychange",u)}return window.addEventListener("popstate",s),window.addEventListener("pagehide",u),document.addEventListener("visibilitychange",u),{pauseListeners:l,listen:c,destroy:d}}function $s(e,r,t,n=!1,o=!1){return{back:e,current:r,forward:t,replaced:n,position:window.history.length,scroll:o?jo():null}}function lS(e){const{history:r,location:t}=window,n={value:ed(e,t)},o={value:r.state};o.value||i(n.value,{back:null,current:n.value,forward:null,position:r.length-1,replaced:!0,scroll:null},!0);function i(l,c,u){const d=e.indexOf("#"),m=d>-1?(t.host&&document.querySelector("base")?e:e.slice(d))+l:aS()+e+l;try{r[u?"replaceState":"pushState"](c,"",m),o.value=c}catch(p){console.error(p),t[u?"replace":"assign"](m)}}function a(l,c){i(l,Pe({},r.state,$s(o.value.back,l,o.value.forward,!0),c,{position:o.value.position}),!0),n.value=l}function s(l,c){const u=Pe({},o.value,r.state,{forward:l,scroll:jo()});i(u.current,u,!0),i(l,Pe({},$s(n.value,l,null),{position:u.position+1},c),!1),n.value=l}return{location:n,state:o,push:s,replace:a}}function cS(e){e=GC(e);const r=lS(e),t=sS(e,r.state,r.location,r.replace);function n(i,a=!0){a||t.pauseListeners(),history.go(i)}const o=Pe({location:"",base:e,go:n,createHref:YC.bind(null,e)},r,t);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>r.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>r.state.value}),o}let bt=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var We=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(We||{});const uS={type:bt.Static,value:""},dS=/[a-zA-Z0-9_]/;function fS(e){if(!e)return[[]];if(e==="/")return[[uS]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function r(p){throw new Error(`ERR (${t})/"${c}": ${p}`)}let t=We.Static,n=t;const o=[];let i;function a(){i&&o.push(i),i=[]}let s=0,l,c="",u="";function d(){c&&(t===We.Static?i.push({type:bt.Static,value:c}):t===We.Param||t===We.ParamRegExp||t===We.ParamRegExpEnd?(i.length>1&&(l==="*"||l==="+")&&r(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),i.push({type:bt.Param,value:c,regexp:u,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):r("Invalid state to consume buffer"),c="")}function m(){c+=l}for(;s<e.length;){if(l=e[s++],l==="\\"&&t!==We.ParamRegExp){n=t,t=We.EscapeNext;continue}switch(t){case We.Static:l==="/"?(c&&d(),a()):l===":"?(d(),t=We.Param):m();break;case We.EscapeNext:m(),t=n;break;case We.Param:l==="("?t=We.ParamRegExp:dS.test(l)?m():(d(),t=We.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--);break;case We.ParamRegExp:l===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+l:t=We.ParamRegExpEnd:u+=l;break;case We.ParamRegExpEnd:d(),t=We.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--,u="";break;default:r("Unknown state");break}}return t===We.ParamRegExp&&r(`Unfinished custom RegExp for param "${c}"`),d(),a(),o}const js="[^/]+?",pS={sensitive:!1,strict:!1,start:!0,end:!0};var ur=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(ur||{});const hS=/[.+*?^${}()[\]/\\]/g;function mS(e,r){const t=Pe({},pS,r),n=[];let o=t.start?"^":"";const i=[];for(const c of e){const u=c.length?[]:[ur.Root];t.strict&&!c.length&&(o+="/");for(let d=0;d<c.length;d++){const m=c[d];let p=ur.Segment+(t.sensitive?ur.BonusCaseSensitive:0);if(m.type===bt.Static)d||(o+="/"),o+=m.value.replace(hS,"\\$&"),p+=ur.Static;else if(m.type===bt.Param){const{value:g,repeatable:h,optional:b,regexp:v}=m;i.push({name:g,repeatable:h,optional:b});const S=v||js;if(S!==js){p+=ur.BonusCustomRegExp;try{`${S}`}catch(A){throw new Error(`Invalid custom RegExp for param "${g}" (${S}): `+A.message)}}let y=h?`((?:${S})(?:/(?:${S}))*)`:`(${S})`;d||(y=b&&c.length<2?`(?:/${y})`:"/"+y),b&&(y+="?"),o+=y,p+=ur.Dynamic,b&&(p+=ur.BonusOptional),h&&(p+=ur.BonusRepeatable),S===".*"&&(p+=ur.BonusWildcard)}u.push(p)}n.push(u)}if(t.strict&&t.end){const c=n.length-1;n[c][n[c].length-1]+=ur.BonusStrict}t.strict||(o+="/?"),t.end?o+="$":t.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const a=new RegExp(o,t.sensitive?"":"i");function s(c){const u=c.match(a),d={};if(!u)return null;for(let m=1;m<u.length;m++){const p=u[m]||"",g=i[m-1];d[g.name]=p&&g.repeatable?p.split("/"):p}return d}function l(c){let u="",d=!1;for(const m of e){(!d||!u.endsWith("/"))&&(u+="/"),d=!1;for(const p of m)if(p.type===bt.Static)u+=p.value;else if(p.type===bt.Param){const{value:g,repeatable:h,optional:b}=p,v=g in c?c[g]:"";if(wr(v)&&!h)throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);const S=wr(v)?v.join("/"):v;if(!S)if(b)m.length<2&&(u.endsWith("/")?u=u.slice(0,-1):d=!0);else throw new Error(`Missing required param "${g}"`);u+=S}}return u||"/"}return{re:a,score:n,keys:i,parse:s,stringify:l}}function gS(e,r){let t=0;for(;t<e.length&&t<r.length;){const n=r[t]-e[t];if(n)return n;t++}return e.length<r.length?e.length===1&&e[0]===ur.Static+ur.Segment?-1:1:e.length>r.length?r.length===1&&r[0]===ur.Static+ur.Segment?1:-1:0}function rd(e,r){let t=0;const n=e.score,o=r.score;for(;t<n.length&&t<o.length;){const i=gS(n[t],o[t]);if(i)return i;t++}if(Math.abs(o.length-n.length)===1){if(Us(n))return 1;if(Us(o))return-1}return o.length-n.length}function Us(e){const r=e[e.length-1];return e.length>0&&r[r.length-1]<0}const vS={strict:!1,end:!0,sensitive:!1};function bS(e,r,t){const n=mS(fS(e.path),t),o=Pe(n,{record:e,parent:r,children:[],alias:[]});return r&&!o.record.aliasOf==!r.record.aliasOf&&r.children.push(o),o}function CS(e,r){const t=[],n=new Map;r=Ls(vS,r);function o(d){return n.get(d)}function i(d,m,p){const g=!p,h=Vs(d);h.aliasOf=p&&p.record;const b=Ls(r,d),v=[h];if("alias"in d){const A=typeof d.alias=="string"?[d.alias]:d.alias;for(const w of A)v.push(Vs(Pe({},h,{components:p?p.record.components:h.components,path:w,aliasOf:p?p.record:h})))}let S,y;for(const A of v){const{path:w}=A;if(m&&w[0]!=="/"){const M=m.record.path,N=M[M.length-1]==="/"?"":"/";A.path=m.record.path+(w&&N+w)}if(S=bS(A,m,b),p?p.alias.push(S):(y=y||S,y!==S&&y.alias.push(S),g&&d.name&&!Gs(S)&&a(d.name)),td(S)&&l(S),h.children){const M=h.children;for(let N=0;N<M.length;N++)i(M[N],S,p&&p.children[N])}p=p||S}return y?()=>{a(y)}:_n}function a(d){if(Qu(d)){const m=n.get(d);m&&(n.delete(d),t.splice(t.indexOf(m),1),m.children.forEach(a),m.alias.forEach(a))}else{const m=t.indexOf(d);m>-1&&(t.splice(m,1),d.record.name&&n.delete(d.record.name),d.children.forEach(a),d.alias.forEach(a))}}function s(){return t}function l(d){const m=_S(d,t);t.splice(m,0,d),d.record.name&&!Gs(d)&&n.set(d.record.name,d)}function c(d,m){let p,g={},h,b;if("name"in d&&d.name){if(p=n.get(d.name),!p)throw Yt(Fe.MATCHER_NOT_FOUND,{location:d});b=p.record.name,g=Pe(Ws(m.params,p.keys.filter(y=>!y.optional).concat(p.parent?p.parent.keys.filter(y=>y.optional):[]).map(y=>y.name)),d.params&&Ws(d.params,p.keys.map(y=>y.name))),h=p.stringify(g)}else if(d.path!=null)h=d.path,p=t.find(y=>y.re.test(h)),p&&(g=p.parse(h),b=p.record.name);else{if(p=m.name?n.get(m.name):t.find(y=>y.re.test(m.path)),!p)throw Yt(Fe.MATCHER_NOT_FOUND,{location:d,currentLocation:m});b=p.record.name,g=Pe({},m.params,d.params),h=p.stringify(g)}const v=[];let S=p;for(;S;)v.unshift(S.record),S=S.parent;return{name:b,path:h,params:g,matched:v,meta:xS(v)}}e.forEach(d=>i(d));function u(){t.length=0,n.clear()}return{addRoute:i,resolve:c,removeRoute:a,clearRoutes:u,getRoutes:s,getRecordMatcher:o}}function Ws(e,r){const t={};for(const n of r)n in e&&(t[n]=e[n]);return t}function Vs(e){const r={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:SS(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(r,"mods",{value:{}}),r}function SS(e){const r={},t=e.props||!1;if("component"in e)r.default=t;else for(const n in e.components)r[n]=typeof t=="object"?t[n]:t;return r}function Gs(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function xS(e){return e.reduce((r,t)=>Pe(r,t.meta),{})}function _S(e,r){let t=0,n=r.length;for(;t!==n;){const i=t+n>>1;rd(e,r[i])<0?n=i:t=i+1}const o=yS(e);return o&&(n=r.lastIndexOf(o,n-1)),n}function yS(e){let r=e;for(;r=r.parent;)if(td(r)&&rd(e,r)===0)return r}function td({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function qs(e){const r=qe(xa),t=qe(Xu),n=Ce(()=>{const l=Qe(e.to);return r.resolve(l)}),o=Ce(()=>{const{matched:l}=n.value,{length:c}=l,u=l[c-1],d=t.matched;if(!u||!d.length)return-1;const m=d.findIndex(qt.bind(null,u));if(m>-1)return m;const p=Ys(l[c-2]);return c>1&&Ys(u)===p&&d[d.length-1].path!==p?d.findIndex(qt.bind(null,l[c-2])):m}),i=Ce(()=>o.value>-1&&TS(t.params,n.value.params)),a=Ce(()=>o.value>-1&&o.value===t.matched.length-1&&Ju(t.params,n.value.params));function s(l={}){if(ES(l)){const c=r[Qe(e.replace)?"replace":"push"](Qe(e.to)).catch(_n);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:n,href:Ce(()=>n.value.href),isActive:i,isExactActive:a,navigate:s}}function PS(e){return e.length===1?e[0]:e}const AS=Ye({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:qs,setup(e,{slots:r}){const t=Ln(qs(e)),{options:n}=qe(xa),o=Ce(()=>({[Ks(e.activeClass,n.linkActiveClass,"router-link-active")]:t.isActive,[Ks(e.exactActiveClass,n.linkExactActiveClass,"router-link-exact-active")]:t.isExactActive}));return()=>{const i=r.default&&PS(r.default(t));return e.custom?i:te("a",{"aria-current":t.isExactActive?e.ariaCurrentValue:null,href:t.href,onClick:t.navigate,class:o.value},i)}}}),wS=AS;function ES(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const r=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(r))return}return e.preventDefault&&e.preventDefault(),!0}}function TS(e,r){for(const t in r){const n=r[t],o=e[t];if(typeof n=="string"){if(n!==o)return!1}else if(!wr(o)||o.length!==n.length||n.some((i,a)=>i.valueOf()!==o[a].valueOf()))return!1}return!0}function Ys(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const Ks=(e,r,t)=>e??r??t,IS=Ye({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:r,slots:t}){const n=qe($i),o=Ce(()=>e.route||n.value),i=qe(zs,0),a=Ce(()=>{let c=Qe(i);const{matched:u}=o.value;let d;for(;(d=u[c])&&!d.components;)c++;return c}),s=Ce(()=>o.value.matched[a.value]);at(zs,Ce(()=>a.value+1)),at(oS,s),at($i,o);const l=De();return xt(()=>[l.value,s.value,e.name],([c,u,d],[m,p,g])=>{u&&(u.instances[d]=c,p&&p!==u&&c&&c===m&&(u.leaveGuards.size||(u.leaveGuards=p.leaveGuards),u.updateGuards.size||(u.updateGuards=p.updateGuards))),c&&u&&(!p||!qt(u,p)||!m)&&(u.enterCallbacks[d]||[]).forEach(h=>h(c))},{flush:"post"}),()=>{const c=o.value,u=e.name,d=s.value,m=d&&d.components[u];if(!m)return Js(t.default,{Component:m,route:c});const p=d.props[u],g=p?p===!0?c.params:typeof p=="function"?p(c):p:null,b=te(m,Pe({},g,r,{onVnodeUnmounted:v=>{v.component.isUnmounted&&(d.instances[u]=null)},ref:l}));return Js(t.default,{Component:b,route:c})||b}}});function Js(e,r){if(!e)return null;const t=e(r);return t.length===1?t[0]:t}const RS=IS;function OS(e){const r=CS(e.routes,e),t=e.parseQuery||tS,n=e.stringifyQuery||Hs,o=e.history,i=un(),a=un(),s=un(),l=Pl(Zr);let c=Zr;Dt&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=si.bind(null,G=>""+G),d=si.bind(null,HC),m=si.bind(null,Mn);function p(G,Q){let K,ie;return Qu(G)?(K=r.getRecordMatcher(G),ie=Q):ie=G,r.addRoute(ie,K)}function g(G){const Q=r.getRecordMatcher(G);Q&&r.removeRoute(Q)}function h(){return r.getRoutes().map(G=>G.record)}function b(G){return!!r.getRecordMatcher(G)}function v(G,Q){if(Q=Pe({},Q||l.value),typeof G=="string"){const f=li(t,G,Q.path),O=r.resolve({path:f.path},Q),I=o.createHref(f.fullPath);return Pe(f,O,{params:m(O.params),hash:Mn(f.hash),redirectedFrom:void 0,href:I})}let K;if(G.path!=null)K=Pe({},G,{path:li(t,G.path,Q.path).path});else{const f=Pe({},G.params);for(const O in f)f[O]==null&&delete f[O];K=Pe({},G,{params:d(f)}),Q.params=d(Q.params)}const ie=r.resolve(K,Q),pe=G.hash||"";ie.params=u(m(ie.params));const E=jC(n,Pe({},G,{hash:FC(pe),path:ie.path})),R=o.createHref(E);return Pe({fullPath:E,hash:pe,query:n===Hs?nS(G.query):G.query||{}},ie,{redirectedFrom:void 0,href:R})}function S(G){return typeof G=="string"?li(t,G,l.value.path):Pe({},G)}function y(G,Q){if(c!==G)return Yt(Fe.NAVIGATION_CANCELLED,{from:Q,to:G})}function A(G){return N(G)}function w(G){return A(Pe(S(G),{replace:!0}))}function M(G,Q){const K=G.matched[G.matched.length-1];if(K&&K.redirect){const{redirect:ie}=K;let pe=typeof ie=="function"?ie(G,Q):ie;return typeof pe=="string"&&(pe=pe.includes("?")||pe.includes("#")?pe=S(pe):{path:pe},pe.params={}),Pe({query:G.query,hash:G.hash,params:pe.path!=null?{}:G.params},pe)}}function N(G,Q){const K=c=v(G),ie=l.value,pe=G.state,E=G.force,R=G.replace===!0,f=M(K,ie);if(f)return N(Pe(S(f),{state:typeof f=="object"?Pe({},pe,f.state):pe,force:E,replace:R}),Q||K);const O=K;O.redirectedFrom=Q;let I;return!E&&UC(n,ie,K)&&(I=Yt(Fe.NAVIGATION_DUPLICATED,{to:O,from:ie}),j(ie,ie,!0,!1)),(I?Promise.resolve(I):U(O,ie)).catch(x=>Nr(x)?Nr(x,Fe.NAVIGATION_GUARD_REDIRECT)?x:de(x):ne(x,O,ie)).then(x=>{if(x){if(Nr(x,Fe.NAVIGATION_GUARD_REDIRECT))return N(Pe({replace:R},S(x.to),{state:typeof x.to=="object"?Pe({},pe,x.to.state):pe,force:E}),Q||O)}else x=P(O,ie,!0,R,pe);return Z(O,ie,x),x})}function $(G,Q){const K=y(G,Q);return K?Promise.reject(K):Promise.resolve()}function D(G){const Q=oe.values().next().value;return Q&&typeof Q.runWithContext=="function"?Q.runWithContext(G):G()}function U(G,Q){let K;const[ie,pe,E]=iS(G,Q);K=ui(ie.reverse(),"beforeRouteLeave",G,Q);for(const f of ie)f.leaveGuards.forEach(O=>{K.push(tt(O,G,Q))});const R=$.bind(null,G,Q);return K.push(R),Se(K).then(()=>{K=[];for(const f of i.list())K.push(tt(f,G,Q));return K.push(R),Se(K)}).then(()=>{K=ui(pe,"beforeRouteUpdate",G,Q);for(const f of pe)f.updateGuards.forEach(O=>{K.push(tt(O,G,Q))});return K.push(R),Se(K)}).then(()=>{K=[];for(const f of E)if(f.beforeEnter)if(wr(f.beforeEnter))for(const O of f.beforeEnter)K.push(tt(O,G,Q));else K.push(tt(f.beforeEnter,G,Q));return K.push(R),Se(K)}).then(()=>(G.matched.forEach(f=>f.enterCallbacks={}),K=ui(E,"beforeRouteEnter",G,Q,D),K.push(R),Se(K))).then(()=>{K=[];for(const f of a.list())K.push(tt(f,G,Q));return K.push(R),Se(K)}).catch(f=>Nr(f,Fe.NAVIGATION_CANCELLED)?f:Promise.reject(f))}function Z(G,Q,K){s.list().forEach(ie=>D(()=>ie(G,Q,K)))}function P(G,Q,K,ie,pe){const E=y(G,Q);if(E)return E;const R=Q===Zr,f=Dt?history.state:{};K&&(ie||R?o.replace(G.fullPath,Pe({scroll:R&&f&&f.scroll},pe)):o.push(G.fullPath,pe)),l.value=G,j(G,Q,K,R),de()}let B;function C(){B||(B=o.listen((G,Q,K)=>{if(!re.listening)return;const ie=v(G),pe=M(ie,re.currentRoute.value);if(pe){N(Pe(pe,{replace:!0,force:!0}),ie).catch(_n);return}c=ie;const E=l.value;Dt&&QC(Bs(E.fullPath,K.delta),jo()),U(ie,E).catch(R=>Nr(R,Fe.NAVIGATION_ABORTED|Fe.NAVIGATION_CANCELLED)?R:Nr(R,Fe.NAVIGATION_GUARD_REDIRECT)?(N(Pe(S(R.to),{force:!0}),ie).then(f=>{Nr(f,Fe.NAVIGATION_ABORTED|Fe.NAVIGATION_DUPLICATED)&&!K.delta&&K.type===Hi.pop&&o.go(-1,!1)}).catch(_n),Promise.reject()):(K.delta&&o.go(-K.delta,!1),ne(R,ie,E))).then(R=>{R=R||P(ie,E,!1),R&&(K.delta&&!Nr(R,Fe.NAVIGATION_CANCELLED)?o.go(-K.delta,!1):K.type===Hi.pop&&Nr(R,Fe.NAVIGATION_ABORTED|Fe.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),Z(ie,E,R)}).catch(_n)}))}let W=un(),ae=un(),q;function ne(G,Q,K){de(G);const ie=ae.list();return ie.length?ie.forEach(pe=>pe(G,Q,K)):console.error(G),Promise.reject(G)}function J(){return q&&l.value!==Zr?Promise.resolve():new Promise((G,Q)=>{W.add([G,Q])})}function de(G){return q||(q=!G,C(),W.list().forEach(([Q,K])=>G?K(G):Q()),W.reset()),G}function j(G,Q,K,ie){const{scrollBehavior:pe}=e;if(!Dt||!pe)return Promise.resolve();const E=!K&&ZC(Bs(G.fullPath,0))||(ie||!K)&&history.state&&history.state.scroll||null;return Xi().then(()=>pe(G,Q,E)).then(R=>R&&JC(R)).catch(R=>ne(R,G,Q))}const H=G=>o.go(G);let fe;const oe=new Set,re={currentRoute:l,listening:!0,addRoute:p,removeRoute:g,clearRoutes:r.clearRoutes,hasRoute:b,getRoutes:h,resolve:v,options:e,push:A,replace:w,go:H,back:()=>H(-1),forward:()=>H(1),beforeEach:i.add,beforeResolve:a.add,afterEach:s.add,onError:ae.add,isReady:J,install(G){G.component("RouterLink",wS),G.component("RouterView",RS),G.config.globalProperties.$router=re,Object.defineProperty(G.config.globalProperties,"$route",{enumerable:!0,get:()=>Qe(l)}),Dt&&!fe&&l.value===Zr&&(fe=!0,A(o.location).catch(ie=>{}));const Q={};for(const ie in Zr)Object.defineProperty(Q,ie,{get:()=>l.value[ie],enumerable:!0});G.provide(xa,re),G.provide(Xu,yl(Q)),G.provide($i,l);const K=G.unmount;oe.add(G),G.unmount=function(){oe.delete(G),oe.size<1&&(c=Zr,B&&B(),B=null,l.value=Zr,fe=!1,q=!1),K()}}};function Se(G){return G.reduce((Q,K)=>Q.then(()=>D(K)),Promise.resolve())}return re}const DS="modulepreload",MS=function(e){return"/RdssDevelopeGuide/"+e},Qs={},He=function(r,t,n){let o=Promise.resolve();if(t&&t.length>0){let a=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));o=a(t.map(c=>{if(c=MS(c),c in Qs)return;Qs[c]=!0;const u=c.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":DS,u||(m.as="script"),m.crossOrigin="",m.href=c,l&&m.setAttribute("nonce",l),document.head.appendChild(m),u)return new Promise((p,g)=>{m.addEventListener("load",p),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(a){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a}return o.then(a=>{for(const s of a||[])s.status==="rejected"&&i(s.reason);return r().catch(i)})};var ot=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function kS(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function ro(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var di={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/var Zs;function LS(){return Zs||(Zs=1,(function(e,r){(function(t){e.exports=t()})(function(){return(function t(n,o,i){function a(c,u){if(!o[c]){if(!n[c]){var d=typeof ro=="function"&&ro;if(!u&&d)return d(c,!0);if(s)return s(c,!0);var m=new Error("Cannot find module '"+c+"'");throw m.code="MODULE_NOT_FOUND",m}var p=o[c]={exports:{}};n[c][0].call(p.exports,function(g){var h=n[c][1][g];return a(h||g)},p,p.exports,t,n,o,i)}return o[c].exports}for(var s=typeof ro=="function"&&ro,l=0;l<i.length;l++)a(i[l]);return a})({1:[function(t,n,o){var i=t("./utils"),a=t("./support"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";o.encode=function(l){for(var c,u,d,m,p,g,h,b=[],v=0,S=l.length,y=S,A=i.getTypeOf(l)!=="string";v<l.length;)y=S-v,d=A?(c=l[v++],u=v<S?l[v++]:0,v<S?l[v++]:0):(c=l.charCodeAt(v++),u=v<S?l.charCodeAt(v++):0,v<S?l.charCodeAt(v++):0),m=c>>2,p=(3&c)<<4|u>>4,g=1<y?(15&u)<<2|d>>6:64,h=2<y?63&d:64,b.push(s.charAt(m)+s.charAt(p)+s.charAt(g)+s.charAt(h));return b.join("")},o.decode=function(l){var c,u,d,m,p,g,h=0,b=0,v="data:";if(l.substr(0,v.length)===v)throw new Error("Invalid base64 input, it looks like a data url.");var S,y=3*(l=l.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(l.charAt(l.length-1)===s.charAt(64)&&y--,l.charAt(l.length-2)===s.charAt(64)&&y--,y%1!=0)throw new Error("Invalid base64 input, bad content length.");for(S=a.uint8array?new Uint8Array(0|y):new Array(0|y);h<l.length;)c=s.indexOf(l.charAt(h++))<<2|(m=s.indexOf(l.charAt(h++)))>>4,u=(15&m)<<4|(p=s.indexOf(l.charAt(h++)))>>2,d=(3&p)<<6|(g=s.indexOf(l.charAt(h++))),S[b++]=c,p!==64&&(S[b++]=u),g!==64&&(S[b++]=d);return S}},{"./support":30,"./utils":32}],2:[function(t,n,o){var i=t("./external"),a=t("./stream/DataWorker"),s=t("./stream/Crc32Probe"),l=t("./stream/DataLengthProbe");function c(u,d,m,p,g){this.compressedSize=u,this.uncompressedSize=d,this.crc32=m,this.compression=p,this.compressedContent=g}c.prototype={getContentWorker:function(){var u=new a(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")),d=this;return u.on("end",function(){if(this.streamInfo.data_length!==d.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),u},getCompressedWorker:function(){return new a(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},c.createWorkerFrom=function(u,d,m){return u.pipe(new s).pipe(new l("uncompressedSize")).pipe(d.compressWorker(m)).pipe(new l("compressedSize")).withStreamInfo("compression",d)},n.exports=c},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(t,n,o){var i=t("./stream/GenericWorker");o.STORE={magic:"\0\0",compressWorker:function(){return new i("STORE compression")},uncompressWorker:function(){return new i("STORE decompression")}},o.DEFLATE=t("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(t,n,o){var i=t("./utils"),a=(function(){for(var s,l=[],c=0;c<256;c++){s=c;for(var u=0;u<8;u++)s=1&s?3988292384^s>>>1:s>>>1;l[c]=s}return l})();n.exports=function(s,l){return s!==void 0&&s.length?i.getTypeOf(s)!=="string"?(function(c,u,d,m){var p=a,g=m+d;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^u[h])];return-1^c})(0|l,s,s.length,0):(function(c,u,d,m){var p=a,g=m+d;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^u.charCodeAt(h))];return-1^c})(0|l,s,s.length,0):0}},{"./utils":32}],5:[function(t,n,o){o.base64=!1,o.binary=!1,o.dir=!1,o.createFolders=!0,o.date=null,o.compression=null,o.compressionOptions=null,o.comment=null,o.unixPermissions=null,o.dosPermissions=null},{}],6:[function(t,n,o){var i=null;i=typeof Promise<"u"?Promise:t("lie"),n.exports={Promise:i}},{lie:37}],7:[function(t,n,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",a=t("pako"),s=t("./utils"),l=t("./stream/GenericWorker"),c=i?"uint8array":"array";function u(d,m){l.call(this,"FlateWorker/"+d),this._pako=null,this._pakoAction=d,this._pakoOptions=m,this.meta={}}o.magic="\b\0",s.inherits(u,l),u.prototype.processChunk=function(d){this.meta=d.meta,this._pako===null&&this._createPako(),this._pako.push(s.transformTo(c,d.data),!1)},u.prototype.flush=function(){l.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},u.prototype.cleanUp=function(){l.prototype.cleanUp.call(this),this._pako=null},u.prototype._createPako=function(){this._pako=new a[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var d=this;this._pako.onData=function(m){d.push({data:m,meta:d.meta})}},o.compressWorker=function(d){return new u("Deflate",d)},o.uncompressWorker=function(){return new u("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(t,n,o){function i(p,g){var h,b="";for(h=0;h<g;h++)b+=String.fromCharCode(255&p),p>>>=8;return b}function a(p,g,h,b,v,S){var y,A,w=p.file,M=p.compression,N=S!==c.utf8encode,$=s.transformTo("string",S(w.name)),D=s.transformTo("string",c.utf8encode(w.name)),U=w.comment,Z=s.transformTo("string",S(U)),P=s.transformTo("string",c.utf8encode(U)),B=D.length!==w.name.length,C=P.length!==U.length,W="",ae="",q="",ne=w.dir,J=w.date,de={crc32:0,compressedSize:0,uncompressedSize:0};g&&!h||(de.crc32=p.crc32,de.compressedSize=p.compressedSize,de.uncompressedSize=p.uncompressedSize);var j=0;g&&(j|=8),N||!B&&!C||(j|=2048);var H=0,fe=0;ne&&(H|=16),v==="UNIX"?(fe=798,H|=(function(re,Se){var G=re;return re||(G=Se?16893:33204),(65535&G)<<16})(w.unixPermissions,ne)):(fe=20,H|=(function(re){return 63&(re||0)})(w.dosPermissions)),y=J.getUTCHours(),y<<=6,y|=J.getUTCMinutes(),y<<=5,y|=J.getUTCSeconds()/2,A=J.getUTCFullYear()-1980,A<<=4,A|=J.getUTCMonth()+1,A<<=5,A|=J.getUTCDate(),B&&(ae=i(1,1)+i(u($),4)+D,W+="up"+i(ae.length,2)+ae),C&&(q=i(1,1)+i(u(Z),4)+P,W+="uc"+i(q.length,2)+q);var oe="";return oe+=`
\0`,oe+=i(j,2),oe+=M.magic,oe+=i(y,2),oe+=i(A,2),oe+=i(de.crc32,4),oe+=i(de.compressedSize,4),oe+=i(de.uncompressedSize,4),oe+=i($.length,2),oe+=i(W.length,2),{fileRecord:d.LOCAL_FILE_HEADER+oe+$+W,dirRecord:d.CENTRAL_FILE_HEADER+i(fe,2)+oe+i(Z.length,2)+"\0\0\0\0"+i(H,4)+i(b,4)+$+W+Z}}var s=t("../utils"),l=t("../stream/GenericWorker"),c=t("../utf8"),u=t("../crc32"),d=t("../signature");function m(p,g,h,b){l.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=g,this.zipPlatform=h,this.encodeFileName=b,this.streamFiles=p,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}s.inherits(m,l),m.prototype.push=function(p){var g=p.meta.percent||0,h=this.entriesCount,b=this._sources.length;this.accumulate?this.contentBuffer.push(p):(this.bytesWritten+=p.data.length,l.prototype.push.call(this,{data:p.data,meta:{currentFile:this.currentFile,percent:h?(g+100*(h-b-1))/h:100}}))},m.prototype.openedSource=function(p){this.currentSourceOffset=this.bytesWritten,this.currentFile=p.file.name;var g=this.streamFiles&&!p.file.dir;if(g){var h=a(p,g,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:h.fileRecord,meta:{percent:0}})}else this.accumulate=!0},m.prototype.closedSource=function(p){this.accumulate=!1;var g=this.streamFiles&&!p.file.dir,h=a(p,g,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(h.dirRecord),g)this.push({data:(function(b){return d.DATA_DESCRIPTOR+i(b.crc32,4)+i(b.compressedSize,4)+i(b.uncompressedSize,4)})(p),meta:{percent:100}});else for(this.push({data:h.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},m.prototype.flush=function(){for(var p=this.bytesWritten,g=0;g<this.dirRecords.length;g++)this.push({data:this.dirRecords[g],meta:{percent:100}});var h=this.bytesWritten-p,b=(function(v,S,y,A,w){var M=s.transformTo("string",w(A));return d.CENTRAL_DIRECTORY_END+"\0\0\0\0"+i(v,2)+i(v,2)+i(S,4)+i(y,4)+i(M.length,2)+M})(this.dirRecords.length,h,p,this.zipComment,this.encodeFileName);this.push({data:b,meta:{percent:100}})},m.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},m.prototype.registerPrevious=function(p){this._sources.push(p);var g=this;return p.on("data",function(h){g.processChunk(h)}),p.on("end",function(){g.closedSource(g.previous.streamInfo),g._sources.length?g.prepareNextSource():g.end()}),p.on("error",function(h){g.error(h)}),this},m.prototype.resume=function(){return!!l.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},m.prototype.error=function(p){var g=this._sources;if(!l.prototype.error.call(this,p))return!1;for(var h=0;h<g.length;h++)try{g[h].error(p)}catch{}return!0},m.prototype.lock=function(){l.prototype.lock.call(this);for(var p=this._sources,g=0;g<p.length;g++)p[g].lock()},n.exports=m},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(t,n,o){var i=t("../compressions"),a=t("./ZipFileWorker");o.generateWorker=function(s,l,c){var u=new a(l.streamFiles,c,l.platform,l.encodeFileName),d=0;try{s.forEach(function(m,p){d++;var g=(function(S,y){var A=S||y,w=i[A];if(!w)throw new Error(A+" is not a valid compression method !");return w})(p.options.compression,l.compression),h=p.options.compressionOptions||l.compressionOptions||{},b=p.dir,v=p.date;p._compressWorker(g,h).withStreamInfo("file",{name:m,dir:b,date:v,comment:p.comment||"",unixPermissions:p.unixPermissions,dosPermissions:p.dosPermissions}).pipe(u)}),u.entriesCount=d}catch(m){u.error(m)}return u}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(t,n,o){function i(){if(!(this instanceof i))return new i;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var a=new i;for(var s in this)typeof this[s]!="function"&&(a[s]=this[s]);return a}}(i.prototype=t("./object")).loadAsync=t("./load"),i.support=t("./support"),i.defaults=t("./defaults"),i.version="3.10.1",i.loadAsync=function(a,s){return new i().loadAsync(a,s)},i.external=t("./external"),n.exports=i},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(t,n,o){var i=t("./utils"),a=t("./external"),s=t("./utf8"),l=t("./zipEntries"),c=t("./stream/Crc32Probe"),u=t("./nodejsUtils");function d(m){return new a.Promise(function(p,g){var h=m.decompressed.getContentWorker().pipe(new c);h.on("error",function(b){g(b)}).on("end",function(){h.streamInfo.crc32!==m.decompressed.crc32?g(new Error("Corrupted zip : CRC32 mismatch")):p()}).resume()})}n.exports=function(m,p){var g=this;return p=i.extend(p||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:s.utf8decode}),u.isNode&&u.isStream(m)?a.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):i.prepareContent("the loaded zip file",m,!0,p.optimizedBinaryString,p.base64).then(function(h){var b=new l(p);return b.load(h),b}).then(function(h){var b=[a.Promise.resolve(h)],v=h.files;if(p.checkCRC32)for(var S=0;S<v.length;S++)b.push(d(v[S]));return a.Promise.all(b)}).then(function(h){for(var b=h.shift(),v=b.files,S=0;S<v.length;S++){var y=v[S],A=y.fileNameStr,w=i.resolve(y.fileNameStr);g.file(w,y.decompressed,{binary:!0,optimizedBinaryString:!0,date:y.date,dir:y.dir,comment:y.fileCommentStr.length?y.fileCommentStr:null,unixPermissions:y.unixPermissions,dosPermissions:y.dosPermissions,createFolders:p.createFolders}),y.dir||(g.file(w).unsafeOriginalName=A)}return b.zipComment.length&&(g.comment=b.zipComment),g})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(t,n,o){var i=t("../utils"),a=t("../stream/GenericWorker");function s(l,c){a.call(this,"Nodejs stream input adapter for "+l),this._upstreamEnded=!1,this._bindStream(c)}i.inherits(s,a),s.prototype._bindStream=function(l){var c=this;(this._stream=l).pause(),l.on("data",function(u){c.push({data:u,meta:{percent:0}})}).on("error",function(u){c.isPaused?this.generatedError=u:c.error(u)}).on("end",function(){c.isPaused?c._upstreamEnded=!0:c.end()})},s.prototype.pause=function(){return!!a.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},n.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(t,n,o){var i=t("readable-stream").Readable;function a(s,l,c){i.call(this,l),this._helper=s;var u=this;s.on("data",function(d,m){u.push(d)||u._helper.pause(),c&&c(m)}).on("error",function(d){u.emit("error",d)}).on("end",function(){u.push(null)})}t("../utils").inherits(a,i),a.prototype._read=function(){this._helper.resume()},n.exports=a},{"../utils":32,"readable-stream":16}],14:[function(t,n,o){n.exports={isNode:typeof Buffer<"u",newBufferFrom:function(i,a){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(i,a);if(typeof i=="number")throw new Error('The "data" argument must not be a number');return new Buffer(i,a)},allocBuffer:function(i){if(Buffer.alloc)return Buffer.alloc(i);var a=new Buffer(i);return a.fill(0),a},isBuffer:function(i){return Buffer.isBuffer(i)},isStream:function(i){return i&&typeof i.on=="function"&&typeof i.pause=="function"&&typeof i.resume=="function"}}},{}],15:[function(t,n,o){function i(w,M,N){var $,D=s.getTypeOf(M),U=s.extend(N||{},u);U.date=U.date||new Date,U.compression!==null&&(U.compression=U.compression.toUpperCase()),typeof U.unixPermissions=="string"&&(U.unixPermissions=parseInt(U.unixPermissions,8)),U.unixPermissions&&16384&U.unixPermissions&&(U.dir=!0),U.dosPermissions&&16&U.dosPermissions&&(U.dir=!0),U.dir&&(w=v(w)),U.createFolders&&($=b(w))&&S.call(this,$,!0);var Z=D==="string"&&U.binary===!1&&U.base64===!1;N&&N.binary!==void 0||(U.binary=!Z),(M instanceof d&&M.uncompressedSize===0||U.dir||!M||M.length===0)&&(U.base64=!1,U.binary=!0,M="",U.compression="STORE",D="string");var P=null;P=M instanceof d||M instanceof l?M:g.isNode&&g.isStream(M)?new h(w,M):s.prepareContent(w,M,U.binary,U.optimizedBinaryString,U.base64);var B=new m(w,P,U);this.files[w]=B}var a=t("./utf8"),s=t("./utils"),l=t("./stream/GenericWorker"),c=t("./stream/StreamHelper"),u=t("./defaults"),d=t("./compressedObject"),m=t("./zipObject"),p=t("./generate"),g=t("./nodejsUtils"),h=t("./nodejs/NodejsStreamInputAdapter"),b=function(w){w.slice(-1)==="/"&&(w=w.substring(0,w.length-1));var M=w.lastIndexOf("/");return 0<M?w.substring(0,M):""},v=function(w){return w.slice(-1)!=="/"&&(w+="/"),w},S=function(w,M){return M=M!==void 0?M:u.createFolders,w=v(w),this.files[w]||i.call(this,w,null,{dir:!0,createFolders:M}),this.files[w]};function y(w){return Object.prototype.toString.call(w)==="[object RegExp]"}var A={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(w){var M,N,$;for(M in this.files)$=this.files[M],(N=M.slice(this.root.length,M.length))&&M.slice(0,this.root.length)===this.root&&w(N,$)},filter:function(w){var M=[];return this.forEach(function(N,$){w(N,$)&&M.push($)}),M},file:function(w,M,N){if(arguments.length!==1)return w=this.root+w,i.call(this,w,M,N),this;if(y(w)){var $=w;return this.filter(function(U,Z){return!Z.dir&&$.test(U)})}var D=this.files[this.root+w];return D&&!D.dir?D:null},folder:function(w){if(!w)return this;if(y(w))return this.filter(function(D,U){return U.dir&&w.test(D)});var M=this.root+w,N=S.call(this,M),$=this.clone();return $.root=N.name,$},remove:function(w){w=this.root+w;var M=this.files[w];if(M||(w.slice(-1)!=="/"&&(w+="/"),M=this.files[w]),M&&!M.dir)delete this.files[w];else for(var N=this.filter(function(D,U){return U.name.slice(0,w.length)===w}),$=0;$<N.length;$++)delete this.files[N[$].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(w){var M,N={};try{if((N=s.extend(w||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:a.utf8encode})).type=N.type.toLowerCase(),N.compression=N.compression.toUpperCase(),N.type==="binarystring"&&(N.type="string"),!N.type)throw new Error("No output type specified.");s.checkSupport(N.type),N.platform!=="darwin"&&N.platform!=="freebsd"&&N.platform!=="linux"&&N.platform!=="sunos"||(N.platform="UNIX"),N.platform==="win32"&&(N.platform="DOS");var $=N.comment||this.comment||"";M=p.generateWorker(this,N,$)}catch(D){(M=new l("error")).error(D)}return new c(M,N.type||"string",N.mimeType)},generateAsync:function(w,M){return this.generateInternalStream(w).accumulate(M)},generateNodeStream:function(w,M){return(w=w||{}).type||(w.type="nodebuffer"),this.generateInternalStream(w).toNodejsStream(M)}};n.exports=A},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(t,n,o){n.exports=t("stream")},{stream:void 0}],17:[function(t,n,o){var i=t("./DataReader");function a(s){i.call(this,s);for(var l=0;l<this.data.length;l++)s[l]=255&s[l]}t("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data[this.zero+s]},a.prototype.lastIndexOfSignature=function(s){for(var l=s.charCodeAt(0),c=s.charCodeAt(1),u=s.charCodeAt(2),d=s.charCodeAt(3),m=this.length-4;0<=m;--m)if(this.data[m]===l&&this.data[m+1]===c&&this.data[m+2]===u&&this.data[m+3]===d)return m-this.zero;return-1},a.prototype.readAndCheckSignature=function(s){var l=s.charCodeAt(0),c=s.charCodeAt(1),u=s.charCodeAt(2),d=s.charCodeAt(3),m=this.readData(4);return l===m[0]&&c===m[1]&&u===m[2]&&d===m[3]},a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return[];var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},n.exports=a},{"../utils":32,"./DataReader":18}],18:[function(t,n,o){var i=t("../utils");function a(s){this.data=s,this.length=s.length,this.index=0,this.zero=0}a.prototype={checkOffset:function(s){this.checkIndex(this.index+s)},checkIndex:function(s){if(this.length<this.zero+s||s<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+s+"). Corrupted zip ?")},setIndex:function(s){this.checkIndex(s),this.index=s},skip:function(s){this.setIndex(this.index+s)},byteAt:function(){},readInt:function(s){var l,c=0;for(this.checkOffset(s),l=this.index+s-1;l>=this.index;l--)c=(c<<8)+this.byteAt(l);return this.index+=s,c},readString:function(s){return i.transformTo("string",this.readData(s))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var s=this.readInt(4);return new Date(Date.UTC(1980+(s>>25&127),(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(31&s)<<1))}},n.exports=a},{"../utils":32}],19:[function(t,n,o){var i=t("./Uint8ArrayReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},n.exports=a},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(t,n,o){var i=t("./DataReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data.charCodeAt(this.zero+s)},a.prototype.lastIndexOfSignature=function(s){return this.data.lastIndexOf(s)-this.zero},a.prototype.readAndCheckSignature=function(s){return s===this.readData(4)},a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},n.exports=a},{"../utils":32,"./DataReader":18}],21:[function(t,n,o){var i=t("./ArrayReader");function a(s){i.call(this,s)}t("../utils").inherits(a,i),a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return new Uint8Array(0);var l=this.data.subarray(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},n.exports=a},{"../utils":32,"./ArrayReader":17}],22:[function(t,n,o){var i=t("../utils"),a=t("../support"),s=t("./ArrayReader"),l=t("./StringReader"),c=t("./NodeBufferReader"),u=t("./Uint8ArrayReader");n.exports=function(d){var m=i.getTypeOf(d);return i.checkSupport(m),m!=="string"||a.uint8array?m==="nodebuffer"?new c(d):a.uint8array?new u(i.transformTo("uint8array",d)):new s(i.transformTo("array",d)):new l(d)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(t,n,o){o.LOCAL_FILE_HEADER="PK",o.CENTRAL_FILE_HEADER="PK",o.CENTRAL_DIRECTORY_END="PK",o.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",o.ZIP64_CENTRAL_DIRECTORY_END="PK",o.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(t,n,o){var i=t("./GenericWorker"),a=t("../utils");function s(l){i.call(this,"ConvertWorker to "+l),this.destType=l}a.inherits(s,i),s.prototype.processChunk=function(l){this.push({data:a.transformTo(this.destType,l.data),meta:l.meta})},n.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(t,n,o){var i=t("./GenericWorker"),a=t("../crc32");function s(){i.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}t("../utils").inherits(s,i),s.prototype.processChunk=function(l){this.streamInfo.crc32=a(l.data,this.streamInfo.crc32||0),this.push(l)},n.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(t,n,o){var i=t("../utils"),a=t("./GenericWorker");function s(l){a.call(this,"DataLengthProbe for "+l),this.propName=l,this.withStreamInfo(l,0)}i.inherits(s,a),s.prototype.processChunk=function(l){if(l){var c=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=c+l.data.length}a.prototype.processChunk.call(this,l)},n.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(t,n,o){var i=t("../utils"),a=t("./GenericWorker");function s(l){a.call(this,"DataWorker");var c=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,l.then(function(u){c.dataIsReady=!0,c.data=u,c.max=u&&u.length||0,c.type=i.getTypeOf(u),c.isPaused||c._tickAndRepeat()},function(u){c.error(u)})}i.inherits(s,a),s.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,i.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(i.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var l=null,c=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":l=this.data.substring(this.index,c);break;case"uint8array":l=this.data.subarray(this.index,c);break;case"array":case"nodebuffer":l=this.data.slice(this.index,c)}return this.index=c,this.push({data:l,meta:{percent:this.max?this.index/this.max*100:0}})},n.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(t,n,o){function i(a){this.name=a||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}i.prototype={push:function(a){this.emit("data",a)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(a){this.emit("error",a)}return!0},error:function(a){return!this.isFinished&&(this.isPaused?this.generatedError=a:(this.isFinished=!0,this.emit("error",a),this.previous&&this.previous.error(a),this.cleanUp()),!0)},on:function(a,s){return this._listeners[a].push(s),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(a,s){if(this._listeners[a])for(var l=0;l<this._listeners[a].length;l++)this._listeners[a][l].call(this,s)},pipe:function(a){return a.registerPrevious(this)},registerPrevious:function(a){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=a.streamInfo,this.mergeStreamInfo(),this.previous=a;var s=this;return a.on("data",function(l){s.processChunk(l)}),a.on("end",function(){s.end()}),a.on("error",function(l){s.error(l)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var a=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),a=!0),this.previous&&this.previous.resume(),!a},flush:function(){},processChunk:function(a){this.push(a)},withStreamInfo:function(a,s){return this.extraStreamInfo[a]=s,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var a in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,a)&&(this.streamInfo[a]=this.extraStreamInfo[a])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var a="Worker "+this.name;return this.previous?this.previous+" -> "+a:a}},n.exports=i},{}],29:[function(t,n,o){var i=t("../utils"),a=t("./ConvertWorker"),s=t("./GenericWorker"),l=t("../base64"),c=t("../support"),u=t("../external"),d=null;if(c.nodestream)try{d=t("../nodejs/NodejsStreamOutputAdapter")}catch{}function m(g,h){return new u.Promise(function(b,v){var S=[],y=g._internalType,A=g._outputType,w=g._mimeType;g.on("data",function(M,N){S.push(M),h&&h(N)}).on("error",function(M){S=[],v(M)}).on("end",function(){try{var M=(function(N,$,D){switch(N){case"blob":return i.newBlob(i.transformTo("arraybuffer",$),D);case"base64":return l.encode($);default:return i.transformTo(N,$)}})(A,(function(N,$){var D,U=0,Z=null,P=0;for(D=0;D<$.length;D++)P+=$[D].length;switch(N){case"string":return $.join("");case"array":return Array.prototype.concat.apply([],$);case"uint8array":for(Z=new Uint8Array(P),D=0;D<$.length;D++)Z.set($[D],U),U+=$[D].length;return Z;case"nodebuffer":return Buffer.concat($);default:throw new Error("concat : unsupported type '"+N+"'")}})(y,S),w);b(M)}catch(N){v(N)}S=[]}).resume()})}function p(g,h,b){var v=h;switch(h){case"blob":case"arraybuffer":v="uint8array";break;case"base64":v="string"}try{this._internalType=v,this._outputType=h,this._mimeType=b,i.checkSupport(v),this._worker=g.pipe(new a(v)),g.lock()}catch(S){this._worker=new s("error"),this._worker.error(S)}}p.prototype={accumulate:function(g){return m(this,g)},on:function(g,h){var b=this;return g==="data"?this._worker.on(g,function(v){h.call(b,v.data,v.meta)}):this._worker.on(g,function(){i.delay(h,arguments,b)}),this},resume:function(){return i.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(g){if(i.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new d(this,{objectMode:this._outputType!=="nodebuffer"},g)}},n.exports=p},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(t,n,o){if(o.base64=!0,o.array=!0,o.string=!0,o.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",o.nodebuffer=typeof Buffer<"u",o.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")o.blob=!1;else{var i=new ArrayBuffer(0);try{o.blob=new Blob([i],{type:"application/zip"}).size===0}catch{try{var a=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);a.append(i),o.blob=a.getBlob("application/zip").size===0}catch{o.blob=!1}}}try{o.nodestream=!!t("readable-stream").Readable}catch{o.nodestream=!1}},{"readable-stream":16}],31:[function(t,n,o){for(var i=t("./utils"),a=t("./support"),s=t("./nodejsUtils"),l=t("./stream/GenericWorker"),c=new Array(256),u=0;u<256;u++)c[u]=252<=u?6:248<=u?5:240<=u?4:224<=u?3:192<=u?2:1;c[254]=c[254]=1;function d(){l.call(this,"utf-8 decode"),this.leftOver=null}function m(){l.call(this,"utf-8 encode")}o.utf8encode=function(p){return a.nodebuffer?s.newBufferFrom(p,"utf-8"):(function(g){var h,b,v,S,y,A=g.length,w=0;for(S=0;S<A;S++)(64512&(b=g.charCodeAt(S)))==55296&&S+1<A&&(64512&(v=g.charCodeAt(S+1)))==56320&&(b=65536+(b-55296<<10)+(v-56320),S++),w+=b<128?1:b<2048?2:b<65536?3:4;for(h=a.uint8array?new Uint8Array(w):new Array(w),S=y=0;y<w;S++)(64512&(b=g.charCodeAt(S)))==55296&&S+1<A&&(64512&(v=g.charCodeAt(S+1)))==56320&&(b=65536+(b-55296<<10)+(v-56320),S++),b<128?h[y++]=b:(b<2048?h[y++]=192|b>>>6:(b<65536?h[y++]=224|b>>>12:(h[y++]=240|b>>>18,h[y++]=128|b>>>12&63),h[y++]=128|b>>>6&63),h[y++]=128|63&b);return h})(p)},o.utf8decode=function(p){return a.nodebuffer?i.transformTo("nodebuffer",p).toString("utf-8"):(function(g){var h,b,v,S,y=g.length,A=new Array(2*y);for(h=b=0;h<y;)if((v=g[h++])<128)A[b++]=v;else if(4<(S=c[v]))A[b++]=65533,h+=S-1;else{for(v&=S===2?31:S===3?15:7;1<S&&h<y;)v=v<<6|63&g[h++],S--;1<S?A[b++]=65533:v<65536?A[b++]=v:(v-=65536,A[b++]=55296|v>>10&1023,A[b++]=56320|1023&v)}return A.length!==b&&(A.subarray?A=A.subarray(0,b):A.length=b),i.applyFromCharCode(A)})(p=i.transformTo(a.uint8array?"uint8array":"array",p))},i.inherits(d,l),d.prototype.processChunk=function(p){var g=i.transformTo(a.uint8array?"uint8array":"array",p.data);if(this.leftOver&&this.leftOver.length){if(a.uint8array){var h=g;(g=new Uint8Array(h.length+this.leftOver.length)).set(this.leftOver,0),g.set(h,this.leftOver.length)}else g=this.leftOver.concat(g);this.leftOver=null}var b=(function(S,y){var A;for((y=y||S.length)>S.length&&(y=S.length),A=y-1;0<=A&&(192&S[A])==128;)A--;return A<0||A===0?y:A+c[S[A]]>y?A:y})(g),v=g;b!==g.length&&(a.uint8array?(v=g.subarray(0,b),this.leftOver=g.subarray(b,g.length)):(v=g.slice(0,b),this.leftOver=g.slice(b,g.length))),this.push({data:o.utf8decode(v),meta:p.meta})},d.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:o.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},o.Utf8DecodeWorker=d,i.inherits(m,l),m.prototype.processChunk=function(p){this.push({data:o.utf8encode(p.data),meta:p.meta})},o.Utf8EncodeWorker=m},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(t,n,o){var i=t("./support"),a=t("./base64"),s=t("./nodejsUtils"),l=t("./external");function c(h){return h}function u(h,b){for(var v=0;v<h.length;++v)b[v]=255&h.charCodeAt(v);return b}t("setimmediate"),o.newBlob=function(h,b){o.checkSupport("blob");try{return new Blob([h],{type:b})}catch{try{var v=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return v.append(h),v.getBlob(b)}catch{throw new Error("Bug : can't construct the Blob.")}}};var d={stringifyByChunk:function(h,b,v){var S=[],y=0,A=h.length;if(A<=v)return String.fromCharCode.apply(null,h);for(;y<A;)b==="array"||b==="nodebuffer"?S.push(String.fromCharCode.apply(null,h.slice(y,Math.min(y+v,A)))):S.push(String.fromCharCode.apply(null,h.subarray(y,Math.min(y+v,A)))),y+=v;return S.join("")},stringifyByChar:function(h){for(var b="",v=0;v<h.length;v++)b+=String.fromCharCode(h[v]);return b},applyCanBeUsed:{uint8array:(function(){try{return i.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return i.nodebuffer&&String.fromCharCode.apply(null,s.allocBuffer(1)).length===1}catch{return!1}})()}};function m(h){var b=65536,v=o.getTypeOf(h),S=!0;if(v==="uint8array"?S=d.applyCanBeUsed.uint8array:v==="nodebuffer"&&(S=d.applyCanBeUsed.nodebuffer),S)for(;1<b;)try{return d.stringifyByChunk(h,v,b)}catch{b=Math.floor(b/2)}return d.stringifyByChar(h)}function p(h,b){for(var v=0;v<h.length;v++)b[v]=h[v];return b}o.applyFromCharCode=m;var g={};g.string={string:c,array:function(h){return u(h,new Array(h.length))},arraybuffer:function(h){return g.string.uint8array(h).buffer},uint8array:function(h){return u(h,new Uint8Array(h.length))},nodebuffer:function(h){return u(h,s.allocBuffer(h.length))}},g.array={string:m,array:c,arraybuffer:function(h){return new Uint8Array(h).buffer},uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(h)}},g.arraybuffer={string:function(h){return m(new Uint8Array(h))},array:function(h){return p(new Uint8Array(h),new Array(h.byteLength))},arraybuffer:c,uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(new Uint8Array(h))}},g.uint8array={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return h.buffer},uint8array:c,nodebuffer:function(h){return s.newBufferFrom(h)}},g.nodebuffer={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return g.nodebuffer.uint8array(h).buffer},uint8array:function(h){return p(h,new Uint8Array(h.length))},nodebuffer:c},o.transformTo=function(h,b){if(b=b||"",!h)return b;o.checkSupport(h);var v=o.getTypeOf(b);return g[v][h](b)},o.resolve=function(h){for(var b=h.split("/"),v=[],S=0;S<b.length;S++){var y=b[S];y==="."||y===""&&S!==0&&S!==b.length-1||(y===".."?v.pop():v.push(y))}return v.join("/")},o.getTypeOf=function(h){return typeof h=="string"?"string":Object.prototype.toString.call(h)==="[object Array]"?"array":i.nodebuffer&&s.isBuffer(h)?"nodebuffer":i.uint8array&&h instanceof Uint8Array?"uint8array":i.arraybuffer&&h instanceof ArrayBuffer?"arraybuffer":void 0},o.checkSupport=function(h){if(!i[h.toLowerCase()])throw new Error(h+" is not supported by this platform")},o.MAX_VALUE_16BITS=65535,o.MAX_VALUE_32BITS=-1,o.pretty=function(h){var b,v,S="";for(v=0;v<(h||"").length;v++)S+="\\x"+((b=h.charCodeAt(v))<16?"0":"")+b.toString(16).toUpperCase();return S},o.delay=function(h,b,v){setImmediate(function(){h.apply(v||null,b||[])})},o.inherits=function(h,b){function v(){}v.prototype=b.prototype,h.prototype=new v},o.extend=function(){var h,b,v={};for(h=0;h<arguments.length;h++)for(b in arguments[h])Object.prototype.hasOwnProperty.call(arguments[h],b)&&v[b]===void 0&&(v[b]=arguments[h][b]);return v},o.prepareContent=function(h,b,v,S,y){return l.Promise.resolve(b).then(function(A){return i.blob&&(A instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(A))!==-1)&&typeof FileReader<"u"?new l.Promise(function(w,M){var N=new FileReader;N.onload=function($){w($.target.result)},N.onerror=function($){M($.target.error)},N.readAsArrayBuffer(A)}):A}).then(function(A){var w=o.getTypeOf(A);return w?(w==="arraybuffer"?A=o.transformTo("uint8array",A):w==="string"&&(y?A=a.decode(A):v&&S!==!0&&(A=(function(M){return u(M,i.uint8array?new Uint8Array(M.length):new Array(M.length))})(A))),A):l.Promise.reject(new Error("Can't read the data of '"+h+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(t,n,o){var i=t("./reader/readerFor"),a=t("./utils"),s=t("./signature"),l=t("./zipEntry"),c=t("./support");function u(d){this.files=[],this.loadOptions=d}u.prototype={checkSignature:function(d){if(!this.reader.readAndCheckSignature(d)){this.reader.index-=4;var m=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+a.pretty(m)+", expected "+a.pretty(d)+")")}},isSignature:function(d,m){var p=this.reader.index;this.reader.setIndex(d);var g=this.reader.readString(4)===m;return this.reader.setIndex(p),g},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var d=this.reader.readData(this.zipCommentLength),m=c.uint8array?"uint8array":"array",p=a.transformTo(m,d);this.zipComment=this.loadOptions.decodeFileName(p)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var d,m,p,g=this.zip64EndOfCentralSize-44;0<g;)d=this.reader.readInt(2),m=this.reader.readInt(4),p=this.reader.readData(m),this.zip64ExtensibleData[d]={id:d,length:m,value:p}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var d,m;for(d=0;d<this.files.length;d++)m=this.files[d],this.reader.setIndex(m.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),m.readLocalPart(this.reader),m.handleUTF8(),m.processAttributes()},readCentralDir:function(){var d;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(d=new l({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(d);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var d=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(d<0)throw this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(d);var m=d;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===a.MAX_VALUE_16BITS||this.diskWithCentralDirStart===a.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===a.MAX_VALUE_16BITS||this.centralDirRecords===a.MAX_VALUE_16BITS||this.centralDirSize===a.MAX_VALUE_32BITS||this.centralDirOffset===a.MAX_VALUE_32BITS){if(this.zip64=!0,(d=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(d),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var p=this.centralDirOffset+this.centralDirSize;this.zip64&&(p+=20,p+=12+this.zip64EndOfCentralSize);var g=m-p;if(0<g)this.isSignature(m,s.CENTRAL_FILE_HEADER)||(this.reader.zero=g);else if(g<0)throw new Error("Corrupted zip: missing "+Math.abs(g)+" bytes.")},prepareReader:function(d){this.reader=i(d)},load:function(d){this.prepareReader(d),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},n.exports=u},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(t,n,o){var i=t("./reader/readerFor"),a=t("./utils"),s=t("./compressedObject"),l=t("./crc32"),c=t("./utf8"),u=t("./compressions"),d=t("./support");function m(p,g){this.options=p,this.loadOptions=g}m.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(p){var g,h;if(p.skip(22),this.fileNameLength=p.readInt(2),h=p.readInt(2),this.fileName=p.readData(this.fileNameLength),p.skip(h),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((g=(function(b){for(var v in u)if(Object.prototype.hasOwnProperty.call(u,v)&&u[v].magic===b)return u[v];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+a.pretty(this.compressionMethod)+" unknown (inner file : "+a.transformTo("string",this.fileName)+")");this.decompressed=new s(this.compressedSize,this.uncompressedSize,this.crc32,g,p.readData(this.compressedSize))},readCentralPart:function(p){this.versionMadeBy=p.readInt(2),p.skip(2),this.bitFlag=p.readInt(2),this.compressionMethod=p.readString(2),this.date=p.readDate(),this.crc32=p.readInt(4),this.compressedSize=p.readInt(4),this.uncompressedSize=p.readInt(4);var g=p.readInt(2);if(this.extraFieldsLength=p.readInt(2),this.fileCommentLength=p.readInt(2),this.diskNumberStart=p.readInt(2),this.internalFileAttributes=p.readInt(2),this.externalFileAttributes=p.readInt(4),this.localHeaderOffset=p.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");p.skip(g),this.readExtraFields(p),this.parseZIP64ExtraField(p),this.fileComment=p.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var p=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),p==0&&(this.dosPermissions=63&this.externalFileAttributes),p==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var p=i(this.extraFields[1].value);this.uncompressedSize===a.MAX_VALUE_32BITS&&(this.uncompressedSize=p.readInt(8)),this.compressedSize===a.MAX_VALUE_32BITS&&(this.compressedSize=p.readInt(8)),this.localHeaderOffset===a.MAX_VALUE_32BITS&&(this.localHeaderOffset=p.readInt(8)),this.diskNumberStart===a.MAX_VALUE_32BITS&&(this.diskNumberStart=p.readInt(4))}},readExtraFields:function(p){var g,h,b,v=p.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});p.index+4<v;)g=p.readInt(2),h=p.readInt(2),b=p.readData(h),this.extraFields[g]={id:g,length:h,value:b};p.setIndex(v)},handleUTF8:function(){var p=d.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=c.utf8decode(this.fileName),this.fileCommentStr=c.utf8decode(this.fileComment);else{var g=this.findExtraFieldUnicodePath();if(g!==null)this.fileNameStr=g;else{var h=a.transformTo(p,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(h)}var b=this.findExtraFieldUnicodeComment();if(b!==null)this.fileCommentStr=b;else{var v=a.transformTo(p,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(v)}}},findExtraFieldUnicodePath:function(){var p=this.extraFields[28789];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileName)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null},findExtraFieldUnicodeComment:function(){var p=this.extraFields[25461];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileComment)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null}},n.exports=m},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(t,n,o){function i(g,h,b){this.name=g,this.dir=b.dir,this.date=b.date,this.comment=b.comment,this.unixPermissions=b.unixPermissions,this.dosPermissions=b.dosPermissions,this._data=h,this._dataBinary=b.binary,this.options={compression:b.compression,compressionOptions:b.compressionOptions}}var a=t("./stream/StreamHelper"),s=t("./stream/DataWorker"),l=t("./utf8"),c=t("./compressedObject"),u=t("./stream/GenericWorker");i.prototype={internalStream:function(g){var h=null,b="string";try{if(!g)throw new Error("No output type specified.");var v=(b=g.toLowerCase())==="string"||b==="text";b!=="binarystring"&&b!=="text"||(b="string"),h=this._decompressWorker();var S=!this._dataBinary;S&&!v&&(h=h.pipe(new l.Utf8EncodeWorker)),!S&&v&&(h=h.pipe(new l.Utf8DecodeWorker))}catch(y){(h=new u("error")).error(y)}return new a(h,b,"")},async:function(g,h){return this.internalStream(g).accumulate(h)},nodeStream:function(g,h){return this.internalStream(g||"nodebuffer").toNodejsStream(h)},_compressWorker:function(g,h){if(this._data instanceof c&&this._data.compression.magic===g.magic)return this._data.getCompressedWorker();var b=this._decompressWorker();return this._dataBinary||(b=b.pipe(new l.Utf8EncodeWorker)),c.createWorkerFrom(b,g,h)},_decompressWorker:function(){return this._data instanceof c?this._data.getContentWorker():this._data instanceof u?this._data:new s(this._data)}};for(var d=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],m=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},p=0;p<d.length;p++)i.prototype[d[p]]=m;n.exports=i},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(t,n,o){(function(i){var a,s,l=i.MutationObserver||i.WebKitMutationObserver;if(l){var c=0,u=new l(g),d=i.document.createTextNode("");u.observe(d,{characterData:!0}),a=function(){d.data=c=++c%2}}else if(i.setImmediate||i.MessageChannel===void 0)a="document"in i&&"onreadystatechange"in i.document.createElement("script")?function(){var h=i.document.createElement("script");h.onreadystatechange=function(){g(),h.onreadystatechange=null,h.parentNode.removeChild(h),h=null},i.document.documentElement.appendChild(h)}:function(){setTimeout(g,0)};else{var m=new i.MessageChannel;m.port1.onmessage=g,a=function(){m.port2.postMessage(0)}}var p=[];function g(){var h,b;s=!0;for(var v=p.length;v;){for(b=p,p=[],h=-1;++h<v;)b[h]();v=p.length}s=!1}n.exports=function(h){p.push(h)!==1||s||a()}}).call(this,typeof ot<"u"?ot:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(t,n,o){var i=t("immediate");function a(){}var s={},l=["REJECTED"],c=["FULFILLED"],u=["PENDING"];function d(v){if(typeof v!="function")throw new TypeError("resolver must be a function");this.state=u,this.queue=[],this.outcome=void 0,v!==a&&h(this,v)}function m(v,S,y){this.promise=v,typeof S=="function"&&(this.onFulfilled=S,this.callFulfilled=this.otherCallFulfilled),typeof y=="function"&&(this.onRejected=y,this.callRejected=this.otherCallRejected)}function p(v,S,y){i(function(){var A;try{A=S(y)}catch(w){return s.reject(v,w)}A===v?s.reject(v,new TypeError("Cannot resolve promise with itself")):s.resolve(v,A)})}function g(v){var S=v&&v.then;if(v&&(typeof v=="object"||typeof v=="function")&&typeof S=="function")return function(){S.apply(v,arguments)}}function h(v,S){var y=!1;function A(N){y||(y=!0,s.reject(v,N))}function w(N){y||(y=!0,s.resolve(v,N))}var M=b(function(){S(w,A)});M.status==="error"&&A(M.value)}function b(v,S){var y={};try{y.value=v(S),y.status="success"}catch(A){y.status="error",y.value=A}return y}(n.exports=d).prototype.finally=function(v){if(typeof v!="function")return this;var S=this.constructor;return this.then(function(y){return S.resolve(v()).then(function(){return y})},function(y){return S.resolve(v()).then(function(){throw y})})},d.prototype.catch=function(v){return this.then(null,v)},d.prototype.then=function(v,S){if(typeof v!="function"&&this.state===c||typeof S!="function"&&this.state===l)return this;var y=new this.constructor(a);return this.state!==u?p(y,this.state===c?v:S,this.outcome):this.queue.push(new m(y,v,S)),y},m.prototype.callFulfilled=function(v){s.resolve(this.promise,v)},m.prototype.otherCallFulfilled=function(v){p(this.promise,this.onFulfilled,v)},m.prototype.callRejected=function(v){s.reject(this.promise,v)},m.prototype.otherCallRejected=function(v){p(this.promise,this.onRejected,v)},s.resolve=function(v,S){var y=b(g,S);if(y.status==="error")return s.reject(v,y.value);var A=y.value;if(A)h(v,A);else{v.state=c,v.outcome=S;for(var w=-1,M=v.queue.length;++w<M;)v.queue[w].callFulfilled(S)}return v},s.reject=function(v,S){v.state=l,v.outcome=S;for(var y=-1,A=v.queue.length;++y<A;)v.queue[y].callRejected(S);return v},d.resolve=function(v){return v instanceof this?v:s.resolve(new this(a),v)},d.reject=function(v){var S=new this(a);return s.reject(S,v)},d.all=function(v){var S=this;if(Object.prototype.toString.call(v)!=="[object Array]")return this.reject(new TypeError("must be an array"));var y=v.length,A=!1;if(!y)return this.resolve([]);for(var w=new Array(y),M=0,N=-1,$=new this(a);++N<y;)D(v[N],N);return $;function D(U,Z){S.resolve(U).then(function(P){w[Z]=P,++M!==y||A||(A=!0,s.resolve($,w))},function(P){A||(A=!0,s.reject($,P))})}},d.race=function(v){var S=this;if(Object.prototype.toString.call(v)!=="[object Array]")return this.reject(new TypeError("must be an array"));var y=v.length,A=!1;if(!y)return this.resolve([]);for(var w=-1,M=new this(a);++w<y;)N=v[w],S.resolve(N).then(function($){A||(A=!0,s.resolve(M,$))},function($){A||(A=!0,s.reject(M,$))});var N;return M}},{immediate:36}],38:[function(t,n,o){var i={};(0,t("./lib/utils/common").assign)(i,t("./lib/deflate"),t("./lib/inflate"),t("./lib/zlib/constants")),n.exports=i},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(t,n,o){var i=t("./zlib/deflate"),a=t("./utils/common"),s=t("./utils/strings"),l=t("./zlib/messages"),c=t("./zlib/zstream"),u=Object.prototype.toString,d=0,m=-1,p=0,g=8;function h(v){if(!(this instanceof h))return new h(v);this.options=a.assign({level:m,method:g,chunkSize:16384,windowBits:15,memLevel:8,strategy:p,to:""},v||{});var S=this.options;S.raw&&0<S.windowBits?S.windowBits=-S.windowBits:S.gzip&&0<S.windowBits&&S.windowBits<16&&(S.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var y=i.deflateInit2(this.strm,S.level,S.method,S.windowBits,S.memLevel,S.strategy);if(y!==d)throw new Error(l[y]);if(S.header&&i.deflateSetHeader(this.strm,S.header),S.dictionary){var A;if(A=typeof S.dictionary=="string"?s.string2buf(S.dictionary):u.call(S.dictionary)==="[object ArrayBuffer]"?new Uint8Array(S.dictionary):S.dictionary,(y=i.deflateSetDictionary(this.strm,A))!==d)throw new Error(l[y]);this._dict_set=!0}}function b(v,S){var y=new h(S);if(y.push(v,!0),y.err)throw y.msg||l[y.err];return y.result}h.prototype.push=function(v,S){var y,A,w=this.strm,M=this.options.chunkSize;if(this.ended)return!1;A=S===~~S?S:S===!0?4:0,typeof v=="string"?w.input=s.string2buf(v):u.call(v)==="[object ArrayBuffer]"?w.input=new Uint8Array(v):w.input=v,w.next_in=0,w.avail_in=w.input.length;do{if(w.avail_out===0&&(w.output=new a.Buf8(M),w.next_out=0,w.avail_out=M),(y=i.deflate(w,A))!==1&&y!==d)return this.onEnd(y),!(this.ended=!0);w.avail_out!==0&&(w.avail_in!==0||A!==4&&A!==2)||(this.options.to==="string"?this.onData(s.buf2binstring(a.shrinkBuf(w.output,w.next_out))):this.onData(a.shrinkBuf(w.output,w.next_out)))}while((0<w.avail_in||w.avail_out===0)&&y!==1);return A===4?(y=i.deflateEnd(this.strm),this.onEnd(y),this.ended=!0,y===d):A!==2||(this.onEnd(d),!(w.avail_out=0))},h.prototype.onData=function(v){this.chunks.push(v)},h.prototype.onEnd=function(v){v===d&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=v,this.msg=this.strm.msg},o.Deflate=h,o.deflate=b,o.deflateRaw=function(v,S){return(S=S||{}).raw=!0,b(v,S)},o.gzip=function(v,S){return(S=S||{}).gzip=!0,b(v,S)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(t,n,o){var i=t("./zlib/inflate"),a=t("./utils/common"),s=t("./utils/strings"),l=t("./zlib/constants"),c=t("./zlib/messages"),u=t("./zlib/zstream"),d=t("./zlib/gzheader"),m=Object.prototype.toString;function p(h){if(!(this instanceof p))return new p(h);this.options=a.assign({chunkSize:16384,windowBits:0,to:""},h||{});var b=this.options;b.raw&&0<=b.windowBits&&b.windowBits<16&&(b.windowBits=-b.windowBits,b.windowBits===0&&(b.windowBits=-15)),!(0<=b.windowBits&&b.windowBits<16)||h&&h.windowBits||(b.windowBits+=32),15<b.windowBits&&b.windowBits<48&&(15&b.windowBits)==0&&(b.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new u,this.strm.avail_out=0;var v=i.inflateInit2(this.strm,b.windowBits);if(v!==l.Z_OK)throw new Error(c[v]);this.header=new d,i.inflateGetHeader(this.strm,this.header)}function g(h,b){var v=new p(b);if(v.push(h,!0),v.err)throw v.msg||c[v.err];return v.result}p.prototype.push=function(h,b){var v,S,y,A,w,M,N=this.strm,$=this.options.chunkSize,D=this.options.dictionary,U=!1;if(this.ended)return!1;S=b===~~b?b:b===!0?l.Z_FINISH:l.Z_NO_FLUSH,typeof h=="string"?N.input=s.binstring2buf(h):m.call(h)==="[object ArrayBuffer]"?N.input=new Uint8Array(h):N.input=h,N.next_in=0,N.avail_in=N.input.length;do{if(N.avail_out===0&&(N.output=new a.Buf8($),N.next_out=0,N.avail_out=$),(v=i.inflate(N,l.Z_NO_FLUSH))===l.Z_NEED_DICT&&D&&(M=typeof D=="string"?s.string2buf(D):m.call(D)==="[object ArrayBuffer]"?new Uint8Array(D):D,v=i.inflateSetDictionary(this.strm,M)),v===l.Z_BUF_ERROR&&U===!0&&(v=l.Z_OK,U=!1),v!==l.Z_STREAM_END&&v!==l.Z_OK)return this.onEnd(v),!(this.ended=!0);N.next_out&&(N.avail_out!==0&&v!==l.Z_STREAM_END&&(N.avail_in!==0||S!==l.Z_FINISH&&S!==l.Z_SYNC_FLUSH)||(this.options.to==="string"?(y=s.utf8border(N.output,N.next_out),A=N.next_out-y,w=s.buf2string(N.output,y),N.next_out=A,N.avail_out=$-A,A&&a.arraySet(N.output,N.output,y,A,0),this.onData(w)):this.onData(a.shrinkBuf(N.output,N.next_out)))),N.avail_in===0&&N.avail_out===0&&(U=!0)}while((0<N.avail_in||N.avail_out===0)&&v!==l.Z_STREAM_END);return v===l.Z_STREAM_END&&(S=l.Z_FINISH),S===l.Z_FINISH?(v=i.inflateEnd(this.strm),this.onEnd(v),this.ended=!0,v===l.Z_OK):S!==l.Z_SYNC_FLUSH||(this.onEnd(l.Z_OK),!(N.avail_out=0))},p.prototype.onData=function(h){this.chunks.push(h)},p.prototype.onEnd=function(h){h===l.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=h,this.msg=this.strm.msg},o.Inflate=p,o.inflate=g,o.inflateRaw=function(h,b){return(b=b||{}).raw=!0,g(h,b)},o.ungzip=g},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(t,n,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";o.assign=function(l){for(var c=Array.prototype.slice.call(arguments,1);c.length;){var u=c.shift();if(u){if(typeof u!="object")throw new TypeError(u+"must be non-object");for(var d in u)u.hasOwnProperty(d)&&(l[d]=u[d])}}return l},o.shrinkBuf=function(l,c){return l.length===c?l:l.subarray?l.subarray(0,c):(l.length=c,l)};var a={arraySet:function(l,c,u,d,m){if(c.subarray&&l.subarray)l.set(c.subarray(u,u+d),m);else for(var p=0;p<d;p++)l[m+p]=c[u+p]},flattenChunks:function(l){var c,u,d,m,p,g;for(c=d=0,u=l.length;c<u;c++)d+=l[c].length;for(g=new Uint8Array(d),c=m=0,u=l.length;c<u;c++)p=l[c],g.set(p,m),m+=p.length;return g}},s={arraySet:function(l,c,u,d,m){for(var p=0;p<d;p++)l[m+p]=c[u+p]},flattenChunks:function(l){return[].concat.apply([],l)}};o.setTyped=function(l){l?(o.Buf8=Uint8Array,o.Buf16=Uint16Array,o.Buf32=Int32Array,o.assign(o,a)):(o.Buf8=Array,o.Buf16=Array,o.Buf32=Array,o.assign(o,s))},o.setTyped(i)},{}],42:[function(t,n,o){var i=t("./common"),a=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch{a=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{s=!1}for(var l=new i.Buf8(256),c=0;c<256;c++)l[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;function u(d,m){if(m<65537&&(d.subarray&&s||!d.subarray&&a))return String.fromCharCode.apply(null,i.shrinkBuf(d,m));for(var p="",g=0;g<m;g++)p+=String.fromCharCode(d[g]);return p}l[254]=l[254]=1,o.string2buf=function(d){var m,p,g,h,b,v=d.length,S=0;for(h=0;h<v;h++)(64512&(p=d.charCodeAt(h)))==55296&&h+1<v&&(64512&(g=d.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),S+=p<128?1:p<2048?2:p<65536?3:4;for(m=new i.Buf8(S),h=b=0;b<S;h++)(64512&(p=d.charCodeAt(h)))==55296&&h+1<v&&(64512&(g=d.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),p<128?m[b++]=p:(p<2048?m[b++]=192|p>>>6:(p<65536?m[b++]=224|p>>>12:(m[b++]=240|p>>>18,m[b++]=128|p>>>12&63),m[b++]=128|p>>>6&63),m[b++]=128|63&p);return m},o.buf2binstring=function(d){return u(d,d.length)},o.binstring2buf=function(d){for(var m=new i.Buf8(d.length),p=0,g=m.length;p<g;p++)m[p]=d.charCodeAt(p);return m},o.buf2string=function(d,m){var p,g,h,b,v=m||d.length,S=new Array(2*v);for(p=g=0;p<v;)if((h=d[p++])<128)S[g++]=h;else if(4<(b=l[h]))S[g++]=65533,p+=b-1;else{for(h&=b===2?31:b===3?15:7;1<b&&p<v;)h=h<<6|63&d[p++],b--;1<b?S[g++]=65533:h<65536?S[g++]=h:(h-=65536,S[g++]=55296|h>>10&1023,S[g++]=56320|1023&h)}return u(S,g)},o.utf8border=function(d,m){var p;for((m=m||d.length)>d.length&&(m=d.length),p=m-1;0<=p&&(192&d[p])==128;)p--;return p<0||p===0?m:p+l[d[p]]>m?p:m}},{"./common":41}],43:[function(t,n,o){n.exports=function(i,a,s,l){for(var c=65535&i|0,u=i>>>16&65535|0,d=0;s!==0;){for(s-=d=2e3<s?2e3:s;u=u+(c=c+a[l++]|0)|0,--d;);c%=65521,u%=65521}return c|u<<16|0}},{}],44:[function(t,n,o){n.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(t,n,o){var i=(function(){for(var a,s=[],l=0;l<256;l++){a=l;for(var c=0;c<8;c++)a=1&a?3988292384^a>>>1:a>>>1;s[l]=a}return s})();n.exports=function(a,s,l,c){var u=i,d=c+l;a^=-1;for(var m=c;m<d;m++)a=a>>>8^u[255&(a^s[m])];return-1^a}},{}],46:[function(t,n,o){var i,a=t("../utils/common"),s=t("./trees"),l=t("./adler32"),c=t("./crc32"),u=t("./messages"),d=0,m=4,p=0,g=-2,h=-1,b=4,v=2,S=8,y=9,A=286,w=30,M=19,N=2*A+1,$=15,D=3,U=258,Z=U+D+1,P=42,B=113,C=1,W=2,ae=3,q=4;function ne(f,O){return f.msg=u[O],O}function J(f){return(f<<1)-(4<f?9:0)}function de(f){for(var O=f.length;0<=--O;)f[O]=0}function j(f){var O=f.state,I=O.pending;I>f.avail_out&&(I=f.avail_out),I!==0&&(a.arraySet(f.output,O.pending_buf,O.pending_out,I,f.next_out),f.next_out+=I,O.pending_out+=I,f.total_out+=I,f.avail_out-=I,O.pending-=I,O.pending===0&&(O.pending_out=0))}function H(f,O){s._tr_flush_block(f,0<=f.block_start?f.block_start:-1,f.strstart-f.block_start,O),f.block_start=f.strstart,j(f.strm)}function fe(f,O){f.pending_buf[f.pending++]=O}function oe(f,O){f.pending_buf[f.pending++]=O>>>8&255,f.pending_buf[f.pending++]=255&O}function re(f,O){var I,x,_=f.max_chain_length,T=f.strstart,F=f.prev_length,L=f.nice_match,k=f.strstart>f.w_size-Z?f.strstart-(f.w_size-Z):0,z=f.window,Y=f.w_mask,V=f.prev,ee=f.strstart+U,he=z[T+F-1],ce=z[T+F];f.prev_length>=f.good_match&&(_>>=2),L>f.lookahead&&(L=f.lookahead);do if(z[(I=O)+F]===ce&&z[I+F-1]===he&&z[I]===z[T]&&z[++I]===z[T+1]){T+=2,I++;do;while(z[++T]===z[++I]&&z[++T]===z[++I]&&z[++T]===z[++I]&&z[++T]===z[++I]&&z[++T]===z[++I]&&z[++T]===z[++I]&&z[++T]===z[++I]&&z[++T]===z[++I]&&T<ee);if(x=U-(ee-T),T=ee-U,F<x){if(f.match_start=O,L<=(F=x))break;he=z[T+F-1],ce=z[T+F]}}while((O=V[O&Y])>k&&--_!=0);return F<=f.lookahead?F:f.lookahead}function Se(f){var O,I,x,_,T,F,L,k,z,Y,V=f.w_size;do{if(_=f.window_size-f.lookahead-f.strstart,f.strstart>=V+(V-Z)){for(a.arraySet(f.window,f.window,V,V,0),f.match_start-=V,f.strstart-=V,f.block_start-=V,O=I=f.hash_size;x=f.head[--O],f.head[O]=V<=x?x-V:0,--I;);for(O=I=V;x=f.prev[--O],f.prev[O]=V<=x?x-V:0,--I;);_+=V}if(f.strm.avail_in===0)break;if(F=f.strm,L=f.window,k=f.strstart+f.lookahead,z=_,Y=void 0,Y=F.avail_in,z<Y&&(Y=z),I=Y===0?0:(F.avail_in-=Y,a.arraySet(L,F.input,F.next_in,Y,k),F.state.wrap===1?F.adler=l(F.adler,L,Y,k):F.state.wrap===2&&(F.adler=c(F.adler,L,Y,k)),F.next_in+=Y,F.total_in+=Y,Y),f.lookahead+=I,f.lookahead+f.insert>=D)for(T=f.strstart-f.insert,f.ins_h=f.window[T],f.ins_h=(f.ins_h<<f.hash_shift^f.window[T+1])&f.hash_mask;f.insert&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[T+D-1])&f.hash_mask,f.prev[T&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=T,T++,f.insert--,!(f.lookahead+f.insert<D)););}while(f.lookahead<Z&&f.strm.avail_in!==0)}function G(f,O){for(var I,x;;){if(f.lookahead<Z){if(Se(f),f.lookahead<Z&&O===d)return C;if(f.lookahead===0)break}if(I=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),I!==0&&f.strstart-I<=f.w_size-Z&&(f.match_length=re(f,I)),f.match_length>=D)if(x=s._tr_tally(f,f.strstart-f.match_start,f.match_length-D),f.lookahead-=f.match_length,f.match_length<=f.max_lazy_match&&f.lookahead>=D){for(f.match_length--;f.strstart++,f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart,--f.match_length!=0;);f.strstart++}else f.strstart+=f.match_length,f.match_length=0,f.ins_h=f.window[f.strstart],f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+1])&f.hash_mask;else x=s._tr_tally(f,0,f.window[f.strstart]),f.lookahead--,f.strstart++;if(x&&(H(f,!1),f.strm.avail_out===0))return C}return f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(H(f,!0),f.strm.avail_out===0?ae:q):f.last_lit&&(H(f,!1),f.strm.avail_out===0)?C:W}function Q(f,O){for(var I,x,_;;){if(f.lookahead<Z){if(Se(f),f.lookahead<Z&&O===d)return C;if(f.lookahead===0)break}if(I=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),f.prev_length=f.match_length,f.prev_match=f.match_start,f.match_length=D-1,I!==0&&f.prev_length<f.max_lazy_match&&f.strstart-I<=f.w_size-Z&&(f.match_length=re(f,I),f.match_length<=5&&(f.strategy===1||f.match_length===D&&4096<f.strstart-f.match_start)&&(f.match_length=D-1)),f.prev_length>=D&&f.match_length<=f.prev_length){for(_=f.strstart+f.lookahead-D,x=s._tr_tally(f,f.strstart-1-f.prev_match,f.prev_length-D),f.lookahead-=f.prev_length-1,f.prev_length-=2;++f.strstart<=_&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),--f.prev_length!=0;);if(f.match_available=0,f.match_length=D-1,f.strstart++,x&&(H(f,!1),f.strm.avail_out===0))return C}else if(f.match_available){if((x=s._tr_tally(f,0,f.window[f.strstart-1]))&&H(f,!1),f.strstart++,f.lookahead--,f.strm.avail_out===0)return C}else f.match_available=1,f.strstart++,f.lookahead--}return f.match_available&&(x=s._tr_tally(f,0,f.window[f.strstart-1]),f.match_available=0),f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(H(f,!0),f.strm.avail_out===0?ae:q):f.last_lit&&(H(f,!1),f.strm.avail_out===0)?C:W}function K(f,O,I,x,_){this.good_length=f,this.max_lazy=O,this.nice_length=I,this.max_chain=x,this.func=_}function ie(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=S,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new a.Buf16(2*N),this.dyn_dtree=new a.Buf16(2*(2*w+1)),this.bl_tree=new a.Buf16(2*(2*M+1)),de(this.dyn_ltree),de(this.dyn_dtree),de(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new a.Buf16($+1),this.heap=new a.Buf16(2*A+1),de(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new a.Buf16(2*A+1),de(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function pe(f){var O;return f&&f.state?(f.total_in=f.total_out=0,f.data_type=v,(O=f.state).pending=0,O.pending_out=0,O.wrap<0&&(O.wrap=-O.wrap),O.status=O.wrap?P:B,f.adler=O.wrap===2?0:1,O.last_flush=d,s._tr_init(O),p):ne(f,g)}function E(f){var O=pe(f);return O===p&&(function(I){I.window_size=2*I.w_size,de(I.head),I.max_lazy_match=i[I.level].max_lazy,I.good_match=i[I.level].good_length,I.nice_match=i[I.level].nice_length,I.max_chain_length=i[I.level].max_chain,I.strstart=0,I.block_start=0,I.lookahead=0,I.insert=0,I.match_length=I.prev_length=D-1,I.match_available=0,I.ins_h=0})(f.state),O}function R(f,O,I,x,_,T){if(!f)return g;var F=1;if(O===h&&(O=6),x<0?(F=0,x=-x):15<x&&(F=2,x-=16),_<1||y<_||I!==S||x<8||15<x||O<0||9<O||T<0||b<T)return ne(f,g);x===8&&(x=9);var L=new ie;return(f.state=L).strm=f,L.wrap=F,L.gzhead=null,L.w_bits=x,L.w_size=1<<L.w_bits,L.w_mask=L.w_size-1,L.hash_bits=_+7,L.hash_size=1<<L.hash_bits,L.hash_mask=L.hash_size-1,L.hash_shift=~~((L.hash_bits+D-1)/D),L.window=new a.Buf8(2*L.w_size),L.head=new a.Buf16(L.hash_size),L.prev=new a.Buf16(L.w_size),L.lit_bufsize=1<<_+6,L.pending_buf_size=4*L.lit_bufsize,L.pending_buf=new a.Buf8(L.pending_buf_size),L.d_buf=1*L.lit_bufsize,L.l_buf=3*L.lit_bufsize,L.level=O,L.strategy=T,L.method=I,E(f)}i=[new K(0,0,0,0,function(f,O){var I=65535;for(I>f.pending_buf_size-5&&(I=f.pending_buf_size-5);;){if(f.lookahead<=1){if(Se(f),f.lookahead===0&&O===d)return C;if(f.lookahead===0)break}f.strstart+=f.lookahead,f.lookahead=0;var x=f.block_start+I;if((f.strstart===0||f.strstart>=x)&&(f.lookahead=f.strstart-x,f.strstart=x,H(f,!1),f.strm.avail_out===0)||f.strstart-f.block_start>=f.w_size-Z&&(H(f,!1),f.strm.avail_out===0))return C}return f.insert=0,O===m?(H(f,!0),f.strm.avail_out===0?ae:q):(f.strstart>f.block_start&&(H(f,!1),f.strm.avail_out),C)}),new K(4,4,8,4,G),new K(4,5,16,8,G),new K(4,6,32,32,G),new K(4,4,16,16,Q),new K(8,16,32,32,Q),new K(8,16,128,128,Q),new K(8,32,128,256,Q),new K(32,128,258,1024,Q),new K(32,258,258,4096,Q)],o.deflateInit=function(f,O){return R(f,O,S,15,8,0)},o.deflateInit2=R,o.deflateReset=E,o.deflateResetKeep=pe,o.deflateSetHeader=function(f,O){return f&&f.state?f.state.wrap!==2?g:(f.state.gzhead=O,p):g},o.deflate=function(f,O){var I,x,_,T;if(!f||!f.state||5<O||O<0)return f?ne(f,g):g;if(x=f.state,!f.output||!f.input&&f.avail_in!==0||x.status===666&&O!==m)return ne(f,f.avail_out===0?-5:g);if(x.strm=f,I=x.last_flush,x.last_flush=O,x.status===P)if(x.wrap===2)f.adler=0,fe(x,31),fe(x,139),fe(x,8),x.gzhead?(fe(x,(x.gzhead.text?1:0)+(x.gzhead.hcrc?2:0)+(x.gzhead.extra?4:0)+(x.gzhead.name?8:0)+(x.gzhead.comment?16:0)),fe(x,255&x.gzhead.time),fe(x,x.gzhead.time>>8&255),fe(x,x.gzhead.time>>16&255),fe(x,x.gzhead.time>>24&255),fe(x,x.level===9?2:2<=x.strategy||x.level<2?4:0),fe(x,255&x.gzhead.os),x.gzhead.extra&&x.gzhead.extra.length&&(fe(x,255&x.gzhead.extra.length),fe(x,x.gzhead.extra.length>>8&255)),x.gzhead.hcrc&&(f.adler=c(f.adler,x.pending_buf,x.pending,0)),x.gzindex=0,x.status=69):(fe(x,0),fe(x,0),fe(x,0),fe(x,0),fe(x,0),fe(x,x.level===9?2:2<=x.strategy||x.level<2?4:0),fe(x,3),x.status=B);else{var F=S+(x.w_bits-8<<4)<<8;F|=(2<=x.strategy||x.level<2?0:x.level<6?1:x.level===6?2:3)<<6,x.strstart!==0&&(F|=32),F+=31-F%31,x.status=B,oe(x,F),x.strstart!==0&&(oe(x,f.adler>>>16),oe(x,65535&f.adler)),f.adler=1}if(x.status===69)if(x.gzhead.extra){for(_=x.pending;x.gzindex<(65535&x.gzhead.extra.length)&&(x.pending!==x.pending_buf_size||(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),j(f),_=x.pending,x.pending!==x.pending_buf_size));)fe(x,255&x.gzhead.extra[x.gzindex]),x.gzindex++;x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),x.gzindex===x.gzhead.extra.length&&(x.gzindex=0,x.status=73)}else x.status=73;if(x.status===73)if(x.gzhead.name){_=x.pending;do{if(x.pending===x.pending_buf_size&&(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),j(f),_=x.pending,x.pending===x.pending_buf_size)){T=1;break}T=x.gzindex<x.gzhead.name.length?255&x.gzhead.name.charCodeAt(x.gzindex++):0,fe(x,T)}while(T!==0);x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),T===0&&(x.gzindex=0,x.status=91)}else x.status=91;if(x.status===91)if(x.gzhead.comment){_=x.pending;do{if(x.pending===x.pending_buf_size&&(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),j(f),_=x.pending,x.pending===x.pending_buf_size)){T=1;break}T=x.gzindex<x.gzhead.comment.length?255&x.gzhead.comment.charCodeAt(x.gzindex++):0,fe(x,T)}while(T!==0);x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),T===0&&(x.status=103)}else x.status=103;if(x.status===103&&(x.gzhead.hcrc?(x.pending+2>x.pending_buf_size&&j(f),x.pending+2<=x.pending_buf_size&&(fe(x,255&f.adler),fe(x,f.adler>>8&255),f.adler=0,x.status=B)):x.status=B),x.pending!==0){if(j(f),f.avail_out===0)return x.last_flush=-1,p}else if(f.avail_in===0&&J(O)<=J(I)&&O!==m)return ne(f,-5);if(x.status===666&&f.avail_in!==0)return ne(f,-5);if(f.avail_in!==0||x.lookahead!==0||O!==d&&x.status!==666){var L=x.strategy===2?(function(k,z){for(var Y;;){if(k.lookahead===0&&(Se(k),k.lookahead===0)){if(z===d)return C;break}if(k.match_length=0,Y=s._tr_tally(k,0,k.window[k.strstart]),k.lookahead--,k.strstart++,Y&&(H(k,!1),k.strm.avail_out===0))return C}return k.insert=0,z===m?(H(k,!0),k.strm.avail_out===0?ae:q):k.last_lit&&(H(k,!1),k.strm.avail_out===0)?C:W})(x,O):x.strategy===3?(function(k,z){for(var Y,V,ee,he,ce=k.window;;){if(k.lookahead<=U){if(Se(k),k.lookahead<=U&&z===d)return C;if(k.lookahead===0)break}if(k.match_length=0,k.lookahead>=D&&0<k.strstart&&(V=ce[ee=k.strstart-1])===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]){he=k.strstart+U;do;while(V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&ee<he);k.match_length=U-(he-ee),k.match_length>k.lookahead&&(k.match_length=k.lookahead)}if(k.match_length>=D?(Y=s._tr_tally(k,1,k.match_length-D),k.lookahead-=k.match_length,k.strstart+=k.match_length,k.match_length=0):(Y=s._tr_tally(k,0,k.window[k.strstart]),k.lookahead--,k.strstart++),Y&&(H(k,!1),k.strm.avail_out===0))return C}return k.insert=0,z===m?(H(k,!0),k.strm.avail_out===0?ae:q):k.last_lit&&(H(k,!1),k.strm.avail_out===0)?C:W})(x,O):i[x.level].func(x,O);if(L!==ae&&L!==q||(x.status=666),L===C||L===ae)return f.avail_out===0&&(x.last_flush=-1),p;if(L===W&&(O===1?s._tr_align(x):O!==5&&(s._tr_stored_block(x,0,0,!1),O===3&&(de(x.head),x.lookahead===0&&(x.strstart=0,x.block_start=0,x.insert=0))),j(f),f.avail_out===0))return x.last_flush=-1,p}return O!==m?p:x.wrap<=0?1:(x.wrap===2?(fe(x,255&f.adler),fe(x,f.adler>>8&255),fe(x,f.adler>>16&255),fe(x,f.adler>>24&255),fe(x,255&f.total_in),fe(x,f.total_in>>8&255),fe(x,f.total_in>>16&255),fe(x,f.total_in>>24&255)):(oe(x,f.adler>>>16),oe(x,65535&f.adler)),j(f),0<x.wrap&&(x.wrap=-x.wrap),x.pending!==0?p:1)},o.deflateEnd=function(f){var O;return f&&f.state?(O=f.state.status)!==P&&O!==69&&O!==73&&O!==91&&O!==103&&O!==B&&O!==666?ne(f,g):(f.state=null,O===B?ne(f,-3):p):g},o.deflateSetDictionary=function(f,O){var I,x,_,T,F,L,k,z,Y=O.length;if(!f||!f.state||(T=(I=f.state).wrap)===2||T===1&&I.status!==P||I.lookahead)return g;for(T===1&&(f.adler=l(f.adler,O,Y,0)),I.wrap=0,Y>=I.w_size&&(T===0&&(de(I.head),I.strstart=0,I.block_start=0,I.insert=0),z=new a.Buf8(I.w_size),a.arraySet(z,O,Y-I.w_size,I.w_size,0),O=z,Y=I.w_size),F=f.avail_in,L=f.next_in,k=f.input,f.avail_in=Y,f.next_in=0,f.input=O,Se(I);I.lookahead>=D;){for(x=I.strstart,_=I.lookahead-(D-1);I.ins_h=(I.ins_h<<I.hash_shift^I.window[x+D-1])&I.hash_mask,I.prev[x&I.w_mask]=I.head[I.ins_h],I.head[I.ins_h]=x,x++,--_;);I.strstart=x,I.lookahead=D-1,Se(I)}return I.strstart+=I.lookahead,I.block_start=I.strstart,I.insert=I.lookahead,I.lookahead=0,I.match_length=I.prev_length=D-1,I.match_available=0,f.next_in=L,f.input=k,f.avail_in=F,I.wrap=T,p},o.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(t,n,o){n.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(t,n,o){n.exports=function(i,a){var s,l,c,u,d,m,p,g,h,b,v,S,y,A,w,M,N,$,D,U,Z,P,B,C,W;s=i.state,l=i.next_in,C=i.input,c=l+(i.avail_in-5),u=i.next_out,W=i.output,d=u-(a-i.avail_out),m=u+(i.avail_out-257),p=s.dmax,g=s.wsize,h=s.whave,b=s.wnext,v=s.window,S=s.hold,y=s.bits,A=s.lencode,w=s.distcode,M=(1<<s.lenbits)-1,N=(1<<s.distbits)-1;e:do{y<15&&(S+=C[l++]<<y,y+=8,S+=C[l++]<<y,y+=8),$=A[S&M];r:for(;;){if(S>>>=D=$>>>24,y-=D,(D=$>>>16&255)===0)W[u++]=65535&$;else{if(!(16&D)){if((64&D)==0){$=A[(65535&$)+(S&(1<<D)-1)];continue r}if(32&D){s.mode=12;break e}i.msg="invalid literal/length code",s.mode=30;break e}U=65535&$,(D&=15)&&(y<D&&(S+=C[l++]<<y,y+=8),U+=S&(1<<D)-1,S>>>=D,y-=D),y<15&&(S+=C[l++]<<y,y+=8,S+=C[l++]<<y,y+=8),$=w[S&N];t:for(;;){if(S>>>=D=$>>>24,y-=D,!(16&(D=$>>>16&255))){if((64&D)==0){$=w[(65535&$)+(S&(1<<D)-1)];continue t}i.msg="invalid distance code",s.mode=30;break e}if(Z=65535&$,y<(D&=15)&&(S+=C[l++]<<y,(y+=8)<D&&(S+=C[l++]<<y,y+=8)),p<(Z+=S&(1<<D)-1)){i.msg="invalid distance too far back",s.mode=30;break e}if(S>>>=D,y-=D,(D=u-d)<Z){if(h<(D=Z-D)&&s.sane){i.msg="invalid distance too far back",s.mode=30;break e}if(B=v,(P=0)===b){if(P+=g-D,D<U){for(U-=D;W[u++]=v[P++],--D;);P=u-Z,B=W}}else if(b<D){if(P+=g+b-D,(D-=b)<U){for(U-=D;W[u++]=v[P++],--D;);if(P=0,b<U){for(U-=D=b;W[u++]=v[P++],--D;);P=u-Z,B=W}}}else if(P+=b-D,D<U){for(U-=D;W[u++]=v[P++],--D;);P=u-Z,B=W}for(;2<U;)W[u++]=B[P++],W[u++]=B[P++],W[u++]=B[P++],U-=3;U&&(W[u++]=B[P++],1<U&&(W[u++]=B[P++]))}else{for(P=u-Z;W[u++]=W[P++],W[u++]=W[P++],W[u++]=W[P++],2<(U-=3););U&&(W[u++]=W[P++],1<U&&(W[u++]=W[P++]))}break}}break}}while(l<c&&u<m);l-=U=y>>3,S&=(1<<(y-=U<<3))-1,i.next_in=l,i.next_out=u,i.avail_in=l<c?c-l+5:5-(l-c),i.avail_out=u<m?m-u+257:257-(u-m),s.hold=S,s.bits=y}},{}],49:[function(t,n,o){var i=t("../utils/common"),a=t("./adler32"),s=t("./crc32"),l=t("./inffast"),c=t("./inftrees"),u=1,d=2,m=0,p=-2,g=1,h=852,b=592;function v(P){return(P>>>24&255)+(P>>>8&65280)+((65280&P)<<8)+((255&P)<<24)}function S(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new i.Buf16(320),this.work=new i.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function y(P){var B;return P&&P.state?(B=P.state,P.total_in=P.total_out=B.total=0,P.msg="",B.wrap&&(P.adler=1&B.wrap),B.mode=g,B.last=0,B.havedict=0,B.dmax=32768,B.head=null,B.hold=0,B.bits=0,B.lencode=B.lendyn=new i.Buf32(h),B.distcode=B.distdyn=new i.Buf32(b),B.sane=1,B.back=-1,m):p}function A(P){var B;return P&&P.state?((B=P.state).wsize=0,B.whave=0,B.wnext=0,y(P)):p}function w(P,B){var C,W;return P&&P.state?(W=P.state,B<0?(C=0,B=-B):(C=1+(B>>4),B<48&&(B&=15)),B&&(B<8||15<B)?p:(W.window!==null&&W.wbits!==B&&(W.window=null),W.wrap=C,W.wbits=B,A(P))):p}function M(P,B){var C,W;return P?(W=new S,(P.state=W).window=null,(C=w(P,B))!==m&&(P.state=null),C):p}var N,$,D=!0;function U(P){if(D){var B;for(N=new i.Buf32(512),$=new i.Buf32(32),B=0;B<144;)P.lens[B++]=8;for(;B<256;)P.lens[B++]=9;for(;B<280;)P.lens[B++]=7;for(;B<288;)P.lens[B++]=8;for(c(u,P.lens,0,288,N,0,P.work,{bits:9}),B=0;B<32;)P.lens[B++]=5;c(d,P.lens,0,32,$,0,P.work,{bits:5}),D=!1}P.lencode=N,P.lenbits=9,P.distcode=$,P.distbits=5}function Z(P,B,C,W){var ae,q=P.state;return q.window===null&&(q.wsize=1<<q.wbits,q.wnext=0,q.whave=0,q.window=new i.Buf8(q.wsize)),W>=q.wsize?(i.arraySet(q.window,B,C-q.wsize,q.wsize,0),q.wnext=0,q.whave=q.wsize):(W<(ae=q.wsize-q.wnext)&&(ae=W),i.arraySet(q.window,B,C-W,ae,q.wnext),(W-=ae)?(i.arraySet(q.window,B,C-W,W,0),q.wnext=W,q.whave=q.wsize):(q.wnext+=ae,q.wnext===q.wsize&&(q.wnext=0),q.whave<q.wsize&&(q.whave+=ae))),0}o.inflateReset=A,o.inflateReset2=w,o.inflateResetKeep=y,o.inflateInit=function(P){return M(P,15)},o.inflateInit2=M,o.inflate=function(P,B){var C,W,ae,q,ne,J,de,j,H,fe,oe,re,Se,G,Q,K,ie,pe,E,R,f,O,I,x,_=0,T=new i.Buf8(4),F=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!P||!P.state||!P.output||!P.input&&P.avail_in!==0)return p;(C=P.state).mode===12&&(C.mode=13),ne=P.next_out,ae=P.output,de=P.avail_out,q=P.next_in,W=P.input,J=P.avail_in,j=C.hold,H=C.bits,fe=J,oe=de,O=m;e:for(;;)switch(C.mode){case g:if(C.wrap===0){C.mode=13;break}for(;H<16;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if(2&C.wrap&&j===35615){T[C.check=0]=255&j,T[1]=j>>>8&255,C.check=s(C.check,T,2,0),H=j=0,C.mode=2;break}if(C.flags=0,C.head&&(C.head.done=!1),!(1&C.wrap)||(((255&j)<<8)+(j>>8))%31){P.msg="incorrect header check",C.mode=30;break}if((15&j)!=8){P.msg="unknown compression method",C.mode=30;break}if(H-=4,f=8+(15&(j>>>=4)),C.wbits===0)C.wbits=f;else if(f>C.wbits){P.msg="invalid window size",C.mode=30;break}C.dmax=1<<f,P.adler=C.check=1,C.mode=512&j?10:12,H=j=0;break;case 2:for(;H<16;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if(C.flags=j,(255&C.flags)!=8){P.msg="unknown compression method",C.mode=30;break}if(57344&C.flags){P.msg="unknown header flags set",C.mode=30;break}C.head&&(C.head.text=j>>8&1),512&C.flags&&(T[0]=255&j,T[1]=j>>>8&255,C.check=s(C.check,T,2,0)),H=j=0,C.mode=3;case 3:for(;H<32;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}C.head&&(C.head.time=j),512&C.flags&&(T[0]=255&j,T[1]=j>>>8&255,T[2]=j>>>16&255,T[3]=j>>>24&255,C.check=s(C.check,T,4,0)),H=j=0,C.mode=4;case 4:for(;H<16;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}C.head&&(C.head.xflags=255&j,C.head.os=j>>8),512&C.flags&&(T[0]=255&j,T[1]=j>>>8&255,C.check=s(C.check,T,2,0)),H=j=0,C.mode=5;case 5:if(1024&C.flags){for(;H<16;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}C.length=j,C.head&&(C.head.extra_len=j),512&C.flags&&(T[0]=255&j,T[1]=j>>>8&255,C.check=s(C.check,T,2,0)),H=j=0}else C.head&&(C.head.extra=null);C.mode=6;case 6:if(1024&C.flags&&(J<(re=C.length)&&(re=J),re&&(C.head&&(f=C.head.extra_len-C.length,C.head.extra||(C.head.extra=new Array(C.head.extra_len)),i.arraySet(C.head.extra,W,q,re,f)),512&C.flags&&(C.check=s(C.check,W,re,q)),J-=re,q+=re,C.length-=re),C.length))break e;C.length=0,C.mode=7;case 7:if(2048&C.flags){if(J===0)break e;for(re=0;f=W[q+re++],C.head&&f&&C.length<65536&&(C.head.name+=String.fromCharCode(f)),f&&re<J;);if(512&C.flags&&(C.check=s(C.check,W,re,q)),J-=re,q+=re,f)break e}else C.head&&(C.head.name=null);C.length=0,C.mode=8;case 8:if(4096&C.flags){if(J===0)break e;for(re=0;f=W[q+re++],C.head&&f&&C.length<65536&&(C.head.comment+=String.fromCharCode(f)),f&&re<J;);if(512&C.flags&&(C.check=s(C.check,W,re,q)),J-=re,q+=re,f)break e}else C.head&&(C.head.comment=null);C.mode=9;case 9:if(512&C.flags){for(;H<16;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if(j!==(65535&C.check)){P.msg="header crc mismatch",C.mode=30;break}H=j=0}C.head&&(C.head.hcrc=C.flags>>9&1,C.head.done=!0),P.adler=C.check=0,C.mode=12;break;case 10:for(;H<32;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}P.adler=C.check=v(j),H=j=0,C.mode=11;case 11:if(C.havedict===0)return P.next_out=ne,P.avail_out=de,P.next_in=q,P.avail_in=J,C.hold=j,C.bits=H,2;P.adler=C.check=1,C.mode=12;case 12:if(B===5||B===6)break e;case 13:if(C.last){j>>>=7&H,H-=7&H,C.mode=27;break}for(;H<3;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}switch(C.last=1&j,H-=1,3&(j>>>=1)){case 0:C.mode=14;break;case 1:if(U(C),C.mode=20,B!==6)break;j>>>=2,H-=2;break e;case 2:C.mode=17;break;case 3:P.msg="invalid block type",C.mode=30}j>>>=2,H-=2;break;case 14:for(j>>>=7&H,H-=7&H;H<32;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if((65535&j)!=(j>>>16^65535)){P.msg="invalid stored block lengths",C.mode=30;break}if(C.length=65535&j,H=j=0,C.mode=15,B===6)break e;case 15:C.mode=16;case 16:if(re=C.length){if(J<re&&(re=J),de<re&&(re=de),re===0)break e;i.arraySet(ae,W,q,re,ne),J-=re,q+=re,de-=re,ne+=re,C.length-=re;break}C.mode=12;break;case 17:for(;H<14;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if(C.nlen=257+(31&j),j>>>=5,H-=5,C.ndist=1+(31&j),j>>>=5,H-=5,C.ncode=4+(15&j),j>>>=4,H-=4,286<C.nlen||30<C.ndist){P.msg="too many length or distance symbols",C.mode=30;break}C.have=0,C.mode=18;case 18:for(;C.have<C.ncode;){for(;H<3;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}C.lens[F[C.have++]]=7&j,j>>>=3,H-=3}for(;C.have<19;)C.lens[F[C.have++]]=0;if(C.lencode=C.lendyn,C.lenbits=7,I={bits:C.lenbits},O=c(0,C.lens,0,19,C.lencode,0,C.work,I),C.lenbits=I.bits,O){P.msg="invalid code lengths set",C.mode=30;break}C.have=0,C.mode=19;case 19:for(;C.have<C.nlen+C.ndist;){for(;K=(_=C.lencode[j&(1<<C.lenbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if(ie<16)j>>>=Q,H-=Q,C.lens[C.have++]=ie;else{if(ie===16){for(x=Q+2;H<x;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if(j>>>=Q,H-=Q,C.have===0){P.msg="invalid bit length repeat",C.mode=30;break}f=C.lens[C.have-1],re=3+(3&j),j>>>=2,H-=2}else if(ie===17){for(x=Q+3;H<x;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}H-=Q,f=0,re=3+(7&(j>>>=Q)),j>>>=3,H-=3}else{for(x=Q+7;H<x;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}H-=Q,f=0,re=11+(127&(j>>>=Q)),j>>>=7,H-=7}if(C.have+re>C.nlen+C.ndist){P.msg="invalid bit length repeat",C.mode=30;break}for(;re--;)C.lens[C.have++]=f}}if(C.mode===30)break;if(C.lens[256]===0){P.msg="invalid code -- missing end-of-block",C.mode=30;break}if(C.lenbits=9,I={bits:C.lenbits},O=c(u,C.lens,0,C.nlen,C.lencode,0,C.work,I),C.lenbits=I.bits,O){P.msg="invalid literal/lengths set",C.mode=30;break}if(C.distbits=6,C.distcode=C.distdyn,I={bits:C.distbits},O=c(d,C.lens,C.nlen,C.ndist,C.distcode,0,C.work,I),C.distbits=I.bits,O){P.msg="invalid distances set",C.mode=30;break}if(C.mode=20,B===6)break e;case 20:C.mode=21;case 21:if(6<=J&&258<=de){P.next_out=ne,P.avail_out=de,P.next_in=q,P.avail_in=J,C.hold=j,C.bits=H,l(P,oe),ne=P.next_out,ae=P.output,de=P.avail_out,q=P.next_in,W=P.input,J=P.avail_in,j=C.hold,H=C.bits,C.mode===12&&(C.back=-1);break}for(C.back=0;K=(_=C.lencode[j&(1<<C.lenbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if(K&&(240&K)==0){for(pe=Q,E=K,R=ie;K=(_=C.lencode[R+((j&(1<<pe+E)-1)>>pe)])>>>16&255,ie=65535&_,!(pe+(Q=_>>>24)<=H);){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}j>>>=pe,H-=pe,C.back+=pe}if(j>>>=Q,H-=Q,C.back+=Q,C.length=ie,K===0){C.mode=26;break}if(32&K){C.back=-1,C.mode=12;break}if(64&K){P.msg="invalid literal/length code",C.mode=30;break}C.extra=15&K,C.mode=22;case 22:if(C.extra){for(x=C.extra;H<x;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}C.length+=j&(1<<C.extra)-1,j>>>=C.extra,H-=C.extra,C.back+=C.extra}C.was=C.length,C.mode=23;case 23:for(;K=(_=C.distcode[j&(1<<C.distbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if((240&K)==0){for(pe=Q,E=K,R=ie;K=(_=C.distcode[R+((j&(1<<pe+E)-1)>>pe)])>>>16&255,ie=65535&_,!(pe+(Q=_>>>24)<=H);){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}j>>>=pe,H-=pe,C.back+=pe}if(j>>>=Q,H-=Q,C.back+=Q,64&K){P.msg="invalid distance code",C.mode=30;break}C.offset=ie,C.extra=15&K,C.mode=24;case 24:if(C.extra){for(x=C.extra;H<x;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}C.offset+=j&(1<<C.extra)-1,j>>>=C.extra,H-=C.extra,C.back+=C.extra}if(C.offset>C.dmax){P.msg="invalid distance too far back",C.mode=30;break}C.mode=25;case 25:if(de===0)break e;if(re=oe-de,C.offset>re){if((re=C.offset-re)>C.whave&&C.sane){P.msg="invalid distance too far back",C.mode=30;break}Se=re>C.wnext?(re-=C.wnext,C.wsize-re):C.wnext-re,re>C.length&&(re=C.length),G=C.window}else G=ae,Se=ne-C.offset,re=C.length;for(de<re&&(re=de),de-=re,C.length-=re;ae[ne++]=G[Se++],--re;);C.length===0&&(C.mode=21);break;case 26:if(de===0)break e;ae[ne++]=C.length,de--,C.mode=21;break;case 27:if(C.wrap){for(;H<32;){if(J===0)break e;J--,j|=W[q++]<<H,H+=8}if(oe-=de,P.total_out+=oe,C.total+=oe,oe&&(P.adler=C.check=C.flags?s(C.check,ae,oe,ne-oe):a(C.check,ae,oe,ne-oe)),oe=de,(C.flags?j:v(j))!==C.check){P.msg="incorrect data check",C.mode=30;break}H=j=0}C.mode=28;case 28:if(C.wrap&&C.flags){for(;H<32;){if(J===0)break e;J--,j+=W[q++]<<H,H+=8}if(j!==(4294967295&C.total)){P.msg="incorrect length check",C.mode=30;break}H=j=0}C.mode=29;case 29:O=1;break e;case 30:O=-3;break e;case 31:return-4;case 32:default:return p}return P.next_out=ne,P.avail_out=de,P.next_in=q,P.avail_in=J,C.hold=j,C.bits=H,(C.wsize||oe!==P.avail_out&&C.mode<30&&(C.mode<27||B!==4))&&Z(P,P.output,P.next_out,oe-P.avail_out)?(C.mode=31,-4):(fe-=P.avail_in,oe-=P.avail_out,P.total_in+=fe,P.total_out+=oe,C.total+=oe,C.wrap&&oe&&(P.adler=C.check=C.flags?s(C.check,ae,oe,P.next_out-oe):a(C.check,ae,oe,P.next_out-oe)),P.data_type=C.bits+(C.last?64:0)+(C.mode===12?128:0)+(C.mode===20||C.mode===15?256:0),(fe==0&&oe===0||B===4)&&O===m&&(O=-5),O)},o.inflateEnd=function(P){if(!P||!P.state)return p;var B=P.state;return B.window&&(B.window=null),P.state=null,m},o.inflateGetHeader=function(P,B){var C;return P&&P.state?(2&(C=P.state).wrap)==0?p:((C.head=B).done=!1,m):p},o.inflateSetDictionary=function(P,B){var C,W=B.length;return P&&P.state?(C=P.state).wrap!==0&&C.mode!==11?p:C.mode===11&&a(1,B,W,0)!==C.check?-3:Z(P,B,W,W)?(C.mode=31,-4):(C.havedict=1,m):p},o.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(t,n,o){var i=t("../utils/common"),a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],s=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],l=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],c=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];n.exports=function(u,d,m,p,g,h,b,v){var S,y,A,w,M,N,$,D,U,Z=v.bits,P=0,B=0,C=0,W=0,ae=0,q=0,ne=0,J=0,de=0,j=0,H=null,fe=0,oe=new i.Buf16(16),re=new i.Buf16(16),Se=null,G=0;for(P=0;P<=15;P++)oe[P]=0;for(B=0;B<p;B++)oe[d[m+B]]++;for(ae=Z,W=15;1<=W&&oe[W]===0;W--);if(W<ae&&(ae=W),W===0)return g[h++]=20971520,g[h++]=20971520,v.bits=1,0;for(C=1;C<W&&oe[C]===0;C++);for(ae<C&&(ae=C),P=J=1;P<=15;P++)if(J<<=1,(J-=oe[P])<0)return-1;if(0<J&&(u===0||W!==1))return-1;for(re[1]=0,P=1;P<15;P++)re[P+1]=re[P]+oe[P];for(B=0;B<p;B++)d[m+B]!==0&&(b[re[d[m+B]]++]=B);if(N=u===0?(H=Se=b,19):u===1?(H=a,fe-=257,Se=s,G-=257,256):(H=l,Se=c,-1),P=C,M=h,ne=B=j=0,A=-1,w=(de=1<<(q=ae))-1,u===1&&852<de||u===2&&592<de)return 1;for(;;){for($=P-ne,U=b[B]<N?(D=0,b[B]):b[B]>N?(D=Se[G+b[B]],H[fe+b[B]]):(D=96,0),S=1<<P-ne,C=y=1<<q;g[M+(j>>ne)+(y-=S)]=$<<24|D<<16|U|0,y!==0;);for(S=1<<P-1;j&S;)S>>=1;if(S!==0?(j&=S-1,j+=S):j=0,B++,--oe[P]==0){if(P===W)break;P=d[m+b[B]]}if(ae<P&&(j&w)!==A){for(ne===0&&(ne=ae),M+=C,J=1<<(q=P-ne);q+ne<W&&!((J-=oe[q+ne])<=0);)q++,J<<=1;if(de+=1<<q,u===1&&852<de||u===2&&592<de)return 1;g[A=j&w]=ae<<24|q<<16|M-h|0}}return j!==0&&(g[M+j]=P-ne<<24|64<<16|0),v.bits=ae,0}},{"../utils/common":41}],51:[function(t,n,o){n.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(t,n,o){var i=t("../utils/common"),a=0,s=1;function l(_){for(var T=_.length;0<=--T;)_[T]=0}var c=0,u=29,d=256,m=d+1+u,p=30,g=19,h=2*m+1,b=15,v=16,S=7,y=256,A=16,w=17,M=18,N=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],$=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],D=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],U=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Z=new Array(2*(m+2));l(Z);var P=new Array(2*p);l(P);var B=new Array(512);l(B);var C=new Array(256);l(C);var W=new Array(u);l(W);var ae,q,ne,J=new Array(p);function de(_,T,F,L,k){this.static_tree=_,this.extra_bits=T,this.extra_base=F,this.elems=L,this.max_length=k,this.has_stree=_&&_.length}function j(_,T){this.dyn_tree=_,this.max_code=0,this.stat_desc=T}function H(_){return _<256?B[_]:B[256+(_>>>7)]}function fe(_,T){_.pending_buf[_.pending++]=255&T,_.pending_buf[_.pending++]=T>>>8&255}function oe(_,T,F){_.bi_valid>v-F?(_.bi_buf|=T<<_.bi_valid&65535,fe(_,_.bi_buf),_.bi_buf=T>>v-_.bi_valid,_.bi_valid+=F-v):(_.bi_buf|=T<<_.bi_valid&65535,_.bi_valid+=F)}function re(_,T,F){oe(_,F[2*T],F[2*T+1])}function Se(_,T){for(var F=0;F|=1&_,_>>>=1,F<<=1,0<--T;);return F>>>1}function G(_,T,F){var L,k,z=new Array(b+1),Y=0;for(L=1;L<=b;L++)z[L]=Y=Y+F[L-1]<<1;for(k=0;k<=T;k++){var V=_[2*k+1];V!==0&&(_[2*k]=Se(z[V]++,V))}}function Q(_){var T;for(T=0;T<m;T++)_.dyn_ltree[2*T]=0;for(T=0;T<p;T++)_.dyn_dtree[2*T]=0;for(T=0;T<g;T++)_.bl_tree[2*T]=0;_.dyn_ltree[2*y]=1,_.opt_len=_.static_len=0,_.last_lit=_.matches=0}function K(_){8<_.bi_valid?fe(_,_.bi_buf):0<_.bi_valid&&(_.pending_buf[_.pending++]=_.bi_buf),_.bi_buf=0,_.bi_valid=0}function ie(_,T,F,L){var k=2*T,z=2*F;return _[k]<_[z]||_[k]===_[z]&&L[T]<=L[F]}function pe(_,T,F){for(var L=_.heap[F],k=F<<1;k<=_.heap_len&&(k<_.heap_len&&ie(T,_.heap[k+1],_.heap[k],_.depth)&&k++,!ie(T,L,_.heap[k],_.depth));)_.heap[F]=_.heap[k],F=k,k<<=1;_.heap[F]=L}function E(_,T,F){var L,k,z,Y,V=0;if(_.last_lit!==0)for(;L=_.pending_buf[_.d_buf+2*V]<<8|_.pending_buf[_.d_buf+2*V+1],k=_.pending_buf[_.l_buf+V],V++,L===0?re(_,k,T):(re(_,(z=C[k])+d+1,T),(Y=N[z])!==0&&oe(_,k-=W[z],Y),re(_,z=H(--L),F),(Y=$[z])!==0&&oe(_,L-=J[z],Y)),V<_.last_lit;);re(_,y,T)}function R(_,T){var F,L,k,z=T.dyn_tree,Y=T.stat_desc.static_tree,V=T.stat_desc.has_stree,ee=T.stat_desc.elems,he=-1;for(_.heap_len=0,_.heap_max=h,F=0;F<ee;F++)z[2*F]!==0?(_.heap[++_.heap_len]=he=F,_.depth[F]=0):z[2*F+1]=0;for(;_.heap_len<2;)z[2*(k=_.heap[++_.heap_len]=he<2?++he:0)]=1,_.depth[k]=0,_.opt_len--,V&&(_.static_len-=Y[2*k+1]);for(T.max_code=he,F=_.heap_len>>1;1<=F;F--)pe(_,z,F);for(k=ee;F=_.heap[1],_.heap[1]=_.heap[_.heap_len--],pe(_,z,1),L=_.heap[1],_.heap[--_.heap_max]=F,_.heap[--_.heap_max]=L,z[2*k]=z[2*F]+z[2*L],_.depth[k]=(_.depth[F]>=_.depth[L]?_.depth[F]:_.depth[L])+1,z[2*F+1]=z[2*L+1]=k,_.heap[1]=k++,pe(_,z,1),2<=_.heap_len;);_.heap[--_.heap_max]=_.heap[1],(function(ce,Ee){var $e,Ne,nr,Te,ut,Ze,je=Ee.dyn_tree,tn=Ee.max_code,Gn=Ee.stat_desc.static_tree,od=Ee.stat_desc.has_stree,id=Ee.stat_desc.extra_bits,_a=Ee.stat_desc.extra_base,nn=Ee.stat_desc.max_length,qn=0;for(Te=0;Te<=b;Te++)ce.bl_count[Te]=0;for(je[2*ce.heap[ce.heap_max]+1]=0,$e=ce.heap_max+1;$e<h;$e++)nn<(Te=je[2*je[2*(Ne=ce.heap[$e])+1]+1]+1)&&(Te=nn,qn++),je[2*Ne+1]=Te,tn<Ne||(ce.bl_count[Te]++,ut=0,_a<=Ne&&(ut=id[Ne-_a]),Ze=je[2*Ne],ce.opt_len+=Ze*(Te+ut),od&&(ce.static_len+=Ze*(Gn[2*Ne+1]+ut)));if(qn!==0){do{for(Te=nn-1;ce.bl_count[Te]===0;)Te--;ce.bl_count[Te]--,ce.bl_count[Te+1]+=2,ce.bl_count[nn]--,qn-=2}while(0<qn);for(Te=nn;Te!==0;Te--)for(Ne=ce.bl_count[Te];Ne!==0;)tn<(nr=ce.heap[--$e])||(je[2*nr+1]!==Te&&(ce.opt_len+=(Te-je[2*nr+1])*je[2*nr],je[2*nr+1]=Te),Ne--)}})(_,T),G(z,he,_.bl_count)}function f(_,T,F){var L,k,z=-1,Y=T[1],V=0,ee=7,he=4;for(Y===0&&(ee=138,he=3),T[2*(F+1)+1]=65535,L=0;L<=F;L++)k=Y,Y=T[2*(L+1)+1],++V<ee&&k===Y||(V<he?_.bl_tree[2*k]+=V:k!==0?(k!==z&&_.bl_tree[2*k]++,_.bl_tree[2*A]++):V<=10?_.bl_tree[2*w]++:_.bl_tree[2*M]++,z=k,he=(V=0)===Y?(ee=138,3):k===Y?(ee=6,3):(ee=7,4))}function O(_,T,F){var L,k,z=-1,Y=T[1],V=0,ee=7,he=4;for(Y===0&&(ee=138,he=3),L=0;L<=F;L++)if(k=Y,Y=T[2*(L+1)+1],!(++V<ee&&k===Y)){if(V<he)for(;re(_,k,_.bl_tree),--V!=0;);else k!==0?(k!==z&&(re(_,k,_.bl_tree),V--),re(_,A,_.bl_tree),oe(_,V-3,2)):V<=10?(re(_,w,_.bl_tree),oe(_,V-3,3)):(re(_,M,_.bl_tree),oe(_,V-11,7));z=k,he=(V=0)===Y?(ee=138,3):k===Y?(ee=6,3):(ee=7,4)}}l(J);var I=!1;function x(_,T,F,L){oe(_,(c<<1)+(L?1:0),3),(function(k,z,Y,V){K(k),fe(k,Y),fe(k,~Y),i.arraySet(k.pending_buf,k.window,z,Y,k.pending),k.pending+=Y})(_,T,F)}o._tr_init=function(_){I||((function(){var T,F,L,k,z,Y=new Array(b+1);for(k=L=0;k<u-1;k++)for(W[k]=L,T=0;T<1<<N[k];T++)C[L++]=k;for(C[L-1]=k,k=z=0;k<16;k++)for(J[k]=z,T=0;T<1<<$[k];T++)B[z++]=k;for(z>>=7;k<p;k++)for(J[k]=z<<7,T=0;T<1<<$[k]-7;T++)B[256+z++]=k;for(F=0;F<=b;F++)Y[F]=0;for(T=0;T<=143;)Z[2*T+1]=8,T++,Y[8]++;for(;T<=255;)Z[2*T+1]=9,T++,Y[9]++;for(;T<=279;)Z[2*T+1]=7,T++,Y[7]++;for(;T<=287;)Z[2*T+1]=8,T++,Y[8]++;for(G(Z,m+1,Y),T=0;T<p;T++)P[2*T+1]=5,P[2*T]=Se(T,5);ae=new de(Z,N,d+1,m,b),q=new de(P,$,0,p,b),ne=new de(new Array(0),D,0,g,S)})(),I=!0),_.l_desc=new j(_.dyn_ltree,ae),_.d_desc=new j(_.dyn_dtree,q),_.bl_desc=new j(_.bl_tree,ne),_.bi_buf=0,_.bi_valid=0,Q(_)},o._tr_stored_block=x,o._tr_flush_block=function(_,T,F,L){var k,z,Y=0;0<_.level?(_.strm.data_type===2&&(_.strm.data_type=(function(V){var ee,he=4093624447;for(ee=0;ee<=31;ee++,he>>>=1)if(1&he&&V.dyn_ltree[2*ee]!==0)return a;if(V.dyn_ltree[18]!==0||V.dyn_ltree[20]!==0||V.dyn_ltree[26]!==0)return s;for(ee=32;ee<d;ee++)if(V.dyn_ltree[2*ee]!==0)return s;return a})(_)),R(_,_.l_desc),R(_,_.d_desc),Y=(function(V){var ee;for(f(V,V.dyn_ltree,V.l_desc.max_code),f(V,V.dyn_dtree,V.d_desc.max_code),R(V,V.bl_desc),ee=g-1;3<=ee&&V.bl_tree[2*U[ee]+1]===0;ee--);return V.opt_len+=3*(ee+1)+5+5+4,ee})(_),k=_.opt_len+3+7>>>3,(z=_.static_len+3+7>>>3)<=k&&(k=z)):k=z=F+5,F+4<=k&&T!==-1?x(_,T,F,L):_.strategy===4||z===k?(oe(_,2+(L?1:0),3),E(_,Z,P)):(oe(_,4+(L?1:0),3),(function(V,ee,he,ce){var Ee;for(oe(V,ee-257,5),oe(V,he-1,5),oe(V,ce-4,4),Ee=0;Ee<ce;Ee++)oe(V,V.bl_tree[2*U[Ee]+1],3);O(V,V.dyn_ltree,ee-1),O(V,V.dyn_dtree,he-1)})(_,_.l_desc.max_code+1,_.d_desc.max_code+1,Y+1),E(_,_.dyn_ltree,_.dyn_dtree)),Q(_),L&&K(_)},o._tr_tally=function(_,T,F){return _.pending_buf[_.d_buf+2*_.last_lit]=T>>>8&255,_.pending_buf[_.d_buf+2*_.last_lit+1]=255&T,_.pending_buf[_.l_buf+_.last_lit]=255&F,_.last_lit++,T===0?_.dyn_ltree[2*F]++:(_.matches++,T--,_.dyn_ltree[2*(C[F]+d+1)]++,_.dyn_dtree[2*H(T)]++),_.last_lit===_.lit_bufsize-1},o._tr_align=function(_){oe(_,2,3),re(_,y,Z),(function(T){T.bi_valid===16?(fe(T,T.bi_buf),T.bi_buf=0,T.bi_valid=0):8<=T.bi_valid&&(T.pending_buf[T.pending++]=255&T.bi_buf,T.bi_buf>>=8,T.bi_valid-=8)})(_)}},{"../utils/common":41}],53:[function(t,n,o){n.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(t,n,o){(function(i){(function(a,s){if(!a.setImmediate){var l,c,u,d,m=1,p={},g=!1,h=a.document,b=Object.getPrototypeOf&&Object.getPrototypeOf(a);b=b&&b.setTimeout?b:a,l={}.toString.call(a.process)==="[object process]"?function(A){process.nextTick(function(){S(A)})}:(function(){if(a.postMessage&&!a.importScripts){var A=!0,w=a.onmessage;return a.onmessage=function(){A=!1},a.postMessage("","*"),a.onmessage=w,A}})()?(d="setImmediate$"+Math.random()+"$",a.addEventListener?a.addEventListener("message",y,!1):a.attachEvent("onmessage",y),function(A){a.postMessage(d+A,"*")}):a.MessageChannel?((u=new MessageChannel).port1.onmessage=function(A){S(A.data)},function(A){u.port2.postMessage(A)}):h&&"onreadystatechange"in h.createElement("script")?(c=h.documentElement,function(A){var w=h.createElement("script");w.onreadystatechange=function(){S(A),w.onreadystatechange=null,c.removeChild(w),w=null},c.appendChild(w)}):function(A){setTimeout(S,0,A)},b.setImmediate=function(A){typeof A!="function"&&(A=new Function(""+A));for(var w=new Array(arguments.length-1),M=0;M<w.length;M++)w[M]=arguments[M+1];var N={callback:A,args:w};return p[m]=N,l(m),m++},b.clearImmediate=v}function v(A){delete p[A]}function S(A){if(g)setTimeout(S,0,A);else{var w=p[A];if(w){g=!0;try{(function(M){var N=M.callback,$=M.args;switch($.length){case 0:N();break;case 1:N($[0]);break;case 2:N($[0],$[1]);break;case 3:N($[0],$[1],$[2]);break;default:N.apply(s,$)}})(w)}finally{v(A),g=!1}}}}function y(A){A.source===a&&typeof A.data=="string"&&A.data.indexOf(d)===0&&S(+A.data.slice(d.length))}})(typeof self>"u"?i===void 0?this:i:self)}).call(this,typeof ot<"u"?ot:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(di)),di.exports}var FS=LS();const NS=kS(FS);var so={exports:{}},BS=so.exports,Xs;function HS(){return Xs||(Xs=1,(function(e,r){(function(t,n){n()})(BS,function(){function t(c,u){return typeof u>"u"?u={autoBom:!1}:typeof u!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),u={autoBom:!u}),u.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(c.type)?new Blob(["\uFEFF",c],{type:c.type}):c}function n(c,u,d){var m=new XMLHttpRequest;m.open("GET",c),m.responseType="blob",m.onload=function(){l(m.response,u,d)},m.onerror=function(){console.error("could not download file")},m.send()}function o(c){var u=new XMLHttpRequest;u.open("HEAD",c,!1);try{u.send()}catch{}return 200<=u.status&&299>=u.status}function i(c){try{c.dispatchEvent(new MouseEvent("click"))}catch{var u=document.createEvent("MouseEvents");u.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),c.dispatchEvent(u)}}var a=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof ot=="object"&&ot.global===ot?ot:void 0,s=a.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),l=a.saveAs||(typeof window!="object"||window!==a?function(){}:"download"in HTMLAnchorElement.prototype&&!s?function(c,u,d){var m=a.URL||a.webkitURL,p=document.createElement("a");u=u||c.name||"download",p.download=u,p.rel="noopener",typeof c=="string"?(p.href=c,p.origin===location.origin?i(p):o(p.href)?n(c,u,d):i(p,p.target="_blank")):(p.href=m.createObjectURL(c),setTimeout(function(){m.revokeObjectURL(p.href)},4e4),setTimeout(function(){i(p)},0))}:"msSaveOrOpenBlob"in navigator?function(c,u,d){if(u=u||c.name||"download",typeof c!="string")navigator.msSaveOrOpenBlob(t(c,d),u);else if(o(c))n(c,u,d);else{var m=document.createElement("a");m.href=c,m.target="_blank",setTimeout(function(){i(m)})}}:function(c,u,d,m){if(m=m||open("","_blank"),m&&(m.document.title=m.document.body.innerText="downloading..."),typeof c=="string")return n(c,u,d);var p=c.type==="application/octet-stream",g=/constructor/i.test(a.HTMLElement)||a.safari,h=/CriOS\/[\d]+/.test(navigator.userAgent);if((h||p&&g||s)&&typeof FileReader<"u"){var b=new FileReader;b.onloadend=function(){var y=b.result;y=h?y:y.replace(/^data:[^;]*;/,"data:attachment/file;"),m?m.location.href=y:location=y,m=null},b.readAsDataURL(c)}else{var v=a.URL||a.webkitURL,S=v.createObjectURL(c);m?m.location=S:location.href=S,m=null,setTimeout(function(){v.revokeObjectURL(S)},4e4)}});a.saveAs=l.saveAs=l,e.exports=l})})(so)),so.exports}var zS=HS();const $S=`# 1. API 協作規則\r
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
`,jS=`# 2. 參數一致性\r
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
`,US=`# 3. 日期與時間格式\r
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
`,WS=`# 4. 分頁資料格式\r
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
`,VS=`# 5. API 呼叫方式與 HTTP Method 安全規範\r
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
`,GS=`# 6. 文字欄位長度\r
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
`,qS=`# 7. 上傳格式\r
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
`,YS=`# 8. 下載格式\r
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
`,KS=`# 9. 下拉選單 API\r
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
`,JS=`\uFEFF# Graph API 寄信\r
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
`,QS=`# 頁面權限\r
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
| \`ACTION_PATH\` | NVARCHAR(60) | 功能路徑，對應前端頁面路由。依系統慣例填入 FUNC_CODE 的值，確保選單連結路徑一致 |\r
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
> ⚠️ \`ACTION_PATH\` 依系統慣例填入 FUNC_CODE 的值，確保選單連結指向正確路徑。\r
> **注意**：\`normalization\` 比對的對象是實際 HTTP 請求 URI（即 Controller 的 \`@RequestMapping\` 路徑），不是 \`ACTION_PATH\` 欄位本身。導致 403 的直接原因是 Controller 路徑未對應 FUNC_CODE，而非 ACTION_PATH 設錯。\r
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
    'QSP042B03',  -- ★ ACTION_PATH = FUNC_CODE\r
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
| 讓某個特定帳號才能看到 | 在 RDSYS_PERMISSION_USER 中加入指定 ACCOUNT |\r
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
| DB 設定正確但仍 403 | Controller \`@RequestMapping\` 路徑未對應 FUNC_CODE | normalization 比對的是請求 URI，Controller 路徑必須使 \`normalization(URI).startsWith(funcCode前6碼)\` 成立。ACTION_PATH 依慣例填 FUNC_CODE 值是為了確保選單連結一致，兩者需同步維護 |\r
| DB 設定正確但仍 403 | 快取尚未清除 | functionCodesCacheStore 過期 7 天，需重啟服務 |\r
| DB 設定正確但仍 403 | ACCOUNT 填的是 SQL NULL | 應填字串 \`'NULL'\`（4個字元） |\r
| DB 設定正確但仍 403 | VISIBILITY = 0 | 全域關閉，將 VISIBILITY 改回 1 |\r
| Menu Tree 沒有顯示新頁面 | VISIBILITY 或 RDSYS_PERMISSION_USER 未設定 | 確認 VISIBILITY = 1 且有對應角色資料 |\r
| 前端一直 403 | actionPath 無 \`/\` 開頭 | 後端改為 \`/模組/頁面Action.do\` 格式 |\r
| 前端一直 403 | 新模組未加入 authPaths | 前端 \`src/router/index.js\` 補上新模組前綴 |\r
| 後端改了但前端還是舊權限 | permissions 快取於 Local Storage | 必須重新登入 |\r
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
`,ZS=`\uFEFF# Fortify 掃描規則\r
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
`,XS=`# 權限模型與最大管理員規範\r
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
`,ex='# 14. 地端啟動與環境 DB 切換\r\n\r\n規範地端(本機)啟動後端 API 時,如何選擇要連接的環境資料庫(SIT / UAT),以及 VS Code Spring Boot Dashboard 的使用限制。\r\n\r\n> **2026-12-01 補充：板橋新增四組分期 UAT** 的前端網站、後端 API 與預期 DB 配對，請見開發指南「測試環境」章節。前端網站使用 HTTP 80，後端 API 使用 HTTP 8080、不加 `/api`；不套用資服司 reverse proxy 網址。前端 env 只決定 API，不能切 DB，既有 `local`／`localuat` 亦不會自動改連日期 DB。四份本地 env 不進 Git，建置載入其值後仍使用 `build:uat`，保留板橋 UAT 行為。\r\n\r\n---\r\n\r\n## 🌐 環境與 DB 實際對應\r\n\r\n系統有兩組測試團隊分別在 SIT / UAT 環境測試,**兩環境的 DB 不同、倒入的測試資料也不同**。各環境與 DB 的實際對應:\r\n\r\n| 環境 | 後端位置 | Profile | DB(內網位址) | DB(外網位址) |\r\n|---|---|---|---|---|\r\n| SIT 測試環境 | 35.194.171.114(前端 `.env.sit` 指向) | `sit` | 10.109.128.3 / `rdss` | 104.199.162.243 / `rdss` |\r\n| UAT 測試環境 | 34.80.125.220:8080(前端 `.env.uat` 指向) | `uat` | 10.109.128.3 / `rdss_n` | 104.199.162.243 / `rdss_n` |\r\n| 地端開發 | 本機 :8081 | `local` / `localuat` | ——(連不到) | 104.199.162.243 / `rdss` 或 `rdss_n` |\r\n\r\n**`10.109.128.3`(內網)與 `104.199.162.243`(外網)是同一台 DB 主機的兩個 IP**:部署在 GCP 內網的 SIT/UAT 後端走內網位址,地端開發者從外部走外網位址,連到的是同一顆資料庫。因此:\r\n\r\n- 地端跑 `local` → 連 `rdss` = **SIT 測試團隊使用的同一顆 DB**\r\n- 地端跑 `localuat` → 連 `rdss_n` = **UAT 測試團隊使用的同一顆 DB**\r\n\r\n> 佐證:兩位址上的資料庫剛好都是 `rdss` + `rdss_n` 一對、四個 profile 設定檔的 DB 帳號與加密密碼字串完全相同、`10.109.128.3` 為私有網段僅內網可達。(此對應為由設定檔推斷,尚未以 SQL 查證主機內網 IP;若發現地端查到的資料與測試團隊回報不一致,先回頭驗證此假設。)\r\n\r\n---\r\n\r\n## 🗂️ Spring Profile 與資料庫對照\r\n\r\n後端(`rdss_backend_api_new`)以 `--spring.profiles.active` 決定連接的 DB,對應設定檔在 `src/main/resources/application-{profile}.yml`:\r\n\r\n| Profile | DB 主機 | 資料庫 | 用途 |\r\n|---|---|---|---|\r\n| `sit` | 10.109.128.3 | `rdss` | SIT 測試環境 |\r\n| `uat` | 10.109.128.3 | `rdss_n` | UAT 測試環境 |\r\n| `local` | 104.199.162.243 | `rdss` | 外網開發機(SIT 資料) |\r\n| `localuat` | 104.199.162.243 | `rdss_n` | 外網開發機(UAT 資料) |\r\n| `rdssuat` | 10.193.15.100 | `rdss` | 內網 UAT 主機 |\r\n| `prod` | 10.193.15.100 | `rdss` | ⛔ 正式環境,**地端禁止使用** |\r\n\r\n> ⚠️ `10.109.128.3` 與 `10.193.15.100` 都是**內網主機,地端(外網)連不到**(除非有 VPN)。地端切換 SIT/UAT 資料,實際使用的是外網開發機的兩個 profile:**`local`(SIT 資料,rdss)/ `localuat`(UAT 資料,rdss_n)**。\r\n>\r\n> ⚠️ 各 profile 的 `server.port` 不一致(`local` 8081、`localuat` 8080、`sit`/`uat` 80),地端啟動一律另帶 `--server.port=8081` 覆寫,前端地端設定即以 8081 為準。\r\n\r\n---\r\n\r\n## 🔑 啟動前先備妥金鑰(2026-11-24 起必做)\r\n\r\n`application-local.yml`、`application-localuat.yml` 的資料庫密碼、JWT 金鑰、解密金鑰已改由環境變數注入,設定檔內不再有值。**沒有備妥金鑰就啟動,會連不上資料庫或登入失敗。**\r\n\r\n| 環境變數 | 用途 |\r\n|---|---|\r\n| `JASYPT_ENCRYPTOR_PASSWORD` | 解開設定檔內 `ENC(...)` 加密值 |\r\n| `SPRING_DATASOURCE_PASSWORD` | 資料庫密碼 |\r\n| `JWT_SECRET` | 登入 token 簽章金鑰 |\r\n\r\n備妥步驟:\r\n\r\n1. **向技術負責人索取 `set-secrets-local.bat`。** 金鑰不放版控、不寫進本規範,只能跟技術負責人拿;不要自己猜值,也不要從別的環境複製。\r\n2. 把檔案放到 `rdss_backend_api_new\\scripts\\set-secrets-local.bat`(同資料夾有 `set-secrets-local.bat.example` 可對照格式)。\r\n3. 要用 Run and Debug(`F5`)啟動的人,再建立 `rdss_backend_api_new\\.env`,把 bat 裡三個變數抄成 `KEY=VALUE` 格式:**不加 `set`、不加引號**。\r\n\r\n   ```text\r\n   JASYPT_ENCRYPTOR_PASSWORD=<與 bat 相同>\r\n   SPRING_DATASOURCE_PASSWORD=<與 bat 相同>\r\n   JWT_SECRET=<與 bat 相同>\r\n   ```\r\n\r\n> ⚠️ `scripts/set-secrets-*.bat` 與 `.env` 都已列入 `.gitignore`,**不得用 `git add -f` 加入版控**,也不要貼到 Jira、Teams 群組或任何文件。\r\n>\r\n> ⚠️ `.env` 與 `set-secrets-local.bat` 的值要一致;技術負責人通知換金鑰時兩個檔都要改。\r\n\r\n---\r\n\r\n## ✅ 地端正確操作順序\r\n\r\n0. 先完成上一節「啟動前先備妥金鑰」。\r\n1. 前端確認 dev mode 的 `VITE_API_BASE_URL_V2` 為 `http://localhost:8081/`:可修改 `rdss_front/.env.dev`;若本機另有 `.env.dev.local`,Vite 會以後者為準,兩者不可互相矛盾。\r\n2. 以前端 dev mode 啟動(`npm run dev`);前端所有 API 會送到本機後端 8081。\r\n3. 在後端按 `Ctrl+Shift+D` 開啟 **Run and Debug**,從下拉選單選擇:\r\n   - `RDSS-SIT資料`:使用 `local` profile,連 `rdss`(SIT 測試資料)。\r\n   - `RDSS-UAT資料`:使用 `localuat` profile,連 `rdss_n`(UAT 測試資料)。\r\n4. 按 `F5` 啟動後端。需要切換 DB 時,先停止後端,改選另一組 configuration 後重新按 `F5`;前端仍維持指向 8081,不必跟著切 URL。\r\n\r\n> **責任界線:**前端 `.env.dev` 只決定「前端呼叫哪個後端位址」,不決定 DB;後端 `launch.json` 的 `--spring.profiles.active` 才決定連哪個 DB。\r\n>\r\n> 後端 `launch.json` 以 `args` 傳入 profile 與 port,以 `envFile` 載入 `rdss_backend_api_new/.env` 的三個金鑰。後端這個 `.env` 與前端的 `rdss_front/.env.dev` 是兩個檔案、用途不同,不要混用。\r\n\r\n---\r\n\r\n## ⚙️ launch.json 設定方式\r\n\r\n設定檔位置:**專案所屬工作區資料夾**的 `.vscode/launch.json`。注意 Dashboard 是以「app 所在的資料夾」往上找最近的 `.vscode/launch.json`——若 `C:\\IISI\\backend_new\\.vscode\\launch.json` 存在,會優先於 `C:\\IISI\\.vscode\\launch.json` 生效,兩份設定內容應保持一致,避免啟動吃錯設定。\r\n\r\n**每個環境建立一組具名 configuration**,以 `args` 指定 profile:\r\n\r\n> 📎 **可直接取用的範本**:[`assets/launch.json`](assets/launch.json)——已去識別化,檔內附每個參數的中文填寫說明。\r\n\r\n### 首次設定步驟(新人第一次會卡在這)\r\n\r\n1. 用 VS Code 開啟工作區,按 `Ctrl+Shift+D` 開啟 **Run and Debug** 面板。\r\n2. 若面板顯示「執行並偵錯」而沒有下拉選單 → 點 **建立 launch.json 檔案** → 選擇 **Java**。\r\n   VS Code 會在該資料夾建立 `.vscode/launch.json`。\r\n3. 把 `assets/launch.json` **整份覆蓋**進去,再依檔內【填寫說明】把 `<...>` 換成實際值。\r\n4. 確認 `projectName` 與本機 Java 專案名稱相符;不確定時看 VS Code Java Projects 面板顯示的名稱。\r\n5. **兩組都必須有 `envFile`**,指向 `rdss_backend_api_new/.env`(內容見「啟動前先備妥金鑰」)。\r\n   兩個 profile 的資料庫密碼、JWT 金鑰、解密金鑰都沒有 fallback,少了 `envFile` 會連不上資料庫、登入拿不到有效 token。\r\n   **不要改 yml 補預設值**:Fortify 要求設定檔不得有明碼金鑰。\r\n6. `envFile` 指向的檔案不存在時 VS Code 不會報錯,只會讓金鑰變成空值;啟動失敗先確認 `.env` 路徑與內容。\r\n7. 存檔。Run and Debug 的下拉選單就會出現「RDSS-SIT資料」「RDSS-UAT資料」兩組。\r\n\r\n> ⚠️ **只放一份。** 若 `C:\\IISI\\.vscode\\launch.json` 與 `C:\\IISI\\backend_new\\.vscode\\launch.json` 同時存在,\r\n> 後者優先生效,兩份內容一旦不同步就會「以為在測 UAT、實際連到 SIT」,而且不會有任何錯誤訊息。\r\n> 建議只保留 `backend_new/.vscode/launch.json`。\r\n\r\n\r\n```jsonc\r\n{\r\n    "configurations": [\r\n        {\r\n            "type": "java",\r\n            "name": "RDSS-SIT資料 (local, rdss)",\r\n            "request": "launch",\r\n            "cwd": "${workspaceFolder}",\r\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\r\n            "projectName": "rdss-backend-api-new",\r\n            "args": "--spring.profiles.active=local --server.port=8081",\r\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\r\n        },\r\n        {\r\n            "type": "java",\r\n            "name": "RDSS-UAT資料 (localuat, rdss_n)",\r\n            "request": "launch",\r\n            "cwd": "${workspaceFolder}",\r\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\r\n            "projectName": "rdss-backend-api-new",\r\n            "args": "--spring.profiles.active=localuat --server.port=8081",\r\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\r\n        }\r\n    ]\r\n}\r\n```\r\n\r\n---\r\n\r\n## 🚀 啟動方式(速查表)\r\n\r\n| 啟動入口 | 跑哪組設定 | 怎麼換環境 |\r\n|---|---|---|\r\n| Spring Boot Dashboard 播放鍵 | **固定第一組** | 只能去 launch.json 調整兩組設定的順序 |\r\n| Run and Debug(`Ctrl+Shift+D`) | **下拉選單選的那組** | 下拉直接選 → 按綠色播放鍵或 `F5` |\r\n| `scripts\\start-local.bat`(備用) | 固定 `local`(SIT 資料) | 不能換;要 UAT 資料請用 Run and Debug |\r\n\r\n- `start-local.bat` 會先載入同資料夾的 `set-secrets-local.bat` 再啟動;不能下中斷點,日常開發仍以 Run and Debug 為主。\r\n\r\n- 綠色播放鍵 = `F5`,同一個動作;下拉選單**只影響下一次按 F5**,不影響 Dashboard 播放鍵。\r\n- **同時只能跑一個**(8081 只有一個):換環境前先停掉正在跑的,停掉方式隨意——Dashboard 停止鍵 / `Shift+F5` / terminal 內 `Ctrl+C` / 直接關掉該 terminal。\r\n- 啟動時若出現 `Port 8081 was already in use`,是前一個程序還沒完全釋放 port,等一兩秒再啟動一次。\r\n- 臨時跑一次另一個環境 → 走 Run and Debug 下拉;接下來一段時間都要測另一個環境 → 改 launch.json 順序讓 Dashboard 播放鍵直接吃它。\r\n- 無論從哪個入口啟動,執行中的 app 都會出現在 Dashboard,可從 Dashboard 停止。\r\n\r\n---\r\n\r\n## 🖥️ 前端(rdss_front)地端啟動\r\n\r\n- 地端開發用 `--mode dev`,API 位址由 `.env.dev` 的 `VITE_API_BASE_URL_V2=http://localhost:8081/` 指向地端後端(所以後端啟動固定帶 `--server.port=8081`)。\r\n- 若存在 `.env.dev.local`,Vite 會以該檔覆蓋 `.env.dev`;請同步確認 `VITE_API_BASE_URL_V2` 也指向 8081。`.env.dev.local` 符合現有 `*.local` Git 忽略規則,適合保留本機覆寫值。\r\n- **Port 衝突**:Vite 預設 5173,若本機還跑著其他專案的 dev server(如 `ai_coding_agent/frontend` 佔住 `127.0.0.1:5173`),瀏覽 `localhost:5173` 會被導到別的專案。此時改用專屬 port 啟動:\r\n\r\n  ```powershell\r\n  npx vite --mode dev --port 5180\r\n  ```\r\n\r\n  之後固定用 `http://localhost:5180` 開 RDSS 前端。`--port` 只是指令參數,**不落任何檔案、不會進版控**。\r\n  (注意:`npm run dev -- --port 5180` 在 Windows 下參數會被 npm 吃掉而失效,請直接用上面的 `npx vite` 寫法。)\r\n- Dev server 連續跑太久(1~2 天)可能因 Node heap 耗盡而崩潰(`JavaScript heap out of memory`)。長時間掛著的話,啟動前先設 `$env:NODE_OPTIONS = \'--max-old-space-size=4096\'` 加大記憶體上限;掛掉時重啟即可,不影響程式碼。\r\n- ⚠️ `.env.dev` 是**被 git 追蹤、僅供 dev／地端測試使用的設定檔**。把 API 位址改成 `localhost:8081` 屬於個人地端暫時修改,**未經團隊確認不得擅自 commit、push 或隨版本上板**;送版前必須以 `git status`／差異內容再次確認排除。若使用被忽略的 `.env.dev.local` 覆寫,仍要避免留下與實際測試目標不符的舊值。\r\n\r\n---\r\n\r\n## 🚧 Spring Boot Dashboard 的限制(踩雷紀錄)\r\n\r\nVS Code 的 Spring Boot Dashboard extension(vscjava.vscode-spring-boot-dashboard)有以下限制,設定時不要踩:\r\n\r\n1. **一個專案只會顯示一個節點**,無法像 Eclipse STS 版一樣在專案下列出多組啟動設定讓你選。\r\n2. 播放鍵啟動時,只會取 launch.json 中**第一個** `mainClass` + `projectName` 相符的設定,後面的永遠不會被用到。\r\n3. Dashboard 是把設定物件直接丟給 debugger,**不會解析 `${input:xxx}` 輸入變數**——在 `args` 裡用 `${input:}` 做選單,從 Dashboard 啟動時不會跳出選擇視窗,profile 會變成未解析的字面值,等於沒載入任何環境設定(DB 連線不明)。請勿使用這種寫法。\r\n4. 若相符的設定 `args` 為空(或找不到相符設定),app 會以 `application.yml` 的預設 profile(`local`)啟動,**連到外網開發機 104.199.162.243**,而不是 SIT/UAT。發現連錯 DB 時,先用 `netstat -ano` 對照 app 的 PID 確認實際連線的 DB 主機。\r\n\r\n---\r\n\r\n## ⛔ 禁止事項\r\n\r\n- 地端啟動一律禁用 `prod` / `rdssuat` 等正式、內網主機 profile。\r\n- 不要為了切環境去改 `application-{profile}.yml` 的 datasource 內容;切環境只透過 launch.json 換 profile。\r\n- 不要把金鑰寫回 `application-{profile}.yml`,也不要 commit `set-secrets-*.bat`、`.env`;金鑰一律向技術負責人索取。\r\n',rx=`# 15. Git 上板流程\r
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
後端至少執行：\r
\r
\`\`\`powershell\r
.\\mvnw.cmd compile -DskipTests\r
\`\`\`\r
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
`,tx=`# 16. 錯誤代碼與例外日誌\r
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
`,nx=`# 18. Jira 問題單建單與狀態流程\r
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
| \`PMO驗測\` | PMO 提出的 | 交回 PM（Feeble Liu），PM 丟回 PMO 自己測 |\r
| \`自行驗測\` | 不是 PMO 提的，我們自己發現的（資服司驗測現場、內部自測、開發時發現） | 該模組測試負責人複測 |\r
\r
- 建單時一定選一個，沒選就看不出修完該轉給誰。\r
- **種類只看標籤，不看建立人**：PMO 的單是小助理用 Feeble Liu 帳號建的，但 PM 偶爾也會自己建資服司的單。\r
\r
---\r
\r
## 🔁 狀態流程\r
\r
| 步驟 | 誰 | 情況 | 押狀態 | 受託人轉給 |\r
|---|---|---|---|---|\r
| 建單 | 建單人 | 確認是問題 | 待處理 | 該模組 PG |\r
| 建單 | 建單人 | 一看就是新需求或暫時不修 | 待確認 | Feeble Liu |\r
| 處理 | PG | 修完，\`自行驗測\` 的單 | 已修正 | 該模組測試負責人 |\r
| 處理 | PG | 修完，\`PMO驗測\` 的單 | 已修正 | Feeble Liu |\r
| 處理 | PG | 修不了或判定是新需求 | 待確認 | Feeble Liu |\r
| 複測 | 測試負責人 | 複測通過 | 完成 | Feeble Liu |\r
| 複測 | 測試負責人 | 複測沒過 | 退回修改 | 該模組 PG，留言寫哪裡沒過 |\r
\r
- 「處理中」在統計上 = Jira 的 進行中 ＋ 退回修改。\r
- 不會有「PG 修完丟給測試人員、測試人員再押待確認」：新需求／修不了在 PG 那一步就押待確認轉 Feeble。\r
- 複測結果寫留言，不要改描述。\r
\r
---\r
\r
## 👤 每個角色身上只會有這些狀態\r
\r
| 角色 | 身上該有的狀態 | 出現就是漏押／漏轉 |\r
|---|---|---|\r
| PG（模組開發負責人） | 待處理、處理中（進行中／退回修改） | 已修正（修完沒轉人）、待確認、完成 |\r
| 測試負責人 | 已修正（限 \`自行驗測\`，等複測） | 待處理（PG 修完沒押已修正）、待確認、完成（複測完沒轉回 Feeble） |\r
| Feeble Liu（PM） | 待確認、完成、已修正（限 \`PMO驗測\`） | 待處理、處理中（該押待確認沒押） |\r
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
| 受託人 | 必填 | 待處理 → 該模組 PG；待確認 → Feeble Liu。不可空白 |\r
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
| (新需求) | 不管是測試人員還是 PG 發現的，只要判定是新需求，最前面一定加「(新需求)」四個字（半形括號）。同時狀態押待確認、受託人 Feeble Liu。不是新需求就沒有這段 |\r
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
| 待處理／處理中 | Feeble Liu | 新需求／暫不修該押待確認沒押 |\r
| 待處理／處理中 | 本模組測試負責人 | PG 修完沒押已修正 |\r
| 待處理／處理中 | 不是本模組 PG | 受託人派錯人 |\r
| 待處理／處理中 | 本模組 PG 但沒標籤 | 沒選標籤 |\r
| 已修正 | 沒標籤 | 看不出該轉測試負責人還是 Feeble |\r
| 已修正 | \`PMO驗測\` 但不是 Feeble | PMO 單已修正該轉回 Feeble |\r
| 已修正 | \`自行驗測\` 但不是本模組測試負責人 | 修完忘了轉測試負責人 |\r
| 待確認 | 不是 Feeble | 待確認該掛 Feeble |\r
| 完成 | 不是 Feeble | 複測完沒轉回 Feeble |\r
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
3. 受託人跟狀態對得上：待處理 → 該模組 PG；待確認 → Feeble Liu。不能空白。\r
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
`,ox='# 19. 異動紀錄功能代碼\r\n\r\n使用者做了新增、修改、啟用、停用這類操作時，後端會寫一筆異動紀錄（`RDSYS_USER_OP_LOG`）。紀錄上的「功能代碼」「功能名稱」是 PG 寫在程式裡的字，寫法不一致，「系統管理 > 帳號管理 > 異動紀錄查詢」的下拉就會多出一堆列，客戶照舊系統的代碼也查不到紀錄。\r\n\r\n---\r\n\r\n## 📋 適用範圍\r\n\r\n| 對象 | 要做什麼 |\r\n|---|---|\r\n| 後端 | 任何寫入 `RDSYS_USER_OP_LOG` 的程式（`LogService.createLog`、`LogUtils.log`、直接組 `RdsysUserOpLog`）都照本章填欄位 |\r\n| 前端 | 不產生、不寫死功能代碼；異動紀錄查詢的下拉內容由後端從紀錄表取出 |\r\n\r\n異動紀錄查詢的「功能代碼」下拉 = 紀錄表裡出現過的「功能代碼＋功能名稱」去重複。程式多寫出一種組合，下拉就多一列。\r\n\r\n---\r\n\r\n## 🔢 四條規則\r\n\r\n### 1. 功能代碼用查到的，不拿手邊的頁面代號來填\r\n\r\n| | 寫法 | 例 |\r\n|---|---|---|\r\n| ✓ | 依規則 2 查到的功能代碼 | `ADM_0106`、`PTM_0309`、`RFM_0501`（舊系統有記）；`ADM_210B01`（舊系統沒有，權限表的代碼就是這個） |\r\n| ❌ | 直接拿 controller 的頁面代號／API 代號來填 | `ADM011B01`、`PTM032B01`、`QSP_042B07` |\r\n| ❌ | 兩種混寫 | `RFM032B01(RFM_0501)` |\r\n\r\n判斷對錯看的是「規則 2 查不查得到」，不是長相。頁面代號是新系統 controller 的 URI 前綴，只用在 API 路徑；舊系統留下來的功能代碼多半是 `模組_四碼數字`，新系統才有的功能在權限表的代碼則有 `ADM_210B01`、`PNR_023B01` 這種格式，查到什麼就用什麼。\r\n\r\n### 2. 代碼與名稱的來源\r\n\r\n依序判斷，逐條成立才往下：\r\n\r\n1. 舊系統有記這個功能 → 代碼、名稱、操作行為照舊系統 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\` 的 `FType*.java`（代碼與名稱）與 `LogType*.java`（操作行為）。\r\n2. 舊系統沒記這個功能 → 代碼與名稱照權限表 `RDSYS_PERMISSION` 的 `FUNC_CODE`／`NAME_TEXT`。\r\n3. 兩邊都沒有 → 不自己編，提出來討論後補進本章。\r\n\r\n去哪裡查：\r\n\r\n| 來源 | 查法 |\r\n|---|---|\r\n| 舊系統 | 開 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\FType<模組>.java`，用功能名稱找；操作行為看同目錄 `LogType<模組>.java` |\r\n| 權限表 | 本站沒有列出權限表的內容（563 筆，會異動），直接查資料庫。欄位說明見第 11 章 |\r\n\r\n```sql\r\n-- 用功能名稱或舊系統路徑找權限表的功能代碼（板橋 SIT）\r\nSELECT FUNC_CODE, NAME_TEXT, ACTION_PATH\r\n  FROM dbo.RDSYS_PERMISSION\r\n WHERE NAME_TEXT LIKE N\'%公文簽辦%\';\r\n```\r\n\r\n異動紀錄的代碼與權限表的代碼是兩套來源，舊系統時代就不完全一致（例：釋出案件管理在異動紀錄是 `PTM_0309`，在權限表是 `PTM_0310`）。舊系統有記的功能一律照舊系統的紀錄寫法，新紀錄才會和歷史紀錄排在同一個代碼底下。\r\n\r\n### 3. 功能名稱只寫功能名稱，動作寫在操作行為\r\n\r\n| 欄位 | ❌ | ✓ |\r\n|---|---|---|\r\n| 功能名稱 `FUNC_NAME` | `憑證啟用`、`憑證停用` | `工商憑證及自然人憑證設定` |\r\n| 操作行為 `ACTION_TYPE` | `工商憑證及自然人憑證設定` | `工商憑證及自然人憑證設定-啟用`、`工商憑證及自然人憑證設定-停用` |\r\n\r\n新增、更新、刪除、啟用、停用、列印這類動作一律放 `ACTION_TYPE`。\r\n\r\n### 4. 同一個功能代碼只配一個功能名稱\r\n\r\n同一個代碼寫了兩種名稱，下拉就出現兩列。同一支程式的多個寫入點用同一組常數，不要各處各打一次字串。\r\n\r\n---\r\n\r\n## 📝 各欄位填什麼\r\n\r\n| 欄位 | 內容 | 例 | 常見錯誤 |\r\n|---|---|---|---|\r\n| `FUNC_CODE` | 功能代碼 | `ADM_0203` | 寫成頁面代號 |\r\n| `FUNC_NAME` | 功能名稱 | `系統帳號管理` | 塞進動作 |\r\n| `ACTION_TYPE` | 做了什麼動作 | `帳號停用設定` | 寫成 `UPDATE` 或按鈕文字 |\r\n| `ACTION_DETAIL` | 細節（改前改後、原因） | `KAN-xxxx 測試停用` | — |\r\n| `MAIN_TABLE` | 被異動的資料表 | `ACCOUNT` | — |\r\n| `MAIN_KEYSTRING` | 被異動那筆資料的主鍵值 | `94T129` | 寫成整句說明，之後用主鍵查不到 |\r\n| `USER_ACC` | **登入的操作者** | `NCA001` | 寫成被異動的帳號 |\r\n| `REMOTE_IP` | 操作者 IP | — | — |\r\n\r\n`USER_ACC` 一律取登入者（controller 的 `authentication.getName()` 往下傳），不要用被異動的帳號代替。\r\n\r\n---\r\n\r\n## ☕ 後端寫法\r\n\r\n```java\r\n// ✓ 代碼、名稱用常數；動作寫在 actionType；操作者傳登入者\r\nprivate static final String FUNC_CODE_MANAGE = "ADM_0203";\r\nprivate static final String FUNC_NAME_ACCOUNT_MANAGE = "系統帳號管理";\r\n\r\nlogService.createLog(disableReason,            // actionDetail\r\n        "帳號停用設定",                         // actionType\r\n        FUNC_CODE_MANAGE, FUNC_NAME_ACCOUNT_MANAGE,\r\n        account,                               // mainKeystring：被停用的帳號\r\n        "ACCOUNT",                             // mainTable\r\n        ip, operator);                         // operator：登入者\r\n```\r\n\r\n```java\r\n// ❌ 頁面代號、動作塞進名稱、操作者寫成被異動的帳號\r\nlogService.createLog(disableReason, "停用-確認送出",\r\n        "ADM022B02", "使用者帳號管理",\r\n        account, "ACCOUNT", ip, account);\r\n```\r\n\r\n用列舉的模組（`FTypeXXX`／`LogTypeXXX` 搭配 `LogUtils.log`）同樣適用：`FTypeXXX` 的代碼與名稱照規則 2，`LogTypeXXX` 的第三個參數就是操作行為。\r\n\r\n---\r\n\r\n## ✅ 檢查清單\r\n\r\n- [ ] `FUNC_CODE` 是照規則 2 查到的，不是順手填的頁面代號\r\n- [ ] 代碼與名稱查過舊系統 `FType*`／`LogType*`；舊系統沒有才用權限表\r\n- [ ] 動作寫在 `ACTION_TYPE`，`FUNC_NAME` 沒有「新增／啟用／停用」字樣\r\n- [ ] 同一個代碼在整個專案只有一種名稱\r\n- [ ] `USER_ACC` 是登入者；`MAIN_KEYSTRING` 是主鍵值\r\n- [ ] 做完到異動紀錄查詢操作一次：下拉沒有多出新的一列，選對應代碼查得到剛才那筆\r\n\r\n檢查有沒有寫出權限表查不到的代碼（板橋 SIT）：\r\n\r\n```sql\r\nSELECT L.FUNC_CODE, L.FUNC_NAME, COUNT(*) AS N, MAX(L.ACTION_TIME) AS LAST_TIME\r\n  FROM dbo.RDSYS_USER_OP_LOG L\r\n WHERE NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE = L.FUNC_CODE)\r\n GROUP BY L.FUNC_CODE, L.FUNC_NAME\r\n ORDER BY L.FUNC_CODE;\r\n```\r\n\r\n2026-11-27 的結果是 8 列，都是舊系統自己的代碼：`PTM_0603`、`PTM_0605`、`PTM_0607`、`PTM_0608`、`PTM_0610`、`PTM_0905`、`QSP_0107`、`QSP_0109`。多出別的列時回規則 2 核對：舊系統 `FType*` 查得到就沒問題，查不到就是寫錯了。\r\n\r\n---\r\n\r\n## 📌 現況（2026-11-27）\r\n\r\n- 2026-11-26 已把系統管理、役男管理、基金、甄選、成效、管考、員額共 20 支程式的寫法改回本章規則（KAN-1241、KAN-1762、KAN-2222），後端 main `c881057a3`。\r\n- 板橋 SIT 既有的錯誤代碼紀錄已換掉，下拉由 90 列變 71 列；其他環境重倒板橋 SIT 資料後會帶到（紀錄表不在不覆蓋表清單）。\r\n- 下拉仍有三個代碼各兩列（`AEP_0302`、`PTM_0302`、`PTM_0304`），是舊系統歷史紀錄本身就有兩個名稱，不處理。\r\n',ix=`// ─────────────────────────────────────────────────────────────\r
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
`,ax=[{name:"01-API協作規則.md",content:$S},{name:"02-參數一致性.md",content:jS},{name:"03-日期與時間格式.md",content:US},{name:"04-分頁資料格式.md",content:WS},{name:"05-API呼叫方式與後端輸入驗證.md",content:VS},{name:"06-文字欄位長度.md",content:GS},{name:"07-上傳格式.md",content:qS},{name:"08-下載格式.md",content:YS},{name:"09-下拉選單API.md",content:KS},{name:"10-GraphAPI寄信.md",content:JS},{name:"11-頁面權限.md",content:QS},{name:"12-Fortify掃描規則.md",content:ZS},{name:"13-權限模型與最大管理員規範.md",content:XS},{name:"14-地端啟動與環境DB切換.md",content:ex},{name:"15-Git上板流程.md",content:rx},{name:"16-錯誤代碼與例外日誌.md",content:tx},{name:"18-Jira問題單.md",content:nx},{name:"19-異動紀錄功能代碼.md",content:ox}],sx=[{name:"launch.json",content:ix}];async function lx(){const e=new NS,r=e.folder("RDSS專案-前後端協作規範");for(const o of ax)r.file(o.name,o.content);const t=r.folder("assets");for(const o of sx)t.file(o.name,o.content);const n=await e.generateAsync({type:"blob"});zS.saveAs(n,"RDSS專案-前後端協作規範.zip")}const cx={style:{display:"flex","flex-direction":"column","align-items":"center","justify-content":"center",padding:"52px 16px"}},ux={style:{width:"100%","max-width":"360px"}},dx=["disabled"],fx={key:0,style:{color:"var(--c-text-red-500)","font-size":"0.875rem",margin:"2px 0 0","text-align":"center"}},px={__name:"PasswordGate",emits:["unlock"],setup(e,{emit:r}){const t=r,n=["18da6d36","a2e5a360","5f78996e","04fa4c89","51482ca8","83a7c8be","7bbfe3d6","686f2f96"],o=De(""),i=De(!1),a=De(!1),s=De(null);Kt(()=>{var u;(u=s.value)==null||u.focus()});const l=async u=>{const d=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(u));return Array.from(new Uint8Array(d)).map(m=>m.toString(16).padStart(2,"0")).join("")},c=async()=>{if(!(!o.value.trim()||a.value)){a.value=!0;try{const u=await l(o.value);u===n.join("")?t("unlock",u.slice(0,16)):i.value=!0}finally{a.value=!1}}};return(u,d)=>(Ke(),Sr("div",cx,[be("div",ux,[d[2]||(d[2]=Vf('<div style="text-align:center;margin-bottom:24px;"><div style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;background:var(--c-bg-slate-100);border-radius:50%;margin-bottom:12px;"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div><h3 style="font-size:1.15rem;font-weight:700;color:var(--c-text-slate-700);margin:0 0 6px;">此章節受保護</h3><p style="color:var(--c-text-slate-500);font-size:0.9rem;margin:0;">請輸入密碼以檢視內容</p></div>',1)),be("form",{onSubmit:Ei(c,["prevent"]),style:{display:"flex","flex-direction":"column",gap:"10px"}},[Dl(be("input",{ref_key:"inputRef",ref:s,"onUpdate:modelValue":d[0]||(d[0]=m=>o.value=m),type:"password",placeholder:"請輸入密碼",autocomplete:"new-password",style:yn({padding:"10px 14px",border:i.value?"1.5px solid var(--c-border-red-500)":"1.5px solid var(--c-border-slate-200)",borderRadius:"8px",fontSize:"0.95rem",outline:"none",width:"100%",boxSizing:"border-box",transition:"border-color 0.15s"}),onInput:d[1]||(d[1]=m=>i.value=!1)},null,36),[[Dp,o.value]]),be("button",{type:"submit",disabled:a.value||!o.value.trim(),style:yn([{padding:"10px",background:"var(--c-bg-indigo-600)",color:"var(--c-text-white)",border:"none","border-radius":"8px","font-size":"0.95rem","font-weight":"600",cursor:"pointer",transition:"background 0.2s",opacity:"1"},{opacity:a.value||!o.value.trim()?"0.55":"1",cursor:a.value||!o.value.trim()?"not-allowed":"pointer"}])},Mt(a.value?"驗證中…":"解鎖"),13,dx),i.value?(Ke(),Sr("p",fx," 密碼錯誤，請重試 ")):yi("",!0)],32)])]))}},hx=(e,r)=>{const t=e.__vccOpts||e;for(const[n,o]of r)t[n]=o;return t},mx={class:"flex flex-col h-screen min-w-0 overflow-hidden"},gx={class:"hero shrink-0 z-20 bg-gradient-to-b from-indigo-50 to-slate-50 border-b border-gray-200 px-3 py-2 sm:px-4 sm:py-3 md:px-6 lg:px-8"},vx={class:"flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3"},bx={class:"flex items-center gap-3 shrink-0"},Cx=["title","aria-label"],Sx={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},xx={key:1,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},_x=["disabled"],yx={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Px={key:1,class:"w-4 h-4 animate-spin",fill:"none",viewBox:"0 0 24 24"},Ax={class:"flex-1 min-h-0 flex flex-col lg:flex-row gap-4 sm:gap-6 w-full px-3 pt-4 sm:px-4 sm:pt-6 md:px-6 md:pt-8 lg:px-8"},wx={class:"hidden lg:block lg:shrink-0 lg:w-64 lg:h-full lg:overflow-y-auto lg:pb-8"},Ex={class:"bg-white rounded-xl p-5 shadow-lg"},Tx={class:"space-y-1"},Ix=["href","onClick"],Rx={class:"p-4 space-y-2"},Ox=["href","onClick"],Dx={class:"flex items-center justify-between w-full"},Mx={class:"text-lg md:text-xl lg:text-2xl font-bold"},kx={key:0,style:{"font-size":"1rem","margin-right":"8px",opacity:"0.55"},title:"需要密碼"},fi="_p",Lx={__name:"Home",setup(e){var y;const r=De(!1),t=De(!1);function n(A){t.value=!0,localStorage.setItem(fi,A)}const o=()=>localStorage.removeItem(fi),i=async()=>{r.value=!0;try{await lx()}finally{r.value=!1}},a=[{id:"section-1",title:"1. API 協作規則",component:Be(()=>He(()=>import("./ApiFormat-DoGb6l-H.js"),[]))},{id:"section-2",title:"2. 參數一致性",component:Be(()=>He(()=>import("./ResponseStructure-B1C_xePg.js"),[]))},{id:"section-3",title:"3. 日期與時間格式",component:Be(()=>He(()=>import("./DateTimeFormat-LBObOOsv.js"),[]))},{id:"section-4",title:"4. 分頁資料格式",component:Be(()=>He(()=>import("./PaginationFormat-ZdE5FPkE.js"),[]))},{id:"section-5",title:"5. API 呼叫方式",component:Be(()=>He(()=>import("./ApiCallMethod-D79rBeEa.js"),[]))},{id:"section-6",title:"6. 文字欄位長度",component:Be(()=>He(()=>import("./TextFieldLength-BubPSWtk.js"),[]))},{id:"section-7",title:"7. 上傳格式",component:Be(()=>He(()=>import("./UploadFormat-BtnV4BdK.js"),[]))},{id:"section-8",title:"8. 下載格式",component:Be(()=>He(()=>import("./DownloadFormat-dT3sWRlj.js"),[]))},{id:"section-9",title:"9. 下拉選單 API (待討論)",component:Be(()=>He(()=>import("./DropdownApi-B2U3XNzM.js"),[]))},{id:"section-10",title:"10. Graph API 寄信",component:Be(()=>He(()=>import("./GraphMailSpec-Dqbylt22.js"),[]))},{id:"section-11",title:"11. 頁面權限",component:Be(()=>He(()=>import("./PagePermission-C24JKuJm.js"),[]))},{id:"section-12",title:"12. Fortify 掃描規則",component:Be(()=>He(()=>import("./FortifyRules-gteTRNrV.js"),[]))},{id:"section-13",title:"13. 權限模型與最大管理員規範",component:Be(()=>He(()=>import("./PermissionModel-CACg6tta.js"),[]))},{id:"section-14",title:"14. 地端啟動與環境 DB 切換",component:Be(()=>He(()=>import("./LocalEnvironment-BQGP0qyT.js"),[]))},{id:"section-15",title:"15. Git 上板流程",component:Be(()=>He(()=>import("./GitWorkflow-CVrnLLkg.js"),[]))},{id:"section-16",title:"16. 錯誤代碼與例外日誌",component:Be(()=>He(()=>import("./ErrorCodeLogging-DVQiGNa3.js"),[]))},{id:"section-17",title:"17. SIT 資料匯入不覆蓋表",component:Be(()=>He(()=>import("./NoOverwriteTables-C5wrCmtb.js"),[])),protected:!0},{id:"section-18",title:"18. Jira 問題單建單與狀態流程",component:Be(()=>He(()=>import("./JiraTicketRules-BNa25tTQ.js"),[]))},{id:"section-19",title:"19. 異動紀錄功能代碼",component:Be(()=>He(()=>import("./AuditLogFuncCode-CiTq3wKC.js"),[]))},{id:"appendix",title:"20. 測試環境",component:Be(()=>He(()=>import("./TestEnvironment-Ck_cyW-V.js"),[])),protected:!0},{id:"section-last",title:"21. 測試帳號",component:Be(()=>He(()=>import("./TestAccounts-UHGhTnBW.js"),__vite__mapDeps([0,1]))),protected:!0}],s=De(((y=a[0])==null?void 0:y.id)||""),l=De(!1),c=De(null);let u,d=null,m=null;const p=()=>{const A=c.value;A&&(A.classList.add("is-scrolling"),clearTimeout(m),m=setTimeout(()=>A.classList.remove("is-scrolling"),800))},g=De([]),h=()=>{l.value=!l.value},b=A=>{s.value=A;const w=document.getElementById(A),M=c.value;if(w&&M){if(A==="section-1"){M.scrollTo({top:0,behavior:"smooth"});return}const D=w.getBoundingClientRect().top-M.getBoundingClientRect().top+M.scrollTop-8;M.scrollTo({top:D,behavior:"smooth"})}},v=A=>{b(A),h()},S=()=>{const A=c.value;if(!A)return;const w=A.getBoundingClientRect().top,M=40,N=a.map(D=>document.getElementById(D.id)).filter(Boolean);if(!N.length)return;let $=N[0];for(const D of N)if(D.getBoundingClientRect().top-w-M<=0)$=D;else break;s.value=$.id};return Kt(()=>{var M;u=()=>{p(),!d&&(d=requestAnimationFrame(()=>{S(),d=null}))},(M=c.value)==null||M.addEventListener("scroll",u,{passive:!0}),window.addEventListener("resize",u,{passive:!0}),S();const A=new URLSearchParams(window.location.search).get("expand");if(A){const N=A==="all"?a.map($=>$.id):A.split(",").filter($=>a.some(D=>D.id===$));g.value=N,N.length&&Xi(()=>b(N[0]))}const w=localStorage.getItem(fi);w&&/^[0-9a-f]{16}$/.test(w)&&(t.value=!0),window.addEventListener("beforeunload",o)}),ia(()=>{var A;u&&((A=c.value)==null||A.removeEventListener("scroll",u),window.removeEventListener("resize",u)),d&&(cancelAnimationFrame(d),d=null),clearTimeout(m),window.removeEventListener("beforeunload",o)}),(A,w)=>(Ke(),Sr("div",mx,[be("header",gx,[w[9]||(w[9]=be("nav",{class:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 mb-2 sm:mb-3"},[be("div",{class:"font-bold text-sm sm:text-base lg:text-lg tracking-wide break-words max-w-full"},"RDSS Development Guide")],-1)),be("div",vx,[w[8]||(w[8]=be("h2",{class:"text-base sm:text-lg md:text-xl lg:text-2xl font-bold break-words max-w-full"},"RDSS專案-前後端協作規範",-1)),be("div",bx,[be("button",{type:"button",onClick:w[0]||(w[0]=(...M)=>Qe(ks)&&Qe(ks)(...M)),title:Qe(jr)?"切換為白天模式":"切換為夜晚模式","aria-label":Qe(jr)?"切換為白天模式":"切換為夜晚模式",class:"inline-flex items-center justify-center w-8 h-8 p-0 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-slate-100 transition-colors"},[Qe(jr)?(Ke(),Sr("svg",Sx,[...w[3]||(w[3]=[be("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"},null,-1)])])):(Ke(),Sr("svg",xx,[...w[4]||(w[4]=[be("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"},null,-1)])]))],8,Cx),be("button",{onClick:i,disabled:r.value,class:"inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"},[r.value?(Ke(),Sr("svg",Px,[...w[6]||(w[6]=[be("circle",{class:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor","stroke-width":"4"},null,-1),be("path",{class:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"},null,-1)])])):(Ke(),Sr("svg",yx,[...w[5]||(w[5]=[be("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"},null,-1)])])),go(" "+Mt(r.value?"打包中...":"下載規範MD檔"),1)],8,_x),w[7]||(w[7]=be("span",{class:"text-xs sm:text-sm text-gray-500"},"最後編輯日期：2026-12-01",-1))])])]),be("div",Ax,[be("aside",wx,[be("nav",Ex,[w[10]||(w[10]=be("div",{class:"text-xl font-bold mb-4 text-slate-600"},"目錄",-1)),be("ul",Tx,[(Ke(),Sr(Ve,null,Ko(a,M=>be("li",{key:M.id},[be("a",{href:`#${M.id}`,class:Pn(["block px-3 py-2.5 text-gray-600 no-underline rounded-lg transition-all duration-200 text-sm hover:bg-slate-100 hover:text-slate-700 hover:translate-x-1",{"bg-slate-100 text-slate-700 translate-x-1":s.value===M.id}]),onClick:Ei(N=>b(M.id),["prevent"])},Mt(M.title),11,Ix)])),64))])])]),be("div",{class:"lg:hidden fixed bottom-6 right-6 z-40"},[be("button",{onClick:h,class:"bg-indigo-600 text-white p-4 rounded-full shadow-xl hover:bg-indigo-700 transition-colors"},[...w[11]||(w[11]=[be("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[be("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M4 6h16M4 12h16M4 18h16"})],-1)])])]),l.value?(Ke(),Sr("div",{key:0,class:"lg:hidden fixed inset-0 w-screen bg-black bg-opacity-50 z-50",style:{height:"100vh"},onClick:h},[be("div",{class:"absolute right-0 top-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto",style:{height:"100vh"},onClick:w[1]||(w[1]=Ei(()=>{},["stop"]))},[be("div",{class:"sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between"},[w[13]||(w[13]=be("div",{class:"text-xl font-bold text-slate-700"},"目錄",-1)),be("button",{onClick:h,class:"p-2 hover:bg-gray-100 rounded-lg transition-colors"},[...w[12]||(w[12]=[be("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[be("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M6 18L18 6M6 6l12 12"})],-1)])])]),be("ul",Rx,[(Ke(),Sr(Ve,null,Ko(a,M=>be("li",{key:M.id},[be("a",{href:`#${M.id}`,class:Pn(["block px-4 py-3 text-gray-600 no-underline rounded-lg transition-all duration-200 hover:bg-slate-100 hover:text-slate-700",{"bg-indigo-100 text-indigo-700 font-medium":s.value===M.id}]),onClick:N=>v(M.id)},Mt(M.title),11,Ox)])),64))])])])):yi("",!0),be("main",{id:"sections",ref_key:"mainRef",ref:c,class:"flex-1 min-w-0 min-h-0 w-full max-w-full overflow-y-auto overflow-x-hidden"},[ke(Qe(J1),{"expanded-names":g.value,"onUpdate:expandedNames":w[2]||(w[2]=M=>g.value=M),"display-directive":"if","arrow-placement":"right"},{default:Nt(()=>[(Ke(),Sr(Ve,null,Ko(a,M=>ke(Qe(X1),{key:M.id,name:M.id,id:M.id},{header:Nt(()=>[be("div",Dx,[be("span",Mx,Mt(M.title),1),M.protected&&!t.value?(Ke(),Sr("span",kx,"🔒")):yi("",!0)])]),default:Nt(()=>[M.protected&&!t.value?(Ke(),jt(px,{key:0,onUnlock:n})):(Ke(),jt(mf(M.component),{key:1}))]),_:2},1032,["name","id"])),64))]),_:1},8,["expanded-names"]),w[14]||(w[14]=be("footer",{class:"mt-8 py-8 md:py-10 px-4 text-center text-gray-500 border-t border-gray-200"},[be("p",{class:"text-sm md:text-base"},"© 2026 RDSS Development Guide")],-1))],512)])]))}},Fx=hx(Lx,[["__scopeId","data-v-beb873ce"]]),Nx=[{path:"/",name:"Home",component:Fx}],Bx=OS({history:cS("/RdssDevelopeGuide/"),routes:Nx}),nd=Np(AC);nd.use(Bx);nd.mount("#app");export{$n as $,xh as A,Fn as B,er as C,Fo as D,xt as E,Ve as F,Xi as G,yh as H,Hx as I,Gf as J,Lc as K,Th as L,fa as M,X1 as N,Qt as O,fg as P,Wc as Q,ha as R,dg as S,rf as T,xo as U,jh as V,Xt as W,$g as X,Qh as Y,Qc as Z,hx as _,Vf as a,Gt as a0,Bo as a1,Os as a2,qc as a3,en as a4,Kc as a5,Zt as a6,wt as a7,Uc as a8,jc as a9,Rc as aA,Wx as aB,X0 as aC,l1 as aD,ms as aE,$x as aF,u1 as aG,Vx as aH,up as aI,st as aJ,Mo as aK,_h as aL,fn as aM,Kr as aN,d1 as aO,le as aP,J0 as aQ,p1 as aR,ue as aS,du as aT,Gx as aU,qx as aV,Rv as aW,Fc as aX,Ei as aY,yi as aZ,Di as aa,$c as ab,M0 as ac,Uh as ad,ct as ae,Wn as af,Xe as ag,we as ah,Me as ai,Ni as aj,uu as ak,Ux as al,ga as am,va as an,jn as ao,Je as ap,No as aq,ma as ar,Un as as,mu as at,ra as au,Nc as av,bc as aw,vu as ax,Qr as ay,Rh as az,ke as b,Sr as c,be as d,go as e,J1 as f,Kt as g,ia as h,Ce as i,jx as j,qe as k,Ri as l,De as m,af as n,Ke as o,sf as p,Ye as q,Ko as r,at as s,Mt as t,Qe as u,ua as v,Nt as w,Dl as x,nh as y,te as z};
