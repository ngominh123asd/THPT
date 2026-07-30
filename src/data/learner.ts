import type {
  Chapter,
  DayLog,
  Learner,
  Subject,
  TimelinePoint,
} from "./types";

/** Deterministic pseudo-random so SSR and client render identically. */
function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const rand = rng(20260727);

function chapters(prefix: string, names: string[], base: number): Chapter[] {
  return names.map((name, i) => {
    const accuracy = Math.round(
      Math.min(98, Math.max(28, base + (rand() * 46 - 23) + i * 1.5)),
    );
    const status: Chapter["status"] =
      accuracy >= 88
        ? "mastered"
        : accuracy >= 72
          ? "completed"
          : accuracy >= 55
            ? "learning"
            : "weak";
    return {
      id: `${prefix}-${i}`,
      name,
      status,
      accuracy,
      studyMinutes: Math.round(40 + rand() * 320),
      mistakes: Math.round((100 - accuracy) / 6 + rand() * 5),
      review:
        status === "weak"
          ? "Ôn lại lý thuyết nền và làm 10 câu cơ bản"
          : status === "learning"
            ? "Luyện 15 câu vận dụng để củng cố"
            : status === "completed"
              ? "Làm đề tổng hợp để nâng lên thành thạo"
              : "Duy trì bằng 5 câu nâng cao mỗi tuần",
    };
  });
}

export const subjects: Subject[] = [
  {
    id: "math",
    name: "Toán học",
    short: "Toán",
    mastery: 91,
    trend: 6,
    chapters: chapters(
      "math",
      [
        "Hàm số & đồ thị",
        "Đạo hàm",
        "Tích phân",
        "Số phức",
        "Hình học không gian",
        "Xác suất thống kê",
        "Logarit",
      ],
      82,
    ),
  },
  {
    id: "physics",
    name: "Vật lý",
    short: "Lý",
    mastery: 64,
    trend: 3,
    chapters: chapters(
      "phy",
      [
        "Dao động cơ",
        "Sóng cơ",
        "Dòng điện xoay chiều",
        "Sóng ánh sáng",
        "Lượng tử ánh sáng",
        "Hạt nhân nguyên tử",
      ],
      62,
    ),
  },
  {
    id: "literature",
    name: "Ngữ văn",
    short: "Văn",
    mastery: 96,
    trend: 4,
    chapters: chapters(
      "lit",
      [
        "Nghị luận xã hội",
        "Nghị luận văn học",
        "Thơ hiện đại",
        "Truyện ngắn",
        "Kịch",
        "Đọc hiểu",
      ],
      88,
    ),
  },
  {
    id: "english",
    name: "Tiếng Anh",
    short: "Anh",
    mastery: 52,
    trend: -2,
    chapters: chapters(
      "eng",
      [
        "Thì động từ",
        "Câu điều kiện",
        "Mệnh đề quan hệ",
        "Từ vựng học thuật",
        "Đọc hiểu",
        "Viết lại câu",
      ],
      52,
    ),
  },
  {
    id: "chemistry",
    name: "Hoá học",
    short: "Hoá",
    mastery: 73,
    trend: 8,
    chapters: chapters(
      "che",
      ["Este - Lipit", "Amin - Amino axit", "Polime", "Đại cương kim loại", "Sắt và hợp chất"],
      70,
    ),
  },
];

function buildDays(): DayLog[] {
  const out: DayLog[] = [];
  const today = new Date("2026-07-27T00:00:00Z");
  for (let i = 363; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86400000);
    const weekday = d.getUTCDay();
    const seasonal = 0.55 + 0.45 * ((363 - i) / 363);
    const weekendPenalty = weekday === 0 ? 0.35 : weekday === 6 ? 0.6 : 1;
    const roll = rand();
    const active = roll < 0.82 * seasonal * (weekendPenalty + 0.25);
    const minutes = active ? Math.round((25 + rand() * 155) * seasonal) : 0;
    out.push({
      date: d.toISOString().slice(0, 10),
      minutes,
      questions: minutes ? Math.round(minutes / 2.4 + rand() * 8) : 0,
      aiChats: minutes ? Math.round(rand() * 6) : 0,
      weakReviewed: minutes ? Math.round(rand() * 4) : 0,
    });
  }
  return out;
}

