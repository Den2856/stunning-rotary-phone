import axios from "axios";
import { useEffect, useState } from "react";

type Project = {
  _id: string;
  company: string;
  logoUrl?: string;
  members: string[];
  budget: number;
  completion: number;
};

export default function ProjectsTable() {
  const [rows, setRows] = useState<Project[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await axios.get<Project[]>("/api/dashboard/projects");
      setRows(data);
    })();
  }, []);

  if (!rows) {
    return (
      <div className="h-[320px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />
    );
  }

  const displayRows = rows.slice(0, 2);

  return (
    
    <section className="h-full rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4 flex flex-col">
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-semibold text-foreground-h">Projects</h3>
        <p className="text-xs text-[var(--positive,#34d399)]">30 done this month</p>
      </div>

      <div className="mt-4 hidden sm:block flex-1">
        <table className="h-full w-full table-fixed border-separate border-spacing-y-3">
          <thead className="text-[11px] uppercase tracking-wide text-foreground-d/70">
            <tr>
              <th className="text-left">Companies</th>
              <th className="w-40 text-left">Members</th>
              <th className="w-28 text-left">Budget</th>
              <th className="w-40 text-left">Completion</th>
            </tr>
          </thead>
          <tbody>
            {displayRows.map((p) => (
              <tr key={p._id} className="rounded-xl">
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
                  <div className="flex -space-x-2">
                    {p.members.slice(0, 5).map((m, i) => (
                      <img
                        key={i}
                        src={`avatars/${m}`}
                        className="h-7 w-7 rounded-full border border-black/20"
                        alt=""
                      />
                    ))}
                    {p.members.length > 5 && (
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-black/20 bg-white/10 text-xs text-foreground-h">
                        +{p.members.length - 5}
                      </span>
                    )}
                  </div>
                </td>

                <td className="border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <span className="text-sm font-semibold text-foreground-h">
                    {new Intl.NumberFormat(undefined, {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 0,
                    }).format(p.budget)}
                  </span>
                </td>

                <td className="rounded-r-xl border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground-h">
                      {p.completion}%
                    </span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full bg-[var(--accent,var(--positive,#34d399))]"
                        style={{ width: `${p.completion}%` }}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-2 space-y-3 sm:hidden">
        {displayRows.map((p) => (
          <div key={p._id} className="rounded-xl bg-white/[0.04] p-3">
            <div className="flex items-center gap-3">
              {p.logoUrl ? (
                <img src={`ems/${p.logoUrl}`} className="h-6 w-6 rounded" alt="" />
              ) : (
                <div className="h-6 w-6 rounded bg-white/10" />
              )}
              <span className="text-sm font-medium text-foreground-h">
                {p.company}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-foreground-d/80">
                {new Intl.NumberFormat(undefined, {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                }).format(p.budget)}
              </span>
              <span className="text-xs text-foreground-d/80">
                {p.completion}%
              </span>
            </div>

            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-[var(--accent,var(--positive,#34d399))]"
                style={{ width: `${p.completion}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
