// frontend/src/components/hero/ScrollHero3D.jsx
import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import heroBgImg from "../../assets/images/hero-bg.jpg";
import "../../styles/herosection.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function ScrollHero3D() {
  const navigate = useNavigate();
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  // Smooth parallax depth on scroll
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={targetRef} className="hero-wrapper">
      {/* Full-Bleed Architectural Background Image with Parallax & Ken Burns */}
      <motion.div
        className="hero-bg-layer"
        style={{ y: bgY, scale: bgScale }}
        initial={{ scale: 1.1, opacity: 0.4 }}
        animate={{ scale: 1.03, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={heroBgImg}
          alt="Luxury Modern Home Interior"
          className="hero-bg-image"
        />
      </motion.div>

      {/* Atmospheric Multi-Layer Overlays & Ambient Glows */}
      <div className="hero-bg-overlay" />
      <motion.div
        className="hero-glow hero-glow-gold"
        animate={{ opacity: [0.28, 0.5, 0.28], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main Hero Content - Left-aligned, Right Side Clean & Open */}
      <motion.div
        className="hero-container"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className="hero-text-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            Reliable Home Staff
            <span className="hero-title-line">At Your Doorstep</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            Experience effortless living with thoroughly vetted household
            professionals from skilled housekeepers and personal chefs to
            dependable drivers and round-the-clock security, ready whenever
            your family needs them.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div variants={itemVariants} className="hero-actions">
            <motion.button
              type="button"
              className="hero-cta-primary"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/signup")}
            >
              <span>Get Started Free</span>
              <FiArrowRight className="hero-cta-arrow" />
            </motion.button>

            <motion.button
              type="button"
              className="hero-cta-secondary"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/services")}
            >
              Explore All Services
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
