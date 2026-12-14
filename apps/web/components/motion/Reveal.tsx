"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/**
 * Reveals its children once they scroll into view.
 *
 * Deliberately not a library. One IntersectionObserver per element, unobserved
 * the moment it fires, so nothing stays attached as you scroll a long page —
 * and no dependency to keep up to date for an effect this small.
 *
 * It reveals once and stays revealed. Content that fades out again when you
 * scroll back up is a toy, and it makes a page impossible to re-read.
 *
 * The server renders the element with `.reveal` already applied, so the first
 * paint is the hidden state and there is no flash of content jumping into
 * place. If JavaScript never runs, the CSS `@media (prefers-reduced-motion)`
 * block is the only safety net — so the observer also fires immediately for
 * anything already on screen at mount, which covers above-the-fold content.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  /** Fraction of the element that must be visible before it reveals. */
  threshold = 0.15,
}: {
  children: ReactNode;
  as?: ElementType;
  /** Stagger, in ms. Keep under ~400 — longer reads as the page being slow. */
  delay?: number;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Honour the system preference here too, not only in CSS: without this the
    // element would still be waiting on an observer that may never fire.
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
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
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      data-shown={shown ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${className}`}
    >
      {children}
    </Tag>
  );
}
