import { Link } from 'react-router-dom';
import '../styles/footer.css'; // separate CSS file

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT: Page Links */}
        <div className="footer-section">
          <h3 className="footer-logo">HomeEase</h3>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* DIVIDER */}
        <div className="footer-divider"></div>

        {/* RIGHT: Social & Support */}
        <div className="footer-section">
          <h3>Support & Social</h3>
          <a href="#">📸 Instagram</a>
          <a href="#">🎵 TikTok</a>
          <a href="#">📘 Facebook</a>
          <a href="mailto:info@homeease.com">✉️ Email</a>
          <a href="#">🛠️ Support</a>
        </div>

      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} HomeEase — Islamabad & Rawalpindi
      </p>
    </footer>
  );
}

export default Footer;
