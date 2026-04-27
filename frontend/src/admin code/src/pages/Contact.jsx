import React from 'react';
import "../styles/contact.css";

const Contact = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">HomeEase</div>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/login">Login</a></li>
          <li><a href="/signup">Signup</a></li>
        </ul>
      </nav>

      <section className="contact-header">
        <h1>Get In Touch</h1>
        <p>We'd love to hear from you</p>
      </section>

      <section className="contact-content">
        <div className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message" rows="5"></textarea>
          <button>Send Message</button>
        </div>
        <div className="contact-info">
          <h3>Contact Info</h3>
          <p><strong>Phone 1:</strong> 0301-5294310</p>
          <p><strong>Phone 2:</strong> 0301-6456265</p>
          <p><strong>Timings:</strong> Mon-Sat 9:00 am - 10:00 pm</p>
          <p><strong>Email:</strong> info@homeease.com</p>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 HomeEase — Islamabad & Rawalpindi</p>
      </footer>
    </div>
  );
};

export default Contact;