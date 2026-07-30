type HeroProps = {
  onOpenAuth: () => void;
};

export default function Hero({ onOpenAuth }: HeroProps) {
  const miniChartBars = [35, 45, 30, 55, 70, 50, 80, 65, 90, 75];

  return (
    <section className="hero">
      {/* Background Effects */}
      <div className="hero-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="hero-grid-pattern"></div>
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Left: Text */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="pulse"></span>
              Nền tảng ôn thi AI #1 Việt Nam
            </div>

            <h1>
              Chinh phục kỳ thi THPT{' '}
              <span className="gradient-text">thông minh hơn</span> với AI
            </h1>

            <p className="hero-description">
              Gia sư AI cá nhân hóa 24/7, đề luyện tập thích ứng theo năng lực,
              chấm bài luận tự động và tư vấn chọn ngành — tất cả trong một nền tảng duy nhất.
            </p>

            <div className="hero-actions">
              <button className="btn-primary" type="button" onClick={onOpenAuth}>
                <span>
                  Bắt đầu miễn phí
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </button>
              <button className="btn-secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Xem demo
              </button>
            </div>

            <div className="hero-stats-row">
              <div className="hero-stat">
                <span className="hero-stat-number">50,000+</span>
                <span className="hero-stat-label">Câu hỏi</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">9</span>
                <span className="hero-stat-label">Môn thi</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">24/7</span>
                <span className="hero-stat-label">Gia sư AI</span>
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="hero-visual">
            <div className="hero-visual-container">
              <div className="neural-network">
                {[
                  { top: '15%', left: '20%' },
                  { top: '25%', left: '70%' },
                  { top: '50%', left: '10%' },
                  { top: '55%', left: '85%' },
                  { top: '75%', left: '30%' },
                  { top: '80%', left: '65%' },
                  { top: '40%', left: '45%' },
                ].map((pos, i) => (
                  <div
                    key={i}
                    className="neural-node"
                    style={{ top: pos.top, left: pos.left, animationDelay: `${i * 0.4}s` }}
                  />
                ))}
                {[
                  // Line 1: Node 0 (20%, 15%) -> Node 1 (70%, 25%)
                  { top: '15%', left: '20%', width: '51%', transform: 'rotate(11.31deg)' },
                  // Line 2: Node 2 (10%, 50%) -> Node 6 (45%, 40%)
                  { top: '50%', left: '10%', width: '36.4%', transform: 'rotate(-15.95deg)' },
                  // Line 3: Node 6 (45%, 40%) -> Node 3 (85%, 55%)
                  { top: '40%', left: '45%', width: '42.7%', transform: 'rotate(20.56deg)' },
                  // Line 4: Node 2 (10%, 50%) -> Node 4 (30%, 75%)
                  { top: '50%', left: '10%', width: '32%', transform: 'rotate(51.34deg)' },
                  // Line 5: Node 4 (30%, 75%) -> Node 5 (65%, 80%)
                  { top: '75%', left: '30%', width: '35.4%', transform: 'rotate(8.13deg)' },
                  // Line 6: Node 5 (65%, 80%) -> Node 3 (85%, 55%)
                  { top: '80%', left: '65%', width: '32%', transform: 'rotate(-51.34deg)' },
                ].map((line, i) => (
                  <div
                    key={i}
                    className="neural-line"
                    style={{
                      top: line.top,
                      left: line.left,
                      width: line.width,
                      transform: line.transform,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                ))}
              </div>

              {/* Central Dashboard */}
              <div className="hero-dashboard">
                <div className="dashboard-header">
                  <div className="dashboard-avatar">HS</div>
                  <div className="dashboard-info">
                    <h4>Tiến độ ôn thi</h4>
                    <p>Tuần này</p>
                  </div>
                </div>
                <div className="mini-chart">
                  {miniChartBars.map((h, i) => (
                    <div
                      key={i}
                      className="mini-chart-bar"
                      style={{
                        height: `${h}%`,
                        animationDelay: `${0.8 + i * 0.1}s`,
                        opacity: 0.5 + (h / 200),
                      }}
                    />
                  ))}
                </div>
                <div className="dashboard-score">
                  <span className="dashboard-score-label">Điểm trung bình</span>
                  <span className="dashboard-score-value">8.5/10</span>
                </div>
              </div>

              <div className="hero-float-card card-1">
                <div className="float-card-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
                </div>
                <div className="float-card-title">Bài vừa hoàn thành</div>
                <div className="float-card-value">9/10 câu đúng</div>
              </div>

              <div className="hero-float-card card-2">
                <div className="float-card-icon" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>
                </div>
                <div className="float-card-title">Chuyên đề yếu</div>
                <div className="float-card-value">Cực trị hàm số</div>
              </div>

              <div className="hero-float-card card-3">
                <div className="float-card-icon" style={{ background: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8.01" y2="16"/><line x1="16" y1="16" x2="16.01" y2="16"/></svg>
                </div>
                <div className="float-card-title">Gia sư AI</div>
                <div className="float-card-value">Đang hoạt động</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
