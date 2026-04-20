"use client";

import { useState } from "react";

export default function LiveChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<
    { from: "user" | "agent"; text: string }[]
  >([{ from: "agent", text: "👋 Hi! How can we help you today?" }]);
  const [input, setInput] = useState("");

  function send() {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text },
      {
        from: "agent",
        text: "Thanks for reaching out! Our team will respond shortly (Mon–Sat 8am–8pm).",
      },
    ]);
    setInput("");
  }

  return (
    <>
      {/* Chat bubble button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#0A7A4B] rounded-full shadow-[0_8px_32px_rgba(10,122,75,0.45)] flex items-center justify-center text-white text-2xl hover:bg-[#065C37] transition-colors"
        aria-label="Open live chat"
      >
        {open ? "✕" : "💬"}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[320px] bg-white rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.18)] border border-[#D8E8E2] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[#0A7A4B] px-5 py-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-[#F5A623] rounded-full flex items-center justify-center text-[#032d1c] font-extrabold text-sm flex-shrink-0">
              C
            </div>
            <div>
              <p className="text-[13px] font-extrabold text-white">
                CefPay Support
              </p>
              <p className="text-[10px] text-white/60">Mon–Sat · 8am–8pm</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 max-h-[260px] bg-[#F5F7F6]">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`text-[12px] leading-relaxed px-3.5 py-2.5 rounded-2xl max-w-[75%] ${
                    m.from === "user"
                      ? "bg-[#0A7A4B] text-white rounded-br-sm"
                      : "bg-white text-gray-700 border border-[#D8E8E2] rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-[#D8E8E2] bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message…"
              className="flex-1 text-[12px] border border-[#D8E8E2] rounded-xl px-3 py-2 outline-none focus:border-[#0A7A4B] transition-colors"
            />
            <button
              onClick={send}
              className="bg-[#0A7A4B] text-white text-[12px] font-bold px-3 py-2 rounded-xl hover:bg-[#065C37] transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}