"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { COURSES } from "@/data/site";
import { CourseCard } from "@/components/CourseCard";

type YearFilter = "all" | 1 | 2 | 3 | 4;

export default function CoursesPage() {
  const { lang } = useLanguage();
  const [year, setYear] = useState<YearFilter>("all");

  const filtered =
    year === "all" ? COURSES : COURSES.filter((c) => c.year === year);

  const tabs: { id: YearFilter; label: { bn: string; en: string } }[] = [
    { id: "all", label: { bn: "সকল বর্ষ", en: "All Years" } },
    { id: 1, label: { bn: "১ম বর্ষ", en: "1st Year" } },
    { id: 2, label: { bn: "২য় বর্ষ", en: "2nd Year" } },
    { id: 3, label: { bn: "৩য় বর্ষ", en: "3rd Year" } },
    { id: 4, label: { bn: "৪র্থ বর্ষ", en: "4th Year" } },
  ];

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="math-grid-dark border-b border-white/10 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold-light">
            {lang === "bn"
              ? "জাতীয় বিশ্ববিদ্যালয় অনার্স গণিত"
              : "NATIONAL UNIVERSITY HONOURS MATH"}
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {lang === "bn"
              ? "সকল অনলাইন কোর্স ও স্পেশাল ব্যাচ"
              : "All Online Courses & Special Batches"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {lang === "bn"
              ? "প্রতিটি কোর্সের আলাদা ল্যান্ডিং পেজ রয়েছে, যেখানে সম্পূর্ণ সিলেবাস, ফি এবং সরাসরি বিকাশ/নগদে ভর্তির সুবিধা আছে।"
              : "Every course has its own dedicated landing page with full syllabus, special batch pricing, and instant bKash/Nagad enrollment."}
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => setYear(tab.id)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition cursor-pointer ${
                  year === tab.id
                    ? "bg-ink text-paper shadow-sm"
                    : "border border-ink/15 bg-white text-ink hover:bg-paper-muted"
                }`}
              >
                {tab.label[lang]}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs font-semibold text-ink-muted">
            {lang === "bn"
              ? `মোট ${filtered.length}টি কোর্স পাওয়া গেছে`
              : `Showing ${filtered.length} course${filtered.length === 1 ? "" : "s"}`}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}
