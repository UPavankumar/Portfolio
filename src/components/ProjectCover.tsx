import { useState } from "react";
import { PROJECT_COLOR } from "../data/colors";

/**
 * Generated cover art for a project (public/images/<id>.jpg, see scripts/generate_images.py).
 * Until the image exists it falls back to the project's colour bar.
 */
export default function ProjectCover({ id, className = "" }: { id: string; className?: string }) {
  const [ok, setOk] = useState(true);
  const color = PROJECT_COLOR[id];

  if (!ok) return <span aria-hidden className="mb-5 block h-1 w-10 rounded-full" style={{ background: color }} />;

  return (
    <div
      className={`group relative mb-6 aspect-[16/9] overflow-hidden rounded-2xl ${className}`}
      style={{ boxShadow: `0 24px 60px -24px ${color}99` }}
    >
      <img
        src={`/images/${id}.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setOk(false)}
        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105"
      />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1" style={{ background: color }} />
    </div>
  );
}
