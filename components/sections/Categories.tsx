"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { t, type Locale } from "@/lib/types/business";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  Beef,
  Drumstick,
  Milk,
  ShoppingBasket,
  CircleDot,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

const iconMap = {
  cheese: CircleDot,
  milk: Milk,
  drumstick: Drumstick,
  beef: Beef,
  "shopping-basket": ShoppingBasket,
};

export function Categories() {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tSection = useTranslations("sections");

  return (
    <Section className="bg-cream">
      <SectionHeading
        title={tSection("categories")}
        subtitle={tSection("categoriesSubtitle")}
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {business.categories.map((cat, i) => {
          const Icon = iconMap[cat.icon as keyof typeof iconMap] ?? Milk;
          return (
            <FadeIn key={cat.id} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="relative h-48 overflow-hidden">
                  <PlaceholderImage
                    src={cat.image}
                    alt={t(cat.name, locale)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="mb--2 flex items-center gap-2">
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="font-heading text-xl font-semibold text-primary">
                      {t(cat.name, locale)}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {t(cat.description, locale)}
                  </p>
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}

export function CategoriesGrid() {
  return <Categories />;
}
