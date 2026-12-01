import type { Access, CollectionAfterLoginHook, CollectionBeforeChangeHook, CollectionConfig } from 'payload';
import { adminFieldOnly, isAdmin, isAdminUser } from '../access';
import { auditAfterChange, auditAfterDelete } from '../hooks/auditLog';

// Cho phép tạo user khi chưa có user nào (luồng create-first-user), còn lại chỉ admin.
const canCreate: Access = async ({ req }) => {
  if (isAdminUser(req)) return true;
  const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true, req });
  return totalDocs === 0;
};

const adminOrSelf: Access = ({ req }) => {
  if (!req.user) return false;
  if (isAdminUser(req)) return true;
  return { id: { equals: req.user.id } };
};

// User đầu tiên luôn là admin.
const firstUserIsAdmin: CollectionBeforeChangeHook = async ({ data, operation, req }) => {
  if (operation !== 'create') return data;
  const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true, req });
  if (totalDocs === 0) data.roles = ['admin'];
  return data;
};

// Mỗi lần đăng nhập, ngôn ngữ nội dung (ô "Ngôn ngữ" trên thanh trên cùng) quay về mặc định Tiếng Việt.
// Payload lưu lựa chọn locale vào payload-preferences theo user; xoá đi để lần mở đầu tiên dùng defaultLocale ('vi').
// Trong phiên đăng nhập, người dùng đổi sang English thì vẫn giữ English khi chuyển trang.
const resetLocaleOnLogin: CollectionAfterLoginHook = async ({ req, user }) => {
  try {
    await req.payload.delete({
      collection: 'payload-preferences',
      where: {
        and: [
          { key: { equals: 'locale' } },
          { 'user.relationTo': { equals: 'users' } },
          { 'user.value': { equals: user.id } },
        ],
      },
      overrideAccess: true,
      req,
    });
  } catch (err) {
    req.payload.logger.warn({ err, msg: 'Không xoá được tuỳ chọn ngôn ngữ khi đăng nhập' });
  }
  return user;
};

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  labels: {
    singular: { vi: 'Người dùng', en: 'User' },
    plural: { vi: 'Người dùng', en: 'Users' },
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'phone', 'roles'],
    group: { vi: 'Hệ thống', en: 'System' },
    // Tạo người dùng xong thì quay về danh sách (mới nhất lên đầu) thay vì ở lại trang chi tiết.
    components: {
      edit: {
        beforeDocumentControls: ['/payload/components/admin/RedirectToListAfterCreate#RedirectToListAfterCreate'],
      },
    },
  },
  access: {
    create: canCreate,
    read: adminOrSelf,
    update: adminOrSelf,
    delete: isAdmin,
    admin: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeChange: [firstUserIsAdmin],
    afterLogin: [resetLocaleOnLogin],
    afterChange: [auditAfterChange],
    afterDelete: [auditAfterDelete],
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: { vi: 'Họ tên', en: 'Name' } },
    { name: 'phone', type: 'text', label: { vi: 'Số điện thoại', en: 'Phone' } },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      saveToJWT: true,
      defaultValue: ['sale'],
      label: { vi: 'Vai trò', en: 'Roles' },
      options: [
        { label: { vi: 'Quản trị', en: 'Admin' }, value: 'admin' },
        { label: { vi: 'Nhân viên bán hàng', en: 'Sale' }, value: 'sale' },
      ],
      access: { create: adminFieldOnly, update: adminFieldOnly },
      admin: { position: 'sidebar' },
    },
  ],
};
