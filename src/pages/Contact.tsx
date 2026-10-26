import { useState, type ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle, Copy, PaperPlaneRight } from "@phosphor-icons/react";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";
import Faq from "../components/Faq";
import { CONTACT_FAQ } from "../data/faqs";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import { openAlfred } from "../lib/alfred";
import { profile } from "../data/resume";
import { formatJourneyForEmail, getVisitorJourneyData } from "../lib/tracker";

export default function Contact() {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});

  const validate = () => {
    const next: typeof errors = {};
    if (!formData.name.trim()) next.name = "Add your name so I know who to reply to.";
    if (!formData.email.trim()) next.email = "Add an email address for the reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim()))
      next.email = "That email address looks incomplete. Check it and try again.";
    if (formData.message.trim().length < 10) next.message = "Tell me a little more, at least a sentence.";
    setErrors(next);
    const first = (["name", "email", "message"] as const).find((k) => next[k]);
    if (first) document.getElementById(first)?.focus();
    return !first;
  };

  const update = (key: keyof typeof formData, value: string) => {
    setFormData((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");

    const journeyData = getVisitorJourneyData();
    const journeyEmailText = formatJourneyForEmail();

    const webhookUrl = import.meta.env.VITE_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        // text/plain + no-cors: Apps Script can't answer the CORS preflight a JSON request triggers.
        await fetch(webhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            ...formData,
            source: "Contact Page Form",
            timestamp: new Date().toISOString(),
            visitorJourney: journeyData,
            navigationPath: journeyData.pathSummary,
            timeOnSite: journeyData.durationFormatted,
          }),
        });
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        return;
      } catch (err) {
        console.error("Webhook submission failed, falling back to mailto", err);
      }
    }

    // Fallback: open mail client
    const enrichedMessage = `${formData.message}\n\n${journeyEmailText}`;
    const mailtoLink = `mailto:${profile.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${enrichedMessage}`
    )}`;
    window.location.href = mailtoLink;
    setStatus("success");
  };

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main" className="relative isolate w-full overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[44rem]">
          <FieldBackdrop palette={PALETTES.contact} seed={9.2} />
        </div>
        <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-14 px-4 pb-24 pt-36 sm:px-6 sm:pt-44 md:px-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <motion.h1
              initial={{ y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl"
            >
              Tell me what's still done by hand.
            </motion.h1>
            <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-mut">
              A workflow to automate, a voice agent to ship, or a role to talk about. Write here, or reach me
              directly.
            </p>

            <ul className="mt-10 divide-y divide-line border-y border-line">
              <Channel label="Email" value={profile.email} href={`mailto:${profile.email}`}>
                <CopyButton copied={copiedType === "email"} onCopy={() => copyToClipboard(profile.email, "email")} what="email address" />
              </Channel>
              <Channel label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/-/g, "")}`}>
                <CopyButton copied={copiedType === "phone"} onCopy={() => copyToClipboard(profile.phone, "phone")} what="phone number" />
              </Channel>
              <Channel label="LinkedIn" value="in/u-pavankumar" href={profile.linkedin} external />
              <Channel label="GitHub" value="UPavankumar" href={profile.github} external />
            </ul>

            <p className="mt-8 text-[15px] text-mut">
              Quick question?{" "}
              <button
                type="button"
                onClick={() => {
                  openAlfred();
                }}
                className="font-medium text-acc transition-colors hover:text-fg"
              >
                Ask Alfred
              </button>{" "}
              and get an answer right away.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[1.25rem] border border-line bg-panel p-6 sm:p-8">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[26rem] flex-col items-start justify-center"
                  role="status"
                >
                  <CheckCircle size={36} weight="fill" className="text-ok" aria-hidden />
                  <h2 className="mt-5 text-2xl font-semibold text-fg">Message sent.</h2>
                  <p className="mt-2 max-w-[28rem] text-[16px] leading-relaxed text-mut">
                    Thanks for writing. I'll reply to the email address you gave.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 rounded-full border border-line px-5 py-2.5 text-[15px] font-medium text-fg transition-colors hover:border-mut"
                  >
                    Write another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <h2 className="text-xl font-semibold text-fg">Send a message</h2>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Field id="name" label="Name" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => update("name", e.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={inputClass(!!errors.name)}
                      />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        spellCheck={false}
                        value={formData.email}
                        onChange={(e) => update("email", e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={inputClass(!!errors.email)}
                      />
                    </Field>
                  </div>
                  <Field id="subject" label="Subject" hint="Optional. A project, a role, or just hello.">
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => update("subject", e.target.value)}
                      aria-describedby="subject-hint"
                      className={inputClass(false)}
                    />
                  </Field>
                  <Field id="message" label="Message" error={errors.message}>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => update("message", e.target.value)}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${inputClass(!!errors.message)} resize-y`}
                    />
                  </Field>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2.5 rounded-full bg-acc px-6 py-3.5 text-[15px] font-semibold text-ink transition-[background-color,border-color,color,transform] duration-200 hover:bg-fg active:scale-[0.98] disabled:opacity-60"
                  >
                    {status === "submitting" ? "Sending…" : "Send message"}
                    <PaperPlaneRight size={16} weight="fill" aria-hidden />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
        <section className="border-t border-line">
          <div className="mx-auto max-w-[80rem] px-4 py-24 sm:px-6 md:px-10">
            <h2 className="max-w-[40rem] text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl">
              How a project starts.
            </h2>
            <ol className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              {[
                ["You describe the work", "Tell me, in plain language, what is being done by hand today: where the information comes from, how much there is, who handles it and where it needs to end up. A few paragraphs are enough to start."],
                ["We map the real process", "I ask questions and, where possible, look at real examples: the emails, documents, spreadsheets or records involved. The goal is to understand the process as it actually runs, including the exceptions and the things that go wrong."],
                ["I propose the first flow", "Rather than a large plan, I suggest one well-defined flow to automate first, what it would replace, where a person stays in control and how we would measure whether it works."],
                ["We build and measure", "The first flow goes into production with real data. We watch the numbers that matter, such as time saved, error rates or response times, and improve it before widening the scope to the next flow."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-5">
                  <span className="mt-1 text-[15px] font-semibold tabular-nums text-acc">{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-fg">{t}</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-mut">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-12 px-4 py-24 sm:px-6 md:px-10 lg:grid-cols-12">
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-4xl lg:col-span-4">
              What I can help with.
            </h2>
            <dl className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
              {[
                ["Invoices and documents", "Invoices, credit and debit notes, purchase orders and reports arriving as PDFs or spreadsheets, extracted, validated and delivered into your database, ERP or a regulatory gateway such as LHDN MyInvois."],
                ["Inbound email and leads", "Shared inboxes where enquiries wait. An agent can categorize every message, research senders, draft replies and assign leads to the right person by region, seniority or any rule you choose, with your CRM kept in sync."],
                ["Data moving between systems", "Information copied by hand from one tool to another, such as email to CRM, spreadsheet to database or form to report. Pipelines with proper validation remove the copying and the errors that come with it."],
                ["Phone conversations", "Routine calls such as bookings, rescheduling and common questions, handled by a real-time voice assistant that answers instantly, handles interruptions and hands over to a person when needed."],
                ["Websites and content", "A fast, well-structured website and a content engine that researches topics and keywords, writes to EEAT standards and publishes consistently, so the right customers can find you."],
                ["Reporting", "Dashboards in Power BI or Tableau that turn operational data into numbers people actually use, fed automatically so nobody rebuilds the same report every week."],
              ].map(([t, b]) => (
                <div key={t}>
                  <dt className="text-lg font-semibold text-fg">{t}</dt>
                  <dd className="mt-2 text-[16px] leading-relaxed text-mut">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Faq id="contact-faq" title="Before you write" intro="What to expect, what to include and how I work. If your question is not here, ask Alfred or just send it." items={CONTACT_FAQ} />
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}

function inputClass(invalid: boolean) {
  return `block w-full rounded-xl border bg-ink px-4 py-3 text-[15px] text-fg outline-none transition-colors duration-200 focus:border-acc ${
    invalid ? "border-err" : "border-line hover:border-dim"
  }`;
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-medium text-fg">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-[13px] text-dim">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-[13px] text-err">
          {error}
        </p>
      )}
    </div>
  );
}

function Channel({ label, value, href, external, children }: { label: string; value: string; href: string; external?: boolean; children?: ReactNode }) {
  return (
    <li className="flex items-center gap-4 py-4">
      <span className="w-[4.5rem] shrink-0 text-[14px] text-dim sm:w-20">{label}</span>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="group flex min-w-0 flex-1 items-center gap-1.5 text-[15px] text-fg hover:text-acc sm:text-[16px]"
      >
        <span className="min-w-0 break-all">{value}</span>
        {external && <ArrowUpRight size={15} className="shrink-0 text-dim group-hover:text-acc" aria-hidden />}
      </a>
      {children}
    </li>
  );
}

function CopyButton({ copied, onCopy, what }: { copied: boolean; onCopy: () => void; what: string }) {
  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy ${what}`}
      className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] text-mut transition-colors hover:bg-panel-light hover:text-fg"
    >
      {copied ? <Check size={14} className="text-ok" aria-hidden /> : <Copy size={14} aria-hidden />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
