import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router";
import { AppShell, PAGE_TITLES } from "./App";
import { posts } from "./data/blog";

const DESCRIPTIONS: Record<string, string> = {
  "/": "Pavan Kumar builds AI systems that replace manual work: lead agents, document pipelines, voice assistants and content engines running in production.",
  "/about": "How Pavan Kumar went from trainee to Business Analyst in three months, and how he builds AI automation that businesses rely on.",
  "/projects": "Case studies: a voice AI assistant, an AI lead agent handling 100+ emails a day, an LHDN e-Invoice pipeline and an SEO content engine.",
  "/contact": "Tell Pavan Kumar what your team still does by hand. Email, phone, or ask Alfred, his AI assistant, for an instant answer.",
  "/blog": "Long-form articles on building AI agents, document pipelines, voice assistants and content engines that do real work.",
};

/** Every URL to prerender, with its title and description. */
export const routes = [
  ...Object.keys(DESCRIPTIONS).map((path) => ({ path, title: PAGE_TITLES[path], description: DESCRIPTIONS[path] })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}`, title: `${p.title} | Pavan Kumar`, description: p.description })),
];

export async function render(url: string) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>,
  );
  return await new Response(prelude).text();
}
