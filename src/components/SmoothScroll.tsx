"use client";

import { useEffect } from "react";
import Lenis from "lenis";

function setupWheelScroll() {
  const lenis = new Lenis({
    lerp: 0.155,
    smoothWheel: true,
    syncTouch: false,
  });

  // Run frames only while easing a wheel gesture. Links and touch use browser scrolling.
  let frame = 0;
  function tick(time: number) {
    lenis.raf(Math.max(time, lenis.time));
    frame = lenis.isScrolling === "smooth" ? requestAnimationFrame(tick) : 0;
  }

  lenis.on("virtual-scroll", ({ event }) => {
    if (event.type !== "wheel" || frame) return;
    // Start a new gesture without including time spent idle in the first frame.
    lenis.raf(performance.now());
    frame = requestAnimationFrame(tick);
  });

  function stopMomentum() {
    if (lenis.isScrolling === "smooth") {
      lenis.scrollTo(lenis.actualScroll, { immediate: true });
    }
  }

  window.addEventListener("pointerdown", stopMomentum, { passive: true });
  window.addEventListener("keydown", stopMomentum);
  return () => {
    window.removeEventListener("pointerdown", stopMomentum);
    window.removeEventListener("keydown", stopMomentum);
    cancelAnimationFrame(frame);
    lenis.destroy();
  };
}

export function SmoothScroll() {
  useEffect(() => {
    const desktop = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let teardown: (() => void) | undefined;
    function sync() {
      teardown?.();
      teardown = desktop.matches ? setupWheelScroll() : undefined;
    }
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      teardown?.();
    };
  }, []);

  return null;
}
