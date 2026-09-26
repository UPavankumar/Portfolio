import type { QA } from "../components/Faq";

export const HOME_FAQ: QA[] = [
  {
    q: "What does an AI automation engineer actually do?",
    a: "I find work that people do by hand, over and over, and build systems that do it instead. In practice that means pipelines that ingest data from email, documents and APIs, AI steps that read, categorize and draft, deterministic checks that catch errors, and integrations that deliver the result into the tools a team already uses, such as Outlook, Odoo, PostgreSQL or Google Workspace.",
  },
  {
    q: "Is this just connecting a chatbot to an LLM?",
    a: "No. The language model is one component. The value is in everything around it: ingesting real data, categorizing it, validating it, routing it to the right person or system, keeping records, and handling failures. My lead agent, for example, categorizes 100+ inbound emails a day, researches each sender, drafts replies and assigns leads round-robin by region and seniority, with PostgreSQL synced to Odoo.",
  },
  {
    q: "What kinds of businesses benefit most?",
    a: "Any business with repetitive, rules-heavy work that flows through email, documents or spreadsheets: finance teams handling invoices, sales teams handling inbound enquiries, operations teams moving data between systems, and marketing teams that need steady, high-quality content. The best candidates are processes that are frequent, well understood and currently done by people copying information from one place to another.",
  },
  {
    q: "How do you keep AI output accurate?",
    a: "Every AI step is wrapped in deterministic checks: required fields, formats, schema validation, reconciliation of totals and rules about what may never be claimed. Anything that fails is flagged with a specific reason for a person to review. Where a mistake would be costly, the system drafts and a person approves.",
  },
  {
    q: "Are you open to new roles?",
    a: "Yes. I am looking for roles where automation is the job: AI engineer, machine learning engineer, data scientist or BI developer, remote, hybrid or on-site. I am based in Bengaluru and flexible about relocating within India. Alfred, my assistant on this site, can answer detailed questions about my experience right away.",
  },
  {
    q: "What results have your systems produced?",
    a: "In production today: an e-Invoicing platform processing more than 2,000 financial documents a month, a lead agent handling more than 100 inbound emails a day, data pipelines that have moved more than 100,000 records, an enterprise website scoring 100 for performance, and a content engine that brought qualified inbound leads within 30 days and first-page Google rankings within two months.",
  },
  {
    q: "Do you only build for large enterprises?",
    a: "No. The same principles work for a small team with one painful inbox and for a company with several business units. What matters is that the work is frequent and repetitive enough to be worth automating.",
  },
  {
    q: "How do I start a conversation?",
    a: "Ask Alfred any question from the top of this page for an instant answer, email me directly, or use the contact form. A short description of the process you want to automate, or the role you are hiring for, is the best place to start.",
  },
];

export const ABOUT_FAQ: QA[] = [
  {
    q: "What roles are you looking for?",
    a: "Roles that combine data and automation: AI engineer, AI/ML engineer, machine learning engineer, data scientist or business intelligence developer. I am most useful where there is real operational work to automate and real data to build on.",
  },
  {
    q: "Where are you based, and do you work remotely?",
    a: "I am based in Bengaluru, India. I am open to remote, hybrid or on-site work and fully flexible about relocating within India, without needing relocation assistance.",
  },
  {
    q: "What is your core technical stack?",
    a: "Python and SQL every day. For AI: LLMs including Groq-hosted LLaMA, Whisper, prompt engineering, RAG and Pipecat for voice. For integration: Microsoft Graph, Google Workspace APIs, REST and OAuth 2.0. For data: PostgreSQL, MongoDB, MySQL, AWS EC2 and S3, and Odoo CRM. For automation: N8n, IBM RPA and UiPath. For reporting: Power BI and Tableau.",
  },
  {
    q: "How quickly have you grown in your career?",
    a: "I joined Envision Beyond as a Business Analyst Trainee in July 2025, wrote the team's first ETL scripts, and was promoted straight to Business Analyst in October 2025, skipping a level. Since then I have led the e-Invoicing platform, built the lead agent and the enterprise website with its content engine.",
  },
  {
    q: "Do you only build, or do you also work with the business side?",
    a: "Both. My title is Business Analyst, and that is deliberate: most of my work starts by understanding how a process really runs and what it costs, then building the system that replaces it and measuring the result. I also owned SEO and content strategy, which is as much a business role as a technical one.",
  },
  {
    q: "What kind of team do you work best in?",
    a: "Teams where the people who own a process and the people who build systems talk to each other directly. I do my best work when I can sit with the users of a workflow, understand what really slows them down, and then ship something small that removes it, measure the result and keep improving.",
  },
  {
    q: "What are you learning next?",
    a: "I am going deeper into multi-agent systems, where several specialised agents cooperate on one workflow, and into evaluation: measuring the quality of AI output systematically instead of by impression. Both follow from the same goal of making AI systems that can be trusted with real work at volume.",
  },
  {
    q: "How do you approach a process you have never seen before?",
    a: "By watching it run. I ask the people who do the work to walk me through real examples, including the awkward ones, and I write down every input, check and output. Unknown domains, such as Malaysian e-Invoicing rules, become manageable once the actual steps and rules are written down and the official guidance is at hand.",
  },
  {
    q: "What is the difference between your work and prompt engineering?",
    a: "Prompt engineering is one skill inside it. Writing a good prompt makes a single model call better. Building a system means deciding what data goes in, how it is cleaned and categorized, what the model is allowed to do, how its output is checked, where it is stored, who is notified and what happens when something fails. Most of my time goes into that second part.",
  },
  {
    q: "What certifications do you hold?",
    a: "Google Data Analytics and Google Project Management from Coursera, Smart Contracts from SUNY, and HackerRank certifications in Python and Problem Solving. Day to day, the more relevant evidence is the systems running in production described on the Work page.",
  },
  {
    q: "Why do you describe yourself as a Business Analyst rather than an engineer?",
    a: "Because that is my title, and because it honestly describes how I work. I start from the business problem, measure what a process costs, and judge success by business results. The engineering is how I get there. In practice my work covers analysis, data engineering, AI and integration, which is why I am looking for roles such as AI engineer or ML engineer next.",
  },
  {
    q: "Can I see your code?",
    a: "Most of my production work belongs to employers and clients, so it is not public. My GitHub has personal projects, and I am happy to walk through architecture, design decisions and trade-offs in an interview or call. The articles on this site go into how the main systems are built.",
  },
];

