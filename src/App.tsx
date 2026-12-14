
import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SelectedWork } from "./components/SelectedWork";
import { AboutSection } from "./components/AboutSection";
import { SkillsSection } from "./components/SkillsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { WhyMeSection } from "./components/WhyMeSection";
import { ContactSection } from "./components/ContactSection";
import { ResumeView } from "./components/ResumeView";
import { ProjectDetail } from "./components/ProjectDetail";
import { ContextualCursor } from "./components/ContextualCursor";
import { PROJECTS } from "./data/portfolio";

type AppRoute =
  | { kind: "home" }
  | { kind: "resume" }
  | { kind: "project"; slug: string };

function parseRouteFromHash(): AppRoute {
  if (typeof window === "undefined") return { kind: "home" };

  const hash = window.location.hash;

  if (/^#\/resume\/?$/i.test(hash)) {
    return { kind: "resume" };
  }

  const match = hash.match(/^#\/work\/([a-z0-9-]+)$/i);

  if (match) {
    return { kind: "project", slug: match[1] };
  }

  return { kind: "home" };
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromHash());

  useEffect(() => {
    const onHashChange = () => setRoute(parseRouteFromHash());

    window.addEventListener("hashchange", onHashChange);

    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    console.log(
      "%c✦ Hello! Built by Yuktha Kiran V.",
      "color: #0D47A1; font-weight: 700; font-size: 14px;"
    );
  }, []);

  const activeProject =
    route.kind === "project"
      ? PROJECTS.find((project) => project.slug === route.slug) ?? null
      : null;

  const openProject = (slug: string) => {
    window.location.hash = `#/work/${slug}`;
    setRoute({ kind: "project", slug });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openResume = () => {
    window.location.hash = "#/resume";
    setRoute({ kind: "resume" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    if (route.kind !== "home") {
      window.location.hash = "";
      setRoute({ kind: "home" });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToSection = (sectionId: string) => {
    const scrollTarget = () => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    if (route.kind !== "home") {
      window.location.hash = "";
      setRoute({ kind: "home" });
      window.setTimeout(scrollTarget, 80);
    } else {
      scrollTarget();
    }
  };

  const routeKey =
    route.kind === "project"
      ? `project:${route.slug}`
      : route.kind === "resume"
        ? "resume"
        : "home";

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <ContextualCursor key={routeKey} />

      <Navbar
        onNavigateSection={navigateToSection}
        onGoHome={goHome}
        onOpenResume={openResume}
      />

      <main id="main-content">
        {route.kind === "resume" ? (
          <ResumeView
            onBack={goHome}
            onSelectProject={openProject}
          />
        ) : activeProject ? (
          <ProjectDetail
            project={activeProject}
            onBack={() => navigateToSection("work")}
            onSelectProject={openProject}
          />
        ) : (
          <>
            <Hero
              onExploreWork={() => navigateToSection("work")}
              onContactClick={() => navigateToSection("contact")}
              onOpenResume={openResume}
            />

            <ExperienceSection />

            <SelectedWork onSelectProject={openProject} />

            <AboutSection />

            <SkillsSection />

            <AchievementsSection />

            <WhyMeSection
              onContactClick={() => navigateToSection("contact")}
            />
          </>
        )}
      </main>

      <ContactSection onOpenResume={openResume} />
    </>
  );
}

export default App;
