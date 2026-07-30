import { useState } from 'react';
import { LoginForm, SignupForm } from './auth/AuthForm';
import { AuthVisual } from './auth/AuthVisual';
import { useAuthModalLifecycle } from './auth/useAuthModalLifecycle';
import type { AuthModalProps, AuthMode, AuthRole } from './auth/types';
import './AuthModal.css';

export type { AuthMode, AuthRole };

export default function AuthModal({ isOpen, initialMode, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [role, setRole] = useState<AuthRole>('student');

  useAuthModalLifecycle({
    isOpen,
    initialMode,
    onClose,
    onModeReset: setMode,
  });

  if (!isOpen) return null;

  return (
    <div className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="auth-backdrop" type="button" aria-label="Đóng form" onClick={onClose} />

      <div className={`auth-card auth-card--${mode}`}>
        <button className="auth-close auth-close--global" type="button" aria-label="Đóng form" onClick={onClose}>
          ×
        </button>

        {/* Left half: Login Form */}
        <div className="auth-form-panel auth-form-panel--login">
          <div className="auth-scroll">
            <LoginForm
              role={role}
              onModeChange={setMode}
              onRoleChange={setRole}
              onSubmit={() => onSuccess?.(role)}
            />
          </div>
        </div>

        {/* Right half: Signup Form */}
        <div className="auth-form-panel auth-form-panel--signup">
          <div className="auth-scroll">
            <SignupForm
              role={role}
              onModeChange={setMode}
              onRoleChange={setRole}
              onSubmit={() => onSuccess?.(role)}
            />
          </div>
        </div>

        {/* Sliding Visual Overlay */}
        <div className="auth-visual-overlay">
          <AuthVisual onClose={onClose} />
        </div>
      </div>
    </div>
  );
}
