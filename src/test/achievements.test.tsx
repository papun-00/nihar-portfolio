import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AchievementsProvider, useAchievements } from "@/components/ui/AchievementsContext";

function Harness() {
  const { unlockedIds, unlock, setPanelOpen } = useAchievements();
  return (
    <div>
      <span data-testid="count">{unlockedIds.length}</span>
      <button type="button" onClick={() => unlock("terminal_hacker")}>
        Unlock Terminal
      </button>
      <button type="button" onClick={() => setPanelOpen(true)}>
        Open Panel
      </button>
    </div>
  );
}

describe("Achievements system", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("unlocks achievements, deduplicates, persists, displays toasts, and resets", () => {
    render(
      <AchievementsProvider>
        <Harness />
      </AchievementsProvider>
    );

    act(() => {
      vi.advanceTimersByTime(950);
    });
    expect(screen.getByTestId("count")).toHaveTextContent("1");
    expect(screen.getByText("Night Desk Explorer")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Unlock Terminal" }));
    fireEvent.click(screen.getByRole("button", { name: "Unlock Terminal" }));
    expect(screen.getByTestId("count")).toHaveTextContent("2");
    expect(screen.getByText("Shell Access")).toBeInTheDocument();

    const dismissButtons = screen.getAllByRole("button", {
      name: "Dismiss achievement notification",
    });
    fireEvent.click(dismissButtons[dismissButtons.length - 1]);
    expect(screen.queryByText("Shell Access")).not.toBeInTheDocument();

    const stored = JSON.parse(
      localStorage.getItem("nihar_portfolio_achievements_v1") || "[]"
    ) as string[];
    expect(stored).toContain("first_visit");
    expect(stored).toContain("terminal_hacker");

    fireEvent.click(screen.getByRole("button", { name: "Open Panel" }));
    expect(screen.getByRole("dialog", { name: "Portfolio achievements" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset progress" }));
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });
});
