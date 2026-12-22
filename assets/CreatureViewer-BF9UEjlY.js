var Hn=Object.defineProperty;var Bn=(n,e,o)=>e in n?Hn(n,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):n[e]=o;var Ge=(n,e,o)=>Bn(n,typeof e!="symbol"?e+"":e,o);import{an as Gn,r as y,j as A,ao as Wn,ap as je,aq as Kn,ar as qn,as as Yn,at as Zn,u as $n,au as ot,o as Xn,n as Qn,v as wn,d as Jn,av as eo}from"./index-CVc62qXm.js";import{e as to,d as no,f as oo,g as ao,i as so,j as ro,E as io,B as lo,k as co,T as uo,V as F,l as Bt,Q as st,O as wt,m as X,P as At,M as Ze,n as $e,R as fo,p as ho,u as $,a as _e,_ as Mn,W as Ae,q as bn,s as Sn,t as mo,v as ye,w as te,x as po,y as Tn,h as Mt,z as vo,A as Ke,F as go,D as xo,G as yo,I as Pn,H as wo,J as Mo,L as Ie,N as bt,U as re,X as Tt,Y as jt,Z as Ot,$ as rt,a0 as bo,a1 as So,a2 as To,a3 as Po,a4 as It,a5 as zt,a6 as Gt,a7 as En,a8 as Eo,a9 as Co,aa as Do,ab as De,ac as qe,ad as Ce,ae as Ao,af as _o,ag as ft,ah as ht,ai as Wt,aj as Kt,ak as Ro,al as Oo,am as zo,an as No,ao as qt,ap as Uo,aq as Lo,ar as Cn,as as Fo,at as jo,au as Io,av as ko,aw as Vo,ax as Ho,ay as Bo,az as Go,aA as Wo,K as Ko,aB as qo,aC as Yo,b as Zo,aD as $o,C as Xo,aE as Qo}from"./plantLook-CifrGyqu.js";function Nt(n,e,o){var t,a,s,i,r;e==null&&(e=100);function l(){var c=Date.now()-i;c<e&&c>=0?t=setTimeout(l,e-c):(t=null,o||(r=n.apply(s,a),s=a=null))}var u=function(){s=this,a=arguments,i=Date.now();var c=o&&!t;return t||(t=setTimeout(l,e)),c&&(r=n.apply(s,a),s=a=null),r};return u.clear=function(){t&&(clearTimeout(t),t=null)},u.flush=function(){t&&(r=n.apply(s,a),s=a=null,clearTimeout(t),t=null)},u}Nt.debounce=Nt;var Jo=Nt;const Yt=Gn(Jo);var ea=Object.defineProperty,ta=Object.defineProperties,na=Object.getOwnPropertyDescriptors,Zt=Object.getOwnPropertySymbols,oa=Object.prototype.hasOwnProperty,aa=Object.prototype.propertyIsEnumerable,$t=(n,e,o)=>e in n?ea(n,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):n[e]=o,Xt=(n,e)=>{for(var o in e||(e={}))oa.call(e,o)&&$t(n,o,e[o]);if(Zt)for(var o of Zt(e))aa.call(e,o)&&$t(n,o,e[o]);return n},sa=(n,e)=>ta(n,na(e)),Qt,Jt;typeof window<"u"&&((Qt=window.document)!=null&&Qt.createElement||((Jt=window.navigator)==null?void 0:Jt.product)==="ReactNative")?y.useLayoutEffect:y.useEffect;function Dn(n,e,o){if(!n)return;if(o(n)===!0)return n;let t=n.child;for(;t;){const a=Dn(t,e,o);if(a)return a;t=t.sibling}}function An(n){try{return Object.defineProperties(n,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return n}}const en=console.error;console.error=function(){const n=[...arguments].join("");if(n!=null&&n.startsWith("Warning:")&&n.includes("useContext")){console.error=en;return}return en.apply(this,arguments)};const kt=An(y.createContext(null));class _n extends y.Component{render(){return y.createElement(kt.Provider,{value:this._reactInternals},this.props.children)}}function ra(){const n=y.useContext(kt);if(n===null)throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");const e=y.useId();return y.useMemo(()=>{for(const t of[n,n==null?void 0:n.alternate]){if(!t)continue;const a=Dn(t,!1,s=>{let i=s.memoizedState;for(;i;){if(i.memoizedState===e)return!0;i=i.next}});if(a)return a}},[n,e])}function ia(){const n=ra(),[e]=y.useState(()=>new Map);e.clear();let o=n;for(;o;){if(o.type&&typeof o.type=="object"){const a=o.type._context===void 0&&o.type.Provider===o.type?o.type:o.type._context;a&&a!==kt&&!e.has(a)&&e.set(a,y.useContext(An(a)))}o=o.return}return e}function la(){const n=ia();return y.useMemo(()=>Array.from(n.keys()).reduce((e,o)=>t=>y.createElement(e,null,y.createElement(o.Provider,sa(Xt({},t),{value:n.get(o)}))),e=>y.createElement(_n,Xt({},e))),[n])}function ca({debounce:n,scroll:e,polyfill:o,offsetSize:t}={debounce:0,scroll:!1,offsetSize:!1}){const a=o||typeof window<"u"&&window.ResizeObserver,[s,i]=y.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0});if(!a)return s.width=1280,s.height=800,[()=>{},s,()=>{}];const r=y.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:s,orientationHandler:null}),l=n?typeof n=="number"?n:n.scroll:null,u=n?typeof n=="number"?n:n.resize:null,c=y.useRef(!1);y.useEffect(()=>(c.current=!0,()=>void(c.current=!1)));const[m,f,h]=y.useMemo(()=>{const M=()=>{if(!r.current.element)return;const{left:g,top:v,width:w,height:T,bottom:x,right:_,x:D,y:E}=r.current.element.getBoundingClientRect(),b={left:g,top:v,width:w,height:T,bottom:x,right:_,x:D,y:E};r.current.element instanceof HTMLElement&&t&&(b.height=r.current.element.offsetHeight,b.width=r.current.element.offsetWidth),Object.freeze(b),c.current&&!da(r.current.lastBounds,b)&&i(r.current.lastBounds=b)};return[M,u?Yt(M,u):M,l?Yt(M,l):M]},[i,t,l,u]);function p(){r.current.scrollContainers&&(r.current.scrollContainers.forEach(M=>M.removeEventListener("scroll",h,!0)),r.current.scrollContainers=null),r.current.resizeObserver&&(r.current.resizeObserver.disconnect(),r.current.resizeObserver=null),r.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",r.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",r.current.orientationHandler))}function S(){var M;r.current.element&&(r.current.resizeObserver=new a(f),(M=r.current.resizeObserver)==null||M.observe(r.current.element),e&&r.current.scrollContainers&&r.current.scrollContainers.forEach(g=>g.addEventListener("scroll",h,{capture:!0,passive:!0})),r.current.orientationHandler=()=>{h()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",r.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",r.current.orientationHandler))}const P=M=>{!M||M===r.current.element||(p(),r.current.element=M,r.current.scrollContainers=Rn(M),S())};return fa(h,!!e),ua(f),y.useEffect(()=>{p(),S()},[e,h,f]),y.useEffect(()=>p,[]),[P,s,m]}function ua(n){y.useEffect(()=>{const e=n;return window.addEventListener("resize",e),()=>void window.removeEventListener("resize",e)},[n])}function fa(n,e){y.useEffect(()=>{if(e){const o=n;return window.addEventListener("scroll",o,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",o,!0)}},[n,e])}function Rn(n){const e=[];if(!n||n===document.body)return e;const{overflow:o,overflowX:t,overflowY:a}=window.getComputedStyle(n);return[o,t,a].some(s=>s==="auto"||s==="scroll")&&e.push(n),[...e,...Rn(n.parentElement)]}const ha=["x","y","top","bottom","left","right","width","height"],da=(n,e)=>ha.every(o=>n[o]===e[o]),ma=y.forwardRef(function({children:e,fallback:o,resize:t,style:a,gl:s,events:i=so,eventSource:r,eventPrefix:l,shadows:u,linear:c,flat:m,legacy:f,orthographic:h,frameloop:p,dpr:S,performance:P,raycaster:M,camera:g,scene:v,onPointerMissed:w,onCreated:T,...x},_){y.useMemo(()=>to(uo),[]);const D=la(),[E,b]=ca({scroll:!0,debounce:{scroll:50,resize:0},...t}),R=y.useRef(null),L=y.useRef(null);y.useImperativeHandle(_,()=>R.current);const O=no(w),[j,G]=y.useState(!1),[W,H]=y.useState(!1);if(j)throw j;if(W)throw W;const V=y.useRef(null);oo(()=>{const Z=R.current;b.width>0&&b.height>0&&Z&&(V.current||(V.current=ao(Z)),V.current.configure({gl:s,events:i,shadows:u,linear:c,flat:m,legacy:f,orthographic:h,frameloop:p,dpr:S,performance:P,raycaster:M,camera:g,scene:v,size:b,onPointerMissed:(...q)=>O.current==null?void 0:O.current(...q),onCreated:q=>{q.events.connect==null||q.events.connect(r?ro(r)?r.current:r:L.current),l&&q.setEvents({compute:(se,oe)=>{const me=se[l+"X"],pe=se[l+"Y"];oe.pointer.set(me/oe.size.width*2-1,-(pe/oe.size.height)*2+1),oe.raycaster.setFromCamera(oe.pointer,oe.camera)}}),T==null||T(q)}}),V.current.render(A.jsx(D,{children:A.jsx(io,{set:H,children:A.jsx(y.Suspense,{fallback:A.jsx(lo,{set:G}),children:e})})})))}),y.useEffect(()=>{const Z=R.current;if(Z)return()=>co(Z)},[]);const B=r?"none":"auto";return A.jsx("div",{ref:L,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:B,...a},...x,children:A.jsx("div",{ref:E,style:{width:"100%",height:"100%"},children:A.jsx("canvas",{ref:R,style:{display:"block"},children:o})})})}),pa=y.forwardRef(function(e,o){return A.jsx(_n,{children:A.jsx(ma,{...e,ref:o})})});var va=Object.defineProperty,ga=(n,e,o)=>e in n?va(n,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):n[e]=o,xa=(n,e,o)=>(ga(n,e+"",o),o);class ya{constructor(){xa(this,"_listeners")}addEventListener(e,o){this._listeners===void 0&&(this._listeners={});const t=this._listeners;t[e]===void 0&&(t[e]=[]),t[e].indexOf(o)===-1&&t[e].push(o)}hasEventListener(e,o){if(this._listeners===void 0)return!1;const t=this._listeners;return t[e]!==void 0&&t[e].indexOf(o)!==-1}removeEventListener(e,o){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const s=a.indexOf(o);s!==-1&&a.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const t=this._listeners[e.type];if(t!==void 0){e.target=this;const a=t.slice(0);for(let s=0,i=a.length;s<i;s++)a[s].call(this,e);e.target=null}}}var wa=Object.defineProperty,Ma=(n,e,o)=>e in n?wa(n,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):n[e]=o,N=(n,e,o)=>(Ma(n,typeof e!="symbol"?e+"":e,o),o);const dt=new fo,tn=new ho,ba=Math.cos(70*(Math.PI/180)),nn=(n,e)=>(n%e+e)%e;let Sa=class extends ya{constructor(e,o){super(),N(this,"object"),N(this,"domElement"),N(this,"enabled",!0),N(this,"target",new F),N(this,"minDistance",0),N(this,"maxDistance",1/0),N(this,"minZoom",0),N(this,"maxZoom",1/0),N(this,"minPolarAngle",0),N(this,"maxPolarAngle",Math.PI),N(this,"minAzimuthAngle",-1/0),N(this,"maxAzimuthAngle",1/0),N(this,"enableDamping",!1),N(this,"dampingFactor",.05),N(this,"enableZoom",!0),N(this,"zoomSpeed",1),N(this,"enableRotate",!0),N(this,"rotateSpeed",1),N(this,"enablePan",!0),N(this,"panSpeed",1),N(this,"screenSpacePanning",!0),N(this,"keyPanSpeed",7),N(this,"zoomToCursor",!1),N(this,"autoRotate",!1),N(this,"autoRotateSpeed",2),N(this,"reverseOrbit",!1),N(this,"reverseHorizontalOrbit",!1),N(this,"reverseVerticalOrbit",!1),N(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),N(this,"mouseButtons",{LEFT:Ze.ROTATE,MIDDLE:Ze.DOLLY,RIGHT:Ze.PAN}),N(this,"touches",{ONE:$e.ROTATE,TWO:$e.DOLLY_PAN}),N(this,"target0"),N(this,"position0"),N(this,"zoom0"),N(this,"_domElementKeyEvents",null),N(this,"getPolarAngle"),N(this,"getAzimuthalAngle"),N(this,"setPolarAngle"),N(this,"setAzimuthalAngle"),N(this,"getDistance"),N(this,"getZoomScale"),N(this,"listenToKeyEvents"),N(this,"stopListenToKeyEvents"),N(this,"saveState"),N(this,"reset"),N(this,"update"),N(this,"connect"),N(this,"dispose"),N(this,"dollyIn"),N(this,"dollyOut"),N(this,"getScale"),N(this,"setScale"),this.object=e,this.domElement=o,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>c.phi,this.getAzimuthalAngle=()=>c.theta,this.setPolarAngle=d=>{let C=nn(d,2*Math.PI),z=c.phi;z<0&&(z+=2*Math.PI),C<0&&(C+=2*Math.PI);let k=Math.abs(C-z);2*Math.PI-k<k&&(C<z?C+=2*Math.PI:z+=2*Math.PI),m.phi=C-z,t.update()},this.setAzimuthalAngle=d=>{let C=nn(d,2*Math.PI),z=c.theta;z<0&&(z+=2*Math.PI),C<0&&(C+=2*Math.PI);let k=Math.abs(C-z);2*Math.PI-k<k&&(C<z?C+=2*Math.PI:z+=2*Math.PI),m.theta=C-z,t.update()},this.getDistance=()=>t.object.position.distanceTo(t.target),this.listenToKeyEvents=d=>{d.addEventListener("keydown",Se),this._domElementKeyEvents=d},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",Se),this._domElementKeyEvents=null},this.saveState=()=>{t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=()=>{t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(a),t.update(),l=r.NONE},this.update=(()=>{const d=new F,C=new F(0,1,0),z=new st().setFromUnitVectors(e.up,C),k=z.clone().invert(),Q=new F,ue=new st,Le=2*Math.PI;return function(){const Ht=t.object.position;z.setFromUnitVectors(e.up,C),k.copy(z).invert(),d.copy(Ht).sub(t.target),d.applyQuaternion(z),c.setFromVector3(d),t.autoRotate&&l===r.NONE&&j(L()),t.enableDamping?(c.theta+=m.theta*t.dampingFactor,c.phi+=m.phi*t.dampingFactor):(c.theta+=m.theta,c.phi+=m.phi);let Te=t.minAzimuthAngle,Pe=t.maxAzimuthAngle;isFinite(Te)&&isFinite(Pe)&&(Te<-Math.PI?Te+=Le:Te>Math.PI&&(Te-=Le),Pe<-Math.PI?Pe+=Le:Pe>Math.PI&&(Pe-=Le),Te<=Pe?c.theta=Math.max(Te,Math.min(Pe,c.theta)):c.theta=c.theta>(Te+Pe)/2?Math.max(Te,c.theta):Math.min(Pe,c.theta)),c.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,c.phi)),c.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(h,t.dampingFactor):t.target.add(h),t.zoomToCursor&&E||t.object.isOrthographicCamera?c.radius=oe(c.radius):c.radius=oe(c.radius*f),d.setFromSpherical(c),d.applyQuaternion(k),Ht.copy(t.target).add(d),t.object.matrixAutoUpdate||t.object.updateMatrix(),t.object.lookAt(t.target),t.enableDamping===!0?(m.theta*=1-t.dampingFactor,m.phi*=1-t.dampingFactor,h.multiplyScalar(1-t.dampingFactor)):(m.set(0,0,0),h.set(0,0,0));let et=!1;if(t.zoomToCursor&&E){let tt=null;if(t.object instanceof At&&t.object.isPerspectiveCamera){const nt=d.length();tt=oe(nt*f);const ut=nt-tt;t.object.position.addScaledVector(_,ut),t.object.updateMatrixWorld()}else if(t.object.isOrthographicCamera){const nt=new F(D.x,D.y,0);nt.unproject(t.object),t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/f)),t.object.updateProjectionMatrix(),et=!0;const ut=new F(D.x,D.y,0);ut.unproject(t.object),t.object.position.sub(ut).add(nt),t.object.updateMatrixWorld(),tt=d.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;tt!==null&&(t.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(tt).add(t.object.position):(dt.origin.copy(t.object.position),dt.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(dt.direction))<ba?e.lookAt(t.target):(tn.setFromNormalAndCoplanarPoint(t.object.up,t.target),dt.intersectPlane(tn,t.target))))}else t.object instanceof wt&&t.object.isOrthographicCamera&&(et=f!==1,et&&(t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/f)),t.object.updateProjectionMatrix()));return f=1,E=!1,et||Q.distanceToSquared(t.object.position)>u||8*(1-ue.dot(t.object.quaternion))>u?(t.dispatchEvent(a),Q.copy(t.object.position),ue.copy(t.object.quaternion),et=!1,!0):!1}})(),this.connect=d=>{t.domElement=d,t.domElement.style.touchAction="none",t.domElement.addEventListener("contextmenu",Ue),t.domElement.addEventListener("pointerdown",ee),t.domElement.addEventListener("pointercancel",K),t.domElement.addEventListener("wheel",Ne)},this.dispose=()=>{var d,C,z,k,Q,ue;t.domElement&&(t.domElement.style.touchAction="auto"),(d=t.domElement)==null||d.removeEventListener("contextmenu",Ue),(C=t.domElement)==null||C.removeEventListener("pointerdown",ee),(z=t.domElement)==null||z.removeEventListener("pointercancel",K),(k=t.domElement)==null||k.removeEventListener("wheel",Ne),(Q=t.domElement)==null||Q.ownerDocument.removeEventListener("pointermove",ne),(ue=t.domElement)==null||ue.ownerDocument.removeEventListener("pointerup",K),t._domElementKeyEvents!==null&&t._domElementKeyEvents.removeEventListener("keydown",Se)};const t=this,a={type:"change"},s={type:"start"},i={type:"end"},r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let l=r.NONE;const u=1e-6,c=new Bt,m=new Bt;let f=1;const h=new F,p=new X,S=new X,P=new X,M=new X,g=new X,v=new X,w=new X,T=new X,x=new X,_=new F,D=new X;let E=!1;const b=[],R={};function L(){return 2*Math.PI/60/60*t.autoRotateSpeed}function O(){return Math.pow(.95,t.zoomSpeed)}function j(d){t.reverseOrbit||t.reverseHorizontalOrbit?m.theta+=d:m.theta-=d}function G(d){t.reverseOrbit||t.reverseVerticalOrbit?m.phi+=d:m.phi-=d}const W=(()=>{const d=new F;return function(z,k){d.setFromMatrixColumn(k,0),d.multiplyScalar(-z),h.add(d)}})(),H=(()=>{const d=new F;return function(z,k){t.screenSpacePanning===!0?d.setFromMatrixColumn(k,1):(d.setFromMatrixColumn(k,0),d.crossVectors(t.object.up,d)),d.multiplyScalar(z),h.add(d)}})(),V=(()=>{const d=new F;return function(z,k){const Q=t.domElement;if(Q&&t.object instanceof At&&t.object.isPerspectiveCamera){const ue=t.object.position;d.copy(ue).sub(t.target);let Le=d.length();Le*=Math.tan(t.object.fov/2*Math.PI/180),W(2*z*Le/Q.clientHeight,t.object.matrix),H(2*k*Le/Q.clientHeight,t.object.matrix)}else Q&&t.object instanceof wt&&t.object.isOrthographicCamera?(W(z*(t.object.right-t.object.left)/t.object.zoom/Q.clientWidth,t.object.matrix),H(k*(t.object.top-t.object.bottom)/t.object.zoom/Q.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function B(d){t.object instanceof At&&t.object.isPerspectiveCamera||t.object instanceof wt&&t.object.isOrthographicCamera?f=d:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function Z(d){B(f/d)}function q(d){B(f*d)}function se(d){if(!t.zoomToCursor||!t.domElement)return;E=!0;const C=t.domElement.getBoundingClientRect(),z=d.clientX-C.left,k=d.clientY-C.top,Q=C.width,ue=C.height;D.x=z/Q*2-1,D.y=-(k/ue)*2+1,_.set(D.x,D.y,1).unproject(t.object).sub(t.object.position).normalize()}function oe(d){return Math.max(t.minDistance,Math.min(t.maxDistance,d))}function me(d){p.set(d.clientX,d.clientY)}function pe(d){se(d),w.set(d.clientX,d.clientY)}function ve(d){M.set(d.clientX,d.clientY)}function ie(d){S.set(d.clientX,d.clientY),P.subVectors(S,p).multiplyScalar(t.rotateSpeed);const C=t.domElement;C&&(j(2*Math.PI*P.x/C.clientHeight),G(2*Math.PI*P.y/C.clientHeight)),p.copy(S),t.update()}function fe(d){T.set(d.clientX,d.clientY),x.subVectors(T,w),x.y>0?Z(O()):x.y<0&&q(O()),w.copy(T),t.update()}function he(d){g.set(d.clientX,d.clientY),v.subVectors(g,M).multiplyScalar(t.panSpeed),V(v.x,v.y),M.copy(g),t.update()}function de(d){se(d),d.deltaY<0?q(O()):d.deltaY>0&&Z(O()),t.update()}function le(d){let C=!1;switch(d.code){case t.keys.UP:V(0,t.keyPanSpeed),C=!0;break;case t.keys.BOTTOM:V(0,-t.keyPanSpeed),C=!0;break;case t.keys.LEFT:V(t.keyPanSpeed,0),C=!0;break;case t.keys.RIGHT:V(-t.keyPanSpeed,0),C=!0;break}C&&(d.preventDefault(),t.update())}function J(){if(b.length==1)p.set(b[0].pageX,b[0].pageY);else{const d=.5*(b[0].pageX+b[1].pageX),C=.5*(b[0].pageY+b[1].pageY);p.set(d,C)}}function we(){if(b.length==1)M.set(b[0].pageX,b[0].pageY);else{const d=.5*(b[0].pageX+b[1].pageX),C=.5*(b[0].pageY+b[1].pageY);M.set(d,C)}}function Oe(){const d=b[0].pageX-b[1].pageX,C=b[0].pageY-b[1].pageY,z=Math.sqrt(d*d+C*C);w.set(0,z)}function ke(){t.enableZoom&&Oe(),t.enablePan&&we()}function Ve(){t.enableZoom&&Oe(),t.enableRotate&&J()}function ge(d){if(b.length==1)S.set(d.pageX,d.pageY);else{const z=Je(d),k=.5*(d.pageX+z.x),Q=.5*(d.pageY+z.y);S.set(k,Q)}P.subVectors(S,p).multiplyScalar(t.rotateSpeed);const C=t.domElement;C&&(j(2*Math.PI*P.x/C.clientHeight),G(2*Math.PI*P.y/C.clientHeight)),p.copy(S)}function Me(d){if(b.length==1)g.set(d.pageX,d.pageY);else{const C=Je(d),z=.5*(d.pageX+C.x),k=.5*(d.pageY+C.y);g.set(z,k)}v.subVectors(g,M).multiplyScalar(t.panSpeed),V(v.x,v.y),M.copy(g)}function ze(d){const C=Je(d),z=d.pageX-C.x,k=d.pageY-C.y,Q=Math.sqrt(z*z+k*k);T.set(0,Q),x.set(0,Math.pow(T.y/w.y,t.zoomSpeed)),Z(x.y),w.copy(T)}function U(d){t.enableZoom&&ze(d),t.enablePan&&Me(d)}function I(d){t.enableZoom&&ze(d),t.enableRotate&&ge(d)}function ee(d){var C,z;t.enabled!==!1&&(b.length===0&&((C=t.domElement)==null||C.ownerDocument.addEventListener("pointermove",ne),(z=t.domElement)==null||z.ownerDocument.addEventListener("pointerup",K)),Ct(d),d.pointerType==="touch"?He(d):ce(d))}function ne(d){t.enabled!==!1&&(d.pointerType==="touch"?Be(d):be(d))}function K(d){var C,z,k;Dt(d),b.length===0&&((C=t.domElement)==null||C.releasePointerCapture(d.pointerId),(z=t.domElement)==null||z.ownerDocument.removeEventListener("pointermove",ne),(k=t.domElement)==null||k.ownerDocument.removeEventListener("pointerup",K)),t.dispatchEvent(i),l=r.NONE}function ce(d){let C;switch(d.button){case 0:C=t.mouseButtons.LEFT;break;case 1:C=t.mouseButtons.MIDDLE;break;case 2:C=t.mouseButtons.RIGHT;break;default:C=-1}switch(C){case Ze.DOLLY:if(t.enableZoom===!1)return;pe(d),l=r.DOLLY;break;case Ze.ROTATE:if(d.ctrlKey||d.metaKey||d.shiftKey){if(t.enablePan===!1)return;ve(d),l=r.PAN}else{if(t.enableRotate===!1)return;me(d),l=r.ROTATE}break;case Ze.PAN:if(d.ctrlKey||d.metaKey||d.shiftKey){if(t.enableRotate===!1)return;me(d),l=r.ROTATE}else{if(t.enablePan===!1)return;ve(d),l=r.PAN}break;default:l=r.NONE}l!==r.NONE&&t.dispatchEvent(s)}function be(d){if(t.enabled!==!1)switch(l){case r.ROTATE:if(t.enableRotate===!1)return;ie(d);break;case r.DOLLY:if(t.enableZoom===!1)return;fe(d);break;case r.PAN:if(t.enablePan===!1)return;he(d);break}}function Ne(d){t.enabled===!1||t.enableZoom===!1||l!==r.NONE&&l!==r.ROTATE||(d.preventDefault(),t.dispatchEvent(s),de(d),t.dispatchEvent(i))}function Se(d){t.enabled===!1||t.enablePan===!1||le(d)}function He(d){switch(ct(d),b.length){case 1:switch(t.touches.ONE){case $e.ROTATE:if(t.enableRotate===!1)return;J(),l=r.TOUCH_ROTATE;break;case $e.PAN:if(t.enablePan===!1)return;we(),l=r.TOUCH_PAN;break;default:l=r.NONE}break;case 2:switch(t.touches.TWO){case $e.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;ke(),l=r.TOUCH_DOLLY_PAN;break;case $e.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;Ve(),l=r.TOUCH_DOLLY_ROTATE;break;default:l=r.NONE}break;default:l=r.NONE}l!==r.NONE&&t.dispatchEvent(s)}function Be(d){switch(ct(d),l){case r.TOUCH_ROTATE:if(t.enableRotate===!1)return;ge(d),t.update();break;case r.TOUCH_PAN:if(t.enablePan===!1)return;Me(d),t.update();break;case r.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;U(d),t.update();break;case r.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;I(d),t.update();break;default:l=r.NONE}}function Ue(d){t.enabled!==!1&&d.preventDefault()}function Ct(d){b.push(d)}function Dt(d){delete R[d.pointerId];for(let C=0;C<b.length;C++)if(b[C].pointerId==d.pointerId){b.splice(C,1);return}}function ct(d){let C=R[d.pointerId];C===void 0&&(C=new X,R[d.pointerId]=C),C.set(d.pageX,d.pageY)}function Je(d){const C=d.pointerId===b[0].pointerId?b[1]:b[0];return R[C.pointerId]}this.dollyIn=(d=O())=>{q(d),t.update()},this.dollyOut=(d=O())=>{Z(d),t.update()},this.getScale=()=>f,this.setScale=d=>{B(d),t.update()},this.getZoomScale=()=>O(),o!==void 0&&this.connect(o),this.update()}};const Ta={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},Pa={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},Ea=y.forwardRef(({makeDefault:n,camera:e,regress:o,domElement:t,enableDamping:a=!0,keyEvents:s=!1,onChange:i,onStart:r,onEnd:l,...u},c)=>{const m=$(x=>x.invalidate),f=$(x=>x.camera),h=$(x=>x.gl),p=$(x=>x.events),S=$(x=>x.setEvents),P=$(x=>x.set),M=$(x=>x.get),g=$(x=>x.performance),v=e||f,w=t||p.connected||h.domElement,T=y.useMemo(()=>new Sa(v),[v]);return _e(()=>{T.enabled&&T.update()},-1),y.useEffect(()=>(s&&T.connect(s===!0?w:s),T.connect(w),()=>void T.dispose()),[s,w,o,T,m]),y.useEffect(()=>{const x=E=>{m(),o&&g.regress(),i&&i(E)},_=E=>{r&&r(E)},D=E=>{l&&l(E)};return T.addEventListener("change",x),T.addEventListener("start",_),T.addEventListener("end",D),()=>{T.removeEventListener("start",_),T.removeEventListener("end",D),T.removeEventListener("change",x)}},[i,r,l,T,m,S]),y.useEffect(()=>{if(n){const x=M().controls;return P({controls:T}),()=>P({controls:x})}},[n,T]),y.createElement("primitive",Mn({ref:c,object:T,enableDamping:a},u))}),Ca=y.forwardRef(({scale:n=10,frames:e=1/0,opacity:o=1,width:t=1,height:a=1,blur:s=1,near:i=0,far:r=10,resolution:l=512,smooth:u=!0,color:c="#000000",depthWrite:m=!1,renderOrder:f,...h},p)=>{const S=y.useRef(null),P=$(j=>j.scene),M=$(j=>j.gl),g=y.useRef(null);t=t*(Array.isArray(n)?n[0]:n||1),a=a*(Array.isArray(n)?n[1]:n||1);const[v,w,T,x,_,D,E]=y.useMemo(()=>{const j=new Ae(l,l),G=new Ae(l,l);G.texture.generateMipmaps=j.texture.generateMipmaps=!1;const W=new bn(t,a).rotateX(Math.PI/2),H=new Sn(W),V=new mo;V.depthTest=V.depthWrite=!1,V.onBeforeCompile=q=>{q.uniforms={...q.uniforms,ucolor:{value:new ye(c)}},q.fragmentShader=q.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),q.fragmentShader=q.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};const B=new te(Ta),Z=new te(Pa);return Z.depthTest=B.depthTest=!1,[j,W,V,H,B,Z,G]},[l,t,a,n,c]),b=j=>{x.visible=!0,x.material=_,_.uniforms.tDiffuse.value=v.texture,_.uniforms.h.value=j*1/256,M.setRenderTarget(E),M.render(x,g.current),x.material=D,D.uniforms.tDiffuse.value=E.texture,D.uniforms.v.value=j*1/256,M.setRenderTarget(v),M.render(x,g.current),x.visible=!1};let R=0,L,O;return _e(()=>{g.current&&(e===1/0||R<e)&&(R++,L=P.background,O=P.overrideMaterial,S.current.visible=!1,P.background=null,P.overrideMaterial=T,M.setRenderTarget(v),M.render(P,g.current),b(s),u&&b(s*.4),M.setRenderTarget(null),S.current.visible=!0,P.overrideMaterial=O,P.background=L)}),y.useImperativeHandle(p,()=>S.current,[]),y.createElement("group",Mn({"rotation-x":Math.PI/2},h,{ref:S}),y.createElement("mesh",{renderOrder:f,geometry:w,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},y.createElement("meshBasicMaterial",{transparent:!0,map:v.texture,opacity:o,depthWrite:m})),y.createElement("orthographicCamera",{ref:g,args:[-t/2,t/2,a/2,-a/2,i,r]}))}),Dr=42;function Da(n){if(n.length===0)return 0;const e=[...n].sort((t,a)=>t-a),o=e.length>>1;return e.length%2?e[o]:(e[o-1]+e[o])/2}const ae={slowMs:100,smoothMs:33,probes:2,sureMs:1e3,roomyMs:12,settleMs:300,calmRun:5,calmMs:50,calmWaitMs:3e3,gapMs:250,gapRun:3,restMs:1e4,retryMs:1e4,retryMaxMs:3e5};function Aa(n){if(n.length===0)return"probing";const e=Math.min(...n);return e<=ae.smoothMs?"live":n.length<ae.probes&&e<=ae.sureMs?"probing":e<=ae.slowMs?"live":"still"}function _a(n){return{pace:"probing",stage:n,primed:!1,costs:[],first:!0,cost:0,slowRun:0,restUntil:0,retryAt:0,retryMs:ae.retryMs}}function Ra(n,e){switch(e.type){case"primed":return n.pace==="probing"&&!n.primed?{...n,primed:!0}:n;case"timed":{if(n.pace!=="probing")return n;const o=[...n.costs,e.ms],t=Aa(o);if(t==="probing")return{...n,costs:o};const a={...n,pace:t,costs:[],first:!1,cost:Math.min(...o),slowRun:0};return t==="live"?{...a,restUntil:e.now+ae.restMs,retryMs:ae.retryMs}:{...a,retryAt:e.now+n.retryMs,retryMs:Math.min(n.retryMs*2,ae.retryMaxMs)}}case"frame":{if(n.pace!=="live")return n;const o=e.hidden||e.now<n.restUntil||e.dt<=ae.gapMs?0:n.slowRun+1;return o>=ae.gapRun?{...n,pace:"probing",costs:[],slowRun:0}:o===n.slowRun?n:{...n,slowRun:o}}case"stage":return e.stage===n.stage?n:n.pace==="live"?{...n,stage:e.stage}:{...n,stage:e.stage,pace:"probing",primed:!1,costs:[],retryMs:ae.retryMs};case"retry":return n.pace==="still"&&e.now>=n.retryAt?{...n,pace:"probing",costs:[]}:n}}const Oa=new Uint8Array(4);function Ar({run:n,skipMs:e=600,ms:o=2e3,onDone:t}){const a=y.useRef(null),s=y.useRef(t);return s.current=t,y.useEffect(()=>{a.current=n?{from:performance.now()+e,last:0,dts:[]}:null},[n,e]),_e(()=>{const i=a.current;if(!i)return;const r=performance.now();if(document.hidden){a.current={from:r+e,last:0,dts:[]};return}r>=i.from&&i.last>0&&i.dts.push(r-i.last),i.last=r;const l=r-i.from;l>=o&&(i.dts.length>=3||l>=o*4)&&(a.current=null,s.current(i.dts.length?Da(i.dts):l))}),null}function za({pace:n,idle:e,stage:o,onPace:t}){const a=$(c=>c.get),s=$(c=>c.invalidate),i=y.useRef(0),r=y.useRef(null);r.current||(r.current=_a(o));const l=y.useRef(t);l.current=t;const u=y.useCallback(c=>{const m=r.current,f=r.current=Ra(m,c);f.pace!==m.pace&&l.current(f.pace,{first:m.first,ms:f.cost})},[]);return _e((c,m)=>{i.current++,e||u({type:"frame",dt:m*1e3,now:performance.now(),hidden:document.hidden})}),y.useEffect(()=>u({type:"stage",stage:o}),[o,u]),y.useEffect(()=>{if(e||n!=="probing")return;let c=!0,m=0,f=0;const h=i.current,p=()=>{let g=0;try{const v=a();if(po(v.gl)>0){Tn(v.gl).then(()=>{c&&(s(),P())});return}const w=Mt(v.gl),T=performance.now();v.advance(T,!1);const x=v.gl.getContext();if(x.readPixels(0,0,1,1,x.RGBA,x.UNSIGNED_BYTE,Oa),g=performance.now()-T,Mt(v.gl)>w){P();return}}catch{}u({type:"timed",ms:g,now:performance.now()}),c&&r.current.pace==="probing"&&P()},S=()=>{let g=0,v=0;const w=performance.now(),T=x=>{c&&(v=g>0&&x-g<ae.calmMs?v+1:0,g=x,v>=ae.calmRun||x-w>ae.calmWaitMs?p():m=requestAnimationFrame(T))};m=requestAnimationFrame(T)},P=()=>f=window.setTimeout(S,ae.settleMs),M=()=>{c&&(i.current>h?(u({type:"primed"}),m=requestAnimationFrame(P)):m=requestAnimationFrame(M))};return r.current.primed?P():(s(),m=requestAnimationFrame(M)),()=>{c=!1,cancelAnimationFrame(m),clearTimeout(f)}},[n,e,o,a,s,u]),y.useEffect(()=>{if(e||n!=="still")return;let c=0;const m=f=>{c=window.setTimeout(()=>{if(document.hidden)return m(5e3);u({type:"retry",now:performance.now()}),r.current.pace==="still"&&m(50)},f)};return m(Math.max(0,r.current.retryAt-performance.now())),()=>clearTimeout(c)},[n,e,u]),null}const mt=10,Na=.5;function Ua(n,e,o){const t={x:0,y:0,w:n,h:e};if(!(n>0&&e>0))return t;const a=o.map(f=>({l:Math.max(0,f.x-mt),t:Math.max(0,f.y-mt),r:Math.min(n,f.x+f.w+mt),b:Math.min(e,f.y+f.h+mt)})).filter(f=>f.r>f.l&&f.b>f.t);if(a.length===0)return t;const s=[0,...a.map(f=>f.r)],i=[n,...a.map(f=>f.l)],r=[0,...a.map(f=>f.b)],l=[e,...a.map(f=>f.t)];let u=null,c=0,m=0;for(const f of s)for(const h of i)if(!(h<=f))for(const p of r)for(const S of l){if(S<=p||a.some(g=>g.l<h&&g.r>f&&g.t<S&&g.b>p))continue;const P=Math.min((h-f)/n,(S-p)/e),M=(h-f)*(S-p);(P>c+1e-9||Math.abs(P-c)<=1e-9&&M>m)&&(u={x:f,y:p,w:h-f,h:S-p},c=P,m=M)}return u??t}function La(n,e,o){if(!(n>0&&e>0))return null;const t=Math.min(1,Math.max(Na,Math.min(o.w/n,o.h/e))),a=o.x+o.w/2,s=o.y+o.h/2;if(t===1&&Math.abs(a-n/2)<.5&&Math.abs(s-e/2)<.5)return null;const i=t*n,r=t*e;return{fullWidth:i,fullHeight:r,x:i/2-a,y:r/2-s,width:n,height:e}}function Ut(n){return n.habitat==="water"||n.locomotion==="swim"}const Pt={forest:"canopy",jungle:"canopy",taiga:"canopy",meadow:"lake",marsh:"lake",savanna:"open",tundra:"open",ice:"open",desert:"open",volcanic:"open",alien:"open"},On={forest:"wood",meadow:"meadow",jungle:"jungle",taiga:"taiga",marsh:"marsh",savanna:"savanna",tundra:"tundra",ice:"ice",desert:"desert",volcanic:"volcanic",alien:"alien"},Fa={fur:["taiga","tundra","ice","forest"],feathers:["savanna","meadow","tundra"],scales:["desert","savanna","jungle"],plates:["volcanic","desert","tundra"],chitin:["jungle","forest","desert"],slime:["marsh","jungle"],skin:["forest","jungle","savanna","meadow"],crystal:["alien"]};function ja(n,e){if(!e)return Ut(n)?{scene:"meadow",wades:!0}:{scene:n.habitat==="land"&&!n.flies&&!n.glides?"forest":"meadow",wades:!1};if(Ut(n))return{scene:n.habitat==="water"?"meadow":"marsh",wades:!0};if(n.flies)return{scene:"meadow",wades:!1};if(n.glides)return{scene:"jungle",wades:!1};if(n.habitat==="amphibious")return{scene:"marsh",wades:!1};const o=Fa[e.covering];let t=o[0],a=1/0;for(const s of o){const i=Wn[On[s]],r=Math.hypot((i>>16&255)/255-e.coat[0],(i>>8&255)/255-e.coat[1],(i&255)/255-e.coat[2]);r<a-.02&&(a=r,t=s)}return{scene:t,wades:!1}}function _r(n){if(n.plan==="coil"||n.plan==="spire"||n.plan==="bladder"||n.glow>.35)return"alien";const o=n.leaf.count===0&&n.crown.fill<.05;return o&&n.bark.light<.12?"volcanic":n.plan==="cactus"||o&&n.thorns.density>.4?"desert":n.plan==="conifer"?"taiga":n.plan==="palm"||n.plan==="vine"?"jungle":n.plan==="reed"?"marsh":n.plan==="fern"||n.plan==="fungus"?"forest":n.crown.shape==="umbrella"?"savanna":n.leaf.shape==="broad"&&n.leaf.length>1.2?"jungle":n.deciduous&&n.stem.height<1.2?"tundra":"meadow"}const Vt=-2.5,Ia=.6,Lt=-.06,ka=.24,Va=.15;function Ha(n,e,o){return n+Va*e-Lt*o}const Ba={forest:{sky:{zenith:"#1f2e1b",horizon:"#7b9772",below:"#3b4630",glow:"#b9cf8e",glowAt:[.3,-1],glowTight:2,glowFall:3},haze:{near:2.2,far:12},ground:{tint:"#ffffff",inner:1.3,outer:3.6,dim:.5,tile:1.7},key:{dir:[-.3,1.7,.55],color:"#fff2d8",intensity:2},rim:{dir:[.7,.8,-1],color:"#c4e0b0",intensity:1.3},hemi:{sky:"#a9c896",ground:"#4b4226",intensity:.6},ambient:.12,camera:{elevation:.24,distance:1.38},motes:{count:70,color:"#f2ecbe",size:.006,opacity:.32},bloom:{strength:.3,radius:.45,threshold:.92},grade:{shadows:[.94,1.02,1],highlights:[1.04,1.02,.94],saturation:1,contrast:1.05},vignette:.45},meadow:{sky:{zenith:"#4a82c4",horizon:"#9dbfe0",below:"#7d8b6a",glow:"#ffe6bd",glowAt:[-1,-.25],glowTight:3,glowFall:2.5,bright:1.5},haze:{near:4,far:28},ground:{tint:"#ffffff",inner:2.2,outer:7,dim:.8,tile:1.4},key:{dir:[-.62,.62,.62],color:"#fff0da",intensity:2.1},rim:{dir:[.8,.7,-1],color:"#d2e4ff",intensity:1.2},hemi:{sky:"#bcd6f2",ground:"#5c6c3a",intensity:.62},ambient:.14,camera:{elevation:.24,distance:1.38},motes:{count:26,color:"#fff8dc",size:.005,opacity:.22},bloom:{strength:.26,radius:.4,threshold:.94},grade:{shadows:[.96,1,1.04],highlights:[1.03,1.01,.96],saturation:1.02,contrast:1.03},vignette:.32}};function Ee(n,e){return{sky:{...n.sky,...e.sky},haze:{...n.haze,...e.haze},ground:{...n.ground,...e.ground},key:{...n.key,...e.key},rim:{...n.rim,...e.rim},hemi:{...n.hemi,...e.hemi},ambient:e.ambient??n.ambient,camera:n.camera,motes:{...n.motes,...e.motes},bloom:{...n.bloom,...e.bloom},grade:{...n.grade,...e.grade},vignette:e.vignette??n.vignette}}const{forest:_t,meadow:Fe}=Ba,Ga={forest:_t,meadow:Fe,jungle:Ee(_t,{sky:{zenith:"#101c12",horizon:"#4d6b45",below:"#22301c",glow:"#9fbf6a"},haze:{near:1.6,far:9},ground:{dim:.42},key:{color:"#ffeccc",intensity:1.7},hemi:{sky:"#7fa36c",ground:"#2c2a16",intensity:.5},motes:{count:110,color:"#d8e8a0",opacity:.28},grade:{saturation:1.08,contrast:1.08},vignette:.55}),taiga:Ee(_t,{sky:{zenith:"#2a3340",horizon:"#8a9aa0",below:"#3a4036",glow:"#d8dcc8"},haze:{near:2.4,far:13},key:{color:"#f4ecdc",intensity:1.8},rim:{color:"#c8d8e8"},hemi:{sky:"#b0bcc4",ground:"#4a3a26"},motes:{count:40,color:"#eef0e8"},grade:{shadows:[.94,.99,1.05],saturation:.9}}),marsh:Ee(Fe,{sky:{zenith:"#5e6f78",horizon:"#aab4a8",below:"#5c6448",glow:"#e8e0c0",bright:1.2},haze:{near:2.5,far:16},key:{color:"#f4ecd8",intensity:1.7},hemi:{sky:"#b8c4bc",ground:"#4c5430"},motes:{count:60,color:"#f0f0e0",size:.006,opacity:.2},grade:{saturation:.88}}),savanna:Ee(Fe,{sky:{zenith:"#5a8ac0",horizon:"#e8d4a8",below:"#9a8050",glow:"#ffd890",glowAt:[-1,-.2],glowTight:2.5,bright:1.6},haze:{near:5,far:28},key:{dir:[-.75,.5,.55],color:"#ffe2b0",intensity:2.3},rim:{color:"#ffe0c0"},hemi:{sky:"#d0dcec",ground:"#8a6a38"},motes:{count:30,color:"#f8e4a8"},grade:{highlights:[1.06,1,.9],saturation:1.05}}),tundra:Ee(Fe,{sky:{zenith:"#5d7896",horizon:"#c3ccd0",below:"#77786a",glow:"#f2e4c8",glowAt:[-1,-.3],bright:1.4},haze:{near:4,far:26},ground:{dim:.75,tile:1.5},key:{dir:[-.7,.45,.6],color:"#ffe6c8",intensity:2},rim:{color:"#d4e2f4"},hemi:{sky:"#c8d4e0",ground:"#6a6650"},motes:{count:20},grade:{saturation:.85}}),ice:Ee(Fe,{sky:{zenith:"#3f6fae",horizon:"#cfe0f0",below:"#b8c8d8",glow:"#fff4e0",bright:1.7},haze:{near:5,far:30},key:{color:"#fff6ea",intensity:2.2},rim:{color:"#c4dcff",intensity:1.4},hemi:{sky:"#d4e4f8",ground:"#a8b8cc",intensity:.75},motes:{count:50,color:"#ffffff",size:.004,opacity:.35},bloom:{strength:.32,threshold:.88},grade:{shadows:[.92,.98,1.08],highlights:[1.02,1.02,1],saturation:.9,contrast:1.04}}),desert:Ee(Fe,{sky:{zenith:"#4f86c2",horizon:"#e6d6b8",below:"#b89a70",glow:"#fff0d0",glowAt:[-.6,-1],bright:1.7},haze:{near:4,far:24},key:{dir:[-.4,1.2,.5],color:"#fff4e0",intensity:2.5},rim:{color:"#ffe8c8",intensity:1},hemi:{sky:"#d8e0ec",ground:"#a07a4c",intensity:.7},motes:{count:30,color:"#f0dcb0"},grade:{highlights:[1.05,1.01,.93],contrast:1.06},vignette:.3}),volcanic:Ee(Fe,{sky:{zenith:"#2a2628",horizon:"#6a5a52",below:"#2a2220",glow:"#ff7a3a",glowAt:[.5,-1],glowTight:2,glowFall:3,bright:1},haze:{near:2.5,far:14},ground:{dim:.5,tile:2.6},key:{dir:[-.3,1.4,.5],color:"#ffd8b8",intensity:1.6},rim:{color:"#ff8a50",intensity:1.6},hemi:{sky:"#7a6e6a",ground:"#5a2a18",intensity:.55},motes:{count:80,color:"#ff9a50",size:.005,opacity:.5},bloom:{strength:.4,threshold:.8},grade:{shadows:[1,.96,.94],highlights:[1.06,.98,.9],saturation:.9,contrast:1.1},vignette:.5}),alien:Ee(Fe,{sky:{zenith:"#1c1430",horizon:"#5a4a78",below:"#2a2038",glow:"#9ae8d0",glowTight:2.5,bright:1},haze:{near:2.2,far:12},ground:{tile:2.6},key:{dir:[-.3,1.5,.6],color:"#e8dcff",intensity:1.5},rim:{color:"#7af0d8",intensity:1.6},hemi:{sky:"#8a7ab0",ground:"#2a4a44",intensity:.6},motes:{count:90,color:"#a8ffe0",size:.006,opacity:.45},bloom:{strength:.45,threshold:.82},grade:{shadows:[1,.95,1.08],highlights:[1,1.04,1.02],saturation:1.05,contrast:1.08},vignette:.5})},Wa={volcanic:[.8,.13,.02],alien:[.16,.6,.48]},Ka={forest:28,meadow:40,jungle:16,taiga:60,marsh:40,savanna:40,tundra:22,ice:40,desert:26,volcanic:30,alien:34};function qa(n,e,o,t,a,s){const i=(f,h,p)=>f+(h-f)*p,r=(f,h,p)=>Math.min(1,Math.max(0,(p-f)/(h-f))),l=o-.5,u={r:0,g:0,b:0,h:0,glow:0},c=(f,h)=>{u.r=i(u.r,f[0],h),u.g=i(u.g,f[1],h),u.b=i(u.b,f[2],h)},m=(f,h)=>1-r(0,h,Math.abs(f-.5));switch(n){case"jungle":{if(c([30+l*14,26+l*12,16+l*8],1),c([38+o*30,62+o*34,22+o*10],r(.42,.7,e)),a.h>0&&a.keep<.5){const f=[[70,52,26],[58,64,28],[84,60,30],[46,40,22],[76,72,34]][a.hue];c(f,Math.min(1,a.h*3)),u.h+=a.h*.15}break}case"taiga":{c([92+l*30,54+l*18,30+l*10],1);const f=r(.5,.72,e)*.85;c([84+o*30,96+o*30,62+o*14],f),a.h>0&&a.keep<.7&&c([66,38,22],Math.min(1,a.h*2)*.7),u.h+=o*.1;break}case"marsh":{c([46+e*24+l*20,66+e*26+l*24,34+l*10],1),c([36,34,24],r(.6,.75,t)*.8),c([132,124,66],r(.68,.85,e)*.5);break}case"savanna":{c([172+l*30,144+l*26,78+l*14],1),c([122,124,62],r(.55,.8,e)*.6),c([150,84,50],r(.66,.8,t)*.7),u.h+=o*.12;break}case"tundra":{if(c([96+l*24,94+l*22,66+l*14],1),c([150,150,124],r(.5,.8,s(2))*.45),c([120,72,48],r(.62,.85,s(1))*.35),a.h>0&&a.keep<.4){const f=104+a.hue*12;c([f,f,f-6],Math.min(1,a.h*4)),u.h+=a.h*.4}break}case"ice":{const f=r(.35,.65,e);c([228+l*16,234+l*14,244+l*8],1),c([176,200,234],(1-f)*.55),u.h+=e*.6+o*.08;break}case"desert":{const f=.5+.5*Math.sin((t*2+e*3)*Math.PI*2);c([204+l*18,164+l*16,112+l*12],1),c([176,136,92],(1-f)*.35),u.h+=f*.18,a.h>0&&a.keep<.18&&(c([132+a.hue*8,98,70],Math.min(1,a.h*4)),u.h+=a.h*.3);break}case"volcanic":{const f=r(.6,.78,e);c([20+l*16,18+l*14,17+l*12],1),c([92+l*20,88+l*18,84+l*16],f);const h=m(s(2),.026)*(1-f)*r(.56,.7,s(1));c([90,22,8],h),u.glow=h,u.h+=(1-f)*o*.5-h*.4;break}case"alien":{c([52+l*20,36+l*16,64+l*22],1),c([30,58,60],r(.55,.8,e)*.6);const f=m(s(2),.024)*r(.5,.66,s(0)),h=a.h>0&&a.keep<.1?Math.min(1,a.h*3):0,p=Math.max(f,h);c([90,220,190],p*.6),u.glow=p,u.h+=o*.15+h*.2;break}}return u}function Ya(n,e=256,o=5){const t=e,a=je(o),s=[4,8,16,32,64].map(g=>({p:g,v:Float32Array.from({length:g*g},()=>a())})),i=(g,v,w)=>{const T=g/t*w.p,x=v/t*w.p,_=Math.floor(T),D=Math.floor(x),E=(T-_)*(T-_)*(3-2*(T-_)),b=(x-D)*(x-D)*(3-2*(x-D)),R=(j,G)=>w.v[(G%w.p+w.p)%w.p*w.p+(j%w.p+w.p)%w.p],L=R(_,D)+(R(_+1,D)-R(_,D))*E,O=R(_,D+1)+(R(_+1,D+1)-R(_,D+1))*E;return L+(O-L)*b},r=Ka[n],l=n==="forest"||n==="jungle"||n==="taiga",u=[[108,78,46],[124,90,52],[92,64,40],[78,56,36],[116,96,60]],c=[[236,232,214],[238,204,90],[196,170,220]],m=Array.from({length:r*r},()=>({x:a(),y:a(),turn:a()*Math.PI,len:.3+a()*.3,wide:.14+a()*.12,hue:Math.floor(a()*5),keep:a()})),f=(g,v)=>{const w=g/t*r,T=v/t*r,x=Math.floor(w),_=Math.floor(T);let D=0,E=0,b=1;for(let R=-1;R<=1;R++)for(let L=-1;L<=1;L++){const O=m[((_+R)%r+r)%r*r+((x+L)%r+r)%r],j=w-(x+L+O.x),G=T-(_+R+O.y),W=(j*Math.cos(O.turn)+G*Math.sin(O.turn))/O.len,H=(-j*Math.sin(O.turn)+G*Math.cos(O.turn))/O.wide,V=l?W*W+H*H:(j*j+G*G)/.012;V<1&&1-V>D&&(D=1-V,E=O.hue,b=O.keep)}return{h:D,hue:E,keep:b}},h=new Uint8Array(t*t*4),p=new Float32Array(t*t),S=new Float32Array(t*t);for(let g=0;g<t;g++)for(let v=0;v<t;v++){const w=g*t+v,T=i(v,g,s[0])*.6+i(v,g,s[1])*.4,x=i(v,g,s[3])*.5+i(v,g,s[4])*.5,_=i(v,g,s[2]);let D,E,b,R=_*.4+x*.25;if(n==="forest"){const O=Math.min(1,Math.max(0,(T-.36)*3.2));D=54+(x-.5)*18,E=42+(x-.5)*16,b=30+(x-.5)*12;const j=70+x*52,G=92+x*54,W=34+x*18;D+=(j-D)*O,E+=(G-E)*O,b+=(W-b)*O,R+=O*x*.35;const H=f(v,g);if(H.h>0&&H.keep<.12+(1-O)*.55){const V=u[H.hue],B=Math.min(1,H.h*3),Z=H.h>.9?.82:1;D+=(V[0]*Z-D)*B,E+=(V[1]*Z-E)*B,b+=(V[2]*Z-b)*B,R+=H.h*.12}}else if(n!=="meadow"){const O=qa(n,T,x,_,f(v,g),j=>i(v,g,s[j]));D=O.r,E=O.g,b=O.b,R+=O.h,S[w]=O.glow}else{const O=T;D=62+O*40+(x-.5)*26,E=92+O*34+(x-.5)*30,b=34+O*10+(x-.5)*12;const j=Math.max(0,_-.62)*2.2;D+=(150-D)*j*.5,E+=(140-E)*j*.5,b+=(76-b)*j*.5;const G=f(v,g);if(G.h>0&&G.hue<3&&G.keep<.3&&_>.5){const W=c[G.hue],H=Math.min(1,G.h*2.5);D+=(W[0]-D)*H,E+=(W[1]-E)*H,b+=(W[2]-b)*H}}p[w]=R,h[w*4]=Math.round(Math.min(255,Math.max(0,D))),h[w*4+1]=Math.round(Math.min(255,Math.max(0,E))),h[w*4+2]=Math.round(Math.min(255,Math.max(0,b)));const L=i(v,g,s[1])*.55+i(v,g,s[2])*.45;h[w*4+3]=Pt[n]==="canopy"?Math.round(L*255):Math.round((1-Math.min(1,S[w]))*255)}const P=new Uint8Array(t*t*4),M=t/40;for(let g=0;g<t;g++)for(let v=0;v<t;v++){const w=p[g*t+(v+1)%t]-p[g*t+(v+t-1)%t],T=p[(g+1)%t*t+v]-p[(g+t-1)%t*t+v],x=-w*M,_=-T*M,D=Math.hypot(x,_,1),E=(g*t+v)*4;P[E]=Math.round((x/D*.5+.5)*255),P[E+1]=Math.round((_/D*.5+.5)*255),P[E+2]=Math.round((1/D*.5+.5)*255),P[E+3]=255}return{size:t,albedo:h,normal:P}}function Za(n=23,e=2.4){const o=je(n),t=[],a=[{count:4,near:e,far:e+3,r:[.16,.3]},{count:9,near:e+3,far:9.5,r:[.2,.42]},{count:14,near:9.5,far:15,r:[.25,.55]}];for(const s of a){let i=0;for(let r=0;i<s.count&&r<600;r++){const l=Math.PI+(o()*2-1)*2,u=s.near+o()*(s.far-s.near),c=Math.sin(l)*u,m=Math.cos(l)*u,f=s.r[0]+o()*(s.r[1]-s.r[0]);if(t.some(p=>Math.hypot(p.x-c,p.z-m)<(p.r+f)*4))continue;const h=o()*.08;t.push({x:c,z:m,r:f,lean:h,leanTo:o()*Math.PI*2,seed:o()*1e6}),i++}}return t}function $a(n=31,e=1.1){const o=je(n),t=[];for(let a=0;t.length<22&&a<800;a++){const s=Math.PI+(o()*2-1)*2.05,i=e+o()*o()*5,r=Math.sin(s)*i,l=Math.cos(s)*i,u=.32+o()*.4+i*.04;t.some(c=>Math.hypot(c.x-r,c.z-l)<(c.scale+u)*.7)||t.push({x:r,z:l,scale:u,turn:o()*Math.PI*2,seed:o()*1e6})}return t}function zn(n,e=Vt){return e+.35*Math.sin(.55*n+1.7)+.2*Math.sin(1.3*n)}function Nn(n){return-10.5+.8*Math.sin(.21*n+.4)}const Xa={forest:[],meadow:[],jungle:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:6,near:1.6,far:6,tall:[1,1.6]},{kind:"under",count:26,near:1,far:5,tall:[.5,.9]}],taiga:[{kind:"pine",count:14,near:2.8,far:13,tall:[5,9]},{kind:"under",count:12,near:1,far:5,tall:[.35,.6]},{kind:"rock",count:4,near:1.4,far:6,tall:[.25,.5]}],marsh:[{kind:"under",count:30,near:.9,far:5.5,tall:[.6,1.1]},{kind:"bush",count:4,near:2,far:8,tall:[.9,1.4]}],savanna:[{kind:"tree",count:3,near:4,far:12,tall:[5,7]},{kind:"bush",count:3,near:2.5,far:9,tall:[.9,1.3]},{kind:"under",count:40,near:1,far:6,tall:[.6,1.1]},{kind:"rock",count:2,near:2,far:8,tall:[.3,.6]}],tundra:[{kind:"under",count:24,near:1,far:6,tall:[.25,.45]},{kind:"rock",count:12,near:1.2,far:9,tall:[.2,.7]}],ice:[{kind:"pine",count:3,near:8,far:13,tall:[5,7]},{kind:"rock",count:8,near:1.6,far:10,tall:[.25,.9]}],desert:[{kind:"under",count:7,near:1.4,far:7,tall:[.5,1.2]},{kind:"bush",count:1,near:3,far:8,tall:[.8,1.1]},{kind:"rock",count:14,near:1.2,far:10,tall:[.2,.8]}],volcanic:[{kind:"pine",count:4,near:3,far:12,tall:[4,6]},{kind:"under",count:6,near:1.2,far:5,tall:[.3,.5]},{kind:"rock",count:22,near:1.2,far:11,tall:[.2,1]}],alien:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:8,near:1.6,far:7,tall:[1,1.6]},{kind:"under",count:24,near:1,far:5,tall:[.5,1]}]};function Qa(n,e=Vt,o=41){const t=je(o),a=[],s=Pt[n]==="lake";for(const i of Xa[n]){let r=0;for(let l=0;r<i.count&&l<900;l++){const u=Math.PI+(t()*2-1)*2,c=t(),m=i.near+c*(i.far-i.near),f=Math.sin(u)*m,h=Math.cos(u)*m,[p,S]=i.tall,P=p+(S-p)*(.5*c+.5*t()),M=t(),g=t()*Math.PI*2,v=h<zn(f,e)&&h>Nn(f);if(s&&i.kind!=="under"&&v)continue;const w=i.kind==="tree"||i.kind==="pine"?.5:.35;a.some(T=>Math.hypot(T.x-f,T.z-h)<(T.scale+P)*w*.5)||(a.push({kind:i.kind,x:f,z:h,scale:P,turn:g,pick:M}),r++)}}return a}function pt(n,e,o){const t=n[e].filter(a=>a.grounds.includes(o));return t.length>0?t:n[e].filter(a=>a.grounds.length===0)}function Ja(n){const e=(n.hueA%1+1)%1,o=Math.min(1,n.sat),t=Math.min(1,Math.max(0,n.light)),a=s=>{const i=(s+e*12)%12,r=o*Math.min(t,1-t);return t-r*Math.max(-1,Math.min(i-3,9-i,1))};return[a(0),a(8),a(4)]}const Rr=100,es=.04,Or=.15,zr=3;function Nr(n){return{near:new Uint32Array(n),far:new Uint32Array(n),nNear:0,nFar:0}}function Ur(n,e,o,t,a,s){const[i,r,l]=n,u=o*(1-es),c=u*u,m=t*t,f=Math.floor(e.length/3);let h=0,p=0,S=!1;for(let P=0;P<f;P++){if(a&&a[P])continue;const M=e[P*3]-i,g=e[P*3+1]-r,v=e[P*3+2]-l,w=M*M+g*g+v*v,T=Math.min(1,Math.max(0,-(i*M+r*g+l*v)/(w||1))),x=i+M*T,_=r+g*T,D=l+v*T;x*x+_*_+D*D<c||(w<m?(s.near[h]!==P&&(S=!0),s.near[h++]=P):(s.far[p]!==P&&(S=!0),s.far[p++]=P))}return(h!==s.nNear||p!==s.nFar)&&(S=!0),s.nNear=h,s.nFar=p,S}function on(n,e,o,t){if(!n)return;const a=n.instanceMatrix.array,s=o&&n.instanceColor?n.instanceColor.array:null;let i=0;for(const[r,l]of t)for(let u=0;u<l;u++,i++){const c=r[u];for(let m=0;m<16;m++)a[i*16+m]=e[c*16+m];s&&o&&(s[i*3]=o[c*3],s[i*3+1]=o[c*3+1],s[i*3+2]=o[c*3+2])}n.count=i,n.visible=i>0,n.instanceMatrix.clearUpdateRanges(),n.instanceMatrix.addUpdateRange(0,Math.max(1,i)*16),n.instanceMatrix.needsUpdate=!0,s&&n.instanceColor&&(n.instanceColor.clearUpdateRanges(),n.instanceColor.addUpdateRange(0,Math.max(1,i)*3),n.instanceColor.needsUpdate=!0)}const ts={tree:{near:1800,far:280},pine:{near:1800,far:280},bush:{near:900,far:160},under:{near:500,far:110}};function ns(n,e=Kn){const o=a=>({species:a,meshes:vo(qn(a.genome),{fruit:a.role!=="bush",budget:ts[a.role]}),fruit:new ye().setHSL(a.genome.fruit.hue,.72,.42)}),t=a=>e.includes(a)?n[a].map(o):[];return{tree:t("tree"),pine:t("pine"),bush:t("bush"),under:t("under")}}function os(n){for(const e of Object.values(n))for(const o of e)o.meshes.near.dispose(),o.meshes.far.dispose()}const as=new Ke,an=new st,sn=new F,rn=new F,ss=new F(0,1,0),ln=new go,rs=new Ke,vt=new xo,is=.2,ls=1.5,cs=6;class Lr{constructor(e,o,t,a={}){Ge(this,"group",new yo);Ge(this,"kinds",[]);Ge(this,"since",1/0);Ge(this,"from",new F(1e9,0,0));Ge(this,"facing",new st);Ge(this,"fresh",!0);this.items=e,o.forEach((s,i)=>{const r=e.flatMap((m,f)=>m.look===i?[f]:[]);if(r.length===0)return;const l=r.length,u=(m,f)=>{const h=new Pn(m,t,l);return h.instanceColor=new wo(new Float32Array(l*3),3),h.frustumCulled=!1,h.castShadow=!!a.cast,h.receiveShadow=!!a.receive&&!f,h.count=0,this.group.add(h),h},c={near:u(s.meshes.near,!1),far:u(s.meshes.far,!0),items:r,mats:new Float32Array(l*16),cols:new Float32Array(l*3),mid:new Float32Array(l*3),reach:new Float32Array(l),pickNear:new Uint32Array(l),pickFar:new Uint32Array(l)};r.forEach((m,f)=>{const h=e[m];an.setFromAxisAngle(ss,h.r),sn.set(h.x,h.y-.02*h.h,h.z),rn.setScalar(h.h),as.compose(sn,an,rn).toArray(c.mats,f*16),c.cols.set([1,0,0],f*3),c.mid.set([h.x,h.y+h.h*.5,h.z],f*3),c.reach[f]=h.h*Math.max(.55,s.meshes.aspect)+.5}),this.kinds.push(c)})}lod(e,o,t,a=1/0){this.since+=t;const s=e.position,i=Math.abs(this.facing.dot(e.quaternion))<.9995;if(!this.fresh&&!i&&this.since<is&&s.distanceToSquared(this.from)<ls**2)return;this.since=0,this.from.copy(s),this.facing.copy(e.quaternion),this.fresh=!1,e.updateMatrixWorld(),ln.setFromProjectionMatrix(rs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));const r=o*o,l=a*a;for(const u of this.kinds){let c=0,m=0;for(let f=0;f<u.items.length;f++){if(vt.center.fromArray(u.mid,f*3),vt.radius=u.reach[f]+cs,!ln.intersectsSphere(vt))continue;const h=vt.center.distanceToSquared(s);h<r?u.pickNear[c++]=f:h<l&&(u.pickFar[m++]=f)}on(u.near,u.mats,u.cols,[[u.pickNear,c]]),on(u.far,u.mats,u.cols,[[u.pickFar,m]])}}tint(e){for(const o of this.kinds)o.items.forEach((t,a)=>o.cols.set(e(t),a*3));this.fresh=!0}wear(e){for(const o of this.kinds)o.near.material!==e&&(o.near.material=e),o.far.material!==e&&(o.far.material=e)}dispose(){for(const e of this.kinds)e.near.dispose(),e.far.dispose()}}function us(n){const e=new Mo(.5,1),o=e.getAttribute("position"),t=new F;for(let s=0;s<o.count;s++){t.fromBufferAttribute(o,s);const i=.72+.5*Yn(n,Math.round(t.x*97),Math.round(t.y*89),Math.round(t.z*83));t.multiplyScalar(i),t.y=t.y*.62+.12,o.setXYZ(s,t.x,t.y,t.z)}const a=e.toNonIndexed();return e.dispose(),a.computeVertexNormals(),a}const cn=new Map;let We=null;function Ft(n){const e=cn.get(n);if(e)return e;const o=Ya(n,256),t=(l,u)=>{const c=new Tt(l,o.size,o.size,jt);return c.wrapS=c.wrapT=rt,c.magFilter=Ot,c.minFilter=bo,c.generateMipmaps=!0,c.anisotropy=4,u&&(c.colorSpace=So),c.needsUpdate=!0,c};let a=0;const s=o.size*o.size,i=l=>Math.pow(l/255,2.2);for(let l=0;l<s;l++){const u=o.albedo.subarray(l*4,l*4+3);a+=(i(u[0])+i(u[1])+i(u[2]))/3}const r={albedo:t(o.albedo,!0),normal:t(o.normal,!1),mean:a/s};return cn.set(n,r),r}function fs(){if(We)return We;const n=64,e=new Uint8Array(n*n*4);for(let o=0;o<n;o++)for(let t=0;t<n;t++){const a=Math.hypot((t+.5)/n-.5,(o+.5)/n-.5)*2,s=Math.round(255*Math.pow(Math.max(0,1-a),1.6));e.set([s,s,s,255],(o*n+t)*4)}return We=new Tt(e,n,n,jt),We.magFilter=Ot,We.minFilter=Ot,We.needsUpdate=!0,We}function Y(n,e=1){return new ye(n).multiplyScalar(e)}function St(n){return new F(n[0],n[1],n[2]).normalize()}function Un(n){return new X(n.sky.glowAt[0],n.sky.glowAt[1]).normalize()}function it(n,e,o=1){const t=(n.hemi.intensity+n.ambient)/Math.PI;return{uKeyDir:{value:St(n.key.dir)},uKeyCol:{value:Y(n.key.color,n.key.intensity/Math.PI)},uRimDir:{value:St(n.rim.dir)},uRimCol:{value:Y(n.rim.color,n.rim.intensity/Math.PI*o)},uSkyCol:{value:Y(n.hemi.sky,t)},uGndCol:{value:Y(n.hemi.ground,t)},uHaze:{value:Y(n.sky.horizon)},uHazeNear:{value:n.haze.near*e},uHazeFar:{value:n.haze.far*e},uGlow:{value:Y(n.sky.glow)},uGlowAt:{value:Un(n)},uGlowTight:{value:n.sky.glowTight},uInner:{value:n.ground.inner*e},uOuter:{value:n.ground.outer*e},uDim:{value:n.ground.dim}}}function Ln(n){const e=n.sky.bright??1;return{uZenith:{value:Y(n.sky.zenith,e)},uHorizon:{value:Y(n.sky.horizon,e)},uBelow:{value:Y(n.sky.below,e)},uGlow:{value:Y(n.sky.glow,e)},uGlowAt:{value:Un(n)},uGlowTight:{value:n.sky.glowTight},uGlowFall:{value:n.sky.glowFall}}}const Qe="transpose(mat3(modelMatrix)) * cameraPosition",lt=`
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uRimDir;
uniform vec3 uRimCol;
uniform vec3 uSkyCol;
uniform vec3 uGndCol;
uniform vec3 uHaze;
uniform float uHazeNear;
uniform float uHazeFar;
uniform vec3 uGlow;
uniform vec2 uGlowAt;
uniform float uGlowTight;
uniform float uInner;
uniform float uOuter;
uniform float uDim;
vec3 lightOf(vec3 n, float keyShare) {
  return mix(uGndCol, uSkyCol, n.y * 0.5 + 0.5)
    + uKeyCol * max(dot(n, uKeyDir), 0.0) * keyShare
    + uRimCol * max(dot(n, uRimDir), 0.0);
}
// (the haze is lit as the sky is at the horizon: brighter toward the glow)
vec3 hazeOf(vec3 p, vec3 cam) {
  vec2 away = p.xz - cam.xz;
  float l = length(away);
  vec2 dir = l > 1e-4 ? away / l : vec2(0.0, -1.0);
  return uHaze + uGlow * pow(max(dot(dir, uGlowAt), 0.0), uGlowTight);
}
float hazeAt(vec3 p) {
  return smoothstep(uHazeNear, uHazeFar, length(p.xz));
}
float poolAt(vec3 p) {
  return 1.0 - smoothstep(uInner, uOuter, length(p.xz));
}
#ifdef DAPPLE
uniform sampler2D uLeaves;
uniform float uDappleScale;
// patches of sun through the canopy: the forest floor's alpha, read broad
float sunAt(vec2 xz) {
  float a = texture2D(uLeaves, xz / uDappleScale + vec2(0.21, 0.67)).a;
  return smoothstep(0.5, 0.63, a);
}
#endif
`,Fn=`
uniform float uShore;
float shoreZ(float x) {
  return uShore + 0.35 * sin(0.55 * x + 1.7) + 0.2 * sin(1.3 * x);
}
float farZ(float x) {
  return -10.5 + 0.8 * sin(0.21 * x + 0.4);
}
float lakeH(vec2 q) {
  float s = shoreZ(q.x);
  float f = farZ(q.x);
  float lake = smoothstep(0.0, 0.55, s - q.y) * smoothstep(0.0, 1.4, q.y - f);
  float hills = max(0.0, f - q.y) * (0.12 + 0.05 * sin(q.x * 0.37 + 1.1));
  return -${ka.toFixed(3)} * lake + min(hills, 1.3);
}
`,jn=`
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uBelow;
uniform vec3 uGlow;
uniform vec2 uGlowAt;
uniform float uGlowTight;
uniform float uGlowFall;
vec3 skyOf(vec3 d) {
  float e = d.y;
  vec3 c = e >= 0.0
    ? mix(uHorizon, uZenith, smoothstep(0.0, 0.55, e))
    : mix(uHorizon, uBelow, smoothstep(0.0, 0.12, -e));
  float hl = length(d.xz);
  float toward = hl > 1e-4 ? max(dot(d.xz / hl, uGlowAt), 0.0) : 0.0;
  c += uGlow * pow(toward, uGlowTight) * exp(-max(e, 0.0) * uGlowFall * 4.0)
    * smoothstep(-0.1, 0.0, e);
  return c;
}
`,Re=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,hs=`
varying vec3 vDir;
void main() {
  vDir = position - ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,ds=`
${jn}
#ifdef CANOPY
uniform sampler2D uLeaves;
uniform vec3 uGap;
#endif
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 c = skyOf(d);
#ifdef CANOPY
  // (the canopy, seen from under it: dark leaves, bright gaps, thickening overhead)
  if (d.y > 0.0) {
    vec2 q = d.xz / (d.y + 0.15) * 0.22;
    float gap = smoothstep(0.6, 0.74, texture2D(uLeaves, q).a);
    c = mix(c, mix(uZenith, uGap, gap), smoothstep(0.03, 0.3, d.y));
  }
#endif
  gl_FragColor = vec4(c, 1.0);
  ${Re}
  #ifdef TONE_MAPPING
  // (drawn straight to the screen: a dark gradient bands in eight bits without a little
  // noise)
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor.rgb += (grain - 0.5) / 255.0;
  #endif
}`,ms=`
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
#ifdef LAKE
uniform float uSize;
varying float vH;
${Fn}
#endif
void main() {
  vec3 p = position;
  vec3 nrm = normal;
#ifdef LAKE
  vec2 q = p.xz / uSize;
  float e = 0.05;
  float hx = lakeH(q + vec2(e, 0.0)) - lakeH(q - vec2(e, 0.0));
  float hz = lakeH(q + vec2(0.0, e)) - lakeH(q - vec2(0.0, e));
  nrm = normalize(vec3(-hx, 2.0 * e, -hz));
  vH = lakeH(q);
  p.y += vH * uSize;
#endif
  vPos = p;
  vNrm = nrm;
  vCam = ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,ps=`
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform vec3 uTint;
uniform float uTile;
uniform float uMean;
${lt}
#ifdef LAKE
uniform vec3 uMud;
varying float vH;
#endif
#ifdef GLOW
uniform vec3 uGlowCol;
uniform float uTime;
#endif
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  vec2 p = vPos.xz / uTile;
  vec4 a4 = texture2D(uAlbedo, p);
  vec3 a = a4.rgb;
  // (a broad second reading breaks up the tile's repeat)
  vec3 b = texture2D(uAlbedo, p * 0.173 + vec2(0.37, 0.71)).rgb;
  vec3 albedo = a * uTint * clamp(dot(b, vec3(0.3333)) / uMean, 0.55, 1.5);
  vec3 t = texture2D(uNormal, p).xyz * 2.0 - 1.0;
  vec3 n = normalize(vNrm * t.z + vec3(t.x, 0.0, t.y));
  float lit = poolAt(vPos);
#ifdef DAPPLE
  lit = max(lit, sunAt(vPos.xz) * 0.95);
#endif
#ifdef LAKE
  // mud along the water's edge, darker where it is wet
  albedo = mix(albedo, uMud, 1.0 - smoothstep(-0.07, -0.01, vH));
  albedo *= mix(1.0, 0.6, 1.0 - smoothstep(-0.09, -0.04, vH));
#endif
  vec3 c = albedo * lightOf(n, mix(uDim, 1.0, lit));
#ifdef GLOW
  float breathe = 0.7 + 0.3 * sin(uTime * 0.9 + 3.0 * sin(p.x * 1.7 + p.y * 2.3));
  c += uGlowCol * (1.0 - a4.a) * breathe;
#endif
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${Re}
}`,vs=`
attribute vec4 aSeed;
uniform float uTime;
uniform float uPx;
uniform float uSize;
uniform float uInner;
uniform float uOuter;
varying float vA;
void main() {
  vec3 p = position;
  float t = uTime * aSeed.y + aSeed.x;
  p += vec3(sin(t * 0.7), sin(t * 0.43 + 1.3) * 0.6, cos(t * 0.53)) * aSeed.z;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.0, uSize * uPx / -mv.z);
  // (seen where the light falls, and fading as each drifts through its turn)
  vA = aSeed.w * (1.0 - smoothstep(uInner, uOuter, length(p.xz)))
    * (0.55 + 0.45 * sin(t * 1.7));
}`,gs=`
uniform vec3 uColor;
uniform float uOpacity;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.25, 0.0, dot(c, c)) * vA * uOpacity;
  gl_FragColor = vec4(uColor, a);
  ${Re}
}`,xs=`
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vPos = position;
  vCam = ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,ys=`
${jn}
${Fn}
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uHaze;
uniform float uHazeNear;
uniform float uHazeFar;
uniform vec3 uDeep;
uniform vec3 uTreeRefl;
uniform float uTime;
uniform float uSize;
uniform float uLevel;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec2 q = vPos.xz / uSize;
  float depth = uLevel - lakeH(q);
  if (depth <= 0.0) discard;
  vec2 w = q * 6.0;
  float t = uTime;
  vec2 slope = vec2(
    sin(w.x * 1.7 + t * 0.9) + 0.6 * sin(w.x * 3.1 - w.y * 1.3 + t * 1.4),
    sin(w.y * 2.3 - t * 0.7) + 0.5 * sin(w.y * 4.1 + w.x * 0.8 + t * 1.1)) * 0.02;
  vec3 n = normalize(vec3(slope.x, 1.0, slope.y));
  vec3 v = normalize(vCam - vPos);
  float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 r = reflect(-v, n);
  vec3 refl = skyOf(r);
  // (the far shore's trees, upside down, close under it)
  float f = farZ(q.x);
  refl = mix(refl, uTreeRefl, (1.0 - smoothstep(f + 0.3, f + 4.0, q.y)) * 0.9);
  vec3 c = mix(uDeep, refl, fres);
  c += uKeyCol * pow(max(dot(r, uKeyDir), 0.0), 300.0) * 3.0;
  c = mix(c, uHaze, smoothstep(uHazeNear, uHazeFar, length(vPos.xz)));
  // (seen steeply, close in, the water is clearer: what is in it shows through, darkened;
  // toward the far shore it is all reflection)
  float a = mix(0.35, 0.94, smoothstep(0.0, 0.06, depth)) * smoothstep(0.0, 0.008, depth);
  gl_FragColor = vec4(c, a * mix(0.5, 1.0, smoothstep(0.05, 0.5, fres)));
  ${Re}
}`,ws=`
attribute float aTop;
attribute float aTone;
varying float vTop;
varying float vTone;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vTop = aTop;
  vTone = aTone;
  vPos = position;
  vCam = ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ms=`
