import "server-only";

import fs from "node:fs";
import path from "node:path";
import type { GalleryMedia, ImageAsset } from "@/data/images";

const VIDEO_EXT = /\.(mov|mp4|webm|m4v)$/i;
const MEDIA_EXT = /\.(webp|png|jpe?g|mov|mp4|webm|m4v)$/i;

function mediaType(file: string): GalleryMedia["type"] {
  return VIDEO_EXT.test(file) ? "video" : "image";
}

/** Öffentliche URL mit korrektem Encoding (Umlaute etc.). */
function toPublicUrl(folder: string, file: string): string {
  return `/projekte/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`;
}

/**
 * Wenn MOV und MP4 denselben Namen haben, nur MP4 laden
 * (bessere Browser-Kompatibilität).
 */
function preferWebVideos(files: string[]): string[] {
  const mp4Bases = new Set(
    files
      .filter((file) => file.toLowerCase().endsWith(".mp4"))
      .map((file) => file.slice(0, -4).toLowerCase()),
  );

  return files.filter((file) => {
    if (!file.toLowerCase().endsWith(".mov")) return true;
    return !mp4Bases.has(file.slice(0, -4).toLowerCase());
  });
}

/**
 * Lädt alle Bilder und Videos aus public/projekte/{folder}.
 * Nur auf dem Server nutzbar (nicht in Client Components importieren).
 */
export function loadProjectGallery(
  folder: string,
  altPrefix: string,
  preferredCover?: string,
  fallback?: ImageAsset,
  options?: {
    order?: string[];
    alts?: Record<string, string>;
  },
): GalleryMedia[] {
  const dir = path.join(process.cwd(), "public", "projekte", folder);

  if (fs.existsSync(dir)) {
    const files = preferWebVideos(
      fs
        .readdirSync(dir)
        .filter(
          (file) =>
            MEDIA_EXT.test(file) && !file.toLowerCase().includes("poster"),
        )
        .sort((a, b) => a.localeCompare(b, "de", { numeric: true })),
    );

    const ranked = options?.order?.length
      ? [...files].sort((a, b) => {
          const rankA = options.order?.indexOf(a) ?? Number.MAX_SAFE_INTEGER;
          const rankB = options.order?.indexOf(b) ?? Number.MAX_SAFE_INTEGER;
          if (rankA !== rankB) return rankA - rankB;
          return a.localeCompare(b, "de", { numeric: true });
        })
      : files;

    const ordered = preferredCover
      ? [
          ...ranked.filter((file) => file === preferredCover),
          ...ranked.filter((file) => file !== preferredCover),
        ]
      : ranked;

    if (ordered.length > 0) {
      let imageCount = 0;
      let videoCount = 0;

      return ordered.map((file) => {
        const type = mediaType(file);
        if (type === "video") {
          videoCount += 1;
          return {
            src: toPublicUrl(folder, file),
            alt:
              options?.alts?.[file] ?? `${altPrefix} – Video ${videoCount}`,
            type,
          };
        }

        imageCount += 1;
        return {
          src: toPublicUrl(folder, file),
          alt: options?.alts?.[file] ?? `${altPrefix} – Foto ${imageCount}`,
          type,
        };
      });
    }
  }

  if (!fallback) return [];

  return [
    {
      src: fallback.src,
      alt: fallback.alt,
      type: "image",
    },
  ];
}
