export default function AboutPage() {
  const timeline = [
    {
      year: "2024",
      title: "The Idea",
      text: "Idea born — research into Cameroon's unbanked population and mobile money gaps.",
      gold: false,
    },
    {
      year: "Early 2025",
      title: "The Blueprint",
      text: "Blueprint finalised. Tech stack chosen. Core team assembled.",
      gold: false,
    },
    {
      year: "Late 2025",
      title: "Beta Launch",
      text: "Beta launch in Yaoundé and Douala. First 1,000 users onboarded.",
      gold: false,
    },
    {
      year: "2026 · Now",
      title: "National Launch",
      text: "National launch. 50,000+ users. Expanding across CEMAC.",
      gold: true,
    },
  ];

  const team = [
    {
      initials: "AN",
      name: "Alice Ngono",
      title: "CEO & Co-Founder",
      bio: "10 years in fintech across West and Central Africa. Former product lead at a CEMAC-region bank.",
      color: "#0A7A4B",
      tag: "Fintech · Strategy",
    },
    {
      initials: "BF",
      name: "Bruno Foka",
      title: "CTO & Co-Founder",
      bio: "Full-stack engineer with deep expertise in Node.js, React Native, and payment infrastructure.",
      color: "#d97706",
      tag: "Engineering · Infrastructure",
    },
    {
      initials: "CM",
      name: "Claire Mbah",
      title: "Head of Compliance",
      bio: "Former COBAC compliance officer. Expert in CEMAC financial regulations and AML frameworks.",
      color: "#7c3aed",
      tag: "Compliance · AML",
    },
    {
      initials: "DT",
      name: "Daniel Tabi",
      title: "Head of Product",
      bio: "UX and product design focused on mobile-first experiences for African markets.",
      color: "#0891b2",
      tag: "Product · UX",
    },
  ];

  const regulators = [
    {
      badge: "COBAC",
      name: "COBAC",
      label: "Primary Regulator",
      desc: "Commission Bancaire de l'Afrique Centrale. The regional banking commission that supervises all financial institutions in the CEMAC zone.",
    },
    {
      badge: "BEAC",
      name: "BEAC",
      label: "Central Bank",
      desc: "Banque des États de l'Afrique Centrale. The central bank regulating monetary policy and payment systems across CEMAC.",
    },
    {
      badge: "MINFI",
      name: "MINFI",
      label: "Finance Ministry",
      desc: "Ministère des Finances. Cameroon's Ministry of Finance overseeing all licensed financial institutions operating in the country.",
    },
    {
      badge: "ANIF",
      name: "ANIF",
      label: "AML & CTF",
      desc: "Agence Nationale d'Investigation Financière. Anti-money laundering and counter-terrorism financing oversight.",
    },
    {
      badge: "ANTIC",
      name: "ANTIC",
      label: "Data Protection",
      desc: "Agence Nationale des Technologies de l'Information. Regulates digital services and data protection in Cameroon.",
    },
  ];

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-[#043d25] via-[#065C37] to-[#0A7A4B] overflow-hidden py-28 px-6 text-center">
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow blobs */}
        <div className="absolute top-[-100px] right-[-80px] w-[420px] h-[420px] bg-[#F5A623]/6 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-80px] left-[-60px] w-[340px] h-[340px] bg-[#0A7A4B]/30 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative max-w-2xl mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-white/40 mb-5">
            About Us
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            Built for Cameroon.
            <br />
            <span className="text-[#F5A623]">Built to last.</span>
          </h1>
          <p className="text-[15px] text-white/65 max-w-lg mx-auto leading-relaxed mb-8">
            We believe every Cameroonian deserves access to fast, safe, and
            affordable financial services — without needing a bank account.
          </p>
          <div className="flex justify-center flex-wrap gap-3">
            {[
              "🇨🇲 Made in Cameroon",
              "🏛️ COBAC Licensed",
              "🔒 CEMAC Compliant",
            ].map((b) => (
              <span
                key={b}
                className="text-[11px] font-semibold text-white/70 bg-white/8 border border-white/15 px-4 py-1.5 rounded-full backdrop-blur-sm"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission */}
          <div className="bg-white border-2 border-[#D8E8E2] rounded-2xl p-10 hover:shadow-[0_12px_40px_rgba(10,122,75,0.1)] hover:border-[#0A7A4B] transition-all duration-200">
            <div className="w-14 h-14 bg-[#E8F7F0] rounded-2xl flex items-center justify-center text-3xl mb-6">
              🎯
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-3">
              Our Mission
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              To make financial services accessible to every Cameroonian —
              regardless of income, location, or banking status. Fast, secure,
              and free to start.
            </p>
            <div className="h-[3px] w-12 bg-[#0A7A4B] rounded-full" />
          </div>

          {/* Vision */}
          <div className="bg-[#FFFBF0] border-2 border-[#F5A623] rounded-2xl p-10 hover:shadow-[0_12px_40px_rgba(245,166,35,0.12)] transition-all duration-200">
            <div className="w-14 h-14 bg-[#FFF3D1] rounded-2xl flex items-center justify-center text-3xl mb-6">
              🌍
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-3">
              Our Vision
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-6">
              A future where every person in the CEMAC region has access to
              fast, safe, and affordable banking — from their phone, in their
              language, on their terms.
            </p>
            <div className="h-[3px] w-12 bg-[#F5A623] rounded-full" />
          </div>
        </div>
      </section>

      {/* ── Our Story + Timeline ── */}
      <section className="bg-[#F5F7F6]">
        <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row gap-16 items-start">
          {/* Story text */}
          <div className="flex-1">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-4">
              Our Story
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              Why we built CefPay.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              In Cameroon, millions of people send money through agents, stand
              in queues to pay electricity bills, and have no access to credit —
              not because they don't need it, but because the system wasn't
              built for them.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              CefPay was built to change that. One app. Every financial service
              you need. Built specifically for how Cameroonians live, work, and
              send money.
            </p>
            <div className="flex items-start gap-3 bg-[#E8F7F0] border-l-4 border-[#0A7A4B] rounded-r-xl p-4 mt-6">
              <span className="text-lg">💡</span>
              <p className="text-sm font-bold text-[#065C37] leading-relaxed">
                Modelled on OPay's success in Nigeria — built for the CEMAC
                region.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="flex-1">
            <div className="relative pl-14">
              {/* Vertical line */}
              <div className="absolute left-5 top-5 bottom-5 w-[2px] bg-gradient-to-b from-[#0A7A4B] to-[#F5A623] rounded-full" />

              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative mb-9 last:mb-0 ${item.gold ? "" : ""}`}
                >
                  {/* Marker */}
                  <div
                    className={`absolute -left-9 top-0 w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-extrabold shadow-md ring-4 ${
                      item.gold
                        ? "bg-[#F5A623] text-[#032d1c] ring-[#FFF3D1]"
                        : "bg-[#0A7A4B] text-white ring-[#E8F7F0]"
                    }`}
                  >
                    {index + 1}
                  </div>

                  {/* Content */}
                  <div
                    className={`rounded-2xl p-5 ${item.gold ? "bg-[#FFFBF0] border-2 border-[#F5A623]" : "bg-white border border-[#D8E8E2]"}`}
                  >
                    <p
                      className={`text-[10px] font-extrabold uppercase tracking-[2px] mb-1 ${item.gold ? "text-[#F5A623]" : "text-[#0A7A4B]"}`}
                    >
                      {item.year}
                    </p>
                    <p className="text-sm font-extrabold text-gray-900 mb-1">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
            The Team
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
            The people behind CefPay
          </h2>
          <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
            A lean, focused team of builders, bankers, and technologists —
            united by one goal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-white border border-[#D8E8E2] rounded-2xl p-6 text-center hover:border-[#0A7A4B] hover:shadow-[0_16px_48px_rgba(10,122,75,0.12)] transition-all duration-200 relative overflow-hidden"
            >
              {/* Top bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0A7A4B] to-[#F5A623] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Avatar ring */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: `${member.color}20` }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-extrabold text-white"
                  style={{ background: member.color }}
                >
                  {member.initials}
                </div>
              </div>

              <h4 className="text-sm font-extrabold text-gray-900 mb-1">
                {member.name}
              </h4>
              <p className="text-[10px] font-bold text-[#0A7A4B] uppercase tracking-wide mb-3">
                {member.title}
              </p>
              <p className="text-xs text-gray-500 leading-5 mb-4">
                {member.bio}
              </p>
              <span className="inline-block text-[10px] font-bold text-[#065C37] bg-[#E8F7F0] px-3 py-1 rounded-full">
                {member.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Regulatory ── */}
      <section className="bg-[#F5F7F6]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
              Regulatory
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
              Licensed and regulated
            </h2>
            <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
              CefPay operates under the oversight of the following regulatory
              bodies across the CEMAC zone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {regulators.map((reg, index) => (
              <div
                key={index}
                className="bg-white border border-[#D8E8E2] rounded-2xl p-6 text-center hover:border-[#0A7A4B] hover:shadow-[0_12px_40px_rgba(10,122,75,0.1)] transition-all duration-200"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#065C37] to-[#0A7A4B] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-[0_6px_16px_rgba(6,92,55,0.25)]">
                  <span className="text-[10px] font-extrabold text-white tracking-wide">
                    {reg.badge}
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-gray-900 mb-2">
                  {reg.name}
                </h4>
                <p className="text-[11px] text-gray-500 leading-5 mb-3">
                  {reg.desc}
                </p>
                <span className="inline-block text-[9px] font-bold text-[#065C37] bg-[#E8F7F0] px-2.5 py-1 rounded-full uppercase tracking-wide">
                  {reg.label}
                </span>
              </div>
            ))}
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
          <p className="text-4xl mb-5">🚀</p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4 leading-tight">
            Join us on this journey
          </h2>
          <p className="text-sm text-white/60 mb-10 max-w-md mx-auto leading-relaxed">
            Be part of the financial revolution in Cameroon. Download CefPay
            today — free to start, no bank account required.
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
            Free to download · Available on Android · Available on iOS
          </p>
        </div>
      </section>
    </div>
  );
}