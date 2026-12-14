
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import "./WhyMeSection.css";

interface WhyMeSectionProps {
  onContactClick: () => void;
}

export function WhyMeSection({ onContactClick }: WhyMeSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="why-me"
      className={`section-block why-me-section reveal ${
        isVisible ? "is-visible" : ""
      }`}
      aria-labelledby="why-me-heading"
    >
      <div className="container">
        <div className="why-me-card">
          <div className="why-me-topline">
            <span>
              <Sparkles size={15} />
              A little about how I work
            </span>

            <span className="why-me-label">THE YUKTHA APPROACH</span>
          </div>

          <div className="why-me-content">
            <div className="why-me-heading-wrap">
              <h2 id="why-me-heading">
                So, why <em>me?</em>
              </h2>
            </div>

            <div className="why-me-copy">
              <p className="why-me-lead">
                I don't just want to make things work.
                I want to make them worth using.
              </p>

              <p>
                I bring together the curiosity of an engineer,
                the eye of a designer, and the mindset of someone
                who genuinely enjoys figuring things out.
              </p>

              <p>
                From developing full-stack applications to designing
                thoughtful interfaces and leading student teams,
                I enjoy taking ideas from a rough sketch to something
                people can actually experience.
              </p>

              <p>
                I'm always looking for problems worth solving,
                people worth learning from, and opportunities to
                build something meaningful.
              </p>

              <button
                type="button"
                className="why-me-cta"
                onClick={onContactClick}
              >
                Let's work together
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>

          <div className="why-me-footer">
            <span>DESIGN MINDED.</span>
            <span>TECHNICALLY CURIOUS.</span>
            <span>ALWAYS BUILDING.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
