"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { albums, members, miniteen, songs, units, variety, videos } from "@/lib/site";
import { mvSlug } from "@/lib/mv";

type Hit = { href: string; title: string; sub: string };

export default function SearchOverlay({ open, onClose, initialQuery }: { open: boolean; onClose: () => void; initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery || "");

  // Seed the query from the nav search box whenever the overlay opens.
  useEffect(() => {
    if (open) setQ(initialQuery || "");
  }, [open, initialQuery]);
  const hits = useMemo<Hit[]>(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    const out: Hit[] = [];
    const push = (href: string, title: string, sub: string) => {
      if (out.length < 30) out.push({ href, title, sub });
    };
    for (const m of members)
      if ((m.name + " " + (m.nameFull || "") + " " + (m.role || "")).toLowerCase().includes(s))
        push(`/members/${m.id}/`, m.name, "成员");
    for (const u of units)
      if (u.name.toLowerCase().includes(s)) push(`/units/${u.id}/`, u.name, "小分队");
    for (const a of albums)
      if ((a.title + " " + (a.titleTrack || "")).toLowerCase().includes(s))
        push(`/music/${a.id}/`, a.title, `专辑 · ${a.releaseDate || ""}`);
    for (const s2 of songs)
      if (s2.title.toLowerCase().includes(s))
        push(`/music/${s2.albumId || ""}/`, s2.title, `歌曲 · ${s2.albumTitle || ""}`);
    for (const v of variety)
      if (v.title.toLowerCase().includes(s))
        push("/variety/", v.title, `综艺 · ${v.episode || ""} ${v.date || ""}`);
    for (const v of videos)
      if (v.title.toLowerCase().includes(s))
        push(v.type === "mv" ? `/videos/mv/${mvSlug(v)}/` : "/videos/", v.title, `视频 · ${v.date || ""}`);
    for (const m of miniteen)
      if ((m.name + " " + (m.member || "")).toLowerCase().includes(s))
        push("/miniteen/", m.name, `MINITEEN · ${m.member || ""}`);
    return out;
  }, [q]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-3xl px-4 pt-24">
        <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
          <Search size={22} />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}
            placeholder="在本页搜索：标题、歌名、成员名、期号、节目名…"
            className="w-full bg-transparent text-lg outline-none placeholder:text-muted"
          />
          <button type="button" aria-label="close search" onClick={onClose}>
            <X size={22} />
          </button>
        </div>
        <div className="mt-4 max-h-[60vh] overflow-y-auto">
          {q.trim() === "" && (
            <p className="text-sm text-muted">输入标题、歌名、成员名、期号或节目名，搜索全站本地数据。</p>
          )}
          {q.trim() !== "" && hits.length === 0 && (
            <p className="text-sm text-muted">没有找到相关内容</p>
          )}
          {hits.map((h, i) => (
            <Link key={i} href={h.href} onClick={onClose} className="block border-b border-ink/10 py-3">
              <span className="text-base font-semibold">{h.title}</span>
              <span className="ml-3 text-sm text-muted">{h.sub}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
