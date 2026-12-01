'use client';
import { toast, useConfig, useDocumentInfo, useEditDepth, useRouteTransition } from '@payloadcms/ui';
import { useRouter } from 'next/navigation';
import { formatAdminURL } from 'payload/shared';
import { useEffect, useRef } from 'react';

// Payload lưu thông báo "tạo thành công" vào sessionStorage dưới khoá này rồi mới chuyển sang trang
// chi tiết bản ghi vừa tạo (xem @payloadcms/ui views/Edit). Ta lấy lại thông báo đó để hiện trên trang danh sách.
const PENDING_SUCCESS_TOAST_KEY = 'payload-pending-success-toast';

/**
 * Gắn vào `admin.components.edit.beforeDocumentControls` của một collection.
 * Sau khi TẠO MỚI thành công (không áp dụng khi lưu chỉnh sửa, không áp dụng trong drawer),
 * hiện toast thành công rồi quay về trang danh sách, bản ghi mới nhất lên đầu (sort=-createdAt).
 *
 * Cách hoạt động: khi lưu xong, Payload gọi setData(doc mới) rồi bắt đầu chuyển sang /collections/<slug>/<id>.
 * Effect dưới đây chạy ngay sau đó (khi data có id mà trang vẫn là trang tạo mới) và điều hướng về danh sách;
 * lần điều hướng sau thay thế lần trước nên người dùng không thấy trang chi tiết.
 */
export function RedirectToListAfterCreate() {
  const { id, collectionSlug, data } = useDocumentInfo();
  const editDepth = useEditDepth();
  const { config } = useConfig();
  const router = useRouter();
  const { startRouteTransition } = useRouteTransition();
  const done = useRef(false);

  const createdId = (data as { id?: string | number } | undefined)?.id;
  const isCreateView = !id;

  useEffect(() => {
    if (done.current || !isCreateView || !collectionSlug || editDepth > 1 || createdId == null) return;
    done.current = true;

    let message: string | null = null;
    try {
      message = window.sessionStorage.getItem(PENDING_SUCCESS_TOAST_KEY);
      window.sessionStorage.removeItem(PENDING_SUCCESS_TOAST_KEY);
    } catch {
      // sessionStorage bị chặn: vẫn hiện thông báo mặc định.
    }
    toast.success(message || 'Tạo mới thành công.');

    const listURL = formatAdminURL({
      adminRoute: config.routes.admin,
      path: `/collections/${collectionSlug}?sort=-createdAt`,
    });
    startRouteTransition(() => router.push(listURL));
  }, [createdId, isCreateView, collectionSlug, editDepth, config.routes.admin, router, startRouteTransition]);

  return null;
}
