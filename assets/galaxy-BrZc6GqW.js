import{_ as e,a as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,p as f,r as p,s as m,t as h,u as g,y as _}from"./three.module-CqhdhtlP.js";import{s as ee,t as te}from"./ink-Tp29gqym.js";var v=`
attribute vec3 aInfo;                       // （沿瓣 0→1，横向 -1→1，种类：0 花瓣 1 莲蓬 2 花蕊）
attribute float aSeed;
uniform float uOpen, uTime;
varying vec3 vInfo, vNormal, vView; varying float vSeed;
void main() {
  vInfo = aInfo; vSeed = aSeed;
  vec3 p = position;
  // 入场：花从合拢到张开（往花轴收拢再放开）；平时瓣尖随风有一点起伏。
  float close = (1.0 - uOpen) * aInfo.x * step(aInfo.z, 0.5);
  p.xz *= 1.0 - 0.72 * close;
  p.y += 0.6 * close + 0.03 * sin(uTime * 0.8 + aSeed * 40.0) * aInfo.x * step(aInfo.z, 0.5);
  p *= 0.25 + 0.75 * uOpen;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalMatrix * normal; vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,y=`
uniform float uAlpha;
varying vec3 vInfo, vNormal, vView; varying float vSeed;
void main() {
  vec3 n = normalize(vNormal); if (!gl_FrontFacing) n = -n;
  vec3 view = normalize(vView);
  float facing = abs(dot(n, view));
  float light = 0.5 + 0.5 * dot(n, normalize(vec3(-0.35, 0.8, 0.5)));
  vec3 color;
  if (vInfo.z < 0.5) {
    float u = vInfo.x; float v = vInfo.y;
    float blush = smoothstep(0.42 - 0.2 * vSeed, 1.0, u) * (0.7 + 0.3 * vSeed);
    color = mix(vec3(0.995, 0.975, 0.955), vec3(0.9, 0.44, 0.54), blush * 0.9);
    color = mix(color, vec3(0.84, 0.5, 0.58), smoothstep(0.8, 1.0, abs(sin(v * 7.0))) * 0.14 * smoothstep(0.1, 0.5, u));   // 瓣筋
    color *= 0.8 + 0.22 * light;                                                                                      // 受光
    color = mix(color, vec3(0.93, 0.84, 0.84), (1.0 - smoothstep(0.0, 0.35, u)) * 0.35);                               // 瓣根在花心的暗处
    float edge = max(smoothstep(0.84, 0.99, abs(v)), smoothstep(0.93, 1.0, u));
    color = mix(color, vec3(0.5, 0.28, 0.33), edge * 0.5);                                                             // 瓣缘一道淡墨
    color = mix(color, vec3(0.62, 0.4, 0.45), pow(1.0 - facing, 3.0) * 0.35);                                          // 侧着看的地方压暗，像勾了线
  } else if (vInfo.z < 1.5) {
    color = mix(vec3(0.62, 0.68, 0.3), vec3(0.88, 0.76, 0.32), vInfo.x) * (0.8 + 0.25 * light);
    vec2 cell = fract(vInfo.xy * vec2(1.0, 3.0) * 3.0) - 0.5;
    if (vInfo.x > 0.98) color = mix(color, vec3(0.42, 0.46, 0.2), smoothstep(0.22, 0.12, length(fract(vec2(vInfo.y * 2.5, vSeed * 2.5)) - 0.5)));   // 莲子孔
  } else {
    color = mix(vec3(0.9, 0.7, 0.24), vec3(0.98, 0.86, 0.4), vInfo.x);
  }
  gl_FragColor = vec4(color, uAlpha);
}`;function ne(t=``){let n=ee(`lotus`+t),i=[],a=[],o=[],s=[],c=(e,t,n,r,s)=>(i.push(e[0],e[1],e[2]),a.push(t,n,r),o.push(s),i.length/3-1),l=(e,t,r,i,a)=>{let o=n(),l=(n()-.5)*.25,u=[],d=.32,f=a;for(let n=0;n<=10;n++){let a=n/10,s=t*(1.2-.62*a)+.12*Math.sin(a*3+o*6);n&&(d+=Math.sin(s)*r/10,f+=Math.cos(s)*r/10);let p=i*Math.sin(Math.PI*a**.72)**.75+.02,m=[];for(let t=0;t<=6;t++){let n=t/6*2-1,r=.34*p*n*n,i=d-Math.cos(s)*r,u=f+Math.sin(s)*r,h=n*p,g=e+l*a;m.push(c([Math.cos(g)*i-Math.sin(g)*h,u,Math.sin(g)*i+Math.cos(g)*h],a,n,0,o))}u.push(m)}for(let e=0;e<10;e++)for(let t=0;t<6;t++)s.push(u[e][t],u[e+1][t],u[e][t+1],u[e][t+1],u[e+1][t],u[e+1][t+1])};[[9,1.36,3.3,.95,.05],[8,1.02,3.3,1,.12],[7,.66,3,.92,.2],[5,.32,2.5,.78,.3]].forEach(([e,t,r,i,a],o)=>{let s=n()*Math.PI*2;for(let c=0;c<e;c++)l(s+(c+o%2*.5)/e*Math.PI*2+(n()-.5)*.22,t+(n()-.5)*.16,r*(.92+n()*.16),i*(.9+n()*.2),a)});let d=(e,t,n)=>Array.from({length:20},(r,i)=>{let a=i/20*Math.PI*2;return c([Math.cos(a)*e,t,Math.sin(a)*e],n,i/20,1,(Math.cos(a)*e+1)*.5)}),f=d(.3,.2,0),m=d(.62,1.15,.9),h=c([0,1.15,0],1,0,1,.5),g=Array.from({length:20},(e,t)=>{let n=t/20*Math.PI*2;return c([Math.cos(n)*.62,1.15,Math.sin(n)*.62],1,Math.cos(n)*.5+.5,1,Math.sin(n)*.5+.5)});for(let e=0;e<20;e++){let t=(e+1)%20;s.push(f[e],m[e],f[t],f[t],m[e],m[t],h,g[e],g[t])}for(let e=0;e<46;e++){let t=e/46*Math.PI*2+n()*.1,r=.5+n()*.35,i=.75+n()*.4,a=n(),o=[Math.cos(t)*.5,.45,Math.sin(t)*.5],l=[Math.cos(t)*(.5+r),.45+i,Math.sin(t)*(.5+r)],u=c([o[0]-Math.sin(t)*.035,o[1],o[2]+Math.cos(t)*.035],0,0,2,a),d=c([o[0]+Math.sin(t)*.035,o[1],o[2]-Math.cos(t)*.035],0,0,2,a),f=c([l[0]-Math.sin(t)*.05,l[1],l[2]+Math.cos(t)*.05],1,0,2,a),p=c([l[0]+Math.sin(t)*.05,l[1],l[2]-Math.cos(t)*.05],1,0,2,a);s.push(u,d,f,f,d,p)}let _=new p;_.setAttribute(`position`,new u(new Float32Array(i),3)),_.setAttribute(`aInfo`,new u(new Float32Array(a),3)),_.setAttribute(`aSeed`,new u(new Float32Array(o),1)),_.setIndex(s),_.computeVertexNormals();let te={uOpen:{value:0},uTime:{value:0},uAlpha:{value:1}},ne=new e({vertexShader:v,fragmentShader:y,uniforms:te,side:2,transparent:!0,depthTest:!0,depthWrite:!0}),re=new r(_,ne);return re.frustumCulled=!1,{mesh:re,uniforms:te,dispose(){_.dispose(),ne.dispose()}}}var re=7,ie=2.7,ae=1.25,b=Math.PI*2,oe=450,se=e=>{let t=e%b;return t>Math.PI&&(t-=b),t<-Math.PI&&(t+=b),t};function x(e,t,n=e.radius){let r=n*(1-e.ecc*e.ecc)/(1+e.ecc*Math.cos(t-e.peri));return[Math.sin(t)*r,Math.sin(t-e.node)*r*e.lean,-Math.cos(t)*r]}var ce=(e,t,n,r=0)=>e.angle+t.phase+t.speed*n+r;function le(e,t,n,r=0){let i=e.r*(1+1.7*r),a=e.a+e.speed*n*(1-.75*r);return[t.p[0]+i*Math.cos(a),t.p[1]+i*Math.sin(a)*Math.sin(t.tilt),t.p[2]+i*Math.sin(a)*Math.cos(t.tilt)]}function ue(e,t=``){let n=new Map,r=0;for(let t of e){let e=Number((t[1]||``).slice(0,4));if(!e){r++;continue}n.has(e)||n.set(e,{months:new Map,issues:new Map,loose:[]});let i=Number((t[1]||``).slice(5,7)),a=n.get(e),o=(e,n)=>{e.has(n)||e.set(n,[]),e.get(n).push(t)};i>=1&&i<=12?o(a.months,i):t[6]?o(a.issues,String(t[6])):a.loose.push(t)}let i=[...n.keys()].sort((e,t)=>e-t),a=i[0]??0,o=Math.max(1,i.length-1),s=Math.max(1,...[...n.values()].flatMap(e=>[...e.months.values(),...e.issues.values()].map(e=>e.length))),c=e=>parseFloat(e)||0,l=[],u=[],d=[];for(let e of i){let r=ee(`${t}:${e}`),i={year:e,index:l.length,radius:re+(e-a)*ie,lean:.07+r()*.17,node:r()*b,ecc:.02+r()*.05,peri:r()*b,phase:r()*b,speed:b/(240+480*(l.length/o))};l.push(i);let f=n.get(e),p=[...f.issues.keys()].sort((e,t)=>c(e)-c(t)||e.localeCompare(t)),m=Math.max(...p.map(c),0),h=p.length>0&&m<=12&&p.every(e=>c(e)>=1),g=[...[...f.months.keys()].sort((e,t)=>e-t).map(e=>({month:e,issue:``,angle:(e-.5)/12*b,list:f.months.get(e)})),...p.map((e,t)=>({month:0,issue:e,list:f.issues.get(e),angle:(h?(c(e)-.5)/Math.max(4,m):(t+.5)/p.length)*b+(f.months.size?.09:0)}))].sort((e,t)=>e.angle-t.angle);for(let{month:t,issue:n,angle:a,list:o}of g){let c=.26+.42*(Math.log(o.length+1)/Math.log(s+1)),l={index:u.length,year:e,ring:i.index,month:t,issue:n,angle:a,size:c,p:x(i,a+i.phase),tilt:.3+r()*.4,items:o,moons:[],key:t?`m${t}`:`i${n}`,label:t?`${t}月`:`第${n}期`},d=c*.62+.24,f=Math.min(.2,Math.max(.05,Math.sqrt(Math.PI*(ae*ae-d*d)/o.length)*.92)),p=d,m=0;for(;m<o.length;){let e=Math.max(5,Math.floor(b*p/f)),t=Math.min(e,o.length-m),n=r()*b,i=.16/p**1.4*(l.index%2?1:-1);for(let e=0;e<t;e++)l.moons.push({item:o[m+e],r:p,a:n+e/t*b,speed:i});m+=t,p+=f}u.push(l)}f.loose.forEach((e,t)=>{let n=(t+r())/f.loose.length*b;d.push({item:e,ring:i.index,angle:n,radius:i.radius+(r()-.5)*.7})})}return{rings:l,planets:u,belt:d,undated:r,reach:l.length?l[l.length-1].radius*1.07:re}}var de=`
// position 借来放轨道参数（半径、倾斜、朝向），aPath 是（偏心率、近点方向、起始角度、转速）。
attribute vec3 aColor; attribute vec4 aPath; attribute float aOrbit, aAngle, aSpeed, aTilt, aKind, aFlag, aRing, aPlanet, aDelay, aIndex;
uniform float uTime, uTurn, uCount, uScale, uIntro, uKind, uReady, uFrom, uTo, uYear, uPlanet, uSpread, uHover;
uniform sampler2D uOffsets; uniform float uPond, uRatio;
varying vec3 vColor; varying float vAlpha, vFlag, vKind, vSeed;
void main() {
  vKind = aKind; vSeed = fract(aIndex * 0.6180339);
  float mine = (uPlanet > -0.5 && abs(aPlanet - uPlanet) < 0.5) ? 1.0 : 0.0;
  float r = aOrbit * (1.0 + 1.7 * uSpread * mine);
  float a = aAngle + aSpeed * uTime * (1.0 - 0.75 * uSpread * mine);
  float shift = aPlanet > -0.5 ? texture2D(uOffsets, vec2((aPlanet + 0.5) / uCount, 0.5)).r : 0.0;
  float th = aPath.z + aPath.w * uTurn + shift;
  float reach = position.x * (1.0 - aPath.x * aPath.x) / (1.0 + aPath.x * cos(th - aPath.y));
  vec3 center = vec3(sin(th) * reach, sin(th - position.z) * reach * position.y, -cos(th) * reach);
  vec3 p = center + r * vec3(cos(a), sin(a) * sin(aTilt), sin(a) * cos(aTilt));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float ready = mod(aFlag, 2.0);
  float lit = 1.0;
  if (uKind > -0.5 && abs(aKind - uKind) > 0.5) lit *= 0.07;
  if (uReady > 0.5 && ready < 0.5) lit *= 0.07;
  if (aRing < uFrom - 0.5 || aRing > uTo + 0.5) lit *= 0.08;
  if (uYear > -0.5 && abs(aRing - uYear) > 0.5) lit *= 0.16;
  if (uPlanet > -0.5 && mine < 0.5) lit *= 0.3;
  float appear = smoothstep(aDelay, aDelay + 0.25, uIntro);
  float hover = abs(aIndex - uHover) < 0.5 ? 2.1 : 1.0;
  float size = (aOrbit > 0.0 ? 0.125 : 0.1) * (1.0 + 0.3 * ready) * (1.0 + 0.5 * uSpread * mine) * hover * (1.0 + 1.9 * uPond);
  float raw = size * uScale / -mv.z;
  gl_PointSize = max(raw, 3.0) * (0.3 + 0.7 * appear);
  vAlpha = appear * lit * (0.78 + 0.22 * ready) * hover * mix(1.0, smoothstep(2.4, 5.5, raw / uRatio), uPond);   // 荷塘远看只见叶子，凑近了才看清叶上的东西
  vColor = aColor; vFlag = aFlag;
  gl_Position = projectionMatrix * mv;
}`,fe=`
uniform vec3 uSeal; uniform float uPond;
varying vec3 vColor; varying float vAlpha, vFlag, vKind, vSeed;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  if (uPond > 0.5) {
    // 荷塘：落在叶上的东西。论文是粉荷瓣，书评是露珠，书评论文是白莲瓣，其他是浮萍，未分类是淡墨点。
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float t = vSeed * 6.2832;
    vec2 q = vec2(p.x * cos(t) - p.y * sin(t), p.x * sin(t) + p.y * cos(t));
    vec3 color; float a;
    if (vKind < 0.5 || (vKind > 1.5 && vKind < 2.5)) {
      float u = clamp((q.y + 0.95) / 1.9, 0.0, 1.0);
      float w = 0.62 * pow(sin(3.14159 * u), 0.7) * (1.0 - 0.3 * u);
      a = smoothstep(w, w - 0.14, abs(q.x)) * step(abs(q.y), 0.95);
      float rim = smoothstep(w - 0.3, w - 0.06, abs(q.x));
      if (vKind < 0.5) color = mix(vec3(0.99, 0.9, 0.9), vec3(0.87, 0.36, 0.47), u * 0.85 + 0.15) * (1.0 - 0.12 * rim);
      else color = mix(vec3(1.0, 0.99, 0.96), vec3(0.95, 0.93, 0.86), u) * (1.0 - 0.3 * rim);
    } else if (vKind < 1.5) {
      // 露珠：中间几乎是透的，看得见底下的叶子；背光一侧的边缘深一点，对侧边缘聚着一弯亮光，左上一个高光点。
      float drop = 0.46 + 0.22 * vSeed;
      float n = d / drop;
      float body = smoothstep(1.0, 0.9, n);
      vec2 dir = normalize(p + 0.0001);
      float lightSide = dot(dir, normalize(vec2(0.6, 0.7)));                      // 光从左上来，亮弯在右下
      float rim = smoothstep(0.5, 1.0, n);
      float caustic = rim * smoothstep(0.1, 0.9, lightSide);
      float shade = rim * smoothstep(0.1, 0.9, -lightSide);
      float spark = smoothstep(0.24, 0.06, length(p / drop - vec2(-0.36, -0.4)));
      color = mix(vec3(0.82, 0.93, 0.95), vec3(0.2, 0.36, 0.36), shade * 0.7);
      color = mix(color, vec3(1.0), max(caustic * 0.9, spark));
      a = body * max(max(0.1 + 0.42 * shade, caustic * 0.85), spark);
    } else if (vKind < 3.5) {
      float leafs = min(min(length(q - vec2(0.0, 0.34)), length(q - vec2(-0.32, -0.2))), length(q - vec2(0.32, -0.2)));
      a = smoothstep(0.42, 0.32, leafs);
      color = mix(vec3(0.72, 0.8, 0.36), vec3(0.5, 0.62, 0.24), smoothstep(0.1, 0.4, leafs));
    } else {
      a = smoothstep(0.6, 0.2, d) * 0.6;
      color = vec3(0.2, 0.2, 0.2);
    }
    if (vFlag > 1.5) { float seal = smoothstep(0.34, 0.24, d); color = mix(color, uSeal, seal); a = max(a, seal); }   // 已有译本：点一点朱砂
    if (a < 0.02) discard;
    gl_FragColor = vec4(color, a * min(1.0, vAlpha));
    return;
  }
  float core = smoothstep(0.55, 0.2, d);
  vec3 color = mix(vColor, vec3(1.0, 0.98, 0.94), core * 0.45);
  float a = core * 0.95 + exp(-d * d * 3.2) * 0.35;
  if (vFlag > 1.5) {                           // 已有译本：外面一圈朱红
    float ring = smoothstep(0.16, 0.0, abs(d - 0.8));
    color = mix(color, uSeal, ring); a = max(a, ring);
  }
  gl_FragColor = vec4(color, a * vAlpha);
}`,pe=`
attribute vec3 aColor; attribute float aSize, aType, aRing, aDelay, aIndex;
uniform float uTime, uScale, uIntro, uFrom, uTo, uYear, uPlanet, uHover;
varying vec3 vColor; varying float vAlpha, vType;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float appear = smoothstep(aDelay, aDelay + 0.3, uIntro);
  float lit = 1.0;
  if (aType < 0.5 || aType > 1.5) {
    if (aType > 2.5 && uPlanet > -0.5) lit *= 0.0;
    if (aRing < uFrom - 0.5 || aRing > uTo + 0.5) lit *= 0.12;
    if (uYear > -0.5 && abs(aRing - uYear) > 0.5) lit *= 0.2;
    if (uPlanet > -0.5 && abs(aIndex - uPlanet) > 0.5) lit *= 0.45;
  }
  float hover = (aType < 0.5 && abs(aIndex - uHover) < 0.5) ? 1.35 : 1.0;
  float pulse = aType > 0.5 && aType < 1.5 ? 1.0 + 0.04 * sin(uTime * 0.9) : 1.0;
  gl_PointSize = aSize * hover * pulse * uScale / -mv.z * (0.3 + 0.7 * appear);
  vAlpha = appear * lit; vColor = aColor; vType = aType;
  gl_Position = projectionMatrix * mv;
}`,me=`
uniform float uTime, uPond;
varying vec3 vColor; varying float vAlpha, vType;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float d = length(p);
  if (uPond > 0.5) {
    // 池心的荷花：立着的一朵，花托在点的正中。后面一层高瓣，中间露出莲蓬和花蕊，前面一层矮瓣托着，最下两片平展。
    // 每片瓣的角度、长短、宽窄都不一样；瓣身留白，只在瓣尖晕一点胭脂，淡墨勾边，瓣上有几道细筋。
    p.y = -p.y;
    vec3 color = vec3(0.0); float a = 0.0;
    if (vType > 1.5) {
      // 最新一期叶上的花苞：一根细梗，顶着一个没开的尖苞。
      float stem = smoothstep(0.022, 0.01, abs(p.x - 0.04 * sin(p.y * 4.0))) * step(0.0, p.y) * step(p.y, 0.5);
      vec2 b = p - vec2(0.02, 0.68);
      float u = clamp((b.y + 0.3) / 0.6, 0.0, 1.0);
      float w = 0.15 * pow(sin(3.14159 * pow(u, 0.75)), 0.75);
      float bud = smoothstep(w, w - 0.012, abs(b.x)) * step(abs(b.y), 0.3);
      color = mix(vec3(0.42, 0.56, 0.4), mix(vec3(0.97, 0.93, 0.9), vec3(0.88, 0.4, 0.5), smoothstep(0.25, 1.0, u)), bud);
      color = mix(color, vec3(0.55, 0.3, 0.36), bud * smoothstep(w - 0.03, w - 0.01, abs(b.x)) * 0.5);
      a = max(stem * 0.9, bud);
      if (a < 0.02) discard;
      gl_FragColor = vec4(color, a * vAlpha);
      return;
    }
    for (int k = 0; k < 13; k++) {
      float fk = float(k);
      float h1 = fract(sin(fk * 12.9898 + 4.1) * 43758.5453);
      float h2 = fract(sin(fk * 78.233 + 1.7) * 43758.5453);
      float th; float len; float wid;
      if (k < 5) { th = (fk - 2.0) * 0.36 + (h1 - 0.5) * 0.14; len = 0.95 - 0.08 * abs(fk - 2.0) + (h2 - 0.5) * 0.08; wid = 0.19; }                       // 后层
      else if (k < 7) { th = (k == 5 ? -1.0 : 1.0) * (1.32 + h1 * 0.12); len = 0.74 + h2 * 0.1; wid = 0.15; }                                         // 平展的两片
      else if (k == 7) { continue; }
      else { float j = fk - 8.0; th = (j - 2.0) * 0.44 + (h1 - 0.5) * 0.2; len = 0.5 + 0.16 * abs(j - 2.0) + (h2 - 0.5) * 0.08; wid = 0.22; }          // 前层
      if (k == 8) {
        // 莲蓬和花蕊画在后层和前层之间
        vec2 c = (p - vec2(0.0, 0.36)) * vec2(1.0, 1.5);
        float pod = smoothstep(0.15, 0.13, length(c));
        vec3 podColor = mix(vec3(0.72, 0.74, 0.34), vec3(0.88, 0.74, 0.3), smoothstep(-0.1, 0.1, c.y));
        podColor = mix(podColor, vec3(0.45, 0.5, 0.22), smoothstep(0.035, 0.02, length(fract(c * 9.0 + 0.5) - 0.5) * 0.11) * step(length(c), 0.11));
        float fringe = smoothstep(0.24, 0.16, length(c)) * step(0.5, fract(atan(c.y, c.x) * 7.0)) * (1.0 - pod);
        color = mix(color, vec3(0.93, 0.76, 0.26), fringe * 0.9); a = max(a, fringe * 0.9);
        color = mix(color, podColor, pod); a = max(a, pod);
      }
      vec2 axis = vec2(sin(th), cos(th));
      float u = dot(p, axis) / len;
      float v = dot(p, vec2(axis.y, -axis.x)) + 0.05 * (h1 - 0.5) * sin(u * 3.0);
      if (u < 0.0 || u > 1.0) continue;
      float w = wid * pow(sin(3.14159 * pow(u, 0.72 + 0.2 * h2)), 0.7);
      float inside = smoothstep(w, w - 0.01, abs(v));
      if (inside < 0.01) continue;
      float grain = fract(sin(dot(floor(p * 90.0), vec2(127.1, 311.7))) * 43758.5453);
      float blush = smoothstep(0.5 - 0.2 * h1, 1.0, u) * (0.75 + 0.25 * h2);
      vec3 petal = mix(vec3(0.99, 0.975, 0.955), vec3(0.89, 0.47, 0.55), blush * 0.85);
      petal = mix(petal, vec3(0.8, 0.52, 0.58), smoothstep(0.75, 1.0, abs(sin(v / max(w, 0.01) * 4.2))) * 0.14 * smoothstep(0.1, 0.5, u));   // 瓣筋
      petal *= 0.97 + 0.05 * grain;
      if (k >= 8) petal = mix(petal, vec3(0.93, 0.86, 0.85), 0.12 * (1.0 - u));                                                              // 前层瓣根略暗，压住后层
      float line = smoothstep(w - 0.022, w - 0.008, abs(v)) * (0.45 + 0.4 * fract(sin(floor(u * 14.0) + fk) * 91.7));
      petal = mix(petal, vec3(0.5, 0.3, 0.34), line * 0.6);                                                                                 // 淡墨勾边，时断时续
      color = mix(color, petal, inside); a = max(a, inside);
    }
    if (a < 0.02) discard;
    gl_FragColor = vec4(color, a * vAlpha);
    return;
  }
  if (d > 1.0) discard;
  vec3 color; float a;
  if (vType < 0.5) {                           // 行星：一个受光的小球，外面一层薄薄的大气
    float edge = 0.62;
    float z = sqrt(max(0.0, 1.0 - (d / edge) * (d / edge)));
    float light = clamp(dot(normalize(vec3(p / edge, z)), normalize(vec3(-0.45, -0.55, 0.7))), 0.0, 1.0);
    float body = smoothstep(edge, edge - 0.06, d);
    color = vColor * (0.28 + 0.95 * light) + vec3(1.0) * pow(light, 9.0) * 0.35;
    a = body + (1.0 - body) * exp(-(d - edge) * 9.0) * 0.35;
    color = mix(vColor, color, body);
  } else if (vType < 1.5) {                    // 恒星：光核、光晕和四道星芒
    float turn = uTime * 0.05;
    vec2 q = vec2(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn));
    float spikes = (exp(-abs(q.x) * 70.0) + exp(-abs(q.y) * 70.0)) * smoothstep(1.0, 0.0, d);
    float core = smoothstep(0.2, 0.08, d);
    a = core + exp(-d * d * 14.0) * 0.8 + exp(-d * d * 3.0) * 0.22 + spikes * 0.55;
    color = mix(vColor, vec3(1.0, 0.97, 0.9), clamp(core + exp(-d * d * 20.0) * 0.6 + spikes * 0.6, 0.0, 1.0));
  } else if (vType < 2.5) {                    // 最新一期身后的彗尾
    a = exp(-d * d * 3.0) * 0.5; color = vColor;
  } else {                                     // 一期的微光：颜色是这一期各类型按篇数混出来的
    a = exp(-d * d * 3.4) * 0.2; color = vColor;
  }
  gl_FragColor = vec4(color, a * vAlpha);
}`,he=`
attribute float aRing, aOrder;
varying float vRing, vOrder;
void main() { vRing = aRing; vOrder = aOrder; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ge=`
uniform float uIntro, uFrom, uTo, uYear; uniform vec3 uLine;
varying float vRing, vOrder;
void main() {
  if (vOrder > uIntro) discard;
  float a = 0.2;
  if (vRing < uFrom - 0.5 || vRing > uTo + 0.5) a = 0.05;
  if (uYear > -0.5) a = abs(vRing - uYear) < 0.5 ? 0.75 : 0.06;
  gl_FragColor = vec4(uLine, a);
}`,S=`
float pHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float pNoise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(pHash(i), pHash(i + vec2(1.0, 0.0)), f.x), mix(pHash(i + vec2(0.0, 1.0)), pHash(i + vec2(1.0, 1.0)), f.x), f.y); }`,_e=`
varying vec2 vAt;
void main() { vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ve=`
uniform float uTime, uIntro, uFrom, uTo, uYear, uRings, uReach; uniform float uRadii[64];
varying vec2 vAt;
${S}
void main() {
  float r = length(vAt);
  float ang = atan(vAt.y, vAt.x);
  float px = fwidth(r);
  // 水色：只在池心一带有一层极淡的青，往外淡到纸色。
  float wash = (1.0 - smoothstep(uReach * 0.15, uReach * 1.12, r)) * (0.26 + 0.1 * pNoise(vAt * 0.35)) * smoothstep(0.0, 0.5, uIntro);
  vec3 color = vec3(0.56, 0.72, 0.7);
  float a = wash;
  // 活水纹：几道很淡的波从池心往外荡。
  float live = pow(0.5 + 0.5 * sin((r - uTime * 0.7) * 1.9 + pNoise(vAt * 0.5) * 2.0), 14.0) * 0.07 * (1.0 - smoothstep(uReach * 0.5, uReach * 1.1, r));
  // 每年一圈涟漪：淡墨线，粗细和浓淡沿圈有变化。
  float ink = 0.0;
  for (int i = 0; i < 64; i++) {
    if (float(i) >= uRings) break;
    float fi = float(i);
    float delay = 0.25 + fi * 0.11;
    float show = smoothstep(delay, delay + 0.35, uIntro);
    float wobble = 0.05 * sin(ang * 3.0 + fi * 2.3) + 0.03 * sin(ang * 7.0 - fi);
    float width = max(0.03, px * 1.1) * (0.7 + 0.7 * pNoise(vec2(ang * 5.0, fi * 9.0)));
    float line = smoothstep(width, width * 0.3, abs(r - uRadii[i] - wobble));
    float tone = 0.3 + 0.25 * pNoise(vec2(ang * 3.0 + 40.0, fi * 5.0));
    if (fi < uFrom - 0.5 || fi > uTo + 0.5) tone *= 0.3;
    if (uYear > -0.5) tone = abs(fi - uYear) < 0.5 ? 0.7 : tone * 0.35;
    ink = max(ink, line * tone * show);
    // 每道涟漪外侧一条更淡的回纹
    float echo = smoothstep(width * 1.4, 0.0, abs(r - uRadii[i] - wobble - 0.32)) * 0.07 * show;
    ink = max(ink, echo);
  }
  color = mix(color, vec3(0.22, 0.3, 0.31), clamp((ink + live) / max(a + ink + live, 0.001), 0.0, 1.0));
  a = a + ink + live;
  if (a < 0.004) discard;
  gl_FragColor = vec4(color, a);
}`,ye=`
attribute vec3 aColor; attribute vec2 aCorner; attribute float aSize, aRing, aDelay, aIndex, aSpin;
uniform float uIntro, uFrom, uTo, uYear, uPlanet, uHover;
varying vec3 vColor; varying vec2 vUv; varying float vAlpha, vSpin, vHover;
void main() {
  float appear = smoothstep(aDelay, aDelay + 0.3, uIntro);
  float lit = 1.0;
  if (aRing < uFrom - 0.5 || aRing > uTo + 0.5) lit *= 0.25;
  if (uYear > -0.5 && abs(aRing - uYear) > 0.5) lit *= 0.35;
  if (uPlanet > -0.5 && abs(aIndex - uPlanet) > 0.5) lit *= 0.6;
  vHover = abs(aIndex - uHover) < 0.5 ? 1.0 : 0.0;
  vec3 p = position + vec3(aCorner.x, 0.0, aCorner.y) * aSize * 1.16 * (0.3 + 0.7 * appear) * (1.0 + 0.06 * vHover);
  vUv = aCorner * 1.16; vColor = aColor; vAlpha = appear * lit; vSpin = aSpin;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,be=`
varying vec3 vColor; varying vec2 vUv; varying float vAlpha, vSpin, vHover;
${S}
void main() {
  float r = length(vUv);
  float ang = atan(vUv.y, vUv.x) + vSpin;
  float edge = 1.0 + 0.035 * sin(ang * 6.0 + vSpin * 9.0) + 0.02 * sin(ang * 13.0 - vSpin * 4.0);
  float turn = atan(sin(ang), cos(ang));
  float notch = smoothstep(0.02, 0.0, abs(turn) - 0.2 * smoothstep(0.08, 1.0, r));           // 叶上的那道缺口
  float body = smoothstep(edge, edge - 0.03, r) * (1.0 - notch);
  // 没骨：叶心和叶边积色重一点，中间有不匀的水色；叶脉留白，从叶心放射出去。
  float mottle = pNoise(vUv * 2.2 + vSpin * 17.0);
  float pool = pNoise(vUv * 0.9 + vSpin * 5.0);
  float veins = smoothstep(0.1, 0.0, abs(sin(ang * 8.0 + 0.4))) * smoothstep(0.06, 0.25, r) * (1.0 - smoothstep(0.6, 0.98, r));
  vec3 color = mix(vColor * 0.72, mix(vColor, vec3(0.8, 0.86, 0.62), 0.45), smoothstep(0.25, 0.8, pool));   // 浓处是墨绿，淡处透出水色和一点黄
  color *= 0.9 + 0.2 * mottle;
  color = mix(color, vColor * 0.6, smoothstep(0.82, 1.0, r / edge) * 0.45 + smoothstep(0.2, 0.0, r) * 0.3);
  color = mix(color, vec3(0.9, 0.93, 0.8), veins * 0.6);
  color = mix(color, color * 1.14 + 0.03, vHover);
  // 叶下的水影：往右下偏一点的一圈淡墨。
  float shade = (1.0 - smoothstep(0.8, 1.16, length(vUv - vec2(0.05, 0.07)))) * 0.2 * (1.0 - body);
  float a = body * 0.94 + shade;
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(vec3(0.2, 0.27, 0.27), color, body / max(a, 0.001)), a * vAlpha);
}`,xe={yaw:0,pitch:.92,dist:1,x:0,y:0,z:0},Se=(e,t)=>{let n=(t-e)%b;return n>Math.PI&&(n-=b),n<-Math.PI&&(n+=b),e+n},Ce=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2;function we(v,y,{group:re=`H`,kinds:ie=[],pond:S=!1,onHover:we=()=>{},onPick:Te=()=>{},onLevel:Ee=()=>{}}={}){let De=ue(y.items,y.id||``),{rings:C,planets:w,belt:Oe}=De;if(S){C.forEach(e=>{e.lean=0,e.ecc=0});let e=ee(`pond`+(y.id||``));w.forEach(t=>{t.tilt=0,t.moons.forEach(t=>{t.speed*=.1,t.r=Math.max(.12,(t.r-.2)*1.45+(e()-.5)*.3),t.a+=(e()-.5)*.7}),t.leaf=Math.min(2.1,Math.max(...t.moons.map(e=>e.r),t.size,.75)+.32),t.p=x(C[t.ring],t.angle+C[t.ring].phase)})}let ke=e=>S?e.leaf*.85:e.size*.62,Ae=v.parentElement,je=getComputedStyle(v),Me=(e,t)=>new s(je.getPropertyValue(e).trim()||t),Ne=ie.map(e=>Me(`--kind-`+e.id,`#9aa`)),Pe=(()=>{let e=new s((te[re]||te.H).bg),t=e.getHSL({});return e.setHSL(t.h,t.s<.08?0:Math.min(.7,t.s*1.5+.12),.72)})(),T=new h({canvas:v,antialias:!0,alpha:S,powerPreference:`high-performance`});T.setPixelRatio(Math.min(devicePixelRatio||1,2)),T.setClearColor(Me(`--paper`,`#0d0c0b`),+!S);let Fe=new a,E=new f(50,1,.1,600),Ie=new m,D=new m;Ie.add(D),Fe.add(Ie);let Le=new Float32Array(Math.max(1,w.length)*4),Re=new Float32Array(w.length),O=new t(Le,Math.max(1,w.length),1,o,d);O.minFilter=O.magFilter=i,O.needsUpdate=!0;let k={uTime:{value:0},uTurn:{value:0},uCount:{value:Math.max(1,w.length)},uOffsets:{value:O},uScale:{value:1},uIntro:{value:0},uKind:{value:-1},uReady:{value:0},uFrom:{value:0},uTo:{value:99},uYear:{value:-1},uPlanet:{value:-1},uSpread:{value:0},uHover:{value:-1},uSeal:{value:Me(`--cinnabar`,`#d8553a`)},uLine:{value:S?new s(`#3a4a4a`):Pe.clone().lerp(new s(1,1,1),.35)},uPond:{value:+!!S},uRatio:{value:Math.min(devicePixelRatio||1,2)},uPitch:{value:.92}},ze=(t,n)=>new e({vertexShader:t,fragmentShader:n,uniforms:k,transparent:!0,depthTest:!1,depthWrite:!1,blending:S?1:2}),A=e=>.25+e*.11,Be=new Float32Array(C.length*180*6),Ve=new Float32Array(C.length*180*2),He=new Float32Array(C.length*180*2);C.forEach((e,t)=>{for(let n=0;n<180;n++){let r=(t*180+n)*2;Be.set(x(e,n/180*b),r*3),Be.set(x(e,(n+1)/180*b),r*3+3),Ve[r]=Ve[r+1]=t,He[r]=A(t)+n/180*.35,He[r+1]=A(t)+(n+1)/180*.35}});let Ue=new p;Ue.setAttribute(`position`,new u(Be,3)),Ue.setAttribute(`aRing`,new u(Ve,1)),Ue.setAttribute(`aOrder`,new u(He,1));let We=ze(he,ge),Ge=new g(Ue,We);Ge.frustumCulled=!1,S||D.add(Ge);let j=null,M=null,Ke=null;if(S){let e=De.reach*1.5,t=new p;t.setAttribute(`position`,new u(new Float32Array([-e,0,-e,e,0,-e,e,0,e,-e,0,-e,e,0,e,-e,0,e]),3));let n=Array(64).fill(0);C.slice(0,64).forEach((e,t)=>{n[t]=e.radius});let i=ze(_e,ve);i.uniforms={...k,uRadii:{value:n},uRings:{value:Math.min(64,C.length)},uReach:{value:De.reach}},i.side=2,j=new r(t,i),j.frustumCulled=!1,D.add(j);let a=[`#7aa07c`,`#88aa78`,`#6a9483`,`#93ae74`,`#769c8a`],o=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],c=ee(`leaf`+(y.id||``)),l=(e,t)=>{let n=new Float32Array(w.length*6*e);return w.forEach((r,i)=>{let a=t(r);for(let t=0;t<6;t++)n.set(typeof a==`function`?a(t):a,(i*6+t)*e)}),new u(n,e)},d=new p;Ke=new u(new Float32Array(w.length*18),3),d.setAttribute(`position`,Ke),d.setAttribute(`aCorner`,l(2,()=>e=>o[e])),d.setAttribute(`aSize`,l(1,e=>[e.leaf])),d.setAttribute(`aColor`,l(3,()=>{let e=new s(a[Math.floor(c()*a.length)]).offsetHSL((c()-.5)*.04,0,(c()-.5)*.08);return[e.r,e.g,e.b]})),d.setAttribute(`aRing`,l(1,e=>[e.ring])),d.setAttribute(`aDelay`,l(1,e=>[A(e.ring)+e.angle/b*.35+.1])),d.setAttribute(`aIndex`,l(1,e=>[e.index])),d.setAttribute(`aSpin`,l(1,()=>[c()*b]));let f=ze(ye,be);f.side=2,M=new r(d,f),M.frustumCulled=!1,D.add(M)}let N=w[w.length-1],P=[{size:S?.01:7.5,type:1,ring:-1,delay:S?99:0,index:-1,color:Pe}];if(S||w.forEach(e=>{let t=new s(0,0,0);e.items.forEach(e=>{let n=Ne[e[2]]||Ne[0];t.r+=n.r,t.g+=n.g,t.b+=n.b}),t.multiplyScalar(1/e.items.length),P.push({planet:e,size:ae*3.4,type:3,ring:e.ring,delay:A(e.ring)+e.angle/b*.35+.1,index:e.index,color:t})}),S||w.forEach(e=>{let t=e.angle/b,n=Pe.clone().offsetHSL((t-.5)*.1,-.08,(Math.round(t*12)%3-1)*.05);P.push({planet:e,size:e.size*2,type:0,ring:e.ring,delay:A(e.ring)+t*.35,index:e.index,color:n})}),N&&S&&P.push({planet:N,size:4.4,type:2,ring:N.ring,delay:A(N.ring)+.6,index:-1,color:Pe}),N&&!S)for(let e=1;e<=9;e++)P.push({tail:e,size:N.size*(2.6-e*.2),type:2,ring:N.ring,delay:A(N.ring)+.5,index:-1,color:k.uSeal.value});let F=(e,t,n)=>{let r=new Float32Array(e.length*t);return e.forEach((e,i)=>n(e,r,i*t)),new u(r,t)},I=new p,qe=new u(new Float32Array(P.length*3),3);I.setAttribute(`position`,qe),I.setAttribute(`aColor`,F(P,3,(e,t,n)=>t.set([e.color.r,e.color.g,e.color.b],n))),I.setAttribute(`aSize`,F(P,1,(e,t,n)=>t[n]=e.size)),I.setAttribute(`aType`,F(P,1,(e,t,n)=>t[n]=e.type)),I.setAttribute(`aRing`,F(P,1,(e,t,n)=>t[n]=e.ring)),I.setAttribute(`aDelay`,F(P,1,(e,t,n)=>t[n]=e.delay)),I.setAttribute(`aIndex`,F(P,1,(e,t,n)=>t[n]=e.index));let Je=ze(pe,me),Ye=new l(I,Je);Ye.frustumCulled=!1;let L=[];w.forEach(e=>{let t=C[e.ring];e.first=L.length,e.moons.forEach(n=>L.push({...n,planet:e,ringData:t,radius:t.radius,base:e.angle+t.phase,ring:e.ring,tilt:e.tilt,delay:A(e.ring)+e.angle/b*.35+.12}))}),Oe.forEach(e=>{let t=C[e.ring];L.push({item:e.item,planet:null,ringData:t,radius:e.radius,base:e.angle+t.phase,r:0,a:0,speed:0,ring:e.ring,tilt:0,delay:A(e.ring)+.3})});let R=new p;R.setAttribute(`position`,F(L,3,(e,t,n)=>t.set([e.radius,e.ringData.lean,e.ringData.node],n))),R.setAttribute(`aPath`,F(L,4,(e,t,n)=>t.set([e.ringData.ecc,e.ringData.peri,e.base,e.ringData.speed],n))),R.setAttribute(`aColor`,F(L,3,(e,t,n)=>{let r=Ne[e.item[2]]||Ne[0];t.set([r.r,r.g,r.b],n)})),R.setAttribute(`aOrbit`,F(L,1,(e,t,n)=>t[n]=e.r)),R.setAttribute(`aAngle`,F(L,1,(e,t,n)=>t[n]=e.a)),R.setAttribute(`aSpeed`,F(L,1,(e,t,n)=>t[n]=e.speed)),R.setAttribute(`aTilt`,F(L,1,(e,t,n)=>t[n]=e.tilt)),R.setAttribute(`aKind`,F(L,1,(e,t,n)=>t[n]=e.item[2])),R.setAttribute(`aFlag`,F(L,1,(e,t,n)=>t[n]=e.item[3])),R.setAttribute(`aRing`,F(L,1,(e,t,n)=>t[n]=e.ring)),R.setAttribute(`aPlanet`,F(L,1,(e,t,n)=>t[n]=e.planet?e.planet.index:-1)),R.setAttribute(`aDelay`,F(L,1,(e,t,n)=>t[n]=e.delay)),R.setAttribute(`aIndex`,F(L,1,(e,t,n)=>t[n]=n));let Xe=ze(de,fe),Ze={value:-1};Xe.uniforms={...k,uHover:Ze};let Qe=new l(R,Xe);Qe.frustumCulled=!1,D.add(Qe),D.add(Ye);let z=S?ne(y.id||``):null;z&&(z.mesh.renderOrder=4,D.add(z.mesh)),j&&(j.renderOrder=0),M&&(M.renderOrder=1),Qe.renderOrder=2,Ye.renderOrder=3;let $e=new u(new Float32Array((C.length+1)*3),3),et=new p;et.setAttribute(`position`,$e);let tt=new c({color:k.uLine.value,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:S?1:2}),nt=new n(et,tt);nt.frustumCulled=!1,D.add(nt);let B=new Map;w.forEach(e=>{B.has(e.key)||B.set(e.key,[]),B.get(e.key).push(e)});let rt=document.createElement(`div`);rt.className=`gx-labels`,Ae.appendChild(rt);let it=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=e,n.textContent=t,rt.appendChild(n),n},at=(e,t,n,r)=>{e.style.transform=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px)`,e.style.opacity=r,e.style.pointerEvents=r>.05&&e.dataset.live?`auto`:`none`},ot=C.map(e=>{let t=it(`gx-year`,e.year);return t.dataset.live=`1`,t.addEventListener(`click`,()=>$.focusYear(e.year)),t}),st=w.map(e=>{let t=it(`gx-month`,e.label);return t.tabIndex=-1,t}),ct=it(`gx-chain`,``);ct.tabIndex=-1;let V=[],lt=0,ut=e=>{let t=String(e||``).trim();return t.length>14?t.slice(0,14)+`…`:t},dt=e=>{if(V.forEach(e=>e.node.remove()),V=[],lt=0,!e)return;let t=e.moons.map((e,t)=>t).sort((t,n)=>e.moons[t].item[2]-e.moons[n].item[2]||t-n).slice(0,60);for(let n of t){let t=e.moons[n].item,r=it(`gx-moon`,ut(t[4]));r.dataset.live=`1`,r.tabIndex=-1,r.addEventListener(`click`,()=>Te(t)),r.addEventListener(`pointerenter`,()=>{X=e.first+n}),r.addEventListener(`pointerleave`,()=>{X===e.first+n&&(X=-1)}),V.push({node:r,index:e.first+n,k:n,width:r.textContent.length*12.5+10,shown:!1,left:!1})}},ft=()=>(De.reach+(S?1.5:3.5))*(S?.84:1.12)/Math.tan(E.fov*Math.PI/360)/Math.min(1,E.aspect*.92),pt=()=>({...xe,dist:ft()}),H={...xe,dist:30,yaw:-.5,pitch:.35},U={...H},W={x:-1,y:-1,inside:!1,down:!1,moved:0,lastX:0,lastY:0,spin:0},G={width:1,height:1},K=null,mt=!1,ht=!0,gt=0,_t=0,vt=``,q=null,J={year:-1,planet:-1},yt=0,bt=1,xt={planet:-1,since:0},Y=null,St=0,Ct=0,wt=0,Tt=-1,X=-1,Et={kind:-1,ready:!1},Z=new _,Q=e=>{Z.set(e[0],e[1],e[2]).applyMatrix4(D.matrixWorld);let t=E.position.z-Z.z;return Z.project(E),{x:(Z.x*.5+.5)*G.width,y:(-Z.y*.5+.5)*G.height,depth:t,behind:Z.z>1||t<.5}},Dt=(e,t)=>e*G.height/(2*Math.tan(E.fov*Math.PI/360)*t),Ot=()=>{G={width:Ae.clientWidth||1,height:Ae.clientHeight||1},T.setSize(G.width,G.height,!1),E.aspect=G.width/G.height,E.updateProjectionMatrix(),k.uScale.value=T.domElement.height*.5/Math.tan(E.fov*Math.PI/360),J.year<0&&J.planet<0&&!K&&(U.dist=ft())},kt=new ResizeObserver(Ot);kt.observe(Ae),Ot();let At=(e,t)=>new Promise(n=>{K={from:{...H},to:{...e,yaw:Se(H.yaw,e.yaw)},start:performance.now(),duration:t,resolve:n}}),jt=()=>Ee({year:J.year>=0?C[J.year].year:null,issue:J.planet>=0?w[J.planet]:null}),Mt=e=>ce(e,C[e.ring],yt),Nt=e=>{if(Re.fill(0),Y){let e=w[Y.anchor],t=Mt(e);for(let n of B.get(Y.key)){n!==e&&(Re[n.index]=se(t-Mt(n)));let r=Mt(n)+Re[n.index],i=2.5/C[n.ring].radius;for(let e of w){if(e.ring!==n.ring||e===n)continue;let t=se(Mt(e)-r);Math.abs(t)<i&&(Re[e.index]=(t>=0?1:-1)*(i-Math.abs(t)))}}}let t=1-.93**(e/16);w.forEach((e,n)=>{Le[n*4]+=(Re[n]-Le[n*4])*t,e.at=Mt(e)+Le[n*4],e.p=x(C[e.ring],e.at)}),O.needsUpdate=!0,P.forEach((e,t)=>{e.planet?qe.array.set(e.planet.p,t*3):e.tail&&qe.array.set(x(C[N.ring],N.at-e.tail*.035),t*3)}),qe.needsUpdate=!0,Ke&&(w.forEach((e,t)=>{for(let n=0;n<6;n++)Ke.array.set(e.p,(t*6+n)*3)}),Ke.needsUpdate=!0)},Pt=e=>{let t=Math.min(50,e-(_t||e));_t=e,gt||=e;let n=(e-gt)/1e3;if(k.uTime.value=n,k.uIntro.value=Math.min(2.4,(e-gt)/1100),z){let t=Math.min(1,Math.max(0,(e-gt-1500)/1800));z.uniforms.uOpen.value=1-(1-t)**3,z.uniforms.uTime.value=n,z.mesh.rotation.y=n*.02,z.uniforms.uAlpha.value+=((J.planet>=0?.3:1)-z.uniforms.uAlpha.value)*.08}let r=+(J.planet>=0);k.uSpread.value+=(r-k.uSpread.value)*(1-.88**(t/16));let i=J.planet>=0?0:q||Y?.25:1;bt+=(i-bt)*(1-.9**(t/16)),yt+=t/1e3*bt,k.uTurn.value=yt,Nt(t);let a=J.planet>=0?w[J.planet].p:null;if(K){a&&Object.assign(K.to,{x:a[0],y:a[1],z:a[2]});let t=Math.min(1,(e-K.start)/K.duration),n=Ce(t);for(let e of Object.keys(xe))H[e]=K.from[e]+(K.to[e]-K.from[e])*n;if(Object.assign(U,H),t>=1){let e=K.resolve;K=null,e()}}else{a&&Object.assign(U,{x:a[0],y:a[1],z:a[2]}),W.down||(U.yaw+=W.spin*t,W.spin*=.94**(t/16),!q&&J.planet<0&&Math.abs(W.spin)<2e-5&&(U.yaw+=12e-6*t));let e=1-.86**(t/16);for(let t of Object.keys(xe))H[t]+=(U[t]-H[t])*e}let o=Math.tan(E.fov*Math.PI/360);wt+=((J.planet>=0&&G.width>900?H.dist*o*E.aspect*.36:0)-wt)*(1-.9**(t/16)),Ie.position.set(-wt,S?H.dist*o*.13:0,0),Ie.rotation.set(H.pitch,H.yaw,0),D.position.set(-H.x,-H.y,-H.z),Ie.updateMatrixWorld(!0),E.position.set(0,0,H.dist),E.lookAt(0,0,0),E.updateMatrixWorld();let s=null,c=w.map(e=>Q(e.p)),l=k.uSpread.value;if(W.inside&&!K&&!(W.down&&W.moved>5)){let e=1/0;w.forEach((t,r)=>{let i=c[r];if(i.behind)return;let a=r===J.planet?l:0,o=Dt(ae*(1+1.7*a)+.2,i.depth),u=Math.hypot(i.x-W.x,i.y-W.y);u>o+12||(u<Math.max(9,Dt(ke(t),i.depth))&&u<e&&(e=u,s={planet:r}),o<26||t.moons.forEach((r,i)=>{let o=Q(le(r,t,n,a)),c=Math.hypot(o.x-W.x,o.y-W.y);c<8&&c-4<e&&(e=c-4,s={moon:t.first+i,x:o.x,y:o.y})}))})}q=s;let u=X>=0?X:Tt,d=s;if(s?.moon==null&&u>=0&&J.planet>=0&&L[u]?.planet===w[J.planet]){let e=Q(le(w[J.planet].moons[u-w[J.planet].first],w[J.planet],n,l));d={moon:u,x:e.x,y:e.y}}k.uHover.value=d?.planet??-1,Ze.value=d?.moon??-1,v.style.cursor=s?`pointer`:W.down?`grabbing`:`grab`;let f=d?d.moon==null?`p${d.planet}:${Math.round(c[d.planet].x)}:${Math.round(c[d.planet].y)}`:`m${d.moon}:${Math.round(d.x)}:${Math.round(d.y)}`:``;if(f!==vt){if(vt=f,!d)we(null);else if(d.moon!=null)we({type:`article`,item:L[d.moon].item,x:d.x,y:d.y,r:8});else{let e=w[d.planet],t=c[d.planet];we({type:`issue`,issue:e,x:t.x,y:t.y,r:Dt(ke(e),t.depth),chained:Y?B.get(Y.key).length:0,side:t.x<Q([0,0,0]).x?`left`:`right`})}}let p=s?.planet??-1;J.planet>=0?(Y=null,xt.planet=-1):p>=0?Y&&w[p].key===Y.key?St=0:xt.planet===p?e-xt.since>oe&&B.get(w[p].key).length>1&&(Y={key:w[p].key,anchor:p},St=0):xt={planet:p,since:e}:xt.planet=-1,Y&&(p<0||w[p].key!==Y.key)&&(St+=t,St>400&&(Y=null)),Ct+=(+!!Y-Ct)*(1-.92**(t/16));let m=Y?B.get(Y.key):null;m&&($e.array.set([0,0,0],0),m.forEach((e,t)=>$e.array.set(e.p,(t+1)*3)),$e.needsUpdate=!0,et.setDrawRange(0,m.length+1),ct.textContent=`${m[0].label} · 共 ${m.length} 期`),tt.opacity=Ct*.5;let h=k.uIntro.value;C.forEach((e,t)=>{let n=Q(x(e,e.phase+e.speed*yt-.13)),r=J.year>=0&&J.year!==t,i=ot[t];i.style.transform=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px) translate(-50%, -50%)`,i.style.opacity=n.behind||h<A(t)+.3?0:J.planet>=0?.25:r?.3:1,i.style.pointerEvents=`auto`,i.classList.toggle(`on`,J.year===t)});let g=[],_=e=>(m?.includes(e)?0:e.index===p?1:2)*1e3-e.ring;if(w.slice().sort((e,t)=>_(e)-_(t)).forEach(e=>{let t=c[e.index],n=st[e.index],r=t.x+Math.max(7,Dt(ke(e),t.depth))+4,i=t.y-8,a=e.label.length*11+4,o=m?.includes(e)||e.index===p||J.year===e.ring,s=t.behind||h<A(e.ring)+.6||J.planet>=0?0:o?.95:J.year>=0?.12:.5;s&&g.some(e=>r<e[0]+e[2]&&r+a>e[0]&&i<e[1]+15&&i+15>e[1])&&(s=0),s&&g.push([r,i,a]),at(n,r,i,s)}),m){let e=c[m[m.length-1].index],t=Q([0,0,0]),n=Math.hypot(e.x-t.x,e.y-t.y)||1;at(ct,e.x+(e.x-t.x)/n*46-40,e.y+(e.y-t.y)/n*30-9,+(Ct>.4))}else at(ct,0,0,0);if(J.planet>=0&&V.length){let t=w[J.planet],r=c[J.planet],i=l>.75&&!K,a=V.map(e=>Q(le(t.moons[e.k],t,n,l)));if(i&&e-lt>400){lt=e;let n=[];V.forEach((e,i)=>{let o=t.moons[e.k].item,s=a[i],c=s.x<r.x,l=c?s.x-9-e.width:s.x+9,u=(Et.kind<0||o[2]===Et.kind)&&(!Et.ready||o[3]%2==1)&&l>4&&l+e.width<G.width-4&&!n.some(t=>l<t[0]+t[2]+6&&l+e.width+6>t[0]&&s.y-9<t[1]+18&&s.y+9>t[1]);e.shown=u,e.left=c,u&&n.push([l,s.y-9,e.width])})}V.forEach((e,t)=>{let n=a[t];at(e.node,e.left?n.x-9-e.width:n.x+9,n.y-9,i&&e.shown?Ze.value===e.index?1:.82:0),e.node.classList.toggle(`on`,Ze.value===e.index)})}T.render(Fe,E),mt&&requestAnimationFrame(Pt)},Ft=()=>{!mt&&ht&&!document.hidden&&(mt=!0,_t=0,requestAnimationFrame(Pt))},It=()=>{mt=!1},Lt=new IntersectionObserver(([e])=>{ht=e.isIntersecting,ht?Ft():It()});Lt.observe(v);let Rt=()=>document.hidden?It():Ft();document.addEventListener(`visibilitychange`,Rt);let zt=e=>{let t=v.getBoundingClientRect();W.x=e.clientX-t.left,W.y=e.clientY-t.top,W.inside=!0},Bt=e=>{zt(e),W.down=!0,W.moved=0,W.lastX=e.clientX,W.lastY=e.clientY,W.spin=0,v.setPointerCapture?.(e.pointerId)},Vt=e=>{if(zt(e),!W.down||K)return;let t=e.clientX-W.lastX,n=e.clientY-W.lastY;W.lastX=e.clientX,W.lastY=e.clientY,W.moved+=Math.abs(t)+Math.abs(n),W.moved<=5||(U.yaw+=t*.0052,U.pitch=Math.max(.12,Math.min(1.5,U.pitch+n*.004)),W.spin=t*.0052/16)},Ht=e=>{W.down&&(W.down=!1,v.hasPointerCapture?.(e.pointerId)&&v.releasePointerCapture(e.pointerId),W.moved>5||(W.spin=0,q?.moon==null?q?.planet==null?J.planet>=0?$.focusYear(C[J.year>=0?J.year:w[J.planet].ring].year):J.year>=0&&$.home():$.focusIssue(q.planet):Te(L[q.moon].item)))},Ut=()=>{W.inside=!1},Wt=e=>{if(K)return;let t=ft()*1.15;e.deltaY>0&&U.dist>=t-.5||(e.preventDefault(),U.dist=Math.max(3.2,Math.min(t,U.dist*(1+e.deltaY*.0011))))};v.addEventListener(`pointerdown`,Bt),v.addEventListener(`pointermove`,Vt),v.addEventListener(`pointerup`,Ht),v.addEventListener(`pointercancel`,Ht),v.addEventListener(`pointerleave`,Ut),v.addEventListener(`wheel`,Wt,{passive:!1});let $={layout:De,setFilter({kind:e=-1,ready:t=!1,from:n=null,to:r=null}={}){Et={kind:e,ready:t},lt=0,k.uKind.value=e,k.uReady.value=+!!t;let i=(e,t)=>{if(e==null)return t;let n=C.findIndex(t=>t.year>=e);return n<0?C.length:n};k.uFrom.value=i(n,0),k.uTo.value=r==null?99:C.reduce((e,t,n)=>t.year<=r?n:e,-1)},home(){return J={year:-1,planet:-1},k.uYear.value=-1,k.uPlanet.value=-1,dt(null),jt(),At(pt(),900)},focusYear(e){let t=C.findIndex(t=>t.year===e);if(!(t<0))return J={year:t,planet:-1},k.uYear.value=t,k.uPlanet.value=-1,dt(null),jt(),At({...xe,yaw:H.yaw,pitch:1.12,dist:Math.min(ft(),(C[t].radius*1.07+3)/Math.tan(E.fov*Math.PI/360)/Math.min(1,E.aspect*.92))},900)},focusIssue(e){let t=w[e];if(t)return J={year:t.ring,planet:e},k.uYear.value=t.ring,k.uPlanet.value=e,X=-1,dt(t),jt(),At({yaw:-Math.atan2(t.p[0],t.p[2])+.35,pitch:.82,dist:9.5,x:t.p[0],y:t.p[1],z:t.p[2]},1e3)},back(){if(J.planet>=0)return $.focusYear(C[J.year].year);if(J.year>=0)return $.home()},highlight(e){Tt=e?L.findIndex(t=>t.item[0]===e):-1},spot:e=>Q(w[e].p),place:(e,t)=>{let n=Q([e,0,t]);return{x:n.x,y:n.y,behind:n.behind,scale:Dt(1,Math.max(.5,n.depth))}},state:()=>({turn:yt,pace:bt,chain:Y&&{...Y},level:{...J},tags:V.filter(e=>e.shown).length}),destroy(){It(),kt.disconnect(),Lt.disconnect(),document.removeEventListener(`visibilitychange`,Rt),v.removeEventListener(`pointerdown`,Bt),v.removeEventListener(`pointermove`,Vt),v.removeEventListener(`pointerup`,Ht),v.removeEventListener(`pointercancel`,Ht),v.removeEventListener(`pointerleave`,Ut),v.removeEventListener(`wheel`,Wt),rt.remove(),z?.dispose(),j?.geometry.dispose(),j?.material.dispose(),M?.geometry.dispose(),M?.material.dispose(),Ue.dispose(),I.dispose(),R.dispose(),et.dispose(),We.dispose(),Je.dispose(),Xe.dispose(),tt.dispose(),O.dispose(),T.dispose(),T.forceContextLoss()}};return v.galaxy=$,Nt(16),Ft(),At(pt(),1700),$}export{ue as arrange,we as create,le as moonAt,ce as planetAngle,x as ringPoint};