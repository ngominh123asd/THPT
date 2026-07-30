import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Music, Pause, Play, RotateCcw, X, Wind } from "lucide-react";
import { useEffect, useState } from "react";
import { useAppState } from "../context/AppState";

const WORK = 25 * 60;
const BREAK = 5 * 60;

function fmt(s: number) {
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export function FocusMode() {
  const { focus, setFocus } = useAppState();
  const [phase, setPhase] = useState<"breathing" | "timer">("breathing");
  const [isBreak, setIsBreak] = useState(false);
  const [left, setLeft] = useState(WORK);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!focus) {
      setPhase("breathing");
      setRunning(false);
      setIsBreak(false);
      setLeft(WORK);
    }
  }, [focus]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          setIsBreak((b) => !b);
          return isBreak ? WORK : BREAK;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, isBreak]);

  const total = isBreak ? BREAK : WORK;
  const progress = 1 - left / total;

  return (
    <AnimatePresence>
      {focus && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-background/92 backdrop-blur-xl" />

          <button
            onClick={() => setFocus(false)}
            className="absolute top-6 right-6 z-10 flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="size-4" /> Thoát Focus
          </button>

          <div className="relative z-10 w-full max-w-lg text-center">
            <AnimatePresence mode="wait">
              {phase === "breathing" ? (
                <motion.div
                  key="breathing"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                >
                  <p className="mb-10 text-sm tracking-[0.3em] text-muted-foreground uppercase">
                    Hít thở trước khi bắt đầu
                  </p>
                  <div className="relative mx-auto flex size-56 items-center justify-center">
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{ background: "var(--gradient-primary)", filter: "blur(28px)" }}
                      animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.35, 0.7, 0.35] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                      className="absolute inset-6 rounded-full border border-primary/50"
                      animate={{ scale: [0.9, 1.08, 0.9] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.span
                      className="font-display relative text-lg"
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    >
                      Hít vào… thở ra…
                    </motion.span>
                  </div>
                  <button
                    onClick={() => {
                      setPhase("timer");
                      setRunning(true);
                    }}
                    className="mt-12 rounded-full px-8 py-3 text-sm font-semibold text-primary-foreground"
                    style={{ background: "var(--gradient-primary)", boxShadow: "var(--glow-primary)" }}
                  >
                    Tôi đã sẵn sàng
                  </button>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Thông báo đã được tạm dừng trong chế độ tập trung.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="timer"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                >
                  <p className="mb-8 flex items-center justify-center gap-2 text-sm tracking-[0.3em] text-muted-foreground uppercase">
                    {isBreak ? <Coffee className="size-4" /> : <Wind className="size-4" />}
                    {isBreak ? "Nghỉ ngắn" : "Phiên tập trung"}
                  </p>
                  <div className="relative mx-auto size-64">
                    <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" className="text-border" />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke={isBreak ? "var(--mint)" : "var(--violet)"}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={283}
                        animate={{ strokeDashoffset: 283 * (1 - progress) }}
                        transition={{ ease: "linear", duration: 1 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-6xl tabular-nums">{fmt(left)}</span>
                      <span className="mt-2 text-xs text-muted-foreground">
                        {isBreak ? "Đứng dậy, uống nước nhé" : "Chỉ một việc duy nhất lúc này"}
                      </span>
                    </div>
                  </div>
                  <div className="mt-10 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setRunning((r) => !r)}
                      className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                    >
                      {running ? <Pause className="size-4" /> : <Play className="size-4" />}
                      {running ? "Tạm dừng" : "Tiếp tục"}
                    </button>
                    <button
                      onClick={() => {
                        setLeft(isBreak ? BREAK : WORK);
                        setRunning(false);
                      }}
                      className="flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-muted-foreground hover:text-foreground"
                    >
                      <RotateCcw className="size-4" /> Đặt lại
                    </button>
                    <button
                      disabled
                      title="Sắp có"
                      className="flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-muted-foreground/60"
                    >
                      <Music className="size-4" /> Nhạc nền
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
