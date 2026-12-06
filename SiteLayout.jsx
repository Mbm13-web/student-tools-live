import { useLocation } from "@tanstack/react-router";
import { dict as buildDict } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function SiteLayout({ lang = "en", children }) {
  const dict = buildDict(lang);
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader lang={lang} dict={dict} pathname={location.pathname} />
      <main className="flex-1">{children}</main>
      <SiteFooter lang={lang} dict={dict} />
    </div>
  );
}