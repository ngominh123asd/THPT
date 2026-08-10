// ─── Types ────────────────────────────────────────────────────────────────────

export type Difficulty = "easy" | "medium" | "hard";

export type Question = {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explain: string;
  topic: string;
  difficulty: Difficulty;
  year: number;
};

export type MockExam = {
  id: string;
  title: string;
  subject: string;
  year: number;
  duration: number; // minutes
  questions: Question[];
  isMixed?: boolean;
  sourceYears?: number[];
};

export type TemplateSlot = {
  topic: string;
  difficulty: Difficulty;
  count: number;
};

export type ExamTemplate = {
  subject: string;
  totalQuestions: number;
  duration: number;
  slots: TemplateSlot[];
};

// ─── Exam Templates ───────────────────────────────────────────────────────────

export const EXAM_TEMPLATES: ExamTemplate[] = [
  {
    subject: "Toán",
    totalQuestions: 10,
    duration: 90,
    slots: [
      { topic: "Hàm số", difficulty: "easy", count: 1 },
      { topic: "Hàm số", difficulty: "medium", count: 1 },
      { topic: "Hàm số", difficulty: "hard", count: 1 },
      { topic: "Tích phân", difficulty: "easy", count: 1 },
      { topic: "Tích phân", difficulty: "medium", count: 1 },
      { topic: "Tích phân", difficulty: "hard", count: 1 },
      { topic: "Hình học không gian", difficulty: "easy", count: 1 },
      { topic: "Hình học không gian", difficulty: "medium", count: 1 },
      { topic: "Xác suất – Thống kê", difficulty: "easy", count: 1 },
      { topic: "Xác suất – Thống kê", difficulty: "medium", count: 1 },
    ],
  },
  {
    subject: "Vật lý",
    totalQuestions: 10,
    duration: 50,
    slots: [
      { topic: "Dao động cơ", difficulty: "easy", count: 1 },
      { topic: "Dao động cơ", difficulty: "medium", count: 1 },
      { topic: "Dao động cơ", difficulty: "hard", count: 1 },
      { topic: "Sóng cơ", difficulty: "easy", count: 1 },
      { topic: "Sóng cơ", difficulty: "medium", count: 1 },
      { topic: "Điện xoay chiều", difficulty: "easy", count: 1 },
      { topic: "Điện xoay chiều", difficulty: "medium", count: 1 },
      { topic: "Điện xoay chiều", difficulty: "hard", count: 1 },
      { topic: "Lượng tử ánh sáng", difficulty: "easy", count: 1 },
      { topic: "Lượng tử ánh sáng", difficulty: "medium", count: 1 },
    ],
  },
  {
    subject: "Tiếng Anh",
    totalQuestions: 10,
    duration: 60,
    slots: [
      { topic: "Grammar", difficulty: "easy", count: 1 },
      { topic: "Grammar", difficulty: "medium", count: 1 },
      { topic: "Grammar", difficulty: "hard", count: 1 },
      { topic: "Vocabulary", difficulty: "easy", count: 1 },
      { topic: "Vocabulary", difficulty: "medium", count: 1 },
      { topic: "Reading", difficulty: "easy", count: 1 },
      { topic: "Reading", difficulty: "medium", count: 1 },
      { topic: "Reading", difficulty: "hard", count: 1 },
      { topic: "Phonetics", difficulty: "easy", count: 1 },
      { topic: "Phonetics", difficulty: "medium", count: 1 },
    ],
  },
];

// ─── Sample Questions ─────────────────────────────────────────────────────────

