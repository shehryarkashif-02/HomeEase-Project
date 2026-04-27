import React from 'react';
import "../styles/home.css";

const Home = () => {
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

      <section className="hero">
        <h1>Reliable Home Services at Your Doorstep</h1>
        <p>Find trusted maids, cooks, drivers, and security guards with minimal effort.</p>
        <button className="cta-button">Get Started</button>
      </section>

      <section className="services-preview">
        <h2>Our Services</h2>
        <div className="service-cards">
          <div className="card"><h3>Cook</h3><p>Experienced cooks for home-made meals.</p></div>
          <div className="card"><h3>Maid</h3><p>Household cleaning and assistance.</p></div>
          <div className="card"><h3>Driver</h3><p>Personal and family drivers.</p></div>
          <div className="card"><h3>Security Guard</h3><p>Trusted house & office security.</p></div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 HomeEase — Islamabad & Rawalpindi</p>
      </footer>
    </div>
  );
};

export default Home;