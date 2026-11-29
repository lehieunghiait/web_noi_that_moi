'use client';
import React, { useCallback, useEffect, useState } from 'react';
import type { NumberFieldClientComponent } from 'payload';
import { FieldDescription, FieldError, FieldLabel, useField } from '@payloadcms/ui';

// Ô nhập tiền VNĐ: hiển thị "12.500.000 ₫", lưu số nguyên 12500000.
const fmt = (n: number) => new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }).format(n);
const parse = (s: string): number | null => {
  const digits = s.replace(/\D/g, '');
  return digits ? Number(digits) : null;
};

export const MoneyField: NumberFieldClientComponent = (props) => {
  const { field, path: pathFromProps, readOnly } = props;
  const { label, localized, required, admin } = field;
  const { value, setValue, path, showError, disabled } = useField<number | null>({ potentiallyStalePath: pathFromProps });
  const [text, setText] = useState(typeof value === 'number' ? fmt(value) : '');

  // Đồng bộ khi giá trị đổi từ ngoài (hook tính tổng, load dữ liệu…).
  useEffect(() => {
    setText((prev) => (parse(prev) === (typeof value === 'number' ? value : null) ? prev : typeof value === 'number' ? fmt(value) : ''));
  }, [value]);

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const n = parse(e.target.value);
      setText(n === null ? '' : fmt(n));
      setValue(n);
    },
    [setValue],
  );

  const isReadOnly = Boolean(readOnly || disabled);
  const words = typeof value === 'number' && value >= 1_000_000 ? `≈ ${(value / 1_000_000).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} triệu` : '';

  return (
    <div className={['field-type', 'number', showError && 'error', isReadOnly && 'read-only'].filter(Boolean).join(' ')} style={admin?.width ? ({ '--field-width': admin.width } as React.CSSProperties) : { flex: '1 1 auto' }}>
      <FieldLabel label={label} localized={localized} path={path} required={required} />
      <div className="field-type__wrap">
        <FieldError path={path} showError={showError} />
        <div style={{ position: 'relative' }}>
          <input
            id={`field-${path.replace(/\./g, '__')}`}
            name={path}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            disabled={isReadOnly}
            value={text}
            onChange={onChange}
            placeholder="0"
            style={{ paddingRight: 36, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
          />
          <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', opacity: 0.6, pointerEvents: 'none' }}>₫</span>
        </div>
        {words && <div style={{ fontSize: 12, opacity: 0.6, marginTop: 4 }}>{words}</div>}
        <FieldDescription description={admin?.description} path={path} />
      </div>
    </div>
  );
};

export default MoneyField;
