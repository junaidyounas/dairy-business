"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getPhoneTel, getWhatsAppUrl } from "@/lib/business-utils";
import { t, type Locale } from "@/lib/types/business";
import { LinkButton } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { MessageCircle, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export function Hero() {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tCta = useTranslations("cta");

  return (
    <section className="relative min-h-[85vh] overflow-hidden">
      <div className="absolute inset-0">
        <PlaceholderImage
          src={business.images.hero}
          alt={t(business.brand.name, locale)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Strong scrim so text stays readable on any photo */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-sky-900/60" />
      </div>

      <div className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-4 py-24 md:px-8">
        <FadeIn>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-sky-200 drop-shadow-md">
            {t(business.brand.tagline, locale)}
          </p>
          <h1 className="max-w-2xl font-heading text-4xl font-bold leading-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] md:text-6xl">
            {t(business.hero.headline, locale)}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            {t(business.hero.subheadline, locale)}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <LinkButton href={getWhatsAppUrl(business)} variant="whatsapp" external>
              <MessageCircle className="h-5 w-5" />
              {tCta("whatsapp")}
            </LinkButton>
            <LinkButton
              href={getPhoneTel(business)}
              variant="outline"
              className="border-2 border-white bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-primary"
            >
              <Phone className="h-5 w-5" />
              {tCta("call")}
            </LinkButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
