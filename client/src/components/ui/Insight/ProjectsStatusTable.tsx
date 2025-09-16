import axios from "axios";
import { useEffect, useState } from "react";
import { MoreVertical } from "lucide-react";

type Project = {
  _id: string;
  company: string;
  logoUrl?: string;
  budget: number;
  completion: number;
  status: "working" | "done" | "canceled";
};

function formatBudget(v: number) {
  if (!v) return "Not set";
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v);
}
const statusChip: Record<Project["status"], { text: string; className: string }> = {
  working:  { text: "Working",  className: "bg-[var(--info,rgba(59,130,246,.15))] text-[var(--info-fg,#60a5fa)]" },
  done:     { text: "Done",     className: "bg-[var(--positive,#34d399)]/20 text-[var(--positive,#34d399)]" },
  canceled: { text: "Canceled", className: "bg-[var(--danger,#ef4444)]/20 text-[var(--danger,#ef4444)]" }
};

export default function ProjectsStatusTable() {
  const [rows, setRows] = useState<Project[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await axios.get<Project[]>("/api/dashboard/projects");
      setRows(data);
    })();
  }, []);

  if (!rows) {
    return <div className="h-[360px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />;
  }

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-semibold text-foreground-h">Projects</h3>
        <p className="text-xs text-[var(--positive,#34d399)]">30 done this month</p>
      </div>

      {/* ≥sm: таблица */}
      <div className="mt-4 hidden sm:block">
        <table className="w-full table-fixed border-separate border-spacing-y-3">
          <thead className="text-[11px] uppercase tracking-wide text-foreground-d/70">
            <tr>
              <th className="text-left">Companies</th>
              <th className="w-32 text-left">Budget</th>
              <th className="w-32 text-left">Status</th>
              <th className="w-56 text-left">Completion</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p._id}>
                <td className="rounded-l-xl border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <div className="flex items-center gap-3">
                    {p.logoUrl ? (
                      <img src={`ems/${p.logoUrl}`} className="h-6 w-6 rounded" alt="" />
                    ) : (
                      <div className="h-6 w-6 rounded bg-white/10" />
                    )}
                    <span className="text-sm text-foreground-h">{p.company}</span>
                  </div>
                </td>

                <td className="border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <span className="text-sm font-semibold text-foreground-h">{formatBudget(p.budget)}</span>
                </td>

                <td className="border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${statusChip[p.status].className}`}>
                    {statusChip[p.status].text}
                  </span>
                </td>

                <td className="border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground-h">{p.completion}%</span>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full bg-[var(--accent,var(--positive,#34d399))]" style={{ width: `${p.completion}%` }} />
                    </div>
                  </div>
                </td>

                <td className="rounded-r-xl border-b border-white/10 bg-white/[0.04] px-1 py-3 text-right">
                  <button className="inline-grid h-7 w-7 place-items-center rounded-md hover:bg-white/10">
                    <MoreVertical className="h-4 w-4 text-foreground-d/80" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-2 space-y-3 sm:hidden">
        {rows.map((p) => (
          <div key={p._id} className="rounded-xl bg-white/[0.04] p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {p.logoUrl ? (
                  <img src={`ems/${p.logoUrl}`} className="h-6 w-6 rounded" alt="" />
                ) : (
                  <div className="h-6 w-6 rounded bg-white/10" />
                )}
                <span className="text-sm font-medium text-foreground-h">{p.company}</span>
              </div>
              <button className="inline-grid h-7 w-7 place-items-center rounded-md hover:bg-white/10">
                <MoreVertical className="h-4 w-4 text-foreground-d/80" />
              </button>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <div className="text-foreground-d/80">
                <span className="block font-medium text-foreground-h">Budget</span>
                {formatBudget(p.budget)}
              </div>
              <div>
                <span className="block font-medium text-foreground-h">Status</span>
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 font-semibold ${statusChip[p.status].className}`}>
                  {statusChip[p.status].text}
                </span>
              </div>
            </div>

            <div className="mt-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-foreground-h">{p.completion}%</span>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full bg-[var(--accent,var(--positive,#34d399))]" style={{ width: `${p.completion}%` }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
