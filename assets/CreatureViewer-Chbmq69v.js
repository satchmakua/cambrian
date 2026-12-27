import{r as x,B as aa,b as me,cO as ia,cP as oa,j as M,R as sa,o as ra,a5 as na,a1 as $e,aQ as Nt,a2 as la,cQ as ca}from"./index-B3H6HjYF.js";import{i as q,t as ue,P as Ft,v as Ot,w as ua,C as fe,S as H,u as ve,_ as fa,x as ha,y as Lt,p as at,B as pe,e as it,F as X,z as st,A as pt,L as ft,R as qe,G as da,d as kt,H as Y,V as O,J as ma,M as va,N as pa,Q as ga,b as He,O as rt,D as ht,T as xt,j as jt,U as xa,X as Ma,Y as ya,Z as ce,$ as be,a0 as le,a1 as wa,a2 as Sa,a3 as Qe,a4 as Xe,a5 as Mt,a6 as yt,a7 as Ta,a8 as ba,a9 as Pa,aa as Ca,ab as wt,ac as Da,g as Ea,ad as It,ae as Aa,af as Ra,ag as _a,ah as Ua,ai as za,aj as Na,ak as Fa,al as Oa,am as La,K as ka,k as ja,W as Ia,a as Va,an as Ga,l as Ba,s as Ha,ao as Wa}from"./plantLook-DA0MsgTE.js";import{p as qa,r as Ka,d as Za,C as $a,O as Qa,c as Xa,l as Ya}from"./rockShape--gF5H4OG.js";import{s as Ja,S as ei,a as ti}from"./framing-B2PsvzGI.js";const ai={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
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
  `},oi=x.forwardRef(({scale:t=10,frames:e=1/0,opacity:i=1,width:a=1,height:o=1,blur:s=1,near:r=0,far:n=10,resolution:l=512,smooth:u=!0,color:c="#000000",depthWrite:p=!1,renderOrder:f,...h},m)=>{const y=x.useRef(null),C=q(N=>N.scene),D=q(N=>N.gl),v=x.useRef(null);a=a*(Array.isArray(t)?t[0]:t||1),o=o*(Array.isArray(t)?t[1]:t||1);const[d,g,b,w,S,P,T]=x.useMemo(()=>{const N=new ue(l,l),k=new ue(l,l);k.texture.generateMipmaps=N.texture.generateMipmaps=!1;const I=new Ft(a,o).rotateX(Math.PI/2),L=new Ot(I),G=new ua;G.depthTest=G.depthWrite=!1,G.onBeforeCompile=K=>{K.uniforms={...K.uniforms,ucolor:{value:new fe(c)}},K.fragmentShader=K.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),K.fragmentShader=K.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};const j=new H(ai),Q=new H(ii);return Q.depthTest=j.depthTest=!1,[N,I,G,L,j,Q,k]},[l,a,o,t,c]),E=N=>{w.visible=!0,w.material=S,S.uniforms.tDiffuse.value=d.texture,S.uniforms.h.value=N*1/256,D.setRenderTarget(T),D.render(w,v.current),w.material=P,P.uniforms.tDiffuse.value=T.texture,P.uniforms.v.value=N*1/256,D.setRenderTarget(d),D.render(w,v.current),w.visible=!1};let A=0,U,R;return ve(()=>{v.current&&(e===1/0||A<e)&&(A++,U=C.background,R=C.overrideMaterial,y.current.visible=!1,C.background=null,C.overrideMaterial=b,D.setRenderTarget(d),D.render(C,v.current),E(s),u&&E(s*.4),D.setRenderTarget(null),y.current.visible=!0,C.overrideMaterial=R,C.background=U)}),x.useImperativeHandle(m,()=>y.current,[]),x.createElement("group",fa({"rotation-x":Math.PI/2},h,{ref:y}),x.createElement("mesh",{renderOrder:f,geometry:g,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},x.createElement("meshBasicMaterial",{transparent:!0,map:d.texture,opacity:i,depthWrite:p})),x.createElement("orthographicCamera",{ref:v,args:[-a/2,a/2,o/2,-o/2,r,n]}))}),Wo=42;function si(t){if(t.length===0)return 0;const e=[...t].sort((a,o)=>a-o),i=e.length>>1;return e.length%2?e[i]:(e[i-1]+e[i])/2}const $={slowMs:100,smoothMs:33,probes:2,sureMs:1e3,roomyMs:12,settleMs:300,calmRun:5,calmMs:50,calmWaitMs:3e3,gapMs:250,gapRun:3,restMs:1e4,retryMs:1e4,retryMaxMs:3e5};function ri(t){if(t.length===0)return"probing";const e=Math.min(...t);return e<=$.smoothMs?"live":t.length<$.probes&&e<=$.sureMs?"probing":e<=$.slowMs?"live":"still"}function ni(t){return{pace:"probing",stage:t,primed:!1,costs:[],first:!0,cost:0,slowRun:0,restUntil:0,retryAt:0,retryMs:$.retryMs}}function li(t,e){switch(e.type){case"primed":return t.pace==="probing"&&!t.primed?{...t,primed:!0}:t;case"timed":{if(t.pace!=="probing")return t;const i=[...t.costs,e.ms],a=ri(i);if(a==="probing")return{...t,costs:i};const o={...t,pace:a,costs:[],first:!1,cost:Math.min(...i),slowRun:0};return a==="live"?{...o,restUntil:e.now+$.restMs,retryMs:$.retryMs}:{...o,retryAt:e.now+t.retryMs,retryMs:Math.min(t.retryMs*2,$.retryMaxMs)}}case"frame":{if(t.pace!=="live")return t;const i=e.hidden||e.now<t.restUntil||e.dt<=$.gapMs?0:t.slowRun+1;return i>=$.gapRun?{...t,pace:"probing",costs:[],slowRun:0}:i===t.slowRun?t:{...t,slowRun:i}}case"stage":return e.stage===t.stage?t:t.pace==="live"?{...t,stage:e.stage}:{...t,stage:e.stage,pace:"probing",primed:!1,costs:[],retryMs:$.retryMs};case"retry":return t.pace==="still"&&e.now>=t.retryAt?{...t,pace:"probing",costs:[]}:t}}const ci=new Uint8Array(4);function qo({run:t,skipMs:e=600,ms:i=2e3,onDone:a}){const o=x.useRef(null),s=x.useRef(a);return s.current=a,x.useEffect(()=>{o.current=t?{from:performance.now()+e,last:0,dts:[]}:null},[t,e]),ve(()=>{const r=o.current;if(!r)return;const n=performance.now();if(document.hidden){o.current={from:n+e,last:0,dts:[]};return}n>=r.from&&r.last>0&&r.dts.push(n-r.last),r.last=n;const l=n-r.from;l>=i&&(r.dts.length>=3||l>=i*4)&&(o.current=null,s.current(r.dts.length?si(r.dts):l))}),null}function ui({pace:t,idle:e,stage:i,onPace:a}){const o=q(c=>c.get),s=q(c=>c.invalidate),r=x.useRef(0),n=x.useRef(null);n.current||(n.current=ni(i));const l=x.useRef(a);l.current=a;const u=x.useCallback(c=>{const p=n.current,f=n.current=li(p,c);f.pace!==p.pace&&l.current(f.pace,{first:p.first,ms:f.cost})},[]);return ve((c,p)=>{r.current++,e||u({type:"frame",dt:p*1e3,now:performance.now(),hidden:document.hidden})}),x.useEffect(()=>u({type:"stage",stage:i}),[i,u]),x.useEffect(()=>{if(e||t!=="probing")return;let c=!0,p=0,f=0;const h=r.current,m=()=>{let v=0;try{const d=o();if(ha(d.gl)>0){Lt(d.gl).then(()=>{c&&(s(),C())});return}const g=at(d.gl),b=performance.now();d.advance(b,!1);const w=d.gl.getContext();if(w.readPixels(0,0,1,1,w.RGBA,w.UNSIGNED_BYTE,ci),v=performance.now()-b,at(d.gl)>g){C();return}}catch{}u({type:"timed",ms:v,now:performance.now()}),c&&n.current.pace==="probing"&&C()},y=()=>{let v=0,d=0;const g=performance.now(),b=w=>{c&&(d=v>0&&w-v<$.calmMs?d+1:0,v=w,d>=$.calmRun||w-g>$.calmWaitMs?m():p=requestAnimationFrame(b))};p=requestAnimationFrame(b)},C=()=>f=window.setTimeout(y,$.settleMs),D=()=>{c&&(r.current>h?(u({type:"primed"}),p=requestAnimationFrame(C)):p=requestAnimationFrame(D))};return n.current.primed?C():(s(),p=requestAnimationFrame(D)),()=>{c=!1,cancelAnimationFrame(p),clearTimeout(f)}},[t,e,i,o,s,u]),x.useEffect(()=>{if(e||t!=="still")return;let c=0;const p=f=>{c=window.setTimeout(()=>{if(document.hidden)return p(5e3);u({type:"retry",now:performance.now()}),n.current.pace==="still"&&p(50)},f)};return p(Math.max(0,n.current.retryAt-performance.now())),()=>clearTimeout(c)},[t,e,u]),null}function dt(t){return t.habitat==="water"||t.locomotion==="swim"}const nt={forest:"canopy",jungle:"canopy",taiga:"canopy",meadow:"lake",marsh:"lake",savanna:"open",tundra:"open",ice:"open",desert:"open",volcanic:"open",alien:"open"},Vt={forest:"wood",meadow:"meadow",jungle:"jungle",taiga:"taiga",marsh:"marsh",savanna:"savanna",tundra:"tundra",ice:"ice",desert:"desert",volcanic:"volcanic",alien:"alien"},fi={fur:["taiga","tundra","ice","forest"],feathers:["savanna","meadow","tundra"],scales:["desert","savanna","jungle"],plates:["volcanic","desert","tundra"],chitin:["jungle","forest","desert"],slime:["marsh","jungle"],skin:["forest","jungle","savanna","meadow"],crystal:["alien"]};function hi(t,e){if(!e)return dt(t)?{scene:"meadow",wades:!0}:{scene:t.habitat==="land"&&!t.flies&&!t.glides?"forest":"meadow",wades:!1};if(dt(t))return{scene:t.habitat==="water"?"meadow":"marsh",wades:!0};if(t.flies)return{scene:"meadow",wades:!1};if(t.glides)return{scene:"jungle",wades:!1};if(t.habitat==="amphibious")return{scene:"marsh",wades:!1};const i=fi[e.covering];let a=i[0],o=1/0;for(const s of i){const r=aa[Vt[s]],n=Math.hypot((r>>16&255)/255-e.coat[0],(r>>8&255)/255-e.coat[1],(r&255)/255-e.coat[2]);n<o-.02&&(o=n,a=s)}return{scene:a,wades:!1}}function Ko(t){if(t.plan==="coil"||t.plan==="spire"||t.plan==="bladder"||t.glow>.35)return"alien";const i=t.leaf.count===0&&t.crown.fill<.05;return i&&t.bark.light<.12?"volcanic":t.plan==="cactus"||i&&t.thorns.density>.4?"desert":t.plan==="conifer"?"taiga":t.plan==="palm"||t.plan==="vine"?"jungle":t.plan==="reed"||ia(t.plan)?"marsh":t.plan==="fern"||t.plan==="fungus"?"forest":t.crown.shape==="umbrella"?"savanna":t.leaf.shape==="broad"&&t.leaf.length>1.2?"jungle":t.deciduous&&t.stem.height<1.2?"tundra":"meadow"}const gt=-2.5,di=.6,mt=-.06,mi=.24,vi=.15;function pi(t,e,i){return t+vi*e-mt*i}const gi={forest:{sky:{zenith:"#1f2e1b",horizon:"#7b9772",below:"#3b4630",glow:"#b9cf8e",glowAt:[.3,-1],glowTight:2,glowFall:3},haze:{near:2.2,far:12},ground:{tint:"#ffffff",inner:1.3,outer:3.6,dim:.5,tile:1.7},key:{dir:[-.3,1.7,.55],color:"#fff2d8",intensity:2},rim:{dir:[.7,.8,-1],color:"#c4e0b0",intensity:1.3},hemi:{sky:"#a9c896",ground:"#4b4226",intensity:.6},ambient:.12,camera:{elevation:.24,distance:1.38},motes:{count:70,color:"#f2ecbe",size:.006,opacity:.32},bloom:{strength:.3,radius:.45,threshold:.92},grade:{shadows:[.94,1.02,1],highlights:[1.04,1.02,.94],saturation:1,contrast:1.05},vignette:.45},meadow:{sky:{zenith:"#4a82c4",horizon:"#9dbfe0",below:"#7d8b6a",glow:"#ffe6bd",glowAt:[-1,-.25],glowTight:3,glowFall:2.5,bright:1.5},haze:{near:4,far:28},ground:{tint:"#ffffff",inner:2.2,outer:7,dim:.8,tile:1.4},key:{dir:[-.62,.62,.62],color:"#fff0da",intensity:2.1},rim:{dir:[.8,.7,-1],color:"#d2e4ff",intensity:1.2},hemi:{sky:"#bcd6f2",ground:"#5c6c3a",intensity:.62},ambient:.14,camera:{elevation:.24,distance:1.38},motes:{count:26,color:"#fff8dc",size:.005,opacity:.22},bloom:{strength:.26,radius:.4,threshold:.94},grade:{shadows:[.96,1,1.04],highlights:[1.03,1.01,.96],saturation:1.02,contrast:1.03},vignette:.32}};function ne(t,e){return{sky:{...t.sky,...e.sky},haze:{...t.haze,...e.haze},ground:{...t.ground,...e.ground},key:{...t.key,...e.key},rim:{...t.rim,...e.rim},hemi:{...t.hemi,...e.hemi},ambient:e.ambient??t.ambient,camera:t.camera,motes:{...t.motes,...e.motes},bloom:{...t.bloom,...e.bloom},grade:{...t.grade,...e.grade},vignette:e.vignette??t.vignette}}const{forest:ct,meadow:de}=gi,St={forest:ct,meadow:de,jungle:ne(ct,{sky:{zenith:"#101c12",horizon:"#4d6b45",below:"#22301c",glow:"#9fbf6a"},haze:{near:1.6,far:9},ground:{dim:.42},key:{color:"#ffeccc",intensity:1.7},hemi:{sky:"#7fa36c",ground:"#2c2a16",intensity:.5},motes:{count:110,color:"#d8e8a0",opacity:.28},grade:{saturation:1.08,contrast:1.08},vignette:.55}),taiga:ne(ct,{sky:{zenith:"#2a3340",horizon:"#8a9aa0",below:"#3a4036",glow:"#d8dcc8"},haze:{near:2.4,far:13},key:{color:"#f4ecdc",intensity:1.8},rim:{color:"#c8d8e8"},hemi:{sky:"#b0bcc4",ground:"#4a3a26"},motes:{count:40,color:"#eef0e8"},grade:{shadows:[.94,.99,1.05],saturation:.9}}),marsh:ne(de,{sky:{zenith:"#5e6f78",horizon:"#aab4a8",below:"#5c6448",glow:"#e8e0c0",bright:1.2},haze:{near:2.5,far:16},key:{color:"#f4ecd8",intensity:1.7},hemi:{sky:"#b8c4bc",ground:"#4c5430"},motes:{count:60,color:"#f0f0e0",size:.006,opacity:.2},grade:{saturation:.88}}),savanna:ne(de,{sky:{zenith:"#5a8ac0",horizon:"#e8d4a8",below:"#9a8050",glow:"#ffd890",glowAt:[-1,-.2],glowTight:2.5,bright:1.6},haze:{near:5,far:28},key:{dir:[-.75,.5,.55],color:"#ffe2b0",intensity:2.3},rim:{color:"#ffe0c0"},hemi:{sky:"#d0dcec",ground:"#8a6a38"},motes:{count:30,color:"#f8e4a8"},grade:{highlights:[1.06,1,.9],saturation:1.05}}),tundra:ne(de,{sky:{zenith:"#5d7896",horizon:"#c3ccd0",below:"#77786a",glow:"#f2e4c8",glowAt:[-1,-.3],bright:1.4},haze:{near:4,far:26},ground:{dim:.75,tile:1.5},key:{dir:[-.7,.45,.6],color:"#ffe6c8",intensity:2},rim:{color:"#d4e2f4"},hemi:{sky:"#c8d4e0",ground:"#6a6650"},motes:{count:20},grade:{saturation:.85}}),ice:ne(de,{sky:{zenith:"#3f6fae",horizon:"#cfe0f0",below:"#b8c8d8",glow:"#fff4e0",bright:1.7},haze:{near:5,far:30},key:{color:"#fff6ea",intensity:2.2},rim:{color:"#c4dcff",intensity:1.4},hemi:{sky:"#d4e4f8",ground:"#a8b8cc",intensity:.75},motes:{count:50,color:"#ffffff",size:.004,opacity:.35},bloom:{strength:.32,threshold:.88},grade:{shadows:[.92,.98,1.08],highlights:[1.02,1.02,1],saturation:.9,contrast:1.04}}),desert:ne(de,{sky:{zenith:"#4f86c2",horizon:"#e6d6b8",below:"#b89a70",glow:"#fff0d0",glowAt:[-.6,-1],bright:1.7},haze:{near:4,far:24},key:{dir:[-.4,1.2,.5],color:"#fff4e0",intensity:2.5},rim:{color:"#ffe8c8",intensity:1},hemi:{sky:"#d8e0ec",ground:"#a07a4c",intensity:.7},motes:{count:30,color:"#f0dcb0"},grade:{highlights:[1.05,1.01,.93],contrast:1.06},vignette:.3}),volcanic:ne(de,{sky:{zenith:"#2a2628",horizon:"#6a5a52",below:"#2a2220",glow:"#ff7a3a",glowAt:[.5,-1],glowTight:2,glowFall:3,bright:1},haze:{near:2.5,far:14},ground:{dim:.5,tile:2.6},key:{dir:[-.3,1.4,.5],color:"#ffd8b8",intensity:1.6},rim:{color:"#ff8a50",intensity:1.6},hemi:{sky:"#7a6e6a",ground:"#5a2a18",intensity:.55},motes:{count:80,color:"#ff9a50",size:.005,opacity:.5},bloom:{strength:.4,threshold:.8},grade:{shadows:[1,.96,.94],highlights:[1.06,.98,.9],saturation:.9,contrast:1.1},vignette:.5}),alien:ne(de,{sky:{zenith:"#1c1430",horizon:"#5a4a78",below:"#2a2038",glow:"#9ae8d0",glowTight:2.5,bright:1},haze:{near:2.2,far:12},ground:{tile:2.6},key:{dir:[-.3,1.5,.6],color:"#e8dcff",intensity:1.5},rim:{color:"#7af0d8",intensity:1.6},hemi:{sky:"#8a7ab0",ground:"#2a4a44",intensity:.6},motes:{count:90,color:"#a8ffe0",size:.006,opacity:.45},bloom:{strength:.45,threshold:.82},grade:{shadows:[1,.95,1.08],highlights:[1,1.04,1.02],saturation:1.05,contrast:1.08},vignette:.5})},xi={volcanic:[.8,.13,.02],alien:[.16,.6,.48]},Mi={forest:28,meadow:40,jungle:16,taiga:60,marsh:40,savanna:40,tundra:22,ice:40,desert:26,volcanic:30,alien:34};function yi(t,e,i,a,o,s){const r=(f,h,m)=>f+(h-f)*m,n=(f,h,m)=>Math.min(1,Math.max(0,(m-f)/(h-f))),l=i-.5,u={r:0,g:0,b:0,h:0,glow:0},c=(f,h)=>{u.r=r(u.r,f[0],h),u.g=r(u.g,f[1],h),u.b=r(u.b,f[2],h)},p=(f,h)=>1-n(0,h,Math.abs(f-.5));switch(t){case"jungle":{if(c([30+l*14,26+l*12,16+l*8],1),c([38+i*30,62+i*34,22+i*10],n(.42,.7,e)),o.h>0&&o.keep<.5){const f=[[70,52,26],[58,64,28],[84,60,30],[46,40,22],[76,72,34]][o.hue];c(f,Math.min(1,o.h*3)),u.h+=o.h*.15}break}case"taiga":{c([92+l*30,54+l*18,30+l*10],1);const f=n(.5,.72,e)*.85;c([84+i*30,96+i*30,62+i*14],f),o.h>0&&o.keep<.7&&c([66,38,22],Math.min(1,o.h*2)*.7),u.h+=i*.1;break}case"marsh":{c([46+e*24+l*20,66+e*26+l*24,34+l*10],1),c([36,34,24],n(.6,.75,a)*.8),c([132,124,66],n(.68,.85,e)*.5);break}case"savanna":{c([172+l*30,144+l*26,78+l*14],1),c([122,124,62],n(.55,.8,e)*.6),c([150,84,50],n(.66,.8,a)*.7),u.h+=i*.12;break}case"tundra":{if(c([96+l*24,94+l*22,66+l*14],1),c([150,150,124],n(.5,.8,s(2))*.45),c([120,72,48],n(.62,.85,s(1))*.35),o.h>0&&o.keep<.4){const f=104+o.hue*12;c([f,f,f-6],Math.min(1,o.h*4)),u.h+=o.h*.4}break}case"ice":{const f=n(.35,.65,e);c([228+l*16,234+l*14,244+l*8],1),c([176,200,234],(1-f)*.55),u.h+=e*.6+i*.08;break}case"desert":{const f=.5+.5*Math.sin((a*2+e*3)*Math.PI*2);c([204+l*18,164+l*16,112+l*12],1),c([176,136,92],(1-f)*.35),u.h+=f*.18,o.h>0&&o.keep<.18&&(c([132+o.hue*8,98,70],Math.min(1,o.h*4)),u.h+=o.h*.3);break}case"volcanic":{const f=n(.6,.78,e);c([20+l*16,18+l*14,17+l*12],1),c([92+l*20,88+l*18,84+l*16],f);const h=p(s(2),.026)*(1-f)*n(.56,.7,s(1));c([90,22,8],h),u.glow=h,u.h+=(1-f)*i*.5-h*.4;break}case"alien":{c([52+l*20,36+l*16,64+l*22],1),c([30,58,60],n(.55,.8,e)*.6);const f=p(s(2),.024)*n(.5,.66,s(0)),h=o.h>0&&o.keep<.1?Math.min(1,o.h*3):0,m=Math.max(f,h);c([90,220,190],m*.6),u.glow=m,u.h+=i*.15+h*.2;break}}return u}function wi(t,e=256,i=5){const a=e,o=me(i),s=[4,8,16,32,64].map(v=>({p:v,v:Float32Array.from({length:v*v},()=>o())})),r=(v,d,g)=>{const b=v/a*g.p,w=d/a*g.p,S=Math.floor(b),P=Math.floor(w),T=(b-S)*(b-S)*(3-2*(b-S)),E=(w-P)*(w-P)*(3-2*(w-P)),A=(N,k)=>g.v[(k%g.p+g.p)%g.p*g.p+(N%g.p+g.p)%g.p],U=A(S,P)+(A(S+1,P)-A(S,P))*T,R=A(S,P+1)+(A(S+1,P+1)-A(S,P+1))*T;return U+(R-U)*E},n=Mi[t],l=t==="forest"||t==="jungle"||t==="taiga",u=[[108,78,46],[124,90,52],[92,64,40],[78,56,36],[116,96,60]],c=[[236,232,214],[238,204,90],[196,170,220]],p=Array.from({length:n*n},()=>({x:o(),y:o(),turn:o()*Math.PI,len:.3+o()*.3,wide:.14+o()*.12,hue:Math.floor(o()*5),keep:o()})),f=(v,d)=>{const g=v/a*n,b=d/a*n,w=Math.floor(g),S=Math.floor(b);let P=0,T=0,E=1;for(let A=-1;A<=1;A++)for(let U=-1;U<=1;U++){const R=p[((S+A)%n+n)%n*n+((w+U)%n+n)%n],N=g-(w+U+R.x),k=b-(S+A+R.y),I=(N*Math.cos(R.turn)+k*Math.sin(R.turn))/R.len,L=(-N*Math.sin(R.turn)+k*Math.cos(R.turn))/R.wide,G=l?I*I+L*L:(N*N+k*k)/.012;G<1&&1-G>P&&(P=1-G,T=R.hue,E=R.keep)}return{h:P,hue:T,keep:E}},h=new Uint8Array(a*a*4),m=new Float32Array(a*a),y=new Float32Array(a*a);for(let v=0;v<a;v++)for(let d=0;d<a;d++){const g=v*a+d,b=r(d,v,s[0])*.6+r(d,v,s[1])*.4,w=r(d,v,s[3])*.5+r(d,v,s[4])*.5,S=r(d,v,s[2]);let P,T,E,A=S*.4+w*.25;if(t==="forest"){const R=Math.min(1,Math.max(0,(b-.36)*3.2));P=54+(w-.5)*18,T=42+(w-.5)*16,E=30+(w-.5)*12;const N=70+w*52,k=92+w*54,I=34+w*18;P+=(N-P)*R,T+=(k-T)*R,E+=(I-E)*R,A+=R*w*.35;const L=f(d,v);if(L.h>0&&L.keep<.12+(1-R)*.55){const G=u[L.hue],j=Math.min(1,L.h*3),Q=L.h>.9?.82:1;P+=(G[0]*Q-P)*j,T+=(G[1]*Q-T)*j,E+=(G[2]*Q-E)*j,A+=L.h*.12}}else if(t!=="meadow"){const R=yi(t,b,w,S,f(d,v),N=>r(d,v,s[N]));P=R.r,T=R.g,E=R.b,A+=R.h,y[g]=R.glow}else{const R=b;P=62+R*40+(w-.5)*26,T=92+R*34+(w-.5)*30,E=34+R*10+(w-.5)*12;const N=Math.max(0,S-.62)*2.2;P+=(150-P)*N*.5,T+=(140-T)*N*.5,E+=(76-E)*N*.5;const k=f(d,v);if(k.h>0&&k.hue<3&&k.keep<.3&&S>.5){const I=c[k.hue],L=Math.min(1,k.h*2.5);P+=(I[0]-P)*L,T+=(I[1]-T)*L,E+=(I[2]-E)*L}}m[g]=A,h[g*4]=Math.round(Math.min(255,Math.max(0,P))),h[g*4+1]=Math.round(Math.min(255,Math.max(0,T))),h[g*4+2]=Math.round(Math.min(255,Math.max(0,E)));const U=r(d,v,s[1])*.55+r(d,v,s[2])*.45;h[g*4+3]=nt[t]==="canopy"?Math.round(U*255):Math.round((1-Math.min(1,y[g]))*255)}const C=new Uint8Array(a*a*4),D=a/40;for(let v=0;v<a;v++)for(let d=0;d<a;d++){const g=m[v*a+(d+1)%a]-m[v*a+(d+a-1)%a],b=m[(v+1)%a*a+d]-m[(v+a-1)%a*a+d],w=-g*D,S=-b*D,P=Math.hypot(w,S,1),T=(v*a+d)*4;C[T]=Math.round((w/P*.5+.5)*255),C[T+1]=Math.round((S/P*.5+.5)*255),C[T+2]=Math.round((1/P*.5+.5)*255),C[T+3]=255}return{size:a,albedo:h,normal:C}}function Si(t=23,e=2.4){const i=me(t),a=[],o=[{count:4,near:e,far:e+3,r:[.16,.3]},{count:9,near:e+3,far:9.5,r:[.2,.42]},{count:14,near:9.5,far:15,r:[.25,.55]}];for(const s of o){let r=0;for(let n=0;r<s.count&&n<600;n++){const l=Math.PI+(i()*2-1)*2,u=s.near+i()*(s.far-s.near),c=Math.sin(l)*u,p=Math.cos(l)*u,f=s.r[0]+i()*(s.r[1]-s.r[0]);if(a.some(m=>Math.hypot(m.x-c,m.z-p)<(m.r+f)*4))continue;const h=i()*.08;a.push({x:c,z:p,r:f,lean:h,leanTo:i()*Math.PI*2,seed:i()*1e6}),r++}}return a}function Ti(t=31,e=1.1){const i=me(t),a=[];for(let o=0;a.length<22&&o<800;o++){const s=Math.PI+(i()*2-1)*2.05,r=e+i()*i()*5,n=Math.sin(s)*r,l=Math.cos(s)*r,u=.32+i()*.4+r*.04;a.some(c=>Math.hypot(c.x-n,c.z-l)<(c.scale+u)*.7)||a.push({x:n,z:l,scale:u,turn:i()*Math.PI*2,seed:i()*1e6})}return a}function Gt(t,e=gt){return e+.35*Math.sin(.55*t+1.7)+.2*Math.sin(1.3*t)}function Bt(t){return-10.5+.8*Math.sin(.21*t+.4)}const bi={forest:[],meadow:[],jungle:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:6,near:1.6,far:6,tall:[1,1.6]},{kind:"under",count:26,near:1,far:5,tall:[.5,.9]}],taiga:[{kind:"pine",count:14,near:2.8,far:13,tall:[5,9]},{kind:"under",count:12,near:1,far:5,tall:[.35,.6]},{kind:"rock",count:4,near:1.4,far:6,tall:[.25,.5]}],marsh:[{kind:"under",count:30,near:.9,far:5.5,tall:[.6,1.1]},{kind:"bush",count:4,near:2,far:8,tall:[.9,1.4]}],savanna:[{kind:"tree",count:3,near:4,far:12,tall:[5,7]},{kind:"bush",count:3,near:2.5,far:9,tall:[.9,1.3]},{kind:"under",count:40,near:1,far:6,tall:[.6,1.1]},{kind:"rock",count:2,near:2,far:8,tall:[.3,.6]}],tundra:[{kind:"under",count:24,near:1,far:6,tall:[.25,.45]},{kind:"rock",count:12,near:1.2,far:9,tall:[.2,.7]}],ice:[{kind:"pine",count:3,near:8,far:13,tall:[5,7]},{kind:"rock",count:8,near:1.6,far:10,tall:[.25,.9]}],desert:[{kind:"under",count:7,near:1.4,far:7,tall:[.5,1.2]},{kind:"bush",count:1,near:3,far:8,tall:[.8,1.1]},{kind:"rock",count:14,near:1.2,far:10,tall:[.2,.8]}],volcanic:[{kind:"pine",count:4,near:3,far:12,tall:[4,6]},{kind:"under",count:6,near:1.2,far:5,tall:[.3,.5]},{kind:"rock",count:22,near:1.2,far:11,tall:[.2,1]}],alien:[{kind:"tree",count:7,near:3,far:12,tall:[5,8]},{kind:"bush",count:8,near:1.6,far:7,tall:[1,1.6]},{kind:"under",count:24,near:1,far:5,tall:[.5,1]}]};function Pi(t,e=gt,i=41){const a=me(i),o=[],s=nt[t]==="lake";for(const r of bi[t]){let n=0;for(let l=0;n<r.count&&l<900;l++){const u=Math.PI+(a()*2-1)*2,c=a(),p=r.near+c*(r.far-r.near),f=Math.sin(u)*p,h=Math.cos(u)*p,[m,y]=r.tall,C=m+(y-m)*(.5*c+.5*a()),D=a(),v=a()*Math.PI*2,d=h<Gt(f,e)&&h>Bt(f);if(s&&r.kind!=="under"&&d)continue;const g=r.kind==="tree"||r.kind==="pine"?.5:.35;o.some(b=>Math.hypot(b.x-f,b.z-h)<(b.scale+C)*g*.5)||(o.push({kind:r.kind,x:f,z:h,scale:C,turn:v,pick:D}),n++)}}return o}function Ye(t,e,i){const a=t[e].filter(o=>o.grounds.includes(i));return a.length>0?a:t[e].filter(o=>o.grounds.length===0)}function Ci(t){const e=(t.hueA%1+1)%1,i=Math.min(1,t.sat),a=Math.min(1,Math.max(0,t.light)),o=s=>{const r=(s+e*12)%12,n=i*Math.min(a,1-a);return a-n*Math.max(-1,Math.min(r-3,9-r,1))};return[o(0),o(8),o(4)]}const Tt=new Map;let Te=null;function vt(t){const e=Tt.get(t);if(e)return e;const i=wi(t,256),a=(l,u)=>{const c=new st(l,i.size,i.size,pt);return c.wrapS=c.wrapT=qe,c.magFilter=ft,c.minFilter=da,c.generateMipmaps=!0,c.anisotropy=4,u&&(c.colorSpace=kt),c.needsUpdate=!0,c};let o=0;const s=i.size*i.size,r=l=>Math.pow(l/255,2.2);for(let l=0;l<s;l++){const u=i.albedo.subarray(l*4,l*4+3);o+=(r(u[0])+r(u[1])+r(u[2]))/3}const n={albedo:a(i.albedo,!0),normal:a(i.normal,!1),mean:o/s};return Tt.set(t,n),n}function Di(){if(Te)return Te;const t=64,e=new Uint8Array(t*t*4);for(let i=0;i<t;i++)for(let a=0;a<t;a++){const o=Math.hypot((a+.5)/t-.5,(i+.5)/t-.5)*2,s=Math.round(255*Math.pow(Math.max(0,1-o),1.6));e.set([s,s,s,255],(i*t+a)*4)}return Te=new st(e,t,t,pt),Te.magFilter=ft,Te.minFilter=ft,Te.needsUpdate=!0,Te}function F(t,e=1){return new fe(t).multiplyScalar(e)}function ot(t){return new O(t[0],t[1],t[2]).normalize()}function Ht(t){return new Y(t.sky.glowAt[0],t.sky.glowAt[1]).normalize()}function Ke(t,e,i=1){const a=(t.hemi.intensity+t.ambient)/Math.PI;return{uKeyDir:{value:ot(t.key.dir)},uKeyCol:{value:F(t.key.color,t.key.intensity/Math.PI)},uRimDir:{value:ot(t.rim.dir)},uRimCol:{value:F(t.rim.color,t.rim.intensity/Math.PI*i)},uSkyCol:{value:F(t.hemi.sky,a)},uGndCol:{value:F(t.hemi.ground,a)},uHaze:{value:F(t.sky.horizon)},uHazeNear:{value:t.haze.near*e},uHazeFar:{value:t.haze.far*e},uGlow:{value:F(t.sky.glow)},uGlowAt:{value:Ht(t)},uGlowTight:{value:t.sky.glowTight},uInner:{value:t.ground.inner*e},uOuter:{value:t.ground.outer*e},uDim:{value:t.ground.dim}}}function Wt(t){const e=t.sky.bright??1;return{uZenith:{value:F(t.sky.zenith,e)},uHorizon:{value:F(t.sky.horizon,e)},uBelow:{value:F(t.sky.below,e)},uGlow:{value:F(t.sky.glow,e)},uGlowAt:{value:Ht(t)},uGlowTight:{value:t.sky.glowTight},uGlowFall:{value:t.sky.glowFall}}}const Ae="transpose(mat3(modelMatrix)) * cameraPosition",Ze=`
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
  vDir = position - ${Ae};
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
  vCam = ${Ae};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,_i=`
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
  vCam = ${Ae};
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
  vCam = ${Ae};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Li=`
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
  vCam = ${Ae};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,ji=`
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
  vCam = ${Ae};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ii=`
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
  ${he}
}`,Vi=Zt,Gi=`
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
}`;function bt(t,e,i=28,a=72){const o=[0,e,0],s=[0,1,0];for(let l=1;l<=i;l++){const u=t*Math.pow(l/i,2);for(let c=0;c<a;c++){const p=c/a*Math.PI*2;o.push(Math.cos(p)*u,e,Math.sin(p)*u),s.push(0,1,0)}}const r=[];for(let l=0;l<a;l++)r.push(0,1+(l+1)%a,1+l);for(let l=1;l<i;l++)for(let u=0;u<a;u++){const c=1+(l-1)*a+u,p=1+(l-1)*a+(u+1)%a,f=1+l*a+u,h=1+l*a+(u+1)%a;r.push(c,p,f,p,h,f)}const n=new pe;return n.setAttribute("position",new X(o,3)),n.setAttribute("normal",new X(s,3)),n.setIndex(r),n}function Wi(t,e,i){const a=new Float32Array(i*3),o=new Float32Array(i*4);let s=49723809;const r=()=>{s=s+1831565813|0;let l=Math.imul(s^s>>>15,1|s);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296};for(let l=0;l<i;l++){const u=Math.PI+(r()*2-1)*2,c=t*(.35+r()*1.8),p=t*(.04+r()*r()*.9);a.set([Math.sin(u)*c,e+p,Math.cos(u)*c],l*3);const f=t*(.05+r()*.12);o.set([r()*100,.15+r()*.35,f,.4+r()*.6],l*4)}const n=new pe;return n.setAttribute("position",new it(a,3)),n.setAttribute("aSeed",new it(o,4)),n}const qi=7;let Pt=null;const Ki={taiga:"#5a5a54",savanna:"#7a5a40",tundra:"#6e6c66",ice:"#b8cce0",desert:"#8a6448",volcanic:"#1c1a18"},Ct=3;function Dt(t,e,i){const a=t.onBeforeCompile.bind(t),o=t.customProgramCacheKey.bind(t),s={uHazeCol:{value:F(e.sky.horizon)},uHazeNear:{value:e.haze.near*i},uHazeFar:{value:e.haze.far*i}};return t.onBeforeCompile=(r,n)=>{a(r,n),Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        #include <tonemapping_fragment>`)},t.customProgramCacheKey=()=>`${o()}|stage-haze`,t}function Zi({scene:t,look:e,size:i,groundY:a,shore:o,lite:s}){const r=Vt[t],n=x.useMemo(()=>Pi(t,o),[t,o]),l=x.useMemo(()=>{Pt??(Pt=oa(qi));const u=Pt,p=["tree","pine","bush","under"].filter(d=>n.some(g=>g.kind===d)),f={tree:p.includes("tree")?Ye(u,"tree",r):[],pine:p.includes("pine")?Ye(u,"pine",r):[],bush:p.includes("bush")?Ye(u,"bush",r):[],under:p.includes("under")?Ye(u,"under",r):[]},h=qa(f,p),m=Dt(ma({lite:s,sway:.6}),e,i),y=[];for(const d of p){const g=h[d];g.forEach((b,w)=>{const S=b.meshes.near;S.computeBoundingBox();const P=S.boundingBox;y.push({key:`${d}-${w}`,geometry:S,material:m,height:Math.max(.001,P.max.y-P.min.y),props:n.filter(T=>T.kind===d&&Math.min(g.length-1,Math.floor(T.pick*g.length))===w)})})}const C=n.filter(d=>d.kind==="rock");let D=null;const v=[];if(C.length>0){D=Dt(new va({color:Ki[t]??"#6a6660",roughness:t==="ice"?.35:.9,flatShading:!0}),e,i);for(let d=0;d<Ct;d++){const g=Ka(31+d);v.push(g),y.push({key:`rock-${d}`,geometry:g,material:D,height:.6,props:C.filter(b=>Math.floor(b.pick*Ct)===d)})}}return{looks:h,plantMat:m,rockMat:D,rockGeos:v,meshes:y}},[n,r,t,e,i,s]);return x.useEffect(()=>()=>{var u;Za(l.looks),l.plantMat.dispose(),(u=l.rockMat)==null||u.dispose();for(const c of l.rockGeos)c.dispose()},[l]),M.jsx(M.Fragment,{children:l.meshes.filter(u=>u.props.length>0).map(u=>M.jsx(Yi,{mesh:u,size:i,groundY:a},u.key))})}const $i=new He,Et=new ga,At=new O,Rt=new O,Qi=new O(0,1,0),Xi=new fe(1,0,0);function Yi({mesh:t,size:e,groundY:i}){const a=x.useMemo(()=>{const o=new pa(t.geometry,t.material,t.props.length);return t.props.forEach((s,r)=>{const n=s.scale*e/t.height,l=t.key.startsWith("rock")?.12*n:0;At.set(s.x*e,i-l,s.z*e),Et.setFromAxisAngle(Qi,s.turn),Rt.set(n,n,n),o.setMatrixAt(r,$i.compose(At,Et,Rt)),l||o.setColorAt(r,Xi)}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere(),o},[t,e,i]);return x.useEffect(()=>()=>{a.dispose()},[a]),M.jsx("primitive",{object:a})}function Ji(t,e){const i=t.map(o=>o.index?o.toNonIndexed():o),a=new pe;for(const o of e){const s=i[0].getAttribute(o);let r=0;for(const u of i)r+=u.getAttribute(o).count;const n=new Float32Array(r*s.itemSize);let l=0;for(const u of i){const c=u.getAttribute(o);n.set(c.array,l),l+=c.count*c.itemSize}a.setAttribute(o,new it(n,s.itemSize))}for(const o of t)o.dispose();for(const o of i)o.dispose();return a}function eo(t,e){const i=[],a=r=>{const n=r.getAttribute("uv"),l=new Float32Array(n.count);for(let u=0;u<n.count;u++)l[u]=n.getX(u);r.setAttribute("aTip",new it(l,1))};for(const r of Si(23,2.4)){const n=r.r*t,l=new xt(n*.7,n,16*t,12,12,!0);l.translate(0,16*t/2,0);const u=l.getAttribute("position");for(let c=0;c<u.count;c++){const p=u.getY(c)/t,f=1+.9*Math.pow(Math.max(0,1-p/.7),2);u.setXYZ(c,u.getX(c)*f,u.getY(c),u.getZ(c)*f)}l.rotateX(r.lean*Math.cos(r.leanTo)),l.rotateZ(r.lean*Math.sin(r.leanTo)),l.translate(r.x*t,e-.15*t,r.z*t),l.computeVertexNormals(),a(l),i.push(l)}const s=new xt(.17*t,.21*t,2.8*t,12,1);return s.rotateZ(Math.PI/2),s.rotateY(.55),s.translate(-1.9*t,e+.11*t,-2.7*t),a(s),i.push(s),Ji(i,["position","normal","aTip"])}function to(t,e){const i=[],a=[],o=[],s=new O(0,1,0),r=new O,n=new O,l=new O,u=new O,c=new O,p=(h,m,y,C)=>{const D=u.subVectors(m,h).cross(c.subVectors(y,h)).normalize();D.y<0&&D.negate();for(const v of[h,m,y])i.push(v.x,v.y,v.z);for(let v=0;v<3;v++)a.push(D.x,D.y,D.z);o.push(...C)};for(const h of Ti(31,1.1)){const m=me(Math.floor(h.seed)),y=9+Math.floor(m()*5),C=new O(h.x*t,e,h.z*t);for(let D=0;D<y;D++){const v=h.turn+D/y*Math.PI*2+(m()-.5)*.5,d=new O(Math.sin(v),0,Math.cos(v)),g=new O().crossVectors(d,s).normalize(),b=h.scale*t*(.75+m()*.35),w=.85+m()*.3,S=(T,E)=>E.copy(C).addScaledVector(d,b*.72*T).addScaledVector(s,b*w*(.9*T-.82*T*T)),P=20;for(let T=0;T<P;T++){const E=T/P,A=(T+1)/P;S(E,r),S(A,n);const U=b*(.13*Math.pow(1-E,.7)+.012);for(const R of[-1,1])l.copy(r).addScaledVector(g,R*U).addScaledVector(d,U*.35).addScaledVector(s,-U*.3),p(r,l,n,[E*.6,Math.min(1,E*.6+.45),A*.6])}}}const f=new pe;return f.setAttribute("position",new X(i,3)),f.setAttribute("normal",new X(a,3)),f.setAttribute("aTip",new X(o,1)),f}function ao(t,e,i){const a=me(369911),o=[],s=[],r=new O(0,0,1),n=new O().crossVectors(i,r).normalize();for(let u=0;u<5;u++){const c=new O((a()*2-1)*4*t,e+.1*t,-(2.6+a()*5)*t),p=c.clone().addScaledVector(i,6*t),f=(.35+a()*.6)*t,h=[c.clone().addScaledVector(n,-f/2),c.clone().addScaledVector(n,f/2),p.clone().addScaledVector(n,-f),p.clone().addScaledVector(n,f)];for(const m of[0,1,2,1,3,2])o.push(h[m].x,h[m].y,h[m].z),s.push(m%2,m<2?0:1)}const l=new pe;return l.setAttribute("position",new X(o,3)),l.setAttribute("uv",new X(s,2)),l}function io(t,e,i){const a=me(27221),o=[],s=[],r=[],n=[],l=1.34;for(let c=0;c<7e3;c++){const p=.26+6.5*Math.pow(a(),1.6),f=a()*Math.PI*2,h=Math.sin(f)*p,m=Math.cos(f)*p;if(m<Gt(h,i)+.15||Math.hypot(h,m-l)<.7)continue;const y=1+1.6*jt.smoothstep(p,.6,3),C=(.02+.03*a())*y*(m>.3?.45:1),D=h*.7+m*.5+a(),v=.75+.45*a();for(let d=0;d<4;d++){const g=a()*Math.PI*2,b=(h+Math.cos(g)*.05*a())*t,w=(m+Math.sin(g)*.05*a())*t,S=C*(.7+.5*a())*t,P=.45*S,T=.0045*t*(.8+.4*a()),E=-Math.sin(g)*T,A=Math.cos(g)*T;o.push(b-E,e,w-A,b+E,e,w+A),o.push(b+Math.cos(g)*P,e+S,w+Math.sin(g)*P),s.push(0,0,1),r.push(D,D,D),n.push(v,v,v)}}const u=new pe;return u.setAttribute("position",new X(o,3)),u.setAttribute("aTip",new X(s,1)),u.setAttribute("aPhase",new X(r,1)),u.setAttribute("aShade",new X(n,1)),u}function oo(t,e){const i=me(32485),a=[],o=[],s=[],r=[];for(let l=0;l<3;l++){const u=.7+l*1.5,c=[];for(let m=-18;m<18;m+=.3+i()*.45){const y=.25+i()*.35,C=i()<.12,D=y*(.9+i()*.3),v=.3+i()*.3;c.push({x:m,rx:C?y*.6:y,ry:D,cy:v,pine:C,tone:.6+i()*.8})}const p=m=>Math.min(u*(.12+.05*Math.sin(m*.37+1.1)),1.3),f=a.length/3;let h=0;for(let m=-18;m<=18;m+=.06){let y=.2,C=1;for(const d of c){const g=(m-d.x)/d.rx;if(Math.abs(g)>=1)continue;const b=d.pine?(1-Math.abs(g))*d.ry*1.5:Math.sqrt(1-g*g)*d.ry,w=d.cy+b*(d.pine?1:.85);w>y&&(y=w,C=d.tone)}y>.25&&(y+=.02*(Math.sin(m*41.3+l)+Math.sin(m*67.1+1.3)));const D=Bt(m)-u,v=e+p(m)*t;a.push(m*t,v-.4*t,D*t),a.push(m*t,v+y*t,D*t),o.push(0,1),s.push(C,C),h++}for(let m=0;m<h-1;m++){const y=f+m*2;r.push(y,y+2,y+1,y+1,y+2,y+3)}}const n=new pe;return n.setAttribute("position",new X(a,3)),n.setAttribute("aTop",new X(o,1)),n.setAttribute("aTone",new X(s,1)),n.setIndex(r),n}function so({look:t,size:e,groundY:i}){const a=vt("forest").albedo,o=x.useMemo(()=>{const r={uLeaves:{value:a},uDappleScale:{value:3.1*e}};return{bark:new H({vertexShader:Vi,fragmentShader:Gi,defines:{DAPPLE:""},uniforms:{...Ke(t,e),...r,uBark:{value:F("#5a4a3c")},uBarkDark:{value:F("#2c241e")},uMoss:{value:F("#5d7a2e")},uSize:{value:e},uGroundY:{value:i}}}),fern:new H({vertexShader:Zt,fragmentShader:Ii,side:ht,defines:{DAPPLE:""},uniforms:{...Ke(t,e,.8),...r,uDark:{value:F("#1d3311")},uLight:{value:F("#5c8a2a")}}}),shaft:new H({vertexShader:Bi,fragmentShader:Hi,transparent:!0,depthWrite:!1,blending:rt,uniforms:{uColor:{value:F("#fff3cf")},uOpacity:{value:.11}}})}},[t,e,i,a]),s=x.useMemo(()=>({bark:eo(e,i),fern:to(e,i),shaft:ao(e,i,ot(t.key.dir))}),[e,i,t]);return x.useEffect(()=>()=>{for(const r of Object.values(o))r.dispose()},[o]),x.useEffect(()=>()=>{for(const r of Object.values(s))r.dispose()},[s]),M.jsxs(M.Fragment,{children:[M.jsx("mesh",{geometry:s.bark,material:o.bark}),M.jsx("mesh",{geometry:s.fern,material:o.fern}),M.jsx("mesh",{geometry:s.shaft,material:o.shaft,renderOrder:2,frustumCulled:!1,userData:{noAO:!0}})]})}function ro({look:t,size:e,groundY:i,shore:a,bare:o=0}){const s=x.useMemo(()=>({grass:new H({vertexShader:ki,fragmentShader:ji,side:ht,uniforms:{...Ke(t,e,.7),uTime:{value:0},uSize:{value:e},uBare:{value:0},uRoot:{value:F("#5e7f2e")},uTipCol:{value:F("#a9c561")}}}),water:new H({vertexShader:Ni,fragmentShader:Fi,transparent:!0,uniforms:{...Wt(t),uKeyDir:{value:ot(t.key.dir)},uKeyCol:{value:F(t.key.color,t.key.intensity/Math.PI)},uHaze:{value:F(t.sky.horizon)},uHazeNear:{value:t.haze.near*e},uHazeFar:{value:t.haze.far*e},uDeep:{value:F("#27403f")},uTreeRefl:{value:F("#56684f")},uTime:{value:0},uSize:{value:e},uLevel:{value:mt},uShore:{value:a}}}),treeline:new H({vertexShader:Oi,fragmentShader:Li,side:ht,uniforms:{...Ke(t,e),uTree:{value:F("#2d4529")},uTreeLit:{value:F("#7e9a52")}}})}),[t,e,a]),r=x.useMemo(()=>{const n=(a+.6)*e,l=-14.8*e,u=new Ft(34*e,n-l);return u.rotateX(-Math.PI/2),u.translate(0,i+mt*e,(n+l)/2),{grass:io(e,i,a),water:u,treeline:oo(e,i)}},[e,i,a]);return x.useEffect(()=>()=>{for(const n of Object.values(s))n.dispose()},[s]),x.useEffect(()=>()=>{for(const n of Object.values(r))n.dispose()},[r]),ve(n=>{s.grass.uniforms.uTime.value=n.clock.elapsedTime,s.grass.uniforms.uBare.value=o,s.water.uniforms.uTime.value=n.clock.elapsedTime}),M.jsxs(M.Fragment,{children:[M.jsx("mesh",{geometry:r.grass,material:s.grass,frustumCulled:!1,userData:{noAO:!0}}),M.jsx("mesh",{geometry:r.treeline,material:s.treeline,frustumCulled:!1,userData:{noAO:!0}}),M.jsx("mesh",{geometry:r.water,material:s.water,userData:{noAO:!0}})]})}const no=18,_t=16;function lo({look:t,size:e,shadows:i}){const a=t.key.dir,o=t.rim.dir,s=2.4*e/Math.hypot(a[0],a[1],a[2]),r=2.4*e/Math.hypot(o[0],o[1],o[2]),n=e*1.4;return M.jsxs(M.Fragment,{children:[M.jsx("hemisphereLight",{args:[t.hemi.sky,t.hemi.ground,t.hemi.intensity]}),M.jsx("ambientLight",{intensity:t.ambient}),M.jsx("directionalLight",{position:[a[0]*s,a[1]*s,a[2]*s],color:t.key.color,intensity:t.key.intensity,castShadow:i,"shadow-mapSize":[1024,1024],"shadow-bias":-.006,"shadow-normalBias":e*.02,"shadow-camera-left":-n,"shadow-camera-right":n,"shadow-camera-top":n,"shadow-camera-bottom":-n,"shadow-camera-near":e*.2,"shadow-camera-far":e*6}),M.jsx("directionalLight",{position:[o[0]*r,o[1]*r,o[2]*r],color:t.rim.color,intensity:t.rim.intensity})]})}function co({scene:t,look:e,wades:i,size:a,groundY:o,height:s,footprint:r,shadows:n,blob:l,lite:u=!1,bare:c=0}){const p=q(S=>S.gl),f=q(S=>S.scene),h=x.useRef(null),m=vt(t),y=nt[t],C=y==="canopy"?vt("forest").albedo:null,D=t==="volcanic"||t==="alien"?xi[t]:null,v=i?pi(o,s,a):o,d=i?di:gt;x.useEffect(()=>{const S=f.environment,P=f.environmentRotation.clone();return f.environment=Ja(p,e),()=>{f.environment=S,f.environmentRotation.copy(P)}},[p,f,e]);const g=x.useMemo(()=>{const S=C?{uLeaves:{value:C},uDappleScale:{value:3.1*a}}:{};return{sky:new H({vertexShader:Ei,fragmentShader:Ai,side:xa,depthWrite:!1,defines:C?{CANOPY:""}:{},uniforms:{...Wt(e),uLeaves:{value:C},uGap:{value:F("#eef4d2",1.3)}}}),ground:new H({vertexShader:Ri,fragmentShader:_i,defines:{...y==="canopy"?{DAPPLE:""}:{},...y==="lake"?{LAKE:""}:{},...D?{GLOW:""}:{}},uniforms:{...Ke(e,a,.6),...S,uGlowCol:{value:new fe(...D??[0,0,0])},uTime:{value:0},uAlbedo:{value:m.albedo},uNormal:{value:m.normal},uMean:{value:m.mean},uTint:{value:F(e.ground.tint)},uTile:{value:e.ground.tile*a},uSize:{value:a},uShore:{value:d},uMud:{value:F("#4a3c2a")}}}),motes:new H({vertexShader:Ui,fragmentShader:zi,transparent:!0,depthWrite:!1,blending:rt,uniforms:{uTime:{value:0},uPx:{value:900},uSize:{value:e.motes.size*a},uInner:{value:e.ground.inner*a*1.4},uOuter:{value:e.ground.outer*a},uColor:{value:F(e.motes.color)},uOpacity:{value:e.motes.opacity}}})}},[e,a,m,C,y,D,d]),b=x.useMemo(()=>({sky:new Ma(no*a,48,24),ground:y==="lake"?bt(_t*a,v,60,160):bt(_t*a,v),motes:e.motes.count>0?Wi(a,v,e.motes.count):null}),[a,v,e,y]);x.useEffect(()=>()=>{for(const S of Object.values(g))S.dispose()},[g]),x.useEffect(()=>()=>{var S;b.sky.dispose(),b.ground.dispose(),(S=b.motes)==null||S.dispose()},[b]);const w=x.useMemo(()=>new Y,[]);return ve(S=>{const P=h.current;if(!P)return;const T=S.camera.position,E=Math.atan2(T.x,T.z);P.rotation.y=E,f.environmentRotation.set(0,E,0),g.motes.uniforms.uTime.value=S.clock.elapsedTime,g.ground.uniforms.uTime.value=S.clock.elapsedTime;const A=S.camera;S.gl.getDrawingBufferSize(w);const U=Math.tan(jt.degToRad(A.fov)/2);g.motes.uniforms.uPx.value=w.y/(2*U)}),M.jsxs(M.Fragment,{children:[M.jsx("color",{attach:"background",args:[e.sky.horizon]}),M.jsxs("group",{ref:h,children:[M.jsx(lo,{look:e,size:a,shadows:n}),M.jsx("mesh",{geometry:b.sky,material:g.sky,renderOrder:1,frustumCulled:!1,userData:{noAO:!0}}),M.jsx("mesh",{geometry:b.ground,material:g.ground}),y==="canopy"&&M.jsx(so,{look:e,size:a,groundY:v}),y==="lake"&&M.jsx(ro,{look:e,size:a,groundY:v,shore:d,bare:c}),M.jsx(Zi,{scene:t,look:e,size:a,groundY:v,shore:d,lite:u}),b.motes&&M.jsx("points",{geometry:b.motes,material:g.motes,frustumCulled:!1,userData:{noAO:!0}})]}),n&&!i&&M.jsxs("mesh",{position:[0,o+a*.0015,0],rotation:[-Math.PI/2,0,0],receiveShadow:!0,renderOrder:1,userData:{noAO:!0},children:[M.jsx("planeGeometry",{args:[a*3.2,a*3.2]}),M.jsx("shadowMaterial",{transparent:!0,opacity:.5,depthWrite:!1})]}),l&&!i&&M.jsxs("mesh",{position:[0,o+a*.003,0],rotation:[-Math.PI/2,0,0],scale:[r[0]*1.3,r[1]*1.3,1],renderOrder:1,userData:{noAO:!0},children:[M.jsx("planeGeometry",{args:[1,1]}),M.jsx("meshBasicMaterial",{color:0,alphaMap:Di(),transparent:!0,opacity:.62,depthWrite:!1})]})]})}const We={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Pe{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const uo=new ya(-1,1,1,-1,0,1);class fo extends pe{constructor(){super(),this.setAttribute("position",new X([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new X([0,2,0,0,2,0],2))}}const ho=new fo;class lt{constructor(e){this._mesh=new Ot(ho,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $t extends Pe{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof H?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ce.clone(e.uniforms),this.material=new H({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new lt(this.material)}render(e,i,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ut extends Pe{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,a){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(n),s.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class mo extends Pe{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vo{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const a=e.getSize(new Y);this._width=a.width,this._height=a.height,i=new ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:be}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $t(We),this.copyPass.material.blending=le,this.clock=new wa}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let a=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),r.needsSwap){if(a){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Ut!==void 0&&(r instanceof Ut?a=!0:r instanceof mo&&(a=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new Y);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const a=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(a,o),this.renderTarget2.setSize(a,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class po extends Pe{constructor(e,i,a=null,o=null,s=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=a,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new fe}render(e,i,a){const o=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const Je={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Y},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new He},cameraProjectionMatrixInverse:{value:new He},cameraWorldMatrix:{value:new He},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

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
		}`};function go(t=5){const e=Math.floor(t)%2===0?Math.floor(t)+1:Math.floor(t),i=xo(e),a=i.length,o=new Uint8Array(a*4);for(let r=0;r<a;++r){const n=i[r],l=2*Math.PI*n/a,u=new O(Math.cos(l),Math.sin(l),0).normalize();o[r*4]=(u.x*.5+.5)*255,o[r*4+1]=(u.y*.5+.5)*255,o[r*4+2]=127,o[r*4+3]=255}const s=new st(o,e,e);return s.wrapS=qe,s.wrapT=qe,s.needsUpdate=!0,s}function xo(t){const e=Math.floor(t)%2===0?Math.floor(t)+1:Math.floor(t),i=e*e,a=Array(i).fill(0);let o=Math.floor(e/2),s=e-1;for(let r=1;r<=i;){if(o===-1&&s===e?(s=e-2,o=0):(s===e&&(s=0),o<0&&(o=e-1)),a[o*e+s]!==0){s-=2,o++;continue}else a[o*e+s]=r++;s++,o--}return a}const tt={defines:{SAMPLES:16,SAMPLE_VECTORS:Qt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Y},cameraProjectionMatrixInverse:{value:new He},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Qt(t,e,i){const a=Mo(t,e,i);let o="vec3[SAMPLES](";for(let s=0;s<t;s++){const r=a[s];o+=`vec3(${r.x}, ${r.y}, ${r.z})${s<t-1?",":")"}`}return o}function Mo(t,e,i){const a=[];for(let o=0;o<t;o++){const s=2*Math.PI*e*o/t,r=Math.pow(o/(t-1),i);a.push(new O(Math.cos(s),Math.sin(s),r))}return a}class yo{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let i=0;i<256;i++)this.p[i]=Math.floor(e.random()*256);this.perm=[];for(let i=0;i<512;i++)this.perm[i]=this.p[i&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,i,a){return e[0]*i+e[1]*a}dot3(e,i,a,o){return e[0]*i+e[1]*a+e[2]*o}dot4(e,i,a,o,s){return e[0]*i+e[1]*a+e[2]*o+e[3]*s}noise(e,i){let a,o,s;const r=.5*(Math.sqrt(3)-1),n=(e+i)*r,l=Math.floor(e+n),u=Math.floor(i+n),c=(3-Math.sqrt(3))/6,p=(l+u)*c,f=l-p,h=u-p,m=e-f,y=i-h;let C,D;m>y?(C=1,D=0):(C=0,D=1);const v=m-C+c,d=y-D+c,g=m-1+2*c,b=y-1+2*c,w=l&255,S=u&255,P=this.perm[w+this.perm[S]]%12,T=this.perm[w+C+this.perm[S+D]]%12,E=this.perm[w+1+this.perm[S+1]]%12;let A=.5-m*m-y*y;A<0?a=0:(A*=A,a=A*A*this.dot(this.grad3[P],m,y));let U=.5-v*v-d*d;U<0?o=0:(U*=U,o=U*U*this.dot(this.grad3[T],v,d));let R=.5-g*g-b*b;return R<0?s=0:(R*=R,s=R*R*this.dot(this.grad3[E],g,b)),70*(a+o+s)}noise3d(e,i,a){let o,s,r,n;const u=(e+i+a)*.3333333333333333,c=Math.floor(e+u),p=Math.floor(i+u),f=Math.floor(a+u),h=1/6,m=(c+p+f)*h,y=c-m,C=p-m,D=f-m,v=e-y,d=i-C,g=a-D;let b,w,S,P,T,E;v>=d?d>=g?(b=1,w=0,S=0,P=1,T=1,E=0):v>=g?(b=1,w=0,S=0,P=1,T=0,E=1):(b=0,w=0,S=1,P=1,T=0,E=1):d<g?(b=0,w=0,S=1,P=0,T=1,E=1):v<g?(b=0,w=1,S=0,P=0,T=1,E=1):(b=0,w=1,S=0,P=1,T=1,E=0);const A=v-b+h,U=d-w+h,R=g-S+h,N=v-P+2*h,k=d-T+2*h,I=g-E+2*h,L=v-1+3*h,G=d-1+3*h,j=g-1+3*h,Q=c&255,K=p&255,se=f&255,Ce=this.perm[Q+this.perm[K+this.perm[se]]]%12,ge=this.perm[Q+b+this.perm[K+w+this.perm[se+S]]]%12,xe=this.perm[Q+P+this.perm[K+T+this.perm[se+E]]]%12,Me=this.perm[Q+1+this.perm[K+1+this.perm[se+1]]]%12;let J=.6-v*v-d*d-g*g;J<0?o=0:(J*=J,o=J*J*this.dot3(this.grad3[Ce],v,d,g));let ae=.6-A*A-U*U-R*R;ae<0?s=0:(ae*=ae,s=ae*ae*this.dot3(this.grad3[ge],A,U,R));let ie=.6-N*N-k*k-I*I;ie<0?r=0:(ie*=ie,r=ie*ie*this.dot3(this.grad3[xe],N,k,I));let oe=.6-L*L-G*G-j*j;return oe<0?n=0:(oe*=oe,n=oe*oe*this.dot3(this.grad3[Me],L,G,j)),32*(o+s+r+n)}noise4d(e,i,a,o){const s=this.grad4,r=this.simplex,n=this.perm,l=(Math.sqrt(5)-1)/4,u=(5-Math.sqrt(5))/20;let c,p,f,h,m;const y=(e+i+a+o)*l,C=Math.floor(e+y),D=Math.floor(i+y),v=Math.floor(a+y),d=Math.floor(o+y),g=(C+D+v+d)*u,b=C-g,w=D-g,S=v-g,P=d-g,T=e-b,E=i-w,A=a-S,U=o-P,R=T>E?32:0,N=T>A?16:0,k=E>A?8:0,I=T>U?4:0,L=E>U?2:0,G=A>U?1:0,j=R+N+k+I+L+G,Q=r[j][0]>=3?1:0,K=r[j][1]>=3?1:0,se=r[j][2]>=3?1:0,Ce=r[j][3]>=3?1:0,ge=r[j][0]>=2?1:0,xe=r[j][1]>=2?1:0,Me=r[j][2]>=2?1:0,J=r[j][3]>=2?1:0,ae=r[j][0]>=1?1:0,ie=r[j][1]>=1?1:0,oe=r[j][2]>=1?1:0,ee=r[j][3]>=1?1:0,B=T-Q+u,ye=E-K+u,Re=A-se+u,_e=U-Ce+u,Ue=T-ge+2*u,we=E-xe+2*u,De=A-Me+2*u,ze=U-J+2*u,_=T-ae+3*u,z=E-ie+3*u,W=A-oe+3*u,Z=U-ee+3*u,V=T-1+4*u,te=E-1+4*u,Se=A-1+4*u,Ne=U-1+4*u,Fe=C&255,Oe=D&255,Le=v&255,ke=d&255,Xt=n[Fe+n[Oe+n[Le+n[ke]]]]%32,Yt=n[Fe+Q+n[Oe+K+n[Le+se+n[ke+Ce]]]]%32,Jt=n[Fe+ge+n[Oe+xe+n[Le+Me+n[ke+J]]]]%32,ea=n[Fe+ae+n[Oe+ie+n[Le+oe+n[ke+ee]]]]%32,ta=n[Fe+1+n[Oe+1+n[Le+1+n[ke+1]]]]%32;let je=.6-T*T-E*E-A*A-U*U;je<0?c=0:(je*=je,c=je*je*this.dot4(s[Xt],T,E,A,U));let Ie=.6-B*B-ye*ye-Re*Re-_e*_e;Ie<0?p=0:(Ie*=Ie,p=Ie*Ie*this.dot4(s[Yt],B,ye,Re,_e));let Ve=.6-Ue*Ue-we*we-De*De-ze*ze;Ve<0?f=0:(Ve*=Ve,f=Ve*Ve*this.dot4(s[Jt],Ue,we,De,ze));let Ge=.6-_*_-z*z-W*W-Z*Z;Ge<0?h=0:(Ge*=Ge,h=Ge*Ge*this.dot4(s[ea],_,z,W,Z));let Be=.6-V*V-te*te-Se*Se-Ne*Ne;return Be<0?m=0:(Be*=Be,m=Be*Be*this.dot4(s[ta],V,te,Se,Ne)),27*(c+p+f+h+m)}}class re extends Pe{constructor(e,i,a,o,s,r,n){super(),this.width=a!==void 0?a:512,this.height=o!==void 0?o:512,this.clear=!0,this.camera=i,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=go(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new ue(this.width,this.height,{type:be}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new H({defines:Object.assign({},Je.defines),uniforms:ce.clone(Je.uniforms),vertexShader:Je.vertexShader,fragmentShader:Je.fragmentShader,blending:le,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Sa,this.normalMaterial.blending=le,this.pdMaterial=new H({defines:Object.assign({},tt.defines),uniforms:ce.clone(tt.uniforms),vertexShader:tt.vertexShader,fragmentShader:tt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new H({defines:Object.assign({},et.defines),uniforms:ce.clone(et.uniforms),vertexShader:et.vertexShader,fragmentShader:et.fragmentShader,blending:le}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new H({uniforms:ce.clone(We.uniforms),vertexShader:We.vertexShader,fragmentShader:We.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:yt,blendDst:Xe,blendEquation:Qe,blendSrcAlpha:Mt,blendDstAlpha:Xe,blendEquationAlpha:Qe}),this.blendMaterial=new H({uniforms:ce.clone(ut.uniforms),vertexShader:ut.vertexShader,fragmentShader:ut.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ta,blendSrc:yt,blendDst:Xe,blendEquation:Qe,blendSrcAlpha:Mt,blendDstAlpha:Xe,blendEquationAlpha:Qe}),this.fsQuad=new lt(null),this.originalClearColor=new fe,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),n!==void 0&&this.updatePdMaterial(n)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,i){e!==void 0?(this.depthTexture=e,this.normalTexture=i,this._renderGBuffer=!1):(this.depthTexture=new ba,this.depthTexture.format=Pa,this.depthTexture.type=Ca,this.normalRenderTarget=new ue(this.width,this.height,{minFilter:wt,magFilter:wt,type:be,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const a=this.normalTexture?1:0,o=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=a,this.gtaoMaterial.defines.DEPTH_SWIZZLING=o,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=a,this.pdMaterial.defines.DEPTH_SWIZZLING=o,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let i=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,i=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,i=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,i=!0),i&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Qt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,i,a){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case re.OUTPUT.Off:break;case re.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=a.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case re.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case re.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case re.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:i);break;case re.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case re.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=a.texture,this.copyMaterial.blending=le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:i),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:i);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,i,a,o,s){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(a),e.autoClear=!1,o!=null&&(e.setClearColor(o),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=i,this.fsQuad.render(e),e.autoClear=n,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,i,a,o,s){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(a),e.autoClear=!1,o=i.clearColor||o,s=i.clearAlpha||s,o!=null&&(e.setClearColor(o),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=i,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=n,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,i){this.width=e,this.height=i,this.gtaoRenderTarget.setSize(e,i),this.normalRenderTarget.setSize(e,i),this.pdRenderTarget.setSize(e,i),this.gtaoMaterial.uniforms.resolution.value.set(e,i),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,i),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,i=this._visibilityCache;e.traverse(function(a){i.set(a,a.visible),(a.isPoints||a.isLine)&&(a.visible=!1)})}restoreVisibility(){const e=this.scene,i=this._visibilityCache;e.traverse(function(a){const o=i.get(a);a.visible=o}),i.clear()}generateNoise(e=64){const i=new yo,a=e*e*4,o=new Uint8Array(a);for(let r=0;r<e;r++)for(let n=0;n<e;n++){const l=r,u=n;o[(r*e+n)*4]=(i.noise(l,u)*.5+.5)*255,o[(r*e+n)*4+1]=(i.noise(l+e,u)*.5+.5)*255,o[(r*e+n)*4+2]=(i.noise(l,u+e)*.5+.5)*255,o[(r*e+n)*4+3]=(i.noise(l+e,u+e)*.5+.5)*255}const s=new st(o,e,e,pt,Da);return s.wrapS=qe,s.wrapT=qe,s.needsUpdate=!0,s}}re.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const wo={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ee extends Pe{constructor(e,i,a,o){super(),this.strength=i!==void 0?i:1,this.radius=a,this.threshold=o,this.resolution=e!==void 0?new Y(e.x,e.y):new Y(256,256),this.clearColor=new fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ue(s,r,{type:be}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const f=new ue(s,r,{type:be});f.texture.name="UnrealBloomPass.h"+p,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new ue(s,r,{type:be});h.texture.name="UnrealBloomPass.v"+p,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),r=Math.round(r/2)}const n=wo;this.highPassUniforms=ce.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new H({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Y(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=We;this.copyUniforms=ce.clone(c.uniforms),this.blendMaterial=new H({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:rt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fe,this.oldClearAlpha=1,this.basic=new Ea,this.fsQuad=new lt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let a=Math.round(e/2),o=Math.round(i/2);this.renderTargetBright.setSize(a,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,o),this.renderTargetsVertical[s].setSize(a,o),this.separableBlurMaterials[s].uniforms.invSize.value=new Y(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(e,i,a,o,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ee.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ee.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const i=[];for(let a=0;a<e;a++)i.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new H({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Y(.5,.5)},direction:{value:new Y(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ee.BlurDirectionX=new Y(1,0);Ee.BlurDirectionY=new Y(0,1);const So={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class To extends Pe{constructor(){super();const e=So;this.uniforms=ce.clone(e.uniforms),this.material=new It({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new lt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Aa.getTransfer(this._outputColorSpace)===Ra&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oa&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bo extends re{overrideVisibility(){super.overrideVisibility(),this.scene.traverse(e=>{const i=e.material,a=Array.isArray(i)?i.some(o=>o.transparent):!!(i!=null&&i.transparent);(e.userData.noAO||a)&&(e.visible=!1)})}}const Po=`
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
}`;function Do(t,e,i,a,o,s){const r=new ue(1,1,{type:be,samples:4}),n=new vo(t,r),l=[new po(e,i)];if(a==="full"){const h=new bo(e,i,1,1);h.updateGtaoMaterial({radius:s*.16,distanceExponent:1.4,thickness:s*.12,scale:1,samples:12}),h.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),h.blendIntensity=.85,l.push(h)}const{strength:u,radius:c,threshold:p}=o.bloom;l.push(new Ee(new Y(1,1),u,c,p)),l.push(new To);const f=new It({vertexShader:Po,fragmentShader:Co,uniforms:{tDiffuse:{value:null},uShadows:{value:new O(...o.grade.shadows)},uHighlights:{value:new O(...o.grade.highlights)},uSaturation:{value:o.grade.saturation},uContrast:{value:o.grade.contrast}},depthTest:!1,depthWrite:!1});l.push(new $t(f));for(const h of l)n.addPass(h);return{composer:n,passes:l}}function Eo({level:t,look:e,size:i,onReady:a}){const o=q(h=>h.gl),s=q(h=>h.scene),r=q(h=>h.camera),n=q(h=>h.size.width),l=q(h=>h.size.height),u=q(h=>h.viewport.dpr),c=x.useMemo(()=>Do(o,s,r,t,e,i),[o,s,r,t,e,i]),[p,f]=x.useState(!1);return x.useLayoutEffect(()=>{c.composer.setPixelRatio(u),c.composer.setSize(n,l)},[c,n,l,u]),x.useLayoutEffect(()=>{const h=o.compile;return o.compile=(m,y,C)=>{const D=o.getRenderTarget(),v=o.getActiveCubeFace(),d=o.getActiveMipmapLevel();o.setRenderTarget(c.composer.readBuffer);try{return h.call(o,m,y,C)}finally{o.setRenderTarget(D,v,d)}},()=>{o.compile=h}},[o,c]),x.useEffect(()=>{let h=!0;f(!1),a(!1);const{composer:m}=c,y=()=>{const D=at(o);m.renderToScreen=!1;try{m.render(0)}finally{m.renderToScreen=!0,o.setRenderTarget(null)}return La(o),at(o)-D},C=requestAnimationFrame(async()=>{for(let D=0;h&&D<6&&y()!==0;D++)await Lt(o);h&&(f(!0),a(!0))});return()=>{h=!1,cancelAnimationFrame(C)}},[c,o]),x.useEffect(()=>()=>{for(const h of c.passes)h.dispose();c.composer.dispose()},[c]),ve((h,m)=>{p&&c.composer.render(m)},1),null}function Ao(){return"default"}const Ro=!1,_o=null;function Uo({size:t,focus:e,view:i}){const a=q(s=>s.camera),o=q(s=>s.controls);return x.useEffect(()=>{const s=Ao(),[r,n,l]=[0,0,0],u=i&&s==="default"?i.distance:1.65,c=t*u;if(s==="front")a.position.set(r+c*.2,n+c*.3,l+c*.95);else if(s==="side")a.position.set(r+c*1,n+c*.28,l+c*.16);else if(i&&s==="default"){const p=Math.cos(i.elevation);a.position.set(c*Math.sin(zt)*p,c*Math.sin(i.elevation),c*Math.cos(zt)*p)}else a.position.set(r+c*.52,n+c*.42,l+c*.78);a.near=Math.max(.02,t*.01),a.far=t*30,a.updateProjectionMatrix(),o&&(o.target.set(r,n,l),o.update())},[t,a,o,e,i]),null}const zt=Math.atan2(.52,.78);function zo({covers:t,onClearing:e}){const i=q(n=>n.camera),a=q(n=>n.gl.domElement),o=q(n=>n.invalidate),{width:s,height:r}=q(n=>n.size);return x.useLayoutEffect(()=>{const n=()=>{const u=a.getBoundingClientRect(),c=[];for(const h of t){if(!h)continue;const m=h.getBoundingClientRect();m.width>0&&m.height>0&&c.push({x:m.left-u.left,y:m.top-u.top,w:m.width,h:m.height})}const p=Xa(s,r,c),f=Ya(s,r,p);f?i.setViewOffset(f.fullWidth,f.fullHeight,f.x,f.y,f.width,f.height):i.clearViewOffset(),e==null||e(p),o()};n();const l=new ResizeObserver(n);for(const u of t)u&&l.observe(u);return()=>{l.disconnect(),i.clearViewOffset()}},[i,a,o,s,r,t,e]),null}function No({y:t,radius:e}){const i=x.useMemo(()=>{const a=document.createElement("canvas");a.width=a.height=128;const o=a.getContext("2d"),s=o.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,190,130,0.02)"),s.addColorStop(.22,"rgba(255,190,130,0.08)"),s.addColorStop(.4,"rgba(255,186,126,0.13)"),s.addColorStop(.7,"rgba(255,180,120,0.05)"),s.addColorStop(1,"rgba(255,180,120,0)"),o.fillStyle=s,o.fillRect(0,0,128,128);const r=new Va(a);return r.colorSpace=kt,r},[]);return x.useEffect(()=>()=>i.dispose(),[i]),M.jsxs("mesh",{position:[0,t+.012,0],rotation:[-Math.PI/2,0,0],renderOrder:1,children:[M.jsx("circleGeometry",{args:[e,40]}),M.jsx("meshBasicMaterial",{map:i,transparent:!0,depthWrite:!1,blending:rt,toneMapped:!1})]})}function Zo({phenotype:t,skinMode:e="capsules",motion:i="stand",backdrop:a=!1,paused:o=!1,onSlow:s,onShown:r,onStatus:n,covers:l,scene:u}){const c=sa(),p=ra(_=>_.menuOpen),[f,h]=x.useState(!1);x.useEffect(()=>{window.__cambrianFreeze=(_=!0)=>h(!!_)},[]);const[m,y]=x.useState(!1),[C,D]=x.useState(!1),[v]=x.useState(()=>!na()||Ro),[d,g]=x.useState(v?"probing":"still"),[b,w]=x.useState(!1),[S,P]=x.useState(null),[T,E]=x.useState(!1),[A,U]=x.useState(!1),R=x.useRef(!1),N=x.useRef(s);N.current=s;const k=x.useCallback((_,z)=>{var Z;g(_);let W=!1;_==="still"?(U(!1),z.first&&(W=$e.getState().autoLower("slow"),W&&E(!0),(Z=N.current)==null||Z.call(N))):_==="live"&&(!a&&z.first&&z.ms>$.smoothMs&&$e.getState().autoLower("slow")&&E(!0),a&&!R.current&&z.ms<=$.roomyMs&&$e.getState().quality.furShells>0&&(R.current=!0,U(!0),y(!1))),W||P(JSON.stringify($e.getState().quality))},[a]),I=x.useMemo(()=>{const _=t.genomeRef,z=hi(Nt(t),{covering:_.covering.type,coat:Ci(_.palette)}),W=_o??u??z.scene;return{scene:W,wades:z.wades&&nt[W]==="lake"}},[t,u]),L=St[I.scene],G=a?"off":c.stagePost,[j,Q]=x.useState(!1),K=m&&(G==="off"||j),se=x.useRef(null),Ce=x.useCallback(_=>{const z=se.current;z&&(z.style.setProperty("--vx",`${_.x+_.w/2}px`),z.style.setProperty("--vy",`${_.y+_.h/2}px`),z.style.setProperty("--vw",`${_.w*.72}px`),z.style.setProperty("--vh",`${_.h*.8}px`))},[]),ge=JSON.stringify(c),xe=!K||!C||!b?"shaders":v&&(d==="probing"||S!==ge)?"measuring":"ready",Me=x.useMemo(()=>({step:xe,still:d==="still",lowered:T}),[xe,d,T]),J=x.useRef(n);J.current=n,x.useEffect(()=>{var _;(_=J.current)==null||_.call(J,Me)},[Me]);const ae=f||p||o,ie=ae||d!=="live",oe=a||ca?null:C?d==="still"?"still":null:"wait";x.useEffect(()=>{const{min:_,max:z}=t.bounds,W=[z[0]-_[0],z[1]-_[1],z[2]-_[2]],Z={};for(const V of t.nodes)V.terminal&&V.terminal!=="none"&&(Z[V.terminal]=(Z[V.terminal]??0)+1);window.__cambrian={nodeCount:t.nodes.length,edgeCount:t.edges.length,seed:t.genomeRef.seed,symmetry:t.genomeRef.symmetry,dims:W.map(V=>+V.toFixed(2)),maxRadius:+Math.max(...t.nodes.map(V=>V.radius)).toFixed(2),terminals:Z,covering:t.genomeRef.covering.type,skin:e,motion:i,pace:d,stage:I.scene}},[t,e,i,d,I]);const{center:ee,size:B,groundY:ye,height:Re,footprint:_e}=x.useMemo(()=>{const{min:_,max:z}=t.bounds,W=[(_[0]+z[0])/2,(_[1]+z[1])/2,(_[2]+z[2])/2],Z=Math.max(z[0]-_[0],z[1]-_[1],z[2]-_[2],.6),V=a?.04:Z*.004,te=z[1]-_[1],Se=[z[0]-_[0],z[2]-_[2]];return{center:W,size:Z,groundY:-te/2-V,height:te,footprint:Se}},[t,a]),Ue=x.useMemo(()=>{const _=t.nodes.filter(V=>V.terminal==="mouth"||V.terminal==="eye");if(_.length===0)return null;const z=[0,0,0];for(const V of _)for(let te=0;te<3;te++)z[te]+=V.pos[te];const W=[z[0]/_.length-ee[0],z[1]/_.length-ee[1],z[2]/_.length-ee[2]];let Z=.2;for(const V of _){const te=V.pos[0]-ee[0]-W[0],Se=V.pos[1]-ee[1]-W[1],Ne=V.pos[2]-ee[2]-W[2];Z=Math.max(Z,Math.hypot(te,Se,Ne)+V.radius)}return{pt:W,r:Z}},[t,ee]),we=B*1.65,De=!f&&e!=="capsules",ze=De&&i!=="stand";return M.jsxs(M.Fragment,{children:[M.jsxs($a,{frameloop:K?ie?"demand":"always":"never",gl:{preserveDrawingBuffer:!1},shadows:c.shadows,dpr:la(c,2),camera:{position:[we*.52,we*.42,we*.78],fov:42},children:[M.jsx(ka,{}),M.jsx(ja,{onChange:w}),!m&&M.jsx(Ia,{onReady:()=>y(!0),timeoutMs:2e4,patient:!0}),v&&M.jsx(ui,{pace:d,idle:ae||!K,stage:ge,onPace:k}),!C&&M.jsx(Fo,{onDrawn:()=>{D(!0),r==null||r()}}),ze&&d==="still"&&!ae&&M.jsx(Oo,{}),a?M.jsxs(M.Fragment,{children:[M.jsx("hemisphereLight",{args:["#cfe0ff","#2a2620",.55]}),M.jsx("ambientLight",{intensity:.22}),M.jsx("directionalLight",{position:[B*1.2,B*1.8,B*1],intensity:1.15,castShadow:c.shadows,"shadow-mapSize":[1024,1024],"shadow-bias":-4e-4}),M.jsx("directionalLight",{position:[-B*1,B*.6,-B*.8],intensity:.35,color:"#a7c0ff"}),M.jsx(ei,{})]}):M.jsx(co,{scene:I.scene,look:L,wades:I.wades,size:B,groundY:ye,height:Re,footprint:_e,shadows:c.shadows,blob:c.contactShadow===0,lite:c.plantLite}),u&&St[u].hemi.intensity<=.6&&M.jsxs(M.Fragment,{children:[M.jsx("directionalLight",{position:[B*.7,B*.9,B*1.3],intensity:1.5,color:"#ffe2b8"}),M.jsx(No,{y:ye,radius:B*1.6})]}),G!=="off"&&M.jsx(Eo,{level:G,look:L,size:B,onReady:Q},G),M.jsx("group",{position:[-ee[0],-ee[1],-ee[2]],children:M.jsx(Io,{phenotype:t,skinMode:e,motion:i,alive:De,best:c.heroSkin,fur:a&&!A?0:c.furShells})}),c.contactShadow>0&&(a||!I.wades)&&M.jsx(oi,{position:[0,ye+(a?0:B*.002),0],scale:B*2.4,blur:2.2,opacity:a?.5:.62,far:B,resolution:c.contactShadow},c.contactShadow),M.jsx(Qa,{makeDefault:!0,target:[0,0,0],dampingFactor:ti,enableDamping:!ie,enablePan:!1,minDistance:B*.7,maxDistance:B*7,maxPolarAngle:a?Math.PI:Math.PI/2-.04}),M.jsx(Uo,{size:B,focus:Ue,view:a?null:L.camera}),l&&l.length>0&&M.jsx(zo,{covers:l,onClearing:Ce})]},"creature-canvas"),!a&&M.jsx("div",{ref:se,className:"stage-vignette",style:{"--edge":L.vignette}}),oe==="wait"&&M.jsx("p",{className:"stage-says",children:"Preparing…"}),oe==="still"&&M.jsx("p",{className:"stage-says",children:"Drawing is slow on this machine, so the creature holds still. Drag to turn it."})]})}function Fo({onDrawn:t}){const e=x.useRef(!1);return ve(()=>{e.current||(e.current=!0,t())}),null}function Oo(){const t=q(e=>e.invalidate);return x.useEffect(()=>{let e=0,i=0;const a=()=>{const o=performance.now();t(),e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>{i=window.setTimeout(a,Math.max(250,(performance.now()-o)*2))})})};return a(),()=>{cancelAnimationFrame(e),clearTimeout(i)}},[t]),null}function Lo(t){return dt(t)}const ko=.6,jo=.3;function Io({phenotype:t,skinMode:e,motion:i,alive:a,best:o,fur:s}){const r=x.useMemo(()=>a?Ga(t):null,[t,a]),n=x.useMemo(()=>Nt(t),[t]),l=Lo(n);ve((f,h)=>{if(!r)return;const m=i==="run"?n.sprint:i==="walk"?n.speed*ko:l?.25:0;Wa(r,{dt:Math.min(h,jo),speed:m,cruise:n.speed,sleep:0,eat:0,swim:l,turn:0,idle:i==="stand"?1:0})});const[u,c]=x.useState(null),p=!a||u===t;return x.useEffect(()=>{if(!a)return;let f=null;const h=setTimeout(()=>{e!=="hybrid"?c(t):f=Ba(t,{quality:o,carved:!1,rigged:!0},()=>c(t))},150);return()=>{clearTimeout(h),f==null||f()}},[t,a,o,e]),M.jsx(Ha,{phenotype:t,skinMode:e,rig:r,carved:!r,quality:p?o:"low",fur:s})}export{Zo as C,ui as F,zo as L,qo as M,Vt as S,Wo as W,_o as a,Fo as b,Ci as c,co as d,St as e,Eo as f,oi as g,Ko as p,Lo as s};