const MATH_QUESTIONS: Question[] = [
  // 2023
  { id: "m23-01", prompt: "Hàm số y = x³ − 3x + 2 đạt cực đại tại điểm nào?", options: ["x = −1", "x = 1", "x = 0", "x = 2"], answer: 0, explain: "y' = 3x² − 3 = 0 ⇒ x = ±1. y'' = 6x, y''(−1) = −6 < 0 nên x = −1 là cực đại.", topic: "Hàm số", difficulty: "easy", year: 2023 },
  { id: "m23-02", prompt: "Đồ thị hàm số y = (2x+1)/(x−1) có tiệm cận đứng và tiệm cận ngang lần lượt là?", options: ["x = 1, y = 2", "x = −1, y = 2", "x = 1, y = −2", "x = −1, y = −2"], answer: 0, explain: "Tiệm cận đứng: x = 1. Tiệm cận ngang: y = lim(x→∞) 2x/x = 2.", topic: "Hàm số", difficulty: "medium", year: 2023 },
  { id: "m23-03", prompt: "Tìm m để hàm số y = x⁴ − 2mx² + 1 có ba cực trị tạo thành tam giác đều.", options: ["m = 3", "m = √3", "m = 3/√4·3", "m = ³√3"], answer: 3, explain: "Hàm số có 3 cực trị khi m > 0. Điều kiện tam giác đều dẫn đến m = ³√3.", topic: "Hàm số", difficulty: "hard", year: 2023 },
  { id: "m23-04", prompt: "Tính ∫₀¹ x·eˣ dx.", options: ["1", "e − 1", "e", "e/2"], answer: 0, explain: "Tích phân từng phần: u = x, dv = eˣdx. Kết quả = [x·eˣ − eˣ]₀¹ = 1.", topic: "Tích phân", difficulty: "easy", year: 2023 },
  { id: "m23-05", prompt: "Tính ∫₀^(π/2) sin²x dx.", options: ["π/4", "π/2", "1", "1/2"], answer: 0, explain: "sin²x = (1 − cos2x)/2. Tích phân = [x/2 − sin2x/4]₀^(π/2) = π/4.", topic: "Tích phân", difficulty: "medium", year: 2023 },
  { id: "m23-06", prompt: "Tính thể tích vật thể tròn xoay khi quay hình phẳng giới hạn bởi y = √x, y = 0, x = 4 quanh Ox.", options: ["8π", "4π", "16π/3", "2π"], answer: 0, explain: "V = π∫₀⁴ (√x)² dx = π∫₀⁴ x dx = π·[x²/2]₀⁴ = 8π.", topic: "Tích phân", difficulty: "hard", year: 2023 },
  { id: "m23-07", prompt: "Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA ⊥ (ABCD), SA = a. Tính thể tích khối chóp.", options: ["a³/3", "a³/2", "a³", "2a³/3"], answer: 0, explain: "V = (1/3)·S_đáy·h = (1/3)·a²·a = a³/3.", topic: "Hình học không gian", difficulty: "easy", year: 2023 },
  { id: "m23-08", prompt: "Cho hình chóp S.ABC có SA = SB = SC = a, tam giác ABC đều cạnh a. Tính khoảng cách từ S đến (ABC).", options: ["a√6/3", "a√3/3", "a/√3", "a√2/2"], answer: 0, explain: "Chân đường cao H là tâm tam giác đều. AH = a√3/3. SH² = SA² − AH² = a² − a²/3 = 2a²/3 ⇒ SH = a√6/3.", topic: "Hình học không gian", difficulty: "medium", year: 2023 },
  { id: "m23-09", prompt: "Gieo xúc xắc 2 lần. Xác suất để tổng hai mặt bằng 7 là?", options: ["1/6", "5/36", "1/9", "7/36"], answer: 0, explain: "Các tổ hợp cho tổng = 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6/36 = 1/6.", topic: "Xác suất – Thống kê", difficulty: "easy", year: 2023 },
  { id: "m23-10", prompt: "Một lớp có 20 học sinh nam và 15 học sinh nữ. Chọn ngẫu nhiên 3 học sinh. Xác suất chọn được ít nhất 1 nữ là?", options: ["1 − C(20,3)/C(35,3)", "C(15,1)·C(20,2)/C(35,3)", "C(15,3)/C(35,3)", "15/35"], answer: 0, explain: "P(≥1 nữ) = 1 − P(0 nữ) = 1 − C(20,3)/C(35,3).", topic: "Xác suất – Thống kê", difficulty: "medium", year: 2023 },

  // 2024
  { id: "m24-01", prompt: "Hàm số y = −x³ + 3x² − 1 đồng biến trên khoảng nào?", options: ["(0; 2)", "(−∞; 0)", "(2; +∞)", "(−1; 3)"], answer: 0, explain: "y' = −3x² + 6x = −3x(x − 2). y' > 0 khi 0 < x < 2.", topic: "Hàm số", difficulty: "easy", year: 2024 },
  { id: "m24-02", prompt: "Tìm số đường tiệm cận của đồ thị hàm số y = (x² − 1)/(x² − 4).", options: ["3", "2", "4", "1"], answer: 0, explain: "Tiệm cận đứng: x = 2, x = −2. Tiệm cận ngang: y = 1. Tổng: 3.", topic: "Hàm số", difficulty: "medium", year: 2024 },
  { id: "m24-03", prompt: "Tìm giá trị lớn nhất của hàm số y = x⁴ − 2x² + 3 trên [−2; 3].", options: ["66", "3", "11", "2"], answer: 0, explain: "y'= 4x³ − 4x = 0 ⇒ x ∈ {−1, 0, 1}. So sánh y(−2)=11, y(−1)=2, y(0)=3, y(1)=2, y(3)=66. Max = 66.", topic: "Hàm số", difficulty: "hard", year: 2024 },
  { id: "m24-04", prompt: "Nguyên hàm của f(x) = 3x² + 2x là?", options: ["x³ + x² + C", "6x + 2 + C", "x³ + x + C", "3x³ + x² + C"], answer: 0, explain: "∫(3x² + 2x)dx = x³ + x² + C.", topic: "Tích phân", difficulty: "easy", year: 2024 },
  { id: "m24-05", prompt: "Tính ∫₁ᵉ (ln x)/x dx.", options: ["1/2", "1", "1/e", "e − 1"], answer: 0, explain: "Đặt t = ln x, dt = dx/x. ∫₀¹ t dt = 1/2.", topic: "Tích phân", difficulty: "medium", year: 2024 },
  { id: "m24-06", prompt: "Tính diện tích hình phẳng giới hạn bởi y = x² và y = 2x.", options: ["4/3", "2/3", "1", "8/3"], answer: 0, explain: "Giao điểm: x² = 2x ⇒ x = 0, 2. S = ∫₀² (2x − x²)dx = [x² − x³/3]₀² = 4/3.", topic: "Tích phân", difficulty: "hard", year: 2024 },
  { id: "m24-07", prompt: "Cho hình hộp chữ nhật ABCD.A'B'C'D' có AB = 3, AD = 4, AA' = 5. Tính đường chéo AC'.", options: ["5√2", "√50", "√34", "√41"], answer: 0, explain: "AC' = √(AB² + AD² + AA'²) = √(9 + 16 + 25) = √50 = 5√2.", topic: "Hình học không gian", difficulty: "easy", year: 2024 },
  { id: "m24-08", prompt: "Cho hình chóp S.ABCD có đáy là hình thoi cạnh a, SA ⊥ (ABCD), góc BAD = 60°. Tính diện tích đáy.", options: ["a²√3/2", "a²", "a²√3", "a²/2"], answer: 0, explain: "S = a²·sin(60°) = a²·√3/2.", topic: "Hình học không gian", difficulty: "medium", year: 2024 },
  { id: "m24-09", prompt: "Chọn ngẫu nhiên 2 số khác nhau từ {1, 2, 3, 4, 5}. Xác suất tổng 2 số là số chẵn?", options: ["2/5", "3/5", "1/2", "4/10"], answer: 0, explain: "Tổng chẵn khi cả hai cùng chẵn hoặc cùng lẻ. C(3,2) + C(2,2) = 3 + 1 = 4. P = 4/C(5,2) = 4/10 = 2/5.", topic: "Xác suất – Thống kê", difficulty: "easy", year: 2024 },
  { id: "m24-10", prompt: "Một hộp có 5 bi đỏ, 3 bi xanh. Lấy lần lượt 2 bi không hoàn lại. Xác suất bi thứ 2 là bi đỏ?", options: ["5/8", "4/7", "5/7", "20/56"], answer: 0, explain: "P = P(Đ₁)·P(Đ₂|Đ₁) + P(X₁)·P(Đ₂|X₁) = (5/8)(4/7) + (3/8)(5/7) = 35/56 = 5/8.", topic: "Xác suất – Thống kê", difficulty: "medium", year: 2024 },

  // 2025
  { id: "m25-01", prompt: "Hàm số nào sau đây nghịch biến trên ℝ?", options: ["y = −x³ + 1", "y = x³ − 3x", "y = x⁴ − 2x²", "y = −x² + 1"], answer: 0, explain: "y = −x³ + 1 có y' = −3x² ≤ 0 ∀x, dấu = chỉ tại x = 0 ⇒ nghịch biến trên ℝ.", topic: "Hàm số", difficulty: "easy", year: 2025 },
  { id: "m25-02", prompt: "Đường cong y = x³ − 3x² + 2 có bao nhiêu điểm uốn?", options: ["1", "2", "0", "3"], answer: 0, explain: "y'' = 6x − 6 = 0 ⇒ x = 1. y'' đổi dấu qua x = 1 ⇒ có đúng 1 điểm uốn.", topic: "Hàm số", difficulty: "medium", year: 2025 },
  { id: "m25-03", prompt: "Cho hàm số y = ax³ + bx² + cx + d có đồ thị như hình vẽ. Khẳng định nào đúng?", options: ["a > 0, b < 0", "a < 0, b > 0", "a > 0, b > 0", "a < 0, b < 0"], answer: 1, explain: "Đồ thị đi từ trên xuống dưới (hệ số bậc cao âm) ⇒ a < 0. Cực đại nằm bên phải trục Oy ⇒ b > 0.", topic: "Hàm số", difficulty: "hard", year: 2025 },
  { id: "m25-04", prompt: "Tính ∫₀² (2x + 1) dx.", options: ["6", "4", "5", "8"], answer: 0, explain: "∫₀² (2x + 1)dx = [x² + x]₀² = 4 + 2 = 6.", topic: "Tích phân", difficulty: "easy", year: 2025 },
  { id: "m25-05", prompt: "Tính ∫₀¹ x/(x²+1) dx.", options: ["ln√2", "ln2", "1/2", "π/4"], answer: 0, explain: "Đặt t = x²+1. ∫₁² dt/(2t) = (1/2)ln2 = ln√2.", topic: "Tích phân", difficulty: "medium", year: 2025 },
  { id: "m25-06", prompt: "Tính ∫₀^π x·sin(x) dx.", options: ["π", "2π", "2", "π/2"], answer: 0, explain: "Tích phân từng phần: u = x, dv = sinx dx. I = [−x·cosx]₀^π + ∫₀^π cosx dx = π + 0 = π.", topic: "Tích phân", difficulty: "hard", year: 2025 },
  { id: "m25-07", prompt: "Thể tích khối cầu bán kính R = 3 là?", options: ["36π", "27π", "108π", "12π"], answer: 0, explain: "V = (4/3)πR³ = (4/3)π·27 = 36π.", topic: "Hình học không gian", difficulty: "easy", year: 2025 },
  { id: "m25-08", prompt: "Cho tứ diện ABCD có AB = AC = AD = a và BA⊥AC, BA⊥AD, AC⊥AD. Tính thể tích.", options: ["a³/6", "a³/3", "a³/2", "a³√2/6"], answer: 0, explain: "Ba cạnh đôi một vuông góc ⇒ V = (1/6)·a·a·a = a³/6.", topic: "Hình học không gian", difficulty: "medium", year: 2025 },
  { id: "m25-09", prompt: "Xác suất để gieo đồng xu 3 lần được ít nhất 1 mặt sấp là?", options: ["7/8", "3/8", "1/2", "5/8"], answer: 0, explain: "P(≥1 sấp) = 1 − P(0 sấp) = 1 − (1/2)³ = 7/8.", topic: "Xác suất – Thống kê", difficulty: "easy", year: 2025 },
  { id: "m25-10", prompt: "Phương sai của mẫu số liệu {2, 4, 4, 4, 6} là?", options: ["1,6", "2", "1,2", "0,8"], answer: 0, explain: "x̄ = 20/5 = 4. S² = [(2−4)² + 3·(4−4)² + (6−4)²]/5 = 8/5 = 1,6.", topic: "Xác suất – Thống kê", difficulty: "medium", year: 2025 },
];

