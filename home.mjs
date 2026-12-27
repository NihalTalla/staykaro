const partners = [
  ["/assets/storyhour.jpg", "StoryHour", 1600, 1600],
  ["/assets/apexium.jpg", "Apexium", 1600, 800],
  ["/assets/third-partner.jpg", "Partner logo", 1536, 1024]
];

const deliverySteps = [
  ["Understand", "We understand your business, identify challenges and define the right solution."],
  ["Engineer", "We design, develop and integrate technology tailored to your requirements."],
  ["Evolve", "We deploy, monitor and continuously improve solutions as your business grows."]
];

const faqGroups = [
  {
    label: "PROJECTS & SCOPE",
    entries: [
      ["How is project scope and cost determined?","Scope depends on the work, systems and delivery needs. Budget and timeline are discussed while requirements and milestones are being agreed."],
      ["Can we start with a focused project phase?","Projects begin with discovery and planning so the team can clarify the problem, scope and milestones before design and development proceed."],
      ["What happens if our requirements change?","Changes can be reviewed together, including their effect on scope and timing, before next steps are agreed."]
    ]
  },
  {
    label: "SERVICES & PRODUCTS",
    entries: [
      ["What are AGENTRIXS’s three service areas?","AI & Intelligent Automation; Software & Product Engineering; and Product Design & Engineering Support."],
      ["Can you work with our existing software?","Yes. AGENTRIXS can assess existing systems and discuss integrations, improvements, maintenance or a new build around them."],
      ["What is the status of AI Caller?","AI Caller is in private beta. Product capabilities and details are being verified."]
    ]
  },
  {
    label: "DELIVERY & ENQUIRIES",
    entries: [
      ["What does a typical delivery process include?","Work can move through discovery, planning, design, development, deployment and support, with the scope agreed for each project."],
      ["Can you support a product after launch?","Ongoing engineering support, maintenance and optimization are part of AGENTRIXS’s stated service capabilities."],
      ["How do I send a project enquiry?","Fill out the enquiry form and open the draft in your email app. AGENTRIXS receives it when you send the email."]
    ]
  }
];

export function renderHome(escapeHtml) {
  const partnerCards = partners.map(([image, name, width, height]) => `
    <li class="partner-logo">
      <img src="${escapeHtml(image)}" alt="${escapeHtml(name)}" width="${width}" height="${height}" loading="lazy">
    </li>`).join('');

  const steps = deliverySteps.map(([title, description]) => `
     <article class="delivery-step"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(description)}</p></article>`).join('');

  const faqs = faqGroups.map(({ label, entries }) => `
    <div class="faq-group-label">${escapeHtml(label)}</div>${entries.map(([question, answer]) => `
    <details>
      <summary>${escapeHtml(question)}<span aria-hidden="true">&#65291;</span></summary>
      <div class="faq-answer"><p>${escapeHtml(answer)}</p></div>
    </details>`).join('')}`).join('');

  return `<main>
<section class="hero" id="main-content">
  <div class="hero-art" aria-hidden="true">
    <img class="hero-poster" src="/assets/workplace-poster.svg" alt="" fetchpriority="high">
    <video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="/assets/workplace-poster.svg" data-bg-video aria-hidden="true" tabindex="-1">
      <source src="/assets/kling_20261218_VIDEO_Create_a_1_93_0.mp4" type="video/mp4">
    </video>
    <div class="hero-overlay"></div>
    <div class="hero-grid"></div>
  </div>
  <div class="hero-copy">
    <h1><span>Engineering <em>intelligent</em></span><span>solutions for <em>ambitious</em></span><span>businesses.</span></h1>
    <p class="lede">We design, develop and deliver AI-powered solutions, enterprise software and scalable digital products that solve real business challenges.</p>
    <div class="actions">
      <a class="button hero-cta" href="/services/"><span class="button-label">Explore services</span><span class="button-icon" aria-hidden="true">↗</span></a>
      <a class="hero-project-link" href="/contact/">Start a project <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</section>
<section class="partners" aria-labelledby="partner-title">
  <h2 id="partner-title"><em>We work with the best partners</em></h2>
  <ul class="partner-logos" role="list">${partnerCards}
  </ul>
</section>
<section class="who-we-are" aria-labelledby="who-title">
  <div class="who-copy">
    <span class="section-kicker who-kicker">Who we are</span>
    <h2 id="who-title">We turn complex ideas into <em>intelligent digital products.</em></h2>
    <p>AGENTRIXS is an AI-first technology and software engineering company building intelligent automation, scalable applications and digital products for ambitious businesses.</p>
    <a class="who-link" href="/about/">Get to know AGENTRIXS <span aria-hidden="true">↗</span></a>
    <ul class="capability-strip" aria-label="How we work"><li>AI-first engineering</li><li>End-to-end development</li><li>Global delivery from India</li></ul>
  </div>
  <figure class="who-media"><video muted loop playsinline preload="none" poster="/assets/workplace-poster.svg" data-bg-video aria-label="Workplace footage illustrating collaborative technology work"><source src="/assets/kling_20261218_VIDEO_Create_a_1_93_0.mp4" type="video/mp4"></video><figcaption>Technology, shaped around people and the work they do.</figcaption></figure>
</section>
 <section class="build-showcase transition-section" aria-labelledby="build-title">
   <div class="transition-heading"><h2 id="build-title">Three ways to move <em>forward.</em></h2></div>
   <div class="delivery-columns" aria-label="AGENTRIXS delivery approach">${steps}
   </div>
 </section>
<section class="product-showcase" aria-labelledby="products-title">
  <div class="product-showcase-heading"><span class="section-kicker">OUR PRODUCTS</span><div><h2 id="products-title">An idea, taking <em>shape.</em></h2><p>AGENTRIXS products begin with practical needs and grow through careful engineering.</p></div></div>
  <article class="caller-feature"><div class="caller-feature-copy"><span class="product-status"><i></i> PRIVATE BETA</span><h3>AI Caller</h3><p>AI Caller is in private beta. Product capabilities and use cases are being verified.</p><a class="caller-details" href="/products/voice/">Explore AI Caller <span aria-hidden="true">↗</span></a></div><div class="caller-concept" role="img" aria-label="Concept interface preview, not a live product screen"><div class="concept-window"><div class="concept-titlebar"><i></i><i></i><i></i><span>AI CALLER / INTERFACE CONCEPT</span></div><div class="concept-content"><span class="concept-overline">PRODUCT CONCEPT · NOT A LIVE SCREEN</span><div class="concept-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="concept-baseline"><span>AGENTRIXS / PRIVATE BETA</span><span>CONCEPT PREVIEW</span></div></div></div></div></article>
</section>

<section class="faq section" aria-labelledby="home-faq-title">
  <div class="section-kicker">04 — QUESTIONS</div>
  <div class="faq-content">
    <h2 id="home-faq-title">Frequently Asked <em>Questions.</em></h2>
    <p class="faq-intro">Clear answers about working with AGENTRIXS, our services and how projects move forward.</p>${faqs}
  </div>
</section>
</main>`;
}
