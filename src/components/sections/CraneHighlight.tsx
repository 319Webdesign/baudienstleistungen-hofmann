import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { craneHighlight, craneInquiryHrefPath, craneServicePath } from "@/data/craneService";
import { getCraneCover } from "@/lib/loadCraneMedia";

export function CraneHighlight() {
  const cover = getCraneCover();

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24" id="kranservice">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid items-center gap-10 lg:gap-14 ${
            cover ? "lg:grid-cols-[1.05fr_0.95fr]" : ""
          }`}
        >
          {cover ? (
            <FadeIn direction="from-center-left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-primary shadow-lg">
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </FadeIn>
          ) : null}

          <FadeIn direction={cover ? "from-center-right" : "up"}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange">
              {craneHighlight.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-anthracite sm:text-4xl lg:text-[2.75rem]">
              {craneHighlight.title}
            </h2>
            <span className="mt-4 block h-1 w-14 rounded-full bg-orange" aria-hidden />
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {craneHighlight.description}
            </p>
            <ul className="mt-6 space-y-3">
              {craneHighlight.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-ink sm:text-base">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange/10">
                    <Check className="h-3.5 w-3.5 text-orange" aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={craneServicePath} size="lg">
                Mehr erfahren
              </Button>
              <Button href={craneInquiryHrefPath} variant="outline" size="lg">
                Kraneinsatz anfragen
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
