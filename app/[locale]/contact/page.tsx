import { ContactInfo, PageHeader } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <>
      <PageHeader title={t("pageTitle")} subtitle={t("pageSubtitle")} />
      <ContactInfo />
      <FAQ />
    </>
  );
}
