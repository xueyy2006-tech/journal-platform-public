import{_ as e,d as t,g as n,i as r,m as i,n as a,p as o,r as s,s as c,t as l,u,v as d,y as f}from"./three.module-CqhdhtlP.js";import{s as p,t as m}from"./ink-Tp29gqym.js";var h=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],g=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},_=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],v=(e,t,n=0)=>{let r=_(e,[0,1,0]);Math.hypot(...r)<.05&&(r=[1,0,0]),r=g(r);let i=_(r,e),a=[0,1,2].map(e=>r[e]*Math.cos(n)+i[e]*Math.sin(n));return g([0,1,2].map(n=>e[n]*Math.cos(t)+a[n]*Math.sin(t)))},y=(e,t,n,r,{kink:i=.3,lift:a=.05,step:o=.9}={})=>{let s=Math.max(2,Math.round(n/o)),c=[e],l=[t],u=e,d=t;for(let e=0;e<s;e++){let e=(r()-.5)*2*i+(r()<.2?(r()-.5)*i*3.2:0);d=v(d,e,r()*Math.PI),d=g([d[0],d[1]+a,d[2]]),u=h(u,d,n/s),c.push(u),l.push(d)}return{points:c,dirs:l}},ee=e=>Math.max(.42,.6*e**.62),te=13.5,b=[0,4,8,3,7,2,6,1,5];function ne(e,t){let n={};e.forEach(e=>(n[e.group]||=[]).push(e));let r=t.filter(e=>n[e]?.length),i=[],a={},o={},s=[],c=(e,t,n,r,a,o=0,s=1)=>{let c={points:e,widths:t.map(e=>ee(e)*s),group:n,from:r,to:a,old:o,tube:o>0};return i.push(c),c},l=(e,t,n,r,i,u)=>{let d=p(`bough`+i);if(n.length>5){let a=y(e,t,1.4+d()*.8,d,{kink:.26});c(a.points,a.points.map(()=>n.length),r,u,u+.06,0,1.35);let o=Math.ceil(n.length/2),s=a.points.at(-1),f=a.dirs.at(-1),p=d()<.5?1:-1,m=(d()-.5)*1.6;l(s,v(f,p*(.6+d()*.2),m),n.slice(0,o),r,i+`a`,u+.06),l(s,v(f,-p*(.65+d()*.25),m),n.slice(o),r,i+`b`,u+.06);return}let f=y(e,t,1.8+n.length*.95,d,{kink:.3}),m=f.points.length-1,h=f.points.map(()=>n.length),g=d()<.5?1:-1;n.forEach((e,t)=>{if(o[e.id]=.62+d()*.2,t===n.length-1){let t=y(f.points[m],f.dirs[m],.9+d()*.8,d,{kink:.25,step:.5,lift:.06}),n=c(t.points,t.points.map((e,n)=>1-.35*n/(t.points.length-1)),r,u+.2,u+.3);a[e.id]=t.points.at(-1),s.push({id:e.id,branch:n,size:e.count});return}let i=Math.max(1,Math.min(m-1,Math.round(m*(.28+.6*t/Math.max(1,n.length-1)))));for(let e=i+1;e<=m;e++)--h[e];let l=y(f.points[i],v(f.dirs[i],g*(.75+d()*.5),(d()-.5)*2.4),1.3+d()*1.7,d,{kink:.28,step:.6,lift:.09});g=-g;let p=c(l.points,l.points.map((e,t)=>1-.35*t/(l.points.length-1)),r,u+.2,u+.3);a[e.id]=l.points.at(-1),s.push({id:e.id,branch:p,size:e.count})}),c(f.points,h,r,u,u+.2,0,1.35)},u=[[5.5,-25,3.5],[-1.6,-16,-2.6],[3.2,-10.6,2.6],[-1.8,-6.2,-1.6],[.3,-2.2,.3]],d=p(`trunk`),f=[u[0]],m=[0],_=(e,t,n,r,i)=>t.map((a,o)=>.5*(2*t[o]+(n[o]-e[o])*i+(2*e[o]-5*t[o]+4*n[o]-r[o])*i*i+(3*t[o]-e[o]-3*n[o]+r[o])*i*i*i));for(let e=1;e<u.length;e++){let t=Math.max(3,Math.round(Math.hypot(...h(u[e],u[e-1],-1))/.8)),n=u[e-2]||h(u[e-1],h(u[e],u[e-1],-1),-1),r=u[e+1]||h(u[e],h(u[e],u[e-1],-1));for(let i=1;i<=t;i++){let a=i<t?.3:0;f.push(_(n,u[e-1],u[e],r,i/t).map((e,t)=>e+(d()-.5)*a*(t===1?.4:1)))}m.push(f.length-1)}let ne=e=>(e+.5)/r.length*Math.PI*2+.5,x=e=>{let t=te+(e%2?1.2:-.8);return[Math.sin(ne(e))*t,.5+b[e%b.length]*1.3,Math.cos(ne(e))*t]},S=Math.ceil(r.length/3),re=e=>e.reduce((e,t)=>e+n[t].length,0),C=[0,1,2].map(e=>({ids:r.slice(e*S,(e+1)*S),first:e*S,from:m[2+e]})).filter(e=>e.ids.length),ie=e.length,ae=f.map((e,t)=>ie-C.filter(e=>e.from<t).reduce((e,t)=>e+re(t.ids),0)),oe=f.map((e,t)=>1+.7*Math.max(0,1-t/16)**2),se=p(`knob`),ce=c(f,ae.map(e=>Math.max(e,10)),-1,0,.1,1,4.6);ce.widths=ce.widths.map((e,t)=>e*oe[t]*(.82+se()*.4)),C.forEach((e,r)=>{let a=p(`limb`+r),o=re(e.ids),s=f[e.from],u=h(h(e.ids.map((t,n)=>x(e.first+n)).reduce((t,n)=>h(t,n,1/e.ids.length),[0,0,0]),s,-1),[0,1.5,0]),d=y(s,g(u),Math.hypot(...u)*.5,a,{kink:.24,lift:.02,step:1}),m=d.points.length-1,_=d.points.map(()=>o);e.ids.forEach((o,s)=>{let c=[...n[o]].sort((e,t)=>t.count-e.count),u=t.indexOf(o),f=.2+s*.03+r*.02,p=s===e.ids.length-1?m:Math.max(1,Math.round(m*(.45+s*.3))),v=h(x(e.first+s),d.points[p],-1),te=Math.hypot(...v),b=y(d.points[p],g(v),Math.max(1.5,te-2.2-c.length*.3),a,{kink:.2,lift:.02,step:1}),ne=ee(_[p])*(3.9-p/m*2.3)*.62,S=ee(c.length)*1.35,re=b.points.length-1;i.push({lead:!0,points:b.points,widths:b.points.map((e,t)=>S+(Math.max(ne,S)-S)*(1-t/re)**1.6),group:u,from:f-.06,to:f,old:.5,tube:!0}),l(b.points.at(-1),b.dirs.at(-1),c,u,o,f);for(let e=p+1;e<=m;e++)_[e]-=c.length});let v=c(d.points,_,-1,.08,.22,1);v.widths=v.widths.map((e,t)=>e*(3.9-t/m*2.3)*(.85+se()*.32));let te=Math.min(e.from===f.length-1?9:1,ce.widths[e.from]*(e.from===f.length-1?1:.72)/v.widths[0]);v.widths=v.widths.map((e,t)=>e*(te+(1-te)*Math.min(1,t/5)))});let le=Math.log(Math.max(...e.map(e=>e.count),2)),ue=Object.fromEntries(s.map(e=>[e.id,.55+(Math.log(Math.max(e.size,1))/le)**2]));for(let e=0;e<140;e++)for(let e=0;e<s.length;e++)for(let t=e+1;t<s.length;t++){let n=a[s[e].id],r=a[s[t].id],i=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],o=Math.hypot(...i)||.001,c=ue[s[e].id]+ue[s[t].id]+.35;if(o>=c)continue;let l=(c-o)/o/2;a[s[e].id]=h(n,i,-l),a[s[t].id]=h(r,i,l)}s.forEach(({id:e,branch:t})=>{let n=t.points,r=h(a[e],n.at(-1),-1);t.points=n.map((e,t)=>h(e,r,t/(n.length-1)))});let w=e=>{let t=n[e].map(e=>a[e.id]),r=[0,1,2].map(e=>t.reduce((t,n)=>t+n[e],0)/t.length);return{center:r,reach:Math.max(1.2,...t.map(e=>Math.hypot(...h(e,r,-1))))}},T=Object.fromEntries(r.map(e=>[e,[0,0,0]])),de=Object.fromEntries(r.map(e=>[e,w(e)]));for(let e=0;e<80;e++)for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++){let n=de[r[e]],i=de[r[t]],a=h(h(i.center,T[r[t]]),h(n.center,T[r[e]]),-1),o=Math.hypot(...a)||.001,s=(n.reach+i.reach)*.9+2;if(o>=s)continue;let c=(s-o)/o/2;T[r[e]]=h(T[r[e]],a,-c),T[r[t]]=h(T[r[t]],a,c)}r.forEach(e=>{let r=T[e],o=t.indexOf(e);n[e].forEach(e=>a[e.id]=h(a[e.id],r)),i.filter(e=>e.group===o).forEach(e=>{let t=e.points.length-1;e.points=e.points.map((n,i)=>h(n,r,e.lead?(i/t)**1.3:1))})});let fe={},pe={};return r.forEach(e=>{let t=n[e].map(e=>a[e.id]),r=[0,1,2].map(e=>t.reduce((t,n)=>t+n[e],0)/t.length);fe[e]=r,pe[e]=Math.max(1.5,...t.map(e=>Math.hypot(...h(e,r,-1))))}),{centers:fe,stars:a,spreads:pe,branches:i,delays:o}}var x=`
attribute vec3 aCenter, aAxis, aInfo;          // aInfo：（沿瓣 0→1，横向 -1→1，部位：0 花瓣 1 花丝 2 花心 3 花药 4 花萼）
attribute vec4 aMeta;                          // （花的序号，所属方向，入场时刻，是否红梅）
attribute float aSize, aSeed;
uniform float uTime, uIntro, uActive, uHover, uCharge;
varying vec3 vInfo, vNormal, vView; varying float vRed, vAlpha, vSeed;
void main() {
  vInfo = aInfo; vRed = aMeta.w; vSeed = aSeed;
  float appear = smoothstep(aMeta.z, aMeta.z + 0.34, uIntro);
  float open = appear * appear * (3.0 - 2.0 * appear);
  float mine = abs(aMeta.x - uHover) < 0.5 ? 1.0 : 0.0;
  // 开花：花瓣从合拢的苞（往花轴收、往前耸）展开成浅碗。
  vec3 l = position;
  float closing = (1.0 - open) * step(aInfo.z, 0.5);
  l.xy *= 1.0 - 0.7 * closing * aInfo.x;
  l.z += 0.55 * closing * aInfo.x;
  l *= (0.25 + 0.75 * open) * aSize * (1.0 + 0.42 * mine + 0.08 * mine * uCharge);
  vec3 side = normalize(cross(aAxis, vec3(0.31, 0.9, 0.27)));
  vec3 up = cross(aAxis, side);
  vec3 world = aCenter + side * l.x + up * l.y + aAxis * l.z;
  vec4 mv = modelViewMatrix * vec4(world, 1.0);
  mv.xy += vec2(sin(uTime * 9.0), cos(uTime * 7.0)) * 0.016 * uCharge * mine;                  // 被指着的花轻轻晃
  vNormal = normalMatrix * (side * normal.x + up * normal.y + aAxis * normal.z);
  vView = -mv.xyz;
  float focus = 1.0;
  if (uActive > -0.5) focus = abs(aMeta.y - uActive) < 0.5 ? 1.0 : 0.2;
  vAlpha = appear * focus;
  gl_Position = projectionMatrix * mv;
}`,S=`
varying vec3 vInfo, vNormal, vView; varying float vRed, vAlpha, vSeed;
float bHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float bNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(bHash(i), bHash(i + vec2(1.0, 0.0)), f.x), mix(bHash(i + vec2(0.0, 1.0)), bHash(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  if (vAlpha < 0.01) discard;
  // 写意：形是立体的，色是画的。不打光、不反光，每片瓣是一笔水色——中间水多色淡，边上积色，瓣缘不齐。
  float u = vInfo.x; float v = vInfo.y;
  vec3 color; float a;
  if (vInfo.z < 0.5) {
    float grain = bNoise(vec2(u * 3.0 + vSeed * 31.0, v * 2.4 + vSeed * 17.0));
    float fine = bNoise(vec2(u * 9.0 - vSeed * 13.0, v * 8.0 + vSeed * 7.0));
    float rim = max(abs(v), smoothstep(0.55, 1.0, u));                                   // 0 在瓣心，1 在瓣缘
    float shape = 1.0 - smoothstep(0.72 + 0.2 * grain, 0.92 + 0.08 * grain, rim);        // 瓣缘参差
    float pool = smoothstep(0.35, 0.85, rim + (grain - 0.5) * 0.3);                       // 水往边上走，色积在边上
    float lean = smoothstep(-0.9, 0.9, v * (vSeed > 0.5 ? 1.0 : -1.0));                   // 一笔下去，一侧重一侧轻
    if (vRed > 0.5) {
      // 红梅：没骨点染。胭脂调朱砂，笔根处浓，水多处透出纸色。
      color = mix(vec3(0.83, 0.3, 0.24), vec3(0.56, 0.08, 0.08), pool * 0.7 + lean * 0.3);
      color = mix(color, vec3(0.9, 0.5, 0.42), (1.0 - pool) * fine * 0.5);
      a = shape * (0.5 + 0.34 * pool + 0.14 * lean) * (0.85 + 0.15 * fine);
    } else {
      // 粉梅：圈梅。淡墨带一点胭脂勾出瓣形，线有断续；瓣里只罩一层极淡的水色。
      float line = smoothstep(0.62, 0.8, rim) * shape * (0.35 + 0.65 * smoothstep(0.3, 0.6, bNoise(vec2(u * 5.0 + vSeed * 9.0, v * 3.0))));
      color = mix(vec3(0.97, 0.84, 0.83), vec3(0.5, 0.33, 0.35), line);
      a = shape * (0.3 + 0.12 * lean + 0.12 * (1.0 - smoothstep(0.0, 0.35, u))) + line * 0.5;
    }
    if (!gl_FrontFacing) a *= 0.75;                                                      // 瓣背淡一层
  } else if (vInfo.z < 1.5) {
    color = mix(vec3(0.3, 0.22, 0.2), vec3(0.32, 0.12, 0.1), vRed); a = 0.7 * smoothstep(0.0, 0.15, u);      // 花丝：几笔细墨线
  } else if (vInfo.z < 2.5) {
    color = mix(vec3(0.74, 0.76, 0.42), vec3(0.5, 0.2, 0.1), vRed); a = 0.55;                                // 花心一点
  } else if (vInfo.z < 3.5) {
    color = mix(vec3(0.72, 0.5, 0.12), vec3(0.95, 0.8, 0.3), vRed); a = 0.9;                                 // 花药：藤黄点
  } else {
    float dab = bNoise(vec2(u * 4.0 + vSeed * 5.0, v * 3.0));
    color = vec3(0.2, 0.13, 0.12); a = (0.55 + 0.3 * dab) * (1.0 - smoothstep(0.6, 1.0, max(abs(v), u)));    // 花萼：几点浓墨
  }
  if (a < 0.015) discard;
  gl_FragColor = vec4(color, a * vAlpha);
}`;function re(n,r){let i={position:[],normal:[],aCenter:[],aAxis:[],aInfo:[],aMeta:[],aSize:[],aSeed:[]},o=[],c=null,l=(e,t,n,r,a)=>(i.position.push(e[0],e[1],e[2]),i.normal.push(0,0,1),i.aCenter.push(...c.p),i.aAxis.push(...c.axis),i.aInfo.push(t,n,r),i.aMeta.push(c.index,c.group,c.delay,+!!c.red),i.aSize.push(c.size),i.aSeed.push(a),i.position.length/3-1),u=(e,t,n,r,i,a,s)=>{let c=[];for(let o=0;o<=7;o++){let u=o/7,d=(.1+.9*u)*t,f=n*Math.sin(Math.PI*u**1.25*.94+.06)**.6,p=[];for(let t=0;t<=6;t++){let n=t/6*2-1,o=r*d**1.7+.2*f*n*n*Math.sign(r||1)-.07*Math.max(0,u-.8)*5*Math.sign(r||1)*.2+s,c=d,m=n*f;p.push(l([Math.cos(e)*c-Math.sin(e)*m,Math.sin(e)*c+Math.cos(e)*m,o],u,n,i,a))}c.push(p)}for(let e=0;e<7;e++)for(let t=0;t<6;t++)o.push(c[e][t],c[e+1][t],c[e][t+1],c[e][t+1],c[e+1][t],c[e+1][t+1])};n.forEach(e=>{let t=p(`blossom`+e.index),n=Math.hypot(e.p[0],e.p[2])||1,r=[e.p[0]/n*.75+(t()-.5)*.7,.5+(t()-.5)*.5,e.p[2]/n*.75+(t()-.5)*.7],i=Math.hypot(...r)||1;c={...e,axis:r.map(e=>e/i)};let a=t()*Math.PI*2;for(let e=0;e<5;e++)u(a+e/5*Math.PI*2+(t()-.5)*.14,.94+t()*.14,.56+t()*.08,.2+t()*.14,0,t(),e*.012);for(let e=0;e<5;e++)u(a+(e+.5)/5*Math.PI*2,.42,.2,-.5,4,t(),-.04);let s=l([0,0,.07],0,0,2,0),d=Array.from({length:10},(e,t)=>l([Math.cos(t/10*Math.PI*2)*.1,Math.sin(t/10*Math.PI*2)*.1,.05],1,0,2,0));for(let e=0;e<10;e++)o.push(s,d[e],d[(e+1)%10]);for(let e=0;e<9;e++){let n=e/9*Math.PI*2+t()*.3,r=.28+t()*.26,i=.3+t()*.16,a=[Math.cos(n)*r,Math.sin(n)*r,i],s=[-Math.sin(n)*.014,Math.cos(n)*.014],c=l([Math.cos(n)*.05-s[0],Math.sin(n)*.05-s[1],.06],0,0,1,0),u=l([Math.cos(n)*.05+s[0],Math.sin(n)*.05+s[1],.06],0,0,1,0),d=l([a[0]-s[0],a[1]-s[1],a[2]],1,0,1,0),f=l([a[0]+s[0],a[1]+s[1],a[2]],1,0,1,0);o.push(c,u,d,d,u,f);let p=.036,m=[l([a[0]-p,a[1],a[2]+.01],0,0,3,0),l([a[0],a[1]-p,a[2]+.01],0,0,3,0),l([a[0]+p,a[1],a[2]+.01],0,0,3,0),l([a[0],a[1]+p,a[2]+.01],0,0,3,0)];o.push(m[0],m[1],m[2],m[0],m[2],m[3])}});let d=new s;for(let[e,t]of Object.entries({position:3,normal:3,aCenter:3,aAxis:3,aInfo:3,aMeta:4,aSize:1,aSeed:1}))d.setAttribute(e,new a(new Float32Array(i[e]),t));d.setIndex(o),d.computeVertexNormals();let f=new e({vertexShader:x,fragmentShader:S,uniforms:r,side:2,transparent:!0,depthTest:!0,depthWrite:!1}),m=new t(d,f);return m.frustumCulled=!1,{mesh:m,dispose(){d.dispose(),f.dispose()}}}var C=15,ie=16,ae=50,oe={yaw:.35,pitch:.52,dist:40},se={yaw:.3,pitch:.3,dist:42};function ce(e,t){let n={};t.forEach((e,r)=>{let i=r/t.length*Math.PI*2;n[e]=[Math.sin(i)*C,Math.sin(i*2+.6)*2.2,Math.cos(i)*C]});let r={};e.forEach(e=>(r[e.group]||=[]).push(e));let i={},a={};for(let[e,t]of Object.entries(r)){let r=n[e]||[0,0,0],o=1.5+Math.sqrt(t.length)*.8;a[e]=o;let s=t.map(e=>{let t=p(`star`+e.id),n,r,i;do n=t()*2-1,r=t()*2-1,i=t()*2-1;while(n*n+r*r+i*i>1);return[n*o,r*o*.7,i*o]});for(let e=0;e<80;e++)for(let e=0;e<s.length;e++)for(let t=e+1;t<s.length;t++){let n=[0,1,2].map(n=>s[t][n]-s[e][n]),r=Math.hypot(...n)||.001;if(r>=1.9)continue;let i=(1.9-r)/2/r;for(let r=0;r<3;r++)s[e][r]-=n[r]*i,s[t][r]+=n[r]*i}t.forEach((e,t)=>i[e.id]=r.map((e,n)=>e+s[t][n]))}return{centers:n,stars:i,spreads:a}}function le(e,t){if(e.length<2)return[];let n=[e[0]],r=new Set(e.slice(1)),i=[],a=(e,n)=>Math.hypot(t[e][0]-t[n][0],t[e][1]-t[n][1],t[e][2]-t[n][2]);for(;r.size;){let e=null;for(let t of n)for(let n of r){let r=a(t,n);(!e||r<e[2])&&(e=[t,n,r])}i.push([e[0],e[1]]),n.push(e[1]),r.delete(e[1])}return i}var ue=[`research`,`book_review`,`review_essay`,`other`,`unclassified`],w=48,T=5,de=450;function fe(e,t=w){let n=ue.filter(t=>(e?.[t]||0)>0);if(!n.length)return Array(t).fill(`research`);let r=n.reduce((t,n)=>t+e[n],0),i=t-n.length,a=n.map(t=>({kind:t,exact:e[t]/r*i}));a.forEach(e=>{e.n=1+Math.floor(e.exact)});let o=t-a.reduce((e,t)=>e+t.n,0);for(let e of[...a].sort((e,t)=>t.exact%1-e.exact%1)){if(o--<=0)break;e.n+=1}return a.flatMap(e=>Array(e.n).fill(e.kind))}var pe=`
attribute vec3 aColor; attribute float aAngle, aLag, aSeed, aHot, aFlare;
uniform vec3 uCenter; uniform float uTime, uScale, uRadius, uBloom, uFade, uCharge, uLight;
varying vec3 vColor; varying float vAlpha, vFlare, vHot, vSpin;
void main() {
  vec4 mv = modelViewMatrix * vec4(uCenter, 1.0);
  vColor = aColor; vFlare = aFlare; vHot = aHot;
  vSpin = aSeed * 6.2832 + aAngle * 3.0 + uTime * (0.6 + aSeed);       // 花瓣各自翻转
  if (aFlare > 0.5) {                                      // 星芒：钉在星上的一个大点
    vAlpha = uCharge;
    gl_PointSize = (uRadius * 13.0 + 2.6) * (0.55 + 0.45 * uCharge) * uScale / -mv.z;
  } else {
    float t = uBloom - aSeed * 0.16 - aLag * 0.034;        // 各颗先后出发；尾巴上的点取稍早的时刻
    float live = step(0.0, t);
    t = max(t, 0.0);
    float settle = 1.0 - exp(-t * 4.6);
    float fling = 1.5 * exp(-t * 3.0) * sin(min(t * 4.2, 3.14159));      // 冲过头再被拉回来
    float orbit = uRadius * 3.4 + 0.48;
    float r = orbit * (settle + fling * (0.55 + aSeed * 0.9)) * (1.0 - uFade);
    float angle = aAngle + 2.3 * exp(-t * 2.4) + t * 0.42 + uFade * 1.4;  // 甩出去时带着旋
    vec2 ring = vec2(cos(angle), sin(angle) * 0.44) * r;                  // 压扁成一道斜着的环
    float tilt = -0.38;
    mv.xy += vec2(ring.x * cos(tilt) - ring.y * sin(tilt), ring.x * sin(tilt) + ring.y * cos(tilt));
    float tail = 1.0 - aLag / 5.0;
    float twinkle = 1.0 + aHot * 0.45 * sin(uTime * 7.0 + aSeed * 40.0);
    vAlpha = live * tail * (1.0 - uFade) * (aLag < 0.5 ? 1.0 : 0.55 * (1.0 - settle * 0.5));
    gl_PointSize = (0.15 + aHot * 0.07) * (0.45 + 0.55 * tail) * twinkle * uScale / -mv.z;
    if (uLight > 0.5) {
      // 日间不成环：花被抖动，花瓣一片片从花上落下去，边落边左右飘，落到下面淡掉，再从花上落下一片。
      float start = fract(aSeed * 3.7 + aAngle * 0.61);                  // 各片先后不一
      float local = uBloom * 0.26 - start;                               // 落得慢
      float fall = fract(max(local, 0.0));
      vec2 from = vec2(cos(aAngle), sin(aAngle)) * (uRadius * 0.9 + 0.12);
      vec2 drop = vec2(sin(fall * 5.0 + aSeed * 30.0) * (0.25 + 0.9 * fall) + (aSeed - 0.5) * 2.2 * fall, -fall * (1.2 + 5.2 * fall) + 0.25 * sin(fall * 3.14159));
      mv = modelViewMatrix * vec4(uCenter, 1.0);
      mv.xy += from + drop;
      vAlpha = aLag < 0.5 && aSeed < 0.2 ? step(0.0, local) * smoothstep(0.0, 0.06, fall) * (1.0 - smoothstep(0.62, 1.0, fall)) * (1.0 - uFade) : 0.0;
      gl_PointSize = (0.24 + aSeed * 0.14) * uScale / -mv.z;
    }
  }
  if (uLight > 0.5 && aFlare > 0.5) vAlpha = 0.0;          // 日间不要星芒
  gl_Position = projectionMatrix * mv;
}`,me=`
uniform float uTime, uLight; uniform vec3 uFlare, uPetal;
varying vec3 vColor; varying float vAlpha, vFlare, vHot, vSpin;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  if (d > 1.0) discard;
  vec3 color; float a;
  if (vFlare > 0.5) {
    float turn = uTime * 0.12;
    vec2 q = vec2(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn));
    vec2 w = (q + vec2(q.y, -q.x)) * 0.7071;                             // 斜向的一对，短一些
    float reach = smoothstep(1.0, 0.0, d);
    float spikes = exp(-abs(q.x) * 150.0) + exp(-abs(q.y) * 150.0);
    float minor = (exp(-abs(w.x) * 190.0) + exp(-abs(w.y) * 190.0)) * smoothstep(0.55, 0.0, d);
    if (uLight > 0.5) { a = (spikes * 0.5 + minor * 0.28) * reach; color = uFlare; }
    else { a = (spikes * 0.9 + minor * 0.5) * reach * reach + exp(-d * d * 26.0) * 0.5; color = mix(vColor, uFlare, 0.7); }
  } else if (uLight > 0.5) {
    // 一片花瓣：一头圆、一头尖，瓣根颜色深一点。颜色就是这朵花的颜色（红梅落红瓣，粉梅落粉瓣）；类型构成看名片上的色条。
    vec2 q = vec2(p.x * cos(vSpin) - p.y * sin(vSpin), p.x * sin(vSpin) + p.y * cos(vSpin)) * 2.0;
    float shape = length(vec2(q.x * (1.25 + 0.55 * q.y), q.y * 1.05));
    a = smoothstep(0.92, 0.78, shape) * 0.92;
    color = mix(uPetal * 0.86, mix(uPetal, vec3(1.0, 0.97, 0.95), 0.3), smoothstep(-0.8, 0.6, q.y));
  } else {
    float core = exp(-d * d * 9.0);
    a = core + exp(-d * d * 2.2) * 0.35; color = mix(vColor, vec3(1.0, 0.98, 0.94), core * (0.35 + 0.5 * vHot));
  }
  gl_FragColor = vec4(color, a * vAlpha);
}`,he=`
attribute vec3 aColor; attribute float aSize, aPhase, aType, aGroup, aDelay, aIndex, aFlag;
uniform float uTime, uScale, uIntro, uActive, uHover, uLight, uCharge, uSolid;
varying vec3 vColor; varying float vAlpha, vType, vSeed, vRed, vOpen;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vSeed = aPhase; vRed = aFlag; vOpen = smoothstep(0.95, 1.7, aSize);
  float star = step(aType, 0.5) + step(2.5, aType);
  float twinkle = 1.0 + 0.13 * sin(uTime * (0.7 + aPhase) + aPhase * 40.0) * star * (1.0 - uLight);
  float appear = smoothstep(aDelay, aDelay + 0.3, uIntro);
  float focus = 1.0;
  if (uActive > -0.5) focus = aType > 1.5 && aType < 2.5 ? 0.55 : (abs(aGroup - uActive) < 0.5 ? 1.2 : 0.22);
  float hover = abs(aIndex - uHover) < 0.5 ? 1.5 + 0.22 * uCharge : 1.0;
  if (uLight > 0.5 && aType < 0.5 && abs(aIndex - uHover) < 0.5) mv.xy += vec2(sin(uTime * 9.0), cos(uTime * 7.0)) * 0.016 * uCharge;   // 被指着的花轻轻晃
  gl_PointSize = aSize * twinkle * hover * uScale / -mv.z * (0.35 + 0.65 * appear);
  if (uLight > 0.5 && aType < 0.5) gl_PointSize = max(gl_PointSize * 0.66, uScale * 0.0085) * (0.2 + 0.8 * appear);   // 日间是一朵梅花，比星大
  if (aType > 1.5 && aType < 2.5) gl_PointSize = min(gl_PointSize, uScale * 0.004);   // 凑到镜头跟前的尘埃不许糊成一团
  float depth = mix(1.0, 0.42, smoothstep(20.0, 62.0, -mv.z));
  vAlpha = appear * focus * (aType > 1.5 && aType < 2.5 ? 1.0 : depth);
  if (uLight > 0.5 && aType < 0.5) {     // 梅花：远的小而淡，近的大而实
    float near = clamp(0.5 + (mv.z - (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z) / 26.0, 0.0, 1.0);
    gl_PointSize *= mix(0.9, 1.15, near);
    vAlpha = appear * focus * mix(0.82, 1.0, near);
  }
  vColor = aColor; vType = aType;
  gl_Position = projectionMatrix * mv;
  if (uSolid > 0.5 && aType < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);      // 梅树上的花是立体的网格（blossom.js），这里的点不画
}`,ge=`
uniform float uLight; uniform vec3 uRing, uInk;
varying vec3 vColor; varying float vAlpha, vType, vSeed, vRed, vOpen;
float inkHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float inkNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(inkHash(i), inkHash(i + vec2(1.0, 0.0)), f.x), mix(inkHash(i + vec2(0.0, 1.0)), inkHash(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float d = length(p);
  if (d > 1.0) discard;
  vec3 color = vColor; float a;
  if (uLight > 0.5) {
    // 日间：每种期刊是一朵梅花，其余的点（薄雾、尘埃、朱圈）都不画，纸面留白。
    if (vType > 0.5) discard;
    float spin = vSeed * 6.2832;
    vec2 q = vec2(p.x * cos(spin) - p.y * sin(spin), p.x * sin(spin) + p.y * cos(spin));
    // 五个圆瓣绕花心排开，取并集。小刊是半开的苞：花瓣往里收、挤成一团。
    float reach = mix(0.3, 0.5, vOpen);
    float size = mix(0.4, 0.42, vOpen);
    float m1 = 9.0, m2 = 9.0;
    for (int i = 0; i < 5; i++) {
      float t = float(i) * 1.25664 + (inkHash(vec2(float(i), vSeed * 91.0)) - 0.5) * 0.16;
      float m = length(q - vec2(cos(t), sin(t)) * reach) - size * (0.94 + 0.12 * inkHash(vec2(vSeed * 37.0, float(i))));
      if (m < m1) { m2 = m1; m1 = m; } else if (m < m2) { m2 = m; }
    }
    float inside = smoothstep(0.02, -0.02, m1);
    float turn = atan(q.y, q.x);
    float stamen = smoothstep(0.82, 0.97, sin(turn * 11.0 + vSeed * 9.0)) * smoothstep(0.06, 0.1, d) * smoothstep(0.4, 0.3, d) * vOpen;
    float anther = smoothstep(0.075, 0.035, length(vec2(fract(turn * 11.0 / 6.2832 + vSeed * 1.43) - 0.5, (d - 0.36) * 4.0))) * vOpen;
    float heart = smoothstep(0.11, 0.06, d);
    vec3 gold = vec3(0.86, 0.62, 0.16);
    if (vRed > 0.5) {
      // 红梅：没骨，朱砂直接点瓣，瓣根深、瓣尖浅。
      float grain = 0.9 + 0.1 * inkNoise(q * 6.0 + vSeed * 40.0);
      color = mix(uRing * 0.62, uRing * 1.08, smoothstep(0.1, 0.85, d)) * grain;
      color = mix(color, uRing * 0.5, smoothstep(-0.07, 0.0, m1) * 0.35 + smoothstep(0.05, 0.0, abs(m1 - m2)) * smoothstep(0.2, 0.4, d) * 0.3);
      color = mix(color, vec3(0.2, 0.07, 0.05), max(stamen * 0.7, heart * 0.75));
      color = mix(color, gold, anther);
      a = inside * 0.95;
    } else {
      // 白梅：淡墨勾瓣，瓣里是比纸亮一点的白，瓣根带一点粉，藤黄点蕊。
      color = mix(vec3(0.95, 0.74, 0.72), vec3(0.995, 0.93, 0.91), smoothstep(0.1, 0.7, d));
      float outline = smoothstep(0.06, 0.015, abs(m1 + 0.03));
      float seam = smoothstep(0.045, 0.0, abs(m1 - m2)) * smoothstep(0.16, 0.34, d) * inside * 0.75;
      float line = max(outline, seam) * (0.62 + 0.38 * inkNoise(q * 8.0 + vSeed * 20.0));
      color = mix(color, vec3(0.62, 0.32, 0.3), line * 0.8);
      color = mix(color, uInk * 1.4 + 0.15, stamen * 0.6);
      color = mix(color, gold, max(anther, heart * 0.9));
      a = max(inside * 0.97, outline * 0.9);
    }
  } else if (vType < 0.5) {                // 期刊
    float core = smoothstep(0.34, 0.16, d);
    a = core * 0.95 + exp(-d * d * 9.0) * 0.42; color = mix(vColor, vec3(1.0, 0.98, 0.94), core * 0.6);
  } else if (vType < 1.5) {                // 星座的一团薄雾
    a = exp(-d * d * 4.0) * 0.11;
  } else if (vType < 2.5) {                // 远处的尘埃
    a = smoothstep(1.0, 0.1, d) * 0.7;
  } else {                                 // 有译稿的期刊外面那一圈
    a = smoothstep(0.045, 0.0, abs(d - 0.82)) * 0.85; color = uRing;
  }
  gl_FragColor = vec4(color, a * vAlpha);
}`,_e=`
attribute vec3 aPrev, aNext; attribute float aSide, aGroup, aOrder, aSeed, aWide, aRun, aOld;
uniform vec2 uRes;
varying vec2 vUv; varying float vGroup, vOrder, vSeed, vWide, vOld, vNear, vAround;
void main() {
  vAround = aSide;
  // 带子在镜头空间里展开：宽度是枝真实的粗细（近大远小），朝向由枝的走向和视线叉乘得到，
  // 转动和拉近时不会像按屏幕方向展开那样翻折、碎成片。
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 tangent = (modelViewMatrix * vec4(aNext, 1.0)).xyz - (modelViewMatrix * vec4(aPrev, 1.0)).xyz;
  vec3 across = cross(normalize(tangent + vec3(0.0, 0.00001, 0.0)), normalize(mv.xyz));
  float lean = length(across);
  across = lean > 0.0001 ? across / lean : vec3(1.0, 0.0, 0.0);
  float perPixel = -mv.z * 0.9326 / uRes.y;                          // 这个距离上一个像素有多宽
  vNear = clamp(0.5 + (mv.z - (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z) / 26.0, 0.0, 1.0);   // 离看的人近不近
  float width = max(aWide * 0.0466, perPixel * 0.55);                // 再细的梢也留半个多像素
  vWide = width / perPixel;
  mv.xyz += across * aSide * width;
  // 笔触的纹理钉在枝上（按枝自己的长度走），转动时墨色不会在枝上游动。
  vUv = vec2(aRun * 18.2, aSide); vGroup = aGroup; vOrder = aOrder; vSeed = aSeed; vOld = aOld;
  gl_Position = projectionMatrix * mv;
}`,ve=`
attribute vec3 aTangent; attribute float aGroup, aOrder, aSeed, aWide, aRun, aAround, aOld;
uniform vec2 uRes;
varying vec2 vUv; varying float vGroup, vOrder, vSeed, vWide, vOld, vNear, vAround;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 facing = normalize(normalMatrix * normal);
  vec3 along = normalize(normalMatrix * aTangent);
  vec3 sideways = normalize(cross(along, normalize(mv.xyz)) + vec3(0.0, 0.00001, 0.0));
  float perPixel = -mv.z * 0.9326 / uRes.y;
  vNear = clamp(0.5 + (mv.z - (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z) / 26.0, 0.0, 1.0);
  vWide = aWide * 0.0466 / perPixel;
  vUv = vec2(aRun * 18.2, dot(facing, sideways));      // 横向：从一侧轮廓（-1）到另一侧轮廓（1）
  vAround = aAround; vGroup = aGroup; vOrder = aOrder; vSeed = aSeed; vOld = aOld;
  gl_Position = projectionMatrix * mv;
}`,ye=`
attribute vec3 aFrom; attribute float aOrder, aSeed, aSize;
uniform float uIntro, uScale;
varying float vAlpha, vSeed, vK;
void main() {
  float k = clamp((uIntro - aOrder + 0.16) / 0.2, 0.0, 1.0);
  float away = (1.0 - k) * (1.0 - k);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float spin = away * (2.2 + aSeed * 1.6) * (aSeed > 0.5 ? 1.0 : -1.0);
  vec2 off = vec2(aFrom.x * cos(spin) - aFrom.y * sin(spin), aFrom.x * sin(spin) + aFrom.y * cos(spin));
  mv.xy += off * away;
  mv.z += aFrom.z * away;
  vAlpha = smoothstep(0.0, 0.3, k) * (1.0 - smoothstep(0.8, 1.0, k)) * step(0.001, k) * step(k, 0.999);
  vSeed = aSeed; vK = k;
  gl_PointSize = aSize * mix(3.4, 0.9, k) * uScale / -mv.z;
  gl_Position = projectionMatrix * mv;
}`,be=`
varying float vAlpha, vSeed, vK;
float gHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float gNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), f.x), mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float d = length(p) + (gNoise(p * 2.4 + vSeed * 40.0) - 0.5) * 0.5;      // 边缘不齐，像水渍
  if (d > 1.0) discard;
  float body = smoothstep(1.0, 0.25, d);
  float rim = smoothstep(0.55, 0.9, d) * smoothstep(1.0, 0.9, d);          // 水迹边上的一圈深色
  float a = (body * mix(0.05, 0.36, vK * vK) + rim * 0.1) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vec3(0.13, 0.13, 0.14), a);
}`,xe=`
uniform float uIntro, uActive; uniform vec3 uInk;
varying vec2 vUv; varying float vGroup, vOrder, vSeed, vWide, vOld, vNear, vAround;
float inkHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float inkNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(inkHash(i), inkHash(i + vec2(1.0, 0.0)), f.x), mix(inkHash(i + vec2(0.0, 1.0)), inkHash(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  float run = vUv.x;                                 // 沿枝走了多少像素
  float across = abs(vUv.y);
  float side = vAround * 3.0;                        // 纹理按“绕枝一圈的位置”取，钉在枝上
  // 入场：笔锋走到哪里，哪里先是一段湿墨（饱满、发黑、边缘参差），随后才干成飞白。
  float reveal = uIntro - vOrder + (inkNoise(vec2(run * 0.05, vSeed * 13.0 + side)) - 0.5) * 0.06;
  if (reveal < 0.0) discard;
  float wet = 1.0 - smoothstep(0.0, 0.14, reveal);
  // 毛边：细枝两侧略不齐；老干的边缘大起大落，像侧锋扫出来的。
  float fine = (inkNoise(vec2(run * 0.07, vSeed * 30.0 + side)) - 0.5) * 0.5 * smoothstep(1.2, 3.0, vWide);
  float rough = (inkNoise(vec2(run * 0.028, vSeed * 30.0 + side)) - 0.5) * 0.55 + (inkNoise(vec2(run * 0.11, vSeed * 11.0 + side)) - 0.5) * 0.3;
  float body = smoothstep(1.0, mix(0.55, 0.78, vOld), across + mix(fine, rough, vOld));
  // 飞白：沿枝拉长的细丝。老干是皴笔——两侧墨重，中间大片露白。
  float streak = inkNoise(vec2(vAround * 4.0 + vSeed * 17.0, run * 0.014 + vSeed * 5.0));
  float dry = mix(smoothstep(2.0, 5.0, vWide) * 0.55, 0.62 * (1.0 - across * across * 0.8), vOld);
  float ink = mix(1.0, smoothstep(0.3, 0.5, streak), dry) * (0.82 + 0.16 * inkNoise(vec2(run * 0.02, vSeed * 3.0)));
  // 老干上积墨的深块，和靠边的苔点。
  float pool = vOld * smoothstep(0.52, 0.72, inkNoise(vec2(run * 0.018 + vSeed * 7.0, vAround * 1.4 + vSeed * 9.0)));
  float moss = vOld * smoothstep(0.8, 0.88, inkNoise(vec2(run * 0.15, vAround * 5.0 + vSeed * 3.0))) * smoothstep(0.3, 0.75, across);
  ink = max(ink, max(pool * 0.9, moss));
  ink = max(ink, wet);
  // 墨分远近：近处浓黑，远处是一抹淡灰；细梢略带赭色。
  float weight = smoothstep(0.8, 3.6, vWide);
  vec3 tone = mix(vec3(0.5, 0.4, 0.37), vec3(0.17, 0.16, 0.16), weight);
  tone = mix(tone, vec3(0.06, 0.06, 0.07), max(pool * 0.55, moss * 0.8));
  float near = mix(vNear, max(vNear, 0.7), vOld);                    // 老干再远也是重墨
  tone = mix(tone, vec3(0.1, 0.1, 0.105), vOld * 0.45);
  tone = mix(vec3(0.5, 0.47, 0.45), tone, smoothstep(0.0, 0.7, near));
  // 老干是实心的：墨干的地方不是露出纸，而是一层淡墨水色垫底，浓墨皴在上面。
  tone = mix(tone, mix(vec3(0.6, 0.58, 0.56), tone, ink), vOld);
  float a = body * mix(ink, 0.6 + 0.4 * ink, vOld) * mix(0.72, 0.97, weight) * mix(0.66, 1.0, smoothstep(0.0, 0.7, near));
  tone = mix(tone, vec3(0.05, 0.05, 0.06), wet * 0.7);
  a = max(a, body * wet * 0.92);
  if (uActive > -0.5 && vGroup > -0.5) a *= abs(vGroup - uActive) < 0.5 ? 1.15 : 0.22;   // 主干和二级枝不属于哪个方向，不跟着暗
  if (a < mix(0.03, 0.4, vOld)) discard;             // 圆管上露白的地方不占深度，否则会把后面的干挖出一块纸色
  gl_FragColor = vec4(tone, a);
}`,Se=`
attribute vec3 aColor; attribute float aGroup, aOrder;
varying vec3 vColor; varying float vGroup, vOrder;
void main() { vColor = aColor; vGroup = aGroup; vOrder = aOrder; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Ce=`
uniform float uIntro, uActive, uLight;
varying vec3 vColor; varying float vGroup, vOrder;
void main() {
  if (vOrder > uIntro) discard;
  float a = mix(0.34, 0.42, uLight);
  if (uActive > -0.5) a = abs(vGroup - uActive) < 0.5 ? 0.95 : 0.07;
  gl_FragColor = vec4(vColor, a);
}`,we=(e,t)=>{let n=new r((m[e]||m.H).bg),i=n.getHSL({}),a=i.s<.08;return t?n.setHSL(i.h,a?0:Math.min(.72,i.s*1.5+.12),a?.84:.72):n.setHSL(i.h,a?0:Math.min(.55,i.s*1.2+.06),a?.36:.42)},Te=(e,t)=>{let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),e+n},Ee=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2;function E(){try{let e=document.createElement(`canvas`);return!!(e.getContext(`webgl2`)||e.getContext(`webgl`))}catch{return!1}}function De(m,h,{groups:g,dark:_=!0,compact:v=!1,plum:y=!1,onHover:ee=()=>{},onPick:te=()=>{}}){let b=g.map(e=>e.id),x=y?ne(h,b):null,{centers:S,stars:C,spreads:E}=x||ce(h,b),De=y?v?{...se,dist:56}:se:oe,Oe=Object.fromEntries(h.map((e,t)=>[e.id,t])),ke=m.parentElement,D=new l({canvas:m,antialias:!0,alpha:!0,powerPreference:`high-performance`});D.setPixelRatio(Math.min(devicePixelRatio||1,2));let Ae=new n,O=new o(50,1,.1,400),k=new c;Ae.add(k);let je=p(`dust`),Me=Math.log(Math.max(...h.map(e=>e.count),2)),Ne=e=>.15+.36*(Math.log(Math.max(e.count,1))/Me)**2,A=[];b.forEach((e,t)=>S[e]&&E[e]&&A.push({p:S[e],size:E[e]*5.5,type:1,group:t,delay:.05+t*.06,star:-1,tint:e}));for(let e=0;e<2400;e++){let t=e%3,n=[26,48,78][t]+je()*22,r=je()*Math.PI*2,i=je()*2-1,a=Math.sqrt(1-i*i);A.push({p:[Math.cos(r)*a*n,i*n*.8,Math.sin(r)*a*n],size:.1+je()*.22+t*.08,type:2,group:-1,delay:je()*.5,star:-1,tint:null})}h.forEach((e,t)=>{let n=b.indexOf(e.group),r=x?x.delays[e.id]:.12+n*.07+p(`d`+e.id)()*.16;A.push({p:C[e.id],size:Ne(e)*5,type:0,group:n,delay:r,star:t,tint:e.group,red:+!!e.translated}),e.translated&&A.push({p:C[e.id],size:Ne(e)*3.9+.3,type:3,group:n,delay:r+.25,star:t,tint:e.group})});let j=[];x||b.forEach((e,t)=>{let n=le(h.filter(t=>t.group===e).map(e=>e.id),C);n.forEach(([r,i],a)=>j.push({a:C[r],b:C[i],group:t,tint:e,from:.2+t*.07+a/n.length*.45,to:.2+t*.07+(a+1)/n.length*.45}))});let Pe=A.length,M=(e,t)=>{let n=new Float32Array(Pe*e);return A.forEach((r,i)=>t(r,n,i*e)),new a(n,e)},N=new s;N.setAttribute(`position`,M(3,(e,t,n)=>t.set(e.p,n))),N.setAttribute(`aSize`,M(1,(e,t,n)=>t[n]=e.size)),N.setAttribute(`aType`,M(1,(e,t,n)=>t[n]=e.type)),N.setAttribute(`aGroup`,M(1,(e,t,n)=>t[n]=e.group)),N.setAttribute(`aDelay`,M(1,(e,t,n)=>t[n]=e.delay)),N.setAttribute(`aIndex`,M(1,(e,t,n)=>t[n]=e.star)),N.setAttribute(`aPhase`,M(1,(e,t,n)=>t[n]=p(n+7)())),N.setAttribute(`aFlag`,M(1,(e,t,n)=>t[n]=e.red||0)),N.setAttribute(`aColor`,new a(new Float32Array(Pe*3),3));let P={uSolid:{value:+!!x},uTime:{value:0},uScale:{value:1},uIntro:{value:0},uActive:{value:-1},uHover:{value:-1},uCharge:{value:0},uLight:{value:0},uRing:{value:new r},uInk:{value:new r},uRes:{value:new d(1,1)}},Fe=new e({vertexShader:he,fragmentShader:ge,uniforms:P,transparent:!0,depthTest:!1,depthWrite:!1}),Ie=new i(N,Fe);Ie.frustumCulled=!1,k.add(Ie);let F=new s,Le=new Float32Array(j.length*6),Re=new Float32Array(j.length*2),ze=new Float32Array(j.length*2);j.forEach((e,t)=>{Le.set(e.a,t*6),Le.set(e.b,t*6+3),Re[t*2]=Re[t*2+1]=e.group,ze[t*2]=e.from,ze[t*2+1]=e.to}),F.setAttribute(`position`,new a(Le,3)),F.setAttribute(`aGroup`,new a(Re,1)),F.setAttribute(`aOrder`,new a(ze,1)),F.setAttribute(`aColor`,new a(new Float32Array(j.length*6),3));let Be=new e({vertexShader:Se,fragmentShader:Ce,uniforms:P,transparent:!0,depthTest:!1,depthWrite:!1}),Ve=new u(F,Be);Ve.frustumCulled=!1,k.add(Ve);let I=new s,He=x?x.branches:[],Ue=He.filter(e=>!e.tube),L=Ue.reduce((e,t)=>e+t.points.length,0),We=new Float32Array(L*6),Ge=new Float32Array(L*6),Ke=new Float32Array(L*6),qe=new Float32Array(L*2),Je=new Float32Array(L*2),Ye=new Float32Array(L*2),Xe=new Float32Array(L*2),Ze=new Float32Array(L*2),Qe=new Float32Array(L*2),$e=new Float32Array(L*2),et=[],R=0;Ue.forEach((e,t)=>{let n=p(`branch`+t)(),r=e.points.length-1,i=0;e.points.forEach((t,a)=>{a&&(i+=Math.hypot(t[0]-e.points[a-1][0],t[1]-e.points[a-1][1],t[2]-e.points[a-1][2]));for(let o of[-1,1]){let s=R*2+ +(o>0);We.set(t,s*3),Ge.set(e.points[Math.max(0,a-1)],s*3),Ke.set(e.points[Math.min(r,a+1)],s*3),qe[s]=o,Je[s]=e.group,Xe[s]=n,$e[s]=e.old,Ye[s]=e.from+(e.to-e.from)*(a/r),Ze[s]=e.widths[a],Qe[s]=i}a<r&&et.push(R*2,R*2+1,R*2+2,R*2+2,R*2+1,R*2+3),R++})}),I.setAttribute(`position`,new a(We,3)),I.setAttribute(`aPrev`,new a(Ge,3)),I.setAttribute(`aNext`,new a(Ke,3)),I.setAttribute(`aSide`,new a(qe,1)),I.setAttribute(`aWide`,new a(Ze,1)),I.setAttribute(`aRun`,new a(Qe,1)),I.setAttribute(`aOld`,new a($e,1)),I.setAttribute(`aGroup`,new a(Je,1)),I.setAttribute(`aOrder`,new a(Ye,1)),I.setAttribute(`aSeed`,new a(Xe,1)),I.setIndex(et);let tt=new e({vertexShader:_e,fragmentShader:xe,uniforms:P,transparent:!0,depthTest:!1,depthWrite:!1,side:2}),nt=new t(I,tt);nt.frustumCulled=!1,nt.renderOrder=-1,k.add(nt);let rt=new s,z={position:[],normal:[],aTangent:[],aGroup:[],aOrder:[],aSeed:[],aWide:[],aRun:[],aAround:[],aOld:[]},it=[];He.filter(e=>e.tube).forEach((e,t)=>{let n=p(`bark`+t)(),r=p(`lumpy`+t),i=e.points.map(e=>new f(e[0],e[1],e[2])),a=[...e.widths],o=i[0].clone().addScaledVector(i[1].clone().sub(i[0]).normalize(),-a[0]*.0466*.6),s=i.at(-1).clone().addScaledVector(i.at(-1).clone().sub(i.at(-2)).normalize(),a.at(-1)*.0466*.6);i.unshift(o),a.unshift(a[0]*.05),i.push(s),a.push(a.at(-1)*.05);let c=i.length-1,l=z.aRun.length,u=null,d=0;i.forEach((t,o)=>{let s=i[Math.min(c,o+1)].clone().sub(i[Math.max(0,o-1)]).normalize();u?u.addScaledVector(s,-u.dot(s)):(u=new f(0,0,1).cross(s),u.lengthSq()<1e-4&&u.set(1,0,0)),u.normalize();let p=s.clone().cross(u);o&&(d+=t.distanceTo(i[o-1]));for(let i=0;i<14;i++){let f=i/14*Math.PI*2,m=u.clone().multiplyScalar(Math.cos(f)).addScaledVector(p,Math.sin(f)),h=a[o]*.0466*(.9+r()*.2);if(z.position.push(t.x+m.x*h,t.y+m.y*h,t.z+m.z*h),z.normal.push(m.x,m.y,m.z),z.aTangent.push(s.x,s.y,s.z),z.aGroup.push(e.group),z.aOrder.push(e.from+(e.to-e.from)*(Math.max(0,o-1)/c)),z.aSeed.push(n),z.aWide.push(a[Math.max(1,Math.min(c-1,o))]),z.aRun.push(d),z.aAround.push(Math.sin(f)*2),z.aOld.push(e.old),o<c){let e=l+o*14+i,t=l+o*14+(i+1)%14;it.push(e,t,e+14,e+14,t,t+14)}}})});for(let[e,t]of Object.entries(z))rt.setAttribute(e,new a(new Float32Array(t),e===`position`||e===`normal`||e===`aTangent`?3:1));rt.setIndex(it);let at=new e({vertexShader:ve,fragmentShader:xe,uniforms:P,transparent:!0,depthTest:!0,depthWrite:!0,side:0}),ot=new t(rt,at);ot.frustumCulled=!1,ot.renderOrder=-2,k.add(ot);let st=x?re(h.map((e,t)=>({p:C[e.id],size:Ne(e)*1.75+.12,red:!!e.translated,group:b.indexOf(e.group),index:t,delay:x.delays[e.id]})).filter(e=>e.p),P):null;st&&(st.mesh.renderOrder=2,k.add(st.mesh));let ct=p(`gather`),lt=[];He.forEach(e=>{let t=e.points.length-1,n=e.tube?3:2;for(let r=0;r<=t;r+=n){let n=ct()*Math.PI*2,i=4+ct()*9;lt.push({p:e.points[r],from:[Math.cos(n)*i+5,Math.sin(n)*i+4,(ct()-.5)*8],order:e.from+(e.to-e.from)*(r/Math.max(1,t)),seed:ct(),size:.45+Math.min(1.6,e.widths[r]||.4)*.16})}});let B=new s,ut=(e,t)=>{let n=new Float32Array(lt.length*e);return lt.forEach((r,i)=>n.set(t(r),i*e)),new a(n,e)};B.setAttribute(`position`,ut(3,e=>e.p)),B.setAttribute(`aFrom`,ut(3,e=>e.from)),B.setAttribute(`aOrder`,ut(1,e=>[e.order])),B.setAttribute(`aSeed`,ut(1,e=>[e.seed])),B.setAttribute(`aSize`,ut(1,e=>[e.size]));let dt=new e({vertexShader:ye,fragmentShader:be,uniforms:P,transparent:!0,depthTest:!1,depthWrite:!1}),ft=new i(B,dt);ft.frustumCulled=!1,ft.renderOrder=-1,ft.visible=lt.length>0,k.add(ft);let V=new s,pt=new Float32Array(241),mt=new Float32Array(241),ht=new Float32Array(241),gt=new Float32Array(241),_t=new Float32Array(241),vt=p(`bloom`);for(let e=0;e<w;e++){let t=vt();for(let n=0;n<T;n++){let r=e*T+n;pt[r]=e/w*Math.PI*2,mt[r]=n,ht[r]=t}}_t[240]=1,V.setAttribute(`position`,new a(new Float32Array(723),3)),V.setAttribute(`aAngle`,new a(pt,1)),V.setAttribute(`aLag`,new a(mt,1)),V.setAttribute(`aSeed`,new a(ht,1)),V.setAttribute(`aHot`,new a(gt,1)),V.setAttribute(`aFlare`,new a(_t,1)),V.setAttribute(`aColor`,new a(new Float32Array(723),3));let H={uTime:P.uTime,uScale:P.uScale,uLight:P.uLight,uCharge:P.uCharge,uCenter:{value:new f},uRadius:{value:1},uBloom:{value:0},uFade:{value:0},uFlare:{value:new r},uPetal:{value:new r}},yt=new e({vertexShader:pe,fragmentShader:me,uniforms:H,transparent:!0,depthTest:!1,depthWrite:!1}),bt=new i(V,yt);bt.frustumCulled=!1,bt.visible=!1,k.add(bt);let xt={},U={star:-1,since:0,fading:0},St=e=>{let t=fe(e.kinds),n=e.count?Math.round(e.ready/e.count*w):0,r=V.getAttribute(`aColor`);for(let e=0;e<w;e++){let i=xt[t[e]]||xt.research,a=+(Math.floor((e+1)*n/w)>Math.floor(e*n/w));for(let t=0;t<T;t++)r.setXYZ(e*T+t,i.r,i.g,i.b),gt[e*T+t]=a}let i=we(e.group,P.uLight.value<.5);r.setXYZ(240,i.r,i.g,i.b),r.needsUpdate=!0,V.getAttribute(`aHot`).needsUpdate=!0,H.uCenter.value.set(...C[e.id]),H.uRadius.value=Ne(e),H.uPetal.value.set(e.translated?`#b3261c`:`#eeb4b0`)},Ct=e=>{let t=getComputedStyle(m),n=e=>new r(t.getPropertyValue(e).trim()||`#000`);D.setClearColor(n(`--paper`),+!!e),P.uLight.value=+!e,P.uRing.value=n(`--cinnabar`),P.uInk.value=n(`--ink`),Ve.visible=e,nt.visible=!e;let i=n(`--ink-faint`),a=N.getAttribute(`aColor`);A.forEach((t,n)=>{let r=t.tint?we(t.tint,e):i;a.setXYZ(n,r.r,r.g,r.b)}),a.needsUpdate=!0;let o=F.getAttribute(`aColor`);j.forEach((t,n)=>{let r=we(t.tint,e);o.setXYZ(n*2,r.r,r.g,r.b),o.setXYZ(n*2+1,r.r,r.g,r.b)}),o.needsUpdate=!0,Fe.blending=Be.blending=yt.blending=e?2:1,Fe.needsUpdate=Be.needsUpdate=yt.needsUpdate=!0;for(let e of ue)xt[e]=n(`--kind-`+e);H.uFlare.value=e?new r(1,.97,.9):n(`--ink`),U.star>=0&&St(h[U.star])};Ct(_);let wt=document.createElement(`div`);wt.className=`sf-labels`,wt.setAttribute(`aria-hidden`,`true`),v&&(wt.style.display=`none`),ke.appendChild(wt);let Tt=(e,t)=>{let n=document.createElement(`span`);return n.className=e,n.textContent=t,wt.appendChild(n),n},Et=h.map(e=>Tt(`sf-star`,e.title)),Dt=g.map(e=>S[e.id]&&E[e.id]?Tt(`sf-group`,e.name):null),W={...De,yaw:De.yaw-.5},G={...De},K={x:-1,y:-1,inside:!1,down:!1,moved:0,lastX:0,lastY:0,spin:0},q={width:1,height:1},J=-1,Y=-1,X=-1,Z=null,Ot=!1,kt=!0,At=0,jt=0,Mt=``,Q=new f,Nt=[],$=e=>{Q.set(e[0],e[1],e[2]).applyMatrix4(k.matrixWorld);let t=O.position.z-Q.z;return Q.project(O),{x:(Q.x*.5+.5)*q.width,y:(-Q.y*.5+.5)*q.height,depth:t,behind:Q.z>1||t<.5}},Pt=(e,t)=>Ne(e)*.85*q.height/(2*Math.tan(O.fov*Math.PI/360)*t),Ft=()=>{q={width:ke.clientWidth||1,height:ke.clientHeight||1},D.setSize(q.width,q.height,!1),O.aspect=q.width/q.height,O.setViewOffset(q.width,q.height,-q.width*.06,-q.height*.03,q.width,q.height),O.updateProjectionMatrix(),P.uScale.value=D.domElement.height*.5/Math.tan(O.fov*Math.PI/360),P.uRes.value.set(q.width,q.height)},It=new ResizeObserver(Ft);It.observe(ke),Ft();let Lt=e=>{let t=Math.hypot(e[0],e[2]);return{yaw:-Math.atan2(e[0],e[2]),pitch:Math.atan2(e[1],t),reach:Math.hypot(...e)}},Rt=(e,t)=>new Promise(n=>{Z={from:{...W},to:{...e,yaw:Te(W.yaw,e.yaw)},start:performance.now(),duration:t,resolve:n}}),zt=e=>{let t=Math.min(50,e-(jt||e));if(jt=e,At||=e,P.uTime.value=(e-At)/1e3,P.uIntro.value=Math.min(1.4,(e-At)/(y?v?4200:3e3:1500)),P.uIntro.value>=1.4&&(ft.visible=!1),Z){let t=Math.min(1,(e-Z.start)/Z.duration),n=Ee(t);for(let e of[`yaw`,`pitch`,`dist`])W[e]=Z.from[e]+(Z.to[e]-Z.from[e])*n;if(Object.assign(G,W),t>=1){let e=Z.resolve;Z=null,e()}}else{K.down||(G.yaw+=K.spin*t,K.spin*=.94**(t/16),J<0&&Y<0&&X<0&&Math.abs(K.spin)<2e-5&&(G.yaw+=(v?6e-5:y?4e-5:28e-6)*t));let e=1-.86**(t/16);W.yaw+=(G.yaw-W.yaw)*e,W.pitch+=(G.pitch-W.pitch)*e,W.dist+=(G.dist-W.dist)*e}k.rotation.set(W.pitch,W.yaw,0),y&&v&&k.position.set(W.dist*.1,W.dist*.015,0),k.updateMatrixWorld(),O.position.set(0,0,W.dist),O.lookAt(0,0,0),O.updateMatrixWorld();let n=h.map(e=>$(C[e.id])),r=-1;if(K.inside&&!Z){let e=1/0;n.forEach((t,n)=>{if(t.behind)return;let i=Math.max(16,Pt(h[n],t.depth)+9),a=Math.hypot(t.x-K.x,t.y-K.y);a<i&&a-t.depth*.01<e&&(e=a-t.depth*.01,r=n)})}K.down&&K.moved>5&&(r=-1),J=r;let i=J>=0?J:Y,a=i>=0?b.indexOf(h[i].group):X;P.uHover.value=i,P.uActive.value=a,m.style.cursor=J>=0?`pointer`:K.down?`grabbing`:`grab`;let o=Z||K.down&&K.moved>5?-1:i;U.star!==o&&!U.fading&&(U.star>=0&&e-U.since>de?U.fading=e:(U.star=o,U.since=e,o>=0&&St(h[o]))),U.fading&&e-U.fading>380&&(U.fading=0,U.star=o,U.since=e,o>=0&&St(h[o]));let s=U.star>=0?e-U.since-de:-1,c=U.fading?Math.min(1,(e-U.fading)/380):0;bt.visible=s>0,P.uCharge.value=s>0?Math.min(1,s/350)*(1-c):0,H.uBloom.value=Math.max(0,(s-300)/1e3),H.uFade.value=c;let l=i>=0?n[i]:null,u=i>=0?`${i}:${Math.round(l.x)}:${Math.round(l.y)}`:``;u!==Mt&&(Mt=u,ee(i>=0?h[i]:null,l&&{x:l.x,y:l.y,r:Pt(h[i],l.depth)*(3.4+.48/Ne(h[i]))/.85+6}));let d=W.dist<21,f=h.map((e,t)=>({i:t,spot:n[t]})).filter(({i:e,spot:t})=>!t.behind&&b.indexOf(h[e].group)===a).map(({i:e,spot:t})=>{let n=Pt(h[e],t.depth)+3;return{x:t.x-n,y:t.y,w:n*2,star:e}});h.forEach((e,t)=>{let r=Et[t],o=n[t],s=b.indexOf(e.group)===a;if(!(!o.behind&&P.uIntro.value>.9&&t!==i&&(s||d&&a<0&&o.depth<W.dist+2))){r.style.opacity=0;return}let c=Pt(e,o.depth),l=(Nt[t]||=r.offsetWidth)+6,u=o.x+c+8,p=!1,m=e=>f.some(n=>n.star!==t&&Math.abs(n.y-o.y)<16&&e<n.x+n.w&&e+l>n.x);(m(u)||u+l>q.width-8)&&(u=o.x-c-8-l,p=!0),m(u)?r.style.opacity=0:(f.push({x:u,y:o.y,w:l}),r.style.opacity=s?.92:.6,r.style.transform=`translate(${Math.round(p?o.x-c-8:u)}px, ${Math.round(o.y-9)}px)${p?` translateX(-100%)`:``}`)});let p=[];(y?g.map((e,t)=>t).sort((e,t)=>(S[g[e].id]?$(S[g[e].id]).depth:0)-(S[g[t].id]?$(S[g[t].id]).depth:0)):g.map((e,t)=>t)).forEach(e=>{let t=g[e],n=Dt[e];if(!n)return;let r=S[t.id],i;if(y){let e=(E[t.id]+2.4)/(Math.hypot(r[0],r[2])||1);i=$([r[0]*(1+e),r[1]+E[t.id]*.4,r[2]*(1+e)]),i.y=Math.max(150,Math.min(q.height-70,i.y))}else i=$([r[0],r[1]+E[t.id]*.7+1.5,r[2]]);let o=a<0?Math.max(.28,Math.min(.8,1.5-i.depth/(y?44:34))):e===a?1:.14;if(y){let t={x:i.x,y:i.y,w:(n.offsetWidth||22)+14,h:(n.offsetHeight||120)+14};p.some(e=>Math.abs(e.x-t.x)<(e.w+t.w)/2&&Math.abs(e.y-t.y)<(e.h+t.h)/2)?o=+(e===a):p.push(t)}n.style.opacity=i.behind||P.uIntro.value<.6?0:o,n.style.transform=`translate(${Math.round(i.x)}px, ${Math.round(i.y)}px) translate(-50%, ${y?`-50%`:`-100%`})`}),D.render(Ae,O)},Bt=()=>{!Ot&&kt&&!document.hidden&&(Ot=!0,jt=0,D.setAnimationLoop(zt))},Vt=()=>{Ot=!1,D.setAnimationLoop(null)},Ht=()=>document.hidden?Vt():Bt();document.addEventListener(`visibilitychange`,Ht);let Ut=new IntersectionObserver(e=>{kt=e[0].isIntersecting,kt?Bt():Vt()});Ut.observe(m);let Wt=e=>{let t=m.getBoundingClientRect();K.x=e.clientX-t.left,K.y=e.clientY-t.top},Gt=e=>{e.button||Z||(Wt(e),Object.assign(K,{down:!0,moved:0,lastX:e.clientX,lastY:e.clientY,spin:0,inside:!0}),m.setPointerCapture(e.pointerId))},Kt=e=>{if(Wt(e),K.inside=!0,!K.down)return;let t=e.clientX-K.lastX,n=e.clientY-K.lastY;K.moved+=Math.abs(t)+Math.abs(n),K.lastX=e.clientX,K.lastY=e.clientY,K.moved<=5||(Y=-1,X=-1,G.yaw+=t*.0052,G.pitch=Math.max(-1.1,Math.min(1.1,G.pitch+n*.004)),K.spin=t*.0052/16)},qt=e=>{K.down&&(K.down=!1,m.hasPointerCapture(e.pointerId)&&m.releasePointerCapture(e.pointerId),K.moved<=5&&(K.spin=0,J>=0?te(h[J]):(Y=-1,X=-1)))},Jt=()=>{K.inside=!1},Yt=e=>{Z||e.deltaY>0&&G.dist>=49.5||(e.preventDefault(),G.dist=Math.max(ie,Math.min(ae,G.dist+e.deltaY*.022)))};m.addEventListener(`pointerdown`,Gt),m.addEventListener(`pointermove`,Kt),m.addEventListener(`pointerup`,qt),m.addEventListener(`pointercancel`,qt),m.addEventListener(`pointerleave`,Jt),v||m.addEventListener(`wheel`,Yt,{passive:!1}),Bt();let Xt=He.filter(e=>e.lead).map(e=>e.points[Math.floor(e.points.length*.45)]);return{roosts:Xt.length,roost(e){return Xt.length?$(Xt[(e%Xt.length+Xt.length)%Xt.length]):null},setTheme:Ct,highlightGroup(e){X=e?b.indexOf(e):-1,e&&(Y=-1)},focusGroup(e){if(!S[e]||Z)return;let t=Lt(S[e]);return Y=-1,X=b.indexOf(e),Rt({yaw:t.yaw,pitch:t.pitch+.16,dist:t.reach+13+(E[e]||3)},900)},focusStar(e){if(!C[e]||Z)return;let t=Lt(C[e]);return Y=Oe[e],X=-1,Rt({yaw:t.yaw,pitch:t.pitch+.1,dist:t.reach+11},900)},async enter(e){if(!C[e])return null;let t=Lt(C[e]);return Y=Oe[e],await Rt({yaw:t.yaw,pitch:t.pitch,dist:t.reach+4.2},1e3),$(C[e])},home(){Y=-1,X=-1,Z||Rt(De,900)},destroy(){Vt(),It.disconnect(),Ut.disconnect(),document.removeEventListener(`visibilitychange`,Ht),m.removeEventListener(`pointerdown`,Gt),m.removeEventListener(`pointermove`,Kt),m.removeEventListener(`pointerup`,qt),m.removeEventListener(`pointercancel`,qt),m.removeEventListener(`pointerleave`,Jt),m.removeEventListener(`wheel`,Yt),wt.remove(),B.dispose(),dt.dispose(),st?.dispose(),N.dispose(),F.dispose(),I.dispose(),rt.dispose(),at.dispose(),Fe.dispose(),Be.dispose(),tt.dispose(),V.dispose(),yt.dispose(),D.dispose(),D.forceContextLoss()}}}export{fe as allot,De as create,le as links,ce as place,E as supported};