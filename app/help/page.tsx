"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  {
    icon: "💸",
    title: "Sending Money",
    faqs: [
      {
        q: "How do I send money to another CefPay user?",
        a: "Go to Home → Send → enter the recipient's phone number or CefPay ID → enter amount → confirm with your PIN. Transfers between CefPay users are instant and free.",
      },
      {
        q: "Can I send money to a bank account?",
        a: "Yes. Select Bank Transfer, choose the bank, enter the account number, enter amount, and confirm with PIN. A flat fee of XAF 100 applies. Delivery is within minutes during banking hours.",
      },
      {
        q: "Can I send to MTN MoMo or Orange Money?",
        a: "Yes. Enter the recipient's phone number and CefPay will auto-detect the network. Select the transfer type and confirm. Fee is XAF 50 per transfer.",
      },
      {
        q: "What is the daily transfer limit?",
        a: "Tier 1 users: XAF 500,000 per day. Tier 2 users: XAF 2,000,000 per day. Tier 3 users: XAF 5,000,000 per day. Upgrade your KYC tier in Profile to increase your limit.",
      },
    ],
  },
  {
    icon: "📲",
    title: "Receiving Money",
    faqs: [
      {
        q: "How do I receive money on CefPay?",
        a: "Share your phone number or tap Receive on the Home screen to show your QR code. Anyone with CefPay can scan it and send money instantly.",
      },
      {
        q: "I was expecting a transfer but it hasn't arrived. What do I do?",
        a: "Check your transaction history first. If the sender says it was sent, ask for the transaction reference. Bank and MoMo transfers can take up to 30 minutes. If still missing, contact support with the reference number.",
      },
      {
        q: "Can I receive money from outside Cameroon?",
        a: "Currently CefPay supports transfers within Cameroon only. International transfers are coming in a future update.",
      },
    ],
  },
  {
    icon: "💳",
    title: "Cards",
    faqs: [
      {
        q: "How do I get a CefPay card?",
        a: "Go to Cards tab → Request Card → Choose Virtual (free, instant) or Physical (XAF 2,000, 3–5 days delivery). Virtual cards work for online payments.",
      },
      {
        q: "Can I use my card at an ATM?",
        a: "Physical cards can be used at any Verve-enabled ATM in Cameroon. Virtual cards are for online payments only.",
      },
      {
        q: "How do I freeze or block my card?",
        a: "Go to Cards → tap your card → use the Freeze toggle to temporarily pause it, or Block Card to permanently deactivate it. You'll need to request a new card after blocking.",
      },
    ],
  },
  {
    icon: "🎓",
    title: "Loans",
    faqs: [
      {
        q: "Am I eligible for a loan?",
        a: "You need: KYC Tier 2 verified, account active for 3+ months, no outstanding loans, and consistent transaction history. Check your eligibility in the Loans tab.",
      },
      {
        q: "How much can I borrow?",
        a: "Eligible users can borrow between XAF 10,000 and XAF 150,000, depending on your credit score and account activity.",
      },
      {
        q: "What is the interest rate?",
        a: "3% per month. A XAF 100,000 loan over 3 months would cost XAF 103,000 total (XAF 34,333/month). Late payments incur a 2% per week penalty.",
      },
    ],
  },
  {
    icon: "🔒",
    title: "Account Security",
    faqs: [
      {
        q: "How do I reset my PIN?",
        a: "On the login screen, tap 'Forgot PIN' → enter your phone number → verify with OTP → set a new 6-digit PIN. You can also change your PIN from Profile → Security → Change App PIN.",
      },
      {
        q: "What is NightGuard?",
        a: "NightGuard blocks or requires Face ID for transactions during custom curfew hours (e.g. 10pm–6am). Enable it in Security settings.",
      },
      {
        q: "How do I remove a device from my account?",
        a: "Go to Profile → Security → Linked Devices → tap Remove on any device you don't recognize. That device will be logged out immediately.",
      },
      {
        q: "What happens if someone gets my PIN?",
        a: "Change your PIN immediately in Security settings. Enable biometric login and NightGuard for extra protection. If you suspect unauthorized access, contact support immediately.",
      },
    ],
  },
];

