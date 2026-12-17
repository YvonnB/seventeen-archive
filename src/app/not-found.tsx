import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="page-shell flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="mono text-[8px] uppercase tracking-[0.2em] text-muted">ERROR 404 · FILE MISSING</p>
      <h1 className="display mt-4 text-[clamp(5rem,16vw,13rem)] leading-[0.75] tracking-[-0.06em]">Lost<br /><em className="text-muted/40">track.</em></h1>
      <p className="mt-6 max-w-[420px] text-[12px] leading-[1.9] text-muted">
        This page is not in the archive. Try the member index, the music catalogue, or head back to the beginning.
      </p>
      <div className="mt-7 flex flex-wrap gap-2">
        <Link href="/" className="inline-flex h-10 items-center gap-2 bg-ink px-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-cream"><ArrowLeft size={12} /> Home</Link>
        <Link href="/members/" className="inline-flex h-10 items-center border border-line px-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted hover:border-ink/30 hover:text-ink">Members</Link>
        <Link href="/music/" className="inline-flex h-10 items-center border border-line px-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted hover:border-ink/30 hover:text-ink">Music</Link>
      </div>
    </div>
  );
}
