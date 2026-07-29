import { useScrollAnimation } from '../hooks/useScrollAnimation';

const techCards = [
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>,
    title: 'Semantic Caching',
    description:
      'Cache theo ngữ nghĩa — các câu hỏi tương tự nhau được nhận diện và trả lời tức thì, giảm 60% lượt gọi AI.',
    bars: [90, 70, 85, 60, 95, 80, 75],
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    title: 'Model Routing thông minh',
    description:
      'Tự động phân loại độ phức tạp: tác vụ đơn giản dùng model nhanh, tác vụ phức tạp mới dùng model mạnh — tối ưu cả tốc độ lẫn chi phí.',
    bars: [40, 85, 30, 90, 50, 95, 45],
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    title: 'Thompson Sampling + IRT',
    description:
      'Thuật toán chọn câu hỏi chạy dưới 10ms, không cần AI — đảm bảo mỗi câu hỏi đều tối đa hóa thông tin về năng lực.',
    bars: [95, 90, 92, 88, 94, 91, 93],
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
    title: 'Streaming Response',
    description:
      'Phản hồi xuất hiện dần từng chữ, học sinh thấy kết quả gần như ngay lập tức thay vì chờ đợi.',
    bars: [70, 75, 80, 85, 88, 90, 95],
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    title: 'HNSW Vector Search',
    description:
      'Tìm kiếm ngữ nghĩa tốc độ cao trong ngân hàng hàng triệu câu hỏi, tra cứu dưới 50ms.',
    bars: [85, 60, 90, 55, 80, 95, 70],
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Request Coalescing',
    description:
      'Gộp các yêu cầu trùng lặp thành một, tránh lãng phí khi nhiều học sinh hỏi cùng một câu đồng thời.',
    bars: [50, 90, 45, 85, 55, 92, 48],
  },
];

export default function AITechnology() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section className="ai-tech" id="technology" ref={ref}>
      <div className="container">
        <div className={`animate-on-scroll ${isVisible ? 'visible' : ''}`} style={{ textAlign: 'center' }}>
          <span className="section-label">
            <span className="dot"></span>
            Công nghệ
          </span>
          <h2 className="section-title">
            Kiến trúc <span className="highlight">AI tiên tiến</span> đằng sau
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Được xây dựng với các thuật toán tối ưu hiệu năng hàng đầu, đảm bảo trải nghiệm nhanh và mượt mà.
          </p>
        </div>

        <div className="ai-tech-grid">
          {/* Tech Cards */}
          <div className="ai-tech-cards">
            {techCards.map((card, i) => (
              <div
                key={i}
                className={`tech-card animate-scale delay-${i + 1} ${isVisible ? 'visible' : ''}`}
              >
                <div className="tech-card-header">
                  <div className="tech-card-icon">{card.icon}</div>
                  <h4>{card.title}</h4>
                </div>
                <p>{card.description}</p>
                <div className="perf-viz">
                  {card.bars.map((h, j) => (
                    <div
                      key={j}
                      className="perf-bar"
                      style={{
                        height: isVisible ? `${h}%` : '4px',
                        transitionDelay: `${0.2 + i * 0.1 + j * 0.05}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
