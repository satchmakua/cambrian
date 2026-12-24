import{c9 as X,w as s,V as L,a9 as J,x as Q,ab as ee,aS as P,aU as D,Z as I,a1 as oe,a0 as A,a2 as te,aW as U,aL as ae,a7 as ie,a5 as se,aT as ne,aR as le,aO as ce,aP as re,ca as de,b1 as fe,c0 as he}from"./plantLook-Dixbjcb2.js";import{bQ as F,cH as me}from"./index-wM0TMssi.js";const $=.8,ue=[{at:-.5,zenith:"#0b1433",middle:"#182750",horizon:"#33466f",glow:"#4a5f94",cloudLit:"#5d6f9c",cloudShade:"#1c2746",light:"#9db8ff",sun:0,sky:"#7a8ee0",ground:"#343c54",ambient:1.12,env:.36},{at:-.22,zenith:"#152150",middle:"#36427a",horizon:"#6f6a92",glow:"#a8708f",cloudLit:"#8c7fa8",cloudShade:"#2c3157",light:"#a9b4f0",sun:0,sky:"#8f93dc",ground:"#403a50",ambient:1.1,env:.34},{at:.03,zenith:"#2c4685",middle:"#7d76a4",horizon:"#dc9f8b",glow:"#ff9a55",cloudLit:"#ffb58c",cloudShade:"#6b5a80",light:"#ffbd92",sun:.85,sky:"#b9b2dc",ground:"#6a4d3c",ambient:1.5,env:.42},{at:.22,zenith:"#3f74b6",middle:"#8fb0d0",horizon:"#ecd0ad",glow:"#ffcf8a",cloudLit:"#ffe2bd",cloudShade:"#9a94ab",light:"#ffc98c",sun:2,sky:"#c4d2ee",ground:"#7a6242",ambient:1.1,env:.52},{at:.5,zenith:"#2f72bd",middle:"#76aedb",horizon:"#c6dde6",glow:"#fff0cf",cloudLit:"#fffaf0",cloudShade:"#a9b7c8",light:"#ffefd2",sun:2.35,sky:"#c5dcfa",ground:"#7d6c48",ambient:.95,env:.6}],G=["zenith","middle","horizon","glow","cloudLit","cloudShade","sky","ground"],ve=e=>e.map(a=>({...Object.fromEntries([...G,"light"].map(o=>[o,new s(a[o])]))})),_=new WeakMap;function pe(e){let a=_.get(e);return a||_.set(e,a=ve(e)),a}const ge=new s("#a6bcff"),we=1.35,be={zenith:new s("#7f8d9b"),middle:new s("#9caab4"),horizon:new s("#b9c4c9")},ye={zenith:new s("#5c6975"),middle:new s("#7b8993"),horizon:new s("#99a6ab")},xe={zenith:new s("#98a4b0"),middle:new s("#b4bec6"),horizon:new s("#cdd6da")};function ke(){const e=()=>new s;return{zenith:e(),middle:e(),horizon:e(),haze:e(),glow:e(),cloudLit:e(),cloudShade:e(),sun:new L(0,1,0),moon:new L(0,-1,0),light:{dir:new L(0,1,0),color:e(),intensity:0},sky:e(),ground:e(),ambient:0,env:0,hazeFrom:0,hazeTo:0,day:0,night:0,stars:0,cover:0}}const z=J.smoothstep,H=e=>.2126*e.r+.7152*e.g+.0722*e.b,u=new s,ze={zenith:new s("#6b5040"),middle:new s("#957054"),horizon:new s("#bd8c62")},Se={zenith:new s("#8fa9c6"),middle:new s("#b3c6d8"),horizon:new s("#d5e0e8")},Ne=new s("#ff9f5e"),qe=new s("#e4edff"),Te=new s("#ffd08a"),Le=new s("#aebfd6"),R=new s(1,.74,.46);function Ee(e,a){const{dust:o,frost:t,flash:i,snow:f,autumn:l}=a,d=Math.max(.05,Math.min(1,H(e.horizon)/.7));for(const n of["zenith","middle","horizon"])t>0&&e[n].lerp(u.copy(Se[n]).multiplyScalar(d),.45*t),o>0&&e[n].lerp(u.copy(ze[n]).multiplyScalar(d),.9*o),i>0&&e[n].lerp(R,.7*i);e.cloudLit.lerp(e.middle,.6*o),e.cloudShade.lerp(e.zenith,.6*o),e.light.color.lerp(Te,.3*l*e.day).lerp(qe,.5*Math.max(t,f*.6)*e.day).lerp(Ne,.65*o*e.day),e.light.intensity*=1-.5*o*e.day,e.ground.lerp(u.copy(Le).multiplyScalar(.35+.65*e.day),.7*f),e.sky.lerp(u.set(1,.8,.6),.45*o*e.day).lerp(R,.8*i),e.ambient=Math.max($,e.ambient*(1-.2*o))+2.4*i,e.hazeTo=Math.max(230,e.hazeTo*(1-.45*o-.2*t)),e.haze.copy(e.horizon).lerp(e.middle,.32),e.stars*=1-o}function v0(e,a,o,t=X,i=null){const f=(i==null?void 0:i.hours)??ue,l=pe(f),d=e*Math.PI*2,n=Math.sin(d);o.sun.set(Math.cos(d)*.85,n,.42).normalize(),o.moon.set(-Math.cos(d)*.9,-n*.34+.08,-.8).normalize();let c=0;for(;c<f.length-2&&f[c+1].at<n;)c++;const g=f[c],r=f[c+1],m=z(n,g.at,r.at),v=p=>g[p]+(r[p]-g[p])*m;for(const p of G)o[p].copy(l[c][p]).lerp(l[c+1][p],m);o.day=z(n,-.1,.25),o.night=1-z(n,-.34,0);const{cloud:h,rain:S,snow:x}=a,k=h*h,K=Math.max(.045,H(o.horizon)/.7),V=x?xe:ye;for(const p of["zenith","middle","horizon"])u.copy(be[p]).lerp(V[p],Math.min(1,S*1.2)).multiplyScalar(Math.min(1,K)),u.lerp(o[p],.55*o.night),o[p].lerp(u,k);u.copy(o.middle).multiplyScalar(1.12),o.cloudLit.lerp(u,k*.9),u.copy(o.zenith).multiplyScalar(.95),o.cloudShade.lerp(u,k*.8),o.glow.lerp(o.horizon,k*.85);const Z=v("sun")*z(n,-.02,.06),Y=we*((i==null?void 0:i.moon)??1)*z(-n,.06,.24),N=n>-.03;return o.light.dir.copy(N?o.sun:o.moon),o.light.dir.y=N?Math.max(o.light.dir.y,.16):o.light.dir.y*1.5+.12,o.light.dir.normalize(),N?o.light.color.copy(l[c].light).lerp(l[c+1].light,m).lerp(u.set(1,1,1),.7*k):o.light.color.copy(ge),o.light.intensity=(N?Z:Y)*(1-(N?.72:.45)*h),o.sky.lerp(u.setRGB(.78,.83,.88).lerp(o.sky,o.night),.6*k),o.ambient=Math.max($,v("ambient")*(1+.3*h)),o.env=v("env")*(1-.2*h),o.hazeFrom=55-35*h,o.hazeTo=780-200*h-260*S,i&&(o.hazeFrom*=i.haze[0],o.hazeTo*=i.haze[1]),o.haze.copy(o.horizon).lerp(o.middle,.32),o.stars=o.night*(1-z(h,.25,.8)),o.cover=.3+.7*h,Ee(o,t),o}const Me=`
    p *= 1.22;
    edge -= 0.05 * (1.0 - uCover);
    soft = mix(0.12, 0.2, uCover);
`,We={haze:[.8,.94],moon:1.35,hours:[{at:-.5,zenith:"#0c0e22",middle:"#1b1a34",horizon:"#46293a",glow:"#8a3a30",cloudLit:"#6a5570",cloudShade:"#1e1626",light:"#a8b4ff",sun:0,sky:"#8a86d0",ground:"#7a3c2a",ambient:1.75,env:.4},{at:-.22,zenith:"#171736",middle:"#43304f",horizon:"#8d4a4c",glow:"#d8583a",cloudLit:"#9a5f68",cloudShade:"#30203a",light:"#b8b0ea",sun:0,sky:"#9a88cc",ground:"#7a4030",ambient:1.6,env:.4},{at:.03,zenith:"#3b3560",middle:"#9a5a5e",horizon:"#f08a4e",glow:"#ff7430",cloudLit:"#ff9a62",cloudShade:"#5c3c50",light:"#ff9e62",sun:1.05,sky:"#d0aebc",ground:"#7e4c36",ambient:1.85,env:.42},{at:.22,zenith:"#5f6f92",middle:"#b79c94",horizon:"#eebd8c",glow:"#ffc27a",cloudLit:"#f7d3ae",cloudShade:"#8d7a82",light:"#ffc288",sun:2.1,sky:"#d2c6d2",ground:"#6e5240",ambient:1.12,env:.5},{at:.5,zenith:"#5d7ea6",middle:"#9fb2bd",horizon:"#dccab0",glow:"#ffeccb",cloudLit:"#f3ebdf",cloudShade:"#93908f",light:"#ffe8c8",sun:2.5,sky:"#cfd8e6",ground:"#66543f",ambient:1.02,env:.56}],dome:`
    // the volcano's own light on the sky over it
    float toward = max(dot(normalize(vec2(d.x, d.z) + 1e-5), uMark.xz), 0.0);
    float over = pow(toward, 14.0) * exp(-h * 5.0);
    c += vec3(0.55, 0.12, 0.03) * over * (0.12 + 0.75 * uNight);
  `,clouds:`
    // banks of ash and steam, low, ragged and quick
    p = p * vec2(0.62, 0.9) + vec2(uTime * 0.006, 0.0);
    p += 0.35 * (flatNoise(p * 2.7) - 0.5);
    edge -= 0.12 * (1.0 - uCover);
    soft = 0.3;
  `},Ce={haze:[.2,.46],moon:1.05,hours:[{at:-.5,zenith:"#0a1730",middle:"#152a48",horizon:"#2f4a60",glow:"#46607e",cloudLit:"#54708c",cloudShade:"#1a2a40",light:"#9fc0ff",sun:0,sky:"#7494d8",ground:"#2e4438",ambient:1.6,env:.34},{at:-.22,zenith:"#142650",middle:"#345078",horizon:"#6b7a90",glow:"#a08a8c",cloudLit:"#8290a4",cloudShade:"#2a3a56",light:"#a9bcf0",sun:0,sky:"#88a0d8",ground:"#3a463e",ambient:1.12,env:.34},{at:.03,zenith:"#2f5078",middle:"#7c8a96",horizon:"#e0b684",glow:"#ffb45e",cloudLit:"#ffcf98",cloudShade:"#6a6a76",light:"#ffcb8e",sun:.95,sky:"#bcc4cc",ground:"#5e5a38",ambient:1.45,env:.42},{at:.22,zenith:"#4a7ea6",middle:"#93b6bc",horizon:"#e6dcb0",glow:"#ffe09a",cloudLit:"#fff0c8",cloudShade:"#929c9a",light:"#ffdc98",sun:2.1,sky:"#c8dcd4",ground:"#66683a",ambient:1.1,env:.5},{at:.5,zenith:"#4384b4",middle:"#86b6c4",horizon:"#cfe0d2",glow:"#fff4cc",cloudLit:"#fffbea",cloudShade:"#a2b2b0",light:"#fff0c4",sun:2.3,sky:"#c8e2de",ground:"#626a38",ambient:.98,env:.56}],dome:"",clouds:`
    // rags of wet cloud, one under another
    p = mat2(0.9, 0.3, -0.3, 0.9) * p * vec2(1.5, 0.75);
    edge -= 0.07 * (1.0 - uCover);
    soft = 0.34;
    thick = 0.88;
  `},Ie={haze:[.9,1.05],moon:1.45,hours:[{at:-.5,zenith:"#071230",middle:"#12264e",horizon:"#2a4a72",glow:"#4a78a0",cloudLit:"#5a76a4",cloudShade:"#182848",light:"#b4ccff",sun:0,sky:"#7c9cec",ground:"#4c6080",ambient:1.1,env:.4},{at:-.22,zenith:"#122050",middle:"#3a4a86",horizon:"#7a7eb0",glow:"#b088b0",cloudLit:"#8c8cc0",cloudShade:"#2c386a",light:"#b0c0ff",sun:0,sky:"#90a0e8",ground:"#5a6488",ambient:1.08,env:.4},{at:.03,zenith:"#2a4a90",middle:"#8088b8",horizon:"#eeb2a8",glow:"#ff9e78",cloudLit:"#ffc0b0",cloudShade:"#747098",light:"#ffc4a8",sun:.85,sky:"#bcc0ec",ground:"#8088a4",ambient:1.45,env:.46},{at:.22,zenith:"#3a78c4",middle:"#94bce2",horizon:"#f0dcd0",glow:"#ffe0b8",cloudLit:"#fff0e2",cloudShade:"#a4acc6",light:"#ffdcb4",sun:1.9,sky:"#c8dcfa",ground:"#98a4b8",ambient:1.05,env:.54},{at:.5,zenith:"#2468bc",middle:"#74b0e4",horizon:"#d4e8f4",glow:"#fff8e8",cloudLit:"#ffffff",cloudShade:"#b4c4d8",light:"#fff4e0",sun:2.05,sky:"#cce2ff",ground:"#a0acbe",ambient:.92,env:.6}],dome:`
    // the northern lights: curtains that hang and sway, green under violet
    if (uNight > 0.01 && d.y > 0.03) {
      float az = atan(d.x, d.z);
      float show = 0.0; vec3 lights = vec3(0.0);
      for (int k = 0; k < 2; k++) {
        float f = float(k);
        float sway = 0.3 * sin(az * (1.6 + f) + uTime * 0.05 + f * 2.0) + 0.2 * flatNoise(vec2(az * 2.4 + f * 9.0, uTime * 0.05));
        float foot = 0.2 + 0.16 * f + 0.22 * sway;
        float up = (d.y - foot) / (0.34 + 0.1 * f);
        float ray = 0.35 + 0.65 * flatNoise(vec2(az * 26.0 + 8.0 * sway, uTime * 0.16 + f * 5.0));
        float hang = smoothstep(0.0, 0.14, up) * exp(-max(up, 0.0) * 2.5);
        float along = smoothstep(0.2, 0.56, flatNoise(vec2(az * 1.3 + uTime * 0.02 + f * 31.0, 4.0 + uTime * 0.012)));
        lights += mix(vec3(0.05, 0.85, 0.4), vec3(0.45, 0.15, 0.8), smoothstep(0.1, 0.75, up)) * hang * ray * along;
      }
      c += lights * uNight * uClear * 1.25 * (1.0 - uCover * 0.3);
    }
  `,clouds:`
    // mares' tails, high and thin: combed out down the wind, and hooked at the end
    float fair = 1.0 - smoothstep(0.35, 0.85, uCover);
    vec2 comb = mat2(0.82, 0.57, -0.57, 0.82) * p;
    comb.y += 0.32 * sin(comb.x * 0.9) + 0.12 * flatNoise(comb * 1.4);
    p = comb * vec2(0.42, 2.7);
    edge -= 0.13 * fair;
    soft = mix(0.2, 0.42, fair);
    thick = mix(0.94, 0.62, fair);
  `},Oe={haze:[.34,.5],moon:1.1,hours:[{at:-.5,zenith:"#0c1a26",middle:"#1a3036",horizon:"#35504a",glow:"#4c6a5a",cloudLit:"#58706c",cloudShade:"#1c2c30",light:"#a8d0d0",sun:0,sky:"#78a0a8",ground:"#38482c",ambient:1.75,env:.32},{at:-.22,zenith:"#1a2c40",middle:"#3e5458",horizon:"#747c6a",glow:"#a08c6c",cloudLit:"#86907e",cloudShade:"#303e40",light:"#b0c8c0",sun:0,sky:"#90a8a0",ground:"#44482c",ambient:1.15,env:.32},{at:.03,zenith:"#3c5468",middle:"#8a8a74",horizon:"#dcb070",glow:"#ffb050",cloudLit:"#f4c488",cloudShade:"#66645a",light:"#ffc47c",sun:.9,sky:"#c4c0a0",ground:"#5c5430",ambient:1.45,env:.38},{at:.22,zenith:"#5e8088",middle:"#a0aa8c",horizon:"#dcd29a",glow:"#ffe08c",cloudLit:"#f6e8b8",cloudShade:"#8c9080",light:"#ffdc90",sun:1.8,sky:"#d0d4b0",ground:"#626034",ambient:1.14,env:.44},{at:.5,zenith:"#5c8c98",middle:"#9cb49c",horizon:"#d2d6aa",glow:"#fff0b4",cloudLit:"#f8f4d6",cloudShade:"#98a08c",light:"#fff0bc",sun:1.95,sky:"#d0dcbc",ground:"#606236",ambient:1.04,env:.48}],dome:"",clouds:`
    // one low lid of it, sagging, hardly broken
    p *= vec2(0.55, 0.8);
    edge -= 0.2 * (1.0 - uCover);
    soft = 0.4;
    thick = 0.9;
  `},Fe={haze:[1,1.12],moon:1.35,hours:[{at:-.5,zenith:"#070d2c",middle:"#121f4a",horizon:"#2c3664",glow:"#56588c",cloudLit:"#4a5484",cloudShade:"#161d3c",light:"#b4c6ff",sun:0,sky:"#7c8ce4",ground:"#4a4048",ambient:1.08,env:.38},{at:-.22,zenith:"#18205a",middle:"#4a3f7c",horizon:"#9c6484",glow:"#e07c70",cloudLit:"#a07898",cloudShade:"#302c58",light:"#b4b8f4",sun:0,sky:"#9890dc",ground:"#5c4450",ambient:1.08,env:.38},{at:.03,zenith:"#34508e",middle:"#a07c90",horizon:"#f4a064",glow:"#ff8a3c",cloudLit:"#ffb078",cloudShade:"#7a5a70",light:"#ffb074",sun:1.1,sky:"#d0b4c4",ground:"#8a5c3c",ambient:1.4,env:.44},{at:.22,zenith:"#4a82c0",middle:"#a0b8cc",horizon:"#f2d6a4",glow:"#ffd484",cloudLit:"#ffe8c4",cloudShade:"#b09c98",light:"#ffd090",sun:2.35,sky:"#d8d8dc",ground:"#a07c50",ambient:1.05,env:.52},{at:.5,zenith:"#2c6cb8",middle:"#7eb0d8",horizon:"#e8dcc0",glow:"#fff6dc",cloudLit:"#fffaf0",cloudShade:"#c0bab4",light:"#fff2d8",sun:2.75,sky:"#d4e0f0",ground:"#a88860",ambient:.95,env:.58}],dome:`
    // out here there is nothing between one and the stars
    if (uNight > 0.01 && d.y > 0.0) {
      vec3 way = normalize(vec3(0.62, 0.3, -0.72));
      float off = dot(d, way);
      vec2 on = vec2(dot(d, normalize(cross(way, vec3(0.0, 1.0, 0.0)))) * 3.4 + d.y, off * 5.0);
      float cloud = flatNoise(on * 2.0) * 0.55 + flatNoise(on * 5.1) * 0.3 + flatNoise(on * 11.0) * 0.15;
      float band = exp(-off * off * 11.0) * smoothstep(0.28, 0.8, cloud);
      float lane = exp(-off * off * 90.0) * smoothstep(0.4, 0.7, flatNoise(on * 3.3 + 9.0));
      vec3 dust = mix(vec3(0.2, 0.17, 0.34), vec3(0.5, 0.34, 0.3), smoothstep(0.5, 0.85, cloud));
      c += dust * band * (1.0 - 0.8 * lane) * uStars * 0.8 * smoothstep(0.0, 0.25, d.y);
    }
  `,clouds:`
    // a few long streaks, high up, and nothing in them
    float fair = 1.0 - smoothstep(0.35, 0.85, uCover);
    p *= vec2(0.3, 1.9);
    edge += 0.03 * fair;
    soft = mix(0.2, 0.36, fair);
    thick = mix(0.94, 0.5, fair);
  `},_e={haze:[.7,.86],moon:1.15,hours:[{at:-.5,zenith:"#120a34",middle:"#24185a",horizon:"#4c2f78",glow:"#8a4aa0",cloudLit:"#6a4c98",cloudShade:"#20143c",light:"#a8a0ff",sun:0,sky:"#8c78e0",ground:"#3c4a6a",ambient:1.2,env:.4},{at:-.22,zenith:"#1c1450",middle:"#4a2c7a",horizon:"#9a4c8c",glow:"#e06a9c",cloudLit:"#94609c",cloudShade:"#30205a",light:"#b0a0f4",sun:0,sky:"#9c80dc",ground:"#4c4668",ambient:1.14,env:.4},{at:.03,zenith:"#2c4a80",middle:"#7c6aa8",horizon:"#f49a9c",glow:"#ff8a7a",cloudLit:"#ffb0b4",cloudShade:"#66548c",light:"#ffb4a0",sun:.95,sky:"#c8a8d8",ground:"#5c5470",ambient:1.42,env:.46},{at:.22,zenith:"#2f8290",middle:"#8ab8b8",horizon:"#f4ccc0",glow:"#ffd0b0",cloudLit:"#ffe2d8",cloudShade:"#9a88b0",light:"#ffd8b8",sun:1.95,sky:"#ccd0e4",ground:"#6c5c7c",ambient:1.12,env:.54},{at:.5,zenith:"#2a8a92",middle:"#7cc4b8",horizon:"#ecd4d4",glow:"#fff0dc",cloudLit:"#fff4f2",cloudShade:"#a89cc0",light:"#fff0e0",sun:2.2,sky:"#d0e0e6",ground:"#6c6080",ambient:1,env:.6}],dome:`
    // the world this one goes round, with its rings, and a small red moon
    {
      vec3 at = normalize(vec3(uMark.x * 0.83 - uMark.z * 0.55, 0.46, uMark.z * 0.83 + uMark.x * 0.55));
      vec3 side = normalize(cross(at, vec3(0.0, 1.0, 0.0))), top = cross(side, at);
      vec2 on = vec2(dot(d, side), dot(d, top)) / 0.17;
      float front = step(0.0, dot(d, at)), r = length(on);
      on = mat2(0.93, 0.36, -0.36, 0.93) * on;
      vec3 n = vec3(on, sqrt(max(0.0, 1.0 - r * r)));
      vec3 sunward = normalize(vec3(dot(uSun, side), dot(uSun, top), -dot(uSun, at) * 0.4 + 0.5));
      float lit = smoothstep(-0.25, 0.8, dot(n, sunward));
      float belt = flatNoise(vec2(on.x * 0.7 + uTime * 0.004, on.y * 7.0 + 0.8 * flatNoise(on * 3.0)));
      vec3 ball = mix(vec3(0.42, 0.24, 0.4), vec3(0.9, 0.62, 0.5), belt) * (0.12 + 0.95 * lit);
      float disc = front * (1.0 - smoothstep(0.985, 1.0, r));
      vec2 ring = vec2(on.x, on.y * 4.6);
      float w = length(ring), stripes = 0.45 + 0.55 * flatNoise(vec2(w * 17.0, 3.0));
      float band = front * smoothstep(1.28, 1.34, w) * (1.0 - smoothstep(2.05, 2.15, w)) * stripes;
      float behind = step(0.0, on.y) * disc;
      float airy = mix(0.62, 0.92, uNight) * smoothstep(0.02, 0.2, d.y);
      c = mix(c, ball, disc * airy);
      c = mix(c, vec3(0.85, 0.68, 0.72) * (0.35 + 0.65 * uClear), band * (1.0 - behind) * airy * 0.75);
      hidden = max(disc, band * 0.8) * airy;
      vec3 small = normalize(vec3(-uMark.z * 0.9 - uMark.x * 0.2, 0.62, uMark.x * 0.9 - uMark.z * 0.2));
      float m = acos(clamp(dot(d, small), -1.0, 1.0)) / 0.034;
      float spot = 1.0 - smoothstep(0.96, 1.0, m);
      c = mix(c, vec3(0.75, 0.32, 0.3) * (0.6 + 0.5 * flatNoise(d.xz * 60.0)), spot * airy * 0.9);
      hidden = max(hidden, spot);
    }
  `,clouds:`
    // ripples: cloud laid in ribs from one side of the sky to the other
    float fair = 1.0 - smoothstep(0.4, 0.9, uCover);
    vec2 bent = p + 0.5 * vec2(flatNoise(p * 0.8), flatNoise(p * 0.8 + 9.0));
    float rib = 0.5 + 0.5 * sin(dot(bent, vec2(4.6, 7.4)));
    edge -= (0.19 * rib - 0.05) * fair;
    soft = mix(0.2, 0.26, fair);
    thick = mix(0.94, 0.8, fair);
  `},Re={forest:Ce,snow:Ie,swamp:Oe,desert:Fe,volcanic:We,alien:_e};function p0(e){return!e||e==="meadow"?null:Re[e]}const Pe=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww; // (as far as anything can be: behind all that is drawn)
}`,De=(e,a)=>`
uniform vec3 uMark;
uniform vec3 uZenith; uniform vec3 uMiddle; uniform vec3 uHorizon; uniform vec3 uGlow;
uniform vec3 uCloudLit; uniform vec3 uCloudShade;
uniform vec3 uSun; uniform vec3 uMoon;
uniform float uTime; uniform float uCover; uniform float uStars; uniform float uNight; uniform float uClear;
varying vec3 vDir;
float hash2(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float hash3(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
${D}
float puffs(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < OCTAVES; i++) {
    v += a * flatNoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7;
    a *= 0.5;
  }
  return v / (1.0 - pow(0.5, float(OCTAVES)));
}
void main() {
  vec3 d = normalize(vDir);
  float h = max(d.y, 0.0);
  vec3 c = mix(uHorizon, uMiddle, smoothstep(0.02, 0.3, h));
  c = mix(c, uZenith, smoothstep(0.2, 0.95, h));
  // the light about the sun, widest when it is low
  float s = max(dot(d, uSun), 0.0);
  float low = 1.0 - smoothstep(0.05, 0.5, uSun.y);
  float up = smoothstep(-0.28, 0.02, uSun.y);
  float glow = (pow(s, 5.0) * 0.75 * low * exp(-h * 2.6) + pow(s, 28.0) * 0.4) * up * smoothstep(0.0, 0.07, d.y);
  c = mix(c, uGlow, min(0.95, glow));
  float hidden = 0.0;
  ${e}
  float veil = 0.0;
  if (d.y > 0.0) {
    // stars, and the pale band of them across the sky
    if (uStars > 0.01) {
      vec3 q = d * 84.0;
      vec3 id = floor(q);
      float r = hash3(id);
      vec3 at = 0.5 + 0.32 * (vec3(hash3(id + 7.0), hash3(id + 13.0), hash3(id + 19.0)) * 2.0 - 1.0);
      float big = smoothstep(0.93, 1.0, r);
      big *= big;
      float twinkle = 0.75 + 0.25 * sin(uTime * (1.0 + 3.0 * hash3(id + 3.0)) + r * 90.0);
      float star = step(0.86, r) * (1.0 - smoothstep(0.0, 0.11 + 0.08 * big, length(fract(q) - at))) * (0.5 + 1.0 * big) * twinkle;
      float across = dot(d, normalize(vec3(0.55, 0.45, -0.7)));
      float band = exp(-across * across * 16.0) * (0.35 + 0.65 * flatNoise(d.xz * 5.0 + d.y * 3.0));
      c += (star * vec3(0.85, 0.92, 1.0) + band * vec3(0.05, 0.06, 0.1)) * uStars * (1.0 - hidden) * smoothstep(0.02, 0.22, d.y);
    }
    // the clouds, on a sheet overhead that runs away to the horizon
    vec2 p = d.xz / (d.y + 0.16) * 0.95 + vec2(uTime * 0.0045, uTime * 0.0022);
    float edge = mix(0.66, 0.16, uCover), soft = 0.2, thick = 0.94;
    // (the place's own kind of cloud: drawn out, heaped or rippled, until the sky closes)
    ${a}
    float n = puffs(p);
    veil = smoothstep(edge, edge + soft, n) * smoothstep(0.02, 0.16, d.y);
    vec3 side = uNight > 0.5 ? uMoon : uSun;
#ifdef FINE
    float toward = puffs(p + side.xz * 0.22);
    float lit = clamp(0.62 + (n - toward) * 3.2 - (n - edge) * 0.55, 0.0, 1.0);
#else
    float lit = clamp(1.02 - (n - edge) * 2.4, 0.0, 1.0);
#endif
    vec3 cloud = mix(uCloudShade, uCloudLit, lit);
    // (thin edges near the sun or the moon are shone through)
    cloud += uGlow * pow(max(dot(d, side), 0.0), 9.0) * (1.0 - veil) * 0.5;
    cloud = mix(uHorizon, cloud, smoothstep(0.02, 0.3, d.y));
    // the sun and the moon, behind the clouds
    float clear = (1.0 - veil) * uClear;
    float disc = smoothstep(0.99925, 0.99955, s);
    c = mix(c, vec3(1.0, 0.95, 0.82), disc * clear);
    c += uGlow * pow(s, 420.0) * 0.6 * clear * up;
    float m = dot(d, uMoon);
    if (uNight > 0.01 && m > 0.95) {
      float ball = smoothstep(0.99895, 0.99915, m);
      vec3 mx = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
      vec2 on = vec2(dot(d, mx), dot(d, cross(mx, uMoon))) * 60.0;
      float seas = smoothstep(0.42, 0.68, flatNoise(on + 4.0) * 0.65 + flatNoise(on * 2.3) * 0.35);
      vec3 face = mix(vec3(0.78, 0.79, 0.76), vec3(0.42, 0.46, 0.53), seas) * (0.8 + 0.2 * smoothstep(0.99895, 0.9997, m));
      c = mix(c, face, ball * uNight * clear);
      c += vec3(0.35, 0.45, 0.7) * (pow(m, 900.0) * 0.4 * (1.0 - ball) + pow(m, 90.0) * 0.14 * (1.0 - 0.8 * ball)) * uNight * clear;
    }
    c = mix(c, cloud, veil * thick);
  }
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  // (a slow gradient bands in eight bits without a little noise)
  gl_FragColor.rgb += (hash2(gl_FragCoord.xy) - 0.5) / 200.0;
}`,E={uSkyHigh:{value:new s(.2,.4,.7)},uSkyLow:{value:new s(.7,.8,.85)},uSkyHills:{value:new s(.1,.15,.1)}},Ae=[.24,.3,.2];function g0(e,a=null){const o=new s(...(a==null?void 0:a.hills)??Ae),t=ke(),i={time:{value:0},cover:{value:0},stars:{value:0},night:{value:0},clear:{value:1}};return{material:new Q({vertexShader:Pe,fragmentShader:De((a==null?void 0:a.sky.dome)??"",(a==null?void 0:a.sky.clouds)??Me),defines:e?{FINE:"",OCTAVES:5}:{OCTAVES:4},uniforms:{uZenith:{value:t.zenith},uMiddle:{value:t.middle},uHorizon:{value:t.horizon},uGlow:{value:t.glow},uCloudLit:{value:t.cloudLit},uCloudShade:{value:t.cloudShade},uSun:{value:t.sun},uMoon:{value:t.moon},uMark:{value:(a==null?void 0:a.mark)??new L(0,0,1)},...P,uTime:i.time,uCover:i.cover,uStars:i.stars,uNight:i.night,uClear:i.clear},side:ee,depthWrite:!1,toneMapped:!1,fog:!1}),look:t,show:(l,d)=>{i.time.value=l,i.cover.value=t.cover,i.stars.value=t.stars,i.night.value=t.night,i.clear.value=1-Math.min(1,d*1.1),E.uSkyHigh.value.copy(t.zenith).lerp(t.middle,.45).lerp(t.cloudLit,.4*t.cover),E.uSkyLow.value.copy(t.horizon),E.uSkyHills.value.copy(t.haze).multiply(o)}}}const W=`
float plates(vec2 k, out float own) {
  vec2 id = floor(k), at = fract(k);
  float d1 = 9.0, d2 = 9.0;
  own = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j)), n = id + g;
    vec2 o = fract(sin(vec2(dot(n, vec2(127.1, 311.7)), dot(n, vec2(269.5, 183.3)))) * 43758.5);
    float d = length(g + 0.15 + 0.7 * o - at);
    if (d < d1) { d2 = d1; d1 = d; own = o.x; } else if (d < d2) d2 = d;
  }
  return d2 - d1;
}
`,Ue=`
${W}
void kindGround(inout vec3 c, inout vec3 shine, vec3 p, float up, float mark, float fw, float time) {
  vec2 q = p.xz;
  float close = 1.0 - smoothstep(0.12, 0.5, fw);
  float big = gFbm(q * 0.035 + 3.0), mid = gFbm(q * 0.3);
  float grown = smoothstep(0.0, 0.05, c.g - max(c.r, c.b) * 1.02);
  // ropes of old lava, wrinkled across the way it ran
  vec2 w = q + 5.0 * vec2(flatNoise(q * 0.11), flatNoise(q * 0.11 + 9.0));
  float rope = flatNoise(vec2(dot(w, vec2(0.8, 0.6)) * 2.1 + 2.2 * flatNoise(w * 0.45), dot(w, vec2(-0.6, 0.8)) * 0.4));
  rope = mix(0.5, rope, close);
  vec3 rock = mix(vec3(0.012, 0.0115, 0.014), vec3(0.062, 0.057, 0.058), rope * 0.65 + mid * 0.35);
  // the flows broke as they cooled: plates of it, each its own shade, dark in the joins
  float seen = 1.0 - smoothstep(0.35, 1.3, fw);
  float size = mix(0.36, 0.95, smoothstep(0.35, 0.65, flatNoise(q * 0.07 + 60.0)));
  vec2 k = q * size + 1.5 * vec2(flatNoise(q * 0.5), flatNoise(q * 0.5 + 5.0));
  float own;
  float gap = plates(k, own);
  float join = 1.0 - smoothstep(0.01, 0.07 + 0.15 * fw, gap);
  join *= smoothstep(0.25, 0.6, flatNoise(q * 0.8 + 33.0) + 0.6 * max(0.0, mark - 0.3));
  rock *= mix(1.0, (0.62 + 0.8 * own) * (1.0 - 0.75 * join), seen);
  // grey ash lies in broad drifts on the level, and iron reddens the old slopes
  float ash = smoothstep(0.52, 0.66, big + 0.16 * (mid - 0.5)) * smoothstep(0.86, 0.97, up);
  rock = mix(rock, vec3(0.12, 0.113, 0.112) * (0.7 + 0.35 * mid + 0.25 * own * seen), ash * (0.72 - 0.35 * join * seen));
  float iron = smoothstep(0.55, 0.7, gFbm(q * 0.05 + 50.0));
  rock = mix(rock, vec3(0.13, 0.042, 0.022) * (0.6 + 0.8 * mid), iron * 0.5 * (1.0 - ash) * (1.0 - 0.6 * smoothstep(0.5, 2.0, fw)));
  // moss, a green too bright to be true, creeps out over it from the islands of old ground
  float moss = smoothstep(0.5, 0.6, gFbm(q * 0.045 + 23.0) + 0.1 * (mid - 0.5)) * smoothstep(0.72, 0.95, up);
  moss *= 1.0 - smoothstep(0.3, 0.5, mark);
  float tuft = mix(0.5, flatNoise(q * 3.3) * 0.6 + flatNoise(q * 7.9) * 0.4, close);
  // (it grows in cushions, and wears thin where the rock stands up through it)
  float worn = smoothstep(0.3, 0.62, flatNoise(q * 1.15 + 11.0) * 0.6 + tuft * 0.4 + 0.5 * moss - 0.22);
  vec3 cushion = mix(vec3(0.05, 0.085, 0.012), vec3(0.17, 0.25, 0.03), tuft * 0.75 + 0.25 * mid);
  rock = mix(rock, cushion, moss * worn * 0.92);
  float flat1 = (1.0 - grown) * smoothstep(0.1, 0.5, p.y);
  c = mix(c, rock, flat1);
  c *= mix(1.0, 0.75 + 0.5 * mid, grown);
  // sulphur along the water, and round what still steams
  c = mix(c, vec3(0.42, 0.34, 0.05), 0.55 * smoothstep(0.5, 0.75, gFbm(q * 0.5 + 7.0)) * (1.0 - smoothstep(0.1, 0.7, abs(p.y - 0.3))));
  if (mark > 0.0) {
    // its light lies on the ground about it (looks.ts: under 0.3 the light is all there is)
    float reach = clamp(mark / 0.3, 0.0, 1.0);
    shine += vec3(0.085, 0.015, 0.002) * reach * reach * (0.5 + 0.5 * mid) * mix(1.0, 0.12, uDay);
    mark = max(0.0, (mark - 0.3) / 0.7);
    // by the lava the crust is baked black, and glows in its cracks
    c = mix(c, vec3(0.016, 0.012, 0.012) * (0.5 + own), mark * 0.85);
    float hot = mark * mark;
    float crack = join * smoothstep(0.45, 1.0, mark + 0.35 * (mid - 0.5));
    float pulse = 0.75 + 0.25 * sin(time * 0.8 + 9.0 * big);
    shine += mix(vec3(0.35, 0.02, 0.001), vec3(1.0, 0.17, 0.01), hot) * crack * pulse;
    shine += vec3(0.055, 0.005, 0.0) * hot * hot * own;
  }
}
`,$e=`
void kindGround(inout vec3 c, inout vec3 shine, vec3 p, float up, float mark, float fw, float time) {
  vec2 q = p.xz;
  float close = 1.0 - smoothstep(0.03, 0.16, fw);
  float green = smoothstep(0.0, 0.06, c.g - max(c.r, c.b) * 0.96);
  float mid = gFbm(q * 0.3), big = gFbm(q * 0.045 + 3.0);
  float dry = (1.0 - green) * smoothstep(0.15, 0.5, p.y);
  // a year's leaves lie on the ground, brown over black, and last week's on top
  float bed = flatNoise(q * 2.6) * 0.5 + mix(0.25, flatNoise(q * 6.5 + 4.0) * 0.5, close);
  vec3 litter = mix(vec3(0.028, 0.02, 0.009), vec3(0.16, 0.088, 0.03), bed);
  float fresh = smoothstep(0.7, 0.8, flatNoise(q * 8.0 + 21.0)) * close;
  litter = mix(litter, mix(vec3(0.36, 0.17, 0.03), vec3(0.3, 0.26, 0.05), flatNoise(q * 1.7)), 0.75 * fresh);
  c = mix(c, litter * (0.75 + 0.5 * mid), dry * 0.85);
  // moss, deep and wet, over the hummocks and up the banks
  float moss = smoothstep(0.47, 0.6, big + 0.22 * (mid - 0.5)) * smoothstep(0.55, 0.85, up);
  float nap = mix(0.5, flatNoise(q * 4.1) * 0.5 + flatNoise(q * 9.0) * 0.5, close);
  c = mix(c, mix(vec3(0.03, 0.07, 0.01), vec3(0.12, 0.2, 0.03), nap), moss * dry * 0.85);
  // where the banks are steep the earth shows, with roots down it
  float bank = (1.0 - smoothstep(0.7, 0.86, up));
  c = mix(c, vec3(0.075, 0.05, 0.028) * (0.6 + 0.8 * flatNoise(vec2(q.x + q.y, p.y * 0.4) * 2.4)), bank * 0.8);
  c *= mix(1.0, 0.8 + 0.4 * mid, green);
}
`,Ge=`
${W}
void kindGround(inout vec3 c, inout vec3 shine, vec3 p, float up, float mark, float fw, float time) {
  vec2 q = p.xz;
  float close = 1.0 - smoothstep(0.03, 0.16, fw);
  float mid = gFbm(q * 0.3);
  // old ice is blue where it is steep, and cracked across
  float ice = smoothstep(0.5, 0.75, min(c.r, c.b));
  if (ice > 0.01) {
    float own;
    float crack = 1.0 - smoothstep(0.0, 0.05 + 0.1 * fw, plates(q * 0.16 + 0.6 * flatNoise(q * 0.2), own));
    vec3 old = mix(vec3(0.62, 0.72, 0.82), vec3(0.2, 0.42, 0.6), (1.0 - smoothstep(0.7, 0.95, up)));
    c = mix(c, old * (0.9 + 0.2 * own) * (1.0 - 0.35 * crack), ice * 0.8);
  }
  // the open ground: lichens, rust and grey, and a litter of frost-broken stones
  float open = (1.0 - ice) * smoothstep(0.1, 0.4, p.y);
  float rust = smoothstep(0.55, 0.72, gFbm(q * 0.5 + 9.0));
  c = mix(c, vec3(0.2, 0.085, 0.035), open * rust * 0.5);
  float pale = smoothstep(0.58, 0.74, gFbm(q * 0.8 + 31.0));
  c = mix(c, vec3(0.4, 0.42, 0.33), open * pale * 0.45);
  float chip = smoothstep(0.74, 0.82, flatNoise(q * 3.4 + 6.0)) * close;
  c = mix(c, vec3(0.24, 0.25, 0.27), open * chip * 0.8);
  c *= 0.82 + 0.36 * mid;
  float scree = (1.0 - smoothstep(0.62, 0.84, up)) * (1.0 - 0.25 * ice);
  float beds = flatNoise(vec2(p.y * 2.4 + flatNoise(q * 0.3) * 2.0, 0.5));
  c = mix(c, vec3(0.15, 0.165, 0.195) * (0.55 + 0.8 * beds), scree * 0.85);
}
`,He=`
void kindGround(inout vec3 c, inout vec3 shine, vec3 p, float up, float mark, float fw, float time) {
  vec2 q = p.xz;
  float close = 1.0 - smoothstep(0.03, 0.16, fw);
  float mid = gFbm(q * 0.35), big = gFbm(q * 0.06 + 3.0);
  // black mud by the water, and over it moss, weed and old wet leaves
  float wet = 1.0 - smoothstep(0.05, 0.55, p.y + 0.35 * (mid - 0.5));
  vec3 mud = mix(vec3(0.018, 0.016, 0.009), vec3(0.055, 0.045, 0.022), mid);
  c = mix(c, mud, wet * 0.85 * smoothstep(-0.6, -0.1, p.y));
  float nap = mix(0.5, flatNoise(q * 4.3) * 0.5 + flatNoise(q * 9.4) * 0.5, close);
  float moss = smoothstep(0.44, 0.58, big + 0.25 * (mid - 0.5)) * (1.0 - 0.7 * wet);
  c = mix(c, mix(vec3(0.055, 0.1, 0.014), vec3(0.22, 0.3, 0.045), nap), moss * 0.75);
  float leaf = smoothstep(0.68, 0.8, flatNoise(q * 5.5 + 11.0)) * close * (1.0 - moss);
  c = mix(c, vec3(0.15, 0.09, 0.035), leaf * 0.6);
  // rust and oil where it stands and rots
  float rot = smoothstep(0.6, 0.76, gFbm(q * 0.22 + 40.0));
  c = mix(c, vec3(0.16, 0.07, 0.02), rot * wet * 0.45);
  c *= 0.8 + 0.4 * mid;
}
`,Be=`
${W}
void kindGround(inout vec3 c, inout vec3 shine, vec3 p, float up, float mark, float fw, float time) {
  vec2 q = p.xz;
  float close = 1.0 - smoothstep(0.05, 0.3, fw);
  float mid = gFbm(q * 0.22), big = gFbm(q * 0.018 + 3.0);
  float green = smoothstep(0.0, 0.05, c.g - c.r * 0.93);
  float sand = 1.0 - green;
  // the sand: paler where it is blown thin, redder where it has lain
  vec3 grain = mix(vec3(0.6, 0.34, 0.13), vec3(0.8, 0.56, 0.29), smoothstep(0.3, 0.7, big * 0.6 + mid * 0.4));
  float steep = (1.0 - smoothstep(0.82, 0.95, up));
  // (the wind's ripples, wandering, gone where a dune's face slides)
  vec2 w = q + 2.2 * vec2(flatNoise(q * 0.21), flatNoise(q * 0.21 + 8.0));
  float ripple = sin(dot(w, vec2(0.62, 0.78)) * 5.2 + 3.0 * flatNoise(q * 0.5));
  grain *= 1.0 + 0.11 * ripple * close * (1.0 - steep) * smoothstep(0.25, 0.6, flatNoise(q * 0.09 + 20.0));
  grain *= mix(1.0, 0.86 + 0.2 * flatNoise(vec2(q.x - q.y, p.y * 0.2) * 1.4), steep);
  c = mix(c, grain, sand * smoothstep(0.1, 0.5, p.y) * 0.92);
  // a pavement of dark stones where the sand has blown away
  float pave = smoothstep(0.56, 0.66, gFbm(q * 0.06 + 70.0)) * (1.0 - steep) * (1.0 - mark);
  float mine;
  float gap1 = plates(q * 2.6, mine);
  float stony = step(0.45, mine) * smoothstep(0.16, 0.26 + fw, gap1) * smoothstep(0.35, 0.6, flatNoise(q * 0.9 + 3.0));
  vec3 cobble = mix(vec3(0.3, 0.16, 0.09), vec3(0.52, 0.34, 0.2), fract(mine * 7.3)) * (0.8 + 0.4 * smoothstep(0.2, 0.7, gap1));
  c = mix(c, vec3(0.42, 0.25, 0.13), sand * pave * 0.3);
  c = mix(c, cobble, sand * pave * stony * (1.0 - smoothstep(0.12, 0.4, fw)) * 0.85);
  // the dry river's bed: pale clay, cracked into tiles that curl
  if (mark > 0.01) {
    float own;
    float gap = plates(q * 0.95 + 0.5 * flatNoise(q * 0.8), own);
    float crack = (1.0 - smoothstep(0.02, 0.1 + 0.2 * fw, gap)) * (1.0 - smoothstep(0.15, 0.6, fw));
    vec3 clay = mix(vec3(0.5, 0.36, 0.22), vec3(0.64, 0.5, 0.34), own) * (0.9 + 0.2 * mid);
    c = mix(c, clay * (1.0 - 0.62 * crack), smoothstep(0.2, 0.7, mark) * sand);
  }
  // bare rock stands in beds, red and cream, one over another
  float rock = smoothstep(9.0, 13.0, p.y);
  rock = max(rock * (1.0 - smoothstep(0.8, 0.93, up)), (1.0 - smoothstep(0.62, 0.8, up)));
  float at = p.y * 0.42 + 1.1 * flatNoise(q * 0.045);
  float bed = flatNoise(vec2(at, 3.5)), thin = flatNoise(vec2(at * 3.7, 9.5));
  vec3 stone = mix(vec3(0.33, 0.12, 0.055), vec3(0.66, 0.36, 0.18), smoothstep(0.3, 0.7, bed));
  stone = mix(stone, vec3(0.8, 0.6, 0.4), smoothstep(0.62, 0.72, thin) * 0.6);
  c = mix(c, stone * (0.8 + 0.4 * mid), rock * 0.9);
}
`,je=`
${W}
uniform vec3 uKindGlow;
void kindGround(inout vec3 c, inout vec3 shine, vec3 p, float up, float mark, float fw, float time) {
  vec2 q = p.xz;
  float close = 1.0 - smoothstep(0.05, 0.3, fw);
  float mid = gFbm(q * 0.3), big = gFbm(q * 0.04 + 3.0);
  // a skin of soft cells, plum and dusk blue, swelling between its seams
  float own;
  float gap = plates(q * 0.5 + 0.8 * flatNoise(q * 0.4), own);
  float swell = smoothstep(0.0, 0.5, gap);
  float seen = 1.0 - smoothstep(0.3, 1.2, fw);
  vec3 skin = mix(vec3(0.045, 0.034, 0.095), vec3(0.13, 0.055, 0.14), smoothstep(0.35, 0.65, big));
  skin = mix(skin, vec3(0.03, 0.095, 0.105), smoothstep(0.52, 0.66, gFbm(q * 0.05 + 40.0)) * 0.75);
  skin *= mix(1.0, (0.62 + 0.55 * swell) * (0.8 + 0.4 * own), seen) * (0.8 + 0.4 * mid);
  c = mix(c, skin, smoothstep(0.35, 0.9, p.y) * 0.9);
  // the steps' faces show what they are made of: bands of rose and bone
  float face = (1.0 - smoothstep(0.78, 0.93, up)) * smoothstep(0.4, 0.9, p.y);
  float at = p.y * 1.25 + 0.8 * flatNoise(q * 0.12);
  vec3 band = mix(vec3(0.2, 0.06, 0.14), vec3(0.5, 0.27, 0.34), smoothstep(0.35, 0.65, flatNoise(vec2(at, 5.5))));
  c = mix(c, band * (0.8 + 0.4 * mid), face * 0.9);
  // light runs in the seams, in slow waves, brightest near the water
  float wave = 0.5 + 0.5 * sin(time * 0.6 - length(q) * 0.16 + 6.0 * big);
  float seam = (1.0 - smoothstep(0.0, 0.045 + 0.12 * fw, gap)) * seen;
  float lit = smoothstep(0.45, 0.7, gFbm(q * 0.07 + 90.0)) * (1.0 - face) * smoothstep(0.1, 0.4, p.y);
  shine += uKindGlow * seam * lit * (0.12 + 0.4 * wave * wave) * (0.45 + 0.55 * mark);
  float spore = smoothstep(0.86, 0.93, flatNoise(q * 3.6 + 13.0)) * close;
  shine += uKindGlow * spore * 0.22 * lit;
}
`,Ke={forest:$e,snow:Ge,swamp:He,desert:Be,volcanic:Ue,alien:je};function w0(e){return Ke[e]}const Ve={value:new s(.2,.9,.8)},b0={value:0},q=16,b=512;function Ze(){const e=new Uint8Array(b*b*4),a=o=>(o+q)%q;for(let o=0;o<b;o++)for(let t=0;t<b;t++){const i=(t+.5)/b*q,f=(o+.5)/b*q,l=Math.floor(i),d=Math.floor(f);let n=9,c=9,g=0,r=0;for(let m=-1;m<=1;m++)for(let v=-1;v<=1;v++){const h=F(41,a(l+v),a(d+m),0),S=F(41,a(l+v),a(d+m),1),x=Math.hypot(l+v+.18+.64*h-i,d+m+.18+.64*S-f);x<n?(c=n,n=x,g=h,r=S):x<c&&(c=x)}e.set([g*255,r*255,Math.min(1,c-n)*255,255],(o*b+t)*4)}return e}let w=null;const Ye={get value(){return w||(w=new I(Ze(),b,b),w.wrapS=w.wrapT=oe,w.magFilter=A,w.minFilter=te,w.generateMipmaps=!0,w.needsUpdate=!0,w)}},y=640,Xe=1.3;function Je(e,a){const o=new Uint8Array(y*y),t=a/y;for(const i of e){const f=Xe*i.size,l=(i.x+a/2)/t-.5,d=(i.z+a/2)/t-.5,n=f/t,c=r=>Math.max(1,Math.ceil(r-n)),g=r=>Math.min(y-2,Math.floor(r+n));for(let r=c(d);r<=g(d);r++)for(let m=c(l);m<=g(l);m++){const v=1-Math.hypot(m-l,r-d)/n,h=r*y+m;v>0&&(o[h]=Math.max(o[h],Math.round(255*v)))}}return o}const O=new I(new Uint8Array(1),1,1,U);O.needsUpdate=!0;const M={value:O};function y0(e,a){const o=Je(e,a),t=new I(o,y,y,U);return t.magFilter=t.minFilter=A,t.needsUpdate=!0,M.value=t,()=>{M.value===t&&(M.value=O),t.dispose()}}const Qe={value:0},e0=`
void kindWater(inout vec4 c, vec2 p, float deep, float time) {
  // sulphur clouds the edges, in rings
  float ring = smoothstep(0.55, 0.75, flatNoise(p * 0.35 + 4.0) * 0.6 + flatNoise(p * 0.9) * 0.4);
  c.rgb = mix(c.rgb, vec3(0.62, 0.6, 0.2), 0.5 * ring * (1.0 - smoothstep(0.1, 0.75, deep)));
  c.rgb *= mix(0.4, 1.0, uDay);

}
`,o0=`
void kindWater(inout vec4 c, vec2 p, float deep, float time) {
  // fallen leaves, gathered by the slow turning of it
  vec2 q = p + 0.5 * vec2(sin(time * 0.05 + p.y * 0.2), cos(time * 0.04 + p.x * 0.2));
  float raft = smoothstep(0.55, 0.75, flatNoise(q * 0.2 + 12.0)) * step(0.04, deep);
  float leaf = smoothstep(0.66, 0.74, flatNoise(q * 3.4)) * smoothstep(0.3, 0.6, flatNoise(q * 0.9));
  float on = raft * leaf * (1.0 - smoothstep(0.12, 0.35, length(fwidth(p))));
  c.rgb = mix(c.rgb, mix(vec3(0.42, 0.2, 0.03), vec3(0.4, 0.34, 0.06), flatNoise(q * 1.3)), on);
  c.a = max(c.a, on * 0.95);
  wCover = on;
  c.rgb *= mix(0.5, 1.0, uDay);
}
`,t0=`
#ifdef WATER_LITE
uniform sampler2D uFloes;
float floes(vec2 k, out vec2 own, out vec2 to) {
  vec4 f = texture2D(uFloes, k / ${q.toFixed(1)});
  own = f.xy;
  to = vec2(0.0);
  return f.z;
}
#else
float floes(vec2 k, out vec2 own, out vec2 to) {
  vec2 id = floor(k), at = fract(k);
  float d1 = 9.0, d2 = 9.0;
  own = vec2(0.0); to = vec2(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j)), n = id + g;
    vec2 o = fract(sin(vec2(dot(n, vec2(127.1, 311.7)), dot(n, vec2(269.5, 183.3)))) * 43758.5);
    vec2 v = g + 0.18 + 0.64 * o - at;
    float d = length(v);
    if (d < d1) { d2 = d1; d1 = d; own = o; to = v; } else if (d < d2) d2 = d;
  }
  return d2 - d1;
}
#endif
`,a0=`
${t0}
uniform sampler2D uReeds;
void kindWater(inout vec4 c, vec2 p, float deep, float time) {
  // ice, fast to the shore and broken into floes farther out; more of it the harder the
  // winter, until only leads of black water are left
  vec2 own, to;
#ifdef WATER_LITE
  // (its edges bent by waves and not by noise: a weak chip pays for every read)
  vec2 bent = 0.55 + vec2(sin(p.y * 0.31 + 1.4 * sin(p.x * 0.13)), sin(p.x * 0.29 + 1.4 * sin(p.y * 0.17))) * 0.45;
#else
  vec2 bent = 1.1 * vec2(flatNoise(p * 0.16), flatNoise(p * 0.16 + 7.0)) + 0.3 * vec2(flatNoise(p * 0.6), flatNoise(p * 0.6 + 7.0));
#endif
  float gap = floes(p * 0.2 + bent, own, to);
  float cold = smoothstep(0.25, 1.0, uSnow);
  float shore = 1.0 - smoothstep(0.15, 1.1, deep);
  float here = step(own.x, 0.2 + 0.75 * cold + 0.5 * shore) * step(0.02, deep);
  // (by the shore it is one sheet, frozen to the land; the leads open farther out)
  float lead = mix(0.17, 0.035, max(cold, shore * 0.8)) - 0.2 * smoothstep(0.35, 0.9, shore);
  float ice = here * smoothstep(lead, lead + 0.05, gap);
  // (what stands up through it keeps a hole open round itself: reedHoles.ts)
  float reeds = texture2D(uReeds, p / ${me.toFixed(1)} + 0.5).r;
#ifdef WATER_LITE
  float rough = flatNoise(p * 1.7);
#else
  float rough = flatNoise(p * 1.7) * 0.6 + flatNoise(p * 4.3) * 0.4;
#endif
  float hole = reeds + 0.22 * (rough - 0.5);
  ice *= 1.0 - smoothstep(0.52, 0.6, hole);
  vec3 top = mix(vec3(0.42, 0.62, 0.74), vec3(0.84, 0.9, 0.95), smoothstep(0.25, 0.6, rough + 0.5 * cold));
  top *= 0.86 + 0.18 * own.y;
  // (a floe's rim is thicker, and blue under the water line)
  top = mix(top, vec3(0.93, 0.96, 1.0), (1.0 - smoothstep(0.0, 0.12, gap - lead)) * 0.6);
  // (thin and grey as it nears the hole, with a lip of rime at the brink)
  top = mix(top, vec3(0.5, 0.68, 0.76), smoothstep(0.2, 0.48, hole) * 0.55);
  top = mix(top, vec3(0.96, 0.98, 1.0), smoothstep(0.42, 0.5, hole) * 0.8);
  c.rgb = mix(c.rgb, vec3(0.05, 0.32, 0.42), here * (1.0 - ice) * 0.6);
  c.rgb *= mix(0.45, 1.0, uDay);
  c.rgb = mix(c.rgb, top, ice);
  c.a = max(c.a, ice * 0.97);
  // (and in the leads the water is dark: too narrow to hold the sky)
  wCover = max(ice, here * 0.6);
}
`,i0=`
void kindWater(inout vec4 c, vec2 p, float deep, float time) {
  float px = length(fwidth(p));
  // duckweed: a green skin over the still water, torn where something swam
  float skin = flatNoise(p * 0.17 + 3.0) * 0.55 + flatNoise(p * 0.5 + time * 0.01) * 0.3 + flatNoise(p * 1.6) * 0.15;
  float weed = smoothstep(0.5, 0.58, skin) * smoothstep(0.03, 0.14, deep) * (1.0 - smoothstep(0.7, 1.4, deep));
  float fleck = mix(flatNoise(p * 9.0), 0.5, smoothstep(0.05, 0.2, px));
  vec3 green = mix(vec3(0.16, 0.26, 0.02), vec3(0.36, 0.5, 0.06), fleck);
  c.rgb = mix(c.rgb, green, weed * 0.92);
  c.a = max(c.a, weed * 0.96);
  c.rgb *= mix(0.6, 1.0, uDay);
  wCover = weed * 0.9;
}
`,s0=`
void kindWater(inout vec4 c, vec2 p, float deep, float time) {
  c.rgb *= mix(0.42, 1.0, uDay);
}
`,n0=`
uniform vec3 uKindGlow;
void kindWater(inout vec4 c, vec2 p, float deep, float time) {
  // it brightens along its edges, and in slow threads that turn on themselves
  vec2 q = p * 0.14 + 1.8 * vec2(flatNoise(p * 0.09 + time * 0.02), flatNoise(p * 0.09 + 7.0));
  float swirl = 1.0 - smoothstep(0.0, 0.09, abs(flatNoise(q) * 0.65 + flatNoise(q * 2.3 + time * 0.04) * 0.35 - 0.5));
  float edge = 1.0 - smoothstep(0.02, 0.5, deep);
  c.rgb *= mix(0.42, 1.0, uDay);
  float night = 1.0 - 0.72 * uDay;
  wShine = uKindGlow * step(0.0, deep) * night * (0.36 * edge + 0.2 * swirl);
}
`,l0={forest:o0,snow:a0,swamp:i0,desert:s0,volcanic:e0,alien:n0};function c0(e){return!e||e==="meadow"?"":l0[e]}const C=8,B={value:Array.from({length:C},()=>new he(0,0,0,0))},j={value:0},x0={shallow:[.06,.2,.23],mid:[.032,.125,.16],deep:[.022,.09,.125],thick:2.1},r0={shallow:[.13,.36,.33],mid:[.035,.19,.2],deep:[.006,.085,.105],thick:1.5};function k0(e){B.value.forEach((a,o)=>{const t=e[o];t?a.set(t[0],t[1],t[2],t[3]):a.set(0,0,0,0)})}function z0(e){j.value=e}const d0={value:50},T=e=>`vec3(${e.map(a=>a.toFixed(4)).join(", ")})`,f0=`
vec3 waterSway(vec3 q, float h, float tall, float deep, vec3 root, vec3 X, vec3 Z, vec3 up, float drop) {
  // (two level ways over the ground: a valley's east and south, a planet's own round it)
  #ifdef ROUND
  vec3 E = normalize(cross(abs(up.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), up));
  vec3 S = cross(E, up);
  vec2 at = root.xz + root.y * vec2(0.71, -0.64);
  #else
  vec3 E = vec3(1.0, 0.0, 0.0), S = vec3(0.0, 0.0, 1.0);
  vec2 at = root.xz;
  #endif
  vec2 ax = vec2(dot(X, E), dot(X, S)), az = vec2(dot(Z, E), dot(Z, S));
  // (a world direction in the plant's own turned frame)
  #define OWN(d) vec2(dot(d, ax), dot(d, az))
  float ph = dot(at, vec2(0.21, 0.17));
  if (drop > 2.5) {
    // afloat: at the surface, rocking a little, each on its own mooring
    vec2 way = vec2(sin(uTime * 0.31 + ph * 2.0), cos(uTime * 0.27 + ph * 2.6));
    q.xz += OWN(way) * 0.07;
    float lap = sin(uTime * 1.1 + q.x * 1.3 + ph * 3.0) * 0.5 + sin(uTime * 0.7 + q.z * 1.7 + ph) * 0.5;
    // (one raft over another, never through it)
    q.y = deep + (drop - 3.0) * tall + 0.03 + 0.08 * fract(ph * 7.7) + 0.014 * lap;
    return q;
  }
  if (drop < -0.5) {
    // the stalk of a floating leaf: it bows with the swell, moored at both its ends
    vec2 way = vec2(sin(uTime * 0.31 + ph * 2.0), cos(uTime * 0.27 + ph * 2.6));
    float bow = 4.0 * h * max(0.0, 1.0 - h);
    q.xz += OWN(way) * 0.07 * h;
    q.xz += OWN(vec2(0.82, 0.57)) * sin(uTime * 0.75 - dot(at, vec2(0.16, 0.11)) - q.y * 0.75) * 0.12 * bow;
    q.y = h * (deep + 0.03 + 0.08 * fract(ph * 7.7));
    return q;
  }
  #ifdef STIFF
  float k = h * h * tall;
  vec2 gust = vec2(sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.7 + ph * 1.7) * 0.25, cos(uTime * 0.9 + ph) * 0.4);
  q.xz += OWN(gust) * 0.035 * k;
  #else
  // the swell: long slow waves across the bed, each point later than the one below it
  float rise = max(q.y, 0.0);
  float k = rise * smoothstep(0.0, 0.9, rise);
  float run = dot(at, vec2(0.16, 0.11));
  vec2 swell = vec2(0.82, 0.57) * (sin(uTime * 0.75 - run - rise * 0.75) + 0.35)
    + vec2(-0.5, 0.86) * 0.45 * sin(uTime * 0.47 + run * 1.7 - rise * 0.6);
  q.xz += OWN(swell) * 0.19 * k;
  // (its leaves ripple along themselves)
  q.xz += OWN(vec2(sin(uTime * 1.7 + rise * 3.1 + q.x * 5.0 + ph), cos(uTime * 1.5 + rise * 2.7 + q.z * 5.0))) * 0.02 * min(rise, 1.0);
  q.y -= 0.05 * k * abs(swell.x + swell.y) * 0.5;
  #endif
  // it gives way round what swims through it
  for (int i = 0; i < STIRRED; i++) {
    vec4 s = uStir[i];
    if (s.w <= 0.0) continue;
    vec3 way = root + X * q.x + Z * q.z - s.xyz;
    vec2 off = vec2(dot(way, E), dot(way, S));
    float d = length(off);
    float near = (1.0 - smoothstep(s.w * 0.35, s.w, d)) * smoothstep(0.0, 0.8, q.y);
    // (a great body parts the bed round it; it does not comb it flat)
    q.xz += OWN(off / max(d, 0.05)) * near * min(0.55, s.w * 0.4);
  }
  #ifndef STIFF
  // taller than the water is deep: its head lies along under the surface
  float over = q.y - (deep - 0.07);
  if (over > 0.0) {
    q.y = deep - 0.07 - 0.05 * sin(uTime * 0.9 + q.x * 1.1 + ph);
    vec2 lie = vec2(0.82, 0.57) + 0.5 * vec2(sin(uTime * 0.23 + ph), cos(uTime * 0.19 + ph));
    q.xz += OWN(lie) * over * 0.85;
  }
  #endif
  return q;
}
`,h0=`
float gThrough;
float gSlant;
vec3 waterOf(float d) {
  return mix(mix(W_SHALLOW, W_MID, smoothstep(0.0, 1.1, d)), W_DEEP, smoothstep(0.8, 3.4, d));
}
`;function S0(e={}){const a=!!e.lite,o=!!e.stiff,t=e.tint??r0,i=!!e.round,f=!!e.shown,l=i||f?"":c0(e.kind),d={vertexColors:!0,side:ie,transparent:!0},n=a?new ae(d):new se({...d,roughness:.72,metalness:0}),c=[o?"#define STIFF":"",a?"#define WATER_LITE":"",i?"#define ROUND":"",f?"#define SHOWN":"",l?"#define SKIN":"",l&&e.kind==="snow"?"#define ICY":"",`#define STIRRERS ${C}`,`#define STIRRED ${a?3:C}`].join(`
`);n.onBeforeCompile=r=>{Object.assign(r.uniforms,P,E,{uTime:re,uStir:B,uStraw:j,uSnow:ce,uCut:le,uReach:d0,...l?{uWaves:Qe,uDay:ne,uKindGlow:Ve}:{},...l&&a&&e.kind==="snow"?{uFloes:Ye}:{},...l&&e.kind==="snow"?{uReeds:M}:{}}),r.vertexShader=r.vertexShader.replace("#include <common>",`${c}
        #include <common>
        attribute vec4 aPlant;
        uniform float uTime;
        uniform vec4 uStir[STIRRERS];
        uniform float uReach;
        #ifdef ROUND
        varying vec4 vMirror;
        #endif
        varying vec4 vPlant;
        varying vec3 vInst;
        varying vec3 vPlW;
        varying float vPlUp;
        varying float vBelow;
        varying float vFoot;
        varying vec3 vUpW;
        ${f0}`).replace("#include <color_vertex>",`vColor = color.rgb;
        vInst = vec3(1.0, 1.0, 0.0);
        #ifdef USE_INSTANCING_COLOR
          vInst = instanceColor;
        #endif
        #ifdef USE_INSTANCING
        if (aPlant.x > 0.5) {
          // each plant its own green
          float own = fract(sin(dot(instanceMatrix[3].xz, vec2(12.99, 78.23))) * 43758.5);
          vColor *= mix(vec3(1.14, 1.0, 0.76), vec3(0.76, 1.02, 1.0), own);
        }
        #endif
        vPlant = aPlant;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlUp = position.y;
        vBelow = 0.0;
        vFoot = 1.0;
        vUpW = vec3(0.0, 1.0, 0.0);
        #ifdef USE_INSTANCING
        {
          float wide = length(instanceMatrix[0].xyz);
          float tall = length(instanceMatrix[1].xyz);
          vec3 X = instanceMatrix[0].xyz / wide, Z = instanceMatrix[2].xyz / wide;
          vUpW = instanceMatrix[1].xyz / tall;
          float deep = vInst.z;
          vec3 q = transformed * vec3(wide, tall, wide);
          // (an eaten bed is a low one: its plants shrink, and the last leaves go under the silt)
          q *= mix(0.12, 1.0, vInst.y);
          #ifdef ROUND
          float off = distance(cameraPosition, (modelMatrix * instanceMatrix[3]).xyz);
          q *= 1.0 - smoothstep(uReach * 0.72, uReach * 0.98, off);
          #endif
          q = waterSway(q, position.y, aPlant.w > 2.5 ? wide : tall, deep, instanceMatrix[3].xyz, X, Z, vUpW, aPlant.w);
          vBelow = deep - q.y;
          vFoot = aPlant.w > 2.5 ? 1.0 : q.y;
          #if defined(STIFF) && !defined(SHOWN)
          // (its feet go down into the bed they grow from)
          if (aPlant.w < 2.5) q.y -= 0.16 * (1.0 - smoothstep(0.0, 0.5, q.y));
          // (far off, a stem is never thinner than the eye can hold as one line)
          if (aPlant.x < 0.5) {
            float away = distance(cameraPosition, (modelMatrix * instanceMatrix[3]).xyz);
            q += objectNormal * min(0.06, max(0.0, away - 18.0) * 0.0007);
          }
          #endif
          transformed = q / vec3(wide, tall, wide);
        }
        #endif`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        {
          vec4 wp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
          #endif
          vPlW = (modelMatrix * wp).xyz;
          #ifdef ROUND
          // the sky in the surface over it, as the planet's own water mirrors it
          vMirror = vec4(0.0);
          if (uAirOn > 0.5 && vBelow > 0.0) {
            vec3 to = normalize(cameraPosition - vPlW);
            vec3 on = vPlW + to * (vBelow / max(dot(to, vUpW), 0.04));
            float f;
            vMirror.rgb = airMirror(on, -to, f);
            vMirror.a = f;
          }
          #endif
        }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`${c}
        #define W_SHALLOW ${T(t.shallow)}
        #define W_MID ${T(t.mid)}
        #define W_DEEP ${T(t.deep)}
        #include <common>
        uniform float uTime;
        uniform float uStraw;
        uniform float uSnow;
        uniform vec3 uSkyHigh, uSkyLow, uSkyHills;
        #ifdef ROUND
        varying vec4 vMirror;
        #endif
        varying vec4 vPlant;
        varying vec3 vInst;
        varying vec3 vPlW;
        varying float vPlUp;
        varying float vBelow;
        varying float vFoot;
        varying vec3 vUpW;
        ${D}
        ${h0}
        #ifdef SKIN
        uniform float uWaves, uDay;
        float wCover = 0.0;
        vec3 wShine = vec3(0.0);
        ${l}
        #endif
        ${de}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        #if !defined(WATER_LITE) || defined(STIFF)
        // (a weak chip skips what is hidden only where nothing may be left out of it: there
        // the soft plants, which never stand in the way, are drawn whole)
        if (length(vViewPosition) < 1.8 + 0.2 * sin(vPlW.x * 5.1 + vPlW.y * 3.3)) discard;
        if (sightCut(vPlW)) discard;
        #endif`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          float leafy = vPlant.x;
          diffuseColor.rgb *= vInst.x;
          if (leafy > 0.9) {
            float across = (leafy - 1.0) * 25.0;
            #ifndef WATER_LITE
            float px = length(fwidth(vPlW));
            float blot = mix(deepNoise(vPlW * 2.7 + 9.0), 0.5, smoothstep(0.05, 0.25, px));
            diffuseColor.rgb *= 0.74 + 0.52 * blot;
            #endif
            float rib = 1.0 - smoothstep(0.03, 0.08 + fwidth(across), abs(across));
            diffuseColor.rgb *= across > 0.0 ? 1.07 : 0.92;
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.45 + 0.02, rib * 0.5);
          }
          #ifdef STIFF
          // the rushes go to straw with the year, from their heads down
          float dry = uStraw * smoothstep(0.0, 0.5, vPlUp + 0.3 * uStraw);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.24, 0.1) * (0.7 + 0.6 * vPlUp), dry * 0.85);
          #endif
          // (light goes with depth, and a bed shades its own foot)
          float below = max(vBelow, 0.0);
          diffuseColor.rgb *= mix(0.55, 1.0, smoothstep(0.0, 0.55, vPlUp));
          #ifndef WATER_LITE
          // the light the ripples gather plays over what is near the surface
          if (below > 0.02 && below < 3.0) {
            vec2 c = vPlW.xz * 1.1 + vPlW.y * vec2(0.4, -0.7);
            float w1 = flatNoise(c + uTime * 0.16), w2 = flatNoise(c * 1.35 - uTime * 0.13 + 7.0);
            float net = 1.0 - smoothstep(0.0, 0.13, abs(w1 - w2));
            diffuseColor.rgb *= 1.0 + 0.9 * net * exp(-below * 0.75);
          }
          #endif
          // the water over it: how far the light to the eye has come through it, bent as
          // water bends it
          vec3 eye = normalize(cameraPosition - vPlW);
          gSlant = max(dot(eye, vUpW), 0.04);
          float bent = sqrt(1.0 - (1.0 - gSlant * gSlant) / 1.77);
          #ifdef SHOWN
          gThrough = mix(1.0, 0.74, smoothstep(0.0, 0.4, below));
          #else
          gThrough = vBelow > 0.0 ? exp(-below / bent * ${(.62*(t.thick/1.5)).toFixed(3)}) : 1.0;
          #endif
          // (red goes first, so what is deep is blue and green whatever it was)
          diffuseColor.rgb *= mix(vec3(0.35, 0.95, 0.9), vec3(1.0), exp(-below * 0.7));
          vec4 sheet = vec4(waterOf(min(below * 1.25, vInst.z)), 0.0);
          #ifdef SKIN
          // (what lies on this water hides what stands in it)
          if (vBelow > 0.0) {
            kindWater(sheet, (vPlW + eye * (vBelow / gSlant)).xz, vInst.z, uWaves);
            // (ice and duckweed are the sheet's own to show: nothing of the plant's is laid on them)
            if (sheet.a > 0.45) discard;
            gThrough *= 1.0 - sheet.a;
          }
          #ifdef ICY
          // (and what floats is frozen in under the floes)
          else if (vPlant.w > 2.5) {
            vec4 floe = vec4(0.0);
            kindWater(floe, vPlW.xz, vInst.z, uWaves);
            if (floe.a > 0.45) discard;
          }
          #endif
          #endif
          diffuseColor.rgb = mix(sheet.rgb, diffuseColor.rgb, gThrough);
          #ifndef SHOWN
          // (its foot is lost in the silt it stands in, not cut off at the bed)
          float silt = vBelow > 0.0 ? min(0.55, 0.12 + 0.45 * vInst.z) : 0.05;
          diffuseColor.a *= smoothstep(-0.02, silt, vFoot);
          #ifdef STIFF
          // (looked at along the water, a rush is lost in it a hand's breadth down)
          float low = 1.0 - smoothstep(0.2, 0.6, gSlant);
          diffuseColor.a *= 1.0 - low * smoothstep(0.02, 0.36, vBelow);
          #endif
          #endif
          float lie = uSnow * step(vBelow, 0.0) * smoothstep(0.3, 1.0, vPlUp);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.79, 0.83), lie * 0.6);
        }`).replace("#include <normal_fragment_begin>",fe.normal_fragment_begin.replace("normal *= faceDirection;",`normal *= faceDirection;
          {
            // (a leaf is lit from above whichever way it lies, and the water over it as
            // the level sheet it is)
            vec3 sky = (viewMatrix * vec4(vUpW, 0.0)).xyz;
            if (vPlant.x > 0.9 && dot(normal, sky) < 0.0) normal = -normal;
            normal = normalize(mix(sky, normal + 0.45 * sky * step(0.5, vPlant.x), gThrough));
          }`)).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(0.8, mix(roughnessFactor, 0.22, vPlant.z), step(vBelow, 0.0));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          float ndv = abs(dot(normalize(vNormal), normalize(vViewPosition)));
          totalEmissiveRadiance += diffuseColor.rgb * vec3(0.55, 0.7, 0.25) * pow(1.0 - ndv, 2.2) * 0.3 * vPlant.x * gThrough;
          float breathe = 0.74 + 0.26 * sin(uTime * 0.9 + vPlW.x * 0.3 + vPlW.z * 0.23);
          totalEmissiveRadiance += vColor * vPlant.y * 1.7 * breathe * mix(gThrough, 1.0, 0.25);
        }`).replace("#include <tonemapping_fragment>",`#ifdef ROUND
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vMirror.rgb, vMirror.a * smoothstep(0.0, 0.12, vBelow));
        #endif
        #include <tonemapping_fragment>
        #if !defined(ROUND) && !defined(SHOWN)
        if (vBelow > 0.0) {
          // the sky in the surface it is seen through (as the water's own sheet has it)
          vec3 toEye = normalize(cameraPosition - vPlW);
          vec2 at = (vPlW + toEye * (vBelow / gSlant)).xz;
          vec2 tilt = vec2(sin(at.x * 1.04 + at.y * 0.78 + uTime * 1.3), sin(at.y * 1.46 - at.x * 0.85 + uTime * 1.6)) * 0.02;
          #ifndef WATER_LITE
          tilt += (vec2(flatNoise(at * 2.4 + uTime * 0.4), flatNoise(at * 2.4 + 31.0 + uTime * 0.3)) - 0.5) * 0.12;
          #endif
          vec3 n = normalize(vUpW + vec3(tilt.x, 0.0, tilt.y));
          float mirror = (0.03 + 0.97 * pow(1.0 - max(dot(toEye, n), 0.0), 5.0)) * 0.84;
          // (the sheet lets as much of the bed through as the water there is shallow)
          mirror *= max(mirror, 0.74 * (1.0 - exp(-vInst.z * 1.5)));
          float h = max(dot(reflect(-toEye, n), vUpW), 0.0);
          vec3 seen = mix(uSkyLow, uSkyHigh, smoothstep(0.05, 0.55, h));
          seen = mix(uSkyHills, seen, smoothstep(0.06, 0.17, h));${t.mirror?`
          seen *= ${T(t.mirror)};`:""}
          #ifdef SKIN
          mirror *= 1.0 - wCover;
          gl_FragColor.rgb += wShine * (1.0 - gThrough);
          #endif
          gl_FragColor.rgb = mix(gl_FragColor.rgb, seen, mirror * smoothstep(0.0, 0.12, vBelow));
        }
        #endif`)};const g=JSON.stringify([t,o,a,i,f,l&&e.kind]);return n.customProgramCacheKey=()=>`waterplant ${g}`,n}export{Ye as F,Ve as K,x0 as P,M as R,E as S,Qe as W,b0 as a,v0 as b,p0 as c,S0 as d,k0 as e,z0 as f,w0 as g,C as h,d0 as i,y0 as o,g0 as s,c0 as w};
