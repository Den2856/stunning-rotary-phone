import axios from "axios";
import { useEffect, useState } from "react";

type Author = {
  _id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  roleTitle: string;
  roleDept?: string;
  status: "online" | "offline";
  employedAt: string;
};

function formatShort(iso: string) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}/${mm}/${yy}`;
}

export default function AuthorsTable() {
  const [rows, setRows] = useState<Author[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await axios.get<Author[]>("/api/dashboard/authors");
      setRows(data);
    })();
  }, []);

  if (!rows) {
    return (
      <div className="h-[360px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />
    );
  }

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <h3 className="text-base font-semibold text-foreground-h">Authors Table</h3>

      <div className="mt-4 hidden sm:block">
        <table className="w-full table-fixed border-separate border-spacing-y-3">
          <thead className="text-[11px] uppercase tracking-wide text-foreground-d/70">
            <tr>
              <th className="text-left">Author</th>
              <th className="text-left">Function</th>
              <th className="w-28 text-left">Status</th>
              <th className="w-28 text-left">Employed</th>
              <th className="w-16"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a._id}>
                <td className="rounded-l-xl border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <div className="flex items-center gap-3">
                    {a.avatarUrl ? (
                      <img src={`avatars/${a.avatarUrl}`} alt="" className="h-8 w-8 rounded-full object-cover" />
                    ) : (
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-sm text-foreground-h">
                        {a.name[0]}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground-h">{a.name}</p>
                      <p className="truncate text-xs text-foreground-d/80">{a.email}</p>
                    </div>
                  </div>
                </td>

                <td className="border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground-h">{a.roleTitle}</p>
                    {a.roleDept && (
                      <p className="truncate text-xs text-foreground-d/80">{a.roleDept}</p>
                    )}
                  </div>
                </td>

                <td className="border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                      a.status === "online"
                        ? "bg-[var(--positive,#34d399)]/20 text-[var(--positive,#34d399)]"
                        : "bg-white/10 text-foreground-d/80"
                    }`}
                  >
                    {a.status === "online" ? "Online" : "Offline"}
                  </span>
                </td>

                <td className="border-b border-white/10 bg-white/[0.04] px-3 py-3">
                  <span className="text-sm text-foreground-h">
                    {formatShort(a.employedAt)}
                  </span>
                </td>

                <td className="rounded-r-xl border-b border-white/10 bg-white/[0.04] px-3 py-3 text-right">
                  <button className="text-sm font-medium text-[var(--accent,var(--positive,#34d399))] hover:underline">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-2 space-y-3 sm:hidden">
        {rows.map((a) => (
          <div key={a._id} className="rounded-xl bg-white/[0.04] p-3">
            <div className="flex items-center gap-3">
              {a.avatarUrl ? (
                <img src={a.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <div className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-sm text-foreground-h">
                  {a.name[0]}
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground-h">{a.name}</p>
                <p className="truncate text-xs text-foreground-d/80">{a.email}</p>
              </div>
              <span
                className={`ml-auto inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                  a.status === "online"
                    ? "bg-[var(--positive,#34d399)]/20 text-[var(--positive,#34d399)]"
                    : "bg-white/10 text-foreground-d/80"
                }`}
              >
                {a.status === "online" ? "Online" : "Offline"}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <div className="text-foreground-d/80">
                <span className="font-medium text-foreground-h">{a.roleTitle}</span>
                {a.roleDept && <span className="ml-1">• {a.roleDept}</span>}
              </div>
              <span className="text-foreground-d/70">{formatShort(a.employedAt)}</span>
            </div>

            <div className="mt-2 text-right">
              <button className="text-sm font-medium text-[var(--accent,var(--positive,#34d399))] hover:underline">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
