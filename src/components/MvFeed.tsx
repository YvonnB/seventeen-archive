"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { bilibiliBv, mvFeed, youtubeId, type Video } from "@/lib/site";
import Img from "./Img";
import { PlatformButtons } from "./Cards";

/**
 * MV page: one MV per screen, vertical scroll-snap feed, official YouTube
 * MUSIC VIDEO playlist order (1–89, then the rest newest first).
 * Click a cover to play; only one plays at a time; leaving the screen pauses
 * (the iframe is only rendered for the active screen).
 * Bilibili embeds fall back to cover + jump button when restricted.
 */
export default function MvFeed() {
  const [active, setActive] = useState(0);
  const [platform, setPlatform] = useState<Record<string, "youtube" | "bilibili">>({});
  const refs = useRef<(HTMLElement | null)[]>([]);

  // Jump from the overview grid: scroll the requested screen into view.
  useEffect(() => {
    const onJump = (e: Event) => {
      const i = (e as CustomEvent<{ index: number }>).detail?.index ?? 0;
      setActive(i);
      refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("mv-jump", onJump);
    return () => window.removeEventListener("mv-jump", onJump);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.index || 0);
            setActive(i);
          }
        }
      },
      { threshold: 0.55 }
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const plat = (v: Video): "youtube" | "bilibili" => {
    if (platform[v.id]) return platform[v.id];
    return youtubeId(v.youtube) ? "youtube" : "bilibili";
  };

  return (
    <div id="mv-feed" className="mv-feed">
      <div className="sticky top-0 z-10 flex justify-center bg-white/80 py-2 backdrop-blur">
        <a href="#mv-overview" className="text-sm font-semibold text-serenity">
          ↑ 返回 MV 总览
        </a>
      </div>
      {mvFeed.map((v, i) => {
        const yt = youtubeId(v.youtube);
        const bv = bilibiliBv(v.bilibili);
        const p = plat(v);
        const isActive = active === i;
        const embed =
          p === "youtube" && yt
            ? `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`
            : p === "bilibili" && bv
              ? `https://player.bilibili.com/player.html?bvid=${bv}&page=1&high_quality=1`
              : "";
        return (
          <section
            key={v.id}
            data-index={i}
            ref={(el) => { refs.current[i] = el; }}
            className="mv-screen flex flex-col items-center justify-center bg-white px-4 py-10"
          >
            <div className="w-full max-w-4xl">
              <p className="text-center text-sm text-muted">
                {v.playlistOrder ? `官方歌单第 ${v.playlistOrder} 支` : "歌单外"} · {v.date || ""}
              </p>
              <h2 className="mt-1 text-center font-serif text-3xl font-bold sm:text-4xl">{v.title}</h2>
              <div className="relative mx-auto mt-5 aspect-video w-full overflow-hidden rounded-2xl bg-black">
                {isActive && embed ? (
                  <iframe
                    key={`${v.id}-${p}`}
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
                    onClick={() => setActive(i)}
                    className="absolute inset-0 h-full w-full"
                  >
                    <Img src={v.cover} alt={v.title} className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/60 text-white">
                        <Play size={26} />
                      </span>
                    </span>
                  </button>
                )}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                {yt && (
                  <button
                    type="button"
                    onClick={() => setPlatform((s) => ({ ...s, [v.id]: "youtube" }))}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold ${p === "youtube" ? "bg-[#FF0033] text-white" : "bg-ink/10"}`}
                  >
                    YouTube
                  </button>
                )}
                {bv && (
                  <button
                    type="button"
                    onClick={() => setPlatform((s) => ({ ...s, [v.id]: "bilibili" }))}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold ${p === "bilibili" ? "bg-[#FB7299] text-white" : "bg-ink/10"}`}
                  >
                    Bilibili
                  </button>
                )}
                {isActive && !embed && (
                  <span className="text-sm text-muted">本站无法内嵌播放，请用下方按钮跳转观看</span>
                )}
              </div>
              <div className="mt-4 flex justify-center">
                <PlatformButtons youtube={v.youtube} bilibili={v.bilibili} />
              </div>
              <p className="mt-6 text-center text-sm text-muted">
                第 {i + 1} 支 / 共 {mvFeed.length} 支 · 继续下滑看下一支
              </p>
            </div>
          </section>
        );
      })}
    </div>
  );
}
