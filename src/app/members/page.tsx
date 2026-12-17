import { members } from "@/lib/site";
import { MemberRows, SectionHead } from "@/components/Cards";

export const metadata = { title: "Members 成员 — SEVENTEEN ARCHIVE" };

export default function MembersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHead title="Members" en="成员" sub="13 人" />
      <MemberRows members={members} />
    </div>
  );
}
