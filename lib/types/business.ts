export type LocaleText = {
  en: string;
  ar: string;
};

export type BusinessTheme = {
  primary: string;
  accent: string;
  cream: string;
  foreground: string;
};

export type BusinessImages = {
  logo: string;
  hero: string;
  about: string;
};

export type ProductCategory = {
  id: string;
  icon: string;
  image: string;
  name: LocaleText;
  description: LocaleText;
};

export type FeaturedProduct = {
  id: string;
  image: string;
  name: LocaleText;
  description: LocaleText;
};

export type WhyChooseUsItem = {
  icon: string;
  title: LocaleText;
  description: LocaleText;
};

export type FaqItem = {
  question: LocaleText;
  answer: LocaleText;
};

export type StoreHours = {
  days: LocaleText;
  hours: LocaleText;
};

export type TrustBadge = {
  icon: string;
  label: LocaleText;
};

export type BusinessSeo = {
  title: LocaleText;
  description: LocaleText;
  keywords: LocaleText;
};

export type BusinessConfig = {
  phone: string;
  whatsapp: string;
  email: string;
  street: string;
  city: string;
  country: string;
  countryCode: string;
  coordinates: { lat: number; lng: number };
  mapUrl: string;
  mapEmbedUrl: string;
  rating: number;
  reviewCount: number;
  theme: BusinessTheme;
  images: BusinessImages;
  brand: {
    name: LocaleText;
    tagline: LocaleText;
    shortDescription: LocaleText;
  };
  hero: {
    headline: LocaleText;
    subheadline: LocaleText;
  };
  categories: ProductCategory[];
  featuredProducts: FeaturedProduct[];
  about: {
    title: LocaleText;
    paragraphs: LocaleText[];
  };
  whyChooseUs: WhyChooseUsItem[];
  faq: FaqItem[];
  hours: StoreHours[];
  hoursNote: LocaleText;
  seo: BusinessSeo;
  trustBadges: TrustBadge[];
};

export type Locale = "en" | "ar";

export function t(text: LocaleText, locale: Locale): string {
  return text[locale];
}
