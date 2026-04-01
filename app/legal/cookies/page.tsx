import Link from "next/link";

const cookieTypes = [
  {
    icon: "⚙️",
    name: "Essential Cookies",
    canDisable: false,
    desc: "Required for the website to function. These include session cookies for login state and security tokens. Cannot be disabled.",
  },
  {
    icon: "📊",
    name: "Analytics Cookies",
    canDisable: true,
    desc: "Help us understand website traffic and usage patterns. We use privacy-respecting analytics that do not track individual users across sites.",
  },
  {
    icon: "🎨",
    name: "Preference Cookies",
    canDisable: true,
    desc: "Remember your language choice (English/Français) and display preferences so you don't have to reset them each visit.",
  },
];

const noList = [
  "Advertising or tracking cookies",
  "Third-party marketing cookies",
  "Cross-site tracking of any kind",
  "Selling data to advertisers",
];

const sections = [
  {
    num: "01",
    title: "What Are Cookies",
    body: "Cookies are small text files stored on your device when you visit our website (cefpay.cm). They help us remember your preferences, understand how you use our site, and improve your experience. Note: the CefPay mobile app does not use browser cookies.",
  },
  {
    num: "04",
    title: "Managing Cookies",
    body: "You can control cookies through your browser settings. Disabling essential cookies may prevent certain features from working correctly. To opt out of analytics, use your browser's 'Do Not Track' setting or contact us at support@cefpay.cm.",
  },
  {
    num: "05",
    title: "Third-Party Cookies",
    body: "The only third-party cookies present are from our analytics provider, which processes anonymised data in compliance with ANTIC regulations. We do not allow advertising networks or social media trackers on our website.",
  },
];

export default function CookiesPage() {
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
            Cookie Policy
          </h1>
          <p className="text-sm text-white/55">
            Last updated: March 1, 2026 · Governing law: Republic of Cameroon
          </p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 py-16">
        {/* Section 01 */}
        <section className="flex gap-6 items-start mb-10">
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

        {/* Section 02 — Cookie types */}
        <section className="flex gap-6 items-start mb-10">
          <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-extrabold text-[#0A7A4B]">
              02
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-extrabold text-gray-900 mb-4">
              Cookies We Use
            </h3>
            <div className="space-y-3">
              {cookieTypes.map((c) => (
                <div
                  key={c.name}
                  className="bg-[#F5F7F6] border border-[#D8E8E2] rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{c.icon}</span>
                      <p className="text-[12px] font-extrabold text-gray-900">
                        {c.name}
                      </p>
                    </div>
                    <span
                      className={`text-[9px] font-extrabold uppercase tracking-[1.5px] px-2.5 py-1 rounded-full ${
                        c.canDisable
                          ? "bg-[#FFF3D1] text-[#d97706]"
                          : "bg-[#E8F7F0] text-[#0A7A4B]"
                      }`}
                    >
                      {c.canDisable ? "Optional" : "Required"}
                    </span>
                  </div>
                  <p className="text-[13px] text-gray-500 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03 — We do NOT use */}
        <section className="flex gap-6 items-start mb-10">
          <div className="w-10 h-10 bg-[#E8F7F0] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-extrabold text-[#0A7A4B]">
              03
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-extrabold text-gray-900 mb-4">
              We Do Not Use
            </h3>
            <div className="space-y-2">
              {noList.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-[13px] text-gray-600"
                >
                  <span className="w-5 h-5 bg-red-50 border border-red-100 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] text-red-400 font-extrabold">
                    ✕
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sections 04 & 05 */}
        {sections.slice(1).map((sec) => (
          <section key={sec.num} className="flex gap-6 items-start mb-10">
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

        {/* Bottom nav */}
        <div className="mt-6 pt-8 border-t border-[#D8E8E2] flex flex-col sm:flex-row gap-3 justify-between items-center">
          <Link
            href="/legal/terms"
            className="text-[12px] font-extrabold text-gray-500 hover:text-[#0A7A4B] transition-colors"
          >
            ← Terms of Service
          </Link>
          <Link
            href="/legal/aml"
            className="text-[12px] font-extrabold text-[#0A7A4B] hover:underline"
          >
            AML Policy →
          </Link>
        </div>
      </article>
    </div>
  );
}