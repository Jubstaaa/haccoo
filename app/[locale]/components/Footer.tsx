"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { FaInstagram } from "react-icons/fa";
import { useTheme } from "next-themes";
import Image from "next/image";
import * as React from "react";
import { useIsMounted } from "./use-is-mounted";

export function Footer() {
  const isMounted = useIsMounted();
  const { resolvedTheme } = useTheme();
  const currentYear = new Date().getFullYear();
  const t = useTranslations("footer");
  const tContact = useTranslations("contact");

  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <Image
                src={isMounted && resolvedTheme === "dark" ? "/logo_dark.webp" : "/logo_light.webp"}
                alt="HACCOO"
                width={120}
                height={20}
                className="h-5 w-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground max-w-md">
              {t("description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/#projects"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("links.projects")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#team"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("links.team")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("links.contact")}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("links.privacy")}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("links.terms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">{t("links.contact")}</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:info@haccoo.dev"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  info@haccoo.dev
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/haccoo.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                >
                  <FaInstagram className="w-4 h-4" />
                  @haccoo.dev
                </a>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  {tContact("locationValue")}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} HACCOO. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
