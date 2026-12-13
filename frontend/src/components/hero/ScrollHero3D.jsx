// frontend/src/components/hero/ScrollHero3D.jsx
import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiCheckCircle, FiShield, FiStar, FiArrowRight, FiUsers, FiAward } from "react-icons/fi";
import hero3dImg from "../../assets/images/home_3d_hero.jpg";
import "../../styles/herosection.css";

export default function ScrollHero3D() {
  const navigate = useNavigate();
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  // Parallax Scroll Transform Animations
  const yText = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={targetRef} className="hero-wrapper">
      <motion.div className="hero-container" style={{ opacity: opacityHero }}>
        {/* Left Headline & CTAs */}
        <motion.div style={{ y: yText }} className="hero-text-content">
          <div className="hero-badge">
            <FiShield style={{ color: "#28cfc1" }} />
            <span>#1 Verified Home Service Platform in Pakistan</span>
          </div>

          <h1 className="hero-title">
            Reliable Home Staff <br />
            <span className="gradient-text">At Your Doorstep</span>
          </h1>

          <p className="hero-subtitle">
            Find and hire CNIC-verified domestic maids, expert chefs, trusted drivers, and 24/7 security guards with instant booking confirmation.
          </p>

          <div className="hero-actions">
            <button className="he-btn he-btn-primary" onClick={() => navigate("/signup")}>
              Get Started Free <FiArrowRight />
            </button>
            <button className="he-btn he-btn-outline" onClick={() => navigate("/services")}>
              Explore All Services
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h4>1,200+</h4>
              <p><FiUsers style={{ verticalAlign: "middle" }} /> Verified Staff</p>
            </div>
            <div className="stat-item">
              <h4>4.9 ★</h4>
              <p><FiStar style={{ color: "#f59e0b", verticalAlign: "middle" }} /> Rating (5k+ Reviews)</p>
            </div>
            <div className="stat-item">
              <h4>100%</h4>
              <p><FiAward style={{ verticalAlign: "middle" }} /> CNIC Guaranteed</p>
            </div>
          </div>
        </motion.div>

        {/* Right 3D Scroll Animated Parallax Stage */}
        <motion.div
          className="hero-3d-stage"
          style={{
            y: yImage,
            scale: scaleImage,
            rotateX: rotateX
          }}
        >
          <div className="hero-3d-card">
            <img src={hero3dImg} alt="HomeEase 3D Smart Home" className="hero-3d-image" />
            
            {/* Floating Micro UI Badges */}
            <motion.div
              className="floating-micro-card micro-card-1"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <FiCheckCircle style={{ color: "#22c55e", fontSize: "20px" }} />
              <div>
                <strong>Fatima Bibi</strong>
                <span>Verified House Maid • 4.9★</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-micro-card micro-card-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            >
              <FiShield style={{ color: "#28cfc1", fontSize: "20px" }} />
              <div>
                <strong>CNIC Verified</strong>
                <span>Islamabad & Rawalpindi</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
