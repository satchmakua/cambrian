import{r as x,B as aa,b as me,dA as ia,dB as oa,j as y,Q as sa,z as ra,a3 as na,$ as Ze,bs as Nt,a0 as la,dC as ca}from"./index-HXgnM165.js";import{i as K,v as ue,P as Ft,w as Ot,x as ua,C as fe,S as B,u as ve,_ as fa,y as ha,z as Lt,q as tt,B as pe,e as at,F as Y,A as ot,G as pt,L as ft,R as We,H as da,d as kt,J,V as L,N as ma,M as va,O as pa,Q as ga,b as Be,T as st,D as ht,U as xt,j as jt,X as xa,Y as Ma,Z as ya,$ as ce,a0 as be,a1 as le,a2 as wa,a3 as Sa,a4 as $e,a5 as Qe,a6 as Mt,a7 as yt,a8 as Ta,a9 as ba,aa as Pa,ab as Ca,ac as wt,ad as Da,g as Ea,ae as It,af as Aa,ag as Ra,ah as _a,ai as Ua,aj as za,ak as Na,al as Fa,am as Oa,an as La,K as ka,k as ja,W as Ia,ao as Va,a as Ga,ap as Ba,m as Ha,t as Wa,aq as qa}from"./plantLook-CyKlalFJ.js";import{p as Ka,r as Za,d as $a,C as Qa,O as Xa,c as Ya,l as Ja}from"./rockShape-BDUG8qup.js";import{s as ei,S as ti}from"./StudioEnvironment-B0oej8CX.js";const ai={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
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
  `},oi=x.forwardRef(({scale:t=10,frames:e=1/0,opacity:a=1,width:i=1,height:o=1,blur:s=1,near:r=0,far:n=10,resolution:l=512,smooth:c=!0,color:u="#000000",depthWrite:m=!1,renderOrder:f,...p},h)=>{const M=x.useRef(null),C=K(N=>N.scene),D=K(N=>N.gl),d=x.useRef(null);i=i*(Array.isArray(t)?t[0]:t||1),o=o*(Array.isArray(t)?t[1]:t||1);const[v,g,b,w,S,P,T]=x.useMemo(()=>{const N=new ue(l,l),F=new ue(l,l);F.texture.generateMipmaps=N.texture.generateMipmaps=!1;const V=new Ft(i,o).rotateX(Math.PI/2),k=new Ot(V),H=new ua;H.depthTest=H.depthWrite=!1,H.onBeforeCompile=$=>{$.uniforms={...$.uniforms,ucolor:{value:new fe(u)}},$.fragmentShader=$.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),$.fragmentShader=$.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};const j=new B(ai),Z=new B(ii);return Z.depthTest=j.depthTest=!1,[N,V,H,k,j,Z,F]},[l,i,o,t,u]),E=N=>{w.visible=!0,w.material=S,S.uniforms.tDiffuse.value=v.texture,S.uniforms.h.value=N*1/256,D.setRenderTarget(T),D.render(w,d.current),w.material=P,P.uniforms.tDiffuse.value=T.texture,P.uniforms.v.value=N*1/256,D.setRenderTarget(v),D.render(w,d.current),w.visible=!1};let A=0,U,R;return ve(()=>{d.current&&(e===1/0||A<e)&&(A++,U=C.background,R=C.overrideMaterial,M.current.visible=!1,C.background=null,C.overrideMaterial=b,D.setRenderTarget(v),D.render(C,d.current),E(s),c&&E(s*.4),D.setRenderTarget(null),M.current.visible=!0,C.overrideMaterial=R,C.background=U)}),x.useImperativeHandle(h,()=>M.current,[]),x.createElement("group",fa({"rotation-x":Math.PI/2},p,{ref:M}),x.createElement("mesh",{renderOrder:f,geometry:g,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},x.createElement("meshBasicMaterial",{transparent:!0,map:v.texture,opacity:a,depthWrite:m})),x.createElement("orthographicCamera",{ref:d,args:[-i/2,i/2,o/2,-o/2,r,n]}))}),qo=42;function si(t){if(t.length===0)return 0;const e=[...t].sort((i,o)=>i-o),a=e.length>>1;return e.length%2?e[a]:(e[a-1]+e[a])/2}const X={slowMs:100,smoothMs:33,probes:2,sureMs:1e3,roomyMs:12,settleMs:300,calmRun:5,calmMs:50,calmWaitMs:3e3,gapMs:250,gapRun:3,restMs:1e4,retryMs:1e4,retryMaxMs:3e5};function ri(t){if(t.length===0)return"probing";const e=Math.min(...t);return e<=X.smoothMs?"live":t.length<X.probes&&e<=X.sureMs?"probing":e<=X.slowMs?"live":"still"}function ni(t){return{pace:"probing",stage:t,primed:!1,costs:[],first:!0,cost:0,slowRun:0,restUntil:0,retryAt:0,retryMs:X.retryMs}}function li(t,e){switch(e.type){case"primed":return t.pace==="probing"&&!t.primed?{...t,primed:!0}:t;case"timed":{if(t.pace!=="probing")return t;const a=[...t.costs,e.ms],i=ri(a);if(i==="probing")return{...t,costs:a};const o={...t,pace:i,costs:[],first:!1,cost:Math.min(...a),slowRun:0};return i==="live"?{...o,restUntil:e.now+X.restMs,retryMs:X.retryMs}:{...o,retryAt:e.now+t.retryMs,retryMs:Math.min(t.retryMs*2,X.retryMaxMs)}}case"frame":{if(t.pace!=="live")return t;const a=e.hidden||e.now<t.restUntil||e.dt<=X.gapMs?0:t.slowRun+1;return a>=X.gapRun?{...t,pace:"probing",costs:[],slowRun:0}:a===t.slowRun?t:{...t,slowRun:a}}case"stage":return e.stage===t.stage?t:t.pace==="live"?{...t,stage:e.stage}:{...t,stage:e.stage,pace:"probing",primed:!1,costs:[],retryMs:X.retryMs};case"retry":return t.pace==="still"&&e.now>=t.retryAt?{...t,pace:"probing",costs:[]}:t}}const ci=new Uint8Array(4);function Ko({run:t,skipMs:e=600,ms:a=2e3,onDone:i}){const o=x.useRef(null),s=x.useRef(i);return s.current=i,x.useEffect(()=>{o.current=t?{from:performance.now()+e,last:0,dts:[]}:null},[t,e]),ve(()=>{const r=o.current;if(!r)return;const n=performance.now();if(document.hidden){o.current={from:n+e,last:0,dts:[]};return}n>=r.from&&r.last>0&&r.dts.push(n-r.last),r.last=n;const l=n-r.from;l>=a&&(r.dts.length>=3||l>=a*4)&&(o.current=null,s.current(r.dts.length?si(r.dts):l))}),null}function ui({pace:t,idle:e,stage:a,onPace:i}){const o=K(u=>u.get),s=K(u=>u.invalidate),r=x.useRef(0),n=x.useRef(null);n.current||(n.current=ni(a));const l=x.useRef(i);l.current=i;const c=x.useCallback(u=>{const m=n.current,f=n.current=li(m,u);f.pace!==m.pace&&l.current(f.pace,{first:m.first,ms:f.cost})},[]);return ve((u,m)=>{r.current++,e||c({type:"frame",dt:m*1e3,now:performance.now(),hidden:document.hidden})}),x.useEffect(()=>c({type:"stage",stage:a}),[a,c]),x.useEffect(()=>{if(e||t!=="probing")return;let u=!0,m=0,f=0;const p=r.current,h=()=>{let d=0;try{const v=o();if(ha(v.gl)>0){Lt(v.gl).then(()=>{u&&(s(),C())});return}const g=tt(v.gl),b=performance.now();v.advance(b,!1);const w=v.gl.getContext();if(w.readPixels(0,0,1,1,w.RGBA,w.UNSIGNED_BYTE,ci),d=performance.now()-b,tt(v.gl)>g){C();return}}catch{}c({type:"timed",ms:d,now:performance.now()}),u&&n.current.pace==="probing"&&C()},M=()=>{let d=0,v=0;const g=performance.now(),b=w=>{u&&(v=d>0&&w-d<X.calmMs?v+1:0,d=w,v>=X.calmRun||w-g>X.calmWaitMs?h():m=requestAnimationFrame(b))};m=requestAnimationFrame(b)},C=()=>f=window.setTimeout(M,X.settleMs),D=()=>{u&&(r.current>p?(c({type:"primed"}),m=requestAnimationFrame(C)):m=requestAnimationFrame(D))};return n.current.primed?C():(s(),m=requestAnimationFrame(D)),()=>{u=!1,cancelAnimationFrame(m),clearTimeout(f)}},[t,e,a,o,s,c]),x.useEffect(()=>{if(e||t!=="still")return;let u=0;const m=f=>{u=window.setTimeout(()=>{if(document.hidden)return m(5e3);c({type:"retry",now:performance.now()}),n.current.pace==="still"&&m(50)},f)};return m(Math.max(0,n.current.retryAt-performance.now())),()=>clearTimeout(u)},[t,e,c]),null}function dt(t){return t.habitat==="water"||t.locomotion==="swim"}const rt={forest:"canopy",jungle:"canopy",taiga:"canopy",meadow:"lake",marsh:"lake",savanna:"open",tundra:"open",ice:"open",desert:"open",volcanic:"open",alien:"open"},Vt={forest:"wood",meadow:"meadow",jungle:"jungle",taiga:"taiga",marsh:"marsh",savanna:"savanna",tundra:"tundra",ice:"ice",desert:"desert",volcanic:"volcanic",alien:"alien"},fi={fur:["taiga","tundra","ice","forest"],feathers:["savanna","meadow","tundra"],scales:["desert","savanna","jungle"],plates:["volcanic","desert","tundra"],chitin:["jungle","forest","desert"],slime:["marsh","jungle"],skin:["forest","jungle","savanna","meadow"],crystal:["alien"]};function hi(t,e){if(!e)return dt(t)?{scene:"meadow",wades:!0}:{scene:t.habitat==="land"&&!t.flies&&!t.glides?"forest":"meadow",wades:!1};if(dt(t))return{scene:t.habitat==="water"?"meadow":"marsh",wades:!0};if(t.flies)return{scene:"meadow",wades:!1};if(t.glides)return{scene:"jungle",wades:!1};if(t.habitat==="amphibious")return{scene:"marsh",wades:!1};const a=fi[e.covering];let i=a[0],o=1/0;for(const s of a){const r=aa[Vt[s]],n=Math.hypot((r>>16&255)/255-e.coat[0],(r>>8&255)/255-e.coat[1],(r&255)/255-e.coat[2]);n<o-.02&&(o=n,i=s)}return{scene:i,wades:!1}}function Zo(t){if(t.plan==="coil"||t.plan==="spire"||t.plan==="bladder"||t.glow>.35)return"alien";const a=t.leaf.count===0&&t.crown.fill<.05;return a&&t.bark.light<.12?"volcanic":t.plan==="cactus"||a&&t.thorns.density>.4?"desert":t.plan==="conifer"?"taiga":t.plan==="palm"||t.plan==="vine"?"jungle":t.plan==="reed"||ia(t.plan)?"marsh":t.plan==="fern"||t.plan==="fungus"?"forest":t.crown.shape==="umbrella"?"savanna":t.leaf.shape==="broad"&&t.leaf.length>1.2?"jungle":t.deciduous&&t.stem.height<1.2?"tundra":"meadow"}const gt=-2.5,di=.6,mt=-.06,mi=.24,vi=.15;function pi(t,e,a){return t+vi*e-mt*a}const gi={forest:{sky:{zenith:"#1f2e1b",horizon:"#7b9772",below:"#3b4630",glow:"#b9cf8e",glowAt:[.3,-1],glowTight:2,glowFall:3},haze:{near:2.2,far:12},ground:{tint:"#ffffff",inner:1.3,outer:3.6,dim:.5,tile:1.7},key:{dir:[-.3,1.7,.55],color:"#fff2d8",intensity:2},rim:{dir:[.7,.8,-1],color:"#c4e0b0",intensity:1.3},hemi:{sky:"#a9c896",ground:"#4b4226",intensity:.6},ambient:.12,camera:{elevation:.24,distance:1.38},motes:{count:70,color:"#f2ecbe",size:.006,opacity:.32},bloom:{strength:.3,radius:.45,threshold:.92},grade:{shadows:[.94,1.02,1],highlights:[1.04,1.02,.94],saturation:1,contrast:1.05},vignette:.45},meadow:{sky:{zenith:"#4a82c4",horizon:"#9dbfe0",below:"#7d8b6a",glow:"#ffe6bd",glowAt:[-1,-.25],glowTight:3,glowFall:2.5,bright:1.5},haze:{near:4,far:28},ground:{tint:"#ffffff",inner:2.2,outer:7,dim:.8,tile:1.4},key:{dir:[-.62,.62,.62],color:"#fff0da",intensity:2.1},rim:{dir:[.8,.7,-1],color:"#d2e4ff",intensity:1.2},hemi:{sky:"#bcd6f2",ground:"#5c6c3a",intensity:.62},ambient:.14,camera:{elevation:.24,distance:1.38},motes:{count:26,color:"#fff8dc",size:.005,opacity:.22},bloom:{strength:.26,radius:.4,threshold:.94},grade:{shadows:[.96,1,1.04],highlights:[1.03,1.01,.96],saturation:1.02,contrast:1.03},vignette:.32}};function ne(t,e){return{sky:{...t.sky,...e.sky},haze:{...t.haze,...e.haze},ground:{...t.ground,...e.ground},key:{...t.key,...e.key},rim:{...t.rim,...e.rim},hemi:{...t.hemi,...e.hemi},ambient:e.ambient??t.ambient,camera:t.camera,motes:{...t.motes,...e.motes},bloom:{...t.bloom,...e.bloom},grade:{...t.grade,...e.grade},vignette:e.vignette??t.vignette}}const{forest:ct,meadow:de}=gi,St={forest:ct,meadow:de,jungle:ne(ct,{sky:{zenith:"#101c12",horizon:"#4d6b45",below:"#22301c",glow:"#9fbf6a"},haze:{near:1.6,far:9},ground:{dim:.42},key:{color:"#ffeccc",intensity:1.7},hemi:{sky:"#7fa36c",ground:"#2c2a16",intensity:.5},motes:{count:110,color:"#d8e8a0",opacity:.28},grade:{saturation:1.08,contrast:1.08},vignette:.55}),taiga:ne(ct,{sky:{zenith:"#2a3340",horizon:"#8a9aa0",below:"#3a4036",glow:"#d8dcc8"},haze:{near:2.4,far:13},key:{color:"#f4ecdc",intensity:1.8},rim:{color:"#c8d8e8"},hemi:{sky:"#b0bcc4",ground:"#4a3a26"},motes:{count:40,color:"#eef0e8"},grade:{shadows:[.94,.99,1.05],saturation:.9}}),marsh:ne(de,{sky:{zenith:"#5e6f78",horizon:"#aab4a8",below:"#5c6448",glow:"#e8e0c0",bright:1.2},haze:{near:2.5,far:16},key:{color:"#f4ecd8",intensity:1.7},hemi:{sky:"#b8c4bc",ground:"#4c5430"},motes:{count:60,color:"#f0f0e0",size:.006,opacity:.2},grade:{saturation:.88}}),savanna:ne(de,{sky:{zenith:"#5a8ac0",horizon:"#e8d4a8",below:"#9a8050",glow:"#ffd890",glowAt:[-1,-.2],glowTight:2.5,bright:1.6},haze:{near:5,far:28},key:{dir:[-.75,.5,.55],color:"#ffe2b0",intensity:2.3},rim:{color:"#ffe0c0"},hemi:{sky:"#d0dcec",ground:"#8a6a38"},motes:{count:30,color:"#f8e4a8"},grade:{highlights:[1.06,1,.9],saturation:1.05}}),tundra:ne(de,{sky:{zenith:"#5d7896",horizon:"#c3ccd0",below:"#77786a",glow:"#f2e4c8",glowAt:[-1,-.3],bright:1.4},haze:{near:4,far:26},ground:{dim:.75,tile:1.5},key:{dir:[-.7,.45,.6],color:"#ffe6c8",intensity:2},rim:{color:"#d4e2f4"},hemi:{sky:"#c8d4e0",ground:"#6a6650"},motes:{count:20},grade:{saturation:.85}}),ice:ne(de,{sky:{zenith:"#3f6fae",horizon:"#cfe0f0",below:"#b8c8d8",glow:"#fff4e0",bright:1.7},haze:{near:5,far:30},key:{color:"#fff6ea",intensity:2.2},rim:{color:"#c4dcff",intensity:1.4},hemi:{sky:"#d4e4f8",ground:"#a8b8cc",intensity:.75},motes:{count:50,color:"#ffffff",size:.004,opacity:.35},bloom:{strength:.32,threshold:.88},grade:{shadows:[.92,.98,1.08],highlights:[1.02,1.02,1],saturation:.9,contrast:1.04}}),desert:ne(de,{sky:{zenith:"#4f86c2",horizon:"#e6d6b8",below:"#b89a70",glow:"#fff0d0",glowAt:[-.6,-1],bright:1.7},haze:{near:4,far:24},key:{dir:[-.4,1.2,.5],color:"#fff4e0",intensity:2.5},rim:{color:"#ffe8c8",intensity:1},hemi:{sky:"#d8e0ec",ground:"#a07a4c",intensity:.7},motes:{count:30,color:"#f0dcb0"},grade:{highlights:[1.05,1.01,.93],contrast:1.06},vignette:.3}),volcanic:ne(de,{sky:{zenith:"#2a2628",horizon:"#6a5a52",below:"#2a2220",glow:"#ff7a3a",glowAt:[.5,-1],glowTight:2,glowFall:3,bright:1},haze:{near:2.5,far:14},ground:{dim:.5,tile:2.6},key:{dir:[-.3,1.4,.5],color:"#ffd8b8",intensity:1.6},rim:{color:"#ff8a50",intensity:1.6},hemi:{sky:"#7a6e6a",ground:"#5a2a18",intensity:.55},motes:{count:80,color:"#ff9a50",size:.005,opacity:.5},bloom:{strength:.4,threshold:.8},grade:{shadows:[1,.96,.94],highlights:[1.06,.98,.9],saturation:.9,contrast:1.1},vignette:.5}),alien:ne(de,{sky:{zenith:"#1c1430",horizon:"#5a4a78",below:"#2a2038",glow:"#9ae8d0",glowTight:2.5,bright:1},haze:{near:2.2,far:12},ground:{tile:2.6},key:{dir:[-.3,1.5,.6],color:"#e8dcff",intensity:1.5},rim:{color:"#7af0d8",intensity:1.6},hemi:{sky:"#8a7ab0",ground:"#2a4a44",intensity:.6},motes:{count:90,color:"#a8ffe0",size:.006,opacity:.45},bloom:{strength:.45,threshold:.82},grade:{shadows:[1,.95,1.08],highlights:[1,1.04,1.02],saturation:1.05,contrast:1.08},vignette:.5})},xi={volcanic:[.8,.13,.02],alien:[.16,.6,.48]},Mi={forest:28,meadow:40,jungle:16,taiga:60,marsh:40,savanna:40,tundra:22,ice:40,desert:26,volcanic:30,alien:34};function yi(t,e,a,i,o,s){const r=(f,p,h)=>f+(p-f)*h,n=(f,p,h)=>Math.min(1,Math.max(0,(h-f)/(p-f))),l=a-.5,c={r:0,g:0,b:0,h:0,glow:0},u=(f,p)=>{c.r=r(c.r,f[0],p),c.g=r(c.g,f[1],p),c.b=r(c.b,f[2],p)},m=(f,p)=>1-n(0,p,Math.abs(f-.5));switch(t){case"jungle":{if(u([30+l*14,26+l*12,16+l*8],1),u([38+a*30,62+a*34,22+a*10],n(.42,.7,e)),o.h>0&&o.keep<.5){const f=[[70,52,26],[58,64,28],[84,60,30],[46,40,22],[76,72,34]][o.hue];u(f,Math.min(1,o.h*3)),c.h+=o.h*.15}break}case"taiga":{u([92+l*30,54+l*18,30+l*10],1);const f=n(.5,.72,e)*.85;u([84+a*30,96+a*30,62+a*14],f),o.h>0&&o.keep<.7&&u([66,38,22],Math.min(1,o.h*2)*.7),c.h+=a*.1;break}case"marsh":{u([46+e*24+l*20,66+e*26+l*24,34+l*10],1),u([36,34,24],n(.6,.75,i)*.8),u([132,124,66],n(.68,.85,e)*.5);break}case"savanna":{u([172+l*30,144+l*26,78+l*14],1),u([122,124,62],n(.55,.8,e)*.6),u([150,84,50],n(.66,.8,i)*.7),c.h+=a*.12;break}case"tundra":{if(u([96+l*24,94+l*22,66+l*14],1),u([150,150,124],n(.5,.8,s(2))*.45),u([120,72,48],n(.62,.85,s(1))*.35),o.h>0&&o.keep<.4){const f=104+o.hue*12;u([f,f,f-6],Math.min(1,o.h*4)),c.h+=o.h*.4}break}case"ice":{const f=n(.35,.65,e);u([228+l*16,234+l*14,244+l*8],1),u([176,200,234],(1-f)*.55),c.h+=e*.6+a*.08;break}case"desert":{const f=.5+.5*Math.sin((i*2+e*3)*Math.PI*2);u([204+l*18,164+l*16,112+l*12],1),u([176,136,92],(1-f)*.35),c.h+=f*.18,o.h>0&&o.keep<.18&&(u([132+o.hue*8,98,70],Math.min(1,o.h*4)),c.h+=o.h*.3);break}case"volcanic":{const f=n(.6,.78,e);u([20+l*16,18+l*14,17+l*12],1),u([92+l*20,88+l*18,84+l*16],f);const p=m(s(2),.026)*(1-f)*n(.56,.7,s(1));u([90,22,8],p),c.glow=p,c.h+=(1-f)*a*.5-p*.4;break}case"alien":{u([52+l*20,36+l*16,64+l*22],1),u([30,58,60],n(.55,.8,e)*.6);const f=m(s(2),.024)*n(.5,.66,s(0)),p=o.h>0&&o.keep<.1?Math.min(1,o.h*3):0,h=Math.max(f,p);u([90,220,190],h*.6),c.glow=h,c.h+=a*.15+p*.2;break}}return c}function wi(t,e=256,a=5){const i=e,o=me(a),s=[4,8,16,32,64].map(d=>({p:d,v:Float32Array.from({length:d*d},()=>o())})),r=(d,v,g)=>{const b=d/i*g.p,w=v/i*g.p,S=Math.floor(b),P=Math.floor(w),T=(b-S)*(b-S)*(3-2*(b-S)),E=(w-P)*(w-P)*(3-2*(w-P)),A=(N,F)=>g.v[(F%g.p+g.p)%g.p*g.p+(N%g.p+g.p)%g.p],U=A(S,P)+(A(S+1,P)-A(S,P))*T,R=A(S,P+1)+(A(S+1,P+1)-A(S,P+1))*T;return U+(R-U)*E},n=Mi[t],l=t==="forest"||t==="jungle"||t==="taiga",c=[[108,78,46],[124,90,52],[92,64,40],[78,56,36],[116,96,60]],u=[[236,232,214],[238,204,90],[196,170,220]],m=Array.from({length:n*n},()=>({x:o(),y:o(),turn:o()*Math.PI,len:.3+o()*.3,wide:.14+o()*.12,hue:Math.floor(o()*5),keep:o()})),f=(d,v)=>{const g=d/i*n,b=v/i*n,w=Math.floor(g),S=Math.floor(b);let P=0,T=0,E=1;for(let A=-1;A<=1;A++)for(let U=-1;U<=1;U++){const R=m[((S+A)%n+n)%n*n+((w+U)%n+n)%n],N=g-(w+U+R.x),F=b-(S+A+R.y),V=(N*Math.cos(R.turn)+F*Math.sin(R.turn))/R.len,k=(-N*Math.sin(R.turn)+F*Math.cos(R.turn))/R.wide,H=l?V*V+k*k:(N*N+F*F)/.012;H<1&&1-H>P&&(P=1-H,T=R.hue,E=R.keep)}return{h:P,hue:T,keep:E}},p=new Uint8Array(i*i*4),h=new Float32Array(i*i),M=new Float32Array(i*i);for(let d=0;d<i;d++)for(let v=0;v<i;v++){const g=d*i+v,b=r(v,d,s[0])*.6+r(v,d,s[1])*.4,w=r(v,d,s[3])*.5+r(v,d,s[4])*.5,S=r(v,d,s[2]);let P,T,E,A=S*.4+w*.25;if(t==="forest"){const R=Math.min(1,Math.max(0,(b-.36)*3.2));P=54+(w-.5)*18,T=42+(w-.5)*16,E=30+(w-.5)*12;const N=70+w*52,F=92+w*54,V=34+w*18;P+=(N-P)*R,T+=(F-T)*R,E+=(V-E)*R,A+=R*w*.35;const k=f(v,d);if(k.h>0&&k.keep<.12+(1-R)*.55){const H=c[k.hue],j=Math.min(1,k.h*3),Z=k.h>.9?.82:1;P+=(H[0]*Z-P)*j,T+=(H[1]*Z-T)*j,E+=(H[2]*Z-E)*j,A+=k.h*.12}}else if(t!=="meadow"){const R=yi(t,b,w,S,f(v,d),N=>r(v,d,s[N]));P=R.r,T=R.g,E=R.b,A+=R.h,M[g]=R.glow}else{const R=b;P=62+R*40+(w-.5)*26,T=92+R*34+(w-.5)*30,E=34+R*10+(w-.5)*12;const N=Math.max(0,S-.62)*2.2;P+=(150-P)*N*.5,T+=(140-T)*N*.5,E+=(76-E)*N*.5;const F=f(v,d);if(F.h>0&&F.hue<3&&F.keep<.3&&S>.5){const V=u[F.hue],k=Math.min(1,F.h*2.5);P+=(V[0]-P)*k,T+=(V[1]-T)*k,E+=(V[2]-E)*k}}h[g]=A,p[g*4]=Math.round(Math.min(255,Math.max(0,P))),p[g*4+1]=Math.round(Math.min(255,Math.max(0,T))),p[g*4+2]=Math.round(Math.min(255,Math.max(0,E)));const U=r(v,d,s[1])*.55+r(v,d,s[2])*.45;p[g*4+3]=rt[t]==="canopy"?Math.round(U*255):Math.round((1-Math.min(1,M[g]))*255)}const C=new Uint8Array(i*i*4),D=i/40;for(let d=0;d<i;d++)for(let v=0;v<i;v++){const g=h[d*i+(v+1)%i]-h[d*i+(v+i-1)%i],b=h[(d+1)%i*i+v]-h[(d+i-1)%i*i+v],w=-g*D,S=-b*D,P=Math.hypot(w,S,1),T=(d*i+v)*4;C[T]=Math.round((w/P*.5+.5)*255),C[T+1]=Math.round((S/P*.5+.5)*255),C[T+2]=Math.round((1/P*.5+.5)*255),C[T+3]=255}return{size:i,albedo:p,normal:C}}function Si(t=23,e=2.4){const a=me(t),i=[],o=[{count:4,near:e,far:e+3,r:[.16,.3]},{count:9,near:e+3,far:9.5,r:[.2,.42]},{count:14,near:9.5,far:15,r:[.25,.55]}];for(const s of o){let r=0;for(let n=0;r<s.count&&n<600;n++){const l=Math.PI+(a()*2-1)*2,c=s.near+a()*(s.far-s.near),u=Math.sin(l)*c,m=Math.cos(l)*c,f=s.r[0]+a()*(s.r[1]-s.r[0]);if(i.some(h=>Math.hypot(h.x-u,h.z-m)<(h.r+f)*4))continue;const p=a()*.08;i.push({x:u,z:m,r:f,lean:p,leanTo:a()*Math.PI*2,seed:a()*1e6}),r++}}return i}function Ti(t=31,e=1.1){const a=me(t),i=[];for(let o=0;i.length<22&&o<800;o++){const s=Math.PI+(a()*2-1)*2.05,r=e+a()*a()*5,n=Math.sin(s)*r,l=Math.cos(s)*r,c=.32+a()*.4+r*.04;i.some(u=>Math.hypot(u.x-n,u.z-l)<(u.scale+c)*.7)||i.push({x:n,z:l,scale:c,turn:a()*Math.PI*2,seed:a()*1e6})}return i}function Gt(t,e=gt){return e+.35*Math.sin(.55*t+1.7)+.2*Math.sin(1.3*t)}function Bt(t){return-10.5+.8*Math.sin(.21*t+.4)}const bi={forest:[],meadow:[],jungle:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:6,near:1.6,far:6,tall:[1,1.6]},{kind:"under",count:26,near:1,far:5,tall:[.5,.9]}],taiga:[{kind:"pine",count:14,near:2.8,far:13,tall:[5,9]},{kind:"under",count:12,near:1,far:5,tall:[.35,.6]},{kind:"rock",count:4,near:1.4,far:6,tall:[.25,.5]}],marsh:[{kind:"under",count:30,near:.9,far:5.5,tall:[.6,1.1]},{kind:"bush",count:4,near:2,far:8,tall:[.9,1.4]}],savanna:[{kind:"tree",count:3,near:4,far:12,tall:[5,7]},{kind:"bush",count:3,near:2.5,far:9,tall:[.9,1.3]},{kind:"under",count:40,near:1,far:6,tall:[.6,1.1]},{kind:"rock",count:2,near:2,far:8,tall:[.3,.6]}],tundra:[{kind:"under",count:24,near:1,far:6,tall:[.25,.45]},{kind:"rock",count:12,near:1.2,far:9,tall:[.2,.7]}],ice:[{kind:"pine",count:3,near:8,far:13,tall:[5,7]},{kind:"rock",count:8,near:1.6,far:10,tall:[.25,.9]}],desert:[{kind:"under",count:7,near:1.4,far:7,tall:[.5,1.2]},{kind:"bush",count:1,near:3,far:8,tall:[.8,1.1]},{kind:"rock",count:14,near:1.2,far:10,tall:[.2,.8]}],volcanic:[{kind:"pine",count:4,near:3,far:12,tall:[4,6]},{kind:"under",count:6,near:1.2,far:5,tall:[.3,.5]},{kind:"rock",count:22,near:1.2,far:11,tall:[.2,1]}],alien:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:8,near:1.6,far:7,tall:[1,1.6]},{kind:"under",count:24,near:1,far:5,tall:[.5,1]}]};function Pi(t,e=gt,a=41){const i=me(a),o=[],s=rt[t]==="lake";for(const r of bi[t]){let n=0;for(let l=0;n<r.count&&l<900;l++){const c=Math.PI+(i()*2-1)*2,u=i(),m=r.near+u*(r.far-r.near),f=Math.sin(c)*m,p=Math.cos(c)*m,[h,M]=r.tall,C=h+(M-h)*(.5*u+.5*i()),D=i(),d=i()*Math.PI*2,v=p<Gt(f,e)&&p>Bt(f);if(s&&r.kind!=="under"&&v)continue;const g=r.kind==="tree"||r.kind==="pine"?.5:.35;o.some(b=>Math.hypot(b.x-f,b.z-p)<(b.scale+C)*g*.5)||(o.push({kind:r.kind,x:f,z:p,scale:C,turn:d,pick:D}),n++)}}return o}function Xe(t,e,a){const i=t[e].filter(o=>o.grounds.includes(a));return i.length>0?i:t[e].filter(o=>o.grounds.length===0)}function Ci(t){const e=(t.hueA%1+1)%1,a=Math.min(1,t.sat),i=Math.min(1,Math.max(0,t.light)),o=s=>{const r=(s+e*12)%12,n=a*Math.min(i,1-i);return i-n*Math.max(-1,Math.min(r-3,9-r,1))};return[o(0),o(8),o(4)]}const Tt=new Map;let Te=null;function vt(t){const e=Tt.get(t);if(e)return e;const a=wi(t,256),i=(l,c)=>{const u=new ot(l,a.size,a.size,pt);return u.wrapS=u.wrapT=We,u.magFilter=ft,u.minFilter=da,u.generateMipmaps=!0,u.anisotropy=4,c&&(u.colorSpace=kt),u.needsUpdate=!0,u};let o=0;const s=a.size*a.size,r=l=>Math.pow(l/255,2.2);for(let l=0;l<s;l++){const c=a.albedo.subarray(l*4,l*4+3);o+=(r(c[0])+r(c[1])+r(c[2]))/3}const n={albedo:i(a.albedo,!0),normal:i(a.normal,!1),mean:o/s};return Tt.set(t,n),n}function Di(){if(Te)return Te;const t=64,e=new Uint8Array(t*t*4);for(let a=0;a<t;a++)for(let i=0;i<t;i++){const o=Math.hypot((i+.5)/t-.5,(a+.5)/t-.5)*2,s=Math.round(255*Math.pow(Math.max(0,1-o),1.6));e.set([s,s,s,255],(a*t+i)*4)}return Te=new ot(e,t,t,pt),Te.magFilter=ft,Te.minFilter=ft,Te.needsUpdate=!0,Te}function O(t,e=1){return new fe(t).multiplyScalar(e)}function it(t){return new L(t[0],t[1],t[2]).normalize()}function Ht(t){return new J(t.sky.glowAt[0],t.sky.glowAt[1]).normalize()}function qe(t,e,a=1){const i=(t.hemi.intensity+t.ambient)/Math.PI;return{uKeyDir:{value:it(t.key.dir)},uKeyCol:{value:O(t.key.color,t.key.intensity/Math.PI)},uRimDir:{value:it(t.rim.dir)},uRimCol:{value:O(t.rim.color,t.rim.intensity/Math.PI*a)},uSkyCol:{value:O(t.hemi.sky,i)},uGndCol:{value:O(t.hemi.ground,i)},uHaze:{value:O(t.sky.horizon)},uHazeNear:{value:t.haze.near*e},uHazeFar:{value:t.haze.far*e},uGlow:{value:O(t.sky.glow)},uGlowAt:{value:Ht(t)},uGlowTight:{value:t.sky.glowTight},uInner:{value:t.ground.inner*e},uOuter:{value:t.ground.outer*e},uDim:{value:t.ground.dim}}}function Wt(t){const e=t.sky.bright??1;return{uZenith:{value:O(t.sky.zenith,e)},uHorizon:{value:O(t.sky.horizon,e)},uBelow:{value:O(t.sky.below,e)},uGlow:{value:O(t.sky.glow,e)},uGlowAt:{value:Ht(t)},uGlowTight:{value:t.sky.glowTight},uGlowFall:{value:t.sky.glowFall}}}const Ee="transpose(mat3(modelMatrix)) * cameraPosition",Ke=`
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
  return -${mi.toFixed(3)} * lake + min(hills, 1.3);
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
`,he=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`,Ei=`
varying vec3 vDir;
void main() {
  vDir = position - ${Ee};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ai=`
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
  ${he}
  #ifdef TONE_MAPPING
  // (drawn straight to the screen: a dark gradient bands in eight bits without a little
  // noise)
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor.rgb += (grain - 0.5) / 255.0;
  #endif
}`,Ri=`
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
  vCam = ${Ee};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,_i=`
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform vec3 uTint;
uniform float uTile;
uniform float uMean;
${Ke}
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
  ${he}
}`,Ui=`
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
}`,zi=`
uniform vec3 uColor;
uniform float uOpacity;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.25, 0.0, dot(c, c)) * vA * uOpacity;
  gl_FragColor = vec4(uColor, a);
  ${he}
}`,Ni=`
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vPos = position;
  vCam = ${Ee};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Fi=`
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
  ${he}
}`,Oi=`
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
  vCam = ${Ee};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Li=`
${Ke}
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
  ${he}
}`,ki=`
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
  vCam = ${Ee};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,ji=`
