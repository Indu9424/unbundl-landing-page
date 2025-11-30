// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!expanded));
  if (mobileNav.hidden) {
    mobileNav.hidden = false;
  } else {
    mobileNav.hidden = true;
  }
});

// Smooth scroll for page anchors (desktop and mobile nav)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    // allow default if it's just a placeholder link
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // hide mobile nav if open
    if (!mobileNav.hidden) mobileNav.hidden = true;
  });
});

// Lead form: simple stub to demonstrate JS interactivity
const leadForm = document.getElementById('leadForm');
if (leadForm) {
  leadForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Request sent';
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Request Callback';
      alert('Thanks! We will call you within 24 hours.');
      this.reset();
    }, 1200);
  });
}

// Accordion behavior
document.querySelectorAll('.acc-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    const isOpen = panel.style.display === 'block';
    // close all
    document.querySelectorAll('.acc-panel').forEach(p => p.style.display = 'none');
    if (!isOpen) panel.style.display = 'block';
  });
});

// Simple slider (transform based)
(function initSlider() {
  const slidesWrapper = document.getElementById('slides');
  const slides = slidesWrapper ? Array.from(slidesWrapper.children) : [];
  let idx = 0;
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');

  function update() {
    slidesWrapper.style.transform = `translateX(-${idx * 100}%)`;
  }

  if (prev) prev.addEventListener('click', () => {
    idx = (idx - 1 + slides.length) % slides.length;
    update();
  });
  if (next) next.addEventListener('click', () => {
    idx = (idx + 1) % slides.length;
    update();
  });

  // auto-play
  if (slides.length > 1) {
    setInterval(() => {
      idx = (idx + 1) % slides.length;
      update();
    }, 5000);
  }
})();

// Back to top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
