"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { type Locale } from "@/lib/types/business";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export function ReviewsHighlight() {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tSection = useTranslations("sections");

  return (
    <Section className="bg-white">
      <FadeIn>
        <div className="mx-auto max-w-2xl rounded-3xl border border-primary/10 bg-cream p-10 text-center">
          <SectionHeading
            title={tSection("reviews")}
            subtitle={tSection("reviewsSubtitle")}
            className="mb-6"
          />
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-8 w-8 ${i < Math.floor(business.rating) ? "fill-accent text-accent" : "text-primary/20"}`}
              />
            ))}
          </div>
          <p className="mt-4 font-heading text-5xl font-bold text-primary">
            {business.rating}
          </p>
          <p className="mt-2 text-muted">
            {locale === "ar"
              ? `بناءً على ${business.reviewCount} تقييماً`
              : `Based on ${business.reviewCount} reviews`}
          </p>
        </div>
      </FadeIn>
    </Section>
  );
}
