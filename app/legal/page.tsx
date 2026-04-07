"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function LegalPage() {
  const { t } = useTranslation();

  const policies = [
    {
      icon: "🔒",
      title: t("footer.privacy"),
      desc: "How we collect, use, and protect your personal data.",
      href: "/legal/privacy",
      updated: "March 1, 2026",
      tag: "Data & Privacy",
    },
    {
      icon: "📜",
      title: t("footer.terms"),
      desc: "Rules and conditions for using the CefPay platform.",
      href: "/legal/terms",
      updated: "March 1, 2026",
      tag: "Usage Rules",
    },
    {
      icon: "🍪",
      title: t("footer.cookies"),
      desc: "How we use cookies and similar technologies on our website.",
      href: "/legal/cookies",
      updated: "March 1, 2026",
      tag: "Website",
    },
    {
      icon: "🛡️",
      title: t("footer.aml"),
      desc: "Anti-money laundering and counter-terrorism financing compliance.",
      href: "/legal/aml",
      updated: "March 1, 2026",
      tag: "Compliance",
    },
  ];

  const regulators = [
    { badge: "COBAC", desc: "Primary Regulator" },
    { badge: "BEAC", desc: "Central Bank" },
    { badge: "MINFI", desc: "Finance Ministry" },
    { badge: "ANIF", desc: "AML & CTF" },
    { badge: "ANTIC", desc: "Data Protection" },
  ];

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

        <div className="relative max-w-2xl mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-white/40 mb-5">
            {t("legal.label")}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            {t("legal.hero.title")}
          </h1>
          <p className="text-[15px] text-white/65 max-w-md mx-auto leading-relaxed">
            {t("legal.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── Policy cards ── */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {policies.map((policy) => (
            <Link
              key={policy.href}
              href={policy.href}
              className="group bg-white border-2 border-[#D8E8E2] rounded-2xl p-7 hover:border-[#0A7A4B] hover:shadow-[0_12px_40px_rgba(10,122,75,0.1)] transition-all duration-200 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0A7A4B] to-[#F5A623] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="flex items-start justify-between mb-5">
                <div className="w-14 h-14 bg-[#E8F7F0] rounded-2xl flex items-center justify-center text-3xl">
                  {policy.icon}
                </div>
                <span className="text-[9px] font-extrabold uppercase tracking-[2px] text-[#065C37] bg-[#E8F7F0] px-2.5 py-1 rounded-full">
                  {policy.tag}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-gray-900 mb-2 group-hover:text-[#0A7A4B] transition-colors">
                {policy.title}
              </h3>
              <p className="text-[13px] text-gray-500 leading-relaxed mb-5">
                {policy.desc}
              </p>

              <div className="flex items-center justify-between">
                <p className="text-[11px] text-gray-400">
                  Updated: {policy.updated}
                </p>
                <span className="text-[12px] font-extrabold text-[#0A7A4B] group-hover:translate-x-1 transition-transform inline-block">
                  Read →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Regulatory strip ── */}
      <section className="bg-[#F5F7F6] border-t border-[#D8E8E2]">
        <div className="max-w-4xl mx-auto px-6 py-14 text-center">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
            {t("legal.regulatory.label")}
          </p>
          <h2 className="text-xl font-extrabold text-gray-900 mb-8">
            {t("legal.regulatory.title")}
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {regulators.map((reg) => (
              <div
                key={reg.badge}
                className="flex items-center gap-2 bg-white border border-[#D8E8E2] rounded-xl px-4 py-2.5 hover:border-[#0A7A4B] transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#065C37] to-[#0A7A4B] rounded-lg flex items-center justify-center">
                  <span className="text-[8px] font-extrabold text-white tracking-wide">
                    {reg.badge}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-extrabold text-gray-900">
                    {reg.badge}
                  </p>
                  <p className="text-[10px] text-gray-400">{reg.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}