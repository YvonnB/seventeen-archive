import { notFound } from "next/navigation";
import { variety } from "@/lib/site";
import { varietyBySlug, varietySlug } from "@/lib/variety";
import VarietyPlayer from "@/components/VarietyPlayer";

export function generateStaticParams() {
  return variety.map((v) => ({ id: varietySlug(v) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = varietyBySlug(id);
  return {
    title: found ? `${found.title} — Variety 综艺 — SEVENTEEN ARCHIVE` : "Variety 综艺 — SEVENTEEN ARCHIVE",
  };
}

export default async function VarietyPlayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = varietyBySlug(id);
  if (!found) notFound();
  return <VarietyPlayer item={found} />;
}
