import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PadlockModal from "@/components/3d/PadlockModal";
import { stepPadlockDigit, verifyPadlockCode } from "@/lib/padlock";

describe("padlock helper logic", () => {
  it("validates the workspace 4-digit passcode and wraps dial digits", () => {
    expect(verifyPadlockCode("0802")).toBe(true);
    expect(verifyPadlockCode([0, 8, 0, 2])).toBe(true);
    expect(verifyPadlockCode("1234")).toBe(false);
    expect(verifyPadlockCode("080")).toBe(false);

    expect(stepPadlockDigit(0, -1)).toBe(9);
    expect(stepPadlockDigit(9, 1)).toBe(0);
  });
});

describe("PadlockModal component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("rejects wrong PIN with alert and unlocks protected case study on 0802", () => {
    const onUnlocked = vi.fn();
    const onClose = vi.fn();

    render(<PadlockModal open={true} onClose={onClose} onUnlocked={onUnlocked} />);

    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/Incorrect PIN/i);
    expect(onUnlocked).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Digit 2"), { target: { value: "8" } });
    fireEvent.change(screen.getByLabelText("Digit 4"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));

    expect(screen.getByText(/Access granted/i)).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(onUnlocked).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
