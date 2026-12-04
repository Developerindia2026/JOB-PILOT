"use client";

import { useEffect, useRef } from "react";

/* Counts from 0 to `to` when scrolled into view (ease-out, ~1.6s).
   Writes the number straight into the DOM each frame instead of re-rendering React.
   Shows the final number immediately for reduced-motion users. */
export default function CountUp({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const render = (n: number) => {
      el.textContent = `${n}${suffix}`;
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return render(to);

      const start = performance.now();
      let last = -1;
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1600, 1);
        const n = Math.round(to * (1 - Math.pow(1 - t, 3))); // easeOutCubic
        if (n !== last) render((last = n));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, suffix]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}
