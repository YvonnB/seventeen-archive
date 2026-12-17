import { asset, miniteen, miniteenImage } from "@/lib/site";
import Img from "@/components/Img";
import { SectionHead } from "@/components/Cards";

export const metadata = { title: "MINITEEN — SEVENTEEN ARCHIVE" };

export default function MiniTeenPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHead title="MINITEEN" sub="13 个角色" />
      <img src={asset("/images/miniteen-group.png")} alt="MINITEEN — 13 characters" className="mx-auto w-full max-w-4xl rounded-2xl" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {miniteen.map((m) => (
          <article key={m.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <Img src={miniteenImage(m)} alt={m.name} className="mx-auto w-44 h-auto rounded-2xl" />
            <h2 className="mt-4 text-center text-xl font-bold">{m.name}</h2>
            <p className="mt-1 text-center text-sm text-muted">{m.member || ""}</p>
            {m.description && <p className="mt-3 text-sm leading-relaxed text-ink/80">{m.description.replace(/（来源：KProfiles，粉丝站、非官方，需官方核实）$/, "")}</p>}
            {m.debut && <p className="mt-3 text-xs text-muted">登场 {m.debut}</p>}
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-xs text-muted">
        角色资料来源：KProfiles（粉丝站、非官方，需官方核实）。
      </p>
    </div>
  );
}
