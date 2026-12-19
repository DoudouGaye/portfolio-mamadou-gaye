import { TECH_STACK } from "../data/portfolio";
import "./styles/TechStack.css";

const TechStack = () => {
  return (
    <section className="section stack-section" id="stack">
      <div className="section-header center reveal">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" aria-hidden="true" />
          Technologies &amp; Outils
        </span>
        <h2 className="section-title">
          Ma stack <span className="gradient-text">technique</span>
        </h2>
        <p className="section-subtitle">
          Les langages, frameworks et bases de données que j'utilise pour donner
          vie à des applications web performantes et élégantes.
        </p>
      </div>

      <div className="stack-grid">
        {TECH_STACK.map((tech, index) => (
          <div
            className="stack-card glass-card reveal"
            key={tech.name}
            style={
              {
                "--tech-color": tech.color,
                transitionDelay: `${index * 45}ms`,
              } as React.CSSProperties
            }
          >
            <div className="stack-glow" aria-hidden="true" />
            <div className="stack-logo-wrap">
              <img src={tech.image} alt={tech.name} loading="lazy" />
            </div>
            <h3>{tech.name}</h3>
            <span>{tech.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
