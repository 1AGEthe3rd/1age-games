import * as THREE from '../shared/vendor/three.module.js';

const mount=document.querySelector('#view'),modeLabel=document.querySelector('#mode'),speedLabel=document.querySelector('#speed'),altLabel=document.querySelector('#altitude'),toast=document.querySelector('#toast'),modal=document.querySelector('#modal'),floorGrid=document.querySelector('#floors');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x05020c);scene.fog=new THREE.FogExp2(0x080314,0.0018);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,1800);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;mount.append(renderer.domElement);
const clock=new THREE.Clock();
const mats={
 graphite:new THREE.MeshStandardMaterial({color:0x10121f,metalness:.82,roughness:.28}),
 alloy:new THREE.MeshStandardMaterial({color:0x68728c,metalness:.8,roughness:.24}),
 glass:new THREE.MeshPhysicalMaterial({color:0x7e9fff,metalness:.18,roughness:.08,transparent:true,opacity:.16,transmission:.18,thickness:.4,side:THREE.DoubleSide,depthWrite:false}),
 glassDark:new THREE.MeshPhysicalMaterial({color:0x37245d,metalness:.15,roughness:.12,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}),
 floor:new THREE.MeshStandardMaterial({color:0x171528,metalness:.62,roughness:.34}),
 violet:new THREE.MeshBasicMaterial({color:0xb34cff}),
 cyan:new THREE.MeshBasicMaterial({color:0x38edff}),
 pink:new THREE.MeshBasicMaterial({color:0xff45c8}),
 lime:new THREE.MeshBasicMaterial({color:0xc4ff49}),
 white:new THREE.MeshBasicMaterial({color:0xe8dcff}),
};
scene.add(new THREE.HemisphereLight(0xbedcff,0x24102f,1.45));
const key=new THREE.DirectionalLight(0xffe7ff,2.1);key.position.set(-45,85,-35);scene.add(key);
const fill=new THREE.PointLight(0x9e42ff,180,180,1.8);fill.position.set(35,42,22);scene.add(fill);
const cyanLight=new THREE.PointLight(0x26eaff,150,130,1.8);cyanLight.position.set(-34,28,35);scene.add(cyanLight);
function add(mesh,parent=scene){parent.add(mesh);return mesh}
function cylinder(rt,rb,h,mat,x,y,z,parent=scene,open=false){const g=new THREE.CylinderGeometry(rt,rb,h,96,1,open);const m=new THREE.Mesh(g,mat);m.position.set(x,y,z);return add(m,parent)}
function torus(r,t,mat,x,y,z,parent=scene){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,12,128),mat);m.rotation.x=Math.PI/2;m.position.set(x,y,z);return add(m,parent)}
function box(w,h,d,mat,x,y,z,parent=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);return add(m,parent)}
function label(text,x,y,z,color='#e9d8ff',size=1.3){const c=document.createElement('canvas');c.width=1024;c.height=256;const ctx=c.getContext('2d');ctx.clearRect(0,0,1024,256);ctx.font='700 76px system-ui';ctx.textAlign='center';ctx.shadowColor=color;ctx.shadowBlur=26;ctx.fillStyle=color;ctx.fillText(text,512,145);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(size*6,size*1.5),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,y,z);return add(m)}
// Cosmic backdrop and distant planetary bodies.
const starGeo=new THREE.BufferGeometry(),starPos=[];let seed=7301;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let i=0;i<5200;i++){const r=220+random()*620,a=random()*Math.PI*2,v=random()*2-1;starPos.push(Math.cos(a)*Math.sqrt(1-v*v)*r,v*r*.75,Math.sin(a)*Math.sqrt(1-v*v)*r);}
starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xe1d5ff,size:1.15,sizeAttenuation:true,transparent:true,opacity:.82})));
function planet(x,y,z,r,color,ringColor){const g=new THREE.Group();g.position.set(x,y,z);add(g);const p=new THREE.Mesh(new THREE.SphereGeometry(r,48,32),new THREE.MeshStandardMaterial({color,metalness:.08,roughness:.86,emissive:color,emissiveIntensity:.08}));add(p,g);if(ringColor){const q=new THREE.Mesh(new THREE.TorusGeometry(r*1.55,.12,8,100),new THREE.MeshBasicMaterial({color:ringColor,transparent:true,opacity:.72}));q.rotation.x=1.2;add(q,g);}return g}
const planetA=planet(-145,55,-280,34,0x214b91,0x54dfff),planetB=planet(190,-18,-350,48,0x4d226d,0xff59ce),planetC=planet(80,105,260,22,0x3e7a67,0xc4ff49);
// 1AGE Games pillar: sculpted Space Needle-inspired silhouette, same core diameter with expanded observation bands.
const tower=new THREE.Group();add(tower);
const floorDefs=[
 {id:'basketball',name:'BASKETBALL ARENA',sub:'FULL-SCALE COURT · EVENT FLOOR',y:8,height:15,level:1,color:0x42eaff,radius:13.4},
 {id:'boxing',name:'BOXING ARENA',sub:'RING · MATCH FLOOR',y:23.5,height:9,level:2,color:0xff43cf,radius:11.6},
 {id:'arcade',name:'ARCADE',sub:'CLASSIC + MODERN GAMES',y:32.5,height:7,level:3,color:0xb34cff,radius:12.8},
 {id:'chess',name:'CHESS & BOARD GAMES',sub:'STRATEGY FLOOR',y:39.5,height:7,level:4,color:0xc4ff49,radius:11.5},
 {id:'community',name:'COMMUNITY GAMING',sub:'SOCIAL + CREATOR FLOOR',y:46.5,height:6,level:5,color:0xffb34d,radius:12.2}
];
const towerHeight=52,coreRadius=9.4;
cylinder(10.5,14,.9,mats.graphite,0,.45,0,tower);
cylinder(9.3,10.5,7.2,mats.alloy,0,4.5,0,tower,true);
cylinder(9.3,9.3,7.2,mats.glassDark,0,4.5,0,tower,true);
torus(10.4,.35,mats.cyan,0,.95,0,tower);torus(9.35,.2,mats.violet,0,7.9,0,tower);
// Sculpted waist and flared upper shoulder.
cylinder(9.2,11.7,4.8,mats.graphite,0,10.4,0,tower);
torus(11.65,.24,mats.violet,0,12.8,0,tower);
for(const f of floorDefs){
 const bottom=f.y,top=f.y+f.height,r=f.radius;
 cylinder(r,r,f.height,mats.glass,0,bottom+f.height/2,0,tower,true);
 cylinder(r+.24,r+.24,.55,mats.graphite,0,bottom,0,tower);
 cylinder(r+.24,r+.24,.55,mats.graphite,0,top,0,tower);
 torus(r+.18,.17,new THREE.MeshBasicMaterial({color:f.color}),0,bottom+.28,0,tower);
 torus(r+.18,.17,new THREE.MeshBasicMaterial({color:f.color}),0,top-.28,0,tower);
 // Internal panoramic balcony and transparent guard ring.
 const deck=new THREE.Mesh(new THREE.RingGeometry(2.9,r-.6,96),mats.floor);deck.rotation.x=-Math.PI/2;deck.position.y=bottom+.48;add(deck,tower);torus(2.9,.06,mats.cyan,0,bottom+.5,0,tower);
 cylinder(r-.18,r-.18,Math.max(1,f.height-.8),new THREE.MeshPhysicalMaterial({color:f.color,transparent:true,opacity:.045,side:THREE.DoubleSide,depthWrite:false}),0,bottom+f.height/2,0,tower,true);
 // Radial structural ribs remain visible through the glass.
 for(let i=0;i<16;i++){const a=i*Math.PI/8,x=Math.cos(a)*(r-.15),z=Math.sin(a)*(r-.15);cylinder(.18,.24,f.height-.4,mats.alloy,x,bottom+f.height/2,z,tower);}
 // Floor label and accent band.
 label(f.name,0,bottom+f.height-.95,-r+.3,'#'+f.color.toString(16).padStart(6,'0'),1.05).rotation.y=0;
 // Interior lighting.
 const light=new THREE.PointLight(f.color,70,r*2.4,1.8);light.position.set(0,bottom+f.height*.65,0);add(light,tower);
}
torus(12.9,.22,mats.pink,0,31.8,0,tower);
torus(11.7,.22,mats.violet,0,39.0,0,tower);
torus(12.3,.22,mats.cyan,0,46.6,0,tower);
// Continuous transparent elevator shaft; annular floor decks leave its center open.
cylinder(2.55,2.55,51,new THREE.MeshPhysicalMaterial({color:0x71eaff,transparent:true,opacity:.10,side:THREE.DoubleSide,depthWrite:false}),0,27.0,0,tower,true);
for(const y of [8.5,23.9,32.9,39.9,46.9,52.5])torus(2.58,.07,mats.cyan,0,y,0,tower);
for(let i=0;i<24;i++){const a=i*Math.PI/12,x=Math.cos(a)*9.15,z=Math.sin(a)*9.15;cylinder(.22,.34,49,mats.alloy,x,25.5,z,tower);}
cylinder(10.2,10.2,1.1,mats.graphite,0,52.4,0,tower);
cylinder(14.8,12.2,.85,mats.graphite,0,53.2,0,tower);
torus(14.4,.42,mats.violet,0,53.75,0,tower);torus(12.4,.22,mats.cyan,0,53.78,0,tower);
cylinder(11.6,11.6,.22,mats.glassDark,0,53.9,0,tower);
for(let i=0;i<32;i++){const a=i*Math.PI/16,x=Math.cos(a)*13.1,z=Math.sin(a)*13.1;box(1.4,.12,.32,mats.cyan,x,53.78,z,tower).rotation.y=-a;}
label('1AGE GAMES',0,57,-2,'#d8a4ff',1.6);
label('ROOFTOP · ARRIVAL · HOLOGRAM',0,55.7,-2,'#53edff',.75);
// Earth hologram atop the platform, deliberately separate from floor departments.
const holo=new THREE.Group();holo.position.set(0,58.5,0);add(holo);
const earth=new THREE.Mesh(new THREE.SphereGeometry(3.4,48,32),new THREE.MeshBasicMaterial({color:0x1768a9,wireframe:true,transparent:true,opacity:.65}));add(earth,holo);
const earthCore=new THREE.Mesh(new THREE.SphereGeometry(3.15,48,32),new THREE.MeshBasicMaterial({color:0x1d6da3,transparent:true,opacity:.16}));add(earthCore,holo);
for(let i=0;i<3;i++){const o=new THREE.Mesh(new THREE.TorusGeometry(4.2+i*.48,.025,8,100),new THREE.MeshBasicMaterial({color:i===1?0xff43cf:0x43edff,transparent:true,opacity:.8}));o.rotation.set(.45+i*.42,.2+i*.6,.3);add(o,holo);}
const holoLight=new THREE.PointLight(0x48eaff,48,26);holoLight.position.set(0,59,0);add(holoLight);
// Rooftop landing pad with concentric approach rings and guidance markers.
torus(8.8,.16,mats.lime,0,54.15,0,tower);torus(6.8,.09,mats.cyan,0,54.16,0,tower);
for(let i=0;i<12;i++){const a=i*Math.PI/6,x=Math.cos(a)*10.5,z=Math.sin(a)*10.5;const beacon=new THREE.Mesh(new THREE.BoxGeometry(.45,.1,1.5),mats.pink);beacon.position.set(x,54.12,z);beacon.rotation.y=-a;add(beacon,tower);}
// Floor interiors visible through panoramic glass.
function arenaCourt(y){const g=new THREE.Group();g.position.y=y;add(g,tower);box(18,.12,10,new THREE.MeshStandardMaterial({color:0x9a633c,roughness:.7}),0,.7,0,g);for(let x of [-8,8]){box(.12,.04,10,mats.white,x,.78,0,g);box(2.4,.04,.12,mats.white,x/2,.78,0,g);}const center=new THREE.Mesh(new THREE.TorusGeometry(1.4,.045,8,48),mats.white);center.rotation.x=Math.PI/2;center.position.y=.79;add(center,g);for(let x of [-8.7,8.7]){box(.18,3,.18,mats.alloy,x,2,0,g);box(1.5,.12,.12,mats.white,x+(x<0?-.8:.8),3.2,0,g);torus(.55,.05,mats.cyan,x+(x<0?-1.35:1.35),2.6,0,g);} }
arenaCourt(8);
function boxingRing(y){const g=new THREE.Group();g.position.y=y;add(g,tower);box(12,.35,12,mats.graphite,0,.9,0,g);box(10,.35,10,new THREE.MeshStandardMaterial({color:0x25233a}),0,1.15,0,g);for(let x of [-5,5])for(let z of [-5,5])cylinder(.13,.13,3,mats.alloy,x,2.8,z,g);for(let h of [2,2.6,3.2]){const q=new THREE.Mesh(new THREE.BoxGeometry(10,.07,.07),mats.pink);q.position.set(0,h,-5);add(q,g);const w=q.clone();w.position.z=5;add(w,g);const a=q.clone();a.rotation.y=Math.PI/2;a.position.set(-5,h,0);add(a,g);const b=a.clone();b.position.x=5;add(b,g);} }
boxingRing(23.5);
function arcade(y){const g=new THREE.Group();g.position.y=y;add(g,tower);for(let i=0;i<10;i++){const a=i*Math.PI/5,r=7.2,x=Math.cos(a)*r,z=Math.sin(a)*r;const cab=box(1.2,2.4,.8,mats.graphite,x,1.5,z,g);cab.rotation.y=-a;const screen=box(.88,.72,.04,i%2?mats.pink:mats.cyan,x,2.0,z-.43,g);screen.rotation.y=-a;} }
arcade(32.5);
function chessFloor(y){const g=new THREE.Group();g.position.y=y;add(g,tower);box(8,.25,8,mats.graphite,0,.8,0,g);const board=box(5,.08,5,mats.alloy,0,1,0,g);for(let x=0;x<8;x++)for(let z=0;z<8;z++)box(.6,.04,.6,(x+z)%2?mats.violet:mats.white,(x-3.5)*.62,1.08,(z-3.5)*.62,g); }
chessFloor(39.5);
// Optional arcade exploration targets and a neon checkpoint track outside the Games pillar.
const targets=[];
for(let i=0;i<12;i++){const a=i*Math.PI/6,r=52+(i%3)*18,y=24+(i%4)*13;const g=new THREE.Group();g.position.set(Math.cos(a)*r,y,Math.sin(a)*r);add(g);const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(1.15,1),new THREE.MeshStandardMaterial({color:0x9aff55,emissive:0x4bff20,emissiveIntensity:1.4,metalness:.35,roughness:.22}));add(orb,g);const halo=new THREE.Mesh(new THREE.TorusGeometry(1.9,.09,10,48),mats.pink);halo.rotation.x=Math.PI/2;add(halo,g);targets.push({group:g,orb,active:true});}
const trackPoints=[[48,17,-72],[82,28,-132],[126,39,-205],[185,52,-270]];
trackPoints.forEach((p,i)=>{const hoop=new THREE.Mesh(new THREE.TorusGeometry(8-i*.5,.24,12,96),i%2?mats.violet:mats.cyan);hoop.position.set(p[0],p[1],p[2]);hoop.rotation.y=-.45;add(hoop);const beacon=new THREE.PointLight(i%2?0xb34cff:0x38edff,35,30);beacon.position.copy(hoop.position);add(beacon);});
// Spacecraft: large ring-shaped craft with a central cockpit, pilot light and docking legs.
const ship=new THREE.Group();add(ship);
const shipRing=new THREE.Mesh(new THREE.TorusGeometry(4.5,.72,24,128),new THREE.MeshStandardMaterial({color:0x8793aa,metalness:.9,roughness:.19,emissive:0x38245f,emissiveIntensity:.55}));shipRing.rotation.x=Math.PI/2;add(shipRing,ship);
const shipInner=new THREE.Mesh(new THREE.TorusGeometry(3.35,.12,12,100),mats.cyan);shipInner.rotation.x=Math.PI/2;add(shipInner,ship);
const cockpit=new THREE.Mesh(new THREE.SphereGeometry(1.35,32,24),new THREE.MeshPhysicalMaterial({color:0x5c8ba8,metalness:.45,roughness:.08,transparent:true,opacity:.65,transmission:.45}));cockpit.position.y=.5;add(cockpit,ship);
for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.cos(a)*4.3,z=Math.sin(a)*4.3;const leg=box(.42,1.25,.5,mats.alloy,x,-.75,z,ship);leg.rotation.y=-a;const glow=box(.48,.08,.55,mats.lime,x,-1.35,z,ship);glow.rotation.y=-a;}
const engine=new THREE.PointLight(0x42eaff,24,18);engine.position.set(0,-1.4,0);add(engine,ship);
const shipNose=box(.45,.3,1.4,mats.pink,0,.1,-4.4,ship);
// Pilot/cabin marker and floor transfer capsule.
const transfer=new THREE.Group();add(transfer);
const transferShell=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,2.4,32,1,true),new THREE.MeshPhysicalMaterial({color:0x75dfff,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));add(transferShell,transfer);
const pilot=new THREE.Group();add(pilot,transfer);const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.85,6,12),new THREE.MeshStandardMaterial({color:0xddd9ef,metalness:.22,roughness:.5}));torso.position.y=.9;add(torso,pilot);const helmet=new THREE.Mesh(new THREE.SphereGeometry(.36,24,16),new THREE.MeshPhysicalMaterial({color:0x83dcff,metalness:.2,roughness:.08,transparent:true,opacity:.7}));helmet.position.y=1.62;add(helmet,pilot);transfer.visible=false;
// Flight dynamics and modes.
const state={mode:'FREE FLIGHT',landing:false,docked:false,transferring:false,inElevator:false,selectedFloor:null,speed:0,yaw:0,pitch:0,keys:new Set(),mouse:null,shotCooldown:0,toastTimer:0};
ship.position.set(0,82,85);camera.position.set(0,88,102);camera.lookAt(ship.position);
function notify(text){toast.textContent=text;toast.classList.add('on');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>toast.classList.remove('on'),2400);}
function setLanding(value){if(state.docked||state.transferring||state.inElevator)return;state.landing=value;state.mode=value?'LANDING MODE':'FREE FLIGHT';document.querySelector('#landing').textContent=value?'EXIT LANDING MODE':'LANDING MODE';notify(value?'Landing mode engaged · precision controls':'Free flight restored');}
function dock(){if(state.docked||state.landing===false){if(!state.landing)setLanding(true);return;}const d=Math.hypot(ship.position.x,ship.position.z);if(d>42||Math.abs(ship.position.y-54)>55){notify('Approach the Games pillar to dock');return;}state.docked=true;state.mode='AUTO LANDING';state.landing=true;state.speed=Math.min(state.speed,8);notify('Docking sequence initiated');}
function startTransfer(){if(!state.docked||state.transferring||state.inElevator)return;state.transferring=true;state.mode='TRANSFER';transfer.visible=true;transfer.position.set(0,53.9,0);notify('Transfer capsule descending to elevator');}
function showElevator(){state.transferring=false;state.inElevator=true;state.mode='ELEVATOR';modal.classList.add('show');notify('Elevator ready · choose a Games department');}
function chooseFloor(f){state.selectedFloor=f;modal.classList.remove('show');state.inElevator=false;state.mode='FLOOR '+f.level;const floor=floorDefs.find(x=>x.id===f.id);const y=floor.y+floor.height*.5;camera.position.set(0,y+2, floor.radius-4);camera.lookAt(0,y+1,0);notify(f.name+' selected');}
function returnShip(){modal.classList.remove('show');state.inElevator=false;state.selectedFloor=null;state.mode='ROOFTOP';camera.position.set(0,60,26);camera.lookAt(0,54,0);notify('Returned to rooftop');}
floorDefs.forEach(f=>{const b=document.createElement('button');b.innerHTML='<strong>FLOOR '+f.level+' · '+f.name+'</strong><small>'+f.sub+'</small>';b.onclick=()=>chooseFloor(f);floorGrid.append(b);});
document.querySelector('#leave').onclick=returnShip;
document.querySelector('#landing').onclick=()=>setLanding(!state.landing);
document.querySelector('#dock').onclick=()=>{if(state.docked)startTransfer();else dock();};
document.querySelector('#pulse').onclick=()=>firePulse();
document.querySelector('#reset').onclick=()=>{if(state.docked){returnShip();}else{ship.position.set(0,82,85);state.speed=0;state.yaw=0;state.pitch=0;camera.position.set(0,88,102);camera.lookAt(ship.position);notify('Flight view reset');}};
function firePulse(){if(state.inElevator||state.transferring)return;const dir=new THREE.Vector3(-Math.sin(state.yaw)*Math.cos(state.pitch),Math.sin(state.pitch),-Math.cos(state.yaw)*Math.cos(state.pitch)).normalize();const ray=new THREE.Raycaster(ship.position.clone(),dir,0,260);const hits=ray.intersectObjects(targets.filter(t=>t.active).map(t=>t.orb),false);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.035,.12,1,10),new THREE.MeshBasicMaterial({color:0xc9ff62,transparent:true,opacity:.9}));beam.position.copy(ship.position).addScaledVector(dir,2.5);beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);add(beam);const start=performance.now();const tick=()=>{beam.position.addScaledVector(dir,3.1);if(performance.now()-start>750){scene.remove(beam);beam.geometry.dispose();beam.material.dispose();return;}requestAnimationFrame(tick);};tick();if(hits.length){const target=targets.find(t=>t.orb===hits[0].object);if(target){target.active=false;target.group.visible=false;notify('Cosmic target tagged · harmless arcade score +100');setTimeout(()=>{target.group.visible=true;target.active=true;},4500);return;}}notify('Cosmic pulse fired · explore and aim at glowing targets');}
addEventListener('keydown',e=>{if(e.code==='Escape'){modal.classList.remove('show');return;}if(['KeyW','KeyA','KeyS','KeyD','Space','ShiftLeft','ShiftRight','KeyL','KeyE','ControlLeft'].includes(e.code)){e.preventDefault();state.keys.add(e.code);}if(e.code==='KeyL'&&!e.repeat)setLanding(!state.landing);if(e.code==='KeyE'&&!e.repeat){if(state.docked)startTransfer();else dock();}if(e.code==='Space'&&!e.repeat)firePulse();});
addEventListener('keyup',e=>state.keys.delete(e.code));
renderer.domElement.addEventListener('pointerdown',e=>{if(e.button!==0||state.docked)return;state.mouse={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointermove',e=>{if(!state.mouse||state.docked)return;const dx=e.clientX-state.mouse.x,dy=e.clientY-state.mouse.y;state.mouse={x:e.clientX,y:e.clientY};state.yaw-=dx*.003;state.pitch=Math.max(-.65,Math.min(.65,state.pitch-dy*.002));});
renderer.domElement.addEventListener('pointerup',()=>state.mouse=null);renderer.domElement.addEventListener('pointercancel',()=>state.mouse=null);
function gamepad(){const pads=navigator.getGamepads?.()||[];for(const p of pads){if(!p)continue;const axis=(i)=>Math.abs(p.axes[i]||0)>.12?p.axes[i]:0;const btn=i=>!!p.buttons[i]?.pressed;return {x:axis(0),y:axis(1),lookX:axis(2),lookY:axis(3),boost:btn(7)||btn(0),pulse:btn(0),landing:btn(3),dock:btn(2)};}return null;}
let lastPad={landing:false,dock:false,pulse:false};
const approach=new THREE.Vector3(0,54.8,0);
function updateShip(dt){const pad=gamepad();const key=state.keys;const forward=(Number(key.has('KeyW'))-Number(key.has('KeyS')))-(pad?.y||0),strafe=(Number(key.has('KeyD'))-Number(key.has('KeyA')))+(pad?.x||0);if(pad){state.yaw-=pad.lookX*dt*1.8;state.pitch=Math.max(-.65,Math.min(.65,state.pitch-pad.lookY*dt*1.3));if(pad.landing&&!lastPad.landing)setLanding(!state.landing);if(pad.dock&&!lastPad.dock){if(state.docked)startTransfer();else dock();}if(pad.pulse&&!lastPad.pulse)firePulse();lastPad={landing:pad.landing,dock:pad.dock,pulse:pad.pulse};}
 if(state.docked||state.transferring||state.inElevator)return;
 const up=Number(key.has('Space'))-Number(key.has('ControlLeft'));const boost=key.has('ShiftLeft')||key.has('ShiftRight')||!!pad?.boost;const max=state.landing?5.5:(boost?42:24);const accel=state.landing?5.5:13;const dir=new THREE.Vector3(strafe,up,-forward).applyAxisAngle(new THREE.Vector3(0,1,0),state.yaw);if(dir.lengthSq()>1)dir.normalize();const target=dir.multiplyScalar(max);state.velocity??=new THREE.Vector3();state.velocity.lerp(target,1-Math.exp(-accel*dt));state.speed=state.velocity.length();ship.position.addScaledVector(state.velocity,dt);ship.rotation.set(state.pitch,-state.yaw,-strafe*.18,'YXZ');}
function updateLanding(dt){if(state.mode!=='AUTO LANDING')return;state.velocity.lerp(new THREE.Vector3(0,0,0),1-Math.exp(-2.5*dt));const target=new THREE.Vector3(0,55.3,0);ship.position.lerp(target,1-Math.exp(-1.15*dt));ship.rotation.z=THREE.MathUtils.damp(ship.rotation.z,0,2,dt);if(ship.position.distanceTo(target)<.22){ship.position.copy(target);state.speed=0;state.docked=true;state.mode='DOCKED';state.velocity.set(0,0,0);notify('Landing complete · press E to enter elevator');document.querySelector('#dock').textContent='ENTER ELEVATOR';}}
function updateTransfer(dt){if(!state.transferring)return;transfer.position.y-=dt*7.2;camera.position.lerp(new THREE.Vector3(0,transfer.position.y+4,0),1-Math.exp(-2*dt));camera.lookAt(transfer.position);if(transfer.position.y<5){transfer.position.y=5;showElevator();}}
function followCamera(dt){if(state.docked||state.transferring||state.inElevator||state.selectedFloor)return;const back=new THREE.Vector3(Math.sin(state.yaw)*-13,7+state.pitch*4,Math.cos(state.yaw)*13);const desired=ship.position.clone().add(back);camera.position.lerp(desired,1-Math.exp(-3.2*dt));camera.lookAt(ship.position.clone().add(new THREE.Vector3(0,1,0)));}
function animate(){const dt=Math.min(.05,clock.getDelta());updateShip(dt);updateLanding(dt);updateTransfer(dt);followCamera(dt);holo.rotation.y+=dt*.22;earth.rotation.y+=dt*.13;planetA.rotation.y+=dt*.015;planetB.rotation.y-=dt*.012;shipRing.rotation.y+=dt*.08;const speed=Math.round(state.speed*3.6);modeLabel.textContent=state.mode;speedLabel.textContent='Speed '+speed+' km/h';altLabel.textContent='Altitude '+Math.round(ship.position.y)+' m';renderer.render(scene,camera);requestAnimationFrame(animate);}animate();
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);}addEventListener('resize',resize);resize();
notify('Prototype ready · approach the pillar and engage landing mode');
