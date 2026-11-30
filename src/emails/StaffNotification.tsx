import * as React from 'react';
import { ItemsTable } from './components/ItemsTable';
import { InfoTable, Layout, Paragraphs } from './components/Layout';
import { previewBrand } from './preview-data';
import type { StaffNotificationProps } from './types';

// Thông báo nội bộ cho Admin / Sale: đơn mới, lead mới, lịch hẹn mới, được giao việc.
export default function StaffNotification(props: StaffNotificationProps) {
  return (
    <Layout {...props}>
      <Paragraphs text={props.intro} />
      <InfoTable rows={props.rows} />
      <ItemsTable items={props.items} totals={props.totals} locale={props.locale} />
    </Layout>
  );
}

StaffNotification.PreviewProps = {
  locale: 'vi',
  brand: previewBrand,
  preview: 'Đơn hàng mới LF-261130-AB12 – 25.900.000 ₫',
  heading: 'Đơn hàng mới LF-261130-AB12',
  intro: 'Có đơn hàng mới vừa được tạo. Vui lòng kiểm tra và liên hệ khách.',
  rows: [
    { label: 'Khách hàng', value: 'Nguyễn Văn A' },
    { label: 'Số điện thoại', value: '0901234567' },
    { label: 'Thanh toán', value: 'Chuyển khoản' },
    { label: 'Người phụ trách', value: 'Sale Demo' },
  ],
  items: [
    { name: 'Sofa Milano 3 chỗ', quantity: 1, unitPrice: '18.900.000 ₫', lineTotal: '18.900.000 ₫' },
    { name: 'Bàn trà Oak', quantity: 1, unitPrice: '7.000.000 ₫', lineTotal: '7.000.000 ₫' },
  ],
  totals: [
    { label: 'Phí vận chuyển', value: '0 ₫' },
    { label: 'Tổng cộng', value: '25.900.000 ₫' },
  ],
  cta: { label: 'Mở trong trang quản trị', url: 'http://localhost:3000/admin/collections/orders/1' },
} satisfies StaffNotificationProps;
