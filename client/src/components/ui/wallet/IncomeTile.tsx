type Props = { title: string; subtitle?: string; amount: number; icon?: React.ReactNode };

export default function IncomeTile({ title, subtitle, amount, icon }: Props) {
  return (
    <div className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10">{icon ?? "💳"}</div>
        <div>
          <p className="text-sm font-semibold text-foreground-h">{title}</p>
          {subtitle && <p className="text-xs text-foreground-d/80">{subtitle}</p>}
        </div>
      </div>
      <p className="mt-3 text-lg font-semibold text-foreground-h">
        {amount >= 0 ? "+" : "-"}{new Intl.NumberFormat(undefined,{style:"currency",currency:"USD"}).format(Math.abs(amount))}
      </p>
    </div>
  );
}
