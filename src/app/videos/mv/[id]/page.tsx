import { notFound } from "next/navigation";
import { mvFeed } from "@/lib/site";
import { mvBySlug, mvSlug } from "@/lib/mv";
import MvPlayer from "@/components/MvPlayer";

export function generateStaticParams() {
  return mvFeed.map((v) => ({ id: mvSlug(v) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = mvBySlug(id);
  return {
    title: found ? `${found.video.title} — MV — SEVENTEEN ARCHIVE` : "MV — SEVENTEEN ARCHIVE",
  };
}

export default async function MvPlayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = mvBySlug(id);
  if (!found) notFound();
  return <MvPlayer video={found.video} index={found.index} />;
}
