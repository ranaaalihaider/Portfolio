import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { personalInfo } from "@/data/portfolio";
import { liveProducts } from "@/data/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-card/80 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-border/60">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
            >
              <span>
                <span className="text-primary">A</span>li{" "}
                <span className="text-primary">H</span>aider
              </span>
              <span className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                Studio
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Software Engineer &amp; independent product builder crafting
              full-stack web applications, business software, and offline-first
              desktop &amp; mobile utilities.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Ali Haider on GitHub"
                className="p-2 rounded-lg border border-border bg-background/70 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Ali Haider on LinkedIn"
                className="p-2 rounded-lg border border-border bg-background/70 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email Ali Haider"
                className="p-2 rounded-lg border border-border bg-background/70 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Software Products Backlinks */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Software Products
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  All Products Directory
                </Link>
              </li>
              {liveProducts.map((product) => (
                <li key={product.slug}>
                  <a
                    href={product.href}
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span>{product.name}</span>
                    <span className="text-[11px] text-muted-foreground/70">
                      ({product.version})
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
              {liveProducts[0]?.githubReleasesUrl && (
                <li>
                  <a
                    href={liveProducts[0].githubReleasesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span>GitHub Releases</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Portfolio Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Portfolio
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Client Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>&copy; {year} {personalInfo.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="/sitemap.xml"
              className="hover:text-foreground transition-colors"
            >
              Sitemap
            </a>
            <a
              href="/robots.txt"
              className="hover:text-foreground transition-colors"
            >
              Robots
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-foreground transition-colors"
            >
              {personalInfo.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
