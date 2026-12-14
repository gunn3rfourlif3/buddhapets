"use client";

import { useState } from "react";
import { Enso, Heart } from "@/components/ui/icons";

/**
 * The screenshot-shaped result card.
 *
 * People share quiz results by screenshotting them, not by clicking a share
 * button — so the job here is to make one rectangle that survives being
 * cropped out of its page: the plan name, who it is for, and enough branding
 * that the screenshot still says where it came from.
 *
 * It uses the Web Share sheet where the browser has one (which on a phone is
 * the native sheet, and the only share UI anyone actually uses), and falls
 * back to copying the link. No social network buttons: they date badly and
 * each one is a tracker.
 */
export function ShareCard({
  planName,
  tagline,
  url,
}: {
  planName: string;
  tagline: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const data = {
      title: `${planName} · BuddhaPets`,
      text: `${planName} — ${tagline}`,
      url,
    };
    // navigator.share throws if the user dismisses the sheet; that is a
    // cancellation, not a failure, so it must not fall through to the clipboard.
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* The card itself — fixed proportions so a screenshot crops cleanly. */}
      <figure className="relative isolate w-full max-w-[420px] overflow-hidden rounded-card bg-[linear-gradient(155deg,#48347a_0%,#3a2a63_52%,#2e2153_100%)] px-8 py-10 text-center shadow-lifted">
        <Enso
          size={260}
          strokeWidth={2.4}
          className="pointer-events-none absolute -right-16 -top-12 -z-10 text-violet-mist/10"
        />
        <figcaption className="flex flex-col items-center gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-light">
            My pet&rsquo;s Zen Plan
          </span>
          <p className="font-display text-[clamp(1.75rem,6vw,2.25rem)] leading-[1.12] text-ivory">
            {planName}
          </p>
          <p className="max-w-[28ch] text-[13.5px] leading-[1.7] text-violet-mist">{tagline}</p>
          <span
            aria-hidden="true"
            className="my-1 h-px w-20 bg-[linear-gradient(90deg,transparent,rgba(232,199,120,0.6),transparent)]"
          />
          <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-ivory">
            <Heart size={13} className="text-rose-light" />
            buddhapets.co.za
          </span>
        </figcaption>
      </figure>

      <div className="flex flex-col items-center gap-1.5">
        <button
          type="button"
          onClick={share}
          className="press inline-flex items-center justify-center rounded-full border-[1.5px] border-line-strong px-6 py-2.5 text-[13px] font-semibold text-violet transition-colors duration-200 hover:border-violet hover:bg-violet/5"
        >
          {copied ? "Link copied" : "Share this plan"}
        </button>
        <p className="text-[11.5px] text-muted">Or screenshot the card.</p>
      </div>
    </div>
  );
}
