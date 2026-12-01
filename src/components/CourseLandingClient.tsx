"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  PlayCircle,
  Users,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TESTIMONIALS, type Course } from "@/data/site";
import { EnrollmentForm } from "@/components/EnrollmentForm";
import { trackViewContent } from "@/lib/meta-pixel";

export function CourseLandingClient({ course }: { course: Course }) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    trackViewContent({
      slug: course.slug,
      name: course.title.en,
      price: course.price,
      year: course.year,
    });
  }, [course.slug, course.title.en, course.price, course.year]);

  const yearLabel =
    lang === "bn"
      ? `অনার্স ${course.year === 1 ? "১ম" : course.year === 2 ? "২য়" : course.year === 3 ? "৩য়" : "৪র্থ"} বর্ষ`
      : `NU Honours Year ${course.year}`;

  return (
    <div className="pb-20">
      {/* Top Ad-Ready Hero Banner */}
      <section className="math-grid-dark border-b border-white/10 py-10 text-white sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-gold-light transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "সকল কোর্সে ফিরে যান" : "Back to All Courses"}</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-gold/20 px-2.5 py-1 font-mono text-xs font-bold text-gold-light border border-gold/40">
              {yearLabel} · {course.code}
            </span>
            <span className="rounded-full bg-crimson px-3 py-1 text-xs font-bold text-white">
              {t(course.badge)}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {t(course.title)}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {t(course.subtitle)}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-gold-light" />
              {course.classesCount}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-gold-light" />
              {t(course.duration)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-gold-light" />
              {course.enrolledCount} {lang === "bn" ? "ভর্তিকৃত শিক্ষার্থী" : "Students Enrolled"}
            </span>
          </div>

          {/* Mobile Quick Scroll CTA */}
          <div className="mt-6 lg:hidden">
            <a
              href="#enroll-form"
              className="inline-flex w-full items-center justify-center rounded-xl bg-crimson px-5 py-3.5 text-sm font-bold text-white shadow-lg"
            >
              {lang === "bn" ? "এখনই ভর্তি হোন ↓" : "Enroll Now ↓"}
            </a>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content + Sticky Enrollment Form */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Details */}
          <div className="space-y-10 lg:col-span-7">
            {/* Overview */}
            <div className="rounded-2xl border border-ink/10 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink">
                {lang === "bn" ? "কোর্স পরিচিতি" : "Course Overview"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {t(course.description)}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={course.demoYoutubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-ink/15 bg-paper px-4 py-2.5 text-xs font-bold text-ink transition hover:border-gold hover:bg-paper-muted"
                >
                  <PlayCircle className="h-4 w-4 text-crimson" />
                  <span>
                    {lang === "bn"
                      ? "ভর্তির আগে YouTube-এ ফ্রি ডেমো ক্লাস দেখুন"
                      : "Watch Free Demo Class on YouTube First"}
                  </span>
                </a>
              </div>
            </div>

            {/* Highlights */}
            <div className="rounded-2xl border border-ink/10 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink">
                {lang === "bn"
                  ? "এই কোর্সে যা যা পাচ্ছেন"
                  : "What You Get in This Course"}
              </h2>
              <ul className="mt-4 space-y-3">
                {course.highlights.map((h) => (
                  <li
                    key={h.en}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{t(h)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Syllabus */}
            <div className="rounded-2xl border border-ink/10 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink">
                {lang === "bn"
                  ? "বিস্তারিত সিলেবাস ও টপিকসমূহ"
                  : "Course Syllabus & Papers Covered"}
              </h2>
              <div className="mt-5 space-y-4">
                {course.syllabus.map((mod, idx) => (
                  <div
                    key={mod.title.en}
                    className="rounded-xl border border-ink/10 bg-paper/70 p-4"
                  >
                    <p className="font-mono text-[11px] font-bold uppercase text-gold-dark">
                      {lang === "bn" ? `মডিউল ০${idx + 1}` : `MODULE 0${idx + 1}`}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-ink">
                      {t(mod.title)}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-ink-muted">
                      {mod.topics.map((topic) => (
                        <li key={topic.en} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                          <span>{t(topic)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Guarantee & Student Proof */}
            <div className="rounded-2xl border border-gold/40 bg-paper-muted/70 p-6">
              <div className="flex items-center gap-2.5 text-ink">
                <ShieldCheck className="h-5 w-5 text-emerald-700" />
                <h3 className="font-display text-base font-bold">
                  {lang === "bn"
                    ? "ক্লাস কোয়ালিটি যাচাই করে ভর্তি হোন"
                    : "Verify Our Teaching Quality Before You Enroll"}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                “{t(TESTIMONIALS[0].quote)}” —{" "}
                <strong className="text-ink">{t(TESTIMONIALS[0].name)}</strong> (
                {t(TESTIMONIALS[0].college)})
              </p>
            </div>
          </div>

          {/* Right Sticky Checkout Form */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <EnrollmentForm course={course} />
          </div>
        </div>
      </section>
    </div>
  );
}
