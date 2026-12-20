const $=id=>document.getElementById(id);

const W={
  akm:{n:'AKM',d:34,hm:1.55,r:.095,m:30,rl:2.1,sp:.012,rc:.015,auto:1,s:[80,68,60]},
  m4:{n:'M4A1',d:28,hm:1.78,r:.08,m:30,rl:1.9,sp:.008,rc:.009,auto:1,s:[65,78,84]},
  scar:{n:'SCAR-L',d:31,hm:1.68,r:.09,m:30,rl:2.0,sp:.009,rc:.012,auto:1,s:[74,73,82]},
  famas:{n:'FAMAS',d:27,hm:1.75,r:.068,m:25,rl:1.8,sp:.011,rc:.011,auto:1,s:[62,88,76]},
  vector:{n:'VECTOR',d:19,hm:1.72,r:.052,m:35,rl:1.5,sp:.018,rc:.005,auto:1,s:[42,100,66]},
  mp5:{n:'MP5',d:21,hm:1.68,r:.06,m:32,rl:1.6,sp:.014,rc:.005,auto:1,s:[45,98,64]},
  deagle:{n:'DEAGLE',d:52,hm:1.82,r:.26,m:7,rl:1.4,sp:.006,rc:.03,auto:0,s:[85,60,88]},
  awm:{n:'AWM',d:96,hm:2.65,r:1.15,m:5,rl:2.5,sp:.0005,rc:.045,auto:0,scope:1,s:[100,14,100]},
  s12:{n:'S12K',d:14,hm:2.25,r:.34,m:8,rl:2.4,sp:.048,rc:.038,auto:0,p:10,s:[90,34,28]}
};
const GUN_ORDER=['vector','mp5','famas','s12','scar','akm','m4','deagle','awm'];

const CLASSES={
  triggerman:{n:'Triggerman',d:'100 HP • سرعة متوازنة',hp:100,spd:1.0,gun:'akm',color:0x2b4b59},
  hunter:{n:'Hunter',d:'75 HP • سريع جداً (سنايبر)',hp:75,spd:1.18,gun:'awm',color:0x3b5c47},
  runngun:{n:'Run N Gun',d:'90 HP • رش سريع جداً',hp:90,spd:1.22,gun:'vector',color:0x256380},
  spray:{n:'Spray N Pray',d:'130 HP • درع ثقيل',hp:130,spd:.88,gun:'scar',color:0x6b4b2a},
  vince:{n:'Vince',d:'110 HP • شوتجن قريب',hp:110,spd:1.04,gun:'s12',color:0x7a3326},
  detective:{n:'Detective',d:'100 HP • دقة عالية',hp:100,spd:1.03,gun:'deagle',color:0x4b436e}
};

const MAPS={
  burg:{n:'Burg',d:'مدينة وطرق',ground:0x6f824e,road:0x35393e,fog:0xd4e2ec,skyTop:[.20,.50,.90],skyBot:[.88,.93,.98],wall:'#b8afa0',accent:0xf5c342},
  sandstorm:{n:'Sandstorm',d:'صحراء وحاويات',ground:0xc7a36c,road:0x66543d,fog:0xe8d4b2,skyTop:[.30,.54,.78],skyBot:[.96,.87,.72],wall:'#cfa26a',accent:0xff9b42},
  frostbite:{n:'Frostbite',d:'ثلج ومخابئ',ground:0xd4e5f0,road:0x5e7282,fog:0xc6dced,skyTop:[.20,.44,.72],skyBot:[.88,.95,1.0],wall:'#94b3c9',accent:0x6be4ff}
};

const MODES={tdm:{n:'TDM 5v5',d:'فريق ضد فريق لـ 30',goal:30},ffa:{n:'الكل ضد الكل',d:'بدون فرق لـ 20',goal:20},gg:{n:'Gun Game',d:'تغيير سلاح كل قتل',goal:9}};
const SCOPES={
  iron:{n:'بدون',d:'عادي',fov:62,mode:'none',rad:0},red:{n:'Red Dot',d:'نقطة حمراء',fov:55,mode:'red',rad:0},
  holo:{n:'Holo',d:'دائرة هولو',fov:52,mode:'holo',rad:0},x2:{n:'2x',d:'تكبير خفيف',fov:48,mode:'opt',lbl:'2x',rad:21},
  x3:{n:'3x',d:'متوسط خفيف',fov:38,mode:'opt',lbl:'3x',rad:24},x4:{n:'4x',d:'متوسط بعيد',fov:29,mode:'opt',lbl:'4x',rad:26},
  x6:{n:'6x',d:'سنايبر',fov:20,mode:'opt',lbl:'6x',rad:28}
};
const SCOPE_KEYS=['iron','red','holo','x2','x3','x4','x6'];
const D={easy:{n:'سهل',hp:70,acc:.12,rx:1.1,dm:2.5,sp:3.6,en:4},med:{n:'متوسط',hp:100,acc:.3,rx:.6,dm:4,sp:4.3,en:5},hard:{n:'صعب',hp:110,acc:.58,rx:.3,dm:5.5,sp:5.1,en:5},ext:{n:'إكستريم',hp:140,acc:.88,rx:.1,dm:7,sp:6.0,en:6}};

const TOUCH_KEYS=['stick','fire','aim','reload','crouch','slideJump','peekL','peekR','nade'];
const TOUCH_LABELS={stick:'التحرك',fire:'إطلاق النار',aim:'الأيم',reload:'التعمير',crouch:'كراوتش',slideJump:'قفز / Slide-Hop',peekL:'بيك يسار',peekR:'بيك يمين',nade:'قنبلة'};
const DEFAULT_TOUCH_LAYOUT={
  stick:{x:16,y:76,scale:1,opacity:.75,hidden:false},fire:{x:86,y:74,scale:1.05,opacity:.88,hidden:false},
  aim:{x:73,y:82,scale:.95,opacity:.82,hidden:false},reload:{x:89,y:54,scale:.85,opacity:.75,hidden:false},
  crouch:{x:61,y:88,scale:.85,opacity:.75,hidden:false},slideJump:{x:74,y:62,scale:.92,opacity:.84,hidden:false},
  peekL:{x:28,y:44,scale:.85,opacity:.72,hidden:false},peekR:{x:72,y:44,scale:.85,opacity:.72,hidden:false},
  nade:{x:89,y:38,scale:.82,opacity:.72,hidden:false}
};
const DEFAULT_SETTINGS={
  sensGen:1,sensAds:.75,sensX2:.65,sensX3:.55,sensX4:.45,sensX6:.35,
  volMaster:.8,volGun:.9,volSteps:.6,volHit:.75,volAmb:.7,
  peekMode:'hold',crouchMode:'toggle',touchEnabled:'auto',touchOpacity:.72,touchScaleAll:1,
  touchLayout:structuredClone(DEFAULT_TOUCH_LAYOUT),
  binds:{fwd:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',reload:'KeyR',jump:'Space',sprint:'ShiftLeft',crouch:'KeyC',peekL:'KeyQ',peekR:'KeyE',nade:'KeyG'}
};
const BIND_LABELS={fwd:'تقدم',back:'رجوع',left:'يسار',right:'يمين',reload:'تعمير',jump:'قفز',sprint:'جري / Slide-Hop',crouch:'كراوتش / زحلقة',peekL:'بيك يسار',peekR:'بيك يمين',nade:'قنبلة'};
const STORAGE_KEY='balaq_aldakror_settings_v1';
function loadSettings(){
  try{
    const raw=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
    if(!raw)return structuredClone(DEFAULT_SETTINGS);
    return {...structuredClone(DEFAULT_SETTINGS),...raw,binds:{...DEFAULT_SETTINGS.binds,...(raw.binds||{})},touchLayout:{...structuredClone(DEFAULT_TOUCH_LAYOUT),...(raw.touchLayout||{})}};
  }catch{return structuredClone(DEFAULT_SETTINGS)}
}
let settings=loadSettings();
function saveSettings(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(settings))}catch{}}

