
import { SKILLS } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";
import "./SkillsSection.css";

const TOOL_GROUPS = [
  {
    title: "Programming languages",
    description: "The languages I build with.",
    categories: ["Languages"],
  },
  {
    title: "Frontend development",
    description: "Building interfaces and experiences.",
    categories: ["Frontend"],
  },
  {
    title: "Backend & databases",
    description: "Working with application logic and data.",
    categories: ["Backend & Data"],
  },
  {
    title: "Design & creative",
    description: "Turning ideas into usable experiences.",
    categories: ["Design & Craft"],
  },
];

export function SkillsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="skills"
      className={`section-block toolkit-section reveal ${
        isVisible ? "is-visible" : ""
      }`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <span className="mono-label">Toolkit</span>

            <h2 id="skills-heading" className="section-title">
              Things I <em>work with.</em>
            </h2>

            <p className="section-subtitle">
              A collection of technologies, tools and creative
              skills I use to turn ideas into working products.
            </p>
          </div>
        </div>

        <div className="toolkit-groups">
          {TOOL_GROUPS.map((group, index) => {
            const tools = SKILLS.filter((skill) =>
              group.categories.includes(skill.category)
            );

            return (
              <article className="toolkit-group" key={group.title}>
                <div className="toolkit-group-heading">
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>

                  <span className="toolkit-group-count">
                    {String(tools.length).padStart(2, "0")} tools
                  </span>
                </div>

                <div className="toolkit-tags">
                  {tools.map((tool) => (
                    <span className="toolkit-tag" key={tool.name}>
                      {tool.name}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="toolkit-extra">
          <span className="mono-label">ALSO IN MY WORKFLOW</span>

          <div className="toolkit-tags">
            {["GitHub", "VS Code", "Postman", "Canva", "Figma", "AWS", "Azure"].map(
              (tool) => (
                <span className="toolkit-tag toolkit-tag--soft" key={tool}>
                  {tool}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}