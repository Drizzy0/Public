import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const stats = [
    { num: "50K", sup: "+", label: "Active Users Across Cameroon" },
    { num: "XAF 2B", sup: "+", label: "Transactions Processed" },
    { num: "99.9", sup: "%", label: "App Uptime Guaranteed" },
  ];

  const features = [
    {
      icon: "💸",
      title: "Send Money",
      desc: "Transfer instantly to any CefPay user, bank account, or mobile money wallet. MTN, Orange, and all major banks supported.",
    },
    {
      icon: "⚡",
      title: "Pay Bills",
      desc: "Pay Eneo, CamWater, Canal+, DStv, and StarTimes directly from your wallet. No queues, no cash needed.",
    },
    {
      icon: "📡",
      title: "Airtime & Data",
      desc: "Top up MTN, Orange, or Camtel for yourself or anyone else. Earn 3% cashback on every recharge.",
    },
    {
      icon: "💳",
      title: "Virtual & Physical Cards",
      desc: "Get a free virtual Verve card instantly for online payments. Or order a physical card delivered to your door.",
    },
    {
      icon: "🎓",
      title: "Quick Loans",
      desc: "Get a loan in minutes based on your transaction history. No paperwork. No bank visit. Repay automatically.",
    },
    {
      icon: "🏦",
      title: "Savings & Referrals",
      desc: "Set savings goals and earn interest. Refer friends and earn XAF 500 for every successful signup.",
    },
  ];

  const trust = [
    {
      icon: "🔐",
      title: "AES-256 Encryption",
      desc: "All your data is encrypted at rest and in transit using military-grade AES-256 standards.",
    },
    {
      icon: "🫆",
      title: "Biometric Auth",
      desc: "Log in with your fingerprint or Face ID. No passwords to forget or get stolen.",
    },
    {
      icon: "🏛️",
      title: "COBAC Regulated",
      desc: "Fully compliant with COBAC, BEAC, and MINFI regulations. Your funds are protected by law.",
    },
    {
      icon: "💚",
      title: "99.9% Uptime",
      desc: "Real-time infrastructure monitoring ensures CefPay is always available when you need it.",
    },
  ];

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-[#043d25] via-[#065C37] to-[#0A7A4B] overflow-hidden min-h-[92vh] flex items-center">
        {/* Background glow blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0A7A4B]/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#043d25]/60 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 w-full py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div className="space-y-7 z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm text-white/80 text-[11px] font-semibold px-4 py-2 rounded-full">
              🇨🇲 Built for Cameroon · Licensed by COBAC
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
              Beyond
              <br />
              <span className="text-[#F5A623]">Banking.</span>
            </h1>

            <p className="text-[15px] text-white/65 leading-relaxed max-w-md">
              Send money, pay bills, buy airtime, and more — all in one app
              built for Cameroon. Fast, secure, and free to start.
            </p>

            {/* Store badges */}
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

          {/* Right — image */}
          <div className="relative flex justify-center items-end z-10">
            {/* Glow behind image */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[340px] bg-[#F5A623]/10 rounded-full blur-[80px]" />

            {/* Image with gradient fade at bottom */}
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

        {/* Bottom fade into stats bar */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#043d25] to-transparent pointer-events-none" />
      </section>

      {/* ── STATS BAR ────────────────────────────────────── */}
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

      {/* ── FEATURES ─────────────────────────────────────── */}
      <section className="bg-[#F5F7F6] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
              What We Offer
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Everything you need,
              <br />
              in one app
            </h2>
            <p className="text-sm text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
              From sending money to paying bills, CefPay handles your daily
              financial life so you don't have to think twice.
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
                  Learn more →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECURITY TRUST ───────────────────────────────── */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
              Security
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Your money is safe
              <br />
              with us
            </h2>
            <p className="text-sm text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
              CefPay is built with bank-grade security from the ground up. Every
              transaction is protected, every account is verified.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trust.map((t) => (
              <div
                key={t.title}
                className="bg-[#F5F7F6] rounded-2xl border border-[#D8E8E2] p-6
                           hover:shadow-[0_8px_32px_rgba(10,122,75,0.10)]
                           hover:border-[#0A7A4B] transition-all duration-200"
              >
                <div className="w-12 h-12 bg-[#065C37] rounded-xl flex items-center justify-center mb-4">
                  <span className="text-xl">{t.icon}</span>
                </div>
                <h4 className="text-sm font-extrabold text-gray-900 mb-2">
                  {t.title}
                </h4>
                <p className="text-[12px] text-gray-500 leading-relaxed">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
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
            Ready to go beyond banking?
          </h2>
          <p className="text-sm text-white/60 mb-10 leading-relaxed">
            Join thousands of Cameroonians who send, save, and pay with CefPay
            every day.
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
            Free to download · Available on Android · iOS coming soon
          </p>
        </div>
      </section>
    </div>
  );
}