const PHYSICS_QUESTIONS: Question[] = [
  // 2023
  { id: "p23-01", prompt: "Vật dao động điều hoà với phương trình x = 5cos(2πt) cm. Biên độ dao động là?", options: ["5 cm", "2π cm", "10 cm", "2,5 cm"], answer: 0, explain: "Biên độ A = 5 cm (hệ số trước cos).", topic: "Dao động cơ", difficulty: "easy", year: 2023 },
  { id: "p23-02", prompt: "Vật DĐĐH, thời gian ngắn nhất đi từ −A/2 đến A/2 là?", options: ["T/6", "T/4", "T/8", "T/12"], answer: 0, explain: "Góc quét tương ứng: từ −π/6 đến π/6 = π/3 = 60° ⇒ t = T/6.", topic: "Dao động cơ", difficulty: "medium", year: 2023 },
  { id: "p23-03", prompt: "Con lắc lò xo treo thẳng đứng, khi vật ở VTCB lò xo giãn 4cm. Lấy g = 10 m/s². Chu kỳ dao động là?", options: ["0,4s", "0,2s", "0,8s", "1s"], answer: 0, explain: "Δl = 4cm = 0,04m. T = 2π√(Δl/g) = 2π√(0,04/10) ≈ 0,4s.", topic: "Dao động cơ", difficulty: "hard", year: 2023 },
  { id: "p23-04", prompt: "Sóng cơ có tần số 50 Hz, tốc độ truyền 100 m/s. Bước sóng là?", options: ["2 m", "0,5 m", "50 m", "5000 m"], answer: 0, explain: "λ = v/f = 100/50 = 2 m.", topic: "Sóng cơ", difficulty: "easy", year: 2023 },
  { id: "p23-05", prompt: "Hai nguồn kết hợp cùng pha cách nhau 10 cm trên mặt nước, bước sóng 2 cm. Số vân cực đại trên đoạn nối hai nguồn là?", options: ["11", "9", "10", "5"], answer: 0, explain: "Số cực đại: −d/λ ≤ k ≤ d/λ ⇒ −5 ≤ k ≤ 5 ⇒ 11 vân.", topic: "Sóng cơ", difficulty: "medium", year: 2023 },
  { id: "p23-06", prompt: "Đoạn mạch RLC nối tiếp có R = 100Ω, đặt điện áp u = 200cos(100πt) V. Khi cộng hưởng, cường độ dòng điện cực đại là?", options: ["2 A", "√2 A", "1 A", "200 A"], answer: 0, explain: "Khi cộng hưởng: Z = R. I₀ = U₀/R = 200/100 = 2 A.", topic: "Điện xoay chiều", difficulty: "easy", year: 2023 },
  { id: "p23-07", prompt: "Đoạn mạch RLC nối tiếp, R = 40Ω, Z_L = 60Ω, Z_C = 30Ω. Tổng trở của mạch là?", options: ["50 Ω", "130 Ω", "40 Ω", "70 Ω"], answer: 0, explain: "Z = √(R² + (Z_L − Z_C)²) = √(1600 + 900) = √2500 = 50 Ω.", topic: "Điện xoay chiều", difficulty: "medium", year: 2023 },
  { id: "p23-08", prompt: "Mạch RLC nối tiếp, thay đổi C để U_C max. Khi đó Z_C bằng?", options: ["(R² + Z_L²)/Z_L", "Z_L", "R", "R² /Z_L"], answer: 0, explain: "U_C max khi Z_C = (R² + Z_L²)/Z_L.", topic: "Điện xoay chiều", difficulty: "hard", year: 2023 },
  { id: "p23-09", prompt: "Công thoát của kim loại là 2 eV. Giới hạn quang điện của kim loại đó là?", options: ["0,62 μm", "0,42 μm", "0,31 μm", "1,24 μm"], answer: 0, explain: "λ₀ = hc/A = (6,625·10⁻³⁴ · 3·10⁸) / (2·1,6·10⁻¹⁹) ≈ 0,62 μm.", topic: "Lượng tử ánh sáng", difficulty: "easy", year: 2023 },
  { id: "p23-10", prompt: "Chiếu photon có năng lượng 5 eV vào kim loại có công thoát 2 eV. Động năng ban đầu cực đại của electron quang điện là?", options: ["3 eV", "2 eV", "5 eV", "7 eV"], answer: 0, explain: "W_đ = ε − A = 5 − 2 = 3 eV.", topic: "Lượng tử ánh sáng", difficulty: "medium", year: 2023 },

  // 2024
  { id: "p24-01", prompt: "Dao động điều hoà có phương trình x = 4cos(πt + π/3) cm. Pha ban đầu là?", options: ["π/3", "π", "4", "π/3 + πt"], answer: 0, explain: "Pha ban đầu φ = π/3 rad.", topic: "Dao động cơ", difficulty: "easy", year: 2024 },
  { id: "p24-02", prompt: "Vật DĐĐH với A = 10 cm, T = 2s. Tốc độ cực đại của vật là?", options: ["10π cm/s", "20π cm/s", "5π cm/s", "π cm/s"], answer: 0, explain: "v_max = ωA = (2π/T)·A = π·10 = 10π cm/s.", topic: "Dao động cơ", difficulty: "medium", year: 2024 },
  { id: "p24-03", prompt: "Hai dao động điều hoà cùng phương, cùng tần số, cùng biên độ A, lệch pha nhau 2π/3. Biên độ dao động tổng hợp là?", options: ["A", "A√2", "A√3", "2A"], answer: 0, explain: "A_tổng = 2A·cos(Δφ/2) = 2A·cos(π/3) = 2A·(1/2) = A.", topic: "Dao động cơ", difficulty: "hard", year: 2024 },
  { id: "p24-04", prompt: "Sóng dọc là sóng có phương dao động:", options: ["trùng với phương truyền", "vuông góc phương truyền", "tạo góc 45°", "bất kỳ"], answer: 0, explain: "Sóng dọc: phương dao động trùng với phương truyền sóng.", topic: "Sóng cơ", difficulty: "easy", year: 2024 },
  { id: "p24-05", prompt: "Sóng dừng trên dây dài 1,2 m, hai đầu cố định, có 3 bụng sóng. Bước sóng là?", options: ["0,8 m", "0,4 m", "1,2 m", "2,4 m"], answer: 0, explain: "L = n·λ/2 ⇒ λ = 2L/n = 2·1,2/3 = 0,8 m.", topic: "Sóng cơ", difficulty: "medium", year: 2024 },
  { id: "p24-06", prompt: "Điện áp xoay chiều u = 220√2·cos(100πt) V. Giá trị hiệu dụng là?", options: ["220 V", "220√2 V", "110 V", "110√2 V"], answer: 0, explain: "U = U₀/√2 = 220√2/√2 = 220 V.", topic: "Điện xoay chiều", difficulty: "easy", year: 2024 },
  { id: "p24-07", prompt: "Mạch chỉ có tụ điện C = 10⁻⁴/π F, đặt u = 100cos(100πt) V. Dung kháng là?", options: ["100 Ω", "50 Ω", "200 Ω", "1/π Ω"], answer: 0, explain: "Z_C = 1/(ωC) = 1/(100π · 10⁻⁴/π) = 1/0,01 = 100 Ω.", topic: "Điện xoay chiều", difficulty: "medium", year: 2024 },
  { id: "p24-08", prompt: "Máy biến áp lý tưởng có N₁/N₂ = 5. Nếu U₁ = 110V thì U₂ = ?", options: ["22 V", "550 V", "11 V", "55 V"], answer: 0, explain: "U₂ = U₁·N₂/N₁ = 110/5 = 22 V.", topic: "Điện xoay chiều", difficulty: "hard", year: 2024 },
  { id: "p24-09", prompt: "Lượng tử ánh sáng (photon) có bước sóng λ thì năng lượng là?", options: ["hc/λ", "hλ/c", "λ/(hc)", "hcλ"], answer: 0, explain: "ε = hf = hc/λ.", topic: "Lượng tử ánh sáng", difficulty: "easy", year: 2024 },
  { id: "p24-10", prompt: "Trong thí nghiệm quang điện, khi tăng cường độ ánh sáng chiếu tới thì:", options: ["số electron tăng, động năng max không đổi", "số electron không đổi, Wđ tăng", "cả hai tăng", "cả hai không đổi"], answer: 0, explain: "Tăng cường độ ⇒ tăng số photon ⇒ tăng số electron. Wđ max chỉ phụ thuộc bước sóng.", topic: "Lượng tử ánh sáng", difficulty: "medium", year: 2024 },

  // 2025
  { id: "p25-01", prompt: "Trong dao động điều hoà, đại lượng nào không đổi theo thời gian?", options: ["Biên độ", "Li độ", "Vận tốc", "Gia tốc"], answer: 0, explain: "Biên độ A là hằng số, không thay đổi theo thời gian.", topic: "Dao động cơ", difficulty: "easy", year: 2025 },
  { id: "p25-02", prompt: "Năng lượng dao động điều hoà tỉ lệ với:", options: ["bình phương biên độ", "biên độ", "tần số", "chu kỳ"], answer: 0, explain: "E = (1/2)kA² = (1/2)mω²A² → tỉ lệ A².", topic: "Dao động cơ", difficulty: "medium", year: 2025 },
  { id: "p25-03", prompt: "Con lắc đơn dao động nhỏ, khi tăng chiều dài gấp 4 lần thì chu kỳ:", options: ["tăng 2 lần", "tăng 4 lần", "giảm 2 lần", "không đổi"], answer: 0, explain: "T = 2π√(l/g). l → 4l ⇒ T → 2T.", topic: "Dao động cơ", difficulty: "hard", year: 2025 },
  { id: "p25-04", prompt: "Sóng ngang là sóng có phương dao động:", options: ["vuông góc phương truyền", "trùng phương truyền", "tạo góc 30°", "bất kỳ"], answer: 0, explain: "Sóng ngang: phương dao động vuông góc với phương truyền.", topic: "Sóng cơ", difficulty: "easy", year: 2025 },
  { id: "p25-05", prompt: "Hai điểm trên phương truyền sóng cách nhau λ/2 thì dao động:", options: ["ngược pha", "cùng pha", "vuông pha", "lệch pha π/4"], answer: 0, explain: "Δφ = 2π·d/λ = 2π·(λ/2)/λ = π ⇒ ngược pha.", topic: "Sóng cơ", difficulty: "medium", year: 2025 },
  { id: "p25-06", prompt: "Đoạn mạch chỉ có cuộn cảm thuần L, dòng điện:", options: ["trễ pha π/2 so với điện áp", "sớm pha π/2 so với điện áp", "cùng pha điện áp", "ngược pha điện áp"], answer: 0, explain: "Mạch thuần L: u sớm pha π/2 so với i, tức i trễ pha π/2 so với u.", topic: "Điện xoay chiều", difficulty: "easy", year: 2025 },
  { id: "p25-07", prompt: "Hệ số công suất của đoạn mạch RLC nối tiếp là?", options: ["cosφ = R/Z", "cosφ = Z/R", "cosφ = L/R", "cosφ = C/R"], answer: 0, explain: "cosφ = R/Z là công thức hệ số công suất.", topic: "Điện xoay chiều", difficulty: "medium", year: 2025 },
  { id: "p25-08", prompt: "Trong mạch RLC nối tiếp, hiện tượng cộng hưởng xảy ra khi:", options: ["Z_L = Z_C", "Z_L = R", "Z_C = R", "Z_L + Z_C = R"], answer: 0, explain: "Cộng hưởng khi Z_L = Z_C, tức ω²LC = 1.", topic: "Điện xoay chiều", difficulty: "hard", year: 2025 },
  { id: "p25-09", prompt: "Hiện tượng quang điện là hiện tượng:", options: ["electron bứt ra khỏi bề mặt kim loại khi chiếu ánh sáng", "phát sáng khi đốt nóng", "khúc xạ ánh sáng", "giao thoa ánh sáng"], answer: 0, explain: "Quang điện: ánh sáng có bước sóng đủ ngắn chiếu vào kim loại → electron bứt ra.", topic: "Lượng tử ánh sáng", difficulty: "easy", year: 2025 },
  { id: "p25-10", prompt: "Theo thuyết lượng tử, phát biểu nào đúng?", options: ["Photon luôn chuyển động với tốc độ c trong chân không", "Photon có thể đứng yên", "Năng lượng photon phụ thuộc cường độ sáng", "Photon có khối lượng nghỉ"], answer: 0, explain: "Photon là hạt của ánh sáng, luôn chuyển động với tốc độ c = 3·10⁸ m/s trong chân không.", topic: "Lượng tử ánh sáng", difficulty: "medium", year: 2025 },
];

