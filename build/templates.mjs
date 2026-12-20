// BITSTREAM site — build-time templates. Pure functions, no dependencies.
import { readFileSync } from "node:fs";

const company = JSON.parse(readFileSync(new URL("../assets/data/site.json", import.meta.url), "utf8")).company;
const domainHost = company.domain.replace(/^https?:\/\//, "").replace(/\/+$/, "");

export const SITE = {
  name: company.name,
  legalName: company.full_name,
  legalNames: company.legalNames,
  taxId: company.taxId,
  oked: company.oked,
  domain: `https://${domainHost}`,
  productUrl: company.productUrl,
  email: company.email,
  phone: company.phone,
  phone2: company.phone2,
  telegram: company.telegram,
  instagram: company.instagram,
  address: company.address,
  ga: company.analytics.ga,
  ym: company.analytics.ym,
};

export const LANGS = ["en", "ru", "uz"];

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const tel = (v) => `tel:${v.replace(/[^+\d]/g, "")}`;
const isExternal = (href) => /^https?:\/\//.test(href);
const externalAttrs = (href) => (isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : "");
const localizedHref = (prefix, lang, href) => (isExternal(href) ? href : `${prefix}${lang}/${href}`);

function analytics() {
  return `
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.ga}');</script>
<!-- Yandex.Metrika -->
<script>(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=${SITE.ym}','ym');ym(${SITE.ym},'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:"dataLayer",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});</script>`;
}

function orgSchema() {
  return `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    legalName: SITE.legalName,
    taxID: SITE.taxId,
    url: SITE.domain,
    logo: `${SITE.domain}/assets/img/brand/logo-bitstream.png`,
    email: SITE.email,
    telephone: [SITE.phone, SITE.phone2],
    address: { "@type": "PostalAddress", addressLocality: "Tashkent", addressCountry: "UZ" },
    sameAs: [SITE.instagram, SITE.telegram],
  })}</script>`;
}

function head({ lang, meta, prefix, pagePath, robots }) {
  const canonical = `${SITE.domain}/${lang}/${pagePath}`;
  const alt = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l}" href="${SITE.domain}/${l}/${pagePath}">`,
  ).join("\n");
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
<meta name="theme-color" content="#0b2e59">
<link rel="canonical" href="${canonical}">
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE.domain}/en/${pagePath}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="BITSTREAM">
<meta property="og:image" content="${SITE.domain}/assets/img/brand/logo-bitstream.png">
<meta name="robots" content="${esc(robots)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(meta.title)}">
<meta name="twitter:description" content="${esc(meta.description)}">
<meta name="twitter:image" content="${SITE.domain}/assets/img/brand/logo-bitstream.png">
<link rel="icon" href="${prefix}assets/icons/favicon.ico" sizes="any">
<link rel="stylesheet" href="${prefix}assets/css/site.css">
<link rel="manifest" href="/site.webmanifest">
${orgSchema()}
${analytics()}
</head>`;
}

function header(c, lang, prefix, pagePath) {
  const nav = c.nav
    .map((n) => {
      const href = localizedHref(prefix, lang, n.href);
      const current = n.href === pagePath;
      return `<a href="${href}"${current ? ' aria-current="page" class="active"' : ""}>${esc(n.label)}</a>`;
    })
    .join("\n      ");
  const langs = LANGS.map((l) => {
    const href = `${prefix}${l}/${pagePath}`;
    return `<a lang="${l}" aria-label="${l.toUpperCase()}" href="${href}" class="${l === lang ? "active" : ""}" ${l === lang ? 'aria-current="true"' : ""}>${l.toUpperCase()}</a>`;
  }).join("");
  return `<header class="site-header">
  <div class="container header-wrap">
    <a class="brand" href="${prefix}${lang}/index.html">
      <img src="${prefix}assets/img/brand/logo-bitstream.png" alt="BITSTREAM" height="34">
    </a>
    <nav class="main-nav" aria-label="${esc(c.navLabel || "Site navigation")}">
      ${nav}
    </nav>
    <div class="header-actions">
      <div class="lang-switch">${langs}</div>
      <a class="btn btn-primary" href="${SITE.telegram}" target="_blank" rel="noopener noreferrer">${esc(c.headerCta)}</a>
    </div>
  </div>
