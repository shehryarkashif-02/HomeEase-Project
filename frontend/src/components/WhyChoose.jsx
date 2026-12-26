// frontend/src/components/WhyChoose.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiShield, FiMapPin, FiZap, FiStar } from "react-icons/fi";
import "../styles/services.css";

function WhyChoose() {
  const features = [
    {
      icon: FiShield,
      title: "Verified Service Providers",
      description:
        "Every maid, chef, driver, and security guard completes strict CNIC and document verification for your peace of mind.",
    },
    {
      icon: FiMapPin,
      title: "Islamabad & Rawalpindi",
      description:
        "Dedicated local coverage across all major sectors, DHA, and Bahria Town with dependable neighborhood staff.",
    },
    {
      icon: FiZap,
      title: "Effortless Booking",
      description:
        "Reserve full-time or part-time household professionals in just a few clicks with instant confirmation.",
    },
    {
      icon: FiStar,
      title: "Transparent Ratings",
      description:
        "Review verified family ratings, experience levels, and attendance records before making your decision.",
    },
  ];

  return (
    <section className="why-choose-section">
      <div className="public-section-inner">
        <div className="section-header-center">
          <span className="section-eyebrow">THE HOMEEASE STANDARD</span>
          <h2 className="section-heading-lg">Why Choose HomeEase?</h2>
          <p className="section-subtext">
            Built for families who value safety, punctuality, and consistently high standards at home.
          </p>
        </div>

        <div className="why-features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="why-feature-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="why-feature-icon">
                  <Icon />
                </div>
                <h3 className="why-feature-title">{feature.title}</h3>
                <p className="why-feature-desc">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
