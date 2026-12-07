import rehypeImageToolkit from 'rehype-image-toolkit';
import rehypeImageGrid from './rehype-image-grid';
import rehypeImageSrcset from './rehype-image-srcset';
import rehypeHeadingLevel from './rehype-heading-level';

/**
 * Single source of truth for the Markdown rehype pipeline.
 *
 * Imported by:
 *   - astro.config.mjs          (collection Markdown)
 *   - src/utils/markdown.ts     (standalone rich-text blocks)
 *
 * Order matters: toolkit → grid → srcset → heading-level.
 */
export const rehypePlugins = [
  rehypeImageToolkit,
  rehypeImageGrid,
  rehypeImageSrcset,
  rehypeHeadingLevel,
];