</header>`;
}

export function legalParts(lang) {
  const taxLabel = lang === "ru" ? "ИНН (STIR)" : lang === "uz" ? "STIR" : "TIN (STIR)";
  const activityLabel = lang === "ru" ? "ОКЭД" : lang === "uz" ? "IFUT" : "OKED";
  return [SITE.legalNames[lang] || SITE.legalNames.en, `${taxLabel} ${SITE.taxId}`, `${activityLabel} ${SITE.oked}`, SITE.address[lang] || SITE.address.en];
}

export function legalLine(lang) {
  return legalParts(lang).join(" · ");
}

export function legalHtml(lang) {
  const [name, tax, activity, address] = legalParts(lang);
  return `<div class="footer-legal"><span>${esc(name)}</span> · <span class="tax-id">${esc(tax)}</span> · <span>${esc(activity)}</span> · <span>${esc(address)}</span></div>`;
}

function footer(c, lang, prefix, data) {
  const f = c.footer;
  const serviceLinks = data.services
    .map((s) => `<a href="${prefix}${lang}/services.html#${esc(s.id)}">${esc(s.title[lang])}</a>`)
    .join("\n      ");
  const pageLinks = f.links
    .map((l) => `<a href="${localizedHref(prefix, lang, l.href)}"${externalAttrs(l.href)}>${esc(l.label)}</a>`)
    .join("\n      ");
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <h2>BITSTREAM</h2>
      <p>${esc(f.tagline)}</p>
    </div>
    <div>
      <h3>${esc(f.servicesTitle)}</h3>
      ${serviceLinks}
    </div>
    <div>
      <h3>${esc(f.contactTitle)}</h3>
      <a href="mailto:${SITE.email}">${SITE.email}</a>
      <a href="${SITE.telegram}" target="_blank" rel="noopener noreferrer">Telegram</a>
      <a href="${tel(SITE.phone)}">${SITE.phone}</a>
      <a href="${tel(SITE.phone2)}">${SITE.phone2}</a>
    </div>
    <div>
      <h3>${esc(f.linksTitle)}</h3>
      ${pageLinks}
    </div>
  </div>
  <div class="container footer-bottom">
    <span>${esc(f.copyright)}</span>
    ${legalHtml(lang)}
  </div>
</footer>
<noscript><div><img src="https://mc.yandex.ru/watch/${SITE.ym}" style="position:absolute;left:-9999px" alt=""></div></noscript>
<script defer src="/tracker.js"></script>
</body>
</html>`;
}

export function page({ c, lang, prefix, meta, pagePath, body, scripts = "", robots = "index,follow,max-image-preview:large", data }) {
  return `${head({ lang, meta, prefix, pagePath, robots })}
<body>
${header(c, lang, prefix, pagePath)}
<main>
${body}
</main>
${scripts}
${footer(c, lang, prefix, data)}
`;
}

function caseIcon(index) {
  const icons = [
    '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="10" width="32" height="30" rx="4"></rect><path d="M8 19h32M16 6v8M32 6v8M16 26h6M26 26h6M16 33h6M26 33h6"></path></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="14" y="6" width="20" height="36" rx="4"></rect><circle cx="24" cy="23" r="8"></circle><path d="M24 18v5l4 3M20 38h8"></path></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="7" width="28" height="34" rx="4"></rect><path d="M17 17h14M17 24h14M17 31h9M34 29l3 3-8 8h-3v-3z"></path></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 17h20l-5-5M33 31H13l5 5"></path><path d="M11 17h4M33 31h4"></path></svg>',
  ];
  return icons[index % icons.length];
}

function serviceMarker(index) {
  return `<span class="card-marker" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>`;
}

function ctaSection(c, alt = false) {
  return `<section class="section${alt ? " alt" : ""}">
  <div class="container">
    <div class="cta-strip">
      <div>
        <h2>${esc(c.cta.title)}</h2>
        <p>${esc(c.cta.text)}</p>
      </div>
      <a class="btn btn-primary btn-lg" href="${SITE.telegram}" target="_blank" rel="noopener noreferrer">${esc(c.cta.button)}</a>
    </div>
  </div>
</section>`;
}

export function homeBody(c, lang, prefix, data) {
  const h = c.home;
  const p = c.product;
  return `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${esc(h.hero.eyebrow)}</p>
      <h1>${esc(h.hero.title)}</h1>
      <p class="lead">${esc(h.hero.lead)}</p>
      <div class="actions">
        <a class="btn btn-primary btn-lg" href="${SITE.productUrl}" target="_blank" rel="noopener noreferrer">${esc(h.hero.primary)}</a>
        <a class="btn btn-lg" href="${prefix}${lang}/projects.html">${esc(h.hero.secondary)}</a>
      </div>
    </div>
    <div class="hero-visual">
      <canvas id="globe" width="560" height="560" data-src="${prefix}assets/img/earth-land.png" aria-label="${esc(c.globeAlt)}" role="img"></canvas>
    </div>
  </div>
</section>
<section class="quick-section" aria-labelledby="home-product-title">
  <div class="container">
    <div class="product-intro">
      <h2 id="home-product-title">${esc(p.title)}</h2>
      <p>${esc(p.lead)}</p>
    </div>
    <div class="quick-grid">
      ${h.quickFacts.map((item) => `<div class="quick-item"><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></div>`).join("\n      ")}
    </div>
    <div class="license-panel">
      <p>${esc(p.license)}</p>
      <a class="btn btn-primary" href="${SITE.productUrl}" target="_blank" rel="noopener noreferrer">${esc(h.hero.primary)}</a>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head">
      <h2>${esc(h.services.title)}</h2>
      <p>${esc(h.services.lead)}</p>
    </div>
    <div class="service-grid">
      ${data.services
        .map(
          (s, i) => `<a class="card service-card" href="${prefix}${lang}/services.html#${esc(s.id)}">
        ${serviceMarker(i)}
        <h3>${esc(s.title[lang])}</h3>
        <p>${esc(s.text[lang])}</p>
      </a>`,
        )
        .join("\n      ")}
    </div>
  </div>
</section>
${ctaSection(c)}`;
}

