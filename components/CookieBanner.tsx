"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function CookieBanner() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = document.cookie.includes("cefpay_cookies=accepted");
    if (!accepted) setVisible(true);
  }, []);

  function handleAccept() {
    document.cookie = "cefpay_cookies=accepted;max-age=31536000;path=/";
    setVisible(false);
  }

  function handleDecline() {
    document.cookie = "cefpay_cookies=declined;max-age=31536000;path=/";
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-3xl mx-auto bg-[#032d1c] border border-white/10 rounded-2xl px-6 py-5 shadow-[0_-4px_30px_rgba(0,0,0,0.3)] flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-[13px] font-bold text-white mb-1">
            {t("cookie.title")}
          </p>
          <p className="text-[11px] text-white/50 leading-relaxed">
            {t("cookie.text")}{" "}
            <Link
              href="/legal/cookies"
              className="text-[#F5A623] font-semibold hover:underline"
            >
              {t("cookie.link")}
            </Link>
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={handleDecline}
            className="text-[11px] font-bold text-white/50 border border-white/15 px-4 py-2 rounded-xl hover:bg-white/10 transition-colors"
          >
            {t("cookie.decline")}
          </button>
          <button
            onClick={handleAccept}
            className="text-[11px] font-extrabold text-black bg-[#F5A623] px-4 py-2 rounded-xl hover:bg-[#ffb733] transition-colors shadow-[0_2px_8px_rgba(245,166,35,0.3)]"
          >
            {t("cookie.accept")}
          </button>
        </div>
      </div>
    </div>
  );
}