const days = buildDays();

function buildTimeline(): TimelinePoint[] {
  const points: TimelinePoint[] = [];
  const milestones: Record<number, string> = {
    2: "Bắt đầu lộ trình ôn thi",
    5: "Hoàn thành chuyên đề Đạo hàm",
    8: "Chuỗi học 30 ngày liên tiếp",
    11: "Vượt mốc 1000 câu đã giải",
  };
  const exams: Record<number, string> = {
    3: "Thi thử lần 1 — 6.8",
    7: "Thi thử lần 2 — 7.9",
    10: "Thi thử lần 3 — 8.6",
  };
  const labels = [
    "T8", "T9", "T10", "T11", "T12", "T1",
    "T2", "T3", "T4", "T5", "T6", "T7",
  ];
  for (let m = 0; m < 12; m++) {
    const slice = days.slice(m * 30, m * 30 + 30);
    const minutes = Math.round(
      slice.reduce((a, b) => a + b.minutes, 0) / Math.max(1, slice.length),
    );
    const consistency = Math.round(
      (slice.filter((d) => d.minutes > 0).length / Math.max(1, slice.length)) * 100,
    );
    points.push({
      date: slice[0]?.date ?? "",
      label: labels[m],
      minutes,
      score: Math.round((5.4 + m * 0.28 + rand() * 0.4) * 10) / 10,
      consistency,
      milestone: milestones[m],
      exam: exams[m],
    });
  }
  return points;
}

