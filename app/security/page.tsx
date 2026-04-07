"use client";

import { useTranslation } from "@/lib/i18n";

export default function SecurityPage() {
  const { t } = useTranslation();

  const trustBadges = [
    {
      icon: "🔐",
      title: t("security.trust.encryption"),
      desc: t("security.trust.encryption.desc"),
    },
    {
      icon: "🫆",
      title: t("security.trust.biometric"),
      desc: t("security.trust.biometric.desc"),
    },
    {
      icon: "🏛️",
      title: t("security.trust.cobac"),
      desc: t("security.trust.cobac.desc"),
    },
    {
      icon: "💚",
      title: t("security.trust.uptime"),
      desc: t("security.trust.uptime.desc"),
    },
  ];

  const encryptionChecks = [
    {
      icon: "🔐",
      label: t("security.encryption.pinStorage"),
      value: t("security.encryption.pinStorage.value"),
    },
    {
      icon: "🌐",
      label: t("security.encryption.transit"),
      value: t("security.encryption.transit.value"),
    },
    {
      icon: "💾",
      label: t("security.encryption.rest"),
      value: t("security.encryption.rest.value"),
    },
    {
      icon: "📱",
      label: t("security.encryption.cert"),
      value: t("security.encryption.cert.value"),
    },
  ];

  const encryptionPoints = [
    t("security.encryption.p1"),
    t("security.encryption.p2"),
    t("security.encryption.p3"),
    t("security.encryption.p4"),
    t("security.encryption.p5"),
  ];

  const biometricPoints = [
    t("security.biometric.p1"),
    t("security.biometric.p2"),
    t("security.biometric.p3"),
    t("security.biometric.p4"),
    t("security.biometric.p5"),
  ];

  const securityFeatures = [
    {
      icon: "🌙",
      title: t("security.features.nightguard"),
      desc: t("security.features.nightguard.desc"),
    },
    {
      icon: "💰",
      title: t("security.features.largeTransfer"),
      desc: t("security.features.largeTransfer.desc"),
    },
    {
      icon: "👤",
      title: t("security.features.firstRecipient"),
      desc: t("security.features.firstRecipient.desc"),
    },
    {
      icon: "📱",
      title: t("security.features.deviceMgmt"),
      desc: t("security.features.deviceMgmt.desc"),
    },
    {
      icon: "🚨",
      title: t("security.features.fraudDetection"),
      desc: t("security.features.fraudDetection.desc"),
    },
    {
      icon: "📋",
      title: t("security.features.activityLog"),
      desc: t("security.features.activityLog.desc"),
    },
  ];

  const regulators = [
    { badge: "COBAC", desc: "Primary banking regulator" },
    { badge: "BEAC", desc: "Central bank oversight" },
    { badge: "MINFI", desc: "Ministry of Finance" },
    { badge: "ANIF", desc: "AML & financial crime" },
    { badge: "ANTIC", desc: "Data protection" },
  ];

  const compliancePoints = [
    t("security.compliance.p1"),
    t("security.compliance.p2"),
    t("security.compliance.p3"),
    t("security.compliance.p4"),
    t("security.compliance.p5"),
  ];

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-[#043d25] via-[#065C37] to-[#0A7A4B] overflow-hidden py-28 px-6 text-center">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-[-100px] right-[-80px] w-[420px] h-[420px] bg-[#F5A623]/6 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-80px] left-[-60px] w-[340px] h-[340px] bg-[#0A7A4B]/30 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative max-w-2xl mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-white/40 mb-5">
            {t("security.label")}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            {t("security.hero.title1")}
            <br />
            <span className="text-[#F5A623]">{t("security.hero.title2")}</span>
          </h1>
          <p className="text-[15px] text-white/65 max-w-lg mx-auto leading-relaxed">
            {t("security.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── Trust Badges ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="bg-white border-2 border-[#D8E8E2] rounded-2xl p-7 text-center hover:border-[#0A7A4B] hover:shadow-[0_12px_40px_rgba(10,122,75,0.1)] transition-all duration-200"
            >
              <div className="w-14 h-14 bg-[#E8F7F0] rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
                {badge.icon}
              </div>
              <h4 className="text-sm font-extrabold text-gray-900 mb-2">
                {badge.title}
              </h4>
              <p className="text-xs text-gray-500 leading-5">{badge.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Encryption ── */}
      <section className="bg-[#F5F7F6]">
        <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row gap-14 items-center">
          <div className="flex-1">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-4">
              {t("security.encryption.label")}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              {t("security.encryption.title")}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-7">
              {t("security.encryption.subtitle")}
            </p>
            <ul className="space-y-3">
              {encryptionPoints.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <span className="w-5 h-5 bg-[#E8F7F0] rounded-full flex items-center justify-center flex-shrink-0 mt-px">
                    <span className="text-[#0A7A4B] text-[10px] font-extrabold">
                      ✓
                    </span>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="bg-gradient-to-br from-[#043d25] to-[#065C37] rounded-2xl p-6 w-full max-w-sm shadow-[0_20px_60px_rgba(4,61,37,0.35)]">
              <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-white/30 mb-5">
                {t("security.encryption.status")}
              </p>
              {encryptionChecks.map((check, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 py-4 border-b border-white/8 last:border-0"
                >
                  <span className="text-xl flex-shrink-0">{check.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-white/40 font-semibold mb-0.5">
                      {check.label}
                    </p>
                    <p className="text-[13px] font-bold text-white truncate">
                      {check.value}
                    </p>
                  </div>
                  <span className="text-[#4ade80] font-extrabold text-sm flex-shrink-0">
                    ✓
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Biometric Auth ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row-reverse gap-14 items-center">
          <div className="flex-1">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-4">
              {t("security.biometric.label")}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              {t("security.biometric.title1")}
              <br />
              {t("security.biometric.title2")}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-7">
              {t("security.biometric.subtitle")}
            </p>
            <ul className="space-y-3">
              {biometricPoints.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <span className="w-5 h-5 bg-[#E8F7F0] rounded-full flex items-center justify-center flex-shrink-0 mt-px">
                    <span className="text-[#0A7A4B] text-[10px] font-extrabold">
                      ✓
                    </span>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="bg-gradient-to-br from-[#043d25] to-[#065C37] rounded-2xl p-12 text-center w-full max-w-sm shadow-[0_20px_60px_rgba(4,61,37,0.35)]">
              <p className="text-8xl mb-6">🫆</p>
              <p className="text-lg font-extrabold text-white mb-2">
                {t("security.biometric.touch")}
              </p>
              <p className="text-xs text-white/45 mb-8">
                {t("security.biometric.place")}
              </p>
              <div className="bg-[#0A7A4B]/30 border-2 border-[#0A7A4B] rounded-xl py-3.5 px-5">
                <p className="text-sm font-extrabold text-white">
                  {t("security.biometric.verified")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Security Features Grid ── */}
      <section className="bg-[#F5F7F6]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
              {t("security.features.label")}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
              {t("security.features.title")}
            </h2>
            <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
              {t("security.features.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((feature, index) => (
              <div
                key={index}
                className="group bg-white border border-[#D8E8E2] rounded-2xl p-7 hover:border-[#0A7A4B] hover:shadow-[0_12px_40px_rgba(10,122,75,0.1)] transition-all duration-200 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0A7A4B] to-[#F5A623] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="w-12 h-12 bg-[#E8F7F0] rounded-xl flex items-center justify-center text-2xl mb-5">
                  {feature.icon}
                </div>
                <h4 className="text-sm font-extrabold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-xs text-gray-500 leading-5">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Regulatory Compliance ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row gap-14 items-center">
          <div className="flex-1">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-4">
              {t("security.compliance.label")}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              {t("security.compliance.title")}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-7">
              {t("security.compliance.subtitle")}
            </p>
            <ul className="space-y-3">
              {compliancePoints.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <span className="w-5 h-5 bg-[#E8F7F0] rounded-full flex items-center justify-center flex-shrink-0 mt-px">
                    <span className="text-[#0A7A4B] text-[10px] font-extrabold">
                      ✓
                    </span>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-3 gap-4">
              {regulators.map((reg, index) => (
                <div
                  key={index}
                  className="bg-white border border-[#D8E8E2] rounded-2xl p-5 text-center hover:border-[#0A7A4B] hover:shadow-[0_8px_28px_rgba(10,122,75,0.1)] transition-all duration-200"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#065C37] to-[#0A7A4B] rounded-xl flex items-center justify-center mx-auto mb-3 shadow-[0_4px_12px_rgba(6,92,55,0.25)]">
                    <span className="text-[9px] font-extrabold text-white tracking-wide">
                      {reg.badge}
                    </span>
                  </div>
                  <p className="text-xs font-extrabold text-gray-900">
                    {reg.badge}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1 leading-4">
                    {reg.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative bg-[#065C37] overflow-hidden py-20 px-6 text-center">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4 leading-tight">
            {t("security.cta.title")}
          </h2>
          <p className="text-sm text-white/60 mb-10 max-w-md mx-auto leading-relaxed">
            {t("security.cta.subtitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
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
          <p className="text-[10px] text-white/25 uppercase tracking-widest">
            {t("security.cta.footer")}
          </p>
        </div>
      </section>
    </div>
  );
}