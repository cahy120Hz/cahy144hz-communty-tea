// ═══════════════════════════════════════════
// TEA COMMUNITY V15 — FORM.JS
// 3-step form · validation · autosave
// ═══════════════════════════════════════════

import { state, setState, mergeData } from './state.js';
import { debounce, validate, runValidators, generateMemberID } from './utils.js';
import { toast, openModal } from './ui.js';
import { renderCard } from './card.js';

/* ── FIELD DEFINITIONS ──────────────────── */
const STEPS = {
  1: [
    { id: 'fNama',     errId: 'errNama',     rules: [validate.required, validate.minLen(2)] },
    { id: 'fUsername', errId: 'errUsername', rules: [validate.required, validate.minLen(2)] },
  ],
  2: [
    { id: 'fUmur',   errId: 'errUmur',   rules: [validate.required, validate.age] },
    { id: 'fAlasan', errId: 'errAlasan', rules: [validate.required, validate.minLen(10)] },
  ],
  3: [] // checkbox handled separately
};

const DATA_MAP = {
  fNama:     'nama',
  fUsername: 'username',
  fUmur:     'umur',
  fAlasan:   'alasan',
};

const debouncedRender = debounce(() => renderCard(), 350);

/* ── INIT ───────────────────────────────── */
export function initForm() {
  bindInputs();
  bindNav();
  updateStepUI(1);
}

/* ── INPUT BINDING ──────────────────────── */
function bindInputs() {
  Object.keys(DATA_MAP).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      clearErr(id);
      mergeData({ [DATA_MAP[id]]: el.value });
      debouncedRender();
    });
  });
}

/* ── NAVIGATION ─────────────────────────── */
function bindNav() {
  document.getElementById('btnNext')?.addEventListener('click', goNext);
  document.getElementById('btnBack')?.addEventListener('click', goBack);
  document.getElementById('modalClose')?.addEventListener('click', () => {
    import('./ui.js').then(({ closeModal }) => closeModal());
  });
  document.getElementById('modalDownload')?.addEventListener('click', () => {
    import('./ui.js').then(({ closeModal }) => closeModal());
    import('./card.js').then(({ exportCard }) => setTimeout(exportCard, 250));
  });
  document.getElementById('btnExport')?.addEventListener('click', () => {
    import('./card.js').then(({ exportCard }) => exportCard());
  });
  document.getElementById('modalOverlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) {
      import('./ui.js').then(({ closeModal }) => closeModal());
    }
  });
}

function goNext() {
  const s = state.step;
  if (s < 3) {
    if (!validateStep(s)) {
      toast('Periksa isian kamu', 'err');
      return;
    }
    if (s === 2) buildConfirm();
    setStep(s + 1);
  } else {
    submit();
  }
}

function goBack() {
  if (state.step > 1) setStep(state.step - 1);
}

function setStep(n) {
  // hide current
  document.getElementById(`fstep${state.step}`)?.classList.remove('active');
  setState({ step: n });
  // show next
  document.getElementById(`fstep${n}`)?.classList.add('active');
  updateStepUI(n);
  document.getElementById('formSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── STEP UI ─────────────────────────────── */
function updateStepUI(n) {
  // Step indicators
  [1,2,3].forEach(i => {
    const el = document.querySelector(`[data-s="${i}"]`);
    if (!el) return;
    el.classList.remove('active','done');
    if (i === n) el.classList.add('active');
    if (i < n)  el.classList.add('done');
  });

  // Progress bar
  const fill = document.getElementById('sbFill');
  if (fill) fill.style.width = `${Math.round((n / 3) * 100)}%`;

  // Step counter text
  const txt = document.getElementById('fnavStep');
  if (txt) txt.textContent = `${n} / 3`;

  // Back button
  const back = document.getElementById('btnBack');
  if (back) back.style.visibility = n > 1 ? 'visible' : 'hidden';

  // Next button label
  const next = document.getElementById('btnNext');
  if (next) {
    const sp = next.querySelector('span');
    if (sp) sp.textContent = n === 3 ? 'Daftar Sekarang' : 'Lanjut';
  }
}

/* ── VALIDATION ─────────────────────────── */
function validateStep(n) {
  const fields = STEPS[n] || [];
  let ok = true;
  fields.forEach(({ id, errId, rules }) => {
    const el  = document.getElementById(id);
    const val = el ? el.value : '';
    const err = runValidators(val, rules);
    if (err) {
      showErr(id, errId, err);
      ok = false;
    } else {
      clearErrId(id, errId);
    }
  });
  return ok;
}

function showErr(inputId, errId, msg) {
  const el  = document.getElementById(inputId);
  const err = document.getElementById(errId);
  el?.classList.add('invalid');
  if (err) err.textContent = msg;
}
function clearErr(inputId) {
  const el = document.getElementById(inputId);
  el?.classList.remove('invalid');
  // clear matching error element
  const map = { fNama:'errNama', fUsername:'errUsername', fUmur:'errUmur', fAlasan:'errAlasan' };
  const errEl = document.getElementById(map[inputId]);
  if (errEl) errEl.textContent = '';
}
function clearErrId(inputId, errId) {
  document.getElementById(inputId)?.classList.remove('invalid');
  const e = document.getElementById(errId);
  if (e) e.textContent = '';
}

/* ── CONFIRM BOX ────────────────────────── */
function buildConfirm() {
  const box = document.getElementById('confirmBox');
  if (!box) return;
  const d = state.data;
  const rows = [
    ['Nama',            d.nama     || '–'],
    ['Username TikTok', d.username ? '@'+d.username : '–'],
    ['Umur',            d.umur ? d.umur+' tahun' : '–'],
    ['Alasan Join',     d.alasan   || '–'],
  ];
  box.innerHTML = `
    <div style="font-family:var(--fmono);font-size:9px;color:var(--cyan);letter-spacing:.22em;margin-bottom:12px">RINGKASAN DATA</div>
    <div class="cb-grid">
      ${rows.map(([k,v]) => `
        <div class="cb-row">
          <span class="cb-key">${k}</span>
          <span class="cb-val">${v}</span>
        </div>`).join('')}
    </div>`;
}

/* ── SUBMIT ──────────────────────────────── */
function submit() {
  // Validate agree
  const agree = document.getElementById('fAgree');
  if (!agree?.checked) {
    const e = document.getElementById('errAgree');
    if (e) e.textContent = 'Kamu harus menyetujui syarat & ketentuan';
    toast('Centang persetujuan terlebih dahulu', 'err');
    return;
  }
  document.getElementById('errAgree').textContent = '';

  const mid = generateMemberID();
  setState({ memberID: mid, submitted: true });
  mergeData({ memberID: mid });

  renderCard();

  const actions = document.getElementById('cardActions');
  if (actions) actions.style.display = 'flex';

  openModal(mid);
  toast('Pendaftaran berhasil! 🎉', 'ok', 5000);
}
