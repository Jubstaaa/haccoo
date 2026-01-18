"use client";

import { useRouter, usePathname } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { useTransition } from "react";

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [isPending, startTransition] = useTransition();

  const currentLocale = params.locale as string;

  const handleLocaleChange = (newLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleLocaleChange("tr")}
        disabled={isPending}
        className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
          currentLocale === "tr"
            ? "bg-foreground text-background"
            : "text-foreground/60 hover:text-foreground hover:bg-foreground/10"
        }`}
      >
        TR
      </button>
      <button
        onClick={() => handleLocaleChange("en")}
        disabled={isPending}
        className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
          currentLocale === "en"
            ? "bg-foreground text-background"
            : "text-foreground/60 hover:text-foreground hover:bg-foreground/10"
        }`}
      >
        EN
      </button>
    </div>
  );
}
