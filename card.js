// ═══════════════════════════════════════════
// TEA COMMUNITY V15 — CARD.JS
// KTP-style member card · render · export
// ═══════════════════════════════════════════

import { state } from './state.js';
import { esc, getInitials, getJoinDate } from './utils.js';
import { toast } from './ui.js';

/* ── RENDER ─────────────────────────────── */
export function renderCard() {
  const area = document.getElementById('cardArea');
  if (!area) return;

  const d   = state.data;
  const mid = state.memberID;

  if (!d.nama && !d.username) {
    area.innerHTML = emptyCard();
    return;
  }
  area.innerHTML = buildCard(d, mid);
}

/* ── EMPTY ──────────────────────────────── */
function emptyCard() {
  return `
  <div class="member-card">
    <div class="mc-corner mc-c-tl"></div><div class="mc-corner mc-c-tr"></div>
    <div class="mc-corner mc-c-bl"></div><div class="mc-corner mc-c-br"></div>
    <div class="card-empty">
      <div class="card-empty-icon">◈</div>
      <div class="card-empty-txt">Isi form pendaftaran untuk melihat kartu member kamu</div>
    </div>
  </div>`;
}

/* ── FULL CARD ───────────────────────────── */
function buildCard(d, memberID) {
  const initials = getInitials(d.nama);
  const joinDate = getJoinDate();
  const mid      = memberID || 'TEA-2026-????';
  const umur     = d.umur ? d.umur + ' tahun' : '–';
  const username = d.username ? '@' + esc(d.username) : '–';

  return `
  <div class="member-card" id="memberCardEl">
    <div class="mc-corner mc-c-tl"></div><div class="mc-corner mc-c-tr"></div>
    <div class="mc-corner mc-c-bl"></div><div class="mc-corner mc-c-br"></div>

    <!-- TOP BAR -->
    <div class="mc-topbar">
      <div class="mc-brand">
        <div class="mc-brand-icon">T</div>
        <div class="mc-brand-info">
          <span class="mc-brand-name">TEA COMMUNITY</span>
          <span class="mc-brand-sub">Card seleksi · V2.2</span>
        </div>
      </div>
      <div class="mc-status">
        <span class="mc-status-dot"></span>
        REGISTERED
      </div>
      <div class="mc-mid">${esc(mid)}</div>
    </div>

    <!-- BODY -->
    <div class="mc-body">

      <!-- Avatar -->
      <div class="mc-avatar-col">
        <div class="mc-avatar">${esc(initials)}</div>
        <div class="mc-avname">${esc(d.nama || '–')}</div>
        <div class="mc-avuser">${esc(username)}</div>
        <div class="mc-verified">
          <div class="mc-vchk">✓</div>
          VERIFIED
        </div>
      </div>

      <!-- Left fields -->
      <div class="mc-fields">
        <div class="mc-f">
          <span class="mc-fk">NAMA LENGKAP</span>
          <span class="mc-fv">${esc(d.nama || '–')}</span>
        </div>
        <div class="mc-f">
          <span class="mc-fk">USERNAME TIKTOK</span>
          <span class="mc-fv c">${esc(username)}</span>
        </div>
        <div class="mc-f">
          <span class="mc-fk">UMUR</span>
          <span class="mc-fv">${esc(umur)}</span>
        </div>
      </div>

      <!-- Right fields -->
      <div class="mc-fields">
        <div class="mc-f">
          <span class="mc-fk">MEMBER ID</span>
          <span class="mc-fv c">${esc(mid)}</span>
        </div>
        <div class="mc-f">
          <span class="mc-fk">JOIN DATE</span>
          <span class="mc-fv">${esc(joinDate)}</span>
        </div>
        <div class="mc-f">
          <span class="mc-fk">STATUS</span>
          <span class="mc-fv" style="color:var(--cyan)">Active Member</span>
        </div>
      </div>
    </div>

    <!-- ALASAN / REASON STRIP -->
    <div class="mc-reason">
      <div class="mc-reason-l">ALASAN BERGABUNG</div>
      <div class="mc-reason-v">${esc(d.alasan || '–')}</div>
    </div>

    <!-- FOOTER -->
    <div class="mc-footer">
      <div class="mc-foot-l">
        <span class="mc-fl">JOIN DATE</span>
        <span class="mc-fv2">${esc(joinDate)}</span>
      </div>
      <div class="mc-foot-brand">Welcome to TEA
      Community</div>
      <div class="mc-foot-r">
        <span class="mc-fl">SIGNATURE</span>
        <span class="mc-fv2">T.E.A TEAM</span>
      </div>
    </div>
  </div>`;
}

/* ── EXPORT ──────────────────────────────── */
export async function exportCard() {
  const el  = document.getElementById('memberCardEl');
  const mid = state.memberID || 'TEA-MEMBER';

  if (!el) {
    toast('Tidak ada kartu untuk diexport', 'err');
    return;
  }

  toast('Menyiapkan kartu HD…', 'inf');
  try {
    const canvas = await html2canvas(el, {
      scale: 3,
      useCORS: true,
      backgroundColor: '#050508',
      logging: false
    });
    const link    = document.createElement('a');
    link.download = `${mid}.png`;
    link.href     = canvas.toDataURL('image/png');
    link.click();
    toast('Kartu berhasil didownload! 🎉', 'ok');
  } catch (err) {
    console.error(err);
    toast('Gagal export kartu', 'err');
  }
}
