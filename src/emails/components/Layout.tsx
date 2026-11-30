import * as React from 'react';
import { Body, Button, Container, Head, Hr, Html, Img, Link, Preview, Section, Text } from '@react-email/components';
import type { BaseEmailProps, InfoRow } from '../types';

// Màu theo website (globals.css).
export const colors = {
  ink: '#231C17',
  ink2: '#4A3F35',
  muted: '#6A5D50',
  bg: '#FBF8F3',
  sand: '#F3ECE1',
  line: '#E7DED0',
  wood: '#2E241D',
  terra: '#B5532F',
};

const font = "'Be Vietnam Pro', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const styles = {
  text: { color: colors.ink2, fontSize: '15px', lineHeight: '24px', margin: '0 0 12px' } as React.CSSProperties,
  label: { color: colors.muted, fontSize: '13px', lineHeight: '20px', padding: '6px 12px 6px 0', verticalAlign: 'top', width: '38%' } as React.CSSProperties,
  value: { color: colors.ink, fontSize: '14px', lineHeight: '20px', padding: '6px 0', fontWeight: 600 } as React.CSSProperties,
  th: { color: colors.muted, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.04em', padding: '8px 6px', borderBottom: `1px solid ${colors.line}`, textAlign: 'left' } as React.CSSProperties,
  td: { color: colors.ink, fontSize: '14px', padding: '10px 6px', borderBottom: `1px solid ${colors.line}`, verticalAlign: 'top' } as React.CSSProperties,
};

export function Paragraphs({ text }: { text?: string | null }) {
  if (!text) return null;
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <Text key={i} style={styles.text}>
            {p.split('\n').map((line, j, arr) => (
              <React.Fragment key={j}>
                {line}
                {j < arr.length - 1 ? <br /> : null}
              </React.Fragment>
            ))}
          </Text>
        ))}
    </>
  );
}

export function InfoTable({ rows }: { rows?: InfoRow[] }) {
  if (!rows?.length) return null;
  return (
    <table width="100%" cellPadding={0} cellSpacing={0} role="presentation" style={{ margin: '8px 0 16px' }}>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td style={styles.label}>{r.label}</td>
            <td style={styles.value}>{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

type LayoutProps = Pick<BaseEmailProps, 'locale' | 'brand' | 'preview' | 'heading' | 'cta' | 'footerNote'> & {
  children: React.ReactNode;
};

export function Layout({ locale, brand, preview, heading, cta, footerNote, children }: LayoutProps) {
  const contactLine = [brand.phone, brand.email].filter(Boolean).join(' · ');
  return (
    <Html lang={locale}>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ backgroundColor: colors.bg, fontFamily: font, margin: 0, padding: '24px 0' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', border: `1px solid ${colors.line}`, borderRadius: '8px', overflow: 'hidden' }}>
          <Section style={{ backgroundColor: colors.wood, padding: '20px 32px' }}>
            {brand.logoUrl ? (
              <Img src={brand.logoUrl} alt={brand.name} height="36" style={{ display: 'block' }} />
            ) : (
              <Text style={{ color: '#ffffff', fontSize: '20px', fontWeight: 700, margin: 0 }}>{brand.name}</Text>
            )}
          </Section>
          <Section style={{ padding: '28px 32px 8px' }}>
            <Text style={{ color: colors.ink, fontSize: '22px', lineHeight: '30px', fontWeight: 700, margin: '0 0 16px' }}>{heading}</Text>
            {children}
            {cta ? (
              <Section style={{ margin: '20px 0 8px' }}>
                <Button
                  href={cta.url}
                  style={{ backgroundColor: colors.terra, color: '#ffffff', fontSize: '14px', fontWeight: 600, padding: '12px 22px', borderRadius: '4px', textDecoration: 'none' }}
                >
                  {cta.label}
                </Button>
              </Section>
            ) : null}
          </Section>
          <Section style={{ padding: '0 32px 24px' }}>
            <Hr style={{ borderColor: colors.line, margin: '16px 0' }} />
            {footerNote ? <Text style={{ ...styles.text, fontSize: '13px', color: colors.muted }}>{footerNote}</Text> : null}
            <Text style={{ fontSize: '13px', lineHeight: '20px', color: colors.muted, margin: 0 }}>
              <Link href={brand.siteUrl} style={{ color: colors.ink, fontWeight: 600 }}>
                {brand.name}
              </Link>
              {brand.address ? <><br />{brand.address}</> : null}
              {contactLine ? <><br />{contactLine}</> : null}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
