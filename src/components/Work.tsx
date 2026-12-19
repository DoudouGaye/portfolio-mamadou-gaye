import { useEffect, useState } from "react";
import { MdArrowOutward, MdCheckCircle, MdClose } from "react-icons/md";
import {
  PROFILE,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
} from "./workHelpers";
import WorkImage from "./WorkImage";
import "./styles/Work.css";

const Work = ({ projects }: { projects: ProjectItem[] }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Tous");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "Tous"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selected) return;
    document.body.classList.add("modal-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section className="section work-section" id="work">
      <div className="section-header center reveal">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" aria-hidden="true" />
          Réalisations &amp; Concepts
        </span>
        <h2 className="section-title">
          Projets <span className="gradient-text">sélectionnés</span>
        </h2>
        <p className="section-subtitle">
          Une vitrine de concepts, prototypes et interfaces pensés pour démontrer
          mon approche visuelle, ergonomique et technique.
        </p>
      </div>

      <div className="work-filters reveal" role="tablist" aria-label="Filtrer les projets">
        {PROJECT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`filter-pill ${activeCategory === category ? "is-active" : ""}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="work-grid">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="project-card glass-card reveal is-visible"
            role="button"
            tabIndex={0}
            onClick={() => setSelected(project)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(project);
              }
            }}
          >
            <div className="project-preview-wrap">
              <WorkImage project={project} />
              <span className="project-index">{project.index}</span>
              <span className="project-open-btn" aria-hidden="true">
                <MdArrowOutward />
              </span>
            </div>

            <div className="project-body">
              <div className="project-meta">
                <span className="project-cat">{project.category}</span>
                <span className="project-badge">{project.badge}</span>
              </div>

              <h3>{project.title}</h3>
              <p>{project.tagline}</p>

              <div className="project-tools">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="project-modal glass-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Fermer la fenêtre projet"
              onClick={() => setSelected(null)}
            >
              <MdClose />
            </button>

            <div className="modal-preview-wrap">
              <WorkImage project={selected} />
            </div>

            <div className="modal-content">
              <div className="project-meta">
                <span className="project-cat">{selected.category}</span>
                <span className="project-badge">{selected.badge}</span>
              </div>

              <h3 id="project-modal-title">{selected.title}</h3>
              <p className="modal-desc">{selected.description}</p>

              <ul className="modal-features">
                {selected.features.map((feat) => (
                  <li key={feat}>
                    <MdCheckCircle />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="project-tools modal-tools">
                {selected.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>

              <div className="modal-actions">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `À propos du projet ${selected.title}`
                  )}`}
                  className="btn-primary"
                >
                  <span>Discuter de ce concept</span>
                  <MdArrowOutward />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>Mon LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
