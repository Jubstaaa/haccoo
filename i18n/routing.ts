import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "tr"],
  defaultLocale: "en",
  // Static export has no middleware, so every locale needs an explicit prefix.
  localePrefix: "always",
});
