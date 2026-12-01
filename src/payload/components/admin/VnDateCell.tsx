'use client';
import type { DateFieldClient, DefaultCellComponentProps } from 'payload';
import { useConfig, useTranslation } from '@payloadcms/ui';
import { formatDate } from '@payloadcms/ui/shared';
import React from 'react';

// Ô ngày trong danh sách admin: định dạng chung admin.dateFormat (dd/MM/yyyy HH:mm:ss),
// luôn quy về giờ Việt Nam bất kể múi giờ của máy đang mở admin.
const TIMEZONE = 'Asia/Ho_Chi_Minh';

export function VnDateCell({ cellData, field }: DefaultCellComponentProps<DateFieldClient>) {
  const { config } = useConfig();
  const { i18n } = useTranslation();
  if (!cellData) return null;

  // Trường chỉ chọn ngày (dayOnly/monthOnly) giữ định dạng riêng của trường, không hiện giờ.
  const date = (field?.admin as { date?: { pickerAppearance?: string; displayFormat?: string } } | undefined)?.date;
  const dateOnly = date?.pickerAppearance === 'dayOnly' || date?.pickerAppearance === 'monthOnly';
  const pattern = (dateOnly && date?.displayFormat) || config.admin.dateFormat;

  return <span>{formatDate({ date: cellData, i18n, pattern, timezone: TIMEZONE })}</span>;
}

export default VnDateCell;
