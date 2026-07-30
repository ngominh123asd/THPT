import { useScrollAnimation } from '../hooks/useScrollAnimation';

type FooterProps = {
  onOpenAuth: () => void;
};

export default function Footer({ onOpenAuth }: FooterProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <>
      {/* CTA Section */}
      <section className="cta-section" ref={ref}>
        <div className="container">
          <div className={`cta-content animate-scale ${isVisible ? 'visible' : ''}`}>
            <h2>
              Sẵn sàng chinh phục{' '}
              <span style={{ color: 'var(--color-primary-lighter)' }}>kỳ thi THPT?</span>
            </h2>
            <p>
              Hơn 50,000 câu hỏi, gia sư AI 24/7 và lộ trình cá nhân hóa đang chờ bạn.
              Bắt đầu miễn phí ngay hôm nay.
            </p>
            <div className="cta-buttons">
              <button className="btn-primary" type="button" onClick={onOpenAuth}>
                <span>
                  Bắt đầu miễn phí
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </button>
              <button className="btn-secondary">Liên hệ tư vấn</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="navbar-logo" style={{ marginBottom: '0' }}>
                <svg viewBox="0 0 36 36" fill="none" width="36" height="36">
                  <rect width="36" height="36" rx="10" fill="#2563eb" />
                  <path d="M10 18L16 12L22 18L16 24L10 18Z" fill="white" opacity="0.9" />
                  <path d="M16 12L22 18L28 12L22 6L16 12Z" fill="white" opacity="0.6" />
                  <path d="M16 24L22 18L28 24L22 30L16 24Z" fill="white" opacity="0.4" />
                </svg>
                <span style={{ color: 'white' }}>EduAI</span>
              </div>
              <p>
                Nền tảng ôn thi THPT Quốc gia tích hợp AI hàng đầu Việt Nam.
                Giúp học sinh ôn thi thông minh, hiệu quả và tiết kiệm chi phí.
              </p>
            </div>

            <div className="footer-col">
              <h4>Sản phẩm</h4>
              <a href="#">Ôn thi thích ứng</a>
              <a href="#">Gia sư AI</a>
              <a href="#">Chấm bài luận</a>
              <a href="#">Tư vấn ngành nghề</a>
              <a href="#">AI Agent</a>
            </div>

            <div className="footer-col">
              <h4>Hỗ trợ</h4>
              <a href="#">Hướng dẫn sử dụng</a>
              <a href="#">FAQ</a>
              <a href="#">Liên hệ</a>
              <a href="#">Góp ý sản phẩm</a>
            </div>

            <div className="footer-col">
              <h4>Pháp lý</h4>
              <a href="#">Điều khoản sử dụng</a>
              <a href="#">Chính sách bảo mật</a>
              <a href="#">Bảo vệ dữ liệu</a>
              <a href="#">NĐ 13/2023</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 EduAI. Nền tảng ôn thi THPT tích hợp AI.</p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" />
                </svg>
              </a>
              <a href="#" aria-label="Email">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
