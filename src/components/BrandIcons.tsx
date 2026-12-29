import type { SkillItem } from "@/data/portfolio";

export function ExternalArrowIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.5 10.5L11 5" />
      <path d="M6.5 5H11v4.5" />
    </svg>
  );
}

export function SkillIcon({ iconKey }: { iconKey: NonNullable<SkillItem["iconKey"]> }) {
  switch (iconKey) {
    case "typescript":
      return (
        <span className="flex size-5 items-center justify-center rounded-[5px] bg-[#3178c6] text-[10px] font-bold tracking-tight text-white">
          TS
        </span>
      );
    case "javascript":
      return (
        <span className="flex size-5 items-center justify-center rounded-[5px] bg-[#f7df1e] text-[10px] font-bold tracking-tight text-black">
          JS
        </span>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="size-5 text-[#61dafb]" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "nextjs":
      return (
        <span className="flex size-5 items-center justify-center rounded-full border border-white/25 bg-black text-[11px] font-bold text-white">
          N
        </span>
      );
    case "threejs":
      return (
        <svg viewBox="0 0 24 24" className="size-5 text-white" fill="none" aria-hidden="true">
          <polygon
            points="12,3 21,19 3,19"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon
            points="12,9 16.5,17 7.5,17"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="size-5 text-[#38bdf8]" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
        </svg>
      );
    case "html":
      return (
        <span className="flex size-5 items-center justify-center rounded-[5px] bg-[#e34f26] text-[9px] font-bold text-white">
          H5
        </span>
      );
    case "css":
      return (
        <span className="flex size-5 items-center justify-center rounded-[5px] bg-[#264de4] text-[9px] font-bold text-white">
          C3
        </span>
      );
    case "nodejs":
      return (
        <span className="flex size-5 items-center justify-center rounded-[5px] bg-[#3c873a] text-[10px] font-bold text-white">
          JS
        </span>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className="size-5 text-[#f05032]" fill="currentColor" aria-hidden="true">
          <path d="M21.62 11.11l-8.73-8.73a1.3 1.3 0 00-1.84 0L9.2 4.23l2.31 2.31a1.55 1.55 0 011.96 1.97l2.23 2.23a1.55 1.55 0 11-.93.88l-2.08-2.08v5.48a1.55 1.55 0 11-1.28-.04V9.41a1.55 1.55 0 01-.84-2.03L8.29 5.1 2.38 11.01a1.3 1.3 0 000 1.84l8.73 8.73a1.3 1.3 0 001.84 0l8.67-8.67a1.3 1.3 0 000-1.8z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="size-5 text-white" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
  }
}
