"use client";

const ARC_CARDS = [
  { label: "TS", subtitle: "TypeScript", accent: "from-[#7f1d1d]/70 to-[#140a0a]" },
  { label: "3D", subtitle: "Three.js", accent: "from-[#991b1b]/60 to-[#0e0b0b]" },
  { label: "UI", subtitle: "React / Next", accent: "from-[#dc2626]/55 to-[#12090a]" },
  { label: "PR", subtitle: "Open Source", accent: "from-[#7f1d1d]/65 to-[#0b090a]" },
  { label: "FX", subtitle: "Motion", accent: "from-[#b91c1c]/60 to-[#110909]" },
  { label: "GL", subtitle: "Shaders", accent: "from-[#991b1b]/55 to-[#0e0b0b]" },
];

export function BezierMarquee() {
  return (
    <div
      className="relative hidden h-44 w-full overflow-hidden select-none sm:block"
      aria-hidden="true"
    >
      {/* Left/right soft edge fade */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#070505] via-transparent to-[#070505]" />

      <div className="relative h-full w-full">
        {ARC_CARDS.map((card, idx) => (
          <div
            key={card.label}
            style={{
              animationDelay: `${-(idx * (20 / ARC_CARDS.length))}s`,
            }}
            className="bezier-arc-card absolute top-0 left-0 flex h-[74px] w-[108px] flex-col items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br shadow-[0_12px_30px_-8px_rgba(220,38,38,0.35)] transition-transform duration-300 hover:z-20 hover:scale-115"
          >
            <div
              className={`flex h-full w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br ${card.accent} px-2`}
            >
              <span className="font-dot text-lg leading-none text-red-400">{card.label}</span>
              <span className="mt-1 font-mono text-[9px] tracking-wider text-white/70 uppercase">
                {card.subtitle}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
