import type { CollectionConfig, Config, Field, Plugin } from 'payload';
import { setUpdatedBy, updatedByField } from '../fields/updatedBy';

// Cấu hình chung cho trang danh sách trong admin (áp dụng cho mọi collection, không sửa từng file):
// 1. Mọi cột ngày (kể cả Ngày tạo / Ngày cập nhật) hiển thị theo admin.dateFormat, quy về giờ Việt Nam.
// 2. Thêm trường "Người cập nhật" cho các collection nghiệp vụ quan trọng.

export const ADMIN_TIMEZONE = 'Asia/Ho_Chi_Minh';
export const ADMIN_DATE_FORMAT = 'dd/MM/yyyy HH:mm:ss';

const DATE_CELL = '/payload/components/admin/VnDateCell#VnDateCell';

// Collection có cột "Người cập nhật". Users không nằm trong danh sách (người dùng tự sửa hồ sơ).
export const UPDATED_BY_COLLECTIONS = [
  'products',
  'categories',
  'product-collections',
  'media',
  'pages',
  'posts',
  'leads',
  'appointments',
  'orders',
];

const hasName = (fields: Field[], name: string) => fields.some((f) => 'name' in f && f.name === name);

function withDateCell(field: Field): Field {
  if (field.type === 'date') {
    if (field.admin?.components?.Cell) return field;
    return { ...field, admin: { ...field.admin, components: { ...field.admin?.components, Cell: DATE_CELL } } };
  }
  if (field.type === 'tabs') {
    return { ...field, tabs: field.tabs.map((tab) => ({ ...tab, fields: tab.fields.map(withDateCell) })) };
  }
  if ('fields' in field && Array.isArray(field.fields)) {
    return { ...field, fields: field.fields.map(withDateCell) } as Field;
  }
  return field;
}

// Payload tự thêm updatedAt/createdAt khi sanitize (sau plugin), nên khai báo sẵn y hệt mặc định
// (cùng tên, kiểu, index → schema DB không đổi) để gắn được Cell định dạng ngày.
function timestampFields(fields: Field[]): Field[] {
  const extra: Field[] = [];
  if (!hasName(fields, 'updatedAt')) {
    extra.push({
      name: 'updatedAt',
      type: 'date',
      index: true,
      admin: { disableBulkEdit: true, hidden: true },
      label: ({ t }) => t('general:updatedAt'),
    });
  }
  if (!hasName(fields, 'createdAt')) {
    extra.push({
      name: 'createdAt',
      type: 'date',
      index: true,
      admin: { disableBulkEdit: true, hidden: true },
      label: ({ t }) => t('general:createdAt'),
    });
  }
  return extra;
}

function enhanceCollection(collection: CollectionConfig): CollectionConfig {
  let fields = collection.fields;
  const hooks = { ...collection.hooks };

  if (UPDATED_BY_COLLECTIONS.includes(collection.slug) && !hasName(fields, 'updatedBy')) {
    fields = [...fields, updatedByField];
    hooks.beforeChange = [...(hooks.beforeChange ?? []), setUpdatedBy];
  }
  if (collection.timestamps !== false) fields = [...fields, ...timestampFields(fields)];

  return { ...collection, hooks, fields: fields.map(withDateCell) };
}

export const adminList: Plugin = (config: Config): Config => ({
  ...config,
  collections: (config.collections ?? []).map(enhanceCollection),
});
