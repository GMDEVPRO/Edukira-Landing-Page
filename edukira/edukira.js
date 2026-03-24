/* ═══════════════════════════════════
   EDUKIRA — Landing Page Scripts
   v2.0 · Março 2026
═══════════════════════════════════ */

let lang = 'fr';

/* ── LANGUAGE SWITCH ── */
function setLang(l, btn) {
  lang = l;
  document.querySelectorAll('.lt').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('[data-fr], [data-en]').forEach(el => {
    const val = el.getAttribute('data-' + l);
    if (val !== null) el.textContent = val;
  });
  document.querySelectorAll('[data-placeholder-' + l + ']').forEach(el => {
    el.placeholder = el.getAttribute('data-placeholder-' + l);
  });
}

/* ── MOBILE MENU ── */
function initMobileMenu() {
  const burger = document.getElementById('burger');
  const menu   = document.getElementById('mobile-menu');
  if (!burger || !menu) return;

  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on link click
  menu.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !burger.contains(e.target)) {
      menu.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ── NAV SCROLL EFFECT ── */
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── REVEAL ON SCROLL ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
}

/* ── SMOOTH SCROLL ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ── DEMO FORM SUBMIT ── */
function initForm() {
  const btn = document.querySelector('.submit-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const fr = btn.getAttribute('data-fr');
    const en = btn.getAttribute('data-en');
    btn.textContent = lang === 'fr' ? '✅ Demande envoyée !' : '✅ Request sent!';
    btn.style.background = '#059669';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = lang === 'fr' ? fr : en;
      btn.style.background = '';
      btn.disabled = false;
    }, 3500);
  });
}

/* ── PLAN BUTTONS ── */
function initPlanButtons() {
  document.querySelectorAll('.plan-btn[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.getAttribute('data-scroll'));
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initNavScroll();
  initReveal();
  initSmoothScroll();
  initForm();
  initPlanButtons();
});