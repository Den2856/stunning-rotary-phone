import { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer, AreaChart, Area, Line, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

type Pt = { month: string; current: number; baseline: number; };
type Sales = { title: string; note: string; points: Pt[]; };

export default function SalesOverviewCard() {
  const [data, setData] = useState<Sales | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await axios.get<Sales>("/api/dashboard/sales");
      setData(data);
    })();
  }, []);

  if (!data) {
    return <div className="h-[320px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />;
  }

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <h3 className="text-base font-semibold text-foreground-h">{data.title}</h3>
      <p className="text-sm text-[var(--positive,#34d399)]">{data.note}</p>

      <div className="mt-2 h-[260px] w-full text-[var(--chart-stroke,var(--grad-to,#6E56CF))]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.points} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
            <defs>
              <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity={0.35}/>
                <stop offset="100%" stopColor="currentColor" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeOpacity={0.15} />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "rgba(0,0,0,0.6)", border: "none", borderRadius: 8, color: "#fff" }} />
            <Area
              type="monotone"
              dataKey="current"
              stroke="currentColor"
              fill="url(#salesFill)"
              strokeWidth={2}
            />
            <Line type="monotone" dataKey="baseline" stroke="currentColor" strokeOpacity={0.82} dot={false}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
