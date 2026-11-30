import type { Field } from 'payload';

// Ngôn ngữ email gửi cho khách.
export const customerLanguageField: Field = {
  name: 'language',
  type: 'select',
  defaultValue: 'vi',
  options: [
    { label: 'Tiếng Việt', value: 'vi' },
    { label: 'English', value: 'en' },
  ],
  label: { vi: 'Ngôn ngữ email cho khách', en: 'Customer email language' },
  admin: { position: 'sidebar' },
};
