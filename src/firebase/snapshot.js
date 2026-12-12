// Prerender zamanı Firestore-dan gələn məlumat səhifəyə JSON kimi yazılır.
// Brauzerdə komponentlər ilk render-i həmin məlumatla edir, beləliklə React
// hazır HTML-i dəyişmədən "hydrate" edir (hydration xətası və səhifənin yenidən çəkilməsi olmur).
const SCRIPT_ID = '__netra_data';

const isPrerender = () => typeof window !== 'undefined' && window.__PRERENDER_INJECTED !== undefined;

let store = null;
const readStore = () => {
  if (store) return store;
  store = {};
  if (typeof document === 'undefined' || isPrerender()) return store;
  try {
    const el = document.getElementById(SCRIPT_ID);
    if (el) store = JSON.parse(el.textContent) || {};
  } catch {
    store = {};
  }
  return store;
};

/** Prerender olunmuş səhifədə bu açar üçün yazılmış məlumat (yoxdursa undefined). */
export const getSnapshot = (key) => readStore()[key];

/** Yalnız prerender zamanı: məlumatı səhifəyə yazır ki, brauzer eyni məlumatla başlasın. */
export const saveSnapshot = (key, value) => {
  if (!isPrerender()) return;
  const data = readStore();
  data[key] = value;
  let el = document.getElementById(SCRIPT_ID);
  if (!el) {
    el = document.createElement('script');
    el.id = SCRIPT_ID;
    el.type = 'application/json';
    document.body.appendChild(el);
  }
  el.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
};

/** Oxuma funksiyasının nəticəsini prerender zamanı səhifəyə yazır. */
export const snapshotted = (key, fn, trim = (v) => v) => async (...args) => {
  const result = await fn(...args);
  saveSnapshot(key, trim(result));
  return result;
};
