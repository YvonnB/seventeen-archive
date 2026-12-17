import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "SEVENTEEN ARCHIVE",
  description:
    "SEVENTEEN fan archive: members, units, music, videos, variety, gallery, MINITEEN, merch, concerts and CARAT LAND. Non-commercial fan archive.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        {/* Album-detail display fonts (see src/data/album_themes.json).
            Loaded via Google Fonts with display=swap; if unreachable the
            fallback stacks in globals.css (.font-album-*) take over. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;900&family=Bebas+Neue&family=Caveat:wght@600;700&family=Pirata+One&family=Playfair+Display:wght@500;700&family=Quicksand:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <Nav />
        <main className="min-h-screen pt-16">{children}</main>
        <footer className="border-t border-ink/10 bg-white px-4 py-10 text-center text-sm text-muted">
          <p className="font-semibold tracking-[0.2em] text-ink">SEVENTEEN ARCHIVE</p>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed">
            非商业粉丝档案站 · Non-commercial fan archive. 本站内容版权归 PLEDIS
            Entertainment 及 SEVENTEEN 所有；图片与视频链接均为官方或平台原链，
            仅作资料整理与分享，不用于任何商业用途。
          </p>
          <p className="mt-3 text-xs">© PLEDIS Entertainment · SEVENTEEN (세븐틴)</p>
        </footer>
      </body>
    </html>
  );
}
