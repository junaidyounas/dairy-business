"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { t, type Locale } from "@/lib/types/business";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { Award, Leaf, MapPin, MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

const iconMap = {
  leaf: Leaf,
  award: Award,
  "map-pin": MapPin,
  "message-circle": MessageCircle,
};

export function WhyChooseUs() {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tSection = useTranslations("sections");

  return (
    <Section className="bg-cream">
      <SectionHeading
        title={tSection("whyChooseUs")}
        subtitle={tSection("whyChooseUsSubtitle")}
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {business.whyChooseUs.map((item, i) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Leaf;
          return (
            <FadeIn key={item.title.en} delay={i * 0.1}>
              <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
                <Icon className="mb-4 h-8 w-8 text-primary" />
                <h3 className="font-heading text-lg font-semibold text-primary">
                  {t(item.title, locale)}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {t(item.description, locale)}
                </p>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
