import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Cookie, X } from "lucide-react";
import { dict, langPath } from "@/lib/i18n";

export const CONSENT_KEY = "studenttools:consent";
export const CONSENT_EVENT = "studenttools:consent";
export const CONSENT_OPEN = "studenttools:consent:open";

export function readConsent() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Reports the visitor's choice to Google Consent Mode v2. */
function pushConsent(adsGranted) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };
  const ads = adsGranted ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: "denied",
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  });
}

export default function ConsentBanner({ lang }) {
  const d = dict(lang);
  const t = d.consent || {};
  const [visible, setVisible] = useState(false);
  const [ads, setAds] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    if (saved) {
      setAds(Boolean(saved.ads));
      pushConsent(Boolean(saved.ads));
    } else {
      setVisible(true);
    }
    const reopen = () => {
      const current = readConsent();
      setAds(Boolean(current?.ads));
      setVisible(true);
    };
    window.addEventListener(CONSENT_OPEN, reopen);
    return () => window.removeEventListener(CONSENT_OPEN, reopen);
  }, []);

  const save = (granted) => {
    const choice = { ads: granted, necessary: true, ts: Date.now() };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
    } catch {
      /* storage blocked */
    }
    pushConsent(granted);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
    setAds(granted);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[9999] px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-3xl rounded-2xl border border-brand-line bg-white p-5 shadow-lift">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-mist text-brand-navy">
            <Cookie className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[14.5px] font-semibold text-brand-navy">{t.title || "Cookies and ads"}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-brand-slate">
              {t.text ||
                "We store your saved tools and plans on this device. If advertising is enabled, Google may set advertising cookies to show and measure ads. You choose whether that is allowed."}{" "}
              <Link to={langPath(lang, "/cookies")} className="font-medium text-brand-iris hover:underline">
                {t.policy || "Cookie Policy"}
              </Link>
            </p>

            <label className="mt-3 flex cursor-pointer items-start gap-2.5 rounded-xl bg-brand-sky/70 p-3">
              <input
                type="checkbox"
                checked={ads}
                onChange={(event) => setAds(event.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#6366f1]"
              />
              <span className="text-[12.5px] leading-relaxed text-brand-slate">
                <span className="font-semibold text-brand-navy">{t.advertising || "Advertising cookies"}</span>
                <span className="block">{t.advertisingText || "Used by Google to select and measure ads. Off by default."}</span>
              </span>
            </label>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <button type="button" onClick={() => save(true)} className="btn-primary flex-1 py-2.5 text-[13.5px]">
                {t.accept || "Accept all"}
              </button>
              <button type="button" onClick={() => save(false)} className="btn-quiet flex-1 py-2.5 text-[13.5px]">
                {t.decline || "Decline"}
              </button>
            </div>
            <p className="mt-2 text-[11.5px] text-slate-400">
              {t.note || "Necessary storage is always on so the calculators keep working. You can change this later."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => save(false)}
            aria-label={d.common.close}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-brand-mist hover:text-brand-navy"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}