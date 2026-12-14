
import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { SITE_META } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import "./Hero.css";

interface HeroProps {
  onExploreWork: () => void;
  onContactClick: () => void;
  onOpenResume: () => void;
}

export function Hero({
  onExploreWork,
  onContactClick,
  onOpenResume,
}: HeroProps) {
  const reducedMotion = useReducedMotion();
  const stripRef = useRef<HTMLDivElement | null>(null);

  const [pointer, setPointer] = useState({ x: 0.65, y: 0.5 });

  const handleStripMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !stripRef.current) return;

    const rect = stripRef.current.getBoundingClientRect();

    setPointer({
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
    });
  };

  return (
    <section
      className="hero-section"
      id="top"
      aria-labelledby="hero-heading"
    >
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-heading" className="hero-title">
              Hi, I'm <span className="hero-title-accent">Yuktha.</span>
            </h1>

            <p className="hero-tagline">
              {SITE_META.heroTagline}
            </p>

            <p className="hero-intro">
              {SITE_META.heroIntro}
            </p>

            <p className="hero-extra">
              Beyond coursework, I enjoy taking ideas beyond the
              planning stage — from building projects and exploring
              new technologies to designing experiences and leading
              student communities. I'm especially interested in the
              space where technology, creativity and problem-solving
              meet.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={onExploreWork}
              >
                <span>Explore selected work</span>
                <ArrowDown size={18} />
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={onContactClick}
              >
                <span>Get in touch</span>
                <ArrowUpRight size={18} />
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={onOpenResume}
              >
                <span>Resume</span>
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>

          <aside
            className="hero-aside"
            aria-label="Portrait of Yuktha Kiran V"
          >
            <figure className="portrait-frame">
              <div className="portrait-media-wrap">
                <img
                  src="/images/yuktha-portrait.jpg"
                  alt="Yuktha Kiran V smiling outdoors in a dark blazer"
                  className="portrait-img"
                />
              </div>

              <figcaption className="portrait-polaroid-caption">
                <div className="portrait-name-row">
                  <span className="portrait-name">
                    {SITE_META.fullName}
                  </span>

                  <span className="portrait-role">
                    IT STUDENT
                  </span>
                </div>

                <div className="portrait-details">
                  <div className="portrait-location">
                    <MapPin size={16} />
                    <span>{SITE_META.location}</span>
                  </div>

                  <div className="portrait-education">
                    {SITE_META.degree}
                  </div>
                </div>
              </figcaption>
            </figure>

            <div
              ref={stripRef}
              className="mini-kinetic-bar"
              onMouseMove={handleStripMove}
              aria-hidden="true"
            >
              <span className="mono-label">A LITTLE CURIOSITY</span>

              <div className="mini-needles">
                {Array.from({ length: 8 }).map((_, idx) => {
                  const cellX = (idx + 0.5) / 8;
                  const dx = pointer.x - cellX;
                  const dy = pointer.y - 0.5;

                  const angle =
                    (Math.atan2(dy, dx) * 180) / Math.PI;

                  return (
                    <span
                      key={idx}
                      className={`mini-needle ${
                        Math.abs(dx) < 0.22 ? "is-hot" : ""
                      }`}
                      style={{
                        transform: reducedMotion
                          ? "rotate(-20deg)"
                          : `rotate(${angle.toFixed(1)}deg)`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
