import { useEffect, useState } from "react";
import { MdCheckCircle } from "react-icons/md";
import { PROJECTS } from "../data/portfolio";
import AmbientBackground from "./AmbientBackground";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import TechMarquee from "./TechMarquee";
import TechStack from "./TechStack";
import WhatIDo from "./WhatIDo";
import Work from "./Work";

const MainContainer = () => {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <AmbientBackground />
      <Cursor />
      <Navbar />
      <SocialIcons />

      <main className="main-content">
        <Landing />
        <TechMarquee />
        <About />
        <div className="section-divider" aria-hidden="true" />
        <WhatIDo />
        <div className="section-divider" aria-hidden="true" />
        <Career />
        <div className="section-divider" aria-hidden="true" />
        <Work projects={PROJECTS} />
        <div className="section-divider" aria-hidden="true" />
        <TechStack />
        <div className="section-divider" aria-hidden="true" />
        <Contact onNotify={showToast} />
      </main>

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <MdCheckCircle style={{ color: "#34d399", fontSize: "1.1rem" }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

export default MainContainer;
