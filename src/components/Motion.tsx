'use client';
// Hiệu ứng cuộn cho các trang Phong cách / Không gian.
// Server component chỉ cần gắn data-attribute, component này tìm trong phạm vi của nó và tạo animation:
//   data-m="clip"      khung ảnh mở dần (clip-path) + ảnh bên trong [data-m-img] thu nhỏ về 1
//   data-m="up"        hiện dần + trượt lên
//   data-m="stagger"   các con hiện lần lượt
//   data-m="line"      đường kẻ vẽ từ trái sang
//   data-m-par="0.1"   parallax dọc (tỉ lệ yPercent, có thể âm) – phần tử phải dư khung để không lộ mép
//   data-m-drift="-12" trượt ngang theo cuộn (xPercent)
//   data-m="stack"     các panel sticky chồng lên nhau: panel phía dưới thu nhỏ & tối dần (chỉ màn hình rộng)
// Chỉ chạy khi người dùng không bật "giảm chuyển động"; nội dung luôn hiển thị sẵn khi không có JS.
// Chỉ animate transform / opacity / clip-path → không gây layout shift. useGSAP tự gỡ ScrollTrigger khi unmount.
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Motion({ children, className, as: Tag = 'div', id }: { children: React.ReactNode; className?: string; as?: 'div' | 'section' | 'article' | 'header'; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T & HTMLElement>(sel));
      const mm = gsap.matchMedia();

      mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)' }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;

        q('[data-m="clip"]').forEach((el) => {
          const img = el.querySelector('[data-m-img]');
          const from = el.dataset.mFrom === 'left' ? 'inset(0 100% 0 0)' : 'inset(100% 0 0 0)';
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
          tl.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' });
          if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.15);
        });

        q('[data-m="up"]').forEach((el) => {
          gsap.from(el, { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });

        q('[data-m="stagger"]').forEach((el) => {
          if (!el.children.length) return;
          gsap.from(el.children, { opacity: 0, y: 32, duration: 0.9, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
        });

        q('[data-m="line"]').forEach((el) => {
          gsap.from(el, { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        });

        q('[data-m-par]').forEach((el) => {
          const amt = parseFloat(el.dataset.mPar || '0.1') * 100;
          gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } });
        });

        q('[data-m-drift]').forEach((el) => {
          const amt = parseFloat(el.dataset.mDrift || '-10');
          gsap.fromTo(el, { xPercent: 0 }, { xPercent: amt, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
        });

        if (wide) {
          q('[data-m="stack"]').forEach((stack) => {
            const panels = Array.from(stack.children) as HTMLElement[];
            panels.forEach((panel, i) => {
              const next = panels[i + 1];
              if (!next) return;
              const inner = panel.querySelector('[data-m-stack-inner]') ?? panel;
              gsap.to(inner, {
                scale: 0.92,
                filter: 'brightness(0.62)',
                ease: 'none',
                scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
              });
            });
          });
        }
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
