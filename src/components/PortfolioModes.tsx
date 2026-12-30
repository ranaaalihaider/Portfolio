"use client";

import { useEffect,useLayoutEffect,useRef,useState,useSyncExternalStore } from "react";
import { ArrowRight, Check, Clapperboard, Images, LayoutGrid, Box } from "lucide-react";
import dynamic from "next/dynamic";
import CinematicPortfolio from "./CinematicPortfolio";
import ExhibitionPortfolio from "./ExhibitionPortfolio";

import styles from "./PortfolioModes.module.css";

const ForgePortfolio=dynamic(()=>import("./ForgePortfolio"),{ssr:false,loading:()=> <main className={styles.boot} aria-busy="true" aria-label="Loading Forge 3D"><div className={styles.bootMark}><span>AH<i>.</i></span><small>FORGE / THREE DIMENSIONS</small><div className={styles.bootLine}/><p>Assembling the experience</p></div></main>});
type Mode="cinematic"|"exhibition"|"forge";
const KEY="alihaider-portfolio-ui-v2";
const INTRO_KEY="alihaider-portfolio-picker-v4";
const EVENT="alihaider-ui-change";
const OPTIONS=[
 {id:"cinematic" as const,label:"Cinematic",icon:Clapperboard,subtitle:"A cinematic scroll story",brief:"Portrait, depth & visual storytelling",number:"01"},
 {id:"exhibition" as const,label:"Exhibition",icon:Images,subtitle:"A 3D project gallery",brief:"Seven rooms & interactive exhibits",number:"02"},
 {id:"forge" as const,label:"Forge",icon:Box,subtitle:"A spatial 3D experience",brief:"Scroll through a transforming software core",number:"03"},
];
function parseMode(value:string|null):Mode|null{
 if(value==="cinematic"||value==="exhibition"||value==="forge")return value;
 if(value==="kinetic")return "forge";
 return value==="universe"?"exhibition":null;
}
function readMode():Mode{
 const urlMode=parseMode(new URLSearchParams(window.location.search).get("ui"));
 if(urlMode)return urlMode;
 try{return parseMode(localStorage.getItem(KEY))||"cinematic"}catch{return "cinematic"}
}
function subscribe(onChange:()=>void){
 window.addEventListener(EVENT,onChange);window.addEventListener("storage",onChange);window.addEventListener("popstate",onChange);
 return()=>{window.removeEventListener(EVENT,onChange);window.removeEventListener("storage",onChange);window.removeEventListener("popstate",onChange)}
}
function ModeChooser({selected,onPreview,onDone,onDismiss}:{selected:Mode;onPreview:(m:Mode)=>void;onDone:()=>void;onDismiss:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=ref.current;d?.showModal();return()=>{d?.close()}},[]);
 return <dialog ref={ref} className={styles.chooser} aria-labelledby="mode-picker-title" onCancel={e=>{e.preventDefault();onDismiss()}} onKeyDown={e=>e.stopPropagation()}>
  <div className={styles.chooserPanel}>
   <div className={styles.chooserEyebrow}><span><i/> ALI HAIDER / PORTFOLIO</span><span>01—03 / LIVE PREVIEW</span></div>
   <h2 id="mode-picker-title">Choose your<br/>experience<span>.</span></h2>
   <p>Same work. Three ways to explore. Select a design to preview it live behind this window.</p>
   <div className={styles.choices} role="group" aria-label="Preview a portfolio UI">
    {OPTIONS.map(({id,label,icon:Icon,subtitle,brief,number})=><button key={id} type="button" className={styles.choice} data-preview={id} aria-label={`Preview ${label}`} aria-pressed={selected===id} onClick={()=>onPreview(id)}><div className={styles.choiceArt}><span>{number}</span><Icon size={32}/><i/>{selected===id&&<b aria-hidden><Check size={15}/></b>}</div><div className={styles.choiceCopy}><strong>{label}</strong><span>{subtitle}</span><small>{brief}</small></div></button>)}
   </div>
   <div className={styles.chooserBottom}><span><i/> Preview: <strong>{OPTIONS.find(o=>o.id===selected)?.label}</strong></span><button type="button" className={styles.chooserDone} onClick={onDone}>Done, let's explore <ArrowRight size={18}/></button></div>
  </div>
 </dialog>
}
export default function PortfolioModes(){
 const mode=useSyncExternalStore(subscribe,readMode,()=>null as Mode|null);
 const [preview,setPreview]=useState<Mode|null>(null);
 const [chooserOpen,setChooserOpen]=useState(false);
 const initialized=useRef(false),switched=useRef(false);
 const effectiveMode=preview||mode;
 useEffect(()=>{
  if(mode===null||initialized.current)return;initialized.current=true;
  // First-time visitors on the homepage discover all three experiences.
  // Explicit shared mode links remain direct and saved choices do not prompt again.
  let already=false;try{already=localStorage.getItem(INTRO_KEY)==="done"}catch{}
  const explicit=parseMode(new URLSearchParams(location.search).get("ui"));
  if(!already&&!explicit){setPreview(mode);setChooserOpen(true)}
 },[mode]);
 useLayoutEffect(()=>{
  if(!switched.current)return;switched.current=false;
  window.scrollTo({top:0,left:0,behavior:"instant"});document.documentElement.scrollTop=0;document.documentElement.scrollLeft=0;document.body.scrollTop=0;document.body.scrollLeft=0;
  const frame=requestAnimationFrame(()=>{
   window.scrollTo({top:0,left:0,behavior:"instant"});document.documentElement.scrollTop=0;document.documentElement.scrollLeft=0;document.body.scrollTop=0;document.body.scrollLeft=0;
   if(!chooserOpen)document.querySelector<HTMLButtonElement>(`[data-ui-mode="${effectiveMode}"]`)?.focus({preventScroll:true});
  });
  return()=>cancelAnimationFrame(frame)
 },[effectiveMode,chooserOpen]);
 const commit=(next:Mode)=>{
  switched.current=true;
  try{localStorage.setItem(KEY,next);localStorage.setItem(INTRO_KEY,"done")}catch{}
  const url=new URL(location.href);url.searchParams.set("ui",next);url.searchParams.delete("room");url.hash="";
  history.replaceState(history.state,"",url);dispatchEvent(new Event(EVENT));
  setPreview(null);setChooserOpen(false)
 };
 const openChooser=()=>{if(!effectiveMode)return;setPreview(effectiveMode);setChooserOpen(true)};
 const previewMode=(next:Mode)=>{if(next===effectiveMode)return;switched.current=true;setPreview(next)};
 if(effectiveMode===null)return <main className={styles.boot} aria-busy="true" aria-label="Loading portfolio"><div className={styles.bootMark}><span>AH<i>.</i></span><small>ALI HAIDER / PORTFOLIO</small><div className={styles.bootLine}/><p>Preparing your experience</p></div><noscript><p>Ali Haider • Software engineer. <a href="/cv.pdf">Download CV</a> · <a href="/products">Software products</a></p></noscript></main>;
 const switcher=<div className={styles.switcher} role="group" aria-label="Switch portfolio UI">
  <button className={styles.pickerButton} type="button" onClick={openChooser} aria-label="Choose portfolio experience" title="Choose portfolio experience"><LayoutGrid size={14}/><span>SWITCH UI</span></button>
  {OPTIONS.map(({id,label,icon:Icon,subtitle})=><button key={id} data-ui-mode={id} type="button" aria-pressed={effectiveMode===id} onClick={()=>{if(effectiveMode!==id)commit(id)}} title={subtitle}><Icon size={16}/><span>{label}</span></button>)}
 </div>;
 return <>
 {effectiveMode==="exhibition"?<ExhibitionPortfolio switcher={switcher}/>:effectiveMode==="forge"?<ForgePortfolio switcher={switcher}/>:<CinematicPortfolio switcher={switcher}/>}
 {chooserOpen&&<ModeChooser selected={effectiveMode} onPreview={previewMode} onDone={()=>commit(effectiveMode)} onDismiss={()=>{switched.current=true;setPreview(null);setChooserOpen(false)}}/>}
 </>
}
