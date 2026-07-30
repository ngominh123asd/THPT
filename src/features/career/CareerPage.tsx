import { motion } from "framer-motion";
import { GraduationCap, Route as RouteIcon } from "lucide-react";
import { useState } from "react";
import { useAppState, useMode } from "../../context/AppState";
import { CountUp } from "../dna/CountUp";

export function CareerPage() {
  useMode("career");
  const { learner } = useAppState();
  const [active, setActive] = useState(learner.careers[0].id);
  const path = learner.careers.find((c) => c.id === active)!;

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:px-10">
      <header className="mb-10">
        <p className="flex items-center gap-2 text-xs tracking-[0.3em] text-primary uppercase">
          <RouteIcon className="size-4" /> Hướng nghiệp
        </p>
        <h1 className="font-display mt-3 text-3xl md:text-4xl">Con đường phía trước</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Gợi ý dựa trên Learning DNA của bạn — tư duy logic mạnh, học bằng hình ảnh, tiến bộ đều.
        </p>
      </header>

      <div className="mb-8 flex flex-wrap gap-3">
        {learner.careers.map((c) => (
          <button
            key={c.id}
            onClick={() => setActive(c.id)}
            className={`rounded-2xl border px-5 py-3 text-left transition-colors ${
              active === c.id ? "border-primary bg-secondary" : "border-border text-muted-foreground"
            }`}
          >
            <span className="block text-sm">{c.name}</span>
            <span className="text-xs text-primary">{c.match}% phù hợp</span>
          </button>
        ))}
      </div>

      <motion.div key={path.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-6">
          <div className="relative size-28">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="7" className="text-border" />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="var(--violet)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={264}
                initial={{ strokeDashoffset: 264 }}
                animate={{ strokeDashoffset: 264 * (1 - path.match / 100) }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ filter: "drop-shadow(0 0 10px var(--violet))" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-display text-xl">
              <CountUp to={path.match} suffix="%" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="font-display text-2xl">{path.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{path.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {path.skills.map((s) => (
                <span key={s} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <h3 className="font-display mt-10 mb-4 text-lg">Trường phù hợp</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {path.schools.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.1 }}
              className="rounded-2xl border border-border p-5"
            >
              <p className="flex items-center gap-2 text-sm">
                <GraduationCap className="size-4 text-primary" /> {s.name}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{s.program}</p>
              <div className="mt-4 flex items-baseline justify-between text-sm">
                <span className="text-muted-foreground">Điểm chuẩn 2025</span>
                <span className="font-display">{s.score}</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "var(--gradient-primary)" }}
                  initial={{ width: 0 }}
                  animate={{ width: `${s.match}%` }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.1 }}
                />
              </div>
              <p className="mt-2 text-xs text-primary">{s.match}% phù hợp với bạn</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
