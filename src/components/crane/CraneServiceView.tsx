import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Check,
  ChevronRight,
  Hammer,
  HardHat,
  Home,
  Layers,
  MessageSquare,
  Radio,
  Ruler,
  Shovel,
  Truck,
  Weight,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImageCarousel } from "@/components/ui/ImageCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  craneAudiences,
  craneFaqs,
  craneFlexibility,
  craneHero,
  craneInquiryHrefPath,
  craneProcess,
  craneSpecNote,
  craneSpecs,
  craneStaffNotice,
  craneStats,
  craneUseCaseGroups,
} from "@/data/craneService";
import type { CraneMedia } from "@/lib/loadCraneMedia";

const statIcons: Record<(typeof craneStats)[number]["id"], LucideIcon> = {
  reichweite: Ruler,
  anhaenger: Truck,
  hubmoment: Weight,
  funk: Radio,
  autark: Zap,
};

const useCaseIcons: Record<(typeof craneUseCaseGroups)[number]["id"], LucideIcon> =
  {
    garten: Shovel,
    tiefbau: Layers,
    hochbau: Building2,
    dach: Hammer,
    logistik: Truck,
    individuell: MessageSquare,
  };

const audienceIcons: Record<(typeof craneAudiences)[number]["id"], LucideIcon> =
  {
    privat: Home,
    handwerk: HardHat,
    gewerbe: Building2,
  };

const sectionClass = "scroll-mt-[calc(var(--header-height)+1rem)]";

type CraneServiceViewProps = {
  media: CraneMedia;
};

export function CraneServiceView({ media }: CraneServiceViewProps) {
  return (
    <>
      <CraneHero image={media.cover} />
      <CraneStats />
      <CraneFlexibility image={media.detailImage} />
      <CraneUseCases />
      <CraneSpecs image={media.specImage} />
      <CraneAudiences />
      {media.gallery.length > 0 ? <CraneGallery items={media.gallery} /> : null}
      <CraneProcess />
      <CraneFaq />
    </>
  );
}

