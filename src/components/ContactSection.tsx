
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_META } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";
import "./ContactSection.css";

const CONTACTS = [
  {
    label: "Email",
    detail: SITE_META.email,
    href: `mailto:${SITE_META.email}`,
  },
  {
    label: "GitHub",
    detail: "github.com/yuktha-kiran",
    href: "https://github.com/yuktha-kiran",
  },
  {
    label: "LinkedIn",
    detail: "linkedin.com/in/yukthakiranv",
    href: "https://www.linkedin.com/in/yukthakiranv/",
  },
];

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <footer
      ref={ref}
      id="contact"
      className={`contact-section reveal ${
        isVisible ? "is-visible" : ""
      }`}
      aria-labelledby="contact-heading"
    >
      <div className="palette-ribbon" aria-hidden="true">
        <span style={{ background: "#E3F2FD" }} />
        <span style={{ background: "#90CAF9" }} />
        <span style={{ background: "#2196F3" }} />
        <span style={{ background: "#0D47A1" }} />
      </div>

      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="contact-mono">Get in touch</span>

            <h2 id="contact-heading" className="contact-heading">
              Have something <em>interesting</em> in mind?
            </h2>

            <p className="contact-copy">
              Have a project, opportunity or an idea you'd like
              to explore together? I'd love to hear from you.
            </p>

            <div className="contact-cta-row">
              <a
                href={`mailto:${SITE_META.email}`}
                className="contact-email-btn"
              >
                <Mail size={16} />
                Send me an email
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <nav className="social-list" aria-label="Contact links">
            {CONTACTS.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.label === "Email" ? undefined : "_blank"}
                rel={
                  contact.label === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
                className="social-row"
              >
                <span className="social-label">{contact.label}</span>

                <span className="social-right">
                  <span>{contact.detail}</span>
                  <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="contact-bottom">
          <div>
            <span className="contact-signoff">
              Designed with curiosity. Built with intention.
            </span>

            <p>
              © 2026 {SITE_META.fullName} · {SITE_META.location}
            </p>
          </div>

          <button
            type="button"
            className="contact-resume-link"
            onClick={onOpenResume}
          >
            Resume <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}