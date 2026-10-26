// Visitor details for Alfred's lead capture: reading a name, email, phone, company and role out of
// chat messages, and posting the lead to the Google Apps Script webhook.
import { profile } from "../data/resume";
import { getVisitorJourneyData } from "./tracker";

const WEBHOOK_URL = (import.meta.env.VITE_WEBHOOK_URL as string | undefined)?.trim() || undefined;

export type Visitor = {
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
};

export const EMPTY_VISITOR: Visitor = { name: "", email: "", phone: "", company: "", role: "" };

export const firstName = (name: string) => name.split(" ")[0] ?? "";

// ---------------------------------------------------------------------------
// Name
// ---------------------------------------------------------------------------

// Words that follow "I'm" / "this is" / "it's" but are not names ("I'm looking…", "this is great").
const NOT_NAME = new Set(
  `a an the and or but so to of in on at for from with by as is are was be been am not no yes yeah yep ok okay
  sure fine good great nice cool well just only also still really very quite actually currently here there
  looking interested hiring recruiting searching trying wondering curious checking browsing reaching writing
  calling asking hoping planning glad happy impressed new back sorry thanks thank please hi hello hey
  morning afternoon evening what who whom whose how why when where which can could would should will does do
  did tell show give send share his he him her she they them their it its this that these those me my mine
  you your yours we our us i alfred anonymous nobody someone guest visitor user skip none na n/a rather prefer
  recruiter recruiters hr manager engineer developer founder ceo cto student analyst consultant lead director
  from working work job role position interview available later maybe nothing never mind whatever
  impressive impressed amazing awesome excellent perfect wonderful helpful interesting fantastic brilliant
  true right correct wrong alright done ready busy confused lost bored tired excited fine`.split(/\s+/),
);

// If any of these appear in a short reply to "what's your name?", it's a question, not a name.
const TOPIC_WORDS = new Set(
  `skill skills stack experience projects project voice ai resume cv contact hire hiring salary email mail phone
  work job role about tell what how who why where when which can does is are his he him pavan's kumar's
  education degree certification certifications aria invoice invoicing agent agents python sql`.split(/\s+/),
);

