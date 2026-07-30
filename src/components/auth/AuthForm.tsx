import { authRoles } from './authOptions';
import type { AuthMode, AuthRole } from './types';

export type AuthFormProps = {
  mode: AuthMode;
  role: AuthRole;
  onModeChange: (mode: AuthMode) => void;
  onRoleChange: (role: AuthRole) => void;
  onSubmit: () => void;
};

export function LoginForm({
  role,
  onModeChange,
  onRoleChange,
  onSubmit,
}: Omit<AuthFormProps, 'mode'>) {
  return (
    <div className="auth-content">
      <header className="auth-heading">
        <h2>Tiếp tục lộ trình của bạn</h2>
      </header>

      <div className="auth-tabs" role="tablist" aria-label="Chọn đăng nhập hoặc đăng ký">
        <button type="button" className="active" onClick={() => onModeChange('login')}>
          Đăng nhập
        </button>
        <button type="button" onClick={() => onModeChange('signup')}>
          Đăng ký
        </button>
      </div>

      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <label className="auth-field compact">
          <span>Vai trò</span>
          <select value={role} onChange={(event) => onRoleChange(event.target.value as AuthRole)}>
            {authRoles.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className="auth-field">
          <span>Tên tài khoản (hoặc địa chỉ email)</span>
          <input type="email" placeholder="example@gmail.com" autoComplete="email" />
        </label>

        <label className="auth-field">
          <span>Mật khẩu</span>
          <div className="password-field">
            <input
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
            />
            <button type="button" aria-label="Hiện mật khẩu">
              ◉
            </button>
          </div>
        </label>

        <div className="auth-row">
          <label className="auth-check">
            <input type="checkbox" defaultChecked />
            <span />
            Lưu thông tin đăng nhập
          </label>
          <button type="button">Quên tài khoản?</button>
        </div>

        <button className="auth-submit" type="submit">
          Đăng nhập
        </button>
      </form>

      <div className="auth-divider">
        <span>HOẶC ĐĂNG NHẬP BẰNG</span>
      </div>
      <div className="social-row">
        <button type="button">
          <span className="google">G</span>
          Google
        </button>
        <button type="button">
          <span className="facebook">f</span>
          Facebook
        </button>
      </div>
    </div>
  );
}

export function SignupForm({
  role,
  onModeChange,
  onRoleChange,
  onSubmit,
}: Omit<AuthFormProps, 'mode'>) {
  return (
    <div className="auth-content auth-content--signup">
      <header className="auth-heading">
        <h2>Mở hồ sơ học tập mới</h2>
      </header>

      <div className="auth-tabs" role="tablist" aria-label="Chọn đăng nhập hoặc đăng ký">
        <button type="button" onClick={() => onModeChange('login')}>
          Đăng nhập
        </button>
        <button type="button" className="active" onClick={() => onModeChange('signup')}>
          Đăng ký
        </button>
      </div>

      <form
        className="auth-form auth-form--signup"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <label className="auth-field compact">
          <span>Vai trò</span>
          <select value={role} onChange={(event) => onRoleChange(event.target.value as AuthRole)}>
            {authRoles.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className="auth-field">
          <span>Tên tài khoản (hoặc địa chỉ email)</span>
          <input type="email" placeholder="example@gmail.com" autoComplete="email" />
        </label>

        <label className="auth-field">
          <span>Tên hiển thị</span>
          <input type="text" placeholder="Nguyen Van A" autoComplete="name" />
        </label>

        <label className="auth-field">
          <span>Mật khẩu</span>
          <div className="password-field">
            <input
              type="password"
              placeholder="Tạo mật khẩu mạnh"
              autoComplete="new-password"
            />
            <button type="button" aria-label="Hiện mật khẩu">
              ◉
            </button>
          </div>
        </label>

        <label className="auth-field">
          <span>Xác nhận mật khẩu</span>
          <input type="password" placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
        </label>

        <div className="auth-row">
          <label className="auth-check">
            <input type="checkbox" />
            <span />
            Tôi đồng ý với điều khoản sử dụng
          </label>
          <button type="button">Cần trợ giúp?</button>
        </div>

        <button className="auth-submit" type="submit">
          Đăng ký
        </button>
      </form>
    </div>
  );
}