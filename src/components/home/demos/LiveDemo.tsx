import { useMemo, useRef, useState, type ComponentType } from "react";
import { useInView } from "framer-motion";
import { DemoControls } from "../hooks";
import VoiceDemo from "./VoiceDemo";
import InboxDemo from "./InboxDemo";
import InvoiceDemo from "./InvoiceDemo";
import SerpDemo from "./SerpDemo";

export const DEMOS: Record<string, ComponentType<{ active: boolean }>> = {
  aria: VoiceDemo,
  "sales-agent": InboxDemo,
  einvoice: InvoiceDemo,
  content: SerpDemo,
};

/**
 * Mounts a project's replay. It only plays while on screen and not paused;
 * the pause button in the demo's frame reads the shared DemoControls context.
 */
export default function LiveDemo({ id, className = "" }: { id: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px -15% 0px" });
  const [paused, setPaused] = useState(false);
  const controls = useMemo(() => ({ paused, toggle: () => setPaused((p) => !p) }), [paused]);
  const Demo = DEMOS[id];
  if (!Demo) return null;

  return (
    <div ref={ref} className={className}>
      <DemoControls.Provider value={controls}>
        <Demo active={inView && !paused} />
      </DemoControls.Provider>
    </div>
  );
}
