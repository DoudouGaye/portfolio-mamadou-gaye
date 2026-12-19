import Marquee from "react-fast-marquee";
import { MARQUEE_ITEMS } from "../data/portfolio";

const TechMarquee = () => {
  return (
    <div className="marquee-band" aria-label="Technologies maîtrisées">
      <Marquee speed={42} gradient gradientColor="#06050b" gradientWidth={80} pauseOnHover>
        {MARQUEE_ITEMS.map((item) => (
          <span className="marquee-item" key={item}>
            <span className="marquee-star" aria-hidden="true" />
            <span>{item}</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default TechMarquee;
