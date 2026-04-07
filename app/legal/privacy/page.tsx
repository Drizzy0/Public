"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function PrivacyPage() {
  const { t } = useTranslation();

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-[#043d25] via-[#065C37] to-[#0A7A4B] overflow-hidden py-20 px-6 text-center">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-2xl mx-auto">
          <Link
            href="/legal"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/50 hover:text-white/80 transition-colors mb-5"
          >
            {t("legal.back")}
          </Link>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            {t("legal.privacy.title")}
          </h1>
          <p className="text-sm text-white/55">
            {t("legal.privacy.lastUpdated")}
          </p>
        </div>
      </section>

      {/* ── Content ── */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <div className="space-y-10">
          {/* 01 — Who We Are */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                01
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-3">
                {t("legal.privacy.s1.title")}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {t("legal.privacy.s1.body")}
              </p>
            </div>
          </section>

          {/* 02 — Information We Collect */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                02
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-3">
                {t("legal.privacy.s2.title")}
              </h3>
              <div className="space-y-3">
                {[
                  {
                    label: t("legal.privacy.s2.b1.label"),
                    text: t("legal.privacy.s2.b1.text"),
                  },
                  {
                    label: t("legal.privacy.s2.b2.label"),
                    text: t("legal.privacy.s2.b2.text"),
                  },
                  {
                    label: t("legal.privacy.s2.b3.label"),
                    text: t("legal.privacy.s2.b3.text"),
                  },
                  {
                    label: t("legal.privacy.s2.b4.label"),
                    text: t("legal.privacy.s2.b4.text"),
                  },
                ].map((b) => (
                  <div
                    key={b.label}
                    className="bg-[#F5F7F6] border border-[#D8E8E2] rounded-xl p-4"
                  >
                    <p className="text-[11px] font-extrabold uppercase tracking-[1.5px] text-[#0A7A4B] mb-1.5">
                      {b.label}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {b.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 03–07 */}
          {[
            {
              num: "03",
              title: t("legal.privacy.s3.title"),
              body: t("legal.privacy.s3.body"),
            },
            {
              num: "04",
              title: t("legal.privacy.s4.title"),
              body: t("legal.privacy.s4.body"),
            },
            {
              num: "05",
              title: t("legal.privacy.s5.title"),
              body: t("legal.privacy.s5.body"),
            },
            {
              num: "06",
              title: t("legal.privacy.s6.title"),
              body: t("legal.privacy.s6.body"),
            },
            {
              num: "07",
              title: t("legal.privacy.s7.title"),
              body: t("legal.privacy.s7.body"),
            },
          ].map((sec) => (
            <section key={sec.num} className="flex gap-6 items-start">
              <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                  {sec.num}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-extrabold text-gray-900 mb-3">
                  {sec.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {sec.body}
                </p>
              </div>
            </section>
          ))}
        </div>

        {/* Bottom nav */}
        <div className="mt-14 pt-8 border-t border-[#D8E8E2] flex flex-col sm:flex-row gap-3 justify-between items-center">
          <Link
            href="/legal"
            className="text-[12px] font-extrabold text-[#0A7A4B] hover:underline"
          >
            {t("legal.backToLegal")}
          </Link>
          <Link
            href="/legal/terms"
            className="text-[12px] font-extrabold text-gray-500 hover:text-[#0A7A4B] transition-colors"
          >
            {t("legal.terms.title")} →
          </Link>
        </div>
      </article>
    </div>
  );
}