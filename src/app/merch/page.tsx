import { merch } from "@/lib/site";
import { MerchCard, SectionHead } from "@/components/Cards";
import Slider from "@/components/Slider";

export const metadata = { title: "Merch 周边 — SEVENTEEN ARCHIVE" };

export default function MerchPage() {
  const cats = [...new Set(merch.map((m) => m.category || "其他"))];
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHead title="Merch" en="周边" sub={`${merch.length} 件 · Weverse Shop`} />
      {cats.map((c) => {
        const list = merch.filter((m) => (m.category || "其他") === c);
        return (
          <div key={c} className="mb-10">
            <h2 className="mb-4 text-xl font-bold">{c} · {list.length} 件</h2>
            <Slider label={c}>
              {list.map((m) => <MerchCard key={m.id} item={m} />)}
            </Slider>
          </div>
        );
      })}
    </div>
  );
}
