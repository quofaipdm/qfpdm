import { z } from 'astro/zod';
import { decoded, optionalDecoded, optionalNumber } from './fields';

/**
 * Page-builder block schemas.
 *
 * A composition entry is an ordered list of these blocks. Keeping them out of
 * `content.config.ts` lets section components import the `Section` type without
 * pulling in the special Astro content-config module.
 *
 * Adding a block type requires three synchronized changes:
 *   1. a block definition in `.pages.yml`;
 *   2. a member of this discriminated union;
 *   3. a component registered in `SectionRenderer.astro`.
 */

const sectionBase = {
  visible: z.boolean().default(true),
  anchor: optionalDecoded,
};

const hero = z.object({
  type: z.literal('hero'),
  ...sectionBase,
  title: decoded,
  subtitle: optionalDecoded,
  image: optionalDecoded,
  image_alt: optionalDecoded,
  cta_label: optionalDecoded,
  cta_link: optionalDecoded,
});

const pageHeader = z.object({
  type: z.literal('page_header'),
  ...sectionBase,
  title: decoded,
  description: optionalDecoded,
  image: optionalDecoded,
  image_alt: optionalDecoded,
});

const articleList = z.object({
  type: z.literal('article_list'),
  ...sectionBase,
  title: optionalDecoded,
  body: optionalDecoded,
  category: z.enum(['news', 'birbizis', 'archives']),
  layout: z.enum(['full', 'cards']),
  limit: optionalNumber.transform((value) => value ?? 0),
  empty_text: optionalDecoded,
});

const galleryList = z.object({
  type: z.literal('gallery_list'),
  ...sectionBase,
  title: optionalDecoded,
  body: optionalDecoded,
  limit: optionalNumber.transform((value) => value ?? 0),
  empty_text: optionalDecoded,
});

const richText = z.object({
  type: z.literal('rich_text'),
  ...sectionBase,
  title: optionalDecoded,
  body: decoded,
  image: optionalDecoded,
  image_alt: optionalDecoded,
  cta_label: optionalDecoded,
  cta_link: optionalDecoded,
});

export const sectionSchema = z.discriminatedUnion('type', [
  hero,
  pageHeader,
  articleList,
  galleryList,
  richText,
]);

export type Section = z.infer<typeof sectionSchema>;
export type SectionType = Section['type'];
