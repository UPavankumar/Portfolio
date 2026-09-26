import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle } from "@phosphor-icons/react";
import DemoWindow from "./DemoWindow";
import { useDemoControls, useLoopStep, useTypewriter } from "../hooks";

// step: 0 inbox, 1 lead arrives, 2 research, 3 draft, 4 saved + tracked
const DURATIONS = [1000, 1700, 2300, 4200, 3200];

const OLD_MAIL = [
  { from: "Finance Ops", subject: "Q3 vendor reconciliation", time: "9:12" },
  { from: "Rahul, IT", subject: "Re: VPN access for new hire", time: "8:47" },
];

const LEAD = {
  from: "Priya Menon",
  company: "Northwind Logistics",
  subject: "Can you automate our invoice intake?",
  body: "We receive about 40 supplier invoices a day as PDFs and key them in by hand. Is this something you could help with?",
};

const RESEARCH = [
  ["Industry", "Freight and logistics"],
  ["Team size", "About 120 people"],
  ["Pain point", "Manual invoice entry"],
  ["Fit", "High, document pipeline"],
];

const DRAFT =
  "Hi Priya, thanks for reaching out. For around 40 PDF invoices a day, we can extract, validate and post them straight into your accounting system with no re-keying. Would a 20-minute call on Thursday work?";

export default function InboxDemo({ active }: { active: boolean }) {
  const paused = useDemoControls()?.paused ?? false;
  const step = useLoopStep(DURATIONS, active);
  const draft = useTypewriter(DRAFT, step >= 3, 70, paused).text;

  return (
    <DemoWindow title="Sales agent, shared inbox">
      <div className="flex h-full">
        <div className="hidden w-[38%] shrink-0 flex-col border-r border-line sm:flex">
          <p className="px-4 pb-2 pt-3 text-[12px] font-medium text-mut">Inbox</p>
          <AnimatePresence initial={false}>
            {step >= 1 && (
              <motion.div
                key="lead"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="bg-acc/10 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-semibold text-fg">{LEAD.from}</p>
                    <span className="text-[11px] text-acc">now</span>
                  </div>
                  <p className="truncate text-[12px] text-fg/80">{LEAD.subject}</p>
                  <span className="mt-1 inline-block text-[11px] font-medium text-ok">New lead</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {OLD_MAIL.map((m) => (
            <div key={m.subject} className="border-t border-line px-4 py-3">
              <div className="flex items-center justify-between">
                <p className="text-[13px] text-mut">{m.from}</p>
                <span className="text-[11px] tabular-nums text-dim">{m.time}</span>
              </div>
              <p className="truncate text-[12px] text-dim">{m.subject}</p>
            </div>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-hidden p-4">
          {step === 0 ? (
            <div className="grid flex-1 place-items-center">
              <p className="text-[12px] text-dim">Watching the inbox</p>
            </div>
          ) : (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-[14px] font-semibold text-fg">{LEAD.subject}</p>
                <p className="text-[12px] text-mut">
                  {LEAD.from}, {LEAD.company}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-mut">{LEAD.body}</p>
              </motion.div>

              {step >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-panel-light/70 p-3"
                >
                  <p className="mb-2 text-[12px] font-medium text-fg">
                    {step === 2 ? "Researching the company" : "Company brief"}
                  </p>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {RESEARCH.map(([k, v], i) => (
                      <div key={k} className="min-w-0">
                        <dt className="text-[11px] text-dim">{k}</dt>
                        {step === 2 && i > 1 ? (
                          <dd className="mt-1 h-2.5 w-3/4 animate-pulse rounded bg-line" />
                        ) : (
                          <dd className="truncate text-[12px] text-fg/90">{v}</dd>
                        )}
                      </div>
                    ))}
                  </dl>
                </motion.div>
              )}

              {step >= 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="min-h-0 flex-1 rounded-xl border border-acc/30 p-3"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <p className="text-[12px] font-medium text-acc">Draft reply</p>
                    {step >= 4 && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-1 text-[11px] text-ok"
                      >
                        <CheckCircle size={13} weight="fill" /> Saved to Outlook drafts
                      </motion.span>
                    )}
                  </div>
                  <p className="text-[13px] leading-relaxed text-fg/90">
                    {draft}
                    {step === 3 && <span className="caret ml-px inline-block h-3.5 w-[2px] translate-y-0.5 bg-acc" />}
                  </p>
                </motion.div>
              )}

              {step >= 4 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[12px] text-dim">
                  Lead logged in PostgreSQL. Replies are tracked.
                </motion.p>
              )}
            </>
          )}
        </div>
      </div>
    </DemoWindow>
  );
}
