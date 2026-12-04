import fs from "node:fs";
import path from "node:path";
import { liveProducts } from "@/data/products";

export const dynamic = "force-static";

export function generateStaticParams() {
  return liveProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const product = liveProducts.find((item) => item.slug === slug);

  if (!product) {
    return new Response("Product not found", { status: 404 });
  }

  const htmlPath = path.join(
    process.cwd(),
    "public",
    "products",
    product.slug,
    "index.html"
  );

  if (!fs.existsSync(htmlPath)) {
    return new Response("Product page not built", { status: 404 });
  }

  const html = fs.readFileSync(htmlPath, "utf8");

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
