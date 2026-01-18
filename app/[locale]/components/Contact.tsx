import * as React from "react";
import { useTranslations } from "next-intl";
import { FaInstagram } from "react-icons/fa";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Contact methods */}
        <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {/* Email */}
          <a
            href="mailto:info@haccoo.dev"
            className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-secondary/50 transition-colors group"
          >
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[hsl(var(--brand-primary))] to-[hsl(var(--brand-secondary))] flex items-center justify-center mb-4">
              <HiOutlineMail className="w-8 h-8 text-white" />
            </div>
            <div className="font-medium mb-1">Email</div>
            <div className="text-sm text-muted-foreground group-hover:text-[hsl(var(--brand-primary))] transition-colors">
              info@haccoo.dev
            </div>
          </a>

          {/* Location */}
          <div className="flex flex-col items-center text-center p-6 rounded-xl">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[hsl(var(--brand-secondary))] to-[hsl(var(--brand-accent))] flex items-center justify-center mb-4">
              <HiOutlineLocationMarker className="w-8 h-8 text-white" />
            </div>
            <div className="font-medium mb-1">{t("location")}</div>
            <div className="text-sm text-muted-foreground">
              {t("locationValue")}
            </div>
          </div>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/haccoo.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-secondary/50 transition-colors group"
          >
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[hsl(var(--brand-accent))] to-[hsl(var(--brand-primary))] flex items-center justify-center mb-4">
              <FaInstagram className="w-8 h-8 text-white" />
            </div>
            <div className="font-medium mb-1">Instagram</div>
            <div className="text-sm text-muted-foreground group-hover:text-[hsl(var(--brand-primary))] transition-colors">
              @haccoo.dev
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
