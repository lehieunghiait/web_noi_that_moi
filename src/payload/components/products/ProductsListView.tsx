'use client';
import { DefaultListView, useListDrawerContext } from '@payloadcms/ui';
import type { ListViewClientProps } from 'payload';
import React, { useEffect, useState } from 'react';
import { ProductInventory } from './ProductInventory';
import { ViewSwitch, type ViewMode } from './ViewSwitch';

// List view của collection Sản phẩm (admin.components.views.list).
// - Mặc định: giao diện "inventory" dạng lưới/danh sách ảnh lớn (ProductInventory).
// - Chế độ "Bảng": giữ nguyên list view gốc của Payload (cột, bộ lọc where, xoá hàng loạt...).
// - Trong drawer chọn sản phẩm (ô quan hệ) và trang Thùng rác: luôn dùng list view gốc.
const KEY = 'lf-products-view';

export function ProductsListView(props: ListViewClientProps) {
  const drawer = useListDrawerContext();
  const inDrawer = Boolean(drawer && (drawer as { drawerSlug?: string }).drawerSlug);
  const [mode, setMode] = useState<ViewMode>('grid');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY) as ViewMode | null;
      if (saved === 'grid' || saved === 'list' || saved === 'table') setMode(saved);
    } catch {
      /* localStorage có thể bị chặn */
    }
  }, []);

  const changeMode = (m: ViewMode) => {
    setMode(m);
    try {
      window.localStorage.setItem(KEY, m);
    } catch {
      /* bỏ qua */
    }
  };

  if (inDrawer || props.viewType === 'trash') return <DefaultListView {...props} />;

  if (mode === 'table') {
    return (
      <div className="lf-inv-tablemode">
        <div className="lf-inv-tablemode__bar">
          <span>Đang xem dạng bảng đầy đủ (cột tuỳ chọn, bộ lọc nâng cao, xoá hàng loạt).</span>
          <ViewSwitch mode={mode} onChange={changeMode} />
        </div>
        <DefaultListView {...props} />
      </div>
    );
  }

  return <ProductInventory mode={mode} onModeChange={changeMode} canCreate={props.hasCreatePermission} newDocumentURL={props.newDocumentURL} />;
}

export default ProductsListView;
