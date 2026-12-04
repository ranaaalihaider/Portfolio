import { personalInfo } from "@/data/portfolio";
import { liveProducts, type SoftwareProduct } from "@/data/products";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: personalInfo.name,
    url: SITE_URL,
    image: absoluteUrl("/Profile.png"),
    email: `mailto:${personalInfo.email}`,
    jobTitle: "Software Engineer & Full-Stack Developer",
    description: personalInfo.shortIntro,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: personalInfo.university,
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: personalInfo.location,
    },
    sameAs: [
      personalInfo.github.replace(/\/+$/, ""),
      personalInfo.linkedin,
    ],
    knowsAbout: [
      "Full-Stack Web Development",
      "Next.js",
      "React",
      "Node.js",
      "Laravel",
      "Flutter",
      "Desktop Utilities",
      "Software Architecture",
      "Artificial Intelligence",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Portfolio and multi-product software studio of Ali Haider — featuring practical desktop, mobile, and web applications.",
    publisher: {
      "@id": `${SITE_URL}/#person`,
    },
    inLanguage: "en",
  };
}

export function getSoftwareApplicationSchema(product: SoftwareProduct) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${absoluteUrl(product.href)}#software`,
    name: product.name,
    alternateName: product.shortName,
    description: product.seo.description,
    url: absoluteUrl(product.href),
    image: absoluteUrl(product.heroImage),
    applicationCategory: product.seo.applicationCategory,
    operatingSystem: product.seo.operatingSystem,
    softwareVersion: product.version,
    dateModified: product.lastUpdated,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: product.priceCurrency,
    },
    author: {
      "@id": `${SITE_URL}/#person`,
      "@type": "Person",
      name: personalInfo.name,
      url: SITE_URL,
    },
    ...(product.githubReleasesUrl
      ? { downloadUrl: product.githubReleasesUrl }
      : {}),
  };
}

export function getSiteNavigationSchema() {
  const items = [
    { name: "Products", path: "/products" },
    { name: "Featured Projects", path: "/#projects" },
    { name: "About", path: "/#about" },
    { name: "Services", path: "/#services" },
    { name: "Experience", path: "/#experience" },
    { name: "Technical Skills", path: "/#skills" },
    { name: "Contact", path: "/#contact" },
    ...liveProducts.map((p) => ({ name: p.name, path: p.href })),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/#navigation`,
    name: "Site navigation",
    itemListElement: items.map((item, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function getProductsItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absoluteUrl("/products")}#list`,
    name: "Software Products by Ali Haider",
    description:
      "Independent desktop, mobile, and web software products designed and engineered by Ali Haider.",
    numberOfItems: liveProducts.length,
    itemListElement: liveProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(product.href),
      item: getSoftwareApplicationSchema(product),
    })),
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
