import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import NavbarAndDrawer from "@/components/ui/NavbarAndDrawer";

function createProps(overrides: Partial<React.ComponentProps<typeof NavbarAndDrawer>> = {}) {
  return {
    lightsOff: false,
    menuOpen: false,
    lightingChoice: "auto" as const,
    resolvedPhase: "night" as const,
    onChangeLighting: vi.fn(),
    onPullCord: vi.fn(),
    onTurnLightsOn: vi.fn(),
    onCloseMenu: vi.fn(),
    onOpenMenu: vi.fn(),
    isTouring: false,
    tourLabel: "",
    onToggleTour: vi.fn(),
    onNavigate: vi.fn(),
    lowEndMode: false,
    onToggleLowEnd: vi.fn(),
    unlockedCount: 1,
    onOpenAchievements: vi.fn(),
    radioPlaying: false,
    onToggleRadio: vi.fn(),
    onOpenTerminal: vi.fn(),
    onOpenCloud: vi.fn(),
    onOpenQuantum: vi.fn(),
    ...overrides,
  };
}

describe("NavbarAndDrawer", () => {
  it("toggles the navigation drawer open and closed", () => {
    const onOpenMenu = vi.fn();
    const onCloseMenu = vi.fn();

    const { rerender } = render(
      <NavbarAndDrawer {...createProps({ menuOpen: false, onOpenMenu, onCloseMenu })} />
    );

    const openBtn = screen.getByRole("button", { name: "Open navigation menu" });
    expect(openBtn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(openBtn);
    expect(onOpenMenu).toHaveBeenCalledTimes(1);

    rerender(<NavbarAndDrawer {...createProps({ menuOpen: true, onOpenMenu, onCloseMenu })} />);
    const closeMenuToggle = screen.getByRole("button", { name: "Close navigation menu" });
    expect(closeMenuToggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(closeMenuToggle);
    expect(onCloseMenu).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onCloseMenu).toHaveBeenCalledTimes(2);
  });

  it("navigates to sections from drawer links and closes the menu", () => {
    const onNavigate = vi.fn();
    const onCloseMenu = vi.fn();

    render(<NavbarAndDrawer {...createProps({ menuOpen: true, onNavigate, onCloseMenu })} />);

    fireEvent.click(screen.getByRole("button", { name: /02\s*Work/i }));
    expect(onNavigate).toHaveBeenCalledWith("work");
    expect(onCloseMenu).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /Achievements \(1\/8\)/i }));
    expect(onCloseMenu).toHaveBeenCalledTimes(2);
  });

  it("toggles lights and guided tour controls", () => {
    const onPullCord = vi.fn();
    const onToggleTour = vi.fn();

    render(<NavbarAndDrawer {...createProps({ onPullCord, onToggleTour })} />);

    fireEvent.click(screen.getByRole("button", { name: "Lights off" }));
    expect(onPullCord).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /Tour/i }));
    expect(onToggleTour).toHaveBeenCalledTimes(1);
  });
});
