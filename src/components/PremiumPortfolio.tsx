"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Menu,
  X,
  Play,
  Pause,
  Images,
} from "lucide-react";
import {
  personalInfo,
  projects,
  services,
  skills,
  timeline,
} from "@/data/portfolio";
import {
  liveProducts,
  softwareProducts,
  type SoftwareProduct,
} from "@/data/products";
import { useLiveProductVersion } from "@/hooks/useLiveProductVersion";
import styles from "./PremiumPortfolio.module.css";

type Project = (typeof projects)[number];
const navItems = [
  ["projects", "Work"],
  ["products", "Products"],
  ["about", "About"],
  ["skills", "Stack"],
  ["services", "Services"],
  ["contact", "Contact"],
] as const;
const groupNames = {
  Frontend: "Frontend & interface",
  Backend: "Backend & architecture",
  Databases: "Data & persistence",
  MobileDevelopment: "Mobile engineering",
  ProgrammingLanguages: "Languages",
  AIML: "AI & applied ML",
  ToolsPlatforms: "Tools & cloud",
} as const;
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
const groups: Record<string, string[]> = {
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
const allFilters = ["All work", ...Object.keys(groups)];
const contactLinks = [
  ["Email", personalInfo.email, `mailto:${personalInfo.email}`],
  ["GitHub", "@ranaaalihaider", personalInfo.github],
  ["LinkedIn", "Rana Ali Haider", personalInfo.linkedin],
  [
    "WhatsApp",
    personalInfo.phone,
    `https://wa.me/${personalInfo.phone.replace(/\D/g, "")}`,
  ],
];
const fmt = (n: number) => String(n).padStart(2, "0");
const assetLabel = (path: string, index: number) =>
  path
    .split("/")
    .pop()
    ?.replace(/\.[^.]+$/, "")
    .replace(/[-_]/g, " ")
    .replace(/^gituni /, "")
    .replace(/^\d+$/, `Screenshot ${index + 1}`) || `Screenshot ${index + 1}`;

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { y: [14, 0], opacity: [0.8, 1] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function External({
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
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}
function SectionIntro({
  number,
  eyebrow,
  title,
  copy,
}: {
  number: string;
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <Reveal className={styles.sectionIntro}>
      <div className={styles.sectionLabel}>
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <div>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </Reveal>
  );
}
function Navigation({ directory = false }: { directory?: boolean }) {
  const anchor = (id: string) => (directory ? `/#${id}` : `#${id}`);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className={styles.navbar}>
      <div className={styles.navInner}>
        <Link
          href={anchor("home")}
          className={styles.brand}
          aria-label="Ali Haider, home"
        >
          <span className={styles.brandMark}>
            ah<span>.</span>
          </span>
          <span>
            Ali Haider
            <br />
            <small>INDEPENDENT ENGINEER</small>
          </span>
        </Link>
        <nav aria-label="Primary navigation" className={styles.desktopNav}>
          {navItems.map(([id, label]) => (
            <Link key={id} href={anchor(id)}>
              {label}
            </Link>
          ))}
        </nav>
        <Link href={anchor("contact")} className={styles.navAction}>
          Let&apos;s talk <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="portfolio-mobile-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="portfolio-mobile-nav"
          aria-label="Mobile navigation"
          className={styles.mobileNav}
        >
          {navItems.map(([id, label]) => (
            <Link key={id} href={anchor(id)} onClick={() => setOpen(false)}>
              {label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
          <a href="/cv.pdf" download>
            Download CV <Download size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.heroTop}>
        <span>
          <i className={styles.statusDot} /> AVAILABLE FOR WORK & COLLABORATIONS
        </span>
        <span>ISLAMABAD, PK · WORKING WORLDWIDE</span>
      </div>
      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <motion.div
            initial={reduced ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.eyebrow}>
              SOFTWARE ENGINEERING / PRODUCT STUDIO
            </div>
            <h1 id="hero-heading">
              Designing
              <br />
              software<span className={styles.heroPeriod}>.</span>
              <br />
              <em>
                Building what
                <br className={styles.heroBreak} /> matters.
              </em>
            </h1>
          </motion.div>
          <p>
            Hi, I&apos;m Ali Haider. I design and engineer thoughtful software
            for the web, mobile, business and the cloud. Real systems, real
            users, practical results.
          </p>
          <div className={styles.heroActions}>
            <a href="#projects" className={styles.primaryButton}>
              Explore my work <ArrowDown size={19} />
            </a>
            <a
              href="/cv.pdf"
              download="Ali_Haider_Resume.pdf"
              className={styles.outlineButton}
            >
              Download CV <Download size={17} />
            </a>
          </div>
          <div className={styles.heroSocial}>
            <External href={personalInfo.github}>GitHub</External>
            <External href={personalInfo.linkedin}>LinkedIn</External>
            <a href={`mailto:${personalInfo.email}`}>
              Email <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div
          className={styles.heroArt}
          onPointerMove={(e) => {
            if (reduced || e.pointerType === "touch") return;
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--mx",
              `${((e.clientX - r.left) / r.width) * 100}%`,
            );
            e.currentTarget.style.setProperty(
              "--my",
              `${((e.clientY - r.top) / r.height) * 100}%`,
            );
          }}
        >
          <div className={styles.artGrid} />
          <svg
            className={styles.artOrbit}
            viewBox="0 0 500 560"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="orbital-stroke">
                <stop stopColor="#a6cf60" />
                <stop offset="1" stopColor="#ecf0d6" stopOpacity=".12" />
              </linearGradient>
            </defs>
            {Array.from({ length: 9 }, (_, i) => (
              <ellipse
                key={i}
                cx="250"
                cy="280"
                rx={115 + i * 13}
                ry={200 - i * 8}
                transform={`rotate(${i * 22} 250 280)`}
                fill="none"
                stroke="url(#orbital-stroke)"
                strokeWidth=".7"
                opacity=".7"
              />
            ))}
            <circle
              cx="250"
              cy="280"
              r="226"
              fill="none"
              stroke="#879681"
              strokeOpacity=".22"
              strokeDasharray="2 9"
            />
            <path
              d="M250 23V537M23 280H477"
              stroke="#a6cf60"
              strokeOpacity=".16"
              strokeDasharray="2 10"
            />
          </svg>
          <div className={styles.artScan} />
          <div className={styles.artPhoto}>
            <img
              src="/Profile.png"
              alt="Ali Haider"
              width={1326}
              height={1186}
              fetchPriority="high"
            />
          </div>
          <div className={styles.artTop}>
            <span>FIELD NOTES</span>
            <span>01 / {fmt(projects.length)}</span>
          </div>
          <span className={styles.artCoord}>
            33° 41′ N<br />
            73° 03′ E
          </span>
          <div className={styles.artCaption}>
            <span>
              <i className={styles.statusDot} /> ALI HAIDER
            </span>
            <strong>
              Engineer.
              <br />
              Maker.
            </strong>
            <span>CREATIVE TECHNOLOGY / 2026</span>
          </div>
          <div className={styles.artCross}>+</div>
        </div>
      </div>
      <div className={styles.heroBottom}>
        <span>Web / Mobile / AI / Cloud</span>
        <span>
          <ArrowDown size={14} /> SCROLL TO EXPLORE
        </span>
        <span>{fmt(projects.length)} PROJECTS IN THE INDEX</span>
      </div>
    </section>
  );
}
function ProjectDetails({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [play, setPlay] = useState(false);
  const reduced = useReducedMotion();
  const total = project.screenshots.length;
  const step = useCallback(
    (delta: number) => setIndex((i) => (i + delta + total) % total),
    [total],
  );
  useEffect(() => {
    const d = dialog.current;
    const previous = document.activeElement as HTMLElement | null;
    d?.showModal();
    const scroll = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      d?.close();
      document.body.style.overflow = scroll;
      previous?.focus();
    };
  }, []);
  useEffect(() => {
    if (!play || reduced || total < 2) return;
    const id = setInterval(() => step(1), 3500);
    return () => clearInterval(id);
  }, [play, reduced, step, total]);
  return (
    <dialog
      ref={dialog}
      className={styles.gallery}
      aria-labelledby="case-study-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setPlay(false);
          step(1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setPlay(false);
          step(-1);
        }
      }}
    >
      <div className={styles.galleryShell}>
        <header className={styles.galleryHeader}>
          <div>
            <div className={styles.eyebrow}>
              PROJECT CASE STUDY / {project.type}
            </div>
            <h2 id="case-study-title">{project.title}</h2>
          </div>
          <button
            className={styles.iconButton}
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            autoFocus
          >
            <X size={22} />
          </button>
        </header>
        <div className={styles.galleryBody}>
          <div>
            <div className={styles.galleryImage}>
              {total > 0 && (
                <img
                  key={project.screenshots[index]}
                  src={project.screenshots[index]}
                  alt={`${project.title}: ${assetLabel(project.screenshots[index], index)}`}
                />
              )}
            </div>
            {total > 0 && (
              <External
                href={project.screenshots[index]}
                className={styles.galleryFullSize}
              >
                Open full-resolution image
              </External>
            )}
            <div className={styles.galleryControls}>
              <span aria-live="polite">
                {fmt(index + 1)} / {fmt(total)}{" "}
                <span className={styles.galleryLabel}>
                  {assetLabel(project.screenshots[index] || "", index)}
                </span>
              </span>
              <div>
                {!reduced && total > 1 && (
                  <button
                    className={styles.iconButton}
                    aria-label={play ? "Pause slideshow" : "Play slideshow"}
                    type="button"
                    onClick={() => setPlay(!play)}
                  >
                    {play ? <Pause size={17} /> : <Play size={17} />}
                  </button>
                )}
                <button
                  className={styles.iconButton}
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() => {
                    setPlay(false);
                    step(-1);
                  }}
                >
                  <ArrowLeft size={19} />
                </button>
                <button
                  className={styles.iconButton}
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() => {
                    setPlay(false);
                    step(1);
                  }}
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            </div>
            <div className={styles.thumbnails}>
              {project.screenshots.map((src, i) => (
                <button
                  type="button"
                  key={src}
                  aria-current={index === i ? "true" : undefined}
                  aria-label={`Show screenshot ${i + 1}: ${assetLabel(src, i)}`}
                  onClick={() => {
                    setIndex(i);
                    setPlay(false);
                  }}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
          <aside className={styles.galleryDetails}>
            <h3>Overview</h3>
            <p>{project.description}</p>
            <h3>Key features</h3>
            <ul>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h3>Technology</h3>
            <div className={styles.tags}>
              {project.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className={styles.galleryLinks}>
              {project.link && (
                <External href={project.link} className={styles.primaryButton}>
                  Live website
                </External>
              )}
              {project.github && (
                <External
                  href={project.github}
                  className={styles.outlineButton}
                >
                  GitHub
                </External>
              )}
            </div>
          </aside>
        </div>
      </div>
    </dialog>
  );
}
function ProjectCard({
  project,
  onOpen,
  featured = false,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  featured?: boolean;
}) {
  const no = projects.indexOf(project) + 1;
  return (
    <Reveal
      className={`${styles.projectCard} ${featured ? styles.featuredCard : ""}`}
    >
      <article>
        <button
          type="button"
          className={`${styles.projectVisual} ${groups.Mobile.includes(project.id) ? styles.mobileVisual : ""}`}
          onClick={() => onOpen(project)}
          aria-label={`View ${project.title} project and screenshots`}
        >
          <div className={styles.projectIndex}>
            {fmt(no)} / {fmt(projects.length)}
          </div>
          <img
            src={project.screenshots[0]}
            alt={`${project.title} interface`}
            loading="lazy"
            decoding="async"
          />
          <div className={styles.projectOverlay}>
            <span>
              <Images size={15} /> {project.screenshots.length} views
            </span>
            <span className={styles.roundArrow}>
              <ArrowUpRight size={24} />
            </span>
          </div>
        </button>
        <div className={styles.projectInfo}>
          <div>
            <div className={styles.eyebrow}>{project.type}</div>
            <h3>
              <button type="button" onClick={() => onOpen(project)}>
                {project.title}
              </button>
            </h3>
            <p>{project.description}</p>
            <div className={styles.tags}>
              {project.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className={styles.projectLinks}>
            <button type="button" onClick={() => onOpen(project)}>
              View project <ArrowUpRight size={16} />
            </button>
            {project.link && <External href={project.link}>Live demo</External>}
            {project.github && (
              <External href={project.github}>GitHub</External>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
function Work() {
  const [filter, setFilter] = useState("All work");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible =
    filter === "All work"
      ? projects
      : projects.filter((p) => groups[filter].includes(p.id));
  return (
    <section
      id="projects"
      className={`${styles.section} ${styles.workSection}`}
      aria-label="Selected work"
    >
      <SectionIntro
        number="01"
        eyebrow="WORK INDEX"
        title="The work speaks."
        copy="From intelligent developer tools to mobile applications and business platforms. A collection of actual software, interfaces and systems I’ve built."
      />
      <div className={styles.filters} role="group" aria-label="Filter projects">
        {allFilters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
            <span>
              {fmt(f === "All work" ? projects.length : groups[f].length)}
            </span>
          </button>
        ))}
      </div>
      <div className={styles.projectGrid}>
        {visible.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            featured={filter === "All work" && i === 0}
            onOpen={setSelected}
          />
        ))}
      </div>
      {selected && (
        <ProjectDetails
          key={selected.id}
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
function ProductCard({ product }: { product: SoftwareProduct }) {
  const version = useLiveProductVersion(product.slug, product.version);
  return (
    <Reveal className={styles.productCard}>
      <article className={styles.productVisual}>
        <div className={styles.productMeta}>
          <span>
            <i className={styles.statusDot} /> PUBLISHED SOFTWARE
          </span>
          <span>{version}</span>
        </div>
        <a href={product.href} aria-label={`Visit ${product.name}`}>
          <img
            src={product.heroImage}
            alt={product.heroImageAlt}
            loading="lazy"
          />
          <span className={styles.productView}>
            Open product <ArrowUpRight size={20} />
          </span>
        </a>
      </article>
      <div className={styles.productInfo}>
        <div className={styles.productTitle}>
          <img src={product.logo} alt="" width={44} height={44} />
          <h3>{product.name}</h3>
        </div>
        <p className={styles.productTagline}>{product.tagline}</p>
        <p>{product.summary}</p>
        <div className={styles.tags}>
          {product.platforms.concat(product.connectivity).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <ul>
          {product.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className={styles.heroActions}>
          <a href={product.href} className={styles.primaryButton}>
            Visit & download <ArrowUpRight size={18} />
          </a>
          {product.githubReleasesUrl && (
            <External
              href={product.githubReleasesUrl}
              className={styles.outlineButton}
            >
              Releases
            </External>
          )}
        </div>
      </div>
    </Reveal>
  );
}
function Products() {
  return (
    <section
      id="products"
      className={`${styles.section} ${styles.darkSection}`}
    >
      <SectionIntro
        number="02"
        eyebrow="INDEPENDENT PRODUCTS"
        title="Built to be used."
        copy="Practical standalone software, available to download and use."
      />
      {liveProducts.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
      <div className={styles.sectionTrailing}>
        <Link href="/products">
          Browse all products <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
function About() {
  return (
    <section id="about" className={styles.section}>
      <SectionIntro
        number="03"
        eyebrow="A LITTLE ABOUT ME"
        title="Curiosity is my method."
      />
      <div className={styles.aboutGrid}>
        <Reveal>
          <div className={styles.aboutText}>
            <p className={styles.aboutLead}>
              I turn challenging ideas into useful, maintainable software.
            </p>
            {personalInfo.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal className={styles.identityCard}>
          <div className={styles.eyebrow}>CURRENTLY / EDUCATION</div>
          <h3>{personalInfo.university}</h3>
          <p>{personalInfo.degree}</p>
          <div className={styles.identityDetails}>
            <span>2023 – June 2027 (expected)</span>
            <span>Final semester · CGPA 3.38</span>
            <span>Islamabad, Pakistan</span>
          </div>
          <a href="/cv.pdf" download className={styles.outlineButton}>
            Download resume <Download size={17} />
          </a>
        </Reveal>
      </div>
      <div id="experience" className={styles.timeline}>
        <div className={styles.sectionLabel}>
          <span>04</span>
          <span>THE JOURNEY</span>
        </div>
        {timeline.map((item) => (
          <Reveal className={styles.timelineRow} key={item.year}>
            <span>{item.year}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <span aria-hidden="true">↗</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Skills() {
  return (
    <section
      id="skills"
      className={`${styles.section} ${styles.skillsSection}`}
    >
      <SectionIntro
        number="05"
        eyebrow="TECHNICAL ECOSYSTEM"
        title="Tools for the job."
        copy="The languages, frameworks, cloud platforms and AI tools behind the work."
      />
      <div className={styles.skillGrid}>
        {(Object.keys(skills) as Array<keyof typeof skills>).map((key, i) => (
          <Reveal className={styles.skillRow} key={key}>
            <div>
              <span className={styles.eyebrow}>{fmt(i + 1)}</span>
              <h3>{groupNames[key]}</h3>
            </div>
            <div className={styles.tags}>
              {[...new Set([...skills[key], ...extraSkills[key]])].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Services() {
  return (
    <section
      id="services"
      className={`${styles.section} ${styles.darkSection}`}
    >
      <SectionIntro
        number="06"
        eyebrow="HOW I CAN HELP"
        title="Engineering with intent."
        copy="From a first idea to a working solution, I build practical products and systems that support real business workflows."
      />
      <div className={styles.serviceList}>
        {services.map((s, i) => (
          <Reveal className={styles.serviceRow} key={s.title}>
            <span>{fmt(i + 1)}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <a href="#contact" aria-label={`Discuss ${s.title}`}>
              <ArrowUpRight size={21} />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  return (
    <section
      id="contact"
      className={`${styles.section} ${styles.contactSection}`}
    >
      <div className={styles.sectionLabel}>
        <span>07</span>
        <span>GET IN TOUCH</span>
      </div>
      <Reveal>
        <h2>
          Have something
          <br />
          in mind<span>?</span>
        </h2>
        <p>
          Available for full-stack, mobile, AI, automation and business software
          projects, internships and engineering opportunities.
        </p>
        <a href={`mailto:${personalInfo.email}`} className={styles.contactCta}>
          Let&apos;s build it. <ArrowUpRight size={32} />
        </a>
      </Reveal>
      <div className={styles.contactGrid}>
        {contactLinks.map(([label, value, href]) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
          >
            <span>{label}</span>
            <strong>{value}</strong>
            <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
function Footer({ directory = false }: { directory?: boolean }) {
  return (
    <footer className={styles.footer}>
      <div>
        <Link href={directory ? "/" : "#home"} className={styles.brandMark}>
          ah<span>.</span>
        </Link>
        <span>
          Ali Haider
          <br />
          Independent software engineer.
        </span>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/products">Products</Link>
        <Link href={directory ? "/#projects" : "#projects"}>Work</Link>
        <a href="/cv.pdf" download>
          CV
        </a>
        <a href={directory ? "#main-content" : "#home"}>Back to top ↑</a>
      </nav>
      <span>© {new Date().getFullYear()} Ali Haider · Made with intent.</span>
    </footer>
  );
}
export default function PremiumPortfolio() {
  return (
    <div className={styles.shell}>
      <Navigation />
      <main id="main-content">
        <Hero />
        <Work />
        <Products />
        <About />
        <Skills />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export function PremiumProductsDirectory() {
  return (
    <div className={styles.shell}>
      <Navigation directory />
      <main id="main-content">
        <section className={`${styles.section} ${styles.catalogIntro}`}>
          <Link href="/" className={styles.catalogBack}>
            <ArrowLeft size={16} /> Back to portfolio
          </Link>
          <div className={styles.eyebrow}>ALI HAIDER / SOFTWARE PRODUCTS</div>
          <h1>
            Useful by design<span>.</span>
          </h1>
          <p>
            Standalone desktop, mobile, and web applications built to solve real
            workflow problems. Explore the complete collection with direct
            downloads.
          </p>
        </section>
        <section
          id="products"
          className={`${styles.section} ${styles.darkSection}`}
        >
          <SectionIntro
            number="01"
            eyebrow="PRODUCT DIRECTORY"
            title="Published software."
          />
          {softwareProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </section>
        <section className={`${styles.section} ${styles.catalogIntro}`}>
          <div className={styles.eyebrow}>GROWING MULTI-PRODUCT ECOSYSTEM</div>
          <h2>Looking for custom software or upcoming releases?</h2>
          <p>
            Every new utility and SaaS tool is published here with direct
            downloads and clear documentation.
          </p>
          <div className={styles.heroActions}>
            <Link href="/#contact" className={styles.primaryButton}>
              Let&apos;s work together <ArrowUpRight size={18} />
            </Link>
            <Link href="/" className={styles.outlineButton}>
              Back to portfolio <ArrowLeft size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer directory />
    </div>
  );
}
