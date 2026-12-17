import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  albumsByDate, asset, caratland, concertStats, members, merch, miniteen,
  unitLive, units, variety, videos, mvFeed,
} from "@/lib/site";
import Slider from "@/components/Slider";
import Img from "@/components/Img";
import { UnitCardBackdrop } from "@/components/UnitBackdrop";
import { AlbumCard, MemberRows, SectionHead, VarietyCard, VideoCard, MerchCard } from "@/components/Cards";

/**
 * Home: full-screen vertical scroll-snap (one section per screen).
 * The root is its own scroll container (viewport height minus the fixed
 * h-16 nav, which main's pt-16 already offsets), snap-y + snap-proximity
 * so a section never gets stuck half-visible; sections taller than one
 * screen (e.g. Members with all 13 cards) grow naturally and snap to
 * their top, then scroll through normally. Every non-hero section is
 * flex-col justify-center so short content (e.g. Teams) sits vertically
 * centred with balanced whitespace instead of hugging the top. Inner
 * horizontal Sliders are
 * untouched and keep their own x-axis scrolling.
 */
export default function Home() {
  const going = variety.filter((v) => v.category === "going");
  const goingYears = [...new Set(going.map((g) => (g.date || "").slice(0, 4)))].sort().reverse().slice(0, 3);
  const stages = videos.filter((v) => v.type === "stage").slice(0, 12);
  // Same caliber as the concerts page: complete tour itinerary from
  // concerts.json (cancelled shows excluded), standalone/online shows,
  // plus sub-unit concerts (Fan Parties excluded).
  const { tours, tourCount, tourShows, otherShows } = concertStats();
  const unitShowCount = unitLive.filter((s) => s.kind !== "Fan Party").length;
  const homeMerch = merch.slice(0, 12);

  return (
    <div data-main-scroller className="-mt-16 h-[100svh] w-full max-w-full snap-y snap-proximity overflow-x-hidden overflow-y-auto">
      {/* Hero: SPILL THE FEELS sea image only — no big text, no copy, no buttons.
          Fills the first snap screen and extends under the transparent nav
          (-mt-16 cancels main's pt-16); crop from the top only so the bottom
          text stays whole. data-nav-theme="dark" makes the nav text white.
          Mobile portrait: the 2500x1837 landscape image would lose the
          members at both edges under object-cover, so below sm it is shown
          whole (object-contain, full width) centred in the screen, with the
          letterbox filled by a sea-to-sand gradient sampled from the image
          edges (deeper teal at the very top keeps the white nav readable).
          sm and up keep the exact desktop cover/bottom-aligned behaviour. */}
      <section
        id="hero"
        data-nav-theme="dark"
        className="relative h-full w-full snap-start overflow-hidden bg-[linear-gradient(180deg,#5E8B96_0%,#8FAEB4_30%,#A99681_72%,#9C8770_100%)] sm:bg-none sm:bg-[#71A5B2]"
      >
        <img
          src={asset("/images/hero-sea.jpg")}
          alt="SEVENTEEN — SPILL THE FEELS"
          className="absolute inset-0 h-full w-full object-contain sm:object-cover sm:object-[50%_100%]"
        />
      </section>

      {/* Teams */}
      <section className="mx-auto flex min-h-full w-full min-w-0 max-w-7xl snap-start flex-col justify-center px-4 py-12 sm:px-6 sm:py-20">
        <SectionHead title="Teams" en="分队" sub="3 个固定分队 · 13 人" />
        <div className="grid gap-4 sm:grid-cols-3">
          {units.filter((u) => u.type === "fixed").map((u) => {
            const team = (u.memberIds || [])
              .map((id) => members.find((m) => m.id === id))
              .filter(Boolean) as typeof members;
            return (
              <Link
                key={u.id}
                href={`/units/${u.id}/`}
                className="relative flex min-h-[180px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-serenityCard p-6 sm:p-10 text-center shadow-sm transition hover:shadow-md sm:min-h-[320px] sm:p-12"
              >
                {/* Card background = detail-page backdrop: member photos in
                    equal strips at 40% opacity under a light wash. */}
                <UnitCardBackdrop members={team} />
                <span className="relative z-10 flex flex-col items-center">
                  <h3 className="text-3xl font-bold">{u.name}</h3>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {team.map((m) => m.name).join(" · ")}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-serenity">
                    查看 <ArrowRight size={14} />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Albums — all 48, newest first; auto-slide OFF (it once swallowed clicks) */}
      <section className="flex min-h-full w-full min-w-0 snap-start flex-col justify-center overflow-hidden bg-white py-12 sm:py-20">
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6">
          <SectionHead title="全部专辑" en="Albums" sub="48 张 · 2015–2026" />
          <Slider auto={false} label="all albums">
            {albumsByDate.map((a) => <AlbumCard key={a.id} album={a} />)}
          </Slider>
          <div className="mt-6 text-center">
            <Link href="/music/" className="text-sm font-semibold text-serenity">
              查看全部专辑 →
            </Link>
          </div>
        </div>
      </section>

      {/* Members — all 13; section grows past one screen if needed, snaps to its top */}
      <section className="mx-auto flex min-h-full w-full min-w-0 max-w-7xl snap-start flex-col justify-center px-4 py-12 sm:px-6 sm:py-20">
        <SectionHead title="Members" en="成员" sub="13 人" />
        <MemberRows members={members} />
        <div className="mt-6 text-center">
          <Link href="/members/" className="text-sm font-semibold text-serenity">查看全部成员 →</Link>
        </div>
      </section>

      {/* MV preview */}
      <section className="flex min-h-full w-full min-w-0 snap-start flex-col justify-center overflow-hidden bg-white py-12 sm:py-20">
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6">
          <SectionHead title="Music Video" en="MV" sub={`${mvFeed.length} 支`} />
          <Slider label="mv preview">
            {mvFeed.slice(0, 12).map((v) => <VideoCard key={v.id} video={v} />)}
          </Slider>
          <div className="mt-6 text-center">
            <Link href="/videos/" className="text-sm font-semibold text-serenity">进入 MV 总览 →</Link>
          </div>
        </div>
      </section>

      {/* GOING */}
      <section className="mx-auto flex min-h-full w-full min-w-0 max-w-7xl snap-start flex-col justify-center px-4 py-12 sm:px-6 sm:py-20">
        <SectionHead title="GOING SEVENTEEN" en="综艺" sub={`${going.length} 期 · 2017–2026`} />
        {goingYears.map((y) => (
          <div key={y} className="mb-8">
            <h3 className="mb-4 text-lg font-bold">{y}</h3>
            <Slider label={`going ${y}`}>
              {going.filter((g) => (g.date || "").startsWith(y)).map((g) => (
                <VarietyCard key={g.id} item={g} />
              ))}
            </Slider>
          </div>
        ))}
        <div className="text-center">
          <Link href="/variety/" className="text-sm font-semibold text-serenity">查看全部综艺 →</Link>
        </div>
      </section>

      {/* MINITEEN */}
      <section className="flex min-h-full w-full min-w-0 snap-start flex-col justify-center overflow-hidden bg-white py-12 sm:py-20">
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6">
          <SectionHead title="MINITEEN" sub="13 个角色" />
          <Link href="/miniteen/" className="block overflow-hidden rounded-2xl">
            <img src={asset("/images/miniteen-group.png")} alt="MINITEEN — 13 characters" className="w-full object-cover" />
          </Link>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {miniteen.map((m) => (
              <span key={m.id} className="rounded-full bg-serenityCard px-3 py-1 text-xs font-semibold">
                {m.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Concerts + Carat Land, two columns */}
      <section className="mx-auto flex min-h-full w-full min-w-0 max-w-7xl snap-start flex-col justify-center px-4 py-12 sm:px-6 sm:py-20">
        <SectionHead title="演唱会与克拉岛" en="Concert & Carat Land" />
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/concerts/" className="flex min-h-[190px] flex-col items-start justify-center rounded-2xl bg-serenityCard p-6 sm:p-10 sm:min-h-[280px]">
            <h3 className="text-2xl font-bold">Concert 演唱会</h3>
            <p className="mt-2 text-sm text-muted">{tourCount} 个巡演 · {tourShows} 场 · 独立/线上 {otherShows} 场 · 小分队演唱会 {unitShowCount} 场</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {tours.map((t) => t.label).join(" · ")}
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-serenity">
              按巡演浏览 <ArrowRight size={14} />
            </span>
          </Link>
          <Link href="/caratland/" className="flex min-h-[190px] flex-col items-start justify-center rounded-2xl bg-roseBg p-6 sm:p-10 sm:min-h-[280px]">
            <h3 className="text-2xl font-bold">Carat Land 克拉岛</h3>
            <p className="mt-2 text-sm text-muted">10 届 · 2017–2026</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {caratland.map((c) => c.editionLabel).join(" · ")}
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-serenity">
              一届一张卡 <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </section>

      {/* Merch */}
      <section className="flex min-h-full w-full min-w-0 snap-start flex-col justify-center overflow-hidden bg-white py-12 sm:py-20">
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6">
          <SectionHead title="Merch" en="周边" sub={`${merch.length} 件`} />
          <Slider label="merch">
            {homeMerch.map((m) => <MerchCard key={m.id} item={m} />)}
          </Slider>
          <div className="mt-6 text-center">
            <Link href="/merch/" className="text-sm font-semibold text-serenity">查看全部周边 →</Link>
          </div>
        </div>
      </section>

      {/* Stages */}
      <section className="mx-auto flex min-h-full w-full min-w-0 max-w-7xl snap-start flex-col justify-center px-4 py-12 sm:px-6 sm:py-20">
        <SectionHead title="Music Show Stages" en="打歌舞台" />
        <Slider label="stages">
          {stages.map((v) => <VideoCard key={v.id} video={v} />)}
        </Slider>
        <div className="mt-6 text-center">
          <Link href="/videos/" className="text-sm font-semibold text-serenity">查看全部舞台 →</Link>
        </div>
      </section>
    </div>
  );
}
