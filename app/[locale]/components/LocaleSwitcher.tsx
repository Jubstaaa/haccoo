"use client";

import { useLocale } from "next-intl";
import {  usePathname, Link } from "@/i18n/navigation";

const languages = [
  { code: "en", name: "EN" },
  { code: "tr", name: "TR" },
];

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  console.log(locale)

  return (
    <div className="flex items-center gap-1">
      {languages.map((lang) => (
        <Link
          key={lang.code}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            locale === lang.code
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
          href={pathname}
          locale={lang.code}
        >
          {lang.name}
        </Link>
      ))}
    </div>
  );
}
