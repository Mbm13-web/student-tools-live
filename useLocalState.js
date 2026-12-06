import { useCallback, useEffect, useState } from "react";

const EVENT = "studenttools:local";

/**
 * State persisted in localStorage. The first render always uses `initial`
 * so server and client markup match; the stored value loads after mount.
 */
export function useLocalState(key, initial) {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw));
    } catch {
      /* ignore unreadable storage */
    }
  }, [key]);

  const update = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
          window.dispatchEvent(new CustomEvent(EVENT, { detail: { key } }));
        } catch {
          /* storage full or blocked */
        }
        return resolved;
      });
    },
    [key]
  );

  useEffect(() => {
    const handler = (event) => {
      if (event.detail?.key !== key) return;
      try {
        const raw = window.localStorage.getItem(key);
        setValue(raw === null ? initial : JSON.parse(raw));
      } catch {
        /* ignore */
      }
    };
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
  }, [key]);

  return [value, update];
}

export function useFavorites() {
  const [ids, setIds] = useLocalState("studenttools:favorites", []);
  const favorites = Array.isArray(ids) ? ids : [];
  const isFavorite = (slug) => favorites.includes(slug);
  const toggle = (slug) =>
    setIds((prev) => {
      const list = Array.isArray(prev) ? prev : [];
      return list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug];
    });
  return { favorites, isFavorite, toggle };
}

export function useRecent() {
  const [items, setItems] = useLocalState("studenttools:recent", []);
  const recent = Array.isArray(items) ? items : [];
  const addRecent = (entry) =>
    setItems((prev) => {
      const list = Array.isArray(prev) ? prev : [];
      const next = [{ ...entry, at: Date.now() }, ...list.filter((item) => item.slug !== entry.slug)];
      return next.slice(0, 6);
    });
  const clearRecent = () => setIdsSafe(setItems, []);
  return { recent, addRecent, clearRecent };
}

function setIdsSafe(setter, value) {
  setter(value);
}