import Link from "next/link";
import { notFound } from "next/navigation";
import { members, memberById, miniteen, unitById } from "@/lib/site";
import Img from "@/components/Img";

export function generateStaticParams() {
  return members.map((m) => ({ id: m.id }));
}
export const dynamicParams = false;

export default async function MemberDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const member = memberById(id);
  if (!member) notFound();
  const units = (member.unitIds || []).map(unitById).filter(Boolean);
  const character = miniteen.find((m) => m.memberId === member.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="grid gap-8 md:grid-cols-[320px_1fr]">
        <Img
          src={member.image}
          fallback={member.imageSourceUrl}
          alt={member.name}
          className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
        />
        <div>
          <h1 className="text-4xl font-bold">{member.name}</h1>
          {member.nameFull && <p className="mt-2 text-sm text-muted">{member.nameFull}</p>}
          <dl className="mt-6 space-y-2 text-sm">
            {member.birthday && <div><dt className="inline font-semibold">生日 </dt><dd className="inline">{member.birthday}</dd></div>}
            {member.role && <div><dt className="inline font-semibold">定位 </dt><dd className="inline">{member.role}</dd></div>}
            {member.bio && <div><dt className="inline font-semibold">简介 </dt><dd className="inline">{member.bio}</dd></div>}
          </dl>
          {units.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold text-muted">所属小分队</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {units.map((u) => u && (
                  <Link key={u.id} href={`/units/${u.id}/`} className="rounded-full bg-serenityCard px-4 py-1.5 text-sm font-semibold">
                    {u.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
          {character && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold text-muted">MINITEEN 角色</h2>
              <Link href="/miniteen/" className="mt-2 inline-block rounded-full bg-serenityCard px-4 py-1.5 text-sm font-semibold">
                {character.name}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
