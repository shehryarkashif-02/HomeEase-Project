// frontend/src/components/common/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FiHome, FiBriefcase, FiUsers, FiInfo, FiPhoneCall, FiShield, FiMail, FiMapPin } from "react-icons/fi";
import "../../styles/footer.css";

export default function Footer() {
  return (
    <footer className="he-footer">
      <div className="footer-container">
        {/* Column 1: Brand Info */}
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <span className="brand-badge">HE</span>
            <span className="brand-text">HomeEase</span>
          </div>
          <p className="footer-desc">
            Pakistan's premier household service platform. Connecting families with verified, trusted maids, cooks, drivers, and security guards.
          </p>
          <div className="trust-pill">
            <FiShield style={{ color: "#28cfc1" }} /> 100% CNIC & Document Verified Staff
          </div>
        </div>

        {/* Column 2: Quick Navigation */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/"><FiHome /> Home</Link></li>
            <li><Link to="/services"><FiBriefcase /> Services</Link></li>
            <li><Link to="/providers"><FiUsers /> Providers</Link></li>
            <li><Link to="/about"><FiInfo /> About Us</Link></li>
            <li><Link to="/contact"><FiPhoneCall /> Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div className="footer-col">
          <h4 className="footer-heading">Services</h4>
          <ul className="footer-links">
            <li><Link to="/services/maid">House Maid & Cleaning</Link></li>
            <li><Link to="/services/cook">Home Chef & Cooking</Link></li>
            <li><Link to="/services/driver">Personal & Family Driver</Link></li>
            <li><Link to="/services/security-guard">24/7 Security Guard</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact & Support</h4>
          <ul className="footer-contact-list">
            <li><FiPhoneCall className="fc-icon" /> 0301-5294310 / 0301-6456265</li>
            <li><FiMail className="fc-icon" /> support@homeease.pk</li>
            <li><FiMapPin className="fc-icon" /> Islamabad & Rawalpindi, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>© {new Date().getFullYear()} HomeEase Technologies. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/about">Privacy Policy</Link>
            <span className="dot">•</span>
            <Link to="/about">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
