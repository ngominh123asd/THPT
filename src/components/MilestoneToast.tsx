import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/** Quiet, grown-up celebration: appears once per session, easy to dismiss. */
export function MilestoneToast() {
  const [show, setShow] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1400);
    const hide = setTimeout(() => setShow(false), 11000);
    return () => {
      clearTimeout(t);
      clearTimeout(hide);
    };
  }, []);

  const sparks = useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({ angle: (i / 14) * Math.PI * 2, delay: i * 0.02 })),
    [],
  );

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.96 }}
          className="glass fixed top-6 right-6 z-50 flex w-[min(92vw,380px)] items-center gap-4 rounded-2xl px-5 py-4"
        >
          <div className="relative flex size-11 shrink-0 items-center justify-center rounded-full" style={{ background: "var(--gradient-primary)" }}>
            <Award className="size-5 text-primary-foreground" />
            {!reduced &&
              sparks.map((s, i) => (
                <motion.span
                  key={i}
                  className="absolute size-1 rounded-full bg-amber"
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x: Math.cos(s.angle) * 34, y: Math.sin(s.angle) * 34, opacity: 0 }}
                  transition={{ duration: 1.1, delay: s.delay, ease: "easeOut" }}
                />
              ))}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm">Mở khoá: Nghìn câu</p>
            <p className="text-xs text-muted-foreground">
              Bạn vừa vượt mốc 1000 câu đã giải. Bình tĩnh và tiếp tục nhé.
            </p>
          </div>
          <button onClick={() => setShow(false)} aria-label="Đóng thông báo">
            <X className="size-4 text-muted-foreground" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
