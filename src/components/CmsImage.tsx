import Image from 'next/image';
import { isRemote } from '@/lib/product';

/** Ảnh lấp đầy khung cha (khung cần position: relative). Dùng được ở server lẫn client component. */
export default function CmsImage({
  src,
  alt,
  sizes,
  priority,
  className,
  position,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      unoptimized={isRemote(src)}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

/** Ô placeholder (camera) khi chưa có ảnh. */
export function CameraGlyph({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M8.5 5 L9.5 3 h5 l1 2" />
    </svg>
  );
}
