import { ArrowLeft, ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import type { ProjectItem } from "../types/portfolio";
import { ProjectMockup } from "./ProjectMockup";
import "./ProjectDetail.css";

interface ProjectDetailProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

export function ProjectDetail({
  project,
  onBack,
  onSelectProject,
}: ProjectDetailProps) {
  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx > 0 ? PROJECTS[currentIdx - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : PROJECTS[0];

  return (
    <article
      className="case-study-page"
      aria-labelledby="case-study-title"
    >
      <div className="container">
        <button type="button" className="case-back-btn" onClick={onBack}>
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to all selected work</span>
        </button>

        <header className="case-hero">
          <div>
            <span className="mono-label">
              CASE STUDY {project.index} // {project.category}
            </span>
            <h1 id="case-study-title" className="case-title">
              {project.name}
            </h1>
            <p className="case-tagline">{project.tagline}</p>

            <div className="case-meta-grid">
              <div className="case-meta-item">
                <span className="mono-label">Role</span>
                <span className="case-meta-val">{project.role}</span>
              </div>
              <div className="case-meta-item">
                <span className="mono-label">Timeline</span>
                <span className="case-meta-val">{project.timeline}</span>
              </div>
              <div className="case-meta-item">
                <span className="mono-label">Year</span>
                <span className="case-meta-val">{project.year}</span>
              </div>
              <div className="case-meta-item">
                <span className="mono-label">Focus</span>
                <span className="case-meta-val">{project.category}</span>
              </div>
            </div>

            <div className="project-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag-chip tag-chip--accent">
                  {tech}
                </span>
              ))}
            </div>

            <div className="case-links">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <GitBranch size={15} aria-hidden="true" />
                  <span>Source / Repo</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>Live Preview</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div>
            <ProjectMockup kind={project.mockup} />
          </div>
        </header>

        <div className="case-metrics-strip">
          {project.caseStudy.metrics.map((metric) => (
            <div key={metric.label} className="case-metric-box">
              <div className="mono-label">{metric.label}</div>
              <div className="case-metric-val">{metric.value}</div>
            </div>
          ))}
        </div>

        <div className="case-sections">
          <section className="case-panel">
            <span className="mono-label">01 // Context</span>
            <h2>Overview</h2>
            <p>{project.caseStudy.overview}</p>
          </section>

          <section className="case-panel">
            <span className="mono-label">02 // Problem</span>
            <h2>The Challenge</h2>
            <p>{project.caseStudy.challenge}</p>
          </section>

          <section className="case-panel">
            <span className="mono-label">03 // Process</span>
            <h2>Approach &amp; Execution</h2>
            <ul className="case-list">
              {project.caseStudy.approach.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </section>

          <section className="case-panel">
            <span className="mono-label">04 // Craft</span>
            <h2>Key Design Decisions</h2>
            <ul className="case-list">
              {project.caseStudy.designDecisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </section>

          <section className="case-panel case-panel--wide">
            <span className="mono-label">05 // Engineering &amp; Takeaways</span>
            <h2>Architecture &amp; Outcomes</h2>
            <p style={{ marginBottom: "14px" }}>
              <strong>Technical Notes:</strong> {project.caseStudy.technicalNotes}
            </p>
            <ul className="case-list">
              {project.caseStudy.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>
        </div>

        <nav className="case-pager" aria-label="Case study pagination">
          <button
            type="button"
            className="case-pager-btn"
            onClick={() => onSelectProject(prevProject.slug)}
          >
            <span className="mono-label">Previous Project</span>
            <span className="case-pager-title">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{prevProject.name}</span>
            </span>
          </button>

          <button
            type="button"
            className="case-pager-btn case-pager-btn--next"
            onClick={() => onSelectProject(nextProject.slug)}
          >
            <span className="mono-label">Next Project</span>
            <span className="case-pager-title">
              <span>{nextProject.name}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          </button>
        </nav>
      </div>
    </article>
  );
}
