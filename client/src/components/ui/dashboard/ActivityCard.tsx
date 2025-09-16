import { useEffect, useState, type JSX } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  YAxis,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Users, MousePointerClick, ShoppingBag, Package } from "lucide-react";

type TinyStat = {
  key: "users" | "clicks" | "sales" | "items";
  label: string;
  value: number;
  suffix?: string;
};
type Activity = {
  key: "active_users";
  bars: number[];
  deltaText: string;
  stats: TinyStat[];
};

const iconMap: Record<TinyStat["key"], JSX.Element> = {
  users: <Users className="h-4 w-4" />,
  clicks: <MousePointerClick className="h-4 w-4" />,
  sales: <ShoppingBag className="h-4 w-4" />,
  items: <Package className="h-4 w-4" />,
};

// "красивый" шаг для делений оси Y
function niceStep(range: number, maxTicks: number) {
  const rough = range / Math.max(maxTicks, 1);
  const pow10 = Math.pow(10, Math.floor(Math.log10(rough || 1)));
  const r = rough / pow10;
  const nice = r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10;
  return nice * pow10;
}

export default function ActivityCard() {
  const [data, setData] = useState<Activity | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await axios.get<Activity>("/api/dashboard/activity");
      setData(data);
    })();
  }, []);

  if (!data) {
    return (
      <div className="h-[320px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />
    );
  }

  const bars = data.bars.map((v, i) => ({ i, v }));
  const maxVal = Math.max(...data.bars, 0);
  const tickCount = 10;
  const step = niceStep(maxVal || 1, tickCount);
  const niceMax = Math.ceil((maxVal || 1) / step) * step;
  const ticks = Array.from({ length: tickCount + 1 }, (_, i) => i * step);

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <div className="h-[180px] w-full rounded-xl bg-gradient-to-br from-[var(--chart-bg-from,var(--grad-from,#1b2340))] to-[var(--chart-bg-to,var(--grad-to,#0f172a))] p-3 text-[var(--chart-bar,#6E56CF)]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={bars}
            margin={{ top: 8, right: 8, bottom: 0, left: 32 }}
          >
            <XAxis dataKey="i" hide />
            <YAxis
              domain={[0, niceMax]}
              ticks={ticks}
              width={28}
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "rgba(255,255,255,0.85)",
                fontSize: 10,
              }}
            />

            <CartesianGrid
              horizontal
              vertical={false}
              stroke="rgba(255,255,255,0.15)"
              strokeDasharray="3 3"
            />
            <Tooltip
              cursor={{ opacity: 0.2 }}
              contentStyle={{
                background: "rgba(0,0,0,0.6)",
                border: "none",
                borderRadius: 8,
                color: "#fff",
              }}
            />
            <Bar dataKey="v" radius={[8, 8, 0, 0]} fill="currentColor" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4">
        <h3 className="text-base font-semibold text-foreground-h">Active Users</h3>
        <p className="text-sm text-[var(--positive,#34d399)]">{data.deltaText}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {data.stats.map((s) => (
          <div key={s.key} className="rounded-xl bg-white/[0.04] p-3">
            <div className="flex items-center gap-2 text-foreground-d/80">
              {iconMap[s.key]}
              <span className="text-xs">{s.label}</span>
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-sm font-semibold text-foreground-h">
                {new Intl.NumberFormat().format(s.value)}
              </span>
              {s.suffix && (
                <span className="text-xs text-foreground-d/70">{s.suffix}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
