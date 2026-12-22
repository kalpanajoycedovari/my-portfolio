"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function FadeIn({ children }: { children: ReactNode }) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = element.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!target || reduced.matches) return;

    let disposed = false;
    let finish: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void import("framer-motion/dom/mini").then(({ animate }) => {
        if (disposed || reduced.matches) return;
        const animation = animate(target, { opacity: [0.97, 1], translate: ["0 8px", "0 0"] }, {
          duration: 0.32,
          ease: "easeOut",
        });
        finish = () => animation.complete();
      }).catch(() => {
        // The content stays visible if the optional animation cannot load.
      });
    }, { threshold: 0.08 });

    function respectPreference() {
      if (reduced.matches) finish?.();
    }
    observer.observe(target);
    reduced.addEventListener("change", respectPreference);
    return () => {
      disposed = true;
      observer.disconnect();
      reduced.removeEventListener("change", respectPreference);
      finish?.();
    };
  }, []);

  return <div ref={element}>{children}</div>;
}
