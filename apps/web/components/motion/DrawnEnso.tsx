"use client";

import { useEffect, useRef, useState } from "react";

/**
 * An ensō that brushes itself in when it scrolls into view.
 *
 * The ensō is already the brand's quiet mark — it sits as a watermark on every
 * page header. Drawing it rather than fading it in is the one piece of motion
 * on this site that is genuinely expressive: a single unhurried stroke, which
 * is the whole idea the shop is selling.
 *
 * The circumference is measured from the live path rather than hardcoded, so
 * the dash maths stays correct if the radius or stroke width ever changes.
 */
export function DrawnEnso({
  size = 220,
  className = "",
  strokeWidth = 10,
  /** Fraction of the ring left open. The gap is what makes it an ensō. */
  openness = 0.14,
  color = "currentColor",
}: {
  size?: number;
  className?: string;
  strokeWidth?: number;
  openness?: number;
  color?: string;
}) {
  const ref = useRef<SVGCircleElement>(null);
  const [shown, setShown] = useState(false);
  const [len, setLen] = useState(452);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    setLen(el.getTotalLength());

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const drawn = len * (1 - openness);

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <circle
        ref={ref}
        cx="100"
        cy="100"
        r="84"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        transform="rotate(-50 100 100)"
        style={{
          strokeDasharray: `${drawn} ${len}`,
          strokeDashoffset: shown ? 0 : drawn,
          transition: "stroke-dashoffset 1900ms cubic-bezier(0.16, 0.84, 0.28, 1)",
        }}
      />
    </svg>
  );
}
