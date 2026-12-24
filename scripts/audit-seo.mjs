// Static SEO audit of out/: titles, descriptions, canonicals, H1s, JSON-LD, internal links and orphans.
import fs from "node:fs";
import path from "node:path";
const origin = "https://multipdfdoc.com", decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const urls = [...fs.readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/multipdfdoc\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const exists = (p) => p === "/" || ["", ".html"].some((ext) => { const f = path.join("out", p + ext); return fs.existsSync(f) && fs.statSync(f).isFile(); });
const problems = [], titles = new Map(), inbound = new Map(urls.map((u) => [u, new Set()])), rows = [];
for (const url of urls) {
  const html = fs.readFileSync(path.join("out", url === "/" ? "index.html" : url + ".html"), "utf8"), bad = (m) => problems.push(`${url}: ${m}`);
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1] || ""), desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "");
  if (!title || title.length > 65) bad(`title is ${title.length} characters: ${title}`);
  if (titles.has(title)) bad(`duplicate title with ${titles.get(title)}`); titles.set(title, url);
  if (desc.length < 70 || desc.length > 160) bad(`description is ${desc.length} characters`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical?.replace(/\/$/, "") !== (origin + url).replace(/\/$/, "")) bad(`canonical is ${canonical}`);
  if (!/<h1[\s>]/.test(html.match(/<main.*<\/main>/s)?.[0] || "")) bad("page content is outside <main>; a loading.tsx file hides it from crawlers without JavaScript");
  const h1 = (html.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) bad(`${h1} H1 elements`);
  const types = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { const s = JSON.parse(m[1]); types.push(s["@type"]); } catch { bad("invalid JSON-LD"); }
  }
  const need = url.startsWith("/blog/") ? ["Article", "BreadcrumbList", "FAQPage"] : /^\/(pdf|image|calc|invoice|receipt)/.test(url) ? ["WebApplication", "BreadcrumbList", "FAQPage"] : [];
  for (const t of need) if (!types.includes(t)) bad(`missing ${t} schema`);
  for (const t of new Set(types)) if (types.filter((x) => x === t).length > 1) bad(`duplicate ${t} schema`);
  if (url.startsWith("/blog/")) {
    if (title.length < 52) bad(`guide title is only ${title.length} characters`);
    if (desc.length < 140 || desc.length > 155) bad(`guide description is ${desc.length} characters`);
    if (!html.includes('id="quick-answer"')) bad("missing quick answer"); else {
      const answer = decode(html.match(/class="quick-answer-text[^>]*>(.*?)<\/p>/s)?.[1] || ""), n = answer.trim().split(/\s+/).length;
      if (n < 40 || n > 50) bad(`quick answer is ${n} words`);
    }
    if (!/<table/.test(html)) bad("missing comparison table");
  }
  const body = html.match(/<main.*<\/main>/s)?.[0] || "";
  for (const m of html.matchAll(/href="(\/[^"#?]*)[^"]*"/g)) if (!m[1].startsWith("/_next") && !exists(m[1])) bad(`broken link ${m[1]}`);
  // Body links only: header and footer links would hide a page nobody links to in context.
  for (const m of body.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) if (m[1] !== url) inbound.get(m[1])?.add(url);
  rows.push({ url, title: title.length, desc: desc.length });
}
for (const [url, from] of inbound) if (/^\/(pdf|image|calc|invoice|receipt|blog)/.test(url)) {
  if (from.size < 2) problems.push(`${url}: only ${from.size} pages link here from body content`);
}
if (process.argv.includes("--table")) { for (const r of rows) console.log(String(r.title).padStart(3), String(r.desc).padStart(4), String(inbound.get(r.url).size).padStart(3), r.url); }
for (const p of problems) console.log("FAIL " + p);
console.log(`${urls.length} pages audited, ${problems.length} problems.`);
process.exitCode = problems.length ? 1 : 0;
