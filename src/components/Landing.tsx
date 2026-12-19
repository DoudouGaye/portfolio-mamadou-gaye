import { useEffect, useRef, useState } from "react";
import { FaLinkedinIn, FaReact, FaNodeJs } from "react-icons/fa6";
import { SiTypescript, SiNextdotjs } from "react-icons/si";
import { MdArrowDownward, MdArrowOutward, MdEmail, MdPhone } from "react-icons/md";
import { PROFILE } from "../data/portfolio";
import "./styles/Landing.css";

const Landing = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [fadeRole, setFadeRole] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFadeRole(false);
      window.setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
        setFadeRole(true);
      }, 260);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1100px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateZ(0)`;
  };

  const resetTilt = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(1100px) rotateY(0deg) rotateX(0deg) translateZ(0)";
    }
  };

  return (
    <section className="hero-section" id="top">
      <div className="hero-grid">
        {/* Left editorial column */}
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>
              {PROFILE.status} • {PROFILE.location}
            </span>
          </div>

          <p className="hero-greeting">Bonjour, je suis</p>

          <h1 className="hero-name">
            {PROFILE.firstName}
            <br />
            <span className="gradient-text">{PROFILE.lastName}</span>
          </h1>

          <div className="hero-role-row">
            <span className="hero-role-prefix">&lt;</span>
            <span
              className={`hero-role-text ${fadeRole ? "is-in" : "is-out"}`}
            >
              {PROFILE.roles[roleIndex]}
            </span>
            <span className="hero-role-prefix">/&gt;</span>
          </div>

          <p className="hero-bio">{PROFILE.heroBio}</p>

          <div className="hero-actions">
            <a href="#work" className="btn-primary">
              <span>Voir mes projets</span>
              <MdArrowOutward />
            </a>
            <a href="#contact" className="btn-secondary">
              <span>Me contacter</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-icon-btn"
              aria-label="Profil LinkedIn de Mamadou Gaye"
              title="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
          </div>

          <div className="hero-contact-strip">
            <a href={`mailto:${PROFILE.email}`} className="hero-strip-item">
              <MdEmail />
              <span>{PROFILE.email}</span>
            </a>
            <span className="hero-strip-sep" aria-hidden="true" />
            <a href={`tel:${PROFILE.phone}`} className="hero-strip-item">
              <MdPhone />
              <span>{PROFILE.phoneFormatted}</span>
            </a>
          </div>
        </div>

        {/* Right visual showcase */}
        <div
          className="hero-visual"
          onMouseMove={handleTilt}
          onMouseLeave={resetTilt}
        >
          <div className="hero-visual-halo" aria-hidden="true" />

          {/* Floating tech pills */}
          <div className="hero-float hero-float-1" aria-hidden="true">
            <FaReact className="ico-react" />
            <span>React</span>
          </div>
          <div className="hero-float hero-float-2" aria-hidden="true">
            <SiTypescript className="ico-ts" />
            <span>TypeScript</span>
          </div>
          <div className="hero-float hero-float-3" aria-hidden="true">
            <FaNodeJs className="ico-node" />
            <span>Node.js</span>
          </div>
          <div className="hero-float hero-float-4" aria-hidden="true">
            <SiNextdotjs className="ico-next" />
            <span>Next.js</span>
          </div>

          <div className="hero-showcase-stack" ref={cardRef}>
            {/* IDE Window Card */}
            <div className="hero-code-card glass-card">
              <div className="code-card-head">
                <div className="code-dots" aria-hidden="true">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>
                <span className="code-filename">mamadou.profile.ts</span>
                <span className="code-live">LIVE</span>
              </div>

              <pre className="code-body">
                <code>
                  <span className="tk-kw">const</span>{" "}
                  <span className="tk-var">developer</span>{" "}
                  <span className="tk-op">=</span> {"{\n"}
                  {"  "}<span className="tk-key">name</span>:{" "}
                  <span className="tk-str">"Mamadou Gaye"</span>,{"\n"}
                  {"  "}<span className="tk-key">school</span>:{" "}
                  <span className="tk-str">"SUPdeCO Dakar"</span>,{"\n"}
                  {"  "}<span className="tk-key">location</span>:{" "}
                  <span className="tk-str">"Dakar, Sénégal"</span>,{"\n"}
                  {"  "}<span className="tk-key">focus</span>: [{"\n"}
                  {"    "}<span className="tk-str">"Full-Stack"</span>,{" "}
                  <span className="tk-str">"UI/UX"</span>,{"\n"}
                  {"    "}<span className="tk-str">"Creative Web"</span>{"\n"}
                  {"  "}],{"\n"}
                  {"  "}<span className="tk-key">available</span>:{" "}
                  <span className="tk-bool">true</span>,{"\n"}
                  {"  "}<span className="tk-key">contact</span>:{" "}
                  <span className="tk-str">"dudugaye24@gmail.com"</span>{"\n"}
                  {"}"};<span className="code-caret" aria-hidden="true" />
                </code>
              </pre>
            </div>

            {/* Mini Bento Metrics */}
            <div className="hero-mini-grid">
              <div className="hero-mini-card glass-card">
                <span className="mini-kicker">Campus</span>
                <strong>SUPdeCO Dakar</strong>
                <span className="mini-sub">Esprit d'équipe &amp; projets</span>
              </div>
              <div className="hero-mini-card glass-card mini-accent">
                <span className="mini-kicker">Contact direct</span>
                <strong>LinkedIn • Email</strong>
                <span className="mini-sub">Réponse rapide garantie</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label="Défiler vers À propos">
        <span>Découvrir</span>
        <MdArrowDownward />
      </a>
    </section>
  );
};

export default Landing;
