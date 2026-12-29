"use client";

import Image from "next/image";
import { useRef, useState } from "react";

interface GalleryItem {
  file: string;
  alt: string;
  spanClass: string;
  position?: string;
}

export function Gallery({ items }: { items: readonly GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? null : items[selected];

  function move(step: number) {
    setSelected((index) => ((index ?? 0) + items.length + step) % items.length);
  }

  return (
    <div className="gallery-wrap w-full">
      <div className="gallery-bento">
        {items.map((item, index) => (
          <button
            key={item.file}
            type="button"
            aria-label={`Enlarge image ${index + 1} of ${items.length}. ${item.alt}`}
            onClick={() => {
              setSelected(index);
              dialog.current?.showModal();
            }}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-card transition-colors hover:border-red-500/60 ${item.spanClass}`}
          >
            <Image
              src={`/images/gallery/${item.file}`}
              alt={item.alt}
              fill
              style={{ objectPosition: item.position }}
              sizes={item.spanClass.includes("col-span-2")
                ? "(max-width: 639px) 90vw, 480px"
                : "(max-width: 639px) 45vw, 240px"}
              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        data-lenis-prevent=""
        aria-label="Photo viewer"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        className="m-auto w-[min(94vw,960px)] overflow-hidden rounded-2xl border border-white/15 bg-card text-foreground backdrop:bg-black/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div>
            <div className="relative h-[min(70dvh,720px,calc(100dvh-6rem))] bg-black">
              <Image
                src={`/images/gallery/${current.file}`}
                alt={current.alt}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 94vw, 960px"
                className="object-contain"
              />
            </div>
            <div className="flex items-center gap-2 px-3 py-2 font-mono text-sm">
              <span className="mr-auto text-red-400" aria-live="polite">
                {String((selected ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button type="button" className="size-11 rounded-lg border border-white/15 hover:bg-white/10" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
              <button type="button" className="size-11 rounded-lg border border-white/15 hover:bg-white/10" aria-label="Next photo" onClick={() => move(1)}>→</button>
              <button type="button" className="h-11 rounded-lg px-3 hover:bg-white/10" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
