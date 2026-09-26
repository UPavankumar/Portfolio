import { motion } from "framer-motion";
import { CheckCircle } from "@phosphor-icons/react";
import DemoWindow from "./DemoWindow";
import { useLoopStep } from "../hooks";

type Field = { key: string; value: string; json: string };

const FIELDS: Field[] = [
  { key: "invoice", value: "INV-2025-0412", json: '"invoiceCode": "INV-2025-0412"' },
  { key: "date", value: "14 Aug 2025", json: '"issueDate": "2025-08-14"' },
  { key: "tin", value: "C25845632000", json: '"supplierTIN": "C25845632000"' },
  { key: "tax", value: "RM 1,134.55", json: '"taxAmount": 1134.55' },
  { key: "total", value: "RM 12,480.00", json: '"payableAmount": 12480.00' },
];

const CHECKS = ["TIN format valid", "Line items reconcile to total", "Sales tax 10% computed correctly", "Schema v1.1 passed"];

// step: 0 doc in, 1-5 extract one field each, 6 validate, 7 submitted
const DURATIONS = [900, 600, 600, 600, 600, 700, 2000, 3600];

function Hl({ on, done, children }: { on: boolean; done: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`rounded px-0.5 transition-[background-color,border-color,color,transform,opacity] duration-300 ${
        on ? "bg-[#bfe0f5] ring-2 ring-acc-deep" : done ? "bg-[#dcebf5]" : ""
      }`}
    >
      {children}
    </span>
  );
}

export default function InvoiceDemo({ active }: { active: boolean }) {
  const step = useLoopStep(DURATIONS, active);
  const extracted = Math.max(0, Math.min(step, FIELDS.length)); // fields done so far
  const current = step >= 1 && step <= FIELDS.length ? step - 1 : -1;
  const f = (i: number) => ({ on: current === i, done: extracted > i && current !== i });

  return (
    <DemoWindow title="e-Invoice pipeline, LHDN MyInvois">
      <div className="flex h-full flex-col gap-3 p-3 sm:flex-row sm:p-4">
        {/* Source PDF */}
        <div className="relative min-h-0 flex-[0.9] overflow-hidden rounded-lg bg-[#f3f4f5] p-3 pb-7 text-[#1f2328] sm:self-start sm:p-4 sm:pb-8">
          {step >= 1 && step <= FIELDS.length && (
            <div
              aria-hidden
              data-scan
              className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-acc/25 to-transparent"
              style={{ animation: "scan-beam 1.6s linear infinite alternate" }}
            />
          )}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-bold">Kedai Bekalan Sdn Bhd</p>
              <p className="text-[8px] text-[#5b6168]">
                TIN <Hl {...f(2)}>{FIELDS[2].value}</Hl>
              </p>
            </div>
            <p className="text-[10px] font-semibold text-[#5b6168]">Invoice</p>
          </div>
          <div className="mt-3 hidden text-[8px] sm:block sm:text-[9px]">
            <p className="font-semibold text-[#5b6168]">Bill to</p>
            <p className="font-semibold">Northwind Logistics Sdn Bhd</p>
            <p className="text-[#5b6168]">Lot 12, Jalan Perindustrian 3, Shah Alam</p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1 text-[8px] sm:text-[9px]">
            <p className="text-[#5b6168]">No.</p>
            <p className="text-right font-semibold">
              <Hl {...f(0)}>{FIELDS[0].value}</Hl>
            </p>
            <p className="text-[#5b6168]">Date</p>
            <p className="text-right">
              <Hl {...f(1)}>{FIELDS[1].value}</Hl>
            </p>
          </div>
          <div className="mt-3 space-y-1 border-y border-[#d5d8dc] py-2 text-[8px] sm:text-[9px]">
            {[
              ["Pallet wrap film × 40", "4,160.00"],
              ["Carton boxes (L) × 600", "5,340.00"],
              ["Strapping kit × 12", "1,845.45"],
              ["Delivery (Shah Alam)", "0.00"],
            ].map(([d, a]) => (
              <div key={d} className="flex justify-between gap-2">
                <span className="truncate">{d}</span>
                <span className="tabular-nums">{a}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 space-y-0.5 text-[8px] sm:text-[9px]">
            <div className="flex justify-between">
              <span className="text-[#5b6168]">Sales tax 10%</span>
              <Hl {...f(3)}>{FIELDS[3].value}</Hl>
            </div>
            <div className="flex justify-between text-[10px] font-bold">
              <span>Total</span>
              <Hl {...f(4)}>{FIELDS[4].value}</Hl>
            </div>
          </div>
          <p className="absolute bottom-2 right-3 text-[8px] text-[#8a9097]">supplier.pdf, page 1 of 1</p>
        </div>

        {/* Extracted JSON + validation */}
        <div className="flex min-h-0 flex-1 flex-col gap-2.5">
          <div className="min-h-0 flex-1 overflow-hidden rounded-lg bg-ink p-3 font-mono text-[10px] leading-[1.7] sm:text-[11px]">
            <p className="text-[#5b6168]">{"{"}</p>
            {FIELDS.slice(0, extracted).map((fl, i) => {
              const [k, v] = fl.json.split(": ");
              return (
                <motion.p
                  key={fl.key}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="truncate pl-3"
                >
                  <span className="text-acc">{k}</span>
                  <span className="text-dim">: </span>
                  <span className={v.startsWith('"') ? "text-ok" : "text-warn"}>{v}</span>
                  {i < FIELDS.length - 1 && <span className="text-dim">,</span>}
                </motion.p>
              );
            })}
            {extracted < FIELDS.length && step > 0 && (
              <span className="caret ml-3 inline-block h-3 w-1.5 bg-acc/80" />
            )}
            {extracted >= FIELDS.length && <p className="text-[#5b6168]">{"}"}</p>}
          </div>

          <div className="space-y-1">
            {CHECKS.map((c, i) => (
              <motion.p
                key={c}
                initial={false}
                animate={{ opacity: step >= 6 ? 1 : 0.25 }}
                transition={{ delay: step >= 6 ? i * 0.25 : 0 }}
                className="flex items-center gap-2 text-[12px] text-fg/85"
              >
                <CheckCircle size={14} weight="fill" className={step >= 6 ? "text-ok" : "text-line"} />
                {c}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: step >= 7 ? 1 : 0, y: step >= 7 ? 0 : 6 }}
            className="rounded-lg bg-ok/12 px-3 py-2"
          >
            <p className="text-[13px] font-semibold text-ok">Submitted and accepted by LHDN</p>
            <p className="text-[11px] text-fg/70">No one had to type a single field.</p>
          </motion.div>
        </div>
      </div>
    </DemoWindow>
  );
}
