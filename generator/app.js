function esc(s){
  return String(s ?? '')
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

function slugify(text){
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g,'')
    .replace(/[^a-z0-9]+/g,'-')
    .replace(/^-+|-+$/g,'') || 'mkadr';
}

const PRODUCT_URL = 'https://mkadr.uz/';
const COMPANY_URL = 'https://bit-stream.uz';
const TELEGRAM_URL = 'https://t.me/bitstreamuz';
const EMAIL = 'info@bit-stream.uz';
const PHONE_ONE = '+998 91 004 66 51';
const PHONE_TWO = '+998 93 311 31 99';

const LEGAL = {
  uz: '«BITSTREAM» MChJ · STIR 312943133 · Toshkent, O‘zbekiston',
  ru: 'ООО «BITSTREAM» · ИНН (STIR) 312943133 · Ташкент, Узбекистан',
  en: 'BITSTREAM LLC · TIN (STIR) 312943133 · Tashkent, Uzbekistan'
};

const TAGLINE = {
  uz: 'mkadr bulutli platformasini ishlab chiqamiz va nashr etamiz.',
  ru: 'Разработчик и издатель облачной платформы mkadr.',
  en: 'Developer and publisher of the mkadr cloud platform.'
};

function getPack(lang, type){
  const langPack = TEMPLATE_BANK[lang] || TEMPLATE_BANK.uz;
  const typePack = langPack.byType[type] || langPack.byType.custom;
  return { labels: langPack.labels, common: langPack.common, typePack };
}

function canonicalFor(domain, slug){
  const base = String(domain || PRODUCT_URL).trim().replace(/\/+$/,'') || 'https://mkadr.uz';
  return slug === 'mkadr' ? `${base}/` : `${base}/${slug}.html`;
}

function footerHtml(lang, labels){
  const contactsUrl = `${COMPANY_URL}/${lang}/contacts.html`;
  const servicesUrl = `${COMPANY_URL}/${lang}/services.html`;
  return `<footer class="site-footer">
<div class="container footer-grid">
<div>
<h3>BITSTREAM</h3>
<p>${esc(TAGLINE[lang] || TAGLINE.en)}</p>
</div>
<div>
<h4>mkadr</h4>
<a href="${PRODUCT_URL}" target="_blank" rel="noopener noreferrer">mkadr.uz</a>
<a href="${servicesUrl}" target="_blank" rel="noopener noreferrer">${esc(labels.services)}</a>
</div>
<div>
<h4>${esc(labels.contact)}</h4>
<a href="mailto:${EMAIL}">${EMAIL}</a>
<a href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram</a>
<a href="tel:+998910046651">${PHONE_ONE}</a>
<a href="tel:+998933113199">${PHONE_TWO}</a>
<a href="${contactsUrl}" target="_blank" rel="noopener noreferrer">${esc(labels.contact)}</a>
</div>
</div>
<div class="container footer-bottom"><span>© 2026 BITSTREAM</span><br>${esc(LEGAL[lang] || LEGAL.en)}</div>
</footer>`;
}

