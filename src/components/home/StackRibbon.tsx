const ITEMS: [string, string][] = [
  ["Python", "#5fb3e8"],
  ["Pipecat", "#a78bfa"],
  ["WebRTC", "#f472b6"],
  ["Groq Whisper", "#34d399"],
  ["LLaMA 3.1", "#fb923c"],
  ["ElevenLabs", "#5fb3e8"],
  ["Microsoft Graph", "#a78bfa"],
  ["PostgreSQL", "#f472b6"],
  ["OAuth 2.0", "#34d399"],
  ["RAG", "#fb923c"],
  ["n8n", "#5fb3e8"],
  ["Power BI", "#a78bfa"],
  ["AWS", "#f472b6"],
  ["Odoo CRM", "#34d399"],
  ["SQL", "#fb923c"],
];

/** The everyday stack, drifting past under the hero. Hover pauses it; reduced motion holds it still. */
export default function StackRibbon() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10">
      {ITEMS.map(([name, color]) => (
        <li key={name} className="flex items-center gap-3 whitespace-nowrap text-[17px] font-medium text-fg/80">
          <span className="size-2 rounded-full" style={{ background: color, boxShadow: `0 0 14px ${color}` }} />
          {name}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-label="Tools I use"
      className="group relative flex h-[4.5rem] items-center overflow-hidden border-y border-line/70 bg-ink/60 backdrop-blur-sm [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
    >
      <div className="ribbon flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

