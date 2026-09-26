import { Link } from "react-router-dom";
import { profile } from "../data/resume";
import { playHoverSound } from "../lib/sound";

/** Shared footer. The Animus line is an easter egg (it also opens by typing "animus" on the home page). */
export default function SiteFooter({ onEnterAnimus }: { onEnterAnimus?: () => void }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[80rem] flex-col gap-6 px-4 pb-28 pt-10 text-[14px] text-dim sm:px-6 md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          {new Date().getFullYear()} {profile.name}. Designed and built in Bengaluru.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/about" className="hover:text-fg">About</Link>
          <Link to="/projects" className="hover:text-fg">Work</Link>
          <Link to="/contact" className="hover:text-fg">Contact</Link>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-fg">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg">LinkedIn</a>
        </nav>
        {onEnterAnimus && (
          <button
            type="button"
            onClick={onEnterAnimus}
            onMouseEnter={playHoverSound}
            title="You can also type animus anywhere on this page"
            className="text-left text-dim transition-colors hover:text-[#c1232c]"
          >
            Enter the Animus
          </button>
        )}
      </div>
    </footer>
  );
}
