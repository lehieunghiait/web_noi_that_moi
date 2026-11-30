'use client';
import { useFormFields } from '@payloadcms/ui';
import React from 'react';

// Xem lại nội dung email đã gửi (HTML lưu trong lịch sử) ngay trong admin.
export function EmailPreview() {
  const html = useFormFields(([fields]) => fields?.html?.value as string | undefined);
  const status = useFormFields(([fields]) => fields?.status?.value as string | undefined);
  if (!html) {
    return (
      <div style={{ margin: '0 0 24px', fontSize: 13, opacity: 0.7 }}>
        {status === 'queued' ? 'Email đang chờ gửi – nội dung sẽ hiển thị sau khi gửi.' : 'Chưa có nội dung email.'}
      </div>
    );
  }
  return (
    <div style={{ margin: '0 0 24px' }}>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Nội dung email</div>
      <iframe
        title="Nội dung email"
        srcDoc={html}
        sandbox=""
        style={{ width: '100%', height: 640, border: '1px solid var(--lf-line, #e5e7eb)', borderRadius: 'var(--lf-radius, 6px)', background: '#fff' }}
      />
    </div>
  );
}

export default EmailPreview;
