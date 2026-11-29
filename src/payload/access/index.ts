import type { Access, FieldAccess, PayloadRequest } from 'payload';

// Hai vai trò: admin (toàn quyền) và sale (chỉ thấy lead/lịch hẹn/đơn hàng được giao).
export type Role = 'admin' | 'sale';

type ReqUser = { id: number | string; roles?: Role[] | null } | null | undefined;

export const hasRole = (user: ReqUser, role: Role) => Boolean(user?.roles?.includes(role));
export const isAdminUser = (req: PayloadRequest) => hasRole(req.user as ReqUser, 'admin');

export const isAdmin: Access = ({ req }) => isAdminUser(req);
export const isLoggedIn: Access = ({ req }) => Boolean(req.user);
export const anyone: Access = () => true;

// Nội dung công khai: ai cũng đọc được bản đã xuất bản; người đăng nhập đọc được cả bản nháp.
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true;
  return { _status: { equals: 'published' } };
};

// Admin thấy tất cả; Sale chỉ thấy bản ghi có assignedTo = chính mình.
export const adminOrAssigned: Access = ({ req }) => {
  if (!req.user) return false;
  if (isAdminUser(req)) return true;
  return { assignedTo: { equals: req.user.id } };
};

// Field-level: chỉ admin được sửa (giá, người phụ trách...).
export const adminFieldOnly: FieldAccess = ({ req }) => isAdminUser(req);
