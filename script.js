const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// ---------- Image fallback (if an image file is missing) ----------
$$('img[data-fallback]').forEach(img => {
  const swap = () => {
    const div = document.createElement('div');
    div.className = 'img-fallback';
    div.textContent = img.dataset.fallback;
    if (img.alt) { div.setAttribute('role', 'img'); div.setAttribute('aria-label', img.alt); }
    img.replaceWith(div);
  };
  if (img.complete && img.naturalWidth === 0) swap();
  else img.addEventListener('error', swap);
});

// ---------- Mobile menu ----------
const menuBtn = $('#menuBtn');
const nav = $('#nav');
const closeMenu = () => {
  nav.classList.remove('open');
  menuBtn.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
};
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
});
$$('#nav a').forEach(a => a.addEventListener('click', closeMenu));

// ---------- Header background on scroll ----------
const header = $('#header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Active nav link ----------
const links = $$('#nav a');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(s => sectionObserver.observe(s));

// ---------- Reveal on scroll ----------
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add('visible');
    revealObserver.unobserve(el);
    setTimeout(() => (el.style.transitionDelay = ''), 1000); // keep hover effects snappy
  });
}, { threshold: 0.1 });
$$('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + 'ms';
  revealObserver.observe(el);
});

// ---------- Toast ----------
const toast = $('#toast');
let toastTimer;
const showToast = msg => {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
};

// ---------- Copy email ----------
$('#copyEmail').addEventListener('click', async e => {
  const email = e.currentTarget.dataset.email;
  const label = $('#copyLabel');
  try {
    await navigator.clipboard.writeText(email);
    label.textContent = 'Copied';
    showToast('Email copied ✓');
    setTimeout(() => (label.textContent = 'Copy'), 2000);
  } catch {
    location.href = 'mailto:' + email;
  }
});

// ---------- Footer year ----------
$('#year').textContent = new Date().getFullYear();
