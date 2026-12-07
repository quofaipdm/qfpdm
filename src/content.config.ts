import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { decoded, optionalDecoded, stringList } from '@utils/fields';
import { sectionSchema } from '@utils/section-schema';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: decoded,
    description: optionalDecoded,
    date: z.date(),
    category: z.enum(['news', 'birbizis', 'archives']).default('news'),
    cover: optionalDecoded,
    coverWidth: z.number().optional(),
    coverHeight: z.number().optional(),
    videoUrl: optionalDecoded,
    galleryRef: stringList(),
    draft: z.boolean().default(true),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: decoded,
    description: optionalDecoded,
    galleryRef: stringList(),
  }),
});

const imageItem = z.object({
  url: z.string(),
  alt: optionalDecoded,
  width: z.number().optional(),
  height: z.number().optional(),
});

const galleries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/galleries' }),
  schema: z.object({
    title: decoded,
    description: optionalDecoded,
    date: z.date(),
    cover: z.string(),
    coverWidth: z.number().optional(),
    coverHeight: z.number().optional(),
    videoUrl: optionalDecoded,
    images: z.union([z.string(), z.array(z.union([z.string(), imageItem]))]).optional(),
    draft: z.boolean().default(true),
  }),
});

const navItem = z.object({
  title: decoded,
  link: decoded,
});

const socialLink = z.object({
  title: decoded,
  link: decoded,
  icon: optionalDecoded,
});

const labels = z.object({
  section_news: decoded.default('Articles'),
  section_birbizis: decoded.default('Birbizis'),
  section_archives: decoded.default('Archives'),
  section_galleries: decoded.default('Galeries'),
  empty_articles: decoded.default('Aucun article pour le moment.'),
  empty_birbizis: decoded.default('Aucune birbizi pour le moment.'),
  empty_galleries: decoded.default('Aucune galerie pour le moment.'),
  empty_gallery_images: decoded.default('Aucune image dans cette galerie.'),
  read_more: decoded.default('Lire la suite'),
});

const parametres = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/parametres' }),
  schema: z.object({
    title: decoded,
    description: optionalDecoded,
    contact_email: optionalDecoded,
    footer_text: optionalDecoded,
    nav: z.array(navItem).default([]),
    footer_nav: z.array(navItem).default([]),
    social_links: z.array(socialLink).default([]),
    labels: labels,
  }),
});

const compositions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/compositions' }),
  schema: z.object({
    title: decoded,
    description: optionalDecoded,
    append_site_name: z.boolean().default(true),
    sections: z.array(sectionSchema).default([]),
  }),
});

export const collections = { articles, pages, galleries, parametres, compositions };
