import type { HomeSection } from '@/data/home';
import FeaturedProducts from './FeaturedProducts';
import { BrandStory, FeaturedCollections, Hero, Journal, ShopBySpace, StyleExplorer } from './HomeSections';

/** Một khối trang (trang chủ / trang tĩnh) đã map sang dữ liệu component. */
export default function SectionRenderer({ section }: { section: HomeSection }) {
  switch (section.type) {
    case 'hero': return <Hero data={section.data} />;
    case 'featuredCollections': return <FeaturedCollections data={section.data} />;
    case 'styles': return <StyleExplorer data={section.data} />;
    case 'spaces': return <ShopBySpace data={section.data} />;
    case 'featuredProducts': return <FeaturedProducts data={section.data} />;
    case 'journal': return <Journal data={section.data} />;
    case 'brandStory': return <BrandStory data={section.data} />;
    default: return null;
  }
}
