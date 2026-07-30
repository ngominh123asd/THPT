import { useEffect, useState, type ReactNode } from 'react';
import './AuthModal.css';

export type AuthMode = 'login' | 'signup';

type AuthModalProps = {
  isOpen: boolean;
  initialMode: AuthMode;
  onClose: () => void;
};

function Icon({
  children,
  className,
  viewBox = '0 0 24 24',
}: {
  children: ReactNode;
  className?: string;
  viewBox?: string;
}) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true">
      {children}
    </svg>
  );
}

export default function AuthModal({ isOpen, initialMode, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const isLogin = mode === 'login';

  useEffect(() => {
    if (!isOpen) return;

    setMode(initialMode);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [initialMode, isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="auth-modal-backdrop" type="button" aria-label="Đóng form" onClick={onClose} />

      <div className="auth-modal-shell">
        <section className="auth-modal-visual" aria-label="AI Study Coach">
          <button className="auth-modal-back" type="button" aria-label="Quay lại" onClick={onClose}>
            <Icon className="auth-modal-icon">
              <path d="M15 18l-6-6 6-6" />
            </Icon>
          </button>

          <div className="auth-study-map" aria-hidden="true">
            <svg viewBox="0 0 520 520">
              <path className="map-ring" d="M82 292c38-122 152-194 270-170 76 16 124 70 142 142" />
              <path className="map-line" d="M118 186c70 32 122 70 156 146 60-84 108-128 174-154" />
              <path className="map-line soft" d="M96 378c86-16 152-14 224 18 48-64 88-94 146-106" />
              <g className="map-node main" transform="translate(274 332)">
                <circle r="38" />
                <text y="5">AI</text>
              </g>
              <g className="map-node" transform="translate(118 186)">
                <circle r="24" />
                <text y="4">Toán</text>
              </g>
              <g className="map-node" transform="translate(448 178)">
                <circle r="24" />
                <text y="4">Anh</text>
              </g>
              <g className="map-node" transform="translate(96 378)">
                <circle r="24" />
                <text y="4">Lý</text>
              </g>
              <g className="map-node" transform="translate(466 290)">
                <circle r="24" />
                <text y="4">Hóa</text>
              </g>
            </svg>
          </div>

          <div className="auth-float-card auth-float-card-1" aria-hidden="true">
            <span className="float-label">Streak</span>
            <strong>12 ngày</strong>
          </div>

          <div className="auth-float-card auth-float-card-2" aria-hidden="true">
            <span className="float-label">Mục tiêu</span>
            <strong>8.5+</strong>
            <div className="float-progress">
              <span />
            </div>
          </div>

          <div className="auth-float-card auth-float-card-3" aria-hidden="true">
            <Icon className="auth-modal-icon small">
              <path d="M12 2l2.7 6.2 6.8.6-5.1 4.5 1.5 6.7L12 16.5 6.1 20l1.5-6.7-5.1-4.5 6.8-.6L12 2z" />
            </Icon>
            <span>Smart path ready</span>
          </div>

          <div className="auth-chat-card">
            <div className="auth-chat-head">
              <div className="auth-chat-avatar">AI</div>
              <div>
                <strong>AI Study Coach</strong>
                <p>
                  <span />
                  Online
                </p>
              </div>
              <button type="button" aria-label="Đóng preview">
                <Icon className="auth-modal-icon small">
                  <path d="M6 6l12 12M18 6L6 18" />
                </Icon>
              </button>
            </div>

            <div className="auth-chat-body">
              <div className="auth-message with-avatar">
                <div className="auth-message-avatar">AI</div>
                <p>Xin chào! Tôi là AI Study Coach của eduAI.</p>
              </div>
              <p className="auth-message">Tôi có thể giúp bạn:</p>
              <ul>
                <li>Gợi ý ngành học phù hợp</li>
                <li>Biểu đồ kĩ năng</li>
                <li>Phân tích điểm mạnh, điểm yếu</li>
              </ul>
              <p className="auth-message">Bạn cần tư vấn gì hôm nay?</p>

              <div className="auth-chat-chips">
                <span>Hỗ trợ học tập</span>
                <span>Phân tích kĩ năng</span>
                <span>Cải thiện sự tập trung</span>
              </div>
            </div>

            <div className="auth-chat-input">
              <span>Nhập câu hỏi của bạn...</span>
              <button type="button" aria-label="Gửi">
                <Icon className="auth-modal-icon small">
                  <path d="M22 2L11 13" />
                  <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                </Icon>
              </button>
            </div>
          </div>

          <div className="auth-welcome">
            <h2>Welcome Back</h2>
            <p>Tiếp tục hành trình chinh phục tri thức.</p>
          </div>
        </section>

        <section className="auth-modal-panel">
          <button className="auth-modal-close" type="button" aria-label="Đóng form" onClick={onClose}>
            <Icon className="auth-modal-icon">
              <path d="M6 6l12 12M18 6L6 18" />
            </Icon>
          </button>

          <div className="auth-modal-heading">
            <h2 id="auth-title">{isLogin ? 'Chào mừng bạn quay lại!' : 'Tạo tài khoản mới'}</h2>
            <p>
              {isLogin
                ? 'Đăng nhập để tiếp tục học tập và theo dõi tiến độ ôn thi.'
                : 'Đăng ký miễn phí để bắt đầu lộ trình học cá nhân hoá.'}
            </p>
          </div>

          <div className="auth-segmented" role="tablist" aria-label="Chọn đăng nhập hoặc đăng ký">
            <button type="button" className={isLogin ? 'active' : ''} onClick={() => setMode('login')}>
              Đăng nhập
            </button>
            <button type="button" className={!isLogin ? 'active' : ''} onClick={() => setMode('signup')}>
              Đăng ký
            </button>
          </div>

          <form className="auth-modal-form" onSubmit={(event) => event.preventDefault()}>
            <label>
              <span>Tên tài khoản (hoặc địa chỉ email)</span>
              <input type="email" placeholder="example@gmail.com" autoComplete="email" />
            </label>

            {!isLogin && (
              <label>
                <span>Tên hiển thị</span>
                <input type="text" placeholder="Nguyen Van A" autoComplete="name" />
              </label>
            )}

            <label>
              <span>Mật khẩu</span>
              <div className="auth-password">
                <input
                  type="password"
                  placeholder={isLogin ? '••••••••' : 'Tạo mật khẩu mạnh'}
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                />
                <button type="button" aria-label="Hiện mật khẩu">
                  <Icon className="auth-modal-icon">
                    <path d="M1.5 12s3.5-6.5 10.5-6.5S22.5 12 22.5 12 19 18.5 12 18.5 1.5 12 1.5 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </Icon>
                </button>
              </div>
            </label>

            {!isLogin && (
              <label>
                <span>Xác nhận mật khẩu</span>
                <input type="password" placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
              </label>
            )}

            <div className="auth-modal-row">
              <label className="auth-checkbox">
                <input type="checkbox" defaultChecked={isLogin} />
                <span aria-hidden="true" />
                {isLogin ? 'Lưu thông tin đăng nhập' : 'Tôi đồng ý với điều khoản sử dụng'}
              </label>
              <button type="button" className="auth-help">
                {isLogin ? 'Quên tài khoản?' : 'Cần trợ giúp?'}
              </button>
            </div>

            <div className="auth-verified">
              <span>
                <Icon className="auth-modal-icon small">
                  <path d="M20 6L9 17l-5-5" />
                </Icon>
              </span>
              Đã xác minh bảo mật
            </div>

            <button type="submit" className="auth-submit">
              {isLogin ? 'Đăng nhập' : 'Đăng ký'}
            </button>
          </form>

          <div className="auth-divider">
            <span>HOẶC ĐĂNG NHẬP BẰNG</span>
          </div>

          <div className="auth-socials">
            <button type="button">
              <span className="google-mark">G</span>
              Google
            </button>
            <button type="button">
              <span className="facebook-mark">f</span>
              Facebook
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