${lt}
uniform vec3 uTree;
uniform vec3 uTreeLit;
varying float vTop;
varying float vTone;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec3 c = mix(uTree, uTreeLit, vTop * vTop) * vTone;
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${Re}
}`,bs=`
attribute float aTip;
attribute float aPhase;
attribute float aShade;
uniform float uTime;
uniform float uSize;
varying float vTip;
varying float vShade;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec3 p = position;
  float sway = sin(uTime * 1.4 + aPhase) * 0.5 + sin(uTime * 0.8 + aPhase * 1.7) * 0.5;
  p.x += sway * aTip * aTip * uSize * 0.012;
  vTip = aTip;
  vShade = aShade;
  vPos = p;
  vCam = ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,Ss=`
${lt}
uniform vec3 uRoot;
uniform vec3 uTipCol;
varying float vTip;
varying float vShade;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec3 albedo = mix(uRoot, uTipCol, vTip) * vShade;
  // (lit as the floor it grows from is, and a little more toward the tip, where the key
  // shows through it)
  float key = mix(uDim, 1.0, poolAt(vPos));
  vec3 c = albedo * (lightOf(vec3(0.0, 1.0, 0.0), key) + uKeyCol * 0.25 * vTip);
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${Re}
}`,In=`
attribute float aTip;
varying float vTip;
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  vTip = aTip;
  vPos = position;
  vNrm = normal;
  vCam = ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ts=`
