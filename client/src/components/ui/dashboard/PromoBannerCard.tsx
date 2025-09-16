import { ChevronRight } from "lucide-react";
import type { Promo } from "../dashboard/PromosRow";

export default function PromoBannerCard({ item }: { item: Promo }) {
  return (
    <article className="relative h-full overflow-hidden rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))]">
      {item.imageUrl && (
        <img
          src={`promo/${item.imageUrl}`}
          alt={item.title}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 flex h-full flex-col justify-end p-5">
        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
        {item.subtitle && (
          <p className="mt-1 text-sm text-white/80 line-clamp-2">{item.subtitle}</p>
        )}
        {item.ctaHref && (
          <a href={item.ctaHref} className="mt-3 inline-flex items-center gap-2 text-sm text-white/90 hover:underline">
            {item.ctaLabel ?? "Read more"} <ChevronRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}
