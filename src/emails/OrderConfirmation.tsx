import * as React from 'react';
import { Section, Text } from '@react-email/components';
import { ItemsTable } from './components/ItemsTable';
import { colors, InfoTable, Layout, Paragraphs } from './components/Layout';
import { previewBrand } from './preview-data';
import type { OrderConfirmationProps } from './types';

// Xác nhận đơn hàng gửi cho khách.
export default function OrderConfirmation(props: OrderConfirmationProps) {
  const { payment } = props;
  return (
    <Layout {...props}>
      <Paragraphs text={props.intro} />
      <InfoTable rows={props.rows} />
      <ItemsTable items={props.items} totals={props.totals} locale={props.locale} />
      {payment ? (
        <Section style={{ backgroundColor: colors.sand, borderRadius: '6px', padding: '14px 18px', margin: '8px 0 16px' }}>
          <Text style={{ color: colors.ink, fontSize: '15px', fontWeight: 700, margin: '0 0 6px' }}>{payment.title}</Text>
          <InfoTable rows={payment.rows} />
          <Paragraphs text={payment.note} />
        </Section>
      ) : null}
    </Layout>
  );
}

OrderConfirmation.PreviewProps = {
  locale: 'vi',
  brand: previewBrand,
  preview: "Linh's Furniture đã nhận đơn LF-261130-AB12",
  heading: 'Cảm ơn bạn đã đặt hàng!',
  intro: "Chào Nguyễn Văn A,\n\nLinh's Furniture đã nhận được đơn hàng LF-261130-AB12. Nhân viên sẽ liên hệ trong thời gian sớm nhất để xác nhận và hẹn lịch giao.",
  rows: [
    { label: 'Mã đơn', value: 'LF-261130-AB12' },
    { label: 'Giao đến', value: '45 Lê Lợi, Quận 1, TP. HCM' },
  ],
  items: [{ name: 'Sofa Milano 3 chỗ', quantity: 1, unitPrice: '18.900.000 ₫', lineTotal: '18.900.000 ₫' }],
  totals: [
    { label: 'Phí vận chuyển', value: '0 ₫' },
    { label: 'Tổng cộng', value: '18.900.000 ₫' },
  ],
  payment: {
    title: 'Thông tin chuyển khoản',
    rows: [
      { label: 'Ngân hàng', value: 'Vietcombank' },
      { label: 'Số tài khoản', value: '0123456789' },
      { label: 'Chủ tài khoản', value: 'CONG TY TNHH LINH FURNITURE' },
    ],
    note: 'Nội dung chuyển khoản: LF-261130-AB12',
  },
} satisfies OrderConfirmationProps;
