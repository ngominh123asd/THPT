import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    number: 1,
    title: 'Đăng ký tài khoản',
    description:
      'Tạo tài khoản miễn phí chỉ trong 30 giây. Đăng nhập bằng email hoặc tài khoản Google.',
    visual: 'mindmap',
    mindmapData: {
      center: 'Hồ sơ học sinh',
      branches: ['Lớp 12A1', 'Mục tiêu: 9 điểm', 'Khối A00', 'THPT QG 2027'],
    },
  },
  {
    number: 2,
    title: 'AI phân tích năng lực',
    description:
      'Làm bài đánh giá đầu vào, AI lập tức vẽ bản đồ năng lực theo từng chuyên đề, phát hiện điểm mạnh và điểm yếu.',
    visual: 'progress',
    progressData: [
      { label: 'Đại số', value: 85 },
      { label: 'Hình học', value: 60 },
      { label: 'Giải tích', value: 72 },
      { label: 'Xác suất', value: 45 },
    ],
  },
  {
    number: 3,
    title: 'Ôn luyện cá nhân hóa',
    description:
      'Hệ thống tự động tạo lộ trình ôn tập riêng biệt. Gia sư AI hỗ trợ giải đáp 24/7, chấm bài luận trong vài giây.',
    visual: 'donut',
  },
  {
    number: 4,
    title: 'Chinh phục kỳ thi',
    description:
      'Theo dõi tiến bộ qua biểu đồ trực quan. Thi thử mô phỏng đề thật. Tự tin bước vào phòng thi.',
    visual: 'chart',
    chartData: [30, 45, 55, 50, 65, 72, 80, 85, 90],
  },
];

export default function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section className="how-it-works" id="how-it-works" ref={ref}>
      <div className="container">
        <div className={`animate-on-scroll ${isVisible ? 'visible' : ''}`} style={{ textAlign: 'center' }}>
          <span className="section-label">
            <span className="dot"></span>
            Quy trình
          </span>
          <h2 className="section-title">
            Cách <span className="highlight">EduAI</span> hoạt động
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            4 bước đơn giản để bắt đầu hành trình chinh phục kỳ thi THPT Quốc gia.
          </p>
        </div>

        <div className="process-flow">
          <div className="flow-main">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`flow-step animate-on-scroll delay-${i + 1} ${isVisible ? 'visible' : ''}`}
              >
                {/* Content side */}
                <div className="flow-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>

                {/* Center node */}
                <div className="flow-step-node">{step.number}</div>

                {/* Visual side */}
                <div className="flow-step-visual">
                  {step.visual === 'mindmap' && step.mindmapData && (
                    <div className="mindmap-visual">
                      <div className="mindmap-container">
                        <div className="mindmap-center">{step.mindmapData.center}</div>
                        <div className="mindmap-branches">
                          {step.mindmapData.branches.map((b, j) => (
                            <div key={j} className="mindmap-branch">
                              {b}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {step.visual === 'progress' && step.progressData && (
                    <div className="flow-progress-bars">
                      {step.progressData.map((item, j) => (
                        <div key={j} className="flow-progress-item">
                          <span className="flow-progress-label">{item.label}</span>
                          <div className="flow-progress-bar">
                            <div
                              className="flow-progress-fill"
                              style={{
                                width: `${item.value}%`,
                                transitionDelay: `${0.5 + j * 0.2}s`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {step.visual === 'donut' && (
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                      <div className="mini-donut">
                        <svg viewBox="0 0 100 100" width="100" height="100">
                          <circle className="mini-donut-bg" cx="50" cy="50" r="40" />
                          <circle className="mini-donut-fill" cx="50" cy="50" r="40" />
                        </svg>
                        <div className="mini-donut-text">75%</div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
                          Hoàn thành lộ trình
                        </span>
                        <span
                          style={{
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            color: 'var(--color-primary-lighter)',
                          }}
                        >
                          15/20 chuyên đề
                        </span>
                      </div>
                    </div>
                  )}

                  {step.visual === 'chart' && step.chartData && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          color: 'rgba(255,255,255,0.5)',
                          textAlign: 'center',
                        }}
                      >
                        Xu hướng điểm số
                      </span>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-end',
                          gap: '6px',
                          height: '80px',
                          justifyContent: 'center',
                        }}
                      >
                        {step.chartData.map((v, j) => (
                          <div
                            key={j}
                            className="flow-progress-fill"
                            style={{
                              width: '14px',
                              height: `${v}%`,
                              borderRadius: '4px 4px 0 0',
                              background:
                                'linear-gradient(to top, var(--color-primary), var(--color-primary-lighter))',
                              transform: 'none',
                              transitionDelay: `${0.5 + j * 0.1}s`,
                              opacity: 0.5 + v / 200,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
