import { gallery } from "@/lib/site";
import GalleryGrid from "@/components/GalleryGrid";
import { SectionHead } from "@/components/Cards";

export const metadata = { title: "Gallery 图库 — SEVENTEEN ARCHIVE" };

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHead title="Gallery" en="官方图库 · PLEDIS" sub={`${gallery.length} 张`} />
      <GalleryGrid />
    </div>
  );
}