let modeKey='tdm',mapKey='burg',classKey='triggerman',wk='akm',dk='med',sk='x2',cur,cfg,ggIdx=0;
const SL=['الضرر','السرعة','الدقة'];
$('mg').innerHTML=Object.keys(MODES).map(k=>`<button class="md" data-m="${k}">${MODES[k].n}<small>${MODES[k].d}</small></button>`).join('');
$('mapg').innerHTML=Object.keys(MAPS).map(k=>`<button class="mp" data-map="${k}">${MAPS[k].n}<small>${MAPS[k].d}</small></button>`).join('');
$('cg').innerHTML=Object.keys(CLASSES).map(k=>`<button class="cl" data-c="${k}">${CLASSES[k].n}<small>${CLASSES[k].d}</small></button>`).join('');
$('wg').innerHTML=Object.keys(W).map(k=>`<button class="card" data-w="${k}"><b>${W[k].n}</b>${W[k].s.map((v,i)=>`<div class="bar">${SL[i]}<i><u style="width:${v}%"></u></i></div>`).join('')}</button>`).join('');
$('sg').innerHTML=SCOPE_KEYS.map(k=>`<button class="sc" data-s="${k}">${SCOPES[k].n}<small>${SCOPES[k].d}</small></button>`).join('');
$('dg').innerHTML=Object.keys(D).map(k=>`<button class="df" data-d="${k}">${D[k].n}</button>`).join('');

function sel(){
  document.querySelectorAll('[data-m]').forEach(e=>e.classList.toggle('on',e.dataset.m===modeKey));
  document.querySelectorAll('[data-map]').forEach(e=>e.classList.toggle('on',e.dataset.map===mapKey));
  document.querySelectorAll('[data-c]').forEach(e=>e.classList.toggle('on',e.dataset.c===classKey));
  document.querySelectorAll('[data-w]').forEach(e=>e.classList.toggle('on',e.dataset.w===wk));
  document.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('on',e.dataset.s===sk));
  document.querySelectorAll('[data-d]').forEach(e=>e.classList.toggle('on',e.dataset.d===dk));
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-m],[data-map],[data-c],[data-w],[data-s],[data-d]');if(!b)return;
  if(b.dataset.m)modeKey=b.dataset.m;else if(b.dataset.map){mapKey=b.dataset.map;buildMap(mapKey)}
  else if(b.dataset.c){classKey=b.dataset.c;wk=CLASSES[classKey].gun}else if(b.dataset.w)wk=b.dataset.w;
  else if(b.dataset.s)sk=b.dataset.s;else dk=b.dataset.d;sel();
});sel();

const V=THREE.Vector3,sc=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(78,innerWidth/innerHeight,.05,600);cam.rotation.order='YXZ';sc.add(cam);
const ren=new THREE.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(innerWidth,innerHeight);
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.08;
document.body.prepend(ren.domElement);

sc.add(new THREE.HemisphereLight(0xf2f7ff,0x766e5a,.95));
const sun=new THREE.DirectionalLight(0xfff1d0,1.25);sun.position.set(40,65,25);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
const shc=sun.shadow.camera;shc.left=shc.bottom=-65;shc.right=shc.top=65;shc.near=1;shc.far=240;sun.shadow.bias=-.0004;sc.add(sun,sun.target);
const rim=new THREE.DirectionalLight(0x9bc4ff,.42);rim.position.set(-45,28,-35);sc.add(rim);

const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{top:{value:new THREE.Color(.20,.50,.90)},bot:{value:new THREE.Color(.88,.93,.98)}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,bot;varying float h;void main(){gl_FragColor=vec4(mix(bot,top,clamp(h*1.55,0.,1.)),1.);}'});
cam.add(new THREE.Mesh(new THREE.SphereGeometry(400,20,12),skyMat));
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight)});

let sd=7;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const walls=[],AB=[],mapGroup=new THREE.Group();sc.add(mapGroup);
const free=(x,z,r)=>AB.every(b=>x+r<b.x0||x-r>b.x1||z+r<b.z0||z-r>b.z1);
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.78,metalness:.06});

function mkBrickTex(base,line){
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,256,256);
  for(let i=0;i<1600;i++){x.fillStyle=R()<.5?'rgba(0,0,0,.06)':'rgba(255,255,255,.06)';x.fillRect(R()*256,R()*256,4,4)}
  x.strokeStyle=line;x.lineWidth=3;
  for(let y=0;y<256;y+=32){x.beginPath();x.moveTo(0,y);x.lineTo(256,y);x.stroke();const o=(y/32)%2?32:0;for(let px=o;px<256;px+=64){x.beginPath();x.moveTo(px,y);x.lineTo(px,y+32);x.stroke()}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,1);return t;
}
function mkCrateTex(){
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#9b6b3e';x.fillRect(0,0,256,256);
  x.strokeStyle='#4e3218';x.lineWidth=14;x.strokeRect(7,7,242,242);x.lineWidth=10;x.beginPath();x.moveTo(10,10);x.lineTo(246,246);x.moveTo(246,10);x.lineTo(10,246);x.stroke();
  return new THREE.CanvasTexture(c);
}
function addBox(x,z,w,d,h,m){
  const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof m==='number'?mat(m):m);
  o.position.set(x,h/2,z);o.castShadow=o.receiveShadow=true;mapGroup.add(o);
  walls.push(o);AB.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0:0,y1:h});
}
function buildMap(key){
  sd=key==='burg'?7:key==='sandstorm'?19:43;walls.length=0;AB.length=0;
  while(mapGroup.children.length)mapGroup.remove(mapGroup.children[0]);
  const cfgM=MAPS[key];sc.fog=new THREE.Fog(cfgM.fog,80,295);skyMat.uniforms.top.value.setRGB(...cfgM.skyTop);skyMat.uniforms.bot.value.setRGB(...cfgM.skyBot);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(240,240),new THREE.MeshStandardMaterial({color:cfgM.ground,roughness:.92}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;mapGroup.add(fl);
  const r1=new THREE.Mesh(new THREE.PlaneGeometry(10,236),mat(cfgM.road));r1.rotation.x=-Math.PI/2;r1.position.y=.015;mapGroup.add(r1);
  const r2=new THREE.Mesh(new THREE.PlaneGeometry(236,10),mat(cfgM.road));r2.rotation.x=-Math.PI/2;r2.position.y=.015;mapGroup.add(r2);
  [[108,0x35a7b8],[-108,0xe0502f]].forEach(([z,c])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(110,16),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.24}));m.rotation.x=-Math.PI/2;m.position.set(0,.03,z);mapGroup.add(m)});
  const wallMat=new THREE.MeshStandardMaterial({map:mkBrickTex(cfgM.wall,'#4a463f'),roughness:.76});
  const crateMat=new THREE.MeshStandardMaterial({map:mkCrateTex(),roughness:.72});
  [[0,-120,240,1],[0,120,240,1],[-120,0,1,240],[120,0,1,240]].forEach(a=>addBox(a[0],a[1],a[2],a[3],8,wallMat));
  const layouts=[[-60,-50,16,12],[50,-60,14,14],[0,-72,20,10],[-85,-10,12,16],[80,-15,14,12],[-30,15,12,10],[35,16,16,12],[-70,55,14,12],[65,60,16,14],[0,75,18,10]];
  layouts.forEach(([x,z,w,d],i)=>{const t=.55,g=3.8,s=(w-g)/2,h=4.2+i%3*.6;addBox(x-w/2+s/2,z-d/2,s,t,h,wallMat);addBox(x+w/2-s/2,z-d/2,s,t,h,wallMat);addBox(x-w/2+s/2,z+d/2,s,t,h,wallMat);addBox(x+w/2-s/2,z+d/2,s,t,h,wallMat);addBox(x-w/2,z,t,d,h,wallMat);addBox(x+w/2,z,t,d,h,wallMat);addBox(x,z,2.4,2.4,1.6,crateMat)});
  for(let i=0,n=0;n<30&&i<300;i++){const x=(R()-.5)*205,z=(R()-.5)*190,s=1.8+R()*1.2;if(Math.abs(x)>9&&Math.abs(z)>9&&free(x,z,s)){addBox(x,z,s,s,1.5+R()*1.1,n%3===0?wallMat:crateMat);n++}}
}
buildMap(mapKey);

