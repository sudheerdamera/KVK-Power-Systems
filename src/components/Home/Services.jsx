import "./services.css";

import automation from "../../assets/images/services/automation.jpg";
import panel from "../../assets/images/services/panel.jpg";
import solar from "../../assets/images/services/solar.jpg";
import maintenance from "../../assets/images/services/maintenance.jpg";
import contracting from "../../assets/images/services/contracting.jpg";
import transformer from "../../assets/images/services/transformer.jpg";

const services = [
  {
    title: "Industrial Automation",
    image: automation,
    description:
      "Advanced PLC, SCADA and Industrial Automation Solutions for Smart Manufacturing.",
  },
  {
    title: "HT & LT Panels",
    image: panel,
    description:
      "Design, Manufacturing and Installation of High Quality Electrical Control Panels.",
  },
  {
    title: "Solar Power Solutions",
    image: solar,
    description:
      "Commercial and Industrial Rooftop Solar Systems with Maximum Efficiency.",
  },
  {
    title: "Annual Maintenance",
    image: maintenance,
    description:
      "Preventive Maintenance Services to Ensure Reliable Electrical Operations.",
  },
  {
    title: "Electrical Contracting",
    image: contracting,
    description:
      "Complete Electrical Contracting Services for Industries and Commercial Buildings.",
  },
  {
    title: "Transformer Services",
    image: transformer,
    description:
      "Installation, Testing, Repair and Maintenance of Distribution Transformers.",
  },
];

function Services() {
  return (
    <section className="services">
      <div className="container">

        <div className="section-title">
          <h2>Our Services</h2>
          <p>
            Complete Electrical Engineering Solutions for Industrial,
            Commercial and Government Projects.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <img
                src={service.image}
                alt={service.title}
                className="service-image"
              />

              <div className="service-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <button className="service-btn">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;