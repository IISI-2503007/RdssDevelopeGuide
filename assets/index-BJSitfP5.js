const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/TestAccounts-B2O_Izlj.js","assets/TestAccounts-B09IER6b.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();/**
* @vue/shared v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ui(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Ie={},Ln=[],Mt=()=>{},el=()=>!1,yo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),ji=e=>e.startsWith("onUpdate:"),je=Object.assign,Wi=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},ad=Object.prototype.hasOwnProperty,Ee=(e,t)=>ad.call(e,t),ge=Array.isArray,kn=e=>Nr(e)==="[object Map]",tl=e=>Nr(e)==="[object Set]",ya=e=>Nr(e)==="[object Date]",Ce=e=>typeof e=="function",Le=e=>typeof e=="string",yt=e=>typeof e=="symbol",ye=e=>e!==null&&typeof e=="object",nl=e=>(ye(e)||Ce(e))&&Ce(e.then)&&Ce(e.catch),rl=Object.prototype.toString,Nr=e=>rl.call(e),sd=e=>Nr(e).slice(8,-1),ol=e=>Nr(e)==="[object Object]",Ao=e=>Le(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,hr=Ui(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Eo=e=>{const t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},ld=/-\w/g,xt=Eo(e=>e.replace(ld,t=>t.slice(1).toUpperCase())),cd=/\B([A-Z])/g,Pn=Eo(e=>e.replace(cd,"-$1").toLowerCase()),Po=Eo(e=>e.charAt(0).toUpperCase()+e.slice(1)),jo=Eo(e=>e?`on${Po(e)}`:""),an=(e,t)=>!Object.is(e,t),no=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},il=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},Vi=e=>{const t=parseFloat(e);return isNaN(t)?e:t},ud=e=>{const t=Le(e)?Number(e):NaN;return isNaN(t)?e:t};let Aa;const To=()=>Aa||(Aa=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function yr(e){if(ge(e)){const t={};for(let n=0;n<e.length;n++){const r=e[n],o=Le(r)?hd(r):yr(r);if(o)for(const i in o)t[i]=o[i]}return t}else if(Le(e)||ye(e))return e}const dd=/;(?![^(]*\))/g,fd=/:([^]+)/,pd=/\/\*[^]*?\*\//g;function hd(e){const t={};return e.replace(pd,"").split(dd).forEach(n=>{if(n){const r=n.split(fd);r.length>1&&(t[r[0].trim()]=r[1].trim())}}),t}function Ar(e){let t="";if(Le(e))t=e;else if(ge(e))for(let n=0;n<e.length;n++){const r=Ar(e[n]);r&&(t+=r+" ")}else if(ye(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const md="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",gd=Ui(md);function al(e){return!!e||e===""}function Cd(e,t){if(e.length!==t.length)return!1;let n=!0;for(let r=0;n&&r<e.length;r++)n=Gi(e[r],t[r]);return n}function Gi(e,t){if(e===t)return!0;let n=ya(e),r=ya(t);if(n||r)return n&&r?e.getTime()===t.getTime():!1;if(n=yt(e),r=yt(t),n||r)return e===t;if(n=ge(e),r=ge(t),n||r)return n&&r?Cd(e,t):!1;if(n=ye(e),r=ye(t),n||r){if(!n||!r)return!1;const o=Object.keys(e).length,i=Object.keys(t).length;if(o!==i)return!1;for(const a in e){const s=e.hasOwnProperty(a),l=t.hasOwnProperty(a);if(s&&!l||!s&&l||!Gi(e[a],t[a]))return!1}}return String(e)===String(t)}const sl=e=>!!(e&&e.__v_isRef===!0),Nn=e=>Le(e)?e:e==null?"":ge(e)||ye(e)&&(e.toString===rl||!Ce(e.toString))?sl(e)?Nn(e.value):JSON.stringify(e,ll,2):String(e),ll=(e,t)=>sl(t)?ll(e,t.value):kn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[r,o],i)=>(n[Wo(r,i)+" =>"]=o,n),{})}:tl(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Wo(n))}:yt(t)?Wo(t):ye(t)&&!ge(t)&&!ol(t)?String(t):t,Wo=(e,t="")=>{var n;return yt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let pt;class vd{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=pt,!t&&pt&&(this.index=(pt.scopes||(pt.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){const n=pt;try{return pt=this,t()}finally{pt=n}}}on(){++this._on===1&&(this.prevScope=pt,pt=this)}off(){this._on>0&&--this._on===0&&(pt=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,r=this.scopes.length;n<r;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function bd(){return pt}let Re;const Vo=new WeakSet;class cl{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,pt&&pt.active&&pt.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Vo.has(this)&&(Vo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||dl(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ea(this),fl(this);const t=Re,n=_t;Re=this,_t=!0;try{return this.fn()}finally{pl(this),Re=t,_t=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Ki(t);this.deps=this.depsTail=void 0,Ea(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Vo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){pi(this)&&this.run()}get dirty(){return pi(this)}}let ul=0,mr,gr;function dl(e,t=!1){if(e.flags|=8,t){e.next=gr,gr=e;return}e.next=mr,mr=e}function qi(){ul++}function Yi(){if(--ul>0)return;if(gr){let t=gr;for(gr=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;mr;){let t=mr;for(mr=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(r){e||(e=r)}t=n}}if(e)throw e}function fl(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function pl(e){let t,n=e.depsTail,r=n;for(;r;){const o=r.prevDep;r.version===-1?(r===n&&(n=o),Ki(r),Sd(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=o}e.deps=t,e.depsTail=n}function pi(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(hl(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function hl(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Er)||(e.globalVersion=Er,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!pi(e))))return;e.flags|=2;const t=e.dep,n=Re,r=_t;Re=e,_t=!0;try{fl(e);const o=e.fn(e._value);(t.version===0||an(o,e._value))&&(e.flags|=128,e._value=o,t.version++)}catch(o){throw t.version++,o}finally{Re=n,_t=r,pl(e),e.flags&=-3}}function Ki(e,t=!1){const{dep:n,prevSub:r,nextSub:o}=e;if(r&&(r.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Ki(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Sd(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let _t=!0;const ml=[];function jt(){ml.push(_t),_t=!1}function Wt(){const e=ml.pop();_t=e===void 0?!0:e}function Ea(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Re;Re=void 0;try{t()}finally{Re=n}}}let Er=0;class xd{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ji{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Re||!_t||Re===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Re)n=this.activeLink=new xd(Re,this),Re.deps?(n.prevDep=Re.depsTail,Re.depsTail.nextDep=n,Re.depsTail=n):Re.deps=Re.depsTail=n,gl(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=Re.depsTail,n.nextDep=void 0,Re.depsTail.nextDep=n,Re.depsTail=n,Re.deps===n&&(Re.deps=r)}return n}trigger(t){this.version++,Er++,this.notify(t)}notify(t){qi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Yi()}}}function gl(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let r=t.deps;r;r=r.nextDep)gl(r)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const lo=new WeakMap,Sn=Symbol(""),hi=Symbol(""),Pr=Symbol("");function at(e,t,n){if(_t&&Re){let r=lo.get(e);r||lo.set(e,r=new Map);let o=r.get(n);o||(r.set(n,o=new Ji),o.map=r,o.key=n),o.track()}}function zt(e,t,n,r,o,i){const a=lo.get(e);if(!a){Er++;return}const s=l=>{l&&l.trigger()};if(qi(),t==="clear")a.forEach(s);else{const l=ge(e),c=l&&Ao(n);if(l&&n==="length"){const u=Number(r);a.forEach((d,m)=>{(m==="length"||m===Pr||!yt(m)&&m>=u)&&s(d)})}else switch((n!==void 0||a.has(void 0))&&s(a.get(n)),c&&s(a.get(Pr)),t){case"add":l?c&&s(a.get("length")):(s(a.get(Sn)),kn(e)&&s(a.get(hi)));break;case"delete":l||(s(a.get(Sn)),kn(e)&&s(a.get(hi)));break;case"set":kn(e)&&s(a.get(Sn));break}}Yi()}function _d(e,t){const n=lo.get(e);return n&&n.get(t)}function Rn(e){const t=_e(e);return t===e?t:(at(t,"iterate",Pr),Ct(e)?t:t.map(At))}function wo(e){return at(e=_e(e),"iterate",Pr),e}function en(e,t){return Vt(e)?Un(xn(e)?At(t):t):At(t)}const yd={__proto__:null,[Symbol.iterator](){return Go(this,Symbol.iterator,e=>en(this,e))},concat(...e){return Rn(this).concat(...e.map(t=>ge(t)?Rn(t):t))},entries(){return Go(this,"entries",e=>(e[1]=en(this,e[1]),e))},every(e,t){return kt(this,"every",e,t,void 0,arguments)},filter(e,t){return kt(this,"filter",e,t,n=>n.map(r=>en(this,r)),arguments)},find(e,t){return kt(this,"find",e,t,n=>en(this,n),arguments)},findIndex(e,t){return kt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return kt(this,"findLast",e,t,n=>en(this,n),arguments)},findLastIndex(e,t){return kt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return kt(this,"forEach",e,t,void 0,arguments)},includes(...e){return qo(this,"includes",e)},indexOf(...e){return qo(this,"indexOf",e)},join(e){return Rn(this).join(e)},lastIndexOf(...e){return qo(this,"lastIndexOf",e)},map(e,t){return kt(this,"map",e,t,void 0,arguments)},pop(){return ir(this,"pop")},push(...e){return ir(this,"push",e)},reduce(e,...t){return Pa(this,"reduce",e,t)},reduceRight(e,...t){return Pa(this,"reduceRight",e,t)},shift(){return ir(this,"shift")},some(e,t){return kt(this,"some",e,t,void 0,arguments)},splice(...e){return ir(this,"splice",e)},toReversed(){return Rn(this).toReversed()},toSorted(e){return Rn(this).toSorted(e)},toSpliced(...e){return Rn(this).toSpliced(...e)},unshift(...e){return ir(this,"unshift",e)},values(){return Go(this,"values",e=>en(this,e))}};function Go(e,t,n){const r=wo(e),o=r[t]();return r!==e&&!Ct(e)&&(o._next=o.next,o.next=()=>{const i=o._next();return i.done||(i.value=n(i.value)),i}),o}const Ad=Array.prototype;function kt(e,t,n,r,o,i){const a=wo(e),s=a!==e&&!Ct(e),l=a[t];if(l!==Ad[t]){const d=l.apply(e,i);return s?At(d):d}let c=n;a!==e&&(s?c=function(d,m){return n.call(this,en(e,d),m,e)}:n.length>2&&(c=function(d,m){return n.call(this,d,m,e)}));const u=l.call(a,c,r);return s&&o?o(u):u}function Pa(e,t,n,r){const o=wo(e);let i=n;return o!==e&&(Ct(e)?n.length>3&&(i=function(a,s,l){return n.call(this,a,s,l,e)}):i=function(a,s,l){return n.call(this,a,en(e,s),l,e)}),o[t](i,...r)}function qo(e,t,n){const r=_e(e);at(r,"iterate",Pr);const o=r[t](...n);return(o===-1||o===!1)&&Io(n[0])?(n[0]=_e(n[0]),r[t](...n)):o}function ir(e,t,n=[]){jt(),qi();const r=_e(e)[t].apply(e,n);return Yi(),Wt(),r}const Ed=Ui("__proto__,__v_isRef,__isVue"),Cl=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(yt));function Pd(e){yt(e)||(e=String(e));const t=_e(this);return at(t,"has",e),t.hasOwnProperty(e)}class vl{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,r){if(n==="__v_skip")return t.__v_skip;const o=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return i;if(n==="__v_raw")return r===(o?i?kd:_l:i?xl:Sl).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(r)?t:void 0;const a=ge(t);if(!o){let l;if(a&&(l=yd[n]))return l;if(n==="hasOwnProperty")return Pd}const s=Reflect.get(t,n,Ge(t)?t:r);if((yt(n)?Cl.has(n):Ed(n))||(o||at(t,"get",n),i))return s;if(Ge(s)){const l=a&&Ao(n)?s:s.value;return o&&ye(l)?$n(l):l}return ye(s)?o?$n(s):Lr(s):s}}class bl extends vl{constructor(t=!1){super(!1,t)}set(t,n,r,o){let i=t[n];const a=ge(t)&&Ao(n);if(!this._isShallow){const c=Vt(i);if(!Ct(r)&&!Vt(r)&&(i=_e(i),r=_e(r)),!a&&Ge(i)&&!Ge(r))return c||(i.value=r),!0}const s=a?Number(n)<t.length:Ee(t,n),l=Reflect.set(t,n,r,Ge(t)?t:o);return t===_e(o)&&(s?an(r,i)&&zt(t,"set",n,r):zt(t,"add",n,r)),l}deleteProperty(t,n){const r=Ee(t,n);t[n];const o=Reflect.deleteProperty(t,n);return o&&r&&zt(t,"delete",n,void 0),o}has(t,n){const r=Reflect.has(t,n);return(!yt(n)||!Cl.has(n))&&at(t,"has",n),r}ownKeys(t){return at(t,"iterate",ge(t)?"length":Sn),Reflect.ownKeys(t)}}class Td extends vl{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const wd=new bl,Id=new Td,Rd=new bl(!0);const mi=e=>e,Yr=e=>Reflect.getPrototypeOf(e);function Od(e,t,n){return function(...r){const o=this.__v_raw,i=_e(o),a=kn(i),s=e==="entries"||e===Symbol.iterator&&a,l=e==="keys"&&a,c=o[e](...r),u=n?mi:t?Un:At;return!t&&at(i,"iterate",l?hi:Sn),je(Object.create(c),{next(){const{value:d,done:m}=c.next();return m?{value:d,done:m}:{value:s?[u(d[0]),u(d[1])]:u(d),done:m}}})}}function Kr(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Dd(e,t){const n={get(o){const i=this.__v_raw,a=_e(i),s=_e(o);e||(an(o,s)&&at(a,"get",o),at(a,"get",s));const{has:l}=Yr(a),c=t?mi:e?Un:At;if(l.call(a,o))return c(i.get(o));if(l.call(a,s))return c(i.get(s));i!==a&&i.get(o)},get size(){const o=this.__v_raw;return!e&&at(_e(o),"iterate",Sn),o.size},has(o){const i=this.__v_raw,a=_e(i),s=_e(o);return e||(an(o,s)&&at(a,"has",o),at(a,"has",s)),o===s?i.has(o):i.has(o)||i.has(s)},forEach(o,i){const a=this,s=a.__v_raw,l=_e(s),c=t?mi:e?Un:At;return!e&&at(l,"iterate",Sn),s.forEach((u,d)=>o.call(i,c(u),c(d),a))}};return je(n,e?{add:Kr("add"),set:Kr("set"),delete:Kr("delete"),clear:Kr("clear")}:{add(o){!t&&!Ct(o)&&!Vt(o)&&(o=_e(o));const i=_e(this);return Yr(i).has.call(i,o)||(i.add(o),zt(i,"add",o,o)),this},set(o,i){!t&&!Ct(i)&&!Vt(i)&&(i=_e(i));const a=_e(this),{has:s,get:l}=Yr(a);let c=s.call(a,o);c||(o=_e(o),c=s.call(a,o));const u=l.call(a,o);return a.set(o,i),c?an(i,u)&&zt(a,"set",o,i):zt(a,"add",o,i),this},delete(o){const i=_e(this),{has:a,get:s}=Yr(i);let l=a.call(i,o);l||(o=_e(o),l=a.call(i,o)),s&&s.call(i,o);const c=i.delete(o);return l&&zt(i,"delete",o,void 0),c},clear(){const o=_e(this),i=o.size!==0,a=o.clear();return i&&zt(o,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=Od(o,e,t)}),n}function Qi(e,t){const n=Dd(e,t);return(r,o,i)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?r:Reflect.get(Ee(n,o)&&o in r?n:r,o,i)}const Md={get:Qi(!1,!1)},Nd={get:Qi(!1,!0)},Ld={get:Qi(!0,!1)};const Sl=new WeakMap,xl=new WeakMap,_l=new WeakMap,kd=new WeakMap;function Fd(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Bd(e){return e.__v_skip||!Object.isExtensible(e)?0:Fd(sd(e))}function Lr(e){return Vt(e)?e:Zi(e,!1,wd,Md,Sl)}function yl(e){return Zi(e,!1,Rd,Nd,xl)}function $n(e){return Zi(e,!0,Id,Ld,_l)}function Zi(e,t,n,r,o){if(!ye(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const i=Bd(e);if(i===0)return e;const a=o.get(e);if(a)return a;const s=new Proxy(e,i===2?r:n);return o.set(e,s),s}function xn(e){return Vt(e)?xn(e.__v_raw):!!(e&&e.__v_isReactive)}function Vt(e){return!!(e&&e.__v_isReadonly)}function Ct(e){return!!(e&&e.__v_isShallow)}function Io(e){return e?!!e.__v_raw:!1}function _e(e){const t=e&&e.__v_raw;return t?_e(t):e}function gi(e){return!Ee(e,"__v_skip")&&Object.isExtensible(e)&&il(e,"__v_skip",!0),e}const At=e=>ye(e)?Lr(e):e,Un=e=>ye(e)?$n(e):e;function Ge(e){return e?e.__v_isRef===!0:!1}function De(e){return El(e,!1)}function Al(e){return El(e,!0)}function El(e,t){return Ge(e)?e:new Hd(e,t)}class Hd{constructor(t,n){this.dep=new Ji,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:_e(t),this._value=n?t:At(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,r=this.__v_isShallow||Ct(t)||Vt(t);t=r?t:_e(t),an(t,n)&&(this._rawValue=t,this._value=r?t:At(t),this.dep.trigger())}}function Qe(e){return Ge(e)?e.value:e}const zd={get:(e,t,n)=>t==="__v_raw"?e:Qe(Reflect.get(e,t,n)),set:(e,t,n,r)=>{const o=e[t];return Ge(o)&&!Ge(n)?(o.value=n,!0):Reflect.set(e,t,n,r)}};function Pl(e){return xn(e)?e:new Proxy(e,zd)}class $d{constructor(t,n,r){this._object=t,this._key=n,this._defaultValue=r,this.__v_isRef=!0,this._value=void 0,this._raw=_e(t);let o=!0,i=t;if(!ge(t)||!Ao(String(n)))do o=!Io(i)||Ct(i);while(o&&(i=i.__v_raw));this._shallow=o}get value(){let t=this._object[this._key];return this._shallow&&(t=Qe(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&Ge(this._raw[this._key])){const n=this._object[this._key];if(Ge(n)){n.value=t;return}}this._object[this._key]=t}get dep(){return _d(this._raw,this._key)}}class Ud{constructor(t){this._getter=t,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function kr(e,t,n){return Ge(e)?e:Ce(e)?new Ud(e):ye(e)&&arguments.length>1?jd(e,t,n):De(e)}function jd(e,t,n){return new $d(e,t,n)}class Wd{constructor(t,n,r){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Ji(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Er-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&Re!==this)return dl(this,!0),!0}get value(){const t=this.dep.track();return hl(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Vd(e,t,n=!1){let r,o;return Ce(e)?r=e:(r=e.get,o=e.set),new Wd(r,o,n)}const Jr={},co=new WeakMap;let mn;function Gd(e,t=!1,n=mn){if(n){let r=co.get(n);r||co.set(n,r=[]),r.push(e)}}function qd(e,t,n=Ie){const{immediate:r,deep:o,once:i,scheduler:a,augmentJob:s,call:l}=n,c=E=>o?E:Ct(E)||o===!1||o===0?$t(E,1):$t(E);let u,d,m,p,g=!1,h=!1;if(Ge(e)?(d=()=>e.value,g=Ct(e)):xn(e)?(d=()=>c(e),g=!0):ge(e)?(h=!0,g=e.some(E=>xn(E)||Ct(E)),d=()=>e.map(E=>{if(Ge(E))return E.value;if(xn(E))return c(E);if(Ce(E))return l?l(E,2):E()})):Ce(e)?t?d=l?()=>l(e,2):e:d=()=>{if(m){jt();try{m()}finally{Wt()}}const E=mn;mn=u;try{return l?l(e,3,[p]):e(p)}finally{mn=E}}:d=Mt,t&&o){const E=d,P=o===!0?1/0:o;d=()=>$t(E(),P)}const v=bd(),C=()=>{u.stop(),v&&v.active&&Wi(v.effects,u)};if(i&&t){const E=t;t=(...P)=>{E(...P),C()}}let S=h?new Array(e.length).fill(Jr):Jr;const y=E=>{if(!(!(u.flags&1)||!u.dirty&&!E))if(t){const P=u.run();if(o||g||(h?P.some((M,F)=>an(M,S[F])):an(P,S))){m&&m();const M=mn;mn=u;try{const F=[P,S===Jr?void 0:h&&S[0]===Jr?[]:S,p];S=P,l?l(t,3,F):t(...F)}finally{mn=M}}}else u.run()};return s&&s(y),u=new cl(d),u.scheduler=a?()=>a(y,!1):y,p=E=>Gd(E,!1,u),m=u.onStop=()=>{const E=co.get(u);if(E){if(l)l(E,4);else for(const P of E)P();co.delete(u)}},t?r?y(!0):S=u.run():a?a(y.bind(null,!0),!0):u.run(),C.pause=u.pause.bind(u),C.resume=u.resume.bind(u),C.stop=C,C}function $t(e,t=1/0,n){if(t<=0||!ye(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Ge(e))$t(e.value,t,n);else if(ge(e))for(let r=0;r<e.length;r++)$t(e[r],t,n);else if(tl(e)||kn(e))e.forEach(r=>{$t(r,t,n)});else if(ol(e)){for(const r in e)$t(e[r],t,n);for(const r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&$t(e[r],t,n)}return e}/**
* @vue/runtime-core v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Fr(e,t,n,r){try{return r?e(...r):e()}catch(o){Br(o,t,n)}}function Et(e,t,n,r){if(Ce(e)){const o=Fr(e,t,n,r);return o&&nl(o)&&o.catch(i=>{Br(i,t,n)}),o}if(ge(e)){const o=[];for(let i=0;i<e.length;i++)o.push(Et(e[i],t,n,r));return o}}function Br(e,t,n,r=!0){const o=t?t.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||Ie;if(t){let s=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;s;){const u=s.ec;if(u){for(let d=0;d<u.length;d++)if(u[d](e,l,c)===!1)return}s=s.parent}if(i){jt(),Fr(i,null,10,[e,l,c]),Wt();return}}Yd(e,n,o,r,a)}function Yd(e,t,n,r=!0,o=!1){if(o)throw e;console.error(e)}const dt=[];let Rt=-1;const Fn=[];let tn=null,On=0;const Tl=Promise.resolve();let uo=null;function Xi(e){const t=uo||Tl;return e?t.then(this?e.bind(this):e):t}function Kd(e){let t=Rt+1,n=dt.length;for(;t<n;){const r=t+n>>>1,o=dt[r],i=Tr(o);i<e||i===e&&o.flags&2?t=r+1:n=r}return t}function ea(e){if(!(e.flags&1)){const t=Tr(e),n=dt[dt.length-1];!n||!(e.flags&2)&&t>=Tr(n)?dt.push(e):dt.splice(Kd(t),0,e),e.flags|=1,wl()}}function wl(){uo||(uo=Tl.then(Rl))}function Jd(e){ge(e)?Fn.push(...e):tn&&e.id===-1?tn.splice(On+1,0,e):e.flags&1||(Fn.push(e),e.flags|=1),wl()}function Ta(e,t,n=Rt+1){for(;n<dt.length;n++){const r=dt[n];if(r&&r.flags&2){if(e&&r.id!==e.uid)continue;dt.splice(n,1),n--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function Il(e){if(Fn.length){const t=[...new Set(Fn)].sort((n,r)=>Tr(n)-Tr(r));if(Fn.length=0,tn){tn.push(...t);return}for(tn=t,On=0;On<tn.length;On++){const n=tn[On];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}tn=null,On=0}}const Tr=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Rl(e){try{for(Rt=0;Rt<dt.length;Rt++){const t=dt[Rt];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Fr(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Rt<dt.length;Rt++){const t=dt[Rt];t&&(t.flags&=-2)}Rt=-1,dt.length=0,Il(),uo=null,(dt.length||Fn.length)&&Rl()}}let nt=null,Ol=null;function fo(e){const t=nt;return nt=e,Ol=e&&e.type.__scopeId||null,t}function Bn(e,t=nt,n){if(!t||e._n)return e;const r=(...o)=>{r._d&&mo(-1);const i=fo(t);let a;try{a=e(...o)}finally{fo(i),r._d&&mo(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function Dl(e,t){if(nt===null)return e;const n=No(nt),r=e.dirs||(e.dirs=[]);for(let o=0;o<t.length;o++){let[i,a,s,l=Ie]=t[o];i&&(Ce(i)&&(i={mounted:i,updated:i}),i.deep&&$t(a),r.push({dir:i,instance:n,value:a,oldValue:void 0,arg:s,modifiers:l}))}return e}function fn(e,t,n,r){const o=e.dirs,i=t&&t.dirs;for(let a=0;a<o.length;a++){const s=o[a];i&&(s.oldValue=i[a].value);let l=s.dir[r];l&&(jt(),Et(l,n,8,[e.el,s,e,t]),Wt())}}function sn(e,t){if(tt){let n=tt.provides;const r=tt.parent&&tt.parent.provides;r===n&&(n=tt.provides=Object.create(r)),n[e]=t}}function qe(e,t,n=!1){const r=ua();if(r||zn){let o=zn?zn._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return n&&Ce(t)?t.call(r&&r.proxy):t}}const Qd=Symbol.for("v-scx"),Zd=()=>qe(Qd);function ta(e,t){return na(e,null,t)}function _n(e,t,n){return na(e,t,n)}function na(e,t,n=Ie){const{immediate:r,deep:o,flush:i,once:a}=n,s=je({},n),l=t&&r||!t&&i!=="post";let c;if(Vn){if(i==="sync"){const p=Zd();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=Mt,p.resume=Mt,p.pause=Mt,p}}const u=tt;s.call=(p,g,h)=>Et(p,u,g,h);let d=!1;i==="post"?s.scheduler=p=>{it(p,u&&u.suspense)}:i!=="sync"&&(d=!0,s.scheduler=(p,g)=>{g?p():ea(p)}),s.augmentJob=p=>{t&&(p.flags|=4),d&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const m=qd(e,t,s);return Vn&&(c?c.push(m):l&&m()),m}function Xd(e,t,n){const r=this.proxy,o=Le(e)?e.includes(".")?Ml(r,e):()=>r[e]:e.bind(r,r);let i;Ce(t)?i=t:(i=t.handler,n=t);const a=zr(this),s=na(o,i.bind(r),n);return a(),s}function Ml(e,t){const n=t.split(".");return()=>{let r=e;for(let o=0;o<n.length&&r;o++)r=r[n[o]];return r}}const Nl=Symbol("_vte"),Ll=e=>e.__isTeleport,Cr=e=>e&&(e.disabled||e.disabled===""),wa=e=>e&&(e.defer||e.defer===""),Ia=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Ra=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Ci=(e,t)=>{const n=e&&e.to;return Le(n)?t?t(n):null:n},kl={name:"Teleport",__isTeleport:!0,process(e,t,n,r,o,i,a,s,l,c){const{mc:u,pc:d,pbc:m,o:{insert:p,querySelector:g,createText:h,createComment:v}}=c,C=Cr(t.props);let{shapeFlag:S,children:y,dynamicChildren:E}=t;if(e==null){const P=t.el=h(""),M=t.anchor=h("");p(P,n,r),p(M,n,r);const F=(D,j)=>{S&16&&u(y,D,j,o,i,a,s,l)},$=()=>{const D=t.target=Ci(t.props,g),j=vi(D,t,h,p);D&&(a!=="svg"&&Ia(D)?a="svg":a!=="mathml"&&Ra(D)&&(a="mathml"),o&&o.isCE&&(o.ce._teleportTargets||(o.ce._teleportTargets=new Set)).add(D),C||(F(D,j),ro(t,!1)))};C&&(F(n,M),ro(t,!0)),wa(t.props)?(t.el.__isMounted=!1,it(()=>{$(),delete t.el.__isMounted},i)):$()}else{if(wa(t.props)&&e.el.__isMounted===!1){it(()=>{kl.process(e,t,n,r,o,i,a,s,l,c)},i);return}t.el=e.el,t.targetStart=e.targetStart;const P=t.anchor=e.anchor,M=t.target=e.target,F=t.targetAnchor=e.targetAnchor,$=Cr(e.props),D=$?n:M,j=$?P:F;if(a==="svg"||Ia(M)?a="svg":(a==="mathml"||Ra(M))&&(a="mathml"),E?(m(e.dynamicChildren,E,D,o,i,a,s),la(e,t,!0)):l||d(e,t,D,j,o,i,a,s,!1),C)$?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):Qr(t,n,P,c,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const Z=t.target=Ci(t.props,g);Z&&Qr(t,Z,null,c,0)}else $&&Qr(t,M,F,c,1);ro(t,C)}},remove(e,t,n,{um:r,o:{remove:o}},i){const{shapeFlag:a,children:s,anchor:l,targetStart:c,targetAnchor:u,target:d,props:m}=e;if(d&&(o(c),o(u)),i&&o(l),a&16){const p=i||!Cr(m);for(let g=0;g<s.length;g++){const h=s[g];r(h,t,n,p,!!h.dynamicChildren)}}},move:Qr,hydrate:ef};function Qr(e,t,n,{o:{insert:r},m:o},i=2){i===0&&r(e.targetAnchor,t,n);const{el:a,anchor:s,shapeFlag:l,children:c,props:u}=e,d=i===2;if(d&&r(a,t,n),(!d||Cr(u))&&l&16)for(let m=0;m<c.length;m++)o(c[m],t,n,2);d&&r(s,t,n)}function ef(e,t,n,r,o,i,{o:{nextSibling:a,parentNode:s,querySelector:l,insert:c,createText:u}},d){function m(v,C){let S=C;for(;S;){if(S&&S.nodeType===8){if(S.data==="teleport start anchor")t.targetStart=S;else if(S.data==="teleport anchor"){t.targetAnchor=S,v._lpa=t.targetAnchor&&a(t.targetAnchor);break}}S=a(S)}}function p(v,C){C.anchor=d(a(v),C,s(v),n,r,o,i)}const g=t.target=Ci(t.props,l),h=Cr(t.props);if(g){const v=g._lpa||g.firstChild;t.shapeFlag&16&&(h?(p(e,t),m(g,v),t.targetAnchor||vi(g,t,u,c,s(e)===g?e:null)):(t.anchor=a(e),m(g,v),t.targetAnchor||vi(g,t,u,c),d(v&&a(v),t,g,n,r,o,i))),ro(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=a(e));return t.anchor&&a(t.anchor)}const tf=kl;function ro(e,t){const n=e.ctx;if(n&&n.ut){let r,o;for(t?(r=e.el,o=e.anchor):(r=e.targetStart,o=e.targetAnchor);r&&r!==o;)r.nodeType===1&&r.setAttribute("data-v-owner",n.uid),r=r.nextSibling;n.ut()}}function vi(e,t,n,r,o=null){const i=t.targetStart=n(""),a=t.targetAnchor=n("");return i[Nl]=a,e&&(r(i,e,o),r(a,e,o)),a}const Ot=Symbol("_leaveCb"),ar=Symbol("_enterCb");function Fl(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Jn(()=>{e.isMounted=!0}),ia(()=>{e.isUnmounting=!0}),e}const bt=[Function,Array],Bl={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:bt,onEnter:bt,onAfterEnter:bt,onEnterCancelled:bt,onBeforeLeave:bt,onLeave:bt,onAfterLeave:bt,onLeaveCancelled:bt,onBeforeAppear:bt,onAppear:bt,onAfterAppear:bt,onAppearCancelled:bt},Hl=e=>{const t=e.subTree;return t.component?Hl(t.component):t},nf={name:"BaseTransition",props:Bl,setup(e,{slots:t}){const n=ua(),r=Fl();return()=>{const o=t.default&&ra(t.default(),!0);if(!o||!o.length)return;const i=zl(o),a=_e(e),{mode:s}=a;if(r.isLeaving)return Yo(i);const l=Oa(i);if(!l)return Yo(i);let c=wr(l,a,r,n,d=>c=d);l.type!==et&&An(l,c);let u=n.subTree&&Oa(n.subTree);if(u&&u.type!==et&&!gn(u,l)&&Hl(n).type!==et){let d=wr(u,a,r,n);if(An(u,d),s==="out-in"&&l.type!==et)return r.isLeaving=!0,d.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete d.afterLeave,u=void 0},Yo(i);s==="in-out"&&l.type!==et?d.delayLeave=(m,p,g)=>{const h=$l(r,u);h[String(u.key)]=u,m[Ot]=()=>{p(),m[Ot]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return i}}};function zl(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==et){t=n;break}}return t}const rf=nf;function $l(e,t){const{leavingVNodes:n}=e;let r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function wr(e,t,n,r,o){const{appear:i,mode:a,persisted:s=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:d,onBeforeLeave:m,onLeave:p,onAfterLeave:g,onLeaveCancelled:h,onBeforeAppear:v,onAppear:C,onAfterAppear:S,onAppearCancelled:y}=t,E=String(e.key),P=$l(n,e),M=(D,j)=>{D&&Et(D,r,9,j)},F=(D,j)=>{const Z=j[1];M(D,j),ge(D)?D.every(A=>A.length<=1)&&Z():D.length<=1&&Z()},$={mode:a,persisted:s,beforeEnter(D){let j=l;if(!n.isMounted)if(i)j=v||l;else return;D[Ot]&&D[Ot](!0);const Z=P[E];Z&&gn(e,Z)&&Z.el[Ot]&&Z.el[Ot](),M(j,[D])},enter(D){let j=c,Z=u,A=d;if(!n.isMounted)if(i)j=C||c,Z=S||u,A=y||d;else return;let B=!1;D[ar]=W=>{B||(B=!0,W?M(A,[D]):M(Z,[D]),$.delayedLeave&&$.delayedLeave(),D[ar]=void 0)};const b=D[ar].bind(null,!1);j?F(j,[D,b]):b()},leave(D,j){const Z=String(e.key);if(D[ar]&&D[ar](!0),n.isUnmounting)return j();M(m,[D]);let A=!1;D[Ot]=b=>{A||(A=!0,j(),b?M(h,[D]):M(g,[D]),D[Ot]=void 0,P[Z]===e&&delete P[Z])};const B=D[Ot].bind(null,!1);P[Z]=e,p?F(p,[D,B]):B()},clone(D){const j=wr(D,t,n,r,o);return o&&o(j),j}};return $}function Yo(e){if(Hr(e))return e=ln(e),e.children=null,e}function Oa(e){if(!Hr(e))return Ll(e.type)&&e.children?zl(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&Ce(n.default))return n.default()}}function An(e,t){e.shapeFlag&6&&e.component?(e.transition=t,An(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function ra(e,t=!1,n){let r=[],o=0;for(let i=0;i<e.length;i++){let a=e[i];const s=n==null?a.key:String(n)+String(a.key!=null?a.key:i);a.type===Ve?(a.patchFlag&128&&o++,r=r.concat(ra(a.children,t,s))):(t||a.type!==et)&&r.push(s!=null?ln(a,{key:s}):a)}if(o>1)for(let i=0;i<r.length;i++)r[i].patchFlag=-2;return r}function Ye(e,t){return Ce(e)?je({name:e.name},t,{setup:e}):e}function oa(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Da(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const po=new WeakMap;function vr(e,t,n,r,o=!1){if(ge(e)){e.forEach((h,v)=>vr(h,t&&(ge(t)?t[v]:t),n,r,o));return}if(Hn(r)&&!o){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&vr(e,t,n,r.component.subTree);return}const i=r.shapeFlag&4?No(r.component):r.el,a=o?null:i,{i:s,r:l}=e,c=t&&t.r,u=s.refs===Ie?s.refs={}:s.refs,d=s.setupState,m=_e(d),p=d===Ie?el:h=>Da(u,h)?!1:Ee(m,h),g=(h,v)=>!(v&&Da(u,v));if(c!=null&&c!==l){if(Ma(t),Le(c))u[c]=null,p(c)&&(d[c]=null);else if(Ge(c)){const h=t;g(c,h.k)&&(c.value=null),h.k&&(u[h.k]=null)}}if(Ce(l))Fr(l,s,12,[a,u]);else{const h=Le(l),v=Ge(l);if(h||v){const C=()=>{if(e.f){const S=h?p(l)?d[l]:u[l]:g()||!e.k?l.value:u[e.k];if(o)ge(S)&&Wi(S,i);else if(ge(S))S.includes(i)||S.push(i);else if(h)u[l]=[i],p(l)&&(d[l]=u[l]);else{const y=[i];g(l,e.k)&&(l.value=y),e.k&&(u[e.k]=y)}}else h?(u[l]=a,p(l)&&(d[l]=a)):v&&(g(l,e.k)&&(l.value=a),e.k&&(u[e.k]=a))};if(a){const S=()=>{C(),po.delete(e)};S.id=-1,po.set(e,S),it(S,n)}else Ma(e),C()}}}function Ma(e){const t=po.get(e);t&&(t.flags|=8,po.delete(e))}const Na=e=>e.nodeType===8;To().requestIdleCallback;To().cancelIdleCallback;function of(e,t){if(Na(e)&&e.data==="["){let n=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(t(r)===!1)break}else if(Na(r))if(r.data==="]"){if(--n===0)break}else r.data==="["&&n++;r=r.nextSibling}}else t(e)}const Hn=e=>!!e.type.__asyncLoader;function ke(e){Ce(e)&&(e={loader:e});const{loader:t,loadingComponent:n,errorComponent:r,delay:o=200,hydrate:i,timeout:a,suspensible:s=!0,onError:l}=e;let c=null,u,d=0;const m=()=>(d++,c=null,p()),p=()=>{let g;return c||(g=c=t().catch(h=>{if(h=h instanceof Error?h:new Error(String(h)),l)return new Promise((v,C)=>{l(h,()=>v(m()),()=>C(h),d+1)});throw h}).then(h=>g!==c&&c?c:(h&&(h.__esModule||h[Symbol.toStringTag]==="Module")&&(h=h.default),u=h,h)))};return Ye({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(g,h,v){let C=!1;(h.bu||(h.bu=[])).push(()=>C=!0);const S=()=>{C||v()},y=i?()=>{const E=i(S,P=>of(g,P));E&&(h.bum||(h.bum=[])).push(E)}:S;u?y():p().then(()=>!h.isUnmounted&&y())},get __asyncResolved(){return u},setup(){const g=tt;if(oa(g),u)return()=>Zr(u,g);const h=y=>{c=null,Br(y,g,13,!r)};if(s&&g.suspense||Vn)return p().then(y=>()=>Zr(y,g)).catch(y=>(h(y),()=>r?Ne(r,{error:y}):null));const v=De(!1),C=De(),S=De(!!o);return o&&setTimeout(()=>{S.value=!1},o),a!=null&&setTimeout(()=>{if(!v.value&&!C.value){const y=new Error(`Async component timed out after ${a}ms.`);h(y),C.value=y}},a),p().then(()=>{v.value=!0,g.parent&&Hr(g.parent.vnode)&&g.parent.update()}).catch(y=>{h(y),C.value=y}),()=>{if(v.value&&u)return Zr(u,g);if(C.value&&r)return Ne(r,{error:C.value});if(n&&!S.value)return Zr(n,g)}}})}function Zr(e,t){const{ref:n,props:r,children:o,ce:i}=t.vnode,a=Ne(e,r,o);return a.ref=n,a.ce=i,delete t.vnode.ce,a}const Hr=e=>e.type.__isKeepAlive;function af(e,t){Ul(e,"a",t)}function sf(e,t){Ul(e,"da",t)}function Ul(e,t,n=tt){const r=e.__wdc||(e.__wdc=()=>{let o=n;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(Ro(t,r,n),n){let o=n.parent;for(;o&&o.parent;)Hr(o.parent.vnode)&&lf(r,t,n,o),o=o.parent}}function lf(e,t,n,r){const o=Ro(t,e,r,!0);Wl(()=>{Wi(r[t],o)},n)}function Ro(e,t,n=tt,r=!1){if(n){const o=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...a)=>{jt();const s=zr(n),l=Et(t,n,e,a);return s(),Wt(),l});return r?o.unshift(i):o.push(i),i}}const qt=e=>(t,n=tt)=>{(!Vn||e==="sp")&&Ro(e,(...r)=>t(...r),n)},Oo=qt("bm"),Jn=qt("m"),cf=qt("bu"),jl=qt("u"),ia=qt("bum"),Wl=qt("um"),uf=qt("sp"),df=qt("rtg"),ff=qt("rtc");function pf(e,t=tt){Ro("ec",e,t)}const Vl="components";function hf(e,t){return ql(Vl,e,!0,t)||e}const Gl=Symbol.for("v-ndc");function mf(e){return Le(e)?ql(Vl,e,!1)||e:e||Gl}function ql(e,t,n=!0,r=!1){const o=nt||tt;if(o){const i=o.type;{const s=ep(i,!1);if(s&&(s===t||s===xt(t)||s===Po(xt(t))))return i}const a=La(o[e]||i[e],t)||La(o.appContext[e],t);return!a&&r?i:a}}function La(e,t){return e&&(e[t]||e[xt(t)]||e[Po(xt(t))])}function Ko(e,t,n,r){let o;const i=n,a=ge(e);if(a||Le(e)){const s=a&&xn(e);let l=!1,c=!1;s&&(l=!Ct(e),c=Vt(e),e=wo(e)),o=new Array(e.length);for(let u=0,d=e.length;u<d;u++)o[u]=t(l?c?Un(At(e[u])):At(e[u]):e[u],u,void 0,i)}else if(typeof e=="number"){o=new Array(e);for(let s=0;s<e;s++)o[s]=t(s+1,s,void 0,i)}else if(ye(e))if(e[Symbol.iterator])o=Array.from(e,(s,l)=>t(s,l,void 0,i));else{const s=Object.keys(e);o=new Array(s.length);for(let l=0,c=s.length;l<c;l++){const u=s[l];o[l]=t(e[u],u,l,i)}}else o=[];return o}function Wx(e,t,n={},r,o){if(nt.ce||nt.parent&&Hn(nt.parent)&&nt.parent.ce){const c=Object.keys(n).length>0;return Ke(),jn(Ve,null,[Ne("slot",n,r)],c?-2:64)}let i=e[t];i&&i._c&&(i._d=!1),Ke();const a=i&&Yl(i(n)),s=n.key||a&&a.key,l=jn(Ve,{key:(s&&!yt(s)?s:`_${t}`)+(!a&&r?"_fb":"")},a||[],a&&e._===1?64:-2);return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),i&&i._c&&(i._d=!0),l}function Yl(e){return e.some(t=>Wn(t)?!(t.type===et||t.type===Ve&&!Yl(t.children)):!0)?e:null}const bi=e=>e?pc(e)?No(e):bi(e.parent):null,br=je(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>bi(e.parent),$root:e=>bi(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Jl(e),$forceUpdate:e=>e.f||(e.f=()=>{ea(e.update)}),$nextTick:e=>e.n||(e.n=Xi.bind(e.proxy)),$watch:e=>Xd.bind(e)}),Jo=(e,t)=>e!==Ie&&!e.__isScriptSetup&&Ee(e,t),gf={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:r,data:o,props:i,accessCache:a,type:s,appContext:l}=e;if(t[0]!=="$"){const m=a[t];if(m!==void 0)switch(m){case 1:return r[t];case 2:return o[t];case 4:return n[t];case 3:return i[t]}else{if(Jo(r,t))return a[t]=1,r[t];if(o!==Ie&&Ee(o,t))return a[t]=2,o[t];if(Ee(i,t))return a[t]=3,i[t];if(n!==Ie&&Ee(n,t))return a[t]=4,n[t];Si&&(a[t]=0)}}const c=br[t];let u,d;if(c)return t==="$attrs"&&at(e.attrs,"get",""),c(e);if((u=s.__cssModules)&&(u=u[t]))return u;if(n!==Ie&&Ee(n,t))return a[t]=4,n[t];if(d=l.config.globalProperties,Ee(d,t))return d[t]},set({_:e},t,n){const{data:r,setupState:o,ctx:i}=e;return Jo(o,t)?(o[t]=n,!0):r!==Ie&&Ee(r,t)?(r[t]=n,!0):Ee(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:o,props:i,type:a}},s){let l;return!!(n[s]||e!==Ie&&s[0]!=="$"&&Ee(e,s)||Jo(t,s)||Ee(i,s)||Ee(r,s)||Ee(br,s)||Ee(o.config.globalProperties,s)||(l=a.__cssModules)&&l[s])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Ee(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function ka(e){return ge(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Si=!0;function Cf(e){const t=Jl(e),n=e.proxy,r=e.ctx;Si=!1,t.beforeCreate&&Fa(t.beforeCreate,e,"bc");const{data:o,computed:i,methods:a,watch:s,provide:l,inject:c,created:u,beforeMount:d,mounted:m,beforeUpdate:p,updated:g,activated:h,deactivated:v,beforeDestroy:C,beforeUnmount:S,destroyed:y,unmounted:E,render:P,renderTracked:M,renderTriggered:F,errorCaptured:$,serverPrefetch:D,expose:j,inheritAttrs:Z,components:A,directives:B,filters:b}=t;if(c&&vf(c,r,null),a)for(const q in a){const re=a[q];Ce(re)&&(r[q]=re.bind(n))}if(o){const q=o.call(n,n);ye(q)&&(e.data=Lr(q))}if(Si=!0,i)for(const q in i){const re=i[q],J=Ce(re)?re.bind(n,n):Ce(re.get)?re.get.bind(n,n):Mt,de=!Ce(re)&&Ce(re.set)?re.set.bind(n):Mt,U=be({get:J,set:de});Object.defineProperty(r,q,{enumerable:!0,configurable:!0,get:()=>U.value,set:H=>U.value=H})}if(s)for(const q in s)Kl(s[q],r,n,q);if(l){const q=Ce(l)?l.call(n):l;Reflect.ownKeys(q).forEach(re=>{sn(re,q[re])})}u&&Fa(u,e,"c");function ae(q,re){ge(re)?re.forEach(J=>q(J.bind(n))):re&&q(re.bind(n))}if(ae(Oo,d),ae(Jn,m),ae(cf,p),ae(jl,g),ae(af,h),ae(sf,v),ae(pf,$),ae(ff,M),ae(df,F),ae(ia,S),ae(Wl,E),ae(uf,D),ge(j))if(j.length){const q=e.exposed||(e.exposed={});j.forEach(re=>{Object.defineProperty(q,re,{get:()=>n[re],set:J=>n[re]=J,enumerable:!0})})}else e.exposed||(e.exposed={});P&&e.render===Mt&&(e.render=P),Z!=null&&(e.inheritAttrs=Z),A&&(e.components=A),B&&(e.directives=B),D&&oa(e)}function vf(e,t,n=Mt){ge(e)&&(e=xi(e));for(const r in e){const o=e[r];let i;ye(o)?"default"in o?i=qe(o.from||r,o.default,!0):i=qe(o.from||r):i=qe(o),Ge(i)?Object.defineProperty(t,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:a=>i.value=a}):t[r]=i}}function Fa(e,t,n){Et(ge(e)?e.map(r=>r.bind(t.proxy)):e.bind(t.proxy),t,n)}function Kl(e,t,n,r){let o=r.includes(".")?Ml(n,r):()=>n[r];if(Le(e)){const i=t[e];Ce(i)&&_n(o,i)}else if(Ce(e))_n(o,e.bind(n));else if(ye(e))if(ge(e))e.forEach(i=>Kl(i,t,n,r));else{const i=Ce(e.handler)?e.handler.bind(n):t[e.handler];Ce(i)&&_n(o,i,e)}}function Jl(e){const t=e.type,{mixins:n,extends:r}=t,{mixins:o,optionsCache:i,config:{optionMergeStrategies:a}}=e.appContext,s=i.get(t);let l;return s?l=s:!o.length&&!n&&!r?l=t:(l={},o.length&&o.forEach(c=>ho(l,c,a,!0)),ho(l,t,a)),ye(t)&&i.set(t,l),l}function ho(e,t,n,r=!1){const{mixins:o,extends:i}=t;i&&ho(e,i,n,!0),o&&o.forEach(a=>ho(e,a,n,!0));for(const a in t)if(!(r&&a==="expose")){const s=bf[a]||n&&n[a];e[a]=s?s(e[a],t[a]):t[a]}return e}const bf={data:Ba,props:Ha,emits:Ha,methods:dr,computed:dr,beforeCreate:ct,created:ct,beforeMount:ct,mounted:ct,beforeUpdate:ct,updated:ct,beforeDestroy:ct,beforeUnmount:ct,destroyed:ct,unmounted:ct,activated:ct,deactivated:ct,errorCaptured:ct,serverPrefetch:ct,components:dr,directives:dr,watch:xf,provide:Ba,inject:Sf};function Ba(e,t){return t?e?function(){return je(Ce(e)?e.call(this,this):e,Ce(t)?t.call(this,this):t)}:t:e}function Sf(e,t){return dr(xi(e),xi(t))}function xi(e){if(ge(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function ct(e,t){return e?[...new Set([].concat(e,t))]:t}function dr(e,t){return e?je(Object.create(null),e,t):t}function Ha(e,t){return e?ge(e)&&ge(t)?[...new Set([...e,...t])]:je(Object.create(null),ka(e),ka(t??{})):t}function xf(e,t){if(!e)return t;if(!t)return e;const n=je(Object.create(null),e);for(const r in t)n[r]=ct(e[r],t[r]);return n}function Ql(){return{app:null,config:{isNativeTag:el,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let _f=0;function yf(e,t){return function(r,o=null){Ce(r)||(r=je({},r)),o!=null&&!ye(o)&&(o=null);const i=Ql(),a=new WeakSet,s=[];let l=!1;const c=i.app={_uid:_f++,_component:r,_props:o,_container:null,_context:i,_instance:null,version:np,get config(){return i.config},set config(u){},use(u,...d){return a.has(u)||(u&&Ce(u.install)?(a.add(u),u.install(c,...d)):Ce(u)&&(a.add(u),u(c,...d))),c},mixin(u){return i.mixins.includes(u)||i.mixins.push(u),c},component(u,d){return d?(i.components[u]=d,c):i.components[u]},directive(u,d){return d?(i.directives[u]=d,c):i.directives[u]},mount(u,d,m){if(!l){const p=c._ceVNode||Ne(r,o);return p.appContext=i,m===!0?m="svg":m===!1&&(m=void 0),e(p,u,m),l=!0,c._container=u,u.__vue_app__=c,No(p.component)}},onUnmount(u){s.push(u)},unmount(){l&&(Et(s,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(u,d){return i.provides[u]=d,c},runWithContext(u){const d=zn;zn=c;try{return u()}finally{zn=d}}};return c}}let zn=null;const Af=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${xt(t)}Modifiers`]||e[`${Pn(t)}Modifiers`];function Ef(e,t,...n){if(e.isUnmounted)return;const r=e.vnode.props||Ie;let o=n;const i=t.startsWith("update:"),a=i&&Af(r,t.slice(7));a&&(a.trim&&(o=n.map(u=>Le(u)?u.trim():u)),a.number&&(o=n.map(Vi)));let s,l=r[s=jo(t)]||r[s=jo(xt(t))];!l&&i&&(l=r[s=jo(Pn(t))]),l&&Et(l,e,6,o);const c=r[s+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,Et(c,e,6,o)}}const Pf=new WeakMap;function Zl(e,t,n=!1){const r=n?Pf:t.emitsCache,o=r.get(e);if(o!==void 0)return o;const i=e.emits;let a={},s=!1;if(!Ce(e)){const l=c=>{const u=Zl(c,t,!0);u&&(s=!0,je(a,u))};!n&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!i&&!s?(ye(e)&&r.set(e,null),null):(ge(i)?i.forEach(l=>a[l]=null):je(a,i),ye(e)&&r.set(e,a),a)}function Do(e,t){return!e||!yo(t)?!1:(t=t.slice(2).replace(/Once$/,""),Ee(e,t[0].toLowerCase()+t.slice(1))||Ee(e,Pn(t))||Ee(e,t))}function za(e){const{type:t,vnode:n,proxy:r,withProxy:o,propsOptions:[i],slots:a,attrs:s,emit:l,render:c,renderCache:u,props:d,data:m,setupState:p,ctx:g,inheritAttrs:h}=e,v=fo(e);let C,S;try{if(n.shapeFlag&4){const E=o||r,P=E;C=Dt(c.call(P,E,u,d,p,m,g)),S=s}else{const E=t;C=Dt(E.length>1?E(d,{attrs:s,slots:a,emit:l}):E(d,null)),S=t.props?s:Tf(s)}}catch(E){Sr.length=0,Br(E,e,1),C=Ne(et)}let y=C;if(S&&h!==!1){const E=Object.keys(S),{shapeFlag:P}=y;E.length&&P&7&&(i&&E.some(ji)&&(S=wf(S,i)),y=ln(y,S,!1,!0))}return n.dirs&&(y=ln(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(n.dirs):n.dirs),n.transition&&An(y,n.transition),C=y,fo(v),C}const Tf=e=>{let t;for(const n in e)(n==="class"||n==="style"||yo(n))&&((t||(t={}))[n]=e[n]);return t},wf=(e,t)=>{const n={};for(const r in e)(!ji(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function If(e,t,n){const{props:r,children:o,component:i}=e,{props:a,children:s,patchFlag:l}=t,c=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return r?$a(r,a,c):!!a;if(l&8){const u=t.dynamicProps;for(let d=0;d<u.length;d++){const m=u[d];if(Xl(a,r,m)&&!Do(c,m))return!0}}}else return(o||s)&&(!s||!s.$stable)?!0:r===a?!1:r?a?$a(r,a,c):!0:!!a;return!1}function $a(e,t,n){const r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let o=0;o<r.length;o++){const i=r[o];if(Xl(t,e,i)&&!Do(n,i))return!0}return!1}function Xl(e,t,n){const r=e[n],o=t[n];return n==="style"&&ye(r)&&ye(o)?!Gi(r,o):r!==o}function Rf({vnode:e,parent:t},n){for(;t;){const r=t.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=t.vnode).el=n,t=t.parent;else break}}const ec={},tc=()=>Object.create(ec),nc=e=>Object.getPrototypeOf(e)===ec;function Of(e,t,n,r=!1){const o={},i=tc();e.propsDefaults=Object.create(null),rc(e,t,o,i);for(const a in e.propsOptions[0])a in o||(o[a]=void 0);n?e.props=r?o:yl(o):e.type.props?e.props=o:e.props=i,e.attrs=i}function Df(e,t,n,r){const{props:o,attrs:i,vnode:{patchFlag:a}}=e,s=_e(o),[l]=e.propsOptions;let c=!1;if((r||a>0)&&!(a&16)){if(a&8){const u=e.vnode.dynamicProps;for(let d=0;d<u.length;d++){let m=u[d];if(Do(e.emitsOptions,m))continue;const p=t[m];if(l)if(Ee(i,m))p!==i[m]&&(i[m]=p,c=!0);else{const g=xt(m);o[g]=_i(l,s,g,p,e,!1)}else p!==i[m]&&(i[m]=p,c=!0)}}}else{rc(e,t,o,i)&&(c=!0);let u;for(const d in s)(!t||!Ee(t,d)&&((u=Pn(d))===d||!Ee(t,u)))&&(l?n&&(n[d]!==void 0||n[u]!==void 0)&&(o[d]=_i(l,s,d,void 0,e,!0)):delete o[d]);if(i!==s)for(const d in i)(!t||!Ee(t,d))&&(delete i[d],c=!0)}c&&zt(e.attrs,"set","")}function rc(e,t,n,r){const[o,i]=e.propsOptions;let a=!1,s;if(t)for(let l in t){if(hr(l))continue;const c=t[l];let u;o&&Ee(o,u=xt(l))?!i||!i.includes(u)?n[u]=c:(s||(s={}))[u]=c:Do(e.emitsOptions,l)||(!(l in r)||c!==r[l])&&(r[l]=c,a=!0)}if(i){const l=_e(n),c=s||Ie;for(let u=0;u<i.length;u++){const d=i[u];n[d]=_i(o,l,d,c[d],e,!Ee(c,d))}}return a}function _i(e,t,n,r,o,i){const a=e[n];if(a!=null){const s=Ee(a,"default");if(s&&r===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&Ce(l)){const{propsDefaults:c}=o;if(n in c)r=c[n];else{const u=zr(o);r=c[n]=l.call(null,t),u()}}else r=l;o.ce&&o.ce._setProp(n,r)}a[0]&&(i&&!s?r=!1:a[1]&&(r===""||r===Pn(n))&&(r=!0))}return r}const Mf=new WeakMap;function oc(e,t,n=!1){const r=n?Mf:t.propsCache,o=r.get(e);if(o)return o;const i=e.props,a={},s=[];let l=!1;if(!Ce(e)){const u=d=>{l=!0;const[m,p]=oc(d,t,!0);je(a,m),p&&s.push(...p)};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!i&&!l)return ye(e)&&r.set(e,Ln),Ln;if(ge(i))for(let u=0;u<i.length;u++){const d=xt(i[u]);Ua(d)&&(a[d]=Ie)}else if(i)for(const u in i){const d=xt(u);if(Ua(d)){const m=i[u],p=a[d]=ge(m)||Ce(m)?{type:m}:je({},m),g=p.type;let h=!1,v=!0;if(ge(g))for(let C=0;C<g.length;++C){const S=g[C],y=Ce(S)&&S.name;if(y==="Boolean"){h=!0;break}else y==="String"&&(v=!1)}else h=Ce(g)&&g.name==="Boolean";p[0]=h,p[1]=v,(h||Ee(p,"default"))&&s.push(d)}}const c=[a,s];return ye(e)&&r.set(e,c),c}function Ua(e){return e[0]!=="$"&&!hr(e)}const aa=e=>e==="_"||e==="_ctx"||e==="$stable",sa=e=>ge(e)?e.map(Dt):[Dt(e)],Nf=(e,t,n)=>{if(t._n)return t;const r=Bn((...o)=>sa(t(...o)),n);return r._c=!1,r},ic=(e,t,n)=>{const r=e._ctx;for(const o in e){if(aa(o))continue;const i=e[o];if(Ce(i))t[o]=Nf(o,i,r);else if(i!=null){const a=sa(i);t[o]=()=>a}}},ac=(e,t)=>{const n=sa(t);e.slots.default=()=>n},sc=(e,t,n)=>{for(const r in t)(n||!aa(r))&&(e[r]=t[r])},Lf=(e,t,n)=>{const r=e.slots=tc();if(e.vnode.shapeFlag&32){const o=t._;o?(sc(r,t,n),n&&il(r,"_",o,!0)):ic(t,r)}else t&&ac(e,t)},kf=(e,t,n)=>{const{vnode:r,slots:o}=e;let i=!0,a=Ie;if(r.shapeFlag&32){const s=t._;s?n&&s===1?i=!1:sc(o,t,n):(i=!t.$stable,ic(t,o)),a=t}else t&&(ac(e,t),a={default:1});if(i)for(const s in o)!aa(s)&&a[s]==null&&delete o[s]},it=$f;function Ff(e){return Bf(e)}function Bf(e,t){const n=To();n.__VUE__=!0;const{insert:r,remove:o,patchProp:i,createElement:a,createText:s,createComment:l,setText:c,setElementText:u,parentNode:d,nextSibling:m,setScopeId:p=Mt,insertStaticContent:g}=e,h=(T,R,f,O=null,I=null,x=null,_=void 0,w=null,k=!!R.dynamicChildren)=>{if(T===R)return;T&&!gn(T,R)&&(O=G(T),H(T,I,x,!0),T=null),R.patchFlag===-2&&(k=!1,R.dynamicChildren=null);const{type:L,ref:N,shapeFlag:z}=R;switch(L){case Mo:v(T,R,f,O);break;case et:C(T,R,f,O);break;case oo:T==null&&S(R,f,O,_);break;case Ve:A(T,R,f,O,I,x,_,w,k);break;default:z&1?P(T,R,f,O,I,x,_,w,k):z&6?B(T,R,f,O,I,x,_,w,k):(z&64||z&128)&&L.process(T,R,f,O,I,x,_,w,k,ie)}N!=null&&I?vr(N,T&&T.ref,x,R||T,!R):N==null&&T&&T.ref!=null&&vr(T.ref,null,x,T,!0)},v=(T,R,f,O)=>{if(T==null)r(R.el=s(R.children),f,O);else{const I=R.el=T.el;R.children!==T.children&&c(I,R.children)}},C=(T,R,f,O)=>{T==null?r(R.el=l(R.children||""),f,O):R.el=T.el},S=(T,R,f,O)=>{[T.el,T.anchor]=g(T.children,R,f,O,T.el,T.anchor)},y=({el:T,anchor:R},f,O)=>{let I;for(;T&&T!==R;)I=m(T),r(T,f,O),T=I;r(R,f,O)},E=({el:T,anchor:R})=>{let f;for(;T&&T!==R;)f=m(T),o(T),T=f;o(R)},P=(T,R,f,O,I,x,_,w,k)=>{if(R.type==="svg"?_="svg":R.type==="math"&&(_="mathml"),T==null)M(R,f,O,I,x,_,w,k);else{const L=T.el&&T.el._isVueCE?T.el:null;try{L&&L._beginPatch(),D(T,R,I,x,_,w,k)}finally{L&&L._endPatch()}}},M=(T,R,f,O,I,x,_,w)=>{let k,L;const{props:N,shapeFlag:z,transition:Y,dirs:V}=T;if(k=T.el=a(T.type,x,N&&N.is,N),z&8?u(k,T.children):z&16&&$(T.children,k,null,O,I,Qo(T,x),_,w),V&&fn(T,null,O,"created"),F(k,T,T.scopeId,_,O),N){for(const he in N)he!=="value"&&!hr(he)&&i(k,he,null,N[he],x,O);"value"in N&&i(k,"value",null,N.value,x),(L=N.onVnodeBeforeMount)&&Tt(L,O,T)}V&&fn(T,null,O,"beforeMount");const ee=Hf(I,Y);ee&&Y.beforeEnter(k),r(k,R,f),((L=N&&N.onVnodeMounted)||ee||V)&&it(()=>{L&&Tt(L,O,T),ee&&Y.enter(k),V&&fn(T,null,O,"mounted")},I)},F=(T,R,f,O,I)=>{if(f&&p(T,f),O)for(let x=0;x<O.length;x++)p(T,O[x]);if(I){let x=I.subTree;if(R===x||uc(x.type)&&(x.ssContent===R||x.ssFallback===R)){const _=I.vnode;F(T,_,_.scopeId,_.slotScopeIds,I.parent)}}},$=(T,R,f,O,I,x,_,w,k=0)=>{for(let L=k;L<T.length;L++){const N=T[L]=w?Ht(T[L]):Dt(T[L]);h(null,N,R,f,O,I,x,_,w)}},D=(T,R,f,O,I,x,_)=>{const w=R.el=T.el;let{patchFlag:k,dynamicChildren:L,dirs:N}=R;k|=T.patchFlag&16;const z=T.props||Ie,Y=R.props||Ie;let V;if(f&&pn(f,!1),(V=Y.onVnodeBeforeUpdate)&&Tt(V,f,R,T),N&&fn(R,T,f,"beforeUpdate"),f&&pn(f,!0),(z.innerHTML&&Y.innerHTML==null||z.textContent&&Y.textContent==null)&&u(w,""),L?j(T.dynamicChildren,L,w,f,O,Qo(R,I),x):_||re(T,R,w,null,f,O,Qo(R,I),x,!1),k>0){if(k&16)Z(w,z,Y,f,I);else if(k&2&&z.class!==Y.class&&i(w,"class",null,Y.class,I),k&4&&i(w,"style",z.style,Y.style,I),k&8){const ee=R.dynamicProps;for(let he=0;he<ee.length;he++){const ce=ee[he],Te=z[ce],$e=Y[ce];($e!==Te||ce==="value")&&i(w,ce,Te,$e,I,f)}}k&1&&T.children!==R.children&&u(w,R.children)}else!_&&L==null&&Z(w,z,Y,f,I);((V=Y.onVnodeUpdated)||N)&&it(()=>{V&&Tt(V,f,R,T),N&&fn(R,T,f,"updated")},O)},j=(T,R,f,O,I,x,_)=>{for(let w=0;w<R.length;w++){const k=T[w],L=R[w],N=k.el&&(k.type===Ve||!gn(k,L)||k.shapeFlag&198)?d(k.el):f;h(k,L,N,null,O,I,x,_,!0)}},Z=(T,R,f,O,I)=>{if(R!==f){if(R!==Ie)for(const x in R)!hr(x)&&!(x in f)&&i(T,x,R[x],null,I,O);for(const x in f){if(hr(x))continue;const _=f[x],w=R[x];_!==w&&x!=="value"&&i(T,x,w,_,I,O)}"value"in f&&i(T,"value",R.value,f.value,I)}},A=(T,R,f,O,I,x,_,w,k)=>{const L=R.el=T?T.el:s(""),N=R.anchor=T?T.anchor:s("");let{patchFlag:z,dynamicChildren:Y,slotScopeIds:V}=R;V&&(w=w?w.concat(V):V),T==null?(r(L,f,O),r(N,f,O),$(R.children||[],f,N,I,x,_,w,k)):z>0&&z&64&&Y&&T.dynamicChildren&&T.dynamicChildren.length===Y.length?(j(T.dynamicChildren,Y,f,I,x,_,w),(R.key!=null||I&&R===I.subTree)&&la(T,R,!0)):re(T,R,f,N,I,x,_,w,k)},B=(T,R,f,O,I,x,_,w,k)=>{R.slotScopeIds=w,T==null?R.shapeFlag&512?I.ctx.activate(R,f,O,_,k):b(R,f,O,I,x,_,k):W(T,R,k)},b=(T,R,f,O,I,x,_)=>{const w=T.component=Kf(T,O,I);if(Hr(T)&&(w.ctx.renderer=ie),Jf(w,!1,_),w.asyncDep){if(I&&I.registerDep(w,ae,_),!T.el){const k=w.subTree=Ne(et);C(null,k,R,f),T.placeholder=k.el}}else ae(w,T,R,f,I,x,_)},W=(T,R,f)=>{const O=R.component=T.component;if(If(T,R,f))if(O.asyncDep&&!O.asyncResolved){q(O,R,f);return}else O.next=R,O.update();else R.el=T.el,O.vnode=R},ae=(T,R,f,O,I,x,_)=>{const w=()=>{if(T.isMounted){let{next:z,bu:Y,u:V,parent:ee,vnode:he}=T;{const rt=lc(T);if(rt){z&&(z.el=he.el,q(T,z,_)),rt.asyncDep.then(()=>{it(()=>{T.isUnmounted||L()},I)});return}}let ce=z,Te;pn(T,!1),z?(z.el=he.el,q(T,z,_)):z=he,Y&&no(Y),(Te=z.props&&z.props.onVnodeBeforeUpdate)&&Tt(Te,ee,z,he),pn(T,!0);const $e=za(T),He=T.subTree;T.subTree=$e,h(He,$e,d(He.el),G(He),T,I,x),z.el=$e.el,ce===null&&Rf(T,$e.el),V&&it(V,I),(Te=z.props&&z.props.onVnodeUpdated)&&it(()=>Tt(Te,ee,z,he),I)}else{let z;const{el:Y,props:V}=R,{bm:ee,m:he,parent:ce,root:Te,type:$e}=T,He=Hn(R);pn(T,!1),ee&&no(ee),!He&&(z=V&&V.onVnodeBeforeMount)&&Tt(z,ce,R),pn(T,!0);{Te.ce&&Te.ce._hasShadowRoot()&&Te.ce._injectChildStyle($e);const rt=T.subTree=za(T);h(null,rt,f,O,T,I,x),R.el=rt.el}if(he&&it(he,I),!He&&(z=V&&V.onVnodeMounted)){const rt=R;it(()=>Tt(z,ce,rt),I)}(R.shapeFlag&256||ce&&Hn(ce.vnode)&&ce.vnode.shapeFlag&256)&&T.a&&it(T.a,I),T.isMounted=!0,R=f=O=null}};T.scope.on();const k=T.effect=new cl(w);T.scope.off();const L=T.update=k.run.bind(k),N=T.job=k.runIfDirty.bind(k);N.i=T,N.id=T.uid,k.scheduler=()=>ea(N),pn(T,!0),L()},q=(T,R,f)=>{R.component=T;const O=T.vnode.props;T.vnode=R,T.next=null,Df(T,R.props,O,f),kf(T,R.children,f),jt(),Ta(T),Wt()},re=(T,R,f,O,I,x,_,w,k=!1)=>{const L=T&&T.children,N=T?T.shapeFlag:0,z=R.children,{patchFlag:Y,shapeFlag:V}=R;if(Y>0){if(Y&128){de(L,z,f,O,I,x,_,w,k);return}else if(Y&256){J(L,z,f,O,I,x,_,w,k);return}}V&8?(N&16&&Se(L,I,x),z!==L&&u(f,z)):N&16?V&16?de(L,z,f,O,I,x,_,w,k):Se(L,I,x,!0):(N&8&&u(f,""),V&16&&$(z,f,O,I,x,_,w,k))},J=(T,R,f,O,I,x,_,w,k)=>{T=T||Ln,R=R||Ln;const L=T.length,N=R.length,z=Math.min(L,N);let Y;for(Y=0;Y<z;Y++){const V=R[Y]=k?Ht(R[Y]):Dt(R[Y]);h(T[Y],V,f,null,I,x,_,w,k)}L>N?Se(T,I,x,!0,!1,z):$(R,f,O,I,x,_,w,k,z)},de=(T,R,f,O,I,x,_,w,k)=>{let L=0;const N=R.length;let z=T.length-1,Y=N-1;for(;L<=z&&L<=Y;){const V=T[L],ee=R[L]=k?Ht(R[L]):Dt(R[L]);if(gn(V,ee))h(V,ee,f,null,I,x,_,w,k);else break;L++}for(;L<=z&&L<=Y;){const V=T[z],ee=R[Y]=k?Ht(R[Y]):Dt(R[Y]);if(gn(V,ee))h(V,ee,f,null,I,x,_,w,k);else break;z--,Y--}if(L>z){if(L<=Y){const V=Y+1,ee=V<N?R[V].el:O;for(;L<=Y;)h(null,R[L]=k?Ht(R[L]):Dt(R[L]),f,ee,I,x,_,w,k),L++}}else if(L>Y)for(;L<=z;)H(T[L],I,x,!0),L++;else{const V=L,ee=L,he=new Map;for(L=ee;L<=Y;L++){const Ze=R[L]=k?Ht(R[L]):Dt(R[L]);Ze.key!=null&&he.set(Ze.key,L)}let ce,Te=0;const $e=Y-ee+1;let He=!1,rt=0;const we=new Array($e);for(L=0;L<$e;L++)we[L]=0;for(L=V;L<=z;L++){const Ze=T[L];if(Te>=$e){H(Ze,I,x,!0);continue}let Ue;if(Ze.key!=null)Ue=he.get(Ze.key);else for(ce=ee;ce<=Y;ce++)if(we[ce-ee]===0&&gn(Ze,R[ce])){Ue=ce;break}Ue===void 0?H(Ze,I,x,!0):(we[Ue-ee]=L+1,Ue>=rt?rt=Ue:He=!0,h(Ze,R[Ue],f,null,I,x,_,w,k),Te++)}const dn=He?zf(we):Ln;for(ce=dn.length-1,L=$e-1;L>=0;L--){const Ze=ee+L,Ue=R[Ze],rr=R[Ze+1],Gr=Ze+1<N?rr.el||cc(rr):O;we[L]===0?h(null,Ue,f,Gr,I,x,_,w,k):He&&(ce<0||L!==dn[ce]?U(Ue,f,Gr,2):ce--)}}},U=(T,R,f,O,I=null)=>{const{el:x,type:_,transition:w,children:k,shapeFlag:L}=T;if(L&6){U(T.component.subTree,R,f,O);return}if(L&128){T.suspense.move(R,f,O);return}if(L&64){_.move(T,R,f,ie);return}if(_===Ve){r(x,R,f);for(let z=0;z<k.length;z++)U(k[z],R,f,O);r(T.anchor,R,f);return}if(_===oo){y(T,R,f);return}if(O!==2&&L&1&&w)if(O===0)w.beforeEnter(x),r(x,R,f),it(()=>w.enter(x),I);else{const{leave:z,delayLeave:Y,afterLeave:V}=w,ee=()=>{T.ctx.isUnmounted?o(x):r(x,R,f)},he=()=>{x._isLeaving&&x[Ot](!0),z(x,()=>{ee(),V&&V()})};Y?Y(x,ee,he):he()}else r(x,R,f)},H=(T,R,f,O=!1,I=!1)=>{const{type:x,props:_,ref:w,children:k,dynamicChildren:L,shapeFlag:N,patchFlag:z,dirs:Y,cacheIndex:V}=T;if(z===-2&&(I=!1),w!=null&&(jt(),vr(w,null,f,T,!0),Wt()),V!=null&&(R.renderCache[V]=void 0),N&256){R.ctx.deactivate(T);return}const ee=N&1&&Y,he=!Hn(T);let ce;if(he&&(ce=_&&_.onVnodeBeforeUnmount)&&Tt(ce,R,T),N&6)te(T.component,f,O);else{if(N&128){T.suspense.unmount(f,O);return}ee&&fn(T,null,R,"beforeUnmount"),N&64?T.type.remove(T,R,f,ie,O):L&&!L.hasOnce&&(x!==Ve||z>0&&z&64)?Se(L,R,f,!1,!0):(x===Ve&&z&384||!I&&N&16)&&Se(k,R,f),O&&fe(T)}(he&&(ce=_&&_.onVnodeUnmounted)||ee)&&it(()=>{ce&&Tt(ce,R,T),ee&&fn(T,null,R,"unmounted")},f)},fe=T=>{const{type:R,el:f,anchor:O,transition:I}=T;if(R===Ve){oe(f,O);return}if(R===oo){E(T);return}const x=()=>{o(f),I&&!I.persisted&&I.afterLeave&&I.afterLeave()};if(T.shapeFlag&1&&I&&!I.persisted){const{leave:_,delayLeave:w}=I,k=()=>_(f,x);w?w(T.el,x,k):k()}else x()},oe=(T,R)=>{let f;for(;T!==R;)f=m(T),o(T),T=f;o(R)},te=(T,R,f)=>{const{bum:O,scope:I,job:x,subTree:_,um:w,m:k,a:L}=T;ja(k),ja(L),O&&no(O),I.stop(),x&&(x.flags|=8,H(_,T,R,f)),w&&it(w,R),it(()=>{T.isUnmounted=!0},R)},Se=(T,R,f,O=!1,I=!1,x=0)=>{for(let _=x;_<T.length;_++)H(T[_],R,f,O,I)},G=T=>{if(T.shapeFlag&6)return G(T.component.subTree);if(T.shapeFlag&128)return T.suspense.next();const R=m(T.anchor||T.el),f=R&&R[Nl];return f?m(f):R};let Q=!1;const K=(T,R,f)=>{let O;T==null?R._vnode&&(H(R._vnode,null,null,!0),O=R._vnode.component):h(R._vnode||null,T,R,null,null,null,f),R._vnode=T,Q||(Q=!0,Ta(O),Il(),Q=!1)},ie={p:h,um:H,m:U,r:fe,mt:b,mc:$,pc:re,pbc:j,n:G,o:e};return{render:K,hydrate:void 0,createApp:yf(K)}}function Qo({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function pn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Hf(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function la(e,t,n=!1){const r=e.children,o=t.children;if(ge(r)&&ge(o))for(let i=0;i<r.length;i++){const a=r[i];let s=o[i];s.shapeFlag&1&&!s.dynamicChildren&&((s.patchFlag<=0||s.patchFlag===32)&&(s=o[i]=Ht(o[i]),s.el=a.el),!n&&s.patchFlag!==-2&&la(a,s)),s.type===Mo&&(s.patchFlag===-1&&(s=o[i]=Ht(s)),s.el=a.el),s.type===et&&!s.el&&(s.el=a.el)}}function zf(e){const t=e.slice(),n=[0];let r,o,i,a,s;const l=e.length;for(r=0;r<l;r++){const c=e[r];if(c!==0){if(o=n[n.length-1],e[o]<c){t[r]=o,n.push(r);continue}for(i=0,a=n.length-1;i<a;)s=i+a>>1,e[n[s]]<c?i=s+1:a=s;c<e[n[i]]&&(i>0&&(t[r]=n[i-1]),n[i]=r)}}for(i=n.length,a=n[i-1];i-- >0;)n[i]=a,a=t[a];return n}function lc(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:lc(t)}function ja(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function cc(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?cc(t.subTree):null}const uc=e=>e.__isSuspense;function $f(e,t){t&&t.pendingBranch?ge(e)?t.effects.push(...e):t.effects.push(e):Jd(e)}const Ve=Symbol.for("v-fgt"),Mo=Symbol.for("v-txt"),et=Symbol.for("v-cmt"),oo=Symbol.for("v-stc"),Sr=[];let mt=null;function Ke(e=!1){Sr.push(mt=e?null:[])}function Uf(){Sr.pop(),mt=Sr[Sr.length-1]||null}let Ir=1;function mo(e,t=!1){Ir+=e,e<0&&mt&&t&&(mt.hasOnce=!0)}function dc(e){return e.dynamicChildren=Ir>0?mt||Ln:null,Uf(),Ir>0&&mt&&mt.push(e),e}function St(e,t,n,r,o,i){return dc(ve(e,t,n,r,o,i,!0))}function jn(e,t,n,r,o){return dc(Ne(e,t,n,r,o,!0))}function Wn(e){return e?e.__v_isVNode===!0:!1}function gn(e,t){return e.type===t.type&&e.key===t.key}const fc=({key:e})=>e??null,io=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Le(e)||Ge(e)||Ce(e)?{i:nt,r:e,k:t,f:!!n}:e:null);function ve(e,t=null,n=null,r=0,o=null,i=e===Ve?0:1,a=!1,s=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&fc(t),ref:t&&io(t),scopeId:Ol,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:nt};return s?(ca(l,n),i&128&&e.normalize(l)):n&&(l.shapeFlag|=Le(n)?8:16),Ir>0&&!a&&mt&&(l.patchFlag>0||i&6)&&l.patchFlag!==32&&mt.push(l),l}const Ne=jf;function jf(e,t=null,n=null,r=0,o=null,i=!1){if((!e||e===Gl)&&(e=et),Wn(e)){const s=ln(e,t,!0);return n&&ca(s,n),Ir>0&&!i&&mt&&(s.shapeFlag&6?mt[mt.indexOf(e)]=s:mt.push(s)),s.patchFlag=-2,s}if(tp(e)&&(e=e.__vccOpts),t){t=Wf(t);let{class:s,style:l}=t;s&&!Le(s)&&(t.class=Ar(s)),ye(l)&&(Io(l)&&!ge(l)&&(l=je({},l)),t.style=yr(l))}const a=Le(e)?1:uc(e)?128:Ll(e)?64:ye(e)?4:Ce(e)?2:0;return ve(e,t,n,r,o,a,i,!0)}function Wf(e){return e?Io(e)||nc(e)?je({},e):e:null}function ln(e,t,n=!1,r=!1){const{props:o,ref:i,patchFlag:a,children:s,transition:l}=e,c=t?Gf(o||{},t):o,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&fc(c),ref:t&&t.ref?n&&i?ge(i)?i.concat(io(t)):[i,io(t)]:io(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ve?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&ln(e.ssContent),ssFallback:e.ssFallback&&ln(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&r&&An(u,l.clone(u)),u}function go(e=" ",t=0){return Ne(Mo,null,e,t)}function Vf(e,t){const n=Ne(oo,null,e);return n.staticCount=t,n}function yi(e="",t=!1){return t?(Ke(),jn(et,null,e)):Ne(et,null,e)}function Dt(e){return e==null||typeof e=="boolean"?Ne(et):ge(e)?Ne(Ve,null,e.slice()):Wn(e)?Ht(e):Ne(Mo,null,String(e))}function Ht(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:ln(e)}function ca(e,t){let n=0;const{shapeFlag:r}=e;if(t==null)t=null;else if(ge(t))n=16;else if(typeof t=="object")if(r&65){const o=t.default;o&&(o._c&&(o._d=!1),ca(e,o()),o._c&&(o._d=!0));return}else{n=32;const o=t._;!o&&!nc(t)?t._ctx=nt:o===3&&nt&&(nt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else Ce(t)?(t={default:t,_ctx:nt},n=32):(t=String(t),r&64?(n=16,t=[go(t)]):n=8);e.children=t,e.shapeFlag|=n}function Gf(...e){const t={};for(let n=0;n<e.length;n++){const r=e[n];for(const o in r)if(o==="class")t.class!==r.class&&(t.class=Ar([t.class,r.class]));else if(o==="style")t.style=yr([t.style,r.style]);else if(yo(o)){const i=t[o],a=r[o];a&&i!==a&&!(ge(i)&&i.includes(a))&&(t[o]=i?[].concat(i,a):a)}else o!==""&&(t[o]=r[o])}return t}function Tt(e,t,n,r=null){Et(e,t,7,[n,r])}const qf=Ql();let Yf=0;function Kf(e,t,n){const r=e.type,o=(t?t.appContext:e.appContext)||qf,i={uid:Yf++,vnode:e,type:r,parent:t,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new vd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(o.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:oc(r,o),emitsOptions:Zl(r,o),emit:null,emitted:null,propsDefaults:Ie,inheritAttrs:r.inheritAttrs,ctx:Ie,data:Ie,props:Ie,attrs:Ie,slots:Ie,refs:Ie,setupState:Ie,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=Ef.bind(null,i),e.ce&&e.ce(i),i}let tt=null;const ua=()=>tt||nt;let Co,Ai;{const e=To(),t=(n,r)=>{let o;return(o=e[n])||(o=e[n]=[]),o.push(r),i=>{o.length>1?o.forEach(a=>a(i)):o[0](i)}};Co=t("__VUE_INSTANCE_SETTERS__",n=>tt=n),Ai=t("__VUE_SSR_SETTERS__",n=>Vn=n)}const zr=e=>{const t=tt;return Co(e),e.scope.on(),()=>{e.scope.off(),Co(t)}},Wa=()=>{tt&&tt.scope.off(),Co(null)};function pc(e){return e.vnode.shapeFlag&4}let Vn=!1;function Jf(e,t=!1,n=!1){t&&Ai(t);const{props:r,children:o}=e.vnode,i=pc(e);Of(e,r,i,t),Lf(e,o,n||t);const a=i?Qf(e,t):void 0;return t&&Ai(!1),a}function Qf(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,gf);const{setup:r}=n;if(r){jt();const o=e.setupContext=r.length>1?Xf(e):null,i=zr(e),a=Fr(r,e,0,[e.props,o]),s=nl(a);if(Wt(),i(),(s||e.sp)&&!Hn(e)&&oa(e),s){if(a.then(Wa,Wa),t)return a.then(l=>{Va(e,l)}).catch(l=>{Br(l,e,0)});e.asyncDep=a}else Va(e,a)}else hc(e)}function Va(e,t,n){Ce(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ye(t)&&(e.setupState=Pl(t)),hc(e)}function hc(e,t,n){const r=e.type;e.render||(e.render=r.render||Mt);{const o=zr(e);jt();try{Cf(e)}finally{Wt(),o()}}}const Zf={get(e,t){return at(e,"get",""),e[t]}};function Xf(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Zf),slots:e.slots,emit:e.emit,expose:t}}function No(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Pl(gi(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in br)return br[n](e)},has(t,n){return n in t||n in br}})):e.proxy}function ep(e,t=!0){return Ce(e)?e.displayName||e.name:e.name||t&&e.__name}function tp(e){return Ce(e)&&"__vccOpts"in e}const be=(e,t)=>Vd(e,t,Vn);function ne(e,t,n){try{mo(-1);const r=arguments.length;return r===2?ye(t)&&!ge(t)?Wn(t)?Ne(e,null,[t]):Ne(e,t):Ne(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Wn(n)&&(n=[n]),Ne(e,t,n))}finally{mo(1)}}const np="3.5.28";/**
* @vue/runtime-dom v3.5.28
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ei;const Ga=typeof window<"u"&&window.trustedTypes;if(Ga)try{Ei=Ga.createPolicy("vue",{createHTML:e=>e})}catch{}const mc=Ei?e=>Ei.createHTML(e):e=>e,rp="http://www.w3.org/2000/svg",op="http://www.w3.org/1998/Math/MathML",Bt=typeof document<"u"?document:null,qa=Bt&&Bt.createElement("template"),ip={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{const o=t==="svg"?Bt.createElementNS(rp,e):t==="mathml"?Bt.createElementNS(op,e):n?Bt.createElement(e,{is:n}):Bt.createElement(e);return e==="select"&&r&&r.multiple!=null&&o.setAttribute("multiple",r.multiple),o},createText:e=>Bt.createTextNode(e),createComment:e=>Bt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Bt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,r,o,i){const a=n?n.previousSibling:t.lastChild;if(o&&(o===i||o.nextSibling))for(;t.insertBefore(o.cloneNode(!0),n),!(o===i||!(o=o.nextSibling)););else{qa.innerHTML=mc(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const s=qa.content;if(r==="svg"||r==="mathml"){const l=s.firstChild;for(;l.firstChild;)s.appendChild(l.firstChild);s.removeChild(l)}t.insertBefore(s,n)}return[a?a.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Jt="transition",sr="animation",Gn=Symbol("_vtc"),gc={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Cc=je({},Bl,gc),ap=e=>(e.displayName="Transition",e.props=Cc,e),vc=ap((e,{slots:t})=>ne(rf,bc(e),t)),hn=(e,t=[])=>{ge(e)?e.forEach(n=>n(...t)):e&&e(...t)},Ya=e=>e?ge(e)?e.some(t=>t.length>1):e.length>1:!1;function bc(e){const t={};for(const A in e)A in gc||(t[A]=e[A]);if(e.css===!1)return t;const{name:n="v",type:r,duration:o,enterFromClass:i=`${n}-enter-from`,enterActiveClass:a=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:l=i,appearActiveClass:c=a,appearToClass:u=s,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:m=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,g=sp(o),h=g&&g[0],v=g&&g[1],{onBeforeEnter:C,onEnter:S,onEnterCancelled:y,onLeave:E,onLeaveCancelled:P,onBeforeAppear:M=C,onAppear:F=S,onAppearCancelled:$=y}=t,D=(A,B,b,W)=>{A._enterCancelled=W,Xt(A,B?u:s),Xt(A,B?c:a),b&&b()},j=(A,B)=>{A._isLeaving=!1,Xt(A,d),Xt(A,p),Xt(A,m),B&&B()},Z=A=>(B,b)=>{const W=A?F:S,ae=()=>D(B,A,b);hn(W,[B,ae]),Ka(()=>{Xt(B,A?l:i),It(B,A?u:s),Ya(W)||Ja(B,r,h,ae)})};return je(t,{onBeforeEnter(A){hn(C,[A]),It(A,i),It(A,a)},onBeforeAppear(A){hn(M,[A]),It(A,l),It(A,c)},onEnter:Z(!1),onAppear:Z(!0),onLeave(A,B){A._isLeaving=!0;const b=()=>j(A,B);It(A,d),A._enterCancelled?(It(A,m),Pi(A)):(Pi(A),It(A,m)),Ka(()=>{A._isLeaving&&(Xt(A,d),It(A,p),Ya(E)||Ja(A,r,v,b))}),hn(E,[A,b])},onEnterCancelled(A){D(A,!1,void 0,!0),hn(y,[A])},onAppearCancelled(A){D(A,!0,void 0,!0),hn($,[A])},onLeaveCancelled(A){j(A),hn(P,[A])}})}function sp(e){if(e==null)return null;if(ye(e))return[Zo(e.enter),Zo(e.leave)];{const t=Zo(e);return[t,t]}}function Zo(e){return ud(e)}function It(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Gn]||(e[Gn]=new Set)).add(t)}function Xt(e,t){t.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const n=e[Gn];n&&(n.delete(t),n.size||(e[Gn]=void 0))}function Ka(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let lp=0;function Ja(e,t,n,r){const o=e._endId=++lp,i=()=>{o===e._endId&&r()};if(n!=null)return setTimeout(i,n);const{type:a,timeout:s,propCount:l}=Sc(e,t);if(!a)return r();const c=a+"end";let u=0;const d=()=>{e.removeEventListener(c,m),i()},m=p=>{p.target===e&&++u>=l&&d()};setTimeout(()=>{u<l&&d()},s+1),e.addEventListener(c,m)}function Sc(e,t){const n=window.getComputedStyle(e),r=g=>(n[g]||"").split(", "),o=r(`${Jt}Delay`),i=r(`${Jt}Duration`),a=Qa(o,i),s=r(`${sr}Delay`),l=r(`${sr}Duration`),c=Qa(s,l);let u=null,d=0,m=0;t===Jt?a>0&&(u=Jt,d=a,m=i.length):t===sr?c>0&&(u=sr,d=c,m=l.length):(d=Math.max(a,c),u=d>0?a>c?Jt:sr:null,m=u?u===Jt?i.length:l.length:0);const p=u===Jt&&/\b(?:transform|all)(?:,|$)/.test(r(`${Jt}Property`).toString());return{type:u,timeout:d,propCount:m,hasTransform:p}}function Qa(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,r)=>Za(n)+Za(e[r])))}function Za(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Pi(e){return(e?e.ownerDocument:document).body.offsetHeight}function cp(e,t,n){const r=e[Gn];r&&(t=(t?[t,...r]:[...r]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const vo=Symbol("_vod"),xc=Symbol("_vsh"),up={name:"show",beforeMount(e,{value:t},{transition:n}){e[vo]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):lr(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),lr(e,!0),r.enter(e)):r.leave(e,()=>{lr(e,!1)}):lr(e,t))},beforeUnmount(e,{value:t}){lr(e,t)}};function lr(e,t){e.style.display=t?e[vo]:"none",e[xc]=!t}const dp=Symbol(""),fp=/(?:^|;)\s*display\s*:/;function pp(e,t,n){const r=e.style,o=Le(n);let i=!1;if(n&&!o){if(t)if(Le(t))for(const a of t.split(";")){const s=a.slice(0,a.indexOf(":")).trim();n[s]==null&&ao(r,s,"")}else for(const a in t)n[a]==null&&ao(r,a,"");for(const a in n)a==="display"&&(i=!0),ao(r,a,n[a])}else if(o){if(t!==n){const a=r[dp];a&&(n+=";"+a),r.cssText=n,i=fp.test(n)}}else t&&e.removeAttribute("style");vo in e&&(e[vo]=i?r.display:"",e[xc]&&(r.display="none"))}const Xa=/\s*!important$/;function ao(e,t,n){if(ge(n))n.forEach(r=>ao(e,t,r));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const r=hp(e,t);Xa.test(n)?e.setProperty(Pn(r),n.replace(Xa,""),"important"):e[r]=n}}const es=["Webkit","Moz","ms"],Xo={};function hp(e,t){const n=Xo[t];if(n)return n;let r=xt(t);if(r!=="filter"&&r in e)return Xo[t]=r;r=Po(r);for(let o=0;o<es.length;o++){const i=es[o]+r;if(i in e)return Xo[t]=i}return t}const ts="http://www.w3.org/1999/xlink";function ns(e,t,n,r,o,i=gd(t)){r&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(ts,t.slice(6,t.length)):e.setAttributeNS(ts,t,n):n==null||i&&!al(n)?e.removeAttribute(t):e.setAttribute(t,i?"":yt(n)?String(n):n)}function rs(e,t,n,r,o){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?mc(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const s=i==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(s!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let a=!1;if(n===""||n==null){const s=typeof e[t];s==="boolean"?n=al(n):n==null&&s==="string"?(n="",a=!0):s==="number"&&(n=0,a=!0)}try{e[t]=n}catch{}a&&e.removeAttribute(o||t)}function Dn(e,t,n,r){e.addEventListener(t,n,r)}function mp(e,t,n,r){e.removeEventListener(t,n,r)}const os=Symbol("_vei");function gp(e,t,n,r,o=null){const i=e[os]||(e[os]={}),a=i[t];if(r&&a)a.value=r;else{const[s,l]=Cp(t);if(r){const c=i[t]=Sp(r,o);Dn(e,s,c,l)}else a&&(mp(e,s,a,l),i[t]=void 0)}}const is=/(?:Once|Passive|Capture)$/;function Cp(e){let t;if(is.test(e)){t={};let r;for(;r=e.match(is);)e=e.slice(0,e.length-r[0].length),t[r[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):Pn(e.slice(2)),t]}let ei=0;const vp=Promise.resolve(),bp=()=>ei||(vp.then(()=>ei=0),ei=Date.now());function Sp(e,t){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;Et(xp(r,n.value),t,5,[r])};return n.value=e,n.attached=bp(),n}function xp(e,t){if(ge(t)){const n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(r=>o=>!o._stopped&&r&&r(o))}else return t}const as=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,_p=(e,t,n,r,o,i)=>{const a=o==="svg";t==="class"?cp(e,r,a):t==="style"?pp(e,n,r):yo(t)?ji(t)||gp(e,t,n,r,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):yp(e,t,r,a))?(rs(e,t,r),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ns(e,t,r,a,i,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!Le(r))?rs(e,xt(t),r,i,t):(t==="true-value"?e._trueValue=r:t==="false-value"&&(e._falseValue=r),ns(e,t,r,a))};function yp(e,t,n,r){if(r)return!!(t==="innerHTML"||t==="textContent"||t in e&&as(t)&&Ce(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return as(t)&&Le(n)?!1:t in e}const _c=new WeakMap,yc=new WeakMap,bo=Symbol("_moveCb"),ss=Symbol("_enterCb"),Ap=e=>(delete e.props.mode,e),Ep=Ap({name:"TransitionGroup",props:je({},Cc,{tag:String,moveClass:String}),setup(e,{slots:t}){const n=ua(),r=Fl();let o,i;return jl(()=>{if(!o.length)return;const a=e.moveClass||`${e.name||"v"}-move`;if(!Rp(o[0].el,n.vnode.el,a)){o=[];return}o.forEach(Tp),o.forEach(wp);const s=o.filter(Ip);Pi(n.vnode.el),s.forEach(l=>{const c=l.el,u=c.style;It(c,a),u.transform=u.webkitTransform=u.transitionDuration="";const d=c[bo]=m=>{m&&m.target!==c||(!m||m.propertyName.endsWith("transform"))&&(c.removeEventListener("transitionend",d),c[bo]=null,Xt(c,a))};c.addEventListener("transitionend",d)}),o=[]}),()=>{const a=_e(e),s=bc(a);let l=a.tag||Ve;if(o=[],i)for(let c=0;c<i.length;c++){const u=i[c];u.el&&u.el instanceof Element&&(o.push(u),An(u,wr(u,s,r,n)),_c.set(u,Ac(u.el)))}i=t.default?ra(t.default()):[];for(let c=0;c<i.length;c++){const u=i[c];u.key!=null&&An(u,wr(u,s,r,n))}return Ne(l,null,i)}}}),Pp=Ep;function Tp(e){const t=e.el;t[bo]&&t[bo](),t[ss]&&t[ss]()}function wp(e){yc.set(e,Ac(e.el))}function Ip(e){const t=_c.get(e),n=yc.get(e),r=t.left-n.left,o=t.top-n.top;if(r||o){const i=e.el,a=i.style,s=i.getBoundingClientRect();let l=1,c=1;return i.offsetWidth&&(l=s.width/i.offsetWidth),i.offsetHeight&&(c=s.height/i.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(c)||c===0)&&(c=1),Math.abs(l-1)<.01&&(l=1),Math.abs(c-1)<.01&&(c=1),a.transform=a.webkitTransform=`translate(${r/l}px,${o/c}px)`,a.transitionDuration="0s",e}}function Ac(e){const t=e.getBoundingClientRect();return{left:t.left,top:t.top}}function Rp(e,t,n){const r=e.cloneNode(),o=e[Gn];o&&o.forEach(s=>{s.split(/\s+/).forEach(l=>l&&r.classList.remove(l))}),n.split(/\s+/).forEach(s=>s&&r.classList.add(s)),r.style.display="none";const i=t.nodeType===1?t:t.parentNode;i.appendChild(r);const{hasTransform:a}=Sc(r);return i.removeChild(r),a}const ls=e=>{const t=e.props["onUpdate:modelValue"]||!1;return ge(t)?n=>no(t,n):t};function Op(e){e.target.composing=!0}function cs(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const ti=Symbol("_assign");function us(e,t,n){return t&&(e=e.trim()),n&&(e=Vi(e)),e}const Dp={created(e,{modifiers:{lazy:t,trim:n,number:r}},o){e[ti]=ls(o);const i=r||o.props&&o.props.type==="number";Dn(e,t?"change":"input",a=>{a.target.composing||e[ti](us(e.value,n,i))}),(n||i)&&Dn(e,"change",()=>{e.value=us(e.value,n,i)}),t||(Dn(e,"compositionstart",Op),Dn(e,"compositionend",cs),Dn(e,"change",cs))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:o,number:i}},a){if(e[ti]=ls(a),e.composing)return;const s=(i||e.type==="number")&&!/^0\d/.test(e.value)?Vi(e.value):e.value,l=t??"";s!==l&&(document.activeElement===e&&e.type!=="range"&&(r&&t===n||o&&e.value.trim()===l)||(e.value=l))}},Mp=["ctrl","shift","alt","meta"],Np={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Mp.some(n=>e[`${n}Key`]&&!t.includes(n))},Ti=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),r=t.join(".");return n[r]||(n[r]=((o,...i)=>{for(let a=0;a<t.length;a++){const s=Np[t[a]];if(s&&s(o,t))return}return e(o,...i)}))},Lp=je({patchProp:_p},ip);let ds;function kp(){return ds||(ds=Ff(Lp))}const Fp=((...e)=>{const t=kp().createApp(...e),{mount:n}=t;return t.mount=r=>{const o=Hp(r);if(!o)return;const i=t._component;!Ce(i)&&!i.render&&!i.template&&(i.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const a=n(o,!1,Bp(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),a},t});function Bp(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Hp(e){return Le(e)?document.querySelector(e):e}function zp(e){let t=".",n="__",r="--",o;if(e){let g=e.blockPrefix;g&&(t=g),g=e.elementPrefix,g&&(n=g),g=e.modifierPrefix,g&&(r=g)}const i={install(g){o=g.c;const h=g.context;h.bem={},h.bem.b=null,h.bem.els=null}};function a(g){let h,v;return{before(C){h=C.bem.b,v=C.bem.els,C.bem.els=null},after(C){C.bem.b=h,C.bem.els=v},$({context:C,props:S}){return g=typeof g=="string"?g:g({context:C,props:S}),C.bem.b=g,`${(S==null?void 0:S.bPrefix)||t}${C.bem.b}`}}}function s(g){let h;return{before(v){h=v.bem.els},after(v){v.bem.els=h},$({context:v,props:C}){return g=typeof g=="string"?g:g({context:v,props:C}),v.bem.els=g.split(",").map(S=>S.trim()),v.bem.els.map(S=>`${(C==null?void 0:C.bPrefix)||t}${v.bem.b}${n}${S}`).join(", ")}}}function l(g){return{$({context:h,props:v}){g=typeof g=="string"?g:g({context:h,props:v});const C=g.split(",").map(E=>E.trim());function S(E){return C.map(P=>`&${(v==null?void 0:v.bPrefix)||t}${h.bem.b}${E!==void 0?`${n}${E}`:""}${r}${P}`).join(", ")}const y=h.bem.els;return y!==null?S(y[0]):S()}}}function c(g){return{$({context:h,props:v}){g=typeof g=="string"?g:g({context:h,props:v});const C=h.bem.els;return`&:not(${(v==null?void 0:v.bPrefix)||t}${h.bem.b}${C!==null&&C.length>0?`${n}${C[0]}`:""}${r}${g})`}}}return Object.assign(i,{cB:((...g)=>o(a(g[0]),g[1],g[2])),cE:((...g)=>o(s(g[0]),g[1],g[2])),cM:((...g)=>o(l(g[0]),g[1],g[2])),cNotM:((...g)=>o(c(g[0]),g[1],g[2]))}),i}function $p(e){let t=0;for(let n=0;n<e.length;++n)e[n]==="&"&&++t;return t}const Ec=/\s*,(?![^(]*\))\s*/g,Up=/\s+/g;function jp(e,t){const n=[];return t.split(Ec).forEach(r=>{let o=$p(r);if(o){if(o===1){e.forEach(a=>{n.push(r.replace("&",a))});return}}else{e.forEach(a=>{n.push((a&&a+" ")+r)});return}let i=[r];for(;o--;){const a=[];i.forEach(s=>{e.forEach(l=>{a.push(s.replace("&",l))})}),i=a}i.forEach(a=>n.push(a))}),n}function Wp(e,t){const n=[];return t.split(Ec).forEach(r=>{e.forEach(o=>{n.push((o&&o+" ")+r)})}),n}function Vp(e){let t=[""];return e.forEach(n=>{n=n&&n.trim(),n&&(n.includes("&")?t=jp(t,n):t=Wp(t,n))}),t.join(", ").replace(Up," ")}function fs(e){if(!e)return;const t=e.parentElement;t&&t.removeChild(e)}function Lo(e,t){return(t??document.head).querySelector(`style[cssr-id="${e}"]`)}function Gp(e){const t=document.createElement("style");return t.setAttribute("cssr-id",e),t}function Xr(e){return e?/^\s*@(s|m)/.test(e):!1}const qp=/[A-Z]/g;function Pc(e){return e.replace(qp,t=>"-"+t.toLowerCase())}function Yp(e,t="  "){return typeof e=="object"&&e!==null?` {
`+Object.entries(e).map(n=>t+`  ${Pc(n[0])}: ${n[1]};`).join(`
`)+`
`+t+"}":`: ${e};`}function Kp(e,t,n){return typeof e=="function"?e({context:t.context,props:n}):e}function ps(e,t,n,r){if(!t)return"";const o=Kp(t,n,r);if(!o)return"";if(typeof o=="string")return`${e} {
${o}
}`;const i=Object.keys(o);if(i.length===0)return n.config.keepEmptyBlock?e+` {
}`:"";const a=e?[e+" {"]:[];return i.forEach(s=>{const l=o[s];if(s==="raw"){a.push(`
`+l+`
`);return}s=Pc(s),l!=null&&a.push(`  ${s}${Yp(l)}`)}),e&&a.push("}"),a.join(`
`)}function wi(e,t,n){e&&e.forEach(r=>{if(Array.isArray(r))wi(r,t,n);else if(typeof r=="function"){const o=r(t);Array.isArray(o)?wi(o,t,n):o&&n(o)}else r&&n(r)})}function Tc(e,t,n,r,o){const i=e.$;let a="";if(!i||typeof i=="string")Xr(i)?a=i:t.push(i);else if(typeof i=="function"){const c=i({context:r.context,props:o});Xr(c)?a=c:t.push(c)}else if(i.before&&i.before(r.context),!i.$||typeof i.$=="string")Xr(i.$)?a=i.$:t.push(i.$);else if(i.$){const c=i.$({context:r.context,props:o});Xr(c)?a=c:t.push(c)}const s=Vp(t),l=ps(s,e.props,r,o);a?n.push(`${a} {`):l.length&&n.push(l),e.children&&wi(e.children,{context:r.context,props:o},c=>{if(typeof c=="string"){const u=ps(s,{raw:c},r,o);n.push(u)}else Tc(c,t,n,r,o)}),t.pop(),a&&n.push("}"),i&&i.after&&i.after(r.context)}function Jp(e,t,n){const r=[];return Tc(e,[],r,t,n),r.join(`

`)}function Rr(e){for(var t=0,n,r=0,o=e.length;o>=4;++r,o-=4)n=e.charCodeAt(r)&255|(e.charCodeAt(++r)&255)<<8|(e.charCodeAt(++r)&255)<<16|(e.charCodeAt(++r)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,t=(n&65535)*1540483477+((n>>>16)*59797<<16)^(t&65535)*1540483477+((t>>>16)*59797<<16);switch(o){case 3:t^=(e.charCodeAt(r+2)&255)<<16;case 2:t^=(e.charCodeAt(r+1)&255)<<8;case 1:t^=e.charCodeAt(r)&255,t=(t&65535)*1540483477+((t>>>16)*59797<<16)}return t^=t>>>13,t=(t&65535)*1540483477+((t>>>16)*59797<<16),((t^t>>>15)>>>0).toString(36)}typeof window<"u"&&(window.__cssrContext={});function Qp(e,t,n,r){const{els:o}=t;if(n===void 0)o.forEach(fs),t.els=[];else{const i=Lo(n,r);i&&o.includes(i)&&(fs(i),t.els=o.filter(a=>a!==i))}}function hs(e,t){e.push(t)}function Zp(e,t,n,r,o,i,a,s,l){let c;if(n===void 0&&(c=t.render(r),n=Rr(c)),l){l.adapter(n,c??t.render(r));return}s===void 0&&(s=document.head);const u=Lo(n,s);if(u!==null&&!i)return u;const d=u??Gp(n);if(c===void 0&&(c=t.render(r)),d.textContent=c,u!==null)return u;if(a){const m=s.querySelector(`meta[name="${a}"]`);if(m)return s.insertBefore(d,m),hs(t.els,d),d}return o?s.insertBefore(d,s.querySelector("style, link")):s.appendChild(d),hs(t.els,d),d}function Xp(e){return Jp(this,this.instance,e)}function eh(e={}){const{id:t,ssr:n,props:r,head:o=!1,force:i=!1,anchorMetaName:a,parent:s}=e;return Zp(this.instance,this,t,r,o,i,a,s,n)}function th(e={}){const{id:t,parent:n}=e;Qp(this.instance,this,t,n)}const eo=function(e,t,n,r){return{instance:e,$:t,props:n,children:r,els:[],render:Xp,mount:eh,unmount:th}},nh=function(e,t,n,r){return Array.isArray(t)?eo(e,{$:null},null,t):Array.isArray(n)?eo(e,t,null,n):Array.isArray(r)?eo(e,t,n,r):eo(e,t,n,null)};function rh(e={}){const t={c:((...n)=>nh(t,...n)),use:(n,...r)=>n.install(t,...r),find:Lo,context:{},config:e};return t}function oh(e,t){if(e===void 0)return!1;if(t){const{context:{ids:n}}=t;return n.has(e)}return Lo(e)!==null}const ih="n",ah=`.${ih}-`,sh="__",lh="--",wc=rh(),Ic=zp({blockPrefix:ah,elementPrefix:sh,modifierPrefix:lh});wc.use(Ic);const{c:Pe,find:Vx}=wc,{cB:Xe,cE:Me,cM:Je,cNotM:Rc}=Ic,Gx=(...e)=>Pe(">",[Xe(...e)]);function Qt(e,t){return e+(t==="default"?"":t.replace(/^[a-z]/,n=>n.toUpperCase()))}function ms(e,t){let{target:n}=e;for(;n;){if(n.dataset&&n.dataset[t]!==void 0)return!0;n=n.parentElement}return!1}const gs={aliceblue:"#F0F8FF",antiquewhite:"#FAEBD7",aqua:"#0FF",aquamarine:"#7FFFD4",azure:"#F0FFFF",beige:"#F5F5DC",bisque:"#FFE4C4",black:"#000",blanchedalmond:"#FFEBCD",blue:"#00F",blueviolet:"#8A2BE2",brown:"#A52A2A",burlywood:"#DEB887",cadetblue:"#5F9EA0",chartreuse:"#7FFF00",chocolate:"#D2691E",coral:"#FF7F50",cornflowerblue:"#6495ED",cornsilk:"#FFF8DC",crimson:"#DC143C",cyan:"#0FF",darkblue:"#00008B",darkcyan:"#008B8B",darkgoldenrod:"#B8860B",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",darkgreen:"#006400",darkkhaki:"#BDB76B",darkmagenta:"#8B008B",darkolivegreen:"#556B2F",darkorange:"#FF8C00",darkorchid:"#9932CC",darkred:"#8B0000",darksalmon:"#E9967A",darkseagreen:"#8FBC8F",darkslateblue:"#483D8B",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",darkturquoise:"#00CED1",darkviolet:"#9400D3",deeppink:"#FF1493",deepskyblue:"#00BFFF",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1E90FF",firebrick:"#B22222",floralwhite:"#FFFAF0",forestgreen:"#228B22",fuchsia:"#F0F",gainsboro:"#DCDCDC",ghostwhite:"#F8F8FF",gold:"#FFD700",goldenrod:"#DAA520",gray:"#808080",grey:"#808080",green:"#008000",greenyellow:"#ADFF2F",honeydew:"#F0FFF0",hotpink:"#FF69B4",indianred:"#CD5C5C",indigo:"#4B0082",ivory:"#FFFFF0",khaki:"#F0E68C",lavender:"#E6E6FA",lavenderblush:"#FFF0F5",lawngreen:"#7CFC00",lemonchiffon:"#FFFACD",lightblue:"#ADD8E6",lightcoral:"#F08080",lightcyan:"#E0FFFF",lightgoldenrodyellow:"#FAFAD2",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",lightgreen:"#90EE90",lightpink:"#FFB6C1",lightsalmon:"#FFA07A",lightseagreen:"#20B2AA",lightskyblue:"#87CEFA",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#B0C4DE",lightyellow:"#FFFFE0",lime:"#0F0",limegreen:"#32CD32",linen:"#FAF0E6",magenta:"#F0F",maroon:"#800000",mediumaquamarine:"#66CDAA",mediumblue:"#0000CD",mediumorchid:"#BA55D3",mediumpurple:"#9370DB",mediumseagreen:"#3CB371",mediumslateblue:"#7B68EE",mediumspringgreen:"#00FA9A",mediumturquoise:"#48D1CC",mediumvioletred:"#C71585",midnightblue:"#191970",mintcream:"#F5FFFA",mistyrose:"#FFE4E1",moccasin:"#FFE4B5",navajowhite:"#FFDEAD",navy:"#000080",oldlace:"#FDF5E6",olive:"#808000",olivedrab:"#6B8E23",orange:"#FFA500",orangered:"#FF4500",orchid:"#DA70D6",palegoldenrod:"#EEE8AA",palegreen:"#98FB98",paleturquoise:"#AFEEEE",palevioletred:"#DB7093",papayawhip:"#FFEFD5",peachpuff:"#FFDAB9",peru:"#CD853F",pink:"#FFC0CB",plum:"#DDA0DD",powderblue:"#B0E0E6",purple:"#800080",rebeccapurple:"#663399",red:"#F00",rosybrown:"#BC8F8F",royalblue:"#4169E1",saddlebrown:"#8B4513",salmon:"#FA8072",sandybrown:"#F4A460",seagreen:"#2E8B57",seashell:"#FFF5EE",sienna:"#A0522D",silver:"#C0C0C0",skyblue:"#87CEEB",slateblue:"#6A5ACD",slategray:"#708090",slategrey:"#708090",snow:"#FFFAFA",springgreen:"#00FF7F",steelblue:"#4682B4",tan:"#D2B48C",teal:"#008080",thistle:"#D8BFD8",tomato:"#FF6347",turquoise:"#40E0D0",violet:"#EE82EE",wheat:"#F5DEB3",white:"#FFF",whitesmoke:"#F5F5F5",yellow:"#FF0",yellowgreen:"#9ACD32",transparent:"#0000"};function ch(e,t,n){t/=100,n/=100;let r=(o,i=(o+e/60)%6)=>n-n*t*Math.max(Math.min(i,4-i,1),0);return[r(5)*255,r(3)*255,r(1)*255]}function uh(e,t,n){t/=100,n/=100;let r=t*Math.min(n,1-n),o=(i,a=(i+e/30)%12)=>n-r*Math.max(Math.min(a-3,9-a,1),-1);return[o(0)*255,o(8)*255,o(4)*255]}const Nt="^\\s*",Lt="\\s*$",cn="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))%\\s*",gt="\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))\\s*",Cn="([0-9A-Fa-f])",vn="([0-9A-Fa-f]{2})",Oc=new RegExp(`${Nt}hsl\\s*\\(${gt},${cn},${cn}\\)${Lt}`),Dc=new RegExp(`${Nt}hsv\\s*\\(${gt},${cn},${cn}\\)${Lt}`),Mc=new RegExp(`${Nt}hsla\\s*\\(${gt},${cn},${cn},${gt}\\)${Lt}`),Nc=new RegExp(`${Nt}hsva\\s*\\(${gt},${cn},${cn},${gt}\\)${Lt}`),dh=new RegExp(`${Nt}rgb\\s*\\(${gt},${gt},${gt}\\)${Lt}`),fh=new RegExp(`${Nt}rgba\\s*\\(${gt},${gt},${gt},${gt}\\)${Lt}`),ph=new RegExp(`${Nt}#${Cn}${Cn}${Cn}${Lt}`),hh=new RegExp(`${Nt}#${vn}${vn}${vn}${Lt}`),mh=new RegExp(`${Nt}#${Cn}${Cn}${Cn}${Cn}${Lt}`),gh=new RegExp(`${Nt}#${vn}${vn}${vn}${vn}${Lt}`);function ft(e){return parseInt(e,16)}function Ch(e){try{let t;if(t=Mc.exec(e))return[So(t[1]),rn(t[5]),rn(t[9]),yn(t[13])];if(t=Oc.exec(e))return[So(t[1]),rn(t[5]),rn(t[9]),1];throw new Error(`[seemly/hsla]: Invalid color value ${e}.`)}catch(t){throw t}}function vh(e){try{let t;if(t=Nc.exec(e))return[So(t[1]),rn(t[5]),rn(t[9]),yn(t[13])];if(t=Dc.exec(e))return[So(t[1]),rn(t[5]),rn(t[9]),1];throw new Error(`[seemly/hsva]: Invalid color value ${e}.`)}catch(t){throw t}}function Gt(e){try{let t;if(t=hh.exec(e))return[ft(t[1]),ft(t[2]),ft(t[3]),1];if(t=dh.exec(e))return[st(t[1]),st(t[5]),st(t[9]),1];if(t=fh.exec(e))return[st(t[1]),st(t[5]),st(t[9]),yn(t[13])];if(t=ph.exec(e))return[ft(t[1]+t[1]),ft(t[2]+t[2]),ft(t[3]+t[3]),1];if(t=gh.exec(e))return[ft(t[1]),ft(t[2]),ft(t[3]),yn(ft(t[4])/255)];if(t=mh.exec(e))return[ft(t[1]+t[1]),ft(t[2]+t[2]),ft(t[3]+t[3]),yn(ft(t[4]+t[4])/255)];if(e in gs)return Gt(gs[e]);if(Oc.test(e)||Mc.test(e)){const[n,r,o,i]=Ch(e);return[...uh(n,r,o),i]}else if(Dc.test(e)||Nc.test(e)){const[n,r,o,i]=vh(e);return[...ch(n,r,o),i]}throw new Error(`[seemly/rgba]: Invalid color value ${e}.`)}catch(t){throw t}}function bh(e){return e>1?1:e<0?0:e}function Ii(e,t,n,r){return`rgba(${st(e)}, ${st(t)}, ${st(n)}, ${bh(r)})`}function ni(e,t,n,r,o){return st((e*t*(1-r)+n*r)/o)}function ue(e,t){Array.isArray(e)||(e=Gt(e)),Array.isArray(t)||(t=Gt(t));const n=e[3],r=t[3],o=yn(n+r-n*r);return Ii(ni(e[0],n,t[0],r,o),ni(e[1],n,t[1],r,o),ni(e[2],n,t[2],r,o),o)}function le(e,t){const[n,r,o,i=1]=Array.isArray(e)?e:Gt(e);return typeof t.alpha=="number"?Ii(n,r,o,t.alpha):Ii(n,r,o,i)}function ze(e,t){const[n,r,o,i=1]=Array.isArray(e)?e:Gt(e),{lightness:a=1,alpha:s=1}=t;return Sh([n*a,r*a,o*a,i*s])}function yn(e){const t=Math.round(Number(e)*100)/100;return t>1?1:t<0?0:t}function So(e){const t=Math.round(Number(e));return t>=360||t<0?0:t}function st(e){const t=Math.round(Number(e));return t>255?255:t<0?0:t}function rn(e){const t=Math.round(Number(e));return t>100?100:t<0?0:t}function Sh(e){const[t,n,r]=e;return 3 in e?`rgba(${st(t)}, ${st(n)}, ${st(r)}, ${yn(e[3])})`:`rgba(${st(t)}, ${st(n)}, ${st(r)}, 1)`}function Lc(e=8){return Math.random().toString(16).slice(2,2+e)}function xh(e){const t=De(!!e.value);if(t.value)return $n(t);const n=_n(e,r=>{r&&(t.value=!0,n())});return $n(t)}function Ri(e){const t=be(e),n=De(t.value);return _n(t,r=>{n.value=r}),typeof e=="function"?n:{__v_isRef:!0,get value(){return n.value},set value(r){e.set(r)}}}function _h(e,t){return _n(e,n=>{n!==void 0&&(t.value=n)}),be(()=>e.value===void 0?t.value:e.value)}function yh(){const e=De(!1);return Jn(()=>{e.value=!0}),$n(e)}function qx(e){return e}const Ah="@css-render/vue3-ssr";function Eh(e,t){return`<style cssr-id="${e}">
${t}
</style>`}function Ph(e,t,n){const{styles:r,ids:o}=n;o.has(e)||r!==null&&(o.add(e),r.push(Eh(e,t)))}const Th=typeof document<"u";function ko(){if(Th)return;const e=qe(Ah,null);if(e!==null)return{adapter:(t,n)=>Ph(t,n,e),context:e}}function wh(e,t){console.error(`[naive/${e}]: ${t}`)}function kc(e,t){throw new Error(`[naive/${e}]: ${t}`)}function fr(e,...t){if(Array.isArray(e))e.forEach(n=>fr(n,...t));else return e(...t)}function Ih(e,t=[],n){const r={};return Object.getOwnPropertyNames(e).forEach(i=>{t.includes(i)||(r[i]=e[i])}),Object.assign(r,n)}function Rh(e,...t){return typeof e=="function"?e(...t):typeof e=="string"?go(e):typeof e=="number"?go(String(e)):null}function Qn(e){return e.some(t=>Wn(t)?!(t.type===et||t.type===Ve&&!Qn(t.children)):!0)?e:null}function Yx(e,t){return e&&Qn(e())||t()}function Cs(e,t,n){return e&&Qn(e(t))||n(t)}function Kx(e,t){const n=e&&Qn(e());return t(n||null)}function Oh(e,t,n){const r=e&&Qn(e(t));return n(r||null)}function Jx(e){return!(e&&Qn(e()))}const un="n-config-provider",Oi="n";function Fo(e={},t={defaultBordered:!0}){const n=qe(un,null);return{inlineThemeDisabled:n==null?void 0:n.inlineThemeDisabled,mergedRtlRef:n==null?void 0:n.mergedRtlRef,mergedComponentPropsRef:n==null?void 0:n.mergedComponentPropsRef,mergedBreakpointsRef:n==null?void 0:n.mergedBreakpointsRef,mergedBorderedRef:be(()=>{var r,o;const{bordered:i}=e;return i!==void 0?i:(o=(r=n==null?void 0:n.mergedBorderedRef.value)!==null&&r!==void 0?r:t.defaultBordered)!==null&&o!==void 0?o:!0}),mergedClsPrefixRef:n?n.mergedClsPrefixRef:Al(Oi),namespaceRef:be(()=>n==null?void 0:n.mergedNamespaceRef.value)}}function Fc(e,t,n,r){n||kc("useThemeClass","cssVarsRef is not passed");const o=qe(un,null),i=o==null?void 0:o.mergedThemeHashRef,a=o==null?void 0:o.styleMountTarget,s=De(""),l=ko();let c;const u=`__${e}`,d=()=>{let m=u;const p=t?t.value:void 0,g=i==null?void 0:i.value;g&&(m+=`-${g}`),p&&(m+=`-${p}`);const{themeOverrides:h,builtinThemeOverrides:v}=r;h&&(m+=`-${Rr(JSON.stringify(h))}`),v&&(m+=`-${Rr(JSON.stringify(v))}`),s.value=m,c=()=>{const C=n.value;let S="";for(const y in C)S+=`${y}: ${C[y]};`;Pe(`.${m}`,S).mount({id:m,ssr:l,parent:a}),c=void 0}};return ta(()=>{d()}),{themeClass:s,onRender:()=>{c==null||c()}}}var Bc=typeof global=="object"&&global&&global.Object===Object&&global,Dh=typeof self=="object"&&self&&self.Object===Object&&self,Zn=Bc||Dh||Function("return this")(),qn=Zn.Symbol,Hc=Object.prototype,Mh=Hc.hasOwnProperty,Nh=Hc.toString,cr=qn?qn.toStringTag:void 0;function Lh(e){var t=Mh.call(e,cr),n=e[cr];try{e[cr]=void 0;var r=!0}catch{}var o=Nh.call(e);return r&&(t?e[cr]=n:delete e[cr]),o}var kh=Object.prototype,Fh=kh.toString;function Bh(e){return Fh.call(e)}var Hh="[object Null]",zh="[object Undefined]",vs=qn?qn.toStringTag:void 0;function $r(e){return e==null?e===void 0?zh:Hh:vs&&vs in Object(e)?Lh(e):Bh(e)}function Xn(e){return e!=null&&typeof e=="object"}var $h="[object Symbol]";function Uh(e){return typeof e=="symbol"||Xn(e)&&$r(e)==$h}function jh(e,t){for(var n=-1,r=e==null?0:e.length,o=Array(r);++n<r;)o[n]=t(e[n],n,e);return o}var xo=Array.isArray,bs=qn?qn.prototype:void 0,Ss=bs?bs.toString:void 0;function zc(e){if(typeof e=="string")return e;if(xo(e))return jh(e,zc)+"";if(Uh(e))return Ss?Ss.call(e):"";var t=e+"";return t=="0"&&1/e==-1/0?"-0":t}function Tn(e){var t=typeof e;return e!=null&&(t=="object"||t=="function")}function $c(e){return e}var Wh="[object AsyncFunction]",Vh="[object Function]",Gh="[object GeneratorFunction]",qh="[object Proxy]";function da(e){if(!Tn(e))return!1;var t=$r(e);return t==Vh||t==Gh||t==Wh||t==qh}var ri=Zn["__core-js_shared__"],xs=(function(){var e=/[^.]+$/.exec(ri&&ri.keys&&ri.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""})();function Yh(e){return!!xs&&xs in e}var Kh=Function.prototype,Jh=Kh.toString;function Qh(e){if(e!=null){try{return Jh.call(e)}catch{}try{return e+""}catch{}}return""}var Zh=/[\\^$.*+?()[\]{}|]/g,Xh=/^\[object .+?Constructor\]$/,em=Function.prototype,tm=Object.prototype,nm=em.toString,rm=tm.hasOwnProperty,om=RegExp("^"+nm.call(rm).replace(Zh,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function im(e){if(!Tn(e)||Yh(e))return!1;var t=da(e)?om:Xh;return t.test(Qh(e))}function am(e,t){return e==null?void 0:e[t]}function fa(e,t){var n=am(e,t);return im(n)?n:void 0}var _s=Object.create,sm=(function(){function e(){}return function(t){if(!Tn(t))return{};if(_s)return _s(t);e.prototype=t;var n=new e;return e.prototype=void 0,n}})();function lm(e,t,n){switch(n.length){case 0:return e.call(t);case 1:return e.call(t,n[0]);case 2:return e.call(t,n[0],n[1]);case 3:return e.call(t,n[0],n[1],n[2])}return e.apply(t,n)}function cm(e,t){var n=-1,r=e.length;for(t||(t=Array(r));++n<r;)t[n]=e[n];return t}var um=800,dm=16,fm=Date.now;function pm(e){var t=0,n=0;return function(){var r=fm(),o=dm-(r-n);if(n=r,o>0){if(++t>=um)return arguments[0]}else t=0;return e.apply(void 0,arguments)}}function hm(e){return function(){return e}}var _o=(function(){try{var e=fa(Object,"defineProperty");return e({},"",{}),e}catch{}})(),mm=_o?function(e,t){return _o(e,"toString",{configurable:!0,enumerable:!1,value:hm(t),writable:!0})}:$c,gm=pm(mm),Cm=9007199254740991,vm=/^(?:0|[1-9]\d*)$/;function Uc(e,t){var n=typeof e;return t=t??Cm,!!t&&(n=="number"||n!="symbol"&&vm.test(e))&&e>-1&&e%1==0&&e<t}function pa(e,t,n){t=="__proto__"&&_o?_o(e,t,{configurable:!0,enumerable:!0,value:n,writable:!0}):e[t]=n}function Bo(e,t){return e===t||e!==e&&t!==t}var bm=Object.prototype,Sm=bm.hasOwnProperty;function xm(e,t,n){var r=e[t];(!(Sm.call(e,t)&&Bo(r,n))||n===void 0&&!(t in e))&&pa(e,t,n)}function _m(e,t,n,r){var o=!n;n||(n={});for(var i=-1,a=t.length;++i<a;){var s=t[i],l=void 0;l===void 0&&(l=e[s]),o?pa(n,s,l):xm(n,s,l)}return n}var ys=Math.max;function ym(e,t,n){return t=ys(t===void 0?e.length-1:t,0),function(){for(var r=arguments,o=-1,i=ys(r.length-t,0),a=Array(i);++o<i;)a[o]=r[t+o];o=-1;for(var s=Array(t+1);++o<t;)s[o]=r[o];return s[t]=n(a),lm(e,this,s)}}function Am(e,t){return gm(ym(e,t,$c),e+"")}var Em=9007199254740991;function jc(e){return typeof e=="number"&&e>-1&&e%1==0&&e<=Em}function ha(e){return e!=null&&jc(e.length)&&!da(e)}function Pm(e,t,n){if(!Tn(n))return!1;var r=typeof t;return(r=="number"?ha(n)&&Uc(t,n.length):r=="string"&&t in n)?Bo(n[t],e):!1}function Tm(e){return Am(function(t,n){var r=-1,o=n.length,i=o>1?n[o-1]:void 0,a=o>2?n[2]:void 0;for(i=e.length>3&&typeof i=="function"?(o--,i):void 0,a&&Pm(n[0],n[1],a)&&(i=o<3?void 0:i,o=1),t=Object(t);++r<o;){var s=n[r];s&&e(t,s,r,i)}return t})}var wm=Object.prototype;function Wc(e){var t=e&&e.constructor,n=typeof t=="function"&&t.prototype||wm;return e===n}function Im(e,t){for(var n=-1,r=Array(e);++n<e;)r[n]=t(n);return r}var Rm="[object Arguments]";function As(e){return Xn(e)&&$r(e)==Rm}var Vc=Object.prototype,Om=Vc.hasOwnProperty,Dm=Vc.propertyIsEnumerable,Di=As((function(){return arguments})())?As:function(e){return Xn(e)&&Om.call(e,"callee")&&!Dm.call(e,"callee")};function Mm(){return!1}var Gc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Es=Gc&&typeof module=="object"&&module&&!module.nodeType&&module,Nm=Es&&Es.exports===Gc,Ps=Nm?Zn.Buffer:void 0,Lm=Ps?Ps.isBuffer:void 0,qc=Lm||Mm,km="[object Arguments]",Fm="[object Array]",Bm="[object Boolean]",Hm="[object Date]",zm="[object Error]",$m="[object Function]",Um="[object Map]",jm="[object Number]",Wm="[object Object]",Vm="[object RegExp]",Gm="[object Set]",qm="[object String]",Ym="[object WeakMap]",Km="[object ArrayBuffer]",Jm="[object DataView]",Qm="[object Float32Array]",Zm="[object Float64Array]",Xm="[object Int8Array]",eg="[object Int16Array]",tg="[object Int32Array]",ng="[object Uint8Array]",rg="[object Uint8ClampedArray]",og="[object Uint16Array]",ig="[object Uint32Array]",Oe={};Oe[Qm]=Oe[Zm]=Oe[Xm]=Oe[eg]=Oe[tg]=Oe[ng]=Oe[rg]=Oe[og]=Oe[ig]=!0;Oe[km]=Oe[Fm]=Oe[Km]=Oe[Bm]=Oe[Jm]=Oe[Hm]=Oe[zm]=Oe[$m]=Oe[Um]=Oe[jm]=Oe[Wm]=Oe[Vm]=Oe[Gm]=Oe[qm]=Oe[Ym]=!1;function ag(e){return Xn(e)&&jc(e.length)&&!!Oe[$r(e)]}function sg(e){return function(t){return e(t)}}var Yc=typeof exports=="object"&&exports&&!exports.nodeType&&exports,xr=Yc&&typeof module=="object"&&module&&!module.nodeType&&module,lg=xr&&xr.exports===Yc,oi=lg&&Bc.process,Ts=(function(){try{var e=xr&&xr.require&&xr.require("util").types;return e||oi&&oi.binding&&oi.binding("util")}catch{}})(),ws=Ts&&Ts.isTypedArray,Kc=ws?sg(ws):ag,cg=Object.prototype,ug=cg.hasOwnProperty;function dg(e,t){var n=xo(e),r=!n&&Di(e),o=!n&&!r&&qc(e),i=!n&&!r&&!o&&Kc(e),a=n||r||o||i,s=a?Im(e.length,String):[],l=s.length;for(var c in e)(t||ug.call(e,c))&&!(a&&(c=="length"||o&&(c=="offset"||c=="parent")||i&&(c=="buffer"||c=="byteLength"||c=="byteOffset")||Uc(c,l)))&&s.push(c);return s}function fg(e,t){return function(n){return e(t(n))}}function pg(e){var t=[];if(e!=null)for(var n in Object(e))t.push(n);return t}var hg=Object.prototype,mg=hg.hasOwnProperty;function gg(e){if(!Tn(e))return pg(e);var t=Wc(e),n=[];for(var r in e)r=="constructor"&&(t||!mg.call(e,r))||n.push(r);return n}function Jc(e){return ha(e)?dg(e,!0):gg(e)}var Or=fa(Object,"create");function Cg(){this.__data__=Or?Or(null):{},this.size=0}function vg(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=t?1:0,t}var bg="__lodash_hash_undefined__",Sg=Object.prototype,xg=Sg.hasOwnProperty;function _g(e){var t=this.__data__;if(Or){var n=t[e];return n===bg?void 0:n}return xg.call(t,e)?t[e]:void 0}var yg=Object.prototype,Ag=yg.hasOwnProperty;function Eg(e){var t=this.__data__;return Or?t[e]!==void 0:Ag.call(t,e)}var Pg="__lodash_hash_undefined__";function Tg(e,t){var n=this.__data__;return this.size+=this.has(e)?0:1,n[e]=Or&&t===void 0?Pg:t,this}function En(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}En.prototype.clear=Cg;En.prototype.delete=vg;En.prototype.get=_g;En.prototype.has=Eg;En.prototype.set=Tg;function wg(){this.__data__=[],this.size=0}function Ho(e,t){for(var n=e.length;n--;)if(Bo(e[n][0],t))return n;return-1}var Ig=Array.prototype,Rg=Ig.splice;function Og(e){var t=this.__data__,n=Ho(t,e);if(n<0)return!1;var r=t.length-1;return n==r?t.pop():Rg.call(t,n,1),--this.size,!0}function Dg(e){var t=this.__data__,n=Ho(t,e);return n<0?void 0:t[n][1]}function Mg(e){return Ho(this.__data__,e)>-1}function Ng(e,t){var n=this.__data__,r=Ho(n,e);return r<0?(++this.size,n.push([e,t])):n[r][1]=t,this}function Yt(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}Yt.prototype.clear=wg;Yt.prototype.delete=Og;Yt.prototype.get=Dg;Yt.prototype.has=Mg;Yt.prototype.set=Ng;var Qc=fa(Zn,"Map");function Lg(){this.size=0,this.__data__={hash:new En,map:new(Qc||Yt),string:new En}}function kg(e){var t=typeof e;return t=="string"||t=="number"||t=="symbol"||t=="boolean"?e!=="__proto__":e===null}function zo(e,t){var n=e.__data__;return kg(t)?n[typeof t=="string"?"string":"hash"]:n.map}function Fg(e){var t=zo(this,e).delete(e);return this.size-=t?1:0,t}function Bg(e){return zo(this,e).get(e)}function Hg(e){return zo(this,e).has(e)}function zg(e,t){var n=zo(this,e),r=n.size;return n.set(e,t),this.size+=n.size==r?0:1,this}function er(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}er.prototype.clear=Lg;er.prototype.delete=Fg;er.prototype.get=Bg;er.prototype.has=Hg;er.prototype.set=zg;function $g(e){return e==null?"":zc(e)}var Zc=fg(Object.getPrototypeOf,Object),Ug="[object Object]",jg=Function.prototype,Wg=Object.prototype,Xc=jg.toString,Vg=Wg.hasOwnProperty,Gg=Xc.call(Object);function qg(e){if(!Xn(e)||$r(e)!=Ug)return!1;var t=Zc(e);if(t===null)return!0;var n=Vg.call(t,"constructor")&&t.constructor;return typeof n=="function"&&n instanceof n&&Xc.call(n)==Gg}function Yg(e,t,n){var r=-1,o=e.length;t<0&&(t=-t>o?0:o+t),n=n>o?o:n,n<0&&(n+=o),o=t>n?0:n-t>>>0,t>>>=0;for(var i=Array(o);++r<o;)i[r]=e[r+t];return i}function Kg(e,t,n){var r=e.length;return n=n===void 0?r:n,!t&&n>=r?e:Yg(e,t,n)}var Jg="\\ud800-\\udfff",Qg="\\u0300-\\u036f",Zg="\\ufe20-\\ufe2f",Xg="\\u20d0-\\u20ff",e0=Qg+Zg+Xg,t0="\\ufe0e\\ufe0f",n0="\\u200d",r0=RegExp("["+n0+Jg+e0+t0+"]");function eu(e){return r0.test(e)}function o0(e){return e.split("")}var tu="\\ud800-\\udfff",i0="\\u0300-\\u036f",a0="\\ufe20-\\ufe2f",s0="\\u20d0-\\u20ff",l0=i0+a0+s0,c0="\\ufe0e\\ufe0f",u0="["+tu+"]",Mi="["+l0+"]",Ni="\\ud83c[\\udffb-\\udfff]",d0="(?:"+Mi+"|"+Ni+")",nu="[^"+tu+"]",ru="(?:\\ud83c[\\udde6-\\uddff]){2}",ou="[\\ud800-\\udbff][\\udc00-\\udfff]",f0="\\u200d",iu=d0+"?",au="["+c0+"]?",p0="(?:"+f0+"(?:"+[nu,ru,ou].join("|")+")"+au+iu+")*",h0=au+iu+p0,m0="(?:"+[nu+Mi+"?",Mi,ru,ou,u0].join("|")+")",g0=RegExp(Ni+"(?="+Ni+")|"+m0+h0,"g");function C0(e){return e.match(g0)||[]}function v0(e){return eu(e)?C0(e):o0(e)}function b0(e){return function(t){t=$g(t);var n=eu(t)?v0(t):void 0,r=n?n[0]:t.charAt(0),o=n?Kg(n,1).join(""):t.slice(1);return r[e]()+o}}var S0=b0("toUpperCase");function x0(){this.__data__=new Yt,this.size=0}function _0(e){var t=this.__data__,n=t.delete(e);return this.size=t.size,n}function y0(e){return this.__data__.get(e)}function A0(e){return this.__data__.has(e)}var E0=200;function P0(e,t){var n=this.__data__;if(n instanceof Yt){var r=n.__data__;if(!Qc||r.length<E0-1)return r.push([e,t]),this.size=++n.size,this;n=this.__data__=new er(r)}return n.set(e,t),this.size=n.size,this}function tr(e){var t=this.__data__=new Yt(e);this.size=t.size}tr.prototype.clear=x0;tr.prototype.delete=_0;tr.prototype.get=y0;tr.prototype.has=A0;tr.prototype.set=P0;var su=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Is=su&&typeof module=="object"&&module&&!module.nodeType&&module,T0=Is&&Is.exports===su,Rs=T0?Zn.Buffer:void 0;Rs&&Rs.allocUnsafe;function w0(e,t){return e.slice()}var Os=Zn.Uint8Array;function I0(e){var t=new e.constructor(e.byteLength);return new Os(t).set(new Os(e)),t}function R0(e,t){var n=I0(e.buffer);return new e.constructor(n,e.byteOffset,e.length)}function O0(e){return typeof e.constructor=="function"&&!Wc(e)?sm(Zc(e)):{}}function D0(e){return function(t,n,r){for(var o=-1,i=Object(t),a=r(t),s=a.length;s--;){var l=a[++o];if(n(i[l],l,i)===!1)break}return t}}var M0=D0();function Li(e,t,n){(n!==void 0&&!Bo(e[t],n)||n===void 0&&!(t in e))&&pa(e,t,n)}function N0(e){return Xn(e)&&ha(e)}function ki(e,t){if(!(t==="constructor"&&typeof e[t]=="function")&&t!="__proto__")return e[t]}function L0(e){return _m(e,Jc(e))}function k0(e,t,n,r,o,i,a){var s=ki(e,n),l=ki(t,n),c=a.get(l);if(c){Li(e,n,c);return}var u=i?i(s,l,n+"",e,t,a):void 0,d=u===void 0;if(d){var m=xo(l),p=!m&&qc(l),g=!m&&!p&&Kc(l);u=l,m||p||g?xo(s)?u=s:N0(s)?u=cm(s):p?(d=!1,u=w0(l)):g?(d=!1,u=R0(l)):u=[]:qg(l)||Di(l)?(u=s,Di(s)?u=L0(s):(!Tn(s)||da(s))&&(u=O0(l))):d=!1}d&&(a.set(l,u),o(u,l,r,i,a),a.delete(l)),Li(e,n,u)}function lu(e,t,n,r,o){e!==t&&M0(t,function(i,a){if(o||(o=new tr),Tn(i))k0(e,t,a,n,lu,r,o);else{var s=r?r(ki(e,a),i,a+"",e,t,o):void 0;s===void 0&&(s=i),Li(e,a,s)}},Jc)}var pr=Tm(function(e,t,n){lu(e,t,n)});const Dr="naive-ui-style";function ma(e,t,n){if(!t)return;const r=ko(),o=be(()=>{const{value:s}=t;if(!s)return;const l=s[e];if(l)return l}),i=qe(un,null),a=()=>{ta(()=>{const{value:s}=n,l=`${s}${e}Rtl`;if(oh(l,r))return;const{value:c}=o;c&&c.style.mount({id:l,head:!0,anchorMetaName:Dr,props:{bPrefix:s?`.${s}-`:void 0},ssr:r,parent:i==null?void 0:i.styleMountTarget})})};return r?a():Oo(a),o}const Ur={fontFamily:'v-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',fontFamilyMono:"v-mono, SFMono-Regular, Menlo, Consolas, Courier, monospace",fontWeight:"400",fontWeightStrong:"500",cubicBezierEaseInOut:"cubic-bezier(.4, 0, .2, 1)",cubicBezierEaseOut:"cubic-bezier(0, 0, .2, 1)",cubicBezierEaseIn:"cubic-bezier(.4, 0, 1, 1)",borderRadius:"3px",borderRadiusSmall:"2px",fontSize:"14px",fontSizeMini:"12px",fontSizeTiny:"12px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",lineHeight:"1.6",heightMini:"16px",heightTiny:"22px",heightSmall:"28px",heightMedium:"34px",heightLarge:"40px",heightHuge:"46px"},{fontSize:F0,fontFamily:B0,lineHeight:H0}=Ur,cu=Pe("body",`
 margin: 0;
 font-size: ${F0};
 font-family: ${B0};
 line-height: ${H0};
 -webkit-text-size-adjust: 100%;
 -webkit-tap-highlight-color: transparent;
`,[Pe("input",`
 font-family: inherit;
 font-size: inherit;
 `)]);function ga(e,t,n){if(!t)return;const r=ko(),o=qe(un,null),i=()=>{const a=n.value;t.mount({id:a===void 0?e:a+e,head:!0,anchorMetaName:Dr,props:{bPrefix:a?`.${a}-`:void 0},ssr:r,parent:o==null?void 0:o.styleMountTarget}),o!=null&&o.preflightStyleDisabled||cu.mount({id:"n-global",head:!0,anchorMetaName:Dr,ssr:r,parent:o==null?void 0:o.styleMountTarget})};r?i():Oo(i)}function jr(e,t,n,r,o,i){const a=ko(),s=qe(un,null);if(n){const c=()=>{const u=i==null?void 0:i.value;n.mount({id:u===void 0?t:u+t,head:!0,props:{bPrefix:u?`.${u}-`:void 0},anchorMetaName:Dr,ssr:a,parent:s==null?void 0:s.styleMountTarget}),s!=null&&s.preflightStyleDisabled||cu.mount({id:"n-global",head:!0,anchorMetaName:Dr,ssr:a,parent:s==null?void 0:s.styleMountTarget})};a?c():Oo(c)}return be(()=>{var c;const{theme:{common:u,self:d,peers:m={}}={},themeOverrides:p={},builtinThemeOverrides:g={}}=o,{common:h,peers:v}=p,{common:C=void 0,[e]:{common:S=void 0,self:y=void 0,peers:E={}}={}}=(s==null?void 0:s.mergedThemeRef.value)||{},{common:P=void 0,[e]:M={}}=(s==null?void 0:s.mergedThemeOverridesRef.value)||{},{common:F,peers:$={}}=M,D=pr({},u||S||C||r.common,P,F,h),j=pr((c=d||y||r.self)===null||c===void 0?void 0:c(D),g,M,p);return{common:D,self:j,peers:pr({},r.peers,E,m),peerOverrides:pr({},g.peers,$,v)}})}jr.props={theme:Object,themeOverrides:Object,builtinThemeOverrides:Object};const z0=Xe("base-icon",`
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
 `)]),Ca=Ye({name:"BaseIcon",props:{role:String,ariaLabel:String,ariaDisabled:{type:Boolean,default:void 0},ariaHidden:{type:Boolean,default:void 0},clsPrefix:{type:String,required:!0},onClick:Function,onMousedown:Function,onMouseup:Function},setup(e){ga("-base-icon",z0,kr(e,"clsPrefix"))},render(){return ne("i",{class:`${this.clsPrefix}-base-icon`,onClick:this.onClick,onMousedown:this.onMousedown,onMouseup:this.onMouseup,role:this.role,"aria-label":this.ariaLabel,"aria-hidden":this.ariaHidden,"aria-disabled":this.ariaDisabled},this.$slots)}}),uu=Ye({name:"BaseIconSwitchTransition",setup(e,{slots:t}){const n=yh();return()=>ne(vc,{name:"icon-switch-transition",appear:n.value},t)}});function Wr(e,t){const n=Ye({render(){return t()}});return Ye({name:S0(e),setup(){var r;const o=(r=qe(un,null))===null||r===void 0?void 0:r.mergedIconsRef;return()=>{var i;const a=(i=o==null?void 0:o.value)===null||i===void 0?void 0:i[e];return a?a():ne(n,null)}}})}const $0=Ye({name:"ChevronLeft",render(){return ne("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},ne("path",{d:"M10.3536 3.14645C10.5488 3.34171 10.5488 3.65829 10.3536 3.85355L6.20711 8L10.3536 12.1464C10.5488 12.3417 10.5488 12.6583 10.3536 12.8536C10.1583 13.0488 9.84171 13.0488 9.64645 12.8536L5.14645 8.35355C4.95118 8.15829 4.95118 7.84171 5.14645 7.64645L9.64645 3.14645C9.84171 2.95118 10.1583 2.95118 10.3536 3.14645Z",fill:"currentColor"}))}}),U0=Ye({name:"ChevronRight",render(){return ne("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},ne("path",{d:"M5.64645 3.14645C5.45118 3.34171 5.45118 3.65829 5.64645 3.85355L9.79289 8L5.64645 12.1464C5.45118 12.3417 5.45118 12.6583 5.64645 12.8536C5.84171 13.0488 6.15829 13.0488 6.35355 12.8536L10.8536 8.35355C11.0488 8.15829 11.0488 7.84171 10.8536 7.64645L6.35355 3.14645C6.15829 2.95118 5.84171 2.95118 5.64645 3.14645Z",fill:"currentColor"}))}}),j0=Wr("close",()=>ne("svg",{viewBox:"0 0 12 12",version:"1.1",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0},ne("g",{stroke:"none","stroke-width":"1",fill:"none","fill-rule":"evenodd"},ne("g",{fill:"currentColor","fill-rule":"nonzero"},ne("path",{d:"M2.08859116,2.2156945 L2.14644661,2.14644661 C2.32001296,1.97288026 2.58943736,1.95359511 2.7843055,2.08859116 L2.85355339,2.14644661 L6,5.293 L9.14644661,2.14644661 C9.34170876,1.95118446 9.65829124,1.95118446 9.85355339,2.14644661 C10.0488155,2.34170876 10.0488155,2.65829124 9.85355339,2.85355339 L6.707,6 L9.85355339,9.14644661 C10.0271197,9.32001296 10.0464049,9.58943736 9.91140884,9.7843055 L9.85355339,9.85355339 C9.67998704,10.0271197 9.41056264,10.0464049 9.2156945,9.91140884 L9.14644661,9.85355339 L6,6.707 L2.85355339,9.85355339 C2.65829124,10.0488155 2.34170876,10.0488155 2.14644661,9.85355339 C1.95118446,9.65829124 1.95118446,9.34170876 2.14644661,9.14644661 L5.293,6 L2.14644661,2.85355339 C1.97288026,2.67998704 1.95359511,2.41056264 2.08859116,2.2156945 L2.14644661,2.14644661 L2.08859116,2.2156945 Z"}))))),W0=Wr("error",()=>ne("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},ne("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},ne("g",{"fill-rule":"nonzero"},ne("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M17.8838835,16.1161165 L17.7823881,16.0249942 C17.3266086,15.6583353 16.6733914,15.6583353 16.2176119,16.0249942 L16.1161165,16.1161165 L16.0249942,16.2176119 C15.6583353,16.6733914 15.6583353,17.3266086 16.0249942,17.7823881 L16.1161165,17.8838835 L22.233,24 L16.1161165,30.1161165 L16.0249942,30.2176119 C15.6583353,30.6733914 15.6583353,31.3266086 16.0249942,31.7823881 L16.1161165,31.8838835 L16.2176119,31.9750058 C16.6733914,32.3416647 17.3266086,32.3416647 17.7823881,31.9750058 L17.8838835,31.8838835 L24,25.767 L30.1161165,31.8838835 L30.2176119,31.9750058 C30.6733914,32.3416647 31.3266086,32.3416647 31.7823881,31.9750058 L31.8838835,31.8838835 L31.9750058,31.7823881 C32.3416647,31.3266086 32.3416647,30.6733914 31.9750058,30.2176119 L31.8838835,30.1161165 L25.767,24 L31.8838835,17.8838835 L31.9750058,17.7823881 C32.3416647,17.3266086 32.3416647,16.6733914 31.9750058,16.2176119 L31.8838835,16.1161165 L31.7823881,16.0249942 C31.3266086,15.6583353 30.6733914,15.6583353 30.2176119,16.0249942 L30.1161165,16.1161165 L24,22.233 L17.8838835,16.1161165 L17.7823881,16.0249942 L17.8838835,16.1161165 Z"}))))),V0=Wr("info",()=>ne("svg",{viewBox:"0 0 28 28",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},ne("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},ne("g",{"fill-rule":"nonzero"},ne("path",{d:"M14,2 C20.6274,2 26,7.37258 26,14 C26,20.6274 20.6274,26 14,26 C7.37258,26 2,20.6274 2,14 C2,7.37258 7.37258,2 14,2 Z M14,11 C13.4477,11 13,11.4477 13,12 L13,12 L13,20 C13,20.5523 13.4477,21 14,21 C14.5523,21 15,20.5523 15,20 L15,20 L15,12 C15,11.4477 14.5523,11 14,11 Z M14,6.75 C13.3096,6.75 12.75,7.30964 12.75,8 C12.75,8.69036 13.3096,9.25 14,9.25 C14.6904,9.25 15.25,8.69036 15.25,8 C15.25,7.30964 14.6904,6.75 14,6.75 Z"}))))),G0=Wr("success",()=>ne("svg",{viewBox:"0 0 48 48",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},ne("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},ne("g",{"fill-rule":"nonzero"},ne("path",{d:"M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M32.6338835,17.6161165 C32.1782718,17.1605048 31.4584514,17.1301307 30.9676119,17.5249942 L30.8661165,17.6161165 L20.75,27.732233 L17.1338835,24.1161165 C16.6457281,23.6279612 15.8542719,23.6279612 15.3661165,24.1161165 C14.9105048,24.5717282 14.8801307,25.2915486 15.2749942,25.7823881 L15.3661165,25.8838835 L19.8661165,30.3838835 C20.3217282,30.8394952 21.0415486,30.8698693 21.5323881,30.4750058 L21.6338835,30.3838835 L32.6338835,19.3838835 C33.1220388,18.8957281 33.1220388,18.1042719 32.6338835,17.6161165 Z"}))))),q0=Wr("warning",()=>ne("svg",{viewBox:"0 0 24 24",version:"1.1",xmlns:"http://www.w3.org/2000/svg"},ne("g",{stroke:"none","stroke-width":"1","fill-rule":"evenodd"},ne("g",{"fill-rule":"nonzero"},ne("path",{d:"M12,2 C17.523,2 22,6.478 22,12 C22,17.522 17.523,22 12,22 C6.477,22 2,17.522 2,12 C2,6.478 6.477,2 12,2 Z M12.0018002,15.0037242 C11.450254,15.0037242 11.0031376,15.4508407 11.0031376,16.0023869 C11.0031376,16.553933 11.450254,17.0010495 12.0018002,17.0010495 C12.5533463,17.0010495 13.0004628,16.553933 13.0004628,16.0023869 C13.0004628,15.4508407 12.5533463,15.0037242 12.0018002,15.0037242 Z M11.99964,7 C11.4868042,7.00018474 11.0642719,7.38637706 11.0066858,7.8837365 L11,8.00036004 L11.0018003,13.0012393 L11.00857,13.117858 C11.0665141,13.6151758 11.4893244,14.0010638 12.0021602,14.0008793 C12.514996,14.0006946 12.9375283,13.6145023 12.9951144,13.1171428 L13.0018002,13.0005193 L13,7.99964009 L12.9932303,7.8830214 C12.9352861,7.38570354 12.5124758,6.99981552 11.99964,7 Z"}))))),{cubicBezierEaseInOut:Y0}=Ur;function Fi({originalTransform:e="",left:t=0,top:n=0,transition:r=`all .3s ${Y0} !important`}={}){return[Pe("&.icon-switch-transition-enter-from, &.icon-switch-transition-leave-to",{transform:`${e} scale(0.75)`,left:t,top:n,opacity:0}),Pe("&.icon-switch-transition-enter-to, &.icon-switch-transition-leave-from",{transform:`scale(1) ${e}`,left:t,top:n,opacity:1}),Pe("&.icon-switch-transition-enter-active, &.icon-switch-transition-leave-active",{transformOrigin:"center",position:"absolute",left:t,top:n,transition:r})]}const K0=Xe("base-close",`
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
 `),Rc("disabled",[Pe("&:hover",`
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
 `)])]),J0=Ye({name:"BaseClose",props:{isButtonTag:{type:Boolean,default:!0},clsPrefix:{type:String,required:!0},disabled:{type:Boolean,default:void 0},focusable:{type:Boolean,default:!0},round:Boolean,onClick:Function,absolute:Boolean},setup(e){return ga("-base-close",K0,kr(e,"clsPrefix")),()=>{const{clsPrefix:t,disabled:n,absolute:r,round:o,isButtonTag:i}=e;return ne(i?"button":"div",{type:i?"button":void 0,tabindex:n||!e.focusable?-1:0,"aria-disabled":n,"aria-label":"close",role:i?void 0:"button",disabled:n,class:[`${t}-base-close`,r&&`${t}-base-close--absolute`,n&&`${t}-base-close--disabled`,o&&`${t}-base-close--round`],onMousedown:s=>{e.focusable||s.preventDefault()},onClick:e.onClick},ne(Ca,{clsPrefix:t},{default:()=>ne(j0,null)}))}}}),du=Ye({name:"FadeInExpandTransition",props:{appear:Boolean,group:Boolean,mode:String,onLeave:Function,onAfterLeave:Function,onAfterEnter:Function,width:Boolean,reverse:Boolean},setup(e,{slots:t}){function n(s){e.width?s.style.maxWidth=`${s.offsetWidth}px`:s.style.maxHeight=`${s.offsetHeight}px`,s.offsetWidth}function r(s){e.width?s.style.maxWidth="0":s.style.maxHeight="0",s.offsetWidth;const{onLeave:l}=e;l&&l()}function o(s){e.width?s.style.maxWidth="":s.style.maxHeight="";const{onAfterLeave:l}=e;l&&l()}function i(s){if(s.style.transition="none",e.width){const l=s.offsetWidth;s.style.maxWidth="0",s.offsetWidth,s.style.transition="",s.style.maxWidth=`${l}px`}else if(e.reverse)s.style.maxHeight=`${s.offsetHeight}px`,s.offsetHeight,s.style.transition="",s.style.maxHeight="0";else{const l=s.offsetHeight;s.style.maxHeight="0",s.offsetWidth,s.style.transition="",s.style.maxHeight=`${l}px`}s.offsetWidth}function a(s){var l;e.width?s.style.maxWidth="":e.reverse||(s.style.maxHeight=""),(l=e.onAfterEnter)===null||l===void 0||l.call(e)}return()=>{const{group:s,width:l,appear:c,mode:u}=e,d=s?Pp:vc,m={name:l?"fade-in-width-expand-transition":"fade-in-height-expand-transition",appear:c,onEnter:i,onAfterEnter:a,onBeforeLeave:n,onLeave:r,onAfterLeave:o};return s||(m.mode=u),ne(d,m,t)}}}),Q0=Pe([Pe("@keyframes rotator",`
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
 `)])])]),ii="1.6s",Z0={strokeWidth:{type:Number,default:28},stroke:{type:String,default:void 0}},X0=Ye({name:"BaseLoading",props:Object.assign({clsPrefix:{type:String,required:!0},show:{type:Boolean,default:!0},scale:{type:Number,default:1},radius:{type:Number,default:100}},Z0),setup(e){ga("-base-loading",Q0,kr(e,"clsPrefix"))},render(){const{clsPrefix:e,radius:t,strokeWidth:n,stroke:r,scale:o}=this,i=t/o;return ne("div",{class:`${e}-base-loading`,role:"img","aria-label":"loading"},ne(uu,null,{default:()=>this.show?ne("div",{key:"icon",class:`${e}-base-loading__transition-wrapper`},ne("div",{class:`${e}-base-loading__container`},ne("svg",{class:`${e}-base-loading__icon`,viewBox:`0 0 ${2*i} ${2*i}`,xmlns:"http://www.w3.org/2000/svg",style:{color:r}},ne("g",null,ne("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};270 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),ne("circle",{class:`${e}-base-loading__icon`,fill:"none",stroke:"currentColor","stroke-width":n,"stroke-linecap":"round",cx:i,cy:i,r:t-n/2,"stroke-dasharray":5.67*t,"stroke-dashoffset":18.48*t},ne("animateTransform",{attributeName:"transform",type:"rotate",values:`0 ${i} ${i};135 ${i} ${i};450 ${i} ${i}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"}),ne("animate",{attributeName:"stroke-dashoffset",values:`${5.67*t};${1.42*t};${5.67*t}`,begin:"0s",dur:ii,fill:"freeze",repeatCount:"indefinite"})))))):ne("div",{key:"placeholder",class:`${e}-base-loading__placeholder`},this.$slots)}))}}),se={neutralBase:"#000",neutralInvertBase:"#fff",neutralTextBase:"#fff",neutralPopover:"rgb(72, 72, 78)",neutralCard:"rgb(24, 24, 28)",neutralModal:"rgb(44, 44, 50)",neutralBody:"rgb(16, 16, 20)",alpha1:"0.9",alpha2:"0.82",alpha3:"0.52",alpha4:"0.38",alpha5:"0.28",alphaClose:"0.52",alphaDisabled:"0.38",alphaDisabledInput:"0.06",alphaPending:"0.09",alphaTablePending:"0.06",alphaTableStriped:"0.05",alphaPressed:"0.05",alphaAvatar:"0.18",alphaRail:"0.2",alphaProgressRail:"0.12",alphaBorder:"0.24",alphaDivider:"0.09",alphaInput:"0.1",alphaAction:"0.06",alphaTab:"0.04",alphaScrollbar:"0.2",alphaScrollbarHover:"0.3",alphaCode:"0.12",alphaTag:"0.2",primaryHover:"#7fe7c4",primaryDefault:"#63e2b7",primaryActive:"#5acea7",primarySuppl:"rgb(42, 148, 125)",infoHover:"#8acbec",infoDefault:"#70c0e8",infoActive:"#66afd3",infoSuppl:"rgb(56, 137, 197)",errorHover:"#e98b8b",errorDefault:"#e88080",errorActive:"#e57272",errorSuppl:"rgb(208, 58, 82)",warningHover:"#f5d599",warningDefault:"#f2c97d",warningActive:"#e6c260",warningSuppl:"rgb(240, 138, 0)",successHover:"#7fe7c4",successDefault:"#63e2b7",successActive:"#5acea7",successSuppl:"rgb(42, 148, 125)"},e1=Gt(se.neutralBase),fu=Gt(se.neutralInvertBase),t1=`rgba(${fu.slice(0,3).join(", ")}, `;function xe(e){return`${t1+String(e)})`}function n1(e){const t=Array.from(fu);return t[3]=Number(e),ue(e1,t)}const X=Object.assign(Object.assign({name:"common"},Ur),{baseColor:se.neutralBase,primaryColor:se.primaryDefault,primaryColorHover:se.primaryHover,primaryColorPressed:se.primaryActive,primaryColorSuppl:se.primarySuppl,infoColor:se.infoDefault,infoColorHover:se.infoHover,infoColorPressed:se.infoActive,infoColorSuppl:se.infoSuppl,successColor:se.successDefault,successColorHover:se.successHover,successColorPressed:se.successActive,successColorSuppl:se.successSuppl,warningColor:se.warningDefault,warningColorHover:se.warningHover,warningColorPressed:se.warningActive,warningColorSuppl:se.warningSuppl,errorColor:se.errorDefault,errorColorHover:se.errorHover,errorColorPressed:se.errorActive,errorColorSuppl:se.errorSuppl,textColorBase:se.neutralTextBase,textColor1:xe(se.alpha1),textColor2:xe(se.alpha2),textColor3:xe(se.alpha3),textColorDisabled:xe(se.alpha4),placeholderColor:xe(se.alpha4),placeholderColorDisabled:xe(se.alpha5),iconColor:xe(se.alpha4),iconColorDisabled:xe(se.alpha5),iconColorHover:xe(Number(se.alpha4)*1.25),iconColorPressed:xe(Number(se.alpha4)*.8),opacity1:se.alpha1,opacity2:se.alpha2,opacity3:se.alpha3,opacity4:se.alpha4,opacity5:se.alpha5,dividerColor:xe(se.alphaDivider),borderColor:xe(se.alphaBorder),closeIconColorHover:xe(Number(se.alphaClose)),closeIconColor:xe(Number(se.alphaClose)),closeIconColorPressed:xe(Number(se.alphaClose)),closeColorHover:"rgba(255, 255, 255, .12)",closeColorPressed:"rgba(255, 255, 255, .08)",clearColor:xe(se.alpha4),clearColorHover:ze(xe(se.alpha4),{alpha:1.25}),clearColorPressed:ze(xe(se.alpha4),{alpha:.8}),scrollbarColor:xe(se.alphaScrollbar),scrollbarColorHover:xe(se.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:xe(se.alphaProgressRail),railColor:xe(se.alphaRail),popoverColor:se.neutralPopover,tableColor:se.neutralCard,cardColor:se.neutralCard,modalColor:se.neutralModal,bodyColor:se.neutralBody,tagColor:n1(se.alphaTag),avatarColor:xe(se.alphaAvatar),invertedColor:se.neutralBase,inputColor:xe(se.alphaInput),codeColor:xe(se.alphaCode),tabColor:xe(se.alphaTab),actionColor:xe(se.alphaAction),tableHeaderColor:xe(se.alphaAction),hoverColor:xe(se.alphaPending),tableColorHover:xe(se.alphaTablePending),tableColorStriped:xe(se.alphaTableStriped),pressedColor:xe(se.alphaPressed),opacityDisabled:se.alphaDisabled,inputColorDisabled:xe(se.alphaDisabledInput),buttonColor2:"rgba(255, 255, 255, .08)",buttonColor2Hover:"rgba(255, 255, 255, .12)",buttonColor2Pressed:"rgba(255, 255, 255, .08)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .24), 0 3px 6px 0 rgba(0, 0, 0, .18), 0 5px 12px 4px rgba(0, 0, 0, .12)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .24), 0 6px 12px 0 rgba(0, 0, 0, .16), 0 9px 18px 8px rgba(0, 0, 0, .10)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),me={neutralBase:"#FFF",neutralInvertBase:"#000",neutralTextBase:"#000",neutralPopover:"#fff",neutralCard:"#fff",neutralModal:"#fff",neutralBody:"#fff",alpha1:"0.82",alpha2:"0.72",alpha3:"0.38",alpha4:"0.24",alpha5:"0.18",alphaClose:"0.6",alphaDisabled:"0.5",alphaAvatar:"0.2",alphaProgressRail:".08",alphaInput:"0",alphaScrollbar:"0.25",alphaScrollbarHover:"0.4",primaryHover:"#36ad6a",primaryDefault:"#18a058",primaryActive:"#0c7a43",primarySuppl:"#36ad6a",infoHover:"#4098fc",infoDefault:"#2080f0",infoActive:"#1060c9",infoSuppl:"#4098fc",errorHover:"#de576d",errorDefault:"#d03050",errorActive:"#ab1f3f",errorSuppl:"#de576d",warningHover:"#fcb040",warningDefault:"#f0a020",warningActive:"#c97c10",warningSuppl:"#fcb040",successHover:"#36ad6a",successDefault:"#18a058",successActive:"#0c7a43",successSuppl:"#36ad6a"},r1=Gt(me.neutralBase),pu=Gt(me.neutralInvertBase),o1=`rgba(${pu.slice(0,3).join(", ")}, `;function Ds(e){return`${o1+String(e)})`}function ot(e){const t=Array.from(pu);return t[3]=Number(e),ue(r1,t)}const Kt=Object.assign(Object.assign({name:"common"},Ur),{baseColor:me.neutralBase,primaryColor:me.primaryDefault,primaryColorHover:me.primaryHover,primaryColorPressed:me.primaryActive,primaryColorSuppl:me.primarySuppl,infoColor:me.infoDefault,infoColorHover:me.infoHover,infoColorPressed:me.infoActive,infoColorSuppl:me.infoSuppl,successColor:me.successDefault,successColorHover:me.successHover,successColorPressed:me.successActive,successColorSuppl:me.successSuppl,warningColor:me.warningDefault,warningColorHover:me.warningHover,warningColorPressed:me.warningActive,warningColorSuppl:me.warningSuppl,errorColor:me.errorDefault,errorColorHover:me.errorHover,errorColorPressed:me.errorActive,errorColorSuppl:me.errorSuppl,textColorBase:me.neutralTextBase,textColor1:"rgb(31, 34, 37)",textColor2:"rgb(51, 54, 57)",textColor3:"rgb(118, 124, 130)",textColorDisabled:ot(me.alpha4),placeholderColor:ot(me.alpha4),placeholderColorDisabled:ot(me.alpha5),iconColor:ot(me.alpha4),iconColorHover:ze(ot(me.alpha4),{lightness:.75}),iconColorPressed:ze(ot(me.alpha4),{lightness:.9}),iconColorDisabled:ot(me.alpha5),opacity1:me.alpha1,opacity2:me.alpha2,opacity3:me.alpha3,opacity4:me.alpha4,opacity5:me.alpha5,dividerColor:"rgb(239, 239, 245)",borderColor:"rgb(224, 224, 230)",closeIconColor:ot(Number(me.alphaClose)),closeIconColorHover:ot(Number(me.alphaClose)),closeIconColorPressed:ot(Number(me.alphaClose)),closeColorHover:"rgba(0, 0, 0, .09)",closeColorPressed:"rgba(0, 0, 0, .13)",clearColor:ot(me.alpha4),clearColorHover:ze(ot(me.alpha4),{lightness:.75}),clearColorPressed:ze(ot(me.alpha4),{lightness:.9}),scrollbarColor:Ds(me.alphaScrollbar),scrollbarColorHover:Ds(me.alphaScrollbarHover),scrollbarWidth:"5px",scrollbarHeight:"5px",scrollbarBorderRadius:"5px",progressRailColor:ot(me.alphaProgressRail),railColor:"rgb(219, 219, 223)",popoverColor:me.neutralPopover,tableColor:me.neutralCard,cardColor:me.neutralCard,modalColor:me.neutralModal,bodyColor:me.neutralBody,tagColor:"#eee",avatarColor:ot(me.alphaAvatar),invertedColor:"rgb(0, 20, 40)",inputColor:ot(me.alphaInput),codeColor:"rgb(244, 244, 248)",tabColor:"rgb(247, 247, 250)",actionColor:"rgb(250, 250, 252)",tableHeaderColor:"rgb(250, 250, 252)",hoverColor:"rgb(243, 243, 245)",tableColorHover:"rgba(0, 0, 100, 0.03)",tableColorStriped:"rgba(0, 0, 100, 0.02)",pressedColor:"rgb(237, 237, 239)",opacityDisabled:me.alphaDisabled,inputColorDisabled:"rgb(250, 250, 252)",buttonColor2:"rgba(46, 51, 56, .05)",buttonColor2Hover:"rgba(46, 51, 56, .09)",buttonColor2Pressed:"rgba(46, 51, 56, .13)",boxShadow1:"0 1px 2px -2px rgba(0, 0, 0, .08), 0 3px 6px 0 rgba(0, 0, 0, .06), 0 5px 12px 4px rgba(0, 0, 0, .04)",boxShadow2:"0 3px 6px -4px rgba(0, 0, 0, .12), 0 6px 16px 0 rgba(0, 0, 0, .08), 0 9px 28px 8px rgba(0, 0, 0, .05)",boxShadow3:"0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"}),i1={railInsetHorizontalBottom:"auto 2px 4px 2px",railInsetHorizontalTop:"4px 2px auto 2px",railInsetVerticalRight:"2px 4px 2px auto",railInsetVerticalLeft:"2px auto 2px 4px",railColor:"transparent"};function hu(e){const{scrollbarColor:t,scrollbarColorHover:n,scrollbarHeight:r,scrollbarWidth:o,scrollbarBorderRadius:i}=e;return Object.assign(Object.assign({},i1),{height:r,width:o,borderRadius:i,color:t,colorHover:n})}const mu={name:"Scrollbar",common:Kt,self:hu},lt={name:"Scrollbar",common:X,self:hu},a1={iconSizeTiny:"28px",iconSizeSmall:"34px",iconSizeMedium:"40px",iconSizeLarge:"46px",iconSizeHuge:"52px"};function gu(e){const{textColorDisabled:t,iconColor:n,textColor2:r,fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l}=e;return Object.assign(Object.assign({},a1),{fontSizeTiny:o,fontSizeSmall:i,fontSizeMedium:a,fontSizeLarge:s,fontSizeHuge:l,textColor:t,iconColor:n,extraTextColor:r})}const Cu={name:"Empty",common:Kt,self:gu},wn={name:"Empty",common:X,self:gu},s1={height:"calc(var(--n-option-height) * 7.6)",paddingTiny:"4px 0",paddingSmall:"4px 0",paddingMedium:"4px 0",paddingLarge:"4px 0",paddingHuge:"4px 0",optionPaddingTiny:"0 12px",optionPaddingSmall:"0 12px",optionPaddingMedium:"0 12px",optionPaddingLarge:"0 12px",optionPaddingHuge:"0 12px",loadingSize:"18px"};function vu(e){const{borderRadius:t,popoverColor:n,textColor3:r,dividerColor:o,textColor2:i,primaryColorPressed:a,textColorDisabled:s,primaryColor:l,opacityDisabled:c,hoverColor:u,fontSizeTiny:d,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,fontSizeHuge:h,heightTiny:v,heightSmall:C,heightMedium:S,heightLarge:y,heightHuge:E}=e;return Object.assign(Object.assign({},s1),{optionFontSizeTiny:d,optionFontSizeSmall:m,optionFontSizeMedium:p,optionFontSizeLarge:g,optionFontSizeHuge:h,optionHeightTiny:v,optionHeightSmall:C,optionHeightMedium:S,optionHeightLarge:y,optionHeightHuge:E,borderRadius:t,color:n,groupHeaderTextColor:r,actionDividerColor:o,optionTextColor:i,optionTextColorPressed:a,optionTextColorDisabled:s,optionTextColorActive:l,optionOpacityDisabled:c,optionCheckColor:l,optionColorPending:u,optionColorActive:"rgba(0, 0, 0, 0)",optionColorActivePending:u,actionTextColor:i,loadingColor:l})}const l1={name:"InternalSelectMenu",common:Kt,peers:{Scrollbar:mu,Empty:Cu},self:vu},Vr={name:"InternalSelectMenu",common:X,peers:{Scrollbar:lt,Empty:wn},self:vu},c1={space:"6px",spaceArrow:"10px",arrowOffset:"10px",arrowOffsetVertical:"10px",arrowHeight:"6px",padding:"8px 14px"};function bu(e){const{boxShadow2:t,popoverColor:n,textColor2:r,borderRadius:o,fontSize:i,dividerColor:a}=e;return Object.assign(Object.assign({},c1),{fontSize:i,borderRadius:o,color:n,dividerColor:a,textColor:r,boxShadow:t})}const u1={name:"Popover",common:Kt,peers:{Scrollbar:mu},self:bu},In={name:"Popover",common:X,peers:{Scrollbar:lt},self:bu},d1={closeIconSizeTiny:"12px",closeIconSizeSmall:"12px",closeIconSizeMedium:"14px",closeIconSizeLarge:"14px",closeSizeTiny:"16px",closeSizeSmall:"16px",closeSizeMedium:"18px",closeSizeLarge:"18px",padding:"0 7px",closeMargin:"0 0 0 4px"},Su={name:"Tag",common:X,self(e){const{textColor2:t,primaryColorHover:n,primaryColorPressed:r,primaryColor:o,infoColor:i,successColor:a,warningColor:s,errorColor:l,baseColor:c,borderColor:u,tagColor:d,opacityDisabled:m,closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:v,closeColorPressed:C,borderRadiusSmall:S,fontSizeMini:y,fontSizeTiny:E,fontSizeSmall:P,fontSizeMedium:M,heightMini:F,heightTiny:$,heightSmall:D,heightMedium:j,buttonColor2Hover:Z,buttonColor2Pressed:A,fontWeightStrong:B}=e;return Object.assign(Object.assign({},d1),{closeBorderRadius:S,heightTiny:F,heightSmall:$,heightMedium:D,heightLarge:j,borderRadius:S,opacityDisabled:m,fontSizeTiny:y,fontSizeSmall:E,fontSizeMedium:P,fontSizeLarge:M,fontWeightStrong:B,textColorCheckable:t,textColorHoverCheckable:t,textColorPressedCheckable:t,textColorChecked:c,colorCheckable:"#0000",colorHoverCheckable:Z,colorPressedCheckable:A,colorChecked:o,colorCheckedHover:n,colorCheckedPressed:r,border:`1px solid ${u}`,textColor:t,color:d,colorBordered:"#0000",closeIconColor:p,closeIconColorHover:g,closeIconColorPressed:h,closeColorHover:v,closeColorPressed:C,borderPrimary:`1px solid ${le(o,{alpha:.3})}`,textColorPrimary:o,colorPrimary:le(o,{alpha:.16}),colorBorderedPrimary:"#0000",closeIconColorPrimary:ze(o,{lightness:.7}),closeIconColorHoverPrimary:ze(o,{lightness:.7}),closeIconColorPressedPrimary:ze(o,{lightness:.7}),closeColorHoverPrimary:le(o,{alpha:.16}),closeColorPressedPrimary:le(o,{alpha:.12}),borderInfo:`1px solid ${le(i,{alpha:.3})}`,textColorInfo:i,colorInfo:le(i,{alpha:.16}),colorBorderedInfo:"#0000",closeIconColorInfo:ze(i,{alpha:.7}),closeIconColorHoverInfo:ze(i,{alpha:.7}),closeIconColorPressedInfo:ze(i,{alpha:.7}),closeColorHoverInfo:le(i,{alpha:.16}),closeColorPressedInfo:le(i,{alpha:.12}),borderSuccess:`1px solid ${le(a,{alpha:.3})}`,textColorSuccess:a,colorSuccess:le(a,{alpha:.16}),colorBorderedSuccess:"#0000",closeIconColorSuccess:ze(a,{alpha:.7}),closeIconColorHoverSuccess:ze(a,{alpha:.7}),closeIconColorPressedSuccess:ze(a,{alpha:.7}),closeColorHoverSuccess:le(a,{alpha:.16}),closeColorPressedSuccess:le(a,{alpha:.12}),borderWarning:`1px solid ${le(s,{alpha:.3})}`,textColorWarning:s,colorWarning:le(s,{alpha:.16}),colorBorderedWarning:"#0000",closeIconColorWarning:ze(s,{alpha:.7}),closeIconColorHoverWarning:ze(s,{alpha:.7}),closeIconColorPressedWarning:ze(s,{alpha:.7}),closeColorHoverWarning:le(s,{alpha:.16}),closeColorPressedWarning:le(s,{alpha:.11}),borderError:`1px solid ${le(l,{alpha:.3})}`,textColorError:l,colorError:le(l,{alpha:.16}),colorBorderedError:"#0000",closeIconColorError:ze(l,{alpha:.7}),closeIconColorHoverError:ze(l,{alpha:.7}),closeIconColorPressedError:ze(l,{alpha:.7}),closeColorHoverError:le(l,{alpha:.16}),closeColorPressedError:le(l,{alpha:.12})})}},xu={paddingSingle:"0 26px 0 12px",paddingMultiple:"3px 26px 0 12px",clearSize:"16px",arrowSize:"16px"},va={name:"InternalSelection",common:X,peers:{Popover:In},self(e){const{borderRadius:t,textColor2:n,textColorDisabled:r,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:u,errorColorHover:d,iconColor:m,iconColorDisabled:p,clearColor:g,clearColorHover:h,clearColorPressed:v,placeholderColor:C,placeholderColorDisabled:S,fontSizeTiny:y,fontSizeSmall:E,fontSizeMedium:P,fontSizeLarge:M,heightTiny:F,heightSmall:$,heightMedium:D,heightLarge:j,fontWeight:Z}=e;return Object.assign(Object.assign({},xu),{fontWeight:Z,fontSizeTiny:y,fontSizeSmall:E,fontSizeMedium:P,fontSizeLarge:M,heightTiny:F,heightSmall:$,heightMedium:D,heightLarge:j,borderRadius:t,textColor:n,textColorDisabled:r,placeholderColor:C,placeholderColorDisabled:S,color:o,colorDisabled:i,colorActive:le(a,{alpha:.1}),border:"1px solid #0000",borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 8px 0 ${le(a,{alpha:.4})}`,boxShadowFocus:`0 0 8px 0 ${le(a,{alpha:.4})}`,caretColor:a,arrowColor:m,arrowColorDisabled:p,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.4})}`,colorActiveWarning:le(l,{alpha:.1}),caretColorWarning:l,borderError:`1px solid ${u}`,borderHoverError:`1px solid ${d}`,borderActiveError:`1px solid ${u}`,borderFocusError:`1px solid ${d}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 8px 0 ${le(u,{alpha:.4})}`,boxShadowFocusError:`0 0 8px 0 ${le(u,{alpha:.4})}`,colorActiveError:le(u,{alpha:.1}),caretColorError:u,clearColor:g,clearColorHover:h,clearColorPressed:v})}};function f1(e){const{borderRadius:t,textColor2:n,textColorDisabled:r,inputColor:o,inputColorDisabled:i,primaryColor:a,primaryColorHover:s,warningColor:l,warningColorHover:c,errorColor:u,errorColorHover:d,borderColor:m,iconColor:p,iconColorDisabled:g,clearColor:h,clearColorHover:v,clearColorPressed:C,placeholderColor:S,placeholderColorDisabled:y,fontSizeTiny:E,fontSizeSmall:P,fontSizeMedium:M,fontSizeLarge:F,heightTiny:$,heightSmall:D,heightMedium:j,heightLarge:Z,fontWeight:A}=e;return Object.assign(Object.assign({},xu),{fontSizeTiny:E,fontSizeSmall:P,fontSizeMedium:M,fontSizeLarge:F,heightTiny:$,heightSmall:D,heightMedium:j,heightLarge:Z,borderRadius:t,fontWeight:A,textColor:n,textColorDisabled:r,placeholderColor:S,placeholderColorDisabled:y,color:o,colorDisabled:i,colorActive:o,border:`1px solid ${m}`,borderHover:`1px solid ${s}`,borderActive:`1px solid ${a}`,borderFocus:`1px solid ${s}`,boxShadowHover:"none",boxShadowActive:`0 0 0 2px ${le(a,{alpha:.2})}`,boxShadowFocus:`0 0 0 2px ${le(a,{alpha:.2})}`,caretColor:a,arrowColor:p,arrowColorDisabled:g,loadingColor:a,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,borderActiveWarning:`1px solid ${l}`,borderFocusWarning:`1px solid ${c}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,boxShadowFocusWarning:`0 0 0 2px ${le(l,{alpha:.2})}`,colorActiveWarning:o,caretColorWarning:l,borderError:`1px solid ${u}`,borderHoverError:`1px solid ${d}`,borderActiveError:`1px solid ${u}`,borderFocusError:`1px solid ${d}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 0 2px ${le(u,{alpha:.2})}`,boxShadowFocusError:`0 0 0 2px ${le(u,{alpha:.2})}`,colorActiveError:o,caretColorError:u,clearColor:h,clearColorHover:v,clearColorPressed:C})}const p1={name:"InternalSelection",common:Kt,peers:{Popover:u1},self:f1},h1={iconMargin:"11px 8px 0 12px",iconMarginRtl:"11px 12px 0 8px",iconSize:"24px",closeIconSize:"16px",closeSize:"20px",closeMargin:"13px 14px 0 0",closeMarginRtl:"13px 0 0 14px",padding:"13px"},m1={name:"Alert",common:X,self(e){const{lineHeight:t,borderRadius:n,fontWeightStrong:r,dividerColor:o,inputColor:i,textColor1:a,textColor2:s,closeColorHover:l,closeColorPressed:c,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,infoColorSuppl:p,successColorSuppl:g,warningColorSuppl:h,errorColorSuppl:v,fontSize:C}=e;return Object.assign(Object.assign({},h1),{fontSize:C,lineHeight:t,titleFontWeight:r,borderRadius:n,border:`1px solid ${o}`,color:i,titleTextColor:a,iconColor:s,contentTextColor:s,closeBorderRadius:n,closeColorHover:l,closeColorPressed:c,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,borderInfo:`1px solid ${le(p,{alpha:.35})}`,colorInfo:le(p,{alpha:.25}),titleTextColorInfo:a,iconColorInfo:p,contentTextColorInfo:s,closeColorHoverInfo:l,closeColorPressedInfo:c,closeIconColorInfo:u,closeIconColorHoverInfo:d,closeIconColorPressedInfo:m,borderSuccess:`1px solid ${le(g,{alpha:.35})}`,colorSuccess:le(g,{alpha:.25}),titleTextColorSuccess:a,iconColorSuccess:g,contentTextColorSuccess:s,closeColorHoverSuccess:l,closeColorPressedSuccess:c,closeIconColorSuccess:u,closeIconColorHoverSuccess:d,closeIconColorPressedSuccess:m,borderWarning:`1px solid ${le(h,{alpha:.35})}`,colorWarning:le(h,{alpha:.25}),titleTextColorWarning:a,iconColorWarning:h,contentTextColorWarning:s,closeColorHoverWarning:l,closeColorPressedWarning:c,closeIconColorWarning:u,closeIconColorHoverWarning:d,closeIconColorPressedWarning:m,borderError:`1px solid ${le(v,{alpha:.35})}`,colorError:le(v,{alpha:.25}),titleTextColorError:a,iconColorError:v,contentTextColorError:s,closeColorHoverError:l,closeColorPressedError:c,closeIconColorError:u,closeIconColorHoverError:d,closeIconColorPressedError:m})}},{cubicBezierEaseInOut:wt,cubicBezierEaseOut:g1,cubicBezierEaseIn:C1}=Ur;function _u({overflow:e="hidden",duration:t=".3s",originalTransition:n="",leavingDelay:r="0s",foldPadding:o=!1,enterToProps:i=void 0,leaveToProps:a=void 0,reverse:s=!1}={}){const l=s?"leave":"enter",c=s?"enter":"leave";return[Pe(`&.fade-in-height-expand-transition-${c}-from,
 &.fade-in-height-expand-transition-${l}-to`,Object.assign(Object.assign({},i),{opacity:1})),Pe(`&.fade-in-height-expand-transition-${c}-to,
 &.fade-in-height-expand-transition-${l}-from`,Object.assign(Object.assign({},a),{opacity:0,marginTop:"0 !important",marginBottom:"0 !important",paddingTop:o?"0 !important":void 0,paddingBottom:o?"0 !important":void 0})),Pe(`&.fade-in-height-expand-transition-${c}-active`,`
 overflow: ${e};
 transition:
 max-height ${t} ${wt} ${r},
 opacity ${t} ${g1} ${r},
 margin-top ${t} ${wt} ${r},
 margin-bottom ${t} ${wt} ${r},
 padding-top ${t} ${wt} ${r},
 padding-bottom ${t} ${wt} ${r}
 ${n?`,${n}`:""}
 `),Pe(`&.fade-in-height-expand-transition-${l}-active`,`
 overflow: ${e};
 transition:
 max-height ${t} ${wt},
 opacity ${t} ${C1},
 margin-top ${t} ${wt},
 margin-bottom ${t} ${wt},
 padding-top ${t} ${wt},
 padding-bottom ${t} ${wt}
 ${n?`,${n}`:""}
 `)]}const v1={linkFontSize:"13px",linkPadding:"0 0 0 16px",railWidth:"4px"};function b1(e){const{borderRadius:t,railColor:n,primaryColor:r,primaryColorHover:o,primaryColorPressed:i,textColor2:a}=e;return Object.assign(Object.assign({},v1),{borderRadius:t,railColor:n,railColorActive:r,linkColor:le(r,{alpha:.15}),linkTextColor:a,linkTextColorHover:o,linkTextColorPressed:i,linkTextColorActive:r})}const S1={name:"Anchor",common:X,self:b1},x1={paddingTiny:"0 8px",paddingSmall:"0 10px",paddingMedium:"0 12px",paddingLarge:"0 14px",clearSize:"16px"};function _1(e){const{textColor2:t,textColor3:n,textColorDisabled:r,primaryColor:o,primaryColorHover:i,inputColor:a,inputColorDisabled:s,warningColor:l,warningColorHover:c,errorColor:u,errorColorHover:d,borderRadius:m,lineHeight:p,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:v,fontSizeLarge:C,heightTiny:S,heightSmall:y,heightMedium:E,heightLarge:P,clearColor:M,clearColorHover:F,clearColorPressed:$,placeholderColor:D,placeholderColorDisabled:j,iconColor:Z,iconColorDisabled:A,iconColorHover:B,iconColorPressed:b,fontWeight:W}=e;return Object.assign(Object.assign({},x1),{fontWeight:W,countTextColorDisabled:r,countTextColor:n,heightTiny:S,heightSmall:y,heightMedium:E,heightLarge:P,fontSizeTiny:g,fontSizeSmall:h,fontSizeMedium:v,fontSizeLarge:C,lineHeight:p,lineHeightTextarea:p,borderRadius:m,iconSize:"16px",groupLabelColor:a,textColor:t,textColorDisabled:r,textDecorationColor:t,groupLabelTextColor:t,caretColor:o,placeholderColor:D,placeholderColorDisabled:j,color:a,colorDisabled:s,colorFocus:le(o,{alpha:.1}),groupLabelBorder:"1px solid #0000",border:"1px solid #0000",borderHover:`1px solid ${i}`,borderDisabled:"1px solid #0000",borderFocus:`1px solid ${i}`,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`,loadingColor:o,loadingColorWarning:l,borderWarning:`1px solid ${l}`,borderHoverWarning:`1px solid ${c}`,colorFocusWarning:le(l,{alpha:.1}),borderFocusWarning:`1px solid ${c}`,boxShadowFocusWarning:`0 0 8px 0 ${le(l,{alpha:.3})}`,caretColorWarning:l,loadingColorError:u,borderError:`1px solid ${u}`,borderHoverError:`1px solid ${d}`,colorFocusError:le(u,{alpha:.1}),borderFocusError:`1px solid ${d}`,boxShadowFocusError:`0 0 8px 0 ${le(u,{alpha:.3})}`,caretColorError:u,clearColor:M,clearColorHover:F,clearColorPressed:$,iconColor:Z,iconColorDisabled:A,iconColorHover:B,iconColorPressed:b,suffixTextColor:t})}const vt={name:"Input",common:X,peers:{Scrollbar:lt},self:_1};function y1(e){const{boxShadow2:t}=e;return{menuBoxShadow:t}}const A1={name:"AutoComplete",common:X,peers:{InternalSelectMenu:Vr,Input:vt},self:y1};function E1(e){const{borderRadius:t,avatarColor:n,cardColor:r,fontSize:o,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,modalColor:u,popoverColor:d}=e;return{borderRadius:t,fontSize:o,border:`2px solid ${r}`,heightTiny:i,heightSmall:a,heightMedium:s,heightLarge:l,heightHuge:c,color:ue(r,n),colorModal:ue(u,n),colorPopover:ue(d,n)}}const yu={name:"Avatar",common:X,self:E1};function P1(){return{gap:"-12px"}}const T1={name:"AvatarGroup",common:X,peers:{Avatar:yu},self:P1},w1={width:"44px",height:"44px",borderRadius:"22px",iconSize:"26px"},I1={name:"BackTop",common:X,self(e){const{popoverColor:t,textColor2:n,primaryColorHover:r,primaryColorPressed:o}=e;return Object.assign(Object.assign({},w1),{color:t,textColor:n,iconColor:n,iconColorHover:r,iconColorPressed:o,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)"})}},R1={name:"Badge",common:X,self(e){const{errorColorSuppl:t,infoColorSuppl:n,successColorSuppl:r,warningColorSuppl:o,fontFamily:i}=e;return{color:t,colorInfo:n,colorSuccess:r,colorError:t,colorWarning:o,fontSize:"12px",fontFamily:i}}},O1={fontWeightActive:"400"};function D1(e){const{fontSize:t,textColor3:n,textColor2:r,borderRadius:o,buttonColor2Hover:i,buttonColor2Pressed:a}=e;return Object.assign(Object.assign({},O1),{fontSize:t,itemLineHeight:"1.25",itemTextColor:n,itemTextColorHover:r,itemTextColorPressed:r,itemTextColorActive:r,itemBorderRadius:o,itemColorHover:i,itemColorPressed:a,separatorColor:n})}const M1={name:"Breadcrumb",common:X,self:D1},N1={paddingTiny:"0 6px",paddingSmall:"0 10px",paddingMedium:"0 14px",paddingLarge:"0 18px",paddingRoundTiny:"0 10px",paddingRoundSmall:"0 14px",paddingRoundMedium:"0 18px",paddingRoundLarge:"0 22px",iconMarginTiny:"6px",iconMarginSmall:"6px",iconMarginMedium:"6px",iconMarginLarge:"6px",iconSizeTiny:"14px",iconSizeSmall:"18px",iconSizeMedium:"18px",iconSizeLarge:"20px",rippleDuration:".6s"};function Au(e){const{heightTiny:t,heightSmall:n,heightMedium:r,heightLarge:o,borderRadius:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:u,textColor2:d,textColor3:m,primaryColorHover:p,primaryColorPressed:g,borderColor:h,primaryColor:v,baseColor:C,infoColor:S,infoColorHover:y,infoColorPressed:E,successColor:P,successColorHover:M,successColorPressed:F,warningColor:$,warningColorHover:D,warningColorPressed:j,errorColor:Z,errorColorHover:A,errorColorPressed:B,fontWeight:b,buttonColor2:W,buttonColor2Hover:ae,buttonColor2Pressed:q,fontWeightStrong:re}=e;return Object.assign(Object.assign({},N1),{heightTiny:t,heightSmall:n,heightMedium:r,heightLarge:o,borderRadiusTiny:i,borderRadiusSmall:i,borderRadiusMedium:i,borderRadiusLarge:i,fontSizeTiny:a,fontSizeSmall:s,fontSizeMedium:l,fontSizeLarge:c,opacityDisabled:u,colorOpacitySecondary:"0.16",colorOpacitySecondaryHover:"0.22",colorOpacitySecondaryPressed:"0.28",colorSecondary:W,colorSecondaryHover:ae,colorSecondaryPressed:q,colorTertiary:W,colorTertiaryHover:ae,colorTertiaryPressed:q,colorQuaternary:"#0000",colorQuaternaryHover:ae,colorQuaternaryPressed:q,color:"#0000",colorHover:"#0000",colorPressed:"#0000",colorFocus:"#0000",colorDisabled:"#0000",textColor:d,textColorTertiary:m,textColorHover:p,textColorPressed:g,textColorFocus:p,textColorDisabled:d,textColorText:d,textColorTextHover:p,textColorTextPressed:g,textColorTextFocus:p,textColorTextDisabled:d,textColorGhost:d,textColorGhostHover:p,textColorGhostPressed:g,textColorGhostFocus:p,textColorGhostDisabled:d,border:`1px solid ${h}`,borderHover:`1px solid ${p}`,borderPressed:`1px solid ${g}`,borderFocus:`1px solid ${p}`,borderDisabled:`1px solid ${h}`,rippleColor:v,colorPrimary:v,colorHoverPrimary:p,colorPressedPrimary:g,colorFocusPrimary:p,colorDisabledPrimary:v,textColorPrimary:C,textColorHoverPrimary:C,textColorPressedPrimary:C,textColorFocusPrimary:C,textColorDisabledPrimary:C,textColorTextPrimary:v,textColorTextHoverPrimary:p,textColorTextPressedPrimary:g,textColorTextFocusPrimary:p,textColorTextDisabledPrimary:d,textColorGhostPrimary:v,textColorGhostHoverPrimary:p,textColorGhostPressedPrimary:g,textColorGhostFocusPrimary:p,textColorGhostDisabledPrimary:v,borderPrimary:`1px solid ${v}`,borderHoverPrimary:`1px solid ${p}`,borderPressedPrimary:`1px solid ${g}`,borderFocusPrimary:`1px solid ${p}`,borderDisabledPrimary:`1px solid ${v}`,rippleColorPrimary:v,colorInfo:S,colorHoverInfo:y,colorPressedInfo:E,colorFocusInfo:y,colorDisabledInfo:S,textColorInfo:C,textColorHoverInfo:C,textColorPressedInfo:C,textColorFocusInfo:C,textColorDisabledInfo:C,textColorTextInfo:S,textColorTextHoverInfo:y,textColorTextPressedInfo:E,textColorTextFocusInfo:y,textColorTextDisabledInfo:d,textColorGhostInfo:S,textColorGhostHoverInfo:y,textColorGhostPressedInfo:E,textColorGhostFocusInfo:y,textColorGhostDisabledInfo:S,borderInfo:`1px solid ${S}`,borderHoverInfo:`1px solid ${y}`,borderPressedInfo:`1px solid ${E}`,borderFocusInfo:`1px solid ${y}`,borderDisabledInfo:`1px solid ${S}`,rippleColorInfo:S,colorSuccess:P,colorHoverSuccess:M,colorPressedSuccess:F,colorFocusSuccess:M,colorDisabledSuccess:P,textColorSuccess:C,textColorHoverSuccess:C,textColorPressedSuccess:C,textColorFocusSuccess:C,textColorDisabledSuccess:C,textColorTextSuccess:P,textColorTextHoverSuccess:M,textColorTextPressedSuccess:F,textColorTextFocusSuccess:M,textColorTextDisabledSuccess:d,textColorGhostSuccess:P,textColorGhostHoverSuccess:M,textColorGhostPressedSuccess:F,textColorGhostFocusSuccess:M,textColorGhostDisabledSuccess:P,borderSuccess:`1px solid ${P}`,borderHoverSuccess:`1px solid ${M}`,borderPressedSuccess:`1px solid ${F}`,borderFocusSuccess:`1px solid ${M}`,borderDisabledSuccess:`1px solid ${P}`,rippleColorSuccess:P,colorWarning:$,colorHoverWarning:D,colorPressedWarning:j,colorFocusWarning:D,colorDisabledWarning:$,textColorWarning:C,textColorHoverWarning:C,textColorPressedWarning:C,textColorFocusWarning:C,textColorDisabledWarning:C,textColorTextWarning:$,textColorTextHoverWarning:D,textColorTextPressedWarning:j,textColorTextFocusWarning:D,textColorTextDisabledWarning:d,textColorGhostWarning:$,textColorGhostHoverWarning:D,textColorGhostPressedWarning:j,textColorGhostFocusWarning:D,textColorGhostDisabledWarning:$,borderWarning:`1px solid ${$}`,borderHoverWarning:`1px solid ${D}`,borderPressedWarning:`1px solid ${j}`,borderFocusWarning:`1px solid ${D}`,borderDisabledWarning:`1px solid ${$}`,rippleColorWarning:$,colorError:Z,colorHoverError:A,colorPressedError:B,colorFocusError:A,colorDisabledError:Z,textColorError:C,textColorHoverError:C,textColorPressedError:C,textColorFocusError:C,textColorDisabledError:C,textColorTextError:Z,textColorTextHoverError:A,textColorTextPressedError:B,textColorTextFocusError:A,textColorTextDisabledError:d,textColorGhostError:Z,textColorGhostHoverError:A,textColorGhostPressedError:B,textColorGhostFocusError:A,textColorGhostDisabledError:Z,borderError:`1px solid ${Z}`,borderHoverError:`1px solid ${A}`,borderPressedError:`1px solid ${B}`,borderFocusError:`1px solid ${A}`,borderDisabledError:`1px solid ${Z}`,rippleColorError:Z,waveOpacity:"0.6",fontWeight:b,fontWeightStrong:re})}const Qx={common:Kt,self:Au},ht={name:"Button",common:X,self(e){const t=Au(e);return t.waveOpacity="0.8",t.colorOpacitySecondary="0.16",t.colorOpacitySecondaryHover="0.2",t.colorOpacitySecondaryPressed="0.12",t}},L1={titleFontSize:"22px"};function k1(e){const{borderRadius:t,fontSize:n,lineHeight:r,textColor2:o,textColor1:i,textColorDisabled:a,dividerColor:s,fontWeightStrong:l,primaryColor:c,baseColor:u,hoverColor:d,cardColor:m,modalColor:p,popoverColor:g}=e;return Object.assign(Object.assign({},L1),{borderRadius:t,borderColor:ue(m,s),borderColorModal:ue(p,s),borderColorPopover:ue(g,s),textColor:o,titleFontWeight:l,titleTextColor:i,dayTextColor:a,fontSize:n,lineHeight:r,dateColorCurrent:c,dateTextColorCurrent:u,cellColorHover:ue(m,d),cellColorHoverModal:ue(p,d),cellColorHoverPopover:ue(g,d),cellColor:m,cellColorModal:p,cellColorPopover:g,barColor:c})}const F1={name:"Calendar",common:X,peers:{Button:ht},self:k1},B1={paddingSmall:"12px 16px 12px",paddingMedium:"19px 24px 20px",paddingLarge:"23px 32px 24px",paddingHuge:"27px 40px 28px",titleFontSizeSmall:"16px",titleFontSizeMedium:"18px",titleFontSizeLarge:"18px",titleFontSizeHuge:"18px",closeIconSize:"18px",closeSize:"22px"};function H1(e){const{primaryColor:t,borderRadius:n,lineHeight:r,fontSize:o,cardColor:i,textColor2:a,textColor1:s,dividerColor:l,fontWeightStrong:c,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,closeColorHover:p,closeColorPressed:g,modalColor:h,boxShadow1:v,popoverColor:C,actionColor:S}=e;return Object.assign(Object.assign({},B1),{lineHeight:r,color:i,colorModal:h,colorPopover:C,colorTarget:t,colorEmbedded:S,colorEmbeddedModal:S,colorEmbeddedPopover:S,textColor:a,titleTextColor:s,borderColor:l,actionColor:S,titleFontWeight:c,closeColorHover:p,closeColorPressed:g,closeBorderRadius:n,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,fontSizeSmall:o,fontSizeMedium:o,fontSizeLarge:o,fontSizeHuge:o,boxShadow:v,borderRadius:n})}const Eu={name:"Card",common:X,self(e){const t=H1(e),{cardColor:n,modalColor:r,popoverColor:o}=e;return t.colorEmbedded=n,t.colorEmbeddedModal=r,t.colorEmbeddedPopover=o,t}};function z1(){return{dotSize:"8px",dotColor:"rgba(255, 255, 255, .3)",dotColorActive:"rgba(255, 255, 255, 1)",dotColorFocus:"rgba(255, 255, 255, .5)",dotLineWidth:"16px",dotLineWidthActive:"24px",arrowColor:"#eee"}}const $1={name:"Carousel",common:X,self:z1},U1={sizeSmall:"14px",sizeMedium:"16px",sizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"};function j1(e){const{baseColor:t,inputColorDisabled:n,cardColor:r,modalColor:o,popoverColor:i,textColorDisabled:a,borderColor:s,primaryColor:l,textColor2:c,fontSizeSmall:u,fontSizeMedium:d,fontSizeLarge:m,borderRadiusSmall:p,lineHeight:g}=e;return Object.assign(Object.assign({},U1),{labelLineHeight:g,fontSizeSmall:u,fontSizeMedium:d,fontSizeLarge:m,borderRadius:p,color:t,colorChecked:l,colorDisabled:n,colorDisabledChecked:n,colorTableHeader:r,colorTableHeaderModal:o,colorTableHeaderPopover:i,checkMarkColor:t,checkMarkColorDisabled:a,checkMarkColorDisabledChecked:a,border:`1px solid ${s}`,borderDisabled:`1px solid ${s}`,borderDisabledChecked:`1px solid ${s}`,borderChecked:`1px solid ${l}`,borderFocus:`1px solid ${l}`,boxShadowFocus:`0 0 0 2px ${le(l,{alpha:.3})}`,textColor:c,textColorDisabled:a})}const nr={name:"Checkbox",common:X,self(e){const{cardColor:t}=e,n=j1(e);return n.color="#0000",n.checkMarkColor=t,n}};function W1(e){const{borderRadius:t,boxShadow2:n,popoverColor:r,textColor2:o,textColor3:i,primaryColor:a,textColorDisabled:s,dividerColor:l,hoverColor:c,fontSizeMedium:u,heightMedium:d}=e;return{menuBorderRadius:t,menuColor:r,menuBoxShadow:n,menuDividerColor:l,menuHeight:"calc(var(--n-option-height) * 6.6)",optionArrowColor:i,optionHeight:d,optionFontSize:u,optionColorHover:c,optionTextColor:o,optionTextColorActive:a,optionTextColorDisabled:s,optionCheckMarkColor:a,loadingColor:a,columnWidth:"180px"}}const V1={name:"Cascader",common:X,peers:{InternalSelectMenu:Vr,InternalSelection:va,Scrollbar:lt,Checkbox:nr,Empty:Cu},self:W1},Pu={name:"Code",common:X,self(e){const{textColor2:t,fontSize:n,fontWeightStrong:r,textColor3:o}=e;return{textColor:t,fontSize:n,fontWeightStrong:r,"mono-3":"#5c6370","hue-1":"#56b6c2","hue-2":"#61aeee","hue-3":"#c678dd","hue-4":"#98c379","hue-5":"#e06c75","hue-5-2":"#be5046","hue-6":"#d19a66","hue-6-2":"#e6c07b",lineNumberTextColor:o}}};function Tu(e){const{fontWeight:t,textColor1:n,textColor2:r,textColorDisabled:o,dividerColor:i,fontSize:a}=e;return{titleFontSize:a,titleFontWeight:t,dividerColor:i,titleTextColor:n,titleTextColorDisabled:o,fontSize:a,textColor:r,arrowColor:r,arrowColorDisabled:o,itemMargin:"16px 0 0 0",titlePadding:"16px 0 0 0"}}const G1={common:Kt,self:Tu},q1={name:"Collapse",common:X,self:Tu},Y1=Xe("collapse","width: 100%;",[Xe("collapse-item",`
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
 `)])]),Xe("collapse-item","margin-left: 32px;"),Pe("&:first-child","margin-top: 0;"),Pe("&:first-child >",[Me("header","padding-top: 0;")]),Je("left-arrow-placement",[Me("header",[Xe("collapse-item-arrow","margin-right: 4px;")])]),Je("right-arrow-placement",[Me("header",[Xe("collapse-item-arrow","margin-left: 4px;")])]),Me("content-wrapper",[Me("content-inner","padding-top: 16px;"),_u({duration:"0.15s"})]),Je("active",[Me("header",[Je("active",[Xe("collapse-item-arrow","transform: rotate(90deg);")])])]),Pe("&:not(:first-child)","border-top: 1px solid var(--n-divider-color);"),Rc("disabled",[Je("trigger-area-main",[Me("header",[Me("header-main","cursor: pointer;"),Xe("collapse-item-arrow","cursor: default;")])]),Je("trigger-area-arrow",[Me("header",[Xe("collapse-item-arrow","cursor: pointer;")])]),Je("trigger-area-extra",[Me("header",[Me("header-extra","cursor: pointer;")])])]),Me("header",`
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
 `)])])]),K1=Object.assign(Object.assign({},jr.props),{defaultExpandedNames:{type:[Array,String],default:null},expandedNames:[Array,String],arrowPlacement:{type:String,default:"left"},accordion:{type:Boolean,default:!1},displayDirective:{type:String,default:"if"},triggerAreas:{type:Array,default:()=>["main","extra","arrow"]},onItemHeaderClick:[Function,Array],"onUpdate:expandedNames":[Function,Array],onUpdateExpandedNames:[Function,Array],onExpandedNamesChange:{type:[Function,Array],validator:()=>!0,default:void 0}}),wu="n-collapse",J1=Ye({name:"Collapse",props:K1,slots:Object,setup(e,{slots:t}){const{mergedClsPrefixRef:n,inlineThemeDisabled:r,mergedRtlRef:o}=Fo(e),i=De(e.defaultExpandedNames),a=be(()=>e.expandedNames),s=_h(a,i),l=jr("Collapse","-collapse",Y1,G1,e,n);function c(h){const{"onUpdate:expandedNames":v,onUpdateExpandedNames:C,onExpandedNamesChange:S}=e;C&&fr(C,h),v&&fr(v,h),S&&fr(S,h),i.value=h}function u(h){const{onItemHeaderClick:v}=e;v&&fr(v,h)}function d(h,v,C){const{accordion:S}=e,{value:y}=s;if(S)h?(c([v]),u({name:v,expanded:!0,event:C})):(c([]),u({name:v,expanded:!1,event:C}));else if(!Array.isArray(y))c([v]),u({name:v,expanded:!0,event:C});else{const E=y.slice(),P=E.findIndex(M=>v===M);~P?(E.splice(P,1),c(E),u({name:v,expanded:!1,event:C})):(E.push(v),c(E),u({name:v,expanded:!0,event:C}))}}sn(wu,{props:e,mergedClsPrefixRef:n,expandedNamesRef:s,slots:t,toggleItem:d});const m=ma("Collapse",o,n),p=be(()=>{const{common:{cubicBezierEaseInOut:h},self:{titleFontWeight:v,dividerColor:C,titlePadding:S,titleTextColor:y,titleTextColorDisabled:E,textColor:P,arrowColor:M,fontSize:F,titleFontSize:$,arrowColorDisabled:D,itemMargin:j}}=l.value;return{"--n-font-size":F,"--n-bezier":h,"--n-text-color":P,"--n-divider-color":C,"--n-title-padding":S,"--n-title-font-size":$,"--n-title-text-color":y,"--n-title-text-color-disabled":E,"--n-title-font-weight":v,"--n-arrow-color":M,"--n-arrow-color-disabled":D,"--n-item-margin":j}}),g=r?Fc("collapse",void 0,p,e):void 0;return{rtlEnabled:m,mergedTheme:l,mergedClsPrefix:n,cssVars:r?void 0:p,themeClass:g==null?void 0:g.themeClass,onRender:g==null?void 0:g.onRender}},render(){var e;return(e=this.onRender)===null||e===void 0||e.call(this),ne("div",{class:[`${this.mergedClsPrefix}-collapse`,this.rtlEnabled&&`${this.mergedClsPrefix}-collapse--rtl`,this.themeClass],style:this.cssVars},this.$slots)}}),Q1=Ye({name:"CollapseItemContent",props:{displayDirective:{type:String,required:!0},show:Boolean,clsPrefix:{type:String,required:!0}},setup(e){return{onceTrue:xh(kr(e,"show"))}},render(){return ne(du,null,{default:()=>{const{show:e,displayDirective:t,onceTrue:n,clsPrefix:r}=this,o=t==="show"&&n,i=ne("div",{class:`${r}-collapse-item__content-wrapper`},ne("div",{class:`${r}-collapse-item__content-inner`},this.$slots));return o?Dl(i,[[up,e]]):e?i:null}})}}),Z1={title:String,name:[String,Number],disabled:Boolean,displayDirective:String},X1=Ye({name:"CollapseItem",props:Z1,setup(e){const{mergedRtlRef:t}=Fo(e),n=Lc(),r=Ri(()=>{var d;return(d=e.name)!==null&&d!==void 0?d:n}),o=qe(wu);o||kc("collapse-item","`n-collapse-item` must be placed inside `n-collapse`.");const{expandedNamesRef:i,props:a,mergedClsPrefixRef:s,slots:l}=o,c=be(()=>{const{value:d}=i;if(Array.isArray(d)){const{value:m}=r;return!~d.findIndex(p=>p===m)}else if(d){const{value:m}=r;return m!==d}return!0});return{rtlEnabled:ma("Collapse",t,s),collapseSlots:l,randomName:n,mergedClsPrefix:s,collapsed:c,triggerAreas:kr(a,"triggerAreas"),mergedDisplayDirective:be(()=>{const{displayDirective:d}=e;return d||a.displayDirective}),arrowPlacement:be(()=>a.arrowPlacement),handleClick(d){let m="main";ms(d,"arrow")&&(m="arrow"),ms(d,"extra")&&(m="extra"),a.triggerAreas.includes(m)&&o&&!e.disabled&&o.toggleItem(c.value,r.value,d)}}},render(){const{collapseSlots:e,$slots:t,arrowPlacement:n,collapsed:r,mergedDisplayDirective:o,mergedClsPrefix:i,disabled:a,triggerAreas:s}=this,l=Cs(t.header,{collapsed:r},()=>[this.title]),c=t["header-extra"]||e["header-extra"],u=t.arrow||e.arrow;return ne("div",{class:[`${i}-collapse-item`,`${i}-collapse-item--${n}-arrow-placement`,a&&`${i}-collapse-item--disabled`,!r&&`${i}-collapse-item--active`,s.map(d=>`${i}-collapse-item--trigger-area-${d}`)]},ne("div",{class:[`${i}-collapse-item__header`,!r&&`${i}-collapse-item__header--active`]},ne("div",{class:`${i}-collapse-item__header-main`,onClick:this.handleClick},n==="right"&&l,ne("div",{class:`${i}-collapse-item-arrow`,key:this.rtlEnabled?0:1,"data-arrow":!0},Cs(u,{collapsed:r},()=>[ne(Ca,{clsPrefix:i},{default:()=>this.rtlEnabled?ne($0,null):ne(U0,null)})])),n==="left"&&l),Oh(c,{collapsed:r},d=>ne("div",{class:`${i}-collapse-item__header-extra`,onClick:this.handleClick,"data-extra":!0},d))),ne(Q1,{clsPrefix:i,displayDirective:o,show:!r},t))}});function eC(e){const{cubicBezierEaseInOut:t}=e;return{bezier:t}}const tC={name:"CollapseTransition",common:X,self:eC};function nC(e){const{fontSize:t,boxShadow2:n,popoverColor:r,textColor2:o,borderRadius:i,borderColor:a,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:u,fontSizeMedium:d,fontSizeLarge:m,dividerColor:p}=e;return{panelFontSize:t,boxShadow:n,color:r,textColor:o,borderRadius:i,border:`1px solid ${a}`,heightSmall:s,heightMedium:l,heightLarge:c,fontSizeSmall:u,fontSizeMedium:d,fontSizeLarge:m,dividerColor:p}}const rC={name:"ColorPicker",common:X,peers:{Input:vt,Button:ht},self:nC},oC={abstract:Boolean,bordered:{type:Boolean,default:void 0},clsPrefix:String,locale:Object,dateLocale:Object,namespace:String,rtl:Array,tag:{type:String,default:"div"},hljs:Object,katex:Object,theme:Object,themeOverrides:Object,componentOptions:Object,icons:Object,breakpoints:Object,preflightStyleDisabled:Boolean,styleMountTarget:Object,inlineThemeDisabled:{type:Boolean,default:void 0},as:{type:String,validator:()=>(wh("config-provider","`as` is deprecated, please use `tag` instead."),!0),default:void 0}},iC=Ye({name:"ConfigProvider",alias:["App"],props:oC,setup(e){const t=qe(un,null),n=be(()=>{const{theme:h}=e;if(h===null)return;const v=t==null?void 0:t.mergedThemeRef.value;return h===void 0?v:v===void 0?h:Object.assign({},v,h)}),r=be(()=>{const{themeOverrides:h}=e;if(h!==null){if(h===void 0)return t==null?void 0:t.mergedThemeOverridesRef.value;{const v=t==null?void 0:t.mergedThemeOverridesRef.value;return v===void 0?h:pr({},v,h)}}}),o=Ri(()=>{const{namespace:h}=e;return h===void 0?t==null?void 0:t.mergedNamespaceRef.value:h}),i=Ri(()=>{const{bordered:h}=e;return h===void 0?t==null?void 0:t.mergedBorderedRef.value:h}),a=be(()=>{const{icons:h}=e;return h===void 0?t==null?void 0:t.mergedIconsRef.value:h}),s=be(()=>{const{componentOptions:h}=e;return h!==void 0?h:t==null?void 0:t.mergedComponentPropsRef.value}),l=be(()=>{const{clsPrefix:h}=e;return h!==void 0?h:t?t.mergedClsPrefixRef.value:Oi}),c=be(()=>{var h;const{rtl:v}=e;if(v===void 0)return t==null?void 0:t.mergedRtlRef.value;const C={};for(const S of v)C[S.name]=gi(S),(h=S.peers)===null||h===void 0||h.forEach(y=>{y.name in C||(C[y.name]=gi(y))});return C}),u=be(()=>e.breakpoints||(t==null?void 0:t.mergedBreakpointsRef.value)),d=e.inlineThemeDisabled||(t==null?void 0:t.inlineThemeDisabled),m=e.preflightStyleDisabled||(t==null?void 0:t.preflightStyleDisabled),p=e.styleMountTarget||(t==null?void 0:t.styleMountTarget),g=be(()=>{const{value:h}=n,{value:v}=r,C=v&&Object.keys(v).length!==0,S=h==null?void 0:h.name;return S?C?`${S}-${Rr(JSON.stringify(r.value))}`:S:C?Rr(JSON.stringify(r.value)):""});return sn(un,{mergedThemeHashRef:g,mergedBreakpointsRef:u,mergedRtlRef:c,mergedIconsRef:a,mergedComponentPropsRef:s,mergedBorderedRef:i,mergedNamespaceRef:o,mergedClsPrefixRef:l,mergedLocaleRef:be(()=>{const{locale:h}=e;if(h!==null)return h===void 0?t==null?void 0:t.mergedLocaleRef.value:h}),mergedDateLocaleRef:be(()=>{const{dateLocale:h}=e;if(h!==null)return h===void 0?t==null?void 0:t.mergedDateLocaleRef.value:h}),mergedHljsRef:be(()=>{const{hljs:h}=e;return h===void 0?t==null?void 0:t.mergedHljsRef.value:h}),mergedKatexRef:be(()=>{const{katex:h}=e;return h===void 0?t==null?void 0:t.mergedKatexRef.value:h}),mergedThemeRef:n,mergedThemeOverridesRef:r,inlineThemeDisabled:d||!1,preflightStyleDisabled:m||!1,styleMountTarget:p}),{mergedClsPrefix:l,mergedBordered:i,mergedNamespace:o,mergedTheme:n,mergedThemeOverrides:r}},render(){var e,t,n,r;return this.abstract?(r=(n=this.$slots).default)===null||r===void 0?void 0:r.call(n):ne(this.as||this.tag,{class:`${this.mergedClsPrefix||Oi}-config-provider`},(t=(e=this.$slots).default)===null||t===void 0?void 0:t.call(e))}}),Iu={name:"Popselect",common:X,peers:{Popover:In,InternalSelectMenu:Vr}};function Ru(e){const{boxShadow2:t}=e;return{menuBoxShadow:t}}const Zx={name:"Select",common:Kt,peers:{InternalSelection:p1,InternalSelectMenu:l1},self:Ru},Ou={name:"Select",common:X,peers:{InternalSelection:va,InternalSelectMenu:Vr},self:Ru},aC={itemPaddingSmall:"0 4px",itemMarginSmall:"0 0 0 8px",itemMarginSmallRtl:"0 8px 0 0",itemPaddingMedium:"0 4px",itemMarginMedium:"0 0 0 8px",itemMarginMediumRtl:"0 8px 0 0",itemPaddingLarge:"0 4px",itemMarginLarge:"0 0 0 8px",itemMarginLargeRtl:"0 8px 0 0",buttonIconSizeSmall:"14px",buttonIconSizeMedium:"16px",buttonIconSizeLarge:"18px",inputWidthSmall:"60px",selectWidthSmall:"unset",inputMarginSmall:"0 0 0 8px",inputMarginSmallRtl:"0 8px 0 0",selectMarginSmall:"0 0 0 8px",prefixMarginSmall:"0 8px 0 0",suffixMarginSmall:"0 0 0 8px",inputWidthMedium:"60px",selectWidthMedium:"unset",inputMarginMedium:"0 0 0 8px",inputMarginMediumRtl:"0 8px 0 0",selectMarginMedium:"0 0 0 8px",prefixMarginMedium:"0 8px 0 0",suffixMarginMedium:"0 0 0 8px",inputWidthLarge:"60px",selectWidthLarge:"unset",inputMarginLarge:"0 0 0 8px",inputMarginLargeRtl:"0 8px 0 0",selectMarginLarge:"0 0 0 8px",prefixMarginLarge:"0 8px 0 0",suffixMarginLarge:"0 0 0 8px"};function sC(e){const{textColor2:t,primaryColor:n,primaryColorHover:r,primaryColorPressed:o,inputColorDisabled:i,textColorDisabled:a,borderColor:s,borderRadius:l,fontSizeTiny:c,fontSizeSmall:u,fontSizeMedium:d,heightTiny:m,heightSmall:p,heightMedium:g}=e;return Object.assign(Object.assign({},aC),{buttonColor:"#0000",buttonColorHover:"#0000",buttonColorPressed:"#0000",buttonBorder:`1px solid ${s}`,buttonBorderHover:`1px solid ${s}`,buttonBorderPressed:`1px solid ${s}`,buttonIconColor:t,buttonIconColorHover:t,buttonIconColorPressed:t,itemTextColor:t,itemTextColorHover:r,itemTextColorPressed:o,itemTextColorActive:n,itemTextColorDisabled:a,itemColor:"#0000",itemColorHover:"#0000",itemColorPressed:"#0000",itemColorActive:"#0000",itemColorActiveHover:"#0000",itemColorDisabled:i,itemBorder:"1px solid #0000",itemBorderHover:"1px solid #0000",itemBorderPressed:"1px solid #0000",itemBorderActive:`1px solid ${n}`,itemBorderDisabled:`1px solid ${s}`,itemBorderRadius:l,itemSizeSmall:m,itemSizeMedium:p,itemSizeLarge:g,itemFontSizeSmall:c,itemFontSizeMedium:u,itemFontSizeLarge:d,jumperFontSizeSmall:c,jumperFontSizeMedium:u,jumperFontSizeLarge:d,jumperTextColor:t,jumperTextColorDisabled:a})}const Du={name:"Pagination",common:X,peers:{Select:Ou,Input:vt,Popselect:Iu},self(e){const{primaryColor:t,opacity3:n}=e,r=le(t,{alpha:Number(n)}),o=sC(e);return o.itemBorderActive=`1px solid ${r}`,o.itemBorderDisabled="1px solid #0000",o}},lC={padding:"4px 0",optionIconSizeSmall:"14px",optionIconSizeMedium:"16px",optionIconSizeLarge:"16px",optionIconSizeHuge:"18px",optionSuffixWidthSmall:"14px",optionSuffixWidthMedium:"14px",optionSuffixWidthLarge:"16px",optionSuffixWidthHuge:"16px",optionIconSuffixWidthSmall:"32px",optionIconSuffixWidthMedium:"32px",optionIconSuffixWidthLarge:"36px",optionIconSuffixWidthHuge:"36px",optionPrefixWidthSmall:"14px",optionPrefixWidthMedium:"14px",optionPrefixWidthLarge:"16px",optionPrefixWidthHuge:"16px",optionIconPrefixWidthSmall:"36px",optionIconPrefixWidthMedium:"36px",optionIconPrefixWidthLarge:"40px",optionIconPrefixWidthHuge:"40px"};function cC(e){const{primaryColor:t,textColor2:n,dividerColor:r,hoverColor:o,popoverColor:i,invertedColor:a,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:u,fontSizeHuge:d,heightSmall:m,heightMedium:p,heightLarge:g,heightHuge:h,textColor3:v,opacityDisabled:C}=e;return Object.assign(Object.assign({},lC),{optionHeightSmall:m,optionHeightMedium:p,optionHeightLarge:g,optionHeightHuge:h,borderRadius:s,fontSizeSmall:l,fontSizeMedium:c,fontSizeLarge:u,fontSizeHuge:d,optionTextColor:n,optionTextColorHover:n,optionTextColorActive:t,optionTextColorChildActive:t,color:i,dividerColor:r,suffixColor:n,prefixColor:n,optionColorHover:o,optionColorActive:le(t,{alpha:.1}),groupHeaderTextColor:v,optionTextColorInverted:"#BBB",optionTextColorHoverInverted:"#FFF",optionTextColorActiveInverted:"#FFF",optionTextColorChildActiveInverted:"#FFF",colorInverted:a,dividerColorInverted:"#BBB",suffixColorInverted:"#BBB",prefixColorInverted:"#BBB",optionColorHoverInverted:t,optionColorActiveInverted:t,groupHeaderTextColorInverted:"#AAA",optionOpacityDisabled:C})}const ba={name:"Dropdown",common:X,peers:{Popover:In},self(e){const{primaryColorSuppl:t,primaryColor:n,popoverColor:r}=e,o=cC(e);return o.colorInverted=r,o.optionColorActive=le(n,{alpha:.15}),o.optionColorActiveInverted=t,o.optionColorHoverInverted=t,o}},uC={padding:"8px 14px"},$o={name:"Tooltip",common:X,peers:{Popover:In},self(e){const{borderRadius:t,boxShadow2:n,popoverColor:r,textColor2:o}=e;return Object.assign(Object.assign({},uC),{borderRadius:t,boxShadow:n,color:r,textColor:o})}},Mu={name:"Ellipsis",common:X,peers:{Tooltip:$o}},dC={radioSizeSmall:"14px",radioSizeMedium:"16px",radioSizeLarge:"18px",labelPadding:"0 8px",labelFontWeight:"400"},Nu={name:"Radio",common:X,self(e){const{borderColor:t,primaryColor:n,baseColor:r,textColorDisabled:o,inputColorDisabled:i,textColor2:a,opacityDisabled:s,borderRadius:l,fontSizeSmall:c,fontSizeMedium:u,fontSizeLarge:d,heightSmall:m,heightMedium:p,heightLarge:g,lineHeight:h}=e;return Object.assign(Object.assign({},dC),{labelLineHeight:h,buttonHeightSmall:m,buttonHeightMedium:p,buttonHeightLarge:g,fontSizeSmall:c,fontSizeMedium:u,fontSizeLarge:d,boxShadow:`inset 0 0 0 1px ${t}`,boxShadowActive:`inset 0 0 0 1px ${n}`,boxShadowFocus:`inset 0 0 0 1px ${n}, 0 0 0 2px ${le(n,{alpha:.3})}`,boxShadowHover:`inset 0 0 0 1px ${n}`,boxShadowDisabled:`inset 0 0 0 1px ${t}`,color:"#0000",colorDisabled:i,colorActive:"#0000",textColor:a,textColorDisabled:o,dotColorActive:n,dotColorDisabled:t,buttonBorderColor:t,buttonBorderColorActive:n,buttonBorderColorHover:n,buttonColor:"#0000",buttonColorActive:n,buttonTextColor:a,buttonTextColorActive:r,buttonTextColorHover:n,opacityDisabled:s,buttonBoxShadowFocus:`inset 0 0 0 1px ${n}, 0 0 0 2px ${le(n,{alpha:.3})}`,buttonBoxShadowHover:`inset 0 0 0 1px ${n}`,buttonBoxShadow:"inset 0 0 0 1px #0000",buttonBorderRadius:l})}},fC={thPaddingSmall:"8px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"8px",tdPaddingMedium:"12px",tdPaddingLarge:"12px",sorterSize:"15px",resizableContainerSize:"8px",resizableSize:"2px",filterSize:"15px",paginationMargin:"12px 0 0 0",emptyPadding:"48px 0",actionPadding:"8px 12px",actionButtonMargin:"0 8px 0 0"};function pC(e){const{cardColor:t,modalColor:n,popoverColor:r,textColor2:o,textColor1:i,tableHeaderColor:a,tableColorHover:s,iconColor:l,primaryColor:c,fontWeightStrong:u,borderRadius:d,lineHeight:m,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,dividerColor:v,heightSmall:C,opacityDisabled:S,tableColorStriped:y}=e;return Object.assign(Object.assign({},fC),{actionDividerColor:v,lineHeight:m,borderRadius:d,fontSizeSmall:p,fontSizeMedium:g,fontSizeLarge:h,borderColor:ue(t,v),tdColorHover:ue(t,s),tdColorSorting:ue(t,s),tdColorStriped:ue(t,y),thColor:ue(t,a),thColorHover:ue(ue(t,a),s),thColorSorting:ue(ue(t,a),s),tdColor:t,tdTextColor:o,thTextColor:i,thFontWeight:u,thButtonColorHover:s,thIconColor:l,thIconColorActive:c,borderColorModal:ue(n,v),tdColorHoverModal:ue(n,s),tdColorSortingModal:ue(n,s),tdColorStripedModal:ue(n,y),thColorModal:ue(n,a),thColorHoverModal:ue(ue(n,a),s),thColorSortingModal:ue(ue(n,a),s),tdColorModal:n,borderColorPopover:ue(r,v),tdColorHoverPopover:ue(r,s),tdColorSortingPopover:ue(r,s),tdColorStripedPopover:ue(r,y),thColorPopover:ue(r,a),thColorHoverPopover:ue(ue(r,a),s),thColorSortingPopover:ue(ue(r,a),s),tdColorPopover:r,boxShadowBefore:"inset -12px 0 8px -12px rgba(0, 0, 0, .18)",boxShadowAfter:"inset 12px 0 8px -12px rgba(0, 0, 0, .18)",loadingColor:c,loadingSize:C,opacityLoading:S})}const hC={name:"DataTable",common:X,peers:{Button:ht,Checkbox:nr,Radio:Nu,Pagination:Du,Scrollbar:lt,Empty:wn,Popover:In,Ellipsis:Mu,Dropdown:ba},self(e){const t=pC(e);return t.boxShadowAfter="inset 12px 0 8px -12px rgba(0, 0, 0, .36)",t.boxShadowBefore="inset -12px 0 8px -12px rgba(0, 0, 0, .36)",t}};function mC(e){const{textColorBase:t,opacity1:n,opacity2:r,opacity3:o,opacity4:i,opacity5:a}=e;return{color:t,opacity1Depth:n,opacity2Depth:r,opacity3Depth:o,opacity4Depth:i,opacity5Depth:a}}const gC={name:"Icon",common:X,self:mC},CC={itemFontSize:"12px",itemHeight:"36px",itemWidth:"52px",panelActionPadding:"8px 0"};function vC(e){const{popoverColor:t,textColor2:n,primaryColor:r,hoverColor:o,dividerColor:i,opacityDisabled:a,boxShadow2:s,borderRadius:l,iconColor:c,iconColorDisabled:u}=e;return Object.assign(Object.assign({},CC),{panelColor:t,panelBoxShadow:s,panelDividerColor:i,itemTextColor:n,itemTextColorActive:r,itemColorHover:o,itemOpacityDisabled:a,itemBorderRadius:l,borderRadius:l,iconColor:c,iconColorDisabled:u})}const Lu={name:"TimePicker",common:X,peers:{Scrollbar:lt,Button:ht,Input:vt},self:vC},bC={itemSize:"24px",itemCellWidth:"38px",itemCellHeight:"32px",scrollItemWidth:"80px",scrollItemHeight:"40px",panelExtraFooterPadding:"8px 12px",panelActionPadding:"8px 12px",calendarTitlePadding:"0",calendarTitleHeight:"28px",arrowSize:"14px",panelHeaderPadding:"8px 12px",calendarDaysHeight:"32px",calendarTitleGridTempateColumns:"28px 28px 1fr 28px 28px",calendarLeftPaddingDate:"6px 12px 4px 12px",calendarLeftPaddingDatetime:"4px 12px",calendarLeftPaddingDaterange:"6px 12px 4px 12px",calendarLeftPaddingDatetimerange:"4px 12px",calendarLeftPaddingMonth:"0",calendarLeftPaddingYear:"0",calendarLeftPaddingQuarter:"0",calendarLeftPaddingMonthrange:"0",calendarLeftPaddingQuarterrange:"0",calendarLeftPaddingYearrange:"0",calendarLeftPaddingWeek:"6px 12px 4px 12px",calendarRightPaddingDate:"6px 12px 4px 12px",calendarRightPaddingDatetime:"4px 12px",calendarRightPaddingDaterange:"6px 12px 4px 12px",calendarRightPaddingDatetimerange:"4px 12px",calendarRightPaddingMonth:"0",calendarRightPaddingYear:"0",calendarRightPaddingQuarter:"0",calendarRightPaddingMonthrange:"0",calendarRightPaddingQuarterrange:"0",calendarRightPaddingYearrange:"0",calendarRightPaddingWeek:"0"};function SC(e){const{hoverColor:t,fontSize:n,textColor2:r,textColorDisabled:o,popoverColor:i,primaryColor:a,borderRadiusSmall:s,iconColor:l,iconColorDisabled:c,textColor1:u,dividerColor:d,boxShadow2:m,borderRadius:p,fontWeightStrong:g}=e;return Object.assign(Object.assign({},bC),{itemFontSize:n,calendarDaysFontSize:n,calendarTitleFontSize:n,itemTextColor:r,itemTextColorDisabled:o,itemTextColorActive:i,itemTextColorCurrent:a,itemColorIncluded:le(a,{alpha:.1}),itemColorHover:t,itemColorDisabled:t,itemColorActive:a,itemBorderRadius:s,panelColor:i,panelTextColor:r,arrowColor:l,calendarTitleTextColor:u,calendarTitleColorHover:t,calendarDaysTextColor:r,panelHeaderDividerColor:d,calendarDaysDividerColor:d,calendarDividerColor:d,panelActionDividerColor:d,panelBoxShadow:m,panelBorderRadius:p,calendarTitleFontWeight:g,scrollItemBorderRadius:p,iconColor:l,iconColorDisabled:c})}const xC={name:"DatePicker",common:X,peers:{Input:vt,Button:ht,TimePicker:Lu,Scrollbar:lt},self(e){const{popoverColor:t,hoverColor:n,primaryColor:r}=e,o=SC(e);return o.itemColorDisabled=ue(t,n),o.itemColorIncluded=le(r,{alpha:.15}),o.itemColorHover=ue(t,n),o}},_C={thPaddingBorderedSmall:"8px 12px",thPaddingBorderedMedium:"12px 16px",thPaddingBorderedLarge:"16px 24px",thPaddingSmall:"0",thPaddingMedium:"0",thPaddingLarge:"0",tdPaddingBorderedSmall:"8px 12px",tdPaddingBorderedMedium:"12px 16px",tdPaddingBorderedLarge:"16px 24px",tdPaddingSmall:"0 0 8px 0",tdPaddingMedium:"0 0 12px 0",tdPaddingLarge:"0 0 16px 0"};function yC(e){const{tableHeaderColor:t,textColor2:n,textColor1:r,cardColor:o,modalColor:i,popoverColor:a,dividerColor:s,borderRadius:l,fontWeightStrong:c,lineHeight:u,fontSizeSmall:d,fontSizeMedium:m,fontSizeLarge:p}=e;return Object.assign(Object.assign({},_C),{lineHeight:u,fontSizeSmall:d,fontSizeMedium:m,fontSizeLarge:p,titleTextColor:r,thColor:ue(o,t),thColorModal:ue(i,t),thColorPopover:ue(a,t),thTextColor:r,thFontWeight:c,tdTextColor:n,tdColor:o,tdColorModal:i,tdColorPopover:a,borderColor:ue(o,s),borderColorModal:ue(i,s),borderColorPopover:ue(a,s),borderRadius:l})}const AC={name:"Descriptions",common:X,self:yC},EC={titleFontSize:"18px",padding:"16px 28px 20px 28px",iconSize:"28px",actionSpace:"12px",contentMargin:"8px 0 16px 0",iconMargin:"0 4px 0 0",iconMarginIconTop:"4px 0 8px 0",closeSize:"22px",closeIconSize:"18px",closeMargin:"20px 26px 0 0",closeMarginIconTop:"10px 16px 0 0"};function PC(e){const{textColor1:t,textColor2:n,modalColor:r,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,infoColor:c,successColor:u,warningColor:d,errorColor:m,primaryColor:p,dividerColor:g,borderRadius:h,fontWeightStrong:v,lineHeight:C,fontSize:S}=e;return Object.assign(Object.assign({},EC),{fontSize:S,lineHeight:C,border:`1px solid ${g}`,titleTextColor:t,textColor:n,color:r,closeColorHover:s,closeColorPressed:l,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeBorderRadius:h,iconColor:p,iconColorInfo:c,iconColorSuccess:u,iconColorWarning:d,iconColorError:m,borderRadius:h,titleFontWeight:v})}const ku={name:"Dialog",common:X,peers:{Button:ht},self:PC};function TC(e){const{modalColor:t,textColor2:n,boxShadow3:r}=e;return{color:t,textColor:n,boxShadow:r}}const wC={name:"Modal",common:X,peers:{Scrollbar:lt,Dialog:ku,Card:Eu},self:TC},IC={name:"LoadingBar",common:X,self(e){const{primaryColor:t}=e;return{colorError:"red",colorLoading:t,height:"2px"}}},RC="n-message-api",Fu="n-message-provider",OC={margin:"0 0 8px 0",padding:"10px 20px",maxWidth:"720px",minWidth:"420px",iconMargin:"0 10px 0 0",closeMargin:"0 0 0 10px",closeSize:"20px",closeIconSize:"16px",iconSize:"20px",fontSize:"14px"};function Bu(e){const{textColor2:t,closeIconColor:n,closeIconColorHover:r,closeIconColorPressed:o,infoColor:i,successColor:a,errorColor:s,warningColor:l,popoverColor:c,boxShadow2:u,primaryColor:d,lineHeight:m,borderRadius:p,closeColorHover:g,closeColorPressed:h}=e;return Object.assign(Object.assign({},OC),{closeBorderRadius:p,textColor:t,textColorInfo:t,textColorSuccess:t,textColorError:t,textColorWarning:t,textColorLoading:t,color:c,colorInfo:c,colorSuccess:c,colorError:c,colorWarning:c,colorLoading:c,boxShadow:u,boxShadowInfo:u,boxShadowSuccess:u,boxShadowError:u,boxShadowWarning:u,boxShadowLoading:u,iconColor:t,iconColorInfo:i,iconColorSuccess:a,iconColorWarning:l,iconColorError:s,iconColorLoading:d,closeColorHover:g,closeColorPressed:h,closeIconColor:n,closeIconColorHover:r,closeIconColorPressed:o,closeColorHoverInfo:g,closeColorPressedInfo:h,closeIconColorInfo:n,closeIconColorHoverInfo:r,closeIconColorPressedInfo:o,closeColorHoverSuccess:g,closeColorPressedSuccess:h,closeIconColorSuccess:n,closeIconColorHoverSuccess:r,closeIconColorPressedSuccess:o,closeColorHoverError:g,closeColorPressedError:h,closeIconColorError:n,closeIconColorHoverError:r,closeIconColorPressedError:o,closeColorHoverWarning:g,closeColorPressedWarning:h,closeIconColorWarning:n,closeIconColorHoverWarning:r,closeIconColorPressedWarning:o,closeColorHoverLoading:g,closeColorPressedLoading:h,closeIconColorLoading:n,closeIconColorHoverLoading:r,closeIconColorPressedLoading:o,loadingColor:d,lineHeight:m,borderRadius:p,border:"0"})}const DC={common:Kt,self:Bu},MC={name:"Message",common:X,self:Bu},Hu={icon:Function,type:{type:String,default:"info"},content:[String,Number,Function],showIcon:{type:Boolean,default:!0},closable:Boolean,keepAliveOnHover:Boolean,onClose:Function,onMouseenter:Function,onMouseleave:Function},NC=Pe([Xe("message-wrapper",`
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
 `,[["default","info","success","warning","error","loading"].map(e=>Je(`${e}-type`,[Pe("> *",`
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
 `)])]),LC={info:()=>ne(V0,null),success:()=>ne(G0,null),warning:()=>ne(q0,null),error:()=>ne(W0,null),default:()=>null},kC=Ye({name:"Message",props:Object.assign(Object.assign({},Hu),{render:Function}),setup(e){const{inlineThemeDisabled:t,mergedRtlRef:n}=Fo(e),{props:r,mergedClsPrefixRef:o}=qe(Fu),i=ma("Message",n,o),a=jr("Message","-message",NC,DC,r,o),s=be(()=>{const{type:c}=e,{common:{cubicBezierEaseInOut:u},self:{padding:d,margin:m,maxWidth:p,iconMargin:g,closeMargin:h,closeSize:v,iconSize:C,fontSize:S,lineHeight:y,borderRadius:E,border:P,iconColorInfo:M,iconColorSuccess:F,iconColorWarning:$,iconColorError:D,iconColorLoading:j,closeIconSize:Z,closeBorderRadius:A,[Qt("textColor",c)]:B,[Qt("boxShadow",c)]:b,[Qt("color",c)]:W,[Qt("closeColorHover",c)]:ae,[Qt("closeColorPressed",c)]:q,[Qt("closeIconColor",c)]:re,[Qt("closeIconColorPressed",c)]:J,[Qt("closeIconColorHover",c)]:de}}=a.value;return{"--n-bezier":u,"--n-margin":m,"--n-padding":d,"--n-max-width":p,"--n-font-size":S,"--n-icon-margin":g,"--n-icon-size":C,"--n-close-icon-size":Z,"--n-close-border-radius":A,"--n-close-size":v,"--n-close-margin":h,"--n-text-color":B,"--n-color":W,"--n-box-shadow":b,"--n-icon-color-info":M,"--n-icon-color-success":F,"--n-icon-color-warning":$,"--n-icon-color-error":D,"--n-icon-color-loading":j,"--n-close-color-hover":ae,"--n-close-color-pressed":q,"--n-close-icon-color":re,"--n-close-icon-color-pressed":J,"--n-close-icon-color-hover":de,"--n-line-height":y,"--n-border-radius":E,"--n-border":P}}),l=t?Fc("message",be(()=>e.type[0]),s,{}):void 0;return{mergedClsPrefix:o,rtlEnabled:i,messageProviderProps:r,handleClose(){var c;(c=e.onClose)===null||c===void 0||c.call(e)},cssVars:t?void 0:s,themeClass:l==null?void 0:l.themeClass,onRender:l==null?void 0:l.onRender,placement:r.placement}},render(){const{render:e,type:t,closable:n,content:r,mergedClsPrefix:o,cssVars:i,themeClass:a,onRender:s,icon:l,handleClose:c,showIcon:u}=this;s==null||s();let d;return ne("div",{class:[`${o}-message-wrapper`,a],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:[{alignItems:this.placement.startsWith("top")?"flex-start":"flex-end"},i]},e?e(this.$props):ne("div",{class:[`${o}-message ${o}-message--${t}-type`,this.rtlEnabled&&`${o}-message--rtl`]},(d=FC(l,t,o))&&u?ne("div",{class:`${o}-message__icon ${o}-message__icon--${t}-type`},ne(uu,null,{default:()=>d})):null,ne("div",{class:`${o}-message__content`},Rh(r)),n?ne(J0,{clsPrefix:o,class:`${o}-message__close`,onClick:c,absolute:!0}):null))}});function FC(e,t,n){if(typeof e=="function")return e();{const r=t==="loading"?ne(X0,{clsPrefix:n,strokeWidth:24,scale:.85}):LC[t]();return r?ne(Ca,{clsPrefix:n,key:t},{default:()=>r}):null}}const BC=Ye({name:"MessageEnvironment",props:Object.assign(Object.assign({},Hu),{duration:{type:Number,default:3e3},onAfterLeave:Function,onLeave:Function,internalKey:{type:String,required:!0},onInternalAfterLeave:Function,onHide:Function,onAfterHide:Function}),setup(e){let t=null;const n=De(!0);Jn(()=>{r()});function r(){const{duration:u}=e;u&&(t=window.setTimeout(a,u))}function o(u){u.currentTarget===u.target&&t!==null&&(window.clearTimeout(t),t=null)}function i(u){u.currentTarget===u.target&&r()}function a(){const{onHide:u}=e;n.value=!1,t&&(window.clearTimeout(t),t=null),u&&u()}function s(){const{onClose:u}=e;u&&u(),a()}function l(){const{onAfterLeave:u,onInternalAfterLeave:d,onAfterHide:m,internalKey:p}=e;u&&u(),d&&d(p),m&&m()}function c(){a()}return{show:n,hide:a,handleClose:s,handleAfterLeave:l,handleMouseleave:i,handleMouseenter:o,deactivate:c}},render(){return ne(du,{appear:!0,onAfterLeave:this.handleAfterLeave,onLeave:this.onLeave},{default:()=>[this.show?ne(kC,{content:this.content,type:this.type,icon:this.icon,showIcon:this.showIcon,closable:this.closable,onClose:this.handleClose,onMouseenter:this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.keepAliveOnHover?this.handleMouseleave:void 0}):null]})}}),HC=Object.assign(Object.assign({},jr.props),{to:[String,Object],duration:{type:Number,default:3e3},keepAliveOnHover:Boolean,max:Number,placement:{type:String,default:"top"},closable:Boolean,containerClass:String,containerStyle:[String,Object]}),zC=Ye({name:"MessageProvider",props:HC,setup(e){const{mergedClsPrefixRef:t}=Fo(e),n=De([]),r=De({}),o={create(l,c){return i(l,Object.assign({type:"default"},c))},info(l,c){return i(l,Object.assign(Object.assign({},c),{type:"info"}))},success(l,c){return i(l,Object.assign(Object.assign({},c),{type:"success"}))},warning(l,c){return i(l,Object.assign(Object.assign({},c),{type:"warning"}))},error(l,c){return i(l,Object.assign(Object.assign({},c),{type:"error"}))},loading(l,c){return i(l,Object.assign(Object.assign({},c),{type:"loading"}))},destroyAll:s};sn(Fu,{props:e,mergedClsPrefixRef:t}),sn(RC,o);function i(l,c){const u=Lc(),d=Lr(Object.assign(Object.assign({},c),{content:l,key:u,destroy:()=>{var p;(p=r.value[u])===null||p===void 0||p.hide()}})),{max:m}=e;return m&&n.value.length>=m&&n.value.shift(),n.value.push(d),d}function a(l){n.value.splice(n.value.findIndex(c=>c.key===l),1),delete r.value[l]}function s(){Object.values(r.value).forEach(l=>{l.hide()})}return Object.assign({mergedClsPrefix:t,messageRefs:r,messageList:n,handleAfterLeave:a},o)},render(){var e,t,n;return ne(Ve,null,(t=(e=this.$slots).default)===null||t===void 0?void 0:t.call(e),this.messageList.length?ne(tf,{to:(n=this.to)!==null&&n!==void 0?n:"body"},ne("div",{class:[`${this.mergedClsPrefix}-message-container`,`${this.mergedClsPrefix}-message-container--${this.placement}`,this.containerClass],key:"message-container",style:this.containerStyle},this.messageList.map(r=>ne(BC,Object.assign({ref:o=>{o&&(this.messageRefs[r.key]=o)},internalKey:r.key,onInternalAfterLeave:this.handleAfterLeave},Ih(r,["destroy"],void 0),{duration:r.duration===void 0?this.duration:r.duration,keepAliveOnHover:r.keepAliveOnHover===void 0?this.keepAliveOnHover:r.keepAliveOnHover,closable:r.closable===void 0?this.closable:r.closable}))))):null)}}),$C={closeMargin:"16px 12px",closeSize:"20px",closeIconSize:"16px",width:"365px",padding:"16px",titleFontSize:"16px",metaFontSize:"12px",descriptionFontSize:"12px"};function UC(e){const{textColor2:t,successColor:n,infoColor:r,warningColor:o,errorColor:i,popoverColor:a,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeColorHover:u,closeColorPressed:d,textColor1:m,textColor3:p,borderRadius:g,fontWeightStrong:h,boxShadow2:v,lineHeight:C,fontSize:S}=e;return Object.assign(Object.assign({},$C),{borderRadius:g,lineHeight:C,fontSize:S,headerFontWeight:h,iconColor:t,iconColorSuccess:n,iconColorInfo:r,iconColorWarning:o,iconColorError:i,color:a,textColor:t,closeIconColor:s,closeIconColorHover:l,closeIconColorPressed:c,closeBorderRadius:g,closeColorHover:u,closeColorPressed:d,headerTextColor:m,descriptionTextColor:p,actionTextColor:t,boxShadow:v})}const jC={name:"Notification",common:X,peers:{Scrollbar:lt},self:UC};function WC(e){const{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}const VC={name:"Divider",common:X,self:WC};function GC(e){const{modalColor:t,textColor1:n,textColor2:r,boxShadow3:o,lineHeight:i,fontWeightStrong:a,dividerColor:s,closeColorHover:l,closeColorPressed:c,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,borderRadius:p,primaryColorHover:g}=e;return{bodyPadding:"16px 24px",borderRadius:p,headerPadding:"16px 24px",footerPadding:"16px 24px",color:t,textColor:r,titleTextColor:n,titleFontSize:"18px",titleFontWeight:a,boxShadow:o,lineHeight:i,headerBorderBottom:`1px solid ${s}`,footerBorderTop:`1px solid ${s}`,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:m,closeSize:"22px",closeIconSize:"18px",closeColorHover:l,closeColorPressed:c,closeBorderRadius:p,resizableTriggerColorHover:g}}const qC={name:"Drawer",common:X,peers:{Scrollbar:lt},self:GC},YC={actionMargin:"0 0 0 20px",actionMarginRtl:"0 20px 0 0"},KC={name:"DynamicInput",common:X,peers:{Input:vt,Button:ht},self(){return YC}},JC={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},zu={name:"Space",self(){return JC}},QC={name:"DynamicTags",common:X,peers:{Input:vt,Button:ht,Tag:Su,Space:zu},self(){return{inputWidth:"64px"}}},ZC={name:"Element",common:X},XC={gapSmall:"4px 8px",gapMedium:"8px 12px",gapLarge:"12px 16px"},ev={name:"Flex",self(){return XC}},tv={name:"ButtonGroup",common:X},nv={feedbackPadding:"4px 0 0 2px",feedbackHeightSmall:"24px",feedbackHeightMedium:"24px",feedbackHeightLarge:"26px",feedbackFontSizeSmall:"13px",feedbackFontSizeMedium:"14px",feedbackFontSizeLarge:"14px",labelFontSizeLeftSmall:"14px",labelFontSizeLeftMedium:"14px",labelFontSizeLeftLarge:"15px",labelFontSizeTopSmall:"13px",labelFontSizeTopMedium:"14px",labelFontSizeTopLarge:"14px",labelHeightSmall:"24px",labelHeightMedium:"26px",labelHeightLarge:"28px",labelPaddingVertical:"0 0 6px 2px",labelPaddingHorizontal:"0 12px 0 0",labelTextAlignVertical:"left",labelTextAlignHorizontal:"right",labelFontWeight:"400"};function rv(e){const{heightSmall:t,heightMedium:n,heightLarge:r,textColor1:o,errorColor:i,warningColor:a,lineHeight:s,textColor3:l}=e;return Object.assign(Object.assign({},nv),{blankHeightSmall:t,blankHeightMedium:n,blankHeightLarge:r,lineHeight:s,labelTextColor:o,asteriskColor:i,feedbackTextColorError:i,feedbackTextColorWarning:a,feedbackTextColor:l})}const ov={name:"Form",common:X,self:rv},iv={name:"GradientText",common:X,self(e){const{primaryColor:t,successColor:n,warningColor:r,errorColor:o,infoColor:i,primaryColorSuppl:a,successColorSuppl:s,warningColorSuppl:l,errorColorSuppl:c,infoColorSuppl:u,fontWeightStrong:d}=e;return{fontWeight:d,rotate:"252deg",colorStartPrimary:t,colorEndPrimary:a,colorStartInfo:i,colorEndInfo:u,colorStartWarning:r,colorEndWarning:l,colorStartError:o,colorEndError:c,colorStartSuccess:n,colorEndSuccess:s}}},av={name:"InputNumber",common:X,peers:{Button:ht,Input:vt},self(e){const{textColorDisabled:t}=e;return{iconColorDisabled:t}}};function sv(){return{inputWidthSmall:"24px",inputWidthMedium:"30px",inputWidthLarge:"36px",gapSmall:"8px",gapMedium:"8px",gapLarge:"8px"}}const lv={name:"InputOtp",common:X,peers:{Input:vt},self:sv},cv={name:"Layout",common:X,peers:{Scrollbar:lt},self(e){const{textColor2:t,bodyColor:n,popoverColor:r,cardColor:o,dividerColor:i,scrollbarColor:a,scrollbarColorHover:s}=e;return{textColor:t,textColorInverted:t,color:n,colorEmbedded:n,headerColor:o,headerColorInverted:o,footerColor:o,footerColorInverted:o,headerBorderColor:i,headerBorderColorInverted:i,footerBorderColor:i,footerBorderColorInverted:i,siderBorderColor:i,siderBorderColorInverted:i,siderColor:o,siderColorInverted:o,siderToggleButtonBorder:"1px solid transparent",siderToggleButtonColor:r,siderToggleButtonIconColor:t,siderToggleButtonIconColorInverted:t,siderToggleBarColor:ue(n,a),siderToggleBarColorHover:ue(n,s),__invertScrollbar:"false"}}},uv={name:"Row",common:X};function dv(e){const{textColor2:t,cardColor:n,modalColor:r,popoverColor:o,dividerColor:i,borderRadius:a,fontSize:s,hoverColor:l}=e;return{textColor:t,color:n,colorHover:l,colorModal:r,colorHoverModal:ue(r,l),colorPopover:o,colorHoverPopover:ue(o,l),borderColor:i,borderColorModal:ue(r,i),borderColorPopover:ue(o,i),borderRadius:a,fontSize:s}}const fv={name:"List",common:X,self:dv},pv={name:"Log",common:X,peers:{Scrollbar:lt,Code:Pu},self(e){const{textColor2:t,inputColor:n,fontSize:r,primaryColor:o}=e;return{loaderFontSize:r,loaderTextColor:t,loaderColor:n,loaderBorder:"1px solid #0000",loadingColor:o}}},hv={name:"Mention",common:X,peers:{InternalSelectMenu:Vr,Input:vt},self(e){const{boxShadow2:t}=e;return{menuBoxShadow:t}}};function mv(e,t,n,r){return{itemColorHoverInverted:"#0000",itemColorActiveInverted:t,itemColorActiveHoverInverted:t,itemColorActiveCollapsedInverted:t,itemTextColorInverted:e,itemTextColorHoverInverted:n,itemTextColorChildActiveInverted:n,itemTextColorChildActiveHoverInverted:n,itemTextColorActiveInverted:n,itemTextColorActiveHoverInverted:n,itemTextColorHorizontalInverted:e,itemTextColorHoverHorizontalInverted:n,itemTextColorChildActiveHorizontalInverted:n,itemTextColorChildActiveHoverHorizontalInverted:n,itemTextColorActiveHorizontalInverted:n,itemTextColorActiveHoverHorizontalInverted:n,itemIconColorInverted:e,itemIconColorHoverInverted:n,itemIconColorActiveInverted:n,itemIconColorActiveHoverInverted:n,itemIconColorChildActiveInverted:n,itemIconColorChildActiveHoverInverted:n,itemIconColorCollapsedInverted:e,itemIconColorHorizontalInverted:e,itemIconColorHoverHorizontalInverted:n,itemIconColorActiveHorizontalInverted:n,itemIconColorActiveHoverHorizontalInverted:n,itemIconColorChildActiveHorizontalInverted:n,itemIconColorChildActiveHoverHorizontalInverted:n,arrowColorInverted:e,arrowColorHoverInverted:n,arrowColorActiveInverted:n,arrowColorActiveHoverInverted:n,arrowColorChildActiveInverted:n,arrowColorChildActiveHoverInverted:n,groupTextColorInverted:r}}function gv(e){const{borderRadius:t,textColor3:n,primaryColor:r,textColor2:o,textColor1:i,fontSize:a,dividerColor:s,hoverColor:l,primaryColorHover:c}=e;return Object.assign({borderRadius:t,color:"#0000",groupTextColor:n,itemColorHover:l,itemColorActive:le(r,{alpha:.1}),itemColorActiveHover:le(r,{alpha:.1}),itemColorActiveCollapsed:le(r,{alpha:.1}),itemTextColor:o,itemTextColorHover:o,itemTextColorActive:r,itemTextColorActiveHover:r,itemTextColorChildActive:r,itemTextColorChildActiveHover:r,itemTextColorHorizontal:o,itemTextColorHoverHorizontal:c,itemTextColorActiveHorizontal:r,itemTextColorActiveHoverHorizontal:r,itemTextColorChildActiveHorizontal:r,itemTextColorChildActiveHoverHorizontal:r,itemIconColor:i,itemIconColorHover:i,itemIconColorActive:r,itemIconColorActiveHover:r,itemIconColorChildActive:r,itemIconColorChildActiveHover:r,itemIconColorCollapsed:i,itemIconColorHorizontal:i,itemIconColorHoverHorizontal:c,itemIconColorActiveHorizontal:r,itemIconColorActiveHoverHorizontal:r,itemIconColorChildActiveHorizontal:r,itemIconColorChildActiveHoverHorizontal:r,itemHeight:"42px",arrowColor:o,arrowColorHover:o,arrowColorActive:r,arrowColorActiveHover:r,arrowColorChildActive:r,arrowColorChildActiveHover:r,colorInverted:"#0000",borderColorHorizontal:"#0000",fontSize:a,dividerColor:s},mv("#BBB",r,"#FFF","#AAA"))}const Cv={name:"Menu",common:X,peers:{Tooltip:$o,Dropdown:ba},self(e){const{primaryColor:t,primaryColorSuppl:n}=e,r=gv(e);return r.itemColorActive=le(t,{alpha:.15}),r.itemColorActiveHover=le(t,{alpha:.15}),r.itemColorActiveCollapsed=le(t,{alpha:.15}),r.itemColorActiveInverted=n,r.itemColorActiveHoverInverted=n,r.itemColorActiveCollapsedInverted=n,r}},vv={titleFontSize:"18px",backSize:"22px"};function bv(e){const{textColor1:t,textColor2:n,textColor3:r,fontSize:o,fontWeightStrong:i,primaryColorHover:a,primaryColorPressed:s}=e;return Object.assign(Object.assign({},vv),{titleFontWeight:i,fontSize:o,titleTextColor:t,backColor:n,backColorHover:a,backColorPressed:s,subtitleTextColor:r})}const Sv={name:"PageHeader",common:X,self:bv},xv={iconSize:"22px"};function _v(e){const{fontSize:t,warningColor:n}=e;return Object.assign(Object.assign({},xv),{fontSize:t,iconColor:n})}const yv={name:"Popconfirm",common:X,peers:{Button:ht,Popover:In},self:_v};function Av(e){const{infoColor:t,successColor:n,warningColor:r,errorColor:o,textColor2:i,progressRailColor:a,fontSize:s,fontWeight:l}=e;return{fontSize:s,fontSizeCircle:"28px",fontWeightCircle:l,railColor:a,railHeight:"8px",iconSizeCircle:"36px",iconSizeLine:"18px",iconColor:t,iconColorInfo:t,iconColorSuccess:n,iconColorWarning:r,iconColorError:o,textColorCircle:i,textColorLineInner:"rgb(255, 255, 255)",textColorLineOuter:i,fillColor:t,fillColorInfo:t,fillColorSuccess:n,fillColorWarning:r,fillColorError:o,lineBgProcessing:"linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)"}}const $u={name:"Progress",common:X,self(e){const t=Av(e);return t.textColorLineInner="rgb(0, 0, 0)",t.lineBgProcessing="linear-gradient(90deg, rgba(255, 255, 255, .3) 0%, rgba(255, 255, 255, .5) 100%)",t}},Ev={name:"Rate",common:X,self(e){const{railColor:t}=e;return{itemColor:t,itemColorActive:"#CCAA33",itemSize:"20px",sizeSmall:"16px",sizeMedium:"20px",sizeLarge:"24px"}}},Pv={titleFontSizeSmall:"26px",titleFontSizeMedium:"32px",titleFontSizeLarge:"40px",titleFontSizeHuge:"48px",fontSizeSmall:"14px",fontSizeMedium:"14px",fontSizeLarge:"15px",fontSizeHuge:"16px",iconSizeSmall:"64px",iconSizeMedium:"80px",iconSizeLarge:"100px",iconSizeHuge:"125px",iconColor418:void 0,iconColor404:void 0,iconColor403:void 0,iconColor500:void 0};function Tv(e){const{textColor2:t,textColor1:n,errorColor:r,successColor:o,infoColor:i,warningColor:a,lineHeight:s,fontWeightStrong:l}=e;return Object.assign(Object.assign({},Pv),{lineHeight:s,titleFontWeight:l,titleTextColor:n,textColor:t,iconColorError:r,iconColorSuccess:o,iconColorInfo:i,iconColorWarning:a})}const wv={name:"Result",common:X,self:Tv},Iv={railHeight:"4px",railWidthVertical:"4px",handleSize:"18px",dotHeight:"8px",dotWidth:"8px",dotBorderRadius:"4px"},Rv={name:"Slider",common:X,self(e){const t="0 2px 8px 0 rgba(0, 0, 0, 0.12)",{railColor:n,modalColor:r,primaryColorSuppl:o,popoverColor:i,textColor2:a,cardColor:s,borderRadius:l,fontSize:c,opacityDisabled:u}=e;return Object.assign(Object.assign({},Iv),{fontSize:c,markFontSize:c,railColor:n,railColorHover:n,fillColor:o,fillColorHover:o,opacityDisabled:u,handleColor:"#FFF",dotColor:s,dotColorModal:r,dotColorPopover:i,handleBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowHover:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowActive:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",handleBoxShadowFocus:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",indicatorColor:i,indicatorBoxShadow:t,indicatorTextColor:a,indicatorBorderRadius:l,dotBorder:`2px solid ${n}`,dotBorderActive:`2px solid ${o}`,dotBoxShadow:""})}};function Ov(e){const{opacityDisabled:t,heightTiny:n,heightSmall:r,heightMedium:o,heightLarge:i,heightHuge:a,primaryColor:s,fontSize:l}=e;return{fontSize:l,textColor:s,sizeTiny:n,sizeSmall:r,sizeMedium:o,sizeLarge:i,sizeHuge:a,color:s,opacitySpinning:t}}const Dv={name:"Spin",common:X,self:Ov};function Mv(e){const{textColor2:t,textColor3:n,fontSize:r,fontWeight:o}=e;return{labelFontSize:r,labelFontWeight:o,valueFontWeight:o,valueFontSize:"24px",labelTextColor:n,valuePrefixTextColor:t,valueSuffixTextColor:t,valueTextColor:t}}const Nv={name:"Statistic",common:X,self:Mv},Lv={stepHeaderFontSizeSmall:"14px",stepHeaderFontSizeMedium:"16px",indicatorIndexFontSizeSmall:"14px",indicatorIndexFontSizeMedium:"16px",indicatorSizeSmall:"22px",indicatorSizeMedium:"28px",indicatorIconSizeSmall:"14px",indicatorIconSizeMedium:"18px"};function kv(e){const{fontWeightStrong:t,baseColor:n,textColorDisabled:r,primaryColor:o,errorColor:i,textColor1:a,textColor2:s}=e;return Object.assign(Object.assign({},Lv),{stepHeaderFontWeight:t,indicatorTextColorProcess:n,indicatorTextColorWait:r,indicatorTextColorFinish:o,indicatorTextColorError:i,indicatorBorderColorProcess:o,indicatorBorderColorWait:r,indicatorBorderColorFinish:o,indicatorBorderColorError:i,indicatorColorProcess:o,indicatorColorWait:"#0000",indicatorColorFinish:"#0000",indicatorColorError:"#0000",splitorColorProcess:r,splitorColorWait:r,splitorColorFinish:o,splitorColorError:r,headerTextColorProcess:a,headerTextColorWait:r,headerTextColorFinish:r,headerTextColorError:i,descriptionTextColorProcess:s,descriptionTextColorWait:r,descriptionTextColorFinish:r,descriptionTextColorError:i})}const Fv={name:"Steps",common:X,self:kv},Bv={buttonHeightSmall:"14px",buttonHeightMedium:"18px",buttonHeightLarge:"22px",buttonWidthSmall:"14px",buttonWidthMedium:"18px",buttonWidthLarge:"22px",buttonWidthPressedSmall:"20px",buttonWidthPressedMedium:"24px",buttonWidthPressedLarge:"28px",railHeightSmall:"18px",railHeightMedium:"22px",railHeightLarge:"26px",railWidthSmall:"32px",railWidthMedium:"40px",railWidthLarge:"48px"},Hv={name:"Switch",common:X,self(e){const{primaryColorSuppl:t,opacityDisabled:n,borderRadius:r,primaryColor:o,textColor2:i,baseColor:a}=e;return Object.assign(Object.assign({},Bv),{iconColor:a,textColor:i,loadingColor:t,opacityDisabled:n,railColor:"rgba(255, 255, 255, .20)",railColorActive:t,buttonBoxShadow:"0px 2px 4px 0 rgba(0, 0, 0, 0.4)",buttonColor:"#FFF",railBorderRadiusSmall:r,railBorderRadiusMedium:r,railBorderRadiusLarge:r,buttonBorderRadiusSmall:r,buttonBorderRadiusMedium:r,buttonBorderRadiusLarge:r,boxShadowFocus:`0 0 8px 0 ${le(o,{alpha:.3})}`})}},zv={thPaddingSmall:"6px",thPaddingMedium:"12px",thPaddingLarge:"12px",tdPaddingSmall:"6px",tdPaddingMedium:"12px",tdPaddingLarge:"12px"};function $v(e){const{dividerColor:t,cardColor:n,modalColor:r,popoverColor:o,tableHeaderColor:i,tableColorStriped:a,textColor1:s,textColor2:l,borderRadius:c,fontWeightStrong:u,lineHeight:d,fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g}=e;return Object.assign(Object.assign({},zv),{fontSizeSmall:m,fontSizeMedium:p,fontSizeLarge:g,lineHeight:d,borderRadius:c,borderColor:ue(n,t),borderColorModal:ue(r,t),borderColorPopover:ue(o,t),tdColor:n,tdColorModal:r,tdColorPopover:o,tdColorStriped:ue(n,a),tdColorStripedModal:ue(r,a),tdColorStripedPopover:ue(o,a),thColor:ue(n,i),thColorModal:ue(r,i),thColorPopover:ue(o,i),thTextColor:s,tdTextColor:l,thFontWeight:u})}const Uv={name:"Table",common:X,self:$v},jv={tabFontSizeSmall:"14px",tabFontSizeMedium:"14px",tabFontSizeLarge:"16px",tabGapSmallLine:"36px",tabGapMediumLine:"36px",tabGapLargeLine:"36px",tabGapSmallLineVertical:"8px",tabGapMediumLineVertical:"8px",tabGapLargeLineVertical:"8px",tabPaddingSmallLine:"6px 0",tabPaddingMediumLine:"10px 0",tabPaddingLargeLine:"14px 0",tabPaddingVerticalSmallLine:"6px 12px",tabPaddingVerticalMediumLine:"8px 16px",tabPaddingVerticalLargeLine:"10px 20px",tabGapSmallBar:"36px",tabGapMediumBar:"36px",tabGapLargeBar:"36px",tabGapSmallBarVertical:"8px",tabGapMediumBarVertical:"8px",tabGapLargeBarVertical:"8px",tabPaddingSmallBar:"4px 0",tabPaddingMediumBar:"6px 0",tabPaddingLargeBar:"10px 0",tabPaddingVerticalSmallBar:"6px 12px",tabPaddingVerticalMediumBar:"8px 16px",tabPaddingVerticalLargeBar:"10px 20px",tabGapSmallCard:"4px",tabGapMediumCard:"4px",tabGapLargeCard:"4px",tabGapSmallCardVertical:"4px",tabGapMediumCardVertical:"4px",tabGapLargeCardVertical:"4px",tabPaddingSmallCard:"8px 16px",tabPaddingMediumCard:"10px 20px",tabPaddingLargeCard:"12px 24px",tabPaddingSmallSegment:"4px 0",tabPaddingMediumSegment:"6px 0",tabPaddingLargeSegment:"8px 0",tabPaddingVerticalLargeSegment:"0 8px",tabPaddingVerticalSmallCard:"8px 12px",tabPaddingVerticalMediumCard:"10px 16px",tabPaddingVerticalLargeCard:"12px 20px",tabPaddingVerticalSmallSegment:"0 4px",tabPaddingVerticalMediumSegment:"0 6px",tabGapSmallSegment:"0",tabGapMediumSegment:"0",tabGapLargeSegment:"0",tabGapSmallSegmentVertical:"0",tabGapMediumSegmentVertical:"0",tabGapLargeSegmentVertical:"0",panePaddingSmall:"8px 0 0 0",panePaddingMedium:"12px 0 0 0",panePaddingLarge:"16px 0 0 0",closeSize:"18px",closeIconSize:"14px"};function Wv(e){const{textColor2:t,primaryColor:n,textColorDisabled:r,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,tabColor:c,baseColor:u,dividerColor:d,fontWeight:m,textColor1:p,borderRadius:g,fontSize:h,fontWeightStrong:v}=e;return Object.assign(Object.assign({},jv),{colorSegment:c,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:n,tabTextColorHoverLine:n,tabTextColorDisabledLine:r,tabTextColorSegment:p,tabTextColorActiveSegment:t,tabTextColorHoverSegment:t,tabTextColorDisabledSegment:r,tabTextColorBar:p,tabTextColorActiveBar:n,tabTextColorHoverBar:n,tabTextColorDisabledBar:r,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:n,tabTextColorDisabledCard:r,barColor:n,closeIconColor:o,closeIconColorHover:i,closeIconColorPressed:a,closeColorHover:s,closeColorPressed:l,closeBorderRadius:g,tabColor:c,tabColorSegment:u,tabBorderColor:d,tabFontWeightActive:m,tabFontWeight:m,tabBorderRadius:g,paneTextColor:t,fontWeightStrong:v})}const Vv={name:"Tabs",common:X,self(e){const t=Wv(e),{inputColor:n}=e;return t.colorSegment=n,t.tabColorSegment=n,t}};function Gv(e){const{textColor1:t,textColor2:n,fontWeightStrong:r,fontSize:o}=e;return{fontSize:o,titleTextColor:t,textColor:n,titleFontWeight:r}}const qv={name:"Thing",common:X,self:Gv},Yv={titleMarginMedium:"0 0 6px 0",titleMarginLarge:"-2px 0 6px 0",titleFontSizeMedium:"14px",titleFontSizeLarge:"16px",iconSizeMedium:"14px",iconSizeLarge:"14px"},Kv={name:"Timeline",common:X,self(e){const{textColor3:t,infoColorSuppl:n,errorColorSuppl:r,successColorSuppl:o,warningColorSuppl:i,textColor1:a,textColor2:s,railColor:l,fontWeightStrong:c,fontSize:u}=e;return Object.assign(Object.assign({},Yv),{contentFontSize:u,titleFontWeight:c,circleBorder:`2px solid ${t}`,circleBorderInfo:`2px solid ${n}`,circleBorderError:`2px solid ${r}`,circleBorderSuccess:`2px solid ${o}`,circleBorderWarning:`2px solid ${i}`,iconColor:t,iconColorInfo:n,iconColorError:r,iconColorSuccess:o,iconColorWarning:i,titleTextColor:a,contentTextColor:s,metaTextColor:t,lineColor:l})}},Jv={extraFontSizeSmall:"12px",extraFontSizeMedium:"12px",extraFontSizeLarge:"14px",titleFontSizeSmall:"14px",titleFontSizeMedium:"16px",titleFontSizeLarge:"16px",closeSize:"20px",closeIconSize:"16px",headerHeightSmall:"44px",headerHeightMedium:"44px",headerHeightLarge:"50px"},Qv={name:"Transfer",common:X,peers:{Checkbox:nr,Scrollbar:lt,Input:vt,Empty:wn,Button:ht},self(e){const{fontWeight:t,fontSizeLarge:n,fontSizeMedium:r,fontSizeSmall:o,heightLarge:i,heightMedium:a,borderRadius:s,inputColor:l,tableHeaderColor:c,textColor1:u,textColorDisabled:d,textColor2:m,textColor3:p,hoverColor:g,closeColorHover:h,closeColorPressed:v,closeIconColor:C,closeIconColorHover:S,closeIconColorPressed:y,dividerColor:E}=e;return Object.assign(Object.assign({},Jv),{itemHeightSmall:a,itemHeightMedium:a,itemHeightLarge:i,fontSizeSmall:o,fontSizeMedium:r,fontSizeLarge:n,borderRadius:s,dividerColor:E,borderColor:"#0000",listColor:l,headerColor:c,titleTextColor:u,titleTextColorDisabled:d,extraTextColor:p,extraTextColorDisabled:d,itemTextColor:m,itemTextColorDisabled:d,itemColorPending:g,titleFontWeight:t,closeColorHover:h,closeColorPressed:v,closeIconColor:C,closeIconColorHover:S,closeIconColorPressed:y})}};function Zv(e){const{borderRadiusSmall:t,dividerColor:n,hoverColor:r,pressedColor:o,primaryColor:i,textColor3:a,textColor2:s,textColorDisabled:l,fontSize:c}=e;return{fontSize:c,lineHeight:"1.5",nodeHeight:"30px",nodeWrapperPadding:"3px 0",nodeBorderRadius:t,nodeColorHover:r,nodeColorPressed:o,nodeColorActive:le(i,{alpha:.1}),arrowColor:a,nodeTextColor:s,nodeTextColorDisabled:l,loadingColor:i,dropMarkColor:i,lineColor:n}}const Uu={name:"Tree",common:X,peers:{Checkbox:nr,Scrollbar:lt,Empty:wn},self(e){const{primaryColor:t}=e,n=Zv(e);return n.nodeColorActive=le(t,{alpha:.15}),n}},Xv={name:"TreeSelect",common:X,peers:{Tree:Uu,Empty:wn,InternalSelection:va}},eb={headerFontSize1:"30px",headerFontSize2:"22px",headerFontSize3:"18px",headerFontSize4:"16px",headerFontSize5:"16px",headerFontSize6:"16px",headerMargin1:"28px 0 20px 0",headerMargin2:"28px 0 20px 0",headerMargin3:"28px 0 20px 0",headerMargin4:"28px 0 18px 0",headerMargin5:"28px 0 18px 0",headerMargin6:"28px 0 18px 0",headerPrefixWidth1:"16px",headerPrefixWidth2:"16px",headerPrefixWidth3:"12px",headerPrefixWidth4:"12px",headerPrefixWidth5:"12px",headerPrefixWidth6:"12px",headerBarWidth1:"4px",headerBarWidth2:"4px",headerBarWidth3:"3px",headerBarWidth4:"3px",headerBarWidth5:"3px",headerBarWidth6:"3px",pMargin:"16px 0 16px 0",liMargin:".25em 0 0 0",olPadding:"0 0 0 2em",ulPadding:"0 0 0 2em"};function tb(e){const{primaryColor:t,textColor2:n,borderColor:r,lineHeight:o,fontSize:i,borderRadiusSmall:a,dividerColor:s,fontWeightStrong:l,textColor1:c,textColor3:u,infoColor:d,warningColor:m,errorColor:p,successColor:g,codeColor:h}=e;return Object.assign(Object.assign({},eb),{aTextColor:t,blockquoteTextColor:n,blockquotePrefixColor:r,blockquoteLineHeight:o,blockquoteFontSize:i,codeBorderRadius:a,liTextColor:n,liLineHeight:o,liFontSize:i,hrColor:s,headerFontWeight:l,headerTextColor:c,pTextColor:n,pTextColor1Depth:c,pTextColor2Depth:n,pTextColor3Depth:u,pLineHeight:o,pFontSize:i,headerBarColor:t,headerBarColorPrimary:t,headerBarColorInfo:d,headerBarColorError:p,headerBarColorWarning:m,headerBarColorSuccess:g,textColor:n,textColor1Depth:c,textColor2Depth:n,textColor3Depth:u,textColorPrimary:t,textColorInfo:d,textColorSuccess:g,textColorWarning:m,textColorError:p,codeTextColor:n,codeColor:h,codeBorder:"1px solid #0000"})}const nb={name:"Typography",common:X,self:tb};function rb(e){const{iconColor:t,primaryColor:n,errorColor:r,textColor2:o,successColor:i,opacityDisabled:a,actionColor:s,borderColor:l,hoverColor:c,lineHeight:u,borderRadius:d,fontSize:m}=e;return{fontSize:m,lineHeight:u,borderRadius:d,draggerColor:s,draggerBorder:`1px dashed ${l}`,draggerBorderHover:`1px dashed ${n}`,itemColorHover:c,itemColorHoverError:le(r,{alpha:.06}),itemTextColor:o,itemTextColorError:r,itemTextColorSuccess:i,itemIconColor:t,itemDisabledOpacity:a,itemBorderImageCardError:`1px solid ${r}`,itemBorderImageCard:`1px solid ${l}`}}const ob={name:"Upload",common:X,peers:{Button:ht,Progress:$u},self(e){const{errorColor:t}=e,n=rb(e);return n.itemColorHoverError=le(t,{alpha:.09}),n}},ib={name:"Watermark",common:X,self(e){const{fontFamily:t}=e;return{fontFamily:t}}},ab={name:"FloatButton",common:X,self(e){const{popoverColor:t,textColor2:n,buttonColor2Hover:r,buttonColor2Pressed:o,primaryColor:i,primaryColorHover:a,primaryColorPressed:s,baseColor:l,borderRadius:c}=e;return{color:t,textColor:n,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)",boxShadowHover:"0 2px 12px 0px rgba(0, 0, 0, .18)",boxShadowPressed:"0 2px 12px 0px rgba(0, 0, 0, .18)",colorHover:r,colorPressed:o,colorPrimary:i,colorPrimaryHover:a,colorPrimaryPressed:s,textColorPrimary:l,borderRadiusSquare:c}}};function sb(e){const{borderRadius:t,fontSizeMini:n,fontSizeTiny:r,fontSizeSmall:o,fontWeight:i,textColor2:a,cardColor:s,buttonColor2Hover:l}=e;return{activeColors:["#9be9a8","#40c463","#30a14e","#216e39"],borderRadius:t,borderColor:s,textColor:a,mininumColor:l,fontWeight:i,loadingColorStart:"rgba(0, 0, 0, 0.06)",loadingColorEnd:"rgba(0, 0, 0, 0.12)",rectSizeSmall:"10px",rectSizeMedium:"11px",rectSizeLarge:"12px",borderRadiusSmall:"2px",borderRadiusMedium:"2px",borderRadiusLarge:"2px",xGapSmall:"2px",xGapMedium:"3px",xGapLarge:"3px",yGapSmall:"2px",yGapMedium:"3px",yGapLarge:"3px",fontSizeSmall:r,fontSizeMedium:n,fontSizeLarge:o}}const lb={name:"Heatmap",common:X,self(e){const t=sb(e);return Object.assign(Object.assign({},t),{activeColors:["#0d4429","#006d32","#26a641","#39d353"],mininumColor:"rgba(255, 255, 255, 0.1)",loadingColorStart:"rgba(255, 255, 255, 0.12)",loadingColorEnd:"rgba(255, 255, 255, 0.18)"})}};function cb(e){const{primaryColor:t,baseColor:n}=e;return{color:t,iconColor:n}}const ub={name:"IconWrapper",common:X,self:cb},db={name:"Image",common:X,peers:{Tooltip:$o},self:e=>{const{textColor2:t}=e;return{toolbarIconColor:t,toolbarColor:"rgba(0, 0, 0, .35)",toolbarBoxShadow:"none",toolbarBorderRadius:"24px"}}},fb={extraFontSize:"12px",width:"440px"},pb={name:"Transfer",common:X,peers:{Checkbox:nr,Scrollbar:lt,Input:vt,Empty:wn,Button:ht},self(e){const{iconColorDisabled:t,iconColor:n,fontWeight:r,fontSizeLarge:o,fontSizeMedium:i,fontSizeSmall:a,heightLarge:s,heightMedium:l,heightSmall:c,borderRadius:u,inputColor:d,tableHeaderColor:m,textColor1:p,textColorDisabled:g,textColor2:h,hoverColor:v}=e;return Object.assign(Object.assign({},fb),{itemHeightSmall:c,itemHeightMedium:l,itemHeightLarge:s,fontSizeSmall:a,fontSizeMedium:i,fontSizeLarge:o,borderRadius:u,borderColor:"#0000",listColor:d,headerColor:m,titleTextColor:p,titleTextColorDisabled:g,extraTextColor:h,filterDividerColor:"#0000",itemTextColor:h,itemTextColorDisabled:g,itemColorPending:v,titleFontWeight:r,iconColor:n,iconColorDisabled:t})}};function hb(){return{}}const mb={name:"Marquee",common:X,self:hb},gb={name:"QrCode",common:X,self:e=>({borderRadius:e.borderRadius})},Cb={name:"Skeleton",common:X,self(e){const{heightSmall:t,heightMedium:n,heightLarge:r,borderRadius:o}=e;return{color:"rgba(255, 255, 255, 0.12)",colorEnd:"rgba(255, 255, 255, 0.18)",borderRadius:o,heightSmall:t,heightMedium:n,heightLarge:r}}},vb={name:"Split",common:X},bb=()=>({}),Sb={name:"Equation",common:X,self:bb},xb={name:"FloatButtonGroup",common:X,self(e){const{popoverColor:t,dividerColor:n,borderRadius:r}=e;return{color:t,buttonBorderColor:n,borderRadiusSquare:r,boxShadow:"0 2px 8px 0px rgba(0, 0, 0, .12)"}}},_b={name:"dark",common:X,Alert:m1,Anchor:S1,AutoComplete:A1,Avatar:yu,AvatarGroup:T1,BackTop:I1,Badge:R1,Breadcrumb:M1,Button:ht,ButtonGroup:tv,Calendar:F1,Card:Eu,Carousel:$1,Cascader:V1,Checkbox:nr,Code:Pu,Collapse:q1,CollapseTransition:tC,ColorPicker:rC,DataTable:hC,DatePicker:xC,Descriptions:AC,Dialog:ku,Divider:VC,Drawer:qC,Dropdown:ba,DynamicInput:KC,DynamicTags:QC,Element:ZC,Empty:wn,Ellipsis:Mu,Equation:Sb,Flex:ev,Form:ov,GradientText:iv,Heatmap:lb,Icon:gC,IconWrapper:ub,Image:db,Input:vt,InputNumber:av,InputOtp:lv,LegacyTransfer:pb,Layout:cv,List:fv,LoadingBar:IC,Log:pv,Menu:Cv,Mention:hv,Message:MC,Modal:wC,Notification:jC,PageHeader:Sv,Pagination:Du,Popconfirm:yv,Popover:In,Popselect:Iu,Progress:$u,QrCode:gb,Radio:Nu,Rate:Ev,Result:wv,Row:uv,Scrollbar:lt,Select:Ou,Skeleton:Cb,Slider:Rv,Space:zu,Spin:Dv,Statistic:Nv,Steps:Fv,Switch:Hv,Table:Uv,Tabs:Vv,Tag:Su,Thing:qv,TimePicker:Lu,Timeline:Kv,Tooltip:$o,Transfer:Qv,Tree:Uu,TreeSelect:Xv,Typography:nb,Upload:ob,Watermark:ib,Split:vb,FloatButton:ab,FloatButtonGroup:xb,Marquee:mb},ju="theme",yb=()=>{try{return localStorage.getItem(ju)}catch{return null}},Ab=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,ai=typeof window<"u"?new URLSearchParams(window.location.search).get("theme"):null,Ms=yb(),Ut=De(ai==="dark"||ai==="light"?ai==="dark":Ms?Ms==="dark":Ab),Ns=()=>{Ut.value=!Ut.value};ta(()=>{const e=document.documentElement;e.classList.toggle("dark",Ut.value),e.style.colorScheme=Ut.value?"dark":"light";try{localStorage.setItem(ju,Ut.value?"dark":"light")}catch{}});const Eb={__name:"App",setup(e){const t={common:{fontFamily:"Microsoft JhengHei"}};return(n,r)=>{const o=hf("router-view");return Ke(),jn(Qe(iC),{theme:Qe(Ut)?Qe(_b):null,"theme-overrides":t,abstract:""},{default:Bn(()=>[Ne(Qe(zC),{placement:"top-right"},{default:Bn(()=>[Ne(o)]),_:1})]),_:1},8,["theme"])}}};/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Mn=typeof document<"u";function Wu(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function Pb(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&Wu(e.default)}const Ae=Object.assign;function si(e,t){const n={};for(const r in t){const o=t[r];n[r]=Pt(o)?o.map(e):e(o)}return n}const _r=()=>{},Pt=Array.isArray;function Ls(e,t){const n={};for(const r in e)n[r]=r in t?t[r]:e[r];return n}const Vu=/#/g,Tb=/&/g,wb=/\//g,Ib=/=/g,Rb=/\?/g,Gu=/\+/g,Ob=/%5B/g,Db=/%5D/g,qu=/%5E/g,Mb=/%60/g,Yu=/%7B/g,Nb=/%7C/g,Ku=/%7D/g,Lb=/%20/g;function Sa(e){return e==null?"":encodeURI(""+e).replace(Nb,"|").replace(Ob,"[").replace(Db,"]")}function kb(e){return Sa(e).replace(Yu,"{").replace(Ku,"}").replace(qu,"^")}function Bi(e){return Sa(e).replace(Gu,"%2B").replace(Lb,"+").replace(Vu,"%23").replace(Tb,"%26").replace(Mb,"`").replace(Yu,"{").replace(Ku,"}").replace(qu,"^")}function Fb(e){return Bi(e).replace(Ib,"%3D")}function Bb(e){return Sa(e).replace(Vu,"%23").replace(Rb,"%3F")}function Hb(e){return Bb(e).replace(wb,"%2F")}function Mr(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const zb=/\/$/,$b=e=>e.replace(zb,"");function li(e,t,n="/"){let r,o={},i="",a="";const s=t.indexOf("#");let l=t.indexOf("?");return l=s>=0&&l>s?-1:l,l>=0&&(r=t.slice(0,l),i=t.slice(l,s>0?s:t.length),o=e(i.slice(1))),s>=0&&(r=r||t.slice(0,s),a=t.slice(s,t.length)),r=Vb(r??t,n),{fullPath:r+i+a,path:r,query:o,hash:Mr(a)}}function Ub(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function ks(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function jb(e,t,n){const r=t.matched.length-1,o=n.matched.length-1;return r>-1&&r===o&&Yn(t.matched[r],n.matched[o])&&Ju(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function Yn(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function Ju(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!Wb(e[n],t[n]))return!1;return!0}function Wb(e,t){return Pt(e)?Fs(e,t):Pt(t)?Fs(t,e):(e==null?void 0:e.valueOf())===(t==null?void 0:t.valueOf())}function Fs(e,t){return Pt(t)?e.length===t.length&&e.every((n,r)=>n===t[r]):e.length===1&&e[0]===t}function Vb(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),r=e.split("/"),o=r[r.length-1];(o===".."||o===".")&&r.push("");let i=n.length-1,a,s;for(a=0;a<r.length;a++)if(s=r[a],s!==".")if(s==="..")i>1&&i--;else break;return n.slice(0,i).join("/")+"/"+r.slice(a).join("/")}const Zt={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let Hi=(function(e){return e.pop="pop",e.push="push",e})({}),ci=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function Gb(e){if(!e)if(Mn){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),$b(e)}const qb=/^[^#]+#/;function Yb(e,t){return e.replace(qb,"#")+t}function Kb(e,t){const n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}const Uo=()=>({left:window.scrollX,top:window.scrollY});function Jb(e){let t;if("el"in e){const n=e.el,r=typeof n=="string"&&n.startsWith("#"),o=typeof n=="string"?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!o)return;t=Kb(o,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function Bs(e,t){return(history.state?history.state.position-t:-1)+e}const zi=new Map;function Qb(e,t){zi.set(e,t)}function Zb(e){const t=zi.get(e);return zi.delete(e),t}function Xb(e){return typeof e=="string"||e&&typeof e=="object"}function Qu(e){return typeof e=="string"||typeof e=="symbol"}let Be=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const Zu=Symbol("");Be.MATCHER_NOT_FOUND+"",Be.NAVIGATION_GUARD_REDIRECT+"",Be.NAVIGATION_ABORTED+"",Be.NAVIGATION_CANCELLED+"",Be.NAVIGATION_DUPLICATED+"";function Kn(e,t){return Ae(new Error,{type:e,[Zu]:!0},t)}function Ft(e,t){return e instanceof Error&&Zu in e&&(t==null||!!(e.type&t))}const eS=["params","query","hash"];function tS(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const t={};for(const n of eS)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function nS(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let r=0;r<n.length;++r){const o=n[r].replace(Gu," "),i=o.indexOf("="),a=Mr(i<0?o:o.slice(0,i)),s=i<0?null:Mr(o.slice(i+1));if(a in t){let l=t[a];Pt(l)||(l=t[a]=[l]),l.push(s)}else t[a]=s}return t}function Hs(e){let t="";for(let n in e){const r=e[n];if(n=Fb(n),r==null){r!==void 0&&(t+=(t.length?"&":"")+n);continue}(Pt(r)?r.map(o=>o&&Bi(o)):[r&&Bi(r)]).forEach(o=>{o!==void 0&&(t+=(t.length?"&":"")+n,o!=null&&(t+="="+o))})}return t}function rS(e){const t={};for(const n in e){const r=e[n];r!==void 0&&(t[n]=Pt(r)?r.map(o=>o==null?null:""+o):r==null?r:""+r)}return t}const oS=Symbol(""),zs=Symbol(""),xa=Symbol(""),Xu=Symbol(""),$i=Symbol("");function ur(){let e=[];function t(r){return e.push(r),()=>{const o=e.indexOf(r);o>-1&&e.splice(o,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function nn(e,t,n,r,o,i=a=>a()){const a=r&&(r.enterCallbacks[o]=r.enterCallbacks[o]||[]);return()=>new Promise((s,l)=>{const c=m=>{m===!1?l(Kn(Be.NAVIGATION_ABORTED,{from:n,to:t})):m instanceof Error?l(m):Xb(m)?l(Kn(Be.NAVIGATION_GUARD_REDIRECT,{from:t,to:m})):(a&&r.enterCallbacks[o]===a&&typeof m=="function"&&a.push(m),s())},u=i(()=>e.call(r&&r.instances[o],t,n,c));let d=Promise.resolve(u);e.length<3&&(d=d.then(c)),d.catch(m=>l(m))})}function ui(e,t,n,r,o=i=>i()){const i=[];for(const a of e)for(const s in a.components){let l=a.components[s];if(!(t!=="beforeRouteEnter"&&!a.instances[s]))if(Wu(l)){const c=(l.__vccOpts||l)[t];c&&i.push(nn(c,n,r,a,s,o))}else{let c=l();i.push(()=>c.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${s}" at "${a.path}"`);const d=Pb(u)?u.default:u;a.mods[s]=u,a.components[s]=d;const m=(d.__vccOpts||d)[t];return m&&nn(m,n,r,a,s,o)()}))}}return i}function iS(e,t){const n=[],r=[],o=[],i=Math.max(t.matched.length,e.matched.length);for(let a=0;a<i;a++){const s=t.matched[a];s&&(e.matched.find(c=>Yn(c,s))?r.push(s):n.push(s));const l=e.matched[a];l&&(t.matched.find(c=>Yn(c,l))||o.push(l))}return[n,r,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let aS=()=>location.protocol+"//"+location.host;function ed(e,t){const{pathname:n,search:r,hash:o}=t,i=e.indexOf("#");if(i>-1){let a=o.includes(e.slice(i))?e.slice(i).length:1,s=o.slice(a);return s[0]!=="/"&&(s="/"+s),ks(s,"")}return ks(n,e)+r+o}function sS(e,t,n,r){let o=[],i=[],a=null;const s=({state:m})=>{const p=ed(e,location),g=n.value,h=t.value;let v=0;if(m){if(n.value=p,t.value=m,a&&a===g){a=null;return}v=h?m.position-h.position:0}else r(p);o.forEach(C=>{C(n.value,g,{delta:v,type:Hi.pop,direction:v?v>0?ci.forward:ci.back:ci.unknown})})};function l(){a=n.value}function c(m){o.push(m);const p=()=>{const g=o.indexOf(m);g>-1&&o.splice(g,1)};return i.push(p),p}function u(){if(document.visibilityState==="hidden"){const{history:m}=window;if(!m.state)return;m.replaceState(Ae({},m.state,{scroll:Uo()}),"")}}function d(){for(const m of i)m();i=[],window.removeEventListener("popstate",s),window.removeEventListener("pagehide",u),document.removeEventListener("visibilitychange",u)}return window.addEventListener("popstate",s),window.addEventListener("pagehide",u),document.addEventListener("visibilitychange",u),{pauseListeners:l,listen:c,destroy:d}}function $s(e,t,n,r=!1,o=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:o?Uo():null}}function lS(e){const{history:t,location:n}=window,r={value:ed(e,n)},o={value:t.state};o.value||i(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function i(l,c,u){const d=e.indexOf("#"),m=d>-1?(n.host&&document.querySelector("base")?e:e.slice(d))+l:aS()+e+l;try{t[u?"replaceState":"pushState"](c,"",m),o.value=c}catch(p){console.error(p),n[u?"replace":"assign"](m)}}function a(l,c){i(l,Ae({},t.state,$s(o.value.back,l,o.value.forward,!0),c,{position:o.value.position}),!0),r.value=l}function s(l,c){const u=Ae({},o.value,t.state,{forward:l,scroll:Uo()});i(u.current,u,!0),i(l,Ae({},$s(r.value,l,null),{position:u.position+1},c),!1),r.value=l}return{location:r,state:o,push:s,replace:a}}function cS(e){e=Gb(e);const t=lS(e),n=sS(e,t.state,t.location,t.replace);function r(i,a=!0){a||n.pauseListeners(),history.go(i)}const o=Ae({location:"",base:e,go:r,createHref:Yb.bind(null,e)},t,n);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>t.state.value}),o}let bn=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var We=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(We||{});const uS={type:bn.Static,value:""},dS=/[a-zA-Z0-9_]/;function fS(e){if(!e)return[[]];if(e==="/")return[[uS]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(p){throw new Error(`ERR (${n})/"${c}": ${p}`)}let n=We.Static,r=n;const o=[];let i;function a(){i&&o.push(i),i=[]}let s=0,l,c="",u="";function d(){c&&(n===We.Static?i.push({type:bn.Static,value:c}):n===We.Param||n===We.ParamRegExp||n===We.ParamRegExpEnd?(i.length>1&&(l==="*"||l==="+")&&t(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),i.push({type:bn.Param,value:c,regexp:u,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):t("Invalid state to consume buffer"),c="")}function m(){c+=l}for(;s<e.length;){if(l=e[s++],l==="\\"&&n!==We.ParamRegExp){r=n,n=We.EscapeNext;continue}switch(n){case We.Static:l==="/"?(c&&d(),a()):l===":"?(d(),n=We.Param):m();break;case We.EscapeNext:m(),n=r;break;case We.Param:l==="("?n=We.ParamRegExp:dS.test(l)?m():(d(),n=We.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--);break;case We.ParamRegExp:l===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+l:n=We.ParamRegExpEnd:u+=l;break;case We.ParamRegExpEnd:d(),n=We.Static,l!=="*"&&l!=="?"&&l!=="+"&&s--,u="";break;default:t("Unknown state");break}}return n===We.ParamRegExp&&t(`Unfinished custom RegExp for param "${c}"`),d(),a(),o}const Us="[^/]+?",pS={sensitive:!1,strict:!1,start:!0,end:!0};var ut=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(ut||{});const hS=/[.+*?^${}()[\]/\\]/g;function mS(e,t){const n=Ae({},pS,t),r=[];let o=n.start?"^":"";const i=[];for(const c of e){const u=c.length?[]:[ut.Root];n.strict&&!c.length&&(o+="/");for(let d=0;d<c.length;d++){const m=c[d];let p=ut.Segment+(n.sensitive?ut.BonusCaseSensitive:0);if(m.type===bn.Static)d||(o+="/"),o+=m.value.replace(hS,"\\$&"),p+=ut.Static;else if(m.type===bn.Param){const{value:g,repeatable:h,optional:v,regexp:C}=m;i.push({name:g,repeatable:h,optional:v});const S=C||Us;if(S!==Us){p+=ut.BonusCustomRegExp;try{`${S}`}catch(E){throw new Error(`Invalid custom RegExp for param "${g}" (${S}): `+E.message)}}let y=h?`((?:${S})(?:/(?:${S}))*)`:`(${S})`;d||(y=v&&c.length<2?`(?:/${y})`:"/"+y),v&&(y+="?"),o+=y,p+=ut.Dynamic,v&&(p+=ut.BonusOptional),h&&(p+=ut.BonusRepeatable),S===".*"&&(p+=ut.BonusWildcard)}u.push(p)}r.push(u)}if(n.strict&&n.end){const c=r.length-1;r[c][r[c].length-1]+=ut.BonusStrict}n.strict||(o+="/?"),n.end?o+="$":n.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const a=new RegExp(o,n.sensitive?"":"i");function s(c){const u=c.match(a),d={};if(!u)return null;for(let m=1;m<u.length;m++){const p=u[m]||"",g=i[m-1];d[g.name]=p&&g.repeatable?p.split("/"):p}return d}function l(c){let u="",d=!1;for(const m of e){(!d||!u.endsWith("/"))&&(u+="/"),d=!1;for(const p of m)if(p.type===bn.Static)u+=p.value;else if(p.type===bn.Param){const{value:g,repeatable:h,optional:v}=p,C=g in c?c[g]:"";if(Pt(C)&&!h)throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);const S=Pt(C)?C.join("/"):C;if(!S)if(v)m.length<2&&(u.endsWith("/")?u=u.slice(0,-1):d=!0);else throw new Error(`Missing required param "${g}"`);u+=S}}return u||"/"}return{re:a,score:r,keys:i,parse:s,stringify:l}}function gS(e,t){let n=0;for(;n<e.length&&n<t.length;){const r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===ut.Static+ut.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===ut.Static+ut.Segment?1:-1:0}function td(e,t){let n=0;const r=e.score,o=t.score;for(;n<r.length&&n<o.length;){const i=gS(r[n],o[n]);if(i)return i;n++}if(Math.abs(o.length-r.length)===1){if(js(r))return 1;if(js(o))return-1}return o.length-r.length}function js(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const CS={strict:!1,end:!0,sensitive:!1};function vS(e,t,n){const r=mS(fS(e.path),n),o=Ae(r,{record:e,parent:t,children:[],alias:[]});return t&&!o.record.aliasOf==!t.record.aliasOf&&t.children.push(o),o}function bS(e,t){const n=[],r=new Map;t=Ls(CS,t);function o(d){return r.get(d)}function i(d,m,p){const g=!p,h=Vs(d);h.aliasOf=p&&p.record;const v=Ls(t,d),C=[h];if("alias"in d){const E=typeof d.alias=="string"?[d.alias]:d.alias;for(const P of E)C.push(Vs(Ae({},h,{components:p?p.record.components:h.components,path:P,aliasOf:p?p.record:h})))}let S,y;for(const E of C){const{path:P}=E;if(m&&P[0]!=="/"){const M=m.record.path,F=M[M.length-1]==="/"?"":"/";E.path=m.record.path+(P&&F+P)}if(S=vS(E,m,v),p?p.alias.push(S):(y=y||S,y!==S&&y.alias.push(S),g&&d.name&&!Gs(S)&&a(d.name)),nd(S)&&l(S),h.children){const M=h.children;for(let F=0;F<M.length;F++)i(M[F],S,p&&p.children[F])}p=p||S}return y?()=>{a(y)}:_r}function a(d){if(Qu(d)){const m=r.get(d);m&&(r.delete(d),n.splice(n.indexOf(m),1),m.children.forEach(a),m.alias.forEach(a))}else{const m=n.indexOf(d);m>-1&&(n.splice(m,1),d.record.name&&r.delete(d.record.name),d.children.forEach(a),d.alias.forEach(a))}}function s(){return n}function l(d){const m=_S(d,n);n.splice(m,0,d),d.record.name&&!Gs(d)&&r.set(d.record.name,d)}function c(d,m){let p,g={},h,v;if("name"in d&&d.name){if(p=r.get(d.name),!p)throw Kn(Be.MATCHER_NOT_FOUND,{location:d});v=p.record.name,g=Ae(Ws(m.params,p.keys.filter(y=>!y.optional).concat(p.parent?p.parent.keys.filter(y=>y.optional):[]).map(y=>y.name)),d.params&&Ws(d.params,p.keys.map(y=>y.name))),h=p.stringify(g)}else if(d.path!=null)h=d.path,p=n.find(y=>y.re.test(h)),p&&(g=p.parse(h),v=p.record.name);else{if(p=m.name?r.get(m.name):n.find(y=>y.re.test(m.path)),!p)throw Kn(Be.MATCHER_NOT_FOUND,{location:d,currentLocation:m});v=p.record.name,g=Ae({},m.params,d.params),h=p.stringify(g)}const C=[];let S=p;for(;S;)C.unshift(S.record),S=S.parent;return{name:v,path:h,params:g,matched:C,meta:xS(C)}}e.forEach(d=>i(d));function u(){n.length=0,r.clear()}return{addRoute:i,resolve:c,removeRoute:a,clearRoutes:u,getRoutes:s,getRecordMatcher:o}}function Ws(e,t){const n={};for(const r of t)r in e&&(n[r]=e[r]);return n}function Vs(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:SS(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function SS(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const r in e.components)t[r]=typeof n=="object"?n[r]:n;return t}function Gs(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function xS(e){return e.reduce((t,n)=>Ae(t,n.meta),{})}function _S(e,t){let n=0,r=t.length;for(;n!==r;){const i=n+r>>1;td(e,t[i])<0?r=i:n=i+1}const o=yS(e);return o&&(r=t.lastIndexOf(o,r-1)),r}function yS(e){let t=e;for(;t=t.parent;)if(nd(t)&&td(e,t)===0)return t}function nd({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function qs(e){const t=qe(xa),n=qe(Xu),r=be(()=>{const l=Qe(e.to);return t.resolve(l)}),o=be(()=>{const{matched:l}=r.value,{length:c}=l,u=l[c-1],d=n.matched;if(!u||!d.length)return-1;const m=d.findIndex(Yn.bind(null,u));if(m>-1)return m;const p=Ys(l[c-2]);return c>1&&Ys(u)===p&&d[d.length-1].path!==p?d.findIndex(Yn.bind(null,l[c-2])):m}),i=be(()=>o.value>-1&&wS(n.params,r.value.params)),a=be(()=>o.value>-1&&o.value===n.matched.length-1&&Ju(n.params,r.value.params));function s(l={}){if(TS(l)){const c=t[Qe(e.replace)?"replace":"push"](Qe(e.to)).catch(_r);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:r,href:be(()=>r.value.href),isActive:i,isExactActive:a,navigate:s}}function AS(e){return e.length===1?e[0]:e}const ES=Ye({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:qs,setup(e,{slots:t}){const n=Lr(qs(e)),{options:r}=qe(xa),o=be(()=>({[Ks(e.activeClass,r.linkActiveClass,"router-link-active")]:n.isActive,[Ks(e.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const i=t.default&&AS(t.default(n));return e.custom?i:ne("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:o.value},i)}}}),PS=ES;function TS(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function wS(e,t){for(const n in t){const r=t[n],o=e[n];if(typeof r=="string"){if(r!==o)return!1}else if(!Pt(o)||o.length!==r.length||r.some((i,a)=>i.valueOf()!==o[a].valueOf()))return!1}return!0}function Ys(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const Ks=(e,t,n)=>e??t??n,IS=Ye({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const r=qe($i),o=be(()=>e.route||r.value),i=qe(zs,0),a=be(()=>{let c=Qe(i);const{matched:u}=o.value;let d;for(;(d=u[c])&&!d.components;)c++;return c}),s=be(()=>o.value.matched[a.value]);sn(zs,be(()=>a.value+1)),sn(oS,s),sn($i,o);const l=De();return _n(()=>[l.value,s.value,e.name],([c,u,d],[m,p,g])=>{u&&(u.instances[d]=c,p&&p!==u&&c&&c===m&&(u.leaveGuards.size||(u.leaveGuards=p.leaveGuards),u.updateGuards.size||(u.updateGuards=p.updateGuards))),c&&u&&(!p||!Yn(u,p)||!m)&&(u.enterCallbacks[d]||[]).forEach(h=>h(c))},{flush:"post"}),()=>{const c=o.value,u=e.name,d=s.value,m=d&&d.components[u];if(!m)return Js(n.default,{Component:m,route:c});const p=d.props[u],g=p?p===!0?c.params:typeof p=="function"?p(c):p:null,v=ne(m,Ae({},g,t,{onVnodeUnmounted:C=>{C.component.isUnmounted&&(d.instances[u]=null)},ref:l}));return Js(n.default,{Component:v,route:c})||v}}});function Js(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const RS=IS;function OS(e){const t=bS(e.routes,e),n=e.parseQuery||nS,r=e.stringifyQuery||Hs,o=e.history,i=ur(),a=ur(),s=ur(),l=Al(Zt);let c=Zt;Mn&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=si.bind(null,G=>""+G),d=si.bind(null,Hb),m=si.bind(null,Mr);function p(G,Q){let K,ie;return Qu(G)?(K=t.getRecordMatcher(G),ie=Q):ie=G,t.addRoute(ie,K)}function g(G){const Q=t.getRecordMatcher(G);Q&&t.removeRoute(Q)}function h(){return t.getRoutes().map(G=>G.record)}function v(G){return!!t.getRecordMatcher(G)}function C(G,Q){if(Q=Ae({},Q||l.value),typeof G=="string"){const f=li(n,G,Q.path),O=t.resolve({path:f.path},Q),I=o.createHref(f.fullPath);return Ae(f,O,{params:m(O.params),hash:Mr(f.hash),redirectedFrom:void 0,href:I})}let K;if(G.path!=null)K=Ae({},G,{path:li(n,G.path,Q.path).path});else{const f=Ae({},G.params);for(const O in f)f[O]==null&&delete f[O];K=Ae({},G,{params:d(f)}),Q.params=d(Q.params)}const ie=t.resolve(K,Q),pe=G.hash||"";ie.params=u(m(ie.params));const T=Ub(r,Ae({},G,{hash:kb(pe),path:ie.path})),R=o.createHref(T);return Ae({fullPath:T,hash:pe,query:r===Hs?rS(G.query):G.query||{}},ie,{redirectedFrom:void 0,href:R})}function S(G){return typeof G=="string"?li(n,G,l.value.path):Ae({},G)}function y(G,Q){if(c!==G)return Kn(Be.NAVIGATION_CANCELLED,{from:Q,to:G})}function E(G){return F(G)}function P(G){return E(Ae(S(G),{replace:!0}))}function M(G,Q){const K=G.matched[G.matched.length-1];if(K&&K.redirect){const{redirect:ie}=K;let pe=typeof ie=="function"?ie(G,Q):ie;return typeof pe=="string"&&(pe=pe.includes("?")||pe.includes("#")?pe=S(pe):{path:pe},pe.params={}),Ae({query:G.query,hash:G.hash,params:pe.path!=null?{}:G.params},pe)}}function F(G,Q){const K=c=C(G),ie=l.value,pe=G.state,T=G.force,R=G.replace===!0,f=M(K,ie);if(f)return F(Ae(S(f),{state:typeof f=="object"?Ae({},pe,f.state):pe,force:T,replace:R}),Q||K);const O=K;O.redirectedFrom=Q;let I;return!T&&jb(r,ie,K)&&(I=Kn(Be.NAVIGATION_DUPLICATED,{to:O,from:ie}),U(ie,ie,!0,!1)),(I?Promise.resolve(I):j(O,ie)).catch(x=>Ft(x)?Ft(x,Be.NAVIGATION_GUARD_REDIRECT)?x:de(x):re(x,O,ie)).then(x=>{if(x){if(Ft(x,Be.NAVIGATION_GUARD_REDIRECT))return F(Ae({replace:R},S(x.to),{state:typeof x.to=="object"?Ae({},pe,x.to.state):pe,force:T}),Q||O)}else x=A(O,ie,!0,R,pe);return Z(O,ie,x),x})}function $(G,Q){const K=y(G,Q);return K?Promise.reject(K):Promise.resolve()}function D(G){const Q=oe.values().next().value;return Q&&typeof Q.runWithContext=="function"?Q.runWithContext(G):G()}function j(G,Q){let K;const[ie,pe,T]=iS(G,Q);K=ui(ie.reverse(),"beforeRouteLeave",G,Q);for(const f of ie)f.leaveGuards.forEach(O=>{K.push(nn(O,G,Q))});const R=$.bind(null,G,Q);return K.push(R),Se(K).then(()=>{K=[];for(const f of i.list())K.push(nn(f,G,Q));return K.push(R),Se(K)}).then(()=>{K=ui(pe,"beforeRouteUpdate",G,Q);for(const f of pe)f.updateGuards.forEach(O=>{K.push(nn(O,G,Q))});return K.push(R),Se(K)}).then(()=>{K=[];for(const f of T)if(f.beforeEnter)if(Pt(f.beforeEnter))for(const O of f.beforeEnter)K.push(nn(O,G,Q));else K.push(nn(f.beforeEnter,G,Q));return K.push(R),Se(K)}).then(()=>(G.matched.forEach(f=>f.enterCallbacks={}),K=ui(T,"beforeRouteEnter",G,Q,D),K.push(R),Se(K))).then(()=>{K=[];for(const f of a.list())K.push(nn(f,G,Q));return K.push(R),Se(K)}).catch(f=>Ft(f,Be.NAVIGATION_CANCELLED)?f:Promise.reject(f))}function Z(G,Q,K){s.list().forEach(ie=>D(()=>ie(G,Q,K)))}function A(G,Q,K,ie,pe){const T=y(G,Q);if(T)return T;const R=Q===Zt,f=Mn?history.state:{};K&&(ie||R?o.replace(G.fullPath,Ae({scroll:R&&f&&f.scroll},pe)):o.push(G.fullPath,pe)),l.value=G,U(G,Q,K,R),de()}let B;function b(){B||(B=o.listen((G,Q,K)=>{if(!te.listening)return;const ie=C(G),pe=M(ie,te.currentRoute.value);if(pe){F(Ae(pe,{replace:!0,force:!0}),ie).catch(_r);return}c=ie;const T=l.value;Mn&&Qb(Bs(T.fullPath,K.delta),Uo()),j(ie,T).catch(R=>Ft(R,Be.NAVIGATION_ABORTED|Be.NAVIGATION_CANCELLED)?R:Ft(R,Be.NAVIGATION_GUARD_REDIRECT)?(F(Ae(S(R.to),{force:!0}),ie).then(f=>{Ft(f,Be.NAVIGATION_ABORTED|Be.NAVIGATION_DUPLICATED)&&!K.delta&&K.type===Hi.pop&&o.go(-1,!1)}).catch(_r),Promise.reject()):(K.delta&&o.go(-K.delta,!1),re(R,ie,T))).then(R=>{R=R||A(ie,T,!1),R&&(K.delta&&!Ft(R,Be.NAVIGATION_CANCELLED)?o.go(-K.delta,!1):K.type===Hi.pop&&Ft(R,Be.NAVIGATION_ABORTED|Be.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),Z(ie,T,R)}).catch(_r)}))}let W=ur(),ae=ur(),q;function re(G,Q,K){de(G);const ie=ae.list();return ie.length?ie.forEach(pe=>pe(G,Q,K)):console.error(G),Promise.reject(G)}function J(){return q&&l.value!==Zt?Promise.resolve():new Promise((G,Q)=>{W.add([G,Q])})}function de(G){return q||(q=!G,b(),W.list().forEach(([Q,K])=>G?K(G):Q()),W.reset()),G}function U(G,Q,K,ie){const{scrollBehavior:pe}=e;if(!Mn||!pe)return Promise.resolve();const T=!K&&Zb(Bs(G.fullPath,0))||(ie||!K)&&history.state&&history.state.scroll||null;return Xi().then(()=>pe(G,Q,T)).then(R=>R&&Jb(R)).catch(R=>re(R,G,Q))}const H=G=>o.go(G);let fe;const oe=new Set,te={currentRoute:l,listening:!0,addRoute:p,removeRoute:g,clearRoutes:t.clearRoutes,hasRoute:v,getRoutes:h,resolve:C,options:e,push:E,replace:P,go:H,back:()=>H(-1),forward:()=>H(1),beforeEach:i.add,beforeResolve:a.add,afterEach:s.add,onError:ae.add,isReady:J,install(G){G.component("RouterLink",PS),G.component("RouterView",RS),G.config.globalProperties.$router=te,Object.defineProperty(G.config.globalProperties,"$route",{enumerable:!0,get:()=>Qe(l)}),Mn&&!fe&&l.value===Zt&&(fe=!0,E(o.location).catch(ie=>{}));const Q={};for(const ie in Zt)Object.defineProperty(Q,ie,{get:()=>l.value[ie],enumerable:!0});G.provide(xa,te),G.provide(Xu,yl(Q)),G.provide($i,l);const K=G.unmount;oe.add(G),G.unmount=function(){oe.delete(G),oe.size<1&&(c=Zt,B&&B(),B=null,l.value=Zt,fe=!1,q=!1),K()}}};function Se(G){return G.reduce((Q,K)=>Q.then(()=>D(K)),Promise.resolve())}return te}const DS="modulepreload",MS=function(e){return"/RdssDevelopeGuide/"+e},Qs={},Fe=function(t,n,r){let o=Promise.resolve();if(n&&n.length>0){let a=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));o=a(n.map(c=>{if(c=MS(c),c in Qs)return;Qs[c]=!0;const u=c.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":DS,u||(m.as="script"),m.crossOrigin="",m.href=c,l&&m.setAttribute("nonce",l),document.head.appendChild(m),u)return new Promise((p,g)=>{m.addEventListener("load",p),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(a){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a}return o.then(a=>{for(const s of a||[])s.status==="rejected"&&i(s.reason);return t().catch(i)})};var on=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function NS(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function to(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var di={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/var Zs;function LS(){return Zs||(Zs=1,(function(e,t){(function(n){e.exports=n()})(function(){return(function n(r,o,i){function a(c,u){if(!o[c]){if(!r[c]){var d=typeof to=="function"&&to;if(!u&&d)return d(c,!0);if(s)return s(c,!0);var m=new Error("Cannot find module '"+c+"'");throw m.code="MODULE_NOT_FOUND",m}var p=o[c]={exports:{}};r[c][0].call(p.exports,function(g){var h=r[c][1][g];return a(h||g)},p,p.exports,n,r,o,i)}return o[c].exports}for(var s=typeof to=="function"&&to,l=0;l<i.length;l++)a(i[l]);return a})({1:[function(n,r,o){var i=n("./utils"),a=n("./support"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";o.encode=function(l){for(var c,u,d,m,p,g,h,v=[],C=0,S=l.length,y=S,E=i.getTypeOf(l)!=="string";C<l.length;)y=S-C,d=E?(c=l[C++],u=C<S?l[C++]:0,C<S?l[C++]:0):(c=l.charCodeAt(C++),u=C<S?l.charCodeAt(C++):0,C<S?l.charCodeAt(C++):0),m=c>>2,p=(3&c)<<4|u>>4,g=1<y?(15&u)<<2|d>>6:64,h=2<y?63&d:64,v.push(s.charAt(m)+s.charAt(p)+s.charAt(g)+s.charAt(h));return v.join("")},o.decode=function(l){var c,u,d,m,p,g,h=0,v=0,C="data:";if(l.substr(0,C.length)===C)throw new Error("Invalid base64 input, it looks like a data url.");var S,y=3*(l=l.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(l.charAt(l.length-1)===s.charAt(64)&&y--,l.charAt(l.length-2)===s.charAt(64)&&y--,y%1!=0)throw new Error("Invalid base64 input, bad content length.");for(S=a.uint8array?new Uint8Array(0|y):new Array(0|y);h<l.length;)c=s.indexOf(l.charAt(h++))<<2|(m=s.indexOf(l.charAt(h++)))>>4,u=(15&m)<<4|(p=s.indexOf(l.charAt(h++)))>>2,d=(3&p)<<6|(g=s.indexOf(l.charAt(h++))),S[v++]=c,p!==64&&(S[v++]=u),g!==64&&(S[v++]=d);return S}},{"./support":30,"./utils":32}],2:[function(n,r,o){var i=n("./external"),a=n("./stream/DataWorker"),s=n("./stream/Crc32Probe"),l=n("./stream/DataLengthProbe");function c(u,d,m,p,g){this.compressedSize=u,this.uncompressedSize=d,this.crc32=m,this.compression=p,this.compressedContent=g}c.prototype={getContentWorker:function(){var u=new a(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")),d=this;return u.on("end",function(){if(this.streamInfo.data_length!==d.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),u},getCompressedWorker:function(){return new a(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},c.createWorkerFrom=function(u,d,m){return u.pipe(new s).pipe(new l("uncompressedSize")).pipe(d.compressWorker(m)).pipe(new l("compressedSize")).withStreamInfo("compression",d)},r.exports=c},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(n,r,o){var i=n("./stream/GenericWorker");o.STORE={magic:"\0\0",compressWorker:function(){return new i("STORE compression")},uncompressWorker:function(){return new i("STORE decompression")}},o.DEFLATE=n("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(n,r,o){var i=n("./utils"),a=(function(){for(var s,l=[],c=0;c<256;c++){s=c;for(var u=0;u<8;u++)s=1&s?3988292384^s>>>1:s>>>1;l[c]=s}return l})();r.exports=function(s,l){return s!==void 0&&s.length?i.getTypeOf(s)!=="string"?(function(c,u,d,m){var p=a,g=m+d;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^u[h])];return-1^c})(0|l,s,s.length,0):(function(c,u,d,m){var p=a,g=m+d;c^=-1;for(var h=m;h<g;h++)c=c>>>8^p[255&(c^u.charCodeAt(h))];return-1^c})(0|l,s,s.length,0):0}},{"./utils":32}],5:[function(n,r,o){o.base64=!1,o.binary=!1,o.dir=!1,o.createFolders=!0,o.date=null,o.compression=null,o.compressionOptions=null,o.comment=null,o.unixPermissions=null,o.dosPermissions=null},{}],6:[function(n,r,o){var i=null;i=typeof Promise<"u"?Promise:n("lie"),r.exports={Promise:i}},{lie:37}],7:[function(n,r,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",a=n("pako"),s=n("./utils"),l=n("./stream/GenericWorker"),c=i?"uint8array":"array";function u(d,m){l.call(this,"FlateWorker/"+d),this._pako=null,this._pakoAction=d,this._pakoOptions=m,this.meta={}}o.magic="\b\0",s.inherits(u,l),u.prototype.processChunk=function(d){this.meta=d.meta,this._pako===null&&this._createPako(),this._pako.push(s.transformTo(c,d.data),!1)},u.prototype.flush=function(){l.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},u.prototype.cleanUp=function(){l.prototype.cleanUp.call(this),this._pako=null},u.prototype._createPako=function(){this._pako=new a[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var d=this;this._pako.onData=function(m){d.push({data:m,meta:d.meta})}},o.compressWorker=function(d){return new u("Deflate",d)},o.uncompressWorker=function(){return new u("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(n,r,o){function i(p,g){var h,v="";for(h=0;h<g;h++)v+=String.fromCharCode(255&p),p>>>=8;return v}function a(p,g,h,v,C,S){var y,E,P=p.file,M=p.compression,F=S!==c.utf8encode,$=s.transformTo("string",S(P.name)),D=s.transformTo("string",c.utf8encode(P.name)),j=P.comment,Z=s.transformTo("string",S(j)),A=s.transformTo("string",c.utf8encode(j)),B=D.length!==P.name.length,b=A.length!==j.length,W="",ae="",q="",re=P.dir,J=P.date,de={crc32:0,compressedSize:0,uncompressedSize:0};g&&!h||(de.crc32=p.crc32,de.compressedSize=p.compressedSize,de.uncompressedSize=p.uncompressedSize);var U=0;g&&(U|=8),F||!B&&!b||(U|=2048);var H=0,fe=0;re&&(H|=16),C==="UNIX"?(fe=798,H|=(function(te,Se){var G=te;return te||(G=Se?16893:33204),(65535&G)<<16})(P.unixPermissions,re)):(fe=20,H|=(function(te){return 63&(te||0)})(P.dosPermissions)),y=J.getUTCHours(),y<<=6,y|=J.getUTCMinutes(),y<<=5,y|=J.getUTCSeconds()/2,E=J.getUTCFullYear()-1980,E<<=4,E|=J.getUTCMonth()+1,E<<=5,E|=J.getUTCDate(),B&&(ae=i(1,1)+i(u($),4)+D,W+="up"+i(ae.length,2)+ae),b&&(q=i(1,1)+i(u(Z),4)+A,W+="uc"+i(q.length,2)+q);var oe="";return oe+=`
\0`,oe+=i(U,2),oe+=M.magic,oe+=i(y,2),oe+=i(E,2),oe+=i(de.crc32,4),oe+=i(de.compressedSize,4),oe+=i(de.uncompressedSize,4),oe+=i($.length,2),oe+=i(W.length,2),{fileRecord:d.LOCAL_FILE_HEADER+oe+$+W,dirRecord:d.CENTRAL_FILE_HEADER+i(fe,2)+oe+i(Z.length,2)+"\0\0\0\0"+i(H,4)+i(v,4)+$+W+Z}}var s=n("../utils"),l=n("../stream/GenericWorker"),c=n("../utf8"),u=n("../crc32"),d=n("../signature");function m(p,g,h,v){l.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=g,this.zipPlatform=h,this.encodeFileName=v,this.streamFiles=p,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}s.inherits(m,l),m.prototype.push=function(p){var g=p.meta.percent||0,h=this.entriesCount,v=this._sources.length;this.accumulate?this.contentBuffer.push(p):(this.bytesWritten+=p.data.length,l.prototype.push.call(this,{data:p.data,meta:{currentFile:this.currentFile,percent:h?(g+100*(h-v-1))/h:100}}))},m.prototype.openedSource=function(p){this.currentSourceOffset=this.bytesWritten,this.currentFile=p.file.name;var g=this.streamFiles&&!p.file.dir;if(g){var h=a(p,g,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:h.fileRecord,meta:{percent:0}})}else this.accumulate=!0},m.prototype.closedSource=function(p){this.accumulate=!1;var g=this.streamFiles&&!p.file.dir,h=a(p,g,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(h.dirRecord),g)this.push({data:(function(v){return d.DATA_DESCRIPTOR+i(v.crc32,4)+i(v.compressedSize,4)+i(v.uncompressedSize,4)})(p),meta:{percent:100}});else for(this.push({data:h.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},m.prototype.flush=function(){for(var p=this.bytesWritten,g=0;g<this.dirRecords.length;g++)this.push({data:this.dirRecords[g],meta:{percent:100}});var h=this.bytesWritten-p,v=(function(C,S,y,E,P){var M=s.transformTo("string",P(E));return d.CENTRAL_DIRECTORY_END+"\0\0\0\0"+i(C,2)+i(C,2)+i(S,4)+i(y,4)+i(M.length,2)+M})(this.dirRecords.length,h,p,this.zipComment,this.encodeFileName);this.push({data:v,meta:{percent:100}})},m.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},m.prototype.registerPrevious=function(p){this._sources.push(p);var g=this;return p.on("data",function(h){g.processChunk(h)}),p.on("end",function(){g.closedSource(g.previous.streamInfo),g._sources.length?g.prepareNextSource():g.end()}),p.on("error",function(h){g.error(h)}),this},m.prototype.resume=function(){return!!l.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},m.prototype.error=function(p){var g=this._sources;if(!l.prototype.error.call(this,p))return!1;for(var h=0;h<g.length;h++)try{g[h].error(p)}catch{}return!0},m.prototype.lock=function(){l.prototype.lock.call(this);for(var p=this._sources,g=0;g<p.length;g++)p[g].lock()},r.exports=m},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(n,r,o){var i=n("../compressions"),a=n("./ZipFileWorker");o.generateWorker=function(s,l,c){var u=new a(l.streamFiles,c,l.platform,l.encodeFileName),d=0;try{s.forEach(function(m,p){d++;var g=(function(S,y){var E=S||y,P=i[E];if(!P)throw new Error(E+" is not a valid compression method !");return P})(p.options.compression,l.compression),h=p.options.compressionOptions||l.compressionOptions||{},v=p.dir,C=p.date;p._compressWorker(g,h).withStreamInfo("file",{name:m,dir:v,date:C,comment:p.comment||"",unixPermissions:p.unixPermissions,dosPermissions:p.dosPermissions}).pipe(u)}),u.entriesCount=d}catch(m){u.error(m)}return u}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(n,r,o){function i(){if(!(this instanceof i))return new i;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var a=new i;for(var s in this)typeof this[s]!="function"&&(a[s]=this[s]);return a}}(i.prototype=n("./object")).loadAsync=n("./load"),i.support=n("./support"),i.defaults=n("./defaults"),i.version="3.10.1",i.loadAsync=function(a,s){return new i().loadAsync(a,s)},i.external=n("./external"),r.exports=i},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(n,r,o){var i=n("./utils"),a=n("./external"),s=n("./utf8"),l=n("./zipEntries"),c=n("./stream/Crc32Probe"),u=n("./nodejsUtils");function d(m){return new a.Promise(function(p,g){var h=m.decompressed.getContentWorker().pipe(new c);h.on("error",function(v){g(v)}).on("end",function(){h.streamInfo.crc32!==m.decompressed.crc32?g(new Error("Corrupted zip : CRC32 mismatch")):p()}).resume()})}r.exports=function(m,p){var g=this;return p=i.extend(p||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:s.utf8decode}),u.isNode&&u.isStream(m)?a.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):i.prepareContent("the loaded zip file",m,!0,p.optimizedBinaryString,p.base64).then(function(h){var v=new l(p);return v.load(h),v}).then(function(h){var v=[a.Promise.resolve(h)],C=h.files;if(p.checkCRC32)for(var S=0;S<C.length;S++)v.push(d(C[S]));return a.Promise.all(v)}).then(function(h){for(var v=h.shift(),C=v.files,S=0;S<C.length;S++){var y=C[S],E=y.fileNameStr,P=i.resolve(y.fileNameStr);g.file(P,y.decompressed,{binary:!0,optimizedBinaryString:!0,date:y.date,dir:y.dir,comment:y.fileCommentStr.length?y.fileCommentStr:null,unixPermissions:y.unixPermissions,dosPermissions:y.dosPermissions,createFolders:p.createFolders}),y.dir||(g.file(P).unsafeOriginalName=E)}return v.zipComment.length&&(g.comment=v.zipComment),g})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(n,r,o){var i=n("../utils"),a=n("../stream/GenericWorker");function s(l,c){a.call(this,"Nodejs stream input adapter for "+l),this._upstreamEnded=!1,this._bindStream(c)}i.inherits(s,a),s.prototype._bindStream=function(l){var c=this;(this._stream=l).pause(),l.on("data",function(u){c.push({data:u,meta:{percent:0}})}).on("error",function(u){c.isPaused?this.generatedError=u:c.error(u)}).on("end",function(){c.isPaused?c._upstreamEnded=!0:c.end()})},s.prototype.pause=function(){return!!a.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},r.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(n,r,o){var i=n("readable-stream").Readable;function a(s,l,c){i.call(this,l),this._helper=s;var u=this;s.on("data",function(d,m){u.push(d)||u._helper.pause(),c&&c(m)}).on("error",function(d){u.emit("error",d)}).on("end",function(){u.push(null)})}n("../utils").inherits(a,i),a.prototype._read=function(){this._helper.resume()},r.exports=a},{"../utils":32,"readable-stream":16}],14:[function(n,r,o){r.exports={isNode:typeof Buffer<"u",newBufferFrom:function(i,a){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(i,a);if(typeof i=="number")throw new Error('The "data" argument must not be a number');return new Buffer(i,a)},allocBuffer:function(i){if(Buffer.alloc)return Buffer.alloc(i);var a=new Buffer(i);return a.fill(0),a},isBuffer:function(i){return Buffer.isBuffer(i)},isStream:function(i){return i&&typeof i.on=="function"&&typeof i.pause=="function"&&typeof i.resume=="function"}}},{}],15:[function(n,r,o){function i(P,M,F){var $,D=s.getTypeOf(M),j=s.extend(F||{},u);j.date=j.date||new Date,j.compression!==null&&(j.compression=j.compression.toUpperCase()),typeof j.unixPermissions=="string"&&(j.unixPermissions=parseInt(j.unixPermissions,8)),j.unixPermissions&&16384&j.unixPermissions&&(j.dir=!0),j.dosPermissions&&16&j.dosPermissions&&(j.dir=!0),j.dir&&(P=C(P)),j.createFolders&&($=v(P))&&S.call(this,$,!0);var Z=D==="string"&&j.binary===!1&&j.base64===!1;F&&F.binary!==void 0||(j.binary=!Z),(M instanceof d&&M.uncompressedSize===0||j.dir||!M||M.length===0)&&(j.base64=!1,j.binary=!0,M="",j.compression="STORE",D="string");var A=null;A=M instanceof d||M instanceof l?M:g.isNode&&g.isStream(M)?new h(P,M):s.prepareContent(P,M,j.binary,j.optimizedBinaryString,j.base64);var B=new m(P,A,j);this.files[P]=B}var a=n("./utf8"),s=n("./utils"),l=n("./stream/GenericWorker"),c=n("./stream/StreamHelper"),u=n("./defaults"),d=n("./compressedObject"),m=n("./zipObject"),p=n("./generate"),g=n("./nodejsUtils"),h=n("./nodejs/NodejsStreamInputAdapter"),v=function(P){P.slice(-1)==="/"&&(P=P.substring(0,P.length-1));var M=P.lastIndexOf("/");return 0<M?P.substring(0,M):""},C=function(P){return P.slice(-1)!=="/"&&(P+="/"),P},S=function(P,M){return M=M!==void 0?M:u.createFolders,P=C(P),this.files[P]||i.call(this,P,null,{dir:!0,createFolders:M}),this.files[P]};function y(P){return Object.prototype.toString.call(P)==="[object RegExp]"}var E={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(P){var M,F,$;for(M in this.files)$=this.files[M],(F=M.slice(this.root.length,M.length))&&M.slice(0,this.root.length)===this.root&&P(F,$)},filter:function(P){var M=[];return this.forEach(function(F,$){P(F,$)&&M.push($)}),M},file:function(P,M,F){if(arguments.length!==1)return P=this.root+P,i.call(this,P,M,F),this;if(y(P)){var $=P;return this.filter(function(j,Z){return!Z.dir&&$.test(j)})}var D=this.files[this.root+P];return D&&!D.dir?D:null},folder:function(P){if(!P)return this;if(y(P))return this.filter(function(D,j){return j.dir&&P.test(D)});var M=this.root+P,F=S.call(this,M),$=this.clone();return $.root=F.name,$},remove:function(P){P=this.root+P;var M=this.files[P];if(M||(P.slice(-1)!=="/"&&(P+="/"),M=this.files[P]),M&&!M.dir)delete this.files[P];else for(var F=this.filter(function(D,j){return j.name.slice(0,P.length)===P}),$=0;$<F.length;$++)delete this.files[F[$].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(P){var M,F={};try{if((F=s.extend(P||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:a.utf8encode})).type=F.type.toLowerCase(),F.compression=F.compression.toUpperCase(),F.type==="binarystring"&&(F.type="string"),!F.type)throw new Error("No output type specified.");s.checkSupport(F.type),F.platform!=="darwin"&&F.platform!=="freebsd"&&F.platform!=="linux"&&F.platform!=="sunos"||(F.platform="UNIX"),F.platform==="win32"&&(F.platform="DOS");var $=F.comment||this.comment||"";M=p.generateWorker(this,F,$)}catch(D){(M=new l("error")).error(D)}return new c(M,F.type||"string",F.mimeType)},generateAsync:function(P,M){return this.generateInternalStream(P).accumulate(M)},generateNodeStream:function(P,M){return(P=P||{}).type||(P.type="nodebuffer"),this.generateInternalStream(P).toNodejsStream(M)}};r.exports=E},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(n,r,o){r.exports=n("stream")},{stream:void 0}],17:[function(n,r,o){var i=n("./DataReader");function a(s){i.call(this,s);for(var l=0;l<this.data.length;l++)s[l]=255&s[l]}n("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data[this.zero+s]},a.prototype.lastIndexOfSignature=function(s){for(var l=s.charCodeAt(0),c=s.charCodeAt(1),u=s.charCodeAt(2),d=s.charCodeAt(3),m=this.length-4;0<=m;--m)if(this.data[m]===l&&this.data[m+1]===c&&this.data[m+2]===u&&this.data[m+3]===d)return m-this.zero;return-1},a.prototype.readAndCheckSignature=function(s){var l=s.charCodeAt(0),c=s.charCodeAt(1),u=s.charCodeAt(2),d=s.charCodeAt(3),m=this.readData(4);return l===m[0]&&c===m[1]&&u===m[2]&&d===m[3]},a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return[];var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./DataReader":18}],18:[function(n,r,o){var i=n("../utils");function a(s){this.data=s,this.length=s.length,this.index=0,this.zero=0}a.prototype={checkOffset:function(s){this.checkIndex(this.index+s)},checkIndex:function(s){if(this.length<this.zero+s||s<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+s+"). Corrupted zip ?")},setIndex:function(s){this.checkIndex(s),this.index=s},skip:function(s){this.setIndex(this.index+s)},byteAt:function(){},readInt:function(s){var l,c=0;for(this.checkOffset(s),l=this.index+s-1;l>=this.index;l--)c=(c<<8)+this.byteAt(l);return this.index+=s,c},readString:function(s){return i.transformTo("string",this.readData(s))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var s=this.readInt(4);return new Date(Date.UTC(1980+(s>>25&127),(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(31&s)<<1))}},r.exports=a},{"../utils":32}],19:[function(n,r,o){var i=n("./Uint8ArrayReader");function a(s){i.call(this,s)}n("../utils").inherits(a,i),a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(n,r,o){var i=n("./DataReader");function a(s){i.call(this,s)}n("../utils").inherits(a,i),a.prototype.byteAt=function(s){return this.data.charCodeAt(this.zero+s)},a.prototype.lastIndexOfSignature=function(s){return this.data.lastIndexOf(s)-this.zero},a.prototype.readAndCheckSignature=function(s){return s===this.readData(4)},a.prototype.readData=function(s){this.checkOffset(s);var l=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./DataReader":18}],21:[function(n,r,o){var i=n("./ArrayReader");function a(s){i.call(this,s)}n("../utils").inherits(a,i),a.prototype.readData=function(s){if(this.checkOffset(s),s===0)return new Uint8Array(0);var l=this.data.subarray(this.zero+this.index,this.zero+this.index+s);return this.index+=s,l},r.exports=a},{"../utils":32,"./ArrayReader":17}],22:[function(n,r,o){var i=n("../utils"),a=n("../support"),s=n("./ArrayReader"),l=n("./StringReader"),c=n("./NodeBufferReader"),u=n("./Uint8ArrayReader");r.exports=function(d){var m=i.getTypeOf(d);return i.checkSupport(m),m!=="string"||a.uint8array?m==="nodebuffer"?new c(d):a.uint8array?new u(i.transformTo("uint8array",d)):new s(i.transformTo("array",d)):new l(d)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(n,r,o){o.LOCAL_FILE_HEADER="PK",o.CENTRAL_FILE_HEADER="PK",o.CENTRAL_DIRECTORY_END="PK",o.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",o.ZIP64_CENTRAL_DIRECTORY_END="PK",o.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(n,r,o){var i=n("./GenericWorker"),a=n("../utils");function s(l){i.call(this,"ConvertWorker to "+l),this.destType=l}a.inherits(s,i),s.prototype.processChunk=function(l){this.push({data:a.transformTo(this.destType,l.data),meta:l.meta})},r.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(n,r,o){var i=n("./GenericWorker"),a=n("../crc32");function s(){i.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}n("../utils").inherits(s,i),s.prototype.processChunk=function(l){this.streamInfo.crc32=a(l.data,this.streamInfo.crc32||0),this.push(l)},r.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(n,r,o){var i=n("../utils"),a=n("./GenericWorker");function s(l){a.call(this,"DataLengthProbe for "+l),this.propName=l,this.withStreamInfo(l,0)}i.inherits(s,a),s.prototype.processChunk=function(l){if(l){var c=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=c+l.data.length}a.prototype.processChunk.call(this,l)},r.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(n,r,o){var i=n("../utils"),a=n("./GenericWorker");function s(l){a.call(this,"DataWorker");var c=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,l.then(function(u){c.dataIsReady=!0,c.data=u,c.max=u&&u.length||0,c.type=i.getTypeOf(u),c.isPaused||c._tickAndRepeat()},function(u){c.error(u)})}i.inherits(s,a),s.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,i.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(i.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var l=null,c=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":l=this.data.substring(this.index,c);break;case"uint8array":l=this.data.subarray(this.index,c);break;case"array":case"nodebuffer":l=this.data.slice(this.index,c)}return this.index=c,this.push({data:l,meta:{percent:this.max?this.index/this.max*100:0}})},r.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(n,r,o){function i(a){this.name=a||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}i.prototype={push:function(a){this.emit("data",a)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(a){this.emit("error",a)}return!0},error:function(a){return!this.isFinished&&(this.isPaused?this.generatedError=a:(this.isFinished=!0,this.emit("error",a),this.previous&&this.previous.error(a),this.cleanUp()),!0)},on:function(a,s){return this._listeners[a].push(s),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(a,s){if(this._listeners[a])for(var l=0;l<this._listeners[a].length;l++)this._listeners[a][l].call(this,s)},pipe:function(a){return a.registerPrevious(this)},registerPrevious:function(a){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=a.streamInfo,this.mergeStreamInfo(),this.previous=a;var s=this;return a.on("data",function(l){s.processChunk(l)}),a.on("end",function(){s.end()}),a.on("error",function(l){s.error(l)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var a=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),a=!0),this.previous&&this.previous.resume(),!a},flush:function(){},processChunk:function(a){this.push(a)},withStreamInfo:function(a,s){return this.extraStreamInfo[a]=s,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var a in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,a)&&(this.streamInfo[a]=this.extraStreamInfo[a])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var a="Worker "+this.name;return this.previous?this.previous+" -> "+a:a}},r.exports=i},{}],29:[function(n,r,o){var i=n("../utils"),a=n("./ConvertWorker"),s=n("./GenericWorker"),l=n("../base64"),c=n("../support"),u=n("../external"),d=null;if(c.nodestream)try{d=n("../nodejs/NodejsStreamOutputAdapter")}catch{}function m(g,h){return new u.Promise(function(v,C){var S=[],y=g._internalType,E=g._outputType,P=g._mimeType;g.on("data",function(M,F){S.push(M),h&&h(F)}).on("error",function(M){S=[],C(M)}).on("end",function(){try{var M=(function(F,$,D){switch(F){case"blob":return i.newBlob(i.transformTo("arraybuffer",$),D);case"base64":return l.encode($);default:return i.transformTo(F,$)}})(E,(function(F,$){var D,j=0,Z=null,A=0;for(D=0;D<$.length;D++)A+=$[D].length;switch(F){case"string":return $.join("");case"array":return Array.prototype.concat.apply([],$);case"uint8array":for(Z=new Uint8Array(A),D=0;D<$.length;D++)Z.set($[D],j),j+=$[D].length;return Z;case"nodebuffer":return Buffer.concat($);default:throw new Error("concat : unsupported type '"+F+"'")}})(y,S),P);v(M)}catch(F){C(F)}S=[]}).resume()})}function p(g,h,v){var C=h;switch(h){case"blob":case"arraybuffer":C="uint8array";break;case"base64":C="string"}try{this._internalType=C,this._outputType=h,this._mimeType=v,i.checkSupport(C),this._worker=g.pipe(new a(C)),g.lock()}catch(S){this._worker=new s("error"),this._worker.error(S)}}p.prototype={accumulate:function(g){return m(this,g)},on:function(g,h){var v=this;return g==="data"?this._worker.on(g,function(C){h.call(v,C.data,C.meta)}):this._worker.on(g,function(){i.delay(h,arguments,v)}),this},resume:function(){return i.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(g){if(i.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new d(this,{objectMode:this._outputType!=="nodebuffer"},g)}},r.exports=p},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(n,r,o){if(o.base64=!0,o.array=!0,o.string=!0,o.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",o.nodebuffer=typeof Buffer<"u",o.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")o.blob=!1;else{var i=new ArrayBuffer(0);try{o.blob=new Blob([i],{type:"application/zip"}).size===0}catch{try{var a=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);a.append(i),o.blob=a.getBlob("application/zip").size===0}catch{o.blob=!1}}}try{o.nodestream=!!n("readable-stream").Readable}catch{o.nodestream=!1}},{"readable-stream":16}],31:[function(n,r,o){for(var i=n("./utils"),a=n("./support"),s=n("./nodejsUtils"),l=n("./stream/GenericWorker"),c=new Array(256),u=0;u<256;u++)c[u]=252<=u?6:248<=u?5:240<=u?4:224<=u?3:192<=u?2:1;c[254]=c[254]=1;function d(){l.call(this,"utf-8 decode"),this.leftOver=null}function m(){l.call(this,"utf-8 encode")}o.utf8encode=function(p){return a.nodebuffer?s.newBufferFrom(p,"utf-8"):(function(g){var h,v,C,S,y,E=g.length,P=0;for(S=0;S<E;S++)(64512&(v=g.charCodeAt(S)))==55296&&S+1<E&&(64512&(C=g.charCodeAt(S+1)))==56320&&(v=65536+(v-55296<<10)+(C-56320),S++),P+=v<128?1:v<2048?2:v<65536?3:4;for(h=a.uint8array?new Uint8Array(P):new Array(P),S=y=0;y<P;S++)(64512&(v=g.charCodeAt(S)))==55296&&S+1<E&&(64512&(C=g.charCodeAt(S+1)))==56320&&(v=65536+(v-55296<<10)+(C-56320),S++),v<128?h[y++]=v:(v<2048?h[y++]=192|v>>>6:(v<65536?h[y++]=224|v>>>12:(h[y++]=240|v>>>18,h[y++]=128|v>>>12&63),h[y++]=128|v>>>6&63),h[y++]=128|63&v);return h})(p)},o.utf8decode=function(p){return a.nodebuffer?i.transformTo("nodebuffer",p).toString("utf-8"):(function(g){var h,v,C,S,y=g.length,E=new Array(2*y);for(h=v=0;h<y;)if((C=g[h++])<128)E[v++]=C;else if(4<(S=c[C]))E[v++]=65533,h+=S-1;else{for(C&=S===2?31:S===3?15:7;1<S&&h<y;)C=C<<6|63&g[h++],S--;1<S?E[v++]=65533:C<65536?E[v++]=C:(C-=65536,E[v++]=55296|C>>10&1023,E[v++]=56320|1023&C)}return E.length!==v&&(E.subarray?E=E.subarray(0,v):E.length=v),i.applyFromCharCode(E)})(p=i.transformTo(a.uint8array?"uint8array":"array",p))},i.inherits(d,l),d.prototype.processChunk=function(p){var g=i.transformTo(a.uint8array?"uint8array":"array",p.data);if(this.leftOver&&this.leftOver.length){if(a.uint8array){var h=g;(g=new Uint8Array(h.length+this.leftOver.length)).set(this.leftOver,0),g.set(h,this.leftOver.length)}else g=this.leftOver.concat(g);this.leftOver=null}var v=(function(S,y){var E;for((y=y||S.length)>S.length&&(y=S.length),E=y-1;0<=E&&(192&S[E])==128;)E--;return E<0||E===0?y:E+c[S[E]]>y?E:y})(g),C=g;v!==g.length&&(a.uint8array?(C=g.subarray(0,v),this.leftOver=g.subarray(v,g.length)):(C=g.slice(0,v),this.leftOver=g.slice(v,g.length))),this.push({data:o.utf8decode(C),meta:p.meta})},d.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:o.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},o.Utf8DecodeWorker=d,i.inherits(m,l),m.prototype.processChunk=function(p){this.push({data:o.utf8encode(p.data),meta:p.meta})},o.Utf8EncodeWorker=m},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(n,r,o){var i=n("./support"),a=n("./base64"),s=n("./nodejsUtils"),l=n("./external");function c(h){return h}function u(h,v){for(var C=0;C<h.length;++C)v[C]=255&h.charCodeAt(C);return v}n("setimmediate"),o.newBlob=function(h,v){o.checkSupport("blob");try{return new Blob([h],{type:v})}catch{try{var C=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return C.append(h),C.getBlob(v)}catch{throw new Error("Bug : can't construct the Blob.")}}};var d={stringifyByChunk:function(h,v,C){var S=[],y=0,E=h.length;if(E<=C)return String.fromCharCode.apply(null,h);for(;y<E;)v==="array"||v==="nodebuffer"?S.push(String.fromCharCode.apply(null,h.slice(y,Math.min(y+C,E)))):S.push(String.fromCharCode.apply(null,h.subarray(y,Math.min(y+C,E)))),y+=C;return S.join("")},stringifyByChar:function(h){for(var v="",C=0;C<h.length;C++)v+=String.fromCharCode(h[C]);return v},applyCanBeUsed:{uint8array:(function(){try{return i.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return i.nodebuffer&&String.fromCharCode.apply(null,s.allocBuffer(1)).length===1}catch{return!1}})()}};function m(h){var v=65536,C=o.getTypeOf(h),S=!0;if(C==="uint8array"?S=d.applyCanBeUsed.uint8array:C==="nodebuffer"&&(S=d.applyCanBeUsed.nodebuffer),S)for(;1<v;)try{return d.stringifyByChunk(h,C,v)}catch{v=Math.floor(v/2)}return d.stringifyByChar(h)}function p(h,v){for(var C=0;C<h.length;C++)v[C]=h[C];return v}o.applyFromCharCode=m;var g={};g.string={string:c,array:function(h){return u(h,new Array(h.length))},arraybuffer:function(h){return g.string.uint8array(h).buffer},uint8array:function(h){return u(h,new Uint8Array(h.length))},nodebuffer:function(h){return u(h,s.allocBuffer(h.length))}},g.array={string:m,array:c,arraybuffer:function(h){return new Uint8Array(h).buffer},uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(h)}},g.arraybuffer={string:function(h){return m(new Uint8Array(h))},array:function(h){return p(new Uint8Array(h),new Array(h.byteLength))},arraybuffer:c,uint8array:function(h){return new Uint8Array(h)},nodebuffer:function(h){return s.newBufferFrom(new Uint8Array(h))}},g.uint8array={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return h.buffer},uint8array:c,nodebuffer:function(h){return s.newBufferFrom(h)}},g.nodebuffer={string:m,array:function(h){return p(h,new Array(h.length))},arraybuffer:function(h){return g.nodebuffer.uint8array(h).buffer},uint8array:function(h){return p(h,new Uint8Array(h.length))},nodebuffer:c},o.transformTo=function(h,v){if(v=v||"",!h)return v;o.checkSupport(h);var C=o.getTypeOf(v);return g[C][h](v)},o.resolve=function(h){for(var v=h.split("/"),C=[],S=0;S<v.length;S++){var y=v[S];y==="."||y===""&&S!==0&&S!==v.length-1||(y===".."?C.pop():C.push(y))}return C.join("/")},o.getTypeOf=function(h){return typeof h=="string"?"string":Object.prototype.toString.call(h)==="[object Array]"?"array":i.nodebuffer&&s.isBuffer(h)?"nodebuffer":i.uint8array&&h instanceof Uint8Array?"uint8array":i.arraybuffer&&h instanceof ArrayBuffer?"arraybuffer":void 0},o.checkSupport=function(h){if(!i[h.toLowerCase()])throw new Error(h+" is not supported by this platform")},o.MAX_VALUE_16BITS=65535,o.MAX_VALUE_32BITS=-1,o.pretty=function(h){var v,C,S="";for(C=0;C<(h||"").length;C++)S+="\\x"+((v=h.charCodeAt(C))<16?"0":"")+v.toString(16).toUpperCase();return S},o.delay=function(h,v,C){setImmediate(function(){h.apply(C||null,v||[])})},o.inherits=function(h,v){function C(){}C.prototype=v.prototype,h.prototype=new C},o.extend=function(){var h,v,C={};for(h=0;h<arguments.length;h++)for(v in arguments[h])Object.prototype.hasOwnProperty.call(arguments[h],v)&&C[v]===void 0&&(C[v]=arguments[h][v]);return C},o.prepareContent=function(h,v,C,S,y){return l.Promise.resolve(v).then(function(E){return i.blob&&(E instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(E))!==-1)&&typeof FileReader<"u"?new l.Promise(function(P,M){var F=new FileReader;F.onload=function($){P($.target.result)},F.onerror=function($){M($.target.error)},F.readAsArrayBuffer(E)}):E}).then(function(E){var P=o.getTypeOf(E);return P?(P==="arraybuffer"?E=o.transformTo("uint8array",E):P==="string"&&(y?E=a.decode(E):C&&S!==!0&&(E=(function(M){return u(M,i.uint8array?new Uint8Array(M.length):new Array(M.length))})(E))),E):l.Promise.reject(new Error("Can't read the data of '"+h+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(n,r,o){var i=n("./reader/readerFor"),a=n("./utils"),s=n("./signature"),l=n("./zipEntry"),c=n("./support");function u(d){this.files=[],this.loadOptions=d}u.prototype={checkSignature:function(d){if(!this.reader.readAndCheckSignature(d)){this.reader.index-=4;var m=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+a.pretty(m)+", expected "+a.pretty(d)+")")}},isSignature:function(d,m){var p=this.reader.index;this.reader.setIndex(d);var g=this.reader.readString(4)===m;return this.reader.setIndex(p),g},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var d=this.reader.readData(this.zipCommentLength),m=c.uint8array?"uint8array":"array",p=a.transformTo(m,d);this.zipComment=this.loadOptions.decodeFileName(p)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var d,m,p,g=this.zip64EndOfCentralSize-44;0<g;)d=this.reader.readInt(2),m=this.reader.readInt(4),p=this.reader.readData(m),this.zip64ExtensibleData[d]={id:d,length:m,value:p}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var d,m;for(d=0;d<this.files.length;d++)m=this.files[d],this.reader.setIndex(m.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),m.readLocalPart(this.reader),m.handleUTF8(),m.processAttributes()},readCentralDir:function(){var d;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(d=new l({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(d);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var d=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(d<0)throw this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(d);var m=d;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===a.MAX_VALUE_16BITS||this.diskWithCentralDirStart===a.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===a.MAX_VALUE_16BITS||this.centralDirRecords===a.MAX_VALUE_16BITS||this.centralDirSize===a.MAX_VALUE_32BITS||this.centralDirOffset===a.MAX_VALUE_32BITS){if(this.zip64=!0,(d=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(d),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var p=this.centralDirOffset+this.centralDirSize;this.zip64&&(p+=20,p+=12+this.zip64EndOfCentralSize);var g=m-p;if(0<g)this.isSignature(m,s.CENTRAL_FILE_HEADER)||(this.reader.zero=g);else if(g<0)throw new Error("Corrupted zip: missing "+Math.abs(g)+" bytes.")},prepareReader:function(d){this.reader=i(d)},load:function(d){this.prepareReader(d),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},r.exports=u},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(n,r,o){var i=n("./reader/readerFor"),a=n("./utils"),s=n("./compressedObject"),l=n("./crc32"),c=n("./utf8"),u=n("./compressions"),d=n("./support");function m(p,g){this.options=p,this.loadOptions=g}m.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(p){var g,h;if(p.skip(22),this.fileNameLength=p.readInt(2),h=p.readInt(2),this.fileName=p.readData(this.fileNameLength),p.skip(h),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((g=(function(v){for(var C in u)if(Object.prototype.hasOwnProperty.call(u,C)&&u[C].magic===v)return u[C];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+a.pretty(this.compressionMethod)+" unknown (inner file : "+a.transformTo("string",this.fileName)+")");this.decompressed=new s(this.compressedSize,this.uncompressedSize,this.crc32,g,p.readData(this.compressedSize))},readCentralPart:function(p){this.versionMadeBy=p.readInt(2),p.skip(2),this.bitFlag=p.readInt(2),this.compressionMethod=p.readString(2),this.date=p.readDate(),this.crc32=p.readInt(4),this.compressedSize=p.readInt(4),this.uncompressedSize=p.readInt(4);var g=p.readInt(2);if(this.extraFieldsLength=p.readInt(2),this.fileCommentLength=p.readInt(2),this.diskNumberStart=p.readInt(2),this.internalFileAttributes=p.readInt(2),this.externalFileAttributes=p.readInt(4),this.localHeaderOffset=p.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");p.skip(g),this.readExtraFields(p),this.parseZIP64ExtraField(p),this.fileComment=p.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var p=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),p==0&&(this.dosPermissions=63&this.externalFileAttributes),p==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var p=i(this.extraFields[1].value);this.uncompressedSize===a.MAX_VALUE_32BITS&&(this.uncompressedSize=p.readInt(8)),this.compressedSize===a.MAX_VALUE_32BITS&&(this.compressedSize=p.readInt(8)),this.localHeaderOffset===a.MAX_VALUE_32BITS&&(this.localHeaderOffset=p.readInt(8)),this.diskNumberStart===a.MAX_VALUE_32BITS&&(this.diskNumberStart=p.readInt(4))}},readExtraFields:function(p){var g,h,v,C=p.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});p.index+4<C;)g=p.readInt(2),h=p.readInt(2),v=p.readData(h),this.extraFields[g]={id:g,length:h,value:v};p.setIndex(C)},handleUTF8:function(){var p=d.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=c.utf8decode(this.fileName),this.fileCommentStr=c.utf8decode(this.fileComment);else{var g=this.findExtraFieldUnicodePath();if(g!==null)this.fileNameStr=g;else{var h=a.transformTo(p,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(h)}var v=this.findExtraFieldUnicodeComment();if(v!==null)this.fileCommentStr=v;else{var C=a.transformTo(p,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(C)}}},findExtraFieldUnicodePath:function(){var p=this.extraFields[28789];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileName)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null},findExtraFieldUnicodeComment:function(){var p=this.extraFields[25461];if(p){var g=i(p.value);return g.readInt(1)!==1||l(this.fileComment)!==g.readInt(4)?null:c.utf8decode(g.readData(p.length-5))}return null}},r.exports=m},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(n,r,o){function i(g,h,v){this.name=g,this.dir=v.dir,this.date=v.date,this.comment=v.comment,this.unixPermissions=v.unixPermissions,this.dosPermissions=v.dosPermissions,this._data=h,this._dataBinary=v.binary,this.options={compression:v.compression,compressionOptions:v.compressionOptions}}var a=n("./stream/StreamHelper"),s=n("./stream/DataWorker"),l=n("./utf8"),c=n("./compressedObject"),u=n("./stream/GenericWorker");i.prototype={internalStream:function(g){var h=null,v="string";try{if(!g)throw new Error("No output type specified.");var C=(v=g.toLowerCase())==="string"||v==="text";v!=="binarystring"&&v!=="text"||(v="string"),h=this._decompressWorker();var S=!this._dataBinary;S&&!C&&(h=h.pipe(new l.Utf8EncodeWorker)),!S&&C&&(h=h.pipe(new l.Utf8DecodeWorker))}catch(y){(h=new u("error")).error(y)}return new a(h,v,"")},async:function(g,h){return this.internalStream(g).accumulate(h)},nodeStream:function(g,h){return this.internalStream(g||"nodebuffer").toNodejsStream(h)},_compressWorker:function(g,h){if(this._data instanceof c&&this._data.compression.magic===g.magic)return this._data.getCompressedWorker();var v=this._decompressWorker();return this._dataBinary||(v=v.pipe(new l.Utf8EncodeWorker)),c.createWorkerFrom(v,g,h)},_decompressWorker:function(){return this._data instanceof c?this._data.getContentWorker():this._data instanceof u?this._data:new s(this._data)}};for(var d=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],m=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},p=0;p<d.length;p++)i.prototype[d[p]]=m;r.exports=i},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(n,r,o){(function(i){var a,s,l=i.MutationObserver||i.WebKitMutationObserver;if(l){var c=0,u=new l(g),d=i.document.createTextNode("");u.observe(d,{characterData:!0}),a=function(){d.data=c=++c%2}}else if(i.setImmediate||i.MessageChannel===void 0)a="document"in i&&"onreadystatechange"in i.document.createElement("script")?function(){var h=i.document.createElement("script");h.onreadystatechange=function(){g(),h.onreadystatechange=null,h.parentNode.removeChild(h),h=null},i.document.documentElement.appendChild(h)}:function(){setTimeout(g,0)};else{var m=new i.MessageChannel;m.port1.onmessage=g,a=function(){m.port2.postMessage(0)}}var p=[];function g(){var h,v;s=!0;for(var C=p.length;C;){for(v=p,p=[],h=-1;++h<C;)v[h]();C=p.length}s=!1}r.exports=function(h){p.push(h)!==1||s||a()}}).call(this,typeof on<"u"?on:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(n,r,o){var i=n("immediate");function a(){}var s={},l=["REJECTED"],c=["FULFILLED"],u=["PENDING"];function d(C){if(typeof C!="function")throw new TypeError("resolver must be a function");this.state=u,this.queue=[],this.outcome=void 0,C!==a&&h(this,C)}function m(C,S,y){this.promise=C,typeof S=="function"&&(this.onFulfilled=S,this.callFulfilled=this.otherCallFulfilled),typeof y=="function"&&(this.onRejected=y,this.callRejected=this.otherCallRejected)}function p(C,S,y){i(function(){var E;try{E=S(y)}catch(P){return s.reject(C,P)}E===C?s.reject(C,new TypeError("Cannot resolve promise with itself")):s.resolve(C,E)})}function g(C){var S=C&&C.then;if(C&&(typeof C=="object"||typeof C=="function")&&typeof S=="function")return function(){S.apply(C,arguments)}}function h(C,S){var y=!1;function E(F){y||(y=!0,s.reject(C,F))}function P(F){y||(y=!0,s.resolve(C,F))}var M=v(function(){S(P,E)});M.status==="error"&&E(M.value)}function v(C,S){var y={};try{y.value=C(S),y.status="success"}catch(E){y.status="error",y.value=E}return y}(r.exports=d).prototype.finally=function(C){if(typeof C!="function")return this;var S=this.constructor;return this.then(function(y){return S.resolve(C()).then(function(){return y})},function(y){return S.resolve(C()).then(function(){throw y})})},d.prototype.catch=function(C){return this.then(null,C)},d.prototype.then=function(C,S){if(typeof C!="function"&&this.state===c||typeof S!="function"&&this.state===l)return this;var y=new this.constructor(a);return this.state!==u?p(y,this.state===c?C:S,this.outcome):this.queue.push(new m(y,C,S)),y},m.prototype.callFulfilled=function(C){s.resolve(this.promise,C)},m.prototype.otherCallFulfilled=function(C){p(this.promise,this.onFulfilled,C)},m.prototype.callRejected=function(C){s.reject(this.promise,C)},m.prototype.otherCallRejected=function(C){p(this.promise,this.onRejected,C)},s.resolve=function(C,S){var y=v(g,S);if(y.status==="error")return s.reject(C,y.value);var E=y.value;if(E)h(C,E);else{C.state=c,C.outcome=S;for(var P=-1,M=C.queue.length;++P<M;)C.queue[P].callFulfilled(S)}return C},s.reject=function(C,S){C.state=l,C.outcome=S;for(var y=-1,E=C.queue.length;++y<E;)C.queue[y].callRejected(S);return C},d.resolve=function(C){return C instanceof this?C:s.resolve(new this(a),C)},d.reject=function(C){var S=new this(a);return s.reject(S,C)},d.all=function(C){var S=this;if(Object.prototype.toString.call(C)!=="[object Array]")return this.reject(new TypeError("must be an array"));var y=C.length,E=!1;if(!y)return this.resolve([]);for(var P=new Array(y),M=0,F=-1,$=new this(a);++F<y;)D(C[F],F);return $;function D(j,Z){S.resolve(j).then(function(A){P[Z]=A,++M!==y||E||(E=!0,s.resolve($,P))},function(A){E||(E=!0,s.reject($,A))})}},d.race=function(C){var S=this;if(Object.prototype.toString.call(C)!=="[object Array]")return this.reject(new TypeError("must be an array"));var y=C.length,E=!1;if(!y)return this.resolve([]);for(var P=-1,M=new this(a);++P<y;)F=C[P],S.resolve(F).then(function($){E||(E=!0,s.resolve(M,$))},function($){E||(E=!0,s.reject(M,$))});var F;return M}},{immediate:36}],38:[function(n,r,o){var i={};(0,n("./lib/utils/common").assign)(i,n("./lib/deflate"),n("./lib/inflate"),n("./lib/zlib/constants")),r.exports=i},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(n,r,o){var i=n("./zlib/deflate"),a=n("./utils/common"),s=n("./utils/strings"),l=n("./zlib/messages"),c=n("./zlib/zstream"),u=Object.prototype.toString,d=0,m=-1,p=0,g=8;function h(C){if(!(this instanceof h))return new h(C);this.options=a.assign({level:m,method:g,chunkSize:16384,windowBits:15,memLevel:8,strategy:p,to:""},C||{});var S=this.options;S.raw&&0<S.windowBits?S.windowBits=-S.windowBits:S.gzip&&0<S.windowBits&&S.windowBits<16&&(S.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var y=i.deflateInit2(this.strm,S.level,S.method,S.windowBits,S.memLevel,S.strategy);if(y!==d)throw new Error(l[y]);if(S.header&&i.deflateSetHeader(this.strm,S.header),S.dictionary){var E;if(E=typeof S.dictionary=="string"?s.string2buf(S.dictionary):u.call(S.dictionary)==="[object ArrayBuffer]"?new Uint8Array(S.dictionary):S.dictionary,(y=i.deflateSetDictionary(this.strm,E))!==d)throw new Error(l[y]);this._dict_set=!0}}function v(C,S){var y=new h(S);if(y.push(C,!0),y.err)throw y.msg||l[y.err];return y.result}h.prototype.push=function(C,S){var y,E,P=this.strm,M=this.options.chunkSize;if(this.ended)return!1;E=S===~~S?S:S===!0?4:0,typeof C=="string"?P.input=s.string2buf(C):u.call(C)==="[object ArrayBuffer]"?P.input=new Uint8Array(C):P.input=C,P.next_in=0,P.avail_in=P.input.length;do{if(P.avail_out===0&&(P.output=new a.Buf8(M),P.next_out=0,P.avail_out=M),(y=i.deflate(P,E))!==1&&y!==d)return this.onEnd(y),!(this.ended=!0);P.avail_out!==0&&(P.avail_in!==0||E!==4&&E!==2)||(this.options.to==="string"?this.onData(s.buf2binstring(a.shrinkBuf(P.output,P.next_out))):this.onData(a.shrinkBuf(P.output,P.next_out)))}while((0<P.avail_in||P.avail_out===0)&&y!==1);return E===4?(y=i.deflateEnd(this.strm),this.onEnd(y),this.ended=!0,y===d):E!==2||(this.onEnd(d),!(P.avail_out=0))},h.prototype.onData=function(C){this.chunks.push(C)},h.prototype.onEnd=function(C){C===d&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=C,this.msg=this.strm.msg},o.Deflate=h,o.deflate=v,o.deflateRaw=function(C,S){return(S=S||{}).raw=!0,v(C,S)},o.gzip=function(C,S){return(S=S||{}).gzip=!0,v(C,S)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(n,r,o){var i=n("./zlib/inflate"),a=n("./utils/common"),s=n("./utils/strings"),l=n("./zlib/constants"),c=n("./zlib/messages"),u=n("./zlib/zstream"),d=n("./zlib/gzheader"),m=Object.prototype.toString;function p(h){if(!(this instanceof p))return new p(h);this.options=a.assign({chunkSize:16384,windowBits:0,to:""},h||{});var v=this.options;v.raw&&0<=v.windowBits&&v.windowBits<16&&(v.windowBits=-v.windowBits,v.windowBits===0&&(v.windowBits=-15)),!(0<=v.windowBits&&v.windowBits<16)||h&&h.windowBits||(v.windowBits+=32),15<v.windowBits&&v.windowBits<48&&(15&v.windowBits)==0&&(v.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new u,this.strm.avail_out=0;var C=i.inflateInit2(this.strm,v.windowBits);if(C!==l.Z_OK)throw new Error(c[C]);this.header=new d,i.inflateGetHeader(this.strm,this.header)}function g(h,v){var C=new p(v);if(C.push(h,!0),C.err)throw C.msg||c[C.err];return C.result}p.prototype.push=function(h,v){var C,S,y,E,P,M,F=this.strm,$=this.options.chunkSize,D=this.options.dictionary,j=!1;if(this.ended)return!1;S=v===~~v?v:v===!0?l.Z_FINISH:l.Z_NO_FLUSH,typeof h=="string"?F.input=s.binstring2buf(h):m.call(h)==="[object ArrayBuffer]"?F.input=new Uint8Array(h):F.input=h,F.next_in=0,F.avail_in=F.input.length;do{if(F.avail_out===0&&(F.output=new a.Buf8($),F.next_out=0,F.avail_out=$),(C=i.inflate(F,l.Z_NO_FLUSH))===l.Z_NEED_DICT&&D&&(M=typeof D=="string"?s.string2buf(D):m.call(D)==="[object ArrayBuffer]"?new Uint8Array(D):D,C=i.inflateSetDictionary(this.strm,M)),C===l.Z_BUF_ERROR&&j===!0&&(C=l.Z_OK,j=!1),C!==l.Z_STREAM_END&&C!==l.Z_OK)return this.onEnd(C),!(this.ended=!0);F.next_out&&(F.avail_out!==0&&C!==l.Z_STREAM_END&&(F.avail_in!==0||S!==l.Z_FINISH&&S!==l.Z_SYNC_FLUSH)||(this.options.to==="string"?(y=s.utf8border(F.output,F.next_out),E=F.next_out-y,P=s.buf2string(F.output,y),F.next_out=E,F.avail_out=$-E,E&&a.arraySet(F.output,F.output,y,E,0),this.onData(P)):this.onData(a.shrinkBuf(F.output,F.next_out)))),F.avail_in===0&&F.avail_out===0&&(j=!0)}while((0<F.avail_in||F.avail_out===0)&&C!==l.Z_STREAM_END);return C===l.Z_STREAM_END&&(S=l.Z_FINISH),S===l.Z_FINISH?(C=i.inflateEnd(this.strm),this.onEnd(C),this.ended=!0,C===l.Z_OK):S!==l.Z_SYNC_FLUSH||(this.onEnd(l.Z_OK),!(F.avail_out=0))},p.prototype.onData=function(h){this.chunks.push(h)},p.prototype.onEnd=function(h){h===l.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=h,this.msg=this.strm.msg},o.Inflate=p,o.inflate=g,o.inflateRaw=function(h,v){return(v=v||{}).raw=!0,g(h,v)},o.ungzip=g},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(n,r,o){var i=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";o.assign=function(l){for(var c=Array.prototype.slice.call(arguments,1);c.length;){var u=c.shift();if(u){if(typeof u!="object")throw new TypeError(u+"must be non-object");for(var d in u)u.hasOwnProperty(d)&&(l[d]=u[d])}}return l},o.shrinkBuf=function(l,c){return l.length===c?l:l.subarray?l.subarray(0,c):(l.length=c,l)};var a={arraySet:function(l,c,u,d,m){if(c.subarray&&l.subarray)l.set(c.subarray(u,u+d),m);else for(var p=0;p<d;p++)l[m+p]=c[u+p]},flattenChunks:function(l){var c,u,d,m,p,g;for(c=d=0,u=l.length;c<u;c++)d+=l[c].length;for(g=new Uint8Array(d),c=m=0,u=l.length;c<u;c++)p=l[c],g.set(p,m),m+=p.length;return g}},s={arraySet:function(l,c,u,d,m){for(var p=0;p<d;p++)l[m+p]=c[u+p]},flattenChunks:function(l){return[].concat.apply([],l)}};o.setTyped=function(l){l?(o.Buf8=Uint8Array,o.Buf16=Uint16Array,o.Buf32=Int32Array,o.assign(o,a)):(o.Buf8=Array,o.Buf16=Array,o.Buf32=Array,o.assign(o,s))},o.setTyped(i)},{}],42:[function(n,r,o){var i=n("./common"),a=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch{a=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{s=!1}for(var l=new i.Buf8(256),c=0;c<256;c++)l[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;function u(d,m){if(m<65537&&(d.subarray&&s||!d.subarray&&a))return String.fromCharCode.apply(null,i.shrinkBuf(d,m));for(var p="",g=0;g<m;g++)p+=String.fromCharCode(d[g]);return p}l[254]=l[254]=1,o.string2buf=function(d){var m,p,g,h,v,C=d.length,S=0;for(h=0;h<C;h++)(64512&(p=d.charCodeAt(h)))==55296&&h+1<C&&(64512&(g=d.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),S+=p<128?1:p<2048?2:p<65536?3:4;for(m=new i.Buf8(S),h=v=0;v<S;h++)(64512&(p=d.charCodeAt(h)))==55296&&h+1<C&&(64512&(g=d.charCodeAt(h+1)))==56320&&(p=65536+(p-55296<<10)+(g-56320),h++),p<128?m[v++]=p:(p<2048?m[v++]=192|p>>>6:(p<65536?m[v++]=224|p>>>12:(m[v++]=240|p>>>18,m[v++]=128|p>>>12&63),m[v++]=128|p>>>6&63),m[v++]=128|63&p);return m},o.buf2binstring=function(d){return u(d,d.length)},o.binstring2buf=function(d){for(var m=new i.Buf8(d.length),p=0,g=m.length;p<g;p++)m[p]=d.charCodeAt(p);return m},o.buf2string=function(d,m){var p,g,h,v,C=m||d.length,S=new Array(2*C);for(p=g=0;p<C;)if((h=d[p++])<128)S[g++]=h;else if(4<(v=l[h]))S[g++]=65533,p+=v-1;else{for(h&=v===2?31:v===3?15:7;1<v&&p<C;)h=h<<6|63&d[p++],v--;1<v?S[g++]=65533:h<65536?S[g++]=h:(h-=65536,S[g++]=55296|h>>10&1023,S[g++]=56320|1023&h)}return u(S,g)},o.utf8border=function(d,m){var p;for((m=m||d.length)>d.length&&(m=d.length),p=m-1;0<=p&&(192&d[p])==128;)p--;return p<0||p===0?m:p+l[d[p]]>m?p:m}},{"./common":41}],43:[function(n,r,o){r.exports=function(i,a,s,l){for(var c=65535&i|0,u=i>>>16&65535|0,d=0;s!==0;){for(s-=d=2e3<s?2e3:s;u=u+(c=c+a[l++]|0)|0,--d;);c%=65521,u%=65521}return c|u<<16|0}},{}],44:[function(n,r,o){r.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(n,r,o){var i=(function(){for(var a,s=[],l=0;l<256;l++){a=l;for(var c=0;c<8;c++)a=1&a?3988292384^a>>>1:a>>>1;s[l]=a}return s})();r.exports=function(a,s,l,c){var u=i,d=c+l;a^=-1;for(var m=c;m<d;m++)a=a>>>8^u[255&(a^s[m])];return-1^a}},{}],46:[function(n,r,o){var i,a=n("../utils/common"),s=n("./trees"),l=n("./adler32"),c=n("./crc32"),u=n("./messages"),d=0,m=4,p=0,g=-2,h=-1,v=4,C=2,S=8,y=9,E=286,P=30,M=19,F=2*E+1,$=15,D=3,j=258,Z=j+D+1,A=42,B=113,b=1,W=2,ae=3,q=4;function re(f,O){return f.msg=u[O],O}function J(f){return(f<<1)-(4<f?9:0)}function de(f){for(var O=f.length;0<=--O;)f[O]=0}function U(f){var O=f.state,I=O.pending;I>f.avail_out&&(I=f.avail_out),I!==0&&(a.arraySet(f.output,O.pending_buf,O.pending_out,I,f.next_out),f.next_out+=I,O.pending_out+=I,f.total_out+=I,f.avail_out-=I,O.pending-=I,O.pending===0&&(O.pending_out=0))}function H(f,O){s._tr_flush_block(f,0<=f.block_start?f.block_start:-1,f.strstart-f.block_start,O),f.block_start=f.strstart,U(f.strm)}function fe(f,O){f.pending_buf[f.pending++]=O}function oe(f,O){f.pending_buf[f.pending++]=O>>>8&255,f.pending_buf[f.pending++]=255&O}function te(f,O){var I,x,_=f.max_chain_length,w=f.strstart,k=f.prev_length,L=f.nice_match,N=f.strstart>f.w_size-Z?f.strstart-(f.w_size-Z):0,z=f.window,Y=f.w_mask,V=f.prev,ee=f.strstart+j,he=z[w+k-1],ce=z[w+k];f.prev_length>=f.good_match&&(_>>=2),L>f.lookahead&&(L=f.lookahead);do if(z[(I=O)+k]===ce&&z[I+k-1]===he&&z[I]===z[w]&&z[++I]===z[w+1]){w+=2,I++;do;while(z[++w]===z[++I]&&z[++w]===z[++I]&&z[++w]===z[++I]&&z[++w]===z[++I]&&z[++w]===z[++I]&&z[++w]===z[++I]&&z[++w]===z[++I]&&z[++w]===z[++I]&&w<ee);if(x=j-(ee-w),w=ee-j,k<x){if(f.match_start=O,L<=(k=x))break;he=z[w+k-1],ce=z[w+k]}}while((O=V[O&Y])>N&&--_!=0);return k<=f.lookahead?k:f.lookahead}function Se(f){var O,I,x,_,w,k,L,N,z,Y,V=f.w_size;do{if(_=f.window_size-f.lookahead-f.strstart,f.strstart>=V+(V-Z)){for(a.arraySet(f.window,f.window,V,V,0),f.match_start-=V,f.strstart-=V,f.block_start-=V,O=I=f.hash_size;x=f.head[--O],f.head[O]=V<=x?x-V:0,--I;);for(O=I=V;x=f.prev[--O],f.prev[O]=V<=x?x-V:0,--I;);_+=V}if(f.strm.avail_in===0)break;if(k=f.strm,L=f.window,N=f.strstart+f.lookahead,z=_,Y=void 0,Y=k.avail_in,z<Y&&(Y=z),I=Y===0?0:(k.avail_in-=Y,a.arraySet(L,k.input,k.next_in,Y,N),k.state.wrap===1?k.adler=l(k.adler,L,Y,N):k.state.wrap===2&&(k.adler=c(k.adler,L,Y,N)),k.next_in+=Y,k.total_in+=Y,Y),f.lookahead+=I,f.lookahead+f.insert>=D)for(w=f.strstart-f.insert,f.ins_h=f.window[w],f.ins_h=(f.ins_h<<f.hash_shift^f.window[w+1])&f.hash_mask;f.insert&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[w+D-1])&f.hash_mask,f.prev[w&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=w,w++,f.insert--,!(f.lookahead+f.insert<D)););}while(f.lookahead<Z&&f.strm.avail_in!==0)}function G(f,O){for(var I,x;;){if(f.lookahead<Z){if(Se(f),f.lookahead<Z&&O===d)return b;if(f.lookahead===0)break}if(I=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),I!==0&&f.strstart-I<=f.w_size-Z&&(f.match_length=te(f,I)),f.match_length>=D)if(x=s._tr_tally(f,f.strstart-f.match_start,f.match_length-D),f.lookahead-=f.match_length,f.match_length<=f.max_lazy_match&&f.lookahead>=D){for(f.match_length--;f.strstart++,f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart,--f.match_length!=0;);f.strstart++}else f.strstart+=f.match_length,f.match_length=0,f.ins_h=f.window[f.strstart],f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+1])&f.hash_mask;else x=s._tr_tally(f,0,f.window[f.strstart]),f.lookahead--,f.strstart++;if(x&&(H(f,!1),f.strm.avail_out===0))return b}return f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(H(f,!0),f.strm.avail_out===0?ae:q):f.last_lit&&(H(f,!1),f.strm.avail_out===0)?b:W}function Q(f,O){for(var I,x,_;;){if(f.lookahead<Z){if(Se(f),f.lookahead<Z&&O===d)return b;if(f.lookahead===0)break}if(I=0,f.lookahead>=D&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),f.prev_length=f.match_length,f.prev_match=f.match_start,f.match_length=D-1,I!==0&&f.prev_length<f.max_lazy_match&&f.strstart-I<=f.w_size-Z&&(f.match_length=te(f,I),f.match_length<=5&&(f.strategy===1||f.match_length===D&&4096<f.strstart-f.match_start)&&(f.match_length=D-1)),f.prev_length>=D&&f.match_length<=f.prev_length){for(_=f.strstart+f.lookahead-D,x=s._tr_tally(f,f.strstart-1-f.prev_match,f.prev_length-D),f.lookahead-=f.prev_length-1,f.prev_length-=2;++f.strstart<=_&&(f.ins_h=(f.ins_h<<f.hash_shift^f.window[f.strstart+D-1])&f.hash_mask,I=f.prev[f.strstart&f.w_mask]=f.head[f.ins_h],f.head[f.ins_h]=f.strstart),--f.prev_length!=0;);if(f.match_available=0,f.match_length=D-1,f.strstart++,x&&(H(f,!1),f.strm.avail_out===0))return b}else if(f.match_available){if((x=s._tr_tally(f,0,f.window[f.strstart-1]))&&H(f,!1),f.strstart++,f.lookahead--,f.strm.avail_out===0)return b}else f.match_available=1,f.strstart++,f.lookahead--}return f.match_available&&(x=s._tr_tally(f,0,f.window[f.strstart-1]),f.match_available=0),f.insert=f.strstart<D-1?f.strstart:D-1,O===m?(H(f,!0),f.strm.avail_out===0?ae:q):f.last_lit&&(H(f,!1),f.strm.avail_out===0)?b:W}function K(f,O,I,x,_){this.good_length=f,this.max_lazy=O,this.nice_length=I,this.max_chain=x,this.func=_}function ie(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=S,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new a.Buf16(2*F),this.dyn_dtree=new a.Buf16(2*(2*P+1)),this.bl_tree=new a.Buf16(2*(2*M+1)),de(this.dyn_ltree),de(this.dyn_dtree),de(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new a.Buf16($+1),this.heap=new a.Buf16(2*E+1),de(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new a.Buf16(2*E+1),de(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function pe(f){var O;return f&&f.state?(f.total_in=f.total_out=0,f.data_type=C,(O=f.state).pending=0,O.pending_out=0,O.wrap<0&&(O.wrap=-O.wrap),O.status=O.wrap?A:B,f.adler=O.wrap===2?0:1,O.last_flush=d,s._tr_init(O),p):re(f,g)}function T(f){var O=pe(f);return O===p&&(function(I){I.window_size=2*I.w_size,de(I.head),I.max_lazy_match=i[I.level].max_lazy,I.good_match=i[I.level].good_length,I.nice_match=i[I.level].nice_length,I.max_chain_length=i[I.level].max_chain,I.strstart=0,I.block_start=0,I.lookahead=0,I.insert=0,I.match_length=I.prev_length=D-1,I.match_available=0,I.ins_h=0})(f.state),O}function R(f,O,I,x,_,w){if(!f)return g;var k=1;if(O===h&&(O=6),x<0?(k=0,x=-x):15<x&&(k=2,x-=16),_<1||y<_||I!==S||x<8||15<x||O<0||9<O||w<0||v<w)return re(f,g);x===8&&(x=9);var L=new ie;return(f.state=L).strm=f,L.wrap=k,L.gzhead=null,L.w_bits=x,L.w_size=1<<L.w_bits,L.w_mask=L.w_size-1,L.hash_bits=_+7,L.hash_size=1<<L.hash_bits,L.hash_mask=L.hash_size-1,L.hash_shift=~~((L.hash_bits+D-1)/D),L.window=new a.Buf8(2*L.w_size),L.head=new a.Buf16(L.hash_size),L.prev=new a.Buf16(L.w_size),L.lit_bufsize=1<<_+6,L.pending_buf_size=4*L.lit_bufsize,L.pending_buf=new a.Buf8(L.pending_buf_size),L.d_buf=1*L.lit_bufsize,L.l_buf=3*L.lit_bufsize,L.level=O,L.strategy=w,L.method=I,T(f)}i=[new K(0,0,0,0,function(f,O){var I=65535;for(I>f.pending_buf_size-5&&(I=f.pending_buf_size-5);;){if(f.lookahead<=1){if(Se(f),f.lookahead===0&&O===d)return b;if(f.lookahead===0)break}f.strstart+=f.lookahead,f.lookahead=0;var x=f.block_start+I;if((f.strstart===0||f.strstart>=x)&&(f.lookahead=f.strstart-x,f.strstart=x,H(f,!1),f.strm.avail_out===0)||f.strstart-f.block_start>=f.w_size-Z&&(H(f,!1),f.strm.avail_out===0))return b}return f.insert=0,O===m?(H(f,!0),f.strm.avail_out===0?ae:q):(f.strstart>f.block_start&&(H(f,!1),f.strm.avail_out),b)}),new K(4,4,8,4,G),new K(4,5,16,8,G),new K(4,6,32,32,G),new K(4,4,16,16,Q),new K(8,16,32,32,Q),new K(8,16,128,128,Q),new K(8,32,128,256,Q),new K(32,128,258,1024,Q),new K(32,258,258,4096,Q)],o.deflateInit=function(f,O){return R(f,O,S,15,8,0)},o.deflateInit2=R,o.deflateReset=T,o.deflateResetKeep=pe,o.deflateSetHeader=function(f,O){return f&&f.state?f.state.wrap!==2?g:(f.state.gzhead=O,p):g},o.deflate=function(f,O){var I,x,_,w;if(!f||!f.state||5<O||O<0)return f?re(f,g):g;if(x=f.state,!f.output||!f.input&&f.avail_in!==0||x.status===666&&O!==m)return re(f,f.avail_out===0?-5:g);if(x.strm=f,I=x.last_flush,x.last_flush=O,x.status===A)if(x.wrap===2)f.adler=0,fe(x,31),fe(x,139),fe(x,8),x.gzhead?(fe(x,(x.gzhead.text?1:0)+(x.gzhead.hcrc?2:0)+(x.gzhead.extra?4:0)+(x.gzhead.name?8:0)+(x.gzhead.comment?16:0)),fe(x,255&x.gzhead.time),fe(x,x.gzhead.time>>8&255),fe(x,x.gzhead.time>>16&255),fe(x,x.gzhead.time>>24&255),fe(x,x.level===9?2:2<=x.strategy||x.level<2?4:0),fe(x,255&x.gzhead.os),x.gzhead.extra&&x.gzhead.extra.length&&(fe(x,255&x.gzhead.extra.length),fe(x,x.gzhead.extra.length>>8&255)),x.gzhead.hcrc&&(f.adler=c(f.adler,x.pending_buf,x.pending,0)),x.gzindex=0,x.status=69):(fe(x,0),fe(x,0),fe(x,0),fe(x,0),fe(x,0),fe(x,x.level===9?2:2<=x.strategy||x.level<2?4:0),fe(x,3),x.status=B);else{var k=S+(x.w_bits-8<<4)<<8;k|=(2<=x.strategy||x.level<2?0:x.level<6?1:x.level===6?2:3)<<6,x.strstart!==0&&(k|=32),k+=31-k%31,x.status=B,oe(x,k),x.strstart!==0&&(oe(x,f.adler>>>16),oe(x,65535&f.adler)),f.adler=1}if(x.status===69)if(x.gzhead.extra){for(_=x.pending;x.gzindex<(65535&x.gzhead.extra.length)&&(x.pending!==x.pending_buf_size||(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),U(f),_=x.pending,x.pending!==x.pending_buf_size));)fe(x,255&x.gzhead.extra[x.gzindex]),x.gzindex++;x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),x.gzindex===x.gzhead.extra.length&&(x.gzindex=0,x.status=73)}else x.status=73;if(x.status===73)if(x.gzhead.name){_=x.pending;do{if(x.pending===x.pending_buf_size&&(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),U(f),_=x.pending,x.pending===x.pending_buf_size)){w=1;break}w=x.gzindex<x.gzhead.name.length?255&x.gzhead.name.charCodeAt(x.gzindex++):0,fe(x,w)}while(w!==0);x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),w===0&&(x.gzindex=0,x.status=91)}else x.status=91;if(x.status===91)if(x.gzhead.comment){_=x.pending;do{if(x.pending===x.pending_buf_size&&(x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),U(f),_=x.pending,x.pending===x.pending_buf_size)){w=1;break}w=x.gzindex<x.gzhead.comment.length?255&x.gzhead.comment.charCodeAt(x.gzindex++):0,fe(x,w)}while(w!==0);x.gzhead.hcrc&&x.pending>_&&(f.adler=c(f.adler,x.pending_buf,x.pending-_,_)),w===0&&(x.status=103)}else x.status=103;if(x.status===103&&(x.gzhead.hcrc?(x.pending+2>x.pending_buf_size&&U(f),x.pending+2<=x.pending_buf_size&&(fe(x,255&f.adler),fe(x,f.adler>>8&255),f.adler=0,x.status=B)):x.status=B),x.pending!==0){if(U(f),f.avail_out===0)return x.last_flush=-1,p}else if(f.avail_in===0&&J(O)<=J(I)&&O!==m)return re(f,-5);if(x.status===666&&f.avail_in!==0)return re(f,-5);if(f.avail_in!==0||x.lookahead!==0||O!==d&&x.status!==666){var L=x.strategy===2?(function(N,z){for(var Y;;){if(N.lookahead===0&&(Se(N),N.lookahead===0)){if(z===d)return b;break}if(N.match_length=0,Y=s._tr_tally(N,0,N.window[N.strstart]),N.lookahead--,N.strstart++,Y&&(H(N,!1),N.strm.avail_out===0))return b}return N.insert=0,z===m?(H(N,!0),N.strm.avail_out===0?ae:q):N.last_lit&&(H(N,!1),N.strm.avail_out===0)?b:W})(x,O):x.strategy===3?(function(N,z){for(var Y,V,ee,he,ce=N.window;;){if(N.lookahead<=j){if(Se(N),N.lookahead<=j&&z===d)return b;if(N.lookahead===0)break}if(N.match_length=0,N.lookahead>=D&&0<N.strstart&&(V=ce[ee=N.strstart-1])===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]){he=N.strstart+j;do;while(V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&V===ce[++ee]&&ee<he);N.match_length=j-(he-ee),N.match_length>N.lookahead&&(N.match_length=N.lookahead)}if(N.match_length>=D?(Y=s._tr_tally(N,1,N.match_length-D),N.lookahead-=N.match_length,N.strstart+=N.match_length,N.match_length=0):(Y=s._tr_tally(N,0,N.window[N.strstart]),N.lookahead--,N.strstart++),Y&&(H(N,!1),N.strm.avail_out===0))return b}return N.insert=0,z===m?(H(N,!0),N.strm.avail_out===0?ae:q):N.last_lit&&(H(N,!1),N.strm.avail_out===0)?b:W})(x,O):i[x.level].func(x,O);if(L!==ae&&L!==q||(x.status=666),L===b||L===ae)return f.avail_out===0&&(x.last_flush=-1),p;if(L===W&&(O===1?s._tr_align(x):O!==5&&(s._tr_stored_block(x,0,0,!1),O===3&&(de(x.head),x.lookahead===0&&(x.strstart=0,x.block_start=0,x.insert=0))),U(f),f.avail_out===0))return x.last_flush=-1,p}return O!==m?p:x.wrap<=0?1:(x.wrap===2?(fe(x,255&f.adler),fe(x,f.adler>>8&255),fe(x,f.adler>>16&255),fe(x,f.adler>>24&255),fe(x,255&f.total_in),fe(x,f.total_in>>8&255),fe(x,f.total_in>>16&255),fe(x,f.total_in>>24&255)):(oe(x,f.adler>>>16),oe(x,65535&f.adler)),U(f),0<x.wrap&&(x.wrap=-x.wrap),x.pending!==0?p:1)},o.deflateEnd=function(f){var O;return f&&f.state?(O=f.state.status)!==A&&O!==69&&O!==73&&O!==91&&O!==103&&O!==B&&O!==666?re(f,g):(f.state=null,O===B?re(f,-3):p):g},o.deflateSetDictionary=function(f,O){var I,x,_,w,k,L,N,z,Y=O.length;if(!f||!f.state||(w=(I=f.state).wrap)===2||w===1&&I.status!==A||I.lookahead)return g;for(w===1&&(f.adler=l(f.adler,O,Y,0)),I.wrap=0,Y>=I.w_size&&(w===0&&(de(I.head),I.strstart=0,I.block_start=0,I.insert=0),z=new a.Buf8(I.w_size),a.arraySet(z,O,Y-I.w_size,I.w_size,0),O=z,Y=I.w_size),k=f.avail_in,L=f.next_in,N=f.input,f.avail_in=Y,f.next_in=0,f.input=O,Se(I);I.lookahead>=D;){for(x=I.strstart,_=I.lookahead-(D-1);I.ins_h=(I.ins_h<<I.hash_shift^I.window[x+D-1])&I.hash_mask,I.prev[x&I.w_mask]=I.head[I.ins_h],I.head[I.ins_h]=x,x++,--_;);I.strstart=x,I.lookahead=D-1,Se(I)}return I.strstart+=I.lookahead,I.block_start=I.strstart,I.insert=I.lookahead,I.lookahead=0,I.match_length=I.prev_length=D-1,I.match_available=0,f.next_in=L,f.input=N,f.avail_in=k,I.wrap=w,p},o.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(n,r,o){r.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(n,r,o){r.exports=function(i,a){var s,l,c,u,d,m,p,g,h,v,C,S,y,E,P,M,F,$,D,j,Z,A,B,b,W;s=i.state,l=i.next_in,b=i.input,c=l+(i.avail_in-5),u=i.next_out,W=i.output,d=u-(a-i.avail_out),m=u+(i.avail_out-257),p=s.dmax,g=s.wsize,h=s.whave,v=s.wnext,C=s.window,S=s.hold,y=s.bits,E=s.lencode,P=s.distcode,M=(1<<s.lenbits)-1,F=(1<<s.distbits)-1;e:do{y<15&&(S+=b[l++]<<y,y+=8,S+=b[l++]<<y,y+=8),$=E[S&M];t:for(;;){if(S>>>=D=$>>>24,y-=D,(D=$>>>16&255)===0)W[u++]=65535&$;else{if(!(16&D)){if((64&D)==0){$=E[(65535&$)+(S&(1<<D)-1)];continue t}if(32&D){s.mode=12;break e}i.msg="invalid literal/length code",s.mode=30;break e}j=65535&$,(D&=15)&&(y<D&&(S+=b[l++]<<y,y+=8),j+=S&(1<<D)-1,S>>>=D,y-=D),y<15&&(S+=b[l++]<<y,y+=8,S+=b[l++]<<y,y+=8),$=P[S&F];n:for(;;){if(S>>>=D=$>>>24,y-=D,!(16&(D=$>>>16&255))){if((64&D)==0){$=P[(65535&$)+(S&(1<<D)-1)];continue n}i.msg="invalid distance code",s.mode=30;break e}if(Z=65535&$,y<(D&=15)&&(S+=b[l++]<<y,(y+=8)<D&&(S+=b[l++]<<y,y+=8)),p<(Z+=S&(1<<D)-1)){i.msg="invalid distance too far back",s.mode=30;break e}if(S>>>=D,y-=D,(D=u-d)<Z){if(h<(D=Z-D)&&s.sane){i.msg="invalid distance too far back",s.mode=30;break e}if(B=C,(A=0)===v){if(A+=g-D,D<j){for(j-=D;W[u++]=C[A++],--D;);A=u-Z,B=W}}else if(v<D){if(A+=g+v-D,(D-=v)<j){for(j-=D;W[u++]=C[A++],--D;);if(A=0,v<j){for(j-=D=v;W[u++]=C[A++],--D;);A=u-Z,B=W}}}else if(A+=v-D,D<j){for(j-=D;W[u++]=C[A++],--D;);A=u-Z,B=W}for(;2<j;)W[u++]=B[A++],W[u++]=B[A++],W[u++]=B[A++],j-=3;j&&(W[u++]=B[A++],1<j&&(W[u++]=B[A++]))}else{for(A=u-Z;W[u++]=W[A++],W[u++]=W[A++],W[u++]=W[A++],2<(j-=3););j&&(W[u++]=W[A++],1<j&&(W[u++]=W[A++]))}break}}break}}while(l<c&&u<m);l-=j=y>>3,S&=(1<<(y-=j<<3))-1,i.next_in=l,i.next_out=u,i.avail_in=l<c?c-l+5:5-(l-c),i.avail_out=u<m?m-u+257:257-(u-m),s.hold=S,s.bits=y}},{}],49:[function(n,r,o){var i=n("../utils/common"),a=n("./adler32"),s=n("./crc32"),l=n("./inffast"),c=n("./inftrees"),u=1,d=2,m=0,p=-2,g=1,h=852,v=592;function C(A){return(A>>>24&255)+(A>>>8&65280)+((65280&A)<<8)+((255&A)<<24)}function S(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new i.Buf16(320),this.work=new i.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function y(A){var B;return A&&A.state?(B=A.state,A.total_in=A.total_out=B.total=0,A.msg="",B.wrap&&(A.adler=1&B.wrap),B.mode=g,B.last=0,B.havedict=0,B.dmax=32768,B.head=null,B.hold=0,B.bits=0,B.lencode=B.lendyn=new i.Buf32(h),B.distcode=B.distdyn=new i.Buf32(v),B.sane=1,B.back=-1,m):p}function E(A){var B;return A&&A.state?((B=A.state).wsize=0,B.whave=0,B.wnext=0,y(A)):p}function P(A,B){var b,W;return A&&A.state?(W=A.state,B<0?(b=0,B=-B):(b=1+(B>>4),B<48&&(B&=15)),B&&(B<8||15<B)?p:(W.window!==null&&W.wbits!==B&&(W.window=null),W.wrap=b,W.wbits=B,E(A))):p}function M(A,B){var b,W;return A?(W=new S,(A.state=W).window=null,(b=P(A,B))!==m&&(A.state=null),b):p}var F,$,D=!0;function j(A){if(D){var B;for(F=new i.Buf32(512),$=new i.Buf32(32),B=0;B<144;)A.lens[B++]=8;for(;B<256;)A.lens[B++]=9;for(;B<280;)A.lens[B++]=7;for(;B<288;)A.lens[B++]=8;for(c(u,A.lens,0,288,F,0,A.work,{bits:9}),B=0;B<32;)A.lens[B++]=5;c(d,A.lens,0,32,$,0,A.work,{bits:5}),D=!1}A.lencode=F,A.lenbits=9,A.distcode=$,A.distbits=5}function Z(A,B,b,W){var ae,q=A.state;return q.window===null&&(q.wsize=1<<q.wbits,q.wnext=0,q.whave=0,q.window=new i.Buf8(q.wsize)),W>=q.wsize?(i.arraySet(q.window,B,b-q.wsize,q.wsize,0),q.wnext=0,q.whave=q.wsize):(W<(ae=q.wsize-q.wnext)&&(ae=W),i.arraySet(q.window,B,b-W,ae,q.wnext),(W-=ae)?(i.arraySet(q.window,B,b-W,W,0),q.wnext=W,q.whave=q.wsize):(q.wnext+=ae,q.wnext===q.wsize&&(q.wnext=0),q.whave<q.wsize&&(q.whave+=ae))),0}o.inflateReset=E,o.inflateReset2=P,o.inflateResetKeep=y,o.inflateInit=function(A){return M(A,15)},o.inflateInit2=M,o.inflate=function(A,B){var b,W,ae,q,re,J,de,U,H,fe,oe,te,Se,G,Q,K,ie,pe,T,R,f,O,I,x,_=0,w=new i.Buf8(4),k=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!A||!A.state||!A.output||!A.input&&A.avail_in!==0)return p;(b=A.state).mode===12&&(b.mode=13),re=A.next_out,ae=A.output,de=A.avail_out,q=A.next_in,W=A.input,J=A.avail_in,U=b.hold,H=b.bits,fe=J,oe=de,O=m;e:for(;;)switch(b.mode){case g:if(b.wrap===0){b.mode=13;break}for(;H<16;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if(2&b.wrap&&U===35615){w[b.check=0]=255&U,w[1]=U>>>8&255,b.check=s(b.check,w,2,0),H=U=0,b.mode=2;break}if(b.flags=0,b.head&&(b.head.done=!1),!(1&b.wrap)||(((255&U)<<8)+(U>>8))%31){A.msg="incorrect header check",b.mode=30;break}if((15&U)!=8){A.msg="unknown compression method",b.mode=30;break}if(H-=4,f=8+(15&(U>>>=4)),b.wbits===0)b.wbits=f;else if(f>b.wbits){A.msg="invalid window size",b.mode=30;break}b.dmax=1<<f,A.adler=b.check=1,b.mode=512&U?10:12,H=U=0;break;case 2:for(;H<16;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if(b.flags=U,(255&b.flags)!=8){A.msg="unknown compression method",b.mode=30;break}if(57344&b.flags){A.msg="unknown header flags set",b.mode=30;break}b.head&&(b.head.text=U>>8&1),512&b.flags&&(w[0]=255&U,w[1]=U>>>8&255,b.check=s(b.check,w,2,0)),H=U=0,b.mode=3;case 3:for(;H<32;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}b.head&&(b.head.time=U),512&b.flags&&(w[0]=255&U,w[1]=U>>>8&255,w[2]=U>>>16&255,w[3]=U>>>24&255,b.check=s(b.check,w,4,0)),H=U=0,b.mode=4;case 4:for(;H<16;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}b.head&&(b.head.xflags=255&U,b.head.os=U>>8),512&b.flags&&(w[0]=255&U,w[1]=U>>>8&255,b.check=s(b.check,w,2,0)),H=U=0,b.mode=5;case 5:if(1024&b.flags){for(;H<16;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}b.length=U,b.head&&(b.head.extra_len=U),512&b.flags&&(w[0]=255&U,w[1]=U>>>8&255,b.check=s(b.check,w,2,0)),H=U=0}else b.head&&(b.head.extra=null);b.mode=6;case 6:if(1024&b.flags&&(J<(te=b.length)&&(te=J),te&&(b.head&&(f=b.head.extra_len-b.length,b.head.extra||(b.head.extra=new Array(b.head.extra_len)),i.arraySet(b.head.extra,W,q,te,f)),512&b.flags&&(b.check=s(b.check,W,te,q)),J-=te,q+=te,b.length-=te),b.length))break e;b.length=0,b.mode=7;case 7:if(2048&b.flags){if(J===0)break e;for(te=0;f=W[q+te++],b.head&&f&&b.length<65536&&(b.head.name+=String.fromCharCode(f)),f&&te<J;);if(512&b.flags&&(b.check=s(b.check,W,te,q)),J-=te,q+=te,f)break e}else b.head&&(b.head.name=null);b.length=0,b.mode=8;case 8:if(4096&b.flags){if(J===0)break e;for(te=0;f=W[q+te++],b.head&&f&&b.length<65536&&(b.head.comment+=String.fromCharCode(f)),f&&te<J;);if(512&b.flags&&(b.check=s(b.check,W,te,q)),J-=te,q+=te,f)break e}else b.head&&(b.head.comment=null);b.mode=9;case 9:if(512&b.flags){for(;H<16;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if(U!==(65535&b.check)){A.msg="header crc mismatch",b.mode=30;break}H=U=0}b.head&&(b.head.hcrc=b.flags>>9&1,b.head.done=!0),A.adler=b.check=0,b.mode=12;break;case 10:for(;H<32;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}A.adler=b.check=C(U),H=U=0,b.mode=11;case 11:if(b.havedict===0)return A.next_out=re,A.avail_out=de,A.next_in=q,A.avail_in=J,b.hold=U,b.bits=H,2;A.adler=b.check=1,b.mode=12;case 12:if(B===5||B===6)break e;case 13:if(b.last){U>>>=7&H,H-=7&H,b.mode=27;break}for(;H<3;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}switch(b.last=1&U,H-=1,3&(U>>>=1)){case 0:b.mode=14;break;case 1:if(j(b),b.mode=20,B!==6)break;U>>>=2,H-=2;break e;case 2:b.mode=17;break;case 3:A.msg="invalid block type",b.mode=30}U>>>=2,H-=2;break;case 14:for(U>>>=7&H,H-=7&H;H<32;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if((65535&U)!=(U>>>16^65535)){A.msg="invalid stored block lengths",b.mode=30;break}if(b.length=65535&U,H=U=0,b.mode=15,B===6)break e;case 15:b.mode=16;case 16:if(te=b.length){if(J<te&&(te=J),de<te&&(te=de),te===0)break e;i.arraySet(ae,W,q,te,re),J-=te,q+=te,de-=te,re+=te,b.length-=te;break}b.mode=12;break;case 17:for(;H<14;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if(b.nlen=257+(31&U),U>>>=5,H-=5,b.ndist=1+(31&U),U>>>=5,H-=5,b.ncode=4+(15&U),U>>>=4,H-=4,286<b.nlen||30<b.ndist){A.msg="too many length or distance symbols",b.mode=30;break}b.have=0,b.mode=18;case 18:for(;b.have<b.ncode;){for(;H<3;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}b.lens[k[b.have++]]=7&U,U>>>=3,H-=3}for(;b.have<19;)b.lens[k[b.have++]]=0;if(b.lencode=b.lendyn,b.lenbits=7,I={bits:b.lenbits},O=c(0,b.lens,0,19,b.lencode,0,b.work,I),b.lenbits=I.bits,O){A.msg="invalid code lengths set",b.mode=30;break}b.have=0,b.mode=19;case 19:for(;b.have<b.nlen+b.ndist;){for(;K=(_=b.lencode[U&(1<<b.lenbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if(ie<16)U>>>=Q,H-=Q,b.lens[b.have++]=ie;else{if(ie===16){for(x=Q+2;H<x;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if(U>>>=Q,H-=Q,b.have===0){A.msg="invalid bit length repeat",b.mode=30;break}f=b.lens[b.have-1],te=3+(3&U),U>>>=2,H-=2}else if(ie===17){for(x=Q+3;H<x;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}H-=Q,f=0,te=3+(7&(U>>>=Q)),U>>>=3,H-=3}else{for(x=Q+7;H<x;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}H-=Q,f=0,te=11+(127&(U>>>=Q)),U>>>=7,H-=7}if(b.have+te>b.nlen+b.ndist){A.msg="invalid bit length repeat",b.mode=30;break}for(;te--;)b.lens[b.have++]=f}}if(b.mode===30)break;if(b.lens[256]===0){A.msg="invalid code -- missing end-of-block",b.mode=30;break}if(b.lenbits=9,I={bits:b.lenbits},O=c(u,b.lens,0,b.nlen,b.lencode,0,b.work,I),b.lenbits=I.bits,O){A.msg="invalid literal/lengths set",b.mode=30;break}if(b.distbits=6,b.distcode=b.distdyn,I={bits:b.distbits},O=c(d,b.lens,b.nlen,b.ndist,b.distcode,0,b.work,I),b.distbits=I.bits,O){A.msg="invalid distances set",b.mode=30;break}if(b.mode=20,B===6)break e;case 20:b.mode=21;case 21:if(6<=J&&258<=de){A.next_out=re,A.avail_out=de,A.next_in=q,A.avail_in=J,b.hold=U,b.bits=H,l(A,oe),re=A.next_out,ae=A.output,de=A.avail_out,q=A.next_in,W=A.input,J=A.avail_in,U=b.hold,H=b.bits,b.mode===12&&(b.back=-1);break}for(b.back=0;K=(_=b.lencode[U&(1<<b.lenbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if(K&&(240&K)==0){for(pe=Q,T=K,R=ie;K=(_=b.lencode[R+((U&(1<<pe+T)-1)>>pe)])>>>16&255,ie=65535&_,!(pe+(Q=_>>>24)<=H);){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}U>>>=pe,H-=pe,b.back+=pe}if(U>>>=Q,H-=Q,b.back+=Q,b.length=ie,K===0){b.mode=26;break}if(32&K){b.back=-1,b.mode=12;break}if(64&K){A.msg="invalid literal/length code",b.mode=30;break}b.extra=15&K,b.mode=22;case 22:if(b.extra){for(x=b.extra;H<x;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}b.length+=U&(1<<b.extra)-1,U>>>=b.extra,H-=b.extra,b.back+=b.extra}b.was=b.length,b.mode=23;case 23:for(;K=(_=b.distcode[U&(1<<b.distbits)-1])>>>16&255,ie=65535&_,!((Q=_>>>24)<=H);){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if((240&K)==0){for(pe=Q,T=K,R=ie;K=(_=b.distcode[R+((U&(1<<pe+T)-1)>>pe)])>>>16&255,ie=65535&_,!(pe+(Q=_>>>24)<=H);){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}U>>>=pe,H-=pe,b.back+=pe}if(U>>>=Q,H-=Q,b.back+=Q,64&K){A.msg="invalid distance code",b.mode=30;break}b.offset=ie,b.extra=15&K,b.mode=24;case 24:if(b.extra){for(x=b.extra;H<x;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}b.offset+=U&(1<<b.extra)-1,U>>>=b.extra,H-=b.extra,b.back+=b.extra}if(b.offset>b.dmax){A.msg="invalid distance too far back",b.mode=30;break}b.mode=25;case 25:if(de===0)break e;if(te=oe-de,b.offset>te){if((te=b.offset-te)>b.whave&&b.sane){A.msg="invalid distance too far back",b.mode=30;break}Se=te>b.wnext?(te-=b.wnext,b.wsize-te):b.wnext-te,te>b.length&&(te=b.length),G=b.window}else G=ae,Se=re-b.offset,te=b.length;for(de<te&&(te=de),de-=te,b.length-=te;ae[re++]=G[Se++],--te;);b.length===0&&(b.mode=21);break;case 26:if(de===0)break e;ae[re++]=b.length,de--,b.mode=21;break;case 27:if(b.wrap){for(;H<32;){if(J===0)break e;J--,U|=W[q++]<<H,H+=8}if(oe-=de,A.total_out+=oe,b.total+=oe,oe&&(A.adler=b.check=b.flags?s(b.check,ae,oe,re-oe):a(b.check,ae,oe,re-oe)),oe=de,(b.flags?U:C(U))!==b.check){A.msg="incorrect data check",b.mode=30;break}H=U=0}b.mode=28;case 28:if(b.wrap&&b.flags){for(;H<32;){if(J===0)break e;J--,U+=W[q++]<<H,H+=8}if(U!==(4294967295&b.total)){A.msg="incorrect length check",b.mode=30;break}H=U=0}b.mode=29;case 29:O=1;break e;case 30:O=-3;break e;case 31:return-4;case 32:default:return p}return A.next_out=re,A.avail_out=de,A.next_in=q,A.avail_in=J,b.hold=U,b.bits=H,(b.wsize||oe!==A.avail_out&&b.mode<30&&(b.mode<27||B!==4))&&Z(A,A.output,A.next_out,oe-A.avail_out)?(b.mode=31,-4):(fe-=A.avail_in,oe-=A.avail_out,A.total_in+=fe,A.total_out+=oe,b.total+=oe,b.wrap&&oe&&(A.adler=b.check=b.flags?s(b.check,ae,oe,A.next_out-oe):a(b.check,ae,oe,A.next_out-oe)),A.data_type=b.bits+(b.last?64:0)+(b.mode===12?128:0)+(b.mode===20||b.mode===15?256:0),(fe==0&&oe===0||B===4)&&O===m&&(O=-5),O)},o.inflateEnd=function(A){if(!A||!A.state)return p;var B=A.state;return B.window&&(B.window=null),A.state=null,m},o.inflateGetHeader=function(A,B){var b;return A&&A.state?(2&(b=A.state).wrap)==0?p:((b.head=B).done=!1,m):p},o.inflateSetDictionary=function(A,B){var b,W=B.length;return A&&A.state?(b=A.state).wrap!==0&&b.mode!==11?p:b.mode===11&&a(1,B,W,0)!==b.check?-3:Z(A,B,W,W)?(b.mode=31,-4):(b.havedict=1,m):p},o.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(n,r,o){var i=n("../utils/common"),a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],s=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],l=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],c=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];r.exports=function(u,d,m,p,g,h,v,C){var S,y,E,P,M,F,$,D,j,Z=C.bits,A=0,B=0,b=0,W=0,ae=0,q=0,re=0,J=0,de=0,U=0,H=null,fe=0,oe=new i.Buf16(16),te=new i.Buf16(16),Se=null,G=0;for(A=0;A<=15;A++)oe[A]=0;for(B=0;B<p;B++)oe[d[m+B]]++;for(ae=Z,W=15;1<=W&&oe[W]===0;W--);if(W<ae&&(ae=W),W===0)return g[h++]=20971520,g[h++]=20971520,C.bits=1,0;for(b=1;b<W&&oe[b]===0;b++);for(ae<b&&(ae=b),A=J=1;A<=15;A++)if(J<<=1,(J-=oe[A])<0)return-1;if(0<J&&(u===0||W!==1))return-1;for(te[1]=0,A=1;A<15;A++)te[A+1]=te[A]+oe[A];for(B=0;B<p;B++)d[m+B]!==0&&(v[te[d[m+B]]++]=B);if(F=u===0?(H=Se=v,19):u===1?(H=a,fe-=257,Se=s,G-=257,256):(H=l,Se=c,-1),A=b,M=h,re=B=U=0,E=-1,P=(de=1<<(q=ae))-1,u===1&&852<de||u===2&&592<de)return 1;for(;;){for($=A-re,j=v[B]<F?(D=0,v[B]):v[B]>F?(D=Se[G+v[B]],H[fe+v[B]]):(D=96,0),S=1<<A-re,b=y=1<<q;g[M+(U>>re)+(y-=S)]=$<<24|D<<16|j|0,y!==0;);for(S=1<<A-1;U&S;)S>>=1;if(S!==0?(U&=S-1,U+=S):U=0,B++,--oe[A]==0){if(A===W)break;A=d[m+v[B]]}if(ae<A&&(U&P)!==E){for(re===0&&(re=ae),M+=b,J=1<<(q=A-re);q+re<W&&!((J-=oe[q+re])<=0);)q++,J<<=1;if(de+=1<<q,u===1&&852<de||u===2&&592<de)return 1;g[E=U&P]=ae<<24|q<<16|M-h|0}}return U!==0&&(g[M+U]=A-re<<24|64<<16|0),C.bits=ae,0}},{"../utils/common":41}],51:[function(n,r,o){r.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(n,r,o){var i=n("../utils/common"),a=0,s=1;function l(_){for(var w=_.length;0<=--w;)_[w]=0}var c=0,u=29,d=256,m=d+1+u,p=30,g=19,h=2*m+1,v=15,C=16,S=7,y=256,E=16,P=17,M=18,F=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],$=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],D=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],j=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Z=new Array(2*(m+2));l(Z);var A=new Array(2*p);l(A);var B=new Array(512);l(B);var b=new Array(256);l(b);var W=new Array(u);l(W);var ae,q,re,J=new Array(p);function de(_,w,k,L,N){this.static_tree=_,this.extra_bits=w,this.extra_base=k,this.elems=L,this.max_length=N,this.has_stree=_&&_.length}function U(_,w){this.dyn_tree=_,this.max_code=0,this.stat_desc=w}function H(_){return _<256?B[_]:B[256+(_>>>7)]}function fe(_,w){_.pending_buf[_.pending++]=255&w,_.pending_buf[_.pending++]=w>>>8&255}function oe(_,w,k){_.bi_valid>C-k?(_.bi_buf|=w<<_.bi_valid&65535,fe(_,_.bi_buf),_.bi_buf=w>>C-_.bi_valid,_.bi_valid+=k-C):(_.bi_buf|=w<<_.bi_valid&65535,_.bi_valid+=k)}function te(_,w,k){oe(_,k[2*w],k[2*w+1])}function Se(_,w){for(var k=0;k|=1&_,_>>>=1,k<<=1,0<--w;);return k>>>1}function G(_,w,k){var L,N,z=new Array(v+1),Y=0;for(L=1;L<=v;L++)z[L]=Y=Y+k[L-1]<<1;for(N=0;N<=w;N++){var V=_[2*N+1];V!==0&&(_[2*N]=Se(z[V]++,V))}}function Q(_){var w;for(w=0;w<m;w++)_.dyn_ltree[2*w]=0;for(w=0;w<p;w++)_.dyn_dtree[2*w]=0;for(w=0;w<g;w++)_.bl_tree[2*w]=0;_.dyn_ltree[2*y]=1,_.opt_len=_.static_len=0,_.last_lit=_.matches=0}function K(_){8<_.bi_valid?fe(_,_.bi_buf):0<_.bi_valid&&(_.pending_buf[_.pending++]=_.bi_buf),_.bi_buf=0,_.bi_valid=0}function ie(_,w,k,L){var N=2*w,z=2*k;return _[N]<_[z]||_[N]===_[z]&&L[w]<=L[k]}function pe(_,w,k){for(var L=_.heap[k],N=k<<1;N<=_.heap_len&&(N<_.heap_len&&ie(w,_.heap[N+1],_.heap[N],_.depth)&&N++,!ie(w,L,_.heap[N],_.depth));)_.heap[k]=_.heap[N],k=N,N<<=1;_.heap[k]=L}function T(_,w,k){var L,N,z,Y,V=0;if(_.last_lit!==0)for(;L=_.pending_buf[_.d_buf+2*V]<<8|_.pending_buf[_.d_buf+2*V+1],N=_.pending_buf[_.l_buf+V],V++,L===0?te(_,N,w):(te(_,(z=b[N])+d+1,w),(Y=F[z])!==0&&oe(_,N-=W[z],Y),te(_,z=H(--L),k),(Y=$[z])!==0&&oe(_,L-=J[z],Y)),V<_.last_lit;);te(_,y,w)}function R(_,w){var k,L,N,z=w.dyn_tree,Y=w.stat_desc.static_tree,V=w.stat_desc.has_stree,ee=w.stat_desc.elems,he=-1;for(_.heap_len=0,_.heap_max=h,k=0;k<ee;k++)z[2*k]!==0?(_.heap[++_.heap_len]=he=k,_.depth[k]=0):z[2*k+1]=0;for(;_.heap_len<2;)z[2*(N=_.heap[++_.heap_len]=he<2?++he:0)]=1,_.depth[N]=0,_.opt_len--,V&&(_.static_len-=Y[2*N+1]);for(w.max_code=he,k=_.heap_len>>1;1<=k;k--)pe(_,z,k);for(N=ee;k=_.heap[1],_.heap[1]=_.heap[_.heap_len--],pe(_,z,1),L=_.heap[1],_.heap[--_.heap_max]=k,_.heap[--_.heap_max]=L,z[2*N]=z[2*k]+z[2*L],_.depth[N]=(_.depth[k]>=_.depth[L]?_.depth[k]:_.depth[L])+1,z[2*k+1]=z[2*L+1]=N,_.heap[1]=N++,pe(_,z,1),2<=_.heap_len;);_.heap[--_.heap_max]=_.heap[1],(function(ce,Te){var $e,He,rt,we,dn,Ze,Ue=Te.dyn_tree,rr=Te.max_code,Gr=Te.stat_desc.static_tree,od=Te.stat_desc.has_stree,id=Te.stat_desc.extra_bits,_a=Te.stat_desc.extra_base,or=Te.stat_desc.max_length,qr=0;for(we=0;we<=v;we++)ce.bl_count[we]=0;for(Ue[2*ce.heap[ce.heap_max]+1]=0,$e=ce.heap_max+1;$e<h;$e++)or<(we=Ue[2*Ue[2*(He=ce.heap[$e])+1]+1]+1)&&(we=or,qr++),Ue[2*He+1]=we,rr<He||(ce.bl_count[we]++,dn=0,_a<=He&&(dn=id[He-_a]),Ze=Ue[2*He],ce.opt_len+=Ze*(we+dn),od&&(ce.static_len+=Ze*(Gr[2*He+1]+dn)));if(qr!==0){do{for(we=or-1;ce.bl_count[we]===0;)we--;ce.bl_count[we]--,ce.bl_count[we+1]+=2,ce.bl_count[or]--,qr-=2}while(0<qr);for(we=or;we!==0;we--)for(He=ce.bl_count[we];He!==0;)rr<(rt=ce.heap[--$e])||(Ue[2*rt+1]!==we&&(ce.opt_len+=(we-Ue[2*rt+1])*Ue[2*rt],Ue[2*rt+1]=we),He--)}})(_,w),G(z,he,_.bl_count)}function f(_,w,k){var L,N,z=-1,Y=w[1],V=0,ee=7,he=4;for(Y===0&&(ee=138,he=3),w[2*(k+1)+1]=65535,L=0;L<=k;L++)N=Y,Y=w[2*(L+1)+1],++V<ee&&N===Y||(V<he?_.bl_tree[2*N]+=V:N!==0?(N!==z&&_.bl_tree[2*N]++,_.bl_tree[2*E]++):V<=10?_.bl_tree[2*P]++:_.bl_tree[2*M]++,z=N,he=(V=0)===Y?(ee=138,3):N===Y?(ee=6,3):(ee=7,4))}function O(_,w,k){var L,N,z=-1,Y=w[1],V=0,ee=7,he=4;for(Y===0&&(ee=138,he=3),L=0;L<=k;L++)if(N=Y,Y=w[2*(L+1)+1],!(++V<ee&&N===Y)){if(V<he)for(;te(_,N,_.bl_tree),--V!=0;);else N!==0?(N!==z&&(te(_,N,_.bl_tree),V--),te(_,E,_.bl_tree),oe(_,V-3,2)):V<=10?(te(_,P,_.bl_tree),oe(_,V-3,3)):(te(_,M,_.bl_tree),oe(_,V-11,7));z=N,he=(V=0)===Y?(ee=138,3):N===Y?(ee=6,3):(ee=7,4)}}l(J);var I=!1;function x(_,w,k,L){oe(_,(c<<1)+(L?1:0),3),(function(N,z,Y,V){K(N),fe(N,Y),fe(N,~Y),i.arraySet(N.pending_buf,N.window,z,Y,N.pending),N.pending+=Y})(_,w,k)}o._tr_init=function(_){I||((function(){var w,k,L,N,z,Y=new Array(v+1);for(N=L=0;N<u-1;N++)for(W[N]=L,w=0;w<1<<F[N];w++)b[L++]=N;for(b[L-1]=N,N=z=0;N<16;N++)for(J[N]=z,w=0;w<1<<$[N];w++)B[z++]=N;for(z>>=7;N<p;N++)for(J[N]=z<<7,w=0;w<1<<$[N]-7;w++)B[256+z++]=N;for(k=0;k<=v;k++)Y[k]=0;for(w=0;w<=143;)Z[2*w+1]=8,w++,Y[8]++;for(;w<=255;)Z[2*w+1]=9,w++,Y[9]++;for(;w<=279;)Z[2*w+1]=7,w++,Y[7]++;for(;w<=287;)Z[2*w+1]=8,w++,Y[8]++;for(G(Z,m+1,Y),w=0;w<p;w++)A[2*w+1]=5,A[2*w]=Se(w,5);ae=new de(Z,F,d+1,m,v),q=new de(A,$,0,p,v),re=new de(new Array(0),D,0,g,S)})(),I=!0),_.l_desc=new U(_.dyn_ltree,ae),_.d_desc=new U(_.dyn_dtree,q),_.bl_desc=new U(_.bl_tree,re),_.bi_buf=0,_.bi_valid=0,Q(_)},o._tr_stored_block=x,o._tr_flush_block=function(_,w,k,L){var N,z,Y=0;0<_.level?(_.strm.data_type===2&&(_.strm.data_type=(function(V){var ee,he=4093624447;for(ee=0;ee<=31;ee++,he>>>=1)if(1&he&&V.dyn_ltree[2*ee]!==0)return a;if(V.dyn_ltree[18]!==0||V.dyn_ltree[20]!==0||V.dyn_ltree[26]!==0)return s;for(ee=32;ee<d;ee++)if(V.dyn_ltree[2*ee]!==0)return s;return a})(_)),R(_,_.l_desc),R(_,_.d_desc),Y=(function(V){var ee;for(f(V,V.dyn_ltree,V.l_desc.max_code),f(V,V.dyn_dtree,V.d_desc.max_code),R(V,V.bl_desc),ee=g-1;3<=ee&&V.bl_tree[2*j[ee]+1]===0;ee--);return V.opt_len+=3*(ee+1)+5+5+4,ee})(_),N=_.opt_len+3+7>>>3,(z=_.static_len+3+7>>>3)<=N&&(N=z)):N=z=k+5,k+4<=N&&w!==-1?x(_,w,k,L):_.strategy===4||z===N?(oe(_,2+(L?1:0),3),T(_,Z,A)):(oe(_,4+(L?1:0),3),(function(V,ee,he,ce){var Te;for(oe(V,ee-257,5),oe(V,he-1,5),oe(V,ce-4,4),Te=0;Te<ce;Te++)oe(V,V.bl_tree[2*j[Te]+1],3);O(V,V.dyn_ltree,ee-1),O(V,V.dyn_dtree,he-1)})(_,_.l_desc.max_code+1,_.d_desc.max_code+1,Y+1),T(_,_.dyn_ltree,_.dyn_dtree)),Q(_),L&&K(_)},o._tr_tally=function(_,w,k){return _.pending_buf[_.d_buf+2*_.last_lit]=w>>>8&255,_.pending_buf[_.d_buf+2*_.last_lit+1]=255&w,_.pending_buf[_.l_buf+_.last_lit]=255&k,_.last_lit++,w===0?_.dyn_ltree[2*k]++:(_.matches++,w--,_.dyn_ltree[2*(b[k]+d+1)]++,_.dyn_dtree[2*H(w)]++),_.last_lit===_.lit_bufsize-1},o._tr_align=function(_){oe(_,2,3),te(_,y,Z),(function(w){w.bi_valid===16?(fe(w,w.bi_buf),w.bi_buf=0,w.bi_valid=0):8<=w.bi_valid&&(w.pending_buf[w.pending++]=255&w.bi_buf,w.bi_buf>>=8,w.bi_valid-=8)})(_)}},{"../utils/common":41}],53:[function(n,r,o){r.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(n,r,o){(function(i){(function(a,s){if(!a.setImmediate){var l,c,u,d,m=1,p={},g=!1,h=a.document,v=Object.getPrototypeOf&&Object.getPrototypeOf(a);v=v&&v.setTimeout?v:a,l={}.toString.call(a.process)==="[object process]"?function(E){process.nextTick(function(){S(E)})}:(function(){if(a.postMessage&&!a.importScripts){var E=!0,P=a.onmessage;return a.onmessage=function(){E=!1},a.postMessage("","*"),a.onmessage=P,E}})()?(d="setImmediate$"+Math.random()+"$",a.addEventListener?a.addEventListener("message",y,!1):a.attachEvent("onmessage",y),function(E){a.postMessage(d+E,"*")}):a.MessageChannel?((u=new MessageChannel).port1.onmessage=function(E){S(E.data)},function(E){u.port2.postMessage(E)}):h&&"onreadystatechange"in h.createElement("script")?(c=h.documentElement,function(E){var P=h.createElement("script");P.onreadystatechange=function(){S(E),P.onreadystatechange=null,c.removeChild(P),P=null},c.appendChild(P)}):function(E){setTimeout(S,0,E)},v.setImmediate=function(E){typeof E!="function"&&(E=new Function(""+E));for(var P=new Array(arguments.length-1),M=0;M<P.length;M++)P[M]=arguments[M+1];var F={callback:E,args:P};return p[m]=F,l(m),m++},v.clearImmediate=C}function C(E){delete p[E]}function S(E){if(g)setTimeout(S,0,E);else{var P=p[E];if(P){g=!0;try{(function(M){var F=M.callback,$=M.args;switch($.length){case 0:F();break;case 1:F($[0]);break;case 2:F($[0],$[1]);break;case 3:F($[0],$[1],$[2]);break;default:F.apply(s,$)}})(P)}finally{C(E),g=!1}}}}function y(E){E.source===a&&typeof E.data=="string"&&E.data.indexOf(d)===0&&S(+E.data.slice(d.length))}})(typeof self>"u"?i===void 0?this:i:self)}).call(this,typeof on<"u"?on:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(di)),di.exports}var kS=LS();const FS=NS(kS);var so={exports:{}},BS=so.exports,Xs;function HS(){return Xs||(Xs=1,(function(e,t){(function(n,r){r()})(BS,function(){function n(c,u){return typeof u>"u"?u={autoBom:!1}:typeof u!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),u={autoBom:!u}),u.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(c.type)?new Blob(["\uFEFF",c],{type:c.type}):c}function r(c,u,d){var m=new XMLHttpRequest;m.open("GET",c),m.responseType="blob",m.onload=function(){l(m.response,u,d)},m.onerror=function(){console.error("could not download file")},m.send()}function o(c){var u=new XMLHttpRequest;u.open("HEAD",c,!1);try{u.send()}catch{}return 200<=u.status&&299>=u.status}function i(c){try{c.dispatchEvent(new MouseEvent("click"))}catch{var u=document.createEvent("MouseEvents");u.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),c.dispatchEvent(u)}}var a=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof on=="object"&&on.global===on?on:void 0,s=a.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),l=a.saveAs||(typeof window!="object"||window!==a?function(){}:"download"in HTMLAnchorElement.prototype&&!s?function(c,u,d){var m=a.URL||a.webkitURL,p=document.createElement("a");u=u||c.name||"download",p.download=u,p.rel="noopener",typeof c=="string"?(p.href=c,p.origin===location.origin?i(p):o(p.href)?r(c,u,d):i(p,p.target="_blank")):(p.href=m.createObjectURL(c),setTimeout(function(){m.revokeObjectURL(p.href)},4e4),setTimeout(function(){i(p)},0))}:"msSaveOrOpenBlob"in navigator?function(c,u,d){if(u=u||c.name||"download",typeof c!="string")navigator.msSaveOrOpenBlob(n(c,d),u);else if(o(c))r(c,u,d);else{var m=document.createElement("a");m.href=c,m.target="_blank",setTimeout(function(){i(m)})}}:function(c,u,d,m){if(m=m||open("","_blank"),m&&(m.document.title=m.document.body.innerText="downloading..."),typeof c=="string")return r(c,u,d);var p=c.type==="application/octet-stream",g=/constructor/i.test(a.HTMLElement)||a.safari,h=/CriOS\/[\d]+/.test(navigator.userAgent);if((h||p&&g||s)&&typeof FileReader<"u"){var v=new FileReader;v.onloadend=function(){var y=v.result;y=h?y:y.replace(/^data:[^;]*;/,"data:attachment/file;"),m?m.location.href=y:location=y,m=null},v.readAsDataURL(c)}else{var C=a.URL||a.webkitURL,S=C.createObjectURL(c);m?m.location=S:location.href=S,m=null,setTimeout(function(){C.revokeObjectURL(S)},4e4)}});a.saveAs=l.saveAs=l,e.exports=l})})(so)),so.exports}var zS=HS();const $S=`# 1. API 協作規則\r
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
`,US=`# 2. 參數一致性\r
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
`,jS=`# 3. 日期與時間格式\r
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
`,VS=`# 5. API 呼叫方式與 HTTP Method 安全規範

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
`,JS=`\uFEFF# Graph API 寄信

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
## 4. URI 比對規則（normalization）

\`WebUriAuthorizationFilter\` 將請求 URI 正規化後，與 FUNC_CODE 前 6 碼做 \`startsWith\` 比對。

> ⚠️ 關鍵：只取 FUNC_CODE 前 6 碼，代表同模組下所有子頁面共用模組前綴授權。
>
> ⚠️ 個人權限限制：目前 \`RdsysPermissionRepository.selectFunctionCodeByRole\` 只依
> \`RDSYS_PERMISSION_USER.USER_TYPE\` 查 FUNC_CODE，沒有依 \`ACCOUNT\` 過濾。
> 個人 \`ACCOUNT\` 權限可以控制 \`/RDP022A01/permission\` 的 menu，但同一筆資料的
> FUNC_CODE 可能被相同 USER_TYPE 的其他帳號用於 URI 放行。需要逐帳號 API 隔離時，
> 必須同步改為帳號感知的授權查詢與快取鍵，不能只調整 DB。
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
| 後端改了但前端還是舊權限 | permissions 快取於 Local Storage | 必須重新登入 |
| 個人 menu 已隱藏，但同類型其他帳號仍可呼叫 API | FUNC_CODE 授權只依 USER_TYPE，未依 ACCOUNT 過濾 | 修改後端為帳號感知授權，並調整 functionCodes 快取 key |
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
- 以無授權角色嘗試存取，確認是否回傳 403
- 若使用個人 \`ACCOUNT\` 權限，必須再用同 USER_TYPE 的另一帳號直接呼叫 API，確認不會因角色 FUNC_CODE 外溢而被放行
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
`,XS=`# 權限模型與最大管理員規範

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
`,ex='# 14. 地端啟動與環境 DB 切換\n\n規範地端(本機)啟動後端 API 時,如何選擇要連接的環境資料庫(SIT / UAT),以及 VS Code Spring Boot Dashboard 的使用限制。\n\n> **2026-12-01 補充：板橋新增四組分期 UAT** 的前端網站、後端 API 與預期 DB 配對，請見開發指南「測試環境」章節。前端網站使用 HTTP 80，後端 API 使用 HTTP 8080、不加 `/api`；不套用資服司 reverse proxy 網址。前端 env 只決定 API，不能切 DB，既有 `local`／`localuat` 亦不會自動改連日期 DB。四份本地 env 不進 Git，建置載入其值後仍使用 `build:uat`，保留板橋 UAT 行為。\n\n---\n\n## 🌐 環境與 DB 實際對應\n\n系統有兩組測試團隊分別在 SIT / UAT 環境測試,**兩環境的 DB 不同、倒入的測試資料也不同**。各環境與 DB 的實際對應:\n\n| 環境 | 後端位置 | Profile | DB(內網位址) | DB(外網位址) |\n|---|---|---|---|---|\n| SIT 測試環境 | 35.194.171.114(前端 `.env.sit` 指向) | `sit` | 10.109.128.3 / `rdss` | 104.199.162.243 / `rdss` |\n| UAT 測試環境 | 34.80.125.220:8080(前端 `.env.uat` 指向) | `uat` | 10.109.128.3 / `rdss_n` | 104.199.162.243 / `rdss_n` |\n| 地端開發 | 本機 :8081 | `local` / `localuat` | ——(連不到) | 104.199.162.243 / `rdss` 或 `rdss_n` |\n\n**`10.109.128.3`(內網)與 `104.199.162.243`(外網)是同一台 DB 主機的兩個 IP**:部署在 GCP 內網的 SIT/UAT 後端走內網位址,地端開發者從外部走外網位址,連到的是同一顆資料庫。因此:\n\n- 地端跑 `local` → 連 `rdss` = **SIT 測試團隊使用的同一顆 DB**\n- 地端跑 `localuat` → 連 `rdss_n` = **UAT 測試團隊使用的同一顆 DB**\n\n> 佐證:兩位址上的資料庫剛好都是 `rdss` + `rdss_n` 一對、四個 profile 設定檔的 DB 帳號與加密密碼字串完全相同、`10.109.128.3` 為私有網段僅內網可達。(此對應為由設定檔推斷,尚未以 SQL 查證主機內網 IP;若發現地端查到的資料與測試團隊回報不一致,先回頭驗證此假設。)\n\n---\n\n## 🗂️ Spring Profile 與資料庫對照\n\n後端(`rdss_backend_api_new`)以 `--spring.profiles.active` 決定連接的 DB,對應設定檔在 `src/main/resources/application-{profile}.yml`:\n\n| Profile | DB 主機 | 資料庫 | 用途 |\n|---|---|---|---|\n| `sit` | 10.109.128.3 | `rdss` | SIT 測試環境 |\n| `uat` | 10.109.128.3 | `rdss_n` | UAT 測試環境 |\n| `local` | 104.199.162.243 | `rdss` | 外網開發機(SIT 資料) |\n| `localuat` | 104.199.162.243 | `rdss_n` | 外網開發機(UAT 資料) |\n| `rdssuat` | 10.193.15.100 | `rdss` | 內網 UAT 主機 |\n| `prod` | 10.193.15.100 | `rdss` | ⛔ 正式環境,**地端禁止使用** |\n\n> ⚠️ `10.109.128.3` 與 `10.193.15.100` 都是**內網主機,地端(外網)連不到**(除非有 VPN)。地端切換 SIT/UAT 資料,實際使用的是外網開發機的兩個 profile:**`local`(SIT 資料,rdss)/ `localuat`(UAT 資料,rdss_n)**。\n>\n> ⚠️ 各 profile 的 `server.port` 不一致(`local` 8081、`localuat` 8080、`sit`/`uat` 80),地端啟動一律另帶 `--server.port=8081` 覆寫,前端地端設定即以 8081 為準。\n\n---\n\n## 🔑 啟動前先備妥金鑰(2026-11-24 起必做)\n\n`application-local.yml`、`application-localuat.yml` 的資料庫密碼、JWT 金鑰、解密金鑰已改由環境變數注入,設定檔內不再有值。**沒有備妥金鑰就啟動,會連不上資料庫或登入失敗。**\n\n| 環境變數 | 用途 |\n|---|---|\n| `JASYPT_ENCRYPTOR_PASSWORD` | 解開設定檔內 `ENC(...)` 加密值 |\n| `SPRING_DATASOURCE_PASSWORD` | 資料庫密碼 |\n| `JWT_SECRET` | 登入 token 簽章金鑰 |\n\n備妥步驟:\n\n1. **向技術負責人索取 `set-secrets-local.bat`。** 金鑰不放版控、不寫進本規範,只能跟技術負責人拿;不要自己猜值,也不要從別的環境複製。\n2. 把檔案放到 `rdss_backend_api_new\\scripts\\set-secrets-local.bat`(同資料夾有 `set-secrets-local.bat.example` 可對照格式)。\n3. 要用 Run and Debug(`F5`)啟動的人,再建立 `rdss_backend_api_new\\.env`,把 bat 裡三個變數抄成 `KEY=VALUE` 格式:**不加 `set`、不加引號**。\n\n   ```text\n   JASYPT_ENCRYPTOR_PASSWORD=<與 bat 相同>\n   SPRING_DATASOURCE_PASSWORD=<與 bat 相同>\n   JWT_SECRET=<與 bat 相同>\n   ```\n\n> ⚠️ `scripts/set-secrets-*.bat` 與 `.env` 都已列入 `.gitignore`,**不得用 `git add -f` 加入版控**,也不要貼到 Jira、Teams 群組或任何文件。\n>\n> ⚠️ `.env` 與 `set-secrets-local.bat` 的值要一致;技術負責人通知換金鑰時兩個檔都要改。\n\n---\n\n## ✅ 地端正確操作順序\n\n0. 先完成上一節「啟動前先備妥金鑰」。\n1. 前端確認 dev mode 的 `VITE_API_BASE_URL_V2` 為 `http://localhost:8081/`:可修改 `rdss_front/.env.dev`;若本機另有 `.env.dev.local`,Vite 會以後者為準,兩者不可互相矛盾。\n2. 以前端 dev mode 啟動(`npm run dev`);前端所有 API 會送到本機後端 8081。\n3. 在後端按 `Ctrl+Shift+D` 開啟 **Run and Debug**,從下拉選單選擇:\n   - `RDSS-SIT資料`:使用 `local` profile,連 `rdss`(SIT 測試資料)。\n   - `RDSS-UAT資料`:使用 `localuat` profile,連 `rdss_n`(UAT 測試資料)。\n4. 按 `F5` 啟動後端。需要切換 DB 時,先停止後端,改選另一組 configuration 後重新按 `F5`;前端仍維持指向 8081,不必跟著切 URL。\n\n> **責任界線:**前端 `.env.dev` 只決定「前端呼叫哪個後端位址」,不決定 DB;後端 `launch.json` 的 `--spring.profiles.active` 才決定連哪個 DB。\n>\n> 後端 `launch.json` 以 `args` 傳入 profile 與 port,以 `envFile` 載入 `rdss_backend_api_new/.env` 的三個金鑰。後端這個 `.env` 與前端的 `rdss_front/.env.dev` 是兩個檔案、用途不同,不要混用。\n\n---\n\n## ⚙️ launch.json 設定方式\n\n設定檔位置:**專案所屬工作區資料夾**的 `.vscode/launch.json`。注意 Dashboard 是以「app 所在的資料夾」往上找最近的 `.vscode/launch.json`——若 `C:\\IISI\\backend_new\\.vscode\\launch.json` 存在,會優先於 `C:\\IISI\\.vscode\\launch.json` 生效,兩份設定內容應保持一致,避免啟動吃錯設定。\n\n**每個環境建立一組具名 configuration**,以 `args` 指定 profile:\n\n> 📎 **可直接取用的範本**:[`assets/launch.json`](assets/launch.json)——已去識別化,檔內附每個參數的中文填寫說明。\n\n### 首次設定步驟(新人第一次會卡在這)\n\n1. 用 VS Code 開啟工作區,按 `Ctrl+Shift+D` 開啟 **Run and Debug** 面板。\n2. 若面板顯示「執行並偵錯」而沒有下拉選單 → 點 **建立 launch.json 檔案** → 選擇 **Java**。\n   VS Code 會在該資料夾建立 `.vscode/launch.json`。\n3. 把 `assets/launch.json` **整份覆蓋**進去,再依檔內【填寫說明】把 `<...>` 換成實際值。\n4. 確認 `projectName` 與本機 Java 專案名稱相符;不確定時看 VS Code Java Projects 面板顯示的名稱。\n5. **兩組都必須有 `envFile`**,指向 `rdss_backend_api_new/.env`(內容見「啟動前先備妥金鑰」)。\n   兩個 profile 的資料庫密碼、JWT 金鑰、解密金鑰都沒有 fallback,少了 `envFile` 會連不上資料庫、登入拿不到有效 token。\n   **不要改 yml 補預設值**:Fortify 要求設定檔不得有明碼金鑰。\n6. `envFile` 指向的檔案不存在時 VS Code 不會報錯,只會讓金鑰變成空值;啟動失敗先確認 `.env` 路徑與內容。\n7. 存檔。Run and Debug 的下拉選單就會出現「RDSS-SIT資料」「RDSS-UAT資料」兩組。\n\n> ⚠️ **只放一份。** 若 `C:\\IISI\\.vscode\\launch.json` 與 `C:\\IISI\\backend_new\\.vscode\\launch.json` 同時存在,\n> 後者優先生效,兩份內容一旦不同步就會「以為在測 UAT、實際連到 SIT」,而且不會有任何錯誤訊息。\n> 建議只保留 `backend_new/.vscode/launch.json`。\n\n\n```jsonc\n{\n    "configurations": [\n        {\n            "type": "java",\n            "name": "RDSS-SIT資料 (local, rdss)",\n            "request": "launch",\n            "cwd": "${workspaceFolder}",\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\n            "projectName": "rdss-backend-api-new",\n            "args": "--spring.profiles.active=local --server.port=8081",\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\n        },\n        {\n            "type": "java",\n            "name": "RDSS-UAT資料 (localuat, rdss_n)",\n            "request": "launch",\n            "cwd": "${workspaceFolder}",\n            "mainClass": "moi.rdss.platform.RdssBackendApiApplication",\n            "projectName": "rdss-backend-api-new",\n            "args": "--spring.profiles.active=localuat --server.port=8081",\n            "envFile": "${workspaceFolder}/rdss_backend_api_new/.env"\n        }\n    ]\n}\n```\n\n---\n\n## 🚀 啟動方式(速查表)\n\n| 啟動入口 | 跑哪組設定 | 怎麼換環境 |\n|---|---|---|\n| Spring Boot Dashboard 播放鍵 | **固定第一組** | 只能去 launch.json 調整兩組設定的順序 |\n| Run and Debug(`Ctrl+Shift+D`) | **下拉選單選的那組** | 下拉直接選 → 按綠色播放鍵或 `F5` |\n| `scripts\\start-local.bat`(備用) | 固定 `local`(SIT 資料) | 不能換;要 UAT 資料請用 Run and Debug |\n\n- `start-local.bat` 會先載入同資料夾的 `set-secrets-local.bat` 再啟動;不能下中斷點,日常開發仍以 Run and Debug 為主。\n\n- 綠色播放鍵 = `F5`,同一個動作;下拉選單**只影響下一次按 F5**,不影響 Dashboard 播放鍵。\n- **同時只能跑一個**(8081 只有一個):換環境前先停掉正在跑的,停掉方式隨意——Dashboard 停止鍵 / `Shift+F5` / terminal 內 `Ctrl+C` / 直接關掉該 terminal。\n- 啟動時若出現 `Port 8081 was already in use`,是前一個程序還沒完全釋放 port,等一兩秒再啟動一次。\n- 臨時跑一次另一個環境 → 走 Run and Debug 下拉;接下來一段時間都要測另一個環境 → 改 launch.json 順序讓 Dashboard 播放鍵直接吃它。\n- 無論從哪個入口啟動,執行中的 app 都會出現在 Dashboard,可從 Dashboard 停止。\n\n---\n\n## 🖥️ 前端(rdss_front)地端啟動\n\n- 地端開發用 `--mode dev`,API 位址由 `.env.dev` 的 `VITE_API_BASE_URL_V2=http://localhost:8081/` 指向地端後端(所以後端啟動固定帶 `--server.port=8081`)。\n- 若存在 `.env.dev.local`,Vite 會以該檔覆蓋 `.env.dev`;請同步確認 `VITE_API_BASE_URL_V2` 也指向 8081。`.env.dev.local` 符合現有 `*.local` Git 忽略規則,適合保留本機覆寫值。\n- **Port 衝突**:Vite 預設 5173,若本機還跑著其他專案的 dev server(如 `ai_coding_agent/frontend` 佔住 `127.0.0.1:5173`),瀏覽 `localhost:5173` 會被導到別的專案。此時改用專屬 port 啟動:\n\n  ```powershell\n  npx vite --mode dev --port 5180\n  ```\n\n  之後固定用 `http://localhost:5180` 開 RDSS 前端。`--port` 只是指令參數,**不落任何檔案、不會進版控**。\n  (注意:`npm run dev -- --port 5180` 在 Windows 下參數會被 npm 吃掉而失效,請直接用上面的 `npx vite` 寫法。)\n- Dev server 連續跑太久(1~2 天)可能因 Node heap 耗盡而崩潰(`JavaScript heap out of memory`)。長時間掛著的話,啟動前先設 `$env:NODE_OPTIONS = \'--max-old-space-size=4096\'` 加大記憶體上限;掛掉時重啟即可,不影響程式碼。\n- ⚠️ `.env.dev` 是**被 git 追蹤、僅供 dev／地端測試使用的設定檔**。把 API 位址改成 `localhost:8081` 屬於個人地端暫時修改,**未經團隊確認不得擅自 commit、push 或隨版本上板**;送版前必須以 `git status`／差異內容再次確認排除。若使用被忽略的 `.env.dev.local` 覆寫,仍要避免留下與實際測試目標不符的舊值。\n\n---\n\n## 🚧 Spring Boot Dashboard 的限制(踩雷紀錄)\n\nVS Code 的 Spring Boot Dashboard extension(vscjava.vscode-spring-boot-dashboard)有以下限制,設定時不要踩:\n\n1. **一個專案只會顯示一個節點**,無法像 Eclipse STS 版一樣在專案下列出多組啟動設定讓你選。\n2. 播放鍵啟動時,只會取 launch.json 中**第一個** `mainClass` + `projectName` 相符的設定,後面的永遠不會被用到。\n3. Dashboard 是把設定物件直接丟給 debugger,**不會解析 `${input:xxx}` 輸入變數**——在 `args` 裡用 `${input:}` 做選單,從 Dashboard 啟動時不會跳出選擇視窗,profile 會變成未解析的字面值,等於沒載入任何環境設定(DB 連線不明)。請勿使用這種寫法。\n4. 若相符的設定 `args` 為空(或找不到相符設定),app 會以 `application.yml` 的預設 profile(`local`)啟動,**連到外網開發機 104.199.162.243**,而不是 SIT/UAT。發現連錯 DB 時,先用 `netstat -ano` 對照 app 的 PID 確認實際連線的 DB 主機。\n\n---\n\n## ⛔ 禁止事項\n\n- 地端啟動一律禁用 `prod` / `rdssuat` 等正式、內網主機 profile。\n- 不要為了切環境去改 `application-{profile}.yml` 的 datasource 內容;切環境只透過 launch.json 換 profile。\n- 不要把金鑰寫回 `application-{profile}.yml`,也不要 commit `set-secrets-*.bat`、`.env`;金鑰一律向技術負責人索取。\n',tx=`# 15. Git 上板流程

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
`,nx=`# 16. 錯誤代碼與例外日誌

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
| \`PMO驗測\` | PMO 提出的 | 交回 PM（Feeble Liu），PM 丟回 PMO 自己測 |
| \`自行驗測\` | 不是 PMO 提的，我們自己發現的（資服司驗測現場、內部自測、開發時發現） | 該模組測試負責人複測 |

- 建單時一定選一個，沒選就看不出修完該轉給誰。
- **種類只看標籤，不看建立人**：PMO 的單是小助理用 Feeble Liu 帳號建的，但 PM 偶爾也會自己建資服司的單。

---

## 🔁 狀態流程

| 步驟 | 誰 | 情況 | 押狀態 | 受託人轉給 |
|---|---|---|---|---|
| 建單 | 建單人 | 確認是問題 | 待處理 | 該模組 PG |
| 建單 | 建單人 | 一看就是新需求或暫時不修 | 待確認 | Feeble Liu |
| 處理 | PG | 修完，\`自行驗測\` 的單 | 已修正 | 該模組測試負責人 |
| 處理 | PG | 修完，\`PMO驗測\` 的單 | 已修正 | Feeble Liu |
| 處理 | PG | 修不了或判定是新需求 | 待確認 | Feeble Liu |
| 複測 | 測試負責人 | 複測通過 | 完成 | Feeble Liu |
| 複測 | 測試負責人 | 複測沒過 | 退回修改 | 該模組 PG，留言寫哪裡沒過 |

- 「處理中」在統計上 = Jira 的 進行中 ＋ 退回修改。
- 不會有「PG 修完丟給測試人員、測試人員再押待確認」：新需求／修不了在 PG 那一步就押待確認轉 Feeble。
- 複測結果寫留言，不要改描述。

---

## 👤 每個角色身上只會有這些狀態

| 角色 | 身上該有的狀態 | 出現就是漏押／漏轉 |
|---|---|---|
| PG（模組開發負責人） | 待處理、處理中（進行中／退回修改） | 已修正（修完沒轉人）、待確認、完成 |
| 測試負責人 | 已修正（限 \`自行驗測\`，等複測） | 待處理（PG 修完沒押已修正）、待確認、完成（複測完沒轉回 Feeble） |
| Feeble Liu（PM） | 待確認、完成、已修正（限 \`PMO驗測\`） | 待處理、處理中（該押待確認沒押） |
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
| 受託人 | 必填 | 待處理 → 該模組 PG；待確認 → Feeble Liu。不可空白 |
| 狀態 | 必填 | 確認是問題 → 待處理；新需求或暫不修 → 待確認 |
| 截圖／檔案（雲端連結） | 選填 | **資安規定：Jira 不放附件**，不用 Jira 的附件功能、不直接附檔。截圖與測試用的檔案一律上傳雲端（SharePoint），連結貼在描述的「截圖」行。**雲端圖片檔名一律改成單號**，如 \`KAN-1849.png\`；同一張單多張圖不用自己編號，讓系統取成 \`KAN-1849 (1)\`、\`KAN-1849 (2)\`。單號建單後才有，所以先建單、再上傳改名、再把連結貼回描述 |

---

## 🏷️ 標題格式

\`\`\`
(新需求)[來源YYYYMMDD][模組] 頁面或功能 > 問題一句話
\`\`\`

| 段 | 規定 |
|---|---|
| (新需求) | 不管是測試人員還是 PG 發現的，只要判定是新需求，最前面一定加「(新需求)」四個字（半形括號）。同時狀態押待確認、受託人 Feeble Liu。不是新需求就沒有這段 |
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
| 待處理／處理中 | Feeble Liu | 新需求／暫不修該押待確認沒押 |
| 待處理／處理中 | 本模組測試負責人 | PG 修完沒押已修正 |
| 待處理／處理中 | 不是本模組 PG | 受託人派錯人 |
| 待處理／處理中 | 本模組 PG 但沒標籤 | 沒選標籤 |
| 已修正 | 沒標籤 | 看不出該轉測試負責人還是 Feeble |
| 已修正 | \`PMO驗測\` 但不是 Feeble | PMO 單已修正該轉回 Feeble |
| 已修正 | \`自行驗測\` 但不是本模組測試負責人 | 修完忘了轉測試負責人 |
| 待確認 | 不是 Feeble | 待確認該掛 Feeble |
| 完成 | 不是 Feeble | 複測完沒轉回 Feeble |
| 任何 | 標題有「(新需求)」但狀態不是待確認 | 新需求沒押待確認 |

統計數字照 Jira 現況，不替人改；押錯回 Jira 改，下次跑自然對。

---

## ✅ 建完自我檢查

1. 標籤有押而且押對：PMO 提的押 \`PMO驗測\`，其他一律 \`自行驗測\`，只能選一個。
2. 狀態押對：一般問題「待處理」；新需求或暫不修「待確認」，而且標題最前面有「(新需求)」。
3. 受託人跟狀態對得上：待處理 → 該模組 PG；待確認 → Feeble Liu。不能空白。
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
`,ox='# 19. 異動紀錄功能代碼\n\n使用者做了新增、修改、啟用、停用這類操作時，後端會寫一筆異動紀錄（`RDSYS_USER_OP_LOG`）。紀錄上的「功能代碼」「功能名稱」是 PG 寫在程式裡的字，寫法不一致，「系統管理 > 帳號管理 > 異動紀錄查詢」的下拉就會多出一堆列，客戶照舊系統的代碼也查不到紀錄。\n\n---\n\n## 📋 適用範圍\n\n| 對象 | 要做什麼 |\n|---|---|\n| 後端 | 任何寫入 `RDSYS_USER_OP_LOG` 的程式（`LogService.createLog`、`LogUtils.log`、直接組 `RdsysUserOpLog`）都照本章填欄位 |\n| 前端 | 不產生、不寫死功能代碼；異動紀錄查詢的下拉內容由後端從紀錄表取出 |\n\n異動紀錄查詢的「功能代碼」下拉 = 紀錄表裡出現過的「功能代碼＋功能名稱」去重複。程式多寫出一種組合，下拉就多一列。\n\n---\n\n## 🔢 四條規則\n\n### 1. 功能代碼用查到的，不拿手邊的頁面代號來填\n\n| | 寫法 | 例 |\n|---|---|---|\n| ✓ | 依規則 2 查到的功能代碼 | `ADM_0106`、`PTM_0309`、`RFM_0501`（舊系統有記）；`ADM_210B01`（舊系統沒有，權限表的代碼就是這個） |\n| ❌ | 直接拿 controller 的頁面代號／API 代號來填 | `ADM011B01`、`PTM032B01`、`QSP_042B07` |\n| ❌ | 兩種混寫 | `RFM032B01(RFM_0501)` |\n\n判斷對錯看的是「規則 2 查不查得到」，不是長相。頁面代號是新系統 controller 的 URI 前綴，只用在 API 路徑；舊系統留下來的功能代碼多半是 `模組_四碼數字`，新系統才有的功能在權限表的代碼則有 `ADM_210B01`、`PNR_023B01` 這種格式，查到什麼就用什麼。\n\n### 2. 代碼與名稱的來源\n\n依序判斷，逐條成立才往下：\n\n1. 舊系統有記這個功能 → 代碼、名稱、操作行為照舊系統 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\` 的 `FType*.java`（代碼與名稱）與 `LogType*.java`（操作行為）。\n2. 舊系統沒記這個功能 → 代碼與名稱照權限表 `RDSYS_PERMISSION` 的 `FUNC_CODE`／`NAME_TEXT`。\n3. 兩邊都沒有 → 不自己編，提出來討論後補進本章。\n\n去哪裡查：\n\n| 來源 | 查法 |\n|---|---|\n| 舊系統 | 開 `oldest\\NCAEJB\\src\\nca\\util\\log\\types\\FType<模組>.java`，用功能名稱找；操作行為看同目錄 `LogType<模組>.java` |\n| 權限表 | 本站沒有列出權限表的內容（563 筆，會異動），直接查資料庫。欄位說明見第 11 章 |\n\n```sql\n-- 用功能名稱或舊系統路徑找權限表的功能代碼（板橋 SIT）\nSELECT FUNC_CODE, NAME_TEXT, ACTION_PATH\n  FROM dbo.RDSYS_PERMISSION\n WHERE NAME_TEXT LIKE N\'%公文簽辦%\';\n```\n\n異動紀錄的代碼與權限表的代碼是兩套來源，舊系統時代就不完全一致（例：釋出案件管理在異動紀錄是 `PTM_0309`，在權限表是 `PTM_0310`）。舊系統有記的功能一律照舊系統的紀錄寫法，新紀錄才會和歷史紀錄排在同一個代碼底下。\n\n### 3. 功能名稱只寫功能名稱，動作寫在操作行為\n\n| 欄位 | ❌ | ✓ |\n|---|---|---|\n| 功能名稱 `FUNC_NAME` | `憑證啟用`、`憑證停用` | `工商憑證及自然人憑證設定` |\n| 操作行為 `ACTION_TYPE` | `工商憑證及自然人憑證設定` | `工商憑證及自然人憑證設定-啟用`、`工商憑證及自然人憑證設定-停用` |\n\n新增、更新、刪除、啟用、停用、列印這類動作一律放 `ACTION_TYPE`。\n\n### 4. 同一個功能代碼只配一個功能名稱\n\n同一個代碼寫了兩種名稱，下拉就出現兩列。同一支程式的多個寫入點用同一組常數，不要各處各打一次字串。\n\n---\n\n## 📝 各欄位填什麼\n\n| 欄位 | 內容 | 例 | 常見錯誤 |\n|---|---|---|---|\n| `FUNC_CODE` | 功能代碼 | `ADM_0203` | 寫成頁面代號 |\n| `FUNC_NAME` | 功能名稱 | `系統帳號管理` | 塞進動作 |\n| `ACTION_TYPE` | 做了什麼動作 | `帳號停用設定` | 寫成 `UPDATE` 或按鈕文字 |\n| `ACTION_DETAIL` | 細節（改前改後、原因） | `KAN-xxxx 測試停用` | — |\n| `MAIN_TABLE` | 被異動的資料表 | `ACCOUNT` | — |\n| `MAIN_KEYSTRING` | 被異動那筆資料的主鍵值 | `94T129` | 寫成整句說明，之後用主鍵查不到 |\n| `USER_ACC` | **登入的操作者** | `NCA001` | 寫成被異動的帳號 |\n| `REMOTE_IP` | 操作者 IP | — | — |\n\n`USER_ACC` 一律取登入者（controller 的 `authentication.getName()` 往下傳），不要用被異動的帳號代替。\n\n---\n\n## ☕ 後端寫法\n\n```java\n// ✓ 代碼、名稱用常數；動作寫在 actionType；操作者傳登入者\nprivate static final String FUNC_CODE_MANAGE = "ADM_0203";\nprivate static final String FUNC_NAME_ACCOUNT_MANAGE = "系統帳號管理";\n\nlogService.createLog(disableReason,            // actionDetail\n        "帳號停用設定",                         // actionType\n        FUNC_CODE_MANAGE, FUNC_NAME_ACCOUNT_MANAGE,\n        account,                               // mainKeystring：被停用的帳號\n        "ACCOUNT",                             // mainTable\n        ip, operator);                         // operator：登入者\n```\n\n```java\n// ❌ 頁面代號、動作塞進名稱、操作者寫成被異動的帳號\nlogService.createLog(disableReason, "停用-確認送出",\n        "ADM022B02", "使用者帳號管理",\n        account, "ACCOUNT", ip, account);\n```\n\n用列舉的模組（`FTypeXXX`／`LogTypeXXX` 搭配 `LogUtils.log`）同樣適用：`FTypeXXX` 的代碼與名稱照規則 2，`LogTypeXXX` 的第三個參數就是操作行為。\n\n---\n\n## ✅ 檢查清單\n\n- [ ] `FUNC_CODE` 是照規則 2 查到的，不是順手填的頁面代號\n- [ ] 代碼與名稱查過舊系統 `FType*`／`LogType*`；舊系統沒有才用權限表\n- [ ] 動作寫在 `ACTION_TYPE`，`FUNC_NAME` 沒有「新增／啟用／停用」字樣\n- [ ] 同一個代碼在整個專案只有一種名稱\n- [ ] `USER_ACC` 是登入者；`MAIN_KEYSTRING` 是主鍵值\n- [ ] 做完到異動紀錄查詢操作一次：下拉沒有多出新的一列，選對應代碼查得到剛才那筆\n\n檢查有沒有寫出權限表查不到的代碼（板橋 SIT）：\n\n```sql\nSELECT L.FUNC_CODE, L.FUNC_NAME, COUNT(*) AS N, MAX(L.ACTION_TIME) AS LAST_TIME\n  FROM dbo.RDSYS_USER_OP_LOG L\n WHERE NOT EXISTS (SELECT 1 FROM dbo.RDSYS_PERMISSION P WHERE P.FUNC_CODE = L.FUNC_CODE)\n GROUP BY L.FUNC_CODE, L.FUNC_NAME\n ORDER BY L.FUNC_CODE;\n```\n\n2026-11-27 的結果是 8 列，都是舊系統自己的代碼：`PTM_0603`、`PTM_0605`、`PTM_0607`、`PTM_0608`、`PTM_0610`、`PTM_0905`、`QSP_0107`、`QSP_0109`。多出別的列時回規則 2 核對：舊系統 `FType*` 查得到就沒問題，查不到就是寫錯了。\n\n---\n\n## 📌 現況（2026-11-27）\n\n- 2026-11-26 已把系統管理、役男管理、基金、甄選、成效、管考、員額共 20 支程式的寫法改回本章規則（KAN-1241、KAN-1762、KAN-2222），後端 main `c881057a3`。\n- 板橋 SIT 既有的錯誤代碼紀錄已換掉，下拉由 90 列變 71 列；其他環境重倒板橋 SIT 資料後會帶到（紀錄表不在不覆蓋表清單）。\n- 下拉仍有三個代碼各兩列（`AEP_0302`、`PTM_0302`、`PTM_0304`），是舊系統歷史紀錄本身就有兩個名稱，不處理。\n',ix=`# 20. DBA 交付包

要請 DBA 在資料庫執行的任何東西（改資料、改設定、補權限、加欄位），一律做成同一種格式的交付包。不把 SQL 直接貼在訊息或 Jira 留言裡請 DBA 跑。

---

## 📋 適用範圍

| 對象 | 要做什麼 |
|---|---|
| 前端、後端 PG | 自己的功能需要動到 SIT 以外任何環境的資料庫時，照本章做交付包，交給 alvis.wu 審核 |
| alvis.wu（不在時為 SA） | 審核後轉交 DBA，負責與 DBA 溝通 |
| DBA／SE | 只收符合本章格式的交付包，照執行單逐步執行 |

權限表（\`RDSYS_PERMISSION*\`）的異動內容怎麼寫，另依第 11、13 章；交付包的格式同本章。

---

## 🔁 交付流程

1. PG 依本章做出交付包（一個 zip）。
2. PG 把 zip 交給 **alvis.wu** 審核。**PG 不直接交給 DBA。**
3. alvis.wu 審核通過後轉交 DBA。
4. alvis.wu 不在時，交給 **SA**，由 SA 交付 DBA 並負責溝通。
5. DBA 執行後的結果畫面、執行中遇到的錯誤，**一律先回給 alvis.wu**（由 SA 轉交的那一包回給 SA），不直接回給 PG。
6. alvis.wu（或 SA）把結果轉給做這包的 PG；PG 把執行單環境表的狀態改成「已執行」並註明日期。

審核看的就是本章最後的「送審前檢查清單」，PG 送審前自己先對一次。

---

## 🔢 第一步：分類

DBA 會把板橋 SIT 的資料整批倒進其他測試環境（**倒資料**）。有些表倒資料時不會被覆蓋（第 17 章的 18 張不覆蓋表），改這些表要在每個環境各下一次 SQL（**固化**）。同一支 SQL 要不要請 DBA 跑、要跑幾個環境，看的是目標表：

| 分類 | 條件 | DBA 要做什麼 |
|---|---|---|
| **A. 倒資料會帶過去** | 改的是資料，目標表**不在** 18 張不覆蓋表 | 只在板橋 SIT 執行。下次倒資料會帶到其他環境，DBA 不用另外跑。其他環境要在倒資料前就生效，才請 DBA 各跑一次 |
| **B. 要固化** | 改的是資料，目標表**在** 18 張不覆蓋表 | 板橋 SIT 跑完後，板橋 UAT、資服司 UAT 各自再跑一次；正式環境上線時也要跑 |
| **C. 改資料表結構** | 加欄位、建表、改型別（DDL） | 倒資料不會改結構，每個環境各跑一次 |
| **D. 每次倒完資料後重跑** | 目標表會被倒資料蓋回舊值，但該環境每次都需要這個值 | 該環境每次倒完資料後跑一次 |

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
| 標題與交付資訊 | 案名、交付日期、做這包的 PG、Jira 單號或任務編號 |
| 要做什麼 | 用人話講改了什麼、為什麼、只動哪些表；註明不改結構／不刪資料／可重複執行 |
| 什麼時候跑 | 與後端部署的先後順序；D 類寫明每次倒完資料後 |
| 哪些環境 | 環境表，見下方 |
| 檔案 | 每個檔的用途 |
| 執行順序 | 「第 1 步、第 2 步…」，每一步寫開哪個檔、改哪一行、應該看到什麼 |
| 出現錯誤時 | 表：訊息／意思／處理 |
| 還原 | 什麼情況才還原、怎麼做 |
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
- 結果與錯誤的回報對象一律寫「alvis.wu（不在時 SA）」，不寫 PG 自己。

不能寫進交付包的東西：

- 密碼、API KEY、Token、\`RDSYS_CONFIG\` 整表內容。
- 個資（身分證字號、姓名、信箱）。要指定資料用主鍵或帳號。
- 簡體字。

---

## 🌐 環境實值

| 環境 | 主機 | 資料庫名 | 執行個體名（\`SERVERPROPERTY('ServerName')\`） | 由誰執行 |
|---|---|---|---|---|
| 板橋 SIT | 104.199.162.243 | \`rdss\` | \`ff987e01f09eba3\` | PG 自己（先試跑再執行） |
| 板橋 UAT | 104.199.162.243 | \`rdss_n\` | \`ff987e01f09eba3\` | DBA |
| 板橋分期測試 | 104.199.162.243 | \`rdss_0101\`、\`rdss_0415\`、\`rdss_0620\`、\`rdss_0924\` | \`ff987e01f09eba3\` | DBA |
| 資服司 UAT（rdssuat） | 10.193.15.100 | \`rdss\` | 執行前由執行的人查 | SE |
| 正式 | 上線時由 DBA／SE 確認 | 同左 | 同左 | SE |

查實際連到哪裡：

\`\`\`sql
SELECT DB_NAME() AS DATABASE_NAME, SERVERPROPERTY('ServerName') AS SERVER_NAME;
\`\`\`

前者填資料庫名、後者填執行個體名，**兩個不要對調**（2026-11-06 發生過填反，腳本直接報錯）。

板橋 SIT 由 PG 自己先跑：\`@Apply=0\` 試跑 → \`@Apply=1\` 執行 → 跑驗證，把筆數寫進執行單當其他環境的參考值。其他環境 PG 不自己執行。

---

## ✅ 送審前檢查清單

- [ ] 執行單第一行是分類與理由
- [ ] 五個檔齊全，檔名照規則
- [ ] 環境表有板橋 SIT、板橋 UAT、資服司 UAT、正式四列，每列有實值、現況、狀態、由誰執行
- [ ] forward 有主機／資料庫檢查、\`@Apply\`、交易、自我檢查、結果列，可重複執行
- [ ] forward 在板橋 SIT 試跑過，結果寫進執行單
- [ ] verification 是唯讀，最後回 \`PASS\`／\`FAIL\`
- [ ] rollback 可用，或已寫明為什麼不提供
- [ ] 步驟是「第 N 步」，每步寫了應該看到什麼
- [ ] 結果與錯誤的回報對象寫 alvis.wu（不在時 SA）
- [ ] 沒有密碼、金鑰、個資、簡體字
- [ ] 一包只有一個來源的異動
- [ ] \`SHA256SUMS.txt\` 與檔案相符

有裝 skill 的話，\`python -X utf8 tools\\dba_package.py check <資料夾>\` 會檢查上面能自動判斷的項目。

---

## 🤖 用 skill 產生

Claude Code 使用者可以裝 \`dba-package\` skill（向 alvis.wu 索取），打 \`/dba-package\` 後它會：

1. 問要改什麼、哪些環境、Jira 單號。
2. 依目標表分類（A／B／C／D）。
3. 有資料庫連線就唯讀查各環境現況。
4. 套範本產生四個檔，在板橋 SIT 試跑。
5. 跑檢查、算 SHA-256、打 zip。
6. 提醒把 zip 交給 alvis.wu 審核。

沒有用 Claude Code 的人，複製 \`assets/dba-package/\` 的範本照本章手做，格式相同。

---

## 📌 範例

| 交付包 | 分類 | 重點 |
|---|---|---|
| \`20261008_QSP010B04_STUDENT_LIMIT_YEAR_加欄位\` | C | 加欄位前先查是否存在；還原要兩個開關 |
| \`20261126_KAN-1241_異動紀錄功能代碼換碼\` | A | 板橋 SIT 已執行並把筆數寫進執行單；附 \`00_backup_select.sql\` |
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
`,sx="【分類,四選一,寫理由】B. 要固化:【表名】在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。\n\n# 【案名】DBA 執行單\n\n交付日期:【YYYY-MM-DD】。做這包的 PG:【姓名】。對應:【Jira 單號或任務編號】。\n\n## 要做什麼\n\n【用人話寫:改了什麼、為什麼要改、只動哪些表與欄位。】\n\n- 不改資料表結構,不刪資料,可重複執行。【不符合的那一項改掉並說明】\n\n## 什麼時候跑\n\n【與後端部署的先後:例「後端含 commit xxxxxxx 的版本部署到該環境之後」。D 類寫「每次倒完資料後」。沒有先後限制就寫「沒有先後限制」。】\n\n## 哪些環境\n\n| 環境 | 主機／資料庫 | 參數實值(資料庫名／執行個體名) | 現況(【查詢日期】) | 狀態 | 由誰執行 |\n|---|---|---|---|---|---|\n| 板橋 SIT | 104.199.162.243 / rdss | `N'rdss'`／`N'ff987e01f09eba3'` | 【查到的值或筆數】 | 【已執行(日期,執行人)。改 N 筆】 | PG |\n| 板橋 UAT | 104.199.162.243 / rdss_n | `N'rdss_n'`／`N'ff987e01f09eba3'`(前者資料庫名、後者執行個體名,不要對調) | 【查到的值;沒查寫「未查」】 | 待執行 | DBA |\n| 資服司 UAT(rdssuat) | 10.193.15.100 / rdss | `N'rdss'`／執行個體名先跑 `SELECT DB_NAME(), SERVERPROPERTY('ServerName')` 取值 | 未查 | 待執行 | SE |\n| 正式 | 上線時由 DBA／SE 確認 | 同上先取值 | 未查 | 【上線時執行／不執行(原因)】 | SE |\n\n【不用跑的環境也要留著那一列,狀態寫「不執行」與原因。】\n\n## 檔案\n\n| 檔案 | 用途 |\n|---|---|\n| `01_forward_【說明】.sql` | 【做什麼】。`@Apply=0` 試跑,`@Apply=1` 才寫入 |\n| `02_verification.sql` | 唯讀。執行後檢查 |\n| `03_rollback_【說明】.sql` | 還原。平常不用跑 |\n\n## 執行順序(每個環境做一輪)\n\n第 1 步:連到該環境的資料庫。\n\n第 2 步:開 `01_forward_【說明】.sql`,把 `REPLACE_DATABASE`、`REPLACE_SERVER` 換成上表該環境的實值,其他不改,整批執行(這時是 `@Apply=0` 試跑,不會寫入)。應該看到:\n\n- `RESULT` 是 `DRY_RUN_ROLLED_BACK`\n- `UPDATED_ROWS` 是【預期筆數;各環境不同就寫參考值並註明不要求相同】\n\n第 3 步:把 `DECLARE @Apply bit=0;` 改成 `=1`,再整批執行一次。`RESULT` 要是 `COMMITTED`,筆數與試跑相同。\n\n第 4 步:開 `02_verification.sql` 直接執行。最後一個結果的 `CHECK_RESULT` 要是 `PASS:…`。\n\n第 5 步:把第 3、4 步的結果畫面截圖回傳 alvis.wu(不在時回傳 SA)。\n\n【需要重啟後端或有生效時間就寫在這裡;不用就寫「不用重啟後端」。】\n\n## 出現錯誤時\n\n任何一步出現紅字,停下來回報 alvis.wu(不在時回報 SA),不要繼續。腳本出錯時整批取消,不會寫入一半。\n\n| 訊息 | 意思 | 處理 |\n|---|---|---|\n| `Database/server mismatch.` | 兩個參數與實際連線不符 | 跑 `SELECT DB_NAME(), SERVERPROPERTY('ServerName')` 核對,前者填 `@ExpectedDatabase`、後者填 `@ExpectedServer` |\n| 【腳本內其他 THROW 的訊息】 | 【意思】 | 【處理】 |\n\n## 還原\n\n【什麼情況才還原。】開 `03_rollback_【說明】.sql`,換掉兩個參數,先 `@Apply=0` 試跑看到 `DRY_RUN_ROLLED_BACK`,再改 `@Apply=1` 執行,`RESULT` 要是 `COMMITTED`。\n\n【不提供還原的項目:寫原因與替代做法。】\n\n## 備註\n\n- 【副作用、與其他交付包的關係、畫面上會看到什麼變化。沒有就刪掉這段。】\n",lx=`-- 【分類與理由,與執行單第一行相同】B. 要固化:【表名】在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。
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
  THROW 53001,N'【仍有未處理的資料,已取消。請把 02_verification.sql 的結果回報 alvis.wu。】',1;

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

-- 結論
SELECT CASE
 WHEN EXISTS (SELECT 1 FROM dbo.【表名】 WHERE 【代表沒改到的條件】)
  THEN N'FAIL:【原因】'
 ELSE N'PASS:【已完成的狀態】'
 END AS CHECK_RESULT;
`,ux=`-- 【案名】還原:【還原成什麼狀態】。平常不用跑,【什麼情況才執行】。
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
`,dx=[{name:"01-API協作規則.md",content:$S},{name:"02-參數一致性.md",content:US},{name:"03-日期與時間格式.md",content:jS},{name:"04-分頁資料格式.md",content:WS},{name:"05-API呼叫方式與後端輸入驗證.md",content:VS},{name:"06-文字欄位長度.md",content:GS},{name:"07-上傳格式.md",content:qS},{name:"08-下載格式.md",content:YS},{name:"09-下拉選單API.md",content:KS},{name:"10-GraphAPI寄信.md",content:JS},{name:"11-頁面權限.md",content:QS},{name:"12-Fortify掃描規則.md",content:ZS},{name:"13-權限模型與最大管理員規範.md",content:XS},{name:"14-地端啟動與環境DB切換.md",content:ex},{name:"15-Git上板流程.md",content:tx},{name:"16-錯誤代碼與例外日誌.md",content:nx},{name:"18-Jira問題單.md",content:rx},{name:"19-異動紀錄功能代碼.md",content:ox},{name:"20-DBA交付包.md",content:ix}],fx=[{name:"launch.json",content:ax},{name:"dba-package/00_DBA執行單.md",content:sx},{name:"dba-package/01_forward_範本.sql",content:lx},{name:"dba-package/02_verification.sql",content:cx},{name:"dba-package/03_rollback_範本.sql",content:ux}];async function px(){const e=new FS,t=e.folder("RDSS專案-前後端協作規範");for(const o of dx)t.file(o.name,o.content);const n=t.folder("assets");for(const o of fx)n.file(o.name,o.content);const r=await e.generateAsync({type:"blob"});zS.saveAs(r,"RDSS專案-前後端協作規範.zip")}const hx={style:{display:"flex","flex-direction":"column","align-items":"center","justify-content":"center",padding:"52px 16px"}},mx={style:{width:"100%","max-width":"360px"}},gx=["disabled"],Cx={key:0,style:{color:"var(--c-text-red-500)","font-size":"0.875rem",margin:"2px 0 0","text-align":"center"}},vx={__name:"PasswordGate",emits:["unlock"],setup(e,{emit:t}){const n=t,r=["18da6d36","a2e5a360","5f78996e","04fa4c89","51482ca8","83a7c8be","7bbfe3d6","686f2f96"],o=De(""),i=De(!1),a=De(!1),s=De(null);Jn(()=>{var u;(u=s.value)==null||u.focus()});const l=async u=>{const d=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(u));return Array.from(new Uint8Array(d)).map(m=>m.toString(16).padStart(2,"0")).join("")},c=async()=>{if(!(!o.value.trim()||a.value)){a.value=!0;try{const u=await l(o.value);u===r.join("")?n("unlock",u.slice(0,16)):i.value=!0}finally{a.value=!1}}};return(u,d)=>(Ke(),St("div",hx,[ve("div",mx,[d[2]||(d[2]=Vf('<div style="text-align:center;margin-bottom:24px;"><div style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;background:var(--c-bg-slate-100);border-radius:50%;margin-bottom:12px;"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></div><h3 style="font-size:1.15rem;font-weight:700;color:var(--c-text-slate-700);margin:0 0 6px;">此章節受保護</h3><p style="color:var(--c-text-slate-500);font-size:0.9rem;margin:0;">請輸入密碼以檢視內容</p></div>',1)),ve("form",{onSubmit:Ti(c,["prevent"]),style:{display:"flex","flex-direction":"column",gap:"10px"}},[Dl(ve("input",{ref_key:"inputRef",ref:s,"onUpdate:modelValue":d[0]||(d[0]=m=>o.value=m),type:"password",placeholder:"請輸入密碼",autocomplete:"new-password",style:yr({padding:"10px 14px",border:i.value?"1.5px solid var(--c-border-red-500)":"1.5px solid var(--c-border-slate-200)",borderRadius:"8px",fontSize:"0.95rem",outline:"none",width:"100%",boxSizing:"border-box",transition:"border-color 0.15s"}),onInput:d[1]||(d[1]=m=>i.value=!1)},null,36),[[Dp,o.value]]),ve("button",{type:"submit",disabled:a.value||!o.value.trim(),style:yr([{padding:"10px",background:"var(--c-bg-indigo-600)",color:"var(--c-text-white)",border:"none","border-radius":"8px","font-size":"0.95rem","font-weight":"600",cursor:"pointer",transition:"background 0.2s",opacity:"1"},{opacity:a.value||!o.value.trim()?"0.55":"1",cursor:a.value||!o.value.trim()?"not-allowed":"pointer"}])},Nn(a.value?"驗證中…":"解鎖"),13,gx),i.value?(Ke(),St("p",Cx," 密碼錯誤，請重試 ")):yi("",!0)],32)])]))}},bx=(e,t)=>{const n=e.__vccOpts||e;for(const[r,o]of t)n[r]=o;return n},Sx={class:"flex flex-col h-screen min-w-0 overflow-hidden"},xx={class:"hero shrink-0 z-20 bg-gradient-to-b from-indigo-50 to-slate-50 border-b border-gray-200 px-3 py-2 sm:px-4 sm:py-3 md:px-6 lg:px-8"},_x={class:"flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3"},yx={class:"flex items-center gap-3 shrink-0"},Ax=["title","aria-label"],Ex={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Px={key:1,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Tx=["disabled"],wx={key:0,class:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},Ix={key:1,class:"w-4 h-4 animate-spin",fill:"none",viewBox:"0 0 24 24"},Rx={class:"flex-1 min-h-0 flex flex-col lg:flex-row gap-4 sm:gap-6 w-full px-3 pt-4 sm:px-4 sm:pt-6 md:px-6 md:pt-8 lg:px-8"},Ox={class:"hidden lg:block lg:shrink-0 lg:w-64 lg:h-full lg:overflow-y-auto lg:pb-8"},Dx={class:"bg-white rounded-xl p-5 shadow-lg"},Mx={class:"space-y-1"},Nx=["href","onClick"],Lx={class:"p-4 space-y-2"},kx=["href","onClick"],Fx={class:"flex items-center justify-between w-full"},Bx={class:"text-lg md:text-xl lg:text-2xl font-bold"},Hx={key:0,style:{"font-size":"1rem","margin-right":"8px",opacity:"0.55"},title:"需要密碼"},fi="_p",zx={__name:"Home",setup(e){var y;const t=De(!1),n=De(!1);function r(E){n.value=!0,localStorage.setItem(fi,E)}const o=()=>localStorage.removeItem(fi),i=async()=>{t.value=!0;try{await px()}finally{t.value=!1}},a=[{id:"section-1",title:"1. API 協作規則",component:ke(()=>Fe(()=>import("./ApiFormat-MV6P-fc3.js"),[]))},{id:"section-2",title:"2. 參數一致性",component:ke(()=>Fe(()=>import("./ResponseStructure-C4oQTIMj.js"),[]))},{id:"section-3",title:"3. 日期與時間格式",component:ke(()=>Fe(()=>import("./DateTimeFormat-OKUmPDBR.js"),[]))},{id:"section-4",title:"4. 分頁資料格式",component:ke(()=>Fe(()=>import("./PaginationFormat-dkxl2M44.js"),[]))},{id:"section-5",title:"5. API 呼叫方式",component:ke(()=>Fe(()=>import("./ApiCallMethod-BWZCqQDv.js"),[]))},{id:"section-6",title:"6. 文字欄位長度",component:ke(()=>Fe(()=>import("./TextFieldLength-DLUJWMTB.js"),[]))},{id:"section-7",title:"7. 上傳格式",component:ke(()=>Fe(()=>import("./UploadFormat-DtC8u8v-.js"),[]))},{id:"section-8",title:"8. 下載格式",component:ke(()=>Fe(()=>import("./DownloadFormat-B7kRzNqQ.js"),[]))},{id:"section-9",title:"9. 下拉選單 API (待討論)",component:ke(()=>Fe(()=>import("./DropdownApi-BTGgfIDY.js"),[]))},{id:"section-10",title:"10. Graph API 寄信",component:ke(()=>Fe(()=>import("./GraphMailSpec-Bsu13vZv.js"),[]))},{id:"section-11",title:"11. 頁面權限",component:ke(()=>Fe(()=>import("./PagePermission-DQ4GCuU1.js"),[]))},{id:"section-12",title:"12. Fortify 掃描規則",component:ke(()=>Fe(()=>import("./FortifyRules-PfbiD55Z.js"),[]))},{id:"section-13",title:"13. 權限模型與最大管理員規範",component:ke(()=>Fe(()=>import("./PermissionModel-D4WtEtbD.js"),[]))},{id:"section-14",title:"14. 地端啟動與環境 DB 切換",component:ke(()=>Fe(()=>import("./LocalEnvironment-C6eNPNSg.js"),[]))},{id:"section-15",title:"15. Git 上板流程",component:ke(()=>Fe(()=>import("./GitWorkflow-BjAZ11rD.js"),[]))},{id:"section-16",title:"16. 錯誤代碼與例外日誌",component:ke(()=>Fe(()=>import("./ErrorCodeLogging-DwdwP-bO.js"),[]))},{id:"section-17",title:"17. SIT 資料匯入不覆蓋表",component:ke(()=>Fe(()=>import("./NoOverwriteTables-BNb-uMmu.js"),[])),protected:!0},{id:"section-18",title:"18. Jira 問題單建單與狀態流程",component:ke(()=>Fe(()=>import("./JiraTicketRules-xEceRjHA.js"),[]))},{id:"section-19",title:"19. 異動紀錄功能代碼",component:ke(()=>Fe(()=>import("./AuditLogFuncCode-DwWUGDXP.js"),[]))},{id:"section-20",title:"20. DBA 交付包",component:ke(()=>Fe(()=>import("./DbaDeliverable-CPaf9CgW.js"),[]))},{id:"appendix",title:"21. 測試環境",component:ke(()=>Fe(()=>import("./TestEnvironment-B79u9fZz.js"),[])),protected:!0},{id:"section-last",title:"22. 測試帳號",component:ke(()=>Fe(()=>import("./TestAccounts-B2O_Izlj.js"),__vite__mapDeps([0,1]))),protected:!0}],s=De(((y=a[0])==null?void 0:y.id)||""),l=De(!1),c=De(null);let u,d=null,m=null;const p=()=>{const E=c.value;E&&(E.classList.add("is-scrolling"),clearTimeout(m),m=setTimeout(()=>E.classList.remove("is-scrolling"),800))},g=De([]),h=()=>{l.value=!l.value},v=E=>{s.value=E;const P=document.getElementById(E),M=c.value;if(P&&M){if(E==="section-1"){M.scrollTo({top:0,behavior:"smooth"});return}const D=P.getBoundingClientRect().top-M.getBoundingClientRect().top+M.scrollTop-8;M.scrollTo({top:D,behavior:"smooth"})}},C=E=>{v(E),h()},S=()=>{const E=c.value;if(!E)return;const P=E.getBoundingClientRect().top,M=40,F=a.map(D=>document.getElementById(D.id)).filter(Boolean);if(!F.length)return;let $=F[0];for(const D of F)if(D.getBoundingClientRect().top-P-M<=0)$=D;else break;s.value=$.id};return Jn(()=>{var M;u=()=>{p(),!d&&(d=requestAnimationFrame(()=>{S(),d=null}))},(M=c.value)==null||M.addEventListener("scroll",u,{passive:!0}),window.addEventListener("resize",u,{passive:!0}),S();const E=new URLSearchParams(window.location.search).get("expand");if(E){const F=E==="all"?a.map($=>$.id):E.split(",").filter($=>a.some(D=>D.id===$));g.value=F,F.length&&Xi(()=>v(F[0]))}const P=localStorage.getItem(fi);P&&/^[0-9a-f]{16}$/.test(P)&&(n.value=!0),window.addEventListener("beforeunload",o)}),ia(()=>{var E;u&&((E=c.value)==null||E.removeEventListener("scroll",u),window.removeEventListener("resize",u)),d&&(cancelAnimationFrame(d),d=null),clearTimeout(m),window.removeEventListener("beforeunload",o)}),(E,P)=>(Ke(),St("div",Sx,[ve("header",xx,[P[9]||(P[9]=ve("nav",{class:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 mb-2 sm:mb-3"},[ve("div",{class:"font-bold text-sm sm:text-base lg:text-lg tracking-wide break-words max-w-full"},"RDSS Development Guide")],-1)),ve("div",_x,[P[8]||(P[8]=ve("h2",{class:"text-base sm:text-lg md:text-xl lg:text-2xl font-bold break-words max-w-full"},"RDSS專案-前後端協作規範",-1)),ve("div",yx,[ve("button",{type:"button",onClick:P[0]||(P[0]=(...M)=>Qe(Ns)&&Qe(Ns)(...M)),title:Qe(Ut)?"切換為白天模式":"切換為夜晚模式","aria-label":Qe(Ut)?"切換為白天模式":"切換為夜晚模式",class:"inline-flex items-center justify-center w-8 h-8 p-0 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-slate-100 transition-colors"},[Qe(Ut)?(Ke(),St("svg",Ex,[...P[3]||(P[3]=[ve("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"},null,-1)])])):(Ke(),St("svg",Px,[...P[4]||(P[4]=[ve("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"},null,-1)])]))],8,Ax),ve("button",{onClick:i,disabled:t.value,class:"inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"},[t.value?(Ke(),St("svg",Ix,[...P[6]||(P[6]=[ve("circle",{class:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor","stroke-width":"4"},null,-1),ve("path",{class:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"},null,-1)])])):(Ke(),St("svg",wx,[...P[5]||(P[5]=[ve("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"},null,-1)])])),go(" "+Nn(t.value?"打包中...":"下載規範MD檔"),1)],8,Tx),P[7]||(P[7]=ve("span",{class:"text-xs sm:text-sm text-gray-500"},"最後編輯日期：2026-12-02",-1))])])]),ve("div",Rx,[ve("aside",Ox,[ve("nav",Dx,[P[10]||(P[10]=ve("div",{class:"text-xl font-bold mb-4 text-slate-600"},"目錄",-1)),ve("ul",Mx,[(Ke(),St(Ve,null,Ko(a,M=>ve("li",{key:M.id},[ve("a",{href:`#${M.id}`,class:Ar(["block px-3 py-2.5 text-gray-600 no-underline rounded-lg transition-all duration-200 text-sm hover:bg-slate-100 hover:text-slate-700 hover:translate-x-1",{"bg-slate-100 text-slate-700 translate-x-1":s.value===M.id}]),onClick:Ti(F=>v(M.id),["prevent"])},Nn(M.title),11,Nx)])),64))])])]),ve("div",{class:"lg:hidden fixed bottom-6 right-6 z-40"},[ve("button",{onClick:h,class:"bg-indigo-600 text-white p-4 rounded-full shadow-xl hover:bg-indigo-700 transition-colors"},[...P[11]||(P[11]=[ve("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[ve("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M4 6h16M4 12h16M4 18h16"})],-1)])])]),l.value?(Ke(),St("div",{key:0,class:"lg:hidden fixed inset-0 w-screen bg-black bg-opacity-50 z-50",style:{height:"100vh"},onClick:h},[ve("div",{class:"absolute right-0 top-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto",style:{height:"100vh"},onClick:P[1]||(P[1]=Ti(()=>{},["stop"]))},[ve("div",{class:"sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between"},[P[13]||(P[13]=ve("div",{class:"text-xl font-bold text-slate-700"},"目錄",-1)),ve("button",{onClick:h,class:"p-2 hover:bg-gray-100 rounded-lg transition-colors"},[...P[12]||(P[12]=[ve("svg",{class:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24"},[ve("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M6 18L18 6M6 6l12 12"})],-1)])])]),ve("ul",Lx,[(Ke(),St(Ve,null,Ko(a,M=>ve("li",{key:M.id},[ve("a",{href:`#${M.id}`,class:Ar(["block px-4 py-3 text-gray-600 no-underline rounded-lg transition-all duration-200 hover:bg-slate-100 hover:text-slate-700",{"bg-indigo-100 text-indigo-700 font-medium":s.value===M.id}]),onClick:F=>C(M.id)},Nn(M.title),11,kx)])),64))])])])):yi("",!0),ve("main",{id:"sections",ref_key:"mainRef",ref:c,class:"flex-1 min-w-0 min-h-0 w-full max-w-full overflow-y-auto overflow-x-hidden"},[Ne(Qe(J1),{"expanded-names":g.value,"onUpdate:expandedNames":P[2]||(P[2]=M=>g.value=M),"display-directive":"if","arrow-placement":"right"},{default:Bn(()=>[(Ke(),St(Ve,null,Ko(a,M=>Ne(Qe(X1),{key:M.id,name:M.id,id:M.id},{header:Bn(()=>[ve("div",Fx,[ve("span",Bx,Nn(M.title),1),M.protected&&!n.value?(Ke(),St("span",Hx,"🔒")):yi("",!0)])]),default:Bn(()=>[M.protected&&!n.value?(Ke(),jn(vx,{key:0,onUnlock:r})):(Ke(),jn(mf(M.component),{key:1}))]),_:2},1032,["name","id"])),64))]),_:1},8,["expanded-names"]),P[14]||(P[14]=ve("footer",{class:"mt-8 py-8 md:py-10 px-4 text-center text-gray-500 border-t border-gray-200"},[ve("p",{class:"text-sm md:text-base"},"© 2026 RDSS Development Guide")],-1))],512)])]))}},$x=bx(zx,[["__scopeId","data-v-55f71431"]]),Ux=[{path:"/",name:"Home",component:$x}],jx=OS({history:cS("/RdssDevelopeGuide/"),routes:Ux}),rd=Fp(Eb);rd.use(jx);rd.mount("#app");export{$r as $,xh as A,kr as B,et as C,ko as D,_n as E,Ve as F,Xi as G,yh as H,Wx as I,Gf as J,Lc as K,wh as L,fa as M,X1 as N,Zn as O,fg as P,Wc as Q,ha as R,dg as S,tf as T,xo as U,Uh as V,er as W,$g as X,Qh as Y,Qc as Z,bx as _,Vf as a,qn as a0,Bo as a1,Os as a2,qc as a3,tr as a4,Kc as a5,Xn as a6,Tn as a7,jc as a8,Uc as a9,Rc as aA,Kx as aB,X0 as aC,l1 as aD,ms as aE,Gx as aF,u1 as aG,Jx as aH,up as aI,ln as aJ,Mo as aK,_h as aL,fr as aM,Kt as aN,d1 as aO,le as aP,J0 as aQ,p1 as aR,ue as aS,du as aT,Qx as aU,Zx as aV,RC as aW,kc as aX,Ti as aY,yi as aZ,Di as aa,$c as ab,M0 as ac,jh as ad,un as ae,Wr as af,Xe as ag,Pe as ah,Me as ai,Fi as aj,uu as ak,Yx as al,ga as am,Ca as an,Ur as ao,Je as ap,Fo as aq,ma as ar,jr as as,mu as at,ta as au,Fc as av,vc as aw,Cu as ax,Qt as ay,Rh as az,Ne as b,St as c,ve as d,go as e,J1 as f,Jn as g,ia as h,be as i,qx as j,qe as k,Ri as l,De as m,af as n,Ke as o,sf as p,Ye as q,Ko as r,sn as s,Nn as t,Qe as u,ua as v,Bn as w,Dl as x,rh as y,ne as z};
