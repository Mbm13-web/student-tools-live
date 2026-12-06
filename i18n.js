import UI from "@/content/ui";

export const LANGS = ["en", "es", "de", "fr"];

export const LANG_META = [
  { code: "en", label: "English", short: "EN" },
  { code: "es", label: "Español", short: "ES" },
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "fr", label: "Français", short: "FR" },
];

export const LOCALES = { en: "en-US", es: "es-ES", de: "de-DE", fr: "fr-FR" };

export function isLang(value) {
  return LANGS.includes(value);
}

/** Two-level deep merge so a partially translated language still renders. */
export function dict(lang) {
  const base = UI.en;
  const over = UI[lang] || {};
  const out = {};
  for (const key of Object.keys(base)) {
    const baseValue = base[key];
    const overValue = over[key];
    if (baseValue && typeof baseValue === "object" && !Array.isArray(baseValue)) {
      out[key] = { ...baseValue, ...(overValue || {}) };
    } else {
      out[key] = overValue === undefined ? baseValue : overValue;
    }
  }
  return out;
}

export function langPath(lang, path = "/") {
  const clean = path === "/" ? "" : path;
  return lang === "en" ? clean || "/" : `/${lang}${clean}`;
}

/** Splits "/es/gpa-calculator" into { lang: "es", base: "/gpa-calculator" }. */
export function splitLang(pathname = "/") {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length && isLang(segments[0])) {
    return { lang: segments[0], base: "/" + segments.slice(1).join("/") };
  }
  return { lang: "en", base: pathname || "/" };
}

export function formatNumber(value, lang = "en", maxFractionDigits = 2) {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return "—";
  try {
    return new Intl.NumberFormat(LOCALES[lang] || "en-US", {
      maximumFractionDigits: maxFractionDigits,
      minimumFractionDigits: 0,
    }).format(number);
  } catch {
    return String(Math.round(number * 100) / 100);
  }
}

/** Fixed number of decimals, localized — used for GPA style values. */
export function formatFixed(value, lang = "en", digits = 2) {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return "—";
  try {
    return new Intl.NumberFormat(LOCALES[lang] || "en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(number);
  } catch {
    return number.toFixed(digits);
  }
}

/** Accepts "87,5" as well as "87.5" so localized keyboards always work. */
export function parseNumber(input) {
  if (input === null || input === undefined) return NaN;
  const raw = String(input).trim().replace(/\s/g, "").replace(/,/g, ".");
  if (raw === "") return NaN;
  const value = Number(raw);
  return Number.isFinite(value) ? value : NaN;
}