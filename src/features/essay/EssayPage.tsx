import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useMode } from "../../context/AppState";

const SAMPLE = `Trong cuộc sống, sự kiên trì là chiếc chìa khoá mở ra mọi cánh cửa. Có người bỏ cuộc sau vài lần vấp ngã, nhưng cũng có người coi thất bại là bậc thang.`;

type Criterion = { key: string; label: string; score: number; note: string };

export function EssayPage() {
  useMode("essay");
  const [text, setText] = useState(SAMPLE);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const sentences = text.split(/[.!?]/).filter((s) => s.trim()).length;

  const criteria = useMemo<Criterion[]>(() => {
    const lexical = Math.min(100, 40 + new Set(text.toLowerCase().match(/[\p{L}]+/gu) ?? []).size);
    const grammar = Math.min(100, 60 + Math.min(30, sentences * 4));
    const logic = Math.min(100, 45 + Math.min(45, words / 3));
    const structure = Math.min(100, 35 + Math.min(55, sentences * 8));
    return [
      { key: "grammar", label: "Ngữ pháp", score: Math.round(grammar), note: "Câu rõ ràng, chú ý dấu câu ở câu dài." },
      { key: "lexical", label: "Từ vựng", score: Math.round(lexical), note: "Thử thay 'chiếc chìa khoá' bằng hình ảnh mới lạ hơn." },
      { key: "logic", label: "Logic", score: Math.round(logic), note: "Cần thêm dẫn chứng cụ thể để lập luận vững." },
      { key: "structure", label: "Cấu trúc", score: Math.round(structure), note: "Mở bài tốt — hãy tách luận điểm thành đoạn riêng." },
    ];
  }, [text, words, sentences]);

  const total = Math.round(criteria.reduce((a, c) => a + c.score, 0) / criteria.length);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-10">
      <header className="mb-8">
        <p className="text-xs tracking-[0.3em] text-primary uppercase">Viết luận</p>
        <h1 className="font-display mt-2 text-3xl">Nghị luận xã hội — Sự kiên trì</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Viết bên trái, AI phản hồi ngay bên phải theo từng câu bạn gõ.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="glass rounded-3xl p-6">
          <div className="mb-4 flex gap-4 text-xs text-muted-foreground">
            <span>{words} từ</span>
            <span>{sentences} câu</span>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[440px] w-full resize-none bg-transparent text-[15px] leading-8 outline-none"
            placeholder="Bắt đầu viết bài của bạn…"
          />
        </div>

        <div className="space-y-4">
          <div className="glass rounded-3xl p-6 text-center">
            <p className="text-xs tracking-wider text-muted-foreground uppercase">Điểm tổng</p>
            <motion.p key={total} initial={{ scale: 0.9, opacity: 0.6 }} animate={{ scale: 1, opacity: 1 }} className="font-display mt-2 text-6xl">
              {(total / 10).toFixed(1)}
            </motion.p>
            <p className="mt-1 text-xs text-muted-foreground">trên thang 10</p>
          </div>

          {criteria.map((c, i) => (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-baseline justify-between text-sm">
                <span>{c.label}</span>
                <span className="font-display tabular-nums">{c.score}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "var(--gradient-primary)" }}
                  animate={{ width: `${c.score}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{c.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
