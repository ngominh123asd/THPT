import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FileText,
  Filter,
  GraduationCap,
  MessageSquareWarning,
  PencilLine,
  Pin,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  StickyNote,
  Ticket,
  Trash2,
  Users,
  BellRing,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AdminShell } from "../../components/AdminShell";

type Priority = "low" | "medium" | "high";

type AdminNote = {
  id: string;
  title: string;
  detail: string;
  due: string;
  priority: Priority;
  pinned: boolean;
  done: boolean;
  updatedAt: number;
};

type QueueItem = {
  id: string;
  title: string;
  owner: string;
  status: string;
  priority: Priority;
  due: string;
};

const STORAGE_KEY = "admin-notes-v1";

const METRICS = [
  {
    label: "Người dùng",
    value: "18.4k",
    delta: "+124 hôm nay",
    icon: Users,
    accent: "text-cyan",
  },
  {
    label: "Lớp đang hoạt động",
    value: "428",
    delta: "+19 tuần này",
    icon: GraduationCap,
    accent: "text-mint",
  },
  {
    label: "Bài chờ duyệt",
    value: "36",
    delta: "12 cần xem gấp",
    icon: FileText,
    accent: "text-amber",
  },
  {
    label: "Ticket hỗ trợ",
    value: "14",
    delta: "3 quá hạn",
    icon: MessageSquareWarning,
    accent: "text-rose",
  },
] as const;

const APPROVAL_QUEUE: QueueItem[] = [
  {
    id: "RQ-1024",
    title: "Xác minh tài khoản giáo viên",
    owner: "Nguyễn Minh An",
    status: "Chờ duyệt",
    priority: "high",
    due: "09:30",
  },
  {
    id: "RQ-1025",
    title: "Duyệt nội dung bài tập Toán",
    owner: "Bộ môn Toán 12",
    status: "Chờ duyệt",
    priority: "medium",
    due: "11:00",
  },
  {
    id: "RQ-1026",
    title: "Khóa tài khoản vi phạm",
    owner: "Học sinh lớp 12A3",
    status: "Ưu tiên",
    priority: "high",
    due: "Ngay",
  },
];

const USER_ROWS = [
  { name: "Nguyễn Minh An", role: "Teacher", className: "12A1", status: "Active", lastSeen: "2 phút trước" },
  { name: "Trần Thu Hà", role: "Student", className: "12B2", status: "Warning", lastSeen: "18 phút trước" },
  { name: "Lê Quang Huy", role: "Parent", className: "12C1", status: "Active", lastSeen: "1 giờ trước" },
  { name: "Phạm Gia Bảo", role: "Teacher", className: "11A4", status: "Pending", lastSeen: "Hôm qua" },
] as const;

const CLASS_ROWS = [
  { name: "12A1 - Toán", teacher: "Cô Linh", progress: 86, alerts: 1 },
  { name: "12B2 - Văn", teacher: "Thầy Nam", progress: 72, alerts: 2 },
  { name: "11A4 - Anh", teacher: "Cô Hằng", progress: 91, alerts: 0 },
] as const;

const CONTENT_ROWS = [
  { title: "Bài luyện xác suất", type: "Exercise", status: "Ready", owner: "Bộ môn Toán" },
  { title: "Đề đọc hiểu 03", type: "Essay", status: "Needs review", owner: "Bộ môn Văn" },
  { title: "Lý thuyết Dao động", type: "Lesson", status: "Published", owner: "Bộ môn Lý" },
] as const;

const TICKETS = [
  { title: "Không đăng nhập được", detail: "3 người dùng báo lỗi xác thực OTP.", priority: "High" },
  { title: "Sai dữ liệu lớp học", detail: "Cập nhật lệch tên giáo viên ở 12A1.", priority: "Medium" },
  { title: "Yêu cầu xuất báo cáo", detail: "Phòng đào tạo cần file tuần này.", priority: "Low" },
] as const;

const ACTIVITY = [
  "08:12 - Duyệt 12 tài khoản học sinh mới",
  "09:01 - Cập nhật nội dung bài luyện Toán",
  "09:18 - Ghim note ưu tiên cho tuần này",
  "09:44 - Gửi thông báo tới 6 lớp",
] as const;

const NOTE_SEEDS: AdminNote[] = [
  {
    id: "note-1",
    title: "Chốt danh sách lớp 12A1",
    detail: "Xác minh lại sĩ số và giáo viên chủ nhiệm trước 11h.",
    due: "11:00",
    priority: "high",
    pinned: true,
    done: false,
    updatedAt: Date.now() - 1000 * 60 * 20,
  },
  {
    id: "note-2",
    title: "Nhắc team nội dung",
    detail: "Kiểm tra 3 bài tập lỗi format trước khi publish.",
    due: "Hôm nay",
    priority: "medium",
    pinned: false,
    done: false,
    updatedAt: Date.now() - 1000 * 60 * 45,
  },
  {
    id: "note-3",
    title: "Xuất báo cáo tuần",
    detail: "Cần file tổng hợp user, lớp học, ticket trước cuối ngày.",
    due: "16:30",
    priority: "low",
    pinned: false,
    done: true,
    updatedAt: Date.now() - 1000 * 60 * 90,
  },
];

