import { notFound } from "next/navigation";
import { insideSeventeen, type Variety } from "@/lib/site";
import VarietyPlayer from "@/components/VarietyPlayer";

/**
 * 幕后花絮 player (site owner's spec, 2026-12-24): [INSIDE SEVENTEEN]
 * videos embedded in-site, same enlarged player as /variety/[id]/ —
 * click the cover to load the YouTube embed, nothing autoplays.
 * Route id is the YouTube video id. Upload dates are approximate
 * (master table v34), so only year-month is shown, labelled 近似.
 */

function toVariety(id: string): Variety | undefined {
  const item = insideSeventeen.find((v) => v.id === id);
  if (!item) return undefined;
  return {
    id: item.id,
    title: item.title,
    category: "inside",
    date: item.date ? `${item.date.slice(0, 7)}（近似）` : "",
    youtube: item.youtube || "",
    bilibili: "",
    cover: item.cover || "",
    note: item.note || "",
    episode: item.duration ? `时长 ${item.duration}` : "",
  };
}

export function generateStaticParams() {
  return insideSeventeen.map((v) => ({ id: v.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = toVariety(id);
  return {
    title: found
      ? `${found.title} — 幕后花絮 — SEVENTEEN ARCHIVE`
      : "幕后花絮 — SEVENTEEN ARCHIVE",
  };
}

export default async function InsidePlayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = toVariety(id);
  if (!found) notFound();
  return <VarietyPlayer item={found} />;
}
