// ═══════════════════════════════════════════
// TEA COMMUNITY V15 — SECTIONS.JS
// Landing section interactions
// ═══════════════════════════════════════════

export function initSections() {
  bindLandingCTA();
  bindSmoothAnchors();
}

/* ── LANDING CTA button → scroll to form ── */
function bindLandingCTA() {
  const btn = document.getElementById('btnStartRegister');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const formSec = document.getElementById('formSection');
    if (formSec) formSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

/* ── Generic smooth anchor ── */
function bindSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const tgt = document.querySelector(a.getAttribute('href'));
      if (tgt) {
        e.preventDefault();
        tgt.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}
