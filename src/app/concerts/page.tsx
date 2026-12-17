import { concertGroups, concertStats, unitLive, units } from "@/lib/site";
import type { ConcertGroup } from "@/lib/site";
import Img from "@/components/Img";
import { SectionHead } from "@/components/Cards";

export const metadata = { title: "Concert 演唱会 — SEVENTEEN ARCHIVE" };

/** Sub-unit concert posters supplied by the site owner (2026-12-11),
 *  converted to WebP ≤1200px wide under public/images/live/concert/.
 *  DxS has a second image, shown under its main poster. */
const UNIT_POSTERS: Record<string, { main: string; extra?: string; label: string }> = {
  hxw: { main: "/images/live/concert/hxw-warning.webp", label: "HxW FAN CONCERT [WARNING]" },
  cxm: { main: "/images/live/concert/cxm-double-up.webp", label: "CxM [DOUBLE UP] LIVE PARTY" },
  dxs: {
    main: "/images/live/concert/dxs-serenade.webp",
    extra: "/images/live/concert/dxs-serenade-2.webp",
    label: "DxS [SERENADE] ON STAGE",
  },
  v8: { main: "/images/live/concert/2026-V8-LIVE.webp", label: "2026 VERNON THE 8 [V8] LIVE" },
  jxj: {
    main: "/images/live/concert/jxj-dreaming.webp",
    label: "JEONGHAN X JOSHUA JOURNEY INTO [DREAMING]",
  },
};

type Row = {
  key: string;
  date: string;
  city: string;
  venue?: string;
  badge?: string;
  muted?: boolean;
  link?: string;
  linkLabel?: string;
};

/** One concert series in the shared format (site owner's spec,
 *  2026-12-11): left poster, right show list — used for group tours,
 *  standalone/online concerts and sub-unit concerts alike. Series with
 *  no poster get a light placeholder block with the series name (never
 *  a video thumbnail, never a black block). */