export const learner: Learner = {
  name: "Minh Anh",
  level: 14,
  xp: 2840,
  xpToNext: 3600,
  streak: 27,
  examName: "Kỳ thi THPT Quốc gia",
  examDaysLeft: 15,
  traits: [
    { key: "visual", label: "Trực quan", value: 88 },
    { key: "analytical", label: "Phân tích", value: 76 },
    { key: "memorization", label: "Ghi nhớ", value: 54 },
    { key: "logical", label: "Tư duy logic", value: 92 },
    { key: "practical", label: "Thực hành", value: 68 },
    { key: "fastLearner", label: "Tiếp thu nhanh", value: 81 },
    { key: "deepThinker", label: "Suy nghĩ sâu", value: 85 },
  ],
  subjects,
  days,
  timeline: buildTimeline(),
  evolution: [
    { key: "speed", label: "Tốc độ", before: 48, now: 79 },
    { key: "accuracy", label: "Độ chính xác", before: 61, now: 86 },
    { key: "confidence", label: "Sự tự tin", before: 40, now: 74 },
    { key: "focus", label: "Tập trung", before: 52, now: 83 },
    { key: "understanding", label: "Thấu hiểu", before: 55, now: 88 },
  ],
  badges: [
    { id: "b1", name: "Ngọn lửa 7 ngày", description: "Học liên tục 7 ngày", unlocked: true, icon: "flame" },
    { id: "b2", name: "Thợ săn đạo hàm", description: "Thành thạo chuyên đề Đạo hàm", unlocked: true, icon: "target" },
    { id: "b3", name: "Đêm không ngủ", description: "Học sau 23h ba lần", unlocked: true, icon: "moon" },
    { id: "b4", name: "Nghìn câu", description: "Giải 1000 câu hỏi", unlocked: true, icon: "check" },
    { id: "b5", name: "Bậc thầy Tích phân", description: "Đạt 95% chuyên đề Tích phân", unlocked: false, icon: "crown" },
    { id: "b6", name: "Chuỗi 30 ngày", description: "Học liên tục 30 ngày", unlocked: false, icon: "calendar" },
  ],
  mistakes: [
    {
      concept: "Tích phân từng phần",
      subject: "Toán học",
      severity: 82,
      suggestion: "Làm bộ 12 câu tích phân từng phần mức vận dụng",
      items: [
        { question: "∫x·ln(x)dx trên [1;e]", chose: "e²/2", correct: "(e²+1)/4", when: "2 ngày trước" },
        { question: "∫x·e^x dx trên [0;1]", chose: "e", correct: "1", when: "4 ngày trước" },
        { question: "Chọn u và dv phù hợp cho ∫x²·sinx dx", chose: "u = sinx", correct: "u = x²", when: "6 ngày trước" },
      ],
    },
    {
      concept: "Câu điều kiện hỗn hợp",
      subject: "Tiếng Anh",
      severity: 91,
      suggestion: "Ôn lại bảng công thức và làm 20 câu trắc nghiệm",
      items: [
        { question: "If I had studied, I ___ successful now.", chose: "would have been", correct: "would be", when: "hôm qua" },
        { question: "If she ___ tired, she would have joined.", chose: "wasn't", correct: "hadn't been", when: "3 ngày trước" },
      ],
    },
    {
      concept: "Dao động điều hoà — pha ban đầu",
      subject: "Vật lý",
      severity: 68,
      suggestion: "Vẽ vòng tròn lượng giác cho 8 bài mẫu",
      items: [
        { question: "Xác định φ khi t=0 vật ở biên âm", chose: "0", correct: "π", when: "hôm nay" },
        { question: "Thời gian ngắn nhất đi từ -A/2 đến A/2", chose: "T/4", correct: "T/6", when: "5 ngày trước" },
      ],
    },
  ],
  careers: [
    {
      id: "ds",
      name: "Khoa học dữ liệu",
      match: 94,
      description: "Kết hợp tư duy logic mạnh và khả năng trực quan hoá của bạn.",
      skills: ["Toán cao cấp", "Lập trình", "Thống kê", "Trực quan hoá"],
      schools: [
        { name: "ĐH Bách khoa Hà Nội", program: "Khoa học dữ liệu & AI", score: 27.5, match: 92 },
        { name: "ĐH Kinh tế Quốc dân", program: "Khoa học dữ liệu KT", score: 26.8, match: 88 },
      ],
    },
    {
      id: "se",
      name: "Kỹ thuật phần mềm",
      match: 87,
      description: "Phù hợp với khả năng tiếp thu nhanh và tư duy hệ thống.",
      skills: ["Thuật toán", "Hệ thống", "Tiếng Anh", "Làm việc nhóm"],
      schools: [
        { name: "ĐH Công nghệ - ĐHQGHN", program: "Kỹ thuật phần mềm", score: 26.9, match: 85 },
        { name: "ĐH FPT", program: "Kỹ thuật phần mềm", score: 24.0, match: 80 },
      ],
    },
    {
      id: "arch",
      name: "Kiến trúc",
      match: 71,
      description: "Điểm trực quan rất cao, nhưng cần luyện thêm kỹ năng vẽ.",
      skills: ["Hình học không gian", "Mỹ thuật", "Vật liệu"],
      schools: [
        { name: "ĐH Xây dựng Hà Nội", program: "Kiến trúc", score: 24.2, match: 70 },
      ],
    },
  ],
  schedule: [
    { time: "07:30", title: "Ôn Tích phân từng phần", subject: "Toán học", done: true },
    { time: "09:00", title: "20 câu Dao động cơ", subject: "Vật lý", done: true },
    { time: "14:00", title: "Viết mở bài NLXH", subject: "Ngữ văn", done: false },
    { time: "16:30", title: "Câu điều kiện hỗn hợp", subject: "Tiếng Anh", done: false },
    { time: "20:00", title: "Đề thi thử số 4", subject: "Tổng hợp", done: false },
  ],
};

export const strongest = [...subjects].sort((a, b) => b.mastery - a.mastery)[0];
export const weakest = [...subjects].sort((a, b) => a.mastery - b.mastery)[0];
