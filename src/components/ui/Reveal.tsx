"use client";

import { useEffect, useRef, useState } from "react";

// Starting position for each entrance direction (Tailwind needs full class names)
const HIDDEN = {
  up: "translate-y-12",
  left: "-translate-x-12",
  right: "translate-x-12",
  scale: "scale-90",
};

/* Scroll-reveal wrapper: fades and slides children in the first time they
   enter the viewport. `delay` (ms) staggers siblings, `from` picks the direction.
   It also sets `data-visible` and the `group` class, so children can run their
   own entrance effects with `group-data-visible:*` utilities. */
export default function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  from?: keyof typeof HIDDEN;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // animate once
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      data-visible={visible || undefined}
      style={{ transitionDelay: `${delay}ms` }}
      className={`group transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? "" : `${HIDDEN[from]} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}
