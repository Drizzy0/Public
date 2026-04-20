"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function HomePage() {
  const { t } = useTranslation();

  const stats = [
    { num: "50K", sup: "+", label: t("home.stats.users") },
    { num: "XAF 2B", sup: "+", label: t("home.stats.transactions") },
    { num: "99.9", sup: "%", label: t("home.stats.uptime") },
  ];

  const features = [
    {
      icon: "💸",
      title: t("home.features.sendMoney"),
      desc: t("home.features.sendMoney.desc"),
    },
    {
      icon: "⚡",
      title: t("home.features.payBills"),
      desc: t("home.features.payBills.desc"),
    },
    {
      icon: "📡",
      title: t("home.features.airtime"),
      desc: t("home.features.airtime.desc"),
    },
    {
      icon: "💳",
      title: t("home.features.cards"),
      desc: t("home.features.cards.desc"),
    },
    {
      icon: "🎓",
      title: t("home.features.loans"),
      desc: t("home.features.loans.desc"),
    },
    {
      icon: "🏦",
      title: t("home.features.savings"),
      desc: t("home.features.savings.desc"),
    },
  ];

  const trust = [
    {
      icon: "🔐",
      title: t("home.security.encryption"),
      desc: t("home.security.encryption.desc"),
    },
    {
      icon: "🫆",
      title: t("home.security.biometric"),
      desc: t("home.security.biometric.desc"),
    },
    {
      icon: "🏛️",
      title: t("home.security.cobac"),
      desc: t("home.security.cobac.desc"),
    },
    {
      icon: "💚",
      title: t("home.security.uptime"),
      desc: t("home.security.uptime.desc"),
    },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-[#043d25] via-[#065C37] to-[#0A7A4B] overflow-hidden min-h-[92vh] flex items-center">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0A7A4B]/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#043d25]/60 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 w-full py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-7 z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm text-white/80 text-[11px] font-semibold px-4 py-2 rounded-full">
              {t("home.badge")}
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
              {t("home.hero.title1")}
              <br />
              <span className="text-[#F5A623]">{t("home.hero.title2")}</span>
            </h1>

            <p className="text-[15px] text-white/65 leading-relaxed max-w-md">
              {t("home.hero.subtitle")}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#"
                className="hover:opacity-80 hover:scale-105 transition-all"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="h-12"
                />
              </a>

              <a
                href="#"
                className="hover:opacity-80 hover:scale-105 transition-all"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  className="h-12"
                />
              </a>
            </div>
          </div>

          <div className="relative flex justify-center items-end z-10">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[340px] bg-[#F5A623]/10 rounded-full blur-[80px]" />
            <div className="relative w-full max-w-[480px]">
              <img
                src="/hero-image.png"
                alt="Two people smiling holding phones showing the CefPay app"
                className="w-full object-cover object-top"
                style={{
                  WebkitMaskImage: `
                    linear-gradient(to bottom, black 65%, transparent 100%),
                    linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)
                  `,
                  WebkitMaskComposite: "destination-in",
                  maskImage: `
                    linear-gradient(to bottom, black 65%, transparent 100%),
                    linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)
                  `,
                  maskComposite: "intersect",
                }}
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#043d25] to-transparent pointer-events-none" />
      </section>

      {/* ── ANNOUNCEMENT TICKER ── */}
      <div className="bg-[#F5A623] overflow-hidden py-2.5">
        <div className="flex whitespace-nowrap animate-[ticker_30s_linear_infinite]">
          {[
            t("home.ticker.item1"),
            t("home.ticker.item2"),
            t("home.ticker.item3"),
            t("home.ticker.item4"),
            t("home.ticker.item5"),
            t("home.ticker.item1"),
            t("home.ticker.item2"),
            t("home.ticker.item3"),
            t("home.ticker.item4"),
            t("home.ticker.item5"),
          ].map((item, i) => (
            <span
              key={i}
              className="inline-block text-[12px] font-bold text-[#032d1c] px-8"
            >
              {item}
              <span className="mx-6 opacity-40">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS BAR ── */}
      <div className="bg-[#043d25] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((s) => (
            <div key={s.label} className="text-center py-4 md:py-0">
              <p className="text-4xl font-extrabold text-white">
                {s.num}
                <span className="text-[#F5A623]">{s.sup}</span>
              </p>
              <p className="text-[11px] text-white/40 font-semibold mt-1.5 uppercase tracking-wide">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="bg-[#F5F7F6] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
              {t("home.features.label")}
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              {t("home.features.title1")}
              <br />
              {t("home.features.title2")}
            </h2>
            <p className="text-sm text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
              {t("home.features.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <Link
                href="/features"
                key={f.title}
                className="group bg-white rounded-2xl border border-[#D8E8E2] p-6
                           hover:border-[#0A7A4B] hover:shadow-[0_8px_32px_rgba(10,122,75,0.12)]
                           transition-all duration-200 cursor-pointer"
              >
                <div className="w-12 h-12 bg-[#E8F7F0] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0A7A4B] transition-colors">
                  <span className="text-xl">{f.icon}</span>
                </div>
                <h3 className="text-sm font-extrabold text-gray-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed">
                  {f.desc}
                </p>
                <p className="text-[11px] font-bold text-[#0A7A4B] mt-4 group-hover:translate-x-1 transition-transform">
                  {t("home.features.learnMore")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECURITY TRUST ── */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
              {t("home.security.label")}
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              {t("home.security.title1")}
              <br />
              {t("home.security.title2")}
            </h2>
            <p className="text-sm text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
              {t("home.security.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trust.map((item) => (
              <div
                key={item.title}
                className="bg-[#F5F7F6] rounded-2xl border border-[#D8E8E2] p-6
                           hover:shadow-[0_8px_32px_rgba(10,122,75,0.10)]
                           hover:border-[#0A7A4B] transition-all duration-200"
              >
                <div className="w-12 h-12 bg-[#065C37] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-xl">{item.icon}</span>
                </div>
                <h4 className="text-sm font-extrabold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-[12px] text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative bg-[#065C37] overflow-hidden py-20 px-6">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
            {t("home.cta.title")}
          </h2>
          <p className="text-sm text-white/60 mb-10 leading-relaxed">
            {t("home.cta.subtitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="hover:opacity-80 hover:scale-105 transition-all"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className="h-13"
              />
            </a>

            <a
              href="#"
              className="hover:opacity-80 hover:scale-105 transition-all"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                alt="Download on the App Store"
                className="h-13"
              />
            </a>
          </div>
          <p className="text-[10px] text-white/25 mt-6 uppercase tracking-widest">
            {t("home.cta.footer")}
          </p>
        </div>
      </section>
    </div>
  );
}