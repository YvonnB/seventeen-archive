"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, ExternalLink } from "lucide-react";
import { asset, albumCover, type Album, type Member, type Merch, type Variety, type Video } from "@/lib/site";
import { varietySlug } from "@/lib/variety";
import Img from "./Img";

export function SectionHead({ title, en, sub }: { title: string; en?: string; sub?: string }) {
  return (
    <div className="mb-6 max-w-full text-center sm:mb-8">
      <h2 className="break-words text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
        {en && <span className="ml-3 font-sans text-xl font-semibold text-muted">{en}</span>}
      </h2>
      {sub && <p className="mt-2 text-sm text-muted">{sub}</p>}
    </div>
  );
}

export function AlbumCard({ album, wide }: { album: Album; wide?: boolean }) {
  const cover = albumCover(album);
  return (
    <Link
      href={`/music/${album.id}/`}
      className={`group block shrink-0 snap-start ${wide ? "w-full" : "w-[min(220px,72vw)] sm:w-[220px]"}`}
    >
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition group-hover:shadow-md">
        <Img src={cover} alt={album.title} className="aspect-square w-full object-cover" />
        <div className="p-3">
          <p className="truncate font-semibold">{album.title}</p>
          <p className="mt-0.5 text-xs text-muted">
            {album.releaseDate || ""} · {album.titleTrack ? `主打 ${album.titleTrack}` : ""}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function MemberCard({ member }: { member: Member }) {
  return (
    <Link href={`/members/${member.id}/`} className="group block">
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition group-hover:shadow-md">
        <Img
          src={member.image}
          fallback={member.imageSourceUrl}
          alt={member.name}
          className="aspect-[4/5] w-full object-cover object-top"
        />
        <div className="p-3 text-center">
          <p className="font-semibold">{member.name}</p>
          <p className="mt-0.5 truncate text-xs text-muted">{member.role || ""}</p>
        </div>
      </div>
    </Link>
  );
}

/**
 * All 13 members in official order, laid out 3 / 4 / 3 / 2 / 1 per row,
 * each row centred (site owner's spec, 2026-12-11). Card width is fixed
 * by the 4-per-row row on desktop so every row's cards are the same size;
 * on mobile the rows wrap to 2 columns, still centred and in order.
 * Used by both the homepage Members section and /members.
 */
export function MemberRows({ members }: { members: Member[] }) {
  const rows: Member[][] = [];
  let i = 0;
  for (const n of [3, 4, 3, 2, 1]) {
    rows.push(members.slice(i, i + n));
    i += n;
  }
  if (i < members.length) rows.push(members.slice(i));
  return (
    <div className="flex flex-col gap-4">
      {rows.map((row, r) => (
        <div key={r} className="flex flex-wrap justify-center gap-4">
          {row.map((m) => (
            <div
              key={m.id}
              className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(25%-0.75rem)]"
            >
              <MemberCard member={m} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function VideoCard({ video }: { video: Video }) {
  const href = video.youtube || video.bilibili || "";
  const inner = (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition group-hover:shadow-md">
      <div className="relative">
        <Img src={video.cover} alt={video.title} className="aspect-video w-full object-cover" />
        {href && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white">
              <Play size={18} />
            </span>
          </span>
        )}
      </div>
      <div className="p-3">
        <p className="line-clamp-2 font-semibold">{video.title}</p>
        <p className="mt-0.5 text-xs text-muted">
          {video.date || ""}
          {video.city ? ` · ${video.city}` : ""}
          {video.venue ? ` · ${video.venue}` : ""}
        </p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="group block w-[min(300px,calc(100vw-3rem))] shrink-0 snap-start sm:w-[300px]">
      {inner}
    </a>
  ) : (
    <div className="group block w-[min(300px,calc(100vw-3rem))] shrink-0 snap-start sm:w-[300px]">{inner}</div>
  );
}

/**
 * Variety cover with a readable fallback (site owner's spec, 2026-12-11):
 * Bilibili cover CDN (hdslb.com) returns 403 when the request carries a
 * localhost referer and 200 with no referer, so covers load with
 * referrerPolicy="no-referrer" — that restores the real episode covers.
 * Entries with no cover, or whose cover still fails, get a light
 * quartz/serenity block with the episode title in large readable type
 * (plus episode/date when known) — never a black block.
 */
export function VarietyCover({ item, large }: { item: Variety; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!item.cover || failed) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-serenityCard via-serenityLight to-roseBg px-4 text-center">
        {item.episode && (
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-serenity">{item.episode}</p>
        )}
        <p className={`mt-1 line-clamp-3 font-bold leading-snug text-ink ${large ? "text-2xl sm:text-3xl" : "text-base"}`}>
          {item.title}
        </p>
        {item.date && <p className="mt-2 text-xs font-medium text-muted">{item.date}</p>}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(item.cover)}
      alt={item.title}
      loading="lazy"
      referrerPolicy="no-referrer"
      className="absolute inset-0 h-full w-full object-cover"
      onError={() => setFailed(true)}
    />
  );
}

/**
 * Variety card (site owner's spec, 2026-12-11): cover + title; clicking
 * the cover opens the enlarged player page /variety/[id]/ (like the MV
 * player page) instead of playing inside the small card. YouTube is the
 * primary link, Bilibili the secondary one: the jump buttons keep that
 * hierarchy — YouTube first and solid, Bilibili smaller and outlined
 * (solid only when it is the sole link).
 */
const VARIETY_CATEGORY_LABEL: Record<string, string> = {
  going: "GOING SEVENTEEN",
  group: "团体综艺",
  member: "成员自制",
};

export function VarietyCard({ item, grid }: { item: Variety; grid?: boolean }) {
  return (
    <div
      className={`group block overflow-hidden rounded-2xl bg-white shadow-sm transition group-hover:shadow-md ${
        grid ? "w-full min-w-0" : "w-[min(300px,calc(100vw-3rem))] shrink-0 snap-start sm:w-[300px]"
      }`}
    >
      <Link
        href={`/variety/${varietySlug(item)}/`}
        aria-label={`放大播放 ${item.title}`}
        className="relative block aspect-video w-full overflow-hidden bg-serenityCard"
      >
        <VarietyCover item={item} />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition group-hover:scale-110">
            <Play size={18} />
          </span>
        </span>
      </Link>
      <div className="p-3">
        <p className="line-clamp-2 font-semibold">{item.title}</p>
        <p className="mt-0.5 text-xs text-muted">
          {[(grid && VARIETY_CATEGORY_LABEL[item.category || ""]) || "", item.episode || "", item.date || ""]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {(item.youtube || item.bilibili) && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {item.youtube && (
              <a
                href={item.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#FF0033] px-4 py-2 text-sm font-semibold text-white"
              >
                YouTube <ExternalLink size={13} />
              </a>
            )}
            {item.bilibili && (
              <a
                href={item.bilibili}
                target="_blank"
                rel="noreferrer"
                className={
                  item.youtube
                    ? "inline-flex items-center gap-1 rounded-full border border-[#FB7299]/70 px-3 py-1 text-xs font-semibold text-[#FB7299]"
                    : "inline-flex items-center gap-1 rounded-full bg-[#FB7299] px-4 py-2 text-sm font-semibold text-white"
                }
              >
                Bilibili <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function MerchCard({ item }: { item: Merch }) {
  return (
    <div className="w-[min(260px,calc(100vw-3rem))] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-sm sm:w-[260px]">
      <Img src={item.image} alt={item.name} className="aspect-square w-full object-cover" />
      <div className="p-3">
        <p className="line-clamp-2 font-semibold">{item.name}</p>
        <p className="mt-0.5 text-xs text-muted">
          {item.category || ""}
          {item.price ? ` · ${item.price}` : ""}
        </p>
        {item.weverseShop && (
          <a
            href={item.weverseShop}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#00A88F] px-4 py-2 text-xs font-semibold text-white"
          >
            Weverse Shop <ExternalLink size={12} />
          </a>
        )}
      </div>
    </div>
  );
}

/** External platform buttons; empty links are hidden, never disabled placeholders. */
export function PlatformButtons({
  spotify, appleMusic, youtube, bilibili, weverse,
}: {
  spotify?: string; appleMusic?: string; youtube?: string; bilibili?: string; weverse?: string;
}) {
  const btns: { label: string; href: string; cls: string }[] = [];
  if (spotify) btns.push({ label: "Spotify", href: spotify, cls: "bg-[#1DB954] text-white" });
  if (appleMusic) btns.push({ label: "Apple Music", href: appleMusic, cls: "bg-[#E23A57] text-white" });
  if (youtube) btns.push({ label: "YouTube", href: youtube, cls: "bg-[#FF0033] text-white" });
  if (bilibili) btns.push({ label: "Bilibili", href: bilibili, cls: "bg-[#FB7299] text-white" });
  if (weverse) btns.push({ label: "Weverse Shop", href: weverse, cls: "bg-[#00A88F] text-white" });
  if (btns.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {btns.map((b) => (
        <a
          key={b.label}
          href={b.href}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold ${b.cls}`}
        >
          {b.label} <ExternalLink size={13} />
        </a>
      ))}
    </div>
  );
}
