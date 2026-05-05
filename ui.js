// ═══════════════════════════════════════════
// TEA COMMUNITY V15 — UI.JS
// Toast · Modal · Ripple · ScrollReveal
// ═══════════════════════════════════════════

import { throttle } from './utils.js';

/* ── TOAST ───────────────────────────────── */
const ICO = { ok:'✓', err:'✕', inf:'ℹ' };

export function toast(msg, type = 'ok', ms = 3200) {
  const wrap = document.getElementById('toastWrap');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${ICO[type]||'·'}</span><span>${msg}</span>`;
  wrap.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }, ms);
}

/* ── MODAL ───────────────────────────────── */
export function openModal(memberID) {
  const o = document.getElementById('modalOverlay');
  const m = document.getElementById('modalMid');
  if (m) m.textContent = memberID || '';
  if (o) o.classList.add('open');
  document.body.style.overflow = 'hidden';
}
export function closeModal() {
  const o = document.getElementById('modalOverlay');
  if (o) o.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── RIPPLE ──────────────────────────────── */
export function initRipple() {
  document.addEventListener('pointerdown', e => {
    const btn = e.target.closest('.ripple');
    if (!btn) return;
    const r    = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const x    = e.clientX - r.left - size / 2;
    const y    = e.clientY - r.top  - size / 2;
    const wave = document.createElement('span');
    wave.className = 'ripple-wave';
    wave.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
    btn.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  });
}

/* ── SCROLL REVEAL ───────────────────────── */
export function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('vis'), i * 75);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ── HERO REVEAL ─────────────────────────── */
export function heroReveal() {
  document.querySelectorAll('.landing-section .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('vis'), 200 + i * 120);
  });
}
