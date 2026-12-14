"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Enso } from "@/components/ui/icons";

/**
 * A band that changes with the South African year.
 *
 * Most "seasonal" e-commerce is invented urgency. This is the opposite: the
 * dates below are real things that genuinely frighten animals in this country,
 * on a Southern Hemisphere calendar — Guy Fawkes and New Year fireworks, and
 * the Highveld thunderstorm season that runs through our summer, not our
 * winter. Nothing here counts down, discounts, or claims stock is running out.
 *
 * It renders only after mount. The date has to be the VISITOR'S date, and this
 * site is statically generated — a server-rendered month would be frozen at
 * build time and quietly wrong for the rest of the year.
 */

type Moment = {
  key: string;
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
  cta: { label: string; href: string };
  /** Inclusive month/day bounds, 1-indexed month. Wraps across new year. */
  from: [number, number];
  to: [number, number];
};

const moments: Moment[] = [
  {
    key: "newyear",
    eyebrow: "Coming up",
    title: "New Year's Eve is the loudest night",
    accent: "loudest",
    body:
      "Midnight fireworks are the one night almost every neighbourhood joins in at once, and an animal has no way to understand it. A den set up in the quietest room now — days before, not on the night — is the single thing that helps most.",
    cta: { label: "Set up a quiet room", href: "/collections/calm-comfort" },
    from: [12, 1],
    to: [1, 2],
  },
  {
    key: "storms",
    eyebrow: "Right now",
    title: "Storm season is the long one",
    accent: "long one",
    body:
      "Highveld summer brings afternoon thunder most weeks until autumn. Unlike fireworks it has no date, so there is nothing to prepare for — which makes a routine that is simply always there worth more than anything you can do on the day.",
    cta: { label: "Build a daily ritual", href: "/rituals/build" },
    from: [1, 3],
    to: [2, 28],
  },
  {
    key: "autumn",
    eyebrow: "This season",
    title: "The quiet months are for building habits",
    accent: "quiet months",
    body:
      "Nothing much frightens anyone between the storms and the fireworks. That is exactly when a new bed or feeder gets accepted without argument — introduce it now and it is simply furniture by the time it matters.",
    cta: { label: "Start with the Calm Quiz", href: "/quiz" },
    from: [3, 1],
    to: [9, 30],
  },
  {
    key: "fireworks",
    eyebrow: "Coming up",
    title: "Fireworks season starts in October",
    accent: "October",
    body:
      "Guy Fawkes on the fifth of November, then weeks of stray bangs either side of it. Ordering in October rather than on the day is the difference between a den your pet already trusts and a parcel that arrives too late.",
    cta: { label: "See the calming range", href: "/collections/calm-comfort" },
    from: [10, 1],
    to: [11, 30],
  },
];

function inWindow(now: Date, m: Moment): boolean {
  const md = (now.getMonth() + 1) * 100 + now.getDate();
  const from = m.from[0] * 100 + m.from[1];
  const to = m.to[0] * 100 + m.to[1];
  // A window that ends before it starts has wrapped past new year.
  return from <= to ? md >= from && md <= to : md >= from || md <= to;
}

export function SeasonalMoment() {
  const [moment, setMoment] = useState<Moment | null>(null);

  useEffect(() => {
    const now = new Date();
    setMoment(moments.find((m) => inWindow(now, m)) ?? null);
  }, []);

  if (!moment) return null;

  return (
    <section className="px-6 pb-section lg:px-gutter">
      <Reveal className="mx-auto max-w-[1040px]">
        <div className="relative isolate overflow-hidden rounded-band bg-[linear-gradient(155deg,#48347a_0%,#3a2a63_52%,#2e2153_100%)] px-8 py-14 text-center sm:px-14">
          <Enso
            size={320}
            strokeWidth={2.2}
            className="pointer-events-none absolute -left-20 -top-16 -z-10 text-violet-mist/10 motion-safe:animate-[sway_14s_ease-in-out_infinite]"
          />
          <div className="mx-auto flex max-w-[56ch] flex-col items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-champagne-light/15 px-4 py-[7px] text-[12.5px] font-semibold text-champagne-light ring-1 ring-champagne-light/35">
              {moment.eyebrow}
            </span>
            <h2 className="text-[clamp(1.5rem,3.2vw,2.125rem)] leading-[1.18] text-ivory">
              {moment.title.split(moment.accent)[0]}
              <span className="accent-gold">{moment.accent}</span>
              {moment.title.split(moment.accent)[1]}
            </h2>
            <p className="text-[15px] leading-[1.85] text-violet-mist">{moment.body}</p>
            <Link
              href={moment.cta.href}
              className="press mt-2 inline-flex items-center justify-center rounded-full bg-champagne-light px-7 py-3 text-[13.5px] font-semibold text-ink transition-opacity duration-200 hover:opacity-90"
            >
              {moment.cta.label}
            </Link>
            <p className="text-[12px] text-violet-mist/70">
              Delivery takes 12&ndash;50 days, so order with that in mind rather than ours.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
