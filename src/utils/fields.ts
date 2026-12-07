import { z } from 'astro/zod';
import { decodeEntities } from './entities';

/** Trim-empty / null / undefined → undefined, so CMS empty strings behave like absent fields. */
const emptyToUndefined = (value: unknown) =>
  value === undefined || value === null || (typeof value === 'string' && value.trim() === '')
    ? undefined
    : value;

/** Required string with HTML-entity decoding. */
export const decoded = z.string().transform((value) => decodeEntities(value));

/** Optional string: empty CMS values become `undefined`, then entities are decoded. */
export const optionalDecoded = z.preprocess(
  emptyToUndefined,
  z.string().transform((value) => decodeEntities(value)).optional(),
);

/** Optional number: empty CMS values become `undefined`. */
export const optionalNumber = z.preprocess(emptyToUndefined, z.coerce.number().optional());

/** Optional date: empty CMS values become `undefined`. */
export const optionalDate = z.preprocess(emptyToUndefined, z.coerce.date().optional());

/**
 * Multi-line URL / text list.
 * Page CMS stores `type: text` fields as a block scalar string; this splits on newlines,
 * trims, drops empty lines and decodes entities. Arrays are accepted too.
 */
export const stringList = () =>
  z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((value) =>
      value === undefined
        ? undefined
        : (Array.isArray(value) ? value : [value])
            .flatMap((entry) => entry.split('\n').map((line) => line.trim()).filter(Boolean))
            .map((entry) => decodeEntities(entry)),
    );