export const CONTACT_FAQ: QA[] = [
  {
    q: "What happens after I send a message?",
    a: "I read every message myself and reply to the email address you give. If you are describing a process to automate, my reply will usually include a few questions about how the work runs today, so that any next step is based on your real situation rather than assumptions. If you are hiring, I will reply about the role and share anything else you need, such as my résumé.",
  },
  {
    q: "What should I include in my message?",
    a: "The more concrete, the better. Describe the work that is currently done by hand: where the data comes from (email, PDFs, spreadsheets, forms, a CRM), roughly how much of it there is per day or week, who handles it, what they check, and where the result needs to end up. If something frequently goes wrong, mention that too. You do not need technical detail; a plain description of the process is exactly what I need.",
  },
  {
    q: "What kinds of projects do you take on?",
    a: "Projects where AI and automation replace repetitive work: document pipelines that extract and validate data from PDFs and spreadsheets, AI agents that ingest, categorize and route email and leads into a CRM, real-time voice assistants, fast websites and content engines that research, write and publish to a high standard, and dashboards that turn operational data into decisions.",
  },
  {
    q: "Do you work with businesses outside India?",
    a: "Yes. My e-Invoicing platform, for example, handles Malaysian LHDN e-Invoice compliance for multiple business tenants. Most of this work runs on cloud services and APIs, so location matters less than a clear understanding of the process and access to the right systems.",
  },
  {
    q: "Which systems can you integrate with?",
    a: "I have built integrations with Microsoft 365 through the Microsoft Graph API (Outlook mailboxes and drafts), Google Workspace (Drive and Sheets), Odoo CRM, PostgreSQL, MongoDB and MySQL, AWS, REST APIs secured with OAuth 2.0, and automation tools such as N8n, IBM RPA and UiPath. If your system has an API, it can usually be part of the pipeline.",
  },
  {
    q: "How do you handle sensitive data?",
    a: "Carefully and with the minimum access needed. Integrations use OAuth 2.0 with permissions scoped to what the system actually requires, credentials are stored and used per tenant, multi-tenant systems keep every tenant's data isolated, and every automated action leaves an audit trail. Where accuracy matters most, a person approves the output before anything leaves the building.",
  },
  {
    q: "Will AI replace my team?",
    a: "That is not how I build. The systems take over the repetitive parts, such as copying fields, sorting emails and drafting first versions, so that people spend their time on decisions, relationships and exceptions. In practice, teams keep ownership of the outcome and lose the part of the job nobody enjoyed.",
  },
  {
    q: "How long does a project take?",
    a: "It depends entirely on the process and the systems involved, so I would rather not guess before understanding yours. What I can say is how I work: start with one well-defined flow, put it into production, measure it, then expand. That means you see a working result early instead of waiting for a large system to be finished.",
  },
  {
    q: "I am a recruiter. What is the fastest way to evaluate you?",
    a: "Ask Alfred, my assistant on this site, any question about my experience and you will get an answer immediately. For more depth, read the case studies on the Work page and the articles on the Blog, then email me or use the form with the role details. My résumé is available as a PDF from the About page and the site navigation.",
  },
  {
    q: "Do you only work on large projects?",
    a: "No. Some of the most valuable automation is small: one report that someone rebuilds every week, one inbox that someone sorts every morning, one spreadsheet that someone re-types into another system. If a task is frequent and repetitive, it is worth a conversation, whatever its size.",
  },
  {
    q: "Can you improve a system we already have?",
    a: "Often, yes. I have migrated legacy UiPath workflows to IBM RPA and extended existing systems with new pipelines. If you already have an automation that is fragile, slow or hard to maintain, describe how it works today and where it breaks, and I can suggest what to keep and what to change.",
  },
  {
    q: "Do you build websites as well as AI systems?",
    a: "Yes. I built an enterprise website that scores 100 for performance and ranks well on Google, with a content engine running on it that researches topics and keywords and writes to EEAT standards. A fast, well-structured site is often the foundation that makes content and inbound leads work.",
  },
  {
    q: "What if I am not sure automation is the right answer?",
    a: "Describe the problem anyway. Sometimes the right answer is a better process, a simple script or a change in an existing tool rather than an AI system, and I will say so. Understanding the work comes before choosing the technology.",
  },
  {
    q: "Do you sign NDAs?",
    a: "If your process involves confidential information, we can agree on confidentiality before you share details. For a first message, a general description of the work without sensitive data is usually enough to judge whether I can help.",
  },
  {
    q: "What do you need from us to get started?",
    a: "A person who knows the process well and can answer questions, a few real examples of the input (with sensitive details removed if needed), and, when we reach the build stage, access to the systems involved with permissions limited to what the automation actually needs.",
  },
  {
    q: "How will I know the system is working?",
    a: "We agree on the measures before building: for example documents processed without manual touches, time from enquiry to reply, error or rejection rates, or hours saved per week. Every system I build records what it does, so those numbers come from real data rather than impressions.",
  },
  {
    q: "What happens when something goes wrong?",
    a: "Failures are designed for from the start. Temporary problems are retried automatically, data problems are flagged with a specific reason for a person to fix, and every action is logged so the cause can be traced. The aim is that nothing fails silently and nothing important is lost.",
  },
  {
    q: "Can you work with our existing tools rather than replacing them?",
    a: "Yes, and that is usually the better approach. My systems are built to fit around the tools a team already uses: they read from existing mailboxes, write into the CRM or database you already have, and put drafts where people already look, such as Outlook. People keep their habits; the repetitive work disappears behind them.",
  },
  {
    q: "What language do you communicate in?",
    a: "English for all written and technical communication. I am based in Bengaluru and comfortable working with teams and clients across time zones by email, chat and video calls.",
  },
  {
    q: "Can you help with a website or SEO only, without AI?",
    a: "Yes. I built an enterprise website that scores 100 for performance and ranks well, and I owned SEO and content strategy that produced qualified leads within 30 days and first-page rankings within two months. If your need is speed, structure and search visibility, that is a project on its own.",
  },
  {
    q: "What is the best first message to send?",
    a: "Three sentences are enough: what the work is, roughly how much of it there is, and what you would like to be different. For example: we receive about fifty supplier invoices a week as PDFs, two people type them into our accounting system, and we would like that to happen automatically with fewer errors.",
  },
  {
    q: "Do you offer ongoing support after a system is live?",
    a: "Systems in production need care: providers change their APIs, document layouts change, and new edge cases appear. I build for this with logs, clear configuration and alerts on failures, and I am happy to discuss how ongoing improvements and support would work for your situation.",
  },
  {
    q: "Can you explain the system to our non-technical team?",
    a: "Yes, and I think it is part of the job. The people who own a process should understand what the system does, where they still make the decisions and what to do when something is flagged. I explain in plain language, show real examples, and keep the review screens simple enough that nobody needs training to use them.",
  },
  {
    q: "Is there anything you will not build?",
    a: "I will not build systems designed to mislead people, to send unsolicited bulk messages, or to take consequential actions without appropriate human oversight. I also say so when AI is the wrong tool and a simpler solution would serve you better.",
  },
  {
    q: "Can you automate work that happens on WhatsApp, forms or calls, not just email?",
    a: "The same pipeline pattern applies to any channel with a way to get the data out: web forms, APIs, CRM records, phone calls through a voice assistant, and messaging platforms that offer an API. Describe where your information arrives and I will tell you what is realistic.",
  },
  {
    q: "Where can I read more before getting in touch?",
    a: "The Work page covers each system in depth, including the hard parts and the decisions behind them. The Blog has long-form articles on voice AI, e-Invoicing automation, lead agents and content engines. The About page tells the story of how I got here.",
  },
  {
    q: "Can I just talk to someone right now?",
    a: "Alfred is available at any time from the button in the corner of every page. He knows my projects, stack and availability and will answer straight away. For anything he cannot answer, he will point you to me.",
  },
];
