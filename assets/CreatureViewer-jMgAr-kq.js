import{r as x,B as aa,b as xe,dZ as ia,d_ as sa,j as y,Q as oa,z as na,a3 as ra,$ as $e,bF as Nt,a0 as la,d$ as ca}from"./index-BmC_9jzk.js";import{i as K,y as he,P as Ft,z as Ot,A as ua,C as de,S as H,u as Me,_ as fa,G as ha,H as Lt,q as at,B as we,e as it,F as X,J as ot,L as gt,N as ht,R as qe,O as da,d as kt,T as Y,V as L,x as ma,M as va,w as pa,Q as ga,b as He,U as nt,D as dt,X as Mt,j as jt,Y as xa,Z as Ma,$ as wa,a0 as fe,a1 as Ce,a2 as ue,a3 as ya,a4 as Sa,a5 as Qe,a6 as Xe,a7 as wt,a8 as yt,a9 as Ta,aa as ba,ab as Pa,ac as Ca,ad as St,ae as Da,g as Ea,af as It,ag as Aa,ah as Ra,ai as _a,aj as Ua,ak as za,al as Na,am as Fa,an as Oa,ao as La,K as ka,k as ja,W as Ia,ap as Va,a as Ga,aq as Ba,m as Ha,t as Wa,ar as qa}from"./plantLook-B_msCWN8.js";import{C as Ka,O as Za}from"./OrbitControls-Dml8UWn6.js";import{s as $a,S as Qa}from"./StudioEnvironment-BPtuGx2h.js";import{p as Xa,r as Ya,d as Ja,c as ei,l as ti}from"./rockShape-xlhjZ-nX.js";const ai={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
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
  `},ii={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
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
  `},si=x.forwardRef(({scale:t=10,frames:e=1/0,opacity:a=1,width:i=1,height:s=1,blur:o=1,near:n=0,far:r=10,resolution:l=512,smooth:c=!0,color:u="#000000",depthWrite:h=!1,renderOrder:f,...p},d)=>{const M=x.useRef(null),C=K(N=>N.scene),D=K(N=>N.gl),m=x.useRef(null);i=i*(Array.isArray(t)?t[0]:t||1),s=s*(Array.isArray(t)?t[1]:t||1);const[v,g,w,S,T,P,b]=x.useMemo(()=>{const N=new he(l,l),k=new he(l,l);k.texture.generateMipmaps=N.texture.generateMipmaps=!1;const B=new Ft(i,s).rotateX(Math.PI/2),V=new Ot(B),j=new ua;j.depthTest=j.depthWrite=!1,j.onBeforeCompile=Q=>{Q.uniforms={...Q.uniforms,ucolor:{value:new de(u)}},Q.fragmentShader=Q.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),Q.fragmentShader=Q.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};const O=new H(ai),W=new H(ii);return W.depthTest=O.depthTest=!1,[N,B,j,V,O,W,k]},[l,i,s,t,u]),E=N=>{S.visible=!0,S.material=T,T.uniforms.tDiffuse.value=v.texture,T.uniforms.h.value=N*1/256,D.setRenderTarget(b),D.render(S,m.current),S.material=P,P.uniforms.tDiffuse.value=b.texture,P.uniforms.v.value=N*1/256,D.setRenderTarget(v),D.render(S,m.current),S.visible=!1};let A=0,U,_;return Me(()=>{m.current&&(e===1/0||A<e)&&(A++,U=C.background,_=C.overrideMaterial,M.current.visible=!1,C.background=null,C.overrideMaterial=w,D.setRenderTarget(v),D.render(C,m.current),E(o),c&&E(o*.4),D.setRenderTarget(null),M.current.visible=!0,C.overrideMaterial=_,C.background=U)}),x.useImperativeHandle(d,()=>M.current,[]),x.createElement("group",fa({"rotation-x":Math.PI/2},p,{ref:M}),x.createElement("mesh",{renderOrder:f,geometry:g,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},x.createElement("meshBasicMaterial",{transparent:!0,map:v.texture,opacity:a,depthWrite:h})),x.createElement("orthographicCamera",{ref:m,args:[-i/2,i/2,s/2,-s/2,n,r]}))}),Zs=42;function oi(t){if(t.length===0)return 0;const e=[...t].sort((i,s)=>i-s),a=e.length>>1;return e.length%2?e[a]:(e[a-1]+e[a])/2}const $={slowMs:100,smoothMs:33,probes:2,sureMs:1e3,roomyMs:12,settleMs:300,calmRun:5,calmMs:50,calmWaitMs:3e3,gapMs:250,gapRun:3,restMs:1e4,retryMs:1e4,retryMaxMs:3e5};function ni(t){if(t.length===0)return"probing";const e=Math.min(...t);return e<=$.smoothMs?"live":t.length<$.probes&&e<=$.sureMs?"probing":e<=$.slowMs?"live":"still"}function ri(t){return{pace:"probing",stage:t,primed:!1,costs:[],first:!0,cost:0,slowRun:0,restUntil:0,retryAt:0,retryMs:$.retryMs}}function li(t,e){switch(e.type){case"primed":return t.pace==="probing"&&!t.primed?{...t,primed:!0}:t;case"timed":{if(t.pace!=="probing")return t;const a=[...t.costs,e.ms],i=ni(a);if(i==="probing")return{...t,costs:a};const s={...t,pace:i,costs:[],first:!1,cost:Math.min(...a),slowRun:0};return i==="live"?{...s,restUntil:e.now+$.restMs,retryMs:$.retryMs}:{...s,retryAt:e.now+t.retryMs,retryMs:Math.min(t.retryMs*2,$.retryMaxMs)}}case"frame":{if(t.pace!=="live")return t;const a=e.hidden||e.now<t.restUntil||e.dt<=$.gapMs?0:t.slowRun+1;return a>=$.gapRun?{...t,pace:"probing",costs:[],slowRun:0}:a===t.slowRun?t:{...t,slowRun:a}}case"stage":return e.stage===t.stage?t:t.pace==="live"?{...t,stage:e.stage}:{...t,stage:e.stage,pace:"probing",primed:!1,costs:[],retryMs:$.retryMs};case"retry":return t.pace==="still"&&e.now>=t.retryAt?{...t,pace:"probing",costs:[]}:t}}const ci=new Uint8Array(4);function $s({run:t,skipMs:e=600,ms:a=2e3,onDone:i}){const s=x.useRef(null),o=x.useRef(i);return o.current=i,x.useEffect(()=>{s.current=t?{from:performance.now()+e,last:0,dts:[]}:null},[t,e]),Me(()=>{const n=s.current;if(!n)return;const r=performance.now();if(document.hidden){s.current={from:r+e,last:0,dts:[]};return}r>=n.from&&n.last>0&&n.dts.push(r-n.last),n.last=r;const l=r-n.from;l>=a&&(n.dts.length>=3||l>=a*4)&&(s.current=null,o.current(n.dts.length?oi(n.dts):l))}),null}function ui({pace:t,idle:e,stage:a,onPace:i}){const s=K(u=>u.get),o=K(u=>u.invalidate),n=x.useRef(0),r=x.useRef(null);r.current||(r.current=ri(a));const l=x.useRef(i);l.current=i;const c=x.useCallback(u=>{const h=r.current,f=r.current=li(h,u);f.pace!==h.pace&&l.current(f.pace,{first:h.first,ms:f.cost})},[]);return Me((u,h)=>{n.current++,e||c({type:"frame",dt:h*1e3,now:performance.now(),hidden:document.hidden})}),x.useEffect(()=>c({type:"stage",stage:a}),[a,c]),x.useEffect(()=>{if(e||t!=="probing")return;let u=!0,h=0,f=0;const p=n.current,d=()=>{let m=0;try{const v=s();if(ha(v.gl)>0){Lt(v.gl).then(()=>{u&&(o(),C())});return}const g=at(v.gl),w=performance.now();v.advance(w,!1);const S=v.gl.getContext();if(S.readPixels(0,0,1,1,S.RGBA,S.UNSIGNED_BYTE,ci),m=performance.now()-w,at(v.gl)>g){C();return}}catch{}c({type:"timed",ms:m,now:performance.now()}),u&&r.current.pace==="probing"&&C()},M=()=>{let m=0,v=0;const g=performance.now(),w=S=>{u&&(v=m>0&&S-m<$.calmMs?v+1:0,m=S,v>=$.calmRun||S-g>$.calmWaitMs?d():h=requestAnimationFrame(w))};h=requestAnimationFrame(w)},C=()=>f=window.setTimeout(M,$.settleMs),D=()=>{u&&(n.current>p?(c({type:"primed"}),h=requestAnimationFrame(C)):h=requestAnimationFrame(D))};return r.current.primed?C():(o(),h=requestAnimationFrame(D)),()=>{u=!1,cancelAnimationFrame(h),clearTimeout(f)}},[t,e,a,s,o,c]),x.useEffect(()=>{if(e||t!=="still")return;let u=0;const h=f=>{u=window.setTimeout(()=>{if(document.hidden)return h(5e3);c({type:"retry",now:performance.now()}),r.current.pace==="still"&&h(50)},f)};return h(Math.max(0,r.current.retryAt-performance.now())),()=>clearTimeout(u)},[t,e,c]),null}const fi=.92;function hi(t,e){const[a,i]=[Math.sin(t.bearing),Math.cos(t.bearing)],[s,o]=[Math.sin(t.elevation),Math.cos(t.elevation)],n=fi*Math.tan(t.fov*Math.PI/360),r=n*t.aspect;let l=t.distance;for(let c=0;c<8;c++){const u=(c&1?.5:-.5)*e[0],h=(c&2?.5:-.5)*e[1],f=(c&4?.5:-.5)*e[2],p=(u*a+f*i)*o+h*s,d=h*o-(u*a+f*i)*s,M=u*i-f*a;l=Math.max(l,p+Math.max(Math.abs(d)/n,Math.abs(M)/r))}return l}function mt(t){return t.habitat==="water"||t.locomotion==="swim"}const rt={forest:"canopy",jungle:"canopy",taiga:"canopy",meadow:"lake",marsh:"lake",savanna:"open",tundra:"open",ice:"open",desert:"open",volcanic:"open",alien:"open"},Vt={forest:"wood",meadow:"meadow",jungle:"jungle",taiga:"taiga",marsh:"marsh",savanna:"savanna",tundra:"tundra",ice:"ice",desert:"desert",volcanic:"volcanic",alien:"alien"},di={fur:["taiga","tundra","ice","forest"],feathers:["savanna","meadow","tundra"],scales:["desert","savanna","jungle"],plates:["volcanic","desert","tundra"],chitin:["jungle","forest","desert"],slime:["marsh","jungle"],skin:["forest","jungle","savanna","meadow"],crystal:["alien"]};function mi(t,e){if(!e)return mt(t)?{scene:"meadow",wades:!0}:{scene:t.habitat==="land"&&!t.flies&&!t.glides?"forest":"meadow",wades:!1};if(mt(t))return{scene:t.habitat==="water"?"meadow":"marsh",wades:!0};if(t.flies)return{scene:"meadow",wades:!1};if(t.glides)return{scene:"jungle",wades:!1};if(t.habitat==="amphibious")return{scene:"marsh",wades:!1};const a=di[e.covering];let i=a[0],s=1/0;for(const o of a){const n=aa[Vt[o]],r=Math.hypot((n>>16&255)/255-e.coat[0],(n>>8&255)/255-e.coat[1],(n&255)/255-e.coat[2]);r<s-.02&&(s=r,i=o)}return{scene:i,wades:!1}}function Qs(t){if(t.plan==="coil"||t.plan==="spire"||t.plan==="bladder"||t.glow>.35)return"alien";const a=t.leaf.count===0&&t.crown.fill<.05;return a&&t.bark.light<.12?"volcanic":t.plan==="cactus"||a&&t.thorns.density>.4?"desert":t.plan==="conifer"?"taiga":t.plan==="palm"||t.plan==="vine"?"jungle":t.plan==="reed"||ia(t.plan)?"marsh":t.plan==="fern"||t.plan==="fungus"?"forest":t.crown.shape==="umbrella"?"savanna":t.leaf.shape==="broad"&&t.leaf.length>1.2?"jungle":t.deciduous&&t.stem.height<1.2?"tundra":"meadow"}const xt=-2.5,vi=.6,vt=-.06,pi=.24,gi=.15;function xi(t,e,a){return t+gi*e-vt*a}const Mi={forest:{sky:{zenith:"#1f2e1b",horizon:"#7b9772",below:"#3b4630",glow:"#b9cf8e",glowAt:[.3,-1],glowTight:2,glowFall:3},haze:{near:2.2,far:12},ground:{tint:"#ffffff",inner:1.3,outer:3.6,dim:.5,tile:1.7},key:{dir:[-.3,1.7,.55],color:"#fff2d8",intensity:2},rim:{dir:[.7,.8,-1],color:"#c4e0b0",intensity:1.3},hemi:{sky:"#a9c896",ground:"#4b4226",intensity:.6},ambient:.12,camera:{elevation:.24,distance:1.38},motes:{count:70,color:"#f2ecbe",size:.006,opacity:.32},bloom:{strength:.3,radius:.45,threshold:.92},grade:{shadows:[.94,1.02,1],highlights:[1.04,1.02,.94],saturation:1,contrast:1.05},vignette:.45},meadow:{sky:{zenith:"#4a82c4",horizon:"#9dbfe0",below:"#7d8b6a",glow:"#ffe6bd",glowAt:[-1,-.25],glowTight:3,glowFall:2.5,bright:1.5},haze:{near:4,far:28},ground:{tint:"#ffffff",inner:2.2,outer:7,dim:.8,tile:1.4},key:{dir:[-.62,.62,.62],color:"#fff0da",intensity:2.1},rim:{dir:[.8,.7,-1],color:"#d2e4ff",intensity:1.2},hemi:{sky:"#bcd6f2",ground:"#5c6c3a",intensity:.62},ambient:.14,camera:{elevation:.24,distance:1.38},motes:{count:26,color:"#fff8dc",size:.005,opacity:.22},bloom:{strength:.26,radius:.4,threshold:.94},grade:{shadows:[.96,1,1.04],highlights:[1.03,1.01,.96],saturation:1.02,contrast:1.03},vignette:.32}};function ce(t,e){return{sky:{...t.sky,...e.sky},haze:{...t.haze,...e.haze},ground:{...t.ground,...e.ground},key:{...t.key,...e.key},rim:{...t.rim,...e.rim},hemi:{...t.hemi,...e.hemi},ambient:e.ambient??t.ambient,camera:t.camera,motes:{...t.motes,...e.motes},bloom:{...t.bloom,...e.bloom},grade:{...t.grade,...e.grade},vignette:e.vignette??t.vignette}}const{forest:ct,meadow:ge}=Mi,Tt={forest:ct,meadow:ge,jungle:ce(ct,{sky:{zenith:"#101c12",horizon:"#4d6b45",below:"#22301c",glow:"#9fbf6a"},haze:{near:1.6,far:9},ground:{dim:.42},key:{color:"#ffeccc",intensity:1.7},hemi:{sky:"#7fa36c",ground:"#2c2a16",intensity:.5},motes:{count:110,color:"#d8e8a0",opacity:.28},grade:{saturation:1.08,contrast:1.08},vignette:.55}),taiga:ce(ct,{sky:{zenith:"#2a3340",horizon:"#8a9aa0",below:"#3a4036",glow:"#d8dcc8"},haze:{near:2.4,far:13},key:{color:"#f4ecdc",intensity:1.8},rim:{color:"#c8d8e8"},hemi:{sky:"#b0bcc4",ground:"#4a3a26"},motes:{count:40,color:"#eef0e8"},grade:{shadows:[.94,.99,1.05],saturation:.9}}),marsh:ce(ge,{sky:{zenith:"#5e6f78",horizon:"#aab4a8",below:"#5c6448",glow:"#e8e0c0",bright:1.2},haze:{near:2.5,far:16},key:{color:"#f4ecd8",intensity:1.7},hemi:{sky:"#b8c4bc",ground:"#4c5430"},motes:{count:60,color:"#f0f0e0",size:.006,opacity:.2},grade:{saturation:.88}}),savanna:ce(ge,{sky:{zenith:"#5a8ac0",horizon:"#e8d4a8",below:"#9a8050",glow:"#ffd890",glowAt:[-1,-.2],glowTight:2.5,bright:1.6},haze:{near:5,far:28},key:{dir:[-.75,.5,.55],color:"#ffe2b0",intensity:2.3},rim:{color:"#ffe0c0"},hemi:{sky:"#d0dcec",ground:"#8a6a38"},motes:{count:30,color:"#f8e4a8"},grade:{highlights:[1.06,1,.9],saturation:1.05}}),tundra:ce(ge,{sky:{zenith:"#5d7896",horizon:"#c3ccd0",below:"#77786a",glow:"#f2e4c8",glowAt:[-1,-.3],bright:1.4},haze:{near:4,far:26},ground:{dim:.75,tile:1.5},key:{dir:[-.7,.45,.6],color:"#ffe6c8",intensity:2},rim:{color:"#d4e2f4"},hemi:{sky:"#c8d4e0",ground:"#6a6650"},motes:{count:20},grade:{saturation:.85}}),ice:ce(ge,{sky:{zenith:"#3f6fae",horizon:"#cfe0f0",below:"#b8c8d8",glow:"#fff4e0",bright:1.7},haze:{near:5,far:30},key:{color:"#fff6ea",intensity:2.2},rim:{color:"#c4dcff",intensity:1.4},hemi:{sky:"#d4e4f8",ground:"#a8b8cc",intensity:.75},motes:{count:50,color:"#ffffff",size:.004,opacity:.35},bloom:{strength:.32,threshold:.88},grade:{shadows:[.92,.98,1.08],highlights:[1.02,1.02,1],saturation:.9,contrast:1.04}}),desert:ce(ge,{sky:{zenith:"#4f86c2",horizon:"#e6d6b8",below:"#b89a70",glow:"#fff0d0",glowAt:[-.6,-1],bright:1.7},haze:{near:4,far:24},key:{dir:[-.4,1.2,.5],color:"#fff4e0",intensity:2.5},rim:{color:"#ffe8c8",intensity:1},hemi:{sky:"#d8e0ec",ground:"#a07a4c",intensity:.7},motes:{count:30,color:"#f0dcb0"},grade:{highlights:[1.05,1.01,.93],contrast:1.06},vignette:.3}),volcanic:ce(ge,{sky:{zenith:"#2a2628",horizon:"#6a5a52",below:"#2a2220",glow:"#ff7a3a",glowAt:[.5,-1],glowTight:2,glowFall:3,bright:1},haze:{near:2.5,far:14},ground:{dim:.5,tile:2.6},key:{dir:[-.3,1.4,.5],color:"#ffd8b8",intensity:1.6},rim:{color:"#ff8a50",intensity:1.6},hemi:{sky:"#7a6e6a",ground:"#5a2a18",intensity:.55},motes:{count:80,color:"#ff9a50",size:.005,opacity:.5},bloom:{strength:.4,threshold:.8},grade:{shadows:[1,.96,.94],highlights:[1.06,.98,.9],saturation:.9,contrast:1.1},vignette:.5}),alien:ce(ge,{sky:{zenith:"#1c1430",horizon:"#5a4a78",below:"#2a2038",glow:"#9ae8d0",glowTight:2.5,bright:1},haze:{near:2.2,far:12},ground:{tile:2.6},key:{dir:[-.3,1.5,.6],color:"#e8dcff",intensity:1.5},rim:{color:"#7af0d8",intensity:1.6},hemi:{sky:"#8a7ab0",ground:"#2a4a44",intensity:.6},motes:{count:90,color:"#a8ffe0",size:.006,opacity:.45},bloom:{strength:.45,threshold:.82},grade:{shadows:[1,.95,1.08],highlights:[1,1.04,1.02],saturation:1.05,contrast:1.08},vignette:.5})},wi={volcanic:[.8,.13,.02],alien:[.16,.6,.48]},yi={forest:28,meadow:40,jungle:16,taiga:60,marsh:40,savanna:40,tundra:22,ice:40,desert:26,volcanic:30,alien:34};function Si(t,e,a,i,s,o){const n=(f,p,d)=>f+(p-f)*d,r=(f,p,d)=>Math.min(1,Math.max(0,(d-f)/(p-f))),l=a-.5,c={r:0,g:0,b:0,h:0,glow:0},u=(f,p)=>{c.r=n(c.r,f[0],p),c.g=n(c.g,f[1],p),c.b=n(c.b,f[2],p)},h=(f,p)=>1-r(0,p,Math.abs(f-.5));switch(t){case"jungle":{if(u([30+l*14,26+l*12,16+l*8],1),u([38+a*30,62+a*34,22+a*10],r(.42,.7,e)),s.h>0&&s.keep<.5){const f=[[70,52,26],[58,64,28],[84,60,30],[46,40,22],[76,72,34]][s.hue];u(f,Math.min(1,s.h*3)),c.h+=s.h*.15}break}case"taiga":{u([92+l*30,54+l*18,30+l*10],1);const f=r(.5,.72,e)*.85;u([84+a*30,96+a*30,62+a*14],f),s.h>0&&s.keep<.7&&u([66,38,22],Math.min(1,s.h*2)*.7),c.h+=a*.1;break}case"marsh":{u([46+e*24+l*20,66+e*26+l*24,34+l*10],1),u([36,34,24],r(.6,.75,i)*.8),u([132,124,66],r(.68,.85,e)*.5);break}case"savanna":{u([172+l*30,144+l*26,78+l*14],1),u([122,124,62],r(.55,.8,e)*.6),u([150,84,50],r(.66,.8,i)*.7),c.h+=a*.12;break}case"tundra":{if(u([96+l*24,94+l*22,66+l*14],1),u([150,150,124],r(.5,.8,o(2))*.45),u([120,72,48],r(.62,.85,o(1))*.35),s.h>0&&s.keep<.4){const f=104+s.hue*12;u([f,f,f-6],Math.min(1,s.h*4)),c.h+=s.h*.4}break}case"ice":{const f=r(.35,.65,e);u([228+l*16,234+l*14,244+l*8],1),u([176,200,234],(1-f)*.55),c.h+=e*.6+a*.08;break}case"desert":{const f=.5+.5*Math.sin((i*2+e*3)*Math.PI*2);u([204+l*18,164+l*16,112+l*12],1),u([176,136,92],(1-f)*.35),c.h+=f*.18,s.h>0&&s.keep<.18&&(u([132+s.hue*8,98,70],Math.min(1,s.h*4)),c.h+=s.h*.3);break}case"volcanic":{const f=r(.6,.78,e);u([20+l*16,18+l*14,17+l*12],1),u([92+l*20,88+l*18,84+l*16],f);const p=h(o(2),.026)*(1-f)*r(.56,.7,o(1));u([90,22,8],p),c.glow=p,c.h+=(1-f)*a*.5-p*.4;break}case"alien":{u([52+l*20,36+l*16,64+l*22],1),u([30,58,60],r(.55,.8,e)*.6);const f=h(o(2),.024)*r(.5,.66,o(0)),p=s.h>0&&s.keep<.1?Math.min(1,s.h*3):0,d=Math.max(f,p);u([90,220,190],d*.6),c.glow=d,c.h+=a*.15+p*.2;break}}return c}function Ti(t,e=256,a=5){const i=e,s=xe(a),o=[4,8,16,32,64].map(m=>({p:m,v:Float32Array.from({length:m*m},()=>s())})),n=(m,v,g)=>{const w=m/i*g.p,S=v/i*g.p,T=Math.floor(w),P=Math.floor(S),b=(w-T)*(w-T)*(3-2*(w-T)),E=(S-P)*(S-P)*(3-2*(S-P)),A=(N,k)=>g.v[(k%g.p+g.p)%g.p*g.p+(N%g.p+g.p)%g.p],U=A(T,P)+(A(T+1,P)-A(T,P))*b,_=A(T,P+1)+(A(T+1,P+1)-A(T,P+1))*b;return U+(_-U)*E},r=yi[t],l=t==="forest"||t==="jungle"||t==="taiga",c=[[108,78,46],[124,90,52],[92,64,40],[78,56,36],[116,96,60]],u=[[236,232,214],[238,204,90],[196,170,220]],h=Array.from({length:r*r},()=>({x:s(),y:s(),turn:s()*Math.PI,len:.3+s()*.3,wide:.14+s()*.12,hue:Math.floor(s()*5),keep:s()})),f=(m,v)=>{const g=m/i*r,w=v/i*r,S=Math.floor(g),T=Math.floor(w);let P=0,b=0,E=1;for(let A=-1;A<=1;A++)for(let U=-1;U<=1;U++){const _=h[((T+A)%r+r)%r*r+((S+U)%r+r)%r],N=g-(S+U+_.x),k=w-(T+A+_.y),B=(N*Math.cos(_.turn)+k*Math.sin(_.turn))/_.len,V=(-N*Math.sin(_.turn)+k*Math.cos(_.turn))/_.wide,j=l?B*B+V*V:(N*N+k*k)/.012;j<1&&1-j>P&&(P=1-j,b=_.hue,E=_.keep)}return{h:P,hue:b,keep:E}},p=new Uint8Array(i*i*4),d=new Float32Array(i*i),M=new Float32Array(i*i);for(let m=0;m<i;m++)for(let v=0;v<i;v++){const g=m*i+v,w=n(v,m,o[0])*.6+n(v,m,o[1])*.4,S=n(v,m,o[3])*.5+n(v,m,o[4])*.5,T=n(v,m,o[2]);let P,b,E,A=T*.4+S*.25;if(t==="forest"){const _=Math.min(1,Math.max(0,(w-.36)*3.2));P=54+(S-.5)*18,b=42+(S-.5)*16,E=30+(S-.5)*12;const N=70+S*52,k=92+S*54,B=34+S*18;P+=(N-P)*_,b+=(k-b)*_,E+=(B-E)*_,A+=_*S*.35;const V=f(v,m);if(V.h>0&&V.keep<.12+(1-_)*.55){const j=c[V.hue],O=Math.min(1,V.h*3),W=V.h>.9?.82:1;P+=(j[0]*W-P)*O,b+=(j[1]*W-b)*O,E+=(j[2]*W-E)*O,A+=V.h*.12}}else if(t!=="meadow"){const _=Si(t,w,S,T,f(v,m),N=>n(v,m,o[N]));P=_.r,b=_.g,E=_.b,A+=_.h,M[g]=_.glow}else{const _=w;P=62+_*40+(S-.5)*26,b=92+_*34+(S-.5)*30,E=34+_*10+(S-.5)*12;const N=Math.max(0,T-.62)*2.2;P+=(150-P)*N*.5,b+=(140-b)*N*.5,E+=(76-E)*N*.5;const k=f(v,m);if(k.h>0&&k.hue<3&&k.keep<.3&&T>.5){const B=u[k.hue],V=Math.min(1,k.h*2.5);P+=(B[0]-P)*V,b+=(B[1]-b)*V,E+=(B[2]-E)*V}}d[g]=A,p[g*4]=Math.round(Math.min(255,Math.max(0,P))),p[g*4+1]=Math.round(Math.min(255,Math.max(0,b))),p[g*4+2]=Math.round(Math.min(255,Math.max(0,E)));const U=n(v,m,o[1])*.55+n(v,m,o[2])*.45;p[g*4+3]=rt[t]==="canopy"?Math.round(U*255):Math.round((1-Math.min(1,M[g]))*255)}const C=new Uint8Array(i*i*4),D=i/40;for(let m=0;m<i;m++)for(let v=0;v<i;v++){const g=d[m*i+(v+1)%i]-d[m*i+(v+i-1)%i],w=d[(m+1)%i*i+v]-d[(m+i-1)%i*i+v],S=-g*D,T=-w*D,P=Math.hypot(S,T,1),b=(m*i+v)*4;C[b]=Math.round((S/P*.5+.5)*255),C[b+1]=Math.round((T/P*.5+.5)*255),C[b+2]=Math.round((1/P*.5+.5)*255),C[b+3]=255}return{size:i,albedo:p,normal:C}}function bi(t=23,e=2.4){const a=xe(t),i=[],s=[{count:4,near:e,far:e+3,r:[.16,.3]},{count:9,near:e+3,far:9.5,r:[.2,.42]},{count:14,near:9.5,far:15,r:[.25,.55]}];for(const o of s){let n=0;for(let r=0;n<o.count&&r<600;r++){const l=Math.PI+(a()*2-1)*2,c=o.near+a()*(o.far-o.near),u=Math.sin(l)*c,h=Math.cos(l)*c,f=o.r[0]+a()*(o.r[1]-o.r[0]);if(i.some(d=>Math.hypot(d.x-u,d.z-h)<(d.r+f)*4))continue;const p=a()*.08;i.push({x:u,z:h,r:f,lean:p,leanTo:a()*Math.PI*2,seed:a()*1e6}),n++}}return i}function Pi(t=31,e=1.1){const a=xe(t),i=[];for(let s=0;i.length<22&&s<800;s++){const o=Math.PI+(a()*2-1)*2.05,n=e+a()*a()*5,r=Math.sin(o)*n,l=Math.cos(o)*n,c=.32+a()*.4+n*.04;i.some(u=>Math.hypot(u.x-r,u.z-l)<(u.scale+c)*.7)||i.push({x:r,z:l,scale:c,turn:a()*Math.PI*2,seed:a()*1e6})}return i}function Gt(t,e=xt){return e+.35*Math.sin(.55*t+1.7)+.2*Math.sin(1.3*t)}function Bt(t){return-10.5+.8*Math.sin(.21*t+.4)}const Ci={forest:[],meadow:[],jungle:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:6,near:1.6,far:6,tall:[1,1.6]},{kind:"under",count:26,near:1,far:5,tall:[.5,.9]}],taiga:[{kind:"pine",count:14,near:2.8,far:13,tall:[5,9]},{kind:"under",count:12,near:1,far:5,tall:[.35,.6]},{kind:"rock",count:4,near:1.4,far:6,tall:[.25,.5]}],marsh:[{kind:"under",count:30,near:.9,far:5.5,tall:[.6,1.1]},{kind:"bush",count:4,near:2,far:8,tall:[.9,1.4]}],savanna:[{kind:"tree",count:3,near:4,far:12,tall:[5,7]},{kind:"bush",count:3,near:2.5,far:9,tall:[.9,1.3]},{kind:"under",count:40,near:1,far:6,tall:[.6,1.1]},{kind:"rock",count:2,near:2,far:8,tall:[.3,.6]}],tundra:[{kind:"under",count:24,near:1,far:6,tall:[.25,.45]},{kind:"rock",count:12,near:1.2,far:9,tall:[.2,.7]}],ice:[{kind:"pine",count:3,near:8,far:13,tall:[5,7]},{kind:"rock",count:8,near:1.6,far:10,tall:[.25,.9]}],desert:[{kind:"under",count:7,near:1.4,far:7,tall:[.5,1.2]},{kind:"bush",count:1,near:3,far:8,tall:[.8,1.1]},{kind:"rock",count:14,near:1.2,far:10,tall:[.2,.8]}],volcanic:[{kind:"pine",count:4,near:3,far:12,tall:[4,6]},{kind:"under",count:6,near:1.2,far:5,tall:[.3,.5]},{kind:"rock",count:22,near:1.2,far:11,tall:[.2,1]}],alien:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:8,near:1.6,far:7,tall:[1,1.6]},{kind:"under",count:24,near:1,far:5,tall:[.5,1]}]};function Di(t,e=xt,a=41){const i=xe(a),s=[],o=rt[t]==="lake";for(const n of Ci[t]){let r=0;for(let l=0;r<n.count&&l<900;l++){const c=Math.PI+(i()*2-1)*2,u=i(),h=n.near+u*(n.far-n.near),f=Math.sin(c)*h,p=Math.cos(c)*h,[d,M]=n.tall,C=d+(M-d)*(.5*u+.5*i()),D=i(),m=i()*Math.PI*2,v=p<Gt(f,e)&&p>Bt(f);if(o&&n.kind!=="under"&&v)continue;const g=n.kind==="tree"||n.kind==="pine"?.5:.35;s.some(w=>Math.hypot(w.x-f,w.z-p)<(w.scale+C)*g*.5)||(s.push({kind:n.kind,x:f,z:p,scale:C,turn:m,pick:D}),r++)}}return s}function Ye(t,e,a){const i=t[e].filter(s=>s.grounds.includes(a));return i.length>0?i:t[e].filter(s=>s.grounds.length===0)}function Ei(t){const e=(t.hueA%1+1)%1,a=Math.min(1,t.sat),i=Math.min(1,Math.max(0,t.light)),s=o=>{const n=(o+e*12)%12,r=a*Math.min(i,1-i);return i-r*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}const bt=new Map;let Pe=null;function pt(t){const e=bt.get(t);if(e)return e;const a=Ti(t,256),i=(l,c)=>{const u=new ot(l,a.size,a.size,gt);return u.wrapS=u.wrapT=qe,u.magFilter=ht,u.minFilter=da,u.generateMipmaps=!0,u.anisotropy=4,c&&(u.colorSpace=kt),u.needsUpdate=!0,u};let s=0;const o=a.size*a.size,n=l=>Math.pow(l/255,2.2);for(let l=0;l<o;l++){const c=a.albedo.subarray(l*4,l*4+3);s+=(n(c[0])+n(c[1])+n(c[2]))/3}const r={albedo:i(a.albedo,!0),normal:i(a.normal,!1),mean:s/o};return bt.set(t,r),r}function Ai(){if(Pe)return Pe;const t=64,e=new Uint8Array(t*t*4);for(let a=0;a<t;a++)for(let i=0;i<t;i++){const s=Math.hypot((i+.5)/t-.5,(a+.5)/t-.5)*2,o=Math.round(255*Math.pow(Math.max(0,1-s),1.6));e.set([o,o,o,255],(a*t+i)*4)}return Pe=new ot(e,t,t,gt),Pe.magFilter=ht,Pe.minFilter=ht,Pe.needsUpdate=!0,Pe}function F(t,e=1){return new de(t).multiplyScalar(e)}function st(t){return new L(t[0],t[1],t[2]).normalize()}function Ht(t){return new Y(t.sky.glowAt[0],t.sky.glowAt[1]).normalize()}function Ke(t,e,a=1){const i=(t.hemi.intensity+t.ambient)/Math.PI;return{uKeyDir:{value:st(t.key.dir)},uKeyCol:{value:F(t.key.color,t.key.intensity/Math.PI)},uRimDir:{value:st(t.rim.dir)},uRimCol:{value:F(t.rim.color,t.rim.intensity/Math.PI*a)},uSkyCol:{value:F(t.hemi.sky,i)},uGndCol:{value:F(t.hemi.ground,i)},uHaze:{value:F(t.sky.horizon)},uHazeNear:{value:t.haze.near*e},uHazeFar:{value:t.haze.far*e},uGlow:{value:F(t.sky.glow)},uGlowAt:{value:Ht(t)},uGlowTight:{value:t.sky.glowTight},uInner:{value:t.ground.inner*e},uOuter:{value:t.ground.outer*e},uDim:{value:t.ground.dim}}}function Wt(t){const e=t.sky.bright??1;return{uZenith:{value:F(t.sky.zenith,e)},uHorizon:{value:F(t.sky.horizon,e)},uBelow:{value:F(t.sky.below,e)},uGlow:{value:F(t.sky.glow,e)},uGlowAt:{value:Ht(t)},uGlowTight:{value:t.sky.glowTight},uGlowFall:{value:t.sky.glowFall}}}const Ue="transpose(mat3(modelMatrix)) * cameraPosition",Ze=`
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
`,qt=`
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
  return -${pi.toFixed(3)} * lake + min(hills, 1.3);
}
`,Kt=`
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
`,me=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,Ri=`
varying vec3 vDir;
void main() {
  vDir = position - ${Ue};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,_i=`
${Kt}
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
  ${me}
  #ifdef TONE_MAPPING
  // (drawn straight to the screen: a dark gradient bands in eight bits without a little
  // noise)
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor.rgb += (grain - 0.5) / 255.0;
  #endif
}`,Ui=`
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
#ifdef LAKE
uniform float uSize;
varying float vH;
${qt}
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
  vCam = ${Ue};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,zi=`
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform vec3 uTint;
uniform float uTile;
uniform float uMean;
${Ze}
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
  ${me}
}`,Ni=`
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
}`,Fi=`
uniform vec3 uColor;
uniform float uOpacity;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.25, 0.0, dot(c, c)) * vA * uOpacity;
  gl_FragColor = vec4(uColor, a);
  ${me}
}`,Oi=`
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vPos = position;
  vCam = ${Ue};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Li=`
