// frontend/src/pages/public/Services.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import ServiceCard from "../../components/ServiceCard";
import Footer from "../../components/common/Footer";
import servicesHeroImg from "../../assets/images/services_hero.jpg";
import "../../styles/services.css";

import maidImg from "../../assets/images/maid.jpeg";
import cookImg from "../../assets/images/chef.jpeg";
import driverImg from "../../assets/images/driver.jpeg";
import guardImg from "../../assets/images/security_guard.jpeg";

function Services() {
  const [activeCategory, setActiveCategory] = useState("All");

  const services = [
    { title: "Maid", description: "Professional maids for daily home cleaning, washing, and organization.", image: maidImg, category: "Cleaning" },
    { title: "Cook", description: "Experienced cooks to prepare delicious local and continental meals.", image: cookImg, category: "Cooking" },
    { title: "Driver", description: "Reliable, licensed drivers for your personal and family transportation.", image: driverImg, category: "Drivers" },
    { title: "Security Guard", description: "Trained security personnel for round-the-clock home and office protection.", image: guardImg, category: "Security" },
  ];

  const filteredServices = activeCategory === "All"
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <div className="services-page-wrapper">
      {/* Aesthetic Picture Hero */}
      <section className="services-hero-banner">
        <img src={servicesHeroImg} alt="Home Services" className="services-hero-img" />
        <div className="services-hero-overlay">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="services-hero-content"
          >
            <span className="hero-pill">Verified Domestic Staff</span>
            <h1>Explore Our Home Services</h1>
            <p>Find trusted, background-checked professionals for every household need.</p>
          </motion.div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="services-main-section">
        <div className="container">
          {/* Category Filter Tabs */}
          <div className="category-tabs">
            {["All", "Cleaning", "Cooking", "Drivers", "Security"].map((cat) => (
              <button
                key={cat}
                className={`tab-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="services-grid">
            {filteredServices.map((service) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  image={service.image}
                  badge={service.category}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Services;