function CraneHero({ image }: { image: CraneMedia["cover"] }) {
  const taglineParts = craneHero.tagline
    .split(". ")
    .map((part) => part.replace(/\.$/, ""));

  return (
    <section className="overflow-hidden bg-primary text-white">
      <div
        className={
          image
            ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,36rem)] lg:items-center"
            : undefined
        }
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:mx-0 lg:max-w-none lg:py-16 lg:pr-12 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+2rem))]">
          <nav aria-label="Brotkrumen" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-white/65">
              <li>
                <Link href="/" className="transition-colors hover:text-orange-light">
                  Startseite
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                <Link
                  href="/leistungen"
                  className="transition-colors hover:text-orange-light"
                >
                  Leistungen
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                <span className="text-white/90">Mobiler Kranservice</span>
              </li>
            </ol>
          </nav>

          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-light">
            {craneHero.eyebrow}
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-[3.35rem]">
            {craneHero.title}
          </h1>
          <span className="mt-5 block h-1 w-14 rounded-full bg-orange" aria-hidden />
          <p className="mt-5 text-lg font-semibold text-white sm:text-xl">
            {craneHero.action}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {craneHero.description}
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/70">
            {craneHero.lead}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={craneInquiryHrefPath} size="lg">
              Kraneinsatz anfragen
            </Button>
            <Button
              href="#einsatzmoeglichkeiten"
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white hover:text-primary"
            >
              Einsatzmöglichkeiten entdecken
            </Button>
          </div>

          <ul className="mt-8 flex max-w-2xl flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
            {taglineParts.map((part) => (
              <li key={part} className="flex items-center gap-2 text-sm text-white/75">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                {part}
              </li>
            ))}
          </ul>
        </div>

        {image ? (
          <div className="relative aspect-[3/4] w-full self-center">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 36rem"
              className="object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function CraneStats() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Technik"
            title="Kennzahlen des Fassi F40"
            description="Die Werte beschreiben den Krananhänger und die Hubmomentklasse. Sie sind keine Zusage einer bestimmten Traglast."
          />
        </FadeIn>

        <dl className="mt-12 grid gap-px overflow-hidden rounded-xl bg-primary/10 sm:grid-cols-2 lg:grid-cols-5">
          {craneStats.map((stat, index) => {
            const Icon = statIcons[stat.id];
            return (
              <FadeIn key={stat.id} delay={index * 60} as="div" className="bg-white">
                <div className="flex h-full flex-col px-5 py-6 sm:px-6">
                  <dt>
                    <Icon className="h-5 w-5 text-orange" aria-hidden />
                    <span className="mt-4 block font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-anthracite">
                      {stat.label}
                    </span>
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed text-muted">
                    {stat.text}
                  </dd>
                </div>
              </FadeIn>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

function CraneFlexibility({ image }: { image: CraneMedia["detailImage"] }) {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <div
        className={`mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:px-8 ${
          image ? "lg:grid-cols-[1.05fr_0.95fr]" : ""
        }`}
      >
        <FadeIn>
          <SectionHeading
            eyebrow="Einsatz"
            title={craneFlexibility.title}
            description={craneFlexibility.intro}
          />
          <div className="mt-6 max-w-3xl space-y-4">
            {craneFlexibility.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {craneFlexibility.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-ink sm:text-base">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange/10">
                  <Check className="h-3.5 w-3.5 text-orange" aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted">
            {craneFlexibility.region}
          </p>
        </FadeIn>

        {image ? (
          <FadeIn delay={80}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}

function CraneUseCases() {
  return (
    <section
      id="einsatzmoeglichkeiten"
      className={`bg-white py-16 sm:py-20 lg:py-24 ${sectionClass}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Leistungen"
            title="Einsatzmöglichkeiten und Dienstleistungen"
            description="Heben, versetzen und montieren – vom privaten Garten bis zur innerstädtischen Baustelle. Jeder Einsatz wird anhand von Material, Zufahrt und Platzverhältnissen geprüft."
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {craneUseCaseGroups.map((group, index) => {
            const Icon = useCaseIcons[group.id];
            return (
              <FadeIn key={group.id} delay={index * 70} as="article" className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-primary/10 bg-surface p-6 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-anthracite">
                    {group.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{group.text}</p>
                  {group.items.length > 0 ? (
                    <ul className="mt-5 space-y-2">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-ink sm:text-base">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="mt-6">
                      <Button href={craneInquiryHrefPath}>Kraneinsatz anfragen</Button>
                    </div>
                  )}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CraneSpecs({ image }: { image: CraneMedia["specImage"] }) {
  return (
    <section
      id="technik"
      className={`bg-surface py-16 sm:py-20 lg:py-24 ${sectionClass}`}
    >
      <div
        className={`mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:px-8 ${
          image ? "lg:grid-cols-[0.9fr_1.1fr]" : ""
        }`}
      >
        {image ? (
          <FadeIn>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-lg lg:aspect-[4/5]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        ) : null}

        <FadeIn delay={image ? 80 : 0}>
          <SectionHeading
            eyebrow="Ausstattung"
            title="Moderne Technik für flexible Kraneinsätze"
            description="Technische Angaben zum Fassi F40 auf dem Tandem-Krananhänger. Es sind keine weiteren Leistungswerte hinterlegt."
          />

          <div className="mt-8 overflow-hidden rounded-xl border border-primary/10 bg-white">
            <table className="w-full text-left">
              <caption className="sr-only">
                Technische Daten des Fassi F40 Ladekrans
              </caption>
              <tbody>
                {craneSpecs.map((row) => (
                  <tr key={row.label} className="border-b border-primary/8 last:border-b-0">
                    <th
                      scope="row"
                      className="w-[46%] px-4 py-3.5 text-sm font-semibold text-muted sm:px-6 sm:py-4 sm:text-base"
                    >
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5 text-sm font-medium text-anthracite sm:px-6 sm:py-4 sm:text-base">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            {craneSpecNote}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function CraneAudiences() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Zielgruppen"
            title="Für wen eignet sich der Kranservice?"
            description="Der mobile Kranservice mit Bedienpersonal richtet sich an Privatkunden, Handwerksbetriebe und gewerbliche Baustellen."
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {craneAudiences.map((audience, index) => {
            const Icon = audienceIcons[audience.id];
            return (
              <FadeIn key={audience.id} delay={index * 70} as="article" className="h-full">
                <div className="h-full rounded-xl border border-primary/10 bg-surface p-6 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-anthracite">
                    {audience.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{audience.text}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn className="mt-8">
          <div className="rounded-xl bg-primary px-6 py-6 text-white sm:px-8 sm:py-7">
            <p className="text-lg font-bold leading-snug sm:text-xl">
              {craneStaffNotice.title}
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base">
              {craneStaffNotice.text}
            </p>
          </div>
        </FadeIn>

        <p className="mt-8 text-sm text-muted">
          Weitere Bauleistungen finden Sie in der{" "}
          <Link
            href="/leistungen"
            className="font-semibold text-primary underline-offset-2 hover:text-orange hover:underline"
          >
            Leistungsübersicht
          </Link>
          . Der direkte Weg zur Anfrage ist die Seite{" "}
          <Link
            href={craneInquiryHrefPath}
            className="font-semibold text-primary underline-offset-2 hover:text-orange hover:underline"
          >
            Kontakt
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function CraneGallery({ items }: { items: CraneMedia["gallery"] }) {
  return (
    <section
      id="galerie"
      className={`bg-surface py-16 sm:py-20 lg:py-24 ${sectionClass}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Einblicke"
            title="Unser mobiler Kranservice im Einsatz"
            description="Originalbilder und Einsatzvideos des Fassi F40. Videos starten ohne Ton und werden erst beim Ansehen geladen."
          />
        </FadeIn>
        <FadeIn className="mt-10" delay={60}>
          <ImageCarousel items={items} />
        </FadeIn>
      </div>
    </section>
  );
}

function CraneProcess() {
  return (
    <section
      id="ablauf"
      className={`bg-white py-16 sm:py-20 lg:py-24 ${sectionClass}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Ablauf"
            title="Ablauf einer Anfrage"
            description="So kann ein Kraneinsatz ablaufen. Reaktionszeiten und Verfügbarkeit sprechen wir individuell ab und sagen sie hier nicht fest zu."
          />
        </FadeIn>

        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {craneProcess.map((step, index) => (
            <FadeIn key={step.step} delay={index * 70} as="li" className="h-full">
              <div className="h-full rounded-xl border border-primary/10 bg-surface p-6 sm:p-8">
                <span className="font-display text-3xl font-bold text-orange">
                  {step.step}
                </span>
                <h3 className="mt-4 text-xl font-bold text-anthracite">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
              </div>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CraneFaq() {
  return (
    <section id="faq" className={`bg-surface py-16 sm:py-20 lg:py-24 ${sectionClass}`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:px-8">
        <FadeIn className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]">
          <SectionHeading
            eyebrow="FAQ"
            title="Häufige Fragen zum mobilen Kranservice"
            description="Antworten zu Reichweite, Bedienpersonal, Stromversorgung und zur Anfrage. Traglast und Kosten prüfen wir am konkreten Vorhaben."
          />
        </FadeIn>
        <FadeIn delay={80}>
          <Accordion items={craneFaqs} />
        </FadeIn>
      </div>
    </section>
  );
}
