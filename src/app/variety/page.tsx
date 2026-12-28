import { insideSeventeen, svtRecord, variety, varietyAppearances, type Variety } from "@/lib/site";
import { SectionHead } from "@/components/Cards";
import VarietyBrowser from "@/components/VarietyBrowser";

export const metadata = { title: "Variety 综艺 — SEVENTEEN ARCHIVE" };

/**
 * Variety page (site owner's spec, 2026-12-24, revised same day after
 * seeing the live version): YouTube-home style, seven filter chips
 * （全部 / GOING SEVENTEEN / 团体综艺 / 成员自制 / 外部出演 / 幕后花絮 /
 * SVT Record).
 *
 * Curation rules from her feedback ("团体综艺太乱，里面还有
 * GOING SEVENTEEN；这一部分只保留 NANA TOUR、十三少年漂流记、
 * NANA民宿这一类全员参加的综艺"):
 * - GOING: every GOING episode incl. TTT / 黑手党 / specials (back to
 *   the pre-redesign scope, ~371) plus GOING-titled teasers that the
 *   Bilibili upload rows had filed under "group".
 * - 团体综艺： ONLY dedicated full-group shows — 十三少年漂流记 /
 *   美好的一天 (+ Japan), NANA TOUR, NANA民宿， IN THE SOOP,
 *   SVT Club, SEVENTEEN PROJECT. The last two have no episode cards
 *   in variety.json, so they come in as appearance list rows
 *   (see VarietyBrowser). Full-group guest spots stay in 外部出演.
 * - 成员自制： member series; [INSIDE SEVENTEEN] cards move out to
 *   the new 幕后花絮 section (514 official YouTube videos, embedded
 *   player pages /variety/inside/[id]/). Member-series episodes the
 *   Bilibili rows had filed under "group" (SNAPSHOOT, SVT Record…)
 *   move here (except SVT Record, which got its own section in
 *   v35); music-promo uploads (trailers, track samplers,
 *   covers, highlight medleys…) are not variety and leave the page
 *   (data untouched in variety.json / the master table).
 * - 外部出演： appearances minus the 6 already represented as
 *   团体综艺 cards (inVarietySheet) so nothing shows twice. Display
 *   (2026-12-28): entries with an official YouTube link are image
 *   cards with the YouTube thumbnail cover; entries without an
 *   official link are list rows without covers （链接待补）, as are
 *   团体综艺 shows whose only links were fan uploads.
 * Data categories in variety.json are NOT rewritten — this mapping
 * lives on the variety page only, homepage rails are unchanged.
 */

const GROUP_SHOW = /NANA TOUR|IN THE SOOP|One Fine Day|SVT Club/i;
const MEMBER_SERIES =
  /SNAPSHOOT|DINOLOGY|SVT Record|BOO Right Back|Dang9chillae5|HOSHI TAMTAM|DK TIME|TEA 8|吉RECORDS/i;
const INSIDE = /INSIDE SEVENTEEN/i;
const SVT_RECORD = /SVT Record/i;

function curate(v: Variety): Variety | null {
  const title = v.title || "";
  if (INSIDE.test(title)) return null; // now in 幕后花絮 (inside_seventeen.json)
  if (SVT_RECORD.test(title)) return null; // now in SVT Record (svt_record.json, v35)
  if (v.category === "going") return v; // incl. TTT / 黑手党 / specials
  if (v.category === "group") {
    if (GROUP_SHOW.test(title)) return v;
    if (/GOING/i.test(title)) return { ...v, category: "going" };
    if (MEMBER_SERIES.test(title)) return { ...v, category: "member" };
    return null; // music-promo uploads, not variety
  }
  return v; // member self-made
}

export default function VarietyPage() {
  const cards = variety.map(curate).filter((v): v is Variety => v !== null);
  const going = cards.filter((v) => v.category === "going").length;
  const appearances = varietyAppearances.filter((a) => !a.inVarietySheet);

  return (
    <div className="mx-auto max-w-[92rem] px-4 py-12 sm:px-6">
      <SectionHead
        title="Variety"
        en="综艺"
        sub={`${cards.length + appearances.length + insideSeventeen.length + svtRecord.length} 条 · GOING ${going} 期 · 外部出演 ${appearances.length} 条 · 幕后花絮 ${insideSeventeen.length} 条 · SVT Record ${svtRecord.length} 条`}
      />
      <VarietyBrowser cards={cards} appearances={appearances} inside={insideSeventeen} record={svtRecord} />
    </div>
  );
}