function col(p,r){for(const b of AB){const qx=Math.max(b.x0,Math.min(p.x,b.x1)),qz=Math.max(b.z0,Math.min(p.z,b.z1));let dx=p.x-qx,dz=p.z-qz,d=dx*dx+dz*dz;if(d<r*r){if(d>1e-6){d=Math.sqrt(d);p.x=qx+dx/d*r;p.z=qz+dz/d*r}else p.x+=r}}p.x=Math.max(-118.5,Math.min(118.5,p.x));p.z=Math.max(-118.5,Math.min(118.5,p.z))}
function getSupportHeight(x,z,curY=0,radius=.42){let sup=0;for(const b of AB)if(x+radius>b.x0&&x-radius<b.x1&&z+radius>b.z0&&z-radius<b.z1){const top=b.y1??1.6;if(top<=3.6&&curY>=top-1.15)sup=Math.max(sup,top)}return sup}
const rc=new THREE.Raycaster(),dv=new V();
const los=(a,b)=>{dv.subVectors(b,a);const d=dv.length();dv.normalize();rc.set(a,dv);rc.far=d;return rc.intersectObjects(walls,false).length===0};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*Math.min(1,k);

const P={team:0,alive:true,hp:100,maxHp:100,pos:new V(),vel:new V(),vy:0,wasAir:false,k:0,d:0,streak:0,name:'أنت',ammo:0,rl:0,rs:0,mv:false,eh:1.7,cr:false,crouchToggle:false,sr:false,sliding:false,slideTimer:0,peek:0,peekTarget:0,peekToggle:0,nades:3,regenDelay:0,regenActive:false,stepDist:0};
const bots=[],ents=[P],nades=[],fx=[],bursts=[],decals=[],NM=['سيف','كريم','يوسف','مازن','هشام','طارق','عمر','زياد','حسام','ماجد'];

function mkBot(team,i){
  const g=new THREE.Group(),b={g,team,pos:g.position,alive:false,hp:100,yaw:0,tgt:null,react:0,cd:0,sh:0,bn:4,ts:0,sd:1,wp:null,wt:0,rs:0,k:0,d:0,mv:false,vis:false,name:NM[(team*5+i)%NM.length],ms:[],lg:[],ph:0,acc:0,lastSeenPos:null,lastSeenVel:new V(),memoryT:0,flankDir:Math.random()<.5?-1:1,coverPos:null,coverT:0,nadeCd:rnd(14,22),strafeSwitch:rnd(.4,1.1),peekSide:0,peekTarget:0,peekAmt:0,combatPhase:'peek',phaseTimer:rnd(.4,1.1),heardPos:null,heardT:0,flankSide:Math.random()<.5?-1:1,hearCd:0};
  const add=(p,geo,m,x,y,z,h)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.userData={bot:b,head:h};o.castShadow=true;p.add(o);b.ms.push(o);return o},B=THREE.BoxGeometry;
  add(g,new B(.5,.62,.28),mat(team?0x2b3036:CLASSES[classKey].color),0,1.15,0);add(g,new B(.34,.34,.34),mat(0x1f2428),0,1.64,0,true);
  [-.13,.13].forEach(x=>{const p=new THREE.Group();p.position.set(x,.78,0);g.add(p);add(p,new B(.2,.78,.22),mat(0x1b1e21),0,-.39,0);b.lg.push(p)});
  sc.add(g);bots.push(b);ents.push(b);return b;
}
function spawn(b){b.alive=true;b.hp=b.team?cfg.hp:100;b.g.visible=true;b.pos.set(rnd(-55,55),0,modeKey==='ffa'?rnd(-85,85):(b.team?-108:108));b.tgt=null;b.react=0;b.memoryT=0;b.heardT=0;b.nadeCd=rnd(15,24)}
const eye=e=>e===P?cam.position:new V(e.pos.x+Math.cos(e.yaw)*(e.peekAmt||0)*.34,e.pos.y+1.55,e.pos.z-Math.sin(e.yaw)*(e.peekAmt||0)*.34);
const aimPt=e=>e===P?new V(e.pos.x,e.pos.y+(e.cr?.75:1.3),e.pos.z):new V(e.pos.x+Math.cos(e.yaw)*(e.peekAmt||0)*.3,e.pos.y+1.2,e.pos.z-Math.sin(e.yaw)*(e.peekAmt||0)*.3);

