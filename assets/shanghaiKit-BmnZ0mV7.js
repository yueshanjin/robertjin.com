import{I as e,at as t,bt as n,jt as r,lt as i,nt as a,ut as o,vt as s}from"./index-B-S9ksZQ.js";var c=Math.PI,l=2*c,u=[-1,1],d=`#e7dac3`,f=`#cdb89b`,p=`#a9bdc6`,m=`#ffe2ac`,h=`#212e38`,g=`#428db4`,_=`#d79a4e`,v=`#454c53`,y=`#a75c46`,b=`#eaf1ef`,x=`#763c32`;function S(e){let t=new n({vertexColors:!0,side:2,flatShading:!0,roughness:.7}),r={value:0};return e.anim.push((e,t)=>{r.value=Math.min(1,t*1.27)}),t.name=`Shanghai · stone, curtain walls, roof tiles and lanterns`,t.customProgramCacheKey=()=>`Shanghai·finishes-v2`,t.onBeforeCompile=t=>{t.uniforms.shDusk=r,t.uniforms.shWet=e.uniforms?.uRain||{value:0},t.vertexShader=`attribute vec3 bay; varying vec3 shBay,shMetres;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
shBay=bay;shMetres=position;`),t.fragmentShader=`
      varying vec3 shBay,shMetres;
      uniform float shDusk,shWet;
      float shHash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);
        return fract((q.x+q.y)*q.z);
      }
    `+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float shType=floor(shBay.z+.5);
      float shGlass=0.,shWindow=0.,shRough=.78,shAlloy=.04;
      float shSun=max(shDusk,.43*shWet);
      vec2 shUv=shBay.xy,shCell=fract(shUv);
      vec2 shPx=clamp(fwidth(shUv),vec2(.001),vec2(.49));
      float shLod=1.-smoothstep(.07,.41,max(shPx.x,shPx.y));
      vec3 shGlow=vec3(0.);
      if(shType==1.||shType==2.||shType==6.){
        bool wall=shType==2.,timber=shType==6.;
        vec2 margin=wall?vec2(.296,.335):timber?vec2(.421,.39):vec2(.472,.421);
        vec2 edge=1.-smoothstep(margin-.53*shPx,margin+.53*shPx,abs(shCell-.5));
        float pane=mix(4.*margin.x*margin.y,edge.x*edge.y,shLod);
        vec2 room=floor(shUv);
        float occ=shHash(vec2(floor(room.x/3.),room.y));
        float rnd=shHash(room);
        float blind=step(.79,rnd)*smoothstep(.41,.45,shCell.y)*shLod;
        vec3 lightTint=mix(vec3(1.23,.65,.27),vec3(.57,.85,1.),smoothstep(.74,.82,occ));
        shWindow=mix(.28,smoothstep(.64,.71,occ+.08*rnd),max(.55,shLod));
        if(timber){
          lightTint=vec3(1.34,.51,.11);shWindow=.26+.71*rnd;
        }
        vec3 paneColor=wall?vec3(.105,.164,.205):timber?vec3(.24,.14,.079):diffuseColor.rgb;
        float drop=1.-.23*shLod*smoothstep(.63,.92,shCell.y);
        vec3 mullion=wall||timber?diffuseColor.rgb:mix(vec3(.057,.115,.17),vec3(.47,.6,.67),edge.y);
        diffuseColor.rgb=mix(mullion,paneColor*drop*(.82+.27*occ)+blind*.085,pane);
        shGlass=pane*(wall?.46:timber?.15:1.);
        shGlow+=lightTint*shWindow*shSun*pane*(timber?.56:wall?.72:.34);
        if(!wall&&!timber){
          // Floor spandrels are still legible after the vertical fins
          // become sub-pixel. Fade the two frequencies independently.
          float lineY=1.-smoothstep(.105,.295,abs(shCell.y-.5));
          float stripes=1.-smoothstep(.41,1.61,fwidth(shUv.y));
          float vents=1.-smoothstep(.05,.128,abs(fract(shMetres.y/36.)-.065));
          float shear=sin(shUv.x*.34+floor(shUv.y/8.)*.18);
          float angleLight=.5+.5*cos(shUv.x*.147+shMetres.y*.024);
          diffuseColor.rgb*=mix(1.,.63+.51*lineY,stripes)*(1.-.29*vents)*(.97+.078*shear);
          diffuseColor.rgb+=vec3(.012,.043,.069)*angleLight;
          shGlow+=vec3(.24,.58,.82)*max(0.,.28*vents)*shSun*shSun;
        }
        if(wall)shGlow+=vec3(.68,.30,.068)*(1.-pane)*(.24+.16*shCell.y)*shDusk;
      } else if(shType==3.){
        shGlow+=diffuseColor.rgb*(.14+shSun*shSun*2.89);
      } else if(shType==4.){
        shGlow+=diffuseColor.rgb*vec3(1.,.64,.35)*(.04+.65*shDusk);
      } else if(shType==5.||shType==9.){
        shGlass=shType==9.?.53:.79;
        if(shType==9.)shGlow+=vec3(.88,.08,.31)*shDusk*(.45+.32*sin(shMetres.y*1.17));
      } else if(shType==7.||shType==8.||shType==13.){
        vec2 p=shMetres.xz;
        float wear=shHash(floor(p/7.));
        float nearSh=1.-smoothstep(.09,1.44,length(fwidth(p)));
        float fleck=shHash(floor(p*14.));
        float wet=shWet*smoothstep(-.82,.9,.61*wear+sin(p.x*.21)*sin(p.y*.36));
        diffuseColor.rgb*=(1.-.36*wet)*(1.+nearSh*((fleck-.5)*.39+(wear-.5)*.073));
        shRough=shType==8.?.09:mix(.82,.19,wet);
        if(shType==8.)shGlass=.58;
        if(shType==13.){
          vec2 key=shUv;
          key.x+=.5*mod(floor(key.y),2.);
          float randomSlab=shHash(floor(key));
          float strike=min(fract(key.x),fract(key.y));
          float joint=smoothstep(.002,.021,strike);
          diffuseColor.rgb*=mix(.98,(.9+.15*randomSlab)*(.71+.29*joint),shLod);
        }
      } else if(shType==14.){
        // Dressed granite. Courses use the wall's physical UVs, staggered
        // on alternate rows. At distance only the block tint survives.
        vec2 key=shUv+vec2(.5*mod(floor(shUv.y),2.),0.);
        vec2 mortar=min(fract(key),1.-fract(key));
        vec2 edge=smoothstep(vec2(.006,.014),vec2(.019,.047)+shPx*.38,mortar);
        float joint=1.-min(edge.x,edge.y);
        float variation=shHash(floor(key))-.5;
        float grain=shHash(floor(shUv*vec2(66.,32.)))-.5;
        float wet=shWet*(.47+.33*variation+.35*(1.-smoothstep(9.,14.,shMetres.y)));
        diffuseColor.rgb*=1.+(.105*variation-.37*joint)*shLod-.305*wet;
        diffuseColor.rgb+=.041*grain*(1.-smoothstep(.016,.086,length(shPx)));
        shRough=.86-.47*wet;
        float wash=.18+.084*sin(2.4*shUv.x+.27*shUv.y);
        shGlow+=diffuseColor.rgb*vec3(.97,.63,.27)*shDusk*wash;
      } else if(shType==15.){
        // Recessed windows under the portico. A warm interior emerges as
        // reflected sky falls away, with a darker recess under the lintel.
        shGlass=.69;
        float fall=1.-.41*smoothstep(.68,1.,shUv.y);
        diffuseColor.rgb*=fall;
        shGlow+=vec3(.86,.48,.19)*shSun*fall*(.56+.22*shUv.x);
      } else if(shType==10.){
        float rib=.73+.25*cos(shCell.x*6.283);
        diffuseColor.rgb*=mix(.8,rib*(.68+.32*shCell.y),shLod);
        shGlow+=diffuseColor.rgb*shDusk*.21;
        shRough=.38;
      } else if(shType==11.){
        vec2 joint=vec2((shMetres.x+shMetres.z)/.345,shMetres.y/.141);
        joint.x+=.5*mod(floor(joint.y),2.);
        float rowTone=shHash(floor(joint));
        float bricks=smoothstep(.025,.079,fract(joint.x))*smoothstep(.039,.104,fract(joint.y));
        float nearSh=1.-smoothstep(.24,1.35,length(fwidth(shMetres.xy))/.19);
        diffuseColor.rgb*=.85+.25*rowTone;
        diffuseColor.rgb+=vec3(.15,.092,.075)*(1.-bricks)*nearSh;
        shGlow+=diffuseColor.rgb*vec3(.61,.27,.12)*shDusk*(.68+.3*cos(.59*shMetres.y));
      } else if(shType==12.){
        shGlow+=mix(diffuseColor.rgb,vec3(1.,.53,.16),.34)*shSun*1.72;
        shGlass=.3;
      }
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(shRough,.18,shGlass);
    `).replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      metalnessFactor=mix(shAlloy,.44,shGlass);
    `).replace(`#include <emissivemap_fragment>`,`
      #include <emissivemap_fragment>
      vec3 shRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float shSky=smoothstep(-.47,.27,shRay.y+.001*shMetres.y);
      vec3 shBounce=mix(vec3(.024,.08,.15),vec3(.21,.62,.99),shSky);
      float shHigh=smoothstep(0.,251.,shMetres.y);
      float shHaze=sin(18.*shRay.x+8.*shRay.z+13.*shRay.y);
      float shReflect=smoothstep(.22,.98,shHaze)*smoothstep(-.12,.21,shRay.y);
      shBounce=shBounce*(.53+.47*shHigh)+vec3(.082,.11,.14)*shReflect;
      if(shType==8.)shBounce*=vec3(.19,.42,.32);
      if(shType==9.)shBounce*=vec3(1.1,.27,.43);
      totalEmissiveRadiance+=shGlow+shBounce*shGlass*(.32-.24*shDusk-.064*shWet);
    `)},t}function C(n,u,d){let f=S(u),p=new Map,m=u.quality?.high!==!1;return{site:(e,n,r,i=0,a)=>{let[o,s]=d.xy(n,r);p.has(e)||p.set(e,{x:o,z:s,b:{},trees:[]});let f=p.get(e),h=i*c/180,g=Math.cos(h),_=Math.sin(h),v=a??Math.max(.8,d.ground(o,s))*10,y=(e,t)=>d.ground(o+.1*(e*g-t*_),s+.1*(e*_+t*g))*10-v,b=([e,t,n])=>[10*(o-f.x)+e*g-n*_,v+t,10*(s-f.z)+e*_+n*g],x=(e,t,n,r,i=3,a=y(e,t))=>{f.trees.push([o+.1*(e*g-t*_),(v+a)*.1,s+.1*(e*_+t*g),r*.1,n*.1,i])},S=([e,t,n],r=5,i=0xffdb92,a=14,c=1.9,l=0,d=0)=>{u.lighting?.lamp(o+.1*(e*g-n*_),(v+t)*.1,s+.1*(e*_+n*g),{color:i,height:r*.1,range:a*.1,power:c,dx:.1*(l*g-d*_),dz:.1*(l*_+d*g)})},C=`ornament`,w=e=>{let t=C;C=`walls`,e(),C=t},T=new t,E=(e,t,n=0,r)=>{let i=n===7?`drive`:C,a=f.b[i]??={xyz:[],color:[],bay:[],idx:[]},o=a.xyz.length/3;T.set(t);for(let t=0;t<e.length;t++)a.xyz.push(...b(e[t])),a.color.push(T.r,T.g,T.b),a.bay.push(r?r[t][0]:0,r?r[t][1]:0,n),t>1&&a.idx.push(o,o+t-1,o+t)},D=(e,t,n,r=0,i=0,a=4,o=0)=>{let s=0;for(let c=0;c<e.length;c++){let l=(c+1)%e.length,u=e[c],d=e[l],f=t[l],p=t[c],m;if(i){let e=Math.hypot(u[0]-d[0],u[2]-d[2]),t=s+Math.max(1,Math.round(e/i));m=[[s,(u[1]-o)/a],[t,(d[1]-o)/a],[t,(f[1]-o)/a],[s,(p[1]-o)/a]],s=t}E([u,d,f,p],n,r,m)}},O=(e,t,n,r,i=0,a=0,o=4,s=r)=>{let c=e.map(([e,n])=>[e,t,n]),l=e.map(([e,r])=>[e,t+n,r]);D(c,l,r,i,a,n/Math.max(1,Math.round(n/o)),t),E(l,s,a?0:i)},k=(e,t,n,r,i,a,o,s=0,c=0,l=4,u=o)=>{let d=e-r/2,f=e+r/2,p=n+a/2,m=n-a/2;O([[d,p],[f,p],[f,m],[d,m]],t,i,o,s,c,l,u)},A=(e,t,n,r,i=0,a=0)=>{let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=Math.hypot(o,c),u=Math.hypot(l,s);if(u<1e-4)return;let d=l?c/l:1,f=l?-o/l:0,p=s*f/u,m=l/u,h=-s*d/u,g=(e,t,n)=>[e[0]+d*t+p*n,e[1]+m*n,e[2]+f*t+h*n],_=n*.5,v=a*.5;if(!a)E([g(e,_,0),g(t,_,0),g(t,-_,0),g(e,-_,0)],r,i),E([g(e,0,_),g(t,0,_),g(t,0,-_),g(e,0,-_)],r,i);else{let a=e=>[g(e,-_,-v),g(e,_,-v),g(e,_,v),g(e,-_,v)],o=a(e),s=a(t);D(o,s,r,i),n>1&&(E(o,r,i),E(s,r,i))}},j=(e,t,n,r,i=12,a=r,o=0)=>Array.from({length:i},(s,c)=>[e+r*Math.cos(o+c*l/i),t,n+a*Math.sin(o+c*l/i)]);return{high:m,base:v,floor:y,light:S,face:E,join:D,ring:j,rod:A,box:k,prism:O,drum:(e,t,n,r,i,a,o,s=0,c=12,l=1,u=0,d=4,f=0)=>{let p=j(e,t+a,n,i,c,i*l,f);D(j(e,t,n,r,c,r*l,f),p,o,s,u,d),E(p,o,u?0:s)},bulb:(e,t,n,r,i,a=0,o=10,s=1)=>{let l=Math.max(4,Math.round(o*.5)),u;for(let d=0;d<=l;d++){let f=c*(d/l-.5),p=j(e,t+r*s*Math.sin(f),n,Math.max(.005,r*Math.cos(f)),o);u&&D(u,p,i,a),u=p}},solid:w,tree:x,plaza:(e,t,n,r,i,a=.126)=>{let o=Math.ceil(n/8),s=Math.ceil(r/8);for(let c=0;c<o;c++)for(let l=0;l<s;l++){let u=(i,c)=>{let l=e+n*(i/o-.5),u=t+r*(c/s-.5);return[l,y(l,u)+a,u]},d=[u(c,l),u(c+1,l),u(c+1,l+1),u(c,l+1)];E(d,i,13,d.map(([e,,t])=>[e/1.2,t/.62]))}}}},finishAll:()=>{for(let[t,{x:c,z:l,b:d,trees:h}]of p){if(h.length&&u.islandTreeMaterial){let r=e(h,m);r.name=t+` · trees`,r.material=u.islandTreeMaterial,r.customDepthMaterial=u.islandTreeDepth,r.castShadow=m,n.add(r)}let p=new o;p.name=t,p.position.set(c,0,l),p.scale.setScalar(.1);for(let[e,n]of Object.entries(d)){let o=new a;o.setAttribute(`position`,new i(n.xyz,3)),o.setAttribute(`bay`,new i(n.bay,3)),o.setAttribute(`color`,new r(n.color.map(e=>Math.round(255*e)),3,!0)),o.setIndex(n.idx),o.computeVertexNormals();let c=new s(o,f);c.name=t+` · `+e,e===`walls`&&(c.userData.colliders=[]),e===`drive`&&(c.userData.drive=!0),c.castShadow=e!==`ornament`||m,c.receiveShadow=!0,p.add(c)}n.add(p)}p.clear()}}}export{m as a,f as c,v as d,p as f,C as h,g as i,h as l,x as m,l as n,_ as o,b as p,y as r,d as s,c as t,u};