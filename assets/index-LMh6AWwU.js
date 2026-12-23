(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=t(o);fetch(o.href,c)}})();var Cu={exports:{}},Oa={},Nu={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xp;function Fx(){if(Xp)return gt;Xp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),M=Symbol.iterator;function v(F){return F===null||typeof F!="object"?null:(F=M&&F[M]||F["@@iterator"],typeof F=="function"?F:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,C={};function y(F,J,Ie){this.props=F,this.context=J,this.refs=C,this.updater=Ie||E}y.prototype.isReactComponent={},y.prototype.setState=function(F,J){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,J,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function S(){}S.prototype=y.prototype;function P(F,J,Ie){this.props=F,this.context=J,this.refs=C,this.updater=Ie||E}var O=P.prototype=new S;O.constructor=P,w(O,y.prototype),O.isPureReactComponent=!0;var L=Array.isArray,U=Object.prototype.hasOwnProperty,N={current:null},x={key:!0,ref:!0,__self:!0,__source:!0};function R(F,J,Ie){var ne,me={},Me=null,De=null;if(J!=null)for(ne in J.ref!==void 0&&(De=J.ref),J.key!==void 0&&(Me=""+J.key),J)U.call(J,ne)&&!x.hasOwnProperty(ne)&&(me[ne]=J[ne]);var xe=arguments.length-2;if(xe===1)me.children=Ie;else if(1<xe){for(var ke=Array(xe),vt=0;vt<xe;vt++)ke[vt]=arguments[vt+2];me.children=ke}if(F&&F.defaultProps)for(ne in xe=F.defaultProps,xe)me[ne]===void 0&&(me[ne]=xe[ne]);return{$$typeof:s,type:F,key:Me,ref:De,props:me,_owner:N.current}}function V(F,J){return{$$typeof:s,type:F.type,key:J,ref:F.ref,props:F.props,_owner:F._owner}}function k(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function Y(F){var J={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ie){return J[Ie]})}var Z=/\/+/g;function G(F,J){return typeof F=="object"&&F!==null&&F.key!=null?Y(""+F.key):J.toString(36)}function re(F,J,Ie,ne,me){var Me=typeof F;(Me==="undefined"||Me==="boolean")&&(F=null);var De=!1;if(F===null)De=!0;else switch(Me){case"string":case"number":De=!0;break;case"object":switch(F.$$typeof){case s:case e:De=!0}}if(De)return De=F,me=me(De),F=ne===""?"."+G(De,0):ne,L(me)?(Ie="",F!=null&&(Ie=F.replace(Z,"$&/")+"/"),re(me,J,Ie,"",function(vt){return vt})):me!=null&&(k(me)&&(me=V(me,Ie+(!me.key||De&&De.key===me.key?"":(""+me.key).replace(Z,"$&/")+"/")+F)),J.push(me)),1;if(De=0,ne=ne===""?".":ne+":",L(F))for(var xe=0;xe<F.length;xe++){Me=F[xe];var ke=ne+G(Me,xe);De+=re(Me,J,Ie,ke,me)}else if(ke=v(F),typeof ke=="function")for(F=ke.call(F),xe=0;!(Me=F.next()).done;)Me=Me.value,ke=ne+G(Me,xe++),De+=re(Me,J,Ie,ke,me);else if(Me==="object")throw J=String(F),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.");return De}function se(F,J,Ie){if(F==null)return F;var ne=[],me=0;return re(F,ne,"","",function(Me){return J.call(Ie,Me,me++)}),ne}function de(F){if(F._status===-1){var J=F._result;J=J(),J.then(function(Ie){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ie)},function(Ie){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ie)}),F._status===-1&&(F._status=0,F._result=J)}if(F._status===1)return F._result.default;throw F._result}var $={current:null},j={transition:null},q={ReactCurrentDispatcher:$,ReactCurrentBatchConfig:j,ReactCurrentOwner:N};function K(){throw Error("act(...) is not supported in production builds of React.")}return gt.Children={map:se,forEach:function(F,J,Ie){se(F,function(){J.apply(this,arguments)},Ie)},count:function(F){var J=0;return se(F,function(){J++}),J},toArray:function(F){return se(F,function(J){return J})||[]},only:function(F){if(!k(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},gt.Component=y,gt.Fragment=t,gt.Profiler=o,gt.PureComponent=P,gt.StrictMode=r,gt.Suspense=p,gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,gt.act=K,gt.cloneElement=function(F,J,Ie){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ne=w({},F.props),me=F.key,Me=F.ref,De=F._owner;if(J!=null){if(J.ref!==void 0&&(Me=J.ref,De=N.current),J.key!==void 0&&(me=""+J.key),F.type&&F.type.defaultProps)var xe=F.type.defaultProps;for(ke in J)U.call(J,ke)&&!x.hasOwnProperty(ke)&&(ne[ke]=J[ke]===void 0&&xe!==void 0?xe[ke]:J[ke])}var ke=arguments.length-2;if(ke===1)ne.children=Ie;else if(1<ke){xe=Array(ke);for(var vt=0;vt<ke;vt++)xe[vt]=arguments[vt+2];ne.children=xe}return{$$typeof:s,type:F.type,key:me,ref:Me,props:ne,_owner:De}},gt.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:c,_context:F},F.Consumer=F},gt.createElement=R,gt.createFactory=function(F){var J=R.bind(null,F);return J.type=F,J},gt.createRef=function(){return{current:null}},gt.forwardRef=function(F){return{$$typeof:f,render:F}},gt.isValidElement=k,gt.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:de}},gt.memo=function(F,J){return{$$typeof:m,type:F,compare:J===void 0?null:J}},gt.startTransition=function(F){var J=j.transition;j.transition={};try{F()}finally{j.transition=J}},gt.unstable_act=K,gt.useCallback=function(F,J){return $.current.useCallback(F,J)},gt.useContext=function(F){return $.current.useContext(F)},gt.useDebugValue=function(){},gt.useDeferredValue=function(F){return $.current.useDeferredValue(F)},gt.useEffect=function(F,J){return $.current.useEffect(F,J)},gt.useId=function(){return $.current.useId()},gt.useImperativeHandle=function(F,J,Ie){return $.current.useImperativeHandle(F,J,Ie)},gt.useInsertionEffect=function(F,J){return $.current.useInsertionEffect(F,J)},gt.useLayoutEffect=function(F,J){return $.current.useLayoutEffect(F,J)},gt.useMemo=function(F,J){return $.current.useMemo(F,J)},gt.useReducer=function(F,J,Ie){return $.current.useReducer(F,J,Ie)},gt.useRef=function(F){return $.current.useRef(F)},gt.useState=function(F){return $.current.useState(F)},gt.useSyncExternalStore=function(F,J,Ie){return $.current.useSyncExternalStore(F,J,Ie)},gt.useTransition=function(){return $.current.useTransition()},gt.version="18.3.1",gt}var jp;function af(){return jp||(jp=1,Nu.exports=Fx()),Nu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function Ux(){if(qp)return Oa;qp=1;var s=af(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function u(f,p,m){var g,M={},v=null,E=null;m!==void 0&&(v=""+m),p.key!==void 0&&(v=""+p.key),p.ref!==void 0&&(E=p.ref);for(g in p)r.call(p,g)&&!c.hasOwnProperty(g)&&(M[g]=p[g]);if(f&&f.defaultProps)for(g in p=f.defaultProps,p)M[g]===void 0&&(M[g]=p[g]);return{$$typeof:e,type:f,key:v,ref:E,props:M,_owner:o.current}}return Oa.Fragment=t,Oa.jsx=u,Oa.jsxs=u,Oa}var Yp;function Ox(){return Yp||(Yp=1,Cu.exports=Ux()),Cu.exports}var _=Ox(),Ct=af(),rl={},Pu={exports:{}},Vn={},Du={exports:{}},Lu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $p;function Bx(){return $p||($p=1,(function(s){function e(j,q){var K=j.length;j.push(q);e:for(;0<K;){var F=K-1>>>1,J=j[F];if(0<o(J,q))j[F]=q,j[K]=J,K=F;else break e}}function t(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var q=j[0],K=j.pop();if(K!==q){j[0]=K;e:for(var F=0,J=j.length,Ie=J>>>1;F<Ie;){var ne=2*(F+1)-1,me=j[ne],Me=ne+1,De=j[Me];if(0>o(me,K))Me<J&&0>o(De,me)?(j[F]=De,j[Me]=K,F=Me):(j[F]=me,j[ne]=K,F=ne);else if(Me<J&&0>o(De,K))j[F]=De,j[Me]=K,F=Me;else break e}}return q}function o(j,q){var K=j.sortIndex-q.sortIndex;return K!==0?K:j.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var p=[],m=[],g=1,M=null,v=3,E=!1,w=!1,C=!1,y=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function O(j){for(var q=t(m);q!==null;){if(q.callback===null)r(m);else if(q.startTime<=j)r(m),q.sortIndex=q.expirationTime,e(p,q);else break;q=t(m)}}function L(j){if(C=!1,O(j),!w)if(t(p)!==null)w=!0,de(U);else{var q=t(m);q!==null&&$(L,q.startTime-j)}}function U(j,q){w=!1,C&&(C=!1,S(R),R=-1),E=!0;var K=v;try{for(O(q),M=t(p);M!==null&&(!(M.expirationTime>q)||j&&!Y());){var F=M.callback;if(typeof F=="function"){M.callback=null,v=M.priorityLevel;var J=F(M.expirationTime<=q);q=s.unstable_now(),typeof J=="function"?M.callback=J:M===t(p)&&r(p),O(q)}else r(p);M=t(p)}if(M!==null)var Ie=!0;else{var ne=t(m);ne!==null&&$(L,ne.startTime-q),Ie=!1}return Ie}finally{M=null,v=K,E=!1}}var N=!1,x=null,R=-1,V=5,k=-1;function Y(){return!(s.unstable_now()-k<V)}function Z(){if(x!==null){var j=s.unstable_now();k=j;var q=!0;try{q=x(!0,j)}finally{q?G():(N=!1,x=null)}}else N=!1}var G;if(typeof P=="function")G=function(){P(Z)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,se=re.port2;re.port1.onmessage=Z,G=function(){se.postMessage(null)}}else G=function(){y(Z,0)};function de(j){x=j,N||(N=!0,G())}function $(j,q){R=y(function(){j(s.unstable_now())},q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){w||E||(w=!0,de(U))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(j){switch(v){case 1:case 2:case 3:var q=3;break;default:q=v}var K=v;v=q;try{return j()}finally{v=K}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,q){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var K=v;v=j;try{return q()}finally{v=K}},s.unstable_scheduleCallback=function(j,q,K){var F=s.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?F+K:F):K=F,j){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=K+J,j={id:g++,callback:q,priorityLevel:j,startTime:K,expirationTime:J,sortIndex:-1},K>F?(j.sortIndex=K,e(m,j),t(p)===null&&j===t(m)&&(C?(S(R),R=-1):C=!0,$(L,K-F))):(j.sortIndex=J,e(p,j),w||E||(w=!0,de(U))),j},s.unstable_shouldYield=Y,s.unstable_wrapCallback=function(j){var q=v;return function(){var K=v;v=q;try{return j.apply(this,arguments)}finally{v=K}}}})(Lu)),Lu}var Kp;function kx(){return Kp||(Kp=1,Du.exports=Bx()),Du.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zp;function zx(){if(Zp)return Vn;Zp=1;var s=af(),e=kx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},M={};function v(n){return p.call(M,n)?!0:p.call(g,n)?!1:m.test(n)?M[n]=!0:(g[n]=!0,!1)}function E(n,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,l){if(i===null||typeof i>"u"||E(n,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function C(n,i,a,l,d,h,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=h,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new C(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new C(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new C(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new C(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new C(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new C(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new C(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new C(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new C(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,P);y[i]=new C(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,P);y[i]=new C(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,P);y[i]=new C(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new C(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new C(n,1,!1,n.toLowerCase(),null,!0,!0)});function O(n,i,a,l){var d=y.hasOwnProperty(i)?y[i]:null;(d!==null?d.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,d,l)&&(a=null),l||d===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,l=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,l?n.setAttributeNS(l,i,a):n.setAttribute(i,a))))}var L=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),N=Symbol.for("react.portal"),x=Symbol.for("react.fragment"),R=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),k=Symbol.for("react.provider"),Y=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),se=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),$=Symbol.for("react.offscreen"),j=Symbol.iterator;function q(n){return n===null||typeof n!="object"?null:(n=j&&n[j]||n["@@iterator"],typeof n=="function"?n:null)}var K=Object.assign,F;function J(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var Ie=!1;function ne(n,i){if(!n||Ie)return"";Ie=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var l=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){l=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){l=ce}n()}}catch(ce){if(ce&&l&&typeof ce.stack=="string"){for(var d=ce.stack.split(`
`),h=l.stack.split(`
`),T=d.length-1,I=h.length-1;1<=T&&0<=I&&d[T]!==h[I];)I--;for(;1<=T&&0<=I;T--,I--)if(d[T]!==h[I]){if(T!==1||I!==1)do if(T--,I--,0>I||d[T]!==h[I]){var H=`
`+d[T].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=T&&0<=I);break}}}finally{Ie=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?J(n):""}function me(n){switch(n.tag){case 5:return J(n.type);case 16:return J("Lazy");case 13:return J("Suspense");case 19:return J("SuspenseList");case 0:case 2:case 15:return n=ne(n.type,!1),n;case 11:return n=ne(n.type.render,!1),n;case 1:return n=ne(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case x:return"Fragment";case N:return"Portal";case V:return"Profiler";case R:return"StrictMode";case G:return"Suspense";case re:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Y:return(n.displayName||"Context")+".Consumer";case k:return(n._context.displayName||"Context")+".Provider";case Z:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case se:return i=n.displayName||null,i!==null?i:Me(n.type)||"Memo";case de:i=n._payload,n=n._init;try{return Me(n(i))}catch{}}return null}function De(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===R?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function xe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ke(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function vt(n){var i=ke(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),l=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,h=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(T){l=""+T,h.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(T){l=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Je(n){n._valueTracker||(n._valueTracker=vt(n))}function wt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return n&&(l=ke(n)?n.checked?"true":"false":n.value),n=l,n!==a?(i.setValue(n),!0):!1}function bt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ut(n,i){var a=i.checked;return K({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function mt(n,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=xe(i.value!=null?i.value:a),n._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function dt(n,i){i=i.checked,i!=null&&O(n,"checked",i,!1)}function Bt(n,i){dt(n,i);var a=xe(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?kt(n,i.type,a):i.hasOwnProperty("defaultValue")&&kt(n,i.type,xe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Nt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function kt(n,i,a){(i!=="number"||bt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var _t=Array.isArray;function Kt(n,i,a,l){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&l&&(n[a].defaultSelected=!0)}else{for(a=""+xe(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,l&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function ln(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return K({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Dn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(_t(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:xe(a)}}function W(n,i){var a=xe(i.value),l=xe(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),l!=null&&(n.defaultValue=""+l)}function Ln(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Ot(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ft(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Ot(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Re,Qt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,l,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Qe(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var rt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys(rt).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),rt[i]=rt[n]})});function A(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||rt.hasOwnProperty(n)&&rt[n]?(""+i).trim():i+"px"}function ee(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,d=A(a,i[a],l);a==="float"&&(a="cssFloat"),l?n.setProperty(a,d):n[a]=d}}var _e=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pe(n,i){if(i){if(_e[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function be(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ce=null;function fe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var he=null,Te=null,ze=null;function B(n){if(n=Ma(n)){if(typeof he!="function")throw Error(t(280));var i=n.stateNode;i&&(i=_o(i),he(n.stateNode,n.type,i))}}function ue(n){Te?ze?ze.push(n):ze=[n]:Te=n}function ve(){if(Te){var n=Te,i=ze;if(ze=Te=null,B(n),i)for(n=0;n<i.length;n++)B(i[n])}}function we(n,i){return n(i)}function Le(){}var Fe=!1;function tt(n,i,a){if(Fe)return n(i,a);Fe=!0;try{return we(n,i,a)}finally{Fe=!1,(Te!==null||ze!==null)&&(Le(),ve())}}function ge(n,i){var a=n.stateNode;if(a===null)return null;var l=_o(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var lt=!1;if(f)try{var Ve={};Object.defineProperty(Ve,"passive",{get:function(){lt=!0}}),window.addEventListener("test",Ve,Ve),window.removeEventListener("test",Ve,Ve)}catch{lt=!1}function Ue(n,i,a,l,d,h,T,I,H){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(Se){this.onError(Se)}}var at=!1,Vt=null,wn=!1,ss=null,na={onError:function(n){at=!0,Vt=n}};function Ql(n,i,a,l,d,h,T,I,H){at=!1,Vt=null,Ue.apply(na,arguments)}function Qa(n,i,a,l,d,h,T,I,H){if(Ql.apply(this,arguments),at){if(at){var ce=Vt;at=!1,Vt=null}else throw Error(t(198));wn||(wn=!0,ss=ce)}}function Ei(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function wi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function as(n){if(Ei(n)!==n)throw Error(t(188))}function eo(n){var i=n.alternate;if(!i){if(i=Ei(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,l=i;;){var d=a.return;if(d===null)break;var h=d.alternate;if(h===null){if(l=d.return,l!==null){a=l;continue}break}if(d.child===h.child){for(h=d.child;h;){if(h===a)return as(d),n;if(h===l)return as(d),i;h=h.sibling}throw Error(t(188))}if(a.return!==l.return)a=d,l=h;else{for(var T=!1,I=d.child;I;){if(I===a){T=!0,a=d,l=h;break}if(I===l){T=!0,l=d,a=h;break}I=I.sibling}if(!T){for(I=h.child;I;){if(I===a){T=!0,a=h,l=d;break}if(I===l){T=!0,l=h,a=d;break}I=I.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==l)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ia(n){return n=eo(n),n!==null?Fr(n):null}function Fr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Fr(n);if(i!==null)return i;n=n.sibling}return null}var ra=e.unstable_scheduleCallback,sa=e.unstable_cancelCallback,Ur=e.unstable_shouldYield,ec=e.unstable_requestPaint,qt=e.unstable_now,to=e.unstable_getCurrentPriorityLevel,aa=e.unstable_ImmediatePriority,no=e.unstable_UserBlockingPriority,os=e.unstable_NormalPriority,io=e.unstable_LowPriority,b=e.unstable_IdlePriority,z=null,ae=null;function te(n){if(ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(z,n,void 0,(n.current.flags&128)===128)}catch{}}var Q=Math.clz32?Math.clz32:Pe,Ne=Math.log,We=Math.LN2;function Pe(n){return n>>>=0,n===0?32:31-(Ne(n)/We|0)|0}var Oe=64,Ze=4194304;function et(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ft(n,i){var a=n.pendingLanes;if(a===0)return 0;var l=0,d=n.suspendedLanes,h=n.pingedLanes,T=a&268435455;if(T!==0){var I=T&~d;I!==0?l=et(I):(h&=T,h!==0&&(l=et(h)))}else T=a&~d,T!==0?l=et(T):h!==0&&(l=et(h));if(l===0)return 0;if(i!==0&&i!==l&&(i&d)===0&&(d=l&-l,h=i&-i,d>=h||d===16&&(h&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=l;0<i;)a=31-Q(i),d=1<<a,l|=n[a],i&=~d;return l}function qe(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ht(n,i){for(var a=n.suspendedLanes,l=n.pingedLanes,d=n.expirationTimes,h=n.pendingLanes;0<h;){var T=31-Q(h),I=1<<T,H=d[T];H===-1?((I&a)===0||(I&l)!==0)&&(d[T]=qe(I,i)):H<=i&&(n.expiredLanes|=I),h&=~I}}function zt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Lt(){var n=Oe;return Oe<<=1,(Oe&4194240)===0&&(Oe=64),n}function Pt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function en(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Q(i),n[i]=a}function Xe(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-Q(a),h=1<<d;i[d]=0,l[d]=-1,n[d]=-1,a&=~h}}function cn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var l=31-Q(a),d=1<<l;d&i|n[l]&i&&(n[l]|=i),a&=~d}}var $e=0;function Ti(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var un,sr,ui,Ai,yt,tn=!1,Tn=[],Tt=null,Ut=null,dn=null,ar=new Map,oa=new Map,or=[],i0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Rf(n,i){switch(n){case"focusin":case"focusout":Tt=null;break;case"dragenter":case"dragleave":Ut=null;break;case"mouseover":case"mouseout":dn=null;break;case"pointerover":case"pointerout":ar.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":oa.delete(i.pointerId)}}function la(n,i,a,l,d,h){return n===null||n.nativeEvent!==h?(n={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:h,targetContainers:[d]},i!==null&&(i=Ma(i),i!==null&&sr(i)),n):(n.eventSystemFlags|=l,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function r0(n,i,a,l,d){switch(i){case"focusin":return Tt=la(Tt,n,i,a,l,d),!0;case"dragenter":return Ut=la(Ut,n,i,a,l,d),!0;case"mouseover":return dn=la(dn,n,i,a,l,d),!0;case"pointerover":var h=d.pointerId;return ar.set(h,la(ar.get(h)||null,n,i,a,l,d)),!0;case"gotpointercapture":return h=d.pointerId,oa.set(h,la(oa.get(h)||null,n,i,a,l,d)),!0}return!1}function Cf(n){var i=Or(n.target);if(i!==null){var a=Ei(i);if(a!==null){if(i=a.tag,i===13){if(i=wi(a),i!==null){n.blockedOn=i,yt(n.priority,function(){ui(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ro(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=nc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var l=new a.constructor(a.type,a);Ce=l,a.target.dispatchEvent(l),Ce=null}else return i=Ma(a),i!==null&&sr(i),n.blockedOn=a,!1;i.shift()}return!0}function Nf(n,i,a){ro(n)&&a.delete(i)}function s0(){tn=!1,Tt!==null&&ro(Tt)&&(Tt=null),Ut!==null&&ro(Ut)&&(Ut=null),dn!==null&&ro(dn)&&(dn=null),ar.forEach(Nf),oa.forEach(Nf)}function ca(n,i){n.blockedOn===i&&(n.blockedOn=null,tn||(tn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,s0)))}function ua(n){function i(d){return ca(d,n)}if(0<Tn.length){ca(Tn[0],n);for(var a=1;a<Tn.length;a++){var l=Tn[a];l.blockedOn===n&&(l.blockedOn=null)}}for(Tt!==null&&ca(Tt,n),Ut!==null&&ca(Ut,n),dn!==null&&ca(dn,n),ar.forEach(i),oa.forEach(i),a=0;a<or.length;a++)l=or[a],l.blockedOn===n&&(l.blockedOn=null);for(;0<or.length&&(a=or[0],a.blockedOn===null);)Cf(a),a.blockedOn===null&&or.shift()}var ls=L.ReactCurrentBatchConfig,so=!0;function a0(n,i,a,l){var d=$e,h=ls.transition;ls.transition=null;try{$e=1,tc(n,i,a,l)}finally{$e=d,ls.transition=h}}function o0(n,i,a,l){var d=$e,h=ls.transition;ls.transition=null;try{$e=4,tc(n,i,a,l)}finally{$e=d,ls.transition=h}}function tc(n,i,a,l){if(so){var d=nc(n,i,a,l);if(d===null)_c(n,i,l,ao,a),Rf(n,l);else if(r0(d,n,i,a,l))l.stopPropagation();else if(Rf(n,l),i&4&&-1<i0.indexOf(n)){for(;d!==null;){var h=Ma(d);if(h!==null&&un(h),h=nc(n,i,a,l),h===null&&_c(n,i,l,ao,a),h===d)break;d=h}d!==null&&l.stopPropagation()}else _c(n,i,l,null,a)}}var ao=null;function nc(n,i,a,l){if(ao=null,n=fe(l),n=Or(n),n!==null)if(i=Ei(n),i===null)n=null;else if(a=i.tag,a===13){if(n=wi(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return ao=n,null}function Pf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(to()){case aa:return 1;case no:return 4;case os:case io:return 16;case b:return 536870912;default:return 16}default:return 16}}var lr=null,ic=null,oo=null;function Df(){if(oo)return oo;var n,i=ic,a=i.length,l,d="value"in lr?lr.value:lr.textContent,h=d.length;for(n=0;n<a&&i[n]===d[n];n++);var T=a-n;for(l=1;l<=T&&i[a-l]===d[h-l];l++);return oo=d.slice(n,1<l?1-l:void 0)}function lo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function co(){return!0}function Lf(){return!1}function jn(n){function i(a,l,d,h,T){this._reactName=a,this._targetInst=d,this.type=l,this.nativeEvent=h,this.target=T,this.currentTarget=null;for(var I in n)n.hasOwnProperty(I)&&(a=n[I],this[I]=a?a(h):h[I]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?co:Lf,this.isPropagationStopped=Lf,this}return K(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=co)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=co)},persist:function(){},isPersistent:co}),i}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rc=jn(cs),da=K({},cs,{view:0,detail:0}),l0=jn(da),sc,ac,fa,uo=K({},da,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==fa&&(fa&&n.type==="mousemove"?(sc=n.screenX-fa.screenX,ac=n.screenY-fa.screenY):ac=sc=0,fa=n),sc)},movementY:function(n){return"movementY"in n?n.movementY:ac}}),If=jn(uo),c0=K({},uo,{dataTransfer:0}),u0=jn(c0),d0=K({},da,{relatedTarget:0}),oc=jn(d0),f0=K({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),h0=jn(f0),p0=K({},cs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),m0=jn(p0),g0=K({},cs,{data:0}),Ff=jn(g0),x0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},v0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function y0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=_0[n])?!!i[n]:!1}function lc(){return y0}var S0=K({},da,{key:function(n){if(n.key){var i=x0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=lo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?v0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lc,charCode:function(n){return n.type==="keypress"?lo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?lo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),M0=jn(S0),E0=K({},uo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Uf=jn(E0),w0=K({},da,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lc}),T0=jn(w0),A0=K({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),b0=jn(A0),R0=K({},uo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),C0=jn(R0),N0=[9,13,27,32],cc=f&&"CompositionEvent"in window,ha=null;f&&"documentMode"in document&&(ha=document.documentMode);var P0=f&&"TextEvent"in window&&!ha,Of=f&&(!cc||ha&&8<ha&&11>=ha),Bf=" ",kf=!1;function zf(n,i){switch(n){case"keyup":return N0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var us=!1;function D0(n,i){switch(n){case"compositionend":return Hf(i);case"keypress":return i.which!==32?null:(kf=!0,Bf);case"textInput":return n=i.data,n===Bf&&kf?null:n;default:return null}}function L0(n,i){if(us)return n==="compositionend"||!cc&&zf(n,i)?(n=Df(),oo=ic=lr=null,us=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Of&&i.locale!=="ko"?null:i.data;default:return null}}var I0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!I0[n.type]:i==="textarea"}function Vf(n,i,a,l){ue(l),i=go(i,"onChange"),0<i.length&&(a=new rc("onChange","change",null,a,l),n.push({event:a,listeners:i}))}var pa=null,ma=null;function F0(n){oh(n,0)}function fo(n){var i=ms(n);if(wt(i))return n}function U0(n,i){if(n==="change")return i}var Wf=!1;if(f){var uc;if(f){var dc="oninput"in document;if(!dc){var Xf=document.createElement("div");Xf.setAttribute("oninput","return;"),dc=typeof Xf.oninput=="function"}uc=dc}else uc=!1;Wf=uc&&(!document.documentMode||9<document.documentMode)}function jf(){pa&&(pa.detachEvent("onpropertychange",qf),ma=pa=null)}function qf(n){if(n.propertyName==="value"&&fo(ma)){var i=[];Vf(i,ma,n,fe(n)),tt(F0,i)}}function O0(n,i,a){n==="focusin"?(jf(),pa=i,ma=a,pa.attachEvent("onpropertychange",qf)):n==="focusout"&&jf()}function B0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return fo(ma)}function k0(n,i){if(n==="click")return fo(i)}function z0(n,i){if(n==="input"||n==="change")return fo(i)}function H0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var di=typeof Object.is=="function"?Object.is:H0;function ga(n,i){if(di(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var d=a[l];if(!p.call(i,d)||!di(n[d],i[d]))return!1}return!0}function Yf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function $f(n,i){var a=Yf(n);n=0;for(var l;a;){if(a.nodeType===3){if(l=n+a.textContent.length,n<=i&&l>=i)return{node:a,offset:i-n};n=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Yf(a)}}function Kf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Kf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Zf(){for(var n=window,i=bt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=bt(n.document)}return i}function fc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function G0(n){var i=Zf(),a=n.focusedElem,l=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Kf(a.ownerDocument.documentElement,a)){if(l!==null&&fc(a)){if(i=l.start,n=l.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,h=Math.min(l.start,d);l=l.end===void 0?h:Math.min(l.end,d),!n.extend&&h>l&&(d=l,l=h,h=d),d=$f(a,h);var T=$f(a,l);d&&T&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),h>l?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var V0=f&&"documentMode"in document&&11>=document.documentMode,ds=null,hc=null,xa=null,pc=!1;function Jf(n,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;pc||ds==null||ds!==bt(l)||(l=ds,"selectionStart"in l&&fc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),xa&&ga(xa,l)||(xa=l,l=go(hc,"onSelect"),0<l.length&&(i=new rc("onSelect","select",null,i,a),n.push({event:i,listeners:l}),i.target=ds)))}function ho(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var fs={animationend:ho("Animation","AnimationEnd"),animationiteration:ho("Animation","AnimationIteration"),animationstart:ho("Animation","AnimationStart"),transitionend:ho("Transition","TransitionEnd")},mc={},Qf={};f&&(Qf=document.createElement("div").style,"AnimationEvent"in window||(delete fs.animationend.animation,delete fs.animationiteration.animation,delete fs.animationstart.animation),"TransitionEvent"in window||delete fs.transitionend.transition);function po(n){if(mc[n])return mc[n];if(!fs[n])return n;var i=fs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Qf)return mc[n]=i[a];return n}var eh=po("animationend"),th=po("animationiteration"),nh=po("animationstart"),ih=po("transitionend"),rh=new Map,sh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function cr(n,i){rh.set(n,i),c(i,[n])}for(var gc=0;gc<sh.length;gc++){var xc=sh[gc],W0=xc.toLowerCase(),X0=xc[0].toUpperCase()+xc.slice(1);cr(W0,"on"+X0)}cr(eh,"onAnimationEnd"),cr(th,"onAnimationIteration"),cr(nh,"onAnimationStart"),cr("dblclick","onDoubleClick"),cr("focusin","onFocus"),cr("focusout","onBlur"),cr(ih,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var va="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),j0=new Set("cancel close invalid load scroll toggle".split(" ").concat(va));function ah(n,i,a){var l=n.type||"unknown-event";n.currentTarget=a,Qa(l,i,void 0,n),n.currentTarget=null}function oh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var l=n[a],d=l.event;l=l.listeners;e:{var h=void 0;if(i)for(var T=l.length-1;0<=T;T--){var I=l[T],H=I.instance,ce=I.currentTarget;if(I=I.listener,H!==h&&d.isPropagationStopped())break e;ah(d,I,ce),h=H}else for(T=0;T<l.length;T++){if(I=l[T],H=I.instance,ce=I.currentTarget,I=I.listener,H!==h&&d.isPropagationStopped())break e;ah(d,I,ce),h=H}}}if(wn)throw n=ss,wn=!1,ss=null,n}function Wt(n,i){var a=i[Tc];a===void 0&&(a=i[Tc]=new Set);var l=n+"__bubble";a.has(l)||(lh(i,n,2,!1),a.add(l))}function vc(n,i,a){var l=0;i&&(l|=4),lh(a,n,l,i)}var mo="_reactListening"+Math.random().toString(36).slice(2);function _a(n){if(!n[mo]){n[mo]=!0,r.forEach(function(a){a!=="selectionchange"&&(j0.has(a)||vc(a,!1,n),vc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[mo]||(i[mo]=!0,vc("selectionchange",!1,i))}}function lh(n,i,a,l){switch(Pf(i)){case 1:var d=a0;break;case 4:d=o0;break;default:d=tc}a=d.bind(null,i,a,n),d=void 0,!lt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),l?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function _c(n,i,a,l,d){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var T=l.tag;if(T===3||T===4){var I=l.stateNode.containerInfo;if(I===d||I.nodeType===8&&I.parentNode===d)break;if(T===4)for(T=l.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===d||H.nodeType===8&&H.parentNode===d))return;T=T.return}for(;I!==null;){if(T=Or(I),T===null)return;if(H=T.tag,H===5||H===6){l=h=T;continue e}I=I.parentNode}}l=l.return}tt(function(){var ce=h,Se=fe(a),Ee=[];e:{var ye=rh.get(n);if(ye!==void 0){var He=rc,je=n;switch(n){case"keypress":if(lo(a)===0)break e;case"keydown":case"keyup":He=M0;break;case"focusin":je="focus",He=oc;break;case"focusout":je="blur",He=oc;break;case"beforeblur":case"afterblur":He=oc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=If;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=u0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=T0;break;case eh:case th:case nh:He=h0;break;case ih:He=b0;break;case"scroll":He=l0;break;case"wheel":He=C0;break;case"copy":case"cut":case"paste":He=m0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=Uf}var Ye=(i&4)!==0,sn=!Ye&&n==="scroll",ie=Ye?ye!==null?ye+"Capture":null:ye;Ye=[];for(var X=ce,oe;X!==null;){oe=X;var Ae=oe.stateNode;if(oe.tag===5&&Ae!==null&&(oe=Ae,ie!==null&&(Ae=ge(X,ie),Ae!=null&&Ye.push(ya(X,Ae,oe)))),sn)break;X=X.return}0<Ye.length&&(ye=new He(ye,je,null,a,Se),Ee.push({event:ye,listeners:Ye}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",ye&&a!==Ce&&(je=a.relatedTarget||a.fromElement)&&(Or(je)||je[ki]))break e;if((He||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,He?(je=a.relatedTarget||a.toElement,He=ce,je=je?Or(je):null,je!==null&&(sn=Ei(je),je!==sn||je.tag!==5&&je.tag!==6)&&(je=null)):(He=null,je=ce),He!==je)){if(Ye=If,Ae="onMouseLeave",ie="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(Ye=Uf,Ae="onPointerLeave",ie="onPointerEnter",X="pointer"),sn=He==null?ye:ms(He),oe=je==null?ye:ms(je),ye=new Ye(Ae,X+"leave",He,a,Se),ye.target=sn,ye.relatedTarget=oe,Ae=null,Or(Se)===ce&&(Ye=new Ye(ie,X+"enter",je,a,Se),Ye.target=oe,Ye.relatedTarget=sn,Ae=Ye),sn=Ae,He&&je)t:{for(Ye=He,ie=je,X=0,oe=Ye;oe;oe=hs(oe))X++;for(oe=0,Ae=ie;Ae;Ae=hs(Ae))oe++;for(;0<X-oe;)Ye=hs(Ye),X--;for(;0<oe-X;)ie=hs(ie),oe--;for(;X--;){if(Ye===ie||ie!==null&&Ye===ie.alternate)break t;Ye=hs(Ye),ie=hs(ie)}Ye=null}else Ye=null;He!==null&&ch(Ee,ye,He,Ye,!1),je!==null&&sn!==null&&ch(Ee,sn,je,Ye,!0)}}e:{if(ye=ce?ms(ce):window,He=ye.nodeName&&ye.nodeName.toLowerCase(),He==="select"||He==="input"&&ye.type==="file")var Ke=U0;else if(Gf(ye))if(Wf)Ke=z0;else{Ke=B0;var nt=O0}else(He=ye.nodeName)&&He.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Ke=k0);if(Ke&&(Ke=Ke(n,ce))){Vf(Ee,Ke,a,Se);break e}nt&&nt(n,ye,ce),n==="focusout"&&(nt=ye._wrapperState)&&nt.controlled&&ye.type==="number"&&kt(ye,"number",ye.value)}switch(nt=ce?ms(ce):window,n){case"focusin":(Gf(nt)||nt.contentEditable==="true")&&(ds=nt,hc=ce,xa=null);break;case"focusout":xa=hc=ds=null;break;case"mousedown":pc=!0;break;case"contextmenu":case"mouseup":case"dragend":pc=!1,Jf(Ee,a,Se);break;case"selectionchange":if(V0)break;case"keydown":case"keyup":Jf(Ee,a,Se)}var it;if(cc)e:{switch(n){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else us?zf(n,a)&&(st="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(Of&&a.locale!=="ko"&&(us||st!=="onCompositionStart"?st==="onCompositionEnd"&&us&&(it=Df()):(lr=Se,ic="value"in lr?lr.value:lr.textContent,us=!0)),nt=go(ce,st),0<nt.length&&(st=new Ff(st,n,null,a,Se),Ee.push({event:st,listeners:nt}),it?st.data=it:(it=Hf(a),it!==null&&(st.data=it)))),(it=P0?D0(n,a):L0(n,a))&&(ce=go(ce,"onBeforeInput"),0<ce.length&&(Se=new Ff("onBeforeInput","beforeinput",null,a,Se),Ee.push({event:Se,listeners:ce}),Se.data=it))}oh(Ee,i)})}function ya(n,i,a){return{instance:n,listener:i,currentTarget:a}}function go(n,i){for(var a=i+"Capture",l=[];n!==null;){var d=n,h=d.stateNode;d.tag===5&&h!==null&&(d=h,h=ge(n,a),h!=null&&l.unshift(ya(n,h,d)),h=ge(n,i),h!=null&&l.push(ya(n,h,d))),n=n.return}return l}function hs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function ch(n,i,a,l,d){for(var h=i._reactName,T=[];a!==null&&a!==l;){var I=a,H=I.alternate,ce=I.stateNode;if(H!==null&&H===l)break;I.tag===5&&ce!==null&&(I=ce,d?(H=ge(a,h),H!=null&&T.unshift(ya(a,H,I))):d||(H=ge(a,h),H!=null&&T.push(ya(a,H,I)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var q0=/\r\n?/g,Y0=/\u0000|\uFFFD/g;function uh(n){return(typeof n=="string"?n:""+n).replace(q0,`
`).replace(Y0,"")}function xo(n,i,a){if(i=uh(i),uh(n)!==i&&a)throw Error(t(425))}function vo(){}var yc=null,Sc=null;function Mc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Ec=typeof setTimeout=="function"?setTimeout:void 0,$0=typeof clearTimeout=="function"?clearTimeout:void 0,dh=typeof Promise=="function"?Promise:void 0,K0=typeof queueMicrotask=="function"?queueMicrotask:typeof dh<"u"?function(n){return dh.resolve(null).then(n).catch(Z0)}:Ec;function Z0(n){setTimeout(function(){throw n})}function wc(n,i){var a=i,l=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(l===0){n.removeChild(d),ua(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=d}while(a);ua(i)}function ur(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function fh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ps=Math.random().toString(36).slice(2),bi="__reactFiber$"+ps,Sa="__reactProps$"+ps,ki="__reactContainer$"+ps,Tc="__reactEvents$"+ps,J0="__reactListeners$"+ps,Q0="__reactHandles$"+ps;function Or(n){var i=n[bi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[ki]||a[bi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=fh(n);n!==null;){if(a=n[bi])return a;n=fh(n)}return i}n=a,a=n.parentNode}return null}function Ma(n){return n=n[bi]||n[ki],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ms(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function _o(n){return n[Sa]||null}var Ac=[],gs=-1;function dr(n){return{current:n}}function Xt(n){0>gs||(n.current=Ac[gs],Ac[gs]=null,gs--)}function Ht(n,i){gs++,Ac[gs]=n.current,n.current=i}var fr={},An=dr(fr),Bn=dr(!1),Br=fr;function xs(n,i){var a=n.type.contextTypes;if(!a)return fr;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var d={},h;for(h in a)d[h]=i[h];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function kn(n){return n=n.childContextTypes,n!=null}function yo(){Xt(Bn),Xt(An)}function hh(n,i,a){if(An.current!==fr)throw Error(t(168));Ht(An,i),Ht(Bn,a)}function ph(n,i,a){var l=n.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var d in l)if(!(d in i))throw Error(t(108,De(n)||"Unknown",d));return K({},a,l)}function So(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||fr,Br=An.current,Ht(An,n),Ht(Bn,Bn.current),!0}function mh(n,i,a){var l=n.stateNode;if(!l)throw Error(t(169));a?(n=ph(n,i,Br),l.__reactInternalMemoizedMergedChildContext=n,Xt(Bn),Xt(An),Ht(An,n)):Xt(Bn),Ht(Bn,a)}var zi=null,Mo=!1,bc=!1;function gh(n){zi===null?zi=[n]:zi.push(n)}function ex(n){Mo=!0,gh(n)}function hr(){if(!bc&&zi!==null){bc=!0;var n=0,i=$e;try{var a=zi;for($e=1;n<a.length;n++){var l=a[n];do l=l(!0);while(l!==null)}zi=null,Mo=!1}catch(d){throw zi!==null&&(zi=zi.slice(n+1)),ra(aa,hr),d}finally{$e=i,bc=!1}}return null}var vs=[],_s=0,Eo=null,wo=0,ei=[],ti=0,kr=null,Hi=1,Gi="";function zr(n,i){vs[_s++]=wo,vs[_s++]=Eo,Eo=n,wo=i}function xh(n,i,a){ei[ti++]=Hi,ei[ti++]=Gi,ei[ti++]=kr,kr=n;var l=Hi;n=Gi;var d=32-Q(l)-1;l&=~(1<<d),a+=1;var h=32-Q(i)+d;if(30<h){var T=d-d%5;h=(l&(1<<T)-1).toString(32),l>>=T,d-=T,Hi=1<<32-Q(i)+d|a<<d|l,Gi=h+n}else Hi=1<<h|a<<d|l,Gi=n}function Rc(n){n.return!==null&&(zr(n,1),xh(n,1,0))}function Cc(n){for(;n===Eo;)Eo=vs[--_s],vs[_s]=null,wo=vs[--_s],vs[_s]=null;for(;n===kr;)kr=ei[--ti],ei[ti]=null,Gi=ei[--ti],ei[ti]=null,Hi=ei[--ti],ei[ti]=null}var qn=null,Yn=null,Yt=!1,fi=null;function vh(n,i){var a=si(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function _h(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,qn=n,Yn=ur(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,qn=n,Yn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=kr!==null?{id:Hi,overflow:Gi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=si(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,qn=n,Yn=null,!0):!1;default:return!1}}function Nc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Pc(n){if(Yt){var i=Yn;if(i){var a=i;if(!_h(n,i)){if(Nc(n))throw Error(t(418));i=ur(a.nextSibling);var l=qn;i&&_h(n,i)?vh(l,a):(n.flags=n.flags&-4097|2,Yt=!1,qn=n)}}else{if(Nc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Yt=!1,qn=n}}}function yh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;qn=n}function To(n){if(n!==qn)return!1;if(!Yt)return yh(n),Yt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Mc(n.type,n.memoizedProps)),i&&(i=Yn)){if(Nc(n))throw Sh(),Error(t(418));for(;i;)vh(n,i),i=ur(i.nextSibling)}if(yh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Yn=ur(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Yn=null}}else Yn=qn?ur(n.stateNode.nextSibling):null;return!0}function Sh(){for(var n=Yn;n;)n=ur(n.nextSibling)}function ys(){Yn=qn=null,Yt=!1}function Dc(n){fi===null?fi=[n]:fi.push(n)}var tx=L.ReactCurrentBatchConfig;function Ea(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var l=a.stateNode}if(!l)throw Error(t(147,n));var d=l,h=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===h?i.ref:(i=function(T){var I=d.refs;T===null?delete I[h]:I[h]=T},i._stringRef=h,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Ao(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Mh(n){var i=n._init;return i(n._payload)}function Eh(n){function i(ie,X){if(n){var oe=ie.deletions;oe===null?(ie.deletions=[X],ie.flags|=16):oe.push(X)}}function a(ie,X){if(!n)return null;for(;X!==null;)i(ie,X),X=X.sibling;return null}function l(ie,X){for(ie=new Map;X!==null;)X.key!==null?ie.set(X.key,X):ie.set(X.index,X),X=X.sibling;return ie}function d(ie,X){return ie=Sr(ie,X),ie.index=0,ie.sibling=null,ie}function h(ie,X,oe){return ie.index=oe,n?(oe=ie.alternate,oe!==null?(oe=oe.index,oe<X?(ie.flags|=2,X):oe):(ie.flags|=2,X)):(ie.flags|=1048576,X)}function T(ie){return n&&ie.alternate===null&&(ie.flags|=2),ie}function I(ie,X,oe,Ae){return X===null||X.tag!==6?(X=Eu(oe,ie.mode,Ae),X.return=ie,X):(X=d(X,oe),X.return=ie,X)}function H(ie,X,oe,Ae){var Ke=oe.type;return Ke===x?Se(ie,X,oe.props.children,Ae,oe.key):X!==null&&(X.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===de&&Mh(Ke)===X.type)?(Ae=d(X,oe.props),Ae.ref=Ea(ie,X,oe),Ae.return=ie,Ae):(Ae=Ko(oe.type,oe.key,oe.props,null,ie.mode,Ae),Ae.ref=Ea(ie,X,oe),Ae.return=ie,Ae)}function ce(ie,X,oe,Ae){return X===null||X.tag!==4||X.stateNode.containerInfo!==oe.containerInfo||X.stateNode.implementation!==oe.implementation?(X=wu(oe,ie.mode,Ae),X.return=ie,X):(X=d(X,oe.children||[]),X.return=ie,X)}function Se(ie,X,oe,Ae,Ke){return X===null||X.tag!==7?(X=Yr(oe,ie.mode,Ae,Ke),X.return=ie,X):(X=d(X,oe),X.return=ie,X)}function Ee(ie,X,oe){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Eu(""+X,ie.mode,oe),X.return=ie,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case U:return oe=Ko(X.type,X.key,X.props,null,ie.mode,oe),oe.ref=Ea(ie,null,X),oe.return=ie,oe;case N:return X=wu(X,ie.mode,oe),X.return=ie,X;case de:var Ae=X._init;return Ee(ie,Ae(X._payload),oe)}if(_t(X)||q(X))return X=Yr(X,ie.mode,oe,null),X.return=ie,X;Ao(ie,X)}return null}function ye(ie,X,oe,Ae){var Ke=X!==null?X.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return Ke!==null?null:I(ie,X,""+oe,Ae);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case U:return oe.key===Ke?H(ie,X,oe,Ae):null;case N:return oe.key===Ke?ce(ie,X,oe,Ae):null;case de:return Ke=oe._init,ye(ie,X,Ke(oe._payload),Ae)}if(_t(oe)||q(oe))return Ke!==null?null:Se(ie,X,oe,Ae,null);Ao(ie,oe)}return null}function He(ie,X,oe,Ae,Ke){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return ie=ie.get(oe)||null,I(X,ie,""+Ae,Ke);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case U:return ie=ie.get(Ae.key===null?oe:Ae.key)||null,H(X,ie,Ae,Ke);case N:return ie=ie.get(Ae.key===null?oe:Ae.key)||null,ce(X,ie,Ae,Ke);case de:var nt=Ae._init;return He(ie,X,oe,nt(Ae._payload),Ke)}if(_t(Ae)||q(Ae))return ie=ie.get(oe)||null,Se(X,ie,Ae,Ke,null);Ao(X,Ae)}return null}function je(ie,X,oe,Ae){for(var Ke=null,nt=null,it=X,st=X=0,_n=null;it!==null&&st<oe.length;st++){it.index>st?(_n=it,it=null):_n=it.sibling;var Rt=ye(ie,it,oe[st],Ae);if(Rt===null){it===null&&(it=_n);break}n&&it&&Rt.alternate===null&&i(ie,it),X=h(Rt,X,st),nt===null?Ke=Rt:nt.sibling=Rt,nt=Rt,it=_n}if(st===oe.length)return a(ie,it),Yt&&zr(ie,st),Ke;if(it===null){for(;st<oe.length;st++)it=Ee(ie,oe[st],Ae),it!==null&&(X=h(it,X,st),nt===null?Ke=it:nt.sibling=it,nt=it);return Yt&&zr(ie,st),Ke}for(it=l(ie,it);st<oe.length;st++)_n=He(it,ie,st,oe[st],Ae),_n!==null&&(n&&_n.alternate!==null&&it.delete(_n.key===null?st:_n.key),X=h(_n,X,st),nt===null?Ke=_n:nt.sibling=_n,nt=_n);return n&&it.forEach(function(Mr){return i(ie,Mr)}),Yt&&zr(ie,st),Ke}function Ye(ie,X,oe,Ae){var Ke=q(oe);if(typeof Ke!="function")throw Error(t(150));if(oe=Ke.call(oe),oe==null)throw Error(t(151));for(var nt=Ke=null,it=X,st=X=0,_n=null,Rt=oe.next();it!==null&&!Rt.done;st++,Rt=oe.next()){it.index>st?(_n=it,it=null):_n=it.sibling;var Mr=ye(ie,it,Rt.value,Ae);if(Mr===null){it===null&&(it=_n);break}n&&it&&Mr.alternate===null&&i(ie,it),X=h(Mr,X,st),nt===null?Ke=Mr:nt.sibling=Mr,nt=Mr,it=_n}if(Rt.done)return a(ie,it),Yt&&zr(ie,st),Ke;if(it===null){for(;!Rt.done;st++,Rt=oe.next())Rt=Ee(ie,Rt.value,Ae),Rt!==null&&(X=h(Rt,X,st),nt===null?Ke=Rt:nt.sibling=Rt,nt=Rt);return Yt&&zr(ie,st),Ke}for(it=l(ie,it);!Rt.done;st++,Rt=oe.next())Rt=He(it,ie,st,Rt.value,Ae),Rt!==null&&(n&&Rt.alternate!==null&&it.delete(Rt.key===null?st:Rt.key),X=h(Rt,X,st),nt===null?Ke=Rt:nt.sibling=Rt,nt=Rt);return n&&it.forEach(function(Ix){return i(ie,Ix)}),Yt&&zr(ie,st),Ke}function sn(ie,X,oe,Ae){if(typeof oe=="object"&&oe!==null&&oe.type===x&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case U:e:{for(var Ke=oe.key,nt=X;nt!==null;){if(nt.key===Ke){if(Ke=oe.type,Ke===x){if(nt.tag===7){a(ie,nt.sibling),X=d(nt,oe.props.children),X.return=ie,ie=X;break e}}else if(nt.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===de&&Mh(Ke)===nt.type){a(ie,nt.sibling),X=d(nt,oe.props),X.ref=Ea(ie,nt,oe),X.return=ie,ie=X;break e}a(ie,nt);break}else i(ie,nt);nt=nt.sibling}oe.type===x?(X=Yr(oe.props.children,ie.mode,Ae,oe.key),X.return=ie,ie=X):(Ae=Ko(oe.type,oe.key,oe.props,null,ie.mode,Ae),Ae.ref=Ea(ie,X,oe),Ae.return=ie,ie=Ae)}return T(ie);case N:e:{for(nt=oe.key;X!==null;){if(X.key===nt)if(X.tag===4&&X.stateNode.containerInfo===oe.containerInfo&&X.stateNode.implementation===oe.implementation){a(ie,X.sibling),X=d(X,oe.children||[]),X.return=ie,ie=X;break e}else{a(ie,X);break}else i(ie,X);X=X.sibling}X=wu(oe,ie.mode,Ae),X.return=ie,ie=X}return T(ie);case de:return nt=oe._init,sn(ie,X,nt(oe._payload),Ae)}if(_t(oe))return je(ie,X,oe,Ae);if(q(oe))return Ye(ie,X,oe,Ae);Ao(ie,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,X!==null&&X.tag===6?(a(ie,X.sibling),X=d(X,oe),X.return=ie,ie=X):(a(ie,X),X=Eu(oe,ie.mode,Ae),X.return=ie,ie=X),T(ie)):a(ie,X)}return sn}var Ss=Eh(!0),wh=Eh(!1),bo=dr(null),Ro=null,Ms=null,Lc=null;function Ic(){Lc=Ms=Ro=null}function Fc(n){var i=bo.current;Xt(bo),n._currentValue=i}function Uc(n,i,a){for(;n!==null;){var l=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),n===a)break;n=n.return}}function Es(n,i){Ro=n,Lc=Ms=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function ni(n){var i=n._currentValue;if(Lc!==n)if(n={context:n,memoizedValue:i,next:null},Ms===null){if(Ro===null)throw Error(t(308));Ms=n,Ro.dependencies={lanes:0,firstContext:n}}else Ms=Ms.next=n;return i}var Hr=null;function Oc(n){Hr===null?Hr=[n]:Hr.push(n)}function Th(n,i,a,l){var d=i.interleaved;return d===null?(a.next=a,Oc(i)):(a.next=d.next,d.next=a),i.interleaved=a,Vi(n,l)}function Vi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var pr=!1;function Bc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ah(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function mr(n,i,a){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(At&2)!==0){var d=l.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),l.pending=i,Vi(n,a)}return d=l.interleaved,d===null?(i.next=i,Oc(l)):(i.next=d.next,d.next=i),l.interleaved=i,Vi(n,a)}function Co(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,cn(n,a)}}function bh(n,i){var a=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var d=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};h===null?d=h=T:h=h.next=T,a=a.next}while(a!==null);h===null?d=h=i:h=h.next=i}else d=h=i;a={baseState:l.baseState,firstBaseUpdate:d,lastBaseUpdate:h,shared:l.shared,effects:l.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function No(n,i,a,l){var d=n.updateQueue;pr=!1;var h=d.firstBaseUpdate,T=d.lastBaseUpdate,I=d.shared.pending;if(I!==null){d.shared.pending=null;var H=I,ce=H.next;H.next=null,T===null?h=ce:T.next=ce,T=H;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,I=Se.lastBaseUpdate,I!==T&&(I===null?Se.firstBaseUpdate=ce:I.next=ce,Se.lastBaseUpdate=H))}if(h!==null){var Ee=d.baseState;T=0,Se=ce=H=null,I=h;do{var ye=I.lane,He=I.eventTime;if((l&ye)===ye){Se!==null&&(Se=Se.next={eventTime:He,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var je=n,Ye=I;switch(ye=i,He=a,Ye.tag){case 1:if(je=Ye.payload,typeof je=="function"){Ee=je.call(He,Ee,ye);break e}Ee=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ye.payload,ye=typeof je=="function"?je.call(He,Ee,ye):je,ye==null)break e;Ee=K({},Ee,ye);break e;case 2:pr=!0}}I.callback!==null&&I.lane!==0&&(n.flags|=64,ye=d.effects,ye===null?d.effects=[I]:ye.push(I))}else He={eventTime:He,lane:ye,tag:I.tag,payload:I.payload,callback:I.callback,next:null},Se===null?(ce=Se=He,H=Ee):Se=Se.next=He,T|=ye;if(I=I.next,I===null){if(I=d.shared.pending,I===null)break;ye=I,I=ye.next,ye.next=null,d.lastBaseUpdate=ye,d.shared.pending=null}}while(!0);if(Se===null&&(H=Ee),d.baseState=H,d.firstBaseUpdate=ce,d.lastBaseUpdate=Se,i=d.shared.interleaved,i!==null){d=i;do T|=d.lane,d=d.next;while(d!==i)}else h===null&&(d.shared.lanes=0);Wr|=T,n.lanes=T,n.memoizedState=Ee}}function Rh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var l=n[i],d=l.callback;if(d!==null){if(l.callback=null,l=a,typeof d!="function")throw Error(t(191,d));d.call(l)}}}var wa={},Ri=dr(wa),Ta=dr(wa),Aa=dr(wa);function Gr(n){if(n===wa)throw Error(t(174));return n}function kc(n,i){switch(Ht(Aa,i),Ht(Ta,n),Ht(Ri,wa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ft(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ft(i,n)}Xt(Ri),Ht(Ri,i)}function ws(){Xt(Ri),Xt(Ta),Xt(Aa)}function Ch(n){Gr(Aa.current);var i=Gr(Ri.current),a=Ft(i,n.type);i!==a&&(Ht(Ta,n),Ht(Ri,a))}function zc(n){Ta.current===n&&(Xt(Ri),Xt(Ta))}var Zt=dr(0);function Po(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Hc=[];function Gc(){for(var n=0;n<Hc.length;n++)Hc[n]._workInProgressVersionPrimary=null;Hc.length=0}var Do=L.ReactCurrentDispatcher,Vc=L.ReactCurrentBatchConfig,Vr=0,Jt=null,fn=null,xn=null,Lo=!1,ba=!1,Ra=0,nx=0;function bn(){throw Error(t(321))}function Wc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!di(n[a],i[a]))return!1;return!0}function Xc(n,i,a,l,d,h){if(Vr=h,Jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Do.current=n===null||n.memoizedState===null?ax:ox,n=a(l,d),ba){h=0;do{if(ba=!1,Ra=0,25<=h)throw Error(t(301));h+=1,xn=fn=null,i.updateQueue=null,Do.current=lx,n=a(l,d)}while(ba)}if(Do.current=Uo,i=fn!==null&&fn.next!==null,Vr=0,xn=fn=Jt=null,Lo=!1,i)throw Error(t(300));return n}function jc(){var n=Ra!==0;return Ra=0,n}function Ci(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?Jt.memoizedState=xn=n:xn=xn.next=n,xn}function ii(){if(fn===null){var n=Jt.alternate;n=n!==null?n.memoizedState:null}else n=fn.next;var i=xn===null?Jt.memoizedState:xn.next;if(i!==null)xn=i,fn=n;else{if(n===null)throw Error(t(310));fn=n,n={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},xn===null?Jt.memoizedState=xn=n:xn=xn.next=n}return xn}function Ca(n,i){return typeof i=="function"?i(n):i}function qc(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=fn,d=l.baseQueue,h=a.pending;if(h!==null){if(d!==null){var T=d.next;d.next=h.next,h.next=T}l.baseQueue=d=h,a.pending=null}if(d!==null){h=d.next,l=l.baseState;var I=T=null,H=null,ce=h;do{var Se=ce.lane;if((Vr&Se)===Se)H!==null&&(H=H.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),l=ce.hasEagerState?ce.eagerState:n(l,ce.action);else{var Ee={lane:Se,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};H===null?(I=H=Ee,T=l):H=H.next=Ee,Jt.lanes|=Se,Wr|=Se}ce=ce.next}while(ce!==null&&ce!==h);H===null?T=l:H.next=I,di(l,i.memoizedState)||(zn=!0),i.memoizedState=l,i.baseState=T,i.baseQueue=H,a.lastRenderedState=l}if(n=a.interleaved,n!==null){d=n;do h=d.lane,Jt.lanes|=h,Wr|=h,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Yc(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=a.dispatch,d=a.pending,h=i.memoizedState;if(d!==null){a.pending=null;var T=d=d.next;do h=n(h,T.action),T=T.next;while(T!==d);di(h,i.memoizedState)||(zn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),a.lastRenderedState=h}return[h,l]}function Nh(){}function Ph(n,i){var a=Jt,l=ii(),d=i(),h=!di(l.memoizedState,d);if(h&&(l.memoizedState=d,zn=!0),l=l.queue,$c(Ih.bind(null,a,l,n),[n]),l.getSnapshot!==i||h||xn!==null&&xn.memoizedState.tag&1){if(a.flags|=2048,Na(9,Lh.bind(null,a,l,d,i),void 0,null),vn===null)throw Error(t(349));(Vr&30)!==0||Dh(a,i,d)}return d}function Dh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Lh(n,i,a,l){i.value=a,i.getSnapshot=l,Fh(i)&&Uh(n)}function Ih(n,i,a){return a(function(){Fh(i)&&Uh(n)})}function Fh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!di(n,a)}catch{return!0}}function Uh(n){var i=Vi(n,1);i!==null&&gi(i,n,1,-1)}function Oh(n){var i=Ci();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:n},i.queue=n,n=n.dispatch=sx.bind(null,Jt,n),[i.memoizedState,n]}function Na(n,i,a,l){return n={tag:n,create:i,destroy:a,deps:l,next:null},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(l=a.next,a.next=n,n.next=l,i.lastEffect=n)),n}function Bh(){return ii().memoizedState}function Io(n,i,a,l){var d=Ci();Jt.flags|=n,d.memoizedState=Na(1|i,a,void 0,l===void 0?null:l)}function Fo(n,i,a,l){var d=ii();l=l===void 0?null:l;var h=void 0;if(fn!==null){var T=fn.memoizedState;if(h=T.destroy,l!==null&&Wc(l,T.deps)){d.memoizedState=Na(i,a,h,l);return}}Jt.flags|=n,d.memoizedState=Na(1|i,a,h,l)}function kh(n,i){return Io(8390656,8,n,i)}function $c(n,i){return Fo(2048,8,n,i)}function zh(n,i){return Fo(4,2,n,i)}function Hh(n,i){return Fo(4,4,n,i)}function Gh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Vh(n,i,a){return a=a!=null?a.concat([n]):null,Fo(4,4,Gh.bind(null,i,n),a)}function Kc(){}function Wh(n,i){var a=ii();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&Wc(i,l[1])?l[0]:(a.memoizedState=[n,i],n)}function Xh(n,i){var a=ii();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&Wc(i,l[1])?l[0]:(n=n(),a.memoizedState=[n,i],n)}function jh(n,i,a){return(Vr&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=a):(di(a,i)||(a=Lt(),Jt.lanes|=a,Wr|=a,n.baseState=!0),i)}function ix(n,i){var a=$e;$e=a!==0&&4>a?a:4,n(!0);var l=Vc.transition;Vc.transition={};try{n(!1),i()}finally{$e=a,Vc.transition=l}}function qh(){return ii().memoizedState}function rx(n,i,a){var l=_r(n);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Yh(n))$h(i,a);else if(a=Th(n,i,a,l),a!==null){var d=Fn();gi(a,n,l,d),Kh(a,i,l)}}function sx(n,i,a){var l=_r(n),d={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Yh(n))$h(i,d);else{var h=n.alternate;if(n.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var T=i.lastRenderedState,I=h(T,a);if(d.hasEagerState=!0,d.eagerState=I,di(I,T)){var H=i.interleaved;H===null?(d.next=d,Oc(i)):(d.next=H.next,H.next=d),i.interleaved=d;return}}catch{}finally{}a=Th(n,i,d,l),a!==null&&(d=Fn(),gi(a,n,l,d),Kh(a,i,l))}}function Yh(n){var i=n.alternate;return n===Jt||i!==null&&i===Jt}function $h(n,i){ba=Lo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Kh(n,i,a){if((a&4194240)!==0){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,cn(n,a)}}var Uo={readContext:ni,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},ax={readContext:ni,useCallback:function(n,i){return Ci().memoizedState=[n,i===void 0?null:i],n},useContext:ni,useEffect:kh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Io(4194308,4,Gh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Io(4194308,4,n,i)},useInsertionEffect:function(n,i){return Io(4,2,n,i)},useMemo:function(n,i){var a=Ci();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var l=Ci();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},l.queue=n,n=n.dispatch=rx.bind(null,Jt,n),[l.memoizedState,n]},useRef:function(n){var i=Ci();return n={current:n},i.memoizedState=n},useState:Oh,useDebugValue:Kc,useDeferredValue:function(n){return Ci().memoizedState=n},useTransition:function(){var n=Oh(!1),i=n[0];return n=ix.bind(null,n[1]),Ci().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var l=Jt,d=Ci();if(Yt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),vn===null)throw Error(t(349));(Vr&30)!==0||Dh(l,i,a)}d.memoizedState=a;var h={value:a,getSnapshot:i};return d.queue=h,kh(Ih.bind(null,l,h,n),[n]),l.flags|=2048,Na(9,Lh.bind(null,l,h,a,i),void 0,null),a},useId:function(){var n=Ci(),i=vn.identifierPrefix;if(Yt){var a=Gi,l=Hi;a=(l&~(1<<32-Q(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ra++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=nx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},ox={readContext:ni,useCallback:Wh,useContext:ni,useEffect:$c,useImperativeHandle:Vh,useInsertionEffect:zh,useLayoutEffect:Hh,useMemo:Xh,useReducer:qc,useRef:Bh,useState:function(){return qc(Ca)},useDebugValue:Kc,useDeferredValue:function(n){var i=ii();return jh(i,fn.memoizedState,n)},useTransition:function(){var n=qc(Ca)[0],i=ii().memoizedState;return[n,i]},useMutableSource:Nh,useSyncExternalStore:Ph,useId:qh,unstable_isNewReconciler:!1},lx={readContext:ni,useCallback:Wh,useContext:ni,useEffect:$c,useImperativeHandle:Vh,useInsertionEffect:zh,useLayoutEffect:Hh,useMemo:Xh,useReducer:Yc,useRef:Bh,useState:function(){return Yc(Ca)},useDebugValue:Kc,useDeferredValue:function(n){var i=ii();return fn===null?i.memoizedState=n:jh(i,fn.memoizedState,n)},useTransition:function(){var n=Yc(Ca)[0],i=ii().memoizedState;return[n,i]},useMutableSource:Nh,useSyncExternalStore:Ph,useId:qh,unstable_isNewReconciler:!1};function hi(n,i){if(n&&n.defaultProps){i=K({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Zc(n,i,a,l){i=n.memoizedState,a=a(l,i),a=a==null?i:K({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Oo={isMounted:function(n){return(n=n._reactInternals)?Ei(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var l=Fn(),d=_r(n),h=Wi(l,d);h.payload=i,a!=null&&(h.callback=a),i=mr(n,h,d),i!==null&&(gi(i,n,d,l),Co(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var l=Fn(),d=_r(n),h=Wi(l,d);h.tag=1,h.payload=i,a!=null&&(h.callback=a),i=mr(n,h,d),i!==null&&(gi(i,n,d,l),Co(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Fn(),l=_r(n),d=Wi(a,l);d.tag=2,i!=null&&(d.callback=i),i=mr(n,d,l),i!==null&&(gi(i,n,l,a),Co(i,n,l))}};function Zh(n,i,a,l,d,h,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,h,T):i.prototype&&i.prototype.isPureReactComponent?!ga(a,l)||!ga(d,h):!0}function Jh(n,i,a){var l=!1,d=fr,h=i.contextType;return typeof h=="object"&&h!==null?h=ni(h):(d=kn(i)?Br:An.current,l=i.contextTypes,h=(l=l!=null)?xs(n,d):fr),i=new i(a,h),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Oo,n.stateNode=i,i._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=h),i}function Qh(n,i,a,l){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==n&&Oo.enqueueReplaceState(i,i.state,null)}function Jc(n,i,a,l){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},Bc(n);var h=i.contextType;typeof h=="object"&&h!==null?d.context=ni(h):(h=kn(i)?Br:An.current,d.context=xs(n,h)),d.state=n.memoizedState,h=i.getDerivedStateFromProps,typeof h=="function"&&(Zc(n,i,h,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Oo.enqueueReplaceState(d,d.state,null),No(n,a,d,l),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Ts(n,i){try{var a="",l=i;do a+=me(l),l=l.return;while(l);var d=a}catch(h){d=`
Error generating stack: `+h.message+`
`+h.stack}return{value:n,source:i,stack:d,digest:null}}function Qc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function eu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var cx=typeof WeakMap=="function"?WeakMap:Map;function ep(n,i,a){a=Wi(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){Wo||(Wo=!0,mu=l),eu(n,i)},a}function tp(n,i,a){a=Wi(-1,a),a.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var d=i.value;a.payload=function(){return l(d)},a.callback=function(){eu(n,i)}}var h=n.stateNode;return h!==null&&typeof h.componentDidCatch=="function"&&(a.callback=function(){eu(n,i),typeof l!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function np(n,i,a){var l=n.pingCache;if(l===null){l=n.pingCache=new cx;var d=new Set;l.set(i,d)}else d=l.get(i),d===void 0&&(d=new Set,l.set(i,d));d.has(a)||(d.add(a),n=Ex.bind(null,n,i,a),i.then(n,n))}function ip(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function rp(n,i,a,l,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Wi(-1,1),i.tag=2,mr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var ux=L.ReactCurrentOwner,zn=!1;function In(n,i,a,l){i.child=n===null?wh(i,null,a,l):Ss(i,n.child,a,l)}function sp(n,i,a,l,d){a=a.render;var h=i.ref;return Es(i,d),l=Xc(n,i,a,l,h,d),a=jc(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(Yt&&a&&Rc(i),i.flags|=1,In(n,i,l,d),i.child)}function ap(n,i,a,l,d){if(n===null){var h=a.type;return typeof h=="function"&&!Mu(h)&&h.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=h,op(n,i,h,l,d)):(n=Ko(a.type,null,l,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(h=n.child,(n.lanes&d)===0){var T=h.memoizedProps;if(a=a.compare,a=a!==null?a:ga,a(T,l)&&n.ref===i.ref)return Xi(n,i,d)}return i.flags|=1,n=Sr(h,l),n.ref=i.ref,n.return=i,i.child=n}function op(n,i,a,l,d){if(n!==null){var h=n.memoizedProps;if(ga(h,l)&&n.ref===i.ref)if(zn=!1,i.pendingProps=l=h,(n.lanes&d)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,Xi(n,i,d)}return tu(n,i,a,l,d)}function lp(n,i,a){var l=i.pendingProps,d=l.children,h=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(bs,$n),$n|=a;else{if((a&1073741824)===0)return n=h!==null?h.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ht(bs,$n),$n|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=h!==null?h.baseLanes:a,Ht(bs,$n),$n|=l}else h!==null?(l=h.baseLanes|a,i.memoizedState=null):l=a,Ht(bs,$n),$n|=l;return In(n,i,d,a),i.child}function cp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function tu(n,i,a,l,d){var h=kn(a)?Br:An.current;return h=xs(i,h),Es(i,d),a=Xc(n,i,a,l,h,d),l=jc(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(Yt&&l&&Rc(i),i.flags|=1,In(n,i,a,d),i.child)}function up(n,i,a,l,d){if(kn(a)){var h=!0;So(i)}else h=!1;if(Es(i,d),i.stateNode===null)ko(n,i),Jh(i,a,l),Jc(i,a,l,d),l=!0;else if(n===null){var T=i.stateNode,I=i.memoizedProps;T.props=I;var H=T.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=ni(ce):(ce=kn(a)?Br:An.current,ce=xs(i,ce));var Se=a.getDerivedStateFromProps,Ee=typeof Se=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==l||H!==ce)&&Qh(i,T,l,ce),pr=!1;var ye=i.memoizedState;T.state=ye,No(i,l,T,d),H=i.memoizedState,I!==l||ye!==H||Bn.current||pr?(typeof Se=="function"&&(Zc(i,a,Se,l),H=i.memoizedState),(I=pr||Zh(i,a,I,l,ye,H,ce))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=H),T.props=l,T.state=H,T.context=ce,l=I):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{T=i.stateNode,Ah(n,i),I=i.memoizedProps,ce=i.type===i.elementType?I:hi(i.type,I),T.props=ce,Ee=i.pendingProps,ye=T.context,H=a.contextType,typeof H=="object"&&H!==null?H=ni(H):(H=kn(a)?Br:An.current,H=xs(i,H));var He=a.getDerivedStateFromProps;(Se=typeof He=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==Ee||ye!==H)&&Qh(i,T,l,H),pr=!1,ye=i.memoizedState,T.state=ye,No(i,l,T,d);var je=i.memoizedState;I!==Ee||ye!==je||Bn.current||pr?(typeof He=="function"&&(Zc(i,a,He,l),je=i.memoizedState),(ce=pr||Zh(i,a,ce,l,ye,je,H)||!1)?(Se||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(l,je,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(l,je,H)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||I===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=je),T.props=l,T.state=je,T.context=H,l=ce):(typeof T.componentDidUpdate!="function"||I===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),l=!1)}return nu(n,i,a,l,h,d)}function nu(n,i,a,l,d,h){cp(n,i);var T=(i.flags&128)!==0;if(!l&&!T)return d&&mh(i,a,!1),Xi(n,i,h);l=i.stateNode,ux.current=i;var I=T&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,n!==null&&T?(i.child=Ss(i,n.child,null,h),i.child=Ss(i,null,I,h)):In(n,i,I,h),i.memoizedState=l.state,d&&mh(i,a,!0),i.child}function dp(n){var i=n.stateNode;i.pendingContext?hh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&hh(n,i.context,!1),kc(n,i.containerInfo)}function fp(n,i,a,l,d){return ys(),Dc(d),i.flags|=256,In(n,i,a,l),i.child}var iu={dehydrated:null,treeContext:null,retryLane:0};function ru(n){return{baseLanes:n,cachePool:null,transitions:null}}function hp(n,i,a){var l=i.pendingProps,d=Zt.current,h=!1,T=(i.flags&128)!==0,I;if((I=T)||(I=n!==null&&n.memoizedState===null?!1:(d&2)!==0),I?(h=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ht(Zt,d&1),n===null)return Pc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=l.children,n=l.fallback,h?(l=i.mode,h=i.child,T={mode:"hidden",children:T},(l&1)===0&&h!==null?(h.childLanes=0,h.pendingProps=T):h=Zo(T,l,0,null),n=Yr(n,l,a,null),h.return=i,n.return=i,h.sibling=n,i.child=h,i.child.memoizedState=ru(a),i.memoizedState=iu,n):su(i,T));if(d=n.memoizedState,d!==null&&(I=d.dehydrated,I!==null))return dx(n,i,T,l,I,d,a);if(h){h=l.fallback,T=i.mode,d=n.child,I=d.sibling;var H={mode:"hidden",children:l.children};return(T&1)===0&&i.child!==d?(l=i.child,l.childLanes=0,l.pendingProps=H,i.deletions=null):(l=Sr(d,H),l.subtreeFlags=d.subtreeFlags&14680064),I!==null?h=Sr(I,h):(h=Yr(h,T,a,null),h.flags|=2),h.return=i,l.return=i,l.sibling=h,i.child=l,l=h,h=i.child,T=n.child.memoizedState,T=T===null?ru(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},h.memoizedState=T,h.childLanes=n.childLanes&~a,i.memoizedState=iu,l}return h=n.child,n=h.sibling,l=Sr(h,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=l,i.memoizedState=null,l}function su(n,i){return i=Zo({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Bo(n,i,a,l){return l!==null&&Dc(l),Ss(i,n.child,null,a),n=su(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function dx(n,i,a,l,d,h,T){if(a)return i.flags&256?(i.flags&=-257,l=Qc(Error(t(422))),Bo(n,i,T,l)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(h=l.fallback,d=i.mode,l=Zo({mode:"visible",children:l.children},d,0,null),h=Yr(h,d,T,null),h.flags|=2,l.return=i,h.return=i,l.sibling=h,i.child=l,(i.mode&1)!==0&&Ss(i,n.child,null,T),i.child.memoizedState=ru(T),i.memoizedState=iu,h);if((i.mode&1)===0)return Bo(n,i,T,null);if(d.data==="$!"){if(l=d.nextSibling&&d.nextSibling.dataset,l)var I=l.dgst;return l=I,h=Error(t(419)),l=Qc(h,l,void 0),Bo(n,i,T,l)}if(I=(T&n.childLanes)!==0,zn||I){if(l=vn,l!==null){switch(T&-T){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(l.suspendedLanes|T))!==0?0:d,d!==0&&d!==h.retryLane&&(h.retryLane=d,Vi(n,d),gi(l,n,d,-1))}return Su(),l=Qc(Error(t(421))),Bo(n,i,T,l)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=wx.bind(null,n),d._reactRetry=i,null):(n=h.treeContext,Yn=ur(d.nextSibling),qn=i,Yt=!0,fi=null,n!==null&&(ei[ti++]=Hi,ei[ti++]=Gi,ei[ti++]=kr,Hi=n.id,Gi=n.overflow,kr=i),i=su(i,l.children),i.flags|=4096,i)}function pp(n,i,a){n.lanes|=i;var l=n.alternate;l!==null&&(l.lanes|=i),Uc(n.return,i,a)}function au(n,i,a,l,d){var h=n.memoizedState;h===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:d}:(h.isBackwards=i,h.rendering=null,h.renderingStartTime=0,h.last=l,h.tail=a,h.tailMode=d)}function mp(n,i,a){var l=i.pendingProps,d=l.revealOrder,h=l.tail;if(In(n,i,l.children,a),l=Zt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&pp(n,a,i);else if(n.tag===19)pp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(Ht(Zt,l),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Po(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),au(i,!1,d,a,h);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Po(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}au(i,!0,a,null,h);break;case"together":au(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ko(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Wr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Sr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Sr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function fx(n,i,a){switch(i.tag){case 3:dp(i),ys();break;case 5:Ch(i);break;case 1:kn(i.type)&&So(i);break;case 4:kc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,d=i.memoizedProps.value;Ht(bo,l._currentValue),l._currentValue=d;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Ht(Zt,Zt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?hp(n,i,a):(Ht(Zt,Zt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);Ht(Zt,Zt.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(n.flags&128)!==0){if(l)return mp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ht(Zt,Zt.current),l)break;return null;case 22:case 23:return i.lanes=0,lp(n,i,a)}return Xi(n,i,a)}var gp,ou,xp,vp;gp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ou=function(){},xp=function(n,i,a,l){var d=n.memoizedProps;if(d!==l){n=i.stateNode,Gr(Ri.current);var h=null;switch(a){case"input":d=ut(n,d),l=ut(n,l),h=[];break;case"select":d=K({},d,{value:void 0}),l=K({},l,{value:void 0}),h=[];break;case"textarea":d=ln(n,d),l=ln(n,l),h=[];break;default:typeof d.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=vo)}pe(a,l);var T;a=null;for(ce in d)if(!l.hasOwnProperty(ce)&&d.hasOwnProperty(ce)&&d[ce]!=null)if(ce==="style"){var I=d[ce];for(T in I)I.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?h||(h=[]):(h=h||[]).push(ce,null));for(ce in l){var H=l[ce];if(I=d!=null?d[ce]:void 0,l.hasOwnProperty(ce)&&H!==I&&(H!=null||I!=null))if(ce==="style")if(I){for(T in I)!I.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in H)H.hasOwnProperty(T)&&I[T]!==H[T]&&(a||(a={}),a[T]=H[T])}else a||(h||(h=[]),h.push(ce,a)),a=H;else ce==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,I=I?I.__html:void 0,H!=null&&I!==H&&(h=h||[]).push(ce,H)):ce==="children"?typeof H!="string"&&typeof H!="number"||(h=h||[]).push(ce,""+H):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(H!=null&&ce==="onScroll"&&Wt("scroll",n),h||I===H||(h=[])):(h=h||[]).push(ce,H))}a&&(h=h||[]).push("style",a);var ce=h;(i.updateQueue=ce)&&(i.flags|=4)}},vp=function(n,i,a,l){a!==l&&(i.flags|=4)};function Pa(n,i){if(!Yt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function Rn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,l=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,l|=d.subtreeFlags&14680064,l|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,l|=d.subtreeFlags,l|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=l,n.childLanes=a,i}function hx(n,i,a){var l=i.pendingProps;switch(Cc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(i),null;case 1:return kn(i.type)&&yo(),Rn(i),null;case 3:return l=i.stateNode,ws(),Xt(Bn),Xt(An),Gc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(To(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,fi!==null&&(vu(fi),fi=null))),ou(n,i),Rn(i),null;case 5:zc(i);var d=Gr(Aa.current);if(a=i.type,n!==null&&i.stateNode!=null)xp(n,i,a,l,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(t(166));return Rn(i),null}if(n=Gr(Ri.current),To(i)){l=i.stateNode,a=i.type;var h=i.memoizedProps;switch(l[bi]=i,l[Sa]=h,n=(i.mode&1)!==0,a){case"dialog":Wt("cancel",l),Wt("close",l);break;case"iframe":case"object":case"embed":Wt("load",l);break;case"video":case"audio":for(d=0;d<va.length;d++)Wt(va[d],l);break;case"source":Wt("error",l);break;case"img":case"image":case"link":Wt("error",l),Wt("load",l);break;case"details":Wt("toggle",l);break;case"input":mt(l,h),Wt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!h.multiple},Wt("invalid",l);break;case"textarea":Dn(l,h),Wt("invalid",l)}pe(a,h),d=null;for(var T in h)if(h.hasOwnProperty(T)){var I=h[T];T==="children"?typeof I=="string"?l.textContent!==I&&(h.suppressHydrationWarning!==!0&&xo(l.textContent,I,n),d=["children",I]):typeof I=="number"&&l.textContent!==""+I&&(h.suppressHydrationWarning!==!0&&xo(l.textContent,I,n),d=["children",""+I]):o.hasOwnProperty(T)&&I!=null&&T==="onScroll"&&Wt("scroll",l)}switch(a){case"input":Je(l),Nt(l,h,!0);break;case"textarea":Je(l),Ln(l);break;case"select":case"option":break;default:typeof h.onClick=="function"&&(l.onclick=vo)}l=d,i.updateQueue=l,l!==null&&(i.flags|=4)}else{T=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ot(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=T.createElement(a,{is:l.is}):(n=T.createElement(a),a==="select"&&(T=n,l.multiple?T.multiple=!0:l.size&&(T.size=l.size))):n=T.createElementNS(n,a),n[bi]=i,n[Sa]=l,gp(n,i,!1,!1),i.stateNode=n;e:{switch(T=be(a,l),a){case"dialog":Wt("cancel",n),Wt("close",n),d=l;break;case"iframe":case"object":case"embed":Wt("load",n),d=l;break;case"video":case"audio":for(d=0;d<va.length;d++)Wt(va[d],n);d=l;break;case"source":Wt("error",n),d=l;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),d=l;break;case"details":Wt("toggle",n),d=l;break;case"input":mt(n,l),d=ut(n,l),Wt("invalid",n);break;case"option":d=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},d=K({},l,{value:void 0}),Wt("invalid",n);break;case"textarea":Dn(n,l),d=ln(n,l),Wt("invalid",n);break;default:d=l}pe(a,d),I=d;for(h in I)if(I.hasOwnProperty(h)){var H=I[h];h==="style"?ee(n,H):h==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Qt(n,H)):h==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&Qe(n,H):typeof H=="number"&&Qe(n,""+H):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(o.hasOwnProperty(h)?H!=null&&h==="onScroll"&&Wt("scroll",n):H!=null&&O(n,h,H,T))}switch(a){case"input":Je(n),Nt(n,l,!1);break;case"textarea":Je(n),Ln(n);break;case"option":l.value!=null&&n.setAttribute("value",""+xe(l.value));break;case"select":n.multiple=!!l.multiple,h=l.value,h!=null?Kt(n,!!l.multiple,h,!1):l.defaultValue!=null&&Kt(n,!!l.multiple,l.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=vo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Rn(i),null;case 6:if(n&&i.stateNode!=null)vp(n,i,n.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(t(166));if(a=Gr(Aa.current),Gr(Ri.current),To(i)){if(l=i.stateNode,a=i.memoizedProps,l[bi]=i,(h=l.nodeValue!==a)&&(n=qn,n!==null))switch(n.tag){case 3:xo(l.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&xo(l.nodeValue,a,(n.mode&1)!==0)}h&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[bi]=i,i.stateNode=l}return Rn(i),null;case 13:if(Xt(Zt),l=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&Yn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Sh(),ys(),i.flags|=98560,h=!1;else if(h=To(i),l!==null&&l.dehydrated!==null){if(n===null){if(!h)throw Error(t(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(t(317));h[bi]=i}else ys(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Rn(i),h=!1}else fi!==null&&(vu(fi),fi=null),h=!0;if(!h)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Zt.current&1)!==0?hn===0&&(hn=3):Su())),i.updateQueue!==null&&(i.flags|=4),Rn(i),null);case 4:return ws(),ou(n,i),n===null&&_a(i.stateNode.containerInfo),Rn(i),null;case 10:return Fc(i.type._context),Rn(i),null;case 17:return kn(i.type)&&yo(),Rn(i),null;case 19:if(Xt(Zt),h=i.memoizedState,h===null)return Rn(i),null;if(l=(i.flags&128)!==0,T=h.rendering,T===null)if(l)Pa(h,!1);else{if(hn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Po(n),T!==null){for(i.flags|=128,Pa(h,!1),l=T.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)h=a,n=l,h.flags&=14680066,T=h.alternate,T===null?(h.childLanes=0,h.lanes=n,h.child=null,h.subtreeFlags=0,h.memoizedProps=null,h.memoizedState=null,h.updateQueue=null,h.dependencies=null,h.stateNode=null):(h.childLanes=T.childLanes,h.lanes=T.lanes,h.child=T.child,h.subtreeFlags=0,h.deletions=null,h.memoizedProps=T.memoizedProps,h.memoizedState=T.memoizedState,h.updateQueue=T.updateQueue,h.type=T.type,n=T.dependencies,h.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ht(Zt,Zt.current&1|2),i.child}n=n.sibling}h.tail!==null&&qt()>Rs&&(i.flags|=128,l=!0,Pa(h,!1),i.lanes=4194304)}else{if(!l)if(n=Po(T),n!==null){if(i.flags|=128,l=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Pa(h,!0),h.tail===null&&h.tailMode==="hidden"&&!T.alternate&&!Yt)return Rn(i),null}else 2*qt()-h.renderingStartTime>Rs&&a!==1073741824&&(i.flags|=128,l=!0,Pa(h,!1),i.lanes=4194304);h.isBackwards?(T.sibling=i.child,i.child=T):(a=h.last,a!==null?a.sibling=T:i.child=T,h.last=T)}return h.tail!==null?(i=h.tail,h.rendering=i,h.tail=i.sibling,h.renderingStartTime=qt(),i.sibling=null,a=Zt.current,Ht(Zt,l?a&1|2:a&1),i):(Rn(i),null);case 22:case 23:return yu(),l=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?($n&1073741824)!==0&&(Rn(i),i.subtreeFlags&6&&(i.flags|=8192)):Rn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function px(n,i){switch(Cc(i),i.tag){case 1:return kn(i.type)&&yo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ws(),Xt(Bn),Xt(An),Gc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return zc(i),null;case 13:if(Xt(Zt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ys()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Xt(Zt),null;case 4:return ws(),null;case 10:return Fc(i.type._context),null;case 22:case 23:return yu(),null;case 24:return null;default:return null}}var zo=!1,Cn=!1,mx=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function As(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){nn(n,i,l)}else a.current=null}function lu(n,i,a){try{a()}catch(l){nn(n,i,l)}}var _p=!1;function gx(n,i){if(yc=so,n=Zf(),fc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var d=l.anchorOffset,h=l.focusNode;l=l.focusOffset;try{a.nodeType,h.nodeType}catch{a=null;break e}var T=0,I=-1,H=-1,ce=0,Se=0,Ee=n,ye=null;t:for(;;){for(var He;Ee!==a||d!==0&&Ee.nodeType!==3||(I=T+d),Ee!==h||l!==0&&Ee.nodeType!==3||(H=T+l),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(He=Ee.firstChild)!==null;)ye=Ee,Ee=He;for(;;){if(Ee===n)break t;if(ye===a&&++ce===d&&(I=T),ye===h&&++Se===l&&(H=T),(He=Ee.nextSibling)!==null)break;Ee=ye,ye=Ee.parentNode}Ee=He}a=I===-1||H===-1?null:{start:I,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Sc={focusedElem:n,selectionRange:a},so=!1,Ge=i;Ge!==null;)if(i=Ge,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ge=n;else for(;Ge!==null;){i=Ge;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ye=je.memoizedProps,sn=je.memoizedState,ie=i.stateNode,X=ie.getSnapshotBeforeUpdate(i.elementType===i.type?Ye:hi(i.type,Ye),sn);ie.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){nn(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ge=n;break}Ge=i.return}return je=_p,_p=!1,je}function Da(n,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var d=l=l.next;do{if((d.tag&n)===n){var h=d.destroy;d.destroy=void 0,h!==void 0&&lu(i,a,h)}d=d.next}while(d!==l)}}function Ho(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function cu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function yp(n){var i=n.alternate;i!==null&&(n.alternate=null,yp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[bi],delete i[Sa],delete i[Tc],delete i[J0],delete i[Q0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Sp(n){return n.tag===5||n.tag===3||n.tag===4}function Mp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Sp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function uu(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=vo));else if(l!==4&&(n=n.child,n!==null))for(uu(n,i,a),n=n.sibling;n!==null;)uu(n,i,a),n=n.sibling}function du(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(du(n,i,a),n=n.sibling;n!==null;)du(n,i,a),n=n.sibling}var Sn=null,pi=!1;function gr(n,i,a){for(a=a.child;a!==null;)Ep(n,i,a),a=a.sibling}function Ep(n,i,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(z,a)}catch{}switch(a.tag){case 5:Cn||As(a,i);case 6:var l=Sn,d=pi;Sn=null,gr(n,i,a),Sn=l,pi=d,Sn!==null&&(pi?(n=Sn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Sn.removeChild(a.stateNode));break;case 18:Sn!==null&&(pi?(n=Sn,a=a.stateNode,n.nodeType===8?wc(n.parentNode,a):n.nodeType===1&&wc(n,a),ua(n)):wc(Sn,a.stateNode));break;case 4:l=Sn,d=pi,Sn=a.stateNode.containerInfo,pi=!0,gr(n,i,a),Sn=l,pi=d;break;case 0:case 11:case 14:case 15:if(!Cn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){d=l=l.next;do{var h=d,T=h.destroy;h=h.tag,T!==void 0&&((h&2)!==0||(h&4)!==0)&&lu(a,i,T),d=d.next}while(d!==l)}gr(n,i,a);break;case 1:if(!Cn&&(As(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(I){nn(a,i,I)}gr(n,i,a);break;case 21:gr(n,i,a);break;case 22:a.mode&1?(Cn=(l=Cn)||a.memoizedState!==null,gr(n,i,a),Cn=l):gr(n,i,a);break;default:gr(n,i,a)}}function wp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new mx),i.forEach(function(l){var d=Tx.bind(null,n,l);a.has(l)||(a.add(l),l.then(d,d))})}}function mi(n,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var d=a[l];try{var h=n,T=i,I=T;e:for(;I!==null;){switch(I.tag){case 5:Sn=I.stateNode,pi=!1;break e;case 3:Sn=I.stateNode.containerInfo,pi=!0;break e;case 4:Sn=I.stateNode.containerInfo,pi=!0;break e}I=I.return}if(Sn===null)throw Error(t(160));Ep(h,T,d),Sn=null,pi=!1;var H=d.alternate;H!==null&&(H.return=null),d.return=null}catch(ce){nn(d,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Tp(i,n),i=i.sibling}function Tp(n,i){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(mi(i,n),Ni(n),l&4){try{Da(3,n,n.return),Ho(3,n)}catch(Ye){nn(n,n.return,Ye)}try{Da(5,n,n.return)}catch(Ye){nn(n,n.return,Ye)}}break;case 1:mi(i,n),Ni(n),l&512&&a!==null&&As(a,a.return);break;case 5:if(mi(i,n),Ni(n),l&512&&a!==null&&As(a,a.return),n.flags&32){var d=n.stateNode;try{Qe(d,"")}catch(Ye){nn(n,n.return,Ye)}}if(l&4&&(d=n.stateNode,d!=null)){var h=n.memoizedProps,T=a!==null?a.memoizedProps:h,I=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{I==="input"&&h.type==="radio"&&h.name!=null&&dt(d,h),be(I,T);var ce=be(I,h);for(T=0;T<H.length;T+=2){var Se=H[T],Ee=H[T+1];Se==="style"?ee(d,Ee):Se==="dangerouslySetInnerHTML"?Qt(d,Ee):Se==="children"?Qe(d,Ee):O(d,Se,Ee,ce)}switch(I){case"input":Bt(d,h);break;case"textarea":W(d,h);break;case"select":var ye=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!h.multiple;var He=h.value;He!=null?Kt(d,!!h.multiple,He,!1):ye!==!!h.multiple&&(h.defaultValue!=null?Kt(d,!!h.multiple,h.defaultValue,!0):Kt(d,!!h.multiple,h.multiple?[]:"",!1))}d[Sa]=h}catch(Ye){nn(n,n.return,Ye)}}break;case 6:if(mi(i,n),Ni(n),l&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,h=n.memoizedProps;try{d.nodeValue=h}catch(Ye){nn(n,n.return,Ye)}}break;case 3:if(mi(i,n),Ni(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{ua(i.containerInfo)}catch(Ye){nn(n,n.return,Ye)}break;case 4:mi(i,n),Ni(n);break;case 13:mi(i,n),Ni(n),d=n.child,d.flags&8192&&(h=d.memoizedState!==null,d.stateNode.isHidden=h,!h||d.alternate!==null&&d.alternate.memoizedState!==null||(pu=qt())),l&4&&wp(n);break;case 22:if(Se=a!==null&&a.memoizedState!==null,n.mode&1?(Cn=(ce=Cn)||Se,mi(i,n),Cn=ce):mi(i,n),Ni(n),l&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!Se&&(n.mode&1)!==0)for(Ge=n,Se=n.child;Se!==null;){for(Ee=Ge=Se;Ge!==null;){switch(ye=Ge,He=ye.child,ye.tag){case 0:case 11:case 14:case 15:Da(4,ye,ye.return);break;case 1:As(ye,ye.return);var je=ye.stateNode;if(typeof je.componentWillUnmount=="function"){l=ye,a=ye.return;try{i=l,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(Ye){nn(l,a,Ye)}}break;case 5:As(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Rp(Ee);continue}}He!==null?(He.return=ye,Ge=He):Rp(Ee)}Se=Se.sibling}e:for(Se=null,Ee=n;;){if(Ee.tag===5){if(Se===null){Se=Ee;try{d=Ee.stateNode,ce?(h=d.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none"):(I=Ee.stateNode,H=Ee.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,I.style.display=A("display",T))}catch(Ye){nn(n,n.return,Ye)}}}else if(Ee.tag===6){if(Se===null)try{Ee.stateNode.nodeValue=ce?"":Ee.memoizedProps}catch(Ye){nn(n,n.return,Ye)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;Se===Ee&&(Se=null),Ee=Ee.return}Se===Ee&&(Se=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:mi(i,n),Ni(n),l&4&&wp(n);break;case 21:break;default:mi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Sp(a)){var l=a;break e}a=a.return}throw Error(t(160))}switch(l.tag){case 5:var d=l.stateNode;l.flags&32&&(Qe(d,""),l.flags&=-33);var h=Mp(n);du(n,h,d);break;case 3:case 4:var T=l.stateNode.containerInfo,I=Mp(n);uu(n,I,T);break;default:throw Error(t(161))}}catch(H){nn(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function xx(n,i,a){Ge=n,Ap(n)}function Ap(n,i,a){for(var l=(n.mode&1)!==0;Ge!==null;){var d=Ge,h=d.child;if(d.tag===22&&l){var T=d.memoizedState!==null||zo;if(!T){var I=d.alternate,H=I!==null&&I.memoizedState!==null||Cn;I=zo;var ce=Cn;if(zo=T,(Cn=H)&&!ce)for(Ge=d;Ge!==null;)T=Ge,H=T.child,T.tag===22&&T.memoizedState!==null?Cp(d):H!==null?(H.return=T,Ge=H):Cp(d);for(;h!==null;)Ge=h,Ap(h),h=h.sibling;Ge=d,zo=I,Cn=ce}bp(n)}else(d.subtreeFlags&8772)!==0&&h!==null?(h.return=d,Ge=h):bp(n)}}function bp(n){for(;Ge!==null;){var i=Ge;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Cn||Ho(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!Cn)if(a===null)l.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:hi(i.type,a.memoizedProps);l.componentDidUpdate(d,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var h=i.updateQueue;h!==null&&Rh(i,h,l);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Rh(i,T,a)}break;case 5:var I=i.stateNode;if(a===null&&i.flags&4){a=I;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var Se=ce.memoizedState;if(Se!==null){var Ee=Se.dehydrated;Ee!==null&&ua(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Cn||i.flags&512&&cu(i)}catch(ye){nn(i,i.return,ye)}}if(i===n){Ge=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Rp(n){for(;Ge!==null;){var i=Ge;if(i===n){Ge=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Cp(n){for(;Ge!==null;){var i=Ge;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Ho(4,i)}catch(H){nn(i,a,H)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var d=i.return;try{l.componentDidMount()}catch(H){nn(i,d,H)}}var h=i.return;try{cu(i)}catch(H){nn(i,h,H)}break;case 5:var T=i.return;try{cu(i)}catch(H){nn(i,T,H)}}}catch(H){nn(i,i.return,H)}if(i===n){Ge=null;break}var I=i.sibling;if(I!==null){I.return=i.return,Ge=I;break}Ge=i.return}}var vx=Math.ceil,Go=L.ReactCurrentDispatcher,fu=L.ReactCurrentOwner,ri=L.ReactCurrentBatchConfig,At=0,vn=null,an=null,Mn=0,$n=0,bs=dr(0),hn=0,La=null,Wr=0,Vo=0,hu=0,Ia=null,Hn=null,pu=0,Rs=1/0,ji=null,Wo=!1,mu=null,xr=null,Xo=!1,vr=null,jo=0,Fa=0,gu=null,qo=-1,Yo=0;function Fn(){return(At&6)!==0?qt():qo!==-1?qo:qo=qt()}function _r(n){return(n.mode&1)===0?1:(At&2)!==0&&Mn!==0?Mn&-Mn:tx.transition!==null?(Yo===0&&(Yo=Lt()),Yo):(n=$e,n!==0||(n=window.event,n=n===void 0?16:Pf(n.type)),n)}function gi(n,i,a,l){if(50<Fa)throw Fa=0,gu=null,Error(t(185));en(n,a,l),((At&2)===0||n!==vn)&&(n===vn&&((At&2)===0&&(Vo|=a),hn===4&&yr(n,Mn)),Gn(n,l),a===1&&At===0&&(i.mode&1)===0&&(Rs=qt()+500,Mo&&hr()))}function Gn(n,i){var a=n.callbackNode;ht(n,i);var l=ft(n,n===vn?Mn:0);if(l===0)a!==null&&sa(a),n.callbackNode=null,n.callbackPriority=0;else if(i=l&-l,n.callbackPriority!==i){if(a!=null&&sa(a),i===1)n.tag===0?ex(Pp.bind(null,n)):gh(Pp.bind(null,n)),K0(function(){(At&6)===0&&hr()}),a=null;else{switch(Ti(l)){case 1:a=aa;break;case 4:a=no;break;case 16:a=os;break;case 536870912:a=b;break;default:a=os}a=kp(a,Np.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Np(n,i){if(qo=-1,Yo=0,(At&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Cs()&&n.callbackNode!==a)return null;var l=ft(n,n===vn?Mn:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||i)i=$o(n,l);else{i=l;var d=At;At|=2;var h=Lp();(vn!==n||Mn!==i)&&(ji=null,Rs=qt()+500,jr(n,i));do try{Sx();break}catch(I){Dp(n,I)}while(!0);Ic(),Go.current=h,At=d,an!==null?i=0:(vn=null,Mn=0,i=hn)}if(i!==0){if(i===2&&(d=zt(n),d!==0&&(l=d,i=xu(n,d))),i===1)throw a=La,jr(n,0),yr(n,l),Gn(n,qt()),a;if(i===6)yr(n,l);else{if(d=n.current.alternate,(l&30)===0&&!_x(d)&&(i=$o(n,l),i===2&&(h=zt(n),h!==0&&(l=h,i=xu(n,h))),i===1))throw a=La,jr(n,0),yr(n,l),Gn(n,qt()),a;switch(n.finishedWork=d,n.finishedLanes=l,i){case 0:case 1:throw Error(t(345));case 2:qr(n,Hn,ji);break;case 3:if(yr(n,l),(l&130023424)===l&&(i=pu+500-qt(),10<i)){if(ft(n,0)!==0)break;if(d=n.suspendedLanes,(d&l)!==l){Fn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Ec(qr.bind(null,n,Hn,ji),i);break}qr(n,Hn,ji);break;case 4:if(yr(n,l),(l&4194240)===l)break;for(i=n.eventTimes,d=-1;0<l;){var T=31-Q(l);h=1<<T,T=i[T],T>d&&(d=T),l&=~h}if(l=d,l=qt()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*vx(l/1960))-l,10<l){n.timeoutHandle=Ec(qr.bind(null,n,Hn,ji),l);break}qr(n,Hn,ji);break;case 5:qr(n,Hn,ji);break;default:throw Error(t(329))}}}return Gn(n,qt()),n.callbackNode===a?Np.bind(null,n):null}function xu(n,i){var a=Ia;return n.current.memoizedState.isDehydrated&&(jr(n,i).flags|=256),n=$o(n,i),n!==2&&(i=Hn,Hn=a,i!==null&&vu(i)),n}function vu(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function _x(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var d=a[l],h=d.getSnapshot;d=d.value;try{if(!di(h(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function yr(n,i){for(i&=~hu,i&=~Vo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Q(i),l=1<<a;n[a]=-1,i&=~l}}function Pp(n){if((At&6)!==0)throw Error(t(327));Cs();var i=ft(n,0);if((i&1)===0)return Gn(n,qt()),null;var a=$o(n,i);if(n.tag!==0&&a===2){var l=zt(n);l!==0&&(i=l,a=xu(n,l))}if(a===1)throw a=La,jr(n,0),yr(n,i),Gn(n,qt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,qr(n,Hn,ji),Gn(n,qt()),null}function _u(n,i){var a=At;At|=1;try{return n(i)}finally{At=a,At===0&&(Rs=qt()+500,Mo&&hr())}}function Xr(n){vr!==null&&vr.tag===0&&(At&6)===0&&Cs();var i=At;At|=1;var a=ri.transition,l=$e;try{if(ri.transition=null,$e=1,n)return n()}finally{$e=l,ri.transition=a,At=i,(At&6)===0&&hr()}}function yu(){$n=bs.current,Xt(bs)}function jr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,$0(a)),an!==null)for(a=an.return;a!==null;){var l=a;switch(Cc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&yo();break;case 3:ws(),Xt(Bn),Xt(An),Gc();break;case 5:zc(l);break;case 4:ws();break;case 13:Xt(Zt);break;case 19:Xt(Zt);break;case 10:Fc(l.type._context);break;case 22:case 23:yu()}a=a.return}if(vn=n,an=n=Sr(n.current,null),Mn=$n=i,hn=0,La=null,hu=Vo=Wr=0,Hn=Ia=null,Hr!==null){for(i=0;i<Hr.length;i++)if(a=Hr[i],l=a.interleaved,l!==null){a.interleaved=null;var d=l.next,h=a.pending;if(h!==null){var T=h.next;h.next=d,l.next=T}a.pending=l}Hr=null}return n}function Dp(n,i){do{var a=an;try{if(Ic(),Do.current=Uo,Lo){for(var l=Jt.memoizedState;l!==null;){var d=l.queue;d!==null&&(d.pending=null),l=l.next}Lo=!1}if(Vr=0,xn=fn=Jt=null,ba=!1,Ra=0,fu.current=null,a===null||a.return===null){hn=1,La=i,an=null;break}e:{var h=n,T=a.return,I=a,H=i;if(i=Mn,I.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ce=H,Se=I,Ee=Se.tag;if((Se.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var He=ip(T);if(He!==null){He.flags&=-257,rp(He,T,I,h,i),He.mode&1&&np(h,ce,i),i=He,H=ce;var je=i.updateQueue;if(je===null){var Ye=new Set;Ye.add(H),i.updateQueue=Ye}else je.add(H);break e}else{if((i&1)===0){np(h,ce,i),Su();break e}H=Error(t(426))}}else if(Yt&&I.mode&1){var sn=ip(T);if(sn!==null){(sn.flags&65536)===0&&(sn.flags|=256),rp(sn,T,I,h,i),Dc(Ts(H,I));break e}}h=H=Ts(H,I),hn!==4&&(hn=2),Ia===null?Ia=[h]:Ia.push(h),h=T;do{switch(h.tag){case 3:h.flags|=65536,i&=-i,h.lanes|=i;var ie=ep(h,H,i);bh(h,ie);break e;case 1:I=H;var X=h.type,oe=h.stateNode;if((h.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(xr===null||!xr.has(oe)))){h.flags|=65536,i&=-i,h.lanes|=i;var Ae=tp(h,I,i);bh(h,Ae);break e}}h=h.return}while(h!==null)}Fp(a)}catch(Ke){i=Ke,an===a&&a!==null&&(an=a=a.return);continue}break}while(!0)}function Lp(){var n=Go.current;return Go.current=Uo,n===null?Uo:n}function Su(){(hn===0||hn===3||hn===2)&&(hn=4),vn===null||(Wr&268435455)===0&&(Vo&268435455)===0||yr(vn,Mn)}function $o(n,i){var a=At;At|=2;var l=Lp();(vn!==n||Mn!==i)&&(ji=null,jr(n,i));do try{yx();break}catch(d){Dp(n,d)}while(!0);if(Ic(),At=a,Go.current=l,an!==null)throw Error(t(261));return vn=null,Mn=0,hn}function yx(){for(;an!==null;)Ip(an)}function Sx(){for(;an!==null&&!Ur();)Ip(an)}function Ip(n){var i=Bp(n.alternate,n,$n);n.memoizedProps=n.pendingProps,i===null?Fp(n):an=i,fu.current=null}function Fp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=hx(a,i,$n),a!==null){an=a;return}}else{if(a=px(a,i),a!==null){a.flags&=32767,an=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{hn=6,an=null;return}}if(i=i.sibling,i!==null){an=i;return}an=i=n}while(i!==null);hn===0&&(hn=5)}function qr(n,i,a){var l=$e,d=ri.transition;try{ri.transition=null,$e=1,Mx(n,i,a,l)}finally{ri.transition=d,$e=l}return null}function Mx(n,i,a,l){do Cs();while(vr!==null);if((At&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var h=a.lanes|a.childLanes;if(Xe(n,h),n===vn&&(an=vn=null,Mn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Xo||(Xo=!0,kp(os,function(){return Cs(),null})),h=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||h){h=ri.transition,ri.transition=null;var T=$e;$e=1;var I=At;At|=4,fu.current=null,gx(n,a),Tp(a,n),G0(Sc),so=!!yc,Sc=yc=null,n.current=a,xx(a),ec(),At=I,$e=T,ri.transition=h}else n.current=a;if(Xo&&(Xo=!1,vr=n,jo=d),h=n.pendingLanes,h===0&&(xr=null),te(a.stateNode),Gn(n,qt()),i!==null)for(l=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],l(d.value,{componentStack:d.stack,digest:d.digest});if(Wo)throw Wo=!1,n=mu,mu=null,n;return(jo&1)!==0&&n.tag!==0&&Cs(),h=n.pendingLanes,(h&1)!==0?n===gu?Fa++:(Fa=0,gu=n):Fa=0,hr(),null}function Cs(){if(vr!==null){var n=Ti(jo),i=ri.transition,a=$e;try{if(ri.transition=null,$e=16>n?16:n,vr===null)var l=!1;else{if(n=vr,vr=null,jo=0,(At&6)!==0)throw Error(t(331));var d=At;for(At|=4,Ge=n.current;Ge!==null;){var h=Ge,T=h.child;if((Ge.flags&16)!==0){var I=h.deletions;if(I!==null){for(var H=0;H<I.length;H++){var ce=I[H];for(Ge=ce;Ge!==null;){var Se=Ge;switch(Se.tag){case 0:case 11:case 15:Da(8,Se,h)}var Ee=Se.child;if(Ee!==null)Ee.return=Se,Ge=Ee;else for(;Ge!==null;){Se=Ge;var ye=Se.sibling,He=Se.return;if(yp(Se),Se===ce){Ge=null;break}if(ye!==null){ye.return=He,Ge=ye;break}Ge=He}}}var je=h.alternate;if(je!==null){var Ye=je.child;if(Ye!==null){je.child=null;do{var sn=Ye.sibling;Ye.sibling=null,Ye=sn}while(Ye!==null)}}Ge=h}}if((h.subtreeFlags&2064)!==0&&T!==null)T.return=h,Ge=T;else e:for(;Ge!==null;){if(h=Ge,(h.flags&2048)!==0)switch(h.tag){case 0:case 11:case 15:Da(9,h,h.return)}var ie=h.sibling;if(ie!==null){ie.return=h.return,Ge=ie;break e}Ge=h.return}}var X=n.current;for(Ge=X;Ge!==null;){T=Ge;var oe=T.child;if((T.subtreeFlags&2064)!==0&&oe!==null)oe.return=T,Ge=oe;else e:for(T=X;Ge!==null;){if(I=Ge,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:Ho(9,I)}}catch(Ke){nn(I,I.return,Ke)}if(I===T){Ge=null;break e}var Ae=I.sibling;if(Ae!==null){Ae.return=I.return,Ge=Ae;break e}Ge=I.return}}if(At=d,hr(),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(z,n)}catch{}l=!0}return l}finally{$e=a,ri.transition=i}}return!1}function Up(n,i,a){i=Ts(a,i),i=ep(n,i,1),n=mr(n,i,1),i=Fn(),n!==null&&(en(n,1,i),Gn(n,i))}function nn(n,i,a){if(n.tag===3)Up(n,n,a);else for(;i!==null;){if(i.tag===3){Up(i,n,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(xr===null||!xr.has(l))){n=Ts(a,n),n=tp(i,n,1),i=mr(i,n,1),n=Fn(),i!==null&&(en(i,1,n),Gn(i,n));break}}i=i.return}}function Ex(n,i,a){var l=n.pingCache;l!==null&&l.delete(i),i=Fn(),n.pingedLanes|=n.suspendedLanes&a,vn===n&&(Mn&a)===a&&(hn===4||hn===3&&(Mn&130023424)===Mn&&500>qt()-pu?jr(n,0):hu|=a),Gn(n,i)}function Op(n,i){i===0&&((n.mode&1)===0?i=1:(i=Ze,Ze<<=1,(Ze&130023424)===0&&(Ze=4194304)));var a=Fn();n=Vi(n,i),n!==null&&(en(n,i,a),Gn(n,a))}function wx(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Op(n,a)}function Tx(n,i){var a=0;switch(n.tag){case 13:var l=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(t(314))}l!==null&&l.delete(i),Op(n,a)}var Bp;Bp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Bn.current)zn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return zn=!1,fx(n,i,a);zn=(n.flags&131072)!==0}else zn=!1,Yt&&(i.flags&1048576)!==0&&xh(i,wo,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;ko(n,i),n=i.pendingProps;var d=xs(i,An.current);Es(i,a),d=Xc(null,i,l,n,d,a);var h=jc();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,kn(l)?(h=!0,So(i)):h=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Bc(i),d.updater=Oo,i.stateNode=d,d._reactInternals=i,Jc(i,l,n,a),i=nu(null,i,l,!0,h,a)):(i.tag=0,Yt&&h&&Rc(i),In(null,i,d,a),i=i.child),i;case 16:l=i.elementType;e:{switch(ko(n,i),n=i.pendingProps,d=l._init,l=d(l._payload),i.type=l,d=i.tag=bx(l),n=hi(l,n),d){case 0:i=tu(null,i,l,n,a);break e;case 1:i=up(null,i,l,n,a);break e;case 11:i=sp(null,i,l,n,a);break e;case 14:i=ap(null,i,l,hi(l.type,n),a);break e}throw Error(t(306,l,""))}return i;case 0:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:hi(l,d),tu(n,i,l,d,a);case 1:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:hi(l,d),up(n,i,l,d,a);case 3:e:{if(dp(i),n===null)throw Error(t(387));l=i.pendingProps,h=i.memoizedState,d=h.element,Ah(n,i),No(i,l,null,a);var T=i.memoizedState;if(l=T.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){d=Ts(Error(t(423)),i),i=fp(n,i,l,a,d);break e}else if(l!==d){d=Ts(Error(t(424)),i),i=fp(n,i,l,a,d);break e}else for(Yn=ur(i.stateNode.containerInfo.firstChild),qn=i,Yt=!0,fi=null,a=wh(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ys(),l===d){i=Xi(n,i,a);break e}In(n,i,l,a)}i=i.child}return i;case 5:return Ch(i),n===null&&Pc(i),l=i.type,d=i.pendingProps,h=n!==null?n.memoizedProps:null,T=d.children,Mc(l,d)?T=null:h!==null&&Mc(l,h)&&(i.flags|=32),cp(n,i),In(n,i,T,a),i.child;case 6:return n===null&&Pc(i),null;case 13:return hp(n,i,a);case 4:return kc(i,i.stateNode.containerInfo),l=i.pendingProps,n===null?i.child=Ss(i,null,l,a):In(n,i,l,a),i.child;case 11:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:hi(l,d),sp(n,i,l,d,a);case 7:return In(n,i,i.pendingProps,a),i.child;case 8:return In(n,i,i.pendingProps.children,a),i.child;case 12:return In(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,d=i.pendingProps,h=i.memoizedProps,T=d.value,Ht(bo,l._currentValue),l._currentValue=T,h!==null)if(di(h.value,T)){if(h.children===d.children&&!Bn.current){i=Xi(n,i,a);break e}}else for(h=i.child,h!==null&&(h.return=i);h!==null;){var I=h.dependencies;if(I!==null){T=h.child;for(var H=I.firstContext;H!==null;){if(H.context===l){if(h.tag===1){H=Wi(-1,a&-a),H.tag=2;var ce=h.updateQueue;if(ce!==null){ce=ce.shared;var Se=ce.pending;Se===null?H.next=H:(H.next=Se.next,Se.next=H),ce.pending=H}}h.lanes|=a,H=h.alternate,H!==null&&(H.lanes|=a),Uc(h.return,a,i),I.lanes|=a;break}H=H.next}}else if(h.tag===10)T=h.type===i.type?null:h.child;else if(h.tag===18){if(T=h.return,T===null)throw Error(t(341));T.lanes|=a,I=T.alternate,I!==null&&(I.lanes|=a),Uc(T,a,i),T=h.sibling}else T=h.child;if(T!==null)T.return=h;else for(T=h;T!==null;){if(T===i){T=null;break}if(h=T.sibling,h!==null){h.return=T.return,T=h;break}T=T.return}h=T}In(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,l=i.pendingProps.children,Es(i,a),d=ni(d),l=l(d),i.flags|=1,In(n,i,l,a),i.child;case 14:return l=i.type,d=hi(l,i.pendingProps),d=hi(l.type,d),ap(n,i,l,d,a);case 15:return op(n,i,i.type,i.pendingProps,a);case 17:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:hi(l,d),ko(n,i),i.tag=1,kn(l)?(n=!0,So(i)):n=!1,Es(i,a),Jh(i,l,d),Jc(i,l,d,a),nu(null,i,l,!0,n,a);case 19:return mp(n,i,a);case 22:return lp(n,i,a)}throw Error(t(156,i.tag))};function kp(n,i){return ra(n,i)}function Ax(n,i,a,l){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,i,a,l){return new Ax(n,i,a,l)}function Mu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function bx(n){if(typeof n=="function")return Mu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===se)return 14}return 2}function Sr(n,i){var a=n.alternate;return a===null?(a=si(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Ko(n,i,a,l,d,h){var T=2;if(l=n,typeof n=="function")Mu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case x:return Yr(a.children,d,h,i);case R:T=8,d|=8;break;case V:return n=si(12,a,i,d|2),n.elementType=V,n.lanes=h,n;case G:return n=si(13,a,i,d),n.elementType=G,n.lanes=h,n;case re:return n=si(19,a,i,d),n.elementType=re,n.lanes=h,n;case $:return Zo(a,d,h,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case k:T=10;break e;case Y:T=9;break e;case Z:T=11;break e;case se:T=14;break e;case de:T=16,l=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=si(T,a,i,d),i.elementType=n,i.type=l,i.lanes=h,i}function Yr(n,i,a,l){return n=si(7,n,l,i),n.lanes=a,n}function Zo(n,i,a,l){return n=si(22,n,l,i),n.elementType=$,n.lanes=a,n.stateNode={isHidden:!1},n}function Eu(n,i,a){return n=si(6,n,null,i),n.lanes=a,n}function wu(n,i,a){return i=si(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Rx(n,i,a,l,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Pt(0),this.expirationTimes=Pt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pt(0),this.identifierPrefix=l,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Tu(n,i,a,l,d,h,T,I,H){return n=new Rx(n,i,a,I,H),i===1?(i=1,h===!0&&(i|=8)):i=0,h=si(3,null,null,i),n.current=h,h.stateNode=n,h.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Bc(h),n}function Cx(n,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:l==null?null:""+l,children:n,containerInfo:i,implementation:a}}function zp(n){if(!n)return fr;n=n._reactInternals;e:{if(Ei(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(kn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(kn(a))return ph(n,a,i)}return i}function Hp(n,i,a,l,d,h,T,I,H){return n=Tu(a,l,!0,n,d,h,T,I,H),n.context=zp(null),a=n.current,l=Fn(),d=_r(a),h=Wi(l,d),h.callback=i??null,mr(a,h,d),n.current.lanes=d,en(n,d,l),Gn(n,l),n}function Jo(n,i,a,l){var d=i.current,h=Fn(),T=_r(d);return a=zp(a),i.context===null?i.context=a:i.pendingContext=a,i=Wi(h,T),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=mr(d,i,T),n!==null&&(gi(n,d,T,h),Co(n,d,T)),T}function Qo(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Gp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Au(n,i){Gp(n,i),(n=n.alternate)&&Gp(n,i)}function Nx(){return null}var Vp=typeof reportError=="function"?reportError:function(n){console.error(n)};function bu(n){this._internalRoot=n}el.prototype.render=bu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Jo(n,i,null,null)},el.prototype.unmount=bu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Xr(function(){Jo(null,n,null,null)}),i[ki]=null}};function el(n){this._internalRoot=n}el.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ai();n={blockedOn:null,target:n,priority:i};for(var a=0;a<or.length&&i!==0&&i<or[a].priority;a++);or.splice(a,0,n),a===0&&Cf(n)}};function Ru(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function tl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Wp(){}function Px(n,i,a,l,d){if(d){if(typeof l=="function"){var h=l;l=function(){var ce=Qo(T);h.call(ce)}}var T=Hp(i,l,n,0,null,!1,!1,"",Wp);return n._reactRootContainer=T,n[ki]=T.current,_a(n.nodeType===8?n.parentNode:n),Xr(),T}for(;d=n.lastChild;)n.removeChild(d);if(typeof l=="function"){var I=l;l=function(){var ce=Qo(H);I.call(ce)}}var H=Tu(n,0,!1,null,null,!1,!1,"",Wp);return n._reactRootContainer=H,n[ki]=H.current,_a(n.nodeType===8?n.parentNode:n),Xr(function(){Jo(i,H,a,l)}),H}function nl(n,i,a,l,d){var h=a._reactRootContainer;if(h){var T=h;if(typeof d=="function"){var I=d;d=function(){var H=Qo(T);I.call(H)}}Jo(i,T,n,d)}else T=Px(a,i,n,d,l);return Qo(T)}un=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=et(i.pendingLanes);a!==0&&(cn(i,a|1),Gn(i,qt()),(At&6)===0&&(Rs=qt()+500,hr()))}break;case 13:Xr(function(){var l=Vi(n,1);if(l!==null){var d=Fn();gi(l,n,1,d)}}),Au(n,1)}},sr=function(n){if(n.tag===13){var i=Vi(n,134217728);if(i!==null){var a=Fn();gi(i,n,134217728,a)}Au(n,134217728)}},ui=function(n){if(n.tag===13){var i=_r(n),a=Vi(n,i);if(a!==null){var l=Fn();gi(a,n,i,l)}Au(n,i)}},Ai=function(){return $e},yt=function(n,i){var a=$e;try{return $e=n,i()}finally{$e=a}},he=function(n,i,a){switch(i){case"input":if(Bt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==n&&l.form===n.form){var d=_o(l);if(!d)throw Error(t(90));wt(l),Bt(l,d)}}}break;case"textarea":W(n,a);break;case"select":i=a.value,i!=null&&Kt(n,!!a.multiple,i,!1)}},we=_u,Le=Xr;var Dx={usingClientEntryPoint:!1,Events:[Ma,ms,_o,ue,ve,_u]},Ua={findFiberByHostInstance:Or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Lx={bundleType:Ua.bundleType,version:Ua.version,rendererPackageName:Ua.rendererPackageName,rendererConfig:Ua.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ia(n),n===null?null:n.stateNode},findFiberByHostInstance:Ua.findFiberByHostInstance||Nx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!il.isDisabled&&il.supportsFiber)try{z=il.inject(Lx),ae=il}catch{}}return Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dx,Vn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ru(i))throw Error(t(200));return Cx(n,i,null,a)},Vn.createRoot=function(n,i){if(!Ru(n))throw Error(t(299));var a=!1,l="",d=Vp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Tu(n,1,!1,null,null,a,!1,l,d),n[ki]=i.current,_a(n.nodeType===8?n.parentNode:n),new bu(i)},Vn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ia(i),n=n===null?null:n.stateNode,n},Vn.flushSync=function(n){return Xr(n)},Vn.hydrate=function(n,i,a){if(!tl(i))throw Error(t(200));return nl(null,n,i,!0,a)},Vn.hydrateRoot=function(n,i,a){if(!Ru(n))throw Error(t(405));var l=a!=null&&a.hydratedSources||null,d=!1,h="",T=Vp;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(h=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Hp(i,null,n,1,a??null,d,!1,h,T),n[ki]=i.current,_a(n),l)for(n=0;n<l.length;n++)a=l[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new el(i)},Vn.render=function(n,i,a){if(!tl(i))throw Error(t(200));return nl(null,n,i,!1,a)},Vn.unmountComponentAtNode=function(n){if(!tl(n))throw Error(t(40));return n._reactRootContainer?(Xr(function(){nl(null,null,n,!1,function(){n._reactRootContainer=null,n[ki]=null})}),!0):!1},Vn.unstable_batchedUpdates=_u,Vn.unstable_renderSubtreeIntoContainer=function(n,i,a,l){if(!tl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return nl(n,i,a,!1,l)},Vn.version="18.3.1-next-f1338f8080-20240426",Vn}var Jp;function Hx(){if(Jp)return Pu.exports;Jp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Pu.exports=zx(),Pu.exports}var Qp;function Gx(){if(Qp)return rl;Qp=1;var s=Hx();return rl.createRoot=s.createRoot,rl.hydrateRoot=s.hydrateRoot,rl}var Vx=Gx();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),sg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=Ct.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:u,...f},p)=>Ct.createElement("svg",{ref:p,...Xx,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:sg("lucide",o),...f},[...u.map(([m,g])=>Ct.createElement(m,g)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=(s,e)=>{const t=Ct.forwardRef(({className:r,...o},c)=>Ct.createElement(jx,{ref:c,iconNode:e,className:sg(`lucide-${Wx(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=gn("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=gn("Cake",[["path",{d:"M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8",key:"1w3rig"}],["path",{d:"M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1",key:"n2jgmb"}],["path",{d:"M2 21h20",key:"1nyx9w"}],["path",{d:"M7 8v3",key:"1qtyvj"}],["path",{d:"M12 8v3",key:"hwp4zt"}],["path",{d:"M17 8v3",key:"1i6e5u"}],["path",{d:"M7 4h.01",key:"1bh4kh"}],["path",{d:"M12 4h.01",key:"1ujb9j"}],["path",{d:"M17 4h.01",key:"1upcoc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=gn("CalendarCheck",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=gn("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=gn("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=gn("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=gn("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=gn("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=gn("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pd=gn("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=gn("Navigation",[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=gn("PartyPopper",[["path",{d:"M5.8 11.3 2 22l10.7-3.79",key:"gwxi1d"}],["path",{d:"M4 3h.01",key:"1vcuye"}],["path",{d:"M22 8h.01",key:"1mrtc2"}],["path",{d:"M15 2h.01",key:"1cjtqr"}],["path",{d:"M22 20h.01",key:"1mrys2"}],["path",{d:"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10",key:"hbicv8"}],["path",{d:"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17",key:"1i94pl"}],["path",{d:"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7",key:"1cofks"}],["path",{d:"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z",key:"4kbmks"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=gn("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=gn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=gn("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=gn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=gn("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=gn("UtensilsCrossed",[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=gn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Fu=[{id:"home",label:{en:"Home",he:"בית"}},{id:"bowling",label:{en:"Bowling",he:"באולינג"}},{id:"vr-arena",label:{en:"VR Arena",he:"זירת VR"}},{id:"laser-tag",label:{en:"Laser Tag",he:"לייזר טאג"}},{id:"parties",label:{en:"Parties",he:"ימי הולדת ואירועים"}},{id:"groups-events",label:{en:"Groups & Events",he:"קבוצות ואירועים"}},{id:"food-bar",label:{en:"Food & Bar",he:"אוכל ובר"}},{id:"prices-hours",label:{en:"Prices & Hours",he:"מחירים ושעות"}},{id:"contact",label:{en:"Contact",he:"צור קשר"}}],tm=[{id:"about",label:{en:"About Us",he:"אודות"}},{id:"soldiers",label:{en:"Soldiers & IDF",he:"חיילים וצה״ל"}},{id:"camps",label:{en:"Camps",he:"קייטנות"}},{id:"accessibility",label:{en:"Accessibility",he:"נגישות"}}],Gt={tagline:{en:"Where Golanis Get Together",he:"איפה הגולנים נפגשים"},openingBanner:{targetDateISO:"2028-07-01T10:00:00+03:00",headline:{en:"Opening Summer, 2028.",he:"פותחים בקיץ 2028."},subtext:{en:"Join our list for opening news and offers.",he:"הצטרפו לרשימה שלנו לחדשות פתיחה והטבות."}},contact:{address:{en:"GO.Land, Delek Mall, Katzrin",he:"GO.Land, קניון דלק, קצרין"},phoneDisplay:"+972-58-497-6543",phoneHref:"tel:+972584976543",whatsappHref:"https://wa.me/972584976543?text=Hi%20GO.Land%2C%20I%27d%20love%20to%20ask%20about%20booking!",email:"alan@go-land.co.il",wazeUrl:"https://waze.com/ul?q=Delek%20Mall%20Katzrin%20Israel",googleMapsUrl:"https://www.google.com/maps/search/?api=1&query=Delek+Mall+Katzrin+Israel"},placeholders:{accessibilityCoordinator:"[ACCESSIBILITY COORDINATOR CONTACT]"}};function Uu({compact:s=!1,light:e=!1}){return _.jsxs("span",{className:"inline-flex items-center gap-2.5 select-none",dir:"ltr",children:[_.jsxs("svg",{width:s?34:40,height:s?34:40,viewBox:"0 0 48 48",fill:"none","aria-hidden":"true",className:"shrink-0",children:[_.jsx("circle",{cx:"24",cy:"24",r:"22",fill:"#2E4D36",stroke:"#D9A441",strokeWidth:"2.5"}),_.jsx("path",{d:"M6 31C12 24 18 22 25 26C31 29.5 36 25 42 23V34C42 39 34 44 24 44C14 44 6 39 6 34V31Z",fill:"#1F1B17",opacity:"0.72"}),_.jsx("circle",{cx:"31",cy:"16",r:"5",fill:"#D9A441"}),_.jsx("path",{d:"M19 15C19 13.3 20.1 12 21.5 12C22.9 12 24 13.3 24 15C24 16.4 23.2 17.5 23.2 18.8C23.2 20.6 25.4 22.8 25.4 26.8C25.4 29.8 23.8 32 21.5 32C19.2 32 17.6 29.8 17.6 26.8C17.6 22.8 19.8 20.6 19.8 18.8C19.8 17.5 19 16.4 19 15Z",fill:"#F7F1E5"}),_.jsx("rect",{x:"19.8",y:"17.8",width:"3.4",height:"1.4",rx:"0.7",fill:"#C86D2D"})]}),_.jsxs("span",{className:`brand-lock leading-none ${s?"text-xl":"text-2xl"} ${e?"text-[#F7F1E5]":"text-[#1F1B17]"}`,children:["GO",_.jsx("span",{className:"text-[#C86D2D]",children:"."}),"Land"]})]})}function nm(){const s=new Date(Gt.openingBanner.targetDateISO).getTime(),e=Math.max(0,s-Date.now()),t=Math.floor(e/(1e3*60*60*24)),r=Math.floor(e/(1e3*60*60)%24),o=Math.floor(e/(1e3*60)%60);return{days:t,hours:r,minutes:o}}function lg({lang:s,compact:e=!1}){const[t,r]=Ct.useState(nm),[o,c]=Ct.useState(!1),[u,f]=Ct.useState(!1),[p,m]=Ct.useState(!1),[g,M]=Ct.useState(""),[v,E]=Ct.useState(""),[w,C]=Ct.useState(""),[y,S]=Ct.useState("");Ct.useEffect(()=>{const O=window.setInterval(()=>r(nm()),6e4);return()=>window.clearInterval(O)},[]);const P=O=>{O.preventDefault(),m(!0)};return _.jsxs("section",{className:`wood-surface rounded-[24px] border border-[#D9A441]/35 text-[#F7F1E5] shadow-md ${e?"p-4":"p-5 sm:p-6"}`,children:[_.jsxs("div",{className:"flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",children:[_.jsxs("div",{children:[_.jsxs("div",{className:"inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D9A441]",children:[_.jsx(iv,{className:"h-3.5 w-3.5"}),_.jsx("span",{children:Gt.openingBanner.headline[s]})]}),_.jsx("p",{className:"mt-1 text-sm sm:text-base text-[#F7F1E5]/90",children:Gt.openingBanner.subtext[s]})]}),_.jsx("div",{className:"flex items-center gap-2",dir:"ltr","aria-label":"Countdown to opening",children:[{label:s==="en"?"DAYS":"ימים",value:t.days},{label:s==="en"?"HRS":"שעות",value:t.hours},{label:s==="en"?"MIN":"דקות",value:t.minutes}].map(O=>_.jsxs("div",{className:"min-w-[54px] rounded-xl bg-[#120F0C] border border-[#D9A441]/30 px-2.5 py-2 text-center",children:[_.jsx("div",{className:"font-display text-lg font-extrabold leading-none text-[#D9A441]",children:String(O.value).padStart(2,"0")}),_.jsx("div",{className:"mt-1 text-[10px] tracking-wider text-[#F7F1E5]/70",children:O.label})]},O.label))})]}),!o&&!p&&_.jsxs("button",{type:"button",onClick:()=>c(!0),className:"pressable mt-4 inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-5 py-2.5 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]",children:[_.jsx(Yx,{className:"h-4 w-4"}),s==="en"?"Join our list & Birthday Club":"הצטרפו לרשימה ולמועדון ימי ההולדת"]}),o&&!p&&_.jsxs("form",{onSubmit:P,className:"mt-4 grid gap-3 sm:grid-cols-2",children:[_.jsxs("label",{className:"block text-xs font-medium text-[#F7F1E5]/85",children:[s==="en"?"Name":"שם",_.jsx("input",{required:!0,type:"text",value:g,onChange:O=>M(O.target.value),className:"mt-1 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] px-3 text-sm text-[#1F1B17]"})]}),_.jsxs("label",{className:"block text-xs font-medium text-[#F7F1E5]/85",children:[s==="en"?"Email":"אימייל",_.jsx("input",{required:!0,type:"email",value:v,onChange:O=>E(O.target.value),className:"mt-1 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] px-3 text-sm text-[#1F1B17]"})]}),_.jsxs("label",{className:"block text-xs font-medium text-[#F7F1E5]/85",children:[s==="en"?"Phone":"טלפון",_.jsx("input",{required:!0,type:"tel",value:w,onChange:O=>C(O.target.value),className:"mt-1 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] px-3 text-sm text-[#1F1B17]"})]}),_.jsx("div",{className:"flex flex-col justify-end",children:_.jsxs("label",{className:"inline-flex min-h-[44px] items-center gap-2 text-sm text-[#F7F1E5]",children:[_.jsx("input",{type:"checkbox",checked:u,onChange:O=>f(O.target.checked),className:"h-4 w-4 accent-[#D9A441]"}),s==="en"?"Join the Birthday Club":"הצטרפו למועדון ימי ההולדת"]})}),u&&_.jsxs("label",{className:"block text-xs font-medium text-[#F7F1E5]/85 sm:col-span-2",children:[s==="en"?"Child's birthday month":"חודש יום ההולדת של הילד/ה",_.jsx("input",{type:"text",placeholder:s==="en"?"e.g. March":"למשל מרץ",value:y,onChange:O=>S(O.target.value),className:"mt-1 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] px-3 text-sm text-[#1F1B17]"})]}),_.jsxs("div",{className:"sm:col-span-2 flex flex-wrap gap-2 pt-1",children:[_.jsx("button",{type:"submit",className:"pressable min-h-[44px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]",children:s==="en"?"Join the list":"הצטרפות"}),_.jsx("button",{type:"button",onClick:()=>c(!1),className:"pressable min-h-[44px] rounded-full border border-[#F7F1E5]/30 px-5 text-sm text-[#F7F1E5]/85",children:s==="en"?"Close":"סגור"})]})]}),p&&_.jsxs("div",{className:"mt-4 flex items-center gap-2 rounded-xl bg-[#2E4D36] px-4 py-3 text-sm text-[#F7F1E5]",children:[_.jsx(ag,{className:"h-5 w-5 text-[#D9A441] shrink-0"}),_.jsx("span",{children:s==="en"?`Thanks, ${g}! (Demo form — connects to ${Gt.contact.email})`:`תודה, ${g}! (טופס הדגמה — מתחבר אל ${Gt.contact.email})`})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const of="188",ov=0,im=1,lv=2,Dl=1,cv=2,Va=3,es=0,Xn=1,Ji=2,Vs=0,ja=1,rm=2,sm=3,am=4,uv=5,Gs=100,dv=101,fv=102,hv=103,pv=104,mv=200,gv=201,xv=202,vv=203,cg=204,ug=205,_v=206,yv=207,Sv=208,Mv=209,Ev=210,wv=211,Tv=212,Av=213,bv=214,md=0,gd=1,xd=2,qa=3,vd=4,_d=5,yd=6,Sd=7,dg=0,Rv=1,Cv=2,nr=0,fg=1,hg=2,pg=3,lf=4,mg=5,gg=6,xg=7,vg=300,Lr=301,ts=302,Ll=303,Il=304,Md=1e3,er=1001,Ed=1002,rn=1003,Ou=1004,om=1005,Wn=1006,Nv=1007,js=1008,Jn=1009,_g=1010,yg=1011,Ya=1012,cf=1013,Oi=1014,Si=1015,Bi=1016,uf=1017,df=1018,qs=1020,Sg=35902,Mg=35899,Eg=1021,wg=1022,Fi=1023,rr=1026,Qi=1027,Tg=1028,ff=1029,ns=1030,hf=1031,pf=1033,Fl=33776,Ul=33777,Ol=33778,Bl=33779,wd=35840,Td=35841,Ad=35842,bd=35843,Rd=36196,Cd=37492,Nd=37496,Pd=37488,Dd=37489,zl=37490,Ld=37491,Id=37808,Fd=37809,Ud=37810,Od=37811,Bd=37812,kd=37813,zd=37814,Hd=37815,Gd=37816,Vd=37817,Wd=37818,Xd=37819,jd=37820,qd=37821,Yd=36492,$d=36494,Kd=36495,Zd=36283,Jd=36284,Hl=36285,Qd=36286,Pv=3200,ef=0,Dv=1,Cr="",oi="srgb",Gl="srgb-linear",Vl="linear",It="srgb",Bu=7680,Lv=519,Iv=512,Fv=513,Uv=514,Ag=515,Ov=516,Bv=517,bg=518,Rg=519,kv=35044,lm="300 es",Mi=2e3,$a=2001;function zv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hv(){const s=Wl("canvas");return s.style.display="block",s}const cm={};function um(...s){const e="THREE."+s.shift();console.log(e,...s)}function Cg(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ot(...s){s=Cg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Dt(...s){s=Cg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function tr(...s){const e=s.join(" ");e in cm||(cm[e]=!0,ot(...s))}function Gv(s,e,t){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,t);break;default:r()}}setTimeout(c,t)})}const Vv={[md]:md,[xd]:yd,[vd]:vd,[qa]:_d,[gd]:gd,[yd]:xd,[Sd]:Sd,[_d]:qa};class rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const c=o.indexOf(t);c!==-1&&o.splice(c,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=Math.PI/180,tf=180/Math.PI;function Za(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]).toLowerCase()}function St(s,e,t){return Math.max(e,Math.min(t,s))}function Wv(s,e){return(s%e+e)%e}function zu(s,e,t){return(1-t)*s+t*e}function nf(s){return Math.pow(2,Math.floor(Math.log2(s)))}function mf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xv(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=mf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function jv(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=mf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const wf=class wf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(St(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*o+e.x,this.y=c*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;let xt=wf;class Zs{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,c,u,f){let p=r[o+0],m=r[o+1],g=r[o+2],M=r[o+3],v=c[u+0],E=c[u+1],w=c[u+2],C=c[u+3];if(M!==C||p!==v||m!==E||g!==w){let y=p*v+m*E+g*w+M*C;y<0&&(v=-v,E=-E,w=-w,C=-C,y=-y);let S=1-f;if(y<.9995){const P=Math.acos(y),O=Math.sin(P);S=Math.sin(S*P)/O,f=Math.sin(f*P)/O,p=p*S+v*f,m=m*S+E*f,g=g*S+w*f,M=M*S+C*f}else{p=p*S+v*f,m=m*S+E*f,g=g*S+w*f,M=M*S+C*f;const P=1/Math.sqrt(p*p+m*m+g*g+M*M);p*=P,m*=P,g*=P,M*=P}}e[t]=p,e[t+1]=m,e[t+2]=g,e[t+3]=M}static multiplyQuaternionsFlat(e,t,r,o,c,u){const f=r[o],p=r[o+1],m=r[o+2],g=r[o+3],M=c[u],v=c[u+1],E=c[u+2],w=c[u+3];return e[t]=f*w+g*M+p*E-m*v,e[t+1]=p*w+g*v+m*M-f*E,e[t+2]=m*w+g*E+f*v-p*M,e[t+3]=g*w-f*M-p*v-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,c=e._z,u=e._order,f=Math.cos,p=Math.sin,m=f(r/2),g=f(o/2),M=f(c/2),v=p(r/2),E=p(o/2),w=p(c/2);switch(u){case"XYZ":this._x=v*g*M+m*E*w,this._y=m*E*M-v*g*w,this._z=m*g*w+v*E*M,this._w=m*g*M-v*E*w;break;case"YXZ":this._x=v*g*M+m*E*w,this._y=m*E*M-v*g*w,this._z=m*g*w-v*E*M,this._w=m*g*M+v*E*w;break;case"ZXY":this._x=v*g*M-m*E*w,this._y=m*E*M+v*g*w,this._z=m*g*w+v*E*M,this._w=m*g*M-v*E*w;break;case"ZYX":this._x=v*g*M-m*E*w,this._y=m*E*M+v*g*w,this._z=m*g*w-v*E*M,this._w=m*g*M+v*E*w;break;case"YZX":this._x=v*g*M+m*E*w,this._y=m*E*M+v*g*w,this._z=m*g*w-v*E*M,this._w=m*g*M-v*E*w;break;case"XZY":this._x=v*g*M-m*E*w,this._y=m*E*M-v*g*w,this._z=m*g*w+v*E*M,this._w=m*g*M+v*E*w;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],c=t[8],u=t[1],f=t[5],p=t[9],m=t[2],g=t[6],M=t[10],v=r+f+M;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(g-p)*E,this._y=(c-m)*E,this._z=(u-o)*E}else if(r>f&&r>M){const E=2*Math.sqrt(1+r-f-M);this._w=(g-p)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(c+m)/E}else if(f>M){const E=2*Math.sqrt(1+f-r-M);this._w=(c-m)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(p+g)/E}else{const E=2*Math.sqrt(1+M-r-f);this._w=(u-o)/E,this._x=(c+m)/E,this._y=(p+g)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,c=e._z,u=e._w,f=t._x,p=t._y,m=t._z,g=t._w;return this._x=r*g+u*f+o*m-c*p,this._y=o*g+u*p+c*f-r*m,this._z=c*g+u*m+r*p-o*f,this._w=u*g-r*f-o*p-c*m,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,c=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,c=-c,u=-u,f=-f);let p=1-t;if(f<.9995){const m=Math.acos(f),g=Math.sin(m);p=Math.sin(p*m)/g,t=Math.sin(t*m)/g,this._x=this._x*p+r*t,this._y=this._y*p+o*t,this._z=this._z*p+c*t,this._w=this._w*p+u*t,this._onChangeCallback()}else this._x=this._x*p+r*t,this._y=this._y*p+o*t,this._z=this._z*p+c*t,this._w=this._w*p+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(t),c*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Tf=class Tf{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[3]*r+c[6]*o,this.y=c[1]*t+c[4]*r+c[7]*o,this.z=c[2]*t+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=e.elements,u=1/(c[3]*t+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*t+c[4]*r+c[8]*o+c[12])*u,this.y=(c[1]*t+c[5]*r+c[9]*o+c[13])*u,this.z=(c[2]*t+c[6]*r+c[10]*o+c[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,c=e.x,u=e.y,f=e.z,p=e.w,m=2*(u*o-f*r),g=2*(f*t-c*o),M=2*(c*r-u*t);return this.x=t+p*m+u*M-f*g,this.y=r+p*g+f*m-c*M,this.z=o+p*M+c*g-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o,this.y=c[1]*t+c[5]*r+c[9]*o,this.z=c[2]*t+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,c=e.z,u=t.x,f=t.y,p=t.z;return this.x=o*p-c*f,this.y=c*u-r*p,this.z=r*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(St(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tf.prototype.isVector3=!0;let le=Tf;const Hu=new le,dm=new Zs,Af=class Af{constructor(e,t,r,o,c,u,f,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,f,p,m)}set(e,t,r,o,c,u,f,p,m){const g=this.elements;return g[0]=e,g[1]=o,g[2]=f,g[3]=t,g[4]=c,g[5]=p,g[6]=r,g[7]=u,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],f=r[3],p=r[6],m=r[1],g=r[4],M=r[7],v=r[2],E=r[5],w=r[8],C=o[0],y=o[3],S=o[6],P=o[1],O=o[4],L=o[7],U=o[2],N=o[5],x=o[8];return c[0]=u*C+f*P+p*U,c[3]=u*y+f*O+p*N,c[6]=u*S+f*L+p*x,c[1]=m*C+g*P+M*U,c[4]=m*y+g*O+M*N,c[7]=m*S+g*L+M*x,c[2]=v*C+E*P+w*U,c[5]=v*y+E*O+w*N,c[8]=v*S+E*L+w*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],f=e[5],p=e[6],m=e[7],g=e[8];return t*u*g-t*f*m-r*c*g+r*f*p+o*c*m-o*u*p}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],f=e[5],p=e[6],m=e[7],g=e[8],M=g*u-f*m,v=f*p-g*c,E=m*c-u*p,w=t*M+r*v+o*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=M*C,e[1]=(o*m-g*r)*C,e[2]=(f*r-o*u)*C,e[3]=v*C,e[4]=(g*t-o*p)*C,e[5]=(o*c-f*t)*C,e[6]=E*C,e[7]=(r*p-m*t)*C,e[8]=(u*t-r*c)*C,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,c,u,f){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*u+m*f)+u+e,-o*m,o*p,-o*(-m*u+p*f)+f+t,0,0,1),this}scale(e,t){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Af.prototype.isMatrix3=!0;let ct=Af;const Gu=new ct,fm=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qv(){const s={enabled:!0,workingColorSpace:Gl,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===It&&(o.r=ir(o.r),o.g=ir(o.g),o.b=ir(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===It&&(o.r=Ws(o.r),o.g=Ws(o.g),o.b=Ws(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Cr?Vl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Gl]:{primaries:e,whitePoint:r,transfer:Vl,toXYZ:fm,fromXYZ:hm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:r,transfer:It,toXYZ:fm,fromXYZ:hm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),s}const Mt=qv();function ir(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ns;class Yv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ns===void 0&&(Ns=Wl("canvas")),Ns.width=e.width,Ns.height=e.height;const o=Ns.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Ns}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=ir(c[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ir(t[r]/255)*255):t[r]=ir(t[r]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $v=0;class gf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?c.push(Vu(o[u].image)):c.push(Vu(o[u]))}else c=Vu(o);r.url=c}return t||(e.images[this.uuid]=r),r}}function Vu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let Kv=0;const Wu=new le;class On extends rs{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=er,o=er,c=Wn,u=js,f=Fi,p=Jn,m=On.DEFAULT_ANISOTROPY,g=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Za(),this.name="",this.source=new gf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=m,this.format=f,this.internalFormat=null,this.type=p,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Md:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case Ed:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Md:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case Ed:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=vg;On.DEFAULT_ANISOTROPY=1;const bf=class bf{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*c,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*c,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*c,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=St(e.w,-1,1);this.w=2*Math.acos(t);const r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,o,c;const p=e.elements,m=p[0],g=p[4],M=p[8],v=p[1],E=p[5],w=p[9],C=p[2],y=p[6],S=p[10];if(Math.abs(g-v)<.01&&Math.abs(M-C)<.01&&Math.abs(w-y)<.01){if(Math.abs(g+v)<.1&&Math.abs(M+C)<.1&&Math.abs(w+y)<.1&&Math.abs(m+E+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const O=(m+1)/2,L=(E+1)/2,U=(S+1)/2,N=(g+v)/4,x=(M+C)/4,R=(w+y)/4;return O>L&&O>U?O<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(O),o=N/r,c=x/r):L>U?L<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(L),r=N/o,c=R/o):U<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(U),r=x/c,o=R/c),this.set(r,o,c,t),this}let P=Math.sqrt((y-w)*(y-w)+(M-C)*(M-C)+(v-g)*(v-g));return Math.abs(P)<.001&&(P=1),this.x=(y-w)/P,this.y=(M-C)/P,this.z=(v-g)/P,this.w=Math.acos((m+E+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bf.prototype.isVector4=!0;let jt=bf;class Zv extends rs{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];const o=r.count;for(let c=0;c<o;c++)this.textures[c]=new On({width:e,height:t,depth:r.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let c=0,u=this.textures.length;c<u;c++){const f=this.textures[c],p=f.images?f.images[0]:f.image;p.width=e,p.height=t,p.depth=r,f.isData3DTexture!==!0&&(f.isArrayTexture=p.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new gf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends Zv{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Ng extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=rn,this.minFilter=rn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jv extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=rn,this.minFilter=rn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yl=class Yl{constructor(e,t,r,o,c,u,f,p,m,g,M,v,E,w,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,f,p,m,g,M,v,E,w,C,y)}set(e,t,r,o,c,u,f,p,m,g,M,v,E,w,C,y){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=c,S[5]=u,S[9]=f,S[13]=p,S[2]=m,S[6]=g,S[10]=M,S[14]=v,S[3]=E,S[7]=w,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yl().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ps.setFromMatrixColumn(e,0).length(),c=1/Ps.setFromMatrixColumn(e,1).length(),u=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*c,t[5]=r[5]*c,t[6]=r[6]*c,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,c=e.z,u=Math.cos(r),f=Math.sin(r),p=Math.cos(o),m=Math.sin(o),g=Math.cos(c),M=Math.sin(c);if(e.order==="XYZ"){const v=u*g,E=u*M,w=f*g,C=f*M;t[0]=p*g,t[4]=-p*M,t[8]=m,t[1]=E+w*m,t[5]=v-C*m,t[9]=-f*p,t[2]=C-v*m,t[6]=w+E*m,t[10]=u*p}else if(e.order==="YXZ"){const v=p*g,E=p*M,w=m*g,C=m*M;t[0]=v+C*f,t[4]=w*f-E,t[8]=u*m,t[1]=u*M,t[5]=u*g,t[9]=-f,t[2]=E*f-w,t[6]=C+v*f,t[10]=u*p}else if(e.order==="ZXY"){const v=p*g,E=p*M,w=m*g,C=m*M;t[0]=v-C*f,t[4]=-u*M,t[8]=w+E*f,t[1]=E+w*f,t[5]=u*g,t[9]=C-v*f,t[2]=-u*m,t[6]=f,t[10]=u*p}else if(e.order==="ZYX"){const v=u*g,E=u*M,w=f*g,C=f*M;t[0]=p*g,t[4]=w*m-E,t[8]=v*m+C,t[1]=p*M,t[5]=C*m+v,t[9]=E*m-w,t[2]=-m,t[6]=f*p,t[10]=u*p}else if(e.order==="YZX"){const v=u*p,E=u*m,w=f*p,C=f*m;t[0]=p*g,t[4]=C-v*M,t[8]=w*M+E,t[1]=M,t[5]=u*g,t[9]=-f*g,t[2]=-m*g,t[6]=E*M+w,t[10]=v-C*M}else if(e.order==="XZY"){const v=u*p,E=u*m,w=f*p,C=f*m;t[0]=p*g,t[4]=-M,t[8]=m*g,t[1]=v*M+C,t[5]=u*g,t[9]=E*M-w,t[2]=w*M-E,t[6]=f*g,t[10]=C*M+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qv,e,e_)}lookAt(e,t,r){const o=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Er.crossVectors(r,Kn),Er.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Er.crossVectors(r,Kn)),Er.normalize(),sl.crossVectors(Kn,Er),o[0]=Er.x,o[4]=sl.x,o[8]=Kn.x,o[1]=Er.y,o[5]=sl.y,o[9]=Kn.y,o[2]=Er.z,o[6]=sl.z,o[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],f=r[4],p=r[8],m=r[12],g=r[1],M=r[5],v=r[9],E=r[13],w=r[2],C=r[6],y=r[10],S=r[14],P=r[3],O=r[7],L=r[11],U=r[15],N=o[0],x=o[4],R=o[8],V=o[12],k=o[1],Y=o[5],Z=o[9],G=o[13],re=o[2],se=o[6],de=o[10],$=o[14],j=o[3],q=o[7],K=o[11],F=o[15];return c[0]=u*N+f*k+p*re+m*j,c[4]=u*x+f*Y+p*se+m*q,c[8]=u*R+f*Z+p*de+m*K,c[12]=u*V+f*G+p*$+m*F,c[1]=g*N+M*k+v*re+E*j,c[5]=g*x+M*Y+v*se+E*q,c[9]=g*R+M*Z+v*de+E*K,c[13]=g*V+M*G+v*$+E*F,c[2]=w*N+C*k+y*re+S*j,c[6]=w*x+C*Y+y*se+S*q,c[10]=w*R+C*Z+y*de+S*K,c[14]=w*V+C*G+y*$+S*F,c[3]=P*N+O*k+L*re+U*j,c[7]=P*x+O*Y+L*se+U*q,c[11]=P*R+O*Z+L*de+U*K,c[15]=P*V+O*G+L*$+U*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[12],u=e[1],f=e[5],p=e[9],m=e[13],g=e[2],M=e[6],v=e[10],E=e[14],w=e[3],C=e[7],y=e[11],S=e[15],P=p*E-m*v,O=f*E-m*M,L=f*v-p*M,U=u*E-m*g,N=u*v-p*g,x=u*M-f*g;return t*(C*P-y*O+S*L)-r*(w*P-y*U+S*N)+o*(w*O-C*U+S*x)-c*(w*L-C*N+y*x)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[1],u=e[5],f=e[9],p=e[2],m=e[6],g=e[10];return t*(u*g-f*m)-r*(c*g-f*p)+o*(c*m-u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],f=e[5],p=e[6],m=e[7],g=e[8],M=e[9],v=e[10],E=e[11],w=e[12],C=e[13],y=e[14],S=e[15],P=t*f-r*u,O=t*p-o*u,L=t*m-c*u,U=r*p-o*f,N=r*m-c*f,x=o*m-c*p,R=g*C-M*w,V=g*y-v*w,k=g*S-E*w,Y=M*y-v*C,Z=M*S-E*C,G=v*S-E*y,re=P*G-O*Z+L*Y+U*k-N*V+x*R;if(re===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const se=1/re;return e[0]=(f*G-p*Z+m*Y)*se,e[1]=(o*Z-r*G-c*Y)*se,e[2]=(C*x-y*N+S*U)*se,e[3]=(v*N-M*x-E*U)*se,e[4]=(p*k-u*G-m*V)*se,e[5]=(t*G-o*k+c*V)*se,e[6]=(y*L-w*x-S*O)*se,e[7]=(g*x-v*L+E*O)*se,e[8]=(u*Z-f*k+m*R)*se,e[9]=(r*k-t*Z-c*R)*se,e[10]=(w*N-C*L+S*P)*se,e[11]=(M*L-g*N-E*P)*se,e[12]=(f*V-u*Y-p*R)*se,e[13]=(t*Y-r*V+o*R)*se,e[14]=(C*O-w*U-y*P)*se,e[15]=(g*U-M*O+v*P)*se,this}scale(e){const t=this.elements,r=e.x,o=e.y,c=e.z;return t[0]*=r,t[4]*=o,t[8]*=c,t[1]*=r,t[5]*=o,t[9]*=c,t[2]*=r,t[6]*=o,t[10]*=c,t[3]*=r,t[7]*=o,t[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),c=1-r,u=e.x,f=e.y,p=e.z,m=c*u,g=c*f;return this.set(m*u+r,m*f-o*p,m*p+o*f,0,m*f+o*p,g*f+r,g*p-o*u,0,m*p-o*f,g*p+o*u,c*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,c,u){return this.set(1,r,c,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,c=t._x,u=t._y,f=t._z,p=t._w,m=c+c,g=u+u,M=f+f,v=c*m,E=c*g,w=c*M,C=u*g,y=u*M,S=f*M,P=p*m,O=p*g,L=p*M,U=r.x,N=r.y,x=r.z;return o[0]=(1-(C+S))*U,o[1]=(E+L)*U,o[2]=(w-O)*U,o[3]=0,o[4]=(E-L)*N,o[5]=(1-(v+S))*N,o[6]=(y+P)*N,o[7]=0,o[8]=(w+O)*x,o[9]=(y-P)*x,o[10]=(1-(v+C))*x,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),t.identity(),this;let u=Ps.set(o[0],o[1],o[2]).length();const f=Ps.set(o[4],o[5],o[6]).length(),p=Ps.set(o[8],o[9],o[10]).length();c<0&&(u=-u),xi.copy(this);const m=1/u,g=1/f,M=1/p;return xi.elements[0]*=m,xi.elements[1]*=m,xi.elements[2]*=m,xi.elements[4]*=g,xi.elements[5]*=g,xi.elements[6]*=g,xi.elements[8]*=M,xi.elements[9]*=M,xi.elements[10]*=M,t.setFromRotationMatrix(xi),r.x=u,r.y=f,r.z=p,this}makePerspective(e,t,r,o,c,u,f=Mi,p=!1){const m=this.elements,g=2*c/(t-e),M=2*c/(r-o),v=(t+e)/(t-e),E=(r+o)/(r-o);let w,C;if(p)w=c/(u-c),C=u*c/(u-c);else if(f===Mi)w=-(u+c)/(u-c),C=-2*u*c/(u-c);else if(f===$a)w=-u/(u-c),C=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return m[0]=g,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=M,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=w,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,r,o,c,u,f=Mi,p=!1){const m=this.elements,g=2/(t-e),M=2/(r-o),v=-(t+e)/(t-e),E=-(r+o)/(r-o);let w,C;if(p)w=1/(u-c),C=u/(u-c);else if(f===Mi)w=-2/(u-c),C=-(u+c)/(u-c);else if(f===$a)w=-1/(u-c),C=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return m[0]=g,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=M,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=w,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};Yl.prototype.isMatrix4=!0;let $t=Yl;const Ps=new le,xi=new $t,Qv=new le(0,0,0),e_=new le(1,1,1),Er=new le,sl=new le,Kn=new le,pm=new $t,mm=new Zs;class Ir{constructor(e=0,t=0,r=0,o=Ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,c=o[0],u=o[4],f=o[8],p=o[1],m=o[5],g=o[9],M=o[2],v=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,E),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-St(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-M,c),this._z=0);break;case"ZXY":this._x=Math.asin(St(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-M,E),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-St(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(St(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-M,c)):(this._x=0,this._y=Math.atan2(f,E));break;case"XZY":this._z=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(f,c)):(this._x=Math.atan2(-g,E),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mm.setFromEuler(this),this.setFromQuaternion(mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ir.DEFAULT_ORDER="XYZ";class Pg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let t_=0;const gm=new le,Ds=new Zs,qi=new $t,al=new le,Ba=new le,n_=new le,i_=new Zs,xm=new le(1,0,0),vm=new le(0,1,0),_m=new le(0,0,1),ym={type:"added"},r_={type:"removed"},Ls={type:"childadded",child:null},Xu={type:"childremoved",child:null};let ju=!0,qu=!0;class Qn extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();const e=new le,t=new Ir,r=new Zs,o=new le(1,1,1);function c(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new $t},normalMatrix:{value:new ct}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=ju,this.matrixWorldAutoUpdate=qu,this.matrixWorldNeedsUpdate=!1,this.layers=new Pg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(xm,e)}rotateY(e){return this.rotateOnAxis(vm,e)}rotateZ(e){return this.rotateOnAxis(_m,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xm,e)}translateY(e){return this.translateOnAxis(vm,e)}translateZ(e){return this.translateOnAxis(_m,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?al.copy(e):al.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ba,al,this.up):qi.lookAt(al,Ba,this.up),this.quaternion.setFromRotationMatrix(qi),o&&(qi.extractRotation(o.matrixWorld),Ds.setFromRotationMatrix(qi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ym),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r_),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ym),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,n_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,i_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,c=this.matrix.elements;c[12]+=t-c[0]*t-c[4]*r-c[8]*o,c[13]+=r-c[1]*t-c[5]*r-c[9]*o,c[14]+=o-c[2]*t-c[6]*r-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const c=this.children;for(let u=0,f=c.length;u<f;u++)c[u].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const M=p[m];c(e.shapes,M)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,m=this.material.length;p<m;p++)f.push(c(e.materials,this.material[p]));o.material=f}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];o.animations.push(c(e.animations,p))}}if(t){const f=u(e.geometries),p=u(e.materials),m=u(e.textures),g=u(e.images),M=u(e.shapes),v=u(e.skeletons),E=u(e.animations),w=u(e.nodes);f.length>0&&(r.geometries=f),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),M.length>0&&(r.shapes=M),v.length>0&&(r.skeletons=v),E.length>0&&(r.animations=E),w.length>0&&(r.nodes=w)}return r.object=o,r;function u(f){const p=[];for(const m in f){const g=f[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ju}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ju=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu=e}}Qn.DEFAULT_UP=new le(0,1,0);class Wa extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const s_={type:"move"};class Yu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,c=null,u=null;const f=this._targetRay,p=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const C of e.hand.values()){const y=t.getJointPose(C,r),S=this._getHandJoint(m,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const g=m.joints["index-finger-tip"],M=m.joints["thumb-tip"],v=g.position.distanceTo(M.position),E=.02,w=.005;m.inputState.pinching&&v>E+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=E-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=t.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return f!==null&&(f.visible=o!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Wa;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},$r={h:0,s:0,l:0};function $u(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Et{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Mt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Mt.workingColorSpace){if(e=Wv(e,1),t=St(t,0,1),r=St(r,0,1),t===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+t):r+t-r*t,u=2*r-c;this.r=$u(u,c,e+1/3),this.g=$u(u,c,e),this.b=$u(u,c,e-1/3)}return Mt.colorSpaceToWorking(this,o),this}setStyle(e,t=oi){function r(c){c!==void 0&&parseFloat(c)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,t);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,t);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(c,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){const r=Dg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Mt.workingToColorSpace(Pn.copy(this),e),Math.round(St(Pn.r*255,0,255))*65536+Math.round(St(Pn.g*255,0,255))*256+Math.round(St(Pn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Pn.copy(this),t);const r=Pn.r,o=Pn.g,c=Pn.b,u=Math.max(r,o,c),f=Math.min(r,o,c);let p,m;const g=(f+u)/2;if(f===u)p=0,m=0;else{const M=u-f;switch(m=g<=.5?M/(u+f):M/(2-u-f),u){case r:p=(o-c)/M+(o<c?6:0);break;case o:p=(c-r)/M+2;break;case c:p=(r-o)/M+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=oi){Mt.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,r=Pn.g,o=Pn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL($r),vi.s===0&&(vi.h=$r.h),$r.s===0&&($r.h=vi.h);const r=zu(vi.h,$r.h,t),o=zu(vi.s,$r.s,t),c=zu(vi.l,$r.l,t);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*t+c[3]*r+c[6]*o,this.g=c[1]*t+c[4]*r+c[7]*o,this.b=c[2]*t+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Et;Et.NAMES=Dg;class xf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(e),this.density=t}clone(){return new xf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class a_ extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new le,Yi=new le,Ku=new le,$i=new le,Is=new le,Fs=new le,Sm=new le,Zu=new le,Ju=new le,Qu=new le,ed=new jt,td=new jt,nd=new jt;class Nr{constructor(e=new le,t=new le,r=new le){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),_i.subVectors(e,t),o.cross(_i);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,t,r,o,c){_i.subVectors(o,t),Yi.subVectors(r,t),Ku.subVectors(e,t);const u=_i.dot(_i),f=_i.dot(Yi),p=_i.dot(Ku),m=Yi.dot(Yi),g=Yi.dot(Ku),M=u*m-f*f;if(M===0)return c.set(0,0,0),null;const v=1/M,E=(m*p-f*g)*v,w=(u*g-f*p)*v;return c.set(1-E-w,w,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,r,o,c,u,f,p){return this.getBarycoord(e,t,r,o,$i)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,$i.x),p.addScaledVector(u,$i.y),p.addScaledVector(f,$i.z),p)}static getInterpolatedAttribute(e,t,r,o,c,u){return ed.setScalar(0),td.setScalar(0),nd.setScalar(0),ed.fromBufferAttribute(e,t),td.fromBufferAttribute(e,r),nd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(ed,c.x),u.addScaledVector(td,c.y),u.addScaledVector(nd,c.z),u}static isFrontFacing(e,t,r,o){return _i.subVectors(r,t),Yi.subVectors(e,t),_i.cross(Yi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),_i.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,c){return Nr.getInterpolation(e,this.a,this.b,this.c,t,r,o,c)}containsPoint(e){return Nr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,c=this.c;let u,f;Is.subVectors(o,r),Fs.subVectors(c,r),Zu.subVectors(e,r);const p=Is.dot(Zu),m=Fs.dot(Zu);if(p<=0&&m<=0)return t.copy(r);Ju.subVectors(e,o);const g=Is.dot(Ju),M=Fs.dot(Ju);if(g>=0&&M<=g)return t.copy(o);const v=p*M-g*m;if(v<=0&&p>=0&&g<=0&&p-g>0)return u=p/(p-g),t.copy(r).addScaledVector(Is,u);Qu.subVectors(e,c);const E=Is.dot(Qu),w=Fs.dot(Qu);if(w>=0&&E<=w)return t.copy(c);const C=E*m-p*w;if(C<=0&&m>=0&&w<=0)return f=m/(m-w),t.copy(r).addScaledVector(Fs,f);const y=g*w-E*M;if(y<=0&&M-g>=0&&E-w>=0)return Sm.subVectors(c,o),f=(M-g)/(M-g+(E-w)),t.copy(o).addScaledVector(Sm,f);const S=1/(y+C+v);return u=C*S,f=v*S,t.copy(r).addScaledVector(Is,u).addScaledVector(Fs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ja{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(t===!0&&c!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=c.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,yi):yi.fromBufferAttribute(c,u),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ol.copy(r.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ka),ll.subVectors(this.max,ka),Us.subVectors(e.a,ka),Os.subVectors(e.b,ka),Bs.subVectors(e.c,ka),!id(o_,Us,Os,Bs,ll)))return!1;wr.subVectors(Os,Us),Tr.subVectors(Bs,Os),Kr.subVectors(Us,Bs);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-Kr.z,Kr.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,Kr.z,0,-Kr.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-Kr.y,Kr.x,0];return id(t,Us,Os,Bs,ll)?(cl.crossVectors(wr,Tr),t=[cl.x,cl.y,cl.z],id(t,Us,Os,Bs,ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new le,new le,new le,new le,new le,new le,new le,new le],yi=new le,ol=new Ja,Us=new le,Os=new le,Bs=new le,wr=new le,Tr=new le,Kr=new le,ka=new le,ll=new le,cl=new le,Zr=new le,o_=[1,0,0,0,1,0,0,0,1];function id(s,e,t,r,o){for(let c=0,u=s.length-3;c<=u;c+=3){Zr.fromArray(s,c);const f=o.x*Math.abs(Zr.x)+o.y*Math.abs(Zr.y)+o.z*Math.abs(Zr.z),p=e.dot(Zr),m=t.dot(Zr),g=r.dot(Zr);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>f)return!1}return!0}const on=new le,ul=new xt;let l_=0;class Pr extends rs{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=kv,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?mf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,c){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),c=this._normalize(c)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):jv(e,this.array)}}class Lg extends Pr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Ig extends Pr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class yn extends Pr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const c_=new Ja,za=new le,rd=new le;class $l{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):c_.setFromPoints(e).getCenter(r);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);const t=za.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(za,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(rd)),this.expandByPoint(za.copy(e.center).sub(rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let u_=0;const ai=new $t,sd=new Qn,ks=new le,Zn=new Ja,Ha=new Ja,Pi=new le,dl=new le,fl=new le;class ci extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zv(e)?Ig:Lg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ct().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,r){return ai.makeTranslation(e,t,r),this.applyMatrix4(ai),this}scale(e,t,r){return ai.makeScale(e,t,r),this.applyMatrix4(ai),this}lookAt(e){return sd.lookAt(e),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new yn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const c=e[o];t.setXYZ(o,c.x,c.y,c.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];Zn.setFromBufferAttribute(c),this.morphTargetsRelative?(dl.addVectors(this.boundingBox.min,Zn.min),fl.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(dl),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $l);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const r=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let c=0,u=t.length;c<u;c++){const f=t[c];Ha.setFromBufferAttribute(f),this.morphTargetsRelative?(dl.addVectors(Zn.min,Ha.min),fl.addVectors(Zn.max,Ha.max),Zn.expandByPoint(dl),Zn.expandByPoint(fl)):(Zn.expandByPoint(Ha.min),Zn.expandByPoint(Ha.max))}Zn.getCenter(r);let o=0;for(let c=0,u=e.count;c<u;c++)Pi.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(Pi));if(t)for(let c=0,u=t.length;c<u;c++){const f=t[c],p=this.morphTargetsRelative;for(let m=0,g=f.count;m<g;m++)Pi.fromBufferAttribute(f,m),p&&(ks.fromBufferAttribute(e,m),Pi.add(ks)),o=Math.max(o,r.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,c=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new Pr(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const f=[],p=[],m=new Uint8Array(r.count);for(let V=0;V<r.count;V++)f[V]=new le,p[V]=new le;const g=new le,M=new le,v=new le,E=new xt,w=new xt,C=new xt,y=new le,S=new le;function P(V,k,Y){m[V]=m[k]=m[Y]=1,g.fromBufferAttribute(r,V),M.fromBufferAttribute(r,k),v.fromBufferAttribute(r,Y),E.fromBufferAttribute(c,V),w.fromBufferAttribute(c,k),C.fromBufferAttribute(c,Y),M.sub(g),v.sub(g),w.sub(E),C.sub(E);const Z=1/(w.x*C.y-C.x*w.y);isFinite(Z)&&(y.copy(M).multiplyScalar(C.y).addScaledVector(v,-w.y).multiplyScalar(Z),S.copy(v).multiplyScalar(w.x).addScaledVector(M,-C.x).multiplyScalar(Z),f[V].add(y),f[k].add(y),f[Y].add(y),p[V].add(S),p[k].add(S),p[Y].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let V=0,k=O.length;V<k;++V){const Y=O[V],Z=Y.start,G=Y.count;for(let re=Z,se=Math.min(e.count,Z+G);re<se;re+=3)P(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const L=new le,U=new le,N=new le,x=new le;function R(V){N.fromBufferAttribute(o,V),x.copy(N);const k=f[V];L.copy(k),L.sub(N.multiplyScalar(N.dot(k))).normalize(),L.lengthSq()===0&&(Math.abs(x.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(x,L).normalize()),U.crossVectors(x,k);const Z=U.dot(p[V])<0?-1:1;u.setXYZW(V,L.x,L.y,L.z,Z)}for(let V=0,k=r.count;V<k;++V)m[V]&&R(V);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Pr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,E=r.count;v<E;v++)r.setXYZ(v,0,0,0);const o=new le,c=new le,u=new le,f=new le,p=new le,m=new le,g=new le,M=new le;if(e)for(let v=0,E=e.count;v<E;v+=3){const w=e.getX(v+0),C=e.getX(v+1),y=e.getX(v+2);o.fromBufferAttribute(t,w),c.fromBufferAttribute(t,C),u.fromBufferAttribute(t,y),g.subVectors(u,c),M.subVectors(o,c),g.cross(M),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,y),f.add(g),p.add(g),m.add(g),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(C,p.x,p.y,p.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let v=0,E=t.count;v<E;v+=3)o.fromBufferAttribute(t,v+0),c.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),g.subVectors(u,c),M.subVectors(o,c),g.cross(M),r.setXYZ(v+0,g.x,g.y,g.z),r.setXYZ(v+1,g.x,g.y,g.z),r.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(f,p){const m=f.array,g=f.itemSize,M=f.normalized,v=new m.constructor(p.length*g);let E=0,w=0;for(let C=0,y=p.length;C<y;C++){f.isInterleavedBufferAttribute?E=p[C]*f.data.stride+f.offset:E=p[C]*g;for(let S=0;S<g;S++)v[w++]=m[E++]}return new Pr(v,g,M)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ci,r=this.index.array,o=this.attributes;for(const f in o){const p=o[f],m=e(p,r);t.setAttribute(f,m)}const c=this.morphAttributes;for(const f in c){const p=[],m=c[f];for(let g=0,M=m.length;g<M;g++){const v=m[g],E=e(v,r);p.push(E)}t.morphAttributes[f]=p}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,p=u.length;f<p;f++){const m=u[f];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const o={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let M=0,v=m.length;M<v;M++){const E=m[M];g.push(E.toJSON(e.data))}g.length>0&&(o[p]=g,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(t))}const c=e.morphAttributes;for(const m in c){const g=[],M=c[m];for(let v=0,E=M.length;v<E;v++)g.push(M[v].clone(t));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,g=u.length;m<g;m++){const M=u[m];this.addGroup(M.start,M.count,M.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ad=new le,d_=new le,f_=new ct;class Rr{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=ad.subVectors(r,t).cross(d_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(ad),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||f_.getNormalMatrix(e),o=this.coplanarPoint(ad).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let h_=0;class Js extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=ja,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cg,this.blendDst=ug,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bu,this.stencilZFail=Bu,this.stencilZPass=Bu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const u=[];for(const f in c){const p=c[f];delete p.metadata,u.push(p)}return u}if(t){const c=o(e.textures),u=o(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Rr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new xt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=t[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new le,od=new le,hl=new le,pl=new le;class Fg{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){od.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(od);const c=e.distanceTo(t)*.5,u=-this.direction.dot(hl),f=pl.dot(this.direction),p=-pl.dot(hl),m=pl.lengthSq(),g=Math.abs(1-u*u);let M,v,E,w;if(g>0)if(M=u*p-f,v=u*f-p,w=c*g,M>=0)if(v>=-w)if(v<=w){const C=1/g;M*=C,v*=C,E=M*(M+u*v+2*f)+v*(u*M+v+2*p)+m}else v=c,M=Math.max(0,-(u*v+f)),E=-M*M+v*(v+2*p)+m;else v=-c,M=Math.max(0,-(u*v+f)),E=-M*M+v*(v+2*p)+m;else v<=-w?(M=Math.max(0,-(-u*c+f)),v=M>0?-c:Math.min(Math.max(-c,-p),c),E=-M*M+v*(v+2*p)+m):v<=w?(M=0,v=Math.min(Math.max(-c,-p),c),E=v*(v+2*p)+m):(M=Math.max(0,-(u*c+f)),v=M>0?c:Math.min(Math.max(-c,-p),c),E=-M*M+v*(v+2*p)+m);else v=u>0?-c:c,M=Math.max(0,-(u*v+f)),E=-M*M+v*(v+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,M),o&&o.copy(od).addScaledVector(hl,v),E}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const r=Zi.dot(this.direction),o=Zi.dot(Zi)-r*r,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),f=r-u,p=r+u;return p<0?null:f<0?this.at(p,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,c,u,f,p;const m=1/this.direction.x,g=1/this.direction.y,M=1/this.direction.z,v=this.origin;return m>=0?(r=(e.min.x-v.x)*m,o=(e.max.x-v.x)*m):(r=(e.max.x-v.x)*m,o=(e.min.x-v.x)*m),g>=0?(c=(e.min.y-v.y)*g,u=(e.max.y-v.y)*g):(c=(e.max.y-v.y)*g,u=(e.min.y-v.y)*g),r>u||c>o||((c>r||isNaN(r))&&(r=c),(u<o||isNaN(o))&&(o=u),M>=0?(f=(e.min.z-v.z)*M,p=(e.max.z-v.z)*M):(f=(e.max.z-v.z)*M,p=(e.min.z-v.z)*M),r>p||f>o)||((f>r||r!==r)&&(r=f),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,r,o,c){const u=this.origin,f=this.direction,p=f.x,m=f.y,g=f.z,M=e.x-u.x,v=e.y-u.y,E=e.z-u.z,w=t.x-u.x,C=t.y-u.y,y=t.z-u.z,S=r.x-u.x,P=r.y-u.y,O=r.z-u.z,L=Math.abs(p),U=Math.abs(m),N=Math.abs(g);let x,R,V,k,Y,Z,G,re,se,de,$,j;if(L>=U&&L>=N?(V=p,Z=M,se=w,j=S,p>=0?(x=m,R=g,k=v,Y=E,G=C,re=y,de=P,$=O):(x=g,R=m,k=E,Y=v,G=y,re=C,de=O,$=P)):U>=N?(V=m,Z=v,se=C,j=P,m>=0?(x=g,R=p,k=E,Y=M,G=y,re=w,de=O,$=S):(x=p,R=g,k=M,Y=E,G=w,re=y,de=S,$=O)):(V=g,Z=E,se=y,j=O,g>=0?(x=p,R=m,k=M,Y=v,G=w,re=C,de=S,$=P):(x=m,R=p,k=v,Y=M,G=C,re=w,de=P,$=S)),V===0)return null;const q=x/V,K=R/V,F=1/V,J=k-q*Z,Ie=Y-K*Z,ne=G-q*se,me=re-K*se,Me=de-q*j,De=$-K*j,xe=Me*me-De*ne,ke=J*De-Ie*Me,vt=ne*Ie-me*J;if(o){if(xe<0||ke<0||vt<0)return null}else if((xe<0||ke<0||vt<0)&&(xe>0||ke>0||vt>0))return null;const Je=xe+ke+vt;if(Je===0)return null;const wt=F*(xe*Z+ke*se+vt*j);return(Je>0?wt<0:wt>0)?null:this.at(wt/Je,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class p_ extends Js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=dg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mm=new $t,Jr=new Fg,ml=new $l,Em=new le,gl=new le,xl=new le,vl=new le,wm=new le,Tm=new le,Am=new le,_l=new xt,yl=new xt,Sl=new xt,ld=new jt,Ml=new jt,bm=new le,El=new le;class En extends Qn{constructor(e=new ci,t=new p_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){const o=this.geometry,c=o.attributes[e],u=o.morphAttributes[e],f=o.morphTargetsRelative;r.fromBufferAttribute(c,t);const p=this.morphTargetInfluences;if(u&&p){Ml.setScalar(0);for(let m=0,g=u.length;m<g;m++){const M=p[m];M!==0&&(ld.fromBufferAttribute(u[m],t),f?Ml.addScaledVector(ld,M):Ml.addScaledVector(ld.sub(r),M))}r.add(Ml)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ml.copy(r.boundingSphere),ml.applyMatrix4(c),Jr.copy(e.ray).recast(e.near),!(ml.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(ml,Em)===null||Jr.origin.distanceToSquared(Em)>(e.far-e.near)**2))&&(Mm.copy(c).invert(),Jr.copy(e.ray).applyMatrix4(Mm),!(r.boundingBox!==null&&Jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,r){let o;const c=this.geometry,u=this.material,f=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,M=c.attributes.normal,v=c.groups,E=c.drawRange;if(f!==null)if(Array.isArray(u))for(let w=0,C=v.length;w<C;w++){const y=v[w],S=u[y.materialIndex],P=Math.max(y.start,E.start),O=Math.min(f.count,Math.min(y.start+y.count,E.start+E.count));for(let L=P,U=O;L<U;L+=3){const N=f.getX(L),x=f.getX(L+1),R=f.getX(L+2);o=wl(this,S,e,r,m,g,M,N,x,R),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,E.start),C=Math.min(f.count,E.start+E.count);for(let y=w,S=C;y<S;y+=3){const P=f.getX(y),O=f.getX(y+1),L=f.getX(y+2);o=wl(this,u,e,r,m,g,M,P,O,L),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(u))for(let w=0,C=v.length;w<C;w++){const y=v[w],S=u[y.materialIndex],P=Math.max(y.start,E.start),O=Math.min(p.count,Math.min(y.start+y.count,E.start+E.count));for(let L=P,U=O;L<U;L+=3){const N=L,x=L+1,R=L+2;o=wl(this,S,e,r,m,g,M,N,x,R),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,E.start),C=Math.min(p.count,E.start+E.count);for(let y=w,S=C;y<S;y+=3){const P=y,O=y+1,L=y+2;o=wl(this,u,e,r,m,g,M,P,O,L),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function m_(s,e,t,r,o,c,u,f){let p;if(e.side===Xn?p=r.intersectTriangle(u,c,o,!0,f):p=r.intersectTriangle(o,c,u,e.side===es,f),p===null)return null;El.copy(f),El.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(El);return m<t.near||m>t.far?null:{distance:m,point:El.clone(),object:s}}function wl(s,e,t,r,o,c,u,f,p,m){s.getVertexAttribute("position",f,gl),s.getVertexAttribute("position",p,xl),s.getVertexAttribute("position",m,vl);const g=m_(s,e,t,r,gl,xl,vl,bm);if(g){const M=new le;Nr.getBarycoord(bm,gl,xl,vl,M),o&&(s.getVertexAttribute("uv",f,_l),s.getVertexAttribute("uv",p,yl),s.getVertexAttribute("uv",m,Sl),g.uv=new xt().addScaledVector(_l,M.x).addScaledVector(yl,M.y).addScaledVector(Sl,M.z)),c&&(s.getVertexAttribute("uv1",f,_l),s.getVertexAttribute("uv1",p,yl),s.getVertexAttribute("uv1",m,Sl),g.uv1=new xt().addScaledVector(_l,M.x).addScaledVector(yl,M.y).addScaledVector(Sl,M.z)),u&&(s.getVertexAttribute("normal",f,wm),s.getVertexAttribute("normal",p,Tm),s.getVertexAttribute("normal",m,Am),g.normal=new le().addScaledVector(wm,M.x).addScaledVector(Tm,M.y).addScaledVector(Am,M.z),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const v={a:f,b:p,c:m,normal:new le,materialIndex:0};Nr.getNormal(gl,xl,vl,v.normal),g.face=v,g.barycoord=M}return g}class g_ extends On{constructor(e=null,t=1,r=1,o,c,u,f,p,m=rn,g=rn,M,v){super(null,u,f,p,m,g,o,c,M,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qr=new $l,x_=new xt(.5,.5),Tl=new le;class Ka{constructor(e=new Rr,t=new Rr,r=new Rr,o=new Rr,c=new Rr,u=new Rr){this.planes=[e,t,r,o,c,u]}set(e,t,r,o,c,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(c),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Mi,r=!1){const o=this.planes,c=e.elements,u=c[0],f=c[1],p=c[2],m=c[3],g=c[4],M=c[5],v=c[6],E=c[7],w=c[8],C=c[9],y=c[10],S=c[11],P=c[12],O=c[13],L=c[14],U=c[15];if(o[0].setComponents(m-u,E-g,S-w,U-P).normalize(),o[1].setComponents(m+u,E+g,S+w,U+P).normalize(),o[2].setComponents(m+f,E+M,S+C,U+O).normalize(),o[3].setComponents(m-f,E-M,S-C,U-O).normalize(),r)o[4].setComponents(p,v,y,L).normalize(),o[5].setComponents(m-p,E-v,S-y,U-L).normalize();else if(o[4].setComponents(m-p,E-v,S-y,U-L).normalize(),t===Mi)o[5].setComponents(m+p,E+v,S+y,U+L).normalize();else if(t===$a)o[5].setComponents(p,v,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const t=x_.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(t[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Tl.x=o.normal.x>0?e.max.x:e.min.x,Tl.y=o.normal.y>0?e.max.y:e.min.y,Tl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Rm=new $t;class vf{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const c=t[o];Rm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r[o]===void 0&&(r[o]=new Ka),r[o].setFromProjectionMatrix(Rm,c.coordinateSystem,c.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Ka),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new vf().copy(this)}}class Ug extends Js{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cm=new $t,rf=new Fg,Al=new $l,bl=new le;class v_ extends Qn{constructor(e=new ci,t=new Ug){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,c=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Al.copy(r.boundingSphere),Al.applyMatrix4(o),Al.radius+=c,e.ray.intersectsSphere(Al)===!1)return;Cm.copy(o).invert(),rf.copy(e.ray).applyMatrix4(Cm);const f=c/o.getMaxScaleOnAxis(),p=f*f,m=r.index,M=r.attributes.position;if(m!==null){const v=Math.max(0,u.start),E=Math.min(m.count,u.start+u.count);for(let w=v,C=E;w<C;w++){const y=m.getX(w);bl.fromBufferAttribute(M,y),Nm(bl,y,p,o,e,t,this)}}else{const v=Math.max(0,u.start),E=Math.min(M.count,u.start+u.count);for(let w=v,C=E;w<C;w++)bl.fromBufferAttribute(M,w),Nm(bl,w,p,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}}function Nm(s,e,t,r,o,c,u){const f=rf.distanceSqToPoint(s);if(f<t){const p=new le;rf.closestPointToPoint(s,p),p.applyMatrix4(r);const m=o.ray.origin.distanceTo(p);if(m<o.near||m>o.far)return;c.push({distance:m,distanceToRay:Math.sqrt(f),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Og extends On{constructor(e=[],t=Lr,r,o,c,u,f,p,m,g){super(e,t,r,o,c,u,f,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ys extends On{constructor(e,t,r=Oi,o,c,u,f=rn,p=rn,m,g=rr,M=1){if(g!==rr&&g!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:M};super(v,o,c,u,f,p,g,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bg extends Ys{constructor(e,t=Oi,r=Lr,o,c,u=rn,f=rn,p,m=rr){const g={width:e,height:e,depth:1},M=[g,g,g,g,g,g];super(e,e,t,r,o,c,u,f,p,m),this.image=M,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class kg extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dr extends ci{constructor(e=1,t=1,r=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:c,depthSegments:u};const f=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const p=[],m=[],g=[],M=[];let v=0,E=0;w("z","y","x",-1,-1,r,t,e,u,c,0),w("z","y","x",1,-1,r,t,-e,u,c,1),w("x","z","y",1,1,e,r,t,o,u,2),w("x","z","y",1,-1,e,r,-t,o,u,3),w("x","y","z",1,-1,e,t,r,o,c,4),w("x","y","z",-1,-1,e,t,-r,o,c,5),this.setIndex(p),this.setAttribute("position",new yn(m,3)),this.setAttribute("normal",new yn(g,3)),this.setAttribute("uv",new yn(M,2));function w(C,y,S,P,O,L,U,N,x,R,V){const k=L/x,Y=U/R,Z=L/2,G=U/2,re=N/2,se=x+1,de=R+1;let $=0,j=0;const q=new le;for(let K=0;K<de;K++){const F=K*Y-G;for(let J=0;J<se;J++){const Ie=J*k-Z;q[C]=Ie*P,q[y]=F*O,q[S]=re,m.push(q.x,q.y,q.z),q[C]=0,q[y]=0,q[S]=N>0?1:-1,g.push(q.x,q.y,q.z),M.push(J/x),M.push(1-K/R),$+=1}}for(let K=0;K<R;K++)for(let F=0;F<x;F++){const J=v+F+se*K,Ie=v+F+se*(K+1),ne=v+(F+1)+se*(K+1),me=v+(F+1)+se*K;p.push(J,Ie,me),p.push(Ie,ne,me),j+=6}f.addGroup(E,j,V),E+=j,v+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xl extends ci{constructor(e=1,t=1,r=1,o=32,c=1,u=!1,f=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:f,thetaLength:p};const m=this;o=Math.floor(o),c=Math.floor(c);const g=[],M=[],v=[],E=[];let w=0;const C=[],y=r/2;let S=0;P(),u===!1&&(e>0&&O(!0),t>0&&O(!1)),this.setIndex(g),this.setAttribute("position",new yn(M,3)),this.setAttribute("normal",new yn(v,3)),this.setAttribute("uv",new yn(E,2));function P(){const L=new le,U=new le;let N=0;const x=(t-e)/r;for(let R=0;R<=c;R++){const V=[],k=R/c,Y=k*(t-e)+e;for(let Z=0;Z<=o;Z++){const G=Z/o,re=G*p+f,se=Math.sin(re),de=Math.cos(re);U.x=Y*se,U.y=-k*r+y,U.z=Y*de,M.push(U.x,U.y,U.z),L.set(se,x,de).normalize(),v.push(L.x,L.y,L.z),E.push(G,1-k),V.push(w++)}C.push(V)}for(let R=0;R<o;R++)for(let V=0;V<c;V++){const k=C[V][R],Y=C[V+1][R],Z=C[V+1][R+1],G=C[V][R+1];(e>0||V!==0)&&(g.push(k,Y,G),N+=3),(t>0||V!==c-1)&&(g.push(Y,Z,G),N+=3)}m.addGroup(S,N,0),S+=N}function O(L){const U=w,N=new xt,x=new le;let R=0;const V=L===!0?e:t,k=L===!0?1:-1;for(let Z=1;Z<=o;Z++)M.push(0,y*k,0),v.push(0,k,0),E.push(.5,.5),w++;const Y=w;for(let Z=0;Z<=o;Z++){const re=Z/o*p+f,se=Math.cos(re),de=Math.sin(re);x.x=V*de,x.y=y*k,x.z=V*se,M.push(x.x,x.y,x.z),v.push(0,k,0),N.x=se*.5+.5,N.y=de*.5*k+.5,E.push(N.x,N.y),w++}for(let Z=0;Z<o;Z++){const G=U+Z,re=Y+Z;L===!0?g.push(re,re+1,G):g.push(re+1,re,G),R+=3}m.addGroup(S,R,L===!0?1:2),S+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kl extends ci{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const c=e/2,u=t/2,f=Math.floor(r),p=Math.floor(o),m=f+1,g=p+1,M=e/f,v=t/p,E=[],w=[],C=[],y=[];for(let S=0;S<g;S++){const P=S*v-u;for(let O=0;O<m;O++){const L=O*M-c;w.push(L,-P,0),C.push(0,0,1),y.push(O/f),y.push(1-S/p)}}for(let S=0;S<p;S++)for(let P=0;P<f;P++){const O=P+m*S,L=P+m*(S+1),U=P+1+m*(S+1),N=P+1+m*S;E.push(O,L,N),E.push(L,U,N)}this.setIndex(E),this.setAttribute("position",new yn(w,3)),this.setAttribute("normal",new yn(C,3)),this.setAttribute("uv",new yn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kl(e.width,e.height,e.widthSegments,e.heightSegments)}}class _f extends ci{constructor(e=1,t=32,r=16,o=0,c=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:c,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const p=Math.min(u+f,Math.PI);let m=0;const g=[],M=new le,v=new le,E=[],w=[],C=[],y=[];for(let S=0;S<=r;S++){const P=[],O=S/r,L=u+O*f,U=e*Math.cos(L),N=Math.sqrt(e*e-U*U);let x=0;S===0&&u===0?x=.5/t:S===r&&p===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){const V=R/t,k=o+V*c;M.x=-N*Math.cos(k),M.y=U,M.z=N*Math.sin(k),w.push(M.x,M.y,M.z),v.copy(M).normalize(),C.push(v.x,v.y,v.z),y.push(V+x,1-O),P.push(m++)}g.push(P)}for(let S=0;S<r;S++)for(let P=0;P<t;P++){const O=g[S][P+1],L=g[S][P],U=g[S+1][P],N=g[S+1][P+1];(S!==0||u>0)&&E.push(O,L,N),(S!==r-1||p<Math.PI)&&E.push(L,U,N)}this.setIndex(E),this.setAttribute("position",new yn(w,3)),this.setAttribute("normal",new yn(C,3)),this.setAttribute("uv",new yn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _f(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yf extends ci{constructor(e=1,t=.4,r=12,o=48,c=Math.PI*2,u=0,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:c,thetaStart:u,thetaLength:f},r=Math.floor(r),o=Math.floor(o);const p=[],m=[],g=[],M=[],v=new le,E=new le,w=new le;for(let C=0;C<=r;C++){const y=u+C/r*f;for(let S=0;S<=o;S++){const P=S/o*c;E.x=(e+t*Math.cos(y))*Math.cos(P),E.y=(e+t*Math.cos(y))*Math.sin(P),E.z=t*Math.sin(y),m.push(E.x,E.y,E.z),v.x=e*Math.cos(P),v.y=e*Math.sin(P),w.subVectors(E,v).normalize(),g.push(w.x,w.y,w.z),M.push(S/o),M.push(C/r)}}for(let C=1;C<=r;C++)for(let y=1;y<=o;y++){const S=(o+1)*C+y-1,P=(o+1)*(C-1)+y-1,O=(o+1)*(C-1)+y,L=(o+1)*C+y;p.push(S,P,L),p.push(P,O,L)}this.setIndex(p),this.setAttribute("position",new yn(m,3)),this.setAttribute("normal",new yn(g,3)),this.setAttribute("uv",new yn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function $s(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Pm(o))o.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Pm(o[0])){const c=[];for(let u=0,f=o.length;u<f;u++)c[u]=o[u].clone();e[t][r]=c}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Un(s){const e={};for(let t=0;t<s.length;t++){const r=$s(s[t]);for(const o in r)e[o]=r[o]}return e}function Pm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function __(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const y_={clone:$s,merge:Un};var S_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class is extends Js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S_,this.fragmentShader=M_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=__(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new Et().setHex(o.value);break;case"v2":this.uniforms[r].value=new xt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new le().fromArray(o.value);break;case"v4":this.uniforms[r].value=new jt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new ct().fromArray(o.value);break;case"m4":this.uniforms[r].value=new $t().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class E_ extends is{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ar extends Js{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class w_ extends Js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class T_ extends Js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Sf extends Qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const cd=new $t,Dm=new le,Lm=new le;class Hg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dm),Lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(cd,e.coordinateSystem,e.reversedDepth);const c=this._frameExtents,u=o?o.z/c.x:1,f=o?o.w/c.y:1,p=o?o.x/c.x:0,m=o?o.y/c.y:0;e.coordinateSystem===$a||e.reversedDepth?t.set(.5*u,0,0,.5*u+p,0,.5*f,0,.5*f+m,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+p,0,.5*f,0,.5*f+m,0,0,.5,.5,0,0,0,1),t.multiply(cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Rl=new le,Cl=new Zs,Di=new le;class Gg extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rl,Cl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){const o=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Rl,Cl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Di.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const br=new le,Im=new xt,Fm=new xt;class li extends Gg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ku*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tf*2*Math.atan(Math.tan(ku*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Im,Fm),t.subVectors(Fm,Im)}setViewOffset(e,t,r,o,c,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ku*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,m=u.fullHeight;c+=u.offsetX*o/p,t-=u.offsetY*r/m,o*=u.width/p,r*=u.height/m}const f=this.filmOffset;f!==0&&(c+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class A_ extends Hg{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}}class ud extends Sf{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new A_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Vg extends Gg{constructor(e=-1,t=1,r=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,u=r+e,f=o+t,p=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,u=c+m*this.view.width,f-=g*this.view.offsetY,p=f-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,f,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class b_ extends Hg{constructor(){super(new Vg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class R_ extends Sf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.target=new Qn,this.shadow=new b_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class C_ extends Sf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const zs=-90,Hs=1;class Mf extends Qn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(zs,Hs,e,t);o.layers=this.layers,this.add(o);const c=new li(zs,Hs,e,t);c.layers=this.layers,this.add(c);const u=new li(zs,Hs,e,t);u.layers=this.layers,this.add(u);const f=new li(zs,Hs,e,t);f.layers=this.layers,this.add(f);const p=new li(zs,Hs,e,t);p.layers=this.layers,this.add(p);const m=new li(zs,Hs,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,c,u,f,p]=t;for(const m of t)this.remove(m);if(e===Mi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===$a)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,f,p,m,g]=this.children,M=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,1,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(r,4,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),r.texture.mipmapsAutoUpdate=C,e.setRenderTarget(r,5,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(M,v,E),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class N_ extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class P_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ot("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Um(s,e,t,r){const o=D_(r);switch(t){case Eg:return s*e;case Tg:return s*e/o.components*o.byteLength;case ff:return s*e/o.components*o.byteLength;case ns:return s*e*2/o.components*o.byteLength;case hf:return s*e*2/o.components*o.byteLength;case wg:return s*e*3/o.components*o.byteLength;case Fi:return s*e*4/o.components*o.byteLength;case pf:return s*e*4/o.components*o.byteLength;case Fl:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Td:case bd:return Math.max(s,16)*Math.max(e,8)/4;case wd:case Ad:return Math.max(s,8)*Math.max(e,8)/2;case Rd:case Cd:case Pd:case Dd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nd:case zl:case Ld:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Id:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Od:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Hd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Yd:case $d:case Kd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zd:case Jd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Hl:case Qd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D_(s){switch(s){case Jn:case _g:return{byteLength:1,components:1};case Ya:case yg:case Bi:return{byteLength:2,components:1};case uf:case df:return{byteLength:2,components:4};case Oi:case cf:case Si:return{byteLength:4,components:1};case Sg:case Mg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:of}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=of);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wg(){let s=null,e=!1,t=null,r=null;function o(c,u){r=s.requestAnimationFrame(o),t(c,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){t=c},setContext:function(c){s=c}}}function L_(s){const e=new WeakMap;function t(p,m){const g=p.array,M=p.usage,v=g.byteLength,E=s.createBuffer();s.bindBuffer(m,E),s.bufferData(m,g,M),p.onUploadCallback();let w;if(g instanceof Float32Array)w=s.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)w=s.HALF_FLOAT;else if(g instanceof Uint16Array)w=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)w=s.SHORT;else if(g instanceof Uint32Array)w=s.UNSIGNED_INT;else if(g instanceof Int32Array)w=s.INT;else if(g instanceof Int8Array)w=s.BYTE;else if(g instanceof Uint8Array)w=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)w=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:E,type:w,bytesPerElement:g.BYTES_PER_ELEMENT,version:p.version,size:v}}function r(p,m,g){const M=m.array,v=m.updateRanges;if(s.bindBuffer(g,p),v.length===0)s.bufferSubData(g,0,M);else{v.sort(o);let E=0;for(let w=1;w<v.length;w++){const C=v[E],y=v[w];y.start<=C.start+C.count+1?C.count=Math.max(C.count,y.start+y.count-C.start):(++E,v[E]=y)}v.length=E+1;for(let w=0,C=v.length;w<C;w++){const y=v[w];s.bufferSubData(g,y.start*M.BYTES_PER_ELEMENT,M,y.start,y.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(p,m){return p.start-m.start}function c(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function u(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(s.deleteBuffer(m.buffer),e.delete(p))}function f(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const M=e.get(p);(!M||M.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const g=e.get(p);if(g===void 0)e.set(p,t(p,m));else if(g.version<p.version){if(g.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,p,m),g.version=p.version}}return{get:c,remove:u,update:f}}var I_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F_=`#ifdef USE_ALPHAHASH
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
#endif`,U_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,H_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G_=`#ifdef USE_BATCHING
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
#endif`,V_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q_=`#ifdef USE_IRIDESCENCE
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
#endif`,Y_=`#ifdef USE_BUMPMAP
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,iy=`#define PI 3.141592653589793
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
} // validated`,ry=`vec3 transformedNormal = objectNormal;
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
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ty=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,Py=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Dy=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vy=`#if defined( USE_POINTS_UV )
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
#endif`,Wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nS=`#ifdef USE_NORMALMAP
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
#endif`,iS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vS=`float getShadowMask() {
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
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,SS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MS=`#ifdef USE_SKINNING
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
#endif`,ES=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bS=`#ifdef USE_TRANSMISSION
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
#endif`,RS=`#ifdef USE_TRANSMISSION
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IS=`uniform sampler2D t2D;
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
}`,FS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,US=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kS=`#include <common>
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
}`,zS=`#if DEPTH_PACKING == 3200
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
}`,HS=`#define DISTANCE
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
}`,GS=`#define DISTANCE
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
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XS=`uniform float scale;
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
}`,jS=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,YS=`uniform vec3 diffuse;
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
}`,$S=`#define LAMBERT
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
}`,KS=`#define LAMBERT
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
}`,ZS=`#define MATCAP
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
}`,JS=`#define MATCAP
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
}`,QS=`#define NORMAL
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
}`,eM=`#define NORMAL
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
}`,tM=`#define PHONG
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
}`,nM=`#define PHONG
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
}`,iM=`#define STANDARD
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
}`,rM=`#define STANDARD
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
}`,sM=`#define TOON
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
}`,aM=`#define TOON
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
}`,oM=`uniform float size;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 color;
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
}`,dM=`uniform float rotation;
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
}`,fM=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:I_,alphahash_pars_fragment:F_,alphamap_fragment:U_,alphamap_pars_fragment:O_,alphatest_fragment:B_,alphatest_pars_fragment:k_,aomap_fragment:z_,aomap_pars_fragment:H_,batching_pars_vertex:G_,batching_vertex:V_,begin_vertex:W_,beginnormal_vertex:X_,bsdfs:j_,iridescence_fragment:q_,bumpmap_pars_fragment:Y_,clipping_planes_fragment:$_,clipping_planes_pars_fragment:K_,clipping_planes_pars_vertex:Z_,clipping_planes_vertex:J_,color_fragment:Q_,color_pars_fragment:ey,color_pars_vertex:ty,color_vertex:ny,common:iy,defaultnormal_vertex:ry,displacementmap_pars_vertex:sy,displacementmap_vertex:ay,emissivemap_fragment:oy,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:uy,envmap_fragment:dy,envmap_common_pars_fragment:fy,envmap_pars_fragment:hy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ty,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:xy,fog_fragment:vy,fog_pars_fragment:_y,gradientmap_pars_fragment:yy,lightmap_pars_fragment:Sy,lights_lambert_fragment:My,lights_lambert_pars_fragment:Ey,lights_pars_begin:wy,lights_toon_fragment:Ay,lights_toon_pars_fragment:by,lights_phong_fragment:Ry,lights_phong_pars_fragment:Cy,lights_physical_fragment:Ny,lights_physical_pars_fragment:Py,lights_fragment_begin:Dy,lights_fragment_maps:Ly,lights_fragment_end:Iy,lightprobes_pars_fragment:Fy,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:Oy,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:ky,map_fragment:zy,map_pars_fragment:Hy,map_particle_fragment:Gy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Wy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:jy,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:$y,morphtarget_vertex:Ky,normal_fragment_begin:Zy,normal_fragment_maps:Jy,normal_pars_fragment:Qy,normal_pars_vertex:eS,normal_vertex:tS,normalmap_pars_fragment:nS,clearcoat_normal_fragment_begin:iS,clearcoat_normal_fragment_maps:rS,clearcoat_pars_fragment:sS,iridescence_pars_fragment:aS,opaque_fragment:oS,packing:lS,premultiplied_alpha_fragment:cS,project_vertex:uS,dithering_fragment:dS,dithering_pars_fragment:fS,roughnessmap_fragment:hS,roughnessmap_pars_fragment:pS,shadowmap_pars_fragment:mS,shadowmap_pars_vertex:gS,shadowmap_vertex:xS,shadowmask_pars_fragment:vS,skinbase_vertex:_S,skinning_pars_vertex:yS,skinning_vertex:SS,skinnormal_vertex:MS,specularmap_fragment:ES,specularmap_pars_fragment:wS,tonemapping_fragment:TS,tonemapping_pars_fragment:AS,transmission_fragment:bS,transmission_pars_fragment:RS,uv_pars_fragment:CS,uv_pars_vertex:NS,uv_vertex:PS,worldpos_vertex:DS,background_vert:LS,background_frag:IS,backgroundCube_vert:FS,backgroundCube_frag:US,cube_vert:OS,cube_frag:BS,depth_vert:kS,depth_frag:zS,distance_vert:HS,distance_frag:GS,equirect_vert:VS,equirect_frag:WS,linedashed_vert:XS,linedashed_frag:jS,meshbasic_vert:qS,meshbasic_frag:YS,meshlambert_vert:$S,meshlambert_frag:KS,meshmatcap_vert:ZS,meshmatcap_frag:JS,meshnormal_vert:QS,meshnormal_frag:eM,meshphong_vert:tM,meshphong_frag:nM,meshphysical_vert:iM,meshphysical_frag:rM,meshtoon_vert:sM,meshtoon_frag:aM,points_vert:oM,points_frag:lM,shadow_vert:cM,shadow_frag:uM,sprite_vert:dM,sprite_frag:fM};class Ef extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Og(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Dr(5,5,5),c=new is({name:"CubemapFromEquirect",uniforms:$s(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Xn,blending:Vs});c.uniforms.tEquirect.value=t;const u=new En(o,c),f=t.minFilter;return t.minFilter===js&&(t.minFilter=Wn),new Mf(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(c)}}class Xg{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mf(1,10,null),this._boxMesh=new En(new Dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Lr||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){const o=this._boxMesh,c=this._cubeCamera;o.material=r,c.renderTarget=e,c.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),c.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function jl(s,e,t){return new Ef(s,{minFilter:js,generateMipmaps:e,type:Bi,colorSpace:Gl,depthBuffer:t})}function Qs(s,e,t){return new is({name:s,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Xn,blending:Vs,depthTest:!1,depthWrite:!1})}function Om(s){return Qs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bm(s){return Qs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const hM=256,km=256,pM=512;class mM{constructor(e){this._cubeMapGenerator=new Xg(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){const o=t*9-1,c=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(nf(6/c),16),hM),f=Math.min(2*u,km),p=2/f,m=2/u,g=Math.max(Math.sqrt(Math.max(c*c-m*m/3-p*p/6,0)),.25*m);r!==null&&r.width!==u&&(r.dispose(),r=null),r===null&&(r=jl(u,!1,!1),r.texture.minFilter=Wn);const M=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gM());const v=this._blurMaterial.uniforms;return v.envMap.value=M.texture,v.falloff.value=-.5/(g*g),v.level.value=Math.log2(M.width/f),v.sourceSize.value=f,v.radius.value=u>16?Math.ceil(4*g/p):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Lr||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,c=Math.min(Math.max(nf(o),km),pM);return this._sourceTarget!==null&&this._sourceTarget.width!==c&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(c,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function gM(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Be={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ii={basic:{uniforms:Un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Un([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Un([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Et(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Un([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Un([Be.points,Be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Un([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Un([Be.common,Be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Un([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Un([Be.sprite,Be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Un([Be.common,Be.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Un([Be.lights,Be.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ii.physical={uniforms:Un([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Nl={r:0,b:0,g:0},xM=new $t,jg=new ct;jg.set(-1,0,0,0,1,0,0,0,1);function vM(s,e,t,r,o,c){const u=new Et(0);let f=o===!0?0:1,p,m,g=null,M=0,v=null,E=new WeakMap,w=null;function C(U){let N=U.isScene===!0?U.background:null;if(N&&N.isTexture){const x=N.mapping;(x===Lr||x===ts||x===Ll||x===Il)&&U.backgroundBlurriness>0&&N.isPMREMTexture===!1?N=y(U):N=e.get(N)}return N}function y(U){const N=U.background;let x=E.get(U);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},E.set(U,x));const R=U.backgroundBlurriness;if(x.texture!==N||x.version!==N.pmremVersion||x.blurriness!==R){const V=N.image;if(!(V&&(N.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;w===null&&(w=new mM(s)),x.renderTarget=w.fromTexture(N,R,x.renderTarget),x.texture!==N&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),N.addEventListener("dispose",x.onTextureDispose),x.texture=N),x.version=N.pmremVersion,x.blurriness=R}return x.renderTarget.texture}function S(U){let N=!1;const x=C(U);x===null?O(u,f):x&&x.isColor&&(O(x,1),N=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,c):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,c),(s.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function P(U,N){const x=C(N);x&&x.isCubeTexture?(m===void 0&&(m=new En(new Dr(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:$s(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(R,V,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=x,m.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(xM.makeRotationFromEuler(N.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(jg),m.material.toneMapped=Mt.getTransfer(x.colorSpace)!==It,(g!==x||M!==x.version||v!==s.toneMapping)&&(m.material.needsUpdate=!0,g=x,M=x.version,v=s.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null)):x&&x.isTexture&&(p===void 0&&(p=new En(new Kl(2,2),new is({name:"BackgroundMaterial",uniforms:$s(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=x,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Mt.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0&&x.updateMatrix(),p.material.uniforms.uvTransform.value.copy(x.matrix),(g!==x||M!==x.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,g=x,M=x.version,v=s.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function O(U,N){U.getRGB(Nl,zg(s)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,N,c)}function L(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),E=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return u},setClearColor:function(U,N=1){u.set(U),f=N,O(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(U){f=U,O(u,f)},render:S,addToRenderList:P,dispose:L}}function _M(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let c=o,u=!1;function f(Y,Z,G,re,se){let de=!1;const $=M(Y,re,G,Z);c!==$&&(c=$,m(c.object)),de=E(Y,re,G,se),de&&w(Y,re,G,se),se!==null&&e.update(se,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,L(Y,Z,G,re),se!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function p(){return s.createVertexArray()}function m(Y){return s.bindVertexArray(Y)}function g(Y){return s.deleteVertexArray(Y)}function M(Y,Z,G,re){const se=re.wireframe===!0;let de=r[Z.id];de===void 0&&(de={},r[Z.id]=de);const $=Y.isInstancedMesh===!0?Y.id:0;let j=de[$];j===void 0&&(j={},de[$]=j);let q=j[G.id];q===void 0&&(q={},j[G.id]=q);let K=q[se];return K===void 0&&(K=v(p()),q[se]=K),K}function v(Y){const Z=[],G=[],re=[];for(let se=0;se<t;se++)Z[se]=0,G[se]=0,re[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:G,attributeDivisors:re,object:Y,attributes:{},index:null}}function E(Y,Z,G,re){const se=c.attributes,de=Z.attributes;let $=0;const j=G.getAttributes();for(const q in j)if(j[q].location>=0){const F=se[q];let J=de[q];if(J===void 0&&(q==="instanceMatrix"&&Y.instanceMatrix&&(J=Y.instanceMatrix),q==="instanceColor"&&Y.instanceColor&&(J=Y.instanceColor)),F===void 0||F.attribute!==J||J&&F.data!==J.data)return!0;$++}return c.attributesNum!==$||c.index!==re}function w(Y,Z,G,re){const se={},de=Z.attributes;let $=0;const j=G.getAttributes();for(const q in j)if(j[q].location>=0){let F=de[q];F===void 0&&(q==="instanceMatrix"&&Y.instanceMatrix&&(F=Y.instanceMatrix),q==="instanceColor"&&Y.instanceColor&&(F=Y.instanceColor));const J={};J.attribute=F,F&&F.data&&(J.data=F.data),se[q]=J,$++}c.attributes=se,c.attributesNum=$,c.index=re}function C(){const Y=c.newAttributes;for(let Z=0,G=Y.length;Z<G;Z++)Y[Z]=0}function y(Y){S(Y,0)}function S(Y,Z){const G=c.newAttributes,re=c.enabledAttributes,se=c.attributeDivisors;G[Y]=1,re[Y]===0&&(s.enableVertexAttribArray(Y),re[Y]=1),se[Y]!==Z&&(s.vertexAttribDivisor(Y,Z),se[Y]=Z)}function P(){const Y=c.newAttributes,Z=c.enabledAttributes;for(let G=0,re=Z.length;G<re;G++)Z[G]!==Y[G]&&(s.disableVertexAttribArray(G),Z[G]=0)}function O(Y,Z,G,re,se,de,$){$===!0?s.vertexAttribIPointer(Y,Z,G,se,de):s.vertexAttribPointer(Y,Z,G,re,se,de)}function L(Y,Z,G,re){C();const se=re.attributes,de=G.getAttributes(),$=Z.defaultAttributeValues;for(const j in de){const q=de[j];if(q.location>=0){let K=se[j];if(K===void 0&&(j==="instanceMatrix"&&Y.instanceMatrix&&(K=Y.instanceMatrix),j==="instanceColor"&&Y.instanceColor&&(K=Y.instanceColor)),K!==void 0){const F=K.normalized,J=K.itemSize,Ie=e.get(K);if(Ie===void 0)continue;const ne=Ie.buffer,me=Ie.type,Me=Ie.bytesPerElement,De=me===s.INT||me===s.UNSIGNED_INT||K.gpuType===cf;if(K.isInterleavedBufferAttribute){const xe=K.data,ke=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,vt=K.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Je=0;Je<q.locationSize;Je++)S(q.location+Je,xe.meshPerAttribute);Y.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Je=0;Je<q.locationSize;Je++)y(q.location+Je);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Je=0;Je<q.locationSize;Je++)O(q.location+Je,J/q.locationSize,me,F,ke*Me,(vt+J/q.locationSize*Je)*Me,De)}else{if(K.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)S(q.location+xe,K.meshPerAttribute);Y.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xe=0;xe<q.locationSize;xe++)y(q.location+xe);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let xe=0;xe<q.locationSize;xe++)O(q.location+xe,J/q.locationSize,me,F,J*Me,J/q.locationSize*xe*Me,De)}}else if($!==void 0){const F=$[j];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(q.location,F);break;case 3:s.vertexAttrib3fv(q.location,F);break;case 4:s.vertexAttrib4fv(q.location,F);break;default:s.vertexAttrib1fv(q.location,F)}}}}P()}function U(){V();for(const Y in r){const Z=r[Y];for(const G in Z){const re=Z[G];for(const se in re){const de=re[se];for(const $ in de)g(de[$].object),delete de[$];delete re[se]}}delete r[Y]}}function N(Y){if(r[Y.id]===void 0)return;const Z=r[Y.id];for(const G in Z){const re=Z[G];for(const se in re){const de=re[se];for(const $ in de)g(de[$].object),delete de[$];delete re[se]}}delete r[Y.id]}function x(Y){for(const Z in r){const G=r[Z];for(const re in G){const se=G[re];if(se[Y.id]===void 0)continue;const de=se[Y.id];for(const $ in de)g(de[$].object),delete de[$];delete se[Y.id]}}}function R(Y){for(const Z in r){const G=r[Z],re=Y.isInstancedMesh===!0?Y.id:0,se=G[re];if(se!==void 0){for(const de in se){const $=se[de];for(const j in $)g($[j].object),delete $[j];delete se[de]}delete G[re],Object.keys(G).length===0&&delete r[Z]}}}function V(){k(),u=!0,c!==o&&(c=o,m(c.object))}function k(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:V,resetDefaultState:k,dispose:U,releaseStatesOfGeometry:N,releaseStatesOfObject:R,releaseStatesOfProgram:x,initAttributes:C,enableAttribute:y,disableUnusedAttributes:P}}function yM(s,e,t){let r;function o(p){r=p}function c(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,g){g!==0&&(s.drawArraysInstanced(r,p,m,g),t.update(m,r,g))}function f(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,g);let v=0;for(let E=0;E<g;E++)v+=m[E];t.update(v,r,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function SM(s,e,t,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(x){return!(x!==Fi&&r.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(x){const R=x===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Jn&&x!==Si&&!R&&r.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function p(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const g=p(m);g!==m&&(ot("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const M=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&M===!1;t.reversedDepthBuffer===!0&&M===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&M===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),O=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=s.getParameter(s.MAX_SAMPLES),N=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:M,maxTextures:E,maxVertexTextures:w,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:P,maxVaryings:O,maxFragmentUniforms:L,maxSamples:U,samples:N}}function MM(s){const e=this;let t=null,r=0,o=!1,c=!1;const u=new Rr,f=new ct,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(M,v){const E=M.length!==0||v||r!==0||o;return o=v,r=M.length,E},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(M,v){t=g(M,v,0)},this.setState=function(M,v,E){const w=M.clippingPlanes,C=M.clipIntersection,y=M.clipShadows,S=s.get(M);if(!o||w===null||w.length===0||c&&!y)c?g(null):m();else{const P=c?0:r,O=P*4;let L=S.clippingState||null;p.value=L,L=g(w,v,O,E);for(let U=0;U!==O;++U)L[U]=t[U];S.clippingState=L,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function m(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(M,v,E,w){const C=M!==null?M.length:0;let y=null;if(C!==0){if(y=p.value,w!==!0||y===null){const S=E+C*4,P=v.matrixWorldInverse;f.getNormalMatrix(P),(y===null||y.length<S)&&(y=new Float32Array(S));for(let O=0,L=E;O!==C;++O,L+=4)u.copy(M[O]).applyMatrix4(P,f),u.normal.toArray(y,L),y[L+3]=u.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}const zm=256,EM=3,wM=20,qg=256,Yg=16,TM=3,AM=new le,bM=new Et;class ql{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xg(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,c={}){const{size:u=256,position:f=AM}=c,p=this._renderer;this._setSize(u);const m=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const M=p.autoClear,v=p.autoClearColor,E=p.autoClearDepth,w=p.autoClearStencil,C=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,C===null&&(e.background=p.getClearColor(bM));const y=new Mf(r,o,g);return y.position.copy(f),y.update(p,e),p.autoClear=M,p.autoClearColor=v,p.autoClearDepth=E,p.autoClearStencil=w,e.background=C,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zm,nf(e))}_fromTexture(e,t){e.mapping===Lr||e.mapping===ts?this._setSize(e.image.length===0?zm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=jl(e,!1,!1),r=Math.log2(e)-EM;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=jl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=RM(),this._integrationMaterial=CM());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(t/Yg);for(let u=0;u<=r;u++){const f=ql.lodToRoughness(u,r);if(u>r-TM)c.roughness.value=f,this._cubeMapGenerator.render(e,u,this._integrationMaterial);else{const p=f>0?Math.log2(t)+.5*Math.log2(6/(qg*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=p,this._cubeMapGenerator.render(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=NM());const r=this._blurMaterial,o=r.uniforms,c=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=c.texture,this._cubeMapGenerator.render(e,0,r),o.envMap.value=e.texture,this._cubeMapGenerator.render(c,0,r)}}function RM(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qg}u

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
	`)}function CM(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yg}},`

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
	`)}function NM(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wM}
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
	`)}function PM(s){let e=new WeakMap,t=new WeakMap,r=null;function o(v,E=!1){return v==null?null:E?u(v):c(v)}function c(v){if(v&&v.isTexture){const E=v.mapping;if(E===Ll||E===Il)if(e.has(v)){const w=e.get(v).texture;return f(w,v.mapping)}else{const w=v.image;if(w&&w.height>0){const C=new Ef(w.height);return C.fromEquirectangularTexture(s,v),e.set(v,C),v.addEventListener("dispose",m),f(C.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,w=E===Ll||E===Il,C=E===Lr||E===ts;if(w||C){let y=t.get(v);const S=y!==void 0?y.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==S)return r===null&&(r=new ql(s)),y=w?r.fromEquirectangular(v,y):r.fromCubemap(v,y),y.texture.pmremVersion=v.pmremVersion,t.set(v,y),y.texture;if(y!==void 0)return y.texture;{const P=v.image;return w&&P&&P.height>0||C&&P&&p(P)?(r===null&&(r=new ql(s)),y=w?r.fromEquirectangular(v):r.fromCubemap(v),y.texture.pmremVersion=v.pmremVersion,t.set(v,y),v.addEventListener("dispose",g),y.texture):null}}}return v}function f(v,E){return E===Ll?v.mapping=Lr:E===Il&&(v.mapping=ts),v}function p(v){let E=0;const w=6;for(let C=0;C<w;C++)v[C]!==void 0&&E++;return E===w}function m(v){const E=v.target;E.removeEventListener("dispose",m);const w=e.get(E);w!==void 0&&(e.delete(E),w.dispose())}function g(v){const E=v.target;E.removeEventListener("dispose",g);const w=t.get(E);w!==void 0&&(t.delete(E),w.dispose())}function M(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:M}}function DM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&tr("WebGLRenderer: "+r+" extension not supported."),o}}}function LM(s,e,t,r){const o={},c=new WeakMap,u=new FinalizationRegistry(w=>delete o[w]);function f(w){p(w.target)}function p(w){w.index!==null&&e.remove(w.index);for(const y in w.attributes)e.remove(w.attributes[y]);w.removeEventListener("dispose",f),delete o[w.id],u.unregister(w);const C=c.get(w);C&&(e.remove(C),c.delete(w)),r.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function m(w,C){return o[C.id]!==void 0||(C.addEventListener("dispose",f),o[C.id]=new WeakRef(C),u.register(C,C.id,C),t.memory.geometries++),C}function g(w){const C=w.attributes;for(const y in C)e.update(C[y],s.ARRAY_BUFFER)}function M(w){const C=w.index,y=w.attributes.position;let S=0;if(y===void 0)return;const P=C!==null?C.count:y.count-1,O=y.count>=65535?Ig:Lg,L=new O(Math.ceil(P/3)*6,1),U=L.array;if(C!==null){const x=C.array;S=C.version;for(let R=0,V=0;R<P;R+=3){const k=x[R+0],Y=x[R+1],Z=x[R+2];U[V++]=k,U[V++]=Y,U[V++]=Y,U[V++]=Z,U[V++]=Z,U[V++]=k}}else{S=y.version;for(let x=0,R=0;x<P;x+=3){const V=x+0,k=x+1,Y=x+2;U[R++]=V,U[R++]=k,U[R++]=k,U[R++]=Y,U[R++]=Y,U[R++]=V}}L.version=S;const N=c.get(w);N&&e.remove(N),c.set(w,L)}function v(w){const C=c.get(w);if(C){const y=w.index;y!==null&&C.version<y.version&&M(w)}else M(w);return c.get(w)}function E(){for(const w in o){const C=o[w].deref();C!==void 0&&p(C)}}return{get:m,update:g,getWireframeAttribute:v,dispose:E}}function IM(s,e,t){let r;function o(M){r=M}let c,u;function f(M){c=M.type,u=M.bytesPerElement}function p(M,v){s.drawElements(r,v,c,M*u),t.update(v,r,1)}function m(M,v,E){E!==0&&(s.drawElementsInstanced(r,v,c,M*u,E),t.update(v,r,E))}function g(M,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,c,M,0,E);let C=0;for(let y=0;y<E;y++)C+=v[y];t.update(C,r,1)}this.setMode=o,this.setIndex=f,this.render=p,this.renderInstances=m,this.renderMultiDraw=g}function FM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(c/3);break;case s.LINES:t.lines+=f*(c/2);break;case s.LINE_STRIP:t.lines+=f*(c-1);break;case s.LINE_LOOP:t.lines+=f*c;break;case s.POINTS:t.points+=f*c;break;default:Dt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function UM(s,e,t){const r=new WeakMap,o=new jt;function c(u,f,p){const m=u.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,M=g!==void 0?g.length:0;let v=r.get(f);if(v===void 0||v.count!==M){let k=function(){R.dispose(),r.delete(f),f.removeEventListener("dispose",k)};var E=k;v!==void 0&&v.texture.dispose();const w=f.morphAttributes.position!==void 0,C=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],P=f.morphAttributes.normal||[],O=f.morphAttributes.color||[];let L=0;w===!0&&(L=1),C===!0&&(L=2),y===!0&&(L=3);let U=f.attributes.position.count*L,N=1;U>e.maxTextureSize&&(N=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const x=new Float32Array(U*N*4*M),R=new Ng(x,U,N,M);R.type=Si,R.needsUpdate=!0;const V=L*4;for(let Y=0;Y<M;Y++){const Z=S[Y],G=P[Y],re=O[Y],se=U*N*4*Y;for(let de=0;de<Z.count;de++){const $=de*V;w===!0&&(o.fromBufferAttribute(Z,de),x[se+$+0]=o.x,x[se+$+1]=o.y,x[se+$+2]=o.z,x[se+$+3]=0),C===!0&&(o.fromBufferAttribute(G,de),x[se+$+4]=o.x,x[se+$+5]=o.y,x[se+$+6]=o.z,x[se+$+7]=0),y===!0&&(o.fromBufferAttribute(re,de),x[se+$+8]=o.x,x[se+$+9]=o.y,x[se+$+10]=o.z,x[se+$+11]=re.itemSize===4?o.w:1)}}v={count:M,texture:R,size:new xt(U,N)},r.set(f,v),f.addEventListener("dispose",k)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let w=0;for(let y=0;y<m.length;y++)w+=m[y];const C=f.morphTargetsRelative?1:1-w;p.getUniforms().setValue(s,"morphTargetBaseInfluence",C),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:c}}function OM(s,e,t,r,o){let c=new WeakMap;function u(m){const g=o.render.frame,M=m.geometry,v=e.get(m,M);if(c.get(v)!==g&&(e.update(v),c.set(v,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),c.get(m)!==g&&(t.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,s.ARRAY_BUFFER),c.set(m,g))),m.isSkinnedMesh){const E=m.skeleton;c.get(E)!==g&&(E.update(),c.set(E,g))}return v}function f(){c=new WeakMap}function p(m){const g=m.target;g.removeEventListener("dispose",p),r.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:u,dispose:f}}const BM={[fg]:"LINEAR_TONE_MAPPING",[hg]:"REINHARD_TONE_MAPPING",[pg]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[gg]:"AGX_TONE_MAPPING",[xg]:"NEUTRAL_TONE_MAPPING",[mg]:"CUSTOM_TONE_MAPPING"};function kM(s,e,t,r,o,c){const u=new Ui(e,t,{type:s,depthBuffer:o,stencilBuffer:c,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,p=null,m=null;const g=new ci;g.setAttribute("position",new yn([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new yn([0,2,0,0,2,0],2));const M=new E_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new En(g,M),E=new Vg(-1,1,1,-1,0,1);let w=null,C=null,y=!1,S,P=null,O=[],L=!1,U=performance.now();this.setSize=function(N,x){u.setSize(N,x),f!==null&&f.setSize(N,x),p!==null&&p.setSize(N,x);for(let R=0;R<O.length;R++){const V=O[R];V.setSize&&V.setSize(N,x)}},this.setEffects=function(N){O=N,L=O.length>0&&O[0].isRenderPass===!0;const x=u.width,R=u.height;O.length>0&&f===null&&(f=new Ui(x,R,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),p=new Ui(x,R,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));const V=o===!0&&O.some(k=>k.needsDepthTexture===!0);V!==(u.depthTexture!==null)&&(V===!0&&m===null&&(m=new Ys(x,R),c===!0&&(m.format=Qi,m.type=qs)),u.dispose(),u.depthTexture=V?m:null,u.resolveDepthBuffer=V,u.storeMultisampledDepthBuffer=V);for(let k=0;k<O.length;k++){const Y=O[k];Y.setSize&&Y.setSize(x,R),V&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(m)}},this.begin=function(N,x){if(y||N.toneMapping===nr&&O.length===0)return!1;if(P=x,x!==null){const R=x.width,V=x.height;(u.width!==R||u.height!==V)&&this.setSize(R,V)}return L===!1&&N.setRenderTarget(u),S=N.toneMapping,N.toneMapping=nr,!0},this.hasRenderPass=function(){return L},this.end=function(N){N.toneMapping=S,y=!0;const x=performance.now(),R=(x-U)/1e3;U=x;let V=u,k=f;for(let Y=0;Y<O.length;Y++){const Z=O[Y];Z.enabled!==!1&&(Z.render(N,k,V,R),Z.needsSwap!==!1&&(V=k,k=k===f?p:f))}if(w!==N.outputColorSpace||C!==N.toneMapping){w=N.outputColorSpace,C=N.toneMapping,M.defines={},Mt.getTransfer(w)===It&&(M.defines.SRGB_TRANSFER="");const Y=BM[C];Y&&(M.defines[Y]=""),M.needsUpdate=!0}M.uniforms.tDiffuse.value=V.texture,N.setRenderTarget(P),N.render(v,E),P=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),g.dispose(),M.dispose()}}const $g=new On,Kg=new Ys(1,1),Zg=new Bg(1),Jg=new Ng,Qg=new Jv,e0=new Og,Hm=[],Gm=[],Vm=new Float32Array(16),Wm=new Float32Array(9),Xm=new Float32Array(4);function ea(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let c=Hm[o];if(c===void 0&&(c=new Float32Array(o),Hm[o]=c),e!==0){r.toArray(c,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(c,f)}return c}function pn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function mn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Zl(s,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function zM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function HM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2fv(this.addr,e),mn(t,e)}}function GM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;s.uniform3fv(this.addr,e),mn(t,e)}}function VM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4fv(this.addr,e),mn(t,e)}}function WM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Xm.set(r),s.uniformMatrix2fv(this.addr,!1,Xm),mn(t,r)}}function XM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Wm.set(r),s.uniformMatrix3fv(this.addr,!1,Wm),mn(t,r)}}function jM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Vm.set(r),s.uniformMatrix4fv(this.addr,!1,Vm),mn(t,r)}}function qM(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function YM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2iv(this.addr,e),mn(t,e)}}function $M(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3iv(this.addr,e),mn(t,e)}}function KM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4iv(this.addr,e),mn(t,e)}}function ZM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function JM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2uiv(this.addr,e),mn(t,e)}}function QM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3uiv(this.addr,e),mn(t,e)}}function eE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4uiv(this.addr,e),mn(t,e)}}function Jl(s){return s.version===0&&(s.compareFunction=Rg,s.needsUpdate=!0),s}function tE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?c=Jl(Kg):c=$g,t.setTexture2D(e||c,o)}function nE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Qg,o)}function iE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_CUBE_SHADOW?c=Jl(Zg):c=e0,t.setTextureCube(e||c,o)}function rE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Jg,o)}function sE(s){switch(s){case 5126:return zM;case 35664:return HM;case 35665:return GM;case 35666:return VM;case 35674:return WM;case 35675:return XM;case 35676:return jM;case 5124:case 35670:return qM;case 35667:case 35671:return YM;case 35668:case 35672:return $M;case 35669:case 35673:return KM;case 5125:return ZM;case 36294:return JM;case 36295:return QM;case 36296:return eE;case 35678:case 36198:case 36298:case 36306:case 35682:return tE;case 35679:case 36299:case 36307:return nE;case 35680:case 36300:case 36308:case 36293:return iE;case 36289:case 36303:case 36311:case 36292:return rE}}function aE(s,e){s.uniform1fv(this.addr,e)}function oE(s,e){const t=ea(e,this.size,2);s.uniform2fv(this.addr,t)}function lE(s,e){const t=ea(e,this.size,3);s.uniform3fv(this.addr,t)}function cE(s,e){const t=ea(e,this.size,4);s.uniform4fv(this.addr,t)}function uE(s,e){const t=ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dE(s,e){const t=ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fE(s,e){const t=ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function hE(s,e){s.uniform1iv(this.addr,e)}function pE(s,e){s.uniform2iv(this.addr,e)}function mE(s,e){s.uniform3iv(this.addr,e)}function gE(s,e){s.uniform4iv(this.addr,e)}function xE(s,e){s.uniform1uiv(this.addr,e)}function vE(s,e){s.uniform2uiv(this.addr,e)}function _E(s,e){s.uniform3uiv(this.addr,e)}function yE(s,e){s.uniform4uiv(this.addr,e)}function SE(s,e,t){const r=this.cache,o=e.length,c=Zl(t,o);pn(r,c)||(s.uniform1iv(this.addr,c),mn(r,c));let u;this.type===s.SAMPLER_2D_SHADOW?u=Jl(Kg):u=$g;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,c[f])}function ME(s,e,t){const r=this.cache,o=e.length,c=Zl(t,o);pn(r,c)||(s.uniform1iv(this.addr,c),mn(r,c));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Qg,c[u])}function EE(s,e,t){const r=this.cache,o=e.length,c=Zl(t,o);pn(r,c)||(s.uniform1iv(this.addr,c),mn(r,c));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=Jl(Zg):u=e0;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,c[f])}function wE(s,e,t){const r=this.cache,o=e.length,c=Zl(t,o);pn(r,c)||(s.uniform1iv(this.addr,c),mn(r,c));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Jg,c[u])}function TE(s){switch(s){case 5126:return aE;case 35664:return oE;case 35665:return lE;case 35666:return cE;case 35674:return uE;case 35675:return dE;case 35676:return fE;case 5124:case 35670:return hE;case 35667:case 35671:return pE;case 35668:case 35672:return mE;case 35669:case 35673:return gE;case 5125:return xE;case 36294:return vE;case 36295:return _E;case 36296:return yE;case 35678:case 36198:case 36298:case 36306:case 35682:return SE;case 35679:case 36299:case 36307:return ME;case 35680:case 36300:case 36308:case 36293:return EE;case 36289:case 36303:case 36311:case 36292:return wE}}class AE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=sE(t.type)}}class bE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TE(t.type)}}class RE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const f=o[c];f.setValue(e,t[f.id],r)}}}const dd=/(\w+)(\])?(\[|\.)?/g;function jm(s,e){s.seq.push(e),s.map[e.id]=e}function CE(s,e,t){const r=s.name,o=r.length;for(dd.lastIndex=0;;){const c=dd.exec(r),u=dd.lastIndex;let f=c[1];const p=c[2]==="]",m=c[3];if(p&&(f=f|0),m===void 0||m==="["&&u+2===o){jm(t,m===void 0?new AE(f,s,e):new bE(f,s,e));break}else{let M=t.map[f];M===void 0&&(M=new RE(f),jm(t,M)),t=M}}}class kl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(t,u),p=e.getUniformLocation(t,f.name);CE(f,p,this)}const o=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(e,t,r,o){const c=this.map[t];c!==void 0&&c.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let c=0,u=t.length;c!==u;++c){const f=t[c],p=r[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function qm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const NE=37297;let PE=0;function DE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,t.length);for(let u=o;u<c;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}const Ym=new ct;function LE(s){Mt._getMatrix(Ym,Mt.workingColorSpace,s);const e=`mat3( ${Ym.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(s)){case Vl:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $m(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+c+`

`+DE(s.getShaderSource(e),f)}else return c}function IE(s,e){const t=LE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const FE={[fg]:"Linear",[hg]:"Reinhard",[pg]:"Cineon",[lf]:"ACESFilmic",[gg]:"AgX",[xg]:"Neutral",[mg]:"Custom"};function UE(s,e){const t=FE[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pl=new le;function OE(){Mt.getLuminanceCoefficients(Pl);const s=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function kE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function zE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),u=c.name;let f=1;c.type===s.FLOAT_MAT2&&(f=2),c.type===s.FLOAT_MAT3&&(f=3),c.type===s.FLOAT_MAT4&&(f=4),t[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function Xa(s){return s!==""}function Km(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const HE=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(s){return s.replace(HE,GE)}function GE(s,e){const t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sf(t)}const VE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jm(s){return s.replace(VE,WE)}function WE(s,e,t,r){let o="";for(let c=parseInt(e);c<parseInt(t);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Qm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const XE={[Dl]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function jE(s){return XE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qE={[ts]:"ENVMAP_MODE_REFRACTION"};function YE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":qE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $E={[dg]:"ENVMAP_BLENDING_MULTIPLY",[Rv]:"ENVMAP_BLENDING_MIX",[Cv]:"ENVMAP_BLENDING_ADD"};function KE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":$E[s.combine]||"ENVMAP_BLENDING_NONE"}function ZE(s,e,t,r){const o=s.getContext(),c=t.defines;let u=t.vertexShader,f=t.fragmentShader;const p=jE(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=YE(t),M=KE(t),v=BE(t),E=kE(c),w=o.createProgram();let C,y,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Xa).join(`
`),C.length>0&&(C+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Xa).join(`
`),y.length>0&&(y+=`
`)):(C=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),y=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMap?"#define "+M:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?pt.tonemapping_pars_fragment:"",t.toneMapping!==nr?UE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,IE("linearToOutputTexel",t.outputColorSpace),OE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),u=sf(u),u=Km(u,t),u=Zm(u,t),f=sf(f),f=Km(f,t),f=Zm(f,t),u=Jm(u),f=Jm(f),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,C=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,y=["#define varying in",t.glslVersion===lm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=S+C+u,O=S+y+f,L=qm(o,o.VERTEX_SHADER,P),U=qm(o,o.FRAGMENT_SHADER,O);o.attachShader(w,L),o.attachShader(w,U),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function N(k){if(s.debug.checkShaderErrors){const Y=o.getProgramInfoLog(w)||"",Z=o.getShaderInfoLog(L)||"",G=o.getShaderInfoLog(U)||"",re=Y.trim(),se=Z.trim(),de=G.trim();let $=!0,j=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,L,U);else{const q=$m(o,L,"vertex"),K=$m(o,U,"fragment");Dt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+re+`
`+q+`
`+K)}else re!==""?ot("WebGLProgram: Program Info Log:",re):(se===""||de==="")&&(j=!1);j&&(k.diagnostics={runnable:$,programLog:re,vertexShader:{log:se,prefix:C},fragmentShader:{log:de,prefix:y}})}o.deleteShader(L),o.deleteShader(U),x=new kl(o,w),R=zE(o,w)}let x;this.getUniforms=function(){return x===void 0&&N(this),x};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=o.getProgramParameter(w,NE)),V},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=L,this.fragmentShader=U,this}let JE=0;class QE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new e1(e),t.set(e,r)),r}}class e1{constructor(e){this.id=JE++,this.code=e,this.usedTimes=0}}function t1(s){return s===ns||s===zl||s===Hl}function n1(s,e,t,r,o,c){const u=new Pg,f=new QE,p=new Set,m=[],g=new Map,M=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(x){return p.add(x),x===0?"uv":`uv${x}`}function w(x,R,V,k,Y,Z){const G=k.fog,re=Y.geometry,se=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,de=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||se,de),j=v[x.type];let q=r.precision;x.precision!==null&&(q=r.getMaxPrecision(x.precision),q!==x.precision&&ot("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));const K=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,F=K!==void 0?K.length:0;let J=0;re.morphAttributes.position!==void 0&&(J=1),re.morphAttributes.normal!==void 0&&(J=2),re.morphAttributes.color!==void 0&&(J=3);let Ie,ne,me,Me;if(j){const Ue=Ii[j];Ie=Ue.vertexShader,ne=Ue.fragmentShader}else{Ie=x.vertexShader,ne=x.fragmentShader;const Ue=f.getVertexShaderStage(x),at=f.getFragmentShaderStage(x);f.update(x,Ue,at),me=Ue.id,Me=at.id}const De=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),ke=Y.isInstancedMesh===!0,vt=Y.isBatchedMesh===!0,Je=!!x.map,wt=!!x.matcap,bt=!!$,ut=bt&&$.isPMREMTexture===!0,mt=!!x.aoMap,dt=!!x.lightMap,Bt=!!x.bumpMap&&x.wireframe===!1,Nt=!!x.normalMap,kt=!!x.displacementMap,_t=!!x.emissiveMap,Kt=!!x.metalnessMap,ln=!!x.roughnessMap,Dn=x.anisotropy>0,W=x.clearcoat>0,Ln=x.diffuseRoughness>0,Ot=x.dispersion>0,Ft=x.retroreflectivity>0,Re=x.iridescence>0,Qt=x.sheen>0,Qe=x.transmission>0,rt=Dn&&!!x.anisotropyMap,D=W&&!!x.clearcoatMap,A=W&&!!x.clearcoatNormalMap,ee=W&&!!x.clearcoatRoughnessMap,_e=Ln&&!!x.diffuseRoughnessMap,pe=Re&&!!x.iridescenceMap,be=Re&&!!x.iridescenceThicknessMap,Ce=Qt&&!!x.sheenColorMap,fe=Qt&&!!x.sheenRoughnessMap,he=!!x.specularMap,Te=!!x.specularColorMap,ze=!!x.specularIntensityMap,B=Qe&&!!x.transmissionMap,ue=Qe&&!!x.thicknessMap,ve=!!x.gradientMap,we=!!x.alphaMap,Le=x.alphaTest>0,Fe=!!x.alphaHash,tt=!!x.extensions;let ge=nr;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ge=s.toneMapping);const lt=ut?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ve={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:ne,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:vt,batchingColor:vt&&Y._colorsTexture!==null,instancing:ke,instancingColor:ke&&Y.instanceColor!==null,instancingMorph:ke&&Y.morphTexture!==null,outputColorSpace:De===null?s.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Je,matcap:wt,envMap:bt,envMapMode:bt&&$.mapping,envMapPMREM:ut,envMapMaxLod:ut?lt.length-1:null,envMapSize:ut?lt[0].width:null,aoMap:mt,lightMap:dt,bumpMap:Bt,normalMap:Nt,displacementMap:kt,emissiveMap:_t,normalMapObjectSpace:Nt&&x.normalMapType===Dv,normalMapTangentSpace:Nt&&x.normalMapType===ef,packedNormalMap:Nt&&x.normalMapType===ef&&t1(x.normalMap.format),metalnessMap:Kt,roughnessMap:ln,anisotropy:Dn,anisotropyMap:rt,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:Ln,diffuseRoughnessMap:_e,dispersion:Ot,retroreflection:Ft,iridescence:Re,iridescenceMap:pe,iridescenceThicknessMap:be,sheen:Qt,sheenColorMap:Ce,sheenRoughnessMap:fe,specularMap:he,specularColorMap:Te,specularIntensityMap:ze,transmission:Qe,transmissionMap:B,thicknessMap:ue,gradientMap:ve,opaque:x.transparent===!1&&x.blending===ja&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Le,alphaHash:Fe,combine:x.combine,mapUv:Je&&E(x.map.channel),aoMapUv:mt&&E(x.aoMap.channel),lightMapUv:dt&&E(x.lightMap.channel),bumpMapUv:Bt&&E(x.bumpMap.channel),normalMapUv:Nt&&E(x.normalMap.channel),displacementMapUv:kt&&E(x.displacementMap.channel),emissiveMapUv:_t&&E(x.emissiveMap.channel),metalnessMapUv:Kt&&E(x.metalnessMap.channel),roughnessMapUv:ln&&E(x.roughnessMap.channel),anisotropyMapUv:rt&&E(x.anisotropyMap.channel),clearcoatMapUv:D&&E(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&E(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&E(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&E(x.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&E(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&E(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&E(x.sheenColorMap.channel),sheenRoughnessMapUv:fe&&E(x.sheenRoughnessMap.channel),specularMapUv:he&&E(x.specularMap.channel),specularColorMapUv:Te&&E(x.specularColorMap.channel),specularIntensityMapUv:ze&&E(x.specularIntensityMap.channel),transmissionMapUv:B&&E(x.transmissionMap.channel),thicknessMapUv:ue&&E(x.thicknessMap.channel),alphaMapUv:we&&E(x.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Nt||Dn),vertexNormals:!!re.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!re.attributes.uv&&(Je||we),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||re.attributes.normal===void 0&&Nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:M,reversedDepthBuffer:xe,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:re.attributes.position!==void 0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:J,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&V.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:Je&&x.map.isVideoTexture===!0&&Mt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:_t&&x.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ji,flipSided:x.side===Xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=p.has(1),Ve.vertexUv2s=p.has(2),Ve.vertexUv3s=p.has(3),p.clear(),Ve}function C(x){const R=[];if(x.shaderID?R.push(x.shaderID):(R.push(x.customVertexShaderID),R.push(x.customFragmentShaderID)),x.defines!==void 0)for(const V in x.defines)R.push(V),R.push(x.defines[V]);return x.isRawShaderMaterial===!1&&(y(R,x),S(R,x)),R.push(x.customProgramCacheKey),R.join()}function y(x,R){x.push(R.precision),x.push(R.outputColorSpace),x.push(R.envMapMode),x.push(R.envMapPMREM),x.push(R.envMapMaxLod),x.push(R.envMapSize),x.push(R.mapUv),x.push(R.alphaMapUv),x.push(R.lightMapUv),x.push(R.aoMapUv),x.push(R.bumpMapUv),x.push(R.normalMapUv),x.push(R.displacementMapUv),x.push(R.emissiveMapUv),x.push(R.metalnessMapUv),x.push(R.roughnessMapUv),x.push(R.anisotropyMapUv),x.push(R.clearcoatMapUv),x.push(R.clearcoatNormalMapUv),x.push(R.clearcoatRoughnessMapUv),x.push(R.diffuseRoughnessMapUv),x.push(R.iridescenceMapUv),x.push(R.iridescenceThicknessMapUv),x.push(R.sheenColorMapUv),x.push(R.sheenRoughnessMapUv),x.push(R.specularMapUv),x.push(R.specularColorMapUv),x.push(R.specularIntensityMapUv),x.push(R.transmissionMapUv),x.push(R.thicknessMapUv),x.push(R.combine),x.push(R.fogExp2),x.push(R.sizeAttenuation),x.push(R.morphTargetsCount),x.push(R.numSunLights),x.push(R.numDirLights),x.push(R.numPointLights),x.push(R.numSpotLights),x.push(R.numSpotLightMaps),x.push(R.numHemiLights),x.push(R.numRectAreaLights),x.push(R.numSunLightShadows),x.push(R.numDirLightShadows),x.push(R.numPointLightShadows),x.push(R.numSpotLightShadows),x.push(R.numSpotLightShadowsWithMaps),x.push(R.numLightProbeGrids),x.push(R.shadowMapType),x.push(R.toneMapping),x.push(R.numClippingPlanes),x.push(R.numClipIntersection),x.push(R.depthPacking)}function S(x,R){u.disableAll(),R.instancing&&u.enable(0),R.instancingColor&&u.enable(1),R.instancingMorph&&u.enable(2),R.matcap&&u.enable(3),R.envMap&&u.enable(4),R.normalMapObjectSpace&&u.enable(5),R.normalMapTangentSpace&&u.enable(6),R.clearcoat&&u.enable(7),R.iridescence&&u.enable(8),R.alphaTest&&u.enable(9),R.vertexColors&&u.enable(10),R.vertexAlphas&&u.enable(11),R.vertexUv1s&&u.enable(12),R.vertexUv2s&&u.enable(13),R.vertexUv3s&&u.enable(14),R.vertexTangents&&u.enable(15),R.anisotropy&&u.enable(16),R.alphaHash&&u.enable(17),R.batching&&u.enable(18),R.dispersion&&u.enable(19),R.retroreflection&&u.enable(24),R.diffuseRoughness&&u.enable(25),R.batchingColor&&u.enable(20),R.gradientMap&&u.enable(21),R.packedNormalMap&&u.enable(22),R.vertexNormals&&u.enable(23),x.push(u.mask),u.disableAll(),R.fog&&u.enable(0),R.useFog&&u.enable(1),R.flatShading&&u.enable(2),R.logarithmicDepthBuffer&&u.enable(3),R.reversedDepthBuffer&&u.enable(4),R.skinning&&u.enable(5),R.morphTargets&&u.enable(6),R.morphNormals&&u.enable(7),R.morphColors&&u.enable(8),R.premultipliedAlpha&&u.enable(9),R.shadowMapEnabled&&u.enable(10),R.doubleSided&&u.enable(11),R.flipSided&&u.enable(12),R.useDepthPacking&&u.enable(13),R.dithering&&u.enable(14),R.transmission&&u.enable(15),R.sheen&&u.enable(16),R.opaque&&u.enable(17),R.pointsUvs&&u.enable(18),R.decodeVideoTexture&&u.enable(19),R.decodeVideoTextureEmissive&&u.enable(20),R.alphaToCoverage&&u.enable(21),R.numLightProbeGrids>0&&u.enable(22),R.hasPositionAttribute&&u.enable(23),x.push(u.mask)}function P(x){const R=v[x.type];let V;if(R){const k=Ii[R];V=y_.clone(k.uniforms)}else V=x.uniforms;return V}function O(x,R){let V=g.get(R);return V!==void 0?++V.usedTimes:(V=new ZE(s,R,x,o),m.push(V),g.set(R,V)),V}function L(x){if(--x.usedTimes===0){const R=m.indexOf(x);m[R]=m[m.length-1],m.pop(),g.delete(x.cacheKey),x.destroy()}}function U(x){f.remove(x)}function N(){f.dispose()}return{getParameters:w,getProgramCacheKey:C,getUniforms:P,acquireProgram:O,releaseProgram:L,releaseShaderCache:U,programs:m,dispose:N}}function i1(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function o(u,f,p){s.get(u)[f]=p}function c(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:c}}function r1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function eg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function tg(){const s=[];let e=0;const t=[],r=[],o=[];function c(){e=0,t.length=0,r.length=0,o.length=0}function u(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function f(v,E,w,C,y,S){let P=s[e];return P===void 0?(P={id:v.id,object:v,geometry:E,material:w,materialVariant:u(v),groupOrder:C,renderOrder:v.renderOrder,z:y,group:S},s[e]=P):(P.id=v.id,P.object=v,P.geometry=E,P.material=w,P.materialVariant=u(v),P.groupOrder=C,P.renderOrder=v.renderOrder,P.z=y,P.group=S),e++,P}function p(v,E,w,C,y,S,P){P.reversedDepth===!0&&(y=-y);const O=f(v,E,w,C,y,S);w.transmission>0?r.push(O):w.transparent===!0?o.push(O):t.push(O)}function m(v,E,w,C,y,S){const P=f(v,E,w,C,y,S);w.transmission>0?r.unshift(P):w.transparent===!0?o.unshift(P):t.unshift(P)}function g(v,E){t.length>1&&t.sort(v||r1),r.length>1&&r.sort(E||eg),o.length>1&&o.sort(E||eg)}function M(){for(let v=e,E=s.length;v<E;v++){const w=s[v];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:r,transparent:o,init:c,push:p,unshift:m,finish:M,sort:g}}function s1(){let s=new WeakMap;function e(r,o){const c=s.get(r);let u;return c===void 0?(u=new tg,s.set(r,[u])):o>=c.length?(u=new tg,c.push(u)):u=c[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function a1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new Et};break;case"SpotLight":t={position:new le,direction:new le,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new le,halfWidth:new le,halfHeight:new le};break}return s[e.id]=t,t}}}function o1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let l1=0;function c1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function u1(s){const e=new a1,t=o1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new le,c=new $t,u=new $t;function f(m){let g=0,M=0,v=0,E=0,w=0,C=0,y=0,S=0,P=0,O=0,L=0,U=0,N=0,x=0,R=0,V=0;m.sort(c1);for(let Y=0,Z=m.length;Y<Z;Y++){const G=m[Y],re=G.color,se=G.intensity,de=G.distance;let $=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===ns?$=G.shadow.map.texture:$=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)g+=re.r*se,M+=re.g*se,v+=re.b*se;else if(G.isSunLight){const j=e.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const q=G.shadow,K=t.get(G);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[w]=K,r.sunShadowMap[w]=$;const F=q.getViewportCount();for(let J=0;J<F;J++)r.sunShadowMatrix[C+J]=q.getMatrix(J),r.sunShadowCascade[C+J]=q._cascadeData[J];C+=F,w++}r.sun[E]=j,E++}else if(G.isDirectionalLight){const j=e.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const q=G.shadow,K=t.get(G);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,r.directionalShadow[y]=K,r.directionalShadowMap[y]=$,r.directionalShadowMatrix[y]=G.shadow.matrix,U++}r.directional[y]=j,y++}else if(G.isSpotLight){const j=e.get(G);j.position.setFromMatrixPosition(G.matrixWorld),j.color.copy(re).multiplyScalar(se),j.distance=de,j.coneCos=Math.cos(G.angle),j.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),j.decay=G.decay,r.spot[P]=j;const q=G.shadow;if(G.map&&(r.spotLightMap[R]=G.map,R++,q.updateMatrices(G),G.castShadow&&V++),r.spotLightMatrix[P]=q.matrix,G.castShadow){const K=t.get(G);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,r.spotShadow[P]=K,r.spotShadowMap[P]=$,x++}P++}else if(G.isRectAreaLight){const j=e.get(G);j.color.copy(re).multiplyScalar(se),j.halfWidth.set(G.width*.5,0,0),j.halfHeight.set(0,G.height*.5,0),r.rectArea[O]=j,O++}else if(G.isPointLight){const j=e.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),j.distance=G.distance,j.decay=G.decay,G.castShadow){const q=G.shadow,K=t.get(G);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,r.pointShadow[S]=K,r.pointShadowMap[S]=$,r.pointShadowMatrix[S]=G.shadow.matrix,N++}r.point[S]=j,S++}else if(G.isHemisphereLight){const j=e.get(G);j.skyColor.copy(G.color).multiplyScalar(se),j.groundColor.copy(G.groundColor).multiplyScalar(se),r.hemi[L]=j,L++}}O>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=M,r.ambient[2]=v;const k=r.hash;(k.sunLength!==E||k.directionalLength!==y||k.pointLength!==S||k.spotLength!==P||k.rectAreaLength!==O||k.hemiLength!==L||k.numSunShadows!==w||k.numDirectionalShadows!==U||k.numPointShadows!==N||k.numSpotShadows!==x||k.numSpotMaps!==R)&&(r.sun.length=E,r.directional.length=y,r.spot.length=P,r.rectArea.length=O,r.point.length=S,r.hemi.length=L,r.sunShadow.length=w,r.sunShadowMap.length=w,r.sunShadowMatrix.length=C,r.sunShadowCascade.length=C,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.directionalShadowMatrix.length=U,r.pointShadow.length=N,r.pointShadowMap.length=N,r.pointShadowMatrix.length=N,r.spotShadow.length=x,r.spotShadowMap.length=x,r.spotLightMatrix.length=x+R-V,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=V,k.sunLength=E,k.directionalLength=y,k.pointLength=S,k.spotLength=P,k.rectAreaLength=O,k.hemiLength=L,k.numSunShadows=w,k.numDirectionalShadows=U,k.numPointShadows=N,k.numSpotShadows=x,k.numSpotMaps=R,r.version=l1++)}function p(m,g){let M=0,v=0,E=0,w=0,C=0,y=0;const S=g.matrixWorldInverse;for(let P=0,O=m.length;P<O;P++){const L=m[P];if(L.isSunLight){const U=r.sun[M];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(S),M++}else if(L.isDirectionalLight){const U=r.directional[v];U.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(S),v++}else if(L.isSpotLight){const U=r.spot[w];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(S),w++}else if(L.isRectAreaLight){const U=r.rectArea[C];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),u.identity(),c.copy(L.matrixWorld),c.premultiply(S),u.extractRotation(c),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),C++}else if(L.isPointLight){const U=r.point[E];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),E++}else if(L.isHemisphereLight){const U=r.hemi[y];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(S),y++}}}return{setup:f,setupView:p,state:r}}function ng(s){const e=new u1(s),t=[],r=[],o=[];function c(M){g.camera=M,t.length=0,r.length=0,o.length=0}function u(M){M.isLightProbeGrid?o.push(M):t.push(M)}function f(M){r.push(M)}function p(){e.setup(t),o.sort((M,v)=>M.priority-v.priority||M.id-v.id)}function m(M){e.setupView(t,M)}const g={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:g,setupLights:p,setupLightsView:m,pushLight:u,pushShadow:f}}function d1(s){let e=new WeakMap;function t(o,c=0){const u=e.get(o);let f;return u===void 0?(f=new ng(s),e.set(o,[f])):c>=u.length?(f=new ng(s),u.push(f)):f=u[c],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p1=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],m1=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],ig=new $t,Ga=new le,fd=new le;function g1(s,e,t){let r=new Ka;const o=new xt,c=new xt,u=new jt,f=new w_,p=new T_,m={},g=t.maxTextureSize,M={[es]:Xn,[Xn]:es,[Ji]:Ji},v=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:f1,fragmentShader:h1}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const w=new ci;w.setAttribute("position",new Pr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new En(w,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let S=this.type;this.render=function(N,x,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;this.type===cv&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dl);const V=s.getRenderTarget(),k=s.getActiveCubeFace(),Y=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(Vs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const G=S!==this.type;G&&x.traverse(function(re){re.material&&(Array.isArray(re.material)?re.material.forEach(se=>se.needsUpdate=!0):re.material.needsUpdate=!0)});for(let re=0,se=N.length;re<se;re++){const de=N[re],$=de.shadow;if($===void 0){ot("WebGLShadowMap:",de,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;o.copy($.mapSize);const j=$.getFrameExtents();o.multiply(j),c.copy($.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/j.x),o.x=c.x*j.x,$.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/j.y),o.y=c.y*j.y,$.mapSize.y=c.y));const q=s.state.buffers.depth.getReversed();if($.camera._reversedDepth=q,$.map===null||G===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Va){if(de.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Ui(o.x,o.y,{format:ns,type:Bi,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),$.map.texture.name=de.name+".shadowMap",$.map.depthTexture=new Ys(o.x,o.y,Si),$.map.depthTexture.name=de.name+".shadowMapDepth",$.map.depthTexture.format=rr,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn}else de.isPointLight?($.map=new Ef(o.x),$.map.depthTexture=new Bg(o.x,Oi)):($.map=new Ui(o.x,o.y),$.map.depthTexture=new Ys(o.x,o.y,Oi)),$.map.depthTexture.name=de.name+".shadowMap",$.map.depthTexture.format=rr,this.type===Dl?($.map.depthTexture.compareFunction=q?bg:Ag,$.map.depthTexture.minFilter=Wn,$.map.depthTexture.magFilter=Wn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==o.x||$.map.height!==o.y)&&$.map.setSize(o.x,o.y);const K=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();de.isPointLight!==!0&&$.updateMatrices(de,R);const F=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let J=0;J<K;J++){const Ie=$.getCamera(J);if(de.isPointLight){const ne=$.camera,me=$.matrix,Me=de.distance||ne.far;Me!==ne.far&&(ne.far=Me,ne.updateProjectionMatrix()),Ga.setFromMatrixPosition(de.matrixWorld),ne.position.copy(Ga),fd.copy(ne.position),fd.add(p1[J]),ne.up.copy(m1[J]),ne.lookAt(fd),ne.updateMatrixWorld(),me.makeTranslation(-Ga.x,-Ga.y,-Ga.z),ig.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),$._frustum.setFromProjectionMatrix(ig,ne.coordinateSystem,ne.reversedDepth)}if($.map.isWebGLCubeRenderTarget)s.setRenderTarget($.map,J),s.clear();else{J===0&&(s.setRenderTarget($.map),s.clear());const ne=$.getViewport(J);u.set(c.x*ne.x,c.y*ne.y,c.x*ne.z,c.y*ne.w),Z.viewport(u)}r=$.getFrustum(J),L(x,R,Ie,de,F,this.type)}$.isPointLightShadow!==!0&&this.type===Va&&P($,R),$.needsUpdate=!1}S=this.type,y.needsUpdate=!1,s.setRenderTarget(V,k,Y)};function P(N,x){const R=e.update(C);v.defines.VSM_SAMPLES!==N.blurSamples&&(v.defines.VSM_SAMPLES=N.blurSamples,E.defines.VSM_SAMPLES=N.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),N.mapPass===null?N.mapPass=new Ui(o.x,o.y,{format:ns,type:Bi}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),v.uniforms.shadow_pass.value=N.map.depthTexture,v.uniforms.resolution.value.set(N.map.width,N.map.height),v.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(x,null,R,v,C,null),E.uniforms.shadow_pass.value=N.mapPass.texture,E.uniforms.resolution.value.set(N.map.width,N.map.height),E.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(x,null,R,E,C,null)}function O(N,x,R,V){let k=null;const Y=R.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(Y!==void 0)k=Y;else if(k=R.isPointLight===!0?p:f,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const Z=k.uuid,G=x.uuid;let re=m[Z];re===void 0&&(re={},m[Z]=re);let se=re[G];se===void 0&&(se=k.clone(),re[G]=se,x.addEventListener("dispose",U)),k=se}if(k.visible=x.visible,k.wireframe=x.wireframe,V===Va?k.side=x.shadowSide!==null?x.shadowSide:x.side:k.side=x.shadowSide!==null?x.shadowSide:M[x.side],k.alphaMap=x.alphaMap,k.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,k.map=x.map,k.clipShadows=x.clipShadows,k.clippingPlanes=x.clippingPlanes,k.clipIntersection=x.clipIntersection,k.displacementMap=x.displacementMap,k.displacementScale=x.displacementScale,k.displacementBias=x.displacementBias,k.wireframeLinewidth=x.wireframeLinewidth,k.linewidth=x.linewidth,R.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const Z=s.properties.get(k);Z.light=R}return k}function L(N,x,R,V,k,Y){if(N.visible===!1)return;if(N.layers.test(k)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&Y===Va)&&(!N.frustumCulled||N.intersectsFrustum(r))){N.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,N.matrixWorld);const re=e.update(N),se=N.material;if(Array.isArray(se)){const de=re.groups;for(let $=0,j=de.length;$<j;$++){const q=de[$],K=se[q.materialIndex];if(K&&K.visible){const F=O(N,K,V,Y);N.onBeforeShadow(s,N,x,R,re,F,q),s.renderBufferDirect(R,null,re,F,N,q),N.onAfterShadow(s,N,x,R,re,F,q)}}}else if(se.visible){const de=O(N,se,V,Y);N.onBeforeShadow(s,N,x,R,re,de,null),s.renderBufferDirect(R,null,re,de,N,null),N.onAfterShadow(s,N,x,R,re,de,null)}}const G=N.children;for(let re=0,se=G.length;re<se;re++)L(G[re],x,R,V,k,Y)}function U(N){N.target.removeEventListener("dispose",U);for(const R in m){const V=m[R],k=N.target.uuid;k in V&&(V[k].dispose(),delete V[k])}}}function x1(s,e){function t(){let B=!1;const ue=new jt;let ve=null;const we=new jt(0,0,0,0);return{setMask:function(Le){ve!==Le&&!B&&(s.colorMask(Le,Le,Le,Le),ve=Le)},setLocked:function(Le){B=Le},setClear:function(Le,Fe,tt,ge,lt){lt===!0&&(Le*=ge,Fe*=ge,tt*=ge),ue.set(Le,Fe,tt,ge),we.equals(ue)===!1&&(s.clearColor(Le,Fe,tt,ge),we.copy(ue))},reset:function(){B=!1,ve=null,we.set(-1,0,0,0)}}}function r(){let B=!1,ue=!1,ve=null,we=null,Le=null;return{setReversed:function(Fe){if(ue!==Fe){const tt=e.get("EXT_clip_control");Fe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ue=Fe;const ge=Le;Le=null,this.setClear(ge)}},getReversed:function(){return ue},setTest:function(Fe){Fe?xe(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(Fe){ve!==Fe&&!B&&(s.depthMask(Fe),ve=Fe)},setFunc:function(Fe){if(ue&&(Fe=Vv[Fe]),we!==Fe){switch(Fe){case md:s.depthFunc(s.NEVER);break;case gd:s.depthFunc(s.ALWAYS);break;case xd:s.depthFunc(s.LESS);break;case qa:s.depthFunc(s.LEQUAL);break;case vd:s.depthFunc(s.EQUAL);break;case _d:s.depthFunc(s.GEQUAL);break;case yd:s.depthFunc(s.GREATER);break;case Sd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=Fe}},setLocked:function(Fe){B=Fe},setClear:function(Fe){Le!==Fe&&(Le=Fe,ue&&(Fe=1-Fe),s.clearDepth(Fe))},reset:function(){B=!1,ve=null,we=null,Le=null,ue=!1}}}function o(){let B=!1,ue=null,ve=null,we=null,Le=null,Fe=null,tt=null,ge=null,lt=null;return{setTest:function(Ve){B||(Ve?xe(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(Ve){ue!==Ve&&!B&&(s.stencilMask(Ve),ue=Ve)},setFunc:function(Ve,Ue,at){(ve!==Ve||we!==Ue||Le!==at)&&(s.stencilFunc(Ve,Ue,at),ve=Ve,we=Ue,Le=at)},setOp:function(Ve,Ue,at){(Fe!==Ve||tt!==Ue||ge!==at)&&(s.stencilOp(Ve,Ue,at),Fe=Ve,tt=Ue,ge=at)},setLocked:function(Ve){B=Ve},setClear:function(Ve){lt!==Ve&&(s.clearStencil(Ve),lt=Ve)},reset:function(){B=!1,ue=null,ve=null,we=null,Le=null,Fe=null,tt=null,ge=null,lt=null}}}const c=new t,u=new r,f=new o;let p={};const m=new WeakMap;let g={},M={},v={},E=new WeakMap,w=[],C=null,y=!1,S=null,P=null,O=null,L=null,U=null,N=null,x=null,R=new Et(0,0,0),V=0,k=!1,Y=null,Z=null,G=null,re=null,se=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,j=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=j>=2);let K=null,F={};const J=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),ne=new jt().fromArray(J),me=new jt().fromArray(Ie);function Me(B,ue,ve,we){const Le=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(B,Fe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<ve;tt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(ue+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return Fe}const De={};De[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),De[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),De[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),f.setClear(0),xe(s.DEPTH_TEST),u.setFunc(qa),Nt(!1),kt(im),xe(s.CULL_FACE),dt(Vs);function xe(B){g[B]!==!0&&(s.enable(B),g[B]=!0)}function ke(B){g[B]!==!1&&(s.disable(B),g[B]=!1)}function vt(B,ue){return B===s.FRAMEBUFFER?v[s.DRAW_FRAMEBUFFER]===ue&&v[s.READ_FRAMEBUFFER]===ue?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ue),v[s.DRAW_FRAMEBUFFER]=ue,v[s.READ_FRAMEBUFFER]=ue,!0):v[B]===ue?!1:(s.bindFramebuffer(B,ue),v[B]=ue,!0)}function Je(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),v[B]||null}function wt(B,ue){let ve=w,we=!1;if(B){ve=E.get(ue),ve===void 0&&(ve=[],E.set(ue,ve));const Le=B.textures;if(ve.length!==Le.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,tt=Le.length;Fe<tt;Fe++)ve[Fe]=s.COLOR_ATTACHMENT0+Fe;ve.length=Le.length,we=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,we=!0);we&&s.drawBuffers(ve)}function bt(B){return C!==B?(s.useProgram(B),C=B,!0):!1}const ut={[Gs]:s.FUNC_ADD,[dv]:s.FUNC_SUBTRACT,[fv]:s.FUNC_REVERSE_SUBTRACT};ut[hv]=s.MIN,ut[pv]=s.MAX;const mt={[mv]:s.ZERO,[gv]:s.ONE,[xv]:s.SRC_COLOR,[cg]:s.SRC_ALPHA,[Ev]:s.SRC_ALPHA_SATURATE,[Sv]:s.DST_COLOR,[_v]:s.DST_ALPHA,[vv]:s.ONE_MINUS_SRC_COLOR,[ug]:s.ONE_MINUS_SRC_ALPHA,[Mv]:s.ONE_MINUS_DST_COLOR,[yv]:s.ONE_MINUS_DST_ALPHA,[wv]:s.CONSTANT_COLOR,[Tv]:s.ONE_MINUS_CONSTANT_COLOR,[Av]:s.CONSTANT_ALPHA,[bv]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(B,ue,ve,we,Le,Fe,tt,ge,lt,Ve){if(B===Vs){y===!0&&(ke(s.BLEND),y=!1);return}if(y===!1&&(xe(s.BLEND),y=!0),B!==uv){if(B!==S||Ve!==k){if((P!==Gs||U!==Gs)&&(s.blendEquation(s.FUNC_ADD),P=Gs,U=Gs),Ve)switch(B){case ja:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rm:s.blendFunc(s.ONE,s.ONE);break;case sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case am:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",B);break}else switch(B){case ja:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sm:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case am:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",B);break}O=null,L=null,N=null,x=null,R.set(0,0,0),V=0,S=B,k=Ve}return}Le=Le||ue,Fe=Fe||ve,tt=tt||we,(ue!==P||Le!==U)&&(s.blendEquationSeparate(ut[ue],ut[Le]),P=ue,U=Le),(ve!==O||we!==L||Fe!==N||tt!==x)&&(s.blendFuncSeparate(mt[ve],mt[we],mt[Fe],mt[tt]),O=ve,L=we,N=Fe,x=tt),(ge.equals(R)===!1||lt!==V)&&(s.blendColor(ge.r,ge.g,ge.b,lt),R.copy(ge),V=lt),S=B,k=!1}function Bt(B,ue){B.side===Ji?ke(s.CULL_FACE):xe(s.CULL_FACE);let ve=B.side===Xn;ue&&(ve=!ve),Nt(ve),B.blending===ja&&B.transparent===!1?dt(Vs):dt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),c.setMask(B.colorWrite);const we=B.stencilWrite;f.setTest(we),we&&(f.setMask(B.stencilWriteMask),f.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),f.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Kt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(B){Y!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),Y=B)}function kt(B){B!==ov?(xe(s.CULL_FACE),B!==Z&&(B===im?s.cullFace(s.BACK):B===lv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),Z=B}function _t(B){B!==G&&($&&s.lineWidth(B),G=B)}function Kt(B,ue,ve){B?(xe(s.POLYGON_OFFSET_FILL),(re!==ue||se!==ve)&&(re=ue,se=ve,u.getReversed()&&(ue=-ue,ve=-ve),s.polygonOffset(ue,ve))):ke(s.POLYGON_OFFSET_FILL)}function ln(B){B?xe(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function Dn(B){B===void 0&&(B=s.TEXTURE0+de-1),K!==B&&(s.activeTexture(B),K=B)}function W(B,ue,ve){ve===void 0&&(K===null?ve=s.TEXTURE0+de-1:ve=K);let we=F[ve];we===void 0&&(we={type:void 0,texture:void 0},F[ve]=we),(we.type!==B||we.texture!==ue)&&(K!==ve&&(s.activeTexture(ve),K=ve),s.bindTexture(B,ue||De[B]),we.type=B,we.texture=ue)}function Ln(){const B=F[K];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ot(){try{s.compressedTexImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Ft(){try{s.compressedTexImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Re(){try{s.texSubImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Qt(){try{s.texSubImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Qe(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function rt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function D(){try{s.texStorage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function A(){try{s.texStorage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function ee(){try{s.texImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function _e(){try{s.texImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function pe(B){return M[B]!==void 0?M[B]:s.getParameter(B)}function be(B,ue){M[B]!==ue&&(s.pixelStorei(B,ue),M[B]=ue)}function Ce(B){ne.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ne.copy(B))}function fe(B){me.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),me.copy(B))}function he(B,ue){let ve=m.get(ue);ve===void 0&&(ve=new WeakMap,m.set(ue,ve));let we=ve.get(B);we===void 0&&(we=s.getUniformBlockIndex(ue,B.name),s.uniformBlockBinding(ue,we,we),ve.set(B,we))}function Te(B,ue,ve){const Le=m.get(ue).get(B);p[Le]!==ve&&(s.bindBufferBase(s.UNIFORM_BUFFER,Le,ve),p[Le]=ve)}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},M={},K=null,F={},v={},p={},E=new WeakMap,w=[],C=null,y=!1,S=null,P=null,O=null,L=null,U=null,N=null,x=null,R=new Et(0,0,0),V=0,k=!1,Y=null,Z=null,G=null,re=null,se=null,ne.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),f.reset()}return{buffers:{color:c,depth:u,stencil:f},enable:xe,disable:ke,bindFramebuffer:vt,getBoundFramebuffer:Je,drawBuffers:wt,useProgram:bt,setBlending:dt,setMaterial:Bt,setFlipSided:Nt,setCullFace:kt,setLineWidth:_t,setPolygonOffset:Kt,setScissorTest:ln,activeTexture:Dn,bindTexture:W,unbindTexture:Ln,compressedTexImage2D:Ot,compressedTexImage3D:Ft,texImage2D:ee,texImage3D:_e,pixelStorei:be,getParameter:pe,updateUBOMapping:he,uniformBlockBinding:Te,texStorage2D:D,texStorage3D:A,texSubImage2D:Re,texSubImage3D:Qt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:rt,scissor:Ce,viewport:fe,reset:ze}}function v1(s,e,t,r,o,c,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new xt,g=new WeakMap,M=new Set;let v;const E=new WeakMap,w=new Set,C=new FinalizationRegistry(D=>w.delete(D));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(D,A){return y?new OffscreenCanvas(D,A):Wl("canvas")}function P(D,A,ee){let _e=1;const pe=rt(D);if((pe.width>ee||pe.height>ee)&&(_e=ee/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const be=Math.floor(_e*pe.width),Ce=Math.floor(_e*pe.height);v===void 0&&(v=S(be,Ce));const fe=A?S(be,Ce):v;return fe.width=be,fe.height=Ce,fe.getContext("2d").drawImage(D,0,0,be,Ce),ot("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+be+"x"+Ce+")."),fe}else return"data"in D&&ot("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),D;return D}function O(D){return D.type===Si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function L(D){s.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(D,A,ee,_e,pe,be=!1){if(D!==null){if(s[D]!==void 0)return s[D];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ce;_e&&(Ce=e.get("EXT_texture_norm16"),Ce||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=A;if(A===s.RED&&(ee===s.FLOAT&&(fe=s.R32F),ee===s.HALF_FLOAT&&(fe=s.R16F),ee===s.UNSIGNED_BYTE&&(fe=s.R8),ee===s.UNSIGNED_SHORT&&Ce&&(fe=Ce.R16_EXT),ee===s.SHORT&&Ce&&(fe=Ce.R16_SNORM_EXT)),A===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.R8UI),ee===s.UNSIGNED_SHORT&&(fe=s.R16UI),ee===s.UNSIGNED_INT&&(fe=s.R32UI),ee===s.BYTE&&(fe=s.R8I),ee===s.SHORT&&(fe=s.R16I),ee===s.INT&&(fe=s.R32I)),A===s.RG&&(ee===s.FLOAT&&(fe=s.RG32F),ee===s.HALF_FLOAT&&(fe=s.RG16F),ee===s.UNSIGNED_BYTE&&(fe=s.RG8),ee===s.UNSIGNED_SHORT&&Ce&&(fe=Ce.RG16_EXT),ee===s.SHORT&&Ce&&(fe=Ce.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RG8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RG16UI),ee===s.UNSIGNED_INT&&(fe=s.RG32UI),ee===s.BYTE&&(fe=s.RG8I),ee===s.SHORT&&(fe=s.RG16I),ee===s.INT&&(fe=s.RG32I)),A===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),ee===s.UNSIGNED_INT&&(fe=s.RGB32UI),ee===s.BYTE&&(fe=s.RGB8I),ee===s.SHORT&&(fe=s.RGB16I),ee===s.INT&&(fe=s.RGB32I)),A===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),ee===s.UNSIGNED_INT&&(fe=s.RGBA32UI),ee===s.BYTE&&(fe=s.RGBA8I),ee===s.SHORT&&(fe=s.RGBA16I),ee===s.INT&&(fe=s.RGBA32I)),A===s.RGB&&(ee===s.UNSIGNED_SHORT&&Ce&&(fe=Ce.RGB16_EXT),ee===s.SHORT&&Ce&&(fe=Ce.RGB16_SNORM_EXT),ee===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),ee===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),A===s.RGBA){const he=be?Vl:Mt.getTransfer(pe);ee===s.FLOAT&&(fe=s.RGBA32F),ee===s.HALF_FLOAT&&(fe=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(fe=he===It?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT&&Ce&&(fe=Ce.RGBA16_EXT),ee===s.SHORT&&Ce&&(fe=Ce.RGBA16_SNORM_EXT),ee===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function x(D,A){let ee;return D?A===null||A===Oi||A===qs?ee=s.DEPTH24_STENCIL8:A===Si?ee=s.DEPTH32F_STENCIL8:A===Ya&&(ee=s.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Oi||A===qs?ee=s.DEPTH_COMPONENT24:A===Si?ee=s.DEPTH_COMPONENT32F:A===Ya&&(ee=s.DEPTH_COMPONENT16),ee}function R(D,A){return O(D)===!0||D.isFramebufferTexture&&D.minFilter!==rn&&D.minFilter!==Wn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function V(D){const A=new WeakRef(D);r.get(D).__ref=A,w.add(A),C.register(D,A,A)}function k(D){const A=r.get(D).__ref;A!==void 0&&(w.delete(A),C.unregister(A))}function Y(D){G(D.target)}function Z(D){re(D.target)}function G(D){D.removeEventListener("dispose",Y),k(D),de(D),D.isVideoTexture&&g.delete(D),D.isHTMLTexture&&M.delete(D)}function re(D){D.removeEventListener("dispose",Z),k(D),j(D)}function se(){for(const D of w){const A=D.deref();A!==void 0&&(A.isRenderTarget===!0?re(A):G(A))}w.clear(),M.clear()}function de(D){const A=r.get(D);if(A.__webglInit===void 0)return;const ee=D.source,_e=E.get(ee);if(_e){const pe=_e[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&$(D),Object.keys(_e).length===0&&E.delete(ee)}r.remove(D)}function $(D){const A=r.get(D);s.deleteTexture(A.__webglTexture);const ee=D.source,_e=E.get(ee);delete _e[A.__cacheKey],u.memory.textures--}function j(D){const A=r.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ee=D.depthTexture;if(ee&&ee.renderTarget===D&&G(ee),D.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let be=0;be<A.__webglFramebuffer[pe].length;be++)s.deleteFramebuffer(A.__webglFramebuffer[pe][be]);else s.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)s.deleteFramebuffer(A.__webglFramebuffer[pe]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const _e=D.textures;for(let pe=0,be=_e.length;pe<be;pe++){const Ce=r.get(_e[pe]);Ce.__webglTexture&&(s.deleteTexture(Ce.__webglTexture),u.memory.textures--),r.remove(_e[pe])}r.remove(D)}let q=0;function K(){q=0}function F(){return q}function J(D){q=D}function Ie(){const D=q;return D>=o.maxTextures&&ot("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),q+=1,D}function ne(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function me(D,A){const ee=r.get(D);if(D.isVideoTexture&&Qt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ee.__version!==D.version){const _e=D.image;if(_e===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(ee,D,A);return}}else D.isExternalTexture&&(ee.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+A)}function Me(D,A){const ee=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){dt(ee,D,A);return}else D.isExternalTexture&&(ee.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+A)}function De(D,A){const ee=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){dt(ee,D,A);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+A)}function xe(D,A){const ee=r.get(D);if(D.version>0&&ee.__version!==D.version){Bt(ee,D,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+A)}const ke={[Md]:s.REPEAT,[er]:s.CLAMP_TO_EDGE,[Ed]:s.MIRRORED_REPEAT},vt={[rn]:s.NEAREST,[Ou]:s.NEAREST_MIPMAP_NEAREST,[om]:s.NEAREST_MIPMAP_LINEAR,[Wn]:s.LINEAR,[Nv]:s.LINEAR_MIPMAP_NEAREST,[js]:s.LINEAR_MIPMAP_LINEAR},Je={[Iv]:s.NEVER,[Rg]:s.ALWAYS,[Fv]:s.LESS,[Ag]:s.LEQUAL,[Uv]:s.EQUAL,[bg]:s.GEQUAL,[Ov]:s.GREATER,[Bv]:s.NOTEQUAL};function wt(D,A){let ee=A.magFilter,_e=A.minFilter;if(A.type===Si&&A.format!==rr&&A.format!==Qi&&e.has("OES_texture_float_linear")===!1&&((ee!==rn||_e!==rn&&_e!==Ou)&&tr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=rn,_e=_e!==rn&&_e!==Wn&&A.mipmaps.length>0?Ou:rn),s.texParameteri(D,s.TEXTURE_WRAP_S,ke[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ke[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ke[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,vt[ee]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,vt[_e]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Je[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===rn||A.minFilter!==om&&A.minFilter!==js||A.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const pe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function bt(D,A){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",Y),V(A));const _e=A.source;let pe=E.get(_e);pe===void 0&&(pe={},E.set(_e,pe));const be=ne(A);if(be!==D.__cacheKey){pe[be]===void 0&&(pe[be]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ee=!0),pe[be].usedTimes++;const Ce=pe[D.__cacheKey];Ce!==void 0&&(pe[D.__cacheKey].usedTimes--,Ce.usedTimes===0&&$(A)),D.__cacheKey=be,D.__webglTexture=pe[be].texture}return ee}function ut(D,A,ee){return Math.floor(Math.floor(D/ee)/A)}function mt(D,A,ee,_e){const be=D.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,ee,_e,A.data);else{be.sort((ze,B)=>ze.start-B.start);let Ce=0;for(let ze=1;ze<be.length;ze++){const B=be[Ce],ue=be[ze],ve=B.start+B.count,we=ut(ue.start,A.width,4),Le=ut(B.start,A.width,4);ue.start<=ve+1&&we===Le&&ut(ue.start+ue.count-1,A.width,4)===we?B.count=Math.max(B.count,ue.start+ue.count-B.start):(++Ce,be[Ce]=ue)}be.length=Ce+1;const fe=t.getParameter(s.UNPACK_ROW_LENGTH),he=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let ze=0,B=be.length;ze<B;ze++){const ue=be[ze],ve=Math.floor(ue.start/4),we=Math.ceil(ue.count/4),Le=ve%A.width,Fe=Math.floor(ve/A.width),tt=we,ge=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(s.TEXTURE_2D,0,Le,Fe,tt,ge,ee,_e,A.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,fe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function dt(D,A,ee){let _e=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_e=s.TEXTURE_3D);const pe=bt(D,A),be=A.source;t.bindTexture(_e,D.__webglTexture,s.TEXTURE0+ee);const Ce=r.get(be);if(be.version!==Ce.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ge=Mt.getPrimaries(Mt.workingColorSpace),lt=A.colorSpace===Cr?null:Mt.getPrimaries(A.colorSpace),Ve=A.colorSpace===Cr||ge===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let he=P(A.image,!1,o.maxTextureSize);he=Qe(A,he);const Te=c.convert(A.format,A.colorSpace),ze=c.convert(A.type);let B=N(A.internalFormat,Te,ze,A.normalized,A.colorSpace,A.isVideoTexture);wt(_e,A);let ue;const ve=A.mipmaps,we=A.isVideoTexture!==!0,Le=Ce.__version===void 0||pe===!0,Fe=be.dataReady,tt=R(A,he);if(A.isDepthTexture)B=x(A.format===Qi,A.type),Le&&(we?t.texStorage2D(s.TEXTURE_2D,1,B,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,B,he.width,he.height,0,Te,ze,null));else if(A.isDataTexture)if(ve.length>0){we&&Le&&t.texStorage2D(s.TEXTURE_2D,tt,B,ve[0].width,ve[0].height);for(let ge=0,lt=ve.length;ge<lt;ge++)ue=ve[ge],we?Fe&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,Te,ze,ue.data):t.texImage2D(s.TEXTURE_2D,ge,B,ue.width,ue.height,0,Te,ze,ue.data);A.generateMipmaps=!1}else we?(Le&&t.texStorage2D(s.TEXTURE_2D,tt,B,he.width,he.height),Fe&&mt(A,he,Te,ze)):t.texImage2D(s.TEXTURE_2D,0,B,he.width,he.height,0,Te,ze,he.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){we&&Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,B,ve[0].width,ve[0].height,he.depth);for(let ge=0,lt=ve.length;ge<lt;ge++)if(ue=ve[ge],A.format!==Fi)if(Te!==null)if(we){if(Fe)if(A.layerUpdates.size>0){const Ve=Um(ue.width,ue.height,A.format,A.type);for(const Ue of A.layerUpdates){const at=ue.data.subarray(Ue*Ve/ue.data.BYTES_PER_ELEMENT,(Ue+1)*Ve/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,Ue,ue.width,ue.height,1,Te,at)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,ue.width,ue.height,he.depth,Te,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,B,ue.width,ue.height,he.depth,0,ue.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,ue.width,ue.height,he.depth,Te,ze,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,B,ue.width,ue.height,he.depth,0,Te,ze,ue.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{we&&Le&&t.texStorage2D(s.TEXTURE_2D,tt,B,ve[0].width,ve[0].height);for(let ge=0,lt=ve.length;ge<lt;ge++)ue=ve[ge],A.format!==Fi?Te!==null?we?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,Te,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,B,ue.width,ue.height,0,ue.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Fe&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,Te,ze,ue.data):t.texImage2D(s.TEXTURE_2D,ge,B,ue.width,ue.height,0,Te,ze,ue.data)}else if(A.isDataArrayTexture)if(we){if(Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,B,he.width,he.height,he.depth),Fe)if(A.layerUpdates.size>0){const ge=Um(he.width,he.height,A.format,A.type);for(const lt of A.layerUpdates){const Ve=he.data.subarray(lt*ge/he.data.BYTES_PER_ELEMENT,(lt+1)*ge/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,he.width,he.height,1,Te,ze,Ve)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Te,ze,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,he.width,he.height,he.depth,0,Te,ze,he.data);else if(A.isData3DTexture)we?(Le&&t.texStorage3D(s.TEXTURE_3D,tt,B,he.width,he.height,he.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Te,ze,he.data)):t.texImage3D(s.TEXTURE_3D,0,B,he.width,he.height,he.depth,0,Te,ze,he.data);else if(A.isFramebufferTexture){if(Le)if(we)t.texStorage2D(s.TEXTURE_2D,tt,B,he.width,he.height);else{let ge=he.width,lt=he.height;for(let Ve=0;Ve<tt;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,B,ge,lt,0,Te,ze,null),ge>>=1,lt>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const ge=s.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==ge){ge.appendChild(he),M.add(A),ge.onpaint=at=>{const Vt=at.changedElements;for(const wn of M)Vt.includes(wn.image)&&(wn.needsUpdate=!0)},ge.requestPaint();return}let lt;try{lt=ge.getElementImageDefaultSize(he)}catch(at){if(at.name!=="InvalidStateError")throw at;ge.requestPaint();return}const Ve=Math.ceil(lt.width),Ue=Math.ceil(lt.height);if(Ve===0||Ue===0)return;(Le||D.__width!==Ve||D.__height!==Ue)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ve,Ue,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=Ve,D.__height=Ue),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,he,{width:Ve,height:Ue}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(we&&Le){const ge=rt(ve[0]);t.texStorage2D(s.TEXTURE_2D,tt,B,ge.width,ge.height)}for(let ge=0,lt=ve.length;ge<lt;ge++)ue=ve[ge],we?Fe&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Te,ze,ue):t.texImage2D(s.TEXTURE_2D,ge,B,Te,ze,ue);A.generateMipmaps=!1}else if(we){if(Le){const ge=rt(he);t.texStorage2D(s.TEXTURE_2D,tt,B,ge.width,ge.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,ze,he)}else t.texImage2D(s.TEXTURE_2D,0,B,Te,ze,he);O(A)&&A.mipmapsAutoUpdate===!0&&L(_e),Ce.__version=be.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Bt(D,A,ee){if(A.image.length!==6)return;const _e=bt(D,A),pe=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+ee);const be=r.get(pe);if(pe.version!==be.__version||_e===!0){t.activeTexture(s.TEXTURE0+ee);const Ce=Mt.getPrimaries(Mt.workingColorSpace),fe=A.colorSpace===Cr?null:Mt.getPrimaries(A.colorSpace),he=A.colorSpace===Cr||Ce===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Te=A.isCompressedTexture||A.image[0].isCompressedTexture,ze=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Ue=0;Ue<6;Ue++)!Te&&!ze?B[Ue]=P(A.image[Ue],!0,o.maxCubemapSize):B[Ue]=ze?A.image[Ue].image:A.image[Ue],B[Ue]=Qe(A,B[Ue]);const ue=B[0],ve=c.convert(A.format,A.colorSpace),we=c.convert(A.type);let Le=N(A.internalFormat,ve,we,A.normalized,A.colorSpace);const Fe=A.isVideoTexture!==!0,tt=be.__version===void 0||_e===!0,ge=pe.dataReady;let lt=R(A,ue);wt(s.TEXTURE_CUBE_MAP,A);let Ve;if(A.isDepthTexture){if(Le=x(A.format===Qi,A.type),tt)if(Fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Le,ue.width,ue.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,ue.width,ue.height,0,ve,we,null)}else if(Te){Fe&&tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Le,ue.width,ue.height);for(let Ue=0;Ue<6;Ue++){Ve=B[Ue].mipmaps;for(let at=0;at<Ve.length;at++){const Vt=Ve[at];A.format!==Fi?ve!==null?Fe?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,0,0,Vt.width,Vt.height,ve,Vt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,Le,Vt.width,Vt.height,0,Vt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,0,0,Vt.width,Vt.height,ve,we,Vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,Le,Vt.width,Vt.height,0,ve,we,Vt.data)}}}else{if(Ve=A.mipmaps,Fe&&tt){Ve.length>0&&lt++;const Ue=rt(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Le,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ze){Fe?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,B[Ue].width,B[Ue].height,ve,we,B[Ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,B[Ue].width,B[Ue].height,0,ve,we,B[Ue].data);for(let at=0;at<Ve.length;at++){const wn=Ve[at].image[Ue].image;Fe?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,0,0,wn.width,wn.height,ve,we,wn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,Le,wn.width,wn.height,0,ve,we,wn.data)}}else{Fe?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ve,we,B[Ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,ve,we,B[Ue]);for(let at=0;at<Ve.length;at++){const Vt=Ve[at];Fe?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,0,0,ve,we,Vt.image[Ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,Le,ve,we,Vt.image[Ue])}}}O(A)&&A.mipmapsAutoUpdate===!0&&L(s.TEXTURE_CUBE_MAP),be.__version=pe.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Nt(D,A,ee,_e,pe,be){const Ce=c.convert(ee.format,ee.colorSpace),fe=c.convert(ee.type),he=N(ee.internalFormat,Ce,fe,ee.normalized,ee.colorSpace),Te=r.get(A),ze=r.get(ee);if(ze.__renderTarget=A,!Te.__hasExternalTextures){const B=Math.max(1,A.width>>be),ue=Math.max(1,A.height>>be);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,be,he,B,ue,A.depth,0,Ce,fe,null):t.texImage2D(pe,be,he,B,ue,0,Ce,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Re(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,pe,ze.__webglTexture,0,Ft(A)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,pe,ze.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(D,A,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){const _e=A.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,be=x(A.stencilBuffer,pe),Ce=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Re(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(A),be,A.width,A.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(A),be,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,be,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,D)}else{const _e=A.textures;for(let pe=0;pe<_e.length;pe++){const be=_e[pe],Ce=c.convert(be.format,be.colorSpace),fe=c.convert(be.type),he=N(be.internalFormat,Ce,fe,be.normalized,be.colorSpace);Re(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(A),he,A.width,A.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(A),he,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,he,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(D,A,ee){const _e=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=r.get(A.depthTexture);pe.__renderTarget=A;const be=_e?A.depthTexture.image[0]:A.depthTexture.image;(!pe.__webglTexture||be.width!==A.width||be.height!==A.height)&&(be.width=A.width,be.height=A.height,A.depthTexture.needsUpdate=!0),_e?xe(A.depthTexture,0):me(A.depthTexture,0);const Ce=pe.__webglTexture,fe=Ft(A),he=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+ee:s.TEXTURE_2D,Te=A.depthTexture.format===Qi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===rr)Re(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,he,Ce,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Te,he,Ce,0);else if(A.depthTexture.format===Qi)Re(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,he,Ce,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Te,he,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(D){const A=r.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const _e=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_e){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=_e}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let _e=0;_e<6;_e++)_t(A.__webglFramebuffer[_e],D,_e);else D.texture.mipmaps.length>0?_t(A.__webglFramebuffer[0],D,0):_t(A.__webglFramebuffer,D,0);else if(ee){A.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[_e]),A.__webglDepthbuffer[_e]===void 0)A.__webglDepthbuffer[_e]=s.createRenderbuffer(),kt(A.__webglDepthbuffer[_e],D,!1);else{const pe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,be)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),kt(A.__webglDepthbuffer,D,!1);else{const pe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ln(D,A,ee){const _e=r.get(D);A!==void 0&&Nt(_e.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Kt(D)}function Dn(D){const A=D.texture,ee=r.get(D),_e=r.get(A);D.addEventListener("dispose",Z),V(D);const pe=D.textures,be=D.isWebGLCubeRenderTarget===!0,Ce=pe.length>1;if(Ce||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=A.version,u.memory.textures++),be){ee.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(A.mipmaps.length>0){ee.__webglFramebuffer[fe]=[];for(let he=0;he<A.mipmaps.length;he++)ee.__webglFramebuffer[fe][he]=s.createFramebuffer()}else ee.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let fe=0;fe<A.mipmaps.length;fe++)ee.__webglFramebuffer[fe]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let fe=0,he=pe.length;fe<he;fe++){const Te=r.get(pe[fe]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&Re(D)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let fe=0;fe<pe.length;fe++){const he=pe[fe];ee.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[fe]);const Te=c.convert(he.format,he.colorSpace),ze=c.convert(he.type),B=N(he.internalFormat,Te,ze,he.normalized,he.colorSpace,D.isXRRenderTarget===!0),ue=Ft(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,B,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ee.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),kt(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),wt(s.TEXTURE_CUBE_MAP,A);for(let fe=0;fe<6;fe++)if(A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)Nt(ee.__webglFramebuffer[fe][he],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,he);else Nt(ee.__webglFramebuffer[fe],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);O(A)?L(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let fe=0,he=pe.length;fe<he;fe++){const Te=pe[fe],ze=r.get(Te);let B=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,ze.__webglTexture),wt(B,Te),Nt(ee.__webglFramebuffer,D,Te,s.COLOR_ATTACHMENT0+fe,B,0),O(Te)&&L(B)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,_e.__webglTexture),wt(fe,A),A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)Nt(ee.__webglFramebuffer[he],D,A,s.COLOR_ATTACHMENT0,fe,he);else Nt(ee.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,fe,0);O(A)?L(fe):A.mipmaps.length>0&&s.texParameteri(fe,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Kt(D)}function W(D){const A=D.textures;for(let ee=0,_e=A.length;ee<_e;ee++){const pe=A[ee];if(O(pe)&&pe.mipmapsAutoUpdate===!0){const be=U(D),Ce=r.get(pe).__webglTexture;t.bindTexture(be,Ce),L(be),t.unbindTexture()}}}const Ln=[];function Ot(D){if(D.samples>0){if(Re(D)===!1){const A=D.textures,ee=D.width,_e=D.height;let pe=s.COLOR_BUFFER_BIT;const be=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=r.get(D),fe=A.length>1;if(fe)for(let Te=0;Te<A.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Te=0;Te<A.length;Te++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);const ze=r.get(A[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ze,0)}s.blitFramebuffer(0,0,ee,_e,0,0,ee,_e,pe,s.NEAREST),p===!0&&(Ln.length=0,Ln.push(s.COLOR_ATTACHMENT0+Te),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ln.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ln))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Te=0;Te<A.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);const ze=r.get(A[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&p){const A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ft(D){return Math.min(o.maxSamples,D.samples)}function Re(D){const A=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qt(D){const A=u.render.frame;g.get(D)!==A&&(g.set(D,A),D.update())}function Qe(D,A){const ee=D.colorSpace,_e=D.format,pe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==Gl&&ee!==Cr&&(Mt.getTransfer(ee)===It?(_e!==Fi||pe!==Jn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",ee)),A}function rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=Ie,this.resetTextureUnits=K,this.getTextureUnits=F,this.setTextureUnits=J,this.setTexture2D=me,this.setTexture2DArray=Me,this.setTexture3D=De,this.setTextureCube=xe,this.rebindTextures=ln,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Re,this.dispose=se}function _1(s,e){function t(r,o=Cr){let c;const u=Mt.getTransfer(o);if(r===Jn)return s.UNSIGNED_BYTE;if(r===uf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===df)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Sg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Mg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===_g)return s.BYTE;if(r===yg)return s.SHORT;if(r===Ya)return s.UNSIGNED_SHORT;if(r===cf)return s.INT;if(r===Oi)return s.UNSIGNED_INT;if(r===Si)return s.FLOAT;if(r===Bi)return s.HALF_FLOAT;if(r===Eg)return s.ALPHA;if(r===wg)return s.RGB;if(r===Fi)return s.RGBA;if(r===rr)return s.DEPTH_COMPONENT;if(r===Qi)return s.DEPTH_STENCIL;if(r===Tg)return s.RED;if(r===ff)return s.RED_INTEGER;if(r===ns)return s.RG;if(r===hf)return s.RG_INTEGER;if(r===pf)return s.RGBA_INTEGER;if(r===Fl||r===Ul||r===Ol||r===Bl)if(u===It)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Fl)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ul)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ol)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Bl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Fl)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ul)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ol)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Bl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===wd||r===Td||r===Ad||r===bd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===wd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Td)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ad)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rd||r===Cd||r===Nd||r===Pd||r===Dd||r===zl||r===Ld)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Rd||r===Cd)return u===It?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Nd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Pd)return c.COMPRESSED_R11_EAC;if(r===Dd)return c.COMPRESSED_SIGNED_R11_EAC;if(r===zl)return c.COMPRESSED_RG11_EAC;if(r===Ld)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Id||r===Fd||r===Ud||r===Od||r===Bd||r===kd||r===zd||r===Hd||r===Gd||r===Vd||r===Wd||r===Xd||r===jd||r===qd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Id)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ud)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Od)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Gd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Vd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Wd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qd)return u===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Yd||r===$d||r===Kd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Yd)return u===It?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$d)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Zd||r===Jd||r===Hl||r===Qd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Zd)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Jd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hl)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Qd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qs?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S1=`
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

}`;class M1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new kg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new is({vertexShader:y1,fragmentShader:S1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new En(new Kl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E1 extends rs{constructor(e,t){super();const r=this;let o=null,c=1,u=null,f="local-floor",p=1,m=null,g=null,M=null,v=null,E=null,w=null;const C=typeof XRWebGLBinding<"u",y=new M1,S={},P=t.getContextAttributes();let O=null,L=null;const U=[],N=[],x=new xt;let R=null,V=null;const k=new li;k.viewport=new jt;const Y=new li;Y.viewport=new jt;const Z=[k,Y],G=new N_;let re=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let me=U[ne];return me===void 0&&(me=new Yu,U[ne]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ne){let me=U[ne];return me===void 0&&(me=new Yu,U[ne]=me),me.getGripSpace()},this.getHand=function(ne){let me=U[ne];return me===void 0&&(me=new Yu,U[ne]=me),me.getHandSpace()};function de(ne){const me=N.indexOf(ne.inputSource);if(me===-1)return;const Me=U[me];Me!==void 0&&(Me.update(ne.inputSource,ne.frame,m||u),Me.dispatchEvent({type:ne.type,data:ne.inputSource}))}function $(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",$),o.removeEventListener("inputsourceschange",j);for(let ne=0;ne<U.length;ne++){const me=N[ne];me!==null&&(N[ne]=null,U[ne].disconnect(me))}re=null,se=null,y.reset();for(const ne in S)delete S[ne];if(e.setRenderTarget(O),E=null,v=null,M=null,o=null,L=null,Ie.stop(),r.isPresenting=!1,e.setPixelRatio(R),e.setSize(x.width,x.height,!1),V!==null){const ne=V.camera;ne.fov=V.fov,ne.zoom=V.zoom,ne.updateProjectionMatrix(),V=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){c=ne,r.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){f=ne,r.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(ne){m=ne},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return M===null&&C&&(M=new XRWebGLBinding(o,t)),M},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(ne){if(o=ne,o!==null){if(O=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",$),o.addEventListener("inputsourceschange",j),P.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(x),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,De=null,xe=null;P.depth&&(xe=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=P.stencil?Qi:rr,De=P.stencil?qs:Oi);const ke={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:c};M=this.getBinding(),v=M.createProjectionLayer(ke),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new Ui(v.textureWidth,v.textureHeight,{format:Fi,type:Jn,depthTexture:new Ys(v.textureWidth,v.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Me={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new Ui(E.framebufferWidth,E.framebufferHeight,{format:Fi,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),m=null,u=await o.requestReferenceSpace(f),Ie.setContext(o),Ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(ne){for(let me=0;me<ne.removed.length;me++){const Me=ne.removed[me],De=N.indexOf(Me);De>=0&&(N[De]=null,U[De].disconnect(Me))}for(let me=0;me<ne.added.length;me++){const Me=ne.added[me];let De=N.indexOf(Me);if(De===-1){for(let ke=0;ke<U.length;ke++)if(ke>=N.length){N.push(Me),De=ke;break}else if(N[ke]===null){N[ke]=Me,De=ke;break}if(De===-1)break}const xe=U[De];xe&&xe.connect(Me)}}function q(ne,me){me===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(me.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(o===null)return;let me=ne.near,Me=ne.far;y.texture!==null&&(y.depthNear>0&&(me=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),G.near=Y.near=k.near=me,G.far=Y.far=k.far=Me,(re!==G.near||se!==G.far)&&(o.updateRenderState({depthNear:G.near,depthFar:G.far}),re=G.near,se=G.far),G.layers.mask=ne.layers.mask|6,k.layers.mask=G.layers.mask&-5,Y.layers.mask=G.layers.mask&-3;const De=ne.parent,xe=G.cameras;q(G,De);for(let ke=0;ke<xe.length;ke++)q(xe[ke],De);G.projectionMatrix.copy(k.projectionMatrix),G.projectionMatrixInverse.copy(k.projectionMatrixInverse),V===null&&ne.isPerspectiveCamera&&(V={camera:ne,fov:ne.fov,zoom:ne.zoom}),K(ne,G,De)};function K(ne,me,Me){Me===null?ne.matrix.copy(me.matrixWorld):(ne.matrix.copy(Me.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(me.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(me.projectionMatrix),ne.projectionMatrixInverse.copy(me.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=tf*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(v===null&&E===null))return p},this.setFoveation=function(ne){p=ne,v!==null&&(v.fixedFoveation=ne),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=ne)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(G)},this.getCameraTexture=function(ne){return S[ne]};let F=null;function J(ne,me){if(g=me.getViewerPose(m||u),w=me,g!==null){const Me=g.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let De=!1;Me.length!==G.cameras.length&&(G.cameras.length=0,De=!0);for(let Je=0;Je<Me.length;Je++){const wt=Me[Je];let bt=null;if(E!==null)bt=E.getViewport(wt);else{const mt=M.getViewSubImage(v,wt);bt=mt.viewport,Je===0&&(e.setRenderTargetTextures(L,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(L))}let ut=Z[Je];ut===void 0&&(ut=new li,ut.layers.enable(Je),ut.viewport=new jt,Z[Je]=ut),ut.matrix.fromArray(wt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(wt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(bt.x,bt.y,bt.width,bt.height),Je===0&&(G.matrix.copy(ut.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),De===!0&&G.cameras.push(ut)}const xe=o.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){M=r.getBinding();const Je=M.getDepthInformation(Me[0]);Je&&Je.isValid&&Je.texture&&y.init(Je,o.renderState)}if(xe&&xe.includes("camera-access")&&C){e.state.unbindTexture(),M=r.getBinding();for(let Je=0;Je<Me.length;Je++){const wt=Me[Je].camera;if(wt){let bt=S[wt];bt||(bt=new kg,S[wt]=bt);const ut=M.getCameraImage(wt);bt.sourceTexture=ut}}}}for(let Me=0;Me<U.length;Me++){const De=N[Me],xe=U[Me];De!==null&&xe!==void 0&&xe.update(De,me,m||u)}F&&F(ne,me),me.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:me}),w=null}const Ie=new Wg;Ie.setAnimationLoop(J),this.setAnimationLoop=function(ne){F=ne},this.dispose=function(){}}}const w1=new $t,t0=new ct;t0.set(-1,0,0,0,1,0,0,0,1);function T1(s,e){function t(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,zg(s)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function o(y,S,P,O,L){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?c(y,S):S.isMeshLambertMaterial?(c(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(c(y,S),M(y,S)):S.isMeshPhongMaterial?(c(y,S),g(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(c(y,S),v(y,S),S.isMeshPhysicalMaterial&&E(y,S,L)):S.isMeshMatcapMaterial?(c(y,S),w(y,S)):S.isMeshDepthMaterial?c(y,S):S.isMeshDistanceMaterial?(c(y,S),C(y,S)):S.isMeshNormalMaterial?c(y,S):S.isLineBasicMaterial?(u(y,S),S.isLineDashedMaterial&&f(y,S)):S.isPointsMaterial?p(y,S,P,O):S.isSpriteMaterial?m(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,t(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Xn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,t(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Xn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,t(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,t(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const P=e.get(S),O=P.envMap,L=P.envMapRotation;O&&(y.envMap.value=O,y.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(L)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(t0),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,y.aoMapTransform))}function u(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform))}function f(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,P,O){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*P,y.scale.value=O*.5,S.map&&(y.map.value=S.map,t(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function M(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function v(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function E(y,S,P){y.ior.value=S.ior,S.diffuseRoughness>0&&(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Xn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const P=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function A1(s,e,t,r){let o={},c={};function u(P,O){const L=O.program;r.uniformBlockBinding(P,L,o[P.id])}function f(P,O){let L=o[P.id];L===void 0&&(w(P),L=p(P),o[P.id]=L,P.addEventListener("dispose",y));const U=O.program;r.updateUBOMapping(P,U);const N=e.render.frame;c[P.id]!==N&&(m(P),c[P.id]=N)}function p(P){const O=s.createBuffer(),L=P.__size,U=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,O),s.bufferData(s.UNIFORM_BUFFER,L,U),s.bindBuffer(s.UNIFORM_BUFFER,null),O}function m(P){const O=o[P.id],L=P.uniforms,U=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,O);for(let N=0,x=L.length;N<x;N++){const R=L[N];if(Array.isArray(R))for(let V=0,k=R.length;V<k;V++)g(R[V],N,V,U);else g(R,N,0,U)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(P,O,L,U){if(v(P,O,L,U)===!0){const N=P.__offset,x=P.value;if(Array.isArray(x)){let R=0;for(let V=0;V<x.length;V++){const k=x[V],Y=C(k,!0);M(k,P.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else M(x,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}function M(P,O,L){typeof P=="number"||typeof P=="boolean"?O[L]=P:P.isMatrix3?(O[L]=P.elements[0],O[L+1]=P.elements[1],O[L+2]=P.elements[2],O[L+3]=0,O[L+4]=P.elements[3],O[L+5]=P.elements[4],O[L+6]=P.elements[5],O[L+7]=0,O[L+8]=P.elements[6],O[L+9]=P.elements[7],O[L+10]=P.elements[8],O[L+11]=0):ArrayBuffer.isView(P)?O.set(P.subarray(0,O.length-L),L):P.toArray(O,L)}function v(P,O,L,U){const N=P.value,x=O+"_"+L;if(Array.isArray(N)){U[x]===void 0&&(U[x]=[]);const R=U[x];let V=!1;for(let k=0;k<N.length;k++)E(N[k],R,k)===!0&&(V=!0);return V}return E(N,U,x)}function E(P,O,L){if(O[L]===void 0)return typeof P=="number"||typeof P=="boolean"?O[L]=P:ArrayBuffer.isView(P)?O[L]=P.slice():O[L]=P.clone(),!0;{const U=O[L];if(typeof P=="number"||typeof P=="boolean"){if(U!==P)return O[L]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(U.equals(P)===!1)return U.copy(P),!0}}return!1}function w(P){const O=P.uniforms;let L=0;const U=16;for(let x=0,R=O.length;x<R;x++){const V=Array.isArray(O[x])?O[x]:[O[x]];for(let k=0,Y=V.length;k<Y;k++){const Z=V[k],G=Array.isArray(Z.value)?Z.value:[Z.value],re=Array.isArray(O[x])||Array.isArray(Z.value);let se=L;for(let $=0,j=G.length;$<j;$++){const q=G[$],K=C(q,re),F=L%U,J=F%K.boundary,Ie=F+J;L+=J,Ie!==0&&U-Ie<K.storage&&(L+=U-Ie),$===0&&(se=L),L+=K.storage}const de=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new de((L-se)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=se}}const N=L%U;return N>0&&(L+=U-N),P.__size=L,P.__cache={},this}function C(P,O){const L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=16,L.storage=48):P.isMatrix4?(L.boundary=16,L.storage=64):P.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(L.boundary=16,L.storage=P.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",P),O===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function y(P){const O=P.target;O.removeEventListener("dispose",y),s.deleteBuffer(o[O.id]),delete o[O.id],delete c[O.id]}function S(){for(const P in o)s.deleteBuffer(o[P]);o={},c={}}return{bind:u,update:f,dispose:S}}const b1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function R1(){return Li===null&&(Li=new g_(b1,16,16,ns,Bi),Li.name="DFG_LUT",Li.minFilter=Wn,Li.magFilter=Wn,Li.wrapS=er,Li.wrapT=er,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class C1{constructor(e={}){const{canvas:t=Hv(),context:r=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:M=!1,reversedDepthBuffer:v=!1,outputBufferType:E=Jn}=e;this.isWebGLRenderer=!0;let w;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=r.getContextAttributes().alpha}else w=u;const C=E,y=new Set([pf,hf,ff]),S=new Set([Jn,Oi,Ya,qs,uf,df]),P=new Uint32Array(4),O=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]};let U=null,N=null;const x=[],R=[];let V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let Y=!1,Z=null,G=null,re=null,se=null;this._outputColorSpace=oi;let de=0,$=0,j=null,q=-1,K=null;const F=new jt,J=new jt;let Ie=null;const ne=new Et(0);let me=0,Me=t.width,De=t.height,xe=1,ke=null,vt=null;const Je=new jt(0,0,Me,De),wt=new jt(0,0,Me,De);let bt=!1;const ut=new Ka,mt=new vf;let dt=!1,Bt=!1;const Nt=new $t,kt=new le,_t=new jt,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ln=!1;function Dn(){return j===null?xe:1}let W=r;function Ln(b,z){return t.getContext(b,z)}let Ot,Ft,Re,Qt,Qe,rt,D,A,ee,_e,pe,be,Ce,fe,he,Te,ze,B,ue,ve,we,Le,Fe;try{const b={alpha:!0,depth:o,stencil:c,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:M};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${of}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),W===null){const z="webgl2";if(W=Ln(z,b),W===null)throw Ln(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(b){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Dt("WebGLRenderer: "+b.message),b}function tt(){Ot=new DM(W),Ot.init(),we=new _1(W,Ot),Ft=new SM(W,Ot,e,we),Re=new x1(W,Ot),Ft.reversedDepthBuffer&&v&&Re.buffers.depth.setReversed(!0),G=W.createFramebuffer(),re=W.createFramebuffer(),se=W.createFramebuffer(),Qt=new FM(W),Qe=new i1,rt=new v1(W,Ot,Re,Qe,Ft,we,Qt),D=new PM(k),A=new L_(W),Le=new _M(W,A),ee=new LM(W,A,Qt,Le),_e=new OM(W,ee,A,Le,Qt),B=new UM(W,Ft,rt),he=new MM(Qe),pe=new n1(k,D,Ot,Ft,Le,he),be=new T1(k,Qe),Ce=new s1,fe=new d1(Ot),ze=new vM(k,D,Re,_e,w,p),Te=new g1(k,_e,Ft),Fe=new A1(W,Qt,Ft,Re),ue=new yM(W,Ot,Qt),ve=new IM(W,Ot,Qt),Qt.programs=pe.programs,k.capabilities=Ft,k.extensions=Ot,k.properties=Qe,k.renderLists=Ce,k.shadowMap=Te,k.state=Re,k.info=Qt}C!==Jn&&(V=new kM(C,t.width,t.height,f,o,c));const ge=new E1(k,W);this.xr=ge,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const b=Ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(b){b===void 0||b===xe||(xe=b,this.setSize(Me,De,!1))},this.getSize=function(b){return b.set(Me,De)},this.setSize=function(b,z,ae=!0){if(ge.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=b,De=z,t.width=Math.floor(b*xe),t.height=Math.floor(z*xe),ae===!0&&(t.style.width=b+"px",t.style.height=z+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Me*xe,De*xe).floor()},this.setDrawingBufferSize=function(b,z,ae){Me=b,De=z,xe=ae,t.width=Math.floor(b*ae),t.height=Math.floor(z*ae),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(C===Jn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(F)},this.getViewport=function(b){return b.copy(Je)},this.setViewport=function(b,z,ae,te){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,z,ae,te),Re.viewport(F.copy(Je).multiplyScalar(Dn()).round())},this.getScissor=function(b){return b.copy(wt)},this.setScissor=function(b,z,ae,te){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,z,ae,te),Re.scissor(J.copy(wt).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(b){Re.setScissorTest(bt=b)},this.setOpaqueSort=function(b){ke=b},this.setTransparentSort=function(b){vt=b},this.getClearColor=function(b){return b.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,ae=!0){let te=0;if(b){let Q=!1;if(j!==null){const Ne=j.texture.format;Q=y.has(Ne)}if(Q){const Ne=j.texture.type,We=S.has(Ne),Pe=ze.getClearColor(),Oe=ze.getClearAlpha(),Ze=Pe.r,et=Pe.g,ft=Pe.b;We?(P[0]=Ze,P[1]=et,P[2]=ft,P[3]=Oe,W.clearBufferuiv(W.COLOR,0,P)):(O[0]=Ze,O[1]=et,O[2]=ft,O[3]=Oe,W.clearBufferiv(W.COLOR,0,O))}else te|=W.COLOR_BUFFER_BIT}z&&(te|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&W.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),V!==null&&V.dispose(),ze.dispose(),Ce.dispose(),fe.dispose(),rt.dispose(),Qe.dispose(),D.dispose(),_e.dispose(),ee.dispose(),Le.dispose(),Fe.dispose(),pe.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Qa),ge.removeEventListener("sessionend",Ei),wi.stop()};function lt(b){b.preventDefault(),um("WebGLRenderer: Context Lost."),Y=!0}function Ve(){um("WebGLRenderer: Context Restored."),Y=!1;const b=Qt.autoReset,z=Te.enabled,ae=Te.autoUpdate,te=Te.needsUpdate,Q=Te.type;tt(),Qt.autoReset=b,Te.enabled=z,Te.autoUpdate=ae,Te.needsUpdate=te,Te.type=Q}function Ue(b){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const z=b.target;z.removeEventListener("dispose",at),Vt(z)}function Vt(b){wn(b),Qe.remove(b)}function wn(b){const z=Qe.get(b).programs;z!==void 0&&(z.forEach(function(ae){pe.releaseProgram(ae)}),(b.isShaderMaterial||b.isNodeMaterial)&&pe.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,ae,te,Q,Ne){z===null&&(z=Kt);const We=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Pe=aa(b,z,ae,te,Q);Re.setMaterial(te,We);let Oe=ae.index,Ze=1;if(te.wireframe===!0){if(Oe=ee.getWireframeAttribute(ae),Oe===void 0)return;Ze=2}const et=ae.drawRange,ft=ae.attributes.position;let qe=et.start*Ze,ht=(et.start+et.count)*Ze;Ne!==null&&(qe=Math.max(qe,Ne.start*Ze),ht=Math.min(ht,(Ne.start+Ne.count)*Ze)),Oe!==null?(qe=Math.max(qe,0),ht=Math.min(ht,Oe.count)):ft!=null&&(qe=Math.max(qe,0),ht=Math.min(ht,ft.count));const zt=ht-qe;if(zt<0||zt===1/0)return;Le.setup(Q,te,Pe,ae,Oe);let Lt,Pt=ue;if(Oe!==null&&(Lt=A.get(Oe),Pt=ve,Pt.setIndex(Lt)),Q.isMesh)te.wireframe===!0?(Re.setLineWidth(te.wireframeLinewidth*Dn()),Pt.setMode(W.LINES)):Pt.setMode(W.TRIANGLES);else if(Q.isLine){let en=te.linewidth;en===void 0&&(en=1),Re.setLineWidth(en*Dn()),Q.isLineSegments?Pt.setMode(W.LINES):Q.isLineLoop?Pt.setMode(W.LINE_LOOP):Pt.setMode(W.LINE_STRIP)}else Q.isPoints?Pt.setMode(W.POINTS):Q.isSprite&&Pt.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const en=Q._multiDrawStarts,Xe=Q._multiDrawCounts,cn=Q._multiDrawCount,$e=Oe?A.get(Oe).bytesPerElement:1,Ti=Qe.get(te).currentProgram.getUniforms();for(let un=0;un<cn;un++)Ti.setValue(W,"_gl_DrawID",un),Pt.render(en[un]/$e,Xe[un])}else if(Q.isInstancedMesh)Pt.renderInstances(qe,zt,Q.count);else if(ae.isInstancedBufferGeometry){const en=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Xe=Math.min(ae.instanceCount,en);Pt.renderInstances(qe,zt,Xe)}else Pt.render(qe,zt)};function ss(b,z,ae,te){Z!==null&&b.isNodeMaterial&&Z.setObject(te,b),dt===!0&&he.setState(b,ae,!1),b.transparent===!0&&b.side===Ji&&b.forceSinglePass===!1?(b.side=Xn,b.needsUpdate=!0,Ur(b,z,te),b.side=es,b.needsUpdate=!0,Ur(b,z,te),b.side=Ji):Ur(b,z,te)}this.compile=function(b,z,ae=null){ae===null&&(ae=b),Z!==null&&Z.renderStart(b,z,ae),N=fe.get(ae),N.init(z),R.push(N),ae.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(N.pushLight(Q),Q.castShadow&&N.pushShadow(Q))}),b!==ae&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(N.pushLight(Q),Q.castShadow&&N.pushShadow(Q))}),N.setupLights(),Z!==null&&Z.updateLights(N.state.lightsArray),Bt=this.localClippingEnabled,dt=he.init(this.clippingPlanes,Bt),dt===!0&&he.setGlobalState(this.clippingPlanes,z),Z!==null&&Te.render(N.state.shadowsArray,ae,z);const te=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ne=Q.material;if(Ne)if(Array.isArray(Ne))for(let We=0;We<Ne.length;We++){const Pe=Ne[We];ss(Pe,ae,z,Q),te.add(Pe)}else ss(Ne,ae,z,Q),te.add(Ne)}),N=R.pop(),Z!==null&&Z.renderEnd(),te},this.compileAsync=function(b,z,ae=null){const te=this.compile(b,z,ae);return new Promise(Q=>{function Ne(){if(te.forEach(function(We){const Oe=Qe.get(We).currentProgram;(Oe===void 0||Oe.isReady())&&te.delete(We)}),te.size===0){Q(b);return}setTimeout(Ne,10)}Ot.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let na=null;function Ql(b){na&&na(b)}function Qa(){wi.stop()}function Ei(){wi.start()}const wi=new Wg;wi.setAnimationLoop(Ql),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(b){na=b,ge.setAnimationLoop(b),b===null?wi.stop():wi.start()},ge.addEventListener("sessionstart",Qa),ge.addEventListener("sessionend",Ei),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;Z!==null&&Z.renderStart(b,z);const ae=ge.enabled===!0&&ge.isPresenting===!0,te=V!==null&&(j===null||ae)&&V.begin(k,j);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(z),z=ge.getCamera()),b.isScene===!0&&b.onBeforeRender(k,b,z,j),N=fe.get(b,R.length),N.init(z),N.state.textureUnits=rt.getTextureUnits(),R.push(N),Nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?mt.setFromArrayCamera(z):ut.setFromProjectionMatrix(Nt,Mi,z.reversedDepth),Bt=this.localClippingEnabled,dt=he.init(this.clippingPlanes,Bt),U=Ce.get(b,x.length),U.init(),x.push(U),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){const We=k.xr.getDepthSensingMesh();We!==null&&as(We,z,-1/0,k.sortObjects)}as(b,z,0,k.sortObjects),U.finish(),Z!==null&&Z.updateLights(N.state.lightsArray),k.sortObjects===!0&&U.sort(ke,vt),ln=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ln&&ze.addToRenderList(U,b),this.info.autoReset===!0&&this.info.reset(),dt===!0&&he.beginShadows();const Q=N.state.shadowsArray;if(Te.render(Q,b,z),dt===!0&&he.endShadows(),(te&&V.hasRenderPass())===!1){const We=U.opaque,Pe=U.transmissive;if(N.setupLights(),z.isArrayCamera){const Oe=z.cameras;if(Pe.length>0)for(let Ze=0,et=Oe.length;Ze<et;Ze++){const ft=Oe[Ze];ia(We,Pe,b,ft)}ln&&ze.render(b);for(let Ze=0,et=Oe.length;Ze<et;Ze++){const ft=Oe[Ze];eo(U,b,ft,ft.viewport)}}else Pe.length>0&&ia(We,Pe,b,z),ln&&ze.render(b),eo(U,b,z)}j!==null&&$===0&&(rt.updateMultisampleRenderTarget(j),rt.updateRenderTargetMipmap(j)),te&&V.end(k),b.isScene===!0&&b.onAfterRender(k,b,z),Le.resetDefaultState(),q=-1,K=null,R.pop(),R.length>0?(N=R[R.length-1],rt.setTextureUnits(N.state.textureUnits),dt===!0&&he.setGlobalState(k.clippingPlanes,N.state.camera)):N=null,x.pop(),x.length>0?U=x[x.length-1]:U=null,Z!==null&&Z.renderEnd()};function as(b,z,ae,te){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)ae=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)N.pushLight(b),b.castShadow&&N.pushShadow(b);else if(b.isSprite){const We=z.isArrayCamera?mt:ut;if(!b.frustumCulled||b.intersectsFrustum(We)){te&&_t.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Nt);const Pe=_e.update(b),Oe=b.material;Oe.visible&&U.push(b,Pe,Oe,ae,_t.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const We=z.isArrayCamera?mt:ut;if(!b.frustumCulled||b.intersectsFrustum(We)){const Pe=_e.update(b),Oe=b.material;if(te&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),_t.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),_t.copy(Pe.boundingSphere.center)),_t.applyMatrix4(b.matrixWorld).applyMatrix4(Nt)),Array.isArray(Oe)){const Ze=Pe.groups;for(let et=0,ft=Ze.length;et<ft;et++){const qe=Ze[et],ht=Oe[qe.materialIndex];ht&&ht.visible&&U.push(b,Pe,ht,ae,_t.z,qe,z)}}else Oe.visible&&U.push(b,Pe,Oe,ae,_t.z,null,z)}}}const Ne=b.children;for(let We=0,Pe=Ne.length;We<Pe;We++)as(Ne[We],z,ae,te)}function eo(b,z,ae,te){const{opaque:Q,transmissive:Ne,transparent:We}=b;N.setupLightsView(ae),dt===!0&&he.setGlobalState(k.clippingPlanes,ae),te&&Re.viewport(F.copy(te)),Q.length>0&&Fr(Q,z,ae),Ne.length>0&&Fr(Ne,z,ae),We.length>0&&Fr(We,z,ae),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ia(b,z,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[te.id]===void 0){const qe=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[te.id]=new Ui(1,1,{generateMipmaps:!0,type:qe?Bi:Jn,minFilter:js,samples:Math.max(4,Ft.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const Ne=N.state.transmissionRenderTarget[te.id],We=te.viewport||F;Ne.setSize(We.z*k.transmissionResolutionScale,We.w*k.transmissionResolutionScale);const Pe=k.getRenderTarget(),Oe=k.getActiveCubeFace(),Ze=k.getActiveMipmapLevel();k.setRenderTarget(Ne),k.getClearColor(ne),me=k.getClearAlpha(),me<1&&k.setClearColor(16777215,.5),k.clear(),ln&&ze.render(ae);const et=k.toneMapping;k.toneMapping=nr;const ft=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),N.setupLightsView(te),dt===!0&&he.setGlobalState(k.clippingPlanes,te),Fr(b,ae,te),rt.updateMultisampleRenderTarget(Ne),rt.updateRenderTargetMipmap(Ne),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ht=0,zt=z.length;ht<zt;ht++){const Lt=z[ht],{object:Pt,geometry:en,material:Xe,group:cn}=Lt;if(Xe.side===Ji&&Pt.layers.test(te.layers)){const $e=Xe.side;Xe.side=Xn,Xe.needsUpdate=!0,ra(Pt,ae,te,en,Xe,cn),Xe.side=$e,Xe.needsUpdate=!0,qe=!0}}qe===!0&&(rt.updateMultisampleRenderTarget(Ne),rt.updateRenderTargetMipmap(Ne))}k.setRenderTarget(Pe,Oe,Ze),k.setClearColor(ne,me),ft!==void 0&&(te.viewport=ft),k.toneMapping=et}function Fr(b,z,ae){const te=z.isScene===!0?z.overrideMaterial:null;for(let Q=0,Ne=b.length;Q<Ne;Q++){const We=b[Q],{object:Pe,geometry:Oe,group:Ze}=We;let et=We.material;et.allowOverride===!0&&te!==null&&(et=te),Pe.layers.test(ae.layers)&&ra(Pe,z,ae,Oe,et,Ze)}}function ra(b,z,ae,te,Q,Ne){Z!==null&&Q.isNodeMaterial&&Z.setObject(b,Q),b.onBeforeRender(k,z,ae,te,Q,Ne),b.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(k,z,ae,te,b,Ne),Q.transparent===!0&&Q.side===Ji&&Q.forceSinglePass===!1?(Q.side=Xn,Q.needsUpdate=!0,k.renderBufferDirect(ae,z,te,Q,b,Ne),Q.side=es,Q.needsUpdate=!0,k.renderBufferDirect(ae,z,te,Q,b,Ne),Q.side=Ji):k.renderBufferDirect(ae,z,te,Q,b,Ne),b.onAfterRender(k,z,ae,te,Q,Ne)}function sa(b){let z=0;for(const ae of b)ae.texture!==null&&z++;return z}function Ur(b,z,ae){z.isScene!==!0&&(z=Kt);const te=Qe.get(b),Q=N.state.lights,Ne=N.state.shadowsArray,We=Q.state.version,Pe=pe.getParameters(b,Q.state,Ne,z,ae,N.state.lightProbeGridArray),Oe=pe.getProgramCacheKey(Pe);let Ze=te.programs;te.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,te.fog=z.fog;const et=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;te.envMap=D.get(b.envMap||te.environment,et),te.envMapRotation=te.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ze===void 0&&(b.addEventListener("dispose",at),Ze=new Map,te.programs=Ze,te.programVariants=new Map);let ft=Ze.get(Oe);if(ft!==void 0){if(te.currentProgram===ft&&te.lightsStateVersion===We)return to(b,Pe),ft}else Pe.uniforms=pe.getUniforms(b),Z!==null&&b.isNodeMaterial&&Z.build(b,ae,Pe),b.onBeforeCompile(Pe,k),ft=pe.acquireProgram(Pe,Oe),Ze.set(Oe,ft),te.uniforms=Pe.uniforms;const qe=te.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(qe.clippingPlanes=he.uniform),to(b,Pe),te.needsLights=os(b),te.lightsStateVersion=We,te.needsLights&&(qe.ambientLightColor.value=Q.state.ambient,qe.sunLights.value=Q.state.sun,qe.sunLightShadows.value=Q.state.sunShadow,qe.directionalLights.value=Q.state.directional,qe.directionalLightShadows.value=Q.state.directionalShadow,qe.spotLights.value=Q.state.spot,qe.spotLightShadows.value=Q.state.spotShadow,qe.rectAreaLights.value=Q.state.rectArea,qe.ltc_1.value=Q.state.rectAreaLTC1,qe.ltc_2.value=Q.state.rectAreaLTC2,qe.pointLights.value=Q.state.point,qe.pointLightShadows.value=Q.state.pointShadow,qe.hemisphereLights.value=Q.state.hemi,qe.sunShadowMatrix.value=Q.state.sunShadowMatrix,qe.sunShadowCascade.value=Q.state.sunShadowCascade,qe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,qe.spotLightMatrix.value=Q.state.spotLightMatrix,qe.spotLightMap.value=Q.state.spotLightMap,qe.pointShadowMatrix.value=Q.state.pointShadowMatrix),te.numLightProbeGrids=sa(N.state.lightProbeGridArray),te.currentProgram=ft,te.uniformsList=null,ft}function ec(b,z,ae,te,Q){const Ne=Qe.get(b),We=Ne.currentProgram.id+","+te+","+Q;let Pe=Ne.programVariants.get(We);return Pe===void 0?(Pe=Ur(b,z,ae),Ne.programVariants.set(We,Pe)):(Ne.currentProgram=Pe,Ne.uniformsList=null,Ne.outputColorSpace=te,Ne.toneMapping=Q),Pe}function qt(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=kl.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function to(b,z){const ae=Qe.get(b);ae.outputColorSpace=z.outputColorSpace,ae.batching=z.batching,ae.batchingColor=z.batchingColor,ae.instancing=z.instancing,ae.instancingColor=z.instancingColor,ae.instancingMorph=z.instancingMorph,ae.skinning=z.skinning,ae.morphTargets=z.morphTargets,ae.morphNormals=z.morphNormals,ae.morphColors=z.morphColors,ae.morphTargetsCount=z.morphTargetsCount,ae.numClippingPlanes=z.numClippingPlanes,ae.numIntersection=z.numClipIntersection,ae.vertexAlphas=z.vertexAlphas,ae.vertexTangents=z.vertexTangents,ae.toneMapping=z.toneMapping}function aa(b,z,ae,te,Q){z.isScene!==!0&&(z=Kt),rt.resetTextureUnits();const Ne=z.fog,We=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?z.environment:null,Pe=j===null?k.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Mt.workingColorSpace,Oe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ze=D.get(te.envMap||We,Oe),et=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ft=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),qe=!!ae.morphAttributes.position,ht=!!ae.morphAttributes.normal,zt=!!ae.morphAttributes.color;let Lt=nr;te.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Lt=k.toneMapping);const Pt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,en=Pt!==void 0?Pt.length:0,Xe=Qe.get(te),cn=N.state.lights;if(dt===!0&&(Bt===!0||b!==K)){const Tt=b===K&&te.id===q;he.setState(te,b,Tt)}let $e=!1,Ti=!1;te.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==cn.state.version||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==Ze||te.fog===!0&&Xe.fog!==Ne||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==he.numPlanes||Xe.numIntersection!==he.numIntersection)||Xe.vertexAlphas!==et||Xe.vertexTangents!==ft||Xe.morphTargets!==qe||Xe.morphNormals!==ht||Xe.morphColors!==zt||Xe.morphTargetsCount!==en||Xe.numLightProbeGrids!==sa(N.state.lightProbeGridArray)?$e=!0:(Xe.outputColorSpace!==Pe||Xe.toneMapping!==Lt)&&(Ti=!0):($e=!0,Xe.__version=te.version);let un=Xe.currentProgram;($e===!0||Ti===!0)&&(un=Ti===!0?ec(te,z,Q,Pe,Lt):Ur(te,z,Q),Z&&te.isNodeMaterial&&Z.onUpdateProgram(te,un,Xe));let sr=!1,ui=!1,Ai=!1;const yt=un.getUniforms(),tn=Xe.uniforms;if(Re.useProgram(un.program)&&(sr=!0,ui=!0,Ai=!0),te.id!==q&&(q=te.id,ui=!0),sr||K!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),yt.setValue(W,"projectionMatrix",b.projectionMatrix),yt.setValue(W,"viewMatrix",b.matrixWorldInverse);const Ut=yt.map.cameraPosition;Ut!==void 0&&Ut.setValue(W,kt.setFromMatrixPosition(b.matrixWorld)),Ft.logarithmicDepthBuffer&&yt.setValue(W,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&yt.setValue(W,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,ui=!0,Ai=!0)}if(Xe.needsLights&&(cn.state.sunShadowMap.length>0&&yt.setValue(W,"sunShadowMap",cn.state.sunShadowMap,rt),cn.state.directionalShadowMap.length>0&&yt.setValue(W,"directionalShadowMap",cn.state.directionalShadowMap,rt),cn.state.spotShadowMap.length>0&&yt.setValue(W,"spotShadowMap",cn.state.spotShadowMap,rt),cn.state.pointShadowMap.length>0&&yt.setValue(W,"pointShadowMap",cn.state.pointShadowMap,rt)),Q.isSkinnedMesh){yt.setOptional(W,Q,"bindMatrix"),yt.setOptional(W,Q,"bindMatrixInverse");const Tt=Q.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),yt.setValue(W,"boneTexture",Tt.boneTexture,rt))}Q.isBatchedMesh&&(yt.setOptional(W,Q,"batchingTexture"),yt.setValue(W,"batchingTexture",Q._matricesTexture,rt),yt.setOptional(W,Q,"batchingIdTexture"),yt.setValue(W,"batchingIdTexture",Q._indirectTexture,rt),yt.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&yt.setValue(W,"batchingColorTexture",Q._colorsTexture,rt));const Tn=ae.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&B.update(Q,ae,un),(ui||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,yt.setValue(W,"receiveShadow",Q.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&z.environment!==null&&(tn.envMapIntensity.value=z.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=R1()),ui){if(yt.setValue(W,"toneMappingExposure",k.toneMappingExposure),Xe.needsLights&&no(tn,Ai),Ne&&te.fog===!0&&be.refreshFogUniforms(tn,Ne),be.refreshMaterialUniforms(tn,te,xe,De,N.state.transmissionRenderTarget[b.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Tt=L;let Ut=0;for(const dn of N.state.lightProbeGridArray)dn.texture!==null&&(Tt.textures[Ut]=dn.texture,Tt.min[Ut]=dn.boundingBox.min,Tt.max[Ut]=dn.boundingBox.max,Tt.resolution[Ut]=dn.resolution,Tt.intensity[Ut]=dn.intensity,Ut++);for(const dn in Tt)Tt[dn].length=Ut;tn.probesSH.value=Tt.textures,tn.probesMin.value=Tt.min,tn.probesMax.value=Tt.max,tn.probesResolution.value=Tt.resolution,tn.probesIntensity.value=Tt.intensity}kl.upload(W,qt(Xe),tn,rt)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(kl.upload(W,qt(Xe),tn,rt),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&yt.setValue(W,"center",Q.center),yt.setValue(W,"modelViewMatrix",Q.modelViewMatrix),yt.setValue(W,"normalMatrix",Q.normalMatrix),yt.setValue(W,"modelMatrix",Q.matrixWorld),te.uniformsGroups!==void 0){const Tt=te.uniformsGroups;for(let Ut=0,dn=Tt.length;Ut<dn;Ut++){const ar=Tt[Ut];Fe.update(ar,un),Fe.bind(ar,un)}}return un}function no(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function os(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,z,ae){const te=Qe.get(b);te.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Qe.get(b.texture).__webglTexture=z,Qe.get(b.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const ae=Qe.get(b);ae.__webglFramebuffer=z,ae.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,ae=0){j=b,de=z,$=ae;let te=null,Q=!1,Ne=!1;if(b){const Pe=Qe.get(b);if(Pe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(W.FRAMEBUFFER,Pe.__webglFramebuffer),F.copy(b.viewport),J.copy(b.scissor),Ie=b.scissorTest,Re.viewport(F),Re.scissor(J),Re.setScissorTest(Ie),q=-1;return}else if(Pe.__webglFramebuffer===void 0)rt.setupRenderTarget(b);else if(Pe.__hasExternalTextures)rt.rebindTextures(b,Qe.get(b.texture).__webglTexture,Qe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const et=b.depthTexture;if(Pe.__boundDepthTexture!==et){if(et!==null&&Qe.has(et)&&(b.width!==et.image.width||b.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(b)}}const Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ne=!0);const Ze=Qe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ze[z])?te=Ze[z][ae]:te=Ze[z],Q=!0):b.samples>0&&rt.useMultisampledRTT(b)===!1?te=Qe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ze)?te=Ze[ae]:te=Ze,F.copy(b.viewport),J.copy(b.scissor),Ie=b.scissorTest}else F.copy(Je).multiplyScalar(xe).round(),J.copy(wt).multiplyScalar(xe).round(),Ie=bt;if(ae!==0&&(te=G),Re.bindFramebuffer(W.FRAMEBUFFER,te)&&Re.drawBuffers(b,te),Re.viewport(F),Re.scissor(J),Re.setScissorTest(Ie),Q){const Pe=Qe.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pe.__webglTexture,ae)}else if(Ne){const Pe=z;for(let Oe=0;Oe<b.textures.length;Oe++){const Ze=Qe.get(b.textures[Oe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Oe,Ze.__webglTexture,ae,Pe)}}else if(b!==null&&ae!==0){const Pe=Qe.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Pe.__webglTexture,ae)}q=-1};function io(b){const z=Qe.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Ft.textureFormatReadable(b.format),z.__typeReadable=Ft.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,ae,te,Q,Ne,We,Pe=0){if(!(b&&b.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){const Ze=Re.getBoundFramebuffer(W.READ_FRAMEBUFFER);Re.bindFramebuffer(W.READ_FRAMEBUFFER,Oe);try{const et=b.textures[Pe],ft=et.format,qe=et.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pe);const ht=io(et);if(ht.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-te&&ae>=0&&ae<=b.height-Q&&W.readPixels(z,ae,te,Q,we.convert(ft),we.convert(qe),Ne)}finally{Re.bindFramebuffer(W.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(b,z,ae,te,Q,Ne,We,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(z>=0&&z<=b.width-te&&ae>=0&&ae<=b.height-Q){const Ze=Re.getBoundFramebuffer(W.READ_FRAMEBUFFER);Re.bindFramebuffer(W.READ_FRAMEBUFFER,Oe);const et=b.textures[Pe],ft=et.format,qe=et.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pe);const ht=io(et);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const zt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,zt),W.bufferData(W.PIXEL_PACK_BUFFER,Ne.byteLength,W.STREAM_READ),W.readPixels(z,ae,te,Q,we.convert(ft),we.convert(qe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(W.READ_FRAMEBUFFER,Ze);const Lt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Gv(W,Lt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,zt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ne),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(zt),W.deleteSync(Lt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,ae=0){const te=Math.pow(2,-ae),Q=Math.floor(b.image.width*te),Ne=Math.floor(b.image.height*te),We=z!==null?z.x:0,Pe=z!==null?z.y:0;rt.setTexture2D(b,0),Re.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,We,Pe,Q,Ne),Re.unbindTexture()},this.copyTextureToTexture=function(b,z,ae=null,te=null,Q=0,Ne=0){let We,Pe,Oe,Ze,et,ft,qe,ht,zt;const Lt=b.isCompressedTexture?b.mipmaps[Ne]:b.image;if(ae!==null)We=ae.max.x-ae.min.x,Pe=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,Ze=ae.min.x,et=ae.min.y,ft=ae.isBox3?ae.min.z:0;else{const yt=Math.pow(2,-Q);We=Math.floor(b.width*yt),Pe=Math.floor(b.height*yt),b.isDataArrayTexture?Oe=Lt.depth:b.isData3DTexture?Oe=Math.floor(Lt.depth*yt):Oe=1,Ze=0,et=0,ft=0}te!==null?(qe=te.x,ht=te.y,zt=te.z):(qe=0,ht=0,zt=0);const Pt=we.convert(z.format),en=we.convert(z.type);let Xe;z.isData3DTexture?(rt.setTexture3D(z,0),Xe=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(rt.setTexture2DArray(z,0),Xe=W.TEXTURE_2D_ARRAY):(rt.setTexture2D(z,0),Xe=W.TEXTURE_2D),Re.activeTexture(W.TEXTURE0),Re.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),Re.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Re.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);const cn=Re.getParameter(W.UNPACK_ROW_LENGTH),$e=Re.getParameter(W.UNPACK_IMAGE_HEIGHT),Ti=Re.getParameter(W.UNPACK_SKIP_PIXELS),un=Re.getParameter(W.UNPACK_SKIP_ROWS),sr=Re.getParameter(W.UNPACK_SKIP_IMAGES);Re.pixelStorei(W.UNPACK_ROW_LENGTH,Lt.width),Re.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt.height),Re.pixelStorei(W.UNPACK_SKIP_PIXELS,Ze),Re.pixelStorei(W.UNPACK_SKIP_ROWS,et),Re.pixelStorei(W.UNPACK_SKIP_IMAGES,ft);const ui=b.isDataArrayTexture||b.isData3DTexture,Ai=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const yt=Qe.get(b),tn=Qe.get(z),Tn=Qe.get(yt.__renderTarget),Tt=Qe.get(tn.__renderTarget);Re.bindFramebuffer(W.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ut=0;Ut<Oe;Ut++)ui&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qe.get(b).__webglTexture,Q,ft+Ut),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qe.get(z).__webglTexture,Ne,zt+Ut)),W.blitFramebuffer(Ze,et,Ze+We,et+Pe,qe,ht,qe+We,ht+Pe,W.DEPTH_BUFFER_BIT,W.NEAREST);Re.bindFramebuffer(W.READ_FRAMEBUFFER,null),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||Qe.has(b)){const yt=Qe.get(b),tn=Qe.get(z);Re.bindFramebuffer(W.READ_FRAMEBUFFER,re),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,se);for(let Tn=0;Tn<Oe;Tn++)ui?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,yt.__webglTexture,Q,ft+Tn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yt.__webglTexture,Q),Ai?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,tn.__webglTexture,Ne,zt+Tn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,tn.__webglTexture,Ne),Q!==0?W.blitFramebuffer(Ze,et,Ze+We,et+Pe,qe,ht,qe+We,ht+Pe,W.COLOR_BUFFER_BIT,W.NEAREST):Ai?W.copyTexSubImage3D(Xe,Ne,qe,ht,zt+Tn,Ze,et,We,Pe):W.copyTexSubImage2D(Xe,Ne,qe,ht,Ze,et,We,Pe);Re.bindFramebuffer(W.READ_FRAMEBUFFER,null),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ai?b.isDataTexture||b.isData3DTexture?W.texSubImage3D(Xe,Ne,qe,ht,zt,We,Pe,Oe,Pt,en,Lt.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(Xe,Ne,qe,ht,zt,Lt.width,Lt.height,Oe,Pt,Lt.data):W.texSubImage3D(Xe,Ne,qe,ht,zt,We,Pe,Oe,Pt,en,Lt):b.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ne,qe,ht,We,Pe,Pt,en,Lt.data):b.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ne,qe,ht,Lt.width,Lt.height,Pt,Lt.data):W.texSubImage2D(W.TEXTURE_2D,Ne,qe,ht,We,Pe,Pt,en,Lt);Re.pixelStorei(W.UNPACK_ROW_LENGTH,cn),Re.pixelStorei(W.UNPACK_IMAGE_HEIGHT,$e),Re.pixelStorei(W.UNPACK_SKIP_PIXELS,Ti),Re.pixelStorei(W.UNPACK_SKIP_ROWS,un),Re.pixelStorei(W.UNPACK_SKIP_IMAGES,sr),Ne===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(Xe),Re.unbindTexture()},this.initRenderTarget=function(b){Qe.get(b).__webglFramebuffer===void 0&&rt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?rt.setTextureCube(b,0):b.isData3DTexture?rt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?rt.setTexture2DArray(b,0):rt.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){de=0,$=0,j=null,Re.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}function N1(){const s=Ct.useRef(null);return Ct.useEffect(()=>{const e=s.current;if(!e)return;const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=new a_;r.fog=new xf(2037521,.042);const o=new li(52,window.innerWidth/window.innerHeight,.1,120);o.position.set(0,2.8,12.5);const c=new C1({antialias:!0,alpha:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),c.setSize(window.innerWidth,window.innerHeight),c.toneMapping=lf,c.toneMappingExposure=1.15,e.appendChild(c.domElement);const u=new C_(16768949,.65);r.add(u);const f=new R_(16108398,2.1);f.position.set(6,10,4),r.add(f);const p=new ud(13135149,18,28);p.position.set(-4,3.5,4),r.add(p);const m=new ud(3718648,8,18);m.position.set(5.5,2.6,-4),r.add(m);const g=new ud(11032055,8,18);g.position.set(-5.5,2.6,-9),r.add(g);const M=new Dr(3.8,.25,28),v=new Ar({color:9263666,roughness:.34,metalness:.12}),E=new En(M,v);E.position.set(0,-.12,-4),r.add(E);const w=new Dr(.45,.18,28),C=new Ar({color:2498072,roughness:.7}),y=new En(w,C);y.position.set(-2.12,-.16,-4);const S=new En(w,C);S.position.set(2.12,-.16,-4),r.add(y,S);const P=new Dr(.08,.02,26),O=new Ar({color:14263361,emissive:14263361,emissiveIntensity:.25,roughness:.4}),L=new En(P,O);L.position.set(-1.86,.01,-4);const U=new En(P,O);U.position.set(1.86,.01,-4),r.add(L,U);const N=new _f(.42,32,32),x=new Ar({color:1972502,roughness:.14,metalness:.55,emissive:3875860,emissiveIntensity:.18}),R=new En(N,x);R.position.set(0,.42,6.2),r.add(R);const V=new Xl(.11,.17,.92,16),k=new Ar({color:16249317,roughness:.28,metalness:.08}),Y=new Xl(.135,.14,.11,16),Z=new Ar({color:13135149,emissive:13135149,emissiveIntensity:.25,roughness:.35}),G=[];[[0],[-.45,.45],[-.9,0,.9],[-1.35,-.45,.45,1.35]].forEach((mt,dt)=>{mt.forEach((Bt,Nt)=>{const kt=new Wa,_t=new En(V,k);_t.position.y=.46;const Kt=new En(Y,Z);Kt.position.y=.64,kt.add(_t,Kt);const ln=-8.5-dt*.72;kt.position.set(Bt,0,ln),r.add(kt),G.push({group:kt,baseX:Bt,baseZ:ln,scatterX:(Bt===0?(Nt%2===0?1:-1)*.8:Math.sign(Bt)*1.9)+dt*.2,scatterZ:-1.4-dt*.55,rotDir:(Bt>=0?1:-1)*(1.2+dt*.25)})})});const se=new yf(2.1,.06,16,64),de=new Ar({color:3718648,emissive:3718648,emissiveIntensity:1.2,roughness:.2}),$=new En(se,de);$.position.set(4.8,2.5,-5.5),$.rotation.y=-.5,r.add($);const j=new Ar({color:11032055,emissive:11032055,emissiveIntensity:1.2,roughness:.2}),q=new En(se,j);q.position.set(-4.8,2.5,-10.5),q.rotation.y=.5,r.add(q);const K=160,F=new Float32Array(K*3);for(let mt=0;mt<K;mt++)F[mt*3]=(Math.random()-.5)*26,F[mt*3+1]=Math.random()*10,F[mt*3+2]=(Math.random()-.5)*32-4;const J=new ci;J.setAttribute("position",new Pr(F,3));const Ie=new Ug({color:16108398,size:.11,transparent:!0,opacity:.72}),ne=new v_(J,Ie);r.add(ne);let me=0,Me=0,De=0,xe=0;const ke=()=>{const mt=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);me=Math.min(1,Math.max(0,window.scrollY/mt))},vt=mt=>{De=(mt.clientX/window.innerWidth-.5)*2,xe=(mt.clientY/window.innerHeight-.5)*2},Je=()=>{o.aspect=window.innerWidth/window.innerHeight,o.updateProjectionMatrix(),c.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("scroll",ke,{passive:!0}),window.addEventListener("pointermove",vt,{passive:!0}),window.addEventListener("resize",Je),ke();const wt=new P_;let bt=0;const ut=()=>{bt=requestAnimationFrame(ut);const mt=wt.getElapsedTime();Me+=(me-Me)*(t?1:.08);const dt=Me;o.position.x=Math.sin(dt*Math.PI*1.35)*2.2+De*.65,o.position.y=2.8+Math.sin(dt*Math.PI)*1.9-xe*.35,o.position.z=12.2-dt*16.5,o.lookAt(De*.4,.9-dt*.2,-8.5-dt*4.5);const Bt=Math.min(1,dt*1.85);R.position.z=6.2-Bt*15.2,R.position.x=Math.sin(Bt*Math.PI)*.25,R.rotation.x=-Bt*Math.PI*7;const Nt=Math.max(0,Math.min(1,(dt-.38)/.32)),kt=1-Math.pow(1-Nt,3);G.forEach(_t=>{_t.group.position.x=_t.baseX+_t.scatterX*kt,_t.group.position.z=_t.baseZ+_t.scatterZ*kt,_t.group.position.y=Math.sin(kt*Math.PI)*.85,_t.group.rotation.z=_t.rotDir*kt*1.1,_t.group.rotation.x=-kt*.9}),$.rotation.z=mt*.35+dt*2.2,q.rotation.z=-mt*.35-dt*2.2,ne.rotation.y=mt*.03+dt*.35,ne.position.y=Math.sin(mt*.4)*.25,c.render(r,o)};return ut(),()=>{cancelAnimationFrame(bt),window.removeEventListener("scroll",ke),window.removeEventListener("pointermove",vt),window.removeEventListener("resize",Je),c.dispose(),M.dispose(),v.dispose(),w.dispose(),C.dispose(),P.dispose(),O.dispose(),N.dispose(),x.dispose(),V.dispose(),k.dispose(),Y.dispose(),Z.dispose(),se.dispose(),de.dispose(),j.dispose(),J.dispose(),Ie.dispose(),c.domElement.parentNode===e&&e.removeChild(c.domElement)}},[]),_.jsx("div",{ref:s,className:"pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-85","aria-hidden":"true"})}function P1({page:s,lang:e,onNavigate:t,onToggleLang:r,children:o}){const[c,u]=Ct.useState(!1),[f,p]=Ct.useState(0);Ct.useEffect(()=>{const g=()=>{const M=document.documentElement.scrollHeight-window.innerHeight;p(M>0?Math.min(1,Math.max(0,window.scrollY/M)):0)};return window.addEventListener("scroll",g,{passive:!0}),g(),()=>window.removeEventListener("scroll",g)},[s]);const m=g=>{u(!1),t(g)};return _.jsxs("div",{className:"relative min-h-[100svh] flex flex-col bg-[#1F1711]/75",children:[_.jsx(N1,{}),_.jsxs("header",{className:"sticky top-0 z-40 bg-[#F7F1E5]/92 backdrop-blur-md border-b border-[#5A3D28]/15",children:[_.jsxs("div",{className:"mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between px-4 gap-3",children:[_.jsx("button",{type:"button",onClick:()=>m("home"),className:"pressable inline-flex items-center min-h-[44px]","aria-label":"GO.Land Home",children:_.jsx(Uu,{compact:!0})}),_.jsx("nav",{className:"hidden lg:flex items-center gap-1","aria-label":"Main navigation",children:Fu.map(g=>{const M=s===g.id;return _.jsx("button",{type:"button",onClick:()=>m(g.id),className:`pressable rounded-full px-3 py-2 text-sm font-semibold transition-colors ${M?"bg-[#2E4D36] text-[#F7F1E5]":"text-[#2B231D] hover:bg-[#EDE2CE]"}`,children:g.label[e]},g.id)})}),_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsxs("button",{type:"button",onClick:r,className:"pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-[#5A3D28]/25 bg-[#EDE2CE] px-3 text-xs font-bold text-[#1F1B17] hover:bg-[#E2D2B5]","aria-label":e==="en"?"Switch to Hebrew (RTL)":"החלף לאנגלית (LTR)",children:[_.jsx(Jx,{className:"h-4 w-4 text-[#2E4D36]"}),_.jsx("span",{children:e==="en"?"עב":"EN"})]}),_.jsx("button",{type:"button",onClick:()=>u(!0),className:"pressable lg:hidden inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#1F1B17] text-[#F7F1E5]","aria-label":e==="en"?"Open menu":"פתח תפריט",children:_.jsx(em,{className:"h-5 w-5"})})]})]}),_.jsx("div",{className:"h-[3px] w-full bg-transparent overflow-hidden",children:_.jsx("div",{className:"scroll-rail h-full bg-[#C86D2D]",style:{transform:`scaleX(${f})`}})})]}),_.jsx("main",{className:"flex-1 w-full max-w-6xl mx-auto px-4 pt-5 pb-28 lg:pb-14",children:_.jsx("div",{className:"page-enter rounded-[32px] bg-[#F7F1E5]/88 backdrop-blur-md border border-[#D9A441]/25 p-5 sm:p-8 shadow-2xl",children:o},s)}),_.jsx("footer",{className:"wood-surface text-[#F7F1E5] pt-10 pb-28 lg:pb-12 px-4",children:_.jsxs("div",{className:"mx-auto max-w-6xl space-y-8",children:[_.jsx(lg,{lang:e,compact:!0}),_.jsxs("div",{className:"grid gap-8 sm:grid-cols-2 lg:grid-cols-4",children:[_.jsxs("div",{className:"space-y-3",children:[_.jsx(Uu,{light:!0}),_.jsx("p",{className:"font-script text-2xl text-[#D9A441]",children:Gt.tagline[e]}),_.jsx("p",{className:"text-sm text-[#F7F1E5]/75",children:Gt.contact.address[e]})]}),_.jsxs("div",{children:[_.jsx("h3",{className:"font-display text-sm font-bold uppercase tracking-wider text-[#D9A441] mb-3",children:e==="en"?"Explore":"גלו עוד"}),_.jsx("ul",{className:"space-y-1.5 text-sm",children:Fu.map(g=>_.jsx("li",{children:_.jsx("button",{type:"button",onClick:()=>m(g.id),className:"text-[#F7F1E5]/85 hover:text-[#D9A441] py-0.5",children:g.label[e]})},g.id))})]}),_.jsxs("div",{children:[_.jsx("h3",{className:"font-display text-sm font-bold uppercase tracking-wider text-[#D9A441] mb-3",children:e==="en"?"Community":"קהילה"}),_.jsx("ul",{className:"space-y-1.5 text-sm",children:tm.map(g=>_.jsx("li",{children:_.jsx("button",{type:"button",onClick:()=>m(g.id),className:"text-[#F7F1E5]/85 hover:text-[#D9A441] py-0.5",children:g.label[e]})},g.id))})]}),_.jsxs("div",{className:"space-y-2 text-sm",children:[_.jsx("h3",{className:"font-display text-sm font-bold uppercase tracking-wider text-[#D9A441] mb-3",children:e==="en"?"Talk to us":"דברו איתנו"}),_.jsx("p",{children:_.jsx("a",{href:Gt.contact.phoneHref,className:"hover:text-[#D9A441]",dir:"ltr",children:Gt.contact.phoneDisplay})}),_.jsx("p",{children:_.jsx("a",{href:`mailto:${Gt.contact.email}`,className:"hover:text-[#D9A441]",children:Gt.contact.email})}),_.jsxs("p",{className:"text-[#F7F1E5]/70 pt-2",children:["Facebook · Instagram · TikTok:"," ",_.jsx("span",{className:"brand-lock text-xs text-[#F7F1E5]",children:"GO.Land"})]})]})]}),_.jsxs("div",{className:"border-t border-[#F7F1E5]/12 pt-4 text-xs text-[#F7F1E5]/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2",children:[_.jsxs("span",{children:["© 2026 ",_.jsx("span",{className:"brand-lock text-[#F7F1E5]/80",children:"GO.Land"})," — Katzrin, Golan Heights."]}),_.jsx("span",{children:e==="en"?"Glatt kosher meat kitchen • Closed Shabbat & chagim":"מטבח בשרי גלאט כשר • סגור בשבתות ובחגים"})]})]})}),_.jsx("a",{href:Gt.contact.whatsappHref,target:"_blank",rel:"noreferrer","aria-label":"WhatsApp GO.Land",className:"pressable hidden lg:inline-flex fixed bottom-6 end-6 z-40 h-14 w-14 items-center justify-center rounded-full bg-[#2E4D36] text-[#F7F1E5] shadow-lg ring-2 ring-[#D9A441]/60 hover:bg-[#233c2a]",children:_.jsx(pd,{className:"h-6 w-6"})}),_.jsx("nav",{"aria-label":e==="en"?"Quick mobile actions":"פעולות מהירות",className:"lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1F1B17]/95 backdrop-blur-md border-t border-[#D9A441]/30 px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]",children:_.jsxs("div",{className:"grid grid-cols-4 gap-1",children:[_.jsxs("a",{href:Gt.contact.phoneHref,className:"pressable flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#F7F1E5]",children:[_.jsx(og,{className:"h-4 w-4 text-[#D9A441]"}),_.jsx("span",{children:e==="en"?"Call":"חייגו"})]}),_.jsxs("a",{href:Gt.contact.whatsappHref,target:"_blank",rel:"noreferrer",className:"pressable flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#F7F1E5]",children:[_.jsx(pd,{className:"h-4 w-4 text-[#6EE7B7]"}),_.jsx("span",{children:"WhatsApp"})]}),_.jsxs("button",{type:"button",onClick:()=>m("parties"),className:"pressable flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#C86D2D] text-[11px] font-bold text-[#F7F1E5]",children:[_.jsx($x,{className:"h-4 w-4"}),_.jsx("span",{children:e==="en"?"Book":"הזמנה"})]}),_.jsxs("button",{type:"button",onClick:()=>u(!0),className:"pressable flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#F7F1E5]",children:[_.jsx(em,{className:"h-4 w-4 text-[#D9A441]"}),_.jsx("span",{children:e==="en"?"Pages":"תפריט"})]})]})}),c&&_.jsxs("div",{className:"fixed inset-0 z-50 lg:hidden flex flex-col justify-end",children:[_.jsx("button",{type:"button","aria-label":"Close menu backdrop",onClick:()=>u(!1),className:"backdrop-enter absolute inset-0 bg-[#1F1B17]/65 backdrop-blur-xs"}),_.jsxs("div",{className:"sheet-enter relative z-10 max-h-[84svh] overflow-y-auto rounded-t-[28px] bg-[#F7F1E5] p-5 pb-8 shadow-2xl border-t border-[#5A3D28]/20",children:[_.jsxs("div",{className:"flex items-center justify-between mb-4",children:[_.jsx(Uu,{compact:!0}),_.jsx("button",{type:"button",onClick:()=>u(!1),className:"pressable inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#EDE2CE] text-[#1F1B17]","aria-label":e==="en"?"Close menu":"סגור תפריט",children:_.jsx(av,{className:"h-5 w-5"})})]}),_.jsx("div",{className:"grid grid-cols-2 gap-2",children:Fu.map(g=>_.jsx("button",{type:"button",onClick:()=>m(g.id),className:`pressable min-h-[48px] rounded-2xl px-3.5 text-start text-sm font-bold ${s===g.id?"bg-[#2E4D36] text-[#F7F1E5]":"bg-[#EDE2CE] text-[#1F1B17]"}`,children:g.label[e]},g.id))}),_.jsx("p",{className:"mt-5 mb-2 text-xs font-bold uppercase tracking-wider text-[#655548]",children:e==="en"?"More":"עוד"}),_.jsx("div",{className:"grid grid-cols-2 gap-2",children:tm.map(g=>_.jsx("button",{type:"button",onClick:()=>m(g.id),className:`pressable min-h-[44px] rounded-2xl px-3.5 text-start text-sm font-semibold border border-[#5A3D28]/20 ${s===g.id?"bg-[#C86D2D] text-[#F7F1E5]":"bg-[#F7F1E5] text-[#2B231D]"}`,children:g.label[e]},g.id))})]})]})]})}function D1({lang:s}){const[e,t]=Ct.useState(0);return _.jsxs("div",{className:"relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#3E2B1E] via-[#6D4728] to-[#241B14] border border-[#D9A441]/30 shadow-lg",children:[_.jsxs("svg",{viewBox:"0 0 640 320",className:"w-full h-auto block select-none",role:"img","aria-label":s==="en"?"Animated illustration of golden-hour Golan hills and a bowling ball rolling toward pins":"איור מונפש של הרי הגולן בשעת שקיעה וכדור באולינג מתגלגל לעבר הפינים",children:[_.jsxs("defs",{children:[_.jsxs("linearGradient",{id:"skyGold",x1:"0",y1:"0",x2:"0",y2:"1",children:[_.jsx("stop",{offset:"0%",stopColor:"#2E2219"}),_.jsx("stop",{offset:"55%",stopColor:"#8E5426"}),_.jsx("stop",{offset:"100%",stopColor:"#D9A441"})]}),_.jsxs("linearGradient",{id:"woodLane",x1:"0",y1:"0",x2:"0",y2:"1",children:[_.jsx("stop",{offset:"0%",stopColor:"#7C5230"}),_.jsx("stop",{offset:"100%",stopColor:"#C8935B"})]})]}),_.jsx("rect",{width:"640",height:"190",fill:"url(#skyGold)"}),_.jsx("circle",{cx:"480",cy:"96",r:"46",fill:"#F5CB6E",opacity:"0.9"}),_.jsx("circle",{cx:"480",cy:"96",r:"70",fill:"#F5CB6E",opacity:"0.22"}),_.jsx("path",{d:"M0 156C95 110 185 118 280 148C380 176 475 104 640 132V200H0V156Z",fill:"#2E4D36",opacity:"0.82"}),_.jsx("path",{d:"M0 176C120 138 250 182 370 154C475 130 560 152 640 142V200H0V176Z",fill:"#1F3325"}),_.jsx("polygon",{points:"0,200 640,200 640,320 0,320",fill:"#1F1B17"}),_.jsx("polygon",{points:"10,278 555,212 585,244 25,318",fill:"url(#woodLane)",opacity:"0.95"}),_.jsx("polygon",{points:"210,264 226,262 216,256",fill:"#5A3D28",opacity:"0.5"}),_.jsx("polygon",{points:"245,259 261,257 251,251",fill:"#5A3D28",opacity:"0.5"}),_.jsx("polygon",{points:"280,254 296,252 286,246",fill:"#5A3D28",opacity:"0.5"}),_.jsxs("g",{transform:"translate(520, 178)",children:[_.jsxs("g",{className:"hero-pin-l",children:[_.jsx("rect",{x:"-12",y:"18",width:"9",height:"24",rx:"4.5",fill:"#F7F1E5"}),_.jsx("rect",{x:"-12",y:"23",width:"9",height:"3",fill:"#C86D2D"})]}),_.jsxs("g",{className:"hero-pin-c",children:[_.jsx("rect",{x:"0",y:"12",width:"10",height:"28",rx:"5",fill:"#F7F1E5"}),_.jsx("rect",{x:"0",y:"18",width:"10",height:"3.5",fill:"#C86D2D"})]}),_.jsxs("g",{className:"hero-pin-r",children:[_.jsx("rect",{x:"14",y:"20",width:"9",height:"24",rx:"4.5",fill:"#F7F1E5"}),_.jsx("rect",{x:"14",y:"25",width:"9",height:"3",fill:"#C86D2D"})]})]}),_.jsxs("g",{className:"hero-ball",transform:"translate(260, 232)",children:[_.jsx("circle",{cx:"0",cy:"0",r:"24",fill:"#1F1B17",stroke:"#D9A441",strokeWidth:"2"}),_.jsx("circle",{cx:"-6",cy:"-7",r:"2.6",fill:"#F7F1E5",opacity:"0.7"}),_.jsx("circle",{cx:"3",cy:"-8",r:"2.6",fill:"#F7F1E5",opacity:"0.7"}),_.jsx("circle",{cx:"-1",cy:"-1",r:"2.6",fill:"#F7F1E5",opacity:"0.7"})]}),_.jsxs("g",{transform:"translate(24, 24)",children:[_.jsx("rect",{width:"196",height:"30",rx:"15",fill:"#1F1B17",opacity:"0.72"}),_.jsx("text",{x:"14",y:"20",fill:"#F7F1E5",fontSize:"12",fontWeight:"600",fontFamily:"Rubik, sans-serif",children:s==="en"?"Interactive Lane • No Video":"מסלול אינטראקטיבי • ללא וידאו"})]})]},e),_.jsxs("button",{type:"button",onClick:()=>t(r=>r+1),className:"pressable absolute bottom-3 end-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1F1B17]/85 px-3.5 py-2 text-xs font-semibold text-[#F7F1E5] border border-[#D9A441]/50 hover:bg-[#1F1B17]","aria-label":s==="en"?"Replay bowling roll animation":"הפעל שוב את אנימציית הבאולינג",children:[_.jsx(tv,{className:"h-3.5 w-3.5 text-[#D9A441]"}),s==="en"?"Roll again":"גלגל שוב"]})]})}function Xs({className:s=""}){return _.jsxs("div",{className:`flex items-center justify-center gap-3 py-2 ${s}`,"aria-hidden":"true",children:[_.jsx("svg",{className:"h-3 w-24 text-[#C86D2D]/40",viewBox:"0 0 120 12",fill:"none",children:_.jsx("path",{d:"M2 8C24 3 52 10 82 5C98 2.5 110 6 118 4.5",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round"})}),_.jsxs("svg",{className:"h-5 w-7 text-[#2E4D36]",viewBox:"0 0 36 24",fill:"none",children:[_.jsx("path",{d:"M4 18C14 14 23 11 32 5",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"}),_.jsx("ellipse",{cx:"13",cy:"11",rx:"4.5",ry:"2.2",transform:"rotate(-32 13 11)",fill:"currentColor",opacity:"0.85"}),_.jsx("ellipse",{cx:"22",cy:"13.5",rx:"4.2",ry:"2",transform:"rotate(28 22 13.5)",fill:"currentColor",opacity:"0.72"}),_.jsx("ellipse",{cx:"23",cy:"7.5",rx:"3.8",ry:"1.8",transform:"rotate(-38 23 7.5)",fill:"currentColor",opacity:"0.65"})]}),_.jsx("svg",{className:"h-3 w-24 text-[#C86D2D]/40",viewBox:"0 0 120 12",fill:"none",children:_.jsx("path",{d:"M2 4.5C18 6 42 2.5 68 7C92 10.5 108 4.5 118 8",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round"})})]})}function ta({label:s,sublabel:e="Photo placeholder — swap with real venue image",aspect:t="video",accent:r="warm",rounded:o="card",className:c=""}){const u=t==="square"?"aspect-square":t==="wide"?"aspect-[16/9]":"aspect-[4/3]",f=o==="circle"?"rounded-full":o==="arch"?"rounded-t-[999px] rounded-b-[28px]":"rounded-[24px]",p=r==="vr"?"bg-gradient-to-br from-[#1F1B17] via-[#222B35] to-[#1A3347] ring-2 ring-[#38BDF8]/70":r==="laser"?"bg-gradient-to-br from-[#1F1B17] via-[#2B1E35] to-[#3B1F4F] ring-2 ring-[#A855F7]/70":r==="olive"?"bg-gradient-to-br from-[#2E4D36] via-[#3A5A3E] to-[#1F2F23]":"bg-gradient-to-br from-[#5A3D28] via-[#7A5132] to-[#3B2618]";return _.jsxs("div",{className:`relative overflow-hidden ${u} ${f} ${p} flex flex-col items-center justify-center p-5 text-center text-[#F7F1E5] shadow-md ${c}`,role:"img","aria-label":s,children:[_.jsx("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(circle at 50% 40%, transparent 35%, rgba(18, 13, 9, 0.55) 100%)"}}),_.jsxs("div",{className:"relative z-10 flex flex-col items-center gap-2 max-w-[260px]",children:[_.jsx("span",{className:"inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F1E5]/15 backdrop-blur-xs",children:_.jsx(Kx,{className:"h-5 w-5 text-[#D9A441]"})}),_.jsx("span",{className:"font-display text-sm sm:text-base font-bold tracking-tight leading-snug",children:s}),_.jsx("span",{className:"text-[11px] uppercase tracking-wider text-[#F7F1E5]/75",children:e})]})]})}function L1(s=.12){const e=Ct.useRef(null),[t,r]=Ct.useState(!1);return Ct.useEffect(()=>{const o=e.current;if(!o)return;const c=new IntersectionObserver(u=>{var f;(f=u[0])!=null&&f.isIntersecting&&(r(!0),c.disconnect())},{threshold:s,rootMargin:"0px 0px -40px 0px"});return c.observe(o),()=>c.disconnect()},[s]),{ref:e,visible:t}}function hd({children:s,delay:e=0,className:t=""}){const{ref:r,visible:o}=L1();return _.jsx("div",{ref:r,className:`reveal-block ${o?"is-visible":""} ${t}`,style:{transitionDelay:`${e}ms`},children:s})}function I1({children:s,className:e="",onClick:t}){const r=Ct.useRef(null),o=f=>{const p=r.current;if(!p)return;const m=p.getBoundingClientRect(),g=(f.clientX-m.left)/m.width-.5,M=(f.clientY-m.top)/m.height-.5;p.style.transform=`perspective(700px) rotateX(${(-M*7).toFixed(2)}deg) rotateY(${(g*7).toFixed(2)}deg) translateY(-4px)`},c=()=>{const f=r.current;f&&(f.style.transform="")};return _.jsx("div",{ref:r,role:t?"button":void 0,tabIndex:t?0:void 0,onClick:t,onKeyDown:t?f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),t())}:void 0,onPointerMove:o,onPointerLeave:c,onPointerCancel:c,className:`motion-card ${t?"cursor-pointer":""} ${e}`,children:s})}const F1=[{activity:{en:"Bowling, per game per person",he:"באולינג, למשחק לאדם"},detail:{en:"Shoes included — ₪40 peak / ₪35 off-peak",he:"כולל נעליים — ₪40 שיא / ₪35 שפל"}},{activity:{en:"VR Arena, one 15-minute game",he:"זירת VR, משחק של 15 דקות"},detail:{en:"Up to 6 players — ₪45 per person",he:"עד 6 שחקנים — ₪45 לאדם"}},{activity:{en:"Laser Tag, one 30-minute game",he:"לייזר טאג, משחק של 30 דקות"},detail:{en:"Up to 24 players — ₪45 per person",he:"עד 24 שחקנים — ₪45 לאדם"}},{activity:{en:"Laser Tag, 3 games",he:"לייזר טאג, 3 משחקים"},detail:{en:"₪110 per person",he:"₪110 לאדם"}}],U1=[{activity:{en:"Bowling, per game per person (shoes included)",he:"באולינג, למשחק לאדם (כולל נעליים)"},detail:{en:"₪40 peak / ₪35 off-peak",he:"₪40 שיא / ₪35 שפל"}},{activity:{en:"3-Hour Power Play! (Sun–Thu 1:00–4:00 PM)",he:"פאוור פליי 3 שעות! (א׳–ה׳ 13:00–16:00)"},detail:{en:"₪80 per person",he:"₪80 לאדם"}},{activity:{en:"VR Arena, one 15-minute game",he:"זירת VR, משחק של 15 דקות"},detail:{en:"₪45 per person",he:"₪45 לאדם"}},{activity:{en:"VR Arena, 3 games",he:"זירת VR, 3 משחקים"},detail:{en:"₪110 per person",he:"₪110 לאדם"}},{activity:{en:"Laser Tag, one 30-minute game",he:"לייזר טאג, משחק של 30 דקות"},detail:{en:"₪45 per person",he:"₪45 לאדם"}},{activity:{en:"Laser Tag, 3 games",he:"לייזר טאג, 3 משחקים"},detail:{en:"₪110 per person",he:"₪110 לאדם"}}],Ks={birthday:{price:"₪2,000"},barMitzvah:{price:"₪6,000"},corporate:{price:"₪1,300"},camp:{price:"₪400"}};function O1({lang:s,onNavigate:e}){const t=[{id:"bowling",title:s==="en"?"Bowling":"באולינג",copy:s==="en"?"Ten modern lanes with shoes included and food delivered right to your lane.":"עשרה מסלולים מודרניים, כולל נעליים ואוכל ישר למסלול.",accent:"warm"},{id:"vr-arena",title:s==="en"?"VR Arena":"זירת VR",copy:s==="en"?"A shared virtual-reality game you play with your friends.":"משחק מציאות מדומה משותף שמשחקים עם חברים.",accent:"vr"},{id:"laser-tag",title:s==="en"?"Laser Tag":"לייזר טאג",copy:s==="en"?"Two levels, real cover, and over 17 game modes for up to 24 players.":"שתי קומות, מחסות אמיתיים ויותר מ-17 מצבי משחק לעד 24 שחקנים.",accent:"laser"},{id:"food-bar",title:s==="en"?"Food & Bar":"אוכל ובר",copy:s==="en"?"Glatt kosher meat kitchen and bar under the same warm roof.":"מטבח בשרי גלאט כשר ובר תחת אותה קורת גג חמה.",accent:"olive"}];return _.jsxs("div",{className:"space-y-10 sm:space-y-12",children:[_.jsxs("section",{className:"space-y-5",children:[_.jsxs("div",{className:"space-y-2.5 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl sm:text-3xl text-[#C86D2D]",children:s==="en"?"Where Golanis Get Together":"איפה הגולנים נפגשים"}),_.jsx("h1",{className:"font-display text-3xl sm:text-5xl font-extrabold leading-[1.08] text-[#1F1B17]",children:_.jsx("span",{className:"brand-lock",children:"GO.Land"})}),_.jsx("p",{className:"text-base sm:text-lg text-[#2B231D] leading-relaxed",children:s==="en"?"The Golan finally has a place to gather. Ten bowling lanes, a multiplayer VR arena, a laser tag arena and a Glatt kosher meat kitchen and bar, all under one roof in Katzrin.":"לגולן יש סוף סוף מקום להיפגש בו. עשרה מסלולי באולינג, זירת VR מרובת משתתפים, זירת לייזר טאג ומטבח בשרי גלאט כשר ובר — הכל תחת קורת גג אחת בקצרין."})]}),_.jsx(D1,{lang:s}),_.jsx("div",{className:"no-scrollbar flex gap-2 overflow-x-auto pb-1 snap-x",children:[{id:"parties",label:s==="en"?"Book a Party":"הזמנת מסיבה",icon:ev},{id:"groups-events",label:s==="en"?"Plan an Event":"תכנון אירוע",icon:rv},{id:"prices-hours",label:s==="en"?"See Prices & Hours":"מחירים ושעות",icon:Zx},{id:"food-bar",label:s==="en"?"Menu & Bar":"תפריט ובר",icon:sv}].map((r,o)=>{const c=r.icon;return _.jsxs("button",{type:"button",onClick:()=>e(r.id),className:`pressable snap-start shrink-0 inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 text-sm font-bold ${o===0?"bg-[#C86D2D] text-[#F7F1E5] hover:bg-[#A6551E]":"bg-[#EDE2CE] text-[#1F1B17] border border-[#5A3D28]/20 hover:bg-[#E2D2B5]"}`,children:[_.jsx(c,{className:"h-4 w-4"}),r.label]},r.id)})}),_.jsx("p",{className:"text-base text-[#655548] max-w-2xl",children:s==="en"?"Bring the kids on a weekday afternoon. Meet your friends on a Saturday night. Celebrate a birthday or a bar mitzvah without driving to Tiberias. Bring your team, your class or your unit. Whoever you're with, there's something here for every one of them.":"הביאו את הילדים אחר הצהריים. היפגשו עם חברים במוצאי שבת. חגגו יום הולדת או בר מצווה בלי לנסוע לטבריה. הביאו את הצוות, הכיתה או היחידה."})]}),_.jsx(hd,{children:_.jsx(lg,{lang:s})}),_.jsx("div",{className:"overflow-hidden -mx-4 sm:mx-0 sm:rounded-full bg-[#1F1B17] border-y sm:border border-[#D9A441]/35 py-3 text-[#F7F1E5]",dir:"ltr","aria-hidden":"true",children:_.jsx("div",{className:"marquee-track font-display text-sm sm:text-base font-extrabold tracking-widest uppercase",children:Array.from({length:2}).map((r,o)=>_.jsxs("div",{className:"flex items-center gap-6 px-3",children:[_.jsx("span",{children:"BOWL"}),_.jsx("span",{className:"text-[#D9A441]",children:"•"}),_.jsx("span",{children:"PLAY"}),_.jsx("span",{className:"text-[#C86D2D]",children:"•"}),_.jsx("span",{children:"VR ARENA"}),_.jsx("span",{className:"text-[#38BDF8]",children:"•"}),_.jsx("span",{children:"LASER TAG"}),_.jsx("span",{className:"text-[#A855F7]",children:"•"}),_.jsx("span",{children:"EAT"}),_.jsx("span",{className:"text-[#D9A441]",children:"•"}),_.jsx("span",{children:"COMPETE"}),_.jsx("span",{className:"text-[#C86D2D]",children:"•"}),_.jsx("span",{children:"REPEAT"}),_.jsx("span",{className:"text-[#D9A441]",children:"•"})]},o))})}),_.jsx(Xs,{}),_.jsxs("section",{className:"space-y-4",children:[_.jsx(hd,{children:_.jsxs("div",{children:[_.jsx("h2",{className:"font-display text-2xl sm:text-3xl font-extrabold",children:s==="en"?"Pick a lane.":"בחרו פעילות."}),_.jsx("p",{className:"mt-1 text-base text-[#655548]",children:s==="en"?"All of them are inside the same warm building, with the same great food.":"כולן נמצאות באותו מבנה חם ומזמין, עם אותו אוכל מעולה."})]})}),_.jsx("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-4",children:t.map((r,o)=>_.jsx(hd,{delay:o*70,children:_.jsxs(I1,{onClick:()=>e(r.id),className:`group h-full text-start rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-3 shadow-xs hover:bg-[#E2D2B5] flex flex-col gap-3 ${r.accent==="vr"||r.accent==="laser"?"iris-reveal":""}`,children:[_.jsx(ta,{label:r.title,sublabel:"Swap venue photo",accent:r.accent,aspect:"video"}),_.jsxs("div",{className:"px-1.5 pb-1 flex-1 flex flex-col justify-between gap-2",children:[_.jsxs("div",{children:[_.jsx("h3",{className:"font-display text-lg font-bold text-[#1F1B17]",children:r.title}),_.jsx("p",{className:"mt-1 text-sm text-[#655548]",children:r.copy})]}),_.jsxs("span",{className:"inline-flex items-center gap-1 text-xs font-bold text-[#C86D2D]",children:[s==="en"?"Explore":"לפרטים",_.jsx(qx,{className:"h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"})]})]})]})},r.id))})]}),_.jsx(Xs,{}),_.jsxs("section",{className:"space-y-4",children:[_.jsx("h2",{className:"font-display text-2xl sm:text-3xl font-extrabold",children:s==="en"?"Celebrate under one roof":"חוגגים תחת קורת גג אחת"}),_.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-2",children:[_.jsx("h3",{className:"font-display text-xl font-bold",children:s==="en"?"Birthday Party":"יום הולדת"}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"Birthday Party – 2 hours, up to 20 children.":"יום הולדת – שעתיים, עד 20 ילדים."}),_.jsx("p",{className:"font-display text-lg font-extrabold text-[#C86D2D]",children:Ks.birthday.price})]}),_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-2",children:[_.jsx("h3",{className:"font-display text-xl font-bold",children:s==="en"?"Bar Mitzvah Party":"בר / בת מצווה"}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"Bar Mitzvah Party – 5 hours, up to 50 children.":"בר מצווה – 5 שעות, עד 50 ילדים."}),_.jsx("p",{className:"font-display text-lg font-extrabold text-[#C86D2D]",children:Ks.barMitzvah.price})]})]}),_.jsx("button",{type:"button",onClick:()=>e("parties"),className:"pressable inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Book a Party":"הזמנת מסיבה"})]}),_.jsx(Xs,{}),_.jsxs("section",{className:"space-y-4",children:[_.jsxs("div",{children:[_.jsx("h2",{className:"font-display text-2xl sm:text-3xl font-extrabold",children:s==="en"?"No surprises at the door":"בלי הפתעות בכניסה"}),_.jsx("p",{className:"mt-1 text-base text-[#655548]",children:s==="en"?"Everything you can book on the day, with shoes, scoring and service included.":"הכל כולל נעליים, מערכת ניקוד ושירות."})]}),_.jsx("div",{className:"rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE]",children:F1.map((r,o)=>_.jsxs("div",{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3.5 ${o>0?"border-t border-[#5A3D28]/15":""}`,children:[_.jsx("span",{className:"font-semibold text-sm sm:text-base text-[#1F1B17]",children:r.activity[s]}),_.jsx("span",{className:"font-display font-bold text-sm sm:text-base text-[#2E4D36]",children:r.detail[s]})]},o))}),_.jsxs("div",{className:"flex flex-wrap gap-3",children:[_.jsx("button",{type:"button",onClick:()=>e("parties"),className:"pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Book a Party":"הזמנת מסיבה"}),_.jsx("button",{type:"button",onClick:()=>e("groups-events"),className:"pressable min-h-[46px] rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Plan an Event":"תכנון אירוע"}),_.jsx("button",{type:"button",onClick:()=>e("prices-hours"),className:"pressable min-h-[46px] rounded-full border border-[#5A3D28]/30 bg-[#F7F1E5] px-6 text-sm font-bold text-[#1F1B17]",children:s==="en"?"See Prices & Hours":"מחירים ושעות"})]})]})]})}function B1({lang:s,onNavigate:e}){return _.jsxs("div",{className:"space-y-8",children:[_.jsxs("div",{className:"space-y-2 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#C86D2D]",children:s==="en"?"Ten lanes. Every age. Shoes included.":"עשרה מסלולים. לכל גיל. כולל נעליים."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Bowling":"באולינג"}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level, from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.":"עשרת המסלולים המודרניים שלנו כוללים ניקוד אלקטרוני, ישיבה נוחה וכדורים לכל גיל ורמה. השכרת נעליים כלולה בכל מחיר, והאוכל והשתייה מגיעים ישירות למסלול."})]}),_.jsx(ta,{label:"10 Modern Bowling Lanes",aspect:"wide",accent:"warm"}),_.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-1.5",children:[_.jsx("h2",{className:"font-display text-xl font-bold text-[#1F1B17]",children:s==="en"?"3-Hour Power Play!":"פאוור פליי 3 שעות!"}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"Unlimited bowling Sunday to Thursday, 1:00 to 4:00 PM, for ₪80 per person. Perfect for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)":"באולינג ללא הגבלה א׳–ה׳, 13:00–16:00, ב-₪80 לאדם. מושלם לגמלאים, הורים עם קטנטנים, סטודנטים ועובדים מהבית. (לא זמין בקיץ ובחופשות בית ספר.)"})]}),_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-1.5",children:[_.jsx("h2",{className:"font-display text-xl font-bold text-[#1F1B17]",children:s==="en"?"Bowling League":"ליגת באולינג"}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"Mondays and Wednesdays, 7:00 to 10:00 PM. Unlimited league bowling for ₪500 a month.":"ימי שני ורביעי, 19:00–22:00. באולינג ליגה ללא הגבלה ב-₪500 לחודש."})]}),_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-1.5",children:[_.jsx("h2",{className:"font-display text-xl font-bold text-[#1F1B17]",children:s==="en"?"Erev Shabbat Bowling!":"באולינג ערב שבת!"}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"Summer Fridays: a family of four gets one game of bowling, two hamburgers and two hot dogs for ₪250.":"שישי בקיץ: משפחה של ארבעה מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות ב-₪250."})]}),_.jsxs("div",{className:"rounded-[24px] bg-[#2E4D36] text-[#F7F1E5] p-5 space-y-1.5",children:[_.jsx("h2",{className:"font-display text-xl font-bold text-[#F7F1E5]",children:s==="en"?"Punch card":"כרטיסייה"}),_.jsx("p",{className:"text-sm text-[#F7F1E5]/90",children:s==="en"?"Bowl 10 games, the 11th is free.":"שחקו 10 משחקים, ה-11 בחינם."})]})]}),_.jsx("button",{type:"button",onClick:()=>e("prices-hours"),className:"pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"See Prices & Hours":"מחירים ושעות"})]})}function k1({lang:s,onNavigate:e}){return _.jsxs("div",{className:"space-y-8",children:[_.jsxs("div",{className:"space-y-2 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#0284C7]",children:s==="en"?"Step inside the game, together.":"נכנסים לתוך המשחק, ביחד."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"VR Arena":"זירת VR"}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster.":"זירת ה-VR שלנו ל-6 שחקנים מביאה אתכם ואת החברים לעולמות וירטואליים למשימות שיתופיות, קרבות והרפתקאות צוות."})]}),_.jsx("div",{className:"iris-reveal",children:_.jsx(ta,{label:"6-Player Multiplayer VR Worlds",sublabel:"Neon cyan accent framed inside the warm lodge",aspect:"wide",accent:"vr"})}),_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#38BDF8]/45 p-5 grid gap-3 sm:grid-cols-3",children:[_.jsxs("div",{children:[_.jsx("span",{className:"text-xs uppercase font-bold text-[#655548]",children:s==="en"?"Duration":"משך משחק"}),_.jsx("p",{className:"font-display text-lg font-bold",children:s==="en"?"15 minutes":"15 דקות"})]}),_.jsxs("div",{children:[_.jsx("span",{className:"text-xs uppercase font-bold text-[#655548]",children:s==="en"?"Group size":"כמות שחקנים"}),_.jsx("p",{className:"font-display text-lg font-bold",children:s==="en"?"Up to 6 players":"עד 6 שחקנים"})]}),_.jsxs("div",{children:[_.jsx("span",{className:"text-xs uppercase font-bold text-[#655548]",children:s==="en"?"Age range":"טווח גילאים"}),_.jsx("p",{className:"font-display text-lg font-bold",children:s==="en"?"Minimum 8 • Maximum 99":"מגיל 8 עד 99"})]})]}),_.jsx(Xs,{}),_.jsxs("div",{className:"flex flex-wrap gap-3",children:[_.jsx("button",{type:"button",onClick:()=>e("contact"),className:"pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Book a session":"הזמנת סשן"}),_.jsx("button",{type:"button",onClick:()=>e("parties"),className:"pressable min-h-[46px] rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Add VR to a party":"הוספת VR למסיבה"})]})]})}function z1({lang:s,onNavigate:e}){return _.jsxs("div",{className:"space-y-8",children:[_.jsxs("div",{className:"space-y-2 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#7E22CE]",children:s==="en"?"Suit up. Team up. Light it up.":"מתלבשים. מתחברים. נדלקים."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Laser Tag":"לייזר טאג"}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"Our themed laser tag arena has professional vests, phasers and electronic scoring. It's the best birthday activity there is for ages 8 to 14, a favorite with teens and young adults, and a team-builder for offices and IDF units. No more driving an hour to play.":"זירת הלייזר טאג המעוצבת שלנו כוללת אפודים מקצועיים, רובי לייזר וניקוד אלקטרוני. הפעילות המושלמת לימי הולדת, בני נוער, משרדים ויחידות צה״ל."})]}),_.jsx("div",{className:"iris-reveal",children:_.jsx(ta,{label:"Two-Level Themed Laser Tag Arena",sublabel:"Neon purple accent framed inside the warm lodge",aspect:"wide",accent:"laser"})}),_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#A855F7]/45 p-5 space-y-4",children:[_.jsx("p",{className:"font-display text-lg font-bold text-[#1F1B17]",children:s==="en"?"Two levels, real cover, many ways to play.":"שתי קומות, מחסות אמיתיים, הרבה דרכים לשחק."}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"Over 17 game modes including solo elimination, teams, capture the flag, zombies, vampires, commanders, and many more!":"יותר מ-17 מצבי משחק כולל סולו, קבוצות, תפוס את הדגל, זומבים, ערפדים, מפקדים ועוד!"}),_.jsxs("div",{className:"grid gap-3 sm:grid-cols-3 pt-1",children:[_.jsxs("div",{children:[_.jsx("span",{className:"text-xs uppercase font-bold text-[#655548]",children:s==="en"?"Duration":"משך"}),_.jsx("p",{className:"font-display text-base font-bold",children:s==="en"?"30 minutes":"30 דקות"})]}),_.jsxs("div",{children:[_.jsx("span",{className:"text-xs uppercase font-bold text-[#655548]",children:s==="en"?"Players":"שחקנים"}),_.jsx("p",{className:"font-display text-base font-bold",children:s==="en"?"Up to 24 players":"עד 24 שחקנים"})]}),_.jsxs("div",{children:[_.jsx("span",{className:"text-xs uppercase font-bold text-[#655548]",children:s==="en"?"Age & Height":"גיל וגובה"}),_.jsx("p",{className:"font-display text-base font-bold",children:s==="en"?"Ages 6–99 • Min 120 cm":"גילאי 6–99 • מינימום 120 ס״מ"})]})]})]}),_.jsxs("div",{className:"flex flex-wrap gap-3",children:[_.jsx("button",{type:"button",onClick:()=>e("contact"),className:"pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Book a game":"הזמנת משחק"}),_.jsx("button",{type:"button",onClick:()=>e("parties"),className:"pressable min-h-[46px] rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Add laser tag to a party":"הוספה למסיבה"}),_.jsx("button",{type:"button",onClick:()=>e("groups-events"),className:"pressable min-h-[46px] rounded-full border border-[#5A3D28]/30 bg-[#F7F1E5] px-6 text-sm font-bold text-[#1F1B17]",children:s==="en"?"Ask about tournaments and leagues":"טורנירים וליגות"})]})]})}function n0({lang:s,variant:e}){const[t,r]=Ct.useState(!1),[o,c]=Ct.useState(""),u=f=>{f.preventDefault(),r(!0)};return t?_.jsxs("div",{className:"rounded-[24px] bg-[#2E4D36] p-6 text-[#F7F1E5] flex items-start gap-3",children:[_.jsx(ag,{className:"h-6 w-6 text-[#D9A441] shrink-0 mt-0.5"}),_.jsxs("div",{children:[_.jsx("h3",{className:"font-display text-lg font-bold text-[#F7F1E5]",children:s==="en"?"Request received!":"הפנייה התקבלה!"}),_.jsx("p",{className:"mt-1 text-sm text-[#F7F1E5]/90",children:s==="en"?`Thanks, ${o}. This demo form is ready to connect to ${Gt.contact.email}.`:`תודה, ${o}. טופס הדגמה זה מוכן לחיבור אל ${Gt.contact.email}.`})]})]}):_.jsxs("form",{onSubmit:u,className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 sm:p-6 space-y-4",children:[_.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[_.jsxs("label",{className:"block text-sm font-semibold text-[#1F1B17]",children:[s==="en"?"Name":"שם",_.jsx("input",{required:!0,type:"text",value:o,onChange:f=>c(f.target.value),className:"mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"})]}),_.jsxs("label",{className:"block text-sm font-semibold text-[#1F1B17]",children:[s==="en"?"Phone":"טלפון",_.jsx("input",{required:!0,type:"tel",className:"mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"})]})]}),e==="contact"?_.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[_.jsxs("label",{className:"block text-sm font-semibold text-[#1F1B17]",children:[s==="en"?"Email":"אימייל",_.jsx("input",{required:!0,type:"email",className:"mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"})]}),_.jsxs("label",{className:"block text-sm font-semibold text-[#1F1B17]",children:[s==="en"?"Preferred date":"תאריך מועדף",_.jsx("input",{type:"date",className:"mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"})]})]}):_.jsxs("div",{className:"grid gap-4 sm:grid-cols-3",children:[_.jsxs("label",{className:"block text-sm font-semibold text-[#1F1B17]",children:[s==="en"?"Type of party":"סוג האירוע",_.jsxs("select",{className:"mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3 text-base text-[#1F1B17]",children:[_.jsx("option",{children:s==="en"?"Birthday Party":"יום הולדת"}),_.jsx("option",{children:s==="en"?"Bar / Bat Mitzvah":"בר / בת מצווה"})]})]}),_.jsxs("label",{className:"block text-sm font-semibold text-[#1F1B17]",children:[s==="en"?"Date":"תאריך",_.jsx("input",{type:"date",className:"mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"})]}),_.jsxs("label",{className:"block text-sm font-semibold text-[#1F1B17]",children:[s==="en"?"Number of children":"מספר ילדים",_.jsx("input",{type:"number",min:"5",max:"100",defaultValue:20,className:"mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"})]})]}),e==="contact"&&_.jsxs("label",{className:"block text-sm font-semibold text-[#1F1B17]",children:[s==="en"?"What you're planning":"מה אתם מתכננים",_.jsx("textarea",{rows:3,className:"mt-1.5 w-full rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 p-3.5 text-base text-[#1F1B17]"})]}),_.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1",children:[_.jsxs("button",{type:"submit",className:"pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-7 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]",children:[_.jsx(nv,{className:"h-4 w-4"}),e==="party"?s==="en"?"Check a Date":"בדיקת תאריך":s==="en"?"Send Message":"שליחת הודעה"]}),_.jsx("span",{className:"text-xs text-[#655548]",children:s==="en"?`Sends to ${Gt.contact.email}`:`נשלח אל ${Gt.contact.email}`})]})]})}function H1({lang:s}){return _.jsxs("div",{className:"space-y-8",children:[_.jsxs("div",{className:"space-y-2 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#C86D2D]",children:s==="en"?"The party they'll talk about all year.":"המסיבה שידברו עליה כל השנה."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Parties":"ימי הולדת ובר/בת מצווה"}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"We handle the bowling, the games, the food, the drinks and the decorations, in your own reserved party area. You bring the birthday cake, show up, and celebrate.":"אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים באזור אירועים שמור. אתם מביאים את העוגה, מגיעים וחוגגים."})]}),_.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/20 p-6 space-y-3",children:[_.jsx("h2",{className:"font-display text-2xl font-bold",children:s==="en"?"Birthday Party":"יום הולדת"}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"2 hours, up to 20 children. Includes 1 hour of bowling, one VR game per child, a hot dog and fries for each child, drinks and decorations. ₪2,000 opening price. Add a laser tag game for the group: + ₪700.":"שעתיים, עד 20 ילדים. כולל שעת באולינג, משחק VR לכל ילד, נקניקייה וצ׳יפס, שתייה וקישוטים. מחיר פתיחה ₪2,000. תוספת לייזר טאג לקבוצה: +₪700."}),_.jsx("p",{className:"font-display text-2xl font-extrabold text-[#C86D2D]",children:Ks.birthday.price})]}),_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/20 p-6 space-y-3",children:[_.jsx("h2",{className:"font-display text-2xl font-bold",children:s==="en"?"Bar Mitzvah Party":"בר / בת מצווה"}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"5 hours, up to 50 children. Includes 2 hours of bowling, one VR game per child, a hamburger and fries for each child, drinks and decorations. ₪6,000 opening price. Add a laser tag game for the group: +₪1,750.":"5 שעות, עד 50 ילדים. כולל שעתיים באולינג, משחק VR לכל ילד, המבורגר וצ׳יפס, שתייה וקישוטים. מחיר פתיחה ₪6,000. תוספת לייזר טאג לקבוצה: +₪1,750."}),_.jsx("p",{className:"font-display text-2xl font-extrabold text-[#C86D2D]",children:Ks.barMitzvah.price})]})]}),_.jsx("p",{className:"text-sm text-[#655548]",children:s==="en"?"Extra children, more food, extra time and more VR or laser tag can all be added. Join the Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.":"ניתן להוסיף ילדים נוספים, עוד אוכל, עוד זמן ועוד VR או לייזר טאג. הצטרפו למועדון ימי ההולדת לברכה, הטבה וגישה מוקדמת לתאריכים מבוקשים."}),_.jsx(Xs,{}),_.jsxs("section",{className:"space-y-4",children:[_.jsx("h2",{className:"font-display text-2xl font-bold",children:s==="en"?"Check a Date":"בדיקת תאריך"}),_.jsx(n0,{lang:s,variant:"party"})]})]})}function G1({lang:s,onNavigate:e}){return _.jsxs("div",{className:"space-y-8",children:[_.jsxs("div",{className:"space-y-2 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#C86D2D]",children:s==="en"?"Get your people talking.":"גורמים לאנשים שלכם לדבר."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Groups & Events":"קבוצות ואירועים"}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"Bowling and laser tag are the easiest team-builders there are: everyone can play, and everyone ends up laughing.":"באולינג ולייזר טאג הם פעילויות הגיבוש הכי קלות שיש: כולם יכולים לשחק, וכולם יוצאים מחייכים."})]}),_.jsx(ta,{label:"Corporate & Group Outing",aspect:"wide",accent:"olive"}),_.jsxs("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/20 p-6 space-y-2",children:[_.jsx("h2",{className:"font-display text-xl font-bold",children:s==="en"?"Corporate Event (2 hours, up to 10 adults)":"אירוע חברה (שעתיים, עד 10 מבוגרים)"}),_.jsx("p",{className:"text-sm text-[#2B231D]",children:s==="en"?"1 hour of bowling, a laser tag game per person, a hamburger and two large sodas each. ₪1,300 opening price. Add a VR game for the group: +₪375. Larger groups can combine packages, book a custom event, or book the whole venue.":"שעת באולינג, משחק לייזר טאג לכל משתתף, המבורגר ושתי כוסות שתייה גדולות. מחיר פתיחה ₪1,300. תוספת VR לקבוצה: +₪375. קבוצות גדולות יכולות לשלב חבילות או לשריין את כל המקום."}),_.jsx("p",{className:"font-display text-2xl font-extrabold text-[#C86D2D]",children:Ks.corporate.price})]}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"We also host schools, youth movements, end-of-year events and organizations of every kind. Tell us about your group and we'll build the afternoon around it.":"אנחנו מארחים גם בתי ספר, תנועות נוער, אירועי סוף שנה וארגונים מכל סוג."}),_.jsx("p",{className:"text-sm text-[#655548]",children:s==="en"?"For local businesses: sponsor a Wine & Bowl or Beer & Bowl night or a monthly tournament, or advertise on our scoring screens, menu boards and lobby signs. Contact us for options.":"לעסקים מקומיים: חסות לערבי Wine & Bowl או Beer & Bowl, טורניר חודשי או פרסום על מסכי הניקוד, לוחות התפריט ושלטי הלובי."}),_.jsx("button",{type:"button",onClick:()=>e("contact"),className:"pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Contact us for options":"צרו קשר לפרטים"})]})}function V1({lang:s,onNavigate:e}){return _.jsxs("div",{className:"space-y-6",children:[_.jsxs("div",{className:"space-y-2 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#2E4D36]",children:s==="en"?"Your evening off, sorted.":"הערב החופשי שלכם, מסודר."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Soldiers & IDF":"חיילים וצה״ל"}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"Serving in the Golan? Come bowl, play laser tag or VR, and grab a burger with your friends. Soldiers get 30% off with valid IDF ID.":"משרתים בגולן? בואו לשחק באולינג, לייזר טאג או VR ולאכול המבורגר עם החברים. חיילים מקבלים 30% הנחה בהצגת חוגר."})]}),_.jsx(ta,{label:"Soldiers & Unit Outings",aspect:"wide",accent:"olive"}),_.jsxs("div",{className:"rounded-[24px] bg-[#2E4D36] text-[#F7F1E5] p-6 space-y-2",children:[_.jsx("h2",{className:"font-display text-xl font-bold text-[#D9A441]",children:s==="en"?"30% off with valid IDF ID":"30% הנחה בהצגת חוגר בתוקף"}),_.jsx("p",{className:"text-sm text-[#F7F1E5]/90",children:s==="en"?"Unit outings and gibushim: bring 20 to 50 soldiers for laser tag, bowling, VR and food.":"ימי גיבוש וימי יחידה: הביאו 20 עד 50 חיילים ללייזר טאג, באולינג, VR ואוכל."})]}),_.jsx("button",{type:"button",onClick:()=>e("contact"),className:"pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Plan a unit outing":"תאמו יום יחידה"})]})}function W1({lang:s,onNavigate:e}){return _.jsxs("div",{className:"space-y-6",children:[_.jsxs("div",{className:"space-y-2 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#C86D2D]",children:s==="en"?"Holiday mornings, handled.":"בקרי החופשה, מסודרים."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Camps":"קייטנות"}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"Bowling and gaming camps, Sunday to Thursday, 9:00 AM to 12:00 PM, during summer vacation (7 weeks), Chanukah and the week before Pesach. Kids get bowling instruction, VR arena time and snacks, in groups by grade: 3–4, 5–6, 7–8 and 9–10 (minimum 5 children per group).":"קייטנות באולינג וגיימינג, א׳–ה׳ 09:00–12:00, בחופש הגדול (7 שבועות), חנוכה והשבוע שלפני פסח. קבוצות לפי כיתות ג׳–ד׳, ה׳–ו׳, ז׳–ח׳ ו-ט׳–י׳ (מינימום 5 ילדים בקבוצה)."})]}),_.jsx("div",{className:"rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/20 p-6",children:_.jsxs("p",{className:"font-display text-2xl font-extrabold text-[#C86D2D]",children:[Ks.camp.price," ",_.jsx("span",{className:"text-base font-semibold text-[#2B231D]",children:s==="en"?"per child per week":"לילד לשבוע"})]})}),_.jsx("button",{type:"button",onClick:()=>e("contact"),className:"pressable min-h-[46px] rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]",children:s==="en"?"Ask about camp dates":"בירור תאריכי קייטנה"})]})}const X1=[{name:{en:"Hot dog with fries or onion rings",he:"נקניקייה עם צ׳יפס או טבעות בצל"},price:"₪35"},{name:{en:"Hamburger, 200g",he:"המבורגר, 200 גרם"},price:"₪55"},{name:{en:"Hamburger with fries or onion rings",he:"המבורגר עם צ׳יפס או טבעות בצל"},price:"₪60"},{name:{en:"Shnitzelonim with fries or onion rings",he:"שניצלונים עם צ׳יפס או טבעות בצל"},price:"₪45"}],j1=[{name:{en:"French fries or onion rings",he:"צ׳יפס או טבעות בצל"},price:"₪15"},{name:{en:"Popcorn",he:"פופקורן"},price:"₪10"},{name:{en:"Smoothies",he:"שייקים"},price:"₪30"},{name:{en:"Icees",he:"ברד"},price:"₪10"},{name:{en:"Soft drinks",he:"שתייה קלה"},price:"₪7–15"},{name:{en:"Beer and wine",he:"בירה ויין"},price:"₪28–33"}],q1=[{day:{en:"Sunday to Wednesday",he:"ראשון עד רביעי"},hours:{en:"1:00 PM to 11:00 PM",he:"13:00 עד 23:00"}},{day:{en:"Thursday",he:"חמישי"},hours:{en:"1:00 PM to 1:00 AM",he:"13:00 עד 01:00"}},{day:{en:"Friday",he:"שישי"},hours:{en:"Summer: 10:00 AM to 2:00 PM | Winter: closed",he:"קיץ: 10:00 עד 14:00 | חורף: סגור"}},{day:{en:"Saturday",he:"שבת"},hours:{en:"Summer: closed | Winter: from 2 hours after sunset to 1:00 AM",he:"קיץ: סגור | חורף: משעתיים אחרי השקיעה עד 01:00"}}],Y1={en:"Peak hours: Sunday to Thursday from 4:00 PM to close, summer Friday mornings, and winter Saturday nights. Off-peak: Sunday to Thursday, 1:00 to 4:00 PM.",he:"שעות שיא: א׳–ה׳ מ-16:00 עד הסגירה, בקרי שישי בקיץ ומוצאי שבת בחורף. שעות שפל: א׳–ה׳, 13:00 עד 16:00."},$1={en:"We are closed on Shabbat and the chagim.",he:"אנחנו סגורים בשבתות ובחגים."};function K1({lang:s}){const[e,t]=Ct.useState("mains"),r=e==="mains"?X1:j1;return _.jsxs("div",{className:"space-y-8",children:[_.jsxs("div",{className:"space-y-2 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#C86D2D]",children:s==="en"?"Kosher food made for sharing.":"אוכל כשר לחלוק ביחד."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Food & Bar":"אוכל ובר"}),_.jsx("p",{className:"text-base text-[#2B231D]",children:s==="en"?"Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.":"המטבח הבשרי הגלאט כשר שלנו (בהשגחת המועצה הדתית גולן) מגיש את האוכל שאתם באמת רוצים בערב בחוץ, במתחם הישיבה או ישירות למסלול."})]}),_.jsx("div",{className:"inline-flex rounded-full bg-[#EDE2CE] p-1 border border-[#5A3D28]/20",children:[{id:"mains",label:s==="en"?"Main items":"עיקריות"},{id:"sides",label:s==="en"?"Sides, snacks & drinks":"תוספות, נשנושים ושתייה"}].map(o=>_.jsx("button",{type:"button",onClick:()=>t(o.id),className:`pressable min-h-[42px] rounded-full px-5 text-sm font-bold transition-colors ${e===o.id?"bg-[#2E4D36] text-[#F7F1E5]":"text-[#2B231D]"}`,children:o.label},o.id))}),_.jsx("div",{className:"rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE]",children:r.map((o,c)=>_.jsxs("div",{className:`flex items-center justify-between gap-4 px-5 py-4 ${c>0?"border-t border-[#5A3D28]/15":""}`,children:[_.jsx("span",{className:"font-semibold text-[#1F1B17]",children:o.name[s]}),_.jsx("span",{className:"font-display font-bold text-[#C86D2D] shrink-0",children:o.price})]},c))}),_.jsx("p",{className:"text-sm font-semibold text-[#2E4D36]",children:s==="en"?"The kitchen is Glatt kosher.":"המטבח הוא גלאט כשר."})]})}function Z1({lang:s}){return _.jsxs("div",{className:"space-y-8",children:[_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Prices & Hours":"מחירים ושעות"}),_.jsxs("section",{className:"space-y-3",children:[_.jsx("h2",{className:"font-display text-xl font-bold",children:s==="en"?"Activity prices":"מחירי פעילויות"}),_.jsx("div",{className:"rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE]",children:U1.map((e,t)=>_.jsxs("div",{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-4 ${t>0?"border-t border-[#5A3D28]/15":""}`,children:[_.jsx("span",{className:"font-semibold text-[#1F1B17]",children:e.activity[s]}),_.jsx("span",{className:"font-display font-bold text-[#2E4D36]",children:e.detail[s]})]},t))}),_.jsx("p",{className:"text-sm text-[#655548]",children:Y1[s]})]}),_.jsx(Xs,{}),_.jsxs("section",{className:"space-y-3",children:[_.jsx("h2",{className:"font-display text-xl font-bold",children:s==="en"?"Opening hours":"שעות פתיחה"}),_.jsx("div",{className:"rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE]",children:q1.map((e,t)=>_.jsxs("div",{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-4 ${t>0?"border-t border-[#5A3D28]/15":""}`,children:[_.jsx("span",{className:"font-semibold text-[#1F1B17]",children:e.day[s]}),_.jsx("span",{className:"text-sm sm:text-base text-[#2B231D]",children:e.hours[s]})]},t))}),_.jsx("p",{className:"text-sm font-semibold text-[#2E4D36]",children:$1[s]})]})]})}function J1({lang:s}){return _.jsxs("div",{className:"space-y-8",children:[_.jsxs("div",{className:"space-y-2",children:[_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Contact":"צור קשר"}),_.jsxs("p",{className:"text-base text-[#2B231D] flex items-center gap-2",children:[_.jsx(Iu,{className:"h-4 w-4 text-[#C86D2D]"}),_.jsx("span",{children:Gt.contact.address[s]})]})]}),_.jsxs("div",{className:"grid gap-3 sm:grid-cols-2 lg:grid-cols-4",children:[_.jsxs("a",{href:Gt.contact.phoneHref,className:"pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] border border-[#5A3D28]/20 px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]",children:[_.jsx(og,{className:"h-5 w-5 text-[#C86D2D]"}),_.jsx("span",{dir:"ltr",children:Gt.contact.phoneDisplay})]}),_.jsxs("a",{href:Gt.contact.whatsappHref,target:"_blank",rel:"noreferrer",className:"pressable min-h-[52px] rounded-2xl bg-[#2E4D36] px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#F7F1E5]",children:[_.jsx(pd,{className:"h-5 w-5 text-[#D9A441]"}),_.jsx("span",{children:"WhatsApp"})]}),_.jsxs("a",{href:Gt.contact.wazeUrl,target:"_blank",rel:"noreferrer",className:"pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] border border-[#5A3D28]/20 px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]",children:[_.jsx(Qx,{className:"h-5 w-5 text-[#0284C7]"}),_.jsx("span",{children:s==="en"?"Open in Waze":"ניווט ב-Waze"})]}),_.jsxs("a",{href:Gt.contact.googleMapsUrl,target:"_blank",rel:"noreferrer",className:"pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] border border-[#5A3D28]/20 px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]",children:[_.jsx(Iu,{className:"h-5 w-5 text-[#C86D2D]"}),_.jsx("span",{children:"Google Maps"})]})]}),_.jsx("div",{className:"rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE] aspect-[16/7] flex items-center justify-center p-6 text-center text-sm text-[#655548]",children:_.jsxs("div",{children:[_.jsx(Iu,{className:"h-7 w-7 text-[#C86D2D] mx-auto mb-2"}),_.jsx("p",{className:"font-bold text-[#1F1B17]",children:Gt.contact.address[s]}),_.jsx("p",{className:"mt-1 text-xs",children:s==="en"?"[Map embed placeholder — Delek Mall, Katzrin]":"[מקום להטמעת מפה — קניון דלק, קצרין]"})]})}),_.jsx(n0,{lang:s,variant:"contact"})]})}function Q1({lang:s}){return _.jsxs("div",{className:"space-y-6 max-w-2xl",children:[_.jsx("p",{className:"font-script text-2xl text-[#C86D2D]",children:s==="en"?"Built by neighbors, for neighbors.":"נבנה על ידי שכנים, למען שכנים."}),_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"About Us":"אודות"}),_.jsx("p",{className:"text-base text-[#2B231D] leading-relaxed",children:s==="en"?"GO.Land was founded by Alan and Chana Frazin, longtime Golan residents who wanted somewhere close to home where their own family, and yours, could get together. Every choice we make starts with one question: would we bring our own kids here?":"GO.Land נוסד על ידי אלן וחנה פרזין, תושבי הגולן ותיקים שרצו מקום קרוב לבית שבו המשפחה שלהם ושלכם יוכלו להיפגש."}),_.jsx("p",{className:"text-base text-[#2B231D] leading-relaxed",children:s==="en"?"We hire locally, buy locally, keep a Glatt kosher kitchen and Shabbat-observant hours, and give 10% of our positive cash flow to charity. We are building for the residents, not for transient tourism.":"אנחנו מעסיקים מקומית, קונים מקומית, שומרים על מטבח גלאט כשר ושעות שומרות שבת, ותורמים 10% מתזרים המזומנים החיובי לצדקה."})]})}function ew({lang:s}){return _.jsxs("div",{className:"space-y-5 max-w-2xl",children:[_.jsx("h1",{className:"font-display text-3xl sm:text-4xl font-extrabold",children:s==="en"?"Accessibility":"הצהרת נגישות"}),_.jsx("p",{className:"text-base text-[#2B231D] leading-relaxed",children:s==="en"?"GO.Land is committed to providing an accessible and welcoming experience for all visitors in Katzrin and online.":"GO.Land מחויב להעניק חוויה נגישה ומזמינה לכל המבקרים בקצרין ובאתר."}),_.jsx("div",{className:"rounded-2xl bg-[#EDE2CE] border border-[#5A3D28]/20 p-5 text-sm font-semibold text-[#1F1B17]",children:Gt.placeholders.accessibilityCoordinator})]})}const tw=["home","bowling","vr-arena","laser-tag","parties","groups-events","food-bar","prices-hours","contact","about","soldiers","camps","accessibility"];function rg(){const s=window.location.hash.replace("#","");return tw.includes(s)?s:"home"}function nw(){const[s,e]=Ct.useState(rg),[t,r]=Ct.useState("en");Ct.useEffect(()=>{document.documentElement.lang=t,document.documentElement.dir=t==="he"?"rtl":"ltr"},[t]),Ct.useEffect(()=>{const u=()=>e(rg());return window.addEventListener("hashchange",u),()=>window.removeEventListener("hashchange",u)},[]);const o=u=>{e(u),window.location.hash=u==="home"?"":u,window.scrollTo({top:0,behavior:"smooth"})},c=()=>{switch(s){case"home":return _.jsx(O1,{lang:t,onNavigate:o});case"bowling":return _.jsx(B1,{lang:t,onNavigate:o});case"vr-arena":return _.jsx(k1,{lang:t,onNavigate:o});case"laser-tag":return _.jsx(z1,{lang:t,onNavigate:o});case"parties":return _.jsx(H1,{lang:t,onNavigate:o});case"groups-events":return _.jsx(G1,{lang:t,onNavigate:o});case"food-bar":return _.jsx(K1,{lang:t});case"prices-hours":return _.jsx(Z1,{lang:t});case"contact":return _.jsx(J1,{lang:t});case"about":return _.jsx(Q1,{lang:t});case"soldiers":return _.jsx(V1,{lang:t,onNavigate:o});case"camps":return _.jsx(W1,{lang:t,onNavigate:o});case"accessibility":return _.jsx(ew,{lang:t})}};return _.jsx(P1,{page:s,lang:t,onNavigate:o,onToggleLang:()=>r(u=>u==="en"?"he":"en"),children:c()})}Vx.createRoot(document.getElementById("root")).render(_.jsx(Ct.StrictMode,{children:_.jsx(nw,{})}));
