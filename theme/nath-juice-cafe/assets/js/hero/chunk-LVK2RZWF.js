import{a as Vr,b as di,f as n_,h as Ua}from"./chunk-GNWUACAG.js";var m_=Vr(vt=>{"use strict";var Im=Symbol.for("react.transitional.element"),aT=Symbol.for("react.portal"),lT=Symbol.for("react.fragment"),uT=Symbol.for("react.strict_mode"),cT=Symbol.for("react.profiler"),fT=Symbol.for("react.consumer"),dT=Symbol.for("react.context"),hT=Symbol.for("react.forward_ref"),pT=Symbol.for("react.suspense"),mT=Symbol.for("react.memo"),a_=Symbol.for("react.lazy"),gT=Symbol.for("react.activity"),vT=Symbol.for("react.view_transition"),i_=Symbol.iterator;function yT(n){return n===null||typeof n!="object"?null:(n=i_&&n[i_]||n["@@iterator"],typeof n=="function"?n:null)}var l_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},u_=Object.assign,c_={};function Oa(n,e,t){this.props=n,this.context=e,this.refs=c_,this.updater=t||l_}Oa.prototype.isReactComponent={};Oa.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Oa.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function f_(){}f_.prototype=Oa.prototype;function Nm(n,e,t){this.props=n,this.context=e,this.refs=c_,this.updater=t||l_}var Lm=Nm.prototype=new f_;Lm.constructor=Nm;u_(Lm,Oa.prototype);Lm.isPureReactComponent=!0;var r_=Array.isArray;function Pm(){}var nn={H:null,A:null,T:null,S:null},d_=Object.prototype.hasOwnProperty;function km(n,e,t){var r=t.ref;return{$$typeof:Im,type:n,key:e,ref:r!==void 0?r:null,props:t}}function bT(n,e){return km(n.type,e,n.props)}function Dm(n){return typeof n=="object"&&n!==null&&n.$$typeof===Im}function _T(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var s_=/\/+/g;function Cm(n,e){return typeof n=="object"&&n!==null&&n.key!=null?_T(""+n.key):e.toString(36)}function ST(n){switch(n.status){case"fulfilled":return n.value;case"rejected":throw n.reason;default:switch(typeof n.status=="string"?n.then(Pm,Pm):(n.status="pending",n.then(function(e){n.status==="pending"&&(n.status="fulfilled",n.value=e)},function(e){n.status==="pending"&&(n.status="rejected",n.reason=e)})),n.status){case"fulfilled":return n.value;case"rejected":throw n.reason}}throw n}function za(n,e,t,r,o){var a=typeof n;(a==="undefined"||a==="boolean")&&(n=null);var u=!1;if(n===null)u=!0;else switch(a){case"bigint":case"string":case"number":u=!0;break;case"object":switch(n.$$typeof){case Im:case aT:u=!0;break;case a_:return u=n._init,za(u(n._payload),e,t,r,o)}}if(u)return o=o(n),u=r===""?"."+Cm(n,0):r,r_(o)?(t="",u!=null&&(t=u.replace(s_,"$&/")+"/"),za(o,e,t,"",function(h){return h})):o!=null&&(Dm(o)&&(o=bT(o,t+(o.key==null||n&&n.key===o.key?"":(""+o.key).replace(s_,"$&/")+"/")+u)),e.push(o)),1;u=0;var f=r===""?".":r+":";if(r_(n))for(var d=0;d<n.length;d++)r=n[d],a=f+Cm(r,d),u+=za(r,e,t,a,o);else if(d=yT(n),typeof d=="function")for(n=d.call(n),d=0;!(r=n.next()).done;)r=r.value,a=f+Cm(r,d++),u+=za(r,e,t,a,o);else if(a==="object"){if(typeof n.then=="function")return za(ST(n),e,t,r,o);throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function yf(n,e,t){if(n==null)return n;var r=[],o=0;return za(n,r,"","",function(a){return e.call(t,a,o++)}),r}function xT(n){if(n._status===-1){var e=n._result,t=e();t.then(function(r){(n._status===0||n._status===-1)&&(n._status=1,n._result=r,t.status===void 0&&(t.status="fulfilled",t.value=r))},function(r){(n._status===0||n._status===-1)&&(n._status=2,n._result=r,t.status===void 0&&(t.status="rejected",t.reason=r))}),n._status===-1&&(n._status=0,n._result=t)}if(n._status===1)return n._result.default;throw n._result}var o_=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)};function h_(n){var e=nn.T,t={};t.types=e!==null?e.types:null,nn.T=t;try{var r=n(),o=nn.S;o!==null&&o(t,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(Pm,o_)}catch(a){o_(a)}finally{e!==null&&t.types!==null&&(e.types=t.types),nn.T=e}}function p_(n){var e=nn.T;if(e!==null){var t=e.types;t===null?e.types=[n]:t.indexOf(n)===-1&&t.push(n)}else h_(p_.bind(null,n))}var MT={map:yf,forEach:function(n,e,t){yf(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return yf(n,function(){e++}),e},toArray:function(n){return yf(n,function(e){return e})||[]},only:function(n){if(!Dm(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};vt.Activity=gT;vt.Children=MT;vt.Component=Oa;vt.Fragment=lT;vt.Profiler=cT;vt.PureComponent=Nm;vt.StrictMode=uT;vt.Suspense=pT;vt.ViewTransition=vT;vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=nn;vt.__COMPILER_RUNTIME={__proto__:null,c:function(n){return nn.H.useMemoCache(n)}};vt.addTransitionType=p_;vt.cache=function(n){return function(){return n.apply(null,arguments)}};vt.cacheSignal=function(){return null};vt.cloneElement=function(n,e,t){if(n==null)throw Error("The argument must be a React element, but you passed "+n+".");var r=u_({},n.props),o=n.key;if(e!=null)for(a in e.key!==void 0&&(o=""+e.key),e)!d_.call(e,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&e.ref===void 0||(r[a]=e[a]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var u=Array(a),f=0;f<a;f++)u[f]=arguments[f+2];r.children=u}return km(n.type,o,r)};vt.createContext=function(n){return n={$$typeof:dT,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null},n.Provider=n,n.Consumer={$$typeof:fT,_context:n},n};vt.createElement=function(n,e,t){var r,o={},a=null;if(e!=null)for(r in e.key!==void 0&&(a=""+e.key),e)d_.call(e,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(o[r]=e[r]);var u=arguments.length-2;if(u===1)o.children=t;else if(1<u){for(var f=Array(u),d=0;d<u;d++)f[d]=arguments[d+2];o.children=f}if(n&&n.defaultProps)for(r in u=n.defaultProps,u)o[r]===void 0&&(o[r]=u[r]);return km(n,a,o)};vt.createRef=function(){return{current:null}};vt.forwardRef=function(n){return{$$typeof:hT,render:n}};vt.isValidElement=Dm;vt.lazy=function(n){return{$$typeof:a_,_payload:{_status:-1,_result:n},_init:xT}};vt.memo=function(n,e){return{$$typeof:mT,type:n,compare:e===void 0?null:e}};vt.startTransition=h_;vt.unstable_useCacheRefresh=function(){return nn.H.useCacheRefresh()};vt.use=function(n){return nn.H.use(n)};vt.useActionState=function(n,e,t){return nn.H.useActionState(n,e,t)};vt.useCallback=function(n,e){return nn.H.useCallback(n,e)};vt.useContext=function(n){return nn.H.useContext(n)};vt.useDebugValue=function(){};vt.useDeferredValue=function(n,e){return nn.H.useDeferredValue(n,e)};vt.useEffect=function(n,e){return nn.H.useEffect(n,e)};vt.useEffectEvent=function(n){return nn.H.useEffectEvent(n)};vt.useId=function(){return nn.H.useId()};vt.useImperativeHandle=function(n,e,t){return nn.H.useImperativeHandle(n,e,t)};vt.useInsertionEffect=function(n,e){return nn.H.useInsertionEffect(n,e)};vt.useLayoutEffect=function(n,e){return nn.H.useLayoutEffect(n,e)};vt.useMemo=function(n,e){return nn.H.useMemo(n,e)};vt.useOptimistic=function(n,e){return nn.H.useOptimistic(n,e)};vt.useReducer=function(n,e,t){return nn.H.useReducer(n,e,t)};vt.useRef=function(n){return nn.H.useRef(n)};vt.useState=function(n){return nn.H.useState(n)};vt.useSyncExternalStore=function(n,e,t){return nn.H.useSyncExternalStore(n,e,t)};vt.useTransition=function(){return nn.H.useTransition()};vt.version="19.3.1"});var fs=Vr((FN,g_)=>{"use strict";g_.exports=m_()});var zx=Vr(Ah=>{"use strict";var BP=Symbol.for("react.transitional.element"),HP=Symbol.for("react.fragment");function Ux(n,e,t){var r=null;if(t!==void 0&&(r=""+t),e.key!==void 0&&(r=""+e.key),"key"in e){t={};for(var o in e)o!=="key"&&(t[o]=e[o])}else t=e;return e=t.ref,{$$typeof:BP,type:n,key:r,ref:e!==void 0?e:null,props:t}}Ah.Fragment=HP;Ah.jsx=Ux;Ah.jsxs=Ux});var Qo=Vr((vD,Ox)=>{"use strict";Ox.exports=zx()});var Hx=Vr(Bx=>{"use strict";var xl=fs();function VP(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var GP=typeof Object.is=="function"?Object.is:VP,WP=xl.useState,XP=xl.useEffect,qP=xl.useLayoutEffect,YP=xl.useDebugValue;function $P(n,e){var t=e(),r=WP({inst:{value:t,getSnapshot:e}}),o=r[0].inst,a=r[1];return qP(function(){o.value=t,o.getSnapshot=e,k0(o)&&a({inst:o})},[n,t,e]),XP(function(){return k0(o)&&a({inst:o}),n(function(){k0(o)&&a({inst:o})})},[n]),YP(t),t}function k0(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!GP(n,t)}catch{return!0}}function jP(n,e){return e()}var ZP=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?jP:$P;Bx.useSyncExternalStore=xl.useSyncExternalStore!==void 0?xl.useSyncExternalStore:ZP});var Gx=Vr((bD,Vx)=>{"use strict";Vx.exports=Hx()});var Xx=Vr(Wx=>{"use strict";var Rh=fs(),JP=Gx();function QP(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var KP=typeof Object.is=="function"?Object.is:QP,eI=JP.useSyncExternalStore,tI=Rh.useRef,nI=Rh.useEffect,iI=Rh.useMemo,rI=Rh.useDebugValue;Wx.useSyncExternalStoreWithSelector=function(n,e,t,r,o){var a=tI(null);if(a.current===null){var u={hasValue:!1,value:null};a.current=u}else u=a.current;a=iI(function(){function d(b){if(!h){if(h=!0,m=b,b=r(b),o!==void 0&&u.hasValue){var _=u.value;if(o(_,b))return g=_}return g=b}if(_=g,KP(m,b))return _;var w=r(b);return o!==void 0&&o(_,w)?(m=b,_):(m=b,g=w)}var h=!1,m,g,y=t===void 0?null:t;return[function(){return d(e())},y===null?void 0:function(){return d(y())}]},[e,t,r,o]);var f=eI(n,a[0],a[1]);return nI(function(){u.hasValue=!0,u.value=f},[f]),rI(f),f}});var Yx=Vr((SD,qx)=>{"use strict";qx.exports=Xx()});var p1=Vr(un=>{"use strict";function z0(n,e){var t=n.length;n.push(e);e:for(;0<t;){var r=t-1>>>1,o=n[r];if(0<Ch(o,e))n[r]=e,n[t]=o,t=r;else break e}}function es(n){return n.length===0?null:n[0]}function Ih(n){if(n.length===0)return null;var e=n[0],t=n.pop();if(t!==e){n[0]=t;e:for(var r=0,o=n.length,a=o>>>1;r<a;){var u=2*(r+1)-1,f=n[u],d=u+1,h=n[d];if(0>Ch(f,t))d<o&&0>Ch(h,f)?(n[r]=h,n[d]=t,r=d):(n[r]=f,n[u]=t,r=u);else if(d<o&&0>Ch(h,t))n[r]=h,n[d]=t,r=d;else break e}}return e}function Ch(n,e){var t=n.sortIndex-e.sortIndex;return t!==0?t:n.id-e.id}un.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(s1=performance,un.unstable_now=function(){return s1.now()}):(D0=Date,o1=D0.now(),un.unstable_now=function(){return D0.now()-o1});var s1,D0,o1,As=[],co=[],uI=1,ur=null,ui=3,O0=!1,rc=!1,sc=!1,B0=!1,u1=typeof setTimeout=="function"?setTimeout:null,c1=typeof clearTimeout=="function"?clearTimeout:null,a1=typeof setImmediate<"u"?setImmediate:null;function Ph(n){for(var e=es(co);e!==null;){if(e.callback===null)Ih(co);else if(e.startTime<=n)Ih(co),e.sortIndex=e.expirationTime,z0(As,e);else break;e=es(co)}}function H0(n){if(sc=!1,Ph(n),!rc)if(es(As)!==null)rc=!0,wl||(wl=!0,Ml());else{var e=es(co);e!==null&&V0(H0,e.startTime-n)}}var wl=!1,oc=-1,f1=5,d1=-1;function h1(){return B0?!0:!(un.unstable_now()-d1<f1)}function F0(){if(B0=!1,wl){var n=un.unstable_now();d1=n;var e=!0;try{e:{rc=!1,sc&&(sc=!1,c1(oc),oc=-1),O0=!0;var t=ui;try{t:{for(Ph(n),ur=es(As);ur!==null&&!(ur.expirationTime>n&&h1());){var r=ur.callback;if(typeof r=="function"){ur.callback=null,ui=ur.priorityLevel;var o=r(ur.expirationTime<=n);if(n=un.unstable_now(),typeof o=="function"){ur.callback=o,Ph(n),e=!0;break t}ur===es(As)&&Ih(As),Ph(n)}else Ih(As);ur=es(As)}if(ur!==null)e=!0;else{var a=es(co);a!==null&&V0(H0,a.startTime-n),e=!1}}break e}finally{ur=null,ui=t,O0=!1}e=void 0}}finally{e?Ml():wl=!1}}}var Ml;typeof a1=="function"?Ml=function(){a1(F0)}:typeof MessageChannel<"u"?(U0=new MessageChannel,l1=U0.port2,U0.port1.onmessage=F0,Ml=function(){l1.postMessage(null)}):Ml=function(){u1(F0,0)};var U0,l1;function V0(n,e){oc=u1(function(){n(un.unstable_now())},e)}un.unstable_IdlePriority=5;un.unstable_ImmediatePriority=1;un.unstable_LowPriority=4;un.unstable_NormalPriority=3;un.unstable_Profiling=null;un.unstable_UserBlockingPriority=2;un.unstable_cancelCallback=function(n){n.callback=null};un.unstable_forceFrameRate=function(n){0>n||125<n?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):f1=0<n?Math.floor(1e3/n):5};un.unstable_getCurrentPriorityLevel=function(){return ui};un.unstable_next=function(n){switch(ui){case 1:case 2:case 3:var e=3;break;default:e=ui}var t=ui;ui=e;try{return n()}finally{ui=t}};un.unstable_requestPaint=function(){B0=!0};un.unstable_runWithPriority=function(n,e){switch(n){case 1:case 2:case 3:case 4:case 5:break;default:n=3}var t=ui;ui=n;try{return e()}finally{ui=t}};un.unstable_scheduleCallback=function(n,e,t){var r=un.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?r+t:r):t=r,n){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=t+o,n={id:uI++,callback:e,priorityLevel:n,startTime:t,expirationTime:o,sortIndex:-1},t>r?(n.sortIndex=t,z0(co,n),es(As)===null&&n===es(co)&&(sc?(c1(oc),oc=-1):sc=!0,V0(H0,t-r))):(n.sortIndex=o,z0(As,n),rc||O0||(rc=!0,wl||(wl=!0,Ml()))),n};un.unstable_shouldYield=h1;un.unstable_wrapCallback=function(n){var e=ui;return function(){var t=ui;ui=e;try{return n.apply(this,arguments)}finally{ui=t}}}});var G0=Vr((AD,m1)=>{"use strict";m1.exports=p1()});var fS=0,Gg=1,dS=2;var Wg=0,qo=1,gl=2,oo=3,ao=0,mi=1,yn=2,Yo=0,vl=1,Xg=2,qg=3,Yg=4,hS=5;var $o=100,pS=101,mS=102,gS=103,vS=104,yS=200,bS=201,_S=202,SS=203,$g=204,jg=205,xS=206,MS=207,wS=208,ES=209,TS=210,AS=211,RS=212,CS=213,PS=214,$f=0,jf=1,Zf=2,tl=3,Jf=4,Qf=5,Kf=6,ed=7,Zg=0,IS=1,NS=2,ar=0,Jg=1,Qg=2,Kg=3,qu=4,e0=5,t0=6,n0=7,ug="attached",LS="detached",i0=300,jo=301,yl=302,Ld=303,kd=304,td=1e3,Wr=1001,nd=1002,Gn=1003,kS=1004;var Yu=1005;var pi=1006,Dd=1007;var Es=1008;var ai=1009,r0=1010,s0=1011,bl=1012,Fd=1013,Rr=1014,qi=1015,Cr=1016,Ud=1017,zd=1018,Zo=1020,o0=35902,a0=35899,l0=1021,u0=1022,Ti=1023,bs=1026,Ts=1027,Od=1028,Bd=1029,lo=1030,Hd=1031;var Vd=1033,$u=33776,ju=33777,Zu=33778,Ju=33779,Gd=35840,Wd=35841,Xd=35842,qd=35843,Yd=36196,$d=37492,jd=37496,Zd=37488,Jd=37489,Qu=37490,Qd=37491,Kd=37808,eh=37809,th=37810,nh=37811,ih=37812,rh=37813,sh=37814,oh=37815,ah=37816,lh=37817,uh=37818,ch=37819,fh=37820,dh=37821,hh=36492,ph=36494,mh=36495,gh=36283,vh=36284,Ku=36285,yh=36286;var _u=2300,id=2301,qf=2302,cg=2303,fg=2400,dg=2401,hg=2402,DS=2500;var FS=0,US=1,zS=2,OS=3200;var bh=0,BS=1,lr="",Sn="srgb",Ho="srgb-linear",Su="linear",qt="srgb";var Yf=7680;var HS=519,VS=512,GS=513,WS=514,c0=515,XS=516,qS=517,f0=518,d0=519,h0=35044,wT=35048;var p0="300 es",rr=2e3,nl=2001;function ET(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function TT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function il(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function YS(){let n=il("canvas");return n.style.display="block",n}var v_={},rl=null;function xu(...n){let e="THREE."+n.shift();rl?rl("log",e,...n):console.log(e,...n)}function $S(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=$S(n);let e="THREE."+n.shift();if(rl)rl("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ut(...n){n=$S(n);let e="THREE."+n.shift();if(rl)rl("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bo(...n){let e=n.join(" ");e in v_||(v_[e]=!0,Je(...n))}function jS(n,e,t){return new Promise(function(r,o){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:r()}}setTimeout(a,t)})}var ZS={[$f]:$f,[Zf]:Kf,[Jf]:Jf,[tl]:Qf,[jf]:jf,[Kf]:Zf,[ed]:ed,[Qf]:tl},Yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let o=r[e];if(o!==void 0){let a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let o=r.slice(0);for(let a=0,u=o.length;a<u;a++)o[a].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],y_=1234567,gu=Math.PI/180,Vo=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[r&255]+ni[r>>8&255]+ni[r>>16&255]+ni[r>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function m0(n,e){return(n%e+e)%e}function AT(n,e,t,r,o){return r+(n-e)*(o-r)/(t-e)}function RT(n,e,t){return n!==e?(t-n)/(e-n):0}function vu(n,e,t){return(1-t)*n+t*e}function CT(n,e,t,r){return vu(n,e,1-Math.exp(-t*r))}function PT(n,e=1){return e-Math.abs(m0(n,e*2)-e)}function IT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function NT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function LT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kT(n,e){return n+Math.random()*(e-n)}function DT(n){return n*(.5-Math.random())}function FT(n){n!==void 0&&(y_=n);let e=y_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function UT(n){return n*gu}function zT(n){return n*Vo}function OT(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function BT(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function g0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function HT(n,e,t,r,o){let a=Math.cos,u=Math.sin,f=a(t/2),d=u(t/2),h=a((e+r)/2),m=u((e+r)/2),g=a((e-r)/2),y=u((e-r)/2),b=a((r-e)/2),_=u((r-e)/2);switch(o){case"XYX":n.set(f*m,d*g,d*y,f*h);break;case"YZY":n.set(d*y,f*m,d*g,f*h);break;case"ZXZ":n.set(d*g,d*y,f*m,f*h);break;case"XZX":n.set(f*m,d*_,d*b,f*h);break;case"YXY":n.set(d*b,f*m,d*_,f*h);break;case"ZYZ":n.set(d*_,d*b,f*m,f*h);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function _h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function v0(n,e){if(e.constructor===Float32Array)return n;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function y0(n,e){if(e.constructor===Float32Array)return n;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var uo={DEG2RAD:gu,RAD2DEG:Vo,generateUUID:Pr,clamp:wt,euclideanModulo:m0,mapLinear:AT,inverseLerp:RT,lerp:vu,damp:CT,pingpong:PT,smoothstep:IT,smootherstep:NT,randInt:LT,randFloat:kT,randFloatSpread:DT,seededRandom:FT,degToRad:UT,radToDeg:zT,isPowerOfTwo:OT,ceilPowerOfTwo:BT,floorPowerOfTwo:g0,setQuaternionFromProperEuler:HT,normalize:y0,denormalize:v0},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),o=Math.sin(t),a=this.x-e.x,u=this.y-e.y;return this.x=a*r-u*o+e.x,this.y=a*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,a,u,f){let d=r[o+0],h=r[o+1],m=r[o+2],g=r[o+3],y=a[u+0],b=a[u+1],_=a[u+2],w=a[u+3];if(g!==w||d!==y||h!==b||m!==_){let x=d*y+h*b+m*_+g*w;x<0&&(y=-y,b=-b,_=-_,w=-w,x=-x);let S=1-f;if(x<.9995){let M=Math.acos(x),I=Math.sin(M);S=Math.sin(S*M)/I,f=Math.sin(f*M)/I,d=d*S+y*f,h=h*S+b*f,m=m*S+_*f,g=g*S+w*f}else{d=d*S+y*f,h=h*S+b*f,m=m*S+_*f,g=g*S+w*f;let M=1/Math.sqrt(d*d+h*h+m*m+g*g);d*=M,h*=M,m*=M,g*=M}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,a,u){let f=r[o],d=r[o+1],h=r[o+2],m=r[o+3],g=a[u],y=a[u+1],b=a[u+2],_=a[u+3];return e[t]=f*_+m*g+d*b-h*y,e[t+1]=d*_+m*y+h*g-f*b,e[t+2]=h*_+m*b+f*y-d*g,e[t+3]=m*_-f*g-d*y-h*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,o=e._y,a=e._z,u=e._order,f=Math.cos,d=Math.sin,h=f(r/2),m=f(o/2),g=f(a/2),y=d(r/2),b=d(o/2),_=d(a/2);switch(u){case"XYZ":this._x=y*m*g+h*b*_,this._y=h*b*g-y*m*_,this._z=h*m*_+y*b*g,this._w=h*m*g-y*b*_;break;case"YXZ":this._x=y*m*g+h*b*_,this._y=h*b*g-y*m*_,this._z=h*m*_-y*b*g,this._w=h*m*g+y*b*_;break;case"ZXY":this._x=y*m*g-h*b*_,this._y=h*b*g+y*m*_,this._z=h*m*_+y*b*g,this._w=h*m*g-y*b*_;break;case"ZYX":this._x=y*m*g-h*b*_,this._y=h*b*g+y*m*_,this._z=h*m*_-y*b*g,this._w=h*m*g+y*b*_;break;case"YZX":this._x=y*m*g+h*b*_,this._y=h*b*g+y*m*_,this._z=h*m*_-y*b*g,this._w=h*m*g-y*b*_;break;case"XZY":this._x=y*m*g-h*b*_,this._y=h*b*g-y*m*_,this._z=h*m*_+y*b*g,this._w=h*m*g+y*b*_;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],o=t[4],a=t[8],u=t[1],f=t[5],d=t[9],h=t[2],m=t[6],g=t[10],y=r+f+g;if(y>0){let b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(m-d)*b,this._y=(a-h)*b,this._z=(u-o)*b}else if(r>f&&r>g){let b=2*Math.sqrt(1+r-f-g);this._w=(m-d)/b,this._x=.25*b,this._y=(o+u)/b,this._z=(a+h)/b}else if(f>g){let b=2*Math.sqrt(1+f-r-g);this._w=(a-h)/b,this._x=(o+u)/b,this._y=.25*b,this._z=(d+m)/b}else{let b=2*Math.sqrt(1+g-r-f);this._w=(u-o)/b,this._x=(a+h)/b,this._y=(d+m)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,o=e._y,a=e._z,u=e._w,f=t._x,d=t._y,h=t._z,m=t._w;return this._x=r*m+u*f+o*h-a*d,this._y=o*m+u*d+a*f-r*h,this._z=a*m+u*h+r*d-o*f,this._w=u*m-r*f-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,a=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,a=-a,u=-u,f=-f);let d=1-t;if(f<.9995){let h=Math.acos(f),m=Math.sin(h);d=Math.sin(d*h)/m,t=Math.sin(t*h)/m,this._x=this._x*d+r*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+u*t,this._onChangeCallback()}else this._x=this._x*d+r*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(b_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(b_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*o,this.y=a[1]*t+a[4]*r+a[7]*o,this.z=a[2]*t+a[5]*r+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,o=this.z,a=e.elements,u=1/(a[3]*t+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*o+a[12])*u,this.y=(a[1]*t+a[5]*r+a[9]*o+a[13])*u,this.z=(a[2]*t+a[6]*r+a[10]*o+a[14])*u,this}applyQuaternion(e){let t=this.x,r=this.y,o=this.z,a=e.x,u=e.y,f=e.z,d=e.w,h=2*(u*o-f*r),m=2*(f*t-a*o),g=2*(a*r-u*t);return this.x=t+d*h+u*g-f*m,this.y=r+d*m+f*h-a*g,this.z=o+d*g+a*m-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*o,this.y=a[1]*t+a[5]*r+a[9]*o,this.z=a[2]*t+a[6]*r+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,o=e.y,a=e.z,u=t.x,f=t.y,d=t.z;return this.x=o*d-a*f,this.y=a*u-r*d,this.z=r*f-o*u,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Fm.copy(this).projectOnVector(e),this.sub(Fm)}reflect(e){return this.sub(Fm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fm=new U,b_=new Qn,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,o,a,u,f,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,u,f,d,h)}set(e,t,r,o,a,u,f,d,h){let m=this.elements;return m[0]=e,m[1]=o,m[2]=f,m[3]=t,m[4]=a,m[5]=d,m[6]=r,m[7]=u,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,o=t.elements,a=this.elements,u=r[0],f=r[3],d=r[6],h=r[1],m=r[4],g=r[7],y=r[2],b=r[5],_=r[8],w=o[0],x=o[3],S=o[6],M=o[1],I=o[4],T=o[7],L=o[2],N=o[5],E=o[8];return a[0]=u*w+f*M+d*L,a[3]=u*x+f*I+d*N,a[6]=u*S+f*T+d*E,a[1]=h*w+m*M+g*L,a[4]=h*x+m*I+g*N,a[7]=h*S+m*T+g*E,a[2]=y*w+b*M+_*L,a[5]=y*x+b*I+_*N,a[8]=y*S+b*T+_*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8];return t*u*m-t*f*h-r*a*m+r*f*d+o*a*h-o*u*d}invert(){let e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8],g=m*u-f*h,y=f*d-m*a,b=h*a-u*d,_=t*g+r*y+o*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/_;return e[0]=g*w,e[1]=(o*h-m*r)*w,e[2]=(f*r-o*u)*w,e[3]=y*w,e[4]=(m*t-o*d)*w,e[5]=(o*a-f*t)*w,e[6]=b*w,e[7]=(r*d-h*t)*w,e[8]=(u*t-r*a)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,a,u,f){let d=Math.cos(a),h=Math.sin(a);return this.set(r*d,r*h,-r*(d*u+h*f)+u+e,-o*h,o*d,-o*(-h*u+d*f)+f+t,0,0,1),this}scale(e,t){return Bo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Um.makeScale(e,t)),this}rotate(e){return Bo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Um.makeRotation(-e)),this}translate(e,t){return Bo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Um.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Um=new mt,__=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),S_=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function VT(){let n={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(o,a,u){return this.enabled===!1||a===u||!a||!u||(this.spaces[a].transfer===qt&&(o.r=ys(o.r),o.g=ys(o.g),o.b=ys(o.b)),this.spaces[a].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===qt&&(o.r=el(o.r),o.g=el(o.g),o.b=el(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===lr?Su:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[Ho]:{primaries:e,whitePoint:r,transfer:Su,toXYZ:__,fromXYZ:S_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:r,transfer:qt,toXYZ:__,fromXYZ:S_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var It=VT();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function el(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ba,rd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ba===void 0&&(Ba=il("canvas")),Ba.width=e.width,Ba.height=e.height;let o=Ba.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Ba}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=il("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let o=r.getImageData(0,0,e.width,e.height),a=o.data;for(let u=0;u<a.length;u++)a[u]=ys(a[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ys(t[r]/255)*255):t[r]=ys(t[r]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},GT=0,sl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:GT++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?a.push(zm(o[u].image)):a.push(zm(o[u]))}else a=zm(o);r.url=a}return t||(e.images[this.uuid]=r),r}};function zm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var WT=0,Om=new U,ri=class n extends Yr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,r=Wr,o=Wr,a=pi,u=Es,f=Ti,d=ai,h=n.DEFAULT_ANISOTROPY,m=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WT++}),this.uuid=Pr(),this.name="",this.source=new sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=u,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Om).x}get height(){return this.source.getSize(Om).y}get depth(){return this.source.getSize(Om).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==i0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case td:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case td:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=i0;ri.DEFAULT_ANISOTROPY=1;var jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,o=this.z,a=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*a,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*a,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*a,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,a,d=e.elements,h=d[0],m=d[4],g=d[8],y=d[1],b=d[5],_=d[9],w=d[2],x=d[6],S=d[10];if(Math.abs(m-y)<.01&&Math.abs(g-w)<.01&&Math.abs(_-x)<.01){if(Math.abs(m+y)<.1&&Math.abs(g+w)<.1&&Math.abs(_+x)<.1&&Math.abs(h+b+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,T=(b+1)/2,L=(S+1)/2,N=(m+y)/4,E=(g+w)/4,P=(_+x)/4;return I>T&&I>L?I<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(I),o=N/r,a=E/r):T>L?T<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(T),r=N/o,a=P/o):L<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(L),r=E/a,o=P/a),this.set(r,o,a,t),this}let M=Math.sqrt((x-_)*(x-_)+(g-w)*(g-w)+(y-m)*(y-m));return Math.abs(M)<.001&&(M=1),this.x=(x-_)/M,this.y=(g-w)/M,this.z=(y-m)/M,this.w=Math.acos((h+b+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sd=class extends Yr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let o=r.count;for(let a=0;a<o;a++)this.textures[a]=new ri({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let o=Object.assign({},e.textures[t].image);this.textures[t].source=new sl(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends sd{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Mu=class extends ri{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var od=class extends ri{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,r,o,a,u,f,d,h,m,g,y,b,_,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,u,f,d,h,m,g,y,b,_,w,x)}set(e,t,r,o,a,u,f,d,h,m,g,y,b,_,w,x){let S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=a,S[5]=u,S[9]=f,S[13]=d,S[2]=h,S[6]=m,S[10]=g,S[14]=y,S[3]=b,S[7]=_,S[11]=w,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){let t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,r=e.elements,o=1/Ha.setFromMatrixColumn(e,0).length(),a=1/Ha.setFromMatrixColumn(e,1).length(),u=1/Ha.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*a,t[5]=r[5]*a,t[6]=r[6]*a,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,r=e.x,o=e.y,a=e.z,u=Math.cos(r),f=Math.sin(r),d=Math.cos(o),h=Math.sin(o),m=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){let y=u*m,b=u*g,_=f*m,w=f*g;t[0]=d*m,t[4]=-d*g,t[8]=h,t[1]=b+_*h,t[5]=y-w*h,t[9]=-f*d,t[2]=w-y*h,t[6]=_+b*h,t[10]=u*d}else if(e.order==="YXZ"){let y=d*m,b=d*g,_=h*m,w=h*g;t[0]=y+w*f,t[4]=_*f-b,t[8]=u*h,t[1]=u*g,t[5]=u*m,t[9]=-f,t[2]=b*f-_,t[6]=w+y*f,t[10]=u*d}else if(e.order==="ZXY"){let y=d*m,b=d*g,_=h*m,w=h*g;t[0]=y-w*f,t[4]=-u*g,t[8]=_+b*f,t[1]=b+_*f,t[5]=u*m,t[9]=w-y*f,t[2]=-u*h,t[6]=f,t[10]=u*d}else if(e.order==="ZYX"){let y=u*m,b=u*g,_=f*m,w=f*g;t[0]=d*m,t[4]=_*h-b,t[8]=y*h+w,t[1]=d*g,t[5]=w*h+y,t[9]=b*h-_,t[2]=-h,t[6]=f*d,t[10]=u*d}else if(e.order==="YZX"){let y=u*d,b=u*h,_=f*d,w=f*h;t[0]=d*m,t[4]=w-y*g,t[8]=_*g+b,t[1]=g,t[5]=u*m,t[9]=-f*m,t[2]=-h*m,t[6]=b*g+_,t[10]=y-w*g}else if(e.order==="XZY"){let y=u*d,b=u*h,_=f*d,w=f*h;t[0]=d*m,t[4]=-g,t[8]=h*m,t[1]=y*g+w,t[5]=u*m,t[9]=b*g-_,t[2]=_*g-b,t[6]=f*m,t[10]=w*g+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(XT,e,qT)}lookAt(e,t,r){let o=this.elements;return Bi.subVectors(e,t),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),$s.crossVectors(r,Bi),$s.lengthSq()===0&&(Math.abs(r.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),$s.crossVectors(r,Bi)),$s.normalize(),bf.crossVectors(Bi,$s),o[0]=$s.x,o[4]=bf.x,o[8]=Bi.x,o[1]=$s.y,o[5]=bf.y,o[9]=Bi.y,o[2]=$s.z,o[6]=bf.z,o[10]=Bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,o=t.elements,a=this.elements,u=r[0],f=r[4],d=r[8],h=r[12],m=r[1],g=r[5],y=r[9],b=r[13],_=r[2],w=r[6],x=r[10],S=r[14],M=r[3],I=r[7],T=r[11],L=r[15],N=o[0],E=o[4],P=o[8],H=o[12],D=o[1],O=o[5],W=o[9],J=o[13],B=o[2],Y=o[6],se=o[10],q=o[14],ge=o[3],te=o[7],ce=o[11],pe=o[15];return a[0]=u*N+f*D+d*B+h*ge,a[4]=u*E+f*O+d*Y+h*te,a[8]=u*P+f*W+d*se+h*ce,a[12]=u*H+f*J+d*q+h*pe,a[1]=m*N+g*D+y*B+b*ge,a[5]=m*E+g*O+y*Y+b*te,a[9]=m*P+g*W+y*se+b*ce,a[13]=m*H+g*J+y*q+b*pe,a[2]=_*N+w*D+x*B+S*ge,a[6]=_*E+w*O+x*Y+S*te,a[10]=_*P+w*W+x*se+S*ce,a[14]=_*H+w*J+x*q+S*pe,a[3]=M*N+I*D+T*B+L*ge,a[7]=M*E+I*O+T*Y+L*te,a[11]=M*P+I*W+T*se+L*ce,a[15]=M*H+I*J+T*q+L*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[4],o=e[8],a=e[12],u=e[1],f=e[5],d=e[9],h=e[13],m=e[2],g=e[6],y=e[10],b=e[14],_=e[3],w=e[7],x=e[11],S=e[15],M=d*b-h*y,I=f*b-h*g,T=f*y-d*g,L=u*b-h*m,N=u*y-d*m,E=u*g-f*m;return t*(w*M-x*I+S*T)-r*(_*M-x*L+S*N)+o*(_*I-w*L+S*E)-a*(_*T-w*N+x*E)}determinantAffine(){let e=this.elements,t=e[0],r=e[4],o=e[8],a=e[1],u=e[5],f=e[9],d=e[2],h=e[6],m=e[10];return t*(u*m-f*h)-r*(a*m-f*d)+o*(a*h-u*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){let e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8],g=e[9],y=e[10],b=e[11],_=e[12],w=e[13],x=e[14],S=e[15],M=t*f-r*u,I=t*d-o*u,T=t*h-a*u,L=r*d-o*f,N=r*h-a*f,E=o*h-a*d,P=m*w-g*_,H=m*x-y*_,D=m*S-b*_,O=g*x-y*w,W=g*S-b*w,J=y*S-b*x,B=M*J-I*W+T*O+L*D-N*H+E*P;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/B;return e[0]=(f*J-d*W+h*O)*Y,e[1]=(o*W-r*J-a*O)*Y,e[2]=(w*E-x*N+S*L)*Y,e[3]=(y*N-g*E-b*L)*Y,e[4]=(d*D-u*J-h*H)*Y,e[5]=(t*J-o*D+a*H)*Y,e[6]=(x*T-_*E-S*I)*Y,e[7]=(m*E-y*T+b*I)*Y,e[8]=(u*W-f*D+h*P)*Y,e[9]=(r*D-t*W-a*P)*Y,e[10]=(_*N-w*T+S*M)*Y,e[11]=(g*T-m*N-b*M)*Y,e[12]=(f*H-u*O-d*P)*Y,e[13]=(t*O-r*H+o*P)*Y,e[14]=(w*I-_*L-x*M)*Y,e[15]=(m*L-g*I+y*M)*Y,this}scale(e){let t=this.elements,r=e.x,o=e.y,a=e.z;return t[0]*=r,t[4]*=o,t[8]*=a,t[1]*=r,t[5]*=o,t[9]*=a,t[2]*=r,t[6]*=o,t[10]*=a,t[3]*=r,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let r=Math.cos(t),o=Math.sin(t),a=1-r,u=e.x,f=e.y,d=e.z,h=a*u,m=a*f;return this.set(h*u+r,h*f-o*d,h*d+o*f,0,h*f+o*d,m*f+r,m*d-o*u,0,h*d-o*f,m*d+o*u,a*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,a,u){return this.set(1,r,a,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){let o=this.elements,a=t._x,u=t._y,f=t._z,d=t._w,h=a+a,m=u+u,g=f+f,y=a*h,b=a*m,_=a*g,w=u*m,x=u*g,S=f*g,M=d*h,I=d*m,T=d*g,L=r.x,N=r.y,E=r.z;return o[0]=(1-(w+S))*L,o[1]=(b+T)*L,o[2]=(_-I)*L,o[3]=0,o[4]=(b-T)*N,o[5]=(1-(y+S))*N,o[6]=(x+M)*N,o[7]=0,o[8]=(_+I)*E,o[9]=(x-M)*E,o[10]=(1-(y+w))*E,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){let o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];let a=this.determinantAffine();if(a===0)return r.set(1,1,1),t.identity(),this;let u=Ha.set(o[0],o[1],o[2]).length(),f=Ha.set(o[4],o[5],o[6]).length(),d=Ha.set(o[8],o[9],o[10]).length();a<0&&(u=-u),_r.copy(this);let h=1/u,m=1/f,g=1/d;return _r.elements[0]*=h,_r.elements[1]*=h,_r.elements[2]*=h,_r.elements[4]*=m,_r.elements[5]*=m,_r.elements[6]*=m,_r.elements[8]*=g,_r.elements[9]*=g,_r.elements[10]*=g,t.setFromRotationMatrix(_r),r.x=u,r.y=f,r.z=d,this}makePerspective(e,t,r,o,a,u,f=rr,d=!1){let h=this.elements,m=2*a/(t-e),g=2*a/(r-o),y=(t+e)/(t-e),b=(r+o)/(r-o),_,w;if(d)_=a/(u-a),w=u*a/(u-a);else if(f===rr)_=-(u+a)/(u-a),w=-2*u*a/(u-a);else if(f===nl)_=-u/(u-a),w=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=y,h[12]=0,h[1]=0,h[5]=g,h[9]=b,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,a,u,f=rr,d=!1){let h=this.elements,m=2/(t-e),g=2/(r-o),y=-(t+e)/(t-e),b=-(r+o)/(r-o),_,w;if(d)_=1/(u-a),w=u/(u-a);else if(f===rr)_=-2/(u-a),w=-(u+a)/(u-a);else if(f===nl)_=-1/(u-a),w=-a/(u-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=0,h[12]=y,h[1]=0,h[5]=g,h[9]=0,h[13]=b,h[2]=0,h[6]=0,h[10]=_,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}},Ha=new U,_r=new ft,XT=new U(0,0,0),qT=new U(1,1,1),$s=new U,bf=new U,Bi=new U,x_=new ft,M_=new Qn,si=class n{constructor(e=0,t=0,r=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){let o=e.elements,a=o[0],u=o[4],f=o[8],d=o[1],h=o[5],m=o[9],g=o[2],y=o[6],b=o[10];switch(t){case"XYZ":this._y=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,b),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(y,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,b),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(wt(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,b),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-wt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(f,b));break;case"XZY":this._z=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,h),this._y=Math.atan2(f,a)):(this._x=Math.atan2(-m,b),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return x_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(x_,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return M_.setFromEuler(this),this.setFromQuaternion(M_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},YT=0,w_=new U,Va=new Qn,ds=new ft,_f=new U,ou=new U,$T=new U,jT=new Qn,E_=new U(1,0,0),T_=new U(0,1,0),A_=new U(0,0,1),R_={type:"added"},ZT={type:"removed"},Ga={type:"childadded",child:null},Bm={type:"childremoved",child:null},Ln=class n extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:YT++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new si,r=new Qn,o=new U(1,1,1);function a(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(a),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ft},normalMatrix:{value:new mt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.multiply(Va),this}rotateOnWorldAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.premultiply(Va),this}rotateX(e){return this.rotateOnAxis(E_,e)}rotateY(e){return this.rotateOnAxis(T_,e)}rotateZ(e){return this.rotateOnAxis(A_,e)}translateOnAxis(e,t){return w_.copy(e).applyQuaternion(this.quaternion),this.position.add(w_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(E_,e)}translateY(e){return this.translateOnAxis(T_,e)}translateZ(e){return this.translateOnAxis(A_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?_f.copy(e):_f.set(e,t,r);let o=this.parent;this.updateWorldMatrix(!0,!1),ou.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(ou,_f,this.up):ds.lookAt(_f,ou,this.up),this.quaternion.setFromRotationMatrix(ds),o&&(ds.extractRotation(o.matrixWorld),Va.setFromRotationMatrix(ds),this.quaternion.premultiply(Va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(R_),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ZT),Bm.child=e,this.dispatchEvent(Bm),Bm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(R_),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){let u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);let o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ou,e,$T),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ou,jT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,r=e.y,o=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*r-a[8]*o,a[13]+=r-a[1]*t-a[5]*r-a[9]*o,a[14]+=o-a[2]*t-a[6]*r-a[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){let o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){let a=this.children;for(let u=0,f=a.length;u<f;u++)a[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){let t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);let f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){let d=f.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){let g=d[h];a(e.shapes,g)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(a(e.materials,this.material[d]));o.material=f}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){let d=this.animations[f];o.animations.push(a(e.animations,d))}}if(t){let f=u(e.geometries),d=u(e.materials),h=u(e.textures),m=u(e.images),g=u(e.shapes),y=u(e.skeletons),b=u(e.animations),_=u(e.nodes);f.length>0&&(r.geometries=f),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),y.length>0&&(r.skeletons=y),b.length>0&&(r.animations=b),_.length>0&&(r.nodes=_)}return r.object=o,r;function u(f){let d=[];for(let h in f){let m=f[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){let o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new U(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oo=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},JT={type:"move"},ol=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,a=null,u=null,f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(let w of e.hand.values()){let x=t.getJointPose(w,r),S=this._getHandJoint(h,w);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}let m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],y=m.position.distanceTo(g.position),b=.02,_=.005;h.inputState.pinching&&y>b+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&y<=b-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(JT)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Oo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},JS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},js={h:0,s:0,l:0},Sf={h:0,s:0,l:0};function Hm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=It.workingColorSpace){return this.r=e,this.g=t,this.b=r,It.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=It.workingColorSpace){if(e=m0(e,1),t=wt(t,0,1),r=wt(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,u=2*r-a;this.r=Hm(u,a,e+1/3),this.g=Hm(u,a,e),this.b=Hm(u,a,e-1/3)}return It.colorSpaceToWorking(this,o),this}setStyle(e,t=Sn){function r(a){a!==void 0&&parseFloat(a)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=o[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(a,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let r=JS[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=el(e.r),this.g=el(e.g),this.b=el(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return It.workingToColorSpace(ii.copy(this),e),Math.round(wt(ii.r*255,0,255))*65536+Math.round(wt(ii.g*255,0,255))*256+Math.round(wt(ii.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(ii.copy(this),t);let r=ii.r,o=ii.g,a=ii.b,u=Math.max(r,o,a),f=Math.min(r,o,a),d,h,m=(f+u)/2;if(f===u)d=0,h=0;else{let g=u-f;switch(h=m<=.5?g/(u+f):g/(2-u-f),u){case r:d=(o-a)/g+(o<a?6:0);break;case o:d=(a-r)/g+2;break;case a:d=(r-o)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=Sn){It.workingToColorSpace(ii.copy(this),e);let t=ii.r,r=ii.g,o=ii.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(js),this.setHSL(js.h+e,js.s+t,js.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(js),e.getHSL(Sf);let r=vu(js.h,Sf.h,t),o=vu(js.s,Sf.s,t),a=vu(js.l,Sf.l,t);return this.setHSL(r,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*o,this.g=a[1]*t+a[4]*r+a[7]*o,this.b=a[2]*t+a[5]*r+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new je;je.NAMES=JS;var wu=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sr=new U,hs=new U,Vm=new U,ps=new U,Wa=new U,Xa=new U,C_=new U,Gm=new U,Wm=new U,Xm=new U,qm=new jt,Ym=new jt,$m=new jt,eo=class n{constructor(e=new U,t=new U,r=new U){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Sr.subVectors(e,t),o.cross(Sr);let a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,r,o,a){Sr.subVectors(o,t),hs.subVectors(r,t),Vm.subVectors(e,t);let u=Sr.dot(Sr),f=Sr.dot(hs),d=Sr.dot(Vm),h=hs.dot(hs),m=hs.dot(Vm),g=u*h-f*f;if(g===0)return a.set(0,0,0),null;let y=1/g,b=(h*d-f*m)*y,_=(u*m-f*d)*y;return a.set(1-b-_,_,b)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,r,o,a,u,f,d){return this.getBarycoord(e,t,r,o,ps)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,ps.x),d.addScaledVector(u,ps.y),d.addScaledVector(f,ps.z),d)}static getInterpolatedAttribute(e,t,r,o,a,u){return qm.setScalar(0),Ym.setScalar(0),$m.setScalar(0),qm.fromBufferAttribute(e,t),Ym.fromBufferAttribute(e,r),$m.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(qm,a.x),u.addScaledVector(Ym,a.y),u.addScaledVector($m,a.z),u}static isFrontFacing(e,t,r,o){return Sr.subVectors(r,t),hs.subVectors(e,t),Sr.cross(hs).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sr.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Sr.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,a){return n.getInterpolation(e,this.a,this.b,this.c,t,r,o,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,o=this.b,a=this.c,u,f;Wa.subVectors(o,r),Xa.subVectors(a,r),Gm.subVectors(e,r);let d=Wa.dot(Gm),h=Xa.dot(Gm);if(d<=0&&h<=0)return t.copy(r);Wm.subVectors(e,o);let m=Wa.dot(Wm),g=Xa.dot(Wm);if(m>=0&&g<=m)return t.copy(o);let y=d*g-m*h;if(y<=0&&d>=0&&m<=0&&d-m>0)return u=d/(d-m),t.copy(r).addScaledVector(Wa,u);Xm.subVectors(e,a);let b=Wa.dot(Xm),_=Xa.dot(Xm);if(_>=0&&b<=_)return t.copy(a);let w=b*h-d*_;if(w<=0&&h>=0&&_<=0)return f=h/(h-_),t.copy(r).addScaledVector(Xa,f);let x=m*_-b*g;if(x<=0&&g-m>=0&&b-_>=0)return C_.subVectors(a,o),f=(g-m)/(g-m+(b-_)),t.copy(o).addScaledVector(C_,f);let S=1/(x+w+y);return u=w*S,f=y*S,t.copy(r).addScaledVector(Wa,u).addScaledVector(Xa,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(xr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(xr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=xr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=a.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,xr):xr.fromBufferAttribute(a,u),xr.applyMatrix4(e.matrixWorld),this.expandByPoint(xr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xf.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),xf.copy(r.boundingBox)),xf.applyMatrix4(e.matrixWorld),this.union(xf)}let o=e.children;for(let a=0,u=o.length;a<u;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xr),xr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(au),Mf.subVectors(this.max,au),qa.subVectors(e.a,au),Ya.subVectors(e.b,au),$a.subVectors(e.c,au),Zs.subVectors(Ya,qa),Js.subVectors($a,Ya),Do.subVectors(qa,$a);let t=[0,-Zs.z,Zs.y,0,-Js.z,Js.y,0,-Do.z,Do.y,Zs.z,0,-Zs.x,Js.z,0,-Js.x,Do.z,0,-Do.x,-Zs.y,Zs.x,0,-Js.y,Js.x,0,-Do.y,Do.x,0];return!jm(t,qa,Ya,$a,Mf)||(t=[1,0,0,0,1,0,0,0,1],!jm(t,qa,Ya,$a,Mf))?!1:(wf.crossVectors(Zs,Js),t=[wf.x,wf.y,wf.z],jm(t,qa,Ya,$a,Mf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new U,new U,new U,new U,new U,new U,new U,new U],xr=new U,xf=new Gi,qa=new U,Ya=new U,$a=new U,Zs=new U,Js=new U,Do=new U,au=new U,Mf=new U,wf=new U,Fo=new U;function jm(n,e,t,r,o){for(let a=0,u=n.length-3;a<=u;a+=3){Fo.fromArray(n,a);let f=o.x*Math.abs(Fo.x)+o.y*Math.abs(Fo.y)+o.z*Math.abs(Fo.z),d=e.dot(Fo),h=t.dot(Fo),m=r.dot(Fo);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>f)return!1}return!0}var Nn=new U,Ef=new he,QT=0,an=class extends Yr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=h0,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=e!==void 0?_h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ef.fromBufferAttribute(this,t),Ef.applyMatrix3(e),this.setXY(t,Ef.x,Ef.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):v0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):y0(e,this.array)}};var Eu=class extends an{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var Tu=class extends an{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var Et=class extends an{constructor(e,t,r){super(new Float32Array(e),t,r)}},KT=new Gi,lu=new U,Zm=new U,sr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):KT.setFromPoints(e).getCenter(r);let o=0;for(let a=0,u=e.length;a<u;a++)o=Math.max(o,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lu.subVectors(e,this.center);let t=lu.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(lu,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lu.copy(e.center).add(Zm)),this.expandByPoint(lu.copy(e.center).sub(Zm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},eA=0,ir=new ft,Jm=new Ln,ja=new U,Hi=new Gi,uu=new Gi,Vn=new U,xn=class n extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eA++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ET(e)?Tu:Eu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new mt().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ir.makeRotationFromQuaternion(e),this.applyMatrix4(ir),this}rotateX(e){return ir.makeRotationX(e),this.applyMatrix4(ir),this}rotateY(e){return ir.makeRotationY(e),this.applyMatrix4(ir),this}rotateZ(e){return ir.makeRotationZ(e),this.applyMatrix4(ir),this}translate(e,t,r){return ir.makeTranslation(e,t,r),this.applyMatrix4(ir),this}scale(e,t,r){return ir.makeScale(e,t,r),this.applyMatrix4(ir),this}lookAt(e){return Jm.lookAt(e),Jm.updateMatrix(),this.applyMatrix4(Jm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ja).negate(),this.translate(ja.x,ja.y,ja.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let o=0,a=e.length;o<a;o++){let u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Et(r,3))}else{let r=Math.min(e.length,t.count);for(let o=0;o<r;o++){let a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Hi.setFromBufferAttribute(a),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let r=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),t)for(let a=0,u=t.length;a<u;a++){let f=t[a];uu.setFromBufferAttribute(f),this.morphTargetsRelative?(Vn.addVectors(Hi.min,uu.min),Hi.expandByPoint(Vn),Vn.addVectors(Hi.max,uu.max),Hi.expandByPoint(Vn)):(Hi.expandByPoint(uu.min),Hi.expandByPoint(uu.max))}Hi.getCenter(r);let o=0;for(let a=0,u=e.count;a<u;a++)Vn.fromBufferAttribute(e,a),o=Math.max(o,r.distanceToSquared(Vn));if(t)for(let a=0,u=t.length;a<u;a++){let f=t[a],d=this.morphTargetsRelative;for(let h=0,m=f.count;h<m;h++)Vn.fromBufferAttribute(f,h),d&&(ja.fromBufferAttribute(e,h),Vn.add(ja)),o=Math.max(o,r.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,o=t.normal,a=t.uv,u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new an(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));let f=[],d=[],h=new Uint8Array(r.count);for(let H=0;H<r.count;H++)f[H]=new U,d[H]=new U;let m=new U,g=new U,y=new U,b=new he,_=new he,w=new he,x=new U,S=new U;function M(H,D,O){h[H]=h[D]=h[O]=1,m.fromBufferAttribute(r,H),g.fromBufferAttribute(r,D),y.fromBufferAttribute(r,O),b.fromBufferAttribute(a,H),_.fromBufferAttribute(a,D),w.fromBufferAttribute(a,O),g.sub(m),y.sub(m),_.sub(b),w.sub(b);let W=1/(_.x*w.y-w.x*_.y);isFinite(W)&&(x.copy(g).multiplyScalar(w.y).addScaledVector(y,-_.y).multiplyScalar(W),S.copy(y).multiplyScalar(_.x).addScaledVector(g,-w.x).multiplyScalar(W),f[H].add(x),f[D].add(x),f[O].add(x),d[H].add(S),d[D].add(S),d[O].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let H=0,D=I.length;H<D;++H){let O=I[H],W=O.start,J=O.count;for(let B=W,Y=W+J;B<Y;B+=3)M(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let T=new U,L=new U,N=new U,E=new U;function P(H){N.fromBufferAttribute(o,H),E.copy(N);let D=f[H];T.copy(D),T.sub(N.multiplyScalar(N.dot(D))).normalize(),L.crossVectors(E,D);let W=L.dot(d[H])<0?-1:1;u.setXYZW(H,T.x,T.y,T.z,W)}for(let H=0,D=r.count;H<D;++H)h[H]&&P(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,b=r.count;y<b;y++)r.setXYZ(y,0,0,0);let o=new U,a=new U,u=new U,f=new U,d=new U,h=new U,m=new U,g=new U;if(e)for(let y=0,b=e.count;y<b;y+=3){let _=e.getX(y+0),w=e.getX(y+1),x=e.getX(y+2);o.fromBufferAttribute(t,_),a.fromBufferAttribute(t,w),u.fromBufferAttribute(t,x),m.subVectors(u,a),g.subVectors(o,a),m.cross(g),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,x),f.add(m),d.add(m),h.add(m),r.setXYZ(_,f.x,f.y,f.z),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(x,h.x,h.y,h.z)}else for(let y=0,b=t.count;y<b;y+=3)o.fromBufferAttribute(t,y+0),a.fromBufferAttribute(t,y+1),u.fromBufferAttribute(t,y+2),m.subVectors(u,a),g.subVectors(o,a),m.cross(g),r.setXYZ(y+0,m.x,m.y,m.z),r.setXYZ(y+1,m.x,m.y,m.z),r.setXYZ(y+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(f,d){let h=f.array,m=f.itemSize,g=f.normalized,y=new h.constructor(d.length*m),b=0,_=0;for(let w=0,x=d.length;w<x;w++){f.isInterleavedBufferAttribute?b=d[w]*f.data.stride+f.offset:b=d[w]*m;for(let S=0;S<m;S++)y[_++]=h[b++]}return new an(y,m,g)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,r=this.index.array,o=this.attributes;for(let f in o){let d=o[f],h=e(d,r);t.setAttribute(f,h)}let a=this.morphAttributes;for(let f in a){let d=[],h=a[f];for(let m=0,g=h.length;m<g;m++){let y=h[m],b=e(y,r);d.push(b)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let f=0,d=u.length;f<d;f++){let h=u[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let d in r){let h=r[d];e.data.attributes[d]=h.toJSON(e.data)}let o={},a=!1;for(let d in this.morphAttributes){let h=this.morphAttributes[d],m=[];for(let g=0,y=h.length;g<y;g++){let b=h[g];m.push(b.toJSON(e.data))}m.length>0&&(o[d]=m,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));let f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let o=e.attributes;for(let h in o){let m=o[h];this.setAttribute(h,m.clone(t))}let a=e.morphAttributes;for(let h in a){let m=[],g=a[h];for(let y=0,b=g.length;y<b;y++)m.push(g[y].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;let u=e.groups;for(let h=0,m=u.length;h<m;h++){let g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}let f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ad=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=h0,this.updateRanges=[],this.version=0,this.uuid=Pr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,a=this.stride;o<a;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=P_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let r=new this.array.constructor(e.arrayBuffers[t]),o=new this.constructor(r,this.stride);return o.setUsage(this.usage),o}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=P_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}};function P_(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Pr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var hi=new U,ld=class n{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o,this._normalizationScale=e!==void 0?_h(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=a,this}clone(e){if(e===void 0){xu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let r=0;r<this.count;r++){let o=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[o+a])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let r=0;r<this.count;r++){let o=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):v0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):y0(e,this.data.array)}},Qm=new U,tA=new U,nA=new mt,Mr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let o=Qm.subVectors(r,t).cross(tA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let o=e.delta(Qm),a=this.normal.dot(o);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let u=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||nA.getNormalMatrix(e),o=this.coplanarPoint(Qm).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},iA=0,$r=class extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iA++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=vl,this.side=ao,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$g,this.blendDst=jg,this.blendEquation=$o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=HS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yf,this.stencilZFail=Yf,this.stencilZPass=Yf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){let u=[];for(let f in a){let d=a[f];delete d.metadata,u.push(d)}return u}if(t){let a=o(e.textures),u=o(e.images);a.length>0&&(r.textures=a),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Mr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new he().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let o=t.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new U,Km=new U,Tf=new U,Af=new U,to=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Km.copy(e).add(t).multiplyScalar(.5),Tf.copy(t).sub(e).normalize(),Af.copy(this.origin).sub(Km);let a=e.distanceTo(t)*.5,u=-this.direction.dot(Tf),f=Af.dot(this.direction),d=-Af.dot(Tf),h=Af.lengthSq(),m=Math.abs(1-u*u),g,y,b,_;if(m>0)if(g=u*d-f,y=u*f-d,_=a*m,g>=0)if(y>=-_)if(y<=_){let w=1/m;g*=w,y*=w,b=g*(g+u*y+2*f)+y*(u*g+y+2*d)+h}else y=a,g=Math.max(0,-(u*y+f)),b=-g*g+y*(y+2*d)+h;else y=-a,g=Math.max(0,-(u*y+f)),b=-g*g+y*(y+2*d)+h;else y<=-_?(g=Math.max(0,-(-u*a+f)),y=g>0?-a:Math.min(Math.max(-a,-d),a),b=-g*g+y*(y+2*d)+h):y<=_?(g=0,y=Math.min(Math.max(-a,-d),a),b=y*(y+2*d)+h):(g=Math.max(0,-(u*a+f)),y=g>0?a:Math.min(Math.max(-a,-d),a),b=-g*g+y*(y+2*d)+h);else y=u>0?-a:a,g=Math.max(0,-(u*y+f)),b=-g*g+y*(y+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(Km).addScaledVector(Tf,y),b}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let r=gs.dot(this.direction),o=gs.dot(gs)-r*r,a=e.radius*e.radius;if(o>a)return null;let u=Math.sqrt(a-o),f=r-u,d=r+u;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,a,u,f,d,h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,y=this.origin;return h>=0?(r=(e.min.x-y.x)*h,o=(e.max.x-y.x)*h):(r=(e.max.x-y.x)*h,o=(e.min.x-y.x)*h),m>=0?(a=(e.min.y-y.y)*m,u=(e.max.y-y.y)*m):(a=(e.max.y-y.y)*m,u=(e.min.y-y.y)*m),r>u||a>o||((a>r||isNaN(r))&&(r=a),(u<o||isNaN(o))&&(o=u),g>=0?(f=(e.min.z-y.z)*g,d=(e.max.z-y.z)*g):(f=(e.max.z-y.z)*g,d=(e.min.z-y.z)*g),r>d||f>o)||((f>r||r!==r)&&(r=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,r,o,a){let u=this.origin,f=this.direction,d=f.x,h=f.y,m=f.z,g=e.x-u.x,y=e.y-u.y,b=e.z-u.z,_=t.x-u.x,w=t.y-u.y,x=t.z-u.z,S=r.x-u.x,M=r.y-u.y,I=r.z-u.z,T=Math.abs(d),L=Math.abs(h),N=Math.abs(m),E,P,H,D,O,W,J,B,Y,se,q,ge;if(T>=L&&T>=N?(H=d,W=g,Y=_,ge=S,d>=0?(E=h,P=m,D=y,O=b,J=w,B=x,se=M,q=I):(E=m,P=h,D=b,O=y,J=x,B=w,se=I,q=M)):L>=N?(H=h,W=y,Y=w,ge=M,h>=0?(E=m,P=d,D=b,O=g,J=x,B=_,se=I,q=S):(E=d,P=m,D=g,O=b,J=_,B=x,se=S,q=I)):(H=m,W=b,Y=x,ge=I,m>=0?(E=d,P=h,D=g,O=y,J=_,B=w,se=S,q=M):(E=h,P=d,D=y,O=g,J=w,B=_,se=M,q=S)),H===0)return null;let te=E/H,ce=P/H,pe=1/H,Ve=D-te*W,Ye=O-ce*W,ie=J-te*Y,ke=B-ce*Y,Be=se-te*ge,Ke=q-ce*ge,De=Be*ke-Ke*ie,Qe=Ve*Ke-Ye*Be,Ot=ie*Ye-ke*Ve;if(o){if(De<0||Qe<0||Ot<0)return null}else if((De<0||Qe<0||Ot<0)&&(De>0||Qe>0||Ot>0))return null;let nt=De+Qe+Ot;if(nt===0)return null;let yt=pe*(De*W+Qe*Y+Ot*ge);return(nt>0?yt<0:yt>0)?null:this.at(yt/nt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ud=class extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Zg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},I_=new ft,Uo=new to,Rf=new sr,N_=new U,Cf=new U,Pf=new U,If=new U,eg=new U,Nf=new U,L_=new U,Lf=new U,Wi=class extends Ln{constructor(e=new xn,t=new ud){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}getVertexPosition(e,t){let r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);let f=this.morphTargetInfluences;if(a&&f){Nf.set(0,0,0);for(let d=0,h=a.length;d<h;d++){let m=f[d],g=a[d];m!==0&&(eg.fromBufferAttribute(g,e),u?Nf.addScaledVector(eg,m):Nf.addScaledVector(eg.sub(t),m))}t.add(Nf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Rf.copy(r.boundingSphere),Rf.applyMatrix4(a),Uo.copy(e.ray).recast(e.near),!(Rf.containsPoint(Uo.origin)===!1&&(Uo.intersectSphere(Rf,N_)===null||Uo.origin.distanceToSquared(N_)>(e.far-e.near)**2))&&(I_.copy(a).invert(),Uo.copy(e.ray).applyMatrix4(I_),!(r.boundingBox!==null&&Uo.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Uo)))}_computeIntersections(e,t,r){let o,a=this.geometry,u=this.material,f=a.index,d=a.attributes.position,h=a.attributes.uv,m=a.attributes.uv1,g=a.attributes.normal,y=a.groups,b=a.drawRange;if(f!==null)if(Array.isArray(u))for(let _=0,w=y.length;_<w;_++){let x=y[_],S=u[x.materialIndex],M=Math.max(x.start,b.start),I=Math.min(f.count,Math.min(x.start+x.count,b.start+b.count));for(let T=M,L=I;T<L;T+=3){let N=f.getX(T),E=f.getX(T+1),P=f.getX(T+2);o=kf(this,S,e,r,h,m,g,N,E,P),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{let _=Math.max(0,b.start),w=Math.min(f.count,b.start+b.count);for(let x=_,S=w;x<S;x+=3){let M=f.getX(x),I=f.getX(x+1),T=f.getX(x+2);o=kf(this,u,e,r,h,m,g,M,I,T),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let _=0,w=y.length;_<w;_++){let x=y[_],S=u[x.materialIndex],M=Math.max(x.start,b.start),I=Math.min(d.count,Math.min(x.start+x.count,b.start+b.count));for(let T=M,L=I;T<L;T+=3){let N=T,E=T+1,P=T+2;o=kf(this,S,e,r,h,m,g,N,E,P),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{let _=Math.max(0,b.start),w=Math.min(d.count,b.start+b.count);for(let x=_,S=w;x<S;x+=3){let M=x,I=x+1,T=x+2;o=kf(this,u,e,r,h,m,g,M,I,T),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}};function rA(n,e,t,r,o,a,u,f){let d;if(e.side===mi?d=r.intersectTriangle(u,a,o,!0,f):d=r.intersectTriangle(o,a,u,e.side===ao,f),d===null)return null;Lf.copy(f),Lf.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Lf);return h<t.near||h>t.far?null:{distance:h,point:Lf.clone(),object:n}}function kf(n,e,t,r,o,a,u,f,d,h){n.getVertexPosition(f,Cf),n.getVertexPosition(d,Pf),n.getVertexPosition(h,If);let m=rA(n,e,t,r,Cf,Pf,If,L_);if(m){let g=new U;eo.getBarycoord(L_,Cf,Pf,If,g),o&&(m.uv=eo.getInterpolatedAttribute(o,f,d,h,g,new he)),a&&(m.uv1=eo.getInterpolatedAttribute(a,f,d,h,g,new he)),u&&(m.normal=eo.getInterpolatedAttribute(u,f,d,h,g,new U),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));let y={a:f,b:d,c:h,normal:new U,materialIndex:0};eo.getNormal(Cf,Pf,If,y.normal),m.face=y,m.barycoord=g}return m}var cu=new jt,k_=new jt,D_=new jt,sA=new jt,F_=new ft,Df=new U,tg=new sr,U_=new ft,ng=new to,pg=class extends Wi{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ug,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,Df),this.boundingBox.expandByPoint(Df)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sr),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,Df),this.boundingSphere.expandByPoint(Df)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let r=this.material,o=this.matrixWorld;r!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tg.copy(this.boundingSphere),tg.applyMatrix4(o),e.ray.intersectsSphere(tg)!==!1&&(U_.copy(o).invert(),ng.copy(e.ray).applyMatrix4(U_),!(this.boundingBox!==null&&ng.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ng)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new jt,t=this.geometry.attributes.skinWeight;for(let r=0,o=t.count;r<o;r++){e.fromBufferAttribute(t,r);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(r,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ug?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===LS?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let r=this.skeleton,o=this.geometry;k_.fromBufferAttribute(o.attributes.skinIndex,e),D_.fromBufferAttribute(o.attributes.skinWeight,e),t.isVector4?(cu.copy(t),t.set(0,0,0,0)):(cu.set(t.x,t.y,t.z,1),t.set(0,0,0)),cu.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let u=D_.getComponent(a);if(u!==0){let f=k_.getComponent(a);F_.multiplyMatrices(r.bones[f].matrixWorld,r.boneInverses[f]),t.addScaledVector(sA.copy(cu).applyMatrix4(F_),u)}}return t.isVector4&&(t.w=cu.w),t.applyMatrix4(this.bindMatrixInverse)}},cd=class extends Ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},al=class extends ri{constructor(e=null,t=1,r=1,o,a,u,f,d,h=Gn,m=Gn,g,y){super(null,u,f,d,h,m,o,a,g,y),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},z_=new ft,oA=new ft,mg=class n{constructor(e=[],t=[]){this.uuid=Pr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,o=this.bones.length;r<o;r++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let r=new ft;this.bones[e]&&r.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let r=this.bones[e];r&&r.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let r=this.bones[e];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let e=this.bones,t=this.boneInverses,r=this.boneMatrices,o=this.boneTexture;for(let a=0,u=e.length;a<u;a++){let f=e[a]?e[a].matrixWorld:oA;z_.multiplyMatrices(f,t[a]),z_.toArray(r,a*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let r=new al(t,e,e,Ti,qi);return r.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=r,this}getBoneByName(e){for(let t=0,r=this.bones.length;t<r;t++){let o=this.bones[t];if(o.name===e)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let r=0,o=e.bones.length;r<o;r++){let a=e.bones[r],u=t[a];u===void 0&&(Je("Skeleton: No bone found with UUID:",a),u=new cd),this.bones.push(u),this.boneInverses.push(new ft().fromArray(e.boneInverses[r]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,r=this.boneInverses;for(let o=0,a=t.length;o<a;o++){let u=t[o];e.bones.push(u.uuid);let f=r[o];e.boneInverses.push(f.toArray())}return e}},ll=class extends an{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Za=new ft,O_=new ft,Ff=[],B_=new Gi,aA=new ft,fu=new Wi,du=new sr,gg=class extends Wi{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ll(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,aA)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Za),B_.copy(e.boundingBox).applyMatrix4(Za),this.boundingBox.union(B_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Za),du.copy(e.boundingSphere).applyMatrix4(Za),this.boundingSphere.union(du)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,a=r.length+1,u=e*a+1;for(let f=0;f<r.length;f++)r[f]=o[u+f]}raycast(e,t){let r=this.matrixWorld,o=this.count;if(fu.geometry=this.geometry,fu.material=this.material,fu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),du.copy(this.boundingSphere),du.applyMatrix4(r),e.ray.intersectsSphere(du)!==!1))for(let a=0;a<o;a++){this.getMatrixAt(a,Za),O_.multiplyMatrices(r,Za),fu.matrixWorld=O_,fu.raycast(e,Ff);for(let u=0,f=Ff.length;u<f;u++){let d=Ff[u];d.instanceId=a,d.object=this,t.push(d)}Ff.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(o*this.count),o,this.count,Od,qi));let a=this.morphTexture.source.data.data,u=0;for(let h=0;h<r.length;h++)u+=r[h];let f=this.geometry.morphTargetsRelative?1:1-u,d=o*e;return a[d]=f,a.set(r,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zo=new sr,lA=new he(.5,.5),Uf=new U,no=class{constructor(e=new Mr,t=new Mr,r=new Mr,o=new Mr,a=new Mr,u=new Mr){this.planes=[e,t,r,o,a,u]}set(e,t,r,o,a,u){let f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(a),f[5].copy(u),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=rr,r=!1){let o=this.planes,a=e.elements,u=a[0],f=a[1],d=a[2],h=a[3],m=a[4],g=a[5],y=a[6],b=a[7],_=a[8],w=a[9],x=a[10],S=a[11],M=a[12],I=a[13],T=a[14],L=a[15];if(o[0].setComponents(h-u,b-m,S-_,L-M).normalize(),o[1].setComponents(h+u,b+m,S+_,L+M).normalize(),o[2].setComponents(h+f,b+g,S+w,L+I).normalize(),o[3].setComponents(h-f,b-g,S-w,L-I).normalize(),r)o[4].setComponents(d,y,x,T).normalize(),o[5].setComponents(h-d,b-y,S-x,L-T).normalize();else if(o[4].setComponents(h-d,b-y,S-x,L-T).normalize(),t===rr)o[5].setComponents(h+d,b+y,S+x,L+T).normalize();else if(t===nl)o[5].setComponents(d,y,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zo)}intersectsSprite(e){zo.center.set(0,0,0);let t=lA.distanceTo(e.center);return zo.radius=.7071067811865476+t,zo.applyMatrix4(e.matrixWorld),this.intersectsSphere(zo)}intersectsSphere(e){let t=this.planes,r=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let o=t[r];if(Uf.x=o.normal.x>0?e.max.x:e.min.x,Uf.y=o.normal.y>0?e.max.y:e.min.y,Uf.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Uf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},H_=new ft,fd=class n{constructor(){this.coordinateSystem=rr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){let a=t[o];H_.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r[o]===void 0&&(r[o]=new no),r[o].setFromProjectionMatrix(H_,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new no),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new n().copy(this)}};var dd=class extends $r{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hd=new U,pd=new U,V_=new ft,hu=new to,zf=new sr,ig=new U,G_=new U,Au=class extends Ln{constructor(e=new xn,t=new dd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let o=1,a=t.count;o<a;o++)hd.fromBufferAttribute(t,o-1),pd.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=hd.distanceTo(pd);e.setAttribute("lineDistance",new Et(r,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,o=this.matrixWorld,a=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),zf.copy(r.boundingSphere),zf.applyMatrix4(o),zf.radius+=a,e.ray.intersectsSphere(zf)===!1)return;V_.copy(o).invert(),hu.copy(e.ray).applyMatrix4(V_);let f=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=this.isLineSegments?2:1,m=r.index,y=r.attributes.position;if(m!==null){let b=Math.max(0,u.start),_=Math.min(m.count,u.start+u.count);for(let w=b,x=_-1;w<x;w+=h){let S=m.getX(w),M=m.getX(w+1),I=Of(this,e,hu,d,S,M,w);I&&t.push(I)}if(this.isLineLoop){let w=m.getX(_-1),x=m.getX(b),S=Of(this,e,hu,d,w,x,_-1);S&&t.push(S)}}else{let b=Math.max(0,u.start),_=Math.min(y.count,u.start+u.count);for(let w=b,x=_-1;w<x;w+=h){let S=Of(this,e,hu,d,w,w+1,w);S&&t.push(S)}if(this.isLineLoop){let w=Of(this,e,hu,d,_-1,b,_-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}};function Of(n,e,t,r,o,a,u){let f=n.geometry.attributes.position;if(hd.fromBufferAttribute(f,o),pd.fromBufferAttribute(f,a),t.distanceSqToSegment(hd,pd,ig,G_)>r)return;ig.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(ig);if(!(h<e.near||h>e.far))return{distance:h,point:G_.clone().applyMatrix4(n.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:n}}var W_=new U,X_=new U,vg=class extends Au{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let o=0,a=t.count;o<a;o+=2)W_.fromBufferAttribute(t,o),X_.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+W_.distanceTo(X_);e.setAttribute("lineDistance",new Et(r,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yg=class extends Au{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},md=class extends $r{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},q_=new ft,bg=new to,Bf=new sr,Hf=new U,_g=class extends Ln{constructor(e=new xn,t=new md){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,o=this.matrixWorld,a=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Bf.copy(r.boundingSphere),Bf.applyMatrix4(o),Bf.radius+=a,e.ray.intersectsSphere(Bf)===!1)return;q_.copy(o).invert(),bg.copy(e.ray).applyMatrix4(q_);let f=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=r.index,g=r.attributes.position;if(h!==null){let y=Math.max(0,u.start),b=Math.min(h.count,u.start+u.count);for(let _=y,w=b;_<w;_++){let x=h.getX(_);Hf.fromBufferAttribute(g,x),Y_(Hf,x,d,o,e,t,this)}}else{let y=Math.max(0,u.start),b=Math.min(g.count,u.start+u.count);for(let _=y,w=b;_<w;_++)Hf.fromBufferAttribute(g,_),Y_(Hf,_,d,o,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}};function Y_(n,e,t,r,o,a,u){let f=bg.distanceSqToPoint(n);if(f<t){let d=new U;bg.closestPointToPoint(n,d),d.applyMatrix4(r);let h=o.ray.origin.distanceTo(d);if(h<o.near||h>o.far)return;a.push({distance:h,distanceToRay:Math.sqrt(f),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}var Ru=class extends ri{constructor(e=[],t=jo,r,o,a,u,f,d,h,m){super(e,t,r,o,a,u,f,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jr=class extends ri{constructor(e,t,r,o,a,u,f,d,h){super(e,t,r,o,a,u,f,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ss=class extends ri{constructor(e,t,r=Rr,o,a,u,f=Gn,d=Gn,h,m=bs,g=1){if(m!==bs&&m!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let y={width:e,height:t,depth:g};super(y,o,a,u,f,d,m,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cu=class extends Ss{constructor(e,t=Rr,r=jo,o,a,u=Gn,f=Gn,d,h=bs){let m={width:e,height:e,depth:1},g=[m,m,m,m,m,m];super(e,e,t,r,o,a,u,f,d,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pu=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},io=class n extends xn{constructor(e=1,t=1,r=1,o=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:a,depthSegments:u};let f=this;o=Math.floor(o),a=Math.floor(a),u=Math.floor(u);let d=[],h=[],m=[],g=[],y=0,b=0;_("z","y","x",-1,-1,r,t,e,u,a,0),_("z","y","x",1,-1,r,t,-e,u,a,1),_("x","z","y",1,1,e,r,t,o,u,2),_("x","z","y",1,-1,e,r,-t,o,u,3),_("x","y","z",1,-1,e,t,r,o,a,4),_("x","y","z",-1,-1,e,t,-r,o,a,5),this.setIndex(d),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(m,3)),this.setAttribute("uv",new Et(g,2));function _(w,x,S,M,I,T,L,N,E,P,H){let D=T/E,O=L/P,W=T/2,J=L/2,B=N/2,Y=E+1,se=P+1,q=0,ge=0,te=new U;for(let ce=0;ce<se;ce++){let pe=ce*O-J;for(let Ve=0;Ve<Y;Ve++){let Ye=Ve*D-W;te[w]=Ye*M,te[x]=pe*I,te[S]=B,h.push(te.x,te.y,te.z),te[w]=0,te[x]=0,te[S]=N>0?1:-1,m.push(te.x,te.y,te.z),g.push(Ve/E),g.push(1-ce/P),q+=1}}for(let ce=0;ce<P;ce++)for(let pe=0;pe<E;pe++){let Ve=y+pe+Y*ce,Ye=y+pe+Y*(ce+1),ie=y+(pe+1)+Y*(ce+1),ke=y+(pe+1)+Y*ce;d.push(Ve,Ye,ke),d.push(Ye,ie,ke),ge+=6}f.addGroup(b,ge,H),b+=ge,y+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Sg=class n extends xn{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);let a=[],u=[],f=[],d=[],h=new U,m=new he;u.push(0,0,0),f.push(0,0,1),d.push(.5,.5);for(let g=0,y=3;g<=t;g++,y+=3){let b=r+g/t*o;h.x=e*Math.cos(b),h.y=e*Math.sin(b),u.push(h.x,h.y,h.z),f.push(0,0,1),m.x=(u[y]/e+1)/2,m.y=(u[y+1]/e+1)/2,d.push(m.x,m.y)}for(let g=1;g<=t;g++)a.push(g,g+1,0);this.setIndex(a),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wr=class n extends xn{constructor(e=1,t=1,r=1,o=32,a=1,u=!1,f=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:a,openEnded:u,thetaStart:f,thetaLength:d};let h=this;o=Math.floor(o),a=Math.floor(a);let m=[],g=[],y=[],b=[],_=0,w=[],x=r/2,S=0;M(),u===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(m),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(y,3)),this.setAttribute("uv",new Et(b,2));function M(){let T=new U,L=new U,N=0,E=(t-e)/r;for(let P=0;P<=a;P++){let H=[],D=P/a,O=D*(t-e)+e;for(let W=0;W<=o;W++){let J=W/o,B=J*d+f,Y=Math.sin(B),se=Math.cos(B);L.x=O*Y,L.y=-D*r+x,L.z=O*se,g.push(L.x,L.y,L.z),T.set(Y,E,se).normalize(),y.push(T.x,T.y,T.z),b.push(J,1-D),H.push(_++)}w.push(H)}for(let P=0;P<o;P++)for(let H=0;H<a;H++){let D=w[H][P],O=w[H+1][P],W=w[H+1][P+1],J=w[H][P+1];(e>0||H!==0)&&(m.push(D,O,J),N+=3),(t>0||H!==a-1)&&(m.push(O,W,J),N+=3)}h.addGroup(S,N,0),S+=N}function I(T){let L=_,N=new he,E=new U,P=0,H=T===!0?e:t,D=T===!0?1:-1;for(let W=1;W<=o;W++)g.push(0,x*D,0),y.push(0,D,0),b.push(.5,.5),_++;let O=_;for(let W=0;W<=o;W++){let B=W/o*d+f,Y=Math.cos(B),se=Math.sin(B);E.x=H*se,E.y=x*D,E.z=H*Y,g.push(E.x,E.y,E.z),y.push(0,D,0),N.x=Y*.5+.5,N.y=se*.5*D+.5,b.push(N.x,N.y),_++}for(let W=0;W<o;W++){let J=L+W,B=O+W;T===!0?m.push(B,B+1,J):m.push(B+1,B,J),P+=3}h.addGroup(S,P,T===!0?1:2),S+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Iu=class n extends wr{constructor(e=1,t=1,r=32,o=1,a=!1,u=0,f=Math.PI*2){super(0,e,t,r,o,a,u,f),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:u,thetaLength:f}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gd=class n extends xn{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};let a=[],u=[];f(o),h(r),m(),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(a.slice(),3)),this.setAttribute("uv",new Et(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function f(M){let I=new U,T=new U,L=new U;for(let N=0;N<t.length;N+=3)b(t[N+0],I),b(t[N+1],T),b(t[N+2],L),d(I,T,L,M)}function d(M,I,T,L){let N=L+1,E=[];for(let P=0;P<=N;P++){E[P]=[];let H=M.clone().lerp(T,P/N),D=I.clone().lerp(T,P/N),O=N-P;for(let W=0;W<=O;W++)W===0&&P===N?E[P][W]=H:E[P][W]=H.clone().lerp(D,W/O)}for(let P=0;P<N;P++)for(let H=0;H<2*(N-P)-1;H++){let D=Math.floor(H/2);H%2===0?(y(E[P][D+1]),y(E[P+1][D]),y(E[P][D])):(y(E[P][D+1]),y(E[P+1][D+1]),y(E[P+1][D]))}}function h(M){let I=new U;for(let T=0;T<a.length;T+=3)I.x=a[T+0],I.y=a[T+1],I.z=a[T+2],I.normalize().multiplyScalar(M),a[T+0]=I.x,a[T+1]=I.y,a[T+2]=I.z}function m(){let M=new U;for(let I=0;I<a.length;I+=3){M.x=a[I+0],M.y=a[I+1],M.z=a[I+2];let T=x(M)/2/Math.PI+.5,L=S(M)/Math.PI+.5;u.push(T,1-L)}_(),g()}function g(){for(let M=0;M<u.length;M+=6){let I=u[M+0],T=u[M+2],L=u[M+4],N=Math.max(I,T,L),E=Math.min(I,T,L);N>.9&&E<.1&&(I<.2&&(u[M+0]+=1),T<.2&&(u[M+2]+=1),L<.2&&(u[M+4]+=1))}}function y(M){a.push(M.x,M.y,M.z)}function b(M,I){let T=M*3;I.x=e[T+0],I.y=e[T+1],I.z=e[T+2]}function _(){let M=new U,I=new U,T=new U,L=new U,N=new he,E=new he,P=new he;for(let H=0,D=0;H<a.length;H+=9,D+=6){M.set(a[H+0],a[H+1],a[H+2]),I.set(a[H+3],a[H+4],a[H+5]),T.set(a[H+6],a[H+7],a[H+8]),N.set(u[D+0],u[D+1]),E.set(u[D+2],u[D+3]),P.set(u[D+4],u[D+5]),L.copy(M).add(I).add(T).divideScalar(3);let O=x(L);w(N,D+0,M,O),w(E,D+2,I,O),w(P,D+4,T,O)}}function w(M,I,T,L){L<0&&M.x===1&&(u[I]=M.x-1),T.x===0&&T.z===0&&(u[I]=L/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function S(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Nu=class n extends gd{constructor(e=1,t=0){let r=(1+Math.sqrt(5))/2,o=1/r,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-r,0,-o,r,0,o,-r,0,o,r,-o,-r,0,-o,r,0,o,-r,0,o,r,0,-r,0,-o,r,0,-o,-r,0,o,r,0,o],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,u,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,o=this.getPoint(0),a=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),a+=r.distanceTo(o),t.push(a),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),o=0,a=r.length,u;t?u=t:u=e*r[a-1];let f=0,d=a-1,h;for(;f<=d;)if(o=Math.floor(f+(d-f)/2),h=r[o]-u,h<0)f=o+1;else if(h>0)d=o-1;else{d=o;break}if(o=d,r[o]===u)return o/(a-1);let m=r[o],y=r[o+1]-m,b=(u-m)/y;return(o+b)/(a-1)}getTangent(e,t){let o=e-1e-4,a=e+1e-4;o<0&&(o=0),a>1&&(a=1);let u=this.getPoint(o),f=this.getPoint(a),d=t||(u.isVector2?new he:new U);return d.copy(f).sub(u).normalize(),d}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new U,o=[],a=[],u=[],f=new U,d=new ft;for(let b=0;b<=e;b++){let _=b/e;o[b]=this.getTangentAt(_,new U)}a[0]=new U,u[0]=new U;let h=Number.MAX_VALUE,m=Math.abs(o[0].x),g=Math.abs(o[0].y),y=Math.abs(o[0].z);m<=h&&(h=m,r.set(1,0,0)),g<=h&&(h=g,r.set(0,1,0)),y<=h&&r.set(0,0,1),f.crossVectors(o[0],r).normalize(),a[0].crossVectors(o[0],f),u[0].crossVectors(o[0],a[0]);for(let b=1;b<=e;b++){if(a[b]=a[b-1].clone(),u[b]=u[b-1].clone(),f.crossVectors(o[b-1],o[b]),f.length()>Number.EPSILON){f.normalize();let _=Math.acos(wt(o[b-1].dot(o[b]),-1,1));a[b].applyMatrix4(d.makeRotationAxis(f,_))}u[b].crossVectors(o[b],a[b])}if(t===!0){let b=Math.acos(wt(a[0].dot(a[e]),-1,1));b/=e,o[0].dot(f.crossVectors(a[0],a[e]))>0&&(b=-b);for(let _=1;_<=e;_++)a[_].applyMatrix4(d.makeRotationAxis(o[_],b*_)),u[_].crossVectors(o[_],a[_])}return{tangents:o,normals:a,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ul=class extends Xi{constructor(e=0,t=0,r=1,o=1,a=0,u=Math.PI*2,f=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=u,this.aClockwise=f,this.aRotation=d}getPoint(e,t=new he){let r=t,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,u=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=o;for(;a>o;)a-=o;a<Number.EPSILON&&(u?a=0:a=o),this.aClockwise===!0&&!u&&(a===o?a=-o:a=a-o);let f=this.aStartAngle+e*a,d=this.aX+this.xRadius*Math.cos(f),h=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){let m=Math.cos(this.aRotation),g=Math.sin(this.aRotation),y=d-this.aX,b=h-this.aY;d=y*m-b*g+this.aX,h=y*g+b*m+this.aY}return r.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vd=class extends ul{constructor(e,t,r,o,a,u){super(e,t,r,r,o,a,u),this.isArcCurve=!0,this.type="ArcCurve"}};function b0(){let n=0,e=0,t=0,r=0;function o(a,u,f,d){n=a,e=f,t=-3*a+3*u-2*f-d,r=2*a-2*u+f+d}return{initCatmullRom:function(a,u,f,d,h){o(u,f,h*(f-a),h*(d-u))},initNonuniformCatmullRom:function(a,u,f,d,h,m,g){let y=(u-a)/h-(f-a)/(h+m)+(f-u)/m,b=(f-u)/m-(d-u)/(m+g)+(d-f)/g;y*=m,b*=m,o(u,f,y,b)},calc:function(a){let u=a*a,f=u*a;return n+e*a+t*u+r*f}}}var $_=new U,j_=new U,rg=new b0,sg=new b0,og=new b0,cl=class extends Xi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new U){let r=t,o=this.points,a=o.length,u=(a-(this.closed?0:1))*e,f=Math.floor(u),d=u-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/a)+1)*a:d===0&&f===a-1&&(f=a-2,d=1);let h,m;this.closed||f>0?h=o[(f-1)%a]:(j_.subVectors(o[0],o[1]).add(o[0]),h=j_);let g=o[f%a],y=o[(f+1)%a];if(this.closed||f+2<a?m=o[(f+2)%a]:($_.subVectors(o[a-1],o[a-2]).add(o[a-1]),m=$_),this.curveType==="centripetal"||this.curveType==="chordal"){let b=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(g),b),w=Math.pow(g.distanceToSquared(y),b),x=Math.pow(y.distanceToSquared(m),b);w<1e-4&&(w=1),_<1e-4&&(_=w),x<1e-4&&(x=w),rg.initNonuniformCatmullRom(h.x,g.x,y.x,m.x,_,w,x),sg.initNonuniformCatmullRom(h.y,g.y,y.y,m.y,_,w,x),og.initNonuniformCatmullRom(h.z,g.z,y.z,m.z,_,w,x)}else this.curveType==="catmullrom"&&(rg.initCatmullRom(h.x,g.x,y.x,m.x,this.tension),sg.initCatmullRom(h.y,g.y,y.y,m.y,this.tension),og.initCatmullRom(h.z,g.z,y.z,m.z,this.tension));return r.set(rg.calc(d),sg.calc(d),og.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let o=e.points[t];this.points.push(new U().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Z_(n,e,t,r,o){let a=(r-e)*.5,u=(o-t)*.5,f=n*n,d=n*f;return(2*t-2*r+a+u)*d+(-3*t+3*r-2*a-u)*f+a*n+t}function uA(n,e){let t=1-n;return t*t*e}function cA(n,e){return 2*(1-n)*n*e}function fA(n,e){return n*n*e}function yu(n,e,t,r){return uA(n,e)+cA(n,t)+fA(n,r)}function dA(n,e){let t=1-n;return t*t*t*e}function hA(n,e){let t=1-n;return 3*t*t*n*e}function pA(n,e){return 3*(1-n)*n*n*e}function mA(n,e){return n*n*n*e}function bu(n,e,t,r,o){return dA(n,e)+hA(n,t)+pA(n,r)+mA(n,o)}var Lu=class extends Xi{constructor(e=new he,t=new he,r=new he,o=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new he){let r=t,o=this.v0,a=this.v1,u=this.v2,f=this.v3;return r.set(bu(e,o.x,a.x,u.x,f.x),bu(e,o.y,a.y,u.y,f.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yd=class extends Xi{constructor(e=new U,t=new U,r=new U,o=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new U){let r=t,o=this.v0,a=this.v1,u=this.v2,f=this.v3;return r.set(bu(e,o.x,a.x,u.x,f.x),bu(e,o.y,a.y,u.y,f.y),bu(e,o.z,a.z,u.z,f.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ku=class extends Xi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bd=class extends Xi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Du=class extends Xi{constructor(e=new he,t=new he,r=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new he){let r=t,o=this.v0,a=this.v1,u=this.v2;return r.set(yu(e,o.x,a.x,u.x),yu(e,o.y,a.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_d=class extends Xi{constructor(e=new U,t=new U,r=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new U){let r=t,o=this.v0,a=this.v1,u=this.v2;return r.set(yu(e,o.x,a.x,u.x),yu(e,o.y,a.y,u.y),yu(e,o.z,a.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Er=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let r=t,o=this.points,a=(o.length-1)*e,u=Math.floor(a),f=a-u,d=o[u===0?u:u-1],h=o[u],m=o[u>o.length-2?o.length-1:u+1],g=o[u>o.length-3?o.length-1:u+2];return r.set(Z_(f,d.x,h.x,m.x,g.x),Z_(f,d.y,h.y,m.y,g.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let o=e.points[t];this.points.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let o=e.points[t];this.points.push(new he().fromArray(o))}return this}},xg=Object.freeze({__proto__:null,ArcCurve:vd,CatmullRomCurve3:cl,CubicBezierCurve:Lu,CubicBezierCurve3:yd,EllipseCurve:ul,LineCurve:ku,LineCurve3:bd,QuadraticBezierCurve:Du,QuadraticBezierCurve3:_d,SplineCurve:Er}),Sd=class extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xg[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),o=this.getCurveLengths(),a=0;for(;a<o.length;){if(o[a]>=r){let u=o[a]-r,f=this.curves[a],d=f.getLength(),h=d===0?0:1-u/d;return f.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let o=0,a=this.curves;o<a.length;o++){let u=a[o],f=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,d=u.getPoints(f);for(let h=0;h<d.length;h++){let m=d[h];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let o=e.curves[t];this.curves.push(new xg[o.type]().fromJSON(o))}return this.cacheLengths=null,this}},Fu=class extends Sd{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new ku(this.currentPoint.clone(),new he(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){let a=new Du(this.currentPoint.clone(),new he(e,t),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,a,u){let f=new Lu(this.currentPoint.clone(),new he(e,t),new he(r,o),new he(a,u));return this.curves.push(f),this.currentPoint.set(a,u),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new Er(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,a,u){let f=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+f,t+d,r,o,a,u),this}absarc(e,t,r,o,a,u){return this.absellipse(e,t,r,r,o,a,u),this}ellipse(e,t,r,o,a,u,f,d){let h=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+h,t+m,r,o,a,u,f,d),this}absellipse(e,t,r,o,a,u,f,d){let h=new ul(e,t,r,o,a,u,f,d);if(this.curves.length>0){let g=h.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(h);let m=h.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oi=class extends Fu{constructor(e){super(e),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let o=e.holes[t];this.holes.push(new Fu().fromJSON(o))}return this}};function gA(n,e,t=2){let r=e&&e.length,o=r?e[0]*t:n.length,a=QS(n,0,o,t,!0),u=[];if(!a||a.next===a.prev)return u;let f,d,h;if(r&&(a=SA(n,e,a,t)),n.length>80*t){f=n[0],d=n[1];let m=f,g=d;for(let y=t;y<o;y+=t){let b=n[y],_=n[y+1];b<f&&(f=b),_<d&&(d=_),b>m&&(m=b),_>g&&(g=_)}h=Math.max(m-f,g-d),h=h!==0?32767/h:0}return Uu(a,u,t,f,d,h,0),u}function QS(n,e,t,r,o){let a;if(o===NA(n,e,t,r)>0)for(let u=e;u<t;u+=r)a=J_(u/r|0,n[u],n[u+1],a);else for(let u=t-r;u>=e;u-=r)a=J_(u/r|0,n[u],n[u+1],a);return a&&fl(a,a.next)&&(Ou(a),a=a.next),a}function Go(n,e){if(!n)return n;e||(e=n);let t=n,r;do if(r=!1,!t.steiner&&(fl(t,t.next)||vn(t.prev,t,t.next)===0)){if(Ou(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Uu(n,e,t,r,o,a,u){if(!n)return;!u&&a&&TA(n,r,o,a);let f=n;for(;n.prev!==n.next;){let d=n.prev,h=n.next;if(a?yA(n,r,o,a):vA(n)){e.push(d.i,n.i,h.i),Ou(n),n=h.next,f=h.next;continue}if(n=h,n===f){u?u===1?(n=bA(Go(n),e),Uu(n,e,t,r,o,a,2)):u===2&&_A(n,e,t,r,o,a):Uu(Go(n),e,t,r,o,a,1);break}}}function vA(n){let e=n.prev,t=n,r=n.next;if(vn(e,t,r)>=0)return!1;let o=e.x,a=t.x,u=r.x,f=e.y,d=t.y,h=r.y,m=Math.min(o,a,u),g=Math.min(f,d,h),y=Math.max(o,a,u),b=Math.max(f,d,h),_=r.next;for(;_!==e;){if(_.x>=m&&_.x<=y&&_.y>=g&&_.y<=b&&pu(o,f,a,d,u,h,_.x,_.y)&&vn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function yA(n,e,t,r){let o=n.prev,a=n,u=n.next;if(vn(o,a,u)>=0)return!1;let f=o.x,d=a.x,h=u.x,m=o.y,g=a.y,y=u.y,b=Math.min(f,d,h),_=Math.min(m,g,y),w=Math.max(f,d,h),x=Math.max(m,g,y),S=Mg(b,_,e,t,r),M=Mg(w,x,e,t,r),I=n.prevZ,T=n.nextZ;for(;I&&I.z>=S&&T&&T.z<=M;){if(I.x>=b&&I.x<=w&&I.y>=_&&I.y<=x&&I!==o&&I!==u&&pu(f,m,d,g,h,y,I.x,I.y)&&vn(I.prev,I,I.next)>=0||(I=I.prevZ,T.x>=b&&T.x<=w&&T.y>=_&&T.y<=x&&T!==o&&T!==u&&pu(f,m,d,g,h,y,T.x,T.y)&&vn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;I&&I.z>=S;){if(I.x>=b&&I.x<=w&&I.y>=_&&I.y<=x&&I!==o&&I!==u&&pu(f,m,d,g,h,y,I.x,I.y)&&vn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;T&&T.z<=M;){if(T.x>=b&&T.x<=w&&T.y>=_&&T.y<=x&&T!==o&&T!==u&&pu(f,m,d,g,h,y,T.x,T.y)&&vn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function bA(n,e){let t=n;do{let r=t.prev,o=t.next.next;!fl(r,o)&&ex(r,t,t.next,o)&&zu(r,o)&&zu(o,r)&&(e.push(r.i,t.i,o.i),Ou(t),Ou(t.next),t=n=o),t=t.next}while(t!==n);return Go(t)}function _A(n,e,t,r,o,a){let u=n;do{let f=u.next.next;for(;f!==u.prev;){if(u.i!==f.i&&CA(u,f)){let d=tx(u,f);u=Go(u,u.next),d=Go(d,d.next),Uu(u,e,t,r,o,a,0),Uu(d,e,t,r,o,a,0);return}f=f.next}u=u.next}while(u!==n)}function SA(n,e,t,r){let o=[];for(let a=0,u=e.length;a<u;a++){let f=e[a]*r,d=a<u-1?e[a+1]*r:n.length,h=QS(n,f,d,r,!1);h===h.next&&(h.steiner=!0),o.push(RA(h))}o.sort(xA);for(let a=0;a<o.length;a++)t=MA(o[a],t);return t}function xA(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let r=(n.next.y-n.y)/(n.next.x-n.x),o=(e.next.y-e.y)/(e.next.x-e.x);t=r-o}return t}function MA(n,e){let t=wA(n,e);if(!t)return e;let r=tx(t,n);return Go(r,r.next),Go(t,t.next)}function wA(n,e){let t=e,r=n.x,o=n.y,a=-1/0,u;if(fl(n,t))return t;do{if(fl(n,t.next))return t.next;if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let g=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=r&&g>a&&(a=g,u=t.x<t.next.x?t:t.next,g===r))return u}t=t.next}while(t!==e);if(!u)return null;let f=u,d=u.x,h=u.y,m=1/0;t=u;do{if(r>=t.x&&t.x>=d&&r!==t.x&&KS(o<h?r:a,o,d,h,o<h?a:r,o,t.x,t.y)){let g=Math.abs(o-t.y)/(r-t.x);zu(t,n)&&(g<m||g===m&&(t.x>u.x||t.x===u.x&&EA(u,t)))&&(u=t,m=g)}t=t.next}while(t!==f);return u}function EA(n,e){return vn(n.prev,n,e.prev)<0&&vn(e.next,n,n.next)<0}function TA(n,e,t,r){let o=n;do o.z===0&&(o.z=Mg(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,AA(o)}function AA(n){let e,t=1;do{let r=n,o;n=null;let a=null;for(e=0;r;){e++;let u=r,f=0;for(let h=0;h<t&&(f++,u=u.nextZ,!!u);h++);let d=t;for(;f>0||d>0&&u;)f!==0&&(d===0||!u||r.z<=u.z)?(o=r,r=r.nextZ,f--):(o=u,u=u.nextZ,d--),a?a.nextZ=o:n=o,o.prevZ=a,a=o;r=u}a.nextZ=null,t*=2}while(e>1);return n}function Mg(n,e,t,r,o){return n=(n-t)*o|0,e=(e-r)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function RA(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function KS(n,e,t,r,o,a,u,f){return(o-u)*(e-f)>=(n-u)*(a-f)&&(n-u)*(r-f)>=(t-u)*(e-f)&&(t-u)*(a-f)>=(o-u)*(r-f)}function pu(n,e,t,r,o,a,u,f){return!(n===u&&e===f)&&KS(n,e,t,r,o,a,u,f)}function CA(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!PA(n,e)&&(zu(n,e)&&zu(e,n)&&IA(n,e)&&(vn(n.prev,n,e.prev)||vn(n,e.prev,e))||fl(n,e)&&vn(n.prev,n,n.next)>0&&vn(e.prev,e,e.next)>0)}function vn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function fl(n,e){return n.x===e.x&&n.y===e.y}function ex(n,e,t,r){let o=Gf(vn(n,e,t)),a=Gf(vn(n,e,r)),u=Gf(vn(t,r,n)),f=Gf(vn(t,r,e));return!!(o!==a&&u!==f||o===0&&Vf(n,t,e)||a===0&&Vf(n,r,e)||u===0&&Vf(t,n,r)||f===0&&Vf(t,e,r))}function Vf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Gf(n){return n>0?1:n<0?-1:0}function PA(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ex(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function zu(n,e){return vn(n.prev,n,n.next)<0?vn(n,e,n.next)>=0&&vn(n,n.prev,e)>=0:vn(n,e,n.prev)<0||vn(n,n.next,e)<0}function IA(n,e){let t=n,r=!1,o=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&o<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==n);return r}function tx(n,e){let t=wg(n.i,n.x,n.y),r=wg(e.i,e.x,e.y),o=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=o,o.prev=t,r.next=t,t.prev=r,a.next=r,r.prev=a,r}function J_(n,e,t,r){let o=wg(n,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Ou(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wg(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function NA(n,e,t,r){let o=0;for(let a=e,u=t-r;a<t;a+=r)o+=(n[u]-n[a])*(n[a+1]+n[u+1]),u=a;return o}var Eg=class{static triangulate(e,t,r=2){return gA(e,t,r)}},Xr=class n{static area(e){let t=e.length,r=0;for(let o=t-1,a=0;a<t;o=a++)r+=e[o].x*e[a].y-e[a].x*e[o].y;return r*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let r=[],o=[],a=[];Q_(e),K_(r,e);let u=e.length;t.forEach(Q_);for(let d=0;d<t.length;d++)o.push(u),u+=t[d].length,K_(r,t[d]);let f=Eg.triangulate(r,o);for(let d=0;d<f.length;d+=3)a.push(f.slice(d,d+3));return a}};function Q_(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function K_(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Tr=class n extends xn{constructor(e=new oi([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let r=this,o=[],a=[];for(let f=0,d=e.length;f<d;f++){let h=e[f];u(h)}this.setAttribute("position",new Et(o,3)),this.setAttribute("uv",new Et(a,2)),this.computeVertexNormals();function u(f){let d=[],h=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,y=t.bevelEnabled!==void 0?t.bevelEnabled:!0,b=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:b-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,S=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:LA,I,T=!1,L,N,E,P;if(S){I=S.getSpacedPoints(m),T=!0,y=!1;let fe=S.isCatmullRomCurve3?S.closed:!1;L=S.computeFrenetFrames(m,fe),N=new U,E=new U,P=new U}y||(x=0,b=0,_=0,w=0);let H=f.extractPoints(h),D=H.shape,O=H.holes;if(!Xr.isClockWise(D)){D=D.reverse();for(let fe=0,Me=O.length;fe<Me;fe++){let be=O[fe];Xr.isClockWise(be)&&(O[fe]=be.reverse())}}function J(fe){let be=10000000000000001e-36,ze=fe[0];for(let Ie=1;Ie<=fe.length;Ie++){let lt=Ie%fe.length,Ge=fe[lt],ht=Ge.x-ze.x,xt=Ge.y-ze.y,Dt=ht*ht+xt*xt,G=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(ze.x),Math.abs(ze.y)),rn=be*G*G;if(Dt<=rn){fe.splice(lt,1),Ie--;continue}ze=Ge}}J(D),O.forEach(J);let B=O.length,Y=D;for(let fe=0;fe<B;fe++){let Me=O[fe];D=D.concat(Me)}function se(fe,Me,be){return Me||ut("ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(Me,be)}let q=D.length;function ge(fe,Me,be){let ze,Ie,lt,Ge=fe.x-Me.x,ht=fe.y-Me.y,xt=be.x-fe.x,Dt=be.y-fe.y,G=Ge*Ge+ht*ht,rn=Ge*Dt-ht*xt;if(Math.abs(rn)>Number.EPSILON){let pt=Math.sqrt(G),gt=Math.sqrt(xt*xt+Dt*Dt),Ae=Me.x-ht/pt,sn=Me.y+Ge/pt,et=be.x-Dt/gt,it=be.y+xt/gt,k=((et-Ae)*Dt-(it-sn)*xt)/(Ge*Dt-ht*xt);ze=Ae+Ge*k-fe.x,Ie=sn+ht*k-fe.y;let R=ze*ze+Ie*Ie;if(R<=2)return new he(ze,Ie);lt=Math.sqrt(R/2)}else{let pt=!1;Ge>Number.EPSILON?xt>Number.EPSILON&&(pt=!0):Ge<-Number.EPSILON?xt<-Number.EPSILON&&(pt=!0):Math.sign(ht)===Math.sign(Dt)&&(pt=!0),pt?(ze=-ht,Ie=Ge,lt=Math.sqrt(G)):(ze=Ge,Ie=ht,lt=Math.sqrt(G/2))}return new he(ze/lt,Ie/lt)}let te=[];for(let fe=0,Me=Y.length,be=Me-1,ze=fe+1;fe<Me;fe++,be++,ze++)be===Me&&(be=0),ze===Me&&(ze=0),te[fe]=ge(Y[fe],Y[be],Y[ze]);let ce=[],pe,Ve=te.concat();for(let fe=0,Me=B;fe<Me;fe++){let be=O[fe];pe=[];for(let ze=0,Ie=be.length,lt=Ie-1,Ge=ze+1;ze<Ie;ze++,lt++,Ge++)lt===Ie&&(lt=0),Ge===Ie&&(Ge=0),pe[ze]=ge(be[ze],be[lt],be[Ge]);ce.push(pe),Ve=Ve.concat(pe)}let Ye;if(x===0)Ye=Xr.triangulateShape(Y,O);else{let fe=[],Me=[];for(let be=0;be<x;be++){let ze=be/x,Ie=b*Math.cos(ze*Math.PI/2),lt=_*Math.sin(ze*Math.PI/2)+w;for(let Ge=0,ht=Y.length;Ge<ht;Ge++){let xt=se(Y[Ge],te[Ge],lt);Qe(xt.x,xt.y,-Ie),ze===0&&fe.push(xt)}for(let Ge=0,ht=B;Ge<ht;Ge++){let xt=O[Ge];pe=ce[Ge];let Dt=[];for(let G=0,rn=xt.length;G<rn;G++){let pt=se(xt[G],pe[G],lt);Qe(pt.x,pt.y,-Ie),ze===0&&Dt.push(pt)}ze===0&&Me.push(Dt)}}Ye=Xr.triangulateShape(fe,Me)}let ie=Ye.length,ke=_+w;for(let fe=0;fe<q;fe++){let Me=y?se(D[fe],Ve[fe],ke):D[fe];T?(E.copy(L.normals[0]).multiplyScalar(Me.x),N.copy(L.binormals[0]).multiplyScalar(Me.y),P.copy(I[0]).add(E).add(N),Qe(P.x,P.y,P.z)):Qe(Me.x,Me.y,0)}for(let fe=1;fe<=m;fe++)for(let Me=0;Me<q;Me++){let be=y?se(D[Me],Ve[Me],ke):D[Me];T?(E.copy(L.normals[fe]).multiplyScalar(be.x),N.copy(L.binormals[fe]).multiplyScalar(be.y),P.copy(I[fe]).add(E).add(N),Qe(P.x,P.y,P.z)):Qe(be.x,be.y,g/m*fe)}for(let fe=x-1;fe>=0;fe--){let Me=fe/x,be=b*Math.cos(Me*Math.PI/2),ze=_*Math.sin(Me*Math.PI/2)+w;for(let Ie=0,lt=Y.length;Ie<lt;Ie++){let Ge=se(Y[Ie],te[Ie],ze);Qe(Ge.x,Ge.y,g+be)}for(let Ie=0,lt=O.length;Ie<lt;Ie++){let Ge=O[Ie];pe=ce[Ie];for(let ht=0,xt=Ge.length;ht<xt;ht++){let Dt=se(Ge[ht],pe[ht],ze);T?Qe(Dt.x,Dt.y+I[m-1].y,I[m-1].x+be):Qe(Dt.x,Dt.y,g+be)}}}Be(),Ke();function Be(){let fe=o.length/3;if(y){let Me=0,be=q*Me;for(let ze=0;ze<ie;ze++){let Ie=Ye[ze];Ot(Ie[2]+be,Ie[1]+be,Ie[0]+be)}Me=m+x*2,be=q*Me;for(let ze=0;ze<ie;ze++){let Ie=Ye[ze];Ot(Ie[0]+be,Ie[1]+be,Ie[2]+be)}}else{for(let Me=0;Me<ie;Me++){let be=Ye[Me];Ot(be[2],be[1],be[0])}for(let Me=0;Me<ie;Me++){let be=Ye[Me];Ot(be[0]+q*m,be[1]+q*m,be[2]+q*m)}}r.addGroup(fe,o.length/3-fe,0)}function Ke(){let fe=o.length/3,Me=0;De(Y,Me),Me+=Y.length;for(let be=0,ze=O.length;be<ze;be++){let Ie=O[be];De(Ie,Me),Me+=Ie.length}r.addGroup(fe,o.length/3-fe,1)}function De(fe,Me){let be=fe.length;for(;--be>=0;){let ze=be,Ie=be-1;Ie<0&&(Ie=fe.length-1);for(let lt=0,Ge=m+x*2;lt<Ge;lt++){let ht=q*lt,xt=q*(lt+1),Dt=Me+ze+ht,G=Me+Ie+ht,rn=Me+Ie+xt,pt=Me+ze+xt;nt(Dt,G,rn,pt)}}}function Qe(fe,Me,be){d.push(fe),d.push(Me),d.push(be)}function Ot(fe,Me,be){yt(fe),yt(Me),yt(be);let ze=o.length/3,Ie=M.generateTopUV(r,o,ze-3,ze-2,ze-1);dt(Ie[0]),dt(Ie[1]),dt(Ie[2])}function nt(fe,Me,be,ze){yt(fe),yt(Me),yt(ze),yt(Me),yt(be),yt(ze);let Ie=o.length/3,lt=M.generateSideWallUV(r,o,Ie-6,Ie-3,Ie-2,Ie-1);dt(lt[0]),dt(lt[1]),dt(lt[3]),dt(lt[1]),dt(lt[2]),dt(lt[3])}function yt(fe){o.push(d[fe*3+0]),o.push(d[fe*3+1]),o.push(d[fe*3+2])}function dt(fe){a.push(fe.x),a.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return kA(t,r,e)}static fromJSON(e,t){let r=[];for(let a=0,u=e.shapes.length;a<u;a++){let f=t[e.shapes[a]];r.push(f)}let o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new xg[o.type]().fromJSON(o)),new n(r,e.options)}},LA={generateTopUV:function(n,e,t,r,o){let a=e[t*3],u=e[t*3+1],f=e[r*3],d=e[r*3+1],h=e[o*3],m=e[o*3+1];return[new he(a,u),new he(f,d),new he(h,m)]},generateSideWallUV:function(n,e,t,r,o,a){let u=e[t*3],f=e[t*3+1],d=e[t*3+2],h=e[r*3],m=e[r*3+1],g=e[r*3+2],y=e[o*3],b=e[o*3+1],_=e[o*3+2],w=e[a*3],x=e[a*3+1],S=e[a*3+2];return Math.abs(f-m)<Math.abs(u-h)?[new he(u,1-d),new he(h,1-g),new he(y,1-_),new he(w,1-S)]:[new he(f,1-d),new he(m,1-g),new he(b,1-_),new he(x,1-S)]}};function kA(n,e,t){if(t.shapes=[],Array.isArray(n))for(let r=0,o=n.length;r<o;r++){let a=n[r];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xs=class n extends xn{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,r=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:o},t=Math.floor(t),o=wt(o,0,Math.PI*2);let a=[],u=[],f=[],d=[],h=[],m=1/t,g=new U,y=new he,b=new U,_=new U,w=new U,x=0,S=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,S=e[M+1].y-e[M].y,b.x=S*1,b.y=-x,b.z=S*0,w.copy(b),b.normalize(),d.push(b.x,b.y,b.z);break;case e.length-1:w.normalize(),d.push(w.x,w.y,w.z);break;default:x=e[M+1].x-e[M].x,S=e[M+1].y-e[M].y,b.x=S*1,b.y=-x,b.z=S*0,_.copy(b),b.x+=w.x,b.y+=w.y,b.z+=w.z,b.normalize(),d.push(b.x,b.y,b.z),w.copy(_)}for(let M=0;M<=t;M++){let I=r+M*m*o,T=Math.sin(I),L=Math.cos(I);for(let N=0;N<=e.length-1;N++){g.x=e[N].x*T,g.y=e[N].y,g.z=e[N].x*L,u.push(g.x,g.y,g.z),y.x=M/t,y.y=N/(e.length-1),f.push(y.x,y.y);let E=d[3*N+0]*T,P=d[3*N+1],H=d[3*N+0]*L;h.push(E,P,H)}}for(let M=0;M<t;M++)for(let I=0;I<e.length-1;I++){let T=I+M*e.length,L=T,N=T+e.length,E=T+e.length+1,P=T+1;a.push(L,N,P),a.push(E,P,N)}this.setIndex(a),this.setAttribute("position",new Et(u,3)),this.setAttribute("uv",new Et(f,2)),this.setAttribute("normal",new Et(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ar=class n extends xn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};let a=e/2,u=t/2,f=Math.floor(r),d=Math.floor(o),h=f+1,m=d+1,g=e/f,y=t/d,b=[],_=[],w=[],x=[];for(let S=0;S<m;S++){let M=S*y-u;for(let I=0;I<h;I++){let T=I*g-a;_.push(T,-M,0),w.push(0,0,1),x.push(I/f),x.push(1-S/d)}}for(let S=0;S<d;S++)for(let M=0;M<f;M++){let I=M+h*S,T=M+h*(S+1),L=M+1+h*(S+1),N=M+1+h*S;b.push(I,T,N),b.push(T,L,N)}this.setIndex(b),this.setAttribute("position",new Et(_,3)),this.setAttribute("normal",new Et(w,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Tg=class n extends xn{constructor(e=.5,t=1,r=32,o=1,a=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:a,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);let f=[],d=[],h=[],m=[],g=e,y=(t-e)/o,b=new U,_=new he;for(let w=0;w<=o;w++){for(let x=0;x<=r;x++){let S=a+x/r*u;b.x=g*Math.cos(S),b.y=g*Math.sin(S),d.push(b.x,b.y,b.z),h.push(0,0,1),_.x=(b.x/t+1)/2,_.y=(b.y/t+1)/2,m.push(_.x,_.y)}g+=y}for(let w=0;w<o;w++){let x=w*(r+1);for(let S=0;S<r;S++){let M=S+x,I=M,T=M+r+1,L=M+r+2,N=M+1;f.push(I,T,N),f.push(T,L,N)}}this.setIndex(f),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Bu=class n extends xn{constructor(e=new oi([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let r=[],o=[],a=[],u=[],f=0,d=0;if(Array.isArray(e)===!1)h(e);else for(let m=0;m<e.length;m++)h(e[m]),this.addGroup(f,d,m),f+=d,d=0;this.setIndex(r),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(a,3)),this.setAttribute("uv",new Et(u,2));function h(m){let g=o.length/3,y=m.extractPoints(t),b=y.shape,_=y.holes;Xr.isClockWise(b)===!1&&(b=b.reverse());for(let x=0,S=_.length;x<S;x++){let M=_[x];Xr.isClockWise(M)===!0&&(_[x]=M.reverse())}let w=Xr.triangulateShape(b,_);for(let x=0,S=_.length;x<S;x++){let M=_[x];b=b.concat(M)}for(let x=0,S=b.length;x<S;x++){let M=b[x];o.push(M.x,M.y,0),a.push(0,0,1),u.push(M.x,M.y)}for(let x=0,S=w.length;x<S;x++){let M=w[x],I=M[0]+g,T=M[1]+g,L=M[2]+g;r.push(I,T,L),d+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return DA(t,e)}static fromJSON(e,t){let r=[];for(let o=0,a=e.shapes.length;o<a;o++){let u=t[e.shapes[o]];r.push(u)}return new n(r,e.curveSegments)}};function DA(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let o=n[t];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e}var Zr=class n extends xn{constructor(e=1,t=32,r=16,o=0,a=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:a,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));let d=Math.min(u+f,Math.PI),h=0,m=[],g=new U,y=new U,b=[],_=[],w=[],x=[];for(let S=0;S<=r;S++){let M=[],I=S/r,T=u+I*f,L=e*Math.cos(T),N=Math.sqrt(e*e-L*L),E=0;S===0&&u===0?E=.5/t:S===r&&d===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){let H=P/t,D=o+H*a;g.x=-N*Math.cos(D),g.y=L,g.z=N*Math.sin(D),_.push(g.x,g.y,g.z),y.copy(g).normalize(),w.push(y.x,y.y,y.z),x.push(H+E,1-I),M.push(h++)}m.push(M)}for(let S=0;S<r;S++)for(let M=0;M<t;M++){let I=m[S][M+1],T=m[S][M],L=m[S+1][M],N=m[S+1][M+1];(S!==0||u>0)&&b.push(I,T,N),(S!==r-1||d<Math.PI)&&b.push(T,L,N)}this.setIndex(b),this.setAttribute("position",new Et(_,3)),this.setAttribute("normal",new Et(w,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Jo(n){let e={};for(let t in n){e[t]={};for(let r in n[t]){let o=n[t][r];if(eS(o))o.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(eS(o[0])){let a=[];for(let u=0,f=o.length;u<f;u++)a[u]=o[u].clone();e[t][r]=a}else e[t][r]=o.slice();else e[t][r]=o}}return e}function li(n){let e={};for(let t=0;t<n.length;t++){let r=Jo(n[t]);for(let o in r)e[o]=r[o]}return e}function eS(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function FA(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var nx={clone:Jo,merge:li},UA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,or=class extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UA,this.fragmentShader=zA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jo(e.uniforms),this.uniformsGroups=FA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new je().setHex(o.value);break;case"v2":this.uniforms[r].value=new he().fromArray(o.value);break;case"v3":this.uniforms[r].value=new U().fromArray(o.value);break;case"v4":this.uniforms[r].value=new jt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new mt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new ft().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xd=class extends or{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends $r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Md=class extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=OS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wd=class extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ks(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function mu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function OA(n){function e(o,a){return n[o]-n[a]}let t=n.length,r=new Array(t);for(let o=0;o!==t;++o)r[o]=o;return r.sort(e),r}function tS(n,e,t){let r=n.length,o=new n.constructor(r);for(let a=0,u=0;u!==r;++a){let f=t[a]*e;for(let d=0;d!==e;++d)o[u++]=n[f+d]}return o}function BA(n,e,t,r){let o=1,a=n[0];for(;a!==void 0&&a[r]===void 0;)a=n[o++];if(a===void 0)return;let u=a[r];if(u!==void 0)if(Array.isArray(u))do u=a[r],u!==void 0&&(e.push(a.time),t.push(...u)),a=n[o++];while(a!==void 0);else if(u.toArray!==void 0)do u=a[r],u!==void 0&&(e.push(a.time),u.toArray(t,t.length)),a=n[o++];while(a!==void 0);else do u=a[r],u!==void 0&&(e.push(a.time),t.push(u)),a=n[o++];while(a!==void 0)}var ro=class{constructor(e,t,r,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,o=t[r],a=t[r-1];e:{t:{let u;n:{i:if(!(e<o)){for(let f=r+2;;){if(o===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===f)break;if(a=o,o=t[++r],e<o)break t}u=t.length;break n}if(!(e>=a)){let f=t[1];e<f&&(r=2,a=f);for(let d=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===d)break;if(o=a,a=t[--r-1],e>=a)break t}u=r,r=0;break n}break e}for(;r<u;){let f=r+u>>>1;e<t[f]?u=f:r=f+1}if(o=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,o)}return this.interpolate_(r,a,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o;for(let u=0;u!==o;++u)t[u]=r[a+u];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ed=class extends ro{constructor(e,t,r,o){super(e,t,r,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fg,endingEnd:fg}}intervalChanged_(e,t,r){let o=this.parameterPositions,a=e-2,u=e+1,f=o[a],d=o[u];if(f===void 0)switch(this.getSettings_().endingStart){case dg:a=e,f=2*t-r;break;case hg:a=o.length-2,f=t+o[a]-o[a+1];break;default:a=e,f=r}if(d===void 0)switch(this.getSettings_().endingEnd){case dg:u=e,d=2*r-t;break;case hg:u=1,d=r+o[1]-o[0];break;default:u=e-1,d=t}let h=(r-t)*.5,m=this.valueSize;this._weightPrev=h/(t-f),this._weightNext=h/(d-r),this._offsetPrev=a*m,this._offsetNext=u*m}interpolate_(e,t,r,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=e*f,h=d-f,m=this._offsetPrev,g=this._offsetNext,y=this._weightPrev,b=this._weightNext,_=(r-t)/(o-t),w=_*_,x=w*_,S=-y*x+2*y*w-y*_,M=(1+y)*x+(-1.5-2*y)*w+(-.5+y)*_+1,I=(-1-b)*x+(1.5+b)*w+.5*_,T=b*x-b*w;for(let L=0;L!==f;++L)a[L]=S*u[m+L]+M*u[h+L]+I*u[d+L]+T*u[g+L];return a}},Td=class extends ro{constructor(e,t,r,o){super(e,t,r,o)}interpolate_(e,t,r,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=e*f,h=d-f,m=(r-t)/(o-t),g=1-m;for(let y=0;y!==f;++y)a[y]=u[h+y]*g+u[d+y]*m;return a}},Ad=class extends ro{constructor(e,t,r,o){super(e,t,r,o)}interpolate_(e){return this.copySampleValue_(e-1)}},Rd=class extends ro{interpolate_(e,t,r,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=e*f,h=d-f,m=this.inTangents,g=this.outTangents;if(!m||!g){let _=(r-t)/(o-t),w=1-_;for(let x=0;x!==f;++x)a[x]=u[h+x]*w+u[d+x]*_;return a}let y=f*2,b=e-1;for(let _=0;_!==f;++_){let w=u[h+_],x=u[d+_],S=b*y+_*2,M=g[S],I=g[S+1],T=e*y+_*2,L=m[T],N=m[T+1],E=VA(r,t,M,L,o);a[_]=ix(E,w,I,N,x)}return a}};function ix(n,e,t,r,o){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*r+n*n*n*o}function HA(n,e,t,r,o){let a=1-n;return 3*a*a*(t-e)+6*a*n*(r-t)+3*n*n*(o-r)}function VA(n,e,t,r,o){let a=(n-e)/(o-e);for(let u=0;u<8;u++){let f=ix(a,e,t,r,o)-n;if(Math.abs(f)<1e-10)break;let d=HA(a,e,t,r,o);if(Math.abs(d)<1e-10)break;a=Math.max(0,Math.min(1,a-f/d))}return a}var Ei=class{constructor(e,t,r,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(r,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let o=e.getInterpolation();o!==e.DefaultInterpolation&&(r.interpolation=o),mu(e.settings)&&(r.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _u:t=this.InterpolantFactoryMethodDiscrete;break;case id:t=this.InterpolantFactoryMethodLinear;break;case qf:t=this.InterpolantFactoryMethodSmooth;break;case cg:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return Je("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _u;case this.InterpolantFactoryMethodLinear:return id;case this.InterpolantFactoryMethodSmooth:return qf;case this.InterpolantFactoryMethodBezier:return cg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,o=t.length;r!==o;++r)t[r]+=e;mu(this.settings)&&(nS(this.settings.inTangents,e),nS(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,o=t.length;r!==o;++r)t[r]*=e;mu(this.settings)&&(iS(this.settings.inTangents,e),iS(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,o=r.length,a=0,u=o-1;for(;a!==o&&r[a]<e;)++a;for(;u!==-1&&r[u]>t;)--u;if(++u,a!==0||u!==o){a>=u&&(u=Math.max(u,1),a=u-1);let f=this.getValueSize();this.times=r.slice(a,u),this.values=this.values.slice(a*f,u*f)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,o=this.values,a=r.length;a===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let u=null;for(let f=0;f!==a;f++){let d=r[f];if(typeof d=="number"&&isNaN(d)){ut("KeyframeTrack: Time is not a valid number.",this,f,d),e=!1;break}if(u!==null&&u>d){ut("KeyframeTrack: Out of order keys.",this,f,d,u),e=!1;break}u=d}if(o!==void 0&&TT(o))for(let f=0,d=o.length;f!==d;++f){let h=o[f];if(isNaN(h)){ut("KeyframeTrack: Value is not a valid number.",this,f,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),o=this.getInterpolation()===qf,a=e.length-1,u=1;for(let f=1;f<a;++f){let d=!1,h=e[f],m=e[f+1];if(h!==m&&(f!==1||h!==e[0]))if(o)d=!0;else{let g=f*r,y=g-r,b=g+r;for(let _=0;_!==r;++_){let w=t[g+_];if(w!==t[y+_]||w!==t[b+_]){d=!0;break}}}if(d){if(f!==u){e[u]=e[f];let g=f*r,y=u*r;for(let b=0;b!==r;++b)t[y+b]=t[g+b]}++u}}if(a>0){e[u]=e[a];for(let f=a*r,d=u*r,h=0;h!==r;++h)t[d+h]=t[f+h];++u}return u!==e.length?(this.times=e.slice(0,u),this.values=t.slice(0,u*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,o=new r(this.name,e,t);return o.createInterpolant=this.createInterpolant,mu(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};function nS(n,e){for(let t=0,r=n.length;t!==r;t+=2)n[t]+=e}function iS(n,e){for(let t=0,r=n.length;t!==r;t+=2)n[t]*=e}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=id;var Ms=class extends Ei{constructor(e,t,r){super(e,t,r)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=_u;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Hu=class extends Ei{constructor(e,t,r,o){super(e,t,r,o)}};Hu.prototype.ValueTypeName="color";var dl=class extends Ei{constructor(e,t,r,o){super(e,t,r,o)}};dl.prototype.ValueTypeName="number";var Cd=class extends ro{constructor(e,t,r,o){super(e,t,r,o)}interpolate_(e,t,r,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=(r-t)/(o-t),h=e*f;for(let m=h+f;h!==m;h+=4)Qn.slerpFlat(a,0,u,h-f,u,h,d);return a}},hl=class extends Ei{constructor(e,t,r,o){super(e,t,r,o)}InterpolantFactoryMethodLinear(e){return new Cd(this.times,this.values,this.getValueSize(),e)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Ei{constructor(e,t,r){super(e,t,r)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=_u;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Vu=class extends Ei{constructor(e,t,r,o){super(e,t,r,o)}};Vu.prototype.ValueTypeName="vector";var Ag=class{constructor(e="",t=-1,r=[],o=DS){this.name=e,this.tracks=r,this.duration=t,this.blendMode=o,this.uuid=Pr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],r=e.tracks,o=1/(e.fps||1);for(let u=0,f=r.length;u!==f;++u)t.push(WA(r[u]).scale(o));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],r=e.tracks,o={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,u=r.length;a!==u;++a)t.push(Ei.toJSON(r[a]));return o}static CreateFromMorphTargetSequence(e,t,r,o){let a=t.length,u=[];for(let f=0;f<a;f++){let d=[],h=[];d.push((f+a-1)%a,f,(f+1)%a),h.push(0,1,0);let m=OA(d);d=tS(d,1,m),h=tS(h,1,m),!o&&d[0]===0&&(d.push(a),h.push(h[0])),u.push(new dl(".morphTargetInfluences["+t[f].name+"]",d,h).scale(1/r))}return new this(e,-1,u)}static findByName(e,t){let r=e;if(!Array.isArray(e)){let o=e;r=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<r.length;o++)if(r[o].name===t)return r[o];return null}static CreateClipsFromMorphTargetSequences(e,t,r){let o={},a=/^([\w-]*?)([\d]+)$/;for(let f=0,d=e.length;f<d;f++){let h=e[f],m=h.name.match(a);if(m&&m.length>1){let g=m[1],y=o[g];y||(o[g]=y=[]),y.push(h)}}let u=[];for(let f in o)u.push(this.CreateFromMorphTargetSequence(f,o[f],t,r));return u}resetDuration(){let e=this.tracks,t=0;for(let r=0,o=e.length;r!==o;++r){let a=this.tracks[r];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let r=0;r<this.tracks.length;r++)e.push(this.tracks[r].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function GA(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return dl;case"vector":case"vector2":case"vector3":case"vector4":return Vu;case"color":return Hu;case"quaternion":return hl;case"bool":case"boolean":return Ms;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function WA(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=GA(n.type);if(n.times===void 0){let r=[],o=[];BA(n.keys,r,o,"value"),n.times=r,n.values=o}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),mu(n.settings)&&(t.settings={inTangents:Ks(n.settings.inTangents,Float32Array),outTangents:Ks(n.settings.outTangents,Float32Array)}),t}var qr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(rS(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!rS(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function rS(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pd=class{constructor(e,t,r){let o=this,a=!1,u=0,f=0,d,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(m){f++,a===!1&&o.onStart!==void 0&&o.onStart(m,u,f),a=!0},this.itemEnd=function(m){u++,o.onProgress!==void 0&&o.onProgress(m,u,f),u===f&&(a=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(m){o.onError!==void 0&&o.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,g){return h.push(m,g),this},this.removeHandler=function(m){let g=h.indexOf(m);return g!==-1&&h.splice(g,2),this},this.getHandler=function(m){for(let g=0,y=h.length;g<y;g+=2){let b=h[g],_=h[g+1];if(b.global&&(b.lastIndex=0),b.test(m))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rx=new Pd,so=class{constructor(e){this.manager=e!==void 0?e:rx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(o,a){r.load(e,o,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs={},Rg=class extends Error{constructor(e,t){super(e),this.response=t}},Cg=class extends so{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,r,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=qr.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(vs[e]!==void 0){vs[e].push({onLoad:t,onProgress:r,onError:o});return}vs[e]=[],vs[e].push({onLoad:t,onProgress:r,onError:o});let u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),f=this.mimeType,d=this.responseType;fetch(u).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let m=vs[e],g=h.body.getReader(),y=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),b=y?parseInt(y):0,_=b!==0,w=0,x=new ReadableStream({start(S){M();function M(){g.read().then(({done:I,value:T})=>{if(I)S.close();else{w+=T.byteLength;let L=new ProgressEvent("progress",{lengthComputable:_,loaded:w,total:b});for(let N=0,E=m.length;N<E;N++){let P=m[N];P.onProgress&&P.onProgress(L)}S.enqueue(T),M()}},I=>{S.error(I)})}}});return new Response(x)}else throw new Rg(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(d){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(m=>new DOMParser().parseFromString(m,f));case"json":return h.json();default:if(f==="")return h.text();{let g=/charset="?([^;"\s]*)"?/i.exec(f),y=g&&g[1]?g[1].toLowerCase():void 0,b=new TextDecoder(y);return h.arrayBuffer().then(_=>b.decode(_))}}}).then(h=>{qr.add(`file:${e}`,h);let m=vs[e];delete vs[e];for(let g=0,y=m.length;g<y;g++){let b=m[g];b.onLoad&&b.onLoad(h)}}).catch(h=>{let m=vs[e];if(m===void 0)throw this.manager.itemError(e),h;delete vs[e];for(let g=0,y=m.length;g<y;g++){let b=m[g];b.onError&&b.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ja=new WeakMap,Id=class extends so{constructor(e){super(e)}load(e,t,r,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,u=qr.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(u),a.manager.itemEnd(e)},0);else{let g=Ja.get(u);g===void 0&&(g=[],Ja.set(u,g)),g.push({onLoad:t,onError:o})}return u}let f=il("img");function d(){m(),t&&t(this);let g=Ja.get(this)||[];for(let y=0;y<g.length;y++){let b=g[y];b.onLoad&&b.onLoad(this)}Ja.delete(this),a.manager.itemEnd(e)}function h(g){m(),o&&o(g),qr.remove(`image:${e}`);let y=Ja.get(this)||[];for(let b=0;b<y.length;b++){let _=y[b];_.onError&&_.onError(g)}Ja.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function m(){f.removeEventListener("load",d,!1),f.removeEventListener("error",h,!1)}return f.addEventListener("load",d,!1),f.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(f.crossOrigin=this.crossOrigin),qr.add(`image:${e}`,f),a.manager.itemStart(e),f.fetchPriority=this.priority,f.src=e,f}};var Pg=class extends so{constructor(e){super(e)}load(e,t,r,o){let a=new ri,u=new Id(this.manager);return u.setPriority(this.priority),u.setCache(this.cache),u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(f){a.image=f,a.needsUpdate=!0,t!==void 0&&t(a)},r,o),a}},Wo=class extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ag=new ft,sS=new U,oS=new U,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sS.setFromMatrixPosition(e.matrixWorld),t.position.copy(sS),oS.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oS),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){ag.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(ag,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,u=o?o.z/a.x:1,f=o?o.w/a.y:1,d=o?o.x/a.x:0,h=o?o.y/a.y:0;e.coordinateSystem===nl||e.reversedDepth?t.set(.5*u,0,0,.5*u+d,0,.5*f,0,.5*f+h,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+d,0,.5*f,0,.5*f+h,0,0,.5,.5,0,0,0,1),t.multiply(ag)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wf=new U,Xf=new Qn,Gr=new U,Gu=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wf,Xf,Gr),Gr.x===1&&Gr.y===1&&Gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wf,Xf,Gr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Wf,Xf,Gr),Gr.x===1&&Gr.y===1&&Gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wf,Xf,Gr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qs=new U,aS=new he,lS=new he,Jn=class extends Gu{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,aS,lS),t.subVectors(lS,aS)}setViewOffset(e,t,r,o,a,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gu*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,a=-.5*o,u=this.view;if(this.view!==null&&this.view.enabled){let d=u.fullWidth,h=u.fullHeight;a+=u.offsetX*o/d,t-=u.offsetY*r/h,o*=u.width/d,r*=u.height/h}let f=this.filmOffset;f!==0&&(a+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ig=class extends pl{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,r=Vo*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(r!==t.fov||o!==t.aspect||a!==t.far)&&(t.fov=r,t.aspect=o,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ng=class extends Wo{constructor(e,t,r=0,o=Math.PI/3,a=0,u=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.distance=r,this.angle=o,this.penumbra=a,this.decay=u,this.map=null,this.shadow=new Ig}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lg=class extends pl{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}},kg=class extends Wo{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Lg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xo=class extends Gu{constructor(e=-1,t=1,r=1,o=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=r-e,u=r+e,f=o+t,d=o-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,u=a+h*this.view.width,f-=m*this.view.offsetY,d=f-m*this.view.height}this.projectionMatrix.makeOrthographic(a,u,f,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dg=class extends pl{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fg=class extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Dg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ug=class extends Wo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var zg=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var lg=new WeakMap,Og=class extends so{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,r,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,u=qr.get(`image-bitmap:${e}`);if(u!==void 0){if(a.manager.itemStart(e),u.then){u.then(h=>{lg.has(u)===!0?(o&&o(lg.get(u)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(h),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(u),a.manager.itemEnd(e)},0);return}let f={};f.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",f.headers=this.requestHeader,f.priority=this.priority,f.cache=this.cache,f.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let d=fetch(e,f).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(h){return qr.add(`image-bitmap:${e}`,h),t&&t(h),a.manager.itemEnd(e),h}).catch(function(h){o&&o(h),lg.set(d,h),qr.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});qr.add(`image-bitmap:${e}`,d),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qa=-90,Ka=1,ml=class extends Ln{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Jn(Qa,Ka,e,t);o.layers=this.layers,this.add(o);let a=new Jn(Qa,Ka,e,t);a.layers=this.layers,this.add(a);let u=new Jn(Qa,Ka,e,t);u.layers=this.layers,this.add(u);let f=new Jn(Qa,Ka,e,t);f.layers=this.layers,this.add(f);let d=new Jn(Qa,Ka,e,t);d.layers=this.layers,this.add(d);let h=new Jn(Qa,Ka,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,o,a,u,f,d]=t;for(let h of t)this.remove(h);if(e===rr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===nl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,u,f,d,h,m]=this.children,g=e.getRenderTarget(),y=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let w=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),r.texture.mipmapsAutoUpdate=w,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(g,y,b),e.xr.enabled=_,r.texture.needsPMREMUpdate=!0}},Nd=class extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var S0="\\[\\]\\.:\\/",XA=new RegExp("["+S0+"]","g"),x0="[^"+S0+"]",qA="[^"+S0.replace("\\.","")+"]",YA=/((?:WC+[\/:])*)/.source.replace("WC",x0),$A=/(WCOD+)?/.source.replace("WCOD",qA),jA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",x0),ZA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",x0),JA=new RegExp("^"+YA+$A+jA+ZA+"$"),QA=["material","materials","bones","map"],Bg=class{constructor(e,t,r){let o=r||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,o=this._bindings[r];o!==void 0&&o.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=r.length;o!==a;++o)r[o].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},on=class n{constructor(e,t,r){this.path=t,this.parsedPath=r||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,r){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,r):new n(e,t,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(XA,"")}static parseTrackName(e){let t=JA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=r.nodeName&&r.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=r.nodeName.substring(o+1);QA.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,o),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(t);if(r!==void 0)return r}if(e.children){let r=function(a){for(let u=0;u<a.length;u++){let f=a[u];if(f.name===t||f.uuid===t)return f;let d=r(f.children);if(d)return d}return null},o=r(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)e[t++]=r[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,r=t.objectName,o=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=t.objectIndex;switch(r){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===h){h=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(h!==void 0){if(e[h]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let u=e[o];if(u===void 0){let h=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+h+"."+o+" but it wasn't found.",e);return}let f=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?f=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(f=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=a}else u.fromArray!==void 0&&u.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(d=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=o;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][f]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Bg;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UN=new Float32Array(1);var uS=new ft,Wu=class{constructor(e,t,r=0,o=1/0){this.ray=new to(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uS),this}intersectObject(e,t=!0,r=[]){return Hg(e,this,r,t),r.sort(cS),r}intersectObjects(e,t=!0,r=[]){for(let o=0,a=e.length;o<a;o++)Hg(e[o],this,r,t);return r.sort(cS),r}};function cS(n,e){return n.distance-e.distance}function Hg(n,e,t,r){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){let a=n.children;for(let u=0,f=a.length;u<f;u++)Hg(a[u],e,t,!0)}}var Xu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Vg=class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,o){let a=this.elements;return a[0]=e,a[2]=t,a[1]=r,a[3]=o,this}};function M0(n,e,t,r){let o=KA(r);switch(t){case l0:return n*e;case Od:return n*e/o.components*o.byteLength;case Bd:return n*e/o.components*o.byteLength;case lo:return n*e*2/o.components*o.byteLength;case Hd:return n*e*2/o.components*o.byteLength;case u0:return n*e*3/o.components*o.byteLength;case Ti:return n*e*4/o.components*o.byteLength;case Vd:return n*e*4/o.components*o.byteLength;case $u:case ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zu:case Ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wd:case qd:return Math.max(n,16)*Math.max(e,8)/4;case Gd:case Xd:return Math.max(n,8)*Math.max(e,8)/2;case Yd:case $d:case Zd:case Jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jd:case Qu:case Qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hh:case ph:case mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gh:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ku:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function KA(n){switch(n){case ai:case r0:return{byteLength:1,components:1};case bl:case s0:case Cr:return{byteLength:2,components:1};case Ud:case zd:return{byteLength:2,components:4};case Rr:case Fd:case qi:return{byteLength:4,components:1};case o0:case a0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tx(){let n=null,e=!1,t=null,r=null;function o(a,u){r=n.requestAnimationFrame(o),t(a,u)}return{start:function(){e!==!0&&t!==null&&n!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function t2(n){let e=new WeakMap;function t(f,d){let h=f.array,m=f.usage,g=h.byteLength,y=n.createBuffer();n.bindBuffer(d,y),n.bufferData(d,h,m),f.onUploadCallback();let b;if(h instanceof Float32Array)b=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)b=n.HALF_FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?b=n.HALF_FLOAT:b=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)b=n.SHORT;else if(h instanceof Uint32Array)b=n.UNSIGNED_INT;else if(h instanceof Int32Array)b=n.INT;else if(h instanceof Int8Array)b=n.BYTE;else if(h instanceof Uint8Array)b=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)b=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:y,type:b,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:g}}function r(f,d,h){let m=d.array,g=d.updateRanges;if(n.bindBuffer(h,f),g.length===0)n.bufferSubData(h,0,m);else{g.sort((b,_)=>b.start-_.start);let y=0;for(let b=1;b<g.length;b++){let _=g[y],w=g[b];w.start<=_.start+_.count+1?_.count=Math.max(_.count,w.start+w.count-_.start):(++y,g[y]=w)}g.length=y+1;for(let b=0,_=g.length;b<_;b++){let w=g[b];n.bufferSubData(h,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function a(f){f.isInterleavedBufferAttribute&&(f=f.data);let d=e.get(f);d&&(n.deleteBuffer(d.buffer),e.delete(f))}function u(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){let m=e.get(f);(!m||m.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let h=e.get(f);if(h===void 0)e.set(f,t(f,d));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,f,d),h.version=f.version}}return{get:o,remove:a,update:u}}var n2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i2=`#ifdef USE_ALPHAHASH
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
#endif`,r2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l2=`#ifdef USE_AOMAP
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
#endif`,u2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c2=`#ifdef USE_BATCHING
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
#endif`,f2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m2=`#ifdef USE_IRIDESCENCE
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
#endif`,g2=`#ifdef USE_BUMPMAP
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
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E2=`#define PI 3.141592653589793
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
} // validated`,T2=`vec3 transformedNormal = objectNormal;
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
#endif`,A2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I2="gl_FragColor = linearToOutputTexel( gl_FragColor );",N2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L2=`#ifdef USE_ENVMAP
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
#endif`,k2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V2=`#ifdef USE_GRADIENTMAP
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
}`,G2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y2=`#ifdef USE_ENVMAP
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
#endif`,$2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q2=`PhysicalMaterial material;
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
#endif`,K2=`uniform sampler2D dfgLUT;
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
}`,eR=`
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
#endif`,tR=`#if defined( RE_IndirectDiffuse )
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
#endif`,nR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fR=`#if defined( USE_POINTS_UV )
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
#endif`,dR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mR=`#if defined( USE_MORPHCOLORS )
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
#endif`,gR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vR=`#ifdef USE_MORPHTARGETS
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
#endif`,yR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_R=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,SR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wR=`#ifdef USE_NORMALMAP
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
#endif`,ER=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BR=`float getShadowMask() {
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
}`,HR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VR=`#ifdef USE_SKINNING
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
#endif`,GR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WR=`#ifdef USE_SKINNING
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
#endif`,XR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$R=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jR=`#ifdef USE_TRANSMISSION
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
#endif`,ZR=`#ifdef USE_TRANSMISSION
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
#endif`,JR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nC=`uniform sampler2D t2D;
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
}`,iC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rC=`uniform float backgroundBlurriness;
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
}`,sC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aC=`#include <common>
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
}`,lC=`#if DEPTH_PACKING == 3200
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
}`,uC=`#define DISTANCE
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
}`,cC=`#define DISTANCE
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
}`,fC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hC=`uniform float scale;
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
}`,pC=`uniform vec3 diffuse;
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
}`,mC=`#include <common>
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
}`,gC=`uniform vec3 diffuse;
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
}`,vC=`#define LAMBERT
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
}`,yC=`#define LAMBERT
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
}`,bC=`#define MATCAP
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
}`,_C=`#define MATCAP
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
}`,SC=`#define NORMAL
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
}`,xC=`#define NORMAL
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
}`,MC=`#define PHONG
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
}`,wC=`#define PHONG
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
}`,EC=`#define STANDARD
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
}`,TC=`#define STANDARD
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
}`,AC=`#define TOON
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
}`,RC=`#define TOON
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
}`,CC=`uniform float size;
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
}`,PC=`uniform vec3 diffuse;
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
}`,IC=`#include <common>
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
}`,NC=`uniform vec3 color;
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
}`,LC=`uniform float rotation;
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
}`,kC=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:n2,alphahash_pars_fragment:i2,alphamap_fragment:r2,alphamap_pars_fragment:s2,alphatest_fragment:o2,alphatest_pars_fragment:a2,aomap_fragment:l2,aomap_pars_fragment:u2,batching_pars_vertex:c2,batching_vertex:f2,begin_vertex:d2,beginnormal_vertex:h2,bsdfs:p2,iridescence_fragment:m2,bumpmap_pars_fragment:g2,clipping_planes_fragment:v2,clipping_planes_pars_fragment:y2,clipping_planes_pars_vertex:b2,clipping_planes_vertex:_2,color_fragment:S2,color_pars_fragment:x2,color_pars_vertex:M2,color_vertex:w2,common:E2,defaultnormal_vertex:T2,displacementmap_pars_vertex:A2,displacementmap_vertex:R2,emissivemap_fragment:C2,emissivemap_pars_fragment:P2,colorspace_fragment:I2,colorspace_pars_fragment:N2,envmap_fragment:L2,envmap_common_pars_fragment:k2,envmap_pars_fragment:D2,envmap_pars_vertex:F2,envmap_physical_pars_fragment:Y2,envmap_vertex:U2,fog_vertex:z2,fog_pars_vertex:O2,fog_fragment:B2,fog_pars_fragment:H2,gradientmap_pars_fragment:V2,lightmap_pars_fragment:G2,lights_lambert_fragment:W2,lights_lambert_pars_fragment:X2,lights_pars_begin:q2,lights_toon_fragment:$2,lights_toon_pars_fragment:j2,lights_phong_fragment:Z2,lights_phong_pars_fragment:J2,lights_physical_fragment:Q2,lights_physical_pars_fragment:K2,lights_fragment_begin:eR,lights_fragment_maps:tR,lights_fragment_end:nR,lightprobes_pars_fragment:iR,logdepthbuf_fragment:rR,logdepthbuf_pars_fragment:sR,logdepthbuf_pars_vertex:oR,logdepthbuf_vertex:aR,map_fragment:lR,map_pars_fragment:uR,map_particle_fragment:cR,map_particle_pars_fragment:fR,metalnessmap_fragment:dR,metalnessmap_pars_fragment:hR,morphinstance_vertex:pR,morphcolor_vertex:mR,morphnormal_vertex:gR,morphtarget_pars_vertex:vR,morphtarget_vertex:yR,normal_fragment_begin:bR,normal_fragment_maps:_R,normal_pars_fragment:SR,normal_pars_vertex:xR,normal_vertex:MR,normalmap_pars_fragment:wR,clearcoat_normal_fragment_begin:ER,clearcoat_normal_fragment_maps:TR,clearcoat_pars_fragment:AR,iridescence_pars_fragment:RR,opaque_fragment:CR,packing:PR,premultiplied_alpha_fragment:IR,project_vertex:NR,dithering_fragment:LR,dithering_pars_fragment:kR,roughnessmap_fragment:DR,roughnessmap_pars_fragment:FR,shadowmap_pars_fragment:UR,shadowmap_pars_vertex:zR,shadowmap_vertex:OR,shadowmask_pars_fragment:BR,skinbase_vertex:HR,skinning_pars_vertex:VR,skinning_vertex:GR,skinnormal_vertex:WR,specularmap_fragment:XR,specularmap_pars_fragment:qR,tonemapping_fragment:YR,tonemapping_pars_fragment:$R,transmission_fragment:jR,transmission_pars_fragment:ZR,uv_pars_fragment:JR,uv_pars_vertex:QR,uv_vertex:KR,worldpos_vertex:eC,background_vert:tC,background_frag:nC,backgroundCube_vert:iC,backgroundCube_frag:rC,cube_vert:sC,cube_frag:oC,depth_vert:aC,depth_frag:lC,distance_vert:uC,distance_frag:cC,equirect_vert:fC,equirect_frag:dC,linedashed_vert:hC,linedashed_frag:pC,meshbasic_vert:mC,meshbasic_frag:gC,meshlambert_vert:vC,meshlambert_frag:yC,meshmatcap_vert:bC,meshmatcap_frag:_C,meshnormal_vert:SC,meshnormal_frag:xC,meshphong_vert:MC,meshphong_frag:wC,meshphysical_vert:EC,meshphysical_frag:TC,meshtoon_vert:AC,meshtoon_frag:RC,points_vert:CC,points_frag:PC,shadow_vert:IC,shadow_frag:NC,sprite_vert:LC,sprite_frag:kC},Oe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Qr={basic:{uniforms:li([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:li([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:li([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:li([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:li([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:li([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:li([Oe.points,Oe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:li([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:li([Oe.common,Oe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:li([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:li([Oe.sprite,Oe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:li([Oe.common,Oe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:li([Oe.lights,Oe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Qr.physical={uniforms:li([Qr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Sh={r:0,b:0,g:0},DC=new ft,Ax=new mt;Ax.set(-1,0,0,0,1,0,0,0,1);function FC(n,e,t,r,o,a){let u=new je(0),f=o===!0?0:1,d,h,m=null,g=0,y=null;function b(M){let I=M.isScene===!0?M.background:null;if(I&&I.isTexture){let T=M.backgroundBlurriness>0;I=e.get(I,T)}return I}function _(M){let I=!1,T=b(M);T===null?x(u,f):T&&T.isColor&&(x(T,1),I=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(M,I){let T=b(I);T&&T.isCubeTexture?(h===void 0&&(h=new Wi(new io(1,1,1),new or({name:"BackgroundCubeMaterial",uniforms:Jo(Qr.backgroundCube.uniforms),vertexShader:Qr.backgroundCube.vertexShader,fragmentShader:Qr.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,N,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=T,h.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(DC.makeRotationFromEuler(I.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ax),h.material.toneMapped=It.getTransfer(T.colorSpace)!==qt,(m!==T||g!==T.version||y!==n.toneMapping)&&(h.material.needsUpdate=!0,m=T,g=T.version,y=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(d===void 0&&(d=new Wi(new Ar(2,2),new or({name:"BackgroundMaterial",uniforms:Jo(Qr.background.uniforms),vertexShader:Qr.background.vertexShader,fragmentShader:Qr.background.fragmentShader,side:ao,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=T,d.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,d.material.toneMapped=It.getTransfer(T.colorSpace)!==qt,T.matrixAutoUpdate===!0&&T.updateMatrix(),d.material.uniforms.uvTransform.value.copy(T.matrix),(m!==T||g!==T.version||y!==n.toneMapping)&&(d.material.needsUpdate=!0,m=T,g=T.version,y=n.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function x(M,I){M.getRGB(Sh,_0(n)),t.buffers.color.setClear(Sh.r,Sh.g,Sh.b,I,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(M,I=1){u.set(M),f=I,x(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(M){f=M,x(u,f)},render:_,addToRenderList:w,dispose:S}}function UC(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=y(null),a=o,u=!1;function f(O,W,J,B,Y){let se=!1,q=g(O,B,J,W);a!==q&&(a=q,h(a.object)),se=b(O,B,J,Y),se&&_(O,B,J,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(se||u)&&(u=!1,T(O,W,J,B),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function d(){return n.createVertexArray()}function h(O){return n.bindVertexArray(O)}function m(O){return n.deleteVertexArray(O)}function g(O,W,J,B){let Y=B.wireframe===!0,se=r[W.id];se===void 0&&(se={},r[W.id]=se);let q=O.isInstancedMesh===!0?O.id:0,ge=se[q];ge===void 0&&(ge={},se[q]=ge);let te=ge[J.id];te===void 0&&(te={},ge[J.id]=te);let ce=te[Y];return ce===void 0&&(ce=y(d()),te[Y]=ce),ce}function y(O){let W=[],J=[],B=[];for(let Y=0;Y<t;Y++)W[Y]=0,J[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:J,attributeDivisors:B,object:O,attributes:{},index:null}}function b(O,W,J,B){let Y=a.attributes,se=W.attributes,q=0,ge=J.getAttributes();for(let te in ge)if(ge[te].location>=0){let pe=Y[te],Ve=se[te];if(Ve===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(Ve=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(Ve=O.instanceColor)),pe===void 0||pe.attribute!==Ve||Ve&&pe.data!==Ve.data)return!0;q++}return a.attributesNum!==q||a.index!==B}function _(O,W,J,B){let Y={},se=W.attributes,q=0,ge=J.getAttributes();for(let te in ge)if(ge[te].location>=0){let pe=se[te];pe===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(pe=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(pe=O.instanceColor));let Ve={};Ve.attribute=pe,pe&&pe.data&&(Ve.data=pe.data),Y[te]=Ve,q++}a.attributes=Y,a.attributesNum=q,a.index=B}function w(){let O=a.newAttributes;for(let W=0,J=O.length;W<J;W++)O[W]=0}function x(O){S(O,0)}function S(O,W){let J=a.newAttributes,B=a.enabledAttributes,Y=a.attributeDivisors;J[O]=1,B[O]===0&&(n.enableVertexAttribArray(O),B[O]=1),Y[O]!==W&&(n.vertexAttribDivisor(O,W),Y[O]=W)}function M(){let O=a.newAttributes,W=a.enabledAttributes;for(let J=0,B=W.length;J<B;J++)W[J]!==O[J]&&(n.disableVertexAttribArray(J),W[J]=0)}function I(O,W,J,B,Y,se,q){q===!0?n.vertexAttribIPointer(O,W,J,Y,se):n.vertexAttribPointer(O,W,J,B,Y,se)}function T(O,W,J,B){w();let Y=B.attributes,se=J.getAttributes(),q=W.defaultAttributeValues;for(let ge in se){let te=se[ge];if(te.location>=0){let ce=Y[ge];if(ce===void 0&&(ge==="instanceMatrix"&&O.instanceMatrix&&(ce=O.instanceMatrix),ge==="instanceColor"&&O.instanceColor&&(ce=O.instanceColor)),ce!==void 0){let pe=ce.normalized,Ve=ce.itemSize,Ye=e.get(ce);if(Ye===void 0)continue;let ie=Ye.buffer,ke=Ye.type,Be=Ye.bytesPerElement,Ke=ke===n.INT||ke===n.UNSIGNED_INT||ce.gpuType===Fd;if(ce.isInterleavedBufferAttribute){let De=ce.data,Qe=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Ot=ce.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let nt=0;nt<te.locationSize;nt++)S(te.location+nt,De.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let nt=0;nt<te.locationSize;nt++)x(te.location+nt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let nt=0;nt<te.locationSize;nt++)I(te.location+nt,Ve/te.locationSize,ke,pe,Qe*Be,(Ot+Ve/te.locationSize*nt)*Be,Ke)}else{if(ce.isInstancedBufferAttribute){for(let De=0;De<te.locationSize;De++)S(te.location+De,ce.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let De=0;De<te.locationSize;De++)x(te.location+De);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let De=0;De<te.locationSize;De++)I(te.location+De,Ve/te.locationSize,ke,pe,Ve*Be,Ve/te.locationSize*De*Be,Ke)}}else if(q!==void 0){let pe=q[ge];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(te.location,pe);break;case 3:n.vertexAttrib3fv(te.location,pe);break;case 4:n.vertexAttrib4fv(te.location,pe);break;default:n.vertexAttrib1fv(te.location,pe)}}}}M()}function L(){H();for(let O in r){let W=r[O];for(let J in W){let B=W[J];for(let Y in B){let se=B[Y];for(let q in se)m(se[q].object),delete se[q];delete B[Y]}}delete r[O]}}function N(O){if(r[O.id]===void 0)return;let W=r[O.id];for(let J in W){let B=W[J];for(let Y in B){let se=B[Y];for(let q in se)m(se[q].object),delete se[q];delete B[Y]}}delete r[O.id]}function E(O){for(let W in r){let J=r[W];for(let B in J){let Y=J[B];if(Y[O.id]===void 0)continue;let se=Y[O.id];for(let q in se)m(se[q].object),delete se[q];delete Y[O.id]}}}function P(O){for(let W in r){let J=r[W],B=O.isInstancedMesh===!0?O.id:0,Y=J[B];if(Y!==void 0){for(let se in Y){let q=Y[se];for(let ge in q)m(q[ge].object),delete q[ge];delete Y[se]}delete J[B],Object.keys(J).length===0&&delete r[W]}}}function H(){D(),u=!0,a!==o&&(a=o,h(a.object))}function D(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:H,resetDefaultState:D,dispose:L,releaseStatesOfGeometry:N,releaseStatesOfObject:P,releaseStatesOfProgram:E,initAttributes:w,enableAttribute:x,disableUnusedAttributes:M}}function zC(n,e,t){let r;function o(d){r=d}function a(d,h){n.drawArrays(r,d,h),t.update(h,r,1)}function u(d,h,m){m!==0&&(n.drawArraysInstanced(r,d,h,m),t.update(h,r,m))}function f(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,h,0,m);let y=0;for(let b=0;b<m;b++)y+=h[b];t.update(y,r,1)}this.setMode=o,this.render=a,this.renderInstances=u,this.renderMultiDraw=f}function OC(n,e,t,r){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(E){return!(E!==Ti&&r.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(E){let P=E===Cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ai&&E!==qi&&!P&&r.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function d(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",m=d(h);m!==h&&(Je("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let b=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:y,reversedDepthBuffer:g,maxTextures:b,maxVertexTextures:_,maxTextureSize:w,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:T,maxSamples:L,samples:N}}function BC(n){let e=this,t=null,r=0,o=!1,a=!1,u=new Mr,f=new mt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){let b=g.length!==0||y||r!==0||o;return o=y,r=g.length,b},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,y){t=m(g,y,0)},this.setState=function(g,y,b){let _=g.clippingPlanes,w=g.clipIntersection,x=g.clipShadows,S=n.get(g);if(!o||_===null||_.length===0||a&&!x)a?m(null):h();else{let M=a?0:r,I=M*4,T=S.clippingState||null;d.value=T,T=m(_,y,I,b);for(let L=0;L!==I;++L)T[L]=t[L];S.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=M}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,y,b,_){let w=g!==null?g.length:0,x=null;if(w!==0){if(x=d.value,_!==!0||x===null){let S=b+w*4,M=y.matrixWorldInverse;f.getNormalMatrix(M),(x===null||x.length<S)&&(x=new Float32Array(S));for(let I=0,T=b;I!==w;++I,T+=4)u.copy(g[I]).applyMatrix4(M,f),u.normal.toArray(x,T),x[T+3]=u.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}var nc=class extends Vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Ru(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new io(5,5,5),a=new or({name:"CubemapFromEquirect",uniforms:Jo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:mi,blending:Yo});a.uniforms.tEquirect.value=t;let u=new Wi(o,a),f=t.minFilter;return t.minFilter===Es&&(t.minFilter=pi),new ml(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){let a=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(a)}},sx=256,HC=3,VC=20,Rx=256,Cx=16,GC=3,WC=new U,XC=new je,Mh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ml(1,10,null),this._boxMesh=new Wi(new io(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,a={}){let{size:u=256,position:f=WC}=a,d=this._renderer;this._setSize(u);let h=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let g=d.autoClear,y=d.autoClearColor,b=d.autoClearDepth,_=d.autoClearStencil,w=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,w===null&&(e.background=d.getClearColor(XC));let x=new ml(r,o,m);return x.position.copy(f),x.update(d,e),d.autoClear=g,d.autoClearColor=y,d.autoClearDepth=b,d.autoClearStencil=_,e.background=w,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ax(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sx,g0(e))}_fromTexture(e,t){e.mapping===jo||e.mapping===yl?this._setSize(e.image.length===0?sx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){let e=this._cubeSize,t=ox(e,!1,!1),r=Math.log2(e)-HC;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ox(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){let o=this._boxMesh,a=this._cubeCamera;o.material=r,a.renderTarget=e,a.activeMipmapLevel=t;let u=e.width>>t;e.viewport.set(0,0,u,u),a.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===jo||e.mapping===yl?(this._cubemapMaterial===null&&(this._cubemapMaterial=lx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ax()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qC(),this._integrationMaterial=YC());let t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Cx);for(let u=0;u<=r;u++){let f=n.lodToRoughness(u,r);if(u>r-GC)a.roughness.value=f,this._renderCube(e,u,this._integrationMaterial);else{let d=f>0?Math.log2(t)+.5*Math.log2(6/(Rx*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=d,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$C());let r=this._blurMaterial,o=r.uniforms,a=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=a.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(a,0,r)}};function ox(n,e,t){return new nc(n,{minFilter:Es,generateMipmaps:e,type:Cr,colorSpace:Ho,depthBuffer:t})}function ic(n,e,t){return new or({name:n,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:mi,blending:Yo,depthTest:!1,depthWrite:!1})}function qC(){return ic("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rx}u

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
	`)}function YC(){return ic("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cx}},`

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
	`)}function $C(){return ic("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VC}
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
	`)}function ax(){return ic("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lx(){return ic("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jC(n){let e=new WeakMap,t=new WeakMap,r=null;function o(y,b=!1){return y==null?null:b?u(y):a(y)}function a(y){if(y&&y.isTexture){let b=y.mapping;if(b===Ld||b===kd)if(e.has(y)){let _=e.get(y).texture;return f(_,y.mapping)}else{let _=y.image;if(_&&_.height>0){let w=new nc(_.height);return w.fromEquirectangularTexture(n,y),e.set(y,w),y.addEventListener("dispose",h),f(w.texture,y.mapping)}else return null}}return y}function u(y){if(y&&y.isTexture&&y.isPMREMTexture!==!0){let b=y.mapping,_=b===Ld||b===kd,w=b===jo||b===yl;if(_||w){let x=t.get(y),S=x!==void 0?x.texture.pmremVersion:0;if(y.isRenderTargetTexture&&y.pmremVersion!==S)return r===null&&(r=new Mh(n)),x=_?r.fromEquirectangular(y,x):r.fromCubemap(y,x),x.texture.pmremVersion=y.pmremVersion,t.set(y,x),x.texture;if(x!==void 0)return x.texture;{let M=y.image;return _&&M&&M.height>0||w&&M&&d(M)?(r===null&&(r=new Mh(n)),x=_?r.fromEquirectangular(y):r.fromCubemap(y),x.texture.pmremVersion=y.pmremVersion,t.set(y,x),y.addEventListener("dispose",m),x.texture):null}}}return y}function f(y,b){return b===Ld?y.mapping=jo:b===kd&&(y.mapping=yl),y}function d(y){let b=0,_=6;for(let w=0;w<_;w++)y[w]!==void 0&&b++;return b===_}function h(y){let b=y.target;b.removeEventListener("dispose",h);let _=e.get(b);_!==void 0&&(e.delete(b),_.dispose())}function m(y){let b=y.target;b.removeEventListener("dispose",m);let _=t.get(b);_!==void 0&&(t.delete(b),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:g}}function ZC(n){let e={};function t(r){if(e[r]!==void 0)return e[r];let o=n.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let o=t(r);return o===null&&Bo("WebGLRenderer: "+r+" extension not supported."),o}}}function JC(n,e,t,r){let o={},a=new WeakMap,u=new FinalizationRegistry(_=>delete o[_]);function f(_){d(_.target)}function d(_){_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",f),delete o[_.id],u.unregister(_);let w=a.get(_);w&&(e.remove(w),a.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,w){return o[w.id]!==void 0||(w.addEventListener("dispose",f),o[w.id]=new WeakRef(w),u.register(w,w.id,w),t.memory.geometries++),w}function m(_){let w=_.attributes;for(let x in w)e.update(w[x],n.ARRAY_BUFFER)}function g(_){let w=_.index,x=_.attributes.position,S=0;if(x===void 0)return;let M=w!==null?w.array.length:x.array.length/3-1,I=x.count>=65535?Tu:Eu,T=new I(Math.ceil(M/3)*6,1),L=T.array;if(w!==null){let E=w.array;S=w.version;for(let P=0,H=0;P<M;P+=3){let D=E[P+0],O=E[P+1],W=E[P+2];L[H++]=D,L[H++]=O,L[H++]=O,L[H++]=W,L[H++]=W,L[H++]=D}}else{S=x.version;for(let E=0,P=0;E<M;E+=3){let H=E+0,D=E+1,O=E+2;L[P++]=H,L[P++]=D,L[P++]=D,L[P++]=O,L[P++]=O,L[P++]=H}}T.version=S;let N=a.get(_);N&&e.remove(N),a.set(_,T)}function y(_){let w=a.get(_);if(w){let x=_.index;x!==null&&w.version<x.version&&g(_)}else g(_);return a.get(_)}function b(){for(let _ in o){let w=o[_].deref();w!==void 0&&d(w)}}return{get:h,update:m,getWireframeAttribute:y,dispose:b}}function QC(n,e,t){let r;function o(g){r=g}let a,u;function f(g){a=g.type,u=g.bytesPerElement}function d(g,y){n.drawElements(r,y,a,g*u),t.update(y,r,1)}function h(g,y,b){b!==0&&(n.drawElementsInstanced(r,y,a,g*u,b),t.update(y,r,b))}function m(g,y,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,a,g,0,b);let w=0;for(let x=0;x<b;x++)w+=y[x];t.update(w,r,1)}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=m}function KC(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,u,f){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=f*(a/3);break;case n.LINES:t.lines+=f*(a/2);break;case n.LINE_STRIP:t.lines+=f*(a-1);break;case n.LINE_LOOP:t.lines+=f*a;break;case n.POINTS:t.points+=f*a;break;default:ut("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function e3(n,e,t){let r=new WeakMap,o=new jt;function a(u,f,d){let h=u.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=m!==void 0?m.length:0,y=r.get(f);if(y===void 0||y.count!==g){let D=function(){P.dispose(),r.delete(f),f.removeEventListener("dispose",D)};var b=D;y!==void 0&&y.texture.dispose();let _=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,x=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],M=f.morphAttributes.normal||[],I=f.morphAttributes.color||[],T=0;_===!0&&(T=1),w===!0&&(T=2),x===!0&&(T=3);let L=f.attributes.position.count*T,N=1;L>e.maxTextureSize&&(N=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let E=new Float32Array(L*N*4*g),P=new Mu(E,L,N,g);P.type=qi,P.needsUpdate=!0;let H=T*4;for(let O=0;O<g;O++){let W=S[O],J=M[O],B=I[O],Y=L*N*4*O;for(let se=0;se<W.count;se++){let q=se*H;_===!0&&(o.fromBufferAttribute(W,se),E[Y+q+0]=o.x,E[Y+q+1]=o.y,E[Y+q+2]=o.z,E[Y+q+3]=0),w===!0&&(o.fromBufferAttribute(J,se),E[Y+q+4]=o.x,E[Y+q+5]=o.y,E[Y+q+6]=o.z,E[Y+q+7]=0),x===!0&&(o.fromBufferAttribute(B,se),E[Y+q+8]=o.x,E[Y+q+9]=o.y,E[Y+q+10]=o.z,E[Y+q+11]=B.itemSize===4?o.w:1)}}y={count:g,texture:P,size:new he(L,N)},r.set(f,y),f.addEventListener("dispose",D)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let _=0;for(let x=0;x<h.length;x++)_+=h[x];let w=f.morphTargetsRelative?1:1-_;d.getUniforms().setValue(n,"morphTargetBaseInfluence",w),d.getUniforms().setValue(n,"morphTargetInfluences",h)}d.getUniforms().setValue(n,"morphTargetsTexture",y.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}return{update:a}}function t3(n,e,t,r,o){let a=new WeakMap;function u(h){let m=o.render.frame,g=h.geometry,y=e.get(h,g);if(a.get(y)!==m&&(e.update(y),a.set(y,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==m&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){let b=h.skeleton;a.get(b)!==m&&(b.update(),a.set(b,m))}return y}function f(){a=new WeakMap}function d(h){let m=h.target;m.removeEventListener("dispose",d),r.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:u,dispose:f}}var n3={[Jg]:"LINEAR_TONE_MAPPING",[Qg]:"REINHARD_TONE_MAPPING",[Kg]:"CINEON_TONE_MAPPING",[qu]:"ACES_FILMIC_TONE_MAPPING",[t0]:"AGX_TONE_MAPPING",[n0]:"NEUTRAL_TONE_MAPPING",[e0]:"CUSTOM_TONE_MAPPING"};function i3(n,e,t,r,o,a){let u=new Vi(e,t,{type:n,depthBuffer:o,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,d=null,h=null,m=new xn;m.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Et([0,2,0,0,2,0],2));let g=new xd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),y=new Wi(m,g),b=new Xo(-1,1,1,-1,0,1),_=null,w=null,x=!1,S,M=null,I=[],T=!1;this.setSize=function(L,N){u.setSize(L,N),f!==null&&f.setSize(L,N),d!==null&&d.setSize(L,N);for(let E=0;E<I.length;E++){let P=I[E];P.setSize&&P.setSize(L,N)}},this.setEffects=function(L){I=L,T=I.length>0&&I[0].isRenderPass===!0;let N=u.width,E=u.height;I.length>0&&f===null&&(f=new Vi(N,E,{type:Cr,depthBuffer:!1,stencilBuffer:!1}),d=new Vi(N,E,{type:Cr,depthBuffer:!1,stencilBuffer:!1}));let P=o===!0&&I.some(H=>H.needsDepthTexture===!0);P!==(u.depthTexture!==null)&&(P===!0&&h===null&&(h=new Ss(N,E),a===!0&&(h.format=Ts,h.type=Zo)),u.dispose(),u.depthTexture=P?h:null,u.resolveDepthBuffer=P,u.storeMultisampledDepthBuffer=P);for(let H=0;H<I.length;H++){let D=I[H];D.setSize&&D.setSize(N,E),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(L,N){if(x||L.toneMapping===ar&&I.length===0)return!1;if(M=N,N!==null){let E=N.width,P=N.height;(u.width!==E||u.height!==P)&&this.setSize(E,P)}return T===!1&&L.setRenderTarget(u),S=L.toneMapping,L.toneMapping=ar,!0},this.hasRenderPass=function(){return T},this.end=function(L,N){L.toneMapping=S,x=!0;let E=u,P=f;for(let H=0;H<I.length;H++){let D=I[H];D.enabled!==!1&&(D.render(L,P,E,N),D.needsSwap!==!1&&(E=P,P=P===f?d:f))}if(_!==L.outputColorSpace||w!==L.toneMapping){_=L.outputColorSpace,w=L.toneMapping,g.defines={},It.getTransfer(_)===qt&&(g.defines.SRGB_TRANSFER="");let H=n3[w];H&&(g.defines[H]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=E.texture,L.setRenderTarget(M),L.render(y,b),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),d!==null&&d.dispose(),m.dispose(),g.dispose()}}var Px=new ri,Ix=new Ss(1,1),Nx=new Cu(1),Lx=new Mu,kx=new od,Dx=new Ru,ux=[],cx=[],fx=new Float32Array(16),dx=new Float32Array(9),hx=new Float32Array(4);function Sl(n,e,t){let r=n[0];if(r<=0||r>0)return n;let o=e*t,a=ux[o];if(a===void 0&&(a=new Float32Array(o),ux[o]=a),e!==0){r.toArray(a,0);for(let u=1,f=0;u!==e;++u)f+=t,n[u].toArray(a,f)}return a}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function Un(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function Eh(n,e){let t=cx[e];t===void 0&&(t=new Int32Array(e),cx[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function r3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function s3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),Un(t,e)}}function o3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),Un(t,e)}}function a3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),Un(t,e)}}function l3(n,e){let t=this.cache,r=e.elements;if(r===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,r))return;hx.set(r),n.uniformMatrix2fv(this.addr,!1,hx),Un(t,r)}}function u3(n,e){let t=this.cache,r=e.elements;if(r===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,r))return;dx.set(r),n.uniformMatrix3fv(this.addr,!1,dx),Un(t,r)}}function c3(n,e){let t=this.cache,r=e.elements;if(r===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,r))return;fx.set(r),n.uniformMatrix4fv(this.addr,!1,fx),Un(t,r)}}function f3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),Un(t,e)}}function h3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),Un(t,e)}}function p3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),Un(t,e)}}function m3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),Un(t,e)}}function v3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),Un(t,e)}}function y3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),Un(t,e)}}function Th(n){return n.version===0&&(n.compareFunction=d0,n.needsUpdate=!0),n}function b3(n,e,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_2D_SHADOW?a=Th(Ix):a=Px,t.setTexture2D(e||a,o)}function _3(n,e,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||kx,o)}function S3(n,e,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Th(Nx):a=Dx,t.setTextureCube(e||a,o)}function x3(n,e,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Lx,o)}function M3(n){switch(n){case 5126:return r3;case 35664:return s3;case 35665:return o3;case 35666:return a3;case 35674:return l3;case 35675:return u3;case 35676:return c3;case 5124:case 35670:return f3;case 35667:case 35671:return d3;case 35668:case 35672:return h3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return g3;case 36295:return v3;case 36296:return y3;case 35678:case 36198:case 36298:case 36306:case 35682:return b3;case 35679:case 36299:case 36307:return _3;case 35680:case 36300:case 36308:case 36293:return S3;case 36289:case 36303:case 36311:case 36292:return x3}}function w3(n,e){n.uniform1fv(this.addr,e)}function E3(n,e){let t=Sl(e,this.size,2);n.uniform2fv(this.addr,t)}function T3(n,e){let t=Sl(e,this.size,3);n.uniform3fv(this.addr,t)}function A3(n,e){let t=Sl(e,this.size,4);n.uniform4fv(this.addr,t)}function R3(n,e){let t=Sl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function C3(n,e){let t=Sl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P3(n,e){let t=Sl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I3(n,e){n.uniform1iv(this.addr,e)}function N3(n,e){n.uniform2iv(this.addr,e)}function L3(n,e){n.uniform3iv(this.addr,e)}function k3(n,e){n.uniform4iv(this.addr,e)}function D3(n,e){n.uniform1uiv(this.addr,e)}function F3(n,e){n.uniform2uiv(this.addr,e)}function U3(n,e){n.uniform3uiv(this.addr,e)}function z3(n,e){n.uniform4uiv(this.addr,e)}function O3(n,e,t){let r=this.cache,o=e.length,a=Eh(t,o);Fn(r,a)||(n.uniform1iv(this.addr,a),Un(r,a));let u;this.type===n.SAMPLER_2D_SHADOW?u=Th(Ix):u=Px;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,a[f])}function B3(n,e,t){let r=this.cache,o=e.length,a=Eh(t,o);Fn(r,a)||(n.uniform1iv(this.addr,a),Un(r,a));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||kx,a[u])}function H3(n,e,t){let r=this.cache,o=e.length,a=Eh(t,o);Fn(r,a)||(n.uniform1iv(this.addr,a),Un(r,a));let u;this.type===n.SAMPLER_CUBE_SHADOW?u=Th(Nx):u=Dx;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,a[f])}function V3(n,e,t){let r=this.cache,o=e.length,a=Eh(t,o);Fn(r,a)||(n.uniform1iv(this.addr,a),Un(r,a));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Lx,a[u])}function G3(n){switch(n){case 5126:return w3;case 35664:return E3;case 35665:return T3;case 35666:return A3;case 35674:return R3;case 35675:return C3;case 35676:return P3;case 5124:case 35670:return I3;case 35667:case 35671:return N3;case 35668:case 35672:return L3;case 35669:case 35673:return k3;case 5125:return D3;case 36294:return F3;case 36295:return U3;case 36296:return z3;case 35678:case 36198:case 36298:case 36306:case 35682:return O3;case 35679:case 36299:case 36307:return B3;case 35680:case 36300:case 36308:case 36293:return H3;case 36289:case 36303:case 36311:case 36292:return V3}}var T0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=M3(t.type)}},A0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G3(t.type)}},R0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let o=this.seq;for(let a=0,u=o.length;a!==u;++a){let f=o[a];f.setValue(e,t[f.id],r)}}},w0=/(\w+)(\])?(\[|\.)?/g;function px(n,e){n.seq.push(e),n.map[e.id]=e}function W3(n,e,t){let r=n.name,o=r.length;for(w0.lastIndex=0;;){let a=w0.exec(r),u=w0.lastIndex,f=a[1],d=a[2]==="]",h=a[3];if(d&&(f=f|0),h===void 0||h==="["&&u+2===o){px(t,h===void 0?new T0(f,n,e):new A0(f,n,e));break}else{let g=t.map[f];g===void 0&&(g=new R0(f),px(t,g)),t=g}}}var _l=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){let f=e.getActiveUniform(t,u),d=e.getUniformLocation(t,f.name);W3(f,d,this)}let o=[],a=[];for(let u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):a.push(u);o.length>0&&(this.seq=o.concat(a))}setValue(e,t,r,o){let a=this.map[t];a!==void 0&&a.setValue(e,r,o)}setOptional(e,t,r){let o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let a=0,u=t.length;a!==u;++a){let f=t[a],d=r[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,o)}}static seqWithValue(e,t){let r=[];for(let o=0,a=e.length;o!==a;++o){let u=e[o];u.id in t&&r.push(u)}return r}};function mx(n,e,t){let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}var X3=37297,q3=0;function Y3(n,e){let t=n.split(`
`),r=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let u=o;u<a;u++){let f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}var gx=new mt;function $3(n){It._getMatrix(gx,It.workingColorSpace,n);let e=`mat3( ${gx.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case Su:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vx(n,e,t){let r=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let u=/ERROR: 0:(\d+)/.exec(a);if(u){let f=parseInt(u[1]);return t.toUpperCase()+`

`+a+`

`+Y3(n.getShaderSource(e),f)}else return a}function j3(n,e){let t=$3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z3={[Jg]:"Linear",[Qg]:"Reinhard",[Kg]:"Cineon",[qu]:"ACESFilmic",[t0]:"AgX",[n0]:"Neutral",[e0]:"Custom"};function J3(n,e){let t=Z3[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xh=new U;function Q3(){It.getLuminanceCoefficients(xh);let n=xh.x.toFixed(4),e=xh.y.toFixed(4),t=xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function eP(n){let e=[];for(let t in n){let r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function tP(n,e){let t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let a=n.getActiveAttrib(e,o),u=a.name,f=1;a.type===n.FLOAT_MAT2&&(f=2),a.type===n.FLOAT_MAT3&&(f=3),a.type===n.FLOAT_MAT4&&(f=4),t[u]={type:a.type,location:n.getAttribLocation(e,u),locationSize:f}}return t}function tc(n){return n!==""}function yx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nP=/^[ \t]*#include +<([\w\d./]+)>/gm;function C0(n){return n.replace(nP,iP)}function iP(n,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return C0(t)}var rP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(n){return n.replace(rP,sP)}function sP(n,e,t,r){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Sx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var oP={[qo]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function aP(n){return oP[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lP={[yl]:"ENVMAP_MODE_REFRACTION"};function uP(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lP[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cP={[Zg]:"ENVMAP_BLENDING_MULTIPLY",[IS]:"ENVMAP_BLENDING_MIX",[NS]:"ENVMAP_BLENDING_ADD"};function fP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cP[n.combine]||"ENVMAP_BLENDING_NONE"}function dP(n,e,t,r){let o=n.getContext(),a=t.defines,u=t.vertexShader,f=t.fragmentShader,d=aP(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=uP(t),g=fP(t),y=K3(t),b=eP(a),_=o.createProgram(),w,x,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(tc).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(tc).join(`
`),x.length>0&&(x+=`
`)):(w=[Sx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),x=[Sx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?Tt.tonemapping_pars_fragment:"",t.toneMapping!==ar?J3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,j3("linearToOutputTexel",t.outputColorSpace),Q3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tc).join(`
`)),u=C0(u),u=yx(u,t),u=bx(u,t),f=C0(f),f=yx(f,t),f=bx(f,t),u=_x(u),f=_x(f),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,w=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",t.glslVersion===p0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===p0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=S+w+u,I=S+x+f,T=mx(o,o.VERTEX_SHADER,M),L=mx(o,o.FRAGMENT_SHADER,I);o.attachShader(_,T),o.attachShader(_,L),t.index0AttributeName!==void 0?o.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function N(D){if(n.debug.checkShaderErrors){let O=o.getProgramInfoLog(_)||"",W=o.getShaderInfoLog(T)||"",J=o.getShaderInfoLog(L)||"",B=O.trim(),Y=W.trim(),se=J.trim(),q=!0,ge=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,_,T,L);else{let te=vx(o,T,"vertex"),ce=vx(o,L,"fragment");ut("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+te+`
`+ce)}else B!==""?Je("WebGLProgram: Program Info Log:",B):(Y===""||se==="")&&(ge=!1);ge&&(D.diagnostics={runnable:q,programLog:B,vertexShader:{log:Y,prefix:w},fragmentShader:{log:se,prefix:x}})}o.deleteShader(T),o.deleteShader(L),E=new _l(o,_),P=tP(o,_)}let E;this.getUniforms=function(){return E===void 0&&N(this),E};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=o.getProgramParameter(_,X3)),H},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q3++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=L,this}var hP=0,P0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new I0(e),t.set(e,r)),r}},I0=class{constructor(e){this.id=hP++,this.code=e,this.usedTimes=0}};function pP(n){return n===lo||n===Qu||n===Ku}function mP(n,e,t,r,o,a){let u=new _s,f=new P0,d=new Set,h=[],m=new Map,g=r.logarithmicDepthBuffer,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return d.add(E),E===0?"uv":`uv${E}`}function _(E,P,H,D,O,W){let J=D.fog,B=O.geometry,Y=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,q=e.get(E.envMap||Y,se),ge=y[E.type],te=r.precision;E.precision!==null&&(te=r.getMaxPrecision(E.precision),te!==E.precision&&Je("WebGLProgram.getParameters:",E.precision,"not supported, using",te,"instead."));let ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=ce!==void 0?ce.length:0,Ve=0;B.morphAttributes.position!==void 0&&(Ve=1),B.morphAttributes.normal!==void 0&&(Ve=2),B.morphAttributes.color!==void 0&&(Ve=3);let Ye,ie,ke,Be;if(ge){let Ne=Qr[ge];Ye=Ne.vertexShader,ie=Ne.fragmentShader}else{Ye=E.vertexShader,ie=E.fragmentShader;let Ne=f.getVertexShaderStage(E),Bt=f.getFragmentShaderStage(E);f.update(E,Ne,Bt),ke=Ne.id,Be=Bt.id}let Ke=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),Qe=O.isInstancedMesh===!0,Ot=O.isBatchedMesh===!0,nt=!!E.map,yt=!!E.matcap,dt=!!q,fe=dt&&q.isPMREMTexture===!0,Me=!!E.aoMap,be=!!E.lightMap,ze=!!E.bumpMap&&E.wireframe===!1,Ie=!!E.normalMap,lt=!!E.displacementMap,Ge=!!E.emissiveMap,ht=!!E.metalnessMap,xt=!!E.roughnessMap,Dt=E.anisotropy>0,G=E.clearcoat>0,rn=E.diffuseRoughness>0,pt=E.dispersion>0,gt=E.retroreflectivity>0,Ae=E.iridescence>0,sn=E.sheen>0,et=E.transmission>0,it=Dt&&!!E.anisotropyMap,k=G&&!!E.clearcoatMap,R=G&&!!E.clearcoatNormalMap,j=G&&!!E.clearcoatRoughnessMap,me=rn&&!!E.diffuseRoughnessMap,ue=Ae&&!!E.iridescenceMap,Te=Ae&&!!E.iridescenceThicknessMap,Pe=sn&&!!E.sheenColorMap,oe=sn&&!!E.sheenRoughnessMap,ae=!!E.specularMap,Re=!!E.specularColorMap,z=!!E.specularIntensityMap,le=et&&!!E.transmissionMap,re=et&&!!E.thicknessMap,Ce=!!E.gradientMap,Se=!!E.alphaMap,we=E.alphaTest>0,Ze=!!E.alphaHash,_t=!!E.extensions,ve=ar;E.toneMapped&&(Ke===null||Ke.isXRRenderTarget===!0)&&(ve=n.toneMapping);let tt=fe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,bt={shaderID:ge,shaderType:E.type,shaderName:E.name,vertexShader:Ye,fragmentShader:ie,defines:E.defines,customVertexShaderID:ke,customFragmentShaderID:Be,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:te,batching:Ot,batchingColor:Ot&&O._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&O.instanceColor!==null,instancingMorph:Qe&&O.morphTexture!==null,outputColorSpace:Ke===null?n.outputColorSpace:Ke.isXRRenderTarget===!0?Ke.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:nt,matcap:yt,envMap:dt,envMapMode:dt&&q.mapping,envMapPMREM:fe,envMapMaxLod:fe?tt.length-1:null,envMapSize:fe?tt[0].width:null,aoMap:Me,lightMap:be,bumpMap:ze,normalMap:Ie,displacementMap:lt,emissiveMap:Ge,normalMapObjectSpace:Ie&&E.normalMapType===BS,normalMapTangentSpace:Ie&&E.normalMapType===bh,packedNormalMap:Ie&&E.normalMapType===bh&&pP(E.normalMap.format),metalnessMap:ht,roughnessMap:xt,anisotropy:Dt,anisotropyMap:it,clearcoat:G,clearcoatMap:k,clearcoatNormalMap:R,clearcoatRoughnessMap:j,diffuseRoughness:rn,diffuseRoughnessMap:me,dispersion:pt,retroreflection:gt,iridescence:Ae,iridescenceMap:ue,iridescenceThicknessMap:Te,sheen:sn,sheenColorMap:Pe,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:Re,specularIntensityMap:z,transmission:et,transmissionMap:le,thicknessMap:re,gradientMap:Ce,opaque:E.transparent===!1&&E.blending===vl&&E.alphaToCoverage===!1,alphaMap:Se,alphaTest:we,alphaHash:Ze,combine:E.combine,mapUv:nt&&b(E.map.channel),aoMapUv:Me&&b(E.aoMap.channel),lightMapUv:be&&b(E.lightMap.channel),bumpMapUv:ze&&b(E.bumpMap.channel),normalMapUv:Ie&&b(E.normalMap.channel),displacementMapUv:lt&&b(E.displacementMap.channel),emissiveMapUv:Ge&&b(E.emissiveMap.channel),metalnessMapUv:ht&&b(E.metalnessMap.channel),roughnessMapUv:xt&&b(E.roughnessMap.channel),anisotropyMapUv:it&&b(E.anisotropyMap.channel),clearcoatMapUv:k&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:R&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&b(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&b(E.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:oe&&b(E.sheenRoughnessMap.channel),specularMapUv:ae&&b(E.specularMap.channel),specularColorMapUv:Re&&b(E.specularColorMap.channel),specularIntensityMapUv:z&&b(E.specularIntensityMap.channel),transmissionMapUv:le&&b(E.transmissionMap.channel),thicknessMapUv:re&&b(E.thicknessMap.channel),alphaMapUv:Se&&b(E.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ie||Dt),vertexNormals:!!B.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(nt||Se),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||B.attributes.normal===void 0&&Ie===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:De,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ve,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:W.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:nt&&E.map.isVideoTexture===!0&&It.getTransfer(E.map.colorSpace)===qt,decodeVideoTextureEmissive:Ge&&E.emissiveMap.isVideoTexture===!0&&It.getTransfer(E.emissiveMap.colorSpace)===qt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===yn,flipSided:E.side===mi,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:_t&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&E.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return bt.vertexUv1s=d.has(1),bt.vertexUv2s=d.has(2),bt.vertexUv3s=d.has(3),d.clear(),bt}function w(E){let P=[];if(E.shaderID?P.push(E.shaderID):(P.push(E.customVertexShaderID),P.push(E.customFragmentShaderID)),E.defines!==void 0)for(let H in E.defines)P.push(H),P.push(E.defines[H]);return E.isRawShaderMaterial===!1&&(x(P,E),S(P,E),P.push(n.outputColorSpace)),P.push(E.customProgramCacheKey),P.join()}function x(E,P){E.push(P.precision),E.push(P.outputColorSpace),E.push(P.envMapMode),E.push(P.envMapPMREM),E.push(P.envMapMaxLod),E.push(P.envMapSize),E.push(P.mapUv),E.push(P.alphaMapUv),E.push(P.lightMapUv),E.push(P.aoMapUv),E.push(P.bumpMapUv),E.push(P.normalMapUv),E.push(P.displacementMapUv),E.push(P.emissiveMapUv),E.push(P.metalnessMapUv),E.push(P.roughnessMapUv),E.push(P.anisotropyMapUv),E.push(P.clearcoatMapUv),E.push(P.clearcoatNormalMapUv),E.push(P.clearcoatRoughnessMapUv),E.push(P.diffuseRoughnessMapUv),E.push(P.iridescenceMapUv),E.push(P.iridescenceThicknessMapUv),E.push(P.sheenColorMapUv),E.push(P.sheenRoughnessMapUv),E.push(P.specularMapUv),E.push(P.specularColorMapUv),E.push(P.specularIntensityMapUv),E.push(P.transmissionMapUv),E.push(P.thicknessMapUv),E.push(P.combine),E.push(P.fogExp2),E.push(P.sizeAttenuation),E.push(P.morphTargetsCount),E.push(P.numSunLights),E.push(P.numDirLights),E.push(P.numPointLights),E.push(P.numSpotLights),E.push(P.numSpotLightMaps),E.push(P.numHemiLights),E.push(P.numRectAreaLights),E.push(P.numSunLightShadows),E.push(P.numDirLightShadows),E.push(P.numPointLightShadows),E.push(P.numSpotLightShadows),E.push(P.numSpotLightShadowsWithMaps),E.push(P.numLightProbes),E.push(P.numLightProbeGrids),E.push(P.shadowMapType),E.push(P.toneMapping),E.push(P.numClippingPlanes),E.push(P.numClipIntersection),E.push(P.depthPacking)}function S(E,P){u.disableAll(),P.instancing&&u.enable(0),P.instancingColor&&u.enable(1),P.instancingMorph&&u.enable(2),P.matcap&&u.enable(3),P.envMap&&u.enable(4),P.normalMapObjectSpace&&u.enable(5),P.normalMapTangentSpace&&u.enable(6),P.clearcoat&&u.enable(7),P.iridescence&&u.enable(8),P.alphaTest&&u.enable(9),P.vertexColors&&u.enable(10),P.vertexAlphas&&u.enable(11),P.vertexUv1s&&u.enable(12),P.vertexUv2s&&u.enable(13),P.vertexUv3s&&u.enable(14),P.vertexTangents&&u.enable(15),P.anisotropy&&u.enable(16),P.alphaHash&&u.enable(17),P.batching&&u.enable(18),P.dispersion&&u.enable(19),P.retroreflection&&u.enable(24),P.diffuseRoughness&&u.enable(25),P.batchingColor&&u.enable(20),P.gradientMap&&u.enable(21),P.packedNormalMap&&u.enable(22),P.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),P.fog&&u.enable(0),P.useFog&&u.enable(1),P.flatShading&&u.enable(2),P.logarithmicDepthBuffer&&u.enable(3),P.reversedDepthBuffer&&u.enable(4),P.skinning&&u.enable(5),P.morphTargets&&u.enable(6),P.morphNormals&&u.enable(7),P.morphColors&&u.enable(8),P.premultipliedAlpha&&u.enable(9),P.shadowMapEnabled&&u.enable(10),P.doubleSided&&u.enable(11),P.flipSided&&u.enable(12),P.useDepthPacking&&u.enable(13),P.dithering&&u.enable(14),P.transmission&&u.enable(15),P.sheen&&u.enable(16),P.opaque&&u.enable(17),P.pointsUvs&&u.enable(18),P.decodeVideoTexture&&u.enable(19),P.decodeVideoTextureEmissive&&u.enable(20),P.alphaToCoverage&&u.enable(21),P.numLightProbeGrids>0&&u.enable(22),P.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function M(E){let P=y[E.type],H;if(P){let D=Qr[P];H=nx.clone(D.uniforms)}else H=E.uniforms;return H}function I(E,P){let H=m.get(P);return H!==void 0?++H.usedTimes:(H=new dP(n,P,E,o),h.push(H),m.set(P,H)),H}function T(E){if(--E.usedTimes===0){let P=h.indexOf(E);h[P]=h[h.length-1],h.pop(),m.delete(E.cacheKey),E.destroy()}}function L(E){f.remove(E)}function N(){f.dispose()}return{getParameters:_,getProgramCacheKey:w,getUniforms:M,acquireProgram:I,releaseProgram:T,releaseShaderCache:L,programs:h,dispose:N}}function gP(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let f=n.get(u);return f===void 0&&(f={},n.set(u,f)),f}function r(u){n.delete(u)}function o(u,f,d){n.get(u)[f]=d}function a(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:a}}function vP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mx(){let n=[],e=0,t=[],r=[],o=[];function a(){e=0,t.length=0,r.length=0,o.length=0}function u(y){let b=0;return y.isInstancedMesh&&(b+=2),y.isSkinnedMesh&&(b+=1),b}function f(y,b,_,w,x,S){let M=n[e];return M===void 0?(M={id:y.id,object:y,geometry:b,material:_,materialVariant:u(y),groupOrder:w,renderOrder:y.renderOrder,z:x,group:S},n[e]=M):(M.id=y.id,M.object=y,M.geometry=b,M.material=_,M.materialVariant=u(y),M.groupOrder=w,M.renderOrder=y.renderOrder,M.z=x,M.group=S),e++,M}function d(y,b,_,w,x,S,M){M.reversedDepth===!0&&(x=-x);let I=f(y,b,_,w,x,S);_.transmission>0?r.push(I):_.transparent===!0?o.push(I):t.push(I)}function h(y,b,_,w,x,S){let M=f(y,b,_,w,x,S);_.transmission>0?r.unshift(M):_.transparent===!0?o.unshift(M):t.unshift(M)}function m(y,b){t.length>1&&t.sort(y||vP),r.length>1&&r.sort(b||xx),o.length>1&&o.sort(b||xx)}function g(){for(let y=e,b=n.length;y<b;y++){let _=n[y];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:r,transparent:o,init:a,push:d,unshift:h,finish:g,sort:m}}function yP(){let n=new WeakMap;function e(r,o){let a=n.get(r),u;return a===void 0?(u=new Mx,n.set(r,[u])):o>=a.length?(u=new Mx,a.push(u)):u=a[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function bP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new je};break;case"SpotLight":t={position:new U,direction:new U,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function _P(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var SP=0;function xP(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function MP(n){let e=new bP,t=_P(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new U);let o=new U,a=new ft,u=new ft;function f(h){let m=0,g=0,y=0;for(let W=0;W<9;W++)r.probe[W].set(0,0,0);let b=0,_=0,w=0,x=0,S=0,M=0,I=0,T=0,L=0,N=0,E=0,P=0,H=0,D=0;h.sort(xP);for(let W=0,J=h.length;W<J;W++){let B=h[W],Y=B.color,se=B.intensity,q=B.distance,ge=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===lo?ge=B.shadow.map.texture:ge=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)m+=Y.r*se,g+=Y.g*se,y+=Y.b*se;else if(B.isLightProbe){for(let te=0;te<9;te++)r.probe[te].addScaledVector(B.sh.coefficients[te],se);D++}else if(B.isSunLight){let te=e.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ce=B.shadow,pe=t.get(B);pe.shadowIntensity=ce.intensity,pe.shadowBias=ce.bias,pe.shadowNormalBias=ce.normalBias,pe.shadowRadius=ce.radius,pe.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),r.sunShadow[_]=pe,r.sunShadowMap[_]=ge;let Ve=ce.getViewportCount();for(let Ye=0;Ye<Ve;Ye++)r.sunShadowMatrix[w+Ye]=ce.getMatrix(Ye),r.sunShadowCascade[w+Ye]=ce._cascadeData[Ye];w+=Ve,_++}r.sun[b]=te,b++}else if(B.isDirectionalLight){let te=e.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ce=B.shadow,pe=t.get(B);pe.shadowIntensity=ce.intensity,pe.shadowBias=ce.bias,pe.shadowNormalBias=ce.normalBias,pe.shadowRadius=ce.radius,pe.shadowMapSize=ce.mapSize,r.directionalShadow[x]=pe,r.directionalShadowMap[x]=ge,r.directionalShadowMatrix[x]=B.shadow.matrix,L++}r.directional[x]=te,x++}else if(B.isSpotLight){let te=e.get(B);te.position.setFromMatrixPosition(B.matrixWorld),te.color.copy(Y).multiplyScalar(se),te.distance=q,te.coneCos=Math.cos(B.angle),te.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),te.decay=B.decay,r.spot[M]=te;let ce=B.shadow;if(B.map&&(r.spotLightMap[P]=B.map,P++,ce.updateMatrices(B),B.castShadow&&H++),r.spotLightMatrix[M]=ce.matrix,B.castShadow){let pe=t.get(B);pe.shadowIntensity=ce.intensity,pe.shadowBias=ce.bias,pe.shadowNormalBias=ce.normalBias,pe.shadowRadius=ce.radius,pe.shadowMapSize=ce.mapSize,r.spotShadow[M]=pe,r.spotShadowMap[M]=ge,E++}M++}else if(B.isRectAreaLight){let te=e.get(B);te.color.copy(Y).multiplyScalar(se),te.halfWidth.set(B.width*.5,0,0),te.halfHeight.set(0,B.height*.5,0),r.rectArea[I]=te,I++}else if(B.isPointLight){let te=e.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),te.distance=B.distance,te.decay=B.decay,B.castShadow){let ce=B.shadow,pe=t.get(B);pe.shadowIntensity=ce.intensity,pe.shadowBias=ce.bias,pe.shadowNormalBias=ce.normalBias,pe.shadowRadius=ce.radius,pe.shadowMapSize=ce.mapSize,pe.shadowCameraNear=ce.camera.near,pe.shadowCameraFar=ce.camera.far,r.pointShadow[S]=pe,r.pointShadowMap[S]=ge,r.pointShadowMatrix[S]=B.shadow.matrix,N++}r.point[S]=te,S++}else if(B.isHemisphereLight){let te=e.get(B);te.skyColor.copy(B.color).multiplyScalar(se),te.groundColor.copy(B.groundColor).multiplyScalar(se),r.hemi[T]=te,T++}}I>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=y;let O=r.hash;(O.sunLength!==b||O.directionalLength!==x||O.pointLength!==S||O.spotLength!==M||O.rectAreaLength!==I||O.hemiLength!==T||O.numSunShadows!==_||O.numDirectionalShadows!==L||O.numPointShadows!==N||O.numSpotShadows!==E||O.numSpotMaps!==P||O.numLightProbes!==D)&&(r.sun.length=b,r.directional.length=x,r.spot.length=M,r.rectArea.length=I,r.point.length=S,r.hemi.length=T,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=w,r.sunShadowCascade.length=w,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.directionalShadowMatrix.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.pointShadowMatrix.length=N,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+P-H,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=H,r.numLightProbes=D,O.sunLength=b,O.directionalLength=x,O.pointLength=S,O.spotLength=M,O.rectAreaLength=I,O.hemiLength=T,O.numSunShadows=_,O.numDirectionalShadows=L,O.numPointShadows=N,O.numSpotShadows=E,O.numSpotMaps=P,O.numLightProbes=D,r.version=SP++)}function d(h,m){let g=0,y=0,b=0,_=0,w=0,x=0,S=m.matrixWorldInverse;for(let M=0,I=h.length;M<I;M++){let T=h[M];if(T.isSunLight){let L=r.sun[g];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(S),g++}else if(T.isDirectionalLight){let L=r.directional[y];L.direction.setFromMatrixPosition(T.matrixWorld),o.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(S),y++}else if(T.isSpotLight){let L=r.spot[_];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(S),L.direction.setFromMatrixPosition(T.matrixWorld),o.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(S),_++}else if(T.isRectAreaLight){let L=r.rectArea[w];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(S),u.identity(),a.copy(T.matrixWorld),a.premultiply(S),u.extractRotation(a),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),L.halfWidth.applyMatrix4(u),L.halfHeight.applyMatrix4(u),w++}else if(T.isPointLight){let L=r.point[b];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(S),b++}else if(T.isHemisphereLight){let L=r.hemi[x];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(S),x++}}}return{setup:f,setupView:d,state:r}}function wx(n){let e=new MP(n),t=[],r=[],o=[];function a(g){m.camera=g,t.length=0,r.length=0,o.length=0}function u(g){g.isLightProbeGrid?o.push(g):t.push(g)}function f(g){r.push(g)}function d(){e.setup(t),o.sort((g,y)=>g.priority-y.priority||g.id-y.id)}function h(g){e.setupView(t,g)}let m={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:d,setupLightsView:h,pushLight:u,pushShadow:f}}function wP(n){let e=new WeakMap;function t(o,a=0){let u=e.get(o),f;return u===void 0?(f=new wx(n),e.set(o,[f])):a>=u.length?(f=new wx(n),u.push(f)):f=u[a],f}function r(){e=new WeakMap}return{get:t,dispose:r}}var EP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TP=`uniform sampler2D shadow_pass;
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
}`,AP=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],RP=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ex=new ft,ec=new U,E0=new U;function CP(n,e,t){let r=new no,o=new he,a=new he,u=new jt,f=new Md,d=new wd,h={},m=t.maxTextureSize,g={[ao]:mi,[mi]:ao,[yn]:yn},y=new or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:EP,fragmentShader:TP}),b=y.clone();b.defines.HORIZONTAL_PASS=1;let _=new xn;_.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Wi(_,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let S=this.type;this.render=function(N,E,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||N.length===0)return;this.type===gl&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo);let H=n.getRenderTarget(),D=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Yo),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let J=S!==this.type;J&&E.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(Y=>Y.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,Y=N.length;B<Y;B++){let se=N[B],q=se.shadow;if(q===void 0){Je("WebGLShadowMap:",se,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;o.copy(q.mapSize);let ge=q.getFrameExtents();o.multiply(ge),a.copy(q.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(a.x=Math.floor(m/ge.x),o.x=a.x*ge.x,q.mapSize.x=a.x),o.y>m&&(a.y=Math.floor(m/ge.y),o.y=a.y*ge.y,q.mapSize.y=a.y));let te=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=te,q.map===null||J===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===oo){if(se.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Vi(o.x,o.y,{format:lo,type:Cr,minFilter:pi,magFilter:pi,generateMipmaps:!1}),q.map.texture.name=se.name+".shadowMap",q.map.depthTexture=new Ss(o.x,o.y,qi),q.map.depthTexture.name=se.name+".shadowMapDepth",q.map.depthTexture.format=bs,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Gn,q.map.depthTexture.magFilter=Gn}else se.isPointLight?(q.map=new nc(o.x),q.map.depthTexture=new Cu(o.x,Rr)):(q.map=new Vi(o.x,o.y),q.map.depthTexture=new Ss(o.x,o.y,Rr)),q.map.depthTexture.name=se.name+".shadowMap",q.map.depthTexture.format=bs,this.type===qo?(q.map.depthTexture.compareFunction=te?f0:c0,q.map.depthTexture.minFilter=pi,q.map.depthTexture.magFilter=pi):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Gn,q.map.depthTexture.magFilter=Gn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==o.x||q.map.height!==o.y)&&q.map.setSize(o.x,o.y);let ce=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();se.isPointLight!==!0&&q.updateMatrices(se,P);let pe=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:P.layers;for(let Ve=0;Ve<ce;Ve++){let Ye=q.getCamera(Ve);if(se.isPointLight){let ie=q.camera,ke=q.matrix,Be=se.distance||ie.far;Be!==ie.far&&(ie.far=Be,ie.updateProjectionMatrix()),ec.setFromMatrixPosition(se.matrixWorld),ie.position.copy(ec),E0.copy(ie.position),E0.add(AP[Ve]),ie.up.copy(RP[Ve]),ie.lookAt(E0),ie.updateMatrixWorld(),ke.makeTranslation(-ec.x,-ec.y,-ec.z),Ex.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Ex,ie.coordinateSystem,ie.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Ve),n.clear();else{Ve===0&&(n.setRenderTarget(q.map),n.clear());let ie=q.getViewport(Ve);u.set(a.x*ie.x,a.y*ie.y,a.x*ie.z,a.y*ie.w),W.viewport(u)}r=q.getFrustum(Ve),T(E,P,Ye,se,pe,this.type)}q.isPointLightShadow!==!0&&this.type===oo&&M(q,P),q.needsUpdate=!1}S=this.type,x.needsUpdate=!1,n.setRenderTarget(H,D,O)};function M(N,E){let P=e.update(w);y.defines.VSM_SAMPLES!==N.blurSamples&&(y.defines.VSM_SAMPLES=N.blurSamples,b.defines.VSM_SAMPLES=N.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),N.mapPass===null?N.mapPass=new Vi(o.x,o.y,{format:lo,type:Cr}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),y.uniforms.shadow_pass.value=N.map.depthTexture,y.uniforms.resolution.value.set(N.map.width,N.map.height),y.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(E,null,P,y,w,null),b.uniforms.shadow_pass.value=N.mapPass.texture,b.uniforms.resolution.value.set(N.map.width,N.map.height),b.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(E,null,P,b,w,null)}function I(N,E,P,H){let D=null,O=P.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)D=O;else if(D=P.isPointLight===!0?d:f,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let W=D.uuid,J=E.uuid,B=h[W];B===void 0&&(B={},h[W]=B);let Y=B[J];Y===void 0&&(Y=D.clone(),B[J]=Y,E.addEventListener("dispose",L)),D=Y}if(D.visible=E.visible,D.wireframe=E.wireframe,H===oo?D.side=E.shadowSide!==null?E.shadowSide:E.side:D.side=E.shadowSide!==null?E.shadowSide:g[E.side],D.alphaMap=E.alphaMap,D.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,D.map=E.map,D.clipShadows=E.clipShadows,D.clippingPlanes=E.clippingPlanes,D.clipIntersection=E.clipIntersection,D.displacementMap=E.displacementMap,D.displacementScale=E.displacementScale,D.displacementBias=E.displacementBias,D.wireframeLinewidth=E.wireframeLinewidth,D.linewidth=E.linewidth,P.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let W=n.properties.get(D);W.light=P}return D}function T(N,E,P,H,D,O){if(N.visible===!1)return;if(N.layers.test(D)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&O===oo)&&(!N.frustumCulled||N.intersectsFrustum(r))){N.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,N.matrixWorld);let B=e.update(N),Y=N.material;if(Array.isArray(Y)){let se=B.groups;for(let q=0,ge=se.length;q<ge;q++){let te=se[q],ce=Y[te.materialIndex];if(ce&&ce.visible){let pe=I(N,ce,H,O);N.onBeforeShadow(n,N,E,P,B,pe,te),n.renderBufferDirect(P,null,B,pe,N,te),N.onAfterShadow(n,N,E,P,B,pe,te)}}}else if(Y.visible){let se=I(N,Y,H,O);N.onBeforeShadow(n,N,E,P,B,se,null),n.renderBufferDirect(P,null,B,se,N,null),N.onAfterShadow(n,N,E,P,B,se,null)}}let J=N.children;for(let B=0,Y=J.length;B<Y;B++)T(J[B],E,P,H,D,O)}function L(N){N.target.removeEventListener("dispose",L);for(let P in h){let H=h[P],D=N.target.uuid;D in H&&(H[D].dispose(),delete H[D])}}}function PP(n,e){function t(){let z=!1,le=new jt,re=null,Ce=new jt(0,0,0,0);return{setMask:function(Se){re!==Se&&!z&&(n.colorMask(Se,Se,Se,Se),re=Se)},setLocked:function(Se){z=Se},setClear:function(Se,we,Ze,_t,ve){ve===!0&&(Se*=_t,we*=_t,Ze*=_t),le.set(Se,we,Ze,_t),Ce.equals(le)===!1&&(n.clearColor(Se,we,Ze,_t),Ce.copy(le))},reset:function(){z=!1,re=null,Ce.set(-1,0,0,0)}}}function r(){let z=!1,le=!1,re=null,Ce=null,Se=null;return{setReversed:function(we){if(le!==we){let Ze=e.get("EXT_clip_control");we?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),le=we;let _t=Se;Se=null,this.setClear(_t)}},getReversed:function(){return le},setTest:function(we){we?De(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(we){re!==we&&!z&&(n.depthMask(we),re=we)},setFunc:function(we){if(le&&(we=ZS[we]),Ce!==we){switch(we){case $f:n.depthFunc(n.NEVER);break;case jf:n.depthFunc(n.ALWAYS);break;case Zf:n.depthFunc(n.LESS);break;case tl:n.depthFunc(n.LEQUAL);break;case Jf:n.depthFunc(n.EQUAL);break;case Qf:n.depthFunc(n.GEQUAL);break;case Kf:n.depthFunc(n.GREATER);break;case ed:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=we}},setLocked:function(we){z=we},setClear:function(we){Se!==we&&(Se=we,le&&(we=1-we),n.clearDepth(we))},reset:function(){z=!1,re=null,Ce=null,Se=null,le=!1}}}function o(){let z=!1,le=null,re=null,Ce=null,Se=null,we=null,Ze=null,_t=null,ve=null;return{setTest:function(tt){z||(tt?De(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(tt){le!==tt&&!z&&(n.stencilMask(tt),le=tt)},setFunc:function(tt,bt,Ne){(re!==tt||Ce!==bt||Se!==Ne)&&(n.stencilFunc(tt,bt,Ne),re=tt,Ce=bt,Se=Ne)},setOp:function(tt,bt,Ne){(we!==tt||Ze!==bt||_t!==Ne)&&(n.stencilOp(tt,bt,Ne),we=tt,Ze=bt,_t=Ne)},setLocked:function(tt){z=tt},setClear:function(tt){ve!==tt&&(n.clearStencil(tt),ve=tt)},reset:function(){z=!1,le=null,re=null,Ce=null,Se=null,we=null,Ze=null,_t=null,ve=null}}}let a=new t,u=new r,f=new o,d={},h=new WeakMap,m={},g={},y={},b=new WeakMap,_=[],w=null,x=!1,S=null,M=null,I=null,T=null,L=null,N=null,E=null,P=new je(0,0,0),H=0,D=!1,O=null,W=null,J=null,B=null,Y=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ge=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(te)[1]),q=ge>=1):te.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),q=ge>=2);let ce=null,pe={},Ve=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),ie=new jt().fromArray(Ve),ke=new jt().fromArray(Ye);function Be(z,le,re,Ce){let Se=new Uint8Array(4),we=n.createTexture();n.bindTexture(z,we),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<re;Ze++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(le+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return we}let Ke={};Ke[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ke[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ke[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),f.setClear(0),De(n.DEPTH_TEST),u.setFunc(tl),ze(!1),Ie(Gg),De(n.CULL_FACE),Me(Yo);function De(z){m[z]!==!0&&(n.enable(z),m[z]=!0)}function Qe(z){m[z]!==!1&&(n.disable(z),m[z]=!1)}function Ot(z,le){return y[z]!==le?(n.bindFramebuffer(z,le),y[z]=le,z===n.DRAW_FRAMEBUFFER&&(y[n.FRAMEBUFFER]=le),z===n.FRAMEBUFFER&&(y[n.DRAW_FRAMEBUFFER]=le),!0):!1}function nt(z,le){let re=_,Ce=!1;if(z){re=b.get(le),re===void 0&&(re=[],b.set(le,re));let Se=z.textures;if(re.length!==Se.length||re[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Ze=Se.length;we<Ze;we++)re[we]=n.COLOR_ATTACHMENT0+we;re.length=Se.length,Ce=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(re)}function yt(z){return w!==z?(n.useProgram(z),w=z,!0):!1}let dt={[$o]:n.FUNC_ADD,[pS]:n.FUNC_SUBTRACT,[mS]:n.FUNC_REVERSE_SUBTRACT};dt[gS]=n.MIN,dt[vS]=n.MAX;let fe={[yS]:n.ZERO,[bS]:n.ONE,[_S]:n.SRC_COLOR,[$g]:n.SRC_ALPHA,[TS]:n.SRC_ALPHA_SATURATE,[wS]:n.DST_COLOR,[xS]:n.DST_ALPHA,[SS]:n.ONE_MINUS_SRC_COLOR,[jg]:n.ONE_MINUS_SRC_ALPHA,[ES]:n.ONE_MINUS_DST_COLOR,[MS]:n.ONE_MINUS_DST_ALPHA,[AS]:n.CONSTANT_COLOR,[RS]:n.ONE_MINUS_CONSTANT_COLOR,[CS]:n.CONSTANT_ALPHA,[PS]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(z,le,re,Ce,Se,we,Ze,_t,ve,tt){if(z===Yo){x===!0&&(Qe(n.BLEND),x=!1);return}if(x===!1&&(De(n.BLEND),x=!0),z!==hS){if(z!==S||tt!==D){if((M!==$o||L!==$o)&&(n.blendEquation(n.FUNC_ADD),M=$o,L=$o),tt)switch(z){case vl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xg:n.blendFunc(n.ONE,n.ONE);break;case qg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ut("WebGLState: Invalid blending: ",z);break}else switch(z){case vl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xg:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qg:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yg:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",z);break}I=null,T=null,N=null,E=null,P.set(0,0,0),H=0,S=z,D=tt}return}Se=Se||le,we=we||re,Ze=Ze||Ce,(le!==M||Se!==L)&&(n.blendEquationSeparate(dt[le],dt[Se]),M=le,L=Se),(re!==I||Ce!==T||we!==N||Ze!==E)&&(n.blendFuncSeparate(fe[re],fe[Ce],fe[we],fe[Ze]),I=re,T=Ce,N=we,E=Ze),(_t.equals(P)===!1||ve!==H)&&(n.blendColor(_t.r,_t.g,_t.b,ve),P.copy(_t),H=ve),S=z,D=!1}function be(z,le){z.side===yn?Qe(n.CULL_FACE):De(n.CULL_FACE);let re=z.side===mi;le&&(re=!re),ze(re),z.blending===vl&&z.transparent===!1?Me(Yo):Me(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),u.setFunc(z.depthFunc),u.setTest(z.depthTest),u.setMask(z.depthWrite),a.setMask(z.colorWrite);let Ce=z.stencilWrite;f.setTest(Ce),Ce&&(f.setMask(z.stencilWriteMask),f.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),f.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ge(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?De(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(z){O!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),O=z)}function Ie(z){z!==fS?(De(n.CULL_FACE),z!==W&&(z===Gg?n.cullFace(n.BACK):z===dS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),W=z}function lt(z){z!==J&&(q&&n.lineWidth(z),J=z)}function Ge(z,le,re){z?(De(n.POLYGON_OFFSET_FILL),(B!==le||Y!==re)&&(B=le,Y=re,u.getReversed()&&(le=-le,re=-re),n.polygonOffset(le,re))):Qe(n.POLYGON_OFFSET_FILL)}function ht(z){z?De(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function xt(z){z===void 0&&(z=n.TEXTURE0+se-1),ce!==z&&(n.activeTexture(z),ce=z)}function Dt(z,le,re){re===void 0&&(ce===null?re=n.TEXTURE0+se-1:re=ce);let Ce=pe[re];Ce===void 0&&(Ce={type:void 0,texture:void 0},pe[re]=Ce),(Ce.type!==z||Ce.texture!==le)&&(ce!==re&&(n.activeTexture(re),ce=re),n.bindTexture(z,le||Ke[z]),Ce.type=z,Ce.texture=le)}function G(){let z=pe[ce];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function rn(){try{n.compressedTexImage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function gt(){try{n.texSubImage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function sn(){try{n.compressedTexSubImage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function it(){try{n.texStorage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function k(){try{n.texStorage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function R(){try{n.texImage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function j(){try{n.texImage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function me(z){return g[z]!==void 0?g[z]:n.getParameter(z)}function ue(z,le){g[z]!==le&&(n.pixelStorei(z,le),g[z]=le)}function Te(z){ie.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ie.copy(z))}function Pe(z){ke.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ke.copy(z))}function oe(z,le){let re=h.get(le);re===void 0&&(re=new WeakMap,h.set(le,re));let Ce=re.get(z);Ce===void 0&&(Ce=n.getUniformBlockIndex(le,z.name),n.uniformBlockBinding(le,Ce,Ce),re.set(z,Ce))}function ae(z,le,re){let Se=h.get(le).get(z);d[Se]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,re),d[Se]=re)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),m={},g={},ce=null,pe={},y={},d={},b=new WeakMap,_=[],w=null,x=!1,S=null,M=null,I=null,T=null,L=null,N=null,E=null,P=new je(0,0,0),H=0,D=!1,O=null,W=null,J=null,B=null,Y=null,ie.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),a.reset(),u.reset(),f.reset()}return{buffers:{color:a,depth:u,stencil:f},enable:De,disable:Qe,bindFramebuffer:Ot,drawBuffers:nt,useProgram:yt,setBlending:Me,setMaterial:be,setFlipSided:ze,setCullFace:Ie,setLineWidth:lt,setPolygonOffset:Ge,setScissorTest:ht,activeTexture:xt,bindTexture:Dt,unbindTexture:G,compressedTexImage2D:rn,compressedTexImage3D:pt,texImage2D:R,texImage3D:j,pixelStorei:ue,getParameter:me,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:it,texStorage3D:k,texSubImage2D:gt,texSubImage3D:Ae,compressedTexSubImage2D:sn,compressedTexSubImage3D:et,scissor:Te,viewport:Pe,reset:Re}}function IP(n,e,t,r,o,a,u){let f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new he,m=new WeakMap,g=new Set,y,b=new WeakMap,_=new Set,w=new FinalizationRegistry(k=>_.delete(k)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(k,R){return x?new OffscreenCanvas(k,R):il("canvas")}function M(k,R,j){let me=1,ue=it(k);if((ue.width>j||ue.height>j)&&(me=j/Math.max(ue.width,ue.height)),me<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Te=Math.floor(me*ue.width),Pe=Math.floor(me*ue.height);y===void 0&&(y=S(Te,Pe));let oe=R?S(Te,Pe):y;return oe.width=Te,oe.height=Pe,oe.getContext("2d").drawImage(k,0,0,Te,Pe),Je("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Te+"x"+Pe+")."),oe}else return"data"in k&&Je("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),k;return k}function I(k){return k.generateMipmaps}function T(k){n.generateMipmap(k)}function L(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function N(k,R,j,me,ue,Te=!1){if(k!==null){if(n[k]!==void 0)return n[k];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Pe;me&&(Pe=e.get("EXT_texture_norm16"),Pe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=R;if(R===n.RED&&(j===n.FLOAT&&(oe=n.R32F),j===n.HALF_FLOAT&&(oe=n.R16F),j===n.UNSIGNED_BYTE&&(oe=n.R8),j===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.R16_EXT),j===n.SHORT&&Pe&&(oe=Pe.R16_SNORM_EXT)),R===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.R8UI),j===n.UNSIGNED_SHORT&&(oe=n.R16UI),j===n.UNSIGNED_INT&&(oe=n.R32UI),j===n.BYTE&&(oe=n.R8I),j===n.SHORT&&(oe=n.R16I),j===n.INT&&(oe=n.R32I)),R===n.RG&&(j===n.FLOAT&&(oe=n.RG32F),j===n.HALF_FLOAT&&(oe=n.RG16F),j===n.UNSIGNED_BYTE&&(oe=n.RG8),j===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RG16_EXT),j===n.SHORT&&Pe&&(oe=Pe.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RG8UI),j===n.UNSIGNED_SHORT&&(oe=n.RG16UI),j===n.UNSIGNED_INT&&(oe=n.RG32UI),j===n.BYTE&&(oe=n.RG8I),j===n.SHORT&&(oe=n.RG16I),j===n.INT&&(oe=n.RG32I)),R===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),j===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),j===n.UNSIGNED_INT&&(oe=n.RGB32UI),j===n.BYTE&&(oe=n.RGB8I),j===n.SHORT&&(oe=n.RGB16I),j===n.INT&&(oe=n.RGB32I)),R===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),j===n.UNSIGNED_INT&&(oe=n.RGBA32UI),j===n.BYTE&&(oe=n.RGBA8I),j===n.SHORT&&(oe=n.RGBA16I),j===n.INT&&(oe=n.RGBA32I)),R===n.RGB&&(j===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RGB16_EXT),j===n.SHORT&&Pe&&(oe=Pe.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),R===n.RGBA){let ae=Te?Su:It.getTransfer(ue);j===n.FLOAT&&(oe=n.RGBA32F),j===n.HALF_FLOAT&&(oe=n.RGBA16F),j===n.UNSIGNED_BYTE&&(oe=ae===qt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Pe&&(oe=Pe.RGBA16_EXT),j===n.SHORT&&Pe&&(oe=Pe.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function E(k,R){let j;return k?R===null||R===Rr||R===Zo?j=n.DEPTH24_STENCIL8:R===qi?j=n.DEPTH32F_STENCIL8:R===bl&&(j=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Rr||R===Zo?j=n.DEPTH_COMPONENT24:R===qi?j=n.DEPTH_COMPONENT32F:R===bl&&(j=n.DEPTH_COMPONENT16),j}function P(k,R){return I(k)===!0||k.isFramebufferTexture&&k.minFilter!==Gn&&k.minFilter!==pi?Math.log2(Math.max(R.width,R.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?R.mipmaps.length:1}function H(k){let R=new WeakRef(k);r.get(k).__ref=R,_.add(R),w.register(k,R,R)}function D(k){let R=r.get(k).__ref;R!==void 0&&(_.delete(R),w.unregister(R))}function O(k){J(k.target)}function W(k){B(k.target)}function J(k){k.removeEventListener("dispose",O),D(k),se(k),k.isVideoTexture&&m.delete(k),k.isHTMLTexture&&g.delete(k)}function B(k){k.removeEventListener("dispose",W),D(k),ge(k)}function Y(){for(let k of _){let R=k.deref();R!==void 0&&(R.isRenderTarget===!0?B(R):J(R))}_.clear(),g.clear()}function se(k){let R=r.get(k);if(R.__webglInit===void 0)return;let j=k.source,me=b.get(j);if(me){let ue=me[R.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&q(k),Object.keys(me).length===0&&b.delete(j)}r.remove(k)}function q(k){let R=r.get(k);n.deleteTexture(R.__webglTexture);let j=k.source,me=b.get(j);delete me[R.__cacheKey],u.memory.textures--}function ge(k){let R=r.get(k);R.__depthDisposeCallback&&R.__depthDisposeCallback();let j=k.depthTexture;if(j&&j.renderTarget===k&&J(j),k.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(R.__webglFramebuffer[ue]))for(let Te=0;Te<R.__webglFramebuffer[ue].length;Te++)n.deleteFramebuffer(R.__webglFramebuffer[ue][Te]);else n.deleteFramebuffer(R.__webglFramebuffer[ue]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ue])}else{if(Array.isArray(R.__webglFramebuffer))for(let ue=0;ue<R.__webglFramebuffer.length;ue++)n.deleteFramebuffer(R.__webglFramebuffer[ue]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ue=0;ue<R.__webglColorRenderbuffer.length;ue++)R.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ue]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let me=k.textures;for(let ue=0,Te=me.length;ue<Te;ue++){let Pe=r.get(me[ue]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),u.memory.textures--),r.remove(me[ue])}r.remove(k)}let te=0;function ce(){te=0}function pe(){return te}function Ve(k){te=k}function Ye(){let k=te;return k>=o.maxTextures&&Je("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+o.maxTextures),te+=1,k}function ie(k){let R=[];return R.push(k.wrapS),R.push(k.wrapT),R.push(k.wrapR||0),R.push(k.magFilter),R.push(k.minFilter),R.push(k.anisotropy),R.push(k.internalFormat),R.push(k.format),R.push(k.type),R.push(k.generateMipmaps),R.push(k.mipmapsAutoUpdate),R.push(k.premultiplyAlpha),R.push(k.flipY),R.push(k.unpackAlignment),R.push(k.colorSpace),R.join()}function ke(k,R){let j=r.get(k);if(k.isVideoTexture&&sn(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&j.__version!==k.version){let me=k.image;if(me===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{be(j,k,R);return}}else k.isExternalTexture&&(j.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+R)}function Be(k,R){let j=r.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){be(j,k,R);return}else k.isExternalTexture&&(j.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+R)}function Ke(k,R){let j=r.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){be(j,k,R);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+R)}function De(k,R){let j=r.get(k);if(k.version>0&&j.__version!==k.version){ze(j,k,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+R)}let Qe={[td]:n.REPEAT,[Wr]:n.CLAMP_TO_EDGE,[nd]:n.MIRRORED_REPEAT},Ot={[Gn]:n.NEAREST,[kS]:n.NEAREST_MIPMAP_NEAREST,[Yu]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[Dd]:n.LINEAR_MIPMAP_NEAREST,[Es]:n.LINEAR_MIPMAP_LINEAR},nt={[VS]:n.NEVER,[d0]:n.ALWAYS,[GS]:n.LESS,[c0]:n.LEQUAL,[WS]:n.EQUAL,[f0]:n.GEQUAL,[XS]:n.GREATER,[qS]:n.NOTEQUAL};function yt(k,R){if(R.type===qi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===pi||R.magFilter===Dd||R.magFilter===Yu||R.magFilter===Es||R.minFilter===pi||R.minFilter===Dd||R.minFilter===Yu||R.minFilter===Es)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,Qe[R.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,Qe[R.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,Qe[R.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,Ot[R.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,Ot[R.minFilter]),R.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,nt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==Yu&&R.minFilter!==Es||R.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function dt(k,R){let j=!1;k.__webglInit===void 0&&(k.__webglInit=!0,R.addEventListener("dispose",O),H(R));let me=R.source,ue=b.get(me);ue===void 0&&(ue={},b.set(me,ue));let Te=ie(R);if(Te!==k.__cacheKey){ue[Te]===void 0&&(ue[Te]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,j=!0),ue[Te].usedTimes++;let Pe=ue[k.__cacheKey];Pe!==void 0&&(ue[k.__cacheKey].usedTimes--,Pe.usedTimes===0&&q(R)),k.__cacheKey=Te,k.__webglTexture=ue[Te].texture}return j}function fe(k,R,j){return Math.floor(Math.floor(k/j)/R)}function Me(k,R,j,me){let Te=k.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,j,me,R.data);else{Te.sort((z,le)=>z.start-le.start);let Pe=0;for(let z=1;z<Te.length;z++){let le=Te[Pe],re=Te[z],Ce=le.start+le.count,Se=fe(re.start,R.width,4),we=fe(le.start,R.width,4);re.start<=Ce+1&&Se===we&&fe(re.start+re.count-1,R.width,4)===Se?le.count=Math.max(le.count,re.start+re.count-le.start):(++Pe,Te[Pe]=re)}Te.length=Pe+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let z=0,le=Te.length;z<le;z++){let re=Te[z],Ce=Math.floor(re.start/4),Se=Math.ceil(re.count/4),we=Ce%R.width,Ze=Math.floor(Ce/R.width),_t=Se,ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(n.TEXTURE_2D,0,we,Ze,_t,ve,j,me,R.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function be(k,R,j){let me=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(me=n.TEXTURE_3D);let ue=dt(k,R),Te=R.source;t.bindTexture(me,k.__webglTexture,n.TEXTURE0+j);let Pe=r.get(Te);if(Te.version!==Pe.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ve=It.getPrimaries(It.workingColorSpace),tt=R.colorSpace===lr?null:It.getPrimaries(R.colorSpace),bt=R.colorSpace===lr||ve===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ae=M(R.image,!1,o.maxTextureSize);ae=et(R,ae);let Re=a.convert(R.format,R.colorSpace),z=a.convert(R.type),le=N(R.internalFormat,Re,z,R.normalized,R.colorSpace,R.isVideoTexture);yt(me,R);let re,Ce=R.mipmaps,Se=R.isVideoTexture!==!0,we=Pe.__version===void 0||ue===!0,Ze=Te.dataReady,_t=P(R,ae);if(R.isDepthTexture)le=E(R.format===Ts,R.type),we&&(Se?t.texStorage2D(n.TEXTURE_2D,1,le,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,Re,z,null));else if(R.isDataTexture)if(Ce.length>0){Se&&we&&t.texStorage2D(n.TEXTURE_2D,_t,le,Ce[0].width,Ce[0].height);for(let ve=0,tt=Ce.length;ve<tt;ve++)re=Ce[ve],Se?Ze&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Re,z,re.data):t.texImage2D(n.TEXTURE_2D,ve,le,re.width,re.height,0,Re,z,re.data);R.generateMipmaps=!1}else Se?(we&&t.texStorage2D(n.TEXTURE_2D,_t,le,ae.width,ae.height),Ze&&Me(R,ae,Re,z)):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,Re,z,ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Se&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,le,Ce[0].width,Ce[0].height,ae.depth);for(let ve=0,tt=Ce.length;ve<tt;ve++)if(re=Ce[ve],R.format!==Ti)if(Re!==null)if(Se){if(Ze)if(R.layerUpdates.size>0){let bt=M0(re.width,re.height,R.format,R.type);for(let Ne of R.layerUpdates){let Bt=re.data.subarray(Ne*bt/re.data.BYTES_PER_ELEMENT,(Ne+1)*bt/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Ne,re.width,re.height,1,Re,Bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,ae.depth,Re,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,le,re.width,re.height,ae.depth,0,re.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,ae.depth,Re,z,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,le,re.width,re.height,ae.depth,0,Re,z,re.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Se&&we&&t.texStorage2D(n.TEXTURE_2D,_t,le,Ce[0].width,Ce[0].height);for(let ve=0,tt=Ce.length;ve<tt;ve++)re=Ce[ve],R.format!==Ti?Re!==null?Se?Ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Re,re.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,le,re.width,re.height,0,re.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ze&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,re.width,re.height,Re,z,re.data):t.texImage2D(n.TEXTURE_2D,ve,le,re.width,re.height,0,Re,z,re.data)}else if(R.isDataArrayTexture)if(Se){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,le,ae.width,ae.height,ae.depth),Ze)if(R.layerUpdates.size>0){let ve=M0(ae.width,ae.height,R.format,R.type);for(let tt of R.layerUpdates){let bt=ae.data.subarray(tt*ve/ae.data.BYTES_PER_ELEMENT,(tt+1)*ve/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ae.width,ae.height,1,Re,z,bt)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Re,z,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,Re,z,ae.data);else if(R.isData3DTexture)Se?(we&&t.texStorage3D(n.TEXTURE_3D,_t,le,ae.width,ae.height,ae.depth),Ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Re,z,ae.data)):t.texImage3D(n.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,Re,z,ae.data);else if(R.isFramebufferTexture){if(we)if(Se)t.texStorage2D(n.TEXTURE_2D,_t,le,ae.width,ae.height);else{let ve=ae.width,tt=ae.height;for(let bt=0;bt<_t;bt++)t.texImage2D(n.TEXTURE_2D,bt,le,ve,tt,0,Re,z,null),ve>>=1,tt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let ve=n.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),ae.parentNode!==ve){ve.appendChild(ae),g.add(R),ve.onpaint=tt=>{let bt=tt.changedElements;for(let Ne of g)bt.includes(Ne.image)&&(Ne.needsUpdate=!0)},ve.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{let bt=n.RGBA,Ne=n.RGBA,Bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,bt,Ne,Bt,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Se&&we){let ve=it(Ce[0]);t.texStorage2D(n.TEXTURE_2D,_t,le,ve.width,ve.height)}for(let ve=0,tt=Ce.length;ve<tt;ve++)re=Ce[ve],Se?Ze&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Re,z,re):t.texImage2D(n.TEXTURE_2D,ve,le,Re,z,re);R.generateMipmaps=!1}else if(Se){if(we){let ve=it(ae);t.texStorage2D(n.TEXTURE_2D,_t,le,ve.width,ve.height)}Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,z,ae)}else t.texImage2D(n.TEXTURE_2D,0,le,Re,z,ae);I(R)&&R.mipmapsAutoUpdate===!0&&T(me),Pe.__version=Te.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function ze(k,R,j){if(R.image.length!==6)return;let me=dt(k,R),ue=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+j);let Te=r.get(ue);if(ue.version!==Te.__version||me===!0){t.activeTexture(n.TEXTURE0+j);let Pe=It.getPrimaries(It.workingColorSpace),oe=R.colorSpace===lr?null:It.getPrimaries(R.colorSpace),ae=R.colorSpace===lr||Pe===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Re=R.isCompressedTexture||R.image[0].isCompressedTexture,z=R.image[0]&&R.image[0].isDataTexture,le=[];for(let Ne=0;Ne<6;Ne++)!Re&&!z?le[Ne]=M(R.image[Ne],!0,o.maxCubemapSize):le[Ne]=z?R.image[Ne].image:R.image[Ne],le[Ne]=et(R,le[Ne]);let re=le[0],Ce=a.convert(R.format,R.colorSpace),Se=a.convert(R.type),we=N(R.internalFormat,Ce,Se,R.normalized,R.colorSpace),Ze=R.isVideoTexture!==!0,_t=Te.__version===void 0||me===!0,ve=ue.dataReady,tt=P(R,re);yt(n.TEXTURE_CUBE_MAP,R);let bt;if(R.isDepthTexture){if(we=E(R.format===Ts,R.type),_t)if(Ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,re.width,re.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,re.width,re.height,0,Ce,Se,null)}else if(Re){Ze&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,we,re.width,re.height);for(let Ne=0;Ne<6;Ne++){bt=le[Ne].mipmaps;for(let Bt=0;Bt<bt.length;Bt++){let Mn=bt[Bt];R.format!==Ti?Ce!==null?Ze?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,Mn.width,Mn.height,Ce,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,we,Mn.width,Mn.height,0,Mn.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,Mn.width,Mn.height,Ce,Se,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,we,Mn.width,Mn.height,0,Ce,Se,Mn.data)}}}else{if(bt=R.mipmaps,Ze&&_t){bt.length>0&&tt++;let Ne=it(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,we,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(z){Ze?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,le[Ne].width,le[Ne].height,Ce,Se,le[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,le[Ne].width,le[Ne].height,0,Ce,Se,le[Ne].data);for(let Bt=0;Bt<bt.length;Bt++){let Pi=bt[Bt].image[Ne].image;Ze?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,Pi.width,Pi.height,Ce,Se,Pi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,we,Pi.width,Pi.height,0,Ce,Se,Pi.data)}}else{Ze?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ce,Se,le[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,Ce,Se,le[Ne]);for(let Bt=0;Bt<bt.length;Bt++){let Mn=bt[Bt];Ze?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,Ce,Se,Mn.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,we,Ce,Se,Mn.image[Ne])}}}I(R)&&R.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),Te.__version=ue.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function Ie(k,R,j,me,ue,Te){let Pe=a.convert(j.format,j.colorSpace),oe=a.convert(j.type),ae=N(j.internalFormat,Pe,oe,j.normalized,j.colorSpace),Re=r.get(R),z=r.get(j);if(z.__renderTarget=R,!Re.__hasExternalTextures){let le=Math.max(1,R.width>>Te),re=Math.max(1,R.height>>Te);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Te,ae,le,re,R.depth,0,Pe,oe,null):t.texImage2D(ue,Te,ae,le,re,0,Pe,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Ae(R)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ue,z.__webglTexture,0,gt(R)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ue,z.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(k,R,j){if(n.bindRenderbuffer(n.RENDERBUFFER,k),R.depthBuffer){let me=R.depthTexture,ue=me&&me.isDepthTexture?me.type:null,Te=E(R.stencilBuffer,ue),Pe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(R)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(R),Te,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(R),Te,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Te,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,k)}else{let me=R.textures;for(let ue=0;ue<me.length;ue++){let Te=me[ue],Pe=a.convert(Te.format,Te.colorSpace),oe=a.convert(Te.type),ae=N(Te.internalFormat,Pe,oe,Te.normalized,Te.colorSpace);Ae(R)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(R),ae,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(R),ae,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ae,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(k,R,j){let me=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=r.get(R.depthTexture);ue.__renderTarget=R;let Te=me?R.depthTexture.image[0]:R.depthTexture.image;(!ue.__webglTexture||Te.width!==R.width||Te.height!==R.height)&&(Te.width=R.width,Te.height=R.height,R.depthTexture.needsUpdate=!0),me?De(R.depthTexture,0):ke(R.depthTexture,0);let Pe=ue.__webglTexture,oe=gt(R),ae=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Re=R.depthTexture.format===Ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===bs)Ae(R)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,ae,Pe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Re,ae,Pe,0);else if(R.depthTexture.format===Ts)Ae(R)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,ae,Pe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Re,ae,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(k){let R=r.get(k),j=k.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==k.depthTexture){let me=k.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),me){let ue=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,me.removeEventListener("dispose",ue)};me.addEventListener("dispose",ue),R.__depthDisposeCallback=ue}R.__boundDepthTexture=me}if(k.depthTexture&&!R.__autoAllocateDepthBuffer)if(j)for(let me=0;me<6;me++)Ge(R.__webglFramebuffer[me],k,me);else k.texture.mipmaps.length>0?Ge(R.__webglFramebuffer[0],k,0):Ge(R.__webglFramebuffer,k,0);else if(j){R.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[me]),R.__webglDepthbuffer[me]===void 0)R.__webglDepthbuffer[me]=n.createRenderbuffer(),lt(R.__webglDepthbuffer[me],k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=R.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Te)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),lt(R.__webglDepthbuffer,k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(k,R,j){let me=r.get(k);R!==void 0&&Ie(me.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ht(k)}function Dt(k){let R=k.texture,j=r.get(k),me=r.get(R);k.addEventListener("dispose",W),H(k);let ue=k.textures,Te=k.isWebGLCubeRenderTarget===!0,Pe=ue.length>1;if(Pe||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=R.version,u.memory.textures++),Te){j.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0){j.__webglFramebuffer[oe]=[];for(let ae=0;ae<R.mipmaps.length;ae++)j.__webglFramebuffer[oe][ae]=n.createFramebuffer()}else j.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(R.mipmaps.length>0){j.__webglFramebuffer=[];for(let oe=0;oe<R.mipmaps.length;oe++)j.__webglFramebuffer[oe]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let oe=0,ae=ue.length;oe<ae;oe++){let Re=r.get(ue[oe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),u.memory.textures++)}if(k.samples>0&&Ae(k)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let oe=0;oe<ue.length;oe++){let ae=ue[oe];j.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[oe]);let Re=a.convert(ae.format,ae.colorSpace),z=a.convert(ae.type),le=N(ae.internalFormat,Re,z,ae.normalized,ae.colorSpace,k.isXRRenderTarget===!0),re=gt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,le,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,j.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(j.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),yt(n.TEXTURE_CUBE_MAP,R);for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0)for(let ae=0;ae<R.mipmaps.length;ae++)Ie(j.__webglFramebuffer[oe][ae],k,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Ie(j.__webglFramebuffer[oe],k,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);I(R)?T(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let oe=0,ae=ue.length;oe<ae;oe++){let Re=ue[oe],z=r.get(Re),le=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(le=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,z.__webglTexture),yt(le,Re),Ie(j.__webglFramebuffer,k,Re,n.COLOR_ATTACHMENT0+oe,le,0),I(Re)&&T(le)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(oe=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,me.__webglTexture),yt(oe,R),R.mipmaps.length>0)for(let ae=0;ae<R.mipmaps.length;ae++)Ie(j.__webglFramebuffer[ae],k,R,n.COLOR_ATTACHMENT0,oe,ae);else Ie(j.__webglFramebuffer,k,R,n.COLOR_ATTACHMENT0,oe,0);I(R)?T(oe):R.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&ht(k)}function G(k){let R=k.textures;for(let j=0,me=R.length;j<me;j++){let ue=R[j];if(I(ue)&&ue.mipmapsAutoUpdate===!0){let Te=L(k),Pe=r.get(ue).__webglTexture;t.bindTexture(Te,Pe),T(Te),t.unbindTexture()}}}let rn=[];function pt(k){if(k.samples>0){if(Ae(k)===!1){let R=k.textures,j=k.width,me=k.height,ue=n.COLOR_BUFFER_BIT,Te=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=r.get(k),oe=R.length>1;if(oe)for(let Re=0;Re<R.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<R.length;Re++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let z=r.get(R[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,j,me,0,0,j,me,ue,n.NEAREST),d===!0&&(rn.length=0,rn.push(n.COLOR_ATTACHMENT0+Re),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&rn.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Re=0;Re<R.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let z=r.get(R[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,z,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&d){let R=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function gt(k){return Math.min(o.maxSamples,k.samples)}function Ae(k){let R=r.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function sn(k){let R=u.render.frame;m.get(k)!==R&&(m.set(k,R),k.update())}function et(k,R){let j=k.colorSpace,me=k.format,ue=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||j!==Ho&&j!==lr&&(It.getTransfer(j)===qt?(me!==Ti||ue!==ai)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",j)),R}function it(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(h.width=k.naturalWidth||k.width,h.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(h.width=k.displayWidth,h.height=k.displayHeight):(h.width=k.width,h.height=k.height),h}this.allocateTextureUnit=Ye,this.resetTextureUnits=ce,this.getTextureUnits=pe,this.setTextureUnits=Ve,this.setTexture2D=ke,this.setTexture2DArray=Be,this.setTexture3D=Ke,this.setTextureCube=De,this.rebindTextures=xt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Ae,this.dispose=Y}function NP(n,e){function t(r,o=lr){let a,u=It.getTransfer(o);if(r===ai)return n.UNSIGNED_BYTE;if(r===Ud)return n.UNSIGNED_SHORT_4_4_4_4;if(r===zd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===o0)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===a0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===r0)return n.BYTE;if(r===s0)return n.SHORT;if(r===bl)return n.UNSIGNED_SHORT;if(r===Fd)return n.INT;if(r===Rr)return n.UNSIGNED_INT;if(r===qi)return n.FLOAT;if(r===Cr)return n.HALF_FLOAT;if(r===l0)return n.ALPHA;if(r===u0)return n.RGB;if(r===Ti)return n.RGBA;if(r===bs)return n.DEPTH_COMPONENT;if(r===Ts)return n.DEPTH_STENCIL;if(r===Od)return n.RED;if(r===Bd)return n.RED_INTEGER;if(r===lo)return n.RG;if(r===Hd)return n.RG_INTEGER;if(r===Vd)return n.RGBA_INTEGER;if(r===$u||r===ju||r===Zu||r===Ju)if(u===qt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===$u)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ju)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ju)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===$u)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ju)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ju)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gd||r===Wd||r===Xd||r===qd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Gd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Wd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Xd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===qd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yd||r===$d||r===jd||r===Zd||r===Jd||r===Qu||r===Qd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Yd||r===$d)return u===qt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===jd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===Zd)return a.COMPRESSED_R11_EAC;if(r===Jd)return a.COMPRESSED_SIGNED_R11_EAC;if(r===Qu)return a.COMPRESSED_RG11_EAC;if(r===Qd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Kd||r===eh||r===th||r===nh||r===ih||r===rh||r===sh||r===oh||r===ah||r===lh||r===uh||r===ch||r===fh||r===dh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Kd)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===eh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===th)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===nh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ih)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===rh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===sh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===oh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ah)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===lh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===uh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ch)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===fh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===dh)return u===qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hh||r===ph||r===mh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===hh)return u===qt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ph)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===mh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gh||r===vh||r===Ku||r===yh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===gh)return a.COMPRESSED_RED_RGTC1_EXT;if(r===vh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ku)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zo?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}var LP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kP=`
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

}`,N0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Pu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new or({vertexShader:LP,fragmentShader:kP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wi(new Ar(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},L0=class extends Yr{constructor(e,t){super();let r=this,o=null,a=1,u=null,f="local-floor",d=1,h=null,m=null,g=null,y=null,b=null,_=null,w=typeof XRWebGLBinding<"u",x=new N0,S={},M=t.getContextAttributes(),I=null,T=null,L=[],N=[],E=new he,P=null,H=null,D=new Jn;D.viewport=new jt;let O=new Jn;O.viewport=new jt;let W=[D,O],J=new Nd,B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ke=L[ie];return ke===void 0&&(ke=new ol,L[ie]=ke),ke.getTargetRaySpace()},this.getControllerGrip=function(ie){let ke=L[ie];return ke===void 0&&(ke=new ol,L[ie]=ke),ke.getGripSpace()},this.getHand=function(ie){let ke=L[ie];return ke===void 0&&(ke=new ol,L[ie]=ke),ke.getHandSpace()};function se(ie){let ke=N.indexOf(ie.inputSource);if(ke===-1)return;let Be=L[ke];Be!==void 0&&(Be.update(ie.inputSource,ie.frame,h||u),Be.dispatchEvent({type:ie.type,data:ie.inputSource}))}function q(){o.removeEventListener("select",se),o.removeEventListener("selectstart",se),o.removeEventListener("selectend",se),o.removeEventListener("squeeze",se),o.removeEventListener("squeezestart",se),o.removeEventListener("squeezeend",se),o.removeEventListener("end",q),o.removeEventListener("inputsourceschange",ge);for(let ie=0;ie<L.length;ie++){let ke=N[ie];ke!==null&&(N[ie]=null,L[ie].disconnect(ke))}B=null,Y=null,x.reset();for(let ie in S)delete S[ie];if(e.setRenderTarget(I),b=null,y=null,g=null,o=null,T=null,Ye.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),H!==null){let ie=H.camera;ie.fov=H.fov,ie.zoom=H.zoom,ie.updateProjectionMatrix(),H=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,r.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){f=ie,r.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(o,t)),g},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(ie){if(o=ie,o!==null){if(I=e.getRenderTarget(),o.addEventListener("select",se),o.addEventListener("selectstart",se),o.addEventListener("selectend",se),o.addEventListener("squeeze",se),o.addEventListener("squeezestart",se),o.addEventListener("squeezeend",se),o.addEventListener("end",q),o.addEventListener("inputsourceschange",ge),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Ke=null,De=null;M.depth&&(De=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=M.stencil?Ts:bs,Ke=M.stencil?Zo:Rr);let Qe={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:a};g=this.getBinding(),y=g.createProjectionLayer(Qe),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),T=new Vi(y.textureWidth,y.textureHeight,{format:Ti,type:ai,depthTexture:new Ss(y.textureWidth,y.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}else{let Be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};b=new XRWebGLLayer(o,t,Be),o.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),T=new Vi(b.framebufferWidth,b.framebufferHeight,{format:Ti,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await o.requestReferenceSpace(f),Ye.setContext(o),Ye.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ge(ie){for(let ke=0;ke<ie.removed.length;ke++){let Be=ie.removed[ke],Ke=N.indexOf(Be);Ke>=0&&(N[Ke]=null,L[Ke].disconnect(Be))}for(let ke=0;ke<ie.added.length;ke++){let Be=ie.added[ke],Ke=N.indexOf(Be);if(Ke===-1){for(let Qe=0;Qe<L.length;Qe++)if(Qe>=N.length){N.push(Be),Ke=Qe;break}else if(N[Qe]===null){N[Qe]=Be,Ke=Qe;break}if(Ke===-1)break}let De=L[Ke];De&&De.connect(Be)}}function te(ie,ke){ke===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ke.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(o===null)return;let ke=ie.near,Be=ie.far;x.texture!==null&&(x.depthNear>0&&(ke=x.depthNear),x.depthFar>0&&(Be=x.depthFar)),J.near=O.near=D.near=ke,J.far=O.far=D.far=Be,(B!==J.near||Y!==J.far)&&(o.updateRenderState({depthNear:J.near,depthFar:J.far}),B=J.near,Y=J.far),J.layers.mask=ie.layers.mask|6,D.layers.mask=J.layers.mask&-5,O.layers.mask=J.layers.mask&-3;let Ke=ie.parent,De=J.cameras;te(J,Ke);for(let Qe=0;Qe<De.length;Qe++)te(De[Qe],Ke);J.projectionMatrix.copy(D.projectionMatrix),J.projectionMatrixInverse.copy(D.projectionMatrixInverse),H===null&&ie.isPerspectiveCamera&&(H={camera:ie,fov:ie.fov,zoom:ie.zoom}),ce(ie,J,Ke)};function ce(ie,ke,Be){Be===null?ie.matrix.copy(ke.matrixWorld):(ie.matrix.copy(Be.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ke.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ke.projectionMatrix),ie.projectionMatrixInverse.copy(ke.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Vo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(y===null&&b===null))return d},this.setFoveation=function(ie){d=ie,y!==null&&(y.fixedFoveation=ie),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(J)},this.getCameraTexture=function(ie){return S[ie]};let pe=null;function Ve(ie,ke){if(m=ke.getViewerPose(h||u),_=ke,m!==null){let Be=m.views;b!==null&&(e.setRenderTargetFramebuffer(T,b.framebuffer),e.setRenderTarget(T));let Ke=!1;Be.length!==J.cameras.length&&(J.cameras.length=0,Ke=!0);for(let nt=0;nt<Be.length;nt++){let yt=Be[nt],dt=null;if(b!==null)dt=b.getViewport(yt);else{let Me=g.getViewSubImage(y,yt);dt=Me.viewport,nt===0&&(e.setRenderTargetTextures(T,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(T))}let fe=W[nt];fe===void 0&&(fe=new Jn,fe.layers.enable(nt),fe.viewport=new jt,W[nt]=fe),fe.matrix.fromArray(yt.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(yt.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(dt.x,dt.y,dt.width,dt.height),nt===0&&(J.matrix.copy(fe.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ke===!0&&J.cameras.push(fe)}let De=o.enabledFeatures;if(De&&De.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){g=r.getBinding();let nt=g.getDepthInformation(Be[0]);nt&&nt.isValid&&nt.texture&&x.init(nt,o.renderState)}if(De&&De.includes("camera-access")&&w){e.state.unbindTexture(),g=r.getBinding();for(let nt=0;nt<Be.length;nt++){let yt=Be[nt].camera;if(yt){let dt=S[yt];dt||(dt=new Pu,S[yt]=dt);let fe=g.getCameraImage(yt);dt.sourceTexture=fe}}}}for(let Be=0;Be<L.length;Be++){let Ke=N[Be],De=L[Be];Ke!==null&&De!==void 0&&De.update(Ke,ke,h||u)}pe&&pe(ie,ke),ke.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ke}),_=null}let Ye=new Tx;Ye.setAnimationLoop(Ve),this.setAnimationLoop=function(ie){pe=ie},this.dispose=function(){}}},DP=new ft,Fx=new mt;Fx.set(-1,0,0,0,1,0,0,0,1);function FP(n,e){function t(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function r(x,S){S.color.getRGB(x.fogColor.value,_0(n)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function o(x,S,M,I,T){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?a(x,S):S.isMeshLambertMaterial?(a(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(a(x,S),g(x,S)):S.isMeshPhongMaterial?(a(x,S),m(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(a(x,S),y(x,S),S.isMeshPhysicalMaterial&&b(x,S,T)):S.isMeshMatcapMaterial?(a(x,S),_(x,S)):S.isMeshDepthMaterial?a(x,S):S.isMeshDistanceMaterial?(a(x,S),w(x,S)):S.isMeshNormalMaterial?a(x,S):S.isLineBasicMaterial?(u(x,S),S.isLineDashedMaterial&&f(x,S)):S.isPointsMaterial?d(x,S,M,I):S.isSpriteMaterial?h(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function a(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,t(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===mi&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,t(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===mi&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,t(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,t(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);let M=e.get(S),I=M.envMap,T=M.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(DP.makeRotationFromEuler(T)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Fx),x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,x.aoMapTransform))}function u(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform))}function f(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function d(x,S,M,I){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*M,x.scale.value=I*.5,S.map&&(x.map.value=S.map,t(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function h(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function m(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function g(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function y(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function b(x,S,M){x.ior.value=S.ior,S.diffuseRoughness>0&&(x.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===mi&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.retroreflectivity>0&&(x.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,S){S.matcap&&(x.matcap.value=S.matcap)}function w(x,S){let M=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function UP(n,e,t,r){let o={},a={};function u(M,I){let T=I.program;r.uniformBlockBinding(M,T,o[M.id])}function f(M,I){let T=o[M.id];T===void 0&&(_(M),T=d(M),o[M.id]=T,M.addEventListener("dispose",x));let L=I.program;r.updateUBOMapping(M,L);let N=e.render.frame;a[M.id]!==N&&(h(M),a[M.id]=N)}function d(M){let I=n.createBuffer(),T=M.__size,L=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,T,L),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function h(M){let I=o[M.id],T=M.uniforms,L=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let N=0,E=T.length;N<E;N++){let P=T[N];if(Array.isArray(P))for(let H=0,D=P.length;H<D;H++)m(P[H],N,H,L);else m(P,N,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,I,T,L){if(y(M,I,T,L)===!0){let N=M.__offset,E=M.value;if(Array.isArray(E)){let P=0;for(let H=0;H<E.length;H++){let D=E[H],O=w(D,!0);g(D,M.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else g(E,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,N,M.__data)}}function g(M,I,T){typeof M=="number"||typeof M=="boolean"?I[T]=M:M.isMatrix3?(I[T]=M.elements[0],I[T+1]=M.elements[1],I[T+2]=M.elements[2],I[T+3]=0,I[T+4]=M.elements[3],I[T+5]=M.elements[4],I[T+6]=M.elements[5],I[T+7]=0,I[T+8]=M.elements[6],I[T+9]=M.elements[7],I[T+10]=M.elements[8],I[T+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-T),T):M.toArray(I,T)}function y(M,I,T,L){let N=M.value,E=I+"_"+T;if(Array.isArray(N)){L[E]===void 0&&(L[E]=[]);let P=L[E],H=!1;for(let D=0;D<N.length;D++)b(N[D],P,D)===!0&&(H=!0);return H}return b(N,L,E)}function b(M,I,T){if(I[T]===void 0)return typeof M=="number"||typeof M=="boolean"?I[T]=M:ArrayBuffer.isView(M)?I[T]=M.slice():I[T]=M.clone(),!0;{let L=I[T];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return I[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function _(M){let I=M.uniforms,T=0,L=16;for(let E=0,P=I.length;E<P;E++){let H=Array.isArray(I[E])?I[E]:[I[E]];for(let D=0,O=H.length;D<O;D++){let W=H[D],J=Array.isArray(W.value)?W.value:[W.value],B=Array.isArray(I[E])||Array.isArray(W.value),Y=T;for(let q=0,ge=J.length;q<ge;q++){let te=J[q],ce=w(te,B),pe=T%L,Ve=pe%ce.boundary,Ye=pe+Ve;T+=Ve,Ye!==0&&L-Ye<ce.storage&&(T+=L-Ye),q===0&&(Y=T),T+=ce.storage}let se=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new se((T-Y)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Y}}let N=T%L;return N>0&&(T+=L-N),M.__size=T,M.__cache={},this}function w(M,I){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(M){let I=M.target;I.removeEventListener("dispose",x),n.deleteBuffer(o[I.id]),delete o[I.id],delete a[I.id]}function S(){for(let M in o)n.deleteBuffer(o[M]);o={},a={}}return{bind:u,update:f,dispose:S}}var zP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jr=null;function OP(){return Jr===null&&(Jr=new al(zP,16,16,lo,Cr),Jr.name="DFG_LUT",Jr.minFilter=pi,Jr.magFilter=pi,Jr.wrapS=Wr,Jr.wrapT=Wr,Jr.generateMipmaps=!1,Jr.needsUpdate=!0),Jr}var wh=class{constructor(e={}){let{canvas:t=YS(),context:r=null,depth:o=!0,stencil:a=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:y=!1,outputBufferType:b=ai}=e;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=u;let w=b,x=new Set([Vd,Hd,Bd]),S=new Set([ai,Rr,bl,Zo,Ud,zd]),M=new Uint32Array(4),I=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},L=null,N=null,E=[],P=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,W=null,J=null,B=null,Y=null;this._outputColorSpace=Sn;let se=0,q=0,ge=null,te=-1,ce=null,pe=new jt,Ve=new jt,Ye=null,ie=new je(0),ke=0,Be=t.width,Ke=t.height,De=1,Qe=null,Ot=null,nt=new jt(0,0,Be,Ke),yt=new jt(0,0,Be,Ke),dt=!1,fe=new no,Me=new fd,be=!1,ze=!1,Ie=new ft,lt=new U,Ge=new jt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Dt(){return ge===null?De:1}let G=r;function rn(C,V){return t.getContext(C,V)}let pt,gt,Ae,sn,et,it,k,R,j,me,ue,Te,Pe,oe,ae,Re,z,le,re,Ce,Se,we,Ze;try{let C={alpha:!0,depth:o,stencil:a,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),G===null){let V="webgl2";if(G=rn(V,C),G===null)throw rn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(C){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ut("WebGLRenderer: "+C.message),C}function _t(){pt=new ZC(G),pt.init(),Se=new NP(G,pt),gt=new OC(G,pt,e,Se),Ae=new PP(G,pt),gt.reversedDepthBuffer&&y&&Ae.buffers.depth.setReversed(!0),J=G.createFramebuffer(),B=G.createFramebuffer(),Y=G.createFramebuffer(),sn=new KC(G),et=new gP,it=new IP(G,pt,Ae,et,gt,Se,sn),k=new jC(D),R=new t2(G),we=new UC(G,R),j=new JC(G,R,sn,we),me=new t3(G,j,R,we,sn),le=new e3(G,gt,it),ae=new BC(et),ue=new mP(D,k,pt,gt,we,ae),Te=new FP(D,et),Pe=new yP,oe=new wP(pt),z=new FC(D,k,Ae,me,_,d),Re=new CP(D,me,gt),Ze=new UP(G,sn,gt,Ae),re=new zC(G,pt,sn),Ce=new QC(G,pt,sn),sn.programs=ue.programs,D.capabilities=gt,D.extensions=pt,D.properties=et,D.renderLists=Pe,D.shadowMap=Re,D.state=Ae,D.info=sn}w!==ai&&(H=new i3(w,t.width,t.height,f,o,a));let ve=new L0(D,G);this.xr=ve,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(C){C!==void 0&&(De=C,this.setSize(Be,Ke,!1))},this.getSize=function(C){return C.set(Be,Ke)},this.setSize=function(C,V,K=!0){if(ve.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=C,Ke=V,t.width=Math.floor(C*De),t.height=Math.floor(V*De),K===!0&&(t.style.width=C+"px",t.style.height=V+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(Be*De,Ke*De).floor()},this.setDrawingBufferSize=function(C,V,K){Be=C,Ke=V,De=K,t.width=Math.floor(C*K),t.height=Math.floor(V*K),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(w===ai){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(pe)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,V,K,$){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,V,K,$),Ae.viewport(pe.copy(nt).multiplyScalar(Dt()).round())},this.getScissor=function(C){return C.copy(yt)},this.setScissor=function(C,V,K,$){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,V,K,$),Ae.scissor(Ve.copy(yt).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(C){Ae.setScissorTest(dt=C)},this.setOpaqueSort=function(C){Qe=C},this.setTransparentSort=function(C){Ot=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,K=!0){let $=0;if(C){let Z=!1;if(ge!==null){let xe=ge.texture.format;Z=x.has(xe)}if(Z){let xe=ge.texture.type,Fe=S.has(xe),Ee=z.getClearColor(),Ue=z.getClearAlpha(),$e=Ee.r,We=Ee.g,Mt=Ee.b;Fe?(M[0]=$e,M[1]=We,M[2]=Mt,M[3]=Ue,G.clearBufferuiv(G.COLOR,0,M)):(I[0]=$e,I[1]=We,I[2]=Mt,I[3]=Ue,G.clearBufferiv(G.COLOR,0,I))}else $|=G.COLOR_BUFFER_BIT}V&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),W=C},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),z.dispose(),Pe.dispose(),oe.dispose(),it.dispose(),et.dispose(),k.dispose(),me.dispose(),j.dispose(),we.dispose(),Ze.dispose(),ue.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",go),ve.removeEventListener("sessionend",vo),hr.stop()};function tt(C){C.preventDefault(),xu("WebGLRenderer: Context Lost."),O=!0}function bt(){xu("WebGLRenderer: Context Restored."),O=!1;let C=sn.autoReset,V=Re.enabled,K=Re.autoUpdate,$=Re.needsUpdate,Z=Re.type;_t(),sn.autoReset=C,Re.enabled=V,Re.autoUpdate=K,Re.needsUpdate=$,Re.type=Z}function Ne(C){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Bt(C){let V=C.target;V.removeEventListener("dispose",Bt),Mn(V)}function Mn(C){Pi(C),et.remove(C)}function Pi(C){let V=et.get(C).programs;V!==void 0&&(V.forEach(function(K){ue.releaseProgram(K)}),C.isShaderMaterial&&ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,K,$,Z,xe){V===null&&(V=ht);let Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ee=_o(C,V,K,$,Z);Ae.setMaterial($,Fe);let Ue=K.index,$e=1;if($.wireframe===!0){if(Ue=j.getWireframeAttribute(K),Ue===void 0)return;$e=2}let We=K.drawRange,Mt=K.attributes.position,Xe=We.start*$e,At=(We.start+We.count)*$e;xe!==null&&(Xe=Math.max(Xe,xe.start*$e),At=Math.min(At,(xe.start+xe.count)*$e)),Ue!==null?(Xe=Math.max(Xe,0),At=Math.min(At,Ue.count)):Mt!=null&&(Xe=Math.max(Xe,0),At=Math.min(At,Mt.count));let fn=At-Xe;if(fn<0||fn===1/0)return;we.setup(Z,$,Ee,K,Ue);let Jt,Gt=re;if(Ue!==null&&(Jt=R.get(Ue),Gt=Ce,Gt.setIndex(Jt)),Z.isMesh)$.wireframe===!0?(Ae.setLineWidth($.wireframeLinewidth*Dt()),Gt.setMode(G.LINES)):Gt.setMode(G.TRIANGLES);else if(Z.isLine){let An=$.linewidth;An===void 0&&(An=1),Ae.setLineWidth(An*Dt()),Z.isLineSegments?Gt.setMode(G.LINES):Z.isLineLoop?Gt.setMode(G.LINE_LOOP):Gt.setMode(G.LINE_STRIP)}else Z.isPoints?Gt.setMode(G.POINTS):Z.isSprite&&Gt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let An=Z._multiDrawStarts,qe=Z._multiDrawCounts,Wt=Z._multiDrawCount,rt=Ue?R.get(Ue).bytesPerElement:1,$i=et.get($).currentProgram.getUniforms();for(let bn=0;bn<Wt;bn++)$i.setValue(G,"_gl_DrawID",bn),Gt.render(An[bn]/rt,qe[bn])}else if(Z.isInstancedMesh)Gt.renderInstances(Xe,fn,Z.count);else if(K.isInstancedBufferGeometry){let An=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,qe=Math.min(K.instanceCount,An);Gt.renderInstances(Xe,fn,qe)}else Gt.render(Xe,fn)};function dr(C,V,K,$){W!==null&&C.isNodeMaterial&&W.setObject($,C),be===!0&&ae.setState(C,K,!1),C.transparent===!0&&C.side===yn&&C.forceSinglePass===!1?(C.side=mi,C.needsUpdate=!0,bi(C,V,$),C.side=ao,C.needsUpdate=!0,bi(C,V,$),C.side=yn):bi(C,V,$)}this.compile=function(C,V,K=null){K===null&&(K=C),W!==null&&W.renderStart(C,V,K),N=oe.get(K),N.init(V),P.push(N),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),C!==K&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),N.setupLights(),W!==null&&W.updateLights(N.state.lightsArray),ze=this.localClippingEnabled,be=ae.init(this.clippingPlanes,ze),be===!0&&ae.setGlobalState(this.clippingPlanes,V),W!==null&&Re.render(N.state.shadowsArray,K,V);let $=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let Fe=0;Fe<xe.length;Fe++){let Ee=xe[Fe];dr(Ee,K,V,Z),$.add(Ee)}else dr(xe,K,V,Z),$.add(xe)}),N=P.pop(),W!==null&&W.renderEnd(),$},this.compileAsync=function(C,V,K=null){let $=this.compile(C,V,K);return new Promise(Z=>{function xe(){if($.forEach(function(Fe){let Ue=et.get(Fe).currentProgram;(Ue===void 0||Ue.isReady())&&$.delete(Fe)}),$.size===0){Z(C);return}setTimeout(xe,10)}pt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Ps=null;function _c(C){Ps&&Ps(C)}function go(){hr.stop()}function vo(){hr.start()}let hr=new Tx;hr.setAnimationLoop(_c),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(C){Ps=C,ve.setAnimationLoop(C),C===null?hr.stop():hr.start()},ve.addEventListener("sessionstart",go),ve.addEventListener("sessionend",vo),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;W!==null&&W.renderStart(C,V);let K=ve.enabled===!0&&ve.isPresenting===!0,$=H!==null&&(ge===null||K)&&H.begin(D,ge);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(V),V=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,V,ge),N=oe.get(C,P.length),N.init(V),N.state.textureUnits=it.getTextureUnits(),P.push(N),Ie.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Me.setFromArrayCamera(V):fe.setFromProjectionMatrix(Ie,rr,V.reversedDepth),ze=this.localClippingEnabled,be=ae.init(this.clippingPlanes,ze),L=Pe.get(C,E.length),L.init(),E.push(L),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Fe=D.xr.getDepthSensingMesh();Fe!==null&&pr(Fe,V,-1/0,D.sortObjects)}pr(C,V,0,D.sortObjects),L.finish(),W!==null&&W.updateLights(N.state.lightsArray),D.sortObjects===!0&&L.sort(Qe,Ot),xt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,xt&&z.addToRenderList(L,C),this.info.autoReset===!0&&this.info.reset(),be===!0&&ae.beginShadows();let Z=N.state.shadowsArray;if(Re.render(Z,C,V),be===!0&&ae.endShadows(),($&&H.hasRenderPass())===!1){let Fe=L.opaque,Ee=L.transmissive;if(N.setupLights(),V.isArrayCamera){let Ue=V.cameras;if(Ee.length>0)for(let $e=0,We=Ue.length;$e<We;$e++){let Mt=Ue[$e];yo(Fe,Ee,C,Mt)}xt&&z.render(C);for(let $e=0,We=Ue.length;$e<We;$e++){let Mt=Ue[$e];Ll(L,C,Mt,Mt.viewport)}}else Ee.length>0&&yo(Fe,Ee,C,V),xt&&z.render(C),Ll(L,C,V)}ge!==null&&q===0&&(it.updateMultisampleRenderTarget(ge),it.updateRenderTargetMipmap(ge)),$&&H.end(D),C.isScene===!0&&C.onAfterRender(D,C,V),we.resetDefaultState(),te=-1,ce=null,P.pop(),P.length>0?(N=P[P.length-1],it.setTextureUnits(N.state.textureUnits),be===!0&&ae.setGlobalState(D.clippingPlanes,N.state.camera)):N=null,E.pop(),E.length>0?L=E[E.length-1]:L=null,W!==null&&W.renderEnd()};function pr(C,V,K,$){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)N.pushLight(C),C.castShadow&&N.pushShadow(C);else if(C.isSprite){let Fe=V.isArrayCamera?Me:fe;if(!C.frustumCulled||C.intersectsFrustum(Fe)){$&&Ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ie);let Ee=me.update(C),Ue=C.material;Ue.visible&&L.push(C,Ee,Ue,K,Ge.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let Fe=V.isArrayCamera?Me:fe;if(!C.frustumCulled||C.intersectsFrustum(Fe)){let Ee=me.update(C),Ue=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ge.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ge.copy(Ee.boundingSphere.center)),Ge.applyMatrix4(C.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ue)){let $e=Ee.groups;for(let We=0,Mt=$e.length;We<Mt;We++){let Xe=$e[We],At=Ue[Xe.materialIndex];At&&At.visible&&L.push(C,Ee,At,K,Ge.z,Xe,V)}}else Ue.visible&&L.push(C,Ee,Ue,K,Ge.z,null,V)}}}let xe=C.children;for(let Fe=0,Ee=xe.length;Fe<Ee;Fe++)pr(xe[Fe],V,K,$)}function Ll(C,V,K,$){let{opaque:Z,transmissive:xe,transparent:Fe}=C;N.setupLightsView(K),be===!0&&ae.setGlobalState(D.clippingPlanes,K),$&&Ae.viewport(pe.copy($)),Z.length>0&&Is(Z,V,K),xe.length>0&&Is(xe,V,K),Fe.length>0&&Is(Fe,V,K),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function yo(C,V,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[$.id]===void 0){let Xe=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[$.id]=new Vi(1,1,{generateMipmaps:!0,type:Xe?Cr:ai,minFilter:Es,samples:Math.max(4,gt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let xe=N.state.transmissionRenderTarget[$.id],Fe=$.viewport||pe;xe.setSize(Fe.z*D.transmissionResolutionScale,Fe.w*D.transmissionResolutionScale);let Ee=D.getRenderTarget(),Ue=D.getActiveCubeFace(),$e=D.getActiveMipmapLevel();D.setRenderTarget(xe),D.getClearColor(ie),ke=D.getClearAlpha(),ke<1&&D.setClearColor(16777215,.5),D.clear(),xt&&z.render(K);let We=D.toneMapping;D.toneMapping=ar;let Mt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),N.setupLightsView($),be===!0&&ae.setGlobalState(D.clippingPlanes,$),Is(C,K,$),it.updateMultisampleRenderTarget(xe),it.updateRenderTargetMipmap(xe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let At=0,fn=V.length;At<fn;At++){let Jt=V[At],{object:Gt,geometry:An,material:qe,group:Wt}=Jt;if(qe.side===yn&&Gt.layers.test($.layers)){let rt=qe.side;qe.side=mi,qe.needsUpdate=!0,oa(Gt,K,$,An,qe,Wt),qe.side=rt,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(it.updateMultisampleRenderTarget(xe),it.updateRenderTargetMipmap(xe))}D.setRenderTarget(Ee,Ue,$e),D.setClearColor(ie,ke),Mt!==void 0&&($.viewport=Mt),D.toneMapping=We}function Is(C,V,K){let $=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,xe=C.length;Z<xe;Z++){let Fe=C[Z],{object:Ee,geometry:Ue,group:$e}=Fe,We=Fe.material;We.allowOverride===!0&&$!==null&&(We=$),Ee.layers.test(K.layers)&&oa(Ee,V,K,Ue,We,$e)}}function oa(C,V,K,$,Z,xe){W!==null&&Z.isNodeMaterial&&W.setObject(C,Z),C.onBeforeRender(D,V,K,$,Z,xe),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(D,V,K,$,C,xe),Z.transparent===!0&&Z.side===yn&&Z.forceSinglePass===!1?(Z.side=mi,Z.needsUpdate=!0,D.renderBufferDirect(K,V,$,Z,C,xe),Z.side=ao,Z.needsUpdate=!0,D.renderBufferDirect(K,V,$,Z,C,xe),Z.side=yn):D.renderBufferDirect(K,V,$,Z,C,xe),C.onAfterRender(D,V,K,$,Z,xe)}function mr(C){let V=0;for(let K of C)K.texture!==null&&V++;return V}function bi(C,V,K){V.isScene!==!0&&(V=ht);let $=et.get(C),Z=N.state.lights,xe=N.state.shadowsArray,Fe=Z.state.version,Ee=ue.getParameters(C,Z.state,xe,V,K,N.state.lightProbeGridArray),Ue=ue.getProgramCacheKey(Ee),$e=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;let We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=k.get(C.envMap||$.environment,We),$.envMapRotation=$.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",Bt),$e=new Map,$.programs=$e,$.programVariants=new Map);let Mt=$e.get(Ue);if(Mt!==void 0){if($.currentProgram===Mt&&$.lightsStateVersion===Fe)return Ns(C,Ee),Mt}else Ee.uniforms=ue.getUniforms(C),W!==null&&C.isNodeMaterial&&W.build(C,K,Ee),C.onBeforeCompile(Ee,D),Mt=ue.acquireProgram(Ee,Ue),$e.set(Ue,Mt),$.uniforms=Ee.uniforms;let Xe=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=ae.uniform),Ns(C,Ee),$.needsLights=xc(C),$.lightsStateVersion=Fe,$.needsLights&&(Xe.ambientLightColor.value=Z.state.ambient,Xe.lightProbe.value=Z.state.probe,Xe.sunLights.value=Z.state.sun,Xe.sunLightShadows.value=Z.state.sunShadow,Xe.directionalLights.value=Z.state.directional,Xe.directionalLightShadows.value=Z.state.directionalShadow,Xe.spotLights.value=Z.state.spot,Xe.spotLightShadows.value=Z.state.spotShadow,Xe.rectAreaLights.value=Z.state.rectArea,Xe.ltc_1.value=Z.state.rectAreaLTC1,Xe.ltc_2.value=Z.state.rectAreaLTC2,Xe.pointLights.value=Z.state.point,Xe.pointLightShadows.value=Z.state.pointShadow,Xe.hemisphereLights.value=Z.state.hemi,Xe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Xe.sunShadowCascade.value=Z.state.sunShadowCascade,Xe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xe.spotLightMatrix.value=Z.state.spotLightMatrix,Xe.spotLightMap.value=Z.state.spotLightMap,Xe.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=mr(N.state.lightProbeGridArray),$.currentProgram=Mt,$.uniformsList=null,Mt}function bo(C,V,K,$,Z){let xe=et.get(C),Fe=xe.currentProgram.id+","+$+","+Z,Ee=xe.programVariants.get(Fe);return Ee===void 0?(Ee=bi(C,V,K),xe.programVariants.set(Fe,Ee)):(xe.currentProgram=Ee,xe.uniformsList=null,xe.outputColorSpace=$,xe.toneMapping=Z),Ee}function aa(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=_l.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Ns(C,V){let K=et.get(C);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function _o(C,V,K,$,Z){V.isScene!==!0&&(V=ht),it.resetTextureUnits();let xe=V.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,Ee=ge===null?D.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:It.workingColorSpace,Ue=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,$e=k.get($.envMap||Fe,Ue),We=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Mt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!K.morphAttributes.position,At=!!K.morphAttributes.normal,fn=!!K.morphAttributes.color,Jt=ar;$.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Jt=D.toneMapping);let Gt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,An=Gt!==void 0?Gt.length:0,qe=et.get($),Wt=N.state.lights;if(be===!0&&(ze===!0||C!==ce)){let en=C===ce&&$.id===te;ae.setState($,C,en)}let rt=!1,$i=!1;$.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Wt.state.version||Z.isBatchedMesh&&qe.batching===!1||!Z.isBatchedMesh&&qe.batching===!0||Z.isBatchedMesh&&qe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&qe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&qe.instancing===!1||!Z.isInstancedMesh&&qe.instancing===!0||Z.isSkinnedMesh&&qe.skinning===!1||!Z.isSkinnedMesh&&qe.skinning===!0||Z.isInstancedMesh&&qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qe.instancingMorph===!1&&Z.morphTexture!==null||qe.envMap!==$e||$.fog===!0&&qe.fog!==xe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==We||qe.vertexTangents!==Mt||qe.morphTargets!==Xe||qe.morphNormals!==At||qe.morphColors!==fn||qe.morphTargetsCount!==An||qe.numLightProbeGrids!==mr(N.state.lightProbeGridArray)?rt=!0:(qe.outputColorSpace!==Ee||qe.toneMapping!==Jt)&&($i=!0):(rt=!0,qe.__version=$.version);let bn=qe.currentProgram;(rt===!0||$i===!0)&&(bn=$i===!0?bo($,V,Z,Ee,Jt):bi($,V,Z),W&&$.isNodeMaterial&&W.onUpdateProgram($,bn,qe));let ns=!1,ji=!1,Wn=!1,Ct=bn.getUniforms(),wn=qe.uniforms;if(Ae.useProgram(bn.program)&&(ns=!0,ji=!0,Wn=!0),$.id!==te&&(te=$.id,ji=!0),ns||ce!==C){Ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ct.setValue(G,"projectionMatrix",C.projectionMatrix),Ct.setValue(G,"viewMatrix",C.matrixWorldInverse);let En=Ct.map.cameraPosition;En!==void 0&&En.setValue(G,lt.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&Ct.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ct.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),ce!==C&&(ce=C,ji=!0,Wn=!0)}if(qe.needsLights&&(Wt.state.sunShadowMap.length>0&&Ct.setValue(G,"sunShadowMap",Wt.state.sunShadowMap,it),Wt.state.directionalShadowMap.length>0&&Ct.setValue(G,"directionalShadowMap",Wt.state.directionalShadowMap,it),Wt.state.spotShadowMap.length>0&&Ct.setValue(G,"spotShadowMap",Wt.state.spotShadowMap,it),Wt.state.pointShadowMap.length>0&&Ct.setValue(G,"pointShadowMap",Wt.state.pointShadowMap,it)),Z.isSkinnedMesh){Ct.setOptional(G,Z,"bindMatrix"),Ct.setOptional(G,Z,"bindMatrixInverse");let en=Z.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ct.setValue(G,"boneTexture",en.boneTexture,it))}Z.isBatchedMesh&&(Ct.setOptional(G,Z,"batchingTexture"),Ct.setValue(G,"batchingTexture",Z._matricesTexture,it),Ct.setOptional(G,Z,"batchingIdTexture"),Ct.setValue(G,"batchingIdTexture",Z._indirectTexture,it),Ct.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ct.setValue(G,"batchingColorTexture",Z._colorsTexture,it));let ci=K.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&le.update(Z,K,bn),(ji||qe.receiveShadow!==Z.receiveShadow)&&(qe.receiveShadow=Z.receiveShadow,Ct.setValue(G,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(wn.envMapIntensity.value=V.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=OP()),ji){if(Ct.setValue(G,"toneMappingExposure",D.toneMappingExposure),qe.needsLights&&Sc(wn,Wn),xe&&$.fog===!0&&Te.refreshFogUniforms(wn,xe),Te.refreshMaterialUniforms(wn,$,De,Ke,N.state.transmissionRenderTarget[C.id]),qe.needsLights&&qe.numLightProbeGrids>0){let en=T,En=0;for(let Zi of N.state.lightProbeGridArray)Zi.texture!==null&&(en.textures[En]=Zi.texture,en.min[En]=Zi.boundingBox.min,en.max[En]=Zi.boundingBox.max,en.resolution[En]=Zi.resolution,En++);for(let Zi in en)en[Zi].length=En;wn.probesSH.value=en.textures,wn.probesMin.value=en.min,wn.probesMax.value=en.max,wn.probesResolution.value=en.resolution}_l.upload(G,aa(qe),wn,it)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(_l.upload(G,aa(qe),wn,it),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ct.setValue(G,"center",Z.center),Ct.setValue(G,"modelViewMatrix",Z.modelViewMatrix),Ct.setValue(G,"normalMatrix",Z.normalMatrix),Ct.setValue(G,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let en=$.uniformsGroups;for(let En=0,Zi=en.length;En<Zi;En++){let Dl=en[En];Ze.update(Dl,bn),Ze.bind(Dl,bn)}}return bn}function Sc(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function xc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(C,V,K){let $=et.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),et.get(C.texture).__webglTexture=V,et.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let K=et.get(C);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,K=0){ge=C,se=V,q=K;let $=null,Z=!1,xe=!1;if(C){let Ee=et.get(C);if(Ee.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(G.FRAMEBUFFER,Ee.__webglFramebuffer),pe.copy(C.viewport),Ve.copy(C.scissor),Ye=C.scissorTest,Ae.viewport(pe),Ae.scissor(Ve),Ae.setScissorTest(Ye),te=-1;return}else if(Ee.__webglFramebuffer===void 0)it.setupRenderTarget(C);else if(Ee.__hasExternalTextures)it.rebindTextures(C,et.get(C.texture).__webglTexture,et.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(Ee.__boundDepthTexture!==We){if(We!==null&&et.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(C)}}let Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(xe=!0);let $e=et.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[V])?$=$e[V][K]:$=$e[V],Z=!0):C.samples>0&&it.useMultisampledRTT(C)===!1?$=et.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[K]:$=$e,pe.copy(C.viewport),Ve.copy(C.scissor),Ye=C.scissorTest}else pe.copy(nt).multiplyScalar(De).floor(),Ve.copy(yt).multiplyScalar(De).floor(),Ye=dt;if(K!==0&&($=J),Ae.bindFramebuffer(G.FRAMEBUFFER,$)&&Ae.drawBuffers(C,$),Ae.viewport(pe),Ae.scissor(Ve),Ae.setScissorTest(Ye),Z){let Ee=et.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ee.__webglTexture,K)}else if(xe){let Ee=V;for(let Ue=0;Ue<C.textures.length;Ue++){let $e=et.get(C.textures[Ue]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ue,$e.__webglTexture,K,Ee)}}else if(C!==null&&K!==0){let Ee=et.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,K)}te=-1};function kl(C){let V=et.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=gt.textureFormatReadable(C.format),V.__typeReadable=gt.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,K,$,Z,xe,Fe,Ee=0){if(!(C&&C.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ue=Ue[Fe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Ae.bindFramebuffer(G.FRAMEBUFFER,Ue);try{let $e=C.textures[Ee],We=$e.format,Mt=$e.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let Xe=kl($e);if(Xe.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-$&&K>=0&&K<=C.height-Z&&G.readPixels(V,K,$,Z,Se.convert(We),Se.convert(Mt),xe)}finally{let $e=ge!==null?et.get(ge).__webglFramebuffer:null;Ae.bindFramebuffer(G.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,V,K,$,Z,xe,Fe,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ue=Ue[Fe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(V>=0&&V<=C.width-$&&K>=0&&K<=C.height-Z){Ae.bindFramebuffer(G.FRAMEBUFFER,Ue);let $e=C.textures[Ee],We=$e.format,Mt=$e.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let Xe=kl($e);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,At),G.bufferData(G.PIXEL_PACK_BUFFER,xe.byteLength,G.STREAM_READ),G.readPixels(V,K,$,Z,Se.convert(We),Se.convert(Mt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let fn=ge!==null?et.get(ge).__webglFramebuffer:null;Ae.bindFramebuffer(G.FRAMEBUFFER,fn);let Jt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await jS(G,Jt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,At),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(At),G.deleteSync(Jt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,K=0){let $=Math.pow(2,-K),Z=Math.floor(C.image.width*$),xe=Math.floor(C.image.height*$),Fe=V!==null?V.x:0,Ee=V!==null?V.y:0;it.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Fe,Ee,Z,xe),Ae.unbindTexture()},this.copyTextureToTexture=function(C,V,K=null,$=null,Z=0,xe=0){let Fe,Ee,Ue,$e,We,Mt,Xe,At,fn,Jt=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(K!==null)Fe=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,$e=K.min.x,We=K.min.y,Mt=K.isBox3?K.min.z:0;else{let Ct=Math.pow(2,-Z);Fe=Math.floor(Jt.width*Ct),Ee=Math.floor(Jt.height*Ct),C.isDataArrayTexture?Ue=Jt.depth:C.isData3DTexture?Ue=Math.floor(Jt.depth*Ct):Ue=1,$e=0,We=0,Mt=0}$!==null?(Xe=$.x,At=$.y,fn=$.z):(Xe=0,At=0,fn=0);let Gt=Se.convert(V.format),An=Se.convert(V.type),qe;V.isData3DTexture?(it.setTexture3D(V,0),qe=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(it.setTexture2DArray(V,0),qe=G.TEXTURE_2D_ARRAY):(it.setTexture2D(V,0),qe=G.TEXTURE_2D),Ae.activeTexture(G.TEXTURE0),Ae.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),Ae.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ae.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let Wt=Ae.getParameter(G.UNPACK_ROW_LENGTH),rt=Ae.getParameter(G.UNPACK_IMAGE_HEIGHT),$i=Ae.getParameter(G.UNPACK_SKIP_PIXELS),bn=Ae.getParameter(G.UNPACK_SKIP_ROWS),ns=Ae.getParameter(G.UNPACK_SKIP_IMAGES);Ae.pixelStorei(G.UNPACK_ROW_LENGTH,Jt.width),Ae.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Jt.height),Ae.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),Ae.pixelStorei(G.UNPACK_SKIP_ROWS,We),Ae.pixelStorei(G.UNPACK_SKIP_IMAGES,Mt);let ji=C.isDataArrayTexture||C.isData3DTexture,Wn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Ct=et.get(C),wn=et.get(V),ci=et.get(Ct.__renderTarget),en=et.get(wn.__renderTarget);Ae.bindFramebuffer(G.READ_FRAMEBUFFER,ci.__webglFramebuffer),Ae.bindFramebuffer(G.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let En=0;En<Ue;En++)ji&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,et.get(C).__webglTexture,Z,Mt+En),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,et.get(V).__webglTexture,xe,fn+En)),G.blitFramebuffer($e,We,$e+Fe,We+Ee,Xe,At,Xe+Fe,At+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);Ae.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||et.has(C)){let Ct=et.get(C),wn=et.get(V);Ae.bindFramebuffer(G.READ_FRAMEBUFFER,B),Ae.bindFramebuffer(G.DRAW_FRAMEBUFFER,Y);for(let ci=0;ci<Ue;ci++)ji?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ct.__webglTexture,Z,Mt+ci):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,Z),Wn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wn.__webglTexture,xe,fn+ci):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wn.__webglTexture,xe),Z!==0?G.blitFramebuffer($e,We,$e+Fe,We+Ee,Xe,At,Xe+Fe,At+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):Wn?G.copyTexSubImage3D(qe,xe,Xe,At,fn+ci,$e,We,Fe,Ee):G.copyTexSubImage2D(qe,xe,Xe,At,$e,We,Fe,Ee);Ae.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Wn?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(qe,xe,Xe,At,fn,Fe,Ee,Ue,Gt,An,Jt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(qe,xe,Xe,At,fn,Fe,Ee,Ue,Gt,Jt.data):G.texSubImage3D(qe,xe,Xe,At,fn,Fe,Ee,Ue,Gt,An,Jt):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xe,Xe,At,Fe,Ee,Gt,An,Jt.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xe,Xe,At,Jt.width,Jt.height,Gt,Jt.data):G.texSubImage2D(G.TEXTURE_2D,xe,Xe,At,Fe,Ee,Gt,An,Jt);Ae.pixelStorei(G.UNPACK_ROW_LENGTH,Wt),Ae.pixelStorei(G.UNPACK_IMAGE_HEIGHT,rt),Ae.pixelStorei(G.UNPACK_SKIP_PIXELS,$i),Ae.pixelStorei(G.UNPACK_SKIP_ROWS,bn),Ae.pixelStorei(G.UNPACK_SKIP_IMAGES,ns),xe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(qe),Ae.unbindTexture()},this.initRenderTarget=function(C){et.get(C).__webglFramebuffer===void 0&&it.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?it.setTextureCube(C,0):C.isData3DTexture?it.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?it.setTexture2DArray(C,0):it.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){se=0,q=0,ge=null,Ae.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var cn=di(fs()),R1=di(fs());var Bh=di(Qo());var Jx=di(fs(),1),Qx=di(Yx(),1);var $x=n=>{let e,t=new Set,r=(h,m)=>{let g=typeof h=="function"?h(e):h;if(!Object.is(g,e)){let y=e;e=m??(typeof g!="object"||g===null)?g:Object.assign({},e,g),t.forEach(b=>b(e,y))}},o=()=>e,f={setState:r,getState:o,getInitialState:()=>d,subscribe:h=>(t.add(h),()=>t.delete(h))},d=e=n(r,o,f);return f},jx=(n=>n?$x(n):$x);var{useSyncExternalStoreWithSelector:sI}=Qx.default,oI=n=>n;function aI(n,e=oI,t){let r=sI(n.subscribe,n.getState,n.getInitialState,e,t);return Jx.default.useDebugValue(r),r}var Zx=(n,e)=>{let t=jx(n),r=(o,a=e)=>aI(t,o,a);return Object.assign(r,t),r},Kx=((n,e)=>n?Zx(n,e):Zx);var lI=n=>typeof n=="object"&&typeof n.then=="function",Ko=[];function e1(n,e,t=(r,o)=>r===o){if(n===e)return!0;if(!n||!e)return!1;let r=n.length;if(e.length!==r)return!1;for(let o=0;o<r;o++)if(!t(n[o],e[o]))return!1;return!0}function t1(n,e=null,t=!1,r={}){e===null&&(e=[n]);for(let a of Ko)if(e1(e,a.keys,a.equal)){if(t)return;if(Object.prototype.hasOwnProperty.call(a,"error"))throw a.error;if(Object.prototype.hasOwnProperty.call(a,"response"))return r.lifespan&&r.lifespan>0&&(a.timeout&&clearTimeout(a.timeout),a.timeout=setTimeout(a.remove,r.lifespan)),a.response;if(!t)throw a.promise}let o={keys:e,equal:r.equal,remove:()=>{let a=Ko.indexOf(o);a!==-1&&Ko.splice(a,1)},promise:(lI(n)?n:n(...e)).then(a=>{o.response=a,r.lifespan&&r.lifespan>0&&(o.timeout=setTimeout(o.remove,r.lifespan))}).catch(a=>o.error=a)};if(Ko.push(o),!t)throw o.promise}var n1=(n,e,t)=>t1(n,e,!1,t),i1=(n,e,t)=>{t1(n,e,!0,t)};var r1=n=>{if(n===void 0||n.length===0)Ko.splice(0,Ko.length);else{let e=Ko.find(t=>e1(n,t.keys,t.equal));e&&e.remove()}};var Kn=di(G0());var nv=((n,e)=>typeof window<"u"&&(((n=window.document)==null?void 0:n.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?cn.useLayoutEffect:cn.useEffect;function cI(n){let e=cn.useRef(n);return nv(()=>{e.current=n},[n]),e}function iv(n){let e=n.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}var C1=n=>n&&n.isOrthographicCamera;var fI=n=>n!=null&&(typeof n=="string"||typeof n=="number"||n.isColor),g1=()=>{};function rv(n){var e;let t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(n)?Math.min(Math.max(n[0],t),n[1]):n}function dI(n){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e,t=()=>{try{var a,u;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((a=e)==null?void 0:a.addEventListener)=="function"?e.addEventListener("change",o):(u=e)==null||u.addListener==null||u.addListener(o)}catch{e=void 0}},r=()=>{var a,u;typeof((a=e)==null?void 0:a.removeEventListener)=="function"?e.removeEventListener("change",o):(u=e)==null||u.removeListener==null||u.removeListener(o),e=void 0},o=()=>{r(),t(),n()};return t(),r}var Tn={obj:n=>n===Object(n)&&!Tn.arr(n)&&typeof n!="function",fun:n=>typeof n=="function",str:n=>typeof n=="string",num:n=>typeof n=="number",boo:n=>typeof n=="boolean",und:n=>n===void 0,nul:n=>n===null,arr:n=>Array.isArray(n),equ(n,e,{arrays:t="shallow",objects:r="reference",strict:o=!0}={}){if(typeof n!=typeof e||!!n!=!!e)return!1;if(Tn.str(n)||Tn.num(n)||Tn.boo(n))return n===e;let a=Tn.obj(n);if(a&&r==="reference")return n===e;let u=Tn.arr(n);if(u&&t==="reference")return n===e;if((u||a)&&n===e)return!0;let f;for(f in n)if(!(f in e))return!1;if(a&&t==="shallow"&&r==="shallow"){for(f in o?e:n)if(!Tn.equ(n[f],e[f],{strict:o,objects:"reference"}))return!1}else for(f in o?e:n)if(n[f]!==e[f])return!1;if(Tn.und(f)){if(u&&n.length===0&&e.length===0||a&&Object.keys(n).length===0&&Object.keys(e).length===0)return!0;if(n!==e)return!1}return!0}};function P1(n){let e={nodes:{},materials:{},meshes:{}};return n&&n.traverse(t=>{t.name&&(e.nodes[t.name]=t),t.material&&!e.materials[t.material.name]&&(e.materials[t.material.name]=t.material),t.isMesh&&!e.meshes[t.name]&&(e.meshes[t.name]=t)}),e}function I1(n){n.type!=="Scene"&&(n.dispose==null||n.dispose());for(let e in n){let t=n[e];t?.type!=="Scene"&&(t==null||t.dispose==null||t.dispose())}}var N1=["children","key","ref"];function Z0(n){let e={};for(let t in n)N1.includes(t)||(e[t]=n[t]);return e}function kh(n,e,t,r){let o=n,a=o?.__r3f;return a||(a={root:e,type:t,parent:null,children:[],props:Z0(r),object:o,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},o&&(o.__r3f=a)),a}function uc(n,e){if(!e.includes("-"))return{root:n,key:e,target:n[e]};if(e in n)return{root:n,key:e,target:n[e]};let t=n,r=e.split("-");for(let o of r){if(typeof t!="object"||t===null){if(t!==void 0){let a=r.slice(r.indexOf(o)).join("-");return{root:t,key:a,target:void 0}}return{root:n,key:e,target:void 0}}e=o,n=t,t=t[e]}return{root:n,key:e,target:t}}var v1=/-\d+$/;function Dh(n,e){if(Tn.str(e.props.attach)){if(v1.test(e.props.attach)){let o=e.props.attach.replace(v1,""),{root:a,key:u}=uc(n.object,o);Array.isArray(a[u])||(a[u]=[])}let{root:t,key:r}=uc(n.object,e.props.attach);e.previousAttach=t[r],t[r]=e.object}else Tn.fun(e.props.attach)&&(e.previousAttach=e.props.attach(n.object,e.object))}function Fh(n,e){if(Tn.str(e.props.attach)){let{root:t,key:r}=uc(n.object,e.props.attach),o=e.previousAttach;o===void 0?delete t[r]:t[r]=o}else e.previousAttach==null||e.previousAttach(n.object,e.object);delete e.previousAttach}var J0=[...N1,"args","dispose","attach","object","onUpdate","dispose"],y1=new Map;function hI(n){let e=y1.get(n.constructor);try{e||(e=new n.constructor,y1.set(n.constructor,e))}catch{}return e}function pI(n,e){let t={};for(let r in e)if(!J0.includes(r)&&!Tn.equ(e[r],n.props[r])){t[r]=e[r];for(let o in e)o.startsWith(`${r}-`)&&(t[o]=e[o])}for(let r in n.props){if(J0.includes(r)||e.hasOwnProperty(r))continue;let{root:o,key:a}=uc(n.object,r);if(o.constructor&&o.constructor.length===0){let u=hI(o);Tn.und(u)||(t[r]=u[a])}else t[r]=0}return t}var mI=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],gI=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function fo(n,e){var t;let r=n.__r3f,o=r&&iv(r).getState(),a=r?.eventCount;for(let f in e){let d=e[f];if(J0.includes(f))continue;if(r&&gI.test(f)){typeof d=="function"?r.handlers[f]=d:delete r.handlers[f],r.eventCount=Object.keys(r.handlers).length;continue}if(d===void 0)continue;if(f==="visible"&&r!=null&&r.isHidden&&r.previousVisible!==void 0){r.previousVisible=d;continue}let{root:h,key:m,target:g}=uc(n,f);if(g===void 0&&(typeof h!="object"||h===null))throw Error(`R3F: Cannot set "${f}". Ensure it is an object before setting "${m}".`);if(g instanceof _s&&d instanceof _s)g.mask=d.mask;else if(g instanceof je&&fI(d))g.set(d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&typeof g.copy=="function"&&d!=null&&d.constructor&&g.constructor===d.constructor)g.copy(d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&Array.isArray(d))typeof g.fromArray=="function"?g.fromArray(d):g.set(...d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&typeof d=="number")typeof g.setScalar=="function"?g.setScalar(d):g.set(d);else if(h instanceof or&&m==="uniforms"&&Tn.obj(d)){Tn.obj(h.uniforms)||(h.uniforms={});let y=h.uniforms,b=d;for(let _ in b){let w=b[_],x=y[_];x?Object.assign(x,w):y[_]={...w}}}else{var u;h[m]=d,o&&!o.linear&&mI.includes(m)&&(u=h[m])!=null&&u.isTexture&&h[m].format===Ti&&h[m].type===ai&&(h[m].colorSpace=Sn)}}if(r!=null&&r.parent&&o!=null&&o.internal&&(t=r.object)!=null&&t.isObject3D&&a!==r.eventCount){let f=r.object,d=o.internal.interaction.indexOf(f);d>-1&&o.internal.interaction.splice(d,1),r.eventCount&&f.raycast!==null&&o.internal.interaction.push(f)}return r&&r.props.attach===void 0&&(r.object.isBufferGeometry?r.props.attach="geometry":r.object.isMaterial&&(r.props.attach="material")),r&&fc(r),n}function fc(n){var e;if(!n.parent)return;n.props.onUpdate==null||n.props.onUpdate(n.object);let t=(e=n.root)==null||e.getState==null?void 0:e.getState();t&&t.internal.frames===0&&t.invalidate()}function vI(n,e){n.manual||(C1(n)?(n.left=e.width/-2,n.right=e.width/2,n.top=e.height/2,n.bottom=e.height/-2):n.aspect=e.width/e.height,n.updateProjectionMatrix())}var gi=n=>n?.isObject3D;function yI(n){return(n.eventObject||n.object).uuid+"/"+n.index+n.instanceId}function bI(n,e,t,r){let o=t.get(e);o&&(t.delete(e),t.size===0&&(n.delete(r),o.target.releasePointerCapture(r)))}function _I(n,e,t){let{internal:r}=n.getState();for(let o=0;o<r.interaction.length;o++)r.interaction[o]===e&&(r.interaction[o]=t);for(let o=0;o<r.initialHits.length;o++)r.initialHits[o]===e&&(r.initialHits[o]=t);r.hovered.forEach((o,a)=>{if(o.eventObject===e||o.object===e){r.hovered.delete(a);let u={...o,eventObject:o.eventObject===e?t:o.eventObject,object:o.object===e?t:o.object};r.hovered.set(yI(u),u)}}),r.capturedMap.forEach(o=>{for(let[a,u]of Array.from(o)){let{intersection:f}=u;a!==e&&f.object!==e&&f.eventObject!==e||(a===e&&o.delete(a),o.set(a===e?t:a,{...u,intersection:{...f,object:f.object===e?t:f.object,eventObject:f.eventObject===e?t:f.eventObject}}))}})}function SI(n,e){let{internal:t}=n.getState();t.interaction=t.interaction.filter(r=>r!==e),t.initialHits=t.initialHits.filter(r=>r!==e),t.hovered.forEach((r,o)=>{(r.eventObject===e||r.object===e)&&t.hovered.delete(o)}),t.capturedMap.forEach((r,o)=>{bI(t.capturedMap,e,r,o)})}var sv=n=>typeof n?.then=="function",xI=n=>Object.assign(Promise.resolve(n),{status:"fulfilled",value:n}),MI=n=>{let e=Promise.reject(n);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:n})},wI=()=>{let n,e,t=new Promise((r,o)=>{n=a=>{Object.assign(t,{status:"fulfilled",value:a}),r(a)},e=a=>{Object.assign(t,{status:"rejected",reason:a}),o(a)}});return t.status="pending",t.catch(()=>{}),{promise:t,resolve:n,reject:e}},ov=n=>!!(n!=null&&n.render);function EI(n,e){let t={canvas:n,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(t):ov(e)?e:new wh({...t,...e})}function TI(n){if((n.hasInitialized==null?void 0:n.hasInitialized())===!1)return;let e=lc(()=>{var t;return n.dispose?n.dispose():(t=n.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(sv(e))return Promise.resolve(e).catch(t=>console.warn("[R3F] Error disposing renderer",t)).then(()=>lc(()=>n.forceContextLoss==null?void 0:n.forceContextLoss()));lc(()=>n.forceContextLoss==null?void 0:n.forceContextLoss())}function AI(n,e){if(n){if(e)return TI(n);lc(()=>{var t;return(t=n.renderLists)==null||t.dispose==null?void 0:t.dispose()}),lc(()=>n.forceContextLoss==null?void 0:n.forceContextLoss())}}function lc(n){try{return n()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}var av=cn.createContext(null),RI=(n,e)=>{let t=Kx((f,d)=>{let h=new U,m=new U,g=new U;function y(S=d().camera,M=m,I=d().size){let{width:T,height:L,top:N,left:E}=I,P=T/L;M.isVector3?g.copy(M):g.set(...M);let H=S.getWorldPosition(h).distanceTo(g);if(C1(S))return{width:T/S.zoom,height:L/S.zoom,top:N,left:E,factor:1,distance:H,aspect:P};{let D=S.fov*Math.PI/180,O=2*Math.tan(D/2)*H,W=O*(T/L);return{width:W,height:O,top:N,left:E,factor:T/W,distance:H,aspect:P}}}let b,_=S=>f(M=>({performance:{...M.performance,current:S}})),w=new he;return{set:f,get:d,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(S=1)=>n(d(),S),advance:(S,M)=>e(S,M,d()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new Xu,pointer:w,mouse:w,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{let S=d();b&&clearTimeout(b),S.performance.current!==S.performance.min&&_(S.performance.min),b=setTimeout(()=>_(d().performance.max),S.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:y},setEvents:S=>f(M=>({...M,events:{...M.events,...S}})),setSize:(S,M,I=0,T=0)=>{let L=d().camera,N={width:S,height:M,top:I,left:T};f(E=>({size:N,viewport:{...E.viewport,...y(L,m,N)}}))},setDpr:S=>f(M=>{let I=rv(S);return{viewport:{...M.viewport,dpr:I,initialDpr:M.viewport.initialDpr||I}}}),setFrameloop:(S="always")=>{let M=d().clock;M.stop(),M.elapsedTime=0,S!=="never"&&(M.start(),M.elapsedTime=0),f(()=>({frameloop:S}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:cn.createRef(),active:!1,frames:0,priority:0,subscribe:(S,M,I)=>{let T=d().internal;return T.priority=T.priority+(M>0?1:0),T.subscribers.push({ref:S,priority:M,store:I}),T.subscribers=T.subscribers.sort((L,N)=>L.priority-N.priority),()=>{let L=d().internal;L!=null&&L.subscribers&&(L.priority=L.priority-(M>0?1:0),L.subscribers=L.subscribers.filter(N=>N.ref!==S))}}}}}),r=t.getState(),o=r.size,a=r.viewport.dpr,u=r.camera;return t.subscribe(()=>{let{camera:f,size:d,viewport:h,gl:m,set:g}=t.getState();if(d.width!==o.width||d.height!==o.height||h.dpr!==a){o=d,a=h.dpr,vI(f,d),h.dpr>0&&m.setPixelRatio(h.dpr);let y=typeof HTMLCanvasElement<"u"&&m.domElement instanceof HTMLCanvasElement;m.setSize(d.width,d.height,y)}f!==u&&(u=f,g(y=>({viewport:{...y.viewport,...y.viewport.getCurrentViewport(f)}})))}),t.subscribe(f=>n(f)),t};function lv(){let n=cn.useContext(av);if(!n)throw new Error("R3F: Hooks can only be used within the Canvas component!");return n}function uv(n=t=>t,e){return lv()(n,e)}function dc(n,e=0){let t=lv(),r=t.getState().internal.subscribe,o=cI(n);return nv(()=>r(o,e,t),[e,r,t]),null}var b1=new WeakMap,CI=n=>{var e;return typeof n=="function"&&(n==null||(e=n.prototype)==null?void 0:e.constructor)===n};function L1(n,e){return function(t,...r){let o;return CI(t)?(o=b1.get(t),o||(o=new t,b1.set(t,o))):o=t,n&&n(o),Promise.all(r.map(a=>new Promise((u,f)=>o.load(a,d=>{gi(d?.scene)&&Object.assign(d,P1(d.scene)),u(d)},e,d=>f(new Error(`Could not load ${a}: ${d?.message}`))))))}}function cv(n,e,t,r){let o=Array.isArray(e)?e:[e],a=n1(L1(t,r),[n,...o],{equal:Tn.equ});return Array.isArray(e)?a:a[0]}cv.preload=function(n,e,t){let r=Array.isArray(e)?e:[e];return i1(L1(t),[n,...r])};cv.clear=function(n,e){let t=Array.isArray(e)?e:[e];return r1([n,...t])};var PI=1,_1=8,Lh=32,S1=2,II=268435456,NI={objects:"shallow"};function LI(n,e){if(!e&&typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement&&n.parentElement){let{width:t,height:r,top:o,left:a}=n.parentElement.getBoundingClientRect();return{width:t,height:r,top:o,left:a}}else if(!e&&typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas)return{width:n.width,height:n.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function kI({store:n,configuration:e},t,r){let{gl:o,scene:a,camera:u,shadows:f=!1,linear:d=!1,flat:h=!1,legacy:m=!1,frameloop:g="always",dpr:y=[1,2],performance:b,onPointerMissed:_}=r,w=LI(t,r.size),x={...r,shadows:f,linear:d,flat:h,legacy:m,frameloop:g,size:w},S=n.getState(),M=S.gl,I=e.previous,T=D=>!I||!Tn.equ(x[D],I[D],NI);e.previous=void 0;let L=S.raycaster;if(L||S.set({raycaster:L=new Wu}),T("raycaster")){var N;let{params:D,...O}=(N=r.raycaster)!=null?N:{};fo(L,{...O,params:{...L.params,...D}})}if(!S.camera||S.camera===e.camera&&T("camera")){e.camera=u;let D=u?.isCamera,O=D?u:r.orthographic?new Xo(0,0,0,0,.1,1e3):new Jn(75,0,.1,1e3);D||(O.position.z=5,u&&(fo(O,u),O.manual||("aspect"in u||"left"in u||"right"in u||"bottom"in u||"top"in u)&&(O.manual=!0,O.updateProjectionMatrix())),!S.camera&&!(u!=null&&u.rotation)&&O.lookAt(0,0,0)),S.set({camera:O}),L.camera=O}if(!S.scene){let D;a!=null&&a.isScene?(D=a,kh(D,n,"",{})):(D=new wu,kh(D,n,"",{}),a&&fo(D,a)),S.set({scene:D})}if(r.events&&!S.events.handlers&&S.set({events:r.events(n)}),T("size")&&S.setSize(w.width,w.height,w.top,w.left),S.viewport.dpr!==rv(y)&&S.setDpr(y),T("frameloop")&&S.setFrameloop(g),T("onPointerMissed")&&S.set({onPointerMissed:_}),b&&T("performance")&&S.set(D=>({performance:{...D.performance,...b}})),!S.xr){var E;let D=(J,B)=>{let Y=n.getState();Y.frameloop!=="never"&&hv(J,!0,Y,B)},O=()=>{let J=n.getState();J.gl.xr.enabled=J.gl.xr.isPresenting,J.gl.xr.setAnimationLoop(J.gl.xr.isPresenting?D:null),J.gl.xr.isPresenting||Vh(J)},W={connect(){let J=n.getState().gl;J.xr.addEventListener("sessionstart",O),J.xr.addEventListener("sessionend",O)},disconnect(){let J=n.getState().gl;J.xr.removeEventListener("sessionstart",O),J.xr.removeEventListener("sessionend",O)}};typeof((E=M.xr)==null?void 0:E.addEventListener)=="function"&&W.connect(),S.set({xr:W})}if(M.shadowMap&&T("shadows")){let D=M.shadowMap.enabled,O=M.shadowMap.type;if(M.shadowMap.enabled=!!f,Tn.boo(f))M.shadowMap.type=gl;else if(Tn.str(f)){var P;let W={basic:Wg,percentage:qo,soft:gl,variance:oo};M.shadowMap.type=(P=W[f])!=null?P:gl}else Tn.obj(f)&&Object.assign(M.shadowMap,f);(D!==M.shadowMap.enabled||O!==M.shadowMap.type)&&(M.shadowMap.needsUpdate=!0)}let H=o&&!Tn.fun(o)&&!ov(o)?o:void 0;T("legacy")&&(It.enabled=!m,S.set({legacy:m})),T("linear")&&(H?.outputColorSpace===void 0&&(M.outputColorSpace=d?Ho:Sn),S.set({linear:d})),T("flat")&&(H?.toneMapping===void 0&&(M.toneMapping=h?ar:qu),S.set({flat:h})),H&&T("gl")&&fo(M,H),e.previous=x}function DI(n){let e=()=>{var o;return(o=n.store.getState().gl)==null?void 0:o.xr},t=()=>{var o,a,u,f;let d=n.store.getState();if((o=e())!=null&&o.isPresenting||(a=e())!=null&&a.getSession!=null&&a.getSession()){e().addEventListener("sessionend",t);return}(u=e())==null||u.removeEventListener==null||u.removeEventListener("sessionend",t);let h=n.configuration.previous;if(!h)return;let m=(f=h.dpr)!=null?f:[1,2];d.viewport.dpr!==rv(m)&&d.setDpr(m)},r=dI(t);return()=>{var o;r(),(o=e())==null||o.removeEventListener==null||o.removeEventListener("sessionend",t)}}var FI={name:"@react-three/fiber",version:"9.8.2",description:"A React renderer for Threejs",keywords:["react","renderer","fiber","three","threejs"],author:"Paul Henschel (https://github.com/drcmda)",license:"MIT",maintainers:["Josh Ellis (https://github.com/joshuaellis)","Cody Bennett (https://github.com/codyjasonbennett)","Kris Baumgarter (https://github.com/krispya)"],bugs:{url:"https://github.com/pmndrs/react-three-fiber/issues"},homepage:"https://github.com/pmndrs/react-three-fiber#readme",repository:{type:"git",url:"git+https://github.com/pmndrs/react-three-fiber.git"},collective:{type:"opencollective",url:"https://opencollective.com/react-three-fiber"},main:"dist/react-three-fiber.cjs.js",module:"dist/react-three-fiber.esm.js",types:"dist/react-three-fiber.cjs.d.ts","react-native":"native/dist/react-three-fiber-native.cjs.js",files:["dist","native","react-reconciler","CHANGELOG.md"],sideEffects:!1,preconstruct:{entrypoints:["index.tsx","native.tsx"]},scripts:{prebuild:"cp ../../readme.md readme.md"},devDependencies:{"@types/react-reconciler":"^0.33.0","react-reconciler":"^0.34.0"},dependencies:{"@babel/runtime":"^7.17.8","@types/webxr":"*","base64-js":"^1.5.1",buffer:"^6.0.3","its-fine":"^2.1.1","react-use-measure":"^2.1.7",scheduler:"^0.28.0","suspend-react":"^0.1.3","use-sync-external-store":"^1.4.0",zustand:"^5.0.3"},peerDependencies:{expo:">=43.0","expo-asset":">=8.4","expo-file-system":">=11.0","expo-gl":">=11.0",react:">=19 <19.4","react-dom":">=19 <19.4","react-native":">=0.78",three:">=0.156"},peerDependenciesMeta:{"react-dom":{optional:!0},"react-native":{optional:!0},expo:{optional:!0},"expo-asset":{optional:!0},"expo-file-system":{optional:!0},"expo-gl":{optional:!0}}};function UI(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var x1={exports:{}},Q0={exports:{}};Q0.exports;var M1;function zI(){return M1||(M1=1,(function(n){n.exports=function(e){function t(i,s,l,c){return new jM(i,s,l,c)}function r(){}function o(i){var s="https://react.dev/errors/"+i;if(1<arguments.length){s+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(i){for(var s=i,l=s;l&&!l.alternate;)s=l,(s.flags&4098)!==0&&(i=s.return),l=s.return;for(;s.return;)s=s.return;return s.tag===3?i:null}function u(i){if(a(i)!==i)throw Error(o(188))}function f(i){var s=i.alternate;if(!s){if(s=a(i),s===null)throw Error(o(188));return s!==i?null:i}for(var l=i,c=s;;){var p=l.return;if(p===null)break;var v=p.alternate;if(v===null){if(c=p.return,c!==null){l=c;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===l)return u(p),i;if(v===c)return u(p),s;v=v.sibling}throw Error(o(188))}if(l.return!==c.return)l=p,c=v;else{for(var A=!1,F=p.child;F;){if(F===l){A=!0,l=p,c=v;break}if(F===c){A=!0,c=p,l=v;break}F=F.sibling}if(!A){for(F=v.child;F;){if(F===l){A=!0,l=v,c=p;break}if(F===c){A=!0,c=v,l=p;break}F=F.sibling}if(!A)throw Error(o(189))}}if(l.alternate!==c)throw Error(o(190))}if(l.tag!==3)throw Error(o(188));return l.stateNode.current===l?i:s}function d(i){var s=i.tag;if(s===5||s===26||s===27||s===6)return i;for(i=i.child;i!==null;){if(s=d(i),s!==null)return s;i=i.sibling}return null}function h(i){var s=i.tag;if(s===5||s===26||s===27||s===6)return i;for(i=i.child;i!==null;){if(i.tag!==4&&(s=h(i),s!==null))return s;i=i.sibling}return null}function m(i){return i===null||typeof i!="object"?null:(i=yb&&i[yb]||i["@@iterator"],typeof i=="function"?i:null)}function g(i){if(i==null)return null;if(typeof i=="function")return i.$$typeof===nw?null:i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case va:return"Fragment";case Yp:return"Profiler";case gb:return"StrictMode";case jp:return"Suspense";case Zp:return"SuspenseList";case Qp:return"Activity";case Kp:return"ViewTransition"}if(typeof i=="object")switch(i.$$typeof){case ga:return"Portal";case ss:return i.displayName||"Context";case vb:return(i._context.displayName||"Context")+".Consumer";case $p:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case Jp:return s=i.displayName||null,s!==null?s:g(i.type)||"Memo";case Us:s=i._payload,i=i._init;try{return g(i(s))}catch{}}return null}function y(i){return{current:i}}function b(i){0>_a||(i.current=am[_a],am[_a]=null,_a--)}function _(i,s){_a++,am[_a]=i.current,i.current=s}function w(i){return i>>>=0,i===0?32:31-(GE(i)/WE|0)|0}function x(i){var s=i&42;if(s!==0)return s;switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return i&-i;case 262144:case 524288:case 1048576:case 2097152:return i&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return i&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return i}}function S(i,s,l){var c=i.pendingLanes;if(c===0)return 0;var p=0,v=i.suspendedLanes,A=i.pingedLanes;i=i.warmLanes;var F=c&134217727;return F!==0?(c=F&~v,c!==0?p=x(c):(A&=F,A!==0?p=x(A):l||(l=F&~i,l!==0&&(p=x(l))))):(F=c&~v,F!==0?p=x(F):A!==0?p=x(A):l||(l=c&~i,l!==0&&(p=x(l)))),p===0?0:s!==0&&s!==p&&(s&v)===0&&(v=p&-p,l=s&-s,v>=l||v===32&&(l&4194048)!==0)?s:p}function M(i,s){return(i.pendingLanes&~(i.suspendedLanes&~i.pingedLanes)&s)===0}function I(i,s){(s&8)!==0&&(s|=s&32);var l=i.entangledLanes;if(l!==0)for(i=i.entanglements,l&=s;0<l;){var c=31-ki(l),p=1<<c;s|=i[c],l&=~p}return s}function T(i,s){switch(i){case 1:case 2:case 4:case 8:case 64:return s+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function L(){var i=jc;return jc<<=1,(jc&62914560)===0&&(jc=4194304),i}function N(i){for(var s=[],l=0;31>l;l++)s.push(i);return s}function E(i,s){i.pendingLanes|=s,s!==268435456&&(i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0)}function P(i,s,l,c,p,v){var A=i.pendingLanes;i.pendingLanes=l,i.suspendedLanes=0,i.pingedLanes=0,i.warmLanes=0,i.expiredLanes&=l,i.entangledLanes&=l,i.errorRecoveryDisabledLanes&=l,i.shellSuspendCounter=0;var F=i.entanglements,ee=i.expirationTimes,de=i.hiddenUpdates;for(l=A&~l;0<l;){var ye=31-ki(l),Le=1<<ye;F[ye]=0,ee[ye]=-1;var He=de[ye];if(He!==null)for(de[ye]=null,ye=0;ye<He.length;ye++){var Pt=He[ye];Pt!==null&&(Pt.lane&=-536870913)}l&=~Le}c!==0&&H(i,c,0),v!==0&&p===0&&i.tag!==0&&(i.suspendedLanes|=v&~(A&~s))}function H(i,s,l){i.pendingLanes|=s,i.suspendedLanes&=~s;var c=31-ki(s);i.entangledLanes|=s,i.entanglements[c]=i.entanglements[c]|1073741824|l&261930}function D(i,s){var l=i.entangledLanes|=s;for(i=i.entanglements;l;){var c=31-ki(l),p=1<<c;p&s|i[c]&s&&(i[c]|=s),l&=~p}}function O(i,s){var l=s&-s;return l=(l&42)!==0?1:W(l),(l&(i.suspendedLanes|s))!==0?0:l}function W(i){switch(i){case 2:i=1;break;case 8:i=4;break;case 32:i=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:i=128;break;case 268435456:i=134217728;break;default:i=0}return i}function J(i){return i&=-i,2<i?8<i?(i&134217727)!==0?32:268435456:8:2}function B(i){if(typeof jE=="function"&&ZE(i),Di&&typeof Di.setStrictMode=="function")try{Di.setStrictMode($l,i)}catch{}}function Y(i,s){if(i.name!=null&&i.name!=="auto")return i.name;if(s.autoName!==null)return s.autoName;i=br.identifierPrefix;var l=JE++;return i="_"+i+"t_"+l.toString(32)+"_",s.autoName=i}function se(i){var s;if(i==null||typeof i=="string")return i;var l=null,c=Fa;if(c!==null)for(var p=0;p<c.length;p++){var v=i[c[p]];if(v!=null){if(v==="none")return"none";l=l==null?v:l+(" "+v)}}return(s=l)!=null?s:i.default}function q(i,s){return i=se(i),s=se(s),s==null?i==="auto"?null:i:s==="auto"?null:s}function ge(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}function te(i){if(cm===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);cm=s&&s[1]||"",Yb=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+cm+i+Yb}function ce(i,s){if(!i||fm)return"";fm=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(s){var Le=function(){throw Error()};if(Object.defineProperty(Le.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Le,[])}catch(zt){var He=zt}Reflect.construct(i,[],Le)}else{try{Le.call()}catch(zt){He=zt}Le=!1;try{var Pt=Object.getOwnPropertyDescriptor(i.prototype,"props");Object.defineProperty(i.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Le=!0,new i}finally{Le&&(Pt!==void 0?Object.defineProperty(i.prototype,"props",Pt):delete i.prototype.props)}}}else{try{throw Error()}catch(zt){He=zt}(Le=i())&&typeof Le.catch=="function"&&Le.catch(function(){})}}catch(zt){if(zt&&He&&typeof zt.stack=="string")return[zt.stack,He.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var p=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");p&&p.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=c.DetermineComponentFrameRoot(),A=v[0],F=v[1];if(A&&F){var ee=A.split(`
`),de=F.split(`
`);for(p=c=0;c<ee.length&&!ee[c].includes("DetermineComponentFrameRoot");)c++;for(;p<de.length&&!de[p].includes("DetermineComponentFrameRoot");)p++;if(c===ee.length||p===de.length)for(c=ee.length-1,p=de.length-1;1<=c&&0<=p&&ee[c]!==de[p];)p--;for(;1<=c&&0<=p;c--,p--)if(ee[c]!==de[p]){if(c!==1||p!==1)do if(c--,p--,0>p||ee[c]!==de[p]){var ye=`
`+ee[c].replace(" at new "," at ");return i.displayName&&ye.includes("<anonymous>")&&(ye=ye.replace("<anonymous>",i.displayName)),ye}while(1<=c&&0<=p);break}}}finally{fm=!1,Error.prepareStackTrace=l}return(l=i?i.displayName||i.name:"")?te(l):""}function pe(i,s){switch(i.tag){case 26:case 27:case 5:return te(i.type);case 16:return te("Lazy");case 13:return i.child!==s&&s!==null?te("Suspense Fallback"):te("Suspense");case 19:return te("SuspenseList");case 0:case 15:return ce(i.type,!1);case 11:return ce(i.type.render,!1);case 1:return ce(i.type,!0);case 31:return te("Activity");case 30:return te("ViewTransition");default:return""}}function Ve(i){try{var s="",l=null;do s+=pe(i,l),l=i,i=i.return;while(i);return s}catch(c){return`
Error generating stack: `+c.message+`
`+c.stack}}function Ye(i,s){if(typeof i=="object"&&i!==null){var l=$b.get(i);return l!==void 0?l:(s={value:i,source:s,stack:Ve(s)},$b.set(i,s),s)}return{value:i,source:s,stack:Ve(s)}}function ie(i,s){xa[Ma++]=jl,xa[Ma++]=Jc,Jc=i,jl=s}function ke(i,s,l){Ki[er++]=Fr,Ki[er++]=Ur,Ki[er++]=zs,zs=i;var c=Fr;i=Ur;var p=32-ki(c)-1;c&=~(1<<p),l+=1;var v=32-ki(s)+p;if(30<v){var A=p-p%5;v=(c&(1<<A)-1).toString(32),c>>=A,p-=A,Fr=1<<32-ki(s)+p|l<<p|c,Ur=v+i}else Fr=1<<v|l<<p|c,Ur=i}function Be(i){i.return!==null&&(ie(i,1),ke(i,1,0))}function Ke(i){for(;i===Jc;)Jc=xa[--Ma],xa[Ma]=null,jl=xa[--Ma],xa[Ma]=null;for(;i===zs;)zs=Ki[--er],Ki[er]=null,Ur=Ki[--er],Ki[er]=null,Fr=Ki[--er],Ki[er]=null}function De(i,s){Ki[er++]=Fr,Ki[er++]=Ur,Ki[er++]=zs,Fr=s.id,Ur=s.overflow,zs=i}function Qe(i,s){_(Os,s),_(Zl,i),_($n,null),i=sw(s),b($n),_($n,i)}function Ot(){b($n),b(Zl),b(Os)}function nt(i){var s=i.memoizedState;s!==null&&(s=s.memoizedState,kr?as._currentValue=s:as._currentValue2=s,_(Qc,i)),s=$n.current;var l=ow(s,i.type);s!==l&&(_(Zl,i),_($n,l))}function yt(i){Zl.current===i&&(b($n),b(Zl)),Qc.current===i&&(b(Qc),kr?as._currentValue=ya:as._currentValue2=ya)}function dt(i){var s=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw lt(Ye(s,i)),dm}function fe(i,s){if(!Yn)throw Error(o(175));_E(i.stateNode,i.type,i.memoizedProps,s,i)||dt(i,!0)}function Me(i){for(On=i.return;On;)switch(On.tag){case 5:case 31:case 13:tr=!1;return;case 27:case 3:tr=!0;return;default:On=On.return}}function be(i){if(!Yn||i!==On)return!1;if(!Rt)return Me(i),Rt=!0,!1;var s=i.tag;if(hn?s!==3&&s!==27&&(s!==5||Db(i.type)&&!Wc(i.type,i.memoizedProps))&&ln&&dt(i):s!==3&&(s!==5||Db(i.type)&&!Wc(i.type,i.memoizedProps))&&ln&&dt(i),Me(i),s===13){if(!Yn)throw Error(o(316));if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(o(317));ln=EE(i)}else if(s===31){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(o(317));ln=wE(i)}else ln=hn&&s===27?cE(i.type,ln):On?kb(i.stateNode):null;return!0}function ze(){Yn&&(ln=On=null,Rt=!1)}function Ie(){var i=Bs;return i!==null&&(wi===null?wi=i:wi.push.apply(wi,i),Bs=null),i}function lt(i){Bs===null?Bs=[i]:Bs.push(i)}function Ge(i,s,l){kr?(_(Kc,s._currentValue),s._currentValue=l):(_(Kc,s._currentValue2),s._currentValue2=l)}function ht(i){var s=Kc.current;kr?i._currentValue=s:i._currentValue2=s,b(Kc)}function xt(i,s,l){for(;i!==null;){var c=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,c!==null&&(c.childLanes|=s)):c!==null&&(c.childLanes&s)!==s&&(c.childLanes|=s),i===l)break;i=i.return}}function Dt(i,s,l,c){var p=i.child;for(p!==null&&(p.return=i);p!==null;){var v=p.dependencies;if(v!==null){var A=p.child;v=v.firstContext;e:for(;v!==null;){var F=v;v=p;for(var ee=0;ee<s.length;ee++)if(F.context===s[ee]){v.lanes|=l,F=v.alternate,F!==null&&(F.lanes|=l),xt(v.return,l,i),c||(A=null);break e}v=F.next}}else if(p.tag===18){if(A=p.return,A===null)throw Error(o(341));A.lanes|=l,v=A.alternate,v!==null&&(v.lanes|=l),xt(A,l,i),A=null}else p.tag===13&&p.memoizedState!==null&&p.memoizedState.dehydrated===null?(p.lanes|=l,A=p.alternate,A!==null&&(A.lanes|=l),xt(p.return,l,i),A=p.child,A=A!==null?A.sibling:null):A=p.child;if(A!==null)A.return=p;else for(A=p;A!==null;){if(A===i){A=null;break}if(p=A.sibling,p!==null){p.return=A.return,A=p;break}A=A.return}p=A}}function G(i,s,l,c){i=null;for(var p=s,v=!1;p!==null;){if(!v){if((p.flags&524288)!==0)v=!0;else if((p.flags&262144)!==0)break}if(p.tag===10){var A=p.alternate;if(A===null)throw Error(o(387));if(A=A.memoizedProps,A!==null){var F=p.type;Fi(p.pendingProps.value,A.value)||(i!==null?i.push(F):i=[F])}}else if(p===Qc.current){if(A=p.alternate,A===null)throw Error(o(387));A.memoizedState.memoizedState!==p.memoizedState.memoizedState&&(i!==null?i.push(as):i=[as])}p=p.return}return i!==null&&Dt(s,i,l,c),s.flags|=262144,i!==null}function rn(i){for(i=i.firstContext;i!==null;){var s=i.context;if(!Fi(kr?s._currentValue:s._currentValue2,i.memoizedValue))return!0;i=i.next}return!1}function pt(i){wo=i,ls=null,i=i.dependencies,i!==null&&(i.firstContext=null)}function gt(i){return sn(wo,i)}function Ae(i,s){return wo===null&&pt(i),sn(i,s)}function sn(i,s){var l=kr?s._currentValue:s._currentValue2;if(s={context:s,memoizedValue:l,next:null},ls===null){if(i===null)throw Error(o(308));ls=s,i.dependencies={lanes:0,firstContext:s},i.flags|=524288}else ls=ls.next=s;return l}function et(){return{controller:new KE,data:new Map,refCount:0}}function it(i){i.refCount--,i.refCount===0&&eT(tT,function(){i.controller.abort()})}function k(i,s){if((i.pendingLanes&4194048)!==0){var l=i.transitionTypes;for(l===null&&(l=i.transitionTypes=[]),i=0;i<s.length;i++){var c=s[i];l.indexOf(c)===-1&&l.push(c)}}}function R(i){var s=i.transitionTypes;return i.transitionTypes=null,s}function j(){}function me(i){i!==Ea&&i.next===null&&(Ea===null?wa=Ea=i:Ea=Ea.next=i),ef=!0,hm||(hm=!0,z())}function ue(i,s){if(!pm&&ef){pm=!0;do for(var l=!1,c=wa;c!==null;){if(!s)if(i!==0){var p=c.pendingLanes;if(p===0)var v=0;else{var A=c.suspendedLanes,F=c.pingedLanes;v=(1<<31-ki(42|i)+1)-1,v&=p&~(A&~F),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,Re(c,v))}else v=Ft,v=S(c,c===Kt?v:0,c.cancelPendingCommit!==null||c.timeoutHandle!==Mo),(v&3)===0||M(c,v)||(l=!0,Re(c,v));c=c.next}while(l);pm=!1}}function Te(){Pe()}function Pe(){ef=hm=!1;var i=0;Eo!==0&&mw()&&(i=Eo);for(var s=Si(),l=null,c=wa;c!==null;){var p=c.next,v=oe(c,s);v===0?(c.next=null,l===null?wa=p:l.next=p,p===null&&(Ea=l)):(l=c,(i!==0||(v&3)!==0)&&(ef=!0)),c=p}mn!==0&&mn!==5||ue(i,!1),Eo!==0&&(Eo=0)}function oe(i,s){for(var l=i.suspendedLanes,c=i.pingedLanes,p=i.expirationTimes,v=i.pendingLanes&-62914561;0<v;){var A=31-ki(v),F=1<<A,ee=p[A];ee===-1?((F&l)===0||(F&c)!==0)&&(p[A]=T(F,s)):ee<=s&&(i.expiredLanes|=F),v&=~F}if(s=Kt,l=Ft,l=S(i,i===s?l:0,i.cancelPendingCommit!==null||i.timeoutHandle!==Mo),c=i.callbackNode,l===0||i===s&&($t===2||$t===9)||i.cancelPendingCommit!==null)return c!==null&&c!==null&&lm(c),i.callbackNode=null,i.callbackPriority=0;if((l&3)===0||M(i,l)){if(s=l&-l,s===i.callbackPriority)return s;switch(c!==null&&lm(c),J(l)){case 2:case 8:l=YE;break;case 32:l=um;break;case 268435456:l=$E;break;default:l=um}return c=ae.bind(null,i),l=Zc(l,c),i.callbackPriority=s,i.callbackNode=l,s}return c!==null&&c!==null&&lm(c),i.callbackPriority=2,i.callbackNode=null,2}function ae(i,s){if(mn!==0&&mn!==5)return i.callbackNode=null,i.callbackPriority=0,null;var l=i.callbackNode;if(Wl()&&i.callbackNode!==l)return null;var c=Ft;return c=S(i,i===Kt?c:0,i.cancelPendingCommit!==null||i.timeoutHandle!==Mo),c===0?null:(jy(i,c,s),oe(i,Si()),i.callbackNode!=null&&i.callbackNode===l?ae.bind(null,i):null)}function Re(i,s){if(Wl())return null;jy(i,s,!0)}function z(){Mw?ww(function(){(Lt&6)!==0?Zc(Xb,Te):Pe()}):Zc(Xb,Te)}function le(){if(Eo===0){var i=To;i===0&&(i=Yc,Yc<<=1,(Yc&261888)===0&&(Yc=256)),Eo=i}return Eo}function re(i,s){if(Ql===null){var l=Ql=[];mm=0,To=le(),Ta={status:"pending",value:void 0,then:function(c){l.push(c)}}}return mm++,s.then(Ce,Ce),s}function Ce(){if(--mm===0&&(Jl=null,Ql!==null)){Ta!==null&&(Ta.status="fulfilled");var i=Ql;Ql=null,To=0,Ta=null;for(var s=0;s<i.length;s++)(0,i[s])()}}function Se(i,s){var l=[],c={status:"pending",value:null,reason:null,then:function(p){l.push(p)}};return i.then(function(){c.status="fulfilled",c.value=s;for(var p=0;p<l.length;p++)(0,l[p])(s)},function(p){for(c.status="rejected",c.reason=p,p=0;p<l.length;p++)(0,l[p])(void 0)}),c}function we(){var i=Ao.current;return i!==null?i:Kt.pooledCache}function Ze(i,s){s===null?_(Ao,Ao.current):_(Ao,s.pool)}function _t(){var i=we();return i===null?null:{parent:kr?pn._currentValue:pn._currentValue2,pool:i}}function ve(i,s){if(Fi(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var l=Object.keys(i),c=Object.keys(s);if(l.length!==c.length)return!1;for(c=0;c<l.length;c++){var p=l[c];if(!QE.call(s,p)||!Fi(i[p],s[p]))return!1}return!0}function tt(i){return i=i.status,i==="fulfilled"||i==="rejected"}function bt(i,s,l){switch(l=i[l],l===void 0?i.push(s):l!==s&&(s.then(j,j),s=l),s.status){case"fulfilled":return s.value;case"rejected":throw i=s.reason,Mn(i),i===void 0&&!("reason"in s)?Error(o(600)):i;default:if(typeof s.status=="string")s.then(j,j);else{if(i=Kt,i!==null&&100<i.shellSuspendCounter)throw Error(o(482));i=s,i.status="pending",i.then(function(c){if(s.status==="pending"){var p=s;p.status="fulfilled",p.value=c}},function(c){if(s.status==="pending"){var p=s;p.status="rejected",p.reason=c}})}switch(s.status){case"fulfilled":return s.value;case"rejected":throw i=s.reason,Mn(i),i}throw Ro=s,Aa}}function Ne(i){try{var s=i._init;return s(i._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Ro=l,Aa):l}}function Bt(){if(Ro===null)throw Error(o(459));var i=Ro;return Ro=null,i}function Mn(i){if(i===Aa||i===tf)throw Error(o(483))}function Pi(i){var s=Kl;return Kl+=1,Ra===null&&(Ra=[]),bt(Ra,i,s)}function dr(i,s){s=s.props.ref,i.ref=s!==void 0?s:null}function Ps(i,s){throw s.$$typeof===QM?Error(o(525)):(i=Object.prototype.toString.call(s),Error(o(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i)))}function _c(i){function s(Q,X){if(i){var ne=Q.deletions;ne===null?(Q.deletions=[X],Q.flags|=16):ne.push(X)}}function l(Q,X){if(!i)return null;for(;X!==null;)s(Q,X),X=X.sibling;return null}function c(Q){for(var X=new Map;Q!==null;)Q.key===null?X.set(Q.index,Q):X.set(Q.key,Q),Q=Q.sibling;return X}function p(Q,X){return Q=rs(Q,X),Q.index=0,Q.sibling=null,Q}function v(Q,X,ne){return Q.index=ne,i?(ne=Q.alternate,ne!==null?(ne=ne.index,ne<X?(Q.flags|=2,X):ne):(Q.flags|=134217730,X)):(Q.flags|=1048576,X)}function A(Q){return i&&Q.alternate===null&&(Q.flags|=134217730),Q}function F(Q,X,ne,_e){return X===null||X.tag!==6?(X=Gp(ne,Q.mode,_e),X.return=Q,X):(X=p(X,ne),X.return=Q,X)}function ee(Q,X,ne,_e){var ot=ne.type;return ot===va?(Q=ye(Q,X,ne.props.children,_e,ne.key),dr(Q,ne),Q):X!==null&&(X.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===Us&&Ne(ot)===X.type)?(X=p(X,ne.props),dr(X,ne),X.return=Q,X):(X=Hc(ne.type,ne.key,ne.props,null,Q.mode,_e),dr(X,ne),X.return=Q,X)}function de(Q,X,ne,_e){return X===null||X.tag!==4||X.stateNode.containerInfo!==ne.containerInfo||X.stateNode.implementation!==ne.implementation?(X=Wp(ne,Q.mode,_e),X.return=Q,X):(X=p(X,ne.children||[]),X.return=Q,X)}function ye(Q,X,ne,_e,ot){return X===null||X.tag!==7?(X=xo(ne,Q.mode,_e,ot),X.return=Q,X):(X=p(X,ne),X.return=Q,X)}function Le(Q,X,ne){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Gp(""+X,Q.mode,ne),X.return=Q,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case Vc:return ne=Hc(X.type,X.key,X.props,null,Q.mode,ne),dr(ne,X),ne.return=Q,ne;case ga:return X=Wp(X,Q.mode,ne),X.return=Q,X;case Us:return X=Ne(X),Le(Q,X,ne)}if(Gc(X)||m(X))return X=xo(X,Q.mode,ne,null),X.return=Q,X;if(typeof X.then=="function")return Le(Q,Pi(X),ne);if(X.$$typeof===ss)return Le(Q,Ae(Q,X),ne);Ps(Q,X)}return null}function He(Q,X,ne,_e){var ot=X!==null?X.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint")return ot!==null?null:F(Q,X,""+ne,_e);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case Vc:return ne.key===ot?ee(Q,X,ne,_e):null;case ga:return ne.key===ot?de(Q,X,ne,_e):null;case Us:return ne=Ne(ne),He(Q,X,ne,_e)}if(Gc(ne)||m(ne))return ot!==null?null:ye(Q,X,ne,_e,null);if(typeof ne.then=="function")return He(Q,X,Pi(ne),_e);if(ne.$$typeof===ss)return He(Q,X,Ae(Q,ne),_e);Ps(Q,ne)}return null}function Pt(Q,X,ne,_e,ot){if(typeof _e=="string"&&_e!==""||typeof _e=="number"||typeof _e=="bigint")return Q=Q.get(ne)||null,F(X,Q,""+_e,ot);if(typeof _e=="object"&&_e!==null){switch(_e.$$typeof){case Vc:return Q=Q.get(_e.key===null?ne:_e.key)||null,ee(X,Q,_e,ot);case ga:return Q=Q.get(_e.key===null?ne:_e.key)||null,de(X,Q,_e,ot);case Us:return _e=Ne(_e),Pt(Q,X,ne,_e,ot)}if(Gc(_e)||m(_e))return Q=Q.get(ne)||null,ye(X,Q,_e,ot,null);if(typeof _e.then=="function")return Pt(Q,X,ne,Pi(_e),ot);if(_e.$$typeof===ss)return Pt(Q,X,ne,Ae(X,_e),ot);Ps(X,_e)}return null}function zt(Q,X,ne,_e){for(var ot=null,gn=null,ct=X,Vt=X=0,In=null;ct!==null&&Vt<ne.length;Vt++){ct.index>Vt?(In=ct,ct=null):In=ct.sibling;var Ut=He(Q,ct,ne[Vt],_e);if(Ut===null){ct===null&&(ct=In);break}i&&ct&&Ut.alternate===null&&s(Q,ct),X=v(Ut,X,Vt),gn===null?ot=Ut:gn.sibling=Ut,gn=Ut,ct=In}if(Vt===ne.length)return l(Q,ct),Rt&&ie(Q,Vt),ot;if(ct===null){for(;Vt<ne.length;Vt++)ct=Le(Q,ne[Vt],_e),ct!==null&&(X=v(ct,X,Vt),gn===null?ot=ct:gn.sibling=ct,gn=ct);return Rt&&ie(Q,Vt),ot}for(ct=c(ct);Vt<ne.length;Vt++)In=Pt(ct,Q,Vt,ne[Vt],_e),In!==null&&(i&&(Ut=In.alternate,Ut!==null&&ct.delete(Ut.key===null?Vt:Ut.key)),X=v(In,X,Vt),gn===null?ot=In:gn.sibling=In,gn=In);return i&&ct.forEach(function(Ys){return s(Q,Ys)}),Rt&&ie(Q,Vt),ot}function qs(Q,X,ne,_e){if(ne==null)throw Error(o(151));for(var ot=null,gn=null,ct=X,Vt=X=0,In=null,Ut=ne.next();ct!==null&&!Ut.done;Vt++,Ut=ne.next()){ct.index>Vt?(In=ct,ct=null):In=ct.sibling;var Ys=He(Q,ct,Ut.value,_e);if(Ys===null){ct===null&&(ct=In);break}i&&ct&&Ys.alternate===null&&s(Q,ct),X=v(Ys,X,Vt),gn===null?ot=Ys:gn.sibling=Ys,gn=Ys,ct=In}if(Ut.done)return l(Q,ct),Rt&&ie(Q,Vt),ot;if(ct===null){for(;!Ut.done;Vt++,Ut=ne.next())Ut=Le(Q,Ut.value,_e),Ut!==null&&(X=v(Ut,X,Vt),gn===null?ot=Ut:gn.sibling=Ut,gn=Ut);return Rt&&ie(Q,Vt),ot}for(ct=c(ct);!Ut.done;Vt++,Ut=ne.next())Ut=Pt(ct,Q,Vt,Ut.value,_e),Ut!==null&&(i&&(In=Ut.alternate,In!==null&&ct.delete(In.key===null?Vt:In.key)),X=v(Ut,X,Vt),gn===null?ot=Ut:gn.sibling=Ut,gn=Ut);return i&&ct.forEach(function(oT){return s(Q,oT)}),Rt&&ie(Q,Vt),ot}function ko(Q,X,ne,_e){if(typeof ne=="object"&&ne!==null&&ne.type===va&&ne.key===null&&ne.props.ref===void 0&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case Vc:e:{for(var ot=ne.key;X!==null;){if(X.key===ot){if(ot=ne.type,ot===va){if(X.tag===7){l(Q,X.sibling),_e=p(X,ne.props.children),dr(_e,ne),_e.return=Q,Q=_e;break e}}else if(X.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===Us&&Ne(ot)===X.type){l(Q,X.sibling),_e=p(X,ne.props),dr(_e,ne),_e.return=Q,Q=_e;break e}l(Q,X);break}else s(Q,X);X=X.sibling}ne.type===va?(_e=xo(ne.props.children,Q.mode,_e,ne.key),dr(_e,ne),_e.return=Q,Q=_e):(_e=Hc(ne.type,ne.key,ne.props,null,Q.mode,_e),dr(_e,ne),_e.return=Q,Q=_e)}return A(Q);case ga:e:{for(ot=ne.key;X!==null;){if(X.key===ot)if(X.tag===4&&X.stateNode.containerInfo===ne.containerInfo&&X.stateNode.implementation===ne.implementation){l(Q,X.sibling),_e=p(X,ne.children||[]),_e.return=Q,Q=_e;break e}else{l(Q,X);break}else s(Q,X);X=X.sibling}_e=Wp(ne,Q.mode,_e),_e.return=Q,Q=_e}return A(Q);case Us:return ne=Ne(ne),ko(Q,X,ne,_e)}if(Gc(ne))return zt(Q,X,ne,_e);if(m(ne)){if(ot=m(ne),typeof ot!="function")throw Error(o(150));return ne=ot.call(ne),qs(Q,X,ne,_e)}if(typeof ne.then=="function")return ko(Q,X,Pi(ne),_e);if(ne.$$typeof===ss)return ko(Q,X,Ae(Q,ne),_e);Ps(Q,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint"?(ne=""+ne,X!==null&&X.tag===6?(l(Q,X.sibling),_e=p(X,ne),_e.return=Q,Q=_e):(l(Q,X),_e=Gp(ne,Q.mode,_e),_e.return=Q,Q=_e),A(Q)):l(Q,X)}return function(Q,X,ne,_e){try{Kl=0;var ot=ko(Q,X,ne,_e);return Ra=null,ot}catch(ct){if(ct===Aa||ct===tf)throw ct;var gn=t(29,ct,null,Q.mode);return gn.lanes=_e,gn.return=Q,gn}}}function go(){for(var i=Ca,s=vm=Ca=0;s<i;){var l=nr[s];nr[s++]=null;var c=nr[s];nr[s++]=null;var p=nr[s];nr[s++]=null;var v=nr[s];if(nr[s++]=null,c!==null&&p!==null){var A=c.pending;A===null?p.next=p:(p.next=A.next,A.next=p),c.pending=p}v!==0&&Ll(l,p,v)}}function vo(i,s,l,c){nr[Ca++]=i,nr[Ca++]=s,nr[Ca++]=l,nr[Ca++]=c,vm|=c,i.lanes|=c,i=i.alternate,i!==null&&(i.lanes|=c)}function hr(i,s,l,c){return vo(i,s,l,c),yo(i)}function pr(i,s){return vo(i,null,null,s),yo(i)}function Ll(i,s,l){i.lanes|=l;var c=i.alternate;c!==null&&(c.lanes|=l);for(var p=!1,v=i.return;v!==null;)v.childLanes|=l,c=v.alternate,c!==null&&(c.childLanes|=l),v.tag===22&&(i=v.stateNode,i===null||i._visibility&1||(p=!0)),i=v,v=v.return;return i.tag===3?(v=i.stateNode,p&&s!==null&&(p=31-ki(l),i=v.hiddenUpdates,c=i[p],c===null?i[p]=[s]:c.push(s),s.lane=l|536870912),v):null}function yo(i){if(50<su)throw su=0,vf=null,Error(o(185));for(var s=i.return;s!==null;)i=s,s=i.return;return i.tag===3?i.stateNode:null}function Is(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function oa(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,callbacks:null})}function mr(i){return{lane:i,tag:0,payload:null,callback:null,next:null}}function bi(i,s,l){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(Lt&2)!==0){var p=c.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),c.pending=s,s=yo(i),Ll(i,null,l),s}return vo(i,c,s,l),yo(i)}function bo(i,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194048)!==0)){var c=s.lanes;c&=i.pendingLanes,l|=c,s.lanes=l,D(i,l)}}function aa(i,s){var l=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,l===c)){var p=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var A={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?p=v=A:v=v.next=A,l=l.next}while(l!==null);v===null?p=v=s:v=v.next=s}else p=v=s;l={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:c.shared,callbacks:c.callbacks},i.updateQueue=l;return}i=l.lastBaseUpdate,i===null?l.firstBaseUpdate=s:i.next=s,l.lastBaseUpdate=s}function Ns(){if(ym){var i=Ta;if(i!==null)throw i}}function _o(i,s,l,c){ym=!1;var p=i.updateQueue;Hs=!1;var v=p.firstBaseUpdate,A=p.lastBaseUpdate,F=p.shared.pending;if(F!==null){p.shared.pending=null;var ee=F,de=ee.next;ee.next=null,A===null?v=de:A.next=de,A=ee;var ye=i.alternate;ye!==null&&(ye=ye.updateQueue,F=ye.lastBaseUpdate,F!==A&&(F===null?ye.firstBaseUpdate=de:F.next=de,ye.lastBaseUpdate=ee))}if(v!==null){var Le=p.baseState;A=0,ye=de=ee=null,F=v;do{var He=F.lane&-536870913,Pt=He!==F.lane;if(Pt?(Ft&He)===He:(c&He)===He){He!==0&&He===To&&(ym=!0),ye!==null&&(ye=ye.next={lane:0,tag:F.tag,payload:F.payload,callback:null,next:null});e:{var zt=i,qs=F;He=s;var ko=l;switch(qs.tag){case 1:if(zt=qs.payload,typeof zt=="function"){Le=zt.call(ko,Le,He);break e}Le=zt;break e;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=qs.payload,He=typeof zt=="function"?zt.call(ko,Le,He):zt,He==null)break e;Le=qp({},Le,He);break e;case 2:Hs=!0}}He=F.callback,He!==null&&(i.flags|=64,Pt&&(i.flags|=8192),Pt=p.callbacks,Pt===null?p.callbacks=[He]:Pt.push(He))}else Pt={lane:He,tag:F.tag,payload:F.payload,callback:F.callback,next:null},ye===null?(de=ye=Pt,ee=Le):ye=ye.next=Pt,A|=He;if(F=F.next,F===null){if(F=p.shared.pending,F===null)break;Pt=F,F=Pt.next,Pt.next=null,p.lastBaseUpdate=Pt,p.shared.pending=null}}while(!0);ye===null&&(ee=Le),p.baseState=ee,p.firstBaseUpdate=de,p.lastBaseUpdate=ye,v===null&&(p.shared.lanes=0),Ws|=A,i.lanes=A,i.memoizedState=Le}}function Sc(i,s){if(typeof i!="function")throw Error(o(191,i));i.call(s)}function xc(i,s){var l=i.callbacks;if(l!==null)for(i.callbacks=null,i=0;i<l.length;i++)Sc(l[i],s)}function kl(i,s){i=cs,_(rf,i),_(Vs,s),cs=i|s.baseLanes}function C(){_(rf,cs),_(Vs,Vs.current)}function V(){cs=rf.current,b(Vs),b(rf)}function K(i){var s=i.alternate;_(Zn,Zn.current&1),_(jn,i),fi===null&&(s===null||Vs.current!==null||s.memoizedState!==null)&&(fi=i)}function $(i){_(Zn,Zn.current),_(jn,i),fi===null&&(fi=i)}function Z(i){i.tag===22?(_(Zn,Zn.current),_(jn,i),fi===null&&(fi=i)):xe()}function xe(){_(Zn,Zn.current),_(jn,jn.current)}function Fe(i){b(jn),fi===i&&(fi=null),b(Zn)}function Ee(i,s){_(jn,jn.current),_(Zn,s)}function Ue(i){b(Zn),b(jn),fi===i&&(fi=null)}function $e(i){for(var s=i;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||im(l)||rm(l)))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!=="independent"){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}function We(){throw Error(o(321))}function Mt(i,s){if(s===null)return!1;for(var l=0;l<s.length&&l<i.length;l++)if(!Fi(i[l],s[l]))return!1;return!0}function Xe(i,s,l,c,p,v){return us=v,St=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,st.H=i===null||i.memoizedState===null?Jb:Qb,Po=!1,v=l(c,p),Po=!1,Pa&&(v=fn(s,l,c,p)),At(i),v}function At(i){st.H=af;var s=Qt!==null&&Qt.next!==null;if(us=0,Rn=Qt=St=null,sf=!1,eu=0,Ia=null,s)throw Error(o(300));i===null||Cn||(i=i.dependencies,i!==null&&rn(i)&&(Cn=!0))}function fn(i,s,l,c){St=i;var p=0;do{if(Pa&&(Ia=null),eu=0,Pa=!1,25<=p)throw Error(o(301));if(p+=1,Rn=Qt=null,i.updateQueue!=null){var v=i.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}st.H=iT,v=s(l,c)}while(Pa);return v}function Jt(){var i=st.H,s=i.useState()[0];return s=typeof s.then=="function"?bn(s):s,i=i.useState()[0],(Qt!==null?Qt.memoizedState:null)!==i&&(St.flags|=1024),s}function Gt(){var i=of!==0;return of=0,i}function An(i,s,l){s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~l}function qe(i){if(sf){for(i=i.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}sf=!1}us=0,Rn=Qt=St=null,Pa=!1,eu=of=0,Ia=null}function Wt(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?St.memoizedState=Rn=i:Rn=Rn.next=i,Rn}function rt(){if(Qt===null){var i=St.alternate;i=i!==null?i.memoizedState:null}else i=Qt.next;var s=Rn===null?St.memoizedState:Rn.next;if(s!==null)Rn=s,Qt=i;else{if(i===null)throw St.alternate===null?Error(o(467)):Error(o(310));Qt=i,i={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},Rn===null?St.memoizedState=Rn=i:Rn=Rn.next=i}return Rn}function $i(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function bn(i){var s=eu;return eu+=1,Ia===null&&(Ia=[]),i=bt(Ia,i,s),s=St,(Rn===null?s.memoizedState:Rn.next)===null&&(s=s.alternate,st.H=s===null||s.memoizedState===null?Jb:Qb),i}function ns(i){if(i!==null&&typeof i=="object"){if(typeof i.then=="function")return bn(i);if(i.$$typeof===tw)return;if(i.$$typeof===ss)return gt(i)}throw Error(o(438,String(i)))}function ji(i){var s=null,l=St.updateQueue;if(l!==null&&(s=l.memoCache),s==null){var c=St.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(s={data:c.data.map(function(p){return p.slice()}),index:0})))}if(s==null&&(s={data:[],index:0}),l===null&&(l=$i(),St.updateQueue=l),l.memoCache=s,l=s.data[s.index],l===void 0)for(l=s.data[s.index]=Array(i),c=0;c<i;c++)l[c]=ew;return s.index++,l}function Wn(i,s){return typeof s=="function"?s(i):s}function Ct(i){var s=rt();return wn(s,Qt,i)}function wn(i,s,l){var c=i.queue;if(c===null)throw Error(o(311));c.lastRenderedReducer=l;var p=i.baseQueue,v=c.pending;if(v!==null){if(p!==null){var A=p.next;p.next=v.next,v.next=A}s.baseQueue=p=v,c.pending=null}if(v=i.baseState,p===null)i.memoizedState=v;else{s=p.next;var F=A=null,ee=null,de=s,ye=!1;do{var Le=de.lane&-536870913;if(Le!==de.lane?(Ft&Le)===Le:(us&Le)===Le){var He=de.revertLane;if(He===0)ee!==null&&(ee=ee.next={lane:0,revertLane:0,gesture:null,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),Le===To&&(ye=!0);else if((us&He)===He){de=de.next,He===To&&(ye=!0);continue}else Le={lane:0,revertLane:de.revertLane,gesture:null,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null},ee===null?(F=ee=Le,A=v):ee=ee.next=Le,St.lanes|=He,Ws|=He;Le=de.action,Po&&l(v,Le),v=de.hasEagerState?de.eagerState:l(v,Le)}else He={lane:Le,revertLane:de.revertLane,gesture:de.gesture,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null},ee===null?(F=ee=He,A=v):ee=ee.next=He,St.lanes|=Le,Ws|=Le;de=de.next}while(de!==null&&de!==s);if(ee===null?A=v:ee.next=F,!Fi(v,i.memoizedState)&&(Cn=!0,ye&&(l=Ta,l!==null)))throw l;i.memoizedState=v,i.baseState=A,i.baseQueue=ee,c.lastRenderedState=v}return p===null&&(c.lanes=0),[i.memoizedState,c.dispatch]}function ci(i){var s=rt(),l=s.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=i;var c=l.dispatch,p=l.pending,v=s.memoizedState;if(p!==null){l.pending=null;var A=p=p.next;do v=i(v,A.action),A=A.next;while(A!==p);Fi(v,s.memoizedState)||(Cn=!0),s.memoizedState=v,s.baseQueue===null&&(s.baseState=v),l.lastRenderedState=v}return[v,c]}function en(i,s,l){var c=St,p=rt(),v=Rt;if(v){if(l===void 0)throw Error(o(407));l=l()}else l=s();var A=!Fi((Qt||p).memoizedState,l);if(A&&(p.memoizedState=l,Cn=!0),p=p.queue,Jh(Dl.bind(null,c,p,i),[i]),i=p.getSnapshot!==s||A||Rn!==null&&(Rn.memoizedState.tag&1)!==0,la(i?9:8,{destroy:void 0},Zi.bind(null,c,p,l,s),null),i){if(c.flags|=2048,Kt===null)throw Error(o(349));v||(us&127)!==0||En(c,s,l)}return l}function En(i,s,l){i.flags|=16384,i={getSnapshot:s,value:l},s=St.updateQueue,s===null?(s=$i(),St.updateQueue=s,s.stores=[i]):(l=s.stores,l===null?s.stores=[i]:l.push(i))}function Zi(i,s,l,c){s.value=l,s.getSnapshot=c,xv(s)&&Mv(i)}function Dl(i,s,l){return l(function(){xv(s)&&Mv(i)})}function xv(i){var s=i.getSnapshot;i=i.value;try{var l=s();return!Fi(i,l)}catch{return!0}}function Mv(i){var s=pr(i,2);s!==null&&_i(s,i,2)}function jh(i){var s=Wt();if(typeof i=="function"){var l=i;if(i=l(),Po){B(!0);try{l()}finally{B(!1)}}}return s.memoizedState=s.baseState=i,s.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wn,lastRenderedState:i},s}function wv(i,s,l,c){return i.baseState=l,wn(i,Qt,typeof c=="function"?c:Wn)}function EM(i,s,l,c,p){if(Ec(i))throw Error(o(485));if(i=s.action,i!==null){var v={payload:p,action:i,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(A){v.listeners.push(A)}};st.T!==null?l(!0):v.isTransition=!1,c(v),l=s.pending,l===null?(v.next=s.pending=v,Ev(s,v)):(v.next=l.next,s.pending=l.next=v)}}function Ev(i,s){var l=s.action,c=s.payload,p=i.state;if(s.isTransition){var v=st.T,A={};A.types=v!==null?v.types:null,st.T=A;try{var F=l(p,c),ee=st.S;ee!==null&&ee(A,F),Tv(i,s,F)}catch(de){Zh(i,s,de)}finally{v!==null&&A.types!==null&&(v.types=A.types),st.T=v}}else try{v=l(p,c),Tv(i,s,v)}catch(de){Zh(i,s,de)}}function Tv(i,s,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(c){Av(i,s,c)},function(c){return Zh(i,s,c)}):Av(i,s,l)}function Av(i,s,l){s.status="fulfilled",s.value=l,Rv(s),i.state=l,s=i.pending,s!==null&&(l=s.next,l===s?i.pending=null:(l=l.next,s.next=l,Ev(i,l)))}function Zh(i,s,l){var c=i.pending;if(i.pending=null,c!==null){c=c.next;do s.status="rejected",s.reason=l,Rv(s),s=s.next;while(s!==c)}i.action=null}function Rv(i){i=i.listeners;for(var s=0;s<i.length;s++)(0,i[s])()}function Cv(i,s){return s}function Pv(i,s){if(Rt){var l=Kt.formState;if(l!==null){e:{var c=St;if(Rt){if(ln){var p=lE(ln,tr);if(p){ln=kb(p),c=uE(p);break e}}dt(c)}c=!1}c&&(s=l[0])}}l=Wt(),l.memoizedState=l.baseState=s,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cv,lastRenderedState:s},l.queue=c,l=$v.bind(null,St,c),c.dispatch=l,c=jh(!1);var v=tp.bind(null,St,!1,c.queue);return c=Wt(),p={state:s,dispatch:null,action:i,pending:null},c.queue=p,l=EM.bind(null,St,p,v,l),p.dispatch=l,c.memoizedState=i,[s,l,!1]}function Iv(i){var s=rt();return Nv(s,Qt,i)}function Nv(i,s,l){if(s=wn(i,s,Cv)[0],i=Ct(Wn)[0],typeof s=="object"&&s!==null&&typeof s.then=="function")try{var c=bn(s)}catch(A){throw A===Aa?tf:A}else c=s;s=rt();var p=s.queue,v=p.dispatch;return l!==s.memoizedState&&(St.flags|=2048,la(9,{destroy:void 0},TM.bind(null,p,l),null)),[c,v,i]}function TM(i,s){i.action=s}function Lv(i){var s=rt(),l=Qt;if(l!==null)return Nv(s,l,i);rt(),s=s.memoizedState,l=rt();var c=l.queue.dispatch;return l.memoizedState=i,[s,c,!1]}function la(i,s,l,c){return i={tag:i,create:l,deps:c,inst:s,next:null},s=St.updateQueue,s===null&&(s=$i(),St.updateQueue=s),l=s.lastEffect,l===null?s.lastEffect=i.next=i:(c=l.next,l.next=i,i.next=c,s.lastEffect=i),i}function kv(){return rt().memoizedState}function Mc(i,s,l,c){var p=Wt();St.flags|=i,p.memoizedState=la(1|s,{destroy:void 0},l,c===void 0?null:c)}function wc(i,s,l,c){var p=rt();c=c===void 0?null:c;var v=p.memoizedState.inst;Qt!==null&&c!==null&&Mt(c,Qt.memoizedState.deps)?p.memoizedState=la(s,v,l,c):(St.flags|=i,p.memoizedState=la(1|s,v,l,c))}function Dv(i,s){Mc(8390656,8,i,s)}function Jh(i,s){wc(2048,8,i,s)}function AM(i){St.flags|=4;var s=St.updateQueue;if(s===null)s=$i(),St.updateQueue=s,s.events=[i];else{var l=s.events;l===null?s.events=[i]:l.push(i)}}function Fv(i){var s=rt().memoizedState;return AM({ref:s,nextImpl:i}),function(){if((Lt&2)!==0)throw Error(o(440));return s.impl.apply(void 0,arguments)}}function Uv(i,s){return wc(4,2,i,s)}function zv(i,s){return wc(4,4,i,s)}function Ov(i,s){if(typeof s=="function"){i=i();var l=s(i);return function(){typeof l=="function"?l():s(null)}}if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function Bv(i,s,l){l=l!=null?l.concat([i]):null,wc(4,4,Ov.bind(null,s,i),l)}function Qh(){}function Hv(i,s){var l=rt();s=s===void 0?null:s;var c=l.memoizedState;return s!==null&&Mt(s,c[1])?c[0]:(l.memoizedState=[i,s],i)}function Vv(i,s){var l=rt();s=s===void 0?null:s;var c=l.memoizedState;if(s!==null&&Mt(s,c[1]))return c[0];if(c=i(),Po){B(!0);try{i()}finally{B(!1)}}return l.memoizedState=[c,s],c}function Kh(i,s,l){return l===void 0||(us&1073741824)!==0&&(Ft&261930)===0?i.memoizedState=s:(i.memoizedState=l,i=$y(),St.lanes|=i,Ws|=i,l)}function Gv(i,s,l,c){return Fi(l,s)?l:Vs.current!==null?(i=Kh(i,l,c),Fi(i,s)||(Cn=!0),i):(us&106)===0||(us&1073741824)!==0&&(Ft&261930)===0?(Cn=!0,i.memoizedState=l):(i=$y(),St.lanes|=i,Ws|=i,s)}function Wv(i,s,l,c,p){var v=os();zn(v!==0&&8>v?v:8);var A=st.T,F={};F.types=A!==null?A.types:null,st.T=F,tp(i,!1,s,l);try{var ee=p(),de=st.S;if(de!==null&&de(F,ee),ee!==null&&typeof ee=="object"&&typeof ee.then=="function"){var ye=Se(ee,c);Fl(i,s,ye,Ni(i))}else Fl(i,s,c,Ni(i))}catch(Le){Fl(i,s,{then:function(){},status:"rejected",reason:Le},Ni())}finally{zn(v),A!==null&&F.types!==null&&(A.types=F.types),st.T=A}}function Xv(i){var s=i.memoizedState;if(s!==null)return s;s={memoizedState:ya,baseState:ya,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wn,lastRenderedState:ya},next:null};var l={};return s.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wn,lastRenderedState:l},next:null},i.memoizedState=s,i=i.alternate,i!==null&&(i.memoizedState=s),s}function ep(){return gt(as)}function qv(){return rt().memoizedState}function Yv(){return rt().memoizedState}function RM(i){for(var s=i.return;s!==null;){switch(s.tag){case 24:case 3:var l=Ni();i=mr(l);var c=bi(s,i,l);c!==null&&(_i(c,s,l),bo(c,s,l)),s={cache:et()},i.payload=s;return}s=s.return}}function CM(i,s,l){var c=Ni();l={lane:c,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ec(i)?jv(s,l):(l=hr(i,s,l,c),l!==null&&(_i(l,i,c),Zv(l,s,c)))}function $v(i,s,l){var c=Ni();Fl(i,s,l,c)}function Fl(i,s,l,c){var p={lane:c,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(Ec(i))jv(s,p);else{var v=i.alternate;if(i.lanes===0&&(v===null||v.lanes===0)&&(v=s.lastRenderedReducer,v!==null))try{var A=s.lastRenderedState,F=v(A,l);if(p.hasEagerState=!0,p.eagerState=F,Fi(F,A))return vo(i,s,p,0),Kt===null&&go(),!1}catch{}if(l=hr(i,s,p,c),l!==null)return _i(l,i,c),Zv(l,s,c),!0}return!1}function tp(i,s,l,c){if(c={lane:2,revertLane:le(),gesture:null,action:c,hasEagerState:!1,eagerState:null,next:null},Ec(i)){if(s)throw Error(o(479))}else s=hr(i,l,c,2),s!==null&&_i(s,i,2)}function Ec(i){var s=i.alternate;return i===St||s!==null&&s===St}function jv(i,s){Pa=sf=!0;var l=i.pending;l===null?s.next=s:(s.next=l.next,l.next=s),i.pending=s}function Zv(i,s,l){if((l&4194048)!==0){var c=s.lanes;c&=i.pendingLanes,l|=c,s.lanes=l,D(i,l)}}function np(i,s,l,c){s=i.memoizedState,l=l(c,s),l=l==null?s:qp({},s,l),i.memoizedState=l,i.lanes===0&&(i.updateQueue.baseState=l)}function Jv(i,s,l,c,p,v,A){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,v,A):s.prototype&&s.prototype.isPureReactComponent?!ve(l,c)||!ve(p,v):!0}function Qv(i,s,l,c){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,c),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,c),s.state!==i&&bm.enqueueReplaceState(s,s.state,null)}function So(i,s){var l=s;if("ref"in s){l={};for(var c in s)c!=="ref"&&(l[c]=s[c])}if(i=i.defaultProps){l===s&&(l=qp({},l));for(var p in i)l[p]===void 0&&(l[p]=i[p])}return l}function Tc(i,s){try{var l=i.onUncaughtError;l(s.value,{componentStack:s.stack})}catch(c){setTimeout(function(){throw c})}}function Kv(i,s,l){try{var c=i.onCaughtError;c(l.value,{componentStack:l.stack,errorBoundary:s.tag===1?s.stateNode:null})}catch(p){setTimeout(function(){throw p})}}function ip(i,s,l){return l=mr(l),l.tag=3,l.payload={element:null},l.callback=function(){Tc(i,s)},l}function ey(i){return i=mr(i),i.tag=3,i}function ty(i,s,l,c){var p=l.type.getDerivedStateFromError;if(typeof p=="function"){var v=c.value;i.payload=function(){return p(v)},i.callback=function(){Kv(s,l,c)}}var A=l.stateNode;A!==null&&typeof A.componentDidCatch=="function"&&(i.callback=function(){Kv(s,l,c),typeof p!="function"&&(Xs===null?Xs=new Set([this]):Xs.add(this));var F=c.stack;this.componentDidCatch(c.value,{componentStack:F!==null?F:""})})}function PM(i,s,l,c,p){if(l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(s=l.alternate,s!==null&&G(s,l,p,!0),l=jn.current,l!==null){switch(l.tag){case 31:case 13:case 19:return fi===null?Oc():l.alternate===null&&_n===0&&(_n=3),l.flags&=-257,l.flags|=65536,l.lanes=p,c===nf?l.flags|=16384:(s=l.updateQueue,s===null?l.updateQueue=new Set([c]):s.add(c),Hp(i,c,p)),!1;case 22:return l.flags|=65536,c===nf?l.flags|=16384:(s=l.updateQueue,s===null?(s={transitions:null,markerInstances:null,retryQueue:new Set([c])},l.updateQueue=s):(l=s.retryQueue,l===null?s.retryQueue=new Set([c]):l.add(c)),Hp(i,c,p)),!1}throw Error(o(435,l.tag))}return Hp(i,c,p),Oc(),!1}if(Rt)return s=jn.current,s!==null?((s.flags&65536)===0&&(s.flags|=256),s.flags|=65536,s.lanes=p,c!==dm&&(i=Error(o(422),{cause:c}),lt(Ye(i,l)))):(c!==dm&&(s=Error(o(423),{cause:c}),lt(Ye(s,l))),i=i.current.alternate,i.flags|=65536,p&=-p,i.lanes|=p,c=Ye(c,l),p=ip(i.stateNode,c,p),aa(i,p),_n!==4&&(_n=2)),!1;var v=Error(o(520),{cause:c});if(v=Ye(v,l),iu===null?iu=[v]:iu.push(v),_n!==4&&(_n=2),s===null)return!0;c=Ye(c,l),l=s;do{switch(l.tag){case 3:return l.flags|=65536,i=p&-p,l.lanes|=i,i=ip(l.stateNode,c,i),aa(l,i),!1;case 1:if(s=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof s.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Xs===null||!Xs.has(v))))return l.flags|=65536,p&=-p,l.lanes|=p,p=ey(p),ty(p,i,l,c),aa(l,p),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}function kn(i,s,l,c){s.child=i===null?Zb(s,null,l,c):Co(s,i.child,l,c)}function ny(i,s,l,c,p){l=l.render;var v=s.ref;if("ref"in c){var A={};for(var F in c)F!=="ref"&&(A[F]=c[F])}else A=c;return pt(s),c=Xe(i,s,l,A,v,p),F=Gt(),i!==null&&!Cn?(An(i,s,p),is(i,s,p)):(Rt&&F&&Be(s),s.flags|=1,kn(i,s,c,p),s.child)}function iy(i,s,l,c,p){if(i===null){var v=l.type;return typeof v=="function"&&!Vp(v)&&v.defaultProps===void 0&&l.compare===null?(s.tag=15,s.type=v,ry(i,s,v,c,p)):(i=Hc(l.type,null,c,s,s.mode,p),i.ref=s.ref,i.return=s,s.child=i)}if(v=i.child,!cp(i,p)){var A=v.memoizedProps;if(l=l.compare,l=l!==null?l:ve,l(A,c)&&i.ref===s.ref)return is(i,s,p)}return s.flags|=1,i=rs(v,c),i.ref=s.ref,i.return=s,s.child=i}function ry(i,s,l,c,p){if(i!==null){var v=i.memoizedProps;if(ve(v,c)&&i.ref===s.ref)if(Cn=!1,s.pendingProps=c=v,cp(i,p))(i.flags&131072)!==0&&(Cn=!0);else return s.lanes=i.lanes,is(i,s,p)}return rp(i,s,l,c,p)}function sy(i,s,l,c){var p=c.children,v=i!==null?i.memoizedState:null;if(i===null&&s.stateNode===null&&(s.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),c.mode==="hidden"){if((s.flags&128)!==0){if(v=v!==null?v.baseLanes|l:l,i!==null){for(c=s.child=i.child,p=0;c!==null;)p=p|c.lanes|c.childLanes,c=c.sibling;c=p&~v}else c=0,s.child=null;return oy(i,s,v,l,c)}if((l&536870912)!==0)s.memoizedState={baseLanes:0,cachePool:null},i!==null&&Ze(s,v!==null?v.cachePool:null),v!==null?kl(s,v):C(),Z(s);else return c=s.lanes=536870912,oy(i,s,v!==null?v.baseLanes|l:l,l,c)}else v!==null?(Ze(s,v.cachePool),kl(s,v),xe(),s.memoizedState=null):(i!==null&&Ze(s,null),C(),xe());return kn(i,s,p,l),s.child}function Ul(i,s){return i!==null&&i.tag===22||s.stateNode!==null||(s.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.sibling}function oy(i,s,l,c,p){var v=we();return v=v===null?null:{parent:kr?pn._currentValue:pn._currentValue2,pool:v},s.memoizedState={baseLanes:l,cachePool:v},i!==null&&Ze(s,null),C(),Z(s),i!==null&&G(i,s,c,!0),s.childLanes=p,null}function Ac(i,s){return s=Rc({mode:s.mode,children:s.children},i.mode),s.ref=i.ref,i.child=s,s.return=i,s}function ay(i,s,l){return Co(s,i.child,null,l),i=Ac(s,s.pendingProps),i.flags|=2,Fe(s),s.memoizedState=null,i}function IM(i,s,l){var c=s.pendingProps,p=(s.flags&128)!==0;if(s.flags&=-129,i===null){if(Rt){if(c.mode==="hidden")return i=Ac(s,c),s.lanes=536870912,i.memoizedState={baseLanes:0,cachePool:null},Ul(null,i);if($(s),(i=ln)?(i=yE(i,tr),i!==null&&(s.memoizedState={dehydrated:i,treeContext:zs!==null?{id:Fr,overflow:Ur}:null,retryLane:536870912,hydrationErrors:null},l=cb(i),l.return=s,s.child=l,On=s,ln=null)):i=null,i===null)throw dt(s);return s.lanes=536870912,null}return Ac(s,c)}var v=i.memoizedState;if(v!==null){var A=v.dehydrated;if($(s),p)if(s.flags&256)s.flags&=-257,s=ay(i,s,l);else if(s.memoizedState!==null)s.child=i.child,s.flags|=128,s=null;else throw Error(o(558));else if(Cn||G(i,s,l,!1),p=(l&i.childLanes)!==0,Cn||p){if(Vs.current===null){if(c=Kt,c!==null&&(A=O(c,l),A!==0&&A!==v.retryLane))throw v.retryLane=A,pr(i,A),_i(c,i,A),_m;Oc()}s=ay(i,s,l)}else i=v.treeContext,Yn&&(ln=hE(A),On=s,Rt=!0,Bs=null,tr=!1,i!==null&&De(s,i)),s=Ac(s,c),s.flags|=134221824;return s}return i=rs(i.child,{mode:c.mode,children:c.children}),i.ref=s.ref,s.child=i,i.return=s,i}function ua(i,s){var l=s.ref;if(l===null)i!==null&&i.ref!==null&&(s.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(o(284));(i===null||i.ref!==l)&&(s.flags|=4194816)}}function rp(i,s,l,c,p){return pt(s),l=Xe(i,s,l,c,void 0,p),c=Gt(),i!==null&&!Cn?(An(i,s,p),is(i,s,p)):(Rt&&c&&Be(s),s.flags|=1,kn(i,s,l,p),s.child)}function ly(i,s,l,c,p,v){return pt(s),s.updateQueue=null,l=fn(s,c,l,p),At(i),c=Gt(),i!==null&&!Cn?(An(i,s,v),is(i,s,v)):(Rt&&c&&Be(s),s.flags|=1,kn(i,s,l,v),s.child)}function uy(i,s,l,c,p){if(pt(s),s.stateNode===null){var v=Sa,A=l.contextType;typeof A=="object"&&A!==null&&(v=gt(A)),v=new l(c,v),s.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=bm,s.stateNode=v,v._reactInternals=s,v=s.stateNode,v.props=c,v.state=s.memoizedState,v.refs={},Is(s),A=l.contextType,v.context=typeof A=="object"&&A!==null?gt(A):Sa,v.state=s.memoizedState,A=l.getDerivedStateFromProps,typeof A=="function"&&(np(s,l,A,c),v.state=s.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(A=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),A!==v.state&&bm.enqueueReplaceState(v,v.state,null),_o(s,c,v,p),Ns(),v.state=s.memoizedState),typeof v.componentDidMount=="function"&&(s.flags|=4194308),c=!0}else if(i===null){v=s.stateNode;var F=s.memoizedProps,ee=So(l,F);v.props=ee;var de=v.context,ye=l.contextType;A=Sa,typeof ye=="object"&&ye!==null&&(A=gt(ye));var Le=l.getDerivedStateFromProps;ye=typeof Le=="function"||typeof v.getSnapshotBeforeUpdate=="function",F=s.pendingProps!==F,ye||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(F||de!==A)&&Qv(s,v,c,A),Hs=!1;var He=s.memoizedState;v.state=He,_o(s,c,v,p),Ns(),de=s.memoizedState,F||He!==de||Hs?(typeof Le=="function"&&(np(s,l,Le,c),de=s.memoizedState),(ee=Hs||Jv(s,l,ee,c,He,de,A))?(ye||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(s.flags|=4194308)):(typeof v.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=c,s.memoizedState=de),v.props=c,v.state=de,v.context=A,c=ee):(typeof v.componentDidMount=="function"&&(s.flags|=4194308),c=!1)}else{v=s.stateNode,oa(i,s),A=s.memoizedProps,ye=So(l,A),v.props=ye,Le=s.pendingProps,He=v.context,de=l.contextType,ee=Sa,typeof de=="object"&&de!==null&&(ee=gt(de)),F=l.getDerivedStateFromProps,(de=typeof F=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(A!==Le||He!==ee)&&Qv(s,v,c,ee),Hs=!1,He=s.memoizedState,v.state=He,_o(s,c,v,p),Ns();var Pt=s.memoizedState;A!==Le||He!==Pt||Hs||i!==null&&i.dependencies!==null&&rn(i.dependencies)?(typeof F=="function"&&(np(s,l,F,c),Pt=s.memoizedState),(ye=Hs||Jv(s,l,ye,c,He,Pt,ee)||i!==null&&i.dependencies!==null&&rn(i.dependencies))?(de||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(c,Pt,ee),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(c,Pt,ee)),typeof v.componentDidUpdate=="function"&&(s.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof v.componentDidUpdate!="function"||A===i.memoizedProps&&He===i.memoizedState||(s.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||A===i.memoizedProps&&He===i.memoizedState||(s.flags|=1024),s.memoizedProps=c,s.memoizedState=Pt),v.props=c,v.state=Pt,v.context=ee,c=ye):(typeof v.componentDidUpdate!="function"||A===i.memoizedProps&&He===i.memoizedState||(s.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||A===i.memoizedProps&&He===i.memoizedState||(s.flags|=1024),c=!1)}return v=c,ua(i,s),c=(s.flags&128)!==0,v||c?(v=s.stateNode,l=c&&typeof l.getDerivedStateFromError!="function"?null:v.render(),s.flags|=1,i!==null&&c?(s.child=Co(s,i.child,null,p),s.child=Co(s,null,l,p)):kn(i,s,l,p),s.memoizedState=v.state,i=s.child):i=is(i,s,p),i}function cy(i,s,l,c){return ze(),s.flags|=256,kn(i,s,l,c),s.child}function sp(i){return{baseLanes:i,cachePool:_t()}}function op(i,s,l){return i=i!==null?i.childLanes&~l:0,s&&(i|=Oi),i}function fy(i,s,l){var c=s.pendingProps,p=!1,v=(s.flags&128)!==0,A;if((A=v)||(A=i!==null&&i.memoizedState===null?!1:(Zn.current&2)!==0),A&&(p=!0,s.flags&=-129),A=(s.flags&32)!==0,s.flags&=-33,i===null){if(Rt){if(p?K(s):xe(),(i=ln)?(i=bE(i,tr),i!==null&&(s.memoizedState={dehydrated:i,treeContext:zs!==null?{id:Fr,overflow:Ur}:null,retryLane:536870912,hydrationErrors:null},l=cb(i),l.return=s,s.child=l,On=s,ln=null)):i=null,i===null)throw dt(s);return rm(i)?s.lanes=32:s.lanes=536870912,null}return v=c.children,c=c.fallback,p?(xe(),p=s.mode,v=Rc({mode:"hidden",children:v},p),c=xo(c,p,l,null),v.return=s,c.return=s,v.sibling=c,s.child=v,c=s.child,c.memoizedState=sp(l),c.childLanes=op(i,A,l),s.memoizedState=Sm,Ul(null,c)):(K(s),ap(s,v))}var F=i.memoizedState;if(F!==null){var ee=F.dehydrated;if(ee!==null)return NM(i,s,v,A,c,ee,F,l)}return p?(xe(),p=c.fallback,v=s.mode,F=i.child,ee=F.sibling,c=rs(F,{mode:"hidden",children:c.children}),c.subtreeFlags=F.subtreeFlags&1206910976,ee!==null?p=rs(ee,p):(p=xo(p,v,l,null),p.flags|=2),p.return=s,c.return=s,c.sibling=p,s.child=c,Ul(null,c),c=s.child,p=i.child.memoizedState,p===null?p=sp(l):(v=p.cachePool,v!==null?(F=kr?pn._currentValue:pn._currentValue2,v=v.parent!==F?{parent:F,pool:F}:v):v=_t(),p={baseLanes:p.baseLanes|l,cachePool:v}),c.memoizedState=p,c.childLanes=op(i,A,l),s.memoizedState=Sm,Ul(i.child,c)):(K(s),l=i.child,i=l.sibling,l=rs(l,{mode:"visible",children:c.children}),l.return=s,l.sibling=null,i!==null&&(A=s.deletions,A===null?(s.deletions=[i],s.flags|=16):A.push(i)),s.child=l,s.memoizedState=null,l)}function ap(i,s){return s=Rc({mode:"visible",children:s},i.mode),s.return=i,i.child=s}function Rc(i,s){return i=t(22,i,null,s),i.lanes=0,i}function Cc(i,s,l){return Co(s,i.child,null,l),i=ap(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function NM(i,s,l,c,p,v,A,F){if(l)return s.flags&256?(K(s),s.flags&=-257,Cc(i,s,F)):s.memoizedState!==null?(xe(),s.child=i.child,s.flags|=128,null):(xe(),v=p.fallback,A=s.mode,p=Rc({mode:"visible",children:p.children},A),v=xo(v,A,F,null),v.flags|=2,p.return=s,v.return=s,p.sibling=v,s.child=p,Co(s,i.child,null,F),p=s.child,p.memoizedState=sp(F),p.childLanes=op(i,c,F),s.memoizedState=Sm,Ul(null,p));if(K(s),rm(v))return c=oE(v).digest,c!==""&&(p=Error(o(419)),p.stack="",p.digest=c,lt({value:p,source:null,stack:null})),Cc(i,s,F);if(Cn||G(i,s,F,!1),c=(F&i.childLanes)!==0,Cn||c){if(Vs.current!==null)return Cc(i,s,F);if(c=Kt,c!==null&&(p=O(c,F),p!==0&&p!==A.retryLane))throw A.retryLane=p,pr(i,p),_i(c,i,p),_m;return im(v)||Oc(),Cc(i,s,F)}return im(v)?(s.flags|=192,s.child=i.child,null):(i=A.treeContext,Yn&&(ln=pE(v),On=s,Rt=!0,Bs=null,tr=!1,i!==null&&De(s,i)),s=ap(s,p.children),s.flags|=134221824,s)}function dy(i,s,l){i.lanes|=s;var c=i.alternate;c!==null&&(c.lanes|=s),xt(i.return,s,l)}function hy(i){for(var s=null;i!==null;){var l=i.alternate;l!==null&&$e(l)===null&&(s=i),i=i.sibling}return s}function Pc(i,s,l,c,p,v){var A=i.memoizedState;A===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:c,tail:l,tailMode:p,treeForkCount:v}:(A.isBackwards=s,A.rendering=null,A.renderingStartTime=0,A.last=c,A.tail=l,A.tailMode=p,A.treeForkCount=v)}function lp(i){var s=i.child;for(i.child=null;s!==null;){var l=s.sibling;s.sibling=i.child,i.child=s,s=l}}function up(i,s,l){var c=s.pendingProps,p=c.revealOrder,v=c.tail;c=c.children;var A=Zn.current;if(s.flags&128)return Ee(s,A),null;var F=(A&2)!==0;if(F?(A=A&1|2,s.flags|=128):A&=1,Ee(s,A),p==="backwards"&&i!==null?(lp(i),kn(i,s,c,l),lp(i)):kn(i,s,c,l),c=Rt?jl:0,!F&&i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&dy(i,l,s);else if(i.tag===19)dy(i,l,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}switch(p){case"backwards":l=hy(s.child),l===null?(p=s.child,s.child=null):(p=l.sibling,l.sibling=null,lp(s)),Pc(s,!0,p,null,v,c);break;case"unstable_legacy-backwards":for(l=null,p=s.child,s.child=null;p!==null;){if(i=p.alternate,i!==null&&$e(i)===null){s.child=p;break}i=p.sibling,p.sibling=l,l=p,p=i}Pc(s,!0,l,null,v,c);break;case"together":Pc(s,!1,null,null,void 0,c);break;case"independent":s.memoizedState=null;break;default:l=hy(s.child),l===null?(p=s.child,s.child=null):(p=l.sibling,l.sibling=null),Pc(s,!1,p,l,v,c)}return s.child}function py(i,s,l){var c=s.pendingProps;return Ge(s,s.type,c.value),kn(i,s,c.children,l),s.child}function is(i,s,l){if(i!==null&&(s.dependencies=i.dependencies),Ws|=s.lanes,(l&s.childLanes)===0)if(i!==null){if(G(i,s,l,!1),(l&s.childLanes)===0)return null}else return null;if(i!==null&&s.child!==i.child)throw Error(o(153));if(s.child!==null){for(i=s.child,l=rs(i,i.pendingProps),s.child=l,l.return=s;i.sibling!==null;)i=i.sibling,l=l.sibling=rs(i,i.pendingProps),l.return=s;l.sibling=null}return s.child}function cp(i,s){return(i.lanes&s)!==0?!0:(i=i.dependencies,!!(i!==null&&rn(i)))}function LM(i,s,l){switch(s.tag){case 3:Qe(s,s.stateNode.containerInfo),Ge(s,pn,i.memoizedState.cache),ze();break;case 27:case 5:nt(s);break;case 4:Qe(s,s.stateNode.containerInfo);break;case 10:Ge(s,s.type,s.memoizedProps.value);break;case 31:if(s.memoizedState!==null)return s.flags|=128,$(s),null;break;case 13:var c=s.memoizedState;if(c!==null){if(c.dehydrated!==null)return K(s),s.flags|=128,null;c=G(i,s,l,!1);var p=s.child.childLanes;return c||(l&p)!==0?fy(i,s,l):(K(s),i=is(i,s,l),i!==null?i.sibling:null)}K(s);break;case 19:if(s.flags&128)return up(i,s,l);if(p=(i.flags&128)!==0,c=(l&s.childLanes)!==0,c||(G(i,s,l,!1),c=(l&s.childLanes)!==0),p){if(c)return up(i,s,l);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ee(s,Zn.current),c)break;return null;case 22:return s.lanes=0,sy(i,s,l,s.pendingProps);case 24:Ge(s,pn,i.memoizedState.cache)}return is(i,s,l)}function my(i,s,l){if(i!==null)if(i.memoizedProps!==s.pendingProps)Cn=!0;else{if(!cp(i,l)&&(s.flags&128)===0)return Cn=!1,LM(i,s,l);Cn=(i.flags&131072)!==0}else Cn=!1,Rt&&(s.flags&1048576)!==0&&ke(s,jl,s.index);switch(s.lanes=0,s.tag){case 16:e:{var c=s.pendingProps;if(i=Ne(s.elementType),s.type=i,typeof i=="function")Vp(i)?(c=So(i,c),s.tag=1,s=uy(null,s,i,c,l)):(s.tag=0,s=rp(null,s,i,c,l));else{if(i!=null){var p=i.$$typeof;if(p===$p){s.tag=11,s=ny(null,s,i,c,l);break e}else if(p===Jp){s.tag=14,s=iy(null,s,i,c,l);break e}else if(p===ss){s.tag=10,s.type=i,s=py(null,s,l);break e}}throw s=g(i)||i,Error(o(306,s,""))}}return s;case 0:return rp(i,s,s.type,s.pendingProps,l);case 1:return c=s.type,p=So(c,s.pendingProps),uy(i,s,c,p,l);case 3:e:{if(Qe(s,s.stateNode.containerInfo),i===null)throw Error(o(387));var v=s.pendingProps;p=s.memoizedState,c=p.element,oa(i,s),_o(s,v,null,l);var A=s.memoizedState;if(v=A.cache,Ge(s,pn,v),v!==p.cache&&Dt(s,[pn],l,!0),Ns(),v=A.element,Yn&&p.isDehydrated)if(p={element:v,isDehydrated:!1,cache:A.cache},s.updateQueue.baseState=p,s.memoizedState=p,s.flags&256){s=cy(i,s,v,l);break e}else if(v!==c){c=Ye(Error(o(424)),s),lt(c),s=cy(i,s,v,l);break e}else for(Yn&&(ln=dE(s.stateNode.containerInfo),On=s,Rt=!0,Bs=null,tr=!0),l=Zb(s,null,v,l),s.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling;else{if(ze(),v===c){s=is(i,s,l);break e}kn(i,s,v,l)}s=s.child}return s;case 26:if(Qi)return ua(i,s),i===null?(l=Ub(s.type,null,s.pendingProps,null))?s.memoizedState=l:Rt||(s.stateNode=Bb(s.type,s.pendingProps,Os.current,s)):s.memoizedState=Ub(s.type,i.memoizedProps,s.pendingProps,i.memoizedState),null;case 27:if(hn)return nt(s),i===null&&hn&&Rt&&(c=s.stateNode=Vb(s.type,s.pendingProps,Os.current,$n.current,!1),On=s,tr=!0,ln=mE(s.type,c,ln)),kn(i,s,s.pendingProps.children,l),ua(i,s),i===null&&(s.flags|=4194304),s.child;case 5:return i===null&&Rt&&(FE(s.type,s.pendingProps,$n.current),(p=c=ln)&&(c=gE(c,s.type,s.pendingProps,tr),c!==null?(s.stateNode=c,On=s,ln=fE(c),tr=!1,p=!0):p=!1),p||dt(s)),nt(s),p=s.type,v=s.pendingProps,A=i!==null?i.memoizedProps:null,c=v.children,Wc(p,v)?c=null:A!==null&&Wc(p,A)&&(s.flags|=32),s.memoizedState!==null&&(p=Xe(i,s,Jt,null,null,l),kr?as._currentValue=p:as._currentValue2=p),ua(i,s),kn(i,s,c,l),s.child;case 6:return i===null&&Rt&&(UE(s.pendingProps,$n.current),(i=l=ln)&&(l=vE(l,s.pendingProps,tr),l!==null?(s.stateNode=l,On=s,ln=null,i=!0):i=!1),i||dt(s)),null;case 13:return fy(i,s,l);case 4:return Qe(s,s.stateNode.containerInfo),c=s.pendingProps,i===null?s.child=Co(s,null,c,l):kn(i,s,c,l),s.child;case 11:return ny(i,s,s.type,s.pendingProps,l);case 7:return c=s.pendingProps,ua(i,s),kn(i,s,c,l),s.child;case 8:return kn(i,s,s.pendingProps.children,l),s.child;case 12:return kn(i,s,s.pendingProps.children,l),s.child;case 10:return py(i,s,l);case 9:return p=s.type._context,c=s.pendingProps.children,pt(s),p=gt(p),c=c(p),s.flags|=1,kn(i,s,c,l),s.child;case 14:return iy(i,s,s.type,s.pendingProps,l);case 15:return ry(i,s,s.type,s.pendingProps,l);case 19:return up(i,s,l);case 31:return IM(i,s,l);case 22:return sy(i,s,l,s.pendingProps);case 24:return pt(s),c=gt(pn),i===null?(p=we(),p===null&&(p=Kt,v=et(),p.pooledCache=v,v.refCount++,v!==null&&(p.pooledCacheLanes|=l),p=v),s.memoizedState={parent:c,cache:p},Is(s),Ge(s,pn,p)):((i.lanes&l)!==0&&(oa(i,s),_o(s,null,null,l),Ns()),p=i.memoizedState,v=s.memoizedState,p.parent!==c?(p={parent:c,cache:c},s.memoizedState=p,s.lanes===0&&(s.memoizedState=s.updateQueue.baseState=p),Ge(s,pn,c)):(c=v.cache,Ge(s,pn,c),c!==p.cache&&Dt(s,[pn],l,!0))),kn(i,s,s.pendingProps.children,l),s.child;case 30:return s.stateNode===null&&(s.stateNode={autoName:null,paired:null,clones:null,ref:null}),c=s.pendingProps,c.name!=null&&c.name!=="auto"?s.flags|=i===null?18882560:18874368:Rt&&Be(s),i!==null&&i.memoizedProps.name!==c.name?s.flags|=4194816:ua(i,s),kn(i,s,c.children,l),s.child;case 29:throw s.pendingProps}throw Error(o(156,s.tag))}function gr(i){i.flags|=4}function Ic(i){Dr&&(i.flags|=8)}function gy(i,s){if(i!==null&&i.child===s.child)return!1;if((s.flags&16)!==0)return!0;for(i=s.child;i!==null;){if((i.flags&8218)!==0||(i.subtreeFlags&8218)!==0)return!0;i=i.sibling}return!1}function fp(i,s,l,c){if(dn)for(l=s.child;l!==null;){if(l.tag===5||l.tag===6)em(i,l.stateNode);else if(!(l.tag===4||hn&&l.tag===27)&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}else if(Dr)for(var p=s.child;p!==null;){if(p.tag===5){var v=p.stateNode;l&&c&&(v=Nb(v,p.type,p.memoizedProps)),em(i,v)}else if(p.tag===6)v=p.stateNode,l&&c&&(v=Lb(v,p.memoizedProps)),em(i,v);else if(p.tag!==4){if(p.tag===22&&p.memoizedState!==null)v=p.child,v!==null&&(v.return=p),fp(i,p,!0,!0);else if(p.child!==null){p.child.return=p,p=p.child;continue}}if(p===s)break;for(;p.sibling===null;){if(p.return===null||p.return===s)return;p=p.return}p.sibling.return=p.return,p=p.sibling}}function vy(i,s,l,c){var p=!1;if(Dr)for(var v=s.child;v!==null;){if(v.tag===5){var A=v.stateNode;l&&c&&(A=Nb(A,v.type,v.memoizedProps)),Pb(i,A)}else if(v.tag===6)A=v.stateNode,l&&c&&(A=Lb(A,v.memoizedProps)),Pb(i,A);else if(v.tag!==4){if(v.tag===22&&v.memoizedState!==null)p=v.child,p!==null&&(p.return=v),vy(i,v,!0,!0),p=!0;else if(v.child!==null){v.child.return=v,v=v.child;continue}}if(v===s)break;for(;v.sibling===null;){if(v.return===null||v.return===s)return p;v=v.return}v.sibling.return=v.return,v=v.sibling}return p}function yy(i,s){if(Dr&&gy(i,s)){i=s.stateNode;var l=i.containerInfo,c=Cb();vy(c,s,!1,!1),i.pendingChildren=c,gr(s),sE(l,c)}}function dp(i,s,l,c){if(dn)i.memoizedProps!==c&&gr(s);else if(Dr){var p=i.stateNode,v=i.memoizedProps;if((i=gy(i,s))||v!==c){var A=$n.current;v=rE(p,l,v,c,!i,null),v===p?s.stateNode=p:(Ic(s),Sb(v,l,c,A)&&gr(s),s.stateNode=v,i&&fp(v,s,!1,!1))}else s.stateNode=p}}function hp(i,s,l,c,p){if((i.mode&32)!==0&&(l===null?vw(s,c):yw(s,l,c))){if(i.flags|=16777216,(p&335544128)===p||tm(s,c))if(Mb(i.stateNode,s,c))i.flags|=8192;else if(Ky())i.flags|=8192;else throw Ro=nf,gm}else i.flags&=-16777217}function by(i,s){if(BE(s)){if(i.flags|=16777216,!Hb(s))if(Ky())i.flags|=8192;else throw Ro=nf,gm}else i.flags&=-16777217}function Nc(i,s){s!==null&&(i.flags|=4),i.flags&16384&&(s=i.tag!==22?L():536870912,i.lanes|=s,La|=s)}function zl(i,s){if(!Rt)switch(i.tailMode){case"visible":break;case"collapsed":for(var l=i.tail,c=null;l!==null;)l.alternate!==null&&(c=l),l=l.sibling;c===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null;break;default:for(s=i.tail,l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i.tail=null:l.sibling=null}}function tn(i){var s=i.alternate!==null&&i.alternate.child===i.child,l=0,c=0;if(s)for(var p=i.child;p!==null;)l|=p.lanes|p.childLanes,c|=p.subtreeFlags&1206910976,c|=p.flags&1206910976,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)l|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=c,i.childLanes=l,s}function kM(i,s,l){var c=s.pendingProps;switch(Ke(s),s.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(s),null;case 1:return tn(s),null;case 3:return l=s.stateNode,c=null,i!==null&&(c=i.memoizedState.cache),s.memoizedState.cache!==c&&(s.flags|=2048),ht(pn),Ot(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(i===null||i.child===null)&&(be(s)?gr(s):i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Ie())),yy(i,s),tn(s),null;case 26:if(Qi){var p=s.type,v=s.memoizedState;return i===null?(gr(s),v!==null?(tn(s),by(s,v)):(tn(s),hp(s,p,null,c,l))):v?v!==i.memoizedState?(gr(s),tn(s),by(s,v)):(tn(s),s.flags&=-16777217):(v=i.memoizedProps,dn?v!==c&&gr(s):dp(i,s,p,c),tn(s),hp(s,p,v,c,l)),null}case 27:if(hn){if(yt(s),l=Os.current,p=s.type,i!==null&&s.stateNode!=null)dn?i.memoizedProps!==c&&gr(s):dp(i,s,p,c);else{if(!c){if(s.stateNode===null)throw Error(o(166));return tn(s),s.subtreeFlags&=-33554433,null}i=$n.current,be(s)?fe(s,i):(i=Vb(p,c,l,i,!0),s.stateNode=i,gr(s))}return tn(s),s.subtreeFlags&=-33554433,null}case 5:if(yt(s),p=s.type,i!==null&&s.stateNode!=null)dp(i,s,p,c);else{if(!c){if(s.stateNode===null)throw Error(o(166));return tn(s),s.subtreeFlags&=-33554433,null}if(v=$n.current,be(s))fe(s,v),PE(s.stateNode,p,c,v)&&(s.flags|=64);else{var A=uw(p,c,Os.current,v,s);Ic(s),fp(A,s,!1,!1),s.stateNode=A,Sb(A,p,c,v)&&gr(s)}}return tn(s),s.subtreeFlags&=-33554433,hp(s,s.type,i===null?null:i.memoizedProps,s.pendingProps,l),null;case 6:if(i&&s.stateNode!=null)l=i.memoizedProps,dn?l!==c&&gr(s):Dr&&(l!==c?(i=Os.current,l=$n.current,Ic(s),s.stateNode=xb(c,i,l,s)):s.stateNode=i.stateNode);else{if(typeof c!="string"&&s.stateNode===null)throw Error(o(166));if(i=Os.current,l=$n.current,be(s)){if(!Yn)throw Error(o(176));if(i=s.stateNode,l=s.memoizedProps,c=null,p=On,p!==null)switch(p.tag){case 27:case 5:c=p.memoizedProps}SE(i,l,s,c)||dt(s,!0)}else Ic(s),s.stateNode=xb(c,i,l,s)}return tn(s),null;case 31:if(l=s.memoizedState,i===null||i.memoizedState!==null){if(c=be(s),l!==null){if(i===null){if(!c)throw Error(o(318));if(!Yn)throw Error(o(556));if(i=s.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(o(557));xE(i,s)}else ze(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;tn(s),i=!1}else l=Ie(),i!==null&&i.memoizedState!==null&&(i.memoizedState.hydrationErrors=l),i=!0;if(!i)return s.flags&256?(Fe(s),s):(Fe(s),null);if((s.flags&128)!==0)throw Error(o(558))}return tn(s),null;case 13:if(c=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(p=be(s),c!==null&&c.dehydrated!==null){if(i===null){if(!p)throw Error(o(318));if(!Yn)throw Error(o(344));if(p=s.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(o(317));ME(p,s)}else ze(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;tn(s),p=!1}else p=Ie(),i!==null&&i.memoizedState!==null&&(i.memoizedState.hydrationErrors=p),p=!0;if(!p)return s.flags&256?(Fe(s),s):(Fe(s),null)}return Fe(s),(s.flags&128)!==0?(s.lanes=l,s):(l=c!==null,i=i!==null&&i.memoizedState!==null,l&&(c=s.child,p=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(p=c.alternate.memoizedState.cachePool.pool),v=null,c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(v=c.memoizedState.cachePool.pool),v!==p&&(c.flags|=2048)),l!==i&&l&&(s.child.flags|=8192),Nc(s,s.updateQueue),tn(s),null);case 4:return Ot(),yy(i,s),i===null&&hw(s.stateNode.containerInfo),s.flags|=67108864,tn(s),null;case 10:return ht(s.type),tn(s),null;case 19:if(Ue(s),c=s.memoizedState,c===null)return tn(s),null;if(p=(s.flags&128)!==0,v=c.rendering,v===null)if(p)zl(c,!1);else{if(_n!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(v=$e(i),v!==null){for(s.flags|=128,zl(c,!1),i=v.updateQueue,s.updateQueue=i,Nc(s,i),s.subtreeFlags=0,i=l,l=s.child;l!==null;)ub(l,i),l=l.sibling;return Ee(s,Zn.current&1|2),Rt&&ie(s,c.treeForkCount),s.child}i=i.sibling}c.tail!==null&&Si()>ru&&(s.flags|=128,p=!0,zl(c,!1),s.lanes=4194304)}else{if(!p)if(i=$e(v),i!==null){if(s.flags|=128,p=!0,i=i.updateQueue,s.updateQueue=i,Nc(s,i),zl(c,!0),c.tail===null&&c.tailMode!=="collapsed"&&c.tailMode!=="visible"&&!v.alternate&&!Rt)return tn(s),null}else 2*Si()-c.renderingStartTime>ru&&l!==536870912&&(s.flags|=128,p=!0,zl(c,!1),s.lanes=4194304);c.isBackwards?(v.sibling=s.child,s.child=v):(i=c.last,i!==null?i.sibling=v:s.child=v,c.last=v)}if(c.tail!==null){i=c.tail;e:{for(l=i;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return c.rendering=i,c.tail=i.sibling,c.renderingStartTime=Si(),i.sibling=null,v=Zn.current,v=p?v&1|2:v&1,c.tailMode==="visible"||c.tailMode==="collapsed"||!l||Rt?Ee(s,v):(l=v,_(jn,s),_(Zn,l),fi===null&&(fi=s)),Rt&&ie(s,c.treeForkCount),i}return tn(s),null;case 22:case 23:return Fe(s),V(),c=s.memoizedState!==null,i!==null?i.memoizedState!==null!==c&&(s.flags|=8192):c&&(s.flags|=8192),c?(l&536870912)!==0&&(s.flags&128)===0&&(tn(s),s.subtreeFlags&6&&(s.flags|=8192)):tn(s),l=s.updateQueue,l!==null&&Nc(s,l.retryQueue),l=null,i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048),i!==null&&b(Ao),null;case 24:return l=null,i!==null&&(l=i.memoizedState.cache),s.memoizedState.cache!==l&&(s.flags|=2048),ht(pn),tn(s),null;case 25:return null;case 30:return s.flags|=33554432,tn(s),null}throw Error(o(156,s.tag))}function DM(i,s){switch(Ke(s),s.tag){case 1:return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return ht(pn),Ot(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 26:case 27:case 5:return yt(s),null;case 31:if(s.memoizedState!==null){if(Fe(s),s.alternate===null)throw Error(o(340));ze()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 13:if(Fe(s),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(o(340));ze()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Ue(s),i=s.flags,i&65536?(s.flags=i&-65537|128,i=s.memoizedState,i!==null&&(i.rendering=null,i.tail=null),s.flags|=4,s):null;case 4:return Ot(),null;case 10:return ht(s.type),null;case 22:case 23:return Fe(s),V(),i!==null&&b(Ao),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 24:return ht(pn),null;case 25:return null;default:return null}}function _y(i,s){switch(Ke(s),s.tag){case 3:ht(pn),Ot();break;case 26:case 27:case 5:yt(s);break;case 4:Ot();break;case 31:s.memoizedState!==null&&Fe(s);break;case 13:Fe(s);break;case 19:Ue(s);break;case 10:ht(s.type);break;case 22:case 23:Fe(s),V(),i!==null&&b(Ao);break;case 24:ht(pn)}}function Ol(i,s){try{var l=s.updateQueue,c=l!==null?l.lastEffect:null;if(c!==null){var p=c.next;l=p;do{if((l.tag&i)===i){c=void 0;var v=l.create,A=l.inst;c=v(),A.destroy=c}l=l.next}while(l!==p)}}catch(F){Ht(s,s.return,F)}}function Ls(i,s,l){try{var c=s.updateQueue,p=c!==null?c.lastEffect:null;if(p!==null){var v=p.next;c=v;do{if((c.tag&i)===i){var A=c.inst,F=A.destroy;if(F!==void 0){A.destroy=void 0,p=s;var ee=l,de=F;try{de()}catch(ye){Ht(p,ee,ye)}}}c=c.next}while(c!==v)}}catch(ye){Ht(s,s.return,ye)}}function Sy(i){var s=i.updateQueue;if(s!==null){var l=i.stateNode;try{xc(s,l)}catch(c){Ht(i,i.return,c)}}}function xy(i,s,l){l.props=So(i.type,i.memoizedProps),l.state=i.memoizedState;try{l.componentWillUnmount()}catch(c){Ht(i,s,c)}}function Ir(i,s){try{var l=i.ref;if(l!==null){switch(i.tag){case 26:case 27:case 5:var c=Xl(i.stateNode);break;case 30:var p=i.stateNode,v=Y(i.memoizedProps,p);(p.ref===null||p.ref.name!==v)&&(p.ref=Ab(v)),c=p.ref;break;case 7:i.stateNode===null&&(i.stateNode=tE(i)),c=i.stateNode;break;default:c=i.stateNode}typeof l=="function"?i.refCleanup=l(c):l.current=c}}catch(A){Ht(i,s,A)}}function Xn(i,s){var l=i.ref,c=i.refCleanup;if(l!==null)if(typeof c=="function")try{c()}catch(p){Ht(i,s,p)}finally{i.refCleanup=null,i=i.alternate,i!=null&&(i.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(p){Ht(i,s,p)}else l.current=null}function My(){var i=ti;return ti=!1,i}function Bl(i,s){if((i.tag===5||i.tag===27||i.tag===6)&&i.alternate===null&&s!==null)for(var l=0;l<s.length;l++)Rb(i.stateNode,s[l])}function wy(i){for(var s=i.return;s!==null&&(mp(s)&&Rb(i.stateNode,s.stateNode),!pp(s));)s=s.return}function Hl(i){for(var s=i.return;s!==null&&(mp(s)&&iE(i.stateNode,s.stateNode),!pp(s));)s=s.return}function pp(i){return i.tag===5||i.tag===3||(hn?i.tag===27:!1)}function mp(i){return i&&i.tag===7&&i.stateNode!==null}function gp(i){var s=i.type,l=i.memoizedProps,c=i.stateNode;try{kw(c,s,l,i)}catch(p){Ht(i,i.return,p)}}function vp(i,s,l){try{Dw(i.stateNode,i.type,l,s,i)}catch(c){Ht(i,i.return,c)}}function Ey(i){return i.tag===5||i.tag===3||(Qi?i.tag===26:!1)||(hn?i.tag===27&&ba(i.type):!1)||i.tag===4}function yp(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||Ey(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(hn&&i.tag===27&&ba(i.type)||i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function bp(i,s,l,c){var p=i.tag;if(p===5||p===6)p=i.stateNode,s?Uw(l,p,s):Nw(l,p),Bl(i,c),ti=!0;else if(p!==4&&(hn&&p===27&&(Bl(i,c),c=null,ba(i.type)&&(l=i.stateNode,s=null)),i=i.child,i!==null))for(bp(i,s,l,c),i=i.sibling;i!==null;)bp(i,s,l,c),i=i.sibling}function Lc(i,s,l,c){var p=i.tag;if(p===5||p===6)p=i.stateNode,s?Fw(l,p,s):Iw(l,p),Bl(i,c),ti=!0;else if(p!==4&&(hn&&p===27&&(Bl(i,c),c=null,ba(i.type)&&(l=i.stateNode)),i=i.child,i!==null))for(Lc(i,s,l,c),i=i.sibling;i!==null;)Lc(i,s,l,c),i=i.sibling}function _p(i,s){if(i.tag===5||hn&&i.tag===27)Bl(i,s);else if(i.tag!==4&&(i=i.child,i!==null))for(_p(i,s),i=i.sibling;i!==null;)_p(i,s),i=i.sibling}function Ty(i,s,l){i=i.containerInfo;try{Ib(i,l)}catch(c){Ht(s,s.return,c)}}function Ay(i){var s=i.stateNode,l=i.memoizedProps;try{VE(i.type,l,s,i)}catch(c){Ht(i,i.return,c)}}function Ry(i){(i.tag===30||(i.subtreeFlags&33554432)!==0)&&(lf=!0)}function Cy(){var i=zr;return zr=null,i}function ca(i,s,l,c,p){return xi=0,Py(i.child,s,l,c,p)}function Py(i,s,l,c,p){if(!dn)return!1;for(var v=!1;i!==null;){if(i.tag===5){var A=i.stateNode;if(c!==null){var F=nm(A);c.push(F),Xc(F)&&(v=!0)}else v||Xc(nm(A))&&(v=!0);lf=!0,Tb(A,xi===0?s:s+"_"+xi,l),xi++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&p||Py(i.child,s,l,c,p)&&(v=!0));i=i.sibling}return v}function Nr(i,s){if(dn)for(;i!==null;)i.tag===5?Ww(i.stateNode,i.memoizedProps):(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&s||Nr(i.child,s)),i=i.sibling}function kc(i){if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if((i.tag!==22||i.memoizedState===null)&&(kc(i),i.tag===30&&(i.flags&18874368)!==0&&i.stateNode.paired)){var s=i.memoizedProps;if(s.name==null||s.name==="auto")throw Error(o(544));var l=s.name;s=q(s.default,s.share),s!=="none"&&(ca(i,l,s,null,!1)||Nr(i.child,!1))}i=i.sibling}}function Sp(i,s){if(i.tag===30){var l=i.stateNode,c=i.memoizedProps,p=Y(c,l),v=q(c.default,l.paired?c.share:c.enter);v!=="none"?ca(i,p,v,null,!1)?(kc(i),l.paired||s||ha(i,c.onEnter)):Nr(i.child,!1):kc(i)}else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)Sp(i,s),i=i.sibling;else kc(i)}function xp(i){if(Ui!==null&&Ui.size!==0){var s=Ui;if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if(i.tag!==22||i.memoizedState===null){if(i.tag===30&&(i.flags&18874368)!==0){var l=i.memoizedProps,c=l.name;if(c!=null&&c!=="auto"){var p=s.get(c);if(p!==void 0){var v=q(l.default,l.share);if(v!=="none"&&(ca(i,c,v,null,!1)?(v=i.stateNode,p.paired=v,v.paired=p,ha(i,l.onShare)):Nr(i.child,!1)),s.delete(c),s.size===0)break}}}xp(i)}i=i.sibling}}}function Mp(i){if(i.tag===30){var s=i.memoizedProps,l=Y(s,i.stateNode),c=Ui!==null?Ui.get(l):void 0,p=q(s.default,c!==void 0?s.share:s.exit);p!=="none"&&(ca(i,l,p,null,!1)?c!==void 0?(p=i.stateNode,c.paired=p,p.paired=c,Ui.delete(l),ha(i,s.onShare)):ha(i,s.onExit):Nr(i.child,!1)),Ui!==null&&xp(i)}else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)Mp(i),i=i.sibling;else Ui!==null&&xp(i)}function Iy(i){for(i=i.child;i!==null;){if(i.tag===30){var s=i.memoizedProps,l=Y(s,i.stateNode);s=q(s.default,s.update),i.flags&=-5,s!=="none"&&ca(i,l,s,i.memoizedState=[],!1)}else(i.subtreeFlags&33554432)!==0&&Iy(i);i=i.sibling}}function wp(i){if((i.subtreeFlags&18874368)!==0)for(i=i.child;i!==null;){if(i.tag!==22||i.memoizedState===null){if(i.tag===30&&(i.flags&18874368)!==0){var s=i.stateNode;s.paired!==null&&(s.paired=null,Nr(i.child,!1))}wp(i)}i=i.sibling}}function Dc(i){if(i.tag===30)i.stateNode.paired=null,Nr(i.child,!1),wp(i);else if((i.subtreeFlags&33554432)!==0)for(i=i.child;i!==null;)Dc(i),i=i.sibling;else wp(i)}function Ny(i){for(i=i.child;i!==null;)i.tag===30?Nr(i.child,!1):(i.subtreeFlags&33554432)!==0&&Ny(i),i=i.sibling}function Ep(i,s,l,c,p,v,A){if(!dn)return!1;for(var F=!1;s!==null;){if(s.tag===5){var ee=s.stateNode;if(v!==null&&xi<v.length){var de=v[xi],ye=nm(ee);(Xc(de)||Xc(ye))&&(F=!0),(i.flags&4)===0&&jw(de,ye)&&(i.flags|=4),Zw(de,ye)&&(i.flags|=32)}else i.flags|=32;(i.flags&4)!==0&&Tb(ee,xi===0?l:l+"_"+xi,p),F&&(i.flags&4)!==0||(zr===null&&(zr=[]),zr.push(ee,xi===0?c:c+"_"+xi,s.memoizedProps)),xi++}else(s.tag!==22||s.memoizedState===null)&&(s.tag===30&&A?i.flags|=s.flags&32:Ep(i,s.child,l,c,p,v,A)&&(F=!0));s=s.sibling}return F}function Ly(i,s){for(i=i.child;i!==null;){if(i.tag===30){var l=i.memoizedProps,c=i.stateNode,p=Y(l,c),v=q(l.default,l.update);if(s){c=c.clones;var A=c===null?null:c.map($w)}else A=i.memoizedState,i.memoizedState=null;c=i;var F=i.child;xi=0,p=Ep(c,F,p,p,v,A,!1),(i.flags&4)!==0&&p&&(s||ha(i,l.onUpdate))}else(i.subtreeFlags&33554432)!==0&&Ly(i,s);i=i.sibling}}function FM(i,s,l){for(aw(i.containerInfo),i=(l&335544064)===l,Hn=s,s=i?9270:1024;Hn!==null;){if(l=Hn,i){var c=l.deletions;if(c!==null)for(var p=0;p<c.length;p++)i&&Mp(c[p])}if(l.alternate===null&&(l.flags&2)!==0)i&&Ry(l),Fc(i);else{if(l.tag===22){if(c=l.alternate,l.memoizedState!==null){c!==null&&c.memoizedState===null&&i&&Mp(c),Fc(i);continue}else if(c!==null&&c.memoizedState!==null){i&&Ry(l),Fc(i);continue}}c=l.child,(l.subtreeFlags&s)!==0&&c!==null?(c.return=l,Hn=c):(i&&Iy(l),Fc(i))}}Ui=null}function Fc(i){for(;Hn!==null;){var s=Hn,l=i,c=s.alternate,p=s.flags;switch(s.tag){case 0:case 11:case 15:break;case 1:if((p&1024)!==0&&c!==null){l=void 0,p=c.memoizedProps,c=c.memoizedState;var v=s.stateNode;try{var A=So(s.type,p);l=v.getSnapshotBeforeUpdate(A,c),v.__reactInternalSnapshotBeforeUpdate=l}catch(F){Ht(s,s.return,F)}}break;case 3:(p&1024)!==0&&dn&&eE(s.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&c!==null&&(l=Y(c.memoizedProps,c.stateNode),p=s.memoizedProps,p=q(p.default,p.update),p!=="none"&&ca(c,l,p,c.memoizedState=[],!0));break;default:if((p&1024)!==0)throw Error(o(163))}if(c=s.sibling,c!==null){c.return=s.return,Hn=c;break}Hn=s.return}}function ky(i,s,l){var c=l.flags;switch(l.tag){case 0:case 11:case 15:Lr(i,l),c&4&&Ol(5,l);break;case 1:if(Lr(i,l),c&4)if(i=l.stateNode,s===null)try{i.componentDidMount()}catch(A){Ht(l,l.return,A)}else{var p=So(l.type,s.memoizedProps);s=s.memoizedState;try{i.componentDidUpdate(p,s,i.__reactInternalSnapshotBeforeUpdate)}catch(A){Ht(l,l.return,A)}}c&64&&Sy(l),c&512&&Ir(l,l.return);break;case 3:if(Lr(i,l),c&64&&(c=l.updateQueue,c!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=Xl(l.child.stateNode);break;case 1:i=l.child.stateNode}try{xc(c,i)}catch(A){Ht(l,l.return,A)}}break;case 27:hn&&s===null&&c&4&&Ay(l);case 26:case 5:if(Lr(i,l),s===null){if(c&4)gp(l);else if(c&64){i=l.type,s=l.memoizedProps,p=l.stateNode;try{TE(p,i,s,l)}catch(A){Ht(l,l.return,A)}}}c&512&&Ir(l,l.return);break;case 12:Lr(i,l);break;case 31:Lr(i,l),c&4&&Uy(i,l);break;case 13:Lr(i,l),c&4&&zy(i,l),c&64&&(c=l.memoizedState,c!==null&&(c=c.dehydrated,c!==null&&(l=qM.bind(null,l),aE(c,l))));break;case 22:if(c=l.memoizedState!==null||Bn,!c){var v=s!==null&&s.memoizedState!==null||Xt;s=Bn,p=Xt,Bn=c,(Xt=v)&&!p?(c=hn?2:0,(l.subtreeFlags&8772)!==0&&(c|=1),vr(i,l,c)):Lr(i,l),Bn=s,Xt=p}break;case 30:Lr(i,l),c&512&&Ir(l,l.return);break;case 7:c&512&&Ir(l,l.return);default:Lr(i,l)}}function Tp(i,s){if(dn)for(i=i.child;i!==null;)Dy(i,s),i=i.sibling}function Dy(i,s){if(dn)switch(i.tag){case 5:case 26:try{var l=i.stateNode;s?Bw(l):Vw(i.stateNode,i.memoizedProps)}catch(v){Ht(i,i.return,v)}Ap(i,s);break;case 6:try{var c=i.stateNode;s?Hw(c):Gw(c,i.memoizedProps),ti=!0}catch(v){Ht(i,i.return,v)}break;case 18:try{var p=i.stateNode;s?kE(p):DE(i.stateNode)}catch(v){Ht(i,i.return,v)}break;case 22:case 23:i.memoizedState===null&&Tp(i,s);break;default:Tp(i,s)}}function Ap(i,s){if(dn&&i.subtreeFlags&67108864)for(i=i.child;i!==null;){var l=i,c=s;if(dn)switch(l.tag){case 4:Dy(l,c);break;case 22:l.memoizedState===null&&Ap(l,c);break;default:Ap(l,c)}i=i.sibling}}function Fy(i){var s=i.alternate;s!==null&&(i.alternate=null,Fy(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&gw(s)),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function Ii(i,s,l){for(l=l.child;l!==null;)Rp(i,s,l),l=l.sibling}function Rp(i,s,l){if(Di&&typeof Di.onCommitFiberUnmount=="function")try{Di.onCommitFiberUnmount($l,l)}catch{}switch(l.tag){case 26:if(Qi){Xt||Xn(l,s),Ii(i,s,l),l.memoizedState?Ob(l.memoizedState):l.stateNode&&(Xt||om(l.stateNode));break}case 27:if(hn){Xt||Xn(l,s),Hl(l);var c=Pn,p=Mi;ba(l.type)&&(Pn=l.stateNode,Mi=!1),Ii(i,s,l),Gb(l.stateNode,l.type,l.memoizedProps),Pn=c,Mi=p;break}case 5:Xt||Xn(l,s),Hl(l);case 6:if(l.tag===6&&Hl(l),dn){if(c=Pn,p=Mi,Pn=null,Ii(i,s,l),Pn=c,Mi=p,Pn!==null)if(Mi)try{Ow(Pn,l.stateNode),ti=!0}catch(v){Ht(l,s,v)}else try{zw(Pn,l.stateNode),ti=!0}catch(v){Ht(l,s,v)}}else Ii(i,s,l);break;case 18:dn&&Pn!==null&&(Mi?LE(Pn,l.stateNode):NE(Pn,l.stateNode));break;case 4:dn?(c=Pn,p=Mi,Pn=l.stateNode.containerInfo,Mi=!0,Ii(i,s,l),Pn=c,Mi=p):(Dr&&Ty(l.stateNode,l,Cb()),Ii(i,s,l));break;case 0:case 11:case 14:case 15:Ls(2,l,s),Xt||Ls(4,l,s),Ii(i,s,l);break;case 1:Xt||(Xn(l,s),c=l.stateNode,typeof c.componentWillUnmount=="function"&&xy(l,s,c)),Ii(i,s,l);break;case 21:Ii(i,s,l);break;case 22:Xt=(c=Xt)||l.memoizedState!==null,Ii(i,s,l),Xt=c;break;case 30:Xn(l,s),Ii(i,s,l);break;case 7:Xt||Xn(l,s),Ii(i,s,l);break;default:Ii(i,s,l)}}function Uy(i,s){if(Yn&&s.memoizedState===null&&(i=s.alternate,i!==null&&(i=i.memoizedState,i!==null))){i=i.dehydrated;try{RE(i)}catch(l){Ht(s,s.return,l)}}}function zy(i,s){if(Yn&&s.memoizedState===null&&(i=s.alternate,i!==null&&(i=i.memoizedState,i!==null&&(i=i.dehydrated,i!==null))))try{CE(i)}catch(l){Ht(s,s.return,l)}}function UM(i){switch(i.tag){case 31:case 13:case 19:var s=i.stateNode;return s===null&&(s=i.stateNode=new Kb),s;case 22:return i=i.stateNode,s=i._retryCache,s===null&&(s=i._retryCache=new Kb),s;default:throw Error(o(435,i.tag))}}function Uc(i,s){var l=UM(i);s.forEach(function(c){if(!l.has(c)){l.add(c);var p=YM.bind(null,i,c);c.then(p,p)}})}function qn(i,s,l){var c=s.deletions;if(c!==null)for(var p=0;p<c.length;p++){var v=c[p],A=i,F=s;if(dn){var ee=F;e:for(;ee!==null;){switch(ee.tag){case 27:if(hn){if(ba(ee.type)){Pn=ee.stateNode,Mi=!1;break e}break}case 5:Pn=ee.stateNode,Mi=!1;break e;case 3:case 4:Pn=ee.stateNode.containerInfo,Mi=!0;break e}ee=ee.return}if(Pn===null)throw Error(o(160));Rp(A,F,v),Pn=null,Mi=!1}else Rp(A,F,v);A=v.alternate,A!==null&&(A.return=null),v.return=null}if(s.subtreeFlags&13886)for(s=s.child;s!==null;)Oy(s,i,l),s=s.sibling}function Oy(i,s,l){var c=i.alternate,p=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(p&4&&(c=i.updateQueue,c=c!==null?c.events:null,c!==null))for(var v=0;v<c.length;v++){var A=c[v];A.ref.impl=A.nextImpl}qn(s,i,l),ei(i),p&4&&(Ls(3,i,i.return),Ol(3,i),Ls(5,i,i.return));break;case 1:qn(s,i,l),ei(i),p&512&&(Xt||c===null||Xn(c,c.return)),p&64&&Bn&&(i=i.updateQueue,i!==null&&(s=i.callbacks,s!==null&&(p=i.shared.hiddenCallbacks,i.shared.hiddenCallbacks=p===null?s:p.concat(s))));break;case 26:if(Qi){v=yr,qn(s,i,l),ei(i),p&512&&(Xt||c===null||Xn(c,c.return)),p&4&&(l=c!==null?c.memoizedState:null,p=i.memoizedState,c===null?p===null?i.stateNode===null?i.stateNode=Bn?Bb(i.type,i.memoizedProps,s.containerInfo,i):zE(v,i.type,i.memoizedProps,i):Bn||sm(v,i.type,i.stateNode):i.stateNode=zb(v,p,i.memoizedProps):l!==p?(l===null?(s=c.stateNode,s===null||Xt||om(s)):Ob(l),p===null?Bn||sm(v,i.type,i.stateNode):zb(v,p,i.memoizedProps)):p===null&&i.stateNode!==null&&vp(i,i.memoizedProps,c.memoizedProps));break}case 27:if(hn){qn(s,i,l),ei(i),p&512&&(Xt||c===null||Xn(c,c.return)),c!==null&&p&4&&vp(i,i.memoizedProps,c.memoizedProps);break}case 5:if(v=Or,Or=!1,qn(s,i,l),Or=v,ei(i),p&512&&(Xt||c===null||Xn(c,c.return)),dn){if(i.flags&32){s=i.stateNode;try{Eb(s),ti=!0}catch(ye){Ht(i,i.return,ye)}}p&4&&i.stateNode!=null&&(s=i.memoizedProps,vp(i,s,c!==null?c.memoizedProps:s)),p&1024&&(xm=!0)}else Dr&&i.alternate!==null&&(i.alternate.stateNode=i.stateNode);break;case 6:if(qn(s,i,l),ei(i),p&4&&dn){if(i.stateNode===null)throw Error(o(162));s=i.memoizedProps,p=c!==null?c.memoizedProps:s,l=i.stateNode;try{Lw(l,p,s),ti=!0}catch(ye){Ht(i,i.return,ye)}}break;case 3:if(ti=!1,Qi?(OE(),v=yr,yr=qc(s.containerInfo),qn(s,i,l),yr=v):qn(s,i,l),ei(i),p&4){if(dn&&Yn&&c!==null&&c.memoizedState.isDehydrated)try{AE(s.containerInfo)}catch(ye){Ht(i,i.return,ye)}if(Dr){p=s.containerInfo,s=s.pendingChildren;try{Ib(p,s),ti=!0}catch(ye){Ht(i,i.return,ye)}}}xm&&(xm=!1,By(i)),ti=!1;break;case 4:c=Or,Or=Bn,v=My(),Qi?(A=yr,yr=qc(i.stateNode.containerInfo),qn(s,i,l),ei(i),yr=A):(qn(s,i,l),ei(i)),ti&&tu&&(uf=!0),ti=v,Or=c,p&4&&Dr&&Ty(i.stateNode,i,i.stateNode.pendingChildren);break;case 12:qn(s,i,l),ei(i);break;case 31:qn(s,i,l),ei(i),p&4&&(s=i.updateQueue,s!==null&&(i.updateQueue=null,Uc(i,s)));break;case 13:qn(s,i,l),ei(i),i.child.flags&8192&&i.memoizedState!==null!=(c!==null&&c.memoizedState!==null)&&(mf=Si()),p&4&&(s=i.updateQueue,s!==null&&(i.updateQueue=null,Uc(i,s)));break;case 22:v=i.memoizedState!==null,A=c!==null&&c.memoizedState!==null;var F=Bn,ee=Xt,de=Or;Bn=F||v,Or=de||v,Xt=ee||A,qn(s,i,l),Xt=ee,Or=de,Bn=F,ei(i),p&8192&&(s=i.stateNode,s._visibility=v?s._visibility&-2:s._visibility|1,!v||c===null||A||Bn||Xt||(s=hn?2:0,l=A||Xt,c=Bn,A=Xt,Bn=v||Bn,Xt=l,ks(i,s),Bn=c,Xt=A),dn&&(v||!Or)&&Tp(i,v)),p&4&&(s=i.updateQueue,s!==null&&(p=s.retryQueue,p!==null&&(s.retryQueue=null,Uc(i,p))));break;case 19:qn(s,i,l),ei(i),p&4&&(s=i.updateQueue,s!==null&&(i.updateQueue=null,Uc(i,s)));break;case 30:p&512&&(Xt||c===null||Xn(c,c.return)),p=My(),v=tu,A=(l&335544064)===l,F=i.memoizedProps,tu=A&&q(F.default,F.update)!=="none",qn(s,i,l),ei(i),A&&c!==null&&ti&&(i.flags|=4),tu=v,ti=p;break;case 21:break;case 7:p&512&&(Xt||c===null||Xn(c,c.return)),c&&c.stateNode!==null&&nE(i,c.stateNode);default:qn(s,i,l),ei(i)}}function ei(i){var s=i.flags;if(s&2){try{for(var l,c=i.return;c!==null;){if(Ey(c)){l=c;break}c=c.return}c=null;for(var p=i.return;p!==null;){if(mp(p)){var v=p.stateNode;c===null?c=[v]:c.push(v)}if(pp(p))break;p=p.return}var A=c;if(dn){if(l==null)throw Error(o(160));switch(l.tag){case 27:if(hn){var F=l.stateNode,ee=yp(i);Lc(i,ee,F,A);break}case 5:var de=l.stateNode;l.flags&32&&(Eb(de),l.flags&=-33);var ye=yp(i);Lc(i,ye,de,A);break;case 3:case 4:var Le=l.stateNode.containerInfo,He=yp(i);bp(i,He,Le,A);break;default:throw Error(o(161))}}else _p(i,A)}catch(Pt){Ht(i,i.return,Pt)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function By(i){if(i.subtreeFlags&1024)for(i=i.child;i!==null;){var s=i;By(s),s.tag===5&&s.flags&1024&&xw(s.stateNode),i=i.sibling}}function fa(i,s){if(s.subtreeFlags&9270)for(s=s.child;s!==null;)Hy(s,i),s=s.sibling;else Ly(s,!1)}function Hy(i,s){var l=i.alternate;if(l===null)Sp(i,!1);else switch(i.tag){case 3:if(Mm=Br=!1,Cy(),fa(s,i),!Br&&!uf){if(i=zr,i!==null)for(var c=0;c<i.length;c+=3)Xw(i[c],i[c+1],i[c+2]);qw(s.containerInfo),Mm=!0}zr=null;break;case 5:fa(s,i);break;case 4:c=Br,Br=!1,fa(s,i),Br&&(uf=!0),Br=c;break;case 22:i.memoizedState===null&&(l.memoizedState!==null?Sp(i,!1):fa(s,i));break;case 30:c=Br;var p=Cy();Br=!1,fa(s,i),Br&&(i.flags|=4);var v=i.memoizedProps,A=i.stateNode;s=Y(v,A),A=Y(l.memoizedProps,A);var F=q(v.default,v.update);F==="none"?l=!1:(v=l.memoizedState,l.memoizedState=null,l=i.child,xi=0,l=Ep(i,l,s,A,F,v,!0),xi!==(v===null?0:v.length)&&(i.flags|=32)),(i.flags&4)!==0&&l?(ha(i,i.memoizedProps.onUpdate),zr=p):p!==null&&(p.push.apply(p,zr),zr=p),Br=(i.flags&32)!==0?!0:c;break;default:fa(s,i)}}function Lr(i,s){if(s.subtreeFlags&8772)for(s=s.child;s!==null;)ky(i,s.alternate,s),s=s.sibling}function ks(i,s){for(i=i.child;i!==null;){var l=i,c=s;switch(l.tag){case 0:case 11:case 14:case 15:Ls(4,l,l.return),ks(l,c);break;case 1:Xn(l,l.return);var p=l.stateNode;typeof p.componentWillUnmount=="function"&&xy(l,l.return,p),ks(l,c);break;case 27:hn&&(c&2)!==0&&Gb(l.stateNode,l.type,l.memoizedProps);case 5:Xn(l,l.return),l.tag!==5&&l.tag!==27||Hl(l),ks(l,c);break;case 6:Hl(l);break;case 26:Xn(l,l.return),Qi&&(p=l.stateNode,l.memoizedState!==null||p===null||Xt||om(p)),ks(l,c);break;case 22:l.memoizedState===null&&ks(l,c);break;case 30:Xn(l,l.return),ks(l,c);break;case 7:Xn(l,l.return);default:ks(l,c)}i=i.sibling}}function vr(i,s,l){for(l=(s.subtreeFlags&8772)!==0?l:l&-2,s=s.child;s!==null;){var c=s.alternate,p=i,v=s,A=v.flags,F=(l&1)!==0;switch(v.tag){case 0:case 11:case 15:vr(p,v,l),Ol(4,v);break;case 1:if(vr(p,v,l),c=v,p=c.stateNode,typeof p.componentDidMount=="function")try{p.componentDidMount()}catch(ye){Ht(c,c.return,ye)}if(c=v,p=c.updateQueue,p!==null){var ee=c.stateNode;try{var de=p.shared.hiddenCallbacks;if(de!==null)for(p.shared.hiddenCallbacks=null,p=0;p<de.length;p++)Sc(de[p],ee)}catch(ye){Ht(c,c.return,ye)}}F&&A&64&&Sy(v),Ir(v,v.return);break;case 27:hn&&(l&2)!==0&&Ay(v);case 5:v.tag!==5&&v.tag!==27||wy(v),vr(p,v,l),F&&c===null&&A&4&&gp(v),Ir(v,v.return);break;case 6:wy(v);break;case 26:Qi&&(ee=v.stateNode,v.memoizedState!==null||ee===null||Bn||sm(qc(ee.ownerDocument),v.type,ee)),vr(p,v,l),F&&c===null&&A&4&&gp(v),Ir(v,v.return);break;case 12:vr(p,v,l);break;case 31:vr(p,v,l),F&&A&4&&Uy(p,v);break;case 13:vr(p,v,l),F&&A&4&&zy(p,v);break;case 22:v.memoizedState===null&&vr(p,v,l),Ir(v,v.return);break;case 30:vr(p,v,l),Ir(v,v.return);break;case 7:Ir(v,v.return);default:vr(p,v,l)}s=s.sibling}}function Cp(i,s){var l=null;i!==null&&i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),i=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(i=s.memoizedState.cachePool.pool),i!==l&&(i!=null&&i.refCount++,l!=null&&it(l))}function Pp(i,s){i=null,s.alternate!==null&&(i=s.alternate.memoizedState.cache),s=s.memoizedState.cache,s!==i&&(s.refCount++,i!=null&&it(i))}function Ji(i,s,l,c){var p=(l&335544064)===l;if(s.subtreeFlags&(p?10262:10256))for(s=s.child;s!==null;)Vy(i,s,l,c),s=s.sibling;else p&&Ny(s)}function Vy(i,s,l,c){var p=(l&335544064)===l;p&&s.alternate===null&&s.return!==null&&s.return.alternate!==null&&Dc(s);var v=s.flags;switch(s.tag){case 0:case 11:case 15:Ji(i,s,l,c),v&2048&&Ol(9,s);break;case 1:Ji(i,s,l,c);break;case 3:Ji(i,s,l,c),p&&dn&&Mm&&Yw(i.containerInfo),v&2048&&(i=null,s.alternate!==null&&(i=s.alternate.memoizedState.cache),s=s.memoizedState.cache,s!==i&&(s.refCount++,i!=null&&it(i)));break;case 12:if(v&2048){Ji(i,s,l,c),i=s.stateNode;try{var A=s.memoizedProps,F=A.id,ee=A.onPostCommit;typeof ee=="function"&&ee(F,s.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(de){Ht(s,s.return,de)}}else Ji(i,s,l,c);break;case 31:Ji(i,s,l,c);break;case 13:Ji(i,s,l,c);break;case 23:break;case 22:A=s.stateNode,F=s.alternate,s.memoizedState!==null?(p&&F!==null&&F.memoizedState===null&&Dc(F),A._visibility&2?Ji(i,s,l,c):Vl(i,s)):(p&&F!==null&&F.memoizedState!==null&&Dc(s),A._visibility&2?Ji(i,s,l,c):(A._visibility|=2,da(i,s,l,c,(s.subtreeFlags&10256)!==0||!1))),v&2048&&Cp(F,s);break;case 24:Ji(i,s,l,c),v&2048&&Pp(s.alternate,s);break;case 30:p&&(p=s.alternate,p!==null&&(Nr(p.child,!0),Nr(s.child,!0))),Ji(i,s,l,c);break;default:Ji(i,s,l,c)}}function da(i,s,l,c,p){for(p=p&&((s.subtreeFlags&10256)!==0||!1),s=s.child;s!==null;){var v=i,A=s,F=l,ee=c,de=A.flags;switch(A.tag){case 0:case 11:case 15:da(v,A,F,ee,p),Ol(8,A);break;case 23:break;case 22:var ye=A.stateNode;A.memoizedState!==null?ye._visibility&2?da(v,A,F,ee,p):Vl(v,A):(ye._visibility|=2,da(v,A,F,ee,p)),p&&de&2048&&Cp(A.alternate,A);break;case 24:da(v,A,F,ee,p),p&&de&2048&&Pp(A.alternate,A);break;default:da(v,A,F,ee,p)}s=s.sibling}}function Vl(i,s){if(s.subtreeFlags&10256)for(s=s.child;s!==null;){var l=i,c=s,p=c.flags;switch(c.tag){case 22:Vl(l,c),p&2048&&Cp(c.alternate,c);break;case 24:Vl(l,c),p&2048&&Pp(c.alternate,c);break;default:Vl(l,c)}s=s.sibling}}function Ds(i,s,l){if(i.subtreeFlags&Io)for(i=i.child;i!==null;)Gy(i,s,l),i=i.sibling}function Gy(i,s,l){switch(i.tag){case 26:if(Ds(i,s,l),i.flags&Io)if(i.memoizedState!==null)HE(l,yr,i.memoizedState,i.memoizedProps);else{var c=i.stateNode,p=i.type;i=i.memoizedProps,((s&335544128)===s||tm(p,i))&&wb(l,c,p,i)}break;case 5:Ds(i,s,l),i.flags&Io&&(c=i.stateNode,p=i.type,i=i.memoizedProps,((s&335544128)===s||tm(p,i))&&wb(l,c,p,i));break;case 3:case 4:Qi?(c=yr,yr=qc(i.stateNode.containerInfo),Ds(i,s,l),yr=c):Ds(i,s,l);break;case 22:i.memoizedState===null&&(c=i.alternate,c!==null&&c.memoizedState!==null?(c=Io,Io=16777216,Ds(i,s,l),Io=c):Ds(i,s,l));break;case 30:(i.flags&Io)!==0&&(c=i.memoizedProps.name,c!=null&&c!=="auto"&&(p=i.stateNode,p.paired=null,Ui===null&&(Ui=new Map),Ui.set(c,p))),Ds(i,s,l);break;default:Ds(i,s,l)}}function Wy(i){var s=i.alternate;if(s!==null&&(i=s.child,i!==null)){s.child=null;do s=i.sibling,i.sibling=null,i=s;while(i!==null)}}function Gl(i){var s=i.deletions;if((i.flags&16)!==0){if(s!==null)for(var l=0;l<s.length;l++){var c=s[l];Hn=c,qy(c,i)}Wy(i)}if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Xy(i),i=i.sibling}function Xy(i){switch(i.tag){case 0:case 11:case 15:Gl(i),i.flags&2048&&Ls(9,i,i.return);break;case 3:Gl(i);break;case 12:Gl(i);break;case 22:var s=i.stateNode;i.memoizedState!==null&&s._visibility&2&&(i.return===null||i.return.tag!==13)?(s._visibility&=-3,zc(i)):Gl(i);break;default:Gl(i)}}function zc(i){var s=i.deletions;if((i.flags&16)!==0){if(s!==null)for(var l=0;l<s.length;l++){var c=s[l];Hn=c,qy(c,i)}Wy(i)}for(i=i.child;i!==null;){switch(s=i,s.tag){case 0:case 11:case 15:Ls(8,s,s.return),zc(s);break;case 22:l=s.stateNode,l._visibility&2&&(l._visibility&=-3,zc(s));break;default:zc(s)}i=i.sibling}}function qy(i,s){for(;Hn!==null;){var l=Hn;switch(l.tag){case 0:case 11:case 15:Ls(8,l,s);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var c=l.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:it(l.memoizedState.cache)}if(c=l.child,c!==null)c.return=l,Hn=c;else e:for(l=i;Hn!==null;){c=Hn;var p=c.sibling,v=c.return;if(Fy(c),c===l){Hn=null;break e}if(p!==null){p.return=v,Hn=p;break e}Hn=v}}}function Ip(i){var s=dw(i);if(s!=null){if(typeof s.memoizedProps["data-testname"]!="string")throw Error(o(364));return s}if(i=Ew(i),i===null)throw Error(o(362));return i.stateNode.current}function Np(i,s){var l=i.tag;switch(s.$$typeof){case cf:if(i.type===s.value)return!0;break;case ff:e:{for(s=s.value,i=[i,0],l=0;l<i.length;){var c=i[l++],p=c.tag,v=i[l++],A=s[v];if(p!==5&&p!==26&&p!==27||!Yl(c)){for(;A!=null&&Np(c,A);)v++,A=s[v];if(v===s.length){s=!0;break e}else for(c=c.child;c!==null;)i.push(c,v),c=c.sibling}}s=!1}return s;case df:if((l===5||l===26||l===27)&&Rw(i.stateNode,s.value))return!0;break;case pf:if((l===5||l===6||l===26||l===27)&&(i=Aw(i),i!==null&&0<=i.indexOf(s.value)))return!0;break;case hf:if((l===5||l===26||l===27)&&(i=i.memoizedProps["data-testname"],typeof i=="string"&&i.toLowerCase()===s.value.toLowerCase()))return!0;break;default:throw Error(o(365))}return!1}function Lp(i){switch(i.$$typeof){case cf:return"<"+(g(i.value)||"Unknown")+">";case ff:return":has("+(Lp(i)||"")+")";case df:return'[role="'+i.value+'"]';case pf:return'"'+i.value+'"';case hf:return'[data-testname="'+i.value+'"]';default:throw Error(o(365))}}function Yy(i,s){var l=[];i=[i,0];for(var c=0;c<i.length;){var p=i[c++],v=p.tag,A=i[c++],F=s[A];if(v!==5&&v!==26&&v!==27||!Yl(p)){for(;F!=null&&Np(p,F);)A++,F=s[A];if(A===s.length)l.push(p);else for(p=p.child;p!==null;)i.push(p,A),p=p.sibling}}return l}function kp(i,s){if(!ql)throw Error(o(363));i=Ip(i),i=Yy(i,s),s=[],i=Array.from(i);for(var l=0;l<i.length;){var c=i[l++],p=c.tag;if(p===5||p===26||p===27)Yl(c)||s.push(c.stateNode);else for(c=c.child;c!==null;)i.push(c),c=c.sibling}return s}function Ni(){return(Lt&2)!==0&&Ft!==0?Ft&-Ft:st.T!==null?le():pw()}function $y(){if(Oi===0)if((Ft&536870912)===0||Rt){var i=$c;$c<<=1,($c&3932160)===0&&($c=262144),Oi=i}else Oi=536870912;return i=jn.current,i!==null&&(i.flags|=32),Oi}function ha(i,s){if(s!=null){var l=i.stateNode,c=l.ref;c===null&&(c=l.ref=Ab(Y(i.memoizedProps,l))),Da===null&&(Da=[]),Da.push(s.bind(null,c))}}function _i(i,s,l){(i===Kt&&($t===2||$t===9)||i.cancelPendingCommit!==null)&&(pa(i,0),Fs(i,Ft,Oi,!1)),E(i,l),((Lt&2)===0||i!==Kt)&&(i===Kt&&((Lt&2)===0&&(No|=l),_n===4&&Fs(i,Ft,Oi,!1)),me(i))}function jy(i,s,l){if((Lt&6)!==0)throw Error(o(327));var c=!l&&(s&127)===0&&(s&i.expiredLanes)===0||M(i,s),p=c?BM(i,s):Fp(i,s,!0),v=c;do{if(p===0){Na&&!c&&Fs(i,s,0,!1);break}else{if(l=i.current.alternate,v&&!zM(l)){p=Fp(i,s,!1),v=!1;continue}if(p===2){if(v=s,i.errorRecoveryDisabledLanes&v)var A=0;else A=i.pendingLanes&-536870913,A=A!==0?A:A&536870912?536870912:0;if(A!==0){s=A;e:{var F=i;p=iu;var ee=Yn&&F.current.memoizedState.isDehydrated;if(ee&&(pa(F,A).flags|=256),A=Fp(F,A,!1),A!==2&&A!==6){if(wm&&!ee){F.errorRecoveryDisabledLanes|=v,No|=v,p=4;break e}v=wi,wi=p,v!==null&&(wi===null?wi=v:wi.push.apply(wi,v))}p=A}if(v=!1,p!==2)continue}}if(p===1){pa(i,0),Fs(i,s,0,!0);break}e:{switch(c=i,v=p,v){case 0:case 1:throw Error(o(345));case 4:if((s&4194048)!==s&&(s&62914560)!==s)break;case 6:Fs(c,s,Oi,!Gs);break e;case 2:wi=null;break;case 3:case 5:break;default:throw Error(o(329))}if((s&62914560)===s&&(p=mf+300-Si(),10<p)){if(Fs(c,s,Oi,!Gs),S(c,0,!0)!==0)break e;Hr=s,c.timeoutHandle=cw(Zy.bind(null,c,l,wi,gf,Tm,s,Oi,No,La,Gs,v,"Throttled",-0,0),p);break e}Zy(c,l,wi,gf,Tm,s,Oi,No,La,Gs,v,null,-0,0)}}break}while(!0);me(i)}function Zy(i,s,l,c,p,v,A,F,ee,de,ye,Le,He,Pt){i.timeoutHandle=Mo;var zt=s.subtreeFlags,qs=(v&335544064)===v;if(Le=null,(qs||zt&8192||(zt&16785408)===16785408)&&(Le=bw(),Ui=null,Gy(s,v,Le),qs&&_w(Le,i.containerInfo),zt=(v&62914560)===v?mf-Si():(v&4194048)===v?e_-Si():0,zt=Sw(Le,zt),zt!==null)){Hr=v,i.cancelPendingCommit=zt(sb.bind(null,i,s,v,l,c,p,A,F,ee,de,ye,Le,null,He,Pt)),Fs(i,v,A,!de);return}sb(i,s,v,l,c,p,A,F,ee,de,ye,Le)}function zM(i){for(var s=i;;){var l=s.tag;if((l===0||l===11||l===15)&&s.flags&16384&&(l=s.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var c=0;c<l.length;c++){var p=l[c],v=p.getSnapshot;p=p.value;try{if(!Fi(v(),p))return!1}catch{return!1}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Fs(i,s,l,c){s=I(i,s),s&=~Em,s&=~No,i.suspendedLanes|=s,i.pingedLanes&=~s,c&&(i.warmLanes|=s),c=i.expirationTimes;for(var p=s;0<p;){var v=31-ki(p),A=1<<v;c[v]=-1,p&=~A}l!==0&&H(i,l,s)}function Jy(){return(Lt&6)===0?(ue(0,!1),!1):!0}function Dp(){if(kt!==null){if($t===0)var i=kt.return;else i=kt,ls=wo=null,qe(i),Ra=null,Kl=0,i=kt;for(;i!==null;)_y(i.alternate,i),i=i.return;kt=null}}function pa(i,s){var l=i.timeoutHandle;return l!==Mo&&(i.timeoutHandle=Mo,fw(l)),l=i.cancelPendingCommit,l!==null&&(i.cancelPendingCommit=null,l()),Hr=0,Dp(),Kt=i,kt=l=rs(i.current,null),Ft=s,$t=0,zi=null,Gs=!1,Na=M(i,s),wm=!1,La=Oi=Em=No=Ws=_n=0,wi=iu=null,Tm=!1,cs=I(i,s),go(),l}function Qy(i,s){St=null,st.H=af,s===Aa||s===tf?(s=Bt(),$t=3):s===gm?(s=Bt(),$t=4):$t=s===_m?8:s!==null&&typeof s=="object"&&typeof s.then=="function"?6:1,zi=s,kt===null&&(_n=1,Tc(i,Ye(s,i.current)))}function Ky(){var i=jn.current;return i===null?!0:(Ft&4194048)===Ft?fi===null:(Ft&62914560)===Ft||(Ft&536870912)!==0?i===fi:!1}function eb(){var i=st.H;return st.H=af,i===null?af:i}function tb(){var i=st.A;return st.A=rT,i}function Oc(){_n=4,Gs||(Ft&4194048)!==Ft&&jn.current!==null||(Na=!0),(Ws&134217727)===0&&(No&134217727)===0||Kt===null||Fs(Kt,Ft,Oi,!1)}function Fp(i,s,l){var c=Lt;Lt|=2;var p=eb(),v=tb();(Kt!==i||Ft!==s)&&(gf=null,pa(i,s)),s=!1;var A=_n;e:do try{if($t!==0&&kt!==null){var F=kt,ee=zi;switch($t){case 8:Dp(),A=6;break e;case 3:case 2:case 9:case 6:jn.current===null&&(s=!0);var de=$t;if($t=0,zi=null,ma(i,F,ee,de),l&&Na){A=0;break e}break;default:de=$t,$t=0,zi=null,ma(i,F,ee,de)}}OM(),A=_n;break}catch(ye){Qy(i,ye)}while(!0);return s&&i.shellSuspendCounter++,ls=wo=null,Lt=c,st.H=p,st.A=v,kt===null&&(Kt=null,Ft=0,go()),A}function OM(){for(;kt!==null;)nb(kt)}function BM(i,s){var l=Lt;Lt|=2;var c=eb(),p=tb();Kt!==i||Ft!==s?(gf=null,ru=Si()+500,pa(i,s)):Na=M(i,s);e:do try{if($t!==0&&kt!==null){s=kt;var v=zi;t:switch($t){case 1:$t=0,zi=null,ma(i,s,v,1);break;case 2:case 9:if(tt(v)){$t=0,zi=null,ib(s);break}s=function(){$t!==2&&$t!==9||Kt!==i||($t=7),me(i)},v.then(s,s);break e;case 3:$t=7;break e;case 4:$t=5;break e;case 7:tt(v)?($t=0,zi=null,ib(s)):($t=0,zi=null,ma(i,s,v,7));break;case 5:var A=null;switch(kt.tag){case 26:A=kt.memoizedState;case 5:case 27:var F=kt,ee=F.type,de=F.pendingProps;if(A?Hb(A):Mb(F.stateNode,ee,de)){$t=0,zi=null;var ye=F.sibling;if(ye!==null)kt=ye;else{var Le=F.return;Le!==null?(kt=Le,Bc(Le)):kt=null}break t}}$t=0,zi=null,ma(i,s,v,5);break;case 6:$t=0,zi=null,ma(i,s,v,6);break;case 8:Dp(),_n=6;break e;default:throw Error(o(462))}}HM();break}catch(He){Qy(i,He)}while(!0);return ls=wo=null,st.H=c,st.A=p,Lt=l,kt!==null?0:(Kt=null,Ft=0,go(),_n)}function HM(){for(;kt!==null&&!XE();)nb(kt)}function nb(i){var s=my(i.alternate,i,cs);i.memoizedProps=i.pendingProps,s===null?Bc(i):kt=s}function ib(i){var s=i,l=s.alternate;switch(s.tag){case 15:case 0:s=ly(l,s,s.pendingProps,s.type,void 0,Ft);break;case 11:s=ly(l,s,s.pendingProps,s.type.render,s.ref,Ft);break;case 5:qe(s);var c=s;Yn&&c===On&&(Rt?(Me(c),c.tag===5&&c.stateNode!=null&&(ln=c.stateNode)):(Me(c),Rt=!0));default:_y(l,s),s=kt=ub(s,cs),s=my(l,s,cs)}i.memoizedProps=i.pendingProps,s===null?Bc(i):kt=s}function ma(i,s,l,c){ls=wo=null,qe(s),Ra=null,Kl=0;var p=s.return;try{if(PM(i,p,s,l,Ft)){_n=1,Tc(i,Ye(l,i.current)),kt=null;return}}catch(v){if(p!==null)throw kt=p,v;_n=1,Tc(i,Ye(l,i.current)),kt=null;return}s.flags&32768?(Rt||c===1?i=!0:Na||(Ft&536870912)!==0?i=!1:(Gs=i=!0,(c===2||c===9||c===3||c===6)&&(c=jn.current,c!==null&&c.tag===13&&(c.flags|=16384))),rb(s,i)):Bc(s)}function Bc(i){var s=i;do{if((s.flags&32768)!==0){rb(s,Gs);return}i=s.return;var l=kM(s.alternate,s,cs);if(l!==null){kt=l;return}if(s=s.sibling,s!==null){kt=s;return}kt=s=i}while(s!==null);_n===0&&(_n=5)}function rb(i,s){do{var l=DM(i.alternate,i);if(l!==null){l.flags&=32767,kt=l;return}if(l=i.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!s&&(i=i.sibling,i!==null)){kt=i;return}kt=i=l}while(i!==null);_n=6,kt=null}function sb(i,s,l,c,p,v,A,F,ee,de,ye,Le){i.cancelPendingCommit=null;do Wl();while(mn!==0);if((Lt&6)!==0)throw Error(o(327));if(s!==null){if(s===i.current)throw Error(o(177));i===Kt&&(kt=Kt=null,Ft=0),Lo=s,br=i,Hr=l,Rm=p,t_=c,VM(i,s,l,A,F,ee,Le)}}function VM(i,s,l,c,p,v,A){var F=s.lanes|s.childLanes;if(Am=F,F|=vm,P(i,l,F,c,p,v),Da=null,(l&335544064)===l?(Fa=R(i),c=10262):(Fa=null,c=10256),(s.subtreeFlags&c)!==0||(s.flags&c)!==0?(i.callbackNode=null,i.callbackPriority=0,$M(um,function(){return Bp(),null})):(i.callbackNode=null,i.callbackPriority=0),lf=!1,c=(s.flags&13878)!==0,(s.subtreeFlags&13878)!==0||c){c=st.T,st.T=null,p=os(),zn(2),v=Lt,Lt|=4;try{FM(i,s,l)}finally{Lt=v,zn(p),st.T=c}}mn=1,lf?ka=Jw(A,i.containerInfo,Fa,Up,zp,WM,Op,Bp,GM,null,null):(Up(),zp(),Op())}function GM(i){if(mn!==0){var s=br.onRecoverableError;s(i,{componentStack:null})}}function WM(){mn===3&&(mn=0,Hy(Lo,br),mn=4)}function Up(){if(mn===1){mn=0;var i=br,s=Lo,l=Hr,c=(s.flags&13878)!==0;if((s.subtreeFlags&13878)!==0||c){c=st.T,st.T=null;var p=os();zn(2);var v=Lt;Lt|=4;try{tu=uf=!1,Oy(s,i,l),lw(i.containerInfo)}finally{Lt=v,zn(p),st.T=c}}i.current=s,mn=2}}function zp(){if(mn===2){mn=0;var i=br,s=Lo,l=(s.flags&8772)!==0;if((s.subtreeFlags&8772)!==0||l){l=st.T,st.T=null;var c=os();zn(2);var p=Lt;Lt|=4;try{ky(i,s.alternate,s)}finally{Lt=p,zn(c),st.T=l}}mn=3}}function Op(){if(mn===4||mn===3){mn=0;var i=ka;ka=null,qE();var s=br,l=Lo,c=Hr,p=t_,v=(c&335544064)===c?10262:10256;if((l.subtreeFlags&v)!==0||(l.flags&v)!==0?mn=5:(mn=0,Lo=br=null,ob(s,s.pendingLanes)),v=s.pendingLanes,v===0&&(Xs=null),J(c),l=l.stateNode,Di&&typeof Di.onCommitFiberRoot=="function")try{Di.onCommitFiberRoot($l,l,void 0,(l.current.flags&128)===128)}catch{}if(p!==null){l=st.T,v=os(),zn(2),st.T=null;try{for(var A=s.onRecoverableError,F=0;F<p.length;F++){var ee=p[F];A(ee.value,{componentStack:ee.stack})}}finally{st.T=l,zn(v)}}if(p=Da,A=Fa,Fa=null,p!==null&&(Da=null,A===null&&(A=[]),i!==null))for(ee=0;ee<p.length;ee++)l=(0,p[ee])(A),l!==void 0&&Kw(i,l);(Hr&3)!==0&&Wl(),me(s),v=s.pendingLanes,(c&261930)!==0&&(v&42)!==0?s===vf?su++:(su=0,vf=s):(su=0,vf=null),Yn&&IE(),ue(0,!1)}}function ob(i,s){(i.pooledCacheLanes&=s)===0&&(s=i.pooledCache,s!=null&&(i.pooledCache=null,it(s)))}function Wl(){return ka!==null&&(Qw(ka),ka=null),Up(),zp(),Op(),Bp()}function Bp(){if(mn!==5)return!1;var i=br,s=Am;Am=0;var l=J(Hr),c=32>l?32:l;l=st.T;var p=os();try{zn(c),st.T=null,c=Rm,Rm=null;var v=br,A=Hr;if(mn=0,Lo=br=null,Hr=0,(Lt&6)!==0)throw Error(o(331));var F=Lt;if(Lt|=4,Xy(v.current),Vy(v,v.current,A,c),Lt=F,ue(0,!1),Di&&typeof Di.onPostCommitFiberRoot=="function")try{Di.onPostCommitFiberRoot($l,v)}catch{}return!0}finally{zn(p),st.T=l,ob(i,s)}}function ab(i,s,l){s=Ye(l,s),s=ip(i.stateNode,s,2),i=bi(i,s,2),i!==null&&(E(i,2),me(i))}function Ht(i,s,l){if(i.tag===3)ab(i,i,l);else for(;s!==null;){if(s.tag===3){ab(s,i,l);break}else if(s.tag===1){var c=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Xs===null||!Xs.has(c))){i=Ye(l,i),l=ey(2),c=bi(s,l,2),c!==null&&(ty(l,c,s,i),E(c,2),me(c));break}}s=s.return}}function Hp(i,s,l){var c=i.pingCache;if(c===null){c=i.pingCache=new sT;var p=new Set;c.set(s,p)}else p=c.get(s),p===void 0&&(p=new Set,c.set(s,p));p.has(l)||(wm=!0,p.add(l),i=XM.bind(null,i,s,l),s.then(i,i))}function XM(i,s,l){var c=i.pingCache;c!==null&&c.delete(s),i.pingedLanes|=i.suspendedLanes&l,i.warmLanes&=~l,Kt===i&&(Ft&l)===l&&((_n===4||_n===3&&(Ft&62914560)===Ft&&300>Si()-mf)&&(Lt&2)===0?pa(i,0):Em|=l,La===Ft&&(La=0)),me(i)}function lb(i,s){s===0&&(s=L()),i=pr(i,s),i!==null&&(E(i,s),me(i))}function qM(i){var s=i.memoizedState,l=0;s!==null&&(l=s.retryLane),lb(i,l)}function YM(i,s){var l=0;switch(i.tag){case 31:case 13:var c=i.stateNode,p=i.memoizedState;p!==null&&(l=p.retryLane);break;case 19:c=i.stateNode;break;case 22:c=i.stateNode._retryCache;break;default:throw Error(o(314))}c!==null&&c.delete(s),lb(i,l)}function $M(i,s){return Zc(i,s)}function jM(i,s,l,c){this.tag=i,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vp(i){return i=i.prototype,!(!i||!i.isReactComponent)}function rs(i,s){var l=i.alternate;return l===null?(l=t(i.tag,s,i.key,i.mode),l.elementType=i.elementType,l.type=i.type,l.stateNode=i.stateNode,l.alternate=i,i.alternate=l):(l.pendingProps=s,l.type=i.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=i.flags&1206910976,l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,s=i.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=i.sibling,l.index=i.index,l.ref=i.ref,l.refCleanup=i.refCleanup,l}function ub(i,s){i.flags&=1206910978;var l=i.alternate;return l===null?(i.childLanes=0,i.lanes=s,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,s=l.dependencies,i.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext}),i}function Hc(i,s,l,c,p,v){var A=0;if(c=i,typeof c=="function")Vp(c)&&(A=1);else if(typeof c=="string")A=Qi&&hn?Fb(i,l,$n.current)?26:Wb(i)?27:5:Qi?Fb(i,l,$n.current)?26:5:hn&&Wb(i)?27:5;else e:switch(c){case Qp:return i=t(31,l,s,p),i.elementType=Qp,i.lanes=v,i;case va:return xo(l.children,p,v,s);case gb:A=8,p|=24;break;case Yp:return i=t(12,l,s,p|2),i.elementType=Yp,i.lanes=v,i;case jp:return i=t(13,l,s,p),i.elementType=jp,i.lanes=v,i;case Zp:return i=t(19,l,s,p),i.elementType=Zp,i.lanes=v,i;case KM:case Kp:return i=p|32,i=t(30,l,s,i),i.elementType=Kp,i.lanes=v,i.stateNode={autoName:null,paired:null,clones:null,ref:null},i;default:if(typeof c=="object"&&c!==null)switch(c.$$typeof){case ss:A=10;break e;case vb:A=9;break e;case $p:A=11;break e;case Jp:A=14;break e;case Us:A=16,c=null;break e}A=29,l=Error(o(130,i===null?"null":typeof i,"")),c=null}return s=t(A,l,s,p),s.elementType=i,s.type=c,s.lanes=v,s}function xo(i,s,l,c){return i=t(7,i,c,s),i.lanes=l,i}function Gp(i,s,l){return i=t(6,i,null,s),i.lanes=l,i}function cb(i){var s=t(18,null,null,0);return s.stateNode=i,s}function Wp(i,s,l){return s=t(4,i.children!==null?i.children:[],i.key,s),s.lanes=l,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function ZM(i,s,l,c,p,v,A,F,ee){this.tag=1,this.containerInfo=i,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=Mo,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=N(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=N(0),this.hiddenUpdates=N(null),this.identifierPrefix=c,this.onUncaughtError=p,this.onCaughtError=v,this.onRecoverableError=A,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=ee,this.transitionTypes=null,this.incompleteTransitions=new Map}function fb(i,s,l,c,p,v,A,F,ee,de,ye,Le){return i=new ZM(i,s,l,A,ee,de,ye,Le,F),s=1,v===!0&&(s|=24),v=t(3,null,null,s),i.current=v,v.stateNode=i,s=et(),s.refCount++,i.pooledCache=s,s.refCount++,v.memoizedState={element:c,isDehydrated:l,cache:s},Is(v),i}function db(i){return i?(i=Sa,i):Sa}function hb(i){var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(o(188)):(i=Object.keys(i).join(","),Error(o(268,i)));return i=f(s),i=i!==null?d(i):null,i===null?null:Xl(i.stateNode)}function pb(i,s,l,c,p,v){p=db(p),c.context===null?c.context=p:c.pendingContext=p,c=mr(s),c.payload={element:l},v=v===void 0?null:v,v!==null&&(c.callback=v),l=bi(i,c,s),l!==null&&(_i(l,i,s),bo(l,i,s))}function mb(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var l=i.retryLane;i.retryLane=l!==0&&l<s?l:s}}function Xp(i,s){mb(i,s),(i=i.alternate)&&mb(i,s)}var Nt={},JM=R1.default,Li=Kn.default,qp=Object.assign,QM=Symbol.for("react.element"),Vc=Symbol.for("react.transitional.element"),ga=Symbol.for("react.portal"),va=Symbol.for("react.fragment"),gb=Symbol.for("react.strict_mode"),Yp=Symbol.for("react.profiler"),vb=Symbol.for("react.consumer"),ss=Symbol.for("react.context"),$p=Symbol.for("react.forward_ref"),jp=Symbol.for("react.suspense"),Zp=Symbol.for("react.suspense_list"),Jp=Symbol.for("react.memo"),Us=Symbol.for("react.lazy"),Qp=Symbol.for("react.activity"),KM=Symbol.for("react.legacy_hidden"),ew=Symbol.for("react.memo_cache_sentinel"),Kp=Symbol.for("react.view_transition"),tw=Symbol.for("react.recoverable"),yb=Symbol.iterator,bb=Symbol.for("react.optimistic_key"),nw=Symbol.for("react.client.reference"),Gc=Array.isArray,st=JM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,iw=e.rendererVersion,rw=e.rendererPackageName,_b=e.extraDevToolsConfig,Xl=e.getPublicInstance,sw=e.getRootHostContext,ow=e.getChildHostContext,aw=e.prepareForCommit,lw=e.resetAfterCommit,uw=e.createInstance;e.cloneMutableInstance;var em=e.appendInitialChild,Sb=e.finalizeInitialChildren,Wc=e.shouldSetTextContent,xb=e.createTextInstance;e.cloneMutableTextInstance;var cw=e.scheduleTimeout,fw=e.cancelTimeout,Mo=e.noTimeout,kr=e.isPrimaryRenderer;e.warnsIfNotActing;var dn=e.supportsMutation,Dr=e.supportsPersistence,Yn=e.supportsHydration,dw=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var hw=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var zn=e.setCurrentUpdatePriority,os=e.getCurrentUpdatePriority,pw=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var mw=e.shouldAttemptEagerTransition,gw=e.detachDeletedInstance;e.requestPostPaintCallback;var vw=e.maySuspendCommit,yw=e.maySuspendCommitOnUpdate,tm=e.maySuspendCommitInSyncRender,Mb=e.preloadInstance,bw=e.startSuspendingCommit,wb=e.suspendInstance,_w=e.suspendOnActiveViewTransition,Sw=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var ya=e.NotPendingTransition,as=e.HostTransitionContext,xw=e.resetFormInstance;e.bindToConsole;var Mw=e.supportsMicrotasks,ww=e.scheduleMicrotask,ql=e.supportsTestSelectors,Ew=e.findFiberRoot,Tw=e.getBoundingRect,Aw=e.getTextContent,Yl=e.isHiddenSubtree,Rw=e.matchAccessibilityRole,Cw=e.setFocusIfFocusable,Pw=e.setupIntersectionObserver,Iw=e.appendChild,Nw=e.appendChildToContainer,Lw=e.commitTextUpdate,kw=e.commitMount,Dw=e.commitUpdate,Fw=e.insertBefore,Uw=e.insertInContainerBefore,zw=e.removeChild,Ow=e.removeChildFromContainer,Eb=e.resetTextContent,Bw=e.hideInstance,Hw=e.hideTextInstance,Vw=e.unhideInstance,Gw=e.unhideTextInstance,Tb=e.applyViewTransitionName,Ww=e.restoreViewTransitionName,Xw=e.cancelViewTransitionName,qw=e.cancelRootViewTransitionName,Yw=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var nm=e.measureInstance,$w=e.measureClonedInstance,Xc=e.wasInstanceInViewport,jw=e.hasInstanceChanged,Zw=e.hasInstanceAffectedParent,Jw=e.startViewTransition;e.startGestureTransition;var Qw=e.stopViewTransition,Kw=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var Ab=e.createViewTransitionInstance,eE=e.clearContainer,tE=e.createFragmentInstance,nE=e.updateFragmentInstanceFiber,Rb=e.commitNewChildToFragmentInstance,iE=e.deleteChildFromFragmentInstance,rE=e.cloneInstance,Cb=e.createContainerChildSet,Pb=e.appendChildToContainerChildSet,sE=e.finalizeContainerChildren,Ib=e.replaceContainerChildren,Nb=e.cloneHiddenInstance,Lb=e.cloneHiddenTextInstance,im=e.isSuspenseInstancePending,rm=e.isSuspenseInstanceFallback,oE=e.getSuspenseInstanceFallbackErrorDetails,aE=e.registerSuspenseInstanceRetry,lE=e.canHydrateFormStateMarker,uE=e.isFormStateMarkerMatching,kb=e.getNextHydratableSibling,cE=e.getNextHydratableSiblingAfterSingleton,fE=e.getFirstHydratableChild,dE=e.getFirstHydratableChildWithinContainer,hE=e.getFirstHydratableChildWithinActivityInstance,pE=e.getFirstHydratableChildWithinSuspenseInstance,mE=e.getFirstHydratableChildWithinSingleton,gE=e.canHydrateInstance,vE=e.canHydrateTextInstance,yE=e.canHydrateActivityInstance,bE=e.canHydrateSuspenseInstance,_E=e.hydrateInstance,SE=e.hydrateTextInstance,xE=e.hydrateActivityInstance,ME=e.hydrateSuspenseInstance,wE=e.getNextHydratableInstanceAfterActivityInstance,EE=e.getNextHydratableInstanceAfterSuspenseInstance,TE=e.commitHydratedInstance,AE=e.commitHydratedContainer,RE=e.commitHydratedActivityInstance,CE=e.commitHydratedSuspenseInstance,PE=e.finalizeHydratedChildren,IE=e.flushHydrationEvents;e.clearActivityBoundary;var NE=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var LE=e.clearSuspenseBoundaryFromContainer,kE=e.hideDehydratedBoundary,DE=e.unhideDehydratedBoundary,Db=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var FE=e.validateHydratableInstance,UE=e.validateHydratableTextInstance,Qi=e.supportsResources,Fb=e.isHostHoistableType,qc=e.getHoistableRoot,Ub=e.getResource,zb=e.acquireResource,Ob=e.releaseResource,zE=e.hydrateHoistable,sm=e.mountHoistable,om=e.unmountHoistable,Bb=e.createHoistableInstance,OE=e.prepareToCommitHoistables,BE=e.mayResourceSuspendCommit,Hb=e.preloadResource,HE=e.suspendResource,hn=e.supportsSingletons,Vb=e.resolveSingletonInstance,VE=e.acquireSingletonInstance,Gb=e.releaseSingletonInstance,Wb=e.isHostSingletonType,ba=e.isSingletonScope,am=[],_a=-1,Sa={},ki=Math.clz32?Math.clz32:w,GE=Math.log,WE=Math.LN2,Yc=256,$c=262144,jc=4194304,Zc=Li.unstable_scheduleCallback,lm=Li.unstable_cancelCallback,XE=Li.unstable_shouldYield,qE=Li.unstable_requestPaint,Si=Li.unstable_now,Xb=Li.unstable_ImmediatePriority,YE=Li.unstable_UserBlockingPriority,um=Li.unstable_NormalPriority,$E=Li.unstable_IdlePriority,jE=Li.log,ZE=Li.unstable_setDisableYieldValue,$l=null,Di=null,JE=0,Fi=typeof Object.is=="function"?Object.is:ge,qb=typeof reportError=="function"?reportError:function(i){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var s=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof i=="object"&&i!==null&&typeof i.message=="string"?String(i.message):String(i),error:i});if(!window.dispatchEvent(s))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",i);return}console.error(i)},QE=Object.prototype.hasOwnProperty,cm,Yb,fm=!1,$b=new WeakMap,xa=[],Ma=0,Jc=null,jl=0,Ki=[],er=0,zs=null,Fr=1,Ur="",$n=y(null),Zl=y(null),Os=y(null),Qc=y(null),On=null,ln=null,Rt=!1,Bs=null,tr=!1,dm=Error(o(519)),Kc=y(null),wo=null,ls=null,KE=typeof AbortController<"u"?AbortController:function(){var i=[],s=this.signal={aborted:!1,addEventListener:function(l,c){i.push(c)}};this.abort=function(){s.aborted=!0,i.forEach(function(l){return l()})}},eT=Li.unstable_scheduleCallback,tT=Li.unstable_NormalPriority,pn={$$typeof:ss,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},Jl=null,wa=null,Ea=null,hm=!1,ef=!1,pm=!1,Eo=0,Ql=null,mm=0,To=0,Ta=null,jb=st.S;st.S=function(i,s){if(e_=Si(),typeof s=="object"&&s!==null&&typeof s.then=="function"&&re(i,s),Jl!==null)for(var l=wa;l!==null;)k(l,Jl),l=l.next;if(l=i.types,l!=null){for(var c=wa;c!==null;)k(c,l),c=c.next;if(To!==0){c=Jl,c===null&&(c=Jl=[]);for(var p=0;p<l.length;p++){var v=l[p];c.indexOf(v)===-1&&c.push(v)}}}jb!==null&&jb(i,s)};var Ao=y(null),Aa=Error(o(460)),gm=Error(o(474)),tf=Error(o(542)),nf={then:function(){}},Ro=null,Ra=null,Kl=0,Co=_c(!0),Zb=_c(!1),nr=[],Ca=0,vm=0,Hs=!1,ym=!1,Vs=y(null),rf=y(0),jn=y(null),fi=null,Zn=y(0),us=0,St=null,Qt=null,Rn=null,sf=!1,Pa=!1,Po=!1,of=0,eu=0,Ia=null,nT=0,af={readContext:gt,use:ns,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We,useEffectEvent:We},Jb={readContext:gt,use:ns,useCallback:function(i,s){return Wt().memoizedState=[i,s===void 0?null:s],i},useContext:gt,useEffect:Dv,useImperativeHandle:function(i,s,l){l=l!=null?l.concat([i]):null,Mc(4194308,4,Ov.bind(null,s,i),l)},useLayoutEffect:function(i,s){return Mc(4194308,4,i,s)},useInsertionEffect:function(i,s){Mc(4,2,i,s)},useMemo:function(i,s){var l=Wt();s=s===void 0?null:s;var c=i();if(Po){B(!0);try{i()}finally{B(!1)}}return l.memoizedState=[c,s],c},useReducer:function(i,s,l){var c=Wt();if(l!==void 0){var p=l(s);if(Po){B(!0);try{l(s)}finally{B(!1)}}}else p=s;return c.memoizedState=c.baseState=p,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:p},c.queue=i,i=i.dispatch=CM.bind(null,St,i),[c.memoizedState,i]},useRef:function(i){var s=Wt();return i={current:i},s.memoizedState=i},useState:function(i){i=jh(i);var s=i.queue,l=$v.bind(null,St,s);return s.dispatch=l,[i.memoizedState,l]},useDebugValue:Qh,useDeferredValue:function(i,s){var l=Wt();return Kh(l,i,s)},useTransition:function(){var i=jh(!1);return i=Wv.bind(null,St,i.queue,!0,!1),Wt().memoizedState=i,[!1,i]},useSyncExternalStore:function(i,s,l){var c=St,p=Wt();if(Rt){if(l===void 0)throw Error(o(407));l=l()}else{if(l=s(),Kt===null)throw Error(o(349));(Ft&127)!==0||En(c,s,l)}p.memoizedState=l;var v={value:l,getSnapshot:s};return p.queue=v,Dv(Dl.bind(null,c,v,i),[i]),c.flags|=2048,la(9,{destroy:void 0},Zi.bind(null,c,v,l,s),null),l},useId:function(){var i=Wt(),s=Kt.identifierPrefix;if(Rt){var l=Ur,c=Fr;l=(c&~(1<<32-ki(c)-1)).toString(32)+l,s="_"+s+"R_"+l,l=of++,0<l&&(s+="H"+l.toString(32)),s+="_"}else l=nT++,s="_"+s+"r_"+l.toString(32)+"_";return i.memoizedState=s},useHostTransitionStatus:ep,useFormState:Pv,useActionState:Pv,useOptimistic:function(i){var s=Wt();s.memoizedState=s.baseState=i;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return s.queue=l,s=tp.bind(null,St,!0,l),l.dispatch=s,[i,s]},useMemoCache:ji,useCacheRefresh:function(){return Wt().memoizedState=RM.bind(null,St)},useEffectEvent:function(i){var s=Wt(),l={impl:i};return s.memoizedState=l,function(){if((Lt&2)!==0)throw Error(o(440));return l.impl.apply(void 0,arguments)}}},Qb={readContext:gt,use:ns,useCallback:Hv,useContext:gt,useEffect:Jh,useImperativeHandle:Bv,useInsertionEffect:Uv,useLayoutEffect:zv,useMemo:Vv,useReducer:Ct,useRef:kv,useState:function(){return Ct(Wn)},useDebugValue:Qh,useDeferredValue:function(i,s){var l=rt();return Gv(l,Qt.memoizedState,i,s)},useTransition:function(){var i=Ct(Wn)[0],s=rt().memoizedState;return[typeof i=="boolean"?i:bn(i),s]},useSyncExternalStore:en,useId:qv,useHostTransitionStatus:ep,useFormState:Iv,useActionState:Iv,useOptimistic:function(i,s){var l=rt();return wv(l,Qt,i,s)},useMemoCache:ji,useCacheRefresh:Yv,useEffectEvent:Fv},iT={readContext:gt,use:ns,useCallback:Hv,useContext:gt,useEffect:Jh,useImperativeHandle:Bv,useInsertionEffect:Uv,useLayoutEffect:zv,useMemo:Vv,useReducer:ci,useRef:kv,useState:function(){return ci(Wn)},useDebugValue:Qh,useDeferredValue:function(i,s){var l=rt();return Qt===null?Kh(l,i,s):Gv(l,Qt.memoizedState,i,s)},useTransition:function(){var i=ci(Wn)[0],s=rt().memoizedState;return[typeof i=="boolean"?i:bn(i),s]},useSyncExternalStore:en,useId:qv,useHostTransitionStatus:ep,useFormState:Lv,useActionState:Lv,useOptimistic:function(i,s){var l=rt();return Qt!==null?wv(l,Qt,i,s):(l.baseState=i,[i,l.queue.dispatch])},useMemoCache:ji,useCacheRefresh:Yv,useEffectEvent:Fv},bm={enqueueSetState:function(i,s,l){i=i._reactInternals;var c=Ni(),p=mr(c);p.payload=s,l!=null&&(p.callback=l),s=bi(i,p,c),s!==null&&(_i(s,i,c),bo(s,i,c))},enqueueReplaceState:function(i,s,l){i=i._reactInternals;var c=Ni(),p=mr(c);p.tag=1,p.payload=s,l!=null&&(p.callback=l),s=bi(i,p,c),s!==null&&(_i(s,i,c),bo(s,i,c))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var l=Ni(),c=mr(l);c.tag=2,s!=null&&(c.callback=s),s=bi(i,c,l),s!==null&&(_i(s,i,l),bo(s,i,l))}},_m=Error(o(461)),Cn=!1,Sm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},ti=!1,lf=!1,Ui=null,zr=null,xi=0,Bn=!1,Xt=!1,Or=!1,xm=!1,Kb=typeof WeakSet=="function"?WeakSet:Set,Hn=null,Br=!1,tu=!1,uf=!1,Mm=!1,Pn=null,Mi=!1,yr=null,Io=8192,rT={getCacheForType:function(i){var s=gt(pn),l=s.data.get(i);return l===void 0&&(l=i(),s.data.set(i,l)),l},cacheSignal:function(){return gt(pn).controller.signal}},cf=0,ff=1,df=2,hf=3,pf=4;if(typeof Symbol=="function"&&Symbol.for){var nu=Symbol.for;cf=nu("selector.component"),ff=nu("selector.has_pseudo_class"),df=nu("selector.role"),hf=nu("selector.test_id"),pf=nu("selector.text")}var sT=typeof WeakMap=="function"?WeakMap:Map,Lt=0,Kt=null,kt=null,Ft=0,$t=0,zi=null,Gs=!1,Na=!1,wm=!1,cs=0,_n=0,Ws=0,No=0,Em=0,Oi=0,La=0,iu=null,wi=null,Tm=!1,mf=0,e_=0,ru=1/0,gf=null,Xs=null,mn=0,br=null,Lo=null,Hr=0,Am=0,Rm=null,t_=null,ka=null,Da=null,Fa=null,su=0,vf=null;return Nt.attemptContinuousHydration=function(i){if(i.tag===13||i.tag===31){var s=pr(i,67108864);s!==null&&_i(s,i,67108864),Xp(i,67108864)}},Nt.attemptHydrationAtCurrentPriority=function(i){if(i.tag===13||i.tag===31){var s=Ni();s=W(s);var l=pr(i,s);l!==null&&_i(l,i,s),Xp(i,s)}},Nt.attemptSynchronousHydration=function(i){switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=x(i.pendingLanes);if(s!==0){for(i.pendingLanes|=2,i.entangledLanes|=2;s;){var l=1<<31-ki(s);i.entanglements[1]|=l,s&=~l}me(i),(Lt&6)===0&&(ru=Si()+500,ue(0,!1))}}break;case 31:case 13:s=pr(i,2),s!==null&&_i(s,i,2),Jy(),Xp(i,2)}},Nt.batchedUpdates=function(i,s){return i(s)},Nt.createComponentSelector=function(i){return{$$typeof:cf,value:i}},Nt.createContainer=function(i,s,l,c,p,v,A,F,ee,de){return fb(i,s,!1,null,l,c,v,null,A,F,ee,de)},Nt.createHasPseudoClassSelector=function(i){return{$$typeof:ff,value:i}},Nt.createHydrationContainer=function(i,s,l,c,p,v,A,F,ee,de,ye,Le,He,Pt){var zt;return i=fb(l,c,!0,i,p,v,F,Pt,ee,de,ye,Le),i.context=db(null),l=i.current,c=Ni(),c=W(c),p=mr(c),p.callback=(zt=s)!=null?zt:null,bi(l,p,c),s=c,i.current.lanes=s,E(i,s),me(i),i},Nt.createPortal=function(i,s,l){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ga,key:c==null?null:c===bb?bb:""+c,children:i,containerInfo:s,implementation:l}},Nt.createRoleSelector=function(i){return{$$typeof:df,value:i}},Nt.createTestNameSelector=function(i){return{$$typeof:hf,value:i}},Nt.createTextSelector=function(i){return{$$typeof:pf,value:i}},Nt.defaultOnCaughtError=function(i){console.error(i)},Nt.defaultOnRecoverableError=function(i){qb(i)},Nt.defaultOnUncaughtError=function(i){qb(i)},Nt.deferredUpdates=function(i){var s=st.T,l=os();try{return zn(32),st.T=null,i()}finally{zn(l),st.T=s}},Nt.discreteUpdates=function(i,s,l,c,p){var v=st.T,A=os();try{return zn(2),st.T=null,i(s,l,c,p)}finally{zn(A),st.T=v,Lt===0&&(ru=Si()+500)}},Nt.findAllNodes=kp,Nt.findBoundingRects=function(i,s){if(!ql)throw Error(o(363));s=kp(i,s),i=[];for(var l=0;l<s.length;l++)i.push(Tw(s[l]));for(s=i.length-1;0<s;s--){l=i[s];for(var c=l.x,p=c+l.width,v=l.y,A=v+l.height,F=s-1;0<=F;F--)if(s!==F){var ee=i[F],de=ee.x,ye=de+ee.width,Le=ee.y,He=Le+ee.height;if(c>=de&&v>=Le&&p<=ye&&A<=He){i.splice(s,1);break}else if(c!==de||l.width!==ee.width||He<v||Le>A){if(!(v!==Le||l.height!==ee.height||ye<c||de>p)){de>c&&(ee.width+=de-c,ee.x=c),ye<p&&(ee.width=p-de),i.splice(s,1);break}}else{Le>v&&(ee.height+=Le-v,ee.y=v),He<A&&(ee.height=A-Le),i.splice(s,1);break}}}return i},Nt.findHostInstance=hb,Nt.findHostInstanceWithNoPortals=function(i){return i=f(i),i=i!==null?h(i):null,i===null?null:Xl(i.stateNode)},Nt.findHostInstanceWithWarning=function(i){return hb(i)},Nt.flushPassiveEffects=Wl,Nt.flushSyncFromReconciler=function(i){var s=Lt;Lt|=1;var l=st.T,c=os();try{if(zn(2),st.T=null,i)return i()}finally{zn(c),st.T=l,Lt=s,(Lt&6)===0&&ue(0,!1)}},Nt.flushSyncWork=Jy,Nt.focusWithin=function(i,s){if(!ql)throw Error(o(363));for(i=Ip(i),s=Yy(i,s),s=Array.from(s),i=0;i<s.length;){var l=s[i++],c=l.tag;if(!Yl(l)){if((c===5||c===26||c===27)&&Cw(l.stateNode))return!0;for(l=l.child;l!==null;)s.push(l),l=l.sibling}}return!1},Nt.getFindAllNodesFailureDescription=function(i,s){if(!ql)throw Error(o(363));var l=0,c=[];i=[Ip(i),0];for(var p=0;p<i.length;){var v=i[p++],A=v.tag,F=i[p++],ee=s[F];if((A!==5&&A!==26&&A!==27||!Yl(v))&&(Np(v,ee)&&(c.push(Lp(ee)),F++,F>l&&(l=F)),F<s.length))for(v=v.child;v!==null;)i.push(v,F),v=v.sibling}if(l<s.length){for(i=[];l<s.length;l++)i.push(Lp(s[l]));return`findAllNodes was able to match part of the selector:
  `+(c.join(" > ")+`

No matching component was found for:
  `)+i.join(" > ")}return null},Nt.getPublicRootInstance=function(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 27:case 5:return Xl(i.child.stateNode);default:return i.child.stateNode}},Nt.injectIntoDevTools=function(){var i={bundleType:0,version:iw,rendererPackageName:rw,currentDispatcherRef:st,reconcilerVersion:"19.3.0"};if(_b!==null&&(i.rendererConfig=_b),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")i=!1;else{var s=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(s.isDisabled||!s.supportsFiber)i=!0;else{try{$l=s.inject(i),Di=s}catch{}i=!!s.checkDCE}}return i},Nt.isAlreadyRendering=function(){return(Lt&6)!==0},Nt.observeVisibleRects=function(i,s,l,c){if(!ql)throw Error(o(363));i=kp(i,s);var p=Pw(i,l,c).disconnect;return{disconnect:function(){p()}}},Nt.shouldError=function(){return null},Nt.shouldSuspend=function(){return!1},Nt.startHostTransition=function(i,s,l,c){if(i.tag!==5)throw Error(o(476));var p=Xv(i).queue;Wv(i,p,s,ya,l===null?r:function(){var v=Xv(i);return v.next===null&&(v=i.alternate.memoizedState),Fl(i,v.next.queue,{},Ni()),l(c)})},Nt.updateContainer=function(i,s,l,c){var p=s.current,v=Ni();return pb(p,v,i,s,l,c),v},Nt.updateContainerSync=function(i,s,l,c){return pb(s.current,2,i,s,l,c),2},Nt},n.exports.default=n.exports,Object.defineProperty(n.exports,"__esModule",{value:!0})})(Q0)),Q0.exports}var OI={exports:{}};OI.exports;var w1;function BI(){return w1||(w1=1,x1.exports=zI()),x1.exports}var HI=BI(),VI=UI(HI),Uh={},GI=0,Hh=n=>`${n[0].toUpperCase()}${n.slice(1)}`;function WI(n){return n in Uh}function fv(n){return Uh[n]}function XI(n){if(typeof n=="function"){let e=`${GI++}`;return Uh[e]=n,e}else Object.assign(Uh,n)}function qI(n){let e=VI(n);return e.injectIntoDevTools(),e}var k1=0,YI=/^three(?=[A-Z])/;function D1(n,e){let t=Hh(n),r=fv(t);if(n!=="primitive"&&!r)throw new Error(`R3F: ${t} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(n==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function $I(n,e,t){var r;return n=WI(Hh(n))?n:n.replace(YI,""),D1(n,e),n==="primitive"&&(r=e.object)!=null&&r.__r3f&&delete e.object.__r3f,kh(e.object,t,n,e)}function jI(n){if(!n.isHidden){var e;n.props.attach&&(e=n.parent)!=null&&e.object?Fh(n.parent,n):gi(n.object)&&(n.previousVisible=n.object.visible,n.object.visible=!1),n.isHidden=!0,fc(n)}}function F1(n){if(n.isHidden){var e;if(n.props.attach&&(e=n.parent)!=null&&e.object)Dh(n.parent,n);else if(gi(n.object)){var t;n.object.visible=(t=n.previousVisible)!=null?t:!0}n.previousVisible=void 0,n.isHidden=!1,fc(n)}}function dv(n,e,t){let r=e.root.getState();if(!(!n.parent&&n.object!==r.scene)){if(!e.object){var o,a;let u=fv(Hh(e.type));e.object=(o=e.props.object)!=null?o:new u(...(a=e.props.args)!=null?a:[]),e.object.__r3f=e}if(fo(e.object,e.props),e.props.attach)Dh(n,e);else if(gi(e.object)&&gi(n.object)){let u=n.object.children.indexOf(t?.object);if(t&&u!==-1){let f=n.object.children.indexOf(e.object);if(f!==-1){n.object.children.splice(f,1);let d=f<u?u-1:u;n.object.children.splice(d,0,e.object)}else e.object.parent=n.object,n.object.children.splice(u,0,e.object),e.object.dispatchEvent({type:"added"}),n.object.dispatchEvent({type:"childadded",child:e.object})}else n.object.add(e.object)}for(let u of e.children)dv(e,u);fc(e)}}function W0(n,e){if(e){if(e.parent===n){let t=n.children.indexOf(e);t!==-1&&n.children.splice(t,1)}e.parent=n,n.children.push(e),dv(n,e)}}function E1(n,e,t){if(!e||!t)return;if(e.parent===n){let o=n.children.indexOf(e);o!==-1&&n.children.splice(o,1)}e.parent=n;let r=n.children.indexOf(t);r!==-1?n.children.splice(r,0,e):n.children.push(e),dv(n,e,t)}function U1(n){if(typeof n.dispose=="function"){let e=()=>{try{n.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():(0,Kn.unstable_scheduleCallback)(Kn.unstable_IdlePriority,e)}}function K0(n,e,t){if(!e)return;let r=!!e.parent;e.parent=null;let o=n.children.indexOf(e);o!==-1&&n.children.splice(o,1),e.props.attach?Fh(n,e):gi(e.object)&&gi(n.object)&&(n.object.remove(e.object),SI(iv(e),e.object));let a=e.props.dispose!==null&&t!==!1;for(let f=e.children.length-1;f>=0;f--){let d=e.children[f];K0(e,d,a)}if(e.children.length=0,delete e.object.__r3f,a&&e.type!=="primitive"&&e.object.type!=="Scene"&&U1(e.object),t===void 0&&r){var u;let f=(u=e.root)==null||u.getState==null?void 0:u.getState();f&&f.internal.frames===0&&f.invalidate()}}function ZI(n,e){for(let t of[n,n.alternate])if(t!==null)if(typeof t.ref=="function"){t.refCleanup==null||t.refCleanup();let r=t.ref(e);typeof r=="function"&&(t.refCleanup=r)}else t.ref&&(t.ref.current=e)}var cc=[];function JI(){if(cc.length!==0)try{QI()}finally{cc.length=0}}function QI(){for(let[t]of cc){let r=t.parent;if(r){t.props.attach?Fh(r,t):gi(t.object)&&gi(r.object)&&r.object.remove(t.object);for(let o of t.children)o.props.attach?Fh(t,o):gi(o.object)&&gi(t.object)&&t.object.remove(o.object)}t.isHidden&&F1(t),t.object.__r3f&&delete t.object.__r3f,t.type!=="primitive"&&U1(t.object)}for(let[t,r,o]of cc){t.props=r;let a=t.parent;if(a){var n,e;let u=fv(Hh(t.type)),f=t.object;t.object=(n=t.props.object)!=null?n:new u(...(e=t.props.args)!=null?e:[]),t.object.__r3f=t,ZI(o,t.object),_I(iv(t),f,t.object),fo(t.object,t.props),t.props.attach?Dh(a,t):gi(t.object)&&gi(a.object)&&a.object.add(t.object);for(let d of t.children)d.props.attach?Dh(t,d):gi(d.object)&&gi(t.object)&&t.object.add(d.object);fc(t)}}}var X0=()=>{},T1={},Nh=k1;function KI(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return S1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return _1;case"message":switch((0,Kn.unstable_getCurrentPriorityLevel)()){case Kn.unstable_ImmediatePriority:return S1;case Kn.unstable_UserBlockingPriority:return _1;case Kn.unstable_NormalPriority:case Kn.unstable_LowPriority:return Lh;case Kn.unstable_IdlePriority:return II;default:return Lh}default:return Lh}}function eN(n){typeof queueMicrotask=="function"?queueMicrotask(n):typeof Promise<"u"?Promise.resolve().then(n).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(n)}var ea=qI({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:$I,removeChild:K0,appendChild:W0,appendInitialChild:W0,insertBefore:E1,appendChildToContainer(n,e){let t=n.getState().scene.__r3f;!e||!t||W0(t,e)},removeChildFromContainer(n,e){let t=n.getState().scene.__r3f;!e||!t||K0(t,e)},insertInContainerBefore(n,e,t){let r=n.getState().scene.__r3f;!e||!t||!r||E1(r,e,t)},getRootHostContext:()=>T1,getChildHostContext:()=>T1,commitUpdate(n,e,t,r,o){var a,u,f;D1(e,r);let d=!1;if((n.type==="primitive"&&t.object!==r.object||((a=r.args)==null?void 0:a.length)!==((u=t.args)==null?void 0:u.length)||(f=r.args)!=null&&f.some((h,m)=>{var g;return h!==((g=t.args)==null?void 0:g[m])}))&&(d=!0),d)cc.push([n,Z0(r),o]);else{let h=pI(n,r),m=n.props.attach;n.props=Z0(r),m!==void 0?n.props.attach=m:delete n.props.attach,Object.keys(h).length&&fo(n.object,h)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:n=>n?.object,prepareForCommit:()=>null,preparePortalMount:n=>kh(n.getState().scene,n,"",{}),resetAfterCommit:JI,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:jI,unhideInstance:F1,createTextInstance:X0,hideTextInstance:X0,unhideTextInstance:X0,supportsMicrotasks:!0,scheduleMicrotask:eN,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:cn.createContext(null),setCurrentUpdatePriority(n){Nh=n},getCurrentUpdatePriority(){return Nh},resolveUpdatePriority(){var n;if(Nh!==k1)return Nh;let e=typeof window<"u"?(n=window.event)==null?void 0:n.type:void 0;return e===void 0?Lh:KI(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:FI.version,applyViewTransitionName(n,e,t){},restoreViewTransitionName(n,e){},cancelViewTransitionName(n,e,t){},cancelRootViewTransitionName(n){},restoreRootViewTransitionName(n){},InstanceMeasurement:null,measureInstance:n=>null,wasInstanceInViewport:n=>!0,hasInstanceChanged:(n,e)=>!1,hasInstanceAffectedParent:(n,e)=>!1,suspendOnActiveViewTransition(n,e){},startViewTransition(n,e,t,r,o,a,u,f,d,h,m){return r(),o(),m?.(),u(),null},startGestureTransition(n,e,t,r,o,a,u,f,d,h){return u(),f(),h?.(),null},stopViewTransition(n){},addViewTransitionFinishedListener(n,e){e()},createViewTransitionInstance:n=>null,getCurrentGestureOffset(n){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(n,e){return n},cloneMutableTextInstance(n){return n},cloneRootViewTransitionContainer(n){throw new Error("Not implemented.")},removeRootViewTransitionClone(n,e){throw new Error("Not implemented.")},createFragmentInstance:n=>null,updateFragmentInstanceFiber(n,e){},commitNewChildToFragmentInstance(n,e){},deleteChildFromFragmentInstance(n,e){},measureClonedInstance:n=>null,maySuspendCommitOnUpdate:(n,e,t)=>!1,maySuspendCommitInSyncRender:(n,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(n,e)=>null});var Rs=new Map;function zh(n,e){let t=n.state;switch(e.type){case"use":return t.status==="disposed"?!1:(n.state={status:"open"},!0);case"unmount":return t.status==="disposed"?!1:(n.state={status:"closing",token:e.token},!0);case"dispose":return t.status!=="closing"||t.token!==e.token?!1:(n.state={status:"disposed"},!0)}}function tN(n){let e=Rs.get(n),t=e?.fiber,r=e?.store;e&&console.warn("R3F.createRoot should only be called once!");let o=typeof reportError=="function"?reportError:console.error,a=r||RI(Vh,hv),u=t||ea.createContainer(a,PI,null,!1,null,"",o,o,o,null),f=e||{fiber:u,store:a,state:{status:"open"},ready:xI(void 0),configuration:{},ownsRenderer:!1};e||Rs.set(n,f);let d=!1;return{get ready(){return f.ready},configure(h={}){if(!zh(f,{type:"use"}))return MI(new Error("R3F: Cannot configure a root after disposal has started."));let m=f.ready,{promise:g,resolve:y,reject:b}=wI();f.ready=g;let _=x=>{let S=a.getState();S.gl||(f.ownsRenderer=!ov(h.gl),S.set({gl:x})),kI(f,n,h),!f.unwatchDpr&&(h.dpr===void 0||Array.isArray(h.dpr))&&(f.unwatchDpr=DI(f)),y(this)},w=()=>{try{var x;let S=(x=a.getState().gl)!=null?x:EI(n,h.gl);sv(S)?Promise.resolve(S).then(_).catch(b):_(S)}catch(S){b(S)}};return m.status==="pending"?m.then(w,b):w(),g},render(h){if(!zh(f,{type:"use"}))return a;if(!a.getState().gl&&f.ready.status==="fulfilled"&&this.configure(),f.ready.status==="rejected")throw f.ready.reason;let m=()=>{var g;if(f.state.status!=="open"||f.ready.status==="rejected")return;if(f.ready.status==="pending"){f.ready.then(m,o);return}let y=(g=f.configuration.previous)==null?void 0:g.onCreated,b=(0,Bh.jsx)(nN,{store:a,children:h,onCreated:y,rootElement:n});if(d){ea.updateContainer(b,u,null,g1);return}d=!0,ea.updateContainerSync(b,u,null,g1),ea.flushSyncWork()};return m(),a},unmount(){Rs.get(n)===f&&z1(n)}}}function nN({store:n,children:e,onCreated:t,rootElement:r}){return nv(()=>{let o=n.getState();o.set(a=>({internal:{...a.internal,active:!0}})),t&&t(o),n.getState().events.connected||o.events.connect==null||o.events.connect(r)},[]),(0,Bh.jsx)(av.Provider,{value:n,children:e})}function ac(n){try{return n()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function z1(n,e){let t=Rs.get(n),r=Symbol("unmount");if(!t||!zh(t,{type:"unmount",token:r}))return;let o=()=>{var a;if(t.ready.status==="pending"){t.ready.then(o,o);return}if(!zh(t,{type:"dispose",token:r}))return;Rs.delete(n);let u=t.store.getState();u.internal.active=!1,ac(()=>t.unwatchDpr==null?void 0:t.unwatchDpr()),ac(()=>u.events.disconnect==null?void 0:u.events.disconnect()),(a=u.gl)!=null&&a.xr&&ac(()=>u.xr.disconnect()),u.scene&&ac(()=>I1(u.scene));let f=ac(()=>AI(u.gl,t.ownsRenderer));sv(f)?f.then(()=>e?.(n)):e?.(n)};ea.updateContainer(null,t.fiber,null,()=>{t.state.status!=="closing"||t.state.token!==r||ea.updateContainer(null,t.fiber,null,o)})}var iN=new Set,rN=new Set,sN=new Set;function q0(n,e){if(n.size)for(let{callback:t}of n.values())t(e)}function Tl(n,e){switch(n){case"before":return q0(iN,e);case"after":return q0(rN,e);case"tail":return q0(sN,e)}}var Y0,$0;function ev(n,e,t){let r=e.clock.getDelta();e.frameloop==="never"&&typeof n=="number"&&(r=n-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=n),Y0=e.internal.subscribers;for(let o=0;o<Y0.length;o++)$0=Y0[o],$0.ref.current($0.store.getState(),r,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}var Oh=!1,tv=!1,j0,A1,El;function O1(n){A1=requestAnimationFrame(O1),Oh=!0,j0=0,Tl("before",n),tv=!0;for(let t of Rs.values()){var e;El=t.store.getState(),El.internal.active&&(El.frameloop==="always"||El.internal.frames>0)&&!((e=El.gl.xr)!=null&&e.isPresenting)&&(j0+=ev(n,El))}if(tv=!1,Tl("after",n),j0===0)return Tl("tail",n),Oh=!1,cancelAnimationFrame(A1)}function Vh(n,e=1){var t;if(!n)return Rs.forEach(r=>Vh(r.store.getState(),e));(t=n.gl.xr)!=null&&t.isPresenting||!n.internal.active||n.frameloop==="never"||(e>1?n.internal.frames=Math.min(60,n.internal.frames+e):tv?n.internal.frames=2:n.internal.frames=1,Oh||(Oh=!0,requestAnimationFrame(O1)))}function hv(n,e=!0,t,r){if(e&&Tl("before",n),t)ev(n,t,r);else for(let o of Rs.values())ev(n,o.store.getState());e&&Tl("after",n)}var ho=di(fs());var B1=di(Qo());var GD=di(G0());var hc={base:"#FFF7EA",cream:!0},V1={strawberry:{...hc,mixed:"#F59AB0",shake:"#FFA3BF",shakeSheen:"#ffe4ec",shakeGlow:.22,splashGlow:.32,splash:["#fff0f3","#fb86a6","#ff8fb0","#ffc2d2"]},mango:{...hc,mixed:"#FFBE3A",shake:"#FFC100",shakeSheen:"#ffc400",shakeGlow:.3,splashGlow:.3,splash:["#ffeeb0","#ffb700","#ffae00","#ffd24d"]},mixed:{base:"#FFB03A",cream:!1,mixed:"#FF7442",shake:"#FF5A14",shakeSheen:"#ff7a2a",shakeGlow:.3,splashGlow:.3,splash:["#ffc27a","#ff5a14","#ff6a1a","#ff9a4d"]},chocolate:{...hc,mixed:"#94603F",shake:"#8A4F2E",shakeSheen:"#c08a66",shakeGlow:.14,splashGlow:.12,splash:["#b98560","#5f3019","#7a4426","#8a5030"]},rose:{...hc,mixed:"#F58DBB",shake:"#FF78B4",shakeSheen:"#ffd3e6",shakeGlow:.22,splashGlow:.3,splash:["#ffeaf4","#ee4f95","#f768a8","#ffa3cb"]},brownie:{...hc,mixed:"#B98A66",shake:"#B27B52",shakeSheen:"#e3c3a4",shakeGlow:.18,splashGlow:.18,splash:["#f0dcc4","#7d4b2c","#a87450","#c79a74"]}},H1=typeof document>"u"?"":document.querySelector("[data-njc-hero]")?.dataset.flavour??"",Al=H1 in V1?H1:"strawberry",Cs=V1[Al];var oN={milk:Cs.base,pink:Cs.mixed,milkDepth:14,poolRadius:16},ta=-oN.milkDepth,po={shake:Cs.shake,cream:"#FFFBF2",strawStripe:"#F57C00",height:2.7,bottomRadius:.72,topRadius:.95,fillTo:.93},pc=-1.35,na=9;var G1=[];function Ai(n,e=!1){let t=n[0].index!==null,r=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),a={},u={},f=n[0].morphTargetsRelative,d=new xn;d.morphTargetsRelative=f;let h=0;for(let m=0;m<n.length;++m){let g=n[m],y=0,b=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in g.attributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(g.attributes[_]),y++}if(y!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(f!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in g.morphAttributes){if(!o.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[_].length!==n[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;u[_]===void 0&&(u[_]=[]),u[_].push(g.morphAttributes[_]),b++}if(b!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=g.index.count;else if(g.attributes.position!==void 0)_=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;d.addGroup(h,_,m),h+=_}}if(t){let m=0,g=[];for(let y=0;y<n.length;++y){let b=n[y].index;for(let _=0;_<b.count;++_)g.push(b.getX(_)+m);m+=n[y].attributes.position.count}d.setIndex(g)}for(let m in a){let g=W1(a[m]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;d.setAttribute(m,g)}for(let m in u){let g=u[m][0].length;if(g!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[m]=[];for(let y=0;y<g;++y){let b=[];for(let w=0;w<u[m].length;++w)b.push(u[m][w][y]);let _=W1(b);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;d.morphAttributes[m].push(_)}}}return d}function W1(n){let e,t,r,o=-1,a=0;for(let h=0;h<n.length;++h){let m=n[h];if(e===void 0&&(e=m.array.constructor),e!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=m.normalized),r!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=m.gpuType),o!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=m.count*t}let u=new e(a),f=new an(u,t,r),d=0;for(let h=0;h<n.length;++h){let m=n[h];if(m.isInterleavedBufferAttribute){let g=d/t;for(let y=0,b=m.count;y<b;y++)for(let _=0;_<t;_++){let w=m.getComponent(y,_);f.setComponent(y+g,_,w)}}else u.set(m.array,d);d+=m.count*t}return o!==void 0&&(f.gpuType=o),f}var aN=[[0,-1],[.16,-.92],[.38,-.68],[.57,-.36],[.7,-.02],[.76,.3],[.72,.56],[.55,.74],[.28,.82],[0,.8]];function X1(n=40){let t=new Er(aN.map(([u,f])=>new he(u,f))).getPoints(Math.round(n*.7));t[0].x=0,t[t.length-1].x=0;let r=new xs(t,n),o=r.attributes.position,a=new U;for(let u=0;u<o.count;u++){a.fromBufferAttribute(o,u);let f=Math.atan2(a.z,a.x),d=1+.045*Math.sin(3*f+a.y*3.5)+.025*Math.sin(5*f-a.y*7);o.setXYZ(u,a.x*d,a.y,a.z*d)}return r.computeVertexNormals(),r}function q1(n=512){let e=document.createElement("canvas"),t=document.createElement("canvas");e.width=t.width=n,e.height=t.height=n;let r=e.getContext("2d"),o=t.getContext("2d"),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#F0605E"),a.addColorStop(.18,"#E0283F"),a.addColorStop(.65,"#C8102E"),a.addColorStop(1,"#9E0B24"),r.fillStyle=a,r.fillRect(0,0,n,n),o.fillStyle="rgb(128,128,128)",o.fillRect(0,0,n,n);let u=15,f=20,d=n/512;for(let g=0;g<u;g++){let y=n*(.08+.88*g/(u-1));for(let b=0;b<f;b++){let _=Math.sin(g*12.9898+b*78.233)*.5,w=(b+g%2*.5+_*.25)/f*n,x=S=>{r.fillStyle="rgba(110, 0, 20, 0.45)",r.beginPath(),r.ellipse(S,y,5*d,9*d,0,0,Math.PI*2),r.fill(),o.fillStyle="rgb(55,55,55)",o.beginPath(),o.ellipse(S,y,5*d,9*d,0,0,Math.PI*2),o.fill(),r.fillStyle="#F2D16B",r.beginPath(),r.ellipse(S,y-1.5*d,2*d,4.2*d,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(255,255,255,0.7)",r.beginPath(),r.ellipse(S-.6*d,y-3*d,.7*d,1.3*d,0,0,Math.PI*2),r.fill(),o.fillStyle="rgb(210,210,210)",o.beginPath(),o.ellipse(S,y-1.5*d,2*d,4.2*d,0,0,Math.PI*2),o.fill()};x(w),w<12*d&&x(w+n),w>n-12*d&&x(w-n)}}let h=new jr(e);h.colorSpace=Sn,h.anisotropy=4;let m=new jr(t);return{map:h,bumpMap:m}}function ia(n,e,t){let r=n*.26,o=new oi;o.moveTo(0,0),o.bezierCurveTo(r,n*.2,r*1.1,n*.65,0,n),o.bezierCurveTo(-r*1.1,n*.65,-r,n*.2,0,0);let a=new Bu(o,8),u=a.attributes.position;for(let f=0;f<u.count;f++){let d=u.getX(f),h=u.getY(f);u.setZ(f,Math.abs(d)*.55-(h/n)**2*.06)}return a.rotateX(-Math.PI/2-e),a.rotateY(t),a.computeVertexNormals(),a}function Y1(){let n=[];for(let o=0;o<8;o++){let a=o/8*Math.PI*2+Math.sin(o*3.1)*.15,u=.72+Math.sin(o*7.7)*.08,f=.12+Math.cos(o*5.3)*.1;n.push(ia(u,f,a))}let t=new wr(.025,.045,.3,8);t.translate(0,.15,0),t.rotateZ(.18),n.push(t);let r=Ai(n.map(o=>o.toNonIndexed()));return r.translate(0,.83,0),r}var lN=1.9;function uN(n,e){if(!e||!(n instanceof Zt)||n instanceof Dn)return n;let t=new Dn;return Zt.prototype.copy.call(t,n),t.clearcoat=.35,t.clearcoatRoughness=.3,t.sheen=.25,t.sheenColor=new je("#ffb3b3"),t}function cN(n){for(let e of["position","normal","tangent"]){let t=n.getAttribute(e);if(!t||t.array instanceof Float32Array&&!t.isInterleavedBufferAttribute)continue;let r=t.itemSize,o=new Float32Array(t.count*r);for(let a=0;a<t.count;a++)o[a*r]=t.getX(a),r>1&&(o[a*r+1]=t.getY(a)),r>2&&(o[a*r+2]=t.getZ(a)),r>3&&(o[a*r+3]=t.getW(a));n.setAttribute(e,new an(o,r))}return n}function tF(n,e=[0,0,0],t=!1){n.updateMatrixWorld(!0);let r=new ft().makeRotationFromEuler(new si(...e.map(uo.degToRad))),o=[];return n.traverse(a=>{let u=a;if(!u.isMesh)return;let f=cN(u.geometry.clone());f.applyMatrix4(u.matrixWorld).applyMatrix4(r);let d=Array.isArray(u.material)?u.material[0]:u.material;o.push({geometry:f,material:uN(d,t)})}),Rl(o),o}function Rl(n){let e=new Gi;for(let u of n)u.geometry.computeBoundingBox(),e.union(u.geometry.boundingBox);let t=e.getSize(new U),r=e.getCenter(new U),o=lN/Math.max(t.x,t.y,t.z,1e-6),a=new ft().makeScale(o,o,o).multiply(new ft().makeTranslation(-r.x,-r.y,-r.z));for(let u of n)u.geometry.applyMatrix4(a),u.geometry.computeBoundingSphere()}function pv(n,e){let{map:t,bumpMap:r}=q1(e?1024:512),o={map:t,bumpMap:r,bumpScale:2.5,roughness:.45},a=e?new Dn({...o,clearcoat:.45,clearcoatRoughness:.35,sheen:.4,sheenColor:new je("#ff9a9a")}):new Zt(o),u=new Zt({color:"#3d8b40",roughness:.55,side:yn}),f=[{geometry:X1(n),material:a},{geometry:Y1(),material:u}];return Rl(f),f}var Ci=di(fs(),1);function vi(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var at=(n,e,t)=>e+n()*(t-e);var Cl=n=>Math.min(1,Math.max(0,n)),ts=n=>n*n*(3-2*n),yi=(n,e,t)=>ts(Cl((t-n)/(e-n))),j1=.43,oF=.1;function Z1(n){let e=vi(424242),t=[];for(let r=0;r<n;r++){let o=r===0;t.push({p0:.2+at(e,0,.06),p1:o?j1:at(e,.41,.53),landR:o?0:at(e,.9,3.4),landA:e()*Math.PI*2,surfaces:!o&&r%3===1})}return t}function aF(n,e=8){return n.map((t,r)=>({x:Math.cos(t.landA)*t.landR,z:Math.sin(t.landA)*t.landR,start:t.p1,strength:r===0?1:.35})).sort((t,r)=>r.strength-t.strength||t.start-r.start).slice(0,e)}function lF(n){let e=Cl((n-.22)/(j1+.03-.22));return ta*e*e}var uF=n=>yi(.47,.6,n),J1=n=>yi(.46,.56,n);var cF=n=>yi(.6,.665,n),$1={start:.625,hit:.64,stop:.785,end:.805},fF=n=>{let e=Cl((n-$1.hit)/(.795-$1.hit));return 1-(1-e)*(1-e)*.15-(1-e)*.85},Q1=n=>yi(.825,.9,n),dF=n=>yi(.87,.925,n),K1=n=>Cl((n-.895)/.065);var eM=11,fN=2.2,dN=1,hN=.35,tM=.03;function nM(n,e,t,r,o,a,u){let f=(na-n.z)/na,d=r*n.bobSpeed,h=ts(n_(t,"intro")),m=n.nx*o*f+(Math.cos(d*.61+n.phase)*.5+Math.sin(d*.27+n.phase*2.3)*.35)*n.bobAmount,g=n.ny*a*f+(Math.sin(d*.83+n.phase)*.8+Math.sin(d*.37+n.phase*1.7)*.35)*n.bobAmount+h*n.lift,y=n.z+Math.sin(d*.43+n.phase*1.3)*n.bobAmount*.6,b=e.p1-e.p0,_=Cl((t-e.p0)/b),w=ts(_),x=Math.cos(e.landA)*e.landR,S=Math.sin(e.landA)*e.landR;u.x=m+(x-m)*w,u.y=g+(ta-g)*_*_,u.z=y+(S-y)*w,u.angle=r*n.spinSpeed+n.spinSpeed*(h*4+_*_*eM),u.scale=n.scale;let M=t-e.p1;if(M>0){let I=2*(g-ta)/b,T=e.surfaces?dN:fN,L=T*(1-Math.exp(-I*M/T));if(u.angle+=n.spinSpeed*(2*eM/b)*tM*(1-Math.exp(-M/tM)),e.surfaces){let N=yi(.012,.075,M),E=yi(0,.05,M),P=J1(t)*E,H=e.landA+M*(28*P+4*E),D=e.landR*(1-.25*P);u.x=Math.cos(H)*D,u.z=Math.sin(H)*D,u.y=ta-L*(1-N)+(Math.sin(r*1.4+n.phase)*.05-hN)*N,u.angle+=M*E*6*Math.sign(n.spinSpeed),u.scale*=1-yi(.615,.66,t)}else u.y=ta-L,u.scale*=1-yi(.015,.05,M)}return u}var iM=n=>3.4*(1-ts(n))*(1-n),rM=n=>yi(0,.3,n);function cr(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let r=new jr(t);return r.colorSpace=Sn,r.anisotropy=4,r}function mv(n){let e=n.getAttribute("position"),t=new Float32Array(e.count*2);for(let r=0;r<e.count;r++)t[r*2]=e.getX(r)/2+.5,t[r*2+1]=e.getY(r)/2+.5;return n.setAttribute("uv",new an(t,2)),n}function sM(n,e=1,t=0){let r=o=>o*e+t;return n.moveTo(0,r(.84)),n.bezierCurveTo(.38*e,r(.9),.8*e,r(.74),.76*e,r(.3)),n.bezierCurveTo(.72*e,r(-.25),.3*e,r(-.92),0,r(-.95)),n.bezierCurveTo(-.3*e,r(-.92),-.72*e,r(-.25),-.76*e,r(.3)),n.bezierCurveTo(-.8*e,r(.74),-.38*e,r(.9),0,r(.84)),n}function bF(n){let e=mv(new Tr(sM(new oi),{depth:.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.05,bevelSegments:4,curveSegments:24}));e.translate(0,0,-.08);let t=cr(512,(a,u)=>{let f=vi(31);a.fillStyle="#d3122b",a.fillRect(0,0,u,u),a.setTransform(u/2,0,0,-u/2,u/2,u/2);let d=(h,m,g,y)=>{a.filter=`blur(${y}px)`,a.fillStyle=g,a.beginPath(),sM(a,h,m),a.fill()};d(.93,0,"#ee3a4b",6),d(.74,.02,"#fb7f86",14),d(.5,.06,"#ffc9c4",14),d(.3,.1,"#fff1ea",10),a.filter="blur(1.5px)",a.lineCap="round";for(let h=0;h<46;h++){let m=h/46*Math.PI*2+at(f,-.04,.04),[g,y]=[Math.cos(m),Math.sin(m)],b=at(f,.6,.7);a.strokeStyle=`rgba(255,236,228,${at(f,.25,.6)})`,a.lineWidth=at(f,.008,.02),a.beginPath(),a.moveTo(g*.2,.08+y*.32),a.lineTo(g*b*.9,.02+y*b*1.05),a.stroke()}a.filter="none"}),r=n?new Dn({map:t,roughness:.35,clearcoat:.6,clearcoatRoughness:.2}):new Zt({map:t,roughness:.35}),o=new Zt({color:"#c90f26",roughness:.35});return{geometry:e,material:[r,o]}}function _F(n=!1){let e=new oi,t=n?24:11,r=n?0:.06,o=(d,h)=>{let m=h/t,g=Math.sin(Math.PI*Math.pow(m,.8))*(n?.34:.62);return new he(d*g,-.95+m*1.9)};e.moveTo(0,-.95);for(let d=1;d<=t;d++){let h=o(1,d);d<t&&e.lineTo(h.x+r,h.y+r*.8),e.lineTo(h.x,h.y)}for(let d=t-1;d>=1;d--){let h=o(-1,d);e.lineTo(h.x,h.y),e.lineTo(h.x-r,h.y+r*.8)}let a=cr(512,(d,h)=>{d.setTransform(h/2,0,0,-h/2,h/2,h/2);let m=new Path2D;e.getPoints().forEach((y,b)=>b?m.lineTo(y.x,y.y):m.moveTo(y.x,y.y)),m.closePath(),d.save(),d.clip(m);let g=d.createLinearGradient(-.6,0,.6,0);g.addColorStop(0,"#2f8a35"),g.addColorStop(.5,"#5cb947"),g.addColorStop(1,"#277a30"),d.fillStyle=g,d.fillRect(-1,-1,2,2),d.lineCap="round";for(let[y,b,_]of[["rgba(18,78,28,.55)",-.018,.026],["rgba(196,232,150,.9)",0,.014]]){d.strokeStyle=y,d.lineWidth=_*1.8,d.beginPath(),d.moveTo(0,-1+b),d.lineTo(0,.9+b),d.stroke(),d.lineWidth=_;for(let w=0;w<8;w++){let x=-.78+w*.19;for(let S of[-1,1])d.beginPath(),d.moveTo(0,x+b),d.quadraticCurveTo(S*.3,x+.1+b,S*.62,x+.34+b),d.stroke()}}d.restore()}),u=new Ar(2,2,12,16),f=u.getAttribute("position");for(let d=0;d<f.count;d++){let[h,m]=[f.getX(d),f.getY(d)];f.setZ(d,Math.abs(h)*.4-m*m*.32+Math.sin(m*7)*Math.abs(h)*.07)}return u.computeVertexNormals(),{geometry:u,material:new Zt({map:a,alphaTest:.5,side:yn,roughness:.45})}}var ra=Math.PI*2;function Gh(n,e,t=.4){return n?new Dn({...e,clearcoat:t,clearcoatRoughness:.3}):new Zt(e)}var oM=n=>new Zt({color:n,roughness:.5,side:yn});function aM(n,e){let t=cr(512,(u,f)=>{let d=vi(12);u.fillStyle="#909090",u.fillRect(0,0,f,f);for(let h=0;h<2600;h++)u.fillStyle=`rgba(40,40,40,${at(d,.15,.5)})`,u.beginPath(),u.ellipse(d()*f,d()*f,at(d,1,2),at(d,2,3.6),0,0,ra),u.fill()});t.colorSpace=lr;let r=[0,1,2,3,4].map(u=>ia(.2,.1,u/5*ra)),o=ia(.75,.2,.7),a=new wr(.035,.05,.14,8).translate(0,.05,0);return[{geometry:new Zr(.95,n,Math.round(n*.7)).scale(1,.94,1),material:Gh(e,{color:"#ff8605",bumpMap:t,bumpScale:1.6,roughness:.42})},{geometry:Ai([...r,o,a].map(u=>u.toNonIndexed())).translate(0,.9,0),material:oM("#3f8f37")}]}function lM(n){let e=cr(512,(o,a)=>{o.translate(a/2,a/2),o.scale(a/2,a/2);let u=(h,m)=>{o.fillStyle=m,o.beginPath(),o.arc(0,0,h,0,ra),o.fill()};u(1.02,"#ff8a00"),u(.93,"#ffe9bd");let f=vi(4),d=10;for(let h=0;h<d;h++){o.save(),o.rotate(h/d*ra);let m=Math.PI/d-.045,g=new Path2D;g.moveTo(.09,0),g.lineTo(Math.cos(m)*.8,Math.sin(m)*.8),g.quadraticCurveTo(.9,0,Math.cos(m)*.8,-Math.sin(m)*.8),g.closePath(),o.lineJoin="round",o.lineWidth=.05;let y=o.createLinearGradient(.05,0,.86,0);y.addColorStop(0,"#ffc04a"),y.addColorStop(.5,"#ff9d16"),y.addColorStop(1,"#ff8a08"),o.fillStyle=o.strokeStyle=y,o.fill(g),o.stroke(g),o.clip(g);for(let b=0;b<34;b++){let _=at(f,.2,.84);o.fillStyle=b%2?"rgba(255,222,130,.42)":"rgba(240,105,0,.26)",o.beginPath(),o.ellipse(_,at(f,-.26,.26)*_,.075,.017,at(f,-.25,.25),0,ra),o.fill()}o.restore()}u(.05,"#fff0cc")}),t=Gh(n,{map:e,roughness:.28,emissive:"#ff9a1a",emissiveMap:e,emissiveIntensity:.18},.7),r=new Zt({color:"#ff8605",roughness:.45});return{geometry:new wr(.95,.95,.17,56).rotateX(Math.PI/2),material:[r,t,t]}}function uM(n,e){let t=e?1024:512,[r,o]=[11,8],a=(g,y,b)=>{let[_,w]=[y/r,y/o];for(let x=-1;x<=o*2+1;x++)for(let S=-1;S<=r;S++)g.save(),g.translate((S+(x%2?.5:0)+.5)*_,x/2*w),g.beginPath(),g.moveTo(0,-w/2),g.lineTo(_/2,0),g.lineTo(0,w/2),g.lineTo(-_/2,0),g.closePath(),g.clip(),b(_,w),g.restore()},u=cr(t,(g,y)=>a(g,y,(b,_)=>{let w=g.createRadialGradient(0,_*.06,0,0,0,_*.5);w.addColorStop(0,"#ffd24a"),w.addColorStop(.45,"#f3a51f"),w.addColorStop(.8,"#c9741a"),w.addColorStop(1,"#6d5a1c"),g.fillStyle=w,g.fillRect(-b,-_,b*2,_*2),g.fillStyle="#8a4d14",g.beginPath(),g.moveTo(-b*.09,_*.05),g.quadraticCurveTo(0,_*.12,b*.09,_*.05),g.lineTo(0,-_*.17),g.fill()})),f=cr(512,(g,y)=>a(g,y,(b,_)=>{let w=g.createRadialGradient(0,0,0,0,0,_*.46);w.addColorStop(0,"#fff"),w.addColorStop(1,"#000"),g.fillStyle=w,g.fillRect(-b,-_,b*2,_*2)}));f.colorSpace=lr;let d=[[0,-.95],[.24,-.93],[.42,-.78],[.51,-.5],[.53,-.2],[.49,.1],[.36,.32],[.16,.41],[0,.42]],h=new Er(d.map(([g,y])=>new he(g,y))).getPoints(Math.round(n*.7));h[0].x=h[h.length-1].x=0;let m=[];for(let[g,y,b,_]of[[9,.44,.45,.36],[8,.58,.85,.38],[6,.7,1.2,.4],[3,.74,1.42,.4]])for(let w=0;w<g;w++)m.push(ia(y,-b,w/g*ra+g).translate(0,_,0));return[{geometry:new xs(h,n),material:Gh(e,{map:u,bumpMap:f,bumpScale:7,roughness:.5},.2)},{geometry:Ai(m.map(g=>g.toNonIndexed())),material:oM("#3d8a4a")}]}function cM(n){let[e,t,r]=[-.92,1.62,.52],o=new oi;o.moveTo(0,e),o.lineTo(Math.cos(Math.PI/2-r)*t,e+Math.sin(Math.PI/2-r)*t),o.absarc(0,e,t,Math.PI/2-r,Math.PI/2+r,!1),o.closePath();let a=mv(new Tr(o,{depth:.26,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2,curveSegments:28})),u=cr(512,(g,y)=>{g.setTransform(y/2,0,0,-y/2,y/2,y/2);let b=g.createRadialGradient(0,e,0,0,e,t+.04);for(let[_,w]of[[0,"#ff5a5f"],[.55,"#f23a48"],[.8,"#f4525a"],[.86,"#ffc2b4"],[.9,"#f4f7d2"],[.945,"#a9d56e"],[.97,"#2f7d32"],[1,"#1f5f28"]])b.addColorStop(_,w);g.fillStyle=b,g.fillRect(-1,-1,2,2);for(let[_,w]of[[.62,3],[.9,4],[1.16,5]])for(let x=0;x<w;x++){let S=Math.PI/2+((x+.5)/w-.5)*r*1.7;g.save(),g.translate(Math.cos(S)*_,e+Math.sin(S)*_),g.rotate(S-Math.PI/2),g.fillStyle="#2a1512",g.beginPath(),g.ellipse(0,0,.028,.055,0,0,ra),g.fill(),g.restore()}}),f=a.getAttribute("position"),d=new Float32Array(f.count*3),[h,m]=[new je("#2b7a30"),new je("#ee3c49")];for(let g=0;g<f.count;g++)(Math.hypot(f.getX(g),f.getY(g)-e)>t-.06?h:m).toArray(d,g*3);return a.setAttribute("color",new an(d,3)),[{geometry:a,material:[Gh(n,{map:u,roughness:.35},.5),new Zt({vertexColors:!0,roughness:.45})]}]}var mc=new U;function fr(n,e,t,r,o,a){let u=2*Math.PI*o/4,f=Math.max(a-2*o,0),d=Math.PI/4;mc.copy(e),mc[r]=0,mc.normalize();let h=.5*u/(u+f),m=1-mc.angleTo(n)/d;return Math.sign(mc[t])===1?m*h:f/(u+f)+h+h*(1-m)}var sa=class n extends io{constructor(e=1,t=1,r=1,o=2,a=.1){let u=o*2+1;if(a=Math.min(e/2,t/2,r/2,a),super(1,1,1,u,u,u),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:r,segments:o,radius:a},u===1)return;let f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;let d=new U,h=new U,m=new U(e,t,r).divideScalar(2).subScalar(a),g=this.attributes.position.array,y=this.attributes.normal.array,b=this.attributes.uv.array,_=g.length/6,w=new U,x=.5/u;for(let S=0,M=0;S<g.length;S+=3,M+=2)switch(d.fromArray(g,S),h.copy(d),h.x-=Math.sign(h.x)*x,h.y-=Math.sign(h.y)*x,h.z-=Math.sign(h.z)*x,h.normalize(),g[S+0]=m.x*Math.sign(d.x)+h.x*a,g[S+1]=m.y*Math.sign(d.y)+h.y*a,g[S+2]=m.z*Math.sign(d.z)+h.z*a,y[S+0]=h.x,y[S+1]=h.y,y[S+2]=h.z,Math.floor(S/_)){case 0:w.set(1,0,0),b[M+0]=fr(w,h,"z","y",a,r),b[M+1]=1-fr(w,h,"y","z",a,t);break;case 1:w.set(-1,0,0),b[M+0]=1-fr(w,h,"z","y",a,r),b[M+1]=1-fr(w,h,"y","z",a,t);break;case 2:w.set(0,1,0),b[M+0]=1-fr(w,h,"x","z",a,e),b[M+1]=fr(w,h,"z","x",a,r);break;case 3:w.set(0,-1,0),b[M+0]=1-fr(w,h,"x","z",a,e),b[M+1]=1-fr(w,h,"z","x",a,r);break;case 4:w.set(0,0,1),b[M+0]=1-fr(w,h,"x","y",a,e),b[M+1]=1-fr(w,h,"y","x",a,t);break;case 5:w.set(0,0,-1),b[M+0]=fr(w,h,"x","y",a,e),b[M+1]=1-fr(w,h,"y","x",a,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function gv(n,e,t){return n?new Dn({...e,clearcoat:t,clearcoatRoughness:.25}):new Zt(e)}var fM=(n,e="#6b3519")=>gv(n,{color:e,roughness:.34,side:yn},.5);function gc(n,e,t,r){let[o,a,u]=[.78,.62,.05],f=[new sa(e*o,t*a,.16,2,.04)];for(let d=0;d<e;d++)for(let h=0;h<t;h++){let[m,g]=[(d-(e-1)/2)*o,(h-(t-1)/2)*a],y=new oi,[b,_]=[o/2-u-.08,a/2-u-.08];y.moveTo(-b,-_).lineTo(b,-_).lineTo(b,_).lineTo(-b,_).closePath(),f.push(new Tr(y,{depth:.02,bevelEnabled:!0,bevelThickness:.12,bevelSize:.08,bevelSegments:3}).translate(m,g,.14));let[w,x]=[b*.72,_*.66],S=new oi;S.moveTo(-w,-x).lineTo(w,-x).lineTo(w,x).lineTo(-w,x).closePath(),f.push(new Tr(S,{depth:.01,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2}).translate(m,g,.27))}return[{geometry:Ai(f.map(d=>d.index?d.toNonIndexed():d)),material:fM(n,r)}]}function dM(n,e="#7a4122"){let t=[],r=[];for(let f=0;f<=56;f++){let d=f/56,h=d*Math.PI*4.1,m=.12+d*.36,g=.045*Math.sin(Math.PI*Math.min(1,.12+d))+.012;t.push(new he(Math.cos(h)*(m+g),Math.sin(h)*(m+g))),r.push(new he(Math.cos(h)*m,Math.sin(h)*m))}let a=new Tr(new oi([...t,...r.reverse()]),{depth:1.7,steps:14,bevelEnabled:!1});a.translate(0,0,-.85);let u=a.getAttribute("position");for(let f=0;f<u.count;f++){let d=u.getZ(f),h=1-.28*(d/.85)**2*(d>0?1:.4);u.setXY(f,u.getX(f)*h+Math.sin(d*9)*.012,u.getY(f)*h+d*d*.14)}return a.computeVertexNormals(),a.rotateY(1.05).rotateX(.25),{geometry:a,material:fM(n,e)}}function vv(n,e){let t=n?512:256,o=((_,w,x)=>cr(t,(S,M)=>{let I=vi(e);S.fillStyle=_,S.fillRect(0,0,M,M);for(let T=0;T<x;T++)S.fillStyle=w[T%w.length],S.beginPath(),S.ellipse(I()*M,I()*M,at(I,.004,.022)*M,at(I,.003,.014)*M,I()*3,0,Math.PI*2),S.fill()}))("#4a2413",["rgba(24,9,4,.55)","rgba(116,64,36,.5)","rgba(80,40,22,.6)"],900),a=cr(t,(_,w)=>{let x=vi(e+1);_.fillStyle="#7d4526",_.fillRect(0,0,w,w);for(let S=0;S<60;S++)_.fillStyle=S%2?"rgba(160,100,62,.22)":"rgba(70,32,16,.2)",_.beginPath(),_.arc(x()*w,x()*w,at(x,.03,.12)*w,0,Math.PI*2),_.fill();_.lineCap="round";for(let S=0;S<30;S++){let[M,I,T]=[x()*w,x()*w,x()*Math.PI*2],L=at(x,.004,.012)*w;for(let N=0;N<9;N++){let[E,P]=[M+Math.cos(T)*w*.035,I+Math.sin(T)*w*.035];_.lineWidth=L*(1-N/10);for(let[H,D]of[["rgba(196,140,98,.75)",-L*.7],["#35170b",0]])_.strokeStyle=H,_.beginPath(),_.moveTo(M,I+D),_.lineTo(E,P+D),_.stroke();[M,I,T]=[E,P,T+at(x,-.8,.8)]}}}),u=new sa(1.6,.86,1.6,n?6:4,.1),f=u.getAttribute("position");for(let _=0;_<f.count;_++){let[w,x,S]=[f.getX(_),f.getY(_),f.getZ(_)],M=Math.sin(w*9+e)*Math.sin(S*8+e*2)*Math.sin(x*7+1)*.035;f.setXYZ(_,w*(1+M),x+(x>0?Math.sin(w*5+e)*Math.cos(S*4)*.03:0),S*(1+M))}let d=new Zt({map:o,bumpMap:o,bumpScale:5,roughness:.85}),h=gv(n,{map:a,bumpMap:a,bumpScale:2,roughness:.5},.12),m=vi(e+7),g=[],[y,b]=[new je("#2c1108"),new je("#d9a86c")];for(let _=0;_<11;_++){let w=_%3===0,x=w?new Nu(.12,0).scale(1.3,.7,.9):new Iu(.11,.15,14,3).toNonIndexed();x.rotateY(m()*6).translate(-.58+_%4/3*1.16+at(m,-.09,.09),.46,-.52+Math.floor(_/4)*.52+at(m,-.1,.1));let S=new Float32Array(x.getAttribute("position").count*3);for(let M=0;M<S.length;M+=3)(w?b:y).toArray(S,M);x.setAttribute("color",new an(S,3)),g.push(x)}return[{geometry:u,material:[d,d,h,d,d,d]},{geometry:Ai(g),material:gv(n,{vertexColors:!0,roughness:.45},.3)}]}function hM(n,e=21){let t=vv(n,e);for(let r of t)r.geometry.rotateY(.7).rotateX(.62);return t}function vc(n,e,t,r,o=3){let a=cr(256,(m,g)=>{let y=m.createLinearGradient(0,g,0,0);y.addColorStop(0,"#fff0cf"),y.addColorStop(.16,t),y.addColorStop(.62,e),y.addColorStop(1,t),m.fillStyle=y,m.fillRect(0,0,g,g),m.lineWidth=1.4;for(let b=-9;b<=9;b++)m.strokeStyle=b%2?"rgba(255,255,255,.14)":"rgba(120,0,50,.12)",m.beginPath(),m.moveTo(g/2+b*3,g),m.quadraticCurveTo(g/2+b*9,g*.5,g/2+b*14,0),m.stroke()}),u=new Ar(2,2,18,18),f=u.getAttribute("position");for(let m=0;m<f.count;m++){let g=f.getX(m),y=(f.getY(m)+1)/2,b=y<.6?.16+.7*Math.sin(Math.PI/2*(y/.6)):.86*Math.sqrt(Math.max(0,1-((y-.6)/.42)**2)),_=g*b,w=.13*Math.exp(-((_/.2)**2))*y**8,x=Math.max(0,y-.68);f.setXYZ(m,_,-.95+y*1.8-w-x*x*1.2,_*_*r+(y-.45)**2*.7-x*x*o+Math.sin(_*7+y*5)*.025)}u.computeVertexNormals();let d={map:a,side:yn,roughness:.55},h=n?new Dn({...d,sheen:.7,sheenRoughness:.4,sheenColor:new je(t)}):new Zt(d);return{geometry:u,material:h}}function pM(n){let{geometry:e,material:t}=vc(n,"#e2286d","#ffb3d0",.4,1),r=[[.75,0,-.12],[-.75,.3,0],[0,.15,.14]].map(([o,a,u],f)=>e.clone().translate(0,.95,0).scale(f===2?.8:1,f===2?.8:1,1).rotateX(-a).rotateZ(o).translate(0,0,u));return{geometry:Ai(r),material:t}}var pN=[[0,-1],[.2,-.95],[.42,-.79],[.6,-.5],[.7,-.14],[.73,.2],[.67,.52],[.5,.77],[.26,.9],[0,.9]];function mN(n){let e=new Er(pN.map(([d,h])=>new he(d,h))).getPoints(Math.round(n*.8));e[0].x=e[e.length-1].x=0;let t=new xs(e,n),r=t.attributes.position;for(let d=0;d<r.count;d++){let[h,m,g]=[r.getX(d),r.getY(d),r.getZ(d)],y=Math.max(0,-m-.2);r.setXYZ(d,h+.1-.2*m*m+y*y*.42,m+h*.13*Math.max(0,m),g*.84)}t.computeVertexNormals();let o=t.attributes.normal,a=e.length,u=n*a,f=new U;for(let d=0;d<a;d++)f.set(o.getX(d)+o.getX(u+d),o.getY(d)+o.getY(u+d),o.getZ(d)+o.getZ(u+d)).normalize(),o.setXYZ(d,f.x,f.y,f.z),o.setXYZ(u+d,f.x,f.y,f.z);return t}function gN(n,e,t){let r=document.createElement("canvas");r.width=r.height=n;let o=r.getContext("2d"),a=vi(e),u=o.createLinearGradient(0,0,0,n);u.addColorStop(0,"#f28a1c"),u.addColorStop(.3,"#fb9d14"),u.addColorStop(.7,"#ffb01c"),u.addColorStop(1,"#e9b32a"),o.fillStyle=u,o.fillRect(0,0,n,n);let f=(h,m,g,y)=>{for(let b of[-n,0,n]){let _=o.createRadialGradient(h+b,m,0,h+b,m,g);_.addColorStop(0,y),_.addColorStop(1,y.replace(/[\d.]+\)$/,"0)")),o.fillStyle=_,o.fillRect(0,0,n,n)}};f(n*.3,n*.16,n*.46,`rgba(214, 38, 22, ${t})`),f(n*.48,n*.3,n*.32,`rgba(226, 62, 24, ${t*.7})`),f(n*.85,n*.62,n*.3,"rgba(150, 170, 40, 0.38)");for(let h=0;h<26;h++)f(a()*n,a()*n,n*at(a,.04,.1),h%2?"rgba(255, 205, 70, 0.16)":"rgba(205, 85, 15, 0.12)");for(let h=0;h<620;h++)o.fillStyle=`rgba(255, 236, 170, ${at(a,.25,.6)})`,o.beginPath(),o.ellipse(a()*n,a()*n,n*.0014,n*at(a,.002,.0034),0,0,Math.PI*2),o.fill();let d=new jr(r);return d.colorSpace=Sn,d.anisotropy=4,d}function yc(n,e){let t=new je(e),r=n.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)t.toArray(o,a*3);return n.setAttribute("color",new an(o,3)),n}function vN(){let n=new wr(.03,.055,.24,8).translate(0,.1,0).rotateZ(-.2),e=ia(.95,.32,.9).translate(0,.12,0);return Ai([yc(n.toNonIndexed(),"#6b4a24"),yc(e.toNonIndexed(),"#3b8f35")]).translate(-.04,.88,0)}function Xh(n,e,t,r){let o=gN(e?1024:512,t,r),a=e?new Dn({map:o,roughness:.42,clearcoat:.35,clearcoatRoughness:.4,sheen:.3,sheenColor:new je("#ffd27a")}):new Zt({map:o,roughness:.45});return[{geometry:mN(n),material:a},{geometry:vN(),material:new Zt({vertexColors:!0,roughness:.55,side:yn})}]}function mM(n){let e={vertexColors:!0,roughness:.3,emissive:"#ffa000",emissiveIntensity:.22};return n?new Dn({...e,clearcoat:.7,clearcoatRoughness:.18}):new Zt(e)}var gM=()=>new Zt({color:"#f08a18",roughness:.45,side:yn});function Wh(n,e,t,r){let o=new Ar(1,1,n,e),a=o.attributes.position,u=new Float32Array(a.count*3);for(let f=0,d=0;f<=e;f++)for(let h=0;h<=n;h++,d++)a.setXYZ(d,...t(h/n,f/e)),r?.(h/n,f/e).toArray(u,d*3);return r&&o.setAttribute("color",new an(u,3)),o.computeVertexNormals(),o}function vM(n){let t=(m,g,y)=>{let b=.04+y*(Math.PI-.08),_=Math.sin(b)*(.24+.76*m);return[_*Math.cos(g)*.78,Math.cos(b),_*Math.sin(g)*.78]},[r,o,a,u]=[new je("#ffa31a"),new je("#ffc235"),new je("#ffe07a"),new je],f=(m,g)=>(u.lerpColors(r,o,Math.min(1,m*1.5)),m>.82&&u.lerp(a,(m-.82)/.18),u.multiplyScalar(.96+.04*Math.sin(g*70+m*9))),d=Ai([Wh(14,40,(m,g)=>t(m,.62,g),f),Wh(14,40,(m,g)=>t(1-m,-.62,g),(m,g)=>f(1-m,g)),Wh(8,40,(m,g)=>t(0,-.62+m*2*.62,g),(m,g)=>f(0,g))]),h=mM(n);return h.side=yn,[{geometry:d,material:h},{geometry:Wh(16,40,(m,g)=>t(1,.62-m*2*.62,g)),material:gM()}]}function zF(n){let e=(m,g)=>.3*(1-(m/.85)**2-(g/1.15)**2),t=[yc(new Zr(1,32,20).scale(.75,1,.2).translate(0,0,.03).toNonIndexed(),"#f99c12")],[r,o,a,u]=[new ft,new Qn,new U(0,0,1),new U],f=.265,d=["#ffbb2b","#ffc438","#ffcd48"];for(let m=-2;m<=2;m++)for(let g=-3;g<=3;g++){let[y,b]=[m*f,g*f],_=(y/.74)**2+(b/.98)**2;if(_>.98)continue;let w=.225*(1-.22*_);u.set(y*.75,b*.5,1).normalize(),r.compose(new U(y*1.02,b,e(y,b)+.02),o.setFromUnitVectors(a,u),new U(1,1,1));let x=new sa(w,w,.36,n?2:1,.045);t.push(yc((x.index?x.toNonIndexed():x).applyMatrix4(r),d[(m*2+g+9)%3]))}let h=yc(new Zr(1,32,20).scale(.83,1.08,.2).translate(0,0,-.07).toNonIndexed(),"#ffffff");for(let m of[...t,h])m.clearGroups();return{geometry:Ai([Ai(t),h],!0),material:[mM(n),gM()]}}var yN=n=>({angle:.5,distance:n?16:11.5,lookY:pc+(n?1:2.1)}),yM=Math.tan(17.5*Math.PI/180),Yt=(n,e,t,r)=>({x:n,y:e,z:t,size:r}),bM={landscape:{berries:[Yt(-.55,.42,1,.5),Yt(.62,.3,.6,.42),Yt(-.3,.52,-1.5,.3),Yt(.86,.5,-1,.34)],slices:[Yt(.36,.5,1.2,.56),Yt(-.33,.02,1,.5),Yt(-.84,.12,-.5,.46)],leaves:[Yt(-.8,.5,0,.5),Yt(.4,-.32,1,.55),Yt(.84,0,.5,.6),Yt(-.2,-.62,1.2,.42),Yt(-.5,-.06,-1,.4)]},portrait:{berries:[Yt(-.72,.5,1,.5),Yt(.76,.24,.6,.44)],slices:[Yt(.66,.56,1,.6),Yt(-.76,.06,1,.5)],leaves:[Yt(-.42,.58,-1,.4),Yt(.8,-.06,.5,.55),Yt(-.72,-.2,.5,.5)]}},VF={landscape:{slices:[Yt(-.7,-.26,.8,.36),Yt(.68,-.24,.6,.38),Yt(.4,.62,-1,.42)],leaves:[Yt(-.4,-.8,0,.5),Yt(.74,.02,-1,.5),Yt(-.9,.3,-1,.5),Yt(.2,.08,-2,.4)]},portrait:{slices:[Yt(.72,.07,.5,.26),Yt(-.86,-.04,0,.22)],leaves:[Yt(-.68,.07,0,.26),Yt(.84,-.58,0,.24)]}};function _M(n,e,t){let r=e*2.4;n.x+=Math.sin(t*.37+r)*.07,n.y+=Math.sin(t*.52+r*1.7)*.1,n.angle=r+t*(e%2?.16:-.13),n.tilt=Math.sin(t*.33+r)*.35}function GF(n,e,t,r,o,a){let u=yM*(na-n.z);return a.x=n.x*u*o,a.y=n.y*u+yi(0,.24,t)*.5,a.z=n.z,a.scale=n.size*(1-yi(.27,.36,t)),_M(a,e,r),a}function SM(n,e,t,r,o,a){let u=yN(o<.9),f=yi(.84+e%5*.008,.95+e%5*.008,t),d=yM*(u.distance-n.z),h=.35+.65*f,m=n.x*d*o*h,g=Math.cos(u.angle),y=Math.sin(u.angle);a.x=m,a.y=u.lookY+n.y*d*h,a.z=n.z,a.scale=n.size*f,_M(a,e,r);let b=a.x;return a.x=b*g+a.z*y,a.z=a.z*g-b*y,a}var bv=.05,Pl=.3,Yi=po.height;function Il(n){let e=uo.clamp(n/Yi,0,1);return po.bottomRadius+(po.topRadius-po.bottomRadius)*Math.pow(e,1.35)}var qh=n=>Il(n)-bv,yv=Pl,qF=Pl+(Yi-Pl)*po.fillTo;function YF(n=32){let e=[];e.push(new he(0,0));for(let t=0;t<=4;t++){let r=-Math.PI/2*(1-t/4);e.push(new he(Il(0)-.06+Math.cos(r)*.06,.06+Math.sin(r)*.06))}for(let t=1;t<=n;t++){let r=.06+(Yi-.06)*t/n;e.push(new he(Il(r),r))}for(let t=1;t<6;t++){let r=Math.PI*t/6;e.push(new he(Il(Yi)-bv/2+Math.cos(r)*bv/2,Yi+Math.sin(r)*.025))}for(let t=n;t>=0;t--){let r=Pl+(Yi-Pl)*t/n;e.push(new he(qh(r),r))}return e.push(new he(0,Pl)),e}function $F(n=24){let e=[new he(0,yv+.005)];for(let t=0;t<=n;t++){let r=yv+.005+(Yi-yv)*t/n;e.push(new he(qh(r)-.008,r))}return e}var mo=di(fs(),1);var bc=di(Qo(),1),bN=3.2,Nl=28,Yh=.95,_v=Yi-.1,_N=n=>1+.16*Math.cos(n*8);function xM(n){let e=ts(Math.min(1,n/.025)),t=Math.sqrt(Math.max(0,1-ts(Math.max(0,(n-.86)/.14))));return .21*(1-.55*n)*e*t}function SN(n){let e=qh(Yi)-.12,t=[];for(let m=0;m<=240;m++){let g=m/240,y=g*bN*Math.PI*2,b=e*Math.pow(1-g,.85)+.015,_=g*Yh*.88+Math.pow(Math.max(0,g-.9)/.1,2)*Yh*.12;t.push(new U(Math.cos(y)*b,_,Math.sin(y)*b))}let r=new cl(t),o=r.computeFrenetFrames(n,!1),a=[],u=[],f=new U,d=new U;for(let m=0;m<=n;m++){let g=m/n;r.getPointAt(g,f);let y=o.normals[m],b=o.binormals[m],_=xM(g);for(let w=0;w<=Nl;w++){let x=w/Nl*Math.PI*2+g*7,S=_*_N(x-g*7);d.copy(f).addScaledVector(y,Math.cos(x)*S).addScaledVector(b,Math.sin(x)*S),a.push(d.x,d.y,d.z)}}for(let m=0;m<n;m++)for(let g=0;g<Nl;g++){let y=m*(Nl+1)+g,b=y+Nl+1;u.push(y,b,y+1,b,b+1,y+1)}let h=new xn;return h.setAttribute("position",new Et(a,3)),h.setIndex(u),h.computeVertexNormals(),{geometry:h,curve:r}}function xN({settings:n}){let e=n.creamSteps,{geometry:t,curve:r}=(0,mo.useMemo)(()=>SN(e),[e]),o=(0,mo.useRef)(null),a=(0,mo.useRef)(null),u=(0,mo.useMemo)(()=>{let h=new je(po.cream),m=n.physicalMaterials?new Dn({color:h,roughness:.55,sheen:1,sheenColor:new je("#ffffff"),sheenRoughness:.45,clearcoat:.15}):new Zt({color:h,roughness:.6});return m.emissive=new je("#fff3e6").multiplyScalar(.12),m},[n.physicalMaterials]),f=(0,mo.useMemo)(()=>new Zr(1,20,14),[]),d=(0,mo.useMemo)(()=>new U,[]);return dc(()=>{let h=Q1(Ua.current),m=Math.floor(h*e);if(t.setDrawRange(0,m*Nl*6),o.current&&(o.current.visible=m>0),a.current){let g=m/e;a.current.visible=h>0&&h<1,r.getPointAt(Math.min(g,1),d),a.current.position.copy(d),a.current.scale.setScalar(Math.max(xM(g)*1.02,.001))}}),(0,bc.jsxs)("group",{position:[0,_v,0],children:[(0,bc.jsx)("mesh",{ref:o,geometry:t,material:u,visible:!1}),(0,bc.jsx)("mesh",{ref:a,geometry:f,material:u,visible:!1})]})}var Ri=di(Qo(),1);function MN(n,e,t){let r=vi(20261213),o=[];for(let a=0;a<n;a++){let u=a>=e,f=a%5===0?"near":a%3===0?"far":"mid",d=f==="near"?at(r,1.5,3):f==="far"?at(r,-6,-3):at(r,-2.5,.5),h=at(r,-1.05,1.05),m=at(r,-1,1);if(t){m=a%2===0?at(r,.5,.76):at(r,-.72,-.52);let b=Math.ceil(n/2);h=-1+(Math.floor(a/2)+a%2*.5+.5)/b*2+at(r,-.12,.12)}else Math.abs(h)<.62&&Math.abs(m)<.8&&(h=Math.sign(h||1)*at(r,.66,1.05));let g=new Qn().setFromEuler(new si(at(r,-.9,.9),at(r,0,Math.PI*2),at(r,-.9,.9))),y=(t?.75:1)*(u?.45:1);o.push({nx:h,ny:m,z:d,scale:y*(f==="near"?at(r,.34,.42):f==="far"?at(r,.32,.42):at(r,.26,.36)),tilt:g,spinAxis:new U(at(r,-1,1),at(r,.4,1),at(r,-1,1)).normalize(),spinSpeed:at(r,.12,.35)*(r()>.5?1:-1),bobSpeed:at(r,.4,.8),bobAmount:at(r,.08,.2),phase:r()*Math.PI*2,lift:at(r,.3,.9)})}return o}var wN=new Qn().setFromEuler(Cs.cream?new si(.25,.6,-.3):new si(0,.5,.2)),Sv=Cs.cream?new U(.05,pc+_v+Yh-.05,.08):new U(-Math.cos(.5),0,Math.sin(.5)).multiplyScalar(Il(Yi)+.1).setY(pc+Yi+.08),EN=new U(0,1,0),TN=Cs.cream?.36:.52,MM=Math.tan(uo.degToRad(35/2))*na;function $h({variants:n,count:e,pieces:t,garnish:r=0,flat:o=[]}){let a=uv(b=>b.size.width/b.size.height),u=a<.9,f=e+t,d=(0,Ci.useMemo)(()=>MN(f,e,u),[f,e,u]),h=(0,Ci.useMemo)(()=>Z1(f),[f]),m=n.map((b,_)=>d.filter((w,x)=>x%n.length===_).length+(_===r?1:0)),g=(0,Ci.useRef)([]),y=(0,Ci.useMemo)(()=>({m:new ft,p:new U,q:new Qn,spin:new Qn,e:new si,s:new U,pose:{x:0,y:0,z:0,angle:0,scale:0},around:{x:0,y:0,z:0,scale:0,angle:0,tilt:0}}),[]);return dc(()=>{let b=Ua.time,_=Ua.current,w=n.length,x=bM[u?"portrait":"landscape"].berries;for(let M=0;M<d.length;M++){let I=d[M],T=_>.8&&M<x.length&&!Ua.capture?SM(x[M],M+20,_,b,a,y.around):nM(I,h[M],_,b,MM*a,MM,y.pose);y.spin.setFromAxisAngle(I.spinAxis,T.angle),o.includes(M%w)?y.q.setFromEuler(y.e.set(Math.sin(T.angle+M)*.35,(_>.8?.5:0)+Math.sin(T.angle*.8+M*2)*.6,I.phase+T.angle*.4)):y.q.copy(I.tilt).multiply(y.spin),y.m.compose(y.p.set(T.x,T.y,T.z),y.q,y.s.setScalar(T.scale));let L=g.current[M%w];if(L)for(let N of L)N?.setMatrixAt(Math.floor(M/w),y.m)}let S=K1(_);y.spin.setFromAxisAngle(EN,(1-ts(S))*2.2+(Cs.cream?Math.sin(b*.6)*.05:0)),y.q.copy(wN).multiply(y.spin),y.m.compose(y.p.set(Sv.x,Sv.y+iM(S),Sv.z),y.q,y.s.setScalar(TN*rM(S)));for(let M of g.current[r]??[])M?.setMatrixAt(m[r]-1,y.m);for(let M of g.current)for(let I of M??[])I&&(I.instanceMatrix.needsUpdate=!0)}),(0,Ri.jsx)("group",{children:n.map((b,_)=>b.map((w,x)=>(0,Ri.jsx)("instancedMesh",{ref:S=>{(g.current[_]??=[])[x]=S},args:[w.geometry,w.material,m[_]],frustumCulled:!1},`${_}-${x}-${w.geometry.uuid}`)))})}function wM({settings:n}){let e=(0,Ci.useMemo)(()=>[pv(n.detail,n.physicalMaterials)],[n.detail,n.physicalMaterials]);return(0,Ri.jsx)($h,{variants:e,count:n.strawberries,pieces:n.pieces})}function AN({settings:n}){let e=(0,Ci.useMemo)(()=>{let{detail:t,physicalMaterials:r}=n,o=[Xh(t,r,5,.85),Xh(t,r,9,.45),vM(r)];return o.forEach(Rl),o},[n]);return(0,Ri.jsx)($h,{variants:e,count:n.strawberries,pieces:n.pieces,garnish:2})}var RN=[2,5];function CN({settings:n}){let e=(0,Ci.useMemo)(()=>{let{detail:t,physicalMaterials:r}=n,o=[aM(t,r),uM(t,r),cM(r),pv(t,r),Xh(t,r,5,.85),[lM(r)]];return o.forEach(Rl),o},[n]);return(0,Ri.jsx)($h,{variants:e,count:n.strawberries,pieces:n.pieces,garnish:5,flat:RN})}var PN={chocolate:n=>[gc(n,3,2),[dM(n)],gc(n,1,2,"#8a4a26"),gc(n,2,2,"#56280f")],brownie:n=>[hM(n,3),gc(n,2,1),vv(n,11)],rose:n=>[[vc(n,"#d81e63","#f27aa9",.55)],[vc(n,"#ef5a96","#ffc0d9",.35)],[vc(n,"#c4124f","#ea5b90",.75)],[pM(n)]]},IN={chocolate:[0,2,3],brownie:[0,1],rose:[]};function NN({kind:n,settings:e}){let t=(0,Ci.useMemo)(()=>{let r=PN[n](e.physicalMaterials);return r.forEach(Rl),r},[n,e]);return(0,Ri.jsx)($h,{variants:t,count:e.strawberries,pieces:e.pieces,garnish:t.length-1,flat:IN[n]})}var LN=(0,Ci.lazy)(()=>import("./ModelBerries-G77J47Z4.js"));function kN({settings:n}){return Al==="mixed"?(0,Ri.jsx)(CN,{settings:n}):Al==="mango"?(0,Ri.jsx)(AN,{settings:n}):Al!=="strawberry"?(0,Ri.jsx)(NN,{kind:Al,settings:n}):G1.length===0?(0,Ri.jsx)(wM,{settings:n}):(0,Ri.jsx)(Ci.Suspense,{fallback:(0,Ri.jsx)(wM,{settings:n}),children:(0,Ri.jsx)(LN,{settings:n})})}export{fs as a,ao as b,mi as c,yn as d,hS as e,bS as f,jg as g,n0 as h,td as i,Wr as j,nd as k,Gn as l,kS as m,Yu as n,pi as o,Dd as p,Es as q,Cr as r,_u as s,id as t,FS as u,US as v,zS as w,Sn as x,wT as y,uo as z,he as A,Qn as B,U as C,ri as D,jt as E,ft as F,si as G,Ln as H,Oo as I,je as J,wu as K,Gi as L,an as M,sr as N,xn as O,ad as P,ld as Q,$r as R,ud as S,Wi as T,pg as U,cd as V,mg as W,ll as X,gg as Y,dd as Z,Au as _,vg as $,yg as aa,md as ba,_g as ca,jr as da,Sg as ea,wr as fa,Er as ga,xs as ha,Ar as ia,Tg as ja,Zr as ka,Zt as la,Dn as ma,ro as na,dl as oa,hl as pa,Vu as qa,Ag as ra,rx as sa,so as ta,Cg as ua,Pg as va,Jn as wa,Ng as xa,kg as ya,Xo as za,Fg as Aa,Ug as Ba,zg as Ca,Og as Da,ml as Ea,on as Fa,nc as Ga,Qo as Ha,uv as Ia,dc as Ja,cv as Ka,XI as La,tN as Ma,Al as Na,Cs as Oa,oN as Pa,ta as Qa,po as Ra,pc as Sa,na as Ta,vi as Ua,at as Va,Cl as Wa,ts as Xa,yi as Ya,j1 as Za,oF as _a,Z1 as $a,aF as ab,lF as bb,uF as cb,J1 as db,cF as eb,$1 as fb,fF as gb,dF as hb,yN as ib,bM as jb,VF as kb,GF as lb,SM as mb,G1 as nb,bF as ob,_F as pb,lM as qb,gc as rb,dM as sb,hM as tb,vc as ub,zF as vb,tF as wb,Rl as xb,Pl as yb,Il as zb,qh as Ab,yv as Bb,qF as Cb,YF as Db,$F as Eb,xN as Fb,$h as Gb,kN as Hb};
