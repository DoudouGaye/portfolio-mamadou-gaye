import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { MdEmail, MdPhone } from "react-icons/md";
import { PROFILE } from "../data/portfolio";
import "./styles/SocialIcons.css";

const SocialIcons = () => {
  return (
    <aside className="social-rail" aria-label="Liens de contact rapides">
      <a
        href={PROFILE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn — Mamadou Gaye"
      >
        <FaLinkedinIn />
      </a>
      <a
        href={PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <FaWhatsapp />
      </a>
      <a
        href={`mailto:${PROFILE.email}`}
        aria-label="Envoyer un email"
        title={PROFILE.email}
      >
        <MdEmail />
      </a>
      <a
        href={`tel:${PROFILE.phone}`}
        aria-label="Appeler"
        title={PROFILE.phoneFormatted}
      >
        <MdPhone />
      </a>
      <span className="social-rail-line" aria-hidden="true" />
    </aside>
  );
};

export default SocialIcons;
