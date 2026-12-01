import type { CollectionBeforeChangeHook, Field } from 'payload';

// "Người cập nhật": tài khoản admin/sale lưu bản ghi gần nhất. Chỉ hệ thống ghi (hook bên dưới), form chỉ đọc.
export const updatedByField: Field = {
  name: 'updatedBy',
  type: 'relationship',
  relationTo: 'users',
  label: { vi: 'Người cập nhật', en: 'Updated by' },
  admin: {
    readOnly: true,
    position: 'sidebar',
    disableBulkEdit: true,
    components: { Cell: '/payload/components/admin/UserNameCell#UserNameCell' },
  },
};

const relId = (v: unknown) =>
  v && typeof v === 'object' && 'id' in v ? (v as { id: number | string }).id : (v as number | string | null | undefined);

// Mỗi lần tạo/sửa: gán người đang đăng nhập. Thao tác không có người dùng (website, script, job)
// giữ nguyên giá trị cũ; dữ liệu do client gửi lên luôn bị ghi đè nên không giả mạo được.
export const setUpdatedBy: CollectionBeforeChangeHook = ({ data, originalDoc, operation, req }) => {
  if (req.user?.collection === 'users') {
    data.updatedBy = req.user.id;
  } else {
    data.updatedBy = operation === 'update' ? (relId(originalDoc?.updatedBy) ?? null) : null;
  }
  return data;
};
