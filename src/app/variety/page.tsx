import { variety } from "@/lib/site";
import Slider from "@/components/Slider";
import { SectionHead, VarietyCard } from "@/components/Cards";
import VarietyNav, { type VarietySection } from "@/components/VarietyNav";

export const metadata = { title: "Variety 综艺 — SEVENTEEN ARCHIVE" };

/**
 * Variety page with a section nav (site owner's spec, 2026-12-11):
 * left sidebar on desktop / pinned tag bar on mobile listing GOING
 * SEVENTEEN by year, TTT, 黑手党， 团体综艺 and 成员自制综艺； clicking
 * smooth-scrolls to the section, the current one is highlighted.
 * Cards click through to the enlarged player page /variety/[id]/.
 */
export default function VarietyPage() {
  const going = variety.filter((v) => v.category === "going");
  const group = variety.filter((v) => v.category === "group");
  const member = variety.filter((v) => v.category === "member");
  const years = [...new Set(going.map((g) => (g.date || "").slice(0, 4)))].sort().reverse();
  const ttt = variety.filter((v) => v.title.includes("TTT"));
  const mafia = variety.filter(
    (v) => v.title.toUpperCase().includes("MAFIA") || v.title.includes("黑手党") || v.title.includes("마피아")
  );
  const byMember = [...new Set(member.map((m) => (m.title.split(" - ")[0] || "其他")))];

  const sections: VarietySection[] = [
    { id: "going", label: "GOING SEVENTEEN", count: going.length },
    ...years.map((y) => ({
      id: `going-${y}`,
      label: y,
      count: going.filter((g) => (g.date || "").startsWith(y)).length,
      level: 1 as const,
    })),
    ...(ttt.length ? [{ id: "ttt", label: "TTT 系列", count: ttt.length }] : []),
    ...(mafia.length ? [{ id: "mafia", label: "黑手党系列", count: mafia.length }] : []),
    { id: "group", label: "团体综艺", count: group.length },
    { id: "member", label: "成员自制综艺", count: member.length },
  ];

  const series = (id: string, name: string, list: typeof variety) =>
    list.length > 0 ? (
      <div key={id} id={id} className="mb-10 scroll-mt-32 lg:scroll-mt-24">
        <h3 className="mb-4 text-lg font-bold">{name} · {list.length}</h3>
        <Slider label={name}>
          {list.map((v) => <VarietyCard key={v.id + v.title} item={v} />)}
        </Slider>
      </div>
    ) : null;

  return (
    <div className="mx-auto max-w-[92rem] px-4 py-12 sm:px-6">
      <SectionHead title="Variety" en="综艺" sub={`${variety.length} 条 · GOING ${going.length} 期`} />
      <div className="lg:flex lg:gap-8">
        <VarietyNav sections={sections} />
        <div className="min-w-0 flex-1">
          <h2 id="going" className="mb-4 scroll-mt-32 text-2xl font-bold lg:scroll-mt-24">
            GOING SEVENTEEN
          </h2>
          {years.map((y) => (
            <div key={y} id={`going-${y}`} className="mb-10 scroll-mt-32 lg:scroll-mt-24">
              <h3 className="mb-4 text-lg font-bold">{y}</h3>
              <Slider label={`going ${y}`}>
                {going.filter((g) => (g.date || "").startsWith(y)).map((g) => (
                  <VarietyCard key={g.id + g.title} item={g} />
                ))}
              </Slider>
            </div>
          ))}
          {series("ttt", "TTT 系列", ttt)}
          {series("mafia", "黑手党系列", mafia)}
          {series("group", "团体综艺", group)}
          <h2 id="member" className="mb-4 mt-12 scroll-mt-32 text-2xl font-bold lg:scroll-mt-24">
            成员自制综艺
          </h2>
          {byMember.map((name) => {
            const list = member.filter((m) => (m.title.split(" - ")[0] || "其他") === name);
            return series(`member-${name}`, name, list);
          })}
        </div>
      </div>
    </div>
  );
}
