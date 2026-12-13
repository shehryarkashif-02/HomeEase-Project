// frontend/src/pages/public/ServiceDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../../components/common/Footer";
import "../../styles/servicedetails.css";

import maidImg from "../../assets/images/maid.jpeg";
import cookImg from "../../assets/images/chef.jpeg";
import driverImg from "../../assets/images/driver.jpeg";
import guardImg from "../../assets/images/security_guard.jpeg";

const fallbackServices = {
  maid: { title: "House Cleaning & Maid", description: "Daily household cleaning, washing, and home assistance.", image: maidImg, price: "Rs. 1,500 / hr" },
  cook: { title: "Home Chef & Cooking", description: "Experienced cooks for home-made local, continental, and custom meal preparation.", image: cookImg, price: "Rs. 2,500 / hr" },
  driver: { title: "Personal & Family Driver", description: "Reliable personal, family, and executive drivers available on demand.", image: driverImg, price: "Rs. 1,800 / hr" },
  "security-guard": { title: "24/7 Security Guard", description: "Trained and verified home & office security personnel for total protection.", image: guardImg, price: "Rs. 2,000 / hr" },
};

export default function ServiceDetails() {
  const { serviceName } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);

  useEffect(() => {
    const rawKey = (serviceName || "").toLowerCase().trim();
    const closest = Object.keys(fallbackServices).find(k => rawKey.includes(k) || k.includes(rawKey));
    setService(fallbackServices[closest] || fallbackServices["maid"]);
  }, [serviceName]);

  if (!service) return null;

  const role = localStorage.getItem("role");

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <motion.section
        className="service-details-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ padding: "60px 24px", flex: 1 }}
      >
        <div className="service-details-container" style={{ maxWidth: "800px", margin: "0 auto", backgroundColor: "#ffffff", padding: "40px", borderRadius: "24px", boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}>
          <img src={service.image} alt={service.title} className="service-details-image" style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "16px", marginBottom: "24px" }} />
          <h2 className="service-details-title" style={{ fontSize: "32px", fontWeight: 800, color: "#0f172a", marginBottom: "12px" }}>{service.title}</h2>
          <p className="service-details-description" style={{ fontSize: "16px", color: "#64748b", lineHeight: "1.6", marginBottom: "24px" }}>{service.description}</p>

          <div style={{ fontSize: "20px", fontWeight: "bold", color: "#00796b", marginBottom: "32px" }}>
            Hourly Rate: {service.price}
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            {role === "employer" ? (
              <button className="he-btn he-btn-primary" onClick={() => navigate("/employer/hire")}>
                Hire Provider Now
              </button>
            ) : (
              <button className="he-btn he-btn-primary" onClick={() => navigate("/login")}>
                Login to Book
              </button>
            )}
            <button className="he-btn he-btn-outline" onClick={() => navigate("/services")}>
              Back to Services
            </button>
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}
