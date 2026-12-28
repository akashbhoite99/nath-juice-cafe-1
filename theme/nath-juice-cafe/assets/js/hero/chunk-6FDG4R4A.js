import{a as Ur,b as fi,f as $b,h as Fa}from"./chunk-GNWUACAG.js";var a_=Ur(gt=>{"use strict";var wm=Symbol.for("react.transitional.element"),ZE=Symbol.for("react.portal"),JE=Symbol.for("react.fragment"),QE=Symbol.for("react.strict_mode"),KE=Symbol.for("react.profiler"),eT=Symbol.for("react.consumer"),tT=Symbol.for("react.context"),nT=Symbol.for("react.forward_ref"),iT=Symbol.for("react.suspense"),rT=Symbol.for("react.memo"),Kb=Symbol.for("react.lazy"),sT=Symbol.for("react.activity"),oT=Symbol.for("react.view_transition"),jb=Symbol.iterator;function aT(n){return n===null||typeof n!="object"?null:(n=jb&&n[jb]||n["@@iterator"],typeof n=="function"?n:null)}var e_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},t_=Object.assign,n_={};function za(n,e,t){this.props=n,this.context=e,this.refs=n_,this.updater=t||e_}za.prototype.isReactComponent={};za.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};za.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function i_(){}i_.prototype=za.prototype;function Em(n,e,t){this.props=n,this.context=e,this.refs=n_,this.updater=t||e_}var Tm=Em.prototype=new i_;Tm.constructor=Em;t_(Tm,za.prototype);Tm.isPureReactComponent=!0;var Zb=Array.isArray;function Mm(){}var tn={H:null,A:null,T:null,S:null},r_=Object.prototype.hasOwnProperty;function Am(n,e,t){var r=t.ref;return{$$typeof:wm,type:n,key:e,ref:r!==void 0?r:null,props:t}}function lT(n,e){return Am(n.type,e,n.props)}function Rm(n){return typeof n=="object"&&n!==null&&n.$$typeof===wm}function uT(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Jb=/\/+/g;function xm(n,e){return typeof n=="object"&&n!==null&&n.key!=null?uT(""+n.key):e.toString(36)}function cT(n){switch(n.status){case"fulfilled":return n.value;case"rejected":throw n.reason;default:switch(typeof n.status=="string"?n.then(Mm,Mm):(n.status="pending",n.then(function(e){n.status==="pending"&&(n.status="fulfilled",n.value=e)},function(e){n.status==="pending"&&(n.status="rejected",n.reason=e)})),n.status){case"fulfilled":return n.value;case"rejected":throw n.reason}}throw n}function Ua(n,e,t,r,o){var a=typeof n;(a==="undefined"||a==="boolean")&&(n=null);var u=!1;if(n===null)u=!0;else switch(a){case"bigint":case"string":case"number":u=!0;break;case"object":switch(n.$$typeof){case wm:case ZE:u=!0;break;case Kb:return u=n._init,Ua(u(n._payload),e,t,r,o)}}if(u)return o=o(n),u=r===""?"."+xm(n,0):r,Zb(o)?(t="",u!=null&&(t=u.replace(Jb,"$&/")+"/"),Ua(o,e,t,"",function(h){return h})):o!=null&&(Rm(o)&&(o=lT(o,t+(o.key==null||n&&n.key===o.key?"":(""+o.key).replace(Jb,"$&/")+"/")+u)),e.push(o)),1;u=0;var f=r===""?".":r+":";if(Zb(n))for(var d=0;d<n.length;d++)r=n[d],a=f+xm(r,d),u+=Ua(r,e,t,a,o);else if(d=aT(n),typeof d=="function")for(n=d.call(n),d=0;!(r=n.next()).done;)r=r.value,a=f+xm(r,d++),u+=Ua(r,e,t,a,o);else if(a==="object"){if(typeof n.then=="function")return Ua(cT(n),e,t,r,o);throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function ff(n,e,t){if(n==null)return n;var r=[],o=0;return Ua(n,r,"","",function(a){return e.call(t,a,o++)}),r}function fT(n){if(n._status===-1){var e=n._result,t=e();t.then(function(r){(n._status===0||n._status===-1)&&(n._status=1,n._result=r,t.status===void 0&&(t.status="fulfilled",t.value=r))},function(r){(n._status===0||n._status===-1)&&(n._status=2,n._result=r,t.status===void 0&&(t.status="rejected",t.reason=r))}),n._status===-1&&(n._status=0,n._result=t)}if(n._status===1)return n._result.default;throw n._result}var Qb=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)};function s_(n){var e=tn.T,t={};t.types=e!==null?e.types:null,tn.T=t;try{var r=n(),o=tn.S;o!==null&&o(t,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(Mm,Qb)}catch(a){Qb(a)}finally{e!==null&&t.types!==null&&(e.types=t.types),tn.T=e}}function o_(n){var e=tn.T;if(e!==null){var t=e.types;t===null?e.types=[n]:t.indexOf(n)===-1&&t.push(n)}else s_(o_.bind(null,n))}var dT={map:ff,forEach:function(n,e,t){ff(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return ff(n,function(){e++}),e},toArray:function(n){return ff(n,function(e){return e})||[]},only:function(n){if(!Rm(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};gt.Activity=sT;gt.Children=dT;gt.Component=za;gt.Fragment=JE;gt.Profiler=KE;gt.PureComponent=Em;gt.StrictMode=QE;gt.Suspense=iT;gt.ViewTransition=oT;gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=tn;gt.__COMPILER_RUNTIME={__proto__:null,c:function(n){return tn.H.useMemoCache(n)}};gt.addTransitionType=o_;gt.cache=function(n){return function(){return n.apply(null,arguments)}};gt.cacheSignal=function(){return null};gt.cloneElement=function(n,e,t){if(n==null)throw Error("The argument must be a React element, but you passed "+n+".");var r=t_({},n.props),o=n.key;if(e!=null)for(a in e.key!==void 0&&(o=""+e.key),e)!r_.call(e,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&e.ref===void 0||(r[a]=e[a]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var u=Array(a),f=0;f<a;f++)u[f]=arguments[f+2];r.children=u}return Am(n.type,o,r)};gt.createContext=function(n){return n={$$typeof:tT,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null},n.Provider=n,n.Consumer={$$typeof:eT,_context:n},n};gt.createElement=function(n,e,t){var r,o={},a=null;if(e!=null)for(r in e.key!==void 0&&(a=""+e.key),e)r_.call(e,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(o[r]=e[r]);var u=arguments.length-2;if(u===1)o.children=t;else if(1<u){for(var f=Array(u),d=0;d<u;d++)f[d]=arguments[d+2];o.children=f}if(n&&n.defaultProps)for(r in u=n.defaultProps,u)o[r]===void 0&&(o[r]=u[r]);return Am(n,a,o)};gt.createRef=function(){return{current:null}};gt.forwardRef=function(n){return{$$typeof:nT,render:n}};gt.isValidElement=Rm;gt.lazy=function(n){return{$$typeof:Kb,_payload:{_status:-1,_result:n},_init:fT}};gt.memo=function(n,e){return{$$typeof:rT,type:n,compare:e===void 0?null:e}};gt.startTransition=s_;gt.unstable_useCacheRefresh=function(){return tn.H.useCacheRefresh()};gt.use=function(n){return tn.H.use(n)};gt.useActionState=function(n,e,t){return tn.H.useActionState(n,e,t)};gt.useCallback=function(n,e){return tn.H.useCallback(n,e)};gt.useContext=function(n){return tn.H.useContext(n)};gt.useDebugValue=function(){};gt.useDeferredValue=function(n,e){return tn.H.useDeferredValue(n,e)};gt.useEffect=function(n,e){return tn.H.useEffect(n,e)};gt.useEffectEvent=function(n){return tn.H.useEffectEvent(n)};gt.useId=function(){return tn.H.useId()};gt.useImperativeHandle=function(n,e,t){return tn.H.useImperativeHandle(n,e,t)};gt.useInsertionEffect=function(n,e){return tn.H.useInsertionEffect(n,e)};gt.useLayoutEffect=function(n,e){return tn.H.useLayoutEffect(n,e)};gt.useMemo=function(n,e){return tn.H.useMemo(n,e)};gt.useOptimistic=function(n,e){return tn.H.useOptimistic(n,e)};gt.useReducer=function(n,e,t){return tn.H.useReducer(n,e,t)};gt.useRef=function(n){return tn.H.useRef(n)};gt.useState=function(n){return tn.H.useState(n)};gt.useSyncExternalStore=function(n,e,t){return tn.H.useSyncExternalStore(n,e,t)};gt.useTransition=function(){return tn.H.useTransition()};gt.version="19.3.1"});var as=Ur((xN,l_)=>{"use strict";l_.exports=a_()});var Px=Ur(bh=>{"use strict";var CP=Symbol.for("react.transitional.element"),PP=Symbol.for("react.fragment");function Cx(n,e,t){var r=null;if(t!==void 0&&(r=""+t),e.key!==void 0&&(r=""+e.key),"key"in e){t={};for(var o in e)o!=="key"&&(t[o]=e[o])}else t=e;return e=t.ref,{$$typeof:CP,type:n,key:r,ref:e!==void 0?e:null,props:t}}bh.Fragment=PP;bh.jsx=Cx;bh.jsxs=Cx});var Qo=Ur((ok,Ix)=>{"use strict";Ix.exports=Px()});var Lx=Ur(Nx=>{"use strict";var Sl=as();function IP(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var NP=typeof Object.is=="function"?Object.is:IP,LP=Sl.useState,DP=Sl.useEffect,kP=Sl.useLayoutEffect,FP=Sl.useDebugValue;function UP(n,e){var t=e(),r=LP({inst:{value:t,getSnapshot:e}}),o=r[0].inst,a=r[1];return kP(function(){o.value=t,o.getSnapshot=e,A0(o)&&a({inst:o})},[n,t,e]),DP(function(){return A0(o)&&a({inst:o}),n(function(){A0(o)&&a({inst:o})})},[n]),FP(t),t}function A0(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!NP(n,t)}catch{return!0}}function zP(n,e){return e()}var OP=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?zP:UP;Nx.useSyncExternalStore=Sl.useSyncExternalStore!==void 0?Sl.useSyncExternalStore:OP});var kx=Ur((lk,Dx)=>{"use strict";Dx.exports=Lx()});var Ux=Ur(Fx=>{"use strict";var _h=as(),BP=kx();function HP(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var VP=typeof Object.is=="function"?Object.is:HP,GP=BP.useSyncExternalStore,WP=_h.useRef,XP=_h.useEffect,qP=_h.useMemo,YP=_h.useDebugValue;Fx.useSyncExternalStoreWithSelector=function(n,e,t,r,o){var a=WP(null);if(a.current===null){var u={hasValue:!1,value:null};a.current=u}else u=a.current;a=qP(function(){function d(y){if(!h){if(h=!0,m=y,y=r(y),o!==void 0&&u.hasValue){var _=u.value;if(o(_,y))return g=_}return g=y}if(_=g,VP(m,y))return _;var w=r(y);return o!==void 0&&o(_,w)?(m=y,_):(m=y,g=w)}var h=!1,m,g,b=t===void 0?null:t;return[function(){return d(e())},b===null?void 0:function(){return d(b())}]},[e,t,r,o]);var f=GP(n,a[0],a[1]);return XP(function(){u.hasValue=!0,u.value=f},[f]),YP(f),f}});var Ox=Ur((ck,zx)=>{"use strict";zx.exports=Ux()});var o1=Ur(ln=>{"use strict";function I0(n,e){var t=n.length;n.push(e);e:for(;0<t;){var r=t-1>>>1,o=n[r];if(0<Sh(o,e))n[r]=e,n[t]=o,t=r;else break e}}function jr(n){return n.length===0?null:n[0]}function Mh(n){if(n.length===0)return null;var e=n[0],t=n.pop();if(t!==e){n[0]=t;e:for(var r=0,o=n.length,a=o>>>1;r<a;){var u=2*(r+1)-1,f=n[u],d=u+1,h=n[d];if(0>Sh(f,t))d<o&&0>Sh(h,f)?(n[r]=h,n[d]=t,r=d):(n[r]=f,n[u]=t,r=u);else if(d<o&&0>Sh(h,t))n[r]=h,n[d]=t,r=d;else break e}}return e}function Sh(n,e){var t=n.sortIndex-e.sortIndex;return t!==0?t:n.id-e.id}ln.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Jx=performance,ln.unstable_now=function(){return Jx.now()}):(R0=Date,Qx=R0.now(),ln.unstable_now=function(){return R0.now()-Qx});var Jx,R0,Qx,Es=[],lo=[],QP=1,or=null,li=3,N0=!1,Ku=!1,ec=!1,L0=!1,t1=typeof setTimeout=="function"?setTimeout:null,n1=typeof clearTimeout=="function"?clearTimeout:null,Kx=typeof setImmediate<"u"?setImmediate:null;function xh(n){for(var e=jr(lo);e!==null;){if(e.callback===null)Mh(lo);else if(e.startTime<=n)Mh(lo),e.sortIndex=e.expirationTime,I0(Es,e);else break;e=jr(lo)}}function D0(n){if(ec=!1,xh(n),!Ku)if(jr(Es)!==null)Ku=!0,Ml||(Ml=!0,xl());else{var e=jr(lo);e!==null&&k0(D0,e.startTime-n)}}var Ml=!1,tc=-1,i1=5,r1=-1;function s1(){return L0?!0:!(ln.unstable_now()-r1<i1)}function C0(){if(L0=!1,Ml){var n=ln.unstable_now();r1=n;var e=!0;try{e:{Ku=!1,ec&&(ec=!1,n1(tc),tc=-1),N0=!0;var t=li;try{t:{for(xh(n),or=jr(Es);or!==null&&!(or.expirationTime>n&&s1());){var r=or.callback;if(typeof r=="function"){or.callback=null,li=or.priorityLevel;var o=r(or.expirationTime<=n);if(n=ln.unstable_now(),typeof o=="function"){or.callback=o,xh(n),e=!0;break t}or===jr(Es)&&Mh(Es),xh(n)}else Mh(Es);or=jr(Es)}if(or!==null)e=!0;else{var a=jr(lo);a!==null&&k0(D0,a.startTime-n),e=!1}}break e}finally{or=null,li=t,N0=!1}e=void 0}}finally{e?xl():Ml=!1}}}var xl;typeof Kx=="function"?xl=function(){Kx(C0)}:typeof MessageChannel<"u"?(P0=new MessageChannel,e1=P0.port2,P0.port1.onmessage=C0,xl=function(){e1.postMessage(null)}):xl=function(){t1(C0,0)};var P0,e1;function k0(n,e){tc=t1(function(){n(ln.unstable_now())},e)}ln.unstable_IdlePriority=5;ln.unstable_ImmediatePriority=1;ln.unstable_LowPriority=4;ln.unstable_NormalPriority=3;ln.unstable_Profiling=null;ln.unstable_UserBlockingPriority=2;ln.unstable_cancelCallback=function(n){n.callback=null};ln.unstable_forceFrameRate=function(n){0>n||125<n?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):i1=0<n?Math.floor(1e3/n):5};ln.unstable_getCurrentPriorityLevel=function(){return li};ln.unstable_next=function(n){switch(li){case 1:case 2:case 3:var e=3;break;default:e=li}var t=li;li=e;try{return n()}finally{li=t}};ln.unstable_requestPaint=function(){L0=!0};ln.unstable_runWithPriority=function(n,e){switch(n){case 1:case 2:case 3:case 4:case 5:break;default:n=3}var t=li;li=n;try{return e()}finally{li=t}};ln.unstable_scheduleCallback=function(n,e,t){var r=ln.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?r+t:r):t=r,n){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=t+o,n={id:QP++,callback:e,priorityLevel:n,startTime:t,expirationTime:o,sortIndex:-1},t>r?(n.sortIndex=t,I0(lo,n),jr(Es)===null&&n===jr(lo)&&(ec?(n1(tc),tc=-1):ec=!0,k0(D0,t-r))):(n.sortIndex=o,I0(Es,n),Ku||N0||(Ku=!0,Ml||(Ml=!0,xl()))),n};ln.unstable_shouldYield=s1;ln.unstable_wrapCallback=function(n){var e=li;return function(){var t=li;li=e;try{return n.apply(this,arguments)}finally{li=t}}}});var F0=Ur((gk,a1)=>{"use strict";a1.exports=o1()});var iS=0,Fg=1,rS=2;var Ug=0,qo=1,ml=2,ro=3,so=0,pi=1,Ln=2,Yo=0,gl=1,zg=2,Og=3,Bg=4,sS=5;var $o=100,oS=101,aS=102,lS=103,uS=104,cS=200,fS=201,dS=202,hS=203,Hg=204,Vg=205,pS=206,mS=207,gS=208,vS=209,yS=210,bS=211,_S=212,SS=213,xS=214,Hf=0,Vf=1,Gf=2,el=3,Wf=4,Xf=5,qf=6,Yf=7,Gg=0,MS=1,wS=2,rr=0,Wg=1,Xg=2,qg=3,Hu=4,Yg=5,$g=6,jg=7,ng="attached",ES="detached",Zg=300,jo=301,vl=302,Ed=303,Td=304,$f=1e3,Or=1001,jf=1002,Vn=1003,TS=1004;var Vu=1005;var hi=1006,Ad=1007;var xs=1008;var oi=1009,Jg=1010,Qg=1011,yl=1012,Rd=1013,xr=1014,Hi=1015,Mr=1016,Cd=1017,Pd=1018,Zo=1020,Kg=35902,e0=35899,t0=1021,n0=1022,wi=1023,ms=1026,Ms=1027,Id=1028,Nd=1029,oo=1030,Ld=1031;var Dd=1033,Gu=33776,Wu=33777,Xu=33778,qu=33779,kd=35840,Fd=35841,Ud=35842,zd=35843,Od=36196,Bd=37492,Hd=37496,Vd=37488,Gd=37489,Yu=37490,Wd=37491,Xd=37808,qd=37809,Yd=37810,$d=37811,jd=37812,Zd=37813,Jd=37814,Qd=37815,Kd=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,sh=36492,oh=36494,ah=36495,lh=36283,uh=36284,$u=36285,ch=36286;var vu=2300,Zf=2301,Of=2302,ig=2303,rg=2400,sg=2401,og=2402,AS=2500;var RS=0,CS=1,PS=2,IS=3200;var fh=0,NS=1,sr="",_n="srgb",Bo="srgb-linear",yu="linear",qt="srgb";var Bf=7680;var LS=519,DS=512,kS=513,FS=514,i0=515,US=516,zS=517,r0=518,s0=519,o0=35044,hT=35048;var a0="300 es",er=2e3,tl=2001;function pT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function OS(){let n=nl("canvas");return n.style.display="block",n}var u_={},il=null;function bu(...n){let e="THREE."+n.shift();il?il("log",e,...n):console.log(e,...n)}function BS(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=BS(n);let e="THREE."+n.shift();if(il)il("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=BS(n);let e="THREE."+n.shift();if(il)il("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oo(...n){let e=n.join(" ");e in u_||(u_[e]=!0,Ze(...n))}function HS(n,e,t){return new Promise(function(r,o){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:r()}}setTimeout(a,t)})}var VS={[Hf]:Hf,[Gf]:qf,[Wf]:Wf,[el]:Xf,[Vf]:Vf,[qf]:Gf,[Yf]:Yf,[Xf]:el},Vr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let o=r[e];if(o!==void 0){let a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let o=r.slice(0);for(let a=0,u=o.length;a<u;a++)o[a].call(this,e);e.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c_=1234567,hu=Math.PI/180,Ho=180/Math.PI;function wr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[r&255]+ti[r>>8&255]+ti[r>>16&255]+ti[r>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function l0(n,e){return(n%e+e)%e}function gT(n,e,t,r,o){return r+(n-e)*(o-r)/(t-e)}function vT(n,e,t){return n!==e?(t-n)/(e-n):0}function pu(n,e,t){return(1-t)*n+t*e}function yT(n,e,t,r){return pu(n,e,1-Math.exp(-t*r))}function bT(n,e=1){return e-Math.abs(l0(n,e*2)-e)}function _T(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ST(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function xT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function MT(n,e){return n+Math.random()*(e-n)}function wT(n){return n*(.5-Math.random())}function ET(n){n!==void 0&&(c_=n);let e=c_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function TT(n){return n*hu}function AT(n){return n*Ho}function RT(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function CT(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function u0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function PT(n,e,t,r,o){let a=Math.cos,u=Math.sin,f=a(t/2),d=u(t/2),h=a((e+r)/2),m=u((e+r)/2),g=a((e-r)/2),b=u((e-r)/2),y=a((r-e)/2),_=u((r-e)/2);switch(o){case"XYX":n.set(f*m,d*g,d*b,f*h);break;case"YZY":n.set(d*b,f*m,d*g,f*h);break;case"ZXZ":n.set(d*g,d*b,f*m,f*h);break;case"XZX":n.set(f*m,d*_,d*y,f*h);break;case"YXY":n.set(d*y,f*m,d*_,f*h);break;case"ZYZ":n.set(d*_,d*y,f*m,f*h);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function dh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function c0(n,e){if(e.constructor===Float32Array)return n;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function f0(n,e){if(e.constructor===Float32Array)return n;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ao={DEG2RAD:hu,RAD2DEG:Ho,generateUUID:wr,clamp:wt,euclideanModulo:l0,mapLinear:gT,inverseLerp:vT,lerp:pu,damp:yT,pingpong:bT,smoothstep:_T,smootherstep:ST,randInt:xT,randFloat:MT,randFloatSpread:wT,seededRandom:ET,degToRad:TT,radToDeg:AT,isPowerOfTwo:RT,ceilPowerOfTwo:CT,floorPowerOfTwo:u0,setQuaternionFromProperEuler:PT,normalize:f0,denormalize:c0},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),o=Math.sin(t),a=this.x-e.x,u=this.y-e.y;return this.x=a*r-u*o+e.x,this.y=a*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,a,u,f){let d=r[o+0],h=r[o+1],m=r[o+2],g=r[o+3],b=a[u+0],y=a[u+1],_=a[u+2],w=a[u+3];if(g!==w||d!==b||h!==y||m!==_){let x=d*b+h*y+m*_+g*w;x<0&&(b=-b,y=-y,_=-_,w=-w,x=-x);let S=1-f;if(x<.9995){let E=Math.acos(x),I=Math.sin(E);S=Math.sin(S*E)/I,f=Math.sin(f*E)/I,d=d*S+b*f,h=h*S+y*f,m=m*S+_*f,g=g*S+w*f}else{d=d*S+b*f,h=h*S+y*f,m=m*S+_*f,g=g*S+w*f;let E=1/Math.sqrt(d*d+h*h+m*m+g*g);d*=E,h*=E,m*=E,g*=E}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,a,u){let f=r[o],d=r[o+1],h=r[o+2],m=r[o+3],g=a[u],b=a[u+1],y=a[u+2],_=a[u+3];return e[t]=f*_+m*g+d*y-h*b,e[t+1]=d*_+m*b+h*g-f*y,e[t+2]=h*_+m*y+f*b-d*g,e[t+3]=m*_-f*g-d*b-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,o=e._y,a=e._z,u=e._order,f=Math.cos,d=Math.sin,h=f(r/2),m=f(o/2),g=f(a/2),b=d(r/2),y=d(o/2),_=d(a/2);switch(u){case"XYZ":this._x=b*m*g+h*y*_,this._y=h*y*g-b*m*_,this._z=h*m*_+b*y*g,this._w=h*m*g-b*y*_;break;case"YXZ":this._x=b*m*g+h*y*_,this._y=h*y*g-b*m*_,this._z=h*m*_-b*y*g,this._w=h*m*g+b*y*_;break;case"ZXY":this._x=b*m*g-h*y*_,this._y=h*y*g+b*m*_,this._z=h*m*_+b*y*g,this._w=h*m*g-b*y*_;break;case"ZYX":this._x=b*m*g-h*y*_,this._y=h*y*g+b*m*_,this._z=h*m*_-b*y*g,this._w=h*m*g+b*y*_;break;case"YZX":this._x=b*m*g+h*y*_,this._y=h*y*g+b*m*_,this._z=h*m*_-b*y*g,this._w=h*m*g-b*y*_;break;case"XZY":this._x=b*m*g-h*y*_,this._y=h*y*g-b*m*_,this._z=h*m*_+b*y*g,this._w=h*m*g+b*y*_;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],o=t[4],a=t[8],u=t[1],f=t[5],d=t[9],h=t[2],m=t[6],g=t[10],b=r+f+g;if(b>0){let y=.5/Math.sqrt(b+1);this._w=.25/y,this._x=(m-d)*y,this._y=(a-h)*y,this._z=(u-o)*y}else if(r>f&&r>g){let y=2*Math.sqrt(1+r-f-g);this._w=(m-d)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(a+h)/y}else if(f>g){let y=2*Math.sqrt(1+f-r-g);this._w=(a-h)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(d+m)/y}else{let y=2*Math.sqrt(1+g-r-f);this._w=(u-o)/y,this._x=(a+h)/y,this._y=(d+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,o=e._y,a=e._z,u=e._w,f=t._x,d=t._y,h=t._z,m=t._w;return this._x=r*m+u*f+o*h-a*d,this._y=o*m+u*d+a*f-r*h,this._z=a*m+u*h+r*d-o*f,this._w=u*m-r*f-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,a=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,a=-a,u=-u,f=-f);let d=1-t;if(f<.9995){let h=Math.acos(f),m=Math.sin(h);d=Math.sin(d*h)/m,t=Math.sin(t*h)/m,this._x=this._x*d+r*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+u*t,this._onChangeCallback()}else this._x=this._x*d+r*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(f_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(f_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*o,this.y=a[1]*t+a[4]*r+a[7]*o,this.z=a[2]*t+a[5]*r+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,o=this.z,a=e.elements,u=1/(a[3]*t+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*o+a[12])*u,this.y=(a[1]*t+a[5]*r+a[9]*o+a[13])*u,this.z=(a[2]*t+a[6]*r+a[10]*o+a[14])*u,this}applyQuaternion(e){let t=this.x,r=this.y,o=this.z,a=e.x,u=e.y,f=e.z,d=e.w,h=2*(u*o-f*r),m=2*(f*t-a*o),g=2*(a*r-u*t);return this.x=t+d*h+u*g-f*m,this.y=r+d*m+f*h-a*g,this.z=o+d*g+a*m-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*o,this.y=a[1]*t+a[5]*r+a[9]*o,this.z=a[2]*t+a[6]*r+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,o=e.y,a=e.z,u=t.x,f=t.y,d=t.z;return this.x=o*d-a*f,this.y=a*u-r*d,this.z=r*f-o*u,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Cm.copy(this).projectOnVector(e),this.sub(Cm)}reflect(e){return this.sub(Cm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cm=new z,f_=new Jn,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,o,a,u,f,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,u,f,d,h)}set(e,t,r,o,a,u,f,d,h){let m=this.elements;return m[0]=e,m[1]=o,m[2]=f,m[3]=t,m[4]=a,m[5]=d,m[6]=r,m[7]=u,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,o=t.elements,a=this.elements,u=r[0],f=r[3],d=r[6],h=r[1],m=r[4],g=r[7],b=r[2],y=r[5],_=r[8],w=o[0],x=o[3],S=o[6],E=o[1],I=o[4],R=o[7],D=o[2],N=o[5],M=o[8];return a[0]=u*w+f*E+d*D,a[3]=u*x+f*I+d*N,a[6]=u*S+f*R+d*M,a[1]=h*w+m*E+g*D,a[4]=h*x+m*I+g*N,a[7]=h*S+m*R+g*M,a[2]=b*w+y*E+_*D,a[5]=b*x+y*I+_*N,a[8]=b*S+y*R+_*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8];return t*u*m-t*f*h-r*a*m+r*f*d+o*a*h-o*u*d}invert(){let e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8],g=m*u-f*h,b=f*d-m*a,y=h*a-u*d,_=t*g+r*b+o*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/_;return e[0]=g*w,e[1]=(o*h-m*r)*w,e[2]=(f*r-o*u)*w,e[3]=b*w,e[4]=(m*t-o*d)*w,e[5]=(o*a-f*t)*w,e[6]=y*w,e[7]=(r*d-h*t)*w,e[8]=(u*t-r*a)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,a,u,f){let d=Math.cos(a),h=Math.sin(a);return this.set(r*d,r*h,-r*(d*u+h*f)+u+e,-o*h,o*d,-o*(-h*u+d*f)+f+t,0,0,1),this}scale(e,t){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pm.makeScale(e,t)),this}rotate(e){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pm.makeRotation(-e)),this}translate(e,t){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pm=new pt,d_=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),h_=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function IT(){let n={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(o,a,u){return this.enabled===!1||a===u||!a||!u||(this.spaces[a].transfer===qt&&(o.r=ps(o.r),o.g=ps(o.g),o.b=ps(o.b)),this.spaces[a].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===qt&&(o.r=Ka(o.r),o.g=Ka(o.g),o.b=Ka(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===sr?yu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[Bo]:{primaries:e,whitePoint:r,transfer:yu,toXYZ:d_,fromXYZ:h_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:r,transfer:qt,toXYZ:d_,fromXYZ:h_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var Pt=IT();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ka(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oa,Jf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Oa===void 0&&(Oa=nl("canvas")),Oa.width=e.width,Oa.height=e.height;let o=Oa.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Oa}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nl("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let o=r.getImageData(0,0,e.width,e.height),a=o.data;for(let u=0;u<a.length;u++)a[u]=ps(a[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ps(t[r]/255)*255):t[r]=ps(t[r]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},NT=0,rl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?a.push(Im(o[u].image)):a.push(Im(o[u]))}else a=Im(o);r.url=a}return t||(e.images[this.uuid]=r),r}};function Im(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var LT=0,Nm=new z,ii=class n extends Vr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,r=Or,o=Or,a=hi,u=xs,f=wi,d=oi,h=n.DEFAULT_ANISOTROPY,m=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=wr(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=u,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nm).x}get height(){return this.source.getSize(Nm).y}get depth(){return this.source.getSize(Nm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $f:e.x=e.x-Math.floor(e.x);break;case Or:e.x=e.x<0?0:1;break;case jf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $f:e.y=e.y-Math.floor(e.y);break;case Or:e.y=e.y<0?0:1;break;case jf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Zg;ii.DEFAULT_ANISOTROPY=1;var jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,o=this.z,a=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*a,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*a,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*a,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,a,d=e.elements,h=d[0],m=d[4],g=d[8],b=d[1],y=d[5],_=d[9],w=d[2],x=d[6],S=d[10];if(Math.abs(m-b)<.01&&Math.abs(g-w)<.01&&Math.abs(_-x)<.01){if(Math.abs(m+b)<.1&&Math.abs(g+w)<.1&&Math.abs(_+x)<.1&&Math.abs(h+y+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,R=(y+1)/2,D=(S+1)/2,N=(m+b)/4,M=(g+w)/4,P=(_+x)/4;return I>R&&I>D?I<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(I),o=N/r,a=M/r):R>D?R<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(R),r=N/o,a=P/o):D<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(D),r=M/a,o=P/a),this.set(r,o,a,t),this}let E=Math.sqrt((x-_)*(x-_)+(g-w)*(g-w)+(b-m)*(b-m));return Math.abs(E)<.001&&(E=1),this.x=(x-_)/E,this.y=(g-w)/E,this.z=(b-m)/E,this.w=Math.acos((h+y+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qf=class extends Vr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let o=r.count;for(let a=0;a<o;a++)this.textures[a]=new ii({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let o=Object.assign({},e.textures[t].image);this.textures[t].source=new rl(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Qf{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},_u=class extends ii{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kf=class extends ii{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,r,o,a,u,f,d,h,m,g,b,y,_,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,u,f,d,h,m,g,b,y,_,w,x)}set(e,t,r,o,a,u,f,d,h,m,g,b,y,_,w,x){let S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=a,S[5]=u,S[9]=f,S[13]=d,S[2]=h,S[6]=m,S[10]=g,S[14]=b,S[3]=y,S[7]=_,S[11]=w,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){let t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,r=e.elements,o=1/Ba.setFromMatrixColumn(e,0).length(),a=1/Ba.setFromMatrixColumn(e,1).length(),u=1/Ba.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*a,t[5]=r[5]*a,t[6]=r[6]*a,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,r=e.x,o=e.y,a=e.z,u=Math.cos(r),f=Math.sin(r),d=Math.cos(o),h=Math.sin(o),m=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){let b=u*m,y=u*g,_=f*m,w=f*g;t[0]=d*m,t[4]=-d*g,t[8]=h,t[1]=y+_*h,t[5]=b-w*h,t[9]=-f*d,t[2]=w-b*h,t[6]=_+y*h,t[10]=u*d}else if(e.order==="YXZ"){let b=d*m,y=d*g,_=h*m,w=h*g;t[0]=b+w*f,t[4]=_*f-y,t[8]=u*h,t[1]=u*g,t[5]=u*m,t[9]=-f,t[2]=y*f-_,t[6]=w+b*f,t[10]=u*d}else if(e.order==="ZXY"){let b=d*m,y=d*g,_=h*m,w=h*g;t[0]=b-w*f,t[4]=-u*g,t[8]=_+y*f,t[1]=y+_*f,t[5]=u*m,t[9]=w-b*f,t[2]=-u*h,t[6]=f,t[10]=u*d}else if(e.order==="ZYX"){let b=u*m,y=u*g,_=f*m,w=f*g;t[0]=d*m,t[4]=_*h-y,t[8]=b*h+w,t[1]=d*g,t[5]=w*h+b,t[9]=y*h-_,t[2]=-h,t[6]=f*d,t[10]=u*d}else if(e.order==="YZX"){let b=u*d,y=u*h,_=f*d,w=f*h;t[0]=d*m,t[4]=w-b*g,t[8]=_*g+y,t[1]=g,t[5]=u*m,t[9]=-f*m,t[2]=-h*m,t[6]=y*g+_,t[10]=b-w*g}else if(e.order==="XZY"){let b=u*d,y=u*h,_=f*d,w=f*h;t[0]=d*m,t[4]=-g,t[8]=h*m,t[1]=b*g+w,t[5]=u*m,t[9]=y*g-_,t[2]=_*g-y,t[6]=f*m,t[10]=w*g+b}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(DT,e,kT)}lookAt(e,t,r){let o=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),qs.crossVectors(r,ki),qs.lengthSq()===0&&(Math.abs(r.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),qs.crossVectors(r,ki)),qs.normalize(),df.crossVectors(ki,qs),o[0]=qs.x,o[4]=df.x,o[8]=ki.x,o[1]=qs.y,o[5]=df.y,o[9]=ki.y,o[2]=qs.z,o[6]=df.z,o[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,o=t.elements,a=this.elements,u=r[0],f=r[4],d=r[8],h=r[12],m=r[1],g=r[5],b=r[9],y=r[13],_=r[2],w=r[6],x=r[10],S=r[14],E=r[3],I=r[7],R=r[11],D=r[15],N=o[0],M=o[4],P=o[8],G=o[12],k=o[1],O=o[5],W=o[9],J=o[13],B=o[2],Y=o[6],se=o[10],q=o[14],ge=o[3],te=o[7],ce=o[11],he=o[15];return a[0]=u*N+f*k+d*B+h*ge,a[4]=u*M+f*O+d*Y+h*te,a[8]=u*P+f*W+d*se+h*ce,a[12]=u*G+f*J+d*q+h*he,a[1]=m*N+g*k+b*B+y*ge,a[5]=m*M+g*O+b*Y+y*te,a[9]=m*P+g*W+b*se+y*ce,a[13]=m*G+g*J+b*q+y*he,a[2]=_*N+w*k+x*B+S*ge,a[6]=_*M+w*O+x*Y+S*te,a[10]=_*P+w*W+x*se+S*ce,a[14]=_*G+w*J+x*q+S*he,a[3]=E*N+I*k+R*B+D*ge,a[7]=E*M+I*O+R*Y+D*te,a[11]=E*P+I*W+R*se+D*ce,a[15]=E*G+I*J+R*q+D*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[4],o=e[8],a=e[12],u=e[1],f=e[5],d=e[9],h=e[13],m=e[2],g=e[6],b=e[10],y=e[14],_=e[3],w=e[7],x=e[11],S=e[15],E=d*y-h*b,I=f*y-h*g,R=f*b-d*g,D=u*y-h*m,N=u*b-d*m,M=u*g-f*m;return t*(w*E-x*I+S*R)-r*(_*E-x*D+S*N)+o*(_*I-w*D+S*M)-a*(_*R-w*N+x*M)}determinantAffine(){let e=this.elements,t=e[0],r=e[4],o=e[8],a=e[1],u=e[5],f=e[9],d=e[2],h=e[6],m=e[10];return t*(u*m-f*h)-r*(a*m-f*d)+o*(a*h-u*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){let e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8],g=e[9],b=e[10],y=e[11],_=e[12],w=e[13],x=e[14],S=e[15],E=t*f-r*u,I=t*d-o*u,R=t*h-a*u,D=r*d-o*f,N=r*h-a*f,M=o*h-a*d,P=m*w-g*_,G=m*x-b*_,k=m*S-y*_,O=g*x-b*w,W=g*S-y*w,J=b*S-y*x,B=E*J-I*W+R*O+D*k-N*G+M*P;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/B;return e[0]=(f*J-d*W+h*O)*Y,e[1]=(o*W-r*J-a*O)*Y,e[2]=(w*M-x*N+S*D)*Y,e[3]=(b*N-g*M-y*D)*Y,e[4]=(d*k-u*J-h*G)*Y,e[5]=(t*J-o*k+a*G)*Y,e[6]=(x*R-_*M-S*I)*Y,e[7]=(m*M-b*R+y*I)*Y,e[8]=(u*W-f*k+h*P)*Y,e[9]=(r*k-t*W-a*P)*Y,e[10]=(_*N-w*R+S*E)*Y,e[11]=(g*R-m*N-y*E)*Y,e[12]=(f*G-u*O-d*P)*Y,e[13]=(t*O-r*G+o*P)*Y,e[14]=(w*I-_*D-x*E)*Y,e[15]=(m*D-g*I+b*E)*Y,this}scale(e){let t=this.elements,r=e.x,o=e.y,a=e.z;return t[0]*=r,t[4]*=o,t[8]*=a,t[1]*=r,t[5]*=o,t[9]*=a,t[2]*=r,t[6]*=o,t[10]*=a,t[3]*=r,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let r=Math.cos(t),o=Math.sin(t),a=1-r,u=e.x,f=e.y,d=e.z,h=a*u,m=a*f;return this.set(h*u+r,h*f-o*d,h*d+o*f,0,h*f+o*d,m*f+r,m*d-o*u,0,h*d-o*f,m*d+o*u,a*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,a,u){return this.set(1,r,a,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){let o=this.elements,a=t._x,u=t._y,f=t._z,d=t._w,h=a+a,m=u+u,g=f+f,b=a*h,y=a*m,_=a*g,w=u*m,x=u*g,S=f*g,E=d*h,I=d*m,R=d*g,D=r.x,N=r.y,M=r.z;return o[0]=(1-(w+S))*D,o[1]=(y+R)*D,o[2]=(_-I)*D,o[3]=0,o[4]=(y-R)*N,o[5]=(1-(b+S))*N,o[6]=(x+E)*N,o[7]=0,o[8]=(_+I)*M,o[9]=(x-E)*M,o[10]=(1-(b+w))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){let o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];let a=this.determinantAffine();if(a===0)return r.set(1,1,1),t.identity(),this;let u=Ba.set(o[0],o[1],o[2]).length(),f=Ba.set(o[4],o[5],o[6]).length(),d=Ba.set(o[8],o[9],o[10]).length();a<0&&(u=-u),vr.copy(this);let h=1/u,m=1/f,g=1/d;return vr.elements[0]*=h,vr.elements[1]*=h,vr.elements[2]*=h,vr.elements[4]*=m,vr.elements[5]*=m,vr.elements[6]*=m,vr.elements[8]*=g,vr.elements[9]*=g,vr.elements[10]*=g,t.setFromRotationMatrix(vr),r.x=u,r.y=f,r.z=d,this}makePerspective(e,t,r,o,a,u,f=er,d=!1){let h=this.elements,m=2*a/(t-e),g=2*a/(r-o),b=(t+e)/(t-e),y=(r+o)/(r-o),_,w;if(d)_=a/(u-a),w=u*a/(u-a);else if(f===er)_=-(u+a)/(u-a),w=-2*u*a/(u-a);else if(f===tl)_=-u/(u-a),w=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=b,h[12]=0,h[1]=0,h[5]=g,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,a,u,f=er,d=!1){let h=this.elements,m=2/(t-e),g=2/(r-o),b=-(t+e)/(t-e),y=-(r+o)/(r-o),_,w;if(d)_=1/(u-a),w=u/(u-a);else if(f===er)_=-2/(u-a),w=-(u+a)/(u-a);else if(f===tl)_=-1/(u-a),w=-a/(u-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=0,h[12]=b,h[1]=0,h[5]=g,h[9]=0,h[13]=y,h[2]=0,h[6]=0,h[10]=_,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}},Ba=new z,vr=new ct,DT=new z(0,0,0),kT=new z(1,1,1),qs=new z,df=new z,ki=new z,p_=new ct,m_=new Jn,ri=class n{constructor(e=0,t=0,r=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){let o=e.elements,a=o[0],u=o[4],f=o[8],d=o[1],h=o[5],m=o[9],g=o[2],b=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(b,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,y),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(wt(b,-1,1)),Math.abs(b)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-wt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(b,y),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(f,y));break;case"XZY":this._z=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(b,h),this._y=Math.atan2(f,a)):(this._x=Math.atan2(-m,y),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return p_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(p_,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return m_.setFromEuler(this),this.setFromQuaternion(m_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},FT=0,g_=new z,Ha=new Jn,ls=new ct,hf=new z,iu=new z,UT=new z,zT=new Jn,v_=new z(1,0,0),y_=new z(0,1,0),b_=new z(0,0,1),__={type:"added"},OT={type:"removed"},Va={type:"childadded",child:null},Lm={type:"childremoved",child:null},Nn=class n extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:FT++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new ri,r=new Jn,o=new z(1,1,1);function a(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(a),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ct},normalMatrix:{value:new pt}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ha.setFromAxisAngle(e,t),this.quaternion.multiply(Ha),this}rotateOnWorldAxis(e,t){return Ha.setFromAxisAngle(e,t),this.quaternion.premultiply(Ha),this}rotateX(e){return this.rotateOnAxis(v_,e)}rotateY(e){return this.rotateOnAxis(y_,e)}rotateZ(e){return this.rotateOnAxis(b_,e)}translateOnAxis(e,t){return g_.copy(e).applyQuaternion(this.quaternion),this.position.add(g_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(v_,e)}translateY(e){return this.translateOnAxis(y_,e)}translateZ(e){return this.translateOnAxis(b_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?hf.copy(e):hf.set(e,t,r);let o=this.parent;this.updateWorldMatrix(!0,!1),iu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(iu,hf,this.up):ls.lookAt(hf,iu,this.up),this.quaternion.setFromRotationMatrix(ls),o&&(ls.extractRotation(o.matrixWorld),Ha.setFromRotationMatrix(ls),this.quaternion.premultiply(Ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(__),Va.child=e,this.dispatchEvent(Va),Va.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(OT),Lm.child=e,this.dispatchEvent(Lm),Lm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(__),Va.child=e,this.dispatchEvent(Va),Va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){let u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);let o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(iu,e,UT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(iu,zT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,r=e.y,o=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*r-a[8]*o,a[13]+=r-a[1]*t-a[5]*r-a[9]*o,a[14]+=o-a[2]*t-a[6]*r-a[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){let o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){let a=this.children;for(let u=0,f=a.length;u<f;u++)a[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){let t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);let f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){let d=f.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){let g=d[h];a(e.shapes,g)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(a(e.materials,this.material[d]));o.material=f}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){let d=this.animations[f];o.animations.push(a(e.animations,d))}}if(t){let f=u(e.geometries),d=u(e.materials),h=u(e.textures),m=u(e.images),g=u(e.shapes),b=u(e.skeletons),y=u(e.animations),_=u(e.nodes);f.length>0&&(r.geometries=f),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),b.length>0&&(r.skeletons=b),y.length>0&&(r.animations=y),_.length>0&&(r.nodes=_)}return r.object=o,r;function u(f){let d=[];for(let h in f){let m=f[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){let o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new z(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zo=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},BT={type:"move"},sl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,a=null,u=null,f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(let w of e.hand.values()){let x=t.getJointPose(w,r),S=this._getHandJoint(h,w);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}let m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],b=m.position.distanceTo(g.position),y=.02,_=.005;h.inputState.pinching&&b>y+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&b<=y-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(BT)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new zo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},GS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},pf={h:0,s:0,l:0};function Dm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Pt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Pt.workingColorSpace){if(e=l0(e,1),t=wt(t,0,1),r=wt(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,u=2*r-a;this.r=Dm(u,a,e+1/3),this.g=Dm(u,a,e),this.b=Dm(u,a,e-1/3)}return Pt.colorSpaceToWorking(this,o),this}setStyle(e,t=_n){function r(a){a!==void 0&&parseFloat(a)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=o[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(a,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let r=GS[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Pt.workingToColorSpace(ni.copy(this),e),Math.round(wt(ni.r*255,0,255))*65536+Math.round(wt(ni.g*255,0,255))*256+Math.round(wt(ni.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(ni.copy(this),t);let r=ni.r,o=ni.g,a=ni.b,u=Math.max(r,o,a),f=Math.min(r,o,a),d,h,m=(f+u)/2;if(f===u)d=0,h=0;else{let g=u-f;switch(h=m<=.5?g/(u+f):g/(2-u-f),u){case r:d=(o-a)/g+(o<a?6:0);break;case o:d=(a-r)/g+2;break;case a:d=(r-o)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=_n){Pt.workingToColorSpace(ni.copy(this),e);let t=ni.r,r=ni.g,o=ni.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Ys),this.setHSL(Ys.h+e,Ys.s+t,Ys.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ys),e.getHSL(pf);let r=pu(Ys.h,pf.h,t),o=pu(Ys.s,pf.s,t),a=pu(Ys.l,pf.l,t);return this.setHSL(r,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*o,this.g=a[1]*t+a[4]*r+a[7]*o,this.b=a[2]*t+a[5]*r+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Je;Je.NAMES=GS;var Su=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yr=new z,us=new z,km=new z,cs=new z,Ga=new z,Wa=new z,S_=new z,Fm=new z,Um=new z,zm=new z,Om=new jt,Bm=new jt,Hm=new jt,Qs=class n{constructor(e=new z,t=new z,r=new z){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),yr.subVectors(e,t),o.cross(yr);let a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,r,o,a){yr.subVectors(o,t),us.subVectors(r,t),km.subVectors(e,t);let u=yr.dot(yr),f=yr.dot(us),d=yr.dot(km),h=us.dot(us),m=us.dot(km),g=u*h-f*f;if(g===0)return a.set(0,0,0),null;let b=1/g,y=(h*d-f*m)*b,_=(u*m-f*d)*b;return a.set(1-y-_,_,y)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,r,o,a,u,f,d){return this.getBarycoord(e,t,r,o,cs)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,cs.x),d.addScaledVector(u,cs.y),d.addScaledVector(f,cs.z),d)}static getInterpolatedAttribute(e,t,r,o,a,u){return Om.setScalar(0),Bm.setScalar(0),Hm.setScalar(0),Om.fromBufferAttribute(e,t),Bm.fromBufferAttribute(e,r),Hm.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Om,a.x),u.addScaledVector(Bm,a.y),u.addScaledVector(Hm,a.z),u}static isFrontFacing(e,t,r,o){return yr.subVectors(r,t),us.subVectors(e,t),yr.cross(us).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yr.subVectors(this.c,this.b),us.subVectors(this.a,this.b),yr.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,a){return n.getInterpolation(e,this.a,this.b,this.c,t,r,o,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,o=this.b,a=this.c,u,f;Ga.subVectors(o,r),Wa.subVectors(a,r),Fm.subVectors(e,r);let d=Ga.dot(Fm),h=Wa.dot(Fm);if(d<=0&&h<=0)return t.copy(r);Um.subVectors(e,o);let m=Ga.dot(Um),g=Wa.dot(Um);if(m>=0&&g<=m)return t.copy(o);let b=d*g-m*h;if(b<=0&&d>=0&&m<=0&&d-m>0)return u=d/(d-m),t.copy(r).addScaledVector(Ga,u);zm.subVectors(e,a);let y=Ga.dot(zm),_=Wa.dot(zm);if(_>=0&&y<=_)return t.copy(a);let w=y*h-d*_;if(w<=0&&h>=0&&_<=0)return f=h/(h-_),t.copy(r).addScaledVector(Wa,f);let x=m*_-y*g;if(x<=0&&g-m>=0&&y-_>=0)return S_.subVectors(a,o),f=(g-m)/(g-m+(y-_)),t.copy(o).addScaledVector(S_,f);let S=1/(x+w+b);return u=w*S,f=b*S,t.copy(r).addScaledVector(Ga,u).addScaledVector(Wa,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(br.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(br.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=br.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=a.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,br):br.fromBufferAttribute(a,u),br.applyMatrix4(e.matrixWorld),this.expandByPoint(br);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mf.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),mf.copy(r.boundingBox)),mf.applyMatrix4(e.matrixWorld),this.union(mf)}let o=e.children;for(let a=0,u=o.length;a<u;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,br),br.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ru),gf.subVectors(this.max,ru),Xa.subVectors(e.a,ru),qa.subVectors(e.b,ru),Ya.subVectors(e.c,ru),$s.subVectors(qa,Xa),js.subVectors(Ya,qa),Do.subVectors(Xa,Ya);let t=[0,-$s.z,$s.y,0,-js.z,js.y,0,-Do.z,Do.y,$s.z,0,-$s.x,js.z,0,-js.x,Do.z,0,-Do.x,-$s.y,$s.x,0,-js.y,js.x,0,-Do.y,Do.x,0];return!Vm(t,Xa,qa,Ya,gf)||(t=[1,0,0,0,1,0,0,0,1],!Vm(t,Xa,qa,Ya,gf))?!1:(vf.crossVectors($s,js),t=[vf.x,vf.y,vf.z],Vm(t,Xa,qa,Ya,gf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,br).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(br).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new z,new z,new z,new z,new z,new z,new z,new z],br=new z,mf=new zi,Xa=new z,qa=new z,Ya=new z,$s=new z,js=new z,Do=new z,ru=new z,gf=new z,vf=new z,ko=new z;function Vm(n,e,t,r,o){for(let a=0,u=n.length-3;a<=u;a+=3){ko.fromArray(n,a);let f=o.x*Math.abs(ko.x)+o.y*Math.abs(ko.y)+o.z*Math.abs(ko.z),d=e.dot(ko),h=t.dot(ko),m=r.dot(ko);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>f)return!1}return!0}var In=new z,yf=new me,HT=0,vn=class extends Vr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:HT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=o0,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=e!==void 0?dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)yf.fromBufferAttribute(this,t),yf.applyMatrix3(e),this.setXY(t,yf.x,yf.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):c0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):f0(e,this.array)}};var xu=class extends vn{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var Mu=class extends vn{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var Dt=class extends vn{constructor(e,t,r){super(new Float32Array(e),t,r)}},VT=new zi,su=new z,Gm=new z,tr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):VT.setFromPoints(e).getCenter(r);let o=0;for(let a=0,u=e.length;a<u;a++)o=Math.max(o,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;su.subVectors(e,this.center);let t=su.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(su,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(su.copy(e.center).add(Gm)),this.expandByPoint(su.copy(e.center).sub(Gm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},GT=0,Ki=new ct,Wm=new Nn,$a=new z,Fi=new zi,ou=new zi,Hn=new z,wn=class n extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GT++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pT(e)?Mu:xu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new pt().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ki.makeRotationFromQuaternion(e),this.applyMatrix4(Ki),this}rotateX(e){return Ki.makeRotationX(e),this.applyMatrix4(Ki),this}rotateY(e){return Ki.makeRotationY(e),this.applyMatrix4(Ki),this}rotateZ(e){return Ki.makeRotationZ(e),this.applyMatrix4(Ki),this}translate(e,t,r){return Ki.makeTranslation(e,t,r),this.applyMatrix4(Ki),this}scale(e,t,r){return Ki.makeScale(e,t,r),this.applyMatrix4(Ki),this}lookAt(e){return Wm.lookAt(e),Wm.updateMatrix(),this.applyMatrix4(Wm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($a).negate(),this.translate($a.x,$a.y,$a.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let o=0,a=e.length;o<a;o++){let u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Dt(r,3))}else{let r=Math.min(e.length,t.count);for(let o=0;o<r;o++){let a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fi.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let r=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let a=0,u=t.length;a<u;a++){let f=t[a];ou.setFromBufferAttribute(f),this.morphTargetsRelative?(Hn.addVectors(Fi.min,ou.min),Fi.expandByPoint(Hn),Hn.addVectors(Fi.max,ou.max),Fi.expandByPoint(Hn)):(Fi.expandByPoint(ou.min),Fi.expandByPoint(ou.max))}Fi.getCenter(r);let o=0;for(let a=0,u=e.count;a<u;a++)Hn.fromBufferAttribute(e,a),o=Math.max(o,r.distanceToSquared(Hn));if(t)for(let a=0,u=t.length;a<u;a++){let f=t[a],d=this.morphTargetsRelative;for(let h=0,m=f.count;h<m;h++)Hn.fromBufferAttribute(f,h),d&&($a.fromBufferAttribute(e,h),Hn.add($a)),o=Math.max(o,r.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,o=t.normal,a=t.uv,u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new vn(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));let f=[],d=[],h=new Uint8Array(r.count);for(let G=0;G<r.count;G++)f[G]=new z,d[G]=new z;let m=new z,g=new z,b=new z,y=new me,_=new me,w=new me,x=new z,S=new z;function E(G,k,O){h[G]=h[k]=h[O]=1,m.fromBufferAttribute(r,G),g.fromBufferAttribute(r,k),b.fromBufferAttribute(r,O),y.fromBufferAttribute(a,G),_.fromBufferAttribute(a,k),w.fromBufferAttribute(a,O),g.sub(m),b.sub(m),_.sub(y),w.sub(y);let W=1/(_.x*w.y-w.x*_.y);isFinite(W)&&(x.copy(g).multiplyScalar(w.y).addScaledVector(b,-_.y).multiplyScalar(W),S.copy(b).multiplyScalar(_.x).addScaledVector(g,-w.x).multiplyScalar(W),f[G].add(x),f[k].add(x),f[O].add(x),d[G].add(S),d[k].add(S),d[O].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let G=0,k=I.length;G<k;++G){let O=I[G],W=O.start,J=O.count;for(let B=W,Y=W+J;B<Y;B+=3)E(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let R=new z,D=new z,N=new z,M=new z;function P(G){N.fromBufferAttribute(o,G),M.copy(N);let k=f[G];R.copy(k),R.sub(N.multiplyScalar(N.dot(k))).normalize(),D.crossVectors(M,k);let W=D.dot(d[G])<0?-1:1;u.setXYZW(G,R.x,R.y,R.z,W)}for(let G=0,k=r.count;G<k;++G)h[G]&&P(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let b=0,y=r.count;b<y;b++)r.setXYZ(b,0,0,0);let o=new z,a=new z,u=new z,f=new z,d=new z,h=new z,m=new z,g=new z;if(e)for(let b=0,y=e.count;b<y;b+=3){let _=e.getX(b+0),w=e.getX(b+1),x=e.getX(b+2);o.fromBufferAttribute(t,_),a.fromBufferAttribute(t,w),u.fromBufferAttribute(t,x),m.subVectors(u,a),g.subVectors(o,a),m.cross(g),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,x),f.add(m),d.add(m),h.add(m),r.setXYZ(_,f.x,f.y,f.z),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(x,h.x,h.y,h.z)}else for(let b=0,y=t.count;b<y;b+=3)o.fromBufferAttribute(t,b+0),a.fromBufferAttribute(t,b+1),u.fromBufferAttribute(t,b+2),m.subVectors(u,a),g.subVectors(o,a),m.cross(g),r.setXYZ(b+0,m.x,m.y,m.z),r.setXYZ(b+1,m.x,m.y,m.z),r.setXYZ(b+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(f,d){let h=f.array,m=f.itemSize,g=f.normalized,b=new h.constructor(d.length*m),y=0,_=0;for(let w=0,x=d.length;w<x;w++){f.isInterleavedBufferAttribute?y=d[w]*f.data.stride+f.offset:y=d[w]*m;for(let S=0;S<m;S++)b[_++]=h[y++]}return new vn(b,m,g)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,r=this.index.array,o=this.attributes;for(let f in o){let d=o[f],h=e(d,r);t.setAttribute(f,h)}let a=this.morphAttributes;for(let f in a){let d=[],h=a[f];for(let m=0,g=h.length;m<g;m++){let b=h[m],y=e(b,r);d.push(y)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let f=0,d=u.length;f<d;f++){let h=u[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let d in r){let h=r[d];e.data.attributes[d]=h.toJSON(e.data)}let o={},a=!1;for(let d in this.morphAttributes){let h=this.morphAttributes[d],m=[];for(let g=0,b=h.length;g<b;g++){let y=h[g];m.push(y.toJSON(e.data))}m.length>0&&(o[d]=m,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));let f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let o=e.attributes;for(let h in o){let m=o[h];this.setAttribute(h,m.clone(t))}let a=e.morphAttributes;for(let h in a){let m=[],g=a[h];for(let b=0,y=g.length;b<y;b++)m.push(g[b].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;let u=e.groups;for(let h=0,m=u.length;h<m;h++){let g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}let f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ed=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=o0,this.updateRanges=[],this.version=0,this.uuid=wr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,a=this.stride;o<a;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=x_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let r=new this.array.constructor(e.arrayBuffers[t]),o=new this.constructor(r,this.stride);return o.setUsage(this.usage),o}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=x_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}};function x_(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=wr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var di=new z,td=class n{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o,this._normalizationScale=e!==void 0?dh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=a,this}clone(e){if(e===void 0){bu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let r=0;r<this.count;r++){let o=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[o+a])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let r=0;r<this.count;r++){let o=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):c0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):f0(e,this.data.array)}},Xm=new z,WT=new z,XT=new pt,_r=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let o=Xm.subVectors(r,t).cross(WT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let o=e.delta(Xm),a=this.normal.dot(o);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let u=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||XT.getNormalMatrix(e),o=this.coplanarPoint(Xm).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qT=0,Gr=class extends Vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qT++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=gl,this.side=so,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hg,this.blendDst=Vg,this.blendEquation=$o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=LS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bf,this.stencilZFail=Bf,this.stencilZPass=Bf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){let u=[];for(let f in a){let d=a[f];delete d.metadata,u.push(d)}return u}if(t){let a=o(e.textures),u=o(e.images);a.length>0&&(r.textures=a),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new _r().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new me().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let o=t.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ds=new z,qm=new z,bf=new z,_f=new z,Ks=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){qm.copy(e).add(t).multiplyScalar(.5),bf.copy(t).sub(e).normalize(),_f.copy(this.origin).sub(qm);let a=e.distanceTo(t)*.5,u=-this.direction.dot(bf),f=_f.dot(this.direction),d=-_f.dot(bf),h=_f.lengthSq(),m=Math.abs(1-u*u),g,b,y,_;if(m>0)if(g=u*d-f,b=u*f-d,_=a*m,g>=0)if(b>=-_)if(b<=_){let w=1/m;g*=w,b*=w,y=g*(g+u*b+2*f)+b*(u*g+b+2*d)+h}else b=a,g=Math.max(0,-(u*b+f)),y=-g*g+b*(b+2*d)+h;else b=-a,g=Math.max(0,-(u*b+f)),y=-g*g+b*(b+2*d)+h;else b<=-_?(g=Math.max(0,-(-u*a+f)),b=g>0?-a:Math.min(Math.max(-a,-d),a),y=-g*g+b*(b+2*d)+h):b<=_?(g=0,b=Math.min(Math.max(-a,-d),a),y=b*(b+2*d)+h):(g=Math.max(0,-(u*a+f)),b=g>0?a:Math.min(Math.max(-a,-d),a),y=-g*g+b*(b+2*d)+h);else b=u>0?-a:a,g=Math.max(0,-(u*b+f)),y=-g*g+b*(b+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(qm).addScaledVector(bf,b),y}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let r=ds.dot(this.direction),o=ds.dot(ds)-r*r,a=e.radius*e.radius;if(o>a)return null;let u=Math.sqrt(a-o),f=r-u,d=r+u;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,a,u,f,d,h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,b=this.origin;return h>=0?(r=(e.min.x-b.x)*h,o=(e.max.x-b.x)*h):(r=(e.max.x-b.x)*h,o=(e.min.x-b.x)*h),m>=0?(a=(e.min.y-b.y)*m,u=(e.max.y-b.y)*m):(a=(e.max.y-b.y)*m,u=(e.min.y-b.y)*m),r>u||a>o||((a>r||isNaN(r))&&(r=a),(u<o||isNaN(o))&&(o=u),g>=0?(f=(e.min.z-b.z)*g,d=(e.max.z-b.z)*g):(f=(e.max.z-b.z)*g,d=(e.min.z-b.z)*g),r>d||f>o)||((f>r||r!==r)&&(r=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,r,o,a){let u=this.origin,f=this.direction,d=f.x,h=f.y,m=f.z,g=e.x-u.x,b=e.y-u.y,y=e.z-u.z,_=t.x-u.x,w=t.y-u.y,x=t.z-u.z,S=r.x-u.x,E=r.y-u.y,I=r.z-u.z,R=Math.abs(d),D=Math.abs(h),N=Math.abs(m),M,P,G,k,O,W,J,B,Y,se,q,ge;if(R>=D&&R>=N?(G=d,W=g,Y=_,ge=S,d>=0?(M=h,P=m,k=b,O=y,J=w,B=x,se=E,q=I):(M=m,P=h,k=y,O=b,J=x,B=w,se=I,q=E)):D>=N?(G=h,W=b,Y=w,ge=E,h>=0?(M=m,P=d,k=y,O=g,J=x,B=_,se=I,q=S):(M=d,P=m,k=g,O=y,J=_,B=x,se=S,q=I)):(G=m,W=y,Y=x,ge=I,m>=0?(M=d,P=h,k=g,O=b,J=_,B=w,se=S,q=E):(M=h,P=d,k=b,O=g,J=w,B=_,se=E,q=S)),G===0)return null;let te=M/G,ce=P/G,he=1/G,Ve=k-te*W,Ye=O-ce*W,ie=J-te*Y,De=B-ce*Y,Be=se-te*ge,Ke=q-ce*ge,ke=Be*De-Ke*ie,Qe=Ve*Ke-Ye*Be,Ot=ie*Ye-De*Ve;if(o){if(ke<0||Qe<0||Ot<0)return null}else if((ke<0||Qe<0||Ot<0)&&(ke>0||Qe>0||Ot>0))return null;let nt=ke+Qe+Ot;if(nt===0)return null;let vt=he*(ke*W+Qe*Y+Ot*ge);return(nt>0?vt<0:vt>0)?null:this.at(vt/nt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nd=class extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Gg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},M_=new ct,Fo=new Ks,Sf=new tr,w_=new z,xf=new z,Mf=new z,wf=new z,Ym=new z,Ef=new z,E_=new z,Tf=new z,Oi=class extends Nn{constructor(e=new wn,t=new nd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}getVertexPosition(e,t){let r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);let f=this.morphTargetInfluences;if(a&&f){Ef.set(0,0,0);for(let d=0,h=a.length;d<h;d++){let m=f[d],g=a[d];m!==0&&(Ym.fromBufferAttribute(g,e),u?Ef.addScaledVector(Ym,m):Ef.addScaledVector(Ym.sub(t),m))}t.add(Ef)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Sf.copy(r.boundingSphere),Sf.applyMatrix4(a),Fo.copy(e.ray).recast(e.near),!(Sf.containsPoint(Fo.origin)===!1&&(Fo.intersectSphere(Sf,w_)===null||Fo.origin.distanceToSquared(w_)>(e.far-e.near)**2))&&(M_.copy(a).invert(),Fo.copy(e.ray).applyMatrix4(M_),!(r.boundingBox!==null&&Fo.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Fo)))}_computeIntersections(e,t,r){let o,a=this.geometry,u=this.material,f=a.index,d=a.attributes.position,h=a.attributes.uv,m=a.attributes.uv1,g=a.attributes.normal,b=a.groups,y=a.drawRange;if(f!==null)if(Array.isArray(u))for(let _=0,w=b.length;_<w;_++){let x=b[_],S=u[x.materialIndex],E=Math.max(x.start,y.start),I=Math.min(f.count,Math.min(x.start+x.count,y.start+y.count));for(let R=E,D=I;R<D;R+=3){let N=f.getX(R),M=f.getX(R+1),P=f.getX(R+2);o=Af(this,S,e,r,h,m,g,N,M,P),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{let _=Math.max(0,y.start),w=Math.min(f.count,y.start+y.count);for(let x=_,S=w;x<S;x+=3){let E=f.getX(x),I=f.getX(x+1),R=f.getX(x+2);o=Af(this,u,e,r,h,m,g,E,I,R),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let _=0,w=b.length;_<w;_++){let x=b[_],S=u[x.materialIndex],E=Math.max(x.start,y.start),I=Math.min(d.count,Math.min(x.start+x.count,y.start+y.count));for(let R=E,D=I;R<D;R+=3){let N=R,M=R+1,P=R+2;o=Af(this,S,e,r,h,m,g,N,M,P),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{let _=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let x=_,S=w;x<S;x+=3){let E=x,I=x+1,R=x+2;o=Af(this,u,e,r,h,m,g,E,I,R),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}};function YT(n,e,t,r,o,a,u,f){let d;if(e.side===pi?d=r.intersectTriangle(u,a,o,!0,f):d=r.intersectTriangle(o,a,u,e.side===so,f),d===null)return null;Tf.copy(f),Tf.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Tf);return h<t.near||h>t.far?null:{distance:h,point:Tf.clone(),object:n}}function Af(n,e,t,r,o,a,u,f,d,h){n.getVertexPosition(f,xf),n.getVertexPosition(d,Mf),n.getVertexPosition(h,wf);let m=YT(n,e,t,r,xf,Mf,wf,E_);if(m){let g=new z;Qs.getBarycoord(E_,xf,Mf,wf,g),o&&(m.uv=Qs.getInterpolatedAttribute(o,f,d,h,g,new me)),a&&(m.uv1=Qs.getInterpolatedAttribute(a,f,d,h,g,new me)),u&&(m.normal=Qs.getInterpolatedAttribute(u,f,d,h,g,new z),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));let b={a:f,b:d,c:h,normal:new z,materialIndex:0};Qs.getNormal(xf,Mf,wf,b.normal),m.face=b,m.barycoord=g}return m}var au=new jt,T_=new jt,A_=new jt,$T=new jt,R_=new ct,Rf=new z,$m=new tr,C_=new ct,jm=new Ks,ag=class extends Oi{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ng,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,Rf),this.boundingBox.expandByPoint(Rf)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tr),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,Rf),this.boundingSphere.expandByPoint(Rf)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let r=this.material,o=this.matrixWorld;r!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$m.copy(this.boundingSphere),$m.applyMatrix4(o),e.ray.intersectsSphere($m)!==!1&&(C_.copy(o).invert(),jm.copy(e.ray).applyMatrix4(C_),!(this.boundingBox!==null&&jm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jm)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new jt,t=this.geometry.attributes.skinWeight;for(let r=0,o=t.count;r<o;r++){e.fromBufferAttribute(t,r);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(r,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ng?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ES?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let r=this.skeleton,o=this.geometry;T_.fromBufferAttribute(o.attributes.skinIndex,e),A_.fromBufferAttribute(o.attributes.skinWeight,e),t.isVector4?(au.copy(t),t.set(0,0,0,0)):(au.set(t.x,t.y,t.z,1),t.set(0,0,0)),au.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let u=A_.getComponent(a);if(u!==0){let f=T_.getComponent(a);R_.multiplyMatrices(r.bones[f].matrixWorld,r.boneInverses[f]),t.addScaledVector($T.copy(au).applyMatrix4(R_),u)}}return t.isVector4&&(t.w=au.w),t.applyMatrix4(this.bindMatrixInverse)}},id=class extends Nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ol=class extends ii{constructor(e=null,t=1,r=1,o,a,u,f,d,h=Vn,m=Vn,g,b){super(null,u,f,d,h,m,o,a,g,b),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},P_=new ct,jT=new ct,lg=class n{constructor(e=[],t=[]){this.uuid=wr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,o=this.bones.length;r<o;r++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let r=new ct;this.bones[e]&&r.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let r=this.bones[e];r&&r.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let r=this.bones[e];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let e=this.bones,t=this.boneInverses,r=this.boneMatrices,o=this.boneTexture;for(let a=0,u=e.length;a<u;a++){let f=e[a]?e[a].matrixWorld:jT;P_.multiplyMatrices(f,t[a]),P_.toArray(r,a*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let r=new ol(t,e,e,wi,Hi);return r.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=r,this}getBoneByName(e){for(let t=0,r=this.bones.length;t<r;t++){let o=this.bones[t];if(o.name===e)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let r=0,o=e.bones.length;r<o;r++){let a=e.bones[r],u=t[a];u===void 0&&(Ze("Skeleton: No bone found with UUID:",a),u=new id),this.bones.push(u),this.boneInverses.push(new ct().fromArray(e.boneInverses[r]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,r=this.boneInverses;for(let o=0,a=t.length;o<a;o++){let u=t[o];e.bones.push(u.uuid);let f=r[o];e.boneInverses.push(f.toArray())}return e}},al=class extends vn{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ja=new ct,I_=new ct,Cf=[],N_=new zi,ZT=new ct,lu=new Oi,uu=new tr,ug=class extends Oi{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new al(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,ZT)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,ja),N_.copy(e.boundingBox).applyMatrix4(ja),this.boundingBox.union(N_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,ja),uu.copy(e.boundingSphere).applyMatrix4(ja),this.boundingSphere.union(uu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,a=r.length+1,u=e*a+1;for(let f=0;f<r.length;f++)r[f]=o[u+f]}raycast(e,t){let r=this.matrixWorld,o=this.count;if(lu.geometry=this.geometry,lu.material=this.material,lu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(r),e.ray.intersectsSphere(uu)!==!1))for(let a=0;a<o;a++){this.getMatrixAt(a,ja),I_.multiplyMatrices(r,ja),lu.matrixWorld=I_,lu.raycast(e,Cf);for(let u=0,f=Cf.length;u<f;u++){let d=Cf[u];d.instanceId=a,d.object=this,t.push(d)}Cf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new al(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(o*this.count),o,this.count,Id,Hi));let a=this.morphTexture.source.data.data,u=0;for(let h=0;h<r.length;h++)u+=r[h];let f=this.geometry.morphTargetsRelative?1:1-u,d=o*e;return a[d]=f,a.set(r,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uo=new tr,JT=new me(.5,.5),Pf=new z,eo=class{constructor(e=new _r,t=new _r,r=new _r,o=new _r,a=new _r,u=new _r){this.planes=[e,t,r,o,a,u]}set(e,t,r,o,a,u){let f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(a),f[5].copy(u),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=er,r=!1){let o=this.planes,a=e.elements,u=a[0],f=a[1],d=a[2],h=a[3],m=a[4],g=a[5],b=a[6],y=a[7],_=a[8],w=a[9],x=a[10],S=a[11],E=a[12],I=a[13],R=a[14],D=a[15];if(o[0].setComponents(h-u,y-m,S-_,D-E).normalize(),o[1].setComponents(h+u,y+m,S+_,D+E).normalize(),o[2].setComponents(h+f,y+g,S+w,D+I).normalize(),o[3].setComponents(h-f,y-g,S-w,D-I).normalize(),r)o[4].setComponents(d,b,x,R).normalize(),o[5].setComponents(h-d,y-b,S-x,D-R).normalize();else if(o[4].setComponents(h-d,y-b,S-x,D-R).normalize(),t===er)o[5].setComponents(h+d,y+b,S+x,D+R).normalize();else if(t===tl)o[5].setComponents(d,b,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Uo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Uo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Uo)}intersectsSprite(e){Uo.center.set(0,0,0);let t=JT.distanceTo(e.center);return Uo.radius=.7071067811865476+t,Uo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Uo)}intersectsSphere(e){let t=this.planes,r=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let o=t[r];if(Pf.x=o.normal.x>0?e.max.x:e.min.x,Pf.y=o.normal.y>0?e.max.y:e.min.y,Pf.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Pf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},L_=new ct,rd=class n{constructor(){this.coordinateSystem=er,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){let a=t[o];L_.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r[o]===void 0&&(r[o]=new eo),r[o].setFromProjectionMatrix(L_,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new eo),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new n().copy(this)}};var sd=class extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},od=new z,ad=new z,D_=new ct,cu=new Ks,If=new tr,Zm=new z,k_=new z,wu=class extends Nn{constructor(e=new wn,t=new sd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let o=1,a=t.count;o<a;o++)od.fromBufferAttribute(t,o-1),ad.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=od.distanceTo(ad);e.setAttribute("lineDistance",new Dt(r,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,o=this.matrixWorld,a=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),If.copy(r.boundingSphere),If.applyMatrix4(o),If.radius+=a,e.ray.intersectsSphere(If)===!1)return;D_.copy(o).invert(),cu.copy(e.ray).applyMatrix4(D_);let f=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=this.isLineSegments?2:1,m=r.index,b=r.attributes.position;if(m!==null){let y=Math.max(0,u.start),_=Math.min(m.count,u.start+u.count);for(let w=y,x=_-1;w<x;w+=h){let S=m.getX(w),E=m.getX(w+1),I=Nf(this,e,cu,d,S,E,w);I&&t.push(I)}if(this.isLineLoop){let w=m.getX(_-1),x=m.getX(y),S=Nf(this,e,cu,d,w,x,_-1);S&&t.push(S)}}else{let y=Math.max(0,u.start),_=Math.min(b.count,u.start+u.count);for(let w=y,x=_-1;w<x;w+=h){let S=Nf(this,e,cu,d,w,w+1,w);S&&t.push(S)}if(this.isLineLoop){let w=Nf(this,e,cu,d,_-1,y,_-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}};function Nf(n,e,t,r,o,a,u){let f=n.geometry.attributes.position;if(od.fromBufferAttribute(f,o),ad.fromBufferAttribute(f,a),t.distanceSqToSegment(od,ad,Zm,k_)>r)return;Zm.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Zm);if(!(h<e.near||h>e.far))return{distance:h,point:k_.clone().applyMatrix4(n.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:n}}var F_=new z,U_=new z,cg=class extends wu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let o=0,a=t.count;o<a;o+=2)F_.fromBufferAttribute(t,o),U_.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+F_.distanceTo(U_);e.setAttribute("lineDistance",new Dt(r,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fg=class extends wu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ld=class extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},z_=new ct,dg=new Ks,Lf=new tr,Df=new z,hg=class extends Nn{constructor(e=new wn,t=new ld){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,o=this.matrixWorld,a=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Lf.copy(r.boundingSphere),Lf.applyMatrix4(o),Lf.radius+=a,e.ray.intersectsSphere(Lf)===!1)return;z_.copy(o).invert(),dg.copy(e.ray).applyMatrix4(z_);let f=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=r.index,g=r.attributes.position;if(h!==null){let b=Math.max(0,u.start),y=Math.min(h.count,u.start+u.count);for(let _=b,w=y;_<w;_++){let x=h.getX(_);Df.fromBufferAttribute(g,x),O_(Df,x,d,o,e,t,this)}}else{let b=Math.max(0,u.start),y=Math.min(g.count,u.start+u.count);for(let _=b,w=y;_<w;_++)Df.fromBufferAttribute(g,_),O_(Df,_,d,o,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}};function O_(n,e,t,r,o,a,u){let f=dg.distanceSqToPoint(n);if(f<t){let d=new z;dg.closestPointToPoint(n,d),d.applyMatrix4(r);let h=o.ray.origin.distanceTo(d);if(h<o.near||h>o.far)return;a.push({distance:h,distanceToRay:Math.sqrt(f),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}var Eu=class extends ii{constructor(e=[],t=jo,r,o,a,u,f,d,h,m){super(e,t,r,o,a,u,f,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wr=class extends ii{constructor(e,t,r,o,a,u,f,d,h){super(e,t,r,o,a,u,f,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends ii{constructor(e,t,r=xr,o,a,u,f=Vn,d=Vn,h,m=ms,g=1){if(m!==ms&&m!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let b={width:e,height:t,depth:g};super(b,o,a,u,f,d,m,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tu=class extends vs{constructor(e,t=xr,r=jo,o,a,u=Vn,f=Vn,d,h=ms){let m={width:e,height:e,depth:1},g=[m,m,m,m,m,m];super(e,e,t,r,o,a,u,f,d,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Au=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},to=class n extends wn{constructor(e=1,t=1,r=1,o=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:a,depthSegments:u};let f=this;o=Math.floor(o),a=Math.floor(a),u=Math.floor(u);let d=[],h=[],m=[],g=[],b=0,y=0;_("z","y","x",-1,-1,r,t,e,u,a,0),_("z","y","x",1,-1,r,t,-e,u,a,1),_("x","z","y",1,1,e,r,t,o,u,2),_("x","z","y",1,-1,e,r,-t,o,u,3),_("x","y","z",1,-1,e,t,r,o,a,4),_("x","y","z",-1,-1,e,t,-r,o,a,5),this.setIndex(d),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(m,3)),this.setAttribute("uv",new Dt(g,2));function _(w,x,S,E,I,R,D,N,M,P,G){let k=R/M,O=D/P,W=R/2,J=D/2,B=N/2,Y=M+1,se=P+1,q=0,ge=0,te=new z;for(let ce=0;ce<se;ce++){let he=ce*O-J;for(let Ve=0;Ve<Y;Ve++){let Ye=Ve*k-W;te[w]=Ye*E,te[x]=he*I,te[S]=B,h.push(te.x,te.y,te.z),te[w]=0,te[x]=0,te[S]=N>0?1:-1,m.push(te.x,te.y,te.z),g.push(Ve/M),g.push(1-ce/P),q+=1}}for(let ce=0;ce<P;ce++)for(let he=0;he<M;he++){let Ve=b+he+Y*ce,Ye=b+he+Y*(ce+1),ie=b+(he+1)+Y*(ce+1),De=b+(he+1)+Y*ce;d.push(Ve,Ye,De),d.push(Ye,ie,De),ge+=6}f.addGroup(y,ge,G),y+=ge,b+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pg=class n extends wn{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);let a=[],u=[],f=[],d=[],h=new z,m=new me;u.push(0,0,0),f.push(0,0,1),d.push(.5,.5);for(let g=0,b=3;g<=t;g++,b+=3){let y=r+g/t*o;h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.push(h.x,h.y,h.z),f.push(0,0,1),m.x=(u[b]/e+1)/2,m.y=(u[b+1]/e+1)/2,d.push(m.x,m.y)}for(let g=1;g<=t;g++)a.push(g,g+1,0);this.setIndex(a),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xr=class n extends wn{constructor(e=1,t=1,r=1,o=32,a=1,u=!1,f=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:a,openEnded:u,thetaStart:f,thetaLength:d};let h=this;o=Math.floor(o),a=Math.floor(a);let m=[],g=[],b=[],y=[],_=0,w=[],x=r/2,S=0;E(),u===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(m),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(b,3)),this.setAttribute("uv",new Dt(y,2));function E(){let R=new z,D=new z,N=0,M=(t-e)/r;for(let P=0;P<=a;P++){let G=[],k=P/a,O=k*(t-e)+e;for(let W=0;W<=o;W++){let J=W/o,B=J*d+f,Y=Math.sin(B),se=Math.cos(B);D.x=O*Y,D.y=-k*r+x,D.z=O*se,g.push(D.x,D.y,D.z),R.set(Y,M,se).normalize(),b.push(R.x,R.y,R.z),y.push(J,1-k),G.push(_++)}w.push(G)}for(let P=0;P<o;P++)for(let G=0;G<a;G++){let k=w[G][P],O=w[G+1][P],W=w[G+1][P+1],J=w[G][P+1];(e>0||G!==0)&&(m.push(k,O,J),N+=3),(t>0||G!==a-1)&&(m.push(O,W,J),N+=3)}h.addGroup(S,N,0),S+=N}function I(R){let D=_,N=new me,M=new z,P=0,G=R===!0?e:t,k=R===!0?1:-1;for(let W=1;W<=o;W++)g.push(0,x*k,0),b.push(0,k,0),y.push(.5,.5),_++;let O=_;for(let W=0;W<=o;W++){let B=W/o*d+f,Y=Math.cos(B),se=Math.sin(B);M.x=G*se,M.y=x*k,M.z=G*Y,g.push(M.x,M.y,M.z),b.push(0,k,0),N.x=Y*.5+.5,N.y=se*.5*k+.5,y.push(N.x,N.y),_++}for(let W=0;W<o;W++){let J=D+W,B=O+W;R===!0?m.push(B,B+1,J):m.push(B+1,B,J),P+=3}h.addGroup(S,P,R===!0?1:2),S+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,o=this.getPoint(0),a=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),a+=r.distanceTo(o),t.push(a),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),o=0,a=r.length,u;t?u=t:u=e*r[a-1];let f=0,d=a-1,h;for(;f<=d;)if(o=Math.floor(f+(d-f)/2),h=r[o]-u,h<0)f=o+1;else if(h>0)d=o-1;else{d=o;break}if(o=d,r[o]===u)return o/(a-1);let m=r[o],b=r[o+1]-m,y=(u-m)/b;return(o+y)/(a-1)}getTangent(e,t){let o=e-1e-4,a=e+1e-4;o<0&&(o=0),a>1&&(a=1);let u=this.getPoint(o),f=this.getPoint(a),d=t||(u.isVector2?new me:new z);return d.copy(f).sub(u).normalize(),d}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new z,o=[],a=[],u=[],f=new z,d=new ct;for(let y=0;y<=e;y++){let _=y/e;o[y]=this.getTangentAt(_,new z)}a[0]=new z,u[0]=new z;let h=Number.MAX_VALUE,m=Math.abs(o[0].x),g=Math.abs(o[0].y),b=Math.abs(o[0].z);m<=h&&(h=m,r.set(1,0,0)),g<=h&&(h=g,r.set(0,1,0)),b<=h&&r.set(0,0,1),f.crossVectors(o[0],r).normalize(),a[0].crossVectors(o[0],f),u[0].crossVectors(o[0],a[0]);for(let y=1;y<=e;y++){if(a[y]=a[y-1].clone(),u[y]=u[y-1].clone(),f.crossVectors(o[y-1],o[y]),f.length()>Number.EPSILON){f.normalize();let _=Math.acos(wt(o[y-1].dot(o[y]),-1,1));a[y].applyMatrix4(d.makeRotationAxis(f,_))}u[y].crossVectors(o[y],a[y])}if(t===!0){let y=Math.acos(wt(a[0].dot(a[e]),-1,1));y/=e,o[0].dot(f.crossVectors(a[0],a[e]))>0&&(y=-y);for(let _=1;_<=e;_++)a[_].applyMatrix4(d.makeRotationAxis(o[_],y*_)),u[_].crossVectors(o[_],a[_])}return{tangents:o,normals:a,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ll=class extends Bi{constructor(e=0,t=0,r=1,o=1,a=0,u=Math.PI*2,f=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=u,this.aClockwise=f,this.aRotation=d}getPoint(e,t=new me){let r=t,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,u=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=o;for(;a>o;)a-=o;a<Number.EPSILON&&(u?a=0:a=o),this.aClockwise===!0&&!u&&(a===o?a=-o:a=a-o);let f=this.aStartAngle+e*a,d=this.aX+this.xRadius*Math.cos(f),h=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){let m=Math.cos(this.aRotation),g=Math.sin(this.aRotation),b=d-this.aX,y=h-this.aY;d=b*m-y*g+this.aX,h=b*g+y*m+this.aY}return r.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ud=class extends ll{constructor(e,t,r,o,a,u){super(e,t,r,r,o,a,u),this.isArcCurve=!0,this.type="ArcCurve"}};function d0(){let n=0,e=0,t=0,r=0;function o(a,u,f,d){n=a,e=f,t=-3*a+3*u-2*f-d,r=2*a-2*u+f+d}return{initCatmullRom:function(a,u,f,d,h){o(u,f,h*(f-a),h*(d-u))},initNonuniformCatmullRom:function(a,u,f,d,h,m,g){let b=(u-a)/h-(f-a)/(h+m)+(f-u)/m,y=(f-u)/m-(d-u)/(m+g)+(d-f)/g;b*=m,y*=m,o(u,f,b,y)},calc:function(a){let u=a*a,f=u*a;return n+e*a+t*u+r*f}}}var B_=new z,H_=new z,Jm=new d0,Qm=new d0,Km=new d0,ul=class extends Bi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new z){let r=t,o=this.points,a=o.length,u=(a-(this.closed?0:1))*e,f=Math.floor(u),d=u-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/a)+1)*a:d===0&&f===a-1&&(f=a-2,d=1);let h,m;this.closed||f>0?h=o[(f-1)%a]:(H_.subVectors(o[0],o[1]).add(o[0]),h=H_);let g=o[f%a],b=o[(f+1)%a];if(this.closed||f+2<a?m=o[(f+2)%a]:(B_.subVectors(o[a-1],o[a-2]).add(o[a-1]),m=B_),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(g),y),w=Math.pow(g.distanceToSquared(b),y),x=Math.pow(b.distanceToSquared(m),y);w<1e-4&&(w=1),_<1e-4&&(_=w),x<1e-4&&(x=w),Jm.initNonuniformCatmullRom(h.x,g.x,b.x,m.x,_,w,x),Qm.initNonuniformCatmullRom(h.y,g.y,b.y,m.y,_,w,x),Km.initNonuniformCatmullRom(h.z,g.z,b.z,m.z,_,w,x)}else this.curveType==="catmullrom"&&(Jm.initCatmullRom(h.x,g.x,b.x,m.x,this.tension),Qm.initCatmullRom(h.y,g.y,b.y,m.y,this.tension),Km.initCatmullRom(h.z,g.z,b.z,m.z,this.tension));return r.set(Jm.calc(d),Qm.calc(d),Km.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let o=e.points[t];this.points.push(new z().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function V_(n,e,t,r,o){let a=(r-e)*.5,u=(o-t)*.5,f=n*n,d=n*f;return(2*t-2*r+a+u)*d+(-3*t+3*r-2*a-u)*f+a*n+t}function QT(n,e){let t=1-n;return t*t*e}function KT(n,e){return 2*(1-n)*n*e}function eA(n,e){return n*n*e}function mu(n,e,t,r){return QT(n,e)+KT(n,t)+eA(n,r)}function tA(n,e){let t=1-n;return t*t*t*e}function nA(n,e){let t=1-n;return 3*t*t*n*e}function iA(n,e){return 3*(1-n)*n*n*e}function rA(n,e){return n*n*n*e}function gu(n,e,t,r,o){return tA(n,e)+nA(n,t)+iA(n,r)+rA(n,o)}var Ru=class extends Bi{constructor(e=new me,t=new me,r=new me,o=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new me){let r=t,o=this.v0,a=this.v1,u=this.v2,f=this.v3;return r.set(gu(e,o.x,a.x,u.x,f.x),gu(e,o.y,a.y,u.y,f.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cd=class extends Bi{constructor(e=new z,t=new z,r=new z,o=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new z){let r=t,o=this.v0,a=this.v1,u=this.v2,f=this.v3;return r.set(gu(e,o.x,a.x,u.x,f.x),gu(e,o.y,a.y,u.y,f.y),gu(e,o.z,a.z,u.z,f.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cu=class extends Bi{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fd=class extends Bi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pu=class extends Bi{constructor(e=new me,t=new me,r=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new me){let r=t,o=this.v0,a=this.v1,u=this.v2;return r.set(mu(e,o.x,a.x,u.x),mu(e,o.y,a.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dd=class extends Bi{constructor(e=new z,t=new z,r=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new z){let r=t,o=this.v0,a=this.v1,u=this.v2;return r.set(mu(e,o.x,a.x,u.x),mu(e,o.y,a.y,u.y),mu(e,o.z,a.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let r=t,o=this.points,a=(o.length-1)*e,u=Math.floor(a),f=a-u,d=o[u===0?u:u-1],h=o[u],m=o[u>o.length-2?o.length-1:u+1],g=o[u>o.length-3?o.length-1:u+2];return r.set(V_(f,d.x,h.x,m.x,g.x),V_(f,d.y,h.y,m.y,g.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let o=e.points[t];this.points.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let o=e.points[t];this.points.push(new me().fromArray(o))}return this}},mg=Object.freeze({__proto__:null,ArcCurve:ud,CatmullRomCurve3:ul,CubicBezierCurve:Ru,CubicBezierCurve3:cd,EllipseCurve:ll,LineCurve:Cu,LineCurve3:fd,QuadraticBezierCurve:Pu,QuadraticBezierCurve3:dd,SplineCurve:Sr}),hd=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mg[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),o=this.getCurveLengths(),a=0;for(;a<o.length;){if(o[a]>=r){let u=o[a]-r,f=this.curves[a],d=f.getLength(),h=d===0?0:1-u/d;return f.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let o=0,a=this.curves;o<a.length;o++){let u=a[o],f=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,d=u.getPoints(f);for(let h=0;h<d.length;h++){let m=d[h];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let o=e.curves[t];this.curves.push(new mg[o.type]().fromJSON(o))}return this.cacheLengths=null,this}},Iu=class extends hd{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new Cu(this.currentPoint.clone(),new me(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){let a=new Pu(this.currentPoint.clone(),new me(e,t),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,a,u){let f=new Ru(this.currentPoint.clone(),new me(e,t),new me(r,o),new me(a,u));return this.curves.push(f),this.currentPoint.set(a,u),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new Sr(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,a,u){let f=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+f,t+d,r,o,a,u),this}absarc(e,t,r,o,a,u){return this.absellipse(e,t,r,r,o,a,u),this}ellipse(e,t,r,o,a,u,f,d){let h=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+h,t+m,r,o,a,u,f,d),this}absellipse(e,t,r,o,a,u,f,d){let h=new ll(e,t,r,o,a,u,f,d);if(this.curves.length>0){let g=h.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(h);let m=h.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nr=class extends Iu{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let o=e.holes[t];this.holes.push(new Iu().fromJSON(o))}return this}};function sA(n,e,t=2){let r=e&&e.length,o=r?e[0]*t:n.length,a=WS(n,0,o,t,!0),u=[];if(!a||a.next===a.prev)return u;let f,d,h;if(r&&(a=cA(n,e,a,t)),n.length>80*t){f=n[0],d=n[1];let m=f,g=d;for(let b=t;b<o;b+=t){let y=n[b],_=n[b+1];y<f&&(f=y),_<d&&(d=_),y>m&&(m=y),_>g&&(g=_)}h=Math.max(m-f,g-d),h=h!==0?32767/h:0}return Nu(a,u,t,f,d,h,0),u}function WS(n,e,t,r,o){let a;if(o===SA(n,e,t,r)>0)for(let u=e;u<t;u+=r)a=G_(u/r|0,n[u],n[u+1],a);else for(let u=t-r;u>=e;u-=r)a=G_(u/r|0,n[u],n[u+1],a);return a&&cl(a,a.next)&&(Du(a),a=a.next),a}function Vo(n,e){if(!n)return n;e||(e=n);let t=n,r;do if(r=!1,!t.steiner&&(cl(t,t.next)||gn(t.prev,t,t.next)===0)){if(Du(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Nu(n,e,t,r,o,a,u){if(!n)return;!u&&a&&mA(n,r,o,a);let f=n;for(;n.prev!==n.next;){let d=n.prev,h=n.next;if(a?aA(n,r,o,a):oA(n)){e.push(d.i,n.i,h.i),Du(n),n=h.next,f=h.next;continue}if(n=h,n===f){u?u===1?(n=lA(Vo(n),e),Nu(n,e,t,r,o,a,2)):u===2&&uA(n,e,t,r,o,a):Nu(Vo(n),e,t,r,o,a,1);break}}}function oA(n){let e=n.prev,t=n,r=n.next;if(gn(e,t,r)>=0)return!1;let o=e.x,a=t.x,u=r.x,f=e.y,d=t.y,h=r.y,m=Math.min(o,a,u),g=Math.min(f,d,h),b=Math.max(o,a,u),y=Math.max(f,d,h),_=r.next;for(;_!==e;){if(_.x>=m&&_.x<=b&&_.y>=g&&_.y<=y&&fu(o,f,a,d,u,h,_.x,_.y)&&gn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function aA(n,e,t,r){let o=n.prev,a=n,u=n.next;if(gn(o,a,u)>=0)return!1;let f=o.x,d=a.x,h=u.x,m=o.y,g=a.y,b=u.y,y=Math.min(f,d,h),_=Math.min(m,g,b),w=Math.max(f,d,h),x=Math.max(m,g,b),S=gg(y,_,e,t,r),E=gg(w,x,e,t,r),I=n.prevZ,R=n.nextZ;for(;I&&I.z>=S&&R&&R.z<=E;){if(I.x>=y&&I.x<=w&&I.y>=_&&I.y<=x&&I!==o&&I!==u&&fu(f,m,d,g,h,b,I.x,I.y)&&gn(I.prev,I,I.next)>=0||(I=I.prevZ,R.x>=y&&R.x<=w&&R.y>=_&&R.y<=x&&R!==o&&R!==u&&fu(f,m,d,g,h,b,R.x,R.y)&&gn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;I&&I.z>=S;){if(I.x>=y&&I.x<=w&&I.y>=_&&I.y<=x&&I!==o&&I!==u&&fu(f,m,d,g,h,b,I.x,I.y)&&gn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;R&&R.z<=E;){if(R.x>=y&&R.x<=w&&R.y>=_&&R.y<=x&&R!==o&&R!==u&&fu(f,m,d,g,h,b,R.x,R.y)&&gn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function lA(n,e){let t=n;do{let r=t.prev,o=t.next.next;!cl(r,o)&&qS(r,t,t.next,o)&&Lu(r,o)&&Lu(o,r)&&(e.push(r.i,t.i,o.i),Du(t),Du(t.next),t=n=o),t=t.next}while(t!==n);return Vo(t)}function uA(n,e,t,r,o,a){let u=n;do{let f=u.next.next;for(;f!==u.prev;){if(u.i!==f.i&&yA(u,f)){let d=YS(u,f);u=Vo(u,u.next),d=Vo(d,d.next),Nu(u,e,t,r,o,a,0),Nu(d,e,t,r,o,a,0);return}f=f.next}u=u.next}while(u!==n)}function cA(n,e,t,r){let o=[];for(let a=0,u=e.length;a<u;a++){let f=e[a]*r,d=a<u-1?e[a+1]*r:n.length,h=WS(n,f,d,r,!1);h===h.next&&(h.steiner=!0),o.push(vA(h))}o.sort(fA);for(let a=0;a<o.length;a++)t=dA(o[a],t);return t}function fA(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let r=(n.next.y-n.y)/(n.next.x-n.x),o=(e.next.y-e.y)/(e.next.x-e.x);t=r-o}return t}function dA(n,e){let t=hA(n,e);if(!t)return e;let r=YS(t,n);return Vo(r,r.next),Vo(t,t.next)}function hA(n,e){let t=e,r=n.x,o=n.y,a=-1/0,u;if(cl(n,t))return t;do{if(cl(n,t.next))return t.next;if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let g=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=r&&g>a&&(a=g,u=t.x<t.next.x?t:t.next,g===r))return u}t=t.next}while(t!==e);if(!u)return null;let f=u,d=u.x,h=u.y,m=1/0;t=u;do{if(r>=t.x&&t.x>=d&&r!==t.x&&XS(o<h?r:a,o,d,h,o<h?a:r,o,t.x,t.y)){let g=Math.abs(o-t.y)/(r-t.x);Lu(t,n)&&(g<m||g===m&&(t.x>u.x||t.x===u.x&&pA(u,t)))&&(u=t,m=g)}t=t.next}while(t!==f);return u}function pA(n,e){return gn(n.prev,n,e.prev)<0&&gn(e.next,n,n.next)<0}function mA(n,e,t,r){let o=n;do o.z===0&&(o.z=gg(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,gA(o)}function gA(n){let e,t=1;do{let r=n,o;n=null;let a=null;for(e=0;r;){e++;let u=r,f=0;for(let h=0;h<t&&(f++,u=u.nextZ,!!u);h++);let d=t;for(;f>0||d>0&&u;)f!==0&&(d===0||!u||r.z<=u.z)?(o=r,r=r.nextZ,f--):(o=u,u=u.nextZ,d--),a?a.nextZ=o:n=o,o.prevZ=a,a=o;r=u}a.nextZ=null,t*=2}while(e>1);return n}function gg(n,e,t,r,o){return n=(n-t)*o|0,e=(e-r)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vA(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function XS(n,e,t,r,o,a,u,f){return(o-u)*(e-f)>=(n-u)*(a-f)&&(n-u)*(r-f)>=(t-u)*(e-f)&&(t-u)*(a-f)>=(o-u)*(r-f)}function fu(n,e,t,r,o,a,u,f){return!(n===u&&e===f)&&XS(n,e,t,r,o,a,u,f)}function yA(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!bA(n,e)&&(Lu(n,e)&&Lu(e,n)&&_A(n,e)&&(gn(n.prev,n,e.prev)||gn(n,e.prev,e))||cl(n,e)&&gn(n.prev,n,n.next)>0&&gn(e.prev,e,e.next)>0)}function gn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function cl(n,e){return n.x===e.x&&n.y===e.y}function qS(n,e,t,r){let o=Ff(gn(n,e,t)),a=Ff(gn(n,e,r)),u=Ff(gn(t,r,n)),f=Ff(gn(t,r,e));return!!(o!==a&&u!==f||o===0&&kf(n,t,e)||a===0&&kf(n,r,e)||u===0&&kf(t,n,r)||f===0&&kf(t,e,r))}function kf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ff(n){return n>0?1:n<0?-1:0}function bA(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&qS(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Lu(n,e){return gn(n.prev,n,n.next)<0?gn(n,e,n.next)>=0&&gn(n,n.prev,e)>=0:gn(n,e,n.prev)<0||gn(n,n.next,e)<0}function _A(n,e){let t=n,r=!1,o=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&o<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==n);return r}function YS(n,e){let t=vg(n.i,n.x,n.y),r=vg(e.i,e.x,e.y),o=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=o,o.prev=t,r.next=t,t.prev=r,a.next=r,r.prev=a,r}function G_(n,e,t,r){let o=vg(n,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Du(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vg(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function SA(n,e,t,r){let o=0;for(let a=e,u=t-r;a<t;a+=r)o+=(n[u]-n[a])*(n[a+1]+n[u+1]),u=a;return o}var yg=class{static triangulate(e,t,r=2){return sA(e,t,r)}},Br=class n{static area(e){let t=e.length,r=0;for(let o=t-1,a=0;a<t;o=a++)r+=e[o].x*e[a].y-e[a].x*e[o].y;return r*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let r=[],o=[],a=[];W_(e),X_(r,e);let u=e.length;t.forEach(W_);for(let d=0;d<t.length;d++)o.push(u),u+=t[d].length,X_(r,t[d]);let f=yg.triangulate(r,o);for(let d=0;d<f.length;d+=3)a.push(f.slice(d,d+3));return a}};function W_(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function X_(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Go=class n extends wn{constructor(e=new nr([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let r=this,o=[],a=[];for(let f=0,d=e.length;f<d;f++){let h=e[f];u(h)}this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.computeVertexNormals();function u(f){let d=[],h=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,b=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:y-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,S=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:xA,I,R=!1,D,N,M,P;if(S){I=S.getSpacedPoints(m),R=!0,b=!1;let fe=S.isCatmullRomCurve3?S.closed:!1;D=S.computeFrenetFrames(m,fe),N=new z,M=new z,P=new z}b||(x=0,y=0,_=0,w=0);let G=f.extractPoints(h),k=G.shape,O=G.holes;if(!Br.isClockWise(k)){k=k.reverse();for(let fe=0,Me=O.length;fe<Me;fe++){let be=O[fe];Br.isClockWise(be)&&(O[fe]=be.reverse())}}function J(fe){let be=10000000000000001e-36,ze=fe[0];for(let Ie=1;Ie<=fe.length;Ie++){let at=Ie%fe.length,Ge=fe[at],dt=Ge.x-ze.x,xt=Ge.y-ze.y,kt=dt*dt+xt*xt,V=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(ze.x),Math.abs(ze.y)),nn=be*V*V;if(kt<=nn){fe.splice(at,1),Ie--;continue}ze=Ge}}J(k),O.forEach(J);let B=O.length,Y=k;for(let fe=0;fe<B;fe++){let Me=O[fe];k=k.concat(Me)}function se(fe,Me,be){return Me||lt("ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(Me,be)}let q=k.length;function ge(fe,Me,be){let ze,Ie,at,Ge=fe.x-Me.x,dt=fe.y-Me.y,xt=be.x-fe.x,kt=be.y-fe.y,V=Ge*Ge+dt*dt,nn=Ge*kt-dt*xt;if(Math.abs(nn)>Number.EPSILON){let ht=Math.sqrt(V),mt=Math.sqrt(xt*xt+kt*kt),Ae=Me.x-dt/ht,rn=Me.y+Ge/ht,et=be.x-kt/mt,it=be.y+xt/mt,L=((et-Ae)*kt-(it-rn)*xt)/(Ge*kt-dt*xt);ze=Ae+Ge*L-fe.x,Ie=rn+dt*L-fe.y;let A=ze*ze+Ie*Ie;if(A<=2)return new me(ze,Ie);at=Math.sqrt(A/2)}else{let ht=!1;Ge>Number.EPSILON?xt>Number.EPSILON&&(ht=!0):Ge<-Number.EPSILON?xt<-Number.EPSILON&&(ht=!0):Math.sign(dt)===Math.sign(kt)&&(ht=!0),ht?(ze=-dt,Ie=Ge,at=Math.sqrt(V)):(ze=Ge,Ie=dt,at=Math.sqrt(V/2))}return new me(ze/at,Ie/at)}let te=[];for(let fe=0,Me=Y.length,be=Me-1,ze=fe+1;fe<Me;fe++,be++,ze++)be===Me&&(be=0),ze===Me&&(ze=0),te[fe]=ge(Y[fe],Y[be],Y[ze]);let ce=[],he,Ve=te.concat();for(let fe=0,Me=B;fe<Me;fe++){let be=O[fe];he=[];for(let ze=0,Ie=be.length,at=Ie-1,Ge=ze+1;ze<Ie;ze++,at++,Ge++)at===Ie&&(at=0),Ge===Ie&&(Ge=0),he[ze]=ge(be[ze],be[at],be[Ge]);ce.push(he),Ve=Ve.concat(he)}let Ye;if(x===0)Ye=Br.triangulateShape(Y,O);else{let fe=[],Me=[];for(let be=0;be<x;be++){let ze=be/x,Ie=y*Math.cos(ze*Math.PI/2),at=_*Math.sin(ze*Math.PI/2)+w;for(let Ge=0,dt=Y.length;Ge<dt;Ge++){let xt=se(Y[Ge],te[Ge],at);Qe(xt.x,xt.y,-Ie),ze===0&&fe.push(xt)}for(let Ge=0,dt=B;Ge<dt;Ge++){let xt=O[Ge];he=ce[Ge];let kt=[];for(let V=0,nn=xt.length;V<nn;V++){let ht=se(xt[V],he[V],at);Qe(ht.x,ht.y,-Ie),ze===0&&kt.push(ht)}ze===0&&Me.push(kt)}}Ye=Br.triangulateShape(fe,Me)}let ie=Ye.length,De=_+w;for(let fe=0;fe<q;fe++){let Me=b?se(k[fe],Ve[fe],De):k[fe];R?(M.copy(D.normals[0]).multiplyScalar(Me.x),N.copy(D.binormals[0]).multiplyScalar(Me.y),P.copy(I[0]).add(M).add(N),Qe(P.x,P.y,P.z)):Qe(Me.x,Me.y,0)}for(let fe=1;fe<=m;fe++)for(let Me=0;Me<q;Me++){let be=b?se(k[Me],Ve[Me],De):k[Me];R?(M.copy(D.normals[fe]).multiplyScalar(be.x),N.copy(D.binormals[fe]).multiplyScalar(be.y),P.copy(I[fe]).add(M).add(N),Qe(P.x,P.y,P.z)):Qe(be.x,be.y,g/m*fe)}for(let fe=x-1;fe>=0;fe--){let Me=fe/x,be=y*Math.cos(Me*Math.PI/2),ze=_*Math.sin(Me*Math.PI/2)+w;for(let Ie=0,at=Y.length;Ie<at;Ie++){let Ge=se(Y[Ie],te[Ie],ze);Qe(Ge.x,Ge.y,g+be)}for(let Ie=0,at=O.length;Ie<at;Ie++){let Ge=O[Ie];he=ce[Ie];for(let dt=0,xt=Ge.length;dt<xt;dt++){let kt=se(Ge[dt],he[dt],ze);R?Qe(kt.x,kt.y+I[m-1].y,I[m-1].x+be):Qe(kt.x,kt.y,g+be)}}}Be(),Ke();function Be(){let fe=o.length/3;if(b){let Me=0,be=q*Me;for(let ze=0;ze<ie;ze++){let Ie=Ye[ze];Ot(Ie[2]+be,Ie[1]+be,Ie[0]+be)}Me=m+x*2,be=q*Me;for(let ze=0;ze<ie;ze++){let Ie=Ye[ze];Ot(Ie[0]+be,Ie[1]+be,Ie[2]+be)}}else{for(let Me=0;Me<ie;Me++){let be=Ye[Me];Ot(be[2],be[1],be[0])}for(let Me=0;Me<ie;Me++){let be=Ye[Me];Ot(be[0]+q*m,be[1]+q*m,be[2]+q*m)}}r.addGroup(fe,o.length/3-fe,0)}function Ke(){let fe=o.length/3,Me=0;ke(Y,Me),Me+=Y.length;for(let be=0,ze=O.length;be<ze;be++){let Ie=O[be];ke(Ie,Me),Me+=Ie.length}r.addGroup(fe,o.length/3-fe,1)}function ke(fe,Me){let be=fe.length;for(;--be>=0;){let ze=be,Ie=be-1;Ie<0&&(Ie=fe.length-1);for(let at=0,Ge=m+x*2;at<Ge;at++){let dt=q*at,xt=q*(at+1),kt=Me+ze+dt,V=Me+Ie+dt,nn=Me+Ie+xt,ht=Me+ze+xt;nt(kt,V,nn,ht)}}}function Qe(fe,Me,be){d.push(fe),d.push(Me),d.push(be)}function Ot(fe,Me,be){vt(fe),vt(Me),vt(be);let ze=o.length/3,Ie=E.generateTopUV(r,o,ze-3,ze-2,ze-1);ft(Ie[0]),ft(Ie[1]),ft(Ie[2])}function nt(fe,Me,be,ze){vt(fe),vt(Me),vt(ze),vt(Me),vt(be),vt(ze);let Ie=o.length/3,at=E.generateSideWallUV(r,o,Ie-6,Ie-3,Ie-2,Ie-1);ft(at[0]),ft(at[1]),ft(at[3]),ft(at[1]),ft(at[2]),ft(at[3])}function vt(fe){o.push(d[fe*3+0]),o.push(d[fe*3+1]),o.push(d[fe*3+2])}function ft(fe){a.push(fe.x),a.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return MA(t,r,e)}static fromJSON(e,t){let r=[];for(let a=0,u=e.shapes.length;a<u;a++){let f=t[e.shapes[a]];r.push(f)}let o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new mg[o.type]().fromJSON(o)),new n(r,e.options)}},xA={generateTopUV:function(n,e,t,r,o){let a=e[t*3],u=e[t*3+1],f=e[r*3],d=e[r*3+1],h=e[o*3],m=e[o*3+1];return[new me(a,u),new me(f,d),new me(h,m)]},generateSideWallUV:function(n,e,t,r,o,a){let u=e[t*3],f=e[t*3+1],d=e[t*3+2],h=e[r*3],m=e[r*3+1],g=e[r*3+2],b=e[o*3],y=e[o*3+1],_=e[o*3+2],w=e[a*3],x=e[a*3+1],S=e[a*3+2];return Math.abs(f-m)<Math.abs(u-h)?[new me(u,1-d),new me(h,1-g),new me(b,1-_),new me(w,1-S)]:[new me(f,1-d),new me(m,1-g),new me(y,1-_),new me(x,1-S)]}};function MA(n,e,t){if(t.shapes=[],Array.isArray(n))for(let r=0,o=n.length;r<o;r++){let a=n[r];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ys=class n extends wn{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,r=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:o},t=Math.floor(t),o=wt(o,0,Math.PI*2);let a=[],u=[],f=[],d=[],h=[],m=1/t,g=new z,b=new me,y=new z,_=new z,w=new z,x=0,S=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:x=e[E+1].x-e[E].x,S=e[E+1].y-e[E].y,y.x=S*1,y.y=-x,y.z=S*0,w.copy(y),y.normalize(),d.push(y.x,y.y,y.z);break;case e.length-1:w.normalize(),d.push(w.x,w.y,w.z);break;default:x=e[E+1].x-e[E].x,S=e[E+1].y-e[E].y,y.x=S*1,y.y=-x,y.z=S*0,_.copy(y),y.x+=w.x,y.y+=w.y,y.z+=w.z,y.normalize(),d.push(y.x,y.y,y.z),w.copy(_)}for(let E=0;E<=t;E++){let I=r+E*m*o,R=Math.sin(I),D=Math.cos(I);for(let N=0;N<=e.length-1;N++){g.x=e[N].x*R,g.y=e[N].y,g.z=e[N].x*D,u.push(g.x,g.y,g.z),b.x=E/t,b.y=N/(e.length-1),f.push(b.x,b.y);let M=d[3*N+0]*R,P=d[3*N+1],G=d[3*N+0]*D;h.push(M,P,G)}}for(let E=0;E<t;E++)for(let I=0;I<e.length-1;I++){let R=I+E*e.length,D=R,N=R+e.length,M=R+e.length+1,P=R+1;a.push(D,N,P),a.push(M,P,N)}this.setIndex(a),this.setAttribute("position",new Dt(u,3)),this.setAttribute("uv",new Dt(f,2)),this.setAttribute("normal",new Dt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var bs=class n extends wn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};let a=e/2,u=t/2,f=Math.floor(r),d=Math.floor(o),h=f+1,m=d+1,g=e/f,b=t/d,y=[],_=[],w=[],x=[];for(let S=0;S<m;S++){let E=S*b-u;for(let I=0;I<h;I++){let R=I*g-a;_.push(R,-E,0),w.push(0,0,1),x.push(I/f),x.push(1-S/d)}}for(let S=0;S<d;S++)for(let E=0;E<f;E++){let I=E+h*S,R=E+h*(S+1),D=E+1+h*(S+1),N=E+1+h*S;y.push(I,R,N),y.push(R,D,N)}this.setIndex(y),this.setAttribute("position",new Dt(_,3)),this.setAttribute("normal",new Dt(w,3)),this.setAttribute("uv",new Dt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},bg=class n extends wn{constructor(e=.5,t=1,r=32,o=1,a=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:a,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);let f=[],d=[],h=[],m=[],g=e,b=(t-e)/o,y=new z,_=new me;for(let w=0;w<=o;w++){for(let x=0;x<=r;x++){let S=a+x/r*u;y.x=g*Math.cos(S),y.y=g*Math.sin(S),d.push(y.x,y.y,y.z),h.push(0,0,1),_.x=(y.x/t+1)/2,_.y=(y.y/t+1)/2,m.push(_.x,_.y)}g+=b}for(let w=0;w<o;w++){let x=w*(r+1);for(let S=0;S<r;S++){let E=S+x,I=E,R=E+r+1,D=E+r+2,N=E+1;f.push(I,R,N),f.push(R,D,N)}}this.setIndex(f),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ku=class n extends wn{constructor(e=new nr([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let r=[],o=[],a=[],u=[],f=0,d=0;if(Array.isArray(e)===!1)h(e);else for(let m=0;m<e.length;m++)h(e[m]),this.addGroup(f,d,m),f+=d,d=0;this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(u,2));function h(m){let g=o.length/3,b=m.extractPoints(t),y=b.shape,_=b.holes;Br.isClockWise(y)===!1&&(y=y.reverse());for(let x=0,S=_.length;x<S;x++){let E=_[x];Br.isClockWise(E)===!0&&(_[x]=E.reverse())}let w=Br.triangulateShape(y,_);for(let x=0,S=_.length;x<S;x++){let E=_[x];y=y.concat(E)}for(let x=0,S=y.length;x<S;x++){let E=y[x];o.push(E.x,E.y,0),a.push(0,0,1),u.push(E.x,E.y)}for(let x=0,S=w.length;x<S;x++){let E=w[x],I=E[0]+g,R=E[1]+g,D=E[2]+g;r.push(I,R,D),d+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wA(t,e)}static fromJSON(e,t){let r=[];for(let o=0,a=e.shapes.length;o<a;o++){let u=t[e.shapes[o]];r.push(u)}return new n(r,e.curveSegments)}};function wA(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let o=n[t];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e}var qr=class n extends wn{constructor(e=1,t=32,r=16,o=0,a=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:a,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));let d=Math.min(u+f,Math.PI),h=0,m=[],g=new z,b=new z,y=[],_=[],w=[],x=[];for(let S=0;S<=r;S++){let E=[],I=S/r,R=u+I*f,D=e*Math.cos(R),N=Math.sqrt(e*e-D*D),M=0;S===0&&u===0?M=.5/t:S===r&&d===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let G=P/t,k=o+G*a;g.x=-N*Math.cos(k),g.y=D,g.z=N*Math.sin(k),_.push(g.x,g.y,g.z),b.copy(g).normalize(),w.push(b.x,b.y,b.z),x.push(G+M,1-I),E.push(h++)}m.push(E)}for(let S=0;S<r;S++)for(let E=0;E<t;E++){let I=m[S][E+1],R=m[S][E],D=m[S+1][E],N=m[S+1][E+1];(S!==0||u>0)&&y.push(I,R,N),(S!==r-1||d<Math.PI)&&y.push(R,D,N)}this.setIndex(y),this.setAttribute("position",new Dt(_,3)),this.setAttribute("normal",new Dt(w,3)),this.setAttribute("uv",new Dt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Jo(n){let e={};for(let t in n){e[t]={};for(let r in n[t]){let o=n[t][r];if(q_(o))o.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(q_(o[0])){let a=[];for(let u=0,f=o.length;u<f;u++)a[u]=o[u].clone();e[t][r]=a}else e[t][r]=o.slice();else e[t][r]=o}}return e}function ai(n){let e={};for(let t=0;t<n.length;t++){let r=Jo(n[t]);for(let o in r)e[o]=r[o]}return e}function q_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function EA(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function h0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var $S={clone:Jo,merge:ai},TA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ir=class extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TA,this.fragmentShader=AA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jo(e.uniforms),this.uniformsGroups=EA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new Je().setHex(o.value);break;case"v2":this.uniforms[r].value=new me().fromArray(o.value);break;case"v3":this.uniforms[r].value=new z().fromArray(o.value);break;case"v4":this.uniforms[r].value=new jt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new pt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new ct().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pd=class extends ir{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends Gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},si=class extends on{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Oo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Oo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var md=class extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gd=class extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function du(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function RA(n){function e(o,a){return n[o]-n[a]}let t=n.length,r=new Array(t);for(let o=0;o!==t;++o)r[o]=o;return r.sort(e),r}function Y_(n,e,t){let r=n.length,o=new n.constructor(r);for(let a=0,u=0;u!==r;++a){let f=t[a]*e;for(let d=0;d!==e;++d)o[u++]=n[f+d]}return o}function CA(n,e,t,r){let o=1,a=n[0];for(;a!==void 0&&a[r]===void 0;)a=n[o++];if(a===void 0)return;let u=a[r];if(u!==void 0)if(Array.isArray(u))do u=a[r],u!==void 0&&(e.push(a.time),t.push(...u)),a=n[o++];while(a!==void 0);else if(u.toArray!==void 0)do u=a[r],u!==void 0&&(e.push(a.time),u.toArray(t,t.length)),a=n[o++];while(a!==void 0);else do u=a[r],u!==void 0&&(e.push(a.time),t.push(u)),a=n[o++];while(a!==void 0)}var no=class{constructor(e,t,r,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,o=t[r],a=t[r-1];e:{t:{let u;n:{i:if(!(e<o)){for(let f=r+2;;){if(o===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===f)break;if(a=o,o=t[++r],e<o)break t}u=t.length;break n}if(!(e>=a)){let f=t[1];e<f&&(r=2,a=f);for(let d=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===d)break;if(o=a,a=t[--r-1],e>=a)break t}u=r,r=0;break n}break e}for(;r<u;){let f=r+u>>>1;e<t[f]?u=f:r=f+1}if(o=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,o)}return this.interpolate_(r,a,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o;for(let u=0;u!==o;++u)t[u]=r[a+u];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vd=class extends no{constructor(e,t,r,o){super(e,t,r,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rg,endingEnd:rg}}intervalChanged_(e,t,r){let o=this.parameterPositions,a=e-2,u=e+1,f=o[a],d=o[u];if(f===void 0)switch(this.getSettings_().endingStart){case sg:a=e,f=2*t-r;break;case og:a=o.length-2,f=t+o[a]-o[a+1];break;default:a=e,f=r}if(d===void 0)switch(this.getSettings_().endingEnd){case sg:u=e,d=2*r-t;break;case og:u=1,d=r+o[1]-o[0];break;default:u=e-1,d=t}let h=(r-t)*.5,m=this.valueSize;this._weightPrev=h/(t-f),this._weightNext=h/(d-r),this._offsetPrev=a*m,this._offsetNext=u*m}interpolate_(e,t,r,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=e*f,h=d-f,m=this._offsetPrev,g=this._offsetNext,b=this._weightPrev,y=this._weightNext,_=(r-t)/(o-t),w=_*_,x=w*_,S=-b*x+2*b*w-b*_,E=(1+b)*x+(-1.5-2*b)*w+(-.5+b)*_+1,I=(-1-y)*x+(1.5+y)*w+.5*_,R=y*x-y*w;for(let D=0;D!==f;++D)a[D]=S*u[m+D]+E*u[h+D]+I*u[d+D]+R*u[g+D];return a}},yd=class extends no{constructor(e,t,r,o){super(e,t,r,o)}interpolate_(e,t,r,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=e*f,h=d-f,m=(r-t)/(o-t),g=1-m;for(let b=0;b!==f;++b)a[b]=u[h+b]*g+u[d+b]*m;return a}},bd=class extends no{constructor(e,t,r,o){super(e,t,r,o)}interpolate_(e){return this.copySampleValue_(e-1)}},_d=class extends no{interpolate_(e,t,r,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=e*f,h=d-f,m=this.inTangents,g=this.outTangents;if(!m||!g){let _=(r-t)/(o-t),w=1-_;for(let x=0;x!==f;++x)a[x]=u[h+x]*w+u[d+x]*_;return a}let b=f*2,y=e-1;for(let _=0;_!==f;++_){let w=u[h+_],x=u[d+_],S=y*b+_*2,E=g[S],I=g[S+1],R=e*b+_*2,D=m[R],N=m[R+1],M=IA(r,t,E,D,o);a[_]=jS(M,w,I,N,x)}return a}};function jS(n,e,t,r,o){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*r+n*n*n*o}function PA(n,e,t,r,o){let a=1-n;return 3*a*a*(t-e)+6*a*n*(r-t)+3*n*n*(o-r)}function IA(n,e,t,r,o){let a=(n-e)/(o-e);for(let u=0;u<8;u++){let f=jS(a,e,t,r,o)-n;if(Math.abs(f)<1e-10)break;let d=PA(a,e,t,r,o);if(Math.abs(d)<1e-10)break;a=Math.max(0,Math.min(1,a-f/d))}return a}var Mi=class{constructor(e,t,r,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(r,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let o=e.getInterpolation();o!==e.DefaultInterpolation&&(r.interpolation=o),du(e.settings)&&(r.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _d(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vu:t=this.InterpolantFactoryMethodDiscrete;break;case Zf:t=this.InterpolantFactoryMethodLinear;break;case Of:t=this.InterpolantFactoryMethodSmooth;break;case ig:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Ze("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vu;case this.InterpolantFactoryMethodLinear:return Zf;case this.InterpolantFactoryMethodSmooth:return Of;case this.InterpolantFactoryMethodBezier:return ig}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,o=t.length;r!==o;++r)t[r]+=e;du(this.settings)&&($_(this.settings.inTangents,e),$_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,o=t.length;r!==o;++r)t[r]*=e;du(this.settings)&&(j_(this.settings.inTangents,e),j_(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,o=r.length,a=0,u=o-1;for(;a!==o&&r[a]<e;)++a;for(;u!==-1&&r[u]>t;)--u;if(++u,a!==0||u!==o){a>=u&&(u=Math.max(u,1),a=u-1);let f=this.getValueSize();this.times=r.slice(a,u),this.values=this.values.slice(a*f,u*f)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,o=this.values,a=r.length;a===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let u=null;for(let f=0;f!==a;f++){let d=r[f];if(typeof d=="number"&&isNaN(d)){lt("KeyframeTrack: Time is not a valid number.",this,f,d),e=!1;break}if(u!==null&&u>d){lt("KeyframeTrack: Out of order keys.",this,f,d,u),e=!1;break}u=d}if(o!==void 0&&mT(o))for(let f=0,d=o.length;f!==d;++f){let h=o[f];if(isNaN(h)){lt("KeyframeTrack: Value is not a valid number.",this,f,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),o=this.getInterpolation()===Of,a=e.length-1,u=1;for(let f=1;f<a;++f){let d=!1,h=e[f],m=e[f+1];if(h!==m&&(f!==1||h!==e[0]))if(o)d=!0;else{let g=f*r,b=g-r,y=g+r;for(let _=0;_!==r;++_){let w=t[g+_];if(w!==t[b+_]||w!==t[y+_]){d=!0;break}}}if(d){if(f!==u){e[u]=e[f];let g=f*r,b=u*r;for(let y=0;y!==r;++y)t[b+y]=t[g+y]}++u}}if(a>0){e[u]=e[a];for(let f=a*r,d=u*r,h=0;h!==r;++h)t[d+h]=t[f+h];++u}return u!==e.length?(this.times=e.slice(0,u),this.values=t.slice(0,u*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,o=new r(this.name,e,t);return o.createInterpolant=this.createInterpolant,du(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};function $_(n,e){for(let t=0,r=n.length;t!==r;t+=2)n[t]+=e}function j_(n,e){for(let t=0,r=n.length;t!==r;t+=2)n[t]*=e}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Zf;var _s=class extends Mi{constructor(e,t,r){super(e,t,r)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=vu;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Mi{constructor(e,t,r,o){super(e,t,r,o)}};Fu.prototype.ValueTypeName="color";var fl=class extends Mi{constructor(e,t,r,o){super(e,t,r,o)}};fl.prototype.ValueTypeName="number";var Sd=class extends no{constructor(e,t,r,o){super(e,t,r,o)}interpolate_(e,t,r,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=(r-t)/(o-t),h=e*f;for(let m=h+f;h!==m;h+=4)Jn.slerpFlat(a,0,u,h-f,u,h,d);return a}},dl=class extends Mi{constructor(e,t,r,o){super(e,t,r,o)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Mi{constructor(e,t,r){super(e,t,r)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=vu;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Uu=class extends Mi{constructor(e,t,r,o){super(e,t,r,o)}};Uu.prototype.ValueTypeName="vector";var _g=class{constructor(e="",t=-1,r=[],o=AS){this.name=e,this.tracks=r,this.duration=t,this.blendMode=o,this.uuid=wr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],r=e.tracks,o=1/(e.fps||1);for(let u=0,f=r.length;u!==f;++u)t.push(LA(r[u]).scale(o));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],r=e.tracks,o={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,u=r.length;a!==u;++a)t.push(Mi.toJSON(r[a]));return o}static CreateFromMorphTargetSequence(e,t,r,o){let a=t.length,u=[];for(let f=0;f<a;f++){let d=[],h=[];d.push((f+a-1)%a,f,(f+1)%a),h.push(0,1,0);let m=RA(d);d=Y_(d,1,m),h=Y_(h,1,m),!o&&d[0]===0&&(d.push(a),h.push(h[0])),u.push(new fl(".morphTargetInfluences["+t[f].name+"]",d,h).scale(1/r))}return new this(e,-1,u)}static findByName(e,t){let r=e;if(!Array.isArray(e)){let o=e;r=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<r.length;o++)if(r[o].name===t)return r[o];return null}static CreateClipsFromMorphTargetSequences(e,t,r){let o={},a=/^([\w-]*?)([\d]+)$/;for(let f=0,d=e.length;f<d;f++){let h=e[f],m=h.name.match(a);if(m&&m.length>1){let g=m[1],b=o[g];b||(o[g]=b=[]),b.push(h)}}let u=[];for(let f in o)u.push(this.CreateFromMorphTargetSequence(f,o[f],t,r));return u}resetDuration(){let e=this.tracks,t=0;for(let r=0,o=e.length;r!==o;++r){let a=this.tracks[r];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let r=0;r<this.tracks.length;r++)e.push(this.tracks[r].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function NA(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fl;case"vector":case"vector2":case"vector3":case"vector4":return Uu;case"color":return Fu;case"quaternion":return dl;case"bool":case"boolean":return _s;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function LA(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=NA(n.type);if(n.times===void 0){let r=[],o=[];CA(n.keys,r,o,"value"),n.times=r,n.values=o}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),du(n.settings)&&(t.settings={inTangents:Js(n.settings.inTangents,Float32Array),outTangents:Js(n.settings.outTangents,Float32Array)}),t}var Hr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Z_(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Z_(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Z_(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xd=class{constructor(e,t,r){let o=this,a=!1,u=0,f=0,d,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(m){f++,a===!1&&o.onStart!==void 0&&o.onStart(m,u,f),a=!0},this.itemEnd=function(m){u++,o.onProgress!==void 0&&o.onProgress(m,u,f),u===f&&(a=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(m){o.onError!==void 0&&o.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,g){return h.push(m,g),this},this.removeHandler=function(m){let g=h.indexOf(m);return g!==-1&&h.splice(g,2),this},this.getHandler=function(m){for(let g=0,b=h.length;g<b;g+=2){let y=h[g],_=h[g+1];if(y.global&&(y.lastIndex=0),y.test(m))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ZS=new xd,io=class{constructor(e){this.manager=e!==void 0?e:ZS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(o,a){r.load(e,o,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs={},Sg=class extends Error{constructor(e,t){super(e),this.response=t}},xg=class extends io{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,r,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Hr.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(hs[e]!==void 0){hs[e].push({onLoad:t,onProgress:r,onError:o});return}hs[e]=[],hs[e].push({onLoad:t,onProgress:r,onError:o});let u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),f=this.mimeType,d=this.responseType;fetch(u).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let m=hs[e],g=h.body.getReader(),b=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),y=b?parseInt(b):0,_=y!==0,w=0,x=new ReadableStream({start(S){E();function E(){g.read().then(({done:I,value:R})=>{if(I)S.close();else{w+=R.byteLength;let D=new ProgressEvent("progress",{lengthComputable:_,loaded:w,total:y});for(let N=0,M=m.length;N<M;N++){let P=m[N];P.onProgress&&P.onProgress(D)}S.enqueue(R),E()}},I=>{S.error(I)})}}});return new Response(x)}else throw new Sg(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(d){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(m=>new DOMParser().parseFromString(m,f));case"json":return h.json();default:if(f==="")return h.text();{let g=/charset="?([^;"\s]*)"?/i.exec(f),b=g&&g[1]?g[1].toLowerCase():void 0,y=new TextDecoder(b);return h.arrayBuffer().then(_=>y.decode(_))}}}).then(h=>{Hr.add(`file:${e}`,h);let m=hs[e];delete hs[e];for(let g=0,b=m.length;g<b;g++){let y=m[g];y.onLoad&&y.onLoad(h)}}).catch(h=>{let m=hs[e];if(m===void 0)throw this.manager.itemError(e),h;delete hs[e];for(let g=0,b=m.length;g<b;g++){let y=m[g];y.onError&&y.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Za=new WeakMap,Md=class extends io{constructor(e){super(e)}load(e,t,r,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,u=Hr.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(u),a.manager.itemEnd(e)},0);else{let g=Za.get(u);g===void 0&&(g=[],Za.set(u,g)),g.push({onLoad:t,onError:o})}return u}let f=nl("img");function d(){m(),t&&t(this);let g=Za.get(this)||[];for(let b=0;b<g.length;b++){let y=g[b];y.onLoad&&y.onLoad(this)}Za.delete(this),a.manager.itemEnd(e)}function h(g){m(),o&&o(g),Hr.remove(`image:${e}`);let b=Za.get(this)||[];for(let y=0;y<b.length;y++){let _=b[y];_.onError&&_.onError(g)}Za.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function m(){f.removeEventListener("load",d,!1),f.removeEventListener("error",h,!1)}return f.addEventListener("load",d,!1),f.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(f.crossOrigin=this.crossOrigin),Hr.add(`image:${e}`,f),a.manager.itemStart(e),f.fetchPriority=this.priority,f.src=e,f}};var Mg=class extends io{constructor(e){super(e)}load(e,t,r,o){let a=new ii,u=new Md(this.manager);return u.setPriority(this.priority),u.setCache(this.cache),u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(f){a.image=f,a.needsUpdate=!0,t!==void 0&&t(a)},r,o),a}},Wo=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var eg=new ct,J_=new z,Q_=new z,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;J_.setFromMatrixPosition(e.matrixWorld),t.position.copy(J_),Q_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Q_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){eg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(eg,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,u=o?o.z/a.x:1,f=o?o.w/a.y:1,d=o?o.x/a.x:0,h=o?o.y/a.y:0;e.coordinateSystem===tl||e.reversedDepth?t.set(.5*u,0,0,.5*u+d,0,.5*f,0,.5*f+h,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+d,0,.5*f,0,.5*f+h,0,0,.5,.5,0,0,0,1),t.multiply(eg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uf=new z,zf=new Jn,zr=new z,zu=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uf,zf,zr),zr.x===1&&zr.y===1&&zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uf,zf,zr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Uf,zf,zr),zr.x===1&&zr.y===1&&zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uf,zf,zr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zs=new z,K_=new me,eS=new me,Zn=class extends zu{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(hu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,K_,eS),t.subVectors(eS,K_)}setViewOffset(e,t,r,o,a,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hu*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,a=-.5*o,u=this.view;if(this.view!==null&&this.view.enabled){let d=u.fullWidth,h=u.fullHeight;a+=u.offsetX*o/d,t-=u.offsetY*r/h,o*=u.width/d,r*=u.height/h}let f=this.filmOffset;f!==0&&(a+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wg=class extends hl{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,r=Ho*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(r!==t.fov||o!==t.aspect||a!==t.far)&&(t.fov=r,t.aspect=o,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Eg=class extends Wo{constructor(e,t,r=0,o=Math.PI/3,a=0,u=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.distance=r,this.angle=o,this.penumbra=a,this.decay=u,this.map=null,this.shadow=new wg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tg=class extends hl{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}},Ag=class extends Wo{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Tg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xo=class extends zu{constructor(e=-1,t=1,r=1,o=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=r-e,u=r+e,f=o+t,d=o-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,u=a+h*this.view.width,f-=m*this.view.offsetY,d=f-m*this.view.height}this.projectionMatrix.makeOrthographic(a,u,f,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rg=class extends hl{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cg=class extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Rg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Pg=class extends Wo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ig=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tg=new WeakMap,Ng=class extends io{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,r,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,u=Hr.get(`image-bitmap:${e}`);if(u!==void 0){if(a.manager.itemStart(e),u.then){u.then(h=>{tg.has(u)===!0?(o&&o(tg.get(u)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(h),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(u),a.manager.itemEnd(e)},0);return}let f={};f.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",f.headers=this.requestHeader,f.priority=this.priority,f.cache=this.cache,f.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let d=fetch(e,f).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(h){return Hr.add(`image-bitmap:${e}`,h),t&&t(h),a.manager.itemEnd(e),h}).catch(function(h){o&&o(h),tg.set(d,h),Hr.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Hr.add(`image-bitmap:${e}`,d),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ja=-90,Qa=1,pl=class extends Nn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Zn(Ja,Qa,e,t);o.layers=this.layers,this.add(o);let a=new Zn(Ja,Qa,e,t);a.layers=this.layers,this.add(a);let u=new Zn(Ja,Qa,e,t);u.layers=this.layers,this.add(u);let f=new Zn(Ja,Qa,e,t);f.layers=this.layers,this.add(f);let d=new Zn(Ja,Qa,e,t);d.layers=this.layers,this.add(d);let h=new Zn(Ja,Qa,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,o,a,u,f,d]=t;for(let h of t)this.remove(h);if(e===er)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===tl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,u,f,d,h,m]=this.children,g=e.getRenderTarget(),b=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let w=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),r.texture.mipmapsAutoUpdate=w,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(g,b,y),e.xr.enabled=_,r.texture.needsPMREMUpdate=!0}},wd=class extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var p0="\\[\\]\\.:\\/",DA=new RegExp("["+p0+"]","g"),m0="[^"+p0+"]",kA="[^"+p0.replace("\\.","")+"]",FA=/((?:WC+[\/:])*)/.source.replace("WC",m0),UA=/(WCOD+)?/.source.replace("WCOD",kA),zA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",m0),OA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",m0),BA=new RegExp("^"+FA+UA+zA+OA+"$"),HA=["material","materials","bones","map"],Lg=class{constructor(e,t,r){let o=r||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,o=this._bindings[r];o!==void 0&&o.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=r.length;o!==a;++o)r[o].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},sn=class n{constructor(e,t,r){this.path=t,this.parsedPath=r||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,r){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,r):new n(e,t,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(DA,"")}static parseTrackName(e){let t=BA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=r.nodeName&&r.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=r.nodeName.substring(o+1);HA.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,o),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(t);if(r!==void 0)return r}if(e.children){let r=function(a){for(let u=0;u<a.length;u++){let f=a[u];if(f.name===t||f.uuid===t)return f;let d=r(f.children);if(d)return d}return null},o=r(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)e[t++]=r[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,r=t.objectName,o=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=t.objectIndex;switch(r){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===h){h=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(h!==void 0){if(e[h]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let u=e[o];if(u===void 0){let h=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+h+"."+o+" but it wasn't found.",e);return}let f=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?f=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(f=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=a}else u.fromArray!==void 0&&u.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(d=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=o;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][f]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Lg;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MN=new Float32Array(1);var tS=new ct,Ou=class{constructor(e,t,r=0,o=1/0){this.ray=new Ks(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tS),this}intersectObject(e,t=!0,r=[]){return Dg(e,this,r,t),r.sort(nS),r}intersectObjects(e,t=!0,r=[]){for(let o=0,a=e.length;o<a;o++)Dg(e[o],this,r,t);return r.sort(nS),r}};function nS(n,e){return n.distance-e.distance}function Dg(n,e,t,r){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){let a=n.children;for(let u=0,f=a.length;u<f;u++)Dg(a[u],e,t,!0)}}var Bu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var kg=class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,o){let a=this.elements;return a[0]=e,a[2]=t,a[1]=r,a[3]=o,this}};function g0(n,e,t,r){let o=VA(r);switch(t){case t0:return n*e;case Id:return n*e/o.components*o.byteLength;case Nd:return n*e/o.components*o.byteLength;case oo:return n*e*2/o.components*o.byteLength;case Ld:return n*e*2/o.components*o.byteLength;case n0:return n*e*3/o.components*o.byteLength;case wi:return n*e*4/o.components*o.byteLength;case Dd:return n*e*4/o.components*o.byteLength;case Gu:case Wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xu:case qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:case zd:return Math.max(n,16)*Math.max(e,8)/4;case kd:case Ud:return Math.max(n,8)*Math.max(e,8)/2;case Od:case Bd:case Vd:case Gd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hd:case Yu:case Wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $d:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sh:case oh:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lh:case uh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $u:case ch:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function VA(n){switch(n){case oi:case Jg:return{byteLength:1,components:1};case yl:case Qg:case Mr:return{byteLength:2,components:1};case Cd:case Pd:return{byteLength:2,components:4};case xr:case Rd:case Hi:return{byteLength:4,components:1};case Kg:case e0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yx(){let n=null,e=!1,t=null,r=null;function o(a,u){r=n.requestAnimationFrame(o),t(a,u)}return{start:function(){e!==!0&&t!==null&&n!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function WA(n){let e=new WeakMap;function t(f,d){let h=f.array,m=f.usage,g=h.byteLength,b=n.createBuffer();n.bindBuffer(d,b),n.bufferData(d,h,m),f.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=n.HALF_FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?y=n.HALF_FLOAT:y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:b,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:g}}function r(f,d,h){let m=d.array,g=d.updateRanges;if(n.bindBuffer(h,f),g.length===0)n.bufferSubData(h,0,m);else{g.sort((y,_)=>y.start-_.start);let b=0;for(let y=1;y<g.length;y++){let _=g[b],w=g[y];w.start<=_.start+_.count+1?_.count=Math.max(_.count,w.start+w.count-_.start):(++b,g[b]=w)}g.length=b+1;for(let y=0,_=g.length;y<_;y++){let w=g[y];n.bufferSubData(h,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function a(f){f.isInterleavedBufferAttribute&&(f=f.data);let d=e.get(f);d&&(n.deleteBuffer(d.buffer),e.delete(f))}function u(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){let m=e.get(f);(!m||m.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let h=e.get(f);if(h===void 0)e.set(f,t(f,d));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,f,d),h.version=f.version}}return{get:o,remove:a,update:u}}var XA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qA=`#ifdef USE_ALPHAHASH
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
#endif`,YA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$A=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JA=`#ifdef USE_AOMAP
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
#endif`,QA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KA=`#ifdef USE_BATCHING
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
#endif`,e2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r2=`#ifdef USE_IRIDESCENCE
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
#endif`,s2=`#ifdef USE_BUMPMAP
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
#endif`,o2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p2=`#define PI 3.141592653589793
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
} // validated`,m2=`vec3 transformedNormal = objectNormal;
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
#endif`,g2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_2="gl_FragColor = linearToOutputTexel( gl_FragColor );",S2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x2=`#ifdef USE_ENVMAP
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
#endif`,M2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w2=`#ifdef USE_ENVMAP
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
#endif`,E2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I2=`#ifdef USE_GRADIENTMAP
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
}`,N2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,U2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,V2=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,G2=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,W2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,X2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,Y2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eR=`#if defined( USE_POINTS_UV )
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
#endif`,tR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rR=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oR=`#ifdef USE_MORPHTARGETS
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
#endif`,aR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hR=`#ifdef USE_NORMALMAP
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
#endif`,pR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_R=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ER=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,AR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CR=`float getShadowMask() {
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
}`,PR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IR=`#ifdef USE_SKINNING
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
#endif`,NR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LR=`#ifdef USE_SKINNING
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
#endif`,DR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,UR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zR=`#ifdef USE_TRANSMISSION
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
#endif`,OR=`#ifdef USE_TRANSMISSION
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
#endif`,BR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,HR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,VR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,GR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XR=`uniform sampler2D t2D;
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
}`,qR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YR=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$R=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZR=`#include <common>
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
}`,JR=`#if DEPTH_PACKING == 3200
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
}`,QR=`#define DISTANCE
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
}`,KR=`#define DISTANCE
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
}`,eC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nC=`uniform float scale;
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
}`,iC=`uniform vec3 diffuse;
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
}`,rC=`#include <common>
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
}`,sC=`uniform vec3 diffuse;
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
}`,oC=`#define LAMBERT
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
}`,aC=`#define LAMBERT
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
}`,lC=`#define MATCAP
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
}`,uC=`#define MATCAP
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
}`,cC=`#define NORMAL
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
}`,fC=`#define NORMAL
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
}`,dC=`#define PHONG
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
}`,hC=`#define PHONG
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
}`,pC=`#define STANDARD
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
}`,mC=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,gC=`#define TOON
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
}`,vC=`#define TOON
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
}`,yC=`uniform float size;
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
}`,bC=`uniform vec3 diffuse;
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
}`,_C=`#include <common>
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
}`,SC=`uniform vec3 color;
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
}`,xC=`uniform float rotation;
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
}`,MC=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:XA,alphahash_pars_fragment:qA,alphamap_fragment:YA,alphamap_pars_fragment:$A,alphatest_fragment:jA,alphatest_pars_fragment:ZA,aomap_fragment:JA,aomap_pars_fragment:QA,batching_pars_vertex:KA,batching_vertex:e2,begin_vertex:t2,beginnormal_vertex:n2,bsdfs:i2,iridescence_fragment:r2,bumpmap_pars_fragment:s2,clipping_planes_fragment:o2,clipping_planes_pars_fragment:a2,clipping_planes_pars_vertex:l2,clipping_planes_vertex:u2,color_fragment:c2,color_pars_fragment:f2,color_pars_vertex:d2,color_vertex:h2,common:p2,defaultnormal_vertex:m2,displacementmap_pars_vertex:g2,displacementmap_vertex:v2,emissivemap_fragment:y2,emissivemap_pars_fragment:b2,colorspace_fragment:_2,colorspace_pars_fragment:S2,envmap_fragment:x2,envmap_common_pars_fragment:M2,envmap_pars_fragment:w2,envmap_pars_vertex:E2,envmap_physical_pars_fragment:F2,envmap_vertex:T2,fog_vertex:A2,fog_pars_vertex:R2,fog_fragment:C2,fog_pars_fragment:P2,gradientmap_pars_fragment:I2,lightmap_pars_fragment:N2,lights_lambert_fragment:L2,lights_lambert_pars_fragment:D2,lights_pars_begin:k2,lights_toon_fragment:U2,lights_toon_pars_fragment:z2,lights_phong_fragment:O2,lights_phong_pars_fragment:B2,lights_physical_fragment:H2,lights_physical_pars_fragment:V2,lights_fragment_begin:G2,lights_fragment_maps:W2,lights_fragment_end:X2,lightprobes_pars_fragment:q2,logdepthbuf_fragment:Y2,logdepthbuf_pars_fragment:$2,logdepthbuf_pars_vertex:j2,logdepthbuf_vertex:Z2,map_fragment:J2,map_pars_fragment:Q2,map_particle_fragment:K2,map_particle_pars_fragment:eR,metalnessmap_fragment:tR,metalnessmap_pars_fragment:nR,morphinstance_vertex:iR,morphcolor_vertex:rR,morphnormal_vertex:sR,morphtarget_pars_vertex:oR,morphtarget_vertex:aR,normal_fragment_begin:lR,normal_fragment_maps:uR,normal_pars_fragment:cR,normal_pars_vertex:fR,normal_vertex:dR,normalmap_pars_fragment:hR,clearcoat_normal_fragment_begin:pR,clearcoat_normal_fragment_maps:mR,clearcoat_pars_fragment:gR,iridescence_pars_fragment:vR,opaque_fragment:yR,packing:bR,premultiplied_alpha_fragment:_R,project_vertex:SR,dithering_fragment:xR,dithering_pars_fragment:MR,roughnessmap_fragment:wR,roughnessmap_pars_fragment:ER,shadowmap_pars_fragment:TR,shadowmap_pars_vertex:AR,shadowmap_vertex:RR,shadowmask_pars_fragment:CR,skinbase_vertex:PR,skinning_pars_vertex:IR,skinning_vertex:NR,skinnormal_vertex:LR,specularmap_fragment:DR,specularmap_pars_fragment:kR,tonemapping_fragment:FR,tonemapping_pars_fragment:UR,transmission_fragment:zR,transmission_pars_fragment:OR,uv_pars_fragment:BR,uv_pars_vertex:HR,uv_vertex:VR,worldpos_vertex:GR,background_vert:WR,background_frag:XR,backgroundCube_vert:qR,backgroundCube_frag:YR,cube_vert:$R,cube_frag:jR,depth_vert:ZR,depth_frag:JR,distance_vert:QR,distance_frag:KR,equirect_vert:eC,equirect_frag:tC,linedashed_vert:nC,linedashed_frag:iC,meshbasic_vert:rC,meshbasic_frag:sC,meshlambert_vert:oC,meshlambert_frag:aC,meshmatcap_vert:lC,meshmatcap_frag:uC,meshnormal_vert:cC,meshnormal_frag:fC,meshphong_vert:dC,meshphong_frag:hC,meshphysical_vert:pC,meshphysical_frag:mC,meshtoon_vert:gC,meshtoon_frag:vC,points_vert:yC,points_frag:bC,shadow_vert:_C,shadow_frag:SC,sprite_vert:xC,sprite_frag:MC},Oe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},$r={basic:{uniforms:ai([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:ai([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:ai([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:ai([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:ai([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:ai([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:ai([Oe.points,Oe.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:ai([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:ai([Oe.common,Oe.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:ai([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:ai([Oe.sprite,Oe.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:ai([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:ai([Oe.lights,Oe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};$r.physical={uniforms:ai([$r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var hh={r:0,b:0,g:0},wC=new ct,bx=new pt;bx.set(-1,0,0,0,1,0,0,0,1);function EC(n,e,t,r,o,a){let u=new Je(0),f=o===!0?0:1,d,h,m=null,g=0,b=null;function y(E){let I=E.isScene===!0?E.background:null;if(I&&I.isTexture){let R=E.backgroundBlurriness>0;I=e.get(I,R)}return I}function _(E){let I=!1,R=y(E);R===null?x(u,f):R&&R.isColor&&(x(R,1),I=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(E,I){let R=y(I);R&&R.isCubeTexture?(h===void 0&&(h=new Oi(new to(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:Jo($r.backgroundCube.uniforms),vertexShader:$r.backgroundCube.vertexShader,fragmentShader:$r.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,N,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=R,h.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wC.makeRotationFromEuler(I.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(bx),h.material.toneMapped=Pt.getTransfer(R.colorSpace)!==qt,(m!==R||g!==R.version||b!==n.toneMapping)&&(h.material.needsUpdate=!0,m=R,g=R.version,b=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(d===void 0&&(d=new Oi(new bs(2,2),new ir({name:"BackgroundMaterial",uniforms:Jo($r.background.uniforms),vertexShader:$r.background.vertexShader,fragmentShader:$r.background.fragmentShader,side:so,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=R,d.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,d.material.toneMapped=Pt.getTransfer(R.colorSpace)!==qt,R.matrixAutoUpdate===!0&&R.updateMatrix(),d.material.uniforms.uvTransform.value.copy(R.matrix),(m!==R||g!==R.version||b!==n.toneMapping)&&(d.material.needsUpdate=!0,m=R,g=R.version,b=n.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null))}function x(E,I){E.getRGB(hh,h0(n)),t.buffers.color.setClear(hh.r,hh.g,hh.b,I,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(E,I=1){u.set(E),f=I,x(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(E){f=E,x(u,f)},render:_,addToRenderList:w,dispose:S}}function TC(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=b(null),a=o,u=!1;function f(O,W,J,B,Y){let se=!1,q=g(O,B,J,W);a!==q&&(a=q,h(a.object)),se=y(O,B,J,Y),se&&_(O,B,J,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(se||u)&&(u=!1,R(O,W,J,B),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function d(){return n.createVertexArray()}function h(O){return n.bindVertexArray(O)}function m(O){return n.deleteVertexArray(O)}function g(O,W,J,B){let Y=B.wireframe===!0,se=r[W.id];se===void 0&&(se={},r[W.id]=se);let q=O.isInstancedMesh===!0?O.id:0,ge=se[q];ge===void 0&&(ge={},se[q]=ge);let te=ge[J.id];te===void 0&&(te={},ge[J.id]=te);let ce=te[Y];return ce===void 0&&(ce=b(d()),te[Y]=ce),ce}function b(O){let W=[],J=[],B=[];for(let Y=0;Y<t;Y++)W[Y]=0,J[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:J,attributeDivisors:B,object:O,attributes:{},index:null}}function y(O,W,J,B){let Y=a.attributes,se=W.attributes,q=0,ge=J.getAttributes();for(let te in ge)if(ge[te].location>=0){let he=Y[te],Ve=se[te];if(Ve===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(Ve=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(Ve=O.instanceColor)),he===void 0||he.attribute!==Ve||Ve&&he.data!==Ve.data)return!0;q++}return a.attributesNum!==q||a.index!==B}function _(O,W,J,B){let Y={},se=W.attributes,q=0,ge=J.getAttributes();for(let te in ge)if(ge[te].location>=0){let he=se[te];he===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(he=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(he=O.instanceColor));let Ve={};Ve.attribute=he,he&&he.data&&(Ve.data=he.data),Y[te]=Ve,q++}a.attributes=Y,a.attributesNum=q,a.index=B}function w(){let O=a.newAttributes;for(let W=0,J=O.length;W<J;W++)O[W]=0}function x(O){S(O,0)}function S(O,W){let J=a.newAttributes,B=a.enabledAttributes,Y=a.attributeDivisors;J[O]=1,B[O]===0&&(n.enableVertexAttribArray(O),B[O]=1),Y[O]!==W&&(n.vertexAttribDivisor(O,W),Y[O]=W)}function E(){let O=a.newAttributes,W=a.enabledAttributes;for(let J=0,B=W.length;J<B;J++)W[J]!==O[J]&&(n.disableVertexAttribArray(J),W[J]=0)}function I(O,W,J,B,Y,se,q){q===!0?n.vertexAttribIPointer(O,W,J,Y,se):n.vertexAttribPointer(O,W,J,B,Y,se)}function R(O,W,J,B){w();let Y=B.attributes,se=J.getAttributes(),q=W.defaultAttributeValues;for(let ge in se){let te=se[ge];if(te.location>=0){let ce=Y[ge];if(ce===void 0&&(ge==="instanceMatrix"&&O.instanceMatrix&&(ce=O.instanceMatrix),ge==="instanceColor"&&O.instanceColor&&(ce=O.instanceColor)),ce!==void 0){let he=ce.normalized,Ve=ce.itemSize,Ye=e.get(ce);if(Ye===void 0)continue;let ie=Ye.buffer,De=Ye.type,Be=Ye.bytesPerElement,Ke=De===n.INT||De===n.UNSIGNED_INT||ce.gpuType===Rd;if(ce.isInterleavedBufferAttribute){let ke=ce.data,Qe=ke.isInterleavedBuffer===!0?ke.stride:ke.itemSize,Ot=ce.offset;if(ke.isInstancedInterleavedBuffer||ke.isInstancedBufferAttribute){for(let nt=0;nt<te.locationSize;nt++)S(te.location+nt,ke.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let nt=0;nt<te.locationSize;nt++)x(te.location+nt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let nt=0;nt<te.locationSize;nt++)I(te.location+nt,Ve/te.locationSize,De,he,Qe*Be,(Ot+Ve/te.locationSize*nt)*Be,Ke)}else{if(ce.isInstancedBufferAttribute){for(let ke=0;ke<te.locationSize;ke++)S(te.location+ke,ce.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ke=0;ke<te.locationSize;ke++)x(te.location+ke);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let ke=0;ke<te.locationSize;ke++)I(te.location+ke,Ve/te.locationSize,De,he,Ve*Be,Ve/te.locationSize*ke*Be,Ke)}}else if(q!==void 0){let he=q[ge];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(te.location,he);break;case 3:n.vertexAttrib3fv(te.location,he);break;case 4:n.vertexAttrib4fv(te.location,he);break;default:n.vertexAttrib1fv(te.location,he)}}}}E()}function D(){G();for(let O in r){let W=r[O];for(let J in W){let B=W[J];for(let Y in B){let se=B[Y];for(let q in se)m(se[q].object),delete se[q];delete B[Y]}}delete r[O]}}function N(O){if(r[O.id]===void 0)return;let W=r[O.id];for(let J in W){let B=W[J];for(let Y in B){let se=B[Y];for(let q in se)m(se[q].object),delete se[q];delete B[Y]}}delete r[O.id]}function M(O){for(let W in r){let J=r[W];for(let B in J){let Y=J[B];if(Y[O.id]===void 0)continue;let se=Y[O.id];for(let q in se)m(se[q].object),delete se[q];delete Y[O.id]}}}function P(O){for(let W in r){let J=r[W],B=O.isInstancedMesh===!0?O.id:0,Y=J[B];if(Y!==void 0){for(let se in Y){let q=Y[se];for(let ge in q)m(q[ge].object),delete q[ge];delete Y[se]}delete J[B],Object.keys(J).length===0&&delete r[W]}}}function G(){k(),u=!0,a!==o&&(a=o,h(a.object))}function k(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:G,resetDefaultState:k,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfObject:P,releaseStatesOfProgram:M,initAttributes:w,enableAttribute:x,disableUnusedAttributes:E}}function AC(n,e,t){let r;function o(d){r=d}function a(d,h){n.drawArrays(r,d,h),t.update(h,r,1)}function u(d,h,m){m!==0&&(n.drawArraysInstanced(r,d,h,m),t.update(h,r,m))}function f(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,h,0,m);let b=0;for(let y=0;y<m;y++)b+=h[y];t.update(b,r,1)}this.setMode=o,this.render=a,this.renderInstances=u,this.renderMultiDraw=f}function RC(n,e,t,r){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(M){return!(M!==wi&&r.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(M){let P=M===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==oi&&M!==Hi&&!P&&r.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function d(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",m=d(h);m!==h&&(Ze("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:b,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:_,maxTextureSize:w,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:E,maxVaryings:I,maxFragmentUniforms:R,maxSamples:D,samples:N}}function CC(n){let e=this,t=null,r=0,o=!1,a=!1,u=new _r,f=new pt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,b){let y=g.length!==0||b||r!==0||o;return o=b,r=g.length,y},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,b){t=m(g,b,0)},this.setState=function(g,b,y){let _=g.clippingPlanes,w=g.clipIntersection,x=g.clipShadows,S=n.get(g);if(!o||_===null||_.length===0||a&&!x)a?m(null):h();else{let E=a?0:r,I=E*4,R=S.clippingState||null;d.value=R,R=m(_,b,I,y);for(let D=0;D!==I;++D)R[D]=t[D];S.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=E}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,b,y,_){let w=g!==null?g.length:0,x=null;if(w!==0){if(x=d.value,_!==!0||x===null){let S=y+w*4,E=b.matrixWorldInverse;f.getNormalMatrix(E),(x===null||x.length<S)&&(x=new Float32Array(S));for(let I=0,R=y;I!==w;++I,R+=4)u.copy(g[I]).applyMatrix4(E,f),u.normal.toArray(x,R),x[R+3]=u.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}var Ju=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Eu(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new to(5,5,5),a=new ir({name:"CubemapFromEquirect",uniforms:Jo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:pi,blending:Yo});a.uniforms.tEquirect.value=t;let u=new Oi(o,a),f=t.minFilter;return t.minFilter===xs&&(t.minFilter=hi),new pl(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){let a=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(a)}},JS=256,PC=3,IC=20,_x=256,Sx=16,NC=3,LC=new z,DC=new Je,mh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pl(1,10,null),this._boxMesh=new Oi(new to(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,a={}){let{size:u=256,position:f=LC}=a,d=this._renderer;this._setSize(u);let h=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let g=d.autoClear,b=d.autoClearColor,y=d.autoClearDepth,_=d.autoClearStencil,w=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,w===null&&(e.background=d.getClearColor(DC));let x=new pl(r,o,m);return x.position.copy(f),x.update(d,e),d.autoClear=g,d.autoClearColor=b,d.autoClearDepth=y,d.autoClearStencil=_,e.background=w,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ex(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=KS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(JS,u0(e))}_fromTexture(e,t){e.mapping===jo||e.mapping===vl?this._setSize(e.image.length===0?JS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){let e=this._cubeSize,t=QS(e,!1,!1),r=Math.log2(e)-PC;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=QS(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){let o=this._boxMesh,a=this._cubeCamera;o.material=r,a.renderTarget=e,a.activeMipmapLevel=t;let u=e.width>>t;e.viewport.set(0,0,u,u),a.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===jo||e.mapping===vl?(this._cubemapMaterial===null&&(this._cubemapMaterial=ex()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=KS()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kC(),this._integrationMaterial=FC());let t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Sx);for(let u=0;u<=r;u++){let f=n.lodToRoughness(u,r);if(u>r-NC)a.roughness.value=f,this._renderCube(e,u,this._integrationMaterial);else{let d=f>0?Math.log2(t)+.5*Math.log2(6/(_x*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=d,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=UC());let r=this._blurMaterial,o=r.uniforms,a=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=a.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(a,0,r)}};function QS(n,e,t){return new Ju(n,{minFilter:xs,generateMipmaps:e,type:Mr,colorSpace:Bo,depthBuffer:t})}function Qu(n,e,t){return new ir({name:n,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:pi,blending:Yo,depthTest:!1,depthWrite:!1})}function kC(){return Qu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_x}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function FC(){return Qu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function UC(){return Qu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${IC}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function KS(){return Qu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ex(){return Qu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zC(n){let e=new WeakMap,t=new WeakMap,r=null;function o(b,y=!1){return b==null?null:y?u(b):a(b)}function a(b){if(b&&b.isTexture){let y=b.mapping;if(y===Ed||y===Td)if(e.has(b)){let _=e.get(b).texture;return f(_,b.mapping)}else{let _=b.image;if(_&&_.height>0){let w=new Ju(_.height);return w.fromEquirectangularTexture(n,b),e.set(b,w),b.addEventListener("dispose",h),f(w.texture,b.mapping)}else return null}}return b}function u(b){if(b&&b.isTexture&&b.isPMREMTexture!==!0){let y=b.mapping,_=y===Ed||y===Td,w=y===jo||y===vl;if(_||w){let x=t.get(b),S=x!==void 0?x.texture.pmremVersion:0;if(b.isRenderTargetTexture&&b.pmremVersion!==S)return r===null&&(r=new mh(n)),x=_?r.fromEquirectangular(b,x):r.fromCubemap(b,x),x.texture.pmremVersion=b.pmremVersion,t.set(b,x),x.texture;if(x!==void 0)return x.texture;{let E=b.image;return _&&E&&E.height>0||w&&E&&d(E)?(r===null&&(r=new mh(n)),x=_?r.fromEquirectangular(b):r.fromCubemap(b),x.texture.pmremVersion=b.pmremVersion,t.set(b,x),b.addEventListener("dispose",m),x.texture):null}}}return b}function f(b,y){return y===Ed?b.mapping=jo:y===Td&&(b.mapping=vl),b}function d(b){let y=0,_=6;for(let w=0;w<_;w++)b[w]!==void 0&&y++;return y===_}function h(b){let y=b.target;y.removeEventListener("dispose",h);let _=e.get(y);_!==void 0&&(e.delete(y),_.dispose())}function m(b){let y=b.target;y.removeEventListener("dispose",m);let _=t.get(y);_!==void 0&&(t.delete(y),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:g}}function OC(n){let e={};function t(r){if(e[r]!==void 0)return e[r];let o=n.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let o=t(r);return o===null&&Oo("WebGLRenderer: "+r+" extension not supported."),o}}}function BC(n,e,t,r){let o={},a=new WeakMap,u=new FinalizationRegistry(_=>delete o[_]);function f(_){d(_.target)}function d(_){_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",f),delete o[_.id],u.unregister(_);let w=a.get(_);w&&(e.remove(w),a.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,w){return o[w.id]!==void 0||(w.addEventListener("dispose",f),o[w.id]=new WeakRef(w),u.register(w,w.id,w),t.memory.geometries++),w}function m(_){let w=_.attributes;for(let x in w)e.update(w[x],n.ARRAY_BUFFER)}function g(_){let w=_.index,x=_.attributes.position,S=0;if(x===void 0)return;let E=w!==null?w.array.length:x.array.length/3-1,I=x.count>=65535?Mu:xu,R=new I(Math.ceil(E/3)*6,1),D=R.array;if(w!==null){let M=w.array;S=w.version;for(let P=0,G=0;P<E;P+=3){let k=M[P+0],O=M[P+1],W=M[P+2];D[G++]=k,D[G++]=O,D[G++]=O,D[G++]=W,D[G++]=W,D[G++]=k}}else{S=x.version;for(let M=0,P=0;M<E;M+=3){let G=M+0,k=M+1,O=M+2;D[P++]=G,D[P++]=k,D[P++]=k,D[P++]=O,D[P++]=O,D[P++]=G}}R.version=S;let N=a.get(_);N&&e.remove(N),a.set(_,R)}function b(_){let w=a.get(_);if(w){let x=_.index;x!==null&&w.version<x.version&&g(_)}else g(_);return a.get(_)}function y(){for(let _ in o){let w=o[_].deref();w!==void 0&&d(w)}}return{get:h,update:m,getWireframeAttribute:b,dispose:y}}function HC(n,e,t){let r;function o(g){r=g}let a,u;function f(g){a=g.type,u=g.bytesPerElement}function d(g,b){n.drawElements(r,b,a,g*u),t.update(b,r,1)}function h(g,b,y){y!==0&&(n.drawElementsInstanced(r,b,a,g*u,y),t.update(b,r,y))}function m(g,b,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,a,g,0,y);let w=0;for(let x=0;x<y;x++)w+=b[x];t.update(w,r,1)}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=m}function VC(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,u,f){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=f*(a/3);break;case n.LINES:t.lines+=f*(a/2);break;case n.LINE_STRIP:t.lines+=f*(a-1);break;case n.LINE_LOOP:t.lines+=f*a;break;case n.POINTS:t.points+=f*a;break;default:lt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function GC(n,e,t){let r=new WeakMap,o=new jt;function a(u,f,d){let h=u.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=m!==void 0?m.length:0,b=r.get(f);if(b===void 0||b.count!==g){let k=function(){P.dispose(),r.delete(f),f.removeEventListener("dispose",k)};var y=k;b!==void 0&&b.texture.dispose();let _=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,x=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],E=f.morphAttributes.normal||[],I=f.morphAttributes.color||[],R=0;_===!0&&(R=1),w===!0&&(R=2),x===!0&&(R=3);let D=f.attributes.position.count*R,N=1;D>e.maxTextureSize&&(N=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let M=new Float32Array(D*N*4*g),P=new _u(M,D,N,g);P.type=Hi,P.needsUpdate=!0;let G=R*4;for(let O=0;O<g;O++){let W=S[O],J=E[O],B=I[O],Y=D*N*4*O;for(let se=0;se<W.count;se++){let q=se*G;_===!0&&(o.fromBufferAttribute(W,se),M[Y+q+0]=o.x,M[Y+q+1]=o.y,M[Y+q+2]=o.z,M[Y+q+3]=0),w===!0&&(o.fromBufferAttribute(J,se),M[Y+q+4]=o.x,M[Y+q+5]=o.y,M[Y+q+6]=o.z,M[Y+q+7]=0),x===!0&&(o.fromBufferAttribute(B,se),M[Y+q+8]=o.x,M[Y+q+9]=o.y,M[Y+q+10]=o.z,M[Y+q+11]=B.itemSize===4?o.w:1)}}b={count:g,texture:P,size:new me(D,N)},r.set(f,b),f.addEventListener("dispose",k)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let _=0;for(let x=0;x<h.length;x++)_+=h[x];let w=f.morphTargetsRelative?1:1-_;d.getUniforms().setValue(n,"morphTargetBaseInfluence",w),d.getUniforms().setValue(n,"morphTargetInfluences",h)}d.getUniforms().setValue(n,"morphTargetsTexture",b.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",b.size)}return{update:a}}function WC(n,e,t,r,o){let a=new WeakMap;function u(h){let m=o.render.frame,g=h.geometry,b=e.get(h,g);if(a.get(b)!==m&&(e.update(b),a.set(b,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==m&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){let y=h.skeleton;a.get(y)!==m&&(y.update(),a.set(y,m))}return b}function f(){a=new WeakMap}function d(h){let m=h.target;m.removeEventListener("dispose",d),r.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:u,dispose:f}}var XC={[Wg]:"LINEAR_TONE_MAPPING",[Xg]:"REINHARD_TONE_MAPPING",[qg]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[$g]:"AGX_TONE_MAPPING",[jg]:"NEUTRAL_TONE_MAPPING",[Yg]:"CUSTOM_TONE_MAPPING"};function qC(n,e,t,r,o,a){let u=new Ui(e,t,{type:n,depthBuffer:o,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,d=null,h=null,m=new wn;m.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let g=new pd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),b=new Oi(m,g),y=new Xo(-1,1,1,-1,0,1),_=null,w=null,x=!1,S,E=null,I=[],R=!1;this.setSize=function(D,N){u.setSize(D,N),f!==null&&f.setSize(D,N),d!==null&&d.setSize(D,N);for(let M=0;M<I.length;M++){let P=I[M];P.setSize&&P.setSize(D,N)}},this.setEffects=function(D){I=D,R=I.length>0&&I[0].isRenderPass===!0;let N=u.width,M=u.height;I.length>0&&f===null&&(f=new Ui(N,M,{type:Mr,depthBuffer:!1,stencilBuffer:!1}),d=new Ui(N,M,{type:Mr,depthBuffer:!1,stencilBuffer:!1}));let P=o===!0&&I.some(G=>G.needsDepthTexture===!0);P!==(u.depthTexture!==null)&&(P===!0&&h===null&&(h=new vs(N,M),a===!0&&(h.format=Ms,h.type=Zo)),u.dispose(),u.depthTexture=P?h:null,u.resolveDepthBuffer=P,u.storeMultisampledDepthBuffer=P);for(let G=0;G<I.length;G++){let k=I[G];k.setSize&&k.setSize(N,M),P&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(D,N){if(x||D.toneMapping===rr&&I.length===0)return!1;if(E=N,N!==null){let M=N.width,P=N.height;(u.width!==M||u.height!==P)&&this.setSize(M,P)}return R===!1&&D.setRenderTarget(u),S=D.toneMapping,D.toneMapping=rr,!0},this.hasRenderPass=function(){return R},this.end=function(D,N){D.toneMapping=S,x=!0;let M=u,P=f;for(let G=0;G<I.length;G++){let k=I[G];k.enabled!==!1&&(k.render(D,P,M,N),k.needsSwap!==!1&&(M=P,P=P===f?d:f))}if(_!==D.outputColorSpace||w!==D.toneMapping){_=D.outputColorSpace,w=D.toneMapping,g.defines={},Pt.getTransfer(_)===qt&&(g.defines.SRGB_TRANSFER="");let G=XC[w];G&&(g.defines[G]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=M.texture,D.setRenderTarget(E),D.render(b,y),E=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),d!==null&&d.dispose(),m.dispose(),g.dispose()}}var xx=new ii,Mx=new vs(1,1),wx=new Tu(1),Ex=new _u,Tx=new Kf,Ax=new Eu,tx=[],nx=[],ix=new Float32Array(16),rx=new Float32Array(9),sx=new Float32Array(4);function _l(n,e,t){let r=n[0];if(r<=0||r>0)return n;let o=e*t,a=tx[o];if(a===void 0&&(a=new Float32Array(o),tx[o]=a),e!==0){r.toArray(a,0);for(let u=1,f=0;u!==e;++u)f+=t,n[u].toArray(a,f)}return a}function kn(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function Fn(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function vh(n,e){let t=nx[e];t===void 0&&(t=new Int32Array(e),nx[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function YC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $C(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2fv(this.addr,e),Fn(t,e)}}function jC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;n.uniform3fv(this.addr,e),Fn(t,e)}}function ZC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4fv(this.addr,e),Fn(t,e)}}function JC(n,e){let t=this.cache,r=e.elements;if(r===void 0){if(kn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(kn(t,r))return;sx.set(r),n.uniformMatrix2fv(this.addr,!1,sx),Fn(t,r)}}function QC(n,e){let t=this.cache,r=e.elements;if(r===void 0){if(kn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(kn(t,r))return;rx.set(r),n.uniformMatrix3fv(this.addr,!1,rx),Fn(t,r)}}function KC(n,e){let t=this.cache,r=e.elements;if(r===void 0){if(kn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(kn(t,r))return;ix.set(r),n.uniformMatrix4fv(this.addr,!1,ix),Fn(t,r)}}function e3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function t3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2iv(this.addr,e),Fn(t,e)}}function n3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3iv(this.addr,e),Fn(t,e)}}function i3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4iv(this.addr,e),Fn(t,e)}}function r3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2uiv(this.addr,e),Fn(t,e)}}function o3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3uiv(this.addr,e),Fn(t,e)}}function a3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4uiv(this.addr,e),Fn(t,e)}}function yh(n){return n.version===0&&(n.compareFunction=s0,n.needsUpdate=!0),n}function l3(n,e,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_2D_SHADOW?a=yh(Mx):a=xx,t.setTexture2D(e||a,o)}function u3(n,e,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Tx,o)}function c3(n,e,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=yh(wx):a=Ax,t.setTextureCube(e||a,o)}function f3(n,e,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Ex,o)}function d3(n){switch(n){case 5126:return YC;case 35664:return $C;case 35665:return jC;case 35666:return ZC;case 35674:return JC;case 35675:return QC;case 35676:return KC;case 5124:case 35670:return e3;case 35667:case 35671:return t3;case 35668:case 35672:return n3;case 35669:case 35673:return i3;case 5125:return r3;case 36294:return s3;case 36295:return o3;case 36296:return a3;case 35678:case 36198:case 36298:case 36306:case 35682:return l3;case 35679:case 36299:case 36307:return u3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return f3}}function h3(n,e){n.uniform1fv(this.addr,e)}function p3(n,e){let t=_l(e,this.size,2);n.uniform2fv(this.addr,t)}function m3(n,e){let t=_l(e,this.size,3);n.uniform3fv(this.addr,t)}function g3(n,e){let t=_l(e,this.size,4);n.uniform4fv(this.addr,t)}function v3(n,e){let t=_l(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y3(n,e){let t=_l(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b3(n,e){let t=_l(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _3(n,e){n.uniform1iv(this.addr,e)}function S3(n,e){n.uniform2iv(this.addr,e)}function x3(n,e){n.uniform3iv(this.addr,e)}function M3(n,e){n.uniform4iv(this.addr,e)}function w3(n,e){n.uniform1uiv(this.addr,e)}function E3(n,e){n.uniform2uiv(this.addr,e)}function T3(n,e){n.uniform3uiv(this.addr,e)}function A3(n,e){n.uniform4uiv(this.addr,e)}function R3(n,e,t){let r=this.cache,o=e.length,a=vh(t,o);kn(r,a)||(n.uniform1iv(this.addr,a),Fn(r,a));let u;this.type===n.SAMPLER_2D_SHADOW?u=yh(Mx):u=xx;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,a[f])}function C3(n,e,t){let r=this.cache,o=e.length,a=vh(t,o);kn(r,a)||(n.uniform1iv(this.addr,a),Fn(r,a));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Tx,a[u])}function P3(n,e,t){let r=this.cache,o=e.length,a=vh(t,o);kn(r,a)||(n.uniform1iv(this.addr,a),Fn(r,a));let u;this.type===n.SAMPLER_CUBE_SHADOW?u=yh(wx):u=Ax;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,a[f])}function I3(n,e,t){let r=this.cache,o=e.length,a=vh(t,o);kn(r,a)||(n.uniform1iv(this.addr,a),Fn(r,a));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Ex,a[u])}function N3(n){switch(n){case 5126:return h3;case 35664:return p3;case 35665:return m3;case 35666:return g3;case 35674:return v3;case 35675:return y3;case 35676:return b3;case 5124:case 35670:return _3;case 35667:case 35671:return S3;case 35668:case 35672:return x3;case 35669:case 35673:return M3;case 5125:return w3;case 36294:return E3;case 36295:return T3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return I3}}var b0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=d3(t.type)}},_0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N3(t.type)}},S0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let o=this.seq;for(let a=0,u=o.length;a!==u;++a){let f=o[a];f.setValue(e,t[f.id],r)}}},v0=/(\w+)(\])?(\[|\.)?/g;function ox(n,e){n.seq.push(e),n.map[e.id]=e}function L3(n,e,t){let r=n.name,o=r.length;for(v0.lastIndex=0;;){let a=v0.exec(r),u=v0.lastIndex,f=a[1],d=a[2]==="]",h=a[3];if(d&&(f=f|0),h===void 0||h==="["&&u+2===o){ox(t,h===void 0?new b0(f,n,e):new _0(f,n,e));break}else{let g=t.map[f];g===void 0&&(g=new S0(f),ox(t,g)),t=g}}}var bl=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){let f=e.getActiveUniform(t,u),d=e.getUniformLocation(t,f.name);L3(f,d,this)}let o=[],a=[];for(let u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):a.push(u);o.length>0&&(this.seq=o.concat(a))}setValue(e,t,r,o){let a=this.map[t];a!==void 0&&a.setValue(e,r,o)}setOptional(e,t,r){let o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let a=0,u=t.length;a!==u;++a){let f=t[a],d=r[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,o)}}static seqWithValue(e,t){let r=[];for(let o=0,a=e.length;o!==a;++o){let u=e[o];u.id in t&&r.push(u)}return r}};function ax(n,e,t){let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}var D3=37297,k3=0;function F3(n,e){let t=n.split(`
`),r=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let u=o;u<a;u++){let f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}var lx=new pt;function U3(n){Pt._getMatrix(lx,Pt.workingColorSpace,n);let e=`mat3( ${lx.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case yu:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ux(n,e,t){let r=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let u=/ERROR: 0:(\d+)/.exec(a);if(u){let f=parseInt(u[1]);return t.toUpperCase()+`

`+a+`

`+F3(n.getShaderSource(e),f)}else return a}function z3(n,e){let t=U3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O3={[Wg]:"Linear",[Xg]:"Reinhard",[qg]:"Cineon",[Hu]:"ACESFilmic",[$g]:"AgX",[jg]:"Neutral",[Yg]:"Custom"};function B3(n,e){let t=O3[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new z;function H3(){Pt.getLuminanceCoefficients(ph);let n=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zu).join(`
`)}function G3(n){let e=[];for(let t in n){let r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function W3(n,e){let t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let a=n.getActiveAttrib(e,o),u=a.name,f=1;a.type===n.FLOAT_MAT2&&(f=2),a.type===n.FLOAT_MAT3&&(f=3),a.type===n.FLOAT_MAT4&&(f=4),t[u]={type:a.type,location:n.getAttribLocation(e,u),locationSize:f}}return t}function Zu(n){return n!==""}function cx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X3=/^[ \t]*#include +<([\w\d./]+)>/gm;function x0(n){return n.replace(X3,q3)}function q3(n,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return x0(t)}var Y3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dx(n){return n.replace(Y3,$3)}function $3(n,e,t,r){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function hx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var j3={[qo]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function Z3(n){return j3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J3={[vl]:"ENVMAP_MODE_REFRACTION"};function Q3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":J3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K3={[Gg]:"ENVMAP_BLENDING_MULTIPLY",[MS]:"ENVMAP_BLENDING_MIX",[wS]:"ENVMAP_BLENDING_ADD"};function eP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":K3[n.combine]||"ENVMAP_BLENDING_NONE"}function tP(n,e,t,r){let o=n.getContext(),a=t.defines,u=t.vertexShader,f=t.fragmentShader,d=Z3(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=Q3(t),g=eP(t),b=V3(t),y=G3(a),_=o.createProgram(),w,x,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Zu).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Zu).join(`
`),x.length>0&&(x+=`
`)):(w=[hx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zu).join(`
`),x=[hx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?Et.tonemapping_pars_fragment:"",t.toneMapping!==rr?B3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,z3("linearToOutputTexel",t.outputColorSpace),H3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zu).join(`
`)),u=x0(u),u=cx(u,t),u=fx(u,t),f=x0(f),f=cx(f,t),f=fx(f,t),u=dx(u),f=dx(f),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,w=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",t.glslVersion===a0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===a0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let E=S+w+u,I=S+x+f,R=ax(o,o.VERTEX_SHADER,E),D=ax(o,o.FRAGMENT_SHADER,I);o.attachShader(_,R),o.attachShader(_,D),t.index0AttributeName!==void 0?o.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function N(k){if(n.debug.checkShaderErrors){let O=o.getProgramInfoLog(_)||"",W=o.getShaderInfoLog(R)||"",J=o.getShaderInfoLog(D)||"",B=O.trim(),Y=W.trim(),se=J.trim(),q=!0,ge=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,_,R,D);else{let te=ux(o,R,"vertex"),ce=ux(o,D,"fragment");lt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+B+`
`+te+`
`+ce)}else B!==""?Ze("WebGLProgram: Program Info Log:",B):(Y===""||se==="")&&(ge=!1);ge&&(k.diagnostics={runnable:q,programLog:B,vertexShader:{log:Y,prefix:w},fragmentShader:{log:se,prefix:x}})}o.deleteShader(R),o.deleteShader(D),M=new bl(o,_),P=W3(o,_)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=o.getProgramParameter(_,D3)),G},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k3++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=D,this}var nP=0,M0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new w0(e),t.set(e,r)),r}},w0=class{constructor(e){this.id=nP++,this.code=e,this.usedTimes=0}};function iP(n){return n===oo||n===Yu||n===$u}function rP(n,e,t,r,o,a){let u=new gs,f=new M0,d=new Set,h=[],m=new Map,g=r.logarithmicDepthBuffer,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return d.add(M),M===0?"uv":`uv${M}`}function _(M,P,G,k,O,W){let J=k.fog,B=O.geometry,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,se=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=e.get(M.envMap||Y,se),ge=b[M.type],te=r.precision;M.precision!==null&&(te=r.getMaxPrecision(M.precision),te!==M.precision&&Ze("WebGLProgram.getParameters:",M.precision,"not supported, using",te,"instead."));let ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=ce!==void 0?ce.length:0,Ve=0;B.morphAttributes.position!==void 0&&(Ve=1),B.morphAttributes.normal!==void 0&&(Ve=2),B.morphAttributes.color!==void 0&&(Ve=3);let Ye,ie,De,Be;if(ge){let Ne=$r[ge];Ye=Ne.vertexShader,ie=Ne.fragmentShader}else{Ye=M.vertexShader,ie=M.fragmentShader;let Ne=f.getVertexShaderStage(M),Bt=f.getFragmentShaderStage(M);f.update(M,Ne,Bt),De=Ne.id,Be=Bt.id}let Ke=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),Qe=O.isInstancedMesh===!0,Ot=O.isBatchedMesh===!0,nt=!!M.map,vt=!!M.matcap,ft=!!q,fe=ft&&q.isPMREMTexture===!0,Me=!!M.aoMap,be=!!M.lightMap,ze=!!M.bumpMap&&M.wireframe===!1,Ie=!!M.normalMap,at=!!M.displacementMap,Ge=!!M.emissiveMap,dt=!!M.metalnessMap,xt=!!M.roughnessMap,kt=M.anisotropy>0,V=M.clearcoat>0,nn=M.diffuseRoughness>0,ht=M.dispersion>0,mt=M.retroreflectivity>0,Ae=M.iridescence>0,rn=M.sheen>0,et=M.transmission>0,it=kt&&!!M.anisotropyMap,L=V&&!!M.clearcoatMap,A=V&&!!M.clearcoatNormalMap,j=V&&!!M.clearcoatRoughnessMap,pe=nn&&!!M.diffuseRoughnessMap,ue=Ae&&!!M.iridescenceMap,Te=Ae&&!!M.iridescenceThicknessMap,Pe=rn&&!!M.sheenColorMap,oe=rn&&!!M.sheenRoughnessMap,ae=!!M.specularMap,Re=!!M.specularColorMap,U=!!M.specularIntensityMap,le=et&&!!M.transmissionMap,re=et&&!!M.thicknessMap,Ce=!!M.gradientMap,Se=!!M.alphaMap,we=M.alphaTest>0,je=!!M.alphaHash,bt=!!M.extensions,ve=rr;M.toneMapped&&(Ke===null||Ke.isXRRenderTarget===!0)&&(ve=n.toneMapping);let tt=fe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,yt={shaderID:ge,shaderType:M.type,shaderName:M.name,vertexShader:Ye,fragmentShader:ie,defines:M.defines,customVertexShaderID:De,customFragmentShaderID:Be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:te,batching:Ot,batchingColor:Ot&&O._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&O.instanceColor!==null,instancingMorph:Qe&&O.morphTexture!==null,outputColorSpace:Ke===null?n.outputColorSpace:Ke.isXRRenderTarget===!0?Ke.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:nt,matcap:vt,envMap:ft,envMapMode:ft&&q.mapping,envMapPMREM:fe,envMapMaxLod:fe?tt.length-1:null,envMapSize:fe?tt[0].width:null,aoMap:Me,lightMap:be,bumpMap:ze,normalMap:Ie,displacementMap:at,emissiveMap:Ge,normalMapObjectSpace:Ie&&M.normalMapType===NS,normalMapTangentSpace:Ie&&M.normalMapType===fh,packedNormalMap:Ie&&M.normalMapType===fh&&iP(M.normalMap.format),metalnessMap:dt,roughnessMap:xt,anisotropy:kt,anisotropyMap:it,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:j,diffuseRoughness:nn,diffuseRoughnessMap:pe,dispersion:ht,retroreflection:mt,iridescence:Ae,iridescenceMap:ue,iridescenceThicknessMap:Te,sheen:rn,sheenColorMap:Pe,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:Re,specularIntensityMap:U,transmission:et,transmissionMap:le,thicknessMap:re,gradientMap:Ce,opaque:M.transparent===!1&&M.blending===gl&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:we,alphaHash:je,combine:M.combine,mapUv:nt&&y(M.map.channel),aoMapUv:Me&&y(M.aoMap.channel),lightMapUv:be&&y(M.lightMap.channel),bumpMapUv:ze&&y(M.bumpMap.channel),normalMapUv:Ie&&y(M.normalMap.channel),displacementMapUv:at&&y(M.displacementMap.channel),emissiveMapUv:Ge&&y(M.emissiveMap.channel),metalnessMapUv:dt&&y(M.metalnessMap.channel),roughnessMapUv:xt&&y(M.roughnessMap.channel),anisotropyMapUv:it&&y(M.anisotropyMap.channel),clearcoatMapUv:L&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&y(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&y(M.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(M.sheenRoughnessMap.channel),specularMapUv:ae&&y(M.specularMap.channel),specularColorMapUv:Re&&y(M.specularColorMap.channel),specularIntensityMapUv:U&&y(M.specularIntensityMap.channel),transmissionMapUv:le&&y(M.transmissionMap.channel),thicknessMapUv:re&&y(M.thicknessMap.channel),alphaMapUv:Se&&y(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ie||kt),vertexNormals:!!B.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(nt||Se),fog:!!J,useFog:M.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||B.attributes.normal===void 0&&Ie===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ke,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ve,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:W.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&Pt.getTransfer(M.map.colorSpace)===qt,decodeVideoTextureEmissive:Ge&&M.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(M.emissiveMap.colorSpace)===qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ln,flipSided:M.side===pi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:bt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&M.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=d.has(1),yt.vertexUv2s=d.has(2),yt.vertexUv3s=d.has(3),d.clear(),yt}function w(M){let P=[];if(M.shaderID?P.push(M.shaderID):(P.push(M.customVertexShaderID),P.push(M.customFragmentShaderID)),M.defines!==void 0)for(let G in M.defines)P.push(G),P.push(M.defines[G]);return M.isRawShaderMaterial===!1&&(x(P,M),S(P,M),P.push(n.outputColorSpace)),P.push(M.customProgramCacheKey),P.join()}function x(M,P){M.push(P.precision),M.push(P.outputColorSpace),M.push(P.envMapMode),M.push(P.envMapPMREM),M.push(P.envMapMaxLod),M.push(P.envMapSize),M.push(P.mapUv),M.push(P.alphaMapUv),M.push(P.lightMapUv),M.push(P.aoMapUv),M.push(P.bumpMapUv),M.push(P.normalMapUv),M.push(P.displacementMapUv),M.push(P.emissiveMapUv),M.push(P.metalnessMapUv),M.push(P.roughnessMapUv),M.push(P.anisotropyMapUv),M.push(P.clearcoatMapUv),M.push(P.clearcoatNormalMapUv),M.push(P.clearcoatRoughnessMapUv),M.push(P.diffuseRoughnessMapUv),M.push(P.iridescenceMapUv),M.push(P.iridescenceThicknessMapUv),M.push(P.sheenColorMapUv),M.push(P.sheenRoughnessMapUv),M.push(P.specularMapUv),M.push(P.specularColorMapUv),M.push(P.specularIntensityMapUv),M.push(P.transmissionMapUv),M.push(P.thicknessMapUv),M.push(P.combine),M.push(P.fogExp2),M.push(P.sizeAttenuation),M.push(P.morphTargetsCount),M.push(P.numSunLights),M.push(P.numDirLights),M.push(P.numPointLights),M.push(P.numSpotLights),M.push(P.numSpotLightMaps),M.push(P.numHemiLights),M.push(P.numRectAreaLights),M.push(P.numSunLightShadows),M.push(P.numDirLightShadows),M.push(P.numPointLightShadows),M.push(P.numSpotLightShadows),M.push(P.numSpotLightShadowsWithMaps),M.push(P.numLightProbes),M.push(P.numLightProbeGrids),M.push(P.shadowMapType),M.push(P.toneMapping),M.push(P.numClippingPlanes),M.push(P.numClipIntersection),M.push(P.depthPacking)}function S(M,P){u.disableAll(),P.instancing&&u.enable(0),P.instancingColor&&u.enable(1),P.instancingMorph&&u.enable(2),P.matcap&&u.enable(3),P.envMap&&u.enable(4),P.normalMapObjectSpace&&u.enable(5),P.normalMapTangentSpace&&u.enable(6),P.clearcoat&&u.enable(7),P.iridescence&&u.enable(8),P.alphaTest&&u.enable(9),P.vertexColors&&u.enable(10),P.vertexAlphas&&u.enable(11),P.vertexUv1s&&u.enable(12),P.vertexUv2s&&u.enable(13),P.vertexUv3s&&u.enable(14),P.vertexTangents&&u.enable(15),P.anisotropy&&u.enable(16),P.alphaHash&&u.enable(17),P.batching&&u.enable(18),P.dispersion&&u.enable(19),P.retroreflection&&u.enable(24),P.diffuseRoughness&&u.enable(25),P.batchingColor&&u.enable(20),P.gradientMap&&u.enable(21),P.packedNormalMap&&u.enable(22),P.vertexNormals&&u.enable(23),M.push(u.mask),u.disableAll(),P.fog&&u.enable(0),P.useFog&&u.enable(1),P.flatShading&&u.enable(2),P.logarithmicDepthBuffer&&u.enable(3),P.reversedDepthBuffer&&u.enable(4),P.skinning&&u.enable(5),P.morphTargets&&u.enable(6),P.morphNormals&&u.enable(7),P.morphColors&&u.enable(8),P.premultipliedAlpha&&u.enable(9),P.shadowMapEnabled&&u.enable(10),P.doubleSided&&u.enable(11),P.flipSided&&u.enable(12),P.useDepthPacking&&u.enable(13),P.dithering&&u.enable(14),P.transmission&&u.enable(15),P.sheen&&u.enable(16),P.opaque&&u.enable(17),P.pointsUvs&&u.enable(18),P.decodeVideoTexture&&u.enable(19),P.decodeVideoTextureEmissive&&u.enable(20),P.alphaToCoverage&&u.enable(21),P.numLightProbeGrids>0&&u.enable(22),P.hasPositionAttribute&&u.enable(23),M.push(u.mask)}function E(M){let P=b[M.type],G;if(P){let k=$r[P];G=$S.clone(k.uniforms)}else G=M.uniforms;return G}function I(M,P){let G=m.get(P);return G!==void 0?++G.usedTimes:(G=new tP(n,P,M,o),h.push(G),m.set(P,G)),G}function R(M){if(--M.usedTimes===0){let P=h.indexOf(M);h[P]=h[h.length-1],h.pop(),m.delete(M.cacheKey),M.destroy()}}function D(M){f.remove(M)}function N(){f.dispose()}return{getParameters:_,getProgramCacheKey:w,getUniforms:E,acquireProgram:I,releaseProgram:R,releaseShaderCache:D,programs:h,dispose:N}}function sP(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let f=n.get(u);return f===void 0&&(f={},n.set(u,f)),f}function r(u){n.delete(u)}function o(u,f,d){n.get(u)[f]=d}function a(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:a}}function oP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function px(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mx(){let n=[],e=0,t=[],r=[],o=[];function a(){e=0,t.length=0,r.length=0,o.length=0}function u(b){let y=0;return b.isInstancedMesh&&(y+=2),b.isSkinnedMesh&&(y+=1),y}function f(b,y,_,w,x,S){let E=n[e];return E===void 0?(E={id:b.id,object:b,geometry:y,material:_,materialVariant:u(b),groupOrder:w,renderOrder:b.renderOrder,z:x,group:S},n[e]=E):(E.id=b.id,E.object=b,E.geometry=y,E.material=_,E.materialVariant=u(b),E.groupOrder=w,E.renderOrder=b.renderOrder,E.z=x,E.group=S),e++,E}function d(b,y,_,w,x,S,E){E.reversedDepth===!0&&(x=-x);let I=f(b,y,_,w,x,S);_.transmission>0?r.push(I):_.transparent===!0?o.push(I):t.push(I)}function h(b,y,_,w,x,S){let E=f(b,y,_,w,x,S);_.transmission>0?r.unshift(E):_.transparent===!0?o.unshift(E):t.unshift(E)}function m(b,y){t.length>1&&t.sort(b||oP),r.length>1&&r.sort(y||px),o.length>1&&o.sort(y||px)}function g(){for(let b=e,y=n.length;b<y;b++){let _=n[b];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:r,transparent:o,init:a,push:d,unshift:h,finish:g,sort:m}}function aP(){let n=new WeakMap;function e(r,o){let a=n.get(r),u;return a===void 0?(u=new mx,n.set(r,[u])):o>=a.length?(u=new mx,a.push(u)):u=a[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function lP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Je};break;case"SpotLight":t={position:new z,direction:new z,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function uP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var cP=0;function fP(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function dP(n){let e=new lP,t=uP(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new z);let o=new z,a=new ct,u=new ct;function f(h){let m=0,g=0,b=0;for(let W=0;W<9;W++)r.probe[W].set(0,0,0);let y=0,_=0,w=0,x=0,S=0,E=0,I=0,R=0,D=0,N=0,M=0,P=0,G=0,k=0;h.sort(fP);for(let W=0,J=h.length;W<J;W++){let B=h[W],Y=B.color,se=B.intensity,q=B.distance,ge=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===oo?ge=B.shadow.map.texture:ge=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)m+=Y.r*se,g+=Y.g*se,b+=Y.b*se;else if(B.isLightProbe){for(let te=0;te<9;te++)r.probe[te].addScaledVector(B.sh.coefficients[te],se);k++}else if(B.isSunLight){let te=e.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ce=B.shadow,he=t.get(B);he.shadowIntensity=ce.intensity,he.shadowBias=ce.bias,he.shadowNormalBias=ce.normalBias,he.shadowRadius=ce.radius,he.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),r.sunShadow[_]=he,r.sunShadowMap[_]=ge;let Ve=ce.getViewportCount();for(let Ye=0;Ye<Ve;Ye++)r.sunShadowMatrix[w+Ye]=ce.getMatrix(Ye),r.sunShadowCascade[w+Ye]=ce._cascadeData[Ye];w+=Ve,_++}r.sun[y]=te,y++}else if(B.isDirectionalLight){let te=e.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ce=B.shadow,he=t.get(B);he.shadowIntensity=ce.intensity,he.shadowBias=ce.bias,he.shadowNormalBias=ce.normalBias,he.shadowRadius=ce.radius,he.shadowMapSize=ce.mapSize,r.directionalShadow[x]=he,r.directionalShadowMap[x]=ge,r.directionalShadowMatrix[x]=B.shadow.matrix,D++}r.directional[x]=te,x++}else if(B.isSpotLight){let te=e.get(B);te.position.setFromMatrixPosition(B.matrixWorld),te.color.copy(Y).multiplyScalar(se),te.distance=q,te.coneCos=Math.cos(B.angle),te.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),te.decay=B.decay,r.spot[E]=te;let ce=B.shadow;if(B.map&&(r.spotLightMap[P]=B.map,P++,ce.updateMatrices(B),B.castShadow&&G++),r.spotLightMatrix[E]=ce.matrix,B.castShadow){let he=t.get(B);he.shadowIntensity=ce.intensity,he.shadowBias=ce.bias,he.shadowNormalBias=ce.normalBias,he.shadowRadius=ce.radius,he.shadowMapSize=ce.mapSize,r.spotShadow[E]=he,r.spotShadowMap[E]=ge,M++}E++}else if(B.isRectAreaLight){let te=e.get(B);te.color.copy(Y).multiplyScalar(se),te.halfWidth.set(B.width*.5,0,0),te.halfHeight.set(0,B.height*.5,0),r.rectArea[I]=te,I++}else if(B.isPointLight){let te=e.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),te.distance=B.distance,te.decay=B.decay,B.castShadow){let ce=B.shadow,he=t.get(B);he.shadowIntensity=ce.intensity,he.shadowBias=ce.bias,he.shadowNormalBias=ce.normalBias,he.shadowRadius=ce.radius,he.shadowMapSize=ce.mapSize,he.shadowCameraNear=ce.camera.near,he.shadowCameraFar=ce.camera.far,r.pointShadow[S]=he,r.pointShadowMap[S]=ge,r.pointShadowMatrix[S]=B.shadow.matrix,N++}r.point[S]=te,S++}else if(B.isHemisphereLight){let te=e.get(B);te.skyColor.copy(B.color).multiplyScalar(se),te.groundColor.copy(B.groundColor).multiplyScalar(se),r.hemi[R]=te,R++}}I>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=b;let O=r.hash;(O.sunLength!==y||O.directionalLength!==x||O.pointLength!==S||O.spotLength!==E||O.rectAreaLength!==I||O.hemiLength!==R||O.numSunShadows!==_||O.numDirectionalShadows!==D||O.numPointShadows!==N||O.numSpotShadows!==M||O.numSpotMaps!==P||O.numLightProbes!==k)&&(r.sun.length=y,r.directional.length=x,r.spot.length=E,r.rectArea.length=I,r.point.length=S,r.hemi.length=R,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=w,r.sunShadowCascade.length=w,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.directionalShadowMatrix.length=D,r.pointShadow.length=N,r.pointShadowMap.length=N,r.pointShadowMatrix.length=N,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+P-G,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=G,r.numLightProbes=k,O.sunLength=y,O.directionalLength=x,O.pointLength=S,O.spotLength=E,O.rectAreaLength=I,O.hemiLength=R,O.numSunShadows=_,O.numDirectionalShadows=D,O.numPointShadows=N,O.numSpotShadows=M,O.numSpotMaps=P,O.numLightProbes=k,r.version=cP++)}function d(h,m){let g=0,b=0,y=0,_=0,w=0,x=0,S=m.matrixWorldInverse;for(let E=0,I=h.length;E<I;E++){let R=h[E];if(R.isSunLight){let D=r.sun[g];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(S),g++}else if(R.isDirectionalLight){let D=r.directional[b];D.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(S),b++}else if(R.isSpotLight){let D=r.spot[_];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(S),_++}else if(R.isRectAreaLight){let D=r.rectArea[w];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(S),u.identity(),a.copy(R.matrixWorld),a.premultiply(S),u.extractRotation(a),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),D.halfWidth.applyMatrix4(u),D.halfHeight.applyMatrix4(u),w++}else if(R.isPointLight){let D=r.point[y];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(S),y++}else if(R.isHemisphereLight){let D=r.hemi[x];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(S),x++}}}return{setup:f,setupView:d,state:r}}function gx(n){let e=new dP(n),t=[],r=[],o=[];function a(g){m.camera=g,t.length=0,r.length=0,o.length=0}function u(g){g.isLightProbeGrid?o.push(g):t.push(g)}function f(g){r.push(g)}function d(){e.setup(t),o.sort((g,b)=>g.priority-b.priority||g.id-b.id)}function h(g){e.setupView(t,g)}let m={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:d,setupLightsView:h,pushLight:u,pushShadow:f}}function hP(n){let e=new WeakMap;function t(o,a=0){let u=e.get(o),f;return u===void 0?(f=new gx(n),e.set(o,[f])):a>=u.length?(f=new gx(n),u.push(f)):f=u[a],f}function r(){e=new WeakMap}return{get:t,dispose:r}}var pP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mP=`uniform sampler2D shadow_pass;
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
}`,gP=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],vP=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],vx=new ct,ju=new z,y0=new z;function yP(n,e,t){let r=new eo,o=new me,a=new me,u=new jt,f=new md,d=new gd,h={},m=t.maxTextureSize,g={[so]:pi,[pi]:so,[Ln]:Ln},b=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:pP,fragmentShader:mP}),y=b.clone();y.defines.HORIZONTAL_PASS=1;let _=new wn;_.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Oi(_,b),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let S=this.type;this.render=function(N,M,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||N.length===0)return;this.type===ml&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo);let G=n.getRenderTarget(),k=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Yo),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let J=S!==this.type;J&&M.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(Y=>Y.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,Y=N.length;B<Y;B++){let se=N[B],q=se.shadow;if(q===void 0){Ze("WebGLShadowMap:",se,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;o.copy(q.mapSize);let ge=q.getFrameExtents();o.multiply(ge),a.copy(q.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(a.x=Math.floor(m/ge.x),o.x=a.x*ge.x,q.mapSize.x=a.x),o.y>m&&(a.y=Math.floor(m/ge.y),o.y=a.y*ge.y,q.mapSize.y=a.y));let te=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=te,q.map===null||J===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ro){if(se.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ui(o.x,o.y,{format:oo,type:Mr,minFilter:hi,magFilter:hi,generateMipmaps:!1}),q.map.texture.name=se.name+".shadowMap",q.map.depthTexture=new vs(o.x,o.y,Hi),q.map.depthTexture.name=se.name+".shadowMapDepth",q.map.depthTexture.format=ms,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Vn,q.map.depthTexture.magFilter=Vn}else se.isPointLight?(q.map=new Ju(o.x),q.map.depthTexture=new Tu(o.x,xr)):(q.map=new Ui(o.x,o.y),q.map.depthTexture=new vs(o.x,o.y,xr)),q.map.depthTexture.name=se.name+".shadowMap",q.map.depthTexture.format=ms,this.type===qo?(q.map.depthTexture.compareFunction=te?r0:i0,q.map.depthTexture.minFilter=hi,q.map.depthTexture.magFilter=hi):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Vn,q.map.depthTexture.magFilter=Vn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==o.x||q.map.height!==o.y)&&q.map.setSize(o.x,o.y);let ce=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();se.isPointLight!==!0&&q.updateMatrices(se,P);let he=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:P.layers;for(let Ve=0;Ve<ce;Ve++){let Ye=q.getCamera(Ve);if(se.isPointLight){let ie=q.camera,De=q.matrix,Be=se.distance||ie.far;Be!==ie.far&&(ie.far=Be,ie.updateProjectionMatrix()),ju.setFromMatrixPosition(se.matrixWorld),ie.position.copy(ju),y0.copy(ie.position),y0.add(gP[Ve]),ie.up.copy(vP[Ve]),ie.lookAt(y0),ie.updateMatrixWorld(),De.makeTranslation(-ju.x,-ju.y,-ju.z),vx.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),q._frustum.setFromProjectionMatrix(vx,ie.coordinateSystem,ie.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Ve),n.clear();else{Ve===0&&(n.setRenderTarget(q.map),n.clear());let ie=q.getViewport(Ve);u.set(a.x*ie.x,a.y*ie.y,a.x*ie.z,a.y*ie.w),W.viewport(u)}r=q.getFrustum(Ve),R(M,P,Ye,se,he,this.type)}q.isPointLightShadow!==!0&&this.type===ro&&E(q,P),q.needsUpdate=!1}S=this.type,x.needsUpdate=!1,n.setRenderTarget(G,k,O)};function E(N,M){let P=e.update(w);b.defines.VSM_SAMPLES!==N.blurSamples&&(b.defines.VSM_SAMPLES=N.blurSamples,y.defines.VSM_SAMPLES=N.blurSamples,b.needsUpdate=!0,y.needsUpdate=!0),N.mapPass===null?N.mapPass=new Ui(o.x,o.y,{format:oo,type:Mr}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),b.uniforms.shadow_pass.value=N.map.depthTexture,b.uniforms.resolution.value.set(N.map.width,N.map.height),b.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(M,null,P,b,w,null),y.uniforms.shadow_pass.value=N.mapPass.texture,y.uniforms.resolution.value.set(N.map.width,N.map.height),y.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(M,null,P,y,w,null)}function I(N,M,P,G){let k=null,O=P.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)k=O;else if(k=P.isPointLight===!0?d:f,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let W=k.uuid,J=M.uuid,B=h[W];B===void 0&&(B={},h[W]=B);let Y=B[J];Y===void 0&&(Y=k.clone(),B[J]=Y,M.addEventListener("dispose",D)),k=Y}if(k.visible=M.visible,k.wireframe=M.wireframe,G===ro?k.side=M.shadowSide!==null?M.shadowSide:M.side:k.side=M.shadowSide!==null?M.shadowSide:g[M.side],k.alphaMap=M.alphaMap,k.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,k.map=M.map,k.clipShadows=M.clipShadows,k.clippingPlanes=M.clippingPlanes,k.clipIntersection=M.clipIntersection,k.displacementMap=M.displacementMap,k.displacementScale=M.displacementScale,k.displacementBias=M.displacementBias,k.wireframeLinewidth=M.wireframeLinewidth,k.linewidth=M.linewidth,P.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let W=n.properties.get(k);W.light=P}return k}function R(N,M,P,G,k,O){if(N.visible===!1)return;if(N.layers.test(k)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&O===ro)&&(!N.frustumCulled||N.intersectsFrustum(r))){N.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,N.matrixWorld);let B=e.update(N),Y=N.material;if(Array.isArray(Y)){let se=B.groups;for(let q=0,ge=se.length;q<ge;q++){let te=se[q],ce=Y[te.materialIndex];if(ce&&ce.visible){let he=I(N,ce,G,O);N.onBeforeShadow(n,N,M,P,B,he,te),n.renderBufferDirect(P,null,B,he,N,te),N.onAfterShadow(n,N,M,P,B,he,te)}}}else if(Y.visible){let se=I(N,Y,G,O);N.onBeforeShadow(n,N,M,P,B,se,null),n.renderBufferDirect(P,null,B,se,N,null),N.onAfterShadow(n,N,M,P,B,se,null)}}let J=N.children;for(let B=0,Y=J.length;B<Y;B++)R(J[B],M,P,G,k,O)}function D(N){N.target.removeEventListener("dispose",D);for(let P in h){let G=h[P],k=N.target.uuid;k in G&&(G[k].dispose(),delete G[k])}}}function bP(n,e){function t(){let U=!1,le=new jt,re=null,Ce=new jt(0,0,0,0);return{setMask:function(Se){re!==Se&&!U&&(n.colorMask(Se,Se,Se,Se),re=Se)},setLocked:function(Se){U=Se},setClear:function(Se,we,je,bt,ve){ve===!0&&(Se*=bt,we*=bt,je*=bt),le.set(Se,we,je,bt),Ce.equals(le)===!1&&(n.clearColor(Se,we,je,bt),Ce.copy(le))},reset:function(){U=!1,re=null,Ce.set(-1,0,0,0)}}}function r(){let U=!1,le=!1,re=null,Ce=null,Se=null;return{setReversed:function(we){if(le!==we){let je=e.get("EXT_clip_control");we?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),le=we;let bt=Se;Se=null,this.setClear(bt)}},getReversed:function(){return le},setTest:function(we){we?ke(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(we){re!==we&&!U&&(n.depthMask(we),re=we)},setFunc:function(we){if(le&&(we=VS[we]),Ce!==we){switch(we){case Hf:n.depthFunc(n.NEVER);break;case Vf:n.depthFunc(n.ALWAYS);break;case Gf:n.depthFunc(n.LESS);break;case el:n.depthFunc(n.LEQUAL);break;case Wf:n.depthFunc(n.EQUAL);break;case Xf:n.depthFunc(n.GEQUAL);break;case qf:n.depthFunc(n.GREATER);break;case Yf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=we}},setLocked:function(we){U=we},setClear:function(we){Se!==we&&(Se=we,le&&(we=1-we),n.clearDepth(we))},reset:function(){U=!1,re=null,Ce=null,Se=null,le=!1}}}function o(){let U=!1,le=null,re=null,Ce=null,Se=null,we=null,je=null,bt=null,ve=null;return{setTest:function(tt){U||(tt?ke(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(tt){le!==tt&&!U&&(n.stencilMask(tt),le=tt)},setFunc:function(tt,yt,Ne){(re!==tt||Ce!==yt||Se!==Ne)&&(n.stencilFunc(tt,yt,Ne),re=tt,Ce=yt,Se=Ne)},setOp:function(tt,yt,Ne){(we!==tt||je!==yt||bt!==Ne)&&(n.stencilOp(tt,yt,Ne),we=tt,je=yt,bt=Ne)},setLocked:function(tt){U=tt},setClear:function(tt){ve!==tt&&(n.clearStencil(tt),ve=tt)},reset:function(){U=!1,le=null,re=null,Ce=null,Se=null,we=null,je=null,bt=null,ve=null}}}let a=new t,u=new r,f=new o,d={},h=new WeakMap,m={},g={},b={},y=new WeakMap,_=[],w=null,x=!1,S=null,E=null,I=null,R=null,D=null,N=null,M=null,P=new Je(0,0,0),G=0,k=!1,O=null,W=null,J=null,B=null,Y=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ge=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(te)[1]),q=ge>=1):te.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),q=ge>=2);let ce=null,he={},Ve=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),ie=new jt().fromArray(Ve),De=new jt().fromArray(Ye);function Be(U,le,re,Ce){let Se=new Uint8Array(4),we=n.createTexture();n.bindTexture(U,we),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<re;je++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(le+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return we}let Ke={};Ke[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ke[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ke[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),f.setClear(0),ke(n.DEPTH_TEST),u.setFunc(el),ze(!1),Ie(Fg),ke(n.CULL_FACE),Me(Yo);function ke(U){m[U]!==!0&&(n.enable(U),m[U]=!0)}function Qe(U){m[U]!==!1&&(n.disable(U),m[U]=!1)}function Ot(U,le){return b[U]!==le?(n.bindFramebuffer(U,le),b[U]=le,U===n.DRAW_FRAMEBUFFER&&(b[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(b[n.DRAW_FRAMEBUFFER]=le),!0):!1}function nt(U,le){let re=_,Ce=!1;if(U){re=y.get(le),re===void 0&&(re=[],y.set(le,re));let Se=U.textures;if(re.length!==Se.length||re[0]!==n.COLOR_ATTACHMENT0){for(let we=0,je=Se.length;we<je;we++)re[we]=n.COLOR_ATTACHMENT0+we;re.length=Se.length,Ce=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(re)}function vt(U){return w!==U?(n.useProgram(U),w=U,!0):!1}let ft={[$o]:n.FUNC_ADD,[oS]:n.FUNC_SUBTRACT,[aS]:n.FUNC_REVERSE_SUBTRACT};ft[lS]=n.MIN,ft[uS]=n.MAX;let fe={[cS]:n.ZERO,[fS]:n.ONE,[dS]:n.SRC_COLOR,[Hg]:n.SRC_ALPHA,[yS]:n.SRC_ALPHA_SATURATE,[gS]:n.DST_COLOR,[pS]:n.DST_ALPHA,[hS]:n.ONE_MINUS_SRC_COLOR,[Vg]:n.ONE_MINUS_SRC_ALPHA,[vS]:n.ONE_MINUS_DST_COLOR,[mS]:n.ONE_MINUS_DST_ALPHA,[bS]:n.CONSTANT_COLOR,[_S]:n.ONE_MINUS_CONSTANT_COLOR,[SS]:n.CONSTANT_ALPHA,[xS]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(U,le,re,Ce,Se,we,je,bt,ve,tt){if(U===Yo){x===!0&&(Qe(n.BLEND),x=!1);return}if(x===!1&&(ke(n.BLEND),x=!0),U!==sS){if(U!==S||tt!==k){if((E!==$o||D!==$o)&&(n.blendEquation(n.FUNC_ADD),E=$o,D=$o),tt)switch(U){case gl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zg:n.blendFunc(n.ONE,n.ONE);break;case Og:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",U);break}else switch(U){case gl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zg:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Og:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bg:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",U);break}I=null,R=null,N=null,M=null,P.set(0,0,0),G=0,S=U,k=tt}return}Se=Se||le,we=we||re,je=je||Ce,(le!==E||Se!==D)&&(n.blendEquationSeparate(ft[le],ft[Se]),E=le,D=Se),(re!==I||Ce!==R||we!==N||je!==M)&&(n.blendFuncSeparate(fe[re],fe[Ce],fe[we],fe[je]),I=re,R=Ce,N=we,M=je),(bt.equals(P)===!1||ve!==G)&&(n.blendColor(bt.r,bt.g,bt.b,ve),P.copy(bt),G=ve),S=U,k=!1}function be(U,le){U.side===Ln?Qe(n.CULL_FACE):ke(n.CULL_FACE);let re=U.side===pi;le&&(re=!re),ze(re),U.blending===gl&&U.transparent===!1?Me(Yo):Me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),u.setFunc(U.depthFunc),u.setTest(U.depthTest),u.setMask(U.depthWrite),a.setMask(U.colorWrite);let Ce=U.stencilWrite;f.setTest(Ce),Ce&&(f.setMask(U.stencilWriteMask),f.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),f.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ke(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function Ie(U){U!==iS?(ke(n.CULL_FACE),U!==W&&(U===Fg?n.cullFace(n.BACK):U===rS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),W=U}function at(U){U!==J&&(q&&n.lineWidth(U),J=U)}function Ge(U,le,re){U?(ke(n.POLYGON_OFFSET_FILL),(B!==le||Y!==re)&&(B=le,Y=re,u.getReversed()&&(le=-le,re=-re),n.polygonOffset(le,re))):Qe(n.POLYGON_OFFSET_FILL)}function dt(U){U?ke(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function xt(U){U===void 0&&(U=n.TEXTURE0+se-1),ce!==U&&(n.activeTexture(U),ce=U)}function kt(U,le,re){re===void 0&&(ce===null?re=n.TEXTURE0+se-1:re=ce);let Ce=he[re];Ce===void 0&&(Ce={type:void 0,texture:void 0},he[re]=Ce),(Ce.type!==U||Ce.texture!==le)&&(ce!==re&&(n.activeTexture(re),ce=re),n.bindTexture(U,le||Ke[U]),Ce.type=U,Ce.texture=le)}function V(){let U=he[ce];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function nn(){try{n.compressedTexImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function mt(){try{n.texSubImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function rn(){try{n.compressedTexSubImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function it(){try{n.texStorage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function L(){try{n.texStorage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function A(){try{n.texImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function j(){try{n.texImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function pe(U){return g[U]!==void 0?g[U]:n.getParameter(U)}function ue(U,le){g[U]!==le&&(n.pixelStorei(U,le),g[U]=le)}function Te(U){ie.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function Pe(U){De.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),De.copy(U))}function oe(U,le){let re=h.get(le);re===void 0&&(re=new WeakMap,h.set(le,re));let Ce=re.get(U);Ce===void 0&&(Ce=n.getUniformBlockIndex(le,U.name),n.uniformBlockBinding(le,Ce,Ce),re.set(U,Ce))}function ae(U,le,re){let Se=h.get(le).get(U);d[Se]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,re),d[Se]=re)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),m={},g={},ce=null,he={},b={},d={},y=new WeakMap,_=[],w=null,x=!1,S=null,E=null,I=null,R=null,D=null,N=null,M=null,P=new Je(0,0,0),G=0,k=!1,O=null,W=null,J=null,B=null,Y=null,ie.set(0,0,n.canvas.width,n.canvas.height),De.set(0,0,n.canvas.width,n.canvas.height),a.reset(),u.reset(),f.reset()}return{buffers:{color:a,depth:u,stencil:f},enable:ke,disable:Qe,bindFramebuffer:Ot,drawBuffers:nt,useProgram:vt,setBlending:Me,setMaterial:be,setFlipSided:ze,setCullFace:Ie,setLineWidth:at,setPolygonOffset:Ge,setScissorTest:dt,activeTexture:xt,bindTexture:kt,unbindTexture:V,compressedTexImage2D:nn,compressedTexImage3D:ht,texImage2D:A,texImage3D:j,pixelStorei:ue,getParameter:pe,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:it,texStorage3D:L,texSubImage2D:mt,texSubImage3D:Ae,compressedTexSubImage2D:rn,compressedTexSubImage3D:et,scissor:Te,viewport:Pe,reset:Re}}function _P(n,e,t,r,o,a,u){let f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new me,m=new WeakMap,g=new Set,b,y=new WeakMap,_=new Set,w=new FinalizationRegistry(L=>_.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(L,A){return x?new OffscreenCanvas(L,A):nl("canvas")}function E(L,A,j){let pe=1,ue=it(L);if((ue.width>j||ue.height>j)&&(pe=j/Math.max(ue.width,ue.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Te=Math.floor(pe*ue.width),Pe=Math.floor(pe*ue.height);b===void 0&&(b=S(Te,Pe));let oe=A?S(Te,Pe):b;return oe.width=Te,oe.height=Pe,oe.getContext("2d").drawImage(L,0,0,Te,Pe),Ze("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Te+"x"+Pe+")."),oe}else return"data"in L&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function I(L){return L.generateMipmaps}function R(L){n.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function N(L,A,j,pe,ue,Te=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Pe;pe&&(Pe=e.get("EXT_texture_norm16"),Pe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=A;if(A===n.RED&&(j===n.FLOAT&&(oe=n.R32F),j===n.HALF_FLOAT&&(oe=n.R16F),j===n.UNSIGNED_BYTE&&(oe=n.R8),j===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.R16_EXT),j===n.SHORT&&Pe&&(oe=Pe.R16_SNORM_EXT)),A===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.R8UI),j===n.UNSIGNED_SHORT&&(oe=n.R16UI),j===n.UNSIGNED_INT&&(oe=n.R32UI),j===n.BYTE&&(oe=n.R8I),j===n.SHORT&&(oe=n.R16I),j===n.INT&&(oe=n.R32I)),A===n.RG&&(j===n.FLOAT&&(oe=n.RG32F),j===n.HALF_FLOAT&&(oe=n.RG16F),j===n.UNSIGNED_BYTE&&(oe=n.RG8),j===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RG16_EXT),j===n.SHORT&&Pe&&(oe=Pe.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RG8UI),j===n.UNSIGNED_SHORT&&(oe=n.RG16UI),j===n.UNSIGNED_INT&&(oe=n.RG32UI),j===n.BYTE&&(oe=n.RG8I),j===n.SHORT&&(oe=n.RG16I),j===n.INT&&(oe=n.RG32I)),A===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),j===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),j===n.UNSIGNED_INT&&(oe=n.RGB32UI),j===n.BYTE&&(oe=n.RGB8I),j===n.SHORT&&(oe=n.RGB16I),j===n.INT&&(oe=n.RGB32I)),A===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),j===n.UNSIGNED_INT&&(oe=n.RGBA32UI),j===n.BYTE&&(oe=n.RGBA8I),j===n.SHORT&&(oe=n.RGBA16I),j===n.INT&&(oe=n.RGBA32I)),A===n.RGB&&(j===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RGB16_EXT),j===n.SHORT&&Pe&&(oe=Pe.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),A===n.RGBA){let ae=Te?yu:Pt.getTransfer(ue);j===n.FLOAT&&(oe=n.RGBA32F),j===n.HALF_FLOAT&&(oe=n.RGBA16F),j===n.UNSIGNED_BYTE&&(oe=ae===qt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RGBA16_EXT),j===n.SHORT&&Pe&&(oe=Pe.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(L,A){let j;return L?A===null||A===xr||A===Zo?j=n.DEPTH24_STENCIL8:A===Hi?j=n.DEPTH32F_STENCIL8:A===yl&&(j=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===xr||A===Zo?j=n.DEPTH_COMPONENT24:A===Hi?j=n.DEPTH_COMPONENT32F:A===yl&&(j=n.DEPTH_COMPONENT16),j}function P(L,A){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==hi?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function G(L){let A=new WeakRef(L);r.get(L).__ref=A,_.add(A),w.register(L,A,A)}function k(L){let A=r.get(L).__ref;A!==void 0&&(_.delete(A),w.unregister(A))}function O(L){J(L.target)}function W(L){B(L.target)}function J(L){L.removeEventListener("dispose",O),k(L),se(L),L.isVideoTexture&&m.delete(L),L.isHTMLTexture&&g.delete(L)}function B(L){L.removeEventListener("dispose",W),k(L),ge(L)}function Y(){for(let L of _){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?B(A):J(A))}_.clear(),g.clear()}function se(L){let A=r.get(L);if(A.__webglInit===void 0)return;let j=L.source,pe=y.get(j);if(pe){let ue=pe[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&q(L),Object.keys(pe).length===0&&y.delete(j)}r.remove(L)}function q(L){let A=r.get(L);n.deleteTexture(A.__webglTexture);let j=L.source,pe=y.get(j);delete pe[A.__cacheKey],u.memory.textures--}function ge(L){let A=r.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&J(j),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let Te=0;Te<A.__webglFramebuffer[ue].length;Te++)n.deleteFramebuffer(A.__webglFramebuffer[ue][Te]);else n.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)n.deleteFramebuffer(A.__webglFramebuffer[ue]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pe=L.textures;for(let ue=0,Te=pe.length;ue<Te;ue++){let Pe=r.get(pe[ue]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),u.memory.textures--),r.remove(pe[ue])}r.remove(L)}let te=0;function ce(){te=0}function he(){return te}function Ve(L){te=L}function Ye(){let L=te;return L>=o.maxTextures&&Ze("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+o.maxTextures),te+=1,L}function ie(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function De(L,A){let j=r.get(L);if(L.isVideoTexture&&rn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let pe=L.image;if(pe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{be(j,L,A);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+A)}function Be(L,A){let j=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){be(j,L,A);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+A)}function Ke(L,A){let j=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){be(j,L,A);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+A)}function ke(L,A){let j=r.get(L);if(L.version>0&&j.__version!==L.version){ze(j,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+A)}let Qe={[$f]:n.REPEAT,[Or]:n.CLAMP_TO_EDGE,[jf]:n.MIRRORED_REPEAT},Ot={[Vn]:n.NEAREST,[TS]:n.NEAREST_MIPMAP_NEAREST,[Vu]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[Ad]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},nt={[DS]:n.NEVER,[s0]:n.ALWAYS,[kS]:n.LESS,[i0]:n.LEQUAL,[FS]:n.EQUAL,[r0]:n.GEQUAL,[US]:n.GREATER,[zS]:n.NOTEQUAL};function vt(L,A){if(A.type===Hi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===hi||A.magFilter===Ad||A.magFilter===Vu||A.magFilter===xs||A.minFilter===hi||A.minFilter===Ad||A.minFilter===Vu||A.minFilter===xs)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Qe[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Qe[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Qe[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ot[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ot[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,nt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Vn||A.minFilter!==Vu&&A.minFilter!==xs||A.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function ft(L,A){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",O),G(A));let pe=A.source,ue=y.get(pe);ue===void 0&&(ue={},y.set(pe,ue));let Te=ie(A);if(Te!==L.__cacheKey){ue[Te]===void 0&&(ue[Te]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,j=!0),ue[Te].usedTimes++;let Pe=ue[L.__cacheKey];Pe!==void 0&&(ue[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&q(A)),L.__cacheKey=Te,L.__webglTexture=ue[Te].texture}return j}function fe(L,A,j){return Math.floor(Math.floor(L/j)/A)}function Me(L,A,j,pe){let Te=L.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,j,pe,A.data);else{Te.sort((U,le)=>U.start-le.start);let Pe=0;for(let U=1;U<Te.length;U++){let le=Te[Pe],re=Te[U],Ce=le.start+le.count,Se=fe(re.start,A.width,4),we=fe(le.start,A.width,4);re.start<=Ce+1&&Se===we&&fe(re.start+re.count-1,A.width,4)===Se?le.count=Math.max(le.count,re.start+re.count-le.start):(++Pe,Te[Pe]=re)}Te.length=Pe+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let U=0,le=Te.length;U<le;U++){let re=Te[U],Ce=Math.floor(re.start/4),Se=Math.ceil(re.count/4),we=Ce%A.width,je=Math.floor(Ce/A.width),bt=Se,ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,je),t.texSubImage2D(n.TEXTURE_2D,0,we,je,bt,ve,j,pe,A.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function be(L,A,j){let pe=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pe=n.TEXTURE_3D);let ue=ft(L,A),Te=A.source;t.bindTexture(pe,L.__webglTexture,n.TEXTURE0+j);let Pe=r.get(Te);if(Te.version!==Pe.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ve=Pt.getPrimaries(Pt.workingColorSpace),tt=A.colorSpace===sr?null:Pt.getPrimaries(A.colorSpace),yt=A.colorSpace===sr||ve===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ae=E(A.image,!1,o.maxTextureSize);ae=et(A,ae);let Re=a.convert(A.format,A.colorSpace),U=a.convert(A.type),le=N(A.internalFormat,Re,U,A.normalized,A.colorSpace,A.isVideoTexture);vt(pe,A);let re,Ce=A.mipmaps,Se=A.isVideoTexture!==!0,we=Pe.__version===void 0||ue===!0,je=Te.dataReady,bt=P(A,ae);if(A.isDepthTexture)le=M(A.format===Ms,A.type),we&&(Se?t.texStorage2D(n.TEXTURE_2D,1,le,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,Re,U,null));else if(A.isDataTexture)if(Ce.length>0){Se&&we&&t.texStorage2D(n.TEXTURE_2D,bt,le,Ce[0].width,Ce[0].height);for(let ve=0,tt=Ce.length;ve<tt;ve++)re=Ce[ve],Se?je&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Re,U,re.data):t.texImage2D(n.TEXTURE_2D,ve,le,re.width,re.height,0,Re,U,re.data);A.generateMipmaps=!1}else Se?(we&&t.texStorage2D(n.TEXTURE_2D,bt,le,ae.width,ae.height),je&&Me(A,ae,Re,U)):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,Re,U,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Se&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,bt,le,Ce[0].width,Ce[0].height,ae.depth);for(let ve=0,tt=Ce.length;ve<tt;ve++)if(re=Ce[ve],A.format!==wi)if(Re!==null)if(Se){if(je)if(A.layerUpdates.size>0){let yt=g0(re.width,re.height,A.format,A.type);for(let Ne of A.layerUpdates){let Bt=re.data.subarray(Ne*yt/re.data.BYTES_PER_ELEMENT,(Ne+1)*yt/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Ne,re.width,re.height,1,Re,Bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,ae.depth,Re,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,le,re.width,re.height,ae.depth,0,re.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,ae.depth,Re,U,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,le,re.width,re.height,ae.depth,0,Re,U,re.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Se&&we&&t.texStorage2D(n.TEXTURE_2D,bt,le,Ce[0].width,Ce[0].height);for(let ve=0,tt=Ce.length;ve<tt;ve++)re=Ce[ve],A.format!==wi?Re!==null?Se?je&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Re,re.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,le,re.width,re.height,0,re.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?je&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Re,U,re.data):t.texImage2D(n.TEXTURE_2D,ve,le,re.width,re.height,0,Re,U,re.data)}else if(A.isDataArrayTexture)if(Se){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,bt,le,ae.width,ae.height,ae.depth),je)if(A.layerUpdates.size>0){let ve=g0(ae.width,ae.height,A.format,A.type);for(let tt of A.layerUpdates){let yt=ae.data.subarray(tt*ve/ae.data.BYTES_PER_ELEMENT,(tt+1)*ve/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ae.width,ae.height,1,Re,U,yt)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Re,U,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,Re,U,ae.data);else if(A.isData3DTexture)Se?(we&&t.texStorage3D(n.TEXTURE_3D,bt,le,ae.width,ae.height,ae.depth),je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Re,U,ae.data)):t.texImage3D(n.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,Re,U,ae.data);else if(A.isFramebufferTexture){if(we)if(Se)t.texStorage2D(n.TEXTURE_2D,bt,le,ae.width,ae.height);else{let ve=ae.width,tt=ae.height;for(let yt=0;yt<bt;yt++)t.texImage2D(n.TEXTURE_2D,yt,le,ve,tt,0,Re,U,null),ve>>=1,tt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let ve=n.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),ae.parentNode!==ve){ve.appendChild(ae),g.add(A),ve.onpaint=tt=>{let yt=tt.changedElements;for(let Ne of g)yt.includes(Ne.image)&&(Ne.needsUpdate=!0)},ve.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{let yt=n.RGBA,Ne=n.RGBA,Bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,yt,Ne,Bt,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Se&&we){let ve=it(Ce[0]);t.texStorage2D(n.TEXTURE_2D,bt,le,ve.width,ve.height)}for(let ve=0,tt=Ce.length;ve<tt;ve++)re=Ce[ve],Se?je&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Re,U,re):t.texImage2D(n.TEXTURE_2D,ve,le,Re,U,re);A.generateMipmaps=!1}else if(Se){if(we){let ve=it(ae);t.texStorage2D(n.TEXTURE_2D,bt,le,ve.width,ve.height)}je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,U,ae)}else t.texImage2D(n.TEXTURE_2D,0,le,Re,U,ae);I(A)&&A.mipmapsAutoUpdate===!0&&R(pe),Pe.__version=Te.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ze(L,A,j){if(A.image.length!==6)return;let pe=ft(L,A),ue=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+j);let Te=r.get(ue);if(ue.version!==Te.__version||pe===!0){t.activeTexture(n.TEXTURE0+j);let Pe=Pt.getPrimaries(Pt.workingColorSpace),oe=A.colorSpace===sr?null:Pt.getPrimaries(A.colorSpace),ae=A.colorSpace===sr||Pe===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Re=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,le=[];for(let Ne=0;Ne<6;Ne++)!Re&&!U?le[Ne]=E(A.image[Ne],!0,o.maxCubemapSize):le[Ne]=U?A.image[Ne].image:A.image[Ne],le[Ne]=et(A,le[Ne]);let re=le[0],Ce=a.convert(A.format,A.colorSpace),Se=a.convert(A.type),we=N(A.internalFormat,Ce,Se,A.normalized,A.colorSpace),je=A.isVideoTexture!==!0,bt=Te.__version===void 0||pe===!0,ve=ue.dataReady,tt=P(A,re);vt(n.TEXTURE_CUBE_MAP,A);let yt;if(A.isDepthTexture){if(we=M(A.format===Ms,A.type),bt)if(je)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,re.width,re.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,re.width,re.height,0,Ce,Se,null)}else if(Re){je&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,we,re.width,re.height);for(let Ne=0;Ne<6;Ne++){yt=le[Ne].mipmaps;for(let Bt=0;Bt<yt.length;Bt++){let Sn=yt[Bt];A.format!==wi?Ce!==null?je?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,Sn.width,Sn.height,Ce,Sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,we,Sn.width,Sn.height,0,Sn.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,Sn.width,Sn.height,Ce,Se,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,we,Sn.width,Sn.height,0,Ce,Se,Sn.data)}}}else{if(yt=A.mipmaps,je&&bt){yt.length>0&&tt++;let Ne=it(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,we,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(U){je?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,le[Ne].width,le[Ne].height,Ce,Se,le[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,le[Ne].width,le[Ne].height,0,Ce,Se,le[Ne].data);for(let Bt=0;Bt<yt.length;Bt++){let Ei=yt[Bt].image[Ne].image;je?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,Ei.width,Ei.height,Ce,Se,Ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,we,Ei.width,Ei.height,0,Ce,Se,Ei.data)}}else{je?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ce,Se,le[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,Ce,Se,le[Ne]);for(let Bt=0;Bt<yt.length;Bt++){let Sn=yt[Bt];je?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,Ce,Se,Sn.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,we,Ce,Se,Sn.image[Ne])}}}I(A)&&A.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),Te.__version=ue.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ie(L,A,j,pe,ue,Te){let Pe=a.convert(j.format,j.colorSpace),oe=a.convert(j.type),ae=N(j.internalFormat,Pe,oe,j.normalized,j.colorSpace),Re=r.get(A),U=r.get(j);if(U.__renderTarget=A,!Re.__hasExternalTextures){let le=Math.max(1,A.width>>Te),re=Math.max(1,A.height>>Te);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Te,ae,le,re,A.depth,0,Pe,oe,null):t.texImage2D(ue,Te,ae,le,re,0,Pe,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ae(A)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ue,U.__webglTexture,0,mt(A)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,ue,U.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(L,A,j){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let pe=A.depthTexture,ue=pe&&pe.isDepthTexture?pe.type:null,Te=M(A.stencilBuffer,ue),Pe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(A)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(A),Te,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(A),Te,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,L)}else{let pe=A.textures;for(let ue=0;ue<pe.length;ue++){let Te=pe[ue],Pe=a.convert(Te.format,Te.colorSpace),oe=a.convert(Te.type),ae=N(Te.internalFormat,Pe,oe,Te.normalized,Te.colorSpace);Ae(A)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(A),ae,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(A),ae,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ae,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(L,A,j){let pe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=r.get(A.depthTexture);ue.__renderTarget=A;let Te=pe?A.depthTexture.image[0]:A.depthTexture.image;(!ue.__webglTexture||Te.width!==A.width||Te.height!==A.height)&&(Te.width=A.width,Te.height=A.height,A.depthTexture.needsUpdate=!0),pe?ke(A.depthTexture,0):De(A.depthTexture,0);let Pe=ue.__webglTexture,oe=mt(A),ae=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Re=A.depthTexture.format===Ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ms)Ae(A)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,ae,Pe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Re,ae,Pe,0);else if(A.depthTexture.format===Ms)Ae(A)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,ae,Pe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Re,ae,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(L){let A=r.get(L),j=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let pe=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pe){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",ue)};pe.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=pe}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(j)for(let pe=0;pe<6;pe++)Ge(A.__webglFramebuffer[pe],L,pe);else L.texture.mipmaps.length>0?Ge(A.__webglFramebuffer[0],L,0):Ge(A.__webglFramebuffer,L,0);else if(j){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=n.createRenderbuffer(),at(A.__webglDepthbuffer[pe],L,!1);else{let ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=A.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Te)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),at(A.__webglDepthbuffer,L,!1);else{let ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(L,A,j){let pe=r.get(L);A!==void 0&&Ie(pe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&dt(L)}function kt(L){let A=L.texture,j=r.get(L),pe=r.get(A);L.addEventListener("dispose",W),G(L);let ue=L.textures,Te=L.isWebGLCubeRenderTarget===!0,Pe=ue.length>1;if(Pe||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=A.version,u.memory.textures++),Te){j.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0){j.__webglFramebuffer[oe]=[];for(let ae=0;ae<A.mipmaps.length;ae++)j.__webglFramebuffer[oe][ae]=n.createFramebuffer()}else j.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(A.mipmaps.length>0){j.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)j.__webglFramebuffer[oe]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let oe=0,ae=ue.length;oe<ae;oe++){let Re=r.get(ue[oe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),u.memory.textures++)}if(L.samples>0&&Ae(L)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let oe=0;oe<ue.length;oe++){let ae=ue[oe];j.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[oe]);let Re=a.convert(ae.format,ae.colorSpace),U=a.convert(ae.type),le=N(ae.internalFormat,Re,U,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),re=mt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,le,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,j.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),at(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),vt(n.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)Ie(j.__webglFramebuffer[oe][ae],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Ie(j.__webglFramebuffer[oe],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);I(A)?R(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let oe=0,ae=ue.length;oe<ae;oe++){let Re=ue[oe],U=r.get(Re),le=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,U.__webglTexture),vt(le,Re),Ie(j.__webglFramebuffer,L,Re,n.COLOR_ATTACHMENT0+oe,le,0),I(Re)&&R(le)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,pe.__webglTexture),vt(oe,A),A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)Ie(j.__webglFramebuffer[ae],L,A,n.COLOR_ATTACHMENT0,oe,ae);else Ie(j.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,oe,0);I(A)?R(oe):A.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&dt(L)}function V(L){let A=L.textures;for(let j=0,pe=A.length;j<pe;j++){let ue=A[j];if(I(ue)&&ue.mipmapsAutoUpdate===!0){let Te=D(L),Pe=r.get(ue).__webglTexture;t.bindTexture(Te,Pe),R(Te),t.unbindTexture()}}}let nn=[];function ht(L){if(L.samples>0){if(Ae(L)===!1){let A=L.textures,j=L.width,pe=L.height,ue=n.COLOR_BUFFER_BIT,Te=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=r.get(L),oe=A.length>1;if(oe)for(let Re=0;Re<A.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<A.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let U=r.get(A[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,j,pe,0,0,j,pe,ue,n.NEAREST),d===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&nn.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Re=0;Re<A.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let U=r.get(A[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&d){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function mt(L){return Math.min(o.maxSamples,L.samples)}function Ae(L){let A=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function rn(L){let A=u.render.frame;m.get(L)!==A&&(m.set(L,A),L.update())}function et(L,A){let j=L.colorSpace,pe=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Bo&&j!==sr&&(Pt.getTransfer(j)===qt?(pe!==wi||ue!==oi)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",j)),A}function it(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=Ye,this.resetTextureUnits=ce,this.getTextureUnits=he,this.setTextureUnits=Ve,this.setTexture2D=De,this.setTexture2DArray=Be,this.setTexture3D=Ke,this.setTextureCube=ke,this.rebindTextures=xt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Ae,this.dispose=Y}function SP(n,e){function t(r,o=sr){let a,u=Pt.getTransfer(o);if(r===oi)return n.UNSIGNED_BYTE;if(r===Cd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Pd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Kg)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===e0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===Jg)return n.BYTE;if(r===Qg)return n.SHORT;if(r===yl)return n.UNSIGNED_SHORT;if(r===Rd)return n.INT;if(r===xr)return n.UNSIGNED_INT;if(r===Hi)return n.FLOAT;if(r===Mr)return n.HALF_FLOAT;if(r===t0)return n.ALPHA;if(r===n0)return n.RGB;if(r===wi)return n.RGBA;if(r===ms)return n.DEPTH_COMPONENT;if(r===Ms)return n.DEPTH_STENCIL;if(r===Id)return n.RED;if(r===Nd)return n.RED_INTEGER;if(r===oo)return n.RG;if(r===Ld)return n.RG_INTEGER;if(r===Dd)return n.RGBA_INTEGER;if(r===Gu||r===Wu||r===Xu||r===qu)if(u===qt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Gu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Wu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Gu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Wu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kd||r===Fd||r===Ud||r===zd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===kd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ud)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Od||r===Bd||r===Hd||r===Vd||r===Gd||r===Yu||r===Wd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Od||r===Bd)return u===qt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Hd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===Vd)return a.COMPRESSED_R11_EAC;if(r===Gd)return a.COMPRESSED_SIGNED_R11_EAC;if(r===Yu)return a.COMPRESSED_RG11_EAC;if(r===Wd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Xd||r===qd||r===Yd||r===$d||r===jd||r===Zd||r===Jd||r===Qd||r===Kd||r===eh||r===th||r===nh||r===ih||r===rh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$d)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===jd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Zd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Kd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===eh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===th)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ih)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===rh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===sh||r===oh||r===ah)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===sh)return u===qt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===oh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ah)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lh||r===uh||r===$u||r===ch)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===lh)return a.COMPRESSED_RED_RGTC1_EXT;if(r===uh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$u)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ch)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zo?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}var xP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MP=`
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

}`,E0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new ir({vertexShader:xP,fragmentShader:MP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oi(new bs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T0=class extends Vr{constructor(e,t){super();let r=this,o=null,a=1,u=null,f="local-floor",d=1,h=null,m=null,g=null,b=null,y=null,_=null,w=typeof XRWebGLBinding<"u",x=new E0,S={},E=t.getContextAttributes(),I=null,R=null,D=[],N=[],M=new me,P=null,G=null,k=new Zn;k.viewport=new jt;let O=new Zn;O.viewport=new jt;let W=[k,O],J=new wd,B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let De=D[ie];return De===void 0&&(De=new sl,D[ie]=De),De.getTargetRaySpace()},this.getControllerGrip=function(ie){let De=D[ie];return De===void 0&&(De=new sl,D[ie]=De),De.getGripSpace()},this.getHand=function(ie){let De=D[ie];return De===void 0&&(De=new sl,D[ie]=De),De.getHandSpace()};function se(ie){let De=N.indexOf(ie.inputSource);if(De===-1)return;let Be=D[De];Be!==void 0&&(Be.update(ie.inputSource,ie.frame,h||u),Be.dispatchEvent({type:ie.type,data:ie.inputSource}))}function q(){o.removeEventListener("select",se),o.removeEventListener("selectstart",se),o.removeEventListener("selectend",se),o.removeEventListener("squeeze",se),o.removeEventListener("squeezestart",se),o.removeEventListener("squeezeend",se),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",ge);for(let ie=0;ie<D.length;ie++){let De=N[ie];De!==null&&(N[ie]=null,D[ie].disconnect(De))}B=null,Y=null,x.reset();for(let ie in S)delete S[ie];if(e.setRenderTarget(I),y=null,b=null,g=null,o=null,R=null,Ye.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(M.width,M.height,!1),G!==null){let ie=G.camera;ie.fov=G.fov,ie.zoom=G.zoom,ie.updateProjectionMatrix(),G=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,r.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){f=ie,r.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return b!==null?b:y},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(o,t)),g},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(ie){if(o=ie,o!==null){if(I=e.getRenderTarget(),o.addEventListener("select",se),o.addEventListener("selectstart",se),o.addEventListener("selectend",se),o.addEventListener("squeeze",se),o.addEventListener("squeezestart",se),o.addEventListener("squeezeend",se),o.addEventListener("end",q),o.addEventListener("inputsourceschange",ge),E.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(M),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Ke=null,ke=null;E.depth&&(ke=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=E.stencil?Ms:ms,Ke=E.stencil?Zo:xr);let Qe={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:a};g=this.getBinding(),b=g.createProjectionLayer(Qe),o.updateRenderState({layers:[b]}),e.setPixelRatio(1),e.setSize(b.textureWidth,b.textureHeight,!1),R=new Ui(b.textureWidth,b.textureHeight,{format:wi,type:oi,depthTexture:new vs(b.textureWidth,b.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}else{let Be={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};y=new XRWebGLLayer(o,t,Be),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),R=new Ui(y.framebufferWidth,y.framebufferHeight,{format:wi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await o.requestReferenceSpace(f),Ye.setContext(o),Ye.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ge(ie){for(let De=0;De<ie.removed.length;De++){let Be=ie.removed[De],Ke=N.indexOf(Be);Ke>=0&&(N[Ke]=null,D[Ke].disconnect(Be))}for(let De=0;De<ie.added.length;De++){let Be=ie.added[De],Ke=N.indexOf(Be);if(Ke===-1){for(let Qe=0;Qe<D.length;Qe++)if(Qe>=N.length){N.push(Be),Ke=Qe;break}else if(N[Qe]===null){N[Qe]=Be,Ke=Qe;break}if(Ke===-1)break}let ke=D[Ke];ke&&ke.connect(Be)}}function te(ie,De){De===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(De.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(o===null)return;let De=ie.near,Be=ie.far;x.texture!==null&&(x.depthNear>0&&(De=x.depthNear),x.depthFar>0&&(Be=x.depthFar)),J.near=O.near=k.near=De,J.far=O.far=k.far=Be,(B!==J.near||Y!==J.far)&&(o.updateRenderState({depthNear:J.near,depthFar:J.far}),B=J.near,Y=J.far),J.layers.mask=ie.layers.mask|6,k.layers.mask=J.layers.mask&-5,O.layers.mask=J.layers.mask&-3;let Ke=ie.parent,ke=J.cameras;te(J,Ke);for(let Qe=0;Qe<ke.length;Qe++)te(ke[Qe],Ke);J.projectionMatrix.copy(k.projectionMatrix),J.projectionMatrixInverse.copy(k.projectionMatrixInverse),G===null&&ie.isPerspectiveCamera&&(G={camera:ie,fov:ie.fov,zoom:ie.zoom}),ce(ie,J,Ke)};function ce(ie,De,Be){Be===null?ie.matrix.copy(De.matrixWorld):(ie.matrix.copy(Be.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(De.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(De.projectionMatrix),ie.projectionMatrixInverse.copy(De.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Ho*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(b===null&&y===null))return d},this.setFoveation=function(ie){d=ie,b!==null&&(b.fixedFoveation=ie),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(J)},this.getCameraTexture=function(ie){return S[ie]};let he=null;function Ve(ie,De){if(m=De.getViewerPose(h||u),_=De,m!==null){let Be=m.views;y!==null&&(e.setRenderTargetFramebuffer(R,y.framebuffer),e.setRenderTarget(R));let Ke=!1;Be.length!==J.cameras.length&&(J.cameras.length=0,Ke=!0);for(let nt=0;nt<Be.length;nt++){let vt=Be[nt],ft=null;if(y!==null)ft=y.getViewport(vt);else{let Me=g.getViewSubImage(b,vt);ft=Me.viewport,nt===0&&(e.setRenderTargetTextures(R,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(R))}let fe=W[nt];fe===void 0&&(fe=new Zn,fe.layers.enable(nt),fe.viewport=new jt,W[nt]=fe),fe.matrix.fromArray(vt.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(vt.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(ft.x,ft.y,ft.width,ft.height),nt===0&&(J.matrix.copy(fe.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ke===!0&&J.cameras.push(fe)}let ke=o.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){g=r.getBinding();let nt=g.getDepthInformation(Be[0]);nt&&nt.isValid&&nt.texture&&x.init(nt,o.renderState)}if(ke&&ke.includes("camera-access")&&w){e.state.unbindTexture(),g=r.getBinding();for(let nt=0;nt<Be.length;nt++){let vt=Be[nt].camera;if(vt){let ft=S[vt];ft||(ft=new Au,S[vt]=ft);let fe=g.getCameraImage(vt);ft.sourceTexture=fe}}}}for(let Be=0;Be<D.length;Be++){let Ke=N[Be],ke=D[Be];Ke!==null&&ke!==void 0&&ke.update(Ke,De,h||u)}he&&he(ie,De),De.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:De}),_=null}let Ye=new yx;Ye.setAnimationLoop(Ve),this.setAnimationLoop=function(ie){he=ie},this.dispose=function(){}}},wP=new ct,Rx=new pt;Rx.set(-1,0,0,0,1,0,0,0,1);function EP(n,e){function t(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function r(x,S){S.color.getRGB(x.fogColor.value,h0(n)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function o(x,S,E,I,R){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?a(x,S):S.isMeshLambertMaterial?(a(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(a(x,S),g(x,S)):S.isMeshPhongMaterial?(a(x,S),m(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(a(x,S),b(x,S),S.isMeshPhysicalMaterial&&y(x,S,R)):S.isMeshMatcapMaterial?(a(x,S),_(x,S)):S.isMeshDepthMaterial?a(x,S):S.isMeshDistanceMaterial?(a(x,S),w(x,S)):S.isMeshNormalMaterial?a(x,S):S.isLineBasicMaterial?(u(x,S),S.isLineDashedMaterial&&f(x,S)):S.isPointsMaterial?d(x,S,E,I):S.isSpriteMaterial?h(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function a(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,t(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===pi&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,t(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===pi&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,t(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,t(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);let E=e.get(S),I=E.envMap,R=E.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(wP.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Rx),x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,x.aoMapTransform))}function u(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform))}function f(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function d(x,S,E,I){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*E,x.scale.value=I*.5,S.map&&(x.map.value=S.map,t(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function h(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function m(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function g(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function b(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function y(x,S,E){x.ior.value=S.ior,S.diffuseRoughness>0&&(x.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===pi&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.retroreflectivity>0&&(x.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=E.texture,x.transmissionSamplerSize.value.set(E.width,E.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,S){S.matcap&&(x.matcap.value=S.matcap)}function w(x,S){let E=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(E.matrixWorld),x.nearDistance.value=E.shadow.camera.near,x.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function TP(n,e,t,r){let o={},a={};function u(E,I){let R=I.program;r.uniformBlockBinding(E,R,o[E.id])}function f(E,I){let R=o[E.id];R===void 0&&(_(E),R=d(E),o[E.id]=R,E.addEventListener("dispose",x));let D=I.program;r.updateUBOMapping(E,D);let N=e.render.frame;a[E.id]!==N&&(h(E),a[E.id]=N)}function d(E){let I=n.createBuffer(),R=E.__size,D=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,R,D),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function h(E){let I=o[E.id],R=E.uniforms,D=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let N=0,M=R.length;N<M;N++){let P=R[N];if(Array.isArray(P))for(let G=0,k=P.length;G<k;G++)m(P[G],N,G,D);else m(P,N,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(E,I,R,D){if(b(E,I,R,D)===!0){let N=E.__offset,M=E.value;if(Array.isArray(M)){let P=0;for(let G=0;G<M.length;G++){let k=M[G],O=w(k,!0);g(k,E.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else g(M,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,N,E.__data)}}function g(E,I,R){typeof E=="number"||typeof E=="boolean"?I[R]=E:E.isMatrix3?(I[R]=E.elements[0],I[R+1]=E.elements[1],I[R+2]=E.elements[2],I[R+3]=0,I[R+4]=E.elements[3],I[R+5]=E.elements[4],I[R+6]=E.elements[5],I[R+7]=0,I[R+8]=E.elements[6],I[R+9]=E.elements[7],I[R+10]=E.elements[8],I[R+11]=0):ArrayBuffer.isView(E)?I.set(E.subarray(0,I.length-R),R):E.toArray(I,R)}function b(E,I,R,D){let N=E.value,M=I+"_"+R;if(Array.isArray(N)){D[M]===void 0&&(D[M]=[]);let P=D[M],G=!1;for(let k=0;k<N.length;k++)y(N[k],P,k)===!0&&(G=!0);return G}return y(N,D,M)}function y(E,I,R){if(I[R]===void 0)return typeof E=="number"||typeof E=="boolean"?I[R]=E:ArrayBuffer.isView(E)?I[R]=E.slice():I[R]=E.clone(),!0;{let D=I[R];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return I[R]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(D.equals(E)===!1)return D.copy(E),!0}}return!1}function _(E){let I=E.uniforms,R=0,D=16;for(let M=0,P=I.length;M<P;M++){let G=Array.isArray(I[M])?I[M]:[I[M]];for(let k=0,O=G.length;k<O;k++){let W=G[k],J=Array.isArray(W.value)?W.value:[W.value],B=Array.isArray(I[M])||Array.isArray(W.value),Y=R;for(let q=0,ge=J.length;q<ge;q++){let te=J[q],ce=w(te,B),he=R%D,Ve=he%ce.boundary,Ye=he+Ve;R+=Ve,Ye!==0&&D-Ye<ce.storage&&(R+=D-Ye),q===0&&(Y=R),R+=ce.storage}let se=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new se((R-Y)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Y}}let N=R%D;return N>0&&(R+=D-N),E.__size=R,E.__cache={},this}function w(E,I){let R={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(R.boundary=4,R.storage=4):E.isVector2?(R.boundary=8,R.storage=8):E.isVector3||E.isColor?(R.boundary=16,R.storage=12):E.isVector4?(R.boundary=16,R.storage=16):E.isMatrix3?(R.boundary=16,R.storage=48):E.isMatrix4?(R.boundary=16,R.storage=64):E.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(R.boundary=16,R.storage=E.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",E),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function x(E){let I=E.target;I.removeEventListener("dispose",x),n.deleteBuffer(o[I.id]),delete o[I.id],delete a[I.id]}function S(){for(let E in o)n.deleteBuffer(o[E]);o={},a={}}return{bind:u,update:f,dispose:S}}var AP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yr=null;function RP(){return Yr===null&&(Yr=new ol(AP,16,16,oo,Mr),Yr.name="DFG_LUT",Yr.minFilter=hi,Yr.magFilter=hi,Yr.wrapS=Or,Yr.wrapT=Or,Yr.generateMipmaps=!1,Yr.needsUpdate=!0),Yr}var gh=class{constructor(e={}){let{canvas:t=OS(),context:r=null,depth:o=!0,stencil:a=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:b=!1,outputBufferType:y=oi}=e;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=u;let w=y,x=new Set([Dd,Ld,Nd]),S=new Set([oi,xr,yl,Zo,Cd,Pd]),E=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},D=null,N=null,M=[],P=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,O=!1,W=null,J=null,B=null,Y=null;this._outputColorSpace=_n;let se=0,q=0,ge=null,te=-1,ce=null,he=new jt,Ve=new jt,Ye=null,ie=new Je(0),De=0,Be=t.width,Ke=t.height,ke=1,Qe=null,Ot=null,nt=new jt(0,0,Be,Ke),vt=new jt(0,0,Be,Ke),ft=!1,fe=new eo,Me=new rd,be=!1,ze=!1,Ie=new ct,at=new z,Ge=new jt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function kt(){return ge===null?ke:1}let V=r;function nn(C,H){return t.getContext(C,H)}let ht,mt,Ae,rn,et,it,L,A,j,pe,ue,Te,Pe,oe,ae,Re,U,le,re,Ce,Se,we,je;try{let C={alpha:!0,depth:o,stencil:a,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),V===null){let H="webgl2";if(V=nn(H,C),V===null)throw nn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(C){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),lt("WebGLRenderer: "+C.message),C}function bt(){ht=new OC(V),ht.init(),Se=new SP(V,ht),mt=new RC(V,ht,e,Se),Ae=new bP(V,ht),mt.reversedDepthBuffer&&b&&Ae.buffers.depth.setReversed(!0),J=V.createFramebuffer(),B=V.createFramebuffer(),Y=V.createFramebuffer(),rn=new VC(V),et=new sP,it=new _P(V,ht,Ae,et,mt,Se,rn),L=new zC(k),A=new WA(V),we=new TC(V,A),j=new BC(V,A,rn,we),pe=new WC(V,j,A,we,rn),le=new GC(V,mt,it),ae=new CC(et),ue=new rP(k,L,ht,mt,we,ae),Te=new EP(k,et),Pe=new aP,oe=new hP(ht),U=new EC(k,L,Ae,pe,_,d),Re=new yP(k,pe,mt),je=new TP(V,rn,mt,Ae),re=new AC(V,ht,rn),Ce=new HC(V,ht,rn),rn.programs=ue.programs,k.capabilities=mt,k.extensions=ht,k.properties=et,k.renderLists=Pe,k.shadowMap=Re,k.state=Ae,k.info=rn}w!==oi&&(G=new qC(w,t.width,t.height,f,o,a));let ve=new T0(k,V);this.xr=ve,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(C){C!==void 0&&(ke=C,this.setSize(Be,Ke,!1))},this.getSize=function(C){return C.set(Be,Ke)},this.setSize=function(C,H,K=!0){if(ve.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=C,Ke=H,t.width=Math.floor(C*ke),t.height=Math.floor(H*ke),K===!0&&(t.style.width=C+"px",t.style.height=H+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(Be*ke,Ke*ke).floor()},this.setDrawingBufferSize=function(C,H,K){Be=C,Ke=H,ke=K,t.width=Math.floor(C*K),t.height=Math.floor(H*K),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(w===oi){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(he)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,H,K,$){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,H,K,$),Ae.viewport(he.copy(nt).multiplyScalar(kt()).round())},this.getScissor=function(C){return C.copy(vt)},this.setScissor=function(C,H,K,$){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,H,K,$),Ae.scissor(Ve.copy(vt).multiplyScalar(kt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){Ae.setScissorTest(ft=C)},this.setOpaqueSort=function(C){Qe=C},this.setTransparentSort=function(C){Ot=C},this.getClearColor=function(C){return C.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,K=!0){let $=0;if(C){let Z=!1;if(ge!==null){let xe=ge.texture.format;Z=x.has(xe)}if(Z){let xe=ge.texture.type,Fe=S.has(xe),Ee=U.getClearColor(),Ue=U.getClearAlpha(),$e=Ee.r,We=Ee.g,Mt=Ee.b;Fe?(E[0]=$e,E[1]=We,E[2]=Mt,E[3]=Ue,V.clearBufferuiv(V.COLOR,0,E)):(I[0]=$e,I[1]=We,I[2]=Mt,I[3]=Ue,V.clearBufferiv(V.COLOR,0,I))}else $|=V.COLOR_BUFFER_BIT}H&&($|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),W=C},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),U.dispose(),Pe.dispose(),oe.dispose(),it.dispose(),et.dispose(),L.dispose(),pe.dispose(),j.dispose(),we.dispose(),je.dispose(),ue.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",mo),ve.removeEventListener("sessionend",go),cr.stop()};function tt(C){C.preventDefault(),bu("WebGLRenderer: Context Lost."),O=!0}function yt(){bu("WebGLRenderer: Context Restored."),O=!1;let C=rn.autoReset,H=Re.enabled,K=Re.autoUpdate,$=Re.needsUpdate,Z=Re.type;bt(),rn.autoReset=C,Re.enabled=H,Re.autoUpdate=K,Re.needsUpdate=$,Re.type=Z}function Ne(C){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Bt(C){let H=C.target;H.removeEventListener("dispose",Bt),Sn(H)}function Sn(C){Ei(C),et.remove(C)}function Ei(C){let H=et.get(C).programs;H!==void 0&&(H.forEach(function(K){ue.releaseProgram(K)}),C.isShaderMaterial&&ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,K,$,Z,xe){H===null&&(H=dt);let Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ee=bo(C,H,K,$,Z);Ae.setMaterial($,Fe);let Ue=K.index,$e=1;if($.wireframe===!0){if(Ue=j.getWireframeAttribute(K),Ue===void 0)return;$e=2}let We=K.drawRange,Mt=K.attributes.position,Xe=We.start*$e,Tt=(We.start+We.count)*$e;xe!==null&&(Xe=Math.max(Xe,xe.start*$e),Tt=Math.min(Tt,(xe.start+xe.count)*$e)),Ue!==null?(Xe=Math.max(Xe,0),Tt=Math.min(Tt,Ue.count)):Mt!=null&&(Xe=Math.max(Xe,0),Tt=Math.min(Tt,Mt.count));let cn=Tt-Xe;if(cn<0||cn===1/0)return;we.setup(Z,$,Ee,K,Ue);let Zt,Gt=re;if(Ue!==null&&(Zt=A.get(Ue),Gt=Ce,Gt.setIndex(Zt)),Z.isMesh)$.wireframe===!0?(Ae.setLineWidth($.wireframeLinewidth*kt()),Gt.setMode(V.LINES)):Gt.setMode(V.TRIANGLES);else if(Z.isLine){let Tn=$.linewidth;Tn===void 0&&(Tn=1),Ae.setLineWidth(Tn*kt()),Z.isLineSegments?Gt.setMode(V.LINES):Z.isLineLoop?Gt.setMode(V.LINE_LOOP):Gt.setMode(V.LINE_STRIP)}else Z.isPoints?Gt.setMode(V.POINTS):Z.isSprite&&Gt.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Gt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Tn=Z._multiDrawStarts,qe=Z._multiDrawCounts,Wt=Z._multiDrawCount,rt=Ue?A.get(Ue).bytesPerElement:1,Wi=et.get($).currentProgram.getUniforms();for(let yn=0;yn<Wt;yn++)Wi.setValue(V,"_gl_DrawID",yn),Gt.render(Tn[yn]/rt,qe[yn])}else if(Z.isInstancedMesh)Gt.renderInstances(Xe,cn,Z.count);else if(K.isInstancedBufferGeometry){let Tn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,qe=Math.min(K.instanceCount,Tn);Gt.renderInstances(Xe,cn,qe)}else Gt.render(Xe,cn)};function ur(C,H,K,$){W!==null&&C.isNodeMaterial&&W.setObject($,C),be===!0&&ae.setState(C,K,!1),C.transparent===!0&&C.side===Ln&&C.forceSinglePass===!1?(C.side=pi,C.needsUpdate=!0,vi(C,H,$),C.side=so,C.needsUpdate=!0,vi(C,H,$),C.side=Ln):vi(C,H,$)}this.compile=function(C,H,K=null){K===null&&(K=C),W!==null&&W.renderStart(C,H,K),N=oe.get(K),N.init(H),P.push(N),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),C!==K&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),N.setupLights(),W!==null&&W.updateLights(N.state.lightsArray),ze=this.localClippingEnabled,be=ae.init(this.clippingPlanes,ze),be===!0&&ae.setGlobalState(this.clippingPlanes,H),W!==null&&Re.render(N.state.shadowsArray,K,H);let $=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let Fe=0;Fe<xe.length;Fe++){let Ee=xe[Fe];ur(Ee,K,H,Z),$.add(Ee)}else ur(xe,K,H,Z),$.add(xe)}),N=P.pop(),W!==null&&W.renderEnd(),$},this.compileAsync=function(C,H,K=null){let $=this.compile(C,H,K);return new Promise(Z=>{function xe(){if($.forEach(function(Fe){let Ue=et.get(Fe).currentProgram;(Ue===void 0||Ue.isReady())&&$.delete(Fe)}),$.size===0){Z(C);return}setTimeout(xe,10)}ht.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Rs=null;function hc(C){Rs&&Rs(C)}function mo(){cr.stop()}function go(){cr.start()}let cr=new yx;cr.setAnimationLoop(hc),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(C){Rs=C,ve.setAnimationLoop(C),C===null?cr.stop():cr.start()},ve.addEventListener("sessionstart",mo),ve.addEventListener("sessionend",go),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;W!==null&&W.renderStart(C,H);let K=ve.enabled===!0&&ve.isPresenting===!0,$=G!==null&&(ge===null||K)&&G.begin(k,ge);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(H),H=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(k,C,H,ge),N=oe.get(C,P.length),N.init(H),N.state.textureUnits=it.getTextureUnits(),P.push(N),Ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Me.setFromArrayCamera(H):fe.setFromProjectionMatrix(Ie,er,H.reversedDepth),ze=this.localClippingEnabled,be=ae.init(this.clippingPlanes,ze),D=Pe.get(C,M.length),D.init(),M.push(D),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Fe=k.xr.getDepthSensingMesh();Fe!==null&&fr(Fe,H,-1/0,k.sortObjects)}fr(C,H,0,k.sortObjects),D.finish(),W!==null&&W.updateLights(N.state.lightsArray),k.sortObjects===!0&&D.sort(Qe,Ot),xt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,xt&&U.addToRenderList(D,C),this.info.autoReset===!0&&this.info.reset(),be===!0&&ae.beginShadows();let Z=N.state.shadowsArray;if(Re.render(Z,C,H),be===!0&&ae.endShadows(),($&&G.hasRenderPass())===!1){let Fe=D.opaque,Ee=D.transmissive;if(N.setupLights(),H.isArrayCamera){let Ue=H.cameras;if(Ee.length>0)for(let $e=0,We=Ue.length;$e<We;$e++){let Mt=Ue[$e];vo(Fe,Ee,C,Mt)}xt&&U.render(C);for(let $e=0,We=Ue.length;$e<We;$e++){let Mt=Ue[$e];Pl(D,C,Mt,Mt.viewport)}}else Ee.length>0&&vo(Fe,Ee,C,H),xt&&U.render(C),Pl(D,C,H)}ge!==null&&q===0&&(it.updateMultisampleRenderTarget(ge),it.updateRenderTargetMipmap(ge)),$&&G.end(k),C.isScene===!0&&C.onAfterRender(k,C,H),we.resetDefaultState(),te=-1,ce=null,P.pop(),P.length>0?(N=P[P.length-1],it.setTextureUnits(N.state.textureUnits),be===!0&&ae.setGlobalState(k.clippingPlanes,N.state.camera)):N=null,M.pop(),M.length>0?D=M[M.length-1]:D=null,W!==null&&W.renderEnd()};function fr(C,H,K,$){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)N.pushLight(C),C.castShadow&&N.pushShadow(C);else if(C.isSprite){let Fe=H.isArrayCamera?Me:fe;if(!C.frustumCulled||C.intersectsFrustum(Fe)){$&&Ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ie);let Ee=pe.update(C),Ue=C.material;Ue.visible&&D.push(C,Ee,Ue,K,Ge.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Fe=H.isArrayCamera?Me:fe;if(!C.frustumCulled||C.intersectsFrustum(Fe)){let Ee=pe.update(C),Ue=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ge.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ge.copy(Ee.boundingSphere.center)),Ge.applyMatrix4(C.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ue)){let $e=Ee.groups;for(let We=0,Mt=$e.length;We<Mt;We++){let Xe=$e[We],Tt=Ue[Xe.materialIndex];Tt&&Tt.visible&&D.push(C,Ee,Tt,K,Ge.z,Xe,H)}}else Ue.visible&&D.push(C,Ee,Ue,K,Ge.z,null,H)}}}let xe=C.children;for(let Fe=0,Ee=xe.length;Fe<Ee;Fe++)fr(xe[Fe],H,K,$)}function Pl(C,H,K,$){let{opaque:Z,transmissive:xe,transparent:Fe}=C;N.setupLightsView(K),be===!0&&ae.setGlobalState(k.clippingPlanes,K),$&&Ae.viewport(he.copy($)),Z.length>0&&Cs(Z,H,K),xe.length>0&&Cs(xe,H,K),Fe.length>0&&Cs(Fe,H,K),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function vo(C,H,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[$.id]===void 0){let Xe=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[$.id]=new Ui(1,1,{generateMipmaps:!0,type:Xe?Mr:oi,minFilter:xs,samples:Math.max(4,mt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let xe=N.state.transmissionRenderTarget[$.id],Fe=$.viewport||he;xe.setSize(Fe.z*k.transmissionResolutionScale,Fe.w*k.transmissionResolutionScale);let Ee=k.getRenderTarget(),Ue=k.getActiveCubeFace(),$e=k.getActiveMipmapLevel();k.setRenderTarget(xe),k.getClearColor(ie),De=k.getClearAlpha(),De<1&&k.setClearColor(16777215,.5),k.clear(),xt&&U.render(K);let We=k.toneMapping;k.toneMapping=rr;let Mt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),N.setupLightsView($),be===!0&&ae.setGlobalState(k.clippingPlanes,$),Cs(C,K,$),it.updateMultisampleRenderTarget(xe),it.updateRenderTargetMipmap(xe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Tt=0,cn=H.length;Tt<cn;Tt++){let Zt=H[Tt],{object:Gt,geometry:Tn,material:qe,group:Wt}=Zt;if(qe.side===Ln&&Gt.layers.test($.layers)){let rt=qe.side;qe.side=pi,qe.needsUpdate=!0,sa(Gt,K,$,Tn,qe,Wt),qe.side=rt,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(it.updateMultisampleRenderTarget(xe),it.updateRenderTargetMipmap(xe))}k.setRenderTarget(Ee,Ue,$e),k.setClearColor(ie,De),Mt!==void 0&&($.viewport=Mt),k.toneMapping=We}function Cs(C,H,K){let $=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,xe=C.length;Z<xe;Z++){let Fe=C[Z],{object:Ee,geometry:Ue,group:$e}=Fe,We=Fe.material;We.allowOverride===!0&&$!==null&&(We=$),Ee.layers.test(K.layers)&&sa(Ee,H,K,Ue,We,$e)}}function sa(C,H,K,$,Z,xe){W!==null&&Z.isNodeMaterial&&W.setObject(C,Z),C.onBeforeRender(k,H,K,$,Z,xe),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(k,H,K,$,C,xe),Z.transparent===!0&&Z.side===Ln&&Z.forceSinglePass===!1?(Z.side=pi,Z.needsUpdate=!0,k.renderBufferDirect(K,H,$,Z,C,xe),Z.side=so,Z.needsUpdate=!0,k.renderBufferDirect(K,H,$,Z,C,xe),Z.side=Ln):k.renderBufferDirect(K,H,$,Z,C,xe),C.onAfterRender(k,H,K,$,Z,xe)}function dr(C){let H=0;for(let K of C)K.texture!==null&&H++;return H}function vi(C,H,K){H.isScene!==!0&&(H=dt);let $=et.get(C),Z=N.state.lights,xe=N.state.shadowsArray,Fe=Z.state.version,Ee=ue.getParameters(C,Z.state,xe,H,K,N.state.lightProbeGridArray),Ue=ue.getProgramCacheKey(Ee),$e=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=L.get(C.envMap||$.environment,We),$.envMapRotation=$.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",Bt),$e=new Map,$.programs=$e,$.programVariants=new Map);let Mt=$e.get(Ue);if(Mt!==void 0){if($.currentProgram===Mt&&$.lightsStateVersion===Fe)return Ps(C,Ee),Mt}else Ee.uniforms=ue.getUniforms(C),W!==null&&C.isNodeMaterial&&W.build(C,K,Ee),C.onBeforeCompile(Ee,k),Mt=ue.acquireProgram(Ee,Ue),$e.set(Ue,Mt),$.uniforms=Ee.uniforms;let Xe=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=ae.uniform),Ps(C,Ee),$.needsLights=mc(C),$.lightsStateVersion=Fe,$.needsLights&&(Xe.ambientLightColor.value=Z.state.ambient,Xe.lightProbe.value=Z.state.probe,Xe.sunLights.value=Z.state.sun,Xe.sunLightShadows.value=Z.state.sunShadow,Xe.directionalLights.value=Z.state.directional,Xe.directionalLightShadows.value=Z.state.directionalShadow,Xe.spotLights.value=Z.state.spot,Xe.spotLightShadows.value=Z.state.spotShadow,Xe.rectAreaLights.value=Z.state.rectArea,Xe.ltc_1.value=Z.state.rectAreaLTC1,Xe.ltc_2.value=Z.state.rectAreaLTC2,Xe.pointLights.value=Z.state.point,Xe.pointLightShadows.value=Z.state.pointShadow,Xe.hemisphereLights.value=Z.state.hemi,Xe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Xe.sunShadowCascade.value=Z.state.sunShadowCascade,Xe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xe.spotLightMatrix.value=Z.state.spotLightMatrix,Xe.spotLightMap.value=Z.state.spotLightMap,Xe.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=dr(N.state.lightProbeGridArray),$.currentProgram=Mt,$.uniformsList=null,Mt}function yo(C,H,K,$,Z){let xe=et.get(C),Fe=xe.currentProgram.id+","+$+","+Z,Ee=xe.programVariants.get(Fe);return Ee===void 0?(Ee=vi(C,H,K),xe.programVariants.set(Fe,Ee)):(xe.currentProgram=Ee,xe.uniformsList=null,xe.outputColorSpace=$,xe.toneMapping=Z),Ee}function oa(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=bl.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Ps(C,H){let K=et.get(C);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function bo(C,H,K,$,Z){H.isScene!==!0&&(H=dt),it.resetTextureUnits();let xe=H.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,Ee=ge===null?k.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Pt.workingColorSpace,Ue=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,$e=L.get($.envMap||Fe,Ue),We=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Mt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!K.morphAttributes.position,Tt=!!K.morphAttributes.normal,cn=!!K.morphAttributes.color,Zt=rr;$.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Zt=k.toneMapping);let Gt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Tn=Gt!==void 0?Gt.length:0,qe=et.get($),Wt=N.state.lights;if(be===!0&&(ze===!0||C!==ce)){let Kt=C===ce&&$.id===te;ae.setState($,C,Kt)}let rt=!1,Wi=!1;$.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Wt.state.version||Z.isBatchedMesh&&qe.batching===!1||!Z.isBatchedMesh&&qe.batching===!0||Z.isBatchedMesh&&qe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&qe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&qe.instancing===!1||!Z.isInstancedMesh&&qe.instancing===!0||Z.isSkinnedMesh&&qe.skinning===!1||!Z.isSkinnedMesh&&qe.skinning===!0||Z.isInstancedMesh&&qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qe.instancingMorph===!1&&Z.morphTexture!==null||qe.envMap!==$e||$.fog===!0&&qe.fog!==xe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==We||qe.vertexTangents!==Mt||qe.morphTargets!==Xe||qe.morphNormals!==Tt||qe.morphColors!==cn||qe.morphTargetsCount!==Tn||qe.numLightProbeGrids!==dr(N.state.lightProbeGridArray)?rt=!0:(qe.outputColorSpace!==Ee||qe.toneMapping!==Zt)&&(Wi=!0):(rt=!0,qe.__version=$.version);let yn=qe.currentProgram;(rt===!0||Wi===!0)&&(yn=Wi===!0?yo($,H,Z,Ee,Zt):vi($,H,Z),W&&$.isNodeMaterial&&W.onUpdateProgram($,yn,qe));let Qr=!1,Xi=!1,Gn=!1,Rt=yn.getUniforms(),xn=qe.uniforms;if(Ae.useProgram(yn.program)&&(Qr=!0,Xi=!0,Gn=!0),$.id!==te&&(te=$.id,Xi=!0),Qr||ce!==C){Ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Rt.setValue(V,"projectionMatrix",C.projectionMatrix),Rt.setValue(V,"viewMatrix",C.matrixWorldInverse);let Mn=Rt.map.cameraPosition;Mn!==void 0&&Mn.setValue(V,at.setFromMatrixPosition(C.matrixWorld)),mt.logarithmicDepthBuffer&&Rt.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Rt.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),ce!==C&&(ce=C,Xi=!0,Gn=!0)}if(qe.needsLights&&(Wt.state.sunShadowMap.length>0&&Rt.setValue(V,"sunShadowMap",Wt.state.sunShadowMap,it),Wt.state.directionalShadowMap.length>0&&Rt.setValue(V,"directionalShadowMap",Wt.state.directionalShadowMap,it),Wt.state.spotShadowMap.length>0&&Rt.setValue(V,"spotShadowMap",Wt.state.spotShadowMap,it),Wt.state.pointShadowMap.length>0&&Rt.setValue(V,"pointShadowMap",Wt.state.pointShadowMap,it)),Z.isSkinnedMesh){Rt.setOptional(V,Z,"bindMatrix"),Rt.setOptional(V,Z,"bindMatrixInverse");let Kt=Z.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Rt.setValue(V,"boneTexture",Kt.boneTexture,it))}Z.isBatchedMesh&&(Rt.setOptional(V,Z,"batchingTexture"),Rt.setValue(V,"batchingTexture",Z._matricesTexture,it),Rt.setOptional(V,Z,"batchingIdTexture"),Rt.setValue(V,"batchingIdTexture",Z._indirectTexture,it),Rt.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Rt.setValue(V,"batchingColorTexture",Z._colorsTexture,it));let ui=K.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&le.update(Z,K,yn),(Xi||qe.receiveShadow!==Z.receiveShadow)&&(qe.receiveShadow=Z.receiveShadow,Rt.setValue(V,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(xn.envMapIntensity.value=H.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=RP()),Xi){if(Rt.setValue(V,"toneMappingExposure",k.toneMappingExposure),qe.needsLights&&pc(xn,Gn),xe&&$.fog===!0&&Te.refreshFogUniforms(xn,xe),Te.refreshMaterialUniforms(xn,$,ke,Ke,N.state.transmissionRenderTarget[C.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Kt=R,Mn=0;for(let qi of N.state.lightProbeGridArray)qi.texture!==null&&(Kt.textures[Mn]=qi.texture,Kt.min[Mn]=qi.boundingBox.min,Kt.max[Mn]=qi.boundingBox.max,Kt.resolution[Mn]=qi.resolution,Mn++);for(let qi in Kt)Kt[qi].length=Mn;xn.probesSH.value=Kt.textures,xn.probesMin.value=Kt.min,xn.probesMax.value=Kt.max,xn.probesResolution.value=Kt.resolution}bl.upload(V,oa(qe),xn,it)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(bl.upload(V,oa(qe),xn,it),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Rt.setValue(V,"center",Z.center),Rt.setValue(V,"modelViewMatrix",Z.modelViewMatrix),Rt.setValue(V,"normalMatrix",Z.normalMatrix),Rt.setValue(V,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Kt=$.uniformsGroups;for(let Mn=0,qi=Kt.length;Mn<qi;Mn++){let Nl=Kt[Mn];je.update(Nl,yn),je.bind(Nl,yn)}}return yn}function pc(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function mc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(C,H,K){let $=et.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),et.get(C.texture).__webglTexture=H,et.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let K=et.get(C);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,K=0){ge=C,se=H,q=K;let $=null,Z=!1,xe=!1;if(C){let Ee=et.get(C);if(Ee.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(V.FRAMEBUFFER,Ee.__webglFramebuffer),he.copy(C.viewport),Ve.copy(C.scissor),Ye=C.scissorTest,Ae.viewport(he),Ae.scissor(Ve),Ae.setScissorTest(Ye),te=-1;return}else if(Ee.__webglFramebuffer===void 0)it.setupRenderTarget(C);else if(Ee.__hasExternalTextures)it.rebindTextures(C,et.get(C.texture).__webglTexture,et.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(Ee.__boundDepthTexture!==We){if(We!==null&&et.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(C)}}let Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(xe=!0);let $e=et.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[H])?$=$e[H][K]:$=$e[H],Z=!0):C.samples>0&&it.useMultisampledRTT(C)===!1?$=et.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[K]:$=$e,he.copy(C.viewport),Ve.copy(C.scissor),Ye=C.scissorTest}else he.copy(nt).multiplyScalar(ke).floor(),Ve.copy(vt).multiplyScalar(ke).floor(),Ye=ft;if(K!==0&&($=J),Ae.bindFramebuffer(V.FRAMEBUFFER,$)&&Ae.drawBuffers(C,$),Ae.viewport(he),Ae.scissor(Ve),Ae.setScissorTest(Ye),Z){let Ee=et.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,K)}else if(xe){let Ee=H;for(let Ue=0;Ue<C.textures.length;Ue++){let $e=et.get(C.textures[Ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ue,$e.__webglTexture,K,Ee)}}else if(C!==null&&K!==0){let Ee=et.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,K)}te=-1};function Il(C){let H=et.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=mt.textureFormatReadable(C.format),H.__typeReadable=mt.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,K,$,Z,xe,Fe,Ee=0){if(!(C&&C.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ue=Ue[Fe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Ae.bindFramebuffer(V.FRAMEBUFFER,Ue);try{let $e=C.textures[Ee],We=$e.format,Mt=$e.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let Xe=Il($e);if(Xe.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-$&&K>=0&&K<=C.height-Z&&V.readPixels(H,K,$,Z,Se.convert(We),Se.convert(Mt),xe)}finally{let $e=ge!==null?et.get(ge).__webglFramebuffer:null;Ae.bindFramebuffer(V.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,H,K,$,Z,xe,Fe,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ue=Ue[Fe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(H>=0&&H<=C.width-$&&K>=0&&K<=C.height-Z){Ae.bindFramebuffer(V.FRAMEBUFFER,Ue);let $e=C.textures[Ee],We=$e.format,Mt=$e.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let Xe=Il($e);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Tt),V.bufferData(V.PIXEL_PACK_BUFFER,xe.byteLength,V.STREAM_READ),V.readPixels(H,K,$,Z,Se.convert(We),Se.convert(Mt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let cn=ge!==null?et.get(ge).__webglFramebuffer:null;Ae.bindFramebuffer(V.FRAMEBUFFER,cn);let Zt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await HS(V,Zt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Tt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,xe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Tt),V.deleteSync(Zt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,K=0){let $=Math.pow(2,-K),Z=Math.floor(C.image.width*$),xe=Math.floor(C.image.height*$),Fe=H!==null?H.x:0,Ee=H!==null?H.y:0;it.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,Fe,Ee,Z,xe),Ae.unbindTexture()},this.copyTextureToTexture=function(C,H,K=null,$=null,Z=0,xe=0){let Fe,Ee,Ue,$e,We,Mt,Xe,Tt,cn,Zt=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(K!==null)Fe=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,$e=K.min.x,We=K.min.y,Mt=K.isBox3?K.min.z:0;else{let Rt=Math.pow(2,-Z);Fe=Math.floor(Zt.width*Rt),Ee=Math.floor(Zt.height*Rt),C.isDataArrayTexture?Ue=Zt.depth:C.isData3DTexture?Ue=Math.floor(Zt.depth*Rt):Ue=1,$e=0,We=0,Mt=0}$!==null?(Xe=$.x,Tt=$.y,cn=$.z):(Xe=0,Tt=0,cn=0);let Gt=Se.convert(H.format),Tn=Se.convert(H.type),qe;H.isData3DTexture?(it.setTexture3D(H,0),qe=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(it.setTexture2DArray(H,0),qe=V.TEXTURE_2D_ARRAY):(it.setTexture2D(H,0),qe=V.TEXTURE_2D),Ae.activeTexture(V.TEXTURE0),Ae.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),Ae.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ae.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let Wt=Ae.getParameter(V.UNPACK_ROW_LENGTH),rt=Ae.getParameter(V.UNPACK_IMAGE_HEIGHT),Wi=Ae.getParameter(V.UNPACK_SKIP_PIXELS),yn=Ae.getParameter(V.UNPACK_SKIP_ROWS),Qr=Ae.getParameter(V.UNPACK_SKIP_IMAGES);Ae.pixelStorei(V.UNPACK_ROW_LENGTH,Zt.width),Ae.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Zt.height),Ae.pixelStorei(V.UNPACK_SKIP_PIXELS,$e),Ae.pixelStorei(V.UNPACK_SKIP_ROWS,We),Ae.pixelStorei(V.UNPACK_SKIP_IMAGES,Mt);let Xi=C.isDataArrayTexture||C.isData3DTexture,Gn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Rt=et.get(C),xn=et.get(H),ui=et.get(Rt.__renderTarget),Kt=et.get(xn.__renderTarget);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,ui.__webglFramebuffer),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Mn=0;Mn<Ue;Mn++)Xi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,et.get(C).__webglTexture,Z,Mt+Mn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,et.get(H).__webglTexture,xe,cn+Mn)),V.blitFramebuffer($e,We,$e+Fe,We+Ee,Xe,Tt,Xe+Fe,Tt+Ee,V.DEPTH_BUFFER_BIT,V.NEAREST);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||et.has(C)){let Rt=et.get(C),xn=et.get(H);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,B),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,Y);for(let ui=0;ui<Ue;ui++)Xi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rt.__webglTexture,Z,Mt+ui):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Rt.__webglTexture,Z),Gn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xn.__webglTexture,xe,cn+ui):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xn.__webglTexture,xe),Z!==0?V.blitFramebuffer($e,We,$e+Fe,We+Ee,Xe,Tt,Xe+Fe,Tt+Ee,V.COLOR_BUFFER_BIT,V.NEAREST):Gn?V.copyTexSubImage3D(qe,xe,Xe,Tt,cn+ui,$e,We,Fe,Ee):V.copyTexSubImage2D(qe,xe,Xe,Tt,$e,We,Fe,Ee);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Gn?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(qe,xe,Xe,Tt,cn,Fe,Ee,Ue,Gt,Tn,Zt.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(qe,xe,Xe,Tt,cn,Fe,Ee,Ue,Gt,Zt.data):V.texSubImage3D(qe,xe,Xe,Tt,cn,Fe,Ee,Ue,Gt,Tn,Zt):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,xe,Xe,Tt,Fe,Ee,Gt,Tn,Zt.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,xe,Xe,Tt,Zt.width,Zt.height,Gt,Zt.data):V.texSubImage2D(V.TEXTURE_2D,xe,Xe,Tt,Fe,Ee,Gt,Tn,Zt);Ae.pixelStorei(V.UNPACK_ROW_LENGTH,Wt),Ae.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rt),Ae.pixelStorei(V.UNPACK_SKIP_PIXELS,Wi),Ae.pixelStorei(V.UNPACK_SKIP_ROWS,yn),Ae.pixelStorei(V.UNPACK_SKIP_IMAGES,Qr),xe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(qe),Ae.unbindTexture()},this.initRenderTarget=function(C){et.get(C).__webglFramebuffer===void 0&&it.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?it.setTextureCube(C,0):C.isData3DTexture?it.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?it.setTexture2DArray(C,0):it.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){se=0,q=0,ge=null,Ae.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var un=fi(as()),_1=fi(as());var Nh=fi(Qo());var Gx=fi(as(),1),Wx=fi(Ox(),1);var Bx=n=>{let e,t=new Set,r=(h,m)=>{let g=typeof h=="function"?h(e):h;if(!Object.is(g,e)){let b=e;e=m??(typeof g!="object"||g===null)?g:Object.assign({},e,g),t.forEach(y=>y(e,b))}},o=()=>e,f={setState:r,getState:o,getInitialState:()=>d,subscribe:h=>(t.add(h),()=>t.delete(h))},d=e=n(r,o,f);return f},Hx=(n=>n?Bx(n):Bx);var{useSyncExternalStoreWithSelector:$P}=Wx.default,jP=n=>n;function ZP(n,e=jP,t){let r=$P(n.subscribe,n.getState,n.getInitialState,e,t);return Gx.default.useDebugValue(r),r}var Vx=(n,e)=>{let t=Hx(n),r=(o,a=e)=>ZP(t,o,a);return Object.assign(r,t),r},Xx=((n,e)=>n?Vx(n,e):Vx);var JP=n=>typeof n=="object"&&typeof n.then=="function",Ko=[];function qx(n,e,t=(r,o)=>r===o){if(n===e)return!0;if(!n||!e)return!1;let r=n.length;if(e.length!==r)return!1;for(let o=0;o<r;o++)if(!t(n[o],e[o]))return!1;return!0}function Yx(n,e=null,t=!1,r={}){e===null&&(e=[n]);for(let a of Ko)if(qx(e,a.keys,a.equal)){if(t)return;if(Object.prototype.hasOwnProperty.call(a,"error"))throw a.error;if(Object.prototype.hasOwnProperty.call(a,"response"))return r.lifespan&&r.lifespan>0&&(a.timeout&&clearTimeout(a.timeout),a.timeout=setTimeout(a.remove,r.lifespan)),a.response;if(!t)throw a.promise}let o={keys:e,equal:r.equal,remove:()=>{let a=Ko.indexOf(o);a!==-1&&Ko.splice(a,1)},promise:(JP(n)?n:n(...e)).then(a=>{o.response=a,r.lifespan&&r.lifespan>0&&(o.timeout=setTimeout(o.remove,r.lifespan))}).catch(a=>o.error=a)};if(Ko.push(o),!t)throw o.promise}var $x=(n,e,t)=>Yx(n,e,!1,t),jx=(n,e,t)=>{Yx(n,e,!0,t)};var Zx=n=>{if(n===void 0||n.length===0)Ko.splice(0,Ko.length);else{let e=Ko.find(t=>qx(n,t.keys,t.equal));e&&e.remove()}};var Qn=fi(F0());var j0=((n,e)=>typeof window<"u"&&(((n=window.document)==null?void 0:n.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?un.useLayoutEffect:un.useEffect;function KP(n){let e=un.useRef(n);return j0(()=>{e.current=n},[n]),e}function Z0(n){let e=n.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}var S1=n=>n&&n.isOrthographicCamera;var eI=n=>n!=null&&(typeof n=="string"||typeof n=="number"||n.isColor),l1=()=>{};function J0(n){var e;let t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(n)?Math.min(Math.max(n[0],t),n[1]):n}function tI(n){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e,t=()=>{try{var a,u;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((a=e)==null?void 0:a.addEventListener)=="function"?e.addEventListener("change",o):(u=e)==null||u.addListener==null||u.addListener(o)}catch{e=void 0}},r=()=>{var a,u;typeof((a=e)==null?void 0:a.removeEventListener)=="function"?e.removeEventListener("change",o):(u=e)==null||u.removeListener==null||u.removeListener(o),e=void 0},o=()=>{r(),t(),n()};return t(),r}var En={obj:n=>n===Object(n)&&!En.arr(n)&&typeof n!="function",fun:n=>typeof n=="function",str:n=>typeof n=="string",num:n=>typeof n=="number",boo:n=>typeof n=="boolean",und:n=>n===void 0,nul:n=>n===null,arr:n=>Array.isArray(n),equ(n,e,{arrays:t="shallow",objects:r="reference",strict:o=!0}={}){if(typeof n!=typeof e||!!n!=!!e)return!1;if(En.str(n)||En.num(n)||En.boo(n))return n===e;let a=En.obj(n);if(a&&r==="reference")return n===e;let u=En.arr(n);if(u&&t==="reference")return n===e;if((u||a)&&n===e)return!0;let f;for(f in n)if(!(f in e))return!1;if(a&&t==="shallow"&&r==="shallow"){for(f in o?e:n)if(!En.equ(n[f],e[f],{strict:o,objects:"reference"}))return!1}else for(f in o?e:n)if(n[f]!==e[f])return!1;if(En.und(f)){if(u&&n.length===0&&e.length===0||a&&Object.keys(n).length===0&&Object.keys(e).length===0)return!0;if(n!==e)return!1}return!0}};function x1(n){let e={nodes:{},materials:{},meshes:{}};return n&&n.traverse(t=>{t.name&&(e.nodes[t.name]=t),t.material&&!e.materials[t.material.name]&&(e.materials[t.material.name]=t.material),t.isMesh&&!e.meshes[t.name]&&(e.meshes[t.name]=t)}),e}function M1(n){n.type!=="Scene"&&(n.dispose==null||n.dispose());for(let e in n){let t=n[e];t?.type!=="Scene"&&(t==null||t.dispose==null||t.dispose())}}var w1=["children","key","ref"];function G0(n){let e={};for(let t in n)w1.includes(t)||(e[t]=n[t]);return e}function Th(n,e,t,r){let o=n,a=o?.__r3f;return a||(a={root:e,type:t,parent:null,children:[],props:G0(r),object:o,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},o&&(o.__r3f=a)),a}function rc(n,e){if(!e.includes("-"))return{root:n,key:e,target:n[e]};if(e in n)return{root:n,key:e,target:n[e]};let t=n,r=e.split("-");for(let o of r){if(typeof t!="object"||t===null){if(t!==void 0){let a=r.slice(r.indexOf(o)).join("-");return{root:t,key:a,target:void 0}}return{root:n,key:e,target:void 0}}e=o,n=t,t=t[e]}return{root:n,key:e,target:t}}var u1=/-\d+$/;function Ah(n,e){if(En.str(e.props.attach)){if(u1.test(e.props.attach)){let o=e.props.attach.replace(u1,""),{root:a,key:u}=rc(n.object,o);Array.isArray(a[u])||(a[u]=[])}let{root:t,key:r}=rc(n.object,e.props.attach);e.previousAttach=t[r],t[r]=e.object}else En.fun(e.props.attach)&&(e.previousAttach=e.props.attach(n.object,e.object))}function Rh(n,e){if(En.str(e.props.attach)){let{root:t,key:r}=rc(n.object,e.props.attach),o=e.previousAttach;o===void 0?delete t[r]:t[r]=o}else e.previousAttach==null||e.previousAttach(n.object,e.object);delete e.previousAttach}var W0=[...w1,"args","dispose","attach","object","onUpdate","dispose"],c1=new Map;function nI(n){let e=c1.get(n.constructor);try{e||(e=new n.constructor,c1.set(n.constructor,e))}catch{}return e}function iI(n,e){let t={};for(let r in e)if(!W0.includes(r)&&!En.equ(e[r],n.props[r])){t[r]=e[r];for(let o in e)o.startsWith(`${r}-`)&&(t[o]=e[o])}for(let r in n.props){if(W0.includes(r)||e.hasOwnProperty(r))continue;let{root:o,key:a}=rc(n.object,r);if(o.constructor&&o.constructor.length===0){let u=nI(o);En.und(u)||(t[r]=u[a])}else t[r]=0}return t}var rI=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],sI=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function uo(n,e){var t;let r=n.__r3f,o=r&&Z0(r).getState(),a=r?.eventCount;for(let f in e){let d=e[f];if(W0.includes(f))continue;if(r&&sI.test(f)){typeof d=="function"?r.handlers[f]=d:delete r.handlers[f],r.eventCount=Object.keys(r.handlers).length;continue}if(d===void 0)continue;if(f==="visible"&&r!=null&&r.isHidden&&r.previousVisible!==void 0){r.previousVisible=d;continue}let{root:h,key:m,target:g}=rc(n,f);if(g===void 0&&(typeof h!="object"||h===null))throw Error(`R3F: Cannot set "${f}". Ensure it is an object before setting "${m}".`);if(g instanceof gs&&d instanceof gs)g.mask=d.mask;else if(g instanceof Je&&eI(d))g.set(d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&typeof g.copy=="function"&&d!=null&&d.constructor&&g.constructor===d.constructor)g.copy(d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&Array.isArray(d))typeof g.fromArray=="function"?g.fromArray(d):g.set(...d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&typeof d=="number")typeof g.setScalar=="function"?g.setScalar(d):g.set(d);else if(h instanceof ir&&m==="uniforms"&&En.obj(d)){En.obj(h.uniforms)||(h.uniforms={});let b=h.uniforms,y=d;for(let _ in y){let w=y[_],x=b[_];x?Object.assign(x,w):b[_]={...w}}}else{var u;h[m]=d,o&&!o.linear&&rI.includes(m)&&(u=h[m])!=null&&u.isTexture&&h[m].format===wi&&h[m].type===oi&&(h[m].colorSpace=_n)}}if(r!=null&&r.parent&&o!=null&&o.internal&&(t=r.object)!=null&&t.isObject3D&&a!==r.eventCount){let f=r.object,d=o.internal.interaction.indexOf(f);d>-1&&o.internal.interaction.splice(d,1),r.eventCount&&f.raycast!==null&&o.internal.interaction.push(f)}return r&&r.props.attach===void 0&&(r.object.isBufferGeometry?r.props.attach="geometry":r.object.isMaterial&&(r.props.attach="material")),r&&oc(r),n}function oc(n){var e;if(!n.parent)return;n.props.onUpdate==null||n.props.onUpdate(n.object);let t=(e=n.root)==null||e.getState==null?void 0:e.getState();t&&t.internal.frames===0&&t.invalidate()}function oI(n,e){n.manual||(S1(n)?(n.left=e.width/-2,n.right=e.width/2,n.top=e.height/2,n.bottom=e.height/-2):n.aspect=e.width/e.height,n.updateProjectionMatrix())}var mi=n=>n?.isObject3D;function aI(n){return(n.eventObject||n.object).uuid+"/"+n.index+n.instanceId}function lI(n,e,t,r){let o=t.get(e);o&&(t.delete(e),t.size===0&&(n.delete(r),o.target.releasePointerCapture(r)))}function uI(n,e,t){let{internal:r}=n.getState();for(let o=0;o<r.interaction.length;o++)r.interaction[o]===e&&(r.interaction[o]=t);for(let o=0;o<r.initialHits.length;o++)r.initialHits[o]===e&&(r.initialHits[o]=t);r.hovered.forEach((o,a)=>{if(o.eventObject===e||o.object===e){r.hovered.delete(a);let u={...o,eventObject:o.eventObject===e?t:o.eventObject,object:o.object===e?t:o.object};r.hovered.set(aI(u),u)}}),r.capturedMap.forEach(o=>{for(let[a,u]of Array.from(o)){let{intersection:f}=u;a!==e&&f.object!==e&&f.eventObject!==e||(a===e&&o.delete(a),o.set(a===e?t:a,{...u,intersection:{...f,object:f.object===e?t:f.object,eventObject:f.eventObject===e?t:f.eventObject}}))}})}function cI(n,e){let{internal:t}=n.getState();t.interaction=t.interaction.filter(r=>r!==e),t.initialHits=t.initialHits.filter(r=>r!==e),t.hovered.forEach((r,o)=>{(r.eventObject===e||r.object===e)&&t.hovered.delete(o)}),t.capturedMap.forEach((r,o)=>{lI(t.capturedMap,e,r,o)})}var Q0=n=>typeof n?.then=="function",fI=n=>Object.assign(Promise.resolve(n),{status:"fulfilled",value:n}),dI=n=>{let e=Promise.reject(n);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:n})},hI=()=>{let n,e,t=new Promise((r,o)=>{n=a=>{Object.assign(t,{status:"fulfilled",value:a}),r(a)},e=a=>{Object.assign(t,{status:"rejected",reason:a}),o(a)}});return t.status="pending",t.catch(()=>{}),{promise:t,resolve:n,reject:e}},K0=n=>!!(n!=null&&n.render);function pI(n,e){let t={canvas:n,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(t):K0(e)?e:new gh({...t,...e})}function mI(n){if((n.hasInitialized==null?void 0:n.hasInitialized())===!1)return;let e=ic(()=>{var t;return n.dispose?n.dispose():(t=n.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(Q0(e))return Promise.resolve(e).catch(t=>console.warn("[R3F] Error disposing renderer",t)).then(()=>ic(()=>n.forceContextLoss==null?void 0:n.forceContextLoss()));ic(()=>n.forceContextLoss==null?void 0:n.forceContextLoss())}function gI(n,e){if(n){if(e)return mI(n);ic(()=>{var t;return(t=n.renderLists)==null||t.dispose==null?void 0:t.dispose()}),ic(()=>n.forceContextLoss==null?void 0:n.forceContextLoss())}}function ic(n){try{return n()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}var ev=un.createContext(null),vI=(n,e)=>{let t=Xx((f,d)=>{let h=new z,m=new z,g=new z;function b(S=d().camera,E=m,I=d().size){let{width:R,height:D,top:N,left:M}=I,P=R/D;E.isVector3?g.copy(E):g.set(...E);let G=S.getWorldPosition(h).distanceTo(g);if(S1(S))return{width:R/S.zoom,height:D/S.zoom,top:N,left:M,factor:1,distance:G,aspect:P};{let k=S.fov*Math.PI/180,O=2*Math.tan(k/2)*G,W=O*(R/D);return{width:W,height:O,top:N,left:M,factor:R/W,distance:G,aspect:P}}}let y,_=S=>f(E=>({performance:{...E.performance,current:S}})),w=new me;return{set:f,get:d,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(S=1)=>n(d(),S),advance:(S,E)=>e(S,E,d()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new Bu,pointer:w,mouse:w,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{let S=d();y&&clearTimeout(y),S.performance.current!==S.performance.min&&_(S.performance.min),y=setTimeout(()=>_(d().performance.max),S.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:b},setEvents:S=>f(E=>({...E,events:{...E.events,...S}})),setSize:(S,E,I=0,R=0)=>{let D=d().camera,N={width:S,height:E,top:I,left:R};f(M=>({size:N,viewport:{...M.viewport,...b(D,m,N)}}))},setDpr:S=>f(E=>{let I=J0(S);return{viewport:{...E.viewport,dpr:I,initialDpr:E.viewport.initialDpr||I}}}),setFrameloop:(S="always")=>{let E=d().clock;E.stop(),E.elapsedTime=0,S!=="never"&&(E.start(),E.elapsedTime=0),f(()=>({frameloop:S}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:un.createRef(),active:!1,frames:0,priority:0,subscribe:(S,E,I)=>{let R=d().internal;return R.priority=R.priority+(E>0?1:0),R.subscribers.push({ref:S,priority:E,store:I}),R.subscribers=R.subscribers.sort((D,N)=>D.priority-N.priority),()=>{let D=d().internal;D!=null&&D.subscribers&&(D.priority=D.priority-(E>0?1:0),D.subscribers=D.subscribers.filter(N=>N.ref!==S))}}}}}),r=t.getState(),o=r.size,a=r.viewport.dpr,u=r.camera;return t.subscribe(()=>{let{camera:f,size:d,viewport:h,gl:m,set:g}=t.getState();if(d.width!==o.width||d.height!==o.height||h.dpr!==a){o=d,a=h.dpr,oI(f,d),h.dpr>0&&m.setPixelRatio(h.dpr);let b=typeof HTMLCanvasElement<"u"&&m.domElement instanceof HTMLCanvasElement;m.setSize(d.width,d.height,b)}f!==u&&(u=f,g(b=>({viewport:{...b.viewport,...b.viewport.getCurrentViewport(f)}})))}),t.subscribe(f=>n(f)),t};function tv(){let n=un.useContext(ev);if(!n)throw new Error("R3F: Hooks can only be used within the Canvas component!");return n}function nv(n=t=>t,e){return tv()(n,e)}function ac(n,e=0){let t=tv(),r=t.getState().internal.subscribe,o=KP(n);return j0(()=>r(o,e,t),[e,r,t]),null}var f1=new WeakMap,yI=n=>{var e;return typeof n=="function"&&(n==null||(e=n.prototype)==null?void 0:e.constructor)===n};function E1(n,e){return function(t,...r){let o;return yI(t)?(o=f1.get(t),o||(o=new t,f1.set(t,o))):o=t,n&&n(o),Promise.all(r.map(a=>new Promise((u,f)=>o.load(a,d=>{mi(d?.scene)&&Object.assign(d,x1(d.scene)),u(d)},e,d=>f(new Error(`Could not load ${a}: ${d?.message}`))))))}}function iv(n,e,t,r){let o=Array.isArray(e)?e:[e],a=$x(E1(t,r),[n,...o],{equal:En.equ});return Array.isArray(e)?a:a[0]}iv.preload=function(n,e,t){let r=Array.isArray(e)?e:[e];return jx(E1(t),[n,...r])};iv.clear=function(n,e){let t=Array.isArray(e)?e:[e];return Zx([n,...t])};var bI=1,d1=8,Eh=32,h1=2,_I=268435456,SI={objects:"shallow"};function xI(n,e){if(!e&&typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement&&n.parentElement){let{width:t,height:r,top:o,left:a}=n.parentElement.getBoundingClientRect();return{width:t,height:r,top:o,left:a}}else if(!e&&typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas)return{width:n.width,height:n.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function MI({store:n,configuration:e},t,r){let{gl:o,scene:a,camera:u,shadows:f=!1,linear:d=!1,flat:h=!1,legacy:m=!1,frameloop:g="always",dpr:b=[1,2],performance:y,onPointerMissed:_}=r,w=xI(t,r.size),x={...r,shadows:f,linear:d,flat:h,legacy:m,frameloop:g,size:w},S=n.getState(),E=S.gl,I=e.previous,R=k=>!I||!En.equ(x[k],I[k],SI);e.previous=void 0;let D=S.raycaster;if(D||S.set({raycaster:D=new Ou}),R("raycaster")){var N;let{params:k,...O}=(N=r.raycaster)!=null?N:{};uo(D,{...O,params:{...D.params,...k}})}if(!S.camera||S.camera===e.camera&&R("camera")){e.camera=u;let k=u?.isCamera,O=k?u:r.orthographic?new Xo(0,0,0,0,.1,1e3):new Zn(75,0,.1,1e3);k||(O.position.z=5,u&&(uo(O,u),O.manual||("aspect"in u||"left"in u||"right"in u||"bottom"in u||"top"in u)&&(O.manual=!0,O.updateProjectionMatrix())),!S.camera&&!(u!=null&&u.rotation)&&O.lookAt(0,0,0)),S.set({camera:O}),D.camera=O}if(!S.scene){let k;a!=null&&a.isScene?(k=a,Th(k,n,"",{})):(k=new Su,Th(k,n,"",{}),a&&uo(k,a)),S.set({scene:k})}if(r.events&&!S.events.handlers&&S.set({events:r.events(n)}),R("size")&&S.setSize(w.width,w.height,w.top,w.left),S.viewport.dpr!==J0(b)&&S.setDpr(b),R("frameloop")&&S.setFrameloop(g),R("onPointerMissed")&&S.set({onPointerMissed:_}),y&&R("performance")&&S.set(k=>({performance:{...k.performance,...y}})),!S.xr){var M;let k=(J,B)=>{let Y=n.getState();Y.frameloop!=="never"&&ov(J,!0,Y,B)},O=()=>{let J=n.getState();J.gl.xr.enabled=J.gl.xr.isPresenting,J.gl.xr.setAnimationLoop(J.gl.xr.isPresenting?k:null),J.gl.xr.isPresenting||Dh(J)},W={connect(){let J=n.getState().gl;J.xr.addEventListener("sessionstart",O),J.xr.addEventListener("sessionend",O)},disconnect(){let J=n.getState().gl;J.xr.removeEventListener("sessionstart",O),J.xr.removeEventListener("sessionend",O)}};typeof((M=E.xr)==null?void 0:M.addEventListener)=="function"&&W.connect(),S.set({xr:W})}if(E.shadowMap&&R("shadows")){let k=E.shadowMap.enabled,O=E.shadowMap.type;if(E.shadowMap.enabled=!!f,En.boo(f))E.shadowMap.type=ml;else if(En.str(f)){var P;let W={basic:Ug,percentage:qo,soft:ml,variance:ro};E.shadowMap.type=(P=W[f])!=null?P:ml}else En.obj(f)&&Object.assign(E.shadowMap,f);(k!==E.shadowMap.enabled||O!==E.shadowMap.type)&&(E.shadowMap.needsUpdate=!0)}let G=o&&!En.fun(o)&&!K0(o)?o:void 0;R("legacy")&&(Pt.enabled=!m,S.set({legacy:m})),R("linear")&&(G?.outputColorSpace===void 0&&(E.outputColorSpace=d?Bo:_n),S.set({linear:d})),R("flat")&&(G?.toneMapping===void 0&&(E.toneMapping=h?rr:Hu),S.set({flat:h})),G&&R("gl")&&uo(E,G),e.previous=x}function wI(n){let e=()=>{var o;return(o=n.store.getState().gl)==null?void 0:o.xr},t=()=>{var o,a,u,f;let d=n.store.getState();if((o=e())!=null&&o.isPresenting||(a=e())!=null&&a.getSession!=null&&a.getSession()){e().addEventListener("sessionend",t);return}(u=e())==null||u.removeEventListener==null||u.removeEventListener("sessionend",t);let h=n.configuration.previous;if(!h)return;let m=(f=h.dpr)!=null?f:[1,2];d.viewport.dpr!==J0(m)&&d.setDpr(m)},r=tI(t);return()=>{var o;r(),(o=e())==null||o.removeEventListener==null||o.removeEventListener("sessionend",t)}}var EI={name:"@react-three/fiber",version:"9.8.2",description:"A React renderer for Threejs",keywords:["react","renderer","fiber","three","threejs"],author:"Paul Henschel (https://github.com/drcmda)",license:"MIT",maintainers:["Josh Ellis (https://github.com/joshuaellis)","Cody Bennett (https://github.com/codyjasonbennett)","Kris Baumgarter (https://github.com/krispya)"],bugs:{url:"https://github.com/pmndrs/react-three-fiber/issues"},homepage:"https://github.com/pmndrs/react-three-fiber#readme",repository:{type:"git",url:"git+https://github.com/pmndrs/react-three-fiber.git"},collective:{type:"opencollective",url:"https://opencollective.com/react-three-fiber"},main:"dist/react-three-fiber.cjs.js",module:"dist/react-three-fiber.esm.js",types:"dist/react-three-fiber.cjs.d.ts","react-native":"native/dist/react-three-fiber-native.cjs.js",files:["dist","native","react-reconciler","CHANGELOG.md"],sideEffects:!1,preconstruct:{entrypoints:["index.tsx","native.tsx"]},scripts:{prebuild:"cp ../../readme.md readme.md"},devDependencies:{"@types/react-reconciler":"^0.33.0","react-reconciler":"^0.34.0"},dependencies:{"@babel/runtime":"^7.17.8","@types/webxr":"*","base64-js":"^1.5.1",buffer:"^6.0.3","its-fine":"^2.1.1","react-use-measure":"^2.1.7",scheduler:"^0.28.0","suspend-react":"^0.1.3","use-sync-external-store":"^1.4.0",zustand:"^5.0.3"},peerDependencies:{expo:">=43.0","expo-asset":">=8.4","expo-file-system":">=11.0","expo-gl":">=11.0",react:">=19 <19.4","react-dom":">=19 <19.4","react-native":">=0.78",three:">=0.156"},peerDependenciesMeta:{"react-dom":{optional:!0},"react-native":{optional:!0},expo:{optional:!0},"expo-asset":{optional:!0},"expo-file-system":{optional:!0},"expo-gl":{optional:!0}}};function TI(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var p1={exports:{}},X0={exports:{}};X0.exports;var m1;function AI(){return m1||(m1=1,(function(n){n.exports=function(e){function t(i,s,l,c){return new zM(i,s,l,c)}function r(){}function o(i){var s="https://react.dev/errors/"+i;if(1<arguments.length){s+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(i){for(var s=i,l=s;l&&!l.alternate;)s=l,(s.flags&4098)!==0&&(i=s.return),l=s.return;for(;s.return;)s=s.return;return s.tag===3?i:null}function u(i){if(a(i)!==i)throw Error(o(188))}function f(i){var s=i.alternate;if(!s){if(s=a(i),s===null)throw Error(o(188));return s!==i?null:i}for(var l=i,c=s;;){var p=l.return;if(p===null)break;var v=p.alternate;if(v===null){if(c=p.return,c!==null){l=c;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===l)return u(p),i;if(v===c)return u(p),s;v=v.sibling}throw Error(o(188))}if(l.return!==c.return)l=p,c=v;else{for(var T=!1,F=p.child;F;){if(F===l){T=!0,l=p,c=v;break}if(F===c){T=!0,c=p,l=v;break}F=F.sibling}if(!T){for(F=v.child;F;){if(F===l){T=!0,l=v,c=p;break}if(F===c){T=!0,c=v,l=p;break}F=F.sibling}if(!T)throw Error(o(189))}}if(l.alternate!==c)throw Error(o(190))}if(l.tag!==3)throw Error(o(188));return l.stateNode.current===l?i:s}function d(i){var s=i.tag;if(s===5||s===26||s===27||s===6)return i;for(i=i.child;i!==null;){if(s=d(i),s!==null)return s;i=i.sibling}return null}function h(i){var s=i.tag;if(s===5||s===26||s===27||s===6)return i;for(i=i.child;i!==null;){if(i.tag!==4&&(s=h(i),s!==null))return s;i=i.sibling}return null}function m(i){return i===null||typeof i!="object"?null:(i=cb&&i[cb]||i["@@iterator"],typeof i=="function"?i:null)}function g(i){if(i==null)return null;if(typeof i=="function")return i.$$typeof===XM?null:i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case ga:return"Fragment";case Bp:return"Profiler";case lb:return"StrictMode";case Vp:return"Suspense";case Gp:return"SuspenseList";case Xp:return"Activity";case qp:return"ViewTransition"}if(typeof i=="object")switch(i.$$typeof){case ma:return"Portal";case ts:return i.displayName||"Context";case ub:return(i._context.displayName||"Context")+".Consumer";case Hp:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case Wp:return s=i.displayName||null,s!==null?s:g(i.type)||"Memo";case ks:s=i._payload,i=i._init;try{return g(i(s))}catch{}}return null}function b(i){return{current:i}}function y(i){0>ba||(i.current=em[ba],em[ba]=null,ba--)}function _(i,s){ba++,em[ba]=i.current,i.current=s}function w(i){return i>>>=0,i===0?32:31-(NE(i)/LE|0)|0}function x(i){var s=i&42;if(s!==0)return s;switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return i&-i;case 262144:case 524288:case 1048576:case 2097152:return i&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return i&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return i}}function S(i,s,l){var c=i.pendingLanes;if(c===0)return 0;var p=0,v=i.suspendedLanes,T=i.pingedLanes;i=i.warmLanes;var F=c&134217727;return F!==0?(c=F&~v,c!==0?p=x(c):(T&=F,T!==0?p=x(T):l||(l=F&~i,l!==0&&(p=x(l))))):(F=c&~v,F!==0?p=x(F):T!==0?p=x(T):l||(l=c&~i,l!==0&&(p=x(l)))),p===0?0:s!==0&&s!==p&&(s&v)===0&&(v=p&-p,l=s&-s,v>=l||v===32&&(l&4194048)!==0)?s:p}function E(i,s){return(i.pendingLanes&~(i.suspendedLanes&~i.pingedLanes)&s)===0}function I(i,s){(s&8)!==0&&(s|=s&32);var l=i.entangledLanes;if(l!==0)for(i=i.entanglements,l&=s;0<l;){var c=31-Ci(l),p=1<<c;s|=i[c],l&=~p}return s}function R(i,s){switch(i){case 1:case 2:case 4:case 8:case 64:return s+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function D(){var i=Vc;return Vc<<=1,(Vc&62914560)===0&&(Vc=4194304),i}function N(i){for(var s=[],l=0;31>l;l++)s.push(i);return s}function M(i,s){i.pendingLanes|=s,s!==268435456&&(i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0)}function P(i,s,l,c,p,v){var T=i.pendingLanes;i.pendingLanes=l,i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0,i.expiredLanes&=l,i.entangledLanes&=l,i.errorRecoveryDisabledLanes&=l,i.shellSuspendCounter=0;var F=i.entanglements,ee=i.expirationTimes,de=i.hiddenUpdates;for(l=T&~l;0<l;){var ye=31-Ci(l),Le=1<<ye;F[ye]=0,ee[ye]=-1;var He=de[ye];if(He!==null)for(de[ye]=null,ye=0;ye<He.length;ye++){var Ct=He[ye];Ct!==null&&(Ct.lane&=-536870913)}l&=~Le}c!==0&&G(i,c,0),v!==0&&p===0&&i.tag!==0&&(i.suspendedLanes|=v&~(T&~s))}function G(i,s,l){i.pendingLanes|=s,i.suspendedLanes&=~s;var c=31-Ci(s);i.entangledLanes|=s,i.entanglements[c]=i.entanglements[c]|1073741824|l&261930}function k(i,s){var l=i.entangledLanes|=s;for(i=i.entanglements;l;){var c=31-Ci(l),p=1<<c;p&s|i[c]&s&&(i[c]|=s),l&=~p}}function O(i,s){var l=s&-s;return l=(l&42)!==0?1:W(l),(l&(i.suspendedLanes|s))!==0?0:l}function W(i){switch(i){case 2:i=1;break;case 8:i=4;break;case 32:i=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:i=128;break;case 268435456:i=134217728;break;default:i=0}return i}function J(i){return i&=-i,2<i?8<i?(i&134217727)!==0?32:268435456:8:2}function B(i){if(typeof zE=="function"&&OE(i),Pi&&typeof Pi.setStrictMode=="function")try{Pi.setStrictMode(Xl,i)}catch{}}function Y(i,s){if(i.name!=null&&i.name!=="auto")return i.name;if(s.autoName!==null)return s.autoName;i=gr.identifierPrefix;var l=BE++;return i="_"+i+"t_"+l.toString(32)+"_",s.autoName=i}function se(i){var s;if(i==null||typeof i=="string")return i;var l=null,c=ka;if(c!==null)for(var p=0;p<c.length;p++){var v=i[c[p]];if(v!=null){if(v==="none")return"none";l=l==null?v:l+(" "+v)}}return(s=l)!=null?s:i.default}function q(i,s){return i=se(i),s=se(s),s==null?i==="auto"?null:i:s==="auto"?null:s}function ge(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}function te(i){if(im===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);im=s&&s[1]||"",Ob=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+im+i+Ob}function ce(i,s){if(!i||rm)return"";rm=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(s){var Le=function(){throw Error()};if(Object.defineProperty(Le.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Le,[])}catch(zt){var He=zt}Reflect.construct(i,[],Le)}else{try{Le.call()}catch(zt){He=zt}Le=!1;try{var Ct=Object.getOwnPropertyDescriptor(i.prototype,"props");Object.defineProperty(i.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Le=!0,new i}finally{Le&&(Ct!==void 0?Object.defineProperty(i.prototype,"props",Ct):delete i.prototype.props)}}}else{try{throw Error()}catch(zt){He=zt}(Le=i())&&typeof Le.catch=="function"&&Le.catch(function(){})}}catch(zt){if(zt&&He&&typeof zt.stack=="string")return[zt.stack,He.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var p=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");p&&p.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=c.DetermineComponentFrameRoot(),T=v[0],F=v[1];if(T&&F){var ee=T.split(`
`),de=F.split(`
`);for(p=c=0;c<ee.length&&!ee[c].includes("DetermineComponentFrameRoot");)c++;for(;p<de.length&&!de[p].includes("DetermineComponentFrameRoot");)p++;if(c===ee.length||p===de.length)for(c=ee.length-1,p=de.length-1;1<=c&&0<=p&&ee[c]!==de[p];)p--;for(;1<=c&&0<=p;c--,p--)if(ee[c]!==de[p]){if(c!==1||p!==1)do if(c--,p--,0>p||ee[c]!==de[p]){var ye=`
`+ee[c].replace(" at new "," at ");return i.displayName&&ye.includes("<anonymous>")&&(ye=ye.replace("<anonymous>",i.displayName)),ye}while(1<=c&&0<=p);break}}}finally{rm=!1,Error.prepareStackTrace=l}return(l=i?i.displayName||i.name:"")?te(l):""}function he(i,s){switch(i.tag){case 26:case 27:case 5:return te(i.type);case 16:return te("Lazy");case 13:return i.child!==s&&s!==null?te("Suspense Fallback"):te("Suspense");case 19:return te("SuspenseList");case 0:case 15:return ce(i.type,!1);case 11:return ce(i.type.render,!1);case 1:return ce(i.type,!0);case 31:return te("Activity");case 30:return te("ViewTransition");default:return""}}function Ve(i){try{var s="",l=null;do s+=he(i,l),l=i,i=i.return;while(i);return s}catch(c){return`
Error generating stack: `+c.message+`
`+c.stack}}function Ye(i,s){if(typeof i=="object"&&i!==null){var l=Bb.get(i);return l!==void 0?l:(s={value:i,source:s,stack:Ve(s)},Bb.set(i,s),s)}return{value:i,source:s,stack:Ve(s)}}function ie(i,s){Sa[xa++]=ql,Sa[xa++]=Wc,Wc=i,ql=s}function De(i,s,l){ji[Zi++]=Ir,ji[Zi++]=Nr,ji[Zi++]=Fs,Fs=i;var c=Ir;i=Nr;var p=32-Ci(c)-1;c&=~(1<<p),l+=1;var v=32-Ci(s)+p;if(30<v){var T=p-p%5;v=(c&(1<<T)-1).toString(32),c>>=T,p-=T,Ir=1<<32-Ci(s)+p|l<<p|c,Nr=v+i}else Ir=1<<v|l<<p|c,Nr=i}function Be(i){i.return!==null&&(ie(i,1),De(i,1,0))}function Ke(i){for(;i===Wc;)Wc=Sa[--xa],Sa[xa]=null,ql=Sa[--xa],Sa[xa]=null;for(;i===Fs;)Fs=ji[--Zi],ji[Zi]=null,Nr=ji[--Zi],ji[Zi]=null,Ir=ji[--Zi],ji[Zi]=null}function ke(i,s){ji[Zi++]=Ir,ji[Zi++]=Nr,ji[Zi++]=Fs,Ir=s.id,Nr=s.overflow,Fs=i}function Qe(i,s){_(Us,s),_(Yl,i),_(Yn,null),i=$M(s),y(Yn),_(Yn,i)}function Ot(){y(Yn),y(Yl),y(Us)}function nt(i){var s=i.memoizedState;s!==null&&(s=s.memoizedState,Cr?is._currentValue=s:is._currentValue2=s,_(Xc,i)),s=Yn.current;var l=jM(s,i.type);s!==l&&(_(Yl,i),_(Yn,l))}function vt(i){Yl.current===i&&(y(Yn),y(Yl)),Xc.current===i&&(y(Xc),Cr?is._currentValue=va:is._currentValue2=va)}function ft(i){var s=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw at(Ye(s,i)),sm}function fe(i,s){if(!qn)throw Error(o(175));uE(i.stateNode,i.type,i.memoizedProps,s,i)||ft(i,!0)}function Me(i){for(zn=i.return;zn;)switch(zn.tag){case 5:case 31:case 13:Ji=!1;return;case 27:case 3:Ji=!0;return;default:zn=zn.return}}function be(i){if(!qn||i!==zn)return!1;if(!At)return Me(i),At=!0,!1;var s=i.tag;if(dn?s!==3&&s!==27&&(s!==5||Ab(i.type)&&!Uc(i.type,i.memoizedProps))&&an&&ft(i):s!==3&&(s!==5||Ab(i.type)&&!Uc(i.type,i.memoizedProps))&&an&&ft(i),Me(i),s===13){if(!qn)throw Error(o(316));if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(o(317));an=pE(i)}else if(s===31){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(o(317));an=hE(i)}else an=dn&&s===27?Kw(i.type,an):zn?Tb(i.stateNode):null;return!0}function ze(){qn&&(an=zn=null,At=!1)}function Ie(){var i=zs;return i!==null&&(xi===null?xi=i:xi.push.apply(xi,i),zs=null),i}function at(i){zs===null?zs=[i]:zs.push(i)}function Ge(i,s,l){Cr?(_(qc,s._currentValue),s._currentValue=l):(_(qc,s._currentValue2),s._currentValue2=l)}function dt(i){var s=qc.current;Cr?i._currentValue=s:i._currentValue2=s,y(qc)}function xt(i,s,l){for(;i!==null;){var c=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,c!==null&&(c.childLanes|=s)):c!==null&&(c.childLanes&s)!==s&&(c.childLanes|=s),i===l)break;i=i.return}}function kt(i,s,l,c){var p=i.child;for(p!==null&&(p.return=i);p!==null;){var v=p.dependencies;if(v!==null){var T=p.child;v=v.firstContext;e:for(;v!==null;){var F=v;v=p;for(var ee=0;ee<s.length;ee++)if(F.context===s[ee]){v.lanes|=l,F=v.alternate,F!==null&&(F.lanes|=l),xt(v.return,l,i),c||(T=null);break e}v=F.next}}else if(p.tag===18){if(T=p.return,T===null)throw Error(o(341));T.lanes|=l,v=T.alternate,v!==null&&(v.lanes|=l),xt(T,l,i),T=null}else p.tag===13&&p.memoizedState!==null&&p.memoizedState.dehydrated===null?(p.lanes|=l,T=p.alternate,T!==null&&(T.lanes|=l),xt(p.return,l,i),T=p.child,T=T!==null?T.sibling:null):T=p.child;if(T!==null)T.return=p;else for(T=p;T!==null;){if(T===i){T=null;break}if(p=T.sibling,p!==null){p.return=T.return,T=p;break}T=T.return}p=T}}function V(i,s,l,c){i=null;for(var p=s,v=!1;p!==null;){if(!v){if((p.flags&524288)!==0)v=!0;else if((p.flags&262144)!==0)break}if(p.tag===10){var T=p.alternate;if(T===null)throw Error(o(387));if(T=T.memoizedProps,T!==null){var F=p.type;Ii(p.pendingProps.value,T.value)||(i!==null?i.push(F):i=[F])}}else if(p===Xc.current){if(T=p.alternate,T===null)throw Error(o(387));T.memoizedState.memoizedState!==p.memoizedState.memoizedState&&(i!==null?i.push(is):i=[is])}p=p.return}return i!==null&&kt(s,i,l,c),s.flags|=262144,i!==null}function nn(i){for(i=i.firstContext;i!==null;){var s=i.context;if(!Ii(Cr?s._currentValue:s._currentValue2,i.memoizedValue))return!0;i=i.next}return!1}function ht(i){Mo=i,rs=null,i=i.dependencies,i!==null&&(i.firstContext=null)}function mt(i){return rn(Mo,i)}function Ae(i,s){return Mo===null&&ht(i),rn(i,s)}function rn(i,s){var l=Cr?s._currentValue:s._currentValue2;if(s={context:s,memoizedValue:l,next:null},rs===null){if(i===null)throw Error(o(308));rs=s,i.dependencies={lanes:0,firstContext:s},i.flags|=524288}else rs=rs.next=s;return l}function et(){return{controller:new VE,data:new Map,refCount:0}}function it(i){i.refCount--,i.refCount===0&&GE(WE,function(){i.controller.abort()})}function L(i,s){if((i.pendingLanes&4194048)!==0){var l=i.transitionTypes;for(l===null&&(l=i.transitionTypes=[]),i=0;i<s.length;i++){var c=s[i];l.indexOf(c)===-1&&l.push(c)}}}function A(i){var s=i.transitionTypes;return i.transitionTypes=null,s}function j(){}function pe(i){i!==wa&&i.next===null&&(wa===null?Ma=wa=i:wa=wa.next=i),Yc=!0,om||(om=!0,U())}function ue(i,s){if(!am&&Yc){am=!0;do for(var l=!1,c=Ma;c!==null;){if(!s)if(i!==0){var p=c.pendingLanes;if(p===0)var v=0;else{var T=c.suspendedLanes,F=c.pingedLanes;v=(1<<31-Ci(42|i)+1)-1,v&=p&~(T&~F),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,Re(c,v))}else v=Ft,v=S(c,c===Qt?v:0,c.cancelPendingCommit!==null||c.timeoutHandle!==xo),(v&3)===0||E(c,v)||(l=!0,Re(c,v));c=c.next}while(l);am=!1}}function Te(){Pe()}function Pe(){Yc=om=!1;var i=0;wo!==0&&rw()&&(i=wo);for(var s=bi(),l=null,c=Ma;c!==null;){var p=c.next,v=oe(c,s);v===0?(c.next=null,l===null?Ma=p:l.next=p,p===null&&(wa=l)):(l=c,(i!==0||(v&3)!==0)&&(Yc=!0)),c=p}pn!==0&&pn!==5||ue(i,!1),wo!==0&&(wo=0)}function oe(i,s){for(var l=i.suspendedLanes,c=i.pingedLanes,p=i.expirationTimes,v=i.pendingLanes&-62914561;0<v;){var T=31-Ci(v),F=1<<T,ee=p[T];ee===-1?((F&l)===0||(F&c)!==0)&&(p[T]=R(F,s)):ee<=s&&(i.expiredLanes|=F),v&=~F}if(s=Qt,l=Ft,l=S(i,i===s?l:0,i.cancelPendingCommit!==null||i.timeoutHandle!==xo),c=i.callbackNode,l===0||i===s&&($t===2||$t===9)||i.cancelPendingCommit!==null)return c!==null&&c!==null&&tm(c),i.callbackNode=null,i.callbackPriority=0;if((l&3)===0||E(i,l)){if(s=l&-l,s===i.callbackPriority)return s;switch(c!==null&&tm(c),J(l)){case 2:case 8:l=FE;break;case 32:l=nm;break;case 268435456:l=UE;break;default:l=nm}return c=ae.bind(null,i),l=Gc(l,c),i.callbackPriority=s,i.callbackNode=l,s}return c!==null&&c!==null&&tm(c),i.callbackPriority=2,i.callbackNode=null,2}function ae(i,s){if(pn!==0&&pn!==5)return i.callbackNode=null,i.callbackPriority=0,null;var l=i.callbackNode;if(Hl()&&i.callbackNode!==l)return null;var c=Ft;return c=S(i,i===Qt?c:0,i.cancelPendingCommit!==null||i.timeoutHandle!==xo),c===0?null:(Hy(i,c,s),oe(i,bi()),i.callbackNode!=null&&i.callbackNode===l?ae.bind(null,i):null)}function Re(i,s){if(Hl())return null;Hy(i,s,!0)}function U(){dw?hw(function(){(Nt&6)!==0?Gc(Ub,Te):Pe()}):Gc(Ub,Te)}function le(){if(wo===0){var i=Eo;i===0&&(i=Bc,Bc<<=1,(Bc&261888)===0&&(Bc=256)),wo=i}return wo}function re(i,s){if(jl===null){var l=jl=[];lm=0,Eo=le(),Ea={status:"pending",value:void 0,then:function(c){l.push(c)}}}return lm++,s.then(Ce,Ce),s}function Ce(){if(--lm===0&&($l=null,jl!==null)){Ea!==null&&(Ea.status="fulfilled");var i=jl;jl=null,Eo=0,Ea=null;for(var s=0;s<i.length;s++)(0,i[s])()}}function Se(i,s){var l=[],c={status:"pending",value:null,reason:null,then:function(p){l.push(p)}};return i.then(function(){c.status="fulfilled",c.value=s;for(var p=0;p<l.length;p++)(0,l[p])(s)},function(p){for(c.status="rejected",c.reason=p,p=0;p<l.length;p++)(0,l[p])(void 0)}),c}function we(){var i=To.current;return i!==null?i:Qt.pooledCache}function je(i,s){s===null?_(To,To.current):_(To,s.pool)}function bt(){var i=we();return i===null?null:{parent:Cr?hn._currentValue:hn._currentValue2,pool:i}}function ve(i,s){if(Ii(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var l=Object.keys(i),c=Object.keys(s);if(l.length!==c.length)return!1;for(c=0;c<l.length;c++){var p=l[c];if(!HE.call(s,p)||!Ii(i[p],s[p]))return!1}return!0}function tt(i){return i=i.status,i==="fulfilled"||i==="rejected"}function yt(i,s,l){switch(l=i[l],l===void 0?i.push(s):l!==s&&(s.then(j,j),s=l),s.status){case"fulfilled":return s.value;case"rejected":throw i=s.reason,Sn(i),i===void 0&&!("reason"in s)?Error(o(600)):i;default:if(typeof s.status=="string")s.then(j,j);else{if(i=Qt,i!==null&&100<i.shellSuspendCounter)throw Error(o(482));i=s,i.status="pending",i.then(function(c){if(s.status==="pending"){var p=s;p.status="fulfilled",p.value=c}},function(c){if(s.status==="pending"){var p=s;p.status="rejected",p.reason=c}})}switch(s.status){case"fulfilled":return s.value;case"rejected":throw i=s.reason,Sn(i),i}throw Ao=s,Ta}}function Ne(i){try{var s=i._init;return s(i._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Ao=l,Ta):l}}function Bt(){if(Ao===null)throw Error(o(459));var i=Ao;return Ao=null,i}function Sn(i){if(i===Ta||i===$c)throw Error(o(483))}function Ei(i){var s=Zl;return Zl+=1,Aa===null&&(Aa=[]),yt(Aa,i,s)}function ur(i,s){s=s.props.ref,i.ref=s!==void 0?s:null}function Rs(i,s){throw s.$$typeof===HM?Error(o(525)):(i=Object.prototype.toString.call(s),Error(o(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i)))}function hc(i){function s(Q,X){if(i){var ne=Q.deletions;ne===null?(Q.deletions=[X],Q.flags|=16):ne.push(X)}}function l(Q,X){if(!i)return null;for(;X!==null;)s(Q,X),X=X.sibling;return null}function c(Q){for(var X=new Map;Q!==null;)Q.key===null?X.set(Q.index,Q):X.set(Q.key,Q),Q=Q.sibling;return X}function p(Q,X){return Q=es(Q,X),Q.index=0,Q.sibling=null,Q}function v(Q,X,ne){return Q.index=ne,i?(ne=Q.alternate,ne!==null?(ne=ne.index,ne<X?(Q.flags|=2,X):ne):(Q.flags|=134217730,X)):(Q.flags|=1048576,X)}function T(Q){return i&&Q.alternate===null&&(Q.flags|=134217730),Q}function F(Q,X,ne,_e){return X===null||X.tag!==6?(X=Fp(ne,Q.mode,_e),X.return=Q,X):(X=p(X,ne),X.return=Q,X)}function ee(Q,X,ne,_e){var ot=ne.type;return ot===ga?(Q=ye(Q,X,ne.props.children,_e,ne.key),ur(Q,ne),Q):X!==null&&(X.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===ks&&Ne(ot)===X.type)?(X=p(X,ne.props),ur(X,ne),X.return=Q,X):(X=Dc(ne.type,ne.key,ne.props,null,Q.mode,_e),ur(X,ne),X.return=Q,X)}function de(Q,X,ne,_e){return X===null||X.tag!==4||X.stateNode.containerInfo!==ne.containerInfo||X.stateNode.implementation!==ne.implementation?(X=Up(ne,Q.mode,_e),X.return=Q,X):(X=p(X,ne.children||[]),X.return=Q,X)}function ye(Q,X,ne,_e,ot){return X===null||X.tag!==7?(X=So(ne,Q.mode,_e,ot),X.return=Q,X):(X=p(X,ne),X.return=Q,X)}function Le(Q,X,ne){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Fp(""+X,Q.mode,ne),X.return=Q,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case kc:return ne=Dc(X.type,X.key,X.props,null,Q.mode,ne),ur(ne,X),ne.return=Q,ne;case ma:return X=Up(X,Q.mode,ne),X.return=Q,X;case ks:return X=Ne(X),Le(Q,X,ne)}if(Fc(X)||m(X))return X=So(X,Q.mode,ne,null),X.return=Q,X;if(typeof X.then=="function")return Le(Q,Ei(X),ne);if(X.$$typeof===ts)return Le(Q,Ae(Q,X),ne);Rs(Q,X)}return null}function He(Q,X,ne,_e){var ot=X!==null?X.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint")return ot!==null?null:F(Q,X,""+ne,_e);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case kc:return ne.key===ot?ee(Q,X,ne,_e):null;case ma:return ne.key===ot?de(Q,X,ne,_e):null;case ks:return ne=Ne(ne),He(Q,X,ne,_e)}if(Fc(ne)||m(ne))return ot!==null?null:ye(Q,X,ne,_e,null);if(typeof ne.then=="function")return He(Q,X,Ei(ne),_e);if(ne.$$typeof===ts)return He(Q,X,Ae(Q,ne),_e);Rs(Q,ne)}return null}function Ct(Q,X,ne,_e,ot){if(typeof _e=="string"&&_e!==""||typeof _e=="number"||typeof _e=="bigint")return Q=Q.get(ne)||null,F(X,Q,""+_e,ot);if(typeof _e=="object"&&_e!==null){switch(_e.$$typeof){case kc:return Q=Q.get(_e.key===null?ne:_e.key)||null,ee(X,Q,_e,ot);case ma:return Q=Q.get(_e.key===null?ne:_e.key)||null,de(X,Q,_e,ot);case ks:return _e=Ne(_e),Ct(Q,X,ne,_e,ot)}if(Fc(_e)||m(_e))return Q=Q.get(ne)||null,ye(X,Q,_e,ot,null);if(typeof _e.then=="function")return Ct(Q,X,ne,Ei(_e),ot);if(_e.$$typeof===ts)return Ct(Q,X,ne,Ae(X,_e),ot);Rs(X,_e)}return null}function zt(Q,X,ne,_e){for(var ot=null,mn=null,ut=X,Vt=X=0,Pn=null;ut!==null&&Vt<ne.length;Vt++){ut.index>Vt?(Pn=ut,ut=null):Pn=ut.sibling;var Ut=He(Q,ut,ne[Vt],_e);if(Ut===null){ut===null&&(ut=Pn);break}i&&ut&&Ut.alternate===null&&s(Q,ut),X=v(Ut,X,Vt),mn===null?ot=Ut:mn.sibling=Ut,mn=Ut,ut=Pn}if(Vt===ne.length)return l(Q,ut),At&&ie(Q,Vt),ot;if(ut===null){for(;Vt<ne.length;Vt++)ut=Le(Q,ne[Vt],_e),ut!==null&&(X=v(ut,X,Vt),mn===null?ot=ut:mn.sibling=ut,mn=ut);return At&&ie(Q,Vt),ot}for(ut=c(ut);Vt<ne.length;Vt++)Pn=Ct(ut,Q,Vt,ne[Vt],_e),Pn!==null&&(i&&(Ut=Pn.alternate,Ut!==null&&ut.delete(Ut.key===null?Vt:Ut.key)),X=v(Pn,X,Vt),mn===null?ot=Pn:mn.sibling=Pn,mn=Pn);return i&&ut.forEach(function(Xs){return s(Q,Xs)}),At&&ie(Q,Vt),ot}function Ws(Q,X,ne,_e){if(ne==null)throw Error(o(151));for(var ot=null,mn=null,ut=X,Vt=X=0,Pn=null,Ut=ne.next();ut!==null&&!Ut.done;Vt++,Ut=ne.next()){ut.index>Vt?(Pn=ut,ut=null):Pn=ut.sibling;var Xs=He(Q,ut,Ut.value,_e);if(Xs===null){ut===null&&(ut=Pn);break}i&&ut&&Xs.alternate===null&&s(Q,ut),X=v(Xs,X,Vt),mn===null?ot=Xs:mn.sibling=Xs,mn=Xs,ut=Pn}if(Ut.done)return l(Q,ut),At&&ie(Q,Vt),ot;if(ut===null){for(;!Ut.done;Vt++,Ut=ne.next())Ut=Le(Q,Ut.value,_e),Ut!==null&&(X=v(Ut,X,Vt),mn===null?ot=Ut:mn.sibling=Ut,mn=Ut);return At&&ie(Q,Vt),ot}for(ut=c(ut);!Ut.done;Vt++,Ut=ne.next())Ut=Ct(ut,Q,Vt,Ut.value,_e),Ut!==null&&(i&&(Pn=Ut.alternate,Pn!==null&&ut.delete(Pn.key===null?Vt:Pn.key)),X=v(Ut,X,Vt),mn===null?ot=Ut:mn.sibling=Ut,mn=Ut);return i&&ut.forEach(function(jE){return s(Q,jE)}),At&&ie(Q,Vt),ot}function Lo(Q,X,ne,_e){if(typeof ne=="object"&&ne!==null&&ne.type===ga&&ne.key===null&&ne.props.ref===void 0&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case kc:e:{for(var ot=ne.key;X!==null;){if(X.key===ot){if(ot=ne.type,ot===ga){if(X.tag===7){l(Q,X.sibling),_e=p(X,ne.props.children),ur(_e,ne),_e.return=Q,Q=_e;break e}}else if(X.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===ks&&Ne(ot)===X.type){l(Q,X.sibling),_e=p(X,ne.props),ur(_e,ne),_e.return=Q,Q=_e;break e}l(Q,X);break}else s(Q,X);X=X.sibling}ne.type===ga?(_e=So(ne.props.children,Q.mode,_e,ne.key),ur(_e,ne),_e.return=Q,Q=_e):(_e=Dc(ne.type,ne.key,ne.props,null,Q.mode,_e),ur(_e,ne),_e.return=Q,Q=_e)}return T(Q);case ma:e:{for(ot=ne.key;X!==null;){if(X.key===ot)if(X.tag===4&&X.stateNode.containerInfo===ne.containerInfo&&X.stateNode.implementation===ne.implementation){l(Q,X.sibling),_e=p(X,ne.children||[]),_e.return=Q,Q=_e;break e}else{l(Q,X);break}else s(Q,X);X=X.sibling}_e=Up(ne,Q.mode,_e),_e.return=Q,Q=_e}return T(Q);case ks:return ne=Ne(ne),Lo(Q,X,ne,_e)}if(Fc(ne))return zt(Q,X,ne,_e);if(m(ne)){if(ot=m(ne),typeof ot!="function")throw Error(o(150));return ne=ot.call(ne),Ws(Q,X,ne,_e)}if(typeof ne.then=="function")return Lo(Q,X,Ei(ne),_e);if(ne.$$typeof===ts)return Lo(Q,X,Ae(Q,ne),_e);Rs(Q,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint"?(ne=""+ne,X!==null&&X.tag===6?(l(Q,X.sibling),_e=p(X,ne),_e.return=Q,Q=_e):(l(Q,X),_e=Fp(ne,Q.mode,_e),_e.return=Q,Q=_e),T(Q)):l(Q,X)}return function(Q,X,ne,_e){try{Zl=0;var ot=Lo(Q,X,ne,_e);return Aa=null,ot}catch(ut){if(ut===Ta||ut===$c)throw ut;var mn=t(29,ut,null,Q.mode);return mn.lanes=_e,mn.return=Q,mn}}}function mo(){for(var i=Ra,s=cm=Ra=0;s<i;){var l=Qi[s];Qi[s++]=null;var c=Qi[s];Qi[s++]=null;var p=Qi[s];Qi[s++]=null;var v=Qi[s];if(Qi[s++]=null,c!==null&&p!==null){var T=c.pending;T===null?p.next=p:(p.next=T.next,T.next=p),c.pending=p}v!==0&&Pl(l,p,v)}}function go(i,s,l,c){Qi[Ra++]=i,Qi[Ra++]=s,Qi[Ra++]=l,Qi[Ra++]=c,cm|=c,i.lanes|=c,i=i.alternate,i!==null&&(i.lanes|=c)}function cr(i,s,l,c){return go(i,s,l,c),vo(i)}function fr(i,s){return go(i,null,null,s),vo(i)}function Pl(i,s,l){i.lanes|=l;var c=i.alternate;c!==null&&(c.lanes|=l);for(var p=!1,v=i.return;v!==null;)v.childLanes|=l,c=v.alternate,c!==null&&(c.childLanes|=l),v.tag===22&&(i=v.stateNode,i===null||i._visibility&1||(p=!0)),i=v,v=v.return;return i.tag===3?(v=i.stateNode,p&&s!==null&&(p=31-Ci(l),i=v.hiddenUpdates,c=i[p],c===null?i[p]=[s]:c.push(s),s.lane=l|536870912),v):null}function vo(i){if(50<nu)throw nu=0,cf=null,Error(o(185));for(var s=i.return;s!==null;)i=s,s=i.return;return i.tag===3?i.stateNode:null}function Cs(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sa(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,callbacks:null})}function dr(i){return{lane:i,tag:0,payload:null,callback:null,next:null}}function vi(i,s,l){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(Nt&2)!==0){var p=c.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),c.pending=s,s=vo(i),Pl(i,null,l),s}return go(i,c,s,l),vo(i)}function yo(i,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194048)!==0)){var c=s.lanes;c&=i.pendingLanes,l|=c,s.lanes=l,k(i,l)}}function oa(i,s){var l=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,l===c)){var p=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var T={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?p=v=T:v=v.next=T,l=l.next}while(l!==null);v===null?p=v=s:v=v.next=s}else p=v=s;l={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:c.shared,callbacks:c.callbacks},i.updateQueue=l;return}i=l.lastBaseUpdate,i===null?l.firstBaseUpdate=s:i.next=s,l.lastBaseUpdate=s}function Ps(){if(fm){var i=Ea;if(i!==null)throw i}}function bo(i,s,l,c){fm=!1;var p=i.updateQueue;Os=!1;var v=p.firstBaseUpdate,T=p.lastBaseUpdate,F=p.shared.pending;if(F!==null){p.shared.pending=null;var ee=F,de=ee.next;ee.next=null,T===null?v=de:T.next=de,T=ee;var ye=i.alternate;ye!==null&&(ye=ye.updateQueue,F=ye.lastBaseUpdate,F!==T&&(F===null?ye.firstBaseUpdate=de:F.next=de,ye.lastBaseUpdate=ee))}if(v!==null){var Le=p.baseState;T=0,ye=de=ee=null,F=v;do{var He=F.lane&-536870913,Ct=He!==F.lane;if(Ct?(Ft&He)===He:(c&He)===He){He!==0&&He===Eo&&(fm=!0),ye!==null&&(ye=ye.next={lane:0,tag:F.tag,payload:F.payload,callback:null,next:null});e:{var zt=i,Ws=F;He=s;var Lo=l;switch(Ws.tag){case 1:if(zt=Ws.payload,typeof zt=="function"){Le=zt.call(Lo,Le,He);break e}Le=zt;break e;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=Ws.payload,He=typeof zt=="function"?zt.call(Lo,Le,He):zt,He==null)break e;Le=Op({},Le,He);break e;case 2:Os=!0}}He=F.callback,He!==null&&(i.flags|=64,Ct&&(i.flags|=8192),Ct=p.callbacks,Ct===null?p.callbacks=[He]:Ct.push(He))}else Ct={lane:He,tag:F.tag,payload:F.payload,callback:F.callback,next:null},ye===null?(de=ye=Ct,ee=Le):ye=ye.next=Ct,T|=He;if(F=F.next,F===null){if(F=p.shared.pending,F===null)break;Ct=F,F=Ct.next,Ct.next=null,p.lastBaseUpdate=Ct,p.shared.pending=null}}while(!0);ye===null&&(ee=Le),p.baseState=ee,p.firstBaseUpdate=de,p.lastBaseUpdate=ye,v===null&&(p.shared.lanes=0),Vs|=T,i.lanes=T,i.memoizedState=Le}}function pc(i,s){if(typeof i!="function")throw Error(o(191,i));i.call(s)}function mc(i,s){var l=i.callbacks;if(l!==null)for(i.callbacks=null,i=0;i<l.length;i++)pc(l[i],s)}function Il(i,s){i=os,_(Zc,i),_(Bs,s),os=i|s.baseLanes}function C(){_(Zc,os),_(Bs,Bs.current)}function H(){os=Zc.current,y(Bs),y(Zc)}function K(i){var s=i.alternate;_(jn,jn.current&1),_($n,i),ci===null&&(s===null||Bs.current!==null||s.memoizedState!==null)&&(ci=i)}function $(i){_(jn,jn.current),_($n,i),ci===null&&(ci=i)}function Z(i){i.tag===22?(_(jn,jn.current),_($n,i),ci===null&&(ci=i)):xe()}function xe(){_(jn,jn.current),_($n,$n.current)}function Fe(i){y($n),ci===i&&(ci=null),y(jn)}function Ee(i,s){_($n,$n.current),_(jn,s)}function Ue(i){y(jn),y($n),ci===i&&(ci=null)}function $e(i){for(var s=i;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Zp(l)||Jp(l)))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!=="independent"){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}function We(){throw Error(o(321))}function Mt(i,s){if(s===null)return!1;for(var l=0;l<s.length&&l<i.length;l++)if(!Ii(i[l],s[l]))return!1;return!0}function Xe(i,s,l,c,p,v){return ss=v,St=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,st.H=i===null||i.memoizedState===null?Gb:Wb,Co=!1,v=l(c,p),Co=!1,Ca&&(v=cn(s,l,c,p)),Tt(i),v}function Tt(i){st.H=Kc;var s=Jt!==null&&Jt.next!==null;if(ss=0,An=Jt=St=null,Jc=!1,Jl=0,Pa=null,s)throw Error(o(300));i===null||Rn||(i=i.dependencies,i!==null&&nn(i)&&(Rn=!0))}function cn(i,s,l,c){St=i;var p=0;do{if(Ca&&(Pa=null),Jl=0,Ca=!1,25<=p)throw Error(o(301));if(p+=1,An=Jt=null,i.updateQueue!=null){var v=i.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}st.H=qE,v=s(l,c)}while(Ca);return v}function Zt(){var i=st.H,s=i.useState()[0];return s=typeof s.then=="function"?yn(s):s,i=i.useState()[0],(Jt!==null?Jt.memoizedState:null)!==i&&(St.flags|=1024),s}function Gt(){var i=Qc!==0;return Qc=0,i}function Tn(i,s,l){s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~l}function qe(i){if(Jc){for(i=i.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}Jc=!1}ss=0,An=Jt=St=null,Ca=!1,Jl=Qc=0,Pa=null}function Wt(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return An===null?St.memoizedState=An=i:An=An.next=i,An}function rt(){if(Jt===null){var i=St.alternate;i=i!==null?i.memoizedState:null}else i=Jt.next;var s=An===null?St.memoizedState:An.next;if(s!==null)An=s,Jt=i;else{if(i===null)throw St.alternate===null?Error(o(467)):Error(o(310));Jt=i,i={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},An===null?St.memoizedState=An=i:An=An.next=i}return An}function Wi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function yn(i){var s=Jl;return Jl+=1,Pa===null&&(Pa=[]),i=yt(Pa,i,s),s=St,(An===null?s.memoizedState:An.next)===null&&(s=s.alternate,st.H=s===null||s.memoizedState===null?Gb:Wb),i}function Qr(i){if(i!==null&&typeof i=="object"){if(typeof i.then=="function")return yn(i);if(i.$$typeof===WM)return;if(i.$$typeof===ts)return mt(i)}throw Error(o(438,String(i)))}function Xi(i){var s=null,l=St.updateQueue;if(l!==null&&(s=l.memoCache),s==null){var c=St.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(s={data:c.data.map(function(p){return p.slice()}),index:0})))}if(s==null&&(s={data:[],index:0}),l===null&&(l=Wi(),St.updateQueue=l),l.memoCache=s,l=s.data[s.index],l===void 0)for(l=s.data[s.index]=Array(i),c=0;c<i;c++)l[c]=GM;return s.index++,l}function Gn(i,s){return typeof s=="function"?s(i):s}function Rt(i){var s=rt();return xn(s,Jt,i)}function xn(i,s,l){var c=i.queue;if(c===null)throw Error(o(311));c.lastRenderedReducer=l;var p=i.baseQueue,v=c.pending;if(v!==null){if(p!==null){var T=p.next;p.next=v.next,v.next=T}s.baseQueue=p=v,c.pending=null}if(v=i.baseState,p===null)i.memoizedState=v;else{s=p.next;var F=T=null,ee=null,de=s,ye=!1;do{var Le=de.lane&-536870913;if(Le!==de.lane?(Ft&Le)===Le:(ss&Le)===Le){var He=de.revertLane;if(He===0)ee!==null&&(ee=ee.next={lane:0,revertLane:0,gesture:null,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),Le===Eo&&(ye=!0);else if((ss&He)===He){de=de.next,He===Eo&&(ye=!0);continue}else Le={lane:0,revertLane:de.revertLane,gesture:null,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null},ee===null?(F=ee=Le,T=v):ee=ee.next=Le,St.lanes|=He,Vs|=He;Le=de.action,Co&&l(v,Le),v=de.hasEagerState?de.eagerState:l(v,Le)}else He={lane:Le,revertLane:de.revertLane,gesture:de.gesture,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null},ee===null?(F=ee=He,T=v):ee=ee.next=He,St.lanes|=Le,Vs|=Le;de=de.next}while(de!==null&&de!==s);if(ee===null?T=v:ee.next=F,!Ii(v,i.memoizedState)&&(Rn=!0,ye&&(l=Ea,l!==null)))throw l;i.memoizedState=v,i.baseState=T,i.baseQueue=ee,c.lastRenderedState=v}return p===null&&(c.lanes=0),[i.memoizedState,c.dispatch]}function ui(i){var s=rt(),l=s.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=i;var c=l.dispatch,p=l.pending,v=s.memoizedState;if(p!==null){l.pending=null;var T=p=p.next;do v=i(v,T.action),T=T.next;while(T!==p);Ii(v,s.memoizedState)||(Rn=!0),s.memoizedState=v,s.baseQueue===null&&(s.baseState=v),l.lastRenderedState=v}return[v,c]}function Kt(i,s,l){var c=St,p=rt(),v=At;if(v){if(l===void 0)throw Error(o(407));l=l()}else l=s();var T=!Ii((Jt||p).memoizedState,l);if(T&&(p.memoizedState=l,Rn=!0),p=p.queue,Wh(Nl.bind(null,c,p,i),[i]),i=p.getSnapshot!==s||T||An!==null&&(An.memoizedState.tag&1)!==0,aa(i?9:8,{destroy:void 0},qi.bind(null,c,p,l,s),null),i){if(c.flags|=2048,Qt===null)throw Error(o(349));v||(ss&127)!==0||Mn(c,s,l)}return l}function Mn(i,s,l){i.flags|=16384,i={getSnapshot:s,value:l},s=St.updateQueue,s===null?(s=Wi(),St.updateQueue=s,s.stores=[i]):(l=s.stores,l===null?s.stores=[i]:l.push(i))}function qi(i,s,l,c){s.value=l,s.getSnapshot=c,pv(s)&&mv(i)}function Nl(i,s,l){return l(function(){pv(s)&&mv(i)})}function pv(i){var s=i.getSnapshot;i=i.value;try{var l=s();return!Ii(i,l)}catch{return!0}}function mv(i){var s=fr(i,2);s!==null&&yi(s,i,2)}function Vh(i){var s=Wt();if(typeof i=="function"){var l=i;if(i=l(),Co){B(!0);try{l()}finally{B(!1)}}}return s.memoizedState=s.baseState=i,s.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gn,lastRenderedState:i},s}function gv(i,s,l,c){return i.baseState=l,xn(i,Jt,typeof c=="function"?c:Gn)}function pM(i,s,l,c,p){if(yc(i))throw Error(o(485));if(i=s.action,i!==null){var v={payload:p,action:i,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(T){v.listeners.push(T)}};st.T!==null?l(!0):v.isTransition=!1,c(v),l=s.pending,l===null?(v.next=s.pending=v,vv(s,v)):(v.next=l.next,s.pending=l.next=v)}}function vv(i,s){var l=s.action,c=s.payload,p=i.state;if(s.isTransition){var v=st.T,T={};T.types=v!==null?v.types:null,st.T=T;try{var F=l(p,c),ee=st.S;ee!==null&&ee(T,F),yv(i,s,F)}catch(de){Gh(i,s,de)}finally{v!==null&&T.types!==null&&(v.types=T.types),st.T=v}}else try{v=l(p,c),yv(i,s,v)}catch(de){Gh(i,s,de)}}function yv(i,s,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(c){bv(i,s,c)},function(c){return Gh(i,s,c)}):bv(i,s,l)}function bv(i,s,l){s.status="fulfilled",s.value=l,_v(s),i.state=l,s=i.pending,s!==null&&(l=s.next,l===s?i.pending=null:(l=l.next,s.next=l,vv(i,l)))}function Gh(i,s,l){var c=i.pending;if(i.pending=null,c!==null){c=c.next;do s.status="rejected",s.reason=l,_v(s),s=s.next;while(s!==c)}i.action=null}function _v(i){i=i.listeners;for(var s=0;s<i.length;s++)(0,i[s])()}function Sv(i,s){return s}function xv(i,s){if(At){var l=Qt.formState;if(l!==null){e:{var c=St;if(At){if(an){var p=Jw(an,Ji);if(p){an=Tb(p),c=Qw(p);break e}}ft(c)}c=!1}c&&(s=l[0])}}l=Wt(),l.memoizedState=l.baseState=s,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sv,lastRenderedState:s},l.queue=c,l=Bv.bind(null,St,c),c.dispatch=l,c=Vh(!1);var v=$h.bind(null,St,!1,c.queue);return c=Wt(),p={state:s,dispatch:null,action:i,pending:null},c.queue=p,l=pM.bind(null,St,p,v,l),p.dispatch=l,c.memoizedState=i,[s,l,!1]}function Mv(i){var s=rt();return wv(s,Jt,i)}function wv(i,s,l){if(s=xn(i,s,Sv)[0],i=Rt(Gn)[0],typeof s=="object"&&s!==null&&typeof s.then=="function")try{var c=yn(s)}catch(T){throw T===Ta?$c:T}else c=s;s=rt();var p=s.queue,v=p.dispatch;return l!==s.memoizedState&&(St.flags|=2048,aa(9,{destroy:void 0},mM.bind(null,p,l),null)),[c,v,i]}function mM(i,s){i.action=s}function Ev(i){var s=rt(),l=Jt;if(l!==null)return wv(s,l,i);rt(),s=s.memoizedState,l=rt();var c=l.queue.dispatch;return l.memoizedState=i,[s,c,!1]}function aa(i,s,l,c){return i={tag:i,create:l,deps:c,inst:s,next:null},s=St.updateQueue,s===null&&(s=Wi(),St.updateQueue=s),l=s.lastEffect,l===null?s.lastEffect=i.next=i:(c=l.next,l.next=i,i.next=c,s.lastEffect=i),i}function Tv(){return rt().memoizedState}function gc(i,s,l,c){var p=Wt();St.flags|=i,p.memoizedState=aa(1|s,{destroy:void 0},l,c===void 0?null:c)}function vc(i,s,l,c){var p=rt();c=c===void 0?null:c;var v=p.memoizedState.inst;Jt!==null&&c!==null&&Mt(c,Jt.memoizedState.deps)?p.memoizedState=aa(s,v,l,c):(St.flags|=i,p.memoizedState=aa(1|s,v,l,c))}function Av(i,s){gc(8390656,8,i,s)}function Wh(i,s){vc(2048,8,i,s)}function gM(i){St.flags|=4;var s=St.updateQueue;if(s===null)s=Wi(),St.updateQueue=s,s.events=[i];else{var l=s.events;l===null?s.events=[i]:l.push(i)}}function Rv(i){var s=rt().memoizedState;return gM({ref:s,nextImpl:i}),function(){if((Nt&2)!==0)throw Error(o(440));return s.impl.apply(void 0,arguments)}}function Cv(i,s){return vc(4,2,i,s)}function Pv(i,s){return vc(4,4,i,s)}function Iv(i,s){if(typeof s=="function"){i=i();var l=s(i);return function(){typeof l=="function"?l():s(null)}}if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function Nv(i,s,l){l=l!=null?l.concat([i]):null,vc(4,4,Iv.bind(null,s,i),l)}function Xh(){}function Lv(i,s){var l=rt();s=s===void 0?null:s;var c=l.memoizedState;return s!==null&&Mt(s,c[1])?c[0]:(l.memoizedState=[i,s],i)}function Dv(i,s){var l=rt();s=s===void 0?null:s;var c=l.memoizedState;if(s!==null&&Mt(s,c[1]))return c[0];if(c=i(),Co){B(!0);try{i()}finally{B(!1)}}return l.memoizedState=[c,s],c}function qh(i,s,l){return l===void 0||(ss&1073741824)!==0&&(Ft&261930)===0?i.memoizedState=s:(i.memoizedState=l,i=By(),St.lanes|=i,Vs|=i,l)}function kv(i,s,l,c){return Ii(l,s)?l:Bs.current!==null?(i=qh(i,l,c),Ii(i,s)||(Rn=!0),i):(ss&106)===0||(ss&1073741824)!==0&&(Ft&261930)===0?(Rn=!0,i.memoizedState=l):(i=By(),St.lanes|=i,Vs|=i,s)}function Fv(i,s,l,c,p){var v=ns();Un(v!==0&&8>v?v:8);var T=st.T,F={};F.types=T!==null?T.types:null,st.T=F,$h(i,!1,s,l);try{var ee=p(),de=st.S;if(de!==null&&de(F,ee),ee!==null&&typeof ee=="object"&&typeof ee.then=="function"){var ye=Se(ee,c);Ll(i,s,ye,Ai(i))}else Ll(i,s,c,Ai(i))}catch(Le){Ll(i,s,{then:function(){},status:"rejected",reason:Le},Ai())}finally{Un(v),T!==null&&F.types!==null&&(T.types=F.types),st.T=T}}function Uv(i){var s=i.memoizedState;if(s!==null)return s;s={memoizedState:va,baseState:va,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gn,lastRenderedState:va},next:null};var l={};return s.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gn,lastRenderedState:l},next:null},i.memoizedState=s,i=i.alternate,i!==null&&(i.memoizedState=s),s}function Yh(){return mt(is)}function zv(){return rt().memoizedState}function Ov(){return rt().memoizedState}function vM(i){for(var s=i.return;s!==null;){switch(s.tag){case 24:case 3:var l=Ai();i=dr(l);var c=vi(s,i,l);c!==null&&(yi(c,s,l),yo(c,s,l)),s={cache:et()},i.payload=s;return}s=s.return}}function yM(i,s,l){var c=Ai();l={lane:c,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},yc(i)?Hv(s,l):(l=cr(i,s,l,c),l!==null&&(yi(l,i,c),Vv(l,s,c)))}function Bv(i,s,l){var c=Ai();Ll(i,s,l,c)}function Ll(i,s,l,c){var p={lane:c,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(yc(i))Hv(s,p);else{var v=i.alternate;if(i.lanes===0&&(v===null||v.lanes===0)&&(v=s.lastRenderedReducer,v!==null))try{var T=s.lastRenderedState,F=v(T,l);if(p.hasEagerState=!0,p.eagerState=F,Ii(F,T))return go(i,s,p,0),Qt===null&&mo(),!1}catch{}if(l=cr(i,s,p,c),l!==null)return yi(l,i,c),Vv(l,s,c),!0}return!1}function $h(i,s,l,c){if(c={lane:2,revertLane:le(),gesture:null,action:c,hasEagerState:!1,eagerState:null,next:null},yc(i)){if(s)throw Error(o(479))}else s=cr(i,l,c,2),s!==null&&yi(s,i,2)}function yc(i){var s=i.alternate;return i===St||s!==null&&s===St}function Hv(i,s){Ca=Jc=!0;var l=i.pending;l===null?s.next=s:(s.next=l.next,l.next=s),i.pending=s}function Vv(i,s,l){if((l&4194048)!==0){var c=s.lanes;c&=i.pendingLanes,l|=c,s.lanes=l,k(i,l)}}function jh(i,s,l,c){s=i.memoizedState,l=l(c,s),l=l==null?s:Op({},s,l),i.memoizedState=l,i.lanes===0&&(i.updateQueue.baseState=l)}function Gv(i,s,l,c,p,v,T){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,v,T):s.prototype&&s.prototype.isPureReactComponent?!ve(l,c)||!ve(p,v):!0}function Wv(i,s,l,c){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,c),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,c),s.state!==i&&dm.enqueueReplaceState(s,s.state,null)}function _o(i,s){var l=s;if("ref"in s){l={};for(var c in s)c!=="ref"&&(l[c]=s[c])}if(i=i.defaultProps){l===s&&(l=Op({},l));for(var p in i)l[p]===void 0&&(l[p]=i[p])}return l}function bc(i,s){try{var l=i.onUncaughtError;l(s.value,{componentStack:s.stack})}catch(c){setTimeout(function(){throw c})}}function Xv(i,s,l){try{var c=i.onCaughtError;c(l.value,{componentStack:l.stack,errorBoundary:s.tag===1?s.stateNode:null})}catch(p){setTimeout(function(){throw p})}}function Zh(i,s,l){return l=dr(l),l.tag=3,l.payload={element:null},l.callback=function(){bc(i,s)},l}function qv(i){return i=dr(i),i.tag=3,i}function Yv(i,s,l,c){var p=l.type.getDerivedStateFromError;if(typeof p=="function"){var v=c.value;i.payload=function(){return p(v)},i.callback=function(){Xv(s,l,c)}}var T=l.stateNode;T!==null&&typeof T.componentDidCatch=="function"&&(i.callback=function(){Xv(s,l,c),typeof p!="function"&&(Gs===null?Gs=new Set([this]):Gs.add(this));var F=c.stack;this.componentDidCatch(c.value,{componentStack:F!==null?F:""})})}function bM(i,s,l,c,p){if(l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(s=l.alternate,s!==null&&V(s,l,p,!0),l=$n.current,l!==null){switch(l.tag){case 31:case 13:case 19:return ci===null?Nc():l.alternate===null&&bn===0&&(bn=3),l.flags&=-257,l.flags|=65536,l.lanes=p,c===jc?l.flags|=16384:(s=l.updateQueue,s===null?l.updateQueue=new Set([c]):s.add(c),Dp(i,c,p)),!1;case 22:return l.flags|=65536,c===jc?l.flags|=16384:(s=l.updateQueue,s===null?(s={transitions:null,markerInstances:null,retryQueue:new Set([c])},l.updateQueue=s):(l=s.retryQueue,l===null?s.retryQueue=new Set([c]):l.add(c)),Dp(i,c,p)),!1}throw Error(o(435,l.tag))}return Dp(i,c,p),Nc(),!1}if(At)return s=$n.current,s!==null?((s.flags&65536)===0&&(s.flags|=256),s.flags|=65536,s.lanes=p,c!==sm&&(i=Error(o(422),{cause:c}),at(Ye(i,l)))):(c!==sm&&(s=Error(o(423),{cause:c}),at(Ye(s,l))),i=i.current.alternate,i.flags|=65536,p&=-p,i.lanes|=p,c=Ye(c,l),p=Zh(i.stateNode,c,p),oa(i,p),bn!==4&&(bn=2)),!1;var v=Error(o(520),{cause:c});if(v=Ye(v,l),eu===null?eu=[v]:eu.push(v),bn!==4&&(bn=2),s===null)return!0;c=Ye(c,l),l=s;do{switch(l.tag){case 3:return l.flags|=65536,i=p&-p,l.lanes|=i,i=Zh(l.stateNode,c,i),oa(l,i),!1;case 1:if(s=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof s.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Gs===null||!Gs.has(v))))return l.flags|=65536,p&=-p,l.lanes|=p,p=qv(p),Yv(p,i,l,c),oa(l,p),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}function Dn(i,s,l,c){s.child=i===null?Vb(s,null,l,c):Ro(s,i.child,l,c)}function $v(i,s,l,c,p){l=l.render;var v=s.ref;if("ref"in c){var T={};for(var F in c)F!=="ref"&&(T[F]=c[F])}else T=c;return ht(s),c=Xe(i,s,l,T,v,p),F=Gt(),i!==null&&!Rn?(Tn(i,s,p),Kr(i,s,p)):(At&&F&&Be(s),s.flags|=1,Dn(i,s,c,p),s.child)}function jv(i,s,l,c,p){if(i===null){var v=l.type;return typeof v=="function"&&!kp(v)&&v.defaultProps===void 0&&l.compare===null?(s.tag=15,s.type=v,Zv(i,s,v,c,p)):(i=Dc(l.type,null,c,s,s.mode,p),i.ref=s.ref,i.return=s,s.child=i)}if(v=i.child,!ip(i,p)){var T=v.memoizedProps;if(l=l.compare,l=l!==null?l:ve,l(T,c)&&i.ref===s.ref)return Kr(i,s,p)}return s.flags|=1,i=es(v,c),i.ref=s.ref,i.return=s,s.child=i}function Zv(i,s,l,c,p){if(i!==null){var v=i.memoizedProps;if(ve(v,c)&&i.ref===s.ref)if(Rn=!1,s.pendingProps=c=v,ip(i,p))(i.flags&131072)!==0&&(Rn=!0);else return s.lanes=i.lanes,Kr(i,s,p)}return Jh(i,s,l,c,p)}function Jv(i,s,l,c){var p=c.children,v=i!==null?i.memoizedState:null;if(i===null&&s.stateNode===null&&(s.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),c.mode==="hidden"){if((s.flags&128)!==0){if(v=v!==null?v.baseLanes|l:l,i!==null){for(c=s.child=i.child,p=0;c!==null;)p=p|c.lanes|c.childLanes,c=c.sibling;c=p&~v}else c=0,s.child=null;return Qv(i,s,v,l,c)}if((l&536870912)!==0)s.memoizedState={baseLanes:0,cachePool:null},i!==null&&je(s,v!==null?v.cachePool:null),v!==null?Il(s,v):C(),Z(s);else return c=s.lanes=536870912,Qv(i,s,v!==null?v.baseLanes|l:l,l,c)}else v!==null?(je(s,v.cachePool),Il(s,v),xe(),s.memoizedState=null):(i!==null&&je(s,null),C(),xe());return Dn(i,s,p,l),s.child}function Dl(i,s){return i!==null&&i.tag===22||s.stateNode!==null||(s.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.sibling}function Qv(i,s,l,c,p){var v=we();return v=v===null?null:{parent:Cr?hn._currentValue:hn._currentValue2,pool:v},s.memoizedState={baseLanes:l,cachePool:v},i!==null&&je(s,null),C(),Z(s),i!==null&&V(i,s,c,!0),s.childLanes=p,null}function _c(i,s){return s=Sc({mode:s.mode,children:s.children},i.mode),s.ref=i.ref,i.child=s,s.return=i,s}function Kv(i,s,l){return Ro(s,i.child,null,l),i=_c(s,s.pendingProps),i.flags|=2,Fe(s),s.memoizedState=null,i}function _M(i,s,l){var c=s.pendingProps,p=(s.flags&128)!==0;if(s.flags&=-129,i===null){if(At){if(c.mode==="hidden")return i=_c(s,c),s.lanes=536870912,i.memoizedState={baseLanes:0,cachePool:null},Dl(null,i);if($(s),(i=an)?(i=aE(i,Ji),i!==null&&(s.memoizedState={dehydrated:i,treeContext:Fs!==null?{id:Ir,overflow:Nr}:null,retryLane:536870912,hydrationErrors:null},l=nb(i),l.return=s,s.child=l,zn=s,an=null)):i=null,i===null)throw ft(s);return s.lanes=536870912,null}return _c(s,c)}var v=i.memoizedState;if(v!==null){var T=v.dehydrated;if($(s),p)if(s.flags&256)s.flags&=-257,s=Kv(i,s,l);else if(s.memoizedState!==null)s.child=i.child,s.flags|=128,s=null;else throw Error(o(558));else if(Rn||V(i,s,l,!1),p=(l&i.childLanes)!==0,Rn||p){if(Bs.current===null){if(c=Qt,c!==null&&(T=O(c,l),T!==0&&T!==v.retryLane))throw v.retryLane=T,fr(i,T),yi(c,i,T),hm;Nc()}s=Kv(i,s,l)}else i=v.treeContext,qn&&(an=nE(T),zn=s,At=!0,zs=null,Ji=!1,i!==null&&ke(s,i)),s=_c(s,c),s.flags|=134221824;return s}return i=es(i.child,{mode:c.mode,children:c.children}),i.ref=s.ref,s.child=i,i.return=s,i}function la(i,s){var l=s.ref;if(l===null)i!==null&&i.ref!==null&&(s.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(o(284));(i===null||i.ref!==l)&&(s.flags|=4194816)}}function Jh(i,s,l,c,p){return ht(s),l=Xe(i,s,l,c,void 0,p),c=Gt(),i!==null&&!Rn?(Tn(i,s,p),Kr(i,s,p)):(At&&c&&Be(s),s.flags|=1,Dn(i,s,l,p),s.child)}function ey(i,s,l,c,p,v){return ht(s),s.updateQueue=null,l=cn(s,c,l,p),Tt(i),c=Gt(),i!==null&&!Rn?(Tn(i,s,v),Kr(i,s,v)):(At&&c&&Be(s),s.flags|=1,Dn(i,s,l,v),s.child)}function ty(i,s,l,c,p){if(ht(s),s.stateNode===null){var v=_a,T=l.contextType;typeof T=="object"&&T!==null&&(v=mt(T)),v=new l(c,v),s.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=dm,s.stateNode=v,v._reactInternals=s,v=s.stateNode,v.props=c,v.state=s.memoizedState,v.refs={},Cs(s),T=l.contextType,v.context=typeof T=="object"&&T!==null?mt(T):_a,v.state=s.memoizedState,T=l.getDerivedStateFromProps,typeof T=="function"&&(jh(s,l,T,c),v.state=s.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(T=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),T!==v.state&&dm.enqueueReplaceState(v,v.state,null),bo(s,c,v,p),Ps(),v.state=s.memoizedState),typeof v.componentDidMount=="function"&&(s.flags|=4194308),c=!0}else if(i===null){v=s.stateNode;var F=s.memoizedProps,ee=_o(l,F);v.props=ee;var de=v.context,ye=l.contextType;T=_a,typeof ye=="object"&&ye!==null&&(T=mt(ye));var Le=l.getDerivedStateFromProps;ye=typeof Le=="function"||typeof v.getSnapshotBeforeUpdate=="function",F=s.pendingProps!==F,ye||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(F||de!==T)&&Wv(s,v,c,T),Os=!1;var He=s.memoizedState;v.state=He,bo(s,c,v,p),Ps(),de=s.memoizedState,F||He!==de||Os?(typeof Le=="function"&&(jh(s,l,Le,c),de=s.memoizedState),(ee=Os||Gv(s,l,ee,c,He,de,T))?(ye||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(s.flags|=4194308)):(typeof v.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=c,s.memoizedState=de),v.props=c,v.state=de,v.context=T,c=ee):(typeof v.componentDidMount=="function"&&(s.flags|=4194308),c=!1)}else{v=s.stateNode,sa(i,s),T=s.memoizedProps,ye=_o(l,T),v.props=ye,Le=s.pendingProps,He=v.context,de=l.contextType,ee=_a,typeof de=="object"&&de!==null&&(ee=mt(de)),F=l.getDerivedStateFromProps,(de=typeof F=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(T!==Le||He!==ee)&&Wv(s,v,c,ee),Os=!1,He=s.memoizedState,v.state=He,bo(s,c,v,p),Ps();var Ct=s.memoizedState;T!==Le||He!==Ct||Os||i!==null&&i.dependencies!==null&&nn(i.dependencies)?(typeof F=="function"&&(jh(s,l,F,c),Ct=s.memoizedState),(ye=Os||Gv(s,l,ye,c,He,Ct,ee)||i!==null&&i.dependencies!==null&&nn(i.dependencies))?(de||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(c,Ct,ee),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(c,Ct,ee)),typeof v.componentDidUpdate=="function"&&(s.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof v.componentDidUpdate!="function"||T===i.memoizedProps&&He===i.memoizedState||(s.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||T===i.memoizedProps&&He===i.memoizedState||(s.flags|=1024),s.memoizedProps=c,s.memoizedState=Ct),v.props=c,v.state=Ct,v.context=ee,c=ye):(typeof v.componentDidUpdate!="function"||T===i.memoizedProps&&He===i.memoizedState||(s.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||T===i.memoizedProps&&He===i.memoizedState||(s.flags|=1024),c=!1)}return v=c,la(i,s),c=(s.flags&128)!==0,v||c?(v=s.stateNode,l=c&&typeof l.getDerivedStateFromError!="function"?null:v.render(),s.flags|=1,i!==null&&c?(s.child=Ro(s,i.child,null,p),s.child=Ro(s,null,l,p)):Dn(i,s,l,p),s.memoizedState=v.state,i=s.child):i=Kr(i,s,p),i}function ny(i,s,l,c){return ze(),s.flags|=256,Dn(i,s,l,c),s.child}function Qh(i){return{baseLanes:i,cachePool:bt()}}function Kh(i,s,l){return i=i!==null?i.childLanes&~l:0,s&&(i|=Di),i}function iy(i,s,l){var c=s.pendingProps,p=!1,v=(s.flags&128)!==0,T;if((T=v)||(T=i!==null&&i.memoizedState===null?!1:(jn.current&2)!==0),T&&(p=!0,s.flags&=-129),T=(s.flags&32)!==0,s.flags&=-33,i===null){if(At){if(p?K(s):xe(),(i=an)?(i=lE(i,Ji),i!==null&&(s.memoizedState={dehydrated:i,treeContext:Fs!==null?{id:Ir,overflow:Nr}:null,retryLane:536870912,hydrationErrors:null},l=nb(i),l.return=s,s.child=l,zn=s,an=null)):i=null,i===null)throw ft(s);return Jp(i)?s.lanes=32:s.lanes=536870912,null}return v=c.children,c=c.fallback,p?(xe(),p=s.mode,v=Sc({mode:"hidden",children:v},p),c=So(c,p,l,null),v.return=s,c.return=s,v.sibling=c,s.child=v,c=s.child,c.memoizedState=Qh(l),c.childLanes=Kh(i,T,l),s.memoizedState=pm,Dl(null,c)):(K(s),ep(s,v))}var F=i.memoizedState;if(F!==null){var ee=F.dehydrated;if(ee!==null)return SM(i,s,v,T,c,ee,F,l)}return p?(xe(),p=c.fallback,v=s.mode,F=i.child,ee=F.sibling,c=es(F,{mode:"hidden",children:c.children}),c.subtreeFlags=F.subtreeFlags&1206910976,ee!==null?p=es(ee,p):(p=So(p,v,l,null),p.flags|=2),p.return=s,c.return=s,c.sibling=p,s.child=c,Dl(null,c),c=s.child,p=i.child.memoizedState,p===null?p=Qh(l):(v=p.cachePool,v!==null?(F=Cr?hn._currentValue:hn._currentValue2,v=v.parent!==F?{parent:F,pool:F}:v):v=bt(),p={baseLanes:p.baseLanes|l,cachePool:v}),c.memoizedState=p,c.childLanes=Kh(i,T,l),s.memoizedState=pm,Dl(i.child,c)):(K(s),l=i.child,i=l.sibling,l=es(l,{mode:"visible",children:c.children}),l.return=s,l.sibling=null,i!==null&&(T=s.deletions,T===null?(s.deletions=[i],s.flags|=16):T.push(i)),s.child=l,s.memoizedState=null,l)}function ep(i,s){return s=Sc({mode:"visible",children:s},i.mode),s.return=i,i.child=s}function Sc(i,s){return i=t(22,i,null,s),i.lanes=0,i}function xc(i,s,l){return Ro(s,i.child,null,l),i=ep(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function SM(i,s,l,c,p,v,T,F){if(l)return s.flags&256?(K(s),s.flags&=-257,xc(i,s,F)):s.memoizedState!==null?(xe(),s.child=i.child,s.flags|=128,null):(xe(),v=p.fallback,T=s.mode,p=Sc({mode:"visible",children:p.children},T),v=So(v,T,F,null),v.flags|=2,p.return=s,v.return=s,p.sibling=v,s.child=p,Ro(s,i.child,null,F),p=s.child,p.memoizedState=Qh(F),p.childLanes=Kh(i,c,F),s.memoizedState=pm,Dl(null,p));if(K(s),Jp(v))return c=jw(v).digest,c!==""&&(p=Error(o(419)),p.stack="",p.digest=c,at({value:p,source:null,stack:null})),xc(i,s,F);if(Rn||V(i,s,F,!1),c=(F&i.childLanes)!==0,Rn||c){if(Bs.current!==null)return xc(i,s,F);if(c=Qt,c!==null&&(p=O(c,F),p!==0&&p!==T.retryLane))throw T.retryLane=p,fr(i,p),yi(c,i,p),hm;return Zp(v)||Nc(),xc(i,s,F)}return Zp(v)?(s.flags|=192,s.child=i.child,null):(i=T.treeContext,qn&&(an=iE(v),zn=s,At=!0,zs=null,Ji=!1,i!==null&&ke(s,i)),s=ep(s,p.children),s.flags|=134221824,s)}function ry(i,s,l){i.lanes|=s;var c=i.alternate;c!==null&&(c.lanes|=s),xt(i.return,s,l)}function sy(i){for(var s=null;i!==null;){var l=i.alternate;l!==null&&$e(l)===null&&(s=i),i=i.sibling}return s}function Mc(i,s,l,c,p,v){var T=i.memoizedState;T===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:c,tail:l,tailMode:p,treeForkCount:v}:(T.isBackwards=s,T.rendering=null,T.renderingStartTime=0,T.last=c,T.tail=l,T.tailMode=p,T.treeForkCount=v)}function tp(i){var s=i.child;for(i.child=null;s!==null;){var l=s.sibling;s.sibling=i.child,i.child=s,s=l}}function np(i,s,l){var c=s.pendingProps,p=c.revealOrder,v=c.tail;c=c.children;var T=jn.current;if(s.flags&128)return Ee(s,T),null;var F=(T&2)!==0;if(F?(T=T&1|2,s.flags|=128):T&=1,Ee(s,T),p==="backwards"&&i!==null?(tp(i),Dn(i,s,c,l),tp(i)):Dn(i,s,c,l),c=At?ql:0,!F&&i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&ry(i,l,s);else if(i.tag===19)ry(i,l,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}switch(p){case"backwards":l=sy(s.child),l===null?(p=s.child,s.child=null):(p=l.sibling,l.sibling=null,tp(s)),Mc(s,!0,p,null,v,c);break;case"unstable_legacy-backwards":for(l=null,p=s.child,s.child=null;p!==null;){if(i=p.alternate,i!==null&&$e(i)===null){s.child=p;break}i=p.sibling,p.sibling=l,l=p,p=i}Mc(s,!0,l,null,v,c);break;case"together":Mc(s,!1,null,null,void 0,c);break;case"independent":s.memoizedState=null;break;default:l=sy(s.child),l===null?(p=s.child,s.child=null):(p=l.sibling,l.sibling=null),Mc(s,!1,p,l,v,c)}return s.child}function oy(i,s,l){var c=s.pendingProps;return Ge(s,s.type,c.value),Dn(i,s,c.children,l),s.child}function Kr(i,s,l){if(i!==null&&(s.dependencies=i.dependencies),Vs|=s.lanes,(l&s.childLanes)===0)if(i!==null){if(V(i,s,l,!1),(l&s.childLanes)===0)return null}else return null;if(i!==null&&s.child!==i.child)throw Error(o(153));if(s.child!==null){for(i=s.child,l=es(i,i.pendingProps),s.child=l,l.return=s;i.sibling!==null;)i=i.sibling,l=l.sibling=es(i,i.pendingProps),l.return=s;l.sibling=null}return s.child}function ip(i,s){return(i.lanes&s)!==0?!0:(i=i.dependencies,!!(i!==null&&nn(i)))}function xM(i,s,l){switch(s.tag){case 3:Qe(s,s.stateNode.containerInfo),Ge(s,hn,i.memoizedState.cache),ze();break;case 27:case 5:nt(s);break;case 4:Qe(s,s.stateNode.containerInfo);break;case 10:Ge(s,s.type,s.memoizedProps.value);break;case 31:if(s.memoizedState!==null)return s.flags|=128,$(s),null;break;case 13:var c=s.memoizedState;if(c!==null){if(c.dehydrated!==null)return K(s),s.flags|=128,null;c=V(i,s,l,!1);var p=s.child.childLanes;return c||(l&p)!==0?iy(i,s,l):(K(s),i=Kr(i,s,l),i!==null?i.sibling:null)}K(s);break;case 19:if(s.flags&128)return np(i,s,l);if(p=(i.flags&128)!==0,c=(l&s.childLanes)!==0,c||(V(i,s,l,!1),c=(l&s.childLanes)!==0),p){if(c)return np(i,s,l);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ee(s,jn.current),c)break;return null;case 22:return s.lanes=0,Jv(i,s,l,s.pendingProps);case 24:Ge(s,hn,i.memoizedState.cache)}return Kr(i,s,l)}function ay(i,s,l){if(i!==null)if(i.memoizedProps!==s.pendingProps)Rn=!0;else{if(!ip(i,l)&&(s.flags&128)===0)return Rn=!1,xM(i,s,l);Rn=(i.flags&131072)!==0}else Rn=!1,At&&(s.flags&1048576)!==0&&De(s,ql,s.index);switch(s.lanes=0,s.tag){case 16:e:{var c=s.pendingProps;if(i=Ne(s.elementType),s.type=i,typeof i=="function")kp(i)?(c=_o(i,c),s.tag=1,s=ty(null,s,i,c,l)):(s.tag=0,s=Jh(null,s,i,c,l));else{if(i!=null){var p=i.$$typeof;if(p===Hp){s.tag=11,s=$v(null,s,i,c,l);break e}else if(p===Wp){s.tag=14,s=jv(null,s,i,c,l);break e}else if(p===ts){s.tag=10,s.type=i,s=oy(null,s,l);break e}}throw s=g(i)||i,Error(o(306,s,""))}}return s;case 0:return Jh(i,s,s.type,s.pendingProps,l);case 1:return c=s.type,p=_o(c,s.pendingProps),ty(i,s,c,p,l);case 3:e:{if(Qe(s,s.stateNode.containerInfo),i===null)throw Error(o(387));var v=s.pendingProps;p=s.memoizedState,c=p.element,sa(i,s),bo(s,v,null,l);var T=s.memoizedState;if(v=T.cache,Ge(s,hn,v),v!==p.cache&&kt(s,[hn],l,!0),Ps(),v=T.element,qn&&p.isDehydrated)if(p={element:v,isDehydrated:!1,cache:T.cache},s.updateQueue.baseState=p,s.memoizedState=p,s.flags&256){s=ny(i,s,v,l);break e}else if(v!==c){c=Ye(Error(o(424)),s),at(c),s=ny(i,s,v,l);break e}else for(qn&&(an=tE(s.stateNode.containerInfo),zn=s,At=!0,zs=null,Ji=!0),l=Vb(s,null,v,l),s.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling;else{if(ze(),v===c){s=Kr(i,s,l);break e}Dn(i,s,v,l)}s=s.child}return s;case 26:if($i)return la(i,s),i===null?(l=Cb(s.type,null,s.pendingProps,null))?s.memoizedState=l:At||(s.stateNode=Nb(s.type,s.pendingProps,Us.current,s)):s.memoizedState=Cb(s.type,i.memoizedProps,s.pendingProps,i.memoizedState),null;case 27:if(dn)return nt(s),i===null&&dn&&At&&(c=s.stateNode=Db(s.type,s.pendingProps,Us.current,Yn.current,!1),zn=s,Ji=!0,an=rE(s.type,c,an)),Dn(i,s,s.pendingProps.children,l),la(i,s),i===null&&(s.flags|=4194304),s.child;case 5:return i===null&&At&&(EE(s.type,s.pendingProps,Yn.current),(p=c=an)&&(c=sE(c,s.type,s.pendingProps,Ji),c!==null?(s.stateNode=c,zn=s,an=eE(c),Ji=!1,p=!0):p=!1),p||ft(s)),nt(s),p=s.type,v=s.pendingProps,T=i!==null?i.memoizedProps:null,c=v.children,Uc(p,v)?c=null:T!==null&&Uc(p,T)&&(s.flags|=32),s.memoizedState!==null&&(p=Xe(i,s,Zt,null,null,l),Cr?is._currentValue=p:is._currentValue2=p),la(i,s),Dn(i,s,c,l),s.child;case 6:return i===null&&At&&(TE(s.pendingProps,Yn.current),(i=l=an)&&(l=oE(l,s.pendingProps,Ji),l!==null?(s.stateNode=l,zn=s,an=null,i=!0):i=!1),i||ft(s)),null;case 13:return iy(i,s,l);case 4:return Qe(s,s.stateNode.containerInfo),c=s.pendingProps,i===null?s.child=Ro(s,null,c,l):Dn(i,s,c,l),s.child;case 11:return $v(i,s,s.type,s.pendingProps,l);case 7:return c=s.pendingProps,la(i,s),Dn(i,s,c,l),s.child;case 8:return Dn(i,s,s.pendingProps.children,l),s.child;case 12:return Dn(i,s,s.pendingProps.children,l),s.child;case 10:return oy(i,s,l);case 9:return p=s.type._context,c=s.pendingProps.children,ht(s),p=mt(p),c=c(p),s.flags|=1,Dn(i,s,c,l),s.child;case 14:return jv(i,s,s.type,s.pendingProps,l);case 15:return Zv(i,s,s.type,s.pendingProps,l);case 19:return np(i,s,l);case 31:return _M(i,s,l);case 22:return Jv(i,s,l,s.pendingProps);case 24:return ht(s),c=mt(hn),i===null?(p=we(),p===null&&(p=Qt,v=et(),p.pooledCache=v,v.refCount++,v!==null&&(p.pooledCacheLanes|=l),p=v),s.memoizedState={parent:c,cache:p},Cs(s),Ge(s,hn,p)):((i.lanes&l)!==0&&(sa(i,s),bo(s,null,null,l),Ps()),p=i.memoizedState,v=s.memoizedState,p.parent!==c?(p={parent:c,cache:c},s.memoizedState=p,s.lanes===0&&(s.memoizedState=s.updateQueue.baseState=p),Ge(s,hn,c)):(c=v.cache,Ge(s,hn,c),c!==p.cache&&kt(s,[hn],l,!0))),Dn(i,s,s.pendingProps.children,l),s.child;case 30:return s.stateNode===null&&(s.stateNode={autoName:null,paired:null,clones:null,ref:null}),c=s.pendingProps,c.name!=null&&c.name!=="auto"?s.flags|=i===null?18882560:18874368:At&&Be(s),i!==null&&i.memoizedProps.name!==c.name?s.flags|=4194816:la(i,s),Dn(i,s,c.children,l),s.child;case 29:throw s.pendingProps}throw Error(o(156,s.tag))}function hr(i){i.flags|=4}function wc(i){Pr&&(i.flags|=8)}function ly(i,s){if(i!==null&&i.child===s.child)return!1;if((s.flags&16)!==0)return!0;for(i=s.child;i!==null;){if((i.flags&8218)!==0||(i.subtreeFlags&8218)!==0)return!0;i=i.sibling}return!1}function rp(i,s,l,c){if(fn)for(l=s.child;l!==null;){if(l.tag===5||l.tag===6)Yp(i,l.stateNode);else if(!(l.tag===4||dn&&l.tag===27)&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}else if(Pr)for(var p=s.child;p!==null;){if(p.tag===5){var v=p.stateNode;l&&c&&(v=wb(v,p.type,p.memoizedProps)),Yp(i,v)}else if(p.tag===6)v=p.stateNode,l&&c&&(v=Eb(v,p.memoizedProps)),Yp(i,v);else if(p.tag!==4){if(p.tag===22&&p.memoizedState!==null)v=p.child,v!==null&&(v.return=p),rp(i,p,!0,!0);else if(p.child!==null){p.child.return=p,p=p.child;continue}}if(p===s)break;for(;p.sibling===null;){if(p.return===null||p.return===s)return;p=p.return}p.sibling.return=p.return,p=p.sibling}}function uy(i,s,l,c){var p=!1;if(Pr)for(var v=s.child;v!==null;){if(v.tag===5){var T=v.stateNode;l&&c&&(T=wb(T,v.type,v.memoizedProps)),xb(i,T)}else if(v.tag===6)T=v.stateNode,l&&c&&(T=Eb(T,v.memoizedProps)),xb(i,T);else if(v.tag!==4){if(v.tag===22&&v.memoizedState!==null)p=v.child,p!==null&&(p.return=v),uy(i,v,!0,!0),p=!0;else if(v.child!==null){v.child.return=v,v=v.child;continue}}if(v===s)break;for(;v.sibling===null;){if(v.return===null||v.return===s)return p;v=v.return}v.sibling.return=v.return,v=v.sibling}return p}function cy(i,s){if(Pr&&ly(i,s)){i=s.stateNode;var l=i.containerInfo,c=Sb();uy(c,s,!1,!1),i.pendingChildren=c,hr(s),$w(l,c)}}function sp(i,s,l,c){if(fn)i.memoizedProps!==c&&hr(s);else if(Pr){var p=i.stateNode,v=i.memoizedProps;if((i=ly(i,s))||v!==c){var T=Yn.current;v=Yw(p,l,v,c,!i,null),v===p?s.stateNode=p:(wc(s),hb(v,l,c,T)&&hr(s),s.stateNode=v,i&&rp(v,s,!1,!1))}else s.stateNode=p}}function op(i,s,l,c,p){if((i.mode&32)!==0&&(l===null?ow(s,c):aw(s,l,c))){if(i.flags|=16777216,(p&335544128)===p||$p(s,c))if(mb(i.stateNode,s,c))i.flags|=8192;else if(Xy())i.flags|=8192;else throw Ao=jc,um}else i.flags&=-16777217}function fy(i,s){if(CE(s)){if(i.flags|=16777216,!Lb(s))if(Xy())i.flags|=8192;else throw Ao=jc,um}else i.flags&=-16777217}function Ec(i,s){s!==null&&(i.flags|=4),i.flags&16384&&(s=i.tag!==22?D():536870912,i.lanes|=s,Na|=s)}function kl(i,s){if(!At)switch(i.tailMode){case"visible":break;case"collapsed":for(var l=i.tail,c=null;l!==null;)l.alternate!==null&&(c=l),l=l.sibling;c===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null;break;default:for(s=i.tail,l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i.tail=null:l.sibling=null}}function en(i){var s=i.alternate!==null&&i.alternate.child===i.child,l=0,c=0;if(s)for(var p=i.child;p!==null;)l|=p.lanes|p.childLanes,c|=p.subtreeFlags&1206910976,c|=p.flags&1206910976,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)l|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=c,i.childLanes=l,s}function MM(i,s,l){var c=s.pendingProps;switch(Ke(s),s.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(s),null;case 1:return en(s),null;case 3:return l=s.stateNode,c=null,i!==null&&(c=i.memoizedState.cache),s.memoizedState.cache!==c&&(s.flags|=2048),dt(hn),Ot(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(i===null||i.child===null)&&(be(s)?hr(s):i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Ie())),cy(i,s),en(s),null;case 26:if($i){var p=s.type,v=s.memoizedState;return i===null?(hr(s),v!==null?(en(s),fy(s,v)):(en(s),op(s,p,null,c,l))):v?v!==i.memoizedState?(hr(s),en(s),fy(s,v)):(en(s),s.flags&=-16777217):(v=i.memoizedProps,fn?v!==c&&hr(s):sp(i,s,p,c),en(s),op(s,p,v,c,l)),null}case 27:if(dn){if(vt(s),l=Us.current,p=s.type,i!==null&&s.stateNode!=null)fn?i.memoizedProps!==c&&hr(s):sp(i,s,p,c);else{if(!c){if(s.stateNode===null)throw Error(o(166));return en(s),s.subtreeFlags&=-33554433,null}i=Yn.current,be(s)?fe(s,i):(i=Db(p,c,l,i,!0),s.stateNode=i,hr(s))}return en(s),s.subtreeFlags&=-33554433,null}case 5:if(vt(s),p=s.type,i!==null&&s.stateNode!=null)sp(i,s,p,c);else{if(!c){if(s.stateNode===null)throw Error(o(166));return en(s),s.subtreeFlags&=-33554433,null}if(v=Yn.current,be(s))fe(s,v),bE(s.stateNode,p,c,v)&&(s.flags|=64);else{var T=QM(p,c,Us.current,v,s);wc(s),rp(T,s,!1,!1),s.stateNode=T,hb(T,p,c,v)&&hr(s)}}return en(s),s.subtreeFlags&=-33554433,op(s,s.type,i===null?null:i.memoizedProps,s.pendingProps,l),null;case 6:if(i&&s.stateNode!=null)l=i.memoizedProps,fn?l!==c&&hr(s):Pr&&(l!==c?(i=Us.current,l=Yn.current,wc(s),s.stateNode=pb(c,i,l,s)):s.stateNode=i.stateNode);else{if(typeof c!="string"&&s.stateNode===null)throw Error(o(166));if(i=Us.current,l=Yn.current,be(s)){if(!qn)throw Error(o(176));if(i=s.stateNode,l=s.memoizedProps,c=null,p=zn,p!==null)switch(p.tag){case 27:case 5:c=p.memoizedProps}cE(i,l,s,c)||ft(s,!0)}else wc(s),s.stateNode=pb(c,i,l,s)}return en(s),null;case 31:if(l=s.memoizedState,i===null||i.memoizedState!==null){if(c=be(s),l!==null){if(i===null){if(!c)throw Error(o(318));if(!qn)throw Error(o(556));if(i=s.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(o(557));fE(i,s)}else ze(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;en(s),i=!1}else l=Ie(),i!==null&&i.memoizedState!==null&&(i.memoizedState.hydrationErrors=l),i=!0;if(!i)return s.flags&256?(Fe(s),s):(Fe(s),null);if((s.flags&128)!==0)throw Error(o(558))}return en(s),null;case 13:if(c=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(p=be(s),c!==null&&c.dehydrated!==null){if(i===null){if(!p)throw Error(o(318));if(!qn)throw Error(o(344));if(p=s.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(o(317));dE(p,s)}else ze(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;en(s),p=!1}else p=Ie(),i!==null&&i.memoizedState!==null&&(i.memoizedState.hydrationErrors=p),p=!0;if(!p)return s.flags&256?(Fe(s),s):(Fe(s),null)}return Fe(s),(s.flags&128)!==0?(s.lanes=l,s):(l=c!==null,i=i!==null&&i.memoizedState!==null,l&&(c=s.child,p=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(p=c.alternate.memoizedState.cachePool.pool),v=null,c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(v=c.memoizedState.cachePool.pool),v!==p&&(c.flags|=2048)),l!==i&&l&&(s.child.flags|=8192),Ec(s,s.updateQueue),en(s),null);case 4:return Ot(),cy(i,s),i===null&&nw(s.stateNode.containerInfo),s.flags|=67108864,en(s),null;case 10:return dt(s.type),en(s),null;case 19:if(Ue(s),c=s.memoizedState,c===null)return en(s),null;if(p=(s.flags&128)!==0,v=c.rendering,v===null)if(p)kl(c,!1);else{if(bn!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(v=$e(i),v!==null){for(s.flags|=128,kl(c,!1),i=v.updateQueue,s.updateQueue=i,Ec(s,i),s.subtreeFlags=0,i=l,l=s.child;l!==null;)tb(l,i),l=l.sibling;return Ee(s,jn.current&1|2),At&&ie(s,c.treeForkCount),s.child}i=i.sibling}c.tail!==null&&bi()>tu&&(s.flags|=128,p=!0,kl(c,!1),s.lanes=4194304)}else{if(!p)if(i=$e(v),i!==null){if(s.flags|=128,p=!0,i=i.updateQueue,s.updateQueue=i,Ec(s,i),kl(c,!0),c.tail===null&&c.tailMode!=="collapsed"&&c.tailMode!=="visible"&&!v.alternate&&!At)return en(s),null}else 2*bi()-c.renderingStartTime>tu&&l!==536870912&&(s.flags|=128,p=!0,kl(c,!1),s.lanes=4194304);c.isBackwards?(v.sibling=s.child,s.child=v):(i=c.last,i!==null?i.sibling=v:s.child=v,c.last=v)}if(c.tail!==null){i=c.tail;e:{for(l=i;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return c.rendering=i,c.tail=i.sibling,c.renderingStartTime=bi(),i.sibling=null,v=jn.current,v=p?v&1|2:v&1,c.tailMode==="visible"||c.tailMode==="collapsed"||!l||At?Ee(s,v):(l=v,_($n,s),_(jn,l),ci===null&&(ci=s)),At&&ie(s,c.treeForkCount),i}return en(s),null;case 22:case 23:return Fe(s),H(),c=s.memoizedState!==null,i!==null?i.memoizedState!==null!==c&&(s.flags|=8192):c&&(s.flags|=8192),c?(l&536870912)!==0&&(s.flags&128)===0&&(en(s),s.subtreeFlags&6&&(s.flags|=8192)):en(s),l=s.updateQueue,l!==null&&Ec(s,l.retryQueue),l=null,i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048),i!==null&&y(To),null;case 24:return l=null,i!==null&&(l=i.memoizedState.cache),s.memoizedState.cache!==l&&(s.flags|=2048),dt(hn),en(s),null;case 25:return null;case 30:return s.flags|=33554432,en(s),null}throw Error(o(156,s.tag))}function wM(i,s){switch(Ke(s),s.tag){case 1:return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return dt(hn),Ot(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 26:case 27:case 5:return vt(s),null;case 31:if(s.memoizedState!==null){if(Fe(s),s.alternate===null)throw Error(o(340));ze()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 13:if(Fe(s),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(o(340));ze()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Ue(s),i=s.flags,i&65536?(s.flags=i&-65537|128,i=s.memoizedState,i!==null&&(i.rendering=null,i.tail=null),s.flags|=4,s):null;case 4:return Ot(),null;case 10:return dt(s.type),null;case 22:case 23:return Fe(s),H(),i!==null&&y(To),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 24:return dt(hn),null;case 25:return null;default:return null}}function dy(i,s){switch(Ke(s),s.tag){case 3:dt(hn),Ot();break;case 26:case 27:case 5:vt(s);break;case 4:Ot();break;case 31:s.memoizedState!==null&&Fe(s);break;case 13:Fe(s);break;case 19:Ue(s);break;case 10:dt(s.type);break;case 22:case 23:Fe(s),H(),i!==null&&y(To);break;case 24:dt(hn)}}function Fl(i,s){try{var l=s.updateQueue,c=l!==null?l.lastEffect:null;if(c!==null){var p=c.next;l=p;do{if((l.tag&i)===i){c=void 0;var v=l.create,T=l.inst;c=v(),T.destroy=c}l=l.next}while(l!==p)}}catch(F){Ht(s,s.return,F)}}function Is(i,s,l){try{var c=s.updateQueue,p=c!==null?c.lastEffect:null;if(p!==null){var v=p.next;c=v;do{if((c.tag&i)===i){var T=c.inst,F=T.destroy;if(F!==void 0){T.destroy=void 0,p=s;var ee=l,de=F;try{de()}catch(ye){Ht(p,ee,ye)}}}c=c.next}while(c!==v)}}catch(ye){Ht(s,s.return,ye)}}function hy(i){var s=i.updateQueue;if(s!==null){var l=i.stateNode;try{mc(s,l)}catch(c){Ht(i,i.return,c)}}}function py(i,s,l){l.props=_o(i.type,i.memoizedProps),l.state=i.memoizedState;try{l.componentWillUnmount()}catch(c){Ht(i,s,c)}}function Tr(i,s){try{var l=i.ref;if(l!==null){switch(i.tag){case 26:case 27:case 5:var c=Vl(i.stateNode);break;case 30:var p=i.stateNode,v=Y(i.memoizedProps,p);(p.ref===null||p.ref.name!==v)&&(p.ref=bb(v)),c=p.ref;break;case 7:i.stateNode===null&&(i.stateNode=Ww(i)),c=i.stateNode;break;default:c=i.stateNode}typeof l=="function"?i.refCleanup=l(c):l.current=c}}catch(T){Ht(i,s,T)}}function Wn(i,s){var l=i.ref,c=i.refCleanup;if(l!==null)if(typeof c=="function")try{c()}catch(p){Ht(i,s,p)}finally{i.refCleanup=null,i=i.alternate,i!=null&&(i.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(p){Ht(i,s,p)}else l.current=null}function my(){var i=ei;return ei=!1,i}function Ul(i,s){if((i.tag===5||i.tag===27||i.tag===6)&&i.alternate===null&&s!==null)for(var l=0;l<s.length;l++)_b(i.stateNode,s[l])}function gy(i){for(var s=i.return;s!==null&&(lp(s)&&_b(i.stateNode,s.stateNode),!ap(s));)s=s.return}function zl(i){for(var s=i.return;s!==null&&(lp(s)&&qw(i.stateNode,s.stateNode),!ap(s));)s=s.return}function ap(i){return i.tag===5||i.tag===3||(dn?i.tag===27:!1)}function lp(i){return i&&i.tag===7&&i.stateNode!==null}function up(i){var s=i.type,l=i.memoizedProps,c=i.stateNode;try{Mw(c,s,l,i)}catch(p){Ht(i,i.return,p)}}function cp(i,s,l){try{ww(i.stateNode,i.type,l,s,i)}catch(c){Ht(i,i.return,c)}}function vy(i){return i.tag===5||i.tag===3||($i?i.tag===26:!1)||(dn?i.tag===27&&ya(i.type):!1)||i.tag===4}function fp(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||vy(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(dn&&i.tag===27&&ya(i.type)||i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function dp(i,s,l,c){var p=i.tag;if(p===5||p===6)p=i.stateNode,s?Tw(l,p,s):Sw(l,p),Ul(i,c),ei=!0;else if(p!==4&&(dn&&p===27&&(Ul(i,c),c=null,ya(i.type)&&(l=i.stateNode,s=null)),i=i.child,i!==null))for(dp(i,s,l,c),i=i.sibling;i!==null;)dp(i,s,l,c),i=i.sibling}function Tc(i,s,l,c){var p=i.tag;if(p===5||p===6)p=i.stateNode,s?Ew(l,p,s):_w(l,p),Ul(i,c),ei=!0;else if(p!==4&&(dn&&p===27&&(Ul(i,c),c=null,ya(i.type)&&(l=i.stateNode)),i=i.child,i!==null))for(Tc(i,s,l,c),i=i.sibling;i!==null;)Tc(i,s,l,c),i=i.sibling}function hp(i,s){if(i.tag===5||dn&&i.tag===27)Ul(i,s);else if(i.tag!==4&&(i=i.child,i!==null))for(hp(i,s),i=i.sibling;i!==null;)hp(i,s),i=i.sibling}function yy(i,s,l){i=i.containerInfo;try{Mb(i,l)}catch(c){Ht(s,s.return,c)}}function by(i){var s=i.stateNode,l=i.memoizedProps;try{IE(i.type,l,s,i)}catch(c){Ht(i,i.return,c)}}function _y(i){(i.tag===30||(i.subtreeFlags&33554432)!==0)&&(ef=!0)}function Sy(){var i=Lr;return Lr=null,i}function ua(i,s,l,c,p){return _i=0,xy(i.child,s,l,c,p)}function xy(i,s,l,c,p){if(!fn)return!1;for(var v=!1;i!==null;){if(i.tag===5){var T=i.stateNode;if(c!==null){var F=jp(T);c.push(F),zc(F)&&(v=!0)}else v||zc(jp(T))&&(v=!0);ef=!0,yb(T,_i===0?s:s+"_"+_i,l),_i++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&p||xy(i.child,s,l,c,p)&&(v=!0));i=i.sibling}return v}function Ar(i,s){if(fn)for(;i!==null;)i.tag===5?Lw(i.stateNode,i.memoizedProps):(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&s||Ar(i.child,s)),i=i.sibling}function Ac(i){if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if((i.tag!==22||i.memoizedState===null)&&(Ac(i),i.tag===30&&(i.flags&18874368)!==0&&i.stateNode.paired)){var s=i.memoizedProps;if(s.name==null||s.name==="auto")throw Error(o(544));var l=s.name;s=q(s.default,s.share),s!=="none"&&(ua(i,l,s,null,!1)||Ar(i.child,!1))}i=i.sibling}}function pp(i,s){if(i.tag===30){var l=i.stateNode,c=i.memoizedProps,p=Y(c,l),v=q(c.default,l.paired?c.share:c.enter);v!=="none"?ua(i,p,v,null,!1)?(Ac(i),l.paired||s||da(i,c.onEnter)):Ar(i.child,!1):Ac(i)}else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)pp(i,s),i=i.sibling;else Ac(i)}function mp(i){if(Ni!==null&&Ni.size!==0){var s=Ni;if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if(i.tag!==22||i.memoizedState===null){if(i.tag===30&&(i.flags&18874368)!==0){var l=i.memoizedProps,c=l.name;if(c!=null&&c!=="auto"){var p=s.get(c);if(p!==void 0){var v=q(l.default,l.share);if(v!=="none"&&(ua(i,c,v,null,!1)?(v=i.stateNode,p.paired=v,v.paired=p,da(i,l.onShare)):Ar(i.child,!1)),s.delete(c),s.size===0)break}}}mp(i)}i=i.sibling}}}function gp(i){if(i.tag===30){var s=i.memoizedProps,l=Y(s,i.stateNode),c=Ni!==null?Ni.get(l):void 0,p=q(s.default,c!==void 0?s.share:s.exit);p!=="none"&&(ua(i,l,p,null,!1)?c!==void 0?(p=i.stateNode,c.paired=p,p.paired=c,Ni.delete(l),da(i,s.onShare)):da(i,s.onExit):Ar(i.child,!1)),Ni!==null&&mp(i)}else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)gp(i),i=i.sibling;else Ni!==null&&mp(i)}function My(i){for(i=i.child;i!==null;){if(i.tag===30){var s=i.memoizedProps,l=Y(s,i.stateNode);s=q(s.default,s.update),i.flags&=-5,s!=="none"&&ua(i,l,s,i.memoizedState=[],!1)}else(i.subtreeFlags&33554432)!==0&&My(i);i=i.sibling}}function vp(i){if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if(i.tag!==22||i.memoizedState===null){if(i.tag===30&&(i.flags&18874368)!==0){var s=i.stateNode;s.paired!==null&&(s.paired=null,Ar(i.child,!1))}vp(i)}i=i.sibling}}function Rc(i){if(i.tag===30)i.stateNode.paired=null,Ar(i.child,!1),vp(i);else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)Rc(i),i=i.sibling;else vp(i)}function wy(i){for(i=i.child;i!==null;)i.tag===30?Ar(i.child,!1):(i.subtreeFlags&33554432)!==0&&wy(i),i=i.sibling}function yp(i,s,l,c,p,v,T){if(!fn)return!1;for(var F=!1;s!==null;){if(s.tag===5){var ee=s.stateNode;if(v!==null&&_i<v.length){var de=v[_i],ye=jp(ee);(zc(de)||zc(ye))&&(F=!0),(i.flags&4)===0&&zw(de,ye)&&(i.flags|=4),Ow(de,ye)&&(i.flags|=32)}else i.flags|=32;(i.flags&4)!==0&&yb(ee,_i===0?l:l+"_"+_i,p),F&&(i.flags&4)!==0||(Lr===null&&(Lr=[]),Lr.push(ee,_i===0?c:c+"_"+_i,s.memoizedProps)),_i++}else(s.tag!==22||s.memoizedState===null)&&(s.tag===30&&T?i.flags|=s.flags&32:yp(i,s.child,l,c,p,v,T)&&(F=!0));s=s.sibling}return F}function Ey(i,s){for(i=i.child;i!==null;){if(i.tag===30){var l=i.memoizedProps,c=i.stateNode,p=Y(l,c),v=q(l.default,l.update);if(s){c=c.clones;var T=c===null?null:c.map(Uw)}else T=i.memoizedState,i.memoizedState=null;c=i;var F=i.child;_i=0,p=yp(c,F,p,p,v,T,!1),(i.flags&4)!==0&&p&&(s||da(i,l.onUpdate))}else(i.subtreeFlags&33554432)!==0&&Ey(i,s);i=i.sibling}}function EM(i,s,l){for(ZM(i.containerInfo),i=(l&335544064)===l,Bn=s,s=i?9270:1024;Bn!==null;){if(l=Bn,i){var c=l.deletions;if(c!==null)for(var p=0;p<c.length;p++)i&&gp(c[p])}if(l.alternate===null&&(l.flags&2)!==0)i&&_y(l),Cc(i);else{if(l.tag===22){if(c=l.alternate,l.memoizedState!==null){c!==null&&c.memoizedState===null&&i&&gp(c),Cc(i);continue}else if(c!==null&&c.memoizedState!==null){i&&_y(l),Cc(i);continue}}c=l.child,(l.subtreeFlags&s)!==0&&c!==null?(c.return=l,Bn=c):(i&&My(l),Cc(i))}}Ni=null}function Cc(i){for(;Bn!==null;){var s=Bn,l=i,c=s.alternate,p=s.flags;switch(s.tag){case 0:case 11:case 15:break;case 1:if((p&1024)!==0&&c!==null){l=void 0,p=c.memoizedProps,c=c.memoizedState;var v=s.stateNode;try{var T=_o(s.type,p);l=v.getSnapshotBeforeUpdate(T,c),v.__reactInternalSnapshotBeforeUpdate=l}catch(F){Ht(s,s.return,F)}}break;case 3:(p&1024)!==0&&fn&&Gw(s.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&c!==null&&(l=Y(c.memoizedProps,c.stateNode),p=s.memoizedProps,p=q(p.default,p.update),p!=="none"&&ua(c,l,p,c.memoizedState=[],!0));break;default:if((p&1024)!==0)throw Error(o(163))}if(c=s.sibling,c!==null){c.return=s.return,Bn=c;break}Bn=s.return}}function Ty(i,s,l){var c=l.flags;switch(l.tag){case 0:case 11:case 15:Rr(i,l),c&4&&Fl(5,l);break;case 1:if(Rr(i,l),c&4)if(i=l.stateNode,s===null)try{i.componentDidMount()}catch(T){Ht(l,l.return,T)}else{var p=_o(l.type,s.memoizedProps);s=s.memoizedState;try{i.componentDidUpdate(p,s,i.__reactInternalSnapshotBeforeUpdate)}catch(T){Ht(l,l.return,T)}}c&64&&hy(l),c&512&&Tr(l,l.return);break;case 3:if(Rr(i,l),c&64&&(c=l.updateQueue,c!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=Vl(l.child.stateNode);break;case 1:i=l.child.stateNode}try{mc(c,i)}catch(T){Ht(l,l.return,T)}}break;case 27:dn&&s===null&&c&4&&by(l);case 26:case 5:if(Rr(i,l),s===null){if(c&4)up(l);else if(c&64){i=l.type,s=l.memoizedProps,p=l.stateNode;try{mE(p,i,s,l)}catch(T){Ht(l,l.return,T)}}}c&512&&Tr(l,l.return);break;case 12:Rr(i,l);break;case 31:Rr(i,l),c&4&&Cy(i,l);break;case 13:Rr(i,l),c&4&&Py(i,l),c&64&&(c=l.memoizedState,c!==null&&(c=c.dehydrated,c!==null&&(l=kM.bind(null,l),Zw(c,l))));break;case 22:if(c=l.memoizedState!==null||On,!c){var v=s!==null&&s.memoizedState!==null||Xt;s=On,p=Xt,On=c,(Xt=v)&&!p?(c=dn?2:0,(l.subtreeFlags&8772)!==0&&(c|=1),pr(i,l,c)):Rr(i,l),On=s,Xt=p}break;case 30:Rr(i,l),c&512&&Tr(l,l.return);break;case 7:c&512&&Tr(l,l.return);default:Rr(i,l)}}function bp(i,s){if(fn)for(i=i.child;i!==null;)Ay(i,s),i=i.sibling}function Ay(i,s){if(fn)switch(i.tag){case 5:case 26:try{var l=i.stateNode;s?Cw(l):Iw(i.stateNode,i.memoizedProps)}catch(v){Ht(i,i.return,v)}_p(i,s);break;case 6:try{var c=i.stateNode;s?Pw(c):Nw(c,i.memoizedProps),ei=!0}catch(v){Ht(i,i.return,v)}break;case 18:try{var p=i.stateNode;s?ME(p):wE(i.stateNode)}catch(v){Ht(i,i.return,v)}break;case 22:case 23:i.memoizedState===null&&bp(i,s);break;default:bp(i,s)}}function _p(i,s){if(fn&&i.subtreeFlags&67108864)for(i=i.child;i!==null;){var l=i,c=s;if(fn)switch(l.tag){case 4:Ay(l,c);break;case 22:l.memoizedState===null&&_p(l,c);break;default:_p(l,c)}i=i.sibling}}function Ry(i){var s=i.alternate;s!==null&&(i.alternate=null,Ry(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&sw(s)),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function Ti(i,s,l){for(l=l.child;l!==null;)Sp(i,s,l),l=l.sibling}function Sp(i,s,l){if(Pi&&typeof Pi.onCommitFiberUnmount=="function")try{Pi.onCommitFiberUnmount(Xl,l)}catch{}switch(l.tag){case 26:if($i){Xt||Wn(l,s),Ti(i,s,l),l.memoizedState?Ib(l.memoizedState):l.stateNode&&(Xt||Kp(l.stateNode));break}case 27:if(dn){Xt||Wn(l,s),zl(l);var c=Cn,p=Si;ya(l.type)&&(Cn=l.stateNode,Si=!1),Ti(i,s,l),kb(l.stateNode,l.type,l.memoizedProps),Cn=c,Si=p;break}case 5:Xt||Wn(l,s),zl(l);case 6:if(l.tag===6&&zl(l),fn){if(c=Cn,p=Si,Cn=null,Ti(i,s,l),Cn=c,Si=p,Cn!==null)if(Si)try{Rw(Cn,l.stateNode),ei=!0}catch(v){Ht(l,s,v)}else try{Aw(Cn,l.stateNode),ei=!0}catch(v){Ht(l,s,v)}}else Ti(i,s,l);break;case 18:fn&&Cn!==null&&(Si?xE(Cn,l.stateNode):SE(Cn,l.stateNode));break;case 4:fn?(c=Cn,p=Si,Cn=l.stateNode.containerInfo,Si=!0,Ti(i,s,l),Cn=c,Si=p):(Pr&&yy(l.stateNode,l,Sb()),Ti(i,s,l));break;case 0:case 11:case 14:case 15:Is(2,l,s),Xt||Is(4,l,s),Ti(i,s,l);break;case 1:Xt||(Wn(l,s),c=l.stateNode,typeof c.componentWillUnmount=="function"&&py(l,s,c)),Ti(i,s,l);break;case 21:Ti(i,s,l);break;case 22:Xt=(c=Xt)||l.memoizedState!==null,Ti(i,s,l),Xt=c;break;case 30:Wn(l,s),Ti(i,s,l);break;case 7:Xt||Wn(l,s),Ti(i,s,l);break;default:Ti(i,s,l)}}function Cy(i,s){if(qn&&s.memoizedState===null&&(i=s.alternate,i!==null&&(i=i.memoizedState,i!==null))){i=i.dehydrated;try{vE(i)}catch(l){Ht(s,s.return,l)}}}function Py(i,s){if(qn&&s.memoizedState===null&&(i=s.alternate,i!==null&&(i=i.memoizedState,i!==null&&(i=i.dehydrated,i!==null))))try{yE(i)}catch(l){Ht(s,s.return,l)}}function TM(i){switch(i.tag){case 31:case 13:case 19:var s=i.stateNode;return s===null&&(s=i.stateNode=new Xb),s;case 22:return i=i.stateNode,s=i._retryCache,s===null&&(s=i._retryCache=new Xb),s;default:throw Error(o(435,i.tag))}}function Pc(i,s){var l=TM(i);s.forEach(function(c){if(!l.has(c)){l.add(c);var p=FM.bind(null,i,c);c.then(p,p)}})}function Xn(i,s,l){var c=s.deletions;if(c!==null)for(var p=0;p<c.length;p++){var v=c[p],T=i,F=s;if(fn){var ee=F;e:for(;ee!==null;){switch(ee.tag){case 27:if(dn){if(ya(ee.type)){Cn=ee.stateNode,Si=!1;break e}break}case 5:Cn=ee.stateNode,Si=!1;break e;case 3:case 4:Cn=ee.stateNode.containerInfo,Si=!0;break e}ee=ee.return}if(Cn===null)throw Error(o(160));Sp(T,F,v),Cn=null,Si=!1}else Sp(T,F,v);T=v.alternate,T!==null&&(T.return=null),v.return=null}if(s.subtreeFlags&13886)for(s=s.child;s!==null;)Iy(s,i,l),s=s.sibling}function Iy(i,s,l){var c=i.alternate,p=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(p&4&&(c=i.updateQueue,c=c!==null?c.events:null,c!==null))for(var v=0;v<c.length;v++){var T=c[v];T.ref.impl=T.nextImpl}Xn(s,i,l),Kn(i),p&4&&(Is(3,i,i.return),Fl(3,i),Is(5,i,i.return));break;case 1:Xn(s,i,l),Kn(i),p&512&&(Xt||c===null||Wn(c,c.return)),p&64&&On&&(i=i.updateQueue,i!==null&&(s=i.callbacks,s!==null&&(p=i.shared.hiddenCallbacks,i.shared.hiddenCallbacks=p===null?s:p.concat(s))));break;case 26:if($i){v=mr,Xn(s,i,l),Kn(i),p&512&&(Xt||c===null||Wn(c,c.return)),p&4&&(l=c!==null?c.memoizedState:null,p=i.memoizedState,c===null?p===null?i.stateNode===null?i.stateNode=On?Nb(i.type,i.memoizedProps,s.containerInfo,i):AE(v,i.type,i.memoizedProps,i):On||Qp(v,i.type,i.stateNode):i.stateNode=Pb(v,p,i.memoizedProps):l!==p?(l===null?(s=c.stateNode,s===null||Xt||Kp(s)):Ib(l),p===null?On||Qp(v,i.type,i.stateNode):Pb(v,p,i.memoizedProps)):p===null&&i.stateNode!==null&&cp(i,i.memoizedProps,c.memoizedProps));break}case 27:if(dn){Xn(s,i,l),Kn(i),p&512&&(Xt||c===null||Wn(c,c.return)),c!==null&&p&4&&cp(i,i.memoizedProps,c.memoizedProps);break}case 5:if(v=Dr,Dr=!1,Xn(s,i,l),Dr=v,Kn(i),p&512&&(Xt||c===null||Wn(c,c.return)),fn){if(i.flags&32){s=i.stateNode;try{vb(s),ei=!0}catch(ye){Ht(i,i.return,ye)}}p&4&&i.stateNode!=null&&(s=i.memoizedProps,cp(i,s,c!==null?c.memoizedProps:s)),p&1024&&(mm=!0)}else Pr&&i.alternate!==null&&(i.alternate.stateNode=i.stateNode);break;case 6:if(Xn(s,i,l),Kn(i),p&4&&fn){if(i.stateNode===null)throw Error(o(162));s=i.memoizedProps,p=c!==null?c.memoizedProps:s,l=i.stateNode;try{xw(l,p,s),ei=!0}catch(ye){Ht(i,i.return,ye)}}break;case 3:if(ei=!1,$i?(RE(),v=mr,mr=Oc(s.containerInfo),Xn(s,i,l),mr=v):Xn(s,i,l),Kn(i),p&4){if(fn&&qn&&c!==null&&c.memoizedState.isDehydrated)try{gE(s.containerInfo)}catch(ye){Ht(i,i.return,ye)}if(Pr){p=s.containerInfo,s=s.pendingChildren;try{Mb(p,s),ei=!0}catch(ye){Ht(i,i.return,ye)}}}mm&&(mm=!1,Ny(i)),ei=!1;break;case 4:c=Dr,Dr=On,v=my(),$i?(T=mr,mr=Oc(i.stateNode.containerInfo),Xn(s,i,l),Kn(i),mr=T):(Xn(s,i,l),Kn(i)),ei&&Ql&&(tf=!0),ei=v,Dr=c,p&4&&Pr&&yy(i.stateNode,i,i.stateNode.pendingChildren);break;case 12:Xn(s,i,l),Kn(i);break;case 31:Xn(s,i,l),Kn(i),p&4&&(s=i.updateQueue,s!==null&&(i.updateQueue=null,Pc(i,s)));break;case 13:Xn(s,i,l),Kn(i),i.child.flags&8192&&i.memoizedState!==null!=(c!==null&&c.memoizedState!==null)&&(lf=bi()),p&4&&(s=i.updateQueue,s!==null&&(i.updateQueue=null,Pc(i,s)));break;case 22:v=i.memoizedState!==null,T=c!==null&&c.memoizedState!==null;var F=On,ee=Xt,de=Dr;On=F||v,Dr=de||v,Xt=ee||T,Xn(s,i,l),Xt=ee,Dr=de,On=F,Kn(i),p&8192&&(s=i.stateNode,s._visibility=v?s._visibility&-2:s._visibility|1,!v||c===null||T||On||Xt||(s=dn?2:0,l=T||Xt,c=On,T=Xt,On=v||On,Xt=l,Ns(i,s),On=c,Xt=T),fn&&(v||!Dr)&&bp(i,v)),p&4&&(s=i.updateQueue,s!==null&&(p=s.retryQueue,p!==null&&(s.retryQueue=null,Pc(i,p))));break;case 19:Xn(s,i,l),Kn(i),p&4&&(s=i.updateQueue,s!==null&&(i.updateQueue=null,Pc(i,s)));break;case 30:p&512&&(Xt||c===null||Wn(c,c.return)),p=my(),v=Ql,T=(l&335544064)===l,F=i.memoizedProps,Ql=T&&q(F.default,F.update)!=="none",Xn(s,i,l),Kn(i),T&&c!==null&&ei&&(i.flags|=4),Ql=v,ei=p;break;case 21:break;case 7:p&512&&(Xt||c===null||Wn(c,c.return)),c&&c.stateNode!==null&&Xw(i,c.stateNode);default:Xn(s,i,l),Kn(i)}}function Kn(i){var s=i.flags;if(s&2){try{for(var l,c=i.return;c!==null;){if(vy(c)){l=c;break}c=c.return}c=null;for(var p=i.return;p!==null;){if(lp(p)){var v=p.stateNode;c===null?c=[v]:c.push(v)}if(ap(p))break;p=p.return}var T=c;if(fn){if(l==null)throw Error(o(160));switch(l.tag){case 27:if(dn){var F=l.stateNode,ee=fp(i);Tc(i,ee,F,T);break}case 5:var de=l.stateNode;l.flags&32&&(vb(de),l.flags&=-33);var ye=fp(i);Tc(i,ye,de,T);break;case 3:case 4:var Le=l.stateNode.containerInfo,He=fp(i);dp(i,He,Le,T);break;default:throw Error(o(161))}}else hp(i,T)}catch(Ct){Ht(i,i.return,Ct)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function Ny(i){if(i.subtreeFlags&1024)for(i=i.child;i!==null;){var s=i;Ny(s),s.tag===5&&s.flags&1024&&fw(s.stateNode),i=i.sibling}}function ca(i,s){if(s.subtreeFlags&9270)for(s=s.child;s!==null;)Ly(s,i),s=s.sibling;else Ey(s,!1)}function Ly(i,s){var l=i.alternate;if(l===null)pp(i,!1);else switch(i.tag){case 3:if(gm=kr=!1,Sy(),ca(s,i),!kr&&!tf){if(i=Lr,i!==null)for(var c=0;c<i.length;c+=3)Dw(i[c],i[c+1],i[c+2]);kw(s.containerInfo),gm=!0}Lr=null;break;case 5:ca(s,i);break;case 4:c=kr,kr=!1,ca(s,i),kr&&(tf=!0),kr=c;break;case 22:i.memoizedState===null&&(l.memoizedState!==null?pp(i,!1):ca(s,i));break;case 30:c=kr;var p=Sy();kr=!1,ca(s,i),kr&&(i.flags|=4);var v=i.memoizedProps,T=i.stateNode;s=Y(v,T),T=Y(l.memoizedProps,T);var F=q(v.default,v.update);F==="none"?l=!1:(v=l.memoizedState,l.memoizedState=null,l=i.child,_i=0,l=yp(i,l,s,T,F,v,!0),_i!==(v===null?0:v.length)&&(i.flags|=32)),(i.flags&4)!==0&&l?(da(i,i.memoizedProps.onUpdate),Lr=p):p!==null&&(p.push.apply(p,Lr),Lr=p),kr=(i.flags&32)!==0?!0:c;break;default:ca(s,i)}}function Rr(i,s){if(s.subtreeFlags&8772)for(s=s.child;s!==null;)Ty(i,s.alternate,s),s=s.sibling}function Ns(i,s){for(i=i.child;i!==null;){var l=i,c=s;switch(l.tag){case 0:case 11:case 14:case 15:Is(4,l,l.return),Ns(l,c);break;case 1:Wn(l,l.return);var p=l.stateNode;typeof p.componentWillUnmount=="function"&&py(l,l.return,p),Ns(l,c);break;case 27:dn&&(c&2)!==0&&kb(l.stateNode,l.type,l.memoizedProps);case 5:Wn(l,l.return),l.tag!==5&&l.tag!==27||zl(l),Ns(l,c);break;case 6:zl(l);break;case 26:Wn(l,l.return),$i&&(p=l.stateNode,l.memoizedState!==null||p===null||Xt||Kp(p)),Ns(l,c);break;case 22:l.memoizedState===null&&Ns(l,c);break;case 30:Wn(l,l.return),Ns(l,c);break;case 7:Wn(l,l.return);default:Ns(l,c)}i=i.sibling}}function pr(i,s,l){for(l=(s.subtreeFlags&8772)!==0?l:l&-2,s=s.child;s!==null;){var c=s.alternate,p=i,v=s,T=v.flags,F=(l&1)!==0;switch(v.tag){case 0:case 11:case 15:pr(p,v,l),Fl(4,v);break;case 1:if(pr(p,v,l),c=v,p=c.stateNode,typeof p.componentDidMount=="function")try{p.componentDidMount()}catch(ye){Ht(c,c.return,ye)}if(c=v,p=c.updateQueue,p!==null){var ee=c.stateNode;try{var de=p.shared.hiddenCallbacks;if(de!==null)for(p.shared.hiddenCallbacks=null,p=0;p<de.length;p++)pc(de[p],ee)}catch(ye){Ht(c,c.return,ye)}}F&&T&64&&hy(v),Tr(v,v.return);break;case 27:dn&&(l&2)!==0&&by(v);case 5:v.tag!==5&&v.tag!==27||gy(v),pr(p,v,l),F&&c===null&&T&4&&up(v),Tr(v,v.return);break;case 6:gy(v);break;case 26:$i&&(ee=v.stateNode,v.memoizedState!==null||ee===null||On||Qp(Oc(ee.ownerDocument),v.type,ee)),pr(p,v,l),F&&c===null&&T&4&&up(v),Tr(v,v.return);break;case 12:pr(p,v,l);break;case 31:pr(p,v,l),F&&T&4&&Cy(p,v);break;case 13:pr(p,v,l),F&&T&4&&Py(p,v);break;case 22:v.memoizedState===null&&pr(p,v,l),Tr(v,v.return);break;case 30:pr(p,v,l),Tr(v,v.return);break;case 7:Tr(v,v.return);default:pr(p,v,l)}s=s.sibling}}function xp(i,s){var l=null;i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),i=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(i=s.memoizedState.cachePool.pool),i!==l&&(i!=null&&i.refCount++,l!=null&&it(l))}function Mp(i,s){i=null,s.alternate!==null&&(i=s.alternate.memoizedState.cache),s=s.memoizedState.cache,s!==i&&(s.refCount++,i!=null&&it(i))}function Yi(i,s,l,c){var p=(l&335544064)===l;if(s.subtreeFlags&(p?10262:10256))for(s=s.child;s!==null;)Dy(i,s,l,c),s=s.sibling;else p&&wy(s)}function Dy(i,s,l,c){var p=(l&335544064)===l;p&&s.alternate===null&&s.return!==null&&s.return.alternate!==null&&Rc(s);var v=s.flags;switch(s.tag){case 0:case 11:case 15:Yi(i,s,l,c),v&2048&&Fl(9,s);break;case 1:Yi(i,s,l,c);break;case 3:Yi(i,s,l,c),p&&fn&&gm&&Fw(i.containerInfo),v&2048&&(i=null,s.alternate!==null&&(i=s.alternate.memoizedState.cache),s=s.memoizedState.cache,s!==i&&(s.refCount++,i!=null&&it(i)));break;case 12:if(v&2048){Yi(i,s,l,c),i=s.stateNode;try{var T=s.memoizedProps,F=T.id,ee=T.onPostCommit;typeof ee=="function"&&ee(F,s.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(de){Ht(s,s.return,de)}}else Yi(i,s,l,c);break;case 31:Yi(i,s,l,c);break;case 13:Yi(i,s,l,c);break;case 23:break;case 22:T=s.stateNode,F=s.alternate,s.memoizedState!==null?(p&&F!==null&&F.memoizedState===null&&Rc(F),T._visibility&2?Yi(i,s,l,c):Ol(i,s)):(p&&F!==null&&F.memoizedState!==null&&Rc(s),T._visibility&2?Yi(i,s,l,c):(T._visibility|=2,fa(i,s,l,c,(s.subtreeFlags&10256)!==0||!1))),v&2048&&xp(F,s);break;case 24:Yi(i,s,l,c),v&2048&&Mp(s.alternate,s);break;case 30:p&&(p=s.alternate,p!==null&&(Ar(p.child,!0),Ar(s.child,!0))),Yi(i,s,l,c);break;default:Yi(i,s,l,c)}}function fa(i,s,l,c,p){for(p=p&&((s.subtreeFlags&10256)!==0||!1),s=s.child;s!==null;){var v=i,T=s,F=l,ee=c,de=T.flags;switch(T.tag){case 0:case 11:case 15:fa(v,T,F,ee,p),Fl(8,T);break;case 23:break;case 22:var ye=T.stateNode;T.memoizedState!==null?ye._visibility&2?fa(v,T,F,ee,p):Ol(v,T):(ye._visibility|=2,fa(v,T,F,ee,p)),p&&de&2048&&xp(T.alternate,T);break;case 24:fa(v,T,F,ee,p),p&&de&2048&&Mp(T.alternate,T);break;default:fa(v,T,F,ee,p)}s=s.sibling}}function Ol(i,s){if(s.subtreeFlags&10256)for(s=s.child;s!==null;){var l=i,c=s,p=c.flags;switch(c.tag){case 22:Ol(l,c),p&2048&&xp(c.alternate,c);break;case 24:Ol(l,c),p&2048&&Mp(c.alternate,c);break;default:Ol(l,c)}s=s.sibling}}function Ls(i,s,l){if(i.subtreeFlags&Po)for(i=i.child;i!==null;)ky(i,s,l),i=i.sibling}function ky(i,s,l){switch(i.tag){case 26:if(Ls(i,s,l),i.flags&Po)if(i.memoizedState!==null)PE(l,mr,i.memoizedState,i.memoizedProps);else{var c=i.stateNode,p=i.type;i=i.memoizedProps,((s&335544128)===s||$p(p,i))&&gb(l,c,p,i)}break;case 5:Ls(i,s,l),i.flags&Po&&(c=i.stateNode,p=i.type,i=i.memoizedProps,((s&335544128)===s||$p(p,i))&&gb(l,c,p,i));break;case 3:case 4:$i?(c=mr,mr=Oc(i.stateNode.containerInfo),Ls(i,s,l),mr=c):Ls(i,s,l);break;case 22:i.memoizedState===null&&(c=i.alternate,c!==null&&c.memoizedState!==null?(c=Po,Po=16777216,Ls(i,s,l),Po=c):Ls(i,s,l));break;case 30:(i.flags&Po)!==0&&(c=i.memoizedProps.name,c!=null&&c!=="auto"&&(p=i.stateNode,p.paired=null,Ni===null&&(Ni=new Map),Ni.set(c,p))),Ls(i,s,l);break;default:Ls(i,s,l)}}function Fy(i){var s=i.alternate;if(s!==null&&(i=s.child,i!==null)){s.child=null;do s=i.sibling,i.sibling=null,i=s;while(i!==null)}}function Bl(i){var s=i.deletions;if((i.flags&16)!==0){if(s!==null)for(var l=0;l<s.length;l++){var c=s[l];Bn=c,zy(c,i)}Fy(i)}if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Uy(i),i=i.sibling}function Uy(i){switch(i.tag){case 0:case 11:case 15:Bl(i),i.flags&2048&&Is(9,i,i.return);break;case 3:Bl(i);break;case 12:Bl(i);break;case 22:var s=i.stateNode;i.memoizedState!==null&&s._visibility&2&&(i.return===null||i.return.tag!==13)?(s._visibility&=-3,Ic(i)):Bl(i);break;default:Bl(i)}}function Ic(i){var s=i.deletions;if((i.flags&16)!==0){if(s!==null)for(var l=0;l<s.length;l++){var c=s[l];Bn=c,zy(c,i)}Fy(i)}for(i=i.child;i!==null;){switch(s=i,s.tag){case 0:case 11:case 15:Is(8,s,s.return),Ic(s);break;case 22:l=s.stateNode,l._visibility&2&&(l._visibility&=-3,Ic(s));break;default:Ic(s)}i=i.sibling}}function zy(i,s){for(;Bn!==null;){var l=Bn;switch(l.tag){case 0:case 11:case 15:Is(8,l,s);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var c=l.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:it(l.memoizedState.cache)}if(c=l.child,c!==null)c.return=l,Bn=c;else e:for(l=i;Bn!==null;){c=Bn;var p=c.sibling,v=c.return;if(Ry(c),c===l){Bn=null;break e}if(p!==null){p.return=v,Bn=p;break e}Bn=v}}}function wp(i){var s=tw(i);if(s!=null){if(typeof s.memoizedProps["data-testname"]!="string")throw Error(o(364));return s}if(i=pw(i),i===null)throw Error(o(362));return i.stateNode.current}function Ep(i,s){var l=i.tag;switch(s.$$typeof){case nf:if(i.type===s.value)return!0;break;case rf:e:{for(s=s.value,i=[i,0],l=0;l<i.length;){var c=i[l++],p=c.tag,v=i[l++],T=s[v];if(p!==5&&p!==26&&p!==27||!Wl(c)){for(;T!=null&&Ep(c,T);)v++,T=s[v];if(v===s.length){s=!0;break e}else for(c=c.child;c!==null;)i.push(c,v),c=c.sibling}}s=!1}return s;case sf:if((l===5||l===26||l===27)&&vw(i.stateNode,s.value))return!0;break;case af:if((l===5||l===6||l===26||l===27)&&(i=gw(i),i!==null&&0<=i.indexOf(s.value)))return!0;break;case of:if((l===5||l===26||l===27)&&(i=i.memoizedProps["data-testname"],typeof i=="string"&&i.toLowerCase()===s.value.toLowerCase()))return!0;break;default:throw Error(o(365))}return!1}function Tp(i){switch(i.$$typeof){case nf:return"<"+(g(i.value)||"Unknown")+">";case rf:return":has("+(Tp(i)||"")+")";case sf:return'[role="'+i.value+'"]';case af:return'"'+i.value+'"';case of:return'[data-testname="'+i.value+'"]';default:throw Error(o(365))}}function Oy(i,s){var l=[];i=[i,0];for(var c=0;c<i.length;){var p=i[c++],v=p.tag,T=i[c++],F=s[T];if(v!==5&&v!==26&&v!==27||!Wl(p)){for(;F!=null&&Ep(p,F);)T++,F=s[T];if(T===s.length)l.push(p);else for(p=p.child;p!==null;)i.push(p,T),p=p.sibling}}return l}function Ap(i,s){if(!Gl)throw Error(o(363));i=wp(i),i=Oy(i,s),s=[],i=Array.from(i);for(var l=0;l<i.length;){var c=i[l++],p=c.tag;if(p===5||p===26||p===27)Wl(c)||s.push(c.stateNode);else for(c=c.child;c!==null;)i.push(c),c=c.sibling}return s}function Ai(){return(Nt&2)!==0&&Ft!==0?Ft&-Ft:st.T!==null?le():iw()}function By(){if(Di===0)if((Ft&536870912)===0||At){var i=Hc;Hc<<=1,(Hc&3932160)===0&&(Hc=262144),Di=i}else Di=536870912;return i=$n.current,i!==null&&(i.flags|=32),Di}function da(i,s){if(s!=null){var l=i.stateNode,c=l.ref;c===null&&(c=l.ref=bb(Y(i.memoizedProps,l))),Da===null&&(Da=[]),Da.push(s.bind(null,c))}}function yi(i,s,l){(i===Qt&&($t===2||$t===9)||i.cancelPendingCommit!==null)&&(ha(i,0),Ds(i,Ft,Di,!1)),M(i,l),((Nt&2)===0||i!==Qt)&&(i===Qt&&((Nt&2)===0&&(Io|=l),bn===4&&Ds(i,Ft,Di,!1)),pe(i))}function Hy(i,s,l){if((Nt&6)!==0)throw Error(o(327));var c=!l&&(s&127)===0&&(s&i.expiredLanes)===0||E(i,s),p=c?CM(i,s):Cp(i,s,!0),v=c;do{if(p===0){Ia&&!c&&Ds(i,s,0,!1);break}else{if(l=i.current.alternate,v&&!AM(l)){p=Cp(i,s,!1),v=!1;continue}if(p===2){if(v=s,i.errorRecoveryDisabledLanes&v)var T=0;else T=i.pendingLanes&-536870913,T=T!==0?T:T&536870912?536870912:0;if(T!==0){s=T;e:{var F=i;p=eu;var ee=qn&&F.current.memoizedState.isDehydrated;if(ee&&(ha(F,T).flags|=256),T=Cp(F,T,!1),T!==2&&T!==6){if(vm&&!ee){F.errorRecoveryDisabledLanes|=v,Io|=v,p=4;break e}v=xi,xi=p,v!==null&&(xi===null?xi=v:xi.push.apply(xi,v))}p=T}if(v=!1,p!==2)continue}}if(p===1){ha(i,0),Ds(i,s,0,!0);break}e:{switch(c=i,v=p,v){case 0:case 1:throw Error(o(345));case 4:if((s&4194048)!==s&&(s&62914560)!==s)break;case 6:Ds(c,s,Di,!Hs);break e;case 2:xi=null;break;case 3:case 5:break;default:throw Error(o(329))}if((s&62914560)===s&&(p=lf+300-bi(),10<p)){if(Ds(c,s,Di,!Hs),S(c,0,!0)!==0)break e;Fr=s,c.timeoutHandle=KM(Vy.bind(null,c,l,xi,uf,bm,s,Di,Io,Na,Hs,v,"Throttled",-0,0),p);break e}Vy(c,l,xi,uf,bm,s,Di,Io,Na,Hs,v,null,-0,0)}}break}while(!0);pe(i)}function Vy(i,s,l,c,p,v,T,F,ee,de,ye,Le,He,Ct){i.timeoutHandle=xo;var zt=s.subtreeFlags,Ws=(v&335544064)===v;if(Le=null,(Ws||zt&8192||(zt&16785408)===16785408)&&(Le=lw(),Ni=null,ky(s,v,Le),Ws&&uw(Le,i.containerInfo),zt=(v&62914560)===v?lf-bi():(v&4194048)===v?qb-bi():0,zt=cw(Le,zt),zt!==null)){Fr=v,i.cancelPendingCommit=zt(Jy.bind(null,i,s,v,l,c,p,T,F,ee,de,ye,Le,null,He,Ct)),Ds(i,v,T,!de);return}Jy(i,s,v,l,c,p,T,F,ee,de,ye,Le)}function AM(i){for(var s=i;;){var l=s.tag;if((l===0||l===11||l===15)&&s.flags&16384&&(l=s.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var c=0;c<l.length;c++){var p=l[c],v=p.getSnapshot;p=p.value;try{if(!Ii(v(),p))return!1}catch{return!1}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Ds(i,s,l,c){s=I(i,s),s&=~ym,s&=~Io,i.suspendedLanes|=s,i.pingedLanes&=~s,c&&(i.warmLanes|=s),c=i.expirationTimes;for(var p=s;0<p;){var v=31-Ci(p),T=1<<v;c[v]=-1,p&=~T}l!==0&&G(i,l,s)}function Gy(){return(Nt&6)===0?(ue(0,!1),!1):!0}function Rp(){if(Lt!==null){if($t===0)var i=Lt.return;else i=Lt,rs=Mo=null,qe(i),Aa=null,Zl=0,i=Lt;for(;i!==null;)dy(i.alternate,i),i=i.return;Lt=null}}function ha(i,s){var l=i.timeoutHandle;return l!==xo&&(i.timeoutHandle=xo,ew(l)),l=i.cancelPendingCommit,l!==null&&(i.cancelPendingCommit=null,l()),Fr=0,Rp(),Qt=i,Lt=l=es(i.current,null),Ft=s,$t=0,Li=null,Hs=!1,Ia=E(i,s),vm=!1,Na=Di=ym=Io=Vs=bn=0,xi=eu=null,bm=!1,os=I(i,s),mo(),l}function Wy(i,s){St=null,st.H=Kc,s===Ta||s===$c?(s=Bt(),$t=3):s===um?(s=Bt(),$t=4):$t=s===hm?8:s!==null&&typeof s=="object"&&typeof s.then=="function"?6:1,Li=s,Lt===null&&(bn=1,bc(i,Ye(s,i.current)))}function Xy(){var i=$n.current;return i===null?!0:(Ft&4194048)===Ft?ci===null:(Ft&62914560)===Ft||(Ft&536870912)!==0?i===ci:!1}function qy(){var i=st.H;return st.H=Kc,i===null?Kc:i}function Yy(){var i=st.A;return st.A=YE,i}function Nc(){bn=4,Hs||(Ft&4194048)!==Ft&&$n.current!==null||(Ia=!0),(Vs&134217727)===0&&(Io&134217727)===0||Qt===null||Ds(Qt,Ft,Di,!1)}function Cp(i,s,l){var c=Nt;Nt|=2;var p=qy(),v=Yy();(Qt!==i||Ft!==s)&&(uf=null,ha(i,s)),s=!1;var T=bn;e:do try{if($t!==0&&Lt!==null){var F=Lt,ee=Li;switch($t){case 8:Rp(),T=6;break e;case 3:case 2:case 9:case 6:$n.current===null&&(s=!0);var de=$t;if($t=0,Li=null,pa(i,F,ee,de),l&&Ia){T=0;break e}break;default:de=$t,$t=0,Li=null,pa(i,F,ee,de)}}RM(),T=bn;break}catch(ye){Wy(i,ye)}while(!0);return s&&i.shellSuspendCounter++,rs=Mo=null,Nt=c,st.H=p,st.A=v,Lt===null&&(Qt=null,Ft=0,mo()),T}function RM(){for(;Lt!==null;)$y(Lt)}function CM(i,s){var l=Nt;Nt|=2;var c=qy(),p=Yy();Qt!==i||Ft!==s?(uf=null,tu=bi()+500,ha(i,s)):Ia=E(i,s);e:do try{if($t!==0&&Lt!==null){s=Lt;var v=Li;t:switch($t){case 1:$t=0,Li=null,pa(i,s,v,1);break;case 2:case 9:if(tt(v)){$t=0,Li=null,jy(s);break}s=function(){$t!==2&&$t!==9||Qt!==i||($t=7),pe(i)},v.then(s,s);break e;case 3:$t=7;break e;case 4:$t=5;break e;case 7:tt(v)?($t=0,Li=null,jy(s)):($t=0,Li=null,pa(i,s,v,7));break;case 5:var T=null;switch(Lt.tag){case 26:T=Lt.memoizedState;case 5:case 27:var F=Lt,ee=F.type,de=F.pendingProps;if(T?Lb(T):mb(F.stateNode,ee,de)){$t=0,Li=null;var ye=F.sibling;if(ye!==null)Lt=ye;else{var Le=F.return;Le!==null?(Lt=Le,Lc(Le)):Lt=null}break t}}$t=0,Li=null,pa(i,s,v,5);break;case 6:$t=0,Li=null,pa(i,s,v,6);break;case 8:Rp(),bn=6;break e;default:throw Error(o(462))}}PM();break}catch(He){Wy(i,He)}while(!0);return rs=Mo=null,st.H=c,st.A=p,Nt=l,Lt!==null?0:(Qt=null,Ft=0,mo(),bn)}function PM(){for(;Lt!==null&&!DE();)$y(Lt)}function $y(i){var s=ay(i.alternate,i,os);i.memoizedProps=i.pendingProps,s===null?Lc(i):Lt=s}function jy(i){var s=i,l=s.alternate;switch(s.tag){case 15:case 0:s=ey(l,s,s.pendingProps,s.type,void 0,Ft);break;case 11:s=ey(l,s,s.pendingProps,s.type.render,s.ref,Ft);break;case 5:qe(s);var c=s;qn&&c===zn&&(At?(Me(c),c.tag===5&&c.stateNode!=null&&(an=c.stateNode)):(Me(c),At=!0));default:dy(l,s),s=Lt=tb(s,os),s=ay(l,s,os)}i.memoizedProps=i.pendingProps,s===null?Lc(i):Lt=s}function pa(i,s,l,c){rs=Mo=null,qe(s),Aa=null,Zl=0;var p=s.return;try{if(bM(i,p,s,l,Ft)){bn=1,bc(i,Ye(l,i.current)),Lt=null;return}}catch(v){if(p!==null)throw Lt=p,v;bn=1,bc(i,Ye(l,i.current)),Lt=null;return}s.flags&32768?(At||c===1?i=!0:Ia||(Ft&536870912)!==0?i=!1:(Hs=i=!0,(c===2||c===9||c===3||c===6)&&(c=$n.current,c!==null&&c.tag===13&&(c.flags|=16384))),Zy(s,i)):Lc(s)}function Lc(i){var s=i;do{if((s.flags&32768)!==0){Zy(s,Hs);return}i=s.return;var l=MM(s.alternate,s,os);if(l!==null){Lt=l;return}if(s=s.sibling,s!==null){Lt=s;return}Lt=s=i}while(s!==null);bn===0&&(bn=5)}function Zy(i,s){do{var l=wM(i.alternate,i);if(l!==null){l.flags&=32767,Lt=l;return}if(l=i.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!s&&(i=i.sibling,i!==null)){Lt=i;return}Lt=i=l}while(i!==null);bn=6,Lt=null}function Jy(i,s,l,c,p,v,T,F,ee,de,ye,Le){i.cancelPendingCommit=null;do Hl();while(pn!==0);if((Nt&6)!==0)throw Error(o(327));if(s!==null){if(s===i.current)throw Error(o(177));i===Qt&&(Lt=Qt=null,Ft=0),No=s,gr=i,Fr=l,Sm=p,Yb=c,IM(i,s,l,T,F,ee,Le)}}function IM(i,s,l,c,p,v,T){var F=s.lanes|s.childLanes;if(_m=F,F|=cm,P(i,l,F,c,p,v),Da=null,(l&335544064)===l?(ka=A(i),c=10262):(ka=null,c=10256),(s.subtreeFlags&c)!==0||(s.flags&c)!==0?(i.callbackNode=null,i.callbackPriority=0,UM(nm,function(){return Lp(),null})):(i.callbackNode=null,i.callbackPriority=0),ef=!1,c=(s.flags&13878)!==0,(s.subtreeFlags&13878)!==0||c){c=st.T,st.T=null,p=ns(),Un(2),v=Nt,Nt|=4;try{EM(i,s,l)}finally{Nt=v,Un(p),st.T=c}}pn=1,ef?La=Bw(T,i.containerInfo,ka,Pp,Ip,LM,Np,Lp,NM,null,null):(Pp(),Ip(),Np())}function NM(i){if(pn!==0){var s=gr.onRecoverableError;s(i,{componentStack:null})}}function LM(){pn===3&&(pn=0,Ly(No,gr),pn=4)}function Pp(){if(pn===1){pn=0;var i=gr,s=No,l=Fr,c=(s.flags&13878)!==0;if((s.subtreeFlags&13878)!==0||c){c=st.T,st.T=null;var p=ns();Un(2);var v=Nt;Nt|=4;try{Ql=tf=!1,Iy(s,i,l),JM(i.containerInfo)}finally{Nt=v,Un(p),st.T=c}}i.current=s,pn=2}}function Ip(){if(pn===2){pn=0;var i=gr,s=No,l=(s.flags&8772)!==0;if((s.subtreeFlags&8772)!==0||l){l=st.T,st.T=null;var c=ns();Un(2);var p=Nt;Nt|=4;try{Ty(i,s.alternate,s)}finally{Nt=p,Un(c),st.T=l}}pn=3}}function Np(){if(pn===4||pn===3){pn=0;var i=La;La=null,kE();var s=gr,l=No,c=Fr,p=Yb,v=(c&335544064)===c?10262:10256;if((l.subtreeFlags&v)!==0||(l.flags&v)!==0?pn=5:(pn=0,No=gr=null,Qy(s,s.pendingLanes)),v=s.pendingLanes,v===0&&(Gs=null),J(c),l=l.stateNode,Pi&&typeof Pi.onCommitFiberRoot=="function")try{Pi.onCommitFiberRoot(Xl,l,void 0,(l.current.flags&128)===128)}catch{}if(p!==null){l=st.T,v=ns(),Un(2),st.T=null;try{for(var T=s.onRecoverableError,F=0;F<p.length;F++){var ee=p[F];T(ee.value,{componentStack:ee.stack})}}finally{st.T=l,Un(v)}}if(p=Da,T=ka,ka=null,p!==null&&(Da=null,T===null&&(T=[]),i!==null))for(ee=0;ee<p.length;ee++)l=(0,p[ee])(T),l!==void 0&&Vw(i,l);(Fr&3)!==0&&Hl(),pe(s),v=s.pendingLanes,(c&261930)!==0&&(v&42)!==0?s===cf?nu++:(nu=0,cf=s):(nu=0,cf=null),qn&&_E(),ue(0,!1)}}function Qy(i,s){(i.pooledCacheLanes&=s)===0&&(s=i.pooledCache,s!=null&&(i.pooledCache=null,it(s)))}function Hl(){return La!==null&&(Hw(La),La=null),Pp(),Ip(),Np(),Lp()}function Lp(){if(pn!==5)return!1;var i=gr,s=_m;_m=0;var l=J(Fr),c=32>l?32:l;l=st.T;var p=ns();try{Un(c),st.T=null,c=Sm,Sm=null;var v=gr,T=Fr;if(pn=0,No=gr=null,Fr=0,(Nt&6)!==0)throw Error(o(331));var F=Nt;if(Nt|=4,Uy(v.current),Dy(v,v.current,T,c),Nt=F,ue(0,!1),Pi&&typeof Pi.onPostCommitFiberRoot=="function")try{Pi.onPostCommitFiberRoot(Xl,v)}catch{}return!0}finally{Un(p),st.T=l,Qy(i,s)}}function Ky(i,s,l){s=Ye(l,s),s=Zh(i.stateNode,s,2),i=vi(i,s,2),i!==null&&(M(i,2),pe(i))}function Ht(i,s,l){if(i.tag===3)Ky(i,i,l);else for(;s!==null;){if(s.tag===3){Ky(s,i,l);break}else if(s.tag===1){var c=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Gs===null||!Gs.has(c))){i=Ye(l,i),l=qv(2),c=vi(s,l,2),c!==null&&(Yv(l,c,s,i),M(c,2),pe(c));break}}s=s.return}}function Dp(i,s,l){var c=i.pingCache;if(c===null){c=i.pingCache=new $E;var p=new Set;c.set(s,p)}else p=c.get(s),p===void 0&&(p=new Set,c.set(s,p));p.has(l)||(vm=!0,p.add(l),i=DM.bind(null,i,s,l),s.then(i,i))}function DM(i,s,l){var c=i.pingCache;c!==null&&c.delete(s),i.pingedLanes|=i.suspendedLanes&l,i.warmLanes&=~l,Qt===i&&(Ft&l)===l&&((bn===4||bn===3&&(Ft&62914560)===Ft&&300>bi()-lf)&&(Nt&2)===0?ha(i,0):ym|=l,Na===Ft&&(Na=0)),pe(i)}function eb(i,s){s===0&&(s=D()),i=fr(i,s),i!==null&&(M(i,s),pe(i))}function kM(i){var s=i.memoizedState,l=0;s!==null&&(l=s.retryLane),eb(i,l)}function FM(i,s){var l=0;switch(i.tag){case 31:case 13:var c=i.stateNode,p=i.memoizedState;p!==null&&(l=p.retryLane);break;case 19:c=i.stateNode;break;case 22:c=i.stateNode._retryCache;break;default:throw Error(o(314))}c!==null&&c.delete(s),eb(i,l)}function UM(i,s){return Gc(i,s)}function zM(i,s,l,c){this.tag=i,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kp(i){return i=i.prototype,!(!i||!i.isReactComponent)}function es(i,s){var l=i.alternate;return l===null?(l=t(i.tag,s,i.key,i.mode),l.elementType=i.elementType,l.type=i.type,l.stateNode=i.stateNode,l.alternate=i,i.alternate=l):(l.pendingProps=s,l.type=i.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=i.flags&1206910976,l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,s=i.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=i.sibling,l.index=i.index,l.ref=i.ref,l.refCleanup=i.refCleanup,l}function tb(i,s){i.flags&=1206910978;var l=i.alternate;return l===null?(i.childLanes=0,i.lanes=s,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,s=l.dependencies,i.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext}),i}function Dc(i,s,l,c,p,v){var T=0;if(c=i,typeof c=="function")kp(c)&&(T=1);else if(typeof c=="string")T=$i&&dn?Rb(i,l,Yn.current)?26:Fb(i)?27:5:$i?Rb(i,l,Yn.current)?26:5:dn&&Fb(i)?27:5;else e:switch(c){case Xp:return i=t(31,l,s,p),i.elementType=Xp,i.lanes=v,i;case ga:return So(l.children,p,v,s);case lb:T=8,p|=24;break;case Bp:return i=t(12,l,s,p|2),i.elementType=Bp,i.lanes=v,i;case Vp:return i=t(13,l,s,p),i.elementType=Vp,i.lanes=v,i;case Gp:return i=t(19,l,s,p),i.elementType=Gp,i.lanes=v,i;case VM:case qp:return i=p|32,i=t(30,l,s,i),i.elementType=qp,i.lanes=v,i.stateNode={autoName:null,paired:null,clones:null,ref:null},i;default:if(typeof c=="object"&&c!==null)switch(c.$$typeof){case ts:T=10;break e;case ub:T=9;break e;case Hp:T=11;break e;case Wp:T=14;break e;case ks:T=16,c=null;break e}T=29,l=Error(o(130,i===null?"null":typeof i,"")),c=null}return s=t(T,l,s,p),s.elementType=i,s.type=c,s.lanes=v,s}function So(i,s,l,c){return i=t(7,i,c,s),i.lanes=l,i}function Fp(i,s,l){return i=t(6,i,null,s),i.lanes=l,i}function nb(i){var s=t(18,null,null,0);return s.stateNode=i,s}function Up(i,s,l){return s=t(4,i.children!==null?i.children:[],i.key,s),s.lanes=l,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function OM(i,s,l,c,p,v,T,F,ee){this.tag=1,this.containerInfo=i,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=xo,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=N(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=N(0),this.hiddenUpdates=N(null),this.identifierPrefix=c,this.onUncaughtError=p,this.onCaughtError=v,this.onRecoverableError=T,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=ee,this.transitionTypes=null,this.incompleteTransitions=new Map}function ib(i,s,l,c,p,v,T,F,ee,de,ye,Le){return i=new OM(i,s,l,T,ee,de,ye,Le,F),s=1,v===!0&&(s|=24),v=t(3,null,null,s),i.current=v,v.stateNode=i,s=et(),s.refCount++,i.pooledCache=s,s.refCount++,v.memoizedState={element:c,isDehydrated:l,cache:s},Cs(v),i}function rb(i){return i?(i=_a,i):_a}function sb(i){var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(o(188)):(i=Object.keys(i).join(","),Error(o(268,i)));return i=f(s),i=i!==null?d(i):null,i===null?null:Vl(i.stateNode)}function ob(i,s,l,c,p,v){p=rb(p),c.context===null?c.context=p:c.pendingContext=p,c=dr(s),c.payload={element:l},v=v===void 0?null:v,v!==null&&(c.callback=v),l=vi(i,c,s),l!==null&&(yi(l,i,s),yo(l,i,s))}function ab(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var l=i.retryLane;i.retryLane=l!==0&&l<s?l:s}}function zp(i,s){ab(i,s),(i=i.alternate)&&ab(i,s)}var It={},BM=_1.default,Ri=Qn.default,Op=Object.assign,HM=Symbol.for("react.element"),kc=Symbol.for("react.transitional.element"),ma=Symbol.for("react.portal"),ga=Symbol.for("react.fragment"),lb=Symbol.for("react.strict_mode"),Bp=Symbol.for("react.profiler"),ub=Symbol.for("react.consumer"),ts=Symbol.for("react.context"),Hp=Symbol.for("react.forward_ref"),Vp=Symbol.for("react.suspense"),Gp=Symbol.for("react.suspense_list"),Wp=Symbol.for("react.memo"),ks=Symbol.for("react.lazy"),Xp=Symbol.for("react.activity"),VM=Symbol.for("react.legacy_hidden"),GM=Symbol.for("react.memo_cache_sentinel"),qp=Symbol.for("react.view_transition"),WM=Symbol.for("react.recoverable"),cb=Symbol.iterator,fb=Symbol.for("react.optimistic_key"),XM=Symbol.for("react.client.reference"),Fc=Array.isArray,st=BM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qM=e.rendererVersion,YM=e.rendererPackageName,db=e.extraDevToolsConfig,Vl=e.getPublicInstance,$M=e.getRootHostContext,jM=e.getChildHostContext,ZM=e.prepareForCommit,JM=e.resetAfterCommit,QM=e.createInstance;e.cloneMutableInstance;var Yp=e.appendInitialChild,hb=e.finalizeInitialChildren,Uc=e.shouldSetTextContent,pb=e.createTextInstance;e.cloneMutableTextInstance;var KM=e.scheduleTimeout,ew=e.cancelTimeout,xo=e.noTimeout,Cr=e.isPrimaryRenderer;e.warnsIfNotActing;var fn=e.supportsMutation,Pr=e.supportsPersistence,qn=e.supportsHydration,tw=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var nw=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var Un=e.setCurrentUpdatePriority,ns=e.getCurrentUpdatePriority,iw=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var rw=e.shouldAttemptEagerTransition,sw=e.detachDeletedInstance;e.requestPostPaintCallback;var ow=e.maySuspendCommit,aw=e.maySuspendCommitOnUpdate,$p=e.maySuspendCommitInSyncRender,mb=e.preloadInstance,lw=e.startSuspendingCommit,gb=e.suspendInstance,uw=e.suspendOnActiveViewTransition,cw=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var va=e.NotPendingTransition,is=e.HostTransitionContext,fw=e.resetFormInstance;e.bindToConsole;var dw=e.supportsMicrotasks,hw=e.scheduleMicrotask,Gl=e.supportsTestSelectors,pw=e.findFiberRoot,mw=e.getBoundingRect,gw=e.getTextContent,Wl=e.isHiddenSubtree,vw=e.matchAccessibilityRole,yw=e.setFocusIfFocusable,bw=e.setupIntersectionObserver,_w=e.appendChild,Sw=e.appendChildToContainer,xw=e.commitTextUpdate,Mw=e.commitMount,ww=e.commitUpdate,Ew=e.insertBefore,Tw=e.insertInContainerBefore,Aw=e.removeChild,Rw=e.removeChildFromContainer,vb=e.resetTextContent,Cw=e.hideInstance,Pw=e.hideTextInstance,Iw=e.unhideInstance,Nw=e.unhideTextInstance,yb=e.applyViewTransitionName,Lw=e.restoreViewTransitionName,Dw=e.cancelViewTransitionName,kw=e.cancelRootViewTransitionName,Fw=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var jp=e.measureInstance,Uw=e.measureClonedInstance,zc=e.wasInstanceInViewport,zw=e.hasInstanceChanged,Ow=e.hasInstanceAffectedParent,Bw=e.startViewTransition;e.startGestureTransition;var Hw=e.stopViewTransition,Vw=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var bb=e.createViewTransitionInstance,Gw=e.clearContainer,Ww=e.createFragmentInstance,Xw=e.updateFragmentInstanceFiber,_b=e.commitNewChildToFragmentInstance,qw=e.deleteChildFromFragmentInstance,Yw=e.cloneInstance,Sb=e.createContainerChildSet,xb=e.appendChildToContainerChildSet,$w=e.finalizeContainerChildren,Mb=e.replaceContainerChildren,wb=e.cloneHiddenInstance,Eb=e.cloneHiddenTextInstance,Zp=e.isSuspenseInstancePending,Jp=e.isSuspenseInstanceFallback,jw=e.getSuspenseInstanceFallbackErrorDetails,Zw=e.registerSuspenseInstanceRetry,Jw=e.canHydrateFormStateMarker,Qw=e.isFormStateMarkerMatching,Tb=e.getNextHydratableSibling,Kw=e.getNextHydratableSiblingAfterSingleton,eE=e.getFirstHydratableChild,tE=e.getFirstHydratableChildWithinContainer,nE=e.getFirstHydratableChildWithinActivityInstance,iE=e.getFirstHydratableChildWithinSuspenseInstance,rE=e.getFirstHydratableChildWithinSingleton,sE=e.canHydrateInstance,oE=e.canHydrateTextInstance,aE=e.canHydrateActivityInstance,lE=e.canHydrateSuspenseInstance,uE=e.hydrateInstance,cE=e.hydrateTextInstance,fE=e.hydrateActivityInstance,dE=e.hydrateSuspenseInstance,hE=e.getNextHydratableInstanceAfterActivityInstance,pE=e.getNextHydratableInstanceAfterSuspenseInstance,mE=e.commitHydratedInstance,gE=e.commitHydratedContainer,vE=e.commitHydratedActivityInstance,yE=e.commitHydratedSuspenseInstance,bE=e.finalizeHydratedChildren,_E=e.flushHydrationEvents;e.clearActivityBoundary;var SE=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var xE=e.clearSuspenseBoundaryFromContainer,ME=e.hideDehydratedBoundary,wE=e.unhideDehydratedBoundary,Ab=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var EE=e.validateHydratableInstance,TE=e.validateHydratableTextInstance,$i=e.supportsResources,Rb=e.isHostHoistableType,Oc=e.getHoistableRoot,Cb=e.getResource,Pb=e.acquireResource,Ib=e.releaseResource,AE=e.hydrateHoistable,Qp=e.mountHoistable,Kp=e.unmountHoistable,Nb=e.createHoistableInstance,RE=e.prepareToCommitHoistables,CE=e.mayResourceSuspendCommit,Lb=e.preloadResource,PE=e.suspendResource,dn=e.supportsSingletons,Db=e.resolveSingletonInstance,IE=e.acquireSingletonInstance,kb=e.releaseSingletonInstance,Fb=e.isHostSingletonType,ya=e.isSingletonScope,em=[],ba=-1,_a={},Ci=Math.clz32?Math.clz32:w,NE=Math.log,LE=Math.LN2,Bc=256,Hc=262144,Vc=4194304,Gc=Ri.unstable_scheduleCallback,tm=Ri.unstable_cancelCallback,DE=Ri.unstable_shouldYield,kE=Ri.unstable_requestPaint,bi=Ri.unstable_now,Ub=Ri.unstable_ImmediatePriority,FE=Ri.unstable_UserBlockingPriority,nm=Ri.unstable_NormalPriority,UE=Ri.unstable_IdlePriority,zE=Ri.log,OE=Ri.unstable_setDisableYieldValue,Xl=null,Pi=null,BE=0,Ii=typeof Object.is=="function"?Object.is:ge,zb=typeof reportError=="function"?reportError:function(i){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var s=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof i=="object"&&i!==null&&typeof i.message=="string"?String(i.message):String(i),error:i});if(!window.dispatchEvent(s))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",i);return}console.error(i)},HE=Object.prototype.hasOwnProperty,im,Ob,rm=!1,Bb=new WeakMap,Sa=[],xa=0,Wc=null,ql=0,ji=[],Zi=0,Fs=null,Ir=1,Nr="",Yn=b(null),Yl=b(null),Us=b(null),Xc=b(null),zn=null,an=null,At=!1,zs=null,Ji=!1,sm=Error(o(519)),qc=b(null),Mo=null,rs=null,VE=typeof AbortController<"u"?AbortController:function(){var i=[],s=this.signal={aborted:!1,addEventListener:function(l,c){i.push(c)}};this.abort=function(){s.aborted=!0,i.forEach(function(l){return l()})}},GE=Ri.unstable_scheduleCallback,WE=Ri.unstable_NormalPriority,hn={$$typeof:ts,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},$l=null,Ma=null,wa=null,om=!1,Yc=!1,am=!1,wo=0,jl=null,lm=0,Eo=0,Ea=null,Hb=st.S;st.S=function(i,s){if(qb=bi(),typeof s=="object"&&s!==null&&typeof s.then=="function"&&re(i,s),$l!==null)for(var l=Ma;l!==null;)L(l,$l),l=l.next;if(l=i.types,l!=null){for(var c=Ma;c!==null;)L(c,l),c=c.next;if(Eo!==0){c=$l,c===null&&(c=$l=[]);for(var p=0;p<l.length;p++){var v=l[p];c.indexOf(v)===-1&&c.push(v)}}}Hb!==null&&Hb(i,s)};var To=b(null),Ta=Error(o(460)),um=Error(o(474)),$c=Error(o(542)),jc={then:function(){}},Ao=null,Aa=null,Zl=0,Ro=hc(!0),Vb=hc(!1),Qi=[],Ra=0,cm=0,Os=!1,fm=!1,Bs=b(null),Zc=b(0),$n=b(null),ci=null,jn=b(0),ss=0,St=null,Jt=null,An=null,Jc=!1,Ca=!1,Co=!1,Qc=0,Jl=0,Pa=null,XE=0,Kc={readContext:mt,use:Qr,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We,useEffectEvent:We},Gb={readContext:mt,use:Qr,useCallback:function(i,s){return Wt().memoizedState=[i,s===void 0?null:s],i},useContext:mt,useEffect:Av,useImperativeHandle:function(i,s,l){l=l!=null?l.concat([i]):null,gc(4194308,4,Iv.bind(null,s,i),l)},useLayoutEffect:function(i,s){return gc(4194308,4,i,s)},useInsertionEffect:function(i,s){gc(4,2,i,s)},useMemo:function(i,s){var l=Wt();s=s===void 0?null:s;var c=i();if(Co){B(!0);try{i()}finally{B(!1)}}return l.memoizedState=[c,s],c},useReducer:function(i,s,l){var c=Wt();if(l!==void 0){var p=l(s);if(Co){B(!0);try{l(s)}finally{B(!1)}}}else p=s;return c.memoizedState=c.baseState=p,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:p},c.queue=i,i=i.dispatch=yM.bind(null,St,i),[c.memoizedState,i]},useRef:function(i){var s=Wt();return i={current:i},s.memoizedState=i},useState:function(i){i=Vh(i);var s=i.queue,l=Bv.bind(null,St,s);return s.dispatch=l,[i.memoizedState,l]},useDebugValue:Xh,useDeferredValue:function(i,s){var l=Wt();return qh(l,i,s)},useTransition:function(){var i=Vh(!1);return i=Fv.bind(null,St,i.queue,!0,!1),Wt().memoizedState=i,[!1,i]},useSyncExternalStore:function(i,s,l){var c=St,p=Wt();if(At){if(l===void 0)throw Error(o(407));l=l()}else{if(l=s(),Qt===null)throw Error(o(349));(Ft&127)!==0||Mn(c,s,l)}p.memoizedState=l;var v={value:l,getSnapshot:s};return p.queue=v,Av(Nl.bind(null,c,v,i),[i]),c.flags|=2048,aa(9,{destroy:void 0},qi.bind(null,c,v,l,s),null),l},useId:function(){var i=Wt(),s=Qt.identifierPrefix;if(At){var l=Nr,c=Ir;l=(c&~(1<<32-Ci(c)-1)).toString(32)+l,s="_"+s+"R_"+l,l=Qc++,0<l&&(s+="H"+l.toString(32)),s+="_"}else l=XE++,s="_"+s+"r_"+l.toString(32)+"_";return i.memoizedState=s},useHostTransitionStatus:Yh,useFormState:xv,useActionState:xv,useOptimistic:function(i){var s=Wt();s.memoizedState=s.baseState=i;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return s.queue=l,s=$h.bind(null,St,!0,l),l.dispatch=s,[i,s]},useMemoCache:Xi,useCacheRefresh:function(){return Wt().memoizedState=vM.bind(null,St)},useEffectEvent:function(i){var s=Wt(),l={impl:i};return s.memoizedState=l,function(){if((Nt&2)!==0)throw Error(o(440));return l.impl.apply(void 0,arguments)}}},Wb={readContext:mt,use:Qr,useCallback:Lv,useContext:mt,useEffect:Wh,useImperativeHandle:Nv,useInsertionEffect:Cv,useLayoutEffect:Pv,useMemo:Dv,useReducer:Rt,useRef:Tv,useState:function(){return Rt(Gn)},useDebugValue:Xh,useDeferredValue:function(i,s){var l=rt();return kv(l,Jt.memoizedState,i,s)},useTransition:function(){var i=Rt(Gn)[0],s=rt().memoizedState;return[typeof i=="boolean"?i:yn(i),s]},useSyncExternalStore:Kt,useId:zv,useHostTransitionStatus:Yh,useFormState:Mv,useActionState:Mv,useOptimistic:function(i,s){var l=rt();return gv(l,Jt,i,s)},useMemoCache:Xi,useCacheRefresh:Ov,useEffectEvent:Rv},qE={readContext:mt,use:Qr,useCallback:Lv,useContext:mt,useEffect:Wh,useImperativeHandle:Nv,useInsertionEffect:Cv,useLayoutEffect:Pv,useMemo:Dv,useReducer:ui,useRef:Tv,useState:function(){return ui(Gn)},useDebugValue:Xh,useDeferredValue:function(i,s){var l=rt();return Jt===null?qh(l,i,s):kv(l,Jt.memoizedState,i,s)},useTransition:function(){var i=ui(Gn)[0],s=rt().memoizedState;return[typeof i=="boolean"?i:yn(i),s]},useSyncExternalStore:Kt,useId:zv,useHostTransitionStatus:Yh,useFormState:Ev,useActionState:Ev,useOptimistic:function(i,s){var l=rt();return Jt!==null?gv(l,Jt,i,s):(l.baseState=i,[i,l.queue.dispatch])},useMemoCache:Xi,useCacheRefresh:Ov,useEffectEvent:Rv},dm={enqueueSetState:function(i,s,l){i=i._reactInternals;var c=Ai(),p=dr(c);p.payload=s,l!=null&&(p.callback=l),s=vi(i,p,c),s!==null&&(yi(s,i,c),yo(s,i,c))},enqueueReplaceState:function(i,s,l){i=i._reactInternals;var c=Ai(),p=dr(c);p.tag=1,p.payload=s,l!=null&&(p.callback=l),s=vi(i,p,c),s!==null&&(yi(s,i,c),yo(s,i,c))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var l=Ai(),c=dr(l);c.tag=2,s!=null&&(c.callback=s),s=vi(i,c,l),s!==null&&(yi(s,i,l),yo(s,i,l))}},hm=Error(o(461)),Rn=!1,pm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},ei=!1,ef=!1,Ni=null,Lr=null,_i=0,On=!1,Xt=!1,Dr=!1,mm=!1,Xb=typeof WeakSet=="function"?WeakSet:Set,Bn=null,kr=!1,Ql=!1,tf=!1,gm=!1,Cn=null,Si=!1,mr=null,Po=8192,YE={getCacheForType:function(i){var s=mt(hn),l=s.data.get(i);return l===void 0&&(l=i(),s.data.set(i,l)),l},cacheSignal:function(){return mt(hn).controller.signal}},nf=0,rf=1,sf=2,of=3,af=4;if(typeof Symbol=="function"&&Symbol.for){var Kl=Symbol.for;nf=Kl("selector.component"),rf=Kl("selector.has_pseudo_class"),sf=Kl("selector.role"),of=Kl("selector.test_id"),af=Kl("selector.text")}var $E=typeof WeakMap=="function"?WeakMap:Map,Nt=0,Qt=null,Lt=null,Ft=0,$t=0,Li=null,Hs=!1,Ia=!1,vm=!1,os=0,bn=0,Vs=0,Io=0,ym=0,Di=0,Na=0,eu=null,xi=null,bm=!1,lf=0,qb=0,tu=1/0,uf=null,Gs=null,pn=0,gr=null,No=null,Fr=0,_m=0,Sm=null,Yb=null,La=null,Da=null,ka=null,nu=0,cf=null;return It.attemptContinuousHydration=function(i){if(i.tag===13||i.tag===31){var s=fr(i,67108864);s!==null&&yi(s,i,67108864),zp(i,67108864)}},It.attemptHydrationAtCurrentPriority=function(i){if(i.tag===13||i.tag===31){var s=Ai();s=W(s);var l=fr(i,s);l!==null&&yi(l,i,s),zp(i,s)}},It.attemptSynchronousHydration=function(i){switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=x(i.pendingLanes);if(s!==0){for(i.pendingLanes|=2,i.entangledLanes|=2;s;){var l=1<<31-Ci(s);i.entanglements[1]|=l,s&=~l}pe(i),(Nt&6)===0&&(tu=bi()+500,ue(0,!1))}}break;case 31:case 13:s=fr(i,2),s!==null&&yi(s,i,2),Gy(),zp(i,2)}},It.batchedUpdates=function(i,s){return i(s)},It.createComponentSelector=function(i){return{$$typeof:nf,value:i}},It.createContainer=function(i,s,l,c,p,v,T,F,ee,de){return ib(i,s,!1,null,l,c,v,null,T,F,ee,de)},It.createHasPseudoClassSelector=function(i){return{$$typeof:rf,value:i}},It.createHydrationContainer=function(i,s,l,c,p,v,T,F,ee,de,ye,Le,He,Ct){var zt;return i=ib(l,c,!0,i,p,v,F,Ct,ee,de,ye,Le),i.context=rb(null),l=i.current,c=Ai(),c=W(c),p=dr(c),p.callback=(zt=s)!=null?zt:null,vi(l,p,c),s=c,i.current.lanes=s,M(i,s),pe(i),i},It.createPortal=function(i,s,l){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ma,key:c==null?null:c===fb?fb:""+c,children:i,containerInfo:s,implementation:l}},It.createRoleSelector=function(i){return{$$typeof:sf,value:i}},It.createTestNameSelector=function(i){return{$$typeof:of,value:i}},It.createTextSelector=function(i){return{$$typeof:af,value:i}},It.defaultOnCaughtError=function(i){console.error(i)},It.defaultOnRecoverableError=function(i){zb(i)},It.defaultOnUncaughtError=function(i){zb(i)},It.deferredUpdates=function(i){var s=st.T,l=ns();try{return Un(32),st.T=null,i()}finally{Un(l),st.T=s}},It.discreteUpdates=function(i,s,l,c,p){var v=st.T,T=ns();try{return Un(2),st.T=null,i(s,l,c,p)}finally{Un(T),st.T=v,Nt===0&&(tu=bi()+500)}},It.findAllNodes=Ap,It.findBoundingRects=function(i,s){if(!Gl)throw Error(o(363));s=Ap(i,s),i=[];for(var l=0;l<s.length;l++)i.push(mw(s[l]));for(s=i.length-1;0<s;s--){l=i[s];for(var c=l.x,p=c+l.width,v=l.y,T=v+l.height,F=s-1;0<=F;F--)if(s!==F){var ee=i[F],de=ee.x,ye=de+ee.width,Le=ee.y,He=Le+ee.height;if(c>=de&&v>=Le&&p<=ye&&T<=He){i.splice(s,1);break}else if(c!==de||l.width!==ee.width||He<v||Le>T){if(!(v!==Le||l.height!==ee.height||ye<c||de>p)){de>c&&(ee.width+=de-c,ee.x=c),ye<p&&(ee.width=p-de),i.splice(s,1);break}}else{Le>v&&(ee.height+=Le-v,ee.y=v),He<T&&(ee.height=T-Le),i.splice(s,1);break}}}return i},It.findHostInstance=sb,It.findHostInstanceWithNoPortals=function(i){return i=f(i),i=i!==null?h(i):null,i===null?null:Vl(i.stateNode)},It.findHostInstanceWithWarning=function(i){return sb(i)},It.flushPassiveEffects=Hl,It.flushSyncFromReconciler=function(i){var s=Nt;Nt|=1;var l=st.T,c=ns();try{if(Un(2),st.T=null,i)return i()}finally{Un(c),st.T=l,Nt=s,(Nt&6)===0&&ue(0,!1)}},It.flushSyncWork=Gy,It.focusWithin=function(i,s){if(!Gl)throw Error(o(363));for(i=wp(i),s=Oy(i,s),s=Array.from(s),i=0;i<s.length;){var l=s[i++],c=l.tag;if(!Wl(l)){if((c===5||c===26||c===27)&&yw(l.stateNode))return!0;for(l=l.child;l!==null;)s.push(l),l=l.sibling}}return!1},It.getFindAllNodesFailureDescription=function(i,s){if(!Gl)throw Error(o(363));var l=0,c=[];i=[wp(i),0];for(var p=0;p<i.length;){var v=i[p++],T=v.tag,F=i[p++],ee=s[F];if((T!==5&&T!==26&&T!==27||!Wl(v))&&(Ep(v,ee)&&(c.push(Tp(ee)),F++,F>l&&(l=F)),F<s.length))for(v=v.child;v!==null;)i.push(v,F),v=v.sibling}if(l<s.length){for(i=[];l<s.length;l++)i.push(Tp(s[l]));return`findAllNodes was able to match part of the selector:
  `+(c.join(" > ")+`

No matching component was found for:
  `)+i.join(" > ")}return null},It.getPublicRootInstance=function(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 27:case 5:return Vl(i.child.stateNode);default:return i.child.stateNode}},It.injectIntoDevTools=function(){var i={bundleType:0,version:qM,rendererPackageName:YM,currentDispatcherRef:st,reconcilerVersion:"19.3.0"};if(db!==null&&(i.rendererConfig=db),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")i=!1;else{var s=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(s.isDisabled||!s.supportsFiber)i=!0;else{try{Xl=s.inject(i),Pi=s}catch{}i=!!s.checkDCE}}return i},It.isAlreadyRendering=function(){return(Nt&6)!==0},It.observeVisibleRects=function(i,s,l,c){if(!Gl)throw Error(o(363));i=Ap(i,s);var p=bw(i,l,c).disconnect;return{disconnect:function(){p()}}},It.shouldError=function(){return null},It.shouldSuspend=function(){return!1},It.startHostTransition=function(i,s,l,c){if(i.tag!==5)throw Error(o(476));var p=Uv(i).queue;Fv(i,p,s,va,l===null?r:function(){var v=Uv(i);return v.next===null&&(v=i.alternate.memoizedState),Ll(i,v.next.queue,{},Ai()),l(c)})},It.updateContainer=function(i,s,l,c){var p=s.current,v=Ai();return ob(p,v,i,s,l,c),v},It.updateContainerSync=function(i,s,l,c){return ob(s.current,2,i,s,l,c),2},It},n.exports.default=n.exports,Object.defineProperty(n.exports,"__esModule",{value:!0})})(X0)),X0.exports}var RI={exports:{}};RI.exports;var g1;function CI(){return g1||(g1=1,p1.exports=AI()),p1.exports}var PI=CI(),II=TI(PI),Ch={},NI=0,Lh=n=>`${n[0].toUpperCase()}${n.slice(1)}`;function LI(n){return n in Ch}function rv(n){return Ch[n]}function DI(n){if(typeof n=="function"){let e=`${NI++}`;return Ch[e]=n,e}else Object.assign(Ch,n)}function kI(n){let e=II(n);return e.injectIntoDevTools(),e}var T1=0,FI=/^three(?=[A-Z])/;function A1(n,e){let t=Lh(n),r=rv(t);if(n!=="primitive"&&!r)throw new Error(`R3F: ${t} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(n==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function UI(n,e,t){var r;return n=LI(Lh(n))?n:n.replace(FI,""),A1(n,e),n==="primitive"&&(r=e.object)!=null&&r.__r3f&&delete e.object.__r3f,Th(e.object,t,n,e)}function zI(n){if(!n.isHidden){var e;n.props.attach&&(e=n.parent)!=null&&e.object?Rh(n.parent,n):mi(n.object)&&(n.previousVisible=n.object.visible,n.object.visible=!1),n.isHidden=!0,oc(n)}}function R1(n){if(n.isHidden){var e;if(n.props.attach&&(e=n.parent)!=null&&e.object)Ah(n.parent,n);else if(mi(n.object)){var t;n.object.visible=(t=n.previousVisible)!=null?t:!0}n.previousVisible=void 0,n.isHidden=!1,oc(n)}}function sv(n,e,t){let r=e.root.getState();if(!(!n.parent&&n.object!==r.scene)){if(!e.object){var o,a;let u=rv(Lh(e.type));e.object=(o=e.props.object)!=null?o:new u(...(a=e.props.args)!=null?a:[]),e.object.__r3f=e}if(uo(e.object,e.props),e.props.attach)Ah(n,e);else if(mi(e.object)&&mi(n.object)){let u=n.object.children.indexOf(t?.object);if(t&&u!==-1){let f=n.object.children.indexOf(e.object);if(f!==-1){n.object.children.splice(f,1);let d=f<u?u-1:u;n.object.children.splice(d,0,e.object)}else e.object.parent=n.object,n.object.children.splice(u,0,e.object),e.object.dispatchEvent({type:"added"}),n.object.dispatchEvent({type:"childadded",child:e.object})}else n.object.add(e.object)}for(let u of e.children)sv(e,u);oc(e)}}function U0(n,e){if(e){if(e.parent===n){let t=n.children.indexOf(e);t!==-1&&n.children.splice(t,1)}e.parent=n,n.children.push(e),sv(n,e)}}function v1(n,e,t){if(!e||!t)return;if(e.parent===n){let o=n.children.indexOf(e);o!==-1&&n.children.splice(o,1)}e.parent=n;let r=n.children.indexOf(t);r!==-1?n.children.splice(r,0,e):n.children.push(e),sv(n,e,t)}function C1(n){if(typeof n.dispose=="function"){let e=()=>{try{n.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():(0,Qn.unstable_scheduleCallback)(Qn.unstable_IdlePriority,e)}}function q0(n,e,t){if(!e)return;let r=!!e.parent;e.parent=null;let o=n.children.indexOf(e);o!==-1&&n.children.splice(o,1),e.props.attach?Rh(n,e):mi(e.object)&&mi(n.object)&&(n.object.remove(e.object),cI(Z0(e),e.object));let a=e.props.dispose!==null&&t!==!1;for(let f=e.children.length-1;f>=0;f--){let d=e.children[f];q0(e,d,a)}if(e.children.length=0,delete e.object.__r3f,a&&e.type!=="primitive"&&e.object.type!=="Scene"&&C1(e.object),t===void 0&&r){var u;let f=(u=e.root)==null||u.getState==null?void 0:u.getState();f&&f.internal.frames===0&&f.invalidate()}}function OI(n,e){for(let t of[n,n.alternate])if(t!==null)if(typeof t.ref=="function"){t.refCleanup==null||t.refCleanup();let r=t.ref(e);typeof r=="function"&&(t.refCleanup=r)}else t.ref&&(t.ref.current=e)}var sc=[];function BI(){if(sc.length!==0)try{HI()}finally{sc.length=0}}function HI(){for(let[t]of sc){let r=t.parent;if(r){t.props.attach?Rh(r,t):mi(t.object)&&mi(r.object)&&r.object.remove(t.object);for(let o of t.children)o.props.attach?Rh(t,o):mi(o.object)&&mi(t.object)&&t.object.remove(o.object)}t.isHidden&&R1(t),t.object.__r3f&&delete t.object.__r3f,t.type!=="primitive"&&C1(t.object)}for(let[t,r,o]of sc){t.props=r;let a=t.parent;if(a){var n,e;let u=rv(Lh(t.type)),f=t.object;t.object=(n=t.props.object)!=null?n:new u(...(e=t.props.args)!=null?e:[]),t.object.__r3f=t,OI(o,t.object),uI(Z0(t),f,t.object),uo(t.object,t.props),t.props.attach?Ah(a,t):mi(t.object)&&mi(a.object)&&a.object.add(t.object);for(let d of t.children)d.props.attach?Ah(t,d):mi(d.object)&&mi(t.object)&&t.object.add(d.object);oc(t)}}}var z0=()=>{},y1={},wh=T1;function VI(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return h1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return d1;case"message":switch((0,Qn.unstable_getCurrentPriorityLevel)()){case Qn.unstable_ImmediatePriority:return h1;case Qn.unstable_UserBlockingPriority:return d1;case Qn.unstable_NormalPriority:case Qn.unstable_LowPriority:return Eh;case Qn.unstable_IdlePriority:return _I;default:return Eh}default:return Eh}}function GI(n){typeof queueMicrotask=="function"?queueMicrotask(n):typeof Promise<"u"?Promise.resolve().then(n).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(n)}var ea=kI({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:UI,removeChild:q0,appendChild:U0,appendInitialChild:U0,insertBefore:v1,appendChildToContainer(n,e){let t=n.getState().scene.__r3f;!e||!t||U0(t,e)},removeChildFromContainer(n,e){let t=n.getState().scene.__r3f;!e||!t||q0(t,e)},insertInContainerBefore(n,e,t){let r=n.getState().scene.__r3f;!e||!t||!r||v1(r,e,t)},getRootHostContext:()=>y1,getChildHostContext:()=>y1,commitUpdate(n,e,t,r,o){var a,u,f;A1(e,r);let d=!1;if((n.type==="primitive"&&t.object!==r.object||((a=r.args)==null?void 0:a.length)!==((u=t.args)==null?void 0:u.length)||(f=r.args)!=null&&f.some((h,m)=>{var g;return h!==((g=t.args)==null?void 0:g[m])}))&&(d=!0),d)sc.push([n,G0(r),o]);else{let h=iI(n,r),m=n.props.attach;n.props=G0(r),m!==void 0?n.props.attach=m:delete n.props.attach,Object.keys(h).length&&uo(n.object,h)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:n=>n?.object,prepareForCommit:()=>null,preparePortalMount:n=>Th(n.getState().scene,n,"",{}),resetAfterCommit:BI,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:zI,unhideInstance:R1,createTextInstance:z0,hideTextInstance:z0,unhideTextInstance:z0,supportsMicrotasks:!0,scheduleMicrotask:GI,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:un.createContext(null),setCurrentUpdatePriority(n){wh=n},getCurrentUpdatePriority(){return wh},resolveUpdatePriority(){var n;if(wh!==T1)return wh;let e=typeof window<"u"?(n=window.event)==null?void 0:n.type:void 0;return e===void 0?Eh:VI(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:EI.version,applyViewTransitionName(n,e,t){},restoreViewTransitionName(n,e){},cancelViewTransitionName(n,e,t){},cancelRootViewTransitionName(n){},restoreRootViewTransitionName(n){},InstanceMeasurement:null,measureInstance:n=>null,wasInstanceInViewport:n=>!0,hasInstanceChanged:(n,e)=>!1,hasInstanceAffectedParent:(n,e)=>!1,suspendOnActiveViewTransition(n,e){},startViewTransition(n,e,t,r,o,a,u,f,d,h,m){return r(),o(),m?.(),u(),null},startGestureTransition(n,e,t,r,o,a,u,f,d,h){return u(),f(),h?.(),null},stopViewTransition(n){},addViewTransitionFinishedListener(n,e){e()},createViewTransitionInstance:n=>null,getCurrentGestureOffset(n){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(n,e){return n},cloneMutableTextInstance(n){return n},cloneRootViewTransitionContainer(n){throw new Error("Not implemented.")},removeRootViewTransitionClone(n,e){throw new Error("Not implemented.")},createFragmentInstance:n=>null,updateFragmentInstanceFiber(n,e){},commitNewChildToFragmentInstance(n,e){},deleteChildFromFragmentInstance(n,e){},measureClonedInstance:n=>null,maySuspendCommitOnUpdate:(n,e,t)=>!1,maySuspendCommitInSyncRender:(n,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(n,e)=>null});var Ts=new Map;function Ph(n,e){let t=n.state;switch(e.type){case"use":return t.status==="disposed"?!1:(n.state={status:"open"},!0);case"unmount":return t.status==="disposed"?!1:(n.state={status:"closing",token:e.token},!0);case"dispose":return t.status!=="closing"||t.token!==e.token?!1:(n.state={status:"disposed"},!0)}}function WI(n){let e=Ts.get(n),t=e?.fiber,r=e?.store;e&&console.warn("R3F.createRoot should only be called once!");let o=typeof reportError=="function"?reportError:console.error,a=r||vI(Dh,ov),u=t||ea.createContainer(a,bI,null,!1,null,"",o,o,o,null),f=e||{fiber:u,store:a,state:{status:"open"},ready:fI(void 0),configuration:{},ownsRenderer:!1};e||Ts.set(n,f);let d=!1;return{get ready(){return f.ready},configure(h={}){if(!Ph(f,{type:"use"}))return dI(new Error("R3F: Cannot configure a root after disposal has started."));let m=f.ready,{promise:g,resolve:b,reject:y}=hI();f.ready=g;let _=x=>{let S=a.getState();S.gl||(f.ownsRenderer=!K0(h.gl),S.set({gl:x})),MI(f,n,h),!f.unwatchDpr&&(h.dpr===void 0||Array.isArray(h.dpr))&&(f.unwatchDpr=wI(f)),b(this)},w=()=>{try{var x;let S=(x=a.getState().gl)!=null?x:pI(n,h.gl);Q0(S)?Promise.resolve(S).then(_).catch(y):_(S)}catch(S){y(S)}};return m.status==="pending"?m.then(w,y):w(),g},render(h){if(!Ph(f,{type:"use"}))return a;if(!a.getState().gl&&f.ready.status==="fulfilled"&&this.configure(),f.ready.status==="rejected")throw f.ready.reason;let m=()=>{var g;if(f.state.status!=="open"||f.ready.status==="rejected")return;if(f.ready.status==="pending"){f.ready.then(m,o);return}let b=(g=f.configuration.previous)==null?void 0:g.onCreated,y=(0,Nh.jsx)(XI,{store:a,children:h,onCreated:b,rootElement:n});if(d){ea.updateContainer(y,u,null,l1);return}d=!0,ea.updateContainerSync(y,u,null,l1),ea.flushSyncWork()};return m(),a},unmount(){Ts.get(n)===f&&P1(n)}}}function XI({store:n,children:e,onCreated:t,rootElement:r}){return j0(()=>{let o=n.getState();o.set(a=>({internal:{...a.internal,active:!0}})),t&&t(o),n.getState().events.connected||o.events.connect==null||o.events.connect(r)},[]),(0,Nh.jsx)(ev.Provider,{value:n,children:e})}function nc(n){try{return n()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function P1(n,e){let t=Ts.get(n),r=Symbol("unmount");if(!t||!Ph(t,{type:"unmount",token:r}))return;let o=()=>{var a;if(t.ready.status==="pending"){t.ready.then(o,o);return}if(!Ph(t,{type:"dispose",token:r}))return;Ts.delete(n);let u=t.store.getState();u.internal.active=!1,nc(()=>t.unwatchDpr==null?void 0:t.unwatchDpr()),nc(()=>u.events.disconnect==null?void 0:u.events.disconnect()),(a=u.gl)!=null&&a.xr&&nc(()=>u.xr.disconnect()),u.scene&&nc(()=>M1(u.scene));let f=nc(()=>gI(u.gl,t.ownsRenderer));Q0(f)?f.then(()=>e?.(n)):e?.(n)};ea.updateContainer(null,t.fiber,null,()=>{t.state.status!=="closing"||t.state.token!==r||ea.updateContainer(null,t.fiber,null,o)})}var qI=new Set,YI=new Set,$I=new Set;function O0(n,e){if(n.size)for(let{callback:t}of n.values())t(e)}function El(n,e){switch(n){case"before":return O0(qI,e);case"after":return O0(YI,e);case"tail":return O0($I,e)}}var B0,H0;function Y0(n,e,t){let r=e.clock.getDelta();e.frameloop==="never"&&typeof n=="number"&&(r=n-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=n),B0=e.internal.subscribers;for(let o=0;o<B0.length;o++)H0=B0[o],H0.ref.current(H0.store.getState(),r,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}var Ih=!1,$0=!1,V0,b1,wl;function I1(n){b1=requestAnimationFrame(I1),Ih=!0,V0=0,El("before",n),$0=!0;for(let t of Ts.values()){var e;wl=t.store.getState(),wl.internal.active&&(wl.frameloop==="always"||wl.internal.frames>0)&&!((e=wl.gl.xr)!=null&&e.isPresenting)&&(V0+=Y0(n,wl))}if($0=!1,El("after",n),V0===0)return El("tail",n),Ih=!1,cancelAnimationFrame(b1)}function Dh(n,e=1){var t;if(!n)return Ts.forEach(r=>Dh(r.store.getState(),e));(t=n.gl.xr)!=null&&t.isPresenting||!n.internal.active||n.frameloop==="never"||(e>1?n.internal.frames=Math.min(60,n.internal.frames+e):$0?n.internal.frames=2:n.internal.frames=1,Ih||(Ih=!0,requestAnimationFrame(I1)))}function ov(n,e=!0,t,r){if(e&&El("before",n),t)Y0(n,t,r);else for(let o of Ts.values())Y0(n,o.store.getState());e&&El("after",n)}var co=fi(as());var N1=fi(Qo());var Nk=fi(F0());var L1={base:"#FFF7EA",cream:!0},k1={strawberry:{...L1,mixed:"#F59AB0",shake:"#FFA3BF",shakeSheen:"#ffe4ec",shakeGlow:.22,splashGlow:.32,splash:["#fff0f3","#fb86a6","#ff8fb0","#ffc2d2"]},mango:{...L1,mixed:"#FFBE3A",shake:"#FFC100",shakeSheen:"#ffc400",shakeGlow:.3,splashGlow:.3,splash:["#ffeeb0","#ffb700","#ffae00","#ffd24d"]},mixed:{base:"#FFB03A",cream:!1,mixed:"#FF7442",shake:"#FF5A14",shakeSheen:"#ff7a2a",shakeGlow:.3,splashGlow:.3,splash:["#ffc27a","#ff5a14","#ff6a1a","#ff9a4d"]}},D1=typeof document>"u"?"":document.querySelector("[data-njc-hero]")?.dataset.flavour??"",kh=D1 in k1?D1:"strawberry",As=k1[kh];var jI={milk:As.base,pink:As.mixed,milkDepth:14,poolRadius:16},ta=-jI.milkDepth,fo={shake:As.shake,cream:"#FFFBF2",strawStripe:"#F57C00",height:2.7,bottomRadius:.72,topRadius:.95,fillTo:.93},lc=-1.35,na=9;var F1=[];function Zr(n,e=!1){let t=n[0].index!==null,r=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),a={},u={},f=n[0].morphTargetsRelative,d=new wn;d.morphTargetsRelative=f;let h=0;for(let m=0;m<n.length;++m){let g=n[m],b=0,y=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in g.attributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(g.attributes[_]),b++}if(b!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(f!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in g.morphAttributes){if(!o.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[_].length!==n[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;u[_]===void 0&&(u[_]=[]),u[_].push(g.morphAttributes[_]),y++}if(y!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=g.index.count;else if(g.attributes.position!==void 0)_=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;d.addGroup(h,_,m),h+=_}}if(t){let m=0,g=[];for(let b=0;b<n.length;++b){let y=n[b].index;for(let _=0;_<y.count;++_)g.push(y.getX(_)+m);m+=n[b].attributes.position.count}d.setIndex(g)}for(let m in a){let g=U1(a[m]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;d.setAttribute(m,g)}for(let m in u){let g=u[m][0].length;if(g!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[m]=[];for(let b=0;b<g;++b){let y=[];for(let w=0;w<u[m].length;++w)y.push(u[m][w][b]);let _=U1(y);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;d.morphAttributes[m].push(_)}}}return d}function U1(n){let e,t,r,o=-1,a=0;for(let h=0;h<n.length;++h){let m=n[h];if(e===void 0&&(e=m.array.constructor),e!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=m.normalized),r!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=m.gpuType),o!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=m.count*t}let u=new e(a),f=new vn(u,t,r),d=0;for(let h=0;h<n.length;++h){let m=n[h];if(m.isInterleavedBufferAttribute){let g=d/t;for(let b=0,y=m.count;b<y;b++)for(let _=0;_<t;_++){let w=m.getComponent(b,_);f.setComponent(b+g,_,w)}}else u.set(m.array,d);d+=m.count*t}return o!==void 0&&(f.gpuType=o),f}var ZI=[[0,-1],[.16,-.92],[.38,-.68],[.57,-.36],[.7,-.02],[.76,.3],[.72,.56],[.55,.74],[.28,.82],[0,.8]];function z1(n=40){let t=new Sr(ZI.map(([u,f])=>new me(u,f))).getPoints(Math.round(n*.7));t[0].x=0,t[t.length-1].x=0;let r=new ys(t,n),o=r.attributes.position,a=new z;for(let u=0;u<o.count;u++){a.fromBufferAttribute(o,u);let f=Math.atan2(a.z,a.x),d=1+.045*Math.sin(3*f+a.y*3.5)+.025*Math.sin(5*f-a.y*7);o.setXYZ(u,a.x*d,a.y,a.z*d)}return r.computeVertexNormals(),r}function O1(n=512){let e=document.createElement("canvas"),t=document.createElement("canvas");e.width=t.width=n,e.height=t.height=n;let r=e.getContext("2d"),o=t.getContext("2d"),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#F0605E"),a.addColorStop(.18,"#E0283F"),a.addColorStop(.65,"#C8102E"),a.addColorStop(1,"#9E0B24"),r.fillStyle=a,r.fillRect(0,0,n,n),o.fillStyle="rgb(128,128,128)",o.fillRect(0,0,n,n);let u=15,f=20,d=n/512;for(let g=0;g<u;g++){let b=n*(.08+.88*g/(u-1));for(let y=0;y<f;y++){let _=Math.sin(g*12.9898+y*78.233)*.5,w=(y+g%2*.5+_*.25)/f*n,x=S=>{r.fillStyle="rgba(110, 0, 20, 0.45)",r.beginPath(),r.ellipse(S,b,5*d,9*d,0,0,Math.PI*2),r.fill(),o.fillStyle="rgb(55,55,55)",o.beginPath(),o.ellipse(S,b,5*d,9*d,0,0,Math.PI*2),o.fill(),r.fillStyle="#F2D16B",r.beginPath(),r.ellipse(S,b-1.5*d,2*d,4.2*d,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(255,255,255,0.7)",r.beginPath(),r.ellipse(S-.6*d,b-3*d,.7*d,1.3*d,0,0,Math.PI*2),r.fill(),o.fillStyle="rgb(210,210,210)",o.beginPath(),o.ellipse(S,b-1.5*d,2*d,4.2*d,0,0,Math.PI*2),o.fill()};x(w),w<12*d&&x(w+n),w>n-12*d&&x(w-n)}}let h=new Wr(e);h.colorSpace=_n,h.anisotropy=4;let m=new Wr(t);return{map:h,bumpMap:m}}function ia(n,e,t){let r=n*.26,o=new nr;o.moveTo(0,0),o.bezierCurveTo(r,n*.2,r*1.1,n*.65,0,n),o.bezierCurveTo(-r*1.1,n*.65,-r,n*.2,0,0);let a=new ku(o,8),u=a.attributes.position;for(let f=0;f<u.count;f++){let d=u.getX(f),h=u.getY(f);u.setZ(f,Math.abs(d)*.55-(h/n)**2*.06)}return a.rotateX(-Math.PI/2-e),a.rotateY(t),a.computeVertexNormals(),a}function B1(){let n=[];for(let o=0;o<8;o++){let a=o/8*Math.PI*2+Math.sin(o*3.1)*.15,u=.72+Math.sin(o*7.7)*.08,f=.12+Math.cos(o*5.3)*.1;n.push(ia(u,f,a))}let t=new Xr(.025,.045,.3,8);t.translate(0,.15,0),t.rotateZ(.18),n.push(t);let r=Zr(n.map(o=>o.toNonIndexed()));return r.translate(0,.83,0),r}var JI=1.9;function QI(n,e){if(!e||!(n instanceof on)||n instanceof si)return n;let t=new si;return on.prototype.copy.call(t,n),t.clearcoat=.35,t.clearcoatRoughness=.3,t.sheen=.25,t.sheenColor=new Je("#ffb3b3"),t}function KI(n){for(let e of["position","normal","tangent"]){let t=n.getAttribute(e);if(!t||t.array instanceof Float32Array&&!t.isInterleavedBufferAttribute)continue;let r=t.itemSize,o=new Float32Array(t.count*r);for(let a=0;a<t.count;a++)o[a*r]=t.getX(a),r>1&&(o[a*r+1]=t.getY(a)),r>2&&(o[a*r+2]=t.getZ(a)),r>3&&(o[a*r+3]=t.getW(a));n.setAttribute(e,new vn(o,r))}return n}function Wk(n,e=[0,0,0],t=!1){n.updateMatrixWorld(!0);let r=new ct().makeRotationFromEuler(new ri(...e.map(ao.degToRad))),o=[];return n.traverse(a=>{let u=a;if(!u.isMesh)return;let f=KI(u.geometry.clone());f.applyMatrix4(u.matrixWorld).applyMatrix4(r);let d=Array.isArray(u.material)?u.material[0]:u.material;o.push({geometry:f,material:QI(d,t)})}),uc(o),o}function uc(n){let e=new zi;for(let u of n)u.geometry.computeBoundingBox(),e.union(u.geometry.boundingBox);let t=e.getSize(new z),r=e.getCenter(new z),o=JI/Math.max(t.x,t.y,t.z,1e-6),a=new ct().makeScale(o,o,o).multiply(new ct().makeTranslation(-r.x,-r.y,-r.z));for(let u of n)u.geometry.applyMatrix4(a),u.geometry.computeBoundingSphere()}function av(n,e){let{map:t,bumpMap:r}=O1(e?1024:512),o={map:t,bumpMap:r,bumpScale:2.5,roughness:.45},a=e?new si({...o,clearcoat:.45,clearcoatRoughness:.35,sheen:.4,sheenColor:new Je("#ff9a9a")}):new on(o),u=new on({color:"#3d8b40",roughness:.55,side:Ln}),f=[{geometry:z1(n),material:a},{geometry:B1(),material:u}];return uc(f),f}var Gi=fi(as(),1);function Er(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var _t=(n,e,t)=>e+n()*(t-e);var Tl=n=>Math.min(1,Math.max(0,n)),Jr=n=>n*n*(3-2*n),gi=(n,e,t)=>Jr(Tl((t-n)/(e-n))),V1=.43,jk=.1;function G1(n){let e=Er(424242),t=[];for(let r=0;r<n;r++){let o=r===0;t.push({p0:.2+_t(e,0,.06),p1:o?V1:_t(e,.41,.53),landR:o?0:_t(e,.9,3.4),landA:e()*Math.PI*2,surfaces:!o&&r%3===1})}return t}function Zk(n,e=8){return n.map((t,r)=>({x:Math.cos(t.landA)*t.landR,z:Math.sin(t.landA)*t.landR,start:t.p1,strength:r===0?1:.35})).sort((t,r)=>r.strength-t.strength||t.start-r.start).slice(0,e)}function Jk(n){let e=Tl((n-.22)/(V1+.03-.22));return ta*e*e}var Qk=n=>gi(.47,.6,n),W1=n=>gi(.46,.56,n);var Kk=n=>gi(.6,.665,n),H1={start:.625,hit:.64,stop:.785,end:.805},eF=n=>{let e=Tl((n-H1.hit)/(.795-H1.hit));return 1-(1-e)*(1-e)*.15-(1-e)*.85},X1=n=>gi(.825,.9,n),tF=n=>gi(.87,.925,n),q1=n=>Tl((n-.895)/.065);var Y1=11,eN=2.2,tN=1,nN=.35,$1=.03;function j1(n,e,t,r,o,a,u){let f=(na-n.z)/na,d=r*n.bobSpeed,h=Jr($b(t,"intro")),m=n.nx*o*f+(Math.cos(d*.61+n.phase)*.5+Math.sin(d*.27+n.phase*2.3)*.35)*n.bobAmount,g=n.ny*a*f+(Math.sin(d*.83+n.phase)*.8+Math.sin(d*.37+n.phase*1.7)*.35)*n.bobAmount+h*n.lift,b=n.z+Math.sin(d*.43+n.phase*1.3)*n.bobAmount*.6,y=e.p1-e.p0,_=Tl((t-e.p0)/y),w=Jr(_),x=Math.cos(e.landA)*e.landR,S=Math.sin(e.landA)*e.landR;u.x=m+(x-m)*w,u.y=g+(ta-g)*_*_,u.z=b+(S-b)*w,u.angle=r*n.spinSpeed+n.spinSpeed*(h*4+_*_*Y1),u.scale=n.scale;let E=t-e.p1;if(E>0){let I=2*(g-ta)/y,R=e.surfaces?tN:eN,D=R*(1-Math.exp(-I*E/R));if(u.angle+=n.spinSpeed*(2*Y1/y)*$1*(1-Math.exp(-E/$1)),e.surfaces){let N=gi(.012,.075,E),M=gi(0,.05,E),P=W1(t)*M,G=e.landA+E*(28*P+4*M),k=e.landR*(1-.25*P);u.x=Math.cos(G)*k,u.z=Math.sin(G)*k,u.y=ta-D*(1-N)+(Math.sin(r*1.4+n.phase)*.05-nN)*N,u.angle+=E*M*6*Math.sign(n.spinSpeed),u.scale*=1-gi(.615,.66,t)}else u.y=ta-D,u.scale*=1-gi(.015,.05,E)}return u}var Z1=n=>3.4*(1-Jr(n))*(1-n),J1=n=>gi(0,.3,n);function ho(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let r=new Wr(t);return r.colorSpace=_n,r.anisotropy=4,r}function lv(n){let e=n.getAttribute("position"),t=new Float32Array(e.count*2);for(let r=0;r<e.count;r++)t[r*2]=e.getX(r)/2+.5,t[r*2+1]=e.getY(r)/2+.5;return n.setAttribute("uv",new vn(t,2)),n}function Q1(n,e=1,t=0){let r=o=>o*e+t;return n.moveTo(0,r(.84)),n.bezierCurveTo(.38*e,r(.9),.8*e,r(.74),.76*e,r(.3)),n.bezierCurveTo(.72*e,r(-.25),.3*e,r(-.92),0,r(-.95)),n.bezierCurveTo(-.3*e,r(-.92),-.72*e,r(-.25),-.76*e,r(.3)),n.bezierCurveTo(-.8*e,r(.74),-.38*e,r(.9),0,r(.84)),n}function lF(n){let e=lv(new Go(Q1(new nr),{depth:.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.05,bevelSegments:4,curveSegments:24}));e.translate(0,0,-.08);let t=ho(512,(a,u)=>{let f=Er(31);a.fillStyle="#d3122b",a.fillRect(0,0,u,u),a.setTransform(u/2,0,0,-u/2,u/2,u/2);let d=(h,m,g,b)=>{a.filter=`blur(${b}px)`,a.fillStyle=g,a.beginPath(),Q1(a,h,m),a.fill()};d(.93,0,"#ee3a4b",6),d(.74,.02,"#fb7f86",14),d(.5,.06,"#ffc9c4",14),d(.3,.1,"#fff1ea",10),a.filter="blur(1.5px)",a.lineCap="round";for(let h=0;h<46;h++){let m=h/46*Math.PI*2+_t(f,-.04,.04),[g,b]=[Math.cos(m),Math.sin(m)],y=_t(f,.6,.7);a.strokeStyle=`rgba(255,236,228,${_t(f,.25,.6)})`,a.lineWidth=_t(f,.008,.02),a.beginPath(),a.moveTo(g*.2,.08+b*.32),a.lineTo(g*y*.9,.02+b*y*1.05),a.stroke()}a.filter="none"}),r=n?new si({map:t,roughness:.35,clearcoat:.6,clearcoatRoughness:.2}):new on({map:t,roughness:.35}),o=new on({color:"#c90f26",roughness:.35});return{geometry:e,material:[r,o]}}function uF(n=!1){let e=new nr,t=n?24:11,r=n?0:.06,o=(d,h)=>{let m=h/t,g=Math.sin(Math.PI*Math.pow(m,.8))*(n?.34:.62);return new me(d*g,-.95+m*1.9)};e.moveTo(0,-.95);for(let d=1;d<=t;d++){let h=o(1,d);d<t&&e.lineTo(h.x+r,h.y+r*.8),e.lineTo(h.x,h.y)}for(let d=t-1;d>=1;d--){let h=o(-1,d);e.lineTo(h.x,h.y),e.lineTo(h.x-r,h.y+r*.8)}let a=ho(512,(d,h)=>{d.setTransform(h/2,0,0,-h/2,h/2,h/2);let m=new Path2D;e.getPoints().forEach((b,y)=>y?m.lineTo(b.x,b.y):m.moveTo(b.x,b.y)),m.closePath(),d.save(),d.clip(m);let g=d.createLinearGradient(-.6,0,.6,0);g.addColorStop(0,"#2f8a35"),g.addColorStop(.5,"#5cb947"),g.addColorStop(1,"#277a30"),d.fillStyle=g,d.fillRect(-1,-1,2,2),d.lineCap="round";for(let[b,y,_]of[["rgba(18,78,28,.55)",-.018,.026],["rgba(196,232,150,.9)",0,.014]]){d.strokeStyle=b,d.lineWidth=_*1.8,d.beginPath(),d.moveTo(0,-1+y),d.lineTo(0,.9+y),d.stroke(),d.lineWidth=_;for(let w=0;w<8;w++){let x=-.78+w*.19;for(let S of[-1,1])d.beginPath(),d.moveTo(0,x+y),d.quadraticCurveTo(S*.3,x+.1+y,S*.62,x+.34+y),d.stroke()}}d.restore()}),u=new bs(2,2,12,16),f=u.getAttribute("position");for(let d=0;d<f.count;d++){let[h,m]=[f.getX(d),f.getY(d)];f.setZ(d,Math.abs(h)*.4-m*m*.32+Math.sin(m*7)*Math.abs(h)*.07)}return u.computeVertexNormals(),{geometry:u,material:new on({map:a,alphaTest:.5,side:Ln,roughness:.45})}}var ra=Math.PI*2;function Fh(n,e,t=.4){return n?new si({...e,clearcoat:t,clearcoatRoughness:.3}):new on(e)}var K1=n=>new on({color:n,roughness:.5,side:Ln});function eM(n,e){let t=ho(512,(u,f)=>{let d=Er(12);u.fillStyle="#909090",u.fillRect(0,0,f,f);for(let h=0;h<2600;h++)u.fillStyle=`rgba(40,40,40,${_t(d,.15,.5)})`,u.beginPath(),u.ellipse(d()*f,d()*f,_t(d,1,2),_t(d,2,3.6),0,0,ra),u.fill()});t.colorSpace=sr;let r=[0,1,2,3,4].map(u=>ia(.2,.1,u/5*ra)),o=ia(.75,.2,.7),a=new Xr(.035,.05,.14,8).translate(0,.05,0);return[{geometry:new qr(.95,n,Math.round(n*.7)).scale(1,.94,1),material:Fh(e,{color:"#ff8605",bumpMap:t,bumpScale:1.6,roughness:.42})},{geometry:Zr([...r,o,a].map(u=>u.toNonIndexed())).translate(0,.9,0),material:K1("#3f8f37")}]}function tM(n){let e=ho(512,(o,a)=>{o.translate(a/2,a/2),o.scale(a/2,a/2);let u=(h,m)=>{o.fillStyle=m,o.beginPath(),o.arc(0,0,h,0,ra),o.fill()};u(1.02,"#ff8a00"),u(.93,"#ffe9bd");let f=Er(4),d=10;for(let h=0;h<d;h++){o.save(),o.rotate(h/d*ra);let m=Math.PI/d-.045,g=new Path2D;g.moveTo(.09,0),g.lineTo(Math.cos(m)*.8,Math.sin(m)*.8),g.quadraticCurveTo(.9,0,Math.cos(m)*.8,-Math.sin(m)*.8),g.closePath(),o.lineJoin="round",o.lineWidth=.05;let b=o.createLinearGradient(.05,0,.86,0);b.addColorStop(0,"#ffc04a"),b.addColorStop(.5,"#ff9d16"),b.addColorStop(1,"#ff8a08"),o.fillStyle=o.strokeStyle=b,o.fill(g),o.stroke(g),o.clip(g);for(let y=0;y<34;y++){let _=_t(f,.2,.84);o.fillStyle=y%2?"rgba(255,222,130,.42)":"rgba(240,105,0,.26)",o.beginPath(),o.ellipse(_,_t(f,-.26,.26)*_,.075,.017,_t(f,-.25,.25),0,ra),o.fill()}o.restore()}u(.05,"#fff0cc")}),t=Fh(n,{map:e,roughness:.28,emissive:"#ff9a1a",emissiveMap:e,emissiveIntensity:.18},.7),r=new on({color:"#ff8605",roughness:.45});return{geometry:new Xr(.95,.95,.17,56).rotateX(Math.PI/2),material:[r,t,t]}}function nM(n,e){let t=e?1024:512,[r,o]=[11,8],a=(g,b,y)=>{let[_,w]=[b/r,b/o];for(let x=-1;x<=o*2+1;x++)for(let S=-1;S<=r;S++)g.save(),g.translate((S+(x%2?.5:0)+.5)*_,x/2*w),g.beginPath(),g.moveTo(0,-w/2),g.lineTo(_/2,0),g.lineTo(0,w/2),g.lineTo(-_/2,0),g.closePath(),g.clip(),y(_,w),g.restore()},u=ho(t,(g,b)=>a(g,b,(y,_)=>{let w=g.createRadialGradient(0,_*.06,0,0,0,_*.5);w.addColorStop(0,"#ffd24a"),w.addColorStop(.45,"#f3a51f"),w.addColorStop(.8,"#c9741a"),w.addColorStop(1,"#6d5a1c"),g.fillStyle=w,g.fillRect(-y,-_,y*2,_*2),g.fillStyle="#8a4d14",g.beginPath(),g.moveTo(-y*.09,_*.05),g.quadraticCurveTo(0,_*.12,y*.09,_*.05),g.lineTo(0,-_*.17),g.fill()})),f=ho(512,(g,b)=>a(g,b,(y,_)=>{let w=g.createRadialGradient(0,0,0,0,0,_*.46);w.addColorStop(0,"#fff"),w.addColorStop(1,"#000"),g.fillStyle=w,g.fillRect(-y,-_,y*2,_*2)}));f.colorSpace=sr;let d=[[0,-.95],[.24,-.93],[.42,-.78],[.51,-.5],[.53,-.2],[.49,.1],[.36,.32],[.16,.41],[0,.42]],h=new Sr(d.map(([g,b])=>new me(g,b))).getPoints(Math.round(n*.7));h[0].x=h[h.length-1].x=0;let m=[];for(let[g,b,y,_]of[[9,.44,.45,.36],[8,.58,.85,.38],[6,.7,1.2,.4],[3,.74,1.42,.4]])for(let w=0;w<g;w++)m.push(ia(b,-y,w/g*ra+g).translate(0,_,0));return[{geometry:new ys(h,n),material:Fh(e,{map:u,bumpMap:f,bumpScale:7,roughness:.5},.2)},{geometry:Zr(m.map(g=>g.toNonIndexed())),material:K1("#3d8a4a")}]}function iM(n){let[e,t,r]=[-.92,1.62,.52],o=new nr;o.moveTo(0,e),o.lineTo(Math.cos(Math.PI/2-r)*t,e+Math.sin(Math.PI/2-r)*t),o.absarc(0,e,t,Math.PI/2-r,Math.PI/2+r,!1),o.closePath();let a=lv(new Go(o,{depth:.26,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2,curveSegments:28})),u=ho(512,(g,b)=>{g.setTransform(b/2,0,0,-b/2,b/2,b/2);let y=g.createRadialGradient(0,e,0,0,e,t+.04);for(let[_,w]of[[0,"#ff5a5f"],[.55,"#f23a48"],[.8,"#f4525a"],[.86,"#ffc2b4"],[.9,"#f4f7d2"],[.945,"#a9d56e"],[.97,"#2f7d32"],[1,"#1f5f28"]])y.addColorStop(_,w);g.fillStyle=y,g.fillRect(-1,-1,2,2);for(let[_,w]of[[.62,3],[.9,4],[1.16,5]])for(let x=0;x<w;x++){let S=Math.PI/2+((x+.5)/w-.5)*r*1.7;g.save(),g.translate(Math.cos(S)*_,e+Math.sin(S)*_),g.rotate(S-Math.PI/2),g.fillStyle="#2a1512",g.beginPath(),g.ellipse(0,0,.028,.055,0,0,ra),g.fill(),g.restore()}}),f=a.getAttribute("position"),d=new Float32Array(f.count*3),[h,m]=[new Je("#2b7a30"),new Je("#ee3c49")];for(let g=0;g<f.count;g++)(Math.hypot(f.getX(g),f.getY(g)-e)>t-.06?h:m).toArray(d,g*3);return a.setAttribute("color",new vn(d,3)),[{geometry:a,material:[Fh(n,{map:u,roughness:.35},.5),new on({vertexColors:!0,roughness:.45})]}]}var cc=new z;function ar(n,e,t,r,o,a){let u=2*Math.PI*o/4,f=Math.max(a-2*o,0),d=Math.PI/4;cc.copy(e),cc[r]=0,cc.normalize();let h=.5*u/(u+f),m=1-cc.angleTo(n)/d;return Math.sign(cc[t])===1?m*h:f/(u+f)+h+h*(1-m)}var Uh=class n extends to{constructor(e=1,t=1,r=1,o=2,a=.1){let u=o*2+1;if(a=Math.min(e/2,t/2,r/2,a),super(1,1,1,u,u,u),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:r,segments:o,radius:a},u===1)return;let f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;let d=new z,h=new z,m=new z(e,t,r).divideScalar(2).subScalar(a),g=this.attributes.position.array,b=this.attributes.normal.array,y=this.attributes.uv.array,_=g.length/6,w=new z,x=.5/u;for(let S=0,E=0;S<g.length;S+=3,E+=2)switch(d.fromArray(g,S),h.copy(d),h.x-=Math.sign(h.x)*x,h.y-=Math.sign(h.y)*x,h.z-=Math.sign(h.z)*x,h.normalize(),g[S+0]=m.x*Math.sign(d.x)+h.x*a,g[S+1]=m.y*Math.sign(d.y)+h.y*a,g[S+2]=m.z*Math.sign(d.z)+h.z*a,b[S+0]=h.x,b[S+1]=h.y,b[S+2]=h.z,Math.floor(S/_)){case 0:w.set(1,0,0),y[E+0]=ar(w,h,"z","y",a,r),y[E+1]=1-ar(w,h,"y","z",a,t);break;case 1:w.set(-1,0,0),y[E+0]=1-ar(w,h,"z","y",a,r),y[E+1]=1-ar(w,h,"y","z",a,t);break;case 2:w.set(0,1,0),y[E+0]=1-ar(w,h,"x","z",a,e),y[E+1]=ar(w,h,"z","x",a,r);break;case 3:w.set(0,-1,0),y[E+0]=1-ar(w,h,"x","z",a,e),y[E+1]=1-ar(w,h,"z","x",a,r);break;case 4:w.set(0,0,1),y[E+0]=1-ar(w,h,"x","y",a,e),y[E+1]=1-ar(w,h,"y","x",a,t);break;case 5:w.set(0,0,-1),y[E+0]=ar(w,h,"x","y",a,e),y[E+1]=1-ar(w,h,"y","x",a,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var iN=[[0,-1],[.2,-.95],[.42,-.79],[.6,-.5],[.7,-.14],[.73,.2],[.67,.52],[.5,.77],[.26,.9],[0,.9]];function rN(n){let e=new Sr(iN.map(([d,h])=>new me(d,h))).getPoints(Math.round(n*.8));e[0].x=e[e.length-1].x=0;let t=new ys(e,n),r=t.attributes.position;for(let d=0;d<r.count;d++){let[h,m,g]=[r.getX(d),r.getY(d),r.getZ(d)],b=Math.max(0,-m-.2);r.setXYZ(d,h+.1-.2*m*m+b*b*.42,m+h*.13*Math.max(0,m),g*.84)}t.computeVertexNormals();let o=t.attributes.normal,a=e.length,u=n*a,f=new z;for(let d=0;d<a;d++)f.set(o.getX(d)+o.getX(u+d),o.getY(d)+o.getY(u+d),o.getZ(d)+o.getZ(u+d)).normalize(),o.setXYZ(d,f.x,f.y,f.z),o.setXYZ(u+d,f.x,f.y,f.z);return t}function sN(n,e,t){let r=document.createElement("canvas");r.width=r.height=n;let o=r.getContext("2d"),a=Er(e),u=o.createLinearGradient(0,0,0,n);u.addColorStop(0,"#f28a1c"),u.addColorStop(.3,"#fb9d14"),u.addColorStop(.7,"#ffb01c"),u.addColorStop(1,"#e9b32a"),o.fillStyle=u,o.fillRect(0,0,n,n);let f=(h,m,g,b)=>{for(let y of[-n,0,n]){let _=o.createRadialGradient(h+y,m,0,h+y,m,g);_.addColorStop(0,b),_.addColorStop(1,b.replace(/[\d.]+\)$/,"0)")),o.fillStyle=_,o.fillRect(0,0,n,n)}};f(n*.3,n*.16,n*.46,`rgba(214, 38, 22, ${t})`),f(n*.48,n*.3,n*.32,`rgba(226, 62, 24, ${t*.7})`),f(n*.85,n*.62,n*.3,"rgba(150, 170, 40, 0.38)");for(let h=0;h<26;h++)f(a()*n,a()*n,n*_t(a,.04,.1),h%2?"rgba(255, 205, 70, 0.16)":"rgba(205, 85, 15, 0.12)");for(let h=0;h<620;h++)o.fillStyle=`rgba(255, 236, 170, ${_t(a,.25,.6)})`,o.beginPath(),o.ellipse(a()*n,a()*n,n*.0014,n*_t(a,.002,.0034),0,0,Math.PI*2),o.fill();let d=new Wr(r);return d.colorSpace=_n,d.anisotropy=4,d}function fc(n,e){let t=new Je(e),r=n.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)t.toArray(o,a*3);return n.setAttribute("color",new vn(o,3)),n}function oN(){let n=new Xr(.03,.055,.24,8).translate(0,.1,0).rotateZ(-.2),e=ia(.95,.32,.9).translate(0,.12,0);return Zr([fc(n.toNonIndexed(),"#6b4a24"),fc(e.toNonIndexed(),"#3b8f35")]).translate(-.04,.88,0)}function Oh(n,e,t,r){let o=sN(e?1024:512,t,r),a=e?new si({map:o,roughness:.42,clearcoat:.35,clearcoatRoughness:.4,sheen:.3,sheenColor:new Je("#ffd27a")}):new on({map:o,roughness:.45});return[{geometry:rN(n),material:a},{geometry:oN(),material:new on({vertexColors:!0,roughness:.55,side:Ln})}]}function rM(n){let e={vertexColors:!0,roughness:.3,emissive:"#ffa000",emissiveIntensity:.22};return n?new si({...e,clearcoat:.7,clearcoatRoughness:.18}):new on(e)}var sM=()=>new on({color:"#f08a18",roughness:.45,side:Ln});function zh(n,e,t,r){let o=new bs(1,1,n,e),a=o.attributes.position,u=new Float32Array(a.count*3);for(let f=0,d=0;f<=e;f++)for(let h=0;h<=n;h++,d++)a.setXYZ(d,...t(h/n,f/e)),r?.(h/n,f/e).toArray(u,d*3);return r&&o.setAttribute("color",new vn(u,3)),o.computeVertexNormals(),o}function oM(n){let t=(m,g,b)=>{let y=.04+b*(Math.PI-.08),_=Math.sin(y)*(.24+.76*m);return[_*Math.cos(g)*.78,Math.cos(y),_*Math.sin(g)*.78]},[r,o,a,u]=[new Je("#ffa31a"),new Je("#ffc235"),new Je("#ffe07a"),new Je],f=(m,g)=>(u.lerpColors(r,o,Math.min(1,m*1.5)),m>.82&&u.lerp(a,(m-.82)/.18),u.multiplyScalar(.96+.04*Math.sin(g*70+m*9))),d=Zr([zh(14,40,(m,g)=>t(m,.62,g),f),zh(14,40,(m,g)=>t(1-m,-.62,g),(m,g)=>f(1-m,g)),zh(8,40,(m,g)=>t(0,-.62+m*2*.62,g),(m,g)=>f(0,g))]),h=rM(n);return h.side=Ln,[{geometry:d,material:h},{geometry:zh(16,40,(m,g)=>t(1,.62-m*2*.62,g)),material:sM()}]}function xF(n){let e=(m,g)=>.3*(1-(m/.85)**2-(g/1.15)**2),t=[fc(new qr(1,32,20).scale(.75,1,.2).translate(0,0,.03).toNonIndexed(),"#f99c12")],[r,o,a,u]=[new ct,new Jn,new z(0,0,1),new z],f=.265,d=["#ffbb2b","#ffc438","#ffcd48"];for(let m=-2;m<=2;m++)for(let g=-3;g<=3;g++){let[b,y]=[m*f,g*f],_=(b/.74)**2+(y/.98)**2;if(_>.98)continue;let w=.225*(1-.22*_);u.set(b*.75,y*.5,1).normalize(),r.compose(new z(b*1.02,y,e(b,y)+.02),o.setFromUnitVectors(a,u),new z(1,1,1));let x=new Uh(w,w,.36,n?2:1,.045);t.push(fc((x.index?x.toNonIndexed():x).applyMatrix4(r),d[(m*2+g+9)%3]))}let h=fc(new qr(1,32,20).scale(.83,1.08,.2).translate(0,0,-.07).toNonIndexed(),"#ffffff");for(let m of[...t,h])m.clearGroups();return{geometry:Zr([Zr(t),h],!0),material:[rM(n),sM()]}}var aN=n=>({angle:.5,distance:n?16:11.5,lookY:lc+(n?1:2.1)}),aM=Math.tan(17.5*Math.PI/180),Yt=(n,e,t,r)=>({x:n,y:e,z:t,size:r}),lM={landscape:{berries:[Yt(-.55,.42,1,.5),Yt(.62,.3,.6,.42),Yt(-.3,.52,-1.5,.3),Yt(.86,.5,-1,.34)],slices:[Yt(.36,.5,1.2,.56),Yt(-.33,.02,1,.5),Yt(-.84,.12,-.5,.46)],leaves:[Yt(-.8,.5,0,.5),Yt(.4,-.32,1,.55),Yt(.84,0,.5,.6),Yt(-.2,-.62,1.2,.42),Yt(-.5,-.06,-1,.4)]},portrait:{berries:[Yt(-.72,.5,1,.5),Yt(.76,.24,.6,.44)],slices:[Yt(.66,.56,1,.6),Yt(-.76,.06,1,.5)],leaves:[Yt(-.42,.58,-1,.4),Yt(.8,-.06,.5,.55),Yt(-.72,-.2,.5,.5)]}},TF={landscape:{slices:[Yt(-.7,-.26,.8,.36),Yt(.68,-.24,.6,.38),Yt(.4,.62,-1,.42)],leaves:[Yt(-.4,-.8,0,.5),Yt(.74,.02,-1,.5),Yt(-.9,.3,-1,.5),Yt(.2,.08,-2,.4)]},portrait:{slices:[Yt(.72,.07,.5,.26),Yt(-.86,-.04,0,.22)],leaves:[Yt(-.68,.07,0,.26),Yt(.84,-.58,0,.24)]}};function uM(n,e,t){let r=e*2.4;n.x+=Math.sin(t*.37+r)*.07,n.y+=Math.sin(t*.52+r*1.7)*.1,n.angle=r+t*(e%2?.16:-.13),n.tilt=Math.sin(t*.33+r)*.35}function AF(n,e,t,r,o,a){let u=aM*(na-n.z);return a.x=n.x*u*o,a.y=n.y*u+gi(0,.24,t)*.5,a.z=n.z,a.scale=n.size*(1-gi(.27,.36,t)),uM(a,e,r),a}function cM(n,e,t,r,o,a){let u=aN(o<.9),f=gi(.84+e%5*.008,.95+e%5*.008,t),d=aM*(u.distance-n.z),h=.35+.65*f,m=n.x*d*o*h,g=Math.cos(u.angle),b=Math.sin(u.angle);a.x=m,a.y=u.lookY+n.y*d*h,a.z=n.z,a.scale=n.size*f,uM(a,e,r);let y=a.x;return a.x=y*g+a.z*b,a.z=a.z*g-y*b,a}var cv=.05,Al=.3,Vi=fo.height;function Rl(n){let e=ao.clamp(n/Vi,0,1);return fo.bottomRadius+(fo.topRadius-fo.bottomRadius)*Math.pow(e,1.35)}var Bh=n=>Rl(n)-cv,uv=Al,PF=Al+(Vi-Al)*fo.fillTo;function IF(n=32){let e=[];e.push(new me(0,0));for(let t=0;t<=4;t++){let r=-Math.PI/2*(1-t/4);e.push(new me(Rl(0)-.06+Math.cos(r)*.06,.06+Math.sin(r)*.06))}for(let t=1;t<=n;t++){let r=.06+(Vi-.06)*t/n;e.push(new me(Rl(r),r))}for(let t=1;t<6;t++){let r=Math.PI*t/6;e.push(new me(Rl(Vi)-cv/2+Math.cos(r)*cv/2,Vi+Math.sin(r)*.025))}for(let t=n;t>=0;t--){let r=Al+(Vi-Al)*t/n;e.push(new me(Bh(r),r))}return e.push(new me(0,Al)),e}function NF(n=24){let e=[new me(0,uv+.005)];for(let t=0;t<=n;t++){let r=uv+.005+(Vi-uv)*t/n;e.push(new me(Bh(r)-.008,r))}return e}var po=fi(as(),1);var dc=fi(Qo(),1),lN=3.2,Cl=28,Hh=.95,fv=Vi-.1,uN=n=>1+.16*Math.cos(n*8);function fM(n){let e=Jr(Math.min(1,n/.025)),t=Math.sqrt(Math.max(0,1-Jr(Math.max(0,(n-.86)/.14))));return .21*(1-.55*n)*e*t}function cN(n){let e=Bh(Vi)-.12,t=[];for(let m=0;m<=240;m++){let g=m/240,b=g*lN*Math.PI*2,y=e*Math.pow(1-g,.85)+.015,_=g*Hh*.88+Math.pow(Math.max(0,g-.9)/.1,2)*Hh*.12;t.push(new z(Math.cos(b)*y,_,Math.sin(b)*y))}let r=new ul(t),o=r.computeFrenetFrames(n,!1),a=[],u=[],f=new z,d=new z;for(let m=0;m<=n;m++){let g=m/n;r.getPointAt(g,f);let b=o.normals[m],y=o.binormals[m],_=fM(g);for(let w=0;w<=Cl;w++){let x=w/Cl*Math.PI*2+g*7,S=_*uN(x-g*7);d.copy(f).addScaledVector(b,Math.cos(x)*S).addScaledVector(y,Math.sin(x)*S),a.push(d.x,d.y,d.z)}}for(let m=0;m<n;m++)for(let g=0;g<Cl;g++){let b=m*(Cl+1)+g,y=b+Cl+1;u.push(b,y,b+1,y,y+1,b+1)}let h=new wn;return h.setAttribute("position",new Dt(a,3)),h.setIndex(u),h.computeVertexNormals(),{geometry:h,curve:r}}function fN({settings:n}){let e=n.creamSteps,{geometry:t,curve:r}=(0,po.useMemo)(()=>cN(e),[e]),o=(0,po.useRef)(null),a=(0,po.useRef)(null),u=(0,po.useMemo)(()=>{let h=new Je(fo.cream),m=n.physicalMaterials?new si({color:h,roughness:.55,sheen:1,sheenColor:new Je("#ffffff"),sheenRoughness:.45,clearcoat:.15}):new on({color:h,roughness:.6});return m.emissive=new Je("#fff3e6").multiplyScalar(.12),m},[n.physicalMaterials]),f=(0,po.useMemo)(()=>new qr(1,20,14),[]),d=(0,po.useMemo)(()=>new z,[]);return ac(()=>{let h=X1(Fa.current),m=Math.floor(h*e);if(t.setDrawRange(0,m*Cl*6),o.current&&(o.current.visible=m>0),a.current){let g=m/e;a.current.visible=h>0&&h<1,r.getPointAt(Math.min(g,1),d),a.current.position.copy(d),a.current.scale.setScalar(Math.max(fM(g)*1.02,.001))}}),(0,dc.jsxs)("group",{position:[0,fv,0],children:[(0,dc.jsx)("mesh",{ref:o,geometry:t,material:u,visible:!1}),(0,dc.jsx)("mesh",{ref:a,geometry:f,material:u,visible:!1})]})}var lr=fi(Qo(),1);function dN(n,e,t){let r=Er(20261213),o=[];for(let a=0;a<n;a++){let u=a>=e,f=a%5===0?"near":a%3===0?"far":"mid",d=f==="near"?_t(r,1.5,3):f==="far"?_t(r,-6,-3):_t(r,-2.5,.5),h=_t(r,-1.05,1.05),m=_t(r,-1,1);if(t){m=a%2===0?_t(r,.5,.76):_t(r,-.72,-.52);let y=Math.ceil(n/2);h=-1+(Math.floor(a/2)+a%2*.5+.5)/y*2+_t(r,-.12,.12)}else Math.abs(h)<.62&&Math.abs(m)<.8&&(h=Math.sign(h||1)*_t(r,.66,1.05));let g=new Jn().setFromEuler(new ri(_t(r,-.9,.9),_t(r,0,Math.PI*2),_t(r,-.9,.9))),b=(t?.75:1)*(u?.45:1);o.push({nx:h,ny:m,z:d,scale:b*(f==="near"?_t(r,.34,.42):f==="far"?_t(r,.32,.42):_t(r,.26,.36)),tilt:g,spinAxis:new z(_t(r,-1,1),_t(r,.4,1),_t(r,-1,1)).normalize(),spinSpeed:_t(r,.12,.35)*(r()>.5?1:-1),bobSpeed:_t(r,.4,.8),bobAmount:_t(r,.08,.2),phase:r()*Math.PI*2,lift:_t(r,.3,.9)})}return o}var hN=new Jn().setFromEuler(As.cream?new ri(.25,.6,-.3):new ri(0,.5,.2)),dv=As.cream?new z(.05,lc+fv+Hh-.05,.08):new z(-Math.cos(.5),0,Math.sin(.5)).multiplyScalar(Rl(Vi)+.1).setY(lc+Vi+.08),pN=new z(0,1,0),mN=As.cream?.36:.52,dM=Math.tan(ao.degToRad(35/2))*na;function hv({variants:n,count:e,pieces:t,garnish:r=0,flat:o=[]}){let a=nv(y=>y.size.width/y.size.height),u=a<.9,f=e+t,d=(0,Gi.useMemo)(()=>dN(f,e,u),[f,e,u]),h=(0,Gi.useMemo)(()=>G1(f),[f]),m=n.map((y,_)=>d.filter((w,x)=>x%n.length===_).length+(_===r?1:0)),g=(0,Gi.useRef)([]),b=(0,Gi.useMemo)(()=>({m:new ct,p:new z,q:new Jn,spin:new Jn,e:new ri,s:new z,pose:{x:0,y:0,z:0,angle:0,scale:0},around:{x:0,y:0,z:0,scale:0,angle:0,tilt:0}}),[]);return ac(()=>{let y=Fa.time,_=Fa.current,w=n.length,x=lM[u?"portrait":"landscape"].berries;for(let E=0;E<d.length;E++){let I=d[E],R=_>.8&&E<x.length&&!Fa.capture?cM(x[E],E+20,_,y,a,b.around):j1(I,h[E],_,y,dM*a,dM,b.pose);b.spin.setFromAxisAngle(I.spinAxis,R.angle),o.includes(E%w)?b.q.setFromEuler(b.e.set(Math.sin(R.angle+E)*.35,(_>.8?.5:0)+Math.sin(R.angle*.8+E*2)*.6,I.phase+R.angle*.4)):b.q.copy(I.tilt).multiply(b.spin),b.m.compose(b.p.set(R.x,R.y,R.z),b.q,b.s.setScalar(R.scale));let D=g.current[E%w];if(D)for(let N of D)N?.setMatrixAt(Math.floor(E/w),b.m)}let S=q1(_);b.spin.setFromAxisAngle(pN,(1-Jr(S))*2.2+(As.cream?Math.sin(y*.6)*.05:0)),b.q.copy(hN).multiply(b.spin),b.m.compose(b.p.set(dv.x,dv.y+Z1(S),dv.z),b.q,b.s.setScalar(mN*J1(S)));for(let E of g.current[r]??[])E?.setMatrixAt(m[r]-1,b.m);for(let E of g.current)for(let I of E??[])I&&(I.instanceMatrix.needsUpdate=!0)}),(0,lr.jsx)("group",{children:n.map((y,_)=>y.map((w,x)=>(0,lr.jsx)("instancedMesh",{ref:S=>{(g.current[_]??=[])[x]=S},args:[w.geometry,w.material,m[_]],frustumCulled:!1},`${_}-${x}-${w.geometry.uuid}`)))})}function hM({settings:n}){let e=(0,Gi.useMemo)(()=>[av(n.detail,n.physicalMaterials)],[n.detail,n.physicalMaterials]);return(0,lr.jsx)(hv,{variants:e,count:n.strawberries,pieces:n.pieces})}function gN({settings:n}){let e=(0,Gi.useMemo)(()=>{let{detail:t,physicalMaterials:r}=n,o=[Oh(t,r,5,.85),Oh(t,r,9,.45),oM(r)];return o.forEach(uc),o},[n]);return(0,lr.jsx)(hv,{variants:e,count:n.strawberries,pieces:n.pieces,garnish:2})}var vN=[2,5];function yN({settings:n}){let e=(0,Gi.useMemo)(()=>{let{detail:t,physicalMaterials:r}=n,o=[eM(t,r),nM(t,r),iM(r),av(t,r),Oh(t,r,5,.85),[tM(r)]];return o.forEach(uc),o},[n]);return(0,lr.jsx)(hv,{variants:e,count:n.strawberries,pieces:n.pieces,garnish:5,flat:vN})}var bN=(0,Gi.lazy)(()=>import("./ModelBerries-CLFRIMUO.js"));function _N({settings:n}){return kh==="mixed"?(0,lr.jsx)(yN,{settings:n}):kh==="mango"?(0,lr.jsx)(gN,{settings:n}):F1.length===0?(0,lr.jsx)(hM,{settings:n}):(0,lr.jsx)(Gi.Suspense,{fallback:(0,lr.jsx)(hM,{settings:n}),children:(0,lr.jsx)(bN,{settings:n})})}export{as as a,so as b,pi as c,Ln as d,sS as e,fS as f,Vg as g,jg as h,$f as i,Or as j,jf as k,Vn as l,TS as m,Vu as n,hi as o,Ad as p,xs as q,Mr as r,vu as s,Zf as t,RS as u,CS as v,PS as w,_n as x,hT as y,ao as z,me as A,Jn as B,z as C,ii as D,jt as E,ct as F,ri as G,Nn as H,zo as I,Je as J,Su as K,zi as L,vn as M,tr as N,wn as O,ed as P,td as Q,Gr as R,nd as S,Oi as T,ag as U,id as V,lg as W,al as X,ug as Y,sd as Z,wu as _,cg as $,fg as aa,ld as ba,hg as ca,Wr as da,pg as ea,Xr as fa,Sr as ga,ys as ha,bs as ia,bg as ja,qr as ka,on as la,si as ma,no as na,fl as oa,dl as pa,Uu as qa,_g as ra,ZS as sa,io as ta,xg as ua,Mg as va,Zn as wa,Eg as xa,Ag as ya,Xo as za,Cg as Aa,Pg as Ba,Ig as Ca,Ng as Da,pl as Ea,sn as Fa,Ju as Ga,Qo as Ha,nv as Ia,ac as Ja,iv as Ka,DI as La,WI as Ma,kh as Na,As as Oa,jI as Pa,ta as Qa,fo as Ra,lc as Sa,na as Ta,Er as Ua,_t as Va,Tl as Wa,Jr as Xa,gi as Ya,V1 as Za,jk as _a,G1 as $a,Zk as ab,Jk as bb,Qk as cb,W1 as db,Kk as eb,H1 as fb,eF as gb,tF as hb,aN as ib,lM as jb,TF as kb,AF as lb,cM as mb,F1 as nb,lF as ob,uF as pb,tM as qb,xF as rb,Wk as sb,Al as tb,Rl as ub,Bh as vb,uv as wb,PF as xb,IF as yb,NF as zb,fN as Ab,hv as Bb,_N as Cb};