let ac,nb;
const effVol=cat=>(settings.volMaster??.8)*(cat==='gun'?settings.volGun:cat==='hit'?settings.volHit:settings.volAmb);
function snd(v,f,cat='amb'){if(!ac||v<.015)return;const vol=v*effVol(cat);if(vol<.01)return;const s=ac.createBufferSource();s.buffer=nb;const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=f;const g=ac.createGain();g.gain.setValueAtTime(vol,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.14);s.connect(l);l.connect(g);g.connect(ac.destination);s.start()}
function playWeaponShot(gunKey,distAtten=1,isPlayer=false){if(!ac||distAtten<=.01)return;const vol=(isPlayer?.85:distAtten*.65)*effVol('gun');if(vol<.01)return;const o=ac.createOscillator();o.type='triangle';o.frequency.setValueAtTime(gunKey==='awm'?85:180,ac.currentTime);o.frequency.exponentialRampToValueAtTime(28,ac.currentTime+.18);const g=ac.createGain();g.gain.setValueAtTime(vol,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.19);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.2)}
const tracer=(a,b,c)=>{const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:.9}));sc.add(l);fx.push({o:l,t:.055})};
const boomFx=pos=>{const sph=new THREE.Mesh(new THREE.SphereGeometry(1,14,12),new THREE.MeshBasicMaterial({color:0xff9a2e,transparent:true,opacity:.85}));sph.position.copy(pos);sc.add(sph);fx.push({o:sph,t:.35,grow:18});snd(.95,550,'amb')};
const flash=()=>{const d=$('dm');d.style.opacity=.7;setTimeout(()=>d.style.opacity=0,180)};
const hit=red=>{const h=$('hm');h.style.opacity=1;h.style.borderColor=red?'#ff3b2a':'#fff';setTimeout(()=>h.style.opacity=0,180);snd(.5,2800,'hit')};
const feed=(t,cls)=>{const f=$('feed'),d=document.createElement('div');d.className=cls;d.textContent=t;f.appendChild(d);while(f.children.length>5)f.firstChild.remove();setTimeout(()=>d.remove(),5000)};

let running=false,over=false,locked=false,dragging=false,score=[0,0],fire=false,edge=false,aim=false,kick=0,gcd=0,vm,mf,mfT=0;
const keys={};

function buildVM(){if(vm)cam.remove(vm);vm=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(.075,.11,.46),mat(0x22262a));body.position.set(0,-.02,-.35);vm.add(body);mf=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.06),new THREE.MeshBasicMaterial({color:0xffd060}));mf.position.set(0,.015,-.85);mf.visible=false;vm.add(mf);cam.add(vm)}
function setScope(s){sk=s;$('scn').textContent='سكوب: '+SCOPES[sk].n}
function updateGearHud(){$('nadeTxt').textContent='قنبلة (G): '+P.nades}

function newMatch(){
  buildMap(mapKey);cfg=D[dk];ggIdx=0;const cl=CLASSES[classKey];wk=modeKey==='gg'?GUN_ORDER[0]:wk;cur=W[wk];score=[0,0];over=false;
  bots.forEach(b=>sc.remove(b.g));bots.length=0;ents.length=1;nades.forEach(n=>sc.remove(n.mesh));nades.length=0;
  for(let i=0;i<(modeKey==='tdm'?4:0);i++)spawn(mkBot(0,i));
  for(let i=0;i<cfg.en+(modeKey==='ffa'?2:0);i++)spawn(mkBot(1,i+1));
  bots.forEach(b=>{b.acc=cfg.acc*(b.team?1:.75);b.spd=cfg.sp*(b.team?1:.92)});
  P.maxHp=cl.hp;P.k=P.d=P.streak=0;P.nades=3;$('streakNum').textContent='0';$('clsHud').textContent=cl.n;$('goalTxt').textContent='الهدف '+MODES[modeKey].goal;
  respawnP();buildVM();setScope(sk);updateGearHud();$('feed').innerHTML='';$('wn').textContent=cur.n;
}
function respawnP(){P.alive=true;P.hp=P.maxHp;P.pos.set(rnd(-35,35),0,modeKey==='ffa'?rnd(-70,70):108);P.vel.set(0,0,0);P.vy=0;cam.rotation.set(0,0,0);P.ammo=cur.m;P.rl=0;P.nades=3;P.regenDelay=0;P.regenActive=false;$('hpn').textContent=P.hp;$('hpb').style.width='100%';updateGearHud();$('dead').classList.add('hide');$('msg').textContent='';cam.fov=78;cam.updateProjectionMatrix()}

function hurt(e,a,by,head){
  if(!e.alive||over)return;e.hp-=a;
  if(e===P){P.regenDelay=7;P.regenActive=false;flash();$('hpn').textContent=Math.max(0,Math.ceil(e.hp));$('hpb').style.width=Math.max(0,e.hp/P.maxHp*100)+'%'}
  if(e.hp<=0){e.alive=false;score[by.team]++;by.k++;vD(e);feed(`${by.name} ◂ ${e.name}${head?' (هيد)':''}`,by.team?'e':'a');if(e===P){$('dead').textContent=`اتقتلت على إيد ${by.name}`;$('dead').classList.remove('hide');P.rs=2.2;fire=false}else{e.g.visible=false;e.rs=3.2};const goal=MODES[modeKey].goal;if(score[by.team]>=goal){over=true;$('et').textContent=by.team===0?'فريقك كسب':'انتهت الجولة';$('es').textContent=`النتيجة ${score[0]} : ${score[1]}`;$('end').classList.remove('hide')}}
}
const vD=e=>{e.d++};

function throwNade(){if(!P.alive||P.nades<=0)return;P.nades--;updateGearHud();const dir=new V(0,0,-1).applyQuaternion(cam.quaternion).normalize();const mesh=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),mat(0x2f4f2f));mesh.position.copy(cam.position).addScaledVector(dir,.8);sc.add(mesh);nades.push({mesh,vel:dir.multiplyScalar(20).add(new V(0,4.5,0)),fuse:2.0})}

