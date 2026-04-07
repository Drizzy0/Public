"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "@/lib/i18n";

export default function ContactPage() {
  const { t } = useTranslation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const contactItems = [
    {
      icon: "📧",
      label: t("contact.email.label"),
      value: "support@cefpay.cm",
      note: t("contact.email.note"),
      href: "mailto:support@cefpay.cm",
    },
    {
      icon: "📞",
      label: t("contact.phone.label"),
      value: "+237 222 000 001",
      note: t("contact.phone.note"),
      href: "tel:+237222000001",
    },
    {
      icon: "💬",
      label: t("contact.chat.label"),
      value: t("contact.chat.value"),
      note: t("contact.chat.note"),
      href: null,
    },
    {
      icon: "📍",
      label: t("contact.office.label"),
      value: t("contact.office.value"),
      note: t("contact.office.note"),
      href: null,
    },
  ];

  const subjects = [
    t("contact.form.subject.default"),
    t("contact.form.subject.transfer"),
    t("contact.form.subject.account"),
    t("contact.form.subject.kyc"),
    t("contact.form.subject.card"),
    t("contact.form.subject.loan"),
    t("contact.form.subject.bill"),
    t("contact.form.subject.fraud"),
    t("contact.form.subject.general"),
  ];

  const socials = [
    { label: "𝕏", href: "#" },
    { label: "f", href: "#" },
    { label: "in", href: "#" },
    { label: "📷", href: "#" },
  ];

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.MouseEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-[#043d25] via-[#065C37] to-[#0A7A4B] overflow-hidden py-24 px-6 text-center">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-[-80px] right-[-60px] w-[380px] h-[380px] bg-[#F5A623]/6 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-40px] w-[300px] h-[300px] bg-[#0A7A4B]/25 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative max-w-2xl mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-white/40 mb-5">
            {t("contact.label")}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            {t("contact.hero.title")}
          </h1>
          <p className="text-[15px] text-white/65 max-w-md mx-auto leading-relaxed">
            {t("contact.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── Contact grid ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* ── Left: Info ── */}
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-4">
              {t("contact.getInTouch.title")}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-8">
              {t("contact.getInTouch.subtitle")}
            </p>

            <div className="space-y-4 mb-8">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 bg-white border border-[#D8E8E2] rounded-2xl p-4 hover:border-[#0A7A4B] hover:shadow-[0_8px_28px_rgba(10,122,75,0.08)] transition-all duration-200"
                >
                  <div className="w-11 h-11 bg-[#E8F7F0] rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-[#0A7A4B] mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[13px] font-bold text-gray-900 hover:text-[#0A7A4B] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[13px] font-bold text-gray-900">
                        {item.value}
                      </p>
                    )}
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {item.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Support hours */}
            <div className="bg-[#F5F7F6] border border-[#D8E8E2] rounded-2xl p-5 mb-7">
              <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-[#0A7A4B] mb-4">
                {t("contact.hours.label")}
              </p>
              <div className="space-y-2.5">
                {[
                  {
                    channel: t("contact.chat.label"),
                    hours: t("contact.chat.note"),
                  },
                  {
                    channel: t("contact.phone.label"),
                    hours: t("contact.phone.note"),
                  },
                  {
                    channel: t("contact.email.label"),
                    hours: t("contact.email.note"),
                  },
                ].map((row) => (
                  <div
                    key={row.channel}
                    className="flex justify-between items-center"
                  >
                    <span className="text-[12px] text-gray-500 font-semibold">
                      {row.channel}
                    </span>
                    <span className="text-[12px] font-extrabold text-gray-900">
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-[#0A7A4B] mb-3">
                {t("contact.follow.label")}
              </p>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="w-10 h-10 bg-[#E8F7F0] border border-[#D8E8E2] rounded-xl flex items-center justify-center text-[#0A7A4B] font-extrabold text-sm hover:bg-[#0A7A4B] hover:text-white hover:border-[#0A7A4B] transition-all duration-150"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="bg-white border border-[#D8E8E2] rounded-2xl p-8 shadow-[0_12px_48px_rgba(6,92,55,0.07)]">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-[#E8F7F0] rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                  ✅
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-3">
                  {t("contact.form.success.title")}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-xs mx-auto">
                  {t("contact.form.success.text")}
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="text-[12px] font-extrabold text-[#0A7A4B] hover:underline"
                >
                  {t("contact.form.success.again")}
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-base font-extrabold text-gray-900 mb-6">
                  {t("contact.form.title")}
                </h3>

                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-[1.5px] text-gray-500 mb-1.5">
                      {t("contact.form.name")}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t("contact.form.name.placeholder")}
                      className="w-full border border-[#D8E8E2] rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 outline-none focus:border-[#0A7A4B] focus:ring-2 focus:ring-[#0A7A4B]/10 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-[1.5px] text-gray-500 mb-1.5">
                      {t("contact.form.email")}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t("contact.form.email.placeholder")}
                      className="w-full border border-[#D8E8E2] rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 outline-none focus:border-[#0A7A4B] focus:ring-2 focus:ring-[#0A7A4B]/10 transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-[1.5px] text-gray-500 mb-1.5">
                      {t("contact.form.phone")}{" "}
                      <span className="normal-case tracking-normal font-semibold text-gray-400">
                        {t("contact.form.phone.optional")}
                      </span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t("contact.form.phone.placeholder")}
                      className="w-full border border-[#D8E8E2] rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 outline-none focus:border-[#0A7A4B] focus:ring-2 focus:ring-[#0A7A4B]/10 transition-all"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-[1.5px] text-gray-500 mb-1.5">
                      {t("contact.form.subject")}
                    </label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full border border-[#D8E8E2] rounded-xl px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#0A7A4B] focus:ring-2 focus:ring-[#0A7A4B]/10 transition-all bg-white appearance-none cursor-pointer"
                    >
                      {subjects.map((s, i) => (
                        <option
                          key={s}
                          value={i === 0 ? "" : s}
                          disabled={i === 0}
                        >
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-[1.5px] text-gray-500 mb-1.5">
                      {t("contact.form.message")}
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder={t("contact.form.message.placeholder")}
                      className="w-full border border-[#D8E8E2] rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 outline-none focus:border-[#0A7A4B] focus:ring-2 focus:ring-[#0A7A4B]/10 transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="mt-5 w-full bg-[#0A7A4B] text-white text-[13px] font-extrabold py-3.5 rounded-xl hover:bg-[#065C37] transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_4px_16px_rgba(10,122,75,0.3)]"
                >
                  {loading
                    ? t("contact.form.sending")
                    : t("contact.form.submit")}
                </button>

                <p className="text-[11px] text-gray-400 mt-4 text-center leading-5">
                  {t("contact.form.privacy")}{" "}
                  <Link
                    href="/legal/privacy"
                    className="text-[#0A7A4B] font-semibold hover:underline"
                  >
                    {t("contact.form.privacyLink")}
                  </Link>
                  .
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Quick links CTA ── */}
      <section className="bg-[#F5F7F6] border-t border-[#D8E8E2]">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
            {t("contact.quickLinks.label")}
          </p>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-3">
            {t("contact.quickLinks.title")}
          </h2>
          <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto leading-relaxed">
            {t("contact.quickLinks.subtitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/help"
              className="bg-white border-2 border-[#D8E8E2] text-gray-900 text-[12px] font-extrabold px-6 py-3 rounded-xl hover:border-[#0A7A4B] hover:shadow-md transition-all"
            >
              {t("contact.quickLinks.help")}
            </Link>
            <Link
              href="/legal"
              className="bg-white border-2 border-[#D8E8E2] text-gray-900 text-[12px] font-extrabold px-6 py-3 rounded-xl hover:border-[#0A7A4B] hover:shadow-md transition-all"
            >
              {t("contact.quickLinks.legal")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}