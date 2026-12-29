"use client";

import { useEffect, useRef } from "react";

export function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current;
    if (!cursor) return;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    const hide = () => {
      cursor.removeAttribute("data-active");
      cursor.removeAttribute("data-pressed");
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !finePointer.matches) {
        hide();
        return;
      }

      const target = event.target;
      if (!(target instanceof Element) || target.closest("dialog, input, textarea, [contenteditable]")) {
        hide();
        return;
      }

      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.dataset.active = target.closest('a, button, [role="button"]') ? "link" : "page";
      cursor.toggleAttribute("data-pressed", event.buttons === 1);
    };

    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    window.addEventListener("pointermove", move, options);
    window.addEventListener("pointerdown", move, options);
    window.addEventListener("pointerup", move, options);
    window.addEventListener("pointercancel", hide, options);
    document.addEventListener("pointerleave", hide, options);
    window.addEventListener("blur", hide, options);
    window.addEventListener("scroll", hide, options);
    window.addEventListener("keydown", hide, options);
    finePointer.addEventListener("change", hide, options);
    return () => controller.abort();
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-halo" />;
}
