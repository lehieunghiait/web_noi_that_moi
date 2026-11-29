import type { CollectionConfig } from 'payload';
import { isAdmin } from '../access';

// Nhật ký thao tác: chỉ ghi qua Local API (overrideAccess), không ai sửa/xoá được.
export const AuditLogs: CollectionConfig = {
  slug: 'audit-logs',
  labels: {
    singular: { vi: 'Nhật ký thao tác', en: 'Audit log' },
    plural: { vi: 'Nhật ký thao tác', en: 'Audit logs' },
  },
  timestamps: true,
  defaultSort: '-createdAt',
  admin: {
    useAsTitle: 'entity',
    group: { vi: 'Hệ thống', en: 'System' },
    defaultColumns: ['createdAt', 'user', 'action', 'entity', 'docId'],
    listSearchableFields: ['entity', 'docId'],
  },
  access: {
    read: isAdmin,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    {
      name: 'action',
      type: 'select',
      required: true,
      label: { vi: 'Thao tác', en: 'Action' },
      options: [
        { label: { vi: 'Tạo', en: 'Create' }, value: 'create' },
        { label: { vi: 'Sửa', en: 'Update' }, value: 'update' },
        { label: { vi: 'Xoá', en: 'Delete' }, value: 'delete' },
      ],
    },
    { name: 'entity', type: 'text', required: true, index: true, label: { vi: 'Đối tượng', en: 'Entity' } },
    { name: 'docId', type: 'text', index: true, label: { vi: 'ID bản ghi', en: 'Document ID' } },
    { name: 'user', type: 'relationship', relationTo: 'users', label: { vi: 'Người thực hiện', en: 'User' } },
    { name: 'changes', type: 'json', label: { vi: 'Thay đổi', en: 'Changes' } },
  ],
};
