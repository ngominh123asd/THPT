type AuthVisualProps = {
  onClose: () => void;
};

export function AuthVisual({ onClose }: AuthVisualProps) {
  return (
    <section className="auth-visual" aria-label="AI Study Coach">
      <button className="auth-back" type="button" aria-label="Quay lại" onClick={onClose}>
        ‹
      </button>

      <div className="visual-glow glow-top" aria-hidden="true" />
      <div className="visual-glow glow-bottom" aria-hidden="true" />
      <span className="visual-spark spark-a" aria-hidden="true" />
      <span className="visual-spark spark-b" aria-hidden="true" />
      <svg className="visual-orbits" viewBox="0 0 620 620" aria-hidden="true">
        <ellipse cx="328" cy="306" rx="235" ry="144" />
        <ellipse cx="328" cy="306" rx="146" ry="234" transform="rotate(-27 328 306)" />
        <circle cx="179" cy="226" r="6" />
        <circle cx="488" cy="288" r="8" />
        <circle cx="307" cy="510" r="5" />
      </svg>

      <span className="visual-dot dot-a" />
      <span className="visual-dot dot-b" />
      <span className="visual-dot dot-c" />
      <span className="visual-icon book">✦</span>
      <span className="visual-icon cap">◇</span>

      <svg className="learning-constellation" viewBox="0 0 620 620" aria-hidden="true">
        <path d="M92 332C156 168 314 96 468 156" />
        <path d="M138 452c94-92 205-122 344-96" />
        <path d="M198 214c92 44 146 98 190 210" />
        <circle cx="198" cy="214" r="18" />
        <circle cx="388" cy="424" r="34" />
        <circle cx="482" cy="356" r="20" />
        <circle cx="138" cy="452" r="16" />
      </svg>

      <div className="floating-card focus-card" aria-hidden="true">
        <span>Focus score</span>
        <strong>92%</strong>
      </div>

      <div className="floating-card career-card" aria-hidden="true">
        <span>Gợi ý ngành</span>
        <strong>AI Engineer</strong>
      </div>

      <div className="floating-card streak-card" aria-hidden="true">
        <span>Streak</span>
        <strong>12 ngày</strong>
      </div>

      <div className="chat-preview">
        <div className="chat-top">
          <span className="chat-avatar">AI</span>
          <div>
            <strong>eduAI Mentor</strong>
            <small>
              <i />
              Online
            </small>
          </div>
          <b>×</b>
        </div>
        <div className="chat-content">
          <p>Mình vừa đọc nhịp học tuần này của bạn.</p>
          <p>Hôm nay nên ưu tiên:</p>
          <ul>
            <li>15 phút ôn lỗi sai Tiếng Anh</li>
            <li>1 đề mini môn Toán</li>
            <li>Cập nhật bản đồ Learning DNA</li>
          </ul>
          <p>Bạn muốn bắt đầu từ đâu?</p>
          <div>
            <span>Ôn lỗi sai</span>
            <span>Đề mini</span>
            <span>DNA học tập</span>
          </div>
        </div>
        <div className="chat-input">
          <span>Nhập câu hỏi của bạn...</span>
          <button type="button" aria-label="Gửi">
            ➤
          </button>
        </div>
      </div>

      <div className="visual-copy">
        <h2>Learning DNA</h2>
        <p>Mỗi lần đăng nhập là một lát cắt mới về cách bạn học tốt nhất.</p>
      </div>
    </section>
  );
}
