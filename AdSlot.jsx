import { useEffect, useState } from "react";
import { ADS, adConfigured } from "@/lib/ads";

const CONSENT_KEY = "studenttools:consent";

/**
 * Responsive AdSense container.
 *
 * Renders nothing at all until ads are configured (see src/lib/ads.js) AND the
 * visitor has accepted advertising cookies. Placements sit between sections,
 * never next to inputs, buttons or results.
 */
export default function AdSlot({ id, className = "", label = "Advertisement" }) {
  const [allowed, setAllowed] = useState(false);
  const live = adConfigured(id);

  useEffect(() => {
    if (!live) return;
    try {
      const stored = window.localStorage.getItem(CONSENT_KEY);
      const consent = stored ? JSON.parse(stored) : null;
      setAllowed(Boolean(consent?.ads));
    } catch {
      setAllowed(false);
    }
  }, [live]);

  useEffect(() => {
    if (!live || !allowed) return;
    const scriptId = "adsbygoogle-loader";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS.client}`;
      document.body.appendChild(script);
    }
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* script still loading */
    }
  }, [live, allowed]);

  if (!live || !allowed) return null;

  return (
    <div className={`no-print mx-auto w-full max-w-3xl px-4 py-6 ${className}`} aria-label={label}>
      <p className="mb-1.5 text-center text-[10.5px] uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={ADS.client}
        data-ad-slot={ADS.slots[id]}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}