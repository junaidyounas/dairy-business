"use client";

import { useBusiness } from "@/components/providers/BusinessProvider";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { t, type Locale } from "@/lib/types/business";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LanguageToggle } from "./LanguageToggle";

const navItems = [
  { href: "/", key: "home" as const },
  { href: "/products", key: "products" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
];

export function Navbar() {
  const business = useBusiness();
  const locale = useLocale() as Locale;
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-primary/10 bg-white shadow-sm transition-shadow duration-300",
        scrolled && "shadow-md",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={business.images.logo}
            alt={business.brand.name.en}
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <span className="hidden font-heading text-lg font-semibold text-primary sm:block">
            {t(business.brand.name, locale)}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === href ? "text-primary" : "text-foreground/70",
              )}
            >
              {tNav(key)}
            </Link>
          ))}
          <LanguageToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-primary hover:bg-primary/10"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-primary/10 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map(({ href, key }) => (
              <Link
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium",
                  pathname === href
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-primary/5",
                )}
              >
                {tNav(key)}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
