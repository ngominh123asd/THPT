import { motion } from "framer-motion";
import { CheckCircle2, Clock, Moon, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useAppState, useMode } from "../../context/AppState";

const QUESTIONS = [
  {
    prompt: "Tính ∫₀¹ x·e^x dx.",
    options: ["1", "e − 1", "e", "e/2"],
    answer: 0,
    explain: "Đặt u = x, dv = e^x dx ⇒ kết quả bằng [x·e^x − e^x]₀¹ = 1.",
    topic: "Tích phân từng phần",
  },
  {
    prompt: "Vật dao động điều hoà, thời gian ngắn nhất đi từ −A/2 đến A/2 là?",
    options: ["T/4", "T/6", "T/8", "T/12"],
    answer: 1,
    explain: "Góc quét tương ứng là 60° ⇒ t = T/6.",
    topic: "Dao động cơ",
  },
  {
    prompt: "If I had studied harder, I ___ more confident now.",
    options: ["would have been", "would be", "will be", "had been"],
    answer: 1,
    explain: "Câu điều kiện hỗn hợp: quá khứ giả định ⇒ hiện tại ⇒ 'would be'.",
    topic: "Câu điều kiện",
  },
];

export function PracticePage() {
  useMode("practice");
  const { setFocus, focus } = useAppState();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [confidence, setConfidence] = useState(60);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const q = QUESTIONS[index];
  const progress = ((index + (picked !== null ? 1 : 0)) / QUESTIONS.length) * 100;

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs tracking-[0.3em] text-primary uppercase">Chế độ luyện tập</p>
          <h1 className="font-display mt-2 text-3xl">Câu {index + 1}/{QUESTIONS.length}</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm tabular-nums">
            <Clock className="size-4 text-muted-foreground" />
            {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
          </span>
          {!focus && (
            <button
              onClick={() => setFocus(true)}
              className="flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-sm"
            >
              <Moon className="size-4 text-primary" /> Tập trung
            </button>
          )}
        </div>
      </div>

      <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "var(--gradient-primary)" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>

      <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-6 md:p-8">
        <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{q.topic}</span>
        <p className="font-display mt-5 text-2xl leading-snug">{q.prompt}</p>

        <div className="mt-7 space-y-3">
          {q.options.map((o, i) => {
            const isAnswer = i === q.answer;
            const state = picked === null ? "idle" : isAnswer ? "correct" : picked === i ? "wrong" : "idle";
            return (
              <button
                key={o}
                onClick={() => picked === null && setPicked(i)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  state === "correct"
                    ? "border-mint bg-mint/10"
                    : state === "wrong"
                      ? "border-rose bg-rose/10"
                      : "border-border hover:border-primary/50"
                }`}
              >
                <span className="text-sm">{o}</span>
                {state === "correct" && <CheckCircle2 className="ml-auto size-4 text-mint" />}
                {state === "wrong" && <XCircle className="ml-auto size-4 text-rose" />}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
            <p className="mt-6 rounded-xl border border-border bg-secondary/40 p-4 text-sm text-muted-foreground">
              {q.explain}
            </p>
            <button
              onClick={() => {
                setPicked(null);
                setIndex((i) => (i + 1) % QUESTIONS.length);
              }}
              className="mt-5 w-full rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              Câu tiếp theo
            </button>
          </motion.div>
        )}

        <div className="mt-8 border-t border-border pt-5">
          <label className="flex items-center justify-between text-xs text-muted-foreground">
            Mức độ tự tin của bạn
            <span className="text-foreground tabular-nums">{confidence}%</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={confidence}
            onChange={(e) => setConfidence(Number(e.target.value))}
            className="mt-3 w-full accent-[var(--violet)]"
          />
        </div>
      </motion.div>
    </div>
  );
}
