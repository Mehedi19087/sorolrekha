"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  PlayCircle,
  BookOpen,
  Award,
  Sparkles,
  MessageCircle,
  Quote,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COURSES, FAQS, SITE_CONFIG, TESTIMONIALS } from "@/data/site";
import { CourseCard } from "@/components/CourseCard";
import { trackContact } from "@/lib/meta-pixel";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredCourses = COURSES.filter((c) => c.featured);

  const pillars = [
    {
      icon: BookOpen,
      title: {
        bn: "মুখস্থ নয়, সম্পূর্ণ কনসেপ্ট-ভিত্তিক",
        en: "Concept-First, Zero Memorization",
      },
      desc: {
        bn: "প্রতিটি থিওরেম ও ফর্মুলা কেন এবং কীভাবে এসেছে তা সহজ যুক্তি দিয়ে বোঝানো হয়, যাতে পরীক্ষার হলে ভুলে না যান।",
        en: "Every theorem and proof is explained from first principles so you can derive solutions confidently in exams.",
      },
    },
    {
      icon: Award,
      title: {
        bn: "১০০% জাতীয় বিশ্ববিদ্যালয় সিলেবাস",
        en: "100% NU Honours Syllabus Aligned",
      },
      desc: {
        bn: "অনার্স ১ম থেকে ৪র্থ বর্ষের মেজর পেপার, বিগত ১০ বছরের বোর্ড প্রশ্ন এবং সাজেশন অনুযায়ী সাজানো ক্লাস।",
        en: "Structured specifically for NU Honours 1st–4th Year major papers with 10 years of board question analysis.",
      },
    },
    {
      icon: Sparkles,
      title: {
        bn: "অ্যাপ + প্রাইভেট গ্রুপ সাপোর্ট",
        en: "Android App + Direct Support",
      },
      desc: {
        bn: "SOROLREKHA ACADEMY অ্যাপে সাজানো রেকর্ডেড ক্লাস, হ্যান্ডনোট PDF এবং যেকোনো ডাউটে সরাসরি গাইডলাইন।",
        en: "Organized recorded classes on the SOROLREKHA ACADEMY app, chapter PDF notes, and active doubt-solving support.",
      },
    },
  ];

  const steps = [
    {
      num: "01",
      title: { bn: "আপনার বর্ষের কোর্স বাছাই করুন", en: "Choose Your Year & Course" },
      desc: {
        bn: "১ম, ২য়, ৩য় বা ৪র্থ বর্ষের ফুল বান্ডেল অথবা সিঙ্গেল পেপার কোর্স সিলেক্ট করুন।",
        en: "Pick your 1st, 2nd, 3rd, or 4th Year full bundle or single paper course.",
      },
    },
    {
      num: "02",
      title: { bn: "বিকাশ বা নগদে পেমেন্ট করুন", en: "Send Fee via bKash or Nagad" },
      desc: {
        bn: "কোর্স পেজে দেওয়া নম্বরে Send Money করে ফর্মে আপনার নাম ও TrxID দিন।",
        en: "Send Money to the official bKash/Nagad number and submit your TrxID.",
      },
    },
    {
      num: "03",
      title: { bn: "১৫–৩০ মিনিটে ক্লাস শুরু", en: "Start Classes in 15–30 Mins" },
      desc: {
        bn: "হোয়াটসঅ্যাপে কনফার্ম করলেই অ্যাপ ও প্রাইভেট গ্রুপের অ্যাক্সেস পেয়ে যাবেন।",
        en: "Confirm on WhatsApp and get instant access to the app and private batch group.",
      },
    },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="math-grid-dark relative overflow-hidden border-b border-white/10 text-white">
        <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-14">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold text-gold-light">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>
                  {lang === "bn"
                    ? "জাতীয় বিশ্ববিদ্যালয় অনার্স গণিত (১ম – ৪র্থ বর্ষ)"
                    : "National University Honours Mathematics (1st – 4th Year)"}
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                {lang === "bn" ? (
                  <>
                    মুখস্থ নয়,{" "}
                    <span className="text-gold-light">কনসেপ্ট বুঝে</span>{" "}
                    অনার্স গণিতে সেরা প্রস্তুতি
                  </>
                ) : (
                  <>
                    Master NU Honours Math with{" "}
                    <span className="text-gold-light">Real Concepts</span>, Not
                    Memorization
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t(SITE_CONFIG.antiMemorizationMotto)}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-crimson px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-crimson/25 transition hover:bg-crimson-hover active:scale-[0.98]"
                >
                  <span>
                    {lang === "bn" ? "কোর্সগুলো দেখুন" : "Explore All Courses"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={SITE_CONFIG.contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-gold/60 hover:bg-white/10"
                >
                  <PlayCircle className="h-4 w-4 text-gold-light" />
                  <span>
                    {lang === "bn"
                      ? "YouTube-এ ফ্রি ক্লাস চেক করুন"
                      : "Watch Free Demo on YouTube"}
                  </span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {lang === "bn" ? "অধ্যায়ভিত্তিক বেসিক ক্লাস" : "Chapter-by-Chapter Basics"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {lang === "bn" ? "হ্যান্ডনোট ও বোর্ড সাজেশন PDF" : "Handnotes & Board Suggestion PDFs"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {lang === "bn" ? "বিকাশ / নগদে সহজ ভর্তি" : "Easy bKash / Nagad Enrollment"}
                </span>
              </div>
            </div>

            {/* Right Brand Showcase Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-gold/30 bg-chalkboard-elevated/90 p-7 shadow-2xl backdrop-blur">
                <div className="flex flex-col items-center text-center">
                  <div className="h-28 w-28 overflow-hidden rounded-full ring-4 ring-gold/80 shadow-xl shadow-black/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logo.jpg"
                      alt="Sorolrekha Academy Crest"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 font-display text-xl font-extrabold text-white">
                    {t(SITE_CONFIG.brandName)}
                  </p>
                  <p className="mt-1 font-mono text-xs text-gold-light">
                    CHANDPUR · ESTABLISHED {SITE_CONFIG.foundedYear}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {SITE_CONFIG.stats.map((s) => (
                    <div
                      key={s.label.en}
                      className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-center"
                    >
                      <p className="font-mono text-xl font-extrabold text-gold-light tabular-nums">
                        {s.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {t(s.label)}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  href="/courses/nu-honours-3rd-year-complete-math"
                  className="mt-5 flex items-center justify-between rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-xs font-semibold text-gold-light transition hover:bg-gold/20"
                >
                  <span>
                    {lang === "bn"
                      ? "জনপ্রিয়: ৩য় বর্ষ ফুল বান্ডেল (Real Analysis সহ)"
                      : "Popular: 3rd Year Full Bundle (incl. Real Analysis)"}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRUCTURED MATH FORMULA STRIP */}
      <section
        aria-label="Core Mathematics Formulas"
        className="border-b border-ink/15 bg-chalkboard-elevated text-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { formula: "y = mx + c", label: { bn: "সরলরেখা", en: "Straight Line" } },
              { formula: "a² + b² = c²", label: { bn: "জ্যামিতি", en: "Geometry" } },
              {
                formula: "e^(iπ) + 1 = 0",
                jsx: (
                  <>
                    e<sup>iπ</sup> + 1 = 0
                  </>
                ),
                label: { bn: "অয়লার সূত্র", en: "Euler's Identity" },
              },
              { formula: "sin²θ + cos²θ = 1", label: { bn: "ত্রিকোণমিতি", en: "Trigonometry" } },
              { formula: "(a + b)² = a² + 2ab + b²", label: { bn: "বীজগণিত", en: "Algebra" } },
              { formula: "∫ x² dx = x³/3 + C", label: { bn: "ক্যালকুলাস", en: "Calculus" } },
            ].map((item) => (
              <div
                key={item.formula}
                className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-chalkboard/90 px-3 py-3.5 text-center shadow-sm transition hover:border-gold/50"
              >
                <span className="font-mono text-xs font-semibold tracking-tight text-gold-light sm:text-sm">
                  {"jsx" in item && item.jsx ? item.jsx : item.formula}
                </span>
                <span className="mt-1 text-[11px] font-medium text-slate-400">
                  {t(item.label)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SOROLREKHA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold-dark">
            {lang === "bn" ? "কেন সরলরেখা একাডেমি?" : "WHY SOROLREKHA ACADEMY"}
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {lang === "bn"
              ? "অনার্স গণিতের ভয় কাটিয়ে ফার্স্ট ক্লাস নিশ্চিত করার সঠিক গাইডলাইন"
              : "Built for NU Honours Students Who Want Real Clarity"}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title.en}
                className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-chalkboard text-gold-light">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">
                  {t(p.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {t(p.desc)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="math-grid-light border-y border-ink/10 bg-paper-muted/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">
                {lang === "bn" ? "চলমান ব্যাচসমূহ" : "ACTIVE BATCHES"}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {lang === "bn"
                  ? "অনার্স ১ম থেকে ৪র্থ বর্ষের জনপ্রিয় কোর্সসমূহ"
                  : "Featured NU Honours Math Courses (1st–4th Year)"}
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-crimson transition"
            >
              <span>{lang === "bn" ? "সব কোর্স দেখুন" : "View All Courses"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* 3-STEP ENROLLMENT */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold-dark">
            {lang === "bn" ? "সহজ ভর্তি প্রক্রিয়া" : "HOW TO ENROLL"}
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {lang === "bn"
              ? "মাত্র ৩ ধাপে ঘরে বসেই ভর্তি হয়ে যান"
              : "Enroll in 3 Simple Steps"}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative rounded-2xl border border-ink/10 bg-white p-6"
            >
              <span className="font-mono text-3xl font-extrabold text-gold/40">
                {step.num}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">
                {t(step.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {t(step.desc)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-ink/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold-dark">
              {lang === "bn" ? "শিক্ষার্থীদের মতামত" : "STUDENT FEEDBACK"}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {lang === "bn"
                ? "দেশের বিভিন্ন কলেজের শিক্ষার্থীরা যা বলছেন"
                : "Trusted by NU Honours Students Across Bangladesh"}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name.en}
                className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-paper p-6"
              >
                <div>
                  <Quote className="h-6 w-6 text-gold" />
                  <p className="mt-3 text-sm leading-relaxed text-ink/90">
                    “{t(item.quote)}”
                  </p>
                </div>
                <div className="mt-5 border-t border-ink/10 pt-4">
                  <p className="font-display text-sm font-bold text-ink">
                    {t(item.name)}
                  </p>
                  <p className="text-xs text-ink-muted">{t(item.college)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold-dark">
            FAQ
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {lang === "bn"
              ? "ভর্তি সম্পর্কিত সাধারণ প্রশ্নোত্তর"
              : "Frequently Asked Questions"}
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q.en}
                className="overflow-hidden rounded-2xl border border-ink/10 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-ink sm:text-base cursor-pointer"
                >
                  <span>{t(faq.q)}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold-dark transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-ink/8 px-5 py-4 text-sm leading-relaxed text-ink-muted">
                    {t(faq.a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="math-grid-dark rounded-3xl border border-gold/30 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
            {lang === "bn"
              ? "কোন কোর্সে ভর্তি হবেন বুঝতে পারছেন না?"
              : "Need Help Picking the Right Course?"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
            {lang === "bn"
              ? "আমাদের হোয়াটসঅ্যাপে আপনার বর্ষ এবং কলেজের নাম লিখে মেসেজ করুন। আমরা আপনাকে সঠিক ব্যাচ বেছে নিতে সাহায্য করব।"
              : "Message us on WhatsApp with your Honours year and subjects. We will guide you to the right batch."}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp")}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? `হোয়াটসঅ্যাপ: ${SITE_CONFIG.contact.phoneDisplay}`
                  : `WhatsApp: ${SITE_CONFIG.contact.phoneDisplay}`}
              </span>
            </a>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-chalkboard transition hover:bg-gold-light"
            >
              <span>{lang === "bn" ? "সকল কোর্স দেখুন" : "Browse Courses"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
