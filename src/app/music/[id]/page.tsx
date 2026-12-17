import Link from "next/link";
import { notFound } from "next/navigation";
import { albumById, albumCover, albums, albumTheme, songsOfAlbum } from "@/lib/site";
import Img from "@/components/Img";
import { PlatformButtons } from "@/components/Cards";

export function generateStaticParams() {
  return albums.map((a) => ({ id: a.id }));
}
export const dynamicParams = false;

/** Relative luminance of a #RRGGBB colour, 0 (black) – 1 (white). */
function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = c.map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

/**
 * Album detail (Figma design, 2026-12-14): every album gets its own
 * background/text colours and display font from album_themes.json.
 * Left column: big display title → description → numbered tracklist.
 * Right column: cover → Spotify + Apple Music buttons in one row.
 * Mobile stacks with the cover first.
 */
export default async function AlbumDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const album = albumById(id);
  if (!album) notFound();
  const tracks = songsOfAlbum(album.id);
  const theme = albumTheme(album);
  const displayFont = `font-album-${theme.font}`;
  // Gothic / condensed / heavy-sans titles read as all-caps in the design;
  // serif, rounded and handwritten titles keep their original casing.
  const titleCase =
    theme.font === "pirata" || theme.font === "bebas" || theme.font === "archivo"
      ? "uppercase"
      : "";
  const darkBg = luminance(theme.bg) < 0.35;

  // Four albums closest in release date (two before, two after; at the
  // edges of the discography the window shifts so it is always four).
  const byDate = [...albums].sort((a, b) =>
    (a.releaseDate || "").localeCompare(b.releaseDate || "")
  );
  const idx = byDate.findIndex((a) => a.id === album.id);
  const start = Math.min(Math.max(idx - 2, 0), Math.max(byDate.length - 5, 0));
  const nearby = byDate.slice(start, start + 5).filter((a) => a.id !== album.id);

  return (
    <>
    <div
      data-nav-theme={darkBg ? "dark" : "light"}
      style={{ background: theme.bgGradient || theme.bg, color: theme.fg }}
      className="-mt-16 sm:min-h-screen"
    >
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-24 sm:px-8 sm:pb-20 sm:pt-28">
        <Link href="/music/" className="text-sm font-semibold opacity-70 hover:opacity-100">
          ← 全部专辑
        </Link>

        <div className="mt-6 grid gap-8 sm:mt-8 lg:grid-cols-[1fr_460px] lg:gap-16">
          {/* Left: title, description, tracklist */}
          <div className="order-2 lg:order-1">
            <p className="text-sm font-semibold tracking-widest opacity-60">
              {album.releaseDate || ""}
              {album.type ? ` · ${album.type}` : ""}
              {album.owner ? ` · ${album.owner}` : ""}
            </p>
            <h1
              className={`${displayFont} ${titleCase} mt-3 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl`}
            >
              {album.title}
            </h1>
            {album.titleTrack && (
              <p className="mt-4 text-base opacity-80">
                主打 · <span className="font-semibold">{album.titleTrack}</span>
              </p>
            )}
            {theme.description && (
              <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-relaxed sm:text-lg">
                {theme.description}
              </p>
            )}

            <h2 className="mb-3 mt-8 text-sm font-semibold tracking-widest opacity-60 sm:mb-4 sm:mt-10">
              TRACKLIST · {tracks.length} 首
            </h2>
            <ol className="space-y-2.5">
              {tracks.map((t, i) => (
                <li key={t.id} className={`${displayFont} text-2xl leading-snug sm:text-3xl`}>
                  <span className="mr-3" style={{ color: theme.accent || theme.fg }}>
                    {t.trackNo || i + 1}.
                  </span>
                  {t.title}
                  {t.isTitleTrack ? (
                    <span className="ml-3 align-middle font-sans text-xs font-semibold opacity-60">
                      主打
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
            {tracks.length === 0 && (
              <p className="mt-4 text-sm opacity-60">曲目信息待补（以内容总表为准）。</p>
            )}
          </div>

          {/* Right: cover + platform buttons */}
          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <Img
                src={albumCover(album)}
                alt={album.title}
                className="aspect-square w-full object-cover shadow-2xl"
                eager
              />
              {/* Album-level platform links only: Spotify + Apple Music side
                  by side in one row under the cover; missing platforms hide. */}
              <div className="mt-6 [&>div]:!flex-nowrap [&_a]:shrink-0 [&_a]:max-sm:px-3 [&_a]:max-sm:py-1.5 [&_a]:max-sm:text-xs">
                <PlatformButtons spotify={album.spotify} appleMusic={album.appleMusic} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* White area below the coloured album block: the four albums
        closest in release date, each card linking to its detail page. */}
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <h2 className="text-sm font-bold tracking-[0.18em] text-muted">
          同期专辑 · NEARBY RELEASES
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {nearby.map((a) => (
            <Link key={a.id} href={`/music/${a.id}/`} className="group block">
              <Img
                src={albumCover(a)}
                alt={a.title}
                className="aspect-square w-full object-cover shadow-md transition duration-300 group-hover:opacity-85"
              />
              <p className="mt-3 font-semibold leading-snug text-ink group-hover:underline group-hover:underline-offset-4">
                {a.title}
              </p>
              <p className="mt-0.5 text-sm text-muted">{a.releaseDate || ""}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
