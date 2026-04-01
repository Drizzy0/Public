import Link from "next/link";

const features = [
  {
    tag: "Send Money",
    icon: "💸",
    title: "Transfer money instantly, to anyone.",
    desc: "Send money to any CefPay user in seconds for free. Need to send to a bank account or mobile money? We support all major banks, MTN MoMo, Orange Money, and Camtel. Low flat fee, instant delivery.",
    points: [
      "CefPay to CefPay — free & instant",
      "Bank transfers — AFL, CCA Bank, UBA, Ecobank & more",
      "MTN MoMo & Orange Money supported",
      "Send to any phone number in Cameroon",
      "Flat fee of XAF 100 per bank transfer",
    ],
    card: {
      icon: "💸",
      title: "Send Money",
      rows: [
        ["Recipient", "Amina Bello"],
        ["Network", "MTN MoMo · 677 001 234"],
        ["Amount", "XAF 5,000"],
        ["Fee", "XAF 50"],
      ],
    },
  },
  {
    tag: "Pay Bills",
    icon: "⚡",
    title: "Pay every bill without leaving home.",
    desc: "Eneo, CamWater, Canal+, DStv, StarTimes — pay them all directly from your CefPay wallet. Enter your meter or decoder number, confirm, and you're done. Tokens and confirmations sent instantly.",
    points: [
      "Eneo electricity — prepaid & postpaid",
      "CamWater — water bills",
      "Canal+, DStv, StarTimes — TV subscriptions",
      "Tokens sent via SMS instantly",
      "Payment history for all bills",
    ],
    card: {
      icon: "📄",
      title: "Pay Bills",
      rows: [
        ["Service", "Eneo Electricity"],
        ["Meter", "4561234567"],
        ["Amount", "XAF 5,000"],
        ["Token", "1234-5678-9012"],
      ],
    },
  },
  {
    tag: "Airtime & Data",
    icon: "📡",
    title: "Top up any network in seconds.",
    desc: "Buy airtime and data bundles for MTN, Orange, and Camtel. For yourself or anyone else. Quick amount buttons or custom amounts. History of all purchases.",
    points: [
      "MTN, Orange, Camtel supported",
      "Buy for yourself or others",
      "Quick amounts: 500, 1K, 2K, 5K",
      "Data plans from 100MB to 10GB",
      "Purchase history with filters",
    ],
    card: {
      icon: "📶",
      title: "Buy Airtime",
      rows: [
        ["Phone", "677 001 234"],
        ["Network", "MTN Cameroon"],
        ["Amount", "XAF 1,000"],
        ["Fee", "Free"],
      ],
    },
  },
  {
    tag: "Micro Loans",
    icon: "🎓",
    title: "Borrow money when you need it.",
    desc: "Eligible users can borrow up to XAF 150,000 with transparent terms. Choose your loan amount and repayment period. Funds disbursed instantly to your CefPay wallet.",
    points: [
      "Borrow XAF 10,000 to XAF 150,000",
      "1, 2, 3, or 6 month terms",
      "3% monthly interest rate",
      "No hidden fees",
      "Instant disbursement to wallet",
    ],
    card: {
      icon: "🎓",
      title: "Apply for Loan",
      rows: [
        ["Amount", "XAF 100,000"],
        ["Term", "3 Months"],
        ["Monthly", "XAF 34,333"],
        ["Rate", "3%/month"],
      ],
    },
  },
  {
    tag: "Cards",
    icon: "💳",
    title: "Your money, everywhere.",
    desc: "Get a Verve card for online payments, ATM withdrawals, and POS transactions. Virtual cards are free and issued instantly. Physical cards delivered in 3–5 days.",
    points: [
      "Virtual card — free & instant",
      "Physical card — XAF 2,000, delivered in 3–5 days",
      "Works at ATMs and POS terminals",
      "Freeze, unfreeze, block from the app",
      "Separate card PIN for security",
    ],
    card: {
      icon: "💳",
      title: "Virtual Card",
      rows: [
        ["Card", "5399 •••• •••• 7821"],
        ["Holder", "J-P NKODO"],
        ["Expires", "03/29"],
        ["Type", "Verve"],
      ],
    },
  },
  {
    tag: "Security",
    icon: "🔒",
    title: "Protected at every level.",
    desc: "CefPay uses bank-grade security with NightGuard mode, biometric verification, real-time fraud detection, and device management. Your money is safe 24/7.",
    points: [
      "NightGuard — block night transactions",
      "Face ID for large transfers",
      "First-recipient verification",
      "Real-time fraud detection",
      "Device management & activity log",
    ],
    card: {
      icon: "🔒",
      title: "Security",
      rows: [
        ["NightGuard", "Active ✓"],
        ["Face ID", "Enabled"],
        ["Devices", "2 linked"],
        ["Activity", "All clear"],
      ],
    },
  },
];

export default function FeaturesPage() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-[#043d25] via-[#065C37] to-[#0A7A4B] overflow-hidden py-24 px-6 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#F5A623]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-2xl mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-white/40 mb-4">
            What We Offer
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            Everything in one app.
          </h1>
          <p className="text-[15px] text-white/60 leading-relaxed">
            Six powerful features built specifically for how Cameroonians live
            and work with money.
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
                  Get Started →
                </Link>
              </div>

              {/* Card side */}
              <div className="flex-1 flex justify-center">
                <div className="w-full max-w-[300px] bg-white rounded-2xl border border-[#D8E8E2] shadow-[0_12px_48px_rgba(6,92,55,0.12)] overflow-hidden">
                  {/* Card header */}
                  <div className="bg-gradient-to-br from-[#065C37] to-[#0A7A4B] px-6 py-5 text-center">
                    <span className="text-3xl">{f.card.icon}</span>
                    <p className="text-sm font-extrabold text-white mt-2">
                      {f.card.title}
                    </p>
                  </div>

                  {/* Card rows */}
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

                  {/* Card button */}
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
            Ready to try CefPay?
          </h2>
          <p className="text-[13px] text-white/55 mb-10 leading-relaxed">
            Download the app and start sending money, paying bills, and managing
            your finances today.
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