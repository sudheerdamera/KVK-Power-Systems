import "./About.css";
import aboutImage from "../../assets/images/about/about.jpg";

function HomeAbout() {
  return (
    <section className="about">
      <div className="about-container">

        <div className="about-image">
          <img src={aboutImage} alt="About KVK Power Systems" />
        </div>

        <div className="about-content">

          <h5>ABOUT OUR COMPANY</h5>

          <h2>KVK Power Systems</h2>

          <p>
            KVK Power Systems is a trusted electrical engineering company
            delivering innovative industrial automation, HT & LT Panels,
            Electrical Contracting, Solar Solutions, Transformer Services,
            and Annual Maintenance across multiple industries.
          </p>

          <ul>

            <li>✔ Industrial Automation</li>

            <li>✔ HT & LT Panels</li>

            <li>✔ Electrical Contracting</li>

            <li>✔ Solar Power Solutions</li>

            <li>✔ Transformer Services</li>

            <li>✔ Annual Maintenance</li>

          </ul>

          <button>
            Read More
          </button>

        </div>

      </div>
    </section>
  );
}

export default HomeAbout;