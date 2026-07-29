import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqData = [
  {
    question: 'EduAI có thay thế được gia sư thật không?',
    answer:
      'EduAI không nhằm thay thế hoàn toàn giáo viên hay gia sư, mà đóng vai trò bổ trợ — giúp học sinh có thể ôn tập và được giải đáp 24/7 với chi phí thấp hơn rất nhiều. Điểm chấm bài luận là "điểm tham khảo", luôn được ghi rõ để học sinh không nhầm lẫn với đánh giá chính thức.',
  },
  {
    question: 'AI có bị sai (hallucination) khi giải bài không?',
    answer:
      'Chúng tôi sử dụng kỹ thuật RAG (Retrieval-Augmented Generation) — AI luôn tra cứu trong ngân hàng đề và tài liệu chuẩn trước khi trả lời, giảm thiểu tối đa khả năng đưa thông tin sai. Ngoài ra, hệ thống luôn ghi rõ "đây là gợi ý tham khảo" và khuyến khích học sinh kiểm chứng.',
  },
  {
    question: 'Dữ liệu cá nhân của học sinh có được bảo vệ không?',
    answer:
      'Tuyệt đối. EduAI tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân. Đặc biệt với người dùng vị thành niên, chúng tôi yêu cầu sự đồng ý rõ ràng từ phụ huynh và mã hóa toàn bộ dữ liệu truyền tải qua HTTPS.',
  },
  {
    question: 'Hệ thống có bị chậm khi nhiều người dùng cùng lúc không?',
    answer:
      'Kiến trúc của EduAI được thiết kế để mở rộng theo chiều ngang (horizontal scaling). Chúng tôi sử dụng nhiều kỹ thuật tối ưu: semantic caching, model routing, request coalescing, streaming response — đảm bảo phản hồi gia sư AI bắt đầu trong dưới 1.5 giây ngay cả trong giờ cao điểm.',
  },
  {
    question: 'Phụ huynh có thể theo dõi tiến độ con em không?',
    answer:
      'Có. Phụ huynh có tài khoản riêng để xem báo cáo tiến độ theo môn/chuyên đề, nhận thông báo định kỳ và cảnh báo khi chuyên đề nào đó của con đang yếu đi. Tính năng này có thể bật/tắt theo ý muốn.',
  },
  {
    question: 'Gói miễn phí có đủ để ôn thi hiệu quả không?',
    answer:
      'Gói miễn phí cho phép 5 lượt luyện tập và 3 câu hỏi gia sư mỗi ngày — đủ để trải nghiệm và bắt đầu. Tuy nhiên, để ôn luyện chuyên sâu với đầy đủ tính năng (chấm luận, tư vấn ngành, AI Agent), gói Premium sẽ phù hợp hơn, đặc biệt trong giai đoạn nước rút trước kỳ thi.',
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq" ref={ref}>
      <div className="container">
        <div className={`animate-on-scroll ${isVisible ? 'visible' : ''}`} style={{ textAlign: 'center' }}>
          <span className="section-label">
            <span className="dot"></span>
            FAQ
          </span>
          <h2 className="section-title">
            Câu hỏi <span className="highlight">thường gặp</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Giải đáp những thắc mắc phổ biến nhất về nền tảng EduAI.
          </p>
        </div>

        <div className="faq-list">
          {faqData.map((faq, i) => (
            <div
              key={i}
              className={`faq-item animate-on-scroll delay-${Math.min(i + 1, 6)} ${
                activeIndex === i ? 'active' : ''
              } ${isVisible ? 'visible' : ''}`}
            >
              <button className="faq-question" onClick={() => toggle(i)}>
                <span>{faq.question}</span>
                <span className="faq-toggle">+</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
