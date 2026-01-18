import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, getMessages, setRequestLocale } from "next-intl/server";
import { Providers } from "./components/Providers";
import "../globals.css";
import { routing } from "@/i18n/routing";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://haccoo.dev";
const siteName = "Haccoo";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  // Default locale (en) için prefix yok, diğerleri için var
  const isDefaultLocale = locale === routing.defaultLocale;
  const canonicalUrl = isDefaultLocale ? siteUrl : `${siteUrl}/${locale}`;

  const alternateLanguages: Record<string, string> = {};
  routing.locales.forEach((loc) => {
    const isDefault = loc === routing.defaultLocale;
    alternateLanguages[loc] = isDefault ? siteUrl : `${siteUrl}/${loc}`;
  });

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t("title"),
      template: `%s | ${siteName}`,
    },
    description: t("description"),
    keywords: t("keywords").split(", "),
    authors: [
      { name: "Hakan Berk Balcılar", url: "https://hakanberkbalcilar-com.vercel.app" },
      { name: "İlker Balcılar", url: "https://ilkerbalcilar.com" },
    ],
    creator: "Haccoo",
    publisher: "Haccoo",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
      languages: alternateLanguages,
    },
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? "en_US" : "tr_TR",
      url: canonicalUrl,
      siteName,
      title: t("title"),
      description: t("description"),
      images: [
        {
          url: `${siteUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [`${siteUrl}/og-image.png`],
      creator: "@haccoodev",
    },
    icons: {
      icon: "/icon.svg",
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.json",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = await getMessages({ locale });
  const t = await getTranslations({ locale, namespace: "metadata" });

  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Haccoo",
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    description: t("description"),
    founders: [
      {
        "@type": "Person",
        name: "Hakan Berk Balcılar",
        url: "https://hakanberkbalcilar-com.vercel.app",
        jobTitle: "Co-Founder & Mobile Developer",
      },
      {
        "@type": "Person",
        name: "İlker Balcılar",
        url: "https://ilkerbalcilar.com",
        jobTitle: "Co-Founder & Full-Stack Developer",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "info@haccoo.dev",
      contactType: "customer service",
    },
    sameAs: [
      "https://www.instagram.com/haccoo.dev/",
      "https://github.com/hakanberkbalcilar",
      "https://github.com/Jubstaaa",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Istanbul",
      addressCountry: "TR",
    },
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://avatars.githubusercontent.com" />
        <link rel="dns-prefetch" href="https://avatars.githubusercontent.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>
            {children}
            <GoogleAnalytics gaId="G-K38YCV38KM" />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
