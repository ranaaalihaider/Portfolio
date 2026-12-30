"use client";

import {useCallback,useEffect,useRef,useState,type ReactNode,type CSSProperties} from "react";
import {ArrowDown,ArrowLeft,ArrowRight,ArrowUpRight,Download,Grid3X3,Maximize2,ChevronLeft,ChevronRight,X} from "lucide-react";
import Link from "next/link";
import {personalInfo,projects,skills,services,timeline} from "@/data/portfolio";
import {liveProducts} from "@/data/products";
import {useLiveProductVersion} from "@/hooks/useLiveProductVersion";
import ForgeScene from "./ForgeScene";
import css from "./ForgePortfolio.module.css";

type Project=(typeof projects)[number];
const format=(n:number)=>String(n).padStart(2,"0");
const count=projects.length,shotCount=projects.reduce((s,p)=>s+p.screenshots.length,0);
const finalStep=count+1;
const extraSkills:Record<keyof typeof skills,string[]>={Frontend:["Next.js","TypeScript","Tailwind CSS","Vite"],Backend:["Python","FastAPI","CI/CD"],Databases:["Oracle Database","Oracle APEX","PostgreSQL","Supabase","SQLite","Firebase"],MobileDevelopment:["Dart","Android Studio","Kotlin"],ProgrammingLanguages:["Python","TypeScript","Dart","C++","SQL"],AIML:["MediaPipe","Computer Vision","LLM integration"],ToolsPlatforms:["Docker","Kubernetes","Jenkins","Vercel","Railway","Cloudflare","Automations","Antigravity","Claude","ChatGPT","Dot by GPT","Skydive"]};
const labels:Record<keyof typeof skills,string>={Frontend:"Interface",Backend:"Systems",Databases:"Data",MobileDevelopment:"Mobile",ProgrammingLanguages:"Languages",AIML:"Intelligence",ToolsPlatforms:"Infrastructure"};
function Out({href,children,className}:{href:string;children:ReactNode;className?:string}){return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<ArrowUpRight size={17}/></a>}
function Label({children}:{children:ReactNode}){return <div className={css.label}><i/>{children}</div>}
function Dialog({label,children,onClose}:{label:string;children:ReactNode;onClose:()=>void}) {
 const node=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const dlg=node.current,last=document.activeElement as HTMLElement|null;dlg?.showModal();return()=>{dlg?.close();last?.focus({preventScroll:true})}},[]);
 return <dialog className={css.dialog} ref={node} aria-label={label} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===node.current)onClose()}}><div className={css.dialogBody}><button className={css.close} type="button" autoFocus onClick={onClose} aria-label="Close dialog"><X/></button>{children}</div></dialog>;
}
function CaseStudy({project,onClose}:{project:Project;onClose:()=>void}){
 const [shot,setShot]=useState(0);const advance=useCallback((d:number)=>setShot(i=>(i+d+project.screenshots.length)%project.screenshots.length),[project.screenshots.length]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();advance(e.key==="ArrowRight"?1:-1)}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[advance]);
 return <Dialog label={`${project.title} case study`} onClose={onClose}><Label>CASE STUDY / {project.type}</Label><h2 className={css.modalTitle}>{project.title}</h2>
  <div className={css.caseGrid}><div><div className={css.shotFrame}><img src={project.screenshots[shot]} alt={`${project.title}: screenshot ${shot+1}`}/></div>
  <div className={css.shotNav}><span aria-live="polite">{format(shot+1)} / {format(project.screenshots.length)}</span><button onClick={()=>advance(-1)} aria-label="Previous screenshot"><ChevronLeft/></button><button onClick={()=>advance(1)} aria-label="Next screenshot"><ChevronRight/></button><a href={project.screenshots[shot]} target="_blank" rel="noopener noreferrer" aria-label="Open full-sized screenshot"><Maximize2 size={18}/></a></div>
  <div className={css.thumbs}>{project.screenshots.map((src,i)=><button key={src} type="button" aria-pressed={i===shot} aria-label={`Show screenshot ${i+1}`} onClick={()=>setShot(i)}><img src={src} alt="" loading="lazy" decoding="async"/></button>)}</div></div>
  <aside className={css.caseText}><h3>Overview</h3><p>{project.description}</p><h3>Features</h3><ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul><h3>Technology</h3><div className={css.tags}>{project.technologies.map(t=><span key={t}>{t}</span>)}</div><div className={css.links}>{project.link&&<Out href={project.link}>Live site</Out>}{project.github&&<Out href={project.github}>GitHub</Out>}</div></aside></div>
 </Dialog>
}
function ForgeStage({onOpen}:{onOpen:(project:Project)=>void}){
 const ref=useRef<HTMLElement|null>(null),stageRef=useRef<HTMLDivElement|null>(null),progress=useRef(0);
 const [step,setStep]=useState(0),[indexOpen,setIndexOpen]=useState(false),[reduced,setReduced]=useState(false);
 const [motionDisabled,setMotionDisabled]=useState(false);
 useEffect(()=>{const query=matchMedia("(prefers-reduced-motion: reduce)");const read=()=>setReduced(query.matches);read();query.addEventListener("change",read);return()=>query.removeEventListener("change",read)},[]);
 const lowMotion=reduced||motionDisabled;
 useEffect(()=>{if(!lowMotion)return;progress.current=step;stageRef.current?.style.setProperty("--hero-exit",step===0?"0":"1")},[step,lowMotion]);
 const measure=useCallback(()=>{
  const el=ref.current;if(!el||lowMotion)return;
  const rect=el.getBoundingClientRect();const span=Math.max(1,el.offsetHeight-window.innerHeight);
  const p=Math.min(finalStep,Math.max(0,-rect.top/span*finalStep));progress.current=p;const hero=Math.min(1,Math.max(0,p/0.82));stageRef.current?.style.setProperty("--hero-exit",String(hero*hero*(3-2*hero)));setStep(Math.min(finalStep,Math.max(0,Math.round(p))));
 },[lowMotion]);
 useEffect(()=>{if(lowMotion)return;let frame=0;const update=()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;measure()})};window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update,{passive:true});measure();return()=>{if(frame)cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update)}},[measure,lowMotion]);
 const go=useCallback((n:number,instant=false)=>{const dest=Math.max(0,Math.min(finalStep,n));if(lowMotion){setStep(dest);return}const el=ref.current;if(!el)return;const y=el.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:y+Math.max(0,el.offsetHeight-window.innerHeight)*dest/finalStep,behavior:instant?"instant":"smooth"})},[lowMotion]);
 // scroll stage still accessible using native controls, including opt-out.
 const currentProject=step>=2?projects[step-2]:null;
 return <section ref={ref} id="forge-work" className={css.storyRail} data-forge-motion={lowMotion?"reduced":"full"} data-forge-step={step} data-forge-project={currentProject?.id||"core"}>
  <div className={css.stage} ref={stageRef}>
   <div className={css.haze} aria-hidden="true"/>
   <div className={css.stageMeta}><span><i/> THE FORGE / VOL. 01</span><span>ISLAMABAD · AVAILABLE FOR WORK</span></div>
   <div className={css.heroPortrait} data-forge-avatar="true" aria-hidden={step!==0}><div className={css.portraitGlow}/><div className={css.portraitOrbit}/><img src="/images/portfolio-motion/ali-exhibition-avatar-v2.webp" alt="Stylized 3D avatar of Ali Haider" fetchPriority="high"/><div className={css.portraitTag}><span>01 / CREATIVE ENGINEERING</span><strong>ALI HAIDER</strong><small>SOFTWARE ENGINEER</small></div></div><div className={css.sceneViewport}><div className={css.sceneMeasure} aria-hidden="true"><span>Y / 001</span><span>DEPTH · {format(step+1)}</span></div><ForgeScene progress={progress} stageRef={stageRef} reduced={lowMotion} active={currentProject?step-2:-1}/><i className={css.sceneCross} aria-hidden="true">+</i></div>
   <div className={css.storyText} key={step} data-forge-text={step} aria-live="polite">
    {step===0?<><Label>SOFTWARE ENGINEER · BASED IN ISLAMABAD</Label><h1>Ali<br/><em>Haider.</em></h1><p className={css.heroLead}>I build software that works beautifully.</p><p className={css.heroDescription}>Web, mobile and AI-powered products. Explore the engineering behind the work in a three-dimensional journey.</p><div className={css.heroButtons}><button type="button" className={css.accentButton} onClick={()=>go(1)}>Explore my work <ArrowDown size={18}/></button><a href="/cv.pdf" download className={css.ghostButton}>CV <Download size={16}/></a></div></>:step===1?<><Label>02 / EXPLODED VIEW</Label><h2>Built<br/>from <em>layers.</em></h2><p>Architecture, interfaces, data and intelligence. Every layer connects into something that works. Keep scrolling to reveal the projects within.</p><button type="button" className={css.accentButton} onClick={()=>go(2)}>Reveal the work <ArrowDown size={18}/></button></>:currentProject&&<><Label>PROJECT {format(step-1)} / {format(count)}</Label><span className={css.projectType}>{currentProject.type}</span><h2 className={css.projectTitle}>{currentProject.title}<em>.</em></h2><p>{currentProject.description}</p><div className={css.tags}>{currentProject.technologies.slice(0,4).map(t=><span key={t}>{t}</span>)}</div><button className={css.accentButton} type="button" onClick={()=>onOpen(currentProject)}>Open case study <ArrowUpRight size={19}/></button></>}
   </div>
   <div className={css.sideText} aria-hidden="true">OBJECT <span>01</span> &nbsp; / &nbsp; {step<2?"SILICON ASSEMBLY":"REALISED SYSTEM"}</div>
   <div className={css.controlBar}>
    <div className={css.controlCount}><b>{format(step+1)}</b><span>/ {format(finalStep+1)}<br/>SCENES</span></div>
    <button type="button" onClick={()=>go(step-1)} disabled={step===0} aria-label="Previous scene"><ArrowLeft size={20}/></button>
    <div className={css.scrub}><div><span>SCROLL TO TRANSFORM</span><span>{step<2?"CORE → ARCHITECTURE":"PROJECT "+format(step-1)}</span></div><input type="range" min="0" max={finalStep} step="1" value={step} onChange={e=>go(Number(e.target.value),true)} aria-label="Choose spatial scene"/><div className={css.ticks}>{Array.from({length:finalStep+1},(_,i)=><button key={i} type="button" onClick={()=>go(i,true)} aria-label={i===0?"Go to core":i===1?"Go to exploded view":`Go to ${projects[i-2].title}`} aria-current={i===step?"true":undefined}/>)}</div></div>
    <button type="button" onClick={()=>go(step+1)} disabled={step===finalStep} aria-label="Next scene"><ArrowRight size={20}/></button>
    <button className={css.indexButton} type="button" onClick={()=>setIndexOpen(true)}><Grid3X3 size={18}/><span>Project index</span></button>
    <button className={css.motionButton} type="button" onClick={()=>setMotionDisabled(v=>!v)} aria-pressed={lowMotion} disabled={reduced}>{lowMotion?"Enable 3D":"Reduce motion"}</button>
    <a className={css.exitLink} href="#forge-products">More <ArrowDown size={17}/></a>
   </div>
  </div>
  {indexOpen&&<Dialog label="Project index" onClose={()=>setIndexOpen(false)}><Label>{count} PROJECTS / {shotCount} SCREENSHOTS</Label><h2 className={css.modalTitle}>The complete collection.</h2><div className={css.directory}>{projects.map((p,i)=><button key={p.id} type="button" onClick={()=>{setIndexOpen(false);requestAnimationFrame(()=>requestAnimationFrame(()=>go(i+2,true)))}}><span>{format(i+1)}</span><strong>{p.title}</strong><ArrowUpRight size={18}/></button>)}</div></Dialog>}
 </section>
}
function Product(){
 const p=liveProducts[0],version=useLiveProductVersion(p.slug,p.version);
 return <section id="forge-products" className={css.product}><div className={css.productText} data-forge-reveal><Label>03 / PRODUCT RELEASE · {version}</Label><h2>Built to<br/><em>be used.</em></h2><h3>{p.name}</h3><p>{p.summary}</p><ul>{p.highlights.map(s=><li key={s}>{s}</li>)}</ul><div className={css.links}><Link href={p.href}>Product &amp; downloads <ArrowUpRight size={17}/></Link>{p.githubReleasesUrl&&<Out href={p.githubReleasesUrl}>All releases</Out>}</div></div><div className={css.productArt} data-forge-reveal style={{"--reveal-order":1} as CSSProperties}><img src={p.heroImage} alt={p.heroImageAlt} loading="lazy"/><span>01 / RELEASED SOFTWARE</span></div></section>
}
function Stack(){
 return <section id="forge-stack" className={css.stack}><div data-forge-reveal><Label>04 / TECHNICAL SYSTEMS</Label><h2>Behind<br/>the <em>build.</em></h2><p>The tools that connect interfaces, data, platforms and intelligence.</p></div><div className={css.stackRows}>{(Object.keys(skills) as (keyof typeof skills)[]).map((k,i)=><div className={css.stackRow} key={k} data-forge-reveal style={{"--reveal-order":Math.min(i,5)} as CSSProperties}><span>{format(i+1)}</span><h3>{labels[k]}</h3><div>{Array.from(new Set([...skills[k],...extraSkills[k]])).map(s=><span key={s}>{s}</span>)}</div></div>)}</div></section>
}
function About(){
 const [selected,setSelected]=useState(timeline.length-1);
 return <section id="forge-story" className={css.about}><div className={css.aboutPortrait} data-forge-reveal><img src="/images/portfolio-motion/ali-cinematic-hd.webp" alt="Ali Haider" loading="lazy"/><span>ALI HAIDER / SOFTWARE ENGINEER</span></div><div data-forge-reveal style={{"--reveal-order":1} as CSSProperties}><Label>05 / THE DESIGNER OF SYSTEMS</Label><h2>Always<br/><em>building.</em></h2><p>{personalInfo.shortIntro}</p><strong>{personalInfo.university}</strong><p>{personalInfo.degree} · {personalInfo.studyPeriod}<br/>Expected graduation: June 2027</p><div className={css.timeline}>{timeline.map((t,i)=><button type="button" key={t.year} onClick={()=>setSelected(i)} aria-pressed={selected===i}>{t.year}</button>)}</div><h3>{timeline[selected].title}</h3><p>{timeline[selected].description}</p><a href="/cv.pdf" download className={css.accentButton}>Download CV <Download size={17}/></a></div></section>
}
function Services(){return <section id="forge-services" className={css.services}><Label>06 / HOW WE CAN WORK TOGETHER</Label><h2>Make it <em>real.</em></h2><div>{services.map((s,i)=><article key={s.title} data-forge-reveal style={{"--reveal-order":Math.min(i,4)} as CSSProperties}><span>{format(i+1)}</span><h3>{s.title}</h3><p>{s.description}</p><ArrowUpRight size={25}/></article>)}</div></section>}
function Contact(){return <section id="forge-contact" className={css.contact} data-forge-reveal><Label>07 / CONTACT</Label><h2>Good work<br/>starts with <em>hello.</em></h2><a className={css.email} href={`mailto:${personalInfo.email}`}>{personalInfo.email}<ArrowUpRight size={23}/></a><div className={css.links}><Out href={personalInfo.github}>GitHub</Out><Out href={personalInfo.linkedin}>LinkedIn</Out><Out href={`https://wa.me/${personalInfo.phone.replace(/\D/g,"")}`}>WhatsApp</Out><a href="/cv.pdf" download>Résumé <Download size={16}/></a></div><footer><span>ALI HAIDER / FORGE / 2026–27</span><a href="#main-content">BACK TO TOP ↑</a></footer></section>}
export default function ForgePortfolio({switcher}:{switcher:ReactNode}){
 const [selected,setSelected]=useState<Project|null>(null);const shell=useRef<HTMLDivElement>(null);
 useEffect(()=>{const root=shell.current;if(!root||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const targets=Array.from(root.querySelectorAll<HTMLElement>('[data-forge-reveal]'));
  const io=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).dataset.visible='true';io.unobserve(entry.target)}})},{threshold:.10,rootMargin:'0px 0px 40px 0px'});
  root.dataset.forgeObserve='true';targets.forEach(t=>io.observe(t));return()=>{io.disconnect();delete root.dataset.forgeObserve};
 },[]);
 return <div ref={shell} className={css.shell} data-forge-portfolio="true"><header className={css.header}><a href="#main-content" aria-label="Forge home" className={css.logo}><b>AH</b><span>THE FORGE<br/><small>ENGINEERING IN DEPTH</small></span></a><nav aria-label="Forge navigation"><a href="#forge-work">Work</a><a href="#forge-products">Products</a><a href="#forge-stack">Stack</a><a href="#forge-story">About</a><a href="#forge-contact">Contact</a></nav><div>{switcher}</div></header><main id="main-content"><ForgeStage onOpen={setSelected}/><Product/><Stack/><About/><Services/><Contact/></main>{selected&&<CaseStudy key={selected.id} project={selected} onClose={()=>setSelected(null)}/>}</div>
}
