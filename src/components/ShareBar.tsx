import { useEffect, useState } from "react";
import { Check, LinkSimple, LinkedinLogo, ShareNetwork, WhatsappLogo, XLogo } from "@phosphor-icons/react";

/**
 * Share an article: the device's own share sheet where available, copy link with
 * confirmation, and one-tap LinkedIn, X and WhatsApp.
 */
export default function ShareBar({ title, url, label = "Share" }: { title: string; url: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const [canNative, setCanNative] = useState(false);

  useEffect(() => setCanNative(typeof navigator !== "undefined" && typeof navigator.share === "function"), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: LinkedinLogo },
    { name: "X", href: `https://x.com/intent/post?text=${t}&url=${u}`, Icon: XLogo },
    { name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: WhatsappLogo },
  ];
  const btn =
    "grid size-10 place-items-center rounded-full border border-line text-mut transition-[color,border-color,transform] duration-150 hover:border-mut hover:text-fg active:scale-95";

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      {canNative && (
        <button
          type="button"
          onClick={() => navigator.share({ title, url }).catch(() => {})}
          className="flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-[14px] font-semibold text-ink transition-transform duration-150 active:scale-95"
        >
          <ShareNetwork size={16} weight="bold" aria-hidden /> {label}
        </button>
      )}
      <button type="button" onClick={copy} aria-label="Copy link to this article" className={`${btn} w-auto gap-2 px-3.5`}>
        {copied ? <Check size={16} className="text-ok" aria-hidden /> : <LinkSimple size={16} aria-hidden />}
        <span className="text-[13px]" aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
      </button>
      {links.map(({ name, href, Icon }) => (
        <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`Share on ${name}`} className={btn}>
          <Icon size={17} aria-hidden />
        </a>
      ))}
    </div>
  );
}
