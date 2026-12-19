import {
  MdCode,
  MdStorage,
  MdDesignServices,
  MdRocketLaunch,
} from "react-icons/md";
import { SERVICES, SkillService } from "../data/portfolio";
import "./styles/WhatIDo.css";

const SERVICE_ICONS: Record<SkillService["id"], React.ReactNode> = {
  frontend: <MdCode />,
  backend: <MdStorage />,
  design: <MdDesignServices />,
  solutions: <MdRocketLaunch />,
};

const WhatIDo = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section services-section" id="services">
      <div className="section-header center reveal">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" aria-hidden="true" />
          Expertise &amp; Services
        </span>
        <h2 className="section-title">
          Ce que je peux <span className="gradient-text">construire</span>
        </h2>
        <p className="section-subtitle">
          Une approche complète qui réunit esthétique soignée, architecture
          technique fiable et expérience utilisateur fluide.
        </p>
      </div>

      <div className="services-grid">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            className={`service-card glass-card accent-${service.accent} reveal`}
            onMouseMove={handleMouseMove}
          >
            <div className="service-spotlight" aria-hidden="true" />
            <div className="service-card-top">
              <div className="service-icon">{SERVICE_ICONS[service.id]}</div>
              <span className="service-index">{service.index}</span>
            </div>

            <h3>{service.title}</h3>
            <span className="service-subtitle">{service.subtitle}</span>
            <p className="service-desc">{service.description}</p>

            <div className="service-tags">
              {service.tags.map((tag) => (
                <span key={tag} className="service-tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhatIDo;
