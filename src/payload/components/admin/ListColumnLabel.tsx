'use client';
import type { ClientField, StaticLabel } from 'payload';
import { FieldLabel, useTranslation } from '@payloadcms/ui';
import { getTranslation } from '@payloadcms/translations';
import React from 'react';

type Props = {
  columnLabel: StaticLabel;
  field?: ClientField;
  path?: string;
  required?: boolean;
};

// Đặt tiêu đề cột riêng cho trường nằm trong group (mặc định Payload ghi "Nhóm > Trường").
// Trong danh sách component chỉ nhận `field` (không có `path`); trong form có `path` → giữ nhãn gốc.
export function ListColumnLabel({ columnLabel, field, path }: Props) {
  const { i18n } = useTranslation();
  const f = field as (ClientField & { label?: StaticLabel; required?: boolean; localized?: boolean }) | undefined;

  if (!path) return <FieldLabel label={getTranslation(columnLabel, i18n)} />;
  return <FieldLabel label={f?.label} localized={f?.localized} path={path} required={f?.required} />;
}

export default ListColumnLabel;
