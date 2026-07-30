import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion } from "framer-motion";
import { Flag, GraduationCap } from "lucide-react";
import type { TimelinePoint } from "../../data/types";

type MetricKey = "score" | "minutes" | "consistency";

const METRICS: { key: MetricKey; label: string; color: string; unit: string }[] = [
  { key: "score", label: "Điểm số", color: "var(--violet)", unit: "đ" },
  { key: "minutes", label: "Thời gian học/ngày", color: "var(--cyan)", unit: " phút" },
  { key: "consistency", label: "Độ đều đặn", color: "var(--mint)", unit: "%" },
];

export function GrowthTimeline({ data }: { data: TimelinePoint[] }) {
  const [metric, setMetric] = useState<MetricKey>("score");
  const active = METRICS.find((m) => m.key === metric)!;
  const marks = data.filter((d) => d.milestone || d.exam);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {METRICS.map((m) => (
          <button
            key={m.key}
            onClick={() => setMetric(m.key)}
            className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
              metric === m.key ? "border-primary bg-secondary text-foreground" : "border-border text-muted-foreground"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 12, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis dataKey="label" stroke="var(--muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis stroke="var(--muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
            <Tooltip
              contentStyle={{
                background: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                color: "var(--popover-foreground)",
                fontSize: 12,
              }}
              formatter={(value) => [`${value ?? ""}${active.unit}`, active.label]}
            />
            <Line
              type="monotone"
              dataKey={metric}
              stroke={active.color}
              strokeWidth={3}
              dot={{ r: 3, fill: active.color, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              animationDuration={1400}
            />
            {marks.map((m) => (
              <ReferenceDot
                key={m.label + (m.milestone ?? m.exam)}
                x={m.label}
                y={m[metric] as number}
                r={6}
                fill={m.exam ? "var(--amber)" : "var(--mint)"}
                stroke="var(--background)"
                strokeWidth={2}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {marks.map((m, i) => (
          <motion.div
            key={m.label + i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-3 rounded-xl border border-border px-4 py-2.5 text-sm"
          >
            {m.exam ? (
              <GraduationCap className="size-4 shrink-0 text-amber" />
            ) : (
              <Flag className="size-4 shrink-0 text-mint" />
            )}
            <span className="text-muted-foreground">{m.label}</span>
            <span>{m.exam ?? m.milestone}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
