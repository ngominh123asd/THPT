import { authRoles } from './authOptions';
import type { AuthMode, AuthRole } from './types';

type AuthFormProps = {
  mode: AuthMode;
  role: AuthRole;
  onModeChange: (mode: AuthMode) => void;
  onRoleChange: (role: AuthRole) => void;
  onSubmit: () => void;
};

export function AuthForm({ mode, role, onModeChange, onRoleChange, onSubmit }: AuthFormProps) {
  const isLogin = mode === 'login';

  return (
    <div className={`auth-scroll auth-scroll--${mode}`}>
      <div className={`auth-content auth-content--${mode}`}>
        <header className="auth-heading">
          <h2 id="auth-title">{isLogin ? 'Tiếp tục lộ trình của bạn' : 'Mở hồ sơ học tập mới'}</h2>
        </header>

        <div className="auth-tabs" role="tablist" aria-label="Chọn đăng nhập hoặc đăng ký">
          <button type="button" className={isLogin ? 'active' : ''} onClick={() => onModeChange('login')}>
            Đăng nhập
          </button>
          <button type="button" className={!isLogin ? 'active' : ''} onClick={() => onModeChange('signup')}>
            Đăng ký
          </button>
        </div>

        <form
          className={`auth-form auth-form--${mode}`}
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

          {!isLogin ? (
            <label className="auth-field">
              <span>Tên hiển thị</span>
              <input type="text" placeholder="Nguyen Van A" autoComplete="name" />
            </label>
          ) : null}

          <label className="auth-field">
            <span>Mật khẩu</span>
            <div className="password-field">
              <input
                type="password"
                placeholder={isLogin ? '••••••••' : 'Tạo mật khẩu mạnh'}
                autoComplete={isLogin ? 'current-password' : 'new-password'}
              />
              <button type="button" aria-label="Hiện mật khẩu">
                ◉
              </button>
            </div>
          </label>

          {!isLogin ? (
            <label className="auth-field">
              <span>Xác nhận mật khẩu</span>
              <input type="password" placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
            </label>
          ) : null}

          <div className="auth-row">
            <label className="auth-check">
              <input type="checkbox" defaultChecked={isLogin} />
              <span />
              {isLogin ? 'Lưu thông tin đăng nhập' : 'Tôi đồng ý với điều khoản sử dụng'}
            </label>
            <button type="button">{isLogin ? 'Quên tài khoản?' : 'Cần trợ giúp?'}</button>
          </div>

          <button className="auth-submit" type="submit">
            {isLogin ? 'Đăng nhập' : 'Đăng ký'}
          </button>
        </form>

        {isLogin ? (
          <>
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
          </>
        ) : null}
      </div>
    </div>
  );
}
