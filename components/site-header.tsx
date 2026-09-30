"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { profile } from "@/lib/profile";

export function SiteHeader() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();

  const links = [
    { href: "/#work" as const, label: t("work") },
    { href: "/#experience" as const, label: t("experience") },
    { href: "/#contact" as const, label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <a href="#content" className="skip">
        {t("skip")}
      </a>
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-sm tracking-tight whitespace-nowrap"
        >
          {profile.name}
        </Link>
        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm md:flex" aria-label={t("sections")}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-signal">
                {link.label}
              </Link>
            ))}
          </nav>
          <nav className="flex items-center gap-3 text-xs tracking-[0.16em]" aria-label={t("language")}>
            {routing.locales.map((code) => {
              const current = code === locale;
              return (
                <Link
                  key={code}
                  href={pathname}
                  locale={code}
                  scroll={false}
                  hrefLang={code}
                  lang={code}
                  aria-current={current ? "page" : undefined}
                  className={current ? "text-signal" : "text-mute hover:text-bone"}
                >
                  {code.toUpperCase()}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      <nav
        className="mx-auto flex w-full max-w-[1120px] gap-5 border-t border-line px-5 py-3 text-sm md:hidden"
        aria-label={t("sections")}
      >
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-signal">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
