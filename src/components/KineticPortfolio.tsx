"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, Grid3X3, X, Maximize2, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { personalInfo, projects, skills, services, timeline } from "@/data/portfolio";
import { liveProducts } from "@/data/products";
import { useLiveProductVersion } from "@/hooks/useLiveProductVersion";
import css from "./KineticPortfolio.module.css";

type Project = (typeof projects)[number];
const format = (n:number) => String(n).padStart(2,"0");
const n = projects.length;
const shots = projects.reduce((sum,p)=>sum+p.screenshots.length,0);
const mobileIds = new Set(["civiceyeai","halfway","propbook"]);
const palettes = ["#2445ef", "#e9e7df", "#ef805d", "#cdff55", "#2445ef", "#e9e7df"];
const darkPalettes = new Set([0,4]);
const extraSkills: Record<keyof typeof skills, string[]> = {
 Frontend:["Next.js","TypeScript","Tailwind CSS","Vite"],
 Backend:["Python","FastAPI","CI/CD"],
 Databases:["Oracle Database","Oracle APEX","PostgreSQL","Supabase","SQLite","Firebase"],
 MobileDevelopment:["Dart","Android Studio","Kotlin"],
 ProgrammingLanguages:["Python","TypeScript","Dart","C++","SQL"],
 AIML:["MediaPipe","Computer Vision","LLM integration"],
 ToolsPlatforms:["Docker","Kubernetes","Jenkins","Vercel","Railway","Cloudflare","Automations","Antigravity","Claude","ChatGPT","Dot by GPT","Skydive"]
};
const skillLabels: Record<keyof typeof skills,string> = { Frontend:"Frontend",Backend:"Backend",Databases:"Data",MobileDevelopment:"Mobile",ProgrammingLanguages:"Languages",AIML:"Intelligence",ToolsPlatforms:"Cloud & tools" };
function Out({href,children,className}:{href:string;children:ReactNode;className?:string}){
 return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<ArrowUpRight size={17}/></a>;
}
function Chapter({num,title}:{num:string;title:string}) { return <div className={css.chapter}><span>{num}</span><i/>{title}</div>; }
function CardPreview({p}:{p:Project}) {
 const mobile=mobileIds.has(p.id);
 return <div className={`${css.preview} ${mobile?css.mobilePreview:""}`}>
  {mobile ? p.screenshots.slice(0,3).map((src,i)=><div className={css.phone} key={src}><img src={`/images/portfolio-motion/exhibits/${p.id}${i===0?"":"-"+(i+1)}.webp`} alt={`${p.title} screen ${i+1}`} loading="lazy" decoding="async"/></div>) : <img className={css.desktopPreview} src={`/images/portfolio-motion/exhibits/${p.id}.webp`} alt={`${p.title} interface`} loading="lazy" decoding="async"/>}
 </div>;
}
function Dialog({label,onClose,children}:{label:string;onClose:()=>void;children:ReactNode}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const previous=document.activeElement as HTMLElement|null;const node=ref.current;node?.showModal();return()=>{node?.close();previous?.focus({preventScroll:true})}},[]);
 return <dialog ref={ref} className={css.dialog} aria-label={label} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}>
  <div className={css.dialogBody}><button type="button" className={css.close} aria-label="Close dialog" onClick={onClose} autoFocus><X size={25}/></button>{children}</div>
 </dialog>;
}
function CaseStudy({p,onClose}:{p:Project;onClose:()=>void}){
 const [shot,setShot]=useState(0);
 const advance=useCallback((dir:number)=>setShot(i=>(i+dir+p.screenshots.length)%p.screenshots.length),[p.screenshots.length]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();advance(e.key==="ArrowRight"?1:-1)}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[advance]);
 return <Dialog label={`${p.title} case study`} onClose={onClose}><Chapter num="CASE" title={p.type}/><h2 className={css.modalTitle}>{p.title}<b>.</b></h2>
  <div className={css.caseGrid}><div>
    <div className={css.shotFrame}><img src={p.screenshots[shot]} alt={`${p.title} screenshot ${shot+1}`}/></div>
    <div className={css.shotControls}><span aria-live="polite">{format(shot+1)} / {format(p.screenshots.length)}</span><button type="button" onClick={()=>advance(-1)} aria-label="Previous screenshot"><ChevronLeft/></button><button type="button" onClick={()=>advance(1)} aria-label="Next screenshot"><ChevronRight/></button><a href={p.screenshots[shot]} target="_blank" rel="noopener noreferrer" aria-label="Open full-size screenshot"><Maximize2 size={19}/></a></div>
    <div className={css.thumbs}>{p.screenshots.map((src,i)=><button key={src} type="button" aria-label={`Show screenshot ${i+1}`} aria-pressed={shot===i} onClick={()=>setShot(i)}><img src={src} alt="" loading="lazy" decoding="async"/></button>)}</div>
  </div><aside className={css.caseText}><h3>Overview</h3><p>{p.description}</p><h3>Highlights</h3><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul><h3>Technology</h3><div className={css.tags}>{p.technologies.map(t=><span key={t}>{t}</span>)}</div><div className={css.caseLinks}>{p.link&&<Out href={p.link} className={css.inkButton}>Launch website</Out>}{p.github&&<Out href={p.github} className={css.inkButton}>Source code</Out>}</div></aside></div>
 </Dialog>;
}
function Hero(){
 const ref=useRef<HTMLElement>(null);const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
 const pictureX=useTransform(scrollYProgress,[0,1],[0,85]);const pictureY=useTransform(scrollYProgress,[0,1],[0,-75]);
 const ring=useTransform(scrollYProgress,[0,1],[0,90]);const typeX=useTransform(scrollYProgress,[0,1],[0,-160]);
 return <section className={css.hero} ref={ref} id="kinetic-home">
 <div className={css.heroGrid} aria-hidden="true"/>
 <motion.div className={css.heroOrb} aria-hidden="true" style={reduced?{}:{rotate:ring}}><i/><i/><i/></motion.div>
 <div className={css.heroStamp}><span className={css.statusDot}/> AVAILABLE FOR WORK <b> / </b> PK</div>
 <motion.div className={css.heroType} style={reduced?{}:{x:typeX}}><span className={css.heroSmall}>THE PORTFOLIO IN MOTION</span><h1>MAKE<br/>IT<span className={css.inlineArrow}>↗</span><br/><em>MOVE.</em></h1></motion.div>
 <motion.div className={css.portrait} style={reduced?{}:{x:pictureX,y:pictureY}}><div className={css.portraitMat}/><img src="/images/portfolio-motion/ali-cinematic-hd.webp" alt="Ali Haider, software engineer" fetchPriority="high"/><div className={css.portraitId}><span>01 / ENGINEER</span><strong>ALI HAIDER</strong></div></motion.div>
 <div className={css.heroBottom}><div><strong>Build. Ship. Refine.</strong><span>Full-stack software engineering, applied AI and cloud.</span></div><a href="#kinetic-work" className={css.limeButton}>Play the work reel <ArrowDown size={20}/></a><a href="/cv.pdf" download className={css.cvLink}>CV <Download size={18}/></a></div>
 <div className={css.heroAxis} aria-hidden="true">KINETIC / VOL. 01 / 2026—27</div>
 </section>;
}
function Reel({open}:{open:(p:Project)=>void}){
 const ref=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0),[directory,setDirectory]=useState(false);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:["start start","end end"]});
 const smooth=useSpring(scrollYProgress,{stiffness:180,damping:32,mass:.45,restDelta:.001});
 const x=useTransform(smooth,[0,1],["0%",`-${(n-1)/n*100}%`]);
 useMotionValueEvent(scrollYProgress,"change",value=>setActive(Math.min(n-1,Math.max(0,Math.round(value*(n-1))))));
 const go=useCallback((i:number,instant=false)=>{
  const index=Math.max(0,Math.min(n-1,i)),section=ref.current;if(!section)return;
  if(reduced){section.querySelector<HTMLElement>(`[data-kinetic-index="${index}"]`)?.scrollIntoView({block:"start",behavior:"instant"});setActive(index);return;}
  const top=section.getBoundingClientRect().top+window.scrollY;
  window.scrollTo({top:top+(section.offsetHeight-window.innerHeight)*index/(n-1),behavior:instant?"instant":"smooth"});
 },[reduced]);
 useEffect(()=>{if(!reduced)return;const nodes=ref.current?.querySelectorAll<HTMLElement>("[data-kinetic-index]");if(!nodes?.length)return;const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive(Number((e.target as HTMLElement).dataset.kineticIndex))},{threshold:.55});nodes.forEach(node=>observer.observe(node));return()=>observer.disconnect()},[reduced]);
 return <section ref={ref} id="kinetic-work" className={css.reelSection} style={{"--slide-count":n} as React.CSSProperties} data-reduced={reduced?"true":"false"}>
  <div className={css.reelSticky}>
   <div className={css.reelHeader}><Chapter num="02" title="Selected work / the reel"/><div className={css.reelHeaderRight}><span>{format(n)} PROJECTS / {shots} SCREENSHOTS</span><button type="button" className={css.catalog} onClick={()=>setDirectory(true)}><Grid3X3 size={19}/> Index</button></div></div>
   <motion.div className={css.track} style={reduced?{}:{x}}>
    {projects.map((p,i)=><article className={css.slide} key={p.id} data-kinetic-index={i} style={{"--slide-color":palettes[i%palettes.length],"--slide-ink":darkPalettes.has(i%palettes.length)?"#fff":"#151718"} as React.CSSProperties}>
     <div className={css.slideNumber} aria-hidden="true">{format(i+1)}</div>
     <div className={css.slideInfo}><div className={css.slideKicker}>{format(i+1)} / {p.type}</div><h2>{p.title}<i>.</i></h2><p>{p.description}</p><div className={css.slideTags}>{p.technologies.slice(0,5).map(t=><span key={t}>{t}</span>)}</div><button type="button" className={css.caseButton} onClick={()=>open(p)} tabIndex={reduced||active===i?0:-1}>Open case study <ArrowUpRight size={20}/></button></div>
     <button type="button" className={css.visual} aria-label={`Open ${p.title} case study`} onClick={()=>open(p)} tabIndex={reduced||active===i?0:-1}><CardPreview p={p}/><div className={css.visualFooter}><b>FIG. {format(i+1)}</b><span>{p.screenshots.length} SCREENS AVAILABLE</span><Maximize2 size={20}/></div></button>
     <div className={css.slideCross} aria-hidden="true">✳</div>
    </article>)}
   </motion.div>
   <div className={css.reelControls} aria-label="Project reel controls"><button type="button" onClick={()=>go(active-1)} disabled={active===0} aria-label="Previous project"><ArrowLeft size={22}/></button><div className={css.reelProgress}><div className={css.reelProgressLabel}><strong aria-live="polite">{format(active+1)} / {format(n)}</strong><span>SCROLL OR SCRUB</span></div><input type="range" min={0} max={n-1} step={1} value={active} onChange={e=>go(Number(e.target.value))} aria-label="Choose project"/><div className={css.reelTicks}>{projects.map((p,i)=><button type="button" key={p.id} onClick={()=>go(i)} title={p.title} aria-label={`Go to ${p.title}`} aria-current={active===i?"true":undefined}/>)}</div></div><button type="button" onClick={()=>go(active+1)} disabled={active===n-1} aria-label="Next project"><ArrowRight size={22}/></button><a href="#kinetic-products" className={css.skipReel}>Skip to products <ArrowDown size={17}/></a></div>
  </div>
  {directory&&<Dialog label="Project index" onClose={()=>setDirectory(false)}><Chapter num="INDEX" title="The full collection"/><h2 className={css.modalTitle}>All projects<b>.</b></h2><div className={css.directory}>{projects.map((p,i)=><button type="button" key={p.id} onClick={()=>{setDirectory(false);requestAnimationFrame(()=>requestAnimationFrame(()=>go(i,true)))}}><span>{format(i+1)}</span><strong>{p.title}</strong><ArrowUpRight size={20}/></button>)}</div></Dialog>}
 </section>;
}
function Product(){
 const p=liveProducts[0];const version=useLiveProductVersion(p.slug,p.version);
 return <section className={css.product} id="kinetic-products"><Chapter num="03" title="Product release"/><div className={css.productGrid}><div className={css.productImage}><img src={p.heroImage} alt={p.heroImageAlt} loading="lazy"/><span className={css.productImageTag}>BUILT TO USE / {version}</span></div><div className={css.productText}><span className={css.label}>SHIPPED SOFTWARE</span><h2>{p.name}<i>.</i></h2><p>{p.summary}</p><ul>{p.highlights.map(f=><li key={f}>{f}</li>)}</ul><div className={css.caseLinks}><Link href={p.href} className={css.inkButton}>Product & downloads <ArrowUpRight size={18}/></Link>{p.githubReleasesUrl&&<Out href={p.githubReleasesUrl} className={css.inkButton}>Releases</Out>}</div></div></div></section>;
}
function Stack(){
 const categories=Object.keys(skills) as (keyof typeof skills)[];
 return <section id="kinetic-stack" className={css.stack}><Chapter num="04" title="The toolkit"/><div className={css.stackTitle}><h2>TOOLS<br/><em>IN MOTION.</em></h2><p>Every tool earns its place by making useful software possible.</p></div><div className={css.stackRows}>{categories.map((category,i)=><div key={category} className={css.stackRow}><div><span>{format(i+1)}</span><strong>{skillLabels[category]}</strong></div><div className={css.stackTags}>{Array.from(new Set([...skills[category],...extraSkills[category]])).map(skill=><span key={skill}>{skill}</span>)}</div></div>)}</div></section>;
}
function Story(){
 const [year,setYear]=useState(timeline.length-1);
 return <section className={css.story} id="kinetic-story"><Chapter num="05" title="The person behind the work"/><div className={css.storyGrid}><div className={css.storyPortrait}><img src="/images/portfolio-motion/ali-cinematic-hd.webp" alt="Ali Haider" loading="lazy"/><span>AH / ISLAMABAD</span></div><div className={css.storyText}><h2>ALWAYS<br/><em>BUILDING.</em></h2><p>{personalInfo.shortIntro}</p><strong>{personalInfo.university}</strong><p>{personalInfo.degree} · {personalInfo.studyPeriod}<br/>Expected graduation: June 2027</p><div className={css.timelineYears}>{timeline.map((t,i)=><button key={t.year} type="button" onClick={()=>setYear(i)} aria-pressed={i===year}>{t.year}</button>)}</div><div className={css.timelineInfo} key={year}><h3>{timeline[year].title}</h3><p>{timeline[year].description}</p></div><a download href="/cv.pdf" className={css.limeButton}>Download CV <Download size={17}/></a></div></div></section>;
}
function Services(){return <section className={css.services} id="kinetic-services"><Chapter num="06" title="How I can help"/><div className={css.servicesTitle}><h2>LET'S<br/><em>MAKE IT.</em></h2><span>Capabilities / 06</span></div><div className={css.serviceList}>{services.map((s,i)=><div className={css.serviceRow} key={s.title}><span>{format(i+1)}</span><h3>{s.title}</h3><p>{s.description}</p><ArrowUpRight size={28}/></div>)}</div></section>}
function Contact(){return <section className={css.contact} id="kinetic-contact"><Chapter num="07" title="Contact / collaboration"/><h2>GOOD WORK<br/>STARTS<br/><em>WITH HELLO.</em></h2><a href={`mailto:${personalInfo.email}`} className={css.contactMail}>{personalInfo.email}<ArrowUpRight size={24}/></a><div className={css.contactLinks}><Out href={personalInfo.github}>GitHub</Out><Out href={personalInfo.linkedin}>LinkedIn</Out><Out href={`https://wa.me/${personalInfo.phone.replace(/\D/g,"")}`}>WhatsApp</Out><a href="/cv.pdf" download>Résumé <Download size={16}/></a></div><footer><span>ALI HAIDER / INDEPENDENT ENGINEER</span><a href="#kinetic-home">BACK TO TOP <ArrowUpRight size={15}/></a></footer></section>}
export default function KineticPortfolio({switcher}:{switcher:ReactNode}){
 const [selected,setSelected]=useState<Project|null>(null);
 return <div className={css.shell} data-kinetic-portfolio="true">
   <header className={css.header}><a className={css.logo} href="#kinetic-home" aria-label="Kinetic home"><b>AH<span>↗</span></b><small>KINETIC / 01</small></a><nav aria-label="Kinetic navigation"><a href="#kinetic-work">Work</a><a href="#kinetic-products">Products</a><a href="#kinetic-stack">Stack</a><a href="#kinetic-story">Story</a><a href="#kinetic-contact">Contact</a></nav><div className={css.headerRight}>{switcher}</div></header>
   <main id="main-content"><Hero/><div className={css.tape} aria-label="Software in motion"><div aria-hidden="true">{Array.from({length:4},(_,i)=><span key={i}>SOFTWARE IN MOTION ✳ BUILD WHAT MATTERS ✳ SYSTEMS THAT WORK ✳ &nbsp;</span>)}</div></div><Reel open={setSelected}/><Product/><Stack/><Story/><Services/><Contact/></main>
   {selected&&<CaseStudy p={selected} onClose={()=>setSelected(null)} key={selected.id}/>}
 </div>
}
