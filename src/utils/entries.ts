/**
 * Fail the build with a useful message when a required singleton/content entry is missing.
 * Astro's `getEntry` returns `undefined`; a bare non-null assertion would surface as an
 * opaque runtime error later in the build.
 */
export function requireEntry<T>(entry: T | undefined, name: string): T {
  if (entry === undefined || entry === null) {
    throw new Error(
      `Missing required content entry "${name}". ` +
        'Create the file in src/content/ or fix the collection path in content.config.ts.',
    );
  }
  return entry;
}
