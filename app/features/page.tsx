"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function FeaturesPage() {
  const { t } = useTranslation();

  const features = [
    {
      tag: t("features.sendMoney.tag"),
      icon: "💸",
      title: t("features.sendMoney.title"),
      desc: t("features.sendMoney.desc"),
      points: [
        t("features.sendMoney.p1"),
        t("features.sendMoney.p2"),
        t("features.sendMoney.p3"),
        t("features.sendMoney.p4"),
        t("features.sendMoney.p5"),
      ],
      card: {
        icon: "💸",
        title: t("features.sendMoney.tag"),
        rows: [
          ["Recipient", "Amina Bello"],
          ["Network", "MTN MoMo · 677 001 234"],
          ["Amount", "XAF 5,000"],
          ["Fee", "XAF 50"],
        ],
      },
    },
    {
      tag: t("features.payBills.tag"),
      icon: "⚡",
      title: t("features.payBills.title"),
      desc: t("features.payBills.desc"),
      points: [
        t("features.payBills.p1"),
        t("features.payBills.p2"),
        t("features.payBills.p3"),
        t("features.payBills.p4"),
        t("features.payBills.p5"),
      ],
      card: {
        icon: "📄",
        title: t("features.payBills.tag"),
        rows: [
          ["Service", "Eneo Electricity"],
          ["Meter", "4561234567"],
          ["Amount", "XAF 5,000"],
          ["Token", "1234-5678-9012"],
        ],
      },
    },
    {
      tag: t("features.airtime.tag"),
      icon: "📡",
      title: t("features.airtime.title"),
      desc: t("features.airtime.desc"),
      points: [
        t("features.airtime.p1"),
        t("features.airtime.p2"),
        t("features.airtime.p3"),
        t("features.airtime.p4"),
        t("features.airtime.p5"),
      ],
      card: {
        icon: "📶",
        title: t("features.airtime.tag"),
        rows: [
          ["Phone", "677 001 234"],
          ["Network", "MTN Cameroon"],
          ["Amount", "XAF 1,000"],
          ["Fee", "Free"],
        ],
      },
    },
    {
      tag: t("features.loans.tag"),
      icon: "🎓",
      title: t("features.loans.title"),
      desc: t("features.loans.desc"),
      points: [
        t("features.loans.p1"),
        t("features.loans.p2"),
        t("features.loans.p3"),
        t("features.loans.p4"),
        t("features.loans.p5"),
      ],
      card: {
        icon: "🎓",
        title: t("features.loans.tag"),
        rows: [
          ["Amount", "XAF 100,000"],
          ["Term", "3 Months"],
          ["Monthly", "XAF 34,333"],
          ["Rate", "3%/month"],
        ],
      },
    },
    {
      tag: t("features.cards.tag"),
      icon: "💳",
      title: t("features.cards.title"),
      desc: t("features.cards.desc"),
      points: [
        t("features.cards.p1"),
        t("features.cards.p2"),
        t("features.cards.p3"),
        t("features.cards.p4"),
        t("features.cards.p5"),
      ],
      card: {
        icon: "💳",
        title: t("features.cards.tag"),
        rows: [
          ["Card", "5399 •••• •••• 7821"],
          ["Holder", "J-P NKODO"],
          ["Expires", "03/29"],
          ["Type", "Verve"],
        ],
      },
    },
    {
      tag: t("features.security.tag"),
      icon: "🔒",
      title: t("features.security.title"),
      desc: t("features.security.desc"),
      points: [
        t("features.security.p1"),
        t("features.security.p2"),
        t("features.security.p3"),
        t("features.security.p4"),
        t("features.security.p5"),
      ],
      card: {
        icon: "🔒",
        title: t("features.security.tag"),
        rows: [
          ["NightGuard", "Active ✓"],
          ["Face ID", "Enabled"],
          ["Devices", "2 linked"],
          ["Activity", "All clear"],
        ],
      },
    },
  ];

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-[#043d25] via-[#065C37] to-[#0A7A4B] overflow-hidden py-24 px-6 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#F5A623]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-2xl mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-white/40 mb-4">
            {t("features.label")}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            {t("features.hero.title")}
          </h1>
          <p className="text-[15px] text-white/60 leading-relaxed">
            {t("features.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── Feature blocks ── */}
      {features.map((f, i) => {
        const even = i % 2 === 0;
        return (
          <section key={f.tag} className={even ? "bg-white" : "bg-[#F5F7F6]"}>
            <div
              className={`max-w-7xl mx-auto px-6 py-20 flex flex-col ${even ? "md:flex-row" : "md:flex-row-reverse"} gap-14 items-center`}
            >
              {/* Text side */}
              <div className="flex-1 space-y-5">
                <div className="inline-flex items-center gap-2 bg-[#E8F7F0] text-[#065C37] text-[10px] font-extrabold uppercase tracking-[2px] px-3 py-1.5 rounded-full">
                  <span>{f.icon}</span>
                  {f.tag}
                </div>

                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                  {f.title}
                </h2>

                <p className="text-[13px] text-gray-500 leading-relaxed">
                  {f.desc}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {f.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2.5 text-[13px] text-gray-700"
                    >
                      <span className="w-5 h-5 bg-[#E8F7F0] rounded-full flex items-center justify-center flex-shrink-0 mt-px">
                        <span className="text-[#0A7A4B] text-[10px] font-extrabold">
                          ✓
                        </span>
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-block mt-2 bg-[#0A7A4B] text-white text-[12px] font-extrabold px-6 py-3 rounded-xl hover:bg-[#065C37] transition-colors"
                >
                  {t("features.getStarted")}
                </Link>
              </div>

              {/* Card side */}
              <div className="flex-1 flex justify-center">
                <div className="w-full max-w-[300px] bg-white rounded-2xl border border-[#D8E8E2] shadow-[0_12px_48px_rgba(6,92,55,0.12)] overflow-hidden">
                  <div className="bg-gradient-to-br from-[#065C37] to-[#0A7A4B] px-6 py-5 text-center">
                    <span className="text-3xl">{f.card.icon}</span>
                    <p className="text-sm font-extrabold text-white mt-2">
                      {f.card.title}
                    </p>
                  </div>

                  <div className="px-5 py-2">
                    {f.card.rows.map((row) => (
                      <div
                        key={row[0]}
                        className="flex justify-between items-center py-3 border-b border-[#D8E8E2] last:border-none"
                      >
                        <span className="text-[11px] text-gray-400 font-semibold">
                          {row[0]}
                        </span>
                        <span className="text-[11px] font-extrabold text-gray-900">
                          {row[1]}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="px-5 pb-5">
                    <button className="w-full bg-[#0A7A4B] text-white text-[12px] font-extrabold py-3 rounded-xl hover:bg-[#065C37] transition-colors">
                      {f.card.title} →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ── Bottom CTA ── */}
      <section className="relative bg-[#065C37] overflow-hidden py-20 px-6">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            {t("features.cta.title")}
          </h2>
          <p className="text-[13px] text-white/55 mb-10 leading-relaxed">
            {t("features.cta.subtitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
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
      </section>
    </div>
  );
}