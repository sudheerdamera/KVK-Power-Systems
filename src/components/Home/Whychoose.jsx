import "./WhyChoose.css";
import whyImage from "../../assets/images/whychoose/whychoose.jpg";

function WhyChoose() {
  return (
    <section className="why">
      <div className="why-container">

        <div className="why-image">
          <img src={whyImage} alt="Why Choose Us" />
        </div>

        <div className="why-content">

          <h5>WHY CHOOSE US</h5>

          <h2>Why Choose KVK Power Systems?</h2>

          <p>
            We deliver high-quality electrical engineering solutions
            with innovation, safety, and customer satisfaction.
          </p>

          <div className="why-list">

            <div>✔ Experienced Engineers</div>

            <div>✔ High Quality Products</div>

            <div>✔ ISO Standard Quality</div>

            <div>✔ On-Time Project Delivery</div>

            <div>✔ 24×7 Technical Support</div>

            <div>✔ Customer Satisfaction</div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChoose;