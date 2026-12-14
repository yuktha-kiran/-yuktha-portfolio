import { ArrowLeft, Printer } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  LANGUAGES_KNOWN,
  PROJECTS,
  SITE_META,
  SKILLS,
} from "../data/portfolio";
import "./ResumeView.css";

interface ResumeViewProps {
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

export function ResumeView({ onBack, onSelectProject }: ResumeViewProps) {
  const internships = EXPERIENCE.filter((e) => e.category === "Internship");
  const certifications = EXPERIENCE.filter((e) => e.category === "Certification");

  return (
    <section className="resume-page" aria-labelledby="resume-name-heading">
      <div className="container">
        <div className="resume-toolbar">
          <button type="button" className="case-back-btn" style={{ marginBottom: 0 }} onClick={onBack}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to portfolio</span>
          </button>

          <button
            type="button"
            className="btn-primary"
            onClick={() => window.print()}
          >
            <Printer size={15} aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        <article className="resume-sheet">
          <header className="resume-header">
            <h1 id="resume-name-heading" className="resume-name">
              {SITE_META.fullName}
            </h1>
            <div className="resume-contact-line">
              <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
              <span>·</span>
              <span>{SITE_META.phone}</span>
              <span>·</span>
              <span>{SITE_META.location}</span>
              <span>·</span>
              <a href={SITE_META.githubUrl} target="_blank" rel="noreferrer">
                github.com/yuktha-kiran
              </a>
            </div>
            <p className="resume-summary">{SITE_META.resumeSummary}</p>
          </header>

          <section className="resume-section" aria-label="Education">
            <h2 className="resume-section-heading">Education</h2>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="resume-entry">
                <div className="resume-entry-top">
                  <h3 className="resume-entry-title">{edu.degree}</h3>
                  <span className="resume-entry-meta">
                    {edu.period} · {edu.score}
                  </span>
                </div>
                <div className="resume-entry-sub">{edu.institution}</div>
                {edu.notes && (
                  <ul className="resume-bullets">
                    {edu.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>

          <section className="resume-section" aria-label="Internship Experience">
            <h2 className="resume-section-heading">Internship Experience</h2>
            {internships.map((item) => (
              <div key={item.id} className="resume-entry">
                <div className="resume-entry-top">
                  <h3 className="resume-entry-title">
                    {item.title} — {item.organization}
                  </h3>
                  <span className="resume-entry-meta">{item.period}</span>
                </div>
                <ul className="resume-bullets">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-section" aria-label="Projects">
            <h2 className="resume-section-heading">Selected Projects</h2>
            {PROJECTS.slice(0, 5).map((project) => (
              <div key={project.id} className="resume-entry">
                <div className="resume-entry-top">
                  <h3 className="resume-entry-title">
                    {project.name} ·{" "}
                    <span style={{ fontWeight: 400, color: "var(--ink-secondary)" }}>
                      {project.technologies.join(", ")}
                    </span>
                  </h3>
                  <span className="resume-entry-meta">{project.year}</span>
                </div>
                <p style={{ margin: "4px 0", fontSize: "0.89rem", color: "var(--ink-secondary)" }}>
                  {project.shortDescription}
                </p>
                <div className="resume-project-links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live Demo
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.slug)}
                    style={{
                      border: 0,
                      padding: 0,
                      background: "transparent",
                      color: "var(--accent-blue)",
                      fontFamily: "inherit",
                      fontSize: "inherit",
                      textDecoration: "underline",
                      textUnderlineOffset: "2px",
                      cursor: "pointer",
                    }}
                  >
                    Case Study
                  </button>
                </div>
              </div>
            ))}
          </section>

          <section className="resume-section" aria-label="Training and Certifications">
            <h2 className="resume-section-heading">Training &amp; Certifications</h2>
            {certifications.map((cert) => (
              <div key={cert.id} className="resume-entry">
                <div className="resume-entry-top">
                  <h3 className="resume-entry-title">{cert.organization}</h3>
                  <span className="resume-entry-meta">{cert.period}</span>
                </div>
                <ul className="resume-bullets">
                  {cert.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-section" aria-label="Competencies and Languages">
            <h2 className="resume-section-heading">Technical Stack &amp; Languages</h2>
            <div className="resume-competencies-grid">
              <div>
                <strong>Technical Stack:</strong>{" "}
                {SKILLS.map((s) => s.name).join(", ")}
              </div>
              <div>
                <strong>UI/UX &amp; Soft Skills:</strong> User Research, Wireframing &amp;
                Prototyping, User Journey Mapping, User Testing, Problem Solving,
                Leadership &amp; Team Management
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <strong>Languages:</strong>{" "}
                {LANGUAGES_KNOWN.map((l) => `${l.language} (${l.level})`).join(" · ")}
              </div>
            </div>
          </section>
        </article>
      </div>
    </section>
  );
}