export default function HelpPage() {
  const [search, setSearch] = useState("");
  const [openCat, setOpenCat] = useState<number | null>(0);
  const [openQ, setOpenQ] = useState<string | null>(null);

  const allFaqs = categories.flatMap((cat, ci) =>
    cat.faqs.map((faq, fi) => ({ ...faq, key: `${ci}-${fi}` })),
  );

  const filtered =
    search.trim().length > 0
      ? allFaqs.filter(
          (f) =>
            f.q.toLowerCase().includes(search.toLowerCase()) ||
            f.a.toLowerCase().includes(search.toLowerCase()),
        )
      : null;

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
        <div className="absolute bottom-[-60px] left-[-40px] w-[300px] h-[300px] bg-[#0A7A4B]/25 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative max-w-2xl mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-white/40 mb-5">
            Help Centre
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            How can we help?
          </h1>
          <p className="text-[15px] text-white/65 max-w-md mx-auto leading-relaxed mb-8">
            Search our help centre or browse by category below.
          </p>

          {/* Search bar */}
          <div className="max-w-xl mx-auto flex gap-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search — e.g. how to send money, reset PIN, KYC…"
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-5 py-3.5 text-sm text-white placeholder-white/40 outline-none focus:border-white/50 focus:bg-white/15 transition-all"
            />
            <button className="bg-[#F5A623] text-black text-sm font-extrabold px-6 py-3.5 rounded-xl hover:bg-[#ffb733] transition-colors shadow-[0_4px_16px_rgba(245,166,35,0.35)]">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* ── Search Results ── */}
      {filtered && (
        <section className="max-w-3xl mx-auto px-6 py-14">
          <p className="text-xs text-gray-400 font-semibold mb-5">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for
            &ldquo;{search}&rdquo;
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[#D8E8E2] rounded-2xl">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-base font-extrabold text-gray-900 mb-2">
                No results found
              </p>
              <p className="text-sm text-gray-500 mb-6">
                Try different keywords or contact our support team.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-[#0A7A4B] text-white text-[12px] font-extrabold px-6 py-3 rounded-xl hover:bg-[#065C37] transition-colors"
              >
                Contact Support →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((faq) => (
                <div
                  key={faq.key}
                  className="bg-white border border-[#D8E8E2] rounded-xl overflow-hidden hover:border-[#0A7A4B] transition-colors"
                >
                  <button
                    onClick={() => setOpenQ(openQ === faq.key ? null : faq.key)}
                    className="flex justify-between items-center w-full text-left px-6 py-4"
                  >
                    <p className="text-sm font-bold text-gray-900 pr-4">
                      {faq.q}
                    </p>
                    <span
                      className={`text-lg text-gray-400 flex-shrink-0 transition-transform ${openQ === faq.key ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  {openQ === faq.key && (
                    <div className="px-6 pb-5">
                      <p className="text-[13px] text-gray-500 leading-relaxed bg-[#F5F7F6] rounded-xl p-4">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ── Categories ── */}
      {!filtered && (
        <section className="max-w-3xl mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
              Browse by Category
            </p>
            <h2 className="text-2xl font-extrabold text-gray-900">
              Find your answer fast
            </h2>
          </div>

          <div className="space-y-3">
            {categories.map((cat, catIndex) => (
              <div
                key={catIndex}
                className="bg-white border border-[#D8E8E2] rounded-2xl overflow-hidden hover:border-[#0A7A4B] transition-colors"
              >
                {/* Category header */}
                <button
                  onClick={() =>
                    setOpenCat(openCat === catIndex ? null : catIndex)
                  }
                  className="flex items-center justify-between w-full px-6 py-5 hover:bg-[#F5F7F6] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                      {cat.icon}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-extrabold text-gray-900">
                        {cat.title}
                      </p>
                      <p className="text-[11px] text-gray-400 font-medium">
                        {cat.faqs.length} questions
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-gray-400 text-sm font-bold transition-transform duration-200 ${openCat === catIndex ? "rotate-180" : ""}`}
                  >
                    ▾
                  </span>
                </button>

                {/* FAQ items */}
                {openCat === catIndex && (
                  <div className="border-t border-[#D8E8E2]">
                    {cat.faqs.map((faq, fIndex) => {
                      const key = `${catIndex}-${fIndex}`;
                      return (
                        <div
                          key={fIndex}
                          className="border-b border-[#F5F7F6] last:border-0"
                        >
                          <button
                            onClick={() => setOpenQ(openQ === key ? null : key)}
                            className="flex items-center justify-between w-full px-6 py-4 hover:bg-[#F5F7F6] text-left transition-colors"
                          >
                            <p className="text-[13px] font-semibold text-gray-700 pr-4">
                              {faq.q}
                            </p>
                            <span
                              className={`text-[#0A7A4B] font-extrabold text-lg flex-shrink-0 transition-transform ${openQ === key ? "rotate-45" : ""}`}
                            >
                              +
                            </span>
                          </button>
                          {openQ === key && (
                            <div className="px-6 pb-4">
                              <p className="text-[13px] text-gray-500 leading-relaxed bg-[#F5F7F6] rounded-xl p-4">
                                {faq.a}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Still need help ── */}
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
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
            Still need help?
          </h2>
          <p className="text-sm text-white/60 mb-10 max-w-md mx-auto leading-relaxed">
            Our support team is available Monday–Saturday, 8am–8pm. We typically
            respond within 5 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="bg-[#F5A623] text-black font-extrabold text-sm px-8 py-4 rounded-xl hover:bg-[#ffb733] transition-colors shadow-[0_4px_16px_rgba(245,166,35,0.35)]"
            >
              Contact Support →
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 text-white font-extrabold text-sm px-8 py-4 rounded-xl hover:bg-white/20 transition-colors border border-white/15"
            >
              💬 Live Chat
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}