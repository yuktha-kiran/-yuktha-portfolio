import type { ProjectMockupKind } from "../types/portfolio";
import "./ProjectMockup.css";

interface ProjectMockupProps {
  kind: ProjectMockupKind;
}

export function ProjectMockup({ kind }: ProjectMockupProps) {
  if (kind === "busnett") {
    return (
      <div className="mockup-stage" aria-hidden="true">
        <div className="busnett-ui">
          <div className="busnett-header">
            <span>ROUTE 500D · EXPRESS</span>
            <span className="busnett-live">
              <span className="busnett-live-dot" />
              ETA 03 MIN
            </span>
          </div>

          <div className="busnett-route">
            <div className="busnett-stop">
              <span className="busnett-node" />
              <span>STOP 01</span>
            </div>
            <div className="busnett-stop">
              <span className="busnett-node busnett-node--active" />
              <span>IN TRANSIT</span>
            </div>
            <div className="busnett-stop">
              <span className="busnett-node" />
              <span>CAMPUS</span>
            </div>
            <div className="busnett-stop">
              <span className="busnett-node" />
              <span>TERMINAL</span>
            </div>
          </div>

          <div className="busnett-coaches">
            <div className="coach-pill">
              <div>FRONT · 32%</div>
              <div className="coach-bar">
                <div
                  className="coach-fill"
                  style={{ width: "32%", background: "var(--accent-green)" }}
                />
              </div>
            </div>
            <div className="coach-pill">
              <div>MID · 64%</div>
              <div className="coach-bar">
                <div
                  className="coach-fill"
                  style={{ width: "64%", background: "var(--accent-blue)" }}
                />
              </div>
            </div>
            <div className="coach-pill">
              <div>REAR · 81%</div>
              <div className="coach-bar">
                <div
                  className="coach-fill"
                  style={{ width: "81%", background: "var(--accent-orange)" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "loan-made-easy") {
    return (
      <div className="mockup-stage" aria-hidden="true">
        <div className="loan-portal-card">
          <div className="loan-portal-top">
            <span>LOANMADEEASY.WAADII.AI</span>
            <span className="loan-status-badge">LIVE CLIENT</span>
          </div>
          <div className="loan-options">
            <div className="loan-option-tile loan-option-tile--active">
              <strong>Personal Loan</strong>
              <span>Quick eligibility check</span>
            </div>
            <div className="loan-option-tile">
              <strong>Business Credit</strong>
              <span>Guided documentation</span>
            </div>
          </div>
          <div className="loan-step-bar">
            <span>STEP 02 // VERIFY PROFILE</span>
            <span style={{ color: "var(--accent-orange)" }}>SUBMIT →</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "desktoprealm") {
    return (
      <div className="mockup-stage desktop-realm-stage" aria-hidden="true">
        <div className="os-window os-window--back">
          <div className="os-titlebar">
            <span>SOLARIS_99.SYS</span>
            <span>[—][□][×]</span>
          </div>
          <div className="os-body">booting aesthetic kernel... ok</div>
        </div>

        <div className="os-window os-window--front">
          <div className="os-titlebar os-titlebar--orange">
            <span>DESKTOP_REALM // FINDER</span>
            <span>[×]</span>
          </div>
          <div className="os-body">
            <div>~/realms/swiss-print-os</div>
            <div className="os-icon-row">
              <div className="os-mini-icon">
                <span>📁</span>
                <span>themes</span>
              </div>
              <div className="os-mini-icon">
                <span>🗒️</span>
                <span>notes.txt</span>
              </div>
              <div className="os-mini-icon">
                <span>🎛️</span>
                <span>synth</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "exosky") {
    return (
      <div className="mockup-stage exosky-stage" aria-hidden="true">
        <div className="exosky-sky">
          <svg viewBox="0 0 320 150" fill="none">
            <circle cx="48" cy="40" r="2.2" fill="#E3F2FD" />
            <circle cx="110" cy="26" r="3" fill="#90CAF9" />
            <circle cx="164" cy="64" r="2.4" fill="#E3F2FD" />
            <circle cx="222" cy="36" r="3.4" fill="#2196F3" />
            <circle cx="268" cy="86" r="2.2" fill="#E3F2FD" />
            <circle cx="94" cy="110" r="2" fill="#E3F2FD" opacity="0.7" />
            <circle cx="192" cy="118" r="1.8" fill="#E3F2FD" opacity="0.65" />
            <circle cx="24" cy="96" r="1.4" fill="#E3F2FD" opacity="0.5" />
            <circle cx="294" cy="32" r="1.5" fill="#E3F2FD" opacity="0.5" />
            <polyline
              className="exosky-constellation-line"
              points="48,40 110,26 164,64 222,36 268,86"
            />
            <line
              className="exosky-constellation-line"
              x1="164"
              y1="64"
              x2="94"
              y2="110"
            />
            <circle
              cx="222"
              cy="36"
              r="9"
              stroke="#2196F3"
              strokeOpacity="0.45"
              strokeDasharray="2 2"
            />
          </svg>
        </div>
        <div className="exosky-hud">
          <span>FRAME: KEPLER-186F</span>
          <span>CONSTELLATION: CUSTOM_04</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup-stage" aria-hidden="true">
      <div className="psa-card">
        <div className="psa-input-mock">
          <span>p@ssw0rd_2026!</span>
          <span className="psa-score-pill">PATTERN RISK</span>
        </div>
        <div className="psa-diagnostics">
          <div className="psa-row">
            <span>Entropy Estimate</span>
            <strong>39.4 bits</strong>
          </div>
          <div className="psa-row">
            <span>Leet Substitution</span>
            <span style={{ color: "var(--palette-navy)" }}>
              Detected (@ → a, 0 → o)
            </span>
          </div>
          <div className="psa-row">
            <span>Year Suffix</span>
            <span style={{ color: "var(--palette-azure)" }}>Avoidable</span>
          </div>
        </div>
      </div>
    </div>
  );
}
