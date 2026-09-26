import { useState, type ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle, Copy, PaperPlaneRight } from "@phosphor-icons/react";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import { openAlfred } from "../lib/alfred";
import { profile } from "../data/resume";
import { formatJourneyForEmail, getVisitorJourneyData } from "../lib/tracker";
import { playClickSound, playHoverSound, playPopSound } from "../lib/sound";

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
    playPopSound();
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
    playClickSound();
    setStatus("submitting");

    const journeyData = getVisitorJourneyData();
    const journeyEmailText = formatJourneyForEmail();

    const webhookUrl = import.meta.env.VITE_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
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
        playPopSound();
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
    playPopSound();
  };

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main" className="relative isolate w-full overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[44rem]">
          <FieldBackdrop palette={PALETTES.contact} image="contact" />
        </div>
        <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-14 px-4 pb-24 pt-36 sm:px-6 sm:pt-44 md:px-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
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
                onMouseEnter={playHoverSound}
                onClick={() => {
                  playClickSound();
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
                    onMouseEnter={playHoverSound}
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
        onMouseEnter={playHoverSound}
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
