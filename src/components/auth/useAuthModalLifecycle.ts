import { useEffect } from 'react';
import type { AuthMode } from './types';

type UseAuthModalLifecycleArgs = {
  isOpen: boolean;
  initialMode: AuthMode;
  onClose: () => void;
  onModeReset: (mode: AuthMode) => void;
};

export function useAuthModalLifecycle({
  isOpen,
  initialMode,
  onClose,
  onModeReset,
}: UseAuthModalLifecycleArgs) {
  useEffect(() => {
    if (!isOpen) return;

    onModeReset(initialMode);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [initialMode, isOpen, onClose, onModeReset]);
}
