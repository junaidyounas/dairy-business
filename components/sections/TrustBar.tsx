"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { t, type Locale } from "@/lib/types/business";
import { FadeIn } from "@/components/motion/FadeIn";
import { Award, Leaf, MapPin, Star, Users } from "lucide-react";
import { useLocale } from "next-intl";

const iconMap = {
  star: Star,
  users: Users,
  "map-pin": MapPin,
  leaf: Leaf,
  award: Award,
};

export function TrustBar() {
  const business = useBusiness();
  const locale = useLocale() as Locale;

  return (
    <section className="border-b border-primary/10 bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-4 md:gap-12 md:px-8">
        {business.trustBadges.map((badge, i) => {
          const Icon = iconMap[badge.icon as keyof typeof iconMap] ?? Star;
          return (
            <FadeIn key={badge.icon} delay={i * 0.1}>
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <Icon className="h-5 w-5 text-accent" />
                <span>{t(badge.label, locale)}</span>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
