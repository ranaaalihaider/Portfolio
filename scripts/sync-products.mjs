import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const landingRoot = path.resolve(__dirname, "..");
const workspaceRoot = path.resolve(landingRoot, "..");

/**
 * Product sync map: source folder in ../Products -> deployed slug in public/products/<slug>
 */
const PRODUCT_SYNC_MAP = [
  {
    slug: "ppt-remote-and-mouse",
    sourceDir: path.join(workspaceRoot, "Products", "PPT_Remote_and_Mouse Web"),
  },
];

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function rewriteRelativeAssets(html, slug) {
  const base = `/products/${slug}/`;
  return html
    .replace(/(href|src)="(css|js|assets)\//g, `$1="${base}$2/`)
    .replace(/(href|src)='(css|js|assets)\//g, `$1='${base}$2/`);
}

for (const product of PRODUCT_SYNC_MAP) {
  if (!fs.existsSync(product.sourceDir)) {
    console.warn(`[sync-products] Skipped missing source: ${product.sourceDir}`);
    continue;
  }

  const targetDir = path.join(landingRoot, "public", "products", product.slug);
  fs.rmSync(targetDir, { recursive: true, force: true });
  copyDirRecursive(product.sourceDir, targetDir);

  const indexHtmlPath = path.join(targetDir, "index.html");
  if (fs.existsSync(indexHtmlPath)) {
    const original = fs.readFileSync(indexHtmlPath, "utf8");
    const updated = rewriteRelativeAssets(original, product.slug);
    fs.writeFileSync(indexHtmlPath, updated, "utf8");
  }

  console.log(`[sync-products] Synced "${product.slug}" -> public/products/${product.slug}`);
}
