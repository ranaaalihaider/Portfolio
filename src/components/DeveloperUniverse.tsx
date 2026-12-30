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
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Expand,
  Globe,
  Images,
  Layers3,
  Mail,
  Menu,
  X,
  Orbit,
  Radar,
  Terminal,
  Crosshair,
  Smartphone,
  Cpu,
  Database,
  Cloud,
  Code2,
  Workflow,
  Boxes,
} from "lucide-react";
import {
  personalInfo,
  projects,
  services,
  skills,
  timeline,
} from "@/data/portfolio";
import { liveProducts, softwareProducts } from "@/data/products";
import { useLiveProductVersion } from "@/hooks/useLiveProductVersion";
import styles from "./DeveloperUniverse.module.css";

type Project = (typeof projects)[number];
const pad = (n: number) => String(n).padStart(2, "0");
const screenshotCount = projects.reduce((a, p) => a + p.screenshots.length, 0);
const projectGroups: Record<string, string[]> = {
  "Web & business": [
    "gituni",
    "muhammad-dental-care",
    "rehman-agro-invoice-generator",
    "pos",
    "maroof-al-baraka",
    "navtarang",
    "property-circle",
  ],
  Mobile: ["civiceyeai", "halfway", "propbook"],
  "AI & analytics": ["gituni", "civiceyeai", "propbook", "measura"],
  "Systems & DevOps": ["grove", "cui-portal", "pos"],
};
const allFilters = ["All signals", ...Object.keys(projectGroups)];
const groupNames: Record<keyof typeof skills, string> = {
  Frontend: "Interface engineering",
  Backend: "Backend & systems",
  Databases: "Data & persistence",
  MobileDevelopment: "Mobile products",
  ProgrammingLanguages: "Programming",
  AIML: "Intelligence & applied AI",
  ToolsPlatforms: "Cloud, automation & tools",
};
const extraSkills: Record<keyof typeof skills, string[]> = {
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
  AIML: ["MediaPipe", "Computer Vision", "LLM integration", "Groq AI"],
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
const skillIcons = {
  Frontend: Globe,
  Backend: Boxes,
  Databases: Database,
  MobileDevelopment: Smartphone,
  ProgrammingLanguages: Code2,
  AIML: Cpu,
  ToolsPlatforms: Cloud,
};
const skillKeys = Object.keys(skills) as (keyof typeof skills)[];
const allSkills = Object.fromEntries(
  skillKeys.map((key) => [
    key,
    [...new Set([...skills[key], ...extraSkills[key]])],
  ]),
) as Record<keyof typeof skills, string[]>;
const skillCount = new Set(Object.values(allSkills).flat()).size;
const nav = [
  ["projects", "Atlas"],
  ["skills", "Systems"],
  ["products", "Products"],
  ["about", "Pilot"],
  ["contact", "Contact"],
] as const;
const links = [
  ["Email", personalInfo.email, `mailto:${personalInfo.email}`, Mail],
  ["GitHub", "@ranaaalihaider", personalInfo.github, Code2],
  ["LinkedIn", "Rana Ali Haider", personalInfo.linkedin, Globe],
  [
    "WhatsApp",
    personalInfo.phone,
    `https://wa.me/${personalInfo.phone.replace(/\D/g, "")}`,
    ArrowUpRight,
  ],
] as const;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}
type Point = { x: number; y: number; z: number };
function projectPoint(
  point: Point,
  rx: number,
  ry: number,
  w: number,
  h: number,
  zoom: number,
) {
  const x1 = point.x * Math.cos(ry) + point.z * Math.sin(ry);
  const z1 = -point.x * Math.sin(ry) + point.z * Math.cos(ry);
  const y2 = point.y * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = point.y * Math.sin(rx) + z1 * Math.cos(rx);
  const scale = 3.7 / (3.7 - z2);
  return {
    x: w * 0.5 + x1 * scale * Math.min(w * 0.37, h * 0.49) * zoom,
    y: h * 0.48 + y2 * scale * Math.min(w * 0.34, h * 0.4) * zoom,
    z: z2,
    scale,
  };
}
const orbitPoints = Array.from({ length: projects.length }, (_, i) => {
  const angle = (i / projects.length) * Math.PI * 2 - Math.PI / 2;
  const radius = i % 2 ? 1.04 : 0.93;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    z: Math.sin(angle * 2.3) * 0.38,
  };
});
const starPositions = Array.from({ length: 145 }, (_, i) => ({
  x: (((Math.sin(i * 293.17) * 43758.5453) % 1) + 1) % 1,
  y: (((Math.sin(i * 173.31 + 6) * 85462.58) % 1) + 1) % 1,
  size: i % 17 === 0 ? 1.8 : i % 4 === 0 ? 1.05 : 0.55,
  a: 0.28 + ((i * 17) % 71) / 100,
}));
const wirePoints = Array.from({ length: 6 }, (_, line) =>
  Array.from({ length: 73 }, (_, index) => {
    const a = (index / 72) * Math.PI * 2;
    const tilt = (line / 6) * Math.PI;
    return {
      x: Math.cos(a) * 1.02,
      y: Math.sin(a) * Math.cos(tilt) * 1.02,
      z: Math.sin(a) * Math.sin(tilt) * 1.02,
    };
  }),
);
function OrbitMap({
  selected,
  onSelect,
  reduced,
}: {
  selected: number;
  onSelect: (index: number) => void;
  reduced: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const aim = useRef({ x: 0, y: 0 });
  const chosen = useRef(selected);
  const focused = useRef(-1);
  const hovered = useRef(false);
  useEffect(() => {
    chosen.current = selected;
  }, [selected]);
  useEffect(() => {
    const el = stage.current,
      cvs = canvas.current;
    if (!el || !cvs) return;
    const ctx = cvs.getContext("2d");
    if (!ctx) return;
    let width = 1,
      height = 1,
      frame = 0,
      active = true,
      tiltX = 0.06,
      tiltY = 0,
      time = 0,
      last = performance.now(),
      zoom = 1;
    const resize = () => {
      width = el.clientWidth;
      height = el.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.max(1, Math.floor(width * dpr));
      cvs.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const paint = (ts: number) => {
      if (!active) return;
      if (ts - last < 28) {
        frame = requestAnimationFrame(paint);
        return;
      }
      const dt = Math.min(60, ts - last);
      last = ts;
      time += reduced ? 0 : dt;
      const rect = el.getBoundingClientRect();
      const scroll = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(rect.height, 1)),
      );
      const locked = hovered.current || focused.current >= 0;
      const targetX = reduced ? 0.07 : aim.current.y * 0.29 + scroll * 0.22;
      const targetY = reduced ? 0 : aim.current.x * 0.58 + scroll * 0.66;
      const targetZoom = reduced ? 1 : 1 + scroll * 0.08;
      const settle = (v: number, target: number) =>
        Math.abs(target - v) < 0.002 ? target : v + (target - v) * 0.16;
      if (!locked) {
        tiltX = settle(tiltX, targetX);
        tiltY = settle(tiltY, targetY);
        zoom = settle(zoom, targetZoom);
      }
      if (rect.bottom > -40 && rect.top < window.innerHeight + 40) {
        ctx.clearRect(0, 0, width, height);
        const cx = width * 0.5,
          cy = height * 0.48;
        const aura = ctx.createRadialGradient(
          cx,
          cy,
          5,
          cx,
          cy,
          Math.min(width, height) * 0.48,
        );
        aura.addColorStop(0, "rgba(113,84,255,.20)");
        aura.addColorStop(0.48, "rgba(51,105,255,.08)");
        aura.addColorStop(1, "rgba(4,8,24,0)");
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, width, height);
        starPositions.forEach((s, i) => {
          ctx.fillStyle = `rgba(180,194,255,${reduced ? s.a : s.a * (0.72 + 0.28 * Math.sin(time / 1100 + i))})`;
          ctx.beginPath();
          ctx.arc(s.x * width, s.y * height, s.size, 0, Math.PI * 2);
          ctx.fill();
        });
        const pr = (p: Point) =>
          projectPoint(p, tiltX, tiltY, width, height, zoom);
        wirePoints.forEach((ring, ringIndex) => {
          for (let i = 1; i < ring.length; i++) {
            const a = pr(ring[i - 1]),
              b = pr(ring[i]),
              bright = (a.z + b.z) / 2;
            ctx.strokeStyle =
              bright > 0
                ? `rgba(145,164,255,${0.18 + bright * 0.19})`
                : "rgba(122,136,232,.095)";
            ctx.lineWidth = ringIndex === 0 ? 1.35 : 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        });
        orbitPoints.map(pr).forEach((p, i) => {
          const selected = i === chosen.current;
          ctx.strokeStyle = selected
            ? "rgba(209,255,107,.82)"
            : "rgba(159,177,255,.13)";
          ctx.lineWidth = selected ? 1.5 : 0.65;
          ctx.setLineDash(selected ? [6, 6] : [3, 8]);
          ctx.lineDashOffset = reduced ? 0 : -time * 0.018;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          ctx.setLineDash([]);
          if (selected) {
            ctx.strokeStyle = "rgba(209,255,107,.30)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(
              p.x,
              p.y,
              26 * p.scale * (reduced ? 1 : 0.9 + Math.sin(time / 340) * 0.12),
              0,
              Math.PI * 2,
            );
            ctx.stroke();
          }
          const node = nodeRefs.current[i];
          if (node) {
            node.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%) scale(${Math.max(0.82, Math.min(1.14, p.scale))})`;
            node.style.zIndex = selected
              ? "30"
              : String(Math.round(12 + p.z * 6));
            node.style.opacity = selected
              ? "1"
              : String(Math.max(0.7, 0.91 + p.z * 0.18));
          }
        });
      }
      frame = requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    frame = requestAnimationFrame(paint);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduced]);
  const current = projects[selected];
  return (
    <div className={styles.orbitShell}>
      <div className={styles.orbitHeader}>
        <span>
          <Radar size={14} /> LIVE CONSTELLATION
        </span>
        <span className={styles.orbitLabel}>
          13 PROJECT SIGNALS <i />
        </span>
      </div>
      <div
        ref={stage}
        className={styles.orbitStage}
        onPointerMove={(event) => {
          const r = event.currentTarget.getBoundingClientRect();
          aim.current = {
            x: ((event.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1,
            y: ((event.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1,
          };
        }}
        onPointerLeave={() => {
          aim.current = { x: 0, y: 0 };
        }}
      >
        <canvas
          ref={canvas}
          className={styles.orbitCanvas}
          aria-hidden="true"
        />
        <div className={styles.stageGrid} aria-hidden="true" />
        <div className={styles.coreHalo} aria-hidden="true">
          <div />
          <div />
          <div />
        </div>
        <div className={styles.portraitCore}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Profile.png" alt="Ali Haider" />
          <div className={styles.portraitScan} aria-hidden="true" />
          <span>CORE // A.H.</span>
        </div>
        {projects.map((p, index) => (
          <button
            key={p.id}
            type="button"
            ref={(el) => {
              nodeRefs.current[index] = el;
            }}
            className={`${styles.orbitNode} ${selected === index ? styles.nodeActive : ""}`}
            style={{ left: 0, top: 0 }}
            aria-label={`Select project ${pad(index + 1)}: ${p.title}`}
            aria-pressed={selected === index}
            onClick={() => onSelect(index)}
            onPointerEnter={() => {
              hovered.current = true;
            }}
            onPointerLeave={() => {
              hovered.current = false;
            }}
            onFocus={() => {
              focused.current = index;
            }}
            onBlur={() => {
              focused.current = -1;
            }}
          >
            <span>{pad(index + 1)}</span>
            <small>{p.title}</small>
          </button>
        ))}
        <div className={styles.stageCoordinate} aria-hidden="true">
          <span>33°41′ N</span>
          <span>73°03′ E</span>
        </div>
        <div className={styles.stageHint}>
          <Crosshair size={13} /> MOVE TO CHANGE ORBIT · SELECT A SIGNAL
        </div>
      </div>
      <div className={styles.orbitSelection} key={current.id}>
        <div className={styles.selectedIndex}>
          <span>SIGNAL</span>
          <strong>{pad(selected + 1)}</strong>
        </div>
        <div className={styles.selectedText}>
          <strong>{current.title}</strong>
          <span>{current.type}</span>
        </div>
        <a href="#projects" className={styles.inspectOrbit}>
          Inspect <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}

function ScreenshotGallery({
  project,
  initial,
  onClose,
}: {
  project: Project;
  initial: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initial);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = project.screenshots.length;
  const move = useCallback(
    (delta: number) => setIndex((i) => (i + delta + count) % count),
    [count],
  );
  useEffect(() => {
    const node = dialog.current,
      previous = document.activeElement as HTMLElement | null;
    if (!node) return;
    node.showModal();
    closeRef.current?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (node.open) node.close();
      document.body.style.overflow = oldOverflow;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={styles.galleryDialog}
      aria-labelledby="universe-gallery-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          move(-1);
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          move(1);
        }
      }}
    >
      <div className={styles.galleryInner}>
        <header className={styles.galleryHeader}>
          <div>
            <span className={styles.micro}>
              SIGNAL ARCHIVE / {pad(index + 1)} OF {pad(count)}
            </span>
            <h2 id="universe-gallery-title">{project.title}</h2>
          </div>
          <button
            ref={closeRef}
            className={styles.iconButton}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
          >
            <X size={25} />
          </button>
        </header>
        <div className={styles.galleryFrame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={project.screenshots[index]}
            src={project.screenshots[index]}
            alt={`${project.title} screenshot ${index + 1} of ${count}`}
          />
          <button
            type="button"
            onClick={() => move(-1)}
            className={`${styles.galleryArrow} ${styles.galleryPrev}`}
            aria-label="Previous screenshot"
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            className={`${styles.galleryArrow} ${styles.galleryNext}`}
            aria-label="Next screenshot"
          >
            <ArrowRight />
          </button>
        </div>
        <div className={styles.galleryBottom}>
          <span aria-live="polite">
            IMAGE {pad(index + 1)} / {pad(count)}
          </span>
          <a href={project.screenshots[index]} target="_blank" rel="noreferrer">
            Open full-resolution image <ArrowUpRight size={15} />
          </a>
        </div>
        <div className={styles.galleryThumbs}>
          {project.screenshots.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show screenshot ${i + 1}`}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className={index === i ? styles.thumbActive : ""}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" />
              <span>{pad(i + 1)}</span>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
function SectionHeading({
  num,
  label,
  title,
  subtitle,
}: {
  num: string;
  label: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <span className={styles.sectionCode}>
        <i /> {num} / {label}
      </span>
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}
function ProductModule() {
  const product = liveProducts[0] ?? softwareProducts[0];
  const version = useLiveProductVersion(product.slug, product.version);
  return (
    <div className={styles.productModule}>
      <div className={styles.productVisual}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.heroImage}
          alt={product.heroImageAlt}
          loading="lazy"
        />
        <div className={styles.productBadge}>
          <i /> RELEASE {version || product.version}
        </div>
        <div className={styles.productCorner}>SYSTEM 01</div>
      </div>
      <div className={styles.productCopy}>
        <span className={styles.micro}>
          INDEPENDENT SOFTWARE / {product.category.toUpperCase()}
        </span>
        <h3>{product.name}</h3>
        <p className={styles.productTagline}>{product.tagline}</p>
        <p>{product.summary}</p>
        <ul>
          {product.highlights.map((item) => (
            <li key={item}>
              <i />
              {item}
            </li>
          ))}
        </ul>
        <div className={styles.chipRow}>
          {[...product.platforms, ...product.connectivity].map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
        <div className={styles.productActions}>
          <Link href={product.href} className={styles.primaryButton}>
            Open product <ArrowUpRight size={17} />
          </Link>
          <Link href="/products" className={styles.textLink}>
            All products <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
export default function DeveloperUniverse({
  switcher,
}: {
  switcher: ReactNode;
}) {
  const [active, setActive] = useState(0),
    [filter, setFilter] = useState("All signals"),
    [shot, setShot] = useState(0);
  const [gallery, setGallery] = useState(false),
    [skillGroup, setSkillGroup] = useState<keyof typeof skills>("Frontend"),
    [menu, setMenu] = useState(false);
  const reduced = useReducedMotion();
  const project = projects[active];
  const filteredIndices = projects
    .map((_, i) => i)
    .filter(
      (i) =>
        filter === "All signals" ||
        projectGroups[filter].includes(projects[i].id),
    );
  const activeShot = Math.min(shot, project.screenshots.length - 1);
  const selectSignal = (index: number, resetFilter = false) => {
    setActive(index);
    setShot(0);
    if (resetFilter) setFilter("All signals");
  };
  const selectFilter = (name: string) => {
    setFilter(name);
    if (name !== "All signals" && !projectGroups[name].includes(project.id))
      selectSignal(
        projects.findIndex((p) => projectGroups[name].includes(p.id)),
      );
  };
  const prevNext = (delta: number) => {
    const current = filteredIndices.indexOf(active);
    selectSignal(
      filteredIndices[
        (current + delta + filteredIndices.length) % filteredIndices.length
      ],
    );
  };
  return (
    <div className={styles.universe}>
      <header className={styles.navHeader}>
        <a href="#home" className={styles.logo} aria-label="Ali Haider home">
          <span className={styles.logoGlyph}>
            <Orbit size={23} />
          </span>
          <div>
            <b>
              AH<span>.</span>
            </b>
            <small>MISSION CONTROL</small>
          </div>
        </a>
        <nav
          aria-label="Universe navigation"
          className={`${styles.navList} ${menu ? styles.menuOpen : ""}`}
        >
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className={styles.navActions}>
          {switcher}
          <a className={styles.navContact} href="#contact">
            Connect <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            onClick={() => setMenu(!menu)}
            className={styles.mobileMenu}
            aria-expanded={menu}
            aria-label="Toggle navigation"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main-content" className={styles.main}>
        <section id="home" className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.topTelemetry}>
            <span>
              <i /> SYSTEM ONLINE <b>·</b> ISLAMABAD, PK
            </span>
            <span>
              PORTFOLIO v.2026 <b>·</b> INTERACTIVE EDITION
            </span>
          </div>
          <div className={styles.heroLayout}>
            <div className={styles.heroCopy}>
              <span className={styles.heroKicker}>
                <i /> SOFTWARE ENGINEER <b>×</b> INDEPENDENT CREATOR
              </span>
              <h1>
                <span>Explore</span>
                <br />
                my <em>digital</em>
                <br />
                <strong>
                  universe<span>.</span>
                </strong>
              </h1>
              <p>
                Hey, I&apos;m <b>Ali Haider.</b> I design and engineer systems
                that transform ideas into working software, from intelligent
                platforms to real-world products.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#projects">
                  Enter the atlas <ArrowDown size={17} />
                </a>
                <a href="/cv.pdf" download className={styles.secondaryButton}>
                  <Download size={16} /> Download CV
                </a>
              </div>
              <div className={styles.heroStats}>
                <div>
                  <strong>{pad(projects.length)}</strong>
                  <span>PROJECTS</span>
                </div>
                <div>
                  <strong>{screenshotCount}</strong>
                  <span>VISUALS</span>
                </div>
                <div>
                  <strong>08</strong>
                  <span>SEMESTER</span>
                </div>
              </div>
            </div>
            <OrbitMap
              selected={active}
              onSelect={(index) => selectSignal(index, true)}
              reduced={reduced}
            />
          </div>
          <div className={styles.heroFooter}>
            <span>01 — 06 / EXPLORATION MODULES</span>
            <a href="#projects">
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={13} />
            </a>
            <span>CREATED BY ALI HAIDER</span>
          </div>
        </section>
        <section id="projects" className={styles.section}>
          <SectionHeading
            num="01"
            label="PROJECT ATLAS"
            title={
              <>
                Signals from <em>the lab.</em>
              </>
            }
            subtitle="Select any signal to inspect the actual system, architecture, technology stack, and visual evidence."
          />
          <div
            className={styles.workFilters}
            role="group"
            aria-label="Filter projects"
          >
            {allFilters.map((f) => (
              <button
                type="button"
                key={f}
                className={filter === f ? styles.filterActive : ""}
                aria-pressed={filter === f}
                onClick={() => selectFilter(f)}
              >
                {f}
                <span>
                  {f === "All signals"
                    ? projects.length
                    : projectGroups[f].length}
                </span>
              </button>
            ))}
          </div>
          <div className={styles.missionPanel}>
            <aside className={styles.missionIndex} aria-label="Project signals">
              <div className={styles.indexHeader}>
                <span>
                  <Layers3 size={15} /> SIGNAL INDEX
                </span>
                <b>{pad(filteredIndices.length)} FOUND</b>
              </div>
              <div className={styles.indexList}>
                {filteredIndices.map((index) => (
                  <button
                    key={projects[index].id}
                    type="button"
                    className={active === index ? styles.indexActive : ""}
                    aria-pressed={active === index}
                    onClick={() => selectSignal(index)}
                  >
                    <span className={styles.indexNum}>{pad(index + 1)}</span>
                    <div>
                      <strong>{projects[index].title}</strong>
                      <small>{projects[index].type}</small>
                    </div>
                    <ArrowUpRight size={15} />
                  </button>
                ))}
              </div>
            </aside>
            <article className={styles.missionWorkspace} key={project.id}>
              <div className={styles.workspaceBar}>
                <span>
                  <i /> SIGNAL ACQUIRED // {pad(active + 1)}
                </span>
                <span>
                  {project.screenshots.length} IMAGE
                  {project.screenshots.length === 1 ? "" : "S"}
                </span>
              </div>
              <div className={styles.missionImage}>
                <button
                  type="button"
                  className={styles.mediaOpen}
                  onClick={() => setGallery(true)}
                  aria-label={`View ${project.title} screenshot gallery`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={project.screenshots[activeShot]}
                    src={project.screenshots[activeShot]}
                    alt={`${project.title} interface screenshot ${activeShot + 1}`}
                    loading="lazy"
                  />
                  <span>
                    <Expand size={17} /> VIEW FULL IMAGE
                  </span>
                </button>
                <div className={styles.frameBar}>
                  <button
                    type="button"
                    onClick={() =>
                      setShot(
                        (s) =>
                          (s + project.screenshots.length - 1) %
                          project.screenshots.length,
                      )
                    }
                    aria-label="Previous project screenshot"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <span>
                    {pad(activeShot + 1)} / {pad(project.screenshots.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setShot((s) => (s + 1) % project.screenshots.length)
                    }
                    aria-label="Next project screenshot"
                  >
                    <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className={styles.galleryButton}
                    onClick={() => setGallery(true)}
                  >
                    <Images size={15} /> Open gallery
                  </button>
                </div>
              </div>
              <div className={styles.missionDetails}>
                <div className={styles.missionOverview}>
                  <span className={styles.micro}>
                    {project.type.toUpperCase()}
                  </span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className={styles.chipRow}>
                    {(project.technologies.length
                      ? project.technologies
                      : ["Custom Software"]
                    ).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className={styles.projectLinks}>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.primaryButton}
                      >
                        Live website <ArrowUpRight size={16} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.secondaryButton}
                      >
                        <Code2 size={15} /> Source
                      </a>
                    )}
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={() => setGallery(true)}
                    >
                      <Images size={16} /> All screenshots
                    </button>
                  </div>
                </div>
                <div className={styles.featureList}>
                  <span className={styles.micro}>SYSTEM CAPABILITIES</span>
                  <ul>
                    {project.features.map((f) => (
                      <li key={f}>
                        <i />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className={styles.missionFooter}>
                <button type="button" onClick={() => prevNext(-1)}>
                  <ArrowLeft size={16} /> Previous signal
                </button>
                <span>
                  {pad(filteredIndices.indexOf(active) + 1)} OF{" "}
                  {pad(filteredIndices.length)}
                </span>
                <button type="button" onClick={() => prevNext(1)}>
                  Next signal <ArrowRight size={16} />
                </button>
              </div>
            </article>
          </div>
        </section>
        <section id="skills" className={styles.section}>
          <SectionHeading
            num="02"
            label="SYSTEMS ENGINEERING"
            title={
              <>
                The <em>tech stack.</em>
              </>
            }
            subtitle="Languages, frameworks, platforms, and applied AI tools used across real projects."
          />
          <div className={styles.techLayout}>
            <div className={styles.skillNav}>
              {skillKeys.map((key, i) => {
                const Icon = skillIcons[key];
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={skillGroup === key}
                    className={skillGroup === key ? styles.skillActive : ""}
                    onClick={() => setSkillGroup(key)}
                  >
                    <span>{pad(i + 1)}</span>
                    <Icon size={18} />
                    <b>{groupNames[key]}</b>
                    <small>{allSkills[key].length}</small>
                    <ArrowRight size={16} />
                  </button>
                );
              })}
            </div>
            <div className={styles.skillPanel} key={skillGroup}>
              <div className={styles.skillBackdrop} aria-hidden="true" />
              <div className={styles.skillPanelStatus}>
                <span>
                  <i /> MODULE ACTIVE
                </span>
                <span>{pad(allSkills[skillGroup].length)} TECHNOLOGIES</span>
              </div>
              <div className={styles.skillPanelTitle}>
                <Terminal size={39} strokeWidth={1.1} />
                <h3>{groupNames[skillGroup]}</h3>
                <p>
                  Explore the capabilities that power my software engineering
                  projects.
                </p>
              </div>
              <div className={styles.skillTags}>
                {allSkills[skillGroup].map((name, i) => (
                  <div
                    key={name}
                    style={{ animationDelay: `${Math.min(i * 25, 250)}ms` }}
                  >
                    <span>
                      <i />
                      {name}
                    </span>
                    <small>{pad(i + 1)}</small>
                  </div>
                ))}
              </div>
              <div className={styles.skillPanelFooter}>
                <span>ENGINEERING TOOLKIT</span>
                <span>
                  {skillCount} UNIQUE SKILLS ACROSS {skillKeys.length} SYSTEMS
                </span>
              </div>
            </div>
          </div>
        </section>
        <section id="products" className={styles.section}>
          <SectionHeading
            num="03"
            label="DEPLOYED PRODUCTS"
            title={
              <>
                Made to <em>ship.</em>
              </>
            }
            subtitle="Independent software, designed for real workflows and real people."
          />
          <ProductModule />
        </section>
        <section id="about" className={styles.section}>
          <SectionHeading
            num="04"
            label="PILOT PROFILE"
            title={
              <>
                Meet <em>the engineer.</em>
              </>
            }
            subtitle="The person behind the systems, projects, and experiments."
          />
          <div className={styles.profileModule}>
            <div className={styles.profileVisual}>
              <div className={styles.profileCode}>IDENTITY // AH-001</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Profile.png" alt="Ali Haider" loading="lazy" />
              <div className={styles.profileName}>
                <span>
                  <i /> AVAILABLE FOR OPPORTUNITIES
                </span>
                <h3>
                  Ali Haider<span>.</span>
                </h3>
                <p>Software Engineer | Full-Stack Developer</p>
              </div>
            </div>
            <div className={styles.profileCopy}>
              <span className={styles.micro}>ABOUT THE PILOT</span>
              <h3>Building practical software for a world that moves fast.</h3>
              <p>{personalInfo.shortIntro}</p>
              <div className={styles.profileFacts}>
                <div>
                  <span>EDUCATION</span>
                  <strong>{personalInfo.university}</strong>
                  <p>{personalInfo.degree}</p>
                </div>
                <div>
                  <span>ACADEMIC STATUS</span>
                  <strong>8th Semester · 3.38 CGPA</strong>
                  <p>Expected graduation: June 2027</p>
                </div>
                <div>
                  <span>BASE</span>
                  <strong>Islamabad, Pakistan</strong>
                  <p>Open to local, remote & international work</p>
                </div>
              </div>
              <a href="/cv.pdf" download className={styles.primaryButton}>
                <Download size={16} /> Download my CV
              </a>
            </div>
          </div>
          <div id="experience" className={styles.timeline}>
            <div className={styles.timelineHead}>
              <span>
                <Workflow size={17} /> FLIGHT LOG
              </span>
              <b>2022 — PRESENT</b>
            </div>
            {timeline.map((step, index) => (
              <div className={styles.timelineRow} key={step.year}>
                <span className={styles.timelineIndex}>{pad(index + 1)}</span>
                <h4>{step.year}</h4>
                <i />
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="services" className={styles.section}>
          <SectionHeading
            num="05"
            label="AVAILABLE MISSIONS"
            title={
              <>
                How I can <em>help.</em>
              </>
            }
            subtitle="End-to-end engineering for useful, reliable software."
          />
          <div className={styles.servicesList}>
            {services.map((service, i) => (
              <a href="#contact" key={service.title}>
                <span>{pad(i + 1)}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ArrowUpRight size={20} />
              </a>
            ))}
          </div>
        </section>
        <section id="contact" className={styles.contactSection}>
          <div className={styles.contactRings} aria-hidden="true">
            <div />
            <div />
            <div />
          </div>
          <div className={styles.contactLead}>
            <span className={styles.sectionCode}>
              <i /> 06 / OPEN CHANNEL
            </span>
            <h2>
              Let&apos;s build
              <br />
              <em>something.</em>
            </h2>
            <p>
              Available for meaningful projects, internships, engineering roles,
              and collaborations.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className={styles.primaryButton}
            >
              Start a conversation <ArrowUpRight size={19} />
            </a>
          </div>
          <div className={styles.contactLinks}>
            {links.map(([label, value, href, Icon]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
              >
                <Icon size={20} />
                <div>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <span>
          <Orbit size={18} /> © {new Date().getFullYear()} Ali Haider
        </span>
        <a href="#home">
          Return to orbit <ArrowUpRight size={15} />
        </a>
        <span>ENGINEERED FOR THE WEB</span>
      </footer>
      {gallery && (
        <ScreenshotGallery
          project={project}
          initial={activeShot}
          onClose={() => setGallery(false)}
        />
      )}
    </div>
  );
}