function notifyGunshot(shooter,originPos,maxRange=78){
  for(const b of bots){if(!b.alive||b===shooter||(modeKey!=='ffa'&&b.team===shooter.team)||b.hearCd>0)continue;const d=b.pos.distanceTo(originPos);if(d>maxRange)continue;b.heardPos=new V(originPos.x,0,originPos.z);b.heardT=4.2;b.hearCd=.55}
}
function botShot(b,t){
  const a=eye(b),c=aimPt(t),d=a.distanceTo(c),ok=Math.random()<b.acc*clamp(1.25-d/80,.15,1);
  const e=ok?c:c.clone().add(new V(rnd(-1.2,1.2),rnd(-.6,.6),rnd(-1.2,1.2)));
  tracer(a,e,b.team?0xff9a6a:0x7fe0ee);playWeaponShot('akm',clamp(1-b.pos.distanceTo(P.pos)/55,0,1),false);notifyGunshot(b,b.pos,65);
  if(ok)hurt(t,t===P?cfg.dm:cfg.dm*2,b,false);
}
function bupd(b,dt){
  if(!b.alive){b.rs-=dt;if(b.rs<=0)spawn(b);return}
  b.memoryT=Math.max(0,b.memoryT-dt);b.heardT=Math.max(0,b.heardT-dt);b.hearCd=Math.max(0,b.hearCd-dt);b.nadeCd=Math.max(0,b.nadeCd-dt);
  b.ts-=dt;
  if(b.ts<=0){b.ts=.2;let best=null,bd=1e9;for(const e of ents){if(e===b||!e.alive||(modeKey!=='ffa'&&e.team===b.team))continue;const d=b.pos.distanceTo(e.pos);if(d<bd&&d<120&&los(eye(b),aimPt(e))){bd=d;best=e}}if(best!==b.tgt)b.react=0;b.tgt=best;b.vis=!!best;if(best){b.lastSeenPos=aimPt(best);b.memoryT=5.5}}
  let mx=0,mz=0,sp=b.spd;
  if(b.tgt&&b.vis){b.react+=dt;const dx=b.tgt.pos.x-b.pos.x,dz=b.tgt.pos.z-b.pos.z,d=Math.hypot(dx,dz)||1;b.yaw=turn(b.yaw,Math.atan2(-dx,-dz),dt*6);mx=(dx/d)*.5+Math.cos(b.yaw)*b.sd*.5;mz=(dz/d)*.5-Math.sin(b.yaw)*b.sd*.5;b.peekTarget=Math.sin(performance.now()*.003)*b.flankDir;if(b.react>cfg.rx){b.cd-=dt;if(b.cd<=0){botShot(b,b.tgt);b.cd=.22}}}
  else if(b.lastSeenPos&&b.memoryT>0){const dx=b.lastSeenPos.x-b.pos.x,dz=b.lastSeenPos.z-b.pos.z,d=Math.hypot(dx,dz)||1;b.yaw=turn(b.yaw,Math.atan2(-dx,-dz),dt*5);mx=dx/d;mz=dz/d}
  else if(b.heardPos&&b.heardT>0){const dx=b.heardPos.x-b.pos.x,dz=b.heardPos.z-b.pos.z,d=Math.hypot(dx,dz)||1;b.yaw=turn(b.yaw,Math.atan2(-dx,-dz),dt*5);mx=dx/d;mz=dz/d}
  else{b.wt-=dt;if(!b.wp||b.wt<=0){b.wp={x:rnd(-90,90),z:rnd(-90,90)};b.wt=rnd(3,6)}const dx=b.wp.x-b.pos.x,dz=b.wp.z-b.pos.z,d=Math.hypot(dx,dz)||1;b.yaw=turn(b.yaw,Math.atan2(-dx,-dz),dt*4);mx=dx/d;mz=dz/d;sp*=.85}
  const prevY=b.pos.y;b.pos.x+=mx*sp*dt;b.pos.z+=mz*sp*dt;col(b.pos,.4);
  const sup=getSupportHeight(b.pos.x,b.pos.z,prevY,.42);b.pos.y=sup;b.g.position.set(b.pos.x,sup,b.pos.z);b.g.rotation.y=b.yaw;
  b.peekAmt+=(b.peekTarget-b.peekAmt)*Math.min(1,dt*10);b.g.rotation.z=-b.peekAmt*.2;
}

function calcBalancedShotDmg(w,dist,isHead){const falloff=w.p?clamp(1.25-dist/18,.22,1.25):1;let hm=isHead?(w.hm||1.6):1;if(w.p&&isHead&&dist<9)hm*=1+((9-dist)/9)*.35;return w.d*falloff*hm}
function startReload(){if(P.rl>0||P.ammo>=cur.m)return;P.rl=cur.rl;$('msg').textContent='إعادة التعمير...'}
function shootP(){
  mf.visible=true;mfT=.045;const w=cur;P.ammo--;gcd=w.r;kick+=w.auto?.038:.11;cam.updateMatrixWorld();
  const spr=w.sp*(aim?.22:1)*(P.cr?.55:1),start=new V(.22,-.18,-.8).applyMatrix4(cam.matrixWorld);
  const tg=walls.concat(bots.filter(b=>b.alive&&(modeKey==='ffa'||b.team)).flatMap(b=>b.ms));let hd=false,hh=false;
  for(let i=0;i<(w.p||1);i++){
    const dir=new V(rnd(-spr,spr),rnd(-spr,spr),-1).applyQuaternion(cam.quaternion).normalize();rc.set(cam.position,dir);rc.far=240;
    const h=rc.intersectObjects(tg,false)[0];let end=cam.position.clone().addScaledVector(dir,140);
    if(h){end=h.point;const b=h.object.userData.bot;if(b){const head=h.object.userData.head;hurt(b,calcBalancedShotDmg(w,h.distance,head),P,head);hh=true;if(head||!b.alive)hd=true}}
    if(OnlineRoom.connected&&OnlineRoom.remote&&OnlineRoom.remote.group.visible&&OnlineRoom.remote.id){
      const hr=rc.intersectObjects(OnlineRoom.remote.group.children,true)[0];
      if(hr&&hr.distance<(h?h.distance:1e9)){end=hr.point;const head=hr.point.y>OnlineRoom.remote.pos.y+1.45;OnlineRoom.send({type:'hit',targetId:OnlineRoom.remote.id,dmg:calcBalancedShotDmg(w,hr.distance,head),head});hh=true;hd=head}
    }
    if(i<3)tracer(start,end,0xfff2a6);
  }
  if(hh)hit(hd);cam.rotation.x=Math.min(1.5,cam.rotation.x+w.rc*(aim?.48:1));playWeaponShot(wk,1,true);notifyGunshot(P,P.pos,82);
  if(OnlineRoom.connected){const le=cam.position.clone().add(new V(0,0,-1).applyQuaternion(cam.quaternion).multiplyScalar(120));OnlineRoom.send({type:'shot',ax:start.x,ay:start.y,az:start.z,bx:le.x,by:le.y,bz:le.z})}
  if(P.ammo<=0)startReload();
}

const touchState={stickId:null,lookId:null,lastX:0,lastY:0,moveX:0,moveY:0,editing:false,dragKey:null,slideHeld:false};
const isTouchDevice=()=>matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
function shouldShowTouch(){if(!running||over)return false;if(settings.touchEnabled==='on')return true;if(settings.touchEnabled==='off')return false;return isTouchDevice()}
function applyTouchLayout(){
  const hud=$('touchHud');if(!hud)return;hud.classList.toggle('hide',!shouldShowTouch());hud.classList.toggle('editing',touchState.editing);$('touchEditBar')?.classList.toggle('hide',!touchState.editing);
  document.querySelectorAll('#touchHud .tItem').forEach(el=>{const k=el.dataset.tkey,c=settings.touchLayout[k]||DEFAULT_TOUCH_LAYOUT[k];el.classList.toggle('hide',!!c.hidden);el.style.left=c.x+'%';el.style.top=c.y+'%';el.style.setProperty('--ts',(c.scale||1)*(settings.touchScaleAll||1));el.style.setProperty('--to',(c.opacity??1)*(settings.touchOpacity??.72))});
}
function renderTouchPerButtonUI(){
  const box=$('touchPerBtnControls');if(!box)return;
  box.innerHTML=TOUCH_KEYS.map(k=>{const c=settings.touchLayout[k];return `<div class="tMiniCard"><div class="tMiniHead"><span>${TOUCH_LABELS[k]}</span><label><input type="checkbox" data-thide="${k}" ${c.hidden?'checked':''}> إخفاء</label></div><label>الحجم <input type="range" min="0.5" max="1.8" step="0.05" value="${c.scale}" data-tscale="${k}"></label><label>الشفافية <input type="range" min="0.1" max="1" step="0.05" value="${c.opacity}" data-topacity="${k}"></label></div>`}).join('');
}

