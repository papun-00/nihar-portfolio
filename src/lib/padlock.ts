import { VAULT_PASSCODE } from "@/data/profile";

/**
 * Checks whether a 4-digit PIN string or digit tuple matches the workspace padlock passcode.
 */
export function verifyPadlockCode(input: string | readonly number[]): boolean {
  const pin = typeof input === "string" ? input.trim() : input.join("");
  return /^\d{4}$/.test(pin) && pin === VAULT_PASSCODE;
}

/**
 * Steps a single dial digit cleanly modulo 10.
 */
export function stepPadlockDigit(current: number, delta: number): number {
  return (((current + delta) % 10) + 10) % 10;
}
