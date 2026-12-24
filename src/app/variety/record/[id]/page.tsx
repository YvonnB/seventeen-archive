import { notFound } from "next/navigation";
import { svtRecord, type Variety } from "@/lib/site";
import VarietyPlayer from "@/components/VarietyPlayer";

/**
 * SVT Record player (site owner's spec, 2026-12-24): [SVT Record]
 * videos embedded in-site, same enlarged player as /variety/[id]/ —
 * click the cover to load the YouTube embed, nothing autoplays.
 * Route id is the YouTube video id. Upload dates are approximate
 * (master table v35), so only year-month is shown, labelled 近似.
 */

function toVariety(id: string): Variety | undefined {
  const item = svtRecord.find((v) => v.id === id);
  if (!item) return undefined;
  return {
    id: item.id,
    title: item.title,
    category: "record",
    date: item.date ? `${item.date.slice(0, 7)}（近似）` : "",
    youtube: item.youtube || "",
    bilibili: "",
    cover: item.cover || "",
    note: item.note || "",
    episode: item.duration ? `时长 ${item.duration}` : "",
  };
}

export function generateStaticParams() {
  return svtRecord.map((v) => ({ id: v.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = toVariety(id);
  return {
    title: found
      ? `${found.title} — SVT Record — SEVENTEEN ARCHIVE`
      : "SVT Record — SEVENTEEN ARCHIVE",
  };
}

export default async function RecordPlayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = toVariety(id);
  if (!found) notFound();
  return <VarietyPlayer item={found} />;
}
