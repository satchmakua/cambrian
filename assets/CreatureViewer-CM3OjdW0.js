var Hn=Object.defineProperty;var Gn=(n,e,a)=>e in n?Hn(n,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):n[e]=a;var Fe=(n,e,a)=>Gn(n,typeof e!="symbol"?e+"":e,a);import{bK as Wn,r as y,j as _,bL as Kn,bM as ke,bN as qn,bO as Yn,bP as Zn,bQ as $n,bR as Xn,u as Qn,b7 as at,w as Jn,n as ea,m as wn,d as ta,bS as na}from"./index-wM0TMssi.js";import{e as aa,f as oa,g as ra,i as sa,j as ia,k as la,E as ca,B as ua,l as fa,T as ha,V as F,m as Ht,Q as rt,O as wt,n as X,P as At,M as Ze,p as $e,R as da,q as ma,u as $,b as _e,_ as Mn,W as Ae,s as bn,t as Sn,v as pa,w as ye,x as te,y as va,z as Tn,h as Mt,A as ga,D as Ke,F as xa,G as ya,H as wa,I as Ma,J as Pn,L as ba,N as Sa,U as Ie,X as bt,Y as se,Z as Tt,$ as jt,a0 as Ot,a1 as st,a2 as Ta,a3 as Pa,a4 as Ea,a5 as Ca,a6 as kt,a7 as zt,a8 as Gt,a9 as En,aa as Da,ab as Aa,ac as _a,ad as De,ae as qe,af as Ce,ag as Ra,ah as Oa,ai as ft,aj as ht,ak as Wt,al as Kt,am as za,an as Na,ao as Ua,ap as La,aq as qt,ar as Fa,as as ja,at as Cn,au as ka,av as Ia,aw as Va,ax as Ba,ay as Ha,az as Ga,aA as Wa,aB as Ka,aC as qa,K as Ya,aD as Za,aE as $a,d as Xa,aF as Qa,a as Ja,C as eo,aG as to}from"./plantLook-Dixbjcb2.js";function Nt(n,e,a){var t,o,r,i,s;e==null&&(e=100);function l(){var c=Date.now()-i;c<e&&c>=0?t=setTimeout(l,e-c):(t=null,a||(s=n.apply(r,o),r=o=null))}var u=function(){r=this,o=arguments,i=Date.now();var c=a&&!t;return t||(t=setTimeout(l,e)),c&&(s=n.apply(r,o),r=o=null),s};return u.clear=function(){t&&(clearTimeout(t),t=null)},u.flush=function(){t&&(s=n.apply(r,o),r=o=null,clearTimeout(t),t=null)},u}Nt.debounce=Nt;var no=Nt;const Yt=Wn(no);var ao=Object.defineProperty,oo=Object.defineProperties,ro=Object.getOwnPropertyDescriptors,Zt=Object.getOwnPropertySymbols,so=Object.prototype.hasOwnProperty,io=Object.prototype.propertyIsEnumerable,$t=(n,e,a)=>e in n?ao(n,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):n[e]=a,Xt=(n,e)=>{for(var a in e||(e={}))so.call(e,a)&&$t(n,a,e[a]);if(Zt)for(var a of Zt(e))io.call(e,a)&&$t(n,a,e[a]);return n},lo=(n,e)=>oo(n,ro(e)),Qt,Jt;typeof window<"u"&&((Qt=window.document)!=null&&Qt.createElement||((Jt=window.navigator)==null?void 0:Jt.product)==="ReactNative")?y.useLayoutEffect:y.useEffect;function Dn(n,e,a){if(!n)return;if(a(n)===!0)return n;let t=n.child;for(;t;){const o=Dn(t,e,a);if(o)return o;t=t.sibling}}function An(n){try{return Object.defineProperties(n,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return n}}const en=console.error;console.error=function(){const n=[...arguments].join("");if(n!=null&&n.startsWith("Warning:")&&n.includes("useContext")){console.error=en;return}return en.apply(this,arguments)};const It=An(y.createContext(null));class _n extends y.Component{render(){return y.createElement(It.Provider,{value:this._reactInternals},this.props.children)}}function co(){const n=y.useContext(It);if(n===null)throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");const e=y.useId();return y.useMemo(()=>{for(const t of[n,n==null?void 0:n.alternate]){if(!t)continue;const o=Dn(t,!1,r=>{let i=r.memoizedState;for(;i;){if(i.memoizedState===e)return!0;i=i.next}});if(o)return o}},[n,e])}function uo(){const n=co(),[e]=y.useState(()=>new Map);e.clear();let a=n;for(;a;){if(a.type&&typeof a.type=="object"){const o=a.type._context===void 0&&a.type.Provider===a.type?a.type:a.type._context;o&&o!==It&&!e.has(o)&&e.set(o,y.useContext(An(o)))}a=a.return}return e}function fo(){const n=uo();return y.useMemo(()=>Array.from(n.keys()).reduce((e,a)=>t=>y.createElement(e,null,y.createElement(a.Provider,lo(Xt({},t),{value:n.get(a)}))),e=>y.createElement(_n,Xt({},e))),[n])}function ho({debounce:n,scroll:e,polyfill:a,offsetSize:t}={debounce:0,scroll:!1,offsetSize:!1}){const o=a||typeof window<"u"&&window.ResizeObserver,[r,i]=y.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0});if(!o)return r.width=1280,r.height=800,[()=>{},r,()=>{}];const s=y.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:r,orientationHandler:null}),l=n?typeof n=="number"?n:n.scroll:null,u=n?typeof n=="number"?n:n.resize:null,c=y.useRef(!1);y.useEffect(()=>(c.current=!0,()=>void(c.current=!1)));const[p,f,d]=y.useMemo(()=>{const S=()=>{if(!s.current.element)return;const{left:x,top:v,width:M,height:T,bottom:w,right:D,x:A,y:E}=s.current.element.getBoundingClientRect(),b={left:x,top:v,width:M,height:T,bottom:w,right:D,x:A,y:E};s.current.element instanceof HTMLElement&&t&&(b.height=s.current.element.offsetHeight,b.width=s.current.element.offsetWidth),Object.freeze(b),c.current&&!go(s.current.lastBounds,b)&&i(s.current.lastBounds=b)};return[S,u?Yt(S,u):S,l?Yt(S,l):S]},[i,t,l,u]);function m(){s.current.scrollContainers&&(s.current.scrollContainers.forEach(S=>S.removeEventListener("scroll",d,!0)),s.current.scrollContainers=null),s.current.resizeObserver&&(s.current.resizeObserver.disconnect(),s.current.resizeObserver=null),s.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",s.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",s.current.orientationHandler))}function g(){var S;s.current.element&&(s.current.resizeObserver=new o(f),(S=s.current.resizeObserver)==null||S.observe(s.current.element),e&&s.current.scrollContainers&&s.current.scrollContainers.forEach(x=>x.addEventListener("scroll",d,{capture:!0,passive:!0})),s.current.orientationHandler=()=>{d()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",s.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",s.current.orientationHandler))}const P=S=>{!S||S===s.current.element||(m(),s.current.element=S,s.current.scrollContainers=Rn(S),g())};return po(d,!!e),mo(f),y.useEffect(()=>{m(),g()},[e,d,f]),y.useEffect(()=>m,[]),[P,r,p]}function mo(n){y.useEffect(()=>{const e=n;return window.addEventListener("resize",e),()=>void window.removeEventListener("resize",e)},[n])}function po(n,e){y.useEffect(()=>{if(e){const a=n;return window.addEventListener("scroll",a,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",a,!0)}},[n,e])}function Rn(n){const e=[];if(!n||n===document.body)return e;const{overflow:a,overflowX:t,overflowY:o}=window.getComputedStyle(n);return[a,t,o].some(r=>r==="auto"||r==="scroll")&&e.push(n),[...e,...Rn(n.parentElement)]}const vo=["x","y","top","bottom","left","right","width","height"],go=(n,e)=>vo.every(a=>n[a]===e[a]),xo=y.forwardRef(function({children:e,fallback:a,resize:t,style:o,gl:r,events:i=ia,eventSource:s,eventPrefix:l,shadows:u,linear:c,flat:p,legacy:f,orthographic:d,frameloop:m,dpr:g,performance:P,raycaster:S,camera:x,scene:v,onPointerMissed:M,onCreated:T,...w},D){y.useMemo(()=>aa(ha),[]);const A=fo(),[E,b]=ho({scroll:!0,debounce:{scroll:50,resize:0},...t}),R=y.useRef(null),L=y.useRef(null);y.useImperativeHandle(D,()=>R.current);const O=oa(M),[j,G]=y.useState(!1),[W,B]=y.useState(!1);if(j)throw j;if(W)throw W;const V=y.useRef(null);ra(()=>{const Z=R.current;b.width>0&&b.height>0&&Z&&(V.current||(V.current=sa(Z)),V.current.configure({gl:r,events:i,shadows:u,linear:c,flat:p,legacy:f,orthographic:d,frameloop:m,dpr:g,performance:P,raycaster:S,camera:x,scene:v,size:b,onPointerMissed:(...q)=>O.current==null?void 0:O.current(...q),onCreated:q=>{q.events.connect==null||q.events.connect(s?la(s)?s.current:s:L.current),l&&q.setEvents({compute:(re,ae)=>{const me=re[l+"X"],pe=re[l+"Y"];ae.pointer.set(me/ae.size.width*2-1,-(pe/ae.size.height)*2+1),ae.raycaster.setFromCamera(ae.pointer,ae.camera)}}),T==null||T(q)}}),V.current.render(_.jsx(A,{children:_.jsx(ca,{set:B,children:_.jsx(y.Suspense,{fallback:_.jsx(ua,{set:G}),children:e})})})))}),y.useEffect(()=>{const Z=R.current;if(Z)return()=>fa(Z)},[]);const H=s?"none":"auto";return _.jsx("div",{ref:L,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:H,...o},...w,children:_.jsx("div",{ref:E,style:{width:"100%",height:"100%"},children:_.jsx("canvas",{ref:R,style:{display:"block"},children:a})})})}),yo=y.forwardRef(function(e,a){return _.jsx(_n,{children:_.jsx(xo,{...e,ref:a})})});var wo=Object.defineProperty,Mo=(n,e,a)=>e in n?wo(n,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):n[e]=a,bo=(n,e,a)=>(Mo(n,e+"",a),a);class So{constructor(){bo(this,"_listeners")}addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const t=this._listeners;t[e]===void 0&&(t[e]=[]),t[e].indexOf(a)===-1&&t[e].push(a)}hasEventListener(e,a){if(this._listeners===void 0)return!1;const t=this._listeners;return t[e]!==void 0&&t[e].indexOf(a)!==-1}removeEventListener(e,a){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const r=o.indexOf(a);r!==-1&&o.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const t=this._listeners[e.type];if(t!==void 0){e.target=this;const o=t.slice(0);for(let r=0,i=o.length;r<i;r++)o[r].call(this,e);e.target=null}}}var To=Object.defineProperty,Po=(n,e,a)=>e in n?To(n,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):n[e]=a,N=(n,e,a)=>(Po(n,typeof e!="symbol"?e+"":e,a),a);const dt=new da,tn=new ma,Eo=Math.cos(70*(Math.PI/180)),nn=(n,e)=>(n%e+e)%e;let Co=class extends So{constructor(e,a){super(),N(this,"object"),N(this,"domElement"),N(this,"enabled",!0),N(this,"target",new F),N(this,"minDistance",0),N(this,"maxDistance",1/0),N(this,"minZoom",0),N(this,"maxZoom",1/0),N(this,"minPolarAngle",0),N(this,"maxPolarAngle",Math.PI),N(this,"minAzimuthAngle",-1/0),N(this,"maxAzimuthAngle",1/0),N(this,"enableDamping",!1),N(this,"dampingFactor",.05),N(this,"enableZoom",!0),N(this,"zoomSpeed",1),N(this,"enableRotate",!0),N(this,"rotateSpeed",1),N(this,"enablePan",!0),N(this,"panSpeed",1),N(this,"screenSpacePanning",!0),N(this,"keyPanSpeed",7),N(this,"zoomToCursor",!1),N(this,"autoRotate",!1),N(this,"autoRotateSpeed",2),N(this,"reverseOrbit",!1),N(this,"reverseHorizontalOrbit",!1),N(this,"reverseVerticalOrbit",!1),N(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),N(this,"mouseButtons",{LEFT:Ze.ROTATE,MIDDLE:Ze.DOLLY,RIGHT:Ze.PAN}),N(this,"touches",{ONE:$e.ROTATE,TWO:$e.DOLLY_PAN}),N(this,"target0"),N(this,"position0"),N(this,"zoom0"),N(this,"_domElementKeyEvents",null),N(this,"getPolarAngle"),N(this,"getAzimuthalAngle"),N(this,"setPolarAngle"),N(this,"setAzimuthalAngle"),N(this,"getDistance"),N(this,"getZoomScale"),N(this,"listenToKeyEvents"),N(this,"stopListenToKeyEvents"),N(this,"saveState"),N(this,"reset"),N(this,"update"),N(this,"connect"),N(this,"dispose"),N(this,"dollyIn"),N(this,"dollyOut"),N(this,"getScale"),N(this,"setScale"),this.object=e,this.domElement=a,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>c.phi,this.getAzimuthalAngle=()=>c.theta,this.setPolarAngle=h=>{let C=nn(h,2*Math.PI),z=c.phi;z<0&&(z+=2*Math.PI),C<0&&(C+=2*Math.PI);let I=Math.abs(C-z);2*Math.PI-I<I&&(C<z?C+=2*Math.PI:z+=2*Math.PI),p.phi=C-z,t.update()},this.setAzimuthalAngle=h=>{let C=nn(h,2*Math.PI),z=c.theta;z<0&&(z+=2*Math.PI),C<0&&(C+=2*Math.PI);let I=Math.abs(C-z);2*Math.PI-I<I&&(C<z?C+=2*Math.PI:z+=2*Math.PI),p.theta=C-z,t.update()},this.getDistance=()=>t.object.position.distanceTo(t.target),this.listenToKeyEvents=h=>{h.addEventListener("keydown",Se),this._domElementKeyEvents=h},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",Se),this._domElementKeyEvents=null},this.saveState=()=>{t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=()=>{t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(o),t.update(),l=s.NONE},this.update=(()=>{const h=new F,C=new F(0,1,0),z=new rt().setFromUnitVectors(e.up,C),I=z.clone().invert(),Q=new F,ue=new rt,Le=2*Math.PI;return function(){const Bt=t.object.position;z.setFromUnitVectors(e.up,C),I.copy(z).invert(),h.copy(Bt).sub(t.target),h.applyQuaternion(z),c.setFromVector3(h),t.autoRotate&&l===s.NONE&&j(L()),t.enableDamping?(c.theta+=p.theta*t.dampingFactor,c.phi+=p.phi*t.dampingFactor):(c.theta+=p.theta,c.phi+=p.phi);let Te=t.minAzimuthAngle,Pe=t.maxAzimuthAngle;isFinite(Te)&&isFinite(Pe)&&(Te<-Math.PI?Te+=Le:Te>Math.PI&&(Te-=Le),Pe<-Math.PI?Pe+=Le:Pe>Math.PI&&(Pe-=Le),Te<=Pe?c.theta=Math.max(Te,Math.min(Pe,c.theta)):c.theta=c.theta>(Te+Pe)/2?Math.max(Te,c.theta):Math.min(Pe,c.theta)),c.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,c.phi)),c.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(d,t.dampingFactor):t.target.add(d),t.zoomToCursor&&E||t.object.isOrthographicCamera?c.radius=ae(c.radius):c.radius=ae(c.radius*f),h.setFromSpherical(c),h.applyQuaternion(I),Bt.copy(t.target).add(h),t.object.matrixAutoUpdate||t.object.updateMatrix(),t.object.lookAt(t.target),t.enableDamping===!0?(p.theta*=1-t.dampingFactor,p.phi*=1-t.dampingFactor,d.multiplyScalar(1-t.dampingFactor)):(p.set(0,0,0),d.set(0,0,0));let et=!1;if(t.zoomToCursor&&E){let tt=null;if(t.object instanceof At&&t.object.isPerspectiveCamera){const nt=h.length();tt=ae(nt*f);const ut=nt-tt;t.object.position.addScaledVector(D,ut),t.object.updateMatrixWorld()}else if(t.object.isOrthographicCamera){const nt=new F(A.x,A.y,0);nt.unproject(t.object),t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/f)),t.object.updateProjectionMatrix(),et=!0;const ut=new F(A.x,A.y,0);ut.unproject(t.object),t.object.position.sub(ut).add(nt),t.object.updateMatrixWorld(),tt=h.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;tt!==null&&(t.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(tt).add(t.object.position):(dt.origin.copy(t.object.position),dt.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(dt.direction))<Eo?e.lookAt(t.target):(tn.setFromNormalAndCoplanarPoint(t.object.up,t.target),dt.intersectPlane(tn,t.target))))}else t.object instanceof wt&&t.object.isOrthographicCamera&&(et=f!==1,et&&(t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/f)),t.object.updateProjectionMatrix()));return f=1,E=!1,et||Q.distanceToSquared(t.object.position)>u||8*(1-ue.dot(t.object.quaternion))>u?(t.dispatchEvent(o),Q.copy(t.object.position),ue.copy(t.object.quaternion),et=!1,!0):!1}})(),this.connect=h=>{t.domElement=h,t.domElement.style.touchAction="none",t.domElement.addEventListener("contextmenu",Ue),t.domElement.addEventListener("pointerdown",ee),t.domElement.addEventListener("pointercancel",K),t.domElement.addEventListener("wheel",Ne)},this.dispose=()=>{var h,C,z,I,Q,ue;t.domElement&&(t.domElement.style.touchAction="auto"),(h=t.domElement)==null||h.removeEventListener("contextmenu",Ue),(C=t.domElement)==null||C.removeEventListener("pointerdown",ee),(z=t.domElement)==null||z.removeEventListener("pointercancel",K),(I=t.domElement)==null||I.removeEventListener("wheel",Ne),(Q=t.domElement)==null||Q.ownerDocument.removeEventListener("pointermove",ne),(ue=t.domElement)==null||ue.ownerDocument.removeEventListener("pointerup",K),t._domElementKeyEvents!==null&&t._domElementKeyEvents.removeEventListener("keydown",Se)};const t=this,o={type:"change"},r={type:"start"},i={type:"end"},s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let l=s.NONE;const u=1e-6,c=new Ht,p=new Ht;let f=1;const d=new F,m=new X,g=new X,P=new X,S=new X,x=new X,v=new X,M=new X,T=new X,w=new X,D=new F,A=new X;let E=!1;const b=[],R={};function L(){return 2*Math.PI/60/60*t.autoRotateSpeed}function O(){return Math.pow(.95,t.zoomSpeed)}function j(h){t.reverseOrbit||t.reverseHorizontalOrbit?p.theta+=h:p.theta-=h}function G(h){t.reverseOrbit||t.reverseVerticalOrbit?p.phi+=h:p.phi-=h}const W=(()=>{const h=new F;return function(z,I){h.setFromMatrixColumn(I,0),h.multiplyScalar(-z),d.add(h)}})(),B=(()=>{const h=new F;return function(z,I){t.screenSpacePanning===!0?h.setFromMatrixColumn(I,1):(h.setFromMatrixColumn(I,0),h.crossVectors(t.object.up,h)),h.multiplyScalar(z),d.add(h)}})(),V=(()=>{const h=new F;return function(z,I){const Q=t.domElement;if(Q&&t.object instanceof At&&t.object.isPerspectiveCamera){const ue=t.object.position;h.copy(ue).sub(t.target);let Le=h.length();Le*=Math.tan(t.object.fov/2*Math.PI/180),W(2*z*Le/Q.clientHeight,t.object.matrix),B(2*I*Le/Q.clientHeight,t.object.matrix)}else Q&&t.object instanceof wt&&t.object.isOrthographicCamera?(W(z*(t.object.right-t.object.left)/t.object.zoom/Q.clientWidth,t.object.matrix),B(I*(t.object.top-t.object.bottom)/t.object.zoom/Q.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function H(h){t.object instanceof At&&t.object.isPerspectiveCamera||t.object instanceof wt&&t.object.isOrthographicCamera?f=h:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function Z(h){H(f/h)}function q(h){H(f*h)}function re(h){if(!t.zoomToCursor||!t.domElement)return;E=!0;const C=t.domElement.getBoundingClientRect(),z=h.clientX-C.left,I=h.clientY-C.top,Q=C.width,ue=C.height;A.x=z/Q*2-1,A.y=-(I/ue)*2+1,D.set(A.x,A.y,1).unproject(t.object).sub(t.object.position).normalize()}function ae(h){return Math.max(t.minDistance,Math.min(t.maxDistance,h))}function me(h){m.set(h.clientX,h.clientY)}function pe(h){re(h),M.set(h.clientX,h.clientY)}function ve(h){S.set(h.clientX,h.clientY)}function ie(h){g.set(h.clientX,h.clientY),P.subVectors(g,m).multiplyScalar(t.rotateSpeed);const C=t.domElement;C&&(j(2*Math.PI*P.x/C.clientHeight),G(2*Math.PI*P.y/C.clientHeight)),m.copy(g),t.update()}function fe(h){T.set(h.clientX,h.clientY),w.subVectors(T,M),w.y>0?Z(O()):w.y<0&&q(O()),M.copy(T),t.update()}function he(h){x.set(h.clientX,h.clientY),v.subVectors(x,S).multiplyScalar(t.panSpeed),V(v.x,v.y),S.copy(x),t.update()}function de(h){re(h),h.deltaY<0?q(O()):h.deltaY>0&&Z(O()),t.update()}function le(h){let C=!1;switch(h.code){case t.keys.UP:V(0,t.keyPanSpeed),C=!0;break;case t.keys.BOTTOM:V(0,-t.keyPanSpeed),C=!0;break;case t.keys.LEFT:V(t.keyPanSpeed,0),C=!0;break;case t.keys.RIGHT:V(-t.keyPanSpeed,0),C=!0;break}C&&(h.preventDefault(),t.update())}function J(){if(b.length==1)m.set(b[0].pageX,b[0].pageY);else{const h=.5*(b[0].pageX+b[1].pageX),C=.5*(b[0].pageY+b[1].pageY);m.set(h,C)}}function we(){if(b.length==1)S.set(b[0].pageX,b[0].pageY);else{const h=.5*(b[0].pageX+b[1].pageX),C=.5*(b[0].pageY+b[1].pageY);S.set(h,C)}}function Oe(){const h=b[0].pageX-b[1].pageX,C=b[0].pageY-b[1].pageY,z=Math.sqrt(h*h+C*C);M.set(0,z)}function Ve(){t.enableZoom&&Oe(),t.enablePan&&we()}function Be(){t.enableZoom&&Oe(),t.enableRotate&&J()}function ge(h){if(b.length==1)g.set(h.pageX,h.pageY);else{const z=Je(h),I=.5*(h.pageX+z.x),Q=.5*(h.pageY+z.y);g.set(I,Q)}P.subVectors(g,m).multiplyScalar(t.rotateSpeed);const C=t.domElement;C&&(j(2*Math.PI*P.x/C.clientHeight),G(2*Math.PI*P.y/C.clientHeight)),m.copy(g)}function Me(h){if(b.length==1)x.set(h.pageX,h.pageY);else{const C=Je(h),z=.5*(h.pageX+C.x),I=.5*(h.pageY+C.y);x.set(z,I)}v.subVectors(x,S).multiplyScalar(t.panSpeed),V(v.x,v.y),S.copy(x)}function ze(h){const C=Je(h),z=h.pageX-C.x,I=h.pageY-C.y,Q=Math.sqrt(z*z+I*I);T.set(0,Q),w.set(0,Math.pow(T.y/M.y,t.zoomSpeed)),Z(w.y),M.copy(T)}function U(h){t.enableZoom&&ze(h),t.enablePan&&Me(h)}function k(h){t.enableZoom&&ze(h),t.enableRotate&&ge(h)}function ee(h){var C,z;t.enabled!==!1&&(b.length===0&&((C=t.domElement)==null||C.ownerDocument.addEventListener("pointermove",ne),(z=t.domElement)==null||z.ownerDocument.addEventListener("pointerup",K)),Ct(h),h.pointerType==="touch"?He(h):ce(h))}function ne(h){t.enabled!==!1&&(h.pointerType==="touch"?Ge(h):be(h))}function K(h){var C,z,I;Dt(h),b.length===0&&((C=t.domElement)==null||C.releasePointerCapture(h.pointerId),(z=t.domElement)==null||z.ownerDocument.removeEventListener("pointermove",ne),(I=t.domElement)==null||I.ownerDocument.removeEventListener("pointerup",K)),t.dispatchEvent(i),l=s.NONE}function ce(h){let C;switch(h.button){case 0:C=t.mouseButtons.LEFT;break;case 1:C=t.mouseButtons.MIDDLE;break;case 2:C=t.mouseButtons.RIGHT;break;default:C=-1}switch(C){case Ze.DOLLY:if(t.enableZoom===!1)return;pe(h),l=s.DOLLY;break;case Ze.ROTATE:if(h.ctrlKey||h.metaKey||h.shiftKey){if(t.enablePan===!1)return;ve(h),l=s.PAN}else{if(t.enableRotate===!1)return;me(h),l=s.ROTATE}break;case Ze.PAN:if(h.ctrlKey||h.metaKey||h.shiftKey){if(t.enableRotate===!1)return;me(h),l=s.ROTATE}else{if(t.enablePan===!1)return;ve(h),l=s.PAN}break;default:l=s.NONE}l!==s.NONE&&t.dispatchEvent(r)}function be(h){if(t.enabled!==!1)switch(l){case s.ROTATE:if(t.enableRotate===!1)return;ie(h);break;case s.DOLLY:if(t.enableZoom===!1)return;fe(h);break;case s.PAN:if(t.enablePan===!1)return;he(h);break}}function Ne(h){t.enabled===!1||t.enableZoom===!1||l!==s.NONE&&l!==s.ROTATE||(h.preventDefault(),t.dispatchEvent(r),de(h),t.dispatchEvent(i))}function Se(h){t.enabled===!1||t.enablePan===!1||le(h)}function He(h){switch(ct(h),b.length){case 1:switch(t.touches.ONE){case $e.ROTATE:if(t.enableRotate===!1)return;J(),l=s.TOUCH_ROTATE;break;case $e.PAN:if(t.enablePan===!1)return;we(),l=s.TOUCH_PAN;break;default:l=s.NONE}break;case 2:switch(t.touches.TWO){case $e.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;Ve(),l=s.TOUCH_DOLLY_PAN;break;case $e.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;Be(),l=s.TOUCH_DOLLY_ROTATE;break;default:l=s.NONE}break;default:l=s.NONE}l!==s.NONE&&t.dispatchEvent(r)}function Ge(h){switch(ct(h),l){case s.TOUCH_ROTATE:if(t.enableRotate===!1)return;ge(h),t.update();break;case s.TOUCH_PAN:if(t.enablePan===!1)return;Me(h),t.update();break;case s.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;U(h),t.update();break;case s.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;k(h),t.update();break;default:l=s.NONE}}function Ue(h){t.enabled!==!1&&h.preventDefault()}function Ct(h){b.push(h)}function Dt(h){delete R[h.pointerId];for(let C=0;C<b.length;C++)if(b[C].pointerId==h.pointerId){b.splice(C,1);return}}function ct(h){let C=R[h.pointerId];C===void 0&&(C=new X,R[h.pointerId]=C),C.set(h.pageX,h.pageY)}function Je(h){const C=h.pointerId===b[0].pointerId?b[1]:b[0];return R[C.pointerId]}this.dollyIn=(h=O())=>{q(h),t.update()},this.dollyOut=(h=O())=>{Z(h),t.update()},this.getScale=()=>f,this.setScale=h=>{H(h),t.update()},this.getZoomScale=()=>O(),a!==void 0&&this.connect(a),this.update()}};const Do={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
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
  `},Ao={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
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
  `},_o=y.forwardRef(({makeDefault:n,camera:e,regress:a,domElement:t,enableDamping:o=!0,keyEvents:r=!1,onChange:i,onStart:s,onEnd:l,...u},c)=>{const p=$(w=>w.invalidate),f=$(w=>w.camera),d=$(w=>w.gl),m=$(w=>w.events),g=$(w=>w.setEvents),P=$(w=>w.set),S=$(w=>w.get),x=$(w=>w.performance),v=e||f,M=t||m.connected||d.domElement,T=y.useMemo(()=>new Co(v),[v]);return _e(()=>{T.enabled&&T.update()},-1),y.useEffect(()=>(r&&T.connect(r===!0?M:r),T.connect(M),()=>void T.dispose()),[r,M,a,T,p]),y.useEffect(()=>{const w=E=>{p(),a&&x.regress(),i&&i(E)},D=E=>{s&&s(E)},A=E=>{l&&l(E)};return T.addEventListener("change",w),T.addEventListener("start",D),T.addEventListener("end",A),()=>{T.removeEventListener("start",D),T.removeEventListener("end",A),T.removeEventListener("change",w)}},[i,s,l,T,p,g]),y.useEffect(()=>{if(n){const w=S().controls;return P({controls:T}),()=>P({controls:w})}},[n,T]),y.createElement("primitive",Mn({ref:c,object:T,enableDamping:o},u))}),Ro=y.forwardRef(({scale:n=10,frames:e=1/0,opacity:a=1,width:t=1,height:o=1,blur:r=1,near:i=0,far:s=10,resolution:l=512,smooth:u=!0,color:c="#000000",depthWrite:p=!1,renderOrder:f,...d},m)=>{const g=y.useRef(null),P=$(j=>j.scene),S=$(j=>j.gl),x=y.useRef(null);t=t*(Array.isArray(n)?n[0]:n||1),o=o*(Array.isArray(n)?n[1]:n||1);const[v,M,T,w,D,A,E]=y.useMemo(()=>{const j=new Ae(l,l),G=new Ae(l,l);G.texture.generateMipmaps=j.texture.generateMipmaps=!1;const W=new bn(t,o).rotateX(Math.PI/2),B=new Sn(W),V=new pa;V.depthTest=V.depthWrite=!1,V.onBeforeCompile=q=>{q.uniforms={...q.uniforms,ucolor:{value:new ye(c)}},q.fragmentShader=q.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),q.fragmentShader=q.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};const H=new te(Do),Z=new te(Ao);return Z.depthTest=H.depthTest=!1,[j,W,V,B,H,Z,G]},[l,t,o,n,c]),b=j=>{w.visible=!0,w.material=D,D.uniforms.tDiffuse.value=v.texture,D.uniforms.h.value=j*1/256,S.setRenderTarget(E),S.render(w,x.current),w.material=A,A.uniforms.tDiffuse.value=E.texture,A.uniforms.v.value=j*1/256,S.setRenderTarget(v),S.render(w,x.current),w.visible=!1};let R=0,L,O;return _e(()=>{x.current&&(e===1/0||R<e)&&(R++,L=P.background,O=P.overrideMaterial,g.current.visible=!1,P.background=null,P.overrideMaterial=T,S.setRenderTarget(v),S.render(P,x.current),b(r),u&&b(r*.4),S.setRenderTarget(null),g.current.visible=!0,P.overrideMaterial=O,P.background=L)}),y.useImperativeHandle(m,()=>g.current,[]),y.createElement("group",Mn({"rotation-x":Math.PI/2},d,{ref:g}),y.createElement("mesh",{renderOrder:f,geometry:M,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},y.createElement("meshBasicMaterial",{transparent:!0,map:v.texture,opacity:a,depthWrite:p})),y.createElement("orthographicCamera",{ref:x,args:[-t/2,t/2,o/2,-o/2,i,s]}))}),Rs=42;function Oo(n){if(n.length===0)return 0;const e=[...n].sort((t,o)=>t-o),a=e.length>>1;return e.length%2?e[a]:(e[a-1]+e[a])/2}const oe={slowMs:100,smoothMs:33,probes:2,sureMs:1e3,roomyMs:12,settleMs:300,calmRun:5,calmMs:50,calmWaitMs:3e3,gapMs:250,gapRun:3,restMs:1e4,retryMs:1e4,retryMaxMs:3e5};function zo(n){if(n.length===0)return"probing";const e=Math.min(...n);return e<=oe.smoothMs?"live":n.length<oe.probes&&e<=oe.sureMs?"probing":e<=oe.slowMs?"live":"still"}function No(n){return{pace:"probing",stage:n,primed:!1,costs:[],first:!0,cost:0,slowRun:0,restUntil:0,retryAt:0,retryMs:oe.retryMs}}function Uo(n,e){switch(e.type){case"primed":return n.pace==="probing"&&!n.primed?{...n,primed:!0}:n;case"timed":{if(n.pace!=="probing")return n;const a=[...n.costs,e.ms],t=zo(a);if(t==="probing")return{...n,costs:a};const o={...n,pace:t,costs:[],first:!1,cost:Math.min(...a),slowRun:0};return t==="live"?{...o,restUntil:e.now+oe.restMs,retryMs:oe.retryMs}:{...o,retryAt:e.now+n.retryMs,retryMs:Math.min(n.retryMs*2,oe.retryMaxMs)}}case"frame":{if(n.pace!=="live")return n;const a=e.hidden||e.now<n.restUntil||e.dt<=oe.gapMs?0:n.slowRun+1;return a>=oe.gapRun?{...n,pace:"probing",costs:[],slowRun:0}:a===n.slowRun?n:{...n,slowRun:a}}case"stage":return e.stage===n.stage?n:n.pace==="live"?{...n,stage:e.stage}:{...n,stage:e.stage,pace:"probing",primed:!1,costs:[],retryMs:oe.retryMs};case"retry":return n.pace==="still"&&e.now>=n.retryAt?{...n,pace:"probing",costs:[]}:n}}const Lo=new Uint8Array(4);function Os({run:n,skipMs:e=600,ms:a=2e3,onDone:t}){const o=y.useRef(null),r=y.useRef(t);return r.current=t,y.useEffect(()=>{o.current=n?{from:performance.now()+e,last:0,dts:[]}:null},[n,e]),_e(()=>{const i=o.current;if(!i)return;const s=performance.now();if(document.hidden){o.current={from:s+e,last:0,dts:[]};return}s>=i.from&&i.last>0&&i.dts.push(s-i.last),i.last=s;const l=s-i.from;l>=a&&(i.dts.length>=3||l>=a*4)&&(o.current=null,r.current(i.dts.length?Oo(i.dts):l))}),null}function Fo({pace:n,idle:e,stage:a,onPace:t}){const o=$(c=>c.get),r=$(c=>c.invalidate),i=y.useRef(0),s=y.useRef(null);s.current||(s.current=No(a));const l=y.useRef(t);l.current=t;const u=y.useCallback(c=>{const p=s.current,f=s.current=Uo(p,c);f.pace!==p.pace&&l.current(f.pace,{first:p.first,ms:f.cost})},[]);return _e((c,p)=>{i.current++,e||u({type:"frame",dt:p*1e3,now:performance.now(),hidden:document.hidden})}),y.useEffect(()=>u({type:"stage",stage:a}),[a,u]),y.useEffect(()=>{if(e||n!=="probing")return;let c=!0,p=0,f=0;const d=i.current,m=()=>{let x=0;try{const v=o();if(va(v.gl)>0){Tn(v.gl).then(()=>{c&&(r(),P())});return}const M=Mt(v.gl),T=performance.now();v.advance(T,!1);const w=v.gl.getContext();if(w.readPixels(0,0,1,1,w.RGBA,w.UNSIGNED_BYTE,Lo),x=performance.now()-T,Mt(v.gl)>M){P();return}}catch{}u({type:"timed",ms:x,now:performance.now()}),c&&s.current.pace==="probing"&&P()},g=()=>{let x=0,v=0;const M=performance.now(),T=w=>{c&&(v=x>0&&w-x<oe.calmMs?v+1:0,x=w,v>=oe.calmRun||w-M>oe.calmWaitMs?m():p=requestAnimationFrame(T))};p=requestAnimationFrame(T)},P=()=>f=window.setTimeout(g,oe.settleMs),S=()=>{c&&(i.current>d?(u({type:"primed"}),p=requestAnimationFrame(P)):p=requestAnimationFrame(S))};return s.current.primed?P():(r(),p=requestAnimationFrame(S)),()=>{c=!1,cancelAnimationFrame(p),clearTimeout(f)}},[n,e,a,o,r,u]),y.useEffect(()=>{if(e||n!=="still")return;let c=0;const p=f=>{c=window.setTimeout(()=>{if(document.hidden)return p(5e3);u({type:"retry",now:performance.now()}),s.current.pace==="still"&&p(50)},f)};return p(Math.max(0,s.current.retryAt-performance.now())),()=>clearTimeout(c)},[n,e,u]),null}const mt=10,jo=.5;function ko(n,e,a){const t={x:0,y:0,w:n,h:e};if(!(n>0&&e>0))return t;const o=a.map(f=>({l:Math.max(0,f.x-mt),t:Math.max(0,f.y-mt),r:Math.min(n,f.x+f.w+mt),b:Math.min(e,f.y+f.h+mt)})).filter(f=>f.r>f.l&&f.b>f.t);if(o.length===0)return t;const r=[0,...o.map(f=>f.r)],i=[n,...o.map(f=>f.l)],s=[0,...o.map(f=>f.b)],l=[e,...o.map(f=>f.t)];let u=null,c=0,p=0;for(const f of r)for(const d of i)if(!(d<=f))for(const m of s)for(const g of l){if(g<=m||o.some(x=>x.l<d&&x.r>f&&x.t<g&&x.b>m))continue;const P=Math.min((d-f)/n,(g-m)/e),S=(d-f)*(g-m);(P>c+1e-9||Math.abs(P-c)<=1e-9&&S>p)&&(u={x:f,y:m,w:d-f,h:g-m},c=P,p=S)}return u??t}function Io(n,e,a){if(!(n>0&&e>0))return null;const t=Math.min(1,Math.max(jo,Math.min(a.w/n,a.h/e))),o=a.x+a.w/2,r=a.y+a.h/2;if(t===1&&Math.abs(o-n/2)<.5&&Math.abs(r-e/2)<.5)return null;const i=t*n,s=t*e;return{fullWidth:i,fullHeight:s,x:i/2-o,y:s/2-r,width:n,height:e}}function Ut(n){return n.habitat==="water"||n.locomotion==="swim"}const Pt={forest:"canopy",jungle:"canopy",taiga:"canopy",meadow:"lake",marsh:"lake",savanna:"open",tundra:"open",ice:"open",desert:"open",volcanic:"open",alien:"open"},On={forest:"wood",meadow:"meadow",jungle:"jungle",taiga:"taiga",marsh:"marsh",savanna:"savanna",tundra:"tundra",ice:"ice",desert:"desert",volcanic:"volcanic",alien:"alien"},Vo={fur:["taiga","tundra","ice","forest"],feathers:["savanna","meadow","tundra"],scales:["desert","savanna","jungle"],plates:["volcanic","desert","tundra"],chitin:["jungle","forest","desert"],slime:["marsh","jungle"],skin:["forest","jungle","savanna","meadow"],crystal:["alien"]};function Bo(n,e){if(!e)return Ut(n)?{scene:"meadow",wades:!0}:{scene:n.habitat==="land"&&!n.flies&&!n.glides?"forest":"meadow",wades:!1};if(Ut(n))return{scene:n.habitat==="water"?"meadow":"marsh",wades:!0};if(n.flies)return{scene:"meadow",wades:!1};if(n.glides)return{scene:"jungle",wades:!1};if(n.habitat==="amphibious")return{scene:"marsh",wades:!1};const a=Vo[e.covering];let t=a[0],o=1/0;for(const r of a){const i=Kn[On[r]],s=Math.hypot((i>>16&255)/255-e.coat[0],(i>>8&255)/255-e.coat[1],(i&255)/255-e.coat[2]);s<o-.02&&(o=s,t=r)}return{scene:t,wades:!1}}function zs(n){if(n.plan==="coil"||n.plan==="spire"||n.plan==="bladder"||n.glow>.35)return"alien";const a=n.leaf.count===0&&n.crown.fill<.05;return a&&n.bark.light<.12?"volcanic":n.plan==="cactus"||a&&n.thorns.density>.4?"desert":n.plan==="conifer"?"taiga":n.plan==="palm"||n.plan==="vine"?"jungle":n.plan==="reed"||qn(n.plan)?"marsh":n.plan==="fern"||n.plan==="fungus"?"forest":n.crown.shape==="umbrella"?"savanna":n.leaf.shape==="broad"&&n.leaf.length>1.2?"jungle":n.deciduous&&n.stem.height<1.2?"tundra":"meadow"}const Vt=-2.5,Ho=.6,Lt=-.06,Go=.24,Wo=.15;function Ko(n,e,a){return n+Wo*e-Lt*a}const qo={forest:{sky:{zenith:"#1f2e1b",horizon:"#7b9772",below:"#3b4630",glow:"#b9cf8e",glowAt:[.3,-1],glowTight:2,glowFall:3},haze:{near:2.2,far:12},ground:{tint:"#ffffff",inner:1.3,outer:3.6,dim:.5,tile:1.7},key:{dir:[-.3,1.7,.55],color:"#fff2d8",intensity:2},rim:{dir:[.7,.8,-1],color:"#c4e0b0",intensity:1.3},hemi:{sky:"#a9c896",ground:"#4b4226",intensity:.6},ambient:.12,camera:{elevation:.24,distance:1.38},motes:{count:70,color:"#f2ecbe",size:.006,opacity:.32},bloom:{strength:.3,radius:.45,threshold:.92},grade:{shadows:[.94,1.02,1],highlights:[1.04,1.02,.94],saturation:1,contrast:1.05},vignette:.45},meadow:{sky:{zenith:"#4a82c4",horizon:"#9dbfe0",below:"#7d8b6a",glow:"#ffe6bd",glowAt:[-1,-.25],glowTight:3,glowFall:2.5,bright:1.5},haze:{near:4,far:28},ground:{tint:"#ffffff",inner:2.2,outer:7,dim:.8,tile:1.4},key:{dir:[-.62,.62,.62],color:"#fff0da",intensity:2.1},rim:{dir:[.8,.7,-1],color:"#d2e4ff",intensity:1.2},hemi:{sky:"#bcd6f2",ground:"#5c6c3a",intensity:.62},ambient:.14,camera:{elevation:.24,distance:1.38},motes:{count:26,color:"#fff8dc",size:.005,opacity:.22},bloom:{strength:.26,radius:.4,threshold:.94},grade:{shadows:[.96,1,1.04],highlights:[1.03,1.01,.96],saturation:1.02,contrast:1.03},vignette:.32}};function Ee(n,e){return{sky:{...n.sky,...e.sky},haze:{...n.haze,...e.haze},ground:{...n.ground,...e.ground},key:{...n.key,...e.key},rim:{...n.rim,...e.rim},hemi:{...n.hemi,...e.hemi},ambient:e.ambient??n.ambient,camera:n.camera,motes:{...n.motes,...e.motes},bloom:{...n.bloom,...e.bloom},grade:{...n.grade,...e.grade},vignette:e.vignette??n.vignette}}const{forest:_t,meadow:je}=qo,Yo={forest:_t,meadow:je,jungle:Ee(_t,{sky:{zenith:"#101c12",horizon:"#4d6b45",below:"#22301c",glow:"#9fbf6a"},haze:{near:1.6,far:9},ground:{dim:.42},key:{color:"#ffeccc",intensity:1.7},hemi:{sky:"#7fa36c",ground:"#2c2a16",intensity:.5},motes:{count:110,color:"#d8e8a0",opacity:.28},grade:{saturation:1.08,contrast:1.08},vignette:.55}),taiga:Ee(_t,{sky:{zenith:"#2a3340",horizon:"#8a9aa0",below:"#3a4036",glow:"#d8dcc8"},haze:{near:2.4,far:13},key:{color:"#f4ecdc",intensity:1.8},rim:{color:"#c8d8e8"},hemi:{sky:"#b0bcc4",ground:"#4a3a26"},motes:{count:40,color:"#eef0e8"},grade:{shadows:[.94,.99,1.05],saturation:.9}}),marsh:Ee(je,{sky:{zenith:"#5e6f78",horizon:"#aab4a8",below:"#5c6448",glow:"#e8e0c0",bright:1.2},haze:{near:2.5,far:16},key:{color:"#f4ecd8",intensity:1.7},hemi:{sky:"#b8c4bc",ground:"#4c5430"},motes:{count:60,color:"#f0f0e0",size:.006,opacity:.2},grade:{saturation:.88}}),savanna:Ee(je,{sky:{zenith:"#5a8ac0",horizon:"#e8d4a8",below:"#9a8050",glow:"#ffd890",glowAt:[-1,-.2],glowTight:2.5,bright:1.6},haze:{near:5,far:28},key:{dir:[-.75,.5,.55],color:"#ffe2b0",intensity:2.3},rim:{color:"#ffe0c0"},hemi:{sky:"#d0dcec",ground:"#8a6a38"},motes:{count:30,color:"#f8e4a8"},grade:{highlights:[1.06,1,.9],saturation:1.05}}),tundra:Ee(je,{sky:{zenith:"#5d7896",horizon:"#c3ccd0",below:"#77786a",glow:"#f2e4c8",glowAt:[-1,-.3],bright:1.4},haze:{near:4,far:26},ground:{dim:.75,tile:1.5},key:{dir:[-.7,.45,.6],color:"#ffe6c8",intensity:2},rim:{color:"#d4e2f4"},hemi:{sky:"#c8d4e0",ground:"#6a6650"},motes:{count:20},grade:{saturation:.85}}),ice:Ee(je,{sky:{zenith:"#3f6fae",horizon:"#cfe0f0",below:"#b8c8d8",glow:"#fff4e0",bright:1.7},haze:{near:5,far:30},key:{color:"#fff6ea",intensity:2.2},rim:{color:"#c4dcff",intensity:1.4},hemi:{sky:"#d4e4f8",ground:"#a8b8cc",intensity:.75},motes:{count:50,color:"#ffffff",size:.004,opacity:.35},bloom:{strength:.32,threshold:.88},grade:{shadows:[.92,.98,1.08],highlights:[1.02,1.02,1],saturation:.9,contrast:1.04}}),desert:Ee(je,{sky:{zenith:"#4f86c2",horizon:"#e6d6b8",below:"#b89a70",glow:"#fff0d0",glowAt:[-.6,-1],bright:1.7},haze:{near:4,far:24},key:{dir:[-.4,1.2,.5],color:"#fff4e0",intensity:2.5},rim:{color:"#ffe8c8",intensity:1},hemi:{sky:"#d8e0ec",ground:"#a07a4c",intensity:.7},motes:{count:30,color:"#f0dcb0"},grade:{highlights:[1.05,1.01,.93],contrast:1.06},vignette:.3}),volcanic:Ee(je,{sky:{zenith:"#2a2628",horizon:"#6a5a52",below:"#2a2220",glow:"#ff7a3a",glowAt:[.5,-1],glowTight:2,glowFall:3,bright:1},haze:{near:2.5,far:14},ground:{dim:.5,tile:2.6},key:{dir:[-.3,1.4,.5],color:"#ffd8b8",intensity:1.6},rim:{color:"#ff8a50",intensity:1.6},hemi:{sky:"#7a6e6a",ground:"#5a2a18",intensity:.55},motes:{count:80,color:"#ff9a50",size:.005,opacity:.5},bloom:{strength:.4,threshold:.8},grade:{shadows:[1,.96,.94],highlights:[1.06,.98,.9],saturation:.9,contrast:1.1},vignette:.5}),alien:Ee(je,{sky:{zenith:"#1c1430",horizon:"#5a4a78",below:"#2a2038",glow:"#9ae8d0",glowTight:2.5,bright:1},haze:{near:2.2,far:12},ground:{tile:2.6},key:{dir:[-.3,1.5,.6],color:"#e8dcff",intensity:1.5},rim:{color:"#7af0d8",intensity:1.6},hemi:{sky:"#8a7ab0",ground:"#2a4a44",intensity:.6},motes:{count:90,color:"#a8ffe0",size:.006,opacity:.45},bloom:{strength:.45,threshold:.82},grade:{shadows:[1,.95,1.08],highlights:[1,1.04,1.02],saturation:1.05,contrast:1.08},vignette:.5})},Zo={volcanic:[.8,.13,.02],alien:[.16,.6,.48]},$o={forest:28,meadow:40,jungle:16,taiga:60,marsh:40,savanna:40,tundra:22,ice:40,desert:26,volcanic:30,alien:34};function Xo(n,e,a,t,o,r){const i=(f,d,m)=>f+(d-f)*m,s=(f,d,m)=>Math.min(1,Math.max(0,(m-f)/(d-f))),l=a-.5,u={r:0,g:0,b:0,h:0,glow:0},c=(f,d)=>{u.r=i(u.r,f[0],d),u.g=i(u.g,f[1],d),u.b=i(u.b,f[2],d)},p=(f,d)=>1-s(0,d,Math.abs(f-.5));switch(n){case"jungle":{if(c([30+l*14,26+l*12,16+l*8],1),c([38+a*30,62+a*34,22+a*10],s(.42,.7,e)),o.h>0&&o.keep<.5){const f=[[70,52,26],[58,64,28],[84,60,30],[46,40,22],[76,72,34]][o.hue];c(f,Math.min(1,o.h*3)),u.h+=o.h*.15}break}case"taiga":{c([92+l*30,54+l*18,30+l*10],1);const f=s(.5,.72,e)*.85;c([84+a*30,96+a*30,62+a*14],f),o.h>0&&o.keep<.7&&c([66,38,22],Math.min(1,o.h*2)*.7),u.h+=a*.1;break}case"marsh":{c([46+e*24+l*20,66+e*26+l*24,34+l*10],1),c([36,34,24],s(.6,.75,t)*.8),c([132,124,66],s(.68,.85,e)*.5);break}case"savanna":{c([172+l*30,144+l*26,78+l*14],1),c([122,124,62],s(.55,.8,e)*.6),c([150,84,50],s(.66,.8,t)*.7),u.h+=a*.12;break}case"tundra":{if(c([96+l*24,94+l*22,66+l*14],1),c([150,150,124],s(.5,.8,r(2))*.45),c([120,72,48],s(.62,.85,r(1))*.35),o.h>0&&o.keep<.4){const f=104+o.hue*12;c([f,f,f-6],Math.min(1,o.h*4)),u.h+=o.h*.4}break}case"ice":{const f=s(.35,.65,e);c([228+l*16,234+l*14,244+l*8],1),c([176,200,234],(1-f)*.55),u.h+=e*.6+a*.08;break}case"desert":{const f=.5+.5*Math.sin((t*2+e*3)*Math.PI*2);c([204+l*18,164+l*16,112+l*12],1),c([176,136,92],(1-f)*.35),u.h+=f*.18,o.h>0&&o.keep<.18&&(c([132+o.hue*8,98,70],Math.min(1,o.h*4)),u.h+=o.h*.3);break}case"volcanic":{const f=s(.6,.78,e);c([20+l*16,18+l*14,17+l*12],1),c([92+l*20,88+l*18,84+l*16],f);const d=p(r(2),.026)*(1-f)*s(.56,.7,r(1));c([90,22,8],d),u.glow=d,u.h+=(1-f)*a*.5-d*.4;break}case"alien":{c([52+l*20,36+l*16,64+l*22],1),c([30,58,60],s(.55,.8,e)*.6);const f=p(r(2),.024)*s(.5,.66,r(0)),d=o.h>0&&o.keep<.1?Math.min(1,o.h*3):0,m=Math.max(f,d);c([90,220,190],m*.6),u.glow=m,u.h+=a*.15+d*.2;break}}return u}function Qo(n,e=256,a=5){const t=e,o=ke(a),r=[4,8,16,32,64].map(x=>({p:x,v:Float32Array.from({length:x*x},()=>o())})),i=(x,v,M)=>{const T=x/t*M.p,w=v/t*M.p,D=Math.floor(T),A=Math.floor(w),E=(T-D)*(T-D)*(3-2*(T-D)),b=(w-A)*(w-A)*(3-2*(w-A)),R=(j,G)=>M.v[(G%M.p+M.p)%M.p*M.p+(j%M.p+M.p)%M.p],L=R(D,A)+(R(D+1,A)-R(D,A))*E,O=R(D,A+1)+(R(D+1,A+1)-R(D,A+1))*E;return L+(O-L)*b},s=$o[n],l=n==="forest"||n==="jungle"||n==="taiga",u=[[108,78,46],[124,90,52],[92,64,40],[78,56,36],[116,96,60]],c=[[236,232,214],[238,204,90],[196,170,220]],p=Array.from({length:s*s},()=>({x:o(),y:o(),turn:o()*Math.PI,len:.3+o()*.3,wide:.14+o()*.12,hue:Math.floor(o()*5),keep:o()})),f=(x,v)=>{const M=x/t*s,T=v/t*s,w=Math.floor(M),D=Math.floor(T);let A=0,E=0,b=1;for(let R=-1;R<=1;R++)for(let L=-1;L<=1;L++){const O=p[((D+R)%s+s)%s*s+((w+L)%s+s)%s],j=M-(w+L+O.x),G=T-(D+R+O.y),W=(j*Math.cos(O.turn)+G*Math.sin(O.turn))/O.len,B=(-j*Math.sin(O.turn)+G*Math.cos(O.turn))/O.wide,V=l?W*W+B*B:(j*j+G*G)/.012;V<1&&1-V>A&&(A=1-V,E=O.hue,b=O.keep)}return{h:A,hue:E,keep:b}},d=new Uint8Array(t*t*4),m=new Float32Array(t*t),g=new Float32Array(t*t);for(let x=0;x<t;x++)for(let v=0;v<t;v++){const M=x*t+v,T=i(v,x,r[0])*.6+i(v,x,r[1])*.4,w=i(v,x,r[3])*.5+i(v,x,r[4])*.5,D=i(v,x,r[2]);let A,E,b,R=D*.4+w*.25;if(n==="forest"){const O=Math.min(1,Math.max(0,(T-.36)*3.2));A=54+(w-.5)*18,E=42+(w-.5)*16,b=30+(w-.5)*12;const j=70+w*52,G=92+w*54,W=34+w*18;A+=(j-A)*O,E+=(G-E)*O,b+=(W-b)*O,R+=O*w*.35;const B=f(v,x);if(B.h>0&&B.keep<.12+(1-O)*.55){const V=u[B.hue],H=Math.min(1,B.h*3),Z=B.h>.9?.82:1;A+=(V[0]*Z-A)*H,E+=(V[1]*Z-E)*H,b+=(V[2]*Z-b)*H,R+=B.h*.12}}else if(n!=="meadow"){const O=Xo(n,T,w,D,f(v,x),j=>i(v,x,r[j]));A=O.r,E=O.g,b=O.b,R+=O.h,g[M]=O.glow}else{const O=T;A=62+O*40+(w-.5)*26,E=92+O*34+(w-.5)*30,b=34+O*10+(w-.5)*12;const j=Math.max(0,D-.62)*2.2;A+=(150-A)*j*.5,E+=(140-E)*j*.5,b+=(76-b)*j*.5;const G=f(v,x);if(G.h>0&&G.hue<3&&G.keep<.3&&D>.5){const W=c[G.hue],B=Math.min(1,G.h*2.5);A+=(W[0]-A)*B,E+=(W[1]-E)*B,b+=(W[2]-b)*B}}m[M]=R,d[M*4]=Math.round(Math.min(255,Math.max(0,A))),d[M*4+1]=Math.round(Math.min(255,Math.max(0,E))),d[M*4+2]=Math.round(Math.min(255,Math.max(0,b)));const L=i(v,x,r[1])*.55+i(v,x,r[2])*.45;d[M*4+3]=Pt[n]==="canopy"?Math.round(L*255):Math.round((1-Math.min(1,g[M]))*255)}const P=new Uint8Array(t*t*4),S=t/40;for(let x=0;x<t;x++)for(let v=0;v<t;v++){const M=m[x*t+(v+1)%t]-m[x*t+(v+t-1)%t],T=m[(x+1)%t*t+v]-m[(x+t-1)%t*t+v],w=-M*S,D=-T*S,A=Math.hypot(w,D,1),E=(x*t+v)*4;P[E]=Math.round((w/A*.5+.5)*255),P[E+1]=Math.round((D/A*.5+.5)*255),P[E+2]=Math.round((1/A*.5+.5)*255),P[E+3]=255}return{size:t,albedo:d,normal:P}}function Jo(n=23,e=2.4){const a=ke(n),t=[],o=[{count:4,near:e,far:e+3,r:[.16,.3]},{count:9,near:e+3,far:9.5,r:[.2,.42]},{count:14,near:9.5,far:15,r:[.25,.55]}];for(const r of o){let i=0;for(let s=0;i<r.count&&s<600;s++){const l=Math.PI+(a()*2-1)*2,u=r.near+a()*(r.far-r.near),c=Math.sin(l)*u,p=Math.cos(l)*u,f=r.r[0]+a()*(r.r[1]-r.r[0]);if(t.some(m=>Math.hypot(m.x-c,m.z-p)<(m.r+f)*4))continue;const d=a()*.08;t.push({x:c,z:p,r:f,lean:d,leanTo:a()*Math.PI*2,seed:a()*1e6}),i++}}return t}function er(n=31,e=1.1){const a=ke(n),t=[];for(let o=0;t.length<22&&o<800;o++){const r=Math.PI+(a()*2-1)*2.05,i=e+a()*a()*5,s=Math.sin(r)*i,l=Math.cos(r)*i,u=.32+a()*.4+i*.04;t.some(c=>Math.hypot(c.x-s,c.z-l)<(c.scale+u)*.7)||t.push({x:s,z:l,scale:u,turn:a()*Math.PI*2,seed:a()*1e6})}return t}function zn(n,e=Vt){return e+.35*Math.sin(.55*n+1.7)+.2*Math.sin(1.3*n)}function Nn(n){return-10.5+.8*Math.sin(.21*n+.4)}const tr={forest:[],meadow:[],jungle:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:6,near:1.6,far:6,tall:[1,1.6]},{kind:"under",count:26,near:1,far:5,tall:[.5,.9]}],taiga:[{kind:"pine",count:14,near:2.8,far:13,tall:[5,9]},{kind:"under",count:12,near:1,far:5,tall:[.35,.6]},{kind:"rock",count:4,near:1.4,far:6,tall:[.25,.5]}],marsh:[{kind:"under",count:30,near:.9,far:5.5,tall:[.6,1.1]},{kind:"bush",count:4,near:2,far:8,tall:[.9,1.4]}],savanna:[{kind:"tree",count:3,near:4,far:12,tall:[5,7]},{kind:"bush",count:3,near:2.5,far:9,tall:[.9,1.3]},{kind:"under",count:40,near:1,far:6,tall:[.6,1.1]},{kind:"rock",count:2,near:2,far:8,tall:[.3,.6]}],tundra:[{kind:"under",count:24,near:1,far:6,tall:[.25,.45]},{kind:"rock",count:12,near:1.2,far:9,tall:[.2,.7]}],ice:[{kind:"pine",count:3,near:8,far:13,tall:[5,7]},{kind:"rock",count:8,near:1.6,far:10,tall:[.25,.9]}],desert:[{kind:"under",count:7,near:1.4,far:7,tall:[.5,1.2]},{kind:"bush",count:1,near:3,far:8,tall:[.8,1.1]},{kind:"rock",count:14,near:1.2,far:10,tall:[.2,.8]}],volcanic:[{kind:"pine",count:4,near:3,far:12,tall:[4,6]},{kind:"under",count:6,near:1.2,far:5,tall:[.3,.5]},{kind:"rock",count:22,near:1.2,far:11,tall:[.2,1]}],alien:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:8,near:1.6,far:7,tall:[1,1.6]},{kind:"under",count:24,near:1,far:5,tall:[.5,1]}]};function nr(n,e=Vt,a=41){const t=ke(a),o=[],r=Pt[n]==="lake";for(const i of tr[n]){let s=0;for(let l=0;s<i.count&&l<900;l++){const u=Math.PI+(t()*2-1)*2,c=t(),p=i.near+c*(i.far-i.near),f=Math.sin(u)*p,d=Math.cos(u)*p,[m,g]=i.tall,P=m+(g-m)*(.5*c+.5*t()),S=t(),x=t()*Math.PI*2,v=d<zn(f,e)&&d>Nn(f);if(r&&i.kind!=="under"&&v)continue;const M=i.kind==="tree"||i.kind==="pine"?.5:.35;o.some(T=>Math.hypot(T.x-f,T.z-d)<(T.scale+P)*M*.5)||(o.push({kind:i.kind,x:f,z:d,scale:P,turn:x,pick:S}),s++)}}return o}function pt(n,e,a){const t=n[e].filter(o=>o.grounds.includes(a));return t.length>0?t:n[e].filter(o=>o.grounds.length===0)}function ar(n){const e=(n.hueA%1+1)%1,a=Math.min(1,n.sat),t=Math.min(1,Math.max(0,n.light)),o=r=>{const i=(r+e*12)%12,s=a*Math.min(t,1-t);return t-s*Math.max(-1,Math.min(i-3,9-i,1))};return[o(0),o(8),o(4)]}const Ns=100,or=.04,Us=.15,Ls=3;function Fs(n){return{near:new Uint32Array(n),far:new Uint32Array(n),nNear:0,nFar:0}}function js(n,e,a,t,o,r){const[i,s,l]=n,u=a*(1-or),c=u*u,p=t*t,f=Math.floor(e.length/3);let d=0,m=0,g=!1;for(let P=0;P<f;P++){if(o&&o[P])continue;const S=e[P*3]-i,x=e[P*3+1]-s,v=e[P*3+2]-l,M=S*S+x*x+v*v,T=Math.min(1,Math.max(0,-(i*S+s*x+l*v)/(M||1))),w=i+S*T,D=s+x*T,A=l+v*T;w*w+D*D+A*A<c||(M<p?(r.near[d]!==P&&(g=!0),r.near[d++]=P):(r.far[m]!==P&&(g=!0),r.far[m++]=P))}return(d!==r.nNear||m!==r.nFar)&&(g=!0),r.nNear=d,r.nFar=m,g}function an(n,e,a,t){if(!n)return;const o=n.instanceMatrix.array,r=a&&n.instanceColor?n.instanceColor.array:null;let i=0;for(const[s,l]of t)for(let u=0;u<l;u++,i++){const c=s[u];for(let p=0;p<16;p++)o[i*16+p]=e[c*16+p];r&&a&&(r[i*3]=a[c*3],r[i*3+1]=a[c*3+1],r[i*3+2]=a[c*3+2])}n.count=i,n.visible=i>0,n.instanceMatrix.clearUpdateRanges(),n.instanceMatrix.addUpdateRange(0,Math.max(1,i)*16),n.instanceMatrix.needsUpdate=!0,r&&n.instanceColor&&(n.instanceColor.clearUpdateRanges(),n.instanceColor.addUpdateRange(0,Math.max(1,i)*3),n.instanceColor.needsUpdate=!0)}const Un={tree:{near:2300,far:360},pine:{near:1800,far:280},bush:{near:900,far:160},under:{near:500,far:110}},ks={...Un,tree:{near:2300,far:760},pine:{near:1800,far:460}},Is={tree:{near:7e3,far:1200},pine:{near:2600,far:360},bush:{near:2200,far:220},under:{near:700,far:140}};function rr(n,e=Yn,a=Un){const t=r=>({species:r,meshes:ga(Zn(r.genome),{fruit:r.role!=="bush",budget:a[r.role]}),fruit:new ye().setHSL(r.genome.fruit.hue,.72,.42)}),o=r=>e.includes(r)?n[r].map(t):[];return{tree:o("tree"),pine:o("pine"),bush:o("bush"),under:o("under")}}function sr(n){for(const e of Object.values(n))for(const a of e)a.meshes.near.dispose(),a.meshes.far.dispose()}const ir=new Ke,on=new rt,rn=new F,sn=new F,lr=new F(0,1,0),ln=new xa,cr=new Ke,vt=new ya,ur=.2,fr=1.5,hr=6;class Vs{constructor(e,a,t,o={},r=1,i){Fe(this,"group",new Ma);Fe(this,"shade");Fe(this,"kinds",[]);Fe(this,"since",1/0);Fe(this,"from",new F(1e9,0,0));Fe(this,"facing",new rt);Fe(this,"fresh",!0);this.items=e,this.whole=r,this.eye=i,this.shade=o.cast?wa(i):null,a.forEach((s,l)=>{const u=e.flatMap((d,m)=>d.look===l?[m]:[]);if(u.length===0)return;const c=u.length,p=(d,m)=>{const g=new Pn(d,t,c);return g.instanceColor=new ba(new Float32Array(c*3),3),g.frustumCulled=!1,g.castShadow=!!o.cast,g.receiveShadow=!!o.receive&&!m,this.shade&&(g.customDepthMaterial=this.shade),m&&(g.renderOrder=.1),g.count=0,this.group.add(g),g},f={near:p(s.meshes.near,!1),far:p(s.meshes.far,!0),items:u,mats:new Float32Array(c*16),cols:new Float32Array(c*3),mid:new Float32Array(c*3),reach:new Float32Array(c),pickNear:new Uint32Array(c),pickFar:new Uint32Array(c),away:new Float32Array(c)};u.forEach((d,m)=>{const g=e[d];on.setFromAxisAngle(lr,g.r),rn.set(g.x,g.y-.02*g.h,g.z);const P=g.w??g.h;sn.set(P,g.h,P),ir.compose(rn,on,sn).toArray(f.mats,m*16),f.cols.set([1,0,0],m*3),f.mid.set([g.x,g.y+g.h*.5,g.z],m*3),f.reach[m]=Math.max(g.h*.55,P*s.meshes.aspect)+.5}),this.kinds.push(f)})}lod(e,a,t,o=1/0){var u;this.since+=t;const r=e.position;(u=this.eye)==null||u.value.set(r.x,r.y,r.z,a*this.whole);const i=Math.abs(this.facing.dot(e.quaternion))<.9995;if(!this.fresh&&!i&&this.since<ur&&r.distanceToSquared(this.from)<fr**2)return;this.since=0,this.from.copy(r),this.facing.copy(e.quaternion),this.fresh=!1,e.updateMatrixWorld(),ln.setFromProjectionMatrix(cr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));const s=(a*this.whole)**2,l=o*o;for(const c of this.kinds){let p=0,f=0;for(let m=0;m<c.items.length;m++){if(vt.center.fromArray(c.mid,m*3),vt.radius=c.reach[m]+hr,!ln.intersectsSphere(vt))continue;const g=vt.center.distanceToSquared(r);c.away[m]=g,g<s?c.pickNear[p++]=m:g<l&&(c.pickFar[f++]=m)}const d=(m,g)=>c.away[m]-c.away[g];c.pickNear.subarray(0,p).sort(d),c.pickFar.subarray(0,f).sort(d),an(c.near,c.mats,c.cols,[[c.pickNear,p]]),an(c.far,c.mats,c.cols,[[c.pickFar,f]])}}tint(e){for(const a of this.kinds)a.items.forEach((t,o)=>a.cols.set(e(t),o*3));this.fresh=!0}wear(e){for(const a of this.kinds)a.near.material!==e&&(a.near.material=e),a.far.material!==e&&(a.far.material=e)}dispose(){var e;(e=this.shade)==null||e.dispose();for(const a of this.kinds)a.near.dispose(),a.far.dispose()}}function dr(n){const e=new Sa(.5,1),a=e.getAttribute("position"),t=new F;for(let o=0;o<a.count;o++){t.fromBufferAttribute(a,o);const r=.72+.5*$n(n,Math.round(t.x*97),Math.round(t.y*89),Math.round(t.z*83));t.multiplyScalar(r),t.y=t.y*.62+.12,a.setXYZ(o,t.x,t.y,t.z)}return e.computeVertexNormals(),e}const cn=new Map;let We=null;function Ft(n){const e=cn.get(n);if(e)return e;const a=Qo(n,256),t=(l,u)=>{const c=new Tt(l,a.size,a.size,jt);return c.wrapS=c.wrapT=st,c.magFilter=Ot,c.minFilter=Ta,c.generateMipmaps=!0,c.anisotropy=4,u&&(c.colorSpace=Pa),c.needsUpdate=!0,c};let o=0;const r=a.size*a.size,i=l=>Math.pow(l/255,2.2);for(let l=0;l<r;l++){const u=a.albedo.subarray(l*4,l*4+3);o+=(i(u[0])+i(u[1])+i(u[2]))/3}const s={albedo:t(a.albedo,!0),normal:t(a.normal,!1),mean:o/r};return cn.set(n,s),s}function mr(){if(We)return We;const n=64,e=new Uint8Array(n*n*4);for(let a=0;a<n;a++)for(let t=0;t<n;t++){const o=Math.hypot((t+.5)/n-.5,(a+.5)/n-.5)*2,r=Math.round(255*Math.pow(Math.max(0,1-o),1.6));e.set([r,r,r,255],(a*n+t)*4)}return We=new Tt(e,n,n,jt),We.magFilter=Ot,We.minFilter=Ot,We.needsUpdate=!0,We}function Y(n,e=1){return new ye(n).multiplyScalar(e)}function St(n){return new F(n[0],n[1],n[2]).normalize()}function Ln(n){return new X(n.sky.glowAt[0],n.sky.glowAt[1]).normalize()}function it(n,e,a=1){const t=(n.hemi.intensity+n.ambient)/Math.PI;return{uKeyDir:{value:St(n.key.dir)},uKeyCol:{value:Y(n.key.color,n.key.intensity/Math.PI)},uRimDir:{value:St(n.rim.dir)},uRimCol:{value:Y(n.rim.color,n.rim.intensity/Math.PI*a)},uSkyCol:{value:Y(n.hemi.sky,t)},uGndCol:{value:Y(n.hemi.ground,t)},uHaze:{value:Y(n.sky.horizon)},uHazeNear:{value:n.haze.near*e},uHazeFar:{value:n.haze.far*e},uGlow:{value:Y(n.sky.glow)},uGlowAt:{value:Ln(n)},uGlowTight:{value:n.sky.glowTight},uInner:{value:n.ground.inner*e},uOuter:{value:n.ground.outer*e},uDim:{value:n.ground.dim}}}function Fn(n){const e=n.sky.bright??1;return{uZenith:{value:Y(n.sky.zenith,e)},uHorizon:{value:Y(n.sky.horizon,e)},uBelow:{value:Y(n.sky.below,e)},uGlow:{value:Y(n.sky.glow,e)},uGlowAt:{value:Ln(n)},uGlowTight:{value:n.sky.glowTight},uGlowFall:{value:n.sky.glowFall}}}const Qe="transpose(mat3(modelMatrix)) * cameraPosition",lt=`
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
`,jn=`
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
  return -${Go.toFixed(3)} * lake + min(hills, 1.3);
}
`,kn=`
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
`,pr=`
varying vec3 vDir;
void main() {
  vDir = position - ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,vr=`
