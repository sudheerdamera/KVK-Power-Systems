import "./Clients.css";

import schneider from "../../assets/images/clients/schneider.png";
import siemens from "../../assets/images/clients/siemens.png";
import abb from "../../assets/images/clients/abb.png";
import lt from "../../assets/images/clients/lt.png";
import mitsubishi from "../../assets/images/clients/mitsubishi.png";
import delta from "../../assets/images/clients/delta.png";

const clients = [
  schneider,
  siemens,
  abb,
  lt,
  mitsubishi,
  delta,
];

function Clients() {
  return (
    <section className="clients">
      <div className="clients-container">

        <div className="section-title">
          <h2>Our Trusted Brands</h2>
          <p>We work with world-class electrical manufacturers.</p>
        </div>

        <div className="clients-grid">
          {clients.map((logo, index) => (
            <div className="client-card" key={index}>
              <img src={logo} alt="Brand Logo" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Clients;