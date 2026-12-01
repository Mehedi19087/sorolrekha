"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatTaka, type Course } from "@/data/site";

export function CourseCard({ course }: { course: Course }) {
  const { lang, t } = useLanguage();
  const discountPct = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  );

  const yearLabel =
    lang === "bn"
      ? `${course.year === 1 ? "১ম" : course.year === 2 ? "২য়" : course.year === 3 ? "৩য়" : "৪র্থ"} বর্ষ`
      : `Year ${course.year}`;

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl hover:shadow-ink/5">
      <div>
        {/* Top Row */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md bg-chalkboard px-2.5 py-1 font-mono text-[11px] font-semibold text-gold-light">
            {yearLabel} · {course.code}
          </span>
          <span className="rounded-full bg-crimson/10 px-2.5 py-0.5 text-xs font-bold text-crimson">
            {t(course.badge)}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-ink group-hover:text-gold-dark transition-colors">
          <Link href={`/courses/${course.slug}`}>{t(course.title)}</Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {t(course.subtitle)}
        </p>

        {/* Meta Pills */}
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-y border-ink/8 py-3 text-xs font-medium text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-gold-dark" />
            {course.classesCount}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-gold-dark" />
            {t(course.duration)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-gold-dark" />
            {course.enrolledCount} {lang === "bn" ? "শিক্ষার্থী" : "students"}
          </span>
        </div>
      </div>

      {/* Price & CTA */}
      <div className="mt-5 flex items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-ink-muted line-through tabular-nums">
              {formatTaka(course.originalPrice, lang)}
            </span>
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
              -{discountPct}%
            </span>
          </div>
          <p className="mt-0.5 font-mono text-2xl font-extrabold text-ink tabular-nums">
            {formatTaka(course.price, lang)}
          </p>
        </div>

        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-crimson active:scale-[0.98]"
        >
          <span>{lang === "bn" ? "বিস্তারিত ও ভর্তি" : "View & Enroll"}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