${lt}
uniform vec3 uDark;
uniform vec3 uLight;
varying float vTip;
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  // (each leaflet's face toward the eye)
  vec3 n = normalize(vNrm);
  n *= sign(dot(n, vCam - vPos) + 1e-4);
  vec3 albedo = mix(uDark, uLight, vTip);
  float lit = poolAt(vPos);
#ifdef DAPPLE
  lit = max(lit, sunAt(vPos.xz) * 0.95);
#endif
  float key = mix(uDim, 1.0, lit);
  // (a leaf is thin: the key shows through it from behind, warmer)
  vec3 through = uKeyCol * max(dot(-n, uKeyDir), 0.0) * key * 0.45 * vec3(1.0, 1.05, 0.6);
  vec3 c = albedo * (lightOf(n, key) + through);
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${Re}
}`,Ps=In,Es=`
${lt}
uniform vec3 uBark;
uniform vec3 uBarkDark;
uniform vec3 uMoss;
uniform float uSize;
uniform float uGroundY;
varying float vTip;
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec3 n = normalize(vNrm);
  // vTip: how far round the trunk, 0…1 (for the bark's streaks, which run along it)
  float along = (vPos.y - uGroundY) / uSize;
  float streak = vnoise(vec2(vTip * 14.0, along * 1.1)) * 0.6
    + vnoise(vec2(vTip * 38.0, along * 3.2)) * 0.4;
  vec3 albedo = mix(uBarkDark, uBark, streak);
  float up = smoothstep(0.35, 0.85, n.y);
  float foot = 1.0 - smoothstep(0.0, 0.9, along);
  float patchy = smoothstep(0.25, 0.6, vnoise(vPos.xz / uSize * 3.0 + along * 2.0));
  albedo = mix(albedo, uMoss, max(up, foot) * patchy * 0.9);
  float lit = poolAt(vPos);
