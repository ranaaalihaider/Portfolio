"use client";

import { useCallback,useEffect,useRef,useState,type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence,MotionConfig,motion,useMotionValue,useReducedMotion,useSpring,useTransform } from "framer-motion";
import { ArrowDown,ArrowLeft,ArrowRight,ArrowUpRight,Download,Images,Menu,X,Layers,Box,Grid3X3,User,Mail,Terminal,Maximize2,ChevronRight,Compass } from "lucide-react";
import { personalInfo,projects,skills,services,timeline } from "@/data/portfolio";
import { liveProducts } from "@/data/products";
import { useLiveProductVersion } from "@/hooks/useLiveProductVersion";
import css from "./ExhibitionPortfolio.module.css";
type Project=(typeof projects)[number];
type Room="atrium"|"work"|"products"|"stack"|"about"|"services"|"contact";
const rooms:{id:Room,label:string,icon:typeof Box,subtitle:string}[]=[
{id:"atrium",label:"Atrium",icon:Compass,subtitle:"Welcome to the exhibition"},
{id:"work",label:"Exhibits",icon:Grid3X3,subtitle:"13 software projects"},
{id:"products",label:"Showroom",icon:Box,subtitle:"Published software"},
{id:"stack",label:"Workshop",icon:Terminal,subtitle:"Skills & tools"},
{id:"about",label:"Story",icon:User,subtitle:"About the engineer"},
{id:"services",label:"Studio",icon:Layers,subtitle:"Capabilities & services"},
{id:"contact",label:"Connect",icon:Mail,subtitle:"Get in touch"},
];
const fmt=(n:number)=>String(n).padStart(2,"0");
const labelFor=(s:string)=>s.split("/").pop()?.replace(/\.[^.]+$/,"").replace(/[-_]/g," ")||"Screenshot";
const extras:Record<keyof typeof skills,string[]>={Frontend:["Next.js","TypeScript","Tailwind CSS","Vite"],Backend:["Python","FastAPI","CI/CD"],Databases:["Oracle Database","Oracle APEX","PostgreSQL","Supabase","SQLite","Firebase"],MobileDevelopment:["Dart","Android Studio","Kotlin"],ProgrammingLanguages:["Python","TypeScript","Dart","C++","SQL"],AIML:["MediaPipe","Computer Vision","LLM integration"],ToolsPlatforms:["Docker","Kubernetes","Jenkins","Vercel","Railway","Cloudflare","Automations","Antigravity","Claude","ChatGPT","Dot by GPT","Skydive"]};
const skillNames={Frontend:"Frontend",Backend:"Backend",Databases:"Databases",MobileDevelopment:"Mobile",ProgrammingLanguages:"Languages",AIML:"AI & ML",ToolsPlatforms:"Cloud & tools"};
const skillEntries=Object.keys(skills) as (keyof typeof skills)[];
const contact=[["Email",personalInfo.email,`mailto:${personalInfo.email}`],["GitHub","@ranaaalihaider",personalInfo.github],["LinkedIn","Rana Ali Haider",personalInfo.linkedin],["WhatsApp",personalInfo.phone,`https://wa.me/${personalInfo.phone.replace(/\D/g,"")}`]];
function Out({href,children,className}:{href:string;children:ReactNode;className?:string}){return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<ArrowUpRight size={15}/></a>}
function RoomHeading({number,title,subtitle}:{number:string;title:string;subtitle:string}){return <div className={css.roomHeading}><span>ROOM {number} <i/> {subtitle.toUpperCase()}</span><h1>{title}<i>.</i></h1></div>}
function Modal({children,onClose,label}:{children:ReactNode;onClose:()=>void;label:string}){const ref=useRef<HTMLDialogElement>(null);useEffect(()=>{const prev=document.activeElement as HTMLElement|null;const node=ref.current;node?.showModal();return()=>{node?.close();prev?.focus()}},[]);return <dialog ref={ref} className={css.modal} aria-label={label} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}><div className={css.modalBody}><button className={css.modalClose} type="button" aria-label="Close dialog" onClick={onClose} autoFocus><X size={23}/></button>{children}</div></dialog>}
function CaseStudy({project,onClose}:{project:Project;onClose:()=>void}){
 const[shot,setShot]=useState(0);const n=project.screenshots.length;const move=useCallback((d:number)=>setShot(i=>(i+d+n)%n),[n]);useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();move(e.key==="ArrowRight"?1:-1)}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[move]);
 return <Modal onClose={onClose} label={`${project.title} case study`}><div className={css.caseHead}><small>EXHIBIT / {project.type}</small><h2>{project.title}</h2></div><div className={css.caseGrid}><div><div className={css.caseImage}>{mobileExhibits.has(project.id)?<div className={css.mobileCaseImage}>{project.screenshots.slice(Math.max(0,Math.min(n-3,shot-1)),Math.max(0,Math.min(n-3,shot-1))+3).map(src=>{const i=project.screenshots.indexOf(src);return <button key={src} type="button" aria-pressed={shot===i} aria-label={`Focus screenshot ${i+1}`} onClick={()=>setShot(i)}><img src={src} alt={`${project.title}: ${labelFor(src)}`}/></button>})}</div>:<img src={project.screenshots[shot]} alt={`${project.title}: ${labelFor(project.screenshots[shot])}`}/>}</div><div className={css.caseControls}><span aria-live="polite">{fmt(shot+1)} / {fmt(n)} · {labelFor(project.screenshots[shot])}</span><button type="button" aria-label="Previous screenshot" onClick={()=>move(-1)}><ArrowLeft size={20}/></button><button type="button" aria-label="Next screenshot" onClick={()=>move(1)}><ArrowRight size={20}/></button><Out href={project.screenshots[shot]} className={css.fullRes}>Full size</Out></div><div className={css.caseThumbs}>{project.screenshots.map((src,i)=><button type="button" key={src} aria-label={`Show screenshot ${i+1}`} aria-pressed={i===shot} onClick={()=>setShot(i)}><img src={src} alt="" loading="lazy"/></button>)}</div></div><aside><h3>Overview</h3><p>{project.description}</p><h3>Features</h3><ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul><h3>Stack</h3><div className={css.caseTags}>{project.technologies.map(t=><span key={t}>{t}</span>)}</div><div className={css.buttonRow}>{project.link&&<Out className={css.darkButton} href={project.link}>Open live website</Out>}{project.github&&<Out className={css.lightButton} href={project.github}>GitHub</Out>}</div></aside></div></Modal>
}
function ProjectIndex({active,onSelect,onClose}:{active:number;onSelect:(i:number)=>void;onClose:()=>void}){return <Modal label="All projects" onClose={onClose}><div className={css.caseHead}><small>EXHIBITION DIRECTORY</small><h2>13 exhibits</h2></div><div className={css.projectIndex}>{projects.map((p,i)=><button key={p.id} type="button" aria-pressed={i===active} onClick={()=>{onSelect(i);onClose()}}><img src={p.screenshots[0]} alt="" loading="lazy"/><span>{fmt(i+1)}<strong>{p.title}</strong><small>{p.type}</small></span><ArrowUpRight size={17}/></button>)}</div></Modal>}
function Atrium({enter,openProject,paused}:{enter:()=>void;openProject:(i:number)=>void;paused:boolean}){
 const reduced=useReducedMotion();return <div className={css.atrium}><div className={css.atriumText}><div className={css.eyebrow}><span/> ALI HAIDER / DIGITAL EXHIBITION</div><h1>THE<br/><em>WORKROOM</em><i>.</i></h1><p>An interactive exhibition of software, built by a human. Walk through the rooms, explore the real projects, open every detail.</p><button type="button" className={css.darkButton} onClick={enter}>Enter exhibition <ArrowRight size={23}/></button><a href="/cv.pdf" download className={css.textLink}>Download CV <Download size={16}/></a></div><div className={css.atriumSculpture} aria-label="Featured project frame installation"><motion.div className={css.sculptureInner} animate={reduced||paused?{y:0,rotateY:0}:{y:[0,-10,0],rotateY:[-12,-5,-12]}} transition={{duration:paused?0:6,repeat:paused?0:Infinity,ease:"easeInOut"}}><div className={css.sculpturePanel} style={{"--tilt":"-14deg","--offset":"-8%","--depth":"-60px"} as React.CSSProperties}><img src="/projects/muhammad-dental-care/dental-home.jpg" alt="Muhammad Dental Care" loading="lazy"/></div><button className={css.sculpturePanelMain} type="button" onClick={()=>openProject(0)} aria-label="Enter GitUni exhibit"><img src="/projects/Gituni/gituni-home.jpg" alt="GitUni interface"/><span>01 / GITUNI <ArrowUpRight size={17}/></span></button><div className={css.sculpturePanel} style={{"--tilt":"16deg","--offset":"10%","--depth":"-115px"} as React.CSSProperties}><MobilePreview id="propbook" title="PropBook"/></div></motion.div><motion.div className={css.avatar} animate={paused||reduced?{}:{y:[0,-5,0]}} transition={{duration:4.8,repeat:paused||reduced?0:Infinity,ease:"easeInOut"}}><img src="/images/portfolio-motion/ali-exhibition-avatar-v2.webp" alt="Stylized 3D avatar of Ali Haider with natural proportions" fetchPriority="high"/><span>ALI HAIDER / YOUR HOST</span></motion.div><div className={css.sculptureShadow}/><span className={css.sculptureLabel}><i/> INSTALLATION 01 / SOFTWARE IN MOTION</span></div><div className={css.atriumStats}><span><strong>13</strong> EXHIBITS</span><span><strong>84</strong> ORIGINAL VISUALS</span><span><strong>07</strong> ROOMS</span></div><div className={css.atriumHint}>SCROLL TO EXPLORE · OR USE ARROW KEYS <ArrowDown size={14}/></div></div>
}
const mobileExhibits=new Set(["civiceyeai","halfway","propbook"]);
// Render original screenshots with their native color and detail.
const previewSet=(id:string)=>projects.find(p=>p.id===id)?.screenshots.slice(0,mobileExhibits.has(id)?3:1)??[];
const preview=(id:string)=>previewSet(id)[0];
function MobilePreview({id,title}:{id:string;title:string}){return <div className={css.mobilePreview} aria-label={`${title}: three app screens`}>{previewSet(id).map((src,i)=><img key={src} src={src} alt={`${title} screen ${i+1}`} decoding="async" draggable={false}/>)}</div>}

