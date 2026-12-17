import registry from './addon-categories.json';

const labels = registry.categories;

/** Supported repository topics in display order. Use these codes in the descriptor's categories array. */
export const addonCategories = Object.freeze(Object.keys(labels) as (keyof typeof labels)[]);

/** Stable topic code for an addon in a signed repository. Topics do not grant permissions. */
export type AddonCategory = (typeof addonCategories)[number];

/** Checks a single current topic code without accepting translated labels or legacy aliases. */
export function isAddonCategory(value: unknown): value is AddonCategory {
  return typeof value === 'string' && Object.hasOwn(labels, value);
}

/** Returns the localized topic name, falling back to English for unsupported languages. */
export function addonCategoryLabel(code: AddonCategory, locale: string): string {
  const language = locale.toLowerCase().split(/[-_]/)[0];
  const names: Record<string, string> = labels[code];
  return Object.hasOwn(names, language) ? names[language] : names.en;
}

/**
 * Validates the optional topic fields before signing a repository entry.
 * Supply distinct codes in categories, using other only on its own.
 * The singular category field remains available for legacy indexes.
 * @throws If both fields are present or a topic is invalid.
 */
export function assertAddonCategories(entry: {categories?: unknown; category?: unknown}): void {
  const {categories, category} = entry;
  if (category !== undefined) {
    if (categories !== undefined) throw new Error('Use categories or legacy category, never both');
    if (!isAddonCategory(category) && !(typeof category === 'string' && Object.hasOwn(registry.legacy, category))) {
      throw new Error('Unknown legacy addon category');
    }
    return;
  }
  if (categories === undefined) return;
  if (!Array.isArray(categories) || !categories.length || !categories.every(isAddonCategory)) {
    throw new Error('Expected a non-empty categories array using ' + addonCategories.join(', '));
  }
  if (new Set(categories).size !== categories.length) throw new Error('Duplicate addon category');
  if (categories.length > 1 && categories.some(code => code === registry.fallback)) throw new Error('Use other alone');
}
