"use client";

import { useEffect, useRef } from "react";

interface RevealSectionProps {
  id?: string;
  labelledBy?: string;
  children: React.ReactNode;
  className?: string;
}

export function RevealSection({ id, labelledBy, children, className = "" }: RevealSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-visible", "true");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.setAttribute("data-visible", "true");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: "120px 0px" }
    );

    // Never hide an already visible section during hydration.
    if (el.getBoundingClientRect().top >= window.innerHeight) {
      el.setAttribute("data-visible", "false");
    }
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={`reveal-section ${className}`}
    >
      {children}
    </section>
  );
}
