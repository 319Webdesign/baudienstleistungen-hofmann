import Image from "next/image";
import type { Service } from "@/data/services";
import { craneMediaAlts, craneServiceSlug } from "@/data/craneService";
import { craneInquiryHref } from "@/data/content";
import { Button } from "@/components/ui/Button";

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

export function RelatedServices({ services }: { services: Service[] }) {
  if (services.length === 0) return null;

  return (
    <section className="mx-auto mt-16 max-w-5xl px-4 sm:px-6 lg:px-8" aria-labelledby="passende-leistungen">
      <h2 id="passende-leistungen" className="text-2xl font-bold text-anthracite sm:text-3xl">
        {services.length === 1 ? "Passende Leistung" : "Passende Leistungen"}
      </h2>
      <div className="mt-8 space-y-6">
        {services.map((service) => {
          const visual = serviceVisual(service);
          return (
            <article
              key={service.id}
              className="grid overflow-hidden rounded-xl bg-white shadow-[0_8px_30px_rgba(28,31,33,0.06)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
            >
              <div className="relative h-full min-h-56 bg-primary">
                {visual ? (
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 28rem"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Leistung
                </p>
                <h3 className="mt-3 text-2xl font-bold text-anthracite">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button href={service.href} variant="secondary" className="w-full sm:w-auto">
                    Mehr über diese Leistung erfahren
                  </Button>
                  <Button href={inquiryHref(service)} className="w-full sm:w-auto">
                    Jetzt anfragen
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
