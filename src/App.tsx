import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Preloader from "./components/Preloader";
import PageTransitionLoader from "./components/PageTransitionLoader";
import CustomCursor from "./components/CustomCursor";
import AskPortfolio from "./components/AskPortfolio";
import { recordPageVisit } from "./lib/tracker";

// Home ships in the main bundle; the other pages load on demand
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));

export const PAGE_TITLES: Record<string, string> = {
  "/": "Pavan Kumar, Business Analyst and AI automation",
  "/about": "About | Pavan Kumar",
  "/projects": "Work | Pavan Kumar",
  "/contact": "Contact | Pavan Kumar",
  "/blog": "Blog | Pavan Kumar",
};

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    recordPageVisit(pathname);
    const route = pathname.replace(/\/+$/, "") || "/";
    if (!route.startsWith("/blog/")) document.title = PAGE_TITLES[route] || "Page not found | Pavan Kumar";

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } else {
      // Allow slight delay for page DOM mounting
      const elementId = hash.replace("#", "");
      const scrollToHashElement = () => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      };

      const timer = setTimeout(scrollToHashElement, 100);
      return () => clearTimeout(timer);
    }
  }, [pathname, hash]);

  return null;
}

/** Everything inside the router, so the browser and the prerender step share it. */
export function AppShell() {
  useEffect(() => {
    let originalTitle = document.title;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.title = "Come back! 🥺";
      } else {
        document.title = PAGE_TITLES[window.location.pathname] || originalTitle;
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      <CustomCursor />
      <Preloader />
      <PageTransitionLoader />
      <AskPortfolio />
      <Suspense fallback={<div className="min-h-[100dvh] bg-ink" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

