import { useCountUp } from '../hooks/useScrollAnimation';

const stats = [
  {
    value: 50000,
    suffix: '+',
    label: 'Câu hỏi trong ngân hàng đề',
    chartBars: [12, 18, 15, 22, 28, 25, 30],
  },
  {
    value: 9,
    suffix: ' môn',
    label: 'Môn thi được hỗ trợ đầy đủ',
    chartBars: [30, 28, 25, 22, 20, 18, 15],
  },
  {
    value: 99,
    suffix: '.5%',
    label: 'Uptime cam kết SLA',
    chartBars: [28, 29, 30, 29, 30, 30, 30],
  },
  {
    value: 1,
    suffix: '.5s',
    label: 'Thời gian phản hồi AI',
    chartBars: [20, 16, 14, 12, 10, 8, 6],
  },
];

export default function Stats() {
  const counter1 = useCountUp(stats[0].value, 2500);
  const counter2 = useCountUp(stats[1].value, 1500);
  const counter3 = useCountUp(stats[2].value, 2000);
  const counter4 = useCountUp(stats[3].value, 1000);
  const counters = [counter1, counter2, counter3, counter4];

  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-item" ref={counters[i].ref}>
              <div className="stat-number">
                {counters[i].count.toLocaleString()}
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-mini-chart">
                {stat.chartBars.map((h, j) => (
                  <div
                    key={j}
                    className="stat-mini-bar"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
