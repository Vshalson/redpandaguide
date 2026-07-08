/**
 * Post-build generator for AI/LLM discovery files.
 *
 * Reads the static export in `out/` and emits two files at the site root:
 *   - out/llms.txt       : curated index (llmstxt.org format) with titles + descriptions
 *   - out/llms-full.txt  : full concatenated plain-text content of every indexable page
 *
 * Runs automatically via `npm run build` (after `next build`).
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(resolve(__dirname, ".."), "out");
const baseUrl = "https://redpandaguide.com";

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, "\u2019")
    .replace(/&lsquo;/g, "\u2018")
    .replace(/&ldquo;/g, "\u201C")
    .replace(/&rdquo;/g, "\u201D")
    .replace(/&mdash;/g, "\u2014")
    .replace(/&ndash;/g, "\u2013");

function stripTags(html) {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
      .replace(/<header[\s\S]*?<\/header>/gi, " ")
      .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
  ).trim();
}

function getMain(html) {
  const m = html.match(/<main[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/i);
  return m ? m[1] : html;
}

function extract(html) {
  const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleM ? decode(titleM[1]).trim() : "";
  const descM = html.match(
    /<meta[^>]+name="description"[^>]+content="([^"]*)"/i
  );
  const desc = descM ? decode(descM[1]) : "";
  const main = stripTags(getMain(html));
  return { title, desc, main };
}

if (!existsSync(join(out, "sitemap.xml"))) {
  console.error("[llms] out/sitemap.xml not found — run `next build` first.");
  process.exit(1);
}

const sitemap = readFileSync(join(out, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const pages = [];
for (const url of urls) {
  const path = url.replace(baseUrl, "");
  const file =
    path === "" || path === "/"
      ? join(out, "index.html")
      : join(out, path.replace(/^\//, "").replace(/\/$/, ""), "index.html");
  if (!existsSync(file)) {
    console.warn(`[llms] missing HTML for ${url} (${file})`);
    continue;
  }
  const { title, desc, main } = extract(readFileSync(file, "utf8"));
  pages.push({ url, path: path || "/", title, desc, main });
}

const titleCase = (s) =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const sections = {};
for (const p of pages) {
  const parts = p.path.split("/").filter(Boolean);
  const key = parts.length === 0 ? "Home" : parts[0];
  (sections[key] ||= []).push(p);
}
const order = [
  "Home",
  "learn-chinese",
  "study-in-china",
  "cities",
  "visa-guide",
  "blog",
  "faq",
  "get-matched",
];

// ---- llms.txt : curated index ----
let idx = `# Red Panda Guide\n\n`;
idx += `> The independent, no-fluff resource for learning Mandarin and studying in China on a student visa. Honest school comparisons, real cost data, visa walkthroughs, and city guides, written from Guangzhou by someone still doing it.\n\n`;
idx += `> Website: ${baseUrl}\n\n`;
for (const sec of order) {
  if (!sections[sec]) continue;
  idx += `## ${titleCase(sec)}\n\n`;
  for (const p of sections[sec]) {
    idx += `- [${p.title}](${p.url})${p.desc ? `: ${p.desc}` : ""}\n`;
  }
  idx += "\n";
}
writeFileSync(join(out, "llms.txt"), idx);

// ---- llms-full.txt : full content ----
let full = `# Red Panda Guide — Full Content for LLM Ingestion\n\n`;
full += `Source: ${baseUrl}\n`;
full += `This file concatenates the full text content of every indexable page on Red Panda Guide.\n\n`;
for (const p of pages) {
  full += `# ${p.title}\n`;
  full += `URL: ${p.url}\n\n`;
  if (p.main) full += `${p.main}\n\n`;
  full += `---\n\n`;
}
writeFileSync(join(out, "llms-full.txt"), full);

console.log(
  `[llms] wrote out/llms.txt (${idx.length} bytes) and out/llms-full.txt (${full.length} bytes) from ${pages.length} pages`
);