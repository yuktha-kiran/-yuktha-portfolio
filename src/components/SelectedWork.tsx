import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";
import type { ProjectItem } from "../types/portfolio";
import { ProjectMockup } from "./ProjectMockup";
import "./SelectedWork.css";

interface SelectedWorkProps {
  onSelectProject: (slug: string) => void;
}

type WorkFilter = "all" | "product" | "creative" | "engineering";

function matchesFilter(project: ProjectItem, filter: WorkFilter): boolean {
  if (filter === "all") return true;
  const cat = project.category.toLowerCase();
  if (filter === "product") return cat.includes("product") || cat.includes("ui/ux");
  if (filter === "creative")
    return cat.includes("creative") || cat.includes("data") || cat.includes("experiments");
  return (
    cat.includes("full-stack") ||
    cat.includes("security") ||
    cat.includes("engineering")
  );
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [filter, setFilter] = useState<WorkFilter>("all");

  const visibleProjects = PROJECTS.filter((p) => matchesFilter(p, filter));

  const getCardClass = (project: ProjectItem, index: number): string => {
    const base = `project-card ${
      project.accent === "orange" ? "project-card--orange" : ""
    }`;

    if (filter !== "all") {
      return index === 0 ? `${base} project-card--featured` : base;
    }

    if (project.layout === "featured") return `${base} project-card--featured`;
    if (project.layout === "tall") return `${base} project-card--tall`;
    if (project.id === "desktoprealm") return `${base} project-card--narrow`;
    return base;
  };

  return (
    <section
      ref={ref}
      id="work"
      data-section-id="SEC.01 // WORK"
      className={`section-block reveal ${isVisible ? "is-visible" : ""}`}
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <span className="mono-label">01 // Selected Work</span>
            <h2 id="work-heading" className="section-title">
              Curated systems, <em>interfaces</em> &amp; prototypes.
            </h2>
            <p className="section-subtitle">
              A mix of full-stack builds, design concepts, hackathon sprints, and
              browser-native experiments. Click any project to open its case study.
            </p>
          </div>

          <div
            className="work-filter-bar"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {(
              [
                { id: "all", label: `All (${PROJECTS.length})` },
                { id: "product", label: "UI/UX & Product" },
                { id: "creative", label: "Creative & Data" },
                { id: "engineering", label: "Engineering" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                className={`work-filter-btn ${filter === item.id ? "is-active" : ""}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className={getCardClass(project, idx)}
              data-cursor-label="View case study ↗"
              onClick={() => onSelectProject(project.slug)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project.slug);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open case study for ${project.name}`}
            >
              <div className="project-card-body">
                <div className="project-card-top">
                  <div className="project-index-group">
                    <span className="project-index-num">{project.index}</span>
                    <span className="mono-label">· {project.category}</span>
                  </div>
                  <span className="mono-label">{project.year}</span>
                </div>

                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.shortDescription}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <span className="mono-label">{project.role}</span>
                  <span className="project-cta">
                    <span>Case study</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </div>

              <ProjectMockup kind={project.mockup} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
