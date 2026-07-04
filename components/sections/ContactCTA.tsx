"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getPhoneTel, getWhatsAppUrl } from "@/lib/business-utils";
import { t, type Locale } from "@/lib/types/business";
import { LinkButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export function ContactCTA() {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tSection = useTranslations("sections");
  const tCta = useTranslations("cta");

  return (
    <Section className="bg-cream">
      <FadeIn>
        <div className="rounded-3xl border border-primary/15 bg-gradient-to-br from-primary to-sky-600 px-8 py-12 text-center text-white shadow-lg md:px-16 md:py-16">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            {tSection("contactCta")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            {t(business.brand.shortDescription, locale)}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <LinkButton href={getWhatsAppUrl(business)} variant="whatsapp" external>
              <MessageCircle className="h-5 w-5" />
              {tCta("whatsapp")}
            </LinkButton>
            <LinkButton href={getPhoneTel(business)} variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Phone className="h-5 w-5" />
              {tCta("call")}
            </LinkButton>
            <LinkButton href={business.mapUrl} variant="secondary" external>
              <MapPin className="h-5 w-5" />
              {tCta("viewMap")}
            </LinkButton>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
