import Link from "next/link";
import { members, units } from "@/lib/site";
import { SectionHead } from "@/components/Cards";
import { UnitCardBackdrop } from "@/components/UnitBackdrop";

export const metadata = { title: "Units 小分队 — SEVENTEEN ARCHIVE" };

export default function UnitsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHead title="Units" en="小分队" sub={`${units.length} 个组合`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {units.map((u) => {
          const team = (u.memberIds || [])
            .map((id) => members.find((m) => m.id === id))
            .filter(Boolean) as typeof members;
          return (
            <Link
              key={u.id}
              href={`/units/${u.id}/`}
              className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              {/* Card background = detail-page backdrop: member photos in
                  equal strips at 40% opacity under a light wash. */}
              <UnitCardBackdrop members={team} />
              <span className="relative z-10 block">
                <p className="text-xs font-semibold text-serenity">{u.type === "fixed" ? "固定分队" : "特别小分队"}</p>
                <h2 className="mt-1 text-2xl font-bold">{u.name}</h2>
                {u.nameFull && <p className="mt-1 text-sm text-muted">{u.nameFull}</p>}
                <p className="mt-3 text-sm text-muted">
                  {team.map((m) => m.name).join(" · ")}
                </p>
                {u.debutDate && <p className="mt-2 text-xs text-muted">出道 {u.debutDate}</p>}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
