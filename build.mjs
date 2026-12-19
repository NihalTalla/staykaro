import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const out = join(process.cwd(), 'dist');
const config = JSON.parse(await readFile('site.config.json', 'utf8'));
const suppliedBase = (process.env.SITE_URL || '').trim();
let base = '';
if (suppliedBase) {
  const parsed = new URL(suppliedBase);
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('SITE_URL must use http or https.');
  if (parsed.pathname !== '/' || parsed.search || parsed.hash) throw new Error('SITE_URL must be the approved site origin, without a path, query, or fragment.');
  base = parsed.origin;
}
const shell = await readFile('index.html', 'utf8');
const routes = JSON.parse(await readFile('routes.json', 'utf8'));
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}
function renderFooter() {
  const connect = config.connect || {};
  const socials = [
    ['LinkedIn', connect.linkedinUrl],
    ['Instagram', connect.instagramUrl],
    ['GitHub', connect.githubUrl]
  ].flatMap(([label, value]) => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? [`<a href="${escapeHtml(url.href)}" target="_blank" rel="noreferrer" aria-label="Agentrix on ${label}">${label}</a>`] : [];
    } catch { return []; }
  });
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(connect.businessEmail || '') ? connect.businessEmail : '';
  const connectItems = [
    '<a href="/contact/">Project enquiries</a>',
    ...socials,
    ...(email ? [`<a href="mailto:${escapeHtml(email)}" aria-label="Email Agentrix">${escapeHtml(email)}</a>`] : [])
  ];
  const connectNote = socials.length || email ? '' : '<p>Social profiles and business email will appear when verified.</p>';
  return `<footer class="site-footer"><div class="site-footer-main"><div class="site-footer-brand"><a class="footer-wordmark" href="/" aria-label="${escapeHtml(config.companyName)} home">${escapeHtml(config.companyName.toUpperCase())}</a><p>AI-first technology and software engineering partner.</p></div><nav class="site-footer-columns" aria-label="Footer navigation"><div class="footer-column"><h2>Pages</h2><a href="/">Home</a><a href="/services/">Services</a><a href="/products/">Products</a><a href="/about/">About</a><a href="/contact/">Contact</a></div><div class="footer-column"><h2>Services</h2><a href="/services/ai-automation/">AI & Intelligent Automation</a><a href="/services/software-engineering/">Software & Product Engineering</a><a href="/services/product-design/">Product Design & Engineering Support</a></div><div class="footer-column"><h2>Connect</h2>${connectItems.join('')}${connectNote}</div><div class="footer-column"><h2>Account</h2><a href="/login/">Login</a><a href="/forgot-password/">Forgot Password</a></div></nav></div><div class="site-footer-bottom"><span>© <span id="year"></span> ${escapeHtml(config.companyName)}. All rights reserved.</span><nav aria-label="Legal and page controls"><a href="/privacy-policy/">Privacy Policy</a><a href="/terms/">Terms of Service</a><a href="#top">Back to Top <span aria-hidden="true">↑</span></a></nav></div></footer>`;
}
function renderContactForm(route) {
  return `<section class="contact-layout"><div class="contact-side"><div class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M3.5 6.5h17v11h-17z"/><path d="m4 7 8 6 8-6"/></svg></div><span class="section-kicker">PROJECT ENQUIRY</span><h1>Contact us</h1><p>We are always looking for ways to make technology more useful. Tell us about the product, challenge or workflow you want to move forward.</p><div class="contact-detail"><span>PROJECT ENQUIRIES</span><p>Share a few details in the form and we can frame a first conversation.</p></div><div class="map-visual" role="img" aria-label="Stylized world map representing Agentrix international project work"><img src="/assets/world-map.svg" alt=""><span class="map-pin" aria-hidden="true"></span><span class="map-label">INDIA · WORKING EVERYWHERE</span></div><p class="contact-demo-note">This is a frontend presentation demo. The form validates in your browser and does not send or store your details.</p></div><form class="demo-form" data-demo-form onsubmit="return false"><svg class="scope-filter-defs" aria-hidden="true" focusable="false"><filter id="scope-goo-filter"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -7" result="goo"/><feComposite in="SourceGraphic" in2="goo" operator="atop"/></filter></svg><div class="form-row"><label>Full name<input name="name" autocomplete="name" required></label><label>Email address<input name="email" type="email" autocomplete="email" required></label></div><div class="form-row"><label>Company<input name="company" autocomplete="organization" required></label><label>Country<input name="country" autocomplete="country-name" required></label></div><label>Service<select name="service" required><option value="">Choose a service</option><option>AI & Intelligent Automation</option><option>Software & Product Engineering</option><option>Product Design & Engineering Support</option></select></label><fieldset class="scope-fieldset"><legend>What kind of engagement do you have in mind?</legend><p class="scope-caption">Drag the image, use the arrow keys, or select a point.</p><div class="scope-slider" data-scope-slider><div class="scope-rail" aria-hidden="true"><span></span><span></span><span></span><span></span></div><div class="scope-goo" aria-hidden="true"><span class="scope-image-bubble"><img src="/assets/scope-product.svg" alt="" data-scope-image></span><i></i><i></i><i></i><b></b></div><input type="range" name="engagement" min="0" max="3" step="1" value="1" aria-label="Project engagement level" aria-valuetext="Product build"><output class="scope-value" data-scope-value>Product build</output></div><div class="scope-labels" aria-hidden="true"><span>Focused sprint</span><span>Product build</span><span>Connected systems</span><span>Ongoing engineering</span></div><input type="hidden" name="engagementLabel" value="Product build" data-scope-hidden></fieldset><label>Message<textarea name="description" rows="4" required minlength="20" placeholder="Tell us a little about your project."></textarea></label><div class="form-row"><label>Budget <span class="optional">Optional</span><select name="budget"><option value="">Choose a range</option><option>Under $5,000</option><option>$5,000–$20,000</option><option>$20,000–$50,000</option><option>$50,000+</option><option>Not sure yet</option></select></label><label>Timeline <span class="optional">Optional</span><select name="timeline"><option value="">Choose a timeframe</option><option>As soon as possible</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>Flexible</option></select></label></div><label class="consent"><input type="checkbox" name="consent" required><span>I agree that Agentrix may use this information to discuss the enquiry. <a href="/privacy-policy/">Privacy notice</a></span></label><div class="form-submit"><button class="button dark" type="submit">Validate enquiry <span aria-hidden="true">↗</span></button><p data-form-status role="status" aria-live="polite"></p></div></form></section>`;
}
function renderLogin() {
  return `<section class="demo-access"><div class="demo-access-copy"><span class="section-kicker">A LOOK INSIDE</span><h2>Project work, made <em>clear.</em></h2><p>A possible client space for project updates, shared files and next steps.</p><div class="demo-notice"><strong>Presentation prototype</strong><span>No authentication is connected. Do not enter or share a real password or account details.</span></div></div><div class="access-card"><span class="preview-tag">DEMO ONLY</span><p class="section-kicker">AGENTRIX / CLIENT AREA</p><h2>Welcome to the preview.</h2><p>This demo opens a static dashboard layout. It does not sign you in or access an account.</p><a class="button dark" href="/dashboard-preview/">Open dashboard preview <span aria-hidden="true">↗</span></a><a class="access-sub-link" href="/forgot-password/">Forgot password?</a></div></section>`;
}
function renderForgotPassword() {
  return `<section class="demo-access"><div class="demo-access-copy"><span class="section-kicker">ACCOUNT ASSISTANCE / PREVIEW</span><h2>A recovery flow, <em>without email.</em></h2><p>This screen is for presentation only. Password recovery has not been connected to an account service.</p><div class="demo-notice"><strong>No email is sent</strong><span>The address is checked in your browser, then cleared. Nothing is transmitted or stored.</span></div></div><div class="access-card"><span class="preview-tag">FRONTEND DEMO</span><p class="section-kicker">PASSWORD HELP</p><h2>Forgot your password?</h2><p>Enter any valid email format to preview the confirmation state.</p><form class="reset-form" data-demo-reset onsubmit="return false"><label>Email address<input name="email" type="email" autocomplete="email" required></label><button class="button dark" type="submit">Preview confirmation <span aria-hidden="true">↗</span></button><p data-reset-status role="status" aria-live="polite"></p></form><a class="access-sub-link" href="/login/">Back to demo login</a></div></section>`;
}
function renderDashboard() {
  return `<section class="dashboard-preview"><aside class="dash-sidebar"><a class="wordmark" href="/">AGENTRIX</a><span class="section-kicker">CLIENT PREVIEW</span><a class="dash-active" href="/dashboard-preview/">Overview</a><a href="/services/">Services</a><a href="/contact/">Project enquiries</a><a href="/login/">Exit preview</a><p>STATIC PRESENTATION<br>NO ACCOUNT CONNECTED</p></aside><div class="dash-main"><div class="dash-header"><div><span class="section-kicker">WORKSPACE / SAMPLE</span><h2>Project overview</h2></div><span class="preview-tag">ILLUSTRATIVE DATA</span></div><p class="dash-disclaimer">Sample interface only. No live client information, messages, or project tracking is connected.</p><div class="dash-cards"><article><span>WORKSPACE</span><strong>Sample preview</strong><small>Example content only</small></article><article><span>PROJECT STATUS</span><strong>Illustrative</strong><small>Not connected to delivery data</small></article><article><span>NEXT MILESTONE</span><strong>To be agreed</strong><small>Example interface state</small></article></div><section class="dash-table"><div class="dash-table-heading"><div><span class="section-kicker">RECENT ACTIVITY</span><h3>Example project items</h3></div><span class="preview-tag">SAMPLE</span></div><div class="dash-row dash-row-label"><span>ITEM</span><span>TYPE</span><span>STATUS</span><span>UPDATED</span></div><div class="dash-row"><span>Sample enquiry</span><span>Project discussion</span><span class="status-chip">Example</span><span>Preview only</span></div><div class="dash-row"><span>Sample milestone</span><span>Planning</span><span class="status-chip">Example</span><span>Preview only</span></div><div class="dash-row"><span>Sample file</span><span>Shared resource</span><span class="status-chip">Example</span><span>Preview only</span></div></section><a class="text-link" href="/login/">Return to demo login <span aria-hidden="true">↗</span></a></div></section>`;
}
function renderServiceFaq(route) {
  const entries = route.path === '/services/ai-automation/' ? [
    ['AI & AUTOMATION', 'What is a practical first AI use case?', 'A good first step is a bounded workflow with clear inputs, an owner and a measurable outcome. Agentrix can help assess whether AI, automation or a simpler integration fits.'],
    ['AI & AUTOMATION', 'Can AI connect to our existing business systems?', 'Integrations can be scoped after reviewing the systems, available interfaces, data and security requirements. Compatibility is assessed case by case.'],
    ['DELIVERY', 'How do you approach implementation?', 'Work can include discovery, solution design, implementation, integration and ongoing support, with scope agreed for the project.']
  ] : route.path === '/services/software-engineering/' ? [
    ['SOFTWARE ENGINEERING', 'Can Agentrix build on an existing product?', 'Yes. The team can review your current software and discuss extending, integrating, modernizing or maintaining it.'],
    ['SOFTWARE ENGINEERING', 'What kinds of software can you work on?', 'Capabilities include web and mobile applications, SaaS, enterprise software, APIs and backend systems.'],
    ['DELIVERY', 'What happens before development starts?', 'Discovery and planning help clarify users, requirements, technical constraints, scope and milestones before design and development begin.']
  ] : [
    ['PRODUCT DESIGN & SUPPORT', 'Can you help improve a product that is already live?', 'Yes. Product design, prototypes, maintenance, performance optimization and technical support can be scoped around an existing experience.'],
    ['PRODUCT DESIGN & SUPPORT', 'Do you provide design and engineering together?', 'Agentrix brings product design and engineering support together, with the work shaped to the project and team needs.'],
    ['DELIVERY', 'Can support continue after launch?', 'Deployment and ongoing support are part of the stated service capabilities; the arrangement is agreed for each engagement.']
  ];
  const items = entries.map(([group, question, answer], index) => `${index === 0 || group !== entries[index - 1][0] ? `<div class="faq-group-label">${escapeHtml(group)}</div>` : ''}<details><summary>${escapeHtml(question)}<span aria-hidden="true">＋</span></summary><div class="faq-answer"><p>${escapeHtml(answer)}</p></div></details>`).join('');
  return `<section class="faq section"><div class="section-kicker">COMMON QUESTIONS</div><div class="faq-content"><h2>Frequently Asked <em>Questions.</em></h2><p class="faq-intro">Answers to common questions about this service and how project work can take shape.</p>${items}</div></section>`;
}
function staticPage(route) {
  const cards = route.sections.map(([title, text, href], index) => `
    <a class="route-item" href="${href}"><span class="number">${String(index + 1).padStart(2, '0')}</span><div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p></div><span class="route-arrow" aria-hidden="true">↗</span></a>`).join('');
  const action = route.kind === 'login' ? ['/dashboard-preview/', 'Open dashboard preview'] : route.kind === 'forgot' ? ['/login/', 'Back to demo login'] : ['/contact/', 'Start a project'];
  const pageFeature = route.kind === 'contact' ? renderContactForm(route) : route.kind === 'login' ? renderLogin() : route.kind === 'forgot' ? renderForgotPassword() : route.kind === 'dashboard' ? renderDashboard() : '';
  const serviceFaq = route.path.startsWith('/services/') && route.path !== '/services/' ? renderServiceFaq(route) : '';
  const main = `<main class="${route.kind === 'contact' ? 'contact-page' : ''}"><section class="route-hero"><p class="eyebrow"><i></i> ${escapeHtml(route.eyebrow)}</p><h1>${escapeHtml(route.heading)}</h1><p class="lede">${escapeHtml(route.body)}</p><div class="actions"><a class="button dark" href="${action[0]}">${escapeHtml(action[1])} <span aria-hidden="true">↗</span></a><a class="text-link" href="/services/">Explore services <span aria-hidden="true">↗</span></a></div></section>${pageFeature}<section class="route-content"><div class="section-kicker">${escapeHtml(route.title.toUpperCase())} / DETAILS</div><div class="route-items">${cards}</div></section>${serviceFaq}</main>`;
  let html = shell.replace(/<main>[\s\S]*?<\/main>/, main);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)} — ${escapeHtml(config.companyName)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(route.description)}">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(route.title)} — ${escapeHtml(config.companyName)}">`);
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(route.description)}">`);
  if (base) html = html.replace('</head>', `  <link rel="canonical" href="${escapeHtml(base)}${route.path}">\n</head>`);
  html = html.replaceAll('Agentrix', config.companyName);
  html = html.replace(/<footer[\s\S]*?<\/footer>/, renderFooter());
  return html;
}

