import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Check, HardHat, Home } from "lucide-react";
import type { NewsAudienceIcon, NewsContentBlock, NewsStat } from "@/data/news-types";
import { Button } from "@/components/ui/Button";
import { NewsGallery } from "@/components/news/NewsGallery";

const audienceIcons: Record<NewsAudienceIcon, typeof Home> = {
  home: Home,
  hardhat: HardHat,
  building: Building2,
};

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">{children}</p>
  );
}

function Caption({ text }: { text?: string }) {
  if (!text) return null;
  return <figcaption className="mt-2 text-sm leading-relaxed text-muted">{text}</figcaption>;
}

export function NewsStats({
  items,
  layout = "row",
}: {
  items: NewsStat[];
  layout?: "row" | "stack";
}) {
  if (items.length === 0) return null;

  return (
    <ul className={layout === "stack" ? "grid gap-4" : "grid gap-4 sm:grid-cols-3"}>
      {items.map((item, index) => (
        <li key={`${item.label}-${index}`} className="border-t-2 border-orange bg-white px-5 py-6">
          <p className="text-2xl font-bold leading-tight text-primary sm:text-3xl">{item.value}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}

function Block({ block }: { block: NewsContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="text-base leading-relaxed text-ink sm:text-lg">{block.text}</p>;
    case "heading": {
      const level = block.level === 3 ? 3 : 2;
      if (level === 3) {
        return (
          <div>
            {block.eyebrow ? <Eyebrow>{block.eyebrow}</Eyebrow> : null}
            <h3 className={`text-xl font-bold text-primary ${block.eyebrow ? "mt-2" : ""}`}>{block.text}</h3>
          </div>
        );
      }
      return (
        <div>
          {block.eyebrow ? <Eyebrow>{block.eyebrow}</Eyebrow> : null}
          <h2 className={`text-2xl font-bold leading-tight text-primary ${block.eyebrow ? "mt-2" : ""}`}>
            {block.text}
          </h2>
        </div>
      );
    }
    case "section": {
      const paragraphs = block.text
        .split(/\n\n+/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);
      const closing = (block.closing ?? "")
        .split(/\n\n+/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);
      const items = block.items?.map((item) => item.trim()).filter(Boolean) ?? [];
      return (
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="max-w-3xl">
              {block.eyebrow ? <Eyebrow>{block.eyebrow}</Eyebrow> : null}
              <h2 className={`text-2xl font-bold leading-tight text-primary ${block.eyebrow ? "mt-2" : ""}`}>
                {block.title}
              </h2>
              <span className="mt-3 block h-0.5 w-10 bg-orange" aria-hidden />
              <div className="mt-4 space-y-4">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-ink sm:text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
              {items.length > 0 ? (
                <ul className="mt-5 space-y-2.5">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-ink sm:text-lg">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-orange" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {closing.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {closing.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-ink sm:text-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      );
    }
    case "image": {
      const portrait = Boolean(block.width && block.height && block.height > block.width);
      return (
        <figure className={portrait ? "mx-auto w-fit max-w-full" : undefined}>
          <Image
            src={block.src}
            alt={block.alt}
            width={block.width ?? 1600}
            height={block.height ?? 1067}
            sizes={portrait ? "(max-width: 768px) 100vw, 28rem" : "(max-width: 768px) 100vw, 48rem"}
            className={portrait ? "h-auto max-h-[40rem] w-auto max-w-full" : "h-auto w-full"}
          />
          <Caption text={block.caption} />
        </figure>
      );
    }
    case "imageText": {
      const imageRight = block.imagePosition === "right";
      const editorial = Boolean(block.eyebrow || block.title || block.features?.length);
      const features = block.features?.map((item) => item.trim()).filter(Boolean) ?? [];
      return (
        <section className={editorial ? "bg-surface" : undefined}>
          <div
            className={`mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:px-8 ${
              editorial
                ? "py-8 sm:py-10 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.45fr)] lg:gap-16"
                : "md:grid-cols-2 md:gap-10"
            }`}
          >
            <div className={imageRight ? undefined : "lg:order-2"}>
              {block.eyebrow ? <Eyebrow>{block.eyebrow}</Eyebrow> : null}
              {block.title ? (
                <h2 className={`text-2xl font-bold leading-tight text-primary ${block.eyebrow ? "mt-2" : ""}`}>
                  {block.title}
                </h2>
              ) : null}
              <div className={`space-y-4 ${block.title || block.eyebrow ? "mt-4" : ""}`}>
                {block.text.split(/\n\n+/).map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-ink sm:text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
              {features.length > 0 ? (
                <ul className="mt-5 space-y-2 border-t border-primary/15 pt-5">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-sm text-ink sm:text-base">
                      <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <figure className={imageRight ? "lg:justify-self-end" : "lg:order-1"}>
              <Image
                src={block.src}
                alt={block.alt}
                width={block.width ?? 1600}
                height={block.height ?? 1067}
                sizes="(max-width: 1024px) 100vw, 28rem"
                className="h-auto w-full max-w-full md:max-h-[34rem] md:w-auto"
              />
              <Caption text={block.caption} />
            </figure>
          </div>
        </section>
      );
    }
    case "gallery":
      return <NewsGallery items={block.items} />;
    case "video": {
      const portrait = Boolean(block.width && block.height && block.height > block.width);
      return (
        <figure className={portrait ? "mx-auto w-fit max-w-full" : undefined}>
          <video
            controls
            playsInline
            preload="none"
            poster={block.poster}
            width={block.width}
            height={block.height}
            aria-label={block.alt}
            className={
              portrait
                ? "h-auto max-h-[40rem] w-auto max-w-full bg-primary"
                : "aspect-video w-full bg-primary object-cover"
            }
          >
            <source src={block.src} type="video/mp4" />
          </video>
          <Caption text={block.caption} />
        </figure>
      );
    }
    case "mediaPair": {
      const imagePortrait = Boolean(
        block.image.width && block.image.height && block.image.height > block.image.width,
      );
      const videoPortrait = Boolean(
        block.video.width && block.video.height && block.video.height > block.video.width,
      );
      return (
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8">
          <figure className={imagePortrait ? "mx-auto w-fit max-w-full" : undefined}>
            <Image
              src={block.image.src}
              alt={block.image.alt}
              width={block.image.width ?? 1600}
              height={block.image.height ?? 1067}
              sizes="(max-width: 768px) 100vw, 28rem"
              className={
                imagePortrait ? "h-auto max-h-[40rem] w-auto max-w-full" : "h-auto w-full"
              }
            />
            <Caption text={block.image.caption} />
          </figure>
          <figure className={videoPortrait ? "mx-auto w-fit max-w-full" : undefined}>
            <video
              controls
              playsInline
              preload="none"
              poster={block.video.poster}
              width={block.video.width}
              height={block.video.height}
              aria-label={block.video.alt}
              className={
                videoPortrait
                  ? "h-auto max-h-[40rem] w-auto max-w-full bg-primary"
                  : "aspect-video w-full bg-primary object-cover"
              }
            >
              <source src={block.video.src} type="video/mp4" />
            </video>
            <Caption text={block.video.caption} />
          </figure>
        </div>
      );
    }
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag
          className={
            block.ordered
              ? "list-decimal space-y-2 pl-5 text-base leading-relaxed text-ink marker:font-semibold marker:text-orange sm:text-lg"
              : "list-disc space-y-2 pl-5 text-base leading-relaxed text-ink marker:text-orange sm:text-lg"
          }
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ListTag>
      );
    }
    case "specs": {
      const rows = block.rows.filter((row) => row.label.trim() && row.value.trim());
      if (rows.length === 0) return null;
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-left">
            {block.title ? (
              <caption className="mb-4 text-left text-2xl font-bold text-anthracite">
                {block.title}
              </caption>
            ) : null}
            <tbody>
              {rows.map((row, index) => (
                <tr key={`${row.label}-${index}`} className="border-b border-primary/10">
                  <th scope="row" className="w-[42%] py-3 pr-4 align-top text-sm font-semibold text-primary sm:text-base">
                    {row.label}
                  </th>
                  <td className="py-3 align-top text-base text-ink">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "highlight":
      return (
        <aside className="border-l-4 border-orange bg-white px-5 py-5 sm:px-6">
          {block.title ? <p className="font-bold text-primary">{block.title}</p> : null}
          <p className={`leading-relaxed text-ink ${block.title ? "mt-2" : ""}`}>{block.text}</p>
        </aside>
      );
    case "quote":
      return (
        <figure className="border-l-4 border-orange pl-5 sm:pl-6">
          <blockquote className="text-xl font-medium leading-relaxed text-primary sm:text-2xl">
            <p>„{block.text}“</p>
          </blockquote>
          {block.attribution ? (
            <figcaption className="mt-3 text-sm text-muted">{block.attribution}</figcaption>
          ) : null}
        </figure>
      );
    case "stats":
      return <NewsStats items={block.items} />;
    case "links":
      return (
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="max-w-3xl">
              {block.title ? (
                <h2 className="text-xl font-bold text-primary sm:text-2xl">{block.title}</h2>
              ) : null}
              <ul className={`${block.title ? "mt-4" : ""} border-y border-primary/10`}>
                {block.items.map((item) => (
                  <li key={`${item.href}-${item.label}`} className="border-b border-primary/10 last:border-b-0">
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-4 py-4 font-semibold text-primary transition-colors hover:text-orange"
                    >
                      {item.label}
                      <ArrowRight className="h-4 w-4 shrink-0 text-orange" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      );
    case "serviceBand":
      return (
        <section className="bg-primary text-white" aria-labelledby="news-service-band">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
            {block.eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-light">
                {block.eyebrow}
              </p>
            ) : null}
            <h2
              id="news-service-band"
              className={`max-w-3xl text-2xl font-bold leading-tight sm:text-3xl ${block.eyebrow ? "mt-2" : ""}`}
            >
              {block.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{block.text}</p>
            {block.audiences && block.audiences.length > 0 ? (
              <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                {block.audiences.map((audience) => {
                  const Icon = audience.icon ? audienceIcons[audience.icon] : null;
                  return (
                    <li
                      key={audience.label}
                      className="flex items-center gap-3 border border-white/15 px-4 py-3"
                    >
                      {Icon ? <Icon className="h-5 w-5 shrink-0 text-orange-light" aria-hidden /> : null}
                      <span className="font-semibold">{audience.label}</span>
                    </li>
                  );
                })}
              </ul>
            ) : null}
            {block.highlight ? (
              <p className="mt-8 max-w-2xl border-t border-white/20 pt-6 text-lg font-semibold leading-relaxed">
                {block.highlight}
              </p>
            ) : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={block.primaryHref}>{block.primaryLabel}</Button>
              {block.secondaryHref && block.secondaryLabel ? (
                <Button href={block.secondaryHref} variant="white">
                  {block.secondaryLabel}
                </Button>
              ) : null}
            </div>
            {block.slogan ? (
              <p className="mt-8 text-sm font-semibold tracking-wide text-white/75">{block.slogan}</p>
            ) : null}
          </div>
        </section>
      );
    case "cta":
      return (
        <aside className="bg-primary px-6 py-8 text-white sm:px-8" aria-label={block.title}>
          {block.eyebrow ? (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange-light">
              {block.eyebrow}
            </p>
          ) : null}
          <h2 className="text-2xl font-bold">{block.title}</h2>
          {block.text ? <p className="mt-3 leading-relaxed text-white/75">{block.text}</p> : null}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href={block.primaryHref}>{block.primaryLabel}</Button>
            {block.secondaryHref && block.secondaryLabel ? (
              <Button href={block.secondaryHref} variant="white">
                {block.secondaryLabel}
              </Button>
            ) : null}
          </div>
        </aside>
      );
    default: {
      const exhaustive: never = block;
      return exhaustive;
    }
  }
}

const fullBleedBlocks = new Set<NewsContentBlock["type"]>([
  "section",
  "imageText",
  "serviceBand",
  "links",
]);

const narrowBlocks = new Set<NewsContentBlock["type"]>([
  "paragraph",
  "heading",
  "list",
  "specs",
  "highlight",
  "quote",
  "cta",
]);

export function NewsBody({ blocks }: { blocks: NewsContentBlock[] }) {
  if (blocks.length === 0) return null;

  return (
    <div>
      {blocks.map((block, index) => (
        <div
          key={index}
          className={
            fullBleedBlocks.has(block.type)
              ? undefined
              : "mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8"
          }
        >
          <div className={narrowBlocks.has(block.type) ? "max-w-3xl" : undefined}>
            <Block block={block} />
          </div>
        </div>
      ))}
    </div>
  );
}
