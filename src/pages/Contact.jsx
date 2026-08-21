import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <div className="contact-container">

        <div className="contact-info">
          <h2>Contact Us</h2>

          <div className="info-box">
            <h4>Address</h4>
            <p> H.No.7-075/A/322P, Subash Nagar, Jeedimetla, Qutubullapur, Medchal-Malkajgiri,Hyderabad, Telangana, India</p>
          </div>

          <div className="info-box">
            <h4>Phone</h4>
            <p>+91 9949595222</p>
          </div>

          <div className="info-box">
            <h4>Email</h4>
            <p>kvkpower.hyd@gmail.com</p>
          </div>

          <div className="info-box">
            <h4>Working Hours</h4>
            <p>Mon - Sat : 9:00 AM - 6:00 PM</p>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Message</h2>

          <form>
            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <input type="text" placeholder="Phone Number" />

            <input type="text" placeholder="Subject" />

            <textarea
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;