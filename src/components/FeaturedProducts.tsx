'use client';
import { useT } from '@/components/i18n/LocaleProvider';
import Link from '@/components/i18n/Link';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_PRODUCTS_DEFAULT, type FeaturedProductsData } from '@/data/home';
import ProductCell from './ProductCard';
import { RevealSection } from './AnimatedSection';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProducts({ data = FEATURED_PRODUCTS_DEFAULT }: { data?: FeaturedProductsData }) {
  const t = useT();
  const TABS = data.tabs.length ? data.tabs : FEATURED_PRODUCTS_DEFAULT.tabs;
  const [tab, setTab] = useState(TABS[0].id);
  const gridRef = useRef<HTMLDivElement>(null);
  const prevTabRef = useRef(tab);

  const list = (TABS.find((t) => t.id === tab) ?? TABS[0]).items;

  // Animation lần đầu vào viewport
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cells = grid.querySelectorAll('.pcell');
    gsap.fromTo(
      cells,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  // Animation khi đổi tab
  useEffect(() => {
    if (prevTabRef.current === tab) return;
    prevTabRef.current = tab;
    const grid = gridRef.current;
    if (!grid) return;
    const cells = grid.querySelectorAll('.pcell');
    gsap.fromTo(
      cells,
      { opacity: 0, y: 20, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.055, ease: 'power3.out' }
    );
  }, [tab]);

  return (
    <section className="wrap section">
      <RevealSection>
        <div className="section-head split">
          <h2 className="h2">{data.heading}</h2>
          <div role="tablist" aria-label={t.home.filterProducts} className="tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                className="tab"
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </RevealSection>

      <div ref={gridRef} className="pgrid" role="tabpanel">
        {list.map((p, i) => (
          <ProductCell key={`${p.id}-${i}`} p={p} />
        ))}
      </div>
      {data.viewAll && (
        <p style={{ textAlign: 'center', marginTop: 32 }}>
          <Link href={data.viewAll.href} className="link-more" {...(data.viewAll.newTab ? { target: '_blank', rel: 'noopener' } : {})}>{data.viewAll.label}</Link>
        </p>
      )}
    </section>
  );
}
