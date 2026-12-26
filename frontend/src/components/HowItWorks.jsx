// frontend/src/components/HowItWorks.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiUserPlus, FiSliders, FiCalendar } from "react-icons/fi";
import heroBgImg from "../assets/images/hero-bg.jpg";
import "../styles/services.css";

function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: FiUserPlus,
      title: "Create Your Account",
      description:
        "Sign up in under a minute as a household employer or verified domestic professional.",
    },
    {
      num: "02",
      icon: FiSliders,
      title: "Select Your Service",
      description:
        "Browse CNIC-verified maids, chefs, drivers, and security guards tailored to your schedule.",
    },
    {
      num: "03",
      icon: FiCalendar,
      title: "Book & Manage Easily",
      description:
        "Confirm instant bookings, track daily attendance, and manage digital payments effortlessly.",
    },
  ];

  return (
    <section
      className="how-it-works-section"
      style={{ backgroundImage: `url(${heroBgImg})` }}
    >
      <div className="how-it-works-overlay" />

      <div className="public-section-inner relative-z">
        <div className="section-header-center light">
          <span className="section-eyebrow gold">SIMPLE PROCESS</span>
          <h2 className="section-heading-lg light">How HomeEase Works</h2>
          <p className="section-subtext light">
            Three effortless steps to bring trusted, vetted staff into your home.
          </p>
        </div>

        <div className="how-steps-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                className="how-step-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <div className="how-step-top">
                  <div className="how-step-icon">
                    <Icon />
                  </div>
                  <span className="how-step-num">{step.num}</span>
                </div>
                <h3 className="how-step-title">{step.title}</h3>
                <p className="how-step-desc">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
