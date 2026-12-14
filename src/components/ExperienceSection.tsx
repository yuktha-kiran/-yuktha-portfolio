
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
                <div className="exp-topline">
                  <span className="exp-org">{item.organization}</span>
                  <span className="exp-period">{item.period}</span>
                </div>

                <div className="exp-right">
                  <div className="exp-title-row">
                    <h4 className="exp-title">{item.title}</h4>
                    <span className="tag-chip tag-chip--accent">
                      {item.badge ?? item.category}
                    </span>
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
                <div className="exp-topline">
                  <span className="exp-org">{item.organization}</span>
                  <span className="exp-period">{item.period}</span>
                </div>

                <div className="exp-right">
                  <div className="exp-title-row">
                    <h4 className="exp-title">{item.title}</h4>
                    <span className="tag-chip tag-chip--accent">
                      {item.badge}
                    </span>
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
