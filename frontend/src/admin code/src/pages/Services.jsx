import React from 'react';
import '../styles/services.css';
import { Link } from 'react-router-dom';

const Services = () => {
  const servicesList = [
    {
      id: 1,
      name: 'Cook',
      description: 'Experienced cooks for home-made local and continental meals.',
      icon: '👨‍🍳'
    },
    {
      id: 2,
      name: 'Maid',
      description: 'Daily household cleaning and assistance.',
      icon: '🧹'
    },
    {
      id: 3,
      name: 'Driver',
      description: 'Personal and family drivers.',
      icon: '🚗'
    },
    {
      id: 4,
      name: 'Security Guard',
      description: 'Trusted house & office security.',
      icon: '🛡️'
    }
  ];

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">HomeEase</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/signup">Signup</Link></li>
        </ul>
      </nav>

      {/* Services Header */}
      <section className="services-header">
        <h1>Our Services</h1>
        <p>Choose from our trusted home service professionals</p>
      </section>

      {/* Services Grid */}
      <section className="services-grid">
        {servicesList.map(service => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <Link to={`/services/${service.name.toLowerCase()}`}>
              <button>Login to Book</button>
            </Link>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 HomeEase — Islamabad & Rawalpindi</p>
      </footer>
    </div>
  );
};

export default Services;