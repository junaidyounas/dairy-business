"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { t, type Locale } from "@/lib/types/business";
import { Link } from "@/lib/i18n/navigation";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { useLocale, useTranslations } from "next-intl";

export function AboutPreview() {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tSection = useTranslations("sections");
  const tCta = useTranslations("cta");
  const firstParagraph = business.about.paragraphs[0];

  return (
    <Section className="bg-cream">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <FadeIn>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <PlaceholderImage
              src={business.images.about}
              alt={t(business.about.title, locale)}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <SectionHeading
            title={tSection("aboutPreview")}
            centered={false}
            className="mb-6"
          />
          <h3 className="font-heading text-2xl font-semibold text-primary md:text-3xl">
            {t(business.about.title, locale)}
          </h3>
          <p className="mt-4 text-muted leading-relaxed">
            {t(firstParagraph, locale)}
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-accent"
          >
            {tCta("learnMore")} →
          </Link>
        </FadeIn>
      </div>
    </Section>
  );
}

export function AboutContent() {
  const business = useBusiness();
  const locale = useLocale() as Locale;

  return (
    <Section className="bg-cream">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl font-semibold text-primary md:text-4xl">
            {t(business.about.title, locale)}
          </h2>
          <div className="mt-6 space-y-4 text-muted leading-relaxed">
            {business.about.paragraphs.map((para) => (
              <p key={para.en}>{t(para, locale)}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <PlaceholderImage
            src={business.images.about}
            alt={t(business.about.title, locale)}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
