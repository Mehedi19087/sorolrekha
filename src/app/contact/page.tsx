"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { trackContact, trackLead } from "@/lib/meta-pixel";

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [year, setYear] = useState("1st Year");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackContact("form");
    trackLead({
      courseName: `Contact Inquiry (${year})`,
      method: "whatsapp_inquiry",
    });

    const text = `Assalamu Alaikum Sorolrekha Academy,\nName: ${name}\nPhone: ${phone}\nHonours Year: ${year}\nMessage: ${message}`;
    const url = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="pb-20">
      <section className="math-grid-dark border-b border-white/10 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold-light">
            {lang === "bn" ? "সরাসরি যোগাযোগ" : "DIRECT SUPPORT"}
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            {lang === "bn" ? "আমাদের সাথে যোগাযোগ করুন" : "Contact Sorolrekha Academy"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {lang === "bn"
              ? "কোর্স, পেমেন্ট বা ক্লাস সংক্রান্ত যেকোনো প্রশ্নে আমাদের হোয়াটসঅ্যাপ, ফোন অথবা মেসেঞ্জারে যোগাযোগ করুন।"
              : "Reach out via WhatsApp, phone, or Facebook Messenger for course guidance or payment verification."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp")}
              className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-emerald-500"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-ink">
                  WhatsApp (Fastest Reply)
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-emerald-700">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
              onClick={() => trackContact("phone")}
              className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-gold"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper-muted text-gold-dark">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-ink">
                  {lang === "bn" ? "সরাসরি ফোন কল" : "Phone Support"}
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-ink-muted">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.contact.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("messenger")}
              className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-blue-500"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-ink">
                  Facebook Messenger
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  m.me/sorolrekhaacademy
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper-muted text-gold-dark">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-ink">Email</p>
                <p className="mt-0.5 text-sm text-ink-muted break-all">
                  {SITE_CONFIG.contact.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper-muted text-gold-dark">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-ink">
                  {lang === "bn" ? "অবস্থান" : "Location"}
                </p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {t(SITE_CONFIG.location)}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-ink">
              {lang === "bn" ? "দ্রুত মেসেজ পাঠান" : "Send a Quick Inquiry"}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              {lang === "bn"
                ? "ফর্মটি পূরণ করলে সরাসরি আমাদের হোয়াটসঅ্যাপে আপনার মেসেজ তৈরি হয়ে যাবে।"
                : "Fill out this form to open a pre-filled WhatsApp message directly to our team."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">
                    {lang === "bn" ? "আপনার নাম *" : "Your Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === "bn" ? "আপনার নাম লিখুন" : "Enter your name"}
                    className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-gold focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">
                    {lang === "bn" ? "মোবাইল নম্বর *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3.5 py-2.5 font-mono text-sm text-ink outline-none focus:border-gold focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">
                  {lang === "bn" ? "অনার্স বর্ষ" : "Honours Year"}
                </label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-gold focus:bg-white"
                >
                  <option value="1st Year">1st Year (১ম বর্ষ)</option>
                  <option value="2nd Year">2nd Year (২য় বর্ষ)</option>
                  <option value="3rd Year">3rd Year (৩য় বর্ষ)</option>
                  <option value="4th Year">4th Year (৪র্থ বর্ষ)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">
                  {lang === "bn" ? "আপনার প্রশ্ন *" : "Your Message *"}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "কোন কোর্স বা পেপার সম্পর্কে জানতে চান লিখুন..."
                      : "Tell us which course or paper you want to ask about..."
                  }
                  className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-gold focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson px-5 py-3.5 text-sm font-bold text-white transition hover:bg-crimson-hover active:scale-[0.98] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === "bn" ? "হোয়াটসঅ্যাপে পাঠান" : "Send via WhatsApp"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
