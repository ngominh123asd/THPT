import { useState } from 'react';
import { AuthForm } from './auth/AuthForm';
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

      <div className="auth-card">
        <AuthVisual onClose={onClose} />

        <section className="auth-panel">
          <button className="auth-close" type="button" aria-label="Đóng form" onClick={onClose}>
            ×
          </button>

          <AuthForm
            mode={mode}
            role={role}
            onModeChange={setMode}
            onRoleChange={setRole}
            onSubmit={() => onSuccess?.(role)}
          />
        </section>
      </div>
    </div>
  );
}
