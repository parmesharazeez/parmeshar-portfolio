"use client";

import { useEffect, useRef, useState } from "react";

export function CursorFollower({ label }: { label: string }) {
  const ringRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      if (!shouldEnable) setVisible(false);
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);

    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let pillX = -120;
    let pillY = -120;
    let targetPillX = -120;
    let targetPillY = -120;
    let rafId = 0;

    const tick = () => {
      pillX += (targetPillX - pillX) * 0.18;
      pillY += (targetPillY - pillY) * 0.18;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pillX.toFixed(2)}px, ${pillY.toFixed(2)}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      // Keep the halo ring locked 1:1 to the exact pointer hotspot with zero lag
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const pillWidth = pillRef.current?.offsetWidth ?? 90;
      const pillHeight = pillRef.current?.offsetHeight ?? 36;
      targetPillX = Math.max(8, Math.min(e.clientX + 18, window.innerWidth - pillWidth - 8));
      targetPillY = Math.max(8, Math.min(e.clientY + 20, window.innerHeight - pillHeight - 8));

      const target = e.target as HTMLElement | null;
      setInteractive(Boolean(target?.closest('a, button, [role="button"], .cursor-pointer')));
      setVisible(true);
    };

    const handlePointerLeave = () => {
      setVisible(false);
      setInteractive(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Exact-centered crimson halo ring (outer wrapper handles translate, inner handles scale) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[99998] transition-opacity duration-150 will-change-transform ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ transform: "translate3d(-120px, -120px, 0)" }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200 ease-out ${
            interactive
              ? "size-10 border-red-400/80 bg-red-600/20 shadow-[0_0_20px_rgba(239,68,68,0.35)]"
              : "size-7 border-red-500/45 bg-[#7f1d1d]/10 shadow-[0_0_12px_rgba(127,29,29,0.25)]"
          }`}
        />
      </div>

      {/* Reference-matched translucent deep-red floating pill */}
      <div
        ref={pillRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[99999] whitespace-nowrap rounded-full border border-white/15 bg-[#7f1d1d]/90 px-[1.15rem] py-[0.5rem] text-xs font-medium text-white shadow-lg backdrop-blur-xs transition-opacity duration-200 will-change-transform ${
          visible ? "opacity-90" : "opacity-0"
        }`}
        style={{ transform: "translate3d(-120px, -120px, 0)" }}
      >
        {label}
      </div>
    </>
  );
}
