"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function AmlPage() {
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
            {t("legal.aml.title")}
          </h1>
          <p className="text-sm text-white/55">{t("legal.aml.lastUpdated")}</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 py-16">
        <div className="space-y-10">
          {/* 01 — Commitment */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                01
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-3">
                {t("legal.aml.s1.title")}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {t("legal.aml.s1.body")}
              </p>
            </div>
          </section>

          {/* 02 — KYC */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                02
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-4">
                {t("legal.aml.s2.title")}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {t("legal.aml.s2.intro")}
              </p>
              <div className="space-y-3">
                {[
                  {
                    tier: t("legal.aml.s2.tier1"),
                    steps: [
                      t("legal.aml.s2.tier1.s1"),
                      t("legal.aml.s2.tier1.s2"),
                    ],
                  },
                  {
                    tier: t("legal.aml.s2.tier2"),
                    steps: [
                      t("legal.aml.s2.tier2.s1"),
                      t("legal.aml.s2.tier2.s2"),
                      t("legal.aml.s2.tier2.s3"),
                    ],
                  },
                  {
                    tier: t("legal.aml.s2.tier3"),
                    steps: [
                      t("legal.aml.s2.tier3.s1"),
                      t("legal.aml.s2.tier3.s2"),
                      t("legal.aml.s2.tier3.s3"),
                    ],
                  },
                ].map((kycTier) => (
                  <div
                    key={kycTier.tier}
                    className="bg-[#F5F7F6] border border-[#D8E8E2] rounded-xl p-4"
                  >
                    <p className="text-[11px] font-extrabold uppercase tracking-[1.5px] text-[#0A7A4B] mb-2">
                      {kycTier.tier}
                    </p>
                    <ul className="space-y-1">
                      {kycTier.steps.map((s) => (
                        <li
                          key={s}
                          className="flex items-start gap-2 text-[13px] text-gray-600"
                        >
                          <span className="text-[#0A7A4B] font-extrabold mt-px">
                            ✓
                          </span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 03 — Transaction Monitoring */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                03
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-3">
                {t("legal.aml.s3.title")}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {t("legal.aml.s3.intro")}
              </p>
              <div className="space-y-2">
                {[
                  t("legal.aml.s3.f1"),
                  t("legal.aml.s3.f2"),
                  t("legal.aml.s3.f3"),
                  t("legal.aml.s3.f4"),
                  t("legal.aml.s3.f5"),
                ].map((flag) => (
                  <div
                    key={flag}
                    className="flex items-start gap-3 text-[13px] text-gray-600"
                  >
                    <span className="w-5 h-5 bg-[#FFF3D1] border border-[#F5A623]/30 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] text-[#d97706] font-extrabold mt-px">
                      !
                    </span>
                    {flag}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04–08 */}
          {[
            {
              num: "04",
              title: t("legal.aml.s4.title"),
              body: t("legal.aml.s4.body"),
            },
            {
              num: "05",
              title: t("legal.aml.s5.title"),
              body: t("legal.aml.s5.body"),
            },
            {
              num: "06",
              title: t("legal.aml.s6.title"),
              body: t("legal.aml.s6.body"),
            },
            {
              num: "07",
              title: t("legal.aml.s7.title"),
              body: t("legal.aml.s7.body"),
            },
            {
              num: "08",
              title: t("legal.aml.s8.title"),
              body: t("legal.aml.s8.body"),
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
            href="/legal/cookies"
            className="text-[12px] font-extrabold text-gray-500 hover:text-[#0A7A4B] transition-colors"
          >
            ← {t("legal.cookies.title")}
          </Link>
          <Link
            href="/legal"
            className="text-[12px] font-extrabold text-[#0A7A4B] hover:underline"
          >
            {t("legal.backToLegal")}
          </Link>
        </div>
      </article>
    </div>
  );
}