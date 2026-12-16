import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import MonitorTerminal from "@/components/3d/MonitorTerminal";
import { evaluateTerminalCommand } from "@/lib/terminal";

describe("evaluateTerminalCommand", () => {
  it("evaluates built-in shell commands and sudo passcode hint", () => {
    const helpRes = evaluateTerminalCommand("help", { cyfenUnlocked: false });
    expect(helpRes.action).toBe("output");
    if (helpRes.action === "output") {
      expect(helpRes.entries[1]?.text).toContain("Available commands:");
    }

    const sudoRes = evaluateTerminalCommand("sudo rm -rf /", { cyfenUnlocked: false });
    expect(sudoRes.action).toBe("output");
    if (sudoRes.action === "output") {
      expect(sudoRes.entries[1]?.text).toContain("0802");
    }

    const lockedProj = evaluateTerminalCommand("projects", { cyfenUnlocked: false });
    if (lockedProj.action === "output") {
      expect(lockedProj.entries.some((e) => e.text.includes("[LOCKED"))).toBe(true);
    }

    const unlockedProj = evaluateTerminalCommand("projects", { cyfenUnlocked: true });
    if (unlockedProj.action === "output") {
      expect(unlockedProj.entries.some((e) => e.text.includes("[LOCKED"))).toBe(false);
    }

    expect(evaluateTerminalCommand("clear", { cyfenUnlocked: false }).action).toBe("clear");
    const unknown = evaluateTerminalCommand("whoami", { cyfenUnlocked: false });
    if (unknown.action === "output") {
      expect(unknown.entries[1]?.text).toContain("command not found: whoami");
    }
  });
});

describe("MonitorTerminal component", () => {
  it("runs typed commands, chip commands, and clears output", () => {
    const onCommandRun = vi.fn();
    render(
      <MonitorTerminal
        open={true}
        onClose={vi.fn()}
        cyfenUnlocked={false}
        onCommandRun={onCommandRun}
        reducedMotion={true}
      />
    );

    const input = screen.getByLabelText("Terminal command input");
    fireEvent.change(input, { target: { value: "about" } });
    fireEvent.submit(input.closest("form")!);

    expect(screen.getByText(/Gandhi Engineering College/i)).toBeInTheDocument();
    expect(onCommandRun).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "sudo" }));
    expect(screen.getByText(/0802/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "clear" }));
    expect(screen.queryByText(/Gandhi Engineering College/i)).not.toBeInTheDocument();
  });
});
