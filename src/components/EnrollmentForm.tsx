"use client";

import { useState, useRef } from "react";
import {
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG, formatTaka, type Course } from "@/data/site";
import {
  trackInitiateCheckout,
  trackLead,
  trackContact,
} from "@/lib/meta-pixel";

type PaymentMethod = "bkash" | "nagad" | "whatsapp_later";

export function EnrollmentForm({ course }: { course: Course }) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [college, setCollege] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("bkash");
  const [senderNumber, setSenderNumber] = useState("");
  const [trxId, setTrxId] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const checkoutFired = useRef(false);

  const fireCheckoutOnce = () => {
    if (checkoutFired.current) return;
    checkoutFired.current = true;
    trackInitiateCheckout({
      slug: course.slug,
      name: course.title.en,
      price: course.price,
    });
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value.replace(/-/g, ""));
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard not available
    }
  };

  const buildOrderSummary = () => {
    const methodText =
      method === "bkash"
        ? "bKash"
        : method === "nagad"
          ? "Nagad"
          : "Need Payment Help";

    return [
      `Sorolrekha Academy - New Course Enrollment`,
      `Course: ${course.title.en} (${course.code})`,
      `Fee: BDT ${course.price}`,
      `Student Name: ${name}`,
      `Phone/WhatsApp: ${phone}`,
      `College: ${college || "N/A"}`,
      `Payment Method: ${methodText}`,
      senderNumber ? `Sender Number: ${senderNumber}` : null,
      trxId ? `Transaction ID: ${trxId}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fireCheckoutOnce();
    trackLead({
      courseSlug: course.slug,
      courseName: course.title.en,
      value: course.price,
      method,
    });
    setSubmitted(true);
  };

  const whatsappConfirmUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    buildOrderSummary()
  )}`;

  if (submitted) {
    return (
      <div className="rounded-2xl border-2 border-emerald-600/30 bg-white p-6 shadow-xl">
        <div className="flex items-center gap-3 text-emerald-700">
          <CheckCircle2 className="h-7 w-7 shrink-0" />
          <h3 className="font-display text-xl font-bold">
            {lang === "bn"
              ? "আপনার তথ্য গ্রহণ করা হয়েছে!"
              : "Enrollment Request Ready!"}
          </h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {lang === "bn"
            ? "দ্রুত কোর্স অ্যাক্সেস পেতে নিচের বাটনে ক্লিক করে আপনার অর্ডার ডিটেইলস সরাসরি আমাদের হোয়াটসঅ্যাপ বা মেসেঞ্জারে পাঠিয়ে দিন।"
            : "Click below to send your enrollment details to our WhatsApp or Facebook Messenger for fast activation (usually 15–30 minutes)."}
        </p>

        <div className="mt-4 rounded-xl bg-paper p-4 font-mono text-xs text-ink whitespace-pre-line border border-ink/10">
          {buildOrderSummary()}
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={whatsappConfirmUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact("whatsapp")}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {lang === "bn"
                ? "হোয়াটসঅ্যাপে কনফার্ম করুন"
                : "Confirm on WhatsApp"}
            </span>
          </a>
          <a
            href={SITE_CONFIG.contact.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact("messenger")}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-ink/15 bg-paper px-5 py-3 text-sm font-bold text-ink transition hover:bg-paper-muted"
          >
            <Send className="h-4 w-4 text-blue-600" />
            <span>
              {lang === "bn"
                ? "ফেসবুক মেসেঞ্জারে পাঠান"
                : "Send on Facebook Messenger"}
            </span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-1 text-xs font-semibold text-ink-muted underline hover:text-ink cursor-pointer"
          >
            {lang === "bn" ? "তথ্য পরিবর্তন করুন" : "Edit details"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="enroll-form"
      className="rounded-2xl border border-ink/12 bg-white p-6 shadow-xl shadow-ink/5"
    >
      {/* Price Header */}
      <div className="flex items-baseline justify-between border-b border-ink/10 pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-crimson">
            {lang === "bn" ? "স্পেশাল অফার ফি" : "Special Batch Fee"}
          </p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="font-mono text-3xl font-extrabold text-ink tabular-nums">
              {formatTaka(course.price, lang)}
            </span>
            <span className="font-mono text-sm text-ink-muted line-through tabular-nums">
              {formatTaka(course.originalPrice, lang)}
            </span>
          </div>
        </div>
        <span className="rounded-lg bg-paper-muted px-2.5 py-1 font-mono text-xs font-bold text-gold-dark">
          {course.code}
        </span>
      </div>

      {/* Step 1: Payment Instructions */}
      <div className="mt-5 rounded-xl border border-gold/40 bg-paper p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">
          {lang === "bn"
            ? "ধাপ ১: বিকাশ বা নগদে Send Money করুন"
            : "Step 1: Send Money via bKash or Nagad"}
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          {t(SITE_CONFIG.payment.accountType)} ·{" "}
          <strong className="text-ink">{formatTaka(course.price, lang)}</strong>
        </p>

        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-ink/10">
            <div>
              <span className="text-xs font-bold text-pink-600">bKash</span>
              <p className="font-mono text-sm font-bold text-ink">
                {SITE_CONFIG.payment.bkashNumber}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(SITE_CONFIG.payment.bkashNumber, "bkash")}
              className="inline-flex items-center gap-1 rounded-md bg-paper-muted px-2.5 py-1 text-xs font-semibold text-ink hover:bg-ink hover:text-white transition cursor-pointer"
            >
              {copied === "bkash" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  {lang === "bn" ? "কপি হয়েছে" : "Copied"}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {lang === "bn" ? "কপি" : "Copy"}
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-ink/10">
            <div>
              <span className="text-xs font-bold text-orange-600">Nagad</span>
              <p className="font-mono text-sm font-bold text-ink">
                {SITE_CONFIG.payment.nagadNumber}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(SITE_CONFIG.payment.nagadNumber, "nagad")}
              className="inline-flex items-center gap-1 rounded-md bg-paper-muted px-2.5 py-1 text-xs font-semibold text-ink hover:bg-ink hover:text-white transition cursor-pointer"
            >
              {copied === "nagad" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  {lang === "bn" ? "কপি হয়েছে" : "Copied"}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {lang === "bn" ? "কপি" : "Copy"}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Step 2: Student Form */}
      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
        <p className="text-xs font-bold uppercase tracking-wider text-ink">
          {lang === "bn"
            ? "ধাপ ২: আপনার তথ্য দিয়ে ভর্তি নিশ্চিত করুন"
            : "Step 2: Complete Your Enrollment Form"}
        </p>

        <div>
          <label className="block text-xs font-semibold text-ink mb-1">
            {lang === "bn" ? "আপনার পূর্ণ নাম *" : "Full Name *"}
          </label>
          <input
            type="text"
            required
            value={name}
            onFocus={fireCheckoutOnce}
            onChange={(e) => setName(e.target.value)}
            placeholder={lang === "bn" ? "যেমন: রাফিউজ্জামান" : "e.g., Tanvir Ahmed"}
            className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink mb-1">
            {lang === "bn" ? "মোবাইল / হোয়াটসঅ্যাপ নম্বর *" : "Phone / WhatsApp Number *"}
          </label>
          <input
            type="tel"
            required
            value={phone}
            onFocus={fireCheckoutOnce}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3.5 py-2.5 font-mono text-sm text-ink outline-none transition focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink mb-1">
            {lang === "bn" ? "কলেজের নাম (ঐচ্ছিক)" : "College Name (Optional)"}
          </label>
          <input
            type="text"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            placeholder={
              lang === "bn" ? "যেমন: চাঁদপুর সরকারি কলেজ" : "e.g., Dhaka College"
            }
            className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink mb-1.5">
            {lang === "bn" ? "পেমেন্ট মাধ্যম *" : "Payment Method *"}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "bkash", label: "bKash" },
                { id: "nagad", label: "Nagad" },
                {
                  id: "whatsapp_later",
                  label: lang === "bn" ? "পরে দেব" : "Pay Later",
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  fireCheckoutOnce();
                  setMethod(opt.id);
                }}
                className={`rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                  method === opt.id
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 bg-paper/50 text-ink hover:bg-paper-muted"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {method !== "whatsapp_later" && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                {lang === "bn" ? "যে নম্বর থেকে পাঠিয়েছেন" : "Sender Number"}
              </label>
              <input
                type="tel"
                required
                value={senderNumber}
                onChange={(e) => setSenderNumber(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3 py-2 font-mono text-xs text-ink outline-none focus:border-gold focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                {lang === "bn" ? "Transaction ID (TrxID)" : "Transaction ID"}
              </label>
              <input
                type="text"
                required
                value={trxId}
                onChange={(e) => setTrxId(e.target.value)}
                placeholder="e.g. 9A7X2K..."
                className="w-full rounded-xl border border-ink/15 bg-paper/50 px-3 py-2 font-mono text-xs uppercase text-ink outline-none focus:border-gold focus:bg-white"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-crimson/20 transition hover:bg-crimson-hover active:scale-[0.98] cursor-pointer"
        >
          <span>
            {lang === "bn" ? "ভর্তি নিশ্চিত করুন" : "Complete Enrollment"}
          </span>
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-muted pt-1">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span>
            {lang === "bn"
              ? "১৫–৩০ মিনিটের মধ্যে WhatsApp-এ কোর্স অ্যাক্সেস কনফার্ম করা হবে।"
              : "Access verified on WhatsApp within 15–30 minutes."}
          </span>
        </p>
      </form>
    </div>
  );
}
