import axios from "axios";
import { useEffect, useState, type JSX } from "react";
import { TrendingUp, FileDigit, Server, RotateCcw } from "lucide-react";

type Order = {
  _id: string;
  amount: number;
  title: string;
  createdAt: string;
  icon?: "up" | "new" | "server" | "refund";
  accent?: string;
};

const iconMap: Record<NonNullable<Order["icon"]>, JSX.Element> = {
  up: <TrendingUp className="h-4 w-4" />,
  new: <FileDigit className="h-4 w-4" />,
  server: <Server className="h-4 w-4" />,
  refund: <RotateCcw className="h-4 w-4" />,
};

const accentMap: Record<NonNullable<Order["icon"]>, string> = {
  up: "var(--positive,#34d399)",
  new: "var(--accent,#60a5fa)",
  server: "var(--warning,#f59e0b)",
  refund: "var(--danger,#ef4444)",
};

function fmtDateTime(iso: string) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const MON = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][d.getMonth()];
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  return `${dd} ${MON} ${h}:${m} ${ampm}`;
}

export default function OrdersOverview() {
  const [rows, setRows] = useState<Order[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await axios.get<Order[]>("/api/dashboard/orders");
      setRows(data);
    })();
  }, []);

  if (!rows) {
    return (
      <div className="h-[320px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />
    );
  }

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-5">
      <h3 className="text-base font-semibold text-foreground-h">Orders overview</h3>
      <p className="text-xs text-[var(--positive,#34d399)]">+30% this month</p>

      <ol className="relative mt-5 space-y-5 pl-6">
        <span className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-white/15" />

        {rows.map((o) => {
          const when = fmtDateTime(o.createdAt);
          const accent = o.accent ?? accentMap[o.icon ?? "new"];
          const Icon = iconMap[o.icon ?? "new"];
          return (
            <li key={o._id} className="relative">
              <span
                className="absolute left-1.5 top-2.5 h-2.5 w-2.5 rounded-full"
                style={{ background: accent }}
              />
              <div className="flex items-start gap-3">
                <div
                  className="grid h-7 w-7 place-items-center rounded-md text-white"
                  style={{ background: accent }}
                >
                  {Icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground-h">
                    {o.amount > 0 && (
                      <span className="mr-1 font-semibold">
                        {new Intl.NumberFormat(undefined, {
                          style: "currency",
                          currency: "USD",
                          maximumFractionDigits: 0,
                        }).format(o.amount)}
                      </span>
                    )}
                    {o.title}
                  </p>
                  <p className="mt-1 text-[11px] font-medium tracking-wide text-foreground-d/70">
                    {when}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
