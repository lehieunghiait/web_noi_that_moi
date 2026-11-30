import * as React from 'react';
import { InfoTable, Layout, Paragraphs } from './components/Layout';
import { previewBrand } from './preview-data';
import type { CustomerNotificationProps } from './types';

// Thông báo cho khách: đã nhận yêu cầu, đổi trạng thái đơn, xác nhận thanh toán, lịch hẹn, email thử.
export default function CustomerNotification(props: CustomerNotificationProps) {
  return (
    <Layout {...props}>
      <Paragraphs text={props.intro} />
      <InfoTable rows={props.rows} />
    </Layout>
  );
}

CustomerNotification.PreviewProps = {
  locale: 'vi',
  brand: previewBrand,
  preview: 'Lịch hẹn xem showroom đã được xác nhận',
  heading: 'Lịch hẹn của bạn đã được xác nhận',
  intro: "Chào chị Lan,\n\nLinh's Furniture xác nhận lịch hẹn xem showroom của bạn. Hẹn gặp bạn!",
  rows: [
    { label: 'Thời gian', value: '09:30, Thứ 7 06/12/2026' },
    { label: 'Địa điểm', value: '123 Nguyễn Văn Linh, Quận 7, TP. HCM' },
  ],
  cta: { label: 'Xem đường đi', url: 'https://maps.google.com' },
} satisfies CustomerNotificationProps;
