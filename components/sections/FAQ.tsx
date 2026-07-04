"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { t, type Locale } from "@/lib/types/business";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function FAQ() {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tSection = useTranslations("sections");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section className="bg-cream">
      <SectionHeading title={tSection("faq")} />
      <div className="mx-auto max-w-3xl space-y-3">
        {business.faq.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <FadeIn key={item.question.en} delay={i * 0.05}>
              <div className="overflow-hidden rounded-xl border border-primary/10 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-semibold text-primary"
                >
                  {t(item.question, locale)}
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 transition-transform",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-primary/10 px-5 py-4 text-sm text-muted leading-relaxed">
                    {t(item.answer, locale)}
                  </div>
                )}
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