function buildPage(){
  const lang = document.getElementById('lang').value;
  const type = document.getElementById('serviceType').value;
  const topic = document.getElementById('topic').value.trim() || 'mkadr';
  const city = document.getElementById('city').value.trim() || 'Tashkent';
  const extra = document.getElementById('extra').value.trim();
  const company = document.getElementById('company').value.trim() || 'BITSTREAM';
  const domain = document.getElementById('domain').value.trim() || PRODUCT_URL;
  const cta = document.getElementById('cta').value.trim() || 'Taqdimot so‘rash';
  const contact = document.getElementById('contact').value.trim() || `${PHONE_ONE} · ${PHONE_TWO} · @bitstreamuz · ${EMAIL}`;
  const slugInput = document.getElementById('slug');
  if(!slugInput.value.trim()) slugInput.value = slugify(topic);
  const slug = slugify(slugInput.value.trim() || topic);

  const { labels, common, typePack } = getPack(lang, type);
  const lead = typePack.lead(topic, city, extra);
  const problem = typePack.problem(topic);
  const solution = typePack.solution(topic);
  const [step1, step2, step3] = common.processSteps;
  const conclusion = lang === 'uz'
    ? `${topic} smena jadvali, davomat va tabel jarayonini bitta tushunarli platformada yuritishga yordam beradi.`
    : lang === 'ru'
    ? `${topic} помогает вести график смен, отметки и табель в одной понятной платформе.`
    : `${topic} helps teams manage shift schedules, attendance entries and timesheets in one clear platform.`;

  const metaTitle = `${topic} | ${company}`;
  const metaDescription = lang === 'uz'
    ? `${topic} — smenalarni rejalashtirish, ish vaqti hisobi va tabel ma’lumotlarini 1C tizimiga uzatish uchun bulutli platforma.`
    : lang === 'ru'
    ? `${topic} — облачная платформа для планирования смен, учёта рабочего времени и передачи данных табеля в 1С.`
    : `${topic} is a cloud platform for shift planning, time tracking and timesheet transfer to 1C.`;
  const canonical = canonicalFor(domain, slug);
  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: topic,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    provider: { '@type': 'Organization', name: company, url: COMPANY_URL },
    url: canonical,
    description: metaDescription
  }, null, 2).replace(/</g, '\\u003c');
  const footer = footerHtml(lang, labels);

  const pageHtml = `<!DOCTYPE html>
<html lang="${esc(lang)}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>${esc(metaTitle)}</title>
<meta name="description" content="${esc(metaDescription)}">
<link rel="canonical" href="${esc(canonical)}">
<link rel="stylesheet" href="${COMPANY_URL}/assets/css/style.css">
<style>
.article-wrap{max-width:980px;margin:0 auto;padding:24px 0 48px}
.article-hero,.article-box{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:24px;box-shadow:var(--shadow)}
.article-hero{margin-bottom:18px}.article-box{margin-top:18px}
.article-lead{font-size:18px;line-height:1.7;color:var(--ink)}
.article-box h2{margin-bottom:10px}.article-box ul{padding-left:20px;margin:0}.article-box li{margin:8px 0}
.quick-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}
.contact-note{padding:14px 16px;border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:8px;background:var(--surface-2)}
@media(max-width:720px){.article-hero,.article-box{padding:18px}.article-lead{font-size:16px}}
</style>
</head>
<body data-lang="${esc(lang)}">
<main class="section">
<div class="container article-wrap">

<section class="article-hero">
<div class="eyebrow">${esc(company)}</div>
<h1>${esc(topic)}</h1>
<p class="article-lead">${esc(lead)}</p>
<div class="quick-cta">
<a class="btn btn-primary" href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">${esc(cta)}</a>
<a class="btn" href="${PRODUCT_URL}" target="_blank" rel="noopener noreferrer">mkadr.uz</a>
</div>
</section>

<section class="article-box">
<h2>${esc(labels.problem)}</h2>
<p>${esc(problem)}</p>
</section>

<section class="article-box">
<h2>${esc(labels.solution)}</h2>
<p>${esc(solution)}</p>
<ul>
<li>${esc(typePack.points[0])}</li>
<li>${esc(typePack.points[1])}</li>
<li>${esc(typePack.points[2])}</li>
</ul>
</section>

<section class="article-box">
<h2>${esc(labels.forWho)}</h2>
<p>${esc(typePack.forWho)}</p>
</section>

<section class="article-box">
<h2>${esc(labels.why)}</h2>
<p>${esc(typePack.why)}</p>
</section>

<section class="article-box">
<h2>${esc(labels.process)}</h2>
<ul>
<li>${esc(step1)}</li>
<li>${esc(step2)}</li>
<li>${esc(step3)}</li>
</ul>
</section>

<section class="article-box">
<h2>${esc(labels.faq)}</h2>
<p><strong>${esc(typePack.faq1q)}</strong><br>${esc(typePack.faq1a)}</p>
<p><strong>${esc(typePack.faq2q)}</strong><br>${esc(typePack.faq2a)}</p>
</section>

<section class="article-box">
<h2>${esc(labels.summary)}</h2>
<p>${esc(conclusion)}</p>
<div class="contact-note">${esc(contact)}</div>
<div class="quick-cta">
<a class="btn btn-primary" href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">${esc(labels.request)}</a>
</div>
</section>

</div>
</main>
${footer}
<script type="application/ld+json">${schema}</script>
</body>
</html>`;

  const previewHtml = `
<div class="article-wrap">
  <section class="article-hero">
    <div class="eyebrow">${esc(company)}</div>
    <h1>${esc(topic)}</h1>
    <p class="article-lead">${esc(lead)}</p>
    <div class="quick-cta">
      <span class="btn btn-primary">${esc(cta)}</span>
      <span class="btn">mkadr.uz</span>
    </div>
  </section>

  <section class="article-box">
    <h2>${esc(labels.problem)}</h2>
    <p>${esc(problem)}</p>
  </section>

  <section class="article-box">
    <h2>${esc(labels.solution)}</h2>
    <p>${esc(solution)}</p>
    <ul>
      <li>${esc(typePack.points[0])}</li>
      <li>${esc(typePack.points[1])}</li>
      <li>${esc(typePack.points[2])}</li>
    </ul>
  </section>

  <section class="article-box">
    <h2>${esc(labels.forWho)}</h2>
    <p>${esc(typePack.forWho)}</p>
  </section>

  <section class="article-box">
    <h2>${esc(labels.why)}</h2>
    <p>${esc(typePack.why)}</p>
  </section>

  <section class="article-box">
    <h2>${esc(labels.process)}</h2>
    <ul>
      <li>${esc(step1)}</li>
      <li>${esc(step2)}</li>
      <li>${esc(step3)}</li>
    </ul>
  </section>

  <section class="article-box">
    <h2>${esc(labels.faq)}</h2>
    <p><strong>${esc(typePack.faq1q)}</strong><br>${esc(typePack.faq1a)}</p>
    <p><strong>${esc(typePack.faq2q)}</strong><br>${esc(typePack.faq2a)}</p>
  </section>

  <section class="article-box">
    <h2>${esc(labels.summary)}</h2>
    <p>${esc(conclusion)}</p>
    <div class="contact-note">${esc(contact)}</div>
  </section>
</div>`;

  return { html: pageHtml, preview: previewHtml, slug };
}

function render(){
  const { html, preview } = buildPage();
  document.getElementById('preview').innerHTML = preview;
  document.getElementById('code').textContent = html;
  window.generatedHtml = html;
}

async function copyHtml(){
  if(!window.generatedHtml) render();
  try{
    await navigator.clipboard.writeText(window.generatedHtml || '');
    alert('HTML copied');
  }catch(e){
    alert('Copy failed');
  }
}

function downloadHtml(){
  if(!window.generatedHtml) render();
  const slug = slugify(document.getElementById('slug').value.trim() || 'mkadr') + '.html';
  const blob = new Blob([window.generatedHtml || ''], {type:'text/html;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = slug;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
}

document.getElementById('topic').addEventListener('input', (e)=>{
  document.getElementById('slug').value = slugify(e.target.value);
});
document.getElementById('generateBtn').addEventListener('click', render);
document.getElementById('downloadBtn').addEventListener('click', downloadHtml);
document.getElementById('copyBtn').addEventListener('click', copyHtml);
render();
