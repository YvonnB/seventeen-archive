"use client";

import { useState } from "react";
import { asset, type Member } from "@/lib/site";

/**
 * Unit member-photo strips (site owner's spec, 2026-12-11): the unit
 * members' own profile photos (the same image / imageSourceUrl the
 * member cards use — no new images) split into equal vertical strips,
 * left to right in member order. 4 members = quarters, 3 = thirds,
 * 2 = halves, 5 = fifths (Vocal Team), 1 = full width (Picheolin /
 * DINO). Photo layer opacity is 40%, with a light wash over it so
 * foreground text stays readable and the tone stays coordinated.
 * Faces are centred in each strip (object-position 50% 18%); a photo
 * that fails to load falls back to the official source URL, then to a
 * plain serenity block — never a broken image.
 *
 * Used full-page on unit detail pages (UnitBackdrop) and inside every
 * unit card on the homepage Teams block and /units (UnitCardBackdrop),
 * so cards and detail pages share one look.
 */
function BackdropStrip({ member }: { member: Member }) {
  const [failed, setFailed] = useState(false);
  const [triedFallback, setTriedFallback] = useState(false);
  const src = member.image ? asset(member.image) : "";
  const url = failed && member.imageSourceUrl ? member.imageSourceUrl : src;
  if (!url || (failed && triedFallback)) {
    return <div className="h-full flex-1 bg-serenityCard" aria-hidden="true" />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="h-full min-w-0 flex-1 object-cover object-[50%_18%]"
      onError={() => {
        if (member.imageSourceUrl && !triedFallback) {
          setTriedFallback(true);
          setFailed(true);
        } else {
          setFailed(true);
          setTriedFallback(true);
        }
      }}
    />
  );
}

/** Equal member-photo strips + light wash, filling the nearest
 *  positioned ancestor. Parent must be relative + overflow-hidden and
 *  keep its content in a relative z-10 layer above this. */
export function UnitCardBackdrop({ members }: { members: Member[] }) {
  if (members.length === 0) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="flex h-full w-full opacity-40">
        {members.map((m) => (
          <BackdropStrip key={m.id} member={m} />
        ))}
      </div>
      <div className="absolute inset-0 bg-[#F4F7FC]/50" />
    </div>
  );
}

/** Full-page fixed backdrop for unit detail pages. */
export default function UnitBackdrop({ members }: { members: Member[] }) {
  if (members.length === 0) return null;
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="flex h-full w-full opacity-40">
        {members.map((m) => (
          <BackdropStrip key={m.id} member={m} />
        ))}
      </div>
      {/* Light wash over the photos: keeps headings and body text readable
          and the overall tone coordinated. */}
      <div className="absolute inset-0 bg-[#F4F7FC]/50" />
    </div>
  );
}
