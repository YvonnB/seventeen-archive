import { mvFeed, type Video } from "./site";

/**
 * Route slug for one MV in /videos/mv/[id]/.
 * Video ids are unique except two dateless entries that share
 * "untitled--mv--nodate" (playlist 6 and 9) — those get their playlist
 * order appended so every MV has a stable, directly reachable URL.
 */
export function mvSlug(v: Video): string {
  if (v.id === "untitled--mv--nodate" && v.playlistOrder) {
    return `${v.id}-${v.playlistOrder}`;
  }
  return v.id;
}

export function mvBySlug(slug: string): { video: Video; index: number } | undefined {
  const index = mvFeed.findIndex((v) => mvSlug(v) === slug);
  return index < 0 ? undefined : { video: mvFeed[index], index };
}
