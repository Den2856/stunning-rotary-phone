import axios from "axios";
import { useEffect, useState } from "react";

type Invoice = { _id: string; code: string; date: string; amount: number; pdfUrl?: string };

export default function InvoicesCard() {
  const [rows, setRows] = useState<Invoice[] | null>(null);
  useEffect(() => { (async () => {
    const { data } = await axios.get<Invoice[]>("/api/wallet/invoices"); setRows(data);
  })(); }, []);
  if (!rows) return <div className="h-[320px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />;

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined,{ month:"long", day:"2-digit", year:"numeric" });

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-foreground-h">Invoices</h3>
        <button className="rounded-full border border-white/15 px-3 py-1 text-xs text-foreground-h">VIEW ALL</button>
      </div>
      <ul className="mt-4 space-y-4">
        {rows.map(r => (
          <li key={r._id} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground-h">{fmt(r.date)}</p>
              <p className="text-[11px] text-foreground-d/70">{r.code}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-foreground-h">
                {new Intl.NumberFormat(undefined,{style:"currency",currency:"USD"}).format(r.amount)}
              </span>
              {r.pdfUrl && <a href={r.pdfUrl} className="text-xs underline">PDF</a>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
