"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Play } from "lucide-react";
import { bilibiliBv, bilibiliPage, youtubeId, type Variety } from "@/lib/site";
import { VarietyCover } from "./Cards";

const CATEGORY_LABEL: Record<string, string> = {
  going: "GOING SEVENTEEN",
  group: "团体综艺",
  member: "成员自制综艺",
  inside: "幕后花絮 · INSIDE SEVENTEEN",
  record: "SVT Record",
};

/**
 * Enlarged variety player for /variety/[id]/ (site owner's spec,
 * 2026-12-11): clicking a card cover on the list page lands here, like
 * the MV player page — big centred player, title above, back link to
 * the variety list. Click the cover to load the embed (nothing plays
 * automatically); YouTube is the primary link and Bilibili the
 * secondary one, in buttons and in the default platform alike. An
 * iframe error (or a bilibili.tv link with no BV number) falls back to
 * cover + jump buttons.
 */
export default function VarietyPlayer({ item }: { item: Variety }) {
  const yt = youtubeId(item.youtube);
  const bv = bilibiliBv(item.bilibili);
  const [playing, setPlaying] = useState(false);
  const [platform, setPlatform] = useState<"youtube" | "bilibili">(
    yt ? "youtube" : "bilibili"
  );
  const [embedFailed, setEmbedFailed] = useState(false);

  const embed =
    platform === "youtube" && yt
      ? `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`
      : platform === "bilibili" && bv
        ? `https://player.bilibili.com/player.html?bvid=${bv}&page=${bilibiliPage(item.bilibili)}&high_quality=1`
        : "";
  const embeddable = Boolean(yt || bv);

  const start = (p: "youtube" | "bilibili") => {
    setPlatform(p);
    setEmbedFailed(false);
    setPlaying(true);
  };

  return (
    <div className="bg-white">
      <div className="sticky top-16 z-10 flex justify-center bg-white/80 py-2 backdrop-blur">
        <Link href="/variety/" className="text-sm font-semibold text-serenity">
          ↑ 返回综艺
        </Link>
      </div>
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-10">
        <p className="text-center text-sm text-muted">
          {CATEGORY_LABEL[item.category || ""] || "综艺"}
          {item.episode ? ` · ${item.episode}` : ""}
          {item.date ? ` · ${item.date}` : ""}
        </p>
        <h1 className="mt-1 text-center text-3xl font-bold sm:text-4xl">{item.title}</h1>
        <div className="relative mx-auto mt-5 aspect-video w-full overflow-hidden rounded-2xl bg-serenityCard">
          {playing && embed && !embedFailed ? (
            <iframe
              key={`${item.id}-${platform}`}
              src={embed}
              title={item.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              onError={() => setEmbedFailed(true)}
            />
          ) : (
            <button
              type="button"
              aria-label={`play ${item.title}`}
              onClick={() => embeddable && start(platform)}
              className="absolute inset-0 h-full w-full"
            >
              <VarietyCover item={item} large />
              {embeddable && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/60 text-white">
                    <Play size={26} />
                  </span>
                </span>
              )}
            </button>
          )}
        </div>

        {/* One row: in-site playback first (YouTube primary, Bilibili
            secondary), then external jump buttons, clearly labelled. */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {yt && (
            <button
              type="button"
              onClick={() => start("youtube")}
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
              onClick={() => start("bilibili")}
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
          {item.youtube && (
            <a
              href={item.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold"
            >
              YouTube 打开 <ExternalLink size={13} />
            </a>
          )}
          {item.bilibili && (
            <a
              href={item.bilibili}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-semibold"
            >
              Bilibili 打开 <ExternalLink size={12} />
            </a>
          )}
        </div>

        {embedFailed && (
          <p className="mt-3 text-sm text-muted">本站无法内嵌播放，请用上方按钮跳转观看</p>
        )}
        {!embeddable && (item.youtube || item.bilibili) && (
          <p className="mt-3 text-sm text-muted">该链接无法站内内嵌，请用上方按钮跳转观看</p>
        )}
        {item.note && (
          <p className="mt-6 max-w-2xl text-center text-sm leading-relaxed text-muted">{item.note}</p>
        )}
      </section>
    </div>
  );
}
