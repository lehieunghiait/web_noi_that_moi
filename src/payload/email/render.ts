import * as React from 'react';
import { render, toPlainText } from '@react-email/render';
import StaffNotification from '../../emails/StaffNotification';
import OrderConfirmation from '../../emails/OrderConfirmation';
import CustomerNotification from '../../emails/CustomerNotification';

// Tên template (lưu trong lịch sử email) → component React Email.
export const TEMPLATES = {
  StaffNotification,
  OrderConfirmation,
  CustomerNotification,
} as const;
export type TemplateName = keyof typeof TEMPLATES;

export async function renderEmail(template: string, props: unknown) {
  const Component = TEMPLATES[template as TemplateName] as unknown as React.ComponentType<Record<string, unknown>> | undefined;
  if (!Component) throw new Error(`Không có template email "${template}"`);
  const html = await render(React.createElement(Component, props as Record<string, unknown>));
  const text = toPlainText(html);
  return { html, text };
}
