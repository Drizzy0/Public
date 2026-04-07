"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function CookiesPage() {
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
            {t("legal.cookies.title")}
          </h1>
          <p className="text-sm text-white/55">{t("legal.lastUpdated")}</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 py-16">
        {/* 01 — What Are Cookies */}
        <section className="flex gap-6 items-start mb-10">
          <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-extrabold text-[#0A7A4B]">
              01
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-extrabold text-gray-900 mb-3">
              {t("legal.cookies.s1.title")}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t("legal.cookies.s1.body")}
            </p>
          </div>
        </section>

        {/* 02 — Cookies We Use */}
        <section className="flex gap-6 items-start mb-10">
          <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-extrabold text-[#0A7A4B]">
              02
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-extrabold text-gray-900 mb-4">
              {t("legal.cookies.s2.title")}
            </h3>
            <div className="space-y-3">
              {[
                {
                  icon: "⚙️",
                  name: t("legal.cookies.s2.essential.name"),
                  desc: t("legal.cookies.s2.essential.desc"),
                  tag: t("legal.cookies.s2.essential.tag"),
                  optional: false,
                },
                {
                  icon: "📊",
                  name: t("legal.cookies.s2.analytics.name"),
                  desc: t("legal.cookies.s2.analytics.desc"),
                  tag: t("legal.cookies.s2.analytics.tag"),
                  optional: true,
                },
                {
                  icon: "🎨",
                  name: t("legal.cookies.s2.preference.name"),
                  desc: t("legal.cookies.s2.preference.desc"),
                  tag: t("legal.cookies.s2.preference.tag"),
                  optional: true,
                },
              ].map((c) => (
                <div
                  key={c.name}
                  className="bg-[#F5F7F6] border border-[#D8E8E2] rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{c.icon}</span>
                      <p className="text-[12px] font-extrabold text-gray-900">
                        {c.name}
                      </p>
                    </div>
                    <span
                      className={`text-[9px] font-extrabold uppercase tracking-[1.5px] px-2.5 py-1 rounded-full ${
                        c.optional
                          ? "bg-[#FFF3D1] text-[#d97706]"
                          : "bg-[#E8F7F0] text-[#0A7A4B]"
                      }`}
                    >
                      {c.tag}
                    </span>
                  </div>
                  <p className="text-[13px] text-gray-500 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 — We Do Not Use */}
        <section className="flex gap-6 items-start mb-10">
          <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-extrabold text-[#0A7A4B]">
              03
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-extrabold text-gray-900 mb-4">
              {t("legal.cookies.s3.title")}
            </h3>
            <div className="space-y-2">
              {[
                t("legal.cookies.s3.i1"),
                t("legal.cookies.s3.i2"),
                t("legal.cookies.s3.i3"),
                t("legal.cookies.s3.i4"),
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-[13px] text-gray-600"
                >
                  <span className="w-5 h-5 bg-red-50 border border-red-100 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] text-red-400 font-extrabold">
                    ✕
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — Managing Cookies */}
        <section className="flex gap-6 items-start mb-10">
          <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-extrabold text-[#0A7A4B]">
              04
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-extrabold text-gray-900 mb-3">
              {t("legal.cookies.s4.title")}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t("legal.cookies.s4.body")}
            </p>
          </div>
        </section>

        {/* 05 — Third-Party Cookies */}
        <section className="flex gap-6 items-start mb-10">
          <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-extrabold text-[#0A7A4B]">
              05
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-extrabold text-gray-900 mb-3">
              {t("legal.cookies.s5.title")}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t("legal.cookies.s5.body")}
            </p>
          </div>
        </section>

        {/* Bottom nav */}
        <div className="mt-6 pt-8 border-t border-[#D8E8E2] flex flex-col sm:flex-row gap-3 justify-between items-center">
          <Link
            href="/legal/terms"
            className="text-[12px] font-extrabold text-gray-500 hover:text-[#0A7A4B] transition-colors"
          >
            ← {t("legal.terms.title")}
          </Link>
          <Link
            href="/legal/aml"
            className="text-[12px] font-extrabold text-[#0A7A4B] hover:underline"
          >
            {t("legal.aml.title")} →
          </Link>
        </div>
      </article>
    </div>
  );
}