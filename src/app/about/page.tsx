"use client";

import Link from "next/link";
import { ArrowRight, Facebook, Smartphone, Youtube, Award, Target } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="pb-20">
      <section className="math-grid-dark border-b border-white/10 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-gold/80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Sorolrekha Academy Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold-light">
                ESTABLISHED {SITE_CONFIG.foundedYear} · CHANDPUR, BANGLADESH
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                {t(SITE_CONFIG.brandName)}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                {t(SITE_CONFIG.tagline)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-14 sm:px-6 space-y-10">
        <div className="rounded-2xl border border-ink/10 bg-white p-7">
          <div className="flex items-center gap-2.5 text-gold-dark">
            <Target className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-ink">
              {lang === "bn" ? "আমাদের লক্ষ্য ও দর্শন" : "Our Mission & Teaching Philosophy"}
            </h2>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {lang === "bn"
              ? "২০১৯ সাল থেকে সরলরেখা একাডেমি জাতীয় বিশ্ববিদ্যালয়ের অনার্স গণিত বিভাগের ১ম থেকে ৪র্থ বর্ষের শিক্ষার্থীদের জন্য কাজ করে যাচ্ছে। আমাদের মূল বিশ্বাস একটাই — গণিত মুখস্থ করার বিষয় নয়। ব্যাসিকের নামে মুখস্থ গেলানো কোর্সের বিপরীতে আমরা প্রতিটি অধ্যায়, থিওরেম এবং বোর্ড প্রশ্ন যৌক্তিকভাবে শেখাই।"
              : "Since 2019, Sorolrekha Academy has supported National University Honours Mathematics students from 1st to 4th Year. We believe mathematics should never be memorized blindly. Every chapter, proof, and board question is taught with clear intuition."}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <a
            href={SITE_CONFIG.contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-gold hover:shadow-md"
          >
            <Facebook className="h-6 w-6 text-blue-600" />
            <h3 className="mt-3 font-display text-base font-bold text-ink">
              Facebook Page
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              {lang === "bn"
                ? "১৬,৭০০+ ফলোয়ার · নিয়মিত লাইভ ও আপডেট"
                : "16,700+ followers · Regular live classes & updates"}
            </p>
          </a>

          <a
            href={SITE_CONFIG.contact.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-gold hover:shadow-md"
          >
            <Youtube className="h-6 w-6 text-red-600" />
            <h3 className="mt-3 font-display text-base font-bold text-ink">
              YouTube Channel
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              {lang === "bn"
                ? "ভর্তির আগে আমাদের ফ্রি ক্লাস কোয়ালিটি যাচাই করুন"
                : "Check our free conceptual classes before enrolling"}
            </p>
          </a>

          <a
            href={SITE_CONFIG.contact.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-gold hover:shadow-md"
          >
            <Smartphone className="h-6 w-6 text-emerald-600" />
            <h3 className="mt-3 font-display text-base font-bold text-ink">
              Android App
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              {lang === "bn"
                ? "SOROLREKHA ACADEMY অ্যাপে সাজানো ক্লাস ও PDF"
                : "Structured classes and PDFs on Google Play"}
            </p>
          </a>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-gold/40 bg-paper-muted p-7 sm:flex-row">
          <div className="flex items-center gap-3">
            <Award className="h-8 w-8 shrink-0 text-gold-dark" />
            <div>
              <h3 className="font-display text-lg font-bold text-ink">
                {lang === "bn"
                  ? "আপনার বর্ষের কোর্সগুলো ঘুরে দেখুন"
                  : "Explore Courses for Your Year"}
              </h3>
              <p className="text-xs text-ink-muted">
                {lang === "bn"
                  ? "১ম থেকে ৪র্থ বর্ষের ফুল বান্ডেল ও সিঙ্গেল পেপার ব্যাচ"
                  : "Full bundles and single-paper batches for 1st–4th Year"}
              </p>
            </div>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-bold text-white transition hover:bg-crimson-hover"
          >
            <span>{lang === "bn" ? "কোর্স দেখুন" : "View Courses"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
