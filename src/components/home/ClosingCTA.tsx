import { useState } from "react";
import { ChatCircleDots, Check, Copy } from "@phosphor-icons/react";
import { profile } from "../../data/resume";
import { openAlfred } from "../../lib/alfred";
import { playClickSound, playHoverSound } from "../../lib/sound";
import SiteFooter from "../SiteFooter";

export default function ClosingCTA({ onEnterAnimus }: { onEnterAnimus?: () => void }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <section className="border-t border-line">
        <div className="mx-auto max-w-[80rem] px-4 pb-24 pt-28 sm:px-6 sm:pb-32 sm:pt-40 md:px-10">
          <h2 className="text-[clamp(3.5rem,10vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-fg">
            Let's talk.
          </h2>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-mut">
            Got a workflow your team still does by hand, or a role where automation is the job? Alfred can answer
            questions now, or write to me directly.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onMouseEnter={playHoverSound}
              onClick={() => {
                playClickSound();
                openAlfred();
              }}
              className="inline-flex items-center gap-2.5 rounded-full bg-acc px-6 py-3.5 text-[15px] font-semibold text-ink transition-[background-color,border-color,color,transform] duration-200 hover:bg-fg active:scale-[0.98]"
            >
              <ChatCircleDots size={18} weight="fill" aria-hidden />
              Ask Alfred
            </button>
            <button
              type="button"
              onMouseEnter={playHoverSound}
              onClick={copyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-2.5 rounded-full border border-line px-6 py-3.5 text-[15px] font-medium text-fg transition-colors duration-200 hover:border-mut active:scale-[0.98]"
            >
              {copied ? <Check size={17} className="text-ok" aria-hidden /> : <Copy size={17} className="text-mut" aria-hidden />}
              {copied ? "Email copied" : profile.email}
            </button>
          </div>
        </div>
      </section>
      <SiteFooter onEnterAnimus={onEnterAnimus} />
    </>
  );
}
