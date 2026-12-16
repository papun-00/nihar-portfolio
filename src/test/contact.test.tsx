import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactSection from "@/components/sections/ContactSection";

vi.mock("next/dynamic", () => ({
  default: () =>
    function MockHologramGlobe() {
      return <div data-testid="mock-globe">Mock Globe</div>;
    },
}));

describe("ContactSection validation and submission", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows validation errors when submitting empty or invalid inputs", () => {
    render(
      <ContactSection
        lowEndMode={true}
        reducedMotion={true}
        onToggleLowEnd={vi.fn()}
        onInspectGlobe={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));
    expect(screen.getAllByText(/Enter your name/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Name/i)).toHaveAttribute("aria-invalid", "true");

    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: "Nihar" } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "not-an-email" } });
    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));
    expect(screen.getAllByText(/you@example\.com/i).length).toBeGreaterThan(0);

    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "nihar@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: "short" } });
    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));
    expect(screen.getAllByText(/10 to 4000 characters/i).length).toBeGreaterThan(0);
  });

  it("submits valid form payload and displays confirmation", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    } as Response);

    render(
      <ContactSection
        lowEndMode={true}
        reducedMotion={true}
        onToggleLowEnd={vi.fn()}
        onInspectGlobe={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: "Ada Lovelace" } });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "ada@analytical.dev" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: "Interested in collaborating on your next project." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));

    await waitFor(() => {
      expect(screen.getByText("Message received!")).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("displays server error and network error states cleanly", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 429,
      json: async () => ({ error: "Too many messages sent." }),
    } as Response);

    render(
      <ContactSection
        lowEndMode={true}
        reducedMotion={true}
        onToggleLowEnd={vi.fn()}
        onInspectGlobe={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: "Ada Lovelace" } });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "ada@analytical.dev" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: "Testing error recovery on server failure." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/Too many messages sent\./i);
    });

    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("offline"));
    fireEvent.click(screen.getByRole("button", { name: /Send message/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/Network error/i);
    });
  });
});
