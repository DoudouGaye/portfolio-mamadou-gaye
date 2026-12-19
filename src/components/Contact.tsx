import { useState } from "react";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import {
  MdArrowOutward,
  MdCheck,
  MdContentCopy,
  MdEmail,
  MdLocationOn,
  MdPhone,
  MdSend,
} from "react-icons/md";
import { PROFILE } from "../data/portfolio";
import "./styles/Contact.css";

interface ContactProps {
  onNotify: (message: string) => void;
}

const Contact = ({ onNotify }: ContactProps) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const copyValue = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(`${label} copié dans le presse-papiers !`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify(`Copie manuelle : ${value}`);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = subject.trim() || `Contact portfolio — ${name || "Nouveau message"}`;
    const body = [
      `Bonjour Mamadou,`,
      "",
      message.trim(),
      "",
      `— ${name.trim() || "Visiteur"}`,
      email.trim() ? `Email : ${email.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    onNotify("Ouverture de votre messagerie avec le message pré-rempli !");
  };

  return (
    <>
      <section className="section contact-section" id="contact">
        <div className="section-header center reveal">
          <span className="section-eyebrow">
            <span className="section-eyebrow-dot" aria-hidden="true" />
            Prenons contact
          </span>
          <h2 className="section-title">
            Construisons quelque chose de{" "}
            <span className="gradient-text">remarquable</span>
          </h2>
          <p className="section-subtitle">
            Disponible pour échanger autour d'un stage, d'une collaboration,
            d'un projet web ou simplement pour élargir mon réseau.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left direct contact cards */}
          <div className="contact-cards reveal">
            <div className="contact-card glass-card">
              <div className="contact-card-icon violet">
                <MdEmail />
              </div>
              <div className="contact-card-info">
                <span>Email</span>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </div>
              <button
                type="button"
                className="copy-btn"
                aria-label="Copier l'adresse email"
                onClick={() => copyValue("email", PROFILE.email, "Email")}
              >
                {copiedKey === "email" ? <MdCheck /> : <MdContentCopy />}
              </button>
            </div>

            <div className="contact-card glass-card">
              <div className="contact-card-icon cyan">
                <MdPhone />
              </div>
              <div className="contact-card-info">
                <span>Téléphone</span>
                <a href={`tel:${PROFILE.phone}`}>{PROFILE.phoneFormatted}</a>
              </div>
              <button
                type="button"
                className="copy-btn"
                aria-label="Copier le numéro de téléphone"
                onClick={() => copyValue("phone", PROFILE.phone, "Numéro")}
              >
                {copiedKey === "phone" ? <MdCheck /> : <MdContentCopy />}
              </button>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card glass-card is-link"
            >
              <div className="contact-card-icon blue">
                <FaLinkedinIn />
              </div>
              <div className="contact-card-info">
                <span>LinkedIn</span>
                <strong>{PROFILE.linkedinLabel}</strong>
              </div>
              <span className="copy-btn">
                <MdArrowOutward />
              </span>
            </a>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card glass-card is-link"
            >
              <div className="contact-card-icon emerald">
                <FaWhatsapp />
              </div>
              <div className="contact-card-info">
                <span>WhatsApp</span>
                <strong>Discuter directement</strong>
              </div>
              <span className="copy-btn">
                <MdArrowOutward />
              </span>
            </a>

            <div className="contact-location glass-card">
              <MdLocationOn />
              <span>
                {PROFILE.school} • {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Right email composer form */}
          <form className="contact-form glass-card reveal" onSubmit={handleSubmit}>
            <h3>Envoyer un message</h3>
            <p className="form-hint">
              Le formulaire ouvre votre application email avec votre message déjà
              prêt à être envoyé à <strong>{PROFILE.email}</strong>.
            </p>

            <div className="form-row">
              <label className="form-field">
                <span>Votre nom</span>
                <input
                  type="text"
                  required
                  placeholder="Ex: Awa Diop"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Votre email</span>
                <input
                  type="email"
                  required
                  placeholder="nom@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>

            <label className="form-field">
              <span>Sujet</span>
              <input
                type="text"
                placeholder="Opportunité de stage, projet web, collaboration..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                rows={4}
                required
                placeholder="Décrivez brièvement votre idée ou besoin..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <button type="submit" className="btn-primary form-submit">
              <MdSend />
              <span>Préparer l'email</span>
            </button>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="nav-logo-badge">{PROFILE.monogram}</span>
            <div>
              <strong>{PROFILE.fullName}</strong>
              <span>
                {PROFILE.school} • {PROFILE.location}
              </span>
            </div>
          </div>

          <div className="footer-links">
            <a href="#about">À propos</a>
            <a href="#services">Services</a>
            <a href="#work">Projets</a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </div>

          <p className="footer-copy">
            © {new Date().getFullYear()} {PROFILE.fullName}. Tous droits réservés.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Contact;
