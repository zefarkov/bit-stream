// BITSTREAM site generator: content JSONs + templates -> static HTML.
// Usage: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  LANGS, SITE, esc, page,
  homeBody, servicesBody, projectsBody, contactsBody, aboutBody,
  legalLine, legalHtml,
} from "./build/templates.mjs";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const J = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));

const data = {
  services: J("assets/data/services.json"),
  cases: J("assets/data/cases.json"),
};
const content = Object.fromEntries(LANGS.map((lang) => [lang, J(`build/content/${lang}.json`)]));
const indexedPages = ["index.html", "services.html", "projects.html", "about.html", "contacts.html"];

const write = (rel, html) => {
  writeFileSync(join(ROOT, rel), html);
  console.log("wrote", rel);
};

for (const lang of LANGS) {
  const c = content[lang];
  const prefix = "../";
  const base = { c, lang, prefix, data };

  write(`${lang}/index.html`, page({
    ...base,
    meta: c.meta.home,
    pagePath: "index.html",
    body: homeBody(c, lang, prefix, data),
    scripts: `<script defer src="${prefix}assets/js/globe.js"></script>`,
  }));
  write(`${lang}/services.html`, page({
    ...base,
    meta: c.meta.services,
    pagePath: "services.html",
    body: servicesBody(c, lang, prefix, data),
  }));
  write(`${lang}/projects.html`, page({
    ...base,
    meta: c.meta.projects,
    pagePath: "projects.html",
    body: projectsBody(c, lang, prefix, data),
  }));
  write(`${lang}/contacts.html`, page({
    ...base,
    meta: c.meta.contacts,
    pagePath: "contacts.html",
    body: contactsBody(c, lang),
  }));
  write(`${lang}/about.html`, page({
    ...base,
    meta: c.meta.about,
    pagePath: "about.html",
    body: aboutBody(c),
  }));
  write(`${lang}/rahmat.html`, page({
    ...base,
    meta: c.meta.rahmat,
    pagePath: "rahmat.html",
    robots: "noindex,follow,max-image-preview:large",
    body: `<section class="page-hero"><div class="container"><h1>${esc(c.cta.title)}</h1><p>${esc(c.cta.text)}</p><div class="actions"><a class="btn btn-primary btn-lg" href="${SITE.telegram}" target="_blank" rel="noopener noreferrer">${esc(c.cta.button)}</a></div></div></section>`,
  }));
}

