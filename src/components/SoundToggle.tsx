import { useState } from "react";
import { SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import { toggleSound, isSoundEnabled, playPopSound } from "../lib/sound";

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(isSoundEnabled());

  const handleToggle = () => {
    const next = toggleSound();
    setEnabled(next);
    if (next) playPopSound();
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn interface sounds off" : "Turn interface sounds on"}
      title={enabled ? "Sounds on" : "Sounds off"}
      className="fixed bottom-5 left-5 z-50 grid size-11 place-items-center rounded-full border border-line bg-panel/90 text-mut backdrop-blur-md transition-colors duration-200 hover:border-mut hover:text-fg active:scale-95"
    >
      {enabled ? <SpeakerHigh size={18} aria-hidden /> : <SpeakerSlash size={18} aria-hidden />}
    </button>
  );
}
