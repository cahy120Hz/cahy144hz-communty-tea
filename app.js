// ═══════════════════════════════════════════
// TEA COMMUNITY V15 — APP.JS
// Main entry · boots all modules in sequence
// ═══════════════════════════════════════════

import { runIntro }      from './loader.js';
import { initNav }       from './nav.js';
import { initSections }  from './sections.js';
import { initForm }      from './form.js';
import { renderCard }    from './card.js';
import { initRipple, initReveal, heroReveal } from './ui.js';

/* ── BOOT ───────────────────────────────── */
function boot() {
  // 1. Run cinematic intro
  runIntro(() => {
    // 2. Show app shell
    const app = document.getElementById('appRoot');
    if (app) app.classList.remove('hidden');

    // 3. Init all modules
    initRipple();
    initNav();
    initSections();
    initForm();
    initReveal();
    renderCard();

    // 4. Hero entrance animation
    heroReveal();

    // 5. Keyboard ESC → close modal
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        import('./ui.js').then(({ closeModal }) => closeModal());
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', boot);
