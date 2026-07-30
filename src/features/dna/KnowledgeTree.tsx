import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Sparkles } from "lucide-react";
import { useState } from "react";
import type { Chapter, Subject } from "../../data/types";

const STATUS: Record<Chapter["status"], { label: string; color: string; glow: boolean }> = {
  mastered: { label: "Thành thạo", color: "var(--mint)", glow: true },
  completed: { label: "Đã hoàn thành", color: "var(--cyan)", glow: false },
  learning: { label: "Đang học", color: "var(--amber)", glow: false },
  weak: { label: "Điểm yếu", color: "var(--rose)", glow: false },
};

function ChapterNode({ chapter, index }: { chapter: Chapter; index: number }) {
  const s = STATUS[chapter.status];
  const [open, setOpen] = useState(false);

  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="relative pl-8"
    >
      <span className="absolute top-5 left-0 h-px w-6" style={{ background: "var(--border)" }} />
      <button
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full items-center gap-3 rounded-xl border border-border px-4 py-2.5 text-left text-sm transition-colors hover:border-primary/50"
      >
        <motion.span
          className="size-3 shrink-0 rounded-full"
          style={{
            background: s.color,
            boxShadow: s.glow ? `0 0 12px ${s.color}` : "none",
            opacity: chapter.status === "weak" ? 0.5 : 1,
          }}
          animate={s.glow ? { scale: [1, 1.25, 1] } : undefined}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <span className={chapter.status === "weak" ? "text-muted-foreground" : ""}>{chapter.name}</span>
        <span className="ml-auto text-xs tabular-nums" style={{ color: s.color }}>
          {chapter.accuracy}%
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-2 grid gap-3 rounded-xl border border-border bg-secondary/40 p-4 text-xs sm:grid-cols-4">
              <div>
                <p className="text-muted-foreground">Trạng thái</p>
                <p style={{ color: s.color }}>{s.label}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Thời gian học</p>
                <p>{Math.round(chapter.studyMinutes / 60)}h {chapter.studyMinutes % 60}p</p>
              </div>
              <div>
                <p className="text-muted-foreground">Số lỗi sai</p>
                <p>{chapter.mistakes} câu</p>
              </div>
              <div className="sm:col-span-4">
                <p className="flex items-center gap-1.5 text-primary">
                  <Sparkles className="size-3" /> {chapter.review}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export function KnowledgeTree({ subjects }: { subjects: Subject[] }) {
  const [open, setOpen] = useState<string | null>(subjects[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {subjects.map((subject) => {
        const isOpen = open === subject.id;
        const mastered = subject.chapters.filter((c) => c.status === "mastered").length;
        return (
          <div key={subject.id} className="rounded-2xl border border-border p-4">
            <button
              onClick={() => setOpen(isOpen ? null : subject.id)}
              className="flex w-full items-center gap-3 text-left"
            >
              <motion.span animate={{ rotate: isOpen ? 90 : 0 }}>
                <ChevronRight className="size-4 text-muted-foreground" />
              </motion.span>
              <span className="font-display">{subject.name}</span>
              <span className="text-xs text-muted-foreground">
                {mastered}/{subject.chapters.length} chương thành thạo
              </span>
              <span className="ml-auto text-sm tabular-nums text-primary">{subject.mastery}%</span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative mt-4 space-y-2 overflow-hidden border-l border-border pl-2"
                >
                  {subject.chapters.map((c, i) => (
                    <ChapterNode key={c.id} chapter={c} index={i} />
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
        {Object.entries(STATUS).map(([k, v]) => (
          <span key={k} className="flex items-center gap-2">
            <span className="size-2.5 rounded-full" style={{ background: v.color }} /> {v.label}
          </span>
        ))}
      </div>
    </div>
  );
}