${kn}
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
}`,gr=`
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
#ifdef LAKE
uniform float uSize;
varying float vH;
${jn}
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
}`,xr=`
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
}`,yr=`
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
}`,wr=`
uniform vec3 uColor;
uniform float uOpacity;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.25, 0.0, dot(c, c)) * vA * uOpacity;
  gl_FragColor = vec4(uColor, a);
  ${Re}
}`,Mr=`
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vPos = position;
  vCam = ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,br=`
${kn}
${jn}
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
}`,Sr=`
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
}`,Tr=`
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
}`,Pr=`
attribute float aTip;
attribute float aPhase;
attribute float aShade;
uniform float uTime;
uniform float uSize;
uniform float uBare; // (no grass this near the middle)
varying float vTip;
varying float vShade;
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vec3 p = position;
  if (length(p.xz) < uBare) p = vec3(0.0, -1e3, 0.0);
  float sway = sin(uTime * 1.4 + aPhase) * 0.5 + sin(uTime * 0.8 + aPhase * 1.7) * 0.5;
  p.x += sway * aTip * aTip * uSize * 0.012;
  vTip = aTip;
  vShade = aShade;
  vPos = p;
  vCam = ${Qe};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,Er=`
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
}`,Cr=`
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
}`,Dr=In,Ar=`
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
}`,_r=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Rr=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float across = exp(-pow((vUv.x - 0.5) * 3.4, 2.0) * 2.0);
  float along = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
  gl_FragColor = vec4(uColor, across * along * uOpacity);
  ${Re}
}`;function un(n,e,a=28,t=72){const o=[0,e,0],r=[0,1,0];for(let l=1;l<=a;l++){const u=n*Math.pow(l/a,2);for(let c=0;c<t;c++){const p=c/t*Math.PI*2;o.push(Math.cos(p)*u,e,Math.sin(p)*u),r.push(0,1,0)}}const i=[];for(let l=0;l<t;l++)i.push(0,1+(l+1)%t,1+l);for(let l=1;l<a;l++)for(let u=0;u<t;u++){const c=1+(l-1)*t+u,p=1+(l-1)*t+(u+1)%t,f=1+l*t+u,d=1+l*t+(u+1)%t;i.push(c,p,f,p,d,f)}const s=new Ie;return s.setAttribute("position",new se(o,3)),s.setAttribute("normal",new se(r,3)),s.setIndex(i),s}function Or(n,e,a){const t=new Float32Array(a*3),o=new Float32Array(a*4);let r=49723809;const i=()=>{r=r+1831565813|0;let l=Math.imul(r^r>>>15,1|r);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296};for(let l=0;l<a;l++){const u=Math.PI+(i()*2-1)*2,c=n*(.35+i()*1.8),p=n*(.04+i()*i()*.9);t.set([Math.sin(u)*c,e+p,Math.cos(u)*c],l*3);const f=n*(.05+i()*.12);o.set([i()*100,.15+i()*.35,f,.4+i()*.6],l*4)}const s=new Ie;return s.setAttribute("position",new bt(t,3)),s.setAttribute("aSeed",new bt(o,4)),s}const zr=7;let fn=null;const Nr={taiga:"#5a5a54",savanna:"#7a5a40",tundra:"#6e6c66",ice:"#b8cce0",desert:"#8a6448",volcanic:"#1c1a18"},hn=3;function dn(n,e,a){const t=n.onBeforeCompile.bind(n),o=n.customProgramCacheKey.bind(n),r={uHazeCol:{value:Y(e.sky.horizon)},uHazeNear:{value:e.haze.near*a},uHazeFar:{value:e.haze.far*a}};return n.onBeforeCompile=(i,s)=>{t(i,s),Object.assign(i.uniforms,r),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
        #include <tonemapping_fragment>`)},n.customProgramCacheKey=()=>`${o()}|stage-haze`,n}function Ur({scene:n,look:e,size:a,groundY:t,shore:o,lite:r}){const i=On[n],s=y.useMemo(()=>nr(n,o),[n,o]),l=y.useMemo(()=>{fn??(fn=Xn(zr));const u=fn,p=["tree","pine","bush","under"].filter(v=>s.some(M=>M.kind===v)),f={tree:p.includes("tree")?pt(u,"tree",i):[],pine:p.includes("pine")?pt(u,"pine",i):[],bush:p.includes("bush")?pt(u,"bush",i):[],under:p.includes("under")?pt(u,"under",i):[]},d=rr(f,p),m=dn(Ea({lite:r,sway:.6}),e,a),g=[];for(const v of p){const M=d[v];M.forEach((T,w)=>{const D=T.meshes.near;D.computeBoundingBox();const A=D.boundingBox;g.push({key:`${v}-${w}`,geometry:D,material:m,height:Math.max(.001,A.max.y-A.min.y),props:s.filter(E=>E.kind===v&&Math.min(M.length-1,Math.floor(E.pick*M.length))===w)})})}const P=s.filter(v=>v.kind==="rock");let S=null;const x=[];if(P.length>0){S=dn(new Ca({color:Nr[n]??"#6a6660",roughness:n==="ice"?.35:.9,flatShading:!0}),e,a);for(let v=0;v<hn;v++){const M=dr(31+v);x.push(M),g.push({key:`rock-${v}`,geometry:M,material:S,height:.6,props:P.filter(T=>Math.floor(T.pick*hn)===v)})}}return{looks:d,plantMat:m,rockMat:S,rockGeos:x,meshes:g}},[s,i,n,e,a,r]);return y.useEffect(()=>()=>{var u;sr(l.looks),l.plantMat.dispose(),(u=l.rockMat)==null||u.dispose();for(const c of l.rockGeos)c.dispose()},[l]),_.jsx(_.Fragment,{children:l.meshes.filter(u=>u.props.length>0).map(u=>_.jsx(kr,{mesh:u,size:a,groundY:t},u.key))})}const Lr=new Ke,mn=new rt,pn=new F,vn=new F,Fr=new F(0,1,0),jr=new ye(1,0,0);function kr({mesh:n,size:e,groundY:a}){const t=y.useMemo(()=>{const o=new Pn(n.geometry,n.material,n.props.length);return n.props.forEach((r,i)=>{const s=r.scale*e/n.height,l=n.key.startsWith("rock")?.12*s:0;pn.set(r.x*e,a-l,r.z*e),mn.setFromAxisAngle(Fr,r.turn),vn.set(s,s,s),o.setMatrixAt(i,Lr.compose(pn,mn,vn)),l||o.setColorAt(i,jr)}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere(),o},[n,e,a]);return y.useEffect(()=>()=>{t.dispose()},[t]),_.jsx("primitive",{object:t})}function Ir(n,e){const a=n.map(o=>o.index?o.toNonIndexed():o),t=new Ie;for(const o of e){const r=a[0].getAttribute(o);let i=0;for(const u of a)i+=u.getAttribute(o).count;const s=new Float32Array(i*r.itemSize);let l=0;for(const u of a){const c=u.getAttribute(o);s.set(c.array,l),l+=c.count*c.itemSize}t.setAttribute(o,new bt(s,r.itemSize))}for(const o of n)o.dispose();for(const o of a)o.dispose();return t}function Vr(n,e){const a=[],t=i=>{const s=i.getAttribute("uv"),l=new Float32Array(s.count);for(let u=0;u<s.count;u++)l[u]=s.getX(u);i.setAttribute("aTip",new bt(l,1))};for(const i of Jo(23,2.4)){const s=i.r*n,l=new Gt(s*.7,s,16*n,12,12,!0);l.translate(0,16*n/2,0);const u=l.getAttribute("position");for(let c=0;c<u.count;c++){const p=u.getY(c)/n,f=1+.9*Math.pow(Math.max(0,1-p/.7),2);u.setXYZ(c,u.getX(c)*f,u.getY(c),u.getZ(c)*f)}l.rotateX(i.lean*Math.cos(i.leanTo)),l.rotateZ(i.lean*Math.sin(i.leanTo)),l.translate(i.x*n,e-.15*n,i.z*n),l.computeVertexNormals(),t(l),a.push(l)}const r=new Gt(.17*n,.21*n,2.8*n,12,1);return r.rotateZ(Math.PI/2),r.rotateY(.55),r.translate(-1.9*n,e+.11*n,-2.7*n),t(r),a.push(r),Ir(a,["position","normal","aTip"])}function Br(n,e){const a=[],t=[],o=[],r=new F(0,1,0),i=new F,s=new F,l=new F,u=new F,c=new F,p=(d,m,g,P)=>{const S=u.subVectors(m,d).cross(c.subVectors(g,d)).normalize();S.y<0&&S.negate();for(const x of[d,m,g])a.push(x.x,x.y,x.z);for(let x=0;x<3;x++)t.push(S.x,S.y,S.z);o.push(...P)};for(const d of er(31,1.1)){const m=ke(Math.floor(d.seed)),g=9+Math.floor(m()*5),P=new F(d.x*n,e,d.z*n);for(let S=0;S<g;S++){const x=d.turn+S/g*Math.PI*2+(m()-.5)*.5,v=new F(Math.sin(x),0,Math.cos(x)),M=new F().crossVectors(v,r).normalize(),T=d.scale*n*(.75+m()*.35),w=.85+m()*.3,D=(E,b)=>b.copy(P).addScaledVector(v,T*.72*E).addScaledVector(r,T*w*(.9*E-.82*E*E)),A=20;for(let E=0;E<A;E++){const b=E/A,R=(E+1)/A;D(b,i),D(R,s);const L=T*(.13*Math.pow(1-b,.7)+.012);for(const O of[-1,1])l.copy(i).addScaledVector(M,O*L).addScaledVector(v,L*.35).addScaledVector(r,-L*.3),p(i,l,s,[b*.6,Math.min(1,b*.6+.45),R*.6])}}}const f=new Ie;return f.setAttribute("position",new se(a,3)),f.setAttribute("normal",new se(t,3)),f.setAttribute("aTip",new se(o,1)),f}function Hr(n,e,a){const t=ke(369911),o=[],r=[],i=new F(0,0,1),s=new F().crossVectors(a,i).normalize();for(let u=0;u<5;u++){const c=new F((t()*2-1)*4*n,e+.1*n,-(2.6+t()*5)*n),p=c.clone().addScaledVector(a,6*n),f=(.35+t()*.6)*n,d=[c.clone().addScaledVector(s,-f/2),c.clone().addScaledVector(s,f/2),p.clone().addScaledVector(s,-f),p.clone().addScaledVector(s,f)];for(const m of[0,1,2,1,3,2])o.push(d[m].x,d[m].y,d[m].z),r.push(m%2,m<2?0:1)}const l=new Ie;return l.setAttribute("position",new se(o,3)),l.setAttribute("uv",new se(r,2)),l}function Gr(n,e,a){const t=ke(27221),o=[],r=[],i=[],s=[],l=1.34;for(let c=0;c<7e3;c++){const p=.26+6.5*Math.pow(t(),1.6),f=t()*Math.PI*2,d=Math.sin(f)*p,m=Math.cos(f)*p;if(m<zn(d,a)+.15||Math.hypot(d,m-l)<.7)continue;const g=1+1.6*En.smoothstep(p,.6,3),P=(.02+.03*t())*g*(m>.3?.45:1),S=d*.7+m*.5+t(),x=.75+.45*t();for(let v=0;v<4;v++){const M=t()*Math.PI*2,T=(d+Math.cos(M)*.05*t())*n,w=(m+Math.sin(M)*.05*t())*n,D=P*(.7+.5*t())*n,A=.45*D,E=.0045*n*(.8+.4*t()),b=-Math.sin(M)*E,R=Math.cos(M)*E;o.push(T-b,e,w-R,T+b,e,w+R),o.push(T+Math.cos(M)*A,e+D,w+Math.sin(M)*A),r.push(0,0,1),i.push(S,S,S),s.push(x,x,x)}}const u=new Ie;return u.setAttribute("position",new se(o,3)),u.setAttribute("aTip",new se(r,1)),u.setAttribute("aPhase",new se(i,1)),u.setAttribute("aShade",new se(s,1)),u}function Wr(n,e){const a=ke(32485),t=[],o=[],r=[],i=[];for(let l=0;l<3;l++){const u=.7+l*1.5,c=[];for(let m=-18;m<18;m+=.3+a()*.45){const g=.25+a()*.35,P=a()<.12,S=g*(.9+a()*.3),x=.3+a()*.3;c.push({x:m,rx:P?g*.6:g,ry:S,cy:x,pine:P,tone:.6+a()*.8})}const p=m=>Math.min(u*(.12+.05*Math.sin(m*.37+1.1)),1.3),f=t.length/3;let d=0;for(let m=-18;m<=18;m+=.06){let g=.2,P=1;for(const v of c){const M=(m-v.x)/v.rx;if(Math.abs(M)>=1)continue;const T=v.pine?(1-Math.abs(M))*v.ry*1.5:Math.sqrt(1-M*M)*v.ry,w=v.cy+T*(v.pine?1:.85);w>g&&(g=w,P=v.tone)}g>.25&&(g+=.02*(Math.sin(m*41.3+l)+Math.sin(m*67.1+1.3)));const S=Nn(m)-u,x=e+p(m)*n;t.push(m*n,x-.4*n,S*n),t.push(m*n,x+g*n,S*n),o.push(0,1),r.push(P,P),d++}for(let m=0;m<d-1;m++){const g=f+m*2;i.push(g,g+2,g+1,g+1,g+2,g+3)}}const s=new Ie;return s.setAttribute("position",new se(t,3)),s.setAttribute("aTop",new se(o,1)),s.setAttribute("aTone",new se(r,1)),s.setIndex(i),s}function Kr({look:n,size:e,groundY:a}){const t=Ft("forest").albedo,o=y.useMemo(()=>{const i={uLeaves:{value:t},uDappleScale:{value:3.1*e}};return{bark:new te({vertexShader:Dr,fragmentShader:Ar,defines:{DAPPLE:""},uniforms:{...it(n,e),...i,uBark:{value:Y("#5a4a3c")},uBarkDark:{value:Y("#2c241e")},uMoss:{value:Y("#5d7a2e")},uSize:{value:e},uGroundY:{value:a}}}),fern:new te({vertexShader:In,fragmentShader:Cr,side:zt,defines:{DAPPLE:""},uniforms:{...it(n,e,.8),...i,uDark:{value:Y("#1d3311")},uLight:{value:Y("#5c8a2a")}}}),shaft:new te({vertexShader:_r,fragmentShader:Rr,transparent:!0,depthWrite:!1,blending:kt,uniforms:{uColor:{value:Y("#fff3cf")},uOpacity:{value:.11}}})}},[n,e,a,t]),r=y.useMemo(()=>({bark:Vr(e,a),fern:Br(e,a),shaft:Hr(e,a,St(n.key.dir))}),[e,a,n]);return y.useEffect(()=>()=>{for(const i of Object.values(o))i.dispose()},[o]),y.useEffect(()=>()=>{for(const i of Object.values(r))i.dispose()},[r]),_.jsxs(_.Fragment,{children:[_.jsx("mesh",{geometry:r.bark,material:o.bark}),_.jsx("mesh",{geometry:r.fern,material:o.fern}),_.jsx("mesh",{geometry:r.shaft,material:o.shaft,renderOrder:2,frustumCulled:!1,userData:{noAO:!0}})]})}function qr({look:n,size:e,groundY:a,shore:t,bare:o=0}){const r=y.useMemo(()=>({grass:new te({vertexShader:Pr,fragmentShader:Er,side:zt,uniforms:{...it(n,e,.7),uTime:{value:0},uSize:{value:e},uBare:{value:0},uRoot:{value:Y("#5e7f2e")},uTipCol:{value:Y("#a9c561")}}}),water:new te({vertexShader:Mr,fragmentShader:br,transparent:!0,uniforms:{...Fn(n),uKeyDir:{value:St(n.key.dir)},uKeyCol:{value:Y(n.key.color,n.key.intensity/Math.PI)},uHaze:{value:Y(n.sky.horizon)},uHazeNear:{value:n.haze.near*e},uHazeFar:{value:n.haze.far*e},uDeep:{value:Y("#27403f")},uTreeRefl:{value:Y("#56684f")},uTime:{value:0},uSize:{value:e},uLevel:{value:Lt},uShore:{value:t}}}),treeline:new te({vertexShader:Sr,fragmentShader:Tr,side:zt,uniforms:{...it(n,e),uTree:{value:Y("#2d4529")},uTreeLit:{value:Y("#7e9a52")}}})}),[n,e,t]),i=y.useMemo(()=>{const s=(t+.6)*e,l=-14.8*e,u=new bn(34*e,s-l);return u.rotateX(-Math.PI/2),u.translate(0,a+Lt*e,(s+l)/2),{grass:Gr(e,a,t),water:u,treeline:Wr(e,a)}},[e,a,t]);return y.useEffect(()=>()=>{for(const s of Object.values(r))s.dispose()},[r]),y.useEffect(()=>()=>{for(const s of Object.values(i))s.dispose()},[i]),_e(s=>{r.grass.uniforms.uTime.value=s.clock.elapsedTime,r.grass.uniforms.uBare.value=o,r.water.uniforms.uTime.value=s.clock.elapsedTime}),_.jsxs(_.Fragment,{children:[_.jsx("mesh",{geometry:i.grass,material:r.grass,frustumCulled:!1,userData:{noAO:!0}}),_.jsx("mesh",{geometry:i.treeline,material:r.treeline,frustumCulled:!1,userData:{noAO:!0}}),_.jsx("mesh",{geometry:i.water,material:r.water,userData:{noAO:!0}})]})}const Yr=18,gn=16;function Zr({look:n,size:e,shadows:a}){const t=n.key.dir,o=n.rim.dir,r=2.4*e/Math.hypot(t[0],t[1],t[2]),i=2.4*e/Math.hypot(o[0],o[1],o[2]),s=e*1.4;return _.jsxs(_.Fragment,{children:[_.jsx("hemisphereLight",{args:[n.hemi.sky,n.hemi.ground,n.hemi.intensity]}),_.jsx("ambientLight",{intensity:n.ambient}),_.jsx("directionalLight",{position:[t[0]*r,t[1]*r,t[2]*r],color:n.key.color,intensity:n.key.intensity,castShadow:a,"shadow-mapSize":[1024,1024],"shadow-bias":-.006,"shadow-normalBias":e*.02,"shadow-camera-left":-s,"shadow-camera-right":s,"shadow-camera-top":s,"shadow-camera-bottom":-s,"shadow-camera-near":e*.2,"shadow-camera-far":e*6}),_.jsx("directionalLight",{position:[o[0]*i,o[1]*i,o[2]*i],color:n.rim.color,intensity:n.rim.intensity})]})}function $r({scene:n,look:e,wades:a,size:t,groundY:o,height:r,footprint:i,shadows:s,blob:l,lite:u=!1,bare:c=0}){const p=$(D=>D.gl),f=$(D=>D.scene),d=y.useRef(null),m=Ft(n),g=Pt[n],P=g==="canopy"?Ft("forest").albedo:null,S=n==="volcanic"||n==="alien"?Zo[n]:null,x=a?Ko(o,r,t):o,v=a?Ho:Vt;y.useEffect(()=>{const D=f.environment,A=f.environmentRotation.clone();return f.environment=Da(p,e),()=>{f.environment=D,f.environmentRotation.copy(A)}},[p,f,e]);const M=y.useMemo(()=>{const D=P?{uLeaves:{value:P},uDappleScale:{value:3.1*t}}:{};return{sky:new te({vertexShader:pr,fragmentShader:vr,side:Aa,depthWrite:!1,defines:P?{CANOPY:""}:{},uniforms:{...Fn(e),uLeaves:{value:P},uGap:{value:Y("#eef4d2",1.3)}}}),ground:new te({vertexShader:gr,fragmentShader:xr,defines:{...g==="canopy"?{DAPPLE:""}:{},...g==="lake"?{LAKE:""}:{},...S?{GLOW:""}:{}},uniforms:{...it(e,t,.6),...D,uGlowCol:{value:new ye(...S??[0,0,0])},uTime:{value:0},uAlbedo:{value:m.albedo},uNormal:{value:m.normal},uMean:{value:m.mean},uTint:{value:Y(e.ground.tint)},uTile:{value:e.ground.tile*t},uSize:{value:t},uShore:{value:v},uMud:{value:Y("#4a3c2a")}}}),motes:new te({vertexShader:yr,fragmentShader:wr,transparent:!0,depthWrite:!1,blending:kt,uniforms:{uTime:{value:0},uPx:{value:900},uSize:{value:e.motes.size*t},uInner:{value:e.ground.inner*t*1.4},uOuter:{value:e.ground.outer*t},uColor:{value:Y(e.motes.color)},uOpacity:{value:e.motes.opacity}}})}},[e,t,m,P,g,S,v]),T=y.useMemo(()=>({sky:new _a(Yr*t,48,24),ground:g==="lake"?un(gn*t,x,60,160):un(gn*t,x),motes:e.motes.count>0?Or(t,x,e.motes.count):null}),[t,x,e,g]);y.useEffect(()=>()=>{for(const D of Object.values(M))D.dispose()},[M]),y.useEffect(()=>()=>{var D;T.sky.dispose(),T.ground.dispose(),(D=T.motes)==null||D.dispose()},[T]);const w=y.useMemo(()=>new X,[]);return _e(D=>{const A=d.current;if(!A)return;const E=D.camera.position,b=Math.atan2(E.x,E.z);A.rotation.y=b,f.environmentRotation.set(0,b,0),M.motes.uniforms.uTime.value=D.clock.elapsedTime,M.ground.uniforms.uTime.value=D.clock.elapsedTime;const R=D.camera;D.gl.getDrawingBufferSize(w);const L=Math.tan(En.degToRad(R.fov)/2);M.motes.uniforms.uPx.value=w.y/(2*L)}),_.jsxs(_.Fragment,{children:[_.jsx("color",{attach:"background",args:[e.sky.horizon]}),_.jsxs("group",{ref:d,children:[_.jsx(Zr,{look:e,size:t,shadows:s}),_.jsx("mesh",{geometry:T.sky,material:M.sky,renderOrder:1,frustumCulled:!1,userData:{noAO:!0}}),_.jsx("mesh",{geometry:T.ground,material:M.ground}),g==="canopy"&&_.jsx(Kr,{look:e,size:t,groundY:x}),g==="lake"&&_.jsx(qr,{look:e,size:t,groundY:x,shore:v,bare:c}),_.jsx(Ur,{scene:n,look:e,size:t,groundY:x,shore:v,lite:u}),T.motes&&_.jsx("points",{geometry:T.motes,material:M.motes,frustumCulled:!1,userData:{noAO:!0}})]}),s&&!a&&_.jsxs("mesh",{position:[0,o+t*.0015,0],rotation:[-Math.PI/2,0,0],receiveShadow:!0,renderOrder:1,userData:{noAO:!0},children:[_.jsx("planeGeometry",{args:[t*3.2,t*3.2]}),_.jsx("shadowMaterial",{transparent:!0,opacity:.5,depthWrite:!1})]}),l&&!a&&_.jsxs("mesh",{position:[0,o+t*.003,0],rotation:[-Math.PI/2,0,0],scale:[i[0]*1.3,i[1]*1.3,1],renderOrder:1,userData:{noAO:!0},children:[_.jsx("planeGeometry",{args:[1,1]}),_.jsx("meshBasicMaterial",{color:0,alphaMap:mr(),transparent:!0,opacity:.62,depthWrite:!1})]})]})}const ot={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ye{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xr=new wt(-1,1,1,-1,0,1);class Qr extends Ie{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const Jr=new Qr;class Et{constructor(e){this._mesh=new Sn(Jr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Vn extends Ye{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof te?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=De.clone(e.uniforms),this.material=new te({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Et(this.material)}render(e,a,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xn extends Ye{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,t){const o=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let i,s;this.inverse?(i=0,s=1):(i=1,s=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),r.buffers.stencil.setFunc(o.ALWAYS,i,4294967295),r.buffers.stencil.setClear(s),r.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(o.EQUAL,1,4294967295),r.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),r.buffers.stencil.setLocked(!0)}}class es extends Ye{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ts{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const t=e.getSize(new X);this._width=t.width,this._height=t.height,a=new Ae(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qe}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vn(ot),this.copyPass.material.blending=Ce,this.clock=new Ra}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let t=!1;for(let o=0,r=this.passes.length;o<r;o++){const i=this.passes[o];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),i.needsSwap){if(t){const s=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}xn!==void 0&&(i instanceof xn?t=!0:i instanceof es&&(t=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new X);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const t=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(t,o),this.renderTarget2.setSize(t,o);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(t,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ns extends Ye{constructor(e,a,t=null,o=null,r=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=t,this.clearColor=o,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,a,t){const o=e.autoClear;e.autoClear=!1;let r,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=o}}const gt={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new X},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ke},cameraProjectionMatrixInverse:{value:new Ke},cameraWorldMatrix:{value:new Ke},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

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
		}`};function as(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),a=os(e),t=a.length,o=new Uint8Array(t*4);for(let i=0;i<t;++i){const s=a[i],l=2*Math.PI*s/t,u=new F(Math.cos(l),Math.sin(l),0).normalize();o[i*4]=(u.x*.5+.5)*255,o[i*4+1]=(u.y*.5+.5)*255,o[i*4+2]=127,o[i*4+3]=255}const r=new Tt(o,e,e);return r.wrapS=st,r.wrapT=st,r.needsUpdate=!0,r}function os(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),a=e*e,t=Array(a).fill(0);let o=Math.floor(e/2),r=e-1;for(let i=1;i<=a;){if(o===-1&&r===e?(r=e-2,o=0):(r===e&&(r=0),o<0&&(o=e-1)),t[o*e+r]!==0){r-=2,o++;continue}else t[o*e+r]=i++;r++,o--}return t}const yt={defines:{SAMPLES:16,SAMPLE_VECTORS:Bn(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new X},cameraProjectionMatrixInverse:{value:new Ke},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Bn(n,e,a){const t=rs(n,e,a);let o="vec3[SAMPLES](";for(let r=0;r<n;r++){const i=t[r];o+=`vec3(${i.x}, ${i.y}, ${i.z})${r<n-1?",":")"}`}return o}function rs(n,e,a){const t=[];for(let o=0;o<n;o++){const r=2*Math.PI*e*o/n,i=Math.pow(o/(n-1),a);t.push(new F(Math.cos(r),Math.sin(r),i))}return t}class ss{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let a=0;a<256;a++)this.p[a]=Math.floor(e.random()*256);this.perm=[];for(let a=0;a<512;a++)this.perm[a]=this.p[a&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,a,t){return e[0]*a+e[1]*t}dot3(e,a,t,o){return e[0]*a+e[1]*t+e[2]*o}dot4(e,a,t,o,r){return e[0]*a+e[1]*t+e[2]*o+e[3]*r}noise(e,a){let t,o,r;const i=.5*(Math.sqrt(3)-1),s=(e+a)*i,l=Math.floor(e+s),u=Math.floor(a+s),c=(3-Math.sqrt(3))/6,p=(l+u)*c,f=l-p,d=u-p,m=e-f,g=a-d;let P,S;m>g?(P=1,S=0):(P=0,S=1);const x=m-P+c,v=g-S+c,M=m-1+2*c,T=g-1+2*c,w=l&255,D=u&255,A=this.perm[w+this.perm[D]]%12,E=this.perm[w+P+this.perm[D+S]]%12,b=this.perm[w+1+this.perm[D+1]]%12;let R=.5-m*m-g*g;R<0?t=0:(R*=R,t=R*R*this.dot(this.grad3[A],m,g));let L=.5-x*x-v*v;L<0?o=0:(L*=L,o=L*L*this.dot(this.grad3[E],x,v));let O=.5-M*M-T*T;return O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[b],M,T)),70*(t+o+r)}noise3d(e,a,t){let o,r,i,s;const u=(e+a+t)*.3333333333333333,c=Math.floor(e+u),p=Math.floor(a+u),f=Math.floor(t+u),d=1/6,m=(c+p+f)*d,g=c-m,P=p-m,S=f-m,x=e-g,v=a-P,M=t-S;let T,w,D,A,E,b;x>=v?v>=M?(T=1,w=0,D=0,A=1,E=1,b=0):x>=M?(T=1,w=0,D=0,A=1,E=0,b=1):(T=0,w=0,D=1,A=1,E=0,b=1):v<M?(T=0,w=0,D=1,A=0,E=1,b=1):x<M?(T=0,w=1,D=0,A=0,E=1,b=1):(T=0,w=1,D=0,A=1,E=1,b=0);const R=x-T+d,L=v-w+d,O=M-D+d,j=x-A+2*d,G=v-E+2*d,W=M-b+2*d,B=x-1+3*d,V=v-1+3*d,H=M-1+3*d,Z=c&255,q=p&255,re=f&255,ae=this.perm[Z+this.perm[q+this.perm[re]]]%12,me=this.perm[Z+T+this.perm[q+w+this.perm[re+D]]]%12,pe=this.perm[Z+A+this.perm[q+E+this.perm[re+b]]]%12,ve=this.perm[Z+1+this.perm[q+1+this.perm[re+1]]]%12;let ie=.6-x*x-v*v-M*M;ie<0?o=0:(ie*=ie,o=ie*ie*this.dot3(this.grad3[ae],x,v,M));let fe=.6-R*R-L*L-O*O;fe<0?r=0:(fe*=fe,r=fe*fe*this.dot3(this.grad3[me],R,L,O));let he=.6-j*j-G*G-W*W;he<0?i=0:(he*=he,i=he*he*this.dot3(this.grad3[pe],j,G,W));let de=.6-B*B-V*V-H*H;return de<0?s=0:(de*=de,s=de*de*this.dot3(this.grad3[ve],B,V,H)),32*(o+r+i+s)}noise4d(e,a,t,o){const r=this.grad4,i=this.simplex,s=this.perm,l=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,p,f,d,m;const g=(e+a+t+o)*l,P=Math.floor(e+g),S=Math.floor(a+g),x=Math.floor(t+g),v=Math.floor(o+g),M=(P+S+x+v)*u,T=P-M,w=S-M,D=x-M,A=v-M,E=e-T,b=a-w,R=t-D,L=o-A,O=E>b?32:0,j=E>R?16:0,G=b>R?8:0,W=E>L?4:0,B=b>L?2:0,V=R>L?1:0,H=O+j+G+W+B+V,Z=i[H][0]>=3?1:0,q=i[H][1]>=3?1:0,re=i[H][2]>=3?1:0,ae=i[H][3]>=3?1:0,me=i[H][0]>=2?1:0,pe=i[H][1]>=2?1:0,ve=i[H][2]>=2?1:0,ie=i[H][3]>=2?1:0,fe=i[H][0]>=1?1:0,he=i[H][1]>=1?1:0,de=i[H][2]>=1?1:0,le=i[H][3]>=1?1:0,J=E-Z+u,we=b-q+u,Oe=R-re+u,Ve=L-ae+u,Be=E-me+2*u,ge=b-pe+2*u,Me=R-ve+2*u,ze=L-ie+2*u,U=E-fe+3*u,k=b-he+3*u,ee=R-de+3*u,ne=L-le+3*u,K=E-1+4*u,ce=b-1+4*u,be=R-1+4*u,Ne=L-1+4*u,Se=P&255,He=S&255,Ge=x&255,Ue=v&255,Ct=s[Se+s[He+s[Ge+s[Ue]]]]%32,Dt=s[Se+Z+s[He+q+s[Ge+re+s[Ue+ae]]]]%32,ct=s[Se+me+s[He+pe+s[Ge+ve+s[Ue+ie]]]]%32,Je=s[Se+fe+s[He+he+s[Ge+de+s[Ue+le]]]]%32,h=s[Se+1+s[He+1+s[Ge+1+s[Ue+1]]]]%32;let C=.6-E*E-b*b-R*R-L*L;C<0?c=0:(C*=C,c=C*C*this.dot4(r[Ct],E,b,R,L));let z=.6-J*J-we*we-Oe*Oe-Ve*Ve;z<0?p=0:(z*=z,p=z*z*this.dot4(r[Dt],J,we,Oe,Ve));let I=.6-Be*Be-ge*ge-Me*Me-ze*ze;I<0?f=0:(I*=I,f=I*I*this.dot4(r[ct],Be,ge,Me,ze));let Q=.6-U*U-k*k-ee*ee-ne*ne;Q<0?d=0:(Q*=Q,d=Q*Q*this.dot4(r[Je],U,k,ee,ne));let ue=.6-K*K-ce*ce-be*be-Ne*Ne;return ue<0?m=0:(ue*=ue,m=ue*ue*this.dot4(r[h],K,ce,be,Ne)),27*(c+p+f+d+m)}}class xe extends Ye{constructor(e,a,t,o,r,i,s){super(),this.width=t!==void 0?t:512,this.height=o!==void 0?o:512,this.clear=!0,this.camera=a,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=as(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ae(this.width,this.height,{type:qe}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new te({defines:Object.assign({},gt.defines),uniforms:De.clone(gt.uniforms),vertexShader:gt.vertexShader,fragmentShader:gt.fragmentShader,blending:Ce,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Oa,this.normalMaterial.blending=Ce,this.pdMaterial=new te({defines:Object.assign({},yt.defines),uniforms:De.clone(yt.uniforms),vertexShader:yt.vertexShader,fragmentShader:yt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new te({defines:Object.assign({},xt.defines),uniforms:De.clone(xt.uniforms),vertexShader:xt.vertexShader,fragmentShader:xt.fragmentShader,blending:Ce}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new te({uniforms:De.clone(ot.uniforms),vertexShader:ot.vertexShader,fragmentShader:ot.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Kt,blendDst:ht,blendEquation:ft,blendSrcAlpha:Wt,blendDstAlpha:ht,blendEquationAlpha:ft}),this.blendMaterial=new te({uniforms:De.clone(Rt.uniforms),vertexShader:Rt.vertexShader,fragmentShader:Rt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:za,blendSrc:Kt,blendDst:ht,blendEquation:ft,blendSrcAlpha:Wt,blendDstAlpha:ht,blendEquationAlpha:ft}),this.fsQuad=new Et(null),this.originalClearColor=new ye,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),i!==void 0&&this.updateGtaoMaterial(i),s!==void 0&&this.updatePdMaterial(s)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,a){e!==void 0?(this.depthTexture=e,this.normalTexture=a,this._renderGBuffer=!1):(this.depthTexture=new Na,this.depthTexture.format=Ua,this.depthTexture.type=La,this.normalRenderTarget=new Ae(this.width,this.height,{minFilter:qt,magFilter:qt,type:qe,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const t=this.normalTexture?1:0,o=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=t,this.gtaoMaterial.defines.DEPTH_SWIZZLING=o,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=t,this.pdMaterial.defines.DEPTH_SWIZZLING=o,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let a=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,a=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,a=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,a=!0),a&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Bn(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,a,t){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case xe.OUTPUT.Off:break;case xe.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case xe.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case xe.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case xe.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:a);break;case xe.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case xe.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=Ce,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:a);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,a,t,o,r){e.getClearColor(this.originalClearColor);const i=e.getClearAlpha(),s=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,o!=null&&(e.setClearColor(o),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=a,this.fsQuad.render(e),e.autoClear=s,e.setClearColor(this.originalClearColor),e.setClearAlpha(i)}renderOverride(e,a,t,o,r){e.getClearColor(this.originalClearColor);const i=e.getClearAlpha(),s=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,o=a.clearColor||o,r=a.clearAlpha||r,o!=null&&(e.setClearColor(o),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=a,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=s,e.setClearColor(this.originalClearColor),e.setClearAlpha(i)}setSize(e,a){this.width=e,this.height=a,this.gtaoRenderTarget.setSize(e,a),this.normalRenderTarget.setSize(e,a),this.pdRenderTarget.setSize(e,a),this.gtaoMaterial.uniforms.resolution.value.set(e,a),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,a),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(t){a.set(t,t.visible),(t.isPoints||t.isLine)&&(t.visible=!1)})}restoreVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(t){const o=a.get(t);t.visible=o}),a.clear()}generateNoise(e=64){const a=new ss,t=e*e*4,o=new Uint8Array(t);for(let i=0;i<e;i++)for(let s=0;s<e;s++){const l=i,u=s;o[(i*e+s)*4]=(a.noise(l,u)*.5+.5)*255,o[(i*e+s)*4+1]=(a.noise(l+e,u)*.5+.5)*255,o[(i*e+s)*4+2]=(a.noise(l,u+e)*.5+.5)*255,o[(i*e+s)*4+3]=(a.noise(l+e,u+e)*.5+.5)*255}const r=new Tt(o,e,e,jt,Fa);return r.wrapS=st,r.wrapT=st,r.needsUpdate=!0,r}}xe.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const is={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xe extends Ye{constructor(e,a,t,o){super(),this.strength=a!==void 0?a:1,this.radius=t,this.threshold=o,this.resolution=e!==void 0?new X(e.x,e.y):new X(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new Ae(r,i,{type:qe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const f=new Ae(r,i,{type:qe});f.texture.name="UnrealBloomPass.h"+p,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ae(r,i,{type:qe});d.texture.name="UnrealBloomPass.v"+p,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),i=Math.round(i/2)}const s=is;this.highPassUniforms=De.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new te({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new X(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=ot;this.copyUniforms=De.clone(c.uniforms),this.blendMaterial=new te({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:kt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new ja,this.fsQuad=new Et(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,a){let t=Math.round(e/2),o=Math.round(a/2);this.renderTargetBright.setSize(t,o);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(t,o),this.renderTargetsVertical[r].setSize(t,o),this.separableBlurMaterials[r].uniforms.invSize.value=new X(1/t,1/o),t=Math.round(t/2),o=Math.round(o/2)}render(e,a,t,o,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=t.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let s=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xe.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xe.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),s=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=i}getSeperableBlurMaterial(e){const a=[];for(let t=0;t<e;t++)a.push(.39894*Math.exp(-.5*t*t/(e*e))/e);return new te({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new X(.5,.5)},direction:{value:new X(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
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
				}`})}}Xe.BlurDirectionX=new X(1,0);Xe.BlurDirectionY=new X(0,1);const ls={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class cs extends Ye{constructor(){super();const e=ls;this.uniforms=De.clone(e.uniforms),this.material=new Cn({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Et(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ka.getTransfer(this._outputColorSpace)===Ia&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Va?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ka&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class us extends xe{overrideVisibility(){super.overrideVisibility(),this.scene.traverse(e=>{const a=e.material,t=Array.isArray(a)?a.some(o=>o.transparent):!!(a!=null&&a.transparent);(e.userData.noAO||t)&&(e.visible=!1)})}}const fs=`
precision highp float;
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,hs=`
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
}`;function ds(n,e,a,t,o,r){const i=new Ae(1,1,{type:qe,samples:4}),s=new ts(n,i),l=[new ns(e,a)];if(t==="full"){const d=new us(e,a,1,1);d.updateGtaoMaterial({radius:r*.16,distanceExponent:1.4,thickness:r*.12,scale:1,samples:12}),d.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),d.blendIntensity=.85,l.push(d)}const{strength:u,radius:c,threshold:p}=o.bloom;l.push(new Xe(new X(1,1),u,c,p)),l.push(new cs);const f=new Cn({vertexShader:fs,fragmentShader:hs,uniforms:{tDiffuse:{value:null},uShadows:{value:new F(...o.grade.shadows)},uHighlights:{value:new F(...o.grade.highlights)},uSaturation:{value:o.grade.saturation},uContrast:{value:o.grade.contrast}},depthTest:!1,depthWrite:!1});l.push(new Vn(f));for(const d of l)s.addPass(d);return{composer:s,passes:l}}function ms({level:n,look:e,size:a,onReady:t}){const o=$(d=>d.gl),r=$(d=>d.scene),i=$(d=>d.camera),s=$(d=>d.size.width),l=$(d=>d.size.height),u=$(d=>d.viewport.dpr),c=y.useMemo(()=>ds(o,r,i,n,e,a),[o,r,i,n,e,a]),[p,f]=y.useState(!1);return y.useLayoutEffect(()=>{c.composer.setPixelRatio(u),c.composer.setSize(s,l)},[c,s,l,u]),y.useLayoutEffect(()=>{const d=o.compile;return o.compile=(m,g,P)=>{const S=o.getRenderTarget(),x=o.getActiveCubeFace(),v=o.getActiveMipmapLevel();o.setRenderTarget(c.composer.readBuffer);try{return d.call(o,m,g,P)}finally{o.setRenderTarget(S,x,v)}},()=>{o.compile=d}},[o,c]),y.useEffect(()=>{let d=!0;f(!1),t(!1);const{composer:m}=c,g=()=>{const S=Mt(o);m.renderToScreen=!1;try{m.render(0)}finally{m.renderToScreen=!0,o.setRenderTarget(null)}return qa(o),Mt(o)-S},P=requestAnimationFrame(async()=>{for(let S=0;d&&S<6&&g()!==0;S++)await Tn(o);d&&(f(!0),t(!0))});return()=>{d=!1,cancelAnimationFrame(P)}},[c,o]),y.useEffect(()=>()=>{for(const d of c.passes)d.dispose();c.composer.dispose()},[c]),_e((d,m)=>{p&&c.composer.render(m)},1),null}function ps(){return"default"}const vs=!1,gs=null;function xs({size:n,focus:e,view:a}){const t=$(r=>r.camera),o=$(r=>r.controls);return y.useEffect(()=>{const r=ps(),[i,s,l]=[0,0,0],u=a&&r==="default"?a.distance:1.65,c=n*u;if(r==="front")t.position.set(i+c*.2,s+c*.3,l+c*.95);else if(r==="side")t.position.set(i+c*1,s+c*.28,l+c*.16);else if(a&&r==="default"){const p=Math.cos(a.elevation);t.position.set(c*Math.sin(yn)*p,c*Math.sin(a.elevation),c*Math.cos(yn)*p)}else t.position.set(i+c*.52,s+c*.42,l+c*.78);t.near=Math.max(.02,n*.01),t.far=n*30,t.updateProjectionMatrix(),o&&(o.target.set(i,s,l),o.update())},[n,t,o,e,a]),null}const yn=Math.atan2(.52,.78);function ys({covers:n,onClearing:e}){const a=$(s=>s.camera),t=$(s=>s.gl.domElement),o=$(s=>s.invalidate),{width:r,height:i}=$(s=>s.size);return y.useLayoutEffect(()=>{const s=()=>{const u=t.getBoundingClientRect(),c=[];for(const d of n){if(!d)continue;const m=d.getBoundingClientRect();m.width>0&&m.height>0&&c.push({x:m.left-u.left,y:m.top-u.top,w:m.width,h:m.height})}const p=ko(r,i,c),f=Io(r,i,p);f?a.setViewOffset(f.fullWidth,f.fullHeight,f.x,f.y,f.width,f.height):a.clearViewOffset(),e==null||e(p),o()};s();const l=new ResizeObserver(s);for(const u of n)u&&l.observe(u);return()=>{l.disconnect(),a.clearViewOffset()}},[a,t,o,r,i,n,e]),null}function Bs({phenotype:n,skinMode:e="capsules",motion:a="stand",backdrop:t=!1,paused:o=!1,onSlow:r,onShown:i,onStatus:s,covers:l}){const u=Qn(),c=at(U=>U.gameplay.spin),p=Jn(U=>U.menuOpen),[f,d]=y.useState(!1);y.useEffect(()=>{window.__cambrianFreeze=(U=!0)=>d(!!U)},[]);const[m,g]=y.useState(!1),[P,S]=y.useState(!1),[x]=y.useState(()=>!ea()||vs),[v,M]=y.useState(x?"probing":"still"),[T,w]=y.useState(!1),[D,A]=y.useState(null),[E,b]=y.useState(!1),[R,L]=y.useState(!1),O=y.useRef(!1),j=y.useRef(r);j.current=r;const G=y.useCallback((U,k)=>{var ne;M(U);let ee=!1;U==="still"?(L(!1),k.first&&(ee=at.getState().autoLower("slow"),ee&&b(!0),(ne=j.current)==null||ne.call(j))):U==="live"&&(!t&&k.first&&k.ms>oe.smoothMs&&at.getState().autoLower("slow")&&b(!0),t&&!O.current&&k.ms<=oe.roomyMs&&at.getState().quality.furShells>0&&(O.current=!0,L(!0),g(!1))),ee||A(JSON.stringify(at.getState().quality))},[t]),W=y.useMemo(()=>{const U=n.genomeRef,k=Bo(wn(n),{covering:U.covering.type,coat:ar(U.palette)}),ee=gs??k.scene;return{scene:ee,wades:k.wades&&Pt[ee]==="lake"}},[n]),B=Yo[W.scene],V=t?"off":u.stagePost,[H,Z]=y.useState(!1),q=m&&(V==="off"||H),re=y.useRef(null),ae=y.useCallback(U=>{const k=re.current;k&&(k.style.setProperty("--vx",`${U.x+U.w/2}px`),k.style.setProperty("--vy",`${U.y+U.h/2}px`),k.style.setProperty("--vw",`${U.w*.72}px`),k.style.setProperty("--vh",`${U.h*.8}px`))},[]),me=JSON.stringify(u),pe=!q||!P||!T?"shaders":x&&(v==="probing"||D!==me)?"measuring":"ready",ve=y.useMemo(()=>({step:pe,still:v==="still",lowered:E}),[pe,v,E]),ie=y.useRef(s);ie.current=s,y.useEffect(()=>{var U;(U=ie.current)==null||U.call(ie,ve)},[ve]);const fe=f||p||o,he=fe||v!=="live",de=t||na?null:P?v==="still"?"still":null:"wait";y.useEffect(()=>{const{min:U,max:k}=n.bounds,ee=[k[0]-U[0],k[1]-U[1],k[2]-U[2]],ne={};for(const K of n.nodes)K.terminal&&K.terminal!=="none"&&(ne[K.terminal]=(ne[K.terminal]??0)+1);window.__cambrian={nodeCount:n.nodes.length,edgeCount:n.edges.length,seed:n.genomeRef.seed,symmetry:n.genomeRef.symmetry,dims:ee.map(K=>+K.toFixed(2)),maxRadius:+Math.max(...n.nodes.map(K=>K.radius)).toFixed(2),terminals:ne,covering:n.genomeRef.covering.type,skin:e,motion:a,pace:v,stage:W.scene}},[n,e,a,v,W]);const{center:le,size:J,groundY:we,height:Oe,footprint:Ve}=y.useMemo(()=>{const{min:U,max:k}=n.bounds,ee=[(U[0]+k[0])/2,(U[1]+k[1])/2,(U[2]+k[2])/2],ne=Math.max(k[0]-U[0],k[1]-U[1],k[2]-U[2],.6),K=t?.04:ne*.004,ce=k[1]-U[1],be=[k[0]-U[0],k[2]-U[2]];return{center:ee,size:ne,groundY:-ce/2-K,height:ce,footprint:be}},[n,t]),Be=y.useMemo(()=>{const U=n.nodes.filter(K=>K.terminal==="mouth"||K.terminal==="eye");if(U.length===0)return null;const k=[0,0,0];for(const K of U)for(let ce=0;ce<3;ce++)k[ce]+=K.pos[ce];const ee=[k[0]/U.length-le[0],k[1]/U.length-le[1],k[2]/U.length-le[2]];let ne=.2;for(const K of U){const ce=K.pos[0]-le[0]-ee[0],be=K.pos[1]-le[1]-ee[1],Ne=K.pos[2]-le[2]-ee[2];ne=Math.max(ne,Math.hypot(ce,be,Ne)+K.radius)}return{pt:ee,r:ne}},[n,le]),ge=J*1.65,Me=!f&&e!=="capsules",ze=Me&&a!=="stand";return _.jsxs(_.Fragment,{children:[_.jsxs(yo,{frameloop:q?he?"demand":"always":"never",gl:{preserveDrawingBuffer:!1},shadows:u.shadows,dpr:ta(u,2),camera:{position:[ge*.52,ge*.42,ge*.78],fov:42},children:[_.jsx(Ya,{}),_.jsx(Za,{onChange:w}),!m&&_.jsx($a,{onReady:()=>g(!0),timeoutMs:2e4,patient:!0}),x&&_.jsx(Fo,{pace:v,idle:fe||!q,stage:me,onPace:G}),!P&&_.jsx(ws,{onDrawn:()=>{S(!0),i==null||i()}}),ze&&v==="still"&&!fe&&_.jsx(Ms,{}),t?_.jsxs(_.Fragment,{children:[_.jsx("hemisphereLight",{args:["#cfe0ff","#2a2620",.55]}),_.jsx("ambientLight",{intensity:.22}),_.jsx("directionalLight",{position:[J*1.2,J*1.8,J*1],intensity:1.15,castShadow:u.shadows,"shadow-mapSize":[1024,1024],"shadow-bias":-4e-4}),_.jsx("directionalLight",{position:[-J*1,J*.6,-J*.8],intensity:.35,color:"#a7c0ff"}),_.jsx(Xa,{})]}):_.jsx($r,{scene:W.scene,look:B,wades:W.wades,size:J,groundY:we,height:Oe,footprint:Ve,shadows:u.shadows,blob:u.contactShadow===0,lite:u.plantLite}),V!=="off"&&_.jsx(ms,{level:V,look:B,size:J,onReady:Z},V),_.jsx("group",{position:[-le[0],-le[1],-le[2]],children:_.jsx(Ps,{phenotype:n,skinMode:e,motion:a,alive:Me,best:u.heroSkin,fur:t&&!R?0:u.furShells})}),u.contactShadow>0&&(t||!W.wades)&&_.jsx(Ro,{position:[0,we+(t?0:J*.002),0],scale:J*2.4,blur:2.2,opacity:t?.5:.62,far:J,resolution:u.contactShadow},u.contactShadow),_.jsx(_o,{makeDefault:!0,target:[0,0,0],autoRotate:!he&&c,autoRotateSpeed:.8,enableDamping:!he,enablePan:!1,minDistance:J*.7,maxDistance:J*7,maxPolarAngle:t?Math.PI:Math.PI/2-.04}),_.jsx(xs,{size:J,focus:Be,view:t?null:B.camera}),l&&l.length>0&&_.jsx(ys,{covers:l,onClearing:ae})]},"creature-canvas"),!t&&_.jsx("div",{ref:re,className:"stage-vignette",style:{"--edge":B.vignette}}),de==="wait"&&_.jsx("p",{className:"stage-says",children:"Preparing…"}),de==="still"&&_.jsx("p",{className:"stage-says",children:"Drawing is slow on this machine, so the creature holds still. Drag to turn it."})]})}function ws({onDrawn:n}){const e=y.useRef(!1);return _e(()=>{e.current||(e.current=!0,n())}),null}function Ms(){const n=$(e=>e.invalidate);return y.useEffect(()=>{let e=0,a=0;const t=()=>{const o=performance.now();n(),e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>{a=window.setTimeout(t,Math.max(250,(performance.now()-o)*2))})})};return t(),()=>{cancelAnimationFrame(e),clearTimeout(a)}},[n]),null}function bs(n){return Ut(n)}const Ss=.6,Ts=.3;function Ps({phenotype:n,skinMode:e,motion:a,alive:t,best:o,fur:r}){const i=y.useMemo(()=>t?Qa(n):null,[n,t]),s=y.useMemo(()=>wn(n),[n]),l=bs(s);_e((f,d)=>{if(!i)return;const m=a==="run"?s.sprint:a==="walk"?s.speed*Ss:l?.25:0;to(i,{dt:Math.min(d,Ts),speed:m,cruise:s.speed,sleep:0,eat:0,swim:l,turn:0,idle:a==="stand"?1:0})});const[u,c]=y.useState(null),p=!t||u===n;return y.useEffect(()=>{if(!t)return;let f=null;const d=setTimeout(()=>{e!=="hybrid"?c(n):f=Ja(n,{quality:o,carved:!1,rigged:!0},()=>c(n))},150);return()=>{clearTimeout(d),f==null||f()}},[n,t,o,e]),_.jsx(eo,{phenotype:n,skinMode:e,rig:i,carved:!i,quality:p?o:"low",fur:r})}export{Un as B,yo as C,Fo as F,ks as L,Os as M,_o as O,Vs as P,Is as R,gs as S,Rs as W,Bs as a,js as b,ko as c,sr as d,an as e,Fs as f,Us as g,Ls as h,Ns as i,zs as j,ws as k,$r as l,Yo as m,ms as n,Ro as o,rr as p,ys as q,dr as r,bs as s};
