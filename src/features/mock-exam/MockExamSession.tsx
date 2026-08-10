import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  Send,
  AlertTriangle,
  X,
  Bookmark,
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import type { MockExam } from "../../data/mockExamData";
import { MockExamResult } from "./MockExamResult";

type Props = {
  exam: MockExam;
  onExit: () => void;
};

export function MockExamSession({ exam, onExit }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => new Array(exam.questions.length).fill(null)
  );
  const [flagged, setFlagged] = useState<Set<number>>(() => new Set());
  const [secondsLeft, setSecondsLeft] = useState(exam.duration * 60);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Timer
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatTime = (s: number) => {
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  };

  const isLowTime = secondsLeft < 300; // < 5 min
  const q = exam.questions[currentIndex];
  const answered = answers.filter((a) => a !== null).length;

  const pickAnswer = (optIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optIndex;
      return next;
    });
  };

  const toggleFlag = useCallback(() => {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(currentIndex)) next.delete(currentIndex);
      else next.add(currentIndex);
      return next;
    });
  }, [currentIndex]);

  const goTo = (i: number) => {
    setCurrentIndex(i);
    setPaletteOpen(false);
  };

  const handleSubmit = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setShowConfirm(false);
    setSubmitted(true);
  };

  // ─── Result Screen ─────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <MockExamResult exam={exam} answers={answers} onBack={onExit} />
    );
  }

  // ─── Question status helpers ────────────────────────────────────────────────
  const getQStatus = (i: number) => {
    if (i === currentIndex) return "current";
    if (flagged.has(i)) return "flagged";
    if (answers[i] !== null) return "answered";
    return "unanswered";
  };

  const statusClasses: Record<string, string> = {
    current:
      "border-primary bg-primary text-primary-foreground",
    answered:
      "border-mint/60 bg-mint/15 text-mint",
    flagged:
      "border-amber/60 bg-amber/15 text-amber",
    unanswered:
      "border-border text-muted-foreground",
  };

  return (
    <div className="mx-auto flex min-h-[calc(100svh-2rem)] max-w-7xl flex-col px-4 py-4 md:px-6 md:py-6">
      {/* ── Top Bar ──────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between rounded-3xl border border-border/80 bg-card px-5 py-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="flex size-9 items-center justify-center rounded-2xl border border-border bg-secondary/50 text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
            title="Thoát phòng thi"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div>
            <p className="font-display font-bold text-sm md:text-base text-foreground">{exam.title}</p>
            {exam.isMixed && (
              <span className="text-[11px] font-semibold text-primary">
                ⚡ Đề trộn · Năm {exam.sourceYears?.join(", ")}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Timer */}
          <div
            className={`flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-bold tabular-nums shadow-sm transition-all ${
              isLowTime
                ? "border-rose/60 bg-rose/10 text-rose animate-pulse"
                : "border-primary/30 bg-primary/10 text-primary"
            }`}
          >
            <Clock className="size-4" />
            <span>{formatTime(secondsLeft)}</span>
          </div>

          {/* Mobile palette toggle */}
          <button
            onClick={() => setPaletteOpen(!paletteOpen)}
            className="flex size-9 items-center justify-center rounded-2xl border border-border bg-secondary/50 text-muted-foreground md:hidden"
          >
            <Flag className="size-4" />
          </button>

          {/* Submit */}
          <button
            onClick={() => setShowConfirm(true)}
            className="flex items-center gap-2 rounded-2xl px-5 py-2 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-transform active:scale-95"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Send className="size-4" />
            <span className="hidden sm:inline">Nộp bài thi</span>
          </button>
        </div>
      </div>

      {/* ── Main Body ────────────────────────────────────────────────────── */}
      <div className="mt-4 flex flex-1 gap-5">
        {/* Question Palette — desktop sidebar */}
        <aside className="hidden w-64 shrink-0 self-start overflow-hidden rounded-3xl border border-border/80 bg-card p-5 shadow-sm md:block">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Bảng danh sách câu
            </p>
            <span className="text-xs font-bold text-primary">
              {answered}/{exam.questions.length}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-2">
            {exam.questions.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`flex size-9 items-center justify-center rounded-xl border text-xs font-bold transition-all hover:scale-105 ${statusClasses[getQStatus(i)]}`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-2 border-t border-border/60 pt-4 text-xs font-medium text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="inline-block size-3.5 rounded-md border border-mint/60 bg-mint/20" />
              <span>Đã làm ({answered})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block size-3.5 rounded-md border border-amber/60 bg-amber/20" />
              <span>Đánh dấu ({flagged.size})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block size-3.5 rounded-md border border-border bg-card" />
              <span>Chưa chọn ({exam.questions.length - answered})</span>
            </div>
          </div>
        </aside>

        {/* Mobile palette overlay */}
        <AnimatePresence>
          {paletteOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-md md:hidden"
              onClick={() => setPaletteOpen(false)}
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="w-full max-w-md rounded-t-3xl border-t border-border bg-card p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between pb-3">
                  <p className="font-display font-bold text-base text-foreground">Bảng câu hỏi</p>
                  <button onClick={() => setPaletteOpen(false)} className="text-muted-foreground">
                    <X className="size-5" />
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {exam.questions.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      className={`flex size-10 items-center justify-center rounded-xl border text-xs font-bold ${statusClasses[getQStatus(i)]}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Question Area */}
        <div className="flex flex-1 flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-1 flex-col rounded-3xl border border-border/80 bg-card p-6 md:p-8 shadow-sm"
            >
              {/* Question header */}
              <div className="flex items-center justify-between border-b border-border/50 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-xl bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-sm">
                    Câu {currentIndex + 1} / {exam.questions.length}
                  </span>
                  <span className="rounded-xl border border-border bg-secondary/50 px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {q.topic}
                  </span>
                </div>
                <button
                  onClick={toggleFlag}
                  className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    flagged.has(currentIndex)
                      ? "border-amber/60 bg-amber/15 text-amber shadow-sm"
                      : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <Bookmark className="size-3.5" />
                  {flagged.has(currentIndex) ? "Đã xem lại" : "Đánh dấu xem lại"}
                </button>
              </div>

              {/* Question prompt */}
              <p className="font-display mt-6 text-xl font-bold leading-relaxed text-foreground md:text-2xl">
                {q.prompt}
              </p>

              {/* Options */}
              <div className="mt-8 space-y-3.5 flex-1">
                {q.options.map((opt, oi) => {
                  const chosen = answers[currentIndex] === oi;
                  return (
                    <button
                      key={oi}
                      onClick={() => pickAnswer(oi)}
                      className={`flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all duration-200 ${
                        chosen
                          ? "border-primary bg-primary/10 text-foreground ring-1 ring-primary shadow-sm"
                          : "border-border/80 bg-card text-muted-foreground hover:border-primary/40 hover:bg-secondary/30 hover:text-foreground"
                      }`}
                    >
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-xl border text-xs font-bold transition-colors ${
                          chosen
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-secondary/60 text-muted-foreground"
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="mt-8 flex items-center justify-between border-t border-border/50 pt-5">
                <button
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  disabled={currentIndex === 0}
                  className="flex items-center gap-2 rounded-xl border border-border bg-secondary/40 px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-all hover:bg-secondary hover:text-foreground disabled:opacity-30"
                >
                  <ChevronLeft className="size-4" />
                  Câu trước
                </button>

                <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                  Tiến độ: <strong className="text-foreground">{answered}/{exam.questions.length}</strong> câu
                </span>

                <button
                  onClick={() =>
                    setCurrentIndex((i) =>
                      Math.min(exam.questions.length - 1, i + 1)
                    )
                  }
                  disabled={currentIndex === exam.questions.length - 1}
                  className="flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground disabled:opacity-30 disabled:border-border disabled:bg-transparent disabled:text-muted-foreground"
                >
                  Câu tiếp
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Confirm Submit Dialog ────────────────────────────────────────── */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
            onClick={() => setShowConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-2xl md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-amber/15 text-amber">
                    <AlertTriangle className="size-5" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-foreground">Xác nhận Nộp Bài</h2>
                </div>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="rounded-full bg-secondary p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="mt-5 space-y-2.5 rounded-2xl border border-border/60 bg-secondary/30 p-4 text-sm leading-relaxed text-muted-foreground">
                <div className="flex justify-between">
                  <span>Số câu đã trả lời:</span>
                  <strong className="text-foreground">{answered}/{exam.questions.length} câu</strong>
                </div>
                {exam.questions.length - answered > 0 && (
                  <div className="flex justify-between text-amber font-semibold">
                    <span>Số câu chưa làm:</span>
                    <span>{exam.questions.length - answered} câu</span>
                  </div>
                )}
                {flagged.size > 0 && (
                  <div className="flex justify-between text-amber font-semibold">
                    <span>Số câu cần xem lại:</span>
                    <span>{flagged.size} câu</span>
                  </div>
                )}
                <div className="flex justify-between pt-1 border-t border-border/40">
                  <span>Thời gian còn lại:</span>
                  <strong className="text-primary tabular-nums">{formatTime(secondsLeft)}</strong>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 rounded-2xl border border-border bg-secondary/50 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  Tiếp tục làm
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 rounded-2xl py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-95"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Nộp ngay
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
