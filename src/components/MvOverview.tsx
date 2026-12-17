import Link from "next/link";
import { albumById, mvCover, mvFeed } from "@/lib/site";
import { mvSlug } from "@/lib/mv";
import Img from "./Img";

/**
 * MV overview grid (like the Albums page): one card per MV — cover, title,
 * album / unit, playlist order. Hover zooms the cover; click opens the
 * standalone player page /videos/mv/[id]/.
 */
export default function MvOverview() {
  return (
    <div id="mv-overview">
      <p className="mb-6 text-center text-sm text-muted">
        {mvFeed.length} 支 · 点击卡片进入站内播放
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {mvFeed.map((v) => {
          const album = v.albumId ? albumById(v.albumId) : undefined;
          return (
            <Link
              key={mvSlug(v)}
              href={`/videos/mv/${mvSlug(v)}/`}
              className="group overflow-hidden rounded-2xl bg-white text-left shadow-sm transition hover:shadow-md"
            >
              <div className="overflow-hidden">
                <Img
                  src={mvCover(v)}
                  alt={v.title}
                  className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <p className="line-clamp-1 font-semibold">{v.title}</p>
                <p className="mt-0.5 truncate text-xs text-muted">
                  {v.playlistOrder ? `官方歌单第 ${v.playlistOrder} 支` : "歌单外"}
                  {album ? ` · ${album.title}` : ""}
                  {v.date ? ` · ${v.date}` : ""}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
