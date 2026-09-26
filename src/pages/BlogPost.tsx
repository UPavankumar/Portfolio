import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, ChatCircleDots } from "@phosphor-icons/react";
import { Marked } from "marked";
import Nav from "../components/Nav";
import SiteFooter from "../components/SiteFooter";
import FieldBackdrop, { PALETTES } from "../components/FieldBackdrop";
import ShareBar from "../components/ShareBar";
import NotFound from "./NotFound";
import { formatDate, posts } from "../data/blog";
import { PROJECT_COLOR } from "../data/colors";
import { profile } from "../data/resume";
import { openAlfred } from "../lib/alfred";

// Post bodies are bundled with this (lazy) page so the article renders in the
// prerendered HTML as well as in the browser.
const bodies = import.meta.glob("../content/blog/*.md", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

const decode = (s: string) =>
  s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Markdown to HTML with ids on every h2, plus the list of those headings for the table of contents. */
function renderArticle(md: string) {
  const toc: { id: string; text: string }[] = [];
  const m = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text);
        if (depth === 2) toc.push({ id, text: decode(text.replace(/<[^>]+>/g, "")) });
        return `<h${depth} id="${id}">${text}</h${depth}>`;
      },
    },
  });
  return { html: m.parse(md, { async: false }) as string, toc };
}

function setMeta(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

/** Scroll progress through the article (0 to 1), rAF-throttled. */
function useReadingProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(total <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / total)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return p;
}

/** Id of the h2 currently being read. */
function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    if (!ids.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export default function BlogPost() {
  const { slug = "" } = useParams();
  const index = posts.findIndex((p) => p.slug === slug);
  const post = posts[index];
  const md = post ? bodies[`../content/blog/${post.slug}.md`] ?? "" : "";
  const { html, toc } = useMemo(() => renderArticle(md), [md]);
  const ids = useMemo(() => toc.map((t) => t.id), [toc]);
  const articleRef = useRef<HTMLElement>(null);
  const progress = useReadingProgress(articleRef);
  const active = useActiveHeading(ids);

  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} | Pavan Kumar`;
    setMeta("description", post.description);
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

  if (!post) return <NotFound />;
  const next = posts[(index + 1) % posts.length];
  const color = PROJECT_COLOR[post.project];
  const url = `${profile.site}/blog/${post.slug}`;
  const minutes = Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 230));

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[10000] h-[3px] origin-left"
        style={{ background: color, transform: `scaleX(${progress})` }}
      />
      <Nav />
      <main id="main" className="w-full overflow-x-clip">
        <header className="relative isolate overflow-hidden">
          <FieldBackdrop palette={PALETTES.about} seed={2.6} />
          <div className="mx-auto max-w-[76rem] px-4 pb-14 pt-36 sm:px-6 sm:pt-44 md:px-10">
            <div className="max-w-[48rem] lg:ml-[17rem]">
              <Link to="/blog" className="inline-flex items-center gap-1.5 text-[14px] text-mut hover:text-fg">
                <ArrowLeft size={14} aria-hidden /> All articles
              </Link>
              <span aria-hidden className="mt-8 block h-1 w-12 rounded-full" style={{ background: color }} />
              <h1 className="mt-6 text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-6 text-[15px] text-mut">
                {profile.name}, <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="text-dim">. {minutes} minute read</span>
              </p>
              <div className="mt-7">
                <ShareBar title={post.title} url={url} />
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-[76rem] grid-cols-1 gap-16 px-4 pb-24 sm:px-6 md:px-10 lg:grid-cols-[14rem_minmax(0,48rem)]">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="text-[13px] font-medium text-fg">On this page</p>
              <ol className="mt-4 space-y-1 border-l border-line">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className={`-ml-px block border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors duration-200 ${
                        active === t.id ? "text-fg" : "border-transparent text-dim hover:text-mut"
                      }`}
                      style={active === t.id ? { borderColor: color } : undefined}
                    >
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article ref={articleRef}>
            <div className="prose-blog" style={{ "--post-color": color } as React.CSSProperties} dangerouslySetInnerHTML={{ __html: html }} />

            <div className="mt-16 rounded-[1.25rem] border border-line bg-panel p-7 sm:p-8">
              <p className="text-xl font-semibold text-fg">Found this useful?</p>
              <p className="mt-2 text-[16px] leading-relaxed text-mut">
                Share it with someone who is still doing this work by hand, or ask Alfred how it could apply to your team.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ShareBar title={post.title} url={url} />
                <button
                  type="button"
                  onClick={() => openAlfred(`I just read "${post.title}". How could something like this work for my team?`)}
                  className="flex h-10 items-center gap-2 rounded-full bg-acc px-4 text-[14px] font-semibold text-ink transition-[background-color,transform] duration-150 hover:bg-fg active:scale-95"
                >
                  <ChatCircleDots size={16} weight="fill" aria-hidden /> Ask Alfred about this
                </button>
              </div>
            </div>

            <Link
              to={`/blog/${next.slug}`}
              className="group mt-6 block rounded-[1.25rem] border border-line p-7 transition-colors hover:border-mut"
            >
              <p className="text-[14px] text-dim">Next article</p>
              <p className="mt-2 text-xl font-semibold text-fg">{next.title}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg">
                Read it <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </article>
        </div>
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
