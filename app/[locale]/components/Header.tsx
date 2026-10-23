"use client";

import * as React from "react";
import { useIsMounted } from "./use-is-mounted";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import Image from "next/image";
import { useTheme } from "next-themes";

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const isMounted = useIsMounted();
  const { resolvedTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const t = useTranslations("header.nav");

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = React.useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = React.useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between relative">
          <Link href="/" className="flex items-center">
            <Image
              src={isMounted && resolvedTheme === "dark" ? "/logo_dark.webp" : "/logo_light.webp"}
              alt="HACCOO"
              width={120}
              height={20}
              className="h-5 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            <Link
              href="/#projects"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("projects")}
            </Link>
            <Link
              href="/#team"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("team")}
            </Link>
            <Link
              href="/#contact"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("contact")}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <LocaleSwitcher />
            
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <HiOutlineX className="w-5 h-5" />
              ) : (
                <HiOutlineMenu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-4">
              <Link
                href="/#projects"
                onClick={handleLinkClick}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                {t("projects")}
              </Link>
              <Link
                href="/#team"
                onClick={handleLinkClick}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                {t("team")}
              </Link>
              <Link
                href="/#contact"
                onClick={handleLinkClick}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                {t("contact")}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