const ENGLISH_QUESTIONS: Question[] = [
  // 2023
  { id: "e23-01", prompt: "If I ___ you, I would accept the offer.", options: ["were", "am", "was being", "be"], answer: 0, explain: "Câu điều kiện loại 2: If + S + were/V-ed, S + would + V.", topic: "Grammar", difficulty: "easy", year: 2023 },
  { id: "e23-02", prompt: "She suggested that he ___ a doctor.", options: ["see", "sees", "saw", "seeing"], answer: 0, explain: "suggest that + S + V nguyên thể (subjunctive mood).", topic: "Grammar", difficulty: "medium", year: 2023 },
  { id: "e23-03", prompt: "Not until he arrived ___ the truth.", options: ["did I learn", "I learned", "I did learn", "had I learn"], answer: 0, explain: "Not until + clause, auxiliary + S + V (đảo ngữ với Not until).", topic: "Grammar", difficulty: "hard", year: 2023 },
  { id: "e23-04", prompt: "The word 'benevolent' is closest in meaning to:", options: ["kind", "cruel", "strict", "lazy"], answer: 0, explain: "Benevolent = nhân từ, tốt bụng = kind.", topic: "Vocabulary", difficulty: "easy", year: 2023 },
  { id: "e23-05", prompt: "Choose the word that is OPPOSITE in meaning to 'abundant':", options: ["scarce", "plentiful", "sufficient", "ample"], answer: 0, explain: "Abundant = dồi dào. Trái nghĩa: scarce = khan hiếm.", topic: "Vocabulary", difficulty: "medium", year: 2023 },
  { id: "e23-06", prompt: "According to the passage, what is the main cause of deforestation?", options: ["Agricultural expansion", "Urbanization", "Mining", "Tourism"], answer: 0, explain: "Bài đọc chỉ ra nông nghiệp mở rộng là nguyên nhân chính.", topic: "Reading", difficulty: "easy", year: 2023 },
  { id: "e23-07", prompt: "The word 'they' in paragraph 2 refers to:", options: ["researchers", "forests", "animals", "governments"], answer: 0, explain: "Dựa vào ngữ cảnh đoạn 2, 'they' chỉ 'researchers'.", topic: "Reading", difficulty: "medium", year: 2023 },
  { id: "e23-08", prompt: "Which of the following best summarizes the passage?", options: ["Climate change requires global cooperation", "Technology solves all problems", "Education is unnecessary", "Forests are unimportant"], answer: 0, explain: "Ý chính của bài: biến đổi khí hậu cần sự hợp tác toàn cầu.", topic: "Reading", difficulty: "hard", year: 2023 },
  { id: "e23-09", prompt: "Choose the word whose underlined part is pronounced differently: 'breathe', 'teeth', 'beneath', 'wreath'.", options: ["breathe", "teeth", "beneath", "wreath"], answer: 0, explain: "'Breathe' có /ð/, các từ còn lại có /θ/.", topic: "Phonetics", difficulty: "easy", year: 2023 },
  { id: "e23-10", prompt: "Choose the word that has a different stress pattern: 'develop', 'imagine', 'consider', 'introduce'.", options: ["introduce", "develop", "imagine", "consider"], answer: 0, explain: "'Introduce' nhấn âm 3 (ooBIG), các từ khác nhấn âm 2.", topic: "Phonetics", difficulty: "medium", year: 2023 },

  // 2024
  { id: "e24-01", prompt: "I wish I ___ harder when I was in school.", options: ["had studied", "studied", "have studied", "study"], answer: 0, explain: "Wish + past perfect để diễn tả ước muốn về quá khứ.", topic: "Grammar", difficulty: "easy", year: 2024 },
  { id: "e24-02", prompt: "The manager demanded that all employees ___ on time.", options: ["arrive", "arrived", "arriving", "arrives"], answer: 0, explain: "demand that + S + V nguyên thể (subjunctive).", topic: "Grammar", difficulty: "medium", year: 2024 },
  { id: "e24-03", prompt: "If I had studied harder, I ___ more confident now.", options: ["would be", "would have been", "will be", "had been"], answer: 0, explain: "Câu điều kiện hỗn hợp: If + had V-ed (quá khứ), would + V (hiện tại).", topic: "Grammar", difficulty: "hard", year: 2024 },
  { id: "e24-04", prompt: "The word 'deteriorate' means:", options: ["worsen", "improve", "maintain", "create"], answer: 0, explain: "Deteriorate = trở nên tồi tệ hơn = worsen.", topic: "Vocabulary", difficulty: "easy", year: 2024 },
  { id: "e24-05", prompt: "He was so ___ that he could not utter a single word.", options: ["overwhelmed", "underwhelmed", "overwhelming", "overwhelm"], answer: 0, explain: "Overwhelmed (adj): choáng ngợp — dùng cho người.", topic: "Vocabulary", difficulty: "medium", year: 2024 },
  { id: "e24-06", prompt: "What does the author imply in the last paragraph?", options: ["Technology alone cannot solve environmental issues", "Technology is the only solution", "Governments should not intervene", "Individual effort is useless"], answer: 0, explain: "Tác giả ngụ ý rằng công nghệ cần kết hợp với các nỗ lực khác.", topic: "Reading", difficulty: "easy", year: 2024 },
  { id: "e24-07", prompt: "The phrase 'take its toll' in line 8 is closest in meaning to:", options: ["cause damage", "make progress", "take a break", "gain benefit"], answer: 0, explain: "Take its toll = gây tổn hại, ảnh hưởng tiêu cực.", topic: "Reading", difficulty: "medium", year: 2024 },
  { id: "e24-08", prompt: "Which statement is TRUE according to the passage?", options: ["Renewable energy use is growing", "Fossil fuels are unlimited", "Pollution is decreasing globally", "Water scarcity is not a concern"], answer: 0, explain: "Bài đọc xác nhận năng lượng tái tạo đang tăng trưởng.", topic: "Reading", difficulty: "hard", year: 2024 },
  { id: "e24-09", prompt: "Choose the word whose underlined part is pronounced differently: 'loved', 'watched', 'stopped', 'laughed'.", options: ["loved", "watched", "stopped", "laughed"], answer: 0, explain: "'Loved' có /d/, các từ khác có /t/.", topic: "Phonetics", difficulty: "easy", year: 2024 },
  { id: "e24-10", prompt: "Choose the word that has a different stress pattern: 'economy', 'photography', 'echnology', 'television'.", options: ["television", "economy", "photography", "technology"], answer: 0, explain: "'Television' nhấn âm 1, các từ khác nhấn âm 2.", topic: "Phonetics", difficulty: "medium", year: 2024 },

  // 2025
  { id: "e25-01", prompt: "She ___ English for 5 years by next June.", options: ["will have been learning", "will learn", "has learned", "is learning"], answer: 0, explain: "By + thời điểm tương lai + for + khoảng thời gian → Future Perfect Continuous.", topic: "Grammar", difficulty: "easy", year: 2025 },
  { id: "e25-02", prompt: "He acts as if he ___ the boss.", options: ["were", "is", "has been", "will be"], answer: 0, explain: "As if + past subjunctive (were) để diễn tả giả định trái thực tại.", topic: "Grammar", difficulty: "medium", year: 2025 },
  { id: "e25-03", prompt: "Hardly had she arrived ___ the meeting started.", options: ["when", "than", "then", "that"], answer: 0, explain: "Hardly … when: cấu trúc đảo ngữ diễn tả hai hành động liên tiếp.", topic: "Grammar", difficulty: "hard", year: 2025 },
  { id: "e25-04", prompt: "'Sustainable' is closest in meaning to:", options: ["maintainable", "temporary", "destructive", "wasteful"], answer: 0, explain: "Sustainable = bền vững = maintainable.", topic: "Vocabulary", difficulty: "easy", year: 2025 },
  { id: "e25-05", prompt: "The antonym of 'transparent' is:", options: ["opaque", "clear", "visible", "obvious"], answer: 0, explain: "Transparent = trong suốt. Trái nghĩa: opaque = mờ đục.", topic: "Vocabulary", difficulty: "medium", year: 2025 },
  { id: "e25-06", prompt: "What is the main topic of the passage?", options: ["The impact of social media on youth", "History of the internet", "How to use smartphones", "Benefits of gaming"], answer: 0, explain: "Chủ đề chính: tác động của mạng xã hội đến giới trẻ.", topic: "Reading", difficulty: "easy", year: 2025 },
  { id: "e25-07", prompt: "The word 'detrimental' in paragraph 3 could be replaced by:", options: ["harmful", "helpful", "neutral", "significant"], answer: 0, explain: "Detrimental = có hại = harmful.", topic: "Reading", difficulty: "medium", year: 2025 },
  { id: "e25-08", prompt: "What can be inferred from the passage about AI in education?", options: ["AI can personalize learning effectively", "AI will replace teachers entirely", "AI has no role in education", "Students dislike AI tools"], answer: 0, explain: "Bài đọc cho thấy AI có thể cá nhân hoá việc học hiệu quả.", topic: "Reading", difficulty: "hard", year: 2025 },
  { id: "e25-09", prompt: "Choose the word whose underlined part is pronounced differently: 'chemistry', 'character', 'champagne', 'chaos'.", options: ["champagne", "chemistry", "character", "chaos"], answer: 0, explain: "'Champagne' có /ʃ/, các từ khác có /k/.", topic: "Phonetics", difficulty: "easy", year: 2025 },
  { id: "e25-10", prompt: "Choose the word that has a different stress pattern: 'volunteer', 'engineer', 'mountaineer', 'committee'.", options: ["committee", "volunteer", "engineer", "mountaineer"], answer: 0, explain: "'Committee' nhấn âm 2, các từ khác nhấn âm 3.", topic: "Phonetics", difficulty: "medium", year: 2025 },
];

