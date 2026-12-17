import { videos, mvFeed } from "@/lib/site";
import MvOverview from "@/components/MvOverview";
import Slider from "@/components/Slider";
import { SectionHead, VideoCard } from "@/components/Cards";
import VarietyNav, { type VarietySection } from "@/components/VarietyNav";

export const metadata = { title: "Videos 视频 — SEVENTEEN ARCHIVE" };

/**
 * Videos page with a section nav (site owner's spec, 2026-12-14), same
 * pattern as the Variety page: left sidebar on desktop / pinned tag
 * bar on mobile; clicking smooth-scrolls, current section highlighted.
 * Sections: Music Video overview grid, then Music Show Stages grouped
 * by program (sub-items, like GOING years on the Variety page).
 * MV cards still click through to /videos/mv/[id]/ player pages.
 */
export default function VideosPage() {
  const stages = videos.filter((v) => v.type === "stage");
  const programs = [...new Set(stages.map((s) => s.program || "其他"))];

  const sections: VarietySection[] = [
    { id: "mv", label: "Music Video", count: mvFeed.length },
    { id: "stages", label: "打歌舞台", count: stages.length },
    ...programs.map((p, i) => ({
      id: `stage-program-${i}`,
      label: p,
      count: stages.filter((s) => (s.program || "其他") === p).length,
      level: 1 as const,
    })),
  ];

  return (
    <div className="mx-auto max-w-[92rem] px-4 py-12 sm:px-6">
      <div className="lg:flex lg:gap-8">
        <VarietyNav sections={sections} ariaLabel="视频板块" />
        <div className="min-w-0 flex-1">
          <div id="mv" className="scroll-mt-32 lg:scroll-mt-24">
            <SectionHead title="Music Video" en="MV" sub="站内播放" />
            <MvOverview />
          </div>
          <div id="stages" className="mt-16 scroll-mt-32 lg:scroll-mt-24">
            <SectionHead title="Music Show Stages" en="打歌舞台" sub={`${stages.length} 个舞台`} />
            {programs.map((p, i) => {
              const list = stages.filter((s) => (s.program || "其他") === p);
              return (
                <div key={p} id={`stage-program-${i}`} className="mb-10 scroll-mt-32 lg:scroll-mt-24">
                  <h3 className="mb-4 text-lg font-bold">{p} · {list.length}</h3>
                  <Slider label={`stage ${p}`}>
                    {list.map((v) => <VideoCard key={v.id} video={v} />)}
                  </Slider>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
