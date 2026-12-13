// frontend/src/pages/public/Home.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ScrollHero3D from "../../components/hero/ScrollHero3D";
import ServicesPreview from "../../components/ServicesPreview";
import HowItWorks from "../../components/HowItWorks";
import WhyChoose from "../../components/WhyChoose";
import Footer from "../../components/common/Footer";
import { FiChevronDown, FiStar, FiArrowRight, FiShield, FiLock, FiClock } from "react-icons/fi";
import "../../styles/app.css";

export default function Home() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const testimonials = [
    {
      name: "Dr. Ayesha Malik",
      location: "F-7, Islamabad",
      text: "HomeEase made finding a reliable full-time maid completely hassle-free. The CNIC verification gave our family complete confidence.",
      rating: 5,
      service: "House Cleaning & Maid"
    },
    {
      name: "Usman Ghani",
      location: "Bahria Town, Rawalpindi",
      text: "Hired Chef Tariq for a monthly meal service. The food is exceptionally clean and prepared to our exact nutritional preferences.",
      rating: 5,
      service: "Home Chef & Cooking"
    },
    {
      name: "Major Retired Bilal",
      location: "DHA Phase 2, Rawalpindi",
      text: "The security guard provided by HomeEase is extremely disciplined and punctual. Excellent digital attendance tracking feature!",
      rating: 5,
      service: "24/7 Security Guard"
    }
  ];

  const faqs = [
    {
      q: "How does HomeEase verify domestic staff?",
      a: "Every service provider registered on HomeEase undergoes mandatory CNIC identity verification, physical document audit, and background reference checks before being approved."
    },
    {
      q: "What cities in Pakistan does HomeEase operate in?",
      a: "Currently, HomeEase active services are fully operational across all sectors of Islamabad and Rawalpindi."
    },
    {
      q: "Can I replace a helper if I'm not satisfied?",
      a: "Yes! HomeEase offers a 100% replacement guarantee. If a provider's service does not meet your expectations, we provide a replacement free of charge."
    },
    {
      q: "How are payments handled?",
      a: "Payments can be settled safely online via Debit/Credit Card, JazzCash, Easypaisa, or direct bank transfers with clear digital receipts."
    }
  ];

  return (
    <div className="home-page-container">
      {/* 3D Scroll Hero Section */}
      <ScrollHero3D />

      {/* Featured Services Grid */}
      <ServicesPreview />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Why Choose Section */}
      <WhyChoose />

      {/* Testimonials Section */}
      <section style={styles.testimonialSection}>
        <div style={styles.innerContainer}>
          <h2 className="section-title">Loved By 5,000+ Households</h2>
          <p className="section-subtitle">Read real feedback from families using HomeEase in Islamabad & Rawalpindi</p>

          <div style={styles.testimonialGrid}>
            {testimonials.map((item, idx) => (
              <motion.div
                key={idx}
                className="he-card-hover"
                style={styles.testimonialCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <div style={{ display: "flex", gap: "4px", marginBottom: "12px" }}>
                  {[...Array(item.rating)].map((_, i) => (
                    <FiStar key={i} style={{ color: "#f59e0b", fill: "#f59e0b" }} />
                  ))}
                </div>
                <p style={styles.tText}>"{item.text}"</p>
                <div style={styles.tFooter}>
                  <div>
                    <h4 style={styles.tName}>{item.name}</h4>
                    <span style={styles.tLoc}>{item.location} • <strong style={{ color: "#00796b" }}>{item.service}</strong></span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section style={styles.faqSection}>
        <div style={styles.innerContainer}>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Got questions? We've got answers.</p>

          <div style={styles.faqList}>
            {faqs.map((faq, idx) => (
              <div key={idx} style={styles.faqItem}>
                <button
                  style={styles.faqQuestionBtn}
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span style={{ fontWeight: 700, fontSize: "16px", color: "#0f172a" }}>{faq.q}</span>
                  <FiChevronDown style={{ transform: openFaq === idx ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease" }} />
                </button>

                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      style={styles.faqAnswer}
                    >
                      <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.6" }}>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section style={styles.ctaBanner}>
        <div style={styles.ctaContent}>
          <span className="he-badge he-badge-primary" style={{ marginBottom: "16px" }}>
            <FiShield /> Start Booking Today
          </span>
          <h2 style={{ fontSize: "36px", fontWeight: 800, color: "#ffffff", marginBottom: "12px" }}>
            Ready to Find Trusted Domestic Staff?
          </h2>
          <p style={{ color: "#cbd5e1", fontSize: "16px", marginBottom: "28px", maxWidth: "600px", margin: "0 auto 28px auto" }}>
            Join thousands of satisfied homes in Islamabad & Rawalpindi. Hire verified maids, chefs, drivers, and security guards today.
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button className="he-btn he-btn-primary" onClick={() => navigate("/signup")}>
              Create Free Account <FiArrowRight />
            </button>
            <button className="he-btn he-btn-outline" style={{ borderColor: "#ffffff", color: "#ffffff" }} onClick={() => navigate("/providers")}>
              Browse Service Providers
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  testimonialSection: {
    padding: "80px 24px",
    backgroundColor: "#ffffff"
  },
  innerContainer: {
    maxWidth: "1200px",
    margin: "0 auto"
  },
  testimonialGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "28px"
  },
  testimonialCard: {
    padding: "32px 24px"
  },
  tText: {
    fontSize: "15px",
    color: "#334155",
    lineHeight: "1.6",
    marginBottom: "20px",
    fontStyle: "italic"
  },
  tFooter: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    borderTop: "1px solid #e2e8f0",
    paddingTop: "16px"
  },
  tName: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#0f172a"
  },
  tLoc: {
    fontSize: "13px",
    color: "#64748b"
  },
  faqSection: {
    padding: "80px 24px",
    backgroundColor: "#f8fafc"
  },
  faqList: {
    maxWidth: "800px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  faqItem: {
    backgroundColor: "#ffffff",
    borderRadius: "14px",
    border: "1px solid #e2e8f0",
    overflow: "hidden"
  },
  faqQuestionBtn: {
    width: "100%",
    padding: "20px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "transparent",
    textAlign: "left"
  },
  faqAnswer: {
    padding: "0 24px 20px 24px"
  },
  ctaBanner: {
    padding: "80px 24px",
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #004d40 100%)",
    textAlign: "center"
  },
  ctaContent: {
    maxWidth: "800px",
    margin: "0 auto"
  }
};
