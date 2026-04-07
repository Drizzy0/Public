"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, locale, setLocale } = useTranslation();

  const links = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.features"), href: "/features" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.security"), href: "/security" },
    { label: t("nav.help"), href: "/help" },
    { label: t("nav.contact"), href: "/contact" },
    { label: t("nav.legal"), href: "/legal" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleLanguage() {
    setLocale(locale === "en" ? "fr" : "en");
  }

  return (
    <nav
      className={[
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#043d25]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.25)]"
          : "bg-[#065C37]",
      ].join(" ")}
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-[#065C37] via-[#F5A623] to-[#065C37]" />

      <div className="max-w-7xl mx-auto px-6 h-[58px] flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 flex-shrink-0 group"
        >
          <Image
            src="/logo.png"
            alt="CefPay Logo"
            width={34}
            height={34}
            className="object-contain group-hover:scale-105 transition-transform"
          />

          <div className="leading-tight">
            <p className="text-[15px] font-extrabold tracking-tight">
              <span className="text-[#022f1d]">Cef</span>
              <span className="text-[#F5A623]">Pay</span>
            </p>
            <p className="text-[7px] font-bold text-white/30 uppercase tracking-[2px] -mt-0.5">
              {t("footer.tagline")}
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "relative px-3.5 py-1.5 text-[12px] font-semibold rounded-lg transition-all duration-150",
                  isActive
                    ? "text-[#F5A623]"
                    : "text-white/55 hover:text-white hover:bg-white/8",
                ].join(" ")}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#F5A623] rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          {/* Language switcher */}
          <button
            onClick={toggleLanguage}
            className="text-[11px] font-extrabold text-white/60 bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg hover:bg-white/20 hover:text-white transition-all flex items-center gap-1.5"
          >
            {locale === "en" ? (
              <>
                <img
                  src="https://flagcdn.com/w20/fr.png"
                  alt="FR"
                  className="w-4 h-3 rounded-sm object-cover"
                />
                FR
              </>
            ) : (
              <>
                <img
                  src="https://flagcdn.com/w20/gb.png"
                  alt="EN"
                  className="w-4 h-3 rounded-sm object-cover"
                />
                EN
              </>
            )}
          </button>

          <Link
            href="#"
            className="relative bg-[#F5A623] text-black text-[12px] font-extrabold px-5 py-2 rounded-xl
                       hover:bg-[#ffb733] transition-all duration-150
                       shadow-[0_2px_12px_rgba(245,166,35,0.35)]
                       hover:shadow-[0_4px_20px_rgba(245,166,35,0.5)]
                       hover:scale-[1.03]"
          >
            {t("nav.download")}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          <span
            className={`block w-5 h-[2px] bg-white rounded transition-all ${open ? "rotate-45 translate-y-[7px]" : ""}`}
          />
          <span
            className={`block w-5 h-[2px] bg-white rounded transition-all ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-[2px] bg-white rounded transition-all ${open ? "-rotate-45 -translate-y-[7px]" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#043d25]/98 backdrop-blur-md px-6 py-5 space-y-1">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={[
                  "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                  isActive
                    ? "text-[#F5A623] bg-white/5"
                    : "text-white/60 hover:text-white hover:bg-white/5",
                ].join(" ")}
              >
                {link.label}
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
                )}
              </Link>
            );
          })}
          <div className="pt-3 flex flex-col gap-2">
            {/* Mobile language switcher */}
            <button
              onClick={toggleLanguage}
              className="w-full text-sm font-extrabold text-white/60 bg-white/10 border border-white/15 px-5 py-3 rounded-xl hover:bg-white/20 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              {locale === "en" ? (
                <>
                  <img
                    src="https://flagcdn.com/w20/fr.png"
                    alt="FR"
                    className="w-5 h-3.5 rounded-sm object-cover"
                  />
                  Français
                </>
              ) : (
                <>
                  <img
                    src="https://flagcdn.com/w20/gb.png"
                    alt="EN"
                    className="w-5 h-3.5 rounded-sm object-cover"
                  />
                  English
                </>
              )}
            </button>

            <Link
              href="#"
              onClick={() => setOpen(false)}
              className="block bg-[#F5A623] text-black text-sm font-extrabold px-5 py-3.5 rounded-xl text-center shadow-lg"
            >
              {t("nav.download")}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}