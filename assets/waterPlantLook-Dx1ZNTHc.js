import{b$ as B,v as s,V as T,a8 as j,w as K,aa as V,aQ as L,aS as O,Y as Z,a0 as Y,$ as X,a1 as J,aK as Q,a6 as ee,a4 as te,aR as oe,aP as ae,aN as ie,aO as se,c0 as ne,a$ as le,bS as re}from"./plantLook-B-cYwTEU.js";import{bK as M}from"./index-CO_Ratka.js";const _=.8,ce=[{at:-.5,zenith:"#0b1433",middle:"#182750",horizon:"#33466f",glow:"#4a5f94",cloudLit:"#5d6f9c",cloudShade:"#1c2746",light:"#9db8ff",sun:0,sky:"#7a8ee0",ground:"#343c54",ambient:1.12,env:.36},{at:-.22,zenith:"#152150",middle:"#36427a",horizon:"#6f6a92",glow:"#a8708f",cloudLit:"#8c7fa8",cloudShade:"#2c3157",light:"#a9b4f0",sun:0,sky:"#8f93dc",ground:"#403a50",ambient:1.1,env:.34},{at:.03,zenith:"#2c4685",middle:"#7d76a4",horizon:"#dc9f8b",glow:"#ff9a55",cloudLit:"#ffb58c",cloudShade:"#6b5a80",light:"#ffbd92",sun:.85,sky:"#b9b2dc",ground:"#6a4d3c",ambient:1.5,env:.42},{at:.22,zenith:"#3f74b6",middle:"#8fb0d0",horizon:"#ecd0ad",glow:"#ffcf8a",cloudLit:"#ffe2bd",cloudShade:"#9a94ab",light:"#ffc98c",sun:2,sky:"#c4d2ee",ground:"#7a6242",ambient:1.1,env:.52},{at:.5,zenith:"#2f72bd",middle:"#76aedb",horizon:"#c6dde6",glow:"#fff0cf",cloudLit:"#fffaf0",cloudShade:"#a9b7c8",light:"#ffefd2",sun:2.35,sky:"#c5dcfa",ground:"#7d6c48",ambient:.95,env:.6}],P=["zenith","middle","horizon","glow","cloudLit","cloudShade","sky","ground"],fe=e=>e.map(a=>({...Object.fromEntries([...P,"light"].map(t=>[t,new s(a[t])]))})),F=new WeakMap;function de(e){let a=F.get(e);return a||F.set(e,a=fe(e)),a}const he=new s("#a6bcff"),me=1.35,ve={zenith:new s("#7f8d9b"),middle:new s("#9caab4"),horizon:new s("#b9c4c9")},pe={zenith:new s("#5c6975"),middle:new s("#7b8993"),horizon:new s("#99a6ab")},ue={zenith:new s("#98a4b0"),middle:new s("#b4bec6"),horizon:new s("#cdd6da")};function we(){const e=()=>new s;return{zenith:e(),middle:e(),horizon:e(),haze:e(),glow:e(),cloudLit:e(),cloudShade:e(),sun:new T(0,1,0),moon:new T(0,-1,0),light:{dir:new T(0,1,0),color:e(),intensity:0},sky:e(),ground:e(),ambient:0,env:0,hazeFrom:0,hazeTo:0,day:0,night:0,stars:0,cover:0}}const k=j.smoothstep,R=e=>.2126*e.r+.7152*e.g+.0722*e.b,d=new s,ge={zenith:new s("#6b5040"),middle:new s("#957054"),horizon:new s("#bd8c62")},be={zenith:new s("#8fa9c6"),middle:new s("#b3c6d8"),horizon:new s("#d5e0e8")},xe=new s("#ff9f5e"),ye=new s("#e4edff"),ke=new s("#ffd08a"),Se=new s("#aebfd6"),C=new s(1,.74,.46);function Ne(e,a){const{dust:t,frost:o,flash:i,snow:c,autumn:l}=a,f=Math.max(.05,Math.min(1,R(e.horizon)/.7));for(const n of["zenith","middle","horizon"])o>0&&e[n].lerp(d.copy(be[n]).multiplyScalar(f),.45*o),t>0&&e[n].lerp(d.copy(ge[n]).multiplyScalar(f),.9*t),i>0&&e[n].lerp(C,.7*i);e.cloudLit.lerp(e.middle,.6*t),e.cloudShade.lerp(e.zenith,.6*t),e.light.color.lerp(ke,.3*l*e.day).lerp(ye,.5*Math.max(o,c*.6)*e.day).lerp(xe,.65*t*e.day),e.light.intensity*=1-.5*t*e.day,e.ground.lerp(d.copy(Se).multiplyScalar(.35+.65*e.day),.7*c),e.sky.lerp(d.set(1,.8,.6),.45*t*e.day).lerp(C,.8*i),e.ambient=Math.max(_,e.ambient*(1-.2*t))+2.4*i,e.hazeTo=Math.max(230,e.hazeTo*(1-.45*t-.2*o)),e.haze.copy(e.horizon).lerp(e.middle,.32),e.stars*=1-t}function et(e,a,t,o=B,i=null){const c=(i==null?void 0:i.hours)??ce,l=de(c),f=e*Math.PI*2,n=Math.sin(f);t.sun.set(Math.cos(f)*.85,n,.42).normalize(),t.moon.set(-Math.cos(f)*.9,-n*.34+.08,-.8).normalize();let r=0;for(;r<c.length-2&&c[r+1].at<n;)r++;const b=c[r],v=c[r+1],u=k(n,b.at,v.at),w=m=>b[m]+(v[m]-b[m])*u;for(const m of P)t[m].copy(l[r][m]).lerp(l[r+1][m],u);t.day=k(n,-.1,.25),t.night=1-k(n,-.34,0);const{cloud:h,rain:S,snow:x}=a,y=h*h,U=Math.max(.045,R(t.horizon)/.7),$=x?ue:pe;for(const m of["zenith","middle","horizon"])d.copy(ve[m]).lerp($[m],Math.min(1,S*1.2)).multiplyScalar(Math.min(1,U)),d.lerp(t[m],.55*t.night),t[m].lerp(d,y);d.copy(t.middle).multiplyScalar(1.12),t.cloudLit.lerp(d,y*.9),d.copy(t.zenith).multiplyScalar(.95),t.cloudShade.lerp(d,y*.8),t.glow.lerp(t.horizon,y*.85);const G=w("sun")*k(n,-.02,.06),H=me*((i==null?void 0:i.moon)??1)*k(-n,.06,.24),N=n>-.03;return t.light.dir.copy(N?t.sun:t.moon),t.light.dir.y=N?Math.max(t.light.dir.y,.16):t.light.dir.y*1.5+.12,t.light.dir.normalize(),N?t.light.color.copy(l[r].light).lerp(l[r+1].light,u).lerp(d.set(1,1,1),.7*y):t.light.color.copy(he),t.light.intensity=(N?G:H)*(1-(N?.72:.45)*h),t.sky.lerp(d.setRGB(.78,.83,.88).lerp(t.sky,t.night),.6*y),t.ambient=Math.max(_,w("ambient")*(1+.3*h)),t.env=w("env")*(1-.2*h),t.hazeFrom=55-35*h,t.hazeTo=780-200*h-260*S,i&&(t.hazeFrom*=i.haze[0],t.hazeTo*=i.haze[1]),t.haze.copy(t.horizon).lerp(t.middle,.32),t.stars=t.night*(1-k(h,.25,.8)),t.cover=.3+.7*h,Ne(t,o),t}const ze=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww; // (as far as anything can be: behind all that is drawn)
}`,qe=e=>`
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
${O}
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
    float n = puffs(p);
    float edge = mix(0.66, 0.16, uCover);
    veil = smoothstep(edge, edge + 0.2, n) * smoothstep(0.02, 0.16, d.y);
    vec3 side = uNight > 0.5 ? uMoon : uSun;
