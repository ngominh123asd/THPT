import { useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import AITechnology from './components/AITechnology';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { AppShell } from './components/AppShell';
import AuthModal, { type AuthMode, type AuthRole } from './components/AuthModal';
import { AppStateProvider } from './context/AppState';
import { ThemeProvider } from './context/ThemeContext';
import { AdminPage } from './features/admin/AdminPage';
import { CareerPage } from './features/career/CareerPage';
import { ChatPage } from './features/chat/ChatPage';
import { LearningDNAPage } from './features/dna/LearningDNAPage';
import { EssayPage } from './features/essay/EssayPage';
import { HomePage } from './features/home/HomePage';
import { MistakesPage } from './features/mistakes/MistakesPage';
import { PracticePage } from './features/practice/PracticePage';
import { MockExamPage } from './features/mock-exam/MockExamPage';
import './App.css';

const ROLE_ROUTES: Record<AuthRole, string> = {
  student: '/dashboard',
  teacher: '/teacher-dashboard',
  parent: '/parent-dashboard',
  admin: '/admin-dashboard',
};

const ROLE_TITLES: Record<Exclude<AuthRole, 'student' | 'admin'>, string> = {
  teacher: 'Dashboard giáo viên',
  parent: 'Dashboard phụ huynh',
};

const ROLE_DESCRIPTIONS: Record<Exclude<AuthRole, 'student' | 'admin'>, string> = {
  teacher: 'Khu vực tạm để bạn gắn dashboard quản lý lớp, bài tập và tiến độ học sinh.',
  parent: 'Khu vực tạm để bạn gắn dashboard theo dõi tiến độ, lịch học và báo cáo của con.',
};

function LandingPage() {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const navigate = useNavigate();

  const openAuth = (mode: AuthMode = 'login') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <div className="app">
      <Navbar onOpenAuth={() => openAuth('login')} />
      <main>
        <Hero onOpenAuth={() => openAuth('login')} />
        <PainPoints />
        <Features />
        <HowItWorks />
        <AITechnology />
        <Stats />
        <Pricing onOpenAuth={() => openAuth('login')} />
        <FAQ />
      </main>
      <Footer onOpenAuth={() => openAuth('login')} />
      <AuthModal
        initialMode={authMode}
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={(role) => {
          setIsAuthOpen(false);
          navigate(ROLE_ROUTES[role]);
        }}
      />
    </div>
  );
}

function RoleDashboardPlaceholder({ role }: { role: Exclude<AuthRole, 'student' | 'admin'> }) {
  return (
    <main className="role-dashboard-placeholder">
      <section>
        <span>eduAI access</span>
        <h1>{ROLE_TITLES[role]}</h1>
        <p>{ROLE_DESCRIPTIONS[role]}</p>
        <Link to="/">Quay lại trang chủ</Link>
      </section>
    </main>
  );
}

function DashboardRoutes() {
  return (
    <AppStateProvider>
      <AppShell>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="learning-dna" element={<LearningDNAPage />} />
          <Route path="practice" element={<PracticePage />} />
          <Route path="mock-exam/*" element={<MockExamPage />} />
          <Route path="chat" element={<ChatPage />} />
          <Route path="essay" element={<EssayPage />} />
          <Route path="mistakes" element={<MistakesPage />} />
          <Route path="career" element={<CareerPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AppShell>
    </AppStateProvider>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard/*" element={<DashboardRoutes />} />
          <Route path="/admin-dashboard" element={<AdminPage />} />
          <Route path="/teacher-dashboard" element={<RoleDashboardPlaceholder role="teacher" />} />
          <Route path="/parent-dashboard" element={<RoleDashboardPlaceholder role="parent" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
