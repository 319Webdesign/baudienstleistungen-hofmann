"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { NewsMediaItem } from "@/data/news-types";

type NewsGalleryProps = {
  items: NewsMediaItem[];
};

export function NewsGallery({ items }: NewsGalleryProps) {
  const images = items.filter((item) => item.type === "image");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
  }, [active]);

  if (items.length === 0) return null;

  const current = active !== null ? images[active] : undefined;

  const step = (direction: -1 | 1) => {
    setActive((index) => {
      if (index === null || images.length === 0) return index;
      return (index + direction + images.length) % images.length;
    });
  };

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => {
          const imageIndex = item.type === "image" ? images.indexOf(item) : -1;

          return (
            <li key={`${item.src}-${index}`} className="bg-white">
              {item.type === "image" ? (
                <button
                  type="button"
                  className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
                  onClick={() => setActive(imageIndex)}
                >
                  <span className="relative block aspect-[3/2] bg-primary">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="sr-only">Bild vergrößern</span>
                </button>
              ) : (
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={item.poster}
                  aria-label={item.alt}
                  className="aspect-video w-full bg-primary object-cover"
                >
                  <source src={item.src} />
                </video>
              )}
              {item.caption ? (
                <p className="px-1 pt-2 text-sm leading-relaxed text-muted">{item.caption}</p>
              ) : null}
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-primary/95 p-4 sm:p-8"
        aria-label="Bild vergrößern"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setActive(null);
        }}
      >
        {current ? (
          <div className="mx-auto flex h-full w-full max-w-6xl flex-col">
            <div className="flex items-center justify-end gap-2">
              {images.length > 1 ? (
                <>
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center text-white hover:text-orange-light"
                    onClick={() => step(-1)}
                    aria-label="Vorheriges Bild"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center text-white hover:text-orange-light"
                    onClick={() => step(1)}
                    aria-label="Nächstes Bild"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden />
                  </button>
                </>
              ) : null}
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center text-white hover:text-orange-light"
                onClick={() => setActive(null)}
                aria-label="Schließen"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="relative mt-2 min-h-0 flex-1">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {current.caption ? (
              <p className="pt-3 text-sm text-white/80">{current.caption}</p>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
