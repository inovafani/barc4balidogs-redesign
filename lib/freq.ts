export type Freq = "once" | "monthly";
export const FREQ_EVENT = "barc:freq";

// Set by links on any page; read by <Donate> when it mounts after a client navigation.
export let pendingFreq: Freq | null = null;
export const clearPendingFreq = () => { pendingFreq = null; };

export function presetFreq(f: Freq) {
  pendingFreq = f;
  window.dispatchEvent(new CustomEvent(FREQ_EVENT, { detail: f }));
}
