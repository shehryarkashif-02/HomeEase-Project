import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import hero3dImg from '../assets/images/home_3d_hero.jpg';
import '../styles/herosection.css';

function HeroSection() {
  const navigate = useNavigate();
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX((-y / rect.height) * 20);
    setRotateY((x / rect.width) * 20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <section className="hero-wrapper">
      <div className="hero-container">
        {/* Left Column: Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-badge">
            <span>✨ #1 Household Service Platform</span>
          </div>

          <h1 className="hero-title">
            Reliable Home Services <br />
            <span className="gradient-text">At Your Doorstep</span>
          </h1>

          <p className="hero-subtitle">
            Book verified maids, experienced chefs, trusted drivers, and trained security guards effortlessly with instant confirmation.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => navigate('/signup')}>
              Get Started Free ➔
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/services')}>
              Explore Services
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h4>1,200+</h4>
              <p>Verified Professionals</p>
            </div>
            <div className="stat-item">
              <h4>4.9 ★</h4>
              <p>Average Rating</p>
            </div>
            <div className="stat-item">
              <h4>100%</h4>
              <p>Guaranteed Satisfaction</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 3D Parallax Card */}
        <div
          className="hero-3d-stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            className="hero-3d-card"
            style={{
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src={hero3dImg} alt="HomeEase 3D Services" className="hero-3d-image" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
