import Image from "next/image";
import type { Service } from "@/data/services";
import { craneMediaAlts, craneServiceSlug } from "@/data/craneService";
import { craneInquiryHref } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function serviceVisual(service: Service): { src: string; alt: string } | null {
  if (service.image) return service.image;
  if (service.slug === craneServiceSlug) {
    return {
      src: "/kranservice/IMG_3792.JPG",
      alt: craneMediaAlts["IMG_3792.JPG"],
    };
  }
  return null;
}

function inquiryHref(service: Service): string {
  return service.slug === craneServiceSlug ? craneInquiryHref : "/kontakt";
}

function RelatedServiceCard({
  service,
  stacked,
}: {
  service: Service;
  stacked: boolean;
}) {
  const visual = serviceVisual(service);

  return (
    <article
      className={cn(
        "overflow-hidden rounded-xl bg-white shadow-[0_8px_30px_rgba(28,31,33,0.06)]",
        stacked
          ? "flex h-full flex-col"
          : "grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]",
      )}
    >
      <div
        className={cn(
          "relative bg-primary",
          stacked ? "aspect-[16/10]" : "h-full min-h-56",
        )}
      >
        {visual ? (
          <Image
            src={visual.src}
            alt={visual.alt}
            fill
            sizes={
              stacked
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                : "(max-width: 768px) 100vw, 28rem"
            }
            className="object-cover"
          />
        ) : null}
      </div>
      <div
        className={cn(
          "flex flex-col justify-center",
          stacked ? "flex-1 p-5 sm:p-6" : "p-6 sm:p-8",
        )}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
          Leistung
        </p>
        <h3
          className={cn(
            "mt-3 font-bold text-anthracite",
            stacked ? "text-xl sm:text-2xl" : "text-2xl",
          )}
        >
          {service.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
        <div
          className={cn(
            "flex flex-col gap-3",
            stacked ? "mt-auto pt-6" : "mt-6 sm:flex-row sm:flex-wrap",
          )}
        >
          <Button
            href={service.href}
            variant="secondary"
            className={stacked ? "w-full" : "w-full sm:w-auto"}
          >
            Mehr über diese Leistung erfahren
          </Button>
          <Button
            href={inquiryHref(service)}
            className={stacked ? "w-full" : "w-full sm:w-auto"}
          >
            Jetzt anfragen
          </Button>
        </div>
      </div>
    </article>
  );
}

export function RelatedServices({ services }: { services: Service[] }) {
  if (services.length === 0) return null;

  const stacked = services.length > 1;
  const gridClass =
    services.length === 2
      ? "mt-8 grid gap-6 sm:grid-cols-2"
      : services.length > 2
        ? "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        : "mt-8";

  return (
    <section
      className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8"
      aria-labelledby="passende-leistungen"
    >
      <h2 id="passende-leistungen" className="text-2xl font-bold text-anthracite sm:text-3xl">
        {services.length === 1 ? "Passende Leistung" : "Passende Leistungen"}
      </h2>
      <div className={gridClass}>
        {services.map((service) => (
          <RelatedServiceCard key={service.id} service={service} stacked={stacked} />
        ))}
      </div>
    </section>
  );
}
