import { variety, varietyAppearances } from "@/lib/site";
import { SectionHead } from "@/components/Cards";
import VarietyBrowser from "@/components/VarietyBrowser";

export const metadata = { title: "Variety 综艺 — SEVENTEEN ARCHIVE" };

/**
 * Variety page (site owner's spec, 2026-12-24): YouTube-home style.
 * Five filter chips （全部 / GOING SEVENTEEN / 团体综艺 / 成员自制 /
 * 外部出演）, newest first, search by title/member. TTT and 黑手党 no
 * longer get their own sections — they fold into 团体综艺 here (their
 * data category stays "going", so the homepage GOING rail is unchanged).
 * External appearances （综艺出演表） render as list rows, interleaved
 * into the 全部 timeline by date. Cards still click through to the
 * enlarged player page /variety/[id]/.
 */
export default function VarietyPage() {
  const cards = variety.map((v) =>
    v.title.includes("TTT") ||
    v.title.toUpperCase().includes("MAFIA") ||
    v.title.includes("黑手党") ||
    v.title.includes("마피아")
      ? { ...v, category: "group" }
      : v
  );
  const going = cards.filter((v) => v.category === "going").length;

  return (
    <div className="mx-auto max-w-[92rem] px-4 py-12 sm:px-6">
      <SectionHead
        title="Variety"
        en="综艺"
        sub={`${cards.length + varietyAppearances.length} 条 · GOING ${going} 期 · 外部出演 ${varietyAppearances.length} 条`}
      />
      <VarietyBrowser cards={cards} appearances={varietyAppearances} />
    </div>
  );
}
