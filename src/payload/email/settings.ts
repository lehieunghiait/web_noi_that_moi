import type { PayloadRequest } from 'payload';
import type { EmailLocale } from '../../emails/types';
import type { EmailEventKey } from './events';

export type EventSetting = { enabled?: boolean | null; subject?: string | null; intro?: string | null; statuses?: string[] | null };
export type EmailSettingsDoc = {
  enabled?: boolean | null;
  fromName?: string | null;
  fromEmail?: string | null;
  replyTo?: string | null;
  staffRecipients?: { email: string; events?: string[] | null }[] | null;
  notifyAdmins?: boolean | null;
  notifyAssignee?: boolean | null;
} & Partial<Record<EmailEventKey, EventSetting | null>>;

// Đọc global "Cấu hình email" (cache theo request + locale).
export async function getEmailSettings(req: PayloadRequest, locale: EmailLocale = 'vi'): Promise<EmailSettingsDoc> {
  const cacheKey = `__emailSettings_${locale}`;
  const ctx = req.context as Record<string, unknown>;
  if (ctx[cacheKey]) return ctx[cacheKey] as EmailSettingsDoc;
  try {
    const doc = (await req.payload.findGlobal({
      slug: 'email-settings',
      locale,
      fallbackLocale: 'vi',
      depth: 0,
      overrideAccess: true,
      req,
    })) as unknown as EmailSettingsDoc;
    ctx[cacheKey] = doc;
    return doc;
  } catch (err) {
    req.payload.logger.warn({ err, msg: 'Không đọc được email-settings, dùng mặc định' });
    return {};
  }
}
