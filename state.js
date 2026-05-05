// ═══════════════════════════════════════════
// TEA COMMUNITY V15 — STATE.JS
// Single source of truth
// ═══════════════════════════════════════════

export const state = {
  step:      1,
  data:      {},
  memberID:  null,
  submitted: false,
  introComplete: false
};

/** Subscribers notified on any mutation */
const _subs = new Set();

export function subscribe(fn) {
  _subs.add(fn);
  return () => _subs.delete(fn);
}

function _notify(key) {
  _subs.forEach(fn => fn(key, state));
}

/**
 * Mutate state and notify subscribers.
 * Usage: setState({ step: 2 })  OR  setState('data', { name: 'Cahy' })
 */
export function setState(keyOrObj, value) {
  if (typeof keyOrObj === 'object') {
    Object.assign(state, keyOrObj);
    Object.keys(keyOrObj).forEach(k => _notify(k));
  } else {
    if (typeof state[keyOrObj] === 'object' && !Array.isArray(state[keyOrObj]) && typeof value === 'object') {
      Object.assign(state[keyOrObj], value);
    } else {
      state[keyOrObj] = value;
    }
    _notify(keyOrObj);
  }
}

/**
 * Merge partial data into state.data
 */
export function mergeData(partial) {
  Object.assign(state.data, partial);
  _notify('data');
}
