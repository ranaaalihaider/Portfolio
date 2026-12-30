"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Images,
  Play,
  Pause,
  Menu,
  X,
  Layers,
  ChevronDown,
} from "lucide-react";
import {
  personalInfo,
  projects,
  skills,
  services,
  timeline,
} from "@/data/portfolio";
import { liveProducts } from "@/data/products";
import { useLiveProductVersion } from "@/hooks/useLiveProductVersion";
import css from "./CinematicPortfolio.module.css";
import dynamic from "next/dynamic";
const CinematicAvatar3D = dynamic(() => import("./CinematicAvatar3D"), {ssr:false,loading:()=> <img src="/images/portfolio-motion/ali-cinematic-hd.webp" alt="Cinematic studio portrait of Ali Haider" width={1105} height={1423} className={css.portrait} />});
type Project = (typeof projects)[number];
const fmt = (n: number) => String(n).padStart(2, "0");
const nav = [
  ["projects", "Work"],
  ["products", "Products"],
  ["about", "About"],
  ["skills", "Stack"],
  ["contact", "Contact"],
];
const extra: Record<keyof typeof skills, string[]> = {
  Frontend: ["Next.js", "TypeScript", "Tailwind CSS", "Vite"],
  Backend: ["Python", "FastAPI", "CI/CD"],
  Databases: [
    "Oracle Database",
    "Oracle APEX",
    "PostgreSQL",
    "Supabase",
    "SQLite",
    "Firebase",
  ],
  MobileDevelopment: ["Dart", "Android Studio", "Kotlin"],
  ProgrammingLanguages: ["Python", "TypeScript", "Dart", "C++", "SQL"],
  AIML: ["MediaPipe", "Computer Vision", "LLM integration"],
  ToolsPlatforms: [
    "Docker",
    "Kubernetes",
    "Jenkins",
    "Vercel",
    "Railway",
    "Cloudflare",
    "Automations",
    "Antigravity",
    "Claude",
    "ChatGPT",
    "Dot by GPT",
    "Skydive",
  ],
};
const groups = {
  Frontend: "Frontend / Interface",
  Backend: "Backend / Architecture",
  Databases: "Data / Persistence",
  MobileDevelopment: "Mobile / Cross-platform",
  ProgrammingLanguages: "Programming / Languages",
  AIML: "AI / Applied ML",
  ToolsPlatforms: "Cloud / Developer tools",
};
function Out({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}
function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { y: [38, 0], opacity: [0.65, 1] }}
      transition={{ duration: 0.65, ease: [0.2, 0.75, 0.15, 1] }}
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}
function Header({ switcher }: { switcher: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className={css.header}>
      <a href="#home" className={css.brand} aria-label="Ali Haider home">
        <span className={css.mark}>
          AH<span>.</span>
        </span>
        <span>
          ALI / HAIDER
          <br />
          <small>INDEPENDENT SOFTWARE ENGINEER</small>
        </span>
      </a>
      <nav className={css.nav} aria-label="Cinematic navigation">
        {nav.map(([id, name]) => (
          <a key={id} href={`#${id}`}>
            {name}
          </a>
        ))}
      </nav>
      <div className={css.headerRight}>
        {switcher}
        <button
          type="button"
          className={css.mobileToggle}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="cinema-mobile-nav"
          aria-label="Toggle navigation"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {open && (
        <nav
          id="cinema-mobile-nav"
          className={css.mobileNav}
          aria-label="Mobile navigation"
        >
          {nav.map(([id, name]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {name}
              <ArrowUpRight size={16} />
            </a>
          ))}
          <a href="/cv.pdf" download>
            Download CV
            <Download size={15} />
          </a>
        </nav>
      )}
    </header>
  );
}
// A continuous ease avoids angular velocity changes at individual scroll keyframes.
const scrollEase = (t: number) => t * t * (3 - 2 * t);
const scrollTransition = { ease: scrollEase };
function ScrollStory() {
  const stage = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start start", "end end"],
  });
  // One critically damped spring drives all scroll-linked layers. Keep motion
  // responsive on trackpads and wheels without rushing between discrete scenes.
  const p = useSpring(scrollYProgress, {
    stiffness: 155,
    damping: 25,
    mass: 1,
    restDelta: 0.0001,
    restSpeed: 0.001,
  });
  const heroOpacity = useTransform(p, [0, 0.19, 0.35], [1, 1, 0], scrollTransition);
  const heroScale = useTransform(p, [0, 0.19, 0.35], [1, 1.045, 1.65], scrollTransition);
  const heroY = useTransform(p, [0, 0.35], [0, -54], scrollTransition);
  const titleY = useTransform(p, [0, 0.15, 0.32], [0, -4, -110], scrollTransition);
  const titleOpacity = useTransform(p, [0, 0.14, 0.29], [1, 1, 0], scrollTransition);
  const titleVisibility = useTransform(p, (v) => v >= 0.30 ? "hidden" : "visible");
  const heroVisibility = useTransform(p, (v) => v >= 0.36 ? "hidden" : "visible");
  // Expanding a shadowed ring to 8× caused large backing textures on every
  // scroll frame; the shorter zoom plus tunnel cross-fade gives the same portal
  // effect at a fraction of the pixel cost.
  const ringScale = useTransform(p, [0, 0.20, 0.35, 0.47], [1, 1.08, 1.8, 2.0], scrollTransition);
  const ringOpacity = useTransform(p, [0, 0.20, 0.36, 0.48], [0.9, 0.92, 0.61, 0], scrollTransition);
  const ringRotate = useTransform(p, [0, 0.48], [-18, 22], scrollTransition);
  const ringVisibility = useTransform(p, (v) => v >= 0.49 ? "hidden" : "visible");
  const flash = useTransform(p, [0.23, 0.33, 0.43], [0, 0.38, 0], scrollTransition);
  const flashVisibility = useTransform(p, (v) => v <= 0.23 || v >= 0.43 ? "hidden" : "visible");
  const tunnelOpacity = useTransform(p, [0.20, 0.35, 0.63, 0.78], [0, 1, 0.90, 0], scrollTransition);
  const tunnelScale = useTransform(p, [0.20, 0.42, 0.78], [0.70, 1.04, 1.65], scrollTransition);
  const tunnelRotate = useTransform(p, [0.20, 0.78], [-8, 14], scrollTransition);
  const tunnelVisibility = useTransform(p, (v) => v <= 0.20 || v >= 0.78 ? "hidden" : "visible");
  const introOpacity = useTransform(p, [0.25, 0.37, 0.53, 0.64], [0, 1, 1, 0], scrollTransition);
  const introScale = useTransform(p, [0.25, 0.39, 0.64], [0.83, 1, 1.075], scrollTransition);
  const introVisibility = useTransform(p, (v) => v <= 0.25 || v >= 0.64 ? "hidden" : "visible");
  const firstOpacity = useTransform(p, [0.53, 0.65, 0.76, 0.85], [0, 1, 1, 0], scrollTransition);
  const firstX = useTransform(p, [0.53, 0.65, 0.76, 0.85], [110, 0, 0, -115], scrollTransition);
  const firstRotate = useTransform(p, [0.53, 0.65, 0.76, 0.85], [15, 0, 0, -14], scrollTransition);
  const firstVisibility = useTransform(p, (v) => v <= 0.53 || v >= 0.85 ? "hidden" : "visible");
  const secondOpacity = useTransform(p, [0.75, 0.89, 1], [0, 1, 1], scrollTransition);
  const secondX = useTransform(p, [0.75, 0.89, 1], [120, 0, 0], scrollTransition);
  const secondRotate = useTransform(p, [0.75, 0.89, 1], [-15, 0, 0], scrollTransition);
  const secondVisibility = useTransform(p, (v) => v <= 0.75 ? "hidden" : "visible");
  const pointerX = useMotionValue(0),
    pointerY = useMotionValue(0);
  const mx = useSpring(pointerX, { stiffness: 105, damping: 25 }),
    my = useSpring(pointerY, { stiffness: 105, damping: 25 });
  const tx = useTransform(mx, [-1, 1], [-9, 9]),
    ty = useTransform(my, [-1, 1], [-7, 7]);
  const reset = () => {
    pointerX.set(0);
    pointerY.set(0);
  };
  useEffect(() => p.on("change", value => {
    if (value >= .34) { pointerX.set(0); pointerY.set(0); }
  }), [p, pointerX, pointerY]);
  return (
    <section
      ref={stage}
      id="home"
      className={css.story}
      aria-label="Scroll-driven introduction"
    >
      <div
        className={css.stage}
        onPointerMove={(e) => {
          if (reduced || e.pointerType === "touch" || p.get() >= 0.34) return;
          // The stage is viewport-sticky. No layout read on pointer frames.
          pointerX.set((e.clientX / window.innerWidth) * 2 - 1);
          pointerY.set((e.clientY / window.innerHeight) * 2 - 1);
        }}
        onPointerLeave={reset}
      >
        <div className={css.stageNoise} />
        <div className={css.stageGrid} />
        <motion.div className={css.stageGlow} style={{ x: tx, y: ty }} />
        <motion.div
          className={css.ringSpace}
          style={{ scale: ringScale, opacity: ringOpacity, rotate: ringRotate, visibility: ringVisibility }}
          aria-hidden="true"
        >
          <div className={css.ringCore} />
          {Array.from({ length: 6 }, (_, i) => (
            <div
              className={css.ring}
              key={i}
              style={{
                inset: `${i * 4.8}%`,
                borderColor: i % 2 ? "#6988ff75" : "#ff783451",
                transform: `rotateX(${i * 4}deg) rotateZ(${i * 21}deg)`,
              }}
            />
          ))}
          <div className={css.ringSweep} />
        </motion.div>
        <motion.div
          className={css.heroWords}
          style={{ opacity: titleOpacity, y: titleY, visibility: titleVisibility }}
          aria-hidden="true"
        >
          <span>DESIGN.</span>
          <span>BUILD.</span>
        </motion.div>
        <motion.div
          className={css.portraitWrap}
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY, visibility: heroVisibility }}
        >
          <CinematicAvatar3D x={mx} y={my} reduced={reduced} />
        </motion.div>
        <motion.div
          className={css.nameLayer}
          style={{
            opacity: titleOpacity,
            y: titleY,
            visibility: titleVisibility,
          }}
        >
          <div className={css.heroKicker}>
            <i /> AVAILABLE FOR WORK · ISLAMABAD
          </div>
          <h1>
            <span>ALI</span>
            <span>
              HAIDER<span className={css.dot}>.</span>
            </span>
          </h1>
          <div className={css.heroLower}>
            <p>
              Software engineer.
              <br />
              Ideas into real, working products.
            </p>
            <div>
              <a className={css.heroAction} href="#projects">
                Explore work <ArrowDown size={20} />
              </a>
              <a className={css.heroSecondary} href="/cv.pdf" download>
                Download CV <Download size={16} />
              </a>
            </div>
          </div>
        </motion.div>
        <motion.div
          className={css.tunnel}
          style={{ opacity: tunnelOpacity, scale: tunnelScale, rotate: tunnelRotate, visibility: tunnelVisibility }}
          aria-hidden="true"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              style={{
                inset: `${i * 3.35}%`,
                transform: `rotate(${i * 12}deg)`,
              }}
            />
          ))}
          <span />
          <span />
          <span />
        </motion.div>
        <motion.div
          className={css.flash}
          style={{ opacity: flash, visibility: flashVisibility }}
          aria-hidden="true"
        />
        <motion.div
          className={css.introLayer}
          style={{ opacity: introOpacity, scale: introScale, visibility: introVisibility }}
          aria-hidden="true"
        >
          <span>01 / FROM IDEA TO REALITY</span>
          <strong>
            CODE IS
            <br />
            <em>THE MEDIUM.</em>
          </strong>
          <p>Systems that think. Interfaces that feel.</p>
          <small>SCROLL TO ENTER THE WORK</small>
        </motion.div>
        <motion.div
          className={css.stageProject}
          style={{ opacity: firstOpacity, x: firstX, rotateY: firstRotate, visibility: firstVisibility }}
          aria-hidden="true"
        >
          <div className={css.stageProjectMeta}>
            <span>02 / SOFTWARE INTELLIGENCE</span>
            <span>01 · GitUni</span>
          </div>
          <div className={css.screenFrame}>
            <img src="/projects/Gituni/gituni-system-architecture.png" alt="" />
            <div className={css.screenTint} />
          </div>
          <div className={css.stageProjectCopy}>
            <span>THE CODEBASE, DECODED.</span>
            <strong>
              GitUni<span>.</span>
            </strong>
            <p>
              Software architecture, dependency graphs, metrics and code
              intelligence.
            </p>
          </div>
        </motion.div>
        <motion.div
          className={`${css.stageProject} ${css.lastStage}`}
          style={{ opacity: secondOpacity, x: secondX, rotateY: secondRotate, visibility: secondVisibility }}
          aria-hidden="true"
        >
          <div className={css.stageProjectMeta}>
            <span>03 / BUILT FOR REAL PEOPLE</span>
            <span>13 · PROJECTS</span>
          </div>
          <div className={css.stageCollage}>
            <img src="/projects/propbook/propbook-dashboard.png" alt="" />
            <img src="/projects/muhammad-dental-care/dental-home.jpg" alt="" />
            <img src="/projects/halfway/halfway-planner.jpg" alt="" />
          </div>
          <div className={css.stageProjectCopy}>
            <span>BUILD, SHIP, ITERATE.</span>
            <strong>
              Real work<span>.</span>
            </strong>
            <p>
              Mobile apps. Business systems. Web products. Scroll into the
              collection.
            </p>
          </div>
        </motion.div>
        <div className={css.hudBottom}>
          <span>PORTFOLIO / 2026 — CHAPTER 01</span>
          <div className={css.progressLine}>
            <motion.i style={{ scaleX: p }} />
          </div>
          <a href="#projects">
            SKIP INTRO <ArrowDown size={12} />
          </a>
        </div>
        <motion.div className={css.scrollCue} style={{ opacity: titleOpacity, visibility: titleVisibility }}>
          <ArrowDown size={18} /> SCROLL TO ENTER
        </motion.div>
      </div>
    </section>
  );
}
function CaseGallery({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [play, setPlay] = useState(false);
  const reduced = useReducedMotion();
  const total = project.screenshots.length;
  const advance = useCallback(
    (d: number) => setIndex((i) => (i + d + total) % total),
    [total],
  );
  useEffect(() => {
    const el = ref.current,
      prev = document.activeElement as HTMLElement;
    const old = document.body.style.overflow;
    el?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el?.close();
      document.body.style.overflow = old;
      prev?.focus();
    };
  }, []);
  useEffect(() => {
    if (!play || reduced || total < 2) return;
    const t = setInterval(() => advance(1), 3500);
    return () => clearInterval(t);
  }, [play, reduced, total, advance]);
  const label = (s: string) =>
    s
      .split("/")
      .pop()
      ?.replace(/\.[^.]+$/, "")
      .replace(/[-_]/g, " ") || "Screenshot";
  return (
    <dialog
      ref={ref}
      className={css.gallery}
      aria-labelledby="cinema-project-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          setPlay(false);
          advance(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className={css.galleryInner}>
        <header>
          <div>
            <small>{project.type}</small>
            <h2 id="cinema-project-title">{project.title}</h2>
          </div>
          <button
            autoFocus
            className={css.squareButton}
            type="button"
            aria-label="Close project details"
            onClick={onClose}
          >
            <X />
          </button>
        </header>
        <div className={css.galleryGrid}>
          <div>
            <div className={css.mainShot}>
              {total > 0 && (
                <img
                  key={index}
                  src={project.screenshots[index]}
                  alt={`${project.title}: ${label(project.screenshots[index])}`}
                />
              )}
            </div>
            <div className={css.galleryControls}>
              <span aria-live="polite">
                {fmt(index + 1)} / {fmt(total)} ·{" "}
                {label(project.screenshots[index] || "")}
              </span>
              <div>
                {total > 1 && !reduced && (
                  <button
                    className={css.squareButton}
                    type="button"
                    aria-label={play ? "Pause slideshow" : "Play slideshow"}
                    onClick={() => setPlay(!play)}
                  >
                    {play ? <Pause size={17} /> : <Play size={17} />}
                  </button>
                )}
                <button
                  className={css.squareButton}
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() => {
                    setPlay(false);
                    advance(-1);
                  }}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  className={css.squareButton}
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() => {
                    setPlay(false);
                    advance(1);
                  }}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
            <Out
              className={css.fullRes}
              href={project.screenshots[index] || "#"}
            >
              View full resolution
            </Out>
            <div className={css.thumbnailStrip}>
              {project.screenshots.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-current={index === i ? "true" : undefined}
                  aria-label={`Show screenshot ${i + 1}: ${label(src)}`}
                  onClick={() => {
                    setPlay(false);
                    setIndex(i);
                  }}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
          <aside>
            <p>{project.description}</p>
            <h3>Features</h3>
            <ul>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h3>Stack</h3>
            <div className={css.tags}>
              {project.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className={css.buttons}>
              {project.link && (
                <Out href={project.link} className={css.solid}>
                  Live website
                </Out>
              )}
              {project.github && (
                <Out href={project.github} className={css.outline}>
                  GitHub
                </Out>
              )}
            </div>
          </aside>
        </div>
      </div>
    </dialog>
  );
}
function Work() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);
  const project = projects[active];
  const featured = [projects[0], projects[4], projects[1]];
  return (
    <section id="projects" className={css.work}>
      <div className={css.sectionHead}>
        <div>
          <small>02 / SELECTED WORK</small>
          <h2>
            WORK
            <br />
            <em>
              IN MOTION<span>.</span>
            </em>
          </h2>
        </div>
        <p>
          Thirteen projects. From developer intelligence to client systems,
          mobile software and infrastructure. Explore the actual interfaces, not
          just a description.
        </p>
      </div>
      <div className={css.featureRail}>
        {featured.map((p, i) => (
          <Reveal key={p.id} className={css.feature}>
            <button
              type="button"
              onClick={() => setOpen(p)}
              aria-label={`Explore ${p.title} case study`}
            >
              <div className={css.featureVisual}>
                <span className={css.featureNumber}>0{i + 1}</span>
                <img
                  loading="lazy"
                  src={p.screenshots[i === 0 ? 3 : 0] || p.screenshots[0]}
                  alt={`${p.title} real interface`}
                />
                <span className={css.featureArrow}>
                  <ArrowUpRight size={30} />
                </span>
              </div>
              <div>
                <small>{p.type}</small>
                <h3>
                  {p.title}
                  <span>.</span>
                </h3>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      <div className={css.indexTitle}>
        <h3>
          ALL PROJECTS <span>/ {fmt(projects.length)}</span>
        </h3>
        <span>SELECT A PROJECT TO EXAMINE IT</span>
      </div>
      <div className={css.archive}>
        <div
          className={css.archiveList}
          role="group"
          aria-label="Project index"
        >
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={active === i}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span>{fmt(i + 1)}</span>
              <strong>{p.title}</strong>
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
        <div className={css.archiveDetail}>
          <div
            className={`${css.archiveShot} ${["civiceyeai", "halfway", "propbook"].includes(project.id) ? css.mobileShot : ""}`}
          >
            <motion.img
              key={project.id}
              initial={{ opacity: 0.25, scale: 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.26 }}
              loading="lazy"
              src={project.screenshots[0]}
              alt={`${project.title} screenshot`}
            />
            <span>
              <Images size={16} /> {project.screenshots.length} screenshots
            </span>
          </div>
          <div className={css.archiveCopy}>
            <small>{project.type}</small>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className={css.tags}>
              {project.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className={css.buttons}>
              <button
                className={css.solid}
                type="button"
                onClick={() => setOpen(project)}
              >
                View case study <ArrowUpRight size={16} />
              </button>
              {project.link && (
                <Out className={css.outline} href={project.link}>
                  Live demo
                </Out>
              )}
              {project.github && (
                <Out className={css.outline} href={project.github}>
                  GitHub
                </Out>
              )}
            </div>
          </div>
        </div>
      </div>
      {open && (
        <CaseGallery
          project={open}
          key={open.id}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
function Product() {
  const product = liveProducts[0];
  const version = useLiveProductVersion(
    product?.slug || "",
    product?.version || "",
  );
  if (!product) return null;
  return (
    <section id="products" className={css.product}>
      <div className={css.sectionHead}>
        <div>
          <small>03 / INDEPENDENT PRODUCTS</small>
          <h2>
            BUILT TO
            <br />
            <em>
              BE USED<span>.</span>
            </em>
          </h2>
        </div>
        <p>
          Real software that ships. Designed for practical problems and
          day-to-day workflows.
        </p>
      </div>
      <Reveal className={css.productFrame}>
        <div className={css.productInfo}>
          <div className={css.productTop}>
            <img src={product.logo} alt="" width={48} height={48} />
            <span className={css.liveDot}>LIVE RELEASE / {version}</span>
          </div>
          <h3>{product.name}</h3>
          <p>{product.summary}</p>
          <ul>
            {product.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className={css.tags}>
            {product.platforms.concat(product.connectivity).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className={css.buttons}>
            <a href={product.href} className={css.solid}>
              Visit & download <Download size={16} />
            </a>
            {product.githubReleasesUrl && (
              <Out href={product.githubReleasesUrl} className={css.outline}>
                GitHub releases
              </Out>
            )}
          </div>
        </div>
        <div className={css.productImage}>
          <img
            src={product.heroImage}
            alt={product.heroImageAlt}
            loading="lazy"
          />
          <span>ANDROID ↔ WINDOWS</span>
        </div>
      </Reveal>
      <Link href="/products" className={css.allProducts}>
        Explore software directory <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
function About() {
  return (
    <section id="about" className={css.about}>
      <div className={css.sectionHead}>
        <div>
          <small>04 / THE ENGINEER</small>
          <h2>
            EVERY IDEA
            <br />
            <em>
              IS A SYSTEM<span>.</span>
            </em>
          </h2>
        </div>
        <p>
          Ali Haider · Based in Islamabad, building practical systems, products
          and interfaces with real-world use in mind.
        </p>
      </div>
      <div className={css.aboutGrid}>
        <Reveal className={css.aboutImage}>
          <img
            src="/Profile.png"
            alt="Ali Haider original portrait"
            loading="lazy"
          />
          <span>ALI HAIDER / ORIGINAL PORTRAIT</span>
        </Reveal>
        <div className={css.aboutCopy}>
          <h3>Curiosity. Code. Craft.</h3>
          {personalInfo.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className={css.education}>
            <small>EDUCATION / CURRENT</small>
            <strong>{personalInfo.university}</strong>
            <p>{personalInfo.degree}</p>
            <span>
              8th semester · CGPA 3.38 · Expected completion June 2027
            </span>
            <a href="/cv.pdf" download>
              Download CV <Download size={16} />
            </a>
          </div>
        </div>
      </div>
      <div id="experience" className={css.timeline}>
        <h3>
          THE JOURNEY <span>2022 — 2026</span>
        </h3>
        {timeline.map((t, i) => (
          <Reveal key={t.year} className={css.timelineRow}>
            <span>
              {fmt(i + 1)} / {t.year}
            </span>
            <strong>{t.title}</strong>
            <p>{t.description}</p>
            <ArrowUpRight size={18} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Stack() {
  const [selected, setSelected] = useState<keyof typeof skills>("Frontend");
  const entries = Object.keys(skills) as Array<keyof typeof skills>;
  return (
    <section id="skills" className={css.stack}>
      <div className={css.sectionHead}>
        <div>
          <small>05 / TECH STACK</small>
          <h2>
            TOOLS OF
            <br />
            <em>
              THE TRADE<span>.</span>
            </em>
          </h2>
        </div>
        <p>
          Tools, languages, platforms and frameworks I use to design, build,
          automate and ship software.
        </p>
      </div>
      <div className={css.skillArea}>
        <div
          className={css.stackTabs}
          role="group"
          aria-label="Choose technical skill category"
        >
          {entries.map((key, i) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === selected}
              onClick={() => setSelected(key)}
            >
              <span>{fmt(i + 1)}</span>
              {groups[key]}
              <ChevronDown size={17} />
            </button>
          ))}
        </div>
        <motion.div
          key={selected}
          className={css.skillPanel}
          initial={{ opacity: 0.5, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span>MODULE / {fmt(entries.indexOf(selected) + 1)}</span>
          <h3>{groups[selected]}</h3>
          <div>
            {[...new Set([...skills[selected], ...extra[selected]])].map(
              (s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0.45, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.025, 0.3) }}
                >
                  {s}
                </motion.span>
              ),
            )}
          </div>
        </motion.div>
      </div>
      <details className={css.allSkills}>
        <summary>
          View complete skills index <Layers size={15} />
        </summary>
        <div>
          {entries.map((key) => (
            <section key={key}>
              <h3>{groups[key]}</h3>
              <p>{[...new Set([...skills[key], ...extra[key]])].join(" · ")}</p>
            </section>
          ))}
        </div>
      </details>
    </section>
  );
}
function Services() {
  return (
    <section id="services" className={css.services}>
      <div className={css.sectionHead}>
        <div>
          <small>06 / CAPABILITIES</small>
          <h2>
            WHAT I<br />
            <em>
              CAN BUILD<span>.</span>
            </em>
          </h2>
        </div>
        <p>From first concept to a product your users can rely on.</p>
      </div>
      {services.map((s, i) => (
        <Reveal className={css.service} key={s.title}>
          <span>0{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.description}</p>
          <a href="#contact" aria-label={`Discuss ${s.title}`}>
            <ArrowUpRight size={19} />
          </a>
        </Reveal>
      ))}
    </section>
  );
}
function Contact() {
  return (
    <section id="contact" className={css.contact}>
      <div className={css.contactBg} aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <i key={i} style={{ inset: `${i * 6}%` }} />
        ))}
      </div>
      <small>07 / NEXT CHAPTER</small>
      <h2>
        LET&apos;S BUILD
        <br />
        <em>
          SOMETHING<span>.</span>
        </em>
      </h2>
      <p>
        Open to engineering roles, internships, collaboration, client projects
        and remote work.
      </p>
      <a href={`mailto:${personalInfo.email}`} className={css.contactAction}>
        Start a conversation <ArrowUpRight size={25} />
      </a>
      <div className={css.contactLinks}>
        <a href={`mailto:${personalInfo.email}`}>
          Email<span>{personalInfo.email}</span>
          <ArrowUpRight size={15} />
        </a>
        <Out href={personalInfo.github}>
          GitHub<span>@ranaaalihaider</span>
        </Out>
        <Out href={personalInfo.linkedin}>
          LinkedIn<span>Rana Ali Haider</span>
        </Out>
        <Out href={`https://wa.me/${personalInfo.phone.replace(/\D/g, "")}`}>
          WhatsApp<span>{personalInfo.phone}</span>
        </Out>
      </div>
      <div className={css.footer}>
        <a href="#home">AH. / BACK TO TOP ↑</a>
        <Link href="/products">PRODUCTS</Link>
        <a href="/cv.pdf" download>
          DOWNLOAD CV
        </a>
        <span>© {new Date().getFullYear()} ALI HAIDER</span>
      </div>
    </section>
  );
}
export default function CinematicPortfolio({
  switcher,
}: {
  switcher: ReactNode;
}) {
  return (
    <div className={css.cinema}>
      <Header switcher={switcher} />
      <main id="main-content">
        <ScrollStory />
        <Work />
        <Product />
        <About />
        <Stack />
        <Services />
        <Contact />
      </main>
    </div>
  );
}
