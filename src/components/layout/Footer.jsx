import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column">
          <h3>KVK Power Systems</h3>
          <p>
            Delivering reliable electrical engineering solutions,
            automation systems, transformer installations, and industrial services.
          </p>
        </div>

        <div className="footer-column">
          <h3>Follow Us</h3>

          <ul>
            <li>
              <a
                href="https://wa.me/+91 9949595222"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </li>

            <li>
              <a
                href="https://www.instagram.com/electrical.tube/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact Info</h3>
          <p>📍 Hyderabad, Telangana</p>
          <p>📞 +91 9949595222</p>
          <p>✉ kvkpower.hyd@gmail.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 KVK Power Systems. All Rights Reserved.</p>

        <p className="developer">
          Website Designed & Developed By Sudheer Damera
        </p>
      </div>
    </footer>
  );
}

export default Footer;