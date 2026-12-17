import { albumsByDate, albums } from "@/lib/site";
import { AlbumCard, SectionHead } from "@/components/Cards";
import Slider from "@/components/Slider";
import VarietyNav, { type VarietySection } from "@/components/VarietyNav";

export const metadata = { title: "Music 音乐 — SEVENTEEN ARCHIVE" };

/**
 * Music page with a section nav (site owner's spec, 2026-12-14), same
 * pattern as the Variety page: left sidebar on desktop / pinned tag
 * bar on mobile; clicking smooth-scrolls, current section highlighted.
 * Sections mirror the page structure: 全部专辑 slider, then albums
 * grouped by release type.
 */
export default function MusicPage() {
  const byType = (t: string) => albumsByDate.filter((a) => a.type === t);
  const groups: { id: string; label: string; list: typeof albums }[] = [
    { id: "korean", label: "韩语发行", list: byType("korean") },
    { id: "japanese", label: "日本发行", list: byType("japanese") },
    { id: "unit", label: "小分队", list: byType("unit") },
    { id: "digital-single", label: "数字单曲", list: byType("digital-single") },
  ].filter((g) => g.list.length > 0);
  const other = albumsByDate.filter((a) => !["korean", "japanese", "unit", "digital-single"].includes(a.type || ""));
  if (other.length > 0) groups.push({ id: "other", label: "其他", list: other });

  const sections: VarietySection[] = [
    { id: "all-albums", label: "全部专辑", count: albumsByDate.length },
    ...groups.map((g) => ({ id: g.id, label: g.label, count: g.list.length })),
  ];

  return (
    <div className="mx-auto max-w-[92rem] px-4 py-12 sm:px-6">
      <SectionHead title="全部专辑" en="Albums" sub="48 张 · 2015–2026" />
      <div className="lg:flex lg:gap-8">
        <VarietyNav sections={sections} ariaLabel="音乐板块" />
        <div className="min-w-0 flex-1">
          <div id="all-albums" className="scroll-mt-32 lg:scroll-mt-24">
            <Slider auto={false} label="all albums">
              {albumsByDate.map((a) => <AlbumCard key={a.id} album={a} />)}
            </Slider>
          </div>
          {groups.map((g) => (
            <section key={g.label} id={g.id} className="mt-14 scroll-mt-32 lg:scroll-mt-24">
              <h2 className="mb-4 text-xl font-bold">{g.label} · {g.list.length} 张</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {g.list.map((a) => (
                  <AlbumCard key={a.id} album={a} wide />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
