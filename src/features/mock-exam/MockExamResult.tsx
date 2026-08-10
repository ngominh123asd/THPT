import { motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  ArrowLeft,
  RotateCcw,
  Trophy,
  BarChart3,
  Shuffle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState, useMemo } from "react";
import type { MockExam } from "../../data/mockExamData";

type Props = {
  exam: MockExam;
  answers: (number | null)[];
  onBack: () => void;
};

const DIFFICULTY_LABELS = { easy: "Cơ bản", medium: "Trung bình", hard: "Nâng cao" };
const DIFFICULTY_COLORS = {
  easy: "text-mint border-mint/40 bg-mint/10",
  medium: "text-amber border-amber/40 bg-amber/10",
  hard: "text-rose border-rose/40 bg-rose/10",
};

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.5 },
  }),
};

export function MockExamResult({ exam, answers, onBack }: Props) {
  const [expandedQ, setExpandedQ] = useState<number | null>(null);

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    for (let i = 0; i < exam.questions.length; i++) {
      if (answers[i] === null) skipped++;
      else if (answers[i] === exam.questions[i].answer) correct++;
      else wrong++;
    }
    const score = (correct / exam.questions.length) * 10;
    return { correct, wrong, skipped, score };
  }, [exam, answers]);

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const correctArc = (stats.correct / exam.questions.length) * circumference;
  const wrongArc = (stats.wrong / exam.questions.length) * circumference;
  const skippedArc = (stats.skipped / exam.questions.length) * circumference;

  const getScoreColor = () => {
    if (stats.score >= 8) return "text-mint";
    if (stats.score >= 5) return "text-amber";
    return "text-rose";
  };

  const getScoreLabel = () => {
    if (stats.score >= 8) return "Xuất sắc!";
    if (stats.score >= 6.5) return "Tốt lắm!";
    if (stats.score >= 5) return "Khá ổn!";
    return "Cần cố gắng thêm!";
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8 md:py-12">
      {/* Header */}
      <motion.header initial="hidden" animate="show" custom={0} variants={fade}>
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
          <Trophy className="size-3.5" />
          <span>BÁO CÁO KẾT QUẢ THI THỬ</span>
        </div>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{exam.title}</h1>
        {exam.isMixed && (
          <div className="mt-2 flex items-center gap-2">
            <Shuffle className="size-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Đề trộn từ năm {exam.sourceYears?.join(", ")}
            </span>
          </div>
        )}
      </motion.header>

      {/* Score + Stats */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {/* Score Ring */}
        <motion.div
          initial="hidden"
          animate="show"
          custom={1}
          variants={fade}
          className="flex flex-col items-center justify-center rounded-3xl border border-border/80 bg-card p-8 shadow-sm"
        >
          <div className="relative">
            <svg width="152" height="152" className="-rotate-90">
              {/* Background ring */}
              <circle
                cx="76"
                cy="76"
                r={radius}
                fill="none"
                stroke="var(--border)"
                strokeWidth="12"
              />
              {/* Correct arc */}
              <circle
                cx="76"
                cy="76"
                r={radius}
                fill="none"
                stroke="var(--mint)"
                strokeWidth="12"
                strokeDasharray={`${correctArc} ${circumference}`}
                strokeDashoffset="0"
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
              {/* Wrong arc */}
              <circle
                cx="76"
                cy="76"
                r={radius}
                fill="none"
                stroke="var(--rose)"
                strokeWidth="12"
                strokeDasharray={`${wrongArc} ${circumference}`}
                strokeDashoffset={`-${correctArc}`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
              {/* Skipped arc */}
              {stats.skipped > 0 && (
                <circle
                  cx="76"
                  cy="76"
                  r={radius}
                  fill="none"
                  stroke="var(--muted-foreground)"
                  strokeWidth="12"
                  strokeDasharray={`${skippedArc} ${circumference}`}
                  strokeDashoffset={`-${correctArc + wrongArc}`}
                  strokeLinecap="round"
                  opacity={0.4}
                  className="transition-all duration-1000"
                />
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`font-display text-4xl font-extrabold ${getScoreColor()}`}>
                {stats.score.toFixed(1)}
              </span>
              <span className="text-xs font-semibold text-muted-foreground">/ 10 ĐIỂM</span>
            </div>
          </div>
          <p className={`font-display mt-4 text-xl font-bold ${getScoreColor()}`}>
            {getScoreLabel()}
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial="hidden"
          animate="show"
          custom={2}
          variants={fade}
          className="grid grid-cols-1 gap-3"
        >
          <div className="flex items-center gap-4 rounded-3xl border border-border/80 bg-card p-5 shadow-sm">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-mint/15 text-mint">
              <CheckCircle2 className="size-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Câu làm đúng</p>
              <p className="font-display text-2xl font-bold text-mint">{stats.correct} câu</p>
            </div>
            <span className="ml-auto text-sm font-bold text-muted-foreground">
              {((stats.correct / exam.questions.length) * 100).toFixed(0)}%
            </span>
          </div>

          <div className="flex items-center gap-4 rounded-3xl border border-border/80 bg-card p-5 shadow-sm">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-rose/15 text-rose">
              <XCircle className="size-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Câu làm sai</p>
              <p className="font-display text-2xl font-bold text-rose">{stats.wrong} câu</p>
            </div>
            <span className="ml-auto text-sm font-bold text-muted-foreground">
              {((stats.wrong / exam.questions.length) * 100).toFixed(0)}%
            </span>
          </div>

          <div className="flex items-center gap-4 rounded-3xl border border-border/80 bg-card p-5 shadow-sm">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
              <MinusCircle className="size-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Bỏ qua / Chưa làm</p>
              <p className="font-display text-2xl font-bold text-foreground">{stats.skipped} câu</p>
            </div>
            <span className="ml-auto text-sm font-bold text-muted-foreground">
              {((stats.skipped / exam.questions.length) * 100).toFixed(0)}%
            </span>
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial="hidden"
        animate="show"
        custom={3}
        variants={fade}
        className="mt-6 flex flex-wrap gap-3"
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-2xl border border-border bg-card px-6 py-3 text-sm font-semibold text-muted-foreground transition-all hover:bg-secondary hover:text-foreground shadow-sm"
        >
          <ArrowLeft className="size-4" />
          Danh sách đề thi
        </button>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-transform active:scale-95"
          style={{ background: "var(--gradient-primary)" }}
        >
          <RotateCcw className="size-4" />
          Làm lại đề này
        </button>
      </motion.div>

      {/* Detailed Review */}
      <motion.div
        initial="hidden"
        animate="show"
        custom={4}
        variants={fade}
        className="mt-10"
      >
        <h2 className="font-display flex items-center gap-2.5 text-xl font-bold">
          <BarChart3 className="size-5 text-primary" />
          Đáp án & Giải thích chi tiết
        </h2>

        <div className="mt-4 space-y-3">
          {exam.questions.map((q, i) => {
            const userAnswer = answers[i];
            const isCorrect = userAnswer === q.answer;
            const isSkipped = userAnswer === null;
            const expanded = expandedQ === i;

            return (
              <div
                key={q.id}
                className={`overflow-hidden rounded-2xl border bg-card transition-all ${
                  isSkipped
                    ? "border-border/80"
                    : isCorrect
                      ? "border-mint/50 ring-1 ring-mint/20"
                      : "border-rose/50 ring-1 ring-rose/20"
                }`}
              >
                <button
                  onClick={() => setExpandedQ(expanded ? null : i)}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left font-medium"
                >
                  {/* Status icon */}
                  {isSkipped ? (
                    <MinusCircle className="size-5 shrink-0 text-muted-foreground" />
                  ) : isCorrect ? (
                    <CheckCircle2 className="size-5 shrink-0 text-mint" />
                  ) : (
                    <XCircle className="size-5 shrink-0 text-rose" />
                  )}

                  <span className="flex-1 text-sm">
                    <strong className="text-foreground">Câu {i + 1}.</strong>{" "}
                    <span className="text-muted-foreground line-clamp-1">
                      {q.prompt}
                    </span>
                  </span>

                  <div className="flex items-center gap-2">
                    <span
                      className={`hidden rounded-lg border px-2.5 py-0.5 text-[10px] font-semibold sm:inline-block ${DIFFICULTY_COLORS[q.difficulty]}`}
                    >
                      {DIFFICULTY_LABELS[q.difficulty]}
                    </span>
                    {exam.isMixed && (
                      <span className="hidden text-[10px] font-medium text-muted-foreground sm:inline-block pr-1">
                        Đề năm {q.year}
                      </span>
                    )}
                    {expanded ? (
                      <ChevronUp className="size-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="size-4 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border/60 bg-secondary/10 px-5 pb-5 pt-4"
                  >
                    <p className="font-display text-sm font-bold text-foreground leading-relaxed">{q.prompt}</p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((opt, oi) => {
                        const isAnswer = oi === q.answer;
                        const isUserPick = oi === userAnswer;
                        let cls = "border-border/60 bg-card text-muted-foreground";
                        if (isAnswer)
                          cls = "border-mint bg-mint/10 text-foreground font-semibold ring-1 ring-mint/40";
                        if (isUserPick && !isAnswer)
                          cls = "border-rose bg-rose/10 text-rose font-semibold ring-1 ring-rose/40";

                        return (
                          <div
                            key={oi}
                            className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${cls}`}
                          >
                            <span className="font-bold">
                              {String.fromCharCode(65 + oi)}.
                            </span>
                            <span className="flex-1">{opt}</span>
                            {isAnswer && (
                              <span className="flex items-center gap-1 text-xs font-bold text-mint">
                                <CheckCircle2 className="size-4" /> Đáp án đúng
                              </span>
                            )}
                            {isUserPick && !isAnswer && (
                              <span className="flex items-center gap-1 text-xs font-bold text-rose">
                                <XCircle className="size-4" /> Bạn chọn
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-4 rounded-2xl border border-border/80 bg-card p-4 text-sm text-muted-foreground shadow-sm">
                      <span className="font-bold text-foreground">
                        💡 Giải thích chi tiết:
                      </span>{" "}
                      <span className="leading-relaxed">{q.explain}</span>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
