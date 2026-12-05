import { Link } from "react-router";
import { useLanguage } from "@/context/LanguageContext";

export function NotFoundPage() {
  const { lang } = useLanguage();

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
      <h1 className="font-display text-3xl font-bold">
        {lang === "bn" ? "পৃষ্ঠাটি পাওয়া যায়নি" : "Page not found"}
      </h1>
      <Link to="/courses" className="mt-6 inline-block font-semibold text-crimson underline">
        {lang === "bn" ? "সকল কোর্স দেখুন" : "Browse all courses"}
      </Link>
    </section>
  );
}
