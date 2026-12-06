import { ChevronDown } from "lucide-react";

export default function FaqList({ items, className = "" }) {
  if (!items || items.length === 0) return null;
  return (
    <div className={`divide-y divide-brand-line overflow-hidden rounded-2xl border border-brand-line bg-white ${className}`}>
      {items.map((item, index) => (
        <details key={index} className="group px-5 py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-brand-navy marker:hidden [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
          </summary>
          <p className="pb-4 pr-8 text-[14.5px] leading-relaxed text-brand-slate">{item.a}</p>
        </details>
      ))}
    </div>
  );
}