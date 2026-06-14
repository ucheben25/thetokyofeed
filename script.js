/* ==========================================
   script.js — Tokyo Feed
   ========================================== */

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}, { passive: true });

/* ---- BACK TO TOP ---- */
const btt = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) btt.classList.add('visible');
  else btt.classList.remove('visible');
}, { passive: true });
btt?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---- SEARCH TOGGLE ---- */
const searchBtn   = document.getElementById('search-btn');
const searchBar   = document.getElementById('search-bar');
const searchClose = document.getElementById('search-close');
const searchInput = document.getElementById('search-input');

searchBtn?.addEventListener('click', () => {
  searchBar.classList.add('open');
  setTimeout(() => searchInput?.focus(), 100);
});
searchClose?.addEventListener('click', () => searchBar.classList.remove('open'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') searchBar.classList.remove('open');
});

/* ---- MOBILE MENU ---- */
const hamburger     = document.getElementById('hamburger');
const mobileMenu    = document.getElementById('mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');
const mobileClose   = document.getElementById('mobile-close');

function openMenu() {
  mobileMenu.classList.add('open');
  mobileOverlay.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  mobileMenu.classList.remove('open');
  mobileOverlay.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
hamburger?.addEventListener('click', openMenu);
mobileClose?.addEventListener('click', closeMenu);
mobileOverlay?.addEventListener('click', closeMenu);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ---- HAMBURGER ANIMATION ---- */
hamburger?.addEventListener('click', () => {
  const spans = hamburger.querySelectorAll('span');
  const isOpen = mobileMenu.classList.contains('open');
  if (isOpen) {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  } else {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  }
});

/* ---- NEWSLETTER FORM ---- */
const newsletterForm    = document.getElementById('newsletter-form');
const newsletterSuccess = document.getElementById('newsletter-success');
const newsletterEmail   = document.getElementById('newsletter-email');

newsletterForm?.addEventListener('submit', e => {
  e.preventDefault();
  if (!newsletterEmail.value || !newsletterEmail.validity.valid) {
    newsletterEmail.focus();
    newsletterEmail.style.borderColor = '#ef4444';
    setTimeout(() => newsletterEmail.style.borderColor = '', 2000);
    return;
  }
  newsletterForm.classList.add('hidden');
  newsletterSuccess.classList.remove('hidden');
});

/* ---- FOOTER FORM ---- */
const footerForm  = document.getElementById('footer-form');
const footerEmail = document.getElementById('footer-email');

footerForm?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = document.getElementById('footer-subscribe-btn');
  if (btn) { btn.textContent = '✓ Done!'; btn.disabled = true; }
  if (footerEmail) footerEmail.value = '';
});

/* ---- SCROLL ANIMATIONS (IntersectionObserver) ---- */
const animEls = document.querySelectorAll(
  '.featured-post, .category-strip, .travel-card, .travel-mini-card, .recent-card, .newsletter-section'
);

const observerOpts = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('anim-fadeup', 'visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

animEls.forEach((el, i) => {
  el.classList.add('anim-fadeup');
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  observer.observe(el);
});

/* ---- LOAD MORE PLACEHOLDER ---- */
const loadMoreBtn = document.getElementById('load-more-btn');
loadMoreBtn?.addEventListener('click', () => {
  loadMoreBtn.textContent = 'Loading...';
  loadMoreBtn.disabled = true;
  // Simulate load
  setTimeout(() => {
    loadMoreBtn.textContent = 'No more articles';
    loadMoreBtn.style.opacity = '0.5';
  }, 1200);
});

/* ---- TICKER PAUSE ON HOVER (already handled by CSS :hover, JS fallback) ---- */
const tickerTrack = document.getElementById('ticker-track');
const tickerBar = tickerTrack?.closest('.ticker-bar');
if (tickerBar && tickerTrack) {
  tickerBar.addEventListener('mouseenter', () => tickerTrack.style.animationPlayState = 'paused');
  tickerBar.addEventListener('mouseleave', () => tickerTrack.style.animationPlayState = 'running');
}

/* ---- HERO PARALLAX (subtle) ---- */
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  if (!heroBg) return;
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    heroBg.style.transform = `translateY(${scrolled * 0.25}px)`;
  }
}, { passive: true });
