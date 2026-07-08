// ── Mobile nav ────────────────────────────────
const toggle = document.querySelector('.nav__toggle');
const links = document.querySelector('.nav__links');

if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', links.classList.contains('open'));
  });
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// ── Active nav link ───────────────────────────
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__links a').forEach((link) => {
  if (link.getAttribute('href') === currentPage ||
      (currentPage === '' && link.getAttribute('href') === 'index.html')) {
    link.classList.add('active');
  }
});

// ── Scroll reveal setup ───────────────────────

// 3-col grids: stagger up
document.querySelectorAll('.grid-3, .stats__grid').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.classList.add('reveal');
    child.style.transitionDelay = `${i * 90}ms`;
  });
});

// 2-col grids: left/right alternating
document.querySelectorAll('.grid-2, .model-split').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.classList.add(i % 2 === 0 ? 'reveal-left' : 'reveal-right');
    child.style.transitionDelay = `${i * 120}ms`;
  });
});

// About split: left from left, right from right
const splitImg = document.querySelector('.about-split__image');
const splitBody = document.querySelector('.about-split__body');
if (splitImg) splitImg.classList.add('reveal-left');
if (splitBody) splitBody.classList.add('reveal-right');

// Section headers
document.querySelectorAll('.section-header').forEach(el => el.classList.add('reveal'));

// Page hero inner pages
const pageHero = document.querySelector('.page-hero .container');
if (pageHero) {
  Array.from(pageHero.children).forEach((child, i) => {
    child.classList.add('reveal');
    child.style.transitionDelay = `${i * 110}ms`;
  });
}

// Intersection observer
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
  .forEach(el => revealObserver.observe(el));

// ── Stats counter ─────────────────────────────
function animateCounter(el) {
  const numeric = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  if (isNaN(numeric)) return;
  const duration = 1800;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * numeric) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statsSection = document.querySelector('.stats');
if (statsSection) {
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stats__number[data-target]').forEach(animateCounter);
        entry.target._statsObserver && entry.target._statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 }).observe(statsSection);
}

// ── FAQ accordion ─────────────────────────────
document.querySelectorAll('.faq__question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq__item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── Hero parallax ─────────────────────────────
const heroContainer = document.querySelector('.hero .container');
if (heroContainer) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroContainer.style.transform = `translateY(${scrollY * 0.12}px)`;
      heroContainer.style.opacity = `${1 - scrollY / (window.innerHeight * 0.8)}`;
    }
  }, { passive: true });
}