const NOTE_SKINS: Record<Priority, { surface: string; border: string; chip: string; accent: string; text: string }> = {
  low: {
    surface: "bg-cyan-100/90 dark:bg-cyan-300/90",
    border: "border-cyan-200/80 dark:border-cyan-200/70",
    chip: "bg-cyan-200 text-cyan-950",
    accent: "text-cyan-800",
    text: "text-slate-900",
  },
  medium: {
    surface: "bg-amber-100/90 dark:bg-amber-300/90",
    border: "border-amber-200/80 dark:border-amber-200/70",
    chip: "bg-amber-200 text-amber-950",
    accent: "text-amber-800",
    text: "text-slate-900",
  },
  high: {
    surface: "bg-rose-100/90 dark:bg-rose-300/90",
    border: "border-rose-200/80 dark:border-rose-200/70",
    chip: "bg-rose-200 text-rose-950",
    accent: "text-rose-800",
    text: "text-slate-900",
  },
};

function loadNotes(): AdminNote[] {
  if (typeof window === "undefined") return NOTE_SEEDS;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return NOTE_SEEDS;
    const parsed = JSON.parse(raw) as AdminNote[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : NOTE_SEEDS;
  } catch {
    return NOTE_SEEDS;
  }
}

function priorityLabel(priority: Priority) {
  if (priority === "high") return "Cao";
  if (priority === "medium") return "Vừa";
  return "Thấp";
}

function priorityPill(priority: Priority) {
  if (priority === "high") return "border-rose-500/30 bg-rose-500/10 text-rose";
  if (priority === "medium") return "border-amber-500/30 bg-amber-500/10 text-amber";
  return "border-cyan-500/30 bg-cyan-500/10 text-cyan";
}