function rootRedirect() {
  const meta = content.en.meta.home;
  const rootDescription = "BITSTREAM LLC in Tashkent develops and publishes mkadr, its flagship B2B SaaS platform for time tracking, shift planning and 1C integration.";
  const links = LANGS.map((lang) => `<a href="${lang}/index.html" lang="${lang}">${lang.toUpperCase()}</a>`).join("\n    ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(rootDescription)}">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${SITE.domain}/">
<meta http-equiv="refresh" content="0; url=en/index.html">
<link rel="alternate" hreflang="uz" href="${SITE.domain}/uz/index.html">
<link rel="alternate" hreflang="ru" href="${SITE.domain}/ru/index.html">
<link rel="alternate" hreflang="en" href="${SITE.domain}/en/index.html">
<link rel="alternate" hreflang="x-default" href="${SITE.domain}/en/index.html">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(rootDescription)}">
<meta property="og:url" content="${SITE.domain}/">
<meta property="og:site_name" content="BITSTREAM">
<meta property="og:image" content="${SITE.domain}/assets/img/brand/logo-bitstream.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(meta.title)}">
<meta name="twitter:description" content="${esc(rootDescription)}">
<meta name="twitter:image" content="${SITE.domain}/assets/img/brand/logo-bitstream.png">
<link rel="icon" href="assets/icons/favicon.ico">
<style>
body{margin:0;font-family:"Segoe UI",system-ui,-apple-system,Arial,sans-serif;background:#f7f9fc;color:#182130;display:grid;place-items:center;min-height:100vh;line-height:1.6}.redirect-shell{max-width:34rem;padding:2rem;text-align:center}.redirect-shell img{width:180px;max-width:60vw;height:auto;margin:0 auto 1.2rem;display:block}.redirect-shell h1{font-size:1.35rem;margin:.2rem 0 .6rem}.redirect-shell p{color:#566478}.redirect-links{display:flex;justify-content:center;gap:.7rem;margin-top:1.2rem}.redirect-links a{display:inline-block;padding:.65rem 1rem;border:1px solid #d7e0ea;border-radius:6px;color:#1d4e7e;text-decoration:none;font-weight:700}.redirect-footer{margin-top:1.5rem;font-size:.86rem;color:#566478}.redirect-footer .footer-legal > span{white-space:nowrap}
</style>
<script>var l=(navigator.language||"en").slice(0,2);location.replace(l==="ru"?"ru/index.html":l==="uz"?"uz/index.html":"en/index.html");</script>
</head>
<body>
<main class="redirect-shell">
  <img src="assets/img/brand/logo-bitstream.png" alt="BITSTREAM">
  <h1>BITSTREAM</h1>
  <noscript>
    <p><strong>BITSTREAM LLC</strong> (TIN (STIR) 312943133) is a software developer and publisher based in Tashkent, Uzbekistan. Its flagship product, <a href="${SITE.productUrl}">mkadr</a>, is a B2B SaaS platform for time tracking, shift scheduling and 1C integration.</p>
  </noscript>
  <nav class="redirect-links" aria-label="Language selection">
    ${links}
  </nav>
</main>
<footer class="redirect-footer">© 2026 BITSTREAM<br>${legalHtml("en")}</footer>
</body>
</html>`;
}

write("index.html", rootRedirect());

const notFound = Object.fromEntries(LANGS.map((lang) => [lang, {
  ...content[lang].notFound,
  metaTitle: content[lang].meta.notFound.title,
  metaDescription: content[lang].meta.notFound.description,
  copyright: content[lang].footer.copyright,
  legal: legalLine(lang),
  legalHtml: legalHtml(lang),
}]));

write("404.html", `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex,follow">
<title>${esc(notFound.en.metaTitle)}</title>
<meta id="error-meta-description" name="description" content="${esc(notFound.en.metaDescription)}">
<link rel="icon" href="/assets/icons/favicon.ico">
<link rel="stylesheet" href="/assets/css/site.css">
</head>
<body>
<header class="site-header">
  <div class="container header-wrap"><a class="brand" href="/en/index.html"><img alt="BITSTREAM" height="32" src="/assets/img/brand/logo-bitstream.png"></a></div>
</header>
<main>
  <section class="page-hero error-hero">
    <div class="container">
      <p class="eyebrow">404</p>
      <h1 id="error-title">${esc(notFound.en.title)}</h1>
      <p id="error-text">${esc(notFound.en.text)}</p>
      <p class="actions"><a class="btn btn-primary" id="error-home" href="/en/index.html">${esc(notFound.en.button)}</a></p>
    </div>
  </section>
</main>
<footer class="site-footer">
  <div class="container footer-bottom">
    <span id="error-copyright">${esc(notFound.en.copyright)}</span>
    <div id="error-legal">${legalHtml("en")}</div>
  </div>
</footer>
<script>
const copy=${JSON.stringify(notFound)};
const first=location.pathname.split('/').filter(Boolean)[0]||'';
const browser=(navigator.language||'en').slice(0,2);
const lang=copy[first]?first:(copy[browser]?browser:'en');
document.documentElement.lang=lang;
document.title=copy[lang].metaTitle;
document.getElementById('error-meta-description').setAttribute('content',copy[lang].metaDescription);
document.getElementById('error-title').textContent=copy[lang].title;
document.getElementById('error-text').textContent=copy[lang].text;
document.getElementById('error-home').textContent=copy[lang].button;
document.getElementById('error-home').href='/'+lang+'/index.html';
document.getElementById('error-copyright').textContent=copy[lang].copyright;
document.getElementById('error-legal').innerHTML=copy[lang].legalHtml;
</script>
</body>
</html>`);

const sitemapUrls = LANGS.flatMap((lang) => indexedPages.map((pageName) => `${SITE.domain}/${lang}/${pageName}`));
if (new Set(sitemapUrls).size !== 15) throw new Error("sitemap must contain exactly 15 unique URLs");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`Done: ${sitemapUrls.length} URLs in sitemap.`);
