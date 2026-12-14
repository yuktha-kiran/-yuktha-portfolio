import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { CURRENTLY_EXPLORING } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";
import "./AboutSection.css";

const SIDE_NOTES = [
  { label: "DESIGN PRINCIPLE", value: "1px hairlines beat heavy drop shadows." },
  { label: "OVERUSED SHORTCUT", value: "Ctrl/Cmd + Shift + P in every editor." },
  { label: "FAVORITE BUG FIX", value: "Removing code instead of adding more." },
  { label: "BUILD FUEL", value: "Strong filter coffee & lo-fi synth playlists." },
];

const INTEREST_PILLARS = [
  "UI/UX & Interaction Design",
  "Frontend Development",
  "Software Engineering",
  "Creative Coding & Experimentation",
];

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [noteIdx, setNoteIdx] = useState(0);

  const currentNote = SIDE_NOTES[noteIdx];

  return (
    <section
      ref={ref}
      id="about"
      data-section-id="SEC.02 // ABOUT"
      className={`section-block about-section reveal ${isVisible ? "is-visible" : ""}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <span className="mono-label">02 // About Me</span>
            <h2 id="about-heading" className="section-title">
              Curious generalist, <em>careful</em> builder.
            </h2>
          </div>
          <span className="mono-label">NOTES FROM THE WORKSPACE</span>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-lead">
              I like software that feels <em>considered</em>—like someone cared
              about the margin spacing and the database schema equally.
            </p>

            <p className="about-paragraph">
              I&apos;m a third-year BTech Information Technology student at Christ
              University, Bangalore, and Head of ASCII—the student CS &amp; IT
              innovation association. Over the past two years of internships and
              student leadership, I&apos;ve bounced between debugging Spring Boot
              REST APIs and Angular SSR flows, shipping live client portals, and
              prototyping AI-assisted UI/UX products in Figma.
            </p>

            <p className="about-paragraph">
              Whether I&apos;m deploying bus occupancy trackers like BusNett,
              building live client sites like Loan Made Easy, re-projecting
              exoplanet starfields in 48-hour hackathons, or inventing fictional
              operating systems in DesktopRealm, I&apos;m drawn to problems where
              clarity, engineering discipline, and playful curiosity overlap.
            </p>

            <div className="about-pillars" aria-label="Core areas of interest">
              {INTEREST_PILLARS.map((pillar) => (
                <div key={pillar} className="about-pillar-item">
                  <span className="about-pillar-dot" aria-hidden="true" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="about-sidebar" aria-label="Currently learning and quick notes">
            <div className="exploring-card">
              <div className="exploring-header">
                <h3 className="exploring-title">I'm Currently exploring</h3>
                <span className="tag-chip tag-chip--orange">ACTIVE</span>
              </div>

              <ul className="exploring-list">
                {CURRENTLY_EXPLORING.map((item) => (
                  <li key={item.label} className="exploring-row">
                    <span className="exploring-label">{item.label}</span>
                    <span className="exploring-detail">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="fact-card">
              <div className="fact-text">
                <span className="mono-label">{currentNote.label}</span>
                <span className="fact-value">{currentNote.value}</span>
              </div>
              <button
                type="button"
                className="fact-cycle-btn"
                onClick={() => setNoteIdx((prev) => (prev + 1) % SIDE_NOTES.length)}
                aria-label="Show another personal note"
                title="Cycle note"
              >
                <RefreshCw size={14} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
