import "server-only";

import fs from "node:fs";
import path from "node:path";
import { craneMediaAlts, craneMediaOrder } from "@/data/craneService";
import type { GalleryMedia, ImageAsset } from "@/data/images";

const VIDEO_EXT = /\.(mov|mp4|webm|m4v)$/i;
const IMAGE_EXT = /\.(webp|png|jpe?g)$/i;
const MEDIA_EXT = /\.(webp|png|jpe?g|mov|mp4|webm|m4v)$/i;

export type CraneMedia = {
  cover: ImageAsset | null;
  detailImage: ImageAsset | null;
  specImage: ImageAsset | null;
  gallery: GalleryMedia[];
};

function mediaType(file: string): GalleryMedia["type"] {
  return VIDEO_EXT.test(file) ? "video" : "image";
}

function toPublicUrl(file: string): string {
  return `/kranservice/${encodeURIComponent(file)}`;
}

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

function isCoverName(file: string): boolean {
  const base = file.replace(/\.[^.]+$/, "").toLowerCase();
  return base === "cover" || base === "hero";
}

function orderFiles(files: string[]): string[] {
  const rank = new Map(
    craneMediaOrder.map((name, index) => [name.toLowerCase(), index]),
  );

  return [...files].sort((a, b) => {
    const rankA = rank.get(a.toLowerCase()) ?? 1000;
    const rankB = rank.get(b.toLowerCase()) ?? 1000;
    if (rankA !== rankB) return rankA - rankB;
    return a.localeCompare(b, "de", { numeric: true });
  });
}

function altFor(file: string, type: GalleryMedia["type"], index: number): string {
  const custom = craneMediaAlts[file];
  if (custom) return custom;
  if (type === "video") {
    return `Einsatzvideo ${index}: mobiler Fassi F40 Ladekran von Baudienstleistungen Hofmann`;
  }
  return `Mobiler Fassi F40 Ladekran von Baudienstleistungen Hofmann im Einsatz, Foto ${index}`;
}

function readMediaFiles(): string[] {
  const dir = path.join(process.cwd(), "public", "kranservice");
  if (!fs.existsSync(dir)) return [];

  return preferWebVideos(
    fs
      .readdirSync(dir)
      .filter((file) => MEDIA_EXT.test(file) && !file.startsWith("."))
      .sort((a, b) => a.localeCompare(b, "de", { numeric: true })),
  );
}

/** Liest public/kranservice. Ohne Dateien bleiben alle Bildfelder leer. */
export function loadCraneMedia(): CraneMedia {
  const files = readMediaFiles();
  if (files.length === 0) {
    return { cover: null, detailImage: null, specImage: null, gallery: [] };
  }

  const sorted = orderFiles(files);
  const images = sorted.filter((file) => IMAGE_EXT.test(file));
  const coverFile =
    images.find((file) => isCoverName(file)) ?? images[0] ?? null;
  const ordered = coverFile
    ? [coverFile, ...sorted.filter((file) => file !== coverFile)]
    : sorted;

  let imageCount = 0;
  let videoCount = 0;
  const gallery = ordered.map((file) => {
    const type = mediaType(file);
    if (type === "video") {
      videoCount += 1;
      return { src: toPublicUrl(file), alt: altFor(file, type, videoCount), type };
    }
    imageCount += 1;
    return { src: toPublicUrl(file), alt: altFor(file, type, imageCount), type };
  });

  const imageItems = gallery.filter((item) => item.type === "image");
  const toAsset = (item: GalleryMedia | undefined): ImageAsset | null =>
    item ? { src: item.src, alt: item.alt } : null;

  return {
    cover: toAsset(imageItems[0]),
    detailImage: toAsset(imageItems[1]),
    specImage: toAsset(imageItems[2]),
    gallery,
  };
}

export function getCraneCover(): ImageAsset | null {
  return loadCraneMedia().cover;
}
