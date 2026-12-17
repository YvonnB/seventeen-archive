import { variety, type Variety } from "./site";

/**
 * Route slug for one variety entry in /variety/[id]/.
 * Ids are unique except 8 GOING specials that share two dateless ids
 * ("going-seventeen--2024-03-13" ×4, "going-seventeen--2024-03-20" ×4) —
 * later occurrences get a numeric suffix so every entry has a stable,
 * directly reachable URL. The map is keyed by object identity: every
 * importer shares the same variety array references.
 */
const slugByItem = new Map<Variety, string>();
const itemBySlug = new Map<string, Variety>();
{
  const seen = new Map<string, number>();
  for (const item of variety) {
    const n = (seen.get(item.id) || 0) + 1;
    seen.set(item.id, n);
    const slug = n === 1 ? item.id : `${item.id}-${n}`;
    slugByItem.set(item, slug);
    itemBySlug.set(slug, item);
  }
}

export function varietySlug(item: Variety): string {
  return slugByItem.get(item) || item.id;
}

export function varietyBySlug(slug: string): Variety | undefined {
  return itemBySlug.get(slug);
}

export const varietySlugs: string[] = [...itemBySlug.keys()];
