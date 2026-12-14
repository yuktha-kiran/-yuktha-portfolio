
import { EXPERIENCE } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";
import "./ExperienceSection.css";

const leadership = [
  {
    period: "Current",
    title: "Student Leadership & Community",
    organization: "PixelStack · ASCII",
    badge: "Leadership & Community",
    summary:
      "Leading and contributing to student communities focused on technology, web development, UI/UX and student engagement.",
    highlights: [
      "Serving as Club Head at PixelStack, encouraging students to explore web development and UI/UX design.",
      "Contributing to student initiatives within ASCII, the Association of Students of Computer Science and Information Technology.",
      "Coordinating activities, encouraging collaboration and creating opportunities for peer learning.",
    ],
  },
  {
    period: "University",
    title: "Head of Decor",
    organization: "Student Welfare Office (SWO)",
    badge: "Event Leadership",
    summary:
      "Leading the creative and decor side of university events.",
    highlights: [
      "Coordinating decor planning and creative execution.",
      "Working with teams and volunteers to bring event concepts to life.",
      "Managing creative responsibilities and on-ground coordination.",
    ],
  },
  {
    period: "Volunteer",
    title: "Research Programme Volunteer",
    organization: "University of Canberra Programme",
    badge: "Volunteering",
    summary:
      "Volunteered as part of a research-based programme conducted by the University of Canberra, Australia.",
    highlights: [
      "Contributed to programme activities and coordination.",
    ],
  },
];

const participation = [
  {
    period: "2026",
    title: "AIORI-3 Hackathon",
    organization: "Problem Statement PS-035",
    badge: "Selected for Level 2",
    summary:
      "Worked on Evidence-Based Operator Network Fault Localisation as part of a team.",
    highlights: [
      "Developed a data-driven approach to identifying and classifying network faults.",
      "Generated and evaluated a TRACE dataset containing 3,000 experiments.",
      "Team selected to advance to Level 2.",
    ],
  },
  {
    period: "2026",
    title: "ICETECH",
    organization: "BUSNETT",
    badge: "2nd Place",
    summary:
      "Secured 2nd place with BUSNETT, a smart public transportation solution focused on improving the commuting experience.",
    highlights: [
      "Focused on bus occupancy measurement as a key innovation.",
      "Proposed using conductor ticketing data to estimate passenger occupancy.",
      "Designed the solution with BMTC as the initial deployment target.",
    ],
  },
  {
    period: "2026",
    title: "MSME IDEA Hackathon 6.0",
    organization: "BusNett",
    badge: "Hackathon Submission",
    summary:
      "Presented BusNett, a smart public transit concept focused on measuring bus occupancy and helping commuters make informed travel decisions.",
    highlights: [
      "Focused on occupancy estimation as the central innovation.",
      "Proposed a system using conductor ticketing data to estimate passenger occupancy.",
      "Designed the solution with BMTC as the initial deployment target.",
    ],
  },
  {
    period: "2025",
    title: "NASA Space Apps Challenge",
    organization: "ExoSky",
    badge: "Hackathon",
    summary:
      "Collaborated on ExoSky, a project developed for the NASA Space Apps Challenge.",
    highlights: [
      "Worked on a space-focused project as part of a collaborative team.",
      "Contributed to the project's concept and prototype.",
    ],
  },
];

export function ExperienceSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const internships = EXPERIENCE.filter(
    (item) => item.category === "Internship"
  );

  return (
    <section
      ref={ref}
      id="experience"
      className={`section-block experience-section reveal ${
        isVisible ? "is-visible" : ""
      }`}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-heading-group">
          <span className="mono-label">Where I've contributed</span>

          <h2 id="experience-heading" className="section-title">
            Experience<span>.</span>
          </h2>

          <p className="section-subtitle">
            Professional work, student leadership and opportunities
            to explore ideas, collaborate and build.
          </p>
        </div>

        {/* Internships */}
        <div className="involvement-group">
          <div className="involvement-subheading">
            <span className="involvement-kicker">01 / PROFESSIONAL</span>
            <h3>Internships</h3>
            <p>
              Learning, building and contributing in professional environments.
            </p>
          </div>

          <div className="exp-ledger">
            {internships.map((item) => (
              <article key={item.id} className="exp-row">
                <div className="exp-left">
                  <span className="exp-period">{item.period}</span>
                  <span className="tag-chip tag-chip--accent">
                    {item.badge ?? item.category}
                  </span>
                </div>

                <div className="exp-right">
                  <div className="exp-title-row">
                    <h4 className="exp-title">{item.title}</h4>
                    <span className="exp-org">{item.organization}</span>
                  </div>

                  <p className="exp-summary">{item.summary}</p>

                  <ul className="exp-highlights">
                    {item.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Leadership & Volunteering */}
        <div className="involvement-group leadership-group">
          <div className="involvement-subheading">
            <span className="involvement-kicker">02 / COMMUNITY</span>
            <h3>Leadership &amp; Volunteering</h3>
            <p>
              Taking initiative, bringing people together and contributing
              beyond the classroom.
            </p>
          </div>

          <div className="exp-ledger">
            {leadership.map((item) => (
              <article key={item.title} className="exp-row">
                <div className="exp-left">
                  <span className="exp-period">{item.period}</span>
                  <span className="tag-chip tag-chip--accent">
                    {item.badge}
                  </span>
                </div>

                <div className="exp-right">
                  <div className="exp-title-row">
                    <h4 className="exp-title">{item.title}</h4>
                    <span className="exp-org">{item.organization}</span>
                  </div>

                  <p className="exp-summary">{item.summary}</p>

                  <ul className="exp-highlights">
                    {item.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Participation */}
        <div className="involvement-group participation-group">
          <div className="involvement-subheading">
            <span className="involvement-kicker">03 / INNOVATION</span>
            <h3>Participation</h3>
            <p>
              Hackathons, ideathons and challenges where ideas turn
              into prototypes and solutions.
            </p>
          </div>

          <div className="exp-ledger">
            {participation.map((item) => (
              <article key={item.title} className="exp-row">
                <div className="exp-left">
                  <span className="exp-period">{item.period}</span>
                  <span className="tag-chip tag-chip--accent">
                    {item.badge}
                  </span>
                </div>

                <div className="exp-right">
                  <div className="exp-title-row">
                    <h4 className="exp-title">{item.title}</h4>
                    <span className="exp-org">{item.organization}</span>
                  </div>

                  <p className="exp-summary">{item.summary}</p>

                  <ul className="exp-highlights">
                    {item.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
