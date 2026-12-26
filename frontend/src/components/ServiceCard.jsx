// frontend/src/components/ServiceCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "../styles/services.css";

function ServiceCard({ title, description, image, badge, slug: customSlug, rate }) {
  const navigate = useNavigate();
  const slug = customSlug || title.toLowerCase().replace(/\s+/g, "-");

  return (
    <motion.div
      className="he-service-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => navigate(`/services/${slug}`)}
    >
      {/* Clean Top Image Frame */}
      <div className="he-service-card-media">
        <img src={image} alt={title} className="he-service-card-img" />
        <div className="he-service-card-media-fade" />
        {badge && <span className="he-service-card-tag">{badge}</span>}
        {rate && <span className="he-service-card-rate">{rate}</span>}
      </div>

      {/* Crisp Aligned Content Body */}
      <div className="he-service-card-body">
        <h3 className="he-service-card-title">{title}</h3>
        <p className="he-service-card-desc">{description}</p>

        <div className="he-service-card-actions">
          <button
            type="button"
            className="he-service-card-btn"
            onClick={(e) => {
              e.stopPropagation();
              navigate("/login");
            }}
          >
            <span>Book Now</span>
            <FiArrowRight />
          </button>
          <span className="he-service-card-link">Details</span>
        </div>
      </div>
    </motion.div>
  );
}

export default ServiceCard;
