export const ALFRED_EVENT = "alfred:open";

/** Open the Alfred chat panel from anywhere; pass a question to have it asked immediately. */
export function openAlfred(question?: string) {
  window.dispatchEvent(new CustomEvent(ALFRED_EVENT, { detail: { question } }));
}
