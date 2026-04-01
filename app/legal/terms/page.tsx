import Link from "next/link";

const sections = [
  {
    num: "01",
    title: "Acceptance of Terms",
    body: "By creating a CefPay account or using any CefPay service, you agree to be bound by these Terms of Service. If you do not agree, you may not use the platform. CefPay reserves the right to update these terms at any time with notice via the app or email.",
  },
  {
    num: "02",
    title: "Eligibility",
    body: "You must be at least 18 years old, possess a valid Cameroonian phone number, and provide accurate personal information during registration. You are responsible for maintaining the security of your account credentials including your PIN and biometric settings.",
  },
  {
    num: "03",
    title: "Account & KYC",
    body: null,
    tiers: [
      {
        label: "Tier 1 — Basic",
        limit: "XAF 500,000 / day",
        desc: "Phone number verification",
      },
      {
        label: "Tier 2 — Full KYC",
        limit: "XAF 2,000,000 / day",
        desc: "Government ID + address",
      },
      {
        label: "Tier 3 — Premium",
        limit: "XAF 5,000,000 / day",
        desc: "Income verification + EDD",
      },
    ],
  },
  {
    num: "04",
    title: "Transactions & Fees",
    body: null,
    fees: [
      { type: "CefPay to CefPay", fee: "Free" },
      { type: "Bank Transfer", fee: "XAF 100" },
      { type: "Mobile Money (MTN / Orange)", fee: "XAF 50" },
      { type: "Betting Top-up", fee: "XAF 50" },
      { type: "Airtime & Bills", fee: "Free" },
    ],
    note: "All fees are displayed before you confirm any transaction. CefPay reserves the right to modify fee structures with prior notice.",
  },
  {
    num: "05",
    title: "Loans",
    body: "Micro-loans are available to eligible Tier 2+ users. Interest rate is 3% per month. Late payments incur a penalty of 2% per week. Loan amounts range from XAF 10,000 to XAF 150,000. Failure to repay may result in account restrictions and reporting to credit bureaus.",
  },
  {
    num: "06",
    title: "Prohibited Activities",
    body: "Users may not use CefPay for money laundering, terrorism financing, fraud, or any illegal activity. Users may not create multiple accounts, share account access, or attempt to circumvent security measures. Violations will result in immediate account suspension and reporting to authorities.",
  },
  {
    num: "07",
    title: "Limitation of Liability",
    body: "CefPay is not liable for losses caused by unauthorized access due to user negligence, third-party service outages (banks, mobile networks), or force majeure events. CefPay's total liability is limited to the amount of the specific transaction in dispute.",
  },
  {
    num: "08",
    title: "Governing Law",
    body: "These terms are governed by the laws of the Republic of Cameroon and the CEMAC regulatory framework. Any disputes shall be resolved through arbitration in Yaoundé, Cameroon.",
  },
];

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p className="text-sm text-white/55">
            Last updated: March 1, 2026 · Governing law: Republic of Cameroon
          </p>
        </div>
      </section>

      {/* ── Content ── */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <div className="space-y-10">
          {sections.map((sec) => (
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

                {sec.body && (
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {sec.body}
                  </p>
                )}

                {/* KYC tiers */}
                {"tiers" in sec && sec.tiers && (
                  <div className="space-y-2.5">
                    {sec.tiers.map((t) => (
                      <div
                        key={t.label}
                        className="bg-[#F5F7F6] border border-[#D8E8E2] rounded-xl p-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-[12px] font-extrabold text-gray-900 mb-0.5">
                            {t.label}
                          </p>
                          <p className="text-[11px] text-gray-400">{t.desc}</p>
                        </div>
                        <span className="text-[12px] font-extrabold text-[#0A7A4B] bg-[#E8F7F0] px-3 py-1.5 rounded-lg whitespace-nowrap">
                          {t.limit}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Fee table */}
                {"fees" in sec && sec.fees && (
                  <>
                    <div className="bg-white border border-[#D8E8E2] rounded-xl overflow-hidden mb-3">
                      {sec.fees.map((f, i) => (
                        <div
                          key={f.type}
                          className={`flex justify-between items-center px-4 py-3 ${i < sec.fees!.length - 1 ? "border-b border-[#F5F7F6]" : ""}`}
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
                    {sec.note && (
                      <p className="text-[12px] text-gray-400 leading-relaxed">
                        {sec.note}
                      </p>
                    )}
                  </>
                )}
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
            ← Privacy Policy
          </Link>
          <Link
            href="/legal/cookies"
            className="text-[12px] font-extrabold text-[#0A7A4B] hover:underline"
          >
            Cookie Policy →
          </Link>
        </div>
      </article>
    </div>
  );
}