const lastExhibit=projects.length-1;
function Exhibits({active,onSelect,onOpen,onIndex,onStep}:{active:number;onSelect:(n:number)=>void;onOpen:()=>void;onIndex:()=>void;onStep:(dir:number)=>void}){
 const p=projects[active];
 return <div className={css.exhibits}><RoomHeading number="02" title="The collection" subtitle="Explore the work"/><button className={css.indexButton} onClick={onIndex}><Grid3X3 size={17}/> All exhibits <span>13</span></button>
 <div className={css.carousel}>
 <div className={css.trackGlow}/>
 {projects.map((item,i)=>{const offset=i-active;const distance=Math.abs(offset);const visible=distance<=2;const bounded=Math.max(-3,Math.min(3,offset));return <button key={item.id} type="button" className={css.exhibitFrame} aria-hidden={!visible} tabIndex={visible?0:-1} disabled={!visible} data-exhibit-active={offset===0?"true":"false"} aria-label={offset===0?`Open ${item.title} case study`:`Select ${item.title}`} style={{transform:`translate3d(${bounded*73}%,0,${offset===0?95:-Math.min(distance,3)*220}px) rotateY(${offset===0?0:offset>0?-27:27}deg) scale(${offset===0?1:.79})`,opacity:visible?1:0,zIndex:5-Math.min(distance,4),pointerEvents:visible?"auto":"none"}} onClick={()=>offset===0?onOpen():onSelect(i)}><div className={css.frameTop}><span><i/> EXHIBIT {fmt(i+1)}</span><Maximize2 size={15}/></div>{visible&&(mobileExhibits.has(item.id)?<MobilePreview id={item.id} title={item.title}/>:<img src={preview(item.id)} alt={item.title} decoding="async" draggable={false}/>)}<div className={css.frameBottom}><span>{item.title}</span><ArrowUpRight size={23}/></div></button>})}
 </div>
 <div className={css.exhibitFooter}><div className={css.exhibitCounter}><strong>{fmt(active+1)}</strong><span>/ {fmt(projects.length)}</span></div><div className={css.exhibitInfo} key={p.id}><small>{p.type}</small><h2>{p.title}</h2><p>{p.description}</p></div><div className={css.exhibitActions}><button className={css.darkButton} onClick={onOpen}>Explore case study <ArrowUpRight size={19}/></button><div className={css.carouselControls}><button aria-label={active===0?"Return to atrium":"Previous exhibit"} onClick={()=>onStep(-1)}><ArrowLeft/></button><span>{active===lastExhibit?"NEXT: SHOWROOM":"SCROLL / ARROWS"}</span><button aria-label={active===lastExhibit?"Continue to showroom":"Next exhibit"} onClick={()=>onStep(1)}><ArrowRight/></button></div></div></div>
 <div className={css.progressDots}>{projects.map((item,i)=><button key={item.id} aria-label={`Select exhibit ${i+1}: ${item.title}`} aria-pressed={i===active} onClick={()=>onSelect(i)}/>)}</div></div>
}
function Showroom(){const p=liveProducts[0];const version=useLiveProductVersion(p.slug,p.version);return <div className={css.standardRoom}><RoomHeading number="03" title="Software in use" subtitle="The showroom"/><div className={css.productScene}><motion.div className={css.productDisplay} initial={{scale:.85,rotateY:18}} animate={{scale:1,rotateY:0}} transition={{duration:.75}}><img src={p.heroImage} alt={p.heroImageAlt}/><span>IN USE / {version}</span></motion.div><article className={css.glassPanel}><small className={css.kicker}>PUBLISHED PRODUCT · {version}</small><h2>{p.name}</h2><p>{p.summary}</p><div className={css.caseTags}>{p.platforms.concat(p.connectivity).map(t=><span key={t}>{t}</span>)}</div><ul>{p.highlights.map(t=><li key={t}>{t}</li>)}</ul><div className={css.buttonRow}><Link className={css.darkButton} href={p.href}>Product & downloads <ArrowUpRight size={18}/></Link>{p.githubReleasesUrl&&<Out href={p.githubReleasesUrl} className={css.lightButton}>GitHub releases</Out>}</div></article></div></div>}
function Workshop(){const [selected,setSelected]=useState<keyof typeof skills>("Frontend");return <div className={css.standardRoom}><RoomHeading number="04" title="The workshop" subtitle="Tools of the craft"/><div className={css.workshopScene}><div className={css.skillRail}>{skillEntries.map((k,i)=><button key={k} aria-pressed={k===selected} onClick={()=>setSelected(k)}><span>{fmt(i+1)}</span>{skillNames[k]}<ChevronRight size={18}/></button>)}</div><motion.div key={selected} className={css.skillBoard} initial={{opacity:0,x:30,rotateY:-8}} animate={{opacity:1,x:0,rotateY:0}}><small className={css.kicker}>TOOLKIT / {fmt(skillEntries.indexOf(selected)+1)}</small><h2>{skillNames[selected]}</h2><div className={css.skillTiles}>{[...new Set([...skills[selected],...extras[selected]])].map((s,i)=><motion.span key={s} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:Math.min(.25,i*.035)}}><small>{fmt(i+1)}</small>{s}</motion.span>)}</div></motion.div></div></div>}
function Story(){const [year,setYear]=useState(timeline.length-1);return <div className={css.standardRoom}><RoomHeading number="05" title="Behind the work" subtitle="Meet the engineer"/><div className={css.storyScene}><div className={css.portraitFrame}><img src="/images/portfolio-motion/ali-cinematic.webp" alt="Ali Haider"/><span>ALI HAIDER · ISLAMABAD, PK</span></div><article className={css.glassPanel}><small className={css.kicker}>INDEPENDENT DEVELOPER / SOFTWARE ENGINEERING</small><h2>Ali Haider</h2><p>{personalInfo.shortIntro}</p><div className={css.education}><strong>{personalInfo.university}</strong><span>{personalInfo.degree} · {personalInfo.studyPeriod}</span><span>Expected graduation: June 2027</span></div><div className={css.yearRail}>{timeline.map((t,i)=><button key={t.year} aria-pressed={i===year} onClick={()=>setYear(i)}>{t.year}</button>)}</div><div className={css.timelineNote} key={year}><strong>{timeline[year].title}</strong><p>{timeline[year].description}</p></div><a className={css.darkButton} href="/cv.pdf" download>Download CV <Download size={17}/></a></article></div></div>}
function Studio({connect}:{connect:()=>void}){return <div className={css.standardRoom}><RoomHeading number="06" title="Build with me" subtitle="The studio"/><div className={css.studioScene}>{services.map((s,i)=><motion.article key={s.title} className={css.servicePlaque} initial={{opacity:0,y:26}} animate={{opacity:1,y:0}} transition={{delay:i*.07}}><span>{fmt(i+1)} / CAPABILITY</span><h2>{s.title}</h2><p>{s.description}</p></motion.article>)}<button className={css.darkButton} onClick={connect}>Start a conversation <ArrowRight size={18}/></button></div></div>}
function Connect(){return <div className={css.standardRoom}><RoomHeading number="07" title="Let's make it real" subtitle="The meeting room"/><div className={css.connectScene}><div className={css.contactHeadline}><small className={css.kicker}>AVAILABLE FOR OPPORTUNITIES & PROJECTS</small><h2>Good work<br/>starts with a<br/><em>conversation.</em></h2><p>Open to jobs, internships, collaborations, and meaningful software projects.</p><a className={css.darkButton} href={`mailto:${personalInfo.email}`}>Email me <ArrowUpRight size={18}/></a></div><div className={css.contactBoard}>{contact.map(([label,value,href])=><Out key={label} href={href} className={css.contactRow}><span>{label}</span><strong>{value}</strong></Out>)}<a className={css.contactRow} href="/cv.pdf" download><span>Résumé</span><strong>Download PDF</strong><Download size={18}/></a></div></div></div>}
function getRoom():Room{if(typeof window==="undefined")return "atrium";const r=new URLSearchParams(location.search).get("room");return rooms.some(x=>x.id===r)?r as Room:"atrium"}
export default function ExhibitionPortfolio({switcher}:{switcher:ReactNode}){
 const [room,setRoom]=useState<Room>("atrium");const [active,setActive]=useState(0);const [caseOpen,setCaseOpen]=useState(false);const [indexOpen,setIndexOpen]=useState(false);const [paused,setPaused]=useState(false);const reduced=useReducedMotion();const roomNum=rooms.findIndex(r=>r.id===room);
 const mx=useMotionValue(0),my=useMotionValue(0);const sx=useSpring(mx,{stiffness:55,damping:25}),sy=useSpring(my,{stiffness:55,damping:25});const bgX=useTransform(sx,[-1,1],[-20,20]),bgY=useTransform(sy,[-1,1],[-12,12]);
 const stage=useRef<HTMLDivElement>(null);const start=useRef<{x:number;y:number;top:number;bottom:boolean}|null>(null);const go=useCallback((next:Room)=>{setRoom(next);const url=new URL(location.href);url.searchParams.set("ui","exhibition");url.searchParams.set("room",next);history.replaceState(history.state,"",url);mx.set(0);my.set(0)},[mx,my]);
 useEffect(()=>{setRoom(getRoom());const back=()=>setRoom(getRoom());window.addEventListener("popstate",back);return()=>window.removeEventListener("popstate",back)},[]);
 // Decode neighbouring original images without eagerly downloading every exhibit.
 useEffect(()=>{const imgs=projects.slice(Math.max(0,active-2),active+3).flatMap(p=>previewSet(p.id)).map(src=>{const img=new Image();img.decoding="async";img.src=src;void img.decode().catch(()=>{});return img});return()=>{void imgs}},[active]);
 useEffect(()=>{stage.current?.scrollTo(0,0)},[room]);
 const step=useCallback((dir:number)=>{
  if(room==="work"){
   if(dir>0&&active===lastExhibit){go("products");return}
   if(dir<0&&active===0){go("atrium");return}
   setActive(i=>Math.max(0,Math.min(lastExhibit,i+dir)));return
  }
  const next=roomNum+dir;
  if(next<0||next>=rooms.length)return;
  if(rooms[next].id==="work")setActive(dir>0?0:lastExhibit);
  go(rooms[next].id)
 },[room,roomNum,active,go]);
 const stepRef=useRef(step);useEffect(()=>{stepRef.current=step},[step]);
 // Treat wheel bursts as deliberate steps, not every individual trackpad delta.
 // A native non-passive handler also handles scrolling over the entire room.
 useEffect(()=>{
  const node=stage.current;if(!node||caseOpen||indexOpen)return;
  let total=0,lastEvent=0,lastMove=0,previousDir=0;
  const wheel=(event:WheelEvent)=>{
   if(event.ctrlKey)return;
   const d=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
   if(Math.abs(d)<1)return;
   const dir=d>0?1:-1,now=performance.now();
   const max=node.scrollHeight-node.clientHeight;
   // Allow ordinary scrolling inside a tall mobile room and nested panels.
   let target=event.target as HTMLElement|null;
   while(target&&target!==node){
    const style=getComputedStyle(target);
    if((style.overflowY==="auto"||style.overflowY==="scroll")&&target.scrollHeight>target.clientHeight+4){
     if((dir>0&&target.scrollTop<target.scrollHeight-target.clientHeight-3)||(dir<0&&target.scrollTop>3))return;
    }
    target=target.parentElement;
   }
   if(max>4&&((dir>0&&node.scrollTop<max-3)||(dir<0&&node.scrollTop>3)))return;
   event.preventDefault();
   if(now-lastEvent>180||dir!==previousDir)total=0;
   lastEvent=now;previousDir=dir;
   // Prevent inertial tails from leaping over a room or skipping projects.
   if(now-lastMove<390){total=0;return}
   total+=Math.abs(d)*(event.deltaMode===1?16:event.deltaMode===2?120:1);
   if(total<46)return;
   total=0;lastMove=now;stepRef.current(dir)
  };
  node.addEventListener("wheel",wheel,{passive:false});
  return()=>node.removeEventListener("wheel",wheel)
 },[caseOpen,indexOpen]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{
  if(caseOpen||indexOpen||e.altKey||e.ctrlKey||e.metaKey||(e.target as HTMLElement)?.matches("input,textarea,select"))return;
  const forward=["ArrowRight","ArrowDown","PageDown"].includes(e.key);
  const back=["ArrowLeft","ArrowUp","PageUp"].includes(e.key);
  if(!forward&&!back)return;
  e.preventDefault();step(forward?1:-1)
 };window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[caseOpen,indexOpen,step]);
 const openProject=(i:number)=>{setActive(i);go("work");setCaseOpen(true)};
 const isStatic=paused||reduced;
 return <MotionConfig reducedMotion={isStatic?"always":"user"}><main id="main-content" className={css.shell} data-exhibition-room={room} data-motion-paused={isStatic?"true":"false"} onPointerMove={e=>{if(isStatic||e.pointerType==="touch")return;mx.set((e.clientX/window.innerWidth-.5)*2);my.set((e.clientY/window.innerHeight-.5)*2)}} onPointerLeave={()=>{mx.set(0);my.set(0)}}>
 <motion.div aria-hidden className={css.hall} style={isStatic?{}:{x:bgX,y:bgY}} animate={isStatic?{scale:1.05}:{scale:room==="atrium"?1.08:room==="work"?1.2:1.13}} transition={{duration:.9}}/><div className={css.hallWash} aria-hidden/><div className={css.gridOverlay} aria-hidden/>
 <header className={css.header}><button className={css.brand} onClick={()=>go("atrium")} aria-label="Return to atrium"><span>AH<span>.</span></span><small>THE<br/>WORKROOM</small></button><div className={css.location}><i/> ISLAMABAD, PK <span> / </span> DIGITAL EXHIBITION</div><div className={css.headerActions}>{switcher}<a className={css.headerCV} href="/cv.pdf" download><Download size={16}/> CV</a></div></header>
 <div className={css.sideMark}><span>AH — 2026 / 27</span><i/><span>ROOM {fmt(roomNum+1)}</span></div>
 <div ref={stage} className={css.stage} onTouchStart={e=>{const n=stage.current;start.current={x:e.touches[0].clientX,y:e.touches[0].clientY,top:n?.scrollTop||0,bottom:!n||n.scrollHeight-n.scrollTop-n.clientHeight<4}}} onTouchEnd={e=>{const s=start.current;start.current=null;if(!s||caseOpen||indexOpen)return;const dx=e.changedTouches[0].clientX-s.x,dy=e.changedTouches[0].clientY-s.y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3&&room==="work"){step(dx<0?1:-1);return}if(Math.abs(dy)<55||Math.abs(dx)>Math.abs(dy))return;if((dy<0&&s.bottom)||(dy>0&&s.top<4))step(dy<0?1:-1)}}>
 <AnimatePresence mode="wait" initial={false}><motion.section key={room} className={css.room} aria-label={rooms[roomNum].subtitle} initial={isStatic?{opacity:1}:{opacity:0,scale:1.035,y:6}} animate={{opacity:1,scale:1,y:0}} exit={isStatic?{opacity:1}:{opacity:0,scale:.985,y:-5}} transition={{duration:isStatic?0:.24,ease:[.2,.8,.2,1]}}>
 {room==="atrium"&&<Atrium enter={()=>{setActive(0);go("work")}} openProject={openProject} paused={!!isStatic}/>}
 {room==="work"&&<Exhibits active={active} onSelect={setActive} onOpen={()=>setCaseOpen(true)} onIndex={()=>setIndexOpen(true)} onStep={step}/>}
 {room==="products"&&<Showroom/>}{room==="stack"&&<Workshop/>}{room==="about"&&<Story/>}{room==="services"&&<Studio connect={()=>go("contact")}/>}
 {room==="contact"&&<Connect/>}</motion.section></AnimatePresence></div>
 <footer className={css.footer}><div className={css.roomIndicator}><span>{fmt(roomNum+1)} <i/> {fmt(rooms.length)}</span><strong>{rooms[roomNum].subtitle}</strong></div><nav aria-label="Exhibition rooms" className={css.dock}>{rooms.map(r=><button key={r.id} type="button" aria-current={r.id===room?"page":undefined} onClick={()=>go(r.id)} title={r.subtitle}><r.icon size={20}/><span>{r.label}</span></button>)}</nav><div className={css.footerTools}><button title="Pause or resume motion" aria-pressed={paused} className={css.motionToggle} onClick={()=>setPaused(p=>!p)}>{paused?"MOTION OFF":"MOTION ON"}<i/></button><button className={css.nextRoom} aria-label="Continue journey" onClick={()=>step(1)} disabled={room==="contact"}><ArrowRight size={23}/></button></div></footer>
 {caseOpen&&<CaseStudy key={projects[active].id} project={projects[active]} onClose={()=>setCaseOpen(false)}/>}
 {indexOpen&&<ProjectIndex active={active} onSelect={setActive} onClose={()=>setIndexOpen(false)}/>}
 </main></MotionConfig>
}
