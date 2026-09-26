import type { ReactNode } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { useDemoControls } from "../hooks";

/** Frame shared by every product replay: title, honest "simulated" tag, pause control. */
export default function DemoWindow({
  title,
  status,
  children,
}: {
  title: string;
  status?: ReactNode;
  children: ReactNode;
}) {
  const controls = useDemoControls();
  const paused = controls?.paused ?? false;

  return (
    <div
      data-paused={paused}
      className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_80px_-30px_rgba(3,10,20,0.9)]"
    >
      <div className="flex h-11 shrink-0 items-center gap-3 border-b border-line px-4">
        <p className="truncate text-[13px] font-medium text-fg">{title}</p>
        {status}
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <span className="text-[11px] text-dim">Simulated replay</span>
          {controls && (
            <button
              type="button"
              onClick={controls.toggle}
              aria-label={paused ? "Play replay" : "Pause replay"}
              className="grid size-7 place-items-center rounded-full text-mut transition-colors duration-200 hover:bg-panel-light hover:text-fg active:scale-95"
            >
              {paused ? <Play size={14} weight="fill" /> : <Pause size={14} weight="fill" />}
            </button>
          )}
        </div>
      </div>
      <div className="relative min-h-0 flex-1 bg-ink/40">{children}</div>
    </div>
  );
}
