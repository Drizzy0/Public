"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function SecurityTipsPage() {
  const { t } = useTranslation();

  const selfServiceActions = [
    {
      icon: "🔒",
      title: "Block Your Account Immediately",
      desc: "Lost your phone or suspect unauthorized access? Block your account in seconds.",
      steps: [
        "Call our emergency line: +237 222 000 001",
        "Press 1 for Account Security",
        "Your account will be frozen within 60 seconds",
        "You will receive an SMS confirmation",
      ],
      tag: "Emergency",
      tagColor: "#dc2626",
    },
    {
      icon: "📵",
      title: "Freeze Your Virtual Card",
      desc: "Instantly freeze or unfreeze your CefPay virtual card if you notice suspicious charges.",
      steps: [
        "Open CefPay app → Cards tab",
        "Tap your virtual card",
        "Tap 'Freeze Card'",
        "Card is frozen instantly — unfreeze anytime",
      ],
      tag: "Self-Service",
      tagColor: "#0A7A4B",
    },
    {
      icon: "🔑",
      title: "Reset Your PIN",
      desc: "Forgot your PIN or suspect someone knows it? Reset it safely.",
      steps: [
        "Open CefPay app → Profile → Security",
        "Tap 'Change PIN'",
        "Verify with your registered phone number OTP",
        "Set a new 6-digit PIN",
      ],
      tag: "Self-Service",
      tagColor: "#0A7A4B",
    },
    {
      icon: "📋",
      title: "Report a Fraudulent Transaction",
      desc: "Spotted a transaction you didn't make? Report it immediately.",
      steps: [
        "Go to Transactions → select the transaction",
        "Tap 'Report as Fraud'",
        "Our compliance team is notified within minutes",
        "You'll receive a reference number for your case",
      ],
      tag: "Fraud",
      tagColor: "#d97706",
    },
    {
      icon: "📱",
      title: "Remove a Trusted Device",
      desc: "If your phone is stolen, remove it from your trusted devices.",
      steps: [
        "Log in from another device or call support",
        "Go to Profile → Devices",
        "Tap 'Remove' next to the stolen device",
        "All active sessions on that device are terminated",
      ],
      tag: "Self-Service",
      tagColor: "#0A7A4B",
    },
    {
      icon: "✉️",
      title: "Update Your Registered Email",
      desc: "Keep your contact details current to receive security alerts.",
      steps: [
        "Go to Profile → Personal Info",
        "Tap 'Edit Email'",
        "Verify with OTP sent to your phone",
        "Confirm via the link sent to your new email",
      ],
      tag: "Self-Service",
      tagColor: "#0A7A4B",
    },
  ];

  const tips = [
    {
      icon: "🙈",
      tip: "Never share your PIN or OTP with anyone — including CefPay agents.",
    },
    {
      icon: "🔗",
      tip: "Only download CefPay from Google Play or the App Store. Avoid APK files from unknown sources.",
    },
    {
      icon: "📵",
      tip: "Enable biometric login (fingerprint/Face ID) for an extra layer of protection.",
    },
    {
      icon: "📶",
      tip: "Avoid accessing CefPay on public Wi-Fi. Use mobile data or a trusted network.",
    },
    {
      icon: "🕵️",
      tip: "Beware of calls claiming to be CefPay asking for your OTP — we will never ask for it.",
    },
    {
      icon: "🔔",
      tip: "Turn on transaction notifications so you're alerted instantly for every payment.",
    },
    {
      icon: "📲",
      tip: "Log out of your account if you share your phone with others.",
    },
    {
      icon: "🗓️",
      tip: "Review your transaction history regularly to catch anything unusual early.",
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
            Security Center
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            Stay Safe.
            <br />
            <span className="text-[#F5A623]">Stay in Control.</span>
          </h1>
          <p className="text-[15px] text-white/65 max-w-lg mx-auto leading-relaxed">
            Lost your phone? Suspect fraud? Here's how to protect your account
            instantly — no need to visit a branch.
          </p>
        </div>
      </section>

      {/* ── Self-Service Actions ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
            Self-Service
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
            What you can do <span className="text-[#0A7A4B]">right now</span>
          </h2>
          <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
            Most account security actions can be done without calling support.
            Here's how.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selfServiceActions.map((action, i) => (
            <div
              key={i}
              className="bg-white border border-[#D8E8E2] rounded-2xl p-6 hover:border-[#0A7A4B] hover:shadow-[0_12px_40px_rgba(10,122,75,0.1)] transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-[#E8F7F0] rounded-xl flex items-center justify-center text-2xl">
                  {action.icon}
                </div>
                <span
                  className="text-[9px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full text-white"
                  style={{ backgroundColor: action.tagColor }}
                >
                  {action.tag}
                </span>
              </div>
              <h3 className="text-sm font-extrabold text-gray-900 mb-2">
                {action.title}
              </h3>
              <p className="text-[12px] text-gray-500 leading-relaxed mb-4">
                {action.desc}
              </p>
              <ol className="space-y-1.5">
                {action.steps.map((step, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <span className="text-[10px] font-extrabold text-[#0A7A4B] bg-[#E8F7F0] w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      {j + 1}
                    </span>
                    <span className="text-[12px] text-gray-600 leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* ── Security Tips ── */}
      <section className="bg-[#F5F7F6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#0A7A4B] mb-3">
              Tips
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
              Security habits that protect you
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tips.map((t, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white border border-[#D8E8E2] rounded-2xl p-5"
              >
                <span className="text-2xl flex-shrink-0">{t.icon}</span>
                <p className="text-[13px] text-gray-600 leading-relaxed">
                  {t.tip}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Emergency CTA ── */}
      <section className="bg-[#dc2626] py-14 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <p className="text-3xl mb-4">🚨</p>
          <h2 className="text-2xl font-extrabold text-white mb-3">
            Emergency? Call us now.
          </h2>
          <p className="text-sm text-white/75 mb-6 leading-relaxed">
            If you believe your account has been compromised, call our 24/7
            emergency fraud line immediately.
          </p>

          <a
            href="tel:+237222000001"
            className="inline-block bg-white text-[#dc2626] font-extrabold text-[14px] px-8 py-3.5 rounded-xl hover:bg-red-50 transition-colors shadow-[0_4px_16px_rgba(0,0,0,0.15)]"
          >
            📞 +237 222 000 001
          </a>
          <p className="text-[10px] text-white/40 mt-4 uppercase tracking-widest">
            Available 24 hours · 7 days a week
          </p>
        </div>
      </section>
    </div>
  );
}