import { useScrollAnimation } from '../hooks/useScrollAnimation';

const painPoints = [
  {
    problem: { 
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>, 
      text: 'Ôn tập dàn trải, không biết mình yếu ở đâu để tập trung đúng chỗ.' 
    },
    solution: { 
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>, 
      text: 'AI phân tích năng lực từng chuyên đề, tự động ưu tiên phần cần cải thiện nhất.' 
    },
  },
  {
    problem: { 
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>, 
      text: 'Không phải gia đình nào cũng đủ điều kiện thuê gia sư riêng cho từng môn.' 
    },
    solution: { 
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>, 
      text: 'Gia sư AI sẵn sàng 24/7, giải thích từng bước với chi phí chỉ bằng một phần nhỏ.' 
    },
  },
  {
    problem: { 
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, 
      text: 'Chấm bài luận tốn thời gian, phản hồi chậm và thường quá chung chung.' 
    },
    solution: { 
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>, 
      text: 'AI chấm bài theo tiêu chí chuẩn, nhận xét cụ thể từng đoạn trong vài giây.' 
    },
  },
  {
    problem: { 
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>, 
      text: 'Thiếu thông tin cá nhân hóa để chọn ngành/trường phù hợp năng lực thật sự.' 
    },
    solution: { 
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>, 
      text: 'Tư vấn dựa trên dữ liệu học lực thực + sở thích + xu hướng thị trường lao động.' 
    },
  },
];

export default function PainPoints() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="pain-points" id="pain-points" ref={ref}>
      <div className="container">
        <div className={`animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          <span className="section-label">
            <span className="dot"></span>
            Vấn đề & Giải pháp
          </span>
          <h2 className="section-title">
            Hiểu đúng <span className="highlight">vấn đề</span>, giải quyết đúng cách
          </h2>
          <p className="section-subtitle">
            Hàng triệu học sinh THPT đang đối mặt với những thách thức này mỗi ngày. EduAI mang đến giải pháp thông minh.
          </p>
        </div>

        <div className="pain-points-grid">
          {painPoints.map((item, i) => (
            <div
              key={i}
              className={`pain-card animate-on-scroll delay-${i + 1} ${isVisible ? 'visible' : ''}`}
            >
              <div className="pain-card-before">
                <div className="pain-icon problem">{item.problem.icon}</div>
                <div>
                  <div className="pain-label problem">Vấn đề</div>
                  <div className="pain-text">{item.problem.text}</div>
                </div>
              </div>
              <div className="pain-card-after">
                <div className="pain-icon solution">{item.solution.icon}</div>
                <div>
                  <div className="pain-label solution">Giải pháp EduAI</div>
                  <div className="pain-text">{item.solution.text}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
