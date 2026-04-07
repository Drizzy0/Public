"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function TermsPage() {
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
            {t("legal.terms.title")}
          </h1>
          <p className="text-sm text-white/55">{t("legal.lastUpdated")}</p>
        </div>
      </section>

      {/* ── Content ── */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <div className="space-y-10">
          {/* 01 — Acceptance */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                01
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-3">
                {t("legal.terms.s1.title")}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {t("legal.terms.s1.body")}
              </p>
            </div>
          </section>

          {/* 02 — Eligibility */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                02
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-3">
                {t("legal.terms.s2.title")}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {t("legal.terms.s2.body")}
              </p>
            </div>
          </section>

          {/* 03 — Account & KYC */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                03
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-3">
                {t("legal.terms.s3.title")}
              </h3>
              <div className="space-y-2.5">
                {[
                  {
                    label: t("legal.terms.s3.tier1.label"),
                    limit: t("legal.terms.s3.tier1.limit"),
                    desc: t("legal.terms.s3.tier1.desc"),
                  },
                  {
                    label: t("legal.terms.s3.tier2.label"),
                    limit: t("legal.terms.s3.tier2.limit"),
                    desc: t("legal.terms.s3.tier2.desc"),
                  },
                  {
                    label: t("legal.terms.s3.tier3.label"),
                    limit: t("legal.terms.s3.tier3.limit"),
                    desc: t("legal.terms.s3.tier3.desc"),
                  },
                ].map((tier) => (
                  <div
                    key={tier.label}
                    className="bg-[#F5F7F6] border border-[#D8E8E2] rounded-xl p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-[12px] font-extrabold text-gray-900 mb-0.5">
                        {tier.label}
                      </p>
                      <p className="text-[11px] text-gray-400">{tier.desc}</p>
                    </div>
                    <span className="text-[12px] font-extrabold text-[#0A7A4B] bg-[#E8F7F0] px-3 py-1.5 rounded-lg whitespace-nowrap">
                      {tier.limit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 — Transactions & Fees */}
          <section className="flex gap-6 items-start">
            <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-extrabold text-[#0A7A4B]">
                04
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-extrabold text-gray-900 mb-3">
                {t("legal.terms.s4.title")}
              </h3>
              <div className="bg-white border border-[#D8E8E2] rounded-xl overflow-hidden mb-3">
                {[
                  { type: "CefPay → CefPay", fee: "Free" },
                  { type: "Bank Transfer", fee: "XAF 100" },
                  { type: "Mobile Money (MTN / Orange)", fee: "XAF 50" },
                  { type: "Betting Top-up", fee: "XAF 50" },
                  { type: "Airtime & Bills", fee: "Free" },
                ].map((f, i) => (
                  <div
                    key={f.type}
                    className={`flex justify-between items-center px-4 py-3 ${i < 4 ? "border-b border-[#F5F7F6]" : ""}`}
                  >
                    <span className="text-[13px] text-gray-600 font-semibold">
                      {f.type}
                    </span>
                    <span
                      className={`text-[13px] font-extrabold ${f.fee === "Free" ? "text-[#0A7A4B]" : "text-gray-900"}`}
                    >
                      {f.fee}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[12px] text-gray-400 leading-relaxed">
                {t("legal.terms.s4.note")}
              </p>
            </div>
          </section>

          {/* 05–08 */}
          {[
            {
              num: "05",
              title: t("legal.terms.s5.title"),
              body: t("legal.terms.s5.body"),
            },
            {
              num: "06",
              title: t("legal.terms.s6.title"),
              body: t("legal.terms.s6.body"),
            },
            {
              num: "07",
              title: t("legal.terms.s7.title"),
              body: t("legal.terms.s7.body"),
            },
            {
              num: "08",
              title: t("legal.terms.s8.title"),
              body: t("legal.terms.s8.body"),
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
            href="/legal/privacy"
            className="text-[12px] font-extrabold text-gray-500 hover:text-[#0A7A4B] transition-colors"
          >
            ← {t("legal.privacy.title")}
          </Link>
          <Link
            href="/legal/cookies"
            className="text-[12px] font-extrabold text-[#0A7A4B] hover:underline"
          >
            {t("legal.cookies.title")} →
          </Link>
        </div>
      </article>
    </div>
  );
}