function pupd(dt){
  if(!P.alive){P.rs-=dt;if(P.rs<=0)respawnP();return}
  if(P.hp<P.maxHp){if(P.regenDelay>0)P.regenDelay=Math.max(0,P.regenDelay-dt);else{P.hp=Math.min(P.maxHp,P.hp+14*dt);$('hpn').textContent=Math.ceil(P.hp);$('hpb').style.width=(P.hp/P.maxHp*100)+'%'}}
  $('medTxt').textContent=P.regenDelay>0?`هيل: ${Math.ceil(P.regenDelay)}ث`:'هيل: كامل';
  const b=settings.binds,dead=.18;
  const fwd=keys[b.fwd]||touchState.moveY<-dead,back=keys[b.back]||touchState.moveY>dead,left=keys[b.left]||touchState.moveX<-dead,right=keys[b.right]||touchState.moveX>dead;
  const f=(fwd?1:0)-(back?1:0),s=(right?1:0)-(left?1:0);
  const crKey=settings.crouchMode==='hold'?!!keys[b.crouch]:P.crouchToggle;
  const sr=(keys[b.sprint]||keys.ShiftLeft||touchState.slideHeld)&&f>0&&!aim;
  const y=cam.rotation.y;let mx=-Math.sin(y)*f+Math.cos(y)*s,mz=-Math.cos(y)*f-Math.sin(y)*s;const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}
  const sp=(sr?11.6:8.0)*CLASSES[classKey].spd*(aim?.68:1)*(crKey&&!P.sliding?.58:1);
  if((sr&&(keys[b.jump]||crKey||touchState.slideHeld))&&P.pos.y<=0.01&&!P.sliding){P.sliding=true;P.slideTimer=.52;P.vel.set(mx*16.5*CLASSES[classKey].spd,0,mz*16.5*CLASSES[classKey].spd)}
  if(P.sliding){P.slideTimer-=dt;P.vel.multiplyScalar(Math.pow(.36,dt));if(P.slideTimer<=0)P.sliding=false}
  else{P.vel.x+=(mx*sp-P.vel.x)*Math.min(1,dt*14);P.vel.z+=(mz*sp-P.vel.z)*Math.min(1,dt*14)}
  const prevPos=P.pos.clone(),prevVy=P.vy;
  P.pos.x+=P.vel.x*dt;P.pos.z+=P.vel.z*dt;col(P.pos,.4);
  P.vy-=24*dt;P.pos.y+=P.vy*dt;
  const sup=getSupportHeight(P.pos.x,P.pos.z,prevPos.y,.42);
  if(P.pos.y<=sup&&prevVy<=0){P.pos.y=sup;P.vy=0;if(keys[b.jump]||touchState.slideHeld)P.vy=8.8}
  P.cr=crKey||P.sliding;P.peekTarget=settings.peekMode==='hold'?((keys[b.peekR]?1:0)-(keys[b.peekL]?1:0)):P.peekToggle;P.peek+=(P.peekTarget-P.peek)*Math.min(1,dt*14);
  $('pL').classList.toggle('on',P.peek<-.25);$('pR').classList.toggle('on',P.peek>.25);
  P.eh+=((P.sliding?.85:P.cr?1.05:1.7)-P.eh)*Math.min(1,dt*14);
  cam.rotation.z=-P.peek*.22;cam.position.set(P.pos.x+Math.cos(y)*P.peek*.52,P.pos.y+P.eh-Math.abs(P.peek)*.08,P.pos.z-Math.sin(y)*P.peek*.52);
  $('speedNum').textContent=Math.round(Math.hypot(P.vel.x,P.vel.z)*10);
  gcd-=dt;if(P.rl>0){P.rl-=dt;if(P.rl<=0){P.ammo=cur.m;$('msg').textContent=''}}else{if(keys[b.reload])startReload();if(fire&&gcd<=0&&(cur.auto||edge)&&!sr)shootP()}edge=false;
  const scObj=SCOPES[sk],tf=aim?scObj.fov:(sr?85:78);cam.fov+=(tf-cam.fov)*Math.min(1,dt*18);cam.updateProjectionMatrix();
  const zoomed=aim&&Math.abs(cam.fov-tf)<8;
  $('scopeRed').classList.toggle('hide',!(zoomed&&scObj.mode==='red'));$('scopeHolo').classList.toggle('hide',!(zoomed&&scObj.mode==='holo'));$('scopeOpt').classList.toggle('hide',!(zoomed&&scObj.mode==='opt'));
  if(zoomed&&scObj.mode==='opt'){document.documentElement.style.setProperty('--r',scObj.rad+'vmin');$('scopeLabel').textContent=scObj.lbl}
  $('xh').classList.toggle('hide',zoomed&&scObj.mode!=='none');if(vm)vm.visible=!(zoomed&&scObj.mode==='opt');
  if(mfT>0){mfT-=dt;if(mfT<=0&&mf)mf.visible=false}kick*=1-Math.min(1,dt*16);if(vm)vm.position.set(.2*(aim?0:1),-.2+(aim?.07:0),-.3+kick);
  $('amn').textContent=P.rl>0?'--':P.ammo;applyTouchLayout();
}
function nadesUpd(dt){
  for(let i=nades.length-1;i>=0;i--){const n=nades[i];n.fuse-=dt;n.vel.y-=20*dt;n.mesh.position.addScaledVector(n.vel,dt);const sup=getSupportHeight(n.mesh.position.x,n.mesh.position.z,n.mesh.position.y+1,.2)+.14;if(n.mesh.position.y<sup){n.mesh.position.y=sup;n.vel.y*=-.4;n.vel.x*=.7;n.vel.z*=.7}if(n.fuse<=0){boomFx(n.mesh.position);for(const b of bots){if(!b.alive)continue;const d=b.pos.distanceTo(n.mesh.position);if(d<12)hurt(b,(1-d/12)*140,P,false)}sc.remove(n.mesh);nades.splice(i,1)}}
}

