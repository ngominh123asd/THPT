export type AuthMode = 'login' | 'signup';
export type AuthRole = 'student' | 'teacher' | 'parent' | 'admin';

export type AuthModalProps = {
  isOpen: boolean;
  initialMode: AuthMode;
  onClose: () => void;
  onSuccess?: (role: AuthRole) => void;
};
