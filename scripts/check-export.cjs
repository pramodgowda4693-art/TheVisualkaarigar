const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(process.env.TVK_QA_EXPORT || "out");
const output = path.resolve(process.env.TVK_QA_OUTPUT || "artifacts");
const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
const origin = sitemapUrls[0]?.origin;
const files = fs.readdirSync(root, { recursive: true }).filter(file => file.endsWith(".html"));
const issues = [];
const pages = new Map();
const titles = new Map();
const descriptions = new Map();
const referenced = new Set();
const schemaTypes = {};
let links = 0;
let media = 0;

function issue(file, problem) {
  issues.push({ file, problem });
}

function routeFor(file) {
  return "/" + file.replaceAll("\\", "/").replace(/^index\.html$/, "").replace(/\.html$/, "");
}

function exists(pathname) {
  const file = path.join(root, decodeURIComponent(pathname));
  return [file, file + ".html", path.join(file, "index.html")].some(candidate => fs.existsSync(candidate));
}

function meta(html, name, key = "name") {
  return html.match(new RegExp("<meta " + key + '="' + name + '" content="([^"]*)"'))?.[1];
}

for (const file of files) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  const route = routeFor(file);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const canonicalUrl = canonical ? new URL(canonical).href : undefined;
  const index = !meta(html, "robots")?.includes("noindex");
  pages.set(route, { canonical: canonicalUrl, index });

  if (!["/404", "/enquiry-form"].includes(route)) {
    if (!canonicalUrl || (!route.startsWith("/blog/") && canonicalUrl !== new URL(route, origin).href)) issue(file, "Unexpected canonical: " + canonical);
    const headingCount = (html.match(/<h1(?:\s|>)/g) || []).length;
    if (headingCount !== 1) issue(file, "Expected one H1, received " + headingCount);
    for (const [label, value, map] of [
      ["title", html.match(/<title>([^<]+)<\/title>/)?.[1], titles],
      ["description", meta(html, "description"), descriptions],
    ]) {
      if (!value) issue(file, "Missing " + label);
      else if (index && map.has(value)) issue(file, "Duplicate " + label + " with " + map.get(value));
      else if (index) map.set(value, file);
    }
    if (!meta(html, "og:url", "property") || !meta(html, "og:image", "property") || !meta(html, "twitter:image")) issue(file, "Missing social metadata");
  }

  for (const match of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    if (!match[1].startsWith("/") || match[1].startsWith("//")) continue;
    const target = new URL(match[1], origin);
    if (target.pathname === "/index.html") target.pathname = "/";
    referenced.add(target.pathname);
    links++;
    if (target.pathname.startsWith("/media/")) media++;
    if (!exists(target.pathname)) issue(file, "Missing target: " + match[1]);
  }

  for (const match of html.matchAll(/srcSet="([^"]+)"/gi)) {
    for (const candidate of match[1].split(",")) {
      const source = candidate.trim().split(/\s+/)[0];
      if (!source.startsWith("/") || source.startsWith("//")) continue;
      media++;
      if (!exists(new URL(source, origin).pathname)) issue(file, "Missing responsive image: " + source);
    }
  }

  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(match[0])) issue(file, "Image missing alt attribute");
  }

  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const schema = JSON.parse(match[1]);
      if (schema["@context"] !== "https://schema.org" || !Array.isArray(schema["@graph"])) throw Error("Expected a Schema.org graph");
      for (const node of schema["@graph"]) {
        if (!node["@type"]) throw Error("Missing node type");
        schemaTypes[node["@type"]] = (schemaTypes[node["@type"]] ?? 0) + 1;
        if (node["@type"] === "BlogPosting" && !["headline", "datePublished", "author", "image"].every(key => node[key])) throw Error("Incomplete article markup");
      }
    } catch (error) {
      issue(file, "Invalid structured data: " + error.message);
    }
  }
}

for (const { href, pathname } of sitemapUrls) {
  const page = pages.get(pathname);
  if (!page?.index || href !== page.canonical) issue("sitemap.xml", "Invalid indexable URL: " + href);
  if (pathname !== "/" && !referenced.has(pathname)) issue("sitemap.xml", "Orphan route: " + pathname);
}

const robots = fs.readFileSync(path.join(root, "robots.txt"), "utf8");
if (!robots.includes("Sitemap: " + new URL("/sitemap.xml", origin).href)) issue("robots.txt", "Sitemap origin mismatch");

const report = { pages: files.length, links, mediaReferences: media, sitemapUrls: sitemapUrls.length, schemaTypes, issues };
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(path.join(output, "export-audit.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
if (issues.length) process.exitCode = 1;
