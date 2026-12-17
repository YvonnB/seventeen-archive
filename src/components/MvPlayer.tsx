"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, Play } from "lucide-react";
import { bilibiliBv, mvCover, mvFeed, youtubeId, type Video } from "@/lib/site";
import { mvSlug } from "@/lib/mv";
import Img from "./Img";

/**
 * Single-MV player for /videos/mv/[id]/ — the old vertical feed logic,
 * extracted for one MV per page. Click the cover to play; only one plays at
 * a time; leaving the page unmounts the iframe, so playback stops.
 * YouTube uses youtube-nocookie; Bilibili uses player.bilibili.com and
 * falls back to cover + jump button when restricted.
 * Order is unchanged: mvFeed (official playlist 1–89, then the rest newest
 * first); prev/next walk that order.
 */
export default function MvPlayer({ video: v, index }: { video: Video; index: number }) {
  const yt = youtubeId(v.youtube);
  const bv = bilibiliBv(v.bilibili);
  const [playing, setPlaying] = useState(false);
  const [platform, setPlatform] = useState<"youtube" | "bilibili">(
    yt ? "youtube" : "bilibili"
  );

  const embed =
    platform === "youtube" && yt
      ? `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`
      : platform === "bilibili" && bv
        ? `https://player.bilibili.com/player.html?bvid=${bv}&page=1&high_quality=1`
        : "";

  const prev = index > 0 ? mvFeed[index - 1] : undefined;
  const next = index < mvFeed.length - 1 ? mvFeed[index + 1] : undefined;

  return (
    <div className="bg-white">
      <div className="sticky top-16 z-10 flex justify-center bg-white/80 py-2 backdrop-blur">
        <Link href="/videos#mv-overview" className="text-sm font-semibold text-serenity">
          ↑ 返回 MV 总览
        </Link>
      </div>
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-10">
        <p className="text-center text-sm text-muted">
          {v.playlistOrder ? `官方歌单第 ${v.playlistOrder} 支` : "歌单外"} · {v.date || ""}
        </p>
        <h1 className="mt-1 text-center font-serif text-3xl font-bold sm:text-4xl">{v.title}</h1>
        <div className="relative mx-auto mt-5 aspect-video w-full overflow-hidden rounded-2xl bg-black">
          {playing && embed ? (
            <iframe
              key={`${v.id}-${platform}`}
              src={embed}
              title={v.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              aria-label={`play ${v.title}`}
              onClick={() => setPlaying(true)}
              className="absolute inset-0 h-full w-full"
            >
              <Img src={mvCover(v)} alt={v.title} className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/60 text-white">
                  <Play size={26} />
                </span>
              </span>
            </button>
          )}
        </div>
        {/* One row: in-site playback first (YouTube primary, Bilibili
            secondary), then external jump buttons, clearly labelled —
            no more two stacked "YouTube" buttons. */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {yt && (
            <button
              type="button"
              onClick={() => setPlatform("youtube")}
              aria-pressed={platform === "youtube"}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                platform === "youtube"
                  ? "bg-[#FF0033] text-white"
                  : "border border-[#FF0033] text-[#FF0033]"
              }`}
            >
              YouTube 站内播放
            </button>
          )}
          {bv && (
            <button
              type="button"
              onClick={() => setPlatform("bilibili")}
              aria-pressed={platform === "bilibili"}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                platform === "bilibili"
                  ? "bg-[#FB7299] text-white"
                  : "border border-[#FB7299]/70 text-[#FB7299]"
              }`}
            >
              Bilibili 站内播放
            </button>
          )}
          {v.youtube && (
            <a
              href={v.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold"
            >
              YouTube 打开 <ExternalLink size={13} />
            </a>
          )}
          {v.bilibili && (
            <a
              href={v.bilibili}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-semibold"
            >
              Bilibili 打开 <ExternalLink size={12} />
            </a>
          )}
        </div>
        {playing && !embed && (
          <span className="mt-3 text-sm text-muted">本站无法内嵌播放，请用上方按钮跳转观看</span>
        )}
        <p className="mt-6 text-center text-sm text-muted">
          第 {index + 1} 支 / 共 {mvFeed.length} 支
        </p>
        <div className="mt-6 flex items-center justify-between gap-4">
          {prev ? (
            <Link
              href={`/videos/mv/${mvSlug(prev)}/`}
              className="flex items-center gap-1 rounded-full border border-[#D2D2D7] px-4 py-2 text-sm font-semibold hover:bg-ink/5"
            >
              <ChevronLeft size={16} /> 上一支
            </Link>
          ) : (
            <span className="flex items-center gap-1 rounded-full border border-[#D2D2D7] px-4 py-2 text-sm font-semibold opacity-40">
              <ChevronLeft size={16} /> 上一支
            </span>
          )}
          {next ? (
            <Link
              href={`/videos/mv/${mvSlug(next)}/`}
              className="flex items-center gap-1 rounded-full border border-[#D2D2D7] px-4 py-2 text-sm font-semibold hover:bg-ink/5"
            >
              下一支 <ChevronRight size={16} />
            </Link>
          ) : (
            <span className="flex items-center gap-1 rounded-full border border-[#D2D2D7] px-4 py-2 text-sm font-semibold opacity-40">
              下一支 <ChevronRight size={16} />
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
