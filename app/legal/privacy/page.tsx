import Link from "next/link";

const sections = [
  {
    num: "01",
    title: "Who We Are",
    body: "CefPay is a financial technology company registered in Cameroon, operating under a licensed bank partnership model supervised by COBAC. We provide mobile-first financial services including money transfers, bill payments, airtime purchases, micro-loans, and virtual/physical card issuance.",
  },
  {
    num: "02",
    title: "Information We Collect",
    body: null,
    blocks: [
      {
        label: "Account Information",
        text: "Full name, phone number, date of birth, nationality, email address, and residential address provided during registration and KYC verification.",
      },
      {
        label: "Identity Documents",
        text: "National ID card (CNI), passport, or driver's license, and a selfie photograph for identity verification purposes.",
      },
      {
        label: "Financial Data",
        text: "Transaction history, wallet balance, loan records, card details, and payment recipients.",
      },
      {
        label: "Device Information",
        text: "Device model, operating system, app version, IP address, and device identifiers for security and fraud prevention.",
      },
    ],
  },
  {
    num: "03",
    title: "How We Use Your Information",
    body: "We use your information to provide and improve our services, process transactions, verify your identity (KYC), detect and prevent fraud, comply with regulatory requirements (COBAC, ANIF, BEAC), send transaction notifications, and respond to support inquiries.",
  },
  {
    num: "04",
    title: "Data Sharing",
    body: "We do not sell your personal data. We share information only with our licensed partner bank (for fund custody), KYC verification providers (Smile Identity), payment processors (for bank and mobile money transfers), and regulatory authorities when required by law.",
  },
  {
    num: "05",
    title: "Data Security",
    body: "All data is encrypted using AES-256 at rest and TLS 1.3 in transit. PINs are hashed with Argon2id and never stored in plain text. Biometric data is processed on-device and never transmitted to our servers. We maintain SOC 2-aligned security practices and conduct regular security audits.",
  },
  {
    num: "06",
    title: "Your Rights",
    body: "You have the right to access, correct, and delete your personal data. You may request a copy of your data or account closure by contacting support@cefpay.cm. Account deletion is subject to regulatory retention requirements (7 years for financial records per COBAC guidelines).",
  },
  {
    num: "07",
    title: "Contact Us",
    body: "For privacy-related inquiries, contact our Data Protection Officer at privacy@cefpay.cm or write to CefPay Technologies SA, Bastos, Yaoundé, Cameroon.",
  },
];

export default function PrivacyPage() {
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
            Privacy Policy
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
              {/* Number pill */}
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

                {sec.blocks && (
                  <div className="space-y-3">
                    {sec.blocks.map((b) => (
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
                )}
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
            ← Back to Legal
          </Link>
          <div className="flex gap-3">
            <Link
              href="/legal/terms"
              className="text-[12px] font-extrabold text-gray-500 hover:text-[#0A7A4B] transition-colors"
            >
              Terms of Service →
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}