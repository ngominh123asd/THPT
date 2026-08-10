import type { AuthRole } from './types';

export const authRoles: { value: AuthRole; label: string }[] = [
  { value: 'student', label: 'Học sinh - Dashboard học tập' },
  { value: 'teacher', label: 'Giáo viên - Quản lý lớp học' },
  { value: 'parent', label: 'Phụ huynh - Theo dõi con' },
  { value: 'admin', label: 'Quản trị viên - Điều khiển hệ thống' },
];
