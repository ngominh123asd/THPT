import { useState, useEffect } from 'react';

type NavbarProps = {
  onOpenAuth: () => void;
};

export default function Navbar({ onOpenAuth }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#" className="navbar-logo">
          <svg viewBox="0 0 36 36" fill="none" width="36" height="36">
            <rect width="36" height="36" rx="10" fill="#2563eb" />
            <path d="M10 18L16 12L22 18L16 24L10 18Z" fill="white" opacity="0.9" />
            <path d="M16 12L22 18L28 12L22 6L16 12Z" fill="white" opacity="0.6" />
            <path d="M16 24L22 18L28 24L22 30L16 24Z" fill="white" opacity="0.4" />
          </svg>
          EduAI
        </a>

        <div className="navbar-links">
          <a href="#features">Tính năng</a>
          <a href="#how-it-works">Cách hoạt động</a>
          <a href="#technology">Công nghệ</a>
          <a href="#pricing">Bảng giá</a>
          <a href="#faq">FAQ</a>
          <button type="button" className="navbar-cta" onClick={onOpenAuth}>
            Bắt đầu miễn phí
          </button>
        </div>

        <button className="navbar-mobile-toggle" aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
