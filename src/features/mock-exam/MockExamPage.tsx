import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Clock,
  HelpCircle,
  Filter,
  Shuffle,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  X,
} from "lucide-react";
import { useState, useMemo } from "react";
import { useMode } from "../../context/AppState";
import {
  MOCK_EXAMS,
  ALL_SUBJECTS,
  ALL_YEARS,
  EXAM_TEMPLATES,
  generateMixedExam,
  type MockExam,
} from "../../data/mockExamData";
import { MockExamSession } from "./MockExamSession";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45 },
  }),
};

// ─── Tab Definitions ──────────────────────────────────────────────────────────

type Tab = "exams" | "mixer";

const TABS: { key: Tab; label: string; icon: typeof FileText }[] = [
  { key: "exams", label: "Đề thi các năm", icon: FileText },
  { key: "mixer", label: "Trộn đề", icon: Shuffle },
];

// ─── Difficulty badge ─────────────────────────────────────────────────────────

const DIFFICULTY_LABELS = { easy: "Cơ bản", medium: "Trung bình", hard: "Nâng cao" };
const DIFFICULTY_COLORS = {
  easy: "text-mint border-mint/40",
  medium: "text-amber border-amber/40",
  hard: "text-rose border-rose/40",
};

// ─── Main Component ──────────────────────────────────────────────────────────

