import { caratland } from "@/lib/site";
import Img from "@/components/Img";
import { PlatformButtons, SectionHead } from "@/components/Cards";

export const metadata = { title: "Carat Land 克拉岛 — SEVENTEEN ARCHIVE" };

export default function CaratLandPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHead title="Carat Land" en="克拉岛" sub="10 届 · 2017–2026" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {caratland.map((c) => (
          <article key={c.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <Img src={c.cover} alt={`${c.editionLabel} CARAT LAND`} className="w-full h-auto" />
            <div className="p-5">
              <p className="text-xs font-semibold text-serenity">{c.editionLabel} · {c.year}</p>
              <h2 className="mt-1 text-xl font-bold">{c.name}</h2>
              <p className="mt-2 text-sm text-muted">
                {c.dates || ""} · {c.city || ""} · {c.venue || ""}
              </p>
              <p className="mt-1 text-sm text-muted">{c.format || ""} · {c.members || ""}</p>
              {c.setlist && c.setlist.length > 0 && (
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-semibold">歌单 · {c.setlist.length} 首</summary>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
                    {c.setlist.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                </details>
              )}
              <div className="mt-4">
                <PlatformButtons youtube={c.youtube} bilibili={c.bilibili} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
