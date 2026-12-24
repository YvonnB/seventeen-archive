"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { members, type Variety, type VarietyAppearance } from "@/lib/site";
import { VarietyCard } from "./Cards";

/**
 * Variety page, YouTube-home style (site owner's spec, 2026-12-24):
 * five filter chips on top （全部 / GOING SEVENTEEN / 团体综艺 / 成员自制 /
 * 外部出演； TTT and 黑手党 folded into 团体综艺）, search by title/member,
 * everything sorted newest first. GOING/团体/成员自制 render as video
 * cards (cover on top, click through to /variety/[id]/); external
 * appearances （综艺出演表） have no cover art yet, so they render as
 * full-width list rows — in the 全部 view the rows are interleaved into
 * the card grid in date order (col-span-full), keeping one timeline.
 */

type Filter = "all" | "going" | "group" | "member" | "appearance";

const PAGE_SIZE = 48;

const memberName = (id: string) => members.find((m) => m.id === id)?.name || id;

function cardSearchText(v: Variety): string {
  return [v.title, v.episode || "", ...(v.memberIds || []).map(memberName)]
    .join(" ")
    .toLowerCase();
}

function appearanceSearchText(a: VarietyAppearance): string {
  return [a.title, a.titleOriginal || "", a.members || "", a.platform || "", a.episode || ""]
    .join(" ")
    .toLowerCase();
}

function AppearanceRow({ item }: { item: VarietyAppearance }) {
  const hasLink = Boolean(item.youtube || item.bilibili);
  return (
    <div className="flex min-w-0 flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-4">
      <div className="shrink-0 text-sm font-semibold text-muted sm:w-24">
        {item.date || "日期待补"}
      </div>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-2 font-semibold">
          <span className="break-words">{item.title}</span>
          {item.pendingVerify && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-700">
              待核验
            </span>
          )}
          {item.type && (
            <span className="rounded-full bg-serenityCard px-2 py-0.5 text-[11px] font-bold text-[#4E6FA8]">
              {item.type}
            </span>
          )}
        </p>
        <p className="mt-0.5 break-words text-sm text-muted">
          {[item.members || "", item.platform || "", item.episode || ""]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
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
        {!hasLink && <span className="text-sm text-muted">链接待补</span>}
      </div>
    </div>
  );
}

export default function VarietyBrowser({
  cards,
  appearances,
}: {
  cards: Variety[];
  appearances: VarietyAppearance[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE_SIZE);

  const counts = useMemo(
    () => ({
      all: cards.length + appearances.length,
      going: cards.filter((v) => v.category === "going").length,
      group: cards.filter((v) => v.category === "group").length,
      member: cards.filter((v) => v.category === "member").length,
      appearance: appearances.length,
    }),
    [cards, appearances]
  );

  const chips: { key: Filter; label: string }[] = [
    { key: "all", label: "全部" },
    { key: "going", label: "GOING SEVENTEEN" },
    { key: "group", label: "团体综艺" },
    { key: "member", label: "成员自制" },
    { key: "appearance", label: "外部出演" },
  ];

  type Entry =
    | { kind: "card"; date: string; card: Variety }
    | { kind: "appearance"; date: string; appearance: VarietyAppearance };

  const entries = useMemo<Entry[]>(() => {
    const q = query.trim().toLowerCase();
    const list: Entry[] = [];
    if (filter !== "appearance") {
      for (const v of cards) {
        if (filter !== "all" && v.category !== filter) continue;
        if (q && !cardSearchText(v).includes(q)) continue;
        list.push({ kind: "card", date: v.date || "", card: v });
      }
    }
    if (filter === "all" || filter === "appearance") {
      for (const a of appearances) {
        if (q && !appearanceSearchText(a).includes(q)) continue;
        list.push({ kind: "appearance", date: a.date || "", appearance: a });
      }
    }
    // Newest first; undated entries sink to the end.
    return list.sort((x, y) => (y.date || "").localeCompare(x.date || ""));
  }, [cards, appearances, filter, query]);

  const visible = entries.slice(0, shown);

  const pick = (key: Filter) => {
    setFilter(key);
    setShown(PAGE_SIZE);
  };

  return (
    <div className="min-w-0">
      <div className="sticky top-16 z-40 -mx-4 bg-[#F4F7FC]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {chips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => pick(chip.key)}
                aria-pressed={filter === chip.key}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  filter === chip.key
                    ? "bg-[#4E6FA8] text-white"
                    : "bg-white text-ink shadow-sm hover:bg-serenityCard"
                }`}
              >
                {chip.label}
                <span className={filter === chip.key ? "ml-1.5 text-white/85" : "ml-1.5 text-muted"}>
                  {counts[chip.key]}
                </span>
              </button>
            ))}
          </div>
          <label className="relative hidden shrink-0 sm:block">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShown(PAGE_SIZE);
              }}
              placeholder="搜标题 / 成员"
              className="w-44 rounded-full border border-serenityLight bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-serenity lg:w-56"
            />
          </label>
        </div>
        <label className="relative mt-2 block sm:hidden">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShown(PAGE_SIZE);
            }}
            placeholder="搜标题 / 成员"
            className="w-full rounded-full border border-serenityLight bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-serenity"
          />
        </label>
      </div>

      {entries.length === 0 ? (
        <p className="py-16 text-center text-muted">没有找到匹配的综艺。</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((entry) =>
            entry.kind === "card" ? (
              <VarietyCard key={entry.card.id + entry.card.title} item={entry.card} grid />
            ) : (
              <div key={entry.appearance.id} className="col-span-2 min-w-0 lg:col-span-3 xl:col-span-4">
                <AppearanceRow item={entry.appearance} />
              </div>
            )
          )}
        </div>
      )}

      {shown < entries.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE_SIZE)}
            className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-serenityCard"
          >
            加载更多（还剩 {entries.length - shown} 条）
          </button>
        </div>
      )}
    </div>
  );
}
