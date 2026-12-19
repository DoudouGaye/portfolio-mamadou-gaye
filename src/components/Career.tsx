import { TIMELINE } from "../data/portfolio";
import "./styles/Career.css";

const Career = () => {
  return (
    <section className="section career-section" id="career">
      <div className="section-header center reveal">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" aria-hidden="true" />
          Parcours &amp; Dynamique
        </span>
        <h2 className="section-title">
          Mon parcours <span className="gradient-text">&amp; objectifs</span>
        </h2>
        <p className="section-subtitle">
          Un chemin construit entre formation académique à SUPdeCO Dakar,
          pratique intensive du développement web et ouverture aux nouvelles
          collaborations.
        </p>
      </div>

      <div className="timeline-wrap">
        <div className="timeline-spine" aria-hidden="true" />

        {TIMELINE.map((item, idx) => (
          <div
            className={`timeline-item reveal ${idx % 2 === 1 ? "is-alt" : ""}`}
            key={item.role}
          >
            <div
              className={`timeline-node ${item.active ? "is-active" : ""}`}
              aria-hidden="true"
            />

            <article className="timeline-card glass-card">
              <div className="timeline-card-head">
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-org">{item.organization}</span>
              </div>

              <h3>{item.role}</h3>
              <p>{item.description}</p>

              <div className="timeline-badges">
                {item.badges.map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Career;
