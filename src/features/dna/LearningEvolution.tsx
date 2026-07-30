import { motion } from "framer-motion";
import type { EvolutionMetric } from "../../data/types";
import { CountUp } from "./CountUp";

export function LearningEvolution({ metrics }: { metrics: EvolutionMetric[] }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs tracking-wider text-muted-foreground uppercase">
        <span>30 ngày trước</span>
        <span className="text-primary">Hôm nay</span>
      </div>

      {metrics.map((m, i) => {
        const delta = m.now - m.before;
        return (
          <motion.div
            key={m.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="mb-2 flex items-baseline justify-between text-sm">
              <span>{m.label}</span>
              <span className="flex items-baseline gap-2">
                <span className="text-muted-foreground line-through">{m.before}</span>
                <span className="font-display text-lg">
                  <CountUp to={m.now} />
                </span>
                <span className="text-xs text-mint">+{delta}</span>
              </span>
            </div>
            <div className="relative h-2.5 overflow-hidden rounded-full bg-secondary">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-muted-foreground/40"
                style={{ width: `${m.before}%` }}
              />
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: "var(--gradient-primary)", boxShadow: "var(--glow-primary)" }}
                initial={{ width: `${m.before}%` }}
                whileInView={{ width: `${m.now}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
