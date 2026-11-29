import type { Block } from 'payload';
import { BannerBlock } from './BannerBlock';
import { BrandStoryBlock } from './BrandStoryBlock';
import { CtaBlock } from './CtaBlock';
import { FeaturedCollectionsBlock } from './FeaturedCollectionsBlock';
import { FeaturedProductsBlock } from './FeaturedProductsBlock';
import { HeroBlock } from './HeroBlock';
import { JournalBlock } from './JournalBlock';
import { RichTextBlock } from './RichTextBlock';
import { SpacesBlock } from './SpacesBlock';
import { StylesBlock } from './StylesBlock';

export {
  BannerBlock,
  BrandStoryBlock,
  CtaBlock,
  FeaturedCollectionsBlock,
  FeaturedProductsBlock,
  HeroBlock,
  JournalBlock,
  RichTextBlock,
  SpacesBlock,
  StylesBlock,
};

// Khối cho trang chủ (thứ tự gợi ý theo trang hiện tại).
export const homeBlocks: Block[] = [
  HeroBlock,
  FeaturedCollectionsBlock,
  StylesBlock,
  FeaturedProductsBlock,
  SpacesBlock,
  JournalBlock,
  BrandStoryBlock,
  BannerBlock,
  CtaBlock,
  RichTextBlock,
];

// Khối cho trang thường / trang chính sách.
export const pageBlocks: Block[] = [
  RichTextBlock,
  HeroBlock,
  BannerBlock,
  FeaturedCollectionsBlock,
  StylesBlock,
  SpacesBlock,
  FeaturedProductsBlock,
  JournalBlock,
  BrandStoryBlock,
  CtaBlock,
];
