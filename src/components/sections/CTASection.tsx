import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

type CTASectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  footnote?: string;
};

export function CTASection({
  eyebrow = "Nächster Schritt",
  title = "Sie planen ein Bauprojekt?",
  description,
  primaryHref = "/kontakt",
  primaryLabel = "Projekt anfragen",
  secondaryHref = siteConfig.contact.phoneHref,
  secondaryLabel = "Jetzt anrufen",
  footnote,
}: CTASectionProps = {}) {
  const text =
    description ??
    `Beschreiben Sie kurz Ihr Vorhaben. ${siteConfig.owner} meldet sich persönlich bei Ihnen und bespricht die nächsten Schritte.`;

  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-orange/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-light">
            {eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <span
            className="mx-auto mt-4 block h-1 w-14 rounded-full bg-orange"
            aria-hidden
          />
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {text}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={primaryHref} size="lg">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} size="lg" variant="white">
              {secondaryHref.startsWith("tel:") ? (
                <Phone className="h-5 w-5" aria-hidden />
              ) : null}
              {secondaryLabel}
            </Button>
          </div>
          {footnote ? (
            <p className="mt-8 text-sm font-semibold tracking-wide text-white/80">{footnote}</p>
          ) : null}
        </FadeIn>
      </div>
    </section>
  );
}
