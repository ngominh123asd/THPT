import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Circle,
  Flame,
  Moon,
  Quote,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { greeting, useAppState, useMode } from "../../context/AppState";
import { CountUp } from "../dna/CountUp";
import { MilestoneToast } from "../../components/MilestoneToast";

const QUOTES = [
  "Tiến bộ nhỏ mỗi ngày vẫn tạo nên khác biệt lớn.",
  "Bạn không cần hoàn hảo, bạn chỉ cần đều đặn.",
  "Hiểu sâu một chương hơn lướt qua mười chương.",
  "Sai một câu hôm nay là bớt một câu sai ngày thi.",
];

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.5 } }),
};

export function HomePage() {
  useMode("home");
  const { learner, hour, hydrated, setFocus } = useAppState();
  const g = greeting(hour, learner.name, learner.streak);
  const quote = QUOTES[(hydrated ? new Date().getDate() : 1) % QUOTES.length];

  const strongest = [...learner.subjects].sort((a, b) => b.mastery - a.mastery)[0];
  const weakest = [...learner.subjects].sort((a, b) => a.mastery - b.mastery)[0];
  const doneToday = learner.schedule.filter((s) => s.done).length;
  const evening = hour >= 18 || hour < 5;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-10">
      <MilestoneToast />

      <motion.header initial="hidden" animate="show" custom={0} variants={fade}>
        <span className="flex items-center gap-2 text-xs tracking-[0.3em] text-primary uppercase">
          <Sparkles className="size-4" /> Trợ lý học tập
        </span>
        <h1 className="font-display mt-4 text-4xl md:text-5xl">{g.title}</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">{g.sub}</p>
      </motion.header>

      <div className="mt-10 grid auto-rows-min gap-4 md:grid-cols-3">
        <motion.div
          initial="hidden"
          animate="show"
          custom={1}
          variants={fade}
          className="glass relative overflow-hidden rounded-3xl p-6 md:col-span-2"
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-sm text-muted-foreground">Chuỗi ngày học liên tiếp</p>
              <p className="font-display mt-2 flex items-baseline gap-2 text-5xl">
                <CountUp to={learner.streak} />
                <span className="text-base text-muted-foreground">ngày</span>
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Chỉ còn {30 - learner.streak} ngày nữa để mở khoá huy hiệu “Chuỗi 30 ngày”.
              </p>
            </div>
            <motion.div
              animate={{ scale: [1, 1.12, 1], rotate: [-3, 3, -3] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Flame className="size-16 text-amber" style={{ filter: "drop-shadow(0 0 18px var(--amber))" }} />
            </motion.div>
          </div>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--gradient-primary)" }}
              initial={{ width: 0 }}
              animate={{ width: `${(learner.streak / 30) * 100}%` }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </motion.div>

        <motion.div initial="hidden" animate="show" custom={2} variants={fade} className="glass rounded-3xl p-6">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarClock className="size-4" /> {learner.examName}
          </p>
          <p className="font-display mt-3 text-5xl">
            <CountUp to={learner.examDaysLeft} />
          </p>
          <p className="text-sm text-muted-foreground">ngày nữa</p>
          <p className="mt-4 text-xs text-muted-foreground">
            Giai đoạn nước rút — ưu tiên ôn {weakest.name.toLowerCase()} và luyện đề.
          </p>
        </motion.div>

        <motion.div initial="hidden" animate="show" custom={3} variants={fade} className="glass rounded-3xl p-6">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="size-4 text-mint" /> Môn mạnh nhất
          </p>
          <p className="font-display mt-2 text-2xl">{strongest.name}</p>
          <p className="mt-1 text-sm text-mint">{strongest.mastery}% thành thạo</p>
          <p className="mt-4 text-xs text-muted-foreground">
            Giữ phong độ với 5 câu nâng cao mỗi ngày.
          </p>
        </motion.div>

        <motion.div initial="hidden" animate="show" custom={4} variants={fade} className="glass rounded-3xl p-6">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Target className="size-4 text-rose" /> Cần chú ý
          </p>
          <p className="font-display mt-2 text-2xl">{weakest.name}</p>
          <p className="mt-1 text-sm text-rose">{weakest.mastery}% thành thạo</p>
          <Link
            to="/dashboard/practice"
            className="mt-4 inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
          >
            Luyện ngay <ArrowRight className="size-3" />
          </Link>
        </motion.div>

        <motion.div initial="hidden" animate="show" custom={5} variants={fade} className="glass rounded-3xl p-6">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Quote className="size-4" /> Lời nhắc hôm nay
          </p>
          <p className="font-display mt-3 text-lg leading-snug">{quote}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={6}
          variants={fade}
          className="glass rounded-3xl p-6 md:col-span-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <p className="font-display">Lịch học hôm nay</p>
            <span className="text-xs text-muted-foreground">
              {doneToday}/{learner.schedule.length} đã xong
            </span>
          </div>
          <ul className="space-y-2">
            {learner.schedule.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                className="flex items-center gap-3 rounded-xl border border-border px-4 py-2.5 text-sm"
              >
                {s.done ? (
                  <CheckCircle2 className="size-4 shrink-0 text-mint" />
                ) : (
                  <Circle className="size-4 shrink-0 text-muted-foreground" />
                )}
                <span className="w-12 shrink-0 text-xs text-muted-foreground tabular-nums">{s.time}</span>
                <span className={s.done ? "text-muted-foreground line-through" : ""}>{s.title}</span>
                <span className="ml-auto text-xs text-muted-foreground">{s.subject}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={7}
          variants={fade}
          className="glass flex flex-col justify-between rounded-3xl p-6"
        >
          <div>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <BrainCircuit className="size-4 text-primary" /> Learning DNA
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Xem chân dung học tập của bạn: phong cách, cây kiến thức và sự tiến hoá.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2">
            <Link
              to="/dashboard/learning-dna"
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              Khám phá DNA <ArrowRight className="size-4" />
            </Link>
            <button
              onClick={() => setFocus(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Moon className="size-4" /> {evening ? "Học tối tập trung" : "Vào chế độ tập trung"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
