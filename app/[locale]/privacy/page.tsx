import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { routing } from "@/i18n/routing";

const siteUrl = "https://haccoo.dev";
const email = "info@haccoo.dev";

interface Section {
  title: string;
  paragraphs: string[];
  items?: string[];
  links?: { label: string; href: string }[];
}

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy.metadata" });

  const languages: Record<string, string> = {
    "x-default": `${siteUrl}/${routing.defaultLocale}/privacy/`,
  };
  routing.locales.forEach((loc) => {
    languages[loc] = `${siteUrl}/${loc}/privacy/`;
  });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${siteUrl}/${locale}/privacy/`,
      languages,
    },
  };
}

function withEmailLink(text: string) {
  return text.split(email).flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <a
            key={index}
            href={`mailto:${email}`}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {email}
          </a>,
          part,
        ]
  );
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "privacy" });
  const sections = t.raw("sections") as Section[];

  return (
    <>
      <Header />
      <main className="container mx-auto px-6 pt-32 pb-20">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            {t("title")}
          </h1>
          <p className="text-sm text-muted-foreground mb-10">
            {t("effective")}
          </p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            {t("intro")}
          </p>

          {sections.map((section) => (
            <section key={section.title} className="mb-10">
              <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-muted-foreground leading-relaxed mb-3"
                >
                  {withEmailLink(paragraph)}
                </p>
              ))}
              {section.items && (
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  {section.items.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.links && (
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground underline underline-offset-4"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
