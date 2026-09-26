import { useState } from "react";

// Colour stops per page; used for the gradient base under the generated artwork
export const PALETTES = {
  about: ["#101a3a", "#34d399", "#2f8fe0", "#a78bfa", "#f5a524"],
  work: ["#101a3a", "#fb923c", "#ec4899", "#8b5cf6", "#2f8fe0"],
  contact: ["#101a3a", "#a78bfa", "#f472b6", "#2f8fe0", "#34d399"],
  lost: ["#101a3a", "#f5a524", "#ec4899", "#34d399", "#8b5cf6"],
} as const;

/**
 * Colourful page-header backdrop: a CSS gradient in the page palette, with the
 * generated artwork (public/images/<image>.jpg, see scripts/generate_images.py)
 * drifting on top. No WebGL, so it costs next to nothing. Darkened behind copy.
 */
export default function FieldBackdrop({ palette, image }: { palette: readonly string[]; image?: string }) {
  const [hasImage, setHasImage] = useState(true);
  const [, a, b, c, d] = palette;

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <div
        className="drift absolute -inset-[10%]"
        style={{
          background: `radial-gradient(40% 50% at 70% 30%, ${a}, transparent 70%), radial-gradient(35% 45% at 90% 75%, ${b}, transparent 70%), radial-gradient(45% 55% at 40% 90%, ${c}, transparent 70%), radial-gradient(30% 40% at 20% 20%, ${d}99, transparent 70%), ${palette[0]}`,
        }}
      />
      {image && hasImage && (
        <img
          src={`/images/${image}.jpg`}
          alt=""
          onError={() => setHasImage(false)}
          className="kenburns absolute inset-0 h-full w-full object-cover blur-[2px] saturate-[1.15]"
          decoding="async"
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(14,15,17,0.86)_0%,rgba(14,15,17,0.5)_45%,rgba(14,15,17,0.05)_100%)]" />
      <div className="absolute inset-0 bg-ink/40 md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
