import Link from 'next/link';
import { ArrowUpRight, Heart } from 'lucide-react';
import { site } from '@/lib/data';

const explore = [
  { label: 'Members', href: '/members/' },
  { label: 'Units', href: '/units/' },
  { label: 'Discography', href: '/music/' },
  { label: 'Stages', href: '/videos/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Variety', href: '/variety/' },
  { label: 'MINITEEN', href: '/miniteen/' },
  { label: 'Merch Archive', href: '/merch/' },
  { label: 'About', href: '/about/' },
];

const official = [
  { label: 'PLEDIS Artist Profile', href: 'https://www.pledis.co.kr/en/artist/detail/seventeen/' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCfkXDY7vwkcJ8ddFGz8KusA' },
  { label: 'Bilibili', href: 'https://space.bilibili.com/692206640' },
  { label: 'Weverse', href: 'https://weverse.io/seventeen/feed' },
  { label: 'Weverse Shop', href: 'https://shop.weverse.io/en/shop/USD/artists/7' },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-[#EFEBE3]">
      <div className="overflow-hidden border-b border-line/80 py-3">
        <div className="marquee-track gap-8">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="flex shrink-0 items-center gap-8 pr-8">
              {['13 MEMBERS', 'ONE ARCHIVE', 'FOR CARATS, BY CARATS', 'SEVENTEEN · 세븐틴', 'SINCE 2015.05.26', 'MINITEEN UNIVERSE', 'ALWAYS THIRTEEN'].map((phrase) => (
                <span key={phrase} className="flex items-center gap-8">
                  <span className="mono text-[9px] text-muted">{phrase}</span>
                  <span className="h-1 w-1 rounded-full bg-rose-300" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="page-shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_0.9fr_0.9fr]">
          <div>
            <p className="mono text-[9px] text-muted">SEVENTEEN ARCHIVE · VOL. 01</p>
            <p className="display mt-5 max-w-[420px] text-[clamp(2.4rem,4vw,4.4rem)] leading-[0.9]">
              A home for every <em>era</em>, every unit, every inside joke.
            </p>
            <p className="mt-6 max-w-[360px] text-[12px] leading-[1.8] text-muted">
              An independent, non-commercial fan archive. All artwork, names and trademarks belong to PLEDIS Entertainment and the artists.
            </p>
          </div>

          <div>
            <p className="eyebrow">Explore</p>
            <ul className="mt-5 space-y-2.5">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline text-[12px] text-ink/80 hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Official sources</p>
            <ul className="mt-5 space-y-2.5">
              {official.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-[12px] text-ink/80 hover:text-ink">
                    <span className="link-underline">{item.label}</span>
                    <ArrowUpRight size={11} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Archive info</p>
            <div className="mt-5 space-y-3 text-[11px] leading-relaxed text-muted">
              <p>
                Debut <span className="text-ink">{site.debutDate}</span>
                <br />
                Fandom <span className="text-ink">CARAT · 캐럿</span>
                <br />
                Colour <span className="text-ink">Rose Quartz &amp; Serenity</span>
              </p>
              <p className="border-t border-line pt-3">
                Data maintained locally in <span className="mono text-[9px] text-ink">/src/data</span> and via Excel export.
              </p>
              <p className="flex items-center gap-1.5">
                Built with <Heart size={10} className="fill-rose-400 text-rose-400" /> for CARATs everywhere.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="display whitespace-nowrap text-[clamp(2.8rem,8vw,8rem)] leading-[0.75] tracking-[-0.055em] text-ink/90">SEVENTEEN</p>
          <div className="flex items-end justify-between gap-6 sm:justify-end">
            <p className="mono text-[8px] leading-relaxed text-muted">
              © 2015–2026 SEVENTEEN ARCHIVE
              <br />
              UNOFFICIAL · NO COMMERCIAL USE
            </p>
            <a href="#top" className="mono rounded-full border border-line px-3 py-2 text-[8px] text-muted transition-colors hover:border-ink/30 hover:text-ink">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
