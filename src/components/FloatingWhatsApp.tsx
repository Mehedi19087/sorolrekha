"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { trackContact } from "@/lib/meta-pixel";

export function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const href = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    lang === "bn"
      ? "আসসালামু আলাইকুম, আমি সরলরেখা একাডেমির কোর্সে ভর্তি হতে চাই।"
      : "Hello, I want to enroll in a course at Sorolrekha Academy."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackContact("whatsapp")}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition hover:bg-emerald-700 hover:-translate-y-0.5 active:scale-95"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">
        {lang === "bn" ? "সরাসরি হোয়াটসঅ্যাপ" : "WhatsApp Help"}
      </span>
    </a>
  );
}