#ifdef FINE
    float toward = puffs(p + side.xz * 0.22);
    float lit = clamp(0.62 + (n - toward) * 3.2 - (n - edge) * 0.55, 0.0, 1.0);
#else
    float lit = clamp(0.95 - (n - edge) * 1.7, 0.0, 1.0);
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
    c = mix(c, cloud, veil * 0.94);
  }
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  // (a slow gradient bands in eight bits without a little noise)
  gl_FragColor.rgb += (hash2(gl_FragCoord.xy) - 0.5) / 200.0;
}`,W={uSkyHigh:{value:new s(.2,.4,.7)},uSkyLow:{value:new s(.7,.8,.85)},uSkyHills:{value:new s(.1,.15,.1)}},Te=[.24,.3,.2];function tt(e,a=null){const t=new s(...(a==null?void 0:a.hills)??Te),o=we(),i={time:{value:0},cover:{value:0},stars:{value:0},night:{value:0},clear:{value:1}};return{material:new K({vertexShader:ze,fragmentShader:qe((a==null?void 0:a.sky.dome)??""),defines:e?{FINE:"",OCTAVES:5}:{OCTAVES:3},uniforms:{uZenith:{value:o.zenith},uMiddle:{value:o.middle},uHorizon:{value:o.horizon},uGlow:{value:o.glow},uCloudLit:{value:o.cloudLit},uCloudShade:{value:o.cloudShade},uSun:{value:o.sun},uMoon:{value:o.moon},uMark:{value:(a==null?void 0:a.mark)??new T(0,0,1)},...L,uTime:i.time,uCover:i.cover,uStars:i.stars,uNight:i.night,uClear:i.clear},side:V,depthWrite:!1,toneMapped:!1,fog:!1}),look:o,show:(l,f)=>{i.time.value=l,i.cover.value=o.cover,i.stars.value=o.stars,i.night.value=o.night,i.clear.value=1-Math.min(1,f*1.1),W.uSkyHigh.value.copy(o.zenith).lerp(o.middle,.45).lerp(o.cloudLit,.4*o.cover),W.uSkyLow.value.copy(o.horizon),W.uSkyHills.value.copy(o.haze).multiply(t)}}}const E=`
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
`,We=`
${E}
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
`,Ee=`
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
`,Ie=`
${E}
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
`,Me=`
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
`,Fe=`
${E}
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
`,Ce=`
${E}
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
`,Le={forest:Ee,snow:Ie,swamp:Me,desert:Fe,volcanic:We,alien:Ce};function ot(e){return Le[e]}const Oe={value:new s(.2,.9,.8)},at={value:0},z=16,g=512;function _e(){const e=new Uint8Array(g*g*4),a=t=>(t+z)%z;for(let t=0;t<g;t++)for(let o=0;o<g;o++){const i=(o+.5)/g*z,c=(t+.5)/g*z,l=Math.floor(i),f=Math.floor(c);let n=9,r=9,b=0,v=0;for(let u=-1;u<=1;u++)for(let w=-1;w<=1;w++){const h=M(41,a(l+w),a(f+u),0),S=M(41,a(l+w),a(f+u),1),x=Math.hypot(l+w+.18+.64*h-i,f+u+.18+.64*S-c);x<n?(r=n,n=x,b=h,v=S):x<r&&(r=x)}e.set([b*255,v*255,Math.min(1,r-n)*255,255],(t*g+o)*4)}return e}let p=null;const Pe={get value(){return p||(p=new Z(_e(),g,g),p.wrapS=p.wrapT=Y,p.magFilter=X,p.minFilter=J,p.generateMipmaps=!0,p.needsUpdate=!0,p)}},Re={value:0},De=`
void kindWater(inout vec4 c, vec2 p, float deep, float time) {
  // sulphur clouds the edges, in rings
  float ring = smoothstep(0.55, 0.75, flatNoise(p * 0.35 + 4.0) * 0.6 + flatNoise(p * 0.9) * 0.4);
  c.rgb = mix(c.rgb, vec3(0.62, 0.6, 0.2), 0.5 * ring * (1.0 - smoothstep(0.1, 0.75, deep)));
  c.rgb *= mix(0.4, 1.0, uDay);

}
`,Ae=`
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
`,Ue=`
#ifdef WATER_LITE
uniform sampler2D uFloes;
float floes(vec2 k, out vec2 own, out vec2 to) {
  vec4 f = texture2D(uFloes, k / ${z.toFixed(1)});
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
`,$e=`
${Ue}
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
#ifdef WATER_LITE
  float rough = flatNoise(p * 1.7);
#else
  float rough = flatNoise(p * 1.7) * 0.6 + flatNoise(p * 4.3) * 0.4;
#endif
  vec3 top = mix(vec3(0.42, 0.62, 0.74), vec3(0.84, 0.9, 0.95), smoothstep(0.25, 0.6, rough + 0.5 * cold));
  top *= 0.86 + 0.18 * own.y;
  // (a floe's rim is thicker, and blue under the water line)
  top = mix(top, vec3(0.93, 0.96, 1.0), (1.0 - smoothstep(0.0, 0.12, gap - lead)) * 0.6);
  c.rgb = mix(c.rgb, vec3(0.05, 0.32, 0.42), here * (1.0 - ice) * 0.6);
  c.rgb *= mix(0.45, 1.0, uDay);
  c.rgb = mix(c.rgb, top, ice);
  c.a = max(c.a, ice * 0.97);
  // (and in the leads the water is dark: too narrow to hold the sky)
  wCover = max(ice, here * 0.6);
}
`,Ge=`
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
`,He=`
void kindWater(inout vec4 c, vec2 p, float deep, float time) {
  c.rgb *= mix(0.42, 1.0, uDay);
}
`,Be=`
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
`,je={forest:Ae,snow:$e,swamp:Ge,desert:He,volcanic:De,alien:Be};function Ke(e){return!e||e==="meadow"?"":je[e]}const I=8,D={value:Array.from({length:I},()=>new re(0,0,0,0))},A={value:0},it={shallow:[.06,.2,.23],mid:[.032,.125,.16],deep:[.022,.09,.125],thick:2.1},Ve={shallow:[.13,.36,.33],mid:[.035,.19,.2],deep:[.006,.085,.105],thick:1.5};function st(e){D.value.forEach((a,t)=>{const o=e[t];o?a.set(o[0],o[1],o[2],o[3]):a.set(0,0,0,0)})}function nt(e){A.value=e}const Ze={value:50},q=e=>`vec3(${e.map(a=>a.toFixed(4)).join(", ")})`,Ye=`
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
`,Xe=`
float gThrough;
float gSlant;
vec3 waterOf(float d) {
  return mix(mix(W_SHALLOW, W_MID, smoothstep(0.0, 1.1, d)), W_DEEP, smoothstep(0.8, 3.4, d));
}
`;function lt(e={}){const a=!!e.lite,t=!!e.stiff,o=e.tint??Ve,i=!!e.round,c=!!e.shown,l=i||c?"":Ke(e.kind),f={vertexColors:!0,side:ee,transparent:!0},n=a?new Q(f):new te({...f,roughness:.72,metalness:0}),r=[t?"#define STIFF":"",a?"#define WATER_LITE":"",i?"#define ROUND":"",c?"#define SHOWN":"",l?"#define SKIN":"",l&&e.kind==="snow"?"#define ICY":"",`#define STIRRERS ${I}`,`#define STIRRED ${a?3:I}`].join(`
`);n.onBeforeCompile=v=>{Object.assign(v.uniforms,L,W,{uTime:se,uStir:D,uStraw:A,uSnow:ie,uCut:ae,uReach:Ze,...l?{uWaves:Re,uDay:oe,uKindGlow:Oe}:{},...l&&a&&e.kind==="snow"?{uFloes:Pe}:{}}),v.vertexShader=v.vertexShader.replace("#include <common>",`${r}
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
        ${Ye}`).replace("#include <color_vertex>",`vColor = color.rgb;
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
        }`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`${r}
        #define W_SHALLOW ${q(o.shallow)}
        #define W_MID ${q(o.mid)}
        #define W_DEEP ${q(o.deep)}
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
        ${O}
        ${Xe}
        #ifdef SKIN
        uniform float uWaves, uDay;
        float wCover = 0.0;
        vec3 wShine = vec3(0.0);
        ${l}
        #endif
        ${ne}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
          gThrough = vBelow > 0.0 ? exp(-below / bent * ${(.62*(o.thick/1.5)).toFixed(3)}) : 1.0;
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
        }`).replace("#include <normal_fragment_begin>",le.normal_fragment_begin.replace("normal *= faceDirection;",`normal *= faceDirection;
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
          seen = mix(uSkyHills, seen, smoothstep(0.06, 0.17, h));${o.mirror?`
          seen *= ${q(o.mirror)};`:""}
          #ifdef SKIN
          mirror *= 1.0 - wCover;
          gl_FragColor.rgb += wShine * (1.0 - gThrough);
          #endif
          gl_FragColor.rgb = mix(gl_FragColor.rgb, seen, mirror * smoothstep(0.0, 0.12, vBelow));
        }
        #endif`)};const b=JSON.stringify([o,t,a,i,c,l&&e.kind]);return n.customProgramCacheKey=()=>`waterplant ${b}`,n}export{Pe as F,Oe as K,it as P,W as S,Re as W,at as a,et as b,lt as c,st as d,nt as e,I as f,ot as g,Ze as h,tt as s,Ke as w};
