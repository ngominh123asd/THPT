import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Search, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMode } from "../../context/AppState";

type Msg = { id: number; role: "user" | "ai"; text: string };

const SUGGESTIONS = [
  "Giải thích tích phân từng phần một cách trực quan",
  "Vì sao tôi hay sai câu điều kiện hỗn hợp?",
  "Lập lộ trình 15 ngày cuối cho tôi",
];

const REPLY =
  "Với cách học trực quan của bạn, mình gợi ý hình dung tích phân từng phần như “đổi vai”: phần nào khó tích phân thì cho làm u, phần nào dễ thì làm dv. Thử lại bài ∫x·ln(x)dx với cách nhìn này nhé — mình đã thêm 5 câu tương tự vào phần luyện tập của bạn.";

export function ChatPage() {
  useMode("chat");
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, role: "ai", text: "Chào Minh Anh! Hôm nay bạn muốn cùng mình gỡ rối chỗ nào?" },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  function send(text: string) {
    if (!text.trim()) return;
    setMessages((m) => [...m, { id: Date.now(), role: "user", text }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      setMessages((m) => [...m, { id: Date.now() + 1, role: "ai", text: REPLY }]);
    }, 1800);
  }

  return (
    <div className="mx-auto flex h-screen max-w-4xl flex-col px-5 py-8 md:px-10">
      <header className="mb-6">
        <p className="text-xs tracking-[0.3em] text-primary uppercase">Trợ lý AI</p>
        <h1 className="font-display mt-2 text-3xl">Hỏi gì cũng được</h1>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user" ? "bg-primary text-primary-foreground" : "glass"
                }`}
              >
                {m.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {thinking && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass w-fit rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <Search className="size-3.5 animate-pulse text-primary" />
              Đang tra cứu cây kiến thức của bạn
              <Loader2 className="size-3.5 animate-spin" />
            </div>
            <div className="mt-2 flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="size-1.5 rounded-full bg-primary"
                  animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={endRef} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            <Sparkles className="size-3" /> {s}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="glass mt-3 mb-4 flex items-center gap-3 rounded-2xl px-4 py-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nhập câu hỏi của bạn…"
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <button type="submit" aria-label="Gửi" className="text-primary">
          <Send className="size-5" />
        </button>
      </form>
    </div>
  );
}
