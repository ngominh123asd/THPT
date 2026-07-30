import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

type Particle = {
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  symbol?: string;
};

const SYMBOLS = ["∫", "π", "Σ", "√", "≈", "Δ", "λ", "∞"];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function AmbientBackground({ dim = false }: { dim?: boolean }) {
  const reduced = useReducedMotion();

  const { dots, symbols, lines } = useMemo(() => {
    const r = seeded(4242);
    const dots: Particle[] = Array.from({ length: 42 }, () => ({
      x: r() * 100,
      y: r() * 100,
      size: 1 + r() * 2.6,
      duration: 16 + r() * 26,
      delay: r() * -30,
    }));
    const symbols: Particle[] = Array.from({ length: 9 }, () => ({
      x: r() * 100,
      y: r() * 100,
      size: 14 + r() * 22,
      duration: 34 + r() * 30,
      delay: r() * -40,
      symbol: SYMBOLS[Math.floor(r() * SYMBOLS.length)],
    }));
    const lines = Array.from({ length: 14 }, () => ({
      x1: r() * 100,
      y1: r() * 100,
      x2: r() * 100,
      y2: r() * 100,
      delay: r() * -20,
      duration: 18 + r() * 20,
    }));
    return { dots, symbols, lines };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-opacity duration-1000"
      style={{ opacity: dim ? 0.35 : 1 }}
    >
      <div className="absolute inset-0" style={{ background: "var(--gradient-aurora)" }} />
      {!reduced && (
        <motion.div
          className="absolute inset-0"
          style={{ background: "var(--gradient-aurora)" }}
          animate={{ opacity: [0.35, 0.75, 0.35], scale: [1, 1.06, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {lines.map((l, i) => (
          <motion.line
            key={i}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke="currentColor"
            className="text-primary"
            strokeWidth={0.06}
            initial={{ opacity: 0.04 }}
            animate={reduced ? undefined : { opacity: [0.03, 0.16, 0.03] }}
            transition={{ duration: l.duration, repeat: Infinity, delay: l.delay, ease: "easeInOut" }}
          />
        ))}
      </svg>

      {dots.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-foreground/40"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={reduced ? undefined : { y: [0, -70, 0], opacity: [0.1, 0.55, 0.1] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      {symbols.map((p, i) => (
        <motion.span
          key={`s-${i}`}
          className="absolute font-display text-primary/15 select-none"
          style={{ left: `${p.x}%`, top: `${p.y}%`, fontSize: p.size }}
          animate={reduced ? undefined : { y: [0, -50, 0], rotate: [0, 8, 0], opacity: [0.06, 0.24, 0.06] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        >
          {p.symbol}
        </motion.span>
      ))}
    </div>
  );
}
