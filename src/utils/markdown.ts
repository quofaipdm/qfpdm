import {
  createMarkdownProcessor,
  type MarkdownProcessor,
} from '@astrojs/markdown-remark';
import { rehypePlugins } from './rehype-plugins.mjs';

/**
 * Render a Markdown string that lives in frontmatter (Page CMS `rich-text` blocks).
 *
 * Astro's `render()` only works for content entries, so block rich-text needs the
 * standalone processor. It shares the project's rehype plugin list with the collection
 * pipeline so image grids, responsive srcset and heading levels behave identically.
 */
let processorPromise: Promise<MarkdownProcessor> | undefined;

export async function renderMarkdown(content: string): Promise<string> {
  processorPromise ??= createMarkdownProcessor({ rehypePlugins });
  const processor = await processorPromise;
  const { code } = await processor.render(content ?? '');
  return code;
}
