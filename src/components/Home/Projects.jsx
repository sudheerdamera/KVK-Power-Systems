import "./Projects.css";

import automation from "../../assets/images/projects/automation-project.jpg";
import htInstallation from "../../assets/images/projects/ht-installation.jpg";
import solar from "../../assets/images/projects/solar-project.jpg";
import transformer from "../../assets/images/projects/transformer-project.jpg";

const projects = [
  {
    title: "Industrial Automation",
    image: automation,
    description:
      "Complete PLC & SCADA automation solutions for manufacturing industries.",
  },
  {
    title: "HT Panel Installation",
    image: htInstallation,
    description:
      "Supply, installation and commissioning of HT electrical panels.",
  },
  {
    title: "Solar Power Plant",
    image: solar,
    description:
      "Commercial and industrial rooftop solar power installations.",
  },
  {
    title: "Transformer Commissioning",
    image: transformer,
    description:
      "Installation, testing and commissioning of distribution transformers.",
  },
];

function Projects() {
  return (
    <section className="projects">
      <div className="projects-container">
        <div className="section-title">
          <h2>Our Projects</h2>
          <p>Some of our recently completed electrical projects.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <button className="project-btn">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;