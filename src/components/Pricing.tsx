import { useScrollAnimation } from '../hooks/useScrollAnimation';

const plans = [
  {
    name: 'Miễn phí',
    price: '0đ',
    period: '',
    description: 'Trải nghiệm cơ bản để bắt đầu hành trình ôn thi.',
    features: [
      { text: '5 lượt luyện tập/ngày', included: true },
      { text: '3 câu hỏi gia sư AI/ngày', included: true },
      { text: 'Xem lại lịch sử làm bài', included: true },
      { text: 'Thống kê năng lực cơ bản', included: true },
      { text: 'Chấm bài luận tự động', included: false },
      { text: 'Tư vấn chọn ngành AI', included: false },
      { text: 'AI Agent thông minh', included: false },
      { text: 'Hỗ trợ ưu tiên', included: false },
    ],
    featured: false,
    btnText: 'Bắt đầu miễn phí',
    btnClass: 'secondary',
  },
  {
    name: 'Premium',
    price: '149K',
    period: '/tháng',
    description: 'Trọn bộ tính năng AI, không giới hạn, tối ưu cho mùa thi.',
    features: [
      { text: 'Luyện tập không giới hạn', included: true },
      { text: 'Gia sư AI 24/7 không giới hạn', included: true },
      { text: 'Phân tích năng lực chi tiết', included: true },
      { text: 'Đề thi thử mô phỏng', included: true },
      { text: 'Chấm bài luận tự động', included: true },
      { text: 'Tư vấn chọn ngành AI', included: true },
      { text: 'AI Agent thông minh', included: true },
      { text: 'Hỗ trợ ưu tiên 24/7', included: true },
    ],
    featured: true,
    btnText: 'Đăng ký Premium',
    btnClass: 'primary',
  },
];

type PricingProps = {
  onOpenAuth: () => void;
};

export default function Pricing({ onOpenAuth }: PricingProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="pricing" id="pricing" ref={ref}>
      <div className="container">
        <div className={`animate-on-scroll ${isVisible ? 'visible' : ''}`} style={{ textAlign: 'center' }}>
          <span className="section-label">
            <span className="dot"></span>
            Bảng giá
          </span>
          <h2 className="section-title">
            Chọn gói <span className="highlight">phù hợp</span> với bạn
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Bắt đầu miễn phí, nâng cấp khi bạn cần nhiều hơn. Không ràng buộc, hủy bất cứ lúc nào.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card animate-scale delay-${i + 1} ${plan.featured ? 'featured' : ''} ${
                isVisible ? 'visible' : ''
              }`}
            >
              {plan.featured && <div className="pricing-popular">Phổ biến nhất</div>}
              <div className="pricing-name">{plan.name}</div>
              <div className="pricing-price">
                {plan.price}
                {plan.period && <span className="period">{plan.period}</span>}
              </div>
              <p className="pricing-desc">{plan.description}</p>
              <div className="pricing-features">
                {plan.features.map((feature, j) => (
                  <div key={j} className="pricing-feature">
                    <span className={`check ${feature.included ? 'yes' : 'no'}`}>
                      {feature.included ? '✓' : '—'}
                    </span>
                    <span style={{ opacity: feature.included ? 1 : 0.5 }}>{feature.text}</span>
                  </div>
                ))}
              </div>
              <button className={`pricing-btn ${plan.btnClass}`} type="button" onClick={onOpenAuth}>
                {plan.btnText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