${Ke}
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
  ${he}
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
  vCam = ${Ee};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ii=`
${Ke}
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
  ${he}
}`,Vi=Zt,Gi=`
${Ke}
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
  ${he}
}`,Bi=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Hi=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float across = exp(-pow((vUv.x - 0.5) * 3.4, 2.0) * 2.0);
  float along = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
  gl_FragColor = vec4(uColor, across * along * uOpacity);
  ${he}
}`;function bt(t,e,a=28,i=72){const o=[0,e,0],s=[0,1,0];for(let l=1;l<=a;l++){const c=t*Math.pow(l/a,2);for(let u=0;u<i;u++){const m=u/i*Math.PI*2;o.push(Math.cos(m)*c,e,Math.sin(m)*c),s.push(0,1,0)}}const r=[];for(let l=0;l<i;l++)r.push(0,1+(l+1)%i,1+l);for(let l=1;l<a;l++)for(let c=0;c<i;c++){const u=1+(l-1)*i+c,m=1+(l-1)*i+(c+1)%i,f=1+l*i+c,p=1+l*i+(c+1)%i;r.push(u,m,f,m,p,f)}const n=new pe;return n.setAttribute("position",new Y(o,3)),n.setAttribute("normal",new Y(s,3)),n.setIndex(r),n}function Wi(t,e,a){const i=new Float32Array(a*3),o=new Float32Array(a*4);let s=49723809;const r=()=>{s=s+1831565813|0;let l=Math.imul(s^s>>>15,1|s);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296};for(let l=0;l<a;l++){const c=Math.PI+(r()*2-1)*2,u=t*(.35+r()*1.8),m=t*(.04+r()*r()*.9);i.set([Math.sin(c)*u,e+m,Math.cos(c)*u],l*3);const f=t*(.05+r()*.12);o.set([r()*100,.15+r()*.35,f,.4+r()*.6],l*4)}const n=new pe;return n.setAttribute("position",new at(i,3)),n.setAttribute("aSeed",new at(o,4)),n}const qi=7;let Pt=null;const Ki={taiga:"#5a5a54",savanna:"#7a5a40",tundra:"#6e6c66",ice:"#b8cce0",desert:"#8a6448",volcanic:"#1c1a18"},Ct=3;function Dt(t,e,a){const i=t.onBeforeCompile.bind(t),o=t.customProgramCacheKey.bind(t),s={uHazeCol:{value:O(e.sky.horizon)},uHazeNear:{value:e.haze.near*a},uHazeFar:{value:e.haze.far*a}};return t.onBeforeCompile=(r,n)=>{i(r,n),Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vHzW;`).replace("#include <project_vertex>",`#include <project_vertex>
        {
          vec4 hz = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            hz = instanceMatrix * hz;
          #endif
          vHzW = (modelMatrix * hz).xyz;
        }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vHzW;
        uniform vec3 uHazeCol;
        uniform float uHazeNear;
        uniform float uHazeFar;`).replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = mix(gl_FragColor.rgb, uHazeCol,
          smoothstep(uHazeNear, uHazeFar, length(vHzW.xz)));
        #include <tonemapping_fragment>`)},t.customProgramCacheKey=()=>`${o()}|stage-haze`,t}function Zi({scene:t,look:e,size:a,groundY:i,shore:o,lite:s}){const r=Vt[t],n=x.useMemo(()=>Pi(t,o),[t,o]),l=x.useMemo(()=>{Pt??(Pt=oa(qi));const c=Pt,m=["tree","pine","bush","under"].filter(v=>n.some(g=>g.kind===v)),f={tree:m.includes("tree")?Xe(c,"tree",r):[],pine:m.includes("pine")?Xe(c,"pine",r):[],bush:m.includes("bush")?Xe(c,"bush",r):[],under:m.includes("under")?Xe(c,"under",r):[]},p=Ka(f,m),h=Dt(ma({lite:s,sway:.6}),e,a),M=[];for(const v of m){const g=p[v];g.forEach((b,w)=>{const S=b.meshes.near;S.computeBoundingBox();const P=S.boundingBox;M.push({key:`${v}-${w}`,geometry:S,material:h,height:Math.max(.001,P.max.y-P.min.y),props:n.filter(T=>T.kind===v&&Math.min(g.length-1,Math.floor(T.pick*g.length))===w)})})}const C=n.filter(v=>v.kind==="rock");let D=null;const d=[];if(C.length>0){D=Dt(new va({color:Ki[t]??"#6a6660",roughness:t==="ice"?.35:.9,flatShading:!0}),e,a);for(let v=0;v<Ct;v++){const g=Za(31+v);d.push(g),M.push({key:`rock-${v}`,geometry:g,material:D,height:.6,props:C.filter(b=>Math.floor(b.pick*Ct)===v)})}}return{looks:p,plantMat:h,rockMat:D,rockGeos:d,meshes:M}},[n,r,t,e,a,s]);return x.useEffect(()=>()=>{var c;$a(l.looks),l.plantMat.dispose(),(c=l.rockMat)==null||c.dispose();for(const u of l.rockGeos)u.dispose()},[l]),y.jsx(y.Fragment,{children:l.meshes.filter(c=>c.props.length>0).map(c=>y.jsx(Yi,{mesh:c,size:a,groundY:i},c.key))})}const $i=new Be,Et=new ga,At=new L,Rt=new L,Qi=new L(0,1,0),Xi=new fe(1,0,0);function Yi({mesh:t,size:e,groundY:a}){const i=x.useMemo(()=>{const o=new pa(t.geometry,t.material,t.props.length);return t.props.forEach((s,r)=>{const n=s.scale*e/t.height,l=t.key.startsWith("rock")?.12*n:0;At.set(s.x*e,a-l,s.z*e),Et.setFromAxisAngle(Qi,s.turn),Rt.set(n,n,n),o.setMatrixAt(r,$i.compose(At,Et,Rt)),l||o.setColorAt(r,Xi)}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere(),o},[t,e,a]);return x.useEffect(()=>()=>{i.dispose()},[i]),y.jsx("primitive",{object:i})}function Ji(t,e){const a=t.map(o=>o.index?o.toNonIndexed():o),i=new pe;for(const o of e){const s=a[0].getAttribute(o);let r=0;for(const c of a)r+=c.getAttribute(o).count;const n=new Float32Array(r*s.itemSize);let l=0;for(const c of a){const u=c.getAttribute(o);n.set(u.array,l),l+=u.count*u.itemSize}i.setAttribute(o,new at(n,s.itemSize))}for(const o of t)o.dispose();for(const o of a)o.dispose();return i}function eo(t,e){const a=[],i=r=>{const n=r.getAttribute("uv"),l=new Float32Array(n.count);for(let c=0;c<n.count;c++)l[c]=n.getX(c);r.setAttribute("aTip",new at(l,1))};for(const r of Si(23,2.4)){const n=r.r*t,l=new xt(n*.7,n,16*t,12,12,!0);l.translate(0,16*t/2,0);const c=l.getAttribute("position");for(let u=0;u<c.count;u++){const m=c.getY(u)/t,f=1+.9*Math.pow(Math.max(0,1-m/.7),2);c.setXYZ(u,c.getX(u)*f,c.getY(u),c.getZ(u)*f)}l.rotateX(r.lean*Math.cos(r.leanTo)),l.rotateZ(r.lean*Math.sin(r.leanTo)),l.translate(r.x*t,e-.15*t,r.z*t),l.computeVertexNormals(),i(l),a.push(l)}const s=new xt(.17*t,.21*t,2.8*t,12,1);return s.rotateZ(Math.PI/2),s.rotateY(.55),s.translate(-1.9*t,e+.11*t,-2.7*t),i(s),a.push(s),Ji(a,["position","normal","aTip"])}function to(t,e){const a=[],i=[],o=[],s=new L(0,1,0),r=new L,n=new L,l=new L,c=new L,u=new L,m=(p,h,M,C)=>{const D=c.subVectors(h,p).cross(u.subVectors(M,p)).normalize();D.y<0&&D.negate();for(const d of[p,h,M])a.push(d.x,d.y,d.z);for(let d=0;d<3;d++)i.push(D.x,D.y,D.z);o.push(...C)};for(const p of Ti(31,1.1)){const h=me(Math.floor(p.seed)),M=9+Math.floor(h()*5),C=new L(p.x*t,e,p.z*t);for(let D=0;D<M;D++){const d=p.turn+D/M*Math.PI*2+(h()-.5)*.5,v=new L(Math.sin(d),0,Math.cos(d)),g=new L().crossVectors(v,s).normalize(),b=p.scale*t*(.75+h()*.35),w=.85+h()*.3,S=(T,E)=>E.copy(C).addScaledVector(v,b*.72*T).addScaledVector(s,b*w*(.9*T-.82*T*T)),P=20;for(let T=0;T<P;T++){const E=T/P,A=(T+1)/P;S(E,r),S(A,n);const U=b*(.13*Math.pow(1-E,.7)+.012);for(const R of[-1,1])l.copy(r).addScaledVector(g,R*U).addScaledVector(v,U*.35).addScaledVector(s,-U*.3),m(r,l,n,[E*.6,Math.min(1,E*.6+.45),A*.6])}}}const f=new pe;return f.setAttribute("position",new Y(a,3)),f.setAttribute("normal",new Y(i,3)),f.setAttribute("aTip",new Y(o,1)),f}function ao(t,e,a){const i=me(369911),o=[],s=[],r=new L(0,0,1),n=new L().crossVectors(a,r).normalize();for(let c=0;c<5;c++){const u=new L((i()*2-1)*4*t,e+.1*t,-(2.6+i()*5)*t),m=u.clone().addScaledVector(a,6*t),f=(.35+i()*.6)*t,p=[u.clone().addScaledVector(n,-f/2),u.clone().addScaledVector(n,f/2),m.clone().addScaledVector(n,-f),m.clone().addScaledVector(n,f)];for(const h of[0,1,2,1,3,2])o.push(p[h].x,p[h].y,p[h].z),s.push(h%2,h<2?0:1)}const l=new pe;return l.setAttribute("position",new Y(o,3)),l.setAttribute("uv",new Y(s,2)),l}function io(t,e,a){const i=me(27221),o=[],s=[],r=[],n=[],l=1.34;for(let u=0;u<7e3;u++){const m=.26+6.5*Math.pow(i(),1.6),f=i()*Math.PI*2,p=Math.sin(f)*m,h=Math.cos(f)*m;if(h<Gt(p,a)+.15||Math.hypot(p,h-l)<.7)continue;const M=1+1.6*jt.smoothstep(m,.6,3),C=(.02+.03*i())*M*(h>.3?.45:1),D=p*.7+h*.5+i(),d=.75+.45*i();for(let v=0;v<4;v++){const g=i()*Math.PI*2,b=(p+Math.cos(g)*.05*i())*t,w=(h+Math.sin(g)*.05*i())*t,S=C*(.7+.5*i())*t,P=.45*S,T=.0045*t*(.8+.4*i()),E=-Math.sin(g)*T,A=Math.cos(g)*T;o.push(b-E,e,w-A,b+E,e,w+A),o.push(b+Math.cos(g)*P,e+S,w+Math.sin(g)*P),s.push(0,0,1),r.push(D,D,D),n.push(d,d,d)}}const c=new pe;return c.setAttribute("position",new Y(o,3)),c.setAttribute("aTip",new Y(s,1)),c.setAttribute("aPhase",new Y(r,1)),c.setAttribute("aShade",new Y(n,1)),c}function oo(t,e){const a=me(32485),i=[],o=[],s=[],r=[];for(let l=0;l<3;l++){const c=.7+l*1.5,u=[];for(let h=-18;h<18;h+=.3+a()*.45){const M=.25+a()*.35,C=a()<.12,D=M*(.9+a()*.3),d=.3+a()*.3;u.push({x:h,rx:C?M*.6:M,ry:D,cy:d,pine:C,tone:.6+a()*.8})}const m=h=>Math.min(c*(.12+.05*Math.sin(h*.37+1.1)),1.3),f=i.length/3;let p=0;for(let h=-18;h<=18;h+=.06){let M=.2,C=1;for(const v of u){const g=(h-v.x)/v.rx;if(Math.abs(g)>=1)continue;const b=v.pine?(1-Math.abs(g))*v.ry*1.5:Math.sqrt(1-g*g)*v.ry,w=v.cy+b*(v.pine?1:.85);w>M&&(M=w,C=v.tone)}M>.25&&(M+=.02*(Math.sin(h*41.3+l)+Math.sin(h*67.1+1.3)));const D=Bt(h)-c,d=e+m(h)*t;i.push(h*t,d-.4*t,D*t),i.push(h*t,d+M*t,D*t),o.push(0,1),s.push(C,C),p++}for(let h=0;h<p-1;h++){const M=f+h*2;r.push(M,M+2,M+1,M+1,M+2,M+3)}}const n=new pe;return n.setAttribute("position",new Y(i,3)),n.setAttribute("aTop",new Y(o,1)),n.setAttribute("aTone",new Y(s,1)),n.setIndex(r),n}function so({look:t,size:e,groundY:a}){const i=vt("forest").albedo,o=x.useMemo(()=>{const r={uLeaves:{value:i},uDappleScale:{value:3.1*e}};return{bark:new B({vertexShader:Vi,fragmentShader:Gi,defines:{DAPPLE:""},uniforms:{...qe(t,e),...r,uBark:{value:O("#5a4a3c")},uBarkDark:{value:O("#2c241e")},uMoss:{value:O("#5d7a2e")},uSize:{value:e},uGroundY:{value:a}}}),fern:new B({vertexShader:Zt,fragmentShader:Ii,side:ht,defines:{DAPPLE:""},uniforms:{...qe(t,e,.8),...r,uDark:{value:O("#1d3311")},uLight:{value:O("#5c8a2a")}}}),shaft:new B({vertexShader:Bi,fragmentShader:Hi,transparent:!0,depthWrite:!1,blending:st,uniforms:{uColor:{value:O("#fff3cf")},uOpacity:{value:.11}}})}},[t,e,a,i]),s=x.useMemo(()=>({bark:eo(e,a),fern:to(e,a),shaft:ao(e,a,it(t.key.dir))}),[e,a,t]);return x.useEffect(()=>()=>{for(const r of Object.values(o))r.dispose()},[o]),x.useEffect(()=>()=>{for(const r of Object.values(s))r.dispose()},[s]),y.jsxs(y.Fragment,{children:[y.jsx("mesh",{geometry:s.bark,material:o.bark}),y.jsx("mesh",{geometry:s.fern,material:o.fern}),y.jsx("mesh",{geometry:s.shaft,material:o.shaft,renderOrder:2,frustumCulled:!1,userData:{noAO:!0}})]})}function ro({look:t,size:e,groundY:a,shore:i,bare:o=0}){const s=x.useMemo(()=>({grass:new B({vertexShader:ki,fragmentShader:ji,side:ht,uniforms:{...qe(t,e,.7),uTime:{value:0},uSize:{value:e},uBare:{value:0},uRoot:{value:O("#5e7f2e")},uTipCol:{value:O("#a9c561")}}}),water:new B({vertexShader:Ni,fragmentShader:Fi,transparent:!0,uniforms:{...Wt(t),uKeyDir:{value:it(t.key.dir)},uKeyCol:{value:O(t.key.color,t.key.intensity/Math.PI)},uHaze:{value:O(t.sky.horizon)},uHazeNear:{value:t.haze.near*e},uHazeFar:{value:t.haze.far*e},uDeep:{value:O("#27403f")},uTreeRefl:{value:O("#56684f")},uTime:{value:0},uSize:{value:e},uLevel:{value:mt},uShore:{value:i}}}),treeline:new B({vertexShader:Oi,fragmentShader:Li,side:ht,uniforms:{...qe(t,e),uTree:{value:O("#2d4529")},uTreeLit:{value:O("#7e9a52")}}})}),[t,e,i]),r=x.useMemo(()=>{const n=(i+.6)*e,l=-14.8*e,c=new Ft(34*e,n-l);return c.rotateX(-Math.PI/2),c.translate(0,a+mt*e,(n+l)/2),{grass:io(e,a,i),water:c,treeline:oo(e,a)}},[e,a,i]);return x.useEffect(()=>()=>{for(const n of Object.values(s))n.dispose()},[s]),x.useEffect(()=>()=>{for(const n of Object.values(r))n.dispose()},[r]),ve(n=>{s.grass.uniforms.uTime.value=n.clock.elapsedTime,s.grass.uniforms.uBare.value=o,s.water.uniforms.uTime.value=n.clock.elapsedTime}),y.jsxs(y.Fragment,{children:[y.jsx("mesh",{geometry:r.grass,material:s.grass,frustumCulled:!1,userData:{noAO:!0}}),y.jsx("mesh",{geometry:r.treeline,material:s.treeline,frustumCulled:!1,userData:{noAO:!0}}),y.jsx("mesh",{geometry:r.water,material:s.water,userData:{noAO:!0}})]})}const no=18,_t=16;function lo({look:t,size:e,shadows:a}){const i=t.key.dir,o=t.rim.dir,s=2.4*e/Math.hypot(i[0],i[1],i[2]),r=2.4*e/Math.hypot(o[0],o[1],o[2]),n=e*1.4;return y.jsxs(y.Fragment,{children:[y.jsx("hemisphereLight",{args:[t.hemi.sky,t.hemi.ground,t.hemi.intensity]}),y.jsx("ambientLight",{intensity:t.ambient}),y.jsx("directionalLight",{position:[i[0]*s,i[1]*s,i[2]*s],color:t.key.color,intensity:t.key.intensity,castShadow:a,"shadow-mapSize":[1024,1024],"shadow-bias":-.006,"shadow-normalBias":e*.02,"shadow-camera-left":-n,"shadow-camera-right":n,"shadow-camera-top":n,"shadow-camera-bottom":-n,"shadow-camera-near":e*.2,"shadow-camera-far":e*6}),y.jsx("directionalLight",{position:[o[0]*r,o[1]*r,o[2]*r],color:t.rim.color,intensity:t.rim.intensity})]})}function co({scene:t,look:e,wades:a,size:i,groundY:o,height:s,footprint:r,shadows:n,blob:l,lite:c=!1,bare:u=0}){const m=K(S=>S.gl),f=K(S=>S.scene),p=x.useRef(null),h=vt(t),M=rt[t],C=M==="canopy"?vt("forest").albedo:null,D=t==="volcanic"||t==="alien"?xi[t]:null,d=a?pi(o,s,i):o,v=a?di:gt;x.useEffect(()=>{const S=f.environment,P=f.environmentRotation.clone();return f.environment=ei(m,e),()=>{f.environment=S,f.environmentRotation.copy(P)}},[m,f,e]);const g=x.useMemo(()=>{const S=C?{uLeaves:{value:C},uDappleScale:{value:3.1*i}}:{};return{sky:new B({vertexShader:Ei,fragmentShader:Ai,side:xa,depthWrite:!1,defines:C?{CANOPY:""}:{},uniforms:{...Wt(e),uLeaves:{value:C},uGap:{value:O("#eef4d2",1.3)}}}),ground:new B({vertexShader:Ri,fragmentShader:_i,defines:{...M==="canopy"?{DAPPLE:""}:{},...M==="lake"?{LAKE:""}:{},...D?{GLOW:""}:{}},uniforms:{...qe(e,i,.6),...S,uGlowCol:{value:new fe(...D??[0,0,0])},uTime:{value:0},uAlbedo:{value:h.albedo},uNormal:{value:h.normal},uMean:{value:h.mean},uTint:{value:O(e.ground.tint)},uTile:{value:e.ground.tile*i},uSize:{value:i},uShore:{value:v},uMud:{value:O("#4a3c2a")}}}),motes:new B({vertexShader:Ui,fragmentShader:zi,transparent:!0,depthWrite:!1,blending:st,uniforms:{uTime:{value:0},uPx:{value:900},uSize:{value:e.motes.size*i},uInner:{value:e.ground.inner*i*1.4},uOuter:{value:e.ground.outer*i},uColor:{value:O(e.motes.color)},uOpacity:{value:e.motes.opacity}}})}},[e,i,h,C,M,D,v]),b=x.useMemo(()=>({sky:new Ma(no*i,48,24),ground:M==="lake"?bt(_t*i,d,60,160):bt(_t*i,d),motes:e.motes.count>0?Wi(i,d,e.motes.count):null}),[i,d,e,M]);x.useEffect(()=>()=>{for(const S of Object.values(g))S.dispose()},[g]),x.useEffect(()=>()=>{var S;b.sky.dispose(),b.ground.dispose(),(S=b.motes)==null||S.dispose()},[b]);const w=x.useMemo(()=>new J,[]);return ve(S=>{const P=p.current;if(!P)return;const T=S.camera.position,E=Math.atan2(T.x,T.z);P.rotation.y=E,f.environmentRotation.set(0,E,0),g.motes.uniforms.uTime.value=S.clock.elapsedTime,g.ground.uniforms.uTime.value=S.clock.elapsedTime;const A=S.camera;S.gl.getDrawingBufferSize(w);const U=Math.tan(jt.degToRad(A.fov)/2);g.motes.uniforms.uPx.value=w.y/(2*U)}),y.jsxs(y.Fragment,{children:[y.jsx("color",{attach:"background",args:[e.sky.horizon]}),y.jsxs("group",{ref:p,children:[y.jsx(lo,{look:e,size:i,shadows:n}),y.jsx("mesh",{geometry:b.sky,material:g.sky,renderOrder:1,frustumCulled:!1,userData:{noAO:!0}}),y.jsx("mesh",{geometry:b.ground,material:g.ground}),M==="canopy"&&y.jsx(so,{look:e,size:i,groundY:d}),M==="lake"&&y.jsx(ro,{look:e,size:i,groundY:d,shore:v,bare:u}),y.jsx(Zi,{scene:t,look:e,size:i,groundY:d,shore:v,lite:c}),b.motes&&y.jsx("points",{geometry:b.motes,material:g.motes,frustumCulled:!1,userData:{noAO:!0}})]}),n&&!a&&y.jsxs("mesh",{position:[0,o+i*.0015,0],rotation:[-Math.PI/2,0,0],receiveShadow:!0,renderOrder:1,userData:{noAO:!0},children:[y.jsx("planeGeometry",{args:[i*3.2,i*3.2]}),y.jsx("shadowMaterial",{transparent:!0,opacity:.5,depthWrite:!1})]}),l&&!a&&y.jsxs("mesh",{position:[0,o+i*.003,0],rotation:[-Math.PI/2,0,0],scale:[r[0]*1.3,r[1]*1.3,1],renderOrder:1,userData:{noAO:!0},children:[y.jsx("planeGeometry",{args:[1,1]}),y.jsx("meshBasicMaterial",{color:0,alphaMap:Di(),transparent:!0,opacity:.62,depthWrite:!1})]})]})}const He={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Pe{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const uo=new ya(-1,1,1,-1,0,1);class fo extends pe{constructor(){super(),this.setAttribute("position",new Y([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Y([0,2,0,0,2,0],2))}}const ho=new fo;class nt{constructor(e){this._mesh=new Ot(ho,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $t extends Pe{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof B?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ce.clone(e.uniforms),this.material=new B({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new nt(this.material)}render(e,a,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ut extends Pe{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,i){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(n),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class mo extends Pe{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vo{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const i=e.getSize(new J);this._width=i.width,this._height=i.height,a=new ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:be}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $t(He),this.copyPass.material.blending=le,this.clock=new wa}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let i=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Ut!==void 0&&(r instanceof Ut?i=!0:r instanceof mo&&(i=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new J);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class po extends Pe{constructor(e,a,i=null,o=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new fe}render(e,a,i){const o=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const Ye={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new J},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Be},cameraProjectionMatrixInverse:{value:new Be},cameraWorldMatrix:{value:new Be},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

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
		}`},Je={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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
		}`};function go(t=5){const e=Math.floor(t)%2===0?Math.floor(t)+1:Math.floor(t),a=xo(e),i=a.length,o=new Uint8Array(i*4);for(let r=0;r<i;++r){const n=a[r],l=2*Math.PI*n/i,c=new L(Math.cos(l),Math.sin(l),0).normalize();o[r*4]=(c.x*.5+.5)*255,o[r*4+1]=(c.y*.5+.5)*255,o[r*4+2]=127,o[r*4+3]=255}const s=new ot(o,e,e);return s.wrapS=We,s.wrapT=We,s.needsUpdate=!0,s}function xo(t){const e=Math.floor(t)%2===0?Math.floor(t)+1:Math.floor(t),a=e*e,i=Array(a).fill(0);let o=Math.floor(e/2),s=e-1;for(let r=1;r<=a;){if(o===-1&&s===e?(s=e-2,o=0):(s===e&&(s=0),o<0&&(o=e-1)),i[o*e+s]!==0){s-=2,o++;continue}else i[o*e+s]=r++;s++,o--}return i}const et={defines:{SAMPLES:16,SAMPLE_VECTORS:Qt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new J},cameraProjectionMatrixInverse:{value:new Be},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Qt(t,e,a){const i=Mo(t,e,a);let o="vec3[SAMPLES](";for(let s=0;s<t;s++){const r=i[s];o+=`vec3(${r.x}, ${r.y}, ${r.z})${s<t-1?",":")"}`}return o}function Mo(t,e,a){const i=[];for(let o=0;o<t;o++){const s=2*Math.PI*e*o/t,r=Math.pow(o/(t-1),a);i.push(new L(Math.cos(s),Math.sin(s),r))}return i}class yo{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let a=0;a<256;a++)this.p[a]=Math.floor(e.random()*256);this.perm=[];for(let a=0;a<512;a++)this.perm[a]=this.p[a&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,a,i){return e[0]*a+e[1]*i}dot3(e,a,i,o){return e[0]*a+e[1]*i+e[2]*o}dot4(e,a,i,o,s){return e[0]*a+e[1]*i+e[2]*o+e[3]*s}noise(e,a){let i,o,s;const r=.5*(Math.sqrt(3)-1),n=(e+a)*r,l=Math.floor(e+n),c=Math.floor(a+n),u=(3-Math.sqrt(3))/6,m=(l+c)*u,f=l-m,p=c-m,h=e-f,M=a-p;let C,D;h>M?(C=1,D=0):(C=0,D=1);const d=h-C+u,v=M-D+u,g=h-1+2*u,b=M-1+2*u,w=l&255,S=c&255,P=this.perm[w+this.perm[S]]%12,T=this.perm[w+C+this.perm[S+D]]%12,E=this.perm[w+1+this.perm[S+1]]%12;let A=.5-h*h-M*M;A<0?i=0:(A*=A,i=A*A*this.dot(this.grad3[P],h,M));let U=.5-d*d-v*v;U<0?o=0:(U*=U,o=U*U*this.dot(this.grad3[T],d,v));let R=.5-g*g-b*b;return R<0?s=0:(R*=R,s=R*R*this.dot(this.grad3[E],g,b)),70*(i+o+s)}noise3d(e,a,i){let o,s,r,n;const c=(e+a+i)*.3333333333333333,u=Math.floor(e+c),m=Math.floor(a+c),f=Math.floor(i+c),p=1/6,h=(u+m+f)*p,M=u-h,C=m-h,D=f-h,d=e-M,v=a-C,g=i-D;let b,w,S,P,T,E;d>=v?v>=g?(b=1,w=0,S=0,P=1,T=1,E=0):d>=g?(b=1,w=0,S=0,P=1,T=0,E=1):(b=0,w=0,S=1,P=1,T=0,E=1):v<g?(b=0,w=0,S=1,P=0,T=1,E=1):d<g?(b=0,w=1,S=0,P=0,T=1,E=1):(b=0,w=1,S=0,P=1,T=1,E=0);const A=d-b+p,U=v-w+p,R=g-S+p,N=d-P+2*p,F=v-T+2*p,V=g-E+2*p,k=d-1+3*p,H=v-1+3*p,j=g-1+3*p,Z=u&255,$=m&255,se=f&255,ge=this.perm[Z+this.perm[$+this.perm[se]]]%12,xe=this.perm[Z+b+this.perm[$+w+this.perm[se+S]]]%12,Me=this.perm[Z+P+this.perm[$+T+this.perm[se+E]]]%12,re=this.perm[Z+1+this.perm[$+1+this.perm[se+1]]]%12;let te=.6-d*d-v*v-g*g;te<0?o=0:(te*=te,o=te*te*this.dot3(this.grad3[ge],d,v,g));let ae=.6-A*A-U*U-R*R;ae<0?s=0:(ae*=ae,s=ae*ae*this.dot3(this.grad3[xe],A,U,R));let ie=.6-N*N-F*F-V*V;ie<0?r=0:(ie*=ie,r=ie*ie*this.dot3(this.grad3[Me],N,F,V));let W=.6-k*k-H*H-j*j;return W<0?n=0:(W*=W,n=W*W*this.dot3(this.grad3[re],k,H,j)),32*(o+s+r+n)}noise4d(e,a,i,o){const s=this.grad4,r=this.simplex,n=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,m,f,p,h;const M=(e+a+i+o)*l,C=Math.floor(e+M),D=Math.floor(a+M),d=Math.floor(i+M),v=Math.floor(o+M),g=(C+D+d+v)*c,b=C-g,w=D-g,S=d-g,P=v-g,T=e-b,E=a-w,A=i-S,U=o-P,R=T>E?32:0,N=T>A?16:0,F=E>A?8:0,V=T>U?4:0,k=E>U?2:0,H=A>U?1:0,j=R+N+F+V+k+H,Z=r[j][0]>=3?1:0,$=r[j][1]>=3?1:0,se=r[j][2]>=3?1:0,ge=r[j][3]>=3?1:0,xe=r[j][0]>=2?1:0,Me=r[j][1]>=2?1:0,re=r[j][2]>=2?1:0,te=r[j][3]>=2?1:0,ae=r[j][0]>=1?1:0,ie=r[j][1]>=1?1:0,W=r[j][2]>=1?1:0,G=r[j][3]>=1?1:0,ye=T-Z+c,Ae=E-$+c,Re=A-se+c,_e=U-ge+c,we=T-xe+2*c,Ce=E-Me+2*c,Ue=A-re+2*c,_=U-te+2*c,z=T-ae+3*c,q=E-ie+3*c,Q=A-W+3*c,I=U-G+3*c,ee=T-1+4*c,Se=E-1+4*c,ze=A-1+4*c,lt=U-1+4*c,Ne=C&255,Fe=D&255,Oe=d&255,Le=v&255,Xt=n[Ne+n[Fe+n[Oe+n[Le]]]]%32,Yt=n[Ne+Z+n[Fe+$+n[Oe+se+n[Le+ge]]]]%32,Jt=n[Ne+xe+n[Fe+Me+n[Oe+re+n[Le+te]]]]%32,ea=n[Ne+ae+n[Fe+ie+n[Oe+W+n[Le+G]]]]%32,ta=n[Ne+1+n[Fe+1+n[Oe+1+n[Le+1]]]]%32;let ke=.6-T*T-E*E-A*A-U*U;ke<0?u=0:(ke*=ke,u=ke*ke*this.dot4(s[Xt],T,E,A,U));let je=.6-ye*ye-Ae*Ae-Re*Re-_e*_e;je<0?m=0:(je*=je,m=je*je*this.dot4(s[Yt],ye,Ae,Re,_e));let Ie=.6-we*we-Ce*Ce-Ue*Ue-_*_;Ie<0?f=0:(Ie*=Ie,f=Ie*Ie*this.dot4(s[Jt],we,Ce,Ue,_));let Ve=.6-z*z-q*q-Q*Q-I*I;Ve<0?p=0:(Ve*=Ve,p=Ve*Ve*this.dot4(s[ea],z,q,Q,I));let Ge=.6-ee*ee-Se*Se-ze*ze-lt*lt;return Ge<0?h=0:(Ge*=Ge,h=Ge*Ge*this.dot4(s[ta],ee,Se,ze,lt)),27*(u+m+f+p+h)}}class oe extends Pe{constructor(e,a,i,o,s,r,n){super(),this.width=i!==void 0?i:512,this.height=o!==void 0?o:512,this.clear=!0,this.camera=a,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=go(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new ue(this.width,this.height,{type:be}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new B({defines:Object.assign({},Ye.defines),uniforms:ce.clone(Ye.uniforms),vertexShader:Ye.vertexShader,fragmentShader:Ye.fragmentShader,blending:le,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Sa,this.normalMaterial.blending=le,this.pdMaterial=new B({defines:Object.assign({},et.defines),uniforms:ce.clone(et.uniforms),vertexShader:et.vertexShader,fragmentShader:et.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new B({defines:Object.assign({},Je.defines),uniforms:ce.clone(Je.uniforms),vertexShader:Je.vertexShader,fragmentShader:Je.fragmentShader,blending:le}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new B({uniforms:ce.clone(He.uniforms),vertexShader:He.vertexShader,fragmentShader:He.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:yt,blendDst:Qe,blendEquation:$e,blendSrcAlpha:Mt,blendDstAlpha:Qe,blendEquationAlpha:$e}),this.blendMaterial=new B({uniforms:ce.clone(ut.uniforms),vertexShader:ut.vertexShader,fragmentShader:ut.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ta,blendSrc:yt,blendDst:Qe,blendEquation:$e,blendSrcAlpha:Mt,blendDstAlpha:Qe,blendEquationAlpha:$e}),this.fsQuad=new nt(null),this.originalClearColor=new fe,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),n!==void 0&&this.updatePdMaterial(n)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,a){e!==void 0?(this.depthTexture=e,this.normalTexture=a,this._renderGBuffer=!1):(this.depthTexture=new ba,this.depthTexture.format=Pa,this.depthTexture.type=Ca,this.normalRenderTarget=new ue(this.width,this.height,{minFilter:wt,magFilter:wt,type:be,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,o=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=o,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=o,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let a=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,a=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,a=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,a=!0),a&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Qt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,a,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case oe.OUTPUT.Off:break;case oe.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case oe.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case oe.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case oe.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:a);break;case oe.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case oe.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:a);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,a,i,o,s){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,o!=null&&(e.setClearColor(o),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=a,this.fsQuad.render(e),e.autoClear=n,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,a,i,o,s){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,o=a.clearColor||o,s=a.clearAlpha||s,o!=null&&(e.setClearColor(o),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=a,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=n,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,a){this.width=e,this.height=a,this.gtaoRenderTarget.setSize(e,a),this.normalRenderTarget.setSize(e,a),this.pdRenderTarget.setSize(e,a),this.gtaoMaterial.uniforms.resolution.value.set(e,a),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,a),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(i){a.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(i){const o=a.get(i);i.visible=o}),a.clear()}generateNoise(e=64){const a=new yo,i=e*e*4,o=new Uint8Array(i);for(let r=0;r<e;r++)for(let n=0;n<e;n++){const l=r,c=n;o[(r*e+n)*4]=(a.noise(l,c)*.5+.5)*255,o[(r*e+n)*4+1]=(a.noise(l+e,c)*.5+.5)*255,o[(r*e+n)*4+2]=(a.noise(l,c+e)*.5+.5)*255,o[(r*e+n)*4+3]=(a.noise(l+e,c+e)*.5+.5)*255}const s=new ot(o,e,e,pt,Da);return s.wrapS=We,s.wrapT=We,s.needsUpdate=!0,s}}oe.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const wo={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class De extends Pe{constructor(e,a,i,o){super(),this.strength=a!==void 0?a:1,this.radius=i,this.threshold=o,this.resolution=e!==void 0?new J(e.x,e.y):new J(256,256),this.clearColor=new fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ue(s,r,{type:be}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const f=new ue(s,r,{type:be});f.texture.name="UnrealBloomPass.h"+m,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new ue(s,r,{type:be});p.texture.name="UnrealBloomPass.v"+m,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),r=Math.round(r/2)}const n=wo;this.highPassUniforms=ce.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new B({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new J(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=He;this.copyUniforms=ce.clone(u.uniforms),this.blendMaterial=new B({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:st,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fe,this.oldClearAlpha=1,this.basic=new Ea,this.fsQuad=new nt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,a){let i=Math.round(e/2),o=Math.round(a/2);this.renderTargetBright.setSize(i,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,o),this.renderTargetsVertical[s].setSize(i,o),this.separableBlurMaterials[s].uniforms.invSize.value=new J(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(e,a,i,o,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=De.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=De.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const a=[];for(let i=0;i<e;i++)a.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new B({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new J(.5,.5)},direction:{value:new J(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new B({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}De.BlurDirectionX=new J(1,0);De.BlurDirectionY=new J(0,1);const So={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class To extends Pe{constructor(){super();const e=So;this.uniforms=ce.clone(e.uniforms),this.material=new It({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new nt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Aa.getTransfer(this._outputColorSpace)===Ra&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oa&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bo extends oe{overrideVisibility(){super.overrideVisibility(),this.scene.traverse(e=>{const a=e.material,i=Array.isArray(a)?a.some(o=>o.transparent):!!(a!=null&&a.transparent);(e.userData.noAO||i)&&(e.visible=!1)})}}const Po=`
precision highp float;
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Co=`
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
}`;function Do(t,e,a,i){const o=new ue(1,1,{type:be,samples:4}),s=new vo(t,o),r=[new po(e,a)];let n=null;i==="full"&&(n=new bo(e,a,1,1),n.updateGtaoMaterial({distanceExponent:1.4,scale:1,samples:12}),n.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),n.blendIntensity=.85,r.push(n));const l=new De(new J(1,1),0,0,1);r.push(l),r.push(new To);const c=new It({vertexShader:Po,fragmentShader:Co,uniforms:{tDiffuse:{value:null},uShadows:{value:new L},uHighlights:{value:new L},uSaturation:{value:1},uContrast:{value:1}},depthTest:!1,depthWrite:!1});r.push(new $t(c));for(const m of r)s.addPass(m);return{composer:s,passes:r,tune:(m,f)=>{Object.assign(l,m.bloom),c.uniforms.uShadows.value.set(...m.grade.shadows),c.uniforms.uHighlights.value.set(...m.grade.highlights),c.uniforms.uSaturation.value=m.grade.saturation,c.uniforms.uContrast.value=m.grade.contrast,n==null||n.updateGtaoMaterial({radius:f*.16,thickness:f*.12})}}}function Eo({level:t,look:e,size:a,onReady:i}){const o=K(h=>h.gl),s=K(h=>h.scene),r=K(h=>h.camera),n=K(h=>h.size.width),l=K(h=>h.size.height),c=K(h=>h.viewport.dpr),u=x.useMemo(()=>Do(o,s,r,t),[o,s,r,t]),m=x.useMemo(()=>({}),[u,e,a]),[f,p]=x.useState(null);return x.useLayoutEffect(()=>u.tune(e,a),[u,e,a]),x.useLayoutEffect(()=>{u.composer.setPixelRatio(c),u.composer.setSize(n,l)},[u,n,l,c]),x.useLayoutEffect(()=>{const h=o.compile;return o.compile=(M,C,D)=>{const d=o.getRenderTarget(),v=o.getActiveCubeFace(),g=o.getActiveMipmapLevel();o.setRenderTarget(u.composer.readBuffer);try{return h.call(o,M,C,D)}finally{o.setRenderTarget(d,v,g)}},()=>{o.compile=h}},[o,u]),x.useEffect(()=>{let h=!0;i(!1);const{composer:M}=u,C=()=>{const d=tt(o);M.renderToScreen=!1;try{M.render(0)}finally{M.renderToScreen=!0,o.setRenderTarget(null)}return La(o),tt(o)-d},D=requestAnimationFrame(async()=>{for(let d=0;h&&d<6&&C()!==0;d++)await Lt(o);h&&(p(m),i(!0))});return()=>{h=!1,cancelAnimationFrame(D)}},[m,u,o]),x.useEffect(()=>()=>{for(const h of u.passes)h.dispose();u.composer.dispose()},[u]),ve((h,M)=>{f===m&&u.composer.render(M)},1),null}function Ao(){return"default"}const Ro=!1,_o=null;function Uo({size:t,focus:e,view:a}){const i=K(s=>s.camera),o=K(s=>s.controls);return x.useEffect(()=>{const s=Ao(),[r,n,l]=[0,0,0],c=a&&s==="default"?a.distance:1.65,u=t*c;if(s==="front")i.position.set(r+u*.2,n+u*.3,l+u*.95);else if(s==="side")i.position.set(r+u*1,n+u*.28,l+u*.16);else if(a&&s==="default"){const m=Math.cos(a.elevation);i.position.set(u*Math.sin(zt)*m,u*Math.sin(a.elevation),u*Math.cos(zt)*m)}else i.position.set(r+u*.52,n+u*.42,l+u*.78);i.near=Math.max(.02,t*.01),i.far=t*30,i.updateProjectionMatrix(),o&&(o.target.set(r,n,l),o.update())},[t,i,o,e,a]),null}const zt=Math.atan2(.52,.78);function zo({covers:t,onClearing:e}){const a=K(n=>n.camera),i=K(n=>n.gl.domElement),o=K(n=>n.invalidate),{width:s,height:r}=K(n=>n.size);return x.useLayoutEffect(()=>{const n=()=>{const c=i.getBoundingClientRect(),u=[];for(const p of t){if(!p)continue;const h=p.getBoundingClientRect();h.width>0&&h.height>0&&u.push({x:h.left-c.left,y:h.top-c.top,w:h.width,h:h.height})}const m=Ya(s,r,u),f=Ja(s,r,m);f?a.setViewOffset(f.fullWidth,f.fullHeight,f.x,f.y,f.width,f.height):a.clearViewOffset(),e==null||e(m),o()};n();const l=new ResizeObserver(n);for(const c of t)c&&l.observe(c);return()=>{l.disconnect(),a.clearViewOffset()}},[a,i,o,s,r,t,e]),null}function No({y:t,radius:e}){const a=x.useMemo(()=>{const i=document.createElement("canvas");i.width=i.height=128;const o=i.getContext("2d"),s=o.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,190,130,0.02)"),s.addColorStop(.22,"rgba(255,190,130,0.08)"),s.addColorStop(.4,"rgba(255,186,126,0.13)"),s.addColorStop(.7,"rgba(255,180,120,0.05)"),s.addColorStop(1,"rgba(255,180,120,0)"),o.fillStyle=s,o.fillRect(0,0,128,128);const r=new Ga(i);return r.colorSpace=kt,r},[]);return x.useEffect(()=>()=>a.dispose(),[a]),y.jsxs("mesh",{position:[0,t+.012,0],rotation:[-Math.PI/2,0,0],renderOrder:1,children:[y.jsx("circleGeometry",{args:[e,40]}),y.jsx("meshBasicMaterial",{map:a,transparent:!0,depthWrite:!1,blending:st,toneMapped:!1})]})}function $o({phenotype:t,motion:e="stand",backdrop:a=!1,paused:i=!1,onSlow:o,onShown:s,onStatus:r,covers:n,scene:l}){const c=sa(),u=ra(_=>_.menuOpen),[m,f]=x.useState(!1);x.useEffect(()=>{window.__cambrianFreeze=(_=!0)=>f(!!_)},[]);const[p,h]=x.useState(!1),[M,C]=x.useState(!1),[D]=x.useState(()=>!na()||Ro),[d,v]=x.useState(D?"probing":"still"),[g,b]=x.useState(!1),[w,S]=x.useState(null),[P,T]=x.useState(!1),[E,A]=x.useState(!1),U=x.useRef(!1),R=x.useRef(o);R.current=o;const N=x.useCallback((_,z)=>{var Q;v(_);let q=!1;_==="still"?(A(!1),z.first&&(q=Ze.getState().autoLower("slow"),q&&T(!0),(Q=R.current)==null||Q.call(R))):_==="live"&&(!a&&z.first&&z.ms>X.smoothMs&&Ze.getState().autoLower("slow")&&T(!0),a&&!U.current&&z.ms<=X.roomyMs&&Ze.getState().quality.furShells>0&&(U.current=!0,A(!0),h(!1))),q||S(JSON.stringify(Ze.getState().quality))},[a]),F=x.useMemo(()=>{const _=t.genomeRef,z=hi(Nt(t),{covering:_.covering.type,coat:Ci(_.palette)}),q=_o??l??z.scene;return{scene:q,wades:z.wades&&rt[q]==="lake"}},[t,l]),V=St[F.scene],k=a?"off":c.stagePost,[H,j]=x.useState(!1),Z=p&&(k==="off"||H),$=x.useRef(null),se=x.useCallback(_=>{const z=$.current;z&&(z.style.setProperty("--vx",`${_.x+_.w/2}px`),z.style.setProperty("--vy",`${_.y+_.h/2}px`),z.style.setProperty("--vw",`${_.w*.72}px`),z.style.setProperty("--vh",`${_.h*.8}px`))},[]),ge=JSON.stringify(c),xe=!Z||!M||!g?"shaders":D&&(d==="probing"||w!==ge)?"measuring":"ready",Me=x.useMemo(()=>({step:xe,still:d==="still",lowered:P}),[xe,d,P]),re=x.useRef(r);re.current=r,x.useEffect(()=>{var _;(_=re.current)==null||_.call(re,Me)},[Me]);const te=m||u||i,ae=te||d!=="live",ie=a||ca?null:M?d==="still"?"still":null:"wait";x.useEffect(()=>{const{min:_,max:z}=t.bounds,q=[z[0]-_[0],z[1]-_[1],z[2]-_[2]],Q={};for(const I of t.nodes)I.terminal&&I.terminal!=="none"&&(Q[I.terminal]=(Q[I.terminal]??0)+1);window.__cambrian={nodeCount:t.nodes.length,edgeCount:t.edges.length,seed:t.genomeRef.seed,symmetry:t.genomeRef.symmetry,dims:q.map(I=>+I.toFixed(2)),maxRadius:+Math.max(...t.nodes.map(I=>I.radius)).toFixed(2),terminals:Q,covering:t.genomeRef.covering.type,motion:e,pace:d,stage:F.scene}},[t,e,d,F]);const{center:W,size:G,groundY:ye,height:Ae,footprint:Re}=x.useMemo(()=>{const{min:_,max:z}=t.bounds,q=[(_[0]+z[0])/2,(_[1]+z[1])/2,(_[2]+z[2])/2],Q=Math.max(z[0]-_[0],z[1]-_[1],z[2]-_[2],.6),I=a?.04:Q*.004,ee=z[1]-_[1],Se=[z[0]-_[0],z[2]-_[2]];return{center:q,size:Q,groundY:-ee/2-I,height:ee,footprint:Se}},[t,a]),_e=x.useMemo(()=>{const _=t.nodes.filter(I=>I.terminal==="mouth"||I.terminal==="eye");if(_.length===0)return null;const z=[0,0,0];for(const I of _)for(let ee=0;ee<3;ee++)z[ee]+=I.pos[ee];const q=[z[0]/_.length-W[0],z[1]/_.length-W[1],z[2]/_.length-W[2]];let Q=.2;for(const I of _){const ee=I.pos[0]-W[0]-q[0],Se=I.pos[1]-W[1]-q[1],ze=I.pos[2]-W[2]-q[2];Q=Math.max(Q,Math.hypot(ee,Se,ze)+I.radius)}return{pt:q,r:Q}},[t,W]),we=G*1.65,Ce=!m,Ue=Ce&&e!=="stand";return y.jsxs(y.Fragment,{children:[y.jsxs(Qa,{frameloop:Z?ae?"demand":"always":"never",gl:{preserveDrawingBuffer:!1},shadows:c.shadows,dpr:la(c,2),camera:{position:[we*.52,we*.42,we*.78],fov:42},children:[y.jsx(ka,{}),y.jsx(ja,{onChange:b}),!p&&y.jsx(Ia,{onReady:()=>h(!0),timeoutMs:2e4,patient:!0}),D&&y.jsx(ui,{pace:d,idle:te||!Z,stage:ge,onPace:N}),!M&&y.jsx(Fo,{onDrawn:()=>{C(!0),s==null||s()}}),Ue&&d==="still"&&!te&&y.jsx(Oo,{}),a?y.jsxs(y.Fragment,{children:[y.jsx("hemisphereLight",{args:["#cfe0ff","#2a2620",.55]}),y.jsx("ambientLight",{intensity:.22}),y.jsx("directionalLight",{position:[G*1.2,G*1.8,G*1],intensity:1.15,castShadow:c.shadows,"shadow-mapSize":[1024,1024],"shadow-bias":-4e-4}),y.jsx("directionalLight",{position:[-G*1,G*.6,-G*.8],intensity:.35,color:"#a7c0ff"}),y.jsx(ti,{})]}):y.jsx(co,{scene:F.scene,look:V,wades:F.wades,size:G,groundY:ye,height:Ae,footprint:Re,shadows:c.shadows,blob:c.contactShadow===0,lite:c.plantLite}),l&&St[l].hemi.intensity<=.6&&y.jsxs(y.Fragment,{children:[y.jsx("directionalLight",{position:[G*.7,G*.9,G*1.3],intensity:1.5,color:"#ffe2b8"}),y.jsx(No,{y:ye,radius:G*1.6})]}),k!=="off"&&y.jsx(Eo,{level:k,look:V,size:G,onReady:j},k),y.jsx("group",{position:[-W[0],-W[1],-W[2]],children:y.jsx(Vo,{phenotype:t,motion:e,alive:Ce,best:c.heroSkin,fur:a&&!E?0:c.furShells})}),c.contactShadow>0&&(a||!F.wades)&&y.jsx(oi,{position:[0,ye+(a?0:G*.002),0],scale:G*2.4,blur:2.2,opacity:a?.5:.62,far:G,resolution:c.contactShadow},c.contactShadow),y.jsx(Xa,{makeDefault:!0,target:[0,0,0],dampingFactor:Va,enableDamping:!ae,enablePan:!1,minDistance:G*.7,maxDistance:G*7,maxPolarAngle:a?Math.PI:Math.PI/2-.04}),y.jsx(Uo,{size:G,focus:_e,view:a?null:V.camera}),n&&n.length>0&&y.jsx(zo,{covers:n,onClearing:se})]},"creature-canvas"),!a&&y.jsx("div",{ref:$,className:"stage-vignette",style:{"--edge":V.vignette}}),ie==="wait"&&y.jsx("p",{className:"stage-says",children:"Loading"}),ie==="still"&&y.jsx("p",{className:"stage-says",children:"Animation paused: graphics are slow. Drag to turn."})]})}function Fo({onDrawn:t}){const e=x.useRef(!1);return ve(()=>{e.current||(e.current=!0,t())}),null}function Oo(){const t=K(e=>e.invalidate);return x.useEffect(()=>{let e=0,a=0;const i=()=>{const o=performance.now();t(),e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>{a=window.setTimeout(i,Math.max(250,(performance.now()-o)*2))})})};return i(),()=>{cancelAnimationFrame(e),clearTimeout(a)}},[t]),null}function Lo(t){return dt(t)}function ko(t,e){return e&&!t.template.rest?.25:0}const jo=.6,Io=.3;function Vo({phenotype:t,motion:e,alive:a,best:i,fur:o}){const s=x.useMemo(()=>a?Ba(t):null,[t,a]),r=x.useMemo(()=>Nt(t),[t]),n=Lo(r);ve((m,f)=>{if(!s)return;const p=e==="run"?r.sprint:e==="walk"?r.speed*jo:ko(s,n);qa(s,{dt:Math.min(f,Io),speed:p,cruise:r.speed,sleep:0,eat:0,swim:n,turn:0,idle:e==="stand"?1:0})});const[l,c]=x.useState(null),u=!a||l===t;return x.useEffect(()=>{if(!a)return;let m=null;const f=setTimeout(()=>{m=Ha(t,{quality:i,carved:!1,rigged:!0},()=>c(t))},150);return()=>{clearTimeout(f),m==null||m()}},[t,a,i]),y.jsx(Wa,{phenotype:t,rig:s,carved:!s,quality:u?i:"low",fur:o})}export{$o as C,ui as F,zo as L,Ko as M,Vt as S,qo as W,_o as a,Fo as b,Ci as c,co as d,St as e,Eo as f,oi as g,ko as h,Zo as p,Lo as s};
