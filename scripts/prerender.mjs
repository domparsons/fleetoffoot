// Turns the built app into real HTML files, one per page, so crawlers and link
// previews get full content without running JavaScript. Also writes the 404 page
// and sitemap. Runs after both Vite builds (see "build" in package.json).
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const {
  render,
  pages,
  notFoundPage,
  canonicalUrl,
  siteName,
  socialImage,
  structuredData,
} = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);

const template = readFileSync(join(dist, "index.html"), "utf8");

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const meta = (attribute, key, content) =>
  `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;

function headTags(path, page) {
  const title = `<title>${escapeHtml(page.title)}</title>`;
  if (page.noindex) {
    return [
      title,
      meta("name", "robots", "noindex"),
      // Filled in by useSeo if the visitor navigates on from here.
      meta("name", "description", page.description),
    ];
  }

  const url = canonicalUrl(path);
  return [
    title,
    meta("name", "description", page.description),
    `<link rel="canonical" href="${url}" />`,
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", siteName),
    meta("property", "og:locale", "en_GB"),
    meta("property", "og:url", url),
    meta("property", "og:title", page.title),
    meta("property", "og:description", page.description),
    meta("property", "og:image", socialImage.url),
    meta("property", "og:image:width", socialImage.width),
    meta("property", "og:image:height", socialImage.height),
    meta("property", "og:image:alt", socialImage.alt),
    meta("name", "twitter:card", "summary_large_image"),
    `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`,
  ];
}

function replaceOnce(html, search, replacement) {
  if (html.split(search).length !== 2) {
    throw new Error(`Expected exactly one ${search} in index.html`);
  }
  return html.replace(search, () => replacement);
}

function writePage(file, path, page) {
  let html = replaceOnce(
    template,
    "<title>Fleet of Foot</title>",
    headTags(path, page).join("\n    "),
  );
  html = replaceOnce(
    html,
    '<div id="root"></div>',
    `<div id="root">${render(path)}</div>`,
  );
  writeFileSync(join(dist, file), html);
  console.log(`prerendered ${path} -> dist/${file}`);
}

for (const [path, page] of Object.entries(pages)) {
  writePage(path === "/" ? "index.html" : `${path.slice(1)}.html`, path, page);
}
writePage("404.html", "/404", notFoundPage);

const urls = Object.keys(pages)
  .map((path) => `  <url><loc>${canonicalUrl(path)}</loc></url>`)
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
);

rmSync(ssrDir, { recursive: true, force: true });
