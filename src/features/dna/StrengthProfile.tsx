import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Subject } from "../../data/types";
import { CountUp } from "./CountUp";

function color(mastery: number) {
  if (mastery >= 85) return "var(--mint)";
  if (mastery >= 70) return "var(--cyan)";
  if (mastery >= 55) return "var(--amber)";
  return "var(--rose)";
}

export function StrengthProfile({ subjects }: { subjects: Subject[] }) {
  const best = Math.max(...subjects.map((s) => s.mastery));
  const worst = Math.min(...subjects.map((s) => s.mastery));

  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
      {subjects.map((s, i) => {
        const stroke = color(s.mastery);
        const highlight = s.mastery === best || s.mastery === worst;
        return (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`flex flex-col items-center rounded-2xl border p-4 ${
              highlight ? "border-primary/50 bg-secondary/50" : "border-border"
            }`}
          >
            <div className="relative size-24">
              <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="7" className="text-border" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke={stroke}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={264}
                  initial={{ strokeDashoffset: 264 }}
                  whileInView={{ strokeDashoffset: 264 * (1 - s.mastery / 100) }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.3, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  style={{ filter: `drop-shadow(0 0 8px ${stroke})` }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-lg">
                  <CountUp to={s.mastery} suffix="%" />
                </span>
              </div>
            </div>
            <span className="mt-3 text-sm">{s.name}</span>
            <span
              className="mt-1 flex items-center gap-1 text-xs"
              style={{ color: s.trend >= 0 ? "var(--mint)" : "var(--rose)" }}
            >
              {s.trend >= 0 ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
              {Math.abs(s.trend)}% tháng này
            </span>
            {s.mastery === best && <span className="mt-2 text-[10px] tracking-wider text-mint uppercase">Mạnh nhất</span>}
            {s.mastery === worst && <span className="mt-2 text-[10px] tracking-wider text-rose uppercase">Cần chú ý</span>}
          </motion.div>
        );
      })}
    </div>
  );
}