const OnlineRoom={
  socket:null,roomCode:'',role:'solo',connected:false,peerId:'p_'+Math.random().toString(36).slice(2,8),remote:null,lastSend:0,
  getWsUrl(){return window.ONLINE_WS_URL||localStorage.getItem('balaq_ws_url')||''},
  ensureRemoteMesh(){if(this.remote)return this.remote;const g=new THREE.Group();g.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(.54,.68,.30),mat(0x2b8a9e)),{position:new V(0,1.12,0)}));g.visible=false;sc.add(g);this.remote={id:'',group:g,pos:new V(),targetPos:new V(),yaw:0,peek:0,cr:false,alive:true,lastSeen:0};return this.remote},
  send(p){if(this.socket&&this.socket.readyState===1&&this.roomCode)this.socket.send(JSON.stringify({room:this.roomCode,from:this.peerId,role:this.role,...p}))},
  connect(code,role='host',wsUrl=''){
    const clean=(code||'').trim().toUpperCase();if(!clean)return;if(wsUrl)localStorage.setItem('balaq_ws_url',wsUrl.trim());
    const url=this.getWsUrl();this.roomCode=clean;this.role=role;if(this.socket){try{this.socket.close()}catch{}}
    if(!url){syncRoomUI();feed(`غرفة ${clean} جاهزة — ضع رابط wss://`,'a');return}
    const ws=new WebSocket(url);this.socket=ws;
    ws.onopen=()=>{this.connected=true;this.send({type:'join'});syncRoomUI()};
    ws.onmessage=ev=>{let msg;try{msg=JSON.parse(ev.data)}catch{return}if(!msg||msg.from===this.peerId||msg.room!==this.roomCode)return;if(msg.type==='state'){const r=this.ensureRemoteMesh();r.id=msg.from;r.targetPos.set(msg.x||0,msg.y||0,msg.z||0);r.yaw=msg.yaw||0;r.peek=msg.peek||0;r.cr=!!msg.cr;r.lastSeen=performance.now();r.group.visible=true}else if(msg.type==='shot')tracer(new V(msg.ax,msg.ay,msg.az),new V(msg.bx,msg.by,msg.bz),0x5be8ff);else if(msg.type==='hit'&&msg.targetId===this.peerId)hurt(P,Number(msg.dmg)||25,{name:'صاحبك',team:1},!!msg.head)};
    ws.onclose=()=>{this.connected=false;if(this.remote)this.remote.group.visible=false;syncRoomUI()};
  },
  leave(){this.roomCode='';this.role='solo';this.connected=false;if(this.socket){try{this.socket.close()}catch{}}syncRoomUI()},
  tick(dt,nowMs){
    if(this.remote&&this.remote.group.visible){const r=this.remote;if(nowMs-r.lastSeen>6000){r.group.visible=false;return}r.pos.lerp(r.targetPos,Math.min(1,dt*16));r.group.position.set(r.pos.x,r.pos.y+(r.cr?-.32:0),r.pos.z);r.group.rotation.y=r.yaw;r.group.rotation.z=-r.peek*.22}
    if(running&&!over&&this.connected&&nowMs-this.lastSend>60){this.lastSend=nowMs;this.send({type:'state',x:P.pos.x,y:P.pos.y,z:P.pos.z,yaw:cam.rotation.y,peek:P.peek,cr:P.cr})}
  }
};
function syncRoomUI(){const st=$('roomStatus'),lb=$('leaveRoomBtn');if(lb)lb.classList.toggle('hide',!OnlineRoom.roomCode);if(st)st.textContent=!OnlineRoom.roomCode?'أوفلاين':(OnlineRoom.connected?`متصل بالغرفة ${OnlineRoom.roomCode}`:`غرفة ${OnlineRoom.roomCode} — بانتظار WebSocket`)}
$('createRoomBtn').onclick=()=>OnlineRoom.connect(($('roomCodeInput').value||'').trim().toUpperCase()||('LOF'+Math.random().toString(36).slice(2,6).toUpperCase()),'host',($('roomWsInput').value||'').trim());
$('joinRoomBtn').onclick=()=>{const c=($('roomCodeInput').value||'').trim().toUpperCase();if(!c)return feed('اكتب كود الغرفة أولاً','e');OnlineRoom.connect(c,'guest',($('roomWsInput').value||'').trim())};
$('leaveRoomBtn').onclick=()=>OnlineRoom.leave();syncRoomUI();

let listeningBind=null;
function syncSettingsUI(){
  [['sensGen','sensGenVal',v=>v.toFixed(2)],['sensAds','sensAdsVal',v=>v.toFixed(2)],['sensX2','sensX2Val',v=>v.toFixed(2)],['sensX3','sensX3Val',v=>v.toFixed(2)],['sensX4','sensX4Val',v=>v.toFixed(2)],['sensX6','sensX6Val',v=>v.toFixed(2)]].forEach(([id,vId,f])=>{if($(id)){$(id).value=settings[id];$(vId).textContent=f(settings[id])}});
  [['volMaster','volMasterVal'],['volGun','volGunVal'],['volSteps','volStepsVal'],['volHit','volHitVal'],['volAmb','volAmbVal']].forEach(([id,vId])=>{if($(id)){$(id).value=settings[id];$(vId).textContent=Math.round(settings[id]*100)+'%'}});
  if($('touchOpacity')){$('touchOpacity').value=settings.touchOpacity;$('touchOpacityVal').textContent=Math.round(settings.touchOpacity*100)+'%'}
  if($('touchScaleAll')){$('touchScaleAll').value=settings.touchScaleAll;$('touchScaleAllVal').textContent=settings.touchScaleAll.toFixed(2)+'x'}
  document.querySelectorAll('.segBtn').forEach(btn=>btn.classList.toggle('active',settings[btn.dataset.mode]===btn.dataset.val));
  $('bindsGrid').innerHTML=Object.keys(BIND_LABELS).map(k=>`<div class="bindRow"><span>${BIND_LABELS[k]}</span><button class="bindBtn" data-bind="${k}" type="button">${(settings.binds[k]||'').replace('Key','')}</button></div>`).join('');
  renderTouchPerButtonUI();
}
function openSettings(){syncSettingsUI();$('settingsModal').classList.remove('hide')}
function closeSettings(){listeningBind=null;$('settingsModal').classList.add('hide')}
$('openSettingsMenu').onclick=openSettings;$('openSettingsPause').onclick=e=>{e.stopPropagation();openSettings()};$('closeSettings').onclick=closeSettings;
$('saveSettings').onclick=()=>{saveSettings();closeSettings()};$('resetSettings').onclick=()=>{settings=structuredClone(DEFAULT_SETTINGS);saveSettings();syncSettingsUI()};
$('openTouchEditor').onclick=()=>{closeSettings();touchState.editing=true;applyTouchLayout()};
$('touchDoneBtn').onclick=()=>{touchState.editing=false;saveSettings();applyTouchLayout();openSettings()};
$('touchResetBtn').onclick=()=>{settings.touchLayout=structuredClone(DEFAULT_TOUCH_LAYOUT);saveSettings();applyTouchLayout();renderTouchPerButtonUI()};
document.addEventListener('input',e=>{const id=e.target.id;if(id in settings){settings[id]=Number(e.target.value);syncSettingsUI()}const kS=e.target.dataset?.tscale,kO=e.target.dataset?.topacity;if(kS){settings.touchLayout[kS].scale=Number(e.target.value);applyTouchLayout()}if(kO){settings.touchLayout[kO].opacity=Number(e.target.value);applyTouchLayout()}});
document.addEventListener('change',e=>{const kH=e.target.dataset?.thide;if(kH){settings.touchLayout[kH].hidden=e.target.checked;saveSettings();applyTouchLayout()}});
document.addEventListener('click',e=>{
  const tab=e.target.closest('.stTab');if(tab){document.querySelectorAll('.stTab').forEach(t=>t.classList.toggle('active',t===tab));document.querySelectorAll('.stPanel').forEach(p=>p.classList.toggle('hide',p.id!=='tab-'+tab.dataset.tab));return}
  const seg=e.target.closest('.segBtn');if(seg){settings[seg.dataset.mode]=seg.dataset.val;syncSettingsUI();applyTouchLayout();return}
  const bb=e.target.closest('.bindBtn');if(bb){listeningBind=bb.dataset.bind;bb.textContent='...'}
});

