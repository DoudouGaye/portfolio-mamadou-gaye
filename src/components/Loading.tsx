import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolio";
import "./styles/Loading.css";

interface LoadingProps {
  onComplete: () => void;
}

const Loading = ({ onComplete }: LoadingProps) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.body.classList.add("is-loading");
    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.random() * 14 + 10;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(() => {
            document.body.classList.remove("is-loading");
            onComplete();
          }, 480);
        }, 180);
      } else {
        setProgress(Math.round(current));
      }
    }, 65);

    return () => {
      window.clearInterval(interval);
      document.body.classList.remove("is-loading");
    };
  }, [onComplete]);

  return (
    <div
      className={`preloader ${exiting ? "preloader-exit" : ""}`}
      role="status"
      aria-label="Chargement du portfolio"
    >
      <div className="preloader-glow" />
      <div className="preloader-inner">
        <div className="preloader-mark">
          <span>{PROFILE.monogram}</span>
        </div>
        <div className="preloader-name">{PROFILE.fullName}</div>
        <div className="preloader-bar-wrap">
          <div
            className="preloader-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="preloader-meta">
          <span>Portfolio • {PROFILE.location}</span>
          <span className="preloader-pct">{progress}%</span>
        </div>
      </div>
    </div>
  );
};

export default Loading;
