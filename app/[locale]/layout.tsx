import { BusinessProvider } from "@/components/providers/BusinessProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { loadBusinessConfig } from "@/lib/load-business";
import { buildJsonLd } from "@/lib/seo";
import { routing } from "@/lib/i18n/routing";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Cormorant_Garamond, DM_Sans, Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-dm-sans",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as "en" | "ar";
  const business = loadBusinessConfig();
  return {
    title: business.seo.title[loc],
    description: business.seo.description[loc],
    keywords: business.seo.keywords[loc],
    openGraph: {
      title: business.seo.title[loc],
      description: business.seo.description[loc],
      locale: loc === "ar" ? "ar_QA" : "en_QA",
      type: "website",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const business = loadBusinessConfig();
  const jsonLd = buildJsonLd(business, locale as "en" | "ar");
  const isRtl = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      className={`${cormorant.variable} ${isRtl ? notoArabic.variable : dmSans.variable} scroll-smooth antialiased`}
      style={
        {
          "--color-primary": business.theme.primary,
          "--color-accent": business.theme.accent,
          "--color-cream": business.theme.cream,
          "--color-foreground": business.theme.foreground,
        } as CSSProperties
      }
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-cream text-foreground">
        <NextIntlClientProvider messages={messages}>
          <BusinessProvider config={business}>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </BusinessProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