let home = base ? shell.replace('</head>', `  <link rel="canonical" href="${escapeHtml(base)}/">\n</head>`) : shell;
home = home.replaceAll('Agentrix', config.companyName);
home = home.replace(/<footer[\s\S]*?<\/footer>/, renderFooter());
await writeFile(join(out, 'index.html'), home);
for (const route of routes) {
  const file = join(out, route.path.slice(1), 'index.html');
  await mkdir(dirname(file), { recursive: true });
  const page = staticPage(route);
  await writeFile(file, page);
  // Keep the project root directly previewable with static servers such as VS Code Live Server.
  const previewFile = join(process.cwd(), route.path.slice(1), 'index.html');
  await mkdir(dirname(previewFile), { recursive: true });
  await writeFile(previewFile, page);
}
await cp('styles.css', join(out, 'styles.css'));
await cp('main.js', join(out, 'main.js'));
await cp('assets', join(out, 'assets'), { recursive: true });
await cp('robots.txt', join(out, 'robots.txt'));
await cp('llms.txt', join(out, 'llms.txt'));
if (base) {
  const urls = ['/', ...routes.map(route => route.path)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${base}${url}</loc></url>`).join('\n')}\n</urlset>\n`;
  await writeFile(join(out, 'sitemap.xml'), xml);
  await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\n# GPTBot policy awaits company approval.\nSitemap: ${base}/sitemap.xml\n`);
}
console.log(`Built ${routes.length + 1} static pages in dist/${base ? ' Sitemap and canonicals configured.' : ' Set SITE_URL to generate canonical URLs and sitemap.xml.'}`);
