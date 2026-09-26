export const profile = {
  name: "Pavan Kumar",
  role: "Business Analyst",
  tagline: "I automate what companies do by hand.",
  summary:
    "Business Analyst who builds enterprise AI automation: real-time voice assistants, LLM agents and document pipelines that replace manual workflows in production. Python, SQL, and a lot of systems that quietly do the work of whole teams.",
  location: "Bengaluru, India",
  email: "pavan.aidev@gmail.com",
  phone: "+91-8050737339",
  github: "https://github.com/UPavankumar",
  linkedin: "https://linkedin.com/in/u-pavankumar",
  site: "https://portfolio-u-pavan-kumar.web.app",
};

export const stats = [
  { value: 2000, suffix: "+", label: "financial documents processed / month" },
  { value: 100, suffix: "K+", label: "records through data pipelines" },
  { value: 30, suffix: " days", label: "to first qualified inbound leads" },
  { value: 4, suffix: "", label: "production AI systems shipped" },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  stack: string[];
  problem: string;
  build: string;
  outcome: string;
  pipeline: string[];
};

export const projects: Project[] = [
  {
    id: "aria",
    index: "01",
    title: "Aria: Real-Time Voice AI Assistant",
    stack: ["Python", "Pipecat", "WebRTC", "Groq Whisper", "LLaMA 3.1", "ElevenLabs"],
    problem: "Natural phone-style conversation with an AI needs sub-second latency. Most stacks feel like walkie-talkies.",
    build:
      "Low-latency voice loop on Pipecat + WebRTC with Groq Whisper for speech recognition and LLaMA 3.1 for reasoning. Intelligent interruption handling, dynamic knowledge-base lookup, domain-tuned recognition and failover when providers degrade.",
    outcome: "Real-time conversations that survive interruptions and provider outages.",
    pipeline: ["Caller speaks", "Whisper transcribes", "LLaMA 3.1 decides", "ElevenLabs replies"],
  },
  {
    id: "sales-agent",
    index: "02",
    title: "AI Lead Generation & Sales Agent",
    stack: ["Python", "Microsoft Graph API", "Groq LLaMA", "PostgreSQL", "Odoo CRM"],
    problem: "Inbound leads sat in a shared inbox; categorizing, assigning, researching and replying took hours of manual work.",
    build:
      "Agent that ingests inbound email via Microsoft Graph, categorizes each message, researches the company, generates a personalized reply and creates the Outlook draft. Leads are assigned round-robin by region and seniority level, stored in PostgreSQL and synced to Odoo, with responses tracked.",
    outcome: "100+ inbound emails a day categorized, assigned and answered in draft, with Odoo always in sync.",
    pipeline: ["Email arrives", "Categorized", "Company researched", "Reply drafted in Outlook", "Assigned by region and seniority", "Synced to Odoo"],
  },
  {
    id: "einvoice",
    index: "03",
    title: "Multi-Tenant e-Invoice Pipeline",
    stack: ["Python", "Microsoft Graph API", "OAuth 2.0", "REST APIs"],
    problem: "Invoices, credit and debit notes across multiple business tenants, all requiring Malaysian LHDN e-Invoice compliance.",
    build:
      "Enterprise ETL platform: automated PDF/Excel extraction, JSON transformation, schema validation and regulatory submission, isolated per tenant, authenticated via OAuth 2.0.",
    outcome: "2,000+ financial documents a month, extracted, validated and submitted automatically.",
    pipeline: ["PDF or Excel in", "Fields extracted", "Schema validated", "JSON transformed", "Filed with LHDN"],
  },
  {
    id: "content",
    index: "04",
    title: "AI Content & SEO Automation Platform",
    stack: ["Python", "Google Workspace APIs", "python-docx", "Prompt Engineering"],
    problem: "Enterprise content operations: generation is easy, ranking content with consistent quality and publishing discipline is not.",
    build:
      "Researches a given or trending topic, runs keyword research, and writes to EEAT standards through prompt-engineered generation gated by deterministic validation, then assembles, publishes and tracks everything automatically. Runs on an enterprise website I built that scores 100 for performance.",
    outcome: "Qualified inbound leads within 30 days and first-page Google rankings for commercial keywords within 2 months.",
    pipeline: ["Topic and keyword research", "EEAT brief", "Draft generated", "Quality gate", "Assembled and published", "Tracked"],
  },
];

export const employment = [
  {
    company: "Spire Technologies",
    role: "Data Analyst Consultant",
    type: "Internship",
    place: "Bengaluru",
    period: "Sep 2024 - Jan 2025",
    points: [
      "Python and SQL pipelines processing 100K+ records with improved data quality.",
      "Power BI recruitment analytics, cutting reporting turnaround by 15%.",
      "Optimized MongoDB workflows with Python and AWS.",
    ],
  },
  {
    company: "Envision Beyond",
    role: "Business Analyst Trainee",
    type: "Internship",
    place: "Bengaluru",
    period: "Jul 2025 - Oct 2025",
    points: [
      "Wrote the first ETL scripts for the team: data extraction, clean-up and scheduled refreshes.",
      "Automated recurring reporting and manual data-entry tasks with Python.",
      "Built the early dashboards that became the reporting layer for the AI automation work.",
      "Promoted straight to Business Analyst at the end of the term, skipping a level.",
    ],
  },
  {
    company: "Envision Beyond",
    role: "Business Analyst",
    type: "Full-time",
    place: "Bengaluru · Hybrid",
    period: "Oct 2025 - Present",
    points: [
      "Built enterprise AI applications across invoice processing, sales automation and customer support.",
      "Led the multi-tenant e-Invoicing platform processing 2,000+ documents/month.",
      "Built ETL pipelines that pull PDF and Excel attachments from mailboxes, transform them to validated JSON and load them into PostgreSQL.",
      "Automated ticket extraction and inbound lead routing with N8n, and migrated legacy UiPath workflows to IBM RPA.",
      "Engineered Microsoft Graph + PostgreSQL + Odoo CRM automation for email ingestion, leads and customer sync.",
      "Built the company's enterprise website (100 performance score) and owned SEO & content strategy: qualified inbound leads in 30 days, first-page rankings in 2 months.",
      "Built an email lead agent handling 100+ inbound emails a day: categorization, round-robin assignment by region and seniority, PostgreSQL synced to Odoo.",
      "Shipped SQL-backed Power BI dashboards for operational KPIs.",
    ],
  },
];

export const education = {
  school: "MVJ College of Engineering, Bengaluru",
  degree: "B.E. Computer Science (Data Science)",
  period: "2020 - 2024",
  detail: "CGPA 7.73",
};

export const skills = [
  { group: "Languages", items: ["Python", "SQL"] },
  {
    group: "AI",
    items: ["LLMs", "AI Agents", "Prompt Engineering", "RAG", "Voice AI", "Groq LLaMA", "Whisper"],
  },
  {
    group: "Frameworks",
    items: ["Pipecat", "Streamlit", "Pandas", "NumPy", "OpenPyXL", "python-docx"],
  },
  {
    group: "Enterprise APIs",
    items: ["Microsoft Graph", "Google Drive", "Google Sheets", "REST", "OAuth 2.0"],
  },
  {
    group: "Cloud & Data",
    items: ["PostgreSQL", "MongoDB", "AWS EC2/S3", "Odoo CRM", "ETL Pipelines"],
  },
  { group: "Visualization", items: ["Power BI", "Tableau", "Git"] },
];

export const certifications = [
  "Google Data Analytics (Coursera)",
  "HackerRank: Python & Problem Solving",
];
