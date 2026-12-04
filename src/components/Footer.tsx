import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { liveProducts } from "@/data/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-container border-t border-outline py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              className="font-headline text-base font-semibold text-on-surface hover:text-primary transition-colors"
            >
              {personalInfo.name}
            </Link>
            <p className="font-body text-xs text-on-surface-variant">
              {personalInfo.title}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <Link
              href="/products"
              className="font-body text-xs font-medium text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              Products
            </Link>
            {liveProducts.map((product) => (
              <a
                key={product.slug}
                href={product.href}
                className="font-body text-xs font-medium text-on-surface-variant hover:text-primary transition-colors duration-180"
              >
                {product.name}
              </a>
            ))}
            <Link
              href="/#projects"
              className="font-body text-xs font-medium text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              Projects
            </Link>
            <Link
              href="/#about"
              className="font-body text-xs font-medium text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              About
            </Link>
            <Link
              href="/#services"
              className="font-body text-xs font-medium text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              Services
            </Link>
            <Link
              href="/#contact"
              className="font-body text-xs font-medium text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              Contact
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-xs text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-xs text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              LinkedIn
            </a>
            <a
              href="/sitemap.xml"
              className="font-label text-xs text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              Sitemap
            </a>
            <span className="font-label text-xs text-on-surface-variant">
              &copy; {year} {personalInfo.name}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
