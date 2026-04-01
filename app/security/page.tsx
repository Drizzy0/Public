export default function SecurityPage() {
  const trustBadges = [
    {
      icon: "🔐",
      title: "AES-256 Encryption",
      desc: "Military-grade encryption for all data stored and transmitted. Your information is unreadable to anyone but you.",
    },
    {
      icon: "🫆",
      title: "Biometric Login",
      desc: "Fingerprint and Face ID supported. No passwords to steal. Your face and fingerprint are your key.",
    },
    {
      icon: "🏛️",
      title: "COBAC Regulated",
      desc: "Fully licensed and regulated. Your funds are protected under CEMAC banking law.",
    },
    {
      icon: "💚",
      title: "99.9% Uptime",
      desc: "Real-time monitoring across all services. Your money is always available when you need it.",
    },
  ];

  const encryptionChecks = [
    { icon: "🔐", label: "PIN Storage", value: "Argon2id · Never plain text" },
    { icon: "🌐", label: "Data in Transit", value: "TLS 1.3 · HTTPS Only" },
    { icon: "💾", label: "Data at Rest", value: "AES-256 Encrypted" },
    { icon: "📱", label: "App Certificate", value: "Pinned · Anti-tampering" },
  ];

  const encryptionPoints = [
    "AES-256 encryption for all stored data",
    "HTTPS for all data in transit — always",
    "Certificate pinning in the mobile app",
    "PIN hashed with Argon2id — never stored in plain text",
    "No third party ever sees your financial data",
  ];

  const biometricPoints = [
    "Fingerprint login on Android & iOS",
    "Face ID on supported iPhones",
    "Biometric data never leaves your device",
    "Faster than typing a PIN every time",
    "Fall back to PIN if biometric fails",
  ];

  const securityFeatures = [
    {
      icon: "🌙",
      title: "NightGuard Mode",
      desc: "Block or require Face ID for all transactions during custom curfew hours. Set your own schedule and daily cap.",
    },
    {
      icon: "💰",
      title: "Large Transfer Protection",
      desc: "Any transfer above your threshold automatically requires Face ID verification before the PIN screen.",
    },
    {
      icon: "👤",
      title: "First Recipient Alert",
      desc: "Sending money to someone new? Face ID required the first time. Repeat transfers skip verification.",
    },
    {
      icon: "📱",
      title: "Device Management",
      desc: "See all devices logged into your account. Remove any device instantly if you suspect unauthorized access.",
    },
    {
      icon: "🚨",
      title: "Real-time Fraud Detection",
      desc: "AI-powered fraud engine monitors every transaction in real time. Unusual patterns are flagged and paused for review.",
    },
    {
      icon: "📋",
      title: "Activity Log",
      desc: "View every login, PIN change, device addition, and security event. Complete transparency of your account activity.",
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
    "COBAC licensed bank partnership model",
    "ANIF-compliant AML monitoring",
    "KYC verification via Smile Identity",
    "Regular BEAC and MINFI reporting",
    "ANTIC digital data protection compliance",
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
            Security
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            We protect your money
            <br />
            <span className="text-[#F5A623]">like it&apos;s our own.</span>
          </h1>
          <p className="text-[15px] text-white/65 max-w-lg mx-auto leading-relaxed">
            Security isn&apos;t a feature at CefPay — it&apos;s the foundation.
            Every layer of the app is built to keep your money and your data
            safe.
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
              Encryption
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              Your data is locked. Always.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-7">
              Every piece of data CefPay touches — your PIN, your balance, your
              transaction history — is encrypted using AES-256, the same
              standard used by governments and militaries worldwide.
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
                Encryption Status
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
              Biometric Auth
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              Your face. Your finger.
              <br />
              Your account.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-7">
              Log in and authorize transactions using your fingerprint or Face
              ID. Biometrics are processed entirely on your device — CefPay
              never stores your biometric data on our servers.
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
                Touch to Authenticate
              </p>
              <p className="text-xs text-white/45 mb-8">
                Place your finger on the sensor
              </p>
              <div className="bg-[#0A7A4B]/30 border-2 border-[#0A7A4B] rounded-xl py-3.5 px-5">
                <p className="text-sm font-extrabold text-white">
                  ✓ Identity Verified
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
              Security Features
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
              Built-in protection at every step
            </h2>
            <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
              CefPay has multiple layers of security that work quietly in the
              background to protect your account 24/7.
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
              Regulatory Compliance
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5 leading-tight">
              Regulated at every level.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-7">
              CefPay operates under a licensed bank partnership model and
              complies fully with COBAC, ANIF, and BEAC requirements. Your KYC
              information is verified, your transactions are monitored for AML
              compliance, and your data is handled according to CEMAC data
              protection standards.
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
            Your money deserves the best protection
          </h2>
          <p className="text-sm text-white/60 mb-10 max-w-md mx-auto leading-relaxed">
            Download CefPay and experience bank-grade security on your phone.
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
            Free to download · Available on Android · iOS coming soon
          </p>
        </div>
      </section>
    </div>
  );
}