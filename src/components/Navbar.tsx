
import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { SITE_META } from "../data/portfolio";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "skills", label: "Toolkit" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onGoHome: () => void;
  onOpenResume: () => void;
}

export function Navbar({
  onNavigateSection,
  onGoHome,
  onOpenResume,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const experienceSection = document.getElementById("experience");

      if (!experienceSection) {
        setShowResume(false);
        return;
      }

      const sectionTop = experienceSection.getBoundingClientRect().top;

      setShowResume(sectionTop <= 90);
    };

    checkScroll();

    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);

    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const navigate = (id: string) => {
    setMenuOpen(false);
    onNavigateSection(id);
  };

  const openResume = () => {
    setMenuOpen(false);
    onOpenResume();
  };

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand-mark"
          onClick={() => {
            setMenuOpen(false);
            onGoHome();
          }}
          aria-label="Yuktha — Home"
        >
          <span className="brand-glyph">✦</span>

          <span className="brand-text">
            <span className="brand-name">{SITE_META.name}</span>
            <span className="brand-sub">{SITE_META.handle}</span>
          </span>
        </button>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="nav-link-btn"
                  onClick={() => navigate(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-right">
          <button
            type="button"
            className={`y2k-pill navbar-resume ${
              showResume ? "navbar-resume--visible" : ""
            }`}
            onClick={openResume}
            aria-hidden={!showResume}
            tabIndex={showResume ? 0 : -1}
          >
            <FileText size={14} />
            <span>Resume</span>
            <ArrowUpRight size={13} />
          </button>

          <div className="status-pill status-pill--desktop">
            <span className="status-dot" />
            <span>Seeking Opportunities</span>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-drawer-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="mobile-drawer-btn"
                  onClick={() => navigate(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="status-pill mobile-status">
            <span className="status-dot" />
            <span>{SITE_META.availability}</span>
          </div>
        </div>
      )}
    </header>
  );
}