export function servicesBody(c, lang, prefix, data) {
  const p = c.servicesPage;
  return `
<section class="page-hero">
  <div class="container">
    <h1>${esc(p.title)}</h1>
    <p>${esc(p.lead)}</p>
  </div>
</section>
<section class="section">
  <div class="container service-grid">
    ${data.services
      .map(
        (s, i) => `<article class="card service-card" id="${esc(s.id)}">
      ${serviceMarker(i)}
      <h2>${esc(s.title[lang])}</h2>
      <p>${esc(s.text[lang])}</p>
    </article>`,
      )
      .join("\n    ")}
  </div>
</section>
${ctaSection(c, true)}`;
}

export function projectsBody(c, lang, prefix, data) {
  const p = c.product;
  return `
<section class="page-hero">
  <div class="container">
    <h1>${esc(p.title)}</h1>
    <p>${esc(p.lead)}</p>
  </div>
</section>
<section class="section">
  <div class="container cases-grid">
    ${data.cases
      .map(
        (cs, i) => `<article class="case-card">
      <div class="case-icon">${caseIcon(i)}</div>
      <div class="body">
        <h2>${esc(cs.title[lang])}</h2>
        <p>${esc(cs.summary[lang])}</p>
      </div>
    </article>`,
      )
      .join("\n    ")}
  </div>
</section>
<section class="section alt">
  <div class="container">
    <div class="license-panel license-panel-large">
      <p>${esc(p.license)}</p>
      <div class="actions">
        <a class="btn btn-primary btn-lg" href="${SITE.productUrl}" target="_blank" rel="noopener noreferrer">${esc(c.home.hero.primary)}</a>
        <a class="btn btn-lg" href="${SITE.telegram}" target="_blank" rel="noopener noreferrer">${esc(c.headerCta)}</a>
      </div>
    </div>
  </div>
</section>`;
}

export function contactsBody(c, lang) {
  const p = c.contactsPage;
  return `
<section class="page-hero">
  <div class="container">
    <h1>${esc(p.title)}</h1>
    <p>${esc(p.lead)}</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="contact-grid">
      <div class="contact-block"><h2>${esc(p.blocks.telegram)}</h2><a href="${SITE.telegram}" target="_blank" rel="noopener noreferrer">@bitstreamuz</a></div>
      <div class="contact-block"><h2>${esc(p.blocks.email)}</h2><a href="mailto:${SITE.email}">${SITE.email}</a></div>
      <div class="contact-block"><h2>${esc(p.blocks.phone)}</h2><a href="${tel(SITE.phone)}">${SITE.phone}</a><a href="${tel(SITE.phone2)}">${SITE.phone2}</a></div>
      <div class="contact-block"><h2>${esc(p.blocks.instagram)}</h2><a href="${SITE.instagram}" target="_blank" rel="noopener noreferrer">@bitstreamuz</a></div>
      <div class="contact-block"><h2>${esc(p.blocks.address)}</h2><span class="contact-value">${esc(SITE.address[lang])}</span></div>
    </div>
    <div class="promise">${esc(p.promise)}</div>
  </div>
</section>`;
}

function linkMkadr(text) {
  return esc(text).replace(/mkadr/g, `<a href="${SITE.productUrl}" target="_blank" rel="noopener noreferrer">mkadr</a>`);
}

export function aboutBody(c) {
  const p = c.aboutPage;
  return `
<section class="page-hero">
  <div class="container">
    <h1>${esc(p.title)}</h1>
    <p>${linkMkadr(p.lead)}</p>
  </div>
</section>
<section class="section">
  <div class="container narrow">
    ${p.blocks
      .map(
        (b) => `<div class="about-block">
      <h2>${esc(b.title)}</h2>
      <p>${linkMkadr(b.text)}</p>
    </div>`,
      )
      .join("\n    ")}
  </div>
</section>`;
}

export { esc };
