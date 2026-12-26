// frontend/src/pages/public/Home.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ScrollHero3D from "../../components/hero/ScrollHero3D";
import ServicesPreview from "../../components/ServicesPreview";
import HowItWorks from "../../components/HowItWorks";
import WhyChoose from "../../components/WhyChoose";
import Footer from "../../components/common/Footer";
import { FiChevronDown, FiStar, FiArrowRight } from "react-icons/fi";
import ctaBgImg from "../../assets/images/hero.jpeg";
import "../../styles/app.css";
import "../../styles/services.css";

export default function Home() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const testimonials = [
    {
      name: "Dr. Ayesha Malik",
      initials: "AM",
      location: "F-7, Islamabad",
      text: "HomeEase made finding a reliable full-time maid completely hassle-free. The CNIC verification gave our family complete confidence.",
      rating: 5,
      service: "House Cleaning & Maid",
    },
    {
      name: "Usman Ghani",
      initials: "UG",
      location: "Bahria Town, Rawalpindi",
      text: "Hired Chef Tariq for a monthly meal service. The food is exceptionally clean and prepared to our exact nutritional preferences.",
      rating: 5,
      service: "Home Chef & Cooking",
    },
    {
      name: "Major Retired Bilal",
      initials: "MB",
      location: "DHA Phase 2, Rawalpindi",
      text: "The security guard provided by HomeEase is extremely disciplined and punctual. Excellent digital attendance tracking feature!",
      rating: 5,
      service: "24/7 Security Guard",
    },
  ];

  const faqs = [
    {
      q: "How does HomeEase verify domestic staff?",
      a: "Every service provider registered on HomeEase undergoes mandatory CNIC identity verification, physical document audit, and background reference checks before being approved.",
    },
    {
      q: "What cities in Pakistan does HomeEase operate in?",
      a: "Currently, HomeEase active services are fully operational across all sectors of Islamabad and Rawalpindi.",
    },
    {
      q: "Can I replace a helper if I'm not satisfied?",
      a: "Yes! HomeEase offers a 100% replacement guarantee. If a provider's service does not meet your expectations, we provide a replacement free of charge.",
    },
    {
      q: "How are payments handled?",
      a: "Payments can be settled safely online via Debit/Credit Card, JazzCash, Easypaisa, or direct bank transfers with clear digital receipts.",
    },
  ];

  return (
    <div className="home-page-container">
      {/* Full-Bleed Animated Hero Section */}
      <ScrollHero3D />

      {/* Featured Services Photo Cards Grid */}
      <ServicesPreview />

      {/* How It Works Dark Glass Section with Background Image */}
      <HowItWorks />

      {/* Why Choose Section */}
      <WhyChoose />

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="public-section-inner">
          <div className="section-header-center">
            <span className="section-eyebrow">CLIENT STORIES</span>
            <h2 className="section-heading-lg">Loved By 5,000+ Households</h2>
            <p className="section-subtext">
              Read real feedback from families trusting HomeEase across Islamabad &amp; Rawalpindi.
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((item, idx) => (
              <motion.div
                key={item.name}
                className="testimonial-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <div className="testimonial-stars">
                  {[...Array(item.rating)].map((_, i) => (
                    <FiStar key={i} className="testimonial-star" />
                  ))}
                </div>

                <p className="testimonial-quote">"{item.text}"</p>

                <div className="testimonial-author">
                  <div className="testimonial-avatar">{item.initials}</div>
                  <div>
                    <h4 className="testimonial-name">{item.name}</h4>
                    <span className="testimonial-meta">
                      {item.location} • <strong>{item.service}</strong>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="faq-section">
        <div className="public-section-inner">
          <div className="section-header-center">
            <span className="section-eyebrow">QUESTIONS &amp; ANSWERS</span>
            <h2 className="section-heading-lg">Frequently Asked Questions</h2>
            <p className="section-subtext">
              Everything you need to know about hiring, verification, and booking on HomeEase.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <FiChevronDown className={`faq-chevron ${isOpen ? "rotated" : ""}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="faq-answer-wrap"
                      >
                        <p className="faq-answer">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action Banner with Scenic Background Image */}
      <section
        className="cta-banner-section"
        style={{ backgroundImage: `url(${ctaBgImg})` }}
      >
        <div className="cta-banner-overlay" />
        <motion.div
          className="cta-banner-content"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="cta-banner-title">Ready to Find Trusted Domestic Staff?</h2>
          <p className="cta-banner-desc">
            Join thousands of satisfied homes across Islamabad &amp; Rawalpindi. Hire verified maids, chefs, drivers, and security guards with confidence.
          </p>

          <div className="cta-banner-actions">
            <motion.button
              type="button"
              className="hero-cta-primary"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/signup")}
            >
              <span>Create Free Account</span>
              <FiArrowRight />
            </motion.button>
            <motion.button
              type="button"
              className="hero-cta-secondary"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/providers")}
            >
              Browse Service Providers
            </motion.button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
