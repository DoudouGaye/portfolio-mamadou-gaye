import { ProjectItem } from "../data/portfolio";

interface WorkImageProps {
  project: ProjectItem;
}

const WorkImage = ({ project }: WorkImageProps) => {
  return (
    <div
      className="project-preview"
      style={{ background: project.gradient }}
      aria-hidden="true"
    >
      <div className="preview-grid-overlay" />

      {project.mockupType === "dashboard" && (
        <div className="mock-frame mock-dashboard">
          <div className="mock-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-stats-row">
            <div className="mock-stat">
              <small>Croissance</small>
              <strong>+42%</strong>
            </div>
            <div className="mock-stat">
              <small>Projets</small>
              <strong>24</strong>
            </div>
            <div className="mock-stat">
              <small>Score</small>
              <strong>98/100</strong>
            </div>
          </div>
          <div className="mock-bars">
            {[42, 68, 55, 86, 62, 95, 78].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      )}

      {project.mockupType === "campus" && (
        <div className="mock-frame mock-campus">
          <div className="mock-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-campus-body">
            <div className="mock-campus-chip">SUPdeCO • Hub</div>
            <div className="mock-line w-85" />
            <div className="mock-line w-60" />
            <div className="mock-pill-row">
              <span>Cours</span>
              <span>Groupes</span>
              <span>Événements</span>
            </div>
            <div className="mock-avatar-stack">
              <i />
              <i />
              <i />
              <i />
              <small>+18 membres</small>
            </div>
          </div>
        </div>
      )}

      {project.mockupType === "ecommerce" && (
        <div className="mock-frame mock-shop">
          <div className="mock-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-shop-grid">
            <div className="mock-prod">
              <div className="mock-prod-img p1" />
              <div className="mock-line w-70" />
              <div className="mock-line w-40 accent" />
            </div>
            <div className="mock-prod">
              <div className="mock-prod-img p2" />
              <div className="mock-line w-70" />
              <div className="mock-line w-40 accent" />
            </div>
            <div className="mock-prod">
              <div className="mock-prod-img p3" />
              <div className="mock-line w-70" />
              <div className="mock-line w-40 accent" />
            </div>
          </div>
        </div>
      )}

      {project.mockupType === "portfolio" && (
        <div className="mock-frame mock-ui">
          <div className="mock-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-ui-grid">
            <div className="mock-swatch-row">
              <b style={{ background: "#a78bfa" }} />
              <b style={{ background: "#22d3ee" }} />
              <b style={{ background: "#f472b6" }} />
              <b style={{ background: "#34d399" }} />
            </div>
            <div className="mock-ui-buttons">
              <span className="uib-primary">Primary</span>
              <span className="uib-ghost">Outline</span>
            </div>
            <div className="mock-line w-85" />
            <div className="mock-line w-60" />
          </div>
        </div>
      )}

      {project.mockupType === "chat" && (
        <div className="mock-frame mock-chat">
          <div className="mock-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-chat-body">
            <div className="bubble left">Salut l'équipe, la maquette est prête !</div>
            <div className="bubble right">Top, je lance l'intégration React 🚀</div>
            <div className="bubble left short">Parfait, on valide ce soir.</div>
          </div>
        </div>
      )}

      {project.mockupType === "finance" && (
        <div className="mock-frame mock-finance">
          <div className="mock-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-balance">
            <small>Objectif épargne</small>
            <strong>78% atteint</strong>
            <div className="mock-progress">
              <span />
            </div>
          </div>
          <div className="mock-tx">
            <span className="mock-line w-60" />
            <b className="tx-pos">+25 000</b>
          </div>
          <div className="mock-tx">
            <span className="mock-line w-40" />
            <b className="tx-neg">-8 500</b>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkImage;
