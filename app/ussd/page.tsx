"use client";

export default function UssdPage() {
  const codes = [
    {
      code: "*126#",
      action: "Main Menu",
      desc: "Open the CefPay main USSD menu",
    },
    {
      code: "*126*1#",
      action: "Check Balance",
      desc: "View your current wallet balance",
    },
    {
      code: "*126*2#",
      action: "Send Money",
      desc: "Transfer money to another CefPay user",
    },
    {
      code: "*126*3#",
      action: "Buy Airtime",
      desc: "Top up your MTN or Orange line",
    },
    {
      code: "*126*4#",
      action: "Pay Bills",
      desc: "Pay Eneo, CamWater, and other utilities",
    },
    {
      code: "*126*5#",
      action: "Mini Statement",
      desc: "View your last 5 transactions",
    },
    {
      code: "*126*6#",
      action: "Block Account",
      desc: "Emergency — freeze your account immediately",
    },
    {
      code: "*126*7#",
      action: "Change PIN",
      desc: "Reset your USSD/wallet PIN",
    },
    {
      code: "*126*8#",
      action: "Mobile Money",
      desc: "Transfer to/from MTN MoMo or Orange Money",
    },
  ];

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
        <div className="relative max-w-2xl mx-auto">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-white/40 mb-5">
            USSD Banking
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            No internet?
            <br />
            <span className="text-[#F5A623]">No problem.</span>
          </h1>
          <p className="text-[15px] text-white/65 max-w-lg mx-auto leading-relaxed mb-8">
            Use CefPay from any phone — smartphone or basic keypad — with our
            USSD service. Just dial and go.
          </p>
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-sm px-6 py-4 rounded-2xl">
            <span className="text-3xl font-extrabold text-[#F5A623] tracking-wide">
              *126#
            </span>
            <span className="text-[13px] text-white/70">
              Dial from any network in Cameroon
            </span>
          </div>
        </div>
      </section>

      {/* ── USSD Codes ── */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
            Quick Codes
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            All USSD shortcuts
          </h2>
        </div>

        <div className="space-y-3">
          {codes.map((c, i) => (
            <div
              key={i}
              className="flex items-center gap-5 bg-white border border-[#D8E8E2] rounded-2xl px-6 py-5 hover:border-[#0A7A4B] hover:shadow-[0_8px_28px_rgba(10,122,75,0.08)] transition-all duration-200"
            >
              <div className="w-28 flex-shrink-0">
                <span className="text-[15px] font-extrabold text-[#0A7A4B] font-mono">
                  {c.code}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-extrabold text-gray-900">
                  {c.action}
                </p>
                <p className="text-[12px] text-gray-500">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-[#E8F7F0] border-l-4 border-[#0A7A4B] rounded-r-2xl p-5">
          <p className="text-[13px] font-bold text-[#065C37]">
            💡 USSD works on all networks (MTN, Orange, Camtel) and does not
            require internet or a smartphone. Standard network charges may
            apply.
          </p>
        </div>
      </section>
    </div>
  );
}