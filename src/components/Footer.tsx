"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, Youtube, Facebook, Smartphone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { trackContact } from "@/lib/meta-pixel";

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-chalkboard text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-full ring-2 ring-gold/80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.jpg"
                  alt="Sorolrekha Academy Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-white">
                  {t(SITE_CONFIG.brandName)}
                </p>
                <p className="font-mono text-xs text-gold-light">
                  ESTABLISHED {SITE_CONFIG.foundedYear} · CHANDPUR, BD
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {t(SITE_CONFIG.antiMemorizationMotto)}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-gold/60 hover:bg-white/10"
              >
                <Facebook className="h-4 w-4 text-gold-light" />
                Facebook
              </a>
              <a
                href={SITE_CONFIG.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-gold/60 hover:bg-white/10"
              >
                <Youtube className="h-4 w-4 text-red-400" />
                YouTube
              </a>
              <a
                href={SITE_CONFIG.contact.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-gold/60 hover:bg-white/10"
              >
                <Smartphone className="h-4 w-4 text-emerald-400" />
                Android App
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">
              {lang === "bn" ? "কুইক লিংক" : "Quick Links"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-white">
                  {lang === "bn" ? "হোম" : "Home"}
                </Link>
              </li>
              <li>
                <Link href="/courses" className="transition hover:text-white">
                  {lang === "bn" ? "সকল কোর্স" : "All Courses"}
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/nu-honours-1st-year-complete-math"
                  className="transition hover:text-white"
                >
                  {lang === "bn" ? "অনার্স ১ম বর্ষ" : "Honours 1st Year"}
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/nu-honours-3rd-year-complete-math"
                  className="transition hover:text-white"
                >
                  {lang === "bn" ? "অনার্স ৩য় বর্ষ" : "Honours 3rd Year"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  {lang === "bn" ? "আমাদের সম্পর্কে" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  {lang === "bn" ? "যোগাযোগ" : "Contact"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">
              {lang === "bn" ? "যোগাযোগ" : "Contact"}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <a
                  href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
                  onClick={() => trackContact("phone")}
                  className="font-mono text-slate-200 hover:text-white"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="break-all hover:text-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <span>{t(SITE_CONFIG.location)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Sorolrekha Academy (সরলরেখা একাডেমি).{" "}
            {lang === "bn" ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}
          </p>
          <p className="font-mono text-[11px]">
            National University Honours Mathematics · 1st–4th Year
          </p>
        </div>
      </div>
    </footer>
  );
}
