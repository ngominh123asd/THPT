import { AnimatePresence, motion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { useAppState } from "../context/AppState";

const CONTEXT_HINTS: Record<string, string[]> = {
  home: ["Hôm nay nên học gì trước?", "Tóm tắt tiến độ tuần này", "Còn 15 ngày, lộ trình thế nào?"],
  practice: ["Gợi ý cho câu này", "Giải thích bước cuối", "Cho tôi một câu tương tự"],
  chat: ["Giải thích tích phân từng phần", "Lập dàn ý NLXH", "Mẹo nhớ câu điều kiện"],
  essay: ["Mở bài của tôi ổn chưa?", "Gợi ý dẫn chứng", "Câu này có lặp ý không?"],
  review: ["Vì sao tôi hay sai chỗ này?", "Ôn lại khái niệm gốc", "Tạo 10 câu luyện tập"],
  dna: ["Điểm mạnh nổi bật của tôi?", "Nên cải thiện gì trước?", "So sánh với tháng trước"],
  career: ["Ngành nào hợp với tôi?", "Cần cải thiện môn nào?", "Trường nào vừa sức?"],
};

export function FloatingAssistant() {
  const { mode, focus } = useAppState();
  const [open, setOpen] = useState(false);
  const hints = CONTEXT_HINTS[mode] ?? CONTEXT_HINTS.home;

  // Hide during mock exam to avoid overlap and maintain exam simulation
  if (mode === "mock-exam") return null;

  return (
    <div className="fixed right-6 bottom-6 z-[60]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="glass mb-3 w-80 rounded-2xl p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display flex items-center gap-2 text-sm">
                <Sparkles className="size-4 text-primary" /> Trợ lý AI
              </span>
              <button onClick={() => setOpen(false)} aria-label="Đóng trợ lý">
                <X className="size-4 text-muted-foreground" />
              </button>
            </div>
            <p className="mb-3 text-sm text-muted-foreground">
              Mình đang theo dõi màn hình bạn đang làm việc. Hỏi gì cũng được nhé.
            </p>
            <div className="mb-3 flex flex-wrap gap-2">
              {hints.map((h) => (
                <span
                  key={h}
                  className="cursor-pointer rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  {h}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2">
              <input
                placeholder="Hỏi trợ lý…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <Send className="size-4 text-primary" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="flex size-14 items-center justify-center rounded-full text-primary-foreground"
        style={{
          background: "var(--gradient-primary)",
          boxShadow: focus ? "none" : "var(--glow-primary)",
        }}
        aria-label="Mở trợ lý AI"
      >
        <Sparkles className="size-6" />
      </motion.button>
    </div>
  );
}