const getAimSensMult=()=>!aim?1:sk==='x2'?settings.sensX2:sk==='x3'?settings.sensX3:sk==='x4'?settings.sensX4:sk==='x6'?settings.sensX6:settings.sensAds;
addEventListener('mousemove',e=>{if(!P.alive||!running)return;if(locked||dragging){const k=(cam.fov/78)*settings.sensGen*getAimSensMult();cam.rotation.y-=e.movementX*.0022*k;cam.rotation.x=clamp(cam.rotation.x-e.movementY*.0022*k,-1.5,1.5)}});
addEventListener('mousedown',e=>{if(!running||over)return;if(!locked&&ren.domElement.requestPointerLock){try{ren.domElement.requestPointerLock()}catch{}}if(e.button===0){fire=true;edge=true;dragging=true}if(e.button===2)aim=true});
addEventListener('mouseup',e=>{if(e.button===0){fire=false;dragging=false}if(e.button===2)aim=false});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(listeningBind){e.preventDefault();settings.binds[listeningBind]=e.code;listeningBind=null;syncSettingsUI();return}const first=!keys[e.code];keys[e.code]=true;const b=settings.binds;if(running&&first){if(e.code===b.nade)throwNade();if(e.code===b.crouch&&settings.crouchMode==='toggle')P.crouchToggle=!P.crouchToggle;if(settings.peekMode==='toggle'){if(e.code===b.peekL)P.peekToggle=P.peekToggle===-1?0:-1;if(e.code===b.peekR)P.peekToggle=P.peekToggle===1?0:1}const n=Number(e.code.replace('Digit',''));if(n>=1&&n<=SCOPE_KEYS.length)setScope(SCOPE_KEYS[n-1])}});
addEventListener('keyup',e=>keys[e.code]=false);
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===ren.domElement;if(!locked){fire=false;aim=false}});
document.addEventListener('pointerdown',e=>{
  const item=e.target.closest('#touchHud .tItem');
  if(touchState.editing&&item){e.preventDefault();touchState.dragKey=item.dataset.tkey;item.setPointerCapture?.(e.pointerId);return}
  if(!running||over||touchState.editing)return;
  if(e.target.id==='touchLookZone'&&touchState.lookId===null){touchState.lookId=e.pointerId;touchState.lastX=e.clientX;touchState.lastY=e.clientY}
  if(item?.dataset.tkey==='stick'&&touchState.stickId===null)touchState.stickId=e.pointerId;
  const k=item?.dataset.tkey;
  if(k==='fire'){fire=true;edge=true;$('tFire')?.classList.add('active')}if(k==='aim'){aim=!aim;$('tAim')?.classList.toggle('active',aim)}
  if(k==='reload'){startReload();$('tReload')?.classList.add('active')}if(k==='crouch'){P.crouchToggle=!P.crouchToggle;$('tCrouch')?.classList.toggle('active',P.crouchToggle)}
  if(k==='peekL'){P.peekToggle=P.peekToggle===-1?0:-1;$('tPeekL')?.classList.toggle('active',P.peekToggle===-1)}if(k==='peekR'){P.peekToggle=P.peekToggle===1?0:1;$('tPeekR')?.classList.toggle('active',P.peekToggle===1)}
  if(k==='nade'){throwNade();$('tNade')?.classList.add('active')}
  if(k==='slideJump'){touchState.slideHeld=true;$('tSlideJump')?.classList.add('active');if(P.pos.y<=0.01&&Math.hypot(P.vel.x,P.vel.z)>5.2&&!P.sliding){const y=cam.rotation.y;P.sliding=true;P.slideTimer=.52;P.vel.set(-Math.sin(y)*16.5*CLASSES[classKey].spd,0,-Math.cos(y)*16.5*CLASSES[classKey].spd)}else if(P.pos.y<=0.01){P.vy=8.8}}
});
document.addEventListener('pointermove',e=>{
  if(touchState.editing&&touchState.dragKey){const c=settings.touchLayout[touchState.dragKey];c.x=clamp((e.clientX/innerWidth)*100,4,96);c.y=clamp((e.clientY/innerHeight)*100,8,94);applyTouchLayout();return}
  if(e.pointerId===touchState.lookId&&P.alive){const dx=e.clientX-touchState.lastX,dy=e.clientY-touchState.lastY;touchState.lastX=e.clientX;touchState.lastY=e.clientY;const sens=(cam.fov/78)*settings.sensGen*getAimSensMult()*1.45;cam.rotation.y-=dx*.0048*sens;cam.rotation.x=clamp(cam.rotation.x-dy*.0048*sens,-1.5,1.5)}
  if(e.pointerId===touchState.stickId){const stick=$('touchStick'),knob=$('touchKnob');if(!stick||!knob)return;const r=stick.getBoundingClientRect(),maxR=r.width*.38;let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const d=Math.hypot(dx,dy);if(d>maxR){dx=dx/d*maxR;dy=dy/d*maxR}knob.style.transform=`translate(${dx}px,${dy}px)`;touchState.moveX=dx/maxR;touchState.moveY=dy/maxR}
});
const releaseTouch=e=>{
  if(e.pointerId===touchState.lookId)touchState.lookId=null;
  if(e.pointerId===touchState.stickId){touchState.stickId=null;touchState.moveX=0;touchState.moveY=0;if($('touchKnob'))$('touchKnob').style.transform='translate(0,0)'}
  const k=e.target.closest?.('#touchHud .tItem')?.dataset.tkey;
  if(k==='fire'){fire=false;$('tFire')?.classList.remove('active')}if(k==='reload')$('tReload')?.classList.remove('active');if(k==='nade')$('tNade')?.classList.remove('active');if(k==='slideJump'){touchState.slideHeld=false;$('tSlideJump')?.classList.remove('active')}
  if(touchState.dragKey){touchState.dragKey=null;saveSettings()}
};
document.addEventListener('pointerup',releaseTouch);document.addEventListener('pointercancel',releaseTouch);

$('pause').onclick=()=>{try{ren.domElement.requestPointerLock()}catch{}$('pause').classList.add('hide')};
$('go').onclick=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(!nb){nb=ac.createBuffer(1,6600,44100);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}newMatch();running=true;$('menu').classList.add('hide');$('hud').classList.remove('hide');applyTouchLayout();try{ren.domElement.requestPointerLock()}catch{}};
$('back').onclick=()=>{running=false;$('end').classList.add('hide');$('hud').classList.add('hide');$('menu').classList.remove('hide')};

let last=performance.now();
(function loop(now){
  requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;
  if(running&&!over){pupd(dt);bots.forEach(b=>bupd(b,dt));nadesUpd(dt);OnlineRoom.tick(dt,now);$('s0').textContent=score[0];$('s1').textContent=score[1]}
  for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t-=dt;if(f.grow)f.o.scale.addScalar(f.grow*dt);if(f.t<=0){sc.remove(f.o);f.o.geometry.dispose();fx.splice(i,1)}}
  sun.position.set(P.pos.x+40,65,P.pos.z+25);sun.target.position.copy(P.pos);sun.target.updateMatrixWorld();
  if(running)ren.render(sc,cam);
})(last);