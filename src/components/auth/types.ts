export type AuthMode = 'login' | 'signup';
export type AuthRole = 'student' | 'teacher' | 'parent';

export type AuthModalProps = {
  isOpen: boolean;
  initialMode: AuthMode;
  onClose: () => void;
  onSuccess?: (role: AuthRole) => void;
};
