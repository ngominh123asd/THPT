import { motion } from "framer-motion";
import { useState } from "react";
import type { DayLog } from "../../data/types";

const MONTHS = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"];

function level(minutes: number) {
  if (minutes === 0) return 0;
  if (minutes < 40) return 1;
  if (minutes < 80) return 2;
  if (minutes < 130) return 3;
  return 4;
}

const COLORS = [
  "color-mix(in oklab, var(--border) 70%, transparent)",
  "color-mix(in oklab, var(--mint) 25%, transparent)",
  "color-mix(in oklab, var(--mint) 45%, transparent)",
  "color-mix(in oklab, var(--mint) 70%, transparent)",
  "var(--mint)",
];

export function HabitHeatmap({ days }: { days: DayLog[] }) {
  const [active, setActive] = useState<DayLog | null>(null);

  const weeks: DayLog[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

  const totalHours = Math.round(days.reduce((a, d) => a + d.minutes, 0) / 60);
  const activeDays = days.filter((d) => d.minutes > 0).length;

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-6 text-sm">
        <span>
          <span className="font-display text-lg">{totalHours}h</span>{" "}
          <span className="text-muted-foreground">tổng thời gian học</span>
        </span>
        <span>
          <span className="font-display text-lg">{activeDays}</span>{" "}
          <span className="text-muted-foreground">ngày có học trong năm</span>
        </span>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((d, di) => (
                <motion.button
                  key={d.date}
                  onMouseEnter={() => setActive(d)}
                  onFocus={() => setActive(d)}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(0.8, wi * 0.006 + di * 0.002) }}
                  className="size-[11px] rounded-[3px] transition-transform hover:scale-125"
                  style={{ background: COLORS[level(d.minutes)] }}
                  aria-label={`${d.date}: ${d.minutes} phút`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-[3px] text-[10px] text-muted-foreground">
          {MONTHS.map((m) => (
            <span key={m} className="w-[52px] shrink-0">
              {m}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="min-h-[52px] flex-1 rounded-xl border border-border px-4 py-2 text-xs">
          {active ? (
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              <span className="text-muted-foreground">{active.date}</span>
              <span>{active.minutes} phút học</span>
              <span>{active.questions} câu đã giải</span>
              <span>{active.aiChats} lượt hỏi AI</span>
              <span>{active.weakReviewed} chủ đề yếu đã ôn</span>
            </div>
          ) : (
            <span className="text-muted-foreground">Di chuột lên một ô để xem chi tiết ngày hôm đó.</span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-[10px] text-muted-foreground">
          Ít
          {COLORS.map((c, i) => (
            <span key={i} className="size-[11px] rounded-[3px]" style={{ background: c }} />
          ))}
          Nhiều
        </div>
      </div>
    </div>
  );
}
