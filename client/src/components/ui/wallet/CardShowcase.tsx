
export type UICard = {
  _id: string;
  holder: string;
  brand: "visa" | "mastercard" | "mir" | "amex" | "other";
  network: string;
  last4: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
};

const brandGrad: Record<UICard["brand"], { from: string; to: string }> = {
  visa: { from: "#0b1221", to: "#0ea5e9" },
  mastercard: { from: "#0b1221", to: "#ef4444" },
  amex: { from: "#0b1221", to: "#22d3ee" },
  mir: { from: "#0b1221", to: "#10b981" },
  other: { from: "#0b1221", to: "#475569" },
};

const pad2 = (n: number) => String(n).padStart(2, "0");
const yy   = (y: number) => String(y).slice(-2);

export default function CardShowcase({
  card,
  onAdd,
}: {
  card: UICard | null;
  onAdd: () => void;
}) {
  const grad = brandGrad[card?.brand ?? "other"];
  const masked = card ? `••••  ••••  ••••  ${card.last4}` : "No card";
  const exp    = card ? `${pad2(card.expMonth)}/${yy(card.expYear)}` : "—/—";

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-outline-default/20 p-5 text-white"
      style={{
        background:
          `radial-gradient(120% 120% at 10% 0%, ${grad.to}22 0%, transparent 50%), linear-gradient(135deg, ${grad.from} 0%, ${grad.to} 100%)`,
      }}
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold opacity-90">Purity UI</div>
          <button
            onClick={onAdd}
            className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs backdrop-blur hover:bg-white/10 transition"
          >
            Add card
          </button>
        </div>

        <div className="mt-8 font-mono text-[22px] tracking-[0.28em]">{masked}</div>

        <div className="mt-6 flex flex-wrap items-center gap-6 text-xs">
          <div>
            <div className="opacity-70">CARD HOLDER</div>
            <div className="text-base font-medium">{card?.holder ?? "—"}</div>
          </div>
          <div>
            <div className="opacity-70">VALID THRU</div>
            <div className="text-base font-medium">{exp}</div>
          </div>
          <div>
            <div className="opacity-70">NETWORK</div>
            <div className="text-base font-medium">{card?.network ?? "—"}</div>
          </div>
          {card?.isDefault && (
            <span className="rounded-full bg-[var(--positive,#34d399)]/25 px-2 py-0.5 text-[10px] font-semibold text-[var(--positive,#34d399)]">
              Default
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
