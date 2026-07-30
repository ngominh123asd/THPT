import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, Repeat2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppState, useMode } from "../../context/AppState";

export function MistakesPage() {
  useMode("review");
  const { learner } = useAppState();

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-10">
      <header className="mb-10">
        <p className="text-xs tracking-[0.3em] text-primary uppercase">Ôn lỗi sai</p>
        <h1 className="font-display mt-2 text-3xl md:text-4xl">Những chỗ đang giữ chân bạn</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Các câu sai được nhóm theo khái niệm gốc, không phải theo bài. Sửa gốc thì cả nhánh sẽ khoẻ.
        </p>
      </header>

      <div className="relative space-y-6 border-l border-border pl-6">
        {learner.mistakes.map((g, i) => (
          <motion.article
            key={g.concept}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass relative rounded-2xl p-6"
          >
            <span
              className="absolute top-8 -left-[31px] size-3 rounded-full"
              style={{ background: "var(--rose)", boxShadow: "0 0 12px var(--rose)" }}
            />
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-lg">{g.concept}</h2>
              <span className="rounded-full border border-border px-3 py-0.5 text-xs text-muted-foreground">
                {g.subject}
              </span>
              <span className="ml-auto flex items-center gap-1.5 text-xs text-rose">
                <AlertTriangle className="size-3.5" /> Mức ưu tiên {g.severity}%
              </span>
            </div>

            <ul className="mt-5 space-y-3">
              {g.items.map((it) => (
                <li key={it.question} className="rounded-xl border border-border p-4 text-sm">
                  <p>{it.question}</p>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs">
                    <span className="text-rose">Bạn chọn: {it.chose}</span>
                    <span className="text-mint">Đáp án: {it.correct}</span>
                    <span className="text-muted-foreground">{it.when}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <Repeat2 className="size-4 text-primary" />
              <span className="text-sm text-muted-foreground">{g.suggestion}</span>
              <Link
                to="/dashboard/practice"
                className="ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-primary-foreground"
                style={{ background: "var(--gradient-primary)" }}
              >
                Luyện ngay <ArrowRight className="size-3" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
