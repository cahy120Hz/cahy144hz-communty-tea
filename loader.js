// ═══════════════════════════════════════════
// TEA COMMUNITY V15 — LOADER.JS
// Cinematic intro: canvas starfield + text rise
// ═══════════════════════════════════════════

import { setState } from './state.js';

/* ── CANVAS STARFIELD ───────────────────── */
let _raf = null;

function initStarfield() {
  const canvas = document.getElementById('introCanvas');
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');
  let   W, H, stars = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Create stars
  function makeStars(n) {
    stars = [];
    for (let i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.2 + 0.2,
        speed: Math.random() * 0.4 + 0.1,
        alpha: Math.random() * 0.8 + 0.2,
        flicker: Math.random() * Math.PI * 2,
        fspeed: Math.random() * 0.02 + 0.005,
        color: Math.random() > 0.85 ? '#9d4edd' : '#00f0ff'
      });
    }
  }
  makeStars(220);

  // Occasional shooting star state
  let shoots = [];
  function addShoot() {
    const sx = Math.random() * W * 0.6 + W * 0.2;
    const sy = Math.random() * H * 0.3;
    shoots.push({ x: sx, y: sy, len: Math.random() * 80 + 40, speed: Math.random() * 6 + 4, angle: Math.PI / 5, life: 1 });
  }
  setInterval(addShoot, 2200);

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Stars
    stars.forEach(s => {
      s.flicker += s.fspeed;
      const a = s.alpha * (0.6 + 0.4 * Math.sin(s.flicker));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = a;
      ctx.fill();
      ctx.globalAlpha = 1;

      s.y -= s.speed * 0.15;
      if (s.y < 0) { s.y = H; s.x = Math.random() * W; }
    });

    // Shooting stars
    shoots = shoots.filter(sh => sh.life > 0);
    shoots.forEach(sh => {
      const ex = sh.x + Math.cos(sh.angle) * sh.len;
      const ey = sh.y + Math.sin(sh.angle) * sh.len;
      const grad = ctx.createLinearGradient(sh.x, sh.y, ex, ey);
      grad.addColorStop(0, `rgba(0,240,255,${sh.life * 0.9})`);
      grad.addColorStop(1, 'rgba(0,240,255,0)');
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      sh.x += Math.cos(sh.angle) * sh.speed;
      sh.y += Math.sin(sh.angle) * sh.speed;
      sh.life -= 0.018;
    });

    _raf = requestAnimationFrame(draw);
  }
  draw();
}

/* ── PARTICLE RAIN ──────────────────────── */
function spawnParticles() {
  const wrap = document.getElementById('introParticles');
  if (!wrap) return;
  for (let i = 0; i < 30; i++) {
    const p   = document.createElement('div');
    const sz  = Math.random() * 2 + 1;
    const dur = Math.random() * 8 + 6;
    const del = Math.random() * 5;
    p.className = 'intro-particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: -10px;
      width: ${sz}px; height: ${sz}px;
      animation-duration: ${dur}s;
      animation-delay: ${del}s;
      background: ${Math.random() > 0.6 ? '#9d4edd' : '#00f0ff'};
    `;
    wrap.appendChild(p);
  }
}

/* ── TEXT REVEAL SEQUENCE ───────────────── */
function revealText(onDone) {
  const pre       = document.getElementById('introPre');
  const tea       = document.getElementById('introTea');
  const community = document.getElementById('introCommunity');
  const tagline   = document.getElementById('introTagline');
  const barWrap   = document.getElementById('introBarWrap');
  const barFill   = document.getElementById('introBarFill');
  const barPct    = document.getElementById('introBarPct');

  const T = (fn, ms) => setTimeout(fn, ms);

  // Staggered text reveals
  T(() => pre && pre.classList.add('show'),       300);
  T(() => tea && tea.classList.add('show'),        700);
  T(() => community && community.classList.add('show'), 1000);
  T(() => tagline && tagline.classList.add('show'),     1350);
  T(() => barWrap && barWrap.classList.add('show'),     1600);

  // Progress bar animation
  T(() => {
    let pct = 0;
    const interval = setInterval(() => {
      pct = Math.min(pct + (pct < 70 ? 2.8 : pct < 90 ? 1.4 : 0.6), 100);
      if (barFill) barFill.style.width = pct + '%';
      if (barPct)  barPct.textContent  = Math.floor(pct) + '%';
      if (pct >= 100) {
        clearInterval(interval);
        T(onDone, 400);
      }
    }, 28);
  }, 1700);
}

/* ── EXIT + TRANSITION ──────────────────── */
function exitIntro(cb) {
  const screen = document.getElementById('introScreen');
  if (screen) screen.classList.add('out');
  setTimeout(() => {
    if (_raf) cancelAnimationFrame(_raf);
    cb && cb();
  }, 900);
}

/* ── MAIN EXPORT ────────────────────────── */
export function runIntro(onComplete) {
  initStarfield();
  spawnParticles();
  revealText(() => {
    exitIntro(() => {
      setState({ introComplete: true });
      onComplete && onComplete();
    });
  });
}
