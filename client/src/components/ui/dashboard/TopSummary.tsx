import { useEffect, useState, type JSX } from "react";
import axios from "axios";
import {
  WalletIcon,
  GlobeAltIcon,
  DocumentDuplicateIcon,
  ShoppingCartIcon,
} from "@heroicons/react/24/outline";

type Stat = {
  _id: string;
  key: "money_today" | "users_today" | "clients_new" | "sales_total";
  label: string;
  value: number;
  currency?: string;
  deltaPct: number;
  order: number;
  icon: string;
};

const iconMap: Record<string, JSX.Element> = {
  wallet: <WalletIcon className="h-5 w-5" />,
  globe: <GlobeAltIcon className="h-5 w-5" />,
  doc: <DocumentDuplicateIcon className="h-5 w-5" />,
  cart: <ShoppingCartIcon className="h-5 w-5" />,
  default: <WalletIcon className="h-5 w-5" />,
};

function formatValue(v: number, currency?: string) {
  if (currency) {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency === "$" ? "USD" : currency,
      currencyDisplay: "symbol",
      maximumFractionDigits: 0,
    }).format(v);
  }
  return new Intl.NumberFormat().format(v);
}

export default function TopSummary() {
  const [items, setItems] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const { data } = await axios.get<Stat[]>("/api/dashboard/summary");
      setItems(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const skeleton = (
    <div className="mt-4 px-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4 shadow-sm animate-pulse"
        >
          <div className="flex items-center justify-between">
            <div className="h-4 w-28 rounded bg-white/10" />
            <div className="h-9 w-9 rounded-xl bg-white/10" />
          </div>
          <div className="mt-3 h-7 w-24 rounded bg-white/10" />
          <div className="mt-1 h-3 w-16 rounded bg-white/10" />
        </div>
      ))}
    </div>
  );

  if (loading) return skeleton;

  return (
    <div className="mt-4 px-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((it) => {
        const positive = it.deltaPct >= 0;
        return (
          <div
            key={it._id}
            className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wide text-foreground-d/70">
                  {it.label}
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-xl font-semibold text-foreground-h">
                    {formatValue(it.value, it.currency)}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      positive ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {positive ? "+" : ""}
                    {Math.round(it.deltaPct * 100)}%
                  </span>
                </div>
              </div>
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-foreground-l">
                {iconMap[it.icon] ?? iconMap.default}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
