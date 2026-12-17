"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, ChevronRight, MessageSquare, Send, X } from "lucide-react";
import type { ChatProductSuggestion, ChatReply } from "@/app/api/chat/route";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  products?: ChatProductSuggestion[];
  suggestions?: string[];
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    text: "Hi! I'm your SBS Smart Biosecure Assistant. Ask me about our biometric devices, pricing, specs, or click a topic below:",
    suggestions: [
      "Show all products",
      "BioKey K90 Pro price & specs",
      "Compare biometric models",
      "Offline & OSDP support",
    ],
  },
];

export function ChatbotWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  if (pathname?.startsWith("/admin")) return null;

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        data?: ChatReply;
        error?: string;
      };

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        role: "assistant",
        text:
          json.ok && json.data
            ? json.data.reply
            : "Sorry, I couldn't fetch that right now. Please try again.",
        products: json.data?.products,
        suggestions: json.data?.suggestions,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-err-${Date.now()}`,
          role: "assistant",
          text: "Network error while contacting the assistant.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chatbot Button (next to WhatsApp button at bottom-right) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Assistant Chatbot"
        className="fixed bottom-4 right-[72px] z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#1472FF] to-[#003EC3] text-white shadow-[0_8px_24px_rgba(0,62,195,0.4)] transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#1472FF]/40 sm:bottom-5 sm:right-[86px] sm:h-14 sm:w-14"
      >
        {open ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />}
      </button>

      {/* Chatbot Window */}
      {open && (
        <div
          role="dialog"
          aria-label="SBS Product Assistant"
          className="animate-modal-in fixed bottom-24 right-4 z-50 flex h-[520px] max-h-[75vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white shadow-2xl sm:right-5 sm:w-[400px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#0B1B2F] to-[#003EC3] px-5 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <Bot className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold">
                  SBS Product Assistant
                </h2>
                <p className="font-[family-name:var(--font-poppins)] text-[11px] text-blue-100">
                  Live Database Catalog &amp; Support
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F9FC] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-[10px] px-3.5 py-2.5 font-[family-name:var(--font-poppins)] text-[13px] leading-[1.55] ${
                    msg.role === "user"
                      ? "bg-[#0041B8] text-white"
                      : "border border-[#E2E8F0] bg-white text-[#11253E]"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Live Product Cards from Database */}
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-2.5 w-full space-y-2">
                    {msg.products.map((prod) => (
                      <Link
                        key={prod.name}
                        href={prod.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded-[8px] border border-[#E2E8F0] bg-white p-2.5 shadow-xs transition-colors hover:border-[#0041B8]"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-[#F6F8FB] p-1">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-[#11253E]">
                              {prod.name}
                            </p>
                            {prod.price && (
                              <span className="shrink-0 font-[family-name:var(--font-poppins)] text-[11px] font-semibold text-[#0041B8]">
                                {prod.price}
                              </span>
                            )}
                          </div>
                          <p className="line-clamp-1 font-[family-name:var(--font-poppins)] text-[11px] text-[#536178]">
                            {prod.subtitle}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-[#0041B8]" />
                      </Link>
                    ))}
                  </div>
                )}

                {/* Quick Suggestion Chips */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {msg.suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => sendMessage(s)}
                        className="cursor-pointer rounded-full border border-[#CBD5E1] bg-white px-3 py-1 font-[family-name:var(--font-poppins)] text-[11px] font-medium text-[#0041B8] transition-colors hover:border-[#0041B8] hover:bg-[#DCE8FF]"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2 font-[family-name:var(--font-poppins)] text-[12px] text-[#536178]">
                  Searching database...
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#E2E8F0] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products, prices, specs..."
              className="flex-1 rounded-[6px] border border-[#E2E8F0] bg-[#F7F9FC] px-3 py-2 font-[family-name:var(--font-poppins)] text-[13px] text-[#11253E] outline-none focus:border-[#0041B8]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[6px] bg-[#0041B8] text-white transition-colors hover:bg-[#003399] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
