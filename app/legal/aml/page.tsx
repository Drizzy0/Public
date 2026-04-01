import Link from "next/link";

const kycTiers = [
  {
    tier: "Tier 1",
    steps: ["Phone number OTP verification", "Basic identity info"],
  },
  {
    tier: "Tier 2",
    steps: [
      "Government-issued ID (CNI / Passport / Driver's License)",
      "Selfie biometric match via Smile Identity",
      "Proof of address",
    ],
  },
  {
    tier: "Tier 3",
    steps: [
      "Income verification",
      "Enhanced due diligence (EDD)",
      "Source of funds declaration",
    ],
  },
];

const monitoringFlags = [
  "Large round-number transactions (XAF 100K / 500K / 1M)",
  "Rapid successive transfers to multiple recipients",
  "Transactions from new devices following account changes",
  "Transfers to or from high-risk or sanctioned entities",
  "Unusual patterns inconsistent with user transaction history",
];

const sections = [
  {
    num: "01",
    title: "Our Commitment",
    body: "CefPay is committed to preventing money laundering, terrorism financing, and all forms of financial crime. We operate a robust Anti-Money Laundering (AML) and Counter-Terrorism Financing (CTF) programme that complies fully with CEMAC regulations, ANIF requirements, BEAC directives, and COBAC supervisory standards.",
  },
  {
    num: "04",
    title: "Reporting Obligations",
    body: "CefPay is legally obligated to report suspicious transactions to ANIF (Agence Nationale d'Investigation Financière). We file Suspicious Transaction Reports (STRs) within the timeframes prescribed by regulation. We cooperate fully with COBAC, ANIF, and law enforcement in all AML investigations. Users are not notified when an STR is filed, as required by law.",
  },
  {
    num: "05",
    title: "Sanctions Screening",
    body: "All users and transactions are screened against applicable sanctions lists including UN Security Council sanctions, EU consolidated list, and nationally designated persons. Accounts found to be associated with sanctioned individuals or entities will be frozen immediately and reported to the relevant authorities.",
  },
  {
    num: "06",
    title: "Record Keeping",
    body: "CefPay retains all customer identification records, transaction records, and compliance documentation for a minimum of 7 years from the date of account closure or transaction, in compliance with COBAC record-keeping requirements.",
  },
  {
    num: "07",
    title: "Staff Training",
    body: "All CefPay staff with access to financial data receive regular AML/CTF training upon hiring and annually thereafter. Our Compliance Officer holds full responsibility for our AML programme and reports directly to the Board.",
  },
  {
    num: "08",
    title: "Contact",
    body: "AML and compliance enquiries: compliance@cefpay.cm — Head of Compliance, CefPay Technologies SA, Bastos, Yaoundé, Cameroon.",
  },
];

export default function AmlPage() {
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
            ← Legal & Compliance
          </Link>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            AML Policy
          </h1>
          <p className="text-sm text-white/55">
            Last updated: March 1, 2026 · COBAC & ANIF compliant · Governing
            law: Republic of Cameroon
          </p>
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
                {sections[0].title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {sections[0].body}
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
                Know Your Customer (KYC)
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                All CefPay users must complete identity verification before
                accessing financial services. Our KYC process is tiered:
              </p>
              <div className="space-y-3">
                {kycTiers.map((t) => (
                  <div
                    key={t.tier}
                    className="bg-[#F5F7F6] border border-[#D8E8E2] rounded-xl p-4"
                  >
                    <p className="text-[11px] font-extrabold uppercase tracking-[1.5px] text-[#0A7A4B] mb-2">
                      {t.tier}
                    </p>
                    <ul className="space-y-1">
                      {t.steps.map((s) => (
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
                Transaction Monitoring
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                CefPay operates a real-time transaction monitoring system. The
                following patterns are automatically flagged for review:
              </p>
              <div className="space-y-2">
                {monitoringFlags.map((flag) => (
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

          {/* Remaining sections */}
          {sections.slice(1).map((sec) => (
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
            ← Cookie Policy
          </Link>
          <Link
            href="/legal"
            className="text-[12px] font-extrabold text-[#0A7A4B] hover:underline"
          >
            Back to Legal →
          </Link>
        </div>
      </article>
    </div>
  );
}