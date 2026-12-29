"use client";

import { useEffect, useRef } from "react";

/**
 * Animated red dot-matrix wave & drifting ambient embers inside the bottom rounded glass footer.
 * Respects prefers-reduced-motion by drawing a single calm static frame.
 */
export function FooterCrowdCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles = Array.from({ length: 36 }, (_, idx) => ({
      x: (idx * 0.029) % 1,
      y: 0.25 + ((idx * 17) % 60) / 100,
      r: 1 + (idx % 3) * 0.65,
      speed: 0.00018 + (idx % 5) * 0.00005,
      phase: idx * 0.7,
    }));

    const draw = (timeMs: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      // Subtle bottom red horizon glow
      const glow = ctx.createRadialGradient(
        width * pointerX,
        height * 0.92,
        10,
        width * pointerX,
        height * 0.92,
        Math.max(width * 0.55, 280)
      );
      glow.addColorStop(0, "rgba(185, 28, 28, 0.28)");
      glow.addColorStop(0.55, "rgba(127, 29, 29, 0.12)");
      glow.addColorStop(1, "rgba(10, 8, 8, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const t = timeMs * 0.0011;
      const cols = Math.max(24, Math.floor(width / 18));
      const rows = 10;

      // Smooth flowing red dot-matrix waves
      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1);
        const baseY = height * (0.36 + depth * 0.54);
        for (let c = 0; c <= cols; c++) {
          const nx = c / cols;
          const x = nx * width;
          const wave1 = Math.sin(nx * 6.5 + t + r * 0.55) * (10 + depth * 12);
          const wave2 = Math.cos(nx * 3.2 - t * 0.7 + r * 0.35) * 6;
          const distCursor = Math.hypot(nx - pointerX, (baseY / height) - pointerY);
          const lift = Math.max(0, 1 - distCursor * 3.2) * -14;
          const y = baseY + wave1 + wave2 + lift;

          const alpha = 0.16 + depth * 0.62;
          const radius = 1.2 + depth * 1.6;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle =
            depth > 0.72
              ? `rgba(248, 113, 113, ${alpha})`
              : `rgba(220, 38, 38, ${alpha})`;
          ctx.fill();
        }
      }

      // Floating warm red embers
      for (const p of particles) {
        const py = ((p.y - t * p.speed * 180) % 0.9 + 0.9) % 0.9;
        const px = p.x + Math.sin(t * 0.8 + p.phase) * 0.015;
        ctx.beginPath();
        ctx.arc(px * width, py * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(248, 113, 113, 0.35)";
        ctx.fill();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };

    const loop = (time: number) => {
      draw(time);
      rafId = window.requestAnimationFrame(loop);
    };

    let onScreen = false;
    const syncAnimation = () => {
      window.cancelAnimationFrame(rafId);
      if (!onScreen || document.hidden) return;
      if (reducedMotion.matches) draw(0);
      else rafId = window.requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncAnimation();
    });
    const handleResize = () => {
      resize();
      syncAnimation();
    };
    observer.observe(canvas);
    reducedMotion.addEventListener("change", syncAnimation);
    document.addEventListener("visibilitychange", syncAnimation);
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncAnimation);
      document.removeEventListener("visibilitychange", syncAnimation);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="glass relative w-full max-w-[1392px] overflow-hidden rounded-t-none rounded-b-3xl border-t-0"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-[220px] w-full sm:h-[290px]" />
    </div>
  );
}
