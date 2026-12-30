"use client";
import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import css from "./CinematicPortfolio.module.css";
const MODEL="/images/portfolio-motion/ali-cinematic-likeness.glb";
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
export default function CinematicAvatar3D({x,y,reduced}:{x:MotionValue<number>;y:MotionValue<number>;reduced:boolean|null}){
 const host=useRef<HTMLDivElement>(null),fallback=useRef<HTMLImageElement>(null);
 useEffect(()=>{
  const root=host.current,img=fallback.current;if(!root||!img)return;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});}catch{return;}
  renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;
  const canvas=renderer.domElement;canvas.className=css.portrait;canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none;filter:none";canvas.setAttribute("aria-hidden","true");canvas.dataset.avatar3d="true";root.appendChild(canvas);
  const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(32,1,.05,40);
  // A camera frames the upper body, but the loaded GLB is a complete 360° figure.
  camera.position.set(0,3.60,4.88);camera.lookAt(0,3.28,0);
  scene.add(new THREE.HemisphereLight(0xe7efff,0xa69893,2.05));
  const light=(color:number,intensity:number,pos:number[])=>{const l=new THREE.DirectionalLight(color,intensity);l.position.set(pos[0],pos[1],pos[2]);scene.add(l);return l};
  light(0xffe5ce,1.85,[.8,5,5]);light(0xb8c9ff,1.55,[-2,3,4]);light(0x3b65ff,2.35,[-3,3,-2]);light(0xff8b4d,2.45,[3,4,-3]);
  let disposed=false,visible=true,ready=false,raf=0,lastTime=0;let model:THREE.Group|null=null,head:THREE.Object3D|null=null,torso:THREE.Object3D|null=null,leftEye:THREE.Object3D|null=null,rightEye:THREE.Object3D|null=null;
  const coarse=matchMedia("(pointer: coarse)").matches;
  const gazeDisabled=Boolean(reduced)||coarse;
  const showFallback=()=>{if(!disposed){img.style.opacity="1";canvas.style.opacity="0";canvas.dataset.avatarReady="false"}};
  const resize=()=>{const w=root.clientWidth,h=root.clientHeight;if(w<=0||h<=0)return;const pixelRatio=Math.min(devicePixelRatio||1,1.5,1080/w,1450/h);renderer.setPixelRatio(pixelRatio);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();queue()};
  const look=(v:number)=>clamp(v,-1,1);
  const deg=(n:number)=>n*Math.PI/180;
  const pose=(o:THREE.Object3D|null,targetX:number,targetY:number,targetZ:number,k:number)=>{if(!o)return 0;o.rotation.x=THREE.MathUtils.lerp(o.rotation.x,targetX,k);o.rotation.y=THREE.MathUtils.lerp(o.rotation.y,targetY,k);o.rotation.z=THREE.MathUtils.lerp(o.rotation.z,targetZ,k);return Math.max(Math.abs(o.rotation.x-targetX),Math.abs(o.rotation.y-targetY),Math.abs(o.rotation.z-targetZ))};
  function tick(time:number){raf=0;if(disposed||!visible||!ready||!head||!torso||!leftEye||!rightEye)return;const dt=Math.min(.18,lastTime?(time-lastTime)/1000:1/60);lastTime=time;const dx=gazeDisabled?0:look(x.get()),dy=gazeDisabled?0:look(y.get());
   // Eyes react first. Shoulders lag; the rigid head rotates about its actual neck pivot.
   // Independent eyeball rotations follow the residual direction after the head turns.
   const bodyY=dx*deg(6),bodyX=dy*deg(1.5),headY=dx*deg(22),headX=dy*deg(11),eyeY=dx*deg(9),eyeX=dy*deg(6);
   const e=1-Math.exp(-dt*16),h=1-Math.exp(-dt*9),t=1-Math.exp(-dt*5.5);
   let error=pose(torso,bodyX,bodyY,-dx*deg(.9),t);error=Math.max(error,pose(head,headX,headY,-dx*deg(1.2),h));
   // Eye balls and attached iris/pupil meshes really rotate in 3D as a unit.
   error=Math.max(error,pose(leftEye,eyeX,eyeY+deg(.6),0,e),pose(rightEye,eyeX,eyeY-deg(.6),0,e));
   renderer.render(scene,camera);canvas.dataset.headYaw=head.rotation.y.toFixed(3);canvas.dataset.eyeYaw=leftEye.rotation.y.toFixed(3);canvas.dataset.torsoYaw=torso.rotation.y.toFixed(3);
   if(error>.0012)queue();
  }
  function queue(){if(!raf&&!disposed&&visible&&ready)raf=requestAnimationFrame(tick)}
  const loader=new GLTFLoader();loader.load(MODEL,gltf=>{
   if(disposed){disposeModel(gltf.scene);return;}
   model=gltf.scene;head=model.getObjectByName("HeadPivot")??null;torso=model.getObjectByName("TorsoPivot")??null;leftEye=model.getObjectByName("EyeLeft")??null;rightEye=model.getObjectByName("EyeRight")??null;
   if(!head||!torso||!leftEye||!rightEye){disposeModel(model);model=null;showFallback();return;}
   scene.add(model);ready=true;resize();renderer.render(scene,camera);canvas.style.opacity="1";img.style.opacity="0";canvas.dataset.avatarReady="true";queue();
  },undefined,showFallback);
  function disposeModel(o:THREE.Object3D){o.traverse(node=>{if(node instanceof THREE.Mesh){node.geometry.dispose();for(const m of Array.isArray(node.material)?node.material:[node.material])m.dispose()}})}
  const unx=x.on("change",queue),uny=y.on("change",queue);const ro=new ResizeObserver(resize);ro.observe(root);resize();
  const observer=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible){lastTime=0;queue()}else if(raf){cancelAnimationFrame(raf);raf=0;}},{threshold:.01});observer.observe(root);
  const onLost=(event:Event)=>{event.preventDefault();ready=false;showFallback();};canvas.addEventListener("webglcontextlost",onLost);
  return()=>{disposed=true;if(raf)cancelAnimationFrame(raf);unx();uny();ro.disconnect();observer.disconnect();canvas.removeEventListener("webglcontextlost",onLost);if(model){scene.remove(model);disposeModel(model)}renderer.dispose();canvas.remove();img.style.opacity="1";};
 },[x,y,reduced]);
 return <div ref={host} style={{width:"100%",height:"100%",position:"relative",display:"grid",placeItems:"center"}}><img ref={fallback} src="/images/portfolio-motion/ali-cinematic-hd.webp" alt="Cinematic studio portrait of Ali Haider" width={1105} height={1423} fetchPriority="high" loading="eager" decoding="async" className={css.portrait}/></div>;
}
