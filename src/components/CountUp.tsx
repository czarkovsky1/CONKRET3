"use client";

import { useEffect, useRef, useState } from "react";

// Polish thousands separator: a non-breaking space, also for four-digit numbers (3 700).
const format = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/** Counts from zero up to `value` once the number scrolls into view. */
export default function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 1400,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration;
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const progress = ms === 0 ? 1 : Math.min((now - start) / ms, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * value));
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  const text = (n: number) => `${prefix}${format(n)}${suffix}`;

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{text(count)}</span>
      <span className="sr-only">{text(value)}</span>
    </span>
  );
}