function SeriesSection({
  title,
  countLabel,
  subtitle,
  source,
  poster,
  extraPoster,
  extraLabel,
  rows,
}: {
  title: string;
  countLabel: string;
  subtitle?: string;
  source?: string;
  poster?: string;
  extraPoster?: string;
  extraLabel?: string;
  rows: Row[];
}) {
  const years = rows.length
    ? `${rows[0].date.slice(0, 4)}${rows[rows.length - 1].date.slice(0, 4) !== rows[0].date.slice(0, 4) ? `–${rows[rows.length - 1].date.slice(0, 4)}` : ""}`
    : "";
  return (
    <section className="mb-12">
      <h2 className="mb-1 text-xl font-bold">
        {title} · {countLabel}
      </h2>
      {(subtitle || source) && (
        <p className="mb-4 text-sm text-muted">
          {subtitle}
          {subtitle && source ? " · " : ""}
          {source && (
            <a href={source} target="_blank" rel="noreferrer" className="font-semibold text-serenity">
              来源 ↗
            </a>
          )}
        </p>
      )}
      <div className="grid gap-6 md:grid-cols-[320px_1fr]">
        <div>
          {poster ? (
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <Img src={poster} alt={`${title} 海报`} className="h-auto w-full" />
            </div>
          ) : (
            <div className="flex aspect-[3/4] flex-col items-center justify-center rounded-2xl bg-serenityCard px-6 text-center shadow-sm">
              <span className="text-2xl font-bold leading-snug">{title}</span>
              {years && <span className="mt-3 text-sm text-muted">{years}</span>}
            </div>
          )}
          {extraPoster && (
            <figure className="mt-4">
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <Img src={extraPoster} alt={extraLabel || `${title} 海报 2`} className="h-auto w-full" />
              </div>
              {extraLabel && (
                <figcaption className="mt-2 text-center text-xs text-muted">{extraLabel}</figcaption>
              )}
            </figure>
          )}
        </div>
        <ul className="divide-y divide-ink/10 self-start rounded-2xl bg-white px-5 py-2 shadow-sm">
          {rows.map((r) => (
            <li
              key={r.key}
              className={`flex flex-wrap items-baseline gap-x-3 py-2.5 text-sm ${r.muted ? "opacity-55" : ""}`}
            >
              <span className="w-24 shrink-0 font-semibold">{r.date}</span>
              <span className="w-20 shrink-0">{r.city}</span>
              <span className="text-muted">{r.venue || ""}</span>
              {r.badge && (
                <span className="rounded-full bg-serenityCard px-2 py-0.5 text-xs">{r.badge}</span>
              )}
              {r.link && (
                <a
                  href={r.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-serenity"
                >
                  {r.linkLabel || "观看 ↗"}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function groupSection(g: ConcertGroup) {
  const held = g.shows.filter((s) => s.status !== "cancelled").length;
  const cancelled = g.shows.length - held;
  const kindLabel =
    g.kind === "standalone" ? "独立演唱会" : g.kind === "online" ? "线上演唱会" : "";
  return (
    <SeriesSection
      key={g.id}
      title={g.label}
      countLabel={`${held} 场${cancelled ? `（另 ${cancelled} 场取消）` : ""}`}
      subtitle={[kindLabel, g.subtitle].filter(Boolean).join(" · ") || undefined}
      source={g.source}
      poster={g.poster}
      extraPoster={g.extraPoster}
      extraLabel={g.id === "new" ? "NEW_ ENCORE · Incheon" : undefined}
      rows={g.shows.map((s, i) => ({
        key: `${s.date}-${i}`,
        date: s.date,
        city: s.city,
        venue: s.venue,
        badge: s.note,
        muted: s.status === "cancelled",
        link: s.watch,
        linkLabel: "观看 ↗",
      }))}
    />
  );
}

/**
 * Concerts page: complete group itinerary from concerts.json (every
 * tour's full show list, verified 2026-12-11; cancelled shows are
 * listed muted with a 取消 badge and never counted; standalone and
 * online concerts are their own groups), then sub-unit concerts in
 * the same left-poster/right-list format, grouped by series and
 * ordered by first show date. Fan Parties are excluded (BSS does not
 * appear); V8 appears once, in the sub-unit section only.
 * BE THE SUN shows the Seoul poster only (site owner's spec).
 */
export default function ConcertsPage() {
  const groups = concertGroups();
  const { tourCount, tourShows, otherShows } = concertStats();

  const unitShows = unitLive.filter((s) => s.kind !== "Fan Party");
  const unitSeries = [...new Set(unitShows.map((s) => s.unitId))]
    .map((uid) => ({
      uid,
      shows: unitShows
        .filter((s) => s.unitId === uid)
        .sort((a, b) => a.date.localeCompare(b.date)),
    }))
    .sort((a, b) => a.shows[0].date.localeCompare(b.shows[0].date));
  const unitName = (uid: string) => units.find((u) => u.id === uid)?.name || uid;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHead title="Concert" en="演唱会" sub="2015–2026" />
      <p className="mb-8 text-center text-sm text-muted">
        {tourCount} 个巡演 · {tourShows} 场 · 独立/线上 {otherShows} 场 · 小分队演唱会{" "}
        {unitShows.length} 场
      </p>
      {/* Page hero banner: stage panorama supplied by the site owner.
          Its tour cannot be confirmed, so it is used only as a page
          banner, never attributed to a specific tour. */}
      <figure className="mb-12" data-nav-theme="dark">
        <Img
          src="/images/live/concert/concert-hero.jpg"
          alt="SEVENTEEN 演唱会舞台全景"
          className="h-auto w-full rounded-2xl"
          eager
        />
      </figure>

      {groups.map(groupSection)}

      {unitSeries.length > 0 && (
        <>
          <h2 className="mb-2 mt-16 text-2xl font-bold">小分队演唱会 · {unitShows.length} 场</h2>
          <p className="mb-8 text-sm text-muted">
            按系列分组、首场时间排序；只收专场演唱会，Fan Party 与拼盘、颁奖礼不计入。
          </p>
          {unitSeries.map(({ uid, shows }) => {
            const poster = UNIT_POSTERS[uid];
            return (
              <SeriesSection
                key={uid}
                title={`${unitName(uid)} · ${shows[0].name}`}
                countLabel={`${shows.length} 场`}
                poster={poster?.main}
                extraPoster={poster?.extra}
                extraLabel={poster?.extra ? `${poster.label} 海报 2` : undefined}
                rows={shows.map((s, i) => ({
                  key: `${s.date}-${i}`,
                  date: s.date,
                  city: s.city,
                  venue: s.venue,
                  badge: s.kind && s.kind !== "演唱会" ? s.kind : undefined,
                  link: s.source,
                  linkLabel: "来源 ↗",
                }))}
              />
            );
          })}
        </>
      )}
    </div>
  );
}