${Kt}
${qt}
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
  ${me}
}`,ki=`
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
  vCam = ${Ue};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,ji=`
${Ze}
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
  ${me}
}`,Ii=`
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
  vCam = ${Ue};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,Vi=`
${Ze}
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
  ${me}
}`,Zt=`
attribute float aTip;
varying float vTip;
varying vec3 vPos;
varying vec3 vNrm;
varying vec3 vCam;
void main() {
  vTip = aTip;
  vPos = position;
  vNrm = normal;
  vCam = ${Ue};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Gi=`
${Ze}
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
  ${me}
}`,Bi=Zt,Hi=`
${Ze}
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
  ${me}
}`,Wi=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,qi=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float across = exp(-pow((vUv.x - 0.5) * 3.4, 2.0) * 2.0);
  float along = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
  gl_FragColor = vec4(uColor, across * along * uOpacity);
  ${me}
}`;function Pt(t,e,a=28,i=72){const s=[0,e,0],o=[0,1,0];for(let l=1;l<=a;l++){const c=t*Math.pow(l/a,2);for(let u=0;u<i;u++){const h=u/i*Math.PI*2;s.push(Math.cos(h)*c,e,Math.sin(h)*c),o.push(0,1,0)}}const n=[];for(let l=0;l<i;l++)n.push(0,1+(l+1)%i,1+l);for(let l=1;l<a;l++)for(let c=0;c<i;c++){const u=1+(l-1)*i+c,h=1+(l-1)*i+(c+1)%i,f=1+l*i+c,p=1+l*i+(c+1)%i;n.push(u,h,f,h,p,f)}const r=new we;return r.setAttribute("position",new X(s,3)),r.setAttribute("normal",new X(o,3)),r.setIndex(n),r}function Ki(t,e,a){const i=new Float32Array(a*3),s=new Float32Array(a*4);let o=49723809;const n=()=>{o=o+1831565813|0;let l=Math.imul(o^o>>>15,1|o);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296};for(let l=0;l<a;l++){const c=Math.PI+(n()*2-1)*2,u=t*(.35+n()*1.8),h=t*(.04+n()*n()*.9);i.set([Math.sin(c)*u,e+h,Math.cos(c)*u],l*3);const f=t*(.05+n()*.12);s.set([n()*100,.15+n()*.35,f,.4+n()*.6],l*4)}const r=new we;return r.setAttribute("position",new it(i,3)),r.setAttribute("aSeed",new it(s,4)),r}const Zi=7;let Ct=null;const $i={taiga:"#5a5a54",savanna:"#7a5a40",tundra:"#6e6c66",ice:"#b8cce0",desert:"#8a6448",volcanic:"#1c1a18"},Dt=3;function Et(t,e,a){const i=t.onBeforeCompile.bind(t),s=t.customProgramCacheKey.bind(t),o={uHazeCol:{value:F(e.sky.horizon)},uHazeNear:{value:e.haze.near*a},uHazeFar:{value:e.haze.far*a}};return t.onBeforeCompile=(n,r)=>{i(n,r),Object.assign(n.uniforms,o),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vHzW;`).replace("#include <project_vertex>",`#include <project_vertex>
        {
          vec4 hz = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            hz = instanceMatrix * hz;
          #endif
          vHzW = (modelMatrix * hz).xyz;
        }`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vHzW;
        uniform vec3 uHazeCol;
        uniform float uHazeNear;
        uniform float uHazeFar;`).replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = mix(gl_FragColor.rgb, uHazeCol,
          smoothstep(uHazeNear, uHazeFar, length(vHzW.xz)));
        #include <tonemapping_fragment>`)},t.customProgramCacheKey=()=>`${s()}|stage-haze`,t}function Qi({scene:t,look:e,size:a,groundY:i,shore:s,lite:o}){const n=Vt[t],r=x.useMemo(()=>Di(t,s),[t,s]),l=x.useMemo(()=>{Ct??(Ct=sa(Zi));const c=Ct,h=["tree","pine","bush","under"].filter(v=>r.some(g=>g.kind===v)),f={tree:h.includes("tree")?Ye(c,"tree",n):[],pine:h.includes("pine")?Ye(c,"pine",n):[],bush:h.includes("bush")?Ye(c,"bush",n):[],under:h.includes("under")?Ye(c,"under",n):[]},p=Xa(f,h),d=Et(ma({lite:o,sway:.6}),e,a),M=[];for(const v of h){const g=p[v];g.forEach((w,S)=>{const T=w.meshes.near;T.computeBoundingBox();const P=T.boundingBox;M.push({key:`${v}-${S}`,geometry:T,material:d,height:Math.max(.001,P.max.y-P.min.y),props:r.filter(b=>b.kind===v&&Math.min(g.length-1,Math.floor(b.pick*g.length))===S)})})}const C=r.filter(v=>v.kind==="rock");let D=null;const m=[];if(C.length>0){D=Et(new va({color:$i[t]??"#6a6660",roughness:t==="ice"?.35:.9,flatShading:!0}),e,a);for(let v=0;v<Dt;v++){const g=Ya(31+v);m.push(g),M.push({key:`rock-${v}`,geometry:g,material:D,height:.6,props:C.filter(w=>Math.floor(w.pick*Dt)===v)})}}return{looks:p,plantMat:d,rockMat:D,rockGeos:m,meshes:M}},[r,n,t,e,a,o]);return x.useEffect(()=>()=>{var c;Ja(l.looks),l.plantMat.dispose(),(c=l.rockMat)==null||c.dispose();for(const u of l.rockGeos)u.dispose()},[l]),y.jsx(y.Fragment,{children:l.meshes.filter(c=>c.props.length>0).map(c=>y.jsx(es,{mesh:c,size:a,groundY:i},c.key))})}const Xi=new He,At=new ga,Rt=new L,_t=new L,Yi=new L(0,1,0),Ji=new de(1,0,0);function es({mesh:t,size:e,groundY:a}){const i=x.useMemo(()=>{const s=new pa(t.geometry,t.material,t.props.length);return t.props.forEach((o,n)=>{const r=o.scale*e/t.height,l=t.key.startsWith("rock")?.12*r:0;Rt.set(o.x*e,a-l,o.z*e),At.setFromAxisAngle(Yi,o.turn),_t.set(r,r,r),s.setMatrixAt(n,Xi.compose(Rt,At,_t)),l||s.setColorAt(n,Ji)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.computeBoundingSphere(),s},[t,e,a]);return x.useEffect(()=>()=>{i.dispose()},[i]),y.jsx("primitive",{object:i})}function ts(t,e){const a=t.map(s=>s.index?s.toNonIndexed():s),i=new we;for(const s of e){const o=a[0].getAttribute(s);let n=0;for(const c of a)n+=c.getAttribute(s).count;const r=new Float32Array(n*o.itemSize);let l=0;for(const c of a){const u=c.getAttribute(s);r.set(u.array,l),l+=u.count*u.itemSize}i.setAttribute(s,new it(r,o.itemSize))}for(const s of t)s.dispose();for(const s of a)s.dispose();return i}function as(t,e){const a=[],i=n=>{const r=n.getAttribute("uv"),l=new Float32Array(r.count);for(let c=0;c<r.count;c++)l[c]=r.getX(c);n.setAttribute("aTip",new it(l,1))};for(const n of bi(23,2.4)){const r=n.r*t,l=new Mt(r*.7,r,16*t,12,12,!0);l.translate(0,16*t/2,0);const c=l.getAttribute("position");for(let u=0;u<c.count;u++){const h=c.getY(u)/t,f=1+.9*Math.pow(Math.max(0,1-h/.7),2);c.setXYZ(u,c.getX(u)*f,c.getY(u),c.getZ(u)*f)}l.rotateX(n.lean*Math.cos(n.leanTo)),l.rotateZ(n.lean*Math.sin(n.leanTo)),l.translate(n.x*t,e-.15*t,n.z*t),l.computeVertexNormals(),i(l),a.push(l)}const o=new Mt(.17*t,.21*t,2.8*t,12,1);return o.rotateZ(Math.PI/2),o.rotateY(.55),o.translate(-1.9*t,e+.11*t,-2.7*t),i(o),a.push(o),ts(a,["position","normal","aTip"])}function is(t,e){const a=[],i=[],s=[],o=new L(0,1,0),n=new L,r=new L,l=new L,c=new L,u=new L,h=(p,d,M,C)=>{const D=c.subVectors(d,p).cross(u.subVectors(M,p)).normalize();D.y<0&&D.negate();for(const m of[p,d,M])a.push(m.x,m.y,m.z);for(let m=0;m<3;m++)i.push(D.x,D.y,D.z);s.push(...C)};for(const p of Pi(31,1.1)){const d=xe(Math.floor(p.seed)),M=9+Math.floor(d()*5),C=new L(p.x*t,e,p.z*t);for(let D=0;D<M;D++){const m=p.turn+D/M*Math.PI*2+(d()-.5)*.5,v=new L(Math.sin(m),0,Math.cos(m)),g=new L().crossVectors(v,o).normalize(),w=p.scale*t*(.75+d()*.35),S=.85+d()*.3,T=(b,E)=>E.copy(C).addScaledVector(v,w*.72*b).addScaledVector(o,w*S*(.9*b-.82*b*b)),P=20;for(let b=0;b<P;b++){const E=b/P,A=(b+1)/P;T(E,n),T(A,r);const U=w*(.13*Math.pow(1-E,.7)+.012);for(const _ of[-1,1])l.copy(n).addScaledVector(g,_*U).addScaledVector(v,U*.35).addScaledVector(o,-U*.3),h(n,l,r,[E*.6,Math.min(1,E*.6+.45),A*.6])}}}const f=new we;return f.setAttribute("position",new X(a,3)),f.setAttribute("normal",new X(i,3)),f.setAttribute("aTip",new X(s,1)),f}function ss(t,e,a){const i=xe(369911),s=[],o=[],n=new L(0,0,1),r=new L().crossVectors(a,n).normalize();for(let c=0;c<5;c++){const u=new L((i()*2-1)*4*t,e+.1*t,-(2.6+i()*5)*t),h=u.clone().addScaledVector(a,6*t),f=(.35+i()*.6)*t,p=[u.clone().addScaledVector(r,-f/2),u.clone().addScaledVector(r,f/2),h.clone().addScaledVector(r,-f),h.clone().addScaledVector(r,f)];for(const d of[0,1,2,1,3,2])s.push(p[d].x,p[d].y,p[d].z),o.push(d%2,d<2?0:1)}const l=new we;return l.setAttribute("position",new X(s,3)),l.setAttribute("uv",new X(o,2)),l}function os(t,e,a){const i=xe(27221),s=[],o=[],n=[],r=[],l=1.34;for(let u=0;u<7e3;u++){const h=.26+6.5*Math.pow(i(),1.6),f=i()*Math.PI*2,p=Math.sin(f)*h,d=Math.cos(f)*h;if(d<Gt(p,a)+.15||Math.hypot(p,d-l)<.7)continue;const M=1+1.6*jt.smoothstep(h,.6,3),C=(.02+.03*i())*M*(d>.3?.45:1),D=p*.7+d*.5+i(),m=.75+.45*i();for(let v=0;v<4;v++){const g=i()*Math.PI*2,w=(p+Math.cos(g)*.05*i())*t,S=(d+Math.sin(g)*.05*i())*t,T=C*(.7+.5*i())*t,P=.45*T,b=.0045*t*(.8+.4*i()),E=-Math.sin(g)*b,A=Math.cos(g)*b;s.push(w-E,e,S-A,w+E,e,S+A),s.push(w+Math.cos(g)*P,e+T,S+Math.sin(g)*P),o.push(0,0,1),n.push(D,D,D),r.push(m,m,m)}}const c=new we;return c.setAttribute("position",new X(s,3)),c.setAttribute("aTip",new X(o,1)),c.setAttribute("aPhase",new X(n,1)),c.setAttribute("aShade",new X(r,1)),c}function ns(t,e){const a=xe(32485),i=[],s=[],o=[],n=[];for(let l=0;l<3;l++){const c=.7+l*1.5,u=[];for(let d=-18;d<18;d+=.3+a()*.45){const M=.25+a()*.35,C=a()<.12,D=M*(.9+a()*.3),m=.3+a()*.3;u.push({x:d,rx:C?M*.6:M,ry:D,cy:m,pine:C,tone:.6+a()*.8})}const h=d=>Math.min(c*(.12+.05*Math.sin(d*.37+1.1)),1.3),f=i.length/3;let p=0;for(let d=-18;d<=18;d+=.06){let M=.2,C=1;for(const v of u){const g=(d-v.x)/v.rx;if(Math.abs(g)>=1)continue;const w=v.pine?(1-Math.abs(g))*v.ry*1.5:Math.sqrt(1-g*g)*v.ry,S=v.cy+w*(v.pine?1:.85);S>M&&(M=S,C=v.tone)}M>.25&&(M+=.02*(Math.sin(d*41.3+l)+Math.sin(d*67.1+1.3)));const D=Bt(d)-c,m=e+h(d)*t;i.push(d*t,m-.4*t,D*t),i.push(d*t,m+M*t,D*t),s.push(0,1),o.push(C,C),p++}for(let d=0;d<p-1;d++){const M=f+d*2;n.push(M,M+2,M+1,M+1,M+2,M+3)}}const r=new we;return r.setAttribute("position",new X(i,3)),r.setAttribute("aTop",new X(s,1)),r.setAttribute("aTone",new X(o,1)),r.setIndex(n),r}function rs({look:t,size:e,groundY:a}){const i=pt("forest").albedo,s=x.useMemo(()=>{const n={uLeaves:{value:i},uDappleScale:{value:3.1*e}};return{bark:new H({vertexShader:Bi,fragmentShader:Hi,defines:{DAPPLE:""},uniforms:{...Ke(t,e),...n,uBark:{value:F("#5a4a3c")},uBarkDark:{value:F("#2c241e")},uMoss:{value:F("#5d7a2e")},uSize:{value:e},uGroundY:{value:a}}}),fern:new H({vertexShader:Zt,fragmentShader:Gi,side:dt,defines:{DAPPLE:""},uniforms:{...Ke(t,e,.8),...n,uDark:{value:F("#1d3311")},uLight:{value:F("#5c8a2a")}}}),shaft:new H({vertexShader:Wi,fragmentShader:qi,transparent:!0,depthWrite:!1,blending:nt,uniforms:{uColor:{value:F("#fff3cf")},uOpacity:{value:.11}}})}},[t,e,a,i]),o=x.useMemo(()=>({bark:as(e,a),fern:is(e,a),shaft:ss(e,a,st(t.key.dir))}),[e,a,t]);return x.useEffect(()=>()=>{for(const n of Object.values(s))n.dispose()},[s]),x.useEffect(()=>()=>{for(const n of Object.values(o))n.dispose()},[o]),y.jsxs(y.Fragment,{children:[y.jsx("mesh",{geometry:o.bark,material:s.bark}),y.jsx("mesh",{geometry:o.fern,material:s.fern}),y.jsx("mesh",{geometry:o.shaft,material:s.shaft,renderOrder:2,frustumCulled:!1,userData:{noAO:!0}})]})}function ls({look:t,size:e,groundY:a,shore:i,bare:s=0}){const o=x.useMemo(()=>({grass:new H({vertexShader:Ii,fragmentShader:Vi,side:dt,uniforms:{...Ke(t,e,.7),uTime:{value:0},uSize:{value:e},uBare:{value:0},uRoot:{value:F("#5e7f2e")},uTipCol:{value:F("#a9c561")}}}),water:new H({vertexShader:Oi,fragmentShader:Li,transparent:!0,uniforms:{...Wt(t),uKeyDir:{value:st(t.key.dir)},uKeyCol:{value:F(t.key.color,t.key.intensity/Math.PI)},uHaze:{value:F(t.sky.horizon)},uHazeNear:{value:t.haze.near*e},uHazeFar:{value:t.haze.far*e},uDeep:{value:F("#27403f")},uTreeRefl:{value:F("#56684f")},uTime:{value:0},uSize:{value:e},uLevel:{value:vt},uShore:{value:i}}}),treeline:new H({vertexShader:ki,fragmentShader:ji,side:dt,uniforms:{...Ke(t,e),uTree:{value:F("#2d4529")},uTreeLit:{value:F("#7e9a52")}}})}),[t,e,i]),n=x.useMemo(()=>{const r=(i+.6)*e,l=-14.8*e,c=new Ft(34*e,r-l);return c.rotateX(-Math.PI/2),c.translate(0,a+vt*e,(r+l)/2),{grass:os(e,a,i),water:c,treeline:ns(e,a)}},[e,a,i]);return x.useEffect(()=>()=>{for(const r of Object.values(o))r.dispose()},[o]),x.useEffect(()=>()=>{for(const r of Object.values(n))r.dispose()},[n]),Me(r=>{o.grass.uniforms.uTime.value=r.clock.elapsedTime,o.grass.uniforms.uBare.value=s,o.water.uniforms.uTime.value=r.clock.elapsedTime}),y.jsxs(y.Fragment,{children:[y.jsx("mesh",{geometry:n.grass,material:o.grass,frustumCulled:!1,userData:{noAO:!0}}),y.jsx("mesh",{geometry:n.treeline,material:o.treeline,frustumCulled:!1,userData:{noAO:!0}}),y.jsx("mesh",{geometry:n.water,material:o.water,userData:{noAO:!0}})]})}const cs=18,Ut=16;function us({look:t,size:e,shadows:a}){const i=t.key.dir,s=t.rim.dir,o=2.4*e/Math.hypot(i[0],i[1],i[2]),n=2.4*e/Math.hypot(s[0],s[1],s[2]),r=e*1.4;return y.jsxs(y.Fragment,{children:[y.jsx("hemisphereLight",{args:[t.hemi.sky,t.hemi.ground,t.hemi.intensity]}),y.jsx("ambientLight",{intensity:t.ambient}),y.jsx("directionalLight",{position:[i[0]*o,i[1]*o,i[2]*o],color:t.key.color,intensity:t.key.intensity,castShadow:a,"shadow-mapSize":[1024,1024],"shadow-bias":-.006,"shadow-normalBias":e*.02,"shadow-camera-left":-r,"shadow-camera-right":r,"shadow-camera-top":r,"shadow-camera-bottom":-r,"shadow-camera-near":e*.2,"shadow-camera-far":e*6}),y.jsx("directionalLight",{position:[s[0]*n,s[1]*n,s[2]*n],color:t.rim.color,intensity:t.rim.intensity})]})}function fs({scene:t,look:e,wades:a,size:i,groundY:s,height:o,footprint:n,shadows:r,blob:l,lite:c=!1,bare:u=0}){const h=K(T=>T.gl),f=K(T=>T.scene),p=x.useRef(null),d=pt(t),M=rt[t],C=M==="canopy"?pt("forest").albedo:null,D=t==="volcanic"||t==="alien"?wi[t]:null,m=a?xi(s,o,i):s,v=a?vi:xt;x.useEffect(()=>{const T=f.environment,P=f.environmentRotation.clone();return f.environment=$a(h,e),()=>{f.environment=T,f.environmentRotation.copy(P)}},[h,f,e]);const g=x.useMemo(()=>{const T=C?{uLeaves:{value:C},uDappleScale:{value:3.1*i}}:{};return{sky:new H({vertexShader:Ri,fragmentShader:_i,side:xa,depthWrite:!1,defines:C?{CANOPY:""}:{},uniforms:{...Wt(e),uLeaves:{value:C},uGap:{value:F("#eef4d2",1.3)}}}),ground:new H({vertexShader:Ui,fragmentShader:zi,defines:{...M==="canopy"?{DAPPLE:""}:{},...M==="lake"?{LAKE:""}:{},...D?{GLOW:""}:{}},uniforms:{...Ke(e,i,.6),...T,uGlowCol:{value:new de(...D??[0,0,0])},uTime:{value:0},uAlbedo:{value:d.albedo},uNormal:{value:d.normal},uMean:{value:d.mean},uTint:{value:F(e.ground.tint)},uTile:{value:e.ground.tile*i},uSize:{value:i},uShore:{value:v},uMud:{value:F("#4a3c2a")}}}),motes:new H({vertexShader:Ni,fragmentShader:Fi,transparent:!0,depthWrite:!1,blending:nt,uniforms:{uTime:{value:0},uPx:{value:900},uSize:{value:e.motes.size*i},uInner:{value:e.ground.inner*i*1.4},uOuter:{value:e.ground.outer*i},uColor:{value:F(e.motes.color)},uOpacity:{value:e.motes.opacity}}})}},[e,i,d,C,M,D,v]),w=x.useMemo(()=>({sky:new Ma(cs*i,48,24),ground:M==="lake"?Pt(Ut*i,m,60,160):Pt(Ut*i,m),motes:e.motes.count>0?Ki(i,m,e.motes.count):null}),[i,m,e,M]);x.useEffect(()=>()=>{for(const T of Object.values(g))T.dispose()},[g]),x.useEffect(()=>()=>{var T;w.sky.dispose(),w.ground.dispose(),(T=w.motes)==null||T.dispose()},[w]);const S=x.useMemo(()=>new Y,[]);return Me(T=>{const P=p.current;if(!P)return;const b=T.camera.position,E=Math.atan2(b.x,b.z);P.rotation.y=E,f.environmentRotation.set(0,E,0),g.motes.uniforms.uTime.value=T.clock.elapsedTime,g.ground.uniforms.uTime.value=T.clock.elapsedTime;const A=T.camera;T.gl.getDrawingBufferSize(S);const U=Math.tan(jt.degToRad(A.fov)/2);g.motes.uniforms.uPx.value=S.y/(2*U)}),y.jsxs(y.Fragment,{children:[y.jsx("color",{attach:"background",args:[e.sky.horizon]}),y.jsxs("group",{ref:p,children:[y.jsx(us,{look:e,size:i,shadows:r}),y.jsx("mesh",{geometry:w.sky,material:g.sky,renderOrder:1,frustumCulled:!1,userData:{noAO:!0}}),y.jsx("mesh",{geometry:w.ground,material:g.ground}),M==="canopy"&&y.jsx(rs,{look:e,size:i,groundY:m}),M==="lake"&&y.jsx(ls,{look:e,size:i,groundY:m,shore:v,bare:u}),y.jsx(Qi,{scene:t,look:e,size:i,groundY:m,shore:v,lite:c}),w.motes&&y.jsx("points",{geometry:w.motes,material:g.motes,frustumCulled:!1,userData:{noAO:!0}})]}),r&&!a&&y.jsxs("mesh",{position:[0,s+i*.0015,0],rotation:[-Math.PI/2,0,0],receiveShadow:!0,renderOrder:1,userData:{noAO:!0},children:[y.jsx("planeGeometry",{args:[i*3.2,i*3.2]}),y.jsx("shadowMaterial",{transparent:!0,opacity:.5,depthWrite:!1})]}),l&&!a&&y.jsxs("mesh",{position:[0,s+i*.003,0],rotation:[-Math.PI/2,0,0],scale:[n[0]*1.3,n[1]*1.3,1],renderOrder:1,userData:{noAO:!0},children:[y.jsx("planeGeometry",{args:[1,1]}),y.jsx("meshBasicMaterial",{color:0,alphaMap:Ai(),transparent:!0,opacity:.62,depthWrite:!1})]})]})}const We={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class De{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hs=new wa(-1,1,1,-1,0,1);class ds extends we{constructor(){super(),this.setAttribute("position",new X([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new X([0,2,0,0,2,0],2))}}const ms=new ds;class lt{constructor(e){this._mesh=new Ot(ms,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $t extends De{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof H?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fe.clone(e.uniforms),this.material=new H({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new lt(this.material)}render(e,a,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zt extends De{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,n,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class vs extends De{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ps{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const i=e.getSize(new Y);this._width=i.width,this._height=i.height,a=new he(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ce}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $t(We),this.copyPass.material.blending=ue,this.clock=new ya}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const n=this.passes[s];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}zt!==void 0&&(n instanceof zt?i=!0:n instanceof vs&&(i=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new Y);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gs extends De{constructor(e,a,i=null,s=null,o=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new de}render(e,a,i){const s=e.autoClear;e.autoClear=!1;let o,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=s}}const Je={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Y},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new He},cameraProjectionMatrixInverse:{value:new He},cameraWorldMatrix:{value:new He},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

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
		}`},et={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ut={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function xs(t=5){const e=Math.floor(t)%2===0?Math.floor(t)+1:Math.floor(t),a=Ms(e),i=a.length,s=new Uint8Array(i*4);for(let n=0;n<i;++n){const r=a[n],l=2*Math.PI*r/i,c=new L(Math.cos(l),Math.sin(l),0).normalize();s[n*4]=(c.x*.5+.5)*255,s[n*4+1]=(c.y*.5+.5)*255,s[n*4+2]=127,s[n*4+3]=255}const o=new ot(s,e,e);return o.wrapS=qe,o.wrapT=qe,o.needsUpdate=!0,o}function Ms(t){const e=Math.floor(t)%2===0?Math.floor(t)+1:Math.floor(t),a=e*e,i=Array(a).fill(0);let s=Math.floor(e/2),o=e-1;for(let n=1;n<=a;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),i[s*e+o]!==0){o-=2,s++;continue}else i[s*e+o]=n++;o++,s--}return i}const tt={defines:{SAMPLES:16,SAMPLE_VECTORS:Qt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Y},cameraProjectionMatrixInverse:{value:new He},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Qt(t,e,a){const i=ws(t,e,a);let s="vec3[SAMPLES](";for(let o=0;o<t;o++){const n=i[o];s+=`vec3(${n.x}, ${n.y}, ${n.z})${o<t-1?",":")"}`}return s}function ws(t,e,a){const i=[];for(let s=0;s<t;s++){const o=2*Math.PI*e*s/t,n=Math.pow(s/(t-1),a);i.push(new L(Math.cos(o),Math.sin(o),n))}return i}class ys{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let a=0;a<256;a++)this.p[a]=Math.floor(e.random()*256);this.perm=[];for(let a=0;a<512;a++)this.perm[a]=this.p[a&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,a,i){return e[0]*a+e[1]*i}dot3(e,a,i,s){return e[0]*a+e[1]*i+e[2]*s}dot4(e,a,i,s,o){return e[0]*a+e[1]*i+e[2]*s+e[3]*o}noise(e,a){let i,s,o;const n=.5*(Math.sqrt(3)-1),r=(e+a)*n,l=Math.floor(e+r),c=Math.floor(a+r),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,p=c-h,d=e-f,M=a-p;let C,D;d>M?(C=1,D=0):(C=0,D=1);const m=d-C+u,v=M-D+u,g=d-1+2*u,w=M-1+2*u,S=l&255,T=c&255,P=this.perm[S+this.perm[T]]%12,b=this.perm[S+C+this.perm[T+D]]%12,E=this.perm[S+1+this.perm[T+1]]%12;let A=.5-d*d-M*M;A<0?i=0:(A*=A,i=A*A*this.dot(this.grad3[P],d,M));let U=.5-m*m-v*v;U<0?s=0:(U*=U,s=U*U*this.dot(this.grad3[b],m,v));let _=.5-g*g-w*w;return _<0?o=0:(_*=_,o=_*_*this.dot(this.grad3[E],g,w)),70*(i+s+o)}noise3d(e,a,i){let s,o,n,r;const c=(e+a+i)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(a+c),f=Math.floor(i+c),p=1/6,d=(u+h+f)*p,M=u-d,C=h-d,D=f-d,m=e-M,v=a-C,g=i-D;let w,S,T,P,b,E;m>=v?v>=g?(w=1,S=0,T=0,P=1,b=1,E=0):m>=g?(w=1,S=0,T=0,P=1,b=0,E=1):(w=0,S=0,T=1,P=1,b=0,E=1):v<g?(w=0,S=0,T=1,P=0,b=1,E=1):m<g?(w=0,S=1,T=0,P=0,b=1,E=1):(w=0,S=1,T=0,P=1,b=1,E=0);const A=m-w+p,U=v-S+p,_=g-T+p,N=m-P+2*p,k=v-b+2*p,B=g-E+2*p,V=m-1+3*p,j=v-1+3*p,O=g-1+3*p,W=u&255,Q=h&255,re=f&255,ve=this.perm[W+this.perm[Q+this.perm[re]]]%12,ye=this.perm[W+w+this.perm[Q+S+this.perm[re+T]]]%12,Ee=this.perm[W+P+this.perm[Q+b+this.perm[re+E]]]%12,Se=this.perm[W+1+this.perm[Q+1+this.perm[re+1]]]%12;let ie=.6-m*m-v*v-g*g;ie<0?s=0:(ie*=ie,s=ie*ie*this.dot3(this.grad3[ve],m,v,g));let se=.6-A*A-U*U-_*_;se<0?o=0:(se*=se,o=se*se*this.dot3(this.grad3[ye],A,U,_));let te=.6-N*N-k*k-B*B;te<0?n=0:(te*=te,n=te*te*this.dot3(this.grad3[Ee],N,k,B));let ae=.6-V*V-j*j-O*O;return ae<0?r=0:(ae*=ae,r=ae*ae*this.dot3(this.grad3[Se],V,j,O)),32*(s+o+n+r)}noise4d(e,a,i,s){const o=this.grad4,n=this.simplex,r=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,h,f,p,d;const M=(e+a+i+s)*l,C=Math.floor(e+M),D=Math.floor(a+M),m=Math.floor(i+M),v=Math.floor(s+M),g=(C+D+m+v)*c,w=C-g,S=D-g,T=m-g,P=v-g,b=e-w,E=a-S,A=i-T,U=s-P,_=b>E?32:0,N=b>A?16:0,k=E>A?8:0,B=b>U?4:0,V=E>U?2:0,j=A>U?1:0,O=_+N+k+B+V+j,W=n[O][0]>=3?1:0,Q=n[O][1]>=3?1:0,re=n[O][2]>=3?1:0,ve=n[O][3]>=3?1:0,ye=n[O][0]>=2?1:0,Ee=n[O][1]>=2?1:0,Se=n[O][2]>=2?1:0,ie=n[O][3]>=2?1:0,se=n[O][0]>=1?1:0,te=n[O][1]>=1?1:0,ae=n[O][2]>=1?1:0,ze=n[O][3]>=1?1:0,Ae=b-W+c,J=E-Q+c,G=A-re+c,Ne=U-ve+c,Te=b-ye+2*c,Fe=E-Ee+2*c,Oe=A-Se+2*c,Le=U-ie+2*c,be=b-se+3*c,Re=E-te+3*c,ke=A-ae+3*c,R=U-ze+3*c,z=b-1+4*c,q=E-1+4*c,Z=A-1+4*c,I=U-1+4*c,ee=C&255,oe=D&255,le=m&255,pe=v&255,Xt=r[ee+r[oe+r[le+r[pe]]]]%32,Yt=r[ee+W+r[oe+Q+r[le+re+r[pe+ve]]]]%32,Jt=r[ee+ye+r[oe+Ee+r[le+Se+r[pe+ie]]]]%32,ea=r[ee+se+r[oe+te+r[le+ae+r[pe+ze]]]]%32,ta=r[ee+1+r[oe+1+r[le+1+r[pe+1]]]]%32;let je=.6-b*b-E*E-A*A-U*U;je<0?u=0:(je*=je,u=je*je*this.dot4(o[Xt],b,E,A,U));let Ie=.6-Ae*Ae-J*J-G*G-Ne*Ne;Ie<0?h=0:(Ie*=Ie,h=Ie*Ie*this.dot4(o[Yt],Ae,J,G,Ne));let Ve=.6-Te*Te-Fe*Fe-Oe*Oe-Le*Le;Ve<0?f=0:(Ve*=Ve,f=Ve*Ve*this.dot4(o[Jt],Te,Fe,Oe,Le));let Ge=.6-be*be-Re*Re-ke*ke-R*R;Ge<0?p=0:(Ge*=Ge,p=Ge*Ge*this.dot4(o[ea],be,Re,ke,R));let Be=.6-z*z-q*q-Z*Z-I*I;return Be<0?d=0:(Be*=Be,d=Be*Be*this.dot4(o[ta],z,q,Z,I)),27*(u+h+f+p+d)}}class ne extends De{constructor(e,a,i,s,o,n,r){super(),this.width=i!==void 0?i:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=a,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=xs(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new he(this.width,this.height,{type:Ce}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new H({defines:Object.assign({},Je.defines),uniforms:fe.clone(Je.uniforms),vertexShader:Je.vertexShader,fragmentShader:Je.fragmentShader,blending:ue,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Sa,this.normalMaterial.blending=ue,this.pdMaterial=new H({defines:Object.assign({},tt.defines),uniforms:fe.clone(tt.uniforms),vertexShader:tt.vertexShader,fragmentShader:tt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new H({defines:Object.assign({},et.defines),uniforms:fe.clone(et.uniforms),vertexShader:et.vertexShader,fragmentShader:et.fragmentShader,blending:ue}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new H({uniforms:fe.clone(We.uniforms),vertexShader:We.vertexShader,fragmentShader:We.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:yt,blendDst:Xe,blendEquation:Qe,blendSrcAlpha:wt,blendDstAlpha:Xe,blendEquationAlpha:Qe}),this.blendMaterial=new H({uniforms:fe.clone(ut.uniforms),vertexShader:ut.vertexShader,fragmentShader:ut.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ta,blendSrc:yt,blendDst:Xe,blendEquation:Qe,blendSrcAlpha:wt,blendDstAlpha:Xe,blendEquationAlpha:Qe}),this.fsQuad=new lt(null),this.originalClearColor=new de,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),n!==void 0&&this.updateGtaoMaterial(n),r!==void 0&&this.updatePdMaterial(r)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,a){e!==void 0?(this.depthTexture=e,this.normalTexture=a,this._renderGBuffer=!1):(this.depthTexture=new ba,this.depthTexture.format=Pa,this.depthTexture.type=Ca,this.normalRenderTarget=new he(this.width,this.height,{minFilter:St,magFilter:St,type:Ce,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let a=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,a=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,a=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,a=!0),a&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Qt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,a,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ne.OUTPUT.Off:break;case ne.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ue,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case ne.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ue,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case ne.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ue,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case ne.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:a);break;case ne.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=ue,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case ne.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ue,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:a);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,a,i,s,o){e.getClearColor(this.originalClearColor);const n=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=a,this.fsQuad.render(e),e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(n)}renderOverride(e,a,i,s,o){e.getClearColor(this.originalClearColor);const n=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=a.clearColor||s,o=a.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=a,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(n)}setSize(e,a){this.width=e,this.height=a,this.gtaoRenderTarget.setSize(e,a),this.normalRenderTarget.setSize(e,a),this.pdRenderTarget.setSize(e,a),this.gtaoMaterial.uniforms.resolution.value.set(e,a),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,a),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(i){a.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(i){const s=a.get(i);i.visible=s}),a.clear()}generateNoise(e=64){const a=new ys,i=e*e*4,s=new Uint8Array(i);for(let n=0;n<e;n++)for(let r=0;r<e;r++){const l=n,c=r;s[(n*e+r)*4]=(a.noise(l,c)*.5+.5)*255,s[(n*e+r)*4+1]=(a.noise(l+e,c)*.5+.5)*255,s[(n*e+r)*4+2]=(a.noise(l,c+e)*.5+.5)*255,s[(n*e+r)*4+3]=(a.noise(l+e,c+e)*.5+.5)*255}const o=new ot(s,e,e,gt,Da);return o.wrapS=qe,o.wrapT=qe,o.needsUpdate=!0,o}}ne.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ss={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new de(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class _e extends De{constructor(e,a,i,s){super(),this.strength=a!==void 0?a:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Y(e.x,e.y):new Y(256,256),this.clearColor=new de(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new he(o,n,{type:Ce}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new he(o,n,{type:Ce});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new he(o,n,{type:Ce});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),n=Math.round(n/2)}const r=Ss;this.highPassUniforms=fe.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new H({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Y(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=We;this.copyUniforms=fe.clone(u.uniforms),this.blendMaterial=new H({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:nt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new de,this.oldClearAlpha=1,this.basic=new Ea,this.fsQuad=new lt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,a){let i=Math.round(e/2),s=Math.round(a/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new Y(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,a,i,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=_e.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_e.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){const a=[];for(let i=0;i<e;i++)a.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new H({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Y(.5,.5)},direction:{value:new Y(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new H({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}_e.BlurDirectionX=new Y(1,0);_e.BlurDirectionY=new Y(0,1);const Ts={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class bs extends De{constructor(){super();const e=Ts;this.uniforms=fe.clone(e.uniforms),this.material=new It({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new lt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Aa.getTransfer(this._outputColorSpace)===Ra&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oa&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ps extends ne{overrideVisibility(){super.overrideVisibility(),this.scene.traverse(e=>{const a=e.material,i=Array.isArray(a)?a.some(s=>s.transparent):!!(a!=null&&a.transparent);(e.userData.noAO||i)&&(e.visible=!1)})}}const Cs=`
precision highp float;
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ds=`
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
}`;function Es(t,e,a,i){const s=new he(1,1,{type:Ce,samples:4}),o=new ps(t,s),n=[new gs(e,a)];let r=null;i==="full"&&(r=new Ps(e,a,1,1),r.updateGtaoMaterial({distanceExponent:1.4,scale:1,samples:12}),r.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),r.blendIntensity=.85,n.push(r));const l=new _e(new Y(1,1),0,0,1);n.push(l),n.push(new bs);const c=new It({vertexShader:Cs,fragmentShader:Ds,uniforms:{tDiffuse:{value:null},uShadows:{value:new L},uHighlights:{value:new L},uSaturation:{value:1},uContrast:{value:1}},depthTest:!1,depthWrite:!1});n.push(new $t(c));for(const h of n)o.addPass(h);return{composer:o,passes:n,tune:(h,f)=>{Object.assign(l,h.bloom),c.uniforms.uShadows.value.set(...h.grade.shadows),c.uniforms.uHighlights.value.set(...h.grade.highlights),c.uniforms.uSaturation.value=h.grade.saturation,c.uniforms.uContrast.value=h.grade.contrast,r==null||r.updateGtaoMaterial({radius:f*.16,thickness:f*.12})}}}function As({level:t,look:e,size:a,onReady:i}){const s=K(d=>d.gl),o=K(d=>d.scene),n=K(d=>d.camera),r=K(d=>d.size.width),l=K(d=>d.size.height),c=K(d=>d.viewport.dpr),u=x.useMemo(()=>Es(s,o,n,t),[s,o,n,t]),h=x.useMemo(()=>({}),[u,e,a]),[f,p]=x.useState(null);return x.useLayoutEffect(()=>u.tune(e,a),[u,e,a]),x.useLayoutEffect(()=>{u.composer.setPixelRatio(c),u.composer.setSize(r,l)},[u,r,l,c]),x.useLayoutEffect(()=>{const d=s.compile;return s.compile=(M,C,D)=>{const m=s.getRenderTarget(),v=s.getActiveCubeFace(),g=s.getActiveMipmapLevel();s.setRenderTarget(u.composer.readBuffer);try{return d.call(s,M,C,D)}finally{s.setRenderTarget(m,v,g)}},()=>{s.compile=d}},[s,u]),x.useEffect(()=>{let d=!0;i(!1);const{composer:M}=u,C=()=>{const m=at(s);M.renderToScreen=!1;try{M.render(0)}finally{M.renderToScreen=!0,s.setRenderTarget(null)}return La(s),at(s)-m},D=requestAnimationFrame(async()=>{for(let m=0;d&&m<6&&C()!==0;m++)await Lt(s);d&&(p(h),i(!0))});return()=>{d=!1,cancelAnimationFrame(D)}},[h,u,s]),x.useEffect(()=>()=>{for(const d of u.passes)d.dispose();u.composer.dispose()},[u]),Me((d,M)=>{f===h&&u.composer.render(M)},1),null}function Rs(){return"default"}const _s=!1,Us=null;function zs({size:t,ext:e,focus:a,view:i}){const s=K(n=>n.camera),o=K(n=>n.controls);return x.useEffect(()=>{const n=Rs(),[r,l,c]=[0,0,0],u=i&&n==="default"?i.distance:1.65;let h=t*u;if(n==="front")s.position.set(r+h*.2,l+h*.3,c+h*.95);else if(n==="side")s.position.set(r+h*1,l+h*.28,c+h*.16);else if(i&&n==="default"){const{fov:f,aspect:p}=s;h=hi({bearing:ft,elevation:i.elevation,distance:h,fov:f,aspect:p},e);const d=Math.cos(i.elevation);s.position.set(h*Math.sin(ft)*d,h*Math.sin(i.elevation),h*Math.cos(ft)*d)}else s.position.set(r+h*.52,l+h*.42,c+h*.78);s.near=Math.max(.02,t*.01),s.far=t*30,s.updateProjectionMatrix(),o&&(o.target.set(r,l,c),o.update())},[t,e,s,o,a,i]),null}const ft=Math.atan2(.52,.78);function Ns({covers:t,onClearing:e}){const a=K(r=>r.camera),i=K(r=>r.gl.domElement),s=K(r=>r.invalidate),{width:o,height:n}=K(r=>r.size);return x.useLayoutEffect(()=>{const r=()=>{const c=i.getBoundingClientRect(),u=[];for(const p of t){if(!p)continue;const d=p.getBoundingClientRect();d.width>0&&d.height>0&&u.push({x:d.left-c.left,y:d.top-c.top,w:d.width,h:d.height})}const h=ei(o,n,u),f=ti(o,n,h);f?a.setViewOffset(f.fullWidth,f.fullHeight,f.x,f.y,f.width,f.height):a.clearViewOffset(),e==null||e(h),s()};r();const l=new ResizeObserver(r);for(const c of t)c&&l.observe(c);return()=>{l.disconnect(),a.clearViewOffset()}},[a,i,s,o,n,t,e]),null}function Fs({y:t,radius:e}){const a=x.useMemo(()=>{const i=document.createElement("canvas");i.width=i.height=128;const s=i.getContext("2d"),o=s.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,190,130,0.02)"),o.addColorStop(.22,"rgba(255,190,130,0.08)"),o.addColorStop(.4,"rgba(255,186,126,0.13)"),o.addColorStop(.7,"rgba(255,180,120,0.05)"),o.addColorStop(1,"rgba(255,180,120,0)"),s.fillStyle=o,s.fillRect(0,0,128,128);const n=new Ga(i);return n.colorSpace=kt,n},[]);return x.useEffect(()=>()=>a.dispose(),[a]),y.jsxs("mesh",{position:[0,t+.012,0],rotation:[-Math.PI/2,0,0],renderOrder:1,children:[y.jsx("circleGeometry",{args:[e,40]}),y.jsx("meshBasicMaterial",{map:a,transparent:!0,depthWrite:!1,blending:nt,toneMapped:!1})]})}function Xs({phenotype:t,motion:e="stand",backdrop:a=!1,paused:i=!1,onSlow:s,onShown:o,onStatus:n,covers:r,scene:l}){const c=oa(),u=na(R=>R.menuOpen),[h,f]=x.useState(!1);x.useEffect(()=>{window.__cambrianFreeze=(R=!0)=>f(!!R)},[]);const[p,d]=x.useState(!1),[M,C]=x.useState(!1),[D,m]=x.useState(t),v=!a&&D!==t,[g]=x.useState(()=>!ra()||_s),[w,S]=x.useState(g?"probing":"still"),[T,P]=x.useState(!1),[b,E]=x.useState(null),[A,U]=x.useState(!1),[_,N]=x.useState(!1),k=x.useRef(!1),B=x.useRef(s);B.current=s;const V=x.useCallback((R,z)=>{var Z;S(R);let q=!1;R==="still"?(N(!1),z.first&&(q=$e.getState().autoLower("slow"),q&&U(!0),(Z=B.current)==null||Z.call(B))):R==="live"&&(!a&&z.first&&z.ms>$.smoothMs&&$e.getState().autoLower("slow")&&U(!0),a&&!k.current&&z.ms<=$.roomyMs&&$e.getState().quality.furShells>0&&(k.current=!0,N(!0),d(!1))),q||E(JSON.stringify($e.getState().quality))},[a]),j=x.useMemo(()=>{const R=t.genomeRef,z=mi(Nt(t),{covering:R.covering.type,coat:Ei(R.palette)}),q=Us??l??z.scene;return{scene:q,wades:z.wades&&rt[q]==="lake"}},[t,l]),O=Tt[j.scene],W=a?"off":c.stagePost,[Q,re]=x.useState(!1),ve=p&&(W==="off"||Q),ye=x.useRef(null),Ee=x.useCallback(R=>{const z=ye.current;z&&(z.style.setProperty("--vx",`${R.x+R.w/2}px`),z.style.setProperty("--vy",`${R.y+R.h/2}px`),z.style.setProperty("--vw",`${R.w*.72}px`),z.style.setProperty("--vh",`${R.h*.8}px`))},[]),Se=JSON.stringify(c),ie=!ve||!M||!T?"shaders":g&&(w==="probing"||b!==Se)?"measuring":"ready",se=x.useMemo(()=>({step:ie,still:w==="still",lowered:A}),[ie,w,A]),te=x.useRef(n);te.current=n,x.useEffect(()=>{var R;(R=te.current)==null||R.call(te,se)},[se]);const ae=h||u||i,ze=ae||w!=="live",Ae=a||ca?null:!M||v?"wait":w==="still"?"still":null;x.useEffect(()=>{const{min:R,max:z}=t.bounds,q=[z[0]-R[0],z[1]-R[1],z[2]-R[2]],Z={};for(const I of t.nodes)I.terminal&&I.terminal!=="none"&&(Z[I.terminal]=(Z[I.terminal]??0)+1);window.__cambrian={nodeCount:t.nodes.length,edgeCount:t.edges.length,seed:t.genomeRef.seed,symmetry:t.genomeRef.symmetry,dims:q.map(I=>+I.toFixed(2)),maxRadius:+Math.max(...t.nodes.map(I=>I.radius)).toFixed(2),terminals:Z,covering:t.genomeRef.covering.type,motion:e,pace:w,stage:j.scene}},[t,e,w,j]);const{center:J,size:G,ext:Ne,groundY:Te,height:Fe,footprint:Oe}=x.useMemo(()=>{const{min:R,max:z}=t.bounds,q=[(R[0]+z[0])/2,(R[1]+z[1])/2,(R[2]+z[2])/2],Z=Math.max(z[0]-R[0],z[1]-R[1],z[2]-R[2],.6),I=[0,1,2].map(pe=>z[pe]-R[pe]),ee=a?.04:Z*.004,oe=z[1]-R[1],le=[z[0]-R[0],z[2]-R[2]];return{center:q,size:Z,ext:I,groundY:-oe/2-ee,height:oe,footprint:le}},[t,a]),Le=x.useMemo(()=>{const R=t.nodes.filter(I=>I.terminal==="mouth"||I.terminal==="eye");if(R.length===0)return null;const z=[0,0,0];for(const I of R)for(let ee=0;ee<3;ee++)z[ee]+=I.pos[ee];const q=[z[0]/R.length-J[0],z[1]/R.length-J[1],z[2]/R.length-J[2]];let Z=.2;for(const I of R){const ee=I.pos[0]-J[0]-q[0],oe=I.pos[1]-J[1]-q[1],le=I.pos[2]-J[2]-q[2];Z=Math.max(Z,Math.hypot(ee,oe,le)+I.radius)}return{pt:q,r:Z}},[t,J]),be=G*1.65,Re=!h,ke=Re&&e!=="stand";return y.jsxs(y.Fragment,{children:[y.jsxs(Ka,{style:v?{visibility:"hidden"}:void 0,frameloop:ve?ze?"demand":"always":"never",gl:{preserveDrawingBuffer:!1},shadows:c.shadows,dpr:la(c,2),camera:{position:[be*.52,be*.42,be*.78],fov:a?48:42},children:[y.jsx(ka,{}),y.jsx(ja,{subject:t,onChange:R=>{P(R),R&&m(t)}}),!p&&y.jsx(Ia,{onReady:()=>d(!0),timeoutMs:2e4,patient:!0}),g&&y.jsx(ui,{pace:w,idle:ae||!ve,stage:Se,onPace:V}),!M&&y.jsx(Os,{onDrawn:()=>{C(!0),o==null||o()}}),ke&&w==="still"&&!ae&&y.jsx(Ls,{}),a?y.jsxs(y.Fragment,{children:[y.jsx("hemisphereLight",{args:["#cfe0ff","#2a2620",.55]}),y.jsx("ambientLight",{intensity:.22}),y.jsx("directionalLight",{position:[G*1.2,G*1.8,G*1],intensity:1.15,castShadow:c.shadows,"shadow-mapSize":[1024,1024],"shadow-bias":-4e-4}),y.jsx("directionalLight",{position:[-G*1,G*.6,-G*.8],intensity:.35,color:"#a7c0ff"}),y.jsx(Qa,{})]}):y.jsx(fs,{scene:j.scene,look:O,wades:j.wades,size:G,groundY:Te,height:Fe,footprint:Oe,shadows:c.shadows,blob:c.contactShadow===0,lite:c.plantLite}),l&&Tt[l].hemi.intensity<=.6&&y.jsxs(y.Fragment,{children:[y.jsx("directionalLight",{position:[G*.7,G*.9,G*1.3],intensity:1.5,color:"#ffe2b8"}),y.jsx(Fs,{y:Te,radius:G*1.6})]}),W!=="off"&&y.jsx(As,{level:W,look:O,size:G,onReady:re},W),y.jsx("group",{position:[-J[0],-J[1],-J[2]],children:y.jsx(Gs,{phenotype:t,motion:e,alive:Re,best:c.heroSkin,fur:a&&!_?0:c.furShells})}),c.contactShadow>0&&(a||!j.wades)&&y.jsx(si,{position:[0,Te+(a?0:G*.002),0],scale:G*2.4,blur:2.2,opacity:a?.5:.62,far:G,resolution:c.contactShadow},c.contactShadow),y.jsx(Za,{makeDefault:!0,target:[0,0,0],dampingFactor:Va,enableDamping:!ze,enablePan:!1,minDistance:G*.7,maxDistance:G*7,maxPolarAngle:a?Math.PI:Math.PI/2-.04}),y.jsx(zs,{size:G,ext:Ne,focus:Le,view:a?null:O.camera}),r&&r.length>0&&y.jsx(Ns,{covers:r,onClearing:Ee})]},"creature-canvas"),!a&&y.jsx("div",{ref:ye,className:"stage-vignette",style:{"--edge":O.vignette}}),Ae==="wait"&&y.jsx("p",{className:"stage-says",children:"Loading"}),Ae==="still"&&y.jsx("p",{className:"stage-says",children:"Animation paused: graphics are slow. Drag to turn."})]})}function Os({onDrawn:t}){const e=x.useRef(!1);return Me(()=>{e.current||(e.current=!0,t())}),null}function Ls(){const t=K(e=>e.invalidate);return x.useEffect(()=>{let e=0,a=0;const i=()=>{const s=performance.now();t(),e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>{a=window.setTimeout(i,Math.max(250,(performance.now()-s)*2))})})};return i(),()=>{cancelAnimationFrame(e),clearTimeout(a)}},[t]),null}function ks(t){return mt(t)}function js(t,e){return e&&!t.template.rest?.25:0}const Is=.6,Vs=.3;function Gs({phenotype:t,motion:e,alive:a,best:i,fur:s}){const o=x.useMemo(()=>a?Ba(t):null,[t,a]),n=x.useMemo(()=>Nt(t),[t]),r=ks(n);Me((h,f)=>{if(!o)return;const p=e==="run"?n.sprint:e==="walk"?n.speed*Is:js(o,r);qa(o,{dt:Math.min(f,Vs),speed:p,cruise:n.speed,sleep:0,eat:0,swim:r,turn:0,idle:e==="stand"?1:0})});const[l,c]=x.useState(null),u=!a||l===t;return x.useEffect(()=>{if(!a)return;let h=null;const f=setTimeout(()=>{h=Ha(t,{quality:i,carved:!1,rigged:!0},()=>c(t))},150);return()=>{clearTimeout(f),h==null||h()}},[t,a,i]),y.jsx(Wa,{phenotype:t,rig:o,carved:!o,quality:u?i:"low",fur:s})}export{Xs as C,ui as F,Ns as L,$s as M,Vt as S,Zs as W,Us as a,Os as b,Ei as c,fs as d,Tt as e,As as f,si as g,js as h,Qs as p,ks as s};
