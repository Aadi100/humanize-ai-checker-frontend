// Build-time static rendering for SEO.
// Runs after `vite build` (client) and `vite build --ssr` (server entry):
//   - renders every route to full HTML with route-specific <head> tags
//   - writes dist/<route>.html, dist/404.html, sitemap.xml and robots.txt
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { loadEnv } from "vite";
import { NOT_FOUND, ROUTES, absoluteUrl, buildHeadTags } from "../src/seo/site.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const env = { ...loadEnv("production", root, ""), ...process.env };
let siteUrl = (env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");
if (siteUrl && !/^https?:\/\/[^/\s]+$/i.test(siteUrl)) {
  console.warn(`[prerender] Ignoring invalid VITE_SITE_URL "${siteUrl}" (expected e.g. https://example.com).`);
  siteUrl = "";
}
const rawContact = (env.VITE_CONTACT_EMAIL || "").trim();
const contactEmail = /^[^@\s<>"]+@[^@\s<>"]+\.[A-Za-z]{2,}$/.test(rawContact) ? rawContact : "";
if (!siteUrl) {
  console.warn(
    "[prerender] VITE_SITE_URL is not set: canonical URLs, og:url/og:image and sitemap.xml are skipped.\n" +
      "            Set it in frontend/.env (e.g. VITE_SITE_URL=https://yourdomain.com) for full SEO output."
  );
}

const template = await fs.readFile(path.join(distDir, "index.html"), "utf-8");
if (!template.includes("<!--seo-start-->") || !template.includes('<div id="root"></div>')) {
  throw new Error("[prerender] dist/index.html is missing the <!--seo-start--> marker or empty #root.");
}

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const pages = [
  ...Object.values(ROUTES).map((route) => ({
    route,
    file: route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`,
  })),
  { route: NOT_FOUND, file: "404.html" },
];

for (const { route, file } of pages) {
  const appHtml = render(route.path);
  const html = template
    .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, buildHeadTags(route, siteUrl, contactEmail))
    .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);
  await fs.mkdir(path.dirname(path.join(distDir, file)), { recursive: true });
  await fs.writeFile(path.join(distDir, file), html, "utf-8");
  console.log(`[prerender] ${route.path.padEnd(20)} -> dist/${file} (${(html.length / 1024).toFixed(1)} kB)`);
}

const robotsLines = ["User-agent: *", "Allow: /", "Disallow: /api/", ""];
if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const priority = { "/": "1.0", "/ai-detector": "0.9", "/ai-humanizer": "0.9", "/plagiarism-checker": "0.9", "/guides": "0.7" };
  const legal = new Set(["/privacy", "/terms", "/about", "/contact"]);
  const urls = Object.values(ROUTES)
    .map(
      (route) =>
        `  <url>\n    <loc>${absoluteUrl(siteUrl, route.path)}</loc>\n    <lastmod>${route.article?.modified || today}</lastmod>\n` +
        `    <changefreq>${legal.has(route.path) ? "yearly" : route.article ? "monthly" : "weekly"}</changefreq>\n` +
        `    <priority>${priority[route.path] ?? (legal.has(route.path) ? "0.3" : "0.6")}</priority>\n  </url>`
    )
    .join("\n");
  await fs.writeFile(
    path.join(distDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    "utf-8"
  );
  robotsLines.push(`Sitemap: ${siteUrl}/sitemap.xml`, "");
  console.log("[prerender] sitemap.xml written");
}
await fs.writeFile(path.join(distDir, "robots.txt"), robotsLines.join("\n"), "utf-8");
console.log("[prerender] robots.txt written");

// ads.txt authorises Google to sell ads on this site (same ID rule as vite.config.js).
const adsensePub = ((env.VITE_ADSENSE_CLIENT || "").trim().match(/^(?:ca-)?(pub-\d{10,20})$/) || [])[1];
if (adsensePub) {
  await fs.writeFile(path.join(distDir, "ads.txt"), `google.com, ${adsensePub}, DIRECT, f08c47fec0942fa0\n`, "utf-8");
  console.log("[prerender] ads.txt written");
}

await fs.rm(ssrDir, { recursive: true, force: true });
