import { SectionHead } from "@/components/Cards";

export const metadata = { title: "About 关于 — SEVENTEEN ARCHIVE" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <SectionHead title="About" en="关于本站" />
      <div className="space-y-4 leading-relaxed">
        <p>
          SEVENTEEN ARCHIVE 是一个非商业粉丝档案站，整理 SEVENTEEN
          的成员、小分队、音乐、MV、打歌舞台、演唱会、综艺、图库、MINITEEN
          与周边资料，结构为「整体 → 小分队 → 个人」。
        </p>
        <p>
          数据来源为内容总表（Excel），经转换脚本生成 JSON 后进入本站；
          改表后重新转换、重新构建即可更新，页面不手写第二份数据。
        </p>
        <p>
          本站所有图片、音乐与视频的版权归 PLEDIS Entertainment 及
          SEVENTEEN 所有；外部链接均为官方或平台原链，仅作资料整理与分享，
          不用于任何商业用途。
        </p>
        <p className="text-sm text-muted">
          SEVENTEEN (세븐틴) · PLEDIS Entertainment · HYBE
        </p>
      </div>
    </div>
  );
}
