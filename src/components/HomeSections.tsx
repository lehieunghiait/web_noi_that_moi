import Image from 'next/image';
import Link from 'next/link';
import {
  BRAND_STORY_DEFAULT,
  COLLECTIONS_DEFAULT,
  JOURNAL_DEFAULT,
  SPACES_DEFAULT,
  STYLES_DEFAULT,
  type BrandStoryData,
  type CollectionsData,
  type JournalData,
  type SpacesData,
  type StylesData,
} from '@/data/home';
import { withEm } from './Em';
import BookingButton from './BookingButton';
import {
  CountUp,
  DrawLine,
  ImageReveal,
  ParallaxLayer,
  RevealHeading,
  RevealSection,
  StaggerReveal,
} from './AnimatedSection';
import SpacesCarousel from './SpacesCarousel';

// Hero được tách ra HeroAnimated (client component)
// File này export các section còn lại

export function FeaturedCollections({ data = COLLECTIONS_DEFAULT }: { data?: CollectionsData }) {
  const { main, small } = data;
  return (
    <section id={data.anchor || undefined} className="wrap section">
      <RevealSection>
        <div className="section-head split">
          <div>
            <p className="kicker accent">{data.kicker}</p>
            <RevealHeading as="h2" className="h2">{withEm(data.heading)}</RevealHeading>
          </div>
          {data.intro && (
            <p className="muted measure">
              {data.intro}
            </p>
          )}
        </div>
      </RevealSection>

      <div className="collections">
        <ImageReveal className="col-main-wrap">
          <Link href={main.href} className="col-main card col-placeholder" style={{ position: 'relative', display: 'block' }}>
            <span className="col-caption-placeholder">
              <span className="kicker light">{main.kicker}</span>
              <span className="col-title card-title">{main.name}</span>
              <span className="underline">{data.mainLinkLabel}</span>
            </span>
          </Link>
        </ImageReveal>

        <StaggerReveal className="col-side" stagger={0.15}>
          {small.map((c, i) => (
            <Link
              key={`${c.name}-${i}`}
              href={c.href}
              className={`col-small card col-placeholder`}
            >
              <span className={`col-caption-placeholder ${c.cutout ? '' : ''}`}>
                <span className="kicker">{c.kicker}</span>
                <span className="col-title sm">{c.name}</span>
              </span>
            </Link>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}

export function StyleExplorer({ data = STYLES_DEFAULT }: { data?: StylesData }) {
  return (
    <section className="band section-band">
      <div className="wrap">
        <RevealSection>
          <div className="section-head center">
            <p className="kicker accent">{data.kicker}</p>
            <RevealHeading as="h2" className="h2">
              {withEm(data.heading)}
            </RevealHeading>
            {data.intro && (
              <p className="muted">
                {data.intro}
              </p>
            )}
          </div>
        </RevealSection>

        <StaggerReveal className="styles rail" stagger={0.1} y={40}>
          {data.items.map((s, i) => (
            <Link
              key={`${s.name}-${i}`}
              href={s.href}
              className="style card"
            >
              <span className="style-arch style-arch-placeholder">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M8.5 5 L9.5 3 h5 l1 2" />
                </svg>
              </span>
              <span className="style-name card-title">{s.name}</span>
              <span className="muted small center-text">{s.desc}</span>
            </Link>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}

export function ShopBySpace({ data = SPACES_DEFAULT }: { data?: SpacesData }) {
  return (
    <section className="wrap section">
      <RevealSection>
        <div className="section-head split">
          <div>
            <p className="kicker accent">{data.kicker}</p>
            <RevealHeading as="h2" className="h2">{withEm(data.heading)}</RevealHeading>
          </div>
          {data.viewAll && <Link href={data.viewAll.href} className="link-more" {...(data.viewAll.newTab ? { target: '_blank', rel: 'noopener' } : {})}>{data.viewAll.label}</Link>}
        </div>
      </RevealSection>
      <SpacesCarousel items={data.items} />
    </section>
  );
}

export function Journal({ data = JOURNAL_DEFAULT }: { data?: JournalData }) {
  const { main, side } = data;
  return (
    <section className="wrap section">
      <RevealSection>
        <div className="section-head split">
          <div>
            <p className="kicker accent">{data.kicker}</p>
            <RevealHeading as="h2" className="h2">
              {withEm(data.heading)}
            </RevealHeading>
          </div>
          {data.viewAll && <Link href={data.viewAll.href} className="link-more" {...(data.viewAll.newTab ? { target: '_blank', rel: 'noopener' } : {})}>{data.viewAll.label}</Link>}
        </div>
      </RevealSection>

      <div className="journal">
        <ImageReveal className="journal-main-wrap">
          <Link
            href={main.href}
            className="journal-main card journal-main-placeholder"
            style={{ display: 'flex', position: 'relative', flexDirection: 'column', justifyContent: 'flex-end' }}
          >
            <span className="journal-note">
              <span className="kicker accent">{main.cat}</span>
              <span className="journal-title card-title">{main.title}</span>
              <span className="muted small">{main.desc}</span>
            </span>
          </Link>
        </ImageReveal>

        <StaggerReveal className="journal-side" stagger={0.14} y={28}>
          {side.map((j, i) => (
            <Link
              key={`${j.title}-${i}`}
              href={j.href}
              className="journal-item card"
            >
              <span className="journal-img journal-img-placeholder">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M8.5 5 L9.5 3 h5 l1 2" />
                </svg>
              </span>
              <span className="kicker accent">{j.cat}</span>
              <span className="journal-title sm card-title">{j.title}</span>
            </Link>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}

export function BrandStory({ data = BRAND_STORY_DEFAULT }: { data?: BrandStoryData }) {
  return (
    <section className="story">
      <div className="story-img-wrap story-img-placeholder">
        <div className="story-img story-img-empty">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="12" cy="12" r="3" />
            <path d="M8.5 5 L9.5 3 h5 l1 2" />
          </svg>
          <span className="story-img-label">Ảnh sắp cập nhật</span>
        </div>
      </div>

      <div className="story-copy">
        <RevealSection delay={0.1}>
          <p className="kicker gold">{data.kicker}</p>
          <RevealHeading as="h2" className="h2 light">
            {withEm(data.heading)}
          </RevealHeading>
          {data.text && (
            <p className="story-text">
              {data.text}
            </p>
          )}
        </RevealSection>

        <DrawLine className="story-divider" />

        <StaggerReveal className="story-facts" stagger={0.15}>
          {data.facts.map((f, i) => (
            <div key={`${f.value}-${i}`}>
              <dt className="story-facts-dt">
                {/^\d{1,6}$/.test(f.value) ? <CountUp to={Number(f.value)} duration={1.6} className="display-num" /> : f.value}
              </dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </StaggerReveal>

        <RevealSection delay={0.2}>
          <Link href={data.link.href} className="btn btn-outline-light btn-square" {...(data.link.newTab ? { target: '_blank', rel: 'noopener' } : {})}>
            {data.link.label}
          </Link>
        </RevealSection>
      </div>
    </section>
  );
}

// Export Hero từ HeroAnimated để page.tsx dùng được cùng pattern
export { default as Hero } from './HeroAnimated';
