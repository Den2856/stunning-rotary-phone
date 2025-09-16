import axios from "axios";
import type { UICard } from "../wallet/CardShowcase";

const brandTag: Record<UICard["brand"], string> = {
  visa: "VISA",
  mastercard: "MC",
  amex: "AMEX",
  mir: "MIR",
  other: "CARD",
};

export default function PaymentMethodsCompact({
  cards,
  activeId,
  onSelect,
  onAdd,
  onChanged,
}: {
  cards: UICard[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onChanged: () => void;
}) {
  const remove = async (id: string) => {
    await axios.delete(`/api/wallet/cards/${id}`);
    onChanged();
  };

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold text-foreground-h">Payment Method</h3>
        <button
          onClick={onAdd}
          className="rounded-full bg-white/10 text-foreground-h px-3 py-1 text-xs hover:bg-white/15 transition"
        >
          ADD A NEW CARD
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-2 md:overflow-visible">
        {cards.map((c) => (
          <button
            key={c._id}
            onClick={() => onSelect(c._id)}
            className={`min-w-[260px] flex-1 md:min-w-0 md:flex-none flex items-center justify-between rounded-xl border p-3 text-left transition
              ${
                activeId === c._id
                  ? "border-[var(--accent,var(--positive,#34d399))] bg-white/[0.07]"
                  : "border-white/10 bg-white/[0.04] hover:bg-white/[0.06]"
              }`}
          >
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-white/10 text-foreground-h px-2 py-1 text-xs font-semibold">
                {brandTag[c.brand]}
              </span>
              <div className="text-sm text-foreground-h">
                •••• •••• •••• {c.last4}
                <div className="text-[11px] text-foreground-d/70">
                  EXP {String(c.expMonth).padStart(2, "0")}/{String(c.expYear).slice(-2)}
                </div>
              </div>
              {c.isDefault && (
                <span className="ml-2 rounded-full bg-[var(--positive,#34d399)]/20 px-2 py-0.5 text-[10px] text-[var(--positive,#34d399)]">
                  Default
                </span>
              )}
            </div>
            <span
              className="cursor-pointer text-foreground-h text-xs opacity-70 hover:opacity-100"
              onClick={(e) => {
                e.stopPropagation();
                remove(c._id);
              }}
            >
              remove
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
