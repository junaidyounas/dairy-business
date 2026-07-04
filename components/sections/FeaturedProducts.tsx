"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { getWhatsAppUrl } from "@/lib/business-utils";
import { t, type Locale } from "@/lib/types/business";
import { Link } from "@/lib/i18n/navigation";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

type Props = {
  limit?: number;
  showViewAll?: boolean;
};

export function FeaturedProducts({ limit, showViewAll = false }: Props) {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tSection = useTranslations("sections");
  const tProducts = useTranslations("products");
  const tCta = useTranslations("cta");
  const products = limit
    ? business.featuredProducts.slice(0, limit)
    : business.featuredProducts;

  return (
    <Section className="bg-white">
      <SectionHeading
        title={tSection("featuredProducts")}
        subtitle={tSection("featuredProductsSubtitle")}
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, i) => (
          <FadeIn key={product.id} delay={i * 0.08}>
            <article className="overflow-hidden rounded-2xl border border-primary/10 bg-cream transition-shadow hover:shadow-md">
              <div className="relative h-44">
                <PlaceholderImage
                  src={product.image}
                  alt={t(product.name, locale)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold text-primary">
                  {t(product.name, locale)}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {t(product.description, locale)}
                </p>
                <a
                  href={getWhatsAppUrl(
                    business,
                    locale === "ar"
                      ? `مرحباً، أود طلب: ${t(product.name, locale)}`
                      : `Hi, I'd like to order: ${t(product.name, locale)}`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#25D366] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  {tProducts("orderNote")}
                </a>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
      {showViewAll && (
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90"
          >
            {tCta("viewAllProducts")}
          </Link>
        </div>
      )}
    </Section>
  );
}
