import React from 'react';
import "../styles/about.css";

const About = () => {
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

      <section className="about-header">
        <h1>About HomeEase</h1>
        <p>Your trusted partner for home services</p>
      </section>

      <section className="mission-vision">
        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>To connect families with trusted service providers effortlessly.</p>
        </div>
        <div className="vision-card">
          <h2>Our Vision</h2>
          <p>To become the most reliable home service platform in Pakistan.</p>
        </div>
      </section>

      <section className="what-we-do">
        <h2>What We Do</h2>
        <p>We provide verified maids, cooks, drivers, and security guards for your home and office needs.</p>
      </section>

      <footer className="footer">
        <p>© 2026 HomeEase — Islamabad & Rawalpindi</p>
      </footer>
    </div>
  );
};

export default About;