#ifdef DAPPLE
  lit = max(lit, sunAt(vPos.xz + vec2(along * 0.4 * uSize, 0.0)) * 0.8);
#endif
  vec3 c = albedo * lightOf(n, mix(uDim, 1.0, lit));
  // (darker up toward the canopy)
  c *= mix(1.0, 0.4, smoothstep(2.0, 8.0, along));
  c = mix(c, hazeOf(vPos, vCam), hazeAt(vPos));
  gl_FragColor = vec4(c, 1.0);
  ${Re}
}`,Cs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ds=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float across = exp(-pow((vUv.x - 0.5) * 3.4, 2.0) * 2.0);
  float along = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
  gl_FragColor = vec4(uColor, across * along * uOpacity);
  ${Re}
}`;function un(n,e,o=28,t=72){const a=[0,e,0],s=[0,1,0];for(let l=1;l<=o;l++){const u=n*Math.pow(l/o,2);for(let c=0;c<t;c++){const m=c/t*Math.PI*2;a.push(Math.cos(m)*u,e,Math.sin(m)*u),s.push(0,1,0)}}const i=[];for(let l=0;l<t;l++)i.push(0,1+(l+1)%t,1+l);for(let l=1;l<o;l++)for(let u=0;u<t;u++){const c=1+(l-1)*t+u,m=1+(l-1)*t+(u+1)%t,f=1+l*t+u,h=1+l*t+(u+1)%t;i.push(c,m,f,m,h,f)}const r=new Ie;return r.setAttribute("position",new re(a,3)),r.setAttribute("normal",new re(s,3)),r.setIndex(i),r}function As(n,e,o){const t=new Float32Array(o*3),a=new Float32Array(o*4);let s=49723809;const i=()=>{s=s+1831565813|0;let l=Math.imul(s^s>>>15,1|s);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296};for(let l=0;l<o;l++){const u=Math.PI+(i()*2-1)*2,c=n*(.35+i()*1.8),m=n*(.04+i()*i()*.9);t.set([Math.sin(u)*c,e+m,Math.cos(u)*c],l*3);const f=n*(.05+i()*.12);a.set([i()*100,.15+i()*.35,f,.4+i()*.6],l*4)}const r=new Ie;return r.setAttribute("position",new bt(t,3)),r.setAttribute("aSeed",new bt(a,4)),r}const _s=7;let fn=null;const Rs={taiga:"#5a5a54",savanna:"#7a5a40",tundra:"#6e6c66",ice:"#b8cce0",desert:"#8a6448",volcanic:"#1c1a18"},hn=3;function dn(n,e,o){const t=n.onBeforeCompile.bind(n),a=n.customProgramCacheKey.bind(n),s={uHazeCol:{value:Y(e.sky.horizon)},uHazeNear:{value:e.haze.near*o},uHazeFar:{value:e.haze.far*o}};return n.onBeforeCompile=(i,r)=>{t(i,r),Object.assign(i.uniforms,s),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vHzW;`).replace("#include <project_vertex>",`#include <project_vertex>
        {
          vec4 hz = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            hz = instanceMatrix * hz;
          #endif
          vHzW = (modelMatrix * hz).xyz;
        }`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vHzW;
        uniform vec3 uHazeCol;
        uniform float uHazeNear;
        uniform float uHazeFar;`).replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = mix(gl_FragColor.rgb, uHazeCol,
          smoothstep(uHazeNear, uHazeFar, length(vHzW.xz)));
        #include <tonemapping_fragment>`)},n.customProgramCacheKey=()=>`${a()}|stage-haze`,n}function Os({scene:n,look:e,size:o,groundY:t,shore:a,lite:s}){const i=On[n],r=y.useMemo(()=>Qa(n,a),[n,a]),l=y.useMemo(()=>{fn??(fn=Zn(_s));const u=fn,m=["tree","pine","bush","under"].filter(v=>r.some(w=>w.kind===v)),f={tree:m.includes("tree")?pt(u,"tree",i):[],pine:m.includes("pine")?pt(u,"pine",i):[],bush:m.includes("bush")?pt(u,"bush",i):[],under:m.includes("under")?pt(u,"under",i):[]},h=ns(f,m),p=dn(To({lite:s,sway:.6}),e,o),S=[];for(const v of m){const w=h[v];w.forEach((T,x)=>{const _=T.meshes.near;_.computeBoundingBox();const D=_.boundingBox;S.push({key:`${v}-${x}`,geometry:_,material:p,height:Math.max(.001,D.max.y-D.min.y),props:r.filter(E=>E.kind===v&&Math.min(w.length-1,Math.floor(E.pick*w.length))===x)})})}const P=r.filter(v=>v.kind==="rock");let M=null;const g=[];if(P.length>0){M=dn(new Po({color:Rs[n]??"#6a6660",roughness:n==="ice"?.35:.9,flatShading:!0}),e,o);for(let v=0;v<hn;v++){const w=us(31+v);g.push(w),S.push({key:`rock-${v}`,geometry:w,material:M,height:.6,props:P.filter(T=>Math.floor(T.pick*hn)===v)})}}return{looks:h,plantMat:p,rockMat:M,rockGeos:g,meshes:S}},[r,i,n,e,o,s]);return y.useEffect(()=>()=>{var u;os(l.looks),l.plantMat.dispose(),(u=l.rockMat)==null||u.dispose();for(const c of l.rockGeos)c.dispose()},[l]),A.jsx(A.Fragment,{children:l.meshes.filter(u=>u.props.length>0).map(u=>A.jsx(Ls,{mesh:u,size:o,groundY:t},u.key))})}const zs=new Ke,mn=new st,pn=new F,vn=new F,Ns=new F(0,1,0),Us=new ye(1,0,0);function Ls({mesh:n,size:e,groundY:o}){const t=y.useMemo(()=>{const a=new Pn(n.geometry,n.material,n.props.length);return n.props.forEach((s,i)=>{const r=s.scale*e/n.height,l=n.key.startsWith("rock")?.12*r:0;pn.set(s.x*e,o-l,s.z*e),mn.setFromAxisAngle(Ns,s.turn),vn.set(r,r,r),a.setMatrixAt(i,zs.compose(pn,mn,vn)),l||a.setColorAt(i,Us)}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.computeBoundingSphere(),a},[n,e,o]);return y.useEffect(()=>()=>{t.dispose()},[t]),A.jsx("primitive",{object:t})}function Fs(n,e){const o=n.map(a=>a.index?a.toNonIndexed():a),t=new Ie;for(const a of e){const s=o[0].getAttribute(a);let i=0;for(const u of o)i+=u.getAttribute(a).count;const r=new Float32Array(i*s.itemSize);let l=0;for(const u of o){const c=u.getAttribute(a);r.set(c.array,l),l+=c.count*c.itemSize}t.setAttribute(a,new bt(r,s.itemSize))}for(const a of n)a.dispose();for(const a of o)a.dispose();return t}function js(n,e){const o=[],t=i=>{const r=i.getAttribute("uv"),l=new Float32Array(r.count);for(let u=0;u<r.count;u++)l[u]=r.getX(u);i.setAttribute("aTip",new bt(l,1))};for(const i of Za(23,2.4)){const r=i.r*n,l=new Gt(r*.7,r,16*n,12,12,!0);l.translate(0,16*n/2,0);const u=l.getAttribute("position");for(let c=0;c<u.count;c++){const m=u.getY(c)/n,f=1+.9*Math.pow(Math.max(0,1-m/.7),2);u.setXYZ(c,u.getX(c)*f,u.getY(c),u.getZ(c)*f)}l.rotateX(i.lean*Math.cos(i.leanTo)),l.rotateZ(i.lean*Math.sin(i.leanTo)),l.translate(i.x*n,e-.15*n,i.z*n),l.computeVertexNormals(),t(l),o.push(l)}const s=new Gt(.17*n,.21*n,2.8*n,12,1);return s.rotateZ(Math.PI/2),s.rotateY(.55),s.translate(-1.9*n,e+.11*n,-2.7*n),t(s),o.push(s),Fs(o,["position","normal","aTip"])}function Is(n,e){const o=[],t=[],a=[],s=new F(0,1,0),i=new F,r=new F,l=new F,u=new F,c=new F,m=(h,p,S,P)=>{const M=u.subVectors(p,h).cross(c.subVectors(S,h)).normalize();M.y<0&&M.negate();for(const g of[h,p,S])o.push(g.x,g.y,g.z);for(let g=0;g<3;g++)t.push(M.x,M.y,M.z);a.push(...P)};for(const h of $a(31,1.1)){const p=je(Math.floor(h.seed)),S=9+Math.floor(p()*5),P=new F(h.x*n,e,h.z*n);for(let M=0;M<S;M++){const g=h.turn+M/S*Math.PI*2+(p()-.5)*.5,v=new F(Math.sin(g),0,Math.cos(g)),w=new F().crossVectors(v,s).normalize(),T=h.scale*n*(.75+p()*.35),x=.85+p()*.3,_=(E,b)=>b.copy(P).addScaledVector(v,T*.72*E).addScaledVector(s,T*x*(.9*E-.82*E*E)),D=20;for(let E=0;E<D;E++){const b=E/D,R=(E+1)/D;_(b,i),_(R,r);const L=T*(.13*Math.pow(1-b,.7)+.012);for(const O of[-1,1])l.copy(i).addScaledVector(w,O*L).addScaledVector(v,L*.35).addScaledVector(s,-L*.3),m(i,l,r,[b*.6,Math.min(1,b*.6+.45),R*.6])}}}const f=new Ie;return f.setAttribute("position",new re(o,3)),f.setAttribute("normal",new re(t,3)),f.setAttribute("aTip",new re(a,1)),f}function ks(n,e,o){const t=je(369911),a=[],s=[],i=new F(0,0,1),r=new F().crossVectors(o,i).normalize();for(let u=0;u<5;u++){const c=new F((t()*2-1)*4*n,e+.1*n,-(2.6+t()*5)*n),m=c.clone().addScaledVector(o,6*n),f=(.35+t()*.6)*n,h=[c.clone().addScaledVector(r,-f/2),c.clone().addScaledVector(r,f/2),m.clone().addScaledVector(r,-f),m.clone().addScaledVector(r,f)];for(const p of[0,1,2,1,3,2])a.push(h[p].x,h[p].y,h[p].z),s.push(p%2,p<2?0:1)}const l=new Ie;return l.setAttribute("position",new re(a,3)),l.setAttribute("uv",new re(s,2)),l}function Vs(n,e,o){const t=je(27221),a=[],s=[],i=[],r=[],l=1.34;for(let c=0;c<7e3;c++){const m=.26+6.5*Math.pow(t(),1.6),f=t()*Math.PI*2,h=Math.sin(f)*m,p=Math.cos(f)*m;if(p<zn(h,o)+.15||Math.hypot(h,p-l)<.7)continue;const S=1+1.6*En.smoothstep(m,.6,3),P=(.02+.03*t())*S*(p>.3?.45:1),M=h*.7+p*.5+t(),g=.75+.45*t();for(let v=0;v<4;v++){const w=t()*Math.PI*2,T=(h+Math.cos(w)*.05*t())*n,x=(p+Math.sin(w)*.05*t())*n,_=P*(.7+.5*t())*n,D=.45*_,E=.0045*n*(.8+.4*t()),b=-Math.sin(w)*E,R=Math.cos(w)*E;a.push(T-b,e,x-R,T+b,e,x+R),a.push(T+Math.cos(w)*D,e+_,x+Math.sin(w)*D),s.push(0,0,1),i.push(M,M,M),r.push(g,g,g)}}const u=new Ie;return u.setAttribute("position",new re(a,3)),u.setAttribute("aTip",new re(s,1)),u.setAttribute("aPhase",new re(i,1)),u.setAttribute("aShade",new re(r,1)),u}function Hs(n,e){const o=je(32485),t=[],a=[],s=[],i=[];for(let l=0;l<3;l++){const u=.7+l*1.5,c=[];for(let p=-18;p<18;p+=.3+o()*.45){const S=.25+o()*.35,P=o()<.12,M=S*(.9+o()*.3),g=.3+o()*.3;c.push({x:p,rx:P?S*.6:S,ry:M,cy:g,pine:P,tone:.6+o()*.8})}const m=p=>Math.min(u*(.12+.05*Math.sin(p*.37+1.1)),1.3),f=t.length/3;let h=0;for(let p=-18;p<=18;p+=.06){let S=.2,P=1;for(const v of c){const w=(p-v.x)/v.rx;if(Math.abs(w)>=1)continue;const T=v.pine?(1-Math.abs(w))*v.ry*1.5:Math.sqrt(1-w*w)*v.ry,x=v.cy+T*(v.pine?1:.85);x>S&&(S=x,P=v.tone)}S>.25&&(S+=.02*(Math.sin(p*41.3+l)+Math.sin(p*67.1+1.3)));const M=Nn(p)-u,g=e+m(p)*n;t.push(p*n,g-.4*n,M*n),t.push(p*n,g+S*n,M*n),a.push(0,1),s.push(P,P),h++}for(let p=0;p<h-1;p++){const S=f+p*2;i.push(S,S+2,S+1,S+1,S+2,S+3)}}const r=new Ie;return r.setAttribute("position",new re(t,3)),r.setAttribute("aTop",new re(a,1)),r.setAttribute("aTone",new re(s,1)),r.setIndex(i),r}function Bs({look:n,size:e,groundY:o}){const t=Ft("forest").albedo,a=y.useMemo(()=>{const i={uLeaves:{value:t},uDappleScale:{value:3.1*e}};return{bark:new te({vertexShader:Ps,fragmentShader:Es,defines:{DAPPLE:""},uniforms:{...it(n,e),...i,uBark:{value:Y("#5a4a3c")},uBarkDark:{value:Y("#2c241e")},uMoss:{value:Y("#5d7a2e")},uSize:{value:e},uGroundY:{value:o}}}),fern:new te({vertexShader:In,fragmentShader:Ts,side:zt,defines:{DAPPLE:""},uniforms:{...it(n,e,.8),...i,uDark:{value:Y("#1d3311")},uLight:{value:Y("#5c8a2a")}}}),shaft:new te({vertexShader:Cs,fragmentShader:Ds,transparent:!0,depthWrite:!1,blending:It,uniforms:{uColor:{value:Y("#fff3cf")},uOpacity:{value:.11}}})}},[n,e,o,t]),s=y.useMemo(()=>({bark:js(e,o),fern:Is(e,o),shaft:ks(e,o,St(n.key.dir))}),[e,o,n]);return y.useEffect(()=>()=>{for(const i of Object.values(a))i.dispose()},[a]),y.useEffect(()=>()=>{for(const i of Object.values(s))i.dispose()},[s]),A.jsxs(A.Fragment,{children:[A.jsx("mesh",{geometry:s.bark,material:a.bark}),A.jsx("mesh",{geometry:s.fern,material:a.fern}),A.jsx("mesh",{geometry:s.shaft,material:a.shaft,renderOrder:2,frustumCulled:!1,userData:{noAO:!0}})]})}function Gs({look:n,size:e,groundY:o,shore:t}){const a=y.useMemo(()=>({grass:new te({vertexShader:bs,fragmentShader:Ss,side:zt,uniforms:{...it(n,e,.7),uTime:{value:0},uSize:{value:e},uRoot:{value:Y("#5e7f2e")},uTipCol:{value:Y("#a9c561")}}}),water:new te({vertexShader:xs,fragmentShader:ys,transparent:!0,uniforms:{...Ln(n),uKeyDir:{value:St(n.key.dir)},uKeyCol:{value:Y(n.key.color,n.key.intensity/Math.PI)},uHaze:{value:Y(n.sky.horizon)},uHazeNear:{value:n.haze.near*e},uHazeFar:{value:n.haze.far*e},uDeep:{value:Y("#27403f")},uTreeRefl:{value:Y("#56684f")},uTime:{value:0},uSize:{value:e},uLevel:{value:Lt},uShore:{value:t}}}),treeline:new te({vertexShader:ws,fragmentShader:Ms,side:zt,uniforms:{...it(n,e),uTree:{value:Y("#2d4529")},uTreeLit:{value:Y("#7e9a52")}}})}),[n,e,t]),s=y.useMemo(()=>{const i=(t+.6)*e,r=-14.8*e,l=new bn(34*e,i-r);return l.rotateX(-Math.PI/2),l.translate(0,o+Lt*e,(i+r)/2),{grass:Vs(e,o,t),water:l,treeline:Hs(e,o)}},[e,o,t]);return y.useEffect(()=>()=>{for(const i of Object.values(a))i.dispose()},[a]),y.useEffect(()=>()=>{for(const i of Object.values(s))i.dispose()},[s]),_e(i=>{a.grass.uniforms.uTime.value=i.clock.elapsedTime,a.water.uniforms.uTime.value=i.clock.elapsedTime}),A.jsxs(A.Fragment,{children:[A.jsx("mesh",{geometry:s.grass,material:a.grass,frustumCulled:!1,userData:{noAO:!0}}),A.jsx("mesh",{geometry:s.treeline,material:a.treeline,frustumCulled:!1,userData:{noAO:!0}}),A.jsx("mesh",{geometry:s.water,material:a.water,userData:{noAO:!0}})]})}const Ws=18,gn=16;function Ks({look:n,size:e,shadows:o}){const t=n.key.dir,a=n.rim.dir,s=2.4*e/Math.hypot(t[0],t[1],t[2]),i=2.4*e/Math.hypot(a[0],a[1],a[2]),r=e*1.4;return A.jsxs(A.Fragment,{children:[A.jsx("hemisphereLight",{args:[n.hemi.sky,n.hemi.ground,n.hemi.intensity]}),A.jsx("ambientLight",{intensity:n.ambient}),A.jsx("directionalLight",{position:[t[0]*s,t[1]*s,t[2]*s],color:n.key.color,intensity:n.key.intensity,castShadow:o,"shadow-mapSize":[1024,1024],"shadow-bias":-.006,"shadow-normalBias":e*.02,"shadow-camera-left":-r,"shadow-camera-right":r,"shadow-camera-top":r,"shadow-camera-bottom":-r,"shadow-camera-near":e*.2,"shadow-camera-far":e*6}),A.jsx("directionalLight",{position:[a[0]*i,a[1]*i,a[2]*i],color:n.rim.color,intensity:n.rim.intensity})]})}function qs({scene:n,look:e,wades:o,size:t,groundY:a,height:s,footprint:i,shadows:r,blob:l,lite:u=!1}){const c=$(x=>x.gl),m=$(x=>x.scene),f=y.useRef(null),h=Ft(n),p=Pt[n],S=p==="canopy"?Ft("forest").albedo:null,P=n==="volcanic"||n==="alien"?Wa[n]:null,M=o?Ha(a,s,t):a,g=o?Ia:Vt;y.useEffect(()=>{const x=m.environment,_=m.environmentRotation.clone();return m.environment=Eo(c,e),()=>{m.environment=x,m.environmentRotation.copy(_)}},[c,m,e]);const v=y.useMemo(()=>{const x=S?{uLeaves:{value:S},uDappleScale:{value:3.1*t}}:{};return{sky:new te({vertexShader:hs,fragmentShader:ds,side:Co,depthWrite:!1,defines:S?{CANOPY:""}:{},uniforms:{...Ln(e),uLeaves:{value:S},uGap:{value:Y("#eef4d2",1.3)}}}),ground:new te({vertexShader:ms,fragmentShader:ps,defines:{...p==="canopy"?{DAPPLE:""}:{},...p==="lake"?{LAKE:""}:{},...P?{GLOW:""}:{}},uniforms:{...it(e,t,.6),...x,uGlowCol:{value:new ye(...P??[0,0,0])},uTime:{value:0},uAlbedo:{value:h.albedo},uNormal:{value:h.normal},uMean:{value:h.mean},uTint:{value:Y(e.ground.tint)},uTile:{value:e.ground.tile*t},uSize:{value:t},uShore:{value:g},uMud:{value:Y("#4a3c2a")}}}),motes:new te({vertexShader:vs,fragmentShader:gs,transparent:!0,depthWrite:!1,blending:It,uniforms:{uTime:{value:0},uPx:{value:900},uSize:{value:e.motes.size*t},uInner:{value:e.ground.inner*t*1.4},uOuter:{value:e.ground.outer*t},uColor:{value:Y(e.motes.color)},uOpacity:{value:e.motes.opacity}}})}},[e,t,h,S,p,P,g]),w=y.useMemo(()=>({sky:new Do(Ws*t,48,24),ground:p==="lake"?un(gn*t,M,60,160):un(gn*t,M),motes:e.motes.count>0?As(t,M,e.motes.count):null}),[t,M,e,p]);y.useEffect(()=>()=>{for(const x of Object.values(v))x.dispose()},[v]),y.useEffect(()=>()=>{var x;w.sky.dispose(),w.ground.dispose(),(x=w.motes)==null||x.dispose()},[w]);const T=y.useMemo(()=>new X,[]);return _e(x=>{const _=f.current;if(!_)return;const D=x.camera.position,E=Math.atan2(D.x,D.z);_.rotation.y=E,m.environmentRotation.set(0,E,0),v.motes.uniforms.uTime.value=x.clock.elapsedTime,v.ground.uniforms.uTime.value=x.clock.elapsedTime;const b=x.camera;x.gl.getDrawingBufferSize(T);const R=Math.tan(En.degToRad(b.fov)/2);v.motes.uniforms.uPx.value=T.y/(2*R)}),A.jsxs(A.Fragment,{children:[A.jsx("color",{attach:"background",args:[e.sky.horizon]}),A.jsxs("group",{ref:f,children:[A.jsx(Ks,{look:e,size:t,shadows:r}),A.jsx("mesh",{geometry:w.sky,material:v.sky,renderOrder:1,frustumCulled:!1,userData:{noAO:!0}}),A.jsx("mesh",{geometry:w.ground,material:v.ground}),p==="canopy"&&A.jsx(Bs,{look:e,size:t,groundY:M}),p==="lake"&&A.jsx(Gs,{look:e,size:t,groundY:M,shore:g}),A.jsx(Os,{scene:n,look:e,size:t,groundY:M,shore:g,lite:u}),w.motes&&A.jsx("points",{geometry:w.motes,material:v.motes,frustumCulled:!1,userData:{noAO:!0}})]}),r&&!o&&A.jsxs("mesh",{position:[0,a+t*.0015,0],rotation:[-Math.PI/2,0,0],receiveShadow:!0,renderOrder:1,userData:{noAO:!0},children:[A.jsx("planeGeometry",{args:[t*3.2,t*3.2]}),A.jsx("shadowMaterial",{transparent:!0,opacity:.5,depthWrite:!1})]}),l&&!o&&A.jsxs("mesh",{position:[0,a+t*.003,0],rotation:[-Math.PI/2,0,0],scale:[i[0]*1.3,i[1]*1.3,1],renderOrder:1,userData:{noAO:!0},children:[A.jsx("planeGeometry",{args:[1,1]}),A.jsx("meshBasicMaterial",{color:0,alphaMap:fs(),transparent:!0,opacity:.62,depthWrite:!1})]})]})}const at={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ye{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ys=new wt(-1,1,1,-1,0,1);class Zs extends Ie{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const $s=new Zs;class Et{constructor(e){this._mesh=new Sn($s,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ys)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class kn extends Ye{constructor(e,o){super(),this.textureID=o!==void 0?o:"tDiffuse",e instanceof te?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=De.clone(e.uniforms),this.material=new te({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Et(this.material)}render(e,o,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xn extends Ye{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,t){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,i,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class Xs extends Ye{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Qs{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){const t=e.getSize(new X);this._width=t.width,this._height=t.height,o=new Ae(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qe}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kn(at),this.copyPass.material.blending=Ce,this.clock=new Ao}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const o=this.renderer.getRenderTarget();let t=!1;for(let a=0,s=this.passes.length;a<s;a++){const i=this.passes[a];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),i.needsSwap){if(t){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}xn!==void 0&&(i instanceof xn?t=!0:i instanceof Xs&&(t=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){const o=this.renderer.getSize(new X);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;const t=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(t,a),this.renderTarget2.setSize(t,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(t,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Js extends Ye{constructor(e,o,t=null,a=null,s=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=t,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,o,t){const a=e.autoClear;e.autoClear=!1;let s,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=a}}const gt={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new X},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ke},cameraProjectionMatrixInverse:{value:new Ke},cameraWorldMatrix:{value:new Ke},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},xt={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Rt={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function er(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),o=tr(e),t=o.length,a=new Uint8Array(t*4);for(let i=0;i<t;++i){const r=o[i],l=2*Math.PI*r/t,u=new F(Math.cos(l),Math.sin(l),0).normalize();a[i*4]=(u.x*.5+.5)*255,a[i*4+1]=(u.y*.5+.5)*255,a[i*4+2]=127,a[i*4+3]=255}const s=new Tt(a,e,e);return s.wrapS=rt,s.wrapT=rt,s.needsUpdate=!0,s}function tr(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),o=e*e,t=Array(o).fill(0);let a=Math.floor(e/2),s=e-1;for(let i=1;i<=o;){if(a===-1&&s===e?(s=e-2,a=0):(s===e&&(s=0),a<0&&(a=e-1)),t[a*e+s]!==0){s-=2,a++;continue}else t[a*e+s]=i++;s++,a--}return t}const yt={defines:{SAMPLES:16,SAMPLE_VECTORS:Vn(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new X},cameraProjectionMatrixInverse:{value:new Ke},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Vn(n,e,o){const t=nr(n,e,o);let a="vec3[SAMPLES](";for(let s=0;s<n;s++){const i=t[s];a+=`vec3(${i.x}, ${i.y}, ${i.z})${s<n-1?",":")"}`}return a}function nr(n,e,o){const t=[];for(let a=0;a<n;a++){const s=2*Math.PI*e*a/n,i=Math.pow(a/(n-1),o);t.push(new F(Math.cos(s),Math.sin(s),i))}return t}class or{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let o=0;o<256;o++)this.p[o]=Math.floor(e.random()*256);this.perm=[];for(let o=0;o<512;o++)this.perm[o]=this.p[o&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,o,t){return e[0]*o+e[1]*t}dot3(e,o,t,a){return e[0]*o+e[1]*t+e[2]*a}dot4(e,o,t,a,s){return e[0]*o+e[1]*t+e[2]*a+e[3]*s}noise(e,o){let t,a,s;const i=.5*(Math.sqrt(3)-1),r=(e+o)*i,l=Math.floor(e+r),u=Math.floor(o+r),c=(3-Math.sqrt(3))/6,m=(l+u)*c,f=l-m,h=u-m,p=e-f,S=o-h;let P,M;p>S?(P=1,M=0):(P=0,M=1);const g=p-P+c,v=S-M+c,w=p-1+2*c,T=S-1+2*c,x=l&255,_=u&255,D=this.perm[x+this.perm[_]]%12,E=this.perm[x+P+this.perm[_+M]]%12,b=this.perm[x+1+this.perm[_+1]]%12;let R=.5-p*p-S*S;R<0?t=0:(R*=R,t=R*R*this.dot(this.grad3[D],p,S));let L=.5-g*g-v*v;L<0?a=0:(L*=L,a=L*L*this.dot(this.grad3[E],g,v));let O=.5-w*w-T*T;return O<0?s=0:(O*=O,s=O*O*this.dot(this.grad3[b],w,T)),70*(t+a+s)}noise3d(e,o,t){let a,s,i,r;const u=(e+o+t)*.3333333333333333,c=Math.floor(e+u),m=Math.floor(o+u),f=Math.floor(t+u),h=1/6,p=(c+m+f)*h,S=c-p,P=m-p,M=f-p,g=e-S,v=o-P,w=t-M;let T,x,_,D,E,b;g>=v?v>=w?(T=1,x=0,_=0,D=1,E=1,b=0):g>=w?(T=1,x=0,_=0,D=1,E=0,b=1):(T=0,x=0,_=1,D=1,E=0,b=1):v<w?(T=0,x=0,_=1,D=0,E=1,b=1):g<w?(T=0,x=1,_=0,D=0,E=1,b=1):(T=0,x=1,_=0,D=1,E=1,b=0);const R=g-T+h,L=v-x+h,O=w-_+h,j=g-D+2*h,G=v-E+2*h,W=w-b+2*h,H=g-1+3*h,V=v-1+3*h,B=w-1+3*h,Z=c&255,q=m&255,se=f&255,oe=this.perm[Z+this.perm[q+this.perm[se]]]%12,me=this.perm[Z+T+this.perm[q+x+this.perm[se+_]]]%12,pe=this.perm[Z+D+this.perm[q+E+this.perm[se+b]]]%12,ve=this.perm[Z+1+this.perm[q+1+this.perm[se+1]]]%12;let ie=.6-g*g-v*v-w*w;ie<0?a=0:(ie*=ie,a=ie*ie*this.dot3(this.grad3[oe],g,v,w));let fe=.6-R*R-L*L-O*O;fe<0?s=0:(fe*=fe,s=fe*fe*this.dot3(this.grad3[me],R,L,O));let he=.6-j*j-G*G-W*W;he<0?i=0:(he*=he,i=he*he*this.dot3(this.grad3[pe],j,G,W));let de=.6-H*H-V*V-B*B;return de<0?r=0:(de*=de,r=de*de*this.dot3(this.grad3[ve],H,V,B)),32*(a+s+i+r)}noise4d(e,o,t,a){const s=this.grad4,i=this.simplex,r=this.perm,l=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,m,f,h,p;const S=(e+o+t+a)*l,P=Math.floor(e+S),M=Math.floor(o+S),g=Math.floor(t+S),v=Math.floor(a+S),w=(P+M+g+v)*u,T=P-w,x=M-w,_=g-w,D=v-w,E=e-T,b=o-x,R=t-_,L=a-D,O=E>b?32:0,j=E>R?16:0,G=b>R?8:0,W=E>L?4:0,H=b>L?2:0,V=R>L?1:0,B=O+j+G+W+H+V,Z=i[B][0]>=3?1:0,q=i[B][1]>=3?1:0,se=i[B][2]>=3?1:0,oe=i[B][3]>=3?1:0,me=i[B][0]>=2?1:0,pe=i[B][1]>=2?1:0,ve=i[B][2]>=2?1:0,ie=i[B][3]>=2?1:0,fe=i[B][0]>=1?1:0,he=i[B][1]>=1?1:0,de=i[B][2]>=1?1:0,le=i[B][3]>=1?1:0,J=E-Z+u,we=b-q+u,Oe=R-se+u,ke=L-oe+u,Ve=E-me+2*u,ge=b-pe+2*u,Me=R-ve+2*u,ze=L-ie+2*u,U=E-fe+3*u,I=b-he+3*u,ee=R-de+3*u,ne=L-le+3*u,K=E-1+4*u,ce=b-1+4*u,be=R-1+4*u,Ne=L-1+4*u,Se=P&255,He=M&255,Be=g&255,Ue=v&255,Ct=r[Se+r[He+r[Be+r[Ue]]]]%32,Dt=r[Se+Z+r[He+q+r[Be+se+r[Ue+oe]]]]%32,ct=r[Se+me+r[He+pe+r[Be+ve+r[Ue+ie]]]]%32,Je=r[Se+fe+r[He+he+r[Be+de+r[Ue+le]]]]%32,d=r[Se+1+r[He+1+r[Be+1+r[Ue+1]]]]%32;let C=.6-E*E-b*b-R*R-L*L;C<0?c=0:(C*=C,c=C*C*this.dot4(s[Ct],E,b,R,L));let z=.6-J*J-we*we-Oe*Oe-ke*ke;z<0?m=0:(z*=z,m=z*z*this.dot4(s[Dt],J,we,Oe,ke));let k=.6-Ve*Ve-ge*ge-Me*Me-ze*ze;k<0?f=0:(k*=k,f=k*k*this.dot4(s[ct],Ve,ge,Me,ze));let Q=.6-U*U-I*I-ee*ee-ne*ne;Q<0?h=0:(Q*=Q,h=Q*Q*this.dot4(s[Je],U,I,ee,ne));let ue=.6-K*K-ce*ce-be*be-Ne*Ne;return ue<0?p=0:(ue*=ue,p=ue*ue*this.dot4(s[d],K,ce,be,Ne)),27*(c+m+f+h+p)}}class xe extends Ye{constructor(e,o,t,a,s,i,r){super(),this.width=t!==void 0?t:512,this.height=a!==void 0?a:512,this.clear=!0,this.camera=o,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=er(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ae(this.width,this.height,{type:qe}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new te({defines:Object.assign({},gt.defines),uniforms:De.clone(gt.uniforms),vertexShader:gt.vertexShader,fragmentShader:gt.fragmentShader,blending:Ce,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new _o,this.normalMaterial.blending=Ce,this.pdMaterial=new te({defines:Object.assign({},yt.defines),uniforms:De.clone(yt.uniforms),vertexShader:yt.vertexShader,fragmentShader:yt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new te({defines:Object.assign({},xt.defines),uniforms:De.clone(xt.uniforms),vertexShader:xt.vertexShader,fragmentShader:xt.fragmentShader,blending:Ce}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new te({uniforms:De.clone(at.uniforms),vertexShader:at.vertexShader,fragmentShader:at.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Kt,blendDst:ht,blendEquation:ft,blendSrcAlpha:Wt,blendDstAlpha:ht,blendEquationAlpha:ft}),this.blendMaterial=new te({uniforms:De.clone(Rt.uniforms),vertexShader:Rt.vertexShader,fragmentShader:Rt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ro,blendSrc:Kt,blendDst:ht,blendEquation:ft,blendSrcAlpha:Wt,blendDstAlpha:ht,blendEquationAlpha:ft}),this.fsQuad=new Et(null),this.originalClearColor=new ye,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),i!==void 0&&this.updateGtaoMaterial(i),r!==void 0&&this.updatePdMaterial(r)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,o){e!==void 0?(this.depthTexture=e,this.normalTexture=o,this._renderGBuffer=!1):(this.depthTexture=new Oo,this.depthTexture.format=zo,this.depthTexture.type=No,this.normalRenderTarget=new Ae(this.width,this.height,{minFilter:qt,magFilter:qt,type:qe,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const t=this.normalTexture?1:0,a=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=t,this.gtaoMaterial.defines.DEPTH_SWIZZLING=a,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=t,this.pdMaterial.defines.DEPTH_SWIZZLING=a,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let o=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,o=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,o=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,o=!0),o&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Vn(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,o,t){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case xe.OUTPUT.Off:break;case xe.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case xe.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case xe.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case xe.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:o);break;case xe.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case xe.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:o),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:o);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,o,t,a,s){e.getClearColor(this.originalClearColor);const i=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,a!=null&&(e.setClearColor(a),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=o,this.fsQuad.render(e),e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(i)}renderOverride(e,o,t,a,s){e.getClearColor(this.originalClearColor);const i=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,a=o.clearColor||a,s=o.clearAlpha||s,a!=null&&(e.setClearColor(a),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=o,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(i)}setSize(e,o){this.width=e,this.height=o,this.gtaoRenderTarget.setSize(e,o),this.normalRenderTarget.setSize(e,o),this.pdRenderTarget.setSize(e,o),this.gtaoMaterial.uniforms.resolution.value.set(e,o),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,o),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,o=this._visibilityCache;e.traverse(function(t){o.set(t,t.visible),(t.isPoints||t.isLine)&&(t.visible=!1)})}restoreVisibility(){const e=this.scene,o=this._visibilityCache;e.traverse(function(t){const a=o.get(t);t.visible=a}),o.clear()}generateNoise(e=64){const o=new or,t=e*e*4,a=new Uint8Array(t);for(let i=0;i<e;i++)for(let r=0;r<e;r++){const l=i,u=r;a[(i*e+r)*4]=(o.noise(l,u)*.5+.5)*255,a[(i*e+r)*4+1]=(o.noise(l+e,u)*.5+.5)*255,a[(i*e+r)*4+2]=(o.noise(l,u+e)*.5+.5)*255,a[(i*e+r)*4+3]=(o.noise(l+e,u+e)*.5+.5)*255}const s=new Tt(a,e,e,jt,Uo);return s.wrapS=rt,s.wrapT=rt,s.needsUpdate=!0,s}}xe.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ar={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Xe extends Ye{constructor(e,o,t,a){super(),this.strength=o!==void 0?o:1,this.radius=t,this.threshold=a,this.resolution=e!==void 0?new X(e.x,e.y):new X(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new Ae(s,i,{type:qe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const f=new Ae(s,i,{type:qe});f.texture.name="UnrealBloomPass.h"+m,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Ae(s,i,{type:qe});h.texture.name="UnrealBloomPass.v"+m,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),i=Math.round(i/2)}const r=ar;this.highPassUniforms=De.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new te({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new X(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=at;this.copyUniforms=De.clone(c.uniforms),this.blendMaterial=new te({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:It,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new Lo,this.fsQuad=new Et(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,o){let t=Math.round(e/2),a=Math.round(o/2);this.renderTargetBright.setSize(t,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(t,a),this.renderTargetsVertical[s].setSize(t,a),this.separableBlurMaterials[s].uniforms.invSize.value=new X(1/t,1/a),t=Math.round(t/2),a=Math.round(a/2)}render(e,o,t,a,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=t.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xe.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xe.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=i}getSeperableBlurMaterial(e){const o=[];for(let t=0;t<e;t++)o.push(.39894*Math.exp(-.5*t*t/(e*e))/e);return new te({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new X(.5,.5)},direction:{value:new X(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new te({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Xe.BlurDirectionX=new X(1,0);Xe.BlurDirectionY=new X(0,1);const sr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class rr extends Ye{constructor(){super();const e=sr;this.uniforms=De.clone(e.uniforms),this.material=new Cn({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Et(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Fo.getTransfer(this._outputColorSpace)===jo&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Io?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Go&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ir extends xe{overrideVisibility(){super.overrideVisibility(),this.scene.traverse(e=>{const o=e.material,t=Array.isArray(o)?o.some(a=>a.transparent):!!(o!=null&&o.transparent);(e.userData.noAO||t)&&(e.visible=!1)})}}const lr=`
precision highp float;
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,cr=`
precision highp float;
uniform sampler2D tDiffuse;
uniform vec3 uShadows;
uniform vec3 uHighlights;
uniform float uSaturation;
uniform float uContrast;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c *= mix(uShadows, uHighlights, smoothstep(0.05, 0.75, l));
  c = mix(vec3(l), c, uSaturation);
  c = (c - 0.5) * uContrast + 0.5;
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  c += (grain - 0.5) / 255.0;
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;function ur(n,e,o,t,a,s){const i=new Ae(1,1,{type:qe,samples:4}),r=new Qs(n,i),l=[new Js(e,o)];if(t==="full"){const h=new ir(e,o,1,1);h.updateGtaoMaterial({radius:s*.16,distanceExponent:1.4,thickness:s*.12,scale:1,samples:12}),h.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),h.blendIntensity=.85,l.push(h)}const{strength:u,radius:c,threshold:m}=a.bloom;l.push(new Xe(new X(1,1),u,c,m)),l.push(new rr);const f=new Cn({vertexShader:lr,fragmentShader:cr,uniforms:{tDiffuse:{value:null},uShadows:{value:new F(...a.grade.shadows)},uHighlights:{value:new F(...a.grade.highlights)},uSaturation:{value:a.grade.saturation},uContrast:{value:a.grade.contrast}},depthTest:!1,depthWrite:!1});l.push(new kn(f));for(const h of l)r.addPass(h);return{composer:r,passes:l}}function fr({level:n,look:e,size:o,onReady:t}){const a=$(h=>h.gl),s=$(h=>h.scene),i=$(h=>h.camera),r=$(h=>h.size.width),l=$(h=>h.size.height),u=$(h=>h.viewport.dpr),c=y.useMemo(()=>ur(a,s,i,n,e,o),[a,s,i,n,e,o]),[m,f]=y.useState(!1);return y.useLayoutEffect(()=>{c.composer.setPixelRatio(u),c.composer.setSize(r,l)},[c,r,l,u]),y.useLayoutEffect(()=>{const h=a.compile;return a.compile=(p,S,P)=>{const M=a.getRenderTarget(),g=a.getActiveCubeFace(),v=a.getActiveMipmapLevel();a.setRenderTarget(c.composer.readBuffer);try{return h.call(a,p,S,P)}finally{a.setRenderTarget(M,g,v)}},()=>{a.compile=h}},[a,c]),y.useEffect(()=>{let h=!0;f(!1),t(!1);const{composer:p}=c,S=()=>{const M=Mt(a);p.renderToScreen=!1;try{p.render(0)}finally{p.renderToScreen=!0,a.setRenderTarget(null)}return Wo(a),Mt(a)-M},P=requestAnimationFrame(async()=>{for(let M=0;h&&M<6&&S()!==0;M++)await Tn(a);h&&(f(!0),t(!0))});return()=>{h=!1,cancelAnimationFrame(P)}},[c,a]),y.useEffect(()=>()=>{for(const h of c.passes)h.dispose();c.composer.dispose()},[c]),_e((h,p)=>{m&&c.composer.render(p)},1),null}function hr(){return"default"}const dr=!1,mr=null;function pr({size:n,focus:e,view:o}){const t=$(s=>s.camera),a=$(s=>s.controls);return y.useEffect(()=>{const s=hr(),[i,r,l]=[0,0,0],u=o&&s==="default"?o.distance:1.65,c=n*u;if(s==="front")t.position.set(i+c*.2,r+c*.3,l+c*.95);else if(s==="side")t.position.set(i+c*1,r+c*.28,l+c*.16);else if(o&&s==="default"){const m=Math.cos(o.elevation);t.position.set(c*Math.sin(yn)*m,c*Math.sin(o.elevation),c*Math.cos(yn)*m)}else t.position.set(i+c*.52,r+c*.42,l+c*.78);t.near=Math.max(.02,n*.01),t.far=n*30,t.updateProjectionMatrix(),a&&(a.target.set(i,r,l),a.update())},[n,t,a,e,o]),null}const yn=Math.atan2(.52,.78);function vr({covers:n,onClearing:e}){const o=$(r=>r.camera),t=$(r=>r.gl.domElement),a=$(r=>r.invalidate),{width:s,height:i}=$(r=>r.size);return y.useLayoutEffect(()=>{const r=()=>{const u=t.getBoundingClientRect(),c=[];for(const h of n){if(!h)continue;const p=h.getBoundingClientRect();p.width>0&&p.height>0&&c.push({x:p.left-u.left,y:p.top-u.top,w:p.width,h:p.height})}const m=Ua(s,i,c),f=La(s,i,m);f?o.setViewOffset(f.fullWidth,f.fullHeight,f.x,f.y,f.width,f.height):o.clearViewOffset(),e==null||e(m),a()};r();const l=new ResizeObserver(r);for(const u of n)u&&l.observe(u);return()=>{l.disconnect(),o.clearViewOffset()}},[o,t,a,s,i,n,e]),null}function Fr({phenotype:n,skinMode:e="capsules",motion:o="stand",backdrop:t=!1,paused:a=!1,onSlow:s,onShown:i,onStatus:r,covers:l}){const u=$n(),c=ot(U=>U.gameplay.spin),m=Xn(U=>U.menuOpen),[f,h]=y.useState(!1);y.useEffect(()=>{window.__cambrianFreeze=(U=!0)=>h(!!U)},[]);const[p,S]=y.useState(!1),[P,M]=y.useState(!1),[g]=y.useState(()=>!Qn()||dr),[v,w]=y.useState(g?"probing":"still"),[T,x]=y.useState(!1),[_,D]=y.useState(null),[E,b]=y.useState(!1),[R,L]=y.useState(!1),O=y.useRef(!1),j=y.useRef(s);j.current=s;const G=y.useCallback((U,I)=>{var ne;w(U);let ee=!1;U==="still"?(L(!1),I.first&&(ee=ot.getState().autoLower("slow"),ee&&b(!0),(ne=j.current)==null||ne.call(j))):U==="live"&&(!t&&I.first&&I.ms>ae.smoothMs&&ot.getState().autoLower("slow")&&b(!0),t&&!O.current&&I.ms<=ae.roomyMs&&ot.getState().quality.furShells>0&&(O.current=!0,L(!0),S(!1))),ee||D(JSON.stringify(ot.getState().quality))},[t]),W=y.useMemo(()=>{const U=n.genomeRef,I=ja(wn(n),{covering:U.covering.type,coat:Ja(U.palette)}),ee=mr??I.scene;return{scene:ee,wades:I.wades&&Pt[ee]==="lake"}},[n]),H=Ga[W.scene],V=t?"off":u.stagePost,[B,Z]=y.useState(!1),q=p&&(V==="off"||B),se=y.useRef(null),oe=y.useCallback(U=>{const I=se.current;I&&(I.style.setProperty("--vx",`${U.x+U.w/2}px`),I.style.setProperty("--vy",`${U.y+U.h/2}px`),I.style.setProperty("--vw",`${U.w*.72}px`),I.style.setProperty("--vh",`${U.h*.8}px`))},[]),me=JSON.stringify(u),pe=!q||!P||!T?"shaders":g&&(v==="probing"||_!==me)?"measuring":"ready",ve=y.useMemo(()=>({step:pe,still:v==="still",lowered:E}),[pe,v,E]),ie=y.useRef(r);ie.current=r,y.useEffect(()=>{var U;(U=ie.current)==null||U.call(ie,ve)},[ve]);const fe=f||m||a,he=fe||v!=="live",de=t||eo?null:P?v==="still"?"still":null:"wait";y.useEffect(()=>{const{min:U,max:I}=n.bounds,ee=[I[0]-U[0],I[1]-U[1],I[2]-U[2]],ne={};for(const K of n.nodes)K.terminal&&K.terminal!=="none"&&(ne[K.terminal]=(ne[K.terminal]??0)+1);window.__cambrian={nodeCount:n.nodes.length,edgeCount:n.edges.length,seed:n.genomeRef.seed,symmetry:n.genomeRef.symmetry,dims:ee.map(K=>+K.toFixed(2)),maxRadius:+Math.max(...n.nodes.map(K=>K.radius)).toFixed(2),terminals:ne,covering:n.genomeRef.covering.type,skin:e,motion:o,pace:v,stage:W.scene}},[n,e,o,v,W]);const{center:le,size:J,groundY:we,height:Oe,footprint:ke}=y.useMemo(()=>{const{min:U,max:I}=n.bounds,ee=[(U[0]+I[0])/2,(U[1]+I[1])/2,(U[2]+I[2])/2],ne=Math.max(I[0]-U[0],I[1]-U[1],I[2]-U[2],.6),K=t?.04:ne*.004,ce=I[1]-U[1],be=[I[0]-U[0],I[2]-U[2]];return{center:ee,size:ne,groundY:-ce/2-K,height:ce,footprint:be}},[n,t]),Ve=y.useMemo(()=>{const U=n.nodes.filter(K=>K.terminal==="mouth"||K.terminal==="eye");if(U.length===0)return null;const I=[0,0,0];for(const K of U)for(let ce=0;ce<3;ce++)I[ce]+=K.pos[ce];const ee=[I[0]/U.length-le[0],I[1]/U.length-le[1],I[2]/U.length-le[2]];let ne=.2;for(const K of U){const ce=K.pos[0]-le[0]-ee[0],be=K.pos[1]-le[1]-ee[1],Ne=K.pos[2]-le[2]-ee[2];ne=Math.max(ne,Math.hypot(ce,be,Ne)+K.radius)}return{pt:ee,r:ne}},[n,le]),ge=J*1.65,Me=!f&&e!=="capsules",ze=Me&&o!=="stand";return A.jsxs(A.Fragment,{children:[A.jsxs(pa,{frameloop:q?he?"demand":"always":"never",gl:{preserveDrawingBuffer:!1},shadows:u.shadows,dpr:Jn(u,2),camera:{position:[ge*.52,ge*.42,ge*.78],fov:42},children:[A.jsx(Ko,{}),A.jsx(qo,{onChange:x}),!p&&A.jsx(Yo,{onReady:()=>S(!0),timeoutMs:2e4,patient:!0}),g&&A.jsx(za,{pace:v,idle:fe||!q,stage:me,onPace:G}),!P&&A.jsx(gr,{onDrawn:()=>{M(!0),i==null||i()}}),ze&&v==="still"&&!fe&&A.jsx(xr,{}),t?A.jsxs(A.Fragment,{children:[A.jsx("hemisphereLight",{args:["#cfe0ff","#2a2620",.55]}),A.jsx("ambientLight",{intensity:.22}),A.jsx("directionalLight",{position:[J*1.2,J*1.8,J*1],intensity:1.15,castShadow:u.shadows,"shadow-mapSize":[1024,1024],"shadow-bias":-4e-4}),A.jsx("directionalLight",{position:[-J*1,J*.6,-J*.8],intensity:.35,color:"#a7c0ff"}),A.jsx(Zo,{})]}):A.jsx(qs,{scene:W.scene,look:H,wades:W.wades,size:J,groundY:we,height:Oe,footprint:ke,shadows:u.shadows,blob:u.contactShadow===0,lite:u.plantLite}),V!=="off"&&A.jsx(fr,{level:V,look:H,size:J,onReady:Z},V),A.jsx("group",{position:[-le[0],-le[1],-le[2]],children:A.jsx(br,{phenotype:n,skinMode:e,motion:o,alive:Me,best:u.heroSkin,fur:t&&!R?0:u.furShells})}),u.contactShadow>0&&(t||!W.wades)&&A.jsx(Ca,{position:[0,we+(t?0:J*.002),0],scale:J*2.4,blur:2.2,opacity:t?.5:.62,far:J,resolution:u.contactShadow},u.contactShadow),A.jsx(Ea,{makeDefault:!0,target:[0,0,0],autoRotate:!he&&c,autoRotateSpeed:.8,enableDamping:!he,enablePan:!1,minDistance:J*.7,maxDistance:J*7,maxPolarAngle:t?Math.PI:Math.PI/2-.04}),A.jsx(pr,{size:J,focus:Ve,view:t?null:H.camera}),l&&l.length>0&&A.jsx(vr,{covers:l,onClearing:oe})]},"creature-canvas"),!t&&A.jsx("div",{ref:se,className:"stage-vignette",style:{"--edge":H.vignette}}),de==="wait"&&A.jsx("p",{className:"stage-says",children:"Preparing…"}),de==="still"&&A.jsx("p",{className:"stage-says",children:"Drawing is slow on this machine, so the creature holds still. Drag to turn it."})]})}function gr({onDrawn:n}){const e=y.useRef(!1);return _e(()=>{e.current||(e.current=!0,n())}),null}function xr(){const n=$(e=>e.invalidate);return y.useEffect(()=>{let e=0,o=0;const t=()=>{const a=performance.now();n(),e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>{o=window.setTimeout(t,Math.max(250,(performance.now()-a)*2))})})};return t(),()=>{cancelAnimationFrame(e),clearTimeout(o)}},[n]),null}function yr(n){return Ut(n)}const wr=.6,Mr=.3;function br({phenotype:n,skinMode:e,motion:o,alive:t,best:a,fur:s}){const i=y.useMemo(()=>t?$o(n):null,[n,t]),r=y.useMemo(()=>wn(n),[n]),l=yr(r);_e((m,f)=>{if(!i)return;const h=o==="run"?r.sprint:o==="walk"?r.speed*wr:l?.25:0;Qo(i,{dt:Math.min(f,Mr),speed:h,cruise:r.speed,sleep:0,eat:0,swim:l,turn:0,idle:o==="stand"?1:0})});const[u,c]=y.useState(!t);return y.useEffect(()=>{if(!t){c(!0);return}c(!1);const m=setTimeout(()=>c(!0),150);return()=>clearTimeout(m)},[n,t]),A.jsx(Xo,{phenotype:n,skinMode:e,rig:i,carved:!i,quality:u?a:"low",fur:s})}export{pa as C,za as F,vr as L,Ar as M,Ea as O,Lr as P,mr as S,Dr as W,Fr as a,Ur as b,on as c,os as d,Nr as e,Or as f,zr as g,Rr as h,_r as i,gr as j,qs as k,Ga as l,fr as m,Ca as n,ns as p,us as r,yr as s};
