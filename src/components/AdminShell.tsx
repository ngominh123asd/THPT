import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Moon,
  Settings,
  ShieldCheck,
  StickyNote,
  Sun,
  Users,
  FileText,
  MessageSquareWarning,
} from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { AmbientBackground } from "./AmbientBackground";
import { useTheme } from "../context/ThemeContext";

const NAV = [
  { to: "#overview", label: "Tổng quan", icon: LayoutDashboard },
  { to: "#notes", label: "Notes", icon: StickyNote },
  { to: "#queue", label: "Xử lý", icon: MessageSquareWarning },
  { to: "#users", label: "Người dùng", icon: Users },
  { to: "#classes", label: "Lớp học", icon: GraduationCap },
  { to: "#content", label: "Nội dung", icon: FileText },
  { to: "#settings", label: "Cài đặt", icon: Settings },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const shellWidth = collapsed ? "84px" : "248px";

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
      <AmbientBackground />

      <motion.aside
        animate={{ width: collapsed ? 84 : 248 }}
        transition={{ type: "spring", stiffness: 220, damping: 28 }}
        className="fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-sidebar-border bg-sidebar/70 backdrop-blur-xl md:flex"
      >
        <div className="flex h-20 items-center gap-3 px-5">
          <div
            className="flex size-9 shrink-0 items-center justify-center rounded-xl"
            style={{ background: "var(--gradient-primary)" }}
          >
            <ShieldCheck className="size-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-display truncate text-lg">Admin Center</p>
              <p className="text-xs text-muted-foreground">Command dashboard</p>
            </div>
          )}
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3">
          {NAV.map(({ to, label, icon: Icon }) => (
            <a
              key={to}
              href={to}
              className="flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-sidebar-border hover:text-foreground"
              title={label}
            >
              <Icon className="size-5 shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </a>
          ))}
        </nav>

        <div className="space-y-3 p-3">
          <div className="flex items-center gap-2 rounded-xl border border-sidebar-border px-3 py-2 text-sm">
            <ShieldCheck className="size-4 shrink-0 text-mint" />
            {!collapsed && <span className="truncate text-muted-foreground">Chế độ quản trị an toàn</span>}
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center gap-3 rounded-xl border border-sidebar-border px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-sidebar-accent"
            title="Đổi giao diện"
          >
            {isDarkMode ? <Sun className="size-5 shrink-0 text-amber" /> : <Moon className="size-5 shrink-0 text-primary" />}
            {!collapsed && <span className="truncate">{isDarkMode ? "Giao diện sáng" : "Giao diện tối"}</span>}
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex w-full items-center gap-3 rounded-xl border border-sidebar-border px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-rose/50 hover:text-rose"
            title="Đăng xuất"
          >
            <LogOut className="size-5 shrink-0" />
            {!collapsed && <span className="truncate">Đăng xuất</span>}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          className="absolute right-0 top-6 -translate-x-[-50%] rounded-full border border-sidebar-border bg-sidebar px-2 py-2 text-muted-foreground shadow-lg"
          aria-label="Thu gọn sidebar"
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
      </motion.aside>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-border bg-sidebar/85 px-2 py-2 backdrop-blur-xl md:hidden">
        {NAV.slice(0, 5).map(({ to, label, icon: Icon }) => (
          <a
            key={to}
            href={to}
            className="flex flex-col items-center gap-1 px-2 py-1 text-[10px] text-muted-foreground"
            aria-label={label}
          >
            <Icon className="size-5" />
          </a>
        ))}
        <button
          type="button"
          onClick={() => navigate("/")}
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
    </div>
  );
}
