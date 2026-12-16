"use client";

import { useEffect, useRef, useState } from "react";
import { PaperPlaneTilt, Robot, X } from "@phosphor-icons/react";
import { SITE_META } from "@/data/profile";
import { buildPortfolioReply } from "@/lib/assistant";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
}

interface RobotCompanionProps {
  reducedMotion: boolean;
  chatOpen: boolean;
  onOpenChat: () => void;
  onCloseChat: () => void;
}

const SUGGESTED_QUESTIONS = [
  "What projects has Nihar built?",
  "What is his tech stack?",
  "Tell me about his education",
];

/**
 * Floating cursor-following desk robot companion (direct DOM transforms, zero React state per tick).
 * Clicking opens the built-in server-backed portfolio chat assistant about Nihar.
 */
export default function RobotCompanion({
  reducedMotion,
  chatOpen,
  onOpenChat,
  onCloseChat,
}: RobotCompanionProps) {
  const botRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const uidRef = useRef(2);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hey! I'm Nihar's desk companion. Ask me anything about his projects, skills, education, or contact details.",
    },
  ]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // Smooth damped pointer following only on md+ desktop fine-pointer devices when chat is closed
  useEffect(() => {
    const el = botRef.current;
    if (!el || reducedMotion || chatOpen) return;

    const mdQuery = window.matchMedia("(min-width: 768px)");
    const fineQuery = window.matchMedia("(pointer: fine)");
    if (!mdQuery.matches || !fineQuery.matches) {
      el.style.transform = "";
      return;
    }

    let targetX = window.innerWidth - 96;
    let targetY = window.innerHeight - 110;
    let curX = targetX;
    let curY = targetY;
    let rafId = 0;
    let isHovered = false;

    const tick = () => {
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.08;
      curY += dy * 0.08;
      el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onEnter = () => {
      isHovered = true;
    };
    const onLeave = () => {
      isHovered = false;
    };

    const onMove = (e: PointerEvent) => {
      // Freeze when pointer hovers the robot so visitors can click it reliably
      if (isHovered || e.target === el || (e.target instanceof Node && el.contains(e.target))) {
        return;
      }
      // Trail smoothly slightly behind & below the cursor without covering clicks
      targetX = Math.max(24, Math.min(window.innerWidth - 78, e.clientX + 26));
      targetY = Math.max(88, Math.min(window.innerHeight - 78, e.clientY + 28));
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onViewportChange = () => {
      if (!mdQuery.matches) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        el.style.transform = "";
      }
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointermove", onMove, { passive: true });
    mdQuery.addEventListener("change", onViewportChange);
    rafId = requestAnimationFrame(tick);

    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointermove", onMove);
      mdQuery.removeEventListener("change", onViewportChange);
      cancelAnimationFrame(rafId);
      el.style.transform = "";
    };
  }, [reducedMotion, chatOpen]);

  useEffect(() => {
    if (!chatOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseChat();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [chatOpen, onCloseChat]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }, [messages, loading, reducedMotion]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: ++uidRef.current,
      role: "user",
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setQuery("");
    setLoading(true);

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      setMessages((prev) => [
        ...prev,
        {
          id: ++uidRef.current,
          role: "assistant",
          content: buildPortfolioReply(trimmed),
        },
      ]);
      setLoading(false);
      return;
    }

    try {
      const apiPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/chat`;
      const res = await fetch(apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const isJson = res.headers.get("content-type")?.includes("application/json");
      if (!isJson && !res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: ++uidRef.current,
            role: "assistant",
            content: buildPortfolioReply(trimmed),
          },
        ]);
        return;
      }
      const data = (await res.json()) as { reply?: string; error?: string };
      setMessages((prev) => [
        ...prev,
        {
          id: ++uidRef.current,
          role: "assistant",
          content: data.reply || data.error || "Unable to reply right now.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: ++uidRef.current,
          role: "assistant",
          content: buildPortfolioReply(trimmed),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Cursor-following Robot Companion Button (docks bottom-right on touch/reduced motion/open chat) */}
      <button
        ref={botRef}
        type="button"
        onClick={chatOpen ? onCloseChat : onOpenChat}
        aria-label={chatOpen ? "Close AI robot chat" : "Ask Nihar's AI robot companion"}
        aria-expanded={chatOpen}
        className={`fixed z-[38] flex h-13 w-13 items-center justify-center rounded-2xl border border-[#38e8ff]/55 bg-[#0a1226]/92 text-[#38e8ff] shadow-[0_10px_35px_rgba(56,232,255,0.28)] backdrop-blur-md transition-colors hover:border-[#f5a54a] hover:text-[#f5a54a] ${
          reducedMotion || chatOpen
            ? "bottom-5 right-5"
            : "top-0 left-0 will-change-transform max-md:top-auto max-md:left-auto max-md:bottom-5 max-md:right-5"
        }`}
      >
        <Robot size={26} weight="duotone" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 h-3 w-3 rounded-full border-2 border-[#0a1226] bg-[#f5a54a]"
        />
      </button>

      {/* AI Chat Box */}
      {chatOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Ask about Nihar AI chat"
          className="fixed bottom-20 right-4 z-[85] flex w-[min(92vw,24rem)] flex-col overflow-hidden rounded-2xl border border-[#38e8ff]/40 bg-[var(--bg-elevated)] text-[var(--text-main)] shadow-2xl sm:right-6"
        >
          <div className="flex items-center justify-between border-b border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Robot
                size={20}
                weight="duotone"
                className="text-[var(--accent-blue)]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold">Desk Companion</p>
                <p className="font-mono text-[10px] text-[var(--text-muted)]">
                  Ask about Nihar · Desk Assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onCloseChat}
              aria-label="Close chat box"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-glass-border)] hover:border-[#f5a54a]"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="h-64 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                    m.role === "user"
                      ? "bg-[#f5a54a] text-[#05070f] font-medium"
                      : "border border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] text-[var(--text-main)]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <p className="font-mono text-[11px] text-[var(--text-muted)]">Thinking...</p>
            )}
            <div ref={listEndRef} />
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[var(--surface-glass-border)] px-3 py-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendMessage(q)}
                className="rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] px-2.5 py-1 text-[10px] text-[var(--text-muted)] hover:border-[#f5a54a] hover:text-[var(--text-main)]"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(query);
            }}
            className="flex items-center gap-2 border-t border-[var(--surface-glass-border)] p-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Ask a question about Nihar"
              placeholder="Ask about skills, projects..."
              className="portfolio-input flex-1 rounded-xl px-3 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send chat message"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5a54a] text-[#05070f] hover:bg-[#ffba69] disabled:opacity-50"
            >
              <PaperPlaneTilt size={15} weight="bold" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
