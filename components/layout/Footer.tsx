import { loadBusinessConfig } from "@/lib/load-business";
import { getFullAddress, getPhoneTel } from "@/lib/business-utils";
import { Link } from "@/lib/i18n/navigation";
import { t, type Locale } from "@/lib/types/business";
import { getLocale, getTranslations } from "next-intl/server";

export async function Footer() {
  const locale = (await getLocale()) as Locale;
  const business = loadBusinessConfig();
  const tFooter = await getTranslations("footer");
  const tNav = await getTranslations("nav");

  return (
    <footer className="border-t border-primary/15 bg-white text-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="font-heading text-xl font-semibold text-primary">
            {t(business.brand.name, locale)}
          </h3>
          <p className="mt-3 text-sm text-muted">
            {t(business.brand.shortDescription, locale)}
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
            {tFooter("quickLinks")}
          </h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-primary">
                {tNav("home")}
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-primary">
                {tNav("products")}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-primary">
                {tNav("about")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary">
                {tNav("contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
            {tNav("contact")}
          </h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>{getFullAddress(business, locale)}</li>
            <li>
              <a href={getPhoneTel(business)} className="font-medium text-primary hover:text-accent">
                {business.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary/10 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {t(business.brand.name, locale)}. {tFooter("rights")}
      </div>
    </footer>
  );
}
