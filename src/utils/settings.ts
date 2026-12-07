import { getEntry } from 'astro:content';
import { requireEntry } from './entries';

/**
 * Read the global `parametres/site` singleton.
 *
 * Astro already caches content lookups, so this intentionally has no module-level cache
 * (which would go stale during `astro dev`).
 */
export async function getSettings() {
  const entry = await getEntry('parametres', 'site');
  return requireEntry(entry, 'parametres/site');
}
