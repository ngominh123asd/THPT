import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Features() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section className="features" id="features" ref={ref}>
      <div className="container">
        <div className={`animate-on-scroll ${isVisible ? 'visible' : ''}`} style={{ textAlign: 'center' }}>
          <span className="section-label">
            <span className="dot"></span>
            Tính năng nổi bật
          </span>
          <h2 className="section-title">
            Mọi thứ bạn cần để <span className="highlight">chinh phục kỳ thi</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            5 tính năng AI mạnh mẽ, được thiết kế riêng cho học sinh THPT Việt Nam.
          </p>
        </div>

        <div className={`features-bento ${isVisible ? 'visible' : ''}`}>
          {/* Card 1: Adaptive Practice - Large (span 7) */}
          <div className={`bento-card animate-on-scroll delay-1 ${isVisible ? 'visible' : ''}`}>
            <div className="bento-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg></div>
            <h3>Ôn thi thích ứng</h3>
            <p>
              Hệ thống tự động phân tích năng lực từng chuyên đề, ưu tiên câu hỏi bạn còn yếu.
              Sử dụng thuật toán IRT và Thompson Sampling để tối đa hóa hiệu quả ôn tập.
            </p>
            {/* Radar Chart Visual */}
            <div className="bento-visual">
              <div className="radar-chart">
                <svg viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
                  {/* Grid */}
                  {[80, 60, 40, 20].map((r) => (
                    <polygon
                      key={r}
                      className="radar-grid"
                      points={generatePolygonPoints(100, 100, r, 6)}
                    />
                  ))}
                  {/* Data */}
                  <polygon
                    className="radar-polygon"
                    points={generateRadarData(100, 100, [70, 50, 65, 40, 75, 60], 80)}
                  />
                  {/* Dots */}
                  {getRadarDotPositions(100, 100, [70, 50, 65, 40, 75, 60], 80).map((pos, i) => (
                    <circle key={i} className="radar-dot" cx={pos.x} cy={pos.y} r="4" />
                  ))}
                  {/* Labels */}
                  {['Đại số', 'Hình học', 'Giải tích', 'Xác suất', 'Lượng giác', 'Tổ hợp'].map(
                    (label, i) => {
                      const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                      const x = 100 + Math.cos(angle) * 95;
                      const y = 100 + Math.sin(angle) * 95;
                      return (
                        <text
                          key={i}
                          x={x}
                          y={y}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize="8"
                          fill="#94a3b8"
                          fontFamily="Inter, sans-serif"
                        >
                          {label}
                        </text>
                      );
                    }
                  )}
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: AI Tutor (span 5) */}
          <div className={`bento-card animate-on-scroll delay-2 ${isVisible ? 'visible' : ''}`}>
            <div className="bento-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg></div>
            <h3>Gia sư AI 24/7</h3>
            <p>
              Hỏi bất kỳ lúc nào, AI giải thích từng bước tư duy, phát hiện lỗi lặp lại và gợi ý bài tập phù hợp.
            </p>
            {/* Chat Simulation */}
            <div className="bento-visual">
              <div className="chat-simulation">
                <div className="chat-bubble user">Giải giúp mình bài cực trị hàm số y = x³ - 3x + 2</div>
                <div className="chat-bubble ai">
                  Để tìm cực trị, ta cần tính y' = 3x² - 3. Cho y' = 0, ta được x = ±1. Bạn hãy thử xét dấu y' nhé! 🧮
                </div>
                <div className="chat-bubble user">x = -1 là cực đại, x = 1 là cực tiểu đúng không?</div>
              </div>
            </div>
          </div>

          {/* Card 3: Essay Grading (span 4) */}
          <div className={`bento-card animate-on-scroll delay-3 ${isVisible ? 'visible' : ''}`}>
            <div className="bento-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></div>
            <h3>Chấm bài luận tự động</h3>
            <p>AI chấm theo tiêu chí chuẩn, nhận xét chi tiết từng đoạn, gợi ý cách viết tốt hơn.</p>
            {/* Score Gauge */}
            <div className="bento-visual">
              <div className="score-gauge">
                <div className="gauge-circle">
                  <svg viewBox="0 0 120 120">
                    <circle className="gauge-bg" cx="60" cy="60" r="50" />
                    <circle className="gauge-fill" cx="60" cy="60" r="50" />
                  </svg>
                  <div className="gauge-text">7.5</div>
                </div>
                <span className="gauge-label">Điểm ước tính tham khảo</span>
              </div>
            </div>
          </div>

          {/* Card 4: Career Guidance (span 4) */}
          <div className={`bento-card animate-on-scroll delay-4 ${isVisible ? 'visible' : ''}`}>
            <div className="bento-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
            <h3>Tư vấn chọn ngành</h3>
            <p>Đề xuất ngành/trường dựa trên năng lực thật và xu hướng thị trường.</p>
            {/* Career Match */}
            <div className="bento-visual">
              <div className="career-list">
                {[
                  { name: 'CNTT — Bách Khoa', pct: 92 },
                  { name: 'Kinh tế — NEU', pct: 78 },
                  { name: 'Y khoa — HMU', pct: 65 },
                ].map((item, i) => (
                  <div key={i} className="career-item">
                    <span style={{ fontSize: '0.8rem', minWidth: '110px', color: '#64748b' }}>
                      {item.name}
                    </span>
                    <div className="career-match-bar">
                      <div
                        className="career-match-fill"
                        style={{ width: `${item.pct}%`, transitionDelay: `${0.3 + i * 0.2}s` }}
                      />
                    </div>
                    <span className="career-match-pct">{item.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 5: AI Agent (span 4) */}
          <div className={`bento-card animate-on-scroll delay-5 ${isVisible ? 'visible' : ''}`}>
            <div className="bento-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
            <h3>AI Agent thông minh</h3>
            <p>Mô tả nhu cầu bằng lời, AI tự động thực hiện — không cần tìm nút bấm.</p>
            {/* Command Demo */}
            <div className="bento-visual">
              <div className="chat-simulation" style={{ gap: '8px' }}>
                <div className="chat-bubble user" style={{ fontSize: '0.8rem' }}>
                  "Cho mình luyện lại phần cực trị mà mình hay sai"
                </div>
                <div className="chat-bubble ai" style={{ fontSize: '0.8rem' }}>
                  ✅ Đã tạo phiên luyện tập: Toán — Cực trị hàm số (10 câu)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper functions for radar chart
function generatePolygonPoints(cx: number, cy: number, r: number, sides: number): string {
  return Array.from({ length: sides }, (_, i) => {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    return `${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`;
  }).join(' ');
}

function generateRadarData(cx: number, cy: number, values: number[], maxR: number): string {
  return values
    .map((v, i) => {
      const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2;
      const r = (v / 100) * maxR;
      return `${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`;
    })
    .join(' ');
}

function getRadarDotPositions(
  cx: number,
  cy: number,
  values: number[],
  maxR: number
): { x: number; y: number }[] {
  return values.map((v, i) => {
    const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2;
    const r = (v / 100) * maxR;
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
  });
}
