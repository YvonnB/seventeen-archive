import Link from "next/link";
import { instagramAccounts } from "@/lib/site";
import Img from "@/components/Img";
import { SectionHead } from "@/components/Cards";

export const metadata = { title: "Instagram — SEVENTEEN ARCHIVE" };

/**
 * Instagram section (2026-12-28, A+B): account wall first — official
 * account as a wide card on top, then the 13 members — and each card
 * opens /instagram/[member]/, an IG-style profile + post wall.
 * Handles verified 2026-12-28 (work/instagram_accounts.md). Post data
 * is filled in only once the user's Instagram connection works; until
 * then the detail pages say so honestly instead of showing fake posts.
 */
export default function InstagramPage() {
  const official = instagramAccounts.find((a) => a.type === "official");
  const members = instagramAccounts.filter((a) => a.type === "member");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHead title="Instagram" en="官方与成员账号" sub="官方号 + 13 位成员 · 点开看帖子墙" />

      {official && (
        <Link href={`/instagram/${official.id}/`} className="group mb-6 block">
          <div className="flex items-center gap-4 overflow-hidden rounded-2xl bg-white p-4 shadow-sm transition group-hover:shadow-md sm:gap-6 sm:p-6">
            <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <span aria-hidden className="block h-3 w-3 rotate-45 bg-serenity sm:h-3.5 sm:w-3.5" />
              <span className="font-serif text-xl font-bold tracking-[0.18em] text-ink sm:text-3xl">
                SEVENTEEN
              </span>
            </div>
            <div className="min-w-0 border-l border-ink/10 pl-4 sm:pl-6">
              <p className="text-base font-bold sm:text-lg">SEVENTEEN 官方</p>
              <p className="mt-0.5 truncate text-sm text-muted">@{official.handle}</p>
            </div>
            <span aria-hidden className="ml-auto shrink-0 text-muted transition group-hover:translate-x-0.5">→</span>
          </div>
        </Link>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {members.map((a) => (
          <Link key={a.id} href={`/instagram/${a.id}/`} className="group block">
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition group-hover:shadow-md">
              <Img
                src={a.image}
                alt={a.name}
                className="aspect-[4/5] w-full object-cover object-[50%_18%]"
              />
              <div className="p-3 text-center">
                <p className="font-semibold">{a.name}</p>
                <p className="mt-0.5 truncate text-xs text-muted">@{a.handle}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
