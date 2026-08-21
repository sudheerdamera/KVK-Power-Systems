import { useEffect, useState } from "react";
import "./Hero.css";

import hero1 from "../../assets/images/hero/electrical-hero1.jpg";
import hero2 from "../../assets/images/hero/electrical-hero2.jpg";
import hero3 from "../../assets/images/hero/electrical-hero3.jpg";

function Hero() {
  const images = [hero1, hero2, hero3];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${images[currentImage]})`,
      }}
    >
      <div className="hero-overlay">
        <h1>
          Powering Industries with
          <br />
          Reliable Electrical Solutions
        </h1>

        <p>
          KVK Power Systems specializes in Industrial Automation,
          HT & LT Panels, Electrical Contracting, Solar Solutions,
          and Annual Maintenance Services.
        </p>

        <div className="hero-buttons">
          <button>Explore Services</button>
          <button>Request Quote</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;