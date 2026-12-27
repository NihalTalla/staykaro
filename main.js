const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('#primary-navigation');

function setMenuOpen(open) {
  if (!menuButton || !navigation) return;
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menuButton?.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenuOpen(false);
});
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const backgroundVideos = [...document.querySelectorAll('[data-bg-video]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function syncBackgroundVideo() {
  backgroundVideos.forEach(video => {
    if (reducedMotion.matches || document.hidden || video.dataset.inView === 'false') video.pause();
    else video.play().catch(() => {});
  });
}
reducedMotion.addEventListener?.('change', syncBackgroundVideo);
document.addEventListener('visibilitychange', syncBackgroundVideo);
if ('IntersectionObserver' in window) {
  const videoObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { entry.target.dataset.inView = String(entry.isIntersecting); });
    syncBackgroundVideo();
  }, { threshold: 0.12 });
  backgroundVideos.forEach(video => videoObserver.observe(video));
}
syncBackgroundVideo();

const partnerLogos = document.querySelector('.partner-logos');
if (partnerLogos && 'IntersectionObserver' in window && !reducedMotion.matches) {
  const partnerObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    partnerLogos.classList.add('partner-logos-visible');
    partnerObserver.disconnect();
  }, { threshold: 0.15 });
  partnerObserver.observe(partnerLogos);
}

document.querySelectorAll('[data-enquiry-email]').forEach(form => {
  const slider = form.querySelector('[data-scope-slider]');
  const scopeNames = ['Focused sprint', 'Product build', 'Connected systems', 'Ongoing engineering'];
  const scopeImages = ['/assets/scope-focused.svg', '/assets/scope-product.svg', '/assets/scope-connected.svg', '/assets/scope-ongoing.svg'];
  const setScope = () => {
    if (!slider) return;
    const range = slider.querySelector('input[type="range"]');
    const name = scopeNames[Number(range.value)] || scopeNames[0];
    range.setAttribute('aria-valuetext', name);
    slider.style.setProperty('--scope-x', `${(Number(range.value) / (scopeNames.length - 1)) * 100}%`);
    slider.querySelector('[data-scope-value]').value = name;
    slider.querySelector('[data-scope-image]').src = scopeImages[Number(range.value)] || scopeImages[0];
    form.querySelector('[data-scope-hidden]').value = name;
  };
  slider?.querySelector('input[type="range"]')?.addEventListener('input', setScope);
  form.addEventListener('reset', () => queueMicrotask(setScope));
  setScope();
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const enquiry = new FormData(form);
    const budget = enquiry.get('budget');
    const timeline = enquiry.get('timeline');
    const subject = 'AGENTRIXS project enquiry';
    const body = [
      `Name: ${enquiry.get('name')}`,
      `Email: ${enquiry.get('email')}`,
      `Company: ${enquiry.get('company')}`,
      `Country: ${enquiry.get('country')}`,
      `Service: ${enquiry.get('service')}`,
      `Engagement: ${enquiry.get('engagementLabel')}`,
      ...(budget ? [`Estimated budget: ${enquiry.get('currency')} ${budget}`] : []),
      ...(timeline ? [`Timeline: ${timeline}`] : []),
      '',
      String(enquiry.get('description')).trim()
    ].join('\r\n');
    form.querySelector('[data-form-status]').textContent =
      `If the draft does not open, send your enquiry to ${form.dataset.enquiryEmail}.`;
    window.location.href = `mailto:${form.dataset.enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});

document.querySelectorAll('[data-demo-reset]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = form.querySelector('[data-reset-status]');
    status.textContent = 'Demo only: no reset email was sent and no account was changed.';
    form.reset();
  });
});

