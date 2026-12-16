"use client";

import { useEffect, useRef, useState } from "react";
import { TerminalWindow, X } from "@phosphor-icons/react";
import { evaluateTerminalCommand, QUICK_TERMINAL_COMMANDS } from "@/lib/terminal";

interface MonitorTerminalProps {
  open: boolean;
  onClose: () => void;
  vaultUnlocked: boolean;
  onCommandRun: () => void;
  reducedMotion?: boolean;
}

interface LogLine {
  id: number;
  kind: "cmd" | "out" | "accent";
  text: string;
}

export default function MonitorTerminal({
  open,
  onClose,
  vaultUnlocked,
  onCommandRun,
  reducedMotion = false,
}: MonitorTerminalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const lineUidRef = useRef(3);

  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [lines, setLines] = useState<LogLine[]>([
    { id: 1, kind: "accent", text: "nihar@desk:~$ welcome to nihar.ts interactive shell" },
    { id: 2, kind: "out", text: 'Type "help" or click a command chip below.' },
  ]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }, [lines, reducedMotion]);

  const execute = (raw: string) => {
    const result = evaluateTerminalCommand(raw, { vaultUnlocked });
    if (result.action === "noop") return;

    onCommandRun();
    setHistory((prev) => [raw.trim(), ...prev.slice(0, 19)]);
    setHistIdx(-1);

    if (result.action === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    const appended: LogLine[] = result.entries.map((entry) => ({
      id: ++lineUidRef.current,
      ...entry,
    }));

    setLines((prev) => [...prev, ...appended]);
    setInput("");
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Monitor interactive terminal"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#02050e]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#4c8bf5]/45 bg-[#070b16] text-[#eef0f5] shadow-[0_0_80px_rgba(76,139,245,0.22)]">
        {/* VS Code Terminal Titlebar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1122] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ef6461]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f5a54a]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
            <TerminalWindow size={16} className="ml-2 text-[#4c8bf5]" aria-hidden="true" />
            <span className="font-mono text-xs text-[#eef0f5]">zsh — nihar@desk</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#eef0f5] hover:border-[#f5a54a] hover:text-[#f5a54a]"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        {/* Output Buffer */}
        <div
          className="h-72 overflow-y-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-1.5"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line) => (
            <p
              key={line.id}
              className={
                line.kind === "cmd"
                  ? "text-[#4ade80]"
                  : line.kind === "accent"
                    ? "text-[#f5a54a]"
                    : "text-[#cbd5e1]"
              }
            >
              {line.text}
            </p>
          ))}
          <div ref={logEndRef} />
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#0a1020] px-4 py-2.5">
          {QUICK_TERMINAL_COMMANDS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => execute(c)}
              className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#9aa5ba] hover:border-[#f5a54a]/60 hover:text-[#f5a54a]"
            >
              {c}
            </button>
          ))}
        </div>

        {/* Command Input Prompt */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            execute(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 bg-[#050814] px-4 py-3 font-mono text-xs sm:text-sm"
        >
          <span className="text-[#f5a54a] select-none">nihar@desk:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && history.length > 0) {
                e.preventDefault();
                const next = Math.min(history.length - 1, histIdx + 1);
                setHistIdx(next);
                setInput(history[next] ?? "");
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                const next = histIdx - 1;
                if (next < 0) {
                  setHistIdx(-1);
                  setInput("");
                } else {
                  setHistIdx(next);
                  setInput(history[next] ?? "");
                }
              }
            }}
            aria-label="Terminal command input"
            placeholder="type help..."
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-[#eef0f5] placeholder:text-[#64748b] focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
