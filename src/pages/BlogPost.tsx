import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { marked } from "marked";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import NotFound from "./NotFound";
import { formatDate, posts } from "../data/blog";
import { PROJECT_COLOR } from "../data/colors";
import { profile } from "../data/resume";

// Each post body is its own chunk, fetched only when that post is opened
const bodies = import.meta.glob("../content/blog/*.md", { query: "?raw", import: "default" }) as Record<
  string,
  () => Promise<string>
>;

function setMeta(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

export default function BlogPost() {
  const { slug = "" } = useParams();
  const index = posts.findIndex((p) => p.slug === slug);
  const post = posts[index];
  const [md, setMd] = useState<string | null>(null);

  useEffect(() => {
    if (!post) return;
    setMd(null);
    document.title = `${post.title} | Pavan Kumar`;
    setMeta("description", post.description);
    bodies[`../content/blog/${post.slug}.md`]?.().then(setMd);

    // Article structured data for search engines
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      author: { "@type": "Person", name: profile.name, url: profile.site },
      mainEntityOfPage: `${profile.site}/blog/${post.slug}`,
    });
    document.head.appendChild(ld);
    return () => ld.remove();
  }, [post]);

  const html = useMemo(() => (md ? (marked.parse(md, { async: false }) as string) : ""), [md]);
  const words = md ? md.split(/\s+/).filter(Boolean).length : 0;

  if (!post) return <NotFound />;
  const next = posts[(index + 1) % posts.length];
  const color = PROJECT_COLOR[post.project];

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main" className="w-full overflow-x-clip">
        <header className="relative isolate overflow-hidden">
          <FieldBackdrop palette={PALETTES.about} seed={2.6} />
          <div className="mx-auto max-w-[48rem] px-4 pb-16 pt-36 sm:px-6 sm:pt-44">
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-[14px] text-mut hover:text-fg">
              <ArrowLeft size={14} aria-hidden /> All articles
            </Link>
            <span aria-hidden className="mt-8 block h-1 w-12 rounded-full" style={{ background: color }} />
            <h1 className="mt-6 text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-6 text-[15px] text-mut">
              {profile.name}, <time dateTime={post.date}>{formatDate(post.date)}</time>
              {words > 0 && <span className="text-dim">. {Math.max(1, Math.round(words / 230))} minute read</span>}
            </p>
          </div>
        </header>

        <article className="mx-auto max-w-[48rem] px-4 pb-24 sm:px-6">
          {md === null ? (
            <div className="space-y-4" aria-label="Loading article">
              {[92, 100, 86, 97, 70].map((w, i) => (
                <div key={i} className="h-4 animate-pulse rounded bg-panel-light" style={{ width: `${w}%` }} />
              ))}
            </div>
          ) : (
            <div className="prose-blog" style={{ "--post-color": color } as React.CSSProperties} dangerouslySetInnerHTML={{ __html: html }} />
          )}

          <Link
            to={`/blog/${next.slug}`}
            className="group mt-20 block rounded-[1.25rem] border border-line p-7 transition-colors hover:border-mut"
          >
            <p className="text-[14px] text-dim">Next article</p>
            <p className="mt-2 text-xl font-semibold text-fg">{next.title}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg">
              Read it <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </article>
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