const LETTERS = /^[\p{L}][\p{L}'’-]*$/u;

/** "john" / "JOHN" → "John"; mixed case the visitor typed on purpose ("McDonald") is kept. */
function titleCase(word: string): string {
  return word
    .split(/([-'’])/)
    .map((part) =>
      part === part.toLowerCase() || part === part.toUpperCase()
        ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
        : part,
    )
    .join("");
}

/** Take up to three name-like words from the start of `text`, stopping at the first non-name word. */
function takeName(text: string): string | null {
  const words = text.trim().split(/[\s,.;:!?]+/).filter(Boolean);
  const name: string[] = [];
  for (const raw of words) {
    const w = raw.toLowerCase();
    if (!LETTERS.test(raw) || NOT_NAME.has(w) || /['’]s$/.test(w)) break;
    name.push(titleCase(raw));
    if (name.length === 3) break;
  }
  if (!name.length || name[0].length < 2) return null;
  return name.join(" ");
}

const STRONG_NAME = /\b(?:my\s+name\s+is|my\s+name['’]s|name['’]s|call\s+me|you\s+can\s+call\s+me|i\s+go\s+by)\s+(.+)/i;
// "I'm X" / "this is X" only count at the start of a sentence, where they usually introduce someone.
const INTRO_NAME = /(?:^|[.!?,]\s*|\b(?:hi|hello|hey|hiya|greetings)\b[\s,!.]*)(i['’]?m|i\s+am|this\s+is|it['’]?s)\s+(.+)/i;
const LEADING_FILLER = /^(?:(?:hi|hello|hey|hiya|greetings|sure|yes|yeah|ok|okay|of course|certainly|good\s+(?:morning|afternoon|evening|day))\b[\s,!.:-]*)+/i;

/** True for an explicit "my name is …" / "call me …", which may correct a name given earlier. */
export function statesName(text: string): boolean {
  const m = text.match(STRONG_NAME);
  return Boolean(m && takeName(m[1]));
}

/**
 * Find the visitor's name in a message.
 * `expecting` is true right after Alfred has asked for a name, so a bare reply like "john smith" counts.
 */
export function parseName(text: string, expecting = false): string | null {
  if (!expecting && !/\b(?:i['’]?m|i\s+am|this|it['’]?s|name|call|go)\b/i.test(text)) return null;
  const strong = text.match(STRONG_NAME);
  if (strong) return takeName(strong[1]);

  const intro = text.match(INTRO_NAME);
  // "this is great" / "it's impressive": unless Alfred just asked, only a capitalised word counts.
  const weakIntro = intro && /^(?:this|it)/i.test(intro[1]) && !expecting && !/^\p{Lu}/u.test(intro[2]);
  if (intro && !weakIntro) {
    const name = takeName(intro[2]);
    if (name) return name;
  }

  if (!expecting || /[?@\d]/.test(text) || isDecline(text)) return null;
  const reply = text
    .replace(LEADING_FILLER, "")
    .replace(/\b(?:here|speaking|thanks|thank\s+you)\b[\s.!]*$/i, "")
    .trim();
  const words = reply.split(/[\s,.;:!]+/).filter(Boolean);
  if (!words.length || words.length > 4) return null;
  if (words.some((w) => TOPIC_WORDS.has(w.toLowerCase()))) return null;
  return takeName(reply);
}

// ---------------------------------------------------------------------------
// Email, phone, company, role
// ---------------------------------------------------------------------------

const EMAIL = /[\p{L}\d._%+-]+@[\p{L}\d.-]+\.[\p{L}]{2,}/iu;
const OWN_EMAIL = profile.email.toLowerCase();
const OWN_PHONE_DIGITS = profile.phone.replace(/\D/g, "").slice(-10);

/** The visitor's email address, ignoring Pavan's own address if they quote it back. */
export function parseEmail(text: string, expecting = false): string | null {
  let source = text;
  // "john at gmail dot com" — only when Alfred has just asked, to avoid false positives.
  if (expecting && !source.includes("@")) {
    source = source.replace(/\s*[[(]?\s*\bat\b\s*[\])]?\s*/i, "@").replace(/\s*[[(]?\s*\bdot\b\s*[\])]?\s*/gi, ".");
  }
  for (const m of source.matchAll(new RegExp(EMAIL, "giu"))) {
    const email = m[0].replace(/\.+$/, "").toLowerCase();
    if (email !== OWN_EMAIL) return email;
  }
  return null;
}

/** True when the message looks like an attempt at an email address that didn't parse. */
export function looksLikeBadEmail(text: string): boolean {
  return /\S@|@\S/.test(text) && !parseEmail(text);
}

export function parsePhone(text: string): string | null {
  for (const m of text.matchAll(/\+?\d[\d\s().-]{6,18}\d/g)) {
    const digits = m[0].replace(/\D/g, "");
    const international = m[0].startsWith("+");
    if (digits.length > 15 || digits.length < (international ? 8 : 10)) continue;
    if (digits.endsWith(OWN_PHONE_DIGITS)) continue;
    return m[0].trim();
  }
  return null;
}

const COMPANY =
  /\b(?:i\s+work\s+(?:at|for|with)|i['’]?m\s+with|working\s+(?:at|for)|(?:recruit(?:er|ing)|hiring|calling|writing|reaching\s+out)\s+(?:at|for|from)|on\s+behalf\s+of|our\s+company(?:\s+is)?|my\s+company(?:\s+is)?|company\s+(?:is|called|named))\s+([\p{L}\d][\p{L}\d&.'’-]*(?:\s+[\p{L}\d][\p{L}\d&.'’-]*){0,3})/iu;
const COMPANY_STOP = /\s+(?:and|as|where|we|i|my|for|since|in|to|who|looking|hiring|is|are|which|that)\b.*$/i;
const FREE_MAIL =
  /^(?:gmail|googlemail|yahoo|ymail|outlook|hotmail|live|msn|icloud|me|mac|aol|proton|protonmail|pm|zoho|gmx|mail|yandex|rediffmail|qq|163)\./i;

export function parseCompany(text: string, email?: string): string | null {
  const m = text.match(COMPANY);
  if (m) {
    const company = m[1].split(/[.,;!?](?:\s|$)/)[0].replace(COMPANY_STOP, "").trim();
    const first = company.split(/\s+/)[0]?.toLowerCase() ?? "";
    if (company && !NOT_NAME.has(first)) return company;
  }
  // A work email's domain is a good stand-in for the company.
  const domain = email?.split("@")[1];
  if (domain && !FREE_MAIL.test(domain)) return domain;
  return null;
}

const ROLE_WORDS =
  /(recruit|talent|hr\b|human resources|hiring|manager|engineer|developer|founder|co-?founder|ceo|cto|coo|cfo|vp\b|head\b|director|lead\b|analyst|consultant|scientist|designer|architect|owner|partner|student|professor|sourcer|executive|officer|president|product|marketing|sales)/i;
const ROLE = /\b(?:i['’]?m|i\s+am|i\s+work\s+as|working\s+as|my\s+(?:role|title|position|designation)\s+is)\s+(?:a|an|the)?\s*([\p{L}\s/&-]{2,40}?)(?=\s*(?:[.,;!?]|$|\s+(?:at|in|from|and|with|for|here|who|looking|over|based)\b))/iu;

export function parseRole(text: string): string | null {
  const m = text.match(ROLE);
  const role = m?.[1]?.trim();
  return role && ROLE_WORDS.test(role) ? role : null;
}

// ---------------------------------------------------------------------------
// Intent
// ---------------------------------------------------------------------------

const DECLINE =
  /^(?:no|nope|nah|no\s+thanks?|no\s+thank\s+you|skip|pass|not\s+now|maybe\s+later|later|i['’]?d\s+rather\s+not|rather\s+not|prefer\s+not|i['’]?d\s+prefer\s+not|not\s+comfortable|don['’]?t\s+want|i\s+don['’]?t\s+want|anonymous|none)\b/i;

export const isDecline = (text: string) => DECLINE.test(text.trim().replace(LEADING_FILLER, ""));

const CONTACT_INTENT =
  /\b(hire|hiring|recruit\w*|interview\w*|opportunit\w*|position|vacanc\w*|opening|job|offer|freelance|contract\w*|consult\w*|collaborat\w*|work\s+(?:with|together)|reach|contact|get\s+in\s+touch|connect|call|meeting|meet|schedule|book|availab\w*|notice\s+period|salary|ctc|compensation|rate|quote|budget)\b/i;

export const hasContactIntent = (text: string) => CONTACT_INTENT.test(text);

/**
 * Everything we can learn about the visitor from one message.
 * `expectName` / `expectEmail`: Alfred has just asked for these. `haveName`: only an explicit
 * "my name is …" may replace a name we already have.
 */
export function readDetails(
  text: string,
  opts: { expectName: boolean; expectEmail: boolean; haveName: boolean },
): Partial<Visitor> {
  const found: Partial<Visitor> = {};
  const email = parseEmail(text, opts.expectEmail);
  if (email) found.email = email;
  const withoutEmail = email ? text.replace(new RegExp(EMAIL, "giu"), " ") : text;
  if (!opts.haveName || statesName(withoutEmail)) {
    const name = parseName(withoutEmail, opts.expectName);
    if (name) found.name = name;
  }
  const phone = parsePhone(withoutEmail);
  if (phone) found.phone = phone;
  const company = parseCompany(text, email ?? undefined);
  if (company) found.company = company;
  const role = parseRole(text);
  if (role) found.role = role;
  return found;
}

// ---------------------------------------------------------------------------
// Remembering the visitor for this tab
// ---------------------------------------------------------------------------

const VISITOR_KEY = "alfred_visitor";

export function loadVisitor(): Visitor {
  try {
    const raw = sessionStorage.getItem(VISITOR_KEY);
    if (raw) return { ...EMPTY_VISITOR, ...JSON.parse(raw) };
  } catch {
    // Storage unavailable (private mode, blocked cookies): start fresh.
  }
  return EMPTY_VISITOR;
}

export function saveVisitor(v: Visitor) {
  try {
    sessionStorage.setItem(VISITOR_KEY, JSON.stringify(v));
  } catch {
    // Not critical.
  }
}

// ---------------------------------------------------------------------------
// Sending the lead
// ---------------------------------------------------------------------------

export type LeadMsg = { from: "you" | "bot"; text: string };

const MAX_TRANSCRIPT = 12000; // Keeps the request under the 64 KB browser limit for unload-time sends.

function buildTranscript(msgs: LeadMsg[]): string {
  const text = msgs
    .filter((m) => m.text.trim())
    .map((m) => `${m.from === "you" ? "Visitor" : "Alfred"}: ${m.text.trim()}`)
    .join("\n\n");
  return text.length > MAX_TRANSCRIPT ? "…" + text.slice(-MAX_TRANSCRIPT) : text;
}

export const leadEnabled = Boolean(WEBHOOK_URL);

/**
 * Post the lead to the webhook. Fire-and-forget; uses sendBeacon when the page is closing,
 * since a normal request can be cancelled mid-flight.
 */
export function sendLead(opts: {
  chatId: string;
  event: "contact_shared" | "chat_ended";
  visitor: Visitor;
  msgs: LeadMsg[];
  closing?: boolean;
}): boolean {
  const userMsgs = opts.msgs.filter((m) => m.from === "you" && m.text.trim());
  if (!WEBHOOK_URL || !userMsgs.length) return false;

  const { visitor } = opts;
  const journey = getVisitorJourneyData();
  const body = JSON.stringify({
    source: "Alfred Chat",
    event: opts.event,
    chatId: opts.chatId,
    name: visitor.name || "Unknown Visitor",
    email: visitor.email,
    phone: visitor.phone,
    company: visitor.company,
    role: visitor.role,
    topic: userMsgs[0].text.trim().slice(0, 300),
    questionCount: userMsgs.length,
    transcript: buildTranscript(opts.msgs),
    timestamp: new Date().toISOString(),
    referrer: document.referrer || "direct",
    navigationPath: journey.pathSummary,
    timeOnSite: journey.durationFormatted,
    visitorJourney: journey,
  });

  // text/plain keeps this a "simple" request: Apps Script can't answer a CORS preflight.
  if (opts.closing && typeof navigator.sendBeacon === "function") {
    if (navigator.sendBeacon(WEBHOOK_URL, new Blob([body], { type: "text/plain;charset=utf-8" }))) return true;
  }
  fetch(WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body,
  }).catch(() => {});
  return true;
}
