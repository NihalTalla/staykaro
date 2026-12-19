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

const backgroundVideo = document.querySelector('[data-bg-video]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function syncBackgroundVideo() {
  if (!backgroundVideo) return;
  if (reducedMotion.matches || document.hidden) {
    backgroundVideo.pause();
    return;
  }
  backgroundVideo.play().catch(() => {});
}
reducedMotion.addEventListener?.('change', syncBackgroundVideo);
document.addEventListener('visibilitychange', syncBackgroundVideo);
syncBackgroundVideo();

document.querySelectorAll('[data-demo-form]').forEach(form => {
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
    const status = form.querySelector('[data-form-status]');
    status.textContent = 'Validation complete. This frontend demo did not send or save your details.';
    form.reset();
  });
});

document.querySelectorAll('.capability-rail').forEach(rail => {
  let dragging = false;
  let startX = 0;
  let startScroll = 0;
  rail.addEventListener('pointerdown', event => {
    if (event.target.closest('a')) return;
    dragging = true;
    startX = event.clientX;
    startScroll = rail.scrollLeft;
    rail.classList.add('is-dragging');
    rail.setPointerCapture(event.pointerId);
  });
  rail.addEventListener('pointermove', event => {
    if (dragging) rail.scrollLeft = startScroll - (event.clientX - startX);
  });
  const stopDrag = () => { dragging = false; rail.classList.remove('is-dragging'); };
  rail.addEventListener('pointerup', stopDrag);
  rail.addEventListener('pointercancel', stopDrag);
  rail.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      rail.scrollBy({ left: (event.key === 'ArrowRight' ? 1 : -1) * rail.clientWidth * .72, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }
  });
});

document.querySelectorAll('[data-floating-item]').forEach(card => {
  let pointerStart = null;
  let offsetX = 0;
  let offsetY = 0;
  const moveBy = (x, y) => {
    offsetX += x;
    offsetY += y;
    card.style.setProperty('--float-x', `${offsetX}px`);
    card.style.setProperty('--float-y', `${offsetY}px`);
  };
  card.addEventListener('pointerdown', event => {
    pointerStart = { x: event.clientX, y: event.clientY, offsetX, offsetY };
    card.classList.add('is-dragging');
    card.setPointerCapture(event.pointerId);
  });
  card.addEventListener('pointermove', event => {
    if (!pointerStart) return;
    offsetX = pointerStart.offsetX + event.clientX - pointerStart.x;
    offsetY = pointerStart.offsetY + event.clientY - pointerStart.y;
    card.style.setProperty('--float-x', `${offsetX}px`);
    card.style.setProperty('--float-y', `${offsetY}px`);
  });
  const finishDrag = () => {
    pointerStart = null;
    card.classList.remove('is-dragging');
  };
  card.addEventListener('pointerup', finishDrag);
  card.addEventListener('pointercancel', finishDrag);
  card.addEventListener('keydown', event => {
    const step = event.shiftKey ? 32 : 12;
    const vectors = { ArrowUp: [0, -step], ArrowDown: [0, step], ArrowLeft: [-step, 0], ArrowRight: [step, 0] };
    const vector = vectors[event.key];
    if (!vector) return;
    event.preventDefault();
    moveBy(...vector);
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

