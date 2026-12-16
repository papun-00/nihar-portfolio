import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "glass" | "ghost";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "rounded-full bg-[#f5a54a] text-[#05070f] font-semibold shadow-[0_0_24px_rgba(245,165,74,0.34)] hover:bg-[#ffba69] active:scale-[0.98]",
  glass:
    "rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] text-[var(--text-main)] font-medium backdrop-blur-md hover:border-[#f5a54a]/60 hover:text-[var(--accent-amber-ink)] active:scale-[0.98]",
  ghost:
    "rounded-full border border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]",
};

/**
 * Shared accessible button primitive supporting primary amber, glass pill, and ghost variants.
 */
export function ActionButton({
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 transition-colors motion-reduce:transition-none ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
