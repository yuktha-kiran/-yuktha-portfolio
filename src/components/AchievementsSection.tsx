
import { Award, Trophy } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import "./AchievementsSection.css";

const certifications = [
  {
    title: "Microsoft Azure AI Fundamentals",
    organization: "Microsoft",
  },
  {
    title: "Full Stack Web Development Bootcamp",
    organization: "Udemy",
  },
  {
    title: "Java Fundamentals",
    organization: "Oracle Academy",
  },
  {
    title: "UI/UX Fundamentals",
    organization: "L&T EduTech",
  },
];

const hackathons = [
  {
    title: "ICETECH",
    project: "BusNett",
    year: "2026",
    result: "2nd Place",
    description:
      "Recognised for BusNett, a smart public transit solution focused on measuring bus occupancy.",
    highlight: true,
  },
  {
    title: "AIORI-3 Hackathon",
    project: "Evidence-Based Operator Network Fault Localisation",
    year: "2026",
    result: "Selected for Level 2",
    description:
      "Worked on a data-driven network fault localisation solution as part of a team.",
  },
  {
    title: "MSME IDEA Hackathon 6.0",
    project: "BusNett",
    year: "2026",
    result: "Hackathon Submission",
    description:
      "Proposed a bus occupancy estimation system using conductor ticketing data, with BMTC as the initial deployment target.",
  },
  {
    title: "NASA Space Apps Challenge",
    project: "ExoSky",
    year: "2025",
    result: "Hackathon Participation",
    description:
      "Collaborated on a space-focused project developed for the NASA Space Apps Challenge.",
  },
];

export function AchievementsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="achievements"
      className={`section-block achievements-section reveal ${
        isVisible ? "is-visible" : ""
      }`}
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <div className="section-heading-group">
          <span className="mono-label">Learning & recognition</span>
          <h2 id="achievements-heading" className="section-title">
            Certifications &amp; <em>Achievements.</em>
          </h2>
          <p className="section-subtitle">
            A collection of things I've learned, challenges I've
            taken on and milestones I've reached along the way.
          </p>
        </div>

        <div className="achievements-grid">
          <div className="achievement-panel">
            <div className="achievement-panel-heading">
              <span className="achievement-icon">
                <Award size={19} />
              </span>
              <div>
                <h3>Certifications</h3>
                <p>Courses, skills and continuous learning.</p>
              </div>
            </div>

            <div className="certification-list">
              {certifications.map((item, index) => (
                <article className="certification-card" key={item.title}>
                  <span className="achievement-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.organization}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="achievement-panel">
            <div className="achievement-panel-heading">
              <span className="achievement-icon">
                <Trophy size={19} />
              </span>
              <div>
                <h3>Hackathons &amp; Ideathons</h3>
                <p>Ideas, teamwork and building under pressure.</p>
              </div>
            </div>

            <div className="hackathon-list">
              {hackathons.map((item) => (
                <article className="hackathon-card" key={item.title}>
                  <div className="hackathon-meta">
                    <span>{item.year}</span>
                    {item.highlight && (
                      <span className="winning-tag">
                        <Trophy size={12} />
                        {item.result}
                      </span>
                    )}
                    {!item.highlight && (
                      <span className="hackathon-result">
                        {item.result}
                      </span>
                    )}
                  </div>

                  <h4>{item.title}</h4>
                  <span className="hackathon-project">
                    {item.project}
                  </span>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
