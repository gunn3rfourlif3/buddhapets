import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { DrawnEnso } from "@/components/motion/DrawnEnso";
import { Clock } from "@/components/ui/icons";
import { CaveBed, StuffableChew, CalmingVest } from "@/components/ui/illustrations";

/**
 * The evening wind-down, shown as a sequence rather than explained in prose.
 *
 * This replaces three paragraphs that nobody read. The argument the shop makes
 * is that calm is a *routine*, not a product — so the section is built as a
 * clock: three moments, in order, each one arriving as you scroll to it. The
 * motion is the explanation.
 *
 * Deliberately NOT a carousel. An auto-advancing slider would take the pacing
 * away from the reader, which is the opposite of what this page is arguing for,
 * and it hides two thirds of the content from anyone who does not wait.
 *
 * No step is timed to a real clock hour by accident: the times are
 * relative-to-dusk guidance, and the copy says so, because "18:00" would be
 * wrong half the year in a country with this much seasonal light swing.
 */

const steps = [
  {
    when: "Two hours before dark",
    title: "Put the den out",
    body:
      "A hooded bed goes into the quietest room while nothing is happening — not when the noise starts. A den offered early is somewhere they choose. A den offered mid-panic is somewhere they are put, and they remember the difference.",
    art: <CaveBed className="w-full" />,
    tile: "bg-tile-lavender",
    idle: "motion-safe:animate-[breathe_7s_ease-in-out_infinite]",
  },
  {
    when: "An hour before",
    title: "Hand over something to work at",
    body:
      "A stuffable chew, filled that morning and frozen. Chewing and licking are self-soothing, and frozen makes it last — this is the part of the evening that buys you forty minutes of quiet rather than four.",
    art: <StuffableChew className="w-full" />,
    tile: "bg-tile-lemon",
    idle: "motion-safe:animate-[sway_9s_ease-in-out_infinite]",
  },
  {
    when: "Before the first bang",
    title: "Steady pressure, early",
    body:
      "A calming vest goes on before anything happens. Put on during the panic it becomes part of the memory of a bad night — part of the thing that frightened them. On early, it is just how the evening feels.",
    art: <CalmingVest className="w-full" />,
    tile: "bg-tile-sky",
    idle: "motion-safe:animate-[breathe_8s_ease-in-out_1s_infinite]",
  },
];

export function EveningWalkthrough() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-section lg:px-gutter">
      {/* The ensō brushes itself in behind the heading as you arrive. */}
      <DrawnEnso
        size={460}
        strokeWidth={9}
        className="pointer-events-none absolute -right-28 -top-24 -z-10 text-violet-mist/25"
      />

      <div className="mx-auto flex max-w-[1040px] flex-col gap-4">
        <SectionHeading eyebrow={<Eyebrow icon={<Clock size={14} />}>One evening, in order</Eyebrow>}>
          The <span className="accent">wind-down</span>
        </SectionHeading>
        <p className="mx-auto max-w-[54ch] text-center text-[15px] leading-[1.85] text-body">
          Nothing here sedates anything. It is a sequence, and the order is the
          whole trick — every piece of it works because it happens before the
          animal needs it, not after.
        </p>

        <ol className="relative mt-14 flex flex-col gap-14">
          {/* The rail the steps hang from. */}
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-[27px] top-10 hidden w-px bg-[linear-gradient(180deg,transparent,var(--color-line-strong),transparent)] sm:block"
          />

          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110} className="relative">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
                {/* Step marker */}
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-line bg-ivory font-display text-[21px] text-violet shadow-soft">
                  {i + 1}
                </span>

                <div className={`flex w-full max-w-[220px] items-center justify-center rounded-card ${step.tile} p-6`}>
                  <span className={`block w-full ${step.idle}`}>{step.art}</span>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-rose-deep">
                    {step.when}
                  </p>
                  <h3 className="text-[clamp(1.25rem,2.4vw,1.625rem)] leading-[1.2]">{step.title}</h3>
                  <p className="max-w-[46ch] text-[14.5px] leading-[1.85] text-body">{step.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-14 flex flex-col items-center gap-3 text-center">
          <p className="max-w-[48ch] text-[14px] leading-[1.8] text-body">
            If your pet has a serious noise phobia, speak to your vet as well — a
            routine helps, but it is not a treatment and we will not pretend it is.
          </p>
          <Link
            href="/rituals/build"
            className="press inline-flex items-center justify-center rounded-full bg-violet px-7 py-3 text-[13.5px] font-semibold text-white shadow-violet transition-colors duration-200 hover:bg-violet-deep"
          >
            Build this evening into a ritual
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
