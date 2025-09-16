import { Link } from "react-router-dom";
import type { Promo } from "../dashboard/PromosRow";

export default function PromoCombinedCard({ text, brand }: { text?: Promo; brand?: Promo }) {
  return (
    <article className="h-full overflow-hidden rounded-2xl border border-outline-default/20">
      <div className="grid h-full min-h-[240px] grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 flex h-full flex-col justify-between p-5 bg-[var(--card,rgba(255,255,255,0.06))]">
          <header className="space-y-1">
            <p className="text-[11px] uppercase tracking-wide text-foreground-d/70">
              Built by developers
            </p>
            <h3 className="text-lg font-semibold text-foreground-h">
              {text?.title ?? "Purity UI Dashboard"}
            </h3>
            {text?.subtitle && (
              <p className="text-sm text-foreground-d/80 whitespace-pre-line">{text.subtitle}</p>
            )}
          </header>

          {(text?.ctaHref || text?.ctaLabel) && (
            <Link
              to={text?.ctaHref ?? "#"}
              className="mt-3 inline-flex items-center gap-2 text-sm text-foreground-h hover:underline"
            >
              {text?.ctaLabel ?? "Read more"}
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          )}
        </div>

        <div className="md:col-span-7 h-full">
          {brand?.imageUrl ? (
            <img
              src={brand.imageUrl}
              alt={brand.title}
              className="block h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[var(--card,rgba(255,255,255,0.06))]">
              <span className="text-xl font-semibold text-foreground-h">
                {brand?.title ?? "chakra"}
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
