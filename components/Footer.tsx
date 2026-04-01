import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#032d1c] text-white relative overflow-hidden">
      {/* Decorative top gradient bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#032d1c] via-[#F5A623] to-[#032d1c]" />

      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10 mb-14">
          {/* Brand — 2 cols */}
          <div className="md:col-span-2 space-y-5">
            {/* Logo */}
            <div>
              <p className="text-2xl font-extrabold">
                Cef<span className="text-[#F5A623]">Pay</span>
              </p>
              <p className="text-[9px] font-bold text-white/25 uppercase tracking-[3px] mt-0.5">
                Beyond Banking
              </p>
            </div>

            <p className="text-[13px] text-white/45 leading-relaxed max-w-[260px]">
              The fastest, safest way to send money, pay bills, and manage your
              finances — built for every Cameroonian.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2">
              {["🏛️ COBAC Licensed", "🔒 AES-256", "🇨🇲 CEMAC"].map((b) => (
                <span
                  key={b}
                  className="text-[10px] font-semibold text-white/40 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full"
                >
                  {b}
                </span>
              ))}
            </div>

            {/* Store badges */}
            <div className="flex flex-col gap-3 pt-1">
              <a href="#" className="hover:opacity-75 transition-opacity w-fit">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="h-10"
                />
              </a>
              <a href="#" className="hover:opacity-75 transition-opacity w-fit">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  className="h-10"
                />
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="md:col-span-1">
            <h4 className="text-[9px] font-extrabold uppercase tracking-[2.5px] text-white/25 mb-5">
              Product
            </h4>
            <div className="space-y-3.5">
              {[
                { label: "Features", href: "/features" },
                { label: "Security", href: "/security" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-[13px] text-white/45 hover:text-white hover:translate-x-1 transition-all duration-150"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div className="md:col-span-1">
            <h4 className="text-[9px] font-extrabold uppercase tracking-[2.5px] text-white/25 mb-5">
              Support
            </h4>
            <div className="space-y-3.5">
              {[
                { label: "Help Centre", href: "/help" },
                { label: "Contact Us", href: "/contact" },
                { label: "Privacy Policy", href: "/legal/privacy" },
                { label: "Legal", href: "/legal" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-[13px] text-white/45 hover:text-white hover:translate-x-1 transition-all duration-150"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div className="md:col-span-1">
            <h4 className="text-[9px] font-extrabold uppercase tracking-[2.5px] text-white/25 mb-5">
              Legal
            </h4>
            <div className="space-y-3.5">
              {[
                { label: "Terms of Service", href: "/legal/terms" },
                { label: "Cookie Policy", href: "/legal/cookies" },
                { label: "AML Policy", href: "/legal/aml" },
                { label: "Privacy", href: "/legal/privacy" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-[13px] text-white/45 hover:text-white hover:translate-x-1 transition-all duration-150"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div className="md:col-span-1">
            <h4 className="text-[9px] font-extrabold uppercase tracking-[2.5px] text-white/25 mb-5">
              Contact
            </h4>
            <div className="space-y-3.5">
              {[
                { icon: "📧", text: "support@cefpay.cm" },
                { icon: "📞", text: "+237 600 000 000" },
                { icon: "📍", text: "Bastos, Yaoundé" },
                { icon: "🕐", text: "Mon–Sat 8am–8pm" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-2">
                  <span className="text-[11px] mt-px">{item.icon}</span>
                  <span className="text-[12px] text-white/45">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[11px] text-white/25 text-center md:text-left">
            © 2026 CefPay Technologies SA · Licensed by COBAC · Regulated by
            BEAC & ANIF · Made in 🇨🇲 Cameroon
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/legal/privacy"
              className="text-[11px] text-white/25 hover:text-white/60 transition-colors"
            >
              Privacy
            </Link>
            <span className="text-white/15">·</span>
            <Link
              href="/legal/terms"
              className="text-[11px] text-white/25 hover:text-white/60 transition-colors"
            >
              Terms
            </Link>
            <span className="text-white/15">·</span>
            <Link
              href="/legal/cookies"
              className="text-[11px] text-white/25 hover:text-white/60 transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}