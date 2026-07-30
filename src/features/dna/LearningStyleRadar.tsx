import { motion } from "framer-motion";
import { useState } from "react";
import type { Trait } from "../../data/types";

const SIZE = 320;
const R = 120;
const C = SIZE / 2;

function point(i: number, total: number, value: number) {
  const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
  const r = (value / 100) * R;
  return [C + r * Math.cos(angle), C + r * Math.sin(angle)] as const;
}

export function LearningStyleRadar({ traits }: { traits: Trait[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const n = traits.length;
  const poly = traits.map((t, i) => point(i, n, t.value).join(",")).join(" ");

  return (
    <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-center lg:gap-32">
      <div className="relative">
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="overflow-visible">
          <defs>
            <radialGradient id="radarFill" cx="50%" cy="50%">
              <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0.18" />
            </radialGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((f) => (
            <polygon
              key={f}
              points={traits.map((_, i) => point(i, n, f * 100).join(",")).join(" ")}
              fill="none"
              stroke="currentColor"
              className="text-border"
              strokeWidth={1}
            />
          ))}
          {traits.map((_, i) => {
            const [x, y] = point(i, n, 100);
            return <line key={i} x1={C} y1={C} x2={x} y2={y} stroke="currentColor" className="text-border" strokeWidth={1} />;
          })}

          <motion.polygon
            points={poly}
            fill="url(#radarFill)"
            stroke="var(--violet)"
            strokeWidth={2}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: "50%", originY: "50%", filter: "drop-shadow(0 0 14px color-mix(in oklab, var(--violet) 55%, transparent))" }}
          />

          {traits.map((t, i) => {
            const [x, y] = point(i, n, t.value);
            const [lx, ly] = point(i, n, 132);
            return (
              <g key={t.key}>
                <motion.circle
                  cx={x}
                  cy={y}
                  r={hover === i ? 7 : 4.5}
                  fill="var(--cyan)"
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className="cursor-pointer"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.07 }}
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor={lx > C + 6 ? "start" : lx < C - 6 ? "end" : "middle"}
                  dominantBaseline="middle"
                  className="fill-muted-foreground text-[11px]"
                >
                  {t.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="w-full max-w-sm space-y-2">
        {traits.map((t, i) => (
          <li
            key={t.key}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm transition-colors ${
              hover === i ? "border-primary/60 bg-secondary" : "border-border"
            }`}
          >
            <span>{t.label}</span>
            <span className="font-display tabular-nums">{t.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
