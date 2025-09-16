import axios from "axios";
import { useEffect, useMemo, useState } from "react";

type Tx = {
  _id: string;
  title: string;
  date: string;
  amount: number;
  status?: "pending" | "done";
  icon?: string;
};

const fmtMoney = (n: number) =>
  `${n >= 0 ? "+" : "−"}${new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    Math.abs(n)
  )}`;

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString(undefined, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

function groupLabel(d: Date) {
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfThat = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.round((+startOfToday - +startOfThat) / 86400000);
  if (diffDays === 0) return "NEWEST";
  if (diffDays === 1) return "YESTERDAY";
  return `${startOfThat.toLocaleDateString(undefined, { day: "2-digit", month: "long", year: "numeric" })}`;
}

export default function TransactionsCard() {
  const [rows, setRows] = useState<Tx[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await axios.get<Tx[]>("/api/transactions");
      setRows(data);
    })();
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<string, Tx[]>();
    (rows ?? []).forEach((t) => {
      const label = groupLabel(new Date(t.date));
      if (!map.has(label)) map.set(label, []);
      map.get(label)!.push(t);
    });
    return Array.from(map.entries());
  }, [rows]);

  if (!rows) {
    return <div className="h-[360px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />;
  }

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground-h">Your Transactions</h3>
        <button className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-foreground-h hover:bg-white/10">23-30 March 2020</button>
      </div>

      <div className="space-y-4">
        {grouped.map(([label, items]) => (
          <div key={label}>
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-foreground-d/70">{label}</div>
            <ul className="space-y-3">
              {items.map((t) => (
                <li key={t._id} className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid h-6 w-6 place-items-center rounded-full border text-[10px] ${
                        t.amount >= 0
                          ? "border-emerald-400/40 text-emerald-300"
                          : "border-rose-400/40 text-rose-300"
                      }`}
                    >
                      {t.amount >= 0 ? "↑" : "↓"}
                    </span>
                    <div className="leading-[1.15]">
                      <div className="text-sm font-medium text-foreground-h">{t.title}</div>
                      <div className="text-[11px] text-foreground-d/70">{fmtDate(t.date)}</div>
                    </div>
                  </div>

                  <div className="ml-3 shrink-0 text-sm font-semibold">
                    <span className={t.amount >= 0 ? "text-emerald-400" : "text-rose-400"}>{fmtMoney(t.amount)}</span>
                    {t.status === "pending" && <span className="ml-2 text-[11px] text-foreground-d/70">Pending</span>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
