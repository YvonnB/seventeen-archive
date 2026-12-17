import Link from "next/link";
import { notFound } from "next/navigation";
import { albumsOfUnit, members, NO_LIVE_VERIFIED, releaseCategory, unitById, unitLiveShows, units } from "@/lib/site";
import { AlbumCard, MemberCard } from "@/components/Cards";
import UnitBackdrop from "@/components/UnitBackdrop";

export function generateStaticParams() {
  return units.map((u) => ({ id: u.id }));
}
export const dynamicParams = false;

export default async function UnitDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const unit = unitById(id);
  if (!unit) notFound();
  const unitMembers = (unit.memberIds || [])
    .map((mid) => members.find((m) => m.id === mid))
    .filter(Boolean)
    .sort((a, b) => members.indexOf(a!) - members.indexOf(b!));

  return (
    <>
      {/* Whole-page backdrop: member photos in equal vertical strips
          (member order, 40% opacity) behind all page content. */}
      <UnitBackdrop members={unitMembers as NonNullable<(typeof unitMembers)[number]>[]} />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold text-serenity">{unit.type === "fixed" ? "固定分队" : "特别小分队"}</p>
      <h1 className="mt-1 text-4xl font-bold">{unit.name}</h1>
      {unit.nameFull && <p className="mt-2 text-muted">{unit.nameFull}</p>}
      {unit.debutDate && <p className="mt-2 text-sm text-muted">出道 {unit.debutDate}</p>}
      <h2 className="mb-4 mt-10 text-xl font-bold">成员 · {unitMembers.length} 人</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {unitMembers.map((m) => m && <MemberCard key={m.id} member={m} />)}
      </div>
      {(() => {
        const releases = albumsOfUnit(id);
        if (releases.length === 0) return null;
        const cats = (["专辑", "单曲", "EP"] as const).map((c) => ({
          label: c,
          list: releases.filter((a) => releaseCategory(a) === c),
        })).filter((g) => g.list.length > 0);
        return (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-bold">发行作品 · {releases.length} 张</h2>
            {cats.map((g) => (
              <div key={g.label} className="mb-8">
                <h3 className="mb-4 text-lg font-bold">{g.label} · {g.list.length} 张</h3>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {g.list.map((a) => <AlbumCard key={a.id} album={a} wide />)}
                </div>
              </div>
            ))}
          </section>
        );
      })()}
      {(() => {
        const shows = unitLiveShows(id);
        if (shows.length > 0) {
          return (
            <section className="mt-12">
              <h2 className="mb-4 text-xl font-bold">现场演出 · {shows.length} 场</h2>
              <p className="mb-4 text-sm text-muted">专场演唱会 / 粉丝见面会 / Fan Party；拼盘与颁奖礼不计入。</p>
              <ul className="divide-y divide-ink/10 rounded-2xl bg-white px-5 shadow-sm">
                {shows.map((s, i) => (
                  <li key={i} className="flex flex-wrap items-baseline gap-x-3 py-3 text-sm">
                    <span className="font-semibold">{s.name}</span>
                    <span className="text-muted">{s.date} · {s.city}{s.venue ? ` · ${s.venue}` : ""}</span>
                    {s.kind && <span className="rounded-full bg-serenityCard px-2 py-0.5 text-xs">{s.kind}</span>}
                    {s.source && (
                      <a href={s.source} target="_blank" rel="noreferrer" className="text-xs font-semibold text-serenity">来源 ↗</a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        }
        if (NO_LIVE_VERIFIED.includes(id)) {
          return (
            <section className="mt-12">
              <h2 className="mb-4 text-xl font-bold">现场演出</h2>
              <p className="text-sm text-muted">无专场演出</p>
            </section>
          );
        }
        return null;
      })()}
      <div className="mt-10">
        <Link href="/music/" className="text-sm font-semibold text-serenity">查看全部专辑 →</Link>
      </div>
      </div>
    </>
  );
}
