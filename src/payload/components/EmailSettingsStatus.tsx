import React from 'react';
import { emailEnv, isMockEmail } from '../email/env';
import { EmailTestButton } from './EmailTestButton';

// Khung trạng thái đầu trang "Cấu hình email": đang gửi thật hay mock, webhook đã cấu hình chưa + nút gửi thử.
const box: React.CSSProperties = {
  border: '1px solid var(--lf-line, #e5e7eb)',
  borderRadius: 'var(--lf-radius, 8px)',
  boxShadow: 'var(--lf-shadow-xs)',
  padding: '14px 16px',
  margin: '0 0 24px',
  background: 'var(--lf-surface, #fafafa)',
  fontSize: 13,
  lineHeight: 1.7,
};
const ok = { color: 'var(--lf-success, #166534)', fontWeight: 600 };
const warn = { color: 'var(--lf-warning, #b45309)', fontWeight: 600 };

export function EmailSettingsStatus() {
  const mock = isMockEmail();
  const webhook = Boolean(emailEnv.webhookSecret);
  return (
    <div style={box}>
      <div>
        Kênh gửi:{' '}
        {mock ? (
          <span style={warn}>Mock – chưa có RESEND_API_KEY, email không gửi thật (chỉ lưu nội dung để xem trong Lịch sử email)</span>
        ) : (
          <span style={ok}>Resend</span>
        )}
      </div>
      <div>
        Webhook trạng thái (đã đến / đã mở / bounce):{' '}
        {webhook ? (
          <span style={ok}>đã cấu hình</span>
        ) : (
          <span style={warn}>chưa có RESEND_WEBHOOK_SECRET</span>
        )}{' '}
        – URL: <code>{emailEnv.serverUrl}/api/webhooks/resend</code>
      </div>
      <div>
        Người gửi mặc định (EMAIL_FROM): <code>{emailEnv.defaultFrom}</code>
      </div>
      <div>
        Xem mẫu giao diện:{' '}
        {[
          ['StaffNotification', 'Thông báo nội bộ'],
          ['OrderConfirmation', 'Xác nhận đơn hàng'],
          ['CustomerNotification', 'Thông báo cho khách'],
        ].map(([tpl, label], i) => (
          <React.Fragment key={tpl}>
            {i ? ' · ' : null}
            <a href={`/api/email-logs/preview?template=${tpl}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
              {label}
            </a>
          </React.Fragment>
        ))}
      </div>
      <EmailTestButton />
    </div>
  );
}

export default EmailSettingsStatus;
