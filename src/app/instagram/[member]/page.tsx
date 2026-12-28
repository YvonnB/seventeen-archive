import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Play, Layers, Pin, Image as ImageIcon, ArrowUpRight } from "lucide-react";
import { instagramAccounts, instagramById } from "@/lib/site";
import Img from "@/components/Img";

export function generateStaticParams() {
  return instagramAccounts.map((a) => ({ member: a.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ member: string }> }) {
  const { member } = await params;
  const account = instagramById(member);
  return { title: account ? `${account.name} @${account.handle} — Instagram — SEVENTEEN ARCHIVE` : "Instagram — SEVENTEEN ARCHIVE" };
}

const TYPE_LABEL: Record<string, string> = {
  photo: "图片",
  carousel: "轮播",
  reel: "Reel",
};

/**
 * IG-style profile page: round avatar, handle, stats, bio, link out to
 * Instagram, then the latest 12 posts (scraped 2026-12-28) as plain
 * link cards — no thumbnail covers, per Olivia's call on 2026-12-28.
 * Each card shows the post type and opens the original on Instagram.
 */
export default async function InstagramMemberPage({ params }: { params: Promise<{ member: string }> }) {
  const { member } = await params;
  const account = instagramById(member);
  if (!account) notFound();

  const others = instagramAccounts.filter((a) => a.id !== account.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link href="/instagram/" className="text-sm font-medium text-muted hover:opacity-70">
        ← Instagram 全部账号
      </Link>

      <div className="mt-6 flex items-center gap-4 sm:gap-8">
        <Img
          src={account.profile.avatar || account.image}
          alt={account.name}
          className="h-20 w-20 shrink-0 rounded-full object-cover object-top ring-2 ring-rose sm:h-28 sm:w-28"
        />
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold sm:text-2xl">@{account.handle}</h1>
          <p className="mt-1 text-sm text-muted">
            {account.profile.displayName || account.name}
            {account.type === "official" ? " · 官方账号" : ` · ${account.name}`}
          </p>
          {account.profile.followers != null && (
            <p className="mt-1 text-sm text-muted">
              {account.profile.postsCount != null && <>{account.profile.postsCount.toLocaleString()} 帖子 · </>}
              {account.profile.followers} 粉丝
              {account.profile.following != null && <> · 关注 {account.profile.following}</>}
              {account.fetchedAt ? `（${account.fetchedAt} 抓取）` : ""}
            </p>
          )}
          {account.profile.bio && <p className="mt-2 text-sm">{account.profile.bio}</p>}
          <a
            href={account.url}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#4E6FA8] px-4 py-1.5 text-sm font-semibold text-white transition hover:opacity-85"
          >
            去 Instagram 看主页 <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-[#D2D2D7] pt-6">
        {account.posts.length > 0 ? (
          <>
            <p className="mb-3 text-sm text-muted">
              最近 {account.posts.length} 条帖子{account.fetchedAt ? `（${account.fetchedAt} 抓取）` : ""}，点卡片去 Instagram 看原帖。
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
              {account.posts.map((post, i) => (
                <a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between gap-6 rounded-2xl bg-serenityCard p-4 transition hover:opacity-80"
                  title={post.caption || `@${account.handle} Instagram 帖子`}
                >
                  <span className="flex items-center justify-between text-[#4E6FA8]">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                      {post.type === "reel" ? (
                        <Play size={16} fill="currentColor" />
                      ) : post.type === "carousel" ? (
                        <Layers size={15} />
                      ) : (
                        <ImageIcon size={15} />
                      )}
                      {TYPE_LABEL[post.type || "photo"]}
                      {post.pinned && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#4E6FA8] px-2 py-0.5 text-[11px] font-semibold text-white">
                          <Pin size={11} fill="currentColor" /> 置顶
                        </span>
                      )}
                    </span>
                    <span className="text-xs text-muted">{i + 1}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold">
                    在 Instagram 打开
                    <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </>
        ) : (
          <p className="py-10 text-center text-sm text-muted">
            帖子同步中，点上方按钮去 ins 看 @{account.handle} 的最新帖子。
          </p>
        )}
      </div>

      <div className="mt-10">
        <h2 className="text-sm font-semibold text-muted">其他账号</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {others.map((a) => (
            <Link
              key={a.id}
              href={`/instagram/${a.id}/`}
              className="rounded-full bg-serenityCard px-4 py-1.5 text-sm font-semibold transition hover:opacity-75"
            >
              {a.type === "official" ? "官方" : a.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
