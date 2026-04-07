"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/lib/i18n";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#032d1c] text-white relative overflow-hidden">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#032d1c] via-[#F5A623] to-[#032d1c]" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-2 space-y-5">
            <div>
              <div className="flex items-center gap-2">
                <Image
                  src="/logo.png"
                  alt="CefPay Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />

                <p className="text-2xl font-extrabold tracking-tight">
                  <span className="text-[#000000]">Cef</span>
                  <span className="text-[#F5A623]">Pay</span>
                </p>
              </div>
              <p className="text-[9px] font-bold text-white/25 uppercase tracking-[3px] mt-0.5">
                {t("footer.tagline")}
              </p>
            </div>

            <p className="text-[13px] text-white/45 leading-relaxed max-w-[260px]">
              {t("footer.desc")}
            </p>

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
              {t("footer.product")}
            </h4>
            <div className="space-y-3.5">
              {[
                { label: t("nav.features"), href: "/features" },
                { label: t("nav.security"), href: "/security" },
                { label: t("nav.about"), href: "/about" },
                { label: t("nav.contact"), href: "/contact" },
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
              {t("footer.support")}
            </h4>
            <div className="space-y-3.5">
              {[
                { label: t("nav.help"), href: "/help" },
                { label: t("nav.contact"), href: "/contact" },
                {
                  label: t("contact.form.privacyLink"),
                  href: "/legal/privacy",
                },
                { label: t("nav.legal"), href: "/legal" },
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
              {t("footer.legal")}
            </h4>
            <div className="space-y-3.5">
              {[
                { label: t("footer.terms"), href: "/legal/terms" },
                { label: t("footer.cookies"), href: "/legal/cookies" },
                { label: t("footer.aml"), href: "/legal/aml" },
                { label: t("footer.privacy"), href: "/legal/privacy" },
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

          {/* Contact */}
          <div className="md:col-span-1">
            <h4 className="text-[9px] font-extrabold uppercase tracking-[2.5px] text-white/25 mb-5">
              {t("footer.contact")}
            </h4>
            <div className="space-y-3.5">
              {[
                { icon: "📧", text: "support@cefpay.cm" },
                { icon: "📞", text: "+237 222 000 001" },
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
            {t("footer.copyright")}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/legal/privacy"
              className="text-[11px] text-white/25 hover:text-white/60 transition-colors"
            >
              {t("footer.privacy")}
            </Link>
            <span className="text-white/15">·</span>
            <Link
              href="/legal/terms"
              className="text-[11px] text-white/25 hover:text-white/60 transition-colors"
            >
              {t("footer.terms")}
            </Link>
            <span className="text-white/15">·</span>
            <Link
              href="/legal/cookies"
              className="text-[11px] text-white/25 hover:text-white/60 transition-colors"
            >
              {t("footer.cookies")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}