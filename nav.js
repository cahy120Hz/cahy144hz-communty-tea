// ═══════════════════════════════════════════
// TEA COMMUNITY V15 — NAV.JS
// Navbar: scroll raise + active link highlight
// ═══════════════════════════════════════════

import { throttle } from './utils.js';

export function initNav() {
  const navbar = document.getElementById('navbar');
  const links  = document.querySelectorAll('.nav-link');

  if (!navbar) return;

  /* ── SCROLL RAISE ── */
  const onScroll = throttle(() => {
    if (window.scrollY > 50) {
      navbar.classList.add('raised');
    } else {
      navbar.classList.remove('raised');
    }
    updateActive();
  }, 80);
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── SMOOTH SCROLL on nav links ── */
  links.forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ── ACTIVE STATE ── */
  function updateActive() {
    const sections = ['landing','formSection','cardSection'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= 100) current = id;
    });
    links.forEach(link => {
      const href = link.getAttribute('href') || '';
      const sid  = href.replace('#','');
      link.style.color = (sid === current) ? 'var(--cyan)' : '';
    });
  }
}
