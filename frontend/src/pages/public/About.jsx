// frontend/src/pages/public/About.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiTarget,
  FiAward,
  FiShield,
  FiCheckCircle,
  FiFileText,
  FiUserCheck,
  FiSliders,
  FiActivity,
  FiArrowRight,
  FiUsers,
} from "react-icons/fi";
import Footer from "../../components/common/Footer";
import aboutHeroImg from "../../assets/images/about_hero.jpg";
import storyImg from "../../assets/images/hero-bg.jpg";
import verificationBgImg from "../../assets/images/hero.jpeg";
import "../../styles/services.css";

export default function About() {
  const navigate = useNavigate();

  const metrics = [
    { label: "Satisfied Homes", value: "5,000+" },
    { label: "Verified Helpers", value: "1,200+" },
    { label: "Cities Active", value: "Islamabad & Rawalpindi" },
    { label: "Customer Rating", value: "4.9 / 5.0" },
  ];

  const pillars = [
    {
      icon: FiTarget,
      title: "Our Mission",
      description:
        "To connect Pakistani households with trusted, verified, and background-checked service staff effortlessly—eliminating uncertainty from domestic hiring.",
    },
    {
      icon: FiAward,
      title: "Our Vision",
      description:
        "To set the national benchmark for domestic employment through digital verification, dignified working conditions, fair wages, and total reliability.",
    },
    {
      icon: FiShield,
      title: "What We Guarantee",
      description:
        "Mandatory CNIC verification, transparent upfront pricing, instant booking confirmation, real-time attendance tracking, and a free replacement guarantee.",
    },
  ];

  const verificationSteps = [
    {
      num: "01",
      icon: FiFileText,
      title: "CNIC & Identity Audit",
      desc: "Every applicant submits valid CNIC and residential documentation verified before profile activation.",
    },
    {
      num: "02",
      icon: FiUserCheck,
      title: "Background & Reference Check",
      desc: "Previous employment history, character references, and neighborhood records are thoroughly reviewed.",
    },
    {
      num: "03",
      icon: FiSliders,
      title: "Skill & Etiquette Screening",
      desc: "Helpers are evaluated on practical household standards, hygiene, punctuality, and communication.",
    },
    {
      num: "04",
      icon: FiActivity,
      title: "Ongoing Quality Tracking",
      desc: "Digital attendance logs and verified family reviews keep service standards consistently high.",
    },
  ];

  const storyHighlights = [
    "100% digital onboarding with verified CNIC records",
    "Direct transparent rates with zero middleman markups",
    "Dedicated local support across Islamabad & Rawalpindi",
    "Respectful, fair employment standards for domestic workers",
  ];

  return (
    <div className="services-page-wrapper">
      {/* Full-Bleed Photo Hero Banner */}
      <section className="services-hero-banner" style={{ minHeight: "340px" }}>
        <img src={aboutHeroImg} alt="About HomeEase" className="services-hero-img" />
        <div className="services-hero-overlay" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="services-hero-content"
        >
          <h1>Empowering Homes with Trusted Care</h1>
          <p>
            Building safer, more dependable connections between modern households and verified domestic professionals.
          </p>
        </motion.div>
      </section>

      {/* Metrics Strip */}
      <section style={styles.metricsSection}>
        <div className="public-section-inner">
          <div style={styles.metricsGrid}>
            {metrics.map((m, idx) => (
              <motion.div
                key={m.label}
                style={styles.metricCard}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <h2 style={styles.metricVal}>{m.value}</h2>
                <p style={styles.metricLabel}>{m.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="about-story-section">
        <div className="public-section-inner">
          <div className="about-story-grid">
            <motion.div
              className="about-story-media"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <img src={storyImg} alt="Modern HomeEase Household" className="about-story-img" />
            </motion.div>

            <motion.div
              className="about-story-content"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <span className="section-eyebrow">OUR STORY</span>
              <h2 className="section-heading-lg" style={{ textAlign: "left" }}>
                Redefining How Families Hire Domestic Staff
              </h2>
              <p className="about-story-para">
                For years, finding trustworthy household help in Islamabad and Rawalpindi meant relying on unverified word-of-mouth referrals, unpredictable availability, and zero accountability.
              </p>
              <p className="about-story-para">
                HomeEase was created to change that experience completely. By combining strict CNIC verification, structured digital booking, and transparent attendance management, we give families peace of mind while empowering skilled domestic staff with steady, dignified careers.
              </p>

              <div className="about-checklist">
                {storyHighlights.map((item) => (
                  <div key={item} className="about-check-item">
                    <FiCheckCircle className="about-check-icon" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="services-preview-section">
        <div className="public-section-inner">
          <div className="section-header-center">
            <span className="section-eyebrow">WHO WE ARE</span>
            <h2 className="section-heading-lg">Core Pillars of Trust</h2>
            <p className="section-subtext">
              Why thousands of families rely on HomeEase for everyday household peace of mind.
            </p>
          </div>

          <div className="testimonials-grid">
            {pillars.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  className="why-feature-card"
                  style={{ background: "#ffffff" }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <div className="why-feature-icon">
                    <Icon />
                  </div>
                  <h3 className="why-feature-title">{card.title}</h3>
                  <p className="why-feature-desc">{card.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Verification Process (Dark Emerald Glass with Background Image) */}
      <section
        className="how-it-works-section"
        style={{ backgroundImage: `url(${verificationBgImg})` }}
      >
        <div className="how-it-works-overlay" />
        <div className="public-section-inner relative-z">
          <div className="section-header-center light">
            <span className="section-eyebrow gold">SAFETY FIRST</span>
            <h2 className="section-heading-lg light">Our 4-Step Screening Standard</h2>
            <p className="section-subtext light">
              Every service provider on HomeEase passes a thorough verification workflow before accepting their first booking.
            </p>
          </div>

          <div className="why-features-grid">
            {verificationSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  className="how-step-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="how-step-top">
                    <div className="how-step-icon">
                      <Icon />
                    </div>
                    <span className="how-step-num">{step.num}</span>
                  </div>
                  <h3 className="how-step-title">{step.title}</h3>
                  <p className="how-step-desc">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dual Audience CTA Section */}
      <section className="why-choose-section">
        <div className="public-section-inner">
          <div className="dual-cta-grid">
            <div className="dual-cta-card">
              <span className="section-eyebrow">FOR FAMILIES</span>
              <h3 className="dual-cta-title">Looking for Reliable Home Staff?</h3>
              <p className="dual-cta-desc">
                Browse verified maids, chefs, drivers, and security guards ready to assist your household today.
              </p>
              <button
                type="button"
                className="hero-cta-primary"
                onClick={() => navigate("/providers")}
              >
                <FiUsers />
                <span>Browse Providers</span>
                <FiArrowRight />
              </button>
            </div>

            <div className="dual-cta-card dark">
              <span className="section-eyebrow gold">FOR PROFESSIONALS</span>
              <h3 className="dual-cta-title light">Want to Work With HomeEase?</h3>
              <p className="dual-cta-desc light">
                Register as a verified domestic professional and connect with respectful families offering stable monthly income.
              </p>
              <button
                type="button"
                className="hero-cta-primary"
                onClick={() => navigate("/signup")}
              >
                <span>Join as a Provider</span>
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  metricsSection: {
    padding: "48px 24px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
  },
  metricsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "24px",
    textAlign: "center",
  },
  metricCard: {
    padding: "22px",
    borderRadius: "18px",
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
  },
  metricVal: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#00796b",
    margin: "0 0 6px 0",
  },
  metricLabel: {
    fontSize: "13.5px",
    color: "#64748b",
    fontWeight: "600",
    margin: 0,
  },
};
