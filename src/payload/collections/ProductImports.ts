import path from 'path';
import { fileURLToPath } from 'url';
import { APIError, type CollectionConfig } from 'payload';
import { isAdmin, isAdminUser } from '../access';
import { buildTemplate, runProductImport, type ImportMode } from '../import/productExcel';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

// Lịch sử import sản phẩm từ Excel. Mỗi bản ghi = 1 đợt import, giữ lại file gốc + kết quả từng dòng.
// Tạo bản ghi (tải file lên) là chạy import luôn; sau đó file và kết quả chỉ để xem, không chạy lại.
export const ProductImports: CollectionConfig = {
  slug: 'product-imports',
  labels: {
    singular: { vi: 'Đợt import sản phẩm', en: 'Product import' },
    plural: { vi: 'Lịch sử import', en: 'Product imports' },
  },
  admin: {
    group: { vi: 'Sản phẩm', en: 'Catalog' },
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'status', 'created', 'updated', 'failed', 'importedBy', 'createdAt'],
    description: {
      vi: 'Tải file Excel theo mẫu để tạo / cập nhật hàng loạt sản phẩm. Mỗi đợt được lưu lại cùng file gốc và kết quả.',
      en: 'Upload an Excel file (template) to create / update products in bulk. Each run keeps the original file and results.',
    },
    components: {
      beforeList: ['/payload/components/ProductImportHelp#ProductImportHelp'],
    },
  },
  defaultSort: '-createdAt',
  access: {
    read: isAdmin,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  upload: {
    // Lưu cạnh thư mục media (Docker: MEDIA_DIR=/app/media → /app/media/imports). Khi bật S3 thì lưu lên S3 (prefix imports/).
    staticDir: process.env.MEDIA_DIR
      ? path.join(process.env.MEDIA_DIR, 'imports')
      : path.resolve(dirname, '../../../media/imports'),
    // Một số trình duyệt/HĐH gửi .xlsx dưới dạng zip hoặc octet-stream; đuôi file được kiểm tra lại trong hook.
    mimeTypes: [XLSX, 'application/zip', 'application/x-zip-compressed', 'application/octet-stream'],
    disableLocalStorage: false,
  },
  endpoints: [
    {
      // GET /api/product-imports/template → tải file Excel mẫu
      path: '/template',
      method: 'get',
      handler: async (req) => {
        if (!isAdminUser(req)) return Response.json({ message: 'Không có quyền.' }, { status: 403 });
        const buf = await buildTemplate(req.payload);
        return new Response(new Uint8Array(buf), {
          headers: {
            'Content-Type': XLSX,
            'Content-Disposition': 'attachment; filename="mau-import-san-pham.xlsx"',
            'Cache-Control': 'no-store',
          },
        });
      },
    },
  ],
  fields: [
    {
      name: 'help',
      type: 'ui',
      admin: { components: { Field: '/payload/components/ProductImportHelp#ProductImportHelp' } },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'mode',
          type: 'select',
          required: true,
          defaultValue: 'upsert',
          label: { vi: 'Chế độ', en: 'Mode' },
          options: [
            { value: 'upsert', label: { vi: 'Tạo mới + cập nhật theo mã', en: 'Create + update by code' } },
            { value: 'create', label: { vi: 'Chỉ tạo mới (bỏ qua mã đã có)', en: 'Create only' } },
            { value: 'update', label: { vi: 'Chỉ cập nhật mã đã có', en: 'Update only' } },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'publishMode',
          type: 'select',
          required: true,
          defaultValue: 'published',
          label: { vi: 'Trạng thái sản phẩm', en: 'Product status' },
          options: [
            { value: 'published', label: { vi: 'Xuất bản ngay', en: 'Publish' } },
            { value: 'draft', label: { vi: 'Lưu bản nháp', en: 'Save as draft' } },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'dryRun',
      type: 'checkbox',
      defaultValue: false,
      label: { vi: 'Chỉ kiểm tra (không ghi dữ liệu)', en: 'Validate only (dry run)' },
      admin: { description: { vi: 'Xem trước lỗi từng dòng mà không tạo/sửa sản phẩm.', en: 'Preview row errors without writing products.' } },
    },
    { name: 'note', type: 'textarea', label: { vi: 'Ghi chú', en: 'Note' } },

    // ---- Kết quả (tự điền khi import) ----
    {
      name: 'status',
      type: 'select',
      label: { vi: 'Kết quả', en: 'Result' },
      options: [
        { value: 'success', label: { vi: 'Thành công', en: 'Success' } },
        { value: 'partial', label: { vi: 'Thành công một phần', en: 'Partial' } },
        { value: 'failed', label: { vi: 'Thất bại', en: 'Failed' } },
        { value: 'checked', label: { vi: 'Đã kiểm tra (chưa ghi)', en: 'Checked (dry run)' } },
      ],
      admin: { readOnly: true, position: 'sidebar' },
    },
    { name: 'totalRows', type: 'number', label: { vi: 'Số dòng', en: 'Rows' }, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'created', type: 'number', label: { vi: 'Tạo mới', en: 'Created' }, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'updated', type: 'number', label: { vi: 'Cập nhật', en: 'Updated' }, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'skipped', type: 'number', label: { vi: 'Bỏ qua', en: 'Skipped' }, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'failed', type: 'number', label: { vi: 'Lỗi', en: 'Failed' }, admin: { readOnly: true, position: 'sidebar' } },
    {
      name: 'importedBy',
      type: 'relationship',
      relationTo: 'users',
      label: { vi: 'Người import', en: 'Imported by' },
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      name: 'rowErrors',
      type: 'array',
      label: { vi: 'Lỗi theo dòng', en: 'Row errors' },
      labels: { singular: { vi: 'Lỗi', en: 'Error' }, plural: { vi: 'Lỗi', en: 'Errors' } },
      admin: { readOnly: true, condition: (data) => Boolean(data?.rowErrors?.length) },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'row', type: 'number', label: { vi: 'Dòng', en: 'Row' }, admin: { width: '15%' } },
            { name: 'code', type: 'text', label: { vi: 'Mã SP', en: 'Code' }, admin: { width: '20%' } },
            { name: 'message', type: 'text', label: { vi: 'Nội dung', en: 'Message' }, admin: { width: '65%' } },
          ],
        },
      ],
    },
    {
      name: 'details',
      type: 'json',
      label: { vi: 'Chi tiết từng dòng', en: 'Row details' },
      admin: { readOnly: true, condition: (data) => Boolean(data?.details) },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation !== 'create') {
          if (req.file) throw new APIError('Không thể thay file của đợt import đã chạy. Hãy tạo đợt import mới.', 400);
          return data;
        }
        const buffer = req.file?.data;
        if (!buffer) throw new APIError('Chưa chọn file Excel (.xlsx).', 400);
        if (!/\.xlsx$/i.test(req.file?.name ?? '')) throw new APIError('Chỉ nhận file Excel .xlsx (tải file mẫu để làm theo).', 400);
        // Sản phẩm được ghi ngoài transaction của bản ghi này để mỗi dòng độc lập (dòng lỗi không làm hỏng dòng khác).
        const result = await runProductImport(req.payload, buffer, {
          mode: (data.mode as ImportMode) || 'upsert',
          publish: data.publishMode !== 'draft',
          dryRun: Boolean(data.dryRun),
          user: req.user,
        });
        const { errors, ...rest } = result;
        return {
          ...data,
          ...rest,
          rowErrors: errors.slice(0, 500),
          importedBy: req.user?.collection === 'users' ? req.user.id : undefined,
        };
      },
    ],
  },
};