export function AdminPage() {
  const [notes, setNotes] = useState<AdminNote[]>(loadNotes);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState({
    title: "",
    detail: "",
    due: "",
    priority: "medium" as Priority,
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const orderedNotes = [...notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned);
    return b.updatedAt - a.updatedAt;
  });

  const resetDraft = () => {
    setEditingId(null);
    setDraft({ title: "", detail: "", due: "", priority: "medium" });
  };

  const submitNote = () => {
    const title = draft.title.trim();
    const detail = draft.detail.trim();
    if (!title && !detail) return;

    if (editingId) {
      setNotes((current) =>
        current.map((note) =>
          note.id === editingId
            ? {
                ...note,
                title: title || note.title,
                detail: detail || note.detail,
                due: draft.due.trim() || note.due,
                priority: draft.priority,
                updatedAt: Date.now(),
              }
            : note,
        ),
      );
    } else {
      setNotes((current) => [
        {
          id: `note-${Date.now()}`,
          title,
          detail,
          due: draft.due.trim() || "Sắp tới",
          priority: draft.priority,
          pinned: false,
          done: false,
          updatedAt: Date.now(),
        },
        ...current,
      ]);
    }

    resetDraft();
  };

  const beginEdit = (note: AdminNote) => {
    setEditingId(note.id);
    setDraft({
      title: note.title,
      detail: note.detail,
      due: note.due,
      priority: note.priority,
    });
  };

  return (
    <AdminShell>
      <div className="mx-auto max-w-7xl px-5 py-12 pb-28 md:px-10">
        <header id="overview" className="scroll-mt-24">
          <span className="flex items-center gap-2 text-xs tracking-[0.3em] text-primary uppercase">
            <ShieldCheck className="size-4" /> Admin command center
          </span>
          <h1 className="font-display mt-4 text-4xl md:text-5xl">Bàn điều khiển quản trị</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Một không gian ưu tiên cho admin: note cá nhân, xử lý nhanh, và các bảng số liệu vận hành
            được đặt cùng một nhịp nhìn như dashboard học sinh.
          </p>
        </header>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {METRICS.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="glass rounded-3xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="font-display mt-2 text-4xl">{metric.value}</p>
                    <p className="mt-2 text-xs text-muted-foreground">{metric.delta}</p>
                  </div>
                  <div className={`rounded-2xl border border-border bg-background/60 p-3 ${metric.accent}`}>
                    <Icon className="size-6" />
                  </div>
                </div>
                <div className="mt-5 flex items-end gap-2">
                  {[38, 52, 46, 68, 58, 76].map((bar, barIndex) => (
                    <div
                      key={barIndex}
                      className="flex-1 rounded-t-full bg-gradient-to-t from-primary/30 to-primary"
                      style={{ height: `${bar + index * 4}px` }}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-12">
          <section id="notes" className="glass rounded-3xl p-6 scroll-mt-24 xl:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <StickyNote className="size-4 text-amber" /> Sticky notes
                </p>
                <h2 className="font-display mt-2 text-2xl">Xử lý ngay bằng note cá nhân</h2>
              </div>
              <div className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                {orderedNotes.filter((note) => !note.done).length} note chưa xong
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Tiêu đề</span>
                <input
                  value={draft.title}
                  onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
                  placeholder="Ví dụ: Chốt danh sách 12A1"
                  className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/60"
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Hạn làm</span>
                <input
                  value={draft.due}
                  onChange={(event) => setDraft((current) => ({ ...current, due: event.target.value }))}
                  placeholder="Hôm nay / 16:30 / 11:00"
                  className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/60"
                />
              </label>
              <label className="space-y-2 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Ghi chú</span>
                <textarea
                  value={draft.detail}
                  onChange={(event) => setDraft((current) => ({ ...current, detail: event.target.value }))}
                  placeholder="Ghi nhanh việc cần nhớ cho vài giờ hoặc vài ngày tới..."
                  rows={3}
                  className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/60"
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Ưu tiên</span>
                <select
                  value={draft.priority}
                  onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value as Priority }))}
                  className="w-full rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/60"
                >
                  <option value="low">Thấp</option>
                  <option value="medium">Vừa</option>
                  <option value="high">Cao</option>
                </select>
              </label>
              <div className="flex items-end gap-3 md:col-span-2">
                <button
                  type="button"
                  onClick={submitNote}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  {editingId ? "Cập nhật note" : "Thêm note"} <Plus className="size-4" />
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetDraft}
                    className="rounded-full border border-border px-5 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Hủy sửa
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {orderedNotes.map((note, index) => {
                const skin = NOTE_SKINS[note.priority];
                return (
                  <motion.article
                    key={note.id}
                    initial={{ opacity: 0, y: 12, rotate: -1 }}
                    animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1.5 : 1.2 }}
                    transition={{ delay: index * 0.05 }}
                    className={`relative overflow-hidden rounded-[1.75rem] border ${skin.border} ${skin.surface} ${skin.text} p-4 shadow-[0_18px_34px_-18px_rgba(0,0,0,0.4)]`}
                  >
                    <div className="absolute right-4 top-3 h-4 w-14 rounded-full bg-white/35 shadow-inner" />
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${skin.chip}`}>
                            {priorityLabel(note.priority)}
                          </span>
                          {note.pinned && <Pin className={`size-4 ${skin.accent}`} />}
                          {note.done && <CheckCircle2 className="size-4 text-emerald-700" />}
                        </div>
                        <h3 className={`font-display mt-3 text-lg ${note.done ? "line-through opacity-70" : ""}`}>
                          {note.title}
                        </h3>
                      </div>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setNotes((current) =>
                              current.map((item) =>
                                item.id === note.id ? { ...item, pinned: !item.pinned, updatedAt: Date.now() } : item,
                              ),
                            )
                          }
                          className="rounded-full bg-white/30 p-2 text-slate-800 transition-colors hover:bg-white/50"
                          aria-label="Ghim note"
                        >
                          <Pin className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => beginEdit(note)}
                          className="rounded-full bg-white/30 p-2 text-slate-800 transition-colors hover:bg-white/50"
                          aria-label="Sửa note"
                        >
                          <PencilLine className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setNotes((current) => current.filter((item) => item.id !== note.id))}
                          className="rounded-full bg-white/30 p-2 text-slate-800 transition-colors hover:bg-white/50"
                          aria-label="Xóa note"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                    <p className={`mt-3 text-sm leading-6 ${note.done ? "line-through opacity-65" : ""}`}>
                      {note.detail}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3 text-xs text-slate-700">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/30 px-2.5 py-1">
                        <Clock3 className="size-3.5" /> {note.due}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setNotes((current) =>
                            current.map((item) =>
                              item.id === note.id ? { ...item, done: !item.done, updatedAt: Date.now() } : item,
                            ),
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-full bg-white/30 px-2.5 py-1 font-medium"
                      >
                        <CheckCircle2 className="size-3.5" />
                        {note.done ? "Bỏ xong" : "Đã xong"}
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>

          <section id="queue" className="glass rounded-3xl p-6 scroll-mt-24 xl:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ClipboardList className="size-4" /> Xử lý ngay
                </p>
                <h2 className="font-display mt-2 text-2xl">Queue ưu tiên</h2>
              </div>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">3 mục</span>
            </div>

            <div className="mt-5 space-y-3">
              {APPROVAL_QUEUE.map((item) => (
                <div key={item.id} className="rounded-2xl border border-border bg-background/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.id}</p>
                      <p className="mt-2 font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.owner}</p>
                    </div>
                    <span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${priorityPill(item.priority)}`}>
                      {priorityLabel(item.priority)}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{item.status}</span>
                    <span>Deadline {item.due}</span>
                  </div>
                </div>
              ))}
            </div>

            <button type="button" className="mt-5 inline-flex items-center gap-2 text-sm text-primary hover:underline">
              Mở toàn bộ queue <ArrowRight className="size-4" />
            </button>
          </section>
        </div>

        <section id="users" className="glass mt-4 rounded-3xl p-6 scroll-mt-24">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="size-4" /> Quản lý người dùng
              </p>
              <h2 className="font-display mt-2 text-2xl">Bảng user</h2>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                <Filter className="mr-2 inline size-4" /> Lọc
              </button>
              <button className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                <Search className="mr-2 inline size-4" /> Tìm
              </button>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <tr className="border-b border-border">
                  <th className="py-3 pr-4">Tên</th>
                  <th className="py-3 pr-4">Vai trò</th>
                  <th className="py-3 pr-4">Lớp</th>
                  <th className="py-3 pr-4">Trạng thái</th>
                  <th className="py-3 pr-4">Gần đây</th>
                  <th className="py-3 pr-4">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {USER_ROWS.map((row) => (
                  <tr key={row.name} className="border-b border-border/70">
                    <td className="py-4 pr-4 font-medium">{row.name}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{row.role}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{row.className}</td>
                    <td className="py-4 pr-4">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${
                          row.status === "Active"
                            ? "border-mint/30 bg-mint/10 text-mint"
                            : row.status === "Warning"
                              ? "border-amber/30 bg-amber/10 text-amber"
                              : "border-primary/30 bg-primary/10 text-primary"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-4 pr-4 text-muted-foreground">{row.lastSeen}</td>
                    <td className="py-4 pr-4">
                      <button className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground">
                        Chi tiết <ArrowRight className="size-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-4 grid gap-4 xl:grid-cols-12">
          <section id="classes" className="glass rounded-3xl p-6 scroll-mt-24 xl:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="size-4" /> Lớp học
                </p>
                <h2 className="font-display mt-2 text-2xl">Tiến độ theo lớp</h2>
              </div>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                3 lớp nổi bật
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {CLASS_ROWS.map((row) => (
                <div key={row.name} className="rounded-2xl border border-border bg-background/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{row.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">GV: {row.teacher}</p>
                    </div>
                    <span className="text-sm text-muted-foreground">{row.alerts} cảnh báo</span>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full" style={{ width: `${row.progress}%`, background: "var(--gradient-primary)" }} />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>Tiến độ</span>
                    <span>{row.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="content" className="glass rounded-3xl p-6 scroll-mt-24 xl:col-span-5">
            <div>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileText className="size-4" /> Nội dung
              </p>
              <h2 className="font-display mt-2 text-2xl">Hàng đợi nội dung</h2>
            </div>

            <div className="mt-5 space-y-3">
              {CONTENT_ROWS.map((row) => (
                <div key={row.title} className="rounded-2xl border border-border bg-background/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{row.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{row.owner}</p>
                    </div>
                    <span className="rounded-full border border-border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {row.type}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{row.status}</span>
                    <span className="text-primary">Mở xem</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-12">
          <section id="support" className="glass rounded-3xl p-6 scroll-mt-24 xl:col-span-5">
            <div>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Ticket className="size-4" /> Hỗ trợ
              </p>
              <h2 className="font-display mt-2 text-2xl">Ticket cần xử lý</h2>
            </div>

            <div className="mt-5 space-y-3">
              {TICKETS.map((ticket) => (
                <div key={ticket.title} className="rounded-2xl border border-border bg-background/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{ticket.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{ticket.detail}</p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${
                        ticket.priority === "High"
                          ? "border-rose/30 bg-rose/10 text-rose"
                          : ticket.priority === "Medium"
                            ? "border-amber/30 bg-amber/10 text-amber"
                            : "border-cyan/30 bg-cyan/10 text-cyan"
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="settings" className="glass rounded-3xl p-6 scroll-mt-24 xl:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Settings className="size-4" /> Cài đặt nhanh
                </p>
                <h2 className="font-display mt-2 text-2xl">Hoạt động gần đây</h2>
              </div>
              <BellRing className="size-5 text-primary" />
            </div>

            <div className="mt-5 space-y-3">
              {ACTIVITY.map((entry) => (
                <div
                  key={entry}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-background/70 p-4 text-sm text-muted-foreground"
                >
                  <Activity className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{entry}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
