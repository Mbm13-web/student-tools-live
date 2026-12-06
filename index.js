import { TOOL_MAP } from "@/lib/tools";
import enTools from "./tools.en";
import enPages from "./pages.en";
import esTools from "./tools.es";
import deTools from "./tools.de";
import frTools from "./tools.fr";
import i18nPages from "./pages.i18n";

// Every language registers its tool content and page content here.
// Anything missing falls back to English so a page never renders empty.
const PAGES = {
  en: { tools: enTools, ...enPages },
  es: { tools: esTools, ...i18nPages.es },
  de: { tools: deTools, ...i18nPages.de },
  fr: { tools: frTools, ...i18nPages.fr },
};

export function toolLabel(lang, tool) {
  const localized = PAGES[lang]?.tools?.[tool.slug];
  return {
    name: localized?.name || tool.name,
    short: localized?.short || tool.short,
  };
}

export function labelForSlug(lang, slug) {
  const tool = TOOL_MAP[slug];
  if (!tool) return { name: slug, short: "" };
  return toolLabel(lang, tool);
}

export function toolContent(lang, slug) {
  const tool = TOOL_MAP[slug] || {};
  const localized = PAGES[lang]?.tools?.[slug] || {};
  const english = PAGES.en?.tools?.[slug] || {};
  const base = { ...english, ...localized };
  return {
    name: base.name || tool.name || "",
    short: base.short || tool.short || "",
    title: base.title || `${tool.name} — Free Online Calculator`,
    description: base.description || tool.short || "",
    h1: base.h1 || tool.name || "",
    lede: base.lede || tool.short || "",
    steps: base.steps || [],
    sections: base.sections || [],
    formula: base.formula || null,
    example: base.example || null,
    faqs: base.faqs || [],
    labels: base.labels || {},
  };
}

export function guideList(lang) {
  const localized = PAGES[lang]?.guides;
  if (Array.isArray(localized) && localized.length) return localized;
  return PAGES.en?.guides || [];
}

export function guideContent(lang, slug) {
  const list = guideList(lang);
  const found = list.find((guide) => guide.slug === slug);
  if (found) return found;
  const english = (PAGES.en?.guides || []).find((guide) => guide.slug === slug);
  return english || null;
}

export function pageContent(lang, key) {
  return PAGES[lang]?.[key] || PAGES.en?.[key] || null;
}

export function registerPages(lang, pages) {
  PAGES[lang] = pages;
}