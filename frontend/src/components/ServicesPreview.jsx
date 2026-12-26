// frontend/src/components/ServicesPreview.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ServiceCard from "./ServiceCard";
import "../styles/services.css";

import maidImg from "../assets/images/service-maid.jpg";
import cookImg from "../assets/images/service-chef.jpg";
import driverImg from "../assets/images/service-driver.jpg";
import guardImg from "../assets/images/service-guard.jpg";

function ServicesPreview() {
  const navigate = useNavigate();

  const services = [
    {
      title: "Cook",
      badge: "Culinary",
      description: "Experienced home chefs crafting hygienic local and continental meals daily.",
      image: cookImg,
    },
    {
      title: "Maid",
      badge: "Housekeeping",
      description: "Thorough daily cleaning, laundry, and home organization by vetted staff.",
      image: maidImg,
    },
    {
      title: "Driver",
      badge: "Chauffeur",
      description: "Licensed, punctual personal and family drivers for safe everyday commutes.",
      image: driverImg,
    },
    {
      title: "Security Guard",
      badge: "24/7 Protection",
      description: "Disciplined, trained guards providing round-the-clock residential security.",
      image: guardImg,
    },
  ];

  return (
    <section className="services-preview-section">
      <div className="public-section-inner">
        <div className="section-header-center">
          <span className="section-eyebrow">CURATED HOME CARE</span>
          <h2 className="section-heading-lg">Our Services</h2>
          <p className="section-subtext">
            Choose from thoroughly vetted domestic professionals tailored to your household routine.
          </p>
        </div>

        <div className="services-card-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <ServiceCard
                title={service.title}
                badge={service.badge}
                description={service.description}
                image={service.image}
              />
            </motion.div>
          ))}
        </div>

        <div className="services-preview-footer">
          <button
            type="button"
            className="section-outline-btn"
            onClick={() => navigate("/services")}
          >
            <span>View All Services</span>
            <FiArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;