// ─── Build Exams ──────────────────────────────────────────────────────────────

function buildExam(id: string, title: string, subject: string, year: number, duration: number, questions: Question[]): MockExam {
  return { id, title, subject, year, duration, questions };
}

export const MOCK_EXAMS: MockExam[] = [
  buildExam("math-2023", "Đề thi THPT Toán 2023", "Toán", 2023, 90, MATH_QUESTIONS.filter(q => q.year === 2023)),
  buildExam("math-2024", "Đề thi THPT Toán 2024", "Toán", 2024, 90, MATH_QUESTIONS.filter(q => q.year === 2024)),
  buildExam("math-2025", "Đề thi THPT Toán 2025", "Toán", 2025, 90, MATH_QUESTIONS.filter(q => q.year === 2025)),
  buildExam("phys-2023", "Đề thi THPT Vật lý 2023", "Vật lý", 2023, 50, PHYSICS_QUESTIONS.filter(q => q.year === 2023)),
  buildExam("phys-2024", "Đề thi THPT Vật lý 2024", "Vật lý", 2024, 50, PHYSICS_QUESTIONS.filter(q => q.year === 2024)),
  buildExam("phys-2025", "Đề thi THPT Vật lý 2025", "Vật lý", 2025, 50, PHYSICS_QUESTIONS.filter(q => q.year === 2025)),
  buildExam("eng-2023", "Đề thi THPT Tiếng Anh 2023", "Tiếng Anh", 2023, 60, ENGLISH_QUESTIONS.filter(q => q.year === 2023)),
  buildExam("eng-2024", "Đề thi THPT Tiếng Anh 2024", "Tiếng Anh", 2024, 60, ENGLISH_QUESTIONS.filter(q => q.year === 2024)),
  buildExam("eng-2025", "Đề thi THPT Tiếng Anh 2025", "Tiếng Anh", 2025, 60, ENGLISH_QUESTIONS.filter(q => q.year === 2025)),
];

