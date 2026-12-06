const KEY = "studenttools:recent";
const EVENT = "studenttools:local";

/** Stores the latest result per tool so the homepage can offer a quick return. */
export function pushRecent(slug, value) {
  if (typeof window === "undefined" || !slug || !value) return;
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    const next = [{ slug, value, at: Date.now() }, ...(Array.isArray(list) ? list : []).filter((item) => item.slug !== slug)];
    window.localStorage.setItem(KEY, JSON.stringify(next.slice(0, 6)));
    window.dispatchEvent(new CustomEvent(EVENT, { detail: { key: KEY } }));
  } catch {
    /* storage unavailable */
  }
}