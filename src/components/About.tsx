import { useEffect, useState } from "react";
import { MdClose, MdLocationOn, MdSchool, MdZoomOutMap } from "react-icons/md";
import { HIGHLIGHTS, PROFILE } from "../data/portfolio";
import "./styles/About.css";

const About = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.classList.add("modal-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen]);

  return (
    <section className="section about-section" id="about">
      <div className="section-header reveal">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" aria-hidden="true" />
          À propos de moi
        </span>
        <h2 className="section-title">
          {PROFILE.aboutTitle.split("mémorables")[0]}
          <span className="gradient-text">mémorables</span>.
        </h2>
      </div>

      <div className="about-bento">
        {/* Featured SUPdeCO Photo Card (16:9 full widescreen) */}
        <div
          className="about-photo-card glass-card reveal"
          role="button"
          tabIndex={0}
          aria-label="Agrandir la photo de la promotion SUPdeCO Dakar"
          onClick={() => setLightboxOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setLightboxOpen(true);
            }
          }}
        >
          <div className="about-photo-frame">
            <img
              src={PROFILE.campusPhoto}
              alt="Mamadou Gaye et ses camarades du Groupe SUPdeCO Dakar"
              loading="lazy"
            />
            <div className="about-photo-vignette" aria-hidden="true" />

            <div className="about-photo-top">
              <span className="photo-pill">
                <MdSchool />
                <span>{PROFILE.school}</span>
              </span>
              <span className="photo-zoom-btn" aria-hidden="true">
                <MdZoomOutMap />
                <span>Agrandir</span>
              </span>
            </div>

            <div className="about-photo-caption">
              <div className="photo-caption-text">
                <strong>Esprit d'équipe &amp; Promotion SUPdeCO</strong>
                <span>
                  <MdLocationOn />
                  {PROFILE.location}
                </span>
              </div>
              <span className="photo-badge-tag">Campus</span>
            </div>
          </div>
        </div>

        {/* Bio / Story Card */}
        <div className="about-story-card glass-card reveal">
          <span className="story-kicker">Qui suis-je ?</span>
          <h3>{PROFILE.fullName}</h3>
          <div className="story-paragraphs">
            {PROFILE.aboutParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="story-values">
            <span>Créativité</span>
            <span>Rigueur</span>
            <span>Travail d'équipe</span>
            <span>Curiosité</span>
          </div>

          <div className="story-actions">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Voir mon LinkedIn
            </a>
            <a href="#contact" className="btn-secondary">
              Discuter d'un projet
            </a>
          </div>
        </div>
      </div>

      {/* Highlight Bento Stats */}
      <div className="about-highlights reveal">
        {HIGHLIGHTS.map((item) => (
          <div
            className={`highlight-card glass-card accent-${item.accent}`}
            key={item.label}
          >
            <span className="highlight-label">{item.label}</span>
            <strong className="highlight-value">{item.value}</strong>
            <span className="highlight-detail">{item.detail}</span>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo Groupe SUPdeCO Dakar"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="photo-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="Fermer l'image"
              onClick={() => setLightboxOpen(false)}
            >
              <MdClose />
            </button>
            <img
              src={PROFILE.campusPhoto}
              alt="Mamadou Gaye et ses camarades du Groupe SUPdeCO Dakar"
            />
            <p className="lightbox-caption">
              {PROFILE.school} • {PROFILE.location}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