export const ALL_SUBJECTS = ["Toán", "Vật lý", "Tiếng Anh"] as const;
export const ALL_YEARS = [2023, 2024, 2025] as const;

// ─── Question Pool ────────────────────────────────────────────────────────────

function getAllQuestions(subject: string): Question[] {
  switch (subject) {
    case "Toán": return MATH_QUESTIONS;
    case "Vật lý": return PHYSICS_QUESTIONS;
    case "Tiếng Anh": return ENGLISH_QUESTIONS;
    default: return [];
  }
}

// ─── Mixer Algorithm ──────────────────────────────────────────────────────────

const DIFFICULTY_ORDER: Record<Difficulty, number> = { easy: 0, medium: 1, hard: 2 };
const DIFFICULTY_FALLBACK: Record<Difficulty, Difficulty[]> = {
  easy: ["medium"],
  medium: ["easy", "hard"],
  hard: ["medium"],
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateMixedExam(subject: string, sourceYears: number[]): MockExam | null {
  const template = EXAM_TEMPLATES.find(t => t.subject === subject);
  if (!template) return null;

  const allQ = getAllQuestions(subject);
  const pool = allQ.filter(q => sourceYears.includes(q.year));

  if (pool.length === 0) return null;

  // Group by (topic, difficulty)
  const grouped = new Map<string, Question[]>();
  for (const q of pool) {
    const key = `${q.topic}|${q.difficulty}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(q);
  }

  const usedIds = new Set<string>();
  const selected: Question[] = [];

  for (const slot of template.slots) {
    let picked = 0;

    // Try exact match first
    const key = `${slot.topic}|${slot.difficulty}`;
    const candidates = shuffle(grouped.get(key) || []).filter(q => !usedIds.has(q.id));
    for (const q of candidates) {
      if (picked >= slot.count) break;
      selected.push(q);
      usedIds.add(q.id);
      picked++;
    }

    // Fallback to adjacent difficulties
    if (picked < slot.count) {
      for (const fallbackDiff of DIFFICULTY_FALLBACK[slot.difficulty]) {
        const fbKey = `${slot.topic}|${fallbackDiff}`;
        const fbCandidates = shuffle(grouped.get(fbKey) || []).filter(q => !usedIds.has(q.id));
        for (const q of fbCandidates) {
          if (picked >= slot.count) break;
          selected.push(q);
          usedIds.add(q.id);
          picked++;
        }
        if (picked >= slot.count) break;
      }
    }

    // Last resort: pick any from same topic
    if (picked < slot.count) {
      const topicPool = pool.filter(q => q.topic === slot.topic && !usedIds.has(q.id));
      for (const q of shuffle(topicPool)) {
        if (picked >= slot.count) break;
        selected.push(q);
        usedIds.add(q.id);
        picked++;
      }
    }
  }

  // Sort: easy → medium → hard
  selected.sort((a, b) => DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty]);

  const yearLabel = sourceYears.sort().join("+");

  return {
    id: `mixed-${subject}-${yearLabel}-${Date.now()}`,
    title: `Đề trộn ${subject} (${yearLabel})`,
    subject,
    year: 0,
    duration: template.duration,
    questions: selected,
    isMixed: true,
    sourceYears: [...sourceYears].sort(),
  };
}
