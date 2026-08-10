import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Compass,
  FileText,
  Flame,
  Home,
  LogOut,
  MessageSquare,
  Moon,
  PenLine,
  RefreshCcw,
  Target,
  Sun,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { useAppState } from "../context/AppState";
import { useTheme } from "../context/ThemeContext";
import { AmbientBackground } from "./AmbientBackground";
import { FloatingAssistant } from "./FloatingAssistant";
import { FocusMode } from "./FocusMode";

const NAV = [
  { to: "/dashboard", label: "Trang chủ", icon: Home },
  { to: "/dashboard/learning-dna", label: "Learning DNA", icon: BrainCircuit },
  { to: "/dashboard/practice", label: "Luyện tập", icon: Target },
  { to: "/dashboard/mock-exam", label: "Thi thử THPT", icon: FileText },
  { to: "/dashboard/chat", label: "Trợ lý AI", icon: MessageSquare },
  { to: "/dashboard/essay", label: "Viết luận", icon: PenLine },
  { to: "/dashboard/mistakes", label: "Ôn lỗi sai", icon: RefreshCcw },
  { to: "/dashboard/career", label: "Hướng nghiệp", icon: Compass },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { focus, setFocus, learner, mode } = useAppState();
  const navigate = useNavigate();
  const compact = focus || mode === "practice" || mode === "chat" || mode === "mock-exam";
  const shellWidth = compact ? "76px" : "248px";
  const logout = () => navigate("/");
  
  const { theme, setTheme } = useTheme();
  const toggleTheme = () => {
    if (theme === "dark") setTheme("light");
    else if (theme === "light") setTheme("dark");
    else {
      const isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(isSystemDark ? "light" : "dark");
    }
  };
  const isDarkMode = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <div className="learning-root relative min-h-screen overflow-x-hidden">
      <AmbientBackground dim={focus} />

      <motion.aside
        animate={{ width: compact ? 76 : 248 }}
        transition={{ type: "spring", stiffness: 220, damping: 28 }}
        className="fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-sidebar-border bg-sidebar/70 backdrop-blur-xl md:flex"
      >
        <div className="flex h-20 items-center gap-3 px-5">
          <div
            className="flex size-9 shrink-0 items-center justify-center rounded-xl"
            style={{ background: "var(--gradient-primary)" }}
          >
            <BrainCircuit className="size-5 text-primary-foreground" />
          </div>
          {!compact && <span className="font-display truncate text-lg">Learning DNA</span>}
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/dashboard"}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors hover:text-foreground",
                  isActive
                    ? "border-primary/40 bg-sidebar-accent text-sidebar-accent-foreground"
                    : "border-transparent text-muted-foreground",
                ].join(" ")
              }
              title={label}
            >
              <Icon className="size-5 shrink-0" />
              {!compact && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-3 p-3">
          <div className="flex items-center gap-2 rounded-xl border border-sidebar-border px-3 py-2 text-sm">
            <Flame className="size-4 shrink-0 text-amber" />
            {!compact && (
              <span className="truncate text-muted-foreground">
                <span className="text-foreground">{learner.streak}</span> ngày liên tiếp
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setFocus(true)}
            className="flex w-full items-center gap-3 rounded-xl border border-primary/40 px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-sidebar-accent"
            title="Chế độ tập trung"
          >
            <Moon className="size-5 shrink-0 text-primary" />
            {!compact && <span className="truncate">Chế độ tập trung</span>}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center gap-3 rounded-xl border border-sidebar-border px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-sidebar-accent"
            title="Đổi giao diện"
          >
            {isDarkMode ? <Sun className="size-5 shrink-0 text-amber" /> : <Moon className="size-5 shrink-0 text-primary" />}
            {!compact && <span className="truncate">{isDarkMode ? "Giao diện Sáng" : "Giao diện Tối"}</span>}
          </button>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl border border-sidebar-border px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-rose/50 hover:text-rose"
            title="Đăng xuất"
          >
            <LogOut className="size-5 shrink-0" />
            {!compact && <span className="truncate">Đăng xuất</span>}
          </button>
        </div>
      </motion.aside>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-border bg-sidebar/85 px-2 py-2 backdrop-blur-xl md:hidden">
        {NAV.slice(0, 5).map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/dashboard"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-2 py-1 text-[10px] ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`
            }
            aria-label={label}
          >
            <Icon className="size-5" />
          </NavLink>
        ))}
        <button
          type="button"
          onClick={logout}
          className="flex flex-col items-center gap-1 px-2 py-1 text-[10px] text-muted-foreground transition-colors hover:text-rose"
          aria-label="Đăng xuất"
        >
          <LogOut className="size-5" />
        </button>
      </nav>

      <main
        style={{ "--learning-shell-width": shellWidth } as CSSProperties}
        className="learning-main relative min-h-screen"
      >
        {children}
      </main>

      <FocusMode />
      <FloatingAssistant />
    </div>
  );
}
