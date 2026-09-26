/** Blog post metadata. Bodies live in src/content/blog/<slug>.md and load on demand. */
export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  project: string; // key into PROJECT_COLOR
  tags: string[];
};

export const posts: PostMeta[] = [
  {
    slug: "ai-sales-agent-inbox",
    title: "Beyond the chatbot: an AI agent that ingests, categorizes and routes 100+ leads a day",
    description:
      "How an email agent on Microsoft Graph categorizes inbound leads, researches each company, drafts replies in Outlook and assigns leads round-robin by region and seniority, with PostgreSQL synced to Odoo.",
    date: "2026-09-22",
    project: "sales-agent",
    tags: ["AI agents", "Lead routing", "Microsoft Graph", "Odoo"],
  },
  {
    slug: "ai-content-engine-seo",
    title: "The content engine that reached page one in two months",
    description:
      "Topic and keyword research, EEAT-aligned briefs, a deterministic quality gate and automated publishing: how an AI content platform brought qualified leads in 30 days.",
    date: "2026-09-15",
    project: "content",
    tags: ["SEO", "EEAT", "Content automation"],
  },
  {
    slug: "lhdn-einvoice-pipeline",
    title: "Automating LHDN e-Invoice compliance for 2,000+ documents a month",
    description:
      "How a multi-tenant pipeline ingests invoices from mailboxes, extracts PDFs and spreadsheets, validates, transforms and submits them for Malaysian e-Invoicing.",
    date: "2026-09-08",
    project: "einvoice",
    tags: ["ETL", "e-Invoicing", "Malaysia", "PostgreSQL"],
  },
  {
    slug: "voice-ai-latency",
    title: "Building a voice AI assistant that doesn't feel like a walkie-talkie",
    description:
      "Latency budgets, streaming, interruption handling and provider failover in a real-time voice assistant built with Pipecat, WebRTC, Whisper, LLaMA and ElevenLabs.",
    date: "2026-09-01",
    project: "aria",
    tags: ["Voice AI", "Pipecat", "WebRTC", "LLMs"],
  },
];

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
