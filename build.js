// node build.js  ->  writes the finished site to dist/
const fs = require('fs'), T = require('./src/tools'), cfg = JSON.parse(fs.readFileSync(__dirname + '/site.config.json'));
const D = __dirname + '/dist/', base = cfg.domain.replace(/\/$/, '');
fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D);
for (const f of ['calc.js', 'app.js', 'style.css']) fs.copyFileSync(`${__dirname}/src/${f}`, D + f);
const e = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), pages = [];
const page = (file, title, desc, body, extra = '') => { pages.push(file); fs.writeFileSync(D + file, `<!DOCTYPE html>
<html lang="en-NG"><head><meta charset="utf-8"><title>${e(title)}</title>
<meta name="claude:search" content="${e(desc)}">
<meta name="description" content="${e(desc)}"><meta name="viewport" content="width=device-width,initial-scale=1">
${base ? `<link rel="canonical" href="${base}/${file === 'index.html' ? '' : file}">` : ''}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23ffc21a'/%3E%3Cpath d='M0 13h32M0 19h32' stroke='%2317150e' stroke-width='3'/%3E%3C/svg%3E">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,400..900&display=swap"><link rel="stylesheet" href="style.css">
${cfg.adsenseClient ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${e(cfg.adsenseClient)}" crossorigin="anonymous"></script>` : ''}${extra}
</head><body>
<header><a class="logo" href="index.html">${e(cfg.name)}</a>${[['money', 'Money'], ['work', 'Freelance'], ['study', 'School and career']].map(([g, n]) => `<a href="index.html#${g}">${n}</a>`).join('')}</header>
<main>${body}</main>
<footer><a href="index.html">All tools</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy</a><p>Results are estimates for planning, not tax, legal or financial advice.</p></footer>
</body></html>`); };
const field = ([id, label, def, hint, type = 'num']) => {
  const h = hint ? `<small>${e(hint)}</small>` : '';
  if (type === 'check') return `<label class="check"><input type="checkbox" id="${id}" name="${id}"${def ? ' checked' : ''}>${e(label)}</label>`;
  if (type === 'area') return `<label class="wide" for="${id}">${e(label)}<textarea id="${id}" name="${id}" rows="3">${e(def)}</textarea>${h}</label>`;
  if (typeof type === 'object') return `<label for="${id}">${e(label)}<select id="${id}" name="${id}">${Object.entries(type).map(([v, n]) => `<option value="${e(v)}"${v === def ? ' selected' : ''}>${e(n)}</option>`).join('')}</select>${h}</label>`;
  return `<label for="${id}">${e(label)}<input id="${id}" name="${id}" value="${e(def)}" ${type === 'num' ? 'inputmode="decimal" data-t="num"' : type === 'date' ? 'type="date"' : ''}>${h}</label>`;
};
const spec = t => `<script type="application/json" id="spec">${JSON.stringify({ fields: T.fields[t.id], rows: t.rows }).replace(/</g, '\\u003c')}</script><script src="calc.js"></script><script src="app.js"></script>`;
const links = a => `<ul>${a.map(t => `<li><a href="${t.slug}.html"><b>${e(t.name)}</b>${e(t.short)}</a></li>`).join('')}</ul>`;

const paye = T.tools[0];
page('index.html', cfg.name, 'Free calculators and generators for Nigerian salaries, rent, loans and import duty, freelance work, school results and CVs. Pick a tool, type your figures and see the answer at once. A bright yellow multi-page tools website.',
  `<section class="yellow hero"><div><h1>What will you really take home?</h1><p>Type your salary and rent to see your pay after tax and pension under the new tax law.</p><p><a href="${paye.slug}.html">Open the full calculator</a></p></div>
<div class="card"><form data-tool="paye" data-key="home">${T.fields.paye.filter(f => ['gross', 'rent'].includes(f[0])).map(f => field(f[0] === 'gross' ? [f[0], 'Monthly gross (₦)', f[2]] : [f[0], 'Yearly rent (₦)', f[2]])).join('')}</form><div id="out" class="result" aria-live="polite"></div><p class="sample">Sample figures. Includes 8% pension.</p></div></section>` +
  T.groups.map(([g, n, d]) => `<section class="band set${g === 'work' ? ' blue' : ''}" id="${g}"><div><h2>${n}</h2><p>${d}</p></div>${links(T.tools.filter(t => t.group === g))}</section>`).join('') + spec(paye));

for (const t of T.tools) {
  const g = T.groups.find(x => x[0] === t.group), more = T.tools.filter(x => x.group === t.group && x !== t);
  const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name, description: t.short, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'NGN' } };
  page(t.slug + '.html', t.name, `Free ${t.name}. ${t.short} Type your details, get the answer at once, and read how it works.`,
    `<section class="yellow"><p class="crumb"><a href="index.html#${g[0]}">${g[1]}</a></p><h1>${e(t.name)}</h1><p>${e(t.short)}</p></section>
<section class="band tool"><form data-tool="${t.id}" autocomplete="off">${T.fields[t.id].map(field).join('')}
${t.rows ? `<fieldset><legend>${t.rows.label}</legend><div id="rows"></div><button type="button" id="add">${t.rows.add}</button></fieldset>` : ''}
<div class="acts"><button type="button" id="reset">Reset to example</button>${t.sample ? '<button type="button" id="clear">Clear all</button>' : ''}</div></form>
<div><div id="out" class="${t.paper ? 'paper' : 'result'}" aria-live="polite"></div>${t.paper ? '<div class="acts" style="margin-top:14px"><button type="button" class="main" id="print">Print or save as PDF</button><button type="button" id="copy">Copy text</button></div>' : ''}<p class="sample">It opens with sample figures. Yours are remembered on this device only.</p></div></section>
<section class="band read"><div><h2>How it works</h2>${t.how.map(x => `<p>${e(x)}</p>`).join('')}${t.example ? `<h3>Worked example</h3><p>${e(t.example)}</p>` : ''}</div>
<div><h2>Common questions</h2>${t.faq.map(([q, a]) => `<h3>${e(q)}</h3><p>${e(a)}</p>`).join('')}</div></section>
<section class="band set blue"><h2>Next, try these</h2>${links(more)}</section>` + spec(t), `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
}
const text = (file, title, desc, html) => page(file, title, desc, `<section class="yellow"><h1>${title}</h1></section><section class="band"><div>${html}</div></section>`);
text('about.html', 'About us', `What ${cfg.name} is and how its results are worked out.`, `<p>${e(cfg.name)} is a small set of free tools for everyday money, freelance work, school and job hunting, made with Nigeria in mind.</p><h2>How we work out results</h2><p>Each tool page explains its method and shows an example, so you can check the sums yourself. Tax figures follow the Nigeria Tax Act 2025. Where rates vary, such as import levies or admission formulas, you can edit them.</p><h2>What to keep in mind</h2><p>Results are estimates. For a decision that matters, confirm with your employer, a tax professional, a lawyer or the office concerned. If you find a mistake, please tell us and we will correct it.</p>`);
text('contact.html', 'Contact us', `How to reach ${cfg.name}.`, cfg.email ? `<p>Found a wrong figure, or want a tool added? Email <a href="mailto:${e(cfg.email)}">${e(cfg.email)}</a>.</p>` : '<p>Found a wrong figure, or want a tool added? We want to hear about it.</p><p><b>Before launch:</b> the contact email has not been added yet.</p>');
text('privacy.html', 'Privacy policy', `How ${cfg.name} handles your information.`, `<h2>What you type</h2><p>The tools run in your browser. Salaries, invoices, CVs and other details are not sent to us. They are saved on your own device so they are there when you return. Use the Reset button on a tool, or clear your browser data, to remove them.</p><h2>Advertising</h2><p>This site may show ads from Google. Google and other third-party vendors use cookies to serve ads based on your visits to this and other websites. You can turn off personalised ads in <a href="https://adssettings.google.com">Google Ads Settings</a>, and read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.</p><h2>Other services</h2><p>Fonts are loaded from Google Fonts, which receives your IP address in order to send them. Our hosting provider may keep standard server logs for security.</p><h2>Your choices</h2><p>You can block or delete cookies in your browser settings and the tools will still work. For any question about your data, use the <a href="contact.html">contact page</a>.</p>`);
fs.writeFileSync(D + 'robots.txt', 'User-agent: *\nAllow: /\n' + (base ? `Sitemap: ${base}/sitemap.xml\n` : ''));
if (base) fs.writeFileSync(D + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p => `<url><loc>${base}/${p === 'index.html' ? '' : p}</loc></url>`).join('')}</urlset>`);
if (cfg.adsenseClient) fs.writeFileSync(D + 'ads.txt', `google.com, ${cfg.adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);
console.log(pages.length + ' pages built');
