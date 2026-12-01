"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, MessageCircle, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { trackContact } from "@/lib/meta-pixel";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: { bn: "হোম", en: "Home" } },
    { href: "/courses", label: { bn: "কোর্সসমূহ", en: "Courses" } },
    { href: "/about", label: { bn: "আমাদের সম্পর্কে", en: "About" } },
    { href: "/contact", label: { bn: "যোগাযোগ", en: "Contact" } },
  ];

  const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    lang === "bn"
      ? "আসসালামু আলাইকুম, আমি সরলরেখা একাডেমির কোর্স সম্পর্কে জানতে চাই।"
      : "Hello, I would like to know more about Sorolrekha Academy courses."
  )}`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-gold/70 shadow-sm transition-transform duration-200 group-hover:scale-105">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpg"
              alt="Sorolrekha Academy Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-tight text-ink sm:text-lg">
              {t(SITE_CONFIG.brandName)}
            </span>
            <span className="block font-mono text-[11px] font-medium text-gold-dark">
              NU HONOURS MATH · EST. {SITE_CONFIG.foundedYear}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-ink text-paper"
                    : "text-ink/80 hover:bg-paper-muted hover:text-ink"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 bg-white px-3 py-2 text-xs font-bold text-ink transition hover:border-gold hover:bg-paper-muted cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-gold-dark" />
            <span>{lang === "bn" ? "EN" : "বাংলা"}</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact("whatsapp")}
            className="inline-flex items-center gap-2 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-hover active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{lang === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-lg border border-ink/15 bg-white px-2.5 py-1.5 text-xs font-bold text-ink"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-gold-dark" />
            <span>{lang === "bn" ? "EN" : "বাংলা"}</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink/15 bg-white text-ink"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-ink/10 bg-paper px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-ink text-paper"
                      : "text-ink/80 hover:bg-paper-muted"
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp")}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-crimson px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? `হোয়াটসঅ্যাপ (${SITE_CONFIG.contact.phoneDisplay})`
                  : `WhatsApp (${SITE_CONFIG.contact.phoneDisplay})`}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
