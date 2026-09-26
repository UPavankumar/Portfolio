import GradientField from "./GradientField";

// Stable palettes per page (module constants so the shader doesn't rebuild on render)
export const PALETTES = {
  about: ["#101a3a", "#34d399", "#2f8fe0", "#a78bfa", "#f5a524"],
  work: ["#101a3a", "#fb923c", "#ec4899", "#8b5cf6", "#2f8fe0"],
  contact: ["#101a3a", "#a78bfa", "#f472b6", "#2f8fe0", "#34d399"],
  lost: ["#101a3a", "#f5a524", "#ec4899", "#34d399", "#8b5cf6"],
} as const;

/** The moving colour field behind a page header, faded into the page below and darkened behind the copy. */
export default function FieldBackdrop({ palette, seed }: { palette: readonly string[]; seed: number }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <GradientField colors={palette as string[]} seed={seed} />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(14,15,17,0.88)_0%,rgba(14,15,17,0.55)_45%,rgba(14,15,17,0.1)_100%)]" />
      <div className="absolute inset-0 bg-ink/45 md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
