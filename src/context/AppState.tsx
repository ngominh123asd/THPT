import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { learner } from "../data/learner";
import type { Learner } from "../data/types";

export type Mode = "home" | "practice" | "chat" | "essay" | "review" | "dna" | "career" | "mock-exam";

type AppStateValue = {
  learner: Learner;
  focus: boolean;
  setFocus: (v: boolean) => void;
  toggleFocus: () => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  hydrated: boolean;
  hour: number;
};

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [focus, setFocus] = useState(false);
  const [mode, setMode] = useState<Mode>("home");
  const [hydrated, setHydrated] = useState(false);
  const [hour, setHour] = useState(9);

  useEffect(() => {
    setHydrated(true);
    setHour(new Date().getHours());
  }, []);

  const toggleFocus = useCallback(() => setFocus((f) => !f), []);

  const value = useMemo(
    () => ({ learner, focus, setFocus, toggleFocus, mode, setMode, hydrated, hour }),
    [focus, toggleFocus, mode, hydrated, hour],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
  return ctx;
}

/** Registers the current screen mode so shared UI can adapt. */
export function useMode(mode: Mode) {
  const { setMode } = useAppState();
  useEffect(() => {
    setMode(mode);
  }, [mode, setMode]);
}

export function greeting(hour: number, name: string, streak: number) {
  if (hour < 5)
    return { title: `Khuya rồi, ${name} ơi`, sub: "Học khuya nhớ giữ sức — 25 phút nữa rồi nghỉ nhé." };
  if (hour < 11)
    return { title: `Chào buổi sáng, ${name}`, sub: `Chuỗi ${streak} ngày đang cháy. Bắt đầu nhẹ nhàng với 10 câu Toán nhé?` };
  if (hour < 14)
    return { title: `Buổi trưa rồi, ${name}`, sub: "Nghỉ ngơi một chút rồi quay lại với chuyên đề Vật lý." };
  if (hour < 18)
    return { title: `Chiều nay học gì, ${name}?`, sub: "Đây là khung giờ bạn tập trung tốt nhất trong tuần qua." };
  if (hour < 22)
    return { title: `Buổi tối hiệu quả nhé, ${name}`, sub: `Còn 2 việc trong lịch hôm nay. Giữ chuỗi ${streak} ngày nào!` };
  return { title: `Một ngày dài, ${name} nhỉ`, sub: "Ôn nhanh lỗi sai rồi đi ngủ đúng giờ nhé." };
}
