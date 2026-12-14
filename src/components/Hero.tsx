
import { useState } from "react";
import type { MouseEvent } from "react";
import { ArrowDown, ArrowUpRight, MapPin, RotateCcw } from "lucide-react";
import { SITE_META, CURRENTLY_EXPLORING } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import "./Hero.css";

interface HeroProps {
  onExploreWork: () => void;
  onContactClick: () => void;
  onOpenResume: () => void;
}

const INTEREST_PILLARS = [
  "UI/UX & Interaction Design",
  "Frontend Development",
  "Software Engineering",
  "Creative Coding & Experimentation",
];

export function Hero({
  onExploreWork,
  onContactClick,
  onOpenResume,
}: HeroProps) {
  const reducedMotion = useReducedMotion();
  const [isFlipped, setIsFlipped] = useState(false);
  const [pointer, setPointer] = useState({ x: 0.65, y: 0.5 });

  const handleStripMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();

    setPointer({
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
    });
  };

  const toggleFlip = () => {
    setIsFlipped((previous) => !previous);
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
            <span className="mono-label hero-eyebrow">
              DESIGN · DEVELOPMENT · CURIOSITY
            </span>

            <h1 id="hero-heading" className="hero-title">
              Hi, I'm <span className="hero-title-accent">Yuktha.</span>
            </h1>

            <p className="hero-tagline">
              {SITE_META.heroTagline}
            </p>

            <p className="hero-intro">
              I'm a third-year BTech Information Technology student at Christ
              University, Bangalore—building full-stack web apps with Java,
              Spring Boot, Angular, React, and MySQL while exploring UI/UX
              design and creative technology.
            </p>

            <div
              className="hero-interest-grid"
              aria-label="Areas of interest"
            >
              {INTEREST_PILLARS.map((pillar, index) => (
                <div className="hero-interest-card" key={pillar}>
                  <span
                    className={`hero-interest-dot hero-interest-dot--${index + 1}`}
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={onExploreWork}
              >
                <span>Explore projects</span>
                <ArrowDown size={18} />
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={onContactClick}
              >
                <span>Get in touch</span>
                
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
            aria-label="Interactive portrait and currently exploring"
          >
            <div className="portrait-flip-scene">
              <button
                type="button"
                className={`portrait-flip-card ${
                  isFlipped ? "is-flipped" : ""
                }`}
                onClick={toggleFlip}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? "Show portrait"
                    : "Flip portrait to see what I'm currently exploring"
                }
                style={{
                  transitionDuration: reducedMotion ? "0.01ms" : undefined,
                }}
              >
                <span className="portrait-flip-face portrait-front">
                  <span className="portrait-media-wrap">
                    <img
                      src="/images/yuktha-portrait.jpg"
                      alt=""
                      className="portrait-img"
                    />
                  </span>

                  <span className="portrait-polaroid-caption">
                    <span className="portrait-name-row">
                      <span className="portrait-name">
                        {SITE_META.fullName}
                      </span>

                      <span className="portrait-role">
                        Undergraduate
                      </span>
                    </span>

                    <span className="portrait-details">
                      <span className="portrait-location">
                        <MapPin size={15} />
                        {SITE_META.location}
                      </span>

                      <span className="portrait-education">
                        {SITE_META.degree}
                      </span>
                    </span>

                    <span className="portrait-flip-hint">
                      <RotateCcw size={13} />
                      CLICK TO FLIP
                    </span>
                  </span>
                </span>

                <span className="portrait-flip-face portrait-back">
                  <span className="exploring-back-header">
                    <span>
                      <span className="mono-label">A LOOK AT MY WORKSPACE</span>
                      <span className="exploring-back-title">
                        I'm  Currently exploring
                      </span>
                    </span>

                    <span className="exploring-active">
                      <span className="exploring-active-dot" />
                      ACTIVE
                    </span>
                  </span>

                  <span className="exploring-back-list">
                    {CURRENTLY_EXPLORING.map((item) => (
                      <span className="exploring-back-row" key={item.label}>
                        <span className="exploring-back-label">
                          {item.label}
                        </span>
                        <span className="exploring-back-detail">
                          {item.detail}
                        </span>
                      </span>
                    ))}
                  </span>

                  <span className="portrait-flip-hint portrait-flip-hint--back">
                    <RotateCcw size={13} />
                    CLICK TO GO BACK
                  </span>
                </span>
              </button>
            </div>

            <div
              className="mini-kinetic-bar"
              onMouseMove={handleStripMove}
              aria-hidden="true"
            >
              <span className="mono-label">A LITTLE CURIOSITY</span>

              <div className="mini-needles">
                {Array.from({ length: 8 }).map((_, index) => {
                  const cellX = (index + 0.5) / 8;
                  const dx = pointer.x - cellX;
                  const dy = pointer.y - 0.5;
                  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

                  return (
                    <span
                      key={index}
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
