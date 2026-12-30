"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { projects } from "@/data/portfolio";

type Props={ progress:MutableRefObject<number>; stageRef:MutableRefObject<HTMLDivElement|null>; reduced:boolean; active:number };
const clamp=(a:number,lo=0,hi=1)=>Math.max(lo,Math.min(hi,a));
const ease=(x:number)=>{const t=clamp(x);return t*t*(3-2*t)};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const mobileIds=new Set(["civiceyeai","halfway","propbook"]);
// Use the untouched project screenshot files, not the resized exhibition derivatives.
const previews=(id:string)=>{const p=projects.find(p=>p.id===id);return p?.screenshots.slice(0,mobileIds.has(id)?3:1)??[]};
function rounded(w:number,h:number,depth:number,r=.14) {
 const x=-w/2,y=-h/2,s=new THREE.Shape();
 s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
 const geom=new THREE.ExtrudeGeometry(s,{depth:depth-.045,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.023,bevelThickness:.022,curveSegments:6});
 geom.translate(0,0,-depth/2);geom.computeVertexNormals();return geom;
}
function createTexture(draw:(c:CanvasRenderingContext2D,w:number,h:number)=>void,w=1024,h=w){
 const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;const c=canvas.getContext("2d")!;draw(c,w,h);
 const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
function drawLid(c:CanvasRenderingContext2D,w:number,h:number) {
 // Physical silk-screen / engraved label on solid metal cap.
 c.fillStyle="#222c3a";c.fillRect(0,0,w,h);
 const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#596c89");g.addColorStop(.37,"#1b2432");g.addColorStop(.65,"#3c4d66");g.addColorStop(1,"#151b27");c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<h;i+=5){c.fillStyle=i%15===0?"#ffffff0b":"#0000000c";c.fillRect(0,i,w,1)}
 c.strokeStyle="#a8cfff";c.lineWidth=5;c.strokeRect(36,36,w-72,h-72);c.strokeStyle="#809ec95a";c.lineWidth=2;c.strokeRect(54,54,w-108,h-108);
 c.fillStyle="#b5d5ff";c.fillRect(76,76,18,18);c.fillRect(w-94,h-94,18,18);
 c.font="600 33px monospace";c.letterSpacing="5px";c.fillText("SYSTEM / 001",105,112);
 c.font="bold 350px sans-serif";c.letterSpacing="-23px";c.textAlign="center";c.fillStyle="#e9f3ff";c.fillText("AH",w*.49,h*.59);
 c.textAlign="center";c.font="500 37px monospace";c.letterSpacing="7px";c.fillStyle="#a8cbf9";c.fillText("S O F T W A R E   F O R G E",w/2,h*.73);
 c.font="24px monospace";c.letterSpacing="2px";c.fillStyle="#d4e0f1";c.fillText("DESIGN  //  BUILD  //  SHIP",w/2,h*.81);
 c.font="21px monospace";c.textAlign="left";c.fillText("ISLAMABAD / PK",78,h-80);
}
function boardTexture(c:CanvasRenderingContext2D,w:number,h:number) {
 c.fillStyle="#111c2b";c.fillRect(0,0,w,h);
 c.strokeStyle="#2c4667";c.lineWidth=1;for(let j=0;j<w;j+=32){c.beginPath();c.moveTo(j,0);c.lineTo(j,h);c.stroke();c.beginPath();c.moveTo(0,j);c.lineTo(w,j);c.stroke()}
 for(let k=0;k<4;k++){c.save();c.translate(w/2,h/2);c.rotate(k*Math.PI/2);c.translate(-w/2,-h/2);
  for(let i=0;i<12;i++){const x=80+i*28,y=65+(i%3)*18;c.strokeStyle=i%4===0?"#90bfff":"#608cc6";c.lineWidth=i%3===0?5:2.5;c.beginPath();c.moveTo(x,y);c.lineTo(x,200+i*15);c.lineTo(380+i*8,410+i*6);c.stroke();c.fillStyle="#9dc7ff";c.fillRect(x-5,y-5,10,10)}
  c.restore();
 }
 c.fillStyle="#182437";c.fillRect(360,360,304,304);c.strokeStyle="#9dc8ff";c.lineWidth=5;c.strokeRect(365,365,294,294);
 for(let y=0;y<7;y++)for(let x=0;x<7;x++){c.fillStyle=(x+y)%3?"#75a3df":"#dceaff";c.fillRect(393+x*34,393+y*34,26,25)}
 c.fillStyle="#e5f2ff";c.font="24px monospace";c.fillText("AH / ARCHITECTURE",70,h-50);
}
function fallback({active}:{active:number}) {
 const p=projects[Math.max(0,Math.min(projects.length-1,active))];
 return active<0?<div style={{position:"absolute",inset:"12% 12%",display:"grid",placeItems:"center",perspective:900}}>
   {[0,1,2,3].map((i)=><div key={i} style={{position:"absolute",width:"min(48vw, 40vh)",aspectRatio:"1",borderRadius:"14px",background:i===3?"linear-gradient(140deg,#172333,#4b668e,#151b25)":"linear-gradient(140deg,#7b9dcb,#1c2d44)",border:"1px solid #a6c9f9",boxShadow:"0 22px 35px #0008",transform:`rotateX(20deg) rotateY(-27deg) translateZ(${i*12}px)`,display:"grid",placeItems:"center",color:"#bfd9fc",fontSize:"clamp(32px,12vw,130px)",fontWeight:"bold"}}>{i===3?"AH":""}</div>)}
 </div>:<div style={{position:"absolute",inset:"12% 8%",display:"grid",placeItems:"center",perspective:950}}><div style={{width:"95%",display:"flex",justifyContent:"center",gap:8,alignItems:"center",transform:"rotateY(-7deg) rotateX(5deg)",filter:"drop-shadow(0 26px 28px #0009)"}}>{previews(p.id).map(src=><img key={src} src={src} alt="" style={{maxWidth:previews(p.id).length>1?"31%":"100%",maxHeight:"55vh",objectFit:"contain",border:"5px solid #1d293b",borderRadius:9}} />)}</div></div>
}
export default function ForgeScene({progress, stageRef, reduced, active}:Props){
 const host=useRef<HTMLDivElement>(null);
 const [status,setStatus]=useState<"loading"|"ready"|"fallback">(reduced?"fallback":"loading");
 useEffect(()=>{
  const root=host.current;if(!root||reduced){setStatus("fallback");return}
  let renderer:THREE.WebGLRenderer;
  try { renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance",precision:"mediump"}); } catch {setStatus("fallback");return;}
  root.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden","true");renderer.domElement.setAttribute("data-forge-render","webgl");
  renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.32;
  const world=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(42,1,.05,100);
  const env=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(renderer);const envRT=pmrem.fromScene(env,.035);world.environment=envRT.texture;env.dispose();pmrem.dispose();
  world.add(new THREE.HemisphereLight(0xd5e5ff,0x283e61,1.05));
  const sun=new THREE.DirectionalLight(0xe0edff,4.2);sun.position.set(-5,6,9);world.add(sun);
  const rim=new THREE.DirectionalLight(0x78acff,2.15);rim.position.set(5,-2,-5);world.add(rim);
  const soft=new THREE.DirectionalLight(0xa6cfff,1.4);soft.position.set(2,1,6);world.add(soft);
  const sculpt=new THREE.Group();world.add(sculpt);
  const metal=new THREE.MeshStandardMaterial({color:0x303b4d,metalness:.93,roughness:.29,envMapIntensity:1.45});
  const alloy=new THREE.MeshStandardMaterial({color:0x9fb6d9,metalness:.88,roughness:.26,envMapIntensity:1.2});
  const dark=new THREE.MeshStandardMaterial({color:0x121c2a,metalness:.53,roughness:.35});
  const silicon=new THREE.MeshStandardMaterial({color:0x213d61,metalness:.47,roughness:.33,envMapIntensity:1.35});
  const lidT=createTexture(drawLid),boardT=createTexture(boardTexture);
  const capFront=new THREE.MeshStandardMaterial({map:lidT,metalness:.22,roughness:.47,envMapIntensity:.6});
  const boardFront=new THREE.MeshStandardMaterial({map:boardT,metalness:.32,roughness:.47});
  const cardGeom=rounded(3.55,3.55,.15,.17);
  const back=new THREE.Mesh(cardGeom,metal);back.position.z=-.55;sculpt.add(back);
  const board=new THREE.Mesh(rounded(3.8,3.8,.10,.10),dark);board.position.z=-.34;sculpt.add(board);
  const pins=new THREE.Group();const pinGeom=new THREE.BoxGeometry(.09,.28,.12);
  // Pins in one instanced draw call, forming a genuine processor package.
  const pinMesh=new THREE.InstancedMesh(pinGeom,alloy,64);const dummy=new THREE.Object3D();
  for(let side=0;side<4;side++)for(let i=0;i<16;i++){const t=(i-7.5)*.215;const j=side*16+i;dummy.position.set(side===0?t:side===1?2.01:side===2?t:-2.01,side===0?2.01:side===1?t:side===2?-2.01:t,0);dummy.rotation.set(0,0,side%2?Math.PI/2:0);dummy.updateMatrix();pinMesh.setMatrixAt(j,dummy.matrix)}
  pins.add(pinMesh);board.add(pins);
  const traces=new THREE.Mesh(new THREE.PlaneGeometry(3.58,3.58),boardFront);traces.position.z=.06;board.add(traces);
  const die=new THREE.Mesh(rounded(1.63,1.63,.18,.075),silicon);die.position.z=.04;sculpt.add(die);
  const dieFace=createTexture((c,w,h)=>{c.fillStyle="#1b304e";c.fillRect(0,0,w,h);for(let x=0;x<9;x++)for(let y=0;y<9;y++){c.fillStyle=(x+y)%3===0?"#a5c9fc":"#4776b1";c.fillRect(55+x*105,55+y*105,80,82)}c.strokeStyle="#c3ddff";c.lineWidth=6;c.strokeRect(13,13,w-26,h-26)});
  const diePlane=new THREE.Mesh(new THREE.PlaneGeometry(1.55,1.55),new THREE.MeshStandardMaterial({map:dieFace,metalness:.5,roughness:.25}));diePlane.position.z=.11;die.add(diePlane);
  const frame=new THREE.Group();sculpt.add(frame);frame.position.z=.22;
  const frameGeomH=new THREE.BoxGeometry(3.64,.16,.12),frameGeomV=new THREE.BoxGeometry(.16,3.32,.12);
  for(const s of [-1,1]){const h=new THREE.Mesh(frameGeomH,alloy);h.position.y=s*1.74;frame.add(h);const v=new THREE.Mesh(frameGeomV,alloy);v.position.x=s*1.74;frame.add(v)}
  const lid=new THREE.Group();sculpt.add(lid);lid.position.z=.47;const cap=new THREE.Mesh(rounded(3.41,3.41,.24,.18),metal);lid.add(cap);
  const capEdge=new THREE.Mesh(rounded(3.36,3.36,.06,.16),alloy);capEdge.position.z=.128;lid.add(capEdge);
  const inscription=new THREE.Mesh(new THREE.PlaneGeometry(3.22,3.22),capFront);inscription.position.z=.168;lid.add(inscription);
  // Low-key particles and thin scanning rings, actual world-space depth.
  const points=new Float32Array(100*3);for(let i=0;i<100;i++){const a=i*2.399963,rad=2.7+(i%17)/7;points[i*3]=Math.cos(a)*rad;points[i*3+1]=Math.sin(a)*rad;points[i*3+2]=Math.sin(i*1.83)*2.9;}
  const dotsG=new THREE.BufferGeometry();dotsG.setAttribute("position",new THREE.BufferAttribute(points,3));
  const dots=new THREE.Points(dotsG,new THREE.PointsMaterial({color:0x8ab9fb,size:.028,transparent:true,opacity:.54,sizeAttenuation:true}));world.add(dots);
  const ringM=new THREE.MeshBasicMaterial({color:0x8ab9fb,transparent:true,opacity:.16});
  const ringG=new THREE.TorusGeometry(3.4,.009,5,100);const ringOne=new THREE.Mesh(ringG,ringM);ringOne.rotation.set(.5,.2,0);ringOne.position.z=-.95;world.add(ringOne);
  const ringTwo=new THREE.Mesh(ringG,ringM);ringTwo.rotation.set(-.5,.4,.2);ringTwo.scale.setScalar(1.13);ringTwo.position.z=-1.3;world.add(ringTwo);
  // All active product views are physical textured display objects. Preview images
  // are loaded only for the active project and its neighbours.
  // Scroll-resolved molten data stream: faceted silver-blue droplets, with actual
  // perspective, between the exposed silicon and the first physical screen.
  // A single instanced draw call; no translucent postprocessing or video.
  const pourPath=new THREE.CubicBezierCurve3(new THREE.Vector3(-.65,.53,.7),new THREE.Vector3(-2.3,2.1,2.85),new THREE.Vector3(2.15,-2.7,2.45),new THREE.Vector3(.10,.12,.8));
  const beadMaterial=new THREE.MeshStandardMaterial({color:0xa5ceff,metalness:.72,roughness:.21,emissive:0x427fda,emissiveIntensity:.27,envMapIntensity:1.3});
  const pour=new THREE.InstancedMesh(new THREE.SphereGeometry(1,9,7),beadMaterial,88);
  pour.frustumCulled=false;pour.visible=false;world.add(pour);
  const beadDummy=new THREE.Object3D(),beadPos=new THREE.Vector3(),beadTangent=new THREE.Vector3(),beadUp=new THREE.Vector3(0,1,0);
  const loader=new THREE.TextureLoader(),loaded=new Set<number>(),texs:THREE.Texture[]=[];
  const projectGroups:THREE.Group[]=[],screenSurfaces:THREE.Mesh<THREE.PlaneGeometry,THREE.MeshBasicMaterial>[][]=[];
  const black=new THREE.MeshStandardMaterial({color:0x111824,metalness:.63,roughness:.28});
  const edge=new THREE.MeshStandardMaterial({color:0x8ca4c7,metalness:.89,roughness:.35});
  // Device frames receive scene lighting; screenshots are emissive, color-accurate
  // display surfaces. ACES/exposure must never alter the screenshot pixels.
  const blank=new THREE.MeshBasicMaterial({color:0x293647,toneMapped:false});
  for(let i=0;i<projects.length;i++){
   const g=new THREE.Group();g.visible=false;world.add(g);projectGroups.push(g);
   const urls=previews(projects[i].id),surfaces:THREE.Mesh<THREE.PlaneGeometry,THREE.MeshBasicMaterial>[]=[];
   urls.forEach((url,j)=>{
    const isPhone=urls.length===3;const width=isPhone?1.29:4.58;const height=isPhone?2.91:3.02;
    const holder=new THREE.Group();holder.position.set(isPhone?(j-1)*1.42:0,isPhone?.1*(1-Math.abs(j-1)):0,isPhone?-.16*Math.abs(j-1):0);holder.rotation.y=isPhone?(j-1)*-.09:0;
    const body=new THREE.Mesh(rounded(width+.20,height+.20,.14,isPhone?.13:.10),black);holder.add(body);
    const bezel=new THREE.Mesh(rounded(width+.13,height+.13,.036,isPhone?.10:.07),edge);bezel.position.z=.078;holder.add(bezel);
    const surface=new THREE.Mesh(new THREE.PlaneGeometry(width,height),blank.clone());surface.position.z=.105;holder.add(surface);surfaces.push(surface);
    // Small indicator native to the device rather than a flat CSS overlay.
    const indicator=new THREE.Mesh(new THREE.SphereGeometry(.022,8,8),new THREE.MeshBasicMaterial({color:0xa5d3ff}));
    indicator.position.set(width*.43,-height*.5-.045,.123);holder.add(indicator);g.add(holder);
   });screenSurfaces.push(surfaces);
  }
  blank.dispose();
  let disposed=false,dirty=true;
  const ctx=renderer.getContext(),rendererInfo=ctx.getExtension("WEBGL_debug_renderer_info");
  const software=rendererInfo? /swiftshader|llvmpipe|software/i.test(String(ctx.getParameter(rendererInfo.UNMASKED_RENDERER_WEBGL))):false;
  function loadProject(index:number){
   if(index<0||index>=projects.length||loaded.has(index))return;loaded.add(index);
   previews(projects[index].id).forEach((url,j)=>loader.load(url,tex=>{
    if(disposed){tex.dispose();return}
    tex.colorSpace=THREE.SRGBColorSpace;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.magFilter=THREE.LinearFilter;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    // Contain screenshot with preserved aspect ratio inside the physical display.
    const mesh=screenSurfaces[index][j];const im=tex.image as HTMLImageElement;const w=mesh.geometry.parameters.width,h=mesh.geometry.parameters.height;
    const ratio=im.width/im.height,fit=w/h;if(ratio>fit)mesh.scale.set(1,fit/ratio,1);else mesh.scale.set(ratio/fit,1,1);
    mesh.material.map=tex;mesh.material.color.set(0xffffff);mesh.material.needsUpdate=true;texs.push(tex);dirty=true;
   },undefined,()=>{loaded.delete(index)}));
  }
  loadProject(0);loadProject(1);
  let visible=true,sizeW=1,sizeH=1,isSmall=false,frameId=0,cur=progress.current,prevT=0,pointerX=0,pointerY=0,mouseX=0,mouseY=0,lastCur=NaN,lastX=NaN,lastY=NaN;
  function resize(){sizeW=root!.clientWidth;sizeH=root!.clientHeight;if(sizeW<1||sizeH<1)return;isSmall=sizeW<650;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,software?1:isSmall?1.5:2));dirty=true;renderer.setSize(sizeW,sizeH,false);cam.aspect=sizeW/sizeH;cam.updateProjectionMatrix()}
  const ro=new ResizeObserver(resize);ro.observe(root);resize();
  const observer=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible&&!frameId){dirty=true;frameId=requestAnimationFrame(tick)}},{threshold:.01});observer.observe(root);
  const pointer=(e:PointerEvent)=>{const b=root.getBoundingClientRect();pointerX=clamp((e.clientX-b.left)/Math.max(1,b.width),0,1)*2-1;pointerY=clamp((e.clientY-b.top)/Math.max(1,b.height),0,1)*2-1};
  const leave=()=>{pointerX=0;pointerY=0};
  const stage=stageRef.current;stage?.addEventListener("pointermove",pointer,{passive:true});stage?.addEventListener("pointerleave",leave,{passive:true});
  function tick(t:number){
   frameId=0;if(disposed||!visible)return;
   const dt=Math.min(.2,prevT?(t-prevT)/1000:1/60);prevT=t;const damp=1-Math.exp(-dt*8.5);cur=mix(cur,progress.current,damp);if(Math.abs(cur-progress.current)<.0008)cur=progress.current;
   mouseX=mix(mouseX,pointerX,Math.min(1,dt*5));mouseY=mix(mouseY,pointerY,Math.min(1,dt*5));
   if(Math.abs(mouseX-pointerX)<.001)mouseX=pointerX;if(Math.abs(mouseY-pointerY)<.001)mouseY=pointerY;
   if(!dirty&&Math.abs(lastCur-cur)<.0008&&Math.abs(lastX-mouseX)<.001&&Math.abs(lastY-mouseY)<.001){frameId=requestAnimationFrame(tick);return}
   lastCur=cur;lastX=mouseX;lastY=mouseY;dirty=false;
   const expand=ease(cur/1.02),reveal=ease((cur-.72)/1.28),settle=ease((cur-1.13)/.87);
   // The original solid object disassembles in true world space. Its cap moves
   // towards the camera and briefly blocks the optical path before rotating away.
   const pass=Math.sin(Math.PI*ease((cur-.28)/1.26));
   sculpt.position.set(mix(.04,-1.42,settle),mix(.06,-.48,settle),mix(-.12,-2.05,settle));
   sculpt.rotation.set(mix(-.29,-.17,expand)+mouseY*.075,mix(.5,-.24,expand)+mouseX*.08,mix(-.08,.22,expand)+.018*Math.sin(cur*.9));
   sculpt.scale.setScalar(mix(1,.57,settle));
   back.position.z=-.55-expand*.82;board.position.set(-.10*expand,-.25*expand,-.34-expand*.25);
   frame.position.set(.48*expand,.29*expand,.22+expand*.81);
   frame.rotation.set(.27*expand,-.15*expand,.22*expand);
   die.position.set(-.03*expand,.20*expand,.04+expand*.54);
   lid.position.set(1.65*reveal+.50*pass,1.55*expand-.2*reveal,.47+1.6*pass+.42*expand);
   lid.rotation.set(-.73*reveal,-.85*reveal,.15*expand);
   const stream=ease((cur-.41)/1.55),streamFade=1-ease((cur-1.30)/.62);
   pour.visible=stream>.006&&streamFade>.006;
   if(pour.visible){
    for(let j=0;j<88;j++){
     const lane=j%3,order=Math.floor(j/3),part=(order/29)*stream;
     pourPath.getPoint(clamp(part),beadPos);pourPath.getTangent(clamp(part),beadTangent);
     const spread=.11*Math.sin(part*Math.PI)*(lane-1);beadPos.x+=spread;beadPos.y+=spread*.36;beadPos.z+=spread*.75;
     beadDummy.position.copy(beadPos);beadDummy.quaternion.setFromUnitVectors(beadUp,beadTangent);
     const taper=(.45+.55*Math.sin(Math.PI*clamp(part))*Math.sin(Math.PI*clamp(part)))*streamFade;
     const size=(lane===1?.064:.032)*taper*ease((stream-part)*11+.15);
     beadDummy.scale.set(size,size*(lane===1?2.3:1.45),size);beadDummy.updateMatrix();pour.setMatrixAt(j,beadDummy.matrix);
    }pour.instanceMatrix.needsUpdate=true;
   }
   const idx=clamp(Math.round(cur-2),0,projects.length-1);loadProject(idx-1);loadProject(idx);loadProject(idx+1);
   for(let i=0;i<projectGroups.length;i++){
    const g=projectGroups[i],d=i-(cur-2);g.visible=cur>.80&&Math.abs(d)<2.1;if(!g.visible)continue;
    const near=ease(1-clamp(Math.abs(d)/1.65));
    const angle=d*1.35;
    // Different screens start behind the silicon assembly, arc past its edge,
    // then turn front-facing when they occupy the visual focal plane.
    g.position.set(Math.sin(angle)*3.15+(1-settle)*-.12,.16+Math.cos(angle*.85)*.18+(1-settle)*-.78, .92-2.65*(1-Math.cos(angle))-(1-settle)*4.6);
    g.rotation.set(.05+Math.abs(d)*.12,Math.sin(angle)*-.93,-.055*Math.sin(angle));
    g.scale.setScalar((.68+near*.34)*mix(.52,1,settle));
   }
   ringOne.rotation.z=cur*.10;ringTwo.rotation.z=-cur*.08;dots.rotation.y=cur*.075;
   const portraitAspect=cam.aspect<.94;
   const distance=(portraitAspect?10.2:cam.aspect<1.15?9.25:8.8);
   // A real camera pushes into the package, sweeps around its foreground lid
   // and settles at a close 3/4 angle where the delivered projects emerge.
   cam.position.set(mix(4.15, .58, reveal)+mouseX*.13,mix(2.45,.46,reveal)-mouseY*.11,distance-.82*pass+mix(0,-.42,settle));
   cam.lookAt(mix(.10,.0,settle),mix(.1,.08,settle),0);
   renderer.render(world,cam);
   if(statusRef.current!=="ready"){statusRef.current="ready";setStatus("ready")}
   frameId=requestAnimationFrame(tick);
  }
  const statusRef={current:"loading"};
  const visibility=()=>{if(document.hidden){if(frameId)cancelAnimationFrame(frameId);frameId=0}else if(visible&&!frameId){prevT=0;frameId=requestAnimationFrame(tick)}};
  document.addEventListener("visibilitychange",visibility);
  const loss=(event:Event)=>{event.preventDefault();if(frameId)cancelAnimationFrame(frameId);frameId=0;visible=false;setStatus("fallback")};
  renderer.domElement.addEventListener("webglcontextlost",loss);
  frameId=requestAnimationFrame(tick);
  return()=>{disposed=true;if(frameId)cancelAnimationFrame(frameId);ro.disconnect();observer.disconnect();stage?.removeEventListener("pointermove",pointer);stage?.removeEventListener("pointerleave",leave);document.removeEventListener("visibilitychange",visibility);renderer.domElement.removeEventListener("webglcontextlost",loss);
    world.traverse((o)=>{if(o instanceof THREE.Mesh||o instanceof THREE.Points){o.geometry?.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>m.dispose())}});texs.forEach(tex=>tex.dispose());[lidT,boardT,dieFace].forEach(tex=>tex.dispose());envRT.dispose();renderer.dispose();renderer.forceContextLoss();if(renderer.domElement.parentNode===root)root.removeChild(renderer.domElement);
  };
 },[progress,stageRef,reduced]);
 return <div ref={host} data-forge-render-state={status} aria-hidden="true" style={{position:"absolute",inset:0,overflow:"hidden",isolation:"isolate"}}>
   {status!=="ready"&&fallback({active})}
 </div>
}