export function MockExamPage() {
  useMode("mock-exam");

  const [tab, setTab] = useState<Tab>("exams");
  const [subject, setSubject] = useState<string>(ALL_SUBJECTS[0]);
  const [yearFilter, setYearFilter] = useState<number | null>(null);
  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [confirmExam, setConfirmExam] = useState<MockExam | null>(null);

  // Mixer state
  const [mixerSubject, setMixerSubject] = useState<string>(ALL_SUBJECTS[0]);
  const [selectedYears, setSelectedYears] = useState<number[]>([]);

  const filteredExams = useMemo(
    () =>
      MOCK_EXAMS.filter(
        (e) => e.subject === subject && (yearFilter === null || e.year === yearFilter)
      ),
    [subject, yearFilter]
  );

  const template = useMemo(
    () => EXAM_TEMPLATES.find((t) => t.subject === mixerSubject),
    [mixerSubject]
  );

  const toggleYear = (y: number) => {
    setSelectedYears((prev) =>
      prev.includes(y) ? prev.filter((v) => v !== y) : [...prev, y]
    );
  };

  const handleMix = () => {
    const exam = generateMixedExam(mixerSubject, selectedYears);
    if (exam) setActiveExam(exam);
  };

  const startExam = (exam: MockExam) => {
    setConfirmExam(null);
    setActiveExam(exam);
  };

  // If an exam is active, show the session
  if (activeExam) {
    return (
      <MockExamSession
        exam={activeExam}
        onExit={() => setActiveExam(null)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
      {/* Header */}
      <motion.header initial="hidden" animate="show" custom={0} variants={fade}>
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
          <FileText className="size-3.5" />
          <span>PHÒNG THI MÔ PHỎNG THPT QUỐC GIA</span>
        </div>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">
          Luyện đề & Trộn đề thi thử
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Trải nghiệm thi thử như thật với đề chuẩn các năm hoặc tính năng <strong className="text-foreground">Trộn đề thông minh</strong> chuẩn ma trận kiến thức Bộ GD&ĐT.
        </p>
      </motion.header>

      {/* Tabs Switcher */}
      <motion.div
        initial="hidden"
        animate="show"
        custom={1}
        variants={fade}
        className="mt-8 flex items-center justify-between border-b border-border/80 pb-4"
      >
        <div className="flex gap-2 rounded-2xl bg-secondary/50 p-1.5 backdrop-blur-md">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-2.5 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                tab === key
                  ? "bg-card text-foreground shadow-md shadow-primary/5 ring-1 ring-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className={`size-4 ${tab === key ? "text-primary" : ""}`} />
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {tab === "exams" ? (
          <motion.div
            key="exams"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-6 space-y-6"
          >
            {/* Subject & Year filters */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card/60 p-4 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 pr-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <Filter className="size-3.5" /> Môn thi:
                </span>
                {ALL_SUBJECTS.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSubject(s);
                      setYearFilter(null);
                    }}
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                      subject === s
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                        : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 border-t border-border/40 pt-3 md:border-t-0 md:pt-0">
                <span className="pr-1 text-xs font-medium text-muted-foreground">Năm:</span>
                <button
                  onClick={() => setYearFilter(null)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    yearFilter === null
                      ? "bg-primary/15 font-semibold text-primary border border-primary/30"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Tất cả
                </button>
                {ALL_YEARS.map((y) => (
                  <button
                    key={y}
                    onClick={() => setYearFilter(y)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      yearFilter === y
                        ? "bg-primary/15 font-semibold text-primary border border-primary/30"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>

            {/* Exam Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredExams.map((exam, i) => (
                <motion.div
                  key={exam.id}
                  initial="hidden"
                  animate="show"
                  custom={i + 2}
                  variants={fade}
                  onClick={() => setConfirmExam(exam)}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
                >
                  <div className="absolute right-0 top-0 size-28 translate-x-8 -translate-y-8 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/15" />
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-bold text-primary">
                        Đề thi năm {exam.year}
                      </span>
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {exam.subject}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                      {exam.title}
                    </h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <HelpCircle className="size-3.5 text-primary/80" />
                        {exam.questions.length} câu
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="size-3.5 text-primary/80" />
                        {exam.duration} phút
                      </span>
                    </div>

                    <div className="flex size-8 items-center justify-center rounded-full bg-secondary text-foreground transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                      <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="mixer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-6"
          >
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left: Mixer Controls */}
              <div className="rounded-3xl border border-border/80 bg-card p-6 md:p-8 lg:col-span-7 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Shuffle className="size-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold">Cấu hình Trộn Đề</h2>
                    <p className="text-xs text-muted-foreground">Tự động tổng hợp đề ngẫu nhiên chuẩn cấu trúc Bộ GD&ĐT</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Chọn môn thi và ít nhất <strong className="text-foreground">2 năm nguồn</strong>. Hệ thống AI sẽ ngẫu nhiên trích xuất câu hỏi từ các năm để sinh ra một mã đề độc bản hoàn toàn mới.
                </p>

                {/* Subject select */}
                <div className="mt-6">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    1. Chọn Môn học
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {ALL_SUBJECTS.map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          setMixerSubject(s);
                          setSelectedYears([]);
                        }}
                        className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                          mixerSubject === s
                            ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                            : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Year multi-select */}
                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      2. Chọn năm nguồn làm phong phú câu hỏi (tối thiểu 2 năm)
                    </label>
                    <span className="text-xs font-semibold text-primary">
                      Đã chọn {selectedYears.length}/{ALL_YEARS.length} năm
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {ALL_YEARS.map((y) => {
                      const selected = selectedYears.includes(y);
                      return (
                        <button
                          key={y}
                          onClick={() => toggleYear(y)}
                          className={`flex items-center justify-center gap-2 rounded-2xl border p-3.5 text-sm font-semibold transition-all ${
                            selected
                              ? "border-primary bg-primary/10 text-primary shadow-sm"
                              : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                          }`}
                        >
                          {selected ? (
                            <CheckCircle2 className="size-4 text-primary" />
                          ) : (
                            <span className="size-4 rounded-full border border-muted-foreground/40" />
                          )}
                          Đề năm {y}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Generate button */}
                <button
                  onClick={handleMix}
                  disabled={selectedYears.length < 2}
                  className="mt-8 flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:opacity-95 active:scale-[0.99] disabled:opacity-40 disabled:shadow-none"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Sparkles className="size-5" />
                  <span>Tạo Đề Trộn Ngẫu Nhiên Ngay</span>
                  <ArrowRight className="size-5" />
                </button>
              </div>

              {/* Right: Template Preview */}
              <div className="rounded-3xl border border-border/80 bg-card p-6 md:p-8 lg:col-span-5 shadow-sm">
                <h2 className="font-display text-lg font-bold">Ma trận đề thi chuẩn</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Phân bổ chuyên đề cho môn <strong className="text-foreground">{mixerSubject}</strong>:
                </p>

                {template && (
                  <div className="mt-5 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-border/60 bg-secondary/30 p-3.5 text-center">
                        <span className="block text-xs text-muted-foreground">Số lượng câu</span>
                        <span className="font-display text-xl font-bold text-foreground">{template.totalQuestions} câu</span>
                      </div>
                      <div className="rounded-2xl border border-border/60 bg-secondary/30 p-3.5 text-center">
                        <span className="block text-xs text-muted-foreground">Thời gian làm bài</span>
                        <span className="font-display text-xl font-bold text-foreground">{template.duration} phút</span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 max-h-[300px] overflow-y-auto pr-1">
                      {template.slots.map((slot, i) => (
                        <div
                          key={`${slot.topic}-${slot.difficulty}-${i}`}
                          className="flex items-center justify-between rounded-xl border border-border/60 bg-secondary/20 px-3.5 py-2.5 text-xs font-medium"
                        >
                          <span className="text-foreground">{slot.topic}</span>
                          <div className="flex items-center gap-2">
                            <span
                              className={`rounded-md border px-2 py-0.5 font-semibold ${DIFFICULTY_COLORS[slot.difficulty]}`}
                            >
                              {DIFFICULTY_LABELS[slot.difficulty]}
                            </span>
                            <span className="font-bold text-muted-foreground">
                              ×{slot.count}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm Dialog */}
      <AnimatePresence>
        {confirmExam && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
            onClick={() => setConfirmExam(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-2xl md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-bold text-primary">
                    Môn {confirmExam.subject} • {confirmExam.year}
                  </span>
                  <h2 className="font-display mt-2.5 text-2xl font-bold text-foreground">{confirmExam.title}</h2>
                </div>
                <button
                  onClick={() => setConfirmExam(null)}
                  className="rounded-full bg-secondary p-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-border/60 bg-secondary/40 p-3.5 text-center">
                  <span className="block text-xs text-muted-foreground">Số câu hỏi</span>
                  <span className="font-display mt-1 text-lg font-bold text-foreground">{confirmExam.questions.length} câu</span>
                </div>
                <div className="rounded-2xl border border-border/60 bg-secondary/40 p-3.5 text-center">
                  <span className="block text-xs text-muted-foreground">Thời gian</span>
                  <span className="font-display mt-1 text-lg font-bold text-foreground">{confirmExam.duration} phút</span>
                </div>
                <div className="rounded-2xl border border-border/60 bg-secondary/40 p-3.5 text-center">
                  <span className="block text-xs text-muted-foreground">Môn học</span>
                  <span className="font-display mt-1 text-lg font-bold text-foreground">{confirmExam.subject}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-amber/30 bg-amber/10 p-4 text-xs font-medium text-amber">
                <Clock className="size-5 shrink-0" />
                <span>
                  Đồng hồ sẽ bắt đầu đếm ngược ngay khi bạn ấn vào nút bên dưới. Hãy chuẩn bị sẵn sàng nháp và máy tính!
                </span>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <button
                  onClick={() => setConfirmExam(null)}
                  className="flex-1 rounded-2xl border border-border bg-secondary/50 py-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  Để sau
                </button>
                <button
                  onClick={() => startExam(confirmExam)}
                  className="flex-1 rounded-2xl py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-95"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Bắt đầu làm bài thi
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
