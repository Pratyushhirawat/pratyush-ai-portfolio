import { useEffect, useState } from "react";
import { ThemeProvider } from "./hooks/useTheme";
import CursorGlow from "./components/CursorGlow";
import LoadingScreen from "./components/LoadingScreen";
import ScrollBar from "./components/ScrollBar";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Products from "./components/Products";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Services from "./components/Services";
import Contact from "./components/Contact";
import CaseStudy from "./components/CaseStudy";
import Footer from "./components/Footer";

// har navbar link ka apna page
const home = (
  <>
    <Hero />
    <Achievements />
    <Services />
  </>
);

const projectsPage = (
  <>
    <Projects />
    <Skills />
  </>
);

const experiencePage = (
  <>
    <Experience />
    <Certifications />
  </>
);

const pages: Record<string, React.ReactNode> = {
  "/case-snapclass": <CaseStudy id="snapclass" />,
  "/case-ai-gym-coach": <CaseStudy id="ai-gym-coach" />,
  "/case-interviewai": <CaseStudy id="interviewai" />,
  "/case-cloudcraft": <CaseStudy id="cloudcraft" />,
  "/case-syntaxAI": <CaseStudy id="syntaxAI" />,
  "/about": (
    <>
      <About />
      <Experience />
    </>
  ),
  "/projects": projectsPage,
  "/skills": projectsPage,
  "/products": <Products />,
  "/experience": experiencePage,
  "/education": experiencePage,
  "/services": home,
  "/contact": <Contact />,
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(window.location.pathname);

  useEffect(() => {
    const go = (path: string) => {
      window.history.pushState(null, "", path);
      setPage(path);
    };

    // "#about" wale links ko "/about" bana deta hai
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const link = (e.target as Element).closest("a");
      const href = link?.getAttribute("href");
      if (!href?.startsWith("#")) return;
      e.preventDefault();
      go(href === "#top" ? "/" : `/${href.slice(1)}`);
    };

    // back / forward button, aur purane "/#about" wale links
    const onPop = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const path = hash === "top" ? "/" : `/${hash}`;
        window.history.replaceState(null, "", path);
      }
      setPage(window.location.pathname);
    };
    onPop();

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // naya page hamesha upar se khule
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  return (
    <ThemeProvider>
      <CursorGlow />
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      {!loading && (
        <>
          <ScrollProgress />
          <ScrollBar />
          <Navbar />
          <main key={page} className="relative min-h-screen">
            {pages[page] ?? home}
          </main>
          <Footer />
        </>
      )}
    </ThemeProvider>